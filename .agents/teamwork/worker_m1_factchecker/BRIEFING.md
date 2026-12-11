# BRIEFING — 2026-11-04T13:45:00Z

## Mission
Kiểm chứng tính xác thực lịch sử từng câu thoại trong kịch bản `kichban.json` của video "ba-trieu-khoi-nghia", đối chiếu với 17 nguồn sử liệu trong `KE-HOACH.md`, tạo `kiem-chung.json`, và đảm bảo cổng máy `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` đạt 100%.

## 🔒 My Identity
- Archetype: teamwork_worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_factchecker\
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M1 (Kiểm chứng lịch sử)

## 🔒 Key Constraints
- DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results.
- Đọc từng câu trong `cues` của toàn bộ các cảnh trong `src/videos/ba-trieu-khoi-nghia/kichban.json`.
- Đối chiếu từng câu với 17 nguồn sử liệu trong `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md`.
- Ghi file `src/videos/ba-trieu-khoi-nghia/kiem-chung.json` theo đúng cấu trúc.
- Phân loại: `su-kien` (cần nguồn từ KE-HOACH.md), `truyen-thuyet` (cần nguồn), `dan-chuyen` (không cần nguồn).
- Người viết (`worker_m1_scriptwriter`) ≠ người kiểm (`worker_m1_factchecker`).
- Chạy lệnh cổng máy `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` đến khi ✔ ĐẠT.
- Viết handoff.md 5 phần và thông báo cho parent.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T13:42:00Z

## Task Summary
- **What to build**: `src/videos/ba-trieu-khoi-nghia/kiem-chung.json` chứa kết quả kiểm chứng chi tiết 39 câu trong 11 cảnh (cues) của `kichban.json`.
- **Success criteria**: Cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` in `✔ ĐẠT`.
- **Interface contracts**: `.agents/skills/day-chuyen/SKILL.md` (mục M1), `scripts/kiem-video.mjs` (bước kich-ban).
- **Code layout**: `src/videos/ba-trieu-khoi-nghia/kiem-chung.json`

## Key Decisions Made
- Đối chiếu chính xác từng câu từ c1 đến c11.
- Phân loại rõ từng câu theo đúng bản chất: `dan-chuyen` cho câu hook/chào/chuyển/outro, `su-kien` cho sự kiện lịch sử (có URL tương ứng), `truyen-thuyet` cho truyền thuyết/câu ca truyền tụng.
- Toàn bộ 39 câu đều đạt chuẩn kiểm chứng với nguồn trích cụ thể từ các URL chính thống trong `KE-HOACH.md`.

## Artifact Index
- `c:\Users\Admin\Documents\New folder\video-studio\src\videos\ba-trieu-khoi-nghia\kiem-chung.json` — file kiểm chứng lịch sử
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_factchecker\handoff.md` — báo cáo bàn giao

## Change Tracker
- **Files modified**: `src/videos/ba-trieu-khoi-nghia/kiem-chung.json` (tạo mới, 39 mục kiểm chứng)
- **Build status**: `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` PASS (code 0)
- **Pending issues**: Không có

## Quality Status
- **Build/test result**: PASS (kiem-video kich-ban: ✔ Đạt: kich-ban; tsc: 0 lỗi)
- **Lint status**: PASS
- **Tests added/modified**: `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban`
