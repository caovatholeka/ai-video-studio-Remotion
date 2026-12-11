---
name: giong-doc
description: Tạo giọng thuyết minh tiếng Việt (VieNeu-TTS) hoặc tiếng Anh Mỹ/Anh (Kokoro) trên máy cho từng câu trong kịch bản, căn phụ đề theo độ dài giọng thật, kiểm tra phát âm bằng Whisper, làm phụ đề karaoke, chọn giọng và chỉnh tốc độ. Cũng hướng dẫn nhép miệng (Rhubarb) và cài lại môi trường TTS. Dùng khi cần lời đọc, đổi ngôn ngữ/giọng, sửa câu đọc sai, hoặc phụ đề lệch giọng.
---

# Giọng thuyết minh (TTS chạy trên máy)

## Đã cài sẵn (thư mục `../tts/` cạnh repo; xoá thư mục đó là gỡ sạch)
| Model | Giấy phép | Dùng cho kênh kiếm tiền? | Ghi chú |
|---|---|---|---|
| **VieNeu-TTS v3 Turbo** (mặc định) | Apache-2.0; model card cho phép nội dung kiếm tiền, giọng mẫu có ủy quyền | **Có** | 25 giọng Việt (Bắc, Trung, Nam), 48 kHz, nhân bản giọng từ 3–8s ghi âm |
| **Kokoro-82M** (tiếng Anh) | Apache-2.0; xem `licenses/GIONG-DOC-KOKORO.md` | **Có** | Giọng Anh Mỹ/Anh Anh, 24 kHz; cài riêng trong `../tts/Kokoro-TTS/.venv` |
| OmniVoice (k2-fsa) | Code Apache-2.0, **trọng số CC-BY-NC** | **KHÔNG** | Chỉ để so sánh hoặc dùng cá nhân |
| Whisper large-v3-turbo | MIT | Có | Dùng để KIỂM TRA giọng và lấy mốc thời gian từng từ |

**Giọng mặc định của kênh: Thiện Minh** (người dùng đã duyệt 30/10/2026). Hồ sơ giấy phép: `licenses/GIONG-DOC-THIEN-MINH.md`.
**Khi đăng YouTube phải bật "Nội dung bị thay đổi/tổng hợp"** (giọng AI). Khai báo không ảnh hưởng kiếm tiền; không khai báo có thể bị đình chỉ YPP.
Ghi nguồn giọng vào `credits` của kịch bản: `Giọng đọc: VieNeu-TTS … (Apache-2.0)`.

Cấu hình: `voice.config.json` (đường dẫn Python TTS, giọng mặc định, khoảng nghỉ, độ to).

## Video tiếng Anh
Viết `cue.text` và phụ đề bằng tiếng Anh, rồi đặt `"language": "en-US"` hoặc `"en-GB"` ở gốc `kichban.json`. Chạy `node scripts/voice/gen-voice.mjs <slug>`: engine tự chọn Kokoro, giọng mặc định `am_michael` (Mỹ) hoặc `bf_emma` (Anh). Flow video AI dùng cố định `am_michael` cho bản Anh Mỹ; khi làm lại dự án đã lưu giọng khác, dùng `--voice am_michael` để tạo giọng theo lựa chọn mới. Ngoài flow có thể chọn giọng khác bằng `--voice` hoặc nghe thử với `--samples "am_michael,af_heart"`. Lệnh TTS đọc `cue.text`/`cue.say` theo ngôn ngữ đã đặt; lệnh không dịch nội dung.

Chạy `check_voice.py` như quy trình bên dưới: script tự chọn `en` cho Whisper và vẫn ghi mốc từ để làm karaoke. Kokoro không có nhân bản giọng qua `ref_audio`; dùng giọng preset. `voice.config.json` chứa đường dẫn Python riêng cho engine Kokoro. Lần đầu tạo giọng sẽ tải model về `../tts/.cache/huggingface`; những lần sau dùng cache. Ghi `Giọng đọc tiếng Anh: Kokoro-82M (Apache-2.0)` vào `credits`.
Nếu máy chưa có Kokoro, chạy `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/voice/install-kokoro.ps1` tại gốc repo.
Máy người dùng (RTX 3060 12GB, i5-13400F) đã đo: **nạp model ~18s, mỗi câu 4–5s giọng tạo mất ~0,5s** (nhanh ~10× thời gian thực). Video 1 phút (12 câu) mất ~25s, phần lớn là nạp model.

