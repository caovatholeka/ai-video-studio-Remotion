# Mẫu prompt làm một video mới

## Cách A · Một lệnh, không ai duyệt giữa chừng (dây chuyền tự động, skill `day-chuyen`)
Mở Antigravity → cuộc trò chuyện mới → chọn Gemini → dán (thay chỗ `<…>`):
```
/teamwork Làm trọn một video theo dây chuyền tự động. Đọc .agents/skills/day-chuyen/SKILL.md TRƯỚC TIÊN, chia đội đúng bảng "Đội hình", làm đúng thứ tự M0 → M9 và không hỏi lại tôi. Mốc chỉ xong khi lệnh cổng của mốc đó in ✔; chỉ báo xong khi "npm run kiem-video -- <slug>" in "ĐẠT ĐỦ 6 BƯỚC".
Đề tài: <vd "Tập 3: An Dương Vương và thành Cổ Loa" / "Truyện ma ngôi nhà cuối hẻm" / "Top 7 sinh vật lạ dưới đáy biển">
Độ dài: <vd 12 phút>
Thể loại: <bỏ trống để đội tự chọn theo skill the-loai>
Series: <tên series, tập trước kết ở đâu> (bỏ nếu video lẻ)
Bắt buộc có / Tránh: <ý phải có; điều cần tránh> (bỏ nếu không có)
```
Nếu `/teamwork` hỏi duyệt bản yêu cầu nó soạn lại, kiểm nó có giữ câu "Đọc .agents/skills/day-chuyen/SKILL.md" và tiêu chí "ĐẠT ĐỦ 6 BƯỚC" không, rồi duyệt. Xong thì xem `out/<slug>/<slug>.mp4` và `out/<slug>/<slug>-bao-cao.md`. Đội gặp chỗ cổng có thể sai sẽ ghi `out/<slug>/nhap/van-de.md`: nhắn Claude đọc file đó để sửa cổng cho mọi video sau.

## Cách B · Từng bước, có duyệt (6 phiên, Claude duyệt 2 lần)
Cách đã thử (KN-025): **Gemini làm mọi vai, mỗi bước một cuộc trò chuyện MỚI trong Antigravity; Claude duyệt 2 lần** (kịch bản, bản cuối) và làm đồ kit còn thiếu.
Mỗi bước dưới đây: mở Antigravity → cuộc trò chuyện mới → chọn Gemini → dán khối prompt (thay chỗ `<…>`). Không dùng dấu `/` trước "Làm".

---

## Bước 0 · Bạn viết đề bài (dán vào Bước 1)
Càng rõ 5 dòng này, Gemini càng ít đoán:
```
Đề tài: <vd "Tập 3: An Dương Vương, thành Cổ Loa và nỏ thần">
Độ dài: <vd 12 phút>
Series: <tên series, tập mấy, tập trước kết ở đâu> (bỏ nếu video lẻ)
Bắt buộc có: <các ý/sự kiện/nhân vật phải nói; góc nhìn muốn nhấn>
Tránh / thận trọng: <vd tách truyền thuyết Mỵ Châu – Trọng Thuỷ khỏi khảo cổ thành Cổ Loa; không cảnh máu>
```
Không biết điền gì thì chỉ cần dòng "Đề tài" + "Độ dài"; skill `mo-tip` tự quyết phần còn lại.

## Chia video thế nào
| Độ dài | Số chương (mỗi chương 2–3 phút lời) | Phiên Gemini | Claude duyệt |
|---|---|---|---|
| ≤ 3 phút | 1 | 5 | 2 |
| 8–12 phút | 4–5 | 8–9 | 2 |
| 15 phút | 6 | 10 | 2 |
Lý do: một phiên đạo diễn làm tốt khoảng **2–3 phút lời** (đã thử 86 giây = 12 khung trong một phiên, kết quả được chọn đẹp nhất; 3 phút là ước lượng, sẽ chỉnh sau tập đầu). Dài hơn thì model bắt đầu làm ẩu ở cuối.

---

## Bước 1 · Biên kịch (1 phiên)
```
Vai biên kịch cho video mới. Đọc AGENTS.md và .agents/skills/doi-ngu/SKILL.md mục "Vai 1", cùng các skill mục đó liệt kê, rồi làm đúng.
<dán đề bài Bước 0>
Yêu cầu thêm:
- Tạo video bằng npm run new. Chia kịch bản thành chương 2–3 phút; mỗi cảnh trong kichban.json có "phase" = tên chương.
- Độ dài cảnh vừa với lời: không để cảnh dài hơn lời quá 2 giây (khoảng lặng cuối cảnh làm video chậm — KN-023).
- Dùng search_web để tra nguồn; nguồn = URL + câu trích. Truyền thuyết ghi rõ "theo truyền thuyết".
- Chạy npm run kiem-nguon -- <slug> tới khi đạt. Rồi DỪNG.
Báo cáo: handoff/reports/<slug>-1-bien-kich.md (danh sách chương + cảnh + độ dài, kết quả kiem-nguon).
```
**Sau bước này:** bạn đọc lời (nội dung là việc của bạn), rồi nhắn Claude: `duyệt kịch bản <slug>`.

