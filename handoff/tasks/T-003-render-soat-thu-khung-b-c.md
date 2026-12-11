trang-thai: dat
giao-cho: gemini
vai: render-soat   (skill doi-ngu, mục "Vai 7")
tao-boi: claude
ngay: 2026-11-03

# T-003 — Render và soát bản thử B và C

> Chỉ làm khi T-002 và T-004 đã được Claude duyệt (Claude đổi dòng đầu thành `san-sang`).

## Mục tiêu
Xuất video bản thử B và C (mỗi bản 86 giây) và đo bằng máy, để so với bản A và R.

## Bối cảnh cần đọc
- `AGENTS.md`
- Skill: `.agents/skills/doi-ngu/SKILL.md` — mục "Vai 7 · Render & soát"

## Được sửa (CHỈ những file này)
- Không sửa file nào. Chỉ chạy lệnh và viết báo cáo.

## Yêu cầu chi tiết
1. `npm run render -- thu-khung-b` rồi `npm run render -- thu-khung-c`
2. `npm run soat-hinh -- thu-khung-b` và `npm run soat-hinh -- thu-khung-c`
3. Mở `out/thu-khung-b/nhap/soat-16.png` và `out/thu-khung-c/nhap/soat-16.png`, mô tả thấy gì.

## Tiêu chí đạt (kiểm tra được)
- [ ] Có `out/thu-khung-b/thu-khung-b.mp4` và `out/thu-khung-c/thu-khung-c.mp4`
- [ ] Đã dán dòng "Chuyển động: …" của soat-hinh vào báo cáo

## Lệnh kiểm tra
```bash
npm run render -- thu-khung-b
npm run render -- thu-khung-c
npm run soat-hinh -- thu-khung-b
npm run soat-hinh -- thu-khung-c
```

## Không được làm
- Không sửa code hay `phan-canh.json`. Thấy lỗi thì ghi vào báo cáo.

## Báo cáo
`handoff/reports/T-003.md`: kết quả 2 lệnh (dán thật), mô tả ảnh soat-16, ≥ 3 điểm yếu thấy được. Đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.

---
**Claude duyệt (04/11/2026): ĐẠT.** Video render sau lần sửa cuối (phan-canh B 00:07, C 00:13; mp4 00:22, 00:24). Tự đo lại khớp báo cáo: B trung vị 4,15 · 0% đứng yên; C 3,31 · 2%. Không sửa file code.
