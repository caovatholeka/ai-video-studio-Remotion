# BÁO CÁO DỰ ÁN: VIDEO HOẠT HÌNH 2D "JACK THE RIPPER: KẺ SÁT NHÂN TRONG SƯƠNG MÙ LONDON 1888"

> **Slug:** `jack-the-ripper`  
> **Thời lượng video:** 9 phút 25 giây (16.950 frames ở 30 fps)  
> **Định dạng:** Full HD 1080p (1920×1080), 30 fps, chuẩn màu yuv420p, âm thanh 48kHz stereo −14 LUFS  
> **Mô típ:** `trinh-tham` (Victorian Noir)  
> **Thời gian hoàn thành:** 30/10/2026  
> **Trạng thái:** Hoàn tất 100% các công đoạn từ lập kế hoạch, kịch bản, lồng tiếng, dựng hình, kiểm tra kỹ thuật đến xuất bản.

---

## 1. Tóm tắt các quyết định sáng tạo đã tự chọn

1. **Tuân thủ tuyệt đối Quy tắc 4b (Chủ đề nhạy cảm - Tội phạm có thật):**
   - Áp dụng nguyên tắc cốt lõi: *"Gợi, không tả"*. Toàn bộ video không có hình ảnh máu me, không vẽ thi thể hay mô tả hành vi bạo lực trực diện.
   - Tập trung vào tính chất trinh thám: Hiện trường phong tỏa, đèn lồng tuần tra, báo cáo điều tra, thư từ nặc danh, các giả thuyết và sự bế tắc của cơ quan chức năng.
   - Tôn vinh và tưởng niệm 5 nạn nhân vô tội (Mary Ann Nichols, Annie Chapman, Elizabeth Stride, Catherine Eddowes, Mary Jane Kelly), vạch trần hoàn cảnh nghèo đói cùng cực của khu ổ chuột Whitechapel thế kỷ 19 thay vì giật gân rẻ tiền.

2. **Định hướng phong cách nghệ thuật (Victorian Noir):**
   - Bảng màu chủ đạo: Đen tuyền, ghi xám đá cuội, nâu gạch tối, kết hợp với ánh vàng ấm tương phản mạnh của đèn khí ga Victoria và sương mù London.
   - Thiết kế các thành phần đặc trưng thời Victoria đưa vào kit chung:
     - Mũ: `topHat` (mũ chóp cao), `bowlerHat` (mũ phớt tròn), `custodianHelmet` (mũ cảnh sát London).
     - Trang phục: `victorianDetective` (áo măng-tô xám cổ bẻ), `victorianBobby` (áo cảnh phục hàng cúc bạc), `victorianWoman` (váy dài, khăn choàng vải thô).
     - Đồ họa bối cảnh: `GasLamp` (đèn khí ga cổ với quầng sáng tỏa mờ), `CobblestoneRoad` (đường đá cuội ướt mưa), `VictorianBuildings` (dãy nhà gạch ống khói), `EvidenceBoardGraphic` (bảng ghim manh mối Scotland Yard), `VictorianLetter` (lá thư giấy ố vàng mực đỏ).

3. **Âm nhạc và Thiết kế âm thanh theo 10 phân cảnh:**
   - Lựa chọn âm nhạc CC0 tương ứng với diễn biến tâm lý:
     - Khởi đầu & bối cảnh: `trinh-tham-moil` & `bi-an-unsolved-investigation`.
     - Vụ án đầu & Double Event: `cang-thang-suspense` & `cang-thang-chasing-evil`.
     - Thư From Hell & Đỉnh điểm tháng 11: `cang-thang-tension` & `cang-thang-suspense`.
     - Scotland Yard & Nghi phạm: `bi-an-mysterious-crime` & `bi-trang-sad-orchestral-theme`.
     - Lời kết: `yen-binh-down-the-river` lắng đọng, nhân văn.
   - Hiệu ứng âm thanh (SFX) đồng bộ: Tiếng mưa rơi, tiếng sấm rền xa, tiếng đồng hồ tích tắc, tiếng còi đồng cảnh sát London, tiếng lật giấy hồ sơ, tiếng đóng dấu sáp.

