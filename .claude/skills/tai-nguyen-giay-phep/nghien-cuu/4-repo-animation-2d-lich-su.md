# Đánh giá danh sách repo "animation 2D lịch sử" (03/11/2026)

Nguồn danh sách: `tong_hop_repo_animation_2d_lich_su.txt` do agent tìm. Xét theo 4 điều kiện của repo này:
(1) xác định theo frame (Remotion render song song, không theo thứ tự),
(2) giấy phép dùng được cho kênh có kiếm tiền,
(3) hợp nét vẽ vector phẳng hiện có,
(4) model yếu dùng được mà không phải viết toán.

| Repo | Giấy phép (đã kiểm) | Kết luận | Lấy gì |
|---|---|---|---|
| Azgaar/Fantasy-Map-Generator | MIT | **Không tích hợp**: bản đồ giả tưởng, không phải địa lý thật | Ý tưởng kiểu vẽ: ký hiệu núi, đường bờ biển gạch nét → tự vẽ trên dữ liệu Natural Earth (B-021) |
| mewo2/terrain | MIT (là **JavaScript**, không phải Python như danh sách ghi) | Không tích hợp, cũng là địa hình giả | Kiểu nét mực đổ bóng núi |
| watabou/TownGeneratorOS | **GPL-3.0**, viết bằng Haxe | Không tích hợp: thành phố trung cổ châu Âu, giấy phép lây | Ý tưởng sơ đồ thành → tự làm sơ đồ thành Việt (Cổ Loa, Thăng Long) (B-026) |
| pixijs/pixijs | MIT | Không cần: thêm WebGL và chạy theo thời gian thực | Gợn nước, cờ bay làm bằng bộ lọc SVG `feTurbulence` + `feDisplacementMap`, tham số theo frame (B-024) |
| VincentGarreau/particles.js | MIT | **Loại**: chạy theo `requestAnimationFrame` + `Math.random`, phá quy tắc 1 | Hệ hạt viết lại dạng công thức đóng theo frame + `random(seed)` (B-025) |
| liabru/matter-js | MIT | Không tích hợp lúc này: vật lý tính tuần tự, phải tính sẵn cả cảnh | Mưa tên dùng quỹ đạo parabol công thức đóng là đủ (B-022). Cần đổ vỡ phức tạp mới xét lại |
| gl-transitions | MIT | Không tích hợp: cần WebGL trong render | Chuyển cảnh mực loang, giấy cháy, khói bằng mặt nạ SVG (B-023) |
| facebookresearch/AnimatedDrawings | MIT | **Loại**: cần Python + Docker, ra video raster, phải có tranh gốc. `Puppet`/`Actor` đã làm việc này theo frame | — |
| multiavatar/Multiavatar | giấy phép riêng (xem file LICENSE của repo) | Loại: mặt hiện đại, không hợp cổ trang. Đã có DiceBear + Open Peeps | — |
| Universal-LPC-Spritesheet | trộn CC0 / CC-BY / **CC-BY-SA** / OGA-BY / **GPL**; phải ghi tên mọi tác giả | Không dùng cho phong cách chính (pixel 64px lệch nét vector; ghi nguồn rất nặng) | Chỉ xét nếu làm series pixel riêng, và lọc chỉ tài sản CC0 |
| "synctoon" | **không tìm thấy repo** (link trong danh sách không trỏ tới project nào) | — | Nhép miệng đã có Rhubarb; cử chỉ theo nhịp đọc làm từ mốc từng từ của Whisper |
| 3b1b/manim | MIT | Không tích hợp: Python, renderer riêng, lệch phong cách | Ý tưởng **sa bàn** (mũi tên vẽ dần, gọng kìm, khối quân, chiến tuyến dịch chuyển) làm trong Remotion (B-021) |
| remotion | (đang dùng) | Giữ | — |
| motion-canvas | MIT | Không cần: trùng vai Remotion | — |
| Zulko/moviepy | MIT | Không cần: ffmpeg đã làm | — |
| Depth-Anything-V2 | **Small: Apache-2.0**; Base/Large/Giant: **CC-BY-NC-4.0 (cấm thương mại)** | Để sau (B-027): chỉ hợp kiểu "ảnh tư liệu 2.5D" với ảnh phạm vi công cộng; chỉ được dùng bản Small | Cần người dùng duyệt vì đổi chính sách "chỉ vẽ bằng code" |

## Kết luận
Không repo nào trong danh sách giải quyết được điểm yếu chính của các video Gemini làm: **ít khung, khung kiểu sân khấu xếp hàng, nhân vật nhỏ, chữ nhỏ** (KN-023). Thứ nâng chất lượng nhiều nhất là **mẫu khung dựng sẵn** (B-019) và **danh sách khung có cổng kiểm** (B-020), theo đúng hướng `Actor`: model chỉ khai báo, kit lo bố cục và toán.
Các repo trên chỉ dùng làm **ý tưởng** cho các thành phần B-021…B-026, tự viết lại theo frame trong kit.