## Bước 2 · Giọng (1 phiên, chủ yếu chạy lệnh)
```
Vai giọng cho video <slug>. Đọc AGENTS.md và .agents/skills/doi-ngu/SKILL.md mục "Vai 4" + skill giong-doc, rồi làm đúng.
- Chạy gen-voice; cảnh nào báo "giây cuối cảnh KHÔNG có lời" thì chạy lại với --rut-canh.
- Chạy check_voice, sửa câu đọc sai bằng "say". Không sửa lời.
Báo cáo: handoff/reports/<slug>-2-giong.md (tổng thời lượng, câu nào phải đọc lại).
```

## Bước 3 · Bộ nhận diện (1 phiên, đạo diễn tổng)
```
Vai đạo diễn tổng cho video <slug>. Đọc AGENTS.md, .agents/skills/doi-ngu/SKILL.md mục "Vai 2", .agents/skills/dao-dien-hinh-anh/SKILL.md, src/kit/shots/mau.json. Xuất và mở ảnh Catalog-Shots (frame 150·i+100, i = 0…6).
CHỈ làm phần dùng chung cho cả video, CHƯA viết khung:
- src/videos/<slug>/phan-canh.json: "nhanVat" (trang phục, ten, vai, ≥ 2 dauHieu, mỗi nhân vật chính khác hẳn video cũ) và "diaDiem" (mỗi nơi một place + giờ). Để "khung": [].
- src/videos/<slug>/index.tsx dùng planScenes (xem src/kit/shots/PlanTrack.tsx) để mọi cảnh dựng từ phan-canh.json.
- Ghi "kitThieu" nếu câu chuyện cần nơi/vật/nhân vật kit chưa có.
Báo cáo: handoff/reports/<slug>-3-nhan-dien.md (bảng nhân vật, địa điểm, kit thiếu).
```
Có `kitThieu` quan trọng → nhắn Claude: `làm kit thiếu <slug>` trước khi sang Bước 4.

## Bước 4 · Đạo diễn từng chương (1 phiên MỖI chương)
```
Vai đạo diễn chương <số> của video <slug>. Đọc AGENTS.md, .agents/skills/doi-ngu/SKILL.md mục "Vai 2", .agents/skills/dao-dien-hinh-anh/SKILL.md, src/kit/shots/mau.json, src/videos/<slug>/kichban.json (các cảnh có phase "<tên chương>").
- Thêm "khung" cho ĐÚNG các cảnh của chương này vào src/videos/<slug>/phan-canh.json. Không sửa khung của chương khác, không sửa nhanVat/diaDiem (thiếu thì ghi vào báo cáo).
- Mỗi câu ≥ 1 khung, mỗi khung có lyDo. Mốc chữ khớp lúc lời đọc tới. Chữ trên hình chỉ nói điều lời nói.
- Chạy npm run kiem-phan-canh -- <slug> --code tới khi qua; npm run anh-khung -- <slug>; mở ảnh ghép, sửa khung xấu (tối đa 3 vòng).
Báo cáo: handoff/reports/<slug>-4-chuong-<số>.md (bảng khung, nhận xét ảnh, ≥ 3 điểm yếu).
```
**Sau mỗi chương, bạn tự soát (khoảng 2 phút):** mở `out/<slug>/nhap/khung-ghep.png`, đừng chỉ đọc báo cáo, vì Gemini thường thấy lỗi mà không sửa (KN-026). Thấy khung nào dính lỗi thì nhắn lại đúng phiên đó: "Sửa khung k…: <lỗi>".
- Chữ (tên, tiêu đề, nhãn bản đồ) bị người hoặc chữ khác đè
- Thẻ người (Cards) trống một ô giữa, hoặc khung gần như trống không có gì để nhìn
- Đầu nhân vật bị cắt mất mặt, mũ che mắt
- Cả chương không có khung hiện vật, bản đồ hay toàn cảnh nào, chỉ toàn mặt người
- Nhân vật mặc sai thời kỳ hoặc sai vai (vua mà mặc như dân)

## Bước 5 · Âm thanh (1 phiên)
```
Vai âm thanh cho video <slug>. Đọc AGENTS.md, .agents/skills/doi-ngu/SKILL.md mục "Vai 6", skill am-thanh.
- Thêm "sfx" vào khung trong phan-canh.json (va chạm, đóng dấu, đám đông reo…) và nhạc theo chương trong kichban.json.
- npm run mix -- <slug>: mọi câu ≥ 10 dB.
Báo cáo: handoff/reports/<slug>-5-am-thanh.md.
```

## Bước 6 · Render & soát (1 phiên)
```
Vai render và soát cho video <slug>. Đọc AGENTS.md, .agents/skills/doi-ngu/SKILL.md mục "Vai 7", skill dang-youtube.
- Thumbnail + youtube.json. npm run render -- <slug> là lệnh cuối có sửa file. Rồi npm run soat-hinh -- <slug>.
Báo cáo: handoff/reports/<slug>-6-render.md (dán số đo, ≥ 3 điểm yếu).
```
**Sau bước này:** nhắn Claude: `duyệt cuối <slug>`. Claude kiểm chữ trên hình, số đo, xem các khung chính; chưa đạt thì chỉ rõ bước nào làm lại.

---
`/teamwork` thả tự do (phiếu T-005, bản D) cho kết quả ngang cách B nhưng tốn nhiều quota, vì các vai soát chỉ bấm duyệt (KN-026). Cách A dùng `/teamwork` nhưng mỗi mốc bị cổng máy chặn (KN-027).
