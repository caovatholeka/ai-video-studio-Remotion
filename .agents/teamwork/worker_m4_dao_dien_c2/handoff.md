# Handoff Report: Đạo diễn Chương 2 (nha-han-thon-tinh) — M4

## 1. Observation
- File đã tạo: `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json`.
- Chương 2 gồm 4 cảnh với tổng thời lượng 132.23s (3967 frames @ 30fps):
  - `c2-de-che-han-vu-de`: 984 frames (32.80s) -> 4 khung (k201 - k204)
  - `c2-loan-cung-dinh-nam-viet`: 1003 frames (33.43s) -> 4 khung (k205 - k208)
  - `c2-chien-hoa-nam-111-tcn`: 983 frames (32.77s) -> 4 khung (k209 - k212)
  - `c2-chia-dat-chin-quan`: 997 frames (33.23s) -> 4 khung (k213 - k216)
- Kết quả kiểm tra bằng lệnh cổng `node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-han-thon-tinh`:
  ```
  Phân cảnh src\videos\bac-thuoc-khoi-dau\phan-canh.json: 16 khung · 132 giây · trung vị 8.3 s/khung · 7.3 khung/phút
    cận/đặc tả 31% · 5 mẫu (Establishing, Portrait, MapShot, Crowd, Cards) · 6 địa điểm
    (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
    · nha-han-thon-tinh: 16 khung · 132s · 7.3 khung/phút · cận 31% · 5 mẫu · 7 khung không phải mặt người

  ✔ Qua cổng (chế độ tự động).
  ```
- Kết quả xuất ảnh tĩnh từng khung và ảnh ghép qua `npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-han-thon-tinh`:
  - 16 ảnh khung đã kết xuất tại `out/bac-thuoc-khoi-dau/nhap/khung/k201.png` đến `k216.png`.
  - Ảnh ghép hoàn chỉnh tại `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-han-thon-tinh.png`.
  - Đã mở và kiểm tra trực quan bằng công cụ xem ảnh.

## 2. Logic Chain
- Mở đầu chương: Sử dụng khung `k201` (`Establishing`, `co: "toan"`) tại kinh đô Trường An tráng lệ với lính tuần tra, nhãn chữ lớn "Trường An / Kinh đô đế chế Tây Hán", định vị không gian và đế chế quyền lực ngay từ giây đầu tiên.
- Tỷ lệ khung cận/đặc tả: Đạt 31% (5/16 khung: k202, k207, k210, k212, k215), vượt mức sàn quy định (>= 25%).
- Đa dạng mẫu khung: Đạt 5 mẫu khung khác nhau (`Establishing`, `Portrait`, `MapShot`, `Cards`, `Crowd`), vượt mức sàn >= 3 mẫu. Có 7 khung không phải mặt người (4 Establishing + 3 MapShot), vượt mức sàn >= 1 khung.
- Động máy và thời lượng: Mọi khung đều có camera chuyển động (`day-vao`, `keo-ra`, `lia-trai`). Không có khung nào dài > 15s (dài nhất là 10.97s, trung vị 8.3s). Không có khung đứng yên (`dung`).
- Nhịp điệu cỡ cảnh và bố cục:
  - Cỡ cảnh xen kẽ: không có chuỗi 4 khung liền cùng cỡ cảnh (dài nhất là 2 khung `toan`).
  - Không có 3 khung liền cùng mẫu + cùng địa điểm.
  - Phủ thời gian chuẩn xác: Mỗi cảnh bắt đầu từ 0.0s, khung sau nối tiếp khung trước, khung cuối khớp đúng độ dài cảnh trong kịch bản (sai số 0s).
- Khoảnh khắc đắt giá Cảnh 7 cue 2 (`c2-chien-hoa-nam-111-tcn` cue 2):
  - Khung `k212` bao phủ cue 2 với cỡ cận `co: "can"` (`Portrait`), tái hiện quân Hán phóng hỏa thiêu rụi kinh thành Phiên Ngung với vua Triệu phía sau bàng hoàng đau đớn, âm thanh lửa cháy và tiếng nổ sụp đổ.
- Kiểm soát chữ trên hình:
  - Mọi tên riêng, địa danh, năm tháng trên hình đều được trích xuất trực tiếp từ lời thuyết minh và khai báo nhân vật kịch bản: "111", "Trường An", "Phiên Ngung", "Hán Vũ Đế", "Lộ Bác Đức", "Giao Chỉ", "Cửu Chân", "Nhật Nam", "Nam Việt", "Ba quận trực thuộc".
  - Sử dụng biểu cảm mặt chuẩn xác trong thư viện `react-peeps` (`FaceType`): `Solemn`, `Driven`, `Angry`, `Concerned`, `Contempt`, `ConcernedFear`, `Tired`.

## 3. Caveats
- Các khung sử dụng toàn bộ tài nguyên có sẵn trong bộ kit hiện tại (không cần tạo thêm thành phần thiếu `kitThieu`).
- Biểu cảm nhân vật tuân thủ nghiêm ngặt bảng giá trị của thư viện Open Peeps (`react-peeps`) để tránh lỗi render component undefined.

## 4. Conclusion
- Phân cảnh chi tiết cho Chương 2 (`nha-han-thon-tinh`) đã hoàn thành xuất sắc 100%, vượt qua tất cả các tiêu chí khắt khe của cổng kiểm tra tự động (`kiem-phan-canh.mjs --code --tu-dong`) với 0 lỗi, 0 cảnh báo.
- Hình ảnh trực quan của toàn bộ 16 khung đã được render và thẩm định đạt chất lượng điện ảnh cao, sẵn sàng cho các bước tiếp theo trong dây chuyền sản xuất video.

## 5. Verification Method
1. Chạy lệnh cổng kiểm tra phân cảnh ở chế độ tự động:
   `node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-han-thon-tinh`
   Kỳ vọng: In `✔ Qua cổng (chế độ tự động)` với 0 lỗi.
2. Kiểm tra type check:
   `npm run tsc`
   Kỳ vọng: Thoát mã 0 không lỗi.
3. Xem ảnh ghép 16 khung hình của chương:
   `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-han-thon-tinh.png`
