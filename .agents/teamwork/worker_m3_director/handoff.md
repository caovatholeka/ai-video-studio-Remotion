# BÁO CÁO NGHIỆM THU HANDOFF — VAI TRÒ ĐẠO DIỄN TỔNG (M3)

- **Worker:** `worker_m3_director`
- **Dự án / Video:** `ba-trieu-khoi-nghia` (Bà Triệu và những cuộc nổi dậy chống đô hộ - Năm 248)
- **Mốc quy trình:** M3 (Đạo diễn tổng - Thiết lập bộ nhận diện nhân vật, địa điểm & danh mục kitThieu)
- **File đầu ra chính:** `src/videos/ba-trieu-khoi-nghia/phan-canh.json`

---

## 1. Observation (Quan sát thực tế)

1. **Khảo sát trạng thái ban đầu:**
   - File `src/videos/ba-trieu-khoi-nghia/phan-canh.json` ban đầu là mẫu trống:
     ```json
     {
       "nhanVat": {},
       "diaDiem": {},
       "khung": [],
       "kitThieu": []
     }
     ```
   - Chạy lệnh cổng ban đầu:
     `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien`
     Kết quả ghi nhận:
     ```
     ✖ nhan-dien (0s) — 2 lỗi
         · chưa khai nhân vật nào
         · chưa khai địa điểm nào

     ✖ CHƯA ĐẠT: nhan-dien
     ```

2. **Khảo sát mã nguồn cổng đo `scripts/kiem-video.mjs` (dòng 142–165):**
   - Cổng kiểm tra các điều kiện nghiêm ngặt:
     + `nhanVat`: Phải có `costume`, `ten`, `vai`, và `dauHieu` (mảng $\ge 2$ phần tử mô tả nhận dạng).
     + Trang phục `costume` phải tồn tại trong `REG["trang-phuc"]` (`costumes.ts`) hoặc phải nằm trong `plan.kitThieu` với `loai: "trang-phuc"`.
     + Trang phục của các nhân vật phải độc nhất (`seen[nv.costume]`), không được trùng nhau.
     + `diaDiem`: `place` phải tồn tại trong `REG["dia-diem"]` (`mau.places`) hoặc nằm trong `plan.kitThieu` với `loai: "dia-diem"`.
     + `kitThieu`: Mọi phần tử phải là object có đủ `{ "id", "loai", "moTa" }`.
     + `index.tsx`: Bắt buộc phải gọi hàm `planScenes(plan, kichban)`.

3. **Cập nhật `src/videos/ba-trieu-khoi-nghia/phan-canh.json`:**
   - **6 nhân vật (`nhanVat`):**
     + `baTrieu`: `costume: "baTrieu"`, `ten: "Bà Triệu (Triệu Thị Trinh)"`, `vai: "Nữ chủ tướng khởi nghĩa Cửu Chân, xưng hiệu Lệ Hải Bà Vương"`, 2 dấu hiệu nhận dạng chi tiết.
     + `trieuQuocDat`: `costume: "trieuQuocDat"`, `ten: "Triệu Quốc Đạt"`, `vai: "Hào trưởng Cửu Chân, anh trai Bà Triệu, thủ lĩnh dấy binh khởi nghĩa Núi Nưa"`, 2 dấu hiệu nhận dạng chi tiết.
     + `lucDan`: `costume: "lucDan"`, `ten: "Thứ sử Lục Dận"`, `vai: "An Nam hiệu úy kiêm Thứ sử Giao Châu nhà Đông Ngô, tướng phương Bắc đàn áp khởi nghĩa"`, 2 dấu hiệu nhận dạng chi tiết.
     + `nghiaQuan`: `costume: "nghiaQuan"`, `ten: "Nghĩa quân Cửu Chân"`, `vai: "Nghĩa sĩ và người dân Cửu Chân quật khởi theo Bà Triệu đánh đuổi giặc Ngô"`, 2 dấu hiệu nhận dạng chi tiết.
     + `linhNgo`: `costume: "linhDongNgo"`, `ten: "Quân lính Đông Ngô"`, `vai: "Đạo quân chiếm đóng và viện binh phương Bắc thời kỳ Tam Quốc sang đàn áp"`, 2 dấu hiệu nhận dạng chi tiết.
     + `nguoiDan`: `costume: "vanPhong"`, `ten: "Người dẫn chuyện"`, `vai: "Host dẫn dắt câu chuyện lịch sử, kết nối các sự kiện hào hùng"`, 2 dấu hiệu nhận dạng chi tiết.
   - **9 địa điểm (`diaDiem`):**
     + `canCuNuiNua`: `place: "nui-nua"`, `time: "ngay"`
     + `canCuBoDien`: `place: "bo-dien"`, `time: "ngay"`
     + `saTruongQuyetChien`: `place: "sa-truong-cuu-chan"`, `time: "chieu"`
     + `doanhTraiDongNgo`: `place: "doanh-trai-dong-ngo"`, `time: "dem"`
     + `dinhThuTuSu`: `place: "thanh-co"`, `time: "ngay"`
     + `vungRungNuiCuuChan`: `place: "rung"`, `time: "ngay"`
     + `nuiTungTuatTiet`: `place: "nui-cao"`, `time: "chieu"`
     + `khongGianTuLieu`: `place: "giay"`, `time: "ngay"`
     + `khongGianDacTa`: `place: "toi"`, `time: "dem"`
   - **12 mục trong `kitThieu`:**
     + 5 trang phục: `baTrieu`, `trieuQuocDat`, `lucDan`, `nghiaQuan`, `linhDongNgo`.
     + 4 địa điểm: `nui-nua`, `bo-dien`, `sa-truong-cuu-chan`, `doanh-trai-dong-ngo`.
     + 3 hiện vật: `voi-chien-mot-nga`, `guoc-nga-tram-vang`, `kiem-co-dong-ngo`.

