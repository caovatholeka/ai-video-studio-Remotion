---
name: lam-video
description: Quy trình làm một video hoạt hình 2D bằng code (Remotion) từ ý tưởng tới file mp4, phụ đề .srt và mô tả ghi nguồn. Dùng khi người dùng muốn làm video mới hoặc sửa cảnh trong video có sẵn ("làm video về…", "dựng cảnh…", "xuất video…"). Đọc skill này TRƯỚC các skill khác.
---

# Làm video: quy trình chuẩn

Video được dựng từ bộ công cụ `src/kit/`. Mỗi video nằm trong `src/videos/<slug>/`. Ví dụ hoàn chỉnh để học theo: `src/videos/bach-dang/` (Trận Bạch Đằng 938, 70 giây, 6 cảnh).

> Người dùng mới chỉ đưa **ý tưởng**? Làm theo skill `y-tuong-thanh-video` trước (nghiên cứu → KE-HOACH.md → hỏi một lần), rồi quay lại đây từ Bước 2.

## Bước 0: Hỏi cho đủ (nếu người dùng chưa nói)
Cần biết: chủ đề, **thể loại**, độ dài, khung hình (ngang 16:9 hay dọc 9:16 cho Shorts), có giọng đọc chưa.
Bố cục mặc định của chủ kênh: **người dẫn chuyện đọc lời dẫn và có phụ đề. Nhân vật ít thoại; nếu có thoại thì hiện bong bóng kiểu truyện tranh, không lồng tiếng.**

## Bước 1: Chọn thể loại → công thức
Mở `src/kit/genres.ts` (đọc thêm skill `the-loai`). Mỗi công thức đã có sẵn bảng màu, font, chỉnh màu, độ nhiễu, nhân vật gợi ý, bối cảnh, hiệu ứng, icon, nhạc và nhịp dựng. Muốn xem mẫu bằng hình thì xuất ảnh tĩnh composition `Showcase-TheLoai`, mỗi frame là một thể loại.

## Bước 2: Tạo khung video
```bash
npm run new -- <slug> <the-loai> "<Tiêu đề>"
```
Lệnh này tạo `src/videos/<slug>/` gồm `kichban.json`, `timeline.ts` (export `kichban`, `G` = công thức thể loại, `sec`, `getScene`, `total`), `index.tsx` và 2 cảnh mẫu (`MoDau`, `Canh1`). Video được đăng ký tự động trong `src/videos/index.ts`, với composition id là `Video-<slug>`.

## Bước 3: Viết kịch bản `kichban.json`
```jsonc
{
  "title": "…", "genre": "lich-su", "fps": 30, "width": 1920, "height": 1080,
  "transitionFrames": 15, "transition": "fade",            // fade | slide | wipe | none
  "credits": ["Nguồn A (giấy phép)", "…"],                  // dán vào mô tả YouTube
  "scenes": [
    { "id": "mo-dau", "durationInFrames": 180, "notes": "mô tả hình ảnh cho người dựng",
      "cues":    [ { "from": 1.0, "to": 5.6, "text": "Lời dẫn → phụ đề" } ],
      "bubbles": [ { "from": 5.0, "to": 9.4, "speaker": "Ngô Quyền", "text": "Lời thoại", "variant": "speech" } ] }
  ]
}
```
- `from`/`to` tính bằng **giây, kể từ đầu cảnh**. Hai cảnh liền nhau chồng lên nhau `transitionFrames` khung hình.
- Tốc độ đọc tiếng Việt khoảng **3,5 âm tiết/giây**. Thời lượng của một cue ≈ số âm tiết ÷ 3,5, cộng thêm 0,3 giây.
- **Không cho bong bóng và phụ đề xuất hiện cùng lúc**, người xem sẽ không đọc kịp. Xếp chúng nối tiếp nhau.
- Kiểm tra dữ kiện lịch sử. Gặp điều chưa chắc chắn thì viết thận trọng (ví dụ "con trai vua Nam Hán" thay vì "thái tử").
- Mỗi cảnh dài 8–20 giây. Một video 1 phút thường có 5–7 cảnh.

