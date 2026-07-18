import { Router, type IRouter } from "express";
import { createReadStream, existsSync, statSync } from "node:fs";
import { randomUUID } from "node:crypto";
import rateLimit from "express-rate-limit";
import {
  DownloadAudioBody,
  DownloadAudioResponse,
  GetDownloadHistoryResponse,
  GetStatsResponse,
} from "@workspace/api-zod";
import {
  extractAudio,
  isValidInstagramUrl,
  SUPPORTED_FORMATS,
  MIME_TYPES,
  type AudioFormat,
} from "../lib/downloader";
import { saveEntry, getEntry, evictEntry, deleteFile } from "../lib/store";
import { logger } from "../lib/logger";

const router: IRouter = Router();

// Rate limiter: 5 downloads per IP per minute
const downloadLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      error: "Too many requests. Please wait a minute before trying again.",
    });
  },
});

// POST /download — extract audio from Instagram URL (rate limited)
// Audio is stored only in memory with a 5-minute TTL; nothing is written to the DB.
router.post("/download", downloadLimiter, async (req, res): Promise<void> => {
  const parsed = DownloadAudioBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { url, format: requestedFormat } = parsed.data;
  const format: AudioFormat =
    requestedFormat && SUPPORTED_FORMATS.includes(requestedFormat as AudioFormat)
      ? (requestedFormat as AudioFormat)
      : "mp3";

  if (!isValidInstagramUrl(url)) {
    res.status(400).json({
      error: "Please provide a valid Instagram URL (instagram.com)",
    });
    return;
  }

  const outputId = randomUUID();

  try {
    req.log.info({ url, outputId, format }, "Starting audio extraction");
    const extracted = await extractAudio(url, outputId, format);

    // Store in memory only — no DB write, file auto-expires in 5 minutes
    const id = saveEntry({
      url,
      audioPath: extracted.audioPath,
      title: extracted.title ?? null,
      duration: extracted.duration ?? null,
      format: extracted.format,
      fileSize: extracted.fileSize ?? null,
      thumbnailUrl: extracted.thumbnailUrl ?? null,
    });

    // Relative audio URL — resolves correctly behind any proxy
    const audioUrl = `/api/download/${id}/audio`;

    const result = DownloadAudioResponse.parse({
      id,
      url,
      audioUrl,
      title: extracted.title ?? null,
      duration: extracted.duration ?? null,
      format: extracted.format,
      fileSize: extracted.fileSize ?? null,
      thumbnailUrl: extracted.thumbnailUrl ?? null,
      createdAt: new Date().toISOString(),
    });

    res.json(result);
  } catch (err) {
    req.log.error({ err, url }, "Audio extraction failed");
    const message = err instanceof Error ? err.message : "Unknown error";
    if (
      message.includes("Private") ||
      message.includes("Login required") ||
      message.includes("login") ||
      message.includes("logged-in") ||
      message.includes("empty media response")
    ) {
      res.status(422).json({
        error:
          "This post is private or requires login. Only public Instagram content can be downloaded.",
        code: "private",
      });
    } else if (
      message.includes("isn't available to everyone") ||
      message.includes("not available to everyone") ||
      message.includes("can't be seen by certain audiences") ||
      message.includes("age-restricted") ||
      message.includes("age restricted")
    ) {
      res.status(422).json({
        error:
          "This post is age-restricted or region-locked by Instagram and cannot be downloaded.",
        code: "age_restricted",
      });
    } else if (message.includes("Unsupported URL")) {
      res.status(400).json({
        error:
          "This URL is not supported. Please use a direct link to an Instagram reel, post, or story.",
        code: "unsupported_url",
      });
    } else if (
      message.includes("Unable to extract") ||
      message.includes("HTTP Error 404") ||
      message.includes("404")
    ) {
      res.status(422).json({
        error: "Post not found. It may have been deleted or the link is incorrect.",
        code: "not_found",
      });
    } else {
      res.status(422).json({
        error:
          "Could not extract audio from this URL. Make sure the post is public and the URL is correct.",
        code: "extract_failed",
      });
    }
  }
});

