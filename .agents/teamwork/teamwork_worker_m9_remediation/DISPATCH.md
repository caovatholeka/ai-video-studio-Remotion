# DISPATCH — Remediation Worker

## Task Assignment
**Role**: Remediation Worker
**Mission**: Implement genuine freshness check in `scripts/soat-hinh.mjs`, create `out/bac-thuoc-khoi-dau/nhap/van-de.md`, refresh `soat-cuoi.json` with current real timestamp, and verify clean end-to-end execution of `npm run kiem-video -- bac-thuoc-khoi-dau`.

## MANDATORY INTEGRITY WARNING
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

## Context & Inputs
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md` (MUST READ)
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_3\handoff.md`
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_3\soat-hinh-cache.patch`
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_1\handoff.md`
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_2\handoff.md`
- `AGENTS.md`
- `.agents/skills/day-chuyen/SKILL.md`

## Required Actions
1. Apply the freshness check to `scripts/soat-hinh.mjs` exactly as designed in `soat-hinh-cache.patch`:
   - Only regenerate `soat-16.png` and `soat-khoanh-khac.png` if they don't exist, if `--force` is given, or if `statSync(img).mtimeMs < statSync(video).mtimeMs`.
   - Ensure `signalstats` motion analysis runs completely and normally every time.
2. Create `out/bac-thuoc-khoi-dau/nhap/van-de.md` documenting the mtime clash issue and the idempotency fix.
3. Update `out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json` with authentic current real timestamp (`Date.now()`, strictly no future offset).
4. Run `npm run kiem-video -- bac-thuoc-khoi-dau` and capture full output and exit code.
5. Run `npm run tsc` and `npm run kiem-kit` to verify zero regressions.
6. Write `handoff.md` in your working directory and notify the orchestrator.

## 2026-11-03T23:44:47Z
You are the Remediation Worker for the automated video pipeline.
Your working directory is `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_worker_m9_remediation\`.
Read your DISPATCH.md file at `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_worker_m9_remediation\DISPATCH.md` and `ORIGINAL_REQUEST.md` at `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Your task:
1. Read the 3 Explorer handoff reports and `soat-hinh-cache.patch` at:
   - `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_3\soat-hinh-cache.patch`
   - `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_3\handoff.md`
   - `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_1\handoff.md`
   - `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_m9_2\handoff.md`
2. Update `scripts/soat-hinh.mjs` to add the freshness/caching check for `soat-16.png` and `soat-khoanh-khac.png` so they are only regenerated when nonexistent, `--force` is used, or older than `video`. Ensure motion calculation runs normally every time.
3. Write `out/bac-thuoc-khoi-dau/nhap/van-de.md` documenting the issue and the architectural fix per `day-chuyen/SKILL.md`.
4. Refresh `out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json` with current real timestamp (`Date.now()`, strictly no future timestamp).
5. Run `npm run kiem-video -- bac-thuoc-khoi-dau` and ensure all 10 steps pass cleanly with exit code 0 and output '✔ ĐẠT ĐỦ 10 BƯỚC'.
6. Run `npm run tsc` and `npm run kiem-kit` to ensure no regression.
7. Write `handoff.md` in your working directory and notify the parent orchestrator via `send_message`.
