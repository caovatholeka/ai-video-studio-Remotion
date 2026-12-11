# BRIEFING — 2026-11-04T13:40:00Z

## Mission
Biên soạn kịch bản hoàn chỉnh kichban.json cho video "ba-trieu-khoi-nghia" theo chuẩn M1 dây chuyền tự động.

## 🔒 My Identity
- Archetype: teamwork_worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_scriptwriter
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M1 Kịch bản

## 🔒 Key Constraints
- DO NOT CHEAT: không hardcode, không dummy/facade.
- Đảm bảo đúng schema kichban.json: title, suThat: true, mucTieuGiay: 390, genre: "lich-su", 4 phase (mo-dau, khoi-nghia, voi-chien, bat-tu).
- Cảnh dài 20–60s, tổng thời lượng ~390s (11.700 frames ở 30fps).
- Intro hook 15-25s ở cảnh mở đầu; Outro 15-25s kêu gọi Subscribe ở cảnh kết.
- Bắt buộc ≥ 3 khoanhKhac { ten, truoc, sau } gắn vào cue.
- Thoại nhân vật có trong bubbles { from, to, speaker, text, variant }.
- Lời thuyết minh bám sát 17 nguồn trong KE-HOACH.md.
- Kiểm tra npm run tsc không lỗi kiểu.
- Không sửa file ngoài phạm vi được giao.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T13:32:43Z

## Task Summary
- **What to build**: src/videos/ba-trieu-khoi-nghia/kichban.json
- **Success criteria**: Đầy đủ 11 cảnh, 4 phase, ≥3 khoanhKhac, bubbles thoại, khớp 17 nguồn, npm run tsc passed.
- **Interface contracts**: src/kit/core/timeline.ts, .agents/skills/day-chuyen/SKILL.md M1
- **Code layout**: src/videos/ba-trieu-khoi-nghia/

## Key Decisions Made
- Đã hoàn thành biên soạn `src/videos/ba-trieu-khoi-nghia/kichban.json` gồm 11 cảnh chia đều vào 4 phase:
  + mo-dau (2 cảnh: 25s, 35s = 60s)
  + khoi-nghia (3 cảnh: 35s, 40s, 40s = 115s)
  + voi-chien (3 cảnh: 35s, 45s, 35s = 115s)
  + bat-tu (3 cảnh: 35s, 40s, 25s = 100s)
- Đặt 3 khoảnh khắc đắt giá ({ ten, truoc, sau }): "Lời thề chém cá kình" (khoi-nghia), "Voi chiến một ngà xông trận" (voi-chien), "Khí tiết trên đỉnh núi Tùng" (bat-tu).
- Đặt 3 đoạn thoại bubbles: Lời thề của Bà Triệu (cảnh c4), Tiếng than sợ hãi của quân Ngô (cảnh c8), Lời kêu gọi Like & Subscribe của Host (cảnh c11).
- Mọi câu kể chứa sự kiện lịch sử đều bám sát 17 nguồn trong `KE-HOACH.md`.
- Đã chạy `npm run tsc` thành công không có lỗi kiểu.

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md (M1 Biên kịch)
- **Source**: .agents/skills/the-loai/SKILL.md (lich-su)
- **Source**: .agents/skills/mo-tip/SKILL.md (su-thi)

## Change Tracker
- **Files modified**: src/videos/ba-trieu-khoi-nghia/kichban.json (Đã tạo kịch bản 11 cảnh hoàn chỉnh)
- **Build status**: Pass (`npm run tsc` code 0)
- **Pending issues**: None

## Quality Status
- **Build/test result**: Pass (tsc 0, kiem-video --buoc=kich-ban chỉ chờ bước Kiểm chứng tiếp theo tạo kiem-chung.json)
- **Lint status**: OK
- **Tests added/modified**: N/A
