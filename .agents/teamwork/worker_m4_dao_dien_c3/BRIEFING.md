# BRIEFING — 2026-11-03T21:00:00Z

## Mission
Xây dựng phân cảnh chi tiết cho Chương 3 (`chinh-sach-cai-tri`) của video `bac-thuoc-khoi-dau`, vượt qua cổng kiểm `kiem-phan-canh` và thẩm định trực quan.

## 🔒 My Identity
- Archetype: implementer, qa, specialist
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m4_dao_dien_c3
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M4 · Đạo diễn Chương 3 (chinh-sach-cai-tri)

## 🔒 Key Constraints
- Tiền tố ID: k301, k302, ...
- Mở đầu bằng Establishing hoặc MapShot mạnh
- Tỷ lệ khung cận/đặc tả (co: "can" | "dacTa") >= 25%
- Đa dạng mẫu khung >= 3 mẫu
- >= 1 khung không phải mặt người: Cảnh 10 c3-boc-lot-va-cong-nap CẦN dùng mẫu Artifact với object: "ngoc-trai-cong-nap", title: "Ngọc trai & Cống phẩm"
- Mọi khung có máy chuyển động, dài > 12s không để máy dung, không khung > 15s
- Không có 4 khung liền cùng cỡ cảnh, không có 3 khung liền cùng mẫu + địa điểm
- Phủ kín thời gian từng cảnh (tu: 0, tu: truoc.den, den: do-dai-canh +- 0.05s)
- Khoảnh khắc đắt giá ở Cảnh 12 (cue 2) phải có co: "can" | "dacTa" hoặc mau: "tu-dung"
- Mọi con số/năm trên hình bắt buộc phải có trong lời thoại kịch bản
- Mỗi khung có trường lyDo
- Cổng kiem-phan-canh 0 lỗi, xuất ảnh và xem kiểm tra

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T20:51:09Z

## Task Summary
- **What to build**: src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json
- **Success criteria**: node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=chinh-sach-cai-tri đạt 0 lỗi, ảnh khung được kiểm tra thẩm mỹ.

## Change Tracker
- **Files modified**:
  - `src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json`: Thiết lập 16 khung (k301-k316) cho 4 cảnh Chương 3.
- **Build status**: `npm run tsc` PASS, `kiem-phan-canh` PASS (0 errors, 0 warnings).
- **Pending issues**: None.

## Quality Status
- **Build/test result**: Pass.
- **Lint status**: Clean.
- **Tests added/modified**: 16 khung hoàn chỉnh, đã xuất ảnh và kiểm tra trực quan.

## Loaded Skills
- Source: .agents/skills/day-chuyen/SKILL.md
- Source: .agents/skills/dao-dien-hinh-anh/SKILL.md
- Source: .agents/skills/doi-ngu/SKILL.md

## Artifact Index
- `src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json`
- `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png`
- `.agents/teamwork/worker_m4_dao_dien_c3/handoff.md`
