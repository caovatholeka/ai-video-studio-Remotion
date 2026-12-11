## 2026-11-03T20:21:23Z

Bạn là Kỹ sư Giọng đọc (thuộc dây chuyền tự động day-chuyen M2).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M2 · Giọng)
- .agents/skills/giong-doc/SKILL.md

Nhiệm vụ của bạn:
1. Tạo giọng đọc thuyết minh và căn phụ đề cho video `bac-thuoc-khoi-dau`:
   Chạy lệnh:
   node scripts/voice/gen-voice.mjs bac-thuoc-khoi-dau --voice "Thiện Minh" --rut-canh
2. Chạy Whisper kiểm tra phát âm CER và tạo mốc karaoke từng từ:
   ../tts/VieNeu-TTS/.venv/Scripts/python.exe scripts/voice/check_voice.py . bac-thuoc-khoi-dau
3. Kiểm tra kết quả:
   - Nếu có câu có CER > 0.08 (SAN.cerMax): kiểm tra xem có phải do từ viết tắt hoặc tên riêng khó đọc không; thêm hoặc sửa "say" trong cue đó của kichban.json rồi chạy lại `node scripts/voice/gen-voice.mjs bac-thuoc-khoi-dau --redo <canh>#<cue>`, sau đó chạy lại check_voice.py. Lưu ý: KHÔNG sửa trường "text" (để không làm lệch kiem-chung.json).
   - Kiểm tra khoảng lặng cuối cảnh: nếu cảnh nào còn > 4s thì lệnh --rut-canh sẽ tự xử lý, bảo đảm không cảnh nào vượt quá 4s lặng cuối cảnh.
   - Kiểm tra tổng thời lượng video so với mục tiêu 450s (sai số trong khoảng ±15%, tức 382.5s - 517.5s) và độ dài các chương nằm trong 90s - 200s.
4. Chạy cổng kiểm tra máy:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=giong
   Đảm bảo cổng in ra:
   `✔ giong (...)`
   `✔ Đạt: giong`
5. Viết báo cáo bàn giao tại `.agents/teamwork/worker_m2_giong/handoff.md` và nhắn tin thông báo kết quả.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