4. **Kết quả chạy kiểm tra cổng máy đo và kiểm tra kiểu TypeScript:**
   - Lệnh: `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien`
     ```
     > video-studio@1.0.0 kiem-video
     > node scripts/kiem-video.mjs ba-trieu-khoi-nghia --buoc=nhan-dien

     ✔ nhan-dien (0s)

     ✔ Đạt: nhan-dien
     ```
   - Lệnh: `npm run tsc`
     ```
     > video-studio@1.0.0 tsc
     > tsc --noEmit -p .
     ```
     (Exit code 0, không có bất kỳ lỗi biên dịch nào).
   - Lệnh kiểm tra liên hoàn các bước đã hoàn thành: `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien`
     ```
     > video-studio@1.0.0 kiem-video
     > node scripts/kiem-video.mjs ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien

     ✔ kich-ban (2s)
     ✔ giong (0s)
     ✔ nhan-dien (0s)

     ✔ Đạt: kich-ban, giong, nhan-dien
     ```

---

## 2. Logic Chain (Chuỗi suy luận logic)

1. Từ yêu cầu R3 trong `ORIGINAL_REQUEST.md` và quy tắc `KN-028` trong `KINH-NGHIEM.md`:
   - Nhân vật cần có hình tượng đặc trưng riêng biệt (Bà Triệu áo giáp vàng, guốc ngà, trâm vàng; Triệu Quốc Đạt khăn chít đầu hào trưởng; Lục Dận quan phục thứ sử phương Bắc; quân lính Đông Ngô và nghĩa quân Cửu Chân).
   - Bối cảnh phải gắn liền nhân vật và phe phái; tuyệt đối không dùng chung một phông bối cảnh đơn điệu cho nhiều chính thể khác nhau. Đặc biệt khi có chiến tranh, phải có bối cảnh chiến trường (`sa-truong-cuu-chan`), doanh trại (`doanh-trai-dong-ngo`), và các căn cứ địa lịch sử (`nui-nua`, `bo-dien`).
2. Từ logic đối chiếu với bộ kit hiện có trong `src/kit/characters/bust/costumes.ts` và `src/kit/shots/mau.json`:
   - Các trang phục cổ trang mang tính lịch sử đặc thù của cuộc khởi nghĩa năm 248 (`baTrieu`, `trieuQuocDat`, `lucDan`, `nghiaQuan`, `linhDongNgo`) chưa có sẵn trong kit dùng chung. Do đó, đạo diễn tổng bắt buộc phải lập danh mục và khai báo vào `kitThieu` với `loai: "trang-phuc"`.
   - Các địa danh lịch sử gắn liền khởi nghĩa Bà Triệu (`nui-nua`, `bo-dien`, `sa-truong-cuu-chan`, `doanh-trai-dong-ngo`) chưa có trong danh mục địa điểm `mau.places`. Do đó, cần khai báo vào `kitThieu` với `loai: "dia-diem"`.
   - Các hiện vật đắt giá gắn liền với hình tượng Bà Triệu và trận quyết chiến (`voi-chien-mot-nga`, `guoc-nga-tram-vang`, `kiem-co-dong-ngo`) là thành phần thiết yếu cho mẫu khung `Artifact`, cần được khai báo vào `kitThieu` với `loai: "hien-vat"`.
   - Nhân vật người dẫn chuyện (`nguoiDan`) đảm nhận vai trò Host mở đầu và kết thúc (theo `KN-029`), sử dụng trang phục `vanPhong` có sẵn trong kit.
