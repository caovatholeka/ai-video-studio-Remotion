# Báo cáo Kiểm chứng Độc lập (M1 · Kịch bản) — bac-thuoc-khoi-dau

## 1. Observation
- `src/videos/bac-thuoc-khoi-dau/kichban.json` gồm 12 cảnh với tổng cộng 37 câu (cue):
  - Cảnh 1 (`c1-khoi-dau-au-lac`): 4 câu (cue 0..3)
  - Cảnh 2 (`c1-nam-viet-trieu-da`): 3 câu (cue 0..2)
  - Cảnh 3 (`c1-tranh-cai-su-hoc`): 3 câu (cue 0..2)
  - Cảnh 4 (`c1-thoa-hiep-lac-tuong`): 3 câu (cue 0..2)
  - Cảnh 5 (`c2-de-che-han-vu-de`): 3 câu (cue 0..2)
  - Cảnh 6 (`c2-loan-cung-dinh-nam-viet`): 3 câu (cue 0..2)
  - Cảnh 7 (`c2-chien-hoa-nam-111-tcn`): 3 câu (cue 0..2)
  - Cảnh 8 (`c2-chia-dat-chin-quan`): 3 câu (cue 0..2)
  - Cảnh 9 (`c3-thiet-che-do-ho`): 3 câu (cue 0..2)
  - Cảnh 10 (`c3-boc-lot-va-cong-nap`): 3 câu (cue 0..2)
  - Cảnh 11 (`c3-am-muu-dong-hoa`): 3 câu (cue 0..2)
  - Cảnh 12 (`c3-ngon-lua-hai-ba-trung`): 3 câu (cue 0..2)
- `src/videos/bac-thuoc-khoi-dau/KE-HOACH.md` chứa 15 dòng nguồn kiểm chứng hợp lệ, được xác nhận bởi lệnh `node scripts/kiem-nguon.mjs bac-thuoc-khoi-dau`:
  ```
  15 dòng nguồn · 15 có link · 0 link hỏng · câu trích khớp 15, không khớp 0 · số trang 0 · ghi "từ trí nhớ" 0
  ✔ Nguồn đạt.
  ```
- File `src/videos/bac-thuoc-khoi-dau/kiem-chung.json` ban đầu chưa tồn tại.
- Cổng máy `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban` yêu cầu:
  - `nguoiViet` và `nguoiKiem` phải là hai tên khác nhau.
  - Phải kiểm đủ 100% các câu có trong `kichban.json` (`s.id` và `cue`).
  - Text trong bảng kiểm phải khớp 100% với `c.text`.
  - Phân loại `loai` phải thuộc: `su-kien`, `truyen-thuyet`, `dan-chuyen`.
  - Nếu `loai` là `su-kien` hoặc `truyen-thuyet`, trường `nguon` phải là một URL có trong mục `## Nguồn` của `KE-HOACH.md`.
  - `ketQua` phải là `"dat"`.

## 2. Logic Chain
1. Thẩm định từng câu trong `kichban.json` theo đúng bản chất nội dung:
   - Câu dẫn cảm xúc, liên kết, triết lý mở/kết chương: phân loại `dan-chuyen` (4 câu: `c1-khoi-dau-au-lac#0`, `c3-boc-lot-va-cong-nap#0`, `c3-am-muu-dong-hoa#0`, `c3-am-muu-dong-hoa#2`).
   - Câu liên quan đến huyền tích nỏ thần: phân loại `truyen-thuyet` (1 câu: `c1-khoi-dau-au-lac#1`), gán nguồn bài viết Wikipedia về Khởi đầu thời kỳ Bắc thuộc lần 1.
   - Các câu còn lại nêu năm, địa danh, nhân vật, triều đại, chiến sự, thiết chế cai trị, số liệu dân cư: phân loại `su-kien` (32 câu), gán đúng URL tương ứng trong `KE-HOACH.md`.
2. Tạo file `src/videos/bac-thuoc-khoi-dau/kiem-chung.json`:
   - Ghi nhận `nguoiViet: "bien-kich-1"`, `nguoiKiem: "kiem-chung-1"`.
   - Danh sách `cau` gồm đủ 37 câu với cấu trúc chuẩn.
3. Chạy lệnh cổng `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban`:
   - Kết quả trả về:
     ```
     ✔ kich-ban (2s)

     ✔ Đạt: kich-ban
     ```
   - Không có bất kỳ cảnh báo hoặc lỗi nào.

## 3. Caveats
- Bảng kiểm chứng gắn chặt với nội dung text hiện tại của `kichban.json`. Nếu các mốc sau (như vai Đạo diễn hay Giọng đọc) có sửa đổi text trong `kichban.json`, file `kiem-chung.json` cần được đồng bộ lại text tương ứng để không bị cổng máy báo lỗi `lời đã đổi sau khi kiểm`.

## 4. Conclusion
- Đã thẩm định độc lập 100% các câu (37/37 câu) trong kịch bản `bac-thuoc-khoi-dau`.
- File `src/videos/bac-thuoc-khoi-dau/kiem-chung.json` đã hoàn thiện và đáp ứng đầy đủ quy tắc tính toàn vẹn và quy định của dự án.
- Mốc `M1 · Kịch bản` đã chính thức vượt qua cổng kiểm tra máy với trạng thái `✔ Đạt: kich-ban`.

## 5. Verification Method
- Lệnh kiểm chứng nguồn:
  `node scripts/kiem-nguon.mjs bac-thuoc-khoi-dau`
- Lệnh kiểm tra cổng kịch bản:
  `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban`
- Kiểm tra kiểu:
  `npm run tsc`
