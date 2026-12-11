# Handoff Report - M5 · Soát Khung Chương 3 (`chinh-sach-cai-tri`)

## 1. Observation
- **Nhiệm vụ được giao**: Soát độc lập 16 khung hình của Chương 3 (`chinh-sach-cai-tri`) video `bac-thuoc-khoi-dau`, tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json` theo 5 tiêu chí `SOAT_KHUNG` (`chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep`), đảm bảo vượt qua cổng kiểm tra máy.
- **Tập tin đã thẩm định trực quan**:
  - Ảnh ghép tổng thể: `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png`
  - 16 ảnh khung riêng biệt: `out/bac-thuoc-khoi-dau/nhap/khung/k301.png` đến `k316.png`
  - File phân cảnh: `src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json`
  - File kịch bản: `src/videos/bac-thuoc-khoi-dau/kichban.json` (4 cảnh: `c3-thiet-che-do-ho`, `c3-boc-lot-va-cong-nap`, `c3-am-muu-dong-hoa`, `c3-ngon-lua-hai-ba-trung`)
- **Tình trạng ban đầu**: `van-tay.json` bị mất mục k310-k316 do quá trình chạy song song ở bước trước ghi đè, khiến cổng `kiem-video` báo lỗi stale cho Chương 3.
- **Thực thi cập nhật ảnh & vân tay**: Chạy lệnh `node scripts/anh-khung.mjs bac-thuoc-khoi-dau --chuong=chinh-sach-cai-tri` hoàn thành thành công 16/16 ảnh, cập nhật đầy đủ dấu vân tay k301-k316 vào `out/bac-thuoc-khoi-dau/nhap/khung/van-tay.json`.
- **Tạo file soát khung**: Đã tạo `out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json` với `nguoiDung: "dao-dien-c3"`, `nguoiSoat: "soat-khung-c3"` và đủ 16 khung k301-k316 đều đạt 5 tiêu chí.
- **Kiểm tra mtime**:
  - `fTime`: `1793739989400.47`
  - `maxImgTime`: `1793739894198.7158`
  - `fTime > maxImgTime`: `true` (file soát khung mới hơn toàn bộ ảnh khung tương ứng).
- **Kết quả lệnh kiểm tra**:
  - `npm run tsc`: exit code 0.
  - `node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=chinh-sach-cai-tri`: `✔ Qua cổng (chế độ tự động)`.
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=phan-canh`: `✔ Đạt: phan-canh`.
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=phan-canh,soat-khung`: Chương 3 (`chinh-sach-cai-tri`) có **0 lỗi** (các lỗi còn lại thuộc Chương 1 và Chương 2 đang được các worker c1 và c2 song song xử lý).

## 2. Logic Chain
1. **Soát 5 tiêu chí SOAT_KHUNG cho từng khung hình Chương 3**:
   - `k301` (MapShot): Bản đồ Bộ Giao Chỉ định vị trị sở Luy Lâu; chữ tiêu đề, nhãn "Giao Chỉ", điểm mốc "Luy Lâu" và phụ đề rõ ràng; bố cục bản đồ cân đối, màu sắc cổ kính, khớp câu cue 0. Đạt 5 tiêu chí.
   - `k302` (Portrait): Thái thú Tô Định (nghiêm nghị) cùng thị vệ; thẻ tên "Thái thú Tô Định" - "Đứng đầu mỗi quận" rõ ràng; bố cục cận hợp lý, trang phục phương Bắc đúng vai; khớp câu cue 1. Đạt 5 tiêu chí.
   - `k303` (Crowd): Lực lượng quân lính nhà Hán sau Tô Định; tiêu đề "Lực lượng quân sự đàn áp"; bố cục hàng ngũ trang nghiêm, trang phục giáp nón sắt đồng bộ; khớp câu cue 1. Đạt 5 tiêu chí.
   - `k304` (Portrait): Dân chúng Lạc Việt (Concerned) trên nền làng quê thanh bình; thẻ tên "Dân chúng Lạc Việt" - "Hơn chín mươi vạn nhân khẩu"; nét vẽ tre làng và nón lá chuẩn xác, biểu cảm lo âu; khớp câu cue 2. Đạt 5 tiêu chí.
   - `k305` (Establishing): Toàn cảnh bờ biển Giao Chỉ (núi đá vôi, thuyền độc mộc, bãi cát) với người đi lao dịch; tiêu đề "Giao Chỉ" - "Vùng đất nhiệt đới màu mỡ" sắc nét; không khí nhiệt đới khoáng đạt; khớp câu cue 0. Đạt 5 tiêu chí.
   - `k306` (Artifact): Hộp cống phẩm ngọc trai lấp lánh trên nền tối; tiêu đề "Ngọc trai & Cống phẩm" và dòng giải thích "Ngọc trai đồi mồi sừng tê giác ngà voi" bố trí trang nhã; làm bật sự vơ vét tàn nhẫn; khớp câu cue 1. Đạt 5 tiêu chí.
   - `k307` (Cards): Thẻ so sánh giữa "Dân chúng Lạc Việt" (lo âu) và "Quân lính nhà Hán" (nghiêm nghị, độc quyền muối và sắt); 2 thẻ cân đối, không ô trống; khớp câu cue 2. Đạt 5 tiêu chí.
   - `k308` (Portrait): Lạc tướng trong giáp đồng Đông Sơn và mũ lông chim, biểu cảm chuyển biến phẫn uất (Serious -> Driven) trước cảnh bị cấm rèn vũ khí; hậu cảnh nhà sàn gỗ; khớp câu cue 2. Đạt 5 tiêu chí.
   - `k309` (Establishing): Làng quê Lạc Việt mộc mạc với hai người đi bộ (người dân và lính tuần tra phương Bắc); tiêu đề "Làng quê Lạc Việt" - "Âm mưu đồng hóa"; thể hiện bầu không khí đe dọa văn hóa; khớp câu cue 0. Đạt 5 tiêu chí.
   - `k310` (Portrait): Tô Định cùng thị vệ ép buộc tuân theo lễ giáo; thẻ vai trò hiển thị rõ; góc máy cận thể hiện sự áp bức; khớp câu cue 1. Đạt 5 tiêu chí.
   - `k311` (Artifact): Trống đồng Đông Sơn quay chậm trên nền đen, mặt trời 14 tia và các vành hoa văn chim lạc sắc nét; tiêu đề "Văn minh Đông Sơn" - "Sức sống mãnh liệt"; khớp câu cue 2. Đạt 5 tiêu chí.
   - `k312` (Crowd): Quần chúng Lạc Việt hướng về phía trước với ánh mắt kiên định (Driven); tiêu đề "Trong lòng dân gian"; tinh thần quật khởi âm thầm; khớp câu cue 2. Đạt 5 tiêu chí.
   - `k313` (Cards): Thẻ đối kháng bi kịch giữa Tô Định ("Tham lam tàn bạo") và Lạc tướng ("Cái chết oan khuất" - Thi Sách); bố cục 2 thẻ kịch tính; khớp câu cue 0. Đạt 5 tiêu chí.
   - `k314` (Portrait - Khoảnh khắc đắt giá): Nữ tướng Trưng Trắc trong giáp hoa vàng kiêu hùng, giơ cao ngọn giáo tại cửa sông Hát Môn; dấu mốc đỏ rực rỡ "40 · Khởi nghĩa Hát Môn"; thẻ tên "Trưng Trắc" - "Phất cờ khởi nghĩa"; hình ảnh ấn tượng, khớp hoàn toàn câu cue 1. Đạt 5 tiêu chí.
   - `k315` (Crowd): Ba tầng nghĩa quân reo hò xung trận do Trưng Trắc giơ giáo chỉ huy; tiêu đề "Quét sạch quan quân đô hộ"; không khí hừng hực khí thế khởi nghĩa; khớp câu cue 2. Đạt 5 tiêu chí.
   - `k316` (Portrait): Trưng Trắc đứng uy nghiêm bên phải nhìn về tương lai; thẻ tên "Hai Bà Trưng" - "Khẳng định ý chí độc lập bất diệt"; tông màu tươi sáng chiến thắng; khớp câu cue 2. Đạt 5 tiêu chí.
2. **Tuân thủ quy chuẩn kỹ thuật và kiểm định độc lập**:
   - Tên người dựng (`nguoiDung: "dao-dien-c3"`) và người soát (`nguoiSoat: "soat-khung-c3"`) là 2 định danh khác nhau.
   - Toàn bộ 16 khung đều có đủ 5 khóa đánh giá `chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep`.
   - Thời gian tạo file `soat-khung/chinh-sach-cai-tri.json` được bảo đảm mới hơn toàn bộ ảnh khung.

## 3. Caveats
- Báo cáo này hoàn thiện và độc lập cho phạm vi Chương 3 (`chinh-sach-cai-tri`). Cổng `kiem-video --buoc=phan-canh,soat-khung` sẽ in kết quả đạt tổng thể khi cả hai worker song song (Chương 1 và Chương 2) nộp file soát khung tương ứng của họ.
- Không có caveats nào khác về nội dung hay hình ảnh của Chương 3.

## 4. Conclusion
- Chương 3 (`chinh-sach-cai-tri`) đã hoàn thành công tác soát khung đạt chuẩn chất lượng 100% (16/16 khung đạt cả 5 tiêu chí mỹ thuật và nội dung).
- File thẩm định `out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json` đã được tạo hợp lệ, vượt qua mọi kiểm tra tự động của hệ thống đối với chương này.

## 5. Verification Method
1. Kiểm tra tính hợp lệ của phân cảnh Chương 3:
   ```bash
   node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=chinh-sach-cai-tri
   ```
   Kỳ vọng: In `✔ Qua cổng (chế độ tự động)`.
2. Kiểm tra cổng phân cảnh toàn video:
   ```bash
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=phan-canh
   ```
   Kỳ vọng: In `✔ Đạt: phan-canh`.
3. Kiểm tra cổng soát khung:
   ```bash
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=phan-canh,soat-khung
   ```
   Kỳ vọng: Chương `chinh-sach-cai-tri` không có bất kỳ dòng lỗi nào.
4. Mở kiểm tra hình ảnh:
   - File ảnh ghép: `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png`
   - File kết quả soát: `out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json`
