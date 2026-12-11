# Handoff Report: Soát Khung Chương 2 ("nha-han-thon-tinh") - Video "bac-thuoc-khoi-dau"

## 1. Observation
- Đã kiểm tra sự tồn tại và mtime của 16 ảnh khung `k201.png` đến `k216.png` và ảnh ghép tổng hợp `khung-ghep-nha-han-thon-tinh.png` trong `out/bac-thuoc-khoi-dau/nhap/khung/`. Mtime của ảnh mới nhất là 4:00:02 AM.
- Đã mở và kiểm tra trực tiếp qua công cụ `view_file` toàn bộ 16 file ảnh khung cùng ảnh ghép:
  - `khung-ghep-nha-han-thon-tinh.png`: Lưới 4x4 hiển thị đủ 16 khung k201 đến k216.
  - `k201.png` (Establishing): Toàn cảnh cung điện Trường An, lính Hán tuần tra, tiêu đề "Trường An / Kinh đô đế chế Tây Hán".
  - `k202.png` (Portrait): Cận cảnh Hán Vũ Đế Lưu Triệt uy nghiêm, mũ miện và y phục hoàng đế Tây Hán, lính hầu phía sau, nhãn "Hán Vũ Đế / Hoàng đế Tây Hán Lưu Triệt".
  - `k203.png` (MapShot): Bản đồ toàn cảnh Tây Hán và Nam Việt, tuyến hành quân từ Trường An xuống Phiên Ngung.
  - `k204.png` (Crowd): Triều đình nhà Hán với Hán Vũ Đế ở trung tâm cùng đội quân thị vệ chầu hầu.
  - `k205.png` (Establishing): Toàn cảnh Phiên Ngung mở đầu biến loạn cung đình khi Triệu Minh Vương qua đời, dân chúng âu lo.
  - `k206.png` (Cards): 3 thẻ nhân vật thể hiện 3 phe trong khủng hoảng cung đình Nam Việt: Sứ giả nhà Hán (An Quốc Thiếu Quý), Vương triều nhà Triệu, Thừa tướng Lữ Gia.
  - `k207.png` (Portrait): Cận cảnh Thừa tướng Lữ Gia giơ gươm kiên quyết chống mưu toan dâng nước.
  - `k208.png` (Crowd): Thừa tướng Lữ Gia giơ quyền trượng hiệu triệu tướng sĩ và dân chúng Nam Việt giữ nền tự chủ.
  - `k209.png` (Establishing): Toàn cảnh chiến địa đêm mùa đông 111 TCN, trăng khuyết, tàn lửa và sương đêm, lính Hán chạy xuất kích.
  - `k210.png` (Portrait): Danh tướng Lộ Bác Đức chỉ huy mười vạn đại quân, giáp trụ và mũ tướng vàng, tuốt gươm tiến công.
  - `k211.png` (MapShot): Bản đồ hướng tiến công thẳng vào Phiên Ngung mùa đông 111 TCN.
  - `k212.png` (Portrait): Khoảnh khắc đắt giá quân Hán phóng hỏa thiêu rụi Phiên Ngung, vua Triệu bàng hoàng chứng kiến triều đại sụp đổ.
  - `k213.png` (Establishing): Toàn cảnh kinh thành Phiên Ngung bị đánh chiếm năm 111 TCN với tàn lửa vương vãi, lính Hán chiếm đóng.
  - `k214.png` (MapShot): Bản đồ sáp nhập chia thành các quận, làm rõ 3 quận Giao Chỉ, Cửu Chân, Nhật Nam.
  - `k215.png` (Portrait): Cận cảnh người dân Lạc Việt với nét mặt đau buồn, giáp lính Hán đô hộ phía sau, cảnh làng quê lũy tre.
  - `k216.png` (Crowd): Quân lính đô hộ phương Bắc giơ gậy thị uy trước đám đông dân chúng Lạc Việt cúi đầu lầm than, kết thúc chương 2.
