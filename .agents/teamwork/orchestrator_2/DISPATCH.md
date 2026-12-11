# DISPATCH LOG

## 2026-11-04T08:42:19Z
Làm trọn một video theo dây chuyền tự động. Đọc .agents/skills/day-chuyen/SKILL.md TRƯỚC TIÊN, chia đội đúng bảng "Đội hình", làm đúng thứ tự M0 → M9 và không hỏi lại tôi. Đề tài: Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc (Năm 40–43), độ dài khoảng 7-8 phút, hoàn chỉnh để xuất bản.

Integrity mode: development

## Reference Material
- `.agents/skills/day-chuyen/SKILL.md`
- `AGENTS.md`

## Requirements

### R1. Khởi tạo dự án và kịch bản lịch sử (M0 - M1)
Khởi tạo dự án video hoàn chỉnh với slug `hai-ba-trung`, độ dài khoảng 7-8 phút (420-480 giây, chia thành các chương dài 90-200 giây theo quy chuẩn dây chuyền). Kịch bản thể hiện toàn diện tiến trình lịch sử: bối cảnh áp bức của nhà Hán, Thi Sách bị hại, lời thề Hát Môn dấy binh, giải phóng 65 thành trì, Trưng Trắc xưng vương và cuộc kháng chiến chống Mã Viện. Nghiên cứu và lập danh mục nguồn tư liệu có đối chiếu câu trích thực tế vào `KE-HOACH.md`, viết `kichban.json` có ít nhất 3 khoảnh khắc đắt giá và kiểm chứng từng câu vào `kiem-chung.json`.

### R2. Tạo giọng đọc thuyết minh và hoàn thiện bộ kit (M2 - M3)
Tạo giọng thuyết minh tiếng Việt tự động cho từng câu trong kịch bản bằng giọng nam truyền cảm, trang trọng, hào hùng (như "Thiện Minh") và căn phụ đề đạt chuẩn thời lượng và CER. Đạo diễn tổng xác định danh sách nhân vật, địa điểm và các món kit còn thiếu trong `phan-canh.json`; kỹ sư kit bổ sung các thành phần mới dùng chung vào `src/kit/` đảm bảo tính tái sử dụng và vượt qua kiểm tra `npm run kiem-kit`.

### R3. Đạo diễn phân cảnh và soát khung hình (M4 - M5)
Xây dựng phân cảnh chi tiết cho từng chương vào `khung/<chương>.json` bảo đảm tỷ lệ khung hình cận/đặc tả ≥ 25%, đa dạng mẫu khung (≥ 3 mẫu cho chương ≥ 6 khung), nhịp chuyển động liên tục và 100% chữ trên hình có trong lời hoặc thoại. Thực hiện quy trình soát khung độc lập từng chương vào `soat-khung/<chương>.json` và sửa toàn bộ lỗi hiển thị.

### R4. Thiết kế âm thanh, xuất bản YouTube, render và nghiệm thu (M6 - M9)
Thiết kế âm thanh và nhạc nền phù hợp không khí sử thi hào hùng, bảo đảm giọng thuyết minh nổi hơn nền ≥ 10 dB. Tạo thumbnail và thông tin xuất bản YouTube. Thực hiện render và hoàn thành đánh giá soát cuối, đảm bảo toàn bộ quy trình vượt qua kiểm tra tự động của dây chuyền.

## Acceptance Criteria

### Cổng kiểm định tự động máy đo (Automated Gates)
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=kich-ban` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=giong` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` và `npm run kiem-video -- hai-ba-trung --buoc=kit` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=phan-canh` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=soat-khung` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=dang` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=render` in kết quả đạt
- [ ] `npm run kiem-video -- hai-ba-trung --buoc=soat-cuoi` in kết quả đạt
- [ ] Lệnh kiểm tra tổng thể `npm run kiem-video -- hai-ba-trung` in thông báo "✔ ĐẠT ĐỦ 10 BƯỚC"

### Sản phẩm bàn giao
- [ ] File video hoàn chỉnh tại `out/hai-ba-trung/hai-ba-trung.mp4` có thời lượng 7-8 phút (khoảng 420-480 giây, sai số trong khoảng ±15%)
- [ ] Bộ file xuất bản đầy đủ gồm `out/hai-ba-trung/hai-ba-trung-youtube.txt` và `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg`
- [ ] Báo cáo nghiệm thu hoàn thành dây chuyền tại `out/hai-ba-trung/hai-ba-trung-bao-cao.md`
