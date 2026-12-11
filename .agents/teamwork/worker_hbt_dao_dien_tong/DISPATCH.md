# Task Assignment: M3a (Đạo diễn tổng — Thiết kế bộ nhận diện & phan-canh.json)

## Role: Đạo diễn tổng (M3a)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\`
- Target Video: `hai-ba-trung`

## Nhiệm vụ chi tiết:
1. Đọc kỹ kịch bản `src/videos/hai-ba-trung/kichban.json`, tham khảo danh mục mẫu khung và địa điểm trong `src/kit/shots/mau.json` và `src/kit/characters/bust/costumes.ts`.
2. Khai báo vào `src/videos/hai-ba-trung/phan-canh.json`:
   - `nhanVat`: Tối thiểu 7-9 nhân vật:
     * `trungTrac`: costume `haiBaTrung` (đã có trong kit), tên "Trưng Trắc", vai "Thủ lĩnh khởi nghĩa, xưng vương đóng đô Mê Linh", >= 2 dấu hiệu nhận diện.
     * `trungNhi`: costume `trungNhi` (thêm vào kitThieu), tên "Trưng Nhị", vai "Em gái Trưng Trắc, dũng tướng cùng chỉ huy khởi nghĩa", >= 2 dấu hiệu nhận diện.
     * `thiSach`: costume `thiSach` (thêm vào kitThieu), tên "Thi Sách", vai "Lạc tướng Chu Diên, chồng Trưng Trắc, bị Tô Định hãm hại", >= 2 dấu hiệu nhận diện.
     * `toDinh`: costume `toDinh` (đã có trong kit), tên "Thái thú Tô Định", vai "Thái thú Giao Chỉ thời Đông Hán, tàn bạo tham lam", >= 2 dấu hiệu nhận diện.
     * `maVien`: costume `maVien` (thêm vào kitThieu), tên "Phục Ba tướng quân Mã Viện", vai "Đại tướng Đông Hán đem quân đàn áp cuộc khởi nghĩa", >= 2 dấu hiệu nhận diện.
     * `danChung`: costume `vnNongDan` (đã có trong kit), tên "Dân chúng Lạc Việt", vai "Nhân dân chịu áp bức bóc lột của nhà Hán", >= 2 dấu hiệu nhận diện.
     * `quanLinhHan`: costume `bacLinh` (đã có trong kit), tên "Quân lính Đông Hán", vai "Quân xâm lược đô hộ", >= 2 dấu hiệu nhận diện.
     * `nghiaQuan`: costume `lacTuong` hoặc costume phù hợp (đã có trong kit), tên "Nghĩa quân Mê Linh", vai "Lực lượng khởi nghĩa theo Hai Bà Trưng", >= 2 dấu hiệu nhận diện.
     Lưu ý: Mỗi nhân vật một trang phục khác nhau. Không được trùng costume trừ khi có `"coY": true`.
   - `diaDiem`:
     * BẮT BUỘC TUÂN THỦ QUY TẮC KN-028: Các nhà nước khác nhau phải có cung điện riêng. Không dùng chung một địa điểm "cung-dien".
     * Khai báo địa điểm phương Bắc: `kinhDoLacDuong` (place: `cung-dien`, time: `ngay`).
     * Khai báo phủ thái thú: `phuToDinh` (place: `thanh-co`, time: `ngay`).
     * Khai báo kinh đô Mê Linh: `kinhDoMeLinh` (place: `cung-dien-me-linh` -> đưa vào kitThieu, time: `ngay`).
     * Khai báo dòng sông Hát Môn: `songHatMon` (place: `ben-song`, time: `ngay`).
     * Khai báo chiến trường Lãng Bạc: `chienTruongLangBac` (place: `dam-lay-lang-bac` -> đưa vào kitThieu, time: `ngay`).
     * Khai báo căn cứ Cấm Khê: `vungNuiCamKhe` (place: `nui-cao`, time: `chieu`).
     * Khai báo làng quê: `langQueLacViet` (place: `lang-que`, time: `ngay`).
   - `kitThieu`:
     Khai báo đầy đủ các món cần bổ sung cho kỹ sư kit thi công:
     ```json
     [
       {
         "id": "trungNhi",
         "loai": "trang-phuc",
         "ten": "Trưng Nhị",
         "moTa": "Nữ tướng dũng mãnh, chiến bào đỏ son viền bạc, khăn chít đầu đỏ, nét mặt kiên định",
         "dungO": ["chương khoi-nghia", "chương khang-chien"]
       },
       {
         "id": "thiSach",
         "loai": "trang-phuc",
         "ten": "Lạc tướng Thi Sách",
         "moTa": "Quý tộc Lạc tướng Chu Diên, giáp đồng Đông Sơn hộ tâm kính, trâm cài tóc thủ lĩnh",
         "dungO": ["chương ach-do-ho"]
       },
       {
         "id": "maVien",
         "loai": "trang-phuc",
         "ten": "Mã Viện",
         "moTa": "Phục Ba tướng quân Đông Hán, thiết giáp hộ thân màu bạc thẫm viền vàng kim, mũ đâu mâu lông đỏ, chòm râu xám lão luyện",
         "dungO": ["chương khang-chien"]
       },
       {
         "id": "cung-dien-me-linh",
         "loai": "dia-diem",
         "ten": "Kinh đô Mê Linh",
         "moTa": "Điện vương Mê Linh kiến trúc Việt cổ cột gỗ mái ngói vảy cá, cờ đỏ sao vàng họa tiết chim Lạc",
         "dungO": ["chương khang-chien"]
       },
       {
         "id": "dam-lay-lang-bac",
         "loai": "dia-diem",
         "ten": "Chiến trường Lãng Bạc",
         "moTa": "Vùng đầm lầy sình lầy hiểm trở khói lửa sương mù dày đặc, lau sậy và bãi cọc sa trường",
         "dungO": ["chương khang-chien"]
       },
       {
         "id": "co-khoi-nghia",
         "loai": "hien-vat",
         "ten": "Cờ khởi nghĩa Mê Linh",
         "moTa": "Lá đại kỳ thêu chữ thề Hát Môn và biểu tượng chim Lạc trên nền gấm đỏ thắm",
         "dungO": ["chương khoi-nghia"]
       }
     ]
     ```
3. Chạy kiểm tra cổng máy M3a:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=nhan-dien
   ```
   Đảm bảo in `✔ Đạt: nhan-dien`.
4. Lập báo cáo `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T09:09:48Z
[Message] timestamp=2026-11-04T09:09:48Z sender=f7d8615f-7e5e-4f76-8dcc-7f5c6d231246 priority=MESSAGE_PRIORITY_HIGH content=You are the General Visual Director (Đạo diễn tổng - M3a) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M3 section and KN-028 rule)
- `.agents/skills/dao-dien-hinh-anh/SKILL.md`
- `AGENTS.md`

Your tasks:
1. Examine `src/videos/hai-ba-trung/kichban.json` and existing catalog in `src/kit/shots/mau.json` and `src/kit/characters/bust/costumes.ts`.
2. Populate `src/videos/hai-ba-trung/phan-canh.json` with `nhanVat`, `diaDiem`, and `kitThieu` following KN-028 (distinct palaces for different states, distinct battlefield, unique costumes).
3. Run `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` and verify it prints `✔ Đạt: nhan-dien`.
4. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
