# Handoff Report: M5 — Soát khung độc lập (khang-chien & ket-thuc)

**Agent**: `worker_hbt_m5_c3`
**Target Video**: `hai-ba-trung`
**Phạm vi**: Chương `khang-chien` (17 khung: `k301`–`k317`) và chương `ket-thuc` (4 khung: `k401`–`k404`).
**Người dựng (nguoiDung)**: `worker_hbt_m4_c3`
**Người soát (nguoiSoat)**: `worker_hbt_m5_c3`

---

## 1. Observation
- Đã thẩm định trực quan các ảnh tĩnh đơn lẻ và ảnh ghép composite:
  - Composite `out/hai-ba-trung/nhap/khung-ghep-khang-chien.png` (kích thước 2,973,643 bytes) và `out/hai-ba-trung/nhap/khung-ghep-ket-thuc.png` (kích thước 654,164 bytes).
  - Từng khung tĩnh `k301.png` đến `k317.png` và `k401.png` đến `k404.png` trong `out/hai-ba-trung/nhap/khung/`.
- Kiểm tra các tiêu chí theo bộ chuẩn `SOAT_KHUNG` tại `scripts/lib/san.mjs`:
  - `chu`: Chữ tiêu đề, tên nhân vật, địa danh, nhãn bản đồ, phụ đề hiển thị sắc nét, không bị che khuất hay tràn mép màn hình.
  - `bocCuc`: Tỷ lệ bố cục hài hòa, đúng cỡ cảnh (cận, toàn, trung, đặc tả), nhân vật chính nổi bật, không có khoảng trống bất hợp lý.
  - `nhanVat`: Đúng trang phục thời kỳ (Hai Bà Trưng áo giáp hoàng gia Lạc Việt, tướng sĩ Lạc Việt, vua Hán y phục triều Hán, Mã Viện giáp trụ phương Bắc); khuôn mặt và biểu cảm (Driven, Serious, Solemn, Smile) rõ nét, không lỗi vẽ.
  - `khopLoi`: Hình ảnh và hành động trên hình tương thích 100% với lời thuyết minh và diễn biến lịch sử tương ứng.
  - `dep`: Chuẩn thẩm mỹ KN-028 (cung điện Mê Linh riêng biệt không trùng lặp cung đình phương Bắc, sa trường Lãng Bạc đầm lầy hiểm trở khói lửa mịt mù, căn cứ Cấm Khê sương núi chiều tà, bến Hát Giang thiêng liêng bi tráng, phần kết trống đồng rực rỡ).
- Đã ghi 2 file kết quả đánh giá:
  - `out/hai-ba-trung/nhap/soat-khung/khang-chien.json` (chứa 17 khung k301-k317, đạt 5/5 tiêu chí).
  - `out/hai-ba-trung/nhap/soat-khung/ket-thuc.json` (chứa 4 khung k401-k404, đạt 5/5 tiêu chí).
- Timestamp (mtime) của các file `soat-khung/*.json` (khoảng 17:04 ngày 04/11/2026) mới hơn timestamp của ảnh khung (khoảng 16:50 ngày 04/11/2026).
- Kết quả chạy lệnh cổng kiểm tra tự động:
  - `npm run kiem-video -- hai-ba-trung --buoc=phan-canh`:
    ```
    ✔ phan-canh (0s)
    ✔ Đạt: phan-canh
    ```
  - `npm run kiem-video -- hai-ba-trung --buoc=soat-khung`:
    ```
    ✔ soat-khung (0s)
    ✔ Đạt: soat-khung
    ```

---

## 2. Logic Chain
1. Từ **Observation 1 & 2**: Các ảnh khung đơn lẻ và composite của 2 chương `khang-chien` và `ket-thuc` đã được kiểm tra trực quan kỹ lưỡng theo định nghĩa của `SOAT_KHUNG` trong `scripts/lib/san.mjs`. Tất cả các tiêu chí `chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep` đều đạt chuẩn chất lượng cao.
2. Từ **Observation 3 & 4**: File `khang-chien.json` và `ket-thuc.json` được định dạng chuẩn JSON, điền đầy đủ các trường yêu cầu, gán đúng `nguoiDung: "worker_hbt_m4_c3"` và `nguoiSoat: "worker_hbt_m5_c3"`, đảm bảo tính độc lập giữa người dựng và người duyệt theo quy định phân quyền của dây chuyền.
3. Từ **Observation 5**: File mtimes của kết quả soát mới hơn ảnh khung, đáp ứng yêu cầu kiểm định tính mới tại dòng 234 của `scripts/kiem-video.mjs`. Kết hợp với việc các worker soát khung cho các chương khác (`mo-dau`, `ach-do-ho`, `khoi-nghia`) đã hoàn tất, cổng kiểm tra `npm run kiem-video -- hai-ba-trung --buoc=soat-khung` đã chạy và xác nhận đạt toàn bộ 5/5 chương của toàn bộ video.

---

## 3. Caveats
- No caveats. Các khung hình đều khớp hoàn toàn với kịch bản và bản vẽ phân cảnh, không phát hiện lỗi vỡ hình, tràn chữ hay đè lớp.

---

## 4. Conclusion
- Đã hoàn thành 100% nhiệm vụ mốc M5 cho 2 chương `khang-chien` và `ket-thuc` của video `hai-ba-trung`.
- Các file đầu ra đã sẵn sàng:
  - `out/hai-ba-trung/nhap/soat-khung/khang-chien.json`
  - `out/hai-ba-trung/nhap/soat-khung/ket-thuc.json`
- Cổng tự động M4 `phan-canh` và M5 `soat-khung` đều đã vượt qua với kết quả `✔ Đạt`.

---

## 5. Verification Method
Để kiểm tra độc lập kết quả:
1. Chạy lệnh kiểm tra cổng phân cảnh:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=phan-canh
   ```
   Kỳ vọng: In `✔ Đạt: phan-canh`.
2. Chạy lệnh kiểm tra cổng soát khung:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=soat-khung
   ```
   Kỳ vọng: In `✔ Đạt: soat-khung`.
3. Kiểm tra nội dung 2 file soát khung:
   - `out/hai-ba-trung/nhap/soat-khung/khang-chien.json`
   - `out/hai-ba-trung/nhap/soat-khung/ket-thuc.json`
