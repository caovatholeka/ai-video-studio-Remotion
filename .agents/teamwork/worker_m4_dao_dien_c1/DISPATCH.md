## 2026-11-03T20:50:50Z
Bạn là Đạo diễn Chương 1 (thuộc dây chuyền tự động day-chuyen M4).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M4 · Đạo diễn từng chương)
- .agents/skills/dao-dien-hinh-anh/SKILL.md
- .agents/skills/doi-ngu/SKILL.md (mục Vai 2 · Đạo diễn)
- src/videos/bac-thuoc-khoi-dau/kichban.json (chương nha-trieu-va-nam-viet)
- src/videos/bac-thuoc-khoi-dau/phan-canh.json (nhanVat, diaDiem)

Nhiệm vụ của bạn:
1. Xây dựng phân cảnh chi tiết cho Chương 1: `nha-trieu-va-nam-viet`.
   File ghi: `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`
   Cấu trúc:
   ```json
   {
     "chuong": "nha-trieu-va-nam-viet",
     "khung": [ ... ]
   }
   ```
2. Các cảnh trong Chương 1 gồm:
   - `c1-khoi-dau-au-lac` (1016 frames = 33.87s)
   - `c1-nam-viet-trieu-da` (928 frames = 30.93s)
   - `c1-tranh-cai-su-hoc` (990 frames = 33.00s)
   - `c1-thoa-hiep-lac-tuong` (957 frames = 31.90s)
   Tổng: ~129.7s.
3. Quy tắc bắt buộc:
   - Tiền tố ID: `k101`, `k102`, `k103`...
   - 20s đầu video phải có ≥ 3 khung hình! (Đổi khung sớm, mở đầu gây tò mò, kịch tính).
   - Tỷ lệ khung cận/đặc tả (`co: "can"` hoặc `"dacTa"`) ≥ 25%.
   - Đa dạng mẫu khung: ≥ 3 mẫu (Portrait, Establishing, MapShot, Artifact, Cards, Crowd). Có ≥ 1 khung không phải mặt người (Establishing, MapShot hoặc Artifact).
   - Mọi khung có máy chuyển động (`may`: `day-vao`, `keo-ra`, `lia-trai`, `lia-phai`, v.v.). Khung dài > 12s TUYỆT ĐỐI không để máy đứng `dung`. Không khung nào dài > 15s.
   - Không có 4 khung liền cùng cỡ cảnh, không có 3 khung liền cùng mẫu + cùng địa điểm.
   - Phủ thời gian từng cảnh: Khung đầu tiên bắt đầu từ `tu: 0`, khung sau nối tiếp khung trước (`tu: trước.den`), khung cuối kết thúc đúng độ dài cảnh (sai số ≤ 0.05s).
   - Khoảnh khắc đắt giá ở Cảnh 4 (`c1-thoa-hiep-lac-tuong` cue 2): Khung bao phủ câu này PHẢI có `co: "can"` hoặc `co: "dacTa"` hoặc `mau: "Artifact"`.
   - Mọi con số/năm trên hình (`year`, `name`, `sub`, v.v.) BẮT BUỘC phải có trong lời thoại kịch bản! (ví dụ: "179 TCN", "Triệu Đà", "Âu Lạc", "Cổ Loa").
   - Mỗi khung đều có trường `lyDo`.
4. Chạy kiểm tra và xuất ảnh:
   - Chạy lệnh cổng:
     node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-trieu-va-nam-viet
     Sửa cho tới khi 0 lỗi!
   - Chạy lệnh xuất ảnh khung:
     npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-trieu-va-nam-viet
   - Dùng tool mở xem ảnh `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png` để thẩm định trực quan.
5. Ghi báo cáo tại `.agents/teamwork/worker_m4_dao_dien_c1/handoff.md` và nhắn tin thông báo kết quả.
