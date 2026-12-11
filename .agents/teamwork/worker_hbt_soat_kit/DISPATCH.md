# Task Assignment: M3c (Soát kit độc lập — Thẩm định 6 món kitThieu)

## Role: Soát kit (M3c)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_soat_kit\`
- Target Video: `hai-ba-trung`
- Người làm kit (nguoiLam): `worker_hbt_ky_su_kit`
- Người soát kit (nguoiSoat): `worker_hbt_soat_kit`

## Nhiệm vụ chi tiết:
1. Xem các ảnh kết xuất mẫu kit trong `out/hai-ba-trung/nhap/kit/*.png` và ảnh ghép `out/hai-ba-trung/nhap/kit-ghep.png`.
2. Đánh giá từng món theo 4 tiêu chí chuẩn của `SOAT_KIT` (`scripts/lib/san.mjs`):
   - `nhanRa`: Nhìn là nhận ra đúng thứ được yêu cầu.
   - `thoiKy`: Đúng bối cảnh thời kỳ lịch sử Lạc Việt / Đông Hán, không lẫn lộn kiến trúc/trang phục.
   - `tiLe`: Tỉ lệ, nét vẽ, bảng màu cùng phong cách với kit gốc.
   - `loi`: Không lỗi vẽ, không mảng hở, không chồng sai lớp.
3. Tạo file `out/hai-ba-trung/nhap/soat-kit.json` (định dạng UTF-8):
   ```json
   {
     "nguoiLam": "worker_hbt_ky_su_kit",
     "nguoiSoat": "worker_hbt_soat_kit",
     "mon": [
       { "id": "trungNhi", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
       { "id": "thiSach", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
       { "id": "maVien", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
       { "id": "cung-dien-me-linh", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
       { "id": "dam-lay-lang-bac", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
       { "id": "co-khoi-nghia", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" }
     ]
   }
   ```
4. Chạy kiểm tra cổng M3b:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=kit
   ```
   Yêu cầu: Lệnh in `✔ Đạt: kit`.
5. Chạy hồi quy lại cổng `nhan-dien`:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=nhan-dien
   ```
6. Viết `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T09:33:39Z
You are the Independent Kit Quality Auditor (Soát kit - M3c) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_soat_kit\`
