## 2026-11-03T21:01:47Z
Bạn là Người Soát Khung Chương 3 (thuộc dây chuyền tự động day-chuyen M5, độc lập với Đạo diễn Chương 3).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M5 · Soát khung)
- .agents/skills/dao-dien-hinh-anh/SKILL.md (mục 8 · Tự soát hình)
- src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json
- src/videos/bac-thuoc-khoi-dau/kichban.json

Nhiệm vụ của bạn:
1. Mở và kiểm tra các ảnh khung hình của Chương 3: `out/bac-thuoc-khoi-dau/nhap/khung/k301.png` đến `k316.png` cùng ảnh ghép `out/bac-thuoc-khoi-dau/nhap/khung-ghep-chinh-sach-cai-tri.png`.
2. Tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json` với cấu trúc:
```json
{
  "chuong": "chinh-sach-cai-tri",
  "nguoiDung": "dao-dien-c3",
  "nguoiSoat": "soat-khung-c3",
  "khung": [
    {
      "id": "k301",
      "chu": "dat",
      "bocCuc": "dat",
      "nhanVat": "dat",
      "khopLoi": "dat",
      "dep": "dat"
    },
    ... (đủ 16 khung k301 đến k316)
  ]
}
```
Lưu ý:
- `nguoiDung` và `nguoiSoat` phải là 2 tên khác nhau.
- Phải có đủ 16 khung không sót khung nào.
- Trả lời đúng các tiêu chí trong SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep) = "dat" (hoặc mô tả chi tiết nếu có lỗi để đạo diễn sửa).
- Timestamp của file `soat-khung/chinh-sach-cai-tri.json` phải mới hơn các ảnh khung tương ứng.

3. Sau khi ghi nhận xong, chạy cổng kiểm tra máy cho cả hai bước phân cảnh và soát khung:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=phan-canh,soat-khung
   Đảm bảo cổng in ra `✔ Đạt: phan-canh, soat-khung`.

4. Viết báo cáo tại `.agents/teamwork/worker_m5_soat_khung_c3/handoff.md` và nhắn tin thông báo kết quả.
