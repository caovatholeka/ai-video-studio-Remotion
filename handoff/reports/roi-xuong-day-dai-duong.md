# BÁO CÁO THI CÔNG VIDEO: roi-xuong-day-dai-duong

- **Chủ đề:** Điều gì sẽ xảy ra nếu con người rơi xuống đáy đại dương?
- **Thời lượng render thực tế:** 9 phút 53 giây (593.5 giây, 17.805 frames @ 30fps).
- **Mô típ:** `giai-thich` (Giải thích khoa học / hải dương học).
- **Giọng thuyết minh:** `Minh Đức` (tốc độ 1.05x, engine: VieNeu-TTS chạy trên GPU CUDA).
- **Host:** `bacSi` (Bác sĩ / Nhà khoa học hiện đại, áo blouse trắng).
- **Độ to chuẩn hóa:** -14 LUFS (đỉnh -5.02 dBTP).

---

## 1. Kết quả kiểm tra bằng công cụ tự động

### 1. Kiểm định nguồn (`npm run kiem-nguon`):
- 11 dòng nguồn khoa học (Wikipedia tiếng Việt, Wikipedia tiếng Anh về Rãnh Mariana, Vực thẳm Challenger, Pelagic zone, Hadal zone, Drowning, Hypothermia, Nitrogen Narcosis, Barotrauma, Pseudoliparis swirei, TMAO, Ocean exploration).
- **11 có link sống (HTTP 200)**.
- **Câu trích nguyên văn khớp: 22/22 (100%)**.
- Số trang bịa: 0; Ghi "từ trí nhớ": 0.
- Kết quả: `✔ Nguồn đạt.`

### 2. Kiểm tra phát âm TTS (`check_voice.py` qua Whisper):
- Tổng số câu kiểm tra: 36 câu trên 18 phân cảnh.
- **Tỉ lệ lỗi ký tự trung bình (CER): 0.017 (1.7%)**, nằm sâu dưới ngưỡng an toàn 0.05 (5%).
- Đã trích xuất và đồng bộ mốc thời gian từng từ (`cue.voice.words`) để in phụ đề karaoke tự động.

### 3. Cân bằng âm thanh (`npm run mix`):
- Đã render stem giọng và stem nhạc nền/hiệu ứng.
- **Chênh lệch giọng/nền thấp nhất: 12.0 dB** (vượt chuẩn tối thiểu ≥ 10 dB).
- **Trung vị chênh lệch: 22.3 dB**.
- Toàn bộ 36 câu đều đạt đánh giá `✔ rõ`, không bị nhạc nền hay âm thanh đè lời.

### 4. Tự soát hình (`npm run soat-hinh`):
- Kế hoạch ↔ Code: 3 thành phần kit lớn được nêu trong kế hoạch đều có mặt trong code, 0 thành phần thiếu sót.
- Đã xuất và kiểm tra `soat-16.png` (bảng 16 khung tổng thể) và `soat-khoanh-khac.png`.
- 6 khoảnh khắc đắt giá đều thể hiện rõ trạng thái TRƯỚC → SAU:
  1. `cau-hoi-mo-dau#0`: Mặt nước sáng rực rỡ → Người chìm dần vào bóng tối đại dương.
  2. `ap-suat-1000m#0`: Hai lá phổi căng tròn → Phổi co rút chỉ còn 1% thể tích dưới 100 atm.
  3. `phat-quang-sinh-hoc#0`: Bóng tối đen đặc → Đèn mồi nhử cá cần câu bừng sáng lân tinh.
  4. `ap-suat-1000-atm#0`: Lon kim loại nguyên vẹn → Bẹp dúm rúm ró dưới áp lực >1 tấn/cm².
  5. `ca-oc-mariana#0`: Đáy rãnh hoang vu → Cá ốc Mariana trong suốt như thạch lướt qua.
  6. `twist-kham-pha#0`: Bản đồ biển xanh → Vùng sương mù 80% dấu hỏi chấm chưa được khám phá.

---

## 2. ≥ 3 Điểm yếu còn lại (Tự đánh giá trung thực)

1. **Tỷ lệ khung hình ít chuyển động trong các cảnh tư liệu số liệu:**
   - Script `soat-hinh` ghi nhận 32% số giây gần đứng yên (trung vị chuyển động 1.41) ở các cảnh giải thích biểu đồ tĩnh (như cảnh `tang-nua-dem` hay `ap-suat-1000m`). Dù máy quay có lia nhẹ (`camKeys`), các bảng biểu đồ số liệu HUD vẫn có thể bổ sung thêm các hiệu ứng kim đồng hồ quét hoặc vạch sáng chạy liên tục để tăng sinh động.
2. **Hình ảnh thợ lặn / cơ thể người còn đơn giản dạng vector hình học:**
   - Cơ thể người rơi tự do ở Cảnh 2 và 3 được dựng bằng các khối hình học SVG cơ bản và khớp xoay, chưa có animation vẫy tay chân bơi lội mềm mại như rig Puppet chuyên sâu.
3. **Mô phỏng sinh vật biển sâu (mực khổng lồ, cá cần câu):**
   - Đã có cá cần câu và cá ốc Mariana bơi lượn với ánh sáng lân tinh, nhưng chưa dựng được xúc tu uốn lượn nhiều khớp của mực khổng lồ (Giant Squid) do bộ kit chưa có rig xúc tu mềm (tentacle procedural rig).

---

## 3. Danh mục tệp xuất xưởng

- **Video Full HD:** `out/roi-xuong-day-dai-duong/roi-xuong-day-dai-duong.mp4` (167 MB, 9 phút 53 giây)
- **Phụ đề tiếng Việt:** `out/roi-xuong-day-dai-duong/roi-xuong-day-dai-duong.srt`
- **Thumbnail YouTube:** `out/roi-xuong-day-dai-duong/roi-xuong-day-dai-duong-thumbnail.jpg`
- **Thông tin đăng YouTube:** `out/roi-xuong-day-dai-duong/roi-xuong-day-dai-duong-youtube.txt`
