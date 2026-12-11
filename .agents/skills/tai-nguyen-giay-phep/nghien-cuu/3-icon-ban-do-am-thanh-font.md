# Icon, bản đồ, texture, âm thanh, font

Kiểm tra ngày 29/10/2026.

## Icon
| Tên | Số lượng | Giấy phép | Lấy về |
|---|---|---|---|
| game-icons.net | 4.133 (vũ khí, quái vật, phép thuật) | CC BY 3.0 (một số CC0). Ghi nguồn: "Icons made by {author}. Available on https://game-icons.net" | `@iconify-json/game-icons` (đang dùng), hoặc repo GitHub (chia thư mục theo tác giả) |
| Fluent Emoji (Microsoft) | 3D (chỉ PNG), Color, Flat, High Contrast | MIT | `@iconify-json/fluent-emoji-flat` (đang dùng) |
| Noto Emoji | | Apache-2.0 | `@iconify-json/noto` (đang dùng) |
| Phosphor / Lucide / Tabler | 9.072 / ~2.000 / 6.257 icon giao diện | MIT / ISC / MIT | npm |
| Iconify | 255 bộ | Mỗi bộ một giấy phép, đọc `info.json → license.spdx`. **Cấm `cbi` và `ps` (phi thương mại)** | `@iconify-json/<bộ>` |

## Bản đồ
| Tên | Có gì | Giấy phép |
|---|---|---|
| world-atlas (Natural Earth 4.1) | Đường bờ biển, quốc gia, 3 độ phân giải 110m/50m/10m | Public domain (**đang dùng**) |
| Natural Earth 5.1.1 | Tỉnh, sông; có bản `_vnm` vẽ theo quan điểm Việt Nam (Hoàng Sa, Trường Sa) | Public domain |
| aourednik/historical-basemaps | 54 mốc thời gian, từ 123000 TCN đến 2010 (ví dụ năm 1279 có "Đại Việt") | **GPL-3.0**; ranh giới ước lượng; tên ngoại ngữ |
| OpenHistoricalMap | Ranh giới theo năm | CC0 (dữ liệu) |
| geoBoundaries VNM | 64 tỉnh (năm 2008, public domain), quận huyện (CC BY 3.0 IGO) | dùng được, có ghi nguồn |
| GADM, CShapes | | **Cấm thương mại, không dùng** |

## Texture
Poly Haven và ambientCG: CC0. ambientCG có 10 texture giấy; Poly Haven thì không có giấy.

## Âm thanh
- **YouTube Audio Library:** cam kết không bị Content ID claim; tải trong YouTube Studio.
- **Kenney audio:** CC0, 10 gói.
- **Freesound:** giấy phép theo từng file. Lọc CC0 bằng `f=license:"Creative Commons 0"`. Tránh BY-NC và Sampling+.
- **Pixabay:** không bắt buộc ghi nguồn, nhưng có thể bị Content ID claim. Giữ file License Certificate.
- **Incompetech:** CC BY 4.0, ghi nguồn theo mẫu, được bật kiếm tiền.
- **OpenGameArt:** chỉ dùng CC0, CC-BY, OGA-BY.

## Font Google có tiếng Việt, phân theo thể loại (OFL)
| Thể loại | Font | Font phổ biến KHÔNG có tiếng Việt |
|---|---|---|
| Kinh dị | Grenze Gotisch, Texturina | Creepster, Nosifer, Butcherman |
| Kiếm hiệp / giả tưởng | Potta One, Charm | Ma Shan Zheng |
| Viễn tưởng | Chakra Petch, Tektur, Exo 2 | Orbitron, Audiowide |
| Truyện tranh / viết tay | Bangers, Patrick Hand, Shantell Sans, Pangolin | Comic Neue |
| Thiếu nhi | Baloo 2, Nunito, Itim | Fredoka, Rubik |
| Lịch sử, serif | Playfair Display, EB Garamond, Cormorant Garamond | — |
| Tin tức / giải thích | Be Vietnam Pro, Oswald | — |

Danh sách đầy đủ 528 họ font có tiếng Việt: kiểm tra từng font bằng `node scripts/check-font.mjs <Ten>`.

## Bẫy
- Content ID có thể nhận nhầm cả nhạc CC. **Giữ bằng chứng giấy phép cho từng bài.**
- Tài nguyên SA (OpenMoji, bộ SA trên Iconify): nếu sửa thì bản sửa phải phát hành theo BY-SA.
- Báo cáo của agent nghiên cứu có nhắc việc sáp nhập tỉnh của Việt Nam năm 2025. Thông tin này **CHƯA KIỂM CHỨNG** trong phiên nghiên cứu; tự xác minh trước khi làm bản đồ hành chính hiện đại.
