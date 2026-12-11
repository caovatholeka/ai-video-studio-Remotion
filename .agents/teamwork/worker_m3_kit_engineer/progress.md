# Progress — worker_m3_kit_engineer

Last visited: 2026-11-04T14:19:15Z
Status: Hoàn thành 100% nhiệm vụ Kỹ sư Kit (M3). Đã kiểm tra tsc, xem-kit (12/12 món), kiem-kit (100% SSIM trên 29 khung mốc). Đang xuất báo cáo handoff.md.

## Plan & Status
1. [x] Đọc DISPATCH.md, ORIGINAL_REQUEST.md, phan-canh.json, mau.json, costumes.ts, common.tsx, Artifact.tsx.
2. [x] Triển khai 5 trang phục mới trong `src/kit/characters/bust/costumes.ts`:
   - `baTrieu`: Áo giáp vàng óng ánh (#e6b800), đai ngực giáp vảy cá, trâm vàng búi tóc, gương hộ tâm.
   - `trieuQuocDat`: Hào trưởng Cửu Chân, giáp da nâu thô (#5c3a21), vải chàm sẫm (#1e293b), đai lưng bản lớn Đông Sơn (#3e2723 / #b45309).
   - `lucDan`: Thứ sử Đông Ngô, giáp phiến sắt viền đỏ thẫm/đen (#27272a / #991b1b), chiến bào cổ cao (#7f1d1d), mũ cánh chuồn, bổ tử vuông.
   - `nghiaQuan`: Nghĩa binh Cửu Chân, áo vải chàm cộc tay (#1e3a5f), khăn đỏ quấn đầu, đai vải đỏ (#dc2626), cầm giáo.
   - `linhDongNgo`: Quân lính Đông Ngô, giáp ngực nẹp đỏ thẫm (#881337 / #3f3f46), nón sắt có chóp nhọn phương Bắc (#52525b).
3. [x] Triển khai 4 địa điểm mới trong `src/kit/scenery/ba-trieu.tsx`, đăng ký vào `src/kit/shots/common.tsx` (PLACES, PlaceBg) và `src/kit/shots/mau.json`:
   - `nui-nua`: Vùng núi Nưa hiểm trở, núi đá xanh sẫm, rừng cây trập trùng, mây sương vần vũ.
   - `bo-dien`: Căn cứ 7 đồn lũy Bồ Điền, chiến lũy gỗ, hai chòi canh gác, lều trại nghĩa quân, cờ xí tung bay.
   - `sa-truong-cuu-chan`: Sa trường quyết chiến đối đầu, bình nguyên đất đỏ, khói lửa chiến trận, cọc gỗ, cờ trận rách 2 phe.
   - `doanh-trai-dong-ngo`: Quân doanh Đông Ngô, hàng rào cọc gỗ nhọn, chòi canh, soái trướng Lục Dận, đại kỳ chữ Ngô (吳), giá đuốc đêm.
   (Hỗ trợ đầy đủ tham số giờ: "ngay" | "chieu" | "dem").
4. [x] Triển khai 3 hiện vật mới trong `src/kit/props/ba-trieu.tsx`, đăng ký vào `src/kit/shots/Artifact.tsx` (ARTIFACTS) và `src/kit/shots/mau.json`:
   - `voi-chien-mot-nga`: Bạch tượng dũng mãnh đúng 1 ngà trắng dài sắc bén duy nhất, bành voi thếp vàng có cờ mặt trời, giáp trán đúc đồng.
   - `guoc-nga-tram-vang`: Đôi guốc ngà voi chạm khắc mây sóng nước quai gấm đỏ, trâm vàng nạm ngọc bích tỏa hào quang.
   - `kiem-co-dong-ngo`: Bảo kiếm thép tôi thời Tam Quốc, hộ thủ đồng chạm nổi Thao Thiết, vỏ kiếm sơn then nạm đồng, tua kiếm đỏ.
5. [x] Kiểm tra `npm run tsc`: Không có lỗi (exited with code 0).
6. [x] Chạy `npm run xem-kit -- ba-trieu-khoi-nghia`: Đã xuất 12/12 ảnh lẻ và ảnh ghép `out/ba-trieu-khoi-nghia/nhap/kit-ghep.png`. Đã tự kiểm tra bằng mắt bằng `view_file`.
7. [x] Chạy `npm run kiem-kit`: Đạt 100% SSIM (1.0000) trên toàn bộ 29 khung mốc của mọi video cũ trong kho.
8. [x] Viết báo cáo nghiệm thu 5 phần vào `handoff.md` và gửi tin nhắn bàn giao cho orchestrator.
