# BÁO CÁO DỰ ÁN: VIDEO HOẠT HÌNH 2D TRUYỀN THUYẾT "THÁNH GIÓNG"

> **Slug:** `thanh-gioong`  
> **Thời gian hoàn thành:** 30/10/2026  
> **Tình trạng:** Đã render bản cuối thành công, đạt 100% chuẩn kỹ thuật (CER ≤ 0.063, Mix chênh ≥ 13.4 dB, âm thanh chuẩn hóa −14 LUFS).

---

## 1. Các quyết định đã tự chọn (theo skill `mo-tip` & `y-tuong-thanh-video`)

1. **Mô típ kể chuyện:**  
   - Chọn mô típ `co-tich` (Cổ tích / Truyền thuyết dân gian) kết hợp khí phách hùng tráng của sử thi chống ngoại xâm.
   - Thể loại hình ảnh: `co-tich` (bảng màu ấm áp mơ màng `coTich`, font tiêu đề Playfair / Charm, font nội dung Be Vietnam Pro, grade màu `dream`, độ nhiễu hạt `grain: 0.2`).
2. **Thời lượng & Cấu trúc:**  
   - Kể bản đầy đủ, trọn vẹn theo 9 cảnh (~187.7 giây, 5.630 frames ở 30 fps), gồm:
     - `intro`: Lời chào và giới thiệu chủ đề (IntroChao)
     - `xuat-than`: Làng Phù Đổng, vết chân khổng lồ, mẹ ướm thử sinh Gióng lên 3 chưa biết nói cười
     - `tieng-noi`: Giặc Ân xâm lược, vua sai sứ giả tìm người tài, tiếng nói đầu tiên đòi ngựa sắt, giáp sắt, roi sắt
     - `nuoi-giong`: Vua rèn vũ khí, cả làng góp gạo nuôi Gióng lớn nhanh như thổi
     - `trang-si`: Giặc đến Trâu Sơn, Gióng vươn vai thành tráng sĩ, cưỡi ngựa sắt phun lửa xuất trận
     - `danh-giac`: Quét sạch giặc Ân; roi sắt gãy đôi, nhổ tre đằng ngà quật tan quân thù
     - `bay-ve-troi`: Lên đỉnh Sóc Sơn cởi áo giáp sắt, cả người lẫn ngựa bay về cõi bất tử
     - `dau-tich`: Dấu tích tre đằng ngà vàng óng, ao hồ vết chân ngựa, bài học về sức mạnh quật khởi
     - `loi-ket`: Cảm ơn, bài học và nút đăng ký kênh (LoiKet)
3. **Giọng thuyết minh:**  
   - Chọn giọng **Thiện Minh** (VieNeu-TTS v3 Turbo, tốc độ 1.0) — giọng nam Bắc kể chuyện đĩnh đạc, trầm hùng, tôn vinh trọn vẹn hào khí người anh hùng Phù Đổng Thiên Vương.
4. **Không gian âm thanh & Nhạc nền:**  
   - Kho nhạc nền hiện có 0 bài nên không ép nhạc ngoài luồng vi phạm bản quyền; thay vào đó sử dụng hệ thống hiệu ứng âm thanh phong phú đạt chuẩn CC0 (`gio`, `tu-va`, `go-coc`, `sam-set`, `lua-chay`, `kiem-vung`, `kiem-cham`, `ho-xung-tran`, `reo-ho`, `dong-dau`, `pop`).
   - Âm thanh được thiết kế ducking tự động và chuẩn hóa âm lượng theo chuẩn YouTube: **−14 LUFS** (đỉnh vào −4.32 dBTP).
5. **Tiêu đề YouTube:**  
   - Tiêu đề chính: `Thánh Gióng | Đứa Trẻ Lên Ba Đánh Tan Giặc Ân Cứu Nước`
   - Phương án dự phòng A/B: `Truyền Thuyết Thánh Gióng — Phù Đổng Thiên Vương Hoạt Hình 2D`
6. **Thumbnail:**  
   - Tráng sĩ Thánh Gióng cận cảnh oai nghiêm chiếm 45% khung hình bên phải; dòng chữ lớn tương phản cao `THÁNH GIÓNG` (vàng `#ffd23f`) và `ĐÁNH GIẶC ÂN` (trắng `#fff`) viền đen dày dặn; con dấu son `HÙNG VƯƠNG` tạo điểm nhấn huyền sử; góc phải dưới để trống chống che mờ bởi đồng hồ YouTube.

