## 2026-11-03T21:01:39Z
Sender: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
Content:
Bạn là Người Soát Khung Chương 2 (thuộc dây chuyền tự động day-chuyen M5, độc lập với Đạo diễn Chương 2).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M5 · Soát khung)
- .agents/skills/dao-dien-hinh-anh/SKILL.md (mục 8 · Tự soát hình)
- src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json
- src/videos/bac-thuoc-khoi-dau/kichban.json

Nhiệm vụ của bạn:
1. Mở và kiểm tra các ảnh khung hình của Chương 2: `out/bac-thuoc-khoi-dau/nhap/khung/k201.png` đến `k216.png` cùng ảnh ghép `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-han-thon-tinh.png`.
2. Tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` với cấu trúc:
```json
{
  "chuong": "nha-han-thon-tinh",
  "nguoiDung": "dao-dien-c2",
  "nguoiSoat": "soat-khung-c2",
  "khung": [
    {
      "id": "k201",
      "chu": "dat",
      "bocCuc": "dat",
      "nhanVat": "dat",
      "khopLoi": "dat",
      "dep": "dat"
    },
    ... (đủ 16 khung k201 đến k216)
  ]
}
```
Lưu ý:
- `nguoiDung` và `nguoiSoat` phải là 2 tên khác nhau.
- Phải có đủ 16 khung không sót khung nào.
- Trả lời đúng các tiêu chí trong SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep) = "dat" (hoặc mô tả chi tiết nếu có lỗi để đạo diễn sửa).
- Timestamp của file `soat-khung/nha-han-thon-tinh.json` phải mới hơn các ảnh khung tương ứng.

3. Viết báo cáo tại `.agents/teamwork/worker_m5_soat_khung_c2/handoff.md` và nhắn tin thông báo kết quả.
