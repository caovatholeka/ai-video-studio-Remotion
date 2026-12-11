# Thư viện nhân vật vector SVG

Kiểm tra ngày 29/10/2026 từ nguồn gốc: `npm view`, file LICENSE, trang chính thức. Giấy phép của DiceBear được in ra bằng code từ `meta.license`. Mục ghi UNVERIFIED là chưa kiểm chứng được.

| Tên | Phong cách | Có gì | Giấy phép | Lấy ở đâu | Ghi chú animate |
|---|---|---|---|---|---|
| **Open Peeps** (Pablo Stanley) | Nét mực vẽ tay | Đầu (tóc, mặt, râu, phụ kiện tách lớp), 29 dáng bán thân, 27 dáng đứng, 12 dáng ngồi (mỗi dáng là một khối liền) | CC0 | `react-peeps@0.1.10` (MIT), openpeeps.com | **Đang dùng.** Phần đầu tách lớp; thân không có khớp nên dự án tự vẽ |
| **Humaaans** (Pablo Stanley) | Phẳng, không mặt | Toàn thân 3 lớp: 18 đầu, 10 thân, 12 dáng chân | CC0 (hình), MIT (code) | `humaaans@1.7.0`, `react-humaaans@1.0.1` | Tốt: thân và chân tách lớp. Package nạp bất đồng bộ, nên chép path SVG ra dùng |
| **Open Doodles** | Ký hoạ nét lỏng | Cả cảnh liền khối | CC0 | `react-open-doodles@1.0.5` | Chỉ dùng như hình tĩnh |
| **DiceBear** | 61 style | Đầu hoặc bán thân | Code MIT; hình theo từng style (bên dưới) | `@dicebear/core@9.4.3` + `@dicebear/collection@9.4.3` | **Đang dùng** (`Avatar`, chỉ các style CC0) |
| **Avataaars** | Hoạt hình phẳng | Đầu và vai, tách lớp | "Free for personal and commercial use" (Pablo Stanley), không có văn bản giấy phép chính thức | DiceBear `avataaars` | Nên ghi nguồn Pablo Stanley |
| **Big Heads / Bean Heads** | Đầu to | Đầu và ngực | MIT | `beanheads@0.3.3` (trước là `@bigheads/core`) | Có prop mắt và miệng |
| **Notionists** (Zoish) | Nét kiểu Notion | Đầu và bán thân | CC0 | DiceBear `notionists` | Đang dùng qua `Avatar` |
| **Personas** (Draftbit) | Phẳng | Bán thân | MIT (repo); DiceBear ghi CC BY 4.0 | DiceBear `personas` | Ghi nguồn Draftbit |
| **Multiavatar** | Đầu tròn | Đầu | Giấy phép riêng: cho thương mại, cấm đóng gói lại hay làm sản phẩm cạnh tranh | `@multiavatar/multiavatar` | Vùng xám |
| **Fluent Emoji** (Microsoft) | Phẳng | Con vật, đồ vật | MIT | `@iconify-json/fluent-emoji-flat` | **Đang dùng** (`Icon`) |
| **Noto Emoji** (Google) | Phẳng bóng | Con vật, đồ vật | Apache-2.0 (hình) | `@iconify-json/noto` | **Đang dùng** (`Icon`) |
| **Twemoji** (bản jdecked) | Emoji phẳng | Emoji | Hình CC BY 4.0 (npm ghi MIT là chỉ phần code) | `@iconify-json/twemoji` | Phải ghi nguồn |
| **OpenMoji** | Viền nét | Khoảng 4.500 | **CC BY-SA 4.0** | `openmoji@17` | Rủi ro ShareAlike, nên tránh |

**DiceBear chia theo giấy phép** (in ra từ `@dicebear/collection@9.4.3`):
- **CC0:** glass, identicon, initials, lorelei, loreleiNeutral, notionists, notionistsNeutral, openPeeps, pixelArt, pixelArtNeutral, rings, shapes, thumbs.
- **CC BY 4.0:** adventurer(+Neutral, Lisa Wischofsky), bigEars(+Neutral), bigSmile (Ashley Seo), croodles(+Neutral, vijay verma), dylan, funEmoji, micah (Micah Lanier), miniavs, personas (Draftbit), toonHead (Johan Melin).
- **"Free for personal and commercial use":** avataaars(+Neutral), bottts(+Neutral).
- **MIT:** icons.

**Bẫy:**
- Trường "license" trên npm đôi khi chỉ nói về phần code; hình có thể là CC BY.
- Avataaars yêu cầu React 16/17.
- Không dùng unDraw (cấm đóng gói lại).
