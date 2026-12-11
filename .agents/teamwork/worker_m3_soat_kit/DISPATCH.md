## 2026-11-03T20:45:38Z
Bạn là Người Soát Kit độc lập (thuộc dây chuyền tự động day-chuyen M3, khác với Kỹ sư Kit).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M3 · Bộ nhận diện và kit, phần Soát kit)
- .agents/skills/bo-sung-kit/SKILL.md
- src/videos/bac-thuoc-khoi-dau/phan-canh.json (mục kitThieu)

Nhiệm vụ của bạn:
1. Mở và kiểm tra các ảnh xem thử đồ kit mới đã được render tại:
   - `out/bac-thuoc-khoi-dau/nhap/kit/trieuDa.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/hanVuDe.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/toDinh.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/haiBaTrung.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/ngoc-trai-cong-nap.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit-ghep.png`

2. Lập file `out/bac-thuoc-khoi-dau/nhap/soat-kit.json`:
   Cấu trúc chuẩn:
```json
{
  "nguoiLam": "ky-su-kit-1",
  "nguoiSoat": "soat-kit-1",
  "mon": [
    {
      "id": "trieuDa",
      "nhanRa": "dat",
      "thoiKy": "dat",
      "tiLe": "dat",
      "loi": "dat"
    },
    {
      "id": "hanVuDe",
      "nhanRa": "dat",
      "thoiKy": "dat",
      "tiLe": "dat",
      "loi": "dat"
    },
    {
      "id": "toDinh",
      "nhanRa": "dat",
      "thoiKy": "dat",
      "tiLe": "dat",
      "loi": "dat"
    },
    {
      "id": "haiBaTrung",
      "nhanRa": "dat",
      "thoiKy": "dat",
      "tiLe": "dat",
      "loi": "dat"
    },
    {
      "id": "ngoc-trai-cong-nap",
      "nhanRa": "dat",
      "thoiKy": "dat",
      "tiLe": "dat",
      "loi": "dat"
    }
  ]
}
```
Lưu ý quy tắc:
- `nguoiLam` và `nguoiSoat` phải là hai agent khác nhau.
- File `soat-kit.json` phải được ghi sau thời điểm tạo các ảnh png.
- Mỗi khóa trong mỗi món tương ứng với các tiêu chí của SOAT_KIT trong `scripts/lib/san.mjs` (`nhanRa`, `thoiKy`, `tiLe`, `loi`).

3. Chạy lệnh kiểm tra cổng máy:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kit
   Đảm bảo cổng in ra:
   `✔ kit (...)`
   `✔ Đạt: kit`
   Và kiểm tra chuỗi các bước:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit
   In ra `✔ Đạt: kich-ban, giong, nhan-dien, kit`.

4. Ghi báo cáo tại `.agents/teamwork/worker_m3_soat_kit/handoff.md` và nhắn tin thông báo kết quả.