## Bước 3b: Tạo giọng thuyết minh TRƯỚC khi dựng hình (skill `giong-doc`)
`node scripts/voice/gen-voice.mjs <slug> --voice "<giọng>"`: tạo giọng, căn lại `from`/`to`, kéo dài cảnh nếu cần. Sau đó mới dựng hình theo mốc thời gian thật.

## Bước 4: Dựng từng cảnh (`scenes/*.tsx`)
> **Video dài hoặc theo đội (skill `doi-ngu`): dựng bằng mẫu khung.** Có `phan-canh.json` thì cảnh chỉ cần `<PlanTrack plan={plan} canh="<id>" />` (`src/kit/shots/PlanTrack.tsx`); chỉ khung `tu-dung` mới viết tay như dưới đây. Xem ảnh từng khung: `npm run anh-khung -- <slug>`.
Khuôn mẫu một cảnh: **một SVG 1920×1080 là "thế giới"**, có máy quay; **chữ HTML** (bong bóng, nhãn) đặt bên ngoài SVG.
```tsx
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, parallaxCam, toScreen, ip, shakes } from "../../../kit/core/anim";
import { Sky, Karst, Hills } from "../../../kit/scenery/landscape";
import { Water } from "../../../kit/scenery/water";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { Puppet, puppetMouth } from "../../../kit/characters/puppet/Puppet";
import { walkPose, POSES } from "../../../kit/characters/puppet/poses";
import { SpeechBubble, Tag } from "../../../kit/dialogue/dialogue";
import { G, getScene, sec } from "../timeline";

export const Canh: React.FC = () => {
  const f = useCurrentFrame();                         // frame TÍNH TỪ ĐẦU CẢNH
  const b = getScene("canh-1").bubbles![0];
  const rung = shakes(f, [120], 18, 14);                // {x, y}
  const cam = { ...camKeys(f, [{ at: 0, zoom: 1, cx: 960, cy: 540 }, { at: 300, zoom: 1.1, cx: 1000, cy: 560 }]), sx: rung.x, sy: rung.y };
  const mouth = toScreen(cam, ...puppetMouth(800, 900, 0.5));     // miệng nhân vật trên màn hình
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(parallaxCam(cam, 0.35))}>{/* lớp xa: trời, núi (parallax) */}
          <Sky top={G.palette.skyTop} bottom={G.palette.skyBottom} horizon={700} /><Karst base={700} />
        </g>
        <g transform={camTransform(cam)}>{/* lớp gần: đất, nhân vật, nước */}
          <Puppet costume="vnLinh" pose={walkPose(f * 0.18)} x={ip(f, [0, 90], [200, 800])} y={900} scale={0.5} />
        </g>
      </svg>
      <SpeechBubble from={sec(b.from)} to={sec(b.to)} text={b.text} speaker={b.speaker} x={mouth[0] + 380} y={mouth[1] - 130} tailX={mouth[0] + 20} tailY={mouth[1] - 10} />
    </AbsoluteFill>
  );
};
```
Sau đó đăng ký cảnh trong `index.tsx`: `scenes={{ "canh-1": Canh }}`. Khoá phải trùng với `id` trong kịch bản.

