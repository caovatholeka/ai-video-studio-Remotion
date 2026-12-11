# Handoff Report — worker_m5_soat_khung_c1

**Agent ID**: worker_m5_soat_khung_c1  
**Milestone**: M5 · Soát khung Chương 1 (`nha-trieu-va-nam-viet`)  
**Timestamp**: 2026-11-04T04:17:00Z  

---

## 1. Observation

- **Nhiệm vụ được giao**:
  - Soát khung độc lập cho Chương 1 (`nha-trieu-va-nam-viet`) của video `bac-thuoc-khoi-dau` (tác nhân soát `soat-khung-c1` độc lập với tác nhân dựng `dao-dien-c1`).
  - Kiểm tra trực quan 17 ảnh khung hình `out/bac-thuoc-khoi-dau/nhap/khung/k101.png` đến `k117.png` và ảnh ghép `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png`.
  - Tạo file thẩm định `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` đảm bảo đủ 17 khung, trả lời 5 tiêu chí trong `SOAT_KHUNG` (`chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep`) và timestamp mới hơn các ảnh khung.
- **Tài liệu và mã nguồn liên quan**:
  - `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`: chứa cấu trúc phân cảnh 17 khung (k101 - k117) của Chương 1.
  - `src/videos/bac-thuoc-khoi-dau/kichban.json`: kịch bản và lời dẫn của 4 cảnh thuộc Chương 1 (`c1-khoi-dau-au-lac`, `c1-nam-viet-trieu-da`, `c1-tranh-cai-su-hoc`, `c1-thoa-hiep-lac-tuong`).
  - `scripts/lib/san.mjs` (dòng 54-60): định nghĩa 5 tiêu chí `SOAT_KHUNG`:
    - `chu`: "Mọi chữ (tên, tiêu đề, nhãn bản đồ, phụ đề) đọc rõ, không bị người/vật/chữ khác đè, không tràn mép"
    - `bocCuc`: "Không có ô trống vô lý (thẻ trống ô giữa, nửa khung trống), nhân vật chính đủ lớn và ở chỗ dễ thấy"
    - `nhanVat`: "Mặt nhìn rõ (không bị cắt mất mắt/miệng, mũ không che mắt), đúng trang phục và đúng vai của nhân vật đó"
    - `khopLoi`: "Hình đúng điều câu lời đang nói (người, nơi, vật, hành động), chữ trên hình không nói thêm điều lời không nói"
    - `dep`: "Màu, phông, ánh sáng hợp bối cảnh câu chuyện (thời kỳ / thế giới truyện) và không khí của chương; không vật thừa, lỗi vẽ, phần tử lơ lửng"
  - `scripts/kiem-video.mjs` (dòng 220-244): mã kiểm tra cổng `soat-khung` đối chiếu dấu vân tay `vanTay`, tính hợp lệ của `nguoiDung !== nguoiSoat`, mtime của file soát khung và các trường trong `SOAT_KHUNG`.
