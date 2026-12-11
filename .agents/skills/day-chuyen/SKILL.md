---
name: day-chuyen
description: Dây chuyền TỰ ĐỘNG làm trọn một video từ một đề bài bằng /teamwork của Antigravity (Gemini), cho MỌI thể loại (lịch sử, cổ tích, kinh dị, viễn tưởng, kiếm hiệp, giải thích, hài, trinh thám, thiếu nhi). Đội trưởng chia các vai (nghiên cứu, biên kịch, kiểm chứng, giọng, đạo diễn tổng, kỹ sư kit, soát kit, đạo diễn chương, soát khung, âm thanh, đăng YouTube, render, soát cuối); mỗi mốc chỉ xong khi cổng máy `npm run kiem-video -- <slug> --buoc=…` in ✔. Không cần Claude hay người dùng duyệt giữa chừng. Dùng khi người dùng gõ "/teamwork làm video …", "dây chuyền tự động", "làm trọn video".
---

# Dây chuyền tự động: một đề bài → một video hoàn chỉnh

Người dùng chỉ đưa đề bài và xem video cuối. Không ai duyệt giữa chừng, nên:

**Luật 0. "Xong" = cổng máy in ✔. Không phải lời người soát, không phải báo cáo.**
Lần thử T-005 (KN-026), 5 tác nhân soát đều "APPROVE" ngay vòng đầu trong khi ảnh còn chữ bị đè và thẻ trống ô giữa. Vì vậy mọi thứ đo được đều đã thành lệnh (`scripts/kiem-video.mjs`). Phần cần mắt thì người soát phải trả lời **từng câu cho từng khung** trong file JSON, và cổng kiểm cả file đó: đủ khung chưa, soát sau khi ảnh đã chụp lại chưa, người soát có khác người làm không.

## Luật chung cho mọi thể loại (đọc trước khi làm bất cứ gì)
1. Mọi điều trong skill này dùng cho **mọi chủ đề**. Thể loại chỉ khác nhau ở 3 chỗ đã viết sẵn, đừng tự đặt luật riêng cho video đang làm:
   - **Công thức thể loại**: màu, font, nhân vật, nhạc, nhịp, theo skill `the-loai` và `src/kit/genres.ts`.
   - **Mức sàn theo thể loại**: `SAN_THE_LOAI` trong `scripts/lib/san.mjs`. Ví dụ kinh dị được chậm và lặng hơn, giải thích và hài được cắt nhanh hơn.
   - **Sự thật hay hư cấu**: `"suThat"` trong `kichban.json`. Video sự thật thì câu nào có dữ kiện cũng phải có nguồn. Video hư cấu thì phần truyện là `hu-cau`, không cần nguồn.
2. **Sửa kit là sửa cho mọi video.** Kit chỉ được THÊM: trang phục, địa điểm, hiện vật, mẫu khung, hoặc tham số mới có mặc định giữ nguyên hình cũ. `npm run kiem-kit` chụp lại khung mốc của mọi video cũ (lịch sử, cổ tích, trinh thám, giải thích…). Lệch một khung là không qua.
3. **Đồ mới phải dùng lại được.** Đặt tên theo thứ nó là, không theo tên truyện: `lau-dai-chau-au`, `phong-thi-nghiem`, `vuaAuLac`, không phải `lau-dai-cua-truyen-X`. Chữ và tên riêng truyền qua props, không vẽ cứng. Địa điểm có tham số giờ (`ngay` | `chieu` | `dem`).
4. **Không nới cổng cho một video.** Cấm sửa `scripts/kiem-*.mjs`, `scripts/lib/*.mjs`, `kiem-tra/moc-kit/` (kể cả chạy `kiem-kit --tao-moc`). Cấm ghi `"coY"` để né lỗi khi không có lý do thật. Cổng sai thì xem mục "Khi kẹt".
5. Không hỏi lại người dùng (trừ khi đề bài trống). Thiếu gì thì tự quyết theo skill `mo-tip`, rồi ghi quyết định vào `DE-BAI.md`.

## Một agent làm cả dây chuyền (vd Codex, một phiên)
Không có đội thì vẫn làm đủ M0 → M9 theo đúng thứ tự, lần lượt đóng từng vai; 6 bước cổng là 6 lệnh, không phải 6 phiên.
- **Một phiên chỉ soát cảnh diễn** (`tu-dung`, `TranDanh`) trong `soat-khung/<phase>.json`. Khung mẫu đã có máy kiểm chữ (`kiem-chu`) và người dùng duyệt chương đầu.
- Ghi `"motPhien": true` trong `kichban.json`. Cổng vẫn đòi ghi tên vào mọi file soát nhưng cho phép trùng người làm; báo cáo cuối ghi rõ "tự soát".
- Tự soát phải như người khác soát: làm xong một vai thì **mở lại ảnh ghép và file từ đầu**, không nhớ lại; trả lời từng câu cho từng khung theo `SOAT_KHUNG`. Ghi `"dat"` cho khung chưa nhìn thấy trong ảnh ghép là sai việc.
- Ngữ cảnh dài (video > 5 phút): làm xong mỗi chương thì ghi tiến độ vào `src/videos/<slug>/TIEN-DO.md` (mốc nào ✔, chương nào xong, quyết định đã chốt). Bị nén ngữ cảnh hay mở phiên mới thì đọc file này và chạy `npm run kiem-video -- <slug>` để biết làm tiếp từ đâu.

