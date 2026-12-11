# Project: Khởi Đầu 1.000 Năm Bắc Thuộc (bac-thuoc-khoi-dau)

## Architecture
- Video: `bac-thuoc-khoi-dau`
- Genre: `lich-su` (Lịch sử)
- Target Duration: ~450 giây (7.5 phút, khoảng 420–480 giây)
- Pipeline Architecture: Automated Pipeline (`day-chuyen` M0 → M9)
- Data Flow:
  - M0: Khởi tạo dự án (`npm run new`) & `DE-BAI.md`
  - M1: Nghiên cứu nguồn (`KE-HOACH.md`), biên kịch (`kichban.json`), kiểm chứng đối chiếu câu trích (`kiem-chung.json`) → Gate `kich-ban`
  - M2: Giọng đọc thuyết minh TTS (`gen-voice`), căn phụ đề, CER check → Gate `giong`
  - M3: Đạo diễn tổng (`phan-canh.json`), kỹ sư kit bổ sung kit dùng chung (`src/kit/`), duyệt kit (`soat-kit.json`) → Gates `nhan-dien`, `kit`
  - M4: Đạo diễn phân cảnh từng chương (`khung/<chuong>.json`) → Gate `phan-canh`
  - M5: Soát khung độc lập từng chương (`soat-khung/<chuong>.json`) → Gate `soat-khung`
  - M6: Thiết kế âm thanh & kiểm tra mix (giọng nổi hơn nền ≥ 10 dB) → Gate `am-thanh`
  - M7: Xuất bản YouTube (`thumbnail.tsx`, `youtube.json`) → Gate `dang`
  - M8: Render video cuối (`out/<slug>/<slug>.mp4`, `soat-hinh`) → Gate `render`
  - M9: Soát cuối độc lập (`soat-cuoi.json`) và nghiệm thu 10 bước (`npm run kiem-video`)

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Khởi tạo dự án & Đề bài | Tạo scaffold `bac-thuoc-khoi-dau`, lập `DE-BAI.md` | M0 | ORIGINAL_REQUEST R1 |
| 2 | Nghiên cứu nguồn tư liệu | Tìm link thật, đối chiếu câu trích nguyên văn vào `KE-HOACH.md` | M1 | ORIGINAL_REQUEST R1 |
| 3 | Biên kịch lịch sử | Lập `kichban.json` 450s, ≥3 khoảnh khắc đắt giá, 3-4 chương 90-200s | M1 | ORIGINAL_REQUEST R1 |
| 4 | Kiểm chứng kịch bản | Đối chiếu từng câu trong `kiem-chung.json` đạt cổng `kich-ban` | M1 | ORIGINAL_REQUEST R1 |
| 5 | Giọng đọc & Phụ đề | Chạy `gen-voice --rut-canh`, CER ≤ 0.08, đạt cổng `giong` | M2 | ORIGINAL_REQUEST R2 |
| 6 | Nhận diện & Kit thiếu | Đạo diễn tổng lập `phan-canh.json` (nhanVat, diaDiem, kitThieu) đạt cổng `nhan-dien` | M3 | ORIGINAL_REQUEST R2 |
| 7 | Bổ sung kit dùng chung | Kỹ sư kit thêm đồ dùng chung vào `src/kit/`, kiểm tra `kiem-kit` và duyệt `soat-kit.json` | M3 | ORIGINAL_REQUEST R2 |
| 8 | Đạo diễn phân cảnh chương | Dựng khung chi tiết từng chương `khung/<chuong>.json`, tỷ lệ cận ≥25%, đạt cổng `phan-canh` | M4 | ORIGINAL_REQUEST R3 |
| 9 | Soát khung độc lập | Soát từng ảnh khung vào `soat-khung/<chuong>.json`, đạt cổng `soat-khung` | M5 | ORIGINAL_REQUEST R3 |
| 10 | Thiết kế âm thanh & SFX | Gán SFX & nhạc nền, đo mix giọng nổi hơn nền ≥ 10 dB, đạt cổng `am-thanh` | M6 | ORIGINAL_REQUEST R4 |
| 11 | Xuất bản YouTube | Thiết kế thumbnail và metadata `youtube.json`, đạt cổng `dang` | M7 | ORIGINAL_REQUEST R4 |
| 12 | Render & Kiểm tra chuyển động | Xuất mp4, srt, đo chuyển động qua `soat-hinh`, đạt cổng `render` | M8 | ORIGINAL_REQUEST R4 |
| 13 | Soát cuối & Nghiệm thu | Soát cuối độc lập `soat-cuoi.json`, kiểm tra 10 cổng, lập báo cáo nghiệm thu | M9 | ORIGINAL_REQUEST R4 |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M0 | Khởi tạo dự án | `npm run new -- bac-thuoc-khoi-dau lich-su ...`, `DE-BAI.md` | none | DONE |
| M1 | Kịch bản & Nghiên cứu | `KE-HOACH.md`, `kichban.json`, `kiem-chung.json` | M0 | DONE |
| M2 | Giọng đọc & Phụ đề | TTS `gen-voice`, kiểm tra phát âm CER | M1 | DONE |
| M3 | Nhận diện & Kit | Khai báo nhận diện, bổ sung kit dùng chung, duyệt kit | M2 | DONE |
| M4 | Đạo diễn phân cảnh | Chi tiết từng chương `khung/<chuong>.json` | M3 | DONE |
| M5 | Soát khung hình | Soát độc lập từng khung hình `soat-khung/` | M4 | DONE |
| M6 | Âm thanh | Bố trí SFX, nhạc nền, kiểm âm mix | M5 | DONE |
| M7 | Đăng YouTube | `thumbnail.tsx`, `youtube.json` | M6 | DONE |
| M8 | Render video | `npm run render`, đo chuyển động | M7 | DONE |
| M9 | Soát cuối & Nghiệm thu | Soát cuối độc lập, báo cáo hoàn thành dây chuyền | M8 | DONE |

## Code Layout
- `src/videos/bac-thuoc-khoi-dau/`: Chứa kịch bản, kế hoạch, phân cảnh, khung, thumbnail
- `src/kit/`: Bộ công cụ dùng chung (characters, scenery, audio, shots, props)
- `out/bac-thuoc-khoi-dau/`: Video xuất bản, phụ đề, thumbnail, metadata YouTube, báo cáo
- `out/bac-thuoc-khoi-dau/nhap/`: Ảnh soát, file JSON soát
