# Handoff Report: M4 — Đạo diễn chương (khoi-nghia)

**Role**: Chapter Director 2 (M4 — khoi-nghia)  
**Assigned Chapter**: `khoi-nghia` (scenes: `c4-loi-the-hat-mon`, `c5-nghia-quan-quet-sach-65-thanh`, `c6-to-dinh-thao-chay-ve-bac`)  
**Target File**: `src/videos/hai-ba-trung/khung/khoi-nghia.json`

---

## 1. Observation

- **Kịch bản gốc (`src/videos/hai-ba-trung/kichban.json`)**:
  - `c4-loi-the-hat-mon`: thời lượng 1350 frames (45.0s, fps=30). Cue 0 (0.5–6.83s), Cue 1 (10.5–20.41s) có `bubbles`: `"Một xin rửa sạch nước thù / Hai xin dựng lại nghiệp xưa họ Hùng / Ba kẻo oan ức lòng chồng / Bốn xin vẹn vẹn sở công lênh này!"`, Cue 2 (26–33.07s) mang khoảnh khắc đắt giá 2 `"Hội thề Hát Môn và đoàn voi trận xuất kích"`, Cue 3 (38–42.4s).
  - `c5-nghia-quan-quet-sach-65-thanh`: thời lượng 1150 frames (38.33s). Cue 0 (0.5–5.95s), Cue 1 (10–15.26s), Cue 2 (20–25.32s), Cue 3 (30–36.32s).
  - `c6-to-dinh-thao-chay-ve-bac`: thời lượng 1187 frames (39.57s). Cue 0 (0.5–6.28s), Cue 1 (10–15.45s), Cue 2 (20–25.57s), Cue 3 (31.5–37.56s).
- **Bộ nhận diện (`src/videos/hai-ba-trung/phan-canh.json`)**:
  - Nhân vật: `trungTrac` (costume `haiBaTrung`), `trungNhi` (costume `trungNhi`), `toDinh` (costume `toDinh`), `danChung` (costume `vnNongDan`), `quanLinhHan` (costume `bacLinh`), `nghiaQuan` (costume `lacTuong`).
  - Địa điểm: `songHatMon` (place `ben-song`), `phuToDinh` (place `thanh-co`), `langQueLacViet` (place `lang-que`), `khongGianTuLieu` (place `giay`), `khongGianToi` (place `toi`).
- **Lệnh kiểm tra cổng phân cảnh**:
  - Lệnh: `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khoi-nghia`
  - Kết quả in ra:
    ```
    Phân cảnh src\videos\hai-ba-trung\phan-canh.json: 15 khung · 123 giây · trung vị 8.0 s/khung · 7.3 khung/phút
      cận/đặc tả 33% · 6 mẫu (Establishing, Crowd, Portrait, Artifact, MapShot, Cards) · 5 địa điểm
      (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
      · khoi-nghia: 15 khung · 123s · 7.3 khung/phút · cận 33% · 6 mẫu · 5 khung không phải mặt người

    ✔ Qua cổng (chế độ tự động).
    ```
  - Exit code: 0.
- **Lệnh kết xuất ảnh khung và ảnh ghép**:
  - Lệnh: `npm run anh-khung -- hai-ba-trung --chuong=khoi-nghia`
  - Kết quả: Kết xuất thành công 15 ảnh tĩnh tại `out/hai-ba-trung/nhap/khung/k201.png` đến `k215.png`, lưu dấu vân tay hình ảnh vào `out/hai-ba-trung/nhap/khung/van-tay.json`, tạo ảnh ghép `out/hai-ba-trung/nhap/khung-ghep-khoi-nghia.png`.
  - Exit code: 0.
- **Lệnh kiểm tra kiểu TypeScript**:
  - Lệnh: `npm run tsc`
  - Kết quả: Exit code 0, không có lỗi kiểu.

---

## 2. Logic Chain

