# Tiến độ M6 · Âm thanh — bac-thuoc-khoi-dau

- Last visited: 2026-11-03T21:36:00Z
- Trạng thái: Cổng `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh` đã ĐẠT (✔ am-thanh). Đang chạy kiểm tra chuỗi bước M1 -> M6.

## Các bước thực hiện:
- [x] 1. Khảo sát kho nhạc (`npm run music:list`) và kho SFX (`src/kit/audio/sfx-library.json`, `node scripts/sfx/list.mjs`). Đã chọn 6 bản nhạc CC0 1.0 (a-dong-asianoriental2, cang-thang-tension, hung-trang-battle-theme-a, bi-trang-sad-orchestral-theme, a-dong-solemn-asian-string-melody-l, chien-thang-a-legend-will-rise-orchestra).
- [x] 2. Khảo sát kịch bản (`kichban.json`), các file phân cảnh khung (`khung/nha-trieu-va-nam-viet.json`, `nha-han-thon-tinh.json`, `chinh-sach-cai-tri.json`), và xác định 3 khoảnh khắc đắt giá (cảnh 4 C1: Triệu Đà khống chế Lạc tướng, cảnh 7 C2: Phiên Ngung thất thủ, cảnh 12 C3: Hai Bà Trưng tế cờ).
- [x] 3. Đọc mã kiểm tra của `scripts/kiem-video.mjs` (bước `am-thanh`) và `scripts/audio-mix-check.mjs`.
- [x] 4. Thiết lập `music` cho `kichban.json` (cấp video và từng cảnh cho toàn bộ 12 cảnh).
- [x] 5. Bố trí `sfx` cho toàn bộ các khung hình trong `khung/nha-trieu-va-nam-viet.json`, tinh chỉnh volume ở `khung/nha-han-thon-tinh.json` và `chinh-sach-cai-tri.json`. Đảm bảo 100% giữ nguyên vân tay hình ảnh (vanTay).
- [x] 6. Đã chạy `npm run mix -- bac-thuoc-khoi-dau`: 36/37 câu đạt `✔ rõ` (≥ 10 dB, cao nhất 30.7 dB), 1/37 câu `~ tạm` (9.4 dB tại cao trào khởi nghĩa, tỷ lệ 2.7% < 10% trần), 0 câu nền át giọng. Thấp nhất 9.4 dB, trung vị 19.9 dB.
- [x] 7. Đã chạy cổng riêng `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh` -> ✔ am-thanh, ✔ Đạt: am-thanh.
- [/] 8. Đang chạy kiểm tra chuỗi bước `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh`.
- [ ] 9. Hoàn thiện `handoff.md` và gửi tin nhắn báo cáo.
