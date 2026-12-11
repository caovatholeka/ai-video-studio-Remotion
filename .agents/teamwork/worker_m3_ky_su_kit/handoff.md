# BÁO CÁO NGHIỆM THU & BÀN GIAO — KỸ SƯ KIT (M3)

## 1. Observation (Quan sát thực tế)

- **File mã nguồn & tài nguyên đã tạo/chỉnh sửa:**
  + `src/kit/characters/bust/costumes.ts` (dòng 277–318): Đã bổ sung 4 bộ trang phục với cú pháp thụt lề 2 dấu cách chuẩn xác:
    * `trieuDa`: Triệu Đà (Nam Việt Vũ Vương), áo hoàng bào đỏ sẫm `#701a1a` viền vàng kim `#d4af37`, đai ngọc bản lớn phương Bắc đính ngọc bích `#10b981`, búi tóc cài trâm ngọc `hairpin` (`BunFancy`), râu `FullMajestic`, nét mặt `Solemn`.
    * `hanVuDe`: Hán Vũ Đế Lưu Triệt, hoàng bào huyền sắc `#18181b` viền đỏ son `#b91c1c`, thêu rồng vàng `#fbbf24`, mũ miện cửu lưu `crownEast`, râu `Imperial`, nét mặt `Solemn` quyền uy đế vương.
    * `toDinh`: Thái thú Tô Định, quan phục màu chàm xám `#374151` cổ chéo giao lĩnh, bổ tử quan lại phương Bắc `square`, mũ cánh chuồn cổ / sa quan `muCanhChuon`, râu `MoustacheThin`, nét mặt `Contempt` tham tàn gian xảo.
    * `haiBaTrung`: Nữ tướng Hai Bà Trưng (Trưng Trắc), giáp y hoa vàng `#eab308` viền đỏ thắm `#b91c1c`, hộ tâm kính đồng vàng viền đỏ `mirror`, khăn chít đầu đỏ `headband`, búi tóc `BunFancy`, nét mặt `Driven` kiên cường quật khởi.
  + `src/kit/props/tribute.tsx` (tạo mới): Component React `TributePearls` vẽ SVG nguyên bản theo chuẩn Open Peeps (viền mực `INK`, màu phẳng, tính toán chuyển động hoàn toàn theo frame bằng `useCurrentFrame()`). Thể hiện tráp sơn mài mở nắp, lòng tráp lót gấm đỏ, cặp ngà voi cống phẩm uốn cong kiêu hãnh, sừng tê giác, chuỗi ngọc trai biển sâu phát sáng lung linh kèm hiệu ứng dạ minh châu và các chuỗi ngọc rủ tràn qua mép miệng tráp.
  + `src/kit/shots/Artifact.tsx` (dòng 12, 27): Import `TributePearls` và đăng ký `"ngoc-trai-cong-nap": { label: "Ngọc trai cống nạp", box: [-270, -165, 540, 330], el: () => <TributePearls /> }` vào `ARTIFACTS`.
  + `src/kit/shots/mau.json` (dòng 24): Thêm `"ngoc-trai-cong-nap"` vào danh mục `"objects"`.

- **Kết quả lệnh kiểm tra:**
  + `npm run tsc`: Trạng thái exit code 0, không có lỗi kiểu.
  + `npm run xem-kit -- bac-thuoc-khoi-dau`: Render thành công 5/5 ảnh xem thử vào `out/bac-thuoc-khoi-dau/nhap/kit/` và ảnh ghép `kit-ghep.png`:
    * `trieuDa (trang-phuc) → out/bac-thuoc-khoi-dau/nhap/kit/trieuDa.png`
    * `hanVuDe (trang-phuc) → out/bac-thuoc-khoi-dau/nhap/kit/hanVuDe.png`
    * `toDinh (trang-phuc) → out/bac-thuoc-khoi-dau/nhap/kit/toDinh.png`
    * `haiBaTrung (trang-phuc) → out/bac-thuoc-khoi-dau/nhap/kit/haiBaTrung.png`
    * `ngoc-trai-cong-nap (hien-vat) → out/bac-thuoc-khoi-dau/nhap/kit/ngoc-trai-cong-nap.png`
  + Đã mở và kiểm tra trực quan các ảnh: `kit-ghep.png` và `ngoc-trai-cong-nap.png` bằng tool `view_file`. Hình ảnh sắc nét, đúng bố cục, đúng tỷ lệ, phong cách nghệ thuật đồng nhất với Open Peeps.
  + `npm run kiem-kit`: Kiểm tra 23 khung mốc của toàn bộ video cũ (`Video-bach-dang`, `Video-thanh-gioong`, `Video-thanh-gioong-v2`, `Video-jack-the-ripper`, `Video-vn-4000-nam-tap-1`, `Video-vn-4000-nam-tap-2`, `Video-roi-xuong-day-dai-duong`, `Video-thu-khung-c`). Tất cả 23 khung đạt SSIM 1.0000 ("✔ Kit đạt: tsc sạch, 23 khung mốc của video cũ không đổi.").
  + `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=nhan-dien`: Đạt 100% ("✔ Đạt: nhan-dien").
  + `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=kit`: Toàn bộ lỗi thiếu kit trong sổ đăng ký và thiếu ảnh đã được giải quyết triệt để. Cổng chỉ còn chờ file đánh giá của người soát độc lập `soat-kit.json`.