- **Thực thi và quan sát trực quan**:
  - Đã mở và kiểm tra trực tiếp qua `view_file` toàn bộ 17 ảnh khung và ảnh ghép:
    - `k101.png` (Establishing): Thành Cổ Loa kiên cố, núi đồi xa xa, dân chúng áo nâu nón lá bước đi, tiêu đề "Nước Âu Lạc" và phụ đề dưới đáy rõ ràng, không đè.
    - `k102.png` (Artifact): Trống đồng Đông Sơn xoay dưới đèn rọi trên nền tối, chữ "Theo truyền thuyết", bullet "Truyền thuyết nỏ thần" sắc nét, hoa văn tinh tế.
    - `k103.png` (Portrait): Cận cảnh An Dương Vương với hoàng bào vàng biểu tượng xoắn ốc và mũ miện uy nghiêm; name card "An Dương Vương - Vua Thục Phán nước Âu Lạc" hiển thị chuẩn xác.
    - `k104.png` (Crowd): Quân dân 3 tầng tề tựu quanh An Dương Vương; nhãn "Thành Cổ Loa kiên cố" và thẻ tên vua hài hòa, bố cục đầy đặn.
    - `k105.png` (Portrait): Trung cảnh Triệu Đà trong trang phục quý tộc phương Bắc, râu quai nón, mắt sắc bén nhòm ngó; phông cung điện Phiên Ngung tráng lệ.
    - `k106.png` (Portrait): Cận cảnh Triệu Đà xua quân trên nền chiến địa đêm, quân lính Hán giáp xanh nón chóp tạo chiều sâu.
    - `k107.png` (Establishing): Toàn cảnh cung điện Phiên Ngung, lính gác đi tuần, chữ "Phiên Ngung - Kinh đô nước Nam Việt" rõ ràng.
    - `k108.png` (Crowd): Đám đông quân thần bái phục Triệu Đà xưng Triệu Vũ Đế tại kinh đô Phiên Ngung, không khí triều nghi trang trọng.
    - `k109.png` (MapShot): Bản đồ lãnh thổ nước Nam Việt thể hiện 4 vị trí Nam Hải, Quế Lâm, Tượng quận, Âu Lạc với bờ biển chi tiết, phong cách giấy cổ.
    - `k110.png` (Portrait): Cận cảnh Triệu Đà trầm ngâm trước câu hỏi lớn của sử học về tính chính thống; bố cục và màu sắc đạt.
    - `k111.png` (Cards): Thẻ so sánh Triệu Đà (ô 0) và An Dương Vương (ô 2) với con dấu đỏ "CHÍNH THỐNG - Theo sử cũ" ở giữa kết nối hai nhân vật, nhãn góc "SỬ HỌC VIỆT NAM" không có ô trống vô lý.
    - `k112.png` (Establishing): Chiến địa đêm u ám dưới ánh trăng khuyết, lính tuần tra, tiêu đề "Thời kỳ mất độc lập tự chủ" gây ấn tượng mạnh.
    - `k113.png` (Portrait): Đặc tả Triệu Đà dưới nền đen tối thể hiện bản chất kẻ xâm lược phương Bắc, ánh sáng rọi kịch tính.
    - `k114.png` (Establishing): Làng bản người Việt thanh bình với lũy tre, nhà tranh, lá bay, dân làng nón lá.
    - `k115.png` (Crowd): Lạc tướng trang phục Đông Sơn (mũ lông chim, giáp ngực đồng) cùng dân chúng bên nhà sàn mái cong hình thuyền.
    - `k116.png` (Portrait): Cận cảnh Triệu Đà trong cung điện cùng quan lại phương Bắc ngầm cài cắm giám sát (khoảnh khắc đắt giá).
    - `k117.png` (Portrait): Cận cảnh Lạc tướng ánh mắt kiên nghị hướng về tương lai, chuẩn bị trước những biến động lớn.
- **Thực thi lệnh kiểm tra**:
  - `npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-trieu-va-nam-viet`: cập nhật và đồng bộ ảnh khung cùng `van-tay.json`.
  - `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung`:
    ```
    > video-studio@1.0.0 kiem-video
    > node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=soat-khung

    ✔ soat-khung (0s)

    ✔ Đạt: soat-khung
    ```
  - `npm run kiem-phan-canh -- bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-trieu-va-nam-viet`:
    ```
    Phân cảnh src\videos\bac-thuoc-khoi-dau\phan-canh.json: 17 khung · 130 giây · trung vị 7.5 s/khung · 7.9 khung/phút
      cận/đặc tả 41% · 6 mẫu (Establishing, Artifact, Portrait, Crowd, MapShot, Cards) · 7 địa điểm
      · nha-trieu-va-nam-viet: 17 khung · 130s · 7.9 khung/phút · cận 41% · 6 mẫu · 6 khung không phải mặt người

    ✔ Qua cổng (chế độ tự động).
    ```
  - `npm run tsc`: exit code 0.

