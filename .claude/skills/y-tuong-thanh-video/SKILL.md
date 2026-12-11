---
name: y-tuong-thanh-video
description: Quy trình biến MỘT Ý TƯỞNG của người dùng thành video hoàn chỉnh: nghiên cứu, lập kế hoạch (nội dung, phân cảnh, thời lượng), hỏi người dùng các câu cần chốt, rồi dựng theo kế hoạch, tự tạo giọng thuyết minh từng câu và căn phụ đề. Dùng khi người dùng đưa ý tưởng hoặc chủ đề kiểu "làm video về …", "kể chuyện …", "top 5 …".
---

# Từ ý tưởng đến video

Người dùng chỉ đưa ý tưởng. Agent làm 5 giai đoạn **liền một mạch**, tự quyết theo mô típ (skill `mo-tip`), không dừng lại hỏi.

```
1. Nghiên cứu → 2. Kế hoạch (KE-HOACH.md) → 3. Tự quyết theo mô típ → 4. Dựng (giọng TRƯỚC, hình SAU) → 5. Kiểm tra & xuất
```
Mẫu hoàn chỉnh: `src/videos/bach-dang/KE-HOACH.md`.

## 1. Nghiên cứu (10–15 phút)
- Lịch sử: Wikipedia tiếng Việt và tiếng Anh, Đại Việt sử ký toàn thư (qua trích dẫn), sách giáo khoa. **Mỗi dữ kiện cần ít nhất 2 nguồn.** Điểm còn tranh luận thì ghi rõ "theo …".
- Khoa học hoặc kiến thức: nguồn chính thống (tổ chức, bài báo khoa học, báo lớn). Ghi năm của số liệu.
- Truyện cổ tích hoặc dân gian: ghi dị bản nào đang kể.
- Ghi link nguồn vào mục "Nguồn" trong kế hoạch. **Không bịa** số liệu, câu nói hay tên người.
- **BẮT BUỘC tra web, không dựa vào trí nhớ.** Gemini/Antigravity: gọi công cụ `search_web` cho TỪNG dữ kiện chính (năm, tên, số liệu, câu nói), rồi mở trang kết quả để đọc. Claude Code: `WebSearch` + `WebFetch`. Ưu tiên Wikipedia (Việt + Anh), trang bảo tàng, lưu trữ, báo lớn, trang .gov/.edu. Báo cáo cuối phải liệt kê các truy vấn đã tìm.
- Xong bảng nguồn thì chạy `npm run kiem-nguon -- <slug>` (kiểm link còn sống, câu trích có trên trang, không có số trang bịa) **trước khi tạo giọng**.
- **Nguồn phải là thứ đã thật sự mở ra đọc** (KN-020): ghi URL + một câu trích ngắn từ trang đó. **Không ghi số trang sách** khi không có sách trong tay. Agent không có công cụ tìm web thì ghi rõ cột "Kiểm chứng: **từ trí nhớ, chưa mở nguồn**" để Claude hoặc người dùng kiểm lại trước khi tạo giọng. Không trình bày trí nhớ như trích dẫn.
- **Nghiên cứu cả HÌNH**, không chỉ chữ: trang phục, kiến trúc, đồ vật, vũ khí, cờ của đúng thời và nơi đó. Ghi 3 đặc điểm nhìn thấy được cho mỗi thứ (ví dụ cảnh sát London 1888: mũ cối cao, áo khoác xanh đậm cài cúc bạc, đèn bão cầm tay) để dựng kit cho đúng. Chỉ đọc mô tả, không chép ảnh.

## 2. Kế hoạch: tạo `src/videos/<slug>/KE-HOACH.md` theo khung dưới
1. **Một câu tóm tắt** và **góc kể**: vì sao người xem phải xem đến hết.
2. **Thể loại** (skill `the-loai`), đối tượng người xem, thời lượng mục tiêu.
3. **Cấu trúc:** móc câu 0–5s, bối cảnh, diễn biến, cao trào, kết và ý nghĩa, kêu gọi đăng ký (nếu có).
4. **Bảng phân cảnh**, mỗi dòng một cảnh:

| # | id cảnh | ~giây | Lời thuyết minh (chính xác từng chữ) | Hình ảnh: nhân vật, bối cảnh, hành động, máy quay | Thoại bong bóng | Âm thanh |
|---|---|---|---|---|---|---|

