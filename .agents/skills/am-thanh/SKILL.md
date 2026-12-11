---
name: am-thanh
description: Thiết kế âm thanh cho video, gồm hiệu ứng theo từng phân đoạn (kiếm chém, tên bay, gỗ vỡ, té nước, nổ, sấm), âm nền lặp (sông, biển, gió, mưa, lửa, không khí rùng rợn), trống trận, tù và, tiếng đám đông hô xung trận hay reo hò, và nhạc nền. Dùng khi dựng xong hình và cần thêm âm thanh, hoặc khi người dùng nói video "thiếu tiếng", "cần sound".
---

# Âm thanh

Giọng thuyết minh sẽ được người dùng tạo sau (xem skill `giong-doc`). Skill này lo **hiệu ứng âm thanh, âm nền và nhạc**. Mức âm lượng đã chừa chỗ cho giọng đọc.

## Thư viện (`src/kit/audio/sfx-library.json`)
```bash
node scripts/sfx/list.mjs                 # xem tất cả
node scripts/sfx/list.mjs giao-tranh      # lọc theo tag/từ khoá
```
**41 tiếng tự tổng hợp bằng code** (`scripts/sfx/synth.mjs`, CC0 của dự án, nằm ở `public/sfx/gen/`):

| Nhóm | id |
|---|---|
| Vũ khí, giao tranh | `kiem-cham` (4 biến thể), `kiem-vung` (3), `kiem-rut`, `dam-trung` (3), `ten-bay`, `ten-ghim` |
| Chiến tranh | `trong-tran` (3: một tiếng), `trong-tran-nhip` (**lặp**, 96 BPM), `tu-va`, `ho-xung-tran`, `reo-ho` |
| Phá huỷ | `go-vo` (3: thuyền đâm cọc, gỗ vỡ), `no` (nổ), `ken-ket-go` |
| Nước | `toe-nuoc`, `toe-nuoc-lon`, `cheo-thuyen` (**lặp**), `song-nuoc` (**lặp**), `song-bien` (**lặp**) |
| Môi trường | `gio`, `mua`, `lua-chay` (đều **lặp**), `sam-set` |
| Kinh dị | `am-u` (**lặp**), `sam-set` |
| Xây dựng | `go-coc` (3: đóng cọc, vật nặng cắm xuống bùn) |
| Giao diện | `pop` (bong bóng, nhãn bật ra), `vut-chuyen-canh`, `dong-dau` (con dấu, chữ đập xuống) |

**39 bản ghi âm THẬT** (CC0, từ Freesound; id bắt đầu bằng `rec-`, nằm ở `public/sfx/rec/`, nguồn gốc từng file lưu trong `public/sfx/rec/NGUON-GOC.json`):

| Nhóm | id (gọi tên nhóm để xoay vòng) | Ghi chú |
|---|---|---|
| Hô xung trận | `rec-war-cry` (1–6) | 1: ~30 người hô không lời (có cả giọng nữ, nên trộn chung); 2–4: tái hiện trận Hastings thật, toàn nam, ngắn 1–2,7s; 5: hỗn loạn; 6: nhóm "Viking" hô (có thể lẫn tiếng nói) |
| Reo hò | `rec-victory-cheer-1`, `-3`, `rec-victory-cheer-2-viking-skal` | 3 có tiếng huýt sáo (nghe hơi hiện đại) |
| Một người hét | `rec-male-yell` (1–3), `rec-male-yell-4-ha-kiai` ("HA!"), `rec-male-yell-5-hiyaa-kiai` (dài, cần offset) | |
| Hoảng loạn | `rec-men-panic-1` (toàn nam), `rec-men-panic-2` (có nữ) | |
| Quân đội | `rec-army-viking-parade` (diễu hành, trống, tù và; quay ở phố hiện đại) | |
| Kiếm | `rec-sword-clash-1` (đấu kiếm thật), `rec-sword-clash-2-blade-grind`, `rec-sword-battle-vikings` (3,5 phút hỗn chiến kiếm khiên, nền giao tranh tốt), `rec-sword-unsheathe` (1–3) | |
| Cung tên | `rec-arrow-loose-flyby`, `rec-arrow-wood-impact-1` | |
| Gỗ | `rec-wood-break-stress` (gỗ oằn rồi gãy), `rec-wood-crash-2`, `rec-wood-ship-creak-2`, `rec-wood-ship-creak-3-waves` (thuyền gỗ trên biển) | |
| Nước | `rec-water-splash-1`, `-2-rock`, `-3-cannonball` | |
| Trống | `rec-war-drums-1-taiko` (biểu diễn taiko thật 2 phút), `-3-bendir-frame` (nghe giống nhạc), `-4-frame-hit` | |
| Tù và | `rec-war-horn-1-conch-horagai` (ốc biển), `-2-viking`, `-3-medieval`, `-4-shofar` | |

