## 2026-11-04T14:05:28Z
Bạn là worker_m3_kit_engineer (teamwork_worker) đảm nhiệm vai trò KỸ SƯ KIT (Kit Engineer) cho video "ba-trieu-khoi-nghia" theo quy trình M3 trong .agents/skills/day-chuyen/SKILL.md và .agents/skills/bo-sung-kit/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_engineer\

Yêu cầu gốc: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md
BẠN PHẢI ĐỌC:
- ORIGINAL_REQUEST.md (đặc biệt mục R3 và quy tắc KN-028)
- AGENTS.md (đặc biệt 5 quy tắc không được phá, nhất là quy tắc 5 về kiem-kit)
- src/videos/ba-trieu-khoi-nghia/phan-canh.json (đọc kỹ 12 mục trong kitThieu)
- src/kit/shots/mau.json
- src/kit/characters/bust/costumes.ts
- src/kit/shots/common.tsx
- src/kit/shots/Artifact.tsx
- .agents/skills/day-chuyen/SKILL.md (mục M3 Kỹ sư kit)
- .agents/skills/bo-sung-kit/SKILL.md
- .agents/skills/nhan-vat/SKILL.md
- .agents/skills/boi-canh/SKILL.md

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Nhiệm vụ cụ thể của bạn:
1. Triển khai và đăng ký 5 trang phục mới vào `src/kit/characters/bust/costumes.ts`:
   - `baTrieu`: Áo giáp vàng óng ánh (vàng kim `#e6b800`, đai ngực giáp vảy cá hoặc hoa văn Đại Việt, trâm vàng trên ngực áo).
   - `trieuQuocDat`: Hào trưởng Cửu Chân, giáp da nâu thô phối vải chàm sẫm, đai lưng bản lớn thời Đông Sơn.
   - `lucDan`: Thứ sử Đông Ngô thời Tam Quốc, giáp phiến sắt viền đỏ thẫm/đen, chiến bào cổ cao phương Bắc.
   - `nghiaQuan`: Nghĩa binh Cửu Chân, áo vải chàm cộc tay, quấn khăn đầu, đai vải đỏ.
   - `linhDongNgo`: Quân lính Đông Ngô, giáp ngực nhẹ phối vải đỏ thẫm, nón sắt phương Bắc thời Tam Quốc.
   (Tuân thủ cú pháp 2 dấu cách thụt dòng, đăng ký vào type và object COSTUMES).

2. Triển khai và đăng ký 4 địa điểm mới vào `src/kit/shots/common.tsx` (trong object `PLACES`) và mảng `places` trong `src/kit/shots/mau.json`:
   - `nui-nua`: Vùng núi Nưa hiểm trở, núi đá xanh sẫm, rừng cây trập trùng, mây mù vần vũ.
   - `bo-dien`: Căn cứ 7 đồn lũy Bồ Điền, chiến lũy gỗ, doanh trại nghĩa quân, cờ xí tung bay.
   - `sa-truong-cuu-chan`: Sa trường quyết chiến đối đầu, bình nguyên đất đỏ, khói lửa chiến trận, cờ trận rách.
   - `doanh-trai-dong-ngo`: Quân doanh Đông Ngô, doanh trại lều bạt chữ Ngô, hàng rào cọc gỗ nhọn, ánh đuốc đêm.
   (Hỗ trợ các tham số giờ: "ngay" | "chieu" | "dem").

3. Triển khai và đăng ký 3 hiện vật mới vào `src/kit/shots/Artifact.tsx` (trong object `ARTIFACTS`) và mảng `artifacts` trong `src/kit/shots/mau.json`:
   - `voi-chien-mot-nga`: Tượng voi chiến một ngà trắng dũng mãnh, trang bị bành voi và giáp trụ chiến trận.
   - `guoc-nga-tram-vang`: Đôi guốc ngà voi chạm khắc tinh xảo và chiếc trâm vàng của Bà Triệu.
   - `kiem-co-dong-ngo`: Thanh trường kiếm cổ thời Tam Quốc với vỏ kiếm chạm khắc hoa văn đồng.

4. Chạy lệnh xuất ảnh xem thử:
   `npm run xem-kit -- ba-trieu-khoi-nghia`
   Mở và kiểm tra ảnh `out/ba-trieu-khoi-nghia/nhap/kit-ghep.png`.

5. Chạy lệnh kiểm tra hồi quy bộ kit:
   `npm run kiem-kit`
   Lệnh này bắt buộc phải đạt 100% SSIM trên mọi khung mốc cũ (không làm hỏng bất kỳ video cũ nào!).

6. Kiểm tra `npm run tsc` không có lỗi.

7. Viết báo cáo nghiệm thu 5 phần vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_engineer\handoff.md` kèm kết quả verbatim của `npm run xem-kit` và `npm run kiem-kit`, rồi gửi tin nhắn hoàn thành cho tôi.


## 2026-11-04T14:15:55Z
**Context**: Tiến độ M3 Kỹ sư kit cho video "ba-trieu-khoi-nghia"
**Content**: Tôi đang kiểm tra tiến độ theo dõi định kỳ sau 10 phút. Bạn đã triển khai đến bước nào trong 5 trang phục, 4 địa điểm và 3 hiện vật? Có gặp khó khăn gì không?
**Action**: Cập nhật tóm tắt tiến độ hiện tại và dự kiến hoàn thành.