5. **Ước lượng thời lượng:** giọng VieNeu đọc khoảng **4,3 âm tiết/giây** (đo trên 12 câu thật). Thời gian một câu ≈ số âm tiết / 4,3. Mỗi cảnh = tổng các câu + 0,3s nghỉ giữa các câu + 1–2s cho hình "thở". Số phải viết bằng chữ khi đếm (938 = 6 âm tiết).
6. **Tài nguyên còn thiếu** trong kit (trang phục, đạo cụ, bối cảnh, âm thanh) và cách bổ sung.
7. **Rủi ro:** sử liệu tranh luận, nội dung nhạy cảm, bản quyền.
8. **Câu hỏi cho người dùng** (giai đoạn 3).

Nhịp đọc gợi ý: lịch sử, kể chuyện 4,0–4,4 âm tiết/giây; giải thích, top 10 4,5–5; thiếu nhi 3,6–4. Chỉnh bằng `--speed`.

## 3. KHÔNG hỏi lại: tự quyết theo mô típ (người dùng đã duyệt 30/10/2026)
Đọc skill `mo-tip`. Chạy `npm run motif -- "<yêu cầu>"` để chọn mô típ, rồi **tự quyết** mọi thứ sau, không hỏi:
- **Độ dài:** bản đầy đủ theo mô típ, kể đủ bối cảnh và nguyên nhân.
- **Mở đầu:** cảnh chào và giới thiệu chủ đề (`IntroChao`). **Kết:** cảm ơn và đăng ký (`LoiKet`).
- **Giọng:** theo mô típ (kênh lịch sử dùng "Thiện Minh").
- **Phụ đề:** in sẵn + karaoke + file `.srt`.
- **Nhạc nền:** theo giai đoạn, tự chọn từ kho (`npm run music:list`). Kho có 88 bài (CC0 + CC BY), chọn theo mood của giai đoạn; bài CC BY thì thêm dòng ghi công vào credits.
- **Tiêu đề, mô tả, thẻ, thumbnail:** tự làm (skill `dang-youtube`).
- **Bạo lực và cái chết:** nói bằng lời, không vẽ cảnh máu me.

Chỉ hỏi khi yêu cầu **thật sự mơ hồ** về NỘI DUNG (không rõ kể chuyện gì), kèm 2–3 phương án và phương án mặc định. Tên kênh chưa có trong `channel.config.json` thì hỏi **một lần**, trong lúc chờ vẫn làm tiếp (lời chào không nhắc tên).
Ghi các quyết định đã tự chọn vào cuối `KE-HOACH.md` (mục "Quyết định") để người dùng xem lại.

## 4. Dựng: GIỌNG TRƯỚC, HÌNH SAU
1. `npm run new -- <slug> <the-loai> "<Tiêu đề>"`, rồi chép bảng phân cảnh vào `kichban.json`: `cues` = lời thuyết minh (`from` = mốc dự kiến), `bubbles`, `sfx`, `durationInFrames` theo ước lượng.
2. **Tạo giọng:** `node scripts/voice/gen-voice.mjs <slug> --voice "<giọng đã chọn>"`. Lệnh này:
   - tạo từng câu (chỉ câu mới hoặc đã sửa; câu cũ dùng lại),
   - cắt khoảng lặng, cân âm lượng,
   - **căn lại `from`/`to`** theo độ dài thật, **kéo dài cảnh** nếu lời đọc tràn, rồi in bảng thời gian và cảnh báo.
3. **Kiểm tra phát âm:** chạy `check_voice.py` (xem skill `giong-doc`). Câu có CER > 0,08 thì sửa `say` (cách đọc) rồi chạy lại bước 2.
4. **Bây giờ mới dựng hình:** mọi sự kiện hình ảnh lấy mốc từ `sec(cue.from)` của câu tương ứng, để hình đi theo lời.
5. Âm thanh hiệu ứng (skill `am-thanh`): hiệu ứng tự nhỏ lại khi có lời đọc (ducking có sẵn trong VideoShell).

## 5. Kiểm tra và xuất
Theo skill `lam-video`: ảnh tĩnh, `npm run render -- <slug>` (tự chuẩn hoá âm lượng), đo LUFS, gửi người dùng xem kèm danh sách điểm cần họ nghe hoặc nhìn kỹ.

## Khi người dùng sửa
- Sửa lời: đổi `text` (hoặc `say`) trong `kichban.json`, chạy lại `gen-voice`; chỉ câu đổi được tạo lại.
- Đổi giọng: `--voice "<tên>"`, toàn bộ được tạo lại (khoảng 30 giây cho video 1 phút).
- Đọc nhanh hoặc chậm: `--speed 1.08` hoặc `0.95`.