## Quy trình chuẩn
```bash
# 1. Đọc thử nhiều giọng để người dùng chọn (câu đầu tiên của kịch bản) → out/<slug>/nhap/voice-samples/*.mp3
node scripts/voice/gen-voice.mjs <slug> --samples "Thiện Minh,Thiền Tâm Đức,Thanh Bình,Ngọc Linh,Mai Anh"
# 2. Tạo giọng cả video + căn thời gian (ghi vào kichban.json)
node scripts/voice/gen-voice.mjs <slug> --voice "Thiện Minh"
# 3. Kiểm tra phát âm + lấy mốc từng từ (karaoke) — chạy bằng Python TTS:
cd ../tts && source env.sh && VieNeu-TTS/.venv/Scripts/python.exe ../video-studio/scripts/voice/check_voice.py "<đường-dẫn-video-studio>" <slug>
# 4. Xuất video (giọng + hiệu ứng tự nhỏ đi khi có lời + chuẩn hoá −14 LUFS)
npm run render -- <slug>
```

## `gen-voice.mjs` làm gì
- **Khoảng lặng cuối cảnh** (KN-023): cảnh còn > 4 giây không lời ở cuối thì gen-voice báo; chạy lại với `--rut-canh` để chỉ giữ 1,5 giây (cố ý để lặng thì bỏ qua).
- Mỗi `cue` trong `kichban.json` là một câu. Câu **đọc** = `cue.say` nếu có, nếu không thì lấy `cue.text` và **tự đọc số thành chữ** (`scripts/voice/vi-text.mjs`: 938 → "chín trăm ba mươi tám", 21 → "hai mươi mốt", 1005 → "một nghìn không trăm linh năm", 25% → "hai mươi lăm phần trăm"). Phụ đề vẫn giữ chữ số.
- File: `public/voice/<slug>/<hash>.mp3`, tên file băm theo (giọng, tốc độ, câu đọc). **Sửa câu nào chỉ tạo lại câu đó.**
- Xử lý: cắt khoảng lặng hai đầu, chỉnh tốc độ (`--speed`, dùng ffmpeg atempo, giữ cao độ), chuẩn hoá −18 LUFS.
- Ghi `cue.voice = { file, duration }` và **căn thời gian**:
  - câu bắt đầu ở mốc đã định (`from`), lùi lại nếu câu trước chưa đọc xong (nghỉ ≥ 0,3s);
  - `to = from + độ dài + 0,25s`;
  - lời tràn quá cảnh thì **kéo dài cảnh** (`durationInFrames`);
  - cảnh báo nếu câu bị lùi hơn 0,3s (hình có thể lệch lời) hoặc trùng bong bóng thoại.
- Tham số: `--voice`, `--speed 1.08`, `--force` (tạo lại hết), `--no-retime`, `--engine omnivoice` (KHÔNG dùng cho kênh kiếm tiền).
- Cấu hình riêng cho video: `"voice": {"voice": "Thiện Minh", "speed": 1.0}` trong `kichban.json` (gen-voice tự ghi lại).
- **Tốc độ:** có GPU NVIDIA thì worker tự **đọc theo lô** (16 câu cùng giọng một lượt, log ghi "GPU, đọc theo lô"): nhanh khoảng 3 lần so với đọc từng câu (RTX 3060: khoảng 50 giây giọng trong 2 giây). Nạp model mất 20–40 giây mỗi lần chạy, nên **gom sửa nhiều câu rồi chạy một lần**, đừng chạy lại cho từng câu. Không có GPU thì tự chạy từng câu trên CPU (chậm hơn khoảng 25 lần).
- **Tên riêng tiếng nước ngoài** (Whitechapel, Scotland Yard…): giọng Việt đọc theo kiểu Việt hoá và Whisper nghe ra sai chính tả. Viết `say` theo cách đọc mong muốn (vd `"say": "… khu Uýt-chá-pồ …"`), giữ `text` đúng chính tả cho phụ đề; tên quá khó thì nói vòng ("khu phố nghèo phía đông London").

## Giọng VieNeu v3 Turbo (25 giọng)
- **Nam Bắc kể chuyện:** Thiện Minh, Thiền Tâm Đức, Thanh Bình.
- **Nam Bắc tự nhiên:** Hải Đăng, Phạm Tuyên, Xuân Vĩnh, Quốc Tuấn, Adam bựa (hài).
- **Nam Bắc tin tức:** Minh Đức.
- **Nữ Bắc:** Ngọc Linh (kể chuyện), Mai Anh (tin tức), Trúc Ly, Ngọc Huyền, Đoan Trang, Quỳnh Anh (đọc truyện).
- **Miền Trung:** Quang Sơn (nam), Ngọc Trân (nữ).
- **Miền Nam:** Thái Sơn (nam, kể chuyện), Minh Triết (nam, tin tức), Đức Trí (nam, đọc truyện), Adam; Thục Đoan, Mỹ Duyên, Kim Thanh (nữ), Thùy Dung (nữ, tin tức).