## Đội trưởng (orchestrator)
1. Lập đúng các mốc **M0 → M9** dưới đây, theo thứ tự. M4 và M5 chạy **song song theo chương**. Mốc nào cũng có lệnh cổng. Mốc chỉ DONE khi lệnh in `✔ Đạt`; dán nguyên văn kết quả vào trạng thái cổng.
2. **Người làm ≠ người soát.** File soát nào cũng ghi tên agent làm và agent soát, trùng là cổng chặn.
3. **Không lập thêm vai ngoài bảng** (không reviewer/challenger/auditor chung chung): người soát đã có đúng chỗ cần. Mỗi chương 1 đạo diễn và 1 người soát là đủ.
4. Cổng báo lỗi thì giao lại **đúng người làm bước đó**, kèm nguyên văn lỗi. Không tự sửa thay.
5. Mỗi agent chỉ đọc: `AGENTS.md`, mục vai mình ở đây, các skill ghi ở cột "Đọc", file đầu vào. Không đọc `src/videos/` của video khác (đồ dùng chung nằm trong kit), **trừ các cảnh mẫu trong "Thư viện cảnh mẫu" của skill `canh-dien`** (đọc để học cách nghĩ, không chép hình).
6. Kết thúc khi `npm run kiem-video -- <slug>` (không có `--buoc`) in **"✔ ĐẠT ĐỦ 6 BƯỚC"**. Lúc đó báo người dùng một dòng: đường dẫn `out/<slug>/<slug>.mp4` và `out/<slug>/<slug>-bao-cao.md`. Chưa in dòng đó thì chưa xong.

## 6 bước cổng (`npm run kiem-video -- <slug> --buoc=<bước>`)
| Bước | Gồm mốc | Kiểm gì |
|---|---|---|
| `kich-ban` | M1 | lời, nguồn, kiểm chứng từng câu, khoảnh khắc đắt giá, thoiKy, năm ghi chữ số |
| `giong` | M2 | giọng từng câu, CER, lặng cuối cảnh, độ dài |
| `nhan-dien` | M3 | nhân vật, địa điểm, ý tưởng hình, kit thiếu đã làm + soát, kit không hỏng video cũ |
| `phan-canh` | M4, M5 | phân cảnh (mức sàn, cảnh diễn, thẻ tên, bản đồ, đúng thời kỳ), **kiểm chữ bằng máy**, **người dùng duyệt chương đầu**, soát cảnh diễn |
| `am-thanh` | M6 | nhạc, tiếng động ở khoảnh khắc, giọng nổi hơn nền |
| `render` | M7, M8, M9 | thumbnail + youtube.json, video render sau lần sửa cuối, chuyển động, soát cuối |

## Đội hình
| Vai | Số người | Mốc | Chỉ được ghi | Đọc |
|---|---|---|---|---|
| Nghiên cứu | 1–2 | M1 | `KE-HOACH.md` mục `## Nguồn` | `y-tuong-thanh-video` mục 1, `tai-nguyen-giay-phep` |
| Biên kịch | 1 | M1 | `kichban.json` (title, suThat, mucTieuGiay, scenes: id/phase/title/durationInFrames/cues/bubbles/khoanhKhac/say), `KE-HOACH.md` dàn ý | `mo-tip`, `the-loai`, `y-tuong-thanh-video` 1–3, `doi-ngu` Vai 1 |
| Kiểm chứng | 1 | M1 | `kiem-chung.json` | mục M1 |
| Giọng | 1 | M2 | `kichban.json` (chỉ qua lệnh gen-voice, `say`) | `giong-doc` |
| Đạo diễn tổng | 1 | M3 | `phan-canh.json` (nhanVat, diaDiem, yTuong, kitThieu) | **`canh-dien`**, `doi-ngu` Vai 2, `dao-dien-hinh-anh`, `nhan-vat`, `boi-canh`, `the-loai` |
| Kỹ sư kit | 1 cho mỗi 2–3 món | M3 | `src/kit/**` (chỉ thêm), `src/kit/shots/mau.json` | `bo-sung-kit` mục 4, `mo-rong`, `nhan-vat`, `boi-canh`, `hieu-ung`, `canh-dien` mục 2 |
| Soát kit | 1 | M3 | `out/<slug>/nhap/soat-kit.json` | mục M3 |
| Đạo diễn chương | 1 mỗi chương | M4 | `src/videos/<slug>/khung/<chương>.json`, `scenes/` (khung tự dựng) | **`canh-dien`**, `doi-ngu` Vai 2, `dao-dien-hinh-anh`, `thoai-chu`, `ban-do`, `hieu-ung` |
| Soát khung | 1 mỗi chương, khác đạo diễn chương đó | M5 | `out/<slug>/nhap/soat-khung/<chương>.json` | `dao-dien-hinh-anh` mục 8 |
| Âm thanh | 1 | M6 | `sfx` trong `khung/*.json` (chỉ trường này), `music`/`sfx` trong `kichban.json` | `am-thanh` |
| Đăng YouTube | 1 | M7 | `thumbnail.tsx`, `youtube.json`, dòng export thumbnail trong `index.tsx` | `dang-youtube` |
| Render | 1 | M8 | `out/<slug>/` | `doi-ngu` Vai 7, `don-dep` |
| Soát cuối | 1, chưa làm bước nào | M9 | `out/<slug>/nhap/soat-cuoi.json` | `dao-dien-hinh-anh` mục 8 |