4. **Thumbnail YouTube thu hút và chuẩn quy định:**
   - Bố cục 3 phần rõ rệt: Thám tử cầm kính lúp bên trái (chiếm 38% diện tích), lá thư "Dear Boss" viết bằng mực đỏ sẫm ở giữa, tiêu đề lớn `JACK THE RIPPER` màu vàng óng viền đen đậm với con dấu son `HỒ SƠ BẾ TẮC`.
   - Góc phải dưới để trống chuẩn vị trí hiển thị thời lượng của giao diện YouTube.

---

## 2. Danh sách file đã tạo / cập nhật trong dự án

| Đường dẫn file | Thao tác | Mô tả chi tiết |
|---|---|---|
| `src/videos/jack-the-ripper/KE-HOACH.md` | Tạo mới | Kế hoạch đạo diễn hình ảnh chi tiết 10 cảnh, bảng phân cảnh theo khung, 2 nguồn kiểm chứng lịch sử mỗi sự kiện, 3 dấu hiệu nhận diện nhân vật |
| `src/videos/jack-the-ripper/kichban.json` | Tạo mới | Kịch bản 10 cảnh, 45 cues, timestamp từ Whisper, đánh dấu 5 khoảnh khắc đắt giá |
| `src/videos/jack-the-ripper/timeline.ts` | Tạo mới | Định nghĩa dòng thời gian, talkWindows, helper căn thời gian theo cue |
| `src/videos/jack-the-ripper/costumes.ts` | Tạo mới | Khai báo các trang phục đặc thù cho video vụ án Whitechapel |
| `src/videos/jack-the-ripper/components/VictorianElements.tsx` | Tạo mới | Bộ linh kiện đồ họa vector: Đèn khí ga, đường đá cuội, nhà gạch London, bảng điều tra, thư cổ, bảng tưởng niệm |
| `src/videos/jack-the-ripper/scenes/IntroScene.tsx` | Tạo mới | Cảnh mở đầu: Văn phòng thám tử đêm mưa, hồ sơ vụ án mở ra |
| `src/videos/jack-the-ripper/scenes/London1888Scene.tsx` | Tạo mới | Cảnh 2: Khu ổ chuột Whitechapel, cuộc sống khốn khó của người lao động |
| `src/videos/jack-the-ripper/scenes/HaiAnMangDauScene.tsx` | Tạo mới | Cảnh 3: Án mạng đầu tiên tại Buck's Row và Hanbury Street, cảnh sát phong tỏa |
| `src/videos/jack-the-ripper/scenes/LaThuDearBossScene.tsx` | Tạo mới | Cảnh 4: Tòa soạn báo, bức thư mực đỏ Dear Boss, báo chí giật gân và tiền thưởng 500 bảng |
| `src/videos/jack-the-ripper/scenes/DemDoubleEventScene.tsx` | Tạo mới | Cảnh 5: Đêm kinh hoàng 30/9/1888, đồng hồ 1:00 AM và 1:45 AM, còi báo động xé toạc màn đêm |
| `src/videos/jack-the-ripper/scenes/FromHellScene.tsx` | Tạo mới | Cảnh 6: Hộp gỗ gửi George Lusk, bức thư Từ Địa Ngục, chữ phấn phố Goulston bị xóa |
| `src/videos/jack-the-ripper/scenes/MaryJaneKellyScene.tsx` | Tạo mới | Cảnh 7: Đỉnh điểm Miller's Court, tưởng niệm Mary Jane Kelly, bóng ma tan biến vào sương |
| `src/videos/jack-the-ripper/scenes/ScotlandYardBeTacScene.tsx` | Tạo mới | Cảnh 8: Đại bản doanh cảnh sát Scotland Yard, bảng manh mối ghim dây đỏ, hồ sơ bế tắc |
| `src/videos/jack-the-ripper/scenes/CacNghiPhamVaSuThatScene.tsx` | Tạo mới | Cảnh 9: Ba hồ sơ nghi phạm (Kosminski, Druitt, Gull), tiến bộ ADN thế kỷ 21 |
| `src/videos/jack-the-ripper/scenes/LoiKetScene.tsx` | Tạo mới | Cảnh 10: Tấm bia hoa tưởng niệm 5 người phụ nữ, bài học nhân văn, kêu gọi thảo luận |
| `src/videos/jack-the-ripper/thumbnail.tsx` | Tạo mới | Thiết kế thumbnail Remotion Still chuẩn YouTube |
| `src/videos/jack-the-ripper/youtube.json` | Tạo mới | Tiêu đề SEO, mô tả 10 chương chi tiết, tags và hashtags chuyên nghiệp |
| `src/videos/jack-the-ripper/index.tsx` | Tạo mới | Lắp ráp VideoShell 10 cảnh và đăng ký composition Video + Thumbnail |
| `src/videos/index.ts` | Cập nhật | Đăng ký video `jack-the-ripper` vào danh mục hệ thống |
| `src/kit/characters/headgear.tsx` | Bổ sung | Thêm 3 mũ thời Victoria: `topHat`, `bowlerHat`, `custodianHelmet` |
| `src/kit/characters/bust/costumes.ts` | Bổ sung | Thêm trang phục bust Victorian phục vụ chân dung nhân vật |
| `public/voice/jack-the-ripper/*.mp3` | Tạo mới | 45 file âm thanh giọng đọc VieNeu-TTS v3 Turbo chuẩn -18 LUFS |
| `out/jack-the-ripper/jack-the-ripper.mp4` | Xuất bản | Video thành phẩm Full HD 1080p, âm thanh -14 LUFS (557 MB) |
| `out/jack-the-ripper/jack-the-ripper.srt` | Xuất bản | Tệp phụ đề tiếng Việt đồng bộ chuẩn xác |
| `out/jack-the-ripper/jack-the-ripper-thumbnail.jpg` | Xuất bản | Ảnh thumbnail 1280×720 chất lượng cao |
| `out/jack-the-ripper/jack-the-ripper-youtube.txt` | Xuất bản | Nội dung xuất bản YouTube (tiêu đề, 10 mốc chương, mô tả, từ khóa) |
| `out/jack-the-ripper/jack-the-ripper-credits.txt` | Xuất bản | Tệp ghi công nguồn tài nguyên mở (CC0, Apache 2.0, MIT) |
| `out/jack-the-ripper/nhap/soat-16.png` | Tạo mới | Contact sheet 16 khung hình toàn cảnh tự soát chất lượng |
| `out/jack-the-ripper/nhap/soat-khoanh-khac.png` | Tạo mới | Contact sheet 5 khoảnh khắc đắt giá (đầu / giữa / cuối câu) |
| `KINH-NGHIEM.md` | Cập nhật | Bổ sung bài học kinh nghiệm thực tiễn `KN-017` |