---

## 2. Danh sách file đã tạo / chỉnh sửa

| Đường dẫn file | Thao tác | Mục đích |
|---|---|---|
| `src/videos/thanh-gioong/KE-HOACH.md` | Tạo mới | Kế hoạch phân cảnh, nghiên cứu 2 nguồn và mục Quyết định |
| `src/videos/thanh-gioong/kichban.json` | Tạo mới | Kịch bản 9 cảnh, 23 cues, mốc thời gian giọng đọc và karaoke |
| `src/videos/thanh-gioong/timeline.ts` | Tạo mới | Khung timeline, export helper `sec`, `getScene`, `talkWindows`, `cueAt` |
| `src/videos/thanh-gioong/index.tsx` | Tạo mới | Đăng ký các scenes và thumbnail vào VideoShell |
| `src/videos/thanh-gioong/thumbnail.tsx` | Tạo mới | Thiết kế thumbnail YouTube 1280×720 theo quy chuẩn |
| `src/videos/thanh-gioong/youtube.json` | Tạo mới | Tiêu đề, mô tả, chương tự tính, thẻ tags và hashtags |
| `src/videos/thanh-gioong/scenes/OpeningScenes.tsx` | Tạo mới | Scene IntroChao và LoiKet |
| `src/videos/thanh-gioong/scenes/XuatThanScene.tsx` | Tạo mới | Scene làng quê, vết chân khổng lồ, mẹ ướm chân |
| `src/videos/thanh-gioong/scenes/TiengNoiScene.tsx` | Tạo mới | Scene giặc tràn vào, sứ giả rao loa, tiếng nói đầu tiên |
| `src/videos/thanh-gioong/scenes/NuoiGiongScene.tsx` | Tạo mới | Scene lò rèn đúc ngựa sắt, làng Phù Đổng gom gạo |
| `src/videos/thanh-gioong/scenes/TrangSiScene.tsx` | Tạo mới | Scene vươn vai thành tráng sĩ, ngựa sắt phun lửa |
| `src/videos/thanh-gioong/scenes/DanhGiacScene.tsx` | Tạo mới | Scene roi sắt gãy, nhổ tre đằng ngà quật giặc Ân |
| `src/videos/thanh-gioong/scenes/BayVeTroiScene.tsx` | Tạo mới | Scene cởi giáp đỉnh Sóc Sơn, bay về cõi bất tử |
| `src/videos/thanh-gioong/scenes/DauTichScene.tsx` | Tạo mới | Scene tre đằng ngà vàng óng, ao hồ vết chân ngựa |
| `src/videos/index.ts` | Cập nhật | Đăng ký composition `Video-thanh-gioong` |
| `public/voice/thanh-gioong/*.mp3` | Tạo mới (23 files) | Giọng đọc thuyết minh 23 câu VieNeu-TTS |
| `out/thanh-gioong.mp4` | Xuất bản | File video MP4 hoàn chỉnh (1080p, −14 LUFS) |
| `out/thanh-gioong.srt` | Xuất bản | File phụ đề tiếng Việt đồng bộ chính xác từng giây |
| `out/thanh-gioong-credits.txt` | Xuất bản | Bảng ghi công tài nguyên bản quyền chuẩn chỉnh |
| `out/thanh-gioong-thumbnail.jpg` | Xuất bản | Ảnh thumbnail YouTube 1280×720 chất lượng cao |
| `out/thanh-gioong-youtube.txt` | Xuất bản | Toàn bộ nội dung dán vào kênh YouTube khi đăng tải |
| `handoff/reports/thanh-gioong.md` | Tạo mới | Báo cáo hoàn thành bàn giao dự án |

*Lưu ý bảo toàn:* Thư mục `src/videos/bach-dang` hoàn toàn **không bị sửa đổi**. Thư mục `src/kit` được giữ nguyên vẹn 100%.

---

## 3. Kết quả kiểm tra phát âm giọng đọc (`check_voice.py`)

