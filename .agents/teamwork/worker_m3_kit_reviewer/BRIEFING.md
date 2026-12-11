# BRIEFING — 2026-11-04T14:31:30Z

## Mission
Thẩm định và soát 12 món kit mới cho video "ba-trieu-khoi-nghia", xuất file `out/ba-trieu-khoi-nghia/nhap/soat-kit.json`, vượt qua cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kit` và kiểm tra liên hoàn 4 bước.

## 🔒 My Identity
- Archetype: teamwork_worker
- Roles: qa, implementer, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_reviewer
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M3 Soát kit (ba-trieu-khoi-nghia)

## 🔒 Key Constraints
- Thẩm định trực quan 12 món kit mới: 5 trang phục (baTrieu, trieuQuocDat, lucDan, nghiaQuan, linhDongNgo), 4 địa điểm (nui-nua, bo-dien, sa-truong-cuu-chan, doanh-trai-dong-ngo), 3 hiện vật (voi-chien-mot-nga, guoc-nga-tram-vang, kiem-co-dong-ngo).
- Không gian lận: không hardcode kết quả, không tạo facade.
- Ghi nhận xét chuẩn xác vào `out/ba-trieu-khoi-nghia/nhap/soat-kit.json` (nguoiLam != nguoiSoat).
- Cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kit` và liên hoàn 4 bước phải xanh.
- Báo cáo handoff.md 5 phần chuẩn chỉnh và gửi tin nhắn về parent fde122d0-e5a1-4c26-b8ba-d61520392329.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T14:21:00Z

## Task Summary
- **What to build**: Thẩm định trực quan 12 file ảnh của 12 món kit + kit-ghep.png; xuất file soat-kit.json; kiểm tra qua cổng kiem-video.
- **Success criteria**: Cổng npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kit và 4 bước đầu đạt 100% xanh. ĐÃ HOÀN THÀNH.
- **Interface contracts**: scripts/lib/san.mjs § SOAT_KIT; .agents/skills/day-chuyen/SKILL.md § M3 Soát kit.
- **Code layout**: AGENTS.md

## Key Decisions Made
- Kiểm tra thẩm định kỹ lưỡng bằng mắt đối với toàn bộ 12 file ảnh kit đơn lẻ và ảnh ghép kit-ghep.png. Toàn bộ 12 món đều đạt cả 4 tiêu chuẩn (nhanRa, thoiKy, tiLe, loi).
- Ghi file `out/ba-trieu-khoi-nghia/nhap/soat-kit.json` với `nguoiLam: "worker_m3_kit_engineer"`, `nguoiSoat: "worker_m3_kit_reviewer"`.

## Artifact Index
- out/ba-trieu-khoi-nghia/nhap/soat-kit.json — Bảng đánh giá soát kit
- .agents/teamwork/worker_m3_kit_reviewer/handoff.md — Báo cáo nghiệm thu

## Change Tracker
- **Files modified**: out/ba-trieu-khoi-nghia/nhap/soat-kit.json
- **Build status**: pass (cả kit và liên hoàn 4 bước)
- **Pending issues**: none

## Quality Status
- **Build/test result**: pass (npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien,kit)
- **Lint status**: 0 violations
- **Tests added/modified**: soat-kit.json created and automated gate passed

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
- **Local copy**: .agents/skills/day-chuyen/SKILL.md
- **Core methodology**: Dây chuyền tự động làm video qua các cổng kiểm định chất lượng nghiêm ngặt
- **Source**: .agents/skills/bo-sung-kit/SKILL.md
- **Local copy**: .agents/skills/bo-sung-kit/SKILL.md
- **Core methodology**: Kiểm tra và hoàn thiện bộ công cụ dùng chung và các tài sản mới