---

## 2. Logic Chain

1. Từ quy định của dây chuyền tự động M5 (`day-chuyen/SKILL.md`), mỗi chương cần một tác nhân soát độc lập với đạo diễn chương đó để đảm bảo tính khách quan (`nguoiDung !== nguoiSoat`).
2. Chúng tôi xác lập `nguoiDung = "dao-dien-c1"` và `nguoiSoat = "soat-khung-c1"`.
3. Kiểm tra đối chiếu từng khung trong 17 khung hình k101-k117 của Chương 1 với kịch bản `kichban.json`:
   - Các chữ xuất hiện trên khung hình (nhãn địa danh, tên nhân vật, danh xưng, con dấu) đều có trong lời dẫn hoặc đúng theo dữ kiện lịch sử của kịch bản, không tự ý bịa thêm dữ kiện sai lệch.
   - Không có hiện tượng chữ bị người hay vật đè, font chữ tiếng Việt hiển thị đầy đủ dấu, tương phản tốt trên nền.
   - Tỷ lệ khung hình cận/đặc tả đạt 41% (7/17 khung), phong phú 6 mẫu khung khác nhau, chuyển động máy quay mượt mà, chuyển cảnh nhịp nhàng.
   - Thể hiện nổi bật khoảnh khắc đắt giá tại khung k116 (Triệu Đà ban ấn tín ngầm giám sát Lạc tướng).
4. Do có sự cập nhật nhỏ về căn chỉnh thời điểm chụp ảnh ở khung k111 (`anhAt: 0.75`), lệnh `anh-khung` đã được chạy lại để tạo ảnh mốc chính xác và cập nhật `van-tay.json`.
5. File `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` được tạo với timestamp mới nhất, chứa đầy đủ đánh giá `"dat"` cho toàn bộ 5 tiêu chí của cả 17 khung.
6. Lệnh kiểm định tự động `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung` được thực thi và in `✔ Đạt: soat-khung`.

---

## 3. Caveats

- Báo cáo này áp dụng riêng cho Chương 1 (`nha-trieu-va-nam-viet`). Các chương tiếp theo (Chương 2 `nha-han-thon-tinh`, Chương 3 `chinh-sach-cai-tri`) sẽ do các cặp đạo diễn và người soát tương ứng phụ trách.
- Không có lỗi đồ họa hay vi phạm tiêu chuẩn nào cần yêu cầu đạo diễn Chương 1 sửa lại.

---

## 4. Conclusion

- Chương 1 (`nha-trieu-va-nam-viet`) đạt chuẩn chất lượng hình ảnh M5 theo toàn bộ tiêu chí của dây chuyền tự động `day-chuyen`.
- File nghiệm thu `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` đã được tạo và cổng máy xác nhận `✔ Đạt: soat-khung`.
- Chương 1 sẵn sàng để chuyển sang mốc tiếp theo (M6 · Âm thanh).

---

## 5. Verification Method

Người nhận bàn giao hoặc kiểm định viên độc lập có thể kiểm tra lại qua các bước sau:
1. Kiểm tra file soát khung:
   - File: `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json`
   - Xác nhận có đủ 17 khung k101 đến k117, `nguoiDung: "dao-dien-c1"`, `nguoiSoat: "soat-khung-c1"`.
2. Chạy cổng kiểm tra soát khung tự động:
   ```bash
   npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung
   ```
   Kết quả kỳ vọng: in dòng `✔ soat-khung (0s)` và `✔ Đạt: soat-khung`.
3. Kiểm tra tính toàn vẹn phân cảnh Chương 1:
   ```bash
   npm run kiem-phan-canh -- bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-trieu-va-nam-viet
   ```
   Kết quả kỳ vọng: in `✔ Qua cổng (chế độ tự động).`
4. Kiểm tra TypeScript:
   ```bash
   npm run tsc
   ```
   Kết quả kỳ vọng: exit code 0, không có lỗi type.
