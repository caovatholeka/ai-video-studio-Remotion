---
name: canh-dien
description: Cách nghĩ và dựng CẢNH DIỄN — cảnh cho thấy chuyện XẢY RA trên hình (trận đánh, phục kích, phép thuật, ma hiện, tên lửa rời bệ, hạt giống thành cây…), viết bằng code riêng cho câu chuyện, dùng đồ diễn trong kit. Kèm thư viện cảnh mẫu (Bạch Đằng: cắm cọc, triều rút, thuyền mắc cọc). Dùng ở bước "ý tưởng hình" và khi dựng khung "tu-dung", cho MỌI thể loại; dùng khi video "hao hao giống nhau", "chỉ toàn mặt người và thẻ chữ".
---

# Cảnh diễn: cho người xem THẤY chuyện xảy ra

Video có hai loại cảnh:
- **Khung kể** (mẫu dựng sẵn: Portrait, Cards, MapShot…): giới thiệu ai, ở đâu, thứ bậc. Nhanh, gọn, nhưng video nào dùng cũng giống nhau.
- **Cảnh diễn** (khung `"mau": "tu-dung"`, code riêng): chuyện xảy ra. Đây là thứ làm video khác video, và là thứ người xem nhớ.

Bản Lý Bí 3 phút (12/11) qua đủ 10 cổng mà không có cảnh diễn nào: khởi nghĩa, phản công, phục kích đều thành "người đứng giữa đám đông" hoặc bản đồ, và mặt Lý Bí lặp 5 lần. Cổng giờ chặn điều đó. Kỹ năng thì nằm ở dưới đây.

## 1. Nghĩ cảnh diễn (bước "ý tưởng hình", trước khi chia khung)
Với mỗi chương, trả lời bằng chữ trước khi vẽ:
1. **Trên hình thật sự xảy ra chuyện gì?** Viết như kể cho người mù: ai/cái gì, ở đâu, di chuyển hướng nào, cái gì gây ra cái gì. "Quân Lương tấn công" là lời. "Hàng giáo Lương tiến từ trái sang, cờ Vạn Xuân trên tường thành lùi dần rồi đổ" là hình.
2. **Hình ảnh chủ đạo của chương:** một thứ chỉ chương này có. Dạ Trạch là sương và lau sậy, thuyền hiện ra rồi biến mất. Vạn Xuân ra đời là cờ kéo lên cột giữa đám đông. Truyện ma là cánh cửa hé dần.
3. **Góc nhìn kể rõ nhất:** mặt cắt (dưới nước, trong lòng đất), nhìn từ trên cao (đội hình), ngang tầm mắt (đối mặt), sau lưng nhân vật (thấy điều nó thấy). Bạch Đằng dùng mặt cắt lòng sông để thấy cọc ngập dưới nước, điều đứng trên bờ không thấy được.
4. **Một biến thời gian chính, mọi thứ suy ra từ nó (nhân quả):** mực nước, khoảng cách hai đội quân, độ sáng, độ mở cửa. Ở Bạch Đằng, mực nước rút đến đâu thì thuyền chạm cọc đến đó; giờ chạm của từng thuyền được TÍNH ra, không đặt tay. Hành động vì thế tự khớp với nhau.
5. **Ba nhịp** (ghi vào `"dien"` của khung): **trước** (thiết lập, chừng 25%) → **biến cố** (đỉnh: rung máy, tiếng lớn) → **sau** (hệ quả thấy được). Thiếu nhịp "sau" thì người xem không biết chuyện đã đổi.

## 2. Dựng
Khung tự dựng là một component trong `src/videos/<slug>/scenes/`, đăng ký trong `index.tsx`:
```tsx
// index.tsx
const scenes = planScenes(plan as unknown as PhanCanh, kichban, { k205: PhucKichDaTrach });
```
```tsx
// scenes/PhucKichDaTrach.tsx — thời gian tính trong KHUNG (useShot), không phải trong video
import React from "react";
import { AbsoluteFill } from "remotion";
import { ip, easeInOut, shake, camTransform } from "../../../kit/core/anim";
import { useShot } from "../../../kit/shots/common";
export const PhucKichDaTrach: React.FC = () => {
  const { f, s, dur } = useShot();             // f = frame từ đầu khung, s(giây) → frame
  const suong = ip(f, [0, s(2)], [0.8, 0.4]);  // biến chính: sương tan dần
  const lao = ip(f, [s(2), s(3.2)], [0, 1], easeInOut); // biến cố: thuyền lao ra (suy từ sương)
  const rung = shake(f, s(3.2), 12, 14);       // va chạm → rung
  // … vẽ lau sậy (nhiều lớp, lệch pha bằng random("seed")), thuyền, quân Lương lùi theo `lao`
  return <AbsoluteFill>{/* svg */}</AbsoluteFill>;
};
```
Trong `khung/<chương>.json`:
```json
{ "id": "k205", "canh": "da-trach", "tu": 12.0, "den": 21.5, "mau": "tu-dung", "co": "toan", "may": "day-vao",
  "dien": [ { "at": 0.5, "viec": "sương dày, lau rung, quân Lương dò đường" }, { "at": 3.2, "viec": "thuyền nhỏ lao ra từ lau, giáo chĩa" }, { "at": 7.5, "viec": "quân Lương rút, sương phủ lại" } ],
  "lyDo": "khoảnh khắc phục kích: cho thấy cách đánh du kích, không chỉ nói", "sfx": ["tieng-ho@3.2"] }
```

