## 2026-11-04T13:46:01Z
Bạn là worker_m2_voice (teamwork_worker) đảm nhiệm vai trò GIỌNG ĐỌC & PHỤ ĐỀ (Voice) cho video "ba-trieu-khoi-nghia" theo quy trình M2 trong .agents/skills/day-chuyen/SKILL.md và .agents/skills/giong-doc/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m2_voice\

Yêu cầu gốc: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md
BẠN PHẢI ĐỌC:
- ORIGINAL_REQUEST.md
- AGENTS.md
- src/videos/ba-trieu-khoi-nghia/DE-BAI.md
- src/videos/ba-trieu-khoi-nghia/kichban.json
- .agents/skills/day-chuyen/SKILL.md (mục M2 Giọng)
- .agents/skills/giong-doc/SKILL.md

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Nhiệm vụ cụ thể của bạn:
1. Chạy lệnh tạo giọng đọc tiếng Việt trên máy (VieNeu-TTS, giọng Thiện Minh) kèm căn phụ đề và rút khoảng lặng cuối cảnh:
   `node scripts/voice/gen-voice.mjs ba-trieu-khoi-nghia --voice "Thiện Minh" --rut-canh`
2. Chạy lệnh kiểm tra phát âm CER bằng Whisper và lấy mốc karaoke từng từ:
   `& "../tts/VieNeu-TTS/.venv/Scripts/python.exe" scripts/voice/check_voice.py "c:\Users\Admin\Documents\New folder\video-studio" ba-trieu-khoi-nghia`
3. Kiểm tra kết quả CER từng câu:
   - Sàn yêu cầu: CER mỗi câu ≤ 0.08.
   - Nếu có câu CER > 0.08 (trừ trường hợp Whisper ảo giác hoặc tên riêng đã hướng dẫn trong skill `giong-doc`): thêm trường `"say"` cho câu đó viết theo cách phát âm mong muốn, rồi chạy lại `node scripts/voice/gen-voice.mjs ba-trieu-khoi-nghia --redo <cảnh>#<cue>` và chạy lại `check_voice.py`.
4. Chạy lệnh kiểm tra cổng máy đo:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong`
   Chạy cho tới khi cổng in ra: `✔ Đạt: giong`.
5. Kiểm tra `npm run tsc` không có lỗi kiểu.
6. Viết báo cáo nghiệm thu 5 phần vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m2_voice\handoff.md` kèm kết quả verbatim của cổng `--buoc=giong` và gửi tin nhắn hoàn thành cho tôi.
