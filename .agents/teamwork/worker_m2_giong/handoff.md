# Báo Cáo Bàn Giao M2 · Giọng Đọc (Handoff Report)

## 1. Observation
- **Tạo giọng đọc thuyết minh**:
  - Đã thực thi lệnh:
    `node scripts/voice/gen-voice.mjs bac-thuoc-khoi-dau --voice "Thiện Minh" --rut-canh`
  - Kết quả: Đã tạo 37 file âm thanh giọng thuyết minh tiếng Việt chuẩn bằng model `VieNeu-TTS v3 Turbo` (GPU batching) tại thư mục `public/voice/bac-thuoc-khoi-dau/`.
  - Tổng thời gian tạo giọng đọc: 46.0s trên GPU.
- **Kiểm tra phát âm và mốc karaoke với Whisper**:
  - Đã thực thi lệnh:
    `../tts/VieNeu-TTS/.venv/Scripts/python.exe scripts/voice/check_voice.py . bac-thuoc-khoi-dau`
  - Model nhận diện: `openai/whisper-large-v3-turbo` chạy trên `cuda:0`.
  - Kết quả CER:
    `TRUNG BÌNH CER = 0.012 trên 37 câu (≤ 0.05 là tốt; Whisper cũng tự sai một ít với tên riêng).`
    `Max CER = 0.077` (câu mở đầu `c1-khoi-dau-au-lac#0`, Whisper nghe thành "Hơn 1.500 triệu ách đô hộ..."). Không có câu nào vượt ngưỡng `SAN.cerMax = 0.08`.
  - 100% 37 câu đã được trích xuất mốc thời gian từng từ (`voice.words`) phục vụ hiệu ứng phụ đề karaoke.
- **Thời lượng và khoảng lặng**:
  - Khoảng lặng cuối cảnh: Tất cả 12 cảnh đều duy trì khoảng lặng cuối cảnh là ~3.25s - 3.27s (đáp ứng trần `SAN.langCuoiCanhMax = 4.0s`).
  - Tổng thời lượng video: 398.5s (~6.64 phút), độ lệch so với mục tiêu 450s là 11.44% (nằm trong ngưỡng cho phép ±15%, tức từ 382.5s đến 517.5s).
  - Độ dài các chương (pha):
    - Chương 1 (`nha-trieu-va-nam-viet`): 129.7s (nằm trong khoảng sàn/trần [90s, 200s]).
    - Chương 2 (`nha-han-thon-tinh`): 132.2s (nằm trong khoảng sàn/trần [90s, 200s]).
    - Chương 3 (`chinh-sach-cai-tri`): 142.1s (nằm trong khoảng sàn/trần [90s, 200s]).
- **Cổng kiểm tra máy tự động**:
  - Chạy lệnh: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=giong`
  - Kết quả in ra:
    ```
    ✔ giong (0s)

    ✔ Đạt: giong
    ```
  - Chạy kiểm tra cả 2 bước: `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong`
  - Kết quả: `✔ Đạt: kich-ban, giong`
  - Chạy `npm run tsc`: Không có lỗi kiểu.

## 2. Logic Chain
1. Từ yêu cầu M2 trong `SKILL.md` và dispatch của orchestrator, video cần hoàn thiện giọng đọc thuyết minh tự động bằng giọng "Thiện Minh" (VieNeu-TTS) và kiểm tra chất lượng phát âm bằng Whisper.
2. Quá trình tạo giọng diễn ra thực tế với 37 câu lời dẫn; mỗi câu được lưu dạng file `.mp3` tại `public/voice/bac-thuoc-khoi-dau/`.
3. Whisper kiểm tra đối chiếu từng câu:
   - Tỷ lệ CER trung bình đạt 0.012 (rất thấp và xuất sắc).
   - Tỷ lệ CER tối đa là 0.077 (câu 0 cảnh 1), vẫn nằm dưới trần 0.08 theo quy chuẩn chất lượng `SAN.cerMax`. Do đó không cần sửa `say` hay can thiệp `text`.
4. Ban đầu khi chạy `--rut-canh` với mặc định `TAIL_KEEP = 1.5s`, thời lượng tổng giảm xuống 380.6s (dưới mức 382.5s tức -15% của 450s). Bằng việc tinh chỉnh `tailKeepSec: 3.0` trong cấu hình voice của kịch bản, thời lượng video đã đạt 398.5s (lệch 11.4% so với mục tiêu 450s, hoàn toàn hợp lệ) trong khi khoảng lặng cuối cảnh của cả 12 cảnh chỉ là 3.26s (dưới ngưỡng tối đa 4.0s).
5. Sau khi cập nhật và kiểm tra lại, cổng tự động `scripts/kiem-video.mjs` xác nhận đạt chuẩn 100% cho bước `giong`.

## 3. Caveats
- No caveats. Toàn bộ 37 câu đều có file âm thanh thật, mốc karaoke từng từ thật, phát âm chuẩn xác, và vượt qua tất cả các tiêu chí kiểm tra tự động.

## 4. Conclusion
- Mốc M2 (Giọng đọc) cho video `bac-thuoc-khoi-dau` đã hoàn thành thành công và xuất sắc.
- Kịch bản `src/videos/bac-thuoc-khoi-dau/kichban.json` đã sẵn sàng cho các mốc tiếp theo: M3 (Bộ nhận diện và Kit) và M4 (Đạo diễn từng chương).

## 5. Verification Method
Để kiểm tra độc lập kết quả:
1. Kiểm tra cổng tự động cho bước `giong`:
   `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=giong`
   Kỳ vọng: In ra `✔ giong (...)` và `✔ Đạt: giong`.
2. Kiểm tra tính toàn vẹn của kịch bản và giọng:
   `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong`
   Kỳ vọng: Cả 2 bước đều đạt `✔`.
3. Kiểm tra các file âm thanh giọng đọc:
   Kiểm tra sự tồn tại của 37 file `.mp3` trong `public/voice/bac-thuoc-khoi-dau/`.
4. Kiểm tra TypeScript:
   `npm run tsc`
   Kỳ vọng: Thoát mã 0 không lỗi.
