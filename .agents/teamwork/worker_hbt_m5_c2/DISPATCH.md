# Task Assignment: M5 — Soát khung độc lập (khoi-nghia)

## Role: Soát khung độc lập (khoi-nghia)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c2\`
- Target Video: `hai-ba-trung`
- Người dựng khung (nguoiDung): `worker_hbt_m4_c2`
- Người soát khung (nguoiSoat): `worker_hbt_m5_c2`

## Nhiệm vụ chi tiết:
1. Mở từng ảnh khung tĩnh trong `out/hai-ba-trung/nhap/khung/k201.png` đến `k215.png` và ảnh ghép `khung-ghep-khoi-nghia.png` để thẩm định bằng mắt.
2. Đối chiếu 15 khung của chương `khoi-nghia` với 5 tiêu chí trong `SOAT_KHUNG` (`scripts/lib/san.mjs`):
   - `chu`: chữ rõ ràng, không đè, không tràn mép.
   - `bocCuc`: bố cục cân đối, nhân vật chính rõ ràng, không ô trống vô lý.
   - `nhanVat`: đúng trang phục, mặt rõ, đúng vai.
   - `khopLoi`: hình đúng câu lời đang nói, thoại bong bóng hội thề Hát Môn ăn khớp.
   - `dep`: thẩm mỹ hào hùng, cờ đại kỳ và voi trận rực rỡ khí thế khởi nghĩa.
3. Tạo thư mục `out/hai-ba-trung/nhap/soat-khung/` nếu chưa có.
4. Ghi file JSON kết quả:
   - `out/hai-ba-trung/nhap/soat-khung/khoi-nghia.json`:
     ```json
     {
       "chuong": "khoi-nghia",
       "nguoiDung": "worker_hbt_m4_c2",
       "nguoiSoat": "worker_hbt_m5_c2",
       "khung": [
         { "id": "k201", "chu": "dat", "bocCuc": "dat", "nhanVat": "dat", "khopLoi": "dat", "dep": "dat" },
         ...
         { "id": "k215", "chu": "dat", "bocCuc": "dat", "nhanVat": "dat", "khopLoi": "dat", "dep": "dat" }
       ]
     }
     ```
     Đủ 15 khung từ `k201` đến `k215`.
5. Đảm bảo timestamp của file soát khung mới hơn timestamp của các file ảnh khung `k201.png`–`k215.png`.
6. Viết `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T09:57:54Z
You are Frame Reviewer 2 (M5 — khoi-nghia) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c2\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c2\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M5 Soát khung section)
- `AGENTS.md`

Your tasks:
1. Inspect the frame stills in `out/hai-ba-trung/nhap/khung/` for `khoi-nghia` (k201-k215), and the composite image `khung-ghep-khoi-nghia.png`.
2. Evaluate each frame against the 5 criteria in SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep).
3. Create `out/hai-ba-trung/nhap/soat-khung/khoi-nghia.json` (15 frames) with `nguoiDung: "worker_hbt_m4_c2"` and `nguoiSoat: "worker_hbt_m5_c2"`.
4. Ensure file mtime is newer than the frame image mtimes.
5. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
