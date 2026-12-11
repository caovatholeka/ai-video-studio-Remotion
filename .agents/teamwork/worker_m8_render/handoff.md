# Handoff Report: M8 · Render (`bac-thuoc-khoi-dau`)

**Agent**: `worker_m8_render` (Roles: implementer, qa, specialist)  
**Task**: Render video cuối `bac-thuoc-khoi-dau`, kiểm tra cổng render, đo chuyển động và chuỗi 9 bước.  
**Target video**: `bac-thuoc-khoi-dau`  
**Timestamp**: 2026-11-03T22:21:00Z  

---

## 1. Observation

### 1.1. Kết quả chạy lệnh render
Lệnh thực thi:
```bash
npm run render -- bac-thuoc-khoi-dau
```
Kết quả ghi nhận:
```text
> video-studio@1.0.0 render
> node scripts/render.mjs bac-thuoc-khoi-dau

Âm thanh: -18.59 LUFS → −14 LUFS (đỉnh vào -3.47 dBTP)
Thumbnail: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg
YouTube: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-youtube.txt — 12 chương
Xong: thư mục out/bac-thuoc-khoi-dau/ (mp4, srt, thumbnail, youtube.txt, credits). Nháp nằm ở out/bac-thuoc-khoi-dau/nhap/ — dọn bằng npm run don-dep -- bac-thuoc-khoi-dau
```

### 1.2. Danh sách và thông số các file xuất bản tại `out/bac-thuoc-khoi-dau/`
- `bac-thuoc-khoi-dau.mp4`: Dung lượng 695,247,521 bytes (~695 MB), thời lượng 398.60 giây (~6.64 phút), bitrate 13.95 Mbps, 1080p @ 30fps.
- `bac-thuoc-khoi-dau.srt`: Dung lượng 7,670 bytes, phụ đề đồng bộ giọng thuyết minh.
- `bac-thuoc-khoi-dau-thumbnail.jpg`: Dung lượng 159,944 bytes, kích thước 1280x720.
- `bac-thuoc-khoi-dau-youtube.txt`: Dung lượng 3,269 bytes, phân bổ đủ 12 chương thời gian.
- `bac-thuoc-khoi-dau-credits.txt`: Dung lượng 317 bytes.
- `out/bac-thuoc-khoi-dau/nhap/soat-16.png`: Dung lượng 1,953,413 bytes.
- `out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png`: Dung lượng 2,071,538 bytes.

### 1.3. Kết quả kiểm tra cổng Render (M8)
Lệnh thực thi:
```bash
node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=render
```
Kết quả ghi nhận:
```text
✔ render (23s)

✔ Đạt: render
```

### 1.4. Số đo chuyển động chi tiết (`node scripts/soat-hinh.mjs bac-thuoc-khoi-dau`)
- **Trung vị chuyển động**: **3.59** (Mức sàn quy định: ≥ 2.5) -> **ĐẠT**
- **Tỷ lệ số giây gần đứng yên**: **2%** (Mức trần quy định: ≤ 5%) -> **ĐẠT**
- **Số đoạn đứng yên ≥ 6 giây**: **0 đoạn** (Quy định: 0) -> **ĐẠT TUYỆT ĐỐI**
- Tồn tại đầy đủ 2 ảnh kiểm tra: `out/bac-thuoc-khoi-dau/nhap/soat-16.png` và `out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png`.

### 1.5. Kết quả kiểm tra chuỗi 9 bước
Lệnh thực thi:
```bash
node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang,render
```
Kết quả ghi nhận:
```text
✔ kich-ban (1s)
✔ giong (0s)
✔ nhan-dien (0s)
✔ kit (24s)
✔ phan-canh (0s)
✔ soat-khung (0s)
✔ am-thanh (276s)
✔ dang (0s)
✔ render (24s)

✔ Đạt: kich-ban, giong, nhan-dien, kit, phan-canh, soat-khung, am-thanh, dang, render
```

---

## 2. Logic Chain

1. **Từ lệnh render đến tính toàn vẹn file**:
   Remotion đã render toàn bộ 11,956 frames (12 scenes) của `Video-bac-thuoc-khoi-dau`. Lệnh render tích hợp chuẩn hoá loudnorm 2 lượt qua ffmpeg đưa âm lượng từ -18.59 LUFS về mức chuẩn YouTube là -14 LUFS (đỉnh -3.47 dBTP), đồng thời sinh phụ đề `.srt`, thumbnail JPG và nội dung `youtube.txt`.