Video 12 phút ≈ 5 chương ≈ 20 lượt agent. Video 3 phút ≈ 1 chương ≈ 12 lượt.

## M0 · Khởi tạo (đội trưởng)
- Đặt slug theo đề bài (chữ thường, gạch nối). Chọn thể loại bằng skill `the-loai`, mục "Chọn thế nào". Có thể gợi ý bằng `npm run motif -- "<đề bài>"`.
- `npm run new -- <slug> <the-loai> "<Tiêu đề>" --day-chuyen --phut=<độ dài>`. Lệnh tạo `index.tsx` dựng mọi cảnh từ `phan-canh.json`, `khung/` và `mucTieuGiay`.
- Ghi `src/videos/<slug>/DE-BAI.md`: nguyên văn đề bài, rồi các quyết định đã tự chọn (thể loại, mô típ, giọng, sự thật hay hư cấu, số chương).

## M1 · Kịch bản
**Nghiên cứu.** Dùng search_web, mở trang, chép vào `KE-HOACH.md` mục `## Nguồn`, mỗi dòng: `- <dữ kiện> — <URL> — "<câu trích nguyên văn trên trang>"`. Không có dòng "từ trí nhớ". Video hư cấu chỉ cần mục này cho các dữ kiện thật có trong lời (khoa học trong viễn tưởng, địa danh, phong tục), hoặc cho dị bản gốc của truyện dân gian.

**Biên kịch.**
- `"suThat"`: `true` nếu video nói về thế giới thật, `false` nếu là truyện hư cấu. `"mucTieuGiay"`: độ dài đề bài, tính bằng giây. `"thoiKy"`: bối cảnh thời gian hoặc thế giới truyện, chữ thường gạch nối (`van-lang`, `bac-thuoc`, `ly-tran`, `hien-dai`, `the-gioi-ma`…); cổng dùng nó để chặn mượn đồ thời khác.
- **Số ghi bằng chữ số** trong `text` ("năm 544", không viết "năm trăm bốn mươi bốn"): gen-voice tự đọc thành chữ, còn chữ trên hình hiện "544".
- Chia **chương** dài 90–200 giây lời (chương mở và kết được ngắn hơn). Mỗi cảnh có `phase` = id chương (chữ thường, gạch nối) và `title` = tên chương, hiện trong mô tả YouTube. Cảnh dài 20–60 giây.
- **Bắt buộc có phần Mở đầu (Intro) và Kết thúc (Outro):**
  - **Mở đầu (15–25 giây):** Bắt buộc có lời chào ngắn gọn, giới thiệu chủ đề rõ ràng và câu hỏi / tình huống gợi mở (hook) gây tò mò thu hút người xem. Dùng cảnh chào (`IntroChao`) hoặc khung giới thiệu chủ đề với host. Không chào hỏi dông dài nhưng **tuyệt đối không bỏ qua lời chào và giới thiệu chủ đề**.
  - **Kết thúc (15–25 giây):** Bắt buộc có phần kết đúc kết ngắn gọn, gửi lời cảm ơn và **kêu gọi người xem like, chia sẻ, đăng ký kênh (Subscribe)** để đón xem các video tiếp theo. Dùng cảnh kết (`LoiKet`) hoặc khung kết thúc có nút đăng ký kênh.
- Mỗi chương nội dung chính có ≥ 1 `khoanhKhac` `{ ten, truoc, sau }` trên câu tả nó; cả video ≥ 3.
- Lời nhân vật (truyện có thoại) ghi trong `bubbles` của cảnh `{ from, to, speaker, text, variant }`. Đạo diễn chỉ đặt lại đúng câu đó lên hình.
- Muốn trên hình có chữ nào (năm, số, tên) thì chữ đó phải có trong lời hoặc thoại.
- Video sự thật: nói rõ mức tin cậy ngay trong lời ("theo truyền thuyết", "sử cũ chép", "các nhà khoa học ước tính", "khảo cổ học tìm thấy").

