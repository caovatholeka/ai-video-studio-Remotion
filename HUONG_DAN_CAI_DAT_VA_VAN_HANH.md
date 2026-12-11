# Hướng Dẫn Cài Đặt & Vận Hành Video Studio (Remotion 2D Animation)

Tài liệu này hướng dẫn chi tiết cách cài đặt môi trường, xem thử video mẫu **Trận Bạch Đằng 938**, tự tạo video hoạt hình 2D bằng code (React + SVG + Remotion) và vận hành tự động cùng AI Agent.

---

## Phần 1. Yêu Cầu Hệ Thống

| Thành phần | Yêu cầu | Ghi chú |
| :--- | :--- | :--- |
| **Node.js** | v20.x hoặc v22.x LTS | Kiểm tra bằng `node -v` và `npm -v` |
| **FFmpeg & FFprobe** | Có trong biến môi trường `PATH` | Dùng khi ghép âm thanh, chuẩn hóa `-14 LUFS`, đóng gói MP4 và kiểm tra video |
| **Git** | Khuyên dùng | Dùng khi clone repo |
| **Python + TTS (Tùy chọn)** | VieNeu-TTS hoặc Kokoro-TTS | Chỉ cần khi chạy `npm run voice` tạo giọng đọc mới |

---

## Phần 2. Cài Đặt & Chạy Thử Ngay Video Bạch Đằng

### Bước 1: Clone & Cài Dependencies
```bash
git clone https://github.com/caovatholeka/ai-video-studio-Remotion.git
cd ai-video-studio-Remotion
npm install
```

### Bước 2: Kiểm tra TypeScript & Mở Remotion Studio
```bash
npm run tsc
npm run studio
```
Sau khi trình duyệt mở Remotion Studio (mặc định `http://localhost:3000`):
- Chọn **`Video-bach-dang`** để kéo timeline xem trực tiếp từng khung hình của dự án Trận Bạch Đằng 938 (toàn bộ audio thoại + hiệu ứng âm thanh đã đi kèm trong `public/voice/bach-dang/` và `public/sfx/`).
- Chọn **`Catalog-Bust`** và **`Catalog-Puppet`** để xem toàn bộ 31 nhân vật bán thân, 20 loại mũ, 17 tư thế nhân vật toàn thân và chế độ người que.
- Chọn **`Showcase-TheLoai`** để xem 9 cảnh mẫu theo thể loại.
- Chọn **`Catalog-Shots`** để xem 7 trang mẫu khung dựng sẵn.

Nếu muốn xem nhanh file MP4 đã render sẵn mà không cần mở Studio, mở file:
`demo/bach-dang/bach-dang-demo-1080p.mp4` (`1920x1080`, `30fps`, `27,29 MB`).

---

## Phần 3. Cấu Hình Giọng Đọc (TTS) & Kho Nhạc Nền

### 1. Kết nối TTS (`voice.config.json`)
Mặc định `voice.config.json` trỏ đường dẫn tương đối lên thư mục cha `../tts/`:
```json
{
  "engine": "vieneu",
  "python": "../tts/VieNeu-TTS/.venv/Scripts/python.exe",
  "voice": "Thiện Minh",
  "gapSec": 0.3,
  "holdSec": 0.25,
  "lufs": -18
}
```
- Nếu bạn đặt môi trường **VieNeu-TTS** (hoặc **Kokoro-TTS**) ở vị trí khác trên máy, chỉ cần sửa lại đường dẫn `"python"` và `"ttsRoot"` trong `voice.config.json`.
- Khi tạo giọng cho video mới:
  ```bash
  node scripts/voice/gen-voice.mjs <slug> --voice "Thiện Minh"
  ```

### 2. Nạp kho nhạc nền (`public/music/`)
- Repo không đính kèm các file nhạc nền dung lượng lớn để giữ repository gọn nhẹ.
- Bạn chép các file nhạc nền `.mp3` vào `public/music/` (đặt tên có phân loại tâm trạng để `npm run music:list -- <mood>` tra cứu, hoặc dùng lệnh `npm run music:import -- <thu-muc>`).

