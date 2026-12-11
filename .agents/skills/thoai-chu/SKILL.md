---
name: thoai-chu
description: Chữ trên màn hình, gồm bong bóng thoại truyện tranh (nói, nghĩ, hét, thì thầm), khung dẫn truyện, phụ đề lời dẫn (có karaoke), nhãn chú thích có mũi tên, tên nhân vật (lower third), thẻ tiêu đề, con dấu, và file phụ đề .srt cho YouTube. Dùng khi nhân vật nói, cần giải thích trên hình, hoặc làm tiêu đề.
---

# Thoại và chữ (`src/kit/dialogue/dialogue.tsx`)

Tất cả là **HTML đặt ngoài SVG cảnh**, theo toạ độ màn hình 1920×1080. Các tham số `from`/`to`/`at` là **frame tính từ đầu cảnh** (`sec(giây)` để đổi từ giây).

| Component | Dùng khi |
|---|---|
| `SpeechBubble {from to text speaker x y tailX tailY maxWidth variant fontName bg}` | Nhân vật nói. `variant`: `speech` (nói), `think` (nghĩ, đuôi chấm tròn), `shout` (hét, rung), `whisper` (thì thầm, viền đứt). `x` là tâm ngang, `y` là MÉP DƯỚI bong bóng; `tailX/Y` là miệng nhân vật (tính bằng `toScreen`). Chữ hiện từng từ |
| `CaptionBox {from to text x y maxWidth bg fontName}` | Khung dẫn truyện vàng kiểu truyện tranh, góc trên trái (cổ tích, trinh thám ngôi thứ nhất) |
| `Subtitles {cues fontName size highlight bottom}` | Phụ đề lời dẫn. `VideoShell` đã tự thêm từ `kichban.json`, **không cần tự đặt** |
| `Tag {from to x y text arrow color bg}` | Nhãn giải thích có mũi tên `up/down/left/right`, ví dụ "NƯỚC TRIỀU RÚT" |
| `LowerThird {from to name title color}` | Giới thiệu nhân vật: "NGÔ QUYỀN / 898–944" |
| `TitleCard {title subtitle fontName color accent at size top}` | Tiêu đề hiện từng chữ, có mờ dần. `top` để neo lên phía trên |
| `Stamp {at text sub x y color rotate}` | Con dấu đỏ đóng xuống (năm, "TUYỆT MẬT"). Nên kết hợp với `shake` |

## Quy tắc bố cục chữ (đã rút ra từ thực tế)
- **Phụ đề chiếm 200px dưới cùng.** Không đặt bong bóng hay nhãn ở đó.
- **Không cho bong bóng trùng thời gian với phụ đề.** Sắp xếp nối tiếp nhau trong `kichban.json`.
- **Đuôi bong bóng phải ngắn và mập.** Đặt bong bóng cách miệng 250–450px theo phương ngang và 100–200px phía trên. Gốc đuôi tự dời về phía người nói. Nếu đuôi vẫn dài như cây que thì dời bong bóng lại gần hơn.
- Tối đa khoảng 12–14 từ mỗi bong bóng; thời lượng ≈ (số từ × 0,1s) + 2s.
- Bong bóng ở cảnh có máy quay chuyển động: tính `tailX/Y` theo từng frame bằng `toScreen(cam, …)`, và kẹp `x` trong khoảng [460, 1460] cho khỏi tràn khung.
- Font: phụ đề dùng `body` (Be Vietnam Pro); bong bóng dùng `comic` (Patrick Hand); thể loại khác lấy `G.fonts.bubble`.

## Karaoke (khi đã có giọng đọc + Whisper)
`Cue` có thể kèm `words: [{text, start, end}]` theo frame tuyệt đối, và `Subtitles` sẽ tô sáng từng từ. Hướng dẫn lấy mốc thời gian xem skill `giong-doc`.

## Phụ đề .srt cho YouTube
`npm run srt -- <slug>` (hoặc `npm run render -- <slug>` tự tạo kèm) sẽ ra `out/<slug>/<slug>.srt` UTF-8 có BOM. Thời gian được tính bằng đúng công thức của video, kể cả phần chồng chuyển cảnh.

## Phụ đề MỘT DÒNG (31/10/2026, theo yêu cầu người dùng)
Phụ đề trong video luôn hiện **1 dòng** để không che hình. Câu dài tự chia thành nhiều dòng ≤ 44 ký tự (`kit/dialogue/oneLine.ts`): ngắt ưu tiên sau dấu câu, các dòng dài gần bằng nhau, không để từ nối ("các", "của", "và"…) đứng cuối dòng. Mỗi dòng hiện đúng lúc giọng đọc tới từ đầu tiên của nó (mốc Whisper). Không cần làm gì trong video — `VideoShell` dùng sẵn. Đổi độ dài dòng: `<Subtitles maxChars={40} />`.
Viết lời vẫn viết câu bình thường; **đừng** tự xuống dòng hay cắt câu cho vừa.
