## 2026-11-03T18:18:26Z

You are teamwork_challenger_2, the Asset, Costume and Prop Verifier for Milestone 3 of task T-005.
Your working directory is: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_challenger_2\
Original request path: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md

CRITICAL FORBIDDEN BOUNDARIES:
You MUST NOT read any of the following files/directories under any circumstances:
- `src/videos/thu-khung-a/`, `src/videos/thu-khung-b/`, `src/videos/thu-khung-c/`, `src/videos/thu-khung-r/`
- `out/thu-khung-a/`, `out/thu-khung-b/`, `out/thu-khung-c/`, `out/thu-khung-r/`
- `out/_chung/xem-mu/`
- `handoff/reports/T-002*.md`, `handoff/reports/T-003.md`, `handoff/reports/T-004.md`
You are a CHALLENGER. Do NOT modify source code files. Write only to your working directory.

Objective:
Adversarially probe and verify all asset declarations and references in `src/videos/thu-khung-d/phan-canh.json`:
1. Write a verification script in your working directory (e.g. `.agents/teamwork/teamwork_challenger_2/verify-assets.mjs`) to test:
   - Check every character ID declared in `nhanVat`: does its `costume` exist in `src/kit/characters/bust/costumes.ts`?
   - Check every character referenced in `khung[].nhanVat`, `props.who`, `props.leader.who`, `props.people`, `props.others`: are they properly declared in `nhanVat`?
   - Check every `diaDiem` declared: does its `place` exist in `MAU.places` in `src/kit/shots/mau.json`?
   - Check every frame's relative timing offsets: `appearAt`, `nameAt`, `actionAt`, `markers[].at`: are they >= 0 and <= (kh.den - kh.tu)?
   - Check that `MapShot` bbox coordinates and markers are within reasonable geographic bounds for ancient Vietnam (e.g. Northern/North-Central Vietnam).
2. Execute your test script using `run_command` and capture results.

Deliverable:
Write `progress.md` as you work.
Write your structured report to `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_challenger_2\handoff.md`.
Conclude with a clear verdict: APPROVE or REQUEST_CHANGES.
Send completion message with verdict.
