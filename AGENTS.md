# AGENTS.md: Hướng dẫn cho mọi AI agent làm việc trong repo này

Repo này là **xưởng làm video hoạt hình 2D bằng code** (Remotion 4 + React + SVG), kèm một dây chuyền riêng cho video AI tạo bằng Muse (skill `video-ai`, thư mục `du-an-ai/`, lệnh `scripts/ai/`), cho kênh YouTube tiếng Việt, thuộc nhiều thể loại: lịch sử, cổ tích, kinh dị, viễn tưởng, kiếm hiệp, giải thích/top 10, hài, trinh thám, thiếu nhi. Video hoạt hình không dùng ảnh hay video AI tạo sẵn: mọi hình ảnh đều vẽ bằng code, cộng thêm thư viện mở đã duyệt giấy phép.

Chủ kênh viết bằng tiếng Việt. Trả lời họ bằng tiếng Việt, nhưng tên biến, hàm và component để tiếng Anh hoặc không dấu.

## Đọc trước khi làm (bắt buộc)

Bộ skill nằm trong `.claude/skills/<tên>/SKILL.md` (bản gốc). Claude Code tự nạp các file này. Antigravity/Gemini đọc bản sao trong `.agents/skills/` (tạo bằng `node scripts/sync-agent-skills.mjs`). Agent khác hãy mở và đọc trực tiếp.

**Bạn là Gemini/Antigravity được giao phiếu?** Đọc `handoff/README.md` rồi skill `run-task`. Chỉ làm đúng phạm vi phiếu.

| Khi cần… | Đọc skill |
|---|---|
| **Nhận yêu cầu làm video → chọn MÔ TÍP, tự quyết (đọc ĐẦU TIÊN)** | `.claude/skills/mo-tip/SKILL.md` |
| Người dùng đưa **ý tưởng** → nghiên cứu, kế hoạch, dựng | `.claude/skills/y-tuong-thanh-video/SKILL.md` |
| **Video AI**: agent viết kịch bản và prompt; Muse chỉ tạo ảnh/clip. Clip nối phải xem ảnh cuối clip trước rồi viết prompt theo B3. Dây chuyền riêng với hoạt hình vẽ bằng code | `.claude/skills/video-ai/SKILL.md` |
| **Cảnh diễn**: cho THẤY chuyện xảy ra (trận đánh, phép thuật, ma hiện…), thư viện cảnh mẫu — chống video "hao hao giống nhau" | `.claude/skills/canh-dien/SKILL.md` |
| **Đạo diễn hình ảnh**: chia khung, cỡ cảnh, khi nào đổi phông/chuyển cảnh, dựng khoảnh khắc đắt giá | `.claude/skills/dao-dien-hinh-anh/SKILL.md` |
| Kit thiếu đồ / rút bài học từ demo & góp ý người dùng (`KINH-NGHIEM.md`, `kit-backlog.md`) | `.claude/skills/bo-sung-kit/SKILL.md` |
| Tiêu đề, mô tả, thẻ, **thumbnail** YouTube | `.claude/skills/dang-youtube/SKILL.md` |
| Làm một video mới từ đầu đến khi xuất file (**luôn đọc đầu tiên**) | `.claude/skills/lam-video/SKILL.md` |
| **Người dùng chỉ đưa đề bài, muốn video hoàn chỉnh không ai duyệt giữa chừng (/teamwork của Antigravity), MỌI thể loại** | `.claude/skills/day-chuyen/SKILL.md` |
| **Video dài / giao Gemini: chia 7 vai** (biên kịch, đạo diễn, kit, giọng, dựng, âm thanh, render), mỗi vai một phiên + cổng máy | `.claude/skills/doi-ngu/SKILL.md` |
| Chọn bảng màu, font, nhân vật, hiệu ứng theo chủ đề | `.claude/skills/the-loai/SKILL.md` |
| Nhân vật bán thân / toàn thân, trang phục, tư thế, nói chuyện | `.claude/skills/nhan-vat/SKILL.md` |
| Phông nền: trời, núi, rừng, nhà, phòng, vũ trụ, sông nước | `.claude/skills/boi-canh/SKILL.md` |
| Máy quay, rung, lửa, mưa, sét, hạt, nổ, chỉnh màu, chuyển cảnh | `.claude/skills/hieu-ung/SKILL.md` |
| Bong bóng thoại, phụ đề, karaoke, tiêu đề, nhãn, file .srt | `.claude/skills/thoai-chu/SKILL.md` |
| Bản đồ lịch sử, đường hành quân | `.claude/skills/ban-do/SKILL.md` |
| **Âm thanh**: kiếm chém, trống trận, hô xung trận, sông nước, lửa, nhạc nền | `.claude/skills/am-thanh/SKILL.md` |
| Thêm icon, avatar, font, nhạc, hoặc kiểm tra **giấy phép** | `.claude/skills/tai-nguyen-giay-phep/SKILL.md` |
| Ghép giọng đọc (TTS chạy trên máy), đồng bộ phụ đề và khẩu hình | `.claude/skills/giong-doc/SKILL.md` |
| Mở rộng: sprite pixel, 3D, rig mới | `.claude/skills/mo-rong/SKILL.md` |
| Claude giao việc cho Gemini (Antigravity) và duyệt | `.claude/skills/giao-viec-gemini/SKILL.md` |
| Gemini nhận và làm phiếu giao việc | `.claude/skills/run-task/SKILL.md` |
| **Lưu file ở đâu** (out/<slug>/, nháp), **dọn** ảnh/video thừa cho nhẹ máy | `.claude/skills/don-dep/SKILL.md` |