**Kiểm chứng** (agent khác biên kịch). Đối chiếu **từng câu** với nguồn, ghi `src/videos/<slug>/kiem-chung.json`:
```json
{ "nguoiViet": "<agent biên kịch>", "nguoiKiem": "<agent kiểm chứng>",
  "cau": [ { "canh": "<id cảnh>", "cue": 0, "text": "<chép nguyên văn câu>", "loai": "su-kien", "nguon": "<URL có trong mục Nguồn>", "ketQua": "dat" } ] }
```
- `loai` nhận 4 giá trị:
  - `su-kien`: dữ kiện thật, cần nguồn.
  - `truyen-thuyet`: truyền thuyết, sử cũ chép; cần nguồn.
  - `hu-cau`: nội dung truyện; chỉ dùng khi `suThat: false`.
  - `dan-chuyen`: câu dẫn, cảm xúc, không có dữ kiện.
- Câu sai hoặc thiếu nguồn thì ghi `ketQua` là lỗi cụ thể và trả biên kịch **sửa lời theo nguồn**. Không sửa nguồn cho khớp lời.
- Video hư cấu: kiểm thêm lời có nhất quán không (tên, tuổi, quan hệ không mâu thuẫn giữa các chương), có hợp lứa tuổi người xem không, và có gán việc xấu cho người thật không.

Cổng: `npm run kiem-video -- <slug> --buoc=kich-ban`

## M2 · Giọng
Chạy `gen-voice` với `--rut-canh` (bỏ khoảng lặng cuối cảnh), rồi `check_voice` như skill `giong-doc` hướng dẫn. Câu đọc sai thì sửa `say` rồi chạy `--redo`. Không sửa lời.
Cổng: `--buoc=giong` (CER từng câu, lặng cuối cảnh, tổng thời lượng ±15% mục tiêu, độ dài từng chương).

## M3 · Bộ nhận diện và kit
**Đạo diễn tổng.**
- Xuất và **mở xem** các trang catalog: `Catalog-Shots` (frame 150·i+100, i = 0…6), `Catalog-Bust` (0–1), `Showcase-TheLoai` (frame theo thể loại), và **mọi địa điểm có sẵn**: `npm run xem-kit -- --dia-diem` (thêm `--gio=dem` cho ban đêm) → `out/_chung/nhap/dia-diem-<giờ>.png`. Có 25 nơi: Việt cổ, phố, lâu đài, phòng (hiện đại / cổ / hoang / thí nghiệm), vũ trụ, rừng, rừng ma, núi cao, sa mạc, làng quê, thành cổ, nền giấy, nền tối. Danh mục mẫu khung, địa điểm, hiện vật: `src/kit/shots/mau.json`.
- Muốn thử một mẫu với props bất kỳ: ghi file JSON **UTF-8** `{ "mau", "props" }` rồi `npx remotion still Xem-Khung out/<slug>/nhap/x.png --frame=150 --props=<file>` (đừng dùng `Out-File -Encoding ascii` của PowerShell, mất dấu tiếng Việt).
- Trong `phan-canh.json` ghi:
  - `nhanVat`: id → `{ costume, ten, vai, dauHieu: [≥ 2] }`. Mỗi nhân vật một trang phục riêng.
  - `diaDiem`: id → `{ place, time }`.
  - `kitThieu`: **mọi** trang phục, địa điểm, hiện vật, mẫu khung mà câu chuyện cần nhưng kit chưa có:
    ```json
    { "id": "lau-dai-chau-au", "loai": "dia-diem", "ten": "Lâu đài", "moTa": "lâu đài đá châu Âu thời trung cổ, tháp nhọn, cờ, hào nước", "dungO": ["chương mo-dau"] }
    ```
    `loai` là một trong `trang-phuc` | `dia-diem` | `hien-vat` | `mau-khung` | `do-dien` | `khac`. `do-dien` = đồ để DIỄN trong cảnh diễn (đoàn quân, mưa tên, thuyền chìm, phép thuật…): một component có tham số trong kit, id là tên component (PascalCase, vd `MuaTen`). `id` là tên sẽ đăng ký trong kit: trang phục viết camelCase, còn lại viết chữ thường gạch nối. Riêng `mau-khung` và `khac` phải kèm `"vd": { "mau", "props" }` để máy biết chụp thế nào.
  - **Quy tắc bắt buộc KN-028:** Nếu có nhiều nhà nước/triều đại (như Âu Lạc, Nam Việt, Hán...), đạo diễn tổng **phải khai báo các địa điểm cung điện riêng biệt** và đưa phông cung điện mới vào `kitThieu`, tuyệt đối không dùng chung một địa điểm `"cung-dien"`. Nếu có chiến tranh, phải đưa bối cảnh chiến trường và các vũ khí mới cần thiết vào `kitThieu`.