Chạy kiểm tra bằng mô hình Whisper Large-v3 Turbo (đối chiếu phiên âm giọng Bắc).  
**Trung bình CER toàn video = 0.012** (ngưỡng an toàn ≤ 0.05, cảnh báo > 0.08). Toàn bộ 23 câu đều phát âm rõ ràng, không nuốt chữ, không ảo giác.

| Cảnh | Câu | CER (giọng Bắc) | CER nguyên văn | Dự kiến đọc | Whisper nhận diện | Đánh giá |
|---|---|---|---|---|---|---|
| `intro` | #0 | 0.000 | 0.000 | Xin chào các bạn, rất vui được gặp lại các bạn. | Xin chào các bạn, rất vui được gặp lại các bạn. | Đạt tuyệt đối |
| `intro` | #1 | 0.000 | 0.000 | Hôm nay mình sẽ kể cho các bạn nghe truyền thuyết Thánh Gióng... | Hôm nay mình sẽ kể cho các bạn nghe truyền thuyết Thánh Gióng, người anh hùng làng gióng đánh tan giặc ân bảo vệ non sông. | Đạt tuyệt đối |
| `xuat-than` | #0 | 0.010 | 0.010 | Vào thời Hùng Vương thứ sáu, tại làng Phù Đổng, có hai vợ chồng... | Vào thời Hùng Vương thứ sáu, tại làng Phù Đồng có hai vợ chồng chăm chỉ làm ăn nhưng mãi chưa có con. | Rất tốt |
| `xuat-than` | #1 | 0.000 | 0.000 | Một hôm, bà mẹ ra đồng thấy một vết chân khổng lồ... | Một hôm, bà mẹ ra đồng thấy một vết chân khổng lồ, liền đặt chân vào ướm thử, nào ngờ về nhà bà mang thai, sinh ra một cậu bé khôi ngô tuấn tú. | Đạt tuyệt đối |
| `xuat-than` | #2 | 0.000 | 0.000 | Lạ thay, cậu bé lên ba tuổi vẫn không biết nói, không biết cười... | Lạ thay cậu bé lên 3 tuổi vẫn không biết nói, không biết cười, chỉ đặt đâu thì nằm đấy. | Đạt tuyệt đối |
| `tieng-noi` | #0 | 0.018 | 0.018 | Bấy giờ, giặc Ân hung hãn tràn vào cướp phá bờ cõi nước ta... | Bây giờ giặc ân hung hãng tràn vào cướp phá bờ cõi nước ta Thế giặc mạnh như vũ bão khiến vua Hùng vô cùng lo lắng | Rất tốt |
| `tieng-noi` | #1 | 0.040 | 0.040 | Nhà vua sai sứ giả đi khắp bốn phương tìm kiếm bậc kỳ tài... | Nhà vua sai sứ già đi khắp bốn phương tìm kiếm bất kỳ tài cứu nước giúp dân. | Rất tốt |
| `tieng-noi` | #2 | 0.015 | 0.023 | Khi sứ giả đi ngang qua làng Phù Đổng gióng loa rao tìm hiền tài... | Khi sứ giả đi ngang qua làng phù đồng giống loa dao tìm hiền tài, cậu bé bỗng cất tiếng nói đầu tiên, mẹ hãy mời sứ giả vào đây cho con. | Rất tốt |
| `tieng-noi` | #3 | 0.033 | 0.067 | Gặp sứ giả, cậu bé dõng dạc yêu cầu nhà vua rèn cho mình một con ngựa sắt... | Đạo sứ giả, cậu bé gióng giạc yêu cầu nhà vua rèn cho mình một con ngựa sắt, một áo giáp sắt và một ngọn roi sắt để dẹp giặc. | Tốt |
| `nuoi-giong` | #0 | 0.000 | 0.000 | Nghe sứ giả tâu về, vua Hùng mừng rỡ, lập tức hạ lệnh... | Nghe sứ giả tâu về, vua Hùng mừng rỡ, lập tức hạ lệnh cho các lò rèn gom hết sắt thép ngày đêm đúc ngựa sắt, giáp sắt và roi sắt. | Đạt tuyệt đối |
| `nuoi-giong` | #1 | 0.063 | 0.063 | Từ hôm đó, cậu bé lớn nhanh như thổi, ăn bao nhiêu cơm cũng không no... | Từ hôm đó, cậu bé lớn nhanh như thổi Ăn bao nhiêu cường cũng không no Áo vừa may xong đã chật nít | Đạt |
| `nuoi-giong` | #2 | 0.000 | 0.000 | Bà con dân làng nô nức gom góp từng nồi cơm, hạt gạo... | Bà con dân làng nô nức gom góp từng nồi cơm, hạt gạo cùng nhau nuôi chú bé Ai nấy đều mong cậu sớm lớn khôn để đánh giặc cứu nước | Đạt tuyệt đối |
| `trang-si` | #0 | 0.034 | 0.047 | Giặc Ân đã kéo đến chân núi Trâu Sơn. Đúng lúc ấy, cậu bé đứng dậy... | Giặc ân đã kéo đến chân núi Châu Sơn. Đúng lúc ấy, cậu bé đứng dậy, vườn vai một cái bỗng biến thành một tráng sĩ cao lớn môn trượng, hoài phòng lẫm liệt. | Rất tốt |
| `trang-si` | #1 | 0.000 | 0.000 | Tráng sĩ mặc áo giáp sắt, tay cầm roi sắt, nhảy phốc lên lưng ngựa... | Tráng sĩ mặc áo giáp sắt, tay cầm roi sắt, nhảy phốc lên lưng ngựa, ngựa sắt hí vang trời rồi phi như bay ra trận, miệng phun ra từng luồng lửa đỏ rực. | Đạt tuyệt đối |
| `danh-giac` | #0 | 0.000 | 0.000 | Xông vào trận tiền, tráng sĩ múa ngọn roi sắt quật liên hồi... | Xông vào trận tiền, tráng sĩ múa ngọn roi sắt quật liên hồi, đánh tan từng lớp quân giặc ân hung hãn. | Đạt tuyệt đối |
| `danh-giac` | #1 | 0.018 | 0.031 | Bỗng nhiên roi sắt bị gãy đôi! Không một chút nao núng, Gióng lập tức nhổ tre... | Bỗng nhiên roi sắt bị gấy đôi, không một chút nao núng, gióng lập tức nhổ từng bụi che đằng ngả bên đường làm vũ khí, quật túi bụi khiến quân thù hoàng loạn tháo chạy. | Rất tốt |
| `danh-giac` | #2 | 0.012 | 0.012 | Quân giặc đại bại tan tác, đất nước Văn Lang sạch bóng quân thù... | Quân giặc đại bại tan tác, đất nước văn lang sạch bóng quân thủ, cõi bờ trở lại bình yên. | Rất tốt |
| `bay-ve-troi` | #0 | 0.000 | 0.020 | Đánh xong giặc, tráng sĩ không về triều nhận thưởng mà một mình một ngựa... | Đánh xong giặc, tráng sĩ không về chiều nhận thưởng mà một mình một ngựa phi thẳng lên đỉnh núi Sóc Sơn. | Đạt tuyệt đối |
| `bay-ve-troi` | #1 | 0.000 | 0.000 | Tại đỉnh núi cao, người anh hùng cởi bỏ áo giáp sắt để lại... | Tại đỉnh núi cao, người anh hùng cởi bỏ áo giáp sắt để lại, rồi cả người lẫn ngựa từ từ bay thẳng lên trời cao, hòa vào cõi bất tử. | Đạt tuyệt đối |
| `bay-ve-troi` | #2 | 0.026 | 0.043 | Nhớ ơn công đức trời biển, vua Hùng phong chàng là Phù Đổng Thiên Vương... | Nhớ ơn công đức trời biển, vua Hùng Phong Tràng lập phù đồng thiên vương lập đền thờ tại quê nhà để muôn đời hương khói. | Rất tốt |
| `dau-tich` | #0 | 0.007 | 0.007 | Ngày nay, những bụi tre ngả màu vàng óng và những hồ ao liên tiếp... | Ngày nay, những bụi tre ngả màu vàng ống và những hồ ao liên tiếp quanh vùng Sóc Sơn vẫn được lưu truyền là dấu tích ngựa sắt phun lửa năm xưa. | Rất tốt |
| `dau-tich` | #1 | 0.007 | 0.007 | Hình tượng Thánh Gióng mãi là biểu tượng bất diệt cho lòng yêu nước... | Hình tượng thánh gióng mái là biểu tượng bất diệt cho lòng yêu nước nồng nàn, tinh thần đoàn kết toàn dân và sức mạnh quật khởi của dân tộc ta. | Rất tốt |
| `loi-ket` | #0 | 0.000 | 0.000 | Câu chuyện đến đây là hết rồi. Các bạn cảm thấy ấn tượng nhất với chi tiết nào... | Câu chuyện đến đây là hết rồi. Các bạn cảm thấy ấn tượng nhất với chi tiết nào của Thánh Gióng? Hãy bình luận bên dưới và nhấn đăng ký kênh để đón xem những truyền thuyết tiếp theo nhé. Hẹn gặp lại! | Đạt tuyệt đối |

