# BRIEFING — 2026-11-03T20:44:00Z

## Mission
Bổ sung 5 món kitThieu (4 trang phục: trieuDa, hanVuDe, toDinh, haiBaTrung; 1 hiện vật: ngoc-trai-cong-nap) vào bộ kit dùng chung cho video bac-thuoc-khoi-dau và toàn bộ hệ thống Remotion.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_ky_su_kit
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M3 (Bộ nhận diện và kit)

## 🔒 Key Constraints
- Tuân thủ 5 quy tắc không được phá: frame-deterministic, tự kiểm bằng mắt, chỉ dùng tài nguyên đã duyệt giấy phép, font có dấu tiếng Việt, không sửa làm hỏng video cũ.
- Đúng chuẩn cú pháp, 2 dấu cách thụt lề trong `costumes.ts`.
- Hiện vật `ngoc-trai-cong-nap` vẽ SVG nguyên bản bằng code React, đúng box toạ độ, thêm vào `ARTIFACTS` trong `Artifact.tsx` và `objects` trong `mau.json`.
- Kiểm tra `npm run tsc`, `npm run xem-kit -- bac-thuoc-khoi-dau`, `npm run kiem-kit`.
- Không cheat, không hardcode kết quả kiểm tra.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T20:44:00Z

## Task Summary
- **What to build**: 4 trang phục (`trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`) trong `src/kit/characters/bust/costumes.ts` và 1 hiện vật (`ngoc-trai-cong-nap`) trong `src/kit/shots/Artifact.tsx` + `src/kit/shots/mau.json`.
- **Success criteria**:
  + `npm run tsc` sạch lỗi (ĐẠT)
  + `npm run xem-kit -- bac-thuoc-khoi-dau` sinh ảnh `out/bac-thuoc-khoi-dau/nhap/kit/*.png` và `kit-ghep.png` (ĐẠT, đã mở kiểm tra bằng mắt)
  + `npm run kiem-kit` đạt 23/23 khung mốc với SSIM 1.0000 (ĐẠT)
  + `handoff.md` báo cáo kết quả và thông báo cho đội trưởng (ĐANG LÀM)
- **Interface contracts**: `src/kit/characters/bust/costumes.ts`, `src/kit/shots/Artifact.tsx`, `src/kit/shots/mau.json`
- **Code layout**: `src/kit/`

## Key Decisions Made
- Thiết kế 4 trang phục lịch sử tinh tế, mang đậm dấu ấn thời kỳ và đặc trưng vai diễn:
  + `trieuDa`: áo hoàng bào đỏ sẫm `#701a1a`, đai ngọc bản lớn, búi tóc trâm cài thời Tần Triệu, râu FullMajestic, nét mặt Solemn đế vương cổ.
  + `hanVuDe`: hoàng bào huyền sắc `#18181b` viền đỏ son, rồng vàng, mũ miện cửu lưu `crownEast`, râu Imperial, nét mặt Solemn quyền uy.
  + `toDinh`: quan phục chàm xám `#374151`, bổ tử vuông quan lại phương Bắc, mũ cánh chuồn cổ `muCanhChuon`, râu MoustacheThin, nét mặt Contempt tham lam xảo quyệt.
  + `haiBaTrung`: giáp y hoa vàng `#eab308` viền đỏ, hộ tâm kính đồng vàng viền đỏ, khăn chít đầu đỏ `headband` quật cường, búi tóc BunFancy, nét mặt Driven kiên cường.
- Thiết kế component `TributePearls` trong `src/kit/props/tribute.tsx` với tráp sơn mài mở nắp, lòng lót gấm đỏ, cặp ngà voi uốn cong kiêu hãnh, sừng tê cống phẩm, chuỗi ngọc trai biển sâu phát sáng lung linh kèm vệt hào quang ngọc dạ minh châu.
- Đăng ký `ngoc-trai-cong-nap` với box chuẩn `[-270, -165, 540, 330]` trong `Artifact.tsx` và thêm vào danh mục `objects` trong `mau.json`.

## Artifact Index
- `.agents/teamwork/worker_m3_ky_su_kit/DISPATCH.md` — Nội dung chỉ đạo từ đội trưởng
- `.agents/teamwork/worker_m3_ky_su_kit/BRIEFING.md` — Bộ nhớ làm việc của agent
- `.agents/teamwork/worker_m3_ky_su_kit/progress.md` — Nhật ký tiến độ liveness
- `.agents/teamwork/worker_m3_ky_su_kit/handoff.md` — Báo cáo nghiệm thu bàn giao

## Change Tracker
- **Files modified**:
  + `src/kit/characters/bust/costumes.ts`: Thêm 4 trang phục `trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`.
  + `src/kit/props/tribute.tsx`: Tạo mới component `TributePearls`.
  + `src/kit/shots/Artifact.tsx`: Đăng ký hiện vật `ngoc-trai-cong-nap` vào `ARTIFACTS`.
  + `src/kit/shots/mau.json`: Thêm `"ngoc-trai-cong-nap"` vào mảng `objects`.
- **Build status**: `npm run tsc` PASS, `npm run kiem-kit` PASS (SSIM 1.0000).
- **Pending issues**: Đợi người Soát Kit độc lập thực hiện duyệt và ghi `soat-kit.json` để cổng `--buoc=kit` thông qua.

## Quality Status
- **Build/test result**: `npm run tsc` (0 lỗi), `npm run kiem-kit` (23/23 khung mốc đạt SSIM 1.0000), `npm run xem-kit` (5/5 ảnh render thành công).
- **Lint status**: Sạch, thụt lề 2 spaces chuẩn regex.
- **Tests added/modified**: Đã kiểm tra trực quan `out/bac-thuoc-khoi-dau/nhap/kit-ghep.png` và `out/bac-thuoc-khoi-dau/nhap/kit/ngoc-trai-cong-nap.png`.

## Loaded Skills
- **Source**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\day-chuyen\SKILL.md`
- **Source**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\bo-sung-kit\SKILL.md`
- **Source**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\nhan-vat\SKILL.md`
