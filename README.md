# Video Studio: Xưởng Làm Video Hoạt Hình 2D Bằng Code (Remotion)

Dựng video YouTube nhiều thể loại (lịch sử, cổ tích, kinh dị, viễn tưởng, kiếm hiệp, giải thích, hài, trinh thám, thiếu nhi) hoàn toàn bằng code: **Remotion 4 + React + SVG** — dựng khung hình xác định theo từng frame, không phụ thuộc AI gen hình cho mảng 2D.

---

## 🎬 Video Demo: Trận Bạch Đằng 938

![Thumbnail Demo Bạch Đằng 938](demo/bach-dang/bach-dang-thumbnail.jpg)

Bộ repository đính kèm đầy đủ video thành phẩm dựng trực tiếp từ hệ thống Remotion để bạn tải về xem thử hoặc mở trong `npm run studio`:
- **Video Demo Full HD 1080p (`27,29 MB`, `116,5 giây`, `30fps`, `48kHz Stereo`):** [demo/bach-dang/bach-dang-demo-1080p.mp4](demo/bach-dang/bach-dang-demo-1080p.mp4)
- **Phụ đề rời `.SRT`:** [demo/bach-dang/bach-dang.srt](demo/bach-dang/bach-dang.srt)
- **Thumbnail YouTube:** [demo/bach-dang/bach-dang-thumbnail.jpg](demo/bach-dang/bach-dang-thumbnail.jpg)
- **Thông tin SEO & Ghi nguồn giấy phép:** [demo/bach-dang/bach-dang-youtube.txt](demo/bach-dang/bach-dang-youtube.txt) & [demo/bach-dang/bach-dang-credits.txt](demo/bach-dang/bach-dang-credits.txt)

---

## Có gì trong bộ công cụ
- **31 nhân vật bán thân** (tướng, lính, vua, quan, nông dân, kiếm khách, samurai, hiệp sĩ, pháp sư, công chúa, cảnh sát, thám tử, phi hành gia, ma cà rồng, hồn ma…), **20 loại mũ**, dùng chung tủ đồ.
- **Nhân vật toàn thân có khớp xương**: 17 tư thế, đi, chạy, đánh, ngồi, quỳ; có chế độ **người que**.
- **Bối cảnh**: trời (ngày, hoàng hôn, đêm, bão), núi đá vôi, núi tuyết, đồi, sa mạc, rừng, tre, thành phố, phố cổ, chùa tháp, lâu đài, nhà tranh, tường thành, phòng (hiện đại, cổ, kinh dị, phòng thí nghiệm), vũ trụ, sông biển có thủy triều.
- **Hiệu ứng**: lửa, khói, mưa, tuyết, sương, sét, hạt bay, nổ, tia tốc độ, chữ tượng thanh, tia sáng, hào quang; chỉnh màu theo thể loại; phim cũ; glitch; máy quay zoom, lia, parallax, rung.
- **Chữ**: bong bóng thoại (nói, nghĩ, hét, thì thầm), khung dẫn truyện, phụ đề (có karaoke), nhãn có mũi tên, tên nhân vật, tiêu đề, con dấu. Tự xuất file `.srt`.
- **Bản đồ cổ** có đường hành quân (`Natural Earth`).
- **Hơn 10.000 icon** con vật và đồ vật (đã duyệt giấy phép), avatar đám đông, **12 font có dấu tiếng Việt**.
- **9 công thức thể loại** kèm cảnh mẫu.
- **Âm thanh**: 41+ hiệu ứng tổng hợp sẵn (`public/sfx/gen/` & `public/sfx/rec/`), tự chuẩn hóa độ to chuẩn YouTube (`-14 LUFS`) khi render.

---

## Cài Đặt & Chạy Nhanh (Quick Start)

Xem hướng dẫn chi tiết từng bước từ A–Z tại **[HUONG_DAN_CAI_DAT_VA_VAN_HANH.md](HUONG_DAN_CAI_DAT_VA_VAN_HANH.md)**.

```bash
# 1. Clone repo & cài dependencies (yêu cầu Node.js 20+ và FFmpeg)
git clone https://github.com/caovatholeka/ai-video-studio-Remotion.git
cd ai-video-studio-Remotion
npm install

# 2. Kiểm tra TypeScript & mở trình xem trước Remotion Studio
npm run tsc
npm run studio
# Chọn 'Video-bach-dang', 'Catalog-Bust', 'Catalog-Puppet', 'Showcase-TheLoai'

# 3. Tạo video mới & xuất bản MP4
npm run new -- ten-video co-tich "Tiêu đề video"
npm run render -- ten-video
```

---

## Dùng với AI Agent
Toàn bộ quy trình được đóng gói thành các skill trong `.claude/skills/` (và bản đồng bộ `.agents/skills/` cho Antigravity/Gemini):
- **Claude Code:** tự động nạp `.claude/skills/`.
- **Agent khác (Antigravity, Gemini CLI, Codex, Cursor…):** đọc `AGENTS.md` ở thư mục gốc.

## Giấy phép tài nguyên
Xem `.claude/skills/tai-nguyen-giay-phep/SKILL.md`. Tóm tắt:
- Open Peeps CC0, Fluent Emoji MIT, Noto Apache, Natural Earth public domain, font OFL: không cần ghi nguồn.
- `game-icons.net` (`CC BY`): **phải ghi nguồn**. `npm run render` tự gom các dòng ghi nguồn từ `kichban.json` ra `*-credits.txt`.
- Remotion miễn phí cho cá nhân/nhóm nhỏ (<= 3 người); công ty trên 3 người cần mua license thương mại theo quy định của Remotion.
