## 2026-11-03T21:01:32Z
Bạn là Người Soát Khung Chương 1 (thuộc dây chuyền tự động day-chuyen M5, độc lập với Đạo diễn Chương 1).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M5 · Soát khung)
- .agents/skills/dao-dien-hinh-anh/SKILL.md (mục 8 · Tự soát hình)
- src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json
- src/videos/bac-thuoc-khoi-dau/kichban.json

Nhiệm vụ của bạn:
1. Mở và kiểm tra các ảnh khung hình của Chương 1: `out/bac-thuoc-khoi-dau/nhap/khung/k101.png` đến `k117.png` cùng ảnh ghép `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png`.
2. Tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` với cấu trúc:
```json
{
  "chuong": "nha-trieu-va-nam-viet",
  "nguoiDung": "dao-dien-c1",
  "nguoiSoat": "soat-khung-c1",
  "khung": [
    {
      "id": "k101",
      "chu": "dat",
      "bocCuc": "dat",
      "nhanVat": "dat",
      "khopLoi": "dat",
      "dep": "dat"
    },
    ... (đủ 17 khung k101 đến k117)
  ]
}
```
Lưu ý:
- `nguoiDung` và `nguoiSoat` phải là 2 tên khác nhau.
- Phải có đủ 17 khung không sót khung nào.
- Trả lời đúng các tiêu chí trong SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep) = "dat" (hoặc mô tả chi tiết nếu có lỗi để đạo diễn sửa).
- Timestamp của file `soat-khung/nha-trieu-va-nam-viet.json` phải mới hơn các ảnh khung tương ứng.

3. Viết báo cáo tại `.agents/teamwork/worker_m5_soat_khung_c1/handoff.md` và nhắn tin thông báo kết quả.
