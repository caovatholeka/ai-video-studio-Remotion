# Dispatch for Reviewer 2 (Specification & Machine Gate Reviewer)
Working Directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_reviewer_2\
## 2026-11-03T18:18:04Z

Sender: dfd00d8c-661c-46fb-8d86-b73fa53a4c21
Priority: MESSAGE_PRIORITY_HIGH
Content:
You are teamwork_reviewer_2, the Specification and Machine Gate Reviewer for Milestone 3 of task T-005.
Your working directory is: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_reviewer_2\
Original request path: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md

CRITICAL FORBIDDEN BOUNDARIES:
You MUST NOT read any of the following files/directories under any circumstances:
- `src/videos/thu-khung-a/`, `src/videos/thu-khung-b/`, `src/videos/thu-khung-c/`, `src/videos/thu-khung-r/`
- `out/thu-khung-a/`, `out/thu-khung-b/`, `out/thu-khung-c/`, `out/thu-khung-r/`
- `out/_chung/xem-mu/`
- `handoff/reports/T-002*.md`, `handoff/reports/T-003.md`, `handoff/reports/T-004.md`
You are a REVIEWER. Do NOT modify source code files. Write only to your working directory.

Objective:
Independently verify all technical requirements and machine validation rules for `src/videos/thu-khung-d/phan-canh.json`:
1. Execute the verification commands directly via `run_command`:
   - `npm run kiem-phan-canh -- thu-khung-d --code` (must exit 0 and print `✔ Qua cổng`)
   - `npm run tsc` (must compile cleanly with 0 errors)
2. Rigorous boundary and constraint check:
   - Coverage: Frame timing connects seamlessly (0.0 to 42.0s for scene 1, 0.0 to 44.0s for scene 2; no gaps or overlaps).
   - Text fidelity: On-screen text strictly matches narration. No unmentioned dates/centuries (e.g. no 2879 TCN), no unmentioned numbers except numeral 15 on map.
   - Character schema: 8 characters with valid costumes and $\ge 2$ identification tokens in `dauHieu`.
   - Shot sizing: Close-up percentage $\ge 25\%$; no 4 consecutive frames with same shot size.
   - Stillness: No frames $> 12$s with static camera (`may: "dung"`).

Deliverable:
Write `progress.md` as you work.
Write your structured review report to `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_reviewer_2\handoff.md`.
Conclude with a clear verdict: APPROVE or REQUEST_CHANGES.
Send completion message with verdict.
