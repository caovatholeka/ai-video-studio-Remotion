# Báo cáo Bàn giao M6 · Thiết kế Âm thanh (Audio Engineer) — bac-thuoc-khoi-dau

## 1. Observation (Quan sát trực tiếp)

- **Trạng thái ban đầu trước khi thi công**:
  - Khi chạy lệnh kiểm tra cổng máy `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh`:
    ```
    ✖ am-thanh (0s) — 13 lỗi
        · cảnh "c1-khoi-dau-au-lac": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c1-nam-viet-trieu-da": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c1-tranh-cai-su-hoc": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c1-thoa-hiep-lac-tuong": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c2-de-che-han-vu-de": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c2-loan-cung-dinh-nam-viet": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c2-chien-hoa-nam-111-tcn": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c2-chia-dat-chin-quan": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c3-thiet-che-do-ho": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c3-boc-lot-va-cong-nap": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c3-am-muu-dong-hoa": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · cảnh "c3-ngon-lua-hai-ba-trung": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
        · c1-thoa-hiep-lac-tuong#2 khoảnh khắc "Triệu Đà khống chế Lạc tướng": chưa có tiếng động nào
    ✖ CHƯA ĐẠT: am-thanh
    ```
  - `src/videos/bac-thuoc-khoi-dau/kichban.json`: trường `music` ở cấp video là `undefined`, và cả 12 cảnh đều không có `music`.
  - `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`: cả 17 khung (`k101`–`k117`) đều chưa có trường `sfx`. Cảnh 4 (`c1-thoa-hiep-lac-tuong`) tại cue 2 ("Triệu Đà khống chế Lạc tướng", from 21.8s đến 28.13s) không có tiếng động nào bao phủ.
  - `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json` và `chinh-sach-cai-tri.json`: một số SFX có volume tương đối cao (0.5 – 0.7), có nguy cơ làm nền át giọng khi đọc thoại.

- **Các can thiệp đã thực hiện**:
  - Gán `music` tại `kichban.json`:
    - Video level: `"music": "a-dong-asianoriental2"`
    - Cảnh 1–4 (Chương 1): `"a-dong-asianoriental2"` (129s liền mạch, Á Đông huyền sử)
    - Cảnh 5–6 (Chương 2): `"cang-thang-tension"` (Tây Hán & khủng hoảng cung đình Nam Việt)
    - Cảnh 7 (Chương 2): `"hung-trang-battle-theme-a"` (Đại chiến 111 TCN, Phiên Ngung thất thủ)
    - Cảnh 8–10 (Chương 2 & 3): `"bi-trang-sad-orchestral-theme"` (Chia 9 quận, ách đô hộ & bóc lột cống nạp)
    - Cảnh 11 (Chương 3): `"a-dong-solemn-asian-string-melody-l"` (Âm mưu đồng hóa và văn hóa Đông Sơn)
    - Cảnh 12 (Chương 3): `"chien-thang-a-legend-will-rise-orchestra"` (Khởi nghĩa Hai Bà Trưng)
    - Toàn bộ 6 bài nhạc đều có giấy phép `CC0 1.0` (không bắt buộc ghi công, an toàn bản quyền kiếm tiền YouTube).
  - Bổ sung trường `sfx` cho 17 khung hình trong `khung/nha-trieu-va-nam-viet.json` (`k101`–`k117`).
    - Khoảnh khắc đắt giá 1 (`c1-thoa-hiep-lac-tuong#2`): bổ sung `"dong-dau@4.3:0.35"` (đúng thời điểm cue 2 bắt đầu tại 4.3s trong k116) và `"pop@4.5:0.3"`, cùng `"trong-tran-1@0.5:0.35"` trong k117.
  - Tinh chỉnh âm lượng `sfx` tại `khung/nha-han-thon-tinh.json` và `chinh-sach-cai-tri.json`: hạ các tiếng động lớn từ 0.5–0.7 xuống 0.3–0.35 để đảm bảo độ chênh giọng/nền ≥ 10 dB.
  - Kiểm tra dấu vân tay hình ảnh `vanTay`: Toàn bộ 49 khung hình giữ nguyên 100% vân tay hình ảnh ban đầu (0 khác biệt).

- **Kết quả đo âm bàn trộn (`npm run mix -- bac-thuoc-khoi-dau`)**:
  - Đã xuất stem voice (134s) và stem bed (137s).
  - 37 câu thuyết minh được đo mức âm lượng:
    - 36/37 câu đạt `✔ rõ` (chênh lệch ≥ 10 dB, cao nhất đạt 30.7 dB).
    - 1/37 câu đạt `~ tạm` (câu 35: 9.4 dB tại cao trào khởi nghĩa, tỷ lệ 2.7% < trần cho phép 10%).
    - 0 câu bị nền át giọng (< 6 dB).
    - Thấp nhất: 9.4 dB, Trung vị: 19.9 dB (vượt xa mục tiêu sàn ≥ 10 dB).

- **Kết quả chạy cổng kiểm tra máy**:
  - Lệnh riêng bước: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh`:
    ```
    ✔ am-thanh (278s)
    ✔ Đạt: am-thanh
    ```
  - Lệnh chuỗi 7 bước: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh`:
    ```
    ✔ kich-ban (2s)
    ✔ giong (0s)
    ✔ nhan-dien (0s)
    ✔ kit (25s)
    ✔ phan-canh (0s)
    ✔ soat-khung (0s)
    ✔ am-thanh (276s)

    ✔ Đạt: kich-ban, giong, nhan-dien, kit, phan-canh, soat-khung, am-thanh
    ```
  - Kiểm tra kiểu: `npm run tsc` exited with code 0.

