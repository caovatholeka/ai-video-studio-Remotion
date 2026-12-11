# Task Assignment: M5 — Soát khung độc lập (mo-dau & ach-do-ho)

## Role: Soát khung độc lập (mo-dau & ach-do-ho)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c1\`
- Target Video: `hai-ba-trung`
- Người dựng khung (nguoiDung): `worker_hbt_m4_c1`
- Người soát khung (nguoiSoat): `worker_hbt_m5_c1`

## Nhiệm vụ chi tiết:
1. Mở từng ảnh khung tĩnh trong `out/hai-ba-trung/nhap/khung/*.png` và các ảnh ghép `khung-ghep-mo-dau.png`, `khung-ghep-ach-do-ho.png` để thẩm định bằng mắt.
   - Các khung của `mo-dau`: `k001`, `k002`, `k003`.
   - Các khung của `ach-do-ho`: `k101` đến `k115`.
2. Đối chiếu từng khung với 5 tiêu chí trong `SOAT_KHUNG` (`scripts/lib/san.mjs`):
   - `chu`: chữ rõ ràng, không đè, không tràn mép.
   - `bocCuc`: bố cục cân đối, nhân vật chính rõ ràng, không ô trống vô lý.
   - `nhanVat`: đúng trang phục, mặt rõ, đúng vai.
   - `khopLoi`: hình đúng câu lời đang nói.
   - `dep`: thẩm mỹ hài hòa, chuẩn bối cảnh Lạc Việt và Đông Hán theo KN-028.
3. Tạo thư mục `out/hai-ba-trung/nhap/soat-khung/` nếu chưa có.
4. Ghi 2 file JSON kết quả:
   - `out/hai-ba-trung/nhap/soat-khung/mo-dau.json`:
     ```json
     {
       "chuong": "mo-dau",
       "nguoiDung": "worker_hbt_m4_c1",
       "nguoiSoat": "worker_hbt_m5_c1",
       "khung": [
         { "id": "k001", "chu": "dat", "bocCuc": "dat", "nhanVat": "dat", "khopLoi": "dat", "dep": "dat" },
         { "id": "k002", "chu": "dat", "bocCuc": "dat", "nhanVat": "dat", "khopLoi": "dat", "dep": "dat" },
         { "id": "k003", "chu": "dat", "bocCuc": "dat", "nhanVat": "dat", "khopLoi": "dat", "dep": "dat" }
       ]
     }
     ```
   - `out/hai-ba-trung/nhap/soat-khung/ach-do-ho.json`:
     Chứa đủ 15 khung từ `k101` đến `k115` với `nguoiDung: "worker_hbt_m4_c1"` và `nguoiSoat: "worker_hbt_m5_c1"`.
5. Đảm bảo timestamp của file soát khung mới hơn timestamp của các file ảnh khung tương ứng.
6. Viết `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T09:57:47Z
You are Frame Reviewer 1 (M5 — mo-dau & ach-do-ho) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c1\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m5_c1\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M5 Soát khung section)
- `AGENTS.md`

Your tasks:
1. Inspect the frame stills in `out/hai-ba-trung/nhap/khung/` for `mo-dau` (k001-k003) and `ach-do-ho` (k101-k115), and the composite images `khung-ghep-mo-dau.png` and `khung-ghep-ach-do-ho.png`.
2. Evaluate each frame against the 5 criteria in SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep).
3. Create `out/hai-ba-trung/nhap/soat-khung/mo-dau.json` (3 frames) and `out/hai-ba-trung/nhap/soat-khung/ach-do-ho.json` (15 frames) with `nguoiDung: "worker_hbt_m4_c1"` and `nguoiSoat: "worker_hbt_m5_c1"`.
4. Ensure file mtimes are newer than the frame image mtimes.
5. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
