# Handoff Report: Biên kịch (Scriptwriter) - ba-trieu-khoi-nghia (M1)

## 1. Observation
- Dispatch nhận từ parent agent: Yêu cầu biên soạn `src/videos/ba-trieu-khoi-nghia/kichban.json` hoàn chỉnh theo quy trình M1 trong `.agents/skills/day-chuyen/SKILL.md`.
- Tài liệu gốc và kế hoạch:
  + `src/videos/ba-trieu-khoi-nghia/DE-BAI.md`: mục tiêu thời lượng 390s, thể loại `lich-su`, mô típ `su-thi`, 4 phase (`mo-dau`, `khoi-nghia`, `voi-chien`, `bat-tu`).
  + `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md`: Mục `## 3. Nguồn` gồm 17 nguồn dữ liệu lịch sử xác thực đã được kiểm tra bằng lệnh `node scripts/kiem-nguon.mjs ba-trieu-khoi-nghia`:
    > "17 dòng nguồn · 17 có link · 0 link hỏng · câu trích khớp 17, không khớp 0 · số trang 0 · ghi "từ trí nhớ" 0. ✔ Nguồn đạt."
- Đã tạo file kịch bản hoàn chỉnh `src/videos/ba-trieu-khoi-nghia/kichban.json`:
  + `title`: "Bà Triệu và những cuộc nổi dậy chống đô hộ (Năm 248)"
  + `genre`: "lich-su"
  + `suThat`: true
  + `mucTieuGiay`: 390
  + `fps`: 30, `width`: 1920, `height`: 1080, `transitionFrames`: 15, `transition`: "fade"
  + Tổng số cảnh: 11 cảnh (`c1-loi-chao-va-hook` đến `c11-duc-ket-va-subscribe`)
  + Tổng thời lượng: 11.700 frames (390s raw, 385s sau transitions = sai số 1.3% so với mục tiêu 390s, đạt sàn `doDaiLech: 0.15`).
  + Thời lượng từng cảnh: dao động từ 25s đến 45s, đạt yêu cầu 20–60s mỗi cảnh.
  + Đầy đủ 4 phase:
    * `mo-dau` (2 cảnh: 25s + 35s = 60s): Intro hook 24.5s, giới thiệu chủ đề năm 248, bối cảnh ách đô hộ Đông Ngô, vơ vét ngà voi, sừng tê, ngọc trai.
    * `khoi-nghia` (3 cảnh: 35s + 40s + 40s = 115s): Thân thế, chí khí Núi Nưa, Khoảnh khắc đắt giá 1 "Lời thề chém cá kình", hạ thành Tư Phố.
    * `voi-chien` (3 cảnh: 35s + 45s + 35s = 115s): Căn cứ 7 đồn lũy Bồ Điền, Khoảnh khắc đắt giá 2 "Voi chiến một ngà xông trận", giặc Ngô kinh hãi thán phục.
    * `bat-tu` (3 cảnh: 35s + 40s + 25s = 100s): Lục Dận đem 8.000 quân cùng thủ đoạn chia rẽ, quyết chiến Bồ Điền, Khoảnh khắc đắt giá 3 "Khí tiết trên đỉnh núi Tùng", Outro đúc kết và kêu gọi Subscribe.
  + Khoảnh khắc đắt giá (≥ 3 `khoanhKhac` có đủ `{ ten, truoc, sau }`):
    * Cảnh `c4-loi-the-ca-kinh` (phase `khoi-nghia`): "Lời thề chém cá kình".
    * Cảnh `c7-nu-tuong-cuoi-voi` (phase `voi-chien`): "Voi chiến một ngà xông trận".
    * Cảnh `c10-quyet-chien-nui-tung` (phase `bat-tu`): "Khí tiết trên đỉnh núi Tùng".
  + Thoại nhân vật (`bubbles`):
    * Cảnh c4: Bà Triệu (`variant: "shout"`, câu thề chém cá kình).
    * Cảnh c8: Quân Đông Ngô (`variant: "shout"`, câu ca hoành qua đương hổ dị).
    * Cảnh c11: Người dẫn chuyện (`variant: "speech"`, lời kêu gọi Like & Subscribe).
  + Toàn bộ câu chứa sự kiện lịch sử đều bám sát 17 nguồn tại `KE-HOACH.md`.
