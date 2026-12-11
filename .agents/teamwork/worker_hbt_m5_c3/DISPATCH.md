# Task Assignment: M5 — Soát khung độc lập (khang-chien & ket-thuc)

## Role: Soát khung độc lập (khang-chien & ket-thuc)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c3\`
- Target Video: `hai-ba-trung`
- Người dựng khung (nguoiDung): `worker_hbt_m4_c3`
- Người soát khung (nguoiSoat): `worker_hbt_m5_c3`

## Nhiệm vụ chi tiết:
1. Mở từng ảnh khung tĩnh trong `out/hai-ba-trung/nhap/khung/` và các ảnh ghép `khung-ghep-khang-chien.png`, `khung-ghep-ket-thuc.png` để thẩm định bằng mắt.
   - Các khung của `khang-chien`: `k301` đến `k317`.
   - Các khung của `ket-thuc`: `k401` đến `k404`.
2. Đối chiếu từng khung với 5 tiêu chí trong `SOAT_KHUNG` (`scripts/lib/san.mjs`):
   - `chu`: chữ rõ ràng, không đè, không tràn mép.
   - `bocCuc`: bố cục cân đối, nhân vật chính rõ ràng, không ô trống vô lý.
   - `nhanVat`: đúng trang phục, mặt rõ, đúng vai (Trưng Trắc, Trưng Nhị, Mã Viện...).
   - `khopLoi`: hình đúng câu lời đang nói.
   - `dep`: thẩm mỹ hài hòa, chuẩn bối cảnh Mê Linh và sa trường Lãng Bạc theo KN-028.
3. Tạo thư mục `out/hai-ba-trung/nhap/soat-khung/` nếu chưa có.
4. Ghi 2 file JSON kết quả:
   - `out/hai-ba-trung/nhap/soat-khung/khang-chien.json`:
     Chứa đủ 17 khung từ `k301` đến `k317` với `nguoiDung: "worker_hbt_m4_c3"` và `nguoiSoat: "worker_hbt_m5_c3"`.
   - `out/hai-ba-trung/nhap/soat-khung/ket-thuc.json`:
     Chứa đủ 4 khung từ `k401` đến `k404` với `nguoiDung: "worker_hbt_m4_c3"` và `nguoiSoat: "worker_hbt_m5_c3"`.
5. Sau khi tạo đủ các file soát khung của cả 5 chương, chạy kiểm tra 2 cổng máy:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=phan-canh
   npm run kiem-video -- hai-ba-trung --buoc=soat-khung
   ```
   Đảm bảo cả 2 lệnh đều in `✔ Đạt: phan-canh` và `✔ Đạt: soat-khung`.
6. Viết `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T09:58:03Z
[Message] timestamp=2026-11-04T09:58:03Z sender=f7d8615f-7e5e-4f76-8dcc-7f5c6d231246 priority=MESSAGE_PRIORITY_HIGH content=You are Frame Reviewer 3 (M5 — khang-chien & ket-thuc) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c3\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c3\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M5 Soát khung section)
- `AGENTS.md`

Your tasks:
1. Inspect the frame stills in `out/hai-ba-trung/nhap/khung/` for `khang-chien` (k301-k317) and `ket-thuc` (k401-k404), and the composite images `khung-ghep-khang-chien.png` and `khung-ghep-ket-thuc.png`.
2. Evaluate each frame against the 5 criteria in SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep).
3. Create `out/hai-ba-trung/nhap/soat-khung/khang-chien.json` (17 frames) and `out/hai-ba-trung/nhap/soat-khung/ket-thuc.json` (4 frames) with `nguoiDung: "worker_hbt_m4_c3"` and `nguoiSoat: "worker_hbt_m5_c3"`.
4. Ensure file mtimes are newer than the frame image mtimes.
5. After all review files are written, run gate checks:
   `npm run kiem-video -- hai-ba-trung --buoc=phan-canh`
   `npm run kiem-video -- hai-ba-trung --buoc=soat-khung`
   Verify both print `✔ Đạt`.
6. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
