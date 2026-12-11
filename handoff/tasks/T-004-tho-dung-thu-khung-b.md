trang-thai: dat
giao-cho: gemini
vai: tho-dung   (skill doi-ngu, mục "Vai 5")
tao-boi: claude
ngay: 2026-11-03

# T-004 — Thợ dựng bản thử B: dựng theo chỉ đạo của Claude

## Mục tiêu
Claude đã làm vai ĐẠO DIỄN cho chương "Tổ chức xã hội Văn Lang" (86 giây): chọn khung, mẫu, cỡ cảnh, địa điểm, máy quay, và ghi lời dặn `chiDao` cho từng khung. Việc của bạn là **dựng đúng theo chỉ đạo**: điền `props` cho 16 khung, kiểm từng ảnh, sửa tới khi đẹp.
Bài thử đo: Gemini dựng theo chỉ đạo của Claude thì được tới đâu.

## Bối cảnh cần đọc
- `AGENTS.md`
- Skill: `.agents/skills/doi-ngu/SKILL.md` — mục "Vai 2" (định dạng file) và "Vai 5 · Thợ dựng"
- `src/kit/shots/mau.json` — props của từng mẫu khung (mốc `at` trong props tính bằng **giây từ đầu khung**)
- `src/videos/thu-khung-b/kichban.json` — lời + mốc từng từ: giờ của một từ trong cảnh = `cue.from + voice.words[i].start`; trong khung = giờ đó − `tu` của khung
- `src/videos/thu-khung-b/phan-canh.json` — **chỉ đạo**: đọc `chiDao` và `lyDo` từng khung
- Ảnh mẫu khung (xuất rồi mở xem): `npx remotion still Catalog-Shots out/_chung/nhap/shots-<i>.png --frame=<150·i+100>` với i = 0…6

**KHÔNG đọc** `src/videos/thu-khung-r/`, `src/videos/thu-khung-c/`, `out/thu-khung-r/`, `out/thu-khung-c/` (bản so sánh).

## Được sửa (CHỈ những file này)
- `src/videos/thu-khung-b/phan-canh.json` — **chỉ trường `props`** của từng khung. Không đổi `mau`, `co`, `tu`, `den`, `diaDiem`, `may`, `nhanVat`, `chiDao`, `lyDo`.

## Yêu cầu chi tiết
1. Với mỗi khung, đọc `chiDao`, điền `props` đúng mẫu (`mau.json`). Ví dụ Portrait: `{ "who": "hungVuong", "side": "left", "nameAt": 1.0, "faces": [{ "at": 1.7, "face": "Driven" }], "raiseAt": 3.4, "hold": "staff" }`. Nhân vật dùng **id trong `nhanVat`** (Portrait tự lấy tên/vai từ đó; `role` trong props sẽ ghi đè).
2. Mọi mốc chữ/hành động phải khớp lúc lời đọc tới từ đó (tính từ mốc từng từ, xem trên).
3. Chạy cổng tới khi qua. Xuất ảnh từng khung, **mở ảnh ghép ra xem**, mở thêm ảnh lẻ khung nào nghi ngờ. Sửa props khi thấy: chữ đè chữ, chữ đè mặt, nhãn bản đồ đè nhau (dùng `side` của marker), khung trống, mặt bị che. Tối đa 3 vòng.
4. Thấy chỉ đạo nào không làm được bằng mẫu có sẵn → làm gần nhất có thể, ghi rõ trong báo cáo. Không tự đổi khung.

## Tiêu chí đạt (kiểm tra được)
- [ ] `npm run kiem-phan-canh -- thu-khung-b --code` in `✔ Qua cổng`
- [ ] `npm run tsc` không lỗi
- [ ] `out/thu-khung-b/nhap/khung-ghep.png` đã mở xem; báo cáo mô tả từng khung (16 dòng)
- [ ] Chỉ trường `props` thay đổi (so với bản chỉ đạo ban đầu)

## Lệnh kiểm tra (chạy đủ, dán kết quả vào báo cáo)
```bash
npm run kiem-phan-canh -- thu-khung-b --code
npm run tsc
npm run anh-khung -- thu-khung-b
```

## Không được làm
- Không sửa file khác, không thêm khung `tu-dung`, không cài thư viện, không render cả video (phiếu T-003 làm).

## Báo cáo
`handoff/reports/T-004.md`: kết quả 3 lệnh (dán thật), 16 dòng nhận xét ảnh, chỉ đạo nào khó làm và vì sao, ≥ 3 điểm còn yếu.
Đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.

---
**Claude duyệt (03/11/2026): ĐẠT.** Tự kiểm lại: cổng qua, tsc sạch, chỉ trường props đổi (k09.lyDo khác là do Claude sửa bản R sau khi tách), ảnh 16 khung khớp mô tả. Báo cáo trung thực, có 3 điểm yếu thật. Lưu ý: B gần giống R vì chiDao rất chi tiết → bài này đo được "Gemini dựng theo chỉ đạo cụ thể", chưa đo khả năng tự quyết (xem T-002). Ghi nhận gợi ý: Cards cho Lạc tướng giơ kiếm / Lạc hầu cầm thẻ tre.
Sửa sau duyệt (04/11, Claude): bỏ dòng phụ k15 "Đời sống người Việt cổ khắc trên mặt trống" — ý này đến từ chiDao của Claude, lời không nói (cổng mới kiểm chữ trên hình).