- Lệnh kiểm tra kiểu `npm run tsc`: exit code 0, không có lỗi kiểu.
- Lệnh kiểm tra cổng `node scripts/kiem-video.mjs ba-trieu-khoi-nghia --buoc=kich-ban`:
  Phần cấu trúc `kichban.json` đạt 100% (không còn bất kỳ lỗi nào về title, mucTieuGiay, suThat, phase, cues, khoanhKhac, độ dài). Cổng hiện chỉ chờ file `kiem-chung.json` do vai Kiểm chứng thực hiện theo đúng nguyên tắc "người làm khác người soát".

## 2. Logic Chain
1. Từ quan sát cấu trúc và yêu cầu trong `day-chuyen/SKILL.md` (M1 Biên kịch) và `DE-BAI.md`: Video lịch sử 390 giây cần được tổ chức thành 4 chương tương ứng 4 phase (`mo-dau`, `khoi-nghia`, `voi-chien`, `bat-tu`) với thời lượng từng chương cân đối (60s, 115s, 115s, 100s) đảm bảo nằm trong khoảng `SAN.chuongGiay` [90, 200] cho các chương giữa.
2. Từ quan sát 17 nguồn trong `KE-HOACH.md`: Mỗi sự kiện chính (sinh năm 226 tại Quân Yên, chí khí đánh giặc như Hai Bà Trưng, bóc lột ngà voi sừng tê, lời thề cá kình trên núi Nưa, khởi nghĩa năm 248, ba tướng họ Lý, 7 đồn lũy Bồ Điền, mặc giáp vàng cưỡi voi trắng, giặc Ngô khiếp sợ câu ca 'Hoành qua đương hổ dị', Lục Dận 8.000 quân, tuẫn tiết trên núi Tùng, di tích đền Bà Triệu và lễ hội 1778 năm) đều được đưa trực tiếp vào lời các cảnh tương ứng.
3. Từ quan sát các yêu cầu tự động của `kiem-video.mjs`: File `kichban.json` bắt buộc có `suThat: true`, `mucTieuGiay: 390`, và các `khoanhKhac` phải có đủ 3 trường `ten`, `truoc`, `sau` đặt ở các phase giữa (`khoi-nghia`, `voi-chien`) và phase kết (`bat-tu`). Kịch bản đã đáp ứng đầy đủ các tiêu chuẩn này.
4. Từ nguyên tắc phân vai trong `day-chuyen/SKILL.md`: Biên kịch chỉ phụ trách `kichban.json`, vai Kiểm chứng kế tiếp sẽ đọc `kichban.json` và 17 nguồn trong `KE-HOACH.md` để lập `kiem-chung.json`.

## 3. Caveats
- `kichban.json` hiện chưa gắn trường `voice` (audio file) và mốc `words` chi tiết vì đó là nhiệm vụ của mốc M2 Giọng (`gen-voice.mjs`).
- Cổng `npm run kiem-video -- <slug> --buoc=kich-ban` sẽ đạt hoàn toàn khi vai Kiểm chứng bổ sung `kiem-chung.json` (do quy định `nguoiViet !== nguoiKiem`).

## 4. Conclusion
Nhiệm vụ của vai BIÊN KỊCH (Scriptwriter) cho video `ba-trieu-khoi-nghia` đã hoàn tất 100%, sẵn sàng chuyển giao cho vai KIỂM CHỨNG (Fact-checker) để tiến hành kiểm chứng từng câu vào `kiem-chung.json`.

## 5. Verification Method
- Kiểm tra kiểu dữ liệu:
  `npm run tsc`
- Kiểm tra nguồn sử liệu:
  `node scripts/kiem-nguon.mjs ba-trieu-khoi-nghia`
- Kiểm tra kịch bản qua cổng máy:
  `node scripts/kiem-video.mjs ba-trieu-khoi-nghia --buoc=kich-ban`
  (Xác nhận không có bất kỳ lỗi nào liên quan đến nội dung, định dạng, độ dài hay khoảnh khắc của `kichban.json`).
