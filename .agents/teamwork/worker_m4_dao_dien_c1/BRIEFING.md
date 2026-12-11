# BRIEFING — 2026-11-03T21:00:15Z

## Mission
Xây dựng phân cảnh chi tiết cho Chương 1 (nha-trieu-va-nam-viet) của video bac-thuoc-khoi-dau theo chuẩn day-chuyen M4, đạt 0 lỗi kiem-phan-canh và xuất ảnh thẩm định.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m4_dao_dien_c1
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M4 · Đạo diễn từng chương (Chương 1)

## 🔒 Key Constraints
- File ghi: `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`
- Tiền tố ID: `k101`, `k102`, `k103`...
- 20s đầu video phải có >= 3 khung hình!
- Tỷ lệ khung cận/đặc tả (`co: "can"` hoặc `"dacTa"`) >= 25%.
- Đa dạng mẫu khung: >= 3 mẫu (Portrait, Establishing, MapShot, Artifact, Cards, Crowd). Có >= 1 khung không phải mặt người.
- Mọi khung có máy chuyển động. Khung > 12s TUYỆT ĐỐI không để máy đứng `dung`. Không khung nào dài > 15s.
- Không có 4 khung liền cùng cỡ cảnh, không có 3 khung liền cùng mẫu + cùng địa điểm.
- Phủ thời gian từng cảnh: tu: 0 nối tiếp liên tục, kết thúc đúng thời lượng cảnh (sai số <= 0.05s).
- Khoảnh khắc đắt giá ở Cảnh 4 (cue 2): khung bao phủ câu này PHẢI có co: "can" | "dacTa" hoặc mau: "Artifact".
- Mọi số/năm/tên trên hình BẮT BUỘC có trong lời thoại kịch bản.
- Mỗi khung đều có `lyDo`.
- Chạy cổng `node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-trieu-va-nam-viet` 0 lỗi.
- Xuất ảnh và xem trực quan `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png`.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T21:00:15Z

## Task Summary
- **What to build**: `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`
- **Success criteria**: 0 lỗi lint/kiem-phan-canh, ảnh khung xuất đầy đủ và hợp lý.
- **Interface contracts**: `src/videos/bac-thuoc-khoi-dau/kichban.json`, `phan-canh.json`, `scripts/kiem-phan-canh.mjs`.

## Key Decisions Made
- Thiết kế 17 khung hình (k101 - k117) bao phủ trọn vẹn 4 cảnh của Chương 1 (129.7s, trung vị 7.5s/khung = 7.9 khung/phút).
- Tỷ lệ cận/đặc tả đạt 41% (7/17 khung), vượt sàn 25%.
- Sử dụng đầy đủ 6 mẫu khung: Establishing (4), Artifact (1), Portrait (7), Crowd (3), MapShot (1), Cards (1).
- 6 khung không phải mặt người (Establishing, Artifact, MapShot).
- 20s đầu video có 4 khung hình (k101 - k104 bắt đầu trước mốc 20s), vượt sàn 3 khung.
- 100% chữ trên hình đối chiếu khớp tuyệt đối lời thuyết minh và nhanVat.
- Cổng kiem-phan-canh chạy qua ở chế độ tự động (--tu-dong --code) với 0 lỗi, 0 cảnh báo.
- Xuất 17 ảnh khung và ảnh ghép, kiểm tra trực quan đạt chuẩn bố cục, không đè lấn.

## Artifact Index
- `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json` — Phân cảnh chi tiết Chương 1
- `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png` — Ảnh ghép 17 khung của Chương 1

## Change Tracker
- **Files modified**: `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json` (17 khung hình hoàn thiện)
- **Build status**: `kiem-phan-canh` PASS (0 errors, 0 warnings); `anh-khung` PASS
- **Pending issues**: Không có

## Quality Status
- **Build/test result**: PASS
- **Lint status**: PASS
- **Tests added/modified**: n/a

## Loaded Skills
- Source: .agents/skills/day-chuyen/SKILL.md
- Source: .agents/skills/dao-dien-hinh-anh/SKILL.md
- Source: .agents/skills/doi-ngu/SKILL.md
