## 2026-11-03T20:16:00Z
Bạn là vai Kiểm chứng độc lập (thuộc dây chuyền tự động day-chuyen M1).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M1 · Kịch bản, phần Kiểm chứng)
- src/videos/bac-thuoc-khoi-dau/KE-HOACH.md
- src/videos/bac-thuoc-khoi-dau/kichban.json

Nhiệm vụ của bạn:
1. Đọc và thẩm định TỪNG CÂU trong `src/videos/bac-thuoc-khoi-dau/kichban.json` (mọi cảnh, mọi cue).
2. Lập file `src/videos/bac-thuoc-khoi-dau/kiem-chung.json` theo đúng cấu trúc:
```json
{
  "nguoiViet": "bien-kich-1",
  "nguoiKiem": "kiem-chung-1",
  "cau": [
    {
      "canh": "<id cảnh>",
      "cue": 0,
      "text": "<chép nguyên văn câu>",
      "loai": "su-kien" | "truyen-thuyet" | "dan-chuyen",
      "nguon": "<URL có trong mục Nguồn của KE-HOACH.md nếu là su-kien hoặc truyen-thuyet>",
      "ketQua": "dat"
    }
  ]
}
```
Lưu ý quy định:
- `nguoiViet` ("bien-kich-1") và `nguoiKiem` ("kiem-chung-1") phải là hai tên khác nhau.
- `cau` phải có đủ 100% các câu trong `kichban.json`, không được sót câu nào.
- Các câu dẫn dắt cảm xúc, mở màn, chuyển cảnh mang tính triết lý, liên kết ghi `loai: "dan-chuyen"`, không cần trường `nguon`.
- Các câu nêu dữ kiện lịch sử (năm, địa danh, nhân vật, sự kiện, chính sách) ghi `loai: "su-kien"`, trường `nguon` PHẢI là URL chính xác đã có trong mục `## Nguồn` của `KE-HOACH.md`.
- Các câu liên quan đến truyền thuyết nỏ thần An Dương Vương, Mỵ Châu - Trọng Thủy ghi `loai: "truyen-thuyet"`, trường `nguon` là URL tương ứng trong `KE-HOACH.md`.
- `ketQua` ghi `"dat"`.
- Text phải khớp 100% nguyên văn với `c.text` trong `kichban.json`.

3. Sau khi ghi `kiem-chung.json`, chạy lệnh kiểm tra cổng máy:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban
   Kiểm tra cổng in ra:
   `✔ kich-ban (...)`
   `✔ Đạt: kich-ban`
   Nếu có bất kỳ lỗi nào, hãy sửa chính xác cho đến khi cổng in đạt.

4. Báo cáo kết quả và kết quả lệnh cổng về cho orchestrator tại `.agents/teamwork/worker_m1_kiem_chung/handoff.md`.
