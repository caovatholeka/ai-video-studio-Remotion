# Handoff Report - M4 · Đạo diễn Chương 3 (`chinh-sach-cai-tri`)

## 1. Observation
- Đề tài và phân cảnh: Video `bac-thuoc-khoi-dau`, Chương 3 (`chinh-sach-cai-tri`) bao gồm 4 cảnh:
  - `c3-thiet-che-do-ho`: 1041 frames (34.70s)
  - `c3-boc-lot-va-cong-nap`: 1066 frames (35.53s)
  - `c3-am-muu-dong-hoa`: 1079 frames (35.97s)
  - `c3-ngon-lua-hai-ba-trung`: 1077 frames (35.90s)
  Tổng thời lượng chương: 142.10s (~2.37 phút).
- File phân cảnh đã tạo: `src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json` gồm 16 khung (`k301` đến `k316`).
- Kết quả chạy lệnh cổng kiểm tự động:
  ```
  node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=chinh-sach-cai-tri
  Phân cảnh src\videos\bac-thuoc-khoi-dau\phan-canh.json: 16 khung · 142 giây · trung vị 9.0 s/khung · 6.8 khung/phút
    cận/đặc tả 50% · 6 mẫu (MapShot, Portrait, Crowd, Establishing, Artifact, Cards) · 7 địa điểm
    (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
    · chinh-sach-cai-tri: 16 khung · 142s · 6.8 khung/phút · cận 50% · 6 mẫu · 5 khung không phải mặt người

  ✔ Qua cổng (chế độ tự động).
  ```
- Kết quả chạy xuất ảnh khung:
  ```
  npm run anh-khung -- bac-thuoc-khoi-dau --chuong=chinh-sach-cai-tri
  16 ảnh: out/bac-thuoc-khoi-dau/nhap/khung
  Ảnh ghép: out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png
  ```
- Kiểm tra kiểu dữ liệu:
  `npm run tsc` exited with code 0.
- Kiểm tra thẩm mỹ trực quan qua ảnh ghép `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png`: Bố cục cân đối, chữ rõ ràng không bị che hay tràn mép, nhân vật đúng nhận diện và biểu cảm, khoảnh khắc Hai Bà Trưng tế cờ (k314) nổi bật với cờ và ngọn giáo giơ cao cùng dấu mốc "40 · Khởi nghĩa Hát Môn".

## 2. Logic Chain
1. **Thiết kế phân cảnh bám sát kịch bản và yêu cầu**:
   - `k301` mở đầu bằng `MapShot` (Bộ Giao Chỉ, tiêu điểm trị sở Luy Lâu) tạo cảm giác không gian và thiết chế hành chính quy củ.
   - `k306` dùng mẫu `Artifact` đặc tả `ngoc-trai-cong-nap` với tiêu đề "Ngọc trai & Cống phẩm" và dòng giải thích "Ngọc trai đồi mồi sừng tê giác ngà voi", đúng nguyên văn lời kịch bản về cống nạp sản vật quý giá biển sâu.
   - `k311` dùng mẫu `Artifact` trống đồng Đông Sơn khẳng định sức sống mãnh liệt của nền văn minh bản địa trước âm mưu đồng hóa văn hóa.
   - `k314` bao phủ câu cue 1 cảnh 12 ("Năm 40 sau Công nguyên, Trưng Trắc cùng em gái là Trưng Nhị đã phất cờ khởi nghĩa...") với cỡ cận (`can`), Trưng Trắc trong giáp hoa vàng quật cường giơ ngọn giáo (`raiseAt: 2.2`, `hold: "spear"`), dấu năm `year: "40"`, đáp ứng trọn vẹn tiêu chí khoảnh khắc đắt giá.
2. **Tuân thủ quy tắc hình ảnh và nhịp dựng**:
   - Nhịp dựng đạt 6.8 khung/phút (nằm trọn trong sàn [5, 14] khung/phút của thể loại lịch sử).
   - Tỷ lệ khung cận/đặc tả đạt 50% (8/16 khung), vượt xa mức sàn 25%.
   - Đa dạng mẫu khung: Sử dụng đủ cả 6 mẫu tiêu chuẩn (`MapShot`, `Portrait`, `Crowd`, `Establishing`, `Artifact`, `Cards`).
   - Khung không phải mặt người: 5 khung (`k301`, `k305`, `k306`, `k309`, `k311`).
   - Chuyển động máy: 100% khung đều có chuyển động (`day-vao` hoặc `keo-ra`), không có khung nào đứng yên (`dung`). Thời lượng khung tối đa 11.0s (dưới mức trần 15s).
   - Đổi cỡ cảnh liên tục: Tuyệt đối không có 2 khung liền nhau cùng cỡ cảnh (chuỗi xen kẽ `toan` -> `can` -> `toan` -> `can` -> `toan` -> `dacTa` -> `trung` -> `can`...), không có 3 khung liền cùng mẫu + địa điểm.
   - Độ phủ thời gian: Mọi cảnh đều bắt đầu từ 0.0s, khung sau nối tiếp khung trước chính xác, khung cuối kết thúc khớp với thời lượng cảnh trong `kichban.json` sai số 0.003s.
   - Thẩm tra chữ trên hình: Mọi con số/từ ngữ trên màn hình đều trích xuất trực tiếp từ lời đọc trong kịch bản.

## 3. Caveats
- Các khung `Crowd` và `Portrait` đã được tinh chỉnh dùng `FaceType` chuẩn của `react-peeps` (`Concerned` thay cho `Worried`) để tránh lỗi render của thư viện.
- Không có caveats nào khác.

## 4. Conclusion
- Phân cảnh chi tiết Chương 3 (`chinh-sach-cai-tri`) đã được hoàn thành đầy đủ, đạt chất lượng cao về nội dung, nhịp dựng, mỹ thuật và vượt qua 100% cổng kiểm tự động không một lỗi hoặc cảnh báo.

## 5. Verification Method
1. Chạy cổng kiểm phân cảnh:
   ```bash
   node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=chinh-sach-cai-tri
   ```
   Kỳ vọng: In `✔ Qua cổng (chế độ tự động)` với 0 lỗi.
2. Kiểm tra TypeScript:
   ```bash
   npm run tsc
   ```
   Kỳ vọng: Không có lỗi kiểu.
3. Xuất và xem ảnh ghép:
   ```bash
   npm run anh-khung -- bac-thuoc-khoi-dau --chuong=chinh-sach-cai-tri
   ```
   Mở xem file: `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png`.
