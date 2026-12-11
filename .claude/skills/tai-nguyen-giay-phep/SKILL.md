---
name: tai-nguyen-giay-phep
description: Danh sách nguồn tài nguyên ĐÃ KIỂM TRA GIẤY PHÉP cho video YouTube có kiếm tiền (nhân vật, icon, con vật, avatar, font tiếng Việt, bản đồ, nhạc, hiệu ứng âm thanh, texture), cách thêm icon và font vào dự án, và cách ghi nguồn. Dùng trước khi đưa BẤT KỲ tài nguyên bên ngoài nào vào video, hoặc khi người dùng hỏi "có được dùng không".
---

# Tài nguyên và giấy phép

Nguyên tắc: **chỉ dùng tài nguyên có giấy phép cho phép thương mại**. Ưu tiên CC0, MIT, Apache, OFL. Dùng CC BY được, nhưng phải ghi nguồn. **Tránh** NC (phi thương mại), cẩn thận với SA/GPL, và **cấm** nguồn không rõ giấy phép.
Các báo cáo nghiên cứu chi tiết (kiểm tra ngày 29/10/2026) nằm trong thư mục `nghien-cuu/` cạnh file này.

## Đang dùng trong dự án (đã kiểm tra)
| Tài nguyên | Giấy phép | Ghi nguồn? | Ở đâu |
|---|---|---|---|
| Open Peeps (đầu nhân vật) qua `react-peeps@0.1.10` | Hình: CC0 (Pablo Stanley); code: MIT | Không bắt buộc (nên ghi) | `characters/*` |
| Thân, trang phục, mũ, bối cảnh, hiệu ứng tự vẽ | của dự án | — | `src/kit/**` |
| Fluent Emoji Flat (Microsoft) qua `@iconify-json/fluent-emoji-flat` | MIT | Không | `Icon` |
| Noto Emoji (Google) qua `@iconify-json/noto` | Apache-2.0 | Không (giữ thông báo) | `Icon` |
| game-icons.net qua `@iconify-json/game-icons` | **CC BY 3.0** | **Có**: "Icons by game-icons.net contributors (CC BY 3.0)" | `Icon` |
| DiceBear, các style CC0: `notionists lorelei openPeeps thumbs pixelArt …Neutral` | CC0 | Không | `Avatar` |
| Natural Earth qua `world-atlas@2.0.2` | Public domain | Không | `maps/geo.tsx` |
| Natural Earth 10m (sông, hồ, đỉnh núi) | Public domain | Không | `maps/data/dia-hinh.json` (`scripts/maps/lay-dia-hinh.mjs`) |
| Độ cao: AWS Terrain Tiles (Mapzen) — vùng Đông Á từ SRTM, GMTED2010, ETOPO1 | Public domain (các nguồn vùng này) | Không bắt buộc; nên ghi "Độ cao: SRTM/GMTED/ETOPO1 qua Terrain Tiles" | `public/maps/*.jpg` |
| Google Fonts trong `core/fonts.ts` (12 font, đều có tiếng Việt) | OFL-1.1 | Không | `font()` |
| Hiệu ứng âm thanh tự tổng hợp (`public/sfx/gen/`, scripts/sfx/synth.mjs) | CC0 của dự án | Không | `Sfx` |
| 39 bản ghi âm thật từ Freesound (`public/sfx/rec/`, nguồn gốc: `NGUON-GOC.json`) | CC0, đã kiểm tra trên trang của từng file | Không (nên giữ NGUON-GOC.json làm bằng chứng nếu bị Content ID) | `Sfx id="rec-…"` |
| Remotion | Miễn phí cho cá nhân và công ty ≤ 3 người | — | **Công ty lớn hơn phải mua Company License** |