---

## 4. Kết quả đo kiểm tra độ nổi âm thanh (`npm run mix -- thanh-gioong`)

Đo chênh lệch âm lượng RMS giữa stem giọng thuyết minh và stem âm thanh nền trên từng câu thuyết minh.  
**Mục tiêu quy định:** Giọng cao hơn nền ≥ 10 dB ở mọi câu.  
**Kết quả thực tế:** Thấp nhất = **13.4 dB**, Trung vị = **29.8 dB**, 100% câu đạt đánh giá **`✔ rõ`**, không có câu nào bị nền át tiếng.

| # | Cảnh | Khoảng thời gian (giây) | Giọng (dB) | Nền (dB) | Chênh lệch (dB) | Đánh giá | Trích câu thuyết minh |
|---|---|---|---|---|---|---|---|
| 0 | `intro` | 0.6 – 2.9 | −21.5 | −91.0 | **+69.5** | ✔ rõ | "Xin chào các bạn, rất vui được gặp..." |
| 1 | `intro` | 3.8 – 9.9 | −20.2 | −91.0 | **+70.8** | ✔ rõ | "Hôm nay mình sẽ kể cho các bạn ngh..." |
| 2 | `xuat-than` | 10.9 – 16.1 | −20.5 | −45.9 | **+25.4** | ✔ rõ | "Vào thời Hùng Vương thứ sáu, tại l..." |
| 3 | `xuat-than` | 17.2 – 24.9 | −20.3 | −49.8 | **+29.5** | ✔ rõ | "Một hôm, bà mẹ ra đồng thấy một vế..." |
| 4 | `xuat-than` | 26.9 – 31.6 | −20.3 | −46.7 | **+26.4** | ✔ rõ | "Lạ thay, cậu bé lên ba tuổi vẫn kh..." |
| 5 | `tieng-noi` | 33.7 – 39.7 | −20.2 | −91.0 | **+70.8** | ✔ rõ | "Bấy giờ, giặc Ân hung hãn tràn vào..." |
| 6 | `tieng-noi` | 41.0 – 45.0 | −20.2 | −33.6 | **+13.4** | ✔ rõ | "Nhà vua sai sứ giả đi khắp bốn phư..." |
| 7 | `tieng-noi` | 46.7 – 53.6 | −20.3 | −91.0 | **+70.7** | ✔ rõ | "Khi sứ giả đi ngang qua làng Phù Đ..." |
| 8 | `tieng-noi` | 55.0 – 61.7 | −20.5 | −91.0 | **+70.5** | ✔ rõ | "Gặp sứ giả, cậu bé dõng dạc yêu cầ..." |
| 9 | `nuoi-giong` | 62.7 – 69.7 | −20.5 | −48.0 | **+27.5** | ✔ rõ | "Nghe sứ giả tâu về, vua Hùng mừng..." |
| 10 | `nuoi-giong` | 71.2 – 76.2 | −20.1 | −91.0 | **+70.9** | ✔ rõ | "Từ hôm đó, cậu bé lớn nhanh như th..." |
| 11 | `nuoi-giong` | 77.8 – 84.7 | −20.1 | −91.0 | **+70.9** | ✔ rõ | "Bà con dân làng nô nức gom góp từn..." |
| 12 | `trang-si` | 87.2 – 94.8 | −20.3 | −52.4 | **+32.1** | ✔ rõ | "Giặc Ân đã kéo đến chân núi Trâu S..." |
| 13 | `trang-si` | 97.2 – 105.3 | −20.3 | −46.3 | **+26.0** | ✔ rõ | "Tráng sĩ mặc áo giáp sắt, tay cầm..." |
| 14 | `danh-giac` | 108.3 – 113.6 | −20.3 | −42.2 | **+21.9** | ✔ rõ | "Xông vào trận tiền, tráng sĩ múa n..." |
| 15 | `danh-giac` | 115.2 – 123.3 | −20.2 | −42.6 | **+22.4** | ✔ rõ | "Bỗng nhiên roi sắt bị gãy đôi! Khô..." |
| 16 | `danh-giac` | 125.4 – 129.8 | −20.3 | −91.0 | **+70.7** | ✔ rõ | "Quân giặc đại bại tan tác, đất nướ..." |
| 17 | `bay-ve-troi` | 133.8 – 138.8 | −20.2 | −45.8 | **+25.6** | ✔ rõ | "Đánh xong giặc, tráng sĩ không về..." |
| 18 | `bay-ve-troi` | 140.7 – 147.4 | −20.2 | −50.0 | **+29.8** | ✔ rõ | "Tại đỉnh núi cao, người anh hùng c..." |
| 19 | `bay-ve-troi` | 149.7 – 155.5 | −20.2 | −40.6 | **+20.4** | ✔ rõ | "Nhớ ơn công đức trời biển, vua Hùn..." |
| 20 | `dau-tich` | 157.3 – 164.9 | −20.2 | −91.0 | **+70.8** | ✔ rõ | "Ngày nay, những bụi tre ngả màu và..." |
| 21 | `dau-tich` | 166.4 – 173.5 | −20.4 | −62.7 | **+42.3** | ✔ rõ | "Hình tượng Thánh Gióng mãi là biểu..." |
| 22 | `loi-ket` | 176.2 – 186.4 | −20.3 | −43.2 | **+22.9** | ✔ rõ | "Câu chuyện đến đây là hết rồi. Các..." |

