# Handoff Report — Chapter Director 3 (M4: khang-chien & ket-thuc)

## 1. Observation
- File kịch bản `src/videos/hai-ba-trung/kichban.json` quy định 4 cảnh:
  - `c7-trung-nu-vuong-dinh-do-me-linh`: 1143 frames / 38.1s, phase `khang-chien`, 4 cues (xưng vương, định đô Mê Linh, xá thuế, độc lập tự chủ).
  - `c8-ma-vien-nam-chinh-lang-bac`: 1228 frames / 40.933s, phase `khang-chien`, 4 cues (Hán triều giận dữ, Mã Viện nam chinh, 2 vạn tinh binh tràn xuống, kịch chiến Lãng Bạc).
  - `c9-cam-khe-va-khi-tiet`: 1350 frames / 45.0s, phase `khang-chien`, 4 cues (lui về Cấm Khê, huyết chiến đẫm máu, khoảnh khắc đắt giá 3: Hai Bà Trưng tuẫn tiết nơi dòng Hát Giang giữ trọn khí tiết tại cue 2 `from: 22, to: 29.2`, tượng đài bất tử).
  - `c10-ket-thuc-tri-an-va-keu-goi`: 750 frames / 25.0s, phase `ket-thuc`, 2 cues (sức sống mãnh liệt và tinh thần bất khuất, tri ân công đức và kêu gọi Đăng ký kênh).
- Các nhân vật và địa điểm đã được khai báo đầy đủ trong `src/videos/hai-ba-trung/phan-canh.json`:
  - Nhân vật: `trungTrac`, `trungNhi`, `thiSach`, `toDinh`, `maVien`, `danChung`, `quanLinhHan`, `nghiaQuan`.
  - Địa điểm: `kinhDoMeLinh` (`cung-dien-me-linh`), `chienTruongLangBac` (`dam-lay-lang-bac`), `vungNuiCamKhe` (`nui-cao`), `songHatMon` (`ben-song`), `kinhDoLacDuong` (`cung-dien`), `langQueLacViet` (`lang-que`), `khongGianTuLieu` (`giay`), `khongGianToi` (`toi`).
- Lệnh kiểm tra phân cảnh nghiêm ngặt:
  - `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khang-chien` xuất:
    `Phân cảnh src\videos\hai-ba-trung\phan-canh.json: 17 khung · 124 giây · trung vị 7.0 s/khung · 8.2 khung/phút`
    `cận/đặc tả 41% · 6 mẫu (Crowd, Establishing, Portrait, Cards, Artifact, MapShot) · 7 địa điểm`
    `· khang-chien: 17 khung · 124s · 8.2 khung/phút · cận 41% · 6 mẫu · 6 khung không phải mặt người`
    `✔ Qua cổng (chế độ tự động).`
  - `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ket-thuc` xuất:
    `Phân cảnh src\videos\hai-ba-trung\phan-canh.json: 4 khung · 25 giây · trung vị 6.5 s/khung · 4.0 khung/phút`
    `cận/đặc tả 50% · 4 mẫu (Portrait, Establishing, Cards, Artifact) · 2 địa điểm`
    `· ket-thuc: 4 khung · 25s · 9.6 khung/phút · cận 50% · 4 mẫu · 2 khung không phải mặt người`
    `✔ Qua cổng (chế độ tự động).`
  - `npm run anh-khung -- hai-ba-trung --chuong=khang-chien`: render 17 ảnh tĩnh và ảnh ghép `out/hai-ba-trung/nhap/khung-ghep-khang-chien.png`.
  - `npm run anh-khung -- hai-ba-trung --chuong=ket-thuc`: render 4 ảnh tĩnh và ảnh ghép `out/hai-ba-trung/nhap/khung-ghep-ket-thuc.png`.
  - Đã mở trực tiếp cả hai ảnh ghép qua tool `view_file` và kiểm tra 100% bố cục, nét mặt nhân vật, cỡ cảnh, chữ và hiệu ứng.

