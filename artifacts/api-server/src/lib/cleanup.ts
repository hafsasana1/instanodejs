/**
 * Disk-only cleanup sweeper.
 *
 * Since audio files are managed by the in-memory store (store.ts) with a
 * 5-minute TTL, this sweeper just handles orphans — files left on disk if the
 * server crashed or restarted before the TTL timer fired.
 */

import { readdirSync, statSync, unlinkSync, existsSync } from "node:fs";
import { join } from "node:path";
import { logger } from "./logger";
import { AUDIO_DIR } from "./downloader";

const ORPHAN_AGE_MS = 10 * 60 * 1000; // 10 minutes — safely past the 5-min TTL

function sweepOrphans(): void {
  if (!existsSync(AUDIO_DIR)) return;
  const now = Date.now();
  try {
    const files = readdirSync(AUDIO_DIR);
    let removed = 0;
    for (const file of files) {
      const filePath = join(AUDIO_DIR, file);
      try {
        const stat = statSync(filePath);
        if (now - stat.mtimeMs > ORPHAN_AGE_MS) {
          unlinkSync(filePath);
          removed++;
        }
      } catch {
        // ignore per-file errors (file may have already been deleted)
      }
    }
    if (removed > 0) {
      logger.info({ removed }, "Swept orphaned audio files from disk");
    }
  } catch (err) {
    logger.warn({ err }, "Error sweeping audio_cache directory");
  }
}

/** Wipe all files in audio_cache immediately. Called once on startup to clear
 *  any files left over from a previous server run. */
export function clearAllCachedFiles(): void {
  if (!existsSync(AUDIO_DIR)) return;
  try {
    const files = readdirSync(AUDIO_DIR);
    for (const file of files) {
      try { unlinkSync(join(AUDIO_DIR, file)); } catch { /* ignore */ }
    }
    if (files.length > 0) {
      logger.info({ count: files.length }, "Cleared cached audio files from previous run");
    }
  } catch (err) {
    logger.warn({ err }, "Could not clear audio_cache on startup");
  }
}

/** Start the orphan sweeper: runs once 1 minute after startup, then every 10 minutes. */
export function startCleanupScheduler(): void {
  const INTERVAL_MS = 10 * 60 * 1000;
  const t = setTimeout(() => {
    sweepOrphans();
    const interval = setInterval(sweepOrphans, INTERVAL_MS);
    if (interval.unref) interval.unref();
  }, 60 * 1000);
  if (t.unref) t.unref();
}
