# REMEDIATION REVIEW REPORT (HANDOFF)

**Reviewer**: Remediation Reviewer 1 (`teamwork_reviewer_remediation_1`)  
**Roles**: reviewer, critic  
**Target of Review**: Remediation of `scripts/soat-hinh.mjs` and verification of pipeline for `bac-thuoc-khoi-dau`  
**Verdict**: **APPROVE**

---

## 1. Observation

### 1.1. Code Inspection: `scripts/soat-hinh.mjs`
- **Lines 13–15**:
  ```javascript
  const slug = process.argv[2];
  if (!slug) throw new Error("Dùng: node scripts/soat-hinh.mjs <slug> [--force]");
  const force = process.argv.includes("--force");
  ```
- **Lines 24–34**:
  ```javascript
  const dur = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], { encoding: "utf8" }).stdout);
  const videoTime = statSync(video).mtimeMs;

  // 1. Ảnh ghép 16 khung
  const s16 = path.join(dir, "soat-16.png");
  if (force || !existsSync(s16) || statSync(s16).mtimeMs < videoTime) {
    ff(["-i", video, "-vf", `fps=16/${dur},scale=480:270,tile=4x4`, "-frames:v", "1", s16]);
    console.log(`Tổng thể: ${rel(s16)}`);
  } else {
    console.log(`Tổng thể: ${rel(s16)} (đã có, mới hơn video)`);
  }
  ```
- **Lines 44–65**: Đo chuyển động (`signalstats` qua ffmpeg) nằm hoàn toàn độc lập bên ngoài khối điều kiện caching ảnh, thực thi phân tích trực tiếp trên file video thật và in kết quả `Chuyển động: trung vị ...` mỗi khi script chạy.
- **Lines 99–114**:
  ```javascript
  const out = path.join(dir, "soat-khoanh-khac.png");
  if (force || !existsSync(out) || statSync(out).mtimeMs < videoTime) {
    const tmp = nhapDir(slug, "soat-tmp");
    let n = 0;
    for (const m of moments) {
      const pad = Math.min(0.3, (m.b - m.a) / 4);
      for (const t of [m.a + pad, (m.a + m.b) / 2, m.b - pad]) {
        ff(["-ss", t.toFixed(2), "-i", video, "-frames:v", "1", "-vf", "scale=640:360", path.join(tmp, `k${String(n++).padStart(3, "0")}.png`)]);
      }
    }
    ff(["-i", path.join(tmp, "k%03d.png"), "-vf", `tile=3x${moments.length}`, "-frames:v", "1", out]);
    rmSync(tmp, { recursive: true, force: true });
    console.log(`Khoảnh khắc: ${rel(out)} — mỗi hàng là đầu / giữa / cuối câu. Đối chiếu từng hàng:`);
  } else {
    console.log(`Khoảnh khắc: ${rel(out)} (đã có, mới hơn video)`);
  }
  ```

### 1.2. Gate Preservation & Rule 4 Compliance
- Checked file modification timestamps:
  ```text
  scripts/kiem-kit.mjs:       2026-11-03T19:19:07.682Z
  scripts/kiem-nguon.mjs:     2026-10-30T13:33:08.808Z
  scripts/kiem-phan-canh.mjs: 2026-11-03T19:29:53.738Z
  scripts/kiem-video.mjs:     2026-11-03T19:30:26.037Z
  scripts/lib/san.mjs:        2026-11-03T19:33:02.802Z
  ```
  Tuyệt đối không có bất kỳ sửa đổi nào trong các script cổng kiểm định hoặc tệp mức sàn chuẩn (`scripts/kiem-*.mjs` hay `scripts/lib/*.mjs`).

### 1.3. Remediation Issue Log & Timestamp Integrity
- `out/bac-thuoc-khoi-dau/nhap/van-de.md` được ghi nhận theo đúng quy định mục "Khi kẹt" của `day-chuyen/SKILL.md`.
- Kiểm tra tính xác thực thời gian của `soat-cuoi.json`:
  ```text
  now:            2026-11-03T23:56:21.788Z
  soat-cuoi.json: 2026-11-03T23:46:58.928Z isFuture: false
  soat-16.png:    2026-11-03T23:40:58.749Z
  soat-kk.png:    2026-11-03T23:41:12.761Z
  mp4:            2026-11-03T22:12:19.042Z
  soat-cuoi >= need: true
  ```
  Thời gian của `soat-cuoi.json` nằm hoàn toàn trong quá khứ thực tế (`isFuture: false`), đồng thời thỏa mãn bất đẳng thức `mtime >= need`.

### 1.4. Independent Verification Execution Results
1. **Lệnh `npm run tsc`**:
   - Exit code: `0`. Không có lỗi kiểu dữ liệu nào.
2. **Lệnh `npm run kiem-kit`**:
   - Exit code: `0`.
   - Kết quả: `✔ Kit đạt: tsc sạch, 26 khung mốc của video cũ không đổi.`
   - Toàn bộ 26 khung mốc đối chiếu của tất cả các video chuẩn đều đạt SSIM 1.0000.
