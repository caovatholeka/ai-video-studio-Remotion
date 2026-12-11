# Task Assignment: M4 — Đạo diễn chương (khang-chien & ket-thuc)

## Role: Đạo diễn chương (khang-chien & ket-thuc)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c3\`
- Assigned Chapters:
  1. `khang-chien` (Cảnh: `c7-trung-nu-vuong-dinh-do-me-linh`, `c8-ma-vien-nam-chinh-lang-bac`, `c9-cam-khe-va-khi-tiet`) -> Tạo file `src/videos/hai-ba-trung/khung/khang-chien.json`
  2. `ket-thuc` (Cảnh: `c10-ket-thuc-tri-an-va-keu-goi`) -> Tạo file `src/videos/hai-ba-trung/khung/ket-thuc.json`

## Nhiệm vụ chi tiết:
1. Đọc kịch bản `src/videos/hai-ba-trung/kichban.json` (các cảnh `c7`, `c8`, `c9`, `c10`), lưu ý mốc thời gian `from`/`to` của từng cue và độ dài cảnh (`durationInFrames / fps`).
2. Tham khảo `src/videos/hai-ba-trung/phan-canh.json` để lấy đúng id nhân vật (`trungTrac`, `trungNhi`, `maVien`, `danChung`, `quanLinhHan`, `nghiaQuan`) và địa điểm (`kinhDoMeLinh`, `chienTruongLangBac`, `vungNuiCamKhe`, `songHatMon`, `khongGianToi`, `khongGianTuLieu`).
3. Soạn thảo `src/videos/hai-ba-trung/khung/khang-chien.json`:
   - Các khung có id: `k301`, `k302`, `k303`, v.v.
   - Mỗi cảnh bắt đầu từ `tu: 0`, khung sau nối tiếp khung trước, khung cuối kết thúc đúng thời lượng cảnh (`durationInFrames / fps`). Không hở, không chồng thời gian.
   - Khoảnh khắc đắt giá 3 tại `c9-cam-khe-va-khi-tiet` câu 2: `"Hai Bà Trưng tuẫn tiết nơi dòng Hát Giang bảo toàn khí tiết"`: BẮT BUỘC khung phủ câu này phải có `co: "can"` hoặc `co: "dacTa"` (hoặc `Artifact` / `tu-dung`, ví dụ Portrait cận cảnh Trưng Trắc - Trưng Nhị giữ trọn khí tiết hiên ngang, hoặc Establishing dòng sông Hát Giang bi tráng).
   - Quy tắc KN-028: Cung điện Mê Linh dùng địa điểm `kinhDoMeLinh` (cung điện Việt cổ), chiến trường Lãng Bạc dùng địa điểm `chienTruongLangBac` (sa trường đầm lầy hiểm trở, khói lửa).
   - Tỷ lệ khung cận/đặc tả toàn chương >= 25%.
   - Nhịp dựng 5-14 khung/phút.
   - Ít nhất 1 khung không phải mặt người (`Artifact`, `MapShot`, `Establishing`).
   - Ít nhất 3 mẫu khung khác nhau nếu chương >= 6 khung.
   - Chữ trên hình: Mọi con số/năm trên hình PHẢI CÓ TRONG LỜI ĐỌC (không tự bịa số/năm).
4. Soạn thảo `src/videos/hai-ba-trung/khung/ket-thuc.json`:
   - Cảnh `c10-ket-thuc-tri-an-va-keu-goi` (25.0s).
   - Các khung: `k401`, `k402`, v.v. (khoảng 3-4 khung), bao gồm tri ân Hai Bà Trưng, hình ảnh tượng đài / đền thờ, và khung kêu gọi Like & Subscribe.
   - Khung cuối kết thúc đúng thời lượng cảnh (25.0s).
5. Chạy kiểm tra cổng phân cảnh cho cả 2 chương:
   ```bash
   npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khang-chien
   npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ket-thuc
   ```
   Đảm bảo cả 2 lệnh đều thoát mã 0 (không có lỗi ✖).
6. Kết xuất ảnh khung để kiểm tra trực quan:
   ```bash
   npm run anh-khung -- hai-ba-trung --chuong=khang-chien
   npm run anh-khung -- hai-ba-trung --chuong=ket-thuc
   ```
   Mở ảnh ghép `khung-ghep-khang-chien.png` và `khung-ghep-ket-thuc.png` trong `out/hai-ba-trung/nhap/` tự kiểm tra.
7. Lập báo cáo `handoff.md` và thông báo cho orchestrator qua send_message.


## 2026-11-04T09:41:51Z
You are Chapter Director 3 (M4 — khang-chien & ket-thuc) for video `hai-ba-trung`.
Working directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c3\`
