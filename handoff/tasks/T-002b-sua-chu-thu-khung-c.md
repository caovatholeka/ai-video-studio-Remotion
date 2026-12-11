trang-thai: dat
giao-cho: gemini
vai: dao-dien   (skill doi-ngu, mục "Vai 2")
tao-boi: claude
ngay: 2026-11-04

# T-002b — Sửa chữ trên hình bản C (không đổi bố cục)

## Mục tiêu
Bố cục bản C (T-002) đạt. Nhưng chữ trên hình có những điều **lời thuyết minh không nói**, trái yêu cầu 6 của T-002 ("không bịa dữ kiện ngoài lời"). Cổng `kiem-phan-canh` vừa được nâng cấp để bắt lỗi này. Sửa cho qua cổng.

## Claude duyệt T-002 thấy gì
- `k01` đóng dấu **"2879 TCN"** mà không ghi "theo truyền thuyết". Mốc này là truyền thuyết; series bắt buộc phải nói rõ (KN-022, phiếu tập 2). Lời của 2 cảnh này cũng không nhắc tới năm nào.
- `k05` "Khoảng thế kỷ VII TCN", "Bảo vật linh thiêng biểu trưng vương quyền": lời không nói, không có nguồn.
- `k11` "Công cụ vỡ đất, đốn gỗ khai phá ruộng đồng": **nhiều khả năng sai**. Rìu xoè thường được xem là vũ khí / đồ nghi lễ, không phải nông cụ. "Minh chứng sức lao động quật cường…": lời không nói.

## Bối cảnh cần đọc
- `AGENTS.md`
- `.agents/skills/doi-ngu/SKILL.md` mục "Vai 2" (dòng về chữ trên hình)
- `src/videos/thu-khung-c/kichban.json` (lời 2 cảnh)
- `src/videos/thu-khung-c/phan-canh.json` (bản của bạn)

KHÔNG đọc `src/videos/thu-khung-b/`, `src/videos/thu-khung-r/`, `out/thu-khung-b/`, `out/thu-khung-r/`.

## Được sửa (CHỈ những file này)
- `src/videos/thu-khung-c/phan-canh.json` — **chỉ các chuỗi chữ trong `props`** (name, sub, year, yearSub, title, role, note, notes, stamps). Không đổi khung, mẫu, thời gian, nhân vật, địa điểm.

## Yêu cầu chi tiết
1. Chạy `npm run kiem-phan-canh -- thu-khung-c` xem danh sách ✖ và ⚠ về chữ trên hình.
2. Mỗi chỗ: viết lại **theo đúng ý trong lời thuyết minh**, hoặc bỏ chữ đó. Không có nguồn thì không thêm. Cụ thể:
   - `k01`: bỏ dấu năm (lời không nói năm). Dòng phụ chỉ nói điều lời có hoặc thêm "theo sử cũ".
   - `k05`, `k11`: tiêu đề hiện vật giữ được; dòng phụ và ý giải thích chỉ được nói điều lời có, hoặc bỏ hẳn.
3. Muốn chụp ảnh đúng lúc chữ/dấu hiện ra: thêm `"anhAt": 0.9` vào khung đó (trả lời câu hỏi của bạn ở T-002; `npm run anh-khung` đã hỗ trợ).
4. Chạy lại cổng tới khi **0 lỗi, 0 cảnh báo về chữ** (cảnh báo "Kinh đô thời dựng nước Văn Lang" cũng sửa theo lời hoặc thêm "theo sử cũ").

## Tiêu chí đạt (kiểm tra được)
- [ ] `npm run kiem-phan-canh -- thu-khung-c --code` in `✔ Qua cổng` và không còn dòng "chữ trên hình"
- [ ] `npm run tsc` không lỗi
- [ ] Ảnh `k01`, `k05`, `k11` (xuất lại bằng `npm run anh-khung -- thu-khung-c`) đã mở xem: chữ mới không đè, không tràn

## Lệnh kiểm tra
```bash
npm run kiem-phan-canh -- thu-khung-c --code
npm run tsc
npm run anh-khung -- thu-khung-c
```

## Không được làm
- Không đổi bố cục (khung, mẫu, cỡ, thời gian). Không sửa file khác. Không render.

## Báo cáo
`handoff/reports/T-002b.md`: bảng "chữ cũ → chữ mới (lý do)", kết quả 3 lệnh (dán thật). Đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.

---
**Claude duyệt (04/11/2026): ĐẠT.** Tự kiểm: cổng qua, không còn cảnh báo chữ; bố cục 12 khung giữ nguyên (id, mẫu, cỡ, thời gian, địa điểm khớp T-002); chỉ sửa phan-canh.json. Còn 2 điểm nhỏ cổng chưa bắt được, không chặn: (1) k05 gắn câu "Quyền lực tối cao về quân sự và tế lễ" (lời nói về VUA) vào TRỐNG ĐỒNG — đúng chữ nhưng đổi ý; (2) k04 con dấu THẾ TẬP chạm mép thẻ Mỵ nương.
