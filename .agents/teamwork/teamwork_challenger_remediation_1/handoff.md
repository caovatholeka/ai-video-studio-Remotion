# BÁO CÁO NGHIỆM THU ADVERSARIAL CHALLENGER (REMEDIATION VERIFICATION)

**Tác giả**: Empirical Challenger (`teamwork_challenger_remediation_1`)  
**Mục tiêu**: Kiểm thử thực chứng độc lập và đối kháng (adversarial stress testing) tính lũy biến (idempotency) của toàn bộ pipeline `npm run kiem-video -- bac-thuoc-khoi-dau`, cơ chế bộ nhớ đệm (caching) của `scripts/soat-hinh.mjs`, hoạt động của cờ `--force`, và hành vi tái sinh tệp khi bị xóa.  
**Phán quyết**: **`APPROVE`**  
**Loại bàn giao**: Hard Handoff (Hoàn tất 100%)

---

## 1. Observation (Quan sát thực tế độc lập)

### 1.1. Kiểm thử tính lũy biến (Consecutive Pipeline Runs)
Chạy 2 lần liên tiếp toàn bộ 10 bước của pipeline `npm run kiem-video -- bac-thuoc-khoi-dau`:

- **Lần chạy 1 (Task-72)**:
  ```text
  > video-studio@1.0.0 kiem-video
  > node scripts/kiem-video.mjs bac-thuoc-khoi-dau

  ✔ kich-ban (3s)
  ✔ giong (0s)
  ✔ nhan-dien (0s)
  ✔ kit (179s)
  ✔ phan-canh (0s)
  ✔ soat-khung (0s)
  ✔ am-thanh (391s)
  ✔ dang (0s)
  ✔ render (11s)
  ✔ soat-cuoi (0s)

  ✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md · đã thêm ảnh mốc cho kiem-kit
  ```
  Exit code: `0`.

- **Lần chạy 2 liên tiếp (Task-80)**:
  ```text
  > video-studio@1.0.0 kiem-video
  > node scripts/kiem-video.mjs bac-thuoc-khoi-dau

  ✔ kich-ban (2s)
  ✔ giong (0s)
  ✔ nhan-dien (0s)
  ✔ kit (26s)
  ✔ phan-canh (0s)
  ✔ soat-khung (0s)
  ✔ am-thanh (266s)
  ✔ dang (0s)
  ✔ render (11s)
  ✔ soat-cuoi (0s)

  ✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md · đã thêm ảnh mốc cho kiem-kit
  ```
  Exit code: `0`.

Cả hai lần chạy liên tiếp đều đạt tuyệt đối 10/10 bước, không phát sinh lỗi mtime drift.

### 1.2. Kiểm thử hành vi khi không dùng `--force` (Cache Hit)
Chạy lệnh `node scripts/soat-hinh.mjs bac-thuoc-khoi-dau`:
```text
Tổng thể: out/bac-thuoc-khoi-dau/nhap/soat-16.png (đã có, mới hơn video)
Chuyển động: trung vị 3.59 · 2% số giây gần đứng yên · 0 đoạn đứng yên ≥ 6 giây
...
Khoảnh khắc: out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png (đã có, mới hơn video)
```
Mtime của `soat-16.png` và `soat-khoanh-khac.png` được bảo toàn nguyên vẹn, không bị ghi đè.

### 1.3. Kiểm thử cờ `--force`
Chạy lệnh `node scripts/soat-hinh.mjs bac-thuoc-khoi-dau --force`:
```text
Tổng thể: out/bac-thuoc-khoi-dau/nhap/soat-16.png
Chuyển động: trung vị 3.59 · 2% số giây gần đứng yên · 0 đoạn đứng yên ≥ 6 giây
...
Khoảnh khắc: out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png — mỗi hàng là đầu / giữa / cuối câu. Đối chiếu từng hàng:
```
- Không in dòng `(đã có, mới hơn video)`.
- Timestamp của `soat-16.png` được cập nhật từ `2026-11-03T23:40:58.749Z` lên `2026-11-04T00:32:52.997Z` (kích thước 1.953.413 bytes).
- Timestamp của `soat-khoanh-khac.png` được cập nhật từ `2026-11-03T23:41:12.761Z` lên `2026-11-04T00:33:05.934Z` (kích thước 2.071.538 bytes).
- **Kiểm thử đối kháng tính bảo vệ của Bước 10**: Khi các ảnh mới được tạo bởi `--force` khiến `mtime(ảnh) > mtime(soat-cuoi.json)`, chạy lệnh kiểm tra `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=soat-cuoi` lập tức phát hiện và dừng với lỗi chính xác:
  ```text
  ✖ soat-cuoi (0s) — 1 lỗi
      · soat-cuoi.json cũ hơn mp4 / ảnh soát — xem lại bản render mới
  ✖ CHƯA ĐẠT: soat-cuoi
  ```
  Exit code: `1`.