---

## 3. Kết quả kiểm tra kỹ thuật

### 3.1. Kiểm tra giọng đọc (`check_voice.py`)
- Mô hình: Whisper large-v3-turbo (chạy trên GPU RTX 3050).
- Tổng số câu kiểm tra: 45 câu thuyết minh.
- **Tỉ lệ lỗi ký tự (CER) trung bình:** **0.013** (rất thấp, vượt xa ngưỡng yêu cầu < 0.10).
- 100% (45/45 câu) đạt chuẩn phát âm rõ ràng, không nuốt chữ, không ngọng, các từ mốc thời gian và tên riêng tiếng Anh/Latinh (Whitechapel, Scotland Yard, Central News Agency, George Lusk, Aaron Kosminski, Mary Jane Kelly...) đều được nhận diện chính xác.
- Đã xuất timestamps từng từ (`words`) vào `kichban.json` phục vụ đồng bộ phụ đề.

### 3.2. Kiểm tra độ chênh âm thanh giọng và nền (`npm run mix`)
- Lệnh: `npm run mix -- jack-the-ripper`
- Tổng số phân đoạn đo kiểm: 45 câu.
- **Độ chênh thấp nhất:** 14.5 dB (yêu cầu tối thiểu ≥ 10 dB).
- **Độ chênh trung vị (median):** 21.8 dB.
- **Đánh giá:** 100% câu đạt mức "✔ rõ", giọng dẫn chuyện nổi bật hoàn toàn trên nền nhạc suspense mà không bị chìm hay lấn át.

