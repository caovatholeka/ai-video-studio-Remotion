---
name: ban-do
description: Bản đồ kiểu cổ cho video lịch sử và địa lý, gồm đường bờ biển thật (Natural Earth), nhãn vùng, điểm đánh dấu nhấp nháy, đường hành quân vẽ dần và đội quân di chuyển theo đường. Dùng khi cần cho thấy vị trí, hành trình hay chiến dịch.
---

# Bản đồ (`src/kit/maps/geo.tsx`)

```tsx
const geo = makeGeo([[102.8, 16.8], [116.8, 25.2]]);        // [[kinhTây, vĩNam], [kinhĐông, vĩBắc]] → vừa khung 1920x1080
const route = makeRoute(geo, [[113.27, 23.1], [110.2, 20.14], [106.92, 20.8]]);   // các điểm [kinh, vĩ]
const p = ip(f, [24, 200], [0, 1], easeInOut);

<PaperBg />
<svg width={1920} height={1080}><g transform={camTransform(cam)}>
  <MapBase geo={geo} grid={[[104,106,108,110,112,114,116],[18,20,22,24]]} />
  <MapLabel geo={geo} at={[113.4, 24.2]} text="NAM HÁN" size={64} color="#1f3149" spacing={14} />
  <RouteLine route={route} progress={p} />
  {/* quân di chuyển: const h = route.at(p) → vẽ icon/thuyền tại (h.x, h.y), lật theo h.dx < 0 */}
  <MapMarker geo={geo} at={[106.88, 20.86]} pulse={(f % 30) / 30} flag label="Cửa sông Bạch Đằng" />
</g></svg>
```
- `geo.P(lon, lat)` trả về toạ độ pixel. Dùng nó để tính tâm máy quay khi zoom vào một điểm.
- Ví dụ đầy đủ (có la bàn, khung viền đôi, đội thuyền nhỏ chạy theo đường): `src/videos/bach-dang/scenes/MapScene.tsx`.
- Đường đi phải nằm **trên biển**: chọn các điểm trung gian đi vòng qua bán đảo hay đảo, rồi xuất ảnh tĩnh để kiểm tra.

## Địa hình (sông, núi, bóng núi) — `MapTerrain`, có sẵn trong mẫu khung `MapShot`
Bản đồ không còn chỉ có đất và biển: `MapShot` mặc định vẽ **bóng núi + màu theo độ cao thật** (Terrain Tiles: SRTM, GMTED, ETOPO1 — phạm vi công cộng), sông và hồ Natural Earth, ký hiệu núi kiểu bản đồ cổ đặt ở các đỉnh thật, đường sóng ven bờ.
- Sông nhỏ Natural Earth không có (Bạch Đằng, sông Mã, sông Lô…): `songThem: [{ pts: [[106.92, 21.05], [106.8, 20.86]] }]`, toạ độ lấy từ nguồn thật. `tenDinh: true` ghi tên + độ cao đỉnh.
- Tự vẽ bản đồ trong cảnh diễn: `const geo = makeGeo(bbox, 60, true)` rồi `<MapBase geo={geo} />` + `<MapTerrain geo={geo} />` (sau nền, trước nhãn). `true` = bờ biển 10m chi tiết.
- Ảnh bóng núi có hai vùng: `viet-nam` (chi tiết) và `dong-a` (rộng); máy tự chọn ảnh chi tiết nhất phủ trọn khung. Cần vùng khác (châu Âu…): Claude thêm vào `RELIEF` trong `scripts/maps/lay-dia-hinh.mjs` rồi chạy lại.

## Lưu ý độ chính xác lịch sử
- Dữ liệu là **đường bờ biển hiện đại** (Natural Earth). Bờ biển xưa có thể khác, ví dụ đồng bằng sông Hồng năm 938 nằm lùi vào trong hơn. Ghi rõ điều này khi bàn giao nếu liên quan.
- **Không vẽ biên giới quốc gia hiện đại** lên bản đồ cổ. Thể hiện vùng và nước xưa bằng nhãn chữ, dùng **tên gọi đúng thời kỳ** (Tĩnh Hải quân, Đại Việt, Nam Hán…).
- Vùng biển phía đông Việt Nam ghi là **"Biển Đông"**.
- Bản đồ ranh giới lịch sử có sẵn: `aourednik/historical-basemaps` (**GPL-3.0**, ranh giới ước lượng, tên ngoại như "Annam"). Phải đổi tên và ghi nguồn. Xem skill `tai-nguyen-giay-phep` trước khi dùng.
- **Không dùng** GADM hay CShapes, vì cấm dùng thương mại.

## Gợi ý bbox
- Bắc Bộ + Nam Trung Quốc: `[[102.8,16.8],[116.8,25.2]]`
- Việt Nam toàn cảnh: `[[101.5,8],[110.5,23.6]]`
- Đông Á: `[[95,5],[145,45]]`
- Châu Âu: `[[-12,34],[42,62]]`

## Bản đồ di chỉ khảo cổ học Việt Nam (`src/kit/maps/di-chi.ts`, `di-chi-map.tsx`)
Danh mục 18 di chỉ khảo cổ học từ Sơ kỳ Đá cũ đến đỉnh cao Kim khí, có tọa độ GPS và link nguồn xác thực:
- `DI_CHI_VIET_NAM`: danh sách `{ id, ten, tinh, lat, lon, thoiKy, nienDai, nguon, color }`.
- `VIETNAM_BBOX`: bbox bao quát đất liền Việt Nam `[[101.8, 8.2], [109.8, 23.5]]`.
- `BAC_BO_BBOX`: bbox cụm di chỉ phía Bắc `[[103.5, 19.2], [107.8, 23.2]]`.
- `DiChiMap`: component bản đồ hiển thị các điểm di chỉ hiện dần theo tiến trình, có bảng chú giải niên đại:
```tsx
import { DiChiMap, DI_CHI_VIET_NAM } from "../kit/maps/di-chi";
<DiChiMap progress={p} showLabels activeId="an-khe" />
```
- Xem: `Catalog-TienSu` frame 4.
