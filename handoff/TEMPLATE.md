trang-thai: nhap
giao-cho: gemini
vai: <bien-kich | dao-dien | ky-su-kit | giong | tho-dung | am-thanh | render-soat>   (skill doi-ngu)
tao-boi: claude
ngay: YYYY-MM-DD

# T-000 — <Tên việc ngắn gọn>

## Mục tiêu
<1–3 câu: làm gì, để phục vụ video/tính năng nào.>

## Bối cảnh cần đọc
- `AGENTS.md`
- Skill: `.agents/skills/<ten-skill>/SKILL.md`
- File tham khảo: `<đường dẫn>` (vì sao cần đọc)

## Được sửa (CHỈ những file này)
- `src/...`

## Yêu cầu chi tiết
1. ...
2. ...

## Tiêu chí đạt (kiểm tra được)
- [ ] `npm run tsc` không lỗi
- [ ] Ảnh tĩnh `npx remotion still <Composition> out/<slug>/nhap/T-000-a.png --frame=<n>` cho thấy: <mô tả cụ thể>
- [ ] <tiêu chí khác: thời lượng, số lượng, tên id…>

## Lệnh kiểm tra (chạy đủ, dán kết quả vào báo cáo)
```bash
npm run tsc
npx remotion still <Composition> out/<slug>/nhap/T-000-a.png --frame=<n>
```

## Không được làm
- Không sửa file ngoài danh sách. Không cài thư viện. Không render cả video dài (chỉ ảnh tĩnh hoặc đoạn `--frames`).

## Báo cáo
Ghi vào `handoff/reports/T-000.md`:
- File đã sửa
- Lệnh đã chạy kèm kết quả
- Ảnh đã xem và nhận xét
- Chỗ làm khác yêu cầu và lý do
- Câu hỏi cho Claude

Sau đó đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.
