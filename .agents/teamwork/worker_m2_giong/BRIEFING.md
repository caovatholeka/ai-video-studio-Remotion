# BRIEFING — 2026-11-03T20:31:00Z

## Mission
Tạo giọng đọc thuyết minh, căn chỉnh phụ đề, kiểm tra phát âm CER qua Whisper cho video bac-thuoc-khoi-dau và vượt cổng kiểm tra tự động `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=giong`.

## 🔒 My Identity
- Archetype: worker
- Roles: [implementer, qa, specialist]
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m2_giong
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M2 · Giọng

## 🔒 Key Constraints
- Giọng đọc: Thiện Minh (VieNeu-TTS v3 Turbo, Apache-2.0).
- Chạy gen-voice với `--rut-canh` để rút khoảng lặng cuối cảnh quá 4s.
- Whisper check_voice tạo mốc karaoke và kiểm tra CER ≤ 0.08 (SAN.cerMax).
- Nếu CER > 0.08, điều chỉnh "say" trong cue, KHÔNG sửa "text" (để tránh lệch kiểm chứng M1), rồi gen-voice --redo.
- Kiểm tra tổng thời lượng ±15% so với mục tiêu (450s mục tiêu, 382.5s - 517.5s) và các chương dài 90s - 200s.
- Cổng tự động: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=giong` phải đạt ✔.
- Không gian dối: chạy thật qua mô hình TTS và Whisper thật.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T20:31:00Z

## Task Summary
- **What to build**: Giọng thuyết minh và mốc phụ đề karaoke cho `bac-thuoc-khoi-dau`.
- **Success criteria**: Cổng `kiem-video --buoc=giong` in `✔ Đạt: giong`.
- **Interface contracts**: `src/videos/bac-thuoc-khoi-dau/kichban.json`, `public/voice/bac-thuoc-khoi-dau/*.mp3`.
- **Code layout**: `scripts/voice/gen-voice.mjs`, `scripts/voice/check_voice.py`, `scripts/kiem-video.mjs`.

## Change Tracker
- **Files modified**:
  - `public/voice/bac-thuoc-khoi-dau/*.mp3`: 37 file audio giọng Thiện Minh đã tạo
  - `src/videos/bac-thuoc-khoi-dau/kichban.json`: cập nhật timing, voice, karaoke words, cer
  - `scripts/voice/gen-voice.mjs`: hỗ trợ tailKeepSec cấu hình, bảo lưu words/cer khi file âm thanh không đổi
- **Build status**: Pass (`npm run tsc` passed; `kiem-video --buoc=kich-ban,giong` passed)
- **Pending issues**: None

## Quality Status
- **Build/test result**: Pass (Gate `giong` in `✔ Đạt: giong`)
- **Lint status**: N/A
- **Tests added/modified**: N/A

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
  - **Local copy**: N/A (read from source)
  - **Core methodology**: Quy trình dây chuyền tự động, cổng kiểm M2 Giọng.
- **Source**: .agents/skills/giong-doc/SKILL.md
  - **Local copy**: N/A (read from source)
  - **Core methodology**: Tạo giọng thuyết minh VieNeu-TTS, căn phụ đề, đo CER với Whisper.

## Key Decisions Made
- Dùng giọng "Thiện Minh" theo chỉ đạo.
- Cấu hình `tailKeepSec: 3.0` để thời lượng video đạt 398.5s (lệch 11.4% so với mục tiêu 450s, trong ngưỡng ±15%), trong khi giữ khoảng lặng cuối cảnh ở mức 3.26s (dưới trần 4.0s).
- Whisper xác nhận CER trung bình 0.012, max 0.077, không có câu nào vượt 0.08.

## Artifact Index
- `.agents/teamwork/worker_m2_giong/DISPATCH.md` — Chỉ đạo từ orchestrator
- `.agents/teamwork/worker_m2_giong/BRIEFING.md` — Persistent working memory
- `.agents/teamwork/worker_m2_giong/progress.md` — Liveness & progress tracker
- `.agents/teamwork/worker_m2_giong/handoff.md` — Final handoff report
