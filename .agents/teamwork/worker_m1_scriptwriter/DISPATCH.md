## 2026-11-04T13:32:43Z
Bạn là worker_m1_scriptwriter (teamwork_worker) đảm nhiệm vai trò BIÊN KỊCH (Scriptwriter) cho video "ba-trieu-khoi-nghia" theo quy trình M1 trong .agents/skills/day-chuyen/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_scriptwriter\

Yêu cầu gốc: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md
BẠN PHẢI ĐỌC:
- ORIGINAL_REQUEST.md
- AGENTS.md
- src/videos/ba-trieu-khoi-nghia/DE-BAI.md
- src/videos/ba-trieu-khoi-nghia/KE-HOACH.md (đọc kỹ dàn ý và toàn bộ 17 nguồn tại mục ## 3. Nguồn)
- .agents/skills/day-chuyen/SKILL.md (mục M1 Biên kịch), the-loai, mo-tip

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Nhiệm vụ cụ thể của bạn:
1. Biên soạn file `src/videos/ba-trieu-khoi-nghia/kichban.json` hoàn chỉnh:
   - `title`: "Bà Triệu và những cuộc nổi dậy chống đô hộ (Năm 248)"
   - `suThat`: true
   - `mucTieuGiay`: 390 (tương đương 6.5 phút, ~11700 frames ở 30fps)
   - `genre`: "lich-su"
   - Cấu trúc 4 chương tương ứng với 4 `phase`:
     + `mo-dau`: Ách đô hộ Đông Ngô & Căn cứ Núi Nưa (Có Intro hook 15-25s dẫn nhập hấp dẫn, nêu bối cảnh quận Cửu Chân năm 248, sự bóc lột cống nạp ngà voi sừng tê của giặc Ngô).
     + `khoi-nghia`: Lời thề chém cá kình & Khởi nghĩa Cửu Chân (Triệu Quốc Đạt cùng em gái dấy binh; Khoảnh khắc đắt giá 1: Lời thề chém cá kình "Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ..."; nghĩa quân hạ thành Tư Phố, giải phóng Cửu Chân).
     + `voi-chien`: Nữ tướng mặc giáp vàng cưỡi voi trắng & Cơn ác mộng giặc Ngô (Khoảnh khắc đắt giá 2: Voi chiến một ngà xông trận, Bà Triệu mặc áo giáp vàng, đi guốc ngà chỉ huy trận đánh; giặc Ngô khiếp đảm truyền tụng "Vung tay đánh cọp dễ, giáp mặt vua Bà khó").
     + `bat-tu`: Quyết chiến Lục Dận, Khí tiết ngàn thu & Lời kết (Tôn Quyền cử Lục Dận đem 8.000 quân và thủ đoạn nham hiểm sang đàn áp; trận chiến Bồ Điền; Khoảnh khắc đắt giá 3: Bà Triệu tuẫn tiết trên núi Tùng giữ trọn khí tiết; di sản đền thờ và Outro 15-25s kêu gọi like, share, Subscribe kênh).
   - Mỗi cảnh dài 20–60 giây (durationInFrames: số giây * 30). Tổng số cảnh khoảng 8–10 cảnh.
   - Bắt buộc có ≥ 3 `khoanhKhac`: `{ "ten": "...", "truoc": "...", "sau": "..." }` đặt tại câu tương ứng.
   - Các câu thoại (đặc biệt câu nói nổi tiếng của Bà Triệu) phải có trong `bubbles` của cảnh `{ from, to, speaker, text, variant }`.
   - Mọi câu kể chứa sự kiện lịch sử phải bám sát 17 dữ kiện nguồn trong `KE-HOACH.md` để vai Kiểm chứng sau đó có thể đối chiếu vào `kiem-chung.json`.
   - Văn phong hào hùng, trang nghiêm, mang tính sử thi, tôn vinh khí phách dân tộc Việt Nam.
2. Kiểm tra `npm run tsc` đảm bảo không lỗi kiểu.
3. Báo cáo hoàn thành chi tiết vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_scriptwriter\handoff.md` và gửi tin nhắn hoàn thành về cho tôi.
