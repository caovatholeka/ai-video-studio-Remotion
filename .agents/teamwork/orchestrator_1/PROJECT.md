# Project: Bà Triệu và Cuộc Khởi Nghĩa Năm 248 (ba-trieu-khoi-nghia)

## Architecture
- Video slug: `ba-trieu-khoi-nghia`
- Genre: `lich-su` (Lịch sử)
- Target Duration: ~390 giây (6.5 phút, cho phép dao động trong khung 5–8 phút: 330–450 giây)
- Pipeline Architecture: Automated Pipeline (`day-chuyen` M0 → M9) theo `.agents/skills/day-chuyen/SKILL.md`
- Data Flow:
  - M0: Khởi tạo dự án (`npm run new`) & `DE-BAI.md`
  - M1: Nghiên cứu nguồn (`KE-HOACH.md`), biên kịch (`kichban.json`), kiểm chứng đối chiếu câu trích (`kiem-chung.json`) → Gate `kich-ban`
  - M2: Giọng đọc thuyết minh TTS (`gen-voice --rut-canh`), căn phụ đề, CER check → Gate `giong`
  - M3: Đạo diễn tổng (`phan-canh.json`), kỹ sư kit bổ sung kit dùng chung (`src/kit/`), duyệt kit (`soat-kit.json`) → Gates `nhan-dien`, `kit`, `kiem-kit`
  - M4: Đạo diễn phân cảnh từng chương (`khung/<chuong>.json`) → Gate `phan-canh`
  - M5: Soát khung độc lập từng chương (`soat-khung/<chuong>.json`) → Gate `soat-khung`
  - M6: Thiết kế âm thanh & kiểm tra mix (giọng nổi hơn nền ≥ 10 dB) → Gate `am-thanh`
  - M7: Xuất bản YouTube (`thumbnail.tsx`, `youtube.json`) → Gate `dang`
  - M8: Render video cuối (`out/<slug>/<slug>.mp4`, `soat-hinh`) → Gate `render`
  - M9: Soát cuối độc lập (`soat-cuoi.json`) và nghiệm thu 10 bước (`npm run kiem-video`)
  - M10: Dọn dẹp nháp (`npm run don-dep -- <slug> --xoa`)

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Khởi tạo dự án & Đề bài | Tạo scaffold `ba-trieu-khoi-nghia`, lập `DE-BAI.md` | M0 | ORIGINAL_REQUEST R1 |
| 2 | Nghiên cứu nguồn sử liệu | Nguồn chính thống ĐVSKTT, Cương Mục, link thật, trích dẫn chuẩn vào `KE-HOACH.md` | M1 | ORIGINAL_REQUEST R2 |
| 3 | Biên kịch lịch sử | Kịch bản 390s, Intro hook (15-25s), 3-4 chương với >=3 khoảnh khắc đắt giá, Outro kêu gọi Subscribe | M1 | ORIGINAL_REQUEST R2 |
| 4 | Kiểm chứng kịch bản | Đối chiếu từng câu trong `kiem-chung.json` đạt cổng `kich-ban` | M1 | ORIGINAL_REQUEST R2 |
| 5 | Giọng đọc & Phụ đề | Chạy `gen-voice --rut-canh`, kiểm tra CER <= 0.08, đạt cổng `giong` | M2 | ORIGINAL_REQUEST R4 |
| 6 | Nhận diện & Kit thiếu | Đạo diễn tổng lập `phan-canh.json` (nhanVat, diaDiem, kitThieu) đạt cổng `nhan-dien` | M3 | ORIGINAL_REQUEST R3 |
| 7 | Bổ sung kit dùng chung | Kỹ sư kit thêm bối cảnh Cửu Chân/Núi Nưa, Bà Triệu giáp vàng/guốc ngà/voi chiến, quân Đông Ngô, vũ khí cổ; `kiem-kit` đạt | M3 | ORIGINAL_REQUEST R3 |
| 8 | Soát kit độc lập | Chuyên viên soát kit duyệt ảnh kit mới vào `soat-kit.json`, đạt cổng `kit` | M3 | ORIGINAL_REQUEST R3 |
| 9 | Đạo diễn phân cảnh chương | Dựng khung chi tiết từng chương `khung/<chuong>.json`, tỷ lệ cận >=25%, đạt cổng `phan-canh` | M4 | ORIGINAL_REQUEST R1, R3 |
| 10 | Soát khung độc lập | Soát từng ảnh khung vào `soat-khung/<chuong>.json`, đạt cổng `soat-khung` | M5 | ORIGINAL_REQUEST R1 |
| 11 | Thiết kế âm thanh & SFX | Bố trí tiếng voi rống, gươm giáo, sấm sét, trống trận, kiểm âm mix >=10dB, đạt cổng `am-thanh` | M6 | ORIGINAL_REQUEST R4 |
| 12 | Xuất bản YouTube | Thiết kế thumbnail và metadata `youtube.json`, đạt cổng `dang` | M7 | ORIGINAL_REQUEST R4 |
| 13 | Render & Kiểm tra chuyển động | Xuất mp4, srt, đo chuyển động qua `soat-hinh`, đạt cổng `render` | M8 | ORIGINAL_REQUEST R4 |
| 14 | Soát cuối & Nghiệm thu | Soát cuối độc lập `soat-cuoi.json`, kiểm tra 10 cổng đạt ✔ ĐẠT ĐỦ 10 BƯỚC, lập báo cáo nghiệm thu | M9 | ORIGINAL_REQUEST R1, AC |
| 15 | Dọn dẹp nháp | Chạy `npm run don-dep -- <slug> --xoa` dọn dẹp nháp giải phóng đĩa | M10 | ORIGINAL_REQUEST R4, AC |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M0 | Khởi tạo dự án | `npm run new -- ba-trieu-khoi-nghia lich-su ...`, `DE-BAI.md` | none | DONE |
| M1 | Kịch bản & Nghiên cứu | `KE-HOACH.md`, `kichban.json`, `kiem-chung.json` | M0 | DONE |
| M2 | Giọng đọc & Phụ đề | TTS `gen-voice`, kiểm tra phát âm CER | M1 | DONE |
| M3 | Nhận diện & Kit | Khai báo nhận diện, bổ sung kit dùng chung, duyệt kit | M2 | DONE |
| M4 | Đạo diễn phân cảnh | Chi tiết từng chương `khung/<chuong>.json` | M3 | PLANNED |
| M5 | Soát khung hình | Soát độc lập từng khung hình `soat-khung/` | M4 | PLANNED |
| M6 | Âm thanh | Bố trí SFX, nhạc nền, kiểm âm mix | M5 | PLANNED |
| M7 | Đăng YouTube | `thumbnail.tsx`, `youtube.json` | M6 | PLANNED |
| M8 | Render video | `npm run render`, đo chuyển động | M7 | PLANNED |
| M9 | Soát cuối & Nghiệm thu | Soát cuối độc lập, kiểm tra 10 cổng, xuất báo cáo | M8 | PLANNED |
| M10 | Dọn dẹp | Dọn sạch thư mục `out/ba-trieu-khoi-nghia/nhap/` | M9 | PLANNED |

## Code Layout
- `src/videos/ba-trieu-khoi-nghia/`: Chứa kịch bản, kế hoạch, phân cảnh, khung, thumbnail
- `src/kit/`: Bộ công cụ dùng chung (characters, scenery, audio, shots, props)
- `out/ba-trieu-khoi-nghia/`: Video xuất bản, phụ đề, thumbnail, metadata YouTube, báo cáo
- `out/ba-trieu-khoi-nghia/nhap/`: Ảnh soát, file JSON soát
