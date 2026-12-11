# Báo cáo Bàn giao (Handoff Report) — worker_m1_factchecker

## 1. Observation (Quan sát)
- **Tập tin kịch bản gốc**: `src/videos/ba-trieu-khoi-nghia/kichban.json` gồm 11 cảnh (`c1-loi-chao-va-hook` đến `c11-duc-ket-va-subscribe`), tổng cộng 39 câu (`cues`).
- **Tập tin nguồn sử liệu**: `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` mục `## 3. Nguồn` chứa 17 nguồn tư liệu chính thống có URL và trích dẫn nguyên văn (Bảo tàng Lịch sử Quốc gia, Cổng TTĐT Định Tân - Yên Định Thanh Hóa, Báo Văn hóa và Đời sống Thanh Hóa, Báo Điện tử Đảng Cộng sản, Wikipedia trích Đại Việt sử ký toàn thư).
- **Trạng thái ban đầu**:
  Lệnh `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` thất bại với thông báo lỗi:
  ```text
  > video-studio@1.0.0 kiem-video
  > node scripts/kiem-video.mjs ba-trieu-khoi-nghia --buoc=kich-ban

  ✖ kich-ban (2s) — 1 lỗi
      · chưa có kiem-chung.json (người kiểm chứng đối chiếu TỪNG câu với nguồn — skill day-chuyen M1)

  ✖ CHƯA ĐẠT: kich-ban
  ```
- **Tập tin tạo mới**: `src/videos/ba-trieu-khoi-nghia/kiem-chung.json` đối chiếu toàn bộ 39 câu với người viết là `worker_m1_scriptwriter` và người kiểm là `worker_m1_factchecker`.

## 2. Logic Chain (Chuỗi lập luận)
- *Bước 1 (Khảo sát kịch bản)*: Toàn bộ 11 cảnh trong `kichban.json` có 39 cues. Để đáp ứng yêu cầu M1 của dây chuyền tự động, người kiểm chứng phải đối chiếu độc lập từng câu, không bỏ sót bất kỳ câu nào.
- *Bước 2 (Phân loại & gán nguồn)*:
  - Các câu mang tính dẫn dắt, chào hỏi, gợi mở hook, cảm thán hoặc kêu gọi subscribe (`c1#0`, `c1#1`, `c1#2`, `c2#3`, `c4#1`, `c5#0`, `c6#0`, `c6#3`, `c7#0`, `c7#2`, `c7#3`, `c8#2`, `c8#3`, `c9#3`, `c11#0`, `c11#2`): phân loại là `"loai": "dan-chuyen"`, không bắt buộc trích nguồn.
  - Các câu mang thông tin lịch sử chính xác (năm 226, năm 248, quận Cửu Chân, núi Nưa, Bồ Điền, Lục Dận đem 8.000 quân, v.v.): phân loại là `"loai": "su-kien"`, gán chính xác URL có trong mục `## 3. Nguồn` của `KE-HOACH.md`.
  - Các câu truyền thuyết dân gian, lời sấm ca dao (câu ca "Hoành qua đương hổ dị, đối diện Bà Vương nan", hình tượng mặc áo giáp vàng cưỡi voi trắng, v.v.): phân loại là `"loai": "truyen-thuyet"`, gán đúng URL xác thực từ `KE-HOACH.md`.
- *Bước 3 (Thẩm định sự khác biệt giữa người viết và người kiểm)*: Đặt `"nguoiViet": "worker_m1_scriptwriter"`, `"nguoiKiem": "worker_m1_factchecker"` nhằm đảm bảo nguyên tắc kiểm chứng chéo độc lập theo quy tắc 2 của Đội trưởng (M1).
- *Bước 4 (Thực thi kiểm định tự động)*:
  Chạy lệnh `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` cho kết quả:
  ```text
  > video-studio@1.0.0 kiem-video
  > node scripts/kiem-video.mjs ba-trieu-khoi-nghia --buoc=kich-ban

  ✔ kich-ban (2s)

  ✔ Đạt: kich-ban
  ```
  Chạy kiểm tra kiểu `npm run tsc` cho kết quả:
  ```text
  > video-studio@1.0.0 tsc
  > tsc --noEmit -p .
  ```
  Không có lỗi nào phát sinh.

## 3. Caveats (Lưu ý)
- No caveats. Tất cả 39 câu trong kịch bản đều khớp từng ký tự với `kichban.json` và được đối chiếu với danh mục nguồn thực trong `KE-HOACH.md`.

## 4. Conclusion (Kết luận)
- Giai đoạn kiểm chứng lịch sử (Fact-checking) cho video `ba-trieu-khoi-nghia` đã hoàn thành xuất sắc, đúng yêu cầu quy trình M1 trong `.agents/skills/day-chuyen/SKILL.md`.
- Tập tin `src/videos/ba-trieu-khoi-nghia/kiem-chung.json` đã sẵn sàng, cổng kiểm định `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban` đạt 100%. Mốc M1 đủ điều kiện chuyển giao sang M2 (Tạo giọng thuyết minh).

## 5. Verification Method (Phương pháp xác minh)
Người kiểm tra độc lập có thể tái xác minh toàn bộ bằng các lệnh:
1. Kiểm tra cổng kịch bản:
   ```bash
   npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban
   ```
   Kỳ vọng: In ra `✔ Đạt: kich-ban`.
2. Kiểm tra tính toàn vẹn mã nguồn:
   ```bash
   npm run tsc
   ```
   Kỳ vọng: Không có lỗi TypeScript (exit code 0).
3. Kiểm tra file `src/videos/ba-trieu-khoi-nghia/kiem-chung.json`:
   - Xác nhận có 39 phần tử trong mảng `cau`.
   - Xác nhận `nguoiViet` ("worker_m1_scriptwriter") khác `nguoiKiem` ("worker_m1_factchecker").
   - Xác nhận mọi URL trong trường `nguon` đều xuất hiện trong `KE-HOACH.md`.
