# InstaAudio — Instagram Audio Downloader

A full-stack web app that downloads audio (MP3/M4A) from Instagram Reels, Posts, Stories, and Videos using yt-dlp.

## Stack

- **Frontend**: React + Vite + Tailwind CSS (`artifacts/instaudio`)
- **API server**: Express + yt-dlp (`artifacts/api-server`)
- **Database**: PostgreSQL via Drizzle ORM (`lib/db`)
- **Shared libs**: `lib/api-spec`, `lib/api-zod`, `lib/api-client-react`

## How to run

Both services start automatically via configured workflows:

| Workflow | Command |
|---|---|
| `artifacts/instaudio: web` | `pnpm --filter @workspace/instaudio run dev` |
| `artifacts/api-server: API Server` | `pnpm --filter @workspace/api-server run dev` |

The frontend is served at `/` and the API at `/api`.

## Environment

- `DATABASE_URL` — auto-managed by Replit (do not set manually)
- `SESSION_SECRET` — set as a Replit Secret
- `INSTAGRAM_SESSIONID` — optional; Instagram session cookie for authenticated downloads (set as a Replit Secret if needed)
- `yt-dlp` binary — present at `/home/runner/workspace/yt-dlp`

## Database

Schema is managed by Drizzle Kit. To push schema changes to the dev database:

```bash
cd lib/db && pnpm run push
```

The `downloads` table stores download history (url, audio path, title, duration, format, file size, thumbnail).

## User preferences
