# DISPATCH — Forensic Auditor (Remediation Integrity Audit)

## Mission
Conduct a comprehensive Forensic Integrity Audit on the remediation and the entire `bac-thuoc-khoi-dau` video project.
Verify that all artifacts, code changes, and test executions are 100% authentic, without future timestamps, hardcoding, or facades.

## Context & Inputs
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md` (MUST READ)
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_worker_m9_remediation\handoff.md`
- `scripts/soat-hinh.mjs`
- `out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json`
- `out/bac-thuoc-khoi-dau/nhap/van-de.md`
- `AGENTS.md`
- `.agents/skills/day-chuyen/SKILL.md`

## Audit Checks
1. **Phase A — Timeline & Mtime Integrity**:
   - Check mtimes of `soat-cuoi.json`, `soat-16.png`, `soat-khoanh-khac.png`, and `bac-thuoc-khoi-dau.mp4`.
   - Confirm that NO file has a timestamp in the future (`stat.mtimeMs <= Date.now()`).
   - Confirm that `mtime(soat-cuoi.json) >= need` is satisfied naturally without manipulation.
2. **Phase B — Integrity Forensics**:
   - Hardcoded results check: Check `scripts/` and `src/` to ensure no test outcomes or verification strings are faked or hardcoded.
   - Facade detection: Verify that `soat-hinh.mjs` genuinely invokes ffmpeg and ffprobe and does not mock motion values.
   - Regression check: Run `npm run tsc` and `npm run kiem-kit` (SSIM 1.0000 on all frames).
3. **Phase C — Independent Test Execution**:
   - Execute `npm run kiem-video -- bac-thuoc-khoi-dau`.
   - Verify exit code 0 and output: `✔ ĐẠT ĐỦ 10 BƯỚC`.
4. Output your formal audit verdict: **CLEAN** or **INTEGRITY VIOLATION** in `handoff.md`.

## 2026-11-03T23:55:26Z
You are the Forensic Auditor for the video project.
Your working directory is `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_auditor_remediation\`.
Read `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_auditor_remediation\DISPATCH.md` and `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`.

Perform a full Forensic Integrity Audit on the remediation and the entire `bac-thuoc-khoi-dau` video project:
1. Phase A — Timeline & Mtime Integrity: Check mtimes of `soat-cuoi.json`, `soat-16.png`, `soat-khoanh-khac.png`, and `bac-thuoc-khoi-dau.mp4`. Ensure NO file has future timestamp (`stat.mtimeMs <= Date.now()`). Confirm `mtime(soat-cuoi.json) >= need` holds naturally.
2. Phase B — Integrity Forensics: Check for hardcoded results, faked motion stats, facades, or test circumvention. Run `npm run tsc` and `npm run kiem-kit`.
3. Phase C — Independent Test Execution: Execute `npm run kiem-video -- bac-thuoc-khoi-dau`. Ensure exit code 0 and all 10 steps pass.
Write your handoff report with structured verdict (CLEAN or INTEGRITY VIOLATION) in `handoff.md` and notify the orchestrator via `send_message`.
