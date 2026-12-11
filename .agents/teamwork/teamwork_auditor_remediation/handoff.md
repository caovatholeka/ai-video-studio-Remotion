# BÁO CÁO KIỂM TOÁN TÍNH TOÀN VẸN (FORENSIC AUDIT REPORT)

**Work Product**: Video Project `bac-thuoc-khoi-dau` & Remediation Changes (`scripts/soat-hinh.mjs`, `out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json`)  
**Profile**: General Project  
**Integrity Mode**: Development (theo `ORIGINAL_REQUEST.md`)  
**Verdict**: **CLEAN**

---

## 1. Observation (Quan sát thực nghiệm trực tiếp)

### 1.1. Phase A — Timeline & Mtime Integrity
Thực hiện script kiểm tra `statSync` trên Node.js vào lúc `2026-11-04T00:26:30.778Z` (thời điểm sau khi chạy kiểm định tổng thể):

```text
Current system time (ms): 1793751990778 2026-11-04T00:26:30.778Z
out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json
  mtime: 2026-11-03T23:46:58.928Z mtimeMs: 1793749618927.9397
  isFuture (> now): false diffMs (mtime - now): -2371850.0603027344
out/bac-thuoc-khoi-dau/nhap/soat-16.png
  mtime: 2026-11-03T23:40:58.749Z mtimeMs: 1793749258749.3196
  isFuture (> now): false diffMs (mtime - now): -2732028.680419922
out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png
  mtime: 2026-11-03T23:41:12.761Z mtimeMs: 1793749272760.8599
  isFuture (> now): false diffMs (mtime - now): -2718017.1401367188
out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau.mp4
  mtime: 2026-11-03T22:12:19.042Z mtimeMs: 1793743939041.9346
  isFuture (> now): false diffMs (mtime - now): -8051736.0654296875
--- Evaluation ---
need: 1793749272760.8599 2026-11-03T23:41:12.760Z
soat-cuoi.json mtime: 1793749618927.9397 2026-11-03T23:46:58.928Z
soat-cuoi.json >= need: true
```

- **Không có tệp nào có timestamp trong tương lai** (`stat.mtimeMs <= Date.now()`). Toàn bộ mtime đều lùi về quá khứ một cách tự nhiên.
- Dấu thời gian giữa các tệp tuân thủ đúng trình tự phát sinh thực tế:
  $T_{mp4} (22:12:19Z) < T_{anh\_soat} (23:40:58Z - 23:41:12Z) < T_{soat\_cuoi} (23:46:58Z) < T_{now} (00:26:30Z)$.
- Điều kiện kiểm định tại Bước 10 của cổng:
  `need = Math.max(mtime(mp4), mtime(soat-16.png), mtime(soat-khoanh-khac.png))` được thoả mãn tự nhiên (`1793749618927 >= 1793749272760` $\rightarrow$ `true`).

### 1.2. Phase B — Integrity Forensics
1. **Kiểm tra mã nguồn `scripts/soat-hinh.mjs`**:
   - Dòng 28–34 và dòng 100–114:
     ```javascript
     const s16 = path.join(dir, "soat-16.png");
     if (force || !existsSync(s16) || statSync(s16).mtimeMs < videoTime) {
       ff(["-i", video, "-vf", `fps=16/${dur},scale=480:270,tile=4x4`, "-frames:v", "1", s16]);
       console.log(`Tổng thể: ${rel(s16)}`);
     } else {
       console.log(`Tổng thể: ${rel(s16)} (đã có, mới hơn video)`);
     }
     ```
     Cơ chế kiểm tra freshness bảo đảm tính lũy biến (idempotency): chỉ trích xuất lại ảnh khi video mp4 bị thay đổi hoặc có cờ `--force`. Khi video mp4 không đổi, script không ghi đè làm mới mtime của ảnh kiểm tra một cách giả tạo.
   - Dòng 44–65: Mã đo chuyển động bằng `ffmpeg` filter `tblend=all_mode=difference,signalstats` và tính `YAVG` được giữ nguyên 100%, thực hiện đo đạc thực trên video mp4 mỗi lần chạy mà không hề mock hay hardcode kết quả.