### Các kỹ thuật đã kiểm chứng (dùng lại)
- **Toạ độ thế giới:** mặt đất y≈820–960, đường chân trời y≈540–760. Dải phông nền vẽ rộng từ x -1200 đến 3100, nên máy quay zoom hay lia cũng không lộ mép.
- **Nước 2 lớp:** nước phía sau, rồi vật (thuyền, cọc), rồi `Water` phía trước với `opacity≈0.8`, để phần chìm dưới nước bị phủ màu. Thuỷ triều: cho `level` chạy bằng `ip()`. Vật bám mặt nước: `y = level − waterline*scale`. Vật mắc cọc: lấy `min(nổi, mắcCọc)` rồi nghiêng dần (xem `bach-dang/scenes/BattleScene.tsx`).
- **Va chạm:** cho thuyền lia tới bằng `ip(f,[0,290],[x0,x1],Easing.out(Easing.quad))`. Quét trước để tìm frame va chạm (vòng `for`), rồi `shakes(f, impacts, 20, 18)` cộng với tia nước và lửa.
- **Đuôi bong bóng:** tính bằng `toScreen(cam, toạĐộMiệngThếGiới)`. Đặt bong bóng lệch sang phía trên, cách miệng 250–450px. `SpeechBubble` tự dời gốc đuôi về phía người nói.
- **Nhân vật bán thân (Bust)** dùng cho cận cảnh kể chuyện. Phần thân dưới phải vượt khỏi mép dưới khung (đáy ≥ 1090px), hoặc bị đất hay mạn thuyền che. Nếu không sẽ lộ thân bị cắt ngang.
- **Nhân vật toàn thân (Puppet)** dùng cho hành động (đi, chạy, đánh, ngồi). Toạ độ `y` là mặt đất, chân tự bám đất.
- **Vùng an toàn:** 200px dưới cùng là chỗ của phụ đề. Không đặt chữ hay mặt nhân vật quan trọng ở đó. Nhãn `Tag` đặt góc trên trái (x 110, y 110).
- **Nhãn chú thích** (`Tag` có mũi tên) dùng để giải thích cơ chế, ví dụ "NƯỚC TRIỀU RÚT ↓".
- **Mở đầu** dùng `TitleCard` + `Stamp` (con dấu năm). **Kết thúc** cho tối dần màn hình 20 frame cuối.

## Bước 4b: Âm thanh (bắt buộc — đọc skill `am-thanh`)
Mỗi cảnh: 1 âm nền + tiếng cho MỌI hành động thấy trên hình (va chạm, vung kiếm, bong bóng bật ra…).
Âm thanh cố định → `"sfx"` trong kichban.json; âm thanh theo sự kiện tính được → `<Sfx at={frame}>` ngay trong code cảnh, dùng chung biến frame với hình.

## Bước 5: KIỂM TRA bằng ảnh tĩnh (bắt buộc)
```bash
npm run tsc
npx remotion still Video-<slug> out/<slug>/nhap/k1.png --frame=<N>
```
- Tính frame tuyệt đối: cảnh i bắt đầu ở `starts[i]` (lấy từ `buildTimeline`). Nhớ trừ phần chồng chuyển cảnh.
- Xuất **ít nhất 2 khung hình mỗi cảnh**: một ở giữa cảnh, một ở khoảnh khắc chính (va chạm, bong bóng).
- **Mở ảnh ra xem** và rà các lỗi thường gặp:
  - chữ đè chữ, hoặc phụ đề che mất chi tiết quan trọng;
  - đuôi bong bóng quá dài hoặc chỉ sai người;
  - vật nằm "trên bờ" hay xuyên tường;
  - tay che mặt;
  - đầu nhân vật lơ lửng;
  - lộ mép phông nền khi zoom;
  - thiếu dấu tiếng Việt (do font).
- Muốn xem nhanh nhiều frame cùng lúc: `npx remotion render <Id> out/<slug>/nhap/seq --sequence --image-format=png --frames=a-b`, rồi ghép bằng `ffmpeg -i out/<slug>/nhap/seq/element-%d.png -filter_complex "scale=640:360,tile=3x3" -frames:v 1 out/grid.png`.

## Bước 5b: Kiểm tra âm thanh
`ffmpeg -i out/<slug>/<slug>.mp4 -af ebur128 -f null -` (độ to −16…−12 LUFS, peak < −1) và ảnh dạng sóng `showwavespic` (xem skill `am-thanh`). Nhờ người dùng nghe thử.

## Bước 6: Xuất
```bash
npm run render -- <slug>          # → out/<slug>/<slug>.mp4, out/<slug>/<slug>.srt, out/<slug>/<slug>-credits.txt
```
Video 70 giây mất khoảng 2 phút trên máy RTX 3060. File nặng khoảng 150MB vì lớp nhiễu hạt; YouTube vẫn nhận. Muốn nhẹ hơn thì nén lại: `ffmpeg -i in.mp4 -c:v libx264 -crf 20 -preset slow out.mp4`.

## Bàn giao cho người dùng
Báo lại: đường dẫn mp4/srt/credits, độ dài, các cảnh, **những gì đã đơn giản hoá** (ví dụ "bờ biển là bờ hiện đại"), những gì chưa kiểm tra được (chuyển động thật mắt người phải xem), và gợi ý bước tiếp theo.
