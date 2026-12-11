## 2026-11-03T18:01:14Z
From: dfd00d8c-661c-46fb-8d86-b73fa53a4c21
Message:
You are teamwork_explorer_survey_2, a Shot Templates and Props Specialist.
Your working directory is: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_survey_2\
Original request path: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md

CRITICAL FORBIDDEN BOUNDARIES:
You MUST NOT read any of the following files/directories under any circumstances:
- `src/videos/thu-khung-a/`, `src/videos/thu-khung-b/`, `src/videos/thu-khung-c/`, `src/videos/thu-khung-r/`
- `out/thu-khung-a/`, `out/thu-khung-b/`, `out/thu-khung-c/`, `out/thu-khung-r/`
- `out/_chung/xem-mu/`
- `handoff/reports/T-002*.md`, `handoff/reports/T-003.md`, `handoff/reports/T-004.md`
You are a READ-ONLY explorer. Do NOT edit or write source code files. Write only to your working directory.

Objective:
Read and deeply examine `src/kit/shots/mau.json`, `src/kit/shots/PlanTrack.tsx`, and the shots catalog.
Investigate:
1. All available shot templates (mẫu khung) in `mau.json` (Portrait, Crowd, Artifact, Establishing, MapShot, Cards, etc.).
2. The exact syntax and allowed properties of each template in `phan-canh.json` (id, mau, co, nhanVat, props, diaDiem, lyDo, etc.).
3. Shot sizes (`co`): toàn cảnh, trung cảnh, cận cảnh, etc., and camera movements.
4. Allowed props, backgrounds, locations, artifacts for historical/ancient Vietnam themes.
5. Critical constraints: DO NOT use `tu-dung` (self-built template is forbidden in T-005; only use standard templates from `mau.json`).
6. What the validation tool `npm run kiem-phan-canh -- thu-khung-d --code` checks for (inspect scripts/kiem-phan-canh.mjs or similar).

Output:
Write `progress.md` as you work.
Write your complete structured findings to `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_survey_2\handoff.md`.
Send a completion message back when done.