**Bản ghi dài: chọn đoạn bằng `offset` + `trim`.** Vì không nghe được, hãy phân tích bằng máy:
```bash
node scripts/sfx/analyze.mjs rec-sword-clash-1        # biểu đồ độ to + thời điểm các cú đánh mạnh (dùng làm offset)
node scripts/sfx/analyze.mjs rec-victory-cheer-1 4    # + đoạn 4 giây to và đều nhất
```
**Kinh nghiệm:** trộn bản ghi thật CHỒNG LÊN tiếng tổng hợp (thật cho chất liệu, tổng hợp cho độ đầy), ví dụ hô xung trận = `ho-xung-tran` + `rec-war-cry-1` + `rec-war-cry-2`; thuyền đâm cọc = `go-vo` + `rec-wood-break-stress` (offset ở chỗ gãy).
- **Gọi tên nhóm** (ví dụ `"kiem-cham"`) thì hệ thống tự xoay vòng các biến thể, nên nhiều nhát chém liên tiếp không giống hệt nhau.
- `ho-xung-tran` và `reo-ho` là bản tổng hợp, nghe giống đám đông ở xa. Nếu thư viện đã có bản ghi thật cùng loại (`node scripts/sfx/list.mjs dam-dong`) thì ưu tiên bản ghi thật.

## Cách gắn âm thanh: 2 chỗ
**1. Âm thanh cố định của cảnh**: khai báo trong `kichban.json`, theo **giây tính từ đầu cảnh**:
```jsonc
"sfx": [
  { "id": "song-nuoc", "from": 0, "to": 21, "volume": 0.3 },          // âm nền lặp (fade 0,5s tự động)
  { "id": "trong-tran-nhip", "from": 11, "to": 20.8, "volume": 0.45, "fadeOut": 1 },
  { "id": "tu-va", "at": 10.6, "volume": 0.55 },                       // phát 1 lần
  { "id": "kiem-cham", "at": 15.2, "volume": 0.35 },
  { "id": "rec-war-cry-1", "at": 10.4, "offset": 1.05, "trim": 4.5, "volume": 0.7 }, // bản ghi dài: phát 4,5s từ giây 1,05 của file
  { "id": "trong-tran", "from": 1, "to": 5, "every": 0.62 }            // chuỗi đều (bước chân, trống)
]
```
`VideoShell` tự phát âm thanh theo kịch bản, kể cả phần chồng chuyển cảnh.

**2. Âm thanh theo sự kiện trong code cảnh**: dùng khi thời điểm được TÍNH ra (va chạm, cọc rơi, tên bắn). Đặt cạnh hình ảnh và dùng **cùng biến frame**, nên không bao giờ lệch:
```tsx
import { Sfx, SfxLoop, SfxSeries } from "../../../kit/audio/sfx";
{IMPACTS.map((imp, i) => <Sfx key={i} id="go-vo" at={imp} variant={i} />)}       // at = frame trong cảnh
<SfxLoop id="lua-chay" from={385} to={630} volume={[[0, 0], [60, 0.55]]} />       // âm lượng theo keyframe
<SfxSeries id="go-coc" from={30} to={120} every={9} volume={0.6} />
<Sfx id="rec-wood-break-stress" at={imp} offset={12.75} trim={1.4} />          // đoạn gãy gỗ trong bản ghi dài
```
Ví dụ đầy đủ: `src/videos/bach-dang/` (kịch bản và các cảnh `StakesScene`, `BattleScene`).

