# Kokoro cho giọng đọc tiếng Anh

- Model: `hexgrad/Kokoro-82M`, v1.0.
- Model card và giấy phép trọng số: https://huggingface.co/hexgrad/Kokoro-82M — Apache-2.0, cho phép dùng thương mại.
- Thư viện suy luận: https://github.com/hexgrad/kokoro — Apache-2.0; môi trường đang dùng `kokoro==0.9.4`.
- Danh sách giọng: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md — `af_heart` (Anh Mỹ), `bf_emma` (Anh Anh).
- Cài trong `../tts/Kokoro-TTS/.venv`, tách khỏi VieNeu. Model tải vào bộ nhớ đệm `../tts/.cache/huggingface` khi chạy lần đầu.
- Khi dùng trong video, ghi `Giọng đọc tiếng Anh: Kokoro-82M (Apache-2.0)` vào `credits`.

Đã thử ngày 17/11/2026: một câu Anh Mỹ được tạo thành MP3 và Whisper nghe lại khớp nguyên văn (CER 0,000). Giọng Anh Anh được thử riêng trong `out/tts-en-smoke/nhap/voice-samples/`.
