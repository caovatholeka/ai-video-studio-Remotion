---
name: boi-canh
description: Phông nền và bối cảnh vẽ bằng code, gồm bầu trời, mặt trời, trăng, sao, mây, núi đá vôi, núi tuyết, đồi, sa mạc, cây, rừng, tre, thành phố, nhà mái ngói, chùa tháp, lâu đài, nhà tranh, tường thành, phòng nội thất, vũ trụ và sông biển. Dùng khi dựng nền cho một cảnh.
---

# Bối cảnh (`src/kit/scenery/`)

Mọi component là `<g>` SVG đặt trong "thế giới" 1920×1080 (bên trong `<g transform={camTransform(cam)}>`). Hình được sinh theo `seed`, nên mọi frame đều giống nhau; đổi `seed` để có dáng núi hay hàng cây khác. Các dải nền vẽ rộng `x0=-1200 … x1=3100` để máy quay zoom hay lia không lộ mép.

## landscape.tsx
| Component | Props chính | Ghi chú |
|---|---|---|
| `Sky` | `preset: day dusk dawn night storm paper`, `top/bottom` (màu), `horizon`, `id` | `id` phải khác nhau nếu trong cùng SVG có 2 bầu trời |
| `Sun`, `Moon` | `x y r color`, Moon có thêm `sky` (màu che tạo trăng khuyết) | |
| `Stars` | `count seed maxY` | sao nhấp nháy |
| `Clouds` | `y count color speed seed opacity` | mây trôi |
| `Karst` | `base far mid seed` | núi đá vôi (Hạ Long, Tràng An): lịch sử Việt, kiếm hiệp |
| `karstPath(seed, base, x0, x1, minH, maxH)` | | trả về path để tự tô gradient, ví dụ tranh thuỷ mặc ở cảnh tiêu đề Bạch Đằng |
| `Peaks` | `base color snow seed minH maxH` | núi nhọn; `snow` cho đỉnh phủ tuyết |
| `Hills` | `base color seed minH maxH` | đồi tròn: cổ tích, thiếu nhi |
| `Dunes` | `base seed` | sa mạc |
| `Ground` | `y color outline` | mặt đất phẳng |
| `Tree` | `kind: pine round palm bamboo dead willow`, `x y s color seed` | cây đung đưa nhẹ |
| `Forest` | `y kind count scale seed x0 x1` | một hàng cây |

## buildings.tsx
| Component | Props | Ghi chú |
|---|---|---|
| `CitySkyline` | `base night seed color` | thành phố hiện đại; `night` cho cửa sổ sáng đèn |
| `AsianHouse` | `x y w h wall roof tiers s` | nhà mái cong (phố cổ, cung điện, đình) |
| `Pagoda` | `x y s roof wall` | tháp chùa 5 tầng |
| `Hut` | `x y s` | nhà tranh (làng quê, cổ tích) |
| `Castle` | `x y s wall roof` | lâu đài châu Âu |
| `CityWall` | `y h color` | tường thành có lỗ châu mai (Cổ Loa, kinh thành) |

## interior.tsx
| Component | Props | Ghi chú |
|---|---|---|
| `Room` | `style: modern ancient horror lab`, `floorY window night` | đặt Puppet tại `y = floorY + 100…200` |
| `Table`, `Bookshelf` | `x y` | |
| `Lamp` | `kind: oil desk lantern`, `on` | có quầng sáng nhấp nháy |
| `Planet` | `x y r color ring spin` | vũ trụ (kết hợp `Sky preset="night"` + `Stars`) |

## water.tsx: sông, biển
- `<Water level color foam amp speed opacity streaks />`: mặt nước hoàn chỉnh.
- `wavePath(level, amp, len, phase)` / `waveLine(...)`: tự vẽ khi cần nhiều lớp.
- **Kỹ thuật 2 lớp** (đã dùng ở cảnh trận Bạch Đằng): nước phía sau (`rect` màu `C.water` từ `level-40`) → vật dưới nước (cọc, thân thuyền) → lớp `wavePath` màu `C.waterDeep`, `opacity 0.8` đè lên. Phần chìm sẽ bị phủ màu như đang ở dưới nước.
- Thuỷ triều: `level = ip(f, [a, b], [600, 830], easeInOut)`. Khi nước rút, lớp bùn (`C.mud`) phía sau lộ ra.

