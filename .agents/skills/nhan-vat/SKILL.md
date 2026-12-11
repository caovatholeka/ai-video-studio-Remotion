---
name: nhan-vat
description: Dùng nhân vật trong video, gồm nhân vật bán thân (Bust), toàn thân có khớp xương (Puppet), người que, avatar đám đông, kèm 31 trang phục, 20 loại mũ và 17 tư thế. Dùng khi cần đặt nhân vật vào cảnh, cho nhân vật đi, chạy, đánh, nói, đổi nét mặt, hoặc thêm trang phục, mũ, tư thế mới.
---

# Nhân vật

Có 2 hệ nhân vật dùng **chung một tủ đồ** (`src/kit/characters/bust/costumes.ts`) và **chung bộ mũ** (`src/kit/characters/headgear.tsx`). Phần đầu lấy từ **Open Peeps** (react-peeps, CC0/MIT). Thân được tự vẽ cùng nét để hợp với trang phục cổ trang.

Xem bằng hình: ảnh tĩnh `Catalog-Bust` frame 0–1 (31 nhân vật), `Catalog-Puppet` frame 0 (tư thế), 1–2 (tủ đồ toàn thân), 3 (người que).

## 1. Bust: nhân vật bán thân (cận cảnh kể chuyện, nhân vật trên thuyền)
```tsx
<Bust costume="vnTuong" face="Serious" talking talkFace="Explaining" headTilt={3} flip
      raise={0..1} hold="sword" seed={2} transform={placeBust(x, vaiY, scale)} />
```
- **Hệ toạ độ unit** (theo Open Peeps): đầu x 250–670, y 50–520; miệng ≈ (560, 420); cổ (470, 560); vai y≈600; đáy thân y≈1215.
- `placeBust(x, shoulderY, scale)`: đặt vai tại (x, shoulderY) trên khung hình. scale 0.8 là cận cảnh (thân cao ~1000px), 0.3 là trung cảnh, 0.19 là lính trên boong thuyền.
- Miệng trên màn hình: `[x + 90*scale, shoulderY − 200*scale]` (nếu `flip` thì `x − 90*scale`).
- Mặc định **nhìn sang phải**; dùng `flip` để nhìn sang trái. Hai nhân vật đối thoại thì người bên phải nên được `flip`.
- `raise` (0..1, có thể truyền thẳng `spring(...)`): giơ tay phải lên. `hold` là vật cầm trên tay: `sword | torch | staff | scroll | flag | lantern | fist`.
- `backProp`: `"spear"` (giáo dựng bên cạnh) hoặc `"sword"` (kiếm đeo sau lưng).
- `talking` + `talkFace`: nét mặt luân phiên mỗi 5 frame, giả lập miệng đang nói.
- Bán thân **phải bị che ở phía dưới**, hoặc đáy vượt khỏi khung (đáy = vaiY + 595*scale ≥ 1090).

## 2. Puppet: toàn thân có khớp xương (hành động)
```tsx
<Puppet costume="kiemKhach" pose="thuThe" x={700} y={1000} scale={0.5}
        hold="sword" itemAngle={-60} flip face="Driven" variant="peeps|stick" rotate={0} />
```
- `(x, y)` là **điểm chạm đất** dưới hông. Chân tự bám đất theo tư thế, nên ngồi và quỳ đều đúng. Chiều cao ≈ 1000 × scale (px).
- `pose`: tên tư thế có sẵn, hoặc object `Pose` tuỳ ý.
- Miệng: `puppetMouth(x, y, scale, flip)` trả về toạ độ thế giới; đổi sang toạ độ màn hình bằng `toScreen(cam, …)`.
- `variant="stick"` cho ra **người que**, dùng chung tư thế.
- `hold`: `sword | spear | staff | torch | lantern | book | fan`. `itemAngle` xoay vật cầm so với cẳng tay (180 = dựng ngược lên).
- `rotate`: xoay cả người quanh điểm chạm đất, dùng cho nằm hoặc bay lơ lửng (ví dụ phi hành gia `rotate={-12}`).

