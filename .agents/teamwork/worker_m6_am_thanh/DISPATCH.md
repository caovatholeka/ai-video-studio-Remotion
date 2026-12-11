## 2026-11-03T21:18:43Z
Bạn là Kỹ sư Âm thanh (thuộc dây chuyền tự động day-chuyen M6).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M6 · Âm thanh)
- .agents/skills/am-thanh/SKILL.md
- src/videos/bac-thuoc-khoi-dau/kichban.json
- src/videos/bac-thuoc-khoi-dau/khung/*.json

Nhiệm vụ của bạn:
1. Tra cứu kho nhạc nền và âm thanh:
   - Tra kho nhạc nền: chạy lệnh `npm run music:list` (hoặc tra theo mood: `a-dong`, `hung-trang`, `bi-trang`, `cang-thang`, `yen-binh`).
   - Tra thư viện âm thanh: chạy lệnh `node scripts/sfx/list.mjs` hoặc đọc `src/kit/audio/sfx-library.json`.
2. Bố trí nhạc nền (`music`) trong `src/videos/bac-thuoc-khoi-dau/kichban.json`:
   - Gán `music` phù hợp cho từng cảnh hoặc đặt `music` mặc định ở cấp video (`kichban.music`) và chỉ định bài riêng theo tính chất từng cảnh (ví dụ: mở đầu trầm hùng, chiến tranh căng thẳng, bi tráng thời kỳ ách đô hộ, cao trào khởi nghĩa Hai Bà Trưng).
   - Tuyệt đối không để cảnh nào thiếu `music` (hoặc để `null` nếu cố ý im lặng).
3. Bố trí tiếng động (`sfx`) vào các khung hình trong `src/videos/bac-thuoc-khoi-dau/khung/*.json`:
   - Thêm trường `"sfx": ["<id>@<giây>:<volume>"]` vào các khung hình (ví dụ: `"sfx": ["kiem-cham@2.5:0.4"]`).
   - BẮT BUỘC: 3 khoảnh khắc đắt giá của video (tại cảnh 4 Chương 1, cảnh 7 Chương 2, cảnh 12 Chương 3) PHẢI CÓ ÍT NHẤT 1 TIẾNG ĐỘNG SFX bao phủ thời gian câu thoại đó!
   - Chỉ sử dụng các ID sfx có trong `sfx-library.json` (như: `trong-tran`, `tu-va`, `kiem-cham`, `ten-bay`, `go-vo`, `song-bien`, `lua-chay`, `dong-dau`, `vut-chuyen-canh`, `reo-ho`, `ho-xung-tran`, v.v.).
   - Chỉ sửa trường `sfx` trong file khung (và `music` trong kichban.json), không làm thay đổi các trường hình ảnh đã soát ở M5 để tránh làm cũ vân tay hình ảnh!
4. Kiểm âm bàn trộn (Audio Mix Check):
   - Chạy lệnh `npm run mix -- bac-thuoc-khoi-dau`
   - Đảm bảo giọng thuyết minh nổi hơn nền ≥ 10 dB trên phần lớn câu (tối đa 10% câu ở mức 6–10 dB, và 0 câu < 6 dB). Nếu nền át giọng, hạ bớt volume sfx hoặc music của cảnh đó (ví dụ giảm volume xuống 0.2–0.35).
5. Kiểm tra cổng máy:
   - Chạy lệnh: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh`
   - Đảm bảo cổng in ra `✔ am-thanh` và `✔ Đạt: am-thanh`.
   - Kiểm tra chuỗi các bước:
     `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh`
6. Ghi báo cáo tại `.agents/teamwork/worker_m6_am_thanh/handoff.md` và nhắn tin thông báo kết quả.
