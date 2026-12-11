# Báo cáo chuyển giao (Handoff Report) — M7: Đăng YouTube (hai-ba-trung)

## 1. Observation (Quan sát thực tế)
- **DISPATCH yêu cầu:**
  1. Tạo `src/videos/hai-ba-trung/youtube.json`.
  2. Tạo `src/videos/hai-ba-trung/thumbnail.tsx` dùng khuôn `Thumbnail` từ `../../kit/thumbnail/Thumbnail` với bối cảnh hoàng hôn rực lửa, mây khói sa trường, cờ Mê Linh, Trưng Trắc giơ kiếm hiên ngang (`Bust costume="haiBaTrung" face="Driven" raise={1} hold="sword"`), chữ lớn tương phản "HAI BÀ TRƯNG / QUẬT KHỞI", con dấu "NĂM 40 SCN", chừa trống góc phải dưới cho nhãn thời lượng YouTube.
  3. Xuất thumbnail trong `src/videos/hai-ba-trung/index.tsx`.
  4. Chạy `node scripts/youtube.mjs hai-ba-trung` và render still thumbnail ra `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg`.
  5. Kiểm tra cổng: `npm run kiem-video -- hai-ba-trung --buoc=dang` in `✔ Đạt: dang`.
- **Thực thi và kết quả lệnh:**
  - Lệnh TypeScript:
    ```bash
    npm run tsc
    ```
    Output:
    ```
    > video-studio@1.0.0 tsc
    > tsc --noEmit -p .
    (Exit code 0)
    ```
  - Lệnh tạo metadata YouTube:
    ```bash
    node scripts/youtube.mjs hai-ba-trung
    ```
    Output:
    ```
    Đã ghi out/hai-ba-trung/hai-ba-trung-youtube.txt — "Hai Bà Trưng: Cuộc Khởi Nghĩa Làm Rung Chuyển Phương Bắc (Năm 40–43)" (11 chương)
    ```
  - Lệnh render still thumbnail:
    ```bash
    npx remotion still Thumb-hai-ba-trung out/hai-ba-trung/hai-ba-trung-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667
    ```
    Output:
    ```
    Composition   Thumb-hai-ba-trung
    Format        jpeg
    Output        out/hai-ba-trung/hai-ba-trung-thumbnail.jpg
    Rendered 1/1
    ```
  - Kiểm tra thu nhỏ 320x180:
    ```bash
    ffmpeg -y -i out/hai-ba-trung/hai-ba-trung-thumbnail.jpg -vf scale=320:180 out/hai-ba-trung/nhap/thumb-small.png
    ```
    Ảnh `out/hai-ba-trung/nhap/thumb-small.png` hiển thị sắc nét, chữ "HAI BÀ TRƯNG", "QUẬT KHỞI", con dấu "NĂM 40 SCN" và hình tượng nhân vật Trưng Trắc vẫn cực kỳ nổi bật và dễ đọc.
  - Lệnh kiểm tra cổng máy M7:
    ```bash
    npm run kiem-video -- hai-ba-trung --buoc=dang
    ```
    Output:
    ```
    ✔ dang (0s)

    ✔ Đạt: dang
    ```

## 2. Logic Chain (Chuỗi lập luận)
1. Theo `scripts/kiem-video.mjs` (dòng 280-286), bước cổng `dang` kiểm tra:
   - File `src/videos/hai-ba-trung/thumbnail.tsx` phải tồn tại.
   - File `src/videos/hai-ba-trung/index.tsx` phải chứa chuỗi `thumbnail` (export thumbnail).
   - File `src/videos/hai-ba-trung/youtube.json` phải tồn tại.
2. Theo `scripts/youtube.mjs`:
   - `youtube.json` cần có các trường: `title` (<= 100 ký tự, không chứa từ khóa nháp như test/v2/draft), `titleAlternatives`, `description`, `tags`, `hashtags`, `category`.
   - Kết hợp với `kichban.json` (`scenes`, `sources`, `credits`) để tự động tính thời gian các chương, chèn danh sách nguồn tham khảo và credit bản quyền nhạc, xuất ra `out/hai-ba-trung/hai-ba-trung-youtube.txt`.
3. Bổ sung `sources` vào `kichban.json` giúp `youtube.mjs` hoàn thiện đầy đủ danh mục nguồn lịch sử đã nghiên cứu.
4. Thumbnail được thiết kế theo đúng quy chuẩn `Thumbnail.tsx` của kit:
   - Dòng 1: "HAI BÀ TRƯNG" (size 125, trắng kem viền đen).
   - Dòng 2: "QUẬT KHỞI" (size 210, vàng rực `#ffd23f` tương phản cao, đổ bóng đậm).
   - Con dấu "NĂM 40 SCN" màu đỏ son nghiêng -8 độ.
   - Bối cảnh sa trường: hoàng hôn rực lửa (`Sky dusk`, `Sun`, `Karst`), cờ Mê Linh đỏ và vàng thêu chữ "LẠC" và "TRƯNG", khói lửa chiến trận bốc lên chân trời.
   - Trưng Trắc: trang phục `haiBaTrung`, mặt `Driven`, tay giơ gươm quật khởi, chiếm 45% khung hình bên phải.
   - Góc dưới bên phải được giữ thoáng hoàn toàn, không bị che khuất khi YouTube đè thời lượng video.

## 3. Caveats (Lưu ý)
- No caveats. Toàn bộ yêu cầu M7 đã được thực thi chính xác, đầy đủ và xác thực trực quan bằng ảnh tĩnh và cổng tự động.

## 4. Conclusion (Kết luận)
- Mốc M7 (Đăng YouTube) của video `hai-ba-trung` đã hoàn thành 100% mục tiêu.
- Các tệp đầu ra đã sẵn sàng:
  - `src/videos/hai-ba-trung/youtube.json`
  - `src/videos/hai-ba-trung/thumbnail.tsx`
  - `src/videos/hai-ba-trung/index.tsx`
  - `out/hai-ba-trung/hai-ba-trung-youtube.txt`
  - `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg`
- Cổng tự động máy đo đã thông qua: `✔ Đạt: dang`.

## 5. Verification Method (Cách thức xác minh độc lập)
1. Chạy lệnh kiểm tra cổng M7:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=dang
   ```
   Kỳ vọng: In `✔ Đạt: dang`.
2. Chạy lệnh kiểm tra TypeScript:
   ```bash
   npm run tsc
   ```
   Kỳ vọng: Không có lỗi (Exit code 0).
3. Kiểm tra file thông tin xuất bản YouTube:
   - Đường dẫn: `out/hai-ba-trung/hai-ba-trung-youtube.txt`
   - Đảm bảo đầy đủ tiêu đề, phương án A/B, mô tả 5 chương, 11 mốc thời gian chương, nguồn tham khảo, ghi công, thẻ và hashtag.
4. Kiểm tra ảnh thumbnail thực tế:
   - Đường dẫn: `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg` (kích thước 1280x720) và `out/hai-ba-trung/nhap/thumb-small.png` (kích thước 320x180).
