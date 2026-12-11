# BRIEFING — 2026-11-04T13:12:00Z

## Mission
Sản xuất trọn gói video tự động theo quy trình M0–M9 (.agents/skills/day-chuyen/SKILL.md) về đề tài "Bà Triệu và những cuộc nổi dậy chống đô hộ (Năm 248)", đạt 10/10 cổng kiểm tra tự động và hoàn chỉnh xuất bản YouTube.

## 🔒 My Identity
- Archetype: orchestrator
- Roles: orchestrator, user_liaison, human_reporter, successor
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator_1\
- Original parent: Sentinel
- Original parent conversation ID: 80e38d85-94d5-4ccd-ab2e-678442067b61

## 🔒 My Workflow
- **Pattern**: Project Orchestration / Dây chuyền tự động (day-chuyen M0–M9)
- **Scope document**: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator_1\PROJECT.md
- **Iteration config**: 10 mốc tuần tự M0 -> M9 theo .agents/skills/day-chuyen/SKILL.md, M4 và M5 song song theo chương.
1. **Decompose**: Chia đội theo bảng Đội hình của day-chuyen (Nghiên cứu, Biên kịch, Kiểm chứng, Giọng, Đạo diễn tổng, Kỹ sư kit, Soát kit, Đạo diễn chương, Soát khung, Âm thanh, Đăng YouTube, Render, Soát cuối).
2. **Dispatch & Execute**:
   - M0: Khởi tạo slug `ba-trieu-khoi-nghia`, thể loại `lich-su`, thời lượng 360-420s (6-7 phút, 3-4 chương).
   - M1: Nghiên cứu -> Biên kịch -> Kiểm chứng (cổng `kich-ban`).
   - M2: Tạo giọng đọc và phụ đề (cổng `giong`).
   - M3: Đạo diễn tổng nhận diện & phân cảnh -> Kỹ sư kit bổ sung kit -> Soát kit (cổng `nhan-dien`, `kit`, `kiem-kit`).
   - M4: Đạo diễn chương (song song các chương) (cổng `phan-canh`).
   - M5: Soát khung độc lập (người làm khác người soát) (cổng `soat-khung`).
   - M6: Âm thanh & Nhạc (cổng `am-thanh`).
   - M7: Đăng YouTube & Thumbnail (cổng `dang`).
   - M8: Render video hoàn chỉnh (cổng `render`).
   - M9: Soát cuối độc lập (cổng `soat-cuoi`, cổng tổng `kiem-video`).
   - M10: Dọn dẹp nháp (`don-dep --xoa`).
3. **On failure**:
   - Giao lại đúng vai làm mốc đó kèm nguyên văn thông báo lỗi của cổng máy.
4. **Succession**: Self-succeed nếu spawn count >= 16 và mọi worker hoàn thành.
- **Current phase**: M4 - Đạo diễn phân cảnh từng chương
- **Current focus**: M4 - Đạo diễn từng chương xây dựng `khung/<chuong>.json`

## 🔒 Key Constraints
- DISPATCH-ONLY: Tuyệt đối KHÔNG viết mã nguồn, sửa code hay chạy lệnh build/test trực tiếp.
- Mọi thao tác code, kiểm tra lệnh, chạy script, render phải dispatch cho Worker / Explorer / Subagent tương ứng.
- Người làm khác người soát ở mọi khâu (Biên kịch != Kiểm chứng; Kỹ sư kit != Soát kit; Đạo diễn chương != Soát khung; Soát cuối chưa từng tham gia khâu nào).
- Mỗi mốc chỉ hoàn thành khi lệnh cổng máy tương ứng in ✔ Đạt.
- Không hỏi lại người dùng, tự đưa ra quyết định dựa trên tài liệu lịch sử và kỹ thuật.
- Khi bàn giao, gửi `out/<slug>/<slug>.mp4` và `out/<slug>/<slug>-bao-cao.md`.