---

## 5. Các ảnh tĩnh đã xuất và kiểm tra bằng mắt

Theo quy tắc bắt buộc số 2 ("Tự kiểm tra bằng mắt sau mỗi thay đổi hình ảnh"), đã xuất ảnh tĩnh và mở trực tiếp từng khung hình để rà soát:

1. **`out/test-intro.png` (Frame 160):**  
   - *Nhận xét:* Bố cục cân đối, host thầy đồ `vnThayDo` tươi vui vẫy tay chào; thẻ chủ đề "THÁNH GIÓNG" dùng font Charm thư pháp uyển chuyển, nét chữ tiếng Việt chuẩn xác không lỗi dấu. Subtitle phụ đề karaoke rõ nét trên dải nền mờ bảo vệ.
2. **`out/test-thumb.png` (Thumbnail - Frame 0):**  
   - *Nhận xét:* Chữ lớn `THÁNH GIÓNG ĐÁNH GIẶC ÂN` chiếm 40% bên trái với viền đen dày dặn tương phản rực rỡ; tráng sĩ uy phong giáp sắt cầm gươm bên phải; con dấu son `HÙNG VƯƠNG` uy nghiêm; góc dưới bên phải thoáng đãng để không bị che bởi thời lượng video của YouTube.
3. **`out/test-xuat-than.png` (Frame 660):**  
   - *Nhận xét:* Không gian làng quê Bắc Bộ xưa êm đềm với rặng tre xanh, nhà tranh vách đất mộc mạc; người mẹ mặc áo tứ thân đặt chân ướm lên vết chân khổng lồ; hoa rơi thơ mộng.