---

## Phần 4. Quy Trình Tạo Một Video 2D Mới Từ A–Z

1. **Khởi tạo dự án video mới theo thể loại:**
   ```bash
   # Thể loại hỗ trợ: lich-su, co-tich, kinh-di, vien-tuong, kiem-hiep, giai-thich, hai, trinh-tham, thieu-nhi
   npm run new -- ten-video lich-su "Tiêu đề video"
   ```
   Thư mục mới sẽ được tạo tại `src/videos/<ten-video>/` (`kichban.json`, `timeline.ts`, `index.tsx`, `scenes/`) và tự đăng ký vào `src/videos/index.ts`.

2. **Kiểm tra nguồn dữ liệu (với phim lịch sử/tài liệu):**
   ```bash
   npm run kiem-nguon -- ten-video
   ```

3. **Tạo giọng thuyết minh & đồng bộ phụ đề theo từng từ:**
   ```bash
   node scripts/voice/gen-voice.mjs ten-video --voice "Thiện Minh"
   ```

4. **Kiểm tra chất lượng hình ảnh từng khung trước khi render dài:**
   ```bash
   # Xuất 1 khung hình cụ thể để soi:
   npx remotion still Video-ten-video out/ten-video/nhap/check.png --frame=120

   # Chạy bộ kiểm định tự động hình ảnh, chữ đè, và tương thích bộ kit:
   npm run soat-hinh -- ten-video
   npm run kiem-chu -- ten-video
   npm run kiem-kit
   ```

5. **Kiểm tra cân bằng âm lượng & Xuất video hoàn chỉnh:**
   ```bash
   npm run mix -- ten-video
   npm run render -- ten-video
   ```
   Thành phẩm được xuất tại `out/<ten-video>/` gồm: `<ten-video>.mp4` (chuẩn `-14 LUFS`), `<ten-video>.srt`, `<ten-video>-thumbnail.jpg`, `<ten-video>-youtube.txt` và `<ten-video>-credits.txt`.

---

## Phần 5. Vận Hành Tự Động Với AI Agent

Hệ thống skill của Remotion Studio được đặt trong `.claude/skills/` và đồng bộ sang `.agents/skills/`:
- **Claude Code:** Tự động đọc toàn bộ skill trong `.claude/skills/`.
- **Antigravity / Gemini CLI / Codex / Cursor:** Mở và làm theo `AGENTS.md` (chỉ đường tới từng skill theo đúng giai đoạn: `mo-tip` $\to$ `y-tuong-thanh-video` $\to$ `dao-dien-hinh-anh` $\to$ `lam-video` $\to$ `day-chuyen` $\to$ `dang-youtube`).
- Nếu bạn vừa cập nhật thêm skill mới trong `.claude/skills/`, chạy lệnh sau để đồng bộ sang `.agents/skills/`:
  ```bash
  node scripts/sync-agent-skills.mjs
  ```

### Lưu ý 5 quy tắc cốt lõi khi phát triển bằng code
1. **Deterministic theo frame:** Tuyệt đối dùng `useCurrentFrame()`, `random("seed")`, `ip()`/`spring()` — cấm `Math.random()`, `Date.now()` hay CSS animation.
2. **Mở ảnh kiểm tra trực tiếp:** Mọi chỉnh sửa hình ảnh phải xuất `remotion still` và kiểm tra trực quan.
3. **Font có dấu tiếng Việt:** Kiểm tra trước bằng `node scripts/check-font.mjs <TenFont>`.
4. **Bản quyền rõ ràng:** Chỉ dùng thư viện icon đã duyệt và khai báo nguồn CC BY vào `credits`.
5. **Không phá video cũ:** Luôn chạy `npm run tsc` và `npm run kiem-kit` sau khi sửa `src/kit/**`.
