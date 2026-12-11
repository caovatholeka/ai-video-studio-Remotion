# Hồ sơ giấy phép: giọng thuyết minh "Thiện Minh" (VieNeu-TTS v3 Turbo)

Lưu ngày 2026-10-30 để làm bằng chứng nếu bị khiếu nại bản quyền hoặc Content ID.

## Nguồn của giọng
- Repo: https://github.com/pnnbao97/VieNeu-TTS, commit `04044e1b8f822f946bafb2c88b716459f4164152` (19/10/2026), SDK `vieneu 3.8.3`.
- Giọng nằm trong `src/vieneu/assets/voices_v3_turbo.json` (SHA-256 `e1f13cd2c2e0d29fdab5e15bfd7a30f3d7b768e6132bb43dd2b853f8efefdce9`), mục `"Thiện Minh"`: `Nam · Bắc · Phong cách kể chuyện`, `featured: 3` (giọng tác giả chọn đưa lên đầu).
- Model: https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo (bản lưu: `vieneu-v3-turbo-README-2026-10-30.md`).

## Giấy phép
- **Apache License 2.0** cho cả repo GitHub (`vieneu-LICENSE-apache-2.0.txt`) và gói model trên Hugging Face.
- Model card (FAQ) nói rõ:
  - "The license applies to **all** artifacts shipped here … and the bundled **preset-voice assets**."
  - "audio generated with them **may be used in commercial and monetized content** (voice-over, videos, products, services) — no additional license or fee."
  - "The speakers (or rightsholders) behind the shipped preset-voice assets granted appropriate rights and consent for … **AI training and synthetic speech generation**."

## Điểm cần biết (khe hở nhỏ về tài liệu)
Model card mô tả **SDK v3.7.1 với 23 giọng**, và **danh sách đó chưa có "Thiện Minh"**. Thiện Minh được thêm ở SDK 3.8.x, phát hành trong cùng repo GitHub, cùng giấy phép Apache 2.0. Câu khẳng định "người lồng tiếng đã đồng ý" trên card được viết cho bản 23 giọng. Nhiều khả năng tài liệu chỉ chưa cập nhật, nhưng chưa có văn bản nào nhắc đích danh Thiện Minh.
- Muốn chắc 100%: hỏi tác giả qua GitHub Issue (mẫu bên dưới), **hoặc** dùng giọng có tên trong card (gần nhất: **Thanh Bình**, nam, Bắc, kể chuyện).

Mẫu Issue (người dùng tự đăng tại https://github.com/pnnbao97/VieNeu-TTS/issues):
> Chào anh, em dùng VieNeu-TTS v3 Turbo (SDK 3.8.3) cho kênh YouTube có bật kiếm tiền. Model card xác nhận các giọng preset (23 giọng, SDK 3.7.1) được dùng thương mại và người lồng tiếng đã đồng ý. Cho em hỏi xác nhận này có áp dụng cho các giọng mới ở 3.8.x (ví dụ "Thiện Minh", "Thiền Tâm Đức", "Hải Đăng") không ạ? Em cảm ơn!

## Khi đăng YouTube
- Trang trợ giúp YouTube "Disclosing use of altered or synthetic content" (https://support.google.com/youtube/answer/14328491) yêu cầu khai báo khi dùng công cụ tạo **âm thanh** bằng AI. Ngoại lệ chỉ có "tự nhân bản giọng **của chính mình**", không gồm giọng TTS của người khác.
- **Khi tải video lên: bật mục "Nội dung bị thay đổi hoặc nội dung tổng hợp" (Altered or synthetic content).**
- YouTube ghi rõ: "Disclosing AI content alone won't limit a video's audience or impact its eligibility to earn money." Khai báo **không ảnh hưởng kiếm tiền**. Ngược lại, thường xuyên **không khai báo** có thể bị đình chỉ khỏi Chương trình Đối tác YouTube (YPP).
- Ghi nguồn (không bắt buộc với Apache 2.0 cho file âm thanh tạo ra, nhưng nên có) trong mô tả: `Giọng đọc: VieNeu-TTS (Apache-2.0) — github.com/pnnbao97/VieNeu-TTS`.
