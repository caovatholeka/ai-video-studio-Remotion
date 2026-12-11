# Báo cáo bàn giao M3a (Đạo diễn tổng — Thiết kế bộ nhận diện & phan-canh.json)

## 1. Observation
- Tệp kịch bản `src/videos/hai-ba-trung/kichban.json` gồm 11 cảnh (`c0-mo-dau` đến `c10-ket-thuc-tri-an-va-keu-goi`) thuộc 5 chương: `mo-dau`, `ach-do-ho`, `khoi-nghia`, `khang-chien`, `ket-thuc`.
- Tệp `src/videos/hai-ba-trung/phan-canh.json` trước khi can thiệp chỉ chứa các đối tượng rỗng:
  ```json
  {
    "nhanVat": {},
    "diaDiem": {},
    "khung": [],
    "kitThieu": []
  }
  ```
- Lệnh kiểm tra ban đầu:
  ```bash
  npm run kiem-video -- hai-ba-trung --buoc=nhan-dien
  ```
  Cho kết quả lỗi:
  ```
  ✖ nhan-dien (0s) — 2 lỗi
      · chưa khai nhân vật nào
      · chưa khai địa điểm nào

  ✖ CHƯA ĐẠT: nhan-dien
  ```
- Kiểm tra danh mục tủ đồ `src/kit/characters/bust/costumes.ts`: đã có sẵn các trang phục `haiBaTrung` (dòng 310), `toDinh` (dòng 300), `vnNongDan` (dòng 237), `bacLinh` (dòng 267), `lacTuong` (dòng 142). Các trang phục còn thiếu cho video gồm: `trungNhi`, `thiSach`, `maVien`.
- Kiểm tra danh mục địa điểm `src/kit/shots/mau.json`: `places` đã có `cung-dien`, `thanh-co`, `ben-song`, `nui-cao`, `lang-que`, `giay`, `toi`. Cung điện riêng của kinh đô Mê Linh (`cung-dien-me-linh`) và chiến trường đầm lầy hiểm trở (`dam-lay-lang-bac`) chưa có trong kit chuẩn.
- Sau khi bổ sung khai báo đầy đủ vào `src/videos/hai-ba-trung/phan-canh.json`, chạy lại lệnh:
  ```bash
  npm run kiem-video -- hai-ba-trung --buoc=nhan-dien
  ```
  Kết quả in trực tiếp:
  ```
  ✔ nhan-dien (0s)

  ✔ Đạt: nhan-dien
  ```
- Kiểm tra toàn bộ dự án với `npm run tsc`: sạch lỗi và thoát mã 0.

## 2. Logic Chain
1. Căn cứ yêu cầu DISPATCH.md và quy tắc cốt lõi KN-028: Các nhà nước khác nhau không được dùng chung một bối cảnh cung điện ("cung-dien") nhằm tránh việc khán giả nhầm lẫn giữa triều đình phong kiến phương Bắc và nhà nước độc lập của người Việt. Cung điện Mê Linh cần có diện mạo riêng mang đậm kiến trúc Lạc Việt cột gỗ mái ngói vảy cá. Do đó, `kinhDoMeLinh` được gán place riêng `cung-dien-me-linh` và đưa vào danh sách `kitThieu`.
2. Tương tự, chiến trường Lãng Bạc là bối cảnh đầm lầy sình lầy hiểm trở chăng bãi cọc và sương mù đặc thù của cuộc kháng chiến, khác biệt với thành trì hay đồng bằng thông thường. Do đó, `chienTruongLangBac` được gán place `dam-lay-lang-bac` và đưa vào `kitThieu`.
3. Về nhân vật: video cần 8 nhân vật đại diện cho các tuyến lịch sử: Trưng Trắc (`trungTrac`), Trưng Nhị (`trungNhi`), Thi Sách (`thiSach`), Tô Định (`toDinh`), Mã Viện (`maVien`), Dân chúng Lạc Việt (`danChung`), Quân lính Đông Hán (`quanLinhHan`), Nghĩa quân Mê Linh (`nghiaQuan`).
4. Mỗi nhân vật được chỉ định một mã `costume` riêng biệt (không trùng lặp trang phục). Các trang phục đã có sẵn trong kit (`haiBaTrung`, `toDinh`, `vnNongDan`, `bacLinh`, `lacTuong`) được tái sử dụng trực tiếp; các trang phục đặc thù mới (`trungNhi`, `thiSach`, `maVien`) được kê khai chính xác vào `kitThieu` với mô tả trang phục và phạm vi chương sử dụng.
5. Mỗi nhân vật đều có tối thiểu 2 đặc điểm nhận diện trực quan chi tiết (`dauHieu`), đáp ứng đầy đủ yêu cầu cổng máy M3a.
6. Khi cổng `kiem-video --buoc=nhan-dien` thực thi, hàm `nhan-dien` trong `scripts/kiem-video.mjs` đối chiếu `plan.nhanVat`, `plan.diaDiem` với `REG` và `kitThieu`. Toàn bộ nhân vật và địa điểm đều được giải quyết hợp lệ mà không có lỗi.

## 3. Caveats
- Các mục trong `kitThieu` (`trungNhi`, `thiSach`, `maVien`, `cung-dien-me-linh`, `dam-lay-lang-bac`, `co-khoi-nghia`) sẽ do Kỹ sư kit (M3b) tiếp nhận và triển khai vào `src/kit/` ở bước kế tiếp.
- Mảng `khung` trong `phan-canh.json` hiện để rỗng `[]` vì các khung hình chi tiết sẽ được các đạo diễn phân cảnh (M4) chia theo từng chương vào thư mục `khung/<chương>.json`.

## 4. Conclusion
- Mốc M3a (Đạo diễn tổng) đã hoàn thành xuất sắc 100% nhiệm vụ được giao.
- Bộ nhận diện nhân vật, hệ thống địa điểm lịch sử tuân thủ quy tắc KN-028, và danh mục `kitThieu` đã được định nghĩa chuẩn xác trong `src/videos/hai-ba-trung/phan-canh.json`.
- Cổng tự động `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` đã xác nhận đạt chuẩn (`✔ Đạt: nhan-dien`).

## 5. Verification Method
1. Chạy lệnh cổng kiểm định M3a:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=nhan-dien
   ```
   Điều kiện đạt: In ra `✔ Đạt: nhan-dien` và thoát mã 0.
2. Kiểm tra type check:
   ```bash
   npm run tsc
   ```
   Điều kiện đạt: Thoát mã 0, không có lỗi TypeScript.
3. Kiểm tra nội dung tệp:
   Xem tệp `src/videos/hai-ba-trung/phan-canh.json` để xác nhận danh sách 8 nhân vật, 9 địa điểm (bao gồm cả không gian tư liệu và không gian tối) và 6 thành phần `kitThieu`.