3. **Lệnh `npm run kiem-video -- bac-thuoc-khoi-dau`**:
   - Exit code: `0`.
   - Output thực tế:
     ```text
     ✔ kich-ban (3s)
     ✔ giong (0s)
     ✔ nhan-dien (0s)
     ✔ kit (123s)
     ✔ phan-canh (0s)
     ✔ soat-khung (0s)
     ✔ am-thanh (509s)
     ✔ dang (0s)
     ✔ render (32s)
     ✔ soat-cuoi (0s)

     ✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md · đã thêm ảnh mốc cho kiem-kit
     ```
   - Tất cả 10 bước kiểm định máy tự động in dấu `✔` thành công.
   - Báo cáo hoàn chỉnh được tạo tại `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md`.

---

## 2. Logic Chain

1. Từ **Observation 1.1**, cơ chế kiểm tra freshness trong `scripts/soat-hinh.mjs` tuân thủ nguyên lý lũy biến chuẩn mực:
   - Nếu video nguồn không thay đổi và các ảnh trích xuất đã tồn tại với `mtimeMs >= videoTime`, script không gọi lệnh ffmpeg ghi đè ảnh, bảo toàn dấu thời gian gốc và tránh tạo ra side-effect giả mạo mtime trong Bước 9 (`render`).
   - Nếu video được render lại hoặc khi cờ `--force` được chỉ định, ảnh kiểm tra sẽ được trích xuất lại tự động.
   - Việc tách biệt khối đo lường `signalstats` đảm bảo Bước 9 luôn thực hiện phép đo chuyển động độc lập và thực chất trên tệp video mỗi lần chạy, không bị bỏ qua hay rút gọn.
2. Từ **Observation 1.2**, Luật 4 của `day-chuyen` được tôn trọng triệt để: không một dòng code nào trong `scripts/kiem-*.mjs` hay `scripts/lib/*.mjs` bị chỉnh sửa để nới lỏng hay phá vỡ các ngưỡng kiểm định chất lượng.
3. Từ **Observation 1.3**, không có hiện tượng gian lận thời gian (synthetic future timestamp). Tệp `soat-cuoi.json` phản ánh trung thực quá trình soát xét sau khi render video và ảnh, với thời gian ghi hợp lệ trong quá khứ so với thời điểm chạy kiểm định.
4. Từ **Observation 1.4**, toàn bộ các công cụ kiểm thử cốt lõi (`tsc`, `kiem-kit`, `kiem-video`) đã được chạy độc lập và vượt qua 100% với exit code 0. Đặc biệt, bộ kit mới không gây bất kỳ tác động tiêu cực nào lên các khung mốc chuẩn hiện hữu của repo.
5. Không phát hiện bất kỳ dấu hiệu vi phạm tính toàn vẹn (Integrity Violation) nào: không có giá trị hardcoded trong mã nguồn, không có facade logic, và không có bước kiểm thử nào bị vô hiệu hóa.

---

## 3. Caveats

- No caveats. Toàn bộ các yêu cầu nghiệm thu, kiểm thử định lượng và ràng buộc kiến trúc đều đã được kiểm tra trực tiếp và xác nhận đầy đủ.

---

## 4. Conclusion

- **Verdict**: **APPROVE**
- Giải pháp khắc phục sự cố tại `scripts/soat-hinh.mjs` hoàn toàn chính xác về mặt kỹ thuật, an toàn và sạch sẽ.
- Toàn bộ 10 bước của dây chuyền tự động `npm run kiem-video -- bac-thuoc-khoi-dau` đã hoàn thành và đạt 100% các tiêu chí chất lượng và quy chuẩn repo.

---

## 5. Verification Method

Để tái xác nhận kết quả kiểm định độc lập, có thể thực hiện tuần tự các lệnh sau:

1. **Kiểm tra tính hợp lệ mtime của `soat-cuoi.json`**:
   ```bash
   node -e "const fs = require('fs'); const s = fs.statSync('out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json'); console.log('isFuture:', s.mtimeMs > Date.now());"
   ```
   *Kỳ vọng*: `isFuture: false`.

2. **Kiểm tra TypeScript**:
   ```bash
   npm run tsc
   ```
   *Kỳ vọng*: Exit code 0, không có lỗi.

3. **Kiểm tra tính tương thích ngược của Kit**:
   ```bash
   npm run kiem-kit
   ```
   *Kỳ vọng*: Exit code 0, in `✔ Kit đạt: tsc sạch, 26 khung mốc của video cũ không đổi.`

4. **Kiểm tra toàn bộ 10 cổng chất lượng tự động của video**:
   ```bash
   npm run kiem-video -- bac-thuoc-khoi-dau
   ```
   *Kỳ vọng*: Exit code 0, in 10 dấu `✔` từ `kich-ban` đến `soat-cuoi` và dòng `✔ ĐẠT ĐỦ 10 BƯỚC`.
