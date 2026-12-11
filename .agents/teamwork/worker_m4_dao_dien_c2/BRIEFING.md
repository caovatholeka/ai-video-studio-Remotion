# BRIEFING — 2026-11-03T21:00:00Z

## Mission
Xây dựng phân cảnh chi tiết cho Chương 2: `nha-han-thon-tinh` của video `bac-thuoc-khoi-dau`, đáp ứng mọi quy tắc của đạo diễn hình ảnh và vượt qua cổng kiểm tra `kiem-phan-canh.mjs`.

## 🔒 My Identity
- Archetype: implementer, qa, specialist
- Roles: Đạo diễn Chương 2 (day-chuyen M4)
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m4_dao_dien_c2
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M4 · Đạo diễn từng chương (Chương 2: nha-han-thon-tinh)

## 🔒 Key Constraints
- File đích: `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json`
- Cấu trúc: `{"chuong": "nha-han-thon-tinh", "khung": [...]}`
- Tiền tố ID: `k201`, `k202`, `k203`...
- Mở đầu chương bằng Establishing hoặc MapShot mạnh (Đế chế Đại Hán, Trường An hoặc bản đồ bành trướng)
- Tỷ lệ cận/đặc tả (`co: "can"` hoặc `"dacTa"`) >= 25%
- Đa dạng mẫu: >= 3 mẫu khác nhau (Portrait, Establishing, MapShot, Cards, Crowd...), >= 1 khung không phải mặt người
- Chuyển động máy: Không có khung đứng yên (`may: "dung"`) nếu > 12s, không khung > 15s
- Nhịp điệu: Không 4 khung liền cùng cỡ cảnh, không 3 khung liền cùng mẫu + cùng địa điểm
- Khớp thời lượng từng cảnh (sai số <= 0.05s)
- Khoảnh khắc đắt giá Cảnh 7 cue 2 bắt buộc `can`/`dacTa` hoặc `tu-dung`
- Mọi con số/năm trên hình BẮT BUỘC xuất hiện trong lời thoại kịch bản
- Mỗi khung có `lyDo`
- Kiểm tra bằng lệnh: `node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-han-thon-tinh`
- Xuất và kiểm tra ảnh: `npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-han-thon-tinh` và xem `khung-ghep-nha-han-thon-tinh.png`

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T21:00:00Z

## Task Summary
- **What to build**: `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json`
- **Success criteria**: Cổng kiểm tra `scripts/kiem-phan-canh.mjs` đạt 0 lỗi, ảnh khung render 16/16 khung và ảnh ghép hoàn chỉnh.
- **Interface contracts**: `phan-canh.json`, `kichban.json`, `scripts/kiem-phan-canh.mjs`

## Change Tracker
- **Files modified**:
  - `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json`: Tạo 16 khung hình chi tiết (k201 - k216) cho 4 cảnh của Chương 2.
- **Build status**: `npm run tsc` PASS (exit code 0). Cổng `scripts/kiem-phan-canh.mjs` PASS (exit code 0).
- **Pending issues**: Không có

## Quality Status
- **Build/test result**: Pass hoàn toàn (cả tsc và kiểm tra phân cảnh)
- **Lint status**: N/A
- **Tests added/modified**: `khung/nha-han-thon-tinh.json` đạt chuẩn chất lượng với 31% cận/đặc tả, 5 mẫu khung, 16 khung thời lượng trung vị 8.3s/khung.

## Loaded Skills
- Source: .agents/skills/day-chuyen/SKILL.md, dao-dien-hinh-anh/SKILL.md, doi-ngu/SKILL.md
- Core methodology: Quy tắc phân cảnh điện ảnh, chia khung hình, động máy, nhịp điệu thị giác.
