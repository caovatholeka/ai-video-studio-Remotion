# Handoff Report — M7 · Đăng YouTube (`bac-thuoc-khoi-dau`)

## 1. Observation
- File `src/videos/bac-thuoc-khoi-dau/youtube.json` được tạo mới với cấu hình:
  - `title`: `"1.000 Năm Bắc Thuộc Bắt Đầu Như Thế Nào? Sự Thật Bạn Chưa Biết"` (62 ký tự, chuẩn SEO ≤ 70 ký tự, có từ khóa chính và yếu tố tò mò).
  - `titleAlternatives`: 2 phương án thay thế A/B test chuẩn SEO:
    1. `"Khởi Đầu 1.000 Năm Bắc Thuộc: Nước Mất Nhà Tan Hay Kế Sách Triệu Đà?"`
    2. `"Bí Mật Khởi Đầu 1.000 Năm Bắc Thuộc Và Ngọn Lửa Khởi Nghĩa Mê Linh"`
  - `description`: 2 câu đầu tạo hook gây tò mò trước nút "Xem thêm", kèm tóm tắt chi tiết 3 chương (Chương 1: Nhà Triệu và nước Nam Việt, Chương 2: Nhà Hán thôn tính, Chương 3: Chính sách áp bức và khởi nghĩa Hai Bà Trưng).
  - `tags`: 15 thẻ từ khóa chính (`"lịch sử việt nam"`, `"bắc thuộc"`, `"1000 năm bắc thuộc"`, `"nhà triệu"`, `"triệu đà"`, `"âu lạc"`, `"an dương vương"`, `"hán vũ đế"`, `"lộ bác đức"`, `"giao chỉ"`, `"cửu chân"`, `"tô định"`, `"hai bà trưng"`, `"trưng trắc"`, `"luy lâu"`).
  - `hashtags`: `["#LichSuVietNam", "#BacThuoc", "#HaiBaTrung"]`.
  - `category`: `"Giáo dục"`.
- File `src/videos/bac-thuoc-khoi-dau/thumbnail.tsx` được tạo mới:
  - Sử dụng khuôn `Thumbnail` từ `../../kit/thumbnail/Thumbnail`.
  - Bối cảnh: bầu trời hoàng hôn rực lửa (`Sky preset="dusk"`), vầng thái dương (`Sun`), dãy núi đá vôi cổ xưa (`Karst`), thành quách cổ (`CityWall`), ngọn lửa chiến địa rực sáng (`Flames`).
  - Chủ thể: Trưng Trắc (`costume="haiBaTrung"`, `face="Driven"`, giơ kiếm `hold="sword"`, `raise={1}`, `backProp="spear"`, `flip={true}`, `placeBust(1460, 520, 0.94)`) chiếm 40-50% diện tích khung hình, nổi bật, uy nghiêm.
  - Chữ lớn: 2 dòng viền đen dày, font "headline", màu nổi bật: Dòng 1: `"1.000 NĂM"` (120px, `#fff6e0`), Dòng 2: `"BẮC THUỘC"` (200px, `#ffd23f`), có spacer 65px tránh đè dấu tiếng Việt.
  - Con dấu năm đỏ: `stamp={{ text: "111 TCN", x: 90, y: 560 }}` mô phỏng dấu mộc ấn cổ.
  - Góc dưới bên phải để trống, không bị che bởi huy hiệu thời lượng của YouTube.
- File `src/videos/bac-thuoc-khoi-dau/index.tsx` được cập nhật:
  - Dòng 10: `import { BacThuocThumbnail } from "./thumbnail";`
  - Dòng 16: `export default { slug: "bac-thuoc-khoi-dau", component: Video, durationInFrames: total, kichban, thumbnail: BacThuocThumbnail };`
