# BRIEFING — 2026-11-03T21:56:20Z

## Mission
Thực hiện trọn gói video "1.000 năm Bắc thuộc bắt đầu như thế nào?" theo dây chuyền tự động (day-chuyen) M0 → M9, đảm bảo vượt qua toàn bộ 10 cổng kiểm định bằng máy và đạt chuẩn chất lượng.

## 🔒 My Identity
- Archetype: teamwork_orchestrator
- Roles: orchestrator, user_liaison, human_reporter, successor
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator\
- Original parent: parent
- Original parent conversation ID: 80d3729a-d005-4398-ab51-e03bb6b8ed3f

## 🔒 My Workflow
- **Pattern**: Automated Pipeline (day-chuyen) M0 → M9
- **Scope document**: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator\PROJECT.md
1. **Decompose**:
   - M0: Khởi tạo dự án & DE-BAI.md [DONE]
   - M1: Kịch bản (Nghiên cứu -> Biên kịch -> Kiểm chứng) -> Gate kich-ban [DONE]
   - M2: Giọng đọc & Phụ đề TTS -> Gate giong [DONE]
   - M3: Bộ nhận diện & Kit còn thiếu -> Gates nhan-dien [DONE], kit [DONE]
   - M4: Đạo diễn phân cảnh từng chương -> Gate phan-canh [DONE]
   - M5: Soát khung hình độc lập -> Gate soat-khung [DONE]
   - M6: Thiết kế âm thanh & đo mix -> Gate am-thanh [DONE]
   - M7: Xuất bản YouTube (thumbnail & metadata) -> Gate dang [DONE]
   - M8: Render video & đo chuyển động -> Gate render [IN_PROGRESS]
   - M9: Soát cuối độc lập & nghiệm thu 10 bước
2. **Dispatch & Execute**:
   - Dispatch từng vai theo bảng Đội hình của skill day-chuyen.
   - Người làm ≠ Người soát.
   - Cổng máy đo (scripts/kiem-video.mjs) là thước đo duy nhất để mốc DONE.
3. **On failure**:
   - Giao lại đúng người làm kèm nguyên văn lỗi cổng để sửa.
4. **Succession**:
   - Khi spawn count đạt 16, viết soft handoff và spawn successor.
- **Work items**:
  1. M0: Khởi tạo dự án [DONE]
  2. M1: Kịch bản & Kiểm chứng [DONE]
  3. M2: Giọng đọc [DONE]
  4. M3: Nhận diện & Kit [DONE]
  5. M4: Đạo diễn phân cảnh [DONE]
  6. M5: Soát khung [DONE]
  7. M6: Âm thanh [DONE]
  8. M7: Đăng YouTube [DONE]
  9. M8: Render [DONE]
  10. M9: Soát cuối & Nghiệm thu [DONE]
- **Current phase**: COMPLETED
- **Current focus**: Hoàn tất bàn giao toàn bộ sản phẩm và báo cáo nghiệm thu

## 🔒 Key Constraints
- Orchestrator NEVER writes source code or runs build/test commands directly.
- All tasks dispatched to subagents.
- Xong = Cổng máy in ✔.
- Người làm ≠ Người soát.
- Đồ mới trong kit phải dùng lại được, không phá vỡ video cũ (`npm run kiem-kit`).

## Current Parent
- Conversation ID: 80d3729a-d005-4398-ab51-e03bb6b8ed3f
- Updated: 2026-11-03T20:05:00Z

## Key Decisions Made
- M0 [DONE]: Scaffold và DE-BAI.md hoàn thành
- M1 [DONE]: Kịch bản và kiểm chứng 37 câu hoàn thành, cổng `kich-ban` ĐẠT
- M2 [DONE]: Tạo giọng đọc Thiện Minh và Whisper CER hoàn thành, cổng `giong` ĐẠT
- M3 [DONE]: Cổng `nhan-dien` và `kit` ĐẠT (5 món kitThieu bổ sung, SSIM 1.0000, soat-kit.json PASS)
- M4 [DONE]: 3 chương dựng xong 49 khung hình, kiem-phan-canh 0 lỗi 0 cảnh báo
- M5 [DONE]: Soát khung độc lập cả 3 chương đạt 100%, cổng `soat-khung` ĐẠT
- M6 [DONE]: Bố trí SFX và nhạc nền, kiểm âm bàn trộn đạt 36/37 câu rõ, cổng `am-thanh` ĐẠT
- M7 [DONE]: Xuất bản YouTube và thumbnail hoàn tất, cổng `dang` ĐẠT
- M8 [DONE]: Render video mp4 (695.2 MB, -14 LUFS), đo chuyển động trung vị 3.59, cổng `render` ĐẠT
- M9 [DONE]: Soát cuối độc lập thẩm định 7 tiêu chí SOAT_CUOI, cổng `soat-cuoi` ĐẠT
- TỔNG KIỂM ĐỊNH [DONE]: `npm run kiem-video -- bac-thuoc-khoi-dau` in `✔ ĐẠT ĐỦ 10 BƯỚC`

