# Task Assignment: M2 (Tạo giọng thuyết minh & căn phụ đề cho video Hai Bà Trưng)

## Role: Giọng thuyết minh (M2)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_giong\`
- Target Video: `hai-ba-trung`
- Voice: "Thiện Minh" (nam truyền cảm, trang trọng, hào hùng)

## Nhiệm vụ chi tiết:
1. Tạo giọng đọc và căn thời gian phụ đề:
   Chạy lệnh:
   ```bash
   node scripts/voice/gen-voice.mjs hai-ba-trung --voice "Thiện Minh" --rut-canh
   ```
   Lưu ý: tham số `--rut-canh` sẽ tự động rút ngắn các khoảng lặng cuối cảnh để giữ nhịp độ chặt chẽ (giữ khoảng 1.5s cuối cảnh).

2. Kiểm tra phát âm, tính CER và lấy mốc karaoke từng từ:
   Chạy lệnh:
   ```powershell
   & "..\tts\VieNeu-TTS\.venv\Scripts\python.exe" "scripts\voice\check_voice.py" "." "hai-ba-trung"
   ```
   Script này sẽ dùng Whisper đối chiếu phát âm của từng câu và ghi trường `voice.cer` cùng `voice.words` vào `kichban.json`.

3. Xử lý câu có CER > 0.08 (nếu có):
   - Nếu có câu đọc sai hoặc nuốt chữ khiến CER > 0.08: sửa trường `say` của cue đó trong `kichban.json` theo cách đọc ngữ âm dễ hơn (không sửa trường `text`).
   - Sau đó chạy tạo lại riêng câu đó:
     ```bash
     node scripts/voice/gen-voice.mjs hai-ba-trung --redo <idCanh>#<soThuTuCue>
     ```
   - Chạy lại bước 2 để Whisper thẩm định lại.

4. Chạy kiểm tra cổng máy M2:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=giong
   ```
   Yêu cầu: Lệnh phải in `✔ Đạt: giong`.

5. Kiểm tra thời lượng tổng thể:
   - Đảm bảo tổng thời lượng nằm trong khoảng 420 - 480 giây (hoặc lệch không quá 15% so với mục tiêu 450s).
   - Đảm bảo các chương chính nằm trong khoảng 90 - 200 giây.

6. Lập báo cáo bàn giao chi tiết tại `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.

## 2026-11-04T09:00:39Z
Sender: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
Priority: MESSAGE_PRIORITY_HIGH
Content:
You are the Voice Production and Subtitle Timing Agent (Giọng đọc - M2) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_giong\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_giong\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M2 Giọng section)
- `.agents/skills/giong-doc/SKILL.md`
- `AGENTS.md`

Your tasks:
1. Run `node scripts/voice/gen-voice.mjs hai-ba-trung --voice "Thiện Minh" --rut-canh` to synthesize audio and retime cues.
2. Run `& "..\tts\VieNeu-TTS\.venv\Scripts\python.exe" "scripts\voice\check_voice.py" "." "hai-ba-trung"` to compute Whisper CER and word boundaries.
3. If any CER > 0.08, tune `say` in `kichban.json` and re-synthesize with `--redo`.
4. Run gate verification: `npm run kiem-video -- hai-ba-trung --buoc=giong` to ensure it prints `✔ Đạt: giong`.
5. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