## 5 quy tắc không được phá

1. **Mọi thứ phải xác định theo frame.** Không dùng `Math.random()`, `Date.now()`, hay state hoặc animation CSS chạy theo thời gian thật. Chỉ được dùng `useCurrentFrame()`, `random("seed")` của Remotion và `ip()`/`spring()`. Remotion render nhiều tab song song và không theo thứ tự, nên vi phạm điều này làm video giật.
2. **Tự kiểm tra bằng mắt** (ảnh nháp lưu ở `out/<slug>/nhap/`, không để lẻ ở `out/`). Sau mỗi thay đổi hình ảnh, xuất ảnh tĩnh bằng `npx remotion still <CompositionId> out/<slug>/nhap/x.png --frame=N` rồi **mở ảnh ra xem**. Không xem được ảnh thì không được coi là xong.
3. **Chỉ dùng tài nguyên đã duyệt giấy phép** (xem skill `tai-nguyen-giay-phep`). Tài nguyên nào cần ghi nguồn thì phải thêm vào `credits` trong `kichban.json`.
4. **Font phải có dấu tiếng Việt.** Kiểm tra bằng `node scripts/check-font.mjs TenFont` trước khi dùng.
5. **Không sửa bộ kit làm hỏng video cũ.** Sau khi sửa `src/kit/**`, chạy `npm run tsc` và xuất ảnh tĩnh của `Video-bach-dang` (frame 680, 1440) cùng các catalog để chắc không vỡ gì.

## Lệnh