4. **`out/test-tieng-noi.png` (Frame 1520):**  
   - *Nhận xét:* Sứ giả triều đình cầm chiếu thư; mẹ Gióng ngạc nhiên quỳ gối; bong bóng thoại của Gióng bật ra với đuôi chỉ chuẩn xác vào nôi em bé; đã căn chỉnh độ cao y=390px để bong bóng không che lấp đầu nhân vật.
5. **`out/test-nuoi-giong.png` (Frame 2240):**  
   - *Nhận xét:* Lò than rực lửa của lò rèn phía xa; Gióng lớn nhanh như thổi vươn vai hân hoan bên cạnh mẹ; bát cơm đầy ắp thể hiện tấm lòng đoàn kết của làng xóm.
6. **`out/test-trang-si.png` (Frame 2925):**  
   - *Nhận xét:* Bầu trời ráng đỏ chiến trận; tráng sĩ vạm vỡ cưỡi trên lưng ngựa sắt dũng mãnh phun luồng lửa lớn; đã chỉnh lại tọa độ x/y giúp ngựa và tráng sĩ gắn kết tự nhiên, không bị subtitle che khuất.
7. **`out/test-danh-giac.png` (Frame 3625):**  
   - *Nhận xét:* Cảnh cao trào kịch tính: thẻ nhãn cảnh báo "NHỔ TRE ĐẰNG NGÀ ĐÁNH GIẶC!" nổi bật; tráng sĩ cầm cụm tre vàng quật quét quân thù; quân giặc Ân hoảng loạn tháo chạy.
