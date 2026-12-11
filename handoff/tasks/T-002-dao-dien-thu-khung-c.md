trang-thai: dat
giao-cho: gemini
vai: dao-dien   (skill doi-ngu, mục "Vai 2")
tao-boi: claude
ngay: 2026-11-03

# T-002 — Đạo diễn bản thử C: viết phan-canh.json cho chương "Tổ chức xã hội Văn Lang"

## Mục tiêu
Thử xem Gemini làm vai ĐẠO DIỄN tốt tới đâu khi đã có mẫu khung dựng sẵn và cổng kiểm. Bạn chỉ viết **một file JSON**: danh sách khung hình cho 2 cảnh (86 giây). Video tự dựng từ file đó.
Bạn làm CẢ đạo diễn lẫn phần điền props (bản C). Kết quả sẽ được so với bản A (bản cũ) và các bản khác, đo bằng cùng công cụ. Hãy làm theo cách bạn thấy hay nhất.

## Bối cảnh cần đọc
- `AGENTS.md`
- Skill: `.agents/skills/doi-ngu/SKILL.md` — **mục "Vai 2 · Đạo diễn"** (định dạng file, bảng mẫu khung, nguyên tắc)
- Skill: `.agents/skills/dao-dien-hinh-anh/SKILL.md` (toàn bộ)
- `src/kit/shots/mau.json` — danh mục mẫu khung, props, địa điểm, hiện vật
- `src/kit/characters/bust/costumes.ts` — tên trang phục (các trang phục thời Văn Lang: `hungVuong lacHau lacTuong quanLang myNuong boChinh dongSonNam dongSonNu`)
- `src/videos/thu-khung-c/kichban.json` — lời 2 cảnh `bo-may-nha-nuoc` (42 giây) và `muoi-lam-bo-va-lang-cha` (44 giây). Mốc từng từ: `cue.from + voice.words[i].start`.
- **Ảnh mẫu khung — xuất rồi mở ra xem trước khi viết:**
  ```bash
  npx remotion still Catalog-Shots out/_chung/nhap/shots-0.png --frame=100    # Portrait
  npx remotion still Catalog-Shots out/_chung/nhap/shots-1.png --frame=250    # Crowd
  npx remotion still Catalog-Shots out/_chung/nhap/shots-2.png --frame=400    # Artifact
  npx remotion still Catalog-Shots out/_chung/nhap/shots-3.png --frame=550    # Establishing
  npx remotion still Catalog-Shots out/_chung/nhap/shots-4.png --frame=700    # MapShot
  npx remotion still Catalog-Shots out/_chung/nhap/shots-5.png --frame=850    # Cards
  npx remotion still Catalog-Shots out/_chung/nhap/shots-6.png --frame=1000   # Portrait trung + người phía sau
  ```

**KHÔNG đọc** `src/videos/thu-khung-b/`, `src/videos/thu-khung-r/`, `out/thu-khung-b/`, `out/thu-khung-r/` (bản so sánh; đọc thì bài thử mất giá trị).

## Được sửa (CHỈ những file này)
- `src/videos/thu-khung-c/phan-canh.json`

## Yêu cầu chi tiết
1. Đọc lời 2 cảnh, đánh dấu nhịp cảm xúc và chỗ nào cần thấy gì (skill `dao-dien-hinh-anh` mục 1–2).
2. Khai `nhanVat` (trang phục, `ten`, `vai`, ≥ 2 `dauHieu`) và `diaDiem` (place trong `mau.json` + giờ).
3. Viết `khung`: mỗi câu ít nhất một khung; các khung của một cảnh nối liền từ 0 tới hết cảnh (42 và 44 giây). Lưu ý: mỗi cảnh có khoảng 15 giây cuối **không có lời** — vẫn phải có khung, và tự quyết làm gì ở đó.
4. Mỗi khung ghi `lyDo` (một câu: vì sao chọn khung này).
5. Mốc chữ (tên, điểm bản đồ, thẻ) khớp lúc lời đọc nhắc tới — tính từ mốc từng từ.
6. Không bịa dữ kiện ngoài lời thuyết minh. Vị trí địa lý chưa chắc chắn → `note` trên `MapShot`.
7. Chạy cổng, sửa tới khi qua. Rồi xuất ảnh từng khung, **mở ảnh ghép ra xem**; khung nào xấu (chữ đè, trống, mặt bị che, nhãn đè nhau) thì sửa props và xuất lại (tối đa 3 vòng).

## Tiêu chí đạt (kiểm tra được)
- [ ] `npm run kiem-phan-canh -- thu-khung-c --code` in `✔ Qua cổng`
- [ ] `npm run tsc` không lỗi
- [ ] `npm run anh-khung -- thu-khung-c` chạy xong; `out/thu-khung-c/nhap/khung-ghep.png` đã mở xem, báo cáo mô tả từng khung thấy gì

## Lệnh kiểm tra (chạy đủ, dán kết quả vào báo cáo)
```bash
npm run kiem-phan-canh -- thu-khung-c --code
npm run tsc
npm run anh-khung -- thu-khung-c
```

## Không được làm
- Không sửa file ngoài danh sách (không sửa kit, không sửa kịch bản, không thêm khung `tu-dung` — bài thử này chỉ dùng mẫu có sẵn).
- Không cài thư viện. Không render cả video (phiếu T-003 làm).

## Báo cáo
Ghi vào `handoff/reports/T-002.md`: kết quả 3 lệnh (dán thật), bảng khung (id, mẫu, cỡ, lý do), nhận xét ảnh ghép, ≥ 3 điểm còn yếu, mẫu khung nào thiếu mà bạn cần (ghi vào `kitThieu`).
Đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.

---
**Claude duyệt (04/11/2026): CẦN SỬA (phần chữ).** Bố cục ĐẠT: 12 khung, 33% cận, không xếp hàng, tự chọn mẫu hợp từng câu; cổng/tsc/ảnh tự kiểm lại khớp. Nội dung CHƯA ĐẠT yêu cầu 6: "2879 TCN" không ghi truyền thuyết; "thế kỷ VII TCN", "bảo vật… vương quyền", rìu xoè = "công cụ vỡ đất" (nhiều khả năng sai) — lời không nói. Lỗi một phần do cổng cũ không kiểm chữ → đã nâng cấp kiem-phan-canh. Sửa ở T-002b. Câu hỏi --at: đã thêm "anhAt" theo từng khung.
Phần chữ đã sửa ở T-002b (đạt 04/11).