- **Ý tưởng hình** (skill `canh-dien`, đọc TRƯỚC khi ghi): trong `phan-canh.json` thêm `yTuong` cho mỗi chương nội dung:
    ```json
    "yTuong": { "<phase>": {
      "chuyen": "trên hình thật sự xảy ra chuyện gì (không phải lời nói gì)",
      "hinhChuDao": "một hình ảnh riêng của chương, vd 'sương và lau sậy, thuyền hiện ra rồi biến mất'",
      "canhDien": [ { "ten": "phục kích Dạ Trạch", "truoc": "đầm lặng, quân Lương dò đường", "bien": "thuyền nhỏ lao ra từ lau", "sau": "quân Lương rút, sương phủ lại", "doDien": ["ThuyenNho"] } ] } }
    ```
    Đồ diễn nào chưa có trong kit (không có `export const <Ten>` trong `src/kit/**`) phải vào `kitThieu` với `loai: "do-dien"`, và kỹ sư kit **tự làm**, không bỏ cảnh diễn.
- Cổng: `--buoc=nhan-dien`

**Kỹ sư kit** (mỗi món):
1. Đăng ký đúng sổ:
   - Trang phục: thêm vào `costumes.ts`, cùng định dạng (2 dấu cách, `id: {`).
   - Địa điểm: thêm `PLACES` trong `src/kit/shots/common.tsx` và `places` trong `mau.json`. Thường chỉ là ghép phông có sẵn của skill `boi-canh`. (Đặc biệt: các phông cung điện phân hóa cho từng nhà nước hoặc sa trường chiến trận theo KN-028).
   - Vũ khí / Hiện vật: thêm vào `src/kit/props/` (vũ khí mới: đao, kiếm, giáo, kích, cung nỏ, khiên...), `ARTIFACTS` trong `src/kit/shots/Artifact.tsx` và `mau.json`.
   - Mẫu khung: thêm file mới trong `src/kit/shots/`, thêm vào `SHOTS` (`PlanTrack.tsx`) và `shots` trong `mau.json`.
   - **Đồ diễn** (`do-dien`): component mới trong `src/kit/dien/<ten>.tsx` (tạo thư mục nếu chưa có), `export const <Ten>`, **mọi thứ qua props** (số lượng, vị trí, màu, mốc giây bắt đầu/kết thúc, seed), xác định theo frame. Không có ảnh xem thử riêng: người soát xem nó trong ảnh từng nhịp của cảnh diễn (M5).
   - Đồ chỉ đúng với một thời kỳ (trang phục, kiến trúc) thì ghi thêm vào `thoiKy` trong `mau.json` để video thời khác không mượn nhầm.
2. Theo "Luật chung" 2–3: chỉ thêm, dùng lại được. Tuân quy tắc 1 (xác định theo frame) và quy tắc 3 (giấy phép) trong `AGENTS.md`.
3. Chạy `npm run xem-kit -- <slug>`, mở `out/<slug>/nhap/kit-ghep.png` tự xem trước khi giao soát.
4. Chạy `npm run kiem-kit` tới khi đạt.

**Soát kit** (agent khác kỹ sư kit). Mở từng ảnh `out/<slug>/nhap/kit/<id>.png`, đặt cạnh ảnh catalog cùng loại. Ghi `soat-kit.json`:
```json
{ "nguoiLam": "<agent>", "nguoiSoat": "<agent>", "mon": [ { "id": "lau-dai-chau-au", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" } ] }
```
Mỗi khoá trả lời câu hỏi cùng tên trong `SOAT_KIT` (`scripts/lib/san.mjs`): ghi `"dat"` hoặc **lỗi cụ thể** (chỗ nào, sai gì, nên sửa sao). Món có lỗi thì kỹ sư sửa, chạy lại `xem-kit`, rồi soát lại. Cổng chặn bản soát cũ hơn ảnh.
Cổng: `--buoc=nhan-dien` (gồm cả kit)

## M4 · Đạo diễn từng chương (song song)
- Ghi **`src/videos/<slug>/khung/<chương>.json`** = `{ "chuong": "<phase>", "khung": [ … ] }`.
  - Định dạng khung xem `doi-ngu` Vai 2. Id khung có tiền tố theo thứ tự chương (chương 3: `k301`, `k302`…).
  - Không sửa `phan-canh.json` và file của chương khác. Thiếu nhân vật hoặc địa điểm thì báo đội trưởng để đạo diễn tổng thêm.
- Lời nhân vật: thêm `"thoai": [{ "tu", "den", "text", "ai", "kieu": "speech|think|shout|whisper", "ben": "trai|giua|phai" }]` vào khung. `text` chép đúng câu trong `bubbles` của cảnh; giây tính từ đầu khung.
- Tự chạy tới khi đạt:
  - `npm run kiem-phan-canh -- <slug> --code --tu-dong --chuong=<phase>`
  - `npm run anh-khung -- <slug> --chuong=<phase>`, rồi mở `khung-ghep-<phase>.png` tự xem.