## Nhạc nền theo giai đoạn (`kit/audio/music.tsx`, kho `src/kit/audio/music-library.json`)
- Tra kho: `npm run music:list` (nhóm theo mood) hoặc `npm run music:list -- hung-trang`.
- **Mood:** `hung-trang` (chiến trận), `cang-thang`, `bi-an`, `u-am` (kinh dị), `bi-trang`, `chien-thang`, `yen-binh`, `a-dong` (nhạc cụ Á Đông), `co-tich`, `vui-tuoi`, `hai-huoc`, `giai-thich`, `vien-tuong`, `trinh-tham`, `intro-jingle`.
- Khai báo **theo cảnh** trong `kichban.json`:
  ```json
  { "id": "battle", "phase": "cao-trao", "music": "hung-trang-xxx", … }
  { "id": "ket",    "music": { "id": "chien-thang-yyy", "volume": 0.8, "offset": 12 } }   // offset: bắt đầu từ giây 12 của bài
  { "id": "jump",   "music": null }                                                       // im lặng (khoảnh khắc giật mình)
  ```
  `"music"` ở cấp video là nhạc mặc định cho cảnh không khai báo.
  - **Cảnh liền nhau cùng id thì nhạc chạy LIỀN** (không phát lại từ đầu); đổi id thì crossfade 1,5s.
  - Nhạc tự nhỏ đi khi có lời đọc (`MIX.duckMusic`).
- Chọn bài theo `music` của giai đoạn trong mô típ (skill `mo-tip`). **Mỗi bài nên dùng ≥ 20 giây**, không đổi dày.
- Nhập thêm nhạc: tải về một thư mục kèm `manifest.json` (`file, mood, title, artist, license, attribution, page_url, license_checked_url, duration_sec, loopable, instruments, notes`), rồi chạy `npm run music:import -- <thư-mục>`.
  - Script **tự từ chối NC/ND/SA**, chuẩn hoá −18 LUFS, lưu bằng chứng ở `public/music/NGUON-GOC.json`.
  - Nguồn nên dùng: FreePD (CC0), OpenGameArt (lọc CC0), Freesound (CC0), YouTube Audio Library (người dùng tự tải). **Tránh Pixabay** (Content ID).
  - Nhạc CC BY: `npm run render` tự đưa dòng ghi công vào mô tả YouTube.

## Bàn trộn và kiểm tra mix (giọng phải NỔI hơn nền)
- Tương quan âm lượng chỉnh ở **một chỗ**: `MIX` trong `src/kit/audio/sfx.tsx`:
  - `voice` 1
  - `sfx` 0.8
  - `music` 0.22
  - `duckOneShot` 0.45
  - `duckLoop` 0.3
  - `duckMusic` 0.4

  Hiệu ứng và nhạc **tự hạ khi có lời đọc** (DuckProvider trong VideoShell).
- **Đo bằng máy:** `npm run mix -- <slug>` render riêng stem giọng và stem nền (hiệu ứng + nhạc), rồi in **độ chênh dB từng câu**.
  - ≥ 10 dB: rõ lời.
  - 6–10 dB: tạm được ở cao trào.
  - < 6 dB: nền át giọng → phải sửa.
- **Cách sửa đúng (bài học Bạch Đằng):** nền át giọng thường do **tiếng lớn đè lên lời** (trống, hô, nổ, đóng dấu). Hạ `volume` không đủ; phải **dời tiếng lớn vào khoảng nghỉ giữa các câu** (`at` ngay trước `from` của câu, hoặc sau khi câu đọc xong), hoặc dời `from` của câu ra sau cú đánh. Chỉ khi vẫn thiếu mới hạ `volume` hay `MIX`.

## Nguyên tắc thiết kế (theo từng phân đoạn)

**Nếu dựng từ clip AI:** xem phần B4 của skill `video-ai` để soát tiếng gốc từng clip, quyết định giữ/tắt/thay và ghi lý do trước khi trộn nhạc. Giữ tiếng khớp hình; kiểm tra cả tại điểm nối. Âm nền có thể cố ý vắng ở các khoảng lặng đã chốt trong brief.
1. **Mỗi cảnh luôn có một âm nền** (sông, gió, phòng kín, đêm…). Thiếu âm nền thì video nghe "rỗng".
2. **Mỗi hành động thấy trên hình phải có tiếng**, đặt đúng frame: vật rơi, va chạm, vung vũ khí, bong bóng hay nhãn bật ra (`pop`), con dấu (`dong-dau`), chuyển cảnh mạnh (`vut-chuyen-canh`).
3. **Nhịp kịch tính:** trống chậm và tù và khi ra quân → trống dồn và hô xung trận khi phản công → va chạm, lửa → reo hò và trống mừng khi thắng.
4. **Độ to cuối cùng do `npm run render` tự chuẩn hoá** (−14 LUFS, đỉnh ≤ −1,5 dBTP), nên chỉ cần chỉnh TƯƠNG QUAN giữa các tiếng.
5. **Mức âm lượng gợi ý** (đã tính phần cho giọng đọc sau này):
   - âm nền 0.15–0.35;
   - trống, nhịp 0.3–0.45;
   - hiệu ứng chính 0.6–1.0;
   - tiếng phụ hay ở xa 0.3–0.4;
   - nhạc nền: khai báo theo cảnh (`music`), mức chung do `MIX.music` quyết định.
