# Sprite, pixel, 3D, rig

Kiểm tra ngày 29/10/2026.

| Tên | Có gì | Giấy phép | Lấy về | Công sức tích hợp |
|---|---|---|---|---|
| **Kenney 2D**: Toon Characters, Platformer Characters, Modular Characters, Animal Pack | PNG theo dáng; bộ Modular là các mảnh ghép | CC0 | **Không có link cố định** (link ký số, hết hạn sau một thời gian). Tải tay một lần rồi lưu vào repo | Thấp |
| **Kenney pixel**: Tiny Dungeon, 1-Bit Pack, Pixel Platformer | Ô tile và nhân vật 16–18px | CC0 | như trên | Thấp |
| **Universal LPC Spritesheet Generator** | Pixel 64×64, mỗi hàng 13 frame, 4 hướng. Hàng bắt đầu: spellcast 0, thrust 4, walk 8, slash 12, shoot 16, hurt 20, climb 21, idle 22, jump 26, sit 30, emote 34, run 38, combat 42 | Trộn nhiều giấy phép: CC0, CC-BY, CC-BY-SA, OGA-BY, GPL. Phải ghi nguồn **mọi** tác giả không phải CC0 (dùng CREDITS.csv) | Web generator → export PNG + credits; hoặc tự ghép lớp từ `spritesheets/` (repo khoảng 1,5GB) | Thấp–vừa |
| **Ninja Adventure** (itch.io) | Hơn 50 nhân vật 4 hướng, quái vật, chân dung | CC0 | Tải tay | Thấp. Hợp truyền thuyết phương Đông |
| **Quaternius** | 3D low-poly, thư viện hơn 120 animation | **Quaternius Asset License**: được dùng thương mại, không cần ghi nguồn, **cấm phân phối lại file gốc** (không đưa lên repo công khai) | itch.io hoặc trang chủ | Vừa |
| **KayKit** (Kay Lousberg) | 3D, đã rig, 133 animation | CC0 | itch.io; bản Adventurers 1.0 có trên GitHub | Vừa |
| **Mixamo** (Adobe) | Tự rig và có thư viện mocap | Miễn phí cho dùng thương mại (theo trích dẫn tìm kiếm của Adobe; trang FAQ không truy cập được) | Đăng nhập rồi tải tay; FBX phải đổi sang GLB | Vừa–cao |
| **VRM mẫu** (vrm-c) | Nhân vật anime 3D | VRM Public License. Seed-san cần ghi nguồn "VirtualCast, Inc." | raw.githubusercontent | Cao |
| **Rhubarb Lip Sync** v1.14.0 | Từ file âm thanh suy ra khẩu hình A–F, G, H, X (JSON `mouthCues`) | MIT | GitHub release, có bản Windows | Thấp |
| **Lottie** + `@remotion/lottie` | Animation vector dạng JSON | lottie-web MIT; file miễn phí trên LottieFiles theo Lottie Simple License | JSON | Thấp |
| **Rive** + `@remotion/rive` | Vector có rig | Runtime MIT; file trên marketplace là CC BY | .riv | Thấp–vừa |
| Spine | Animation xương 2D | **Mỗi người dùng phải mua giấy phép** | — | Không dùng |

## 3D trong Remotion
- `@remotion/three` → `<ThreeCanvas width height>`; `<Sequence layout="none">` nếu đặt bên trong.
- Khi render, `frameloop` luôn là `never`, nên phải animate theo `useCurrentFrame()` chứ không phải `useFrame`.
- Animation xương phải xác định theo frame: dùng `mixer.setTime(frame / fps)`, không dùng `update(dt)`.
- Cờ render: `--gl=angle` khi chạy trên máy có GPU; `swangle` nếu không có GPU. Chế độ angle có rò rỉ bộ nhớ, nên chia video 3D dài thành nhiều đoạn.

## Bẫy
- Mọi runtime có state (spring bone, state machine, `update(dt)`) đều **giật** khi Remotion render song song. Phải bake sẵn hoặc tính từ frame tuyệt đối.
- Rhubarb mặc định chỉ nhận dạng tiếng Anh. Với tiếng Việt dùng `-r phonetic` (kém chính xác hơn), truyền kèm kịch bản bằng `--dialogFile`, và đổi file sang WAV trước.
- Gợi ý cho người làm một mình: (1) Kenney 2D (CC0) kết hợp đổi miệng theo Rhubarb; (2) LPC chỉ chọn các lớp CC0/OGA-BY/CC-BY, cộng Ninja Adventure; (3) KayKit cộng animation qua `@remotion/three`.
