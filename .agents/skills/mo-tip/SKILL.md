---
name: mo-tip
description: Hướng dẫn chung làm video theo MÔ TÍP (khuôn kể chuyện theo chủ đề). Agent tự chọn mô típ từ yêu cầu (sử thi, tiểu sử, cổ tích, kinh dị, giải thích, top list, kiếm hiệp, viễn tưởng, trinh thám, thiếu nhi), rồi tự quyết cấu trúc, thời lượng, giọng, lời chào và kết, nhạc theo giai đoạn, tiêu đề và thumbnail mà KHÔNG hỏi lại. Dùng mỗi khi người dùng đưa yêu cầu làm video.
---

# Làm video theo mô típ

Dữ liệu mô típ: `src/kit/motifs.ts`. Tra nhanh:
```bash
npm run motif -- --list
npm run motif -- "<yêu cầu của người dùng>" --minutes 4      # gợi ý mô típ + dàn ý giây/âm tiết/nhạc từng giai đoạn
```

## 1. Chọn mô típ (agent TỰ chọn, không hỏi)
| Yêu cầu nói về… | Mô típ |
|---|---|
| Một trận đánh, cuộc khởi nghĩa, sự kiện lịch sử | `su-thi` |
| Một thời kỳ dài, nhiều giai đoạn, khảo cổ, nguồn gốc dân tộc, **series nhiều tập** | `lich-su-tu-lieu` |
| Cuộc đời một người (vua, danh nhân, anh hùng) | `tieu-su` |
| Sự tích, cổ tích, truyền thuyết, ngụ ngôn | `co-tich` |
| Ma, tâm linh, rùng rợn | `kinh-di` |
| Vì sao, là gì, hoạt động thế nào | `giai-thich` |
| Top N, sự thật thú vị, kỷ lục | `top-list` |
| Giang hồ, võ công, môn phái | `kiem-hiep` |
| Vũ trụ, tương lai, robot | `vien-tuong` |
| Vụ án, mất tích, giải mã bí ẩn | `trinh-tham` |
| Video cho bé, con vật, học chữ | `thieu-nhi` |

Lai ghép được, ví dụ truyện ma thời phong kiến dùng cấu trúc `kinh-di` với trang phục của `su-thi`. Ghi mô típ đã chọn vào `kichban.json` → `"motif"` và nêu lý do 1 dòng trong `KE-HOACH.md`.

## 2. Quyết định MẶC ĐỊNH (người dùng đã duyệt 30/10/2026, không hỏi lại)
- **Độ dài:** bản **đầy đủ** theo `minutes` của mô típ, kể đủ bối cảnh và nguyên nhân (không cắt cụt).
- **Mở đầu:** cảnh **chào và giới thiệu chủ đề** (`kit/scenes/IntroChao`), lời theo `intro` của mô típ.
- **Kết:** cảnh **cảm ơn và đăng ký** (`kit/scenes/LoiKet`), lời theo `outro`.
- **Phụ đề:** in sẵn trong video, có karaoke (tự có sau `check_voice.py`), kèm file `.srt`.
- **Giọng:** theo mô típ. Kênh lịch sử dùng **Thiện Minh**. Đổi bằng `--voice`.
- **Nhạc nền:** tự chọn từ kho theo giai đoạn (mục 4).
- **Tiêu đề, mô tả, thẻ, thumbnail:** tự làm (skill `dang-youtube`).
- **Tên kênh:** lấy từ `channel.config.json`. Để trống thì lời chào không nhắc tên. Đây là **câu hỏi duy nhất** được hỏi, và chỉ hỏi 1 lần nếu chưa có tên.

Chỉ hỏi người dùng khi yêu cầu **thật sự mơ hồ** (ví dụ "làm video về Trần Hưng Đạo" nhưng không rõ muốn tiểu sử hay một trận đánh). Khi hỏi, đưa sẵn 2–3 phương án và nêu phương án mình sẽ chọn nếu họ không trả lời.