6. **Tiếng lớn vào khoảng nghỉ:** trống, hô, nổ, đóng dấu, la hét không đặt trong lúc đang đọc lời (xem phần Bàn trộn).
7. **Đừng chồng quá 6–8 tiếng cùng lúc**, sẽ thành tiếng ồn. Ưu tiên tiếng đúng với thứ đang ở tâm khung hình.
8. Kết video: âm nền lặp tự fade theo `fadeOut`. Tiếng phát một lần không được kéo dài quá điểm tối màn hình.

## Âm thanh theo thể loại
| Thể loại | Âm nền | Điểm nhấn |
|---|---|---|
| lịch sử, chiến tranh | `gio`, `song-nuoc`, `song-bien` | `trong-tran`, `tu-va`, `ho-xung-tran`, `go-vo`, `ten-bay`, `kiem-cham`, `reo-ho` |
| kiếm hiệp | `gio` | `kiem-rut`, `kiem-vung`, `kiem-cham`, `dam-trung` |
| kinh dị | `am-u`, `mua`, `gio` | `sam-set` (cùng `Lightning`), `ken-ket-go` (cửa kẽo kẹt), tạo im lặng trước cú giật mình |
| cổ tích, thiếu nhi | `gio` nhẹ, `song-nuoc` | `pop`, `vut-chuyen-canh` |
| giải thích, top 10 | (nhạc nền) | `pop` khi mỗi ý hiện ra, `vut-chuyen-canh` |
| hài | (nhạc vui) | `dam-trung` + `ImpactText`, `no`, `pop` |

## Thêm tiếng mới
- **Tổng hợp:** viết một công thức `def(id, nhãn, tags, make, loop?)` trong `scripts/sfx/synth.mjs`. Có sẵn các khối: `metalRing`, `thump`, `woodKnock`, `crack`, `crowd`, `drumHit`, bộ lọc `biquad`, `reverb`, `loopify`. Chạy `node scripts/sfx/synth.mjs <id>`.
- **Bản ghi thật:** chỉ dùng **CC0 / public domain** (hoặc CC BY có ghi nguồn), lấy từ Freesound (lọc CC0), OpenGameArt, Wikimedia Commons, Kenney. Các bước:
  1. Tải về một thư mục riêng.
  2. Viết `manifest.json` (gồm `file, category, title, author, license, page_url, file_url, duration_sec, notes`).
  3. Chạy `node scripts/sfx/import.mjs <thư-mục>`. Script **tự từ chối NC/SA/GPL** và chuẩn hoá âm lượng về -18 LUFS.
  4. Bản CC BY có `credit`: thêm vào `kichban.json → credits` (`npm run render` tự gom các dòng ghi nguồn của âm thanh khai báo trong kịch bản).
- **Không dùng** nhạc hay hiệu ứng lấy từ video khác, game thương mại, hoặc "free download" không ghi giấy phép.

## Kiểm tra (mình không nghe được, nên đo bằng máy)
```bash
ffprobe -v error -show_entries stream=codec_type out/<slug>/<slug>.mp4                 # phải có luồng audio
ffmpeg -i out/<slug>/<slug>.mp4 -af ebur128 -f null - 2>&1 | grep -E "I:|Peak"          # độ to: nên −16…−12 LUFS, true peak < −1
ffmpeg -i out/<slug>/<slug>.mp4 -lavfi "showwavespic=s=1920x300:split_channels=1" -frames:v 1 out/<slug>/nhap/wave.png   # xem dạng sóng theo thời gian
```
- Trên ảnh dạng sóng, các đỉnh phải trùng thời điểm sự kiện (đối chiếu với frame ÷ 30).
- Có thể ghép phổ âm thanh của từng tiếng để kiểm tra hình dạng: `showspectrumpic`. **Không dùng `drawtext`** trên máy này (ffmpeg thiếu fontconfig, sẽ crash).
- Cuối cùng **nhờ người dùng nghe thử**, rồi chỉnh âm lượng theo góp ý.
