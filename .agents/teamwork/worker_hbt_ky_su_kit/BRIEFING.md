# BRIEFING — 2026-11-04T09:32:00Z

## Mission
Bổ sung đầy đủ 6 món kitThieu cho video `hai-ba-trung`, kiểm tra trực quan qua `xem-kit`, và bảo đảm vượt qua `kiem-kit` (tsc và bảo toàn mốc hồi quy không làm đổi video cũ).

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M3b (Kỹ sư kit)

## 🔒 Key Constraints
- Bổ sung 6 món kitThieu: `trungNhi`, `thiSach`, `maVien`, `cung-dien-me-linh`, `dam-lay-lang-bac`, `co-khoi-nghia`.
- Chỉ THÊM, không sửa đổi/phá vỡ code cũ của kit.
- Tuân thủ Quy tắc 1 (xác định theo frame), Quy tắc 3 (giấy phép mở/tự vẽ SVG), Quy tắc 5 (không phá video cũ).
- Tuân thủ quy chuẩn KN-028 về cung điện phân hóa và bối cảnh chiến trường đầm lầy.
- Chạy `npm run xem-kit -- hai-ba-trung` và `npm run kiem-kit` (phải đạt exit code 0).
- Sau khi xong, viết `handoff.md` và gửi tin nhắn về orchestrator.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: 2026-11-04T09:20:00Z

## Task Summary
- **What to build**:
  1. 3 trang phục trong `src/kit/characters/bust/costumes.ts`: `trungNhi`, `thiSach`, `maVien`.
  2. 2 địa điểm trong `src/kit/shots/common.tsx` và `src/kit/shots/mau.json`: `cung-dien-me-linh`, `dam-lay-lang-bac`.
  3. 1 hiện vật trong `src/kit/props/van-lang.tsx`, `src/kit/shots/Artifact.tsx`, và `src/kit/shots/mau.json`: `co-khoi-nghia`.
- **Success criteria**:
  - `npm run tsc` không có lỗi (đã đạt).
  - `npm run xem-kit -- hai-ba-trung` chụp đủ 6 ảnh và ảnh ghép `kit-ghep.png` (đã đạt 6/6).
  - `npm run kiem-kit` đạt 100% (26 khung mốc video cũ SSIM 1.0000, tsc sạch, exit code 0) (đã đạt).
- **Interface contracts**: `AGENTS.md`, `day-chuyen/SKILL.md`, `bo-sung-kit/SKILL.md`.
- **Code layout**: `src/kit/`

## Key Decisions Made
- `trungNhi`: Kế thừa phong cách tướng nữ thời Hai Bà Trưng, màu đỏ son viền bạc, khăn chít đầu đỏ, tóc `BunFancy`, nét mặt `Driven`, giáp hộ tâm kính tròn viền đỏ.
- `thiSach`: Phong cách Lạc tướng Chu Diên, giáp đồng Đông Sơn hoa văn mặt trời, trâm cài tóc thủ lĩnh, nét mặt `Solemn`.
- `maVien`: Thiết giáp bạc xám viền vàng kim, mũ `helmetGeneral` lông đỏ, nét mặt `Solemn` cùng râu dài xám `longBeard` thể hiện tướng già lão luyện sa trường.
- `cung-dien-me-linh`: Cung điện Lạc Việt Mê Linh với kiến trúc cột gỗ sẫm, mái ngói vảy cá cong mũi thuyền, hoa văn chim Lạc, cờ lệnh đỏ, nền đá thềm uy nghiêm, dãy Karst Ba Vì phía xa.
- `dam-lay-lang-bac`: Đầm lầy hoang vu, nước bùn đục ngầu phù sa, bãi sậy, bãi cọc nhọn sa trường chằng dây thừng, khói lửa chiến trận, dãy núi đá Karst mù mịt trong sương sa trường.
- `co-khoi-nghia`: Đại kỳ khởi nghĩa thêu chim Lạc, họa tiết răng cưa gấm đỏ, cán gỗ bịt đồng ngọn giáo, khói lửa hào hùng, bệ đá cắm cờ.

## Artifact Index
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\DISPATCH.md` — Phân công nhiệm vụ M3b
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\BRIEFING.md` — Sổ tay tình huống làm việc
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\progress.md` — Tiến độ thực hiện
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\handoff.md` — Báo cáo nghiệm thu bàn giao

## Change Tracker
- **Files modified**:
  - `src/kit/characters/bust/costumes.ts`: Thêm 3 trang phục `trungNhi`, `thiSach`, `maVien`.
  - `src/kit/props/van-lang.tsx`: Thêm component hiện vật `UprisingFlag`.
  - `src/kit/scenery/van-lang.tsx`: Thêm component `MeLinhPalace` và `LangBacSwamp`.
  - `src/kit/shots/Artifact.tsx`: Đăng ký `co-khoi-nghia` vào `ARTIFACTS`.
  - `src/kit/shots/common.tsx`: Thêm `cung-dien-me-linh` và `dam-lay-lang-bac` vào `PlaceId`, `PLACES`, `PlaceBg`.
  - `src/kit/shots/mau.json`: Thêm 2 địa điểm vào `places` và 1 hiện vật vào `objects`.
- **Build status**: PASS (`npm run tsc` exit code 0)
- **Regression status**: PASS (`npm run kiem-kit` exit code 0, 26/26 mốc SSIM 1.0000)
- **Pending issues**: Không còn issue nào. Sẵn sàng bàn giao sang M3c (Soát kit).

## Quality Status
- **Build/test result**: PASS (tsc: 0, kiem-kit: 0, xem-kit: 6/6)
- **Lint status**: Clean
- **Tests added/modified**: 6 kit items + xem-kit + kiem-kit regression test

## Loaded Skills
- **day-chuyen**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\day-chuyen\SKILL.md` (Quy chuẩn M3b Kỹ sư kit và mức sàn cổng)
- **bo-sung-kit**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\bo-sung-kit\SKILL.md` (Phương pháp mở rộng kit, tính tái sử dụng, không phá video cũ)
