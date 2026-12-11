# BRIEFING — 2026-11-04T13:46:15Z

## Mission
Tạo giọng đọc tiếng Việt (VieNeu-TTS, Thiện Minh), căn phụ đề, rút khoảng lặng cuối cảnh, kiểm tra CER Whisper (≤ 0.08), lấy mốc karaoke, và vượt qua cổng máy `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong` cho video "ba-trieu-khoi-nghia".

## 🔒 My Identity
- Archetype: teamwork_worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m2_voice
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M2 Giọng (Voice)

## 🔒 Key Constraints
- DO NOT CHEAT: all implementations must be genuine, no hardcoding, no dummy facades.
- Giọng đọc: Thiện Minh (VieNeu-TTS).
- CER sàn mỗi câu ≤ 0.08 (nếu vượt phải sửa phát âm với "say", redo và kiểm tra lại).
- Cổng máy `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong` phải đạt ✔.
- `npm run tsc` không có lỗi.
- Báo cáo handoff.md 5 phần đầy đủ.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T13:46:15Z

## Task Summary
- **What to build**: Giọng đọc audio file (.wav/.mp3), cập nhật timeline căn phụ đề, lấy karaoke timestamp, kiểm tra CER qua Whisper.
- **Success criteria**: Cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong` in `✔ Đạt: giong`, `npm run tsc` pass, CER ≤ 0.08.
- **Interface contracts**: `src/videos/ba-trieu-khoi-nghia/kichban.json`, `timeline.ts`, `DE-BAI.md`.

## Key Decisions Made
- Sử dụng VieNeu-TTS v3 Turbo với giọng "Thiện Minh" (nam Bắc kể chuyện lịch sử) theo quy định của đề bài.
- Chạy batch inference trên GPU RTX 3060 với 41 câu trong 26.4s.
- Whisper large-v3-turbo đo đạt kết quả rất tốt: trung bình CER 0.014, max CER 0.036 (tất cả câu đều ≤ 0.08).
- Điều chỉnh thời gian bong bóng thoại (bubbles) ở cảnh c4, c8, c11 cho khớp với thời lượng phát âm thực tế để tránh khoảng lặng giả ở cuối cảnh c4.

## Artifact Index
- `DISPATCH.md` — Giao việc ban đầu.
- `progress.md` — Tiến độ thực hiện.
- `handoff.md` — Báo cáo nghiệm thu hoàn thành.

## Change Tracker
- **Files modified**:
  - `src/videos/ba-trieu-khoi-nghia/kichban.json`: cập nhật audio file, duration, mốc from/to, durationInFrames các cảnh sau khi rút cảnh, CER và từ karaoke cho 41 cues, điều chỉnh thời lượng hiển thị bong bóng thoại khớp lời đọc.
- **Build status**: PASS (`npm run tsc` sạch lỗi, `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong` đạt).
- **Pending issues**: None

## Quality Status
- **Build/test result**: PASS
  - `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong`: ✔ Đạt: giong
  - `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban`: ✔ Đạt: kich-ban
  - `npm run tsc`: 0 error
- **Lint status**: PASS
- **Tests added/modified**: 41 audio files tại `public/voice/ba-trieu-khoi-nghia/`, CER trung bình 0.014 (max 0.036 <= 0.08).

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md, .agents/skills/giong-doc/SKILL.md
- **Core methodology**: Tạo TTS, căn phụ đề theo audio duration, kiểm tra CER bằng Whisper, xử lý 'say' cho từ khó, karaoke timing.
