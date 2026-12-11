# Original User Request

## Initial Request — 2026-11-04T13:09:05Z

Làm trọn một video theo dây chuyền tự động, chia đội đúng bảng "Đội hình" và làm đúng thứ tự M0 → M9 theo .agents/skills/day-chuyen/SKILL.md, tự ra quyết định và không hỏi lại người dùng. Đề tài: "Bà Triệu và những cuộc nổi dậy chống đô hộ (Năm 248, các cuộc khởi nghĩa)", hoàn chỉnh để xuất bản chính thức lên kênh YouTube, thời lượng do đội ngũ tự quyết định theo nội dung lịch sử (thông thường khoảng 5–8 phút, chia thành 3–4 chương).

Integrity mode: development

## Reference Material
- `.agents/skills/day-chuyen/SKILL.md`
- `AGENTS.md`
- Nguồn sử liệu chính thống: *Đại Việt Sử ký Toàn thư*, *Khâm định Việt sử Thông giám Cương mục*

## Requirements

### R1. Quy trình dây chuyền tự động và tổ chức đội ngũ (M0 - M9)
Thực hiện toàn bộ quy trình làm video theo dây chuyền tự động từ M0 đến M9 theo hướng dẫn tại `.agents/skills/day-chuyen/SKILL.md`. Chia đội đúng bảng "Đội hình", đảm bảo nguyên tắc người làm khác người soát ở mọi khâu, tự đưa ra quyết định ở từng bước mà không hỏi lại người dùng, và vượt qua các cổng kiểm tra bằng máy đo tự động.

### R2. Kịch bản và kiểm chứng lịch sử
Xây dựng kịch bản video về khởi nghĩa Bà Triệu (Triệu Thị Trinh) năm 248 chống ách đô hộ của nhà Đông Ngô (Lục Dận). Kịch bản gồm phần mở đầu (Intro hook), các chương nội dung chính với ít nhất 3 khoảnh khắc đắt giá (lời thề khởi nghĩa, trận đánh cưỡi voi xuất trận, cuộc đụng độ quyết định...), và phần kết thúc (Outro đúc kết và kêu gọi đăng ký kênh). Mọi câu chứa dữ kiện lịch sử phải được nghiên cứu, trích dẫn nguồn cụ thể vào `KE-HOACH.md` và kiểm chứng từng câu vào `kiem-chung.json`.

### R3. Xây dựng bổ sung bộ kit dùng chung (Cảnh quan, nhân vật, chiến trận)
Xây dựng và bổ sung vào `src/kit/` đầy đủ các thành phần còn thiếu theo yêu cầu đề tài, đảm bảo tính tái sử dụng và không làm hỏng các video cũ (`npm run kiem-kit` phải đạt):
- Cảnh quan và bối cảnh: căn cứ vùng núi Cửu Chân (Nưa, Bồ Điền), rừng núi hiểm trở, doanh trại nghĩa quân, chiến trường đối đầu.
- Nhân vật: hình tượng Bà Triệu (mặc giáp/áo vàng, đi guốc ngà, cưỡi voi trắng một ngà hoặc chỉ huy voi chiến), Triệu Quốc Đạt, tướng Lục Dận, nghĩa quân người Việt cổ và quân lính Đông Ngô.
- Đạo cụ và chiến trận: vũ khí cổ (giáo, mác, kiếm, cung nỏ), voi chiến trang bị bành voi/giáp, cờ trận, chiến thuyền hoặc công cụ vây thành.

### R4. Thuyết minh, âm thanh, xuất bản YouTube và dọn dẹp
Tạo giọng thuyết minh tiếng Việt tự động cho từng câu đạt chuẩn CER và căn phụ đề đồng bộ. Thiết kế âm thanh sống động (trống trận, tiếng voi rống, gươm giáo, sấm sét, nhạc nền hào hùng) đảm bảo giọng đọc nổi hơn nền ≥ 10 dB. Tạo ảnh đại diện thumbnail bắt mắt và thông tin đăng YouTube (`youtube.txt`). Sau khi render video hoàn chỉnh, dọn dẹp sạch các file nháp và file tạm không cần thiết.

## Acceptance Criteria

### Cổng kiểm định tự động máy đo (Automated Gates)
- [ ] `npm run kiem-video -- <slug> --buoc=kich-ban` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=giong` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=nhan-dien` và `npm run kiem-video -- <slug> --buoc=kit` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=phan-canh` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=soat-khung` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=am-thanh` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=dang` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=render` in kết quả đạt
- [ ] `npm run kiem-video -- <slug> --buoc=soat-cuoi` in kết quả đạt
- [ ] Lệnh kiểm tra tổng thể `npm run kiem-video -- <slug>` in thông báo "✔ ĐẠT ĐỦ 10 BƯỚC"
- [ ] `npm run kiem-kit` kiểm tra không làm vỡ bất kỳ video cũ nào trong kho

### Sản phẩm bàn giao
- [ ] File video hoàn chỉnh tại `out/<slug>/<slug>.mp4` với thời lượng khớp mục tiêu (sai số ±15%)
- [ ] Bộ file xuất bản đầy đủ gồm `out/<slug>/<slug>-youtube.txt` và `out/<slug>/<slug>-thumbnail.jpg`
- [ ] Báo cáo nghiệm thu hoàn thành dây chuyền tại `out/<slug>/<slug>-bao-cao.md`
- [ ] Các file nháp và tạm thời được dọn dẹp theo yêu cầu (`npm run don-dep --xoa`)
