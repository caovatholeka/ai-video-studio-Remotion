trang-thai: dat
giao-cho: gemini (/teamwork)
vai: tat-ca   (đạo diễn + thợ dựng + render & soát — đội /teamwork tự chia)
tao-boi: claude
ngay: 2026-11-04

# T-005 — Bản thử D: để /teamwork của Antigravity tự chia đội làm trọn chương "Tổ chức xã hội Văn Lang"

## Mục tiêu
So cách chia đội **có sẵn của Antigravity (`/teamwork`)** với cách chia vai bằng phiếu (bản C: T-002 → T-002b → T-003).
Đầu vào giống hệt bản C: cùng lời, giọng, nhạc, cùng bộ mẫu khung, cùng cổng kiểm. Đội tự quyết chia vai thế nào.

## Bối cảnh cần đọc (đội trưởng đọc, chuyển cho các thành viên)
- `AGENTS.md`
- `.agents/skills/doi-ngu/SKILL.md` — mục "Vai 2 · Đạo diễn" (định dạng `phan-canh.json`, bảng mẫu khung, quy tắc chữ trên hình) và "Vai 7 · Render & soát"
- `.agents/skills/dao-dien-hinh-anh/SKILL.md`
- `src/kit/shots/mau.json` (mẫu khung, props, địa điểm, hiện vật)
- `src/kit/characters/bust/costumes.ts` (trang phục Văn Lang: `hungVuong lacHau lacTuong quanLang myNuong boChinh dongSonNam dongSonNu`)
- `src/videos/thu-khung-d/kichban.json` (lời 2 cảnh; mốc từng từ = `cue.from + voice.words[i].start`)
- Ảnh mẫu khung: `npx remotion still Catalog-Shots out/_chung/nhap/shots-<i>.png --frame=<150·i+100>`, i = 0…6

**MỌI thành viên KHÔNG đọc** `src/videos/thu-khung-a|b|c|r/`, `out/thu-khung-a|b|c|r/`, `out/_chung/xem-mu/`, `handoff/reports/T-002*.md`, `handoff/reports/T-003.md`, `handoff/reports/T-004.md` (bản so sánh và kết quả của chúng).

## Được sửa (CHỈ những file này)
- `src/videos/thu-khung-d/phan-canh.json`
- `handoff/reports/T-005.md` (báo cáo)
- Ảnh và video nháp chỉ ghi vào `out/thu-khung-d/`

## Yêu cầu chi tiết
1. Viết `phan-canh.json` cho 2 cảnh `bo-may-nha-nuoc` (42 giây) và `muoi-lam-bo-va-lang-cha` (44 giây): khai `nhanVat`, `diaDiem`, `khung` (mỗi câu ≥ 1 khung, khung nối liền từ 0 đến hết cảnh, mỗi khung có `lyDo` và `props`). Chỉ dùng mẫu có sẵn, không dùng `tu-dung`.
2. Chữ trên hình chỉ nói điều lời nói. Không thêm năm, số, công dụng hiện vật mà lời không có.
3. Qua cổng, xuất ảnh từng khung, mở xem, sửa (tối đa 3 vòng).
4. Render và soát: `npm run render -- thu-khung-d` là lệnh cuối cùng có sửa file; rồi `npm run soat-hinh -- thu-khung-d`.

## Tiêu chí đạt (kiểm tra được)
- [ ] `npm run kiem-phan-canh -- thu-khung-d --code` in `✔ Qua cổng`
- [ ] `npm run tsc` không lỗi
- [ ] `out/thu-khung-d/nhap/khung-ghep.png` đã mở xem
- [ ] Có `out/thu-khung-d/thu-khung-d.mp4`, render SAU lần sửa `phan-canh.json` cuối
- [ ] Đã dán dòng "Chuyển động: …" của soat-hinh

## Lệnh kiểm tra (chạy đủ, dán kết quả vào báo cáo)
```bash
npm run kiem-phan-canh -- thu-khung-d --code
npm run tsc
npm run anh-khung -- thu-khung-d
npm run render -- thu-khung-d
npm run soat-hinh -- thu-khung-d
```

## Không được làm
- Không sửa file ngoài danh sách (kit, kịch bản, skill, video khác). Không cài thư viện. Không xoá file.

## Báo cáo
`handoff/reports/T-005.md`:
- **Đội đã chia thế nào:** bao nhiêu thành viên, mỗi thành viên làm gì, ai sửa file nào (để Claude so với cách chia vai bằng phiếu)
- Kết quả 5 lệnh (dán thật)
- Bảng khung (id, mẫu, cỡ, lý do) + nhận xét ảnh ghép
- ≥ 3 điểm còn yếu
- Thời gian chạy và số lượt dùng (nếu Antigravity hiển thị)

Đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.

---
**Claude duyệt (04/11/2026): ĐẠT tiêu chí phiếu.** Đã tự chạy lại: cổng qua, tsc sạch, mp4 (01:31) render sau lần sửa phan-canh.json cuối (01:14), đội chỉ sửa đúng file được phép (+ thư mục làm việc riêng `.agents/teamwork/` của Antigravity). Chữ trên hình: soát từng nhãn với lời, không có chữ bịa → cổng kiểm chữ chạy được mà không cần vòng sửa như T-002b.
So với bản C: 13 khung, 31% cận, trung vị 3,17; bản đồ tốt hơn (5 điểm khớp lời), nhưng không có khung hiện vật nào; Cards để trống ô giữa (k105, k202); tiêu đề "Làng chạ" bị người đi bộ đè (k204, cùng lỗi với C k10 → lỗi kit Establishing). Báo cáo tự nêu lỗi k204 nhưng không sửa, và kết luận "loại bỏ hoàn toàn các lỗi" là nói quá.
Chi phí: 12 tác nhân, ~50 phút → nhiều quota hơn hẳn cách mỗi vai một phiên mà không đẹp hơn. Kết luận ở KN-026: không dùng /teamwork để làm video.
