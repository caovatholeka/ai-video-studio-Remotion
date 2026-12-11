## 2026-11-04T13:56:35Z
Bạn là worker_m3_director (teamwork_worker) đảm nhiệm vai trò ĐẠO DIỄN TỔNG cho video "ba-trieu-khoi-nghia" theo quy trình M3 trong .agents/skills/day-chuyen/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_director\

Yêu cầu gốc: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md
BẠN PHẢI ĐỌC:
- ORIGINAL_REQUEST.md (đặc biệt mục R3 và KN-028)
- AGENTS.md
- src/videos/ba-trieu-khoi-nghia/DE-BAI.md
- src/videos/ba-trieu-khoi-nghia/kichban.json
- src/kit/shots/mau.json
- .agents/skills/day-chuyen/SKILL.md (mục M3)
- .agents/skills/dao-dien-hinh-anh/SKILL.md
- .agents/skills/nhan-vat/SKILL.md
- .agents/skills/boi-canh/SKILL.md

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Nhiệm vụ cụ thể của bạn:
1. Đọc và phân tích `kichban.json`, đối chiếu với kho đồ dùng chung hiện có trong `src/kit/shots/mau.json` và `src/kit/characters/bust/costumes.ts`.
2. Lập danh mục nhận diện trong `src/videos/ba-trieu-khoi-nghia/phan-canh.json`:
   - `nhanVat`: id -> `{ costume, ten, vai, dauHieu: [>= 2 dấu hiệu nhận dạng] }`.
     Bao gồm:
     + `baTrieu`: Bà Triệu (Triệu Thị Trinh) - costume: `baTrieu`
     + `trieuQuocDat`: Triệu Quốc Đạt - costume: `trieuQuocDat`
     + `lucDan`: Thứ sử Lục Dận nhà Đông Ngô - costume: `lucDan`
     + `nghiaQuan`: Nghĩa quân Cửu Chân - costume: `danVietCo` (hoặc `nghiaQuan`)
     + `linhNgo`: Quân lính Đông Ngô - costume: `linhDongNgo`
     + `nguoiDan`: Host / Người dẫn chuyện
   - `diaDiem`: id -> `{ place, time: "ngay" | "chieu" | "dem" }`.
     Bao gồm các địa danh lịch sử gắn liền với khởi nghĩa Bà Triệu:
     + Căn cứ Núi Nưa hiểm trở: `nui-nua`
     + Căn cứ 7 đồn lũy Bồ Điền: `bo-dien`
     + Sa trường quyết chiến Cửu Chân: `sa-truong-cuu-chan`
     + Doanh trại quân Đông Ngô: `doanh-trai-dong-ngo`
     + Các bối cảnh khác từ kit nếu phù hợp (`thanh-co`, `viet-co`, `nui-cao`, `rung`, `phong-co`, v.v.)
   - `kitThieu`: Toàn bộ các món trang phục, địa điểm, hiện vật cần thiết mà kit hiện chưa có (định dạng: `{ "id": "...", "loai": "trang-phuc" | "dia-diem" | "hien-vat", "ten": "...", "moTa": "...", "dungO": ["..."] }`).
     Bao gồm:
     + Trang phục: `baTrieu` (áo giáp vàng, guốc ngà, trâm vàng), `trieuQuocDat`, `lucDan`, `linhDongNgo`.
     + Địa điểm: `nui-nua`, `bo-dien`, `sa-truong-cuu-chan`, `doanh-trai-dong-ngo`.
     + Hiện vật/vũ khí: `voi-chien-mot-nga`, `guoc-nga-tram-vang`, `kiem-co-dong-ngo`.
3. Kiểm tra cổng máy đo:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=nhan-dien`
   Đảm bảo cổng in ra `✔ Đạt: nhan-dien`.
4. Kiểm tra `npm run tsc` không có lỗi.
5. Viết báo cáo nghiệm thu 5 phần vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_director\handoff.md` kèm verbatim kết quả cổng và gửi tin nhắn hoàn thành cho tôi.