### Tư thế (`src/kit/characters/puppet/poses.ts`)
`dung, chaoTay, chiTay, reoHo, suyNghi, khoanhTay, ngoi, ngoiBet, quy, cuiChao, thuThe, dam, giuongKiem, chemXuong, nga, soHai, chongNanh`
- Chu kỳ chuyển động: `walkPose(f * 0.18, stride?)` (đi), `runPose(f * 0.32)` (chạy).
- **Quãng đường phải tính bằng hàm chống trượt, KHÔNG tự đoán tốc độ:**
  ```tsx
  x = x0 + walkTravel(f, 0.18, stride) * scale   // đi sang phải (flip thì x0 − …)
  x = x0 + runTravel(f, 0.32) * scale            // chạy
  // tư thế tự chế: groundTravel(f, (k) => myPose(k), (k) => "f" | "b")
  ```
  Đi/chạy một đoạn rồi dừng: `walkTravel(Math.min(f, fDung))`. Tham khảo: đi ≈ 9px/frame, chạy ≈ 26px/frame ở scale 0.5. Đã đo chân trụ trượt 0px.
- **Bài học:** (1) gối phải gập ở pha chân VUNG tới, không phải pha đạp ra sau (làm sai thì nhìn như đi giật lùi); (2) rig không có cổ chân, nên chân trụ phải xác định theo PHA (`stanceOf`), không lấy "chân thấp hơn".
- Chuyển giữa các tư thế: `posePlay(f, [{at:0,pose:"dung"},{at:20,pose:"giuongKiem"},{at:28,pose:"chemXuong"}])`.
- Pha trộn: `mixPose(POSES.dung, POSES.chiTay, t)`. Vẫy tay: `waveArm(POSES.chaoTay, f)`.
- Quy ước góc (nhân vật nhìn PHẢI): vai và hông = 0 là buông thẳng, dấu + là vung ra trước. Khuỷu + gập cẳng tay lên trước; gối + gập cẳng chân ra sau; `lean` + là đổ người về trước.
- **Đã gặp:** tay giơ cao (vai > 150°) **sẽ che mặt** vì tay trước vẽ đè lên đầu. Giữ vai ≤ 140° và tăng khuỷu nếu cần giơ cao.

## 3. Tủ đồ (`COSTUMES`), lọc theo thể loại bằng `costumesByTag("kinh-di")`
| Nhóm | id |
|---|---|
| Việt cổ | `vnTuong vnLinh vnNongDan vnNuTuThan vnQuan vnVua vnThayDo` |
| Phương Bắc | `bacLinh bacTuong` |
| Kiếm hiệp / Á Đông | `kiemKhach nuHiep daoSi nhaSu samurai` |
| Phương Tây / giả tưởng | `vuaTay hiepSi phapSu phuThuyAc congChua haiTac` |
| Hiện đại | `vanPhong hocSinh bacSi canhSat thamTu dauBep` |
| Viễn tưởng | `phiHanhGia cyberpunk` |
| Kinh dị | `maCaRong xacSong honMa` (`honMa` là hồn ma trùm vải, `special: "ghost"`) |

### Thêm trang phục mới
Chép một mục gần giống trong `COSTUMES`, rồi đổi các trường:
- `torso` (màu áo), `armor {fill,trim}`, `pauldrons`, `cape`, `capeLining`, `capeHighCollar`.
- `collar.style`: `cross` (giao lĩnh), `v`, `round`, `mandarin`, `suit` (kèm `tie`), `shirt`, `yem` (yếm).
- `emblems[]`: `mirror square dragon tabard star badge buttons doubleButtons panel pocketPens lamellar patches jewel necklace neon`.
- `belt {fill, buckle, tails}`, `strap`, `scarf`, `backProp`.
- `headgear` + `headgearColor/Accent`, `hair`, `facialHair`, `face`, `accessory`, `skin`.
- `body {pants, shoes, skirt: "knee"|"ankle", skirtColor}`: dùng cho bản toàn thân (áo bào, váy).
- Thêm `tags` theo thể loại. Sau đó **xuất `Catalog-Bust` và `Catalog-Puppet` ra xem**.

