# Project: Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc (Năm 40–43)

## Architecture & Conventions
- Video slug: `hai-ba-trung`
- Genre: `lich-su` (Lịch sử)
- Motif: Sử thi hào hùng
- Target duration: 450s (7.5 phút, cho phép 420-480s, dung sai ±15%)
- Pipeline: Day-chuyen tự động (M0 -> M9)
- Directory layout:
  - Video code: `src/videos/hai-ba-trung/`
  - Output files: `out/hai-ba-trung/`
  - Kit shared components: `src/kit/`

## Milestones & Gates
| # | Milestone | Role (Maker) | Role (Reviewer) | Gate Command | Status |
|---|-----------|--------------|-----------------|--------------|--------|
| M0 | Khởi tạo dự án & DE-BAI.md | worker_hbt_bien_kich | N/A | File inspection | DONE |
| M1 | Nghiên cứu, Kịch bản & Kiểm chứng | worker_hbt_bien_kich | worker_hbt_kiem_chung | `npm run kiem-video -- hai-ba-trung --buoc=kich-ban` | DONE |
| M2 | Giọng thuyết minh & căn phụ đề | worker_hbt_giong | Automated CER/silence check | `npm run kiem-video -- hai-ba-trung --buoc=giong` | DONE |
| M3 | Bộ nhận diện & Kỹ sư kit | worker_hbt_ky_su_kit | worker_hbt_soat_kit | `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` & `--buoc=kit` | DONE |
| M4 | Đạo diễn phân cảnh từng chương | worker_hbt_m4_c* | Chapter Reviewers | `npm run kiem-video -- hai-ba-trung --buoc=phan-canh` | DONE |
| M5 | Soát khung hình độc lập | Chapter Reviewers | Independent frame check | `npm run kiem-video -- hai-ba-trung --buoc=soat-khung` | DONE |
| M6 | Âm thanh & Nhạc nền | worker_hbt_m6_am_thanh | Mix & LUFS check | `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` | DONE |
| M7 | Xuất bản YouTube | worker_hbt_m7_dang_youtube | YouTube validation | `npm run kiem-video -- hai-ba-trung --buoc=dang` | DONE |
| M8 | Render video & Đo chuyển động | worker_hbt_m8_render_2 | Motion score & stillness check | `npm run kiem-video -- hai-ba-trung --buoc=render` | DONE |
| M9 | Soát cuối & Nghiệm thu 10 bước | worker_hbt_m9_soat_cuoi | Final audit | `npm run kiem-video -- hai-ba-trung` (in ✔ ĐẠT ĐỦ 10 BƯỚC) | PLANNED |
| M10 | Dọn dẹp nháp | worker_hbt_m10_don_dep | Clean check | `npm run don-dep -- hai-ba-trung --xoa` | PLANNED |