- Kiểm tra kiểu: `npm run tsc` kết thúc với mã 0, không có lỗi TypeScript.
- Soạn thông tin đăng: `node scripts/youtube.mjs bac-thuoc-khoi-dau` tạo thành công `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-youtube.txt` (12 chương, 6:38).
- Xuất thumbnail: `npx remotion still Thumb-bac-thuoc-khoi-dau out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667` thành công xuất ảnh kích thước 1280x720.
- Kiểm tra trực quan:
  - Ảnh 1280x720 (`out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg`): độ tương phản cao, chữ rõ nét, chủ thể Trưng Trắc oai phong, không bị che lấp.
  - Ảnh thu nhỏ mobile 320x180 (`out/bac-thuoc-khoi-dau/nhap/thumb-small.png`): chữ "1.000 NĂM BẮC THUỘC" và dấu "111 TCN" vẫn đọc rõ ràng, nhận diện nhân vật tức thì.
- Cổng kiểm tra máy đơn bước:
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang`:
    Output:
    ```
    ✔ dang (0s)

    ✔ Đạt: dang
    ```
- Cổng kiểm tra máy toàn chuỗi:
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang`:
    Output:
    ```
    ✔ kich-ban (2s)
    ✔ giong (0s)
    ✔ nhan-dien (0s)
    ✔ kit (24s)
    ✔ phan-canh (0s)
    ✔ soat-khung (0s)
    ✔ am-thanh (274s)
    ✔ dang (0s)

    ✔ Đạt: kich-ban, giong, nhan-dien, kit, phan-canh, soat-khung, am-thanh, dang
    ```

## 2. Logic Chain
1. Theo `scripts/kiem-video.mjs` (bước `dang`), cổng yêu cầu:
   - Tồn tại file `thumbnail.tsx` trong thư mục video.
   - `index.tsx` có import và export `thumbnail`.
   - Tồn tại file `youtube.json` trong thư mục video.
2. Theo `scripts/youtube.mjs`, cấu trúc `youtube.json` cần có các trường `title`, `titleAlternatives`, `description`, `tags`, `hashtags`, `category`. Các trường này đã được điền đầy đủ, chuẩn SEO và vượt qua mọi kiểm tra hợp lệ của script.
3. Khi chạy `node scripts/youtube.mjs bac-thuoc-khoi-dau`, script đọc `kichban.json` và `youtube.json`, tự động sinh 12 mốc chương, ghi công, nguồn tham khảo và xuất ra `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-youtube.txt`.
4. Khi Remotion render composition `Thumb-bac-thuoc-khoi-dau`, template `Thumbnail` hiển thị đầy đủ chủ thể Trưng Trắc (40-50% khung), chữ lớn tương phản cao (vàng/trắng trên nền tối), con dấu mốc 111 TCN, và chừa góc dưới phải.
5. Cổng kiểm tra máy `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang` và chuỗi liên hoàn 8 bước `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang` xác nhận đạt chuẩn 100%.

## 3. Caveats
- No caveats. Tất cả các yêu cầu trong phiếu phân công M7 đều đã hoàn thành và được kiểm chứng độc lập bằng lệnh máy.

## 4. Conclusion
- Mốc M7 (Đăng YouTube) cho video `bac-thuoc-khoi-dau` đã hoàn thành trọn vẹn, đáp ứng tiêu chuẩn SEO YouTube và tính thẩm mỹ visual của dây chuyền tự động.
- Sẵn sàng chuyển giao cho mốc M8 (Render video hoàn chỉnh).

## 5. Verification Method
- Kiểm tra kiểu:
  `npm run tsc`
- Kiểm tra thông tin đăng YouTube:
  `node scripts/youtube.mjs bac-thuoc-khoi-dau`
- Xuất và kiểm tra ảnh thumbnail:
  `npx remotion still Thumb-bac-thuoc-khoi-dau out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667`
- Kiểm tra cổng bước đăng:
  `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang`
- Kiểm tra toàn chuỗi các bước:
  `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang`