**Trận đánh: dùng mẫu `TranDanh` trước, chỉ tự dựng khi cần khác hẳn.** Mẫu này dựng sẵn cả trận bằng nhân vật toàn thân của kit: dàn hàng 3 tầng, cung thủ bắn một loạt, xông vào, từng cặp chém, đỡ, trúng đòn, phe thua ngã rồi tháo chạy, phe thắng reo. Bạn chỉ điền:
```json
{ "id": "k204", "canh": "luong-phan-cong", "tu": 0, "den": 9, "mau": "TranDanh", "co": "toan", "diaDiem": "chau-thanh",
  "props": { "trai": { "linh": ["vanXuanLinh", "nghiaQuan"], "co": "#b23a2b", "chuCo": "Vạn Xuân", "tuong": "lyNamDe" },
             "phai": { "linh": ["bacLinh"], "co": "#334b75", "chuCo": "Lương" },
             "cung": { "ben": "trai", "at": 1.0 }, "giap": 3.5, "thang": "trai", "thangAt": 6.8 },
  "dien": [ { "at": 1.0, "viec": "cung thủ Vạn Xuân bắn loạt tên" }, { "at": 3.5, "viec": "hai hàng giáp chiến, chém nhau" }, { "at": 6.8, "viec": "quân Lương ngã, số còn lại tháo chạy" } ] }
```
Xem thử trước khi ghi: `npx remotion still Xem-Khung out/<slug>/nhap/tran.png --frame=120 --props=<file>` với `{ "mau": "TranDanh", "giay": 9, "props": {…} }`. Muốn nhiều góc trong một trận thì xếp nhiều khung liền nhau: một khung `TranDanh` toàn cảnh, một khung cận (Portrait tướng hô, `raiseAt`), một khung `TranDanh` khác với `thang` đổi phe.

**Tự dựng có người thì dùng nhân vật của kit**, không tự vẽ người (đầu tròn, thân hình thang): `Actor` biết đánh nhau sẵn: `{ at, do: "strike", kind: "chemXuong" | "quetNgang" | "dam" }` (at = lúc chạm), `{ at, do: "react", kind: "giatLui" | "vang" | "nga" | "giatMinh" }`, cầm `sword`, `spear`, `bow` (tư thế `giuongCung`, `banCung`). Xem code `src/kit/shots/TranDanh.tsx`: cách tính lúc hai người tới chỗ đánh bằng `actorAt`, rồi đặt đòn sau đó.

**Luật dựng (mọi thể loại):**
- **Xác định theo frame:** chỉ `f`, `ip()`, `spring()`, `random("seed")` (AGENTS.md quy tắc 1).
- **Đám đông không đứng im, không đều tăm tắp:** mỗi người lệch pha bằng seed riêng. Nhiều lớp sâu: xa thì nhỏ và nhạt, gần thì to và rõ.
- **Máy phục vụ hành động:** đẩy vào lúc biến cố, rung khi va chạm (`shake`). Không để máy trôi thay cho hành động.
- **Tiếng khớp frame va chạm:** đặt `sfx` vào đúng nhịp biến cố.
- **Chữ ít:** hành động tự kể. Tên nhân vật đã có ở khung kể trước đó.
- **Nhân vật làm việc:** chạy, chèo, giương cung, ngã, chỉ tay. Không đứng giữa khung đổi nét mặt.
- Đồ gì dùng lại được (đoàn quân, mưa tên, thuyền, lửa, phép) thì làm thành **đồ diễn trong kit** (`src/kit/dien/`, mọi thứ qua props), không vẽ riêng trong video. Video sau dùng lại, kit lớn dần.