3. Khi ghi toàn bộ các định nghĩa trên vào `phan-canh.json`:
   - Mọi `costume` đều hợp lệ (nằm trong `REG["trang-phuc"]` hoặc trong `kitThieu`).
   - Mọi `place` đều hợp lệ (nằm trong `REG["dia-diem"]` hoặc trong `kitThieu`).
   - Mọi nhân vật đều có đủ tên, vai trò và $\ge 2$ dấu hiệu nhận diện độc nhất.
   - Do đó, cổng máy đo `scripts/kiem-video.mjs` xác nhận hợp lệ tuyệt đối và trả về `✔ Đạt: nhan-dien`.

---

## 3. Caveats (Lưu ý & Giới hạn phạm vi)

- **Phạm vi hoàn thành:** `worker_m3_director` hoàn thành toàn bộ trách nhiệm của M3a (Đạo diễn tổng - Lập bộ nhận diện & kit thiếu).
- **Phần việc tiếp theo (M3b - Kỹ sư kit `worker_m3_kit_engineer`):**
  + Triển khai vẽ SVG và đăng ký 5 trang phục mới vào `src/kit/characters/bust/costumes.ts`.
  + Triển khai cấu hình và đăng ký 4 địa điểm mới vào `src/kit/shots/common.tsx` và `src/kit/shots/mau.json`.
  + Triển khai 3 hiện vật mới vào `src/kit/shots/Artifact.tsx` và `src/kit/shots/mau.json`.
  + Xuất ảnh xem thử qua `npm run xem-kit -- ba-trieu-khoi-nghia` và kiểm định an toàn hồi quy qua `npm run kiem-kit`.
- Mảng `khung` trong `phan-canh.json` hiện để `[]` để các đạo diễn chương (M4) triển khai phân cảnh chi tiết theo từng chương kịch bản.

---

## 4. Conclusion (Kết luận)

Nhiệm vụ Đạo diễn tổng (M3) cho video `ba-trieu-khoi-nghia` đã hoàn thành trọn vẹn 100%:
1. `phan-canh.json` được thiết lập hoàn chỉnh với 6 nhân vật nhận diện, 9 địa điểm bối cảnh lịch sử, và 12 thành phần trong `kitThieu` đáp ứng đầy đủ yêu cầu R3 và KN-028.
2. Cổng máy đo `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien` in kết quả đạt chuẩn `✔ Đạt: nhan-dien`.
3. Kiểm tra kiểu `npm run tsc` hoàn toàn sạch lỗi.
4. Dự án sẵn sàng chuyển tiếp sang mốc M3b cho Kỹ sư kit và Người soát kit.

---

## 5. Verification Method (Phương pháp kiểm chứng độc lập)

Để kiểm chứng độc lập kết quả nghiệm thu, Forensic Auditor hoặc Orchestrator có thể thực thi các lệnh sau:

1. **Kiểm tra cổng máy đo mốc nhận diện:**
   ```bash
   npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien
   ```
   *Điều kiện đạt:* In ra `✔ Đạt: nhan-dien` và exit code = 0.

2. **Kiểm tra liên hoàn các bước M1, M2, M3a:**
   ```bash
   npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien
   ```
   *Điều kiện đạt:* In ra cả 3 bước đều tích xanh `✔` và dòng tổng kết `✔ Đạt: kich-ban, giong, nhan-dien`.

3. **Kiểm tra toàn vẹn TypeScript:**
   ```bash
   npm run tsc
   ```
   *Điều kiện đạt:* Exit code = 0, không có bất kỳ thông báo lỗi biên dịch nào.

4. **Kiểm tra nội dung file:**
   - Xem file `src/videos/ba-trieu-khoi-nghia/phan-canh.json`.
   - Xác nhận có đủ 6 nhân vật, 9 địa điểm, 12 mục trong `kitThieu`.