## Thêm icon / con vật / đạo cụ
```bash
node scripts/icons.mjs search tiger horse boat      # tìm trong 3 bộ đã duyệt (tên tiếng Anh)
node scripts/icons.mjs add fluent-emoji-flat:tiger  # chép vào src/kit/props/icons.generated.json (kèm giấy phép)
```
```tsx
<Icon name="fluent-emoji-flat:tiger" x={800} y={700} size={200} flip rotate={-5} />
```
- Chỉ các bộ trong `SETS` của `scripts/icons.mjs` được phép dùng. Muốn thêm bộ Iconify khác: đọc `node_modules/@iconify-json/<bộ>/info.json` → `license.spdx`. Chỉ thêm nếu là MIT, Apache, CC0 hoặc CC BY (CC BY phải ghi `credit`). **Cấm** `cbi` và `ps` (NC).
- Nếu video dùng icon game-icons, thêm dòng credit vào `kichban.json → credits`. Hàm `iconCredits([...tên])` trả về sẵn các dòng cần ghi.

## Thêm font
`node scripts/check-font.mjs TenFont`: nếu ra ✔ (có tiếng Việt) thì import `loadFont` vào `core/fonts.ts`, thêm 1 dòng vào `LOADERS`.
Font gợi ý đã kiểm (đều có tiếng Việt): Texturina, Tektur, Exo2, Nunito, CormorantGaramond, ShantellSans, Itim.
Font phổ biến nhưng **không có tiếng Việt**: Creepster, Nosifer, Orbitron, Audiowide, Fredoka, Comic Neue, Ma Shan Zheng.

## Avatar DiceBear có ghi nguồn
Các style `adventurer bigEars bigSmile croodles dylan funEmoji micah miniavs personas toonHead` là **CC BY 4.0**. Muốn dùng thì thêm tên style vào `CC0_AVATAR_STYLES` (đổi tên thành danh sách cho phép) và ghi credit. Dòng credit lấy từ `collection.<style>.meta.license`.

## Lưu ý bản ghi "vintage"
Thư viện vintage của craigsmith trên Freesound (hiệu ứng Hollywood 1930–80 được số hoá) ghi CC0, nhưng người đăng có thể không phải chủ sở hữu gốc. Dự án **không nhập** 16 file này, giữ an toàn cho kênh có kiếm tiền.

## Nhạc và hiệu ứng âm thanh (nguồn bổ sung, người dùng tự tải)
| Nguồn | Giấy phép | Lưu ý |
|---|---|---|
| YouTube Audio Library | Theo từng bài; một số bài cần ghi nguồn | An toàn nhất về Content ID. Chỉ tải được trong YouTube Studio |
| Kenney audio (kenney.nl) | CC0 | Hiệu ứng UI, va chạm, RPG |
| Freesound | Theo từng file | Lọc **CC0**; CC BY thì ghi tên, tác giả, link; **tránh NC** |
| Incompetech (Kevin MacLeod) | CC BY 4.0 | Ghi: `"Tên bài" Kevin MacLeod (incompetech.com) / Licensed under Creative Commons: By Attribution 4.0` |
| Pixabay Music | Pixabay License | Có thể bị Content ID claim: **giữ file License Certificate** để khiếu nại |
| OpenGameArt | Theo từng mục | Chỉ dùng CC0 / CC BY / OGA-BY; tránh SA/GPL |

Cách gắn âm thanh vào video: đặt file vào `public/audio/`, rồi dùng `<Audio src={staticFile("audio/x.mp3")} volume={0.3} />` của Remotion. Hiệu ứng âm thanh đặt trong `<Sequence from={frame}>`. **Mỗi bài nhạc phải ghi vào `credits`.**

## Nguồn nhân vật khác (chưa tích hợp; xem `nghien-cuu/`)
- **Humaaans** (CC0): toàn thân, thân và chân tách lớp.
- **Kenney** (CC0): phải tải tay rồi lưu vào repo.
- **LPC sprites**: nhiều giấy phép, ghi nguồn rất kỹ, rủi ro SA.
- **Quaternius**: giấy phép riêng, không phân phối lại file gốc.
- **KayKit** (CC0, 3D).
- **Mixamo**: miễn phí qua tài khoản Adobe.
- **VRM**: theo từng model.

