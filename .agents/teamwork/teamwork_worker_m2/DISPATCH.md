## 2026-11-03T18:09:55Z
You are teamwork_worker_m2, the Framing and Visual Construction Worker for Milestone 2 of task T-005.
Your working directory is: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_worker_m2\
Original request path: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

CRITICAL FORBIDDEN BOUNDARIES:
You MUST NOT read any of the following files/directories under any circumstances:
- `src/videos/thu-khung-a/`, `src/videos/thu-khung-b/`, `src/videos/thu-khung-c/`, `src/videos/thu-khung-r/`
- `out/thu-khung-a/`, `out/thu-khung-b/`, `out/thu-khung-c/`, `out/thu-khung-r/`
- `out/_chung/xem-mu/`
- `handoff/reports/T-002*.md`, `handoff/reports/T-003.md`, `handoff/reports/T-004.md`
You are ONLY permitted to edit:
- `src/videos/thu-khung-d/phan-canh.json`
Draft images and test renders must ONLY be written to `out/thu-khung-d/`.
DO NOT modify any other files (no kit, no kịch bản, no skills, no other videos). DO NOT install packages, DO NOT delete files.

Context & Survey Inputs:
Read the comprehensive survey handoff reports:
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_spec_miner_survey_1\handoff.md` (exact script timing, word timestamps, semantic entities, text fidelity constraints)
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_survey_2\handoff.md` (mau.json templates, validator checks, forbidden tu-dung)
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_survey_3\handoff.md` (detailed 13-frame shot blueprint, costume declarations with >=2 dauHieu tokens, visual directing rules)

Objectives:
1. Implement `src/videos/thu-khung-d/phan-canh.json` based on the survey findings:
   - Declarations for `nhanVat`: hungVuong, lacHau, lacTuong, quanLang, myNuong, boChinh, dongSonNam, dongSonNu (all with costume and >=2 dauHieu tokens).
   - Declarations for `diaDiem`: trieu-dinh, san-chau-chieu, lang-cha, dong-ruong.
   - List of `khung` for 2 scenes (`bo-may-nha-nuoc` 42s, `muoi-lam-bo-va-lang-cha` 44s):
     - Every cue sentence covered by >= 1 frame.
     - Frame times connect seamlessly (0 to 42.0s for scene 1, 0 to 44.0s for scene 2).
     - Standard templates only (`Establishing`, `Portrait`, `Crowd`, `Cards`, `MapShot`). NO `tu-dung`.
     - >= 25% close-ups (`can` / `dacTa`).
     - No frame > 12s with static camera (`may: "dung"`).
     - Text on screen strictly matches narration (no unmentioned numbers/dates).
     - Every frame has meaningful `lyDo`.
2. Run build and verification commands:
   - `npm run kiem-phan-canh -- thu-khung-d --code`
   - `npm run tsc`
   - `npm run anh-khung -- thu-khung-d`
3. Inspect `out/thu-khung-d/nhap/khung-ghep.png` using `view_file` to verify the generated frames with your own eyes.
4. Record actual command outputs and visual observations in your handoff report:
   `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_worker_m2\handoff.md`.
5. Send a completion message back with the verification status.