```bash
npm run studio                                   # xem trước trên trình duyệt
npm run tsc                                      # kiểm tra kiểu
npm run new -- <slug> <the-loai> "<Tiêu đề>"     # tạo video mới từ mẫu
npx remotion still Video-<slug> out/<slug>/nhap/a.png --frame=120   # xuất 1 khung hình để kiểm tra
npm run render -- <slug>                         # xuất mp4 + .srt + thumbnail + youtube.txt vào out/<slug>/
npm run kiem-nguon -- <slug>                     # kiểm nguồn trong KE-HOACH.md: link sống, câu trích có thật (chạy TRƯỚC khi tạo giọng)
npm run soat-hinh -- <slug>                      # tự soát hình: 16 khung + ảnh từng khoảnh khắc đắt giá
npm run kiem-phan-canh -- <slug> [--code]        # cổng vai đạo diễn: kiểm phan-canh.json (skill doi-ngu); --tu-dong --chuong=<phase> cho dây chuyền
npm run kiem-video -- <slug> [--buoc=<bước>]     # CỔNG TỔNG dây chuyền tự động: 6 bước, kịch bản → render + soát cuối (skill day-chuyen)
npm run kiem-chu -- <slug> [--chuong=<phase>]     # máy kiểm chữ: chữ đè lên hình rối, chữ sát mép (ảnh tô đỏ)
npm run kiem-kit                                 # tsc + so khung mốc của MỌI video cũ (quy tắc 5 bằng máy); --tao-moc chỉ Claude/người dùng
npm run xem-kit -- <slug>                        # ảnh xem thử từng món kitThieu của video (trang phục, địa điểm, hiện vật mới)
npm run xem-kit -- --dia-diem [--gio=dem]        # mọi địa điểm có sẵn trong một ảnh ghép
node scripts/maps/lay-dia-hinh.mjs               # tải lại dữ liệu địa hình bản đồ (sông, hồ, bóng núi) — Claude chạy
npm run anh-khung -- <slug>                      # mỗi khung trong phan-canh.json một ảnh + ảnh ghép
npm run don-dep                                  # báo dung lượng; --xoa để xoá nháp (skill don-dep)
node scripts/icons.mjs search <tu-khoa>          # tìm icon (bộ đã duyệt giấy phép)
node scripts/icons.mjs add <bo:ten> ...          # chép icon vào dự án
node scripts/check-font.mjs <TenFont>            # font có tiếng Việt không?
node scripts/voice/gen-voice.mjs <slug> [--voice "Thiện Minh"]   # tạo giọng thuyết minh + căn phụ đề
node scripts/voice/gen-voice.mjs <slug> --samples "A,B,C"      # đọc thử nhiều giọng
node scripts/sync-agent-skills.mjs               # chép skill sang .agents/skills cho Antigravity
npm run motif -- "<yêu cầu>"                     # chọn mô típ + dàn ý thời lượng
npm run music:list -- <mood>                     # kho nhạc nền
npm run mix -- <slug>                            # đo giọng nổi hơn nền bao nhiêu dB
npm run render -- <slug>                         # mp4 + srt + thumbnail + thông tin đăng YouTube
node scripts/sfx/list.mjs [tag]                  # tra thư viện âm thanh
node scripts/sfx/synth.mjs [id]                  # tạo lại tiếng tổng hợp bằng code
node scripts/sfx/import.mjs <thư-mục>            # nhập bản ghi âm thật (tự kiểm giấy phép)
```

Các trang tra cứu bằng hình (xuất ảnh tĩnh từng frame để xem):
- `Catalog-Bust`: 31 nhân vật bán thân, frame 0–1.
- `Catalog-Puppet`: tư thế, tủ đồ toàn thân và người que, frame 0–3.
- `Showcase-TheLoai`: 9 cảnh mẫu theo thể loại, frame 0–8.
- `Demo-PuppetMotion`: đi và chạy, render thành video.
- `Catalog-Shots`: 7 trang MẪU KHUNG (Portrait, Crowd, Artifact, Establishing, MapShot, Cards), xem frame 150·i + 100.
- `Xem-Khung`: xem thử một mẫu khung với props bất kỳ: `npx remotion still Xem-Khung out/<slug>/nhap/x.png --frame=150 --props=<file.json>` (`{ "mau", "props" }`).

## Cấu trúc

```
src/kit/            BỘ CÔNG CỤ dùng chung (đừng viết lại; mở rộng ở đây)
  core/             anim.ts (ip, camera, rung), palettes.ts, fonts.ts, timeline.ts, VideoShell.tsx
  characters/       headgear.tsx; bust/ (Bust + costumes.ts = tủ đồ); puppet/ (Puppet + poses.ts)
  scenery/          landscape, buildings, interior, water, paper
  effects/          effects.tsx (lửa, mưa, hạt…), grade.tsx (chỉnh màu, nhiễu, phim cũ, glitch)
  dialogue/         dialogue.tsx (bong bóng, phụ đề, nhãn, tiêu đề, con dấu)
  maps/             geo.tsx
  audio/            sfx.tsx (Sfx, SfxLoop, SfxSeries, Music) + sfx-library.json (thư viện âm thanh)
  props/            props.tsx (cọc, cờ, Icon, Avatar), ships.tsx, icons.generated.json
  shots/            MẪU KHUNG dựng sẵn + PlanTrack (dựng cảnh từ phan-canh.json), mau.json = danh mục
  genres.ts         công thức 9 thể loại
src/videos/<slug>/  mỗi video: kichban.json + timeline.ts + index.tsx + scenes/
src/videos/index.ts sổ đăng ký video
src/gallery/        catalog và showcase
scripts/            new-video, render, make-srt, icons, check-font, sfx/ (synth, import, list), kiem-*.mjs (cổng), lib/san.mjs (MỨC SÀN chung + theo thể loại)
kiem-tra/moc-kit/   ảnh mốc của mọi video cũ cho kiem-kit (đừng sửa tay)
public/sfx/         gen/ (tiếng tổng hợp) + rec/ (bản ghi thật)
```
