## 2026-11-03T20:51:09Z
Bạn là Đạo diễn Chương 3 (thuộc dây chuyền tự động day-chuyen M4).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M4 · Đạo diễn từng chương)
- .agents/skills/dao-dien-hinh-anh/SKILL.md
- .agents/skills/doi-ngu/SKILL.md (mục Vai 2 · Đạo diễn)
- src/videos/bac-thuoc-khoi-dau/kichban.json (chương chinh-sach-cai-tri)
- src/videos/bac-thuoc-khoi-dau/phan-canh.json (nhanVat, diaDiem)

Nhiệm vụ của bạn:
1. Xây dựng phân cảnh chi tiết cho Chương 3: `chinh-sach-cai-tri`.
   File ghi: `src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json`
   Cấu trúc:
   ```json
   {
     "chuong": "chinh-sach-cai-tri",
     "khung": [ ... ]
   }
   ```
2. Các cảnh trong Chương 3 gồm:
   - `c3-thiet-che-do-ho` (1041 frames = 34.70s)
   - `c3-boc-lot-va-cong-nap` (1066 frames = 35.53s)
   - `c3-am-muu-dong-hoa` (1079 frames = 35.97s)
   - `c3-ngon-lua-hai-ba-trung` (1077 frames = 35.90s)
   Tổng: ~142.1s.
3. Quy tắc bắt buộc:
   - Tiền tố ID: `k301`, `k302`, `k303`...
   - Mở đầu chương bằng khung Establishing hoặc MapShot mạnh (thiết chế đô hộ, phủ thứ sử hoặc bản đồ quận huyện).
   - Tỷ lệ khung cận/đặc tả (`co: "can"` hoặc `"dacTa"`) ≥ 25%.
   - Đa dạng mẫu khung: ≥ 3 mẫu (Portrait, Establishing, MapShot, Artifact, Cards, Crowd).
   - Có ≥ 1 khung không phải mặt người: Cảnh 10 `c3-boc-lot-va-cong-nap` CẦN dùng mẫu `Artifact` với `object: "ngoc-trai-cong-nap"`, `title: "Ngọc trai & Cống phẩm"` để thể hiện chính sách bóc lột cống nạp ngọc trai biển sâu, ngà voi, sừng tê!
   - Mọi khung có máy chuyển động (`may`: `day-vao`, `keo-ra`, `lia-trai`, `lia-phai`, v.v.). Khung dài > 12s TUYỆT ĐỐI không để máy đứng `dung`. Không khung nào dài > 15s.
   - Không có 4 khung liền cùng cỡ cảnh, không có 3 khung liền cùng mẫu + cùng địa điểm.
   - Phủ thời gian từng cảnh: Khung đầu tiên bắt đầu từ `tu: 0`, khung sau nối tiếp khung trước (`tu: trước.den`), khung cuối kết thúc đúng độ dài cảnh (sai số ≤ 0.05s).
   - Khoảnh khắc đắt giá ở Cảnh 12 (`c3-ngon-lua-hai-ba-trung` cue 2): Khung bao phủ câu này PHẢI có `co: "can"` hoặc `co: "dacTa"` hoặc `mau: "tu-dung"`.
   - Mọi con số/năm trên hình (`year`, `name`, `sub`, v.v.) BẮT BUỘC phải có trong lời thoại kịch bản! (ví dụ: "Tô Định", "Hai Bà Trưng", "Trưng Trắc", "năm 40").
   - Mỗi khung đều có trường `lyDo`.
4. Chạy kiểm tra và xuất ảnh:
   - Chạy lệnh cổng:
     node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=chinh-sach-cai-tri
     Sửa cho tới khi 0 lỗi!
   - Chạy lệnh xuất ảnh khung:
     npm run anh-khung -- bac-thuoc-khoi-dau --chuong=chinh-sach-cai-tri
   - Dùng tool mở xem ảnh `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png` để thẩm định trực quan.
5. Ghi báo cáo tại `.agents/teamwork/worker_m4_dao_dien_c3/handoff.md` và nhắn tin thông báo kết quả.