- Ngoài cổng, đạo diễn tự giữ những điều sau (đúng với mọi thể loại):
  - Mở chương bằng khung cho biết đang ở đâu (Establishing / MapShot) hoặc một hình mạnh.
  - **Khoảnh khắc đắt giá là CẢNH DIỄN** (khung `"mau": "tu-dung"`), không phải cận mặt. Làm theo skill `canh-dien`: viết component trong `src/videos/<slug>/scenes/`, đăng ký trong `index.tsx`: `planScenes(plan, kichban, { k205: PhucKichDaTrach })`, và ghi `"dien": [{ "at": 0.5, "viec": "..." }, …]` (≥ 3 nhịp, giây từ đầu khung) vào khung. `anh-khung` chụp mỗi nhịp một ảnh.
  - Khung kể (mẫu dựng sẵn) để giới thiệu ai, ở đâu; cảnh diễn để cho thấy chuyện xảy ra. Cả video ≥ 25% thời lượng là cảnh diễn, mỗi chương nội dung ≥ 1. **Cần cả hai**: cảnh diễn không thay được thẻ tên.
  - **Trận đánh dùng mẫu `TranDanh`** (nhân vật kit chém, bắn, ngã: skill `canh-dien`). Không tự vẽ người.
  - **Mỗi nhân vật chính có khung giới thiệu** (Portrait hoặc Cards có tên) trước hoặc ngay lần đầu xuất hiện. Vai phụ, đám đông ghi `"phu": true` trong `nhanVat`.
  - **Video lịch sử có ≥ 1 khung bản đồ** (`MapShot`, địa hình sẵn) khi lời nói tới địa danh, hành quân hay lãnh thổ.
  - Tên người, nơi, vật hiện đúng lúc lời đọc tới (mốc từ `voice.words`).
  - Mỗi khung có ít nhất một chuyển động có nghĩa: máy đẩy hoặc lia, người làm việc gì đó, vật bay vào.
  - Chữ trên hình ít và lớn. Không đặt hai khung liền cùng mẫu và cùng người.
  - **Quy tắc bối cảnh & chiến trường KN-028 (BẮT BUỘC):** Không phải cùng một nhân vật/hành động thì không dùng lại bối cảnh; nhân vật mới ở phe/nơi khác phải có bối cảnh mới; các nhà nước khác nhau phải có cung điện riêng; cảnh chiến tranh phải có bối cảnh chiến trường thực thụ, lính đông phân tầng, tướng nổi bật và vũ khí đa dạng.
- **Làm chương nội dung ĐẦU TIÊN trước, rồi DỪNG chờ người dùng duyệt** (trừ khi `kichban.json` có `"boDuyet": true`):
  1. Chương đó qua `kiem-phan-canh --chuong=<phase>`, `npm run anh-khung -- <slug> --chuong=<phase>`, `npm run kiem-chu -- <slug> --chuong=<phase>`.
  2. Gửi người dùng đường dẫn `out/<slug>/nhap/khung-ghep-<phase>.png` (kèm 2–3 dòng: các cảnh diễn, thẻ tên, bản đồ của chương), hỏi: "Duyệt hướng hình này không, hay cần sửa gì?"
  3. **Chờ câu trả lời.** Chỉ khi người dùng đã trả lời mới ghi `out/<slug>/nhap/duyet.json` = `{ "chuong", "nguoiDuyet": "nguoi-dung", "ketQua": "dat" | "<điều cần sửa>", "loiNguoiDung": "<chép nguyên văn>" }`. Tự ghi "dat" khi chưa hỏi là sai việc.
  4. Có góp ý thì sửa chương đó, áp góp ý cho cả các chương sau, hỏi lại. Duyệt xong mới làm các chương còn lại.
- **Kiểm chữ bằng máy:** `npm run kiem-chu -- <slug> [--chuong=<phase>]` chụp mỗi khung hai lần (có chữ / ẩn chữ). Chữ nằm trên hình rối (người, vật) hoặc sát mép thì báo lỗi, kèm ảnh tô đỏ trong `out/<slug>/nhap/kiem-chu/`. Nhãn bản đồ trùng hoặc chồng nhau do `kiem-phan-canh` bắt.
- Cổng: `--buoc=phan-canh` (gồm cả kiểm chữ, duyệt, soát cảnh diễn), chạy khi mọi chương đã xong.

