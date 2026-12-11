## 2026-11-03T21:42:13Z
Bạn là Chuyên viên Đăng YouTube (thuộc dây chuyền tự động day-chuyen M7).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M7 · Đăng YouTube)
- .agents/skills/dang-youtube/SKILL.md
- src/videos/bac-thuoc-khoi-dau/kichban.json
- src/videos/bac-thuoc-khoi-dau/index.tsx

Nhiệm vụ của bạn:
1. Tạo file `src/videos/bac-thuoc-khoi-dau/youtube.json`:
   - `title`: Tiêu đề hấp dẫn, chuẩn SEO YouTube (≤ 70 ký tự, có từ khoá chính và yếu tố tò mò).
   - `titleAlternatives`: 2 phương án tiêu đề thay thế để thử nghiệm.
   - `description`: 2 câu đầu là móc câu tò mò trước nút "Xem thêm" + 1 đoạn tóm tắt nội dung 3 chương (Nhà Triệu, Nhà Hán thôn tính, Chính sách áp bức và khởi nghĩa Hai Bà Trưng).
   - `tags`: 12–15 thẻ từ khoá chính (lịch sử việt nam, bắc thuộc, nhà triệu, triệu đà, âu lạc, hán vũ đế, lộ bác đức, giao chỉ, cửu chân, tô định, hai bà trưng, trưng trắc, luy lâu).
   - `hashtags`: ["#LichSuVietNam", "#BacThuoc", "#HaiBaTrung"].
   - `category`: "Giáo dục".

2. Tạo file `src/videos/bac-thuoc-khoi-dau/thumbnail.tsx`:
   - Dùng khuôn `Thumbnail` từ `../../kit/thumbnail/Thumbnail`.
   - Bối cảnh: bầu trời hoàng hôn rực lửa hoặc chiến địa khói lửa cổ xưa (`Sky`, `Sun`, `Karst`, `Wall` hoặc `PlaceBg`).
   - 1 chủ thể TO chiếm 40-50% khung: `Bust` (Trưng Trắc `haiBaTrung` giơ giáo hoặc Triệu Đà `trieuDa`, nét mặt `Driven` hoặc `Solemn`, `placeBust(...)`).
   - Chữ lớn ≤ 4 từ, 2 dòng viền đen dày, font "headline", màu nổi bật `#ffd23f` và `#fff6e0`:
     Dòng 1: "1.000 NĂM", Dòng 2: "BẮC THUỘC" (hoặc "KHỞI ĐẦU / BẮC THUỘC").
   - Điểm nhấn con dấu: `stamp={{ text: "111 TCN", x: 90, y: 470 }}` (hoặc dấu mốc năm).
   - Góc dưới bên phải để trống (chừa chỗ cho thời lượng video của YouTube).

3. Cập nhật `src/videos/bac-thuoc-khoi-dau/index.tsx`:
   - Import component thumbnail từ `./thumbnail`.
   - Bổ sung `thumbnail: BacThuocThumbnail` vào `export default { slug, component: Video, durationInFrames: total, kichban, thumbnail: BacThuocThumbnail };`.

4. Kiểm tra và xuất file:
   - Chạy lệnh: `node scripts/youtube.mjs bac-thuoc-khoi-dau`
   - Chạy lệnh xuất thumbnail:
     `npx remotion still Thumb-bac-thuoc-khoi-dau out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667`
   - Mở xem ảnh thumbnail bằng tool để kiểm tra trực quan.
   - Chạy cổng kiểm tra máy:
     `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang`
     Đảm bảo cổng in ra `✔ dang` và `✔ Đạt: dang`.
   - Kiểm tra chuỗi:
     `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang`

5. Ghi báo cáo tại `.agents/teamwork/worker_m7_dang_youtube/handoff.md` và nhắn tin thông báo kết quả.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
