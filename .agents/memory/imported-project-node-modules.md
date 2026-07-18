---
name: Imported pnpm-workspace project fails to start
description: Workflows fail with "vite: not found" or "Cannot find package esbuild" right after a GitHub import into a Replit pnpm-workspace project.
---

When a project is freshly imported (or artifacts/workflows are just registered) and every workflow fails with errors like `sh: 1: vite: not found` or `ERR_MODULE_NOT_FOUND` for a devDependency like esbuild, the cause is simply that `node_modules` was never installed — it's gitignored and not part of the import.

**Why:** `node_modules` is excluded via `.gitignore` in the pnpm-workspace template, so a git-based import (or any commit-based restore) never brings it along. This looks alarming in logs but isn't a real dependency/config problem.

**How to apply:** Run `pnpm install` at the workspace root, then restart the affected workflows. No `package.json`, lockfile, or source changes are needed or expected — `git status`/`git diff` will show nothing, which is correct, not a sign the fix is incomplete.