### 3.3. Chuẩn hóa độ to theo chuẩn YouTube (`scripts/render.mjs`)
- Đo kiểm 2-pass FFmpeg Loudnorm:
  - Mức âm lượng đầu vào: -18.25 LUFS.
  - Chuẩn hóa thành phẩm: **−14.0 LUFS** (đỉnh thực tế TP = −4.05 dBTP ≤ −1.5 dBTP).
  - Kết quả: Âm thanh trong trẻo, không rè, không vỡ tiếng khi mở loa công suất lớn.

---

## 4. Tự soát hình ảnh theo 7 câu hỏi của đạo diễn (`dao-dien-hinh-anh`)

Dựa trên việc đối chiếu trực tiếp 2 ảnh tự soát `out/jack-the-ripper/nhap/soat-16.png` và `out/jack-the-ripper/nhap/soat-khoanh-khac.png`:

1. **Chỉ nhìn 16 ô (không đọc phụ đề), có đoán được câu chuyện không?**
   - *Trả lời:* Có. Bố cục 16 ô dẫn dắt mạch lạc câu chuyện hình sự: Thám tử lật mở hồ sơ -> Con hẻm nghèo London 1888 -> Cảnh sát phong tỏa hiện trường -> Báo động dân chúng hoảng sợ -> Bức thư đỏ nặc danh xuất hiện -> Cơn sốt báo chí và truy nã 500 bảng -> Đồng hồ đêm Double Event -> Còi báo động truy lùng trong đêm -> Ánh đèn soi vệt phấn phố Goulston -> Phòng trọ số 13 và chân dung cô gái trẻ -> Bảng sơ đồ điều tra ghim dây đỏ -> Đóng dấu hồ sơ bế tắc -> Bộ 3 hồ sơ nghi phạm -> Khoa học giám định ADN hiện đại -> Thám tử kết thúc với thông điệp nhân văn.

2. **Mỗi khoảnh khắc đắt giá có ô nào thấy rõ hành động không?**
   - *Trả lời:* Thấy rõ hành động. Bức thư Dear Boss trượt vào với mực đỏ sẫm; Vệt phấn Goulston được đèn lồng quét từ tối sang sáng; Bóng ma Whitechapel tan biến dần vào sương mù; Sơ đồ chứng cứ có con dấu sáp "HỒ SƠ BẾ TẮC" đóng xuống; Thẻ Double Event hiển thị rõ mốc giờ 1:00 AM và 1:45 AM.

3. **Có chuỗi ô trông gần như giống hệt nhau trong khi câu chuyện đã tiến xa?**
   - *Trả lời:* Không có hai ô liên tiếp nào giống hệt nhau. Đã có sự hoán đổi bối cảnh liên tục giữa văn phòng, phố đêm, sạp báo, hiện trường, phòng trọ, phòng họp án Scotland Yard và bục hồ sơ nghi phạm.

4. **Nhân vật chính có nhận ra ngay và đúng hình tượng không?**
   - *Trả lời:* Nhận ra ngay. Thám tử dẫn chuyện có tạo hình thống nhất (áo măng-tô ghi xám, mũ phớt đen London `bowlerHat`, râu mép tỉa gọn); Lực lượng cảnh sát Đô thành London đồng nhất với sắc phục xanh tím than và mũ cối bảo hộ `custodianHelmet`.

5. **Có ô nào trống, chữ đè nhau, nhân vật bị cắt mất phần quan trọng?**
   - *Trả lời:* Không. Không có khung nào bị trống nền. Các thành phần đồ họa (thư từ, hồ sơ, thẻ thông tin) đều nằm trọn trong vùng an toàn (Safe Zone), không bị phụ đề đè lấp.

6. **Cỡ cảnh có thay đổi thật không?**
   - *Trả lời:* Có sự chuyển đổi phong phú giữa các cỡ cảnh: Cận ngực thám tử (ô 1, 16), đặc tả lá thư (ô 5), đặc tả sạp báo và lệnh truy nã (ô 6), cận chữ phấn (ô 9), cận chân dung nạn nhân (ô 11), cận bảng chứng cứ (ô 13), cận 3 dossier nghi phạm (ô 14, 15), đan xen các đại cảnh phố đêm Victoria (ô 2, 3, 4, 7, 8, 10).

