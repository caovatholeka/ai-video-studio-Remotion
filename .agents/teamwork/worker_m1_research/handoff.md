# BÁO CÁO NGHIỆM THU: M1 - NGHIÊN CỨU SỬ LIỆU (RESEARCH)

## 1. Observation (Quan sát)
- Yêu cầu nhiệm vụ tại `DISPATCH.md` và `.agents/skills/day-chuyen/SKILL.md` (mục M1) quy định:
  - Nghiên cứu nguồn sử liệu chính thống về cuộc khởi nghĩa Bà Triệu năm 248 chống quân Đông Ngô.
  - Ghi vào `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` mục `## Nguồn` với ít nhất 12–15 dữ kiện.
  - Mỗi dòng có định dạng: `- <dữ kiện> — <URL> — "<câu trích nguyên văn trên trang>"`.
  - Không bịa URL, không ghi "từ trí nhớ", không ghi số trang sách.
  - Cổng máy đo: Lệnh `npm run kiem-nguon -- ba-trieu-khoi-nghia` phải đạt và in `✔ Nguồn đạt.`.
- Kết quả thực hiện và kiểm tra:
  - File tạo lập: `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` gồm tổng quan, tóm tắt, hook, dàn ý 4 chương (`mo-dau`, `khoi-nghia`, `voi-chien`, `bat-tu`), 3 khoảnh khắc đắt giá và mục `## 3. Nguồn`.
  - Số lượng nguồn thu thập: 17 dòng nguồn chuẩn xác từ các cơ quan uy tín: Bảo tàng Lịch sử Quốc gia (`baotanglichsu.vn`), Cổng thông tin điện tử UBND xã Định Tân - quê hương Bà Triệu (`dinhtan.thanhhoa.gov.vn`), Chuyên trang Văn hóa & Đời sống - Báo Thanh Hóa (`vhds.baothanhhoa.vn`), Báo điện tử Đảng Cộng sản Việt Nam (`dangcongsan.vn`), và Wikipedia tiếng Việt dẫn nguồn Đại Việt sử ký toàn thư (`vi.wikipedia.org`).
  - Lệnh kiểm tra nguồn:
    ```bash
    npm run kiem-nguon -- ba-trieu-khoi-nghia
    ```
    Kết quả verbatim từ lệnh:
    ```
    > video-studio@1.0.0 kiem-nguon
    > node scripts/kiem-nguon.mjs ba-trieu-khoi-nghia

    17 dòng nguồn · 17 có link · 0 link hỏng · câu trích khớp 17, không khớp 0 · số trang 0 · ghi "từ trí nhớ" 0
    ✔ Nguồn đạt.
    ```
  - Lệnh kiểm tra kiểu TypeScript:
    ```bash
    npm run tsc
    ```
    Kết quả: Mã thoát 0, không có lỗi biên dịch.

## 2. Logic Chain (Chuỗi lập luận)
1. Căn cứ yêu cầu đề bài tại `DE-BAI.md` và `ORIGINAL_REQUEST.md`, video nói về thế giới thật (`suThat: true`), mô típ sử thi (`su-thi`), thời lượng mục tiêu 390 giây (6.5 phút), gồm 4 chương và 3 khoảnh khắc đắt giá (lời thề cá kình, Nữ tướng cưỡi voi xung trận, khí tiết tuẫn tiết trên núi Tùng).
2. Để kịch bản và khâu kiểm chứng (`kiem-chung.json`) ở các bước sau có đầy đủ căn cứ sử liệu chính xác cho từng câu nói, mọi mốc lịch sử từ thân thế, bối cảnh áp bức bóc lột của nhà Ngô, địa danh căn cứ (Núi Nưa, Bồ Điền), danh xưng (Nhụy Kiều tướng quân, Lệ Hải Bà Vương), diễn biến chiến sự (hạ thành Tư Phố, 7 đồn lũy núi Chung Chinh), lực lượng đàn áp của Lục Dận (8.000 quân, thủ đoạn chia rẽ mua chuộc), sự hy sinh trên núi Tùng đến việc công nhận Di tích quốc gia đặc biệt và lễ hội đền Bà Triệu đều cần có nguồn sử liệu sống kiểm chứng được.
3. Nghiên cứu thực địa qua web search và fetch trực tiếp các trang thông tin chính thống của nhà nước và bảo tàng lịch sử giúp xác thực các câu trích nguyên văn, không phụ thuộc vào trí nhớ cá nhân hay sách giấy không thể kiểm tra tự động.
4. Khi chạy `scripts/kiem-nguon.mjs`, hệ thống kiểm tra HTTP status 200 cho toàn bộ 17 URLs, trích xuất text HTML, chuẩn hóa chuỗi và kiểm tra sự tồn tại của từng đoạn trích trong ngoặc kép `"..."`. Kết quả xác nhận 17/17 câu trích đều tồn tại nguyên văn trên các trang nguồn, không có link hỏng, không có số trang và không có dòng "từ trí nhớ".

## 3. Caveats (Lưu ý & Giới hạn)
- Về tên gọi: Các bộ sử cổ thường gọi là "Triệu Ẩu" hoặc "Triệu nữ". Tên gọi "Triệu Thị Trinh" là danh xưng được nhân dân tôn kính lưu truyền trong dân gian và các tài liệu lịch sử cận hiện đại. Cả hai danh xưng đã được phản ánh đầy đủ trong mục nguồn.
- Về ngày mất / tuẫn tiết: Các tài liệu ghi nhận ngày 21 hoặc 22 tháng 2 âm lịch năm Mậu Thìn (248), nay là ngày tổ chức lễ hội đền Bà Triệu hàng năm tại Thanh Hóa.
- Ngoài các điểm trên, không có bất kỳ giả định không có căn cứ nào. Tất cả dữ kiện đều được bảo đảm bằng nguồn số liệu thật và lệnh kiểm tra bằng máy.

## 4. Conclusion (Kết luận)
- Giai đoạn M1 Nghiên cứu sử liệu cho video `ba-trieu-khoi-nghia` đã HOÀN THÀNH XUẤT SẮC, vượt chỉ tiêu số lượng (17/15 nguồn), 100% link sống và 100% câu trích thật.
- File `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` đã sẵn sàng cung cấp cơ sở sử liệu toàn diện cho vai Biên kịch (Scriptwriter) viết `kichban.json` và vai Kiểm chứng (Fact-checker) kiểm chứng từng câu vào `kiem-chung.json`.

## 5. Verification Method (Phương pháp kiểm chứng độc lập)
Để kiểm chứng độc lập, chạy các lệnh sau tại thư mục gốc của dự án:
```powershell
npm run kiem-nguon -- ba-trieu-khoi-nghia
npm run tsc
```
Điều kiện đạt:
- `npm run kiem-nguon -- ba-trieu-khoi-nghia` in dòng:
  `17 dòng nguồn · 17 có link · 0 link hỏng · câu trích khớp 17, không khớp 0 · số trang 0 · ghi "từ trí nhớ" 0`
  `✔ Nguồn đạt.`
- `npm run tsc` kết thúc với mã thoát 0.
