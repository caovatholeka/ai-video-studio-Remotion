# BRIEFING — 2026-11-03T18:07:30Z

## Mission
Investigate shot templates (mau.json, PlanTrack.tsx, catalog), phan-canh.json schema, shot sizes/camera, historical props/scenery, and kiem-phan-canh validator for T-005.

## 🔒 My Identity
- Archetype: explorer
- Roles: explorer, Shot Templates and Props Specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\teamwork_explorer_survey_2\
- Original parent: dfd00d8c-661c-46fb-8d86-b73fa53a4c21
- Milestone: Survey 2 - Shot Templates, Props, and Validation Investigation

## 🔒 Key Constraints
- Read-only investigation — do NOT implement
- MUST NOT read forbidden files: src/videos/thu-khung-a/, src/videos/thu-khung-b/, src/videos/thu-khung-c/, src/videos/thu-khung-r/, out/thu-khung-a/, out/thu-khung-b/, out/thu-khung-c/, out/thu-khung-r/, out/_chung/xem-mu/, handoff/reports/T-002*.md, handoff/reports/T-003.md, handoff/reports/T-004.md
- DO NOT use `tu-dung` (self-built template is forbidden in T-005; only use standard templates from mau.json)
- Write only to working directory

## Current Parent
- Conversation ID: dfd00d8c-661c-46fb-8d86-b73fa53a4c21
- Updated: 2026-11-03T18:07:30Z

## Investigation State
- **Explored paths**:
  - `src/kit/shots/mau.json`, `PlanTrack.tsx`, `common.tsx`, `Portrait.tsx`, `Crowd.tsx`, `Artifact.tsx`, `Establishing.tsx`, `MapShot.tsx`, `Cards.tsx`
  - `src/gallery/ShotsCatalog.tsx`, `src/Root.tsx`
  - `scripts/kiem-phan-canh.mjs`
  - `src/videos/thu-khung-d/kichban.json`, `index.tsx`, `phan-canh.json`, `scenes/ToChucXaHoi.tsx`
  - `src/kit/characters/bust/costumes.ts`, `Bust.tsx`
  - `src/kit/scenery/van-lang.tsx`, `prehistoric.tsx`
  - `src/kit/props/van-lang.tsx`, `props.tsx`
  - `.agents/skills/doi-ngu/SKILL.md`, `dao-dien-hinh-anh/SKILL.md`
- **Key findings**:
  - Exactly 6 shot templates exist in `mau.json`: `Portrait`, `Crowd`, `Artifact`, `Establishing`, `MapShot`, `Cards`.
  - `tu-dung` is strictly forbidden in T-005: `ToChucXaHoi.tsx` calls `PlanTrack` without `custom` prop; using `tu-dung` crashes at runtime and fails `kiem-phan-canh --code`.
  - All 12 places in `mau.places` are implemented in `PlaceBg` (`common.tsx`). For Văn Lang, `cung-dien`, `nha-san`, `ruong-lua`, `nui-nghia-linh`, `ben-song` fit perfectly.
  - Costumes available for Văn Lang: `hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu`.
  - `kiem-phan-canh.mjs` enforces zero extra digits/years on screen that are not in narration (e.g. "2879 TCN" is NOT in narration of thu-khung-d, so it would cause an error!).
  - Shot durations > 12s cannot have static camera (`may: "dung"`), must have movement (`day-vao`, etc.).
  - Close-up percentage (`co: "can" | "dacTa"`) must be >= 25%.
  - Seamless scene coverage: scene 1 is 42.0s, scene 2 is 44.0s.
- **Unexplored areas**: None for survey scope.

## Key Decisions Made
- All survey objectives addressed with direct code evidence.
- Ready to write comprehensive `handoff.md`.

## Artifact Index
- DISPATCH.md — Incoming dispatch message
- progress.md — Progress and heartbeat tracking
- BRIEFING.md — Situational awareness
- handoff.md — Complete 5-component report
