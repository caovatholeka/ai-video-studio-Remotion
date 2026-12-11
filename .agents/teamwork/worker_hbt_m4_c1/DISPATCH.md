# Task Assignment: M4 — Đạo diễn chương (mo-dau & ach-do-ho)

## Role: Đạo diễn chương (mo-dau & ach-do-ho)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c1\`
- Assigned Chapters:
  1. `mo-dau` (Cảnh: `c0-mo-dau`) -> Tạo file `src/videos/hai-ba-trung/khung/mo-dau.json`
  2. `ach-do-ho` (Cảnh: `c1-dat-giao-chi-va-nha-han`, `c2-bao-chua-to-dinh-ha-khac`, `c3-thi-sach-bi-hai`) -> Tạo file `src/videos/hai-ba-trung/khung/ach-do-ho.json`

## Nhiệm vụ chi tiết:
1. Đọc kịch bản `src/videos/hai-ba-trung/kichban.json` (đặc biệt các cảnh thuộc chương `mo-dau` và `ach-do-ho`), lưu ý mốc thời gian `from`/`to` của từng cue và độ dài cảnh (`durationInFrames / fps`).
2. Tham khảo `src/videos/hai-ba-trung/phan-canh.json` để lấy đúng id nhân vật (`nhanVat`) và địa điểm (`diaDiem`).
3. Soạn thảo `src/videos/hai-ba-trung/khung/mo-dau.json`:
   - Phải có >= 3 khung trong 20s đầu video (ví dụ: `k001`, `k002`, `k003`).
   - Khung bắt đầu từ `tu: 0`, khung sau nối tiếp khung trước, khung cuối kết thúc đúng thời lượng cảnh `c0-mo-dau` (20.0s).
   - Đa dạng mẫu khung (`Establishing`, `Portrait`, `Cards`).
4. Soạn thảo `src/videos/hai-ba-trung/khung/ach-do-ho.json`:
   - Các cảnh: `c1-dat-giao-chi-va-nha-han`, `c2-bao-chua-to-dinh-ha-khac`, `c3-thi-sach-bi-hai`.
   - Mỗi cảnh phải có khung từ `tu: 0` đến đúng `durationInFrames / fps`. Không hở, không chồng thời gian.
   - Khoảnh khắc đắt giá 1 tại `c3-thi-sach-bi-hai` câu 2: `"Trưng Trắc khoác chiến bào xuất trận thề rửa thù"`: BẮT BUỘC khung phủ câu này phải có `co: "can"` hoặc `co: "dacTa"` (hoặc `Artifact`/`tu-dung`).
   - Tỷ lệ khung cận/đặc tả toàn chương >= 25%.
   - Nhịp dựng 5-14 khung/phút.
   - Ít nhất 1 khung không phải mặt người (`Artifact`, `MapShot`, `Establishing`).
   - Ít nhất 3 mẫu khung khác nhau nếu chương >= 6 khung.
   - Chữ trên hình: Mọi con số/năm trên hình PHẢI CÓ TRONG LỜI ĐỌC (không tự bịa số/năm).
   - Quy tắc KN-028: Nhân vật mới/phe khác phải có bối cảnh riêng (`phuToDinh`, `kinhDoLacDuong`, `langQueLacViet`).
5. Chạy kiểm tra cổng phân cảnh cho từng chương:
   ```bash
   npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=mo-dau
   npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ach-do-ho
   ```
   Đảm bảo cả 2 lệnh đều thoát mã 0 (không có lỗi ✖).
6. Kết xuất ảnh khung để kiểm tra trực quan:
   ```bash
   npm run anh-khung -- hai-ba-trung --chuong=mo-dau
   npm run anh-khung -- hai-ba-trung --chuong=ach-do-ho
   ```
   Mở ảnh ghép `khung-ghep-mo-dau.png` và `khung-ghep-ach-do-ho.png` trong `out/hai-ba-trung/nhap/` tự kiểm tra.
7. Lập báo cáo `handoff.md` và thông báo cho orchestrator qua send_message.


## 2026-11-04T09:41:37Z
You are Chapter Director 1 (M4 — mo-dau & ach-do-ho) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c1\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c1\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (M4 section)
- `.agents/skills/dao-dien-hinh-anh/SKILL.md`
- `AGENTS.md`

Your tasks:
1. Examine `src/videos/hai-ba-trung/kichban.json` (scenes `c0-mo-dau`, `c1`, `c2`, `c3`) and `src/videos/hai-ba-trung/phan-canh.json`.
2. Create `src/videos/hai-ba-trung/khung/mo-dau.json` (>= 3 frames in first 20s, duration 20.0s).
3. Create `src/videos/hai-ba-trung/khung/ach-do-ho.json` (scenes `c1`, `c2`, `c3`, close-up ratio >= 25%, close-up covering moment 1 in `c3` cue 2, pacing 5-14 frames/min).
4. Run:
   `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=mo-dau`
   `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ach-do-ho`
   `npm run anh-khung -- hai-ba-trung --chuong=mo-dau`
   `npm run anh-khung -- hai-ba-trung --chuong=ach-do-ho`
5. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