### 1.4. Kiểm thử kịch bản xóa tệp đơn lẻ (Freshness & Missing File Recovery)
1. **Xóa `soat-16.png`**:
   - Chạy `node scripts/soat-hinh.mjs bac-thuoc-khoi-dau`.
   - Kết quả: `soat-16.png` được tự động trích xuất lại (`Tổng thể: out/bac-thuoc-khoi-dau/nhap/soat-16.png`), trong khi `soat-khoanh-khac.png` giữ nguyên cache (`Khoảnh khắc: ... (đã có, mới hơn video)`).
2. **Xóa `soat-khoanh-khac.png`**:
   - Chạy `node scripts/soat-hinh.mjs bac-thuoc-khoi-dau`.
   - Kết quả: `soat-16.png` giữ nguyên cache (`Tổng thể: ... (đã có, mới hơn video)`), trong khi `soat-khoanh-khac.png` được tự động trích xuất lại (`Khoảnh khắc: ...`).

### 1.5. Kiểm tra tính trung thực của mtime (Không có Future Timestamp)
Đo kiểm tra tất cả mtime bằng Node.js:
```text
bac-thuoc-khoi-dau.mp4    mtime: 2026-11-03T22:12:19.042Z future? false
nhap/soat-16.png          mtime: 2026-11-04T00:33:41.272Z future? false
nhap/soat-khoanh-khac.png mtime: 2026-11-04T00:34:13.297Z future? false
nhap/soat-cuoi.json       mtime: 2026-11-04T00:34:37.167Z future? false
now:                      2026-11-04T00:35:48.064Z
```
Tất cả các mtime đều nhỏ hơn thời gian thực tế (`isFuture: false`), và thứ tự thời gian tuân thủ hoàn hảo:
`mtime(mp4) < mtime(soat-16.png) < mtime(soat-khoanh-khac.png) <= mtime(soat-cuoi.json) <= Date.now()`.

### 1.6. Kiểm thử hồi quy hệ thống (TypeScript & Kit)
- **`npm run tsc`**: Exit code `0` (không có lỗi type).
- **`npm run kiem-kit`**:
  ```text
  ✔ tsc
  Đóng gói…
    ✔ Video-bach-dang frame 680: SSIM 1.0000
    ✔ Video-bach-dang frame 1440: SSIM 1.0000
    ✔ Video-thanh-gioong frame 1126: SSIM 1.0000
    ✔ Video-thanh-gioong frame 2815: SSIM 1.0000
    ✔ Video-thanh-gioong frame 4503: SSIM 1.0000
    ✔ Video-thanh-gioong-v2 frame 1126: SSIM 1.0000
    ✔ Video-thanh-gioong-v2 frame 2815: SSIM 1.0000
    ✔ Video-thanh-gioong-v2 frame 4503: SSIM 1.0000
    ✔ Video-jack-the-ripper frame 3391: SSIM 1.0000
    ✔ Video-jack-the-ripper frame 8477: SSIM 1.0000
    ✔ Video-jack-the-ripper frame 13563: SSIM 1.0000
    ✔ Video-vn-4000-nam-tap-1 frame 4347: SSIM 1.0000
    ✔ Video-vn-4000-nam-tap-1 frame 10867: SSIM 1.0000
    ✔ Video-vn-4000-nam-tap-1 frame 17387: SSIM 1.0000
    ✔ Video-vn-4000-nam-tap-2 frame 4515: SSIM 1.0000
    ✔ Video-vn-4000-nam-tap-2 frame 11287: SSIM 1.0000
    ✔ Video-vn-4000-nam-tap-2 frame 18059: SSIM 1.0000
    ✔ Video-roi-xuong-day-dai-duong frame 3561: SSIM 1.0000
    ✔ Video-roi-xuong-day-dai-duong frame 8902: SSIM 1.0000
    ✔ Video-roi-xuong-day-dai-duong frame 14243: SSIM 1.0000
    ✔ Video-thu-khung-c frame 513: SSIM 1.0000
    ✔ Video-thu-khung-c frame 1282: SSIM 1.0000
    ✔ Video-thu-khung-c frame 2051: SSIM 1.0000
    ✔ Video-bac-thuoc-khoi-dau frame 2391: SSIM 1.0000
    ✔ Video-bac-thuoc-khoi-dau frame 5978: SSIM 1.0000
    ✔ Video-bac-thuoc-khoi-dau frame 9564: SSIM 1.0000

  ✔ Kit đạt: tsc sạch, 26 khung mốc của video cũ không đổi.
  ```
  Exit code: `0`.

