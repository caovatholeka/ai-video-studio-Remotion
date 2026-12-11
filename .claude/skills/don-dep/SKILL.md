---
name: don-dep
description: Nơi lưu file xuất ra theo từng video (out/<slug>/ bàn giao, out/<slug>/nhap/ nháp) và cách dọn ảnh thử, ảnh ghép, stem đo mix, đoạn render thử, file tạm Remotion cho nhẹ máy. Dùng khi người dùng nói "dọn", "xoá ảnh thừa", "máy nặng/đầy ổ", sau khi một video đã được duyệt hoặc đã đăng, và mỗi khi cần biết lưu ảnh/video kiểm tra vào đâu.
---

# Nơi lưu file và dọn dẹp

## 1. Quy ước lưu (mọi agent phải theo)
| Loại | Lưu ở | Ví dụ |
|---|---|---|
| **Bàn giao** (để đăng YouTube) | `out/<slug>/` | `<slug>.mp4`, `.srt`, `-thumbnail.jpg`, `-youtube.txt`, `-credits.txt` |
| **Nháp** của một video (xoá được bất cứ lúc nào, tạo lại được) | `out/<slug>/nhap/` | ảnh tĩnh kiểm tra, ảnh ghép 16 khung, `mix/` (stem đo mix), `<slug>-doan.mp4` (render thử `--frames`), `voice-samples/`, `seq/` |
| **Nháp** không thuộc video nào | `out/_chung/nhap/` | ảnh catalog, demo kit |
| Mã nguồn, kịch bản, kế hoạch | `src/videos/<slug>/` | **không** để ảnh/video ở đây: Remotion Studio theo dõi thư mục `src`, file nặng làm Studio chậm |
| Giọng đọc | `public/voice/<slug>/` | do `gen-voice` quản lý (tự xoá câu cũ khi đọc lại) |

- Các script (`render`, `srt`, `youtube`, `mix`, `voice --samples`) đã tự ghi đúng chỗ, đường dẫn chung ở `scripts/paths.mjs`.
- Ảnh tự xuất thì ghi thẳng vào nháp: `npx remotion still Video-<slug> out/<slug>/nhap/f120.png --frame=120`.
- **Không đặt file lẻ ở thẳng `out/`.** Nếu đã có (định dạng cũ, hoặc do nút Render của Studio), chạy `npm run don-dep -- --sap-xep` để chuyển vào đúng thư mục video (chỉ di chuyển, không xoá).

## 2. Dọn dẹp
```bash
npm run don-dep                          # CHỈ BÁO CÁO: dung lượng bàn giao/nháp từng video, file tạm, giọng mồ côi
npm run don-dep -- --sap-xep             # chuyển file lẻ ở out/ vào out/<slug>/…
npm run don-dep -- <slug> --xoa          # xoá nháp của một video
npm run don-dep -- --xoa                 # xoá nháp mọi video + out/.voice-tmp + *.tmp.mp4 + thư mục tạm Remotion cũ hơn 2 giờ
npm run don-dep -- <slug> --xoa-mp4      # xoá thêm file .mp4 bàn giao của video đó
```

**Được xoá không cần hỏi** (khi người dùng đã bảo "dọn"): nháp và file tạm, vì đều tạo lại được.

**Phải hỏi người dùng trước:**
- `--xoa-mp4`: chỉ khi người dùng xác nhận video **đã đăng hoặc đã lưu ở chỗ khác**. File `.srt`, thumbnail, `youtube.txt`, credits luôn được giữ (nhẹ, làm bằng chứng nguồn gốc khi bị Content ID).
- Thư mục `public/voice/<x>` mà script báo "không video nào dùng": script không tự xoá. Hỏi rồi xoá tay. Chú ý một video có thể dùng giọng của video khác (ví dụ `thanh-gioong-v2` dùng `voice/thanh-gioong`).
- Xoá cả một video: **dùng `npm run don-dep -- <slug> --xoa-video`** (xoá `src/videos/<slug>`, gỡ dòng đăng ký trong `src/videos/index.ts`, `public/voice/<slug>`, `out/<slug>`). **Đừng xoá tay thư mục** `src/videos/<slug>`: dòng đăng ký còn lại sẽ làm Studio và mọi lệnh render báo lỗi.

**Không bao giờ xoá:** `src/kit`, `public/music`, `public/sfx`, `licenses/`, `KINH-NGHIEM.md`, `kit-backlog.md`, `handoff/`.

## 3. Khi nào dọn
- **Mọi video khi làm xong bắt buộc phải dọn (KN-030):** Dây chuyền tự động (mốc M10) hoặc vai 7 sau khi render và xuất báo cáo xong **BẮT BUỘC PHẢI CHẠY** `npm run don-dep -- <slug> --xoa` để xoá sạch toàn bộ thư mục nháp `out/<slug>/nhap/` (ảnh thử, stem mix...). Tuyệt đối không để lại rác nháp hàng trăm MB sau khi đã bàn giao sản phẩm.
- Sau khi người dùng **duyệt** video: `npm run don-dep -- <slug> --xoa` (nếu chưa dọn). Báo lại số MB đã giải phóng.
- Người dùng than máy nặng hoặc đầy ổ: chạy báo cáo trước, đưa bảng cho người dùng, rồi xoá nháp và file tạm (`npm run don-dep -- --xoa`). Hỏi riêng về các mp4 lớn.

## 4. Thứ nặng nhất (để biết dọn gì có lợi)
- Video bàn giao khoảng 200 MB / 3 phút (1080p).
- Stem đo mix (`nhap/mix`) khoảng 30–60 MB mỗi video.
- Ảnh tĩnh 1080p khoảng 2 MB mỗi ảnh.
- Thư mục tạm Remotion (`%TEMP%\remotion-*`) có thể vài trăm MB sau nhiều lần render.
- `public/music` (khoảng 220 MB) là kho dùng chung: **giữ**.