## 3. Cấu trúc theo giai đoạn
Mỗi mô típ có `phases` gồm id, nhãn, tỉ lệ thời lượng, nhạc và gợi ý hình. Khi viết `kichban.json`:
- Mỗi **cảnh** thuộc một giai đoạn: ghi `"phase": "<id>"` và `"title": "<tên chương>"`. Tên chương hiện trong mô tả YouTube, nên viết hấp dẫn và ngắn.
- **Ngân sách lời đọc:** giây × 4,3 âm tiết × 0,8 (chừa 20% cho hình "thở" và âm thanh lớn). `npm run motif` in sẵn số này.
- **Câu móc ở 15 giây đầu:** sau lời chào phải có 1 câu gây tò mò (kết cục bất ngờ, con số, câu hỏi).
- Cảnh dùng chung có sẵn:
  - `IntroChao` (chào)
  - `LoiKet` (kết)
  - `PortraitStage` (bối cảnh, quan hệ nhân vật: ai giết ai, ai cầu cứu ai; dấu năm; vật bay giữa các nhân vật)
  - `TitleCard`, `CaptionBox` (`kit/dialogue`)
  - Bản đồ (`ban-do`)
  - Nhân vật `Bust` / `Puppet`
- **Mọi mốc hình đi theo lời:** `cueAt(sceneId, i, offsetGiây)` và `talkWindows(sceneId)` (từ `timeline.ts` của video). Không viết số frame cứng cho sự kiện gắn với lời.

## 4. Âm thanh theo giai đoạn (chi tiết: skill `am-thanh`)
- **Nhạc:** mỗi cảnh `"music": "<id trong kho>"` theo `music` (mood) của giai đoạn. `npm run music:list -- <mood>` để chọn bài. Cảnh liền nhau cùng bài thì nhạc chạy liền; đổi giai đoạn thì đổi bài (tự crossfade). `null` = im lặng (dùng cho khoảnh khắc giật mình hoặc lặng).
- **Không đổi nhạc quá dày:** tối thiểu khoảng 20 giây một bài. Hai giai đoạn ngắn liền nhau có thể dùng chung bài.
- **Tiếng lớn (trống, hô, nổ, đóng dấu, la hét) đặt vào KHOẢNG NGHỈ giữa các câu**, không đè lên lời.
- Kiểm tra bằng máy: `npm run mix -- <slug>`, mục tiêu **giọng cao hơn nền ≥ 10 dB** ở mọi câu.

## 4b. Chủ đề nhạy cảm (tội ác có thật, giết người, chiến tranh, ma quỷ, tai nạn, tự tử)
Kênh bật kiếm tiền, nên nội dung phải **thân thiện với nhà quảng cáo** và tôn trọng người thật. Áp dụng cho mọi mô típ (trinh-tham, kinh-di, su-thi, tieu-su…):
- **Gợi, không tả.** Lời kể nói sự việc ("nạn nhân được tìm thấy đã tử vong"), **không** mô tả vết thương, máu, cách giết, xác chết. Hình dùng cách gián tiếp: bóng đổ, cắt cảnh đúng lúc, tấm vải phủ, đèn cảnh sát, còi, khung tối, chỗ trống khoanh đỏ trên bản đồ. **Không vẽ máu, vũ khí đâm vào người, xác nằm.**
- **Nạn nhân là người thật:** gọi đúng tên, kể họ là ai (tuổi, hoàn cảnh) với sự tôn trọng. Không đùa, không giật tít trên nỗi đau của họ.
- **Không tôn vinh hung thủ.** Không biến hung thủ thành "huyền thoại", không chỉ dẫn cách gây án.
- **Phân biệt sự thật và giả thuyết:** dữ kiện có 2 nguồn; nghi phạm, giả thuyết thì nói rõ "giả thuyết", "chưa được chứng minh". Không khẳng định một người có tội khi lịch sử chưa kết luận.
- **Tiêu đề, thumbnail:** được gây tò mò (bí ẩn, dấu hỏi, bóng người, khung noir), **không** có máu, dao kề người, mặt nạn nhân, chữ "ghê rợn", "kinh hoàng" kèm hình ghê.
- Khi đăng: **không** chọn "dành cho trẻ em". Ghi vào báo cáo nếu chủ đề có thể bị giới hạn quảng cáo và vì sao.

