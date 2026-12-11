# Task Assignment: M4 — Đạo diễn chương (khoi-nghia)

## Role: Đạo diễn chương (khoi-nghia)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c2\`
- Assigned Chapter: `khoi-nghia`
  - Các cảnh: `c4-loi-the-hat-mon`, `c5-nghia-quan-quet-sach-65-thanh`, `c6-to-dinh-thao-chay-ve-bac`
  - File cần tạo: `src/videos/hai-ba-trung/khung/khoi-nghia.json`

## Nhiệm vụ chi tiết:
1. Đọc kịch bản `src/videos/hai-ba-trung/kichban.json` (các cảnh `c4-loi-the-hat-mon`, `c5-nghia-quan-quet-sach-65-thanh`, `c6-to-dinh-thao-chay-ve-bac`), lưu ý mốc thời gian `from`/`to` của từng cue và độ dài cảnh (`durationInFrames / fps`).
2. Tham khảo `src/videos/hai-ba-trung/phan-canh.json` để lấy đúng id nhân vật (`trungTrac`, `trungNhi`, `toDinh`, `danChung`, `quanLinhHan`, `nghiaQuan`) và địa điểm (`songHatMon`, `phuToDinh`, `langQueLacViet`, `khongGianToi`).
3. Soạn thảo `src/videos/hai-ba-trung/khung/khoi-nghia.json`:
   - Các khung có id: `k201`, `k202`, `k203`, v.v.
   - Mỗi cảnh bắt đầu từ `tu: 0`, khung sau nối tiếp khung trước, khung cuối kết thúc đúng thời lượng cảnh (`durationInFrames / fps`). Không hở, không chồng thời gian.
   - Khoảnh khắc đắt giá 2 tại `c4-loi-the-hat-mon` câu 2: `"Hội thề Hát Môn và đoàn voi trận xuất kích"`: BẮT BUỘC khung phủ câu này phải có `co: "can"` hoặc `co: "dacTa"` (hoặc `Artifact` / `tu-dung`, ví dụ đặc tả đại kỳ `co-khoi-nghia` hoặc Portrait cận mặt Trưng Trắc dũng mãnh).
   - Thoại bong bóng: Cảnh `c4-loi-the-hat-mon` có `bubbles` lời thề Hát Môn trong `kichban.json`:
     `"Một xin rửa sạch nước thù, hai xin đem lại nghiệp xưa họ Hùng..."`
     Thêm trường `"thoai": [{ "tu": 0.5, "den": 8.0, "text": "...", "ai": "trungTrac", "kieu": "shout", "ben": "trai" }]` vào khung tương ứng, sao chép CHÍNH XÁC 100% `text` từ `bubbles` của cảnh.
   - Đa dạng mẫu khung (`Portrait`, `Crowd`, `Artifact`, `MapShot`, `Establishing`).
   - Tỷ lệ khung cận/đặc tả toàn chương >= 25%.
   - Nhịp dựng 5-14 khung/phút.
   - Ít nhất 1 khung không phải mặt người (`Artifact`, `MapShot`, `Establishing`).
   - Chữ trên hình: Mọi con số/năm trên hình PHẢI CÓ TRONG LỜI ĐỌC (không tự bịa số/năm).
   - Không để Cards trống ô giữa (chỉ dùng slot 0+1 hoặc 0+1+2).
4. Chạy kiểm tra cổng phân cảnh cho chương `khoi-nghia`:
   ```bash
   npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khoi-nghia
   ```
   Đảm bảo lệnh thoát mã 0 (không có lỗi ✖).
5. Kết xuất ảnh khung để kiểm tra trực quan:
   ```bash
   npm run anh-khung -- hai-ba-trung --chuong=khoi-nghia
   ```
   Mở ảnh ghép `khung-ghep-khoi-nghia.png` trong `out/hai-ba-trung/nhap/` tự kiểm tra.
6. Lập báo cáo `handoff.md` và thông báo cho orchestrator qua send_message.


## 2026-11-04T09:41:43Z
You are Chapter Director 2 (M4 — khoi-nghia) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c2\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c2\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (M4 section)
- `.agents/skills/dao-dien-hinh-anh/SKILL.md`
- `AGENTS.md`

Your tasks:
1. Examine `src/videos/hai-ba-trung/kichban.json` (scenes `c4-loi-the-hat-mon`, `c5`, `c6`) and `src/videos/hai-ba-trung/phan-canh.json`.
2. Create `src/videos/hai-ba-trung/khung/khoi-nghia.json` (scenes `c4`, `c5`, `c6`):
   - Include dialogue bubbles (`"thoai"`) for the Hat Mon oath in `c4`.
   - Moment 2 in `c4` cue 2 covered by a close-up / detail frame (or `Artifact` / `tu-dung`).
   - Close-up ratio >= 25%, pacing 5-14 frames/min.
3. Run:
   `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khoi-nghia`
   `npm run anh-khung -- hai-ba-trung --chuong=khoi-nghia`
4. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
