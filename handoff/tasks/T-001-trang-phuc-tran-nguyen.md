trang-thai: san-sang
giao-cho: gemini
tao-boi: claude
ngay: 2026-10-30

# T-001 — Thêm 3 trang phục: tướng nhà Trần, lính nhà Trần, lính Nguyên Mông

## Mục tiêu
Chuẩn bị nhân vật cho video tiếp theo "Trận Bạch Đằng 1288" (Trần Hưng Đạo đánh quân Nguyên Mông). Đây cũng là phiếu thử quy trình giao việc Claude → Gemini.

## Bối cảnh cần đọc
- `AGENTS.md`
- Skill: `.agents/skills/nhan-vat/SKILL.md` (phần "Thêm trang phục mới" và "Mũ")
- `src/kit/characters/bust/costumes.ts`: bắt chước cấu trúc các mục `vnTuong`, `vnLinh`, `bacLinh`
- `src/kit/characters/headgear.tsx`: danh sách `HeadgearId` có sẵn (KHÔNG thêm mũ mới trong phiếu này)

## Được sửa (CHỈ file này)
- `src/kit/characters/bust/costumes.ts`

## Yêu cầu chi tiết
Thêm 3 mục vào `COSTUMES`, đặt **ngay sau mục `bacTuong`**, mỗi mục có `label`, `tags`, `body`:

1. `tranTuong`: "Tướng nhà Trần"
   - tags: `["lich-su", "viet-co", "chien-tranh"]`
   - torso `#5b2a1e`; cape `#2f4f3a` (xanh rêu); armor `{ fill: "#4a3020", trim: "#d9a43c" }`; pauldrons `{ fill: "#b8862f", trim: "#d9a43c" }`
   - collar `{ style: "cross", inner: "#f4ead3", band: "#d9a43c" }`; emblems `[{ kind: "mirror", fill: "#d9a43c" }]`
   - belt `{ fill: "#1d1a16", buckle: "#d9a43c" }`
   - headgear `"helmetGeneral"`, headgearColor `"#b23a2b"`, headgearAccent `"#2f4f3a"`
   - hair `"Short"`, facialHair `"Full"`, face `"Serious"`
   - body `{ pants: "#3a2a1c" }`
2. `tranLinh`: "Lính nhà Trần (thích chữ Sát Thát)"
   - tags như trên
   - torso `#6e4a2a`; strap `#c9a86a`; collar `{ style: "cross", inner: "#f1e6cc", band: "#efe3c6" }`
   - emblems `[{ kind: "patches", fill: "#5f412a" }]`
   - belt `{ fill: "#2f4f3a", tails: true }`
   - headgear `"helmetDome"`, headgearColor `"#4a3020"`, headgearAccent `"#2f4f3a"`
   - hair `"Short"`, face `"Driven"`
   - body `{ pants: "#3a2a1c" }`
3. `nguyenLinh`: "Lính Nguyên Mông"
   - tags `["lich-su", "chien-tranh", "phan-dien"]`
   - torso `#7a6a52` (da thuộc); armor `{ fill: "#5c4a36", trim: "#c9b07a" }`
   - collar `{ style: "round", inner: "#3b2f25" }`
   - belt `{ fill: "#2b2b2b", buckle: "#c9b07a" }`
   - headgear `"hood"`, headgearColor `"#4a3b2c"`
   - hair `"Short"`, facialHair `"MoustacheThin"`, face `"Suspicious"`
   - body `{ pants: "#3b2f25", shoes: "#2b2016" }`

## Tiêu chí đạt (kiểm tra được)
- [ ] `npm run tsc` không lỗi
- [ ] Ảnh `out/T-001-bust.png` (Catalog-Bust trang 1, xem lệnh bên dưới) có đủ 3 nhân vật mới; mũ không che mắt; nhãn hiển thị đúng `label`
- [ ] Ảnh `out/T-001-puppet.png` (Catalog-Puppet frame 1) thấy được 3 nhân vật toàn thân mới, đứng đúng trên vạch đất
- [ ] Ảnh `out/T-001-bachdang.png` (Video-bach-dang frame 1440) **giống hệt trước** (không ảnh hưởng video cũ)

## Lệnh kiểm tra (chạy đủ, dán kết quả vào báo cáo)
```bash
npm run tsc
npx remotion still Catalog-Bust out/T-001-bust.png --frame=1
npx remotion still Catalog-Puppet out/T-001-puppet.png --frame=1
npx remotion still Video-bach-dang out/T-001-bachdang.png --frame=1440
```
(Nếu 3 nhân vật mới rơi sang trang khác của catalog, thử thêm `--frame=0` hoặc `--frame=2` và ghi lại frame đúng.)

## Không được làm
- Không sửa file nào khác (kể cả `headgear.tsx`, catalog, skill).
- Không cài thư viện. Không render video đầy đủ.

## Báo cáo
Ghi `handoff/reports/T-001.md` theo skill `run-task`, rồi đổi dòng đầu phiếu thành `trang-thai: cho-duyet`.