## Không dùng
unDraw (cấm đóng gói lại), GADM và CShapes (cấm thương mại), Spine (phải mua), ảnh, nhạc hay video lấy từ Google hoặc từ video khác, tranh của hoạ sĩ không ghi giấy phép.

## Giọng đọc AI
VieNeu-TTS v3 Turbo (Apache-2.0, cho phép kiếm tiền). Hồ sơ bằng chứng: `licenses/`. Khi tải lên YouTube **bật khai báo nội dung tổng hợp** (không ảnh hưởng kiếm tiền). **Không dùng OmniVoice** (CC-BY-NC). Không nhân bản giọng người khác khi chưa có đồng ý.
- Kokoro-82M cho giọng tiếng Anh: trọng số và thư viện suy luận Apache-2.0, hồ sơ tại `licenses/GIONG-DOC-KOKORO.md`. Dùng `af_heart` (Anh Mỹ) hoặc `bf_emma` (Anh Anh); ghi nguồn trong `credits`.
- Giọng **có tên trong bảng 23 giọng của model card** (chắc chắn nhất): Thanh Bình, Anh Khôi, Minh Đức, Mai Anh, Ngọc Linh, Quỳnh Anh… (bảng đầy đủ: `licenses/vieneu-v3-turbo-README-2026-10-30.md`).
- Giọng **mới ở SDK 3.8.x**: Thiện Minh, Thiền Tâm Đức, Hải Đăng. Vẫn nằm trong file `voices_v3_turbo.json` mà giấy phép Apache-2.0 và câu "người lồng tiếng đã đồng ý" áp dụng, nhưng card chưa nêu đích danh. Rủi ro thấp; muốn chắc 100% thì đăng Issue hỏi tác giả (mẫu trong `licenses/GIONG-DOC-THIEN-MINH.md`).

## Lời thuyết minh và nội dung (bản quyền không chỉ là hình và tiếng)
- **Tự viết lời bằng câu của mình.** Dữ kiện lịch sử không có bản quyền, nhưng câu chữ thì có. **Không chép nguyên câu** từ Wikipedia (CC BY-SA: chép là phải ghi nguồn và chia sẻ cùng giấy phép), sách, báo, hay kịch bản video của kênh khác. Đọc nhiều nguồn rồi viết lại.
- **Nhân vật có chủ** (Doraemon, Marvel, Pokémon, nhân vật game, phim) không đưa vào video, kể cả vẽ lại. Truyện dân gian, nhân vật lịch sử, nhân vật văn học đã hết bản quyền (Sherlock Holmes nguyên tác…) thì dùng được.
- **Người thật:** không dùng ảnh chụp thật (đều vẽ lại bằng kit). Kể về người thật (nạn nhân, nghi phạm) thì theo skill `mo-tip` mục 4b.
- **Chính sách "nội dung không chân thực" (trước gọi là nội dung lặp lại) của YouTube:** video làm hàng loạt theo khuôn, ít khác nhau, đọc máy mà không có giá trị riêng có thể bị **tắt kiếm tiền cả kênh**. Mỗi video phải có kịch bản riêng, nghiên cứu thật, hình dựng theo câu chuyện (skill `dao-dien-hinh-anh`), không dùng lại nguyên cảnh của video khác.

## Quy trình ghi nguồn
1. Mỗi tài nguyên có yêu cầu ghi nguồn thì thêm 1 dòng vào `kichban.json → credits`.
2. `npm run render -- <slug>` sẽ sinh `out/<slug>/<slug>-credits.txt`.
3. Dán file đó vào mô tả YouTube.
4. Nội dung AI hoặc tổng hợp trông như thật thì bật nhãn "nội dung đã chỉnh sửa/tổng hợp" khi đăng. Hoạt hình cartoon thường không cần.
