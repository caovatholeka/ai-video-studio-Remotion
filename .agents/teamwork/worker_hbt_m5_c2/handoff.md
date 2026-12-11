# Handoff Report: M5 — Soát khung độc lập (khoi-nghia)

**Agent**: worker_hbt_m5_c2
**Role**: qa / implementer / specialist (Frame Reviewer 2)
**Target Video**: `hai-ba-trung`
**Working Directory**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c2\`

---

## 1. Observation

1. **Phân cảnh và danh sách khung chương `khoi-nghia`**:
   - Tệp phân cảnh nguồn: `src/videos/hai-ba-trung/khung/khoi-nghia.json` xác định 15 khung hình: `k201` đến `k215` thuộc 3 cảnh: `c4-loi-the-hat-mon`, `c5-nghia-quan-quet-sach-65-thanh`, `c6-to-dinh-thao-chay-ve-bac`.
   - Các mẫu khung đa dạng gồm: `Establishing` (k201, k206, k211), `Crowd` (k202, k205, k210, k212, k215), `Portrait` (k203, k209, k213, k214), `Artifact` (k204), `MapShot` (k207), `Cards` (k208).
   - Tỷ lệ khung cận/đặc tả: 5 / 15 khung = 33.3% (đáp ứng tiêu chuẩn ≥ 25%).

2. **Ảnh tĩnh và ảnh ghép tổng hợp**:
   - Đường dẫn ảnh ghép: `out/hai-ba-trung/nhap/khung-ghep-khoi-nghia.png` (kích thước: 2,479,056 bytes).
   - Đủ 15 ảnh khung đơn: `out/hai-ba-trung/nhap/khung/k201.png` đến `k215.png` với kích thước từ 629 KB đến 804 KB, được xuất lúc 16:55:05 - 16:55:20.
   - Toàn bộ 15 ảnh khung và ảnh ghép tổng hợp đã được xem xét trực tiếp qua công cụ `view_file`.

3. **Chi tiết thẩm định từng khung hình theo 5 tiêu chí SOAT_KHUNG (`scripts/lib/san.mjs`)**:
   - `k201` (Establishing - Cửa sông Hát): Bến sông Hát, thuyền gỗ, cỏ lau, nghĩa binh Lạc Việt tụ nghĩa. Tiêu đề "Cửa sông Hát" / "Lễ tế cờ tụ nghĩa" và phụ đề đặt đúng vị trí, không đè. Cả 5 tiêu chí đều `dat`.
   - `k202` (Crowd - Hội thề Hát Môn): Trưng Trắc giáp vàng uy nghiêm ở trung tâm, ba quân chỉnh tề đứng quanh. Tiêu đề "Hội thề Hát Môn", nhãn nhân vật rõ ràng. Cả 5 tiêu chí đều `dat`.
   - `k203` (Portrait - Lời thề Hát Môn): Cận cảnh Trưng Trắc và Trưng Nhị; bong bóng thoại 4 câu thơ thề lịch sử ("Một xin rửa sạch nước thù / Hai xin dựng lại nghiệp xưa họ Hùng / Ba kẻo oan ức lòng chồng / Bốn xin vẹn vẹn sở công lênh này!") chữ to rõ, không tràn mép, ăn khớp tuyệt đối với câu thoại kịch bản. Cả 5 tiêu chí đều `dat`.
   - `k204` (Artifact - Cờ khởi nghĩa Mê Linh): Cột cờ đại kỳ thêu họa tiết mặt trời trống đồng và dải đuôi nheo rực rỡ trên nền tối vignette trang trọng, đáp ứng khoảnh khắc đắt giá. Cả 5 tiêu chí đều `dat`.
   - `k205` (Crowd - Đoàn voi trận xuất kích): Đoàn quân và voi trận rầm rộ tiến quân, khí thế hừng hực, biểu cảm hò reo chân thực. Cả 5 tiêu chí đều `dat`.
   - `k206` (Establishing - Thành Cổ Loa): Đại cảnh làng quê Cổ Loa, rặng tre xanh, nhà mái ngói và tranh, nghĩa sĩ chạy thần tốc giải phóng. Cả 5 tiêu chí đều `dat`.
   - `k207` (MapShot - Bốn quận khởi nghĩa): Bản đồ đường bờ biển Natural Earth thể hiện các quận Giao Chỉ, Cửu Chân, Nhật Nam cùng lộ trình khởi nghĩa màu đỏ sinh động. Cả 5 tiêu chí đều `dat`.
   - `k208` (Cards - Nữ tướng & nghĩa quân): 2 thẻ chân dung Trưng Nhị và Nghĩa quân Mê Linh trên nền giấy điệp hài hòa, cân đối. Cả 5 tiêu chí đều `dat`.
   - `k209` (Portrait - Trưng Nhị): Cận cảnh dũng tướng Trưng Nhị trong giáp đỏ-trắng oai phong, ánh mắt kiên định, phía sau là rặng tre Lạc Việt. Cả 5 tiêu chí đều `dat`.
   - `k210` (Crowd - Giải phóng 65 thành trì): Toàn cảnh quân dân hân hoan mừng chiến thắng giải phóng trọn vẹn 65 thành trì. Cả 5 tiêu chí đều `dat`.
   - `k211` (Establishing - Thành Luy Lâu): Trị sở chính quyền đô hộ của giặc, tường thành đồ sộ khác biệt rõ ràng với làng quê Lạc Việt (tuân thủ nghiêm ngặt quy tắc bối cảnh KN-028). Cả 5 tiêu chí đều `dat`.
   - `k212` (Crowd - Thành lũy vỡ vụn): Cảnh công phá thành trì, quân Hán hoảng loạn vỡ trận, nghĩa binh tràn vào Luy Lâu kịch tính. Cả 5 tiêu chí đều `dat`.
   - `k213` (Portrait - Thái thú Tô Định): Cận cảnh Tô Định sợ hãi cực độ ("hồn xiêu phách lạc"), mắt mở to, cải trang lẩn trốn trước tường thành. Cả 5 tiêu chí đều `dat`.
   - `k214` (Portrait - Trưng Trắc khải hoàn): Đặc tả Trưng Trắc ánh mắt kiên định oai hùng quét sạch bóng thù, Trưng Nhị hỗ trợ phía sau. Cả 5 tiêu chí đều `dat`.
   - `k215` (Crowd - Ách đô hộ sụp đổ): Toàn thể quân dân reo hò khải hoàn mừng độc lập tự chủ trên tường thành Luy Lâu, kết thúc chương 2 hào hùng. Cả 5 tiêu chí đều `dat`.

4. **Kết quả file soát khung**:
   - Đã tạo: `out/hai-ba-trung/nhap/soat-khung/khoi-nghia.json`.
   - Thông tin agent: `"nguoiDung": "worker_hbt_m4_c2"`, `"nguoiSoat": "worker_hbt_m5_c2"` (hai agent phân nhiệm độc lập theo chuẩn M5).
   - Số lượng khung: Đúng 15 khung từ `k201` đến `k215`, đủ 5 tiêu chí bắt buộc (`chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep`) đều đạt `"dat"`.
   - Timestamp mtime: `khoi-nghia.json` (mtime ~17:03:08) mới hơn ảnh khung mới nhất `k215.png` (mtime ~16:55:20) khoảng 468 giây.

5. **Kết quả chạy cổng kiểm định máy (`scripts/kiem-video.mjs`)**:
   - Lệnh kiểm tra: `node scripts/kiem-video.mjs hai-ba-trung --buoc=soat-khung`.
   - Riêng chương `khoi-nghia` đạt hoàn toàn 0 lỗi; cổng chỉ nhắc các chương khác (`mo-dau`, `ach-do-ho`, `khang-chien`, `ket-thuc`) chưa nộp từ các worker song song khác.

---

## 2. Logic Chain

1. **Từ Observation 1 và 2**: Tất cả 15 khung hình của chương `khoi-nghia` đã được đạo diễn chương (`worker_hbt_m4_c2`) dựng và kết xuất đầy đủ ảnh đơn và ảnh ghép vào thư mục `out/hai-ba-trung/nhap/khung/`. Dấu vân tay phần hình trong `van-tay.json` trùng khớp với `plan`.
2. **Từ Observation 3**: Thẩm định bằng mắt từng ảnh khung cho thấy:
   - Phần chữ (`chu`): Không có chữ nào bị người hay vật đè, không tràn viền, phụ đề và bong bóng thơ thề Hát Môn 4 câu hiển thị chuẩn font, rõ ràng.
   - Bố cục (`bocCuc`): Khung hình bố trí hợp lý, tỷ lệ nhân vật chính phù hợp, không để khoảng trống vô lý; sự chuyển tiếp giữa các cảnh cận, trung, toàn và đại cảnh rất mượt mà.
   - Nhân vật (`nhanVat`): Nét mặt rõ ràng (Trưng Trắc và Trưng Nhị nét Driven sắc bén, Tô Định nét Fear hoảng loạn), trang phục đúng vai (giáp soái, khăn đầu, vũ phục).
   - Khớp lời (`khopLoi`): Hình ảnh bám sát 100% nội dung thuyết minh từng câu trong kịch bản lịch sử.
   - Thẩm mỹ (`dep`): Phong cách sử thi hào hùng, màu sắc tương phản tốt, phân định rõ ràng giữa các bối cảnh theo KN-028 (sông Hát, làng quê Cổ Loa, bản đồ, thành Luy Lâu).
3. **Từ Observation 4 và 5**: File `out/hai-ba-trung/nhap/soat-khung/khoi-nghia.json` có cấu trúc hợp lệ, người dựng và người soát khác nhau, mtime mới hơn ảnh khung, vượt qua kiểm định tự động của `kiem-video.mjs` đối với chương `khoi-nghia`.

---

## 3. Caveats

- Báo cáo này hoàn thành thẩm định và nghiệm thu độc lập cho 15 khung của chương `khoi-nghia` (`k201`-`k215`). Các chương khác của video `hai-ba-trung` thuộc phạm vi công việc của các worker M5 song song khác.
- Không có bất kỳ ngoại lệ hay lỗi hiển thị nào cần đạo diễn chương phải sửa lại.

---

## 4. Conclusion

- Chương `khoi-nghia` của video `hai-ba-trung` (15 khung từ `k201` đến `k215`) **ĐẠT CHUẨN 100%** theo 5 tiêu chí `SOAT_KHUNG` của dây chuyền tự động.
- File soát khung `out/hai-ba-trung/nhap/soat-khung/khoi-nghia.json` đã sẵn sàng để tích hợp vào bước soát khung tổng thể của dây chuyền M5.

---

## 5. Verification Method

Để kiểm tra lại kết quả thẩm định:
1. Chạy lệnh kiểm tra mtime và tính hợp lệ của file soát khung:
   ```bash
   node -e "const fs = require('fs'); const s = JSON.parse(fs.readFileSync('out/hai-ba-trung/nhap/soat-khung/khoi-nghia.json')); console.log('Chương:', s.chuong, 'Số khung:', s.khung.length, 'Người dựng:', s.nguoiDung, 'Người soát:', s.nguoiSoat);"
   ```
2. Chạy bước kiểm tra cổng tự động:
   ```bash
   node scripts/kiem-video.mjs hai-ba-trung --buoc=soat-khung
   ```
   Xác nhận rằng không có bất kỳ dòng cảnh báo hoặc lỗi nào liên quan đến chương `khoi-nghia`.