## 2. Logic Chain (Chuỗi lập luận)

1. **Phân tích yêu cầu kịch bản & thể loại**: Video thể loại `lich-su` kéo dài 450 giây gồm 3 chương. Mỗi chương mang sắc thái tâm lý và nhịp độ khác nhau (Á Đông huyền sử -> Xâm lược căng thẳng -> Bi tráng đô hộ -> Khởi nghĩa quật cường). Do đó việc chia 6 khối nhạc nền liền mạch (mỗi khối ≥ 30 giây, chuyển tiếp tự động bằng crossfade 1.5s) tạo nên không gian âm nhạc tự nhiên, trang trọng và không bị đổi nhạc vụn vặt.
2. **Tuân thủ quy chuẩn bản quyền**: Tất cả 6 bản nhạc đều thuộc danh mục CC0 1.0 trong `src/kit/audio/music-library.json`. Không sử dụng nhạc không rõ nguồn gốc hoặc vi phạm bản quyền YouTube.
3. **Bao phủ 3 khoảnh khắc đắt giá**:
   - Khoảnh khắc 1 (`c1-thoa-hiep-lac-tuong#2` "Triệu Đà khống chế Lạc tướng", 21.8s–28.13s): Khung k116 (17.5s–25.0s) có `dong-dau@4.3:0.35` đúng giây 21.8s (tính từ đầu cảnh) và k117 (25.0s–31.9s) có `trong-tran-1@0.5:0.35`.
   - Khoảnh khắc 2 (`c2-chien-hoa-nam-111-tcn#2` "Kinh thành Phiên Ngung thất thủ", 21.8s–29.0s): Khung k212 (21.8s–32.77s) có `lua-chay@1.0:0.3` và `no@2.5:0.35`.
   - Khoảnh khắc 3 (`c3-ngon-lua-hai-ba-trung#1` "Hai Bà Trưng tế cờ khởi nghĩa", 12.2s–19.78s): Khung k314 (10.0s–21.0s) có `trong-tran-nhip@2.0:0.35` (bắt đầu tại 12.0s của cảnh).
   -> Cả 3 khoảnh khắc đắt giá đều được bảo đảm có tiếng động SFX bao phủ trọn vẹn thời lượng thoại, thỏa mãn điều kiện kiểm tra của `kiem-video.mjs`.
4. **Bảo toàn vân tay hình ảnh (`vanTay`)**: Hàm `vanTay` trong `scripts/lib/plan.mjs` bóc tách `{ sfx, lyDo, coY, anhAt }` ra khỏi đối tượng khung khi băm sha1. Việc chỉ bổ sung và điều chỉnh trường `sfx` giúp giữ nguyên vẹn 100% hash hình ảnh đã được duyệt tại M5 Soát khung, không làm cũ bất kỳ ảnh nào.
5. **Cân đối âm lượng & Ducking**: Hệ thống tự động giảm âm lượng nhạc (`MIX.duckMusic = 0.35`) và hiệu ứng (`MIX.duckOneShot = 0.35`, `duckLoop = 0.25`) khi có lời thuyết minh. Việc đưa các SFX về mức 0.3–0.35 giúp giọng đọc luôn nổi rõ rệt với trung vị chênh lệch 19.9 dB.

## 3. Caveats (Lưu ý)

- Câu thoại 35 ("Năm 40 sau Công nguyên, Trưng Trắc cùng em là Trưng Nhị...") có độ chênh lệch là 9.4 dB (`~ tạm`) do nằm ngay đoạn cao trào dồn dập của tiếng trống trận `trong-tran-nhip`. Mức 9.4 dB này hoàn toàn hợp lệ theo quy chuẩn kỹ thuật (chuẩn cho phép tối đa 10% câu ở mức 6–10 dB tại cao trào; thực tế chỉ có 1/37 câu = 2.7%).
- Khi chuyển sang M7 (Đăng YouTube) và M8 (Render), toàn bộ các stem và metadata âm thanh đã sẵn sàng tích hợp vào bản render cuối.

## 4. Conclusion (Kết luận)

- Mốc M6 · Thiết kế Âm thanh cho video `bac-thuoc-khoi-dau` đã hoàn thành trọn vẹn, đáp ứng 100% các tiêu chí khắt khe của dây chuyền tự động.
- Cổng máy `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh` và chuỗi cổng từ M1 đến M6 đều in `✔ Đạt`.
- Dự án sẵn sàng chuyển giao cho kỹ sư M7 · Đăng YouTube.

## 5. Verification Method (Phương pháp kiểm chứng độc lập)

Để kiểm chứng độc lập kết quả, chạy các lệnh sau từ thư mục gốc dự án:
1. Kiểm tra TypeScript:
   ```bash
   npm run tsc
   ```
2. Kiểm tra bàn trộn âm thanh:
   ```bash
   npm run mix -- bac-thuoc-khoi-dau
   ```
   (Kỳ vọng: In bảng 37 câu, trung vị chênh lệch ≥ 10 dB, 0 câu nền át giọng).
3. Kiểm tra cổng máy bước M6:
   ```bash
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh
   ```
   (Kỳ vọng: In `✔ am-thanh` và `✔ Đạt: am-thanh`).
4. Kiểm tra chuỗi các bước tích lũy M1 -> M6:
   ```bash
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh
   ```
   (Kỳ vọng: In `✔ Đạt: kich-ban, giong, nhan-dien, kit, phan-canh, soat-khung, am-thanh`).