## paper.tsx
`<PaperBg />` là nền giấy cũ có vân (HTML `AbsoluteFill`, đặt dưới SVG). Dùng cho bản đồ, tiêu đề lịch sử, cổ tích.

## Bố cục chiều sâu (parallax)
```tsx
<g transform={camTransform(parallaxCam(cam, 0.35))}> trời + núi xa </g>
<g transform={camTransform(cam)}> đất + nhân vật + nước </g>
```
Lớp xa nhạt màu hơn và ít chi tiết hơn; lớp gần có viền mực đậm. Nhân vật luôn có viền mực, phông xa thì không cần viền.

## prehistoric.tsx: bối cảnh thời Tiền sử & Sơ sử Việt Nam (thêm 30/10/2026)
MỌI phông nhận `time="ngay" | "chieu" | "dem"` và `seed` (đổi dáng núi, cây cối, ánh sáng). Chuyển động lửa, khói, sóng nước thuần túy theo `useCurrentFrame()`.
| Component | Props | Ghi chú |
|---|---|---|
| `Cave` | `view: "ngoai" | "trong"`, `hasFire`, `time`, `seed`, `x y scale` | Hang karst đá vôi, nhũ đá, tầng vỏ ốc, bếp lửa chuyển động frame |
| `StiltHouse` | `time`, `seed`, `hasFire`, `x y scale` | Nhà sàn Đông Sơn mái cong hình thuyền, cột gỗ, phên mắt cáo, cối giã gạo, khói bếp |
| `RiceField` | `time`, `seed`, `farmers`, `x y scale` | Ruộng nước lúa cổ, sóng nước lăn tăn, khóm mạ non, nông dân cấy lúa |
| `Riverbank` | `variant: "river" | "coast"`, `time`, `seed`, `hasDugoutBoat`, `x y scale` | Bờ sông phù sa hoặc bờ biển Hạ Long cát trắng, thuyền độc mộc nhấp nhô |
| `BronzeWorkshop` | `time`, `seed`, `x y scale` | Xưởng đúc đồng Đông Sơn, lò nung đất sét than hồng, khói cuộn, khuôn sa thạch |

- **Ví dụ cách dùng:**
```tsx
import { Cave, StiltHouse, RiceField, Riverbank, BronzeWorkshop } from "../kit/scenery/prehistoric";
<Cave view="trong" time="dem" hasFire />                                  // trong hang đêm có đống lửa sưởi
<StiltHouse time="ngay" hasFire />                                       // nhà sàn mái cong Đông Sơn ban ngày
<RiceField time="chieu" farmers />                                       // ruộng lúa nước chiều tà có người cấy
<Riverbank variant="coast" time="ngay" hasDugoutBoat />                  // bờ biển Hạ Long có thuyền độc mộc
<BronzeWorkshop time="chieu" />                                          // xưởng luyện đồng khói lửa
```
- Xem: `Catalog-TienSu` frame 3 (toàn bộ 6 góc nhìn phông tiền sử).

## Thêm bối cảnh mới
Viết một component `<g>` mới vào file phù hợp. Giữ phong cách: màu phẳng, viền mực `INK` 4–6px, ngẫu nhiên lấy bằng `random("seed")`. Thêm vào cảnh mẫu trong `src/gallery/GenreShowcase.tsx` hoặc xuất ảnh tĩnh để kiểm tra, rồi cập nhật bảng trong skill này.

## Quy tắc bắt buộc: Bối cảnh theo Nhân vật, Nhà nước & Chiến trường (KN-028)

