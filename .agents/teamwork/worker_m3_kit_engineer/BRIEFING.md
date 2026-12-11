# BRIEFING — 2026-11-04T14:19:00Z

## Mission
Triển khai 5 trang phục, 4 địa điểm, 3 hiện vật mới vào bộ kit dùng chung cho video "ba-trieu-khoi-nghia" theo mốc M3 và đảm bảo kiem-kit 100% SSIM.

## 🔒 My Identity
- Archetype: worker_m3_kit_engineer
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_engineer\
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M3 (Kit Engineer)

## 🔒 Key Constraints
- Follow minimal change principle; only modify what is necessary.
- Do not break existing videos; npm run kiem-kit must pass (100% SSIM).
- Do not cheat; genuine implementations with real SVG rendering and proper state.
- Support time parameters ("ngay" | "chieu" | "dem") for all 4 new places.
- Register all 5 costumes, 4 places, and 3 artifacts into respective files and mau.json.
- Output preview images via npm run xem-kit -- ba-trieu-khoi-nghia and inspect them.
- Produce 5-component handoff report.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T14:05:28Z

## Task Summary
- **What to build**: 5 new costumes (baTrieu, trieuQuocDat, lucDan, nghiaQuan, linhDongNgo), 4 new places (nui-nua, bo-dien, sa-truong-cuu-chan, doanh-trai-dong-ngo), 3 new artifacts (voi-chien-mot-nga, guoc-nga-tram-vang, kiem-co-dong-ngo).
- **Success criteria**: npm run xem-kit passes & generates kit-ghep.png; npm run kiem-kit passes 100%; npm run tsc passes.
- **Interface contracts**: src/kit/shots/mau.json, src/kit/characters/bust/costumes.ts, src/kit/shots/common.tsx, src/kit/shots/Artifact.tsx
- **Code layout**: src/kit/

## Key Decisions Made
- Designed costumes adhering to authentic Vietnamese and Eastern Wu Three Kingdoms historical styling.
- Created `src/kit/scenery/ba-trieu.tsx` and `src/kit/props/ba-trieu.tsx` to maintain clean modularity following the repo's established `van-lang.tsx` pattern.
- Registered all 12 items into `mau.json`, `costumes.ts`, `common.tsx`, and `Artifact.tsx`.
- Successfully validated 12/12 preview images in `kit-ghep.png`.
- Achieved 100% (1.0000) SSIM across all 29 baseline frames in `npm run kiem-kit`.

## Artifact Index
- .agents/teamwork/worker_m3_kit_engineer/DISPATCH.md — Dispatch log
- .agents/teamwork/worker_m3_kit_engineer/BRIEFING.md — Situational awareness
- .agents/teamwork/worker_m3_kit_engineer/progress.md — Liveness heartbeat
- .agents/teamwork/worker_m3_kit_engineer/handoff.md — 5-component handoff report
- src/kit/props/ba-trieu.tsx — 3 new artifacts / props
- src/kit/scenery/ba-trieu.tsx — 4 new scenery / place components
- out/ba-trieu-khoi-nghia/nhap/kit-ghep.png — 12-item preview composite

## Change Tracker
- **Files modified**:
  - `src/kit/characters/bust/costumes.ts`: Added 5 costumes (`baTrieu`, `trieuQuocDat`, `lucDan`, `nghiaQuan`, `linhDongNgo`).
  - `src/kit/shots/common.tsx`: Registered 4 places in `PlaceId`, `PLACES`, and `PlaceBg`.
  - `src/kit/shots/Artifact.tsx`: Registered 3 artifacts in `ARTIFACTS`.
  - `src/kit/shots/mau.json`: Registered 4 places and 3 objects.
  - `src/kit/props/ba-trieu.tsx`: Created components for 3 artifacts (`WhiteWarElephant`, `IvoryClogsAndHairpin`, `AncientEasternWuSword`).
  - `src/kit/scenery/ba-trieu.tsx`: Created components for 4 places (`NuiNuaScenery`, `BoDienFortressScenery`, `SaTruongCuuChanScenery`, `DongNgoCampScenery`).
- **Build status**: PASS (`tsc` exit 0, `kiem-kit` 100% SSIM)
- **Pending issues**: Ready for kit review (`soat-kit.json`) by the reviewer agent.

## Quality Status
- **Build/test result**: `tsc` exit 0; `kiem-kit` passed 29/29 frames with 1.0000 SSIM; `xem-kit` 12/12 rendered.
- **Lint status**: Clean.
- **Tests added/modified**: `xem-kit` composite and `kiem-kit` regression run verified.

## Loaded Skills
- Source: .agents/skills/day-chuyen/SKILL.md
- Core methodology: Step M3 Kit Engineer workflow
- Source: .agents/skills/bo-sung-kit/SKILL.md
- Core methodology: Kit expansion and registry
- Source: .agents/skills/nhan-vat/SKILL.md
- Core methodology: Bust costume definitions and Peeps integration
- Source: .agents/skills/boi-canh/SKILL.md
- Core methodology: SVG landscape, buildings, atmosphere composing
