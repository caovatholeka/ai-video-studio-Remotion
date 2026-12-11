# BRIEFING — 2026-11-04T14:37:00Z

## Mission
Thẩm định trực quan 12 món kit mới (5 trang phục, 4 địa điểm, 3 hiện vật) và ghi biên bản soát kit cho video "ba-trieu-khoi-nghia", thông qua cổng máy M3.

## 🔒 My Identity
- Archetype: teamwork_worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_reviewer_2
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M3 (Soát kit / Kit Reviewer)

## 🔒 Key Constraints
- Thẩm định trực quan 12 file ảnh của 12 món kit mới trong `out/ba-trieu-khoi-nghia/nhap/kit/*.png` và `kit-ghep.png`.
- Ghi `out/ba-trieu-khoi-nghia/nhap/soat-kit.json` với nguoiLam="worker_m3_kit_engineer" và nguoiSoat="worker_m3_kit_reviewer_2" (bắt buộc khác nhau).
- Chạy cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kit` đạt `✔ Đạt: kit`.
- Chạy cổng liên hoàn `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien,kit` đạt cả 4 bước.
- Không cheat, không hardcode, không dummy.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T14:37:00Z

## Task Summary
- **What to build**: Biên bản thẩm định soát kit `out/ba-trieu-khoi-nghia/nhap/soat-kit.json` và nghiệm thu cổng M3.
- **Success criteria**: Cổng kit và 4 bước đầu đều đạt ✔, handoff.md đầy đủ 5 phần.
- **Interface contracts**: `scripts/lib/san.mjs` (SOAT_KIT), `.agents/skills/day-chuyen/SKILL.md` (M3).
- **Code layout**: Kit tại `src/kit/`, kiểm tra tại `out/ba-trieu-khoi-nghia/nhap/`.

## Key Decisions Made
- Tiếp nhận vai trò reviewer độc lập để kiểm định chất lượng kit từ `worker_m3_kit_engineer`.

## Artifact Index
- `out/ba-trieu-khoi-nghia/nhap/soat-kit.json` — Biên bản soát kit
- `handoff.md` — Báo cáo nghiệm thu 5 phần

## Change Tracker
- **Files modified**: TBD
- **Build status**: TBD
- **Pending issues**: Chưa có

## Quality Status
- **Build/test result**: TBD
- **Lint status**: 0
- **Tests added/modified**: TBD

## Loaded Skills
- Source: .agents/skills/day-chuyen/SKILL.md
- Local copy: TBD
- Core methodology: Quy trình dây chuyền tự động M1-M10, cổng kiểm máy.