## 5. Quy trình đầy đủ (từ yêu cầu đến file đăng YouTube)
1. `npm run motif -- "<yêu cầu>"`: chọn mô típ, lấy dàn ý.
2. Nghiên cứu **bằng công cụ tìm web** (`search_web` trong Antigravity, `WebSearch`/`WebFetch` trong Claude Code — không dựa vào trí nhớ), mỗi dữ kiện cần 2 nguồn có link + câu trích; chạy `npm run kiem-nguon -- <slug>` cho tới khi sạch → viết `KE-HOACH.md`, gồm **bảng phân cảnh theo khung** và dấu hiệu nhận diện nhân vật (skill `dao-dien-hinh-anh`) (skill `y-tuong-thanh-video`, mẫu: `src/videos/bach-dang/KE-HOACH.md`).
3. `npm run new -- <slug> <genre> "<Tiêu đề>"` → viết `kichban.json` theo giai đoạn, gồm `motif`, `phase`, `title`, `cues`, `sfx`, `music`, `sources`, `credits`, và `khoanhKhac` trên câu tả mỗi khoảnh khắc đắt giá.
4. **Giọng trước:** `node scripts/voice/gen-voice.mjs <slug> --voice "<giọng mô típ>"`, sau đó `check_voice.py` (skill `giong-doc`).
5. **Dựng hình** theo `cueAt` và **tư duy đạo diễn** (skill `dao-dien-hinh-anh`): khoảnh khắc đắt giá phải dựng thành hành động. Nhân vật toàn thân dùng **`<Actor script>`** (skill `nhan-vat` mục 8) để luôn có việc làm theo lời. Kit thiếu thứ cần → skill `bo-sung-kit`. Xuất ảnh tĩnh và mở ra xem.
6. **Âm thanh:** `sfx` và `music` từng cảnh, rồi `npm run mix -- <slug>` và sửa đến khi đạt.
7. **Đăng YouTube:** `youtube.json` + `thumbnail.tsx` (skill `dang-youtube`).
8. `npm run render -- <slug>` → `out/<slug>/<slug>.mp4`, `.srt`, `-thumbnail.jpg`, `-youtube.txt`. **Đây phải là lệnh CUỐI CÙNG**: sửa bất cứ gì sau đó thì render lại (KN-006). Rồi tự soát: `npm run soat-hinh -- <slug>` (`dao-dien-hinh-anh` mục 8).
9. Ghi bài học vào `KINH-NGHIEM.md` (skill `bo-sung-kit`).
10. Báo người dùng: đường dẫn file, các điểm cần nghe hoặc nhìn kỹ, các quyết định đã tự chọn (mô típ, giọng, nhạc). **Agent không phải Claude** (Gemini…) ghi thêm báo cáo vào `handoff/reports/<slug>.md`: quyết định đã chọn, kết quả `check_voice` và `npm run mix`, ảnh `soat-hinh` đã xem, **≥ 3 điểm yếu còn lại**, thành phần đã thêm vào kit, chỗ kit còn thiếu, để Claude duyệt.

## Thêm mô típ mới
Thêm 1 mục vào `MOTIFS` (`src/kit/motifs.ts`): `match`, `phases` (tổng `share` ≈ 1), `music` mood có trong kho, `intro`/`outro`, `titleFormulas`, `thumbnail`. Chạy `npm run motif -- --list` để kiểm tra, rồi cập nhật bảng ở mục 1.
