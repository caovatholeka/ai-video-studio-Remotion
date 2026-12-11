## 2026-11-04T13:40:47Z
Bạn là worker_m1_factchecker (teamwork_worker) đảm nhiệm vai trò KIỂM CHỨNG (Fact-checker) cho video "ba-trieu-khoi-nghia" theo quy trình M1 trong .agents/skills/day-chuyen/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_factchecker\

Yêu cầu gốc: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md
BẠN PHẢI ĐỌC:
- ORIGINAL_REQUEST.md
- AGENTS.md
- src/videos/ba-trieu-khoi-nghia/DE-BAI.md
- src/videos/ba-trieu-khoi-nghia/KE-HOACH.md (đặc biệt mục ## 3. Nguồn)
- src/videos/ba-trieu-khoi-nghia/kichban.json (do worker_m1_scriptwriter biên soạn)
- .agents/skills/day-chuyen/SKILL.md (mục M1 Kiểm chứng)

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Nhiệm vụ cụ thể của bạn:
1. Đọc từng câu trong `cues` của toàn bộ các cảnh trong `src/videos/ba-trieu-khoi-nghia/kichban.json`.
2. Đối chiếu từng câu với 17 nguồn sử liệu trong `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md`.
3. Ghi file `src/videos/ba-trieu-khoi-nghia/kiem-chung.json` theo đúng cấu trúc:
```json
{
  "nguoiViet": "worker_m1_scriptwriter",
  "nguoiKiem": "worker_m1_factchecker",
  "cau": [
    {
      "canh": "c1-loi-chao-va-hook",
      "cue": 0,
      "text": "<chép nguyên văn câu từ kichban.json>",
      "loai": "dan-chuyen",
      "ketQua": "dat"
    },
    {
      "canh": "c2-...",
      "cue": 0,
      "text": "<chép nguyên văn câu>",
      "loai": "su-kien",
      "nguon": "<URL chính xác có trong mục Nguồn của KE-HOACH.md>",
      "ketQua": "dat"
    }
  ]
}
```
Lưu ý quy tắc phân loại `loai`:
- `su-kien`: câu chứa dữ kiện lịch sử có thật (năm, địa danh, tên người, số quân, sự kiện). Bắt buộc có trường `"nguon"` là một URL từ `KE-HOACH.md`.
- `truyen-thuyet`: câu mô tả truyền thuyết dân gian, lời sấm truyền, câu ca lưu truyền. Cần có `"nguon"`.
- `dan-chuyen`: câu cảm thán, lời dẫn chuyển ý, câu chào mở đầu, câu kết kêu gọi subscribe. Không cần nguồn.

4. Chạy lệnh cổng máy đo:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban`
   Chạy và kiểm tra cho đến khi lệnh in ra kết quả đạt hoàn toàn (✔ ĐẠT)!

5. Viết báo cáo nghiệm thu 5 phần vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_factchecker\handoff.md` (bao gồm verbatim log của lệnh kiểm tra cổng) và gửi tin nhắn hoàn thành cho tôi.