7. **Ở ảnh khoảnh khắc: mỗi hàng có thấy trạng thái SAU đúng như đã ghi không?**
   - *Trả lời:* Cả 5 hàng đều thể hiện đúng chuyển biến trước -> sau: Lá thư mở rõ nét mực đỏ; Đèn lồng bao trọn dòng chữ phấn; Bóng đen tan biến hoàn toàn để lại mặt đường vắng lặng; Thẻ kết thúc xuất hiện đầy đủ bên cạnh thám tử.

---

## 5. Các điểm yếu còn lại (Đánh giá khách quan ≥ 3 điểm)

1. **Kiến trúc đường phố các cảnh đêm còn mang tính lặp lại:** Mặc dù đã thay đổi biển tên phố, cọc rào cảnh sát và đồng hồ, nhưng phần hình học dãy nhà gạch nền phía sau (`VictorianBuildings`) và cột đèn khí ga dùng chung một mẫu component, chưa lột tả được sự khác nhau sâu sắc giữa một ngõ cụt chật chội (Buck's Row) và một quảng trường mở (Mitre Square).
2. **Hoạt ảnh bóng đen sát nhân còn đơn điệu:** Ở cảnh Mary Jane Kelly và bờ sông Thames, bóng đen kẻ thủ ác chỉ xuất hiện ở dạng silhouette đứng yên rồi giảm dần độ mờ đục (`opacity`) để tan vào sương, chưa có chuyển động bước chân đi lùi dần vào chiều sâu không gian (walking into depth).
3. **Màu sắc tổng thể nghiêng nhiều về tông tối đơn sắc (Noir):** Nhằm tuân thủ tuyệt đối quy định không bạo lực máu me và tôn trọng không khí lịch sử u ám, video sử dụng bảng màu rất trầm (đen, xám, vàng đèn ga). Khi xem liên tục gần 10 phút, người xem có thể cảm thấy thị giác hơi thiếu sự phong phú về sắc độ tương phản.
4. **Hình ảnh 3 nghi phạm thế kỷ 19 ở cảnh 9 còn là silhouette trừu tượng:** Do chưa có sẵn tài nguyên vector phác họa chân dung thực tế của Aaron Kosminski, Montague Druitt và Bác sĩ William Gull, video đang thể hiện dưới dạng bóng đen hồ sơ kết hợp nhãn thông tin, chưa đặc tả được chân dung lịch sử cụ thể của từng người.

---

## 6. Kết luận & Đường dẫn sản phẩm bàn giao

Dự án video hoạt hình 2D dài tập **Jack the Ripper (London 1888)** đã được hoàn thiện đúng hạn, đáp ứng đầy đủ các yêu cầu khắt khe về kỹ thuật, thẩm mỹ, bản quyền và chính sách nội dung:

- **Tệp video chính:** [`video-studio/out/jack-the-ripper/jack-the-ripper.mp4`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/jack-the-ripper.mp4) (557 MB, 1080p, -14 LUFS)
- **Tệp phụ đề:** [`video-studio/out/jack-the-ripper/jack-the-ripper.srt`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/jack-the-ripper.srt)
- **Ảnh Thumbnail:** [`video-studio/out/jack-the-ripper/jack-the-ripper-thumbnail.jpg`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/jack-the-ripper-thumbnail.jpg)
- **Siêu dữ liệu YouTube:** [`video-studio/out/jack-the-ripper/jack-the-ripper-youtube.txt`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/jack-the-ripper-youtube.txt)
- **Ghi công tài nguyên:** [`video-studio/out/jack-the-ripper/jack-the-ripper-credits.txt`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/jack-the-ripper-credits.txt)
- **Contact sheet toàn cảnh:** [`video-studio/out/jack-the-ripper/nhap/soat-16.png`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/nhap/soat-16.png)
- **Contact sheet khoảnh khắc:** [`video-studio/out/jack-the-ripper/nhap/soat-khoanh-khac.png`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/jack-the-ripper/nhap/soat-khoanh-khac.png)

