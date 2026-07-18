/**
 * Ephemeral in-memory download store.
 *
 * Audio files are never persisted beyond the session:
 * - Each entry expires automatically after TTL_MS (5 minutes).
 * - Calling consumeEntry() immediately deletes the file from disk (used on
 *   explicit download requests so the file is gone as soon as the user has it).
 * - No database writes — nothing is saved between server restarts.
 */

import { unlinkSync, existsSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { logger } from "./logger";

const TTL_MS = 5 * 60 * 1000; // 5 minutes

export interface DownloadEntry {
  id: string;
  url: string;
  audioPath: string;
  title: string | null;
  duration: number | null;
  format: string;
  fileSize: number | null;
  thumbnailUrl: string | null;
  createdAt: Date;
}

interface StoredEntry extends DownloadEntry {
  timer: ReturnType<typeof setTimeout>;
}

const _store = new Map<string, StoredEntry>();

export function deleteFile(audioPath: string): void {
  try {
    if (existsSync(audioPath)) unlinkSync(audioPath);
  } catch (err) {
    logger.warn({ err, audioPath }, "Could not delete audio file");
  }
}

function expireEntry(id: string): void {
  const entry = _store.get(id);
  if (!entry) return;
  _store.delete(id);
  deleteFile(entry.audioPath);
  logger.debug({ id }, "Download entry expired and file deleted");
}

/** Save a new download entry. Returns the assigned UUID. */
export function saveEntry(data: Omit<DownloadEntry, "id" | "createdAt">): string {
  const id = randomUUID();
  const timer = setTimeout(() => expireEntry(id), TTL_MS);
  // Node timers should not keep the process alive if nothing else is running
  if (timer.unref) timer.unref();

  _store.set(id, { ...data, id, createdAt: new Date(), timer });
  return id;
}

/** Look up an entry without consuming it (used for streaming / playing). */
export function getEntry(id: string): DownloadEntry | undefined {
  const entry = _store.get(id);
  if (!entry) return undefined;
  // Return a plain object without the internal timer
  const { timer: _timer, ...rest } = entry;
  return rest;
}

/**
 * Evict an entry from the store and cancel its TTL timer, but do NOT delete
 * the file yet — the caller is responsible for deleting it after the response
 * stream finishes. Used for ?download=1 requests so the file survives long
 * enough to be streamed to the client.
 */
export function evictEntry(id: string): DownloadEntry | undefined {
  const entry = _store.get(id);
  if (!entry) return undefined;
  clearTimeout(entry.timer);
  _store.delete(id);
  logger.debug({ id }, "Download entry evicted (file deletion deferred to after stream)");
  const { timer: _timer, ...rest } = entry;
  return rest;
}