### Mũ (`HeadgearId`)
`hairpin helmetDome helmetSpike helmetGeneral nonLa khanXep muCanhChuon crownEast crownWest tiara wizardHat knightHelmet kabuto headband hood khanMoQua policeCap chefHat astronaut`
- Vẽ trong hệ unit của đầu: đỉnh đầu y≈40–60; tai x 270–340, y 310–400; **lông mày phía trước y≈255–290** (mép mũ phía trước phải ≤ y 240, nếu không sẽ che mắt).
- Phần cần nằm SAU đầu (cánh mũ, mũ trùm, khăn) vẽ trong `HeadgearBack`.

### Giá trị hợp lệ của react-peeps
- **face:** `Angry Awe Blank Calm CalmNM Cheeky CheersNM Concerned ConcernedFear Contempt Cute Cyclops Driven EatingHappy Explaining EyesClosed Fear Hectic LoveGrin LoveGrinTeeth Monster OldAged Rage Serious Smile SmileBig SmileLol SmileNM SmileTeeth Solemn Suspicious Tired VeryAngry`
- **hair:** `Afro Bald BaldSides BaldTop Bangs BangsFilled BantuKnots Beanie Bear Bun BunCurly BunFancy Buns CornRows FlatTop FlatTopLong GrayBun GrayMedium GrayShort HatHip Hijab Long LongAfro LongBangs LongCurly Medium MediumBangs MediumLong MediumShort MediumStraight Mohawk MohawkDino Pomp ShavedRight ShavedSides ShavedWavy Short ShortCurly ShortMessy ShortScratch ShortVolumed ShortWavy Turban Twists TwistsVolumed …`
- **facialHair:** `None Chin Dali Full FullMajestic FullMedium Goatee GoateeCircle GrayFull Handlebars Imperial MajesticHandlebars MoustacheThin Painters PaintersFilled Swashbuckler Yosemite`
- **accessory:** `None Eyepatch GlassAviator GlassButterfly GlassRound GlassRoundThick SunglassClubmaster SunglassWayfarer …`
- **Màu da:** `SKIN` trong `core/palettes.ts` (`paper` là trắng kiểu Open Peeps; ngoài ra `light warm tan brown dark ghost zombie`).

## 4. Đám đông và avatar
`<Avatar style="notionists" seed="khach1" x y size bg />` (DiceBear). **Mặc định chỉ cho phép các style CC0:** `notionists lorelei openPeeps thumbs pixelArt notionistsNeutral loreleiNeutral`. Style CC BY (adventurer, micah, bigSmile…) phải ghi nguồn; xem skill `tai-nguyen-giay-phep`.

## 5. Con vật và sinh vật
Dùng `Icon` (Fluent Emoji / Noto): `fluent-emoji-flat:dragon | tiger | horse | elephant | water-buffalo | fish | turtle | snake | monkey | rooster | bat | spider | ghost | robot | alien`.
Thêm con khác: `node scripts/icons.mjs search <tên tiếng Anh>` rồi `add`. Icon là hình tĩnh; tạo chuyển động bằng transform (nhún bằng sin, lắc, `flip`).