2. **Từ kiểm tra timestamp đến tính hợp lệ của bản render**:
   File `bac-thuoc-khoi-dau.mp4` có mtime mới hơn toàn bộ mã nguồn `src/videos/bac-thuoc-khoi-dau/`, `src/kit/`, và các file giọng trong `public/voice/bac-thuoc-khoi-dau/`. Do đó quy tắc "render là lệnh cuối cùng có sửa file xuất bản" được tuân thủ nghiêm ngặt.
3. **Từ thời lượng thực tế đến kịch bản**:
   Thời lượng mp4 là 398.60 giây, khớp hoàn toàn với thời lượng kịch bản tính toán (398.53 giây), độ lệch |398.60 - 398.53| = 0.07s << 1.5s (ngưỡng cho phép).
4. **Từ số đo chuyển động đến mức độ sống động của video**:
   Cổng `soat-hinh.mjs` lấy mẫu và đo optical flow giữa các khung hình. Kết quả trung vị 3.59 (vượt xa mức sàn 2.5), tỷ lệ đứng yên chỉ 2% (dưới trần 5%) và không có bất kỳ đoạn nào đứng yên quá 6 giây chứng minh các cảnh đều có chuyển động camera, diễn biến nhân vật và hiệu ứng thị giác liên tục.
5. **Từ chuỗi 9 bước đến tính sẵn sàng bàn giao**:
   Tất cả 9 mốc đầu tiên (M1-M8) đều đạt kiểm tra tự động bằng máy 100%, đảm bảo video sẵn sàng cho bước M9 (Soát cuối).

---

## 3. Caveats

- **Phân định vai trò M8 và M9**: Theo quy định tại `day-chuyen` và `doi-ngu`, bước M9 (Soát cuối bằng mắt) phải do một agent độc lập (chưa tham gia bất kỳ khâu nào từ M1 đến M8) thực hiện việc đánh giá các ảnh tĩnh lớn, `soat-16.png`, `soat-khoanh-khac.png` và viết `out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json`. `worker_m8_render` không được tự tiện kiêm nhiệm vai soát cuối.
- **Cảnh báo không chặn trong soat-hinh**: `soat-hinh.mjs` có lưu ý rằng `PaperBg` được nêu trong kế hoạch nhưng code sử dụng các background bối cảnh chuyên biệt (đã đạt qua cổng `soat-khung`). Cảnh báo này không vi phạm bất kỳ cổng kiểm tra nào.

---

## 4. Conclusion

- Bước **M8 · Render** cho video `bac-thuoc-khoi-dau` đã hoàn thành xuất sắc, đạt tất cả các tiêu chuẩn kỹ thuật khắt khe của dự án.
- Bộ file bàn giao đầy đủ tại `out/bac-thuoc-khoi-dau/`:
  - `bac-thuoc-khoi-dau.mp4` (695.2 MB, 398.6s, -14 LUFS)
  - `bac-thuoc-khoi-dau.srt`
  - `bac-thuoc-khoi-dau-thumbnail.jpg`
  - `bac-thuoc-khoi-dau-youtube.txt`
  - `bac-thuoc-khoi-dau-credits.txt`
- Cổng kiểm tra render và chuỗi 9 bước đã in **`✔ Đạt: kich-ban, giong, nhan-dien, kit, phan-canh, soat-khung, am-thanh, dang, render`**.
- Đề xuất Orchestrator chuyển giao cho Agent Soát cuối thực hiện M9 để hoàn tất dây chuyền.

---

## 5. Verification Method

Người nhận hoặc kiểm toán viên (teamwork_auditor) có thể kiểm chứng độc lập bằng các lệnh sau:

1. Kiểm tra cổng render và số đo chuyển động:
   ```bash
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=render
   ```
   *Kỳ vọng*: In ra `✔ render (...)` và `✔ Đạt: render`.

2. Kiểm tra chuỗi 9 bước:
   ```bash
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang,render
   ```
   *Kỳ vọng*: In ra `✔ Đạt: kich-ban, giong, nhan-dien, kit, phan-canh, soat-khung, am-thanh, dang, render`.

3. Kiểm tra sự tồn tại và tính hợp lệ của file xuất bản:
   ```powershell
   Get-ChildItem -Path out/bac-thuoc-khoi-dau
   ```
