# Task Assignment: M0 & M1 (Nghiên cứu & Biên kịch cho video Hai Bà Trưng)

## Role: Nghiên cứu & Biên kịch (M0 & M1)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_bien_kich\`
- Target Video: `hai-ba-trung`
- Topic: Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc (Năm 40–43)
- Target duration: 450s (7.5 phút, dải 420-480s)
- Thể loại: `lich-su`, Mô típ: sử thi hào hùng
- Giọng: Thiện Minh (nam truyền cảm, trang trọng)

## Nhiệm vụ chi tiết:
1. **M0 Khởi tạo**:
   - Chạy lệnh khởi tạo: `npm run new -- hai-ba-trung lich-su "Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc" --day-chuyen --phut=7.5`
   - Tạo file `src/videos/hai-ba-trung/DE-BAI.md`:
     - Nguyên văn đề bài: "Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc (Năm 40–43), độ dài khoảng 7-8 phút, hoàn chỉnh để xuất bản."
     - Các quyết định tự chọn: thể loại (`lich-su`), mô típ (sử thi hào hùng), giọng (`Thiện Minh`), sự thật (`suThat: true`), số chương: 3 chương nội dung chính + Mở đầu (`mo-dau`) + Kết thúc (`ket-thuc`).

2. **M1 Nghiên cứu**:
   - Tìm kiếm các tư liệu lịch sử uy tín có thể truy cập được qua web (Wikipedia tiếng Việt về Hai Bà Trưng, Khởi nghĩa Hai Bà Trưng, Trưng Trắc, Thi Sách, Tô Định, Mã Viện, v.v.).
   - Tạo `src/videos/hai-ba-trung/KE-HOACH.md`.
   - Trong `KE-HOACH.md`, tạo mục `## Nguồn`. Mỗi dòng phải theo đúng định dạng:
     `- <Dữ kiện> — <URL> — "<câu trích nguyên văn trên trang>"`
     LƯU Ý CỰC KỲ QUAN TRỌNG: Script `kiem-nguon.mjs` sẽ fetch URL trực tiếp từ internet và kiểm tra chuỗi trích dẫn trong ngoặc kép (ít nhất 15 ký tự). Chuỗi trích dẫn PHẢI CHÍNH XÁC 100% từng chữ và dấu cách như trên trang web thật, không được chế hay tóm tắt. Không có dòng "từ trí nhớ".
   - Chạy `npm run kiem-nguon -- hai-ba-trung` để đảm bảo nguồn đạt 100% trước khi chuyển sang bước tiếp.

3. **M1 Biên kịch**:
   - Soạn thảo `src/videos/hai-ba-trung/kichban.json` và dàn ý chi tiết trong `KE-HOACH.md`:
     - `"title"`: `"Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc"`
     - `"suThat"`: `true`
     - `"mucTieuGiay"`: `450`
     - Cấu trúc 5 chương (`phase`):
       * `mo-dau` (15-25s): Lời chào, giới thiệu chủ đề, câu hỏi gợi mở / hook hào hùng thu hút người xem.
       * `ach-do-ho` (90-140s): Bối cảnh áp bức của nhà Đông Hán, thái thú Tô Định tham lam tàn bạo, mâu thuẫn sắc tộc gay gắt, Thi Sách bị sát hại -> Khoảnh khắc đắt giá 1.
       * `khoi-nghia` (110-150s): Lời thề Hát Môn vang dậy sông Hồng, Hai Bà Trưng cưỡi voi dấy binh, nghĩa quân quét sạch 65 thành trì, Tô Định cắt tóc cạo râu tháo chạy về nước -> Khoảnh khắc đắt giá 2.
       * `khang-chien` (110-150s): Trưng Trắc lên ngôi vua (Trưng Nữ Vương), đóng đô Mê Linh, nhà Hán kinh hoàng sai Phục Ba tướng quân Mã Viện tiến đánh, trận kịch chiến Lãng Bạc - Cấm Khê, sự hy sinh oanh liệt giữ trọn khí tiết -> Khoảnh khắc đắt giá 3.
       * `ket-thuc` (15-25s): Đúc kết ý nghĩa lịch sử vĩ đại của cuộc khởi nghĩa đầu tiên trong lịch sử chống phương Bắc, tri ân Hai Bà, lời cảm ơn và kêu gọi người xem like, chia sẻ, đăng ký kênh (Subscribe).
     - Quy chuẩn cues và khoảnh khắc:
       * Mỗi cảnh dài 20-50s, chứa các cues câu rõ ràng, mạch lạc, hào hùng.
       * Tổng số từ và câu ước tính cho thời lượng ~450 giây đọc tốc độ vừa phải (~35-45 câu).
       * Mỗi chương nội dung chính phải có ít nhất 1 `khoanhKhac` trên câu tả nó: `{ "ten": "...", "truoc": "...", "sau": "..." }`.
       * Có thoại nhân vật trong `bubbles` nếu phù hợp (ví dụ lời thề Hát Môn: "Một xin rửa sạch nước thù..."). Mọi chữ dự kiến xuất hiện trên hình phải có trong lời hoặc thoại.

4. Sau khi hoàn thành:
   - Chạy `npm run kiem-nguon -- hai-ba-trung` xác nhận in "✔ Nguồn đạt."
   - Báo cáo kết quả chi tiết kèm danh sách các cảnh, câu, nguồn và khoảnh khắc đắt giá vào `handoff.md`.


## 2026-11-04T08:45:10Z
From: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
Priority: MESSAGE_PRIORITY_HIGH
Content:
You are the Scriptwriter and Historical Researcher for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_bien_kich\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your detailed task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_bien_kich\DISPATCH.md`

Also read relevant guidelines:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M0 and M1 sections)
- `.agents/skills/the-loai/SKILL.md` (lich-su)
- `.agents/skills/mo-tip/SKILL.md` (su-thi)
- `.agents/skills/y-tuong-thanh-video/SKILL.md`
- `AGENTS.md`

Your tasks:
1. Initialize the project with `npm run new -- hai-ba-trung lich-su "Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc" --day-chuyen --phut=7.5` and create `src/videos/hai-ba-trung/DE-BAI.md`.
2. Research authentic historical facts online, write `src/videos/hai-ba-trung/KE-HOACH.md` with `## Nguồn` containing verified URLs and exact quotes (>= 15 chars). Run `npm run kiem-nguon -- hai-ba-trung` to make sure it passes with "✔ Nguồn đạt."
3. Write `src/videos/hai-ba-trung/kichban.json` with target 450s, 5 chapters (mo-dau, ach-do-ho, khoi-nghia, khang-chien, ket-thuc), >= 3 moments (khoanhKhac), bubbles, cues.
4. When done, write `handoff.md` in your working directory and notify the orchestrator via send_message.