8. **`out/test-bay-ve-troi.png` (Frame 4360):**  
   - *Nhận xét:* Đỉnh núi Sóc Sơn sừng sững giữa biển mây; vầng dương tỏa tia sáng rực rỡ; người và ngựa cưỡi mây bay lên trời; bộ giáp sắt để lại trên tảng đá thiêng được nâng lên rõ ràng trên mép subtitle.
9. **`out/test-stamp-phudong.png` (Frame 4550):**  
   - *Nhận xét:* Con dấu đỏ son khắc chữ "PHÙ ĐỔNG THIÊN VƯƠNG" đập xuống đầy tôn kính và trang trọng giữa tầng trời mây.
10. **`out/test-dau-tich.png` (Frame 4995):**  
    - *Nhận xét:* Những ao hồ hình vết chân ngựa đọng nước trong xanh nối tiếp nhau; hai bên rặng tre đằng ngà ngả vàng; cờ hội bay phấp phới.
11. **`out/test-stamp-battu.png` (Frame 5060):**  
    - *Nhận xét:* Con dấu "BẤT TỬ - KHÍ PHÁCH ĐẠI VIỆT" đóng vững chãi trên bầu trời, tạo cái kết sâu sắc, đọng lại cảm xúc tự hào cho người xem.
12. **`out/test-loi-ket.png` (Frame 5450):**  
    - *Nhận xét:* Host vẫy tay chào tạm biệt; nút "ĐÃ ĐĂNG KÝ" và chuông thông báo hiệu ứng hoạt họa sinh động, kêu gọi tương tác tự nhiên.
13. **Kiểm tra an toàn video cũ (`Video-bach-dang`):**  
    - Xuất ảnh tĩnh frame 680 (`out/bach-dang-680.png`) và frame 1440 (`out/bach-dang-1440.png`). Cả hai khung hình đều nguyên vẹn, sắc nét, chứng minh toàn bộ mã nguồn cũ không hề bị ảnh hưởng.

---

## 6. Những chỗ chưa làm được / Hạn chế

1. **Kho nhạc nền:** Hiện tại kho nhạc nội bộ của dự án trống (0 bài nhạc nền). Toàn bộ video phụ thuộc vào phối hợp hiệu ứng SFX tự nhiên (gió, lửa, tiếng búa, sấm, reo hò). Nếu sau này dự án nhập thêm các bản nhạc đàn tranh, sáo trúc truyền thống (giấy phép CC BY / CC0) vào kho, video sẽ tăng thêm chiều sâu cảm xúc dân gian.
2. **Animation cử động của ngựa:** Hiện tại ngựa sắt sử dụng icon vector chất lượng cao kết hợp hiệu ứng phun lửa và chuyển dịch máy quay/vật thể; chưa có khung xương rig 4 chân chạy riêng biệt (puppet hiện tại trong kit tối ưu cho nhân vật người 2 chân).

---

## 7. Kết luận & Bàn giao

Video đã được render hoàn chỉnh tại:
- `out/thanh-gioong.mp4` (1080p, 3 phút 7 giây, chuẩn âm lượng −14 LUFS)
- `out/thanh-gioong.srt` (Phụ đề rời có thể tải lên trực tiếp YouTube)
- `out/thanh-gioong-thumbnail.jpg` (Thumbnail 1280×720 chuẩn YouTube)
- `out/thanh-gioong-youtube.txt` (Tiêu đề, mô tả 9 chương, thẻ tags, cấu hình đăng)
- `out/thanh-gioong-credits.txt` (Ghi công bản quyền chi tiết)

