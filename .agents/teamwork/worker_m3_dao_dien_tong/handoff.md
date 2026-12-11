# Báo Cáo Nghiệm Thu Handoff — Đạo Diễn Tổng (M3)

## 1. Observation
- File `src/videos/bac-thuoc-khoi-dau/phan-canh.json` ban đầu chứa cấu trúc rỗng:
  ```json
  {
    "nhanVat": {},
    "diaDiem": {},
    "khung": [],
    "kitThieu": []
  }
  ```
- Chạy thử nghiệm ban đầu bằng lệnh:
  `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=nhan-dien`
  Kết quả trả về:
  ```
  ✖ nhan-dien (0s) — 2 lỗi
      · chưa khai nhân vật nào
      · chưa khai địa điểm nào

  ✖ CHƯA ĐẠT: nhan-dien
  ```
- File `src/videos/bac-thuoc-khoi-dau/index.tsx` dòng 6-10:
  ```tsx
  import { PhanCanh, planScenes } from "../../kit/shots/PlanTrack";
  import plan from "./phan-canh.json";
  import { G, kichban, total } from "./timeline";

  const scenes = planScenes(plan as unknown as PhanCanh, kichban);
  ```
  Đã sử dụng hàm `planScenes(plan, kichban)`.
- File `src/kit/shots/mau.json` định nghĩa danh sách địa điểm chuẩn:
  `"places": ["nha-san", "ruong-lua", "ben-song", "bo-bien", "xuong-duc", "hang", "trong-hang", "nui-nghia-linh", "cung-dien", "giay-cuon", "giay", "toi", "pho", "lau-dai", "phong", "phong-co", "phong-ma", "phong-thi-nghiem", "vu-tru", "rung", "rung-ma", "nui-cao", "sa-mac", "lang-que", "thanh-co"]`
- Tủ đồ `src/kit/characters/bust/costumes.ts` hiện có các trang phục chuẩn: `vnVua`, `lacTuong`, `bacTuong`, `vnNongDan`, `bacLinh`. Các trang phục mới được yêu cầu bổ sung vào `kitThieu`: `trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`.
- Sau khi cập nhật `src/videos/bac-thuoc-khoi-dau/phan-canh.json`:
  Lệnh kiểm tra: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=nhan-dien`
  Kết quả in ra:
  ```
  ✔ nhan-dien (0s)

  ✔ Đạt: nhan-dien
  ```
  Kiểm tra kết hợp các bước trước: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien`
  Kết quả in ra:
  ```
  ✔ kich-ban (2s)
  ✔ giong (0s)
  ✔ nhan-dien (0s)

  ✔ Đạt: kich-ban, giong, nhan-dien
  ```
  Lệnh `npm run tsc` kiểm tra kiểu TypeScript kết thúc với mã thoát 0 (không có lỗi).

## 2. Logic Chain
- Từ Observation 1 và 2: Cổng `nhan-dien` yêu cầu khai báo đầy đủ `nhanVat`, `diaDiem`, `kitThieu` và ràng buộc mỗi nhân vật có một costume riêng, mỗi nhân vật tối thiểu 2 dấu hiệu nhận diện (`dauHieu`), và `index.tsx` sử dụng `planScenes`.
- Từ Observation 3: `index.tsx` đã tích hợp `planScenes`, thỏa mãn tiêu chuẩn dựng cảnh từ `phan-canh.json`.
- Từ Observation 4 và 5:
  + Đã khai báo 9 nhân vật riêng biệt với 9 costume không trùng lặp:
    1. `anDuongVuong`: costume `vnVua`
    2. `trieuDa`: costume `trieuDa` (trong kitThieu)
    3. `hanVuDe`: costume `hanVuDe` (trong kitThieu)
    4. `lacTuong`: costume `lacTuong`
    5. `loBacDuc`: costume `bacTuong`
    6. `toDinh`: costume `toDinh` (trong kitThieu)
    7. `haiBaTrung`: costume `haiBaTrung` (trong kitThieu)
    8. `danChung`: costume `vnNongDan`
    9. `quanLinhHan`: costume `bacLinh`
    Mỗi nhân vật đều có đầy đủ trường `ten`, `vai`, và mảng `dauHieu` gồm 2 mô tả chi tiết đặc trưng thị giác.
  + Đã khai báo 9 địa điểm hợp lệ với các `place` có trong danh mục `mau.json`:
    1. `thanhCoLoa`: `{ "place": "thanh-co", "time": "ngay" }`
    2. `cungDienPhienNgung`: `{ "place": "cung-dien", "time": "ngay" }`
    3. `kinhDoTruongAn`: `{ "place": "cung-dien", "time": "chieu" }`
    4. `bienGiaoChi`: `{ "place": "bo-bien", "time": "ngay" }`
    5. `langQueLacViet`: `{ "place": "lang-que", "time": "ngay" }`
    6. `nhaSanLacTuong`: `{ "place": "nha-san", "time": "ngay" }`
    7. `chienDiaXungTran`: `{ "place": "thanh-co", "time": "dem" }`
    8. `khongGianTuLieu`: `{ "place": "giay", "time": "ngay" }`
    9. `khongGianToi`: `{ "place": "toi", "time": "dem" }`
  + Đã khai báo danh sách 5 món `kitThieu` đúng chuẩn `{ "id", "loai", "ten", "moTa", "dungO" }` gồm 4 trang phục (`trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`) và 1 hiện vật (`ngoc-trai-cong-nap`).
- Từ Observation 6: Cổng kiểm tra máy tự động `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=nhan-dien` và toàn bộ chuỗi mốc kiểm tra M1-M3a đều đạt 100%.

## 3. Caveats
- No caveats. File `phan-canh.json` đáp ứng đầy đủ yêu cầu của Đạo diễn tổng (M3a), sẵn sàng cho kỹ sư kit (M3b) tiếp nhận danh sách `kitThieu` và các đạo diễn chương (M4) xây dựng `khung/<chương>.json`.

## 4. Conclusion
- Nhiệm vụ Đạo diễn tổng cho mốc M3 hoàn thành xuất sắc và chính xác.
- File `src/videos/bac-thuoc-khoi-dau/phan-canh.json` đã được tạo lập hoàn chỉnh và vượt qua cổng kiểm tra máy tự động `--buoc=nhan-dien`.

## 5. Verification Method
- Kiểm tra tự động cổng nhận diện:
  `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=nhan-dien`
  Kết quả kỳ vọng: In ra `✔ nhan-dien` và `✔ Đạt: nhan-dien`.
- Kiểm tra chuỗi các bước:
  `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien`
  Kết quả kỳ vọng: In ra `✔ Đạt: kich-ban, giong, nhan-dien`.
- Kiểm tra kiểu TypeScript:
  `npm run tsc`
  Kết quả kỳ vọng: Mã thoát 0, không có lỗi kiểu.
