/**
 * Middleware for serving pre-rendered static HTML files with SPA fallback
 *
 * Strategy:
 * 1. Try to serve route-specific pre-rendered HTML (e.g., /blog/post-slug/index.html)
 * 2. If not found, fall back to SPA entry point (index.html)
 * 3. SPA then handles client-side routing with Wouter
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Get the directory name in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FRONTEND_BUILD_DIR = path.resolve(__dirname, '../../instaudio/dist/public');

export function serveStaticWithSPAFallback(): express.Handler {
  return (req, res, next) => {
    // Skip API routes
    if (req.path.startsWith('/api')) {
      return next();
    }

    // Construct and normalize the file path, then verify it stays within the build dir.
    // path.normalize collapses ".." segments before we compare, preventing directory traversal.
    const resolved = path.normalize(path.join(FRONTEND_BUILD_DIR, req.path));

    // Guard: resolved path must be inside the build dir
    if (resolved !== FRONTEND_BUILD_DIR && !resolved.startsWith(FRONTEND_BUILD_DIR + path.sep)) {
      return next();
    }

    // If it's a directory or has no extension, try /index.html
    let filePath = resolved;
    if (!path.extname(filePath) || (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory())) {
      filePath = path.join(filePath, 'index.html');
    }

    // Check if the specific pre-rendered file exists
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }

    // Fallback to root index.html for SPA routing
    const indexPath = path.join(FRONTEND_BUILD_DIR, 'index.html');

    if (fs.existsSync(indexPath)) {
      return res.sendFile(indexPath);
    }

    // If nothing found, pass to next middleware (404 handler)
    next();
  };
}