---

## 2. Logic Chain (Chuỗi lập luận thực chứng)

1. **Khả năng lũy biến (Idempotency)**:
   - Theo Observation 1.1, việc chạy liên tiếp 2 lần `npm run kiem-video -- bac-thuoc-khoi-dau` đều hoàn thành với exit code 0 và vượt qua toàn bộ 10 bước. Điều này chứng minh giải pháp sửa đổi trong `scripts/soat-hinh.mjs` đã giải quyết triệt để lỗi mtime collision trước đây giữa Bước 9 và Bước 10.
2. **Cơ chế cache và hiệu quả của cờ `--force`**:
   - Theo Observation 1.2, khi không truyền `--force`, script nhận diện chính xác các ảnh đã có và mới hơn `.mp4`, không sinh lại file thừa.
   - Theo Observation 1.3, khi truyền `--force`, script bỏ qua bộ đệm và ghi đè toàn bộ ảnh soát với timestamp mới. Đồng thời, cổng kiểm tra Bước 10 trong `scripts/kiem-video.mjs` lập tức bắt lỗi khi `soat-cuoi.json` cũ hơn ảnh vừa được forced, chứng minh không có lỗ hổng bypass.
3. **Độ nhạy đối với sự biến mất của tệp (Deletion sensitivity)**:
   - Theo Observation 1.4, việc xóa từng ảnh độc lập đều kích hoạt cơ chế tự phục hồi chọn lọc: chỉ ảnh bị xóa mới được render lại, các ảnh còn lại tiếp tục sử dụng bộ đệm.
4. **Tính trung thực và không thoái lui**:
   - Theo Observation 1.5, toàn bộ các dấu thời gian đều là thời gian thực tế, không có offset tương lai, không vi phạm bất đẳng thức nhân quả.
   - Theo Observation 1.6, toàn bộ 26 khung hình mốc của toàn bộ các video trong repository đều đạt SSIM 1.0000 tuyệt đối, không có bất kỳ tác dụng phụ nào tới các video khác.

---

## 3. Caveats (Lưu ý)

- Trong lần chạy kiểm tra đầu tiên, Bước 7 (`am-thanh`) gặp lỗi tạm thời do hệ điều hành Windows gặp xung đột ghi thư mục tạm `AppData\Local\Temp\remotion-...` của ffmpeg. Khi chạy lại độc lập và trong cả 2 lần kiểm thử toàn diện sau đó, bước âm thanh đều hoàn thành đạt chuẩn (36 câu rõ, 1 câu tạm, 0 câu át giọng, trung vị chênh lệch 19.9 dB). Đây là hiện tượng IO tạm thời của môi trường Windows Temp, không phải lỗi logic của dự án.
- Không có caveat nào khác.

---

## 4. Conclusion (Kết luận)

- **Phán quyết**: **`APPROVE`**
- Toàn bộ các yêu cầu kiểm thử đối kháng và thực chứng theo chỉ thị DISPATCH đã được kiểm nghiệm thực tế và xác nhận đạt yêu cầu 100%:
  1. Idempotency 2 lần chạy liên tiếp đạt exit code 0.
  2. Cờ `--force` hoạt động chính xác và kích hoạt đúng cơ chế phòng vệ của Bước 10.
  3. Xóa tệp kích hoạt tái sinh chính xác.
  4. Mtime hoàn toàn trung thực, không future timestamp.
  5. Kit regression đạt chuẩn 26/26 mốc SSIM 1.0000.
- Khuyến nghị Orchestrator đóng quy trình remediation và tiến hành bàn giao.

---

## 5. Verification Method (Cách thức tái lập kiểm chứng độc lập)

Bất kỳ reviewer hoặc auditor nào cũng có thể kiểm chứng lại bằng các câu lệnh sau:

1. **Kiểm tra mtime không nằm trong tương lai**:
   ```bash
   node -e "const fs = require('fs'); const s = fs.statSync('out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json'); console.log('mtime:', s.mtime.toISOString(), 'now:', new Date().toISOString(), 'isFuture:', s.mtimeMs > Date.now());"
   ```
   *Kỳ vọng*: `isFuture: false`.

2. **Kiểm tra chạy toàn bộ 10 bước của pipeline**:
   ```bash
   npm run kiem-video -- bac-thuoc-khoi-dau
   ```
   *Kỳ vọng*: Exit code `0`, `✔ ĐẠT ĐỦ 10 BƯỚC`.

3. **Kiểm tra bộ kit**:
   ```bash
   npm run tsc
   npm run kiem-kit
   ```
   *Kỳ vọng*: Exit code `0`, 26 khung mốc SSIM `1.0000`.