## M5 · Soát khung (mỗi chương một người, khác đạo diễn chương đó)
Mở **ảnh ghép của chương** `out/<slug>/nhap/khung-ghep-<phase>.png` (có cả các nhịp `-b1`, `-b2`… của cảnh diễn) và đọc câu lời của từng khung. **Chỉ mở ảnh lớn** `out/<slug>/nhap/khung/<id>.png` của khung nghi có lỗi (chữ nhỏ khó đọc, chỗ nghi bị đè) — đỡ tốn token, ảnh ghép đủ để thấy bố cục, lặp hình và hành động. Ghi `out/<slug>/nhap/soat-khung/<phase>.json`:
```json
{ "chuong": "<phase>", "nguoiDung": "<agent đạo diễn chương>", "nguoiSoat": "<agent>",
  "khung": [ { "id": "k301", "chu": "dat", "bocCuc": "dat", "nhanVat": "dat", "khopLoi": "dat", "dep": "chữ 'Lâu đài' trắng trên trời trắng, khó đọc → đổi time sang chieu" } ] }
```
- Mỗi khoá trả lời câu hỏi cùng tên trong `SOAT_KHUNG`: `chu` (chữ không bị đè, không tràn), `bocCuc` (không ô trống vô lý), `nhanVat` (mặt rõ, đúng trang phục và vai), `khopLoi` (hình đúng điều lời nói), `dien` (chỉ cảnh diễn: xem `<id>-b1`, `-b2`… theo thứ tự, thấy rõ trước → biến cố → sau; khung mẫu ghi `dat`), `dep` (hợp bối cảnh, không lỗi vẽ; kiểm tra nghiêm KN-028: không dùng chung cung điện cho nhiều nhà nước, cảnh chiến tranh phải có chiến trường và vũ khí đầy đủ).
- Ghi `"dat"` nghĩa là bạn chịu trách nhiệm: soát cuối thấy lỗi ở khung bạn ghi `dat` thì cả chương phải soát lại.
- Có lỗi thì đạo diễn chương sửa, chạy lại `anh-khung --chuong`, rồi soát lại. Cổng biết ảnh nào đã cũ nhờ dấu vân tay phần hình: thêm tiếng động không làm ảnh cũ, đổi bất cứ thứ gì nhìn thấy thì phải chụp và soát lại.

Cổng: nằm trong `--buoc=phan-canh`

## M6 · Âm thanh
- Thêm `sfx` vào khung (`"id@giây"` hoặc `"id@giây:âmLượng"`, giây tính từ đầu khung; tra bằng `node scripts/sfx/list.mjs`).
- Ghi `music` cho từng cảnh theo không khí chương (`npm run music:list -- <mood>`; `null` = cố ý im lặng).
- Mỗi khoảnh khắc đắt giá có ≥ 1 tiếng động. Tiếng lớn đặt vào khoảng nghỉ giữa hai câu.
- Chỉ sửa trường `sfx` trong file khung.

Cổng: `--buoc=am-thanh` (tự chạy `npm run mix`: giọng phải nổi hơn nền).

## M7 · Đăng YouTube
Làm `thumbnail.tsx`, `youtube.json` và export thumbnail trong `index.tsx` theo skill `dang-youtube`.
Cổng: nằm trong `--buoc=render`

## M8 · Render
`npm run render -- <slug>` là **lệnh cuối cùng có sửa file**; sửa gì sau đó thì render lại.
Cổng: `--buoc=render` (tự chạy `soat-hinh`, đo chuyển động). Cổng báo đoạn đứng yên kèm mm:ss và tên cảnh. Khi đó:
1. Đội trưởng giao đạo diễn chương có đoạn đó sửa.
2. Soát lại các khung vừa sửa (M5).
3. Render lại.

## M9 · Soát cuối (agent chưa làm bước nào)
- Xem `out/<slug>/nhap/soat-16.png`, `soat-khoanh-khac.png` và thumbnail. Chỉ mở thêm ảnh khung lớn khi hai ảnh tổng cho thấy chỗ nghi.
- Ghi `out/<slug>/nhap/soat-cuoi.json` `{ "nguoiSoat", "nhip", "khoanhKhac", "moDau", "chu", "tieng", "thumbnail", "coY" }`, mỗi khoá trả lời câu hỏi cùng tên trong `SOAT_CUOI`.
- Có lỗi thì giao lại đúng vai, rồi chạy lại các cổng từ bước đó trở đi.

Cổng: `--buoc=render` (gồm YouTube, render, soát cuối), rồi `npm run kiem-video -- <slug>`. Đạt đủ thì máy ghi báo cáo cho người dùng và thêm ảnh mốc để các lần sửa kit sau không làm hỏng video này.

## M10 · Dọn dẹp nháp và file thừa (BẮT BUỘC sau khi nghiệm thu)
- Ngay sau khi lệnh cổng tổng `npm run kiem-video -- <slug>` in `✔ ĐẠT ĐỦ 6 BƯỚC` và xuất báo cáo bàn giao:
  - **Tự động chạy dọn dẹp nháp:** `npm run don-dep -- <slug> --xoa` để xoá sạch toàn bộ thư mục nháp `out/<slug>/nhap/` (ảnh kiểm tra, stem đo âm thanh mix, file tạm render...), giải phóng ngay hàng trăm MB bộ nhớ đĩa cho máy.
  - **Kiểm tra file tạm:** dọn dẹp các tệp `*.tmp.mp4` hoặc file rác trong Temp.
  - **Bộ file bàn giao tại `out/<slug>/` được bảo toàn nguyên vẹn 100%:** `<slug>.mp4`, `.srt`, `-thumbnail.jpg`, `-youtube.txt`, `-credits.txt`, `-bao-cao.md`.