### 1. Phân hóa bối cảnh theo Nhân vật & Nhà nước (CẤM dùng chung 1 background cung điện)
- **Nhân vật mới = Bối cảnh mới:** Nếu không phải đang nói về cùng 1 nhân vật (hoặc cùng một không gian hành động liền mạch) thì **tuyệt đối không dùng lại bối cảnh cũ**. Mỗi khi nhân vật mới xuất hiện ở phe khác, địa bàn khác, phải dựng bối cảnh mới tương ứng với nơi họ cư ngụ hoặc chỉ huy.
- **Tuyệt đối không dùng chung một background cung điện cho nhiều nhà nước:**
  - Khi câu chuyện nhắc tới nhiều nhà nước, triều đại hoặc thực thể chính trị khác nhau (ví dụ: Âu Lạc, Nam Việt, Tây Hán, dinh thự Thứ sử/Thái thú...): **MỖI NHÀ NƯỚC BẮT BUỘC PHẢI CÓ BỐI CẢNH CUNG ĐIỆN / ĐẠI ĐIỆN RIÊNG BIỆT**.
  - **Sự khác biệt phải nhìn thấy rõ:**
    - Cung điện Hán triều (Trường An): sảnh cung điện nguy nga, thức cột lớn, rèm gấm đỏ - vàng thêu hoa văn, ngai vàng chạm rồng, đèn lồng và gạch lát cung đình phương Bắc.
    - Cung điện Nam Việt (Phiên Ngung): kết hợp kiến trúc Sở - Việt, mái cong ngói ống, ngai chạm hoa văn Bách Việt, lư hương đồng, rèm nâu sẫm/vàng đồng.
    - Cung điện Âu Lạc / Văn Lang: nhà sàn thủ lĩnh mái cong hình thuyền, cột gỗ lim thô mộc, vách nứa đan mắt cáo, hoa văn hình chim Lạc, trống đồng Đông Sơn.
    - Dinh quan đô hộ (Thứ sử, Thái thú Giao Chỉ): công đường phủ nha, bàn án thư xử án, thẻ bài lệnh, cờ hiệu nhà Hán.
  - Nếu kit chưa có bối cảnh riêng cho nhà nước đó: Kỹ sư kit / thợ dựng **phải tạo biến thể hoặc vẽ mới component phông vào kit**, cấm dùng chung một `place: "cung-dien"` đại trà.

### 2. Xây dựng bối cảnh Chiến trường & Chiến tranh đúng tầm vóc
- **Bối cảnh chiến trường thực thụ:** Khi có cảnh chiến tranh, xung đột quân sự, thảo phạt hoặc khởi nghĩa:
  - Phải dựng bối cảnh chiến trường đặc thù (`chien-truong`, `doanh-trai`, `cong-thanh`, `hai-chien`...): đồi gò sa trường, hàng rào cọc nhọn, chiến hào, chòi canh, khói lửa cuồn cuộn (`Particles kind="ember"`, `<Fire />`), cờ trận phấp phới (`<Flag />`), bầu trời giông bão u ám (`Sky preset="storm"`).
- **Lực lượng quân lính đông đảo, đa tầng:**
  - Sử dụng `Crowd` hoặc nhiều `Puppet` phân tầng (tiền cảnh, trung cảnh, hậu cảnh) tạo cảm giác hàng ngàn binh sĩ (bộ binh xung phong, kỵ binh phi nhanh, xạ thủ giương nỏ).
- **Tướng lĩnh chỉ huy phải thực sự nổi bật:**
  - Tướng phải khác biệt hoàn toàn với lính thường: khoác chiến giáp uy nghi, mũ trụ lông trĩ hoặc ngù đỏ, cờ lệnh soái riêng biệt sau lưng, tuốt kiếm chỉ huy hoặc cưỡi ngựa/voi chiến ở vị trí trung tâm.
- **Trang bị vũ khí đầy đủ và đa dạng:**
  - Quân lính và tướng lĩnh phải cầm đầy đủ vũ khí chiến trận: gươm, đao, giáo, kích, mác, đoản kiếm, nỏ liên châu, khiên chắn mây hoặc đồng.
  - **Nghiêm cấm để lính tay không hoặc lặp đi lặp lại một loại vũ khí đơn điệu.** Nếu kit chưa đủ đa dạng các loại vũ khí theo yêu cầu thời kỳ lịch sử, kỹ sư kit và thợ dựng **bắt buộc phải vẽ thêm component SVG vũ khí mới** vào `src/kit/props/`.