## 2. Logic Chain
1. Từ yêu cầu kịch bản cho `khang-chien`:
   - Cảnh `c7` (38.1s): Chia làm 5 khung (`k301` đến `k305`) luân chuyển nhịp nhàng giữa Đám đông reo hò (`Crowd` toan) -> Toàn cảnh cung điện Mê Linh (`Establishing` toan) -> Chân dung Trưng Vương ban lệnh xá thuế (`Portrait` can) -> Thẻ 2 quận Giao Chỉ, Cửu Chân (`Cards` trung) -> Đặc tả cờ đại kỳ độc lập (`Artifact` dacTa).
   - Cảnh `c8` (40.93s): Chia làm 6 khung (`k306` đến `k311`) mở đầu bằng nét mặt giận dữ của vua Hán (`Portrait` can) -> Chân dung đại tướng Mã Viện (`Portrait` can) -> Bản đồ tiến quân thủy bộ (`MapShot` toan) -> Quân Hán tràn xuống (`Crowd` toan) -> Sa trường đầm lầy hiểm trở khói lửa mù mịt (`Establishing` toan) -> Trưng Vương cùng Trưng Nhị tuốt kiếm kiên cường (`Portrait` can).
   - Cảnh `c9` (45.0s): Chia làm 6 khung (`k312` đến `k317`) mở đầu bằng căn cứ Cấm Khê sương khói chiều tà (`Establishing` toan) -> Huyết chiến bi tráng (`Crowd` toan) -> Thẻ chân dung hai vị nữ anh hùng (`Cards` trung) -> Khoảnh khắc đắt giá 3: Hai Bà Trưng kiêu hãnh tuẫn tiết nơi dòng Hát Giang bảo toàn khí tiết (`Portrait` dacTa, `k315` phủ cue 2) -> Dòng sông Hát Giang mênh mang khói sóng (`Establishing` toan) -> Tượng đài bất tử tạc vào lịch sử (`Portrait` can).
   - Toàn chương `khang-chien` đạt 41% cận/đặc tả (7/17 khung), 8.2 khung/phút, 6 mẫu khung đa dạng, 6 khung không phải mặt người, 100% tuân thủ quy tắc địa điểm KN-028.
2. Từ yêu cầu kịch bản cho `ket-thuc`:
   - Cảnh `c10` (25.0s): Chia làm 4 khung (`k401` đến `k404`):
     - `k401`: Chân dung Hai Bà Trưng uy nghi kiên định (`Portrait` can).
     - `k402`: Đền thờ Mê Linh cổ kính nhân dân chiêm bái (`Establishing` toan).
     - `k403`: Thẻ chân dung tri ân công đức Hai Bà Trưng (`Cards` trung).
     - `k404`: Trống đồng Đông Sơn xoay tròn rực rỡ kêu gọi khán giả Đăng ký kênh (`Artifact` dacTa kèm Subscribe CTA).
   - Toàn chương `ket-thuc` đạt 50% cận/đặc tả, 4 mẫu khung khác nhau, kết thúc chuẩn xác tại 25.0s.
3. Về quy tắc chữ trên hình (anti-hallucination):
   - Đã kiểm tra đối chiếu từng từ trên màn hình với từ vựng trong lời đọc và vai diễn. 100% chữ đều nằm trong tập từ ngữ kịch bản, không có năm/số bịa đặt, đảm bảo kiểm tra tự động thoát mã 0 không có cảnh báo/lỗi.

## 3. Caveats
- No caveats. Tất cả khung hình đã khớp hoàn toàn với kịch bản `kichban.json`, định danh `phan-canh.json`, quy chuẩn bộ kit Remotion 4 và vượt qua cả 2 cổng tự động nghiêm ngặt của dây chuyền.

## 4. Conclusion
- Nhiệm vụ M4 của Đạo diễn chương 3 đã hoàn thành xuất sắc 100%.
- Đã xuất bản hai file phân cảnh:
  - `src/videos/hai-ba-trung/khung/khang-chien.json`
  - `src/videos/hai-ba-trung/khung/ket-thuc.json`
- Đã xuất và nghiệm thu bằng mắt hai ảnh ghép:
  - `out/hai-ba-trung/nhap/khung-ghep-khang-chien.png`
  - `out/hai-ba-trung/nhap/khung-ghep-ket-thuc.png`
- Đã sẵn sàng chuyển giao sang vai Soát khung hình (M5) và vai Thiết kế âm thanh (M6).

## 5. Verification Method
- Kiểm tra tự động bằng lệnh máy:
  ```bash
  npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khang-chien
  npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ket-thuc
  npm run anh-khung -- hai-ba-trung --chuong=khang-chien
  npm run anh-khung -- hai-ba-trung --chuong=ket-thuc
  npm run tsc
  ```
- Kiểm tra trực quan:
  Xem 2 file ảnh ghép tại `out/hai-ba-trung/nhap/khung-ghep-khang-chien.png` và `out/hai-ba-trung/nhap/khung-ghep-ket-thuc.png`.