- Đối chiếu kịch bản `src/videos/bac-thuoc-khoi-dau/kichban.json`: 4 cảnh (`c2-de-che-han-vu-de`, `c2-loan-cung-dinh-nam-viet`, `c2-chien-hoa-nam-111-tcn`, `c2-chia-dat-chin-quan`), 12 câu thoại hoàn toàn khớp nội dung hình ảnh của từng khung.
- Đã tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` với mtime mới hơn các file ảnh tương ứng (fTime: 1793740173412 > maxImgTime: 1793739602193).
- Chạy cổng kiểm tra `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung`:
  - Không có bất kỳ lỗi nào thuộc về chương `nha-han-thon-tinh` (0 lỗi).
  - Lỗi hiện tại của cổng chỉ thuộc về chương `nha-trieu-va-nam-viet` (chương 1 đang thiếu ảnh k111 và file soát khung).

## 2. Logic Chain
1. Quan sát thực tế ảnh khung hình k201 đến k216 cho thấy tất cả 16 khung hình đều hiển thị đầy đủ, không bị rỗng hay lỗi vẽ (Observing images k201-k216).
2. Kiểm tra tiêu chí `chu`: Tất cả chữ, nhãn, phụ đề, tiêu đề đều dùng font tiếng Việt chuẩn, không bị người hay vật đè lên làm mất chữ, không tràn mép màn hình.
3. Kiểm tra tiêu chí `bocCuc`: Tỉ lệ bố cục hợp lý theo từng mẫu khung (Establishing có chiều sâu kiến trúc, Portrait có nhân vật lớn ở vị trí điểm nhấn, Cards có 3 thẻ cân đối, Crowd có nhân vật lãnh đạo nổi bật).
4. Kiểm tra tiêu chí `nhanVat`: Các nhân vật chính (Hán Vũ Đế, Lữ Gia, Lộ Bác Đức, quân lính Hán, dân chúng Lạc Việt, vua Triệu) đều có trang phục đúng thời kỳ lịch sử, biểu cảm khuôn mặt phù hợp với tâm trạng câu chuyện.
5. Kiểm tra tiêu chí `khopLoi`: Nội dung thị giác của 16 khung bám sát từng câu lời đọc trong `kichban.json` của cả 4 cảnh thuộc Chương 2. Khoảnh khắc đắt giá "Kinh thành Phiên Ngung thất thủ" được thể hiện rõ nét hành động phóng hỏa và triều đại sụp đổ tại k212.
6. Kiểm tra tiêu chí `dep`: Màu sắc hài hòa, không khí biến đổi linh hoạt từ cung điện uy nghiêm sang ban đêm khói lửa và làng quê mộc mạc.
7. Đánh giá tất cả 16 khung hình đều đạt đầy đủ 5 tiêu chí trong `SOAT_KHUNG`.

## 3. Caveats
- Báo cáo này chỉ soát độc lập cho Chương 2 (`nha-han-thon-tinh`). Các lỗi ở Chương 1 (`nha-trieu-va-nam-viet`) do worker của Chương 1 phụ trách xử lý.
- Không phát hiện bất kỳ lỗi thị giác nghiêm trọng nào cần đạo diễn Chương 2 phải sửa lại khung.

## 4. Conclusion
- Chương 2 ("nha-han-thon-tinh") đạt chuẩn 100% về mặt hình ảnh và kỹ thuật cho mốc M5 (Soát khung).
- File nghiệm thu `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` đã được tạo và đạt hợp lệ theo cổng máy.

## 5. Verification Method
- Kiểm tra bằng lệnh cổng kiểm tra:
  ```bash
  npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung
  ```
  Xác nhận không có thông báo lỗi nào nhắc tới chương `nha-han-thon-tinh`.
- Kiểm tra file soát khung:
  `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json`
- Kiểm tra ảnh ghép tổng thể:
  `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-han-thon-tinh.png`