**Đồ có sẵn để diễn** (đọc skill `nhan-vat` mục 8, `hieu-ung`, `boi-canh`):
- Người: `Actor` (đi, chạy, theo kịch bản `script`), `Puppet` + `POSES` (chém, giương cung, ngã…), `Horse`, `Bust`.
- Thuyền: `HanShip`, `VietBoat` (`props/ships.tsx`). Đồ vật: `Stake`, `Flag` (`props/props.tsx`), `ARTIFACTS`.
- Hiệu ứng: `Flames`, `Smoke`, `Rain`, `Snow`, `Fog`, `Lightning`, `Particles`, `Explosion`, `SpeedLines`, `ImpactText`, `LightRays`, `Aura` (`effects/effects.tsx`).
- Phông và nước: `wavePath`/`waveLine` (`scenery/water.tsx`), `PlaceBg` (`shots/common.tsx`, 25 địa điểm).
- Bản đồ: `MapTerrain` (`maps/geo.tsx`), `makeRoute` + `RouteLine` (đường đi vẽ dần).
- Máy quay: `camT`/`camTransform`, `moveCam`, `shake`, `easeInOut` (`core/anim.ts`).

## 3. Ví dụ theo thể loại (gợi ý cách nghĩ, không phải danh sách bắt buộc)
- **Lịch sử, chiến tranh:** hai đội hình tiến vào nhau; thành bị vây, cờ đổi màu; thuyền mắc cạn; tên bay theo đường cong rồi cắm xuống.
- **Cổ tích:** hạt giống nứt, mầm vươn thành cây chạm mây; nhân vật biến hình qua làn khói; con vật nói chuyện, dùng thoại.
- **Kinh dị:** đèn chập chờn, cửa hé từng chút (biến chính = độ mở cửa), bóng đổ dài ra; im lặng rồi giật (Lightning + rung + tiếng).
- **Viễn tưởng:** tàu rời bệ, khói và rung tăng dần; hành tinh xoay, tàu nhỏ bay vòng.
- **Giải thích:** biến con số thành vật thật lớn dần (núi rác cao dần cạnh tòa nhà); quy trình chạy từng bước như dây chuyền.
- **Hài:** chuẩn bị (nhân vật tự tin bước) → bất ngờ (trượt, đồ đổ) → hậu quả (bụi, chữ "BỐP!", mặt ngơ).

## 4. Tự soát cảnh diễn
`npm run anh-khung -- <slug> --chuong=<phase>` chụp thêm một ảnh ở mỗi nhịp `dien` (`<id>-b1.png`, `-b2`…). Xem theo thứ tự:
- Chỉ nhìn ảnh, không đọc lời, có kể lại được chuyện gì xảy ra không?
- Ảnh b1 và ảnh cuối có khác nhau rõ không (vị trí, số lượng, trạng thái)? Gần giống nhau là chưa có chuyện gì.
- Có nhiều thứ cùng chuyển động có nghĩa không, hay chỉ máy quay trôi?

## 5. Thư viện cảnh mẫu (được đọc code, học cách nghĩ — không chép hình)
| Cảnh | File | Học gì |
|---|---|---|
| Cắm cọc lòng sông | `src/videos/bach-dang/scenes/StakesScene.tsx` | Góc **mặt cắt** cho thấy điều mắt thường không thấy. Cọc cắm **lần lượt** (`start: 10 + i * 9`). Một biến chính (`level` nước dâng) che dần cọc, rồi thuyền giặc vào **trên** lớp nước đó: cái bẫy kể được mà không cần chữ. |
| Thuyền giặc mắc cọc | `src/videos/bach-dang/scenes/BattleScene.tsx` | **Nhân quả tính ra:** `level(f)` triều rút → `IMPACTS` quét tìm frame từng thuyền chạm cọc → nghiêng, thủng, chìm dần, cháy. Thuyền ta **giả thua** (tiến → quay đầu → rút → quay lại đánh), một ý đồ chiến thuật thành hành động. Rung máy (`shake`) và tiếng đặt đúng frame va chạm. Hai lớp máy (nền rung ít, cận rung nhiều). |
| Trận đánh dựng sẵn | `src/kit/shots/TranDanh.tsx` | Đội hình 3 tầng: hàng sau ra mép để không bị che. Thứ tự **bắn tên → xông vào → đổi đòn → ngã → chạy**. Giờ ra đòn tính từ lúc hai người thật sự tới nơi (`actorAt`). Rung máy và bụi ở các frame va chạm. |
| Đường hành quân | `src/videos/bach-dang/scenes/MapScene.tsx` | Đường đi **vẽ dần** theo độ dài thật (`CUM`), thuyền nhỏ chạy trên đường: bản đồ cũng là cảnh diễn khi có thứ di chuyển. |

Có cảnh diễn mới thật đẹp (người dùng khen, hoặc soát cuối ghi rõ vì sao hay) thì Claude thêm một dòng vào bảng này.