## 6. Tuổi, cưỡi ngựa, con vật có khớp (thêm 30/10/2026 — KN-009, KN-010)
- **Tuổi:** `<Puppet age="baby" | "child" | 0..1 />`: thân thu nhỏ, đầu to theo tỉ lệ hoạt hình. **Lớn dần** = truyền số chạy từ 0,25 tới 1 theo frame, ví dụ `age={ip(f, [a, b], [0.25, 1])}` (Thánh Gióng vươn vai). Ngưỡng khoảng 0,6 thì đổi trang phục (áo trẻ con → giáp).
- **Neo hông:** `anchor="hip"` → (x, y) là vị trí HÔNG (ngồi ghế, ngồi trên lưng thú), không tự bám đất.
- **Ngựa:** `<Horse x y scale gait="stand|walk|gallop|rear" variant="brown|white|black|iron" fire={0..1} flip rider={{ costume, pose: "cuoiNgua" | "cuoiNguaVungKiem", hold }} />` (`kit/characters/animals/Horse.tsx`).
  - Cùng `scale` với Puppet là đúng tỉ lệ; người cưỡi tự thu nhỏ `RIDER_SCALE`.
  - Phi không trượt vó: `x = x0 + horseTravel(f) * scale` (khoảng 26px/frame ở scale 0,42, ra khỏi khung rất nhanh: dùng máy quay lia theo, hoặc cho phi ngắn).
  - Ngựa sắt phun lửa: `variant="iron" fire={1}`.
- **Vật cầm mới:** `hold="bamboo"` (bụi tre nhổ cả gốc).
- **Bay:** cho nhân vật hoặc ngựa đi theo đường cong bằng frame (x, y tăng dần, `rotate` nhẹ) và thêm `<MotionTrail path={(k) => [x(k), y(k)]} sparkles />` (`kit/effects/trail.tsx`).
- Xem: `Catalog-Animals` (frame 0: dáng và màu ngựa; frame 1: tuổi, cưỡi, tre, vệt bay), `Demo-HorseRide` (chuyển động).
- **Nhân vật chính của mỗi video cần dấu hiệu nhận diện riêng** (skill `dao-dien-hinh-anh` mục 5). Ví dụ `GIONG` trong `src/gallery/AnimalCatalog.tsx`: thiếu niên không râu, giáp sắt xám, áo choàng đỏ.

## 7. Hành động có lực và phản ứng (thêm 30/10/2026, B-010) — `kit/characters/puppet/action.ts`
Dùng cho MỌI cảnh có tác động: đánh, chém, quật, đấm, đâm, ném; và bên bị tác động.
```tsx
const hit = cueAt("canh", 2, 0.4);                                    // frame CHẠM, gắn theo lời
const a = actionBeat(f, { at: hit, kind: "quetNgang" });              // chemXuong | quetNgang | dam | dam2 (đâm) | nem
const r = reaction(f, { at: hit, kind: "vang", dir: 1 });             // vang | nga | giatLui | giatMinh | omDau | khuyuXuong
<Puppet pose={a.pose} hold="staff" itemAngle={a.itemAngle} … />
<Puppet pose={r.pose} x={x0 + r.dx * scale} y={ground + r.dy * scale} rotate={r.rotate} … />
<ImpactFlash f={f} at={hit} x={…chỗ trúng…} y={…} />                // kit/effects/transform
const s = shake(f, hit, 14, 20);                                       // rung máy đúng frame chạm
```
- Nhịp: lấy đà (`windup`, mặc định 14 frame) → ra đòn rất nhanh (`strike` 4) → dư âm (`follow` 10) → về nghỉ (`recover` 16). `rest`: tư thế trước/sau đòn.
- Đánh nhiều đòn liên tiếp: `actionCombo(f, [h1, h2, h3], { kind })`.
- `dir` của reaction = hướng bị đẩy (1 sang phải). `power` 0..2. `r.down` = đã nằm/khuỵu.
- Người đứng xem cũng nên phản ứng (`giatMinh`, `omDau`) lệch 2–4 frame sau cú chạm.
- **Tiếng** (chém, đập, la) đặt đúng giây của `hit` (đổi frame → giây trong cảnh) và vẫn theo quy tắc "tiếng lớn vào khoảng nghỉ".
- Xem: `Demo-Directing` frame 120–239.