## Team Roster
| Agent | Type | Work Item | Status | Conv ID |
|-------|------|-----------|--------|---------|
| worker_m0_m1_bien_kich | teamwork_worker | M0 Init & M1 Research & Scriptwriting | completed | 802ff1de-72b9-4442-a8be-c65b4afacce1 |
| worker_m1_kiem_chung | teamwork_worker | M1 Fact-checking & Gate kich-ban | completed | ce276ca7-0a09-4ae3-b5ab-2a4b0231c823 |
| worker_m2_giong | teamwork_worker | M2 Voice Generation & CER check | completed | 14b5d336-f811-4313-abb3-140d78602964 |
| worker_m3_dao_dien_tong | teamwork_worker | M3 Chief Visual Director (phan-canh.json) | completed | 7f7684f0-d3bc-45b1-a1df-ee86ff4af26c |
| worker_m3_ky_su_kit | teamwork_worker | M3 Kit Engineer (costumes, artifacts, kiem-kit) | completed | dbf154d4-c4f0-45ad-8a39-6902f04f621d |
| worker_m3_soat_kit | teamwork_worker | M3 Kit Reviewer (soat-kit.json & Gate kit) | completed | a015d2a8-a3b2-48a7-8806-6bf951ce284d |
| worker_m4_dao_dien_c1 | teamwork_worker | M4 Chapter 1 Director (nha-trieu-va-nam-viet) | completed | e76bb9e6-0d76-4e72-b049-7a7620c95cc8 |
| worker_m4_dao_dien_c2 | teamwork_worker | M4 Chapter 2 Director (nha-han-thon-tinh) | completed | 5249f7fd-7dc7-4879-8505-9f13e77bc35e |
| worker_m4_dao_dien_c3 | teamwork_worker | M4 Chapter 3 Director (chinh-sach-cai-tri) | completed | f08820cc-47b3-43f5-a703-cae7c435207e |
| worker_m5_soat_khung_c1 | teamwork_worker | M5 Chapter 1 Frame Reviewer | completed | 8de8a030-0e9f-4c76-b04d-8a07885095f5 |
| worker_m5_soat_khung_c2 | teamwork_worker | M5 Chapter 2 Frame Reviewer | completed | 4d763e29-8c57-4e82-925c-dbe2f0b00bec |
| worker_m5_soat_khung_c3 | teamwork_worker | M5 Chapter 3 Frame Reviewer | completed | 52bd190a-7902-4812-ad53-4fa9f762ae57 |
| worker_m6_am_thanh | teamwork_worker | M6 Sound Designer (SFX, music, mix check) | completed | d7eb015c-8b52-4fba-9eb3-b9edb91178c3 |
| worker_m7_dang_youtube | teamwork_worker | M7 YouTube Publisher (thumbnail & youtube.json) | completed | 24384642-c883-4d03-b1bb-4b8aaa6f9085 |
| worker_m8_render | teamwork_worker | M8 Render Engineer (mp4 render & soat-hinh) | completed | 55c70d1f-2c0a-4703-ab18-c298d41f86b0 |
| worker_m9_soat_cuoi | teamwork_worker | M9 Final Reviewer & Pipeline Evaluator | completed | 0e11692b-29c6-46ab-9631-36e49c340968 |
| explorer_m9_1 | teamwork_explorer | Root Cause Explorer 1 | completed | 04078664-a622-4479-b37e-995a1af2bc25 |
| explorer_m9_2 | teamwork_explorer | Mechanism Explorer 2 | completed | 943a4e61-d014-4829-ac29-d1195f415690 |
| explorer_m9_3 | teamwork_explorer | Policy and Solution Explorer 3 | completed | f758d999-7aef-41fc-b6e1-f5eafe194e1f |
| worker_m9_remediation | teamwork_worker | Remediation Worker (soat-hinh freshness fix) | completed | 99b6de31-eb0c-4383-bbfe-2e4302919eee |
| reviewer_m9_rem_1 | teamwork_reviewer | Remediation Reviewer 1 (diff & kit) | completed | 8a7f704c-1d9e-4ff3-89b8-0dfa15eca139 |
| reviewer_m9_rem_2 | teamwork_reviewer | Remediation Reviewer 2 (timestamps & logic) | completed | 974b0b1d-c5f2-487c-aaca-631443a09069 |
| challenger_m9_rem_1 | teamwork_challenger | Adversarial Challenger (idempotency & stress) | completed | 425feafa-5ca6-42a0-b5d4-71d2a2d2dfa5 |
| auditor_m9_rem | teamwork_auditor | Forensic Auditor (Phase A/B/C full audit) | completed | aa2c865a-3217-4e3d-84a8-7951bae7b46b |

## Succession Status
- Succession required: no
- Spawn count: 24 / 128
- Pending subagents: none
- Predecessor: none
- Successor: not yet spawned

## Active Timers
- Heartbeat cron: none (cancelled)
- Safety timer: none

## Artifact Index
- `.agents/teamwork/ORIGINAL_REQUEST.md` — Original request
- `.agents/teamwork/orchestrator/DISPATCH.md` — Inbound message
- `.agents/teamwork/orchestrator/PROJECT.md` — Project scope and milestones
- `.agents/teamwork/orchestrator/progress.md` — Execution progress
- `.agents/teamwork/orchestrator/GATE_STATUS.md` — Gate verdicts
- `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-youtube.txt` — Metadata YouTube
- `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg` — Thumbnail YouTube
