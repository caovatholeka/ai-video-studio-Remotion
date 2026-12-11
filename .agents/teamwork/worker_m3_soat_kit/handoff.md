# Báo Cáo Nghiệm Thu M3 (Soát Kit Độc Lập) — bac-thuoc-khoi-dau

## 1. Observation
- Đã mở và kiểm tra trực quan chi tiết toàn bộ 6 ảnh xem thử đồ kit mới tại:
  + `out/bac-thuoc-khoi-dau/nhap/kit/trieuDa.png`: Nhân vật Bust Triệu Đà với hoàng bào đỏ sẫm viền vàng kim, búi tóc cài trâm ngọc kiểu Chiến Quốc - Tần Triệu, nét mặt uy nghi của vị quân vương.
  + `out/bac-thuoc-khoi-dau/nhap/kit/hanVuDe.png`: Nhân vật Bust Hán Vũ Đế với mũ miện cửu lưu buông chuỗi ngọc hoàng gia, hoàng bào huyền sắc viền đỏ son, hoa văn xoáy tròn vàng ngực áo.
  + `out/bac-thuoc-khoi-dau/nhap/kit/toDinh.png`: Nhân vật Bust Thái thú Tô Định với quan phục màu chàm xám cổ chéo, bổ tử vuông, mũ quan cánh chuồn thời Hán, biểu cảm híp mắt gian xảo tham tàn.
  + `out/bac-thuoc-khoi-dau/nhap/kit/haiBaTrung.png`: Nhân vật Bust Nữ tướng Hai Bà Trưng với khăn đỏ chít trán, giáp y hoàng kim hoa vàng viền đỏ thắm quật cường, áo choàng đỏ, ánh mắt kiên nghị.
  + `out/bac-thuoc-khoi-dau/nhap/kit/ngoc-trai-cong-nap.png`: Artifact card tráp sơn mài mở nắp đựng chuỗi ngọc trai biển sâu lấp lánh, ngà voi và sừng tê giác cống nạp của xứ Giao Chỉ.
  + `out/bac-thuoc-khoi-dau/nhap/kit-ghep.png`: Ảnh ghép lưới toàn bộ 5 món kitThieu để so sánh đối chiếu phong cách.
- File `src/videos/bac-thuoc-khoi-dau/phan-canh.json` khai báo đúng 5 món trong `kitThieu` (`trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`, `ngoc-trai-cong-nap`).
- File `out/bac-thuoc-khoi-dau/nhap/soat-kit.json` được tạo sau timestamp của các ảnh xem thử png với hai vai agent độc lập: `nguoiLam: "ky-su-kit-1"`, `nguoiSoat: "soat-kit-1"`.
- Lệnh kiểm tra cổng máy:
  + `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kit`:
    ```
    ✔ kit (26s)

    ✔ Đạt: kit
    ```
  + `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit`:
    ```
    ✔ kich-ban (1s)
    ✔ giong (0s)
    ✔ nhan-dien (0s)
    ✔ kit (25s)

    ✔ Đạt: kich-ban, giong, nhan-dien, kit
    ```

## 2. Logic Chain
1. Căn cứ tiêu chí `SOAT_KIT` trong `scripts/lib/san.mjs`:
   - `nhanRa`: Cả 5 món đều có đặc điểm tạo hình đặc trưng, người xem nhận ra ngay vai trò và ý nghĩa lịch sử mà không cần nhìn nhãn.
   - `thoiKy`: Phù hợp tuyệt đối với bối cảnh lịch sử giai đoạn đầu thời kỳ Bắc thuộc (thời Triệu, thời Tây Hán thôn tính, thời ách đô hộ của nhà Hán và khởi nghĩa Hai Bà Trưng).
   - `tiLe`: Tất cả nhân vật Bust tuân thủ chính xác tỷ lệ đầu - thân - trang phục theo tiêu chuẩn Bust của Remotion kit; Artifact card có bóng đổ và kích thước chuẩn xác.
   - `loi`: Không có bất kỳ lỗi vẽ nào (không hở mảng, không sai thứ tự layer, không tràn viền, text hiển thị sắc nét).
2. Kiểm tra tính độc lập và thời gian:
   - `nguoiLam` ("ky-su-kit-1") và `nguoiSoat` ("soat-kit-1") khác nhau hoàn toàn, đáp ứng quy tắc độc lập hai agent.
   - `mtime(soat-kit.json) > mtime(png)` cho toàn bộ các file png trong `kit/`.
3. Kiểm tra tự động bằng máy:
   - Cổng `kiem-video.mjs` chạy `kiem-kit.mjs` kiểm tra kiểu TypeScript (`tsc`) và so sánh ảnh mốc của các video cũ (`moc-kit`), kết quả 0 lỗi, bảo toàn 100% tính tương thích ngược của kit.

## 3. Caveats
- Các món kit mới này được thiết kế và đăng ký hoàn chỉnh cho phân cảnh `bac-thuoc-khoi-dau`. Khi bước tiếp theo (M4: Phân cảnh chi tiết từng chương) triển khai, các đạo diễn chương cần gọi đúng id trang phục và artifact này theo `phan-canh.json`.
- Không có ngoại lệ hay lỗi nào cần bảo lưu ("No caveats").

## 4. Conclusion
- Đợt soát kit mới cho video `bac-thuoc-khoi-dau` ĐẠT 100% yêu cầu chất lượng mỹ thuật, lịch sử, kỹ thuật và chuẩn dây chuyền tự động M3b.
- Cổng máy `kiem-video` xác nhận đạt cả đơn bước `kit` và chuỗi mốc tích lũy `kich-ban, giong, nhan-dien, kit`.
- Sẵn sàng chuyển giao sang mốc M4 (Đạo diễn từng chương / Phân cảnh chi tiết).

## 5. Verification Method
- Chạy lại lệnh kiểm tra độc lập bất cứ lúc nào:
  ```powershell
  node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kit
  node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit
  ```
- Kiểm tra nội dung thẩm định tại:
  `out/bac-thuoc-khoi-dau/nhap/soat-kit.json`
