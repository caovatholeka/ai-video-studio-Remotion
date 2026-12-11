# Task Assignment: M1 (Kiểm chứng kịch bản cho video Hai Bà Trưng)

## 2026-11-04T08:55:09Z

## Role: Kiểm chứng (M1)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_kiem_chung\`
- Target Video: `hai-ba-trung`
- Người viết kịch bản (nguoiViet): `worker_hbt_bien_kich`
- Người kiểm chứng (nguoiKiem): `worker_hbt_kiem_chung`

## Nhiệm vụ chi tiết:
1. Đọc kịch bản `src/videos/hai-ba-trung/kichban.json` và kế hoạch nguồn `src/videos/hai-ba-trung/KE-HOACH.md`.
2. Đối chiếu TỪNG câu (cue) trong từng cảnh của `kichban.json` với danh mục nguồn trong `KE-HOACH.md`.
3. Tạo file `src/videos/hai-ba-trung/kiem-chung.json` theo đúng cấu trúc:
   ```json
   {
     "nguoiViet": "worker_hbt_bien_kich",
     "nguoiKiem": "worker_hbt_kiem_chung",
     "cau": [
       {
         "canh": "c0-mo-dau",
         "cue": 0,
         "text": "<chép chính xác nguyên văn text>",
         "loai": "dan-chuyen",
         "ketQua": "dat"
       },
       {
         "canh": "c1-dat-giao-chi-va-nha-han",
         "cue": 0,
         "text": "<chép chính xác nguyên văn text>",
         "loai": "su-kien",
         "nguon": "https://vi.wikipedia.org/wiki/...",
         "ketQua": "dat"
       }
     ]
   }
   ```
   Lưu ý:
   - `loai` nhận giá trị: `su-kien` hoặc `truyen-thuyet` (bắt buộc có trường `nguon` là URL có trong mục `## Nguồn` của `KE-HOACH.md`), hoặc `dan-chuyen` (cho câu dẫn, hook, cảm xúc không có dữ kiện). Tuyệt đối không dùng `hu-cau` vì đây là video sự thật (`suThat: true`).
   - Mỗi câu trong `kichban.json` phải có đúng 1 bản ghi tương ứng trong `cau`. Trường `text` phải khớp chính xác 100% với `c.text` trong `kichban.json`.
4. Chạy kiểm tra cổng kịch bản:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=kich-ban
   ```
   Đảm bảo lệnh chạy thành công và in thông báo đạt cổng M1 (in `✔ Đạt bước kich-ban`).
5. Lập báo cáo `handoff.md` trong thư mục làm việc của bạn và thông báo cho orchestrator qua send_message.