1. **Từ kịch bản và cấu trúc thời gian**: Cần 15 khung (id `k201` – `k215`) phân bổ đều cho 3 cảnh để đạt nhịp dựng 7.3 khung/phút, nằm trong khoảng sàn [5, 14] khung/phút theo `SAN` trong `scripts/lib/san.mjs`. Mỗi cảnh đều bắt đầu từ 0, các khung liên tiếp nối khít thời gian (`tu` = `den` của khung trước), và kết thúc chính xác tại độ dài cảnh: `c4` tại 45.0s, `c5` tại 38.33s (lệch 0.003s < 0.1s), `c6` tại 39.57s (lệch 0.003s < 0.1s).
2. **Từ yêu cầu khoảnh khắc đắt giá 2**: Cue 2 của `c4` (26–33.07s) mang khoảnh khắc `"Hội thề Hát Môn và đoàn voi trận xuất kích"`. Khung `k204` (24.5–33.5s) được chọn là `Artifact` với cỡ `dacTa`, hiện vật `"co-khoi-nghia"` (Cờ khởi nghĩa Mê Linh) phát sáng trên nền tối, thỏa mãn 100% điều kiện `co === "dacTa" || mau === "Artifact"`.
3. **Từ yêu cầu thoại bong bóng**: Khung `k203` (15.0–24.5s) chứa mảng `thoai` với `text` sao chép chính xác từng ký tự từ `bubbles` của `c4`: `"Một xin rửa sạch nước thù / Hai xin dựng lại nghiệp xưa họ Hùng / Ba kẻo oan ức lòng chồng / Bốn xin vẹn vẹn sở công lênh này!"`, thời gian thoại trong khung `tu: 0.5`, `den: 9.0` nằm trọn vẹn trong khung (thời lượng khung 9.5s).
4. **Từ nguyên tắc chữ trên hình**: Mọi chuỗi văn bản trên bảng tên, nhãn bản đồ, con dấu, tiêu đề (`"Cửa sông Hát"`, `"Hội thề Hát Môn"`, `"Cờ khởi nghĩa Mê Linh"`, `"Đoàn voi trận xuất kích"`, `"Thành Cổ Loa"`, `"Bốn quận khởi nghĩa"`, `"Giải phóng sáu mươi lăm thành trì"`, `"Thành Luy Lâu"`, `"Thành lũy vỡ vụn"`, `"Ách đô hộ sụp đổ"`) đều sử dụng từ ngữ có thật trong lời thuyết minh và hồ sơ nhân vật, hoàn toàn không tự bịa đặt số hoặc niên đại chữ số.
5. **Từ quy chuẩn bố cục và đa dạng mẫu**:
   - Sử dụng 6 mẫu khung: `Establishing` (k201, k206, k211), `Crowd` (k202, k205, k210, k212, k215), `Portrait` (k203, k209, k213, k214), `Artifact` (k204), `MapShot` (k207), `Cards` (k208). Đạt >= 3 mẫu.
   - 5 khung không phải mặt người (`k201`, `k204`, `k206`, `k207`, `k211`) >= 1 khung theo chuẩn sàn.
   - Tỷ lệ cận/đặc tả: 5 / 15 khung (`k203`, `k204`, `k209`, `k213`, `k214`) = 33.3% >= 25%.
   - Mẫu `Cards` ở `k208` dùng đúng slot 0 và 1, không để trống ô giữa.
   - Chuỗi cỡ cảnh liên tiếp không có chuỗi nào quá 2 khung cùng cỡ (không vi phạm luật 4 khung cùng cỡ).

---

## 3. Caveats

- Toàn bộ 15 khung của chương `khoi-nghia` đã tự chứa đầy đủ các thành phần SVG dựng sẵn của bộ `src/kit/shots/` mà không cần đến component tự dựng (`tu-dung`).
- Các chương khác của dự án (`mo-dau`, `ach-do-ho`, `khang-chien`, `ket-thuc`) do các đạo diễn chương khác phụ trách; `loadPlan` tự động gộp file `khung/khoi-nghia.json` vào `phan-canh.json` mà không làm ảnh hưởng đến các phân đoạn khác.
- Không có caveats nào khác.

---

## 4. Conclusion

Nhiệm vụ M4 cho chương `khoi-nghia` của video `hai-ba-trung` đã hoàn thành xuất sắc:
- File `src/videos/hai-ba-trung/khung/khoi-nghia.json` đã được tạo hoàn chỉnh với 15 khung hình chuẩn mực.
- Cổng kiểm định tự động `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khoi-nghia` vượt qua với 0 lỗi, 0 cảnh báo.
- Kết xuất hình ảnh `npm run anh-khung -- hai-ba-trung --chuong=khoi-nghia` thành công, đã kiểm tra trực quan ảnh ghép `khung-ghep-khoi-nghia.png` đạt chất lượng cao, thẩm mỹ đồng nhất, đúng tinh thần sử thi hào hùng.

---

## 5. Verification Method

Người nhận chuyển giao có thể kiểm tra độc lập bằng các lệnh sau tại thư mục gốc:

1. **Kiểm tra cổng phân cảnh tự động**:
   ```bash
   npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khoi-nghia
   ```
   *Kỳ vọng*: In dòng `✔ Qua cổng (chế độ tự động).` và thoát mã 0.

2. **Kiểm tra kết xuất ảnh tĩnh và ảnh ghép**:
   ```bash
   npm run anh-khung -- hai-ba-trung --chuong=khoi-nghia
   ```
   *Kỳ vọng*: Kết xuất 15 ảnh `k201.png` - `k215.png` trong `out/hai-ba-trung/nhap/khung/` và ảnh ghép `out/hai-ba-trung/nhap/khung-ghep-khoi-nghia.png`.

3. **Kiểm tra kiểu dữ liệu toàn dự án**:
   ```bash
   npm run tsc
   ```
   *Kỳ vọng*: Thoát mã 0 không có lỗi.
