# BRIEFING — 2026-11-03T21:55:10Z

## Mission
Hoàn thành mốc M7 (Đăng YouTube) cho video `bac-thuoc-khoi-dau`: tạo youtube.json, thumbnail.tsx, cập nhật index.tsx, xuất thông tin và thumbnail, vượt qua cổng kiểm tra máy kiem-video.mjs --buoc=dang và chuỗi 8 bước.

## 🔒 My Identity
- Archetype: worker_m7_dang_youtube
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m7_dang_youtube
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M7 · Đăng YouTube

## 🔒 Key Constraints
- Mọi triển khai phải thực tế, không gian lận hay làm facade.
- youtube.json: tiêu đề ≤ 70 ký tự, hấp dẫn, chuẩn SEO; 2 tiêu đề thay thế; mô tả có hook và tóm tắt; 12-15 thẻ tags; category "Giáo dục".
- thumbnail.tsx: dùng Thumbnail template, chủ thể Bust lớn (40-50%), chữ lớn nổi bật ≤ 4 từ, có con dấu, góc dưới bên phải trống cho timestamp.
- Vượt qua cổng `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang`.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T21:42:30Z

## Task Summary
- **What to build**: `src/videos/bac-thuoc-khoi-dau/youtube.json`, `src/videos/bac-thuoc-khoi-dau/thumbnail.tsx`, cập nhật `src/videos/bac-thuoc-khoi-dau/index.tsx`.
- **Success criteria**:
  - `node scripts/youtube.mjs bac-thuoc-khoi-dau` chạy thành công tạo file out YouTube text (12 chương).
  - Remotion xuất được thumbnail jpg (1280x720) chất lượng cao.
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang` đạt ✔.
  - Chuỗi mốc 8 bước đến `dang` đạt ✔.
- **Interface contracts**: `scripts/kiem-video.mjs`, `scripts/youtube.mjs`, `src/kit/thumbnail/Thumbnail.tsx`.
- **Code layout**: `src/videos/bac-thuoc-khoi-dau/`.

## Key Decisions Made
- Tiêu đề chính YouTube: "1.000 Năm Bắc Thuộc Bắt Đầu Như Thế Nào? Sự Thật Bạn Chưa Biết" (62 ký tự, SEO tối ưu, có từ khóa và hook).
- 2 tiêu đề thay thế chuẩn SEO A/B testing:
  1. "Khởi Đầu 1.000 Năm Bắc Thuộc: Nước Mất Nhà Tan Hay Kế Sách Triệu Đà?"
  2. "Bí Mật Khởi Đầu 1.000 Năm Bắc Thuộc Và Ngọn Lửa Khởi Nghĩa Mê Linh"
- 15 từ khóa tags chuẩn chỉ, bao quát toàn bộ sự kiện và nhân vật chính.
- Thumbnail: Chủ thể Trưng Trắc (`costume="haiBaTrung"`, `face="Driven"`, giơ kiếm, giáo sau lưng) chiếm 40-50% khung hình, bầu trời hoàng hôn rực lửa (`Sky dusk`, `Sun`, `Karst`, `CityWall`, `Flames`), chữ lớn 2 dòng viền đen dày nổi bật "1.000 NĂM" (#fff6e0) và "BẮC THUỘC" (#ffd23f), con dấu đỏ "111 TCN".
- Đã kiểm tra trực quan cả ở cỡ chuẩn 1280x720 và cỡ thu nhỏ điện thoại 320x180.

## Artifact Index
- `src/videos/bac-thuoc-khoi-dau/youtube.json` — Cấu hình metadata YouTube.
- `src/videos/bac-thuoc-khoi-dau/thumbnail.tsx` — Component thiết kế thumbnail YouTube.
- `src/videos/bac-thuoc-khoi-dau/index.tsx` — Đăng ký thumbnail vào Video export.
- `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-youtube.txt` — Bộ thông tin đăng YouTube tự động tạo bởi `youtube.mjs`.
- `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg` — File ảnh thumbnail chính thức.
- `out/bac-thuoc-khoi-dau/nhap/thumb-small.png` — Ảnh kiểm tra tỷ lệ thu nhỏ trên mobile.

## Change Tracker
- **Files modified**:
  - `src/videos/bac-thuoc-khoi-dau/youtube.json`: tạo mới
  - `src/videos/bac-thuoc-khoi-dau/thumbnail.tsx`: tạo mới
  - `src/videos/bac-thuoc-khoi-dau/index.tsx`: thêm import và export thumbnail
- **Build status**: `npm run tsc` passed (0 errors)
- **Pending issues**: none

## Quality Status
- **Build/test result**:
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=dang`: ✔ Đạt
  - `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang`: ✔ Đạt cả 8 bước
- **Lint status**: clean
- **Tests added/modified**: Thumbnail visual test passed; youtube.mjs verified.

## Loaded Skills
- Source: .agents/skills/dang-youtube/SKILL.md
  - Local copy: direct reference
  - Core methodology: SEO tiêu đề, mô tả YouTube, thiết kế thumbnail trực quan với bố cục 40-50% chủ thể và chữ to dễ đọc trên điện thoại.
- Source: .agents/skills/day-chuyen/SKILL.md
  - Local copy: direct reference
  - Core methodology: Quy trình dây chuyền tự động, kiểm tra cổng M7 Đăng YouTube.