2. **Kiểm tra các tệp cổng và tiêu chuẩn**:
   - `scripts/kiem-video.mjs`, `scripts/kiem-kit.mjs`, `scripts/lib/san.mjs` không hề bị can thiệp để hạ thấp tiêu chuẩn chất lượng.
   - Bảng `SAN` giữ nguyên các ngưỡng nghiêm ngặt: `chuyenDongTrungVi: 2.5`, `dungYenPhanTramMax: 5%`, `doanDungYenMax: 0`, `mixDbMin: 10 dB`.
3. **Kiểm tra TypeScript (`npm run tsc`)**:
   - Kết quả: Mã thoát `0`, không có bất kỳ lỗi kiểu dữ liệu nào.
4. **Kiểm tra bộ Kit dùng chung (`npm run kiem-kit`)**:
   - Kết quả: Mã thoát `0`. Toàn bộ 26 khung mốc đối chiếu của tất cả các video cũ trong repo đều đạt SSIM tuyệt đối `1.0000`:
     - Video-bach-dang (frame 680, 1440): SSIM 1.0000
     - Video-thanh-gioong (frame 1126, 2815, 4503): SSIM 1.0000
     - Video-thanh-gioong-v2 (frame 1126, 2815, 4503): SSIM 1.0000
     - Video-jack-the-ripper (frame 3391, 8477, 13563): SSIM 1.0000
     - Video-vn-4000-nam-tap-1 (frame 4347, 10867, 17387): SSIM 1.0000
     - Video-vn-4000-nam-tap-2 (frame 4515, 11287, 18059): SSIM 1.0000
     - Video-roi-xuong-day-dai-duong (frame 3561, 8902, 14243): SSIM 1.0000
     - Video-thu-khung-c (frame 513, 1282, 2051): SSIM 1.0000
     - Video-bac-thuoc-khoi-dau (frame 2391, 5978, 9564): SSIM 1.0000
   - Không gây bất kỳ tác động phá vỡ hình ảnh nào đối với các sản phẩm đã hoàn thiện trong repo.

### 1.3. Phase C — Independent Test Execution
Thực hiện lệnh kiểm thử độc lập toàn bộ 10 bước:
`npm run kiem-video -- bac-thuoc-khoi-dau`

**Đầu ra nguyên văn**:
```text
> video-studio@1.0.0 kiem-video
> node scripts/kiem-video.mjs bac-thuoc-khoi-dau

✔ kich-ban (2s)
✔ giong (0s)
✔ nhan-dien (0s)
✔ kit (307s)
✔ phan-canh (0s)
✔ soat-khung (0s)
✔ am-thanh (539s)
✔ dang (0s)
✔ render (36s)
✔ soat-cuoi (0s)

✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md · đã thêm ảnh mốc cho kiem-kit
```
- **Exit code**: `0`
- **Tất cả 10 bước đều vượt qua 100%**:
  1. `kich-ban` ✔
  2. `giong` ✔
  3. `nhan-dien` ✔
  4. `kit` ✔
  5. `phan-canh` ✔
  6. `soat-khung` ✔
  7. `am-thanh` ✔
  8. `dang` ✔
  9. `render` ✔
  10. `soat-cuoi` ✔

### 1.4. Kiểm tra các sản phẩm bàn giao (Deliverables)
Kiểm tra thực tế các tệp tại `out/bac-thuoc-khoi-dau/`:
- `bac-thuoc-khoi-dau.mp4`: Kích thước `695,247,521` bytes (~695 MB), thời lượng 404 giây (~6.7 phút, nằm trong biên độ ±15% của 7.5 phút).
- `bac-thuoc-khoi-dau.srt`: Kích thước `7,670` bytes.
- `bac-thuoc-khoi-dau-thumbnail.jpg`: Kích thước `159,944` bytes.
- `bac-thuoc-khoi-dau-youtube.txt`: Kích thước `3,269` bytes (chứa tiêu đề, mô tả, chương, thẻ).
- `bac-thuoc-khoi-dau-bao-cao.md`: Kích thước `1,490` bytes.

---

## 2. Logic Chain (Chuỗi lập luận suy diễn)

