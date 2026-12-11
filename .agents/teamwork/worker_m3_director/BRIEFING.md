# BRIEFING — 2026-11-04T14:05:00Z

## Mission
Đảm nhiệm vai trò ĐẠO DIỄN TỔNG (quy trình M3 trong day-chuyen/SKILL.md) cho video "ba-trieu-khoi-nghia": thiết lập bộ nhận diện nhân vật, địa điểm, và danh mục kitThieu trong phan-canh.json, đảm bảo vượt qua cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien` và `npm run tsc`.

## 🔒 My Identity
- Archetype: teamwork_worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_director\
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M3 (Đạo diễn tổng - Bộ nhận diện & Kit thiếu)

## 🔒 Key Constraints
- Tuyệt đối không gian lận (DO NOT CHEAT), không hardcode kết quả kiểm tra hay tạo facade.
- Đọc và tuân thủ chặt chẽ AGENTS.md, KINH-NGHIEM.md (đặc biệt KN-028 về bối cảnh cung điện/chiến trường và KN-031 về nhận diện nhân vật), và day-chuyen/SKILL.md.
- Mỗi nhân vật một trang phục riêng biệt, có >= 2 dấu hiệu nhận diện.
- Bối cảnh gắn liền nhân vật và địa danh lịch sử; không dùng chung bối cảnh tùy tiện.
- Toàn bộ trang phục, địa điểm, hiện vật cần thiết mà kit chưa có phải được khai báo đầy đủ trong kitThieu.
- Cổng đo tự động `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien` phải in "✔ Đạt: nhan-dien".
- `npm run tsc` không có lỗi.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T14:05:00Z

## Task Summary
- **What to build**: Lập danh mục nhận diện trong `src/videos/ba-trieu-khoi-nghia/phan-canh.json` gồm `nhanVat`, `diaDiem`, `kitThieu`.
- **Success criteria**:
  1. `nhanVat` đầy đủ: baTrieu, trieuQuocDat, lucDan, nghiaQuan, linhNgo, nguoiDan với costume độc nhất và >= 2 dauHieu. (ĐÃ ĐẠT)
  2. `diaDiem` chuẩn xác lịch sử: căn cứ Núi Nưa, căn cứ Bồ Điền, sa trường Cửu Chân, doanh trại Đông Ngô, các bối cảnh kit phù hợp. (ĐÃ ĐẠT)
  3. `kitThieu` chi tiết: trang phục (baTrieu, trieuQuocDat, lucDan, nghiaQuan, linhDongNgo), địa điểm (nui-nua, bo-dien, sa-truong-cuu-chan, doanh-trai-dong-ngo), hiện vật (voi-chien-mot-nga, guoc-nga-tram-vang, kiem-co-dong-ngo). (ĐÃ ĐẠT)
  4. Cổng `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien` đạt chuẩn: in "✔ Đạt: nhan-dien". (ĐÃ ĐẠT)
  5. `npm run tsc` sạch lỗi: exit code 0. (ĐÃ ĐẠT)
- **Interface contracts**: `src/kit/shots/PlanTrack.tsx`, `scripts/kiem-video.mjs`
- **Code layout**: `src/videos/ba-trieu-khoi-nghia/phan-canh.json`

## Key Decisions Made
- `nguoiDan` sử dụng costume `vanPhong` có sẵn trong kit để đóng vai trò Host / người dẫn dắt lịch sử trang trọng.
- `nghiaQuan` sử dụng costume `nghiaQuan` và khai báo vào `kitThieu` để kỹ sư kit vẽ trang phục khởi nghĩa Cửu Chân đặc trưng.
- `baTrieu`, `trieuQuocDat`, `lucDan`, `linhDongNgo` được khai báo vào `kitThieu` với mô tả phục trang chi tiết theo đúng sử liệu và yêu cầu R3.
- Khai báo 4 địa danh lịch sử mới vào `kitThieu` (nui-nua, bo-dien, sa-truong-cuu-chan, doanh-trai-dong-ngo) đáp ứng yêu cầu KN-028 về bối cảnh chiến trường và căn cứ kháng chiến.
- Khai báo 3 hiện vật/vũ khí quan trọng vào `kitThieu` (voi-chien-mot-nga, guoc-nga-tram-vang, kiem-co-dong-ngo) cho các khoảnh khắc đắt giá.

## Artifact Index
- `src/videos/ba-trieu-khoi-nghia/phan-canh.json` — Danh mục nhận diện hình ảnh và danh sách kitThieu của video
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_director\handoff.md` — Báo cáo nghiệm thu 5 phần

## Change Tracker
- **Files modified**: `src/videos/ba-trieu-khoi-nghia/phan-canh.json` (thiết lập bộ nhận diện nhân vật, địa điểm và kitThieu)
- **Build status**: Pass (`npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien` đạt; `npm run tsc` đạt)
- **Pending issues**: Không còn issue nào

## Quality Status
- **Build/test result**: Pass (Gate nhan-dien in "✔ Đạt: nhan-dien"; tsc exit code 0)
- **Lint status**: Không có vi phạm
- **Tests added/modified**: Xác thực qua máy đo `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien`

## Loaded Skills
- **Source**: `.agents/skills/day-chuyen/SKILL.md` (mục M3)
  - **Core methodology**: Quy trình đạo diễn tổng thiết lập bộ nhận diện nhân vật, bối cảnh và danh mục kit còn thiếu
- **Source**: `.agents/skills/dao-dien-hinh-anh/SKILL.md`
  - **Core methodology**: Tư duy đạo diễn hình ảnh, cỡ cảnh, đổi bối cảnh theo nhân vật/nhà nước (KN-028), nhận diện nhân vật (KN-031)
- **Source**: `.agents/skills/nhan-vat/SKILL.md`
  - **Core methodology**: Hệ nhân vật Bust và Puppet, trang phục và tư thế
- **Source**: `.agents/skills/boi-canh/SKILL.md`
  - **Core methodology**: Phông nền kiến trúc, cảnh quan, sa trường
