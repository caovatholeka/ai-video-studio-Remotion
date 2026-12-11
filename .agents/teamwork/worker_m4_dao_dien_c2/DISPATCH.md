## 2026-11-03T20:50:59Z
Bạn là Đạo diễn Chương 2 (thuộc dây chuyền tự động day-chuyen M4).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M4 · Đạo diễn từng chương)
- .agents/skills/dao-dien-hinh-anh/SKILL.md
- .agents/skills/doi-ngu/SKILL.md (mục Vai 2 · Đạo diễn)
- src/videos/bac-thuoc-khoi-dau/kichban.json (chương nha-han-thon-tinh)
- src/videos/bac-thuoc-khoi-dau/phan-canh.json (nhanVat, diaDiem)

Nhiệm vụ của bạn:
1. Xây dựng phân cảnh chi tiết cho Chương 2: `nha-han-thon-tinh`.
   File ghi: `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json`
   Cấu trúc:
   ```json
   {
     "chuong": "nha-han-thon-tinh",
     "khung": [ ... ]
   }
   ```
2. Các cảnh trong Chương 2 gồm:
   - `c2-de-che-han-vu-de` (984 frames = 32.80s)
   - `c2-loan-cung-dinh-nam-viet` (1003 frames = 33.43s)
   - `c2-chien-hoa-nam-111-tcn` (983 frames = 32.77s)
   - `c2-chia-dat-chin-quan` (997 frames = 33.23s)
   Tổng: ~132.2s.
3. Quy tắc bắt buộc:
   - Tiền tố ID: `k201`, `k202`, `k203`...
   - Mở đầu chương bằng một khung Establishing hoặc MapShot mạnh (Đế chế Đại Hán, kinh đô Trường An hoặc bản đồ bành trướng).
   - Tỷ lệ khung cận/đặc tả (`co: "can"` hoặc `"dacTa"`) ≥ 25%.
   - Đa dạng mẫu khung: ≥ 3 mẫu (Portrait, Establishing, MapShot, Cards, Crowd). Có ≥ 1 khung không phải mặt người (Establishing hoặc MapShot).
   - Mọi khung có máy chuyển động (`may`: `day-vao`, `keo-ra`, `lia-trai`, `lia-phai`, v.v.). Khung dài > 12s TUYỆT ĐỐI không để máy đứng `dung`. Không khung nào dài > 15s.
   - Không có 4 khung liền cùng cỡ cảnh, không có 3 khung liền cùng mẫu + cùng địa điểm.
   - Phủ thời gian từng cảnh: Khung đầu tiên bắt đầu từ `tu: 0`, khung sau nối tiếp khung trước (`tu: trước.den`), khung cuối kết thúc đúng độ dài cảnh (sai số ≤ 0.05s).
   - Khoảnh khắc đắt giá ở Cảnh 7 (`c2-chien-hoa-nam-111-tcn` cue 2): Khung bao phủ câu này PHẢI có `co: "can"` hoặc `co: "dacTa"` hoặc `mau: "tu-dung"`.
   - Mọi con số/năm trên hình (`year`, `name`, `sub`, v.v.) BẮT BUỘC phải có trong lời thoại kịch bản! (ví dụ: "111 TCN", "Hán Vũ Đế", "Lộ Bác Đức", "9 quận", "Giao Chỉ", "Cửu Chân", "Nhật Nam").
   - Mỗi khung đều có trường `lyDo`.
4. Chạy kiểm tra và xuất ảnh:
   - Chạy lệnh cổng:
     node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-han-thon-tinh
     Sửa cho tới khi 0 lỗi!
   - Chạy lệnh xuất ảnh khung:
     npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-han-thon-tinh
   - Dùng tool mở xem ảnh `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-han-thon-tinh.png` để thẩm định trực quan.
5. Ghi báo cáo tại `.agents/teamwork/worker_m4_dao_dien_c2/handoff.md` và nhắn tin thông báo kết quả.