- Tuyệt đối không để lại thư mục nháp sau khi video đã nghiệm thu hoàn tất.

## Mức sàn (cổng đo; số chung, thể loại chỉnh trong `SAN_THE_LOAI`)
| Đo | Sàn chung | Ở đâu |
|---|---|---|
| Khung mỗi phút, từng chương | 5–14 | kiem-phan-canh |
| Khung cận / đặc tả, từng chương | ≥ 25% | kiem-phan-canh |
| Khung không phải mặt người (Artifact / MapShot / Establishing / tự dựng), từng chương | ≥ 1 | kiem-phan-canh |
| Mẫu khung khác nhau (chương ≥ 6 khung) | ≥ 3 | kiem-phan-canh |
| Một khung dài tối đa (máy đứng: 12 s) | 15 s | kiem-phan-canh |
| Số khung trong 20 giây đầu video | ≥ 3 | kiem-phan-canh |
| Chữ trên hình có trong lời hoặc thoại | 100% | kiem-phan-canh |
| Thẻ người (Cards) trống ô giữa | 0 | kiem-phan-canh |
| Thời lượng là cảnh diễn (giải thích: 15%) | ≥ 25% | kiem-phan-canh |
| Cảnh diễn mỗi chương nội dung; khoảnh khắc đắt giá là cảnh diễn | ≥ 1; 100% | kiem-phan-canh |
| Nhịp `dien` mỗi cảnh diễn | ≥ 3 | kiem-phan-canh |
| Một nhân vật làm chân dung, mỗi chương | ≤ 2 | kiem-phan-canh |
| Một hiện vật xuất hiện | 1 lần | kiem-phan-canh |
| Đồ gắn thời kỳ dùng sai thời | 0 | kiem-phan-canh |
| Nhân vật chính có thẻ tên trước/lúc xuất hiện đầu | 100% | kiem-phan-canh |
| Khung bản đồ (video lịch sử) | ≥ 1 | kiem-phan-canh |
| Khoảnh khắc đắt giá (mỗi chương giữa ≥ 1) | ≥ 3 | kiem-video kich-ban |
| Lặng cuối cảnh | ≤ 4 s | kiem-video giong |
| Tổng thời lượng so với mục tiêu | ±15% | kiem-video giong |
| CER mỗi câu | ≤ 0,08 | kiem-video giong |
| Giọng nổi hơn nền | ≥ 10 dB (≤ 10% số câu ở 6–10 dB) | kiem-video am-thanh |
| Trung vị chuyển động | ≥ 2,5 | kiem-video render |
| Số giây gần đứng yên | ≤ 5% | kiem-video render |
| Đoạn đứng yên ≥ 6 s | 0 | kiem-video render |

Đây là **sàn chặn làm ẩu**, không phải đích. Đạt sàn mà xấu thì người soát vẫn ghi lỗi.

## Khi kẹt (để dây chuyền luôn về đích)
- **Món kit 3 vòng vẫn không qua soát:** ghi `"thayThe": "<id có sẵn gần nhất>"` vào món đó, rồi đạo diễn tổng đổi `nhanVat` / `diaDiem` sang đồ thay thế.
- **Đồ diễn 3 vòng vẫn xấu:** làm cảnh diễn đơn giản hơn bằng đồ có sẵn (ít nhân vật hơn, hành động rõ hơn), nhưng **vẫn là cảnh diễn**, không lùi về khung cận mặt.
- **Khung sửa 3 vòng vẫn lỗi:** đổi sang mẫu đơn giản đáng tin (Portrait cỡ trung một người, Artifact, MapShot ít nhãn, Establishing không người đi), ghi lý do vào `lyDo`.
- **Nghi cổng hoặc kit sai** (không phải lỗi của mình): KHÔNG sửa script. Ghi `out/<slug>/nhap/van-de.md` gồm lệnh, nguyên văn lỗi và vì sao nghĩ là cổng sai, rồi đi tiếp bằng phương án dự phòng. Claude đọc file này sau để sửa cổng cho mọi video.
- **Nguồn không mở được:** tìm nguồn khác. Không có thì bỏ dữ kiện đó khỏi lời.
- **Cố ý trái sàn** (vd đoạn lặng 6 giây trước cú giật mình của truyện ma): ghi `"coY": "<lý do cụ thể>"` vào khung hoặc cảnh đó. Người soát cuối đọc mọi `coY` và ghi lỗi nếu lý do không thuyết phục.