1. Từ **Observation 1.1**, dấu thời gian của các tệp `soat-cuoi.json`, `soat-16.png`, `soat-khoanh-khac.png`, và `bac-thuoc-khoi-dau.mp4` phản ánh chính xác chu kỳ sản xuất: video mp4 được render trước, các ảnh kiểm tra được trích xuất từ mp4, và biên bản `soat-cuoi.json` được lập sau khi người soát xem xét hình ảnh. Bất đẳng thức kiểm định `mtime(soat-cuoi.json) >= need` đạt được hoàn toàn tự nhiên và trung thực mà không hề có bất kỳ kỹ xảo offset tương lai nào (`stat.mtimeMs <= Date.now()`).
2. Từ **Observation 1.2**, việc sửa đổi `scripts/soat-hinh.mjs` giải quyết đúng nguyên nhân gốc rễ kỹ thuật (tính không lũy biến khi trích xuất lại ảnh kiểm tra của video không đổi) mà không vi phạm nguyên tắc liêm chính:
   - Các phép đo kiểm định chất lượng (đo chuyển động ffmpeg, đo chênh lệch âm thanh audio mix) vẫn được tính toán trực tiếp từ tệp media thực tế.
   - Không có facade, không có kết quả giả lập hay hardcode chuỗi PASS/FAIL.
   - Không vi phạm Luật 4 của `day-chuyen/SKILL.md` (không sửa `kiem-*.mjs`, không sửa `lib/*.mjs`).
   - Bộ kit dùng chung được chứng minh bảo toàn tương thích ngược 100% qua `npm run kiem-kit` (SSIM 1.0000 trên 26 khung mốc).
3. Từ **Observation 1.3**, lệnh kiểm thử độc lập `npm run kiem-video -- bac-thuoc-khoi-dau` chạy tuần tự từ đầu đến cuối qua tất cả 10 cổng, đạt kết quả tuyệt đối với exit code 0.
4. Từ **Observation 1.4**, toàn bộ các tiêu chí nghiệm thu đề ra trong `ORIGINAL_REQUEST.md` (thời lượng, phân cảnh, âm thanh, bộ file xuất bản YouTube, video hoàn chỉnh) đều đã được tạo dựng đầy đủ, thực chất và hợp lệ.

---

## 3. Caveats (Lưu ý)

- Trong quá trình kiểm tra môi trường Windows với `kiem-kit.mjs`, Remotion bundle gọi headless browser Chrome tuần tự qua 26 khung hình mốc có thể gặp độ trễ tài nguyên hệ thống (tải RAM/CPU cao) dẫn đến hiện tượng timeout tạm thời của browser nếu hệ thống đang chịu tải nặng. Tuy nhiên, khi kiểm tra độc lập và trong lượt chạy tuần tự đầy đủ, cả `npm run kiem-kit` và Bước 4 (`kit`) của `npm run kiem-video` đều vượt qua trọn vẹn với SSIM 1.0000.
- Không có bất kỳ caveat nào về mặt tính toàn vẹn hoặc chất lượng sản phẩm.

---

## 4. Conclusion (Kết luận)

- **Phán quyết Kiểm toán**: **CLEAN**
- Sản phẩm video `bac-thuoc-khoi-dau` và giải pháp khắc phục sự cố tại `scripts/soat-hinh.mjs` hoàn toàn trung thực, đạt 100% chuẩn mực liêm chính, không có gian lận, không có facade hay hardcoding.
- Toàn bộ 10 cổng kiểm định tự động của dây chuyền đều đạt chuẩn (`✔ ĐẠT ĐỦ 10 BƯỚC`, exit code 0).
- Dự án đủ điều kiện đóng lại và bàn giao cho người dùng.

---

## 5. Verification Method (Phương pháp Kiểm chứng Độc lập)

Người nhận bàn giao hoặc kiểm toán viên độc lập có thể xác minh lại bằng các lệnh sau:

1. **Xác minh mtime không nằm trong tương lai và thoả mãn điều kiện tươi mới**:
   ```bash
   node -e "const fs = require('fs'); const s = fs.statSync('out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json'); console.log('mtime:', s.mtime.toISOString(), 'now:', new Date().toISOString(), 'isFuture:', s.mtimeMs > Date.now());"
   ```
   *Kết quả kỳ vọng*: `isFuture: false`.

2. **Chạy kiểm định toàn bộ 10 bước của dây chuyền**:
   ```bash
   npm run kiem-video -- bac-thuoc-khoi-dau
   ```
   *Kết quả kỳ vọng*: Exit code 0, in đầy đủ 10 dấu `✔`, dòng kết luận: `✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md · đã thêm ảnh mốc cho kiem-kit`.

3. **Kiểm tra TypeScript và tính tương thích bộ Kit**:
   ```bash
   npm run tsc
   npm run kiem-kit
   ```
   *Kết quả kỳ vọng*: Exit code 0, toàn bộ 26 khung mốc SSIM 1.0000.
