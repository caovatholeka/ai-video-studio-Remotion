# Handoff Report — M3b: Kỹ sư kit (hai-ba-trung)

## 1. Observation
- File phân công nhiệm vụ: `.agents/teamwork/worker_hbt_ky_su_kit/DISPATCH.md` yêu cầu bổ sung 6 món `kitThieu` được khai báo trong `src/videos/hai-ba-trung/phan-canh.json`:
  - 3 trang phục: `trungNhi`, `thiSach`, `maVien`
  - 2 địa điểm: `cung-dien-me-linh`, `dam-lay-lang-bac`
  - 1 hiện vật: `co-khoi-nghia`
- Các tệp nguồn được sửa đổi bổ sung:
  - `src/kit/characters/bust/costumes.ts`: Thêm 3 trang phục `trungNhi`, `thiSach`, `maVien` với đúng cú pháp thụt đầu dòng 2 dấu cách `  id: {` tương thích regex `REG["trang-phuc"]` trong `scripts/kiem-video.mjs`.
  - `src/kit/props/van-lang.tsx`: Thêm component `UprisingFlag` (đại kỳ khởi nghĩa thêu chim Lạc, viền răng cưa, cán cờ gỗ bịt giáo đồng Đông Sơn).
  - `src/kit/scenery/van-lang.tsx`: Thêm 2 bối cảnh `MeLinhPalace` (cung điện Việt cổ mái ngói vảy cá mũi thuyền, cột gỗ sẫm màu, cờ chim Lạc) và `LangBacSwamp` (sa trường đầm lầy hiểm trở, nước sình đục ngầu, lau sậy rậm rạp, bãi cọc nhọn chằng dây thừng sa trường, khói lửa chiến trận).
  - `src/kit/shots/Artifact.tsx`: Import `UprisingFlag` và khai báo `"co-khoi-nghia"` trong `ARTIFACTS` với `box: [-160, -320, 540, 580]`.
  - `src/kit/shots/common.tsx`: Thêm `"cung-dien-me-linh"` và `"dam-lay-lang-bac"` vào `PlaceId`, `PLACES`, và `PlaceBg` (dùng núi đá vôi Karst và đồi xanh thay cho núi tuyết để sát thực tế địa lý Bắc Bộ).
  - `src/kit/shots/mau.json`: Thêm `"cung-dien-me-linh"`, `"dam-lay-lang-bac"` vào `places` và `"co-khoi-nghia"` vào `objects`.
- Lệnh kiểm tra kiểu TypeScript: `npm run tsc` in `✔ tsc` với exit code 0.
- Lệnh chụp ảnh kiểm tra trực quan: `npm run xem-kit -- hai-ba-trung` hoàn thành 6/6 món, kết xuất các tệp:
  - `out/hai-ba-trung/nhap/kit/trungNhi.png`
  - `out/hai-ba-trung/nhap/kit/thiSach.png`
  - `out/hai-ba-trung/nhap/kit/maVien.png`
  - `out/hai-ba-trung/nhap/kit/cung-dien-me-linh.png`
  - `out/hai-ba-trung/nhap/kit/dam-lay-lang-bac.png`
  - `out/hai-ba-trung/nhap/kit/co-khoi-nghia.png`
  - `out/hai-ba-trung/nhap/kit-ghep.png`
  - Tất cả các ảnh tĩnh được kiểm tra bằng mắt thông qua `view_file`.
- Lệnh kiểm tra kiểm định hồi quy toàn diện: `npm run kiem-kit`
  - Kết quả: `✔ Kit đạt: tsc sạch, 26 khung mốc của video cũ không đổi.` (26/26 khung mốc của mọi video cũ đạt SSIM 1.0000, exit code 0).

## 2. Logic Chain
1. Từ yêu cầu nhiệm vụ và quy chuẩn `AGENTS.md` (Quy tắc 1: xác định theo frame; Quy tắc 3: tài nguyên tự vẽ bằng SVG/giấy phép mở; Quy tắc 5: không làm đổi hình video cũ) và quy tắc KN-028 (cung điện triều đại độc lập của người Việt phân biệt với phương Bắc, bối cảnh sa trường đầm lầy hiểm trở):
2. Các component mới được xây dựng thuần túy bằng SVG toán học xác định theo `frame` (dùng hàm lượng giác `Math.sin`, `Math.cos` với tần số và pha cố định theo `frame` và `seed`, không dùng `Math.random()`, không dùng CSS animation thời gian thực).
3. Về mặt kiến trúc, `MeLinhPalace` thể hiện mái ngói vảy cá uốn cong mũi thuyền Đông Sơn, cột gỗ lim to khỏe chân tảng đá, sập ngai Trưng Vương chạm nhật huy Đông Sơn, khác biệt hoàn toàn với kiến trúc hoàng thành phong kiến Trung Hoa.
4. Về mặt sa trường, `LangBacSwamp` thể hiện mặt nước bùn lầy, lau sậy dạt gió, bãi cọc rào sa trường vạt nhọn ngổn ngang và khói lửa chiến trận mờ ảo.
5. Về mặt nhân vật, `trungNhi` tương phản trang phục vàng kim của Trưng Trắc bằng chiến bào đỏ son viền bạc dũng mãnh; `thiSach` thể hiện cốt cách Lạc tướng quý tộc Chu Diên với giáp đồng Đông Sơn và trâm cài tóc; `maVien` thể hiện đại tướng phương Bắc lão luyện với thiết giáp bạc viền vàng, mũ đâu mâu lông đỏ, nét mặt nghiêm nghị và chòm râu xám dài uy nghiêm.
6. Khi chạy `npm run kiem-kit`, toàn bộ 26 khung mốc của các video cũ (`Video-bach-dang`, `Video-thanh-gioong`, `Video-thanh-gioong-v2`, `Video-jack-the-ripper`, `Video-vn-4000-nam-tap-1`, `Video-vn-4000-nam-tap-2`, `Video-roi-xuong-day-dai-duong`, `Video-thu-khung-c`, `Video-bac-thuoc-khoi-dau`) đều đạt SSIM tuyệt đối 1.0000, chứng minh việc bổ sung kit tuân thủ 100% nguyên tắc chỉ thêm, không sửa đổi hay gây hồi quy bất kỳ thành phần cũ nào.

## 3. Caveats
- No caveats. Toàn bộ 6 món kitThieu đã được triển khai đầy đủ, chính xác, trực quan thẩm mỹ cao, vượt qua mọi cổng kiểm tra tự động.

## 4. Conclusion
- Giai đoạn M3b (Kỹ sư kit) cho video `hai-ba-trung` đã hoàn thành xuất sắc:
  - 6/6 món kit còn thiếu đã được triển khai đúng quy chuẩn vào `src/kit/`.
  - Ảnh mẫu từng món và ảnh ghép đã sẵn sàng tại `out/hai-ba-trung/nhap/kit/` và `out/hai-ba-trung/nhap/kit-ghep.png`.
  - Dự án sẵn sàng chuyển sang vai Soát kit (M3c) để lập `out/hai-ba-trung/nhap/soat-kit.json` và mở cổng `--buoc=kit`.

## 5. Verification Method
- Kiểm tra kiểu:
  ```bash
  npm run tsc
  ```
- Xem ảnh kiểm tra 6 món:
  ```bash
  npm run xem-kit -- hai-ba-trung
  ```
- Kiểm tra hồi quy kit:
  ```bash
  npm run kiem-kit
  ```
- Kiểm tra cổng nhận diện:
  ```bash
  npm run kiem-video -- hai-ba-trung --buoc=nhan-dien
  ```