## 8. Actor: cho nhân vật hoạt động bằng DANH SÁCH VIỆC (thêm 30/10/2026, B-015) — **cách mặc định**
Không cần tự tính tư thế, quãng đi, hướng mặt. Viết nhân vật làm gì, lúc nào (gắn với lời bằng `cueAt`):
```tsx
import { Actor, actorAt } from "../../../kit/characters/puppet/Actor";
<Actor costume={THAM_TU} scale={0.42} ground={860} start={{ x: -200 }} talk={talkWindows("canh")}
  script={[
    { at: cueAt("canh", 0), do: "walk", to: 700 },            // đi vào tới x=700 (tự quay mặt, bước không trượt)
    { at: cueAt("canh", 1), do: "pose", pose: "chiTay" },    // đang đi chưa tới → tự làm khi tới nơi
    { at: cueAt("canh", 1, 1.2), do: "face", face: "Awe" },
    { at: cueAt("canh", 2, 0.4), do: "strike", kind: "dam" }, // at = lúc CHẠM; tự lấy đà trước
    { at: cueAt("canh", 3), do: "exit", dir: 1 },             // đi ra khỏi khung
  ]} />
```
- Việc có sẵn: `walk`/`run` {to, speed?, then?} · `exit` {dir, run?} · `pose` {pose, dur?} · `face` · `turn` · `strike` {kind} · `react` {kind, dir?, power?} · `hold` {item} · `hide`/`show`.
- Người bị đánh: `{ at: <cùng frame chạm>, do: "react", kind: "vang" }` trên Actor của họ. Thêm `ImpactFlash` + `shake` tại frame đó.
- `talk`: các khung nhân vật nói → miệng đổi, đầu gật, tay ra dấu.
- Máy quay bám theo Actor: `camFollow(f, (k) => [actorAt(props, k).x, ground])` (giữ props trong một biến để dùng cả hai chỗ).

## 9. Bộ kit Tiền sử & Sơ sử Việt Nam (thêm 30/10/2026 — tag "tien-su")
- **Trang phục (`costumes.ts`):** `tienSuNam` (khố vỏ cây, đất son), `tienSuNu` (váy da thú, vòng ốc suối), `tienSuTreEm` (khố lá, dáng nhỏ `age="child"`), `dongSonNam` (áo cộc xẻ ngực, khố tua rua, xăm mình), `dongSonNu` (váy xòe họa tiết chim, trâm đồng), `dongSonThuLinh` (mũ lông chim trĩ `featherCrown`, hộ tâm phiến đồng), `saHuynhNguDan` (khuyên tai 2 đầu thú ngọc bích). Dùng được cho cả `Puppet` và `Bust`.
- **Vật cầm (`PuppetItem` trong `Puppet.tsx`):** `stoneAxeFlaked` (rìu đá ghè đẽo), `stoneAxePolished` (rìu đá mài), `bambooSpear` (giáo tre/lao đá), `basket` (giỏ tre nứa đan), `clayPotSmall` (nồi gốm nhỏ), `bronzeAxeHand` (rìu đồng cán cong), `bronzeDrumSmall` (trống đồng nhỏ cầm tay).
- **Ví dụ cách dùng:**
```tsx
import { Puppet } from "../kit/characters/puppet/Puppet";
<Puppet costume="tienSuNam" pose="dung" hold="stoneAxeFlaked" scale={0.4} />
<Puppet costume="dongSonThuLinh" pose="reoHo" hold="bronzeAxeHand" scale={0.42} />
<Puppet costume="tienSuTreEm" age="child" pose="dung" hold="clayPotSmall" scale={0.35} />
```
- Xem: `Catalog-TienSu` (frame 0: nhân vật; frame 1: vật cầm), `Demo-TienSu` (người đồ đá ghè rìu mài).

- **Mỗi câu có nhân vật, nhân vật làm ít nhất một việc** (skill `dao-dien-hinh-anh` mục 8). Câu dài thì 2–3 việc.
- Xem: composition `Demo-Actor` (thám tử đi vào, chỉ tay nói, trộm chạy vào, đấm, trộm văng, người qua đường giật mình rồi chạy mất).

**Tự thở (B-016):** Puppet và Bust **tự** thở, lắc nhẹ khi đứng yên, gật đầu và ra dấu khi `talking`. Không cần làm gì. Tắt bằng `idle={false}` cho tượng, xác ướp, người bị đóng băng.