// GET /download/:id/audio — stream with HTTP Range support (for <audio> seeking)
// ?download=1 forces Content-Disposition: attachment AND immediately deletes the
// file from disk once the response is sent — the user has it, we don't keep it.
router.get("/download/:id/audio", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  // IDs are UUIDs — reject anything that doesn't look like one
  if (!rawId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawId)) {
    res.status(400).json({ error: "Invalid download ID" });
    return;
  }
  const id = rawId;

  const isDownload = req.query["download"] === "1";

  // For explicit downloads: evict the entry from the store (cancels TTL timer)
  // but keep the file on disk until the stream finishes, then delete it.
  // For streaming/playing: just read — the 5-min TTL handles cleanup.
  const record = isDownload ? evictEntry(id) : getEntry(id);

  if (!record) {
    res.status(404).json({ error: "Download not found or already expired" });
    return;
  }

  if (!existsSync(record.audioPath)) {
    res.status(404).json({ error: "Audio file not found on server" });
    return;
  }

  const format = (record.format ?? "mp3") as AudioFormat;
  const mimeType = MIME_TYPES[format] ?? "audio/mpeg";
  const filename = `instaudio-${record.id}.${format}`;
  const stat = statSync(record.audioPath);
  const totalSize = stat.size;

  const disposition = isDownload
    ? `attachment; filename="${filename}"`
    : `inline; filename="${filename}"`;

  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Content-Type", mimeType);
  res.setHeader("Content-Disposition", disposition);

  // Delete the file from disk after the response is fully sent
  if (isDownload) {
    res.on("finish", () => deleteFile(record.audioPath));
  }

  const rangeHeader = req.headers.range;

  if (rangeHeader) {
    // Validate RFC 7233 range syntax: must be "bytes=<start>-[<end>]"
    const rangeMatch = /^bytes=(\d+)-(\d*)$/.exec(rangeHeader.trim());
    if (!rangeMatch) {
      res.setHeader("Content-Range", `bytes */${totalSize}`);
      res.status(416).json({ error: "Range not satisfiable" });
      return;
    }

    const start = parseInt(rangeMatch[1]!, 10);
    const end = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : totalSize - 1;

    if (
      isNaN(start) ||
      isNaN(end) ||
      start > end ||
      start >= totalSize ||
      end >= totalSize
    ) {
      res.setHeader("Content-Range", `bytes */${totalSize}`);
      res.status(416).json({ error: "Range not satisfiable" });
      return;
    }

    const chunkSize = end - start + 1;
    res.status(206);
    res.setHeader("Content-Range", `bytes ${start}-${end}/${totalSize}`);
    res.setHeader("Content-Length", chunkSize);

    const stream = createReadStream(record.audioPath, { start, end });
    stream.on("error", (err) => {
      req.log.error({ err }, "Range stream error");
      if (!res.headersSent) res.status(500).json({ error: "Stream error" });
      else res.destroy();
    });
    stream.pipe(res);
  } else {
    res.setHeader("Content-Length", totalSize);
    const stream = createReadStream(record.audioPath);
    stream.on("error", (err) => {
      req.log.error({ err }, "Audio stream error");
      if (!res.headersSent) res.status(500).json({ error: "Stream error" });
      else res.destroy();
    });
    stream.pipe(res);
  }
});

// GET /download/history — returns empty; history is not stored
router.get("/download/history", (_req, res): void => {
  res.json(GetDownloadHistoryResponse.parse([]));
});

// GET /stats — returns zeros; usage is not tracked
router.get("/stats", (_req, res): void => {
  res.json(
    GetStatsResponse.parse({
      totalDownloads: 0,
      downloadsToday: 0,
      downloadsThisWeek: 0,
      averageDurationSeconds: null,
      popularFormats: [],
    })
  );
});

export default router;