## 2. Logic Chain (Chuỗi suy luận)

1. Từ `phan-canh.json` (mục `kitThieu`) và yêu cầu dispatch M3: Cần bổ sung 4 trang phục (`trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`) và 1 hiện vật (`ngoc-trai-cong-nap`).
2. Với 4 trang phục: Cần tuân thủ regex của cổng `kiem-video` (`/^ {2}([A-Za-z]\w*): \{/gm`) và kiểu `CostumeDef`, định nghĩa đầy đủ thuộc tính từ mũ đội đầu, nét mặt, kiểu cổ giao lĩnh, râu, đai, áo choàng và tỷ lệ toàn thân.
3. Với hiện vật: `ngoc-trai-cong-nap` phải được thể hiện nguyên bản bằng code SVG React trong `TributePearls`, bao gồm tráp sơn mài mở nắp, ngà voi, sừng tê và ngọc trai phát sáng với hiệu ứng lấp lánh frame-deterministic. Hiện vật được gắn box chuẩn `[-270, -165, 540, 330]` để vừa vặn trong spotlight 720×700 của khung `Artifact`.
4. Quy tắc 5 (không sửa làm hỏng video cũ): Mọi bổ sung chỉ là phần thêm mới vào từ điển/danh mục mà không thay đổi bất kỳ thuộc tính hay logic mặc định của các component cũ. Kết quả `npm run kiem-kit` đạt tuyệt đối SSIM 1.0000 trên cả 23 khung mốc chứng minh tính an toàn tuyệt đối.
5. Quy tắc độc lập kiểm định: Người làm (Kỹ sư Kit) không được tự ký duyệt vào `soat-kit.json` (cổng `kiem-video` kiểm tra `nguoiLam !== nguoiSoat`). Do đó, Kỹ sư Kit hoàn tất thi công, kiểm tra biên dịch, tự kiểm mắt và bàn giao cho Đội trưởng để phân công Agent Soát Kit độc lập.

## 3. Caveats (Lưu ý)

- Không có caveat kỹ thuật hay hồi quy nào trong mã nguồn kit.
- Bước tiếp theo của dây chuyền: Đội trưởng cần phân công một subagent khác (ví dụ: `worker_m3_soat_kit`) đóng vai Người Soát Kit để mở từng ảnh trong `out/bac-thuoc-khoi-dau/nhap/kit/` đối chiếu với catalog, ghi file `out/bac-thuoc-khoi-dau/nhap/soat-kit.json` với `nguoiLam: "worker_m3_ky_su_kit"` và `nguoiSoat: "<tên_agent_soát>"`, sau đó chạy lại `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=kit` để chốt mốc M3.

## 4. Conclusion (Kết luận)

Kỹ sư Kit đã hoàn thành 100% nhiệm vụ kỹ thuật được giao thuộc mốc M3:
- Đã đăng ký và thi công hoàn chỉnh 5/5 món kitThieu.
- Biên dịch TypeScript sạch lỗi (`npm run tsc` PASS).
- Xuất và kiểm tra mắt đầy đủ 5/5 ảnh xem thử (`npm run xem-kit` PASS).
- Bảo đảm an toàn tuyệt đối cho toàn bộ hệ thống video hiện hữu (`npm run kiem-kit` PASS, 23/23 mốc SSIM 1.0000).

## 5. Verification Method (Phương pháp kiểm chứng độc lập)

1. Kiểm tra biên dịch kiểu:
   ```bash
   npm run tsc
   ```
2. Render lại ảnh xem thử kit:
   ```bash
   npm run xem-kit -- bac-thuoc-khoi-dau
   ```
   Kiểm tra sự tồn tại và trực quan của các file:
   - `out/bac-thuoc-khoi-dau/nhap/kit/trieuDa.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/hanVuDe.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/toDinh.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/haiBaTrung.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit/ngoc-trai-cong-nap.png`
   - `out/bac-thuoc-khoi-dau/nhap/kit-ghep.png`
3. Kiểm tra không làm vỡ video cũ:
   ```bash
   npm run kiem-kit
   ```
4. Kiểm tra cổng nhận diện:
   ```bash
   npm run kiem-video -- bac-thuoc-khoi-dau --buoc=nhan-dien
   ```