## Current Parent
- Conversation ID: 80e38d85-94d5-4ccd-ab2e-678442067b61
- Updated: 2026-11-04T14:37:50Z

## Key Decisions Made
- Slug chọn: `ba-trieu-khoi-nghia`
- Thể loại: `lich-su` (mô típ sử thi - epics)
- Mục tiêu thời lượng: 390 giây (6.5 phút, trong khung 5-8 phút), gồm 4 chương (Mở đầu, Căn cứ Núi Nưa & Lời thề, Xung trận Cửu Chân & Voi chiến, Quyết chiến Lục Dận & Bất tử, Kết thúc).
- M0 hoàn thành xuất sắc, dự án scaffold và DE-BAI.md đã được tạo.
- M1 hoàn thành xuất sắc: 17 nguồn sử liệu kiểm tra đạt kiem-nguon, kịch bản 11 cảnh có 3 khoảnh khắc đắt giá, kiem-chung.json 39 câu đạt cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` in `✔ Đạt: kich-ban`.
- M2 hoàn thành xuất sắc: 41/41 câu audio VieNeu-TTS Thiện Minh, Whisper CER trung bình 0.014 (max 0.036 <= 0.08), mốc karaoke từng từ, thời lượng 387.5s, đạt cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=giong` in `✔ Đạt: giong`.
- M3 hoàn thành xuất sắc: Đạo diễn tổng thiết lập 6 nhân vật, 9 địa điểm, 12 mục kitThieu. Kỹ sư kit triển khai 5 trang phục, 4 địa điểm, 3 hiện vật; kiểm định hồi quy 29 khung mốc đạt SSIM 1.0000; Soát kit độc lập duyệt đạt cả 12 món. Cả hai cổng `nhan-dien` và `kit` đều đạt ✔.

## Team Roster
| Agent | Type | Work Item | Status | Conv ID |
|-------|------|-----------|--------|---------|
| worker_m0 | teamwork_worker | M0 Khởi tạo dự án | completed | 479e03d7-82c7-45cf-8961-d61f4a63268a |
| worker_m1_research | teamwork_worker | M1 Nghiên cứu sử liệu KE-HOACH.md | completed | b2b6ad3e-9ceb-4913-ae0f-080873547923 |
| worker_m1_scriptwriter | teamwork_worker | M1 Biên kịch kichban.json | completed | 4863c000-33cb-45a5-84c2-a3d107f7f529 |
| worker_m1_factchecker | teamwork_worker | M1 Kiểm chứng kiem-chung.json & Cổng kich-ban | completed | ff40eca0-dd54-4f59-8a5b-eae35ebc705b |
| worker_m2_voice | teamwork_worker | M2 Giọng gen-voice & CER check | completed | bad34a88-ee01-4431-a45d-a21ca45e0c56 |
| worker_m3_director | teamwork_worker | M3 Đạo diễn tổng nhan-dien & phan-canh.json | completed | 70b33c2b-984b-442c-936d-b7b8408f61ee |
| worker_m3_kit_engineer | teamwork_worker | M3 Kỹ sư kit bổ sung 12 món vào src/kit/ | completed | b0657359-1a1a-471c-9efa-f975345110d4 |
| worker_m3_kit_reviewer | teamwork_worker | M3 Soát kit độc lập & Cổng kit | completed | 5d605c81-ad0d-41a6-8561-86936b2c5880 |

## Succession Status
- Succession required: no
- Spawn count: 9 / 16
- Pending subagents: none
- Predecessor: none
- Successor: not yet spawned

## Active Timers
- Heartbeat cron: fde122d0-e5a1-4c26-b8ba-d61520392329/task-26
- Safety timer: none

## Artifact Index
- ORIGINAL_REQUEST.md — Yêu cầu gốc từ Sentinel / User
- DISPATCH.md — Lịch sử chỉ thị dispatch
- PROJECT.md — Bảng kế hoạch chi tiết các mốc M0-M9 và quy định đội hình
- progress.md — Nhật ký tiến độ liveness
