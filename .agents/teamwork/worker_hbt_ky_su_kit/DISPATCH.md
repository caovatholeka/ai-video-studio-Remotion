# Task Assignment: M3b (Kỹ sư kit — Bổ sung các thành phần kitThieu)

## Role: Kỹ sư kit (M3b)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\`
- Target Video: `hai-ba-trung`

## 6 Món kitThieu cần triển khai (theo phan-canh.json):
1. **`trungNhi`** (loại: `trang-phuc`):
   - Thêm vào `src/kit/characters/bust/costumes.ts`:
     Chiến bào nữ tướng đỏ son viền bạc, khăn chít đầu đỏ, áo giáp hộ tâm kính, nét mặt kiên định (`face: "Driven"`), tóc `BunFancy`, body skirt `knee`.
2. **`thiSach`** (loại: `trang-phuc`):
   - Thêm vào `src/kit/characters/bust/costumes.ts`:
     Quý tộc Lạc tướng Chu Diên, giáp đồng Đông Sơn hộ tâm kính, trâm cài tóc thủ lĩnh, nét mặt trang nghiêm (`face: "Solemn"`).
3. **`maVien`** (loại: `trang-phuc`):
   - Thêm vào `src/kit/characters/bust/costumes.ts`:
     Phục Ba tướng quân Đông Hán, thiết giáp hộ thân màu bạc xám viền vàng kim, mũ đâu mâu lông đỏ (`headgear: "bacTuong"`, `headgearAccent: "#dc2626"`), chòm râu xám (`facialHair: "Imperial"`, râu xám/trắng), nét mặt nghiêm nghị lão luyện.
4. **`cung-dien-me-linh`** (loại: `dia-diem`):
   - Tuân thủ nghiêm ngặt quy tắc KN-028 (cung điện triều đại độc lập của người Việt, khác hẳn cung điện phong kiến phương Bắc).
   - Thêm vào `src/kit/shots/common.tsx`:
     * Thêm vào kiểu `PlaceId`.
     * Thêm cấu hình trong từ điển `PLACES` (màu sương haze, nhãn).
     * Bổ sung case `"cung-dien-me-linh"` trong `PlaceBg` (dùng kiến trúc Việt cổ mái ngói vảy cá, cột gỗ sẫm màu, cờ đỏ họa tiết chim Lạc, bậc thềm đá uy nghiêm).
   - Thêm `"cung-dien-me-linh"` vào mảng `places` trong `src/kit/shots/mau.json`.
5. **`dam-lay-lang-bac`** (loại: `dia-diem`):
   - Tuân thủ quy tắc KN-028 (sa trường chiến trận đầm lầy hiểm trở).
   - Thêm vào `src/kit/shots/common.tsx`:
     * Thêm vào kiểu `PlaceId`.
     * Thêm cấu hình trong `PLACES`.
     * Bổ sung case `"dam-lay-lang-bac"` trong `PlaceBg` (mặt nước sình lầy đục ngầu, lau sậy rậm rạp, sương mù dày đặc `haze`, bãi cọc rào sa trường, khói lửa chiến trận).
   - Thêm `"dam-lay-lang-bac"` vào mảng `places` trong `src/kit/shots/mau.json`.
6. **`co-khoi-nghia`** (loại: `hien-vat`):
   - Thêm component hiện vật (đại kỳ khởi nghĩa thêu chim Lạc, viền gấm răng cưa, cán cờ gỗ bịt đồng) vào `src/kit/props/` (ví dụ `src/kit/props/van-lang.tsx`).
   - Đăng ký vào `ARTIFACTS` trong `src/kit/shots/Artifact.tsx` (nhớ đo hoặc đặt `box` hợp lý).
   - Thêm `"co-khoi-nghia"` vào mảng `objects` của `Artifact` trong `src/kit/shots/mau.json`.

## Quy tắc bắt buộc:
1. **Chỉ THÊM, KHÔNG SỬA / KHÔNG PHÁ vỡ các thành phần cũ**: Tuyệt đối không làm thay đổi các component cũ để bảo đảm kiểm định hồi quy `npm run kiem-kit`.
2. **Quy tắc 1 AGENTS.md**: Xác định theo frame (dùng `seed`, không dùng `Math.random()`, không dùng CSS animation thời gian thực).
3. **Chạy các lệnh kiểm tra**:
   - `npm run xem-kit -- hai-ba-trung` (tạo ảnh mẫu từng món vào `out/hai-ba-trung/nhap/kit/*.png`).
   - `npm run kiem-kit` (chạy kiểm tra TypeScript và kiểm định hồi quy khung mốc các video cũ, phải đạt exit code 0).
4. Viết `handoff.md` chi tiết và thông báo cho orchestrator.


## 2026-11-04T09:17:34Z
Sender: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
Priority: MESSAGE_PRIORITY_HIGH

You are the Kit Engineer (Kỹ sư kit - M3b) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_ky_su_kit\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M3 Kỹ sư kit section)
- `.agents/skills/bo-sung-kit/SKILL.md`
- `AGENTS.md` (specifically Rule 1, 2, 3, 5)

Your tasks:
1. Implement the 6 missing kit items declared in `src/videos/hai-ba-trung/phan-canh.json`:
   - `trungNhi`, `thiSach`, `maVien` in `src/kit/characters/bust/costumes.ts`
   - `cung-dien-me-linh`, `dam-lay-lang-bac` in `src/kit/shots/common.tsx` and `src/kit/shots/mau.json`
   - `co-khoi-nghia` in `src/kit/props/van-lang.tsx`, `src/kit/shots/Artifact.tsx`, and `src/kit/shots/mau.json`
2. Run `npm run xem-kit -- hai-ba-trung` to generate test stills in `out/hai-ba-trung/nhap/kit/*.png` and `kit-ghep.png`.
3. Run `npm run kiem-kit` to verify full regression test passes with exit code 0.
4. When done, write `handoff.md` in your working directory and notify the orchestrator via send_message.