Gợi ý theo thể loại:
- Lịch sử: Thiện Minh hoặc Thanh Bình.
- Cổ tích, thiếu nhi: Ngọc Linh hoặc Quỳnh Anh.
- Kinh dị: Thiền Tâm Đức (trầm), tốc độ 0,95.
- Giải thích, top 10: Minh Đức hoặc Mai Anh, tốc độ 1,05.
- Hài: Adam bựa.

Nhân bản giọng người dùng: thêm `"ref_audio": "voice-ref/toi.wav"` (3–8s, thu sạch) vào `"voice"` của kịch bản. **Chỉ nhân bản giọng của chính người dùng hoặc người đã đồng ý.**

## Kiểm tra phát âm (agent KHÔNG nghe được)
`check_voice.py` cho Whisper nghe lại từng câu rồi so với câu đọc. Kết quả:
- **CER** (tỉ lệ lỗi ký tự) cho từng câu: ≤ 0,05 là tốt. Câu > 0,08 thì nghe lại hoặc tạo lại. Tên riêng (Hoằng Tháo, Cổ Loa) Whisper hay tự nghe sai, nên CER cao ở câu có tên riêng chưa chắc là TTS sai.
- **Mốc thời gian từng từ** ghi vào `cue.voice.words`. `timeline.ts` dùng chúng làm **karaoke**: chữ trên phụ đề sáng dần theo giọng, khớp theo tỉ lệ ký tự nên vẫn đúng khi phụ đề là "938" còn giọng đọc là chữ.
Sửa câu đọc sai: thêm `"say"` viết theo cách đọc (ví dụ tên nước ngoài phiên âm), rồi chạy lại `gen-voice`.
Tạo lại riêng câu lỗi (lần đọc khác, vì TTS có ngẫu nhiên): `gen-voice.mjs <slug> --redo battle#1,ending#0`.

**Bài học từ video Bạch Đằng (đọc trước khi tin cờ ⚠):**
- **Whisper bịa câu** ("Hãy subscribe cho kênh…") với đoạn ngắn hoặc cắt sát, xảy ra ngẫu nhiên. `check_voice.py` đã tự nghe 2 lần (đệm 0,5s và không đệm) và lấy lần khớp nhất. CER > 0,5 gần như chắc là ảo giác, không phải giọng hỏng. Muốn chắc thì xem phổ âm: `ffmpeg -i f.mp3 -lavfi showspectrumpic=s=800x240 out/<slug>/nhap/x.png` (thấy cụm âm tiết, hoạ âm rõ là có giọng).
- **Giọng Bắc: x=s, tr=ch, r=d=gi.** Whisper viết "Sương Vương", "nước chiều" dù đọc đúng. CER chính (`cer`) đã quy đổi theo giọng Bắc; `cer_chinh_ta` là so nguyên văn.
- **Năm dưới 1000** (938, 939): Whisper hay viết thành 1939. Kiểm tra độ dài từ trong `voice.words`: 6 âm tiết khoảng 1,1–1,3s là đọc đúng "chín trăm ba mươi chín".
- Tên riêng Hán Việt (Hoằng → "Hoàng") Whisper hay viết sai. Chỉ tạo lại khi nhiều câu cùng sai một chỗ.

## Khi phụ đề/hình lệch giọng
- Chạy lại `gen-voice` (căn lại `from`/`to`).
- Sự kiện hình gắn với lời: trong code cảnh dùng `sec(getScene(id).cues[i].from)` thay vì số cứng.
- Hiệu ứng âm thanh tự giảm khi có lời (ducking: loop ×0,45, tiếng một lần ×0,7, xem `DUCK` trong `kit/audio/sfx.tsx`).

## Nhép miệng (khi nhân vật có lồng tiếng)
Rhubarb Lip Sync (MIT): `rhubarb -r phonetic -f json --dialogFile text.txt voice.wav` (**tiếng Việt bắt buộc `-r phonetic`**). Đổi `mouthCues` sang mặt Open Peeps: X/A → `Calm`, B/C → `Explaining`, D/E → `SmileTeeth`/`Awe`, rồi truyền theo frame vào `face`.

## Cài lại môi trường TTS (nếu mất)
`../tts/install.sh` cài 2 môi trường riêng (VieNeu cần transformers 4.57.6, OmniVoice cần ≥ 5.3, nên không chung được). PyTorch 2.8 + CUDA 12.6. Mọi bộ nhớ đệm nằm trong `../tts/.cache` (xem `../tts/env.sh`). Tổng dung lượng khoảng 10GB.
