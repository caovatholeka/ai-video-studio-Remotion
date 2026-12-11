---
name: the-loai
description: Công thức cho 9 thể loại video (lịch sử, cổ tích, kinh dị, viễn tưởng, kiếm hiệp, giải thích/top 10, hài hước, trinh thám, thiếu nhi). Mỗi công thức gồm bảng màu, font, chỉnh màu, nhân vật, bối cảnh, hiệu ứng, icon, nhạc và nhịp dựng. Dùng khi bắt đầu một video, hoặc khi người dùng hỏi nên làm theo phong cách nào.
---

# Thể loại (`src/kit/genres.ts`)

`genre("kinh-di")` trả về công thức `{ palette, fonts{title,body,bubble}, grade, grain, costumes[], scenery[], effects[], icons[], music, pacing }`. Video tạo bằng `npm run new` đã có sẵn `G` (công thức của video) trong `timeline.ts`.

**Xem mẫu bằng hình:** xuất ảnh tĩnh `Showcase-TheLoai`, frame 0–8 theo đúng thứ tự trong bảng dưới. Code từng cảnh mẫu nằm ở `src/gallery/GenreShowcase.tsx`: chép làm điểm khởi đầu.

| # | id | Font tiêu đề | Chỉnh màu | Nhân vật tiêu biểu | Bối cảnh + hiệu ứng đặc trưng |
|---|---|---|---|---|---|
| 0 | `lich-su` | `title` (Playfair) | warm | vnTuong vnLinh vnVua bacTuong | PaperBg, Karst, CityWall, bản đồ, Stamp, LowerThird, OldFilm |
| 1 | `co-tich` | `calligraphy` (Charm) | dream | vnNuTuThan vnNongDan daoSi congChua | trời ngày, đồi, nhà tranh, tre/liễu, hoa rơi, CaptionBox |
| 2 | `kinh-di` | `horror` (Grenze Gotisch) | horror | honMa xacSong maCaRong | đêm, trăng, cây chết, sương, sét, đom đóm, Glitch |
| 3 | `vien-tuong` | `scifi` (Chakra Petch) | neon | phiHanhGia cyberpunk | sao, hành tinh, UFO/robot icon, lấp lánh |
| 4 | `kiem-hiep` | `fantasy` (Potta One) | none | kiemKhach nuHiep daoSi | núi nhọn, tháp chùa, tre, sương, SpeedLines, "VÚT!" |
| 5 | `giai-thich` | `headline` (Oswald) | none | bacSi vanPhong | nền phẳng, thẻ đánh số, Icon, Avatar đám đông |
| 6 | `hai-huoc` | `comicTitle` (Bangers) | warm | vanPhong dauBep | phòng, Explosion, "BỐP!", bong bóng shout |
| 7 | `trinh-tham` | `headline` | noir | thamTu canhSat | thành phố đêm, mưa, sương, CaptionBox chữ viết tay |
| 8 | `thieu-nhi` | `kids` (Baloo 2) | dream | hocSinh congChua | nắng, tia sáng, đồi, con vật icon, bong bóng |

## Chọn thế nào
- Chủ đề **có thật trong quá khứ** (trận đánh, triều đại, nhân vật) → `lich-su`. Thêm `OldFilm` nếu muốn chất tư liệu.
- **Truyện dân gian, sự tích** → `co-tich`. Truyện ma dân gian → kết hợp `co-tich` với bảng màu `dem` và `Fog`.
- Truyện ma, bí ẩn, tâm linh → `kinh-di`: nhịp chậm, im lặng, giật mình 1–2 lần (Lightning + shake + Glitch).
- Khoa học, vũ trụ, công nghệ, tương lai → `vien-tuong`. Chỉ giải thích kiến thức thì dùng `giai-thich`.
- Kiếm hiệp, tiên hiệp, võ thuật → `kiem-hiep`.
- Top 10, sự thật thú vị, hướng dẫn, tin tức → `giai-thich`.
- Tình huống đời thường, châm biếm → `hai-huoc`. Vụ án, điều tra → `trinh-tham`. Video cho bé → `thieu-nhi`.

## Pha trộn
Công thức chỉ là điểm xuất phát. Có thể lấy `palette` của thể loại này kết hợp nhân vật của thể loại khác, ví dụ "lịch sử + kinh dị" cho truyện ma thời phong kiến. Bảng màu bổ sung có trong `PALETTES` (`core/palettes.ts`), gồm cả `dem` (đêm trăng).

## Thêm thể loại mới
1. Thêm palette vào `PALETTES`.
2. Thêm mục vào `GENRES`.
3. Thêm cảnh mẫu vào `SAMPLES` trong `GenreShowcase.tsx`, theo đúng thứ tự.
4. Xuất ảnh tĩnh `Showcase-TheLoai` để kiểm tra, rồi cập nhật bảng trong skill này.
