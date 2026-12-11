---
name: dang-youtube
description: Tự làm tiêu đề, mô tả (kèm chương tự tính), thẻ, hashtag và thumbnail YouTube cho một video, rồi xuất bộ file đăng (out/<slug>/<slug>-youtube.txt, out/<slug>/<slug>-thumbnail.jpg). Dùng khi hoàn thiện video hoặc khi người dùng cần tiêu đề hay thumbnail.
---

# Đăng YouTube: tiêu đề, mô tả, thumbnail

Đầu ra (tự tạo khi `npm run render -- <slug>`, hoặc riêng lẻ):
```bash
node scripts/youtube.mjs <slug>                                     # out/<slug>/<slug>-youtube.txt
npx remotion still Thumb-<slug> out/<slug>/<slug>-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667
```

## 1. `src/videos/<slug>/youtube.json`
```json
{
  "title": "≤ 70 ký tự hiển thị đủ; tối đa 100",
  "titleAlternatives": ["2 phương án để thử A/B"],
  "description": "2 câu đầu là móc câu (hiện trước nút 'Xem thêm') + 1 đoạn tóm tắt.",
  "tags": ["10–15 thẻ: từ khoá chính, tên nhân vật, địa danh, năm, thể loại"],
  "hashtags": ["#TừKhoá", "≤ 3"],
  "category": "Giáo dục"
}
```
**Tiêu đề:** dùng `titleFormulas` của mô típ (`src/kit/motifs.ts`).
- Từ khoá chính đặt đầu (tên sự kiện hoặc nhân vật).
- Thêm **1 yếu tố tò mò** (bẫy, bí mật, kết cục, con số).
- Không giật tít sai sự thật, không viết HOA toàn bộ.

**Mô tả** do `youtube.mjs` tự ghép:
- móc câu và tóm tắt;
- **chương** từ `title` của mỗi cảnh, tính theo thời gian thật, tự gộp chương < 10 giây (YouTube cần ≥ 3 chương, chương đầu 0:00);
- **nguồn** từ `kichban.json → sources`;
- **ghi công** từ `credits`, tự thêm nhạc CC BY;
- lời kêu gọi đăng ký và hashtag.

## 2. Thumbnail: `src/videos/<slug>/thumbnail.tsx` + export trong `index.tsx`
```tsx
export default { slug, component: Video, durationInFrames: total, kichban, thumbnail: TenThumbnail };
```
Dùng khuôn `kit/thumbnail/Thumbnail` (vẽ 1920×1080, xuất 1280×720). Mẫu: `src/videos/bach-dang/thumbnail.tsx`.

**Công thức** (theo `thumbnail` của mô típ):
- **1 chủ thể TO**, biểu cảm mạnh, chiếm 40–50% khung: `Bust` cận cảnh (`placeBust(x, vai, 0.8–0.9)`) giơ vũ khí, hoảng sợ, ngạc nhiên…
- **≤ 4 từ chữ LỚN**, 2 dòng, viền đen dày. Font mặc định `headline` (Oswald) vì dấu tiếng Việt gọn. **Không dùng Bangers cho chữ có dấu huyền hoặc ngã** (dấu bị vẽ quá to). Chữ **bổ sung** cho tiêu đề, không lặp nguyên văn.
- **1 điểm nhấn:** con dấu năm, vòng đỏ, mũi tên.
- Nền tối hơn chủ thể, vignette có sẵn. **Góc phải dưới để trống** vì YouTube đè thời lượng lên đó.
- Màu tương phản mạnh: vàng `#ffd23f` hoặc trắng trên nền đỏ, nâu, đen; tránh xanh lá trên nền đỏ.

**Kiểm tra:** mở `out/<slug>/<slug>-thumbnail.jpg` xem. Rồi xem bản thu nhỏ (cỡ điện thoại): `ffmpeg -i out/<slug>/<slug>-thumbnail.jpg -vf scale=320:180 out/<slug>/nhap/thumb-small.png`. Chữ phải còn đọc được, chủ thể phải còn nhận ra.

## 3. Khi đăng (đã in trong `-youtube.txt`)
- Tải `out/<slug>/<slug>.srt` làm phụ đề tiếng Việt.
- **Bật "Nội dung bị thay đổi hoặc tổng hợp"** (giọng AI). Không ảnh hưởng kiếm tiền; không bật có thể bị đình chỉ YPP.
- "Dành cho trẻ em": KHÔNG (trừ mô típ `thieu-nhi`).
- Lưu bộ file `out/<slug>/<slug>-*` làm bằng chứng nguồn gốc nếu bị Content ID.
