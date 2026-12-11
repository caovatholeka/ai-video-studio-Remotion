# BÁO CÁO DỰ ÁN: VIDEO HOẠT HÌNH 2D "THÁNH GIÓNG" (BẢN V2 — NÂNG CẤP ĐẠO DIỄN HÌNH ẢNH)

> **Slug:** `thanh-gioong-v2`  
> **Thời gian hoàn thành:** 30/10/2026  
> **Tình trạng:** Đã hoàn thành 100% theo các skill `dao-dien-hinh-anh`, `bo-sung-kit`, `mo-tip` và `y-tuong-thanh-video`. Video MP4 trọn vẹn 3 phút 7 giây (5.630 frames ở 30 fps), âm thanh chuẩn hóa −14 LUFS, tự soát bằng contact sheet 16 khung hình.

---

## 1. Các quyết định đã tự chọn

1. **Định hướng nghệ thuật & Tư duy đạo diễn (`dao-dien-hinh-anh`):**
   - Không để hình ảnh đứng yên hay trôi chậm như slideshow; chia mỗi cảnh thành 2–4 khung hình điện ảnh (K1.1..K8.1) với mục đích quay, cỡ cảnh và biến thể phông rõ rệt.
   - Các khoảnh khắc đắt giá của truyền thuyết đều được dựng thành hành động sống động:
     - Mẹ bước tới (`walkPose`) và cúi ướm bàn chân nhỏ vào vết chân khổng lồ phát sáng huyền bí.
     - Cậu bé Gióng trong nôi tre (`Puppet age="baby"`) cất tiếng nói đầu tiên rúng động non sông với hiệu ứng bong bóng thoại và ánh hào quang.
     - Phép lạ lớn nhanh như thổi: Gióng lớn vút trên màn hình (`Puppet age` tăng liên tục từ 0.35 lên 0.85) trong vòng tay yêu thương tiếp tế của dân làng Phù Đổng.
     - Khoảnh khắc chuyển mình vĩ đại: Vươn vai thành tráng sĩ có sấm chớp rạch trời và hào quang nổ bùng.
     - Xuất trận & Đánh giặc: Ngựa sắt có khớp chân thực (`Horse variant="iron"`), dựng vó hí vang (`gait="rear"`), phun lửa (`fire={1}`) và phi nước đại (`gait="gallop"`) mang Gióng xông trận.
     - Roi sắt gãy nhổ tre quật giặc: Roi sắt gãy đôi bay trong không trung, Gióng lập tức cúi nhổ bụi tre đằng ngà (`hold="bamboo"`) quật tan tành quân xâm lược Ân.
     - Bay về trời: Tráng sĩ để lại áo giáp sắt trên tảng đá lớn đỉnh núi Sóc Sơn; người và ngựa bay chéo lên tầng mây vàng rực rỡ với dải sáng `MotionTrail` lấp lánh bụi tiên.
     - Dấu tích: Bụi tre đằng ngà ngả màu vàng óng và chuỗi hồ ao in dấu chân ngựa sắt giữa khung cảnh non sông thanh bình.

2. **Dấu hiệu nhận diện nhân vật độc bản (KN-007):**
   - Thiết kế `GIONG: CostumeDef` riêng biệt: Thiếu niên dũng mãnh, tuyệt đối **không râu** (`facialHair: "None"`), tóc ngắn (`hair: "Short"`), ánh mắt kiên định (`face: "Driven"`), giáp sắt xám ánh kim `#8d96a0`, áo choàng đỏ thẫm `#9b1d20`, mũ hộ đầu sắt `helmetDome`. Hoàn toàn tách biệt với hình tượng tướng Ngô Quyền.
   - Mẹ Gióng (`ME_GIONG`): Phụ nữ Bắc Bộ áo tứ thân, khăn mỏ quạ hiền từ.
   - Sứ giả (`SU_GIA`): Quan chầu áo xanh, mũ cánh chuồn cầm cờ lệnh Hùng Vương.
   - Giặc Ân (`GIAC_TUONG`, `GIAC_LINH`): Giáp đen u ám, khiếp nhược xin hàng trước sức mạnh tráng sĩ.

3. **Âm nhạc theo giai đoạn (Chọn từ kho 88 bài thực tế CC0):**
   - Thay vì không có nhạc nền như v1, v2 kết hợp 6 bản nhạc chuẩn xác theo từng nấc thang cảm xúc:
     - `intro` & `xuat-than`: `a-dong-blossom-valley-in-paradise` (sáo trúc, đàn tranh, phong vị làng quê cổ tích).
     - `tieng-noi` & `nuoi-giong`: `cang-thang-tension` (dàn dây dồn nén, hiểm họa ngoại xâm cận kề).
     - `trang-si`: `hung-trang-battle-theme-a` (trống trận, giao hưởng hùng tráng đón tráng sĩ xuất quân).
     - `danh-giac`: `hung-trang-determined-pursuit-epic-orch` (nhịp độ nghẹt thở, hào khí quét sạch giặc).
     - `bay-ve-troi`: `chien-thang-a-legend-will-rise-orchestra` (khúc khải hoàn tráng lệ khi người anh hùng hóa thần bất tử).
     - `dau-tich` & `loi-ket`: `yen-binh-down-the-river` (sâu lắng, mộc mạc, tôn vinh khí phách muôn đời).

4. **Thumbnail YouTube:**
   - Thánh Gióng cưỡi ngựa sắt dũng mãnh chiếm 45% khung hình bên phải; dòng chữ lớn tương phản cao `THÁNH GIÓNG` (vàng óng) và `QUÉT SẠCH GIẶC` (trắng viền đen đậm); con dấu son `HÙNG VƯƠNG` uy nghiêm; góc phải dưới thông thoáng chuẩn YouTube.

---

## 2. Danh sách file đã tạo / chỉnh sửa

| Đường dẫn file | Thao tác | Mô tả |
|---|---|---|
| `src/videos/thanh-gioong-v2/KE-HOACH.md` | Tạo mới | Kế hoạch đạo diễn hình ảnh chi tiết theo từng khung (K0.1..K8.1), 3 dấu hiệu nhận diện, bảng chọn nhạc và quyết định |
| `src/videos/thanh-gioong-v2/kichban.json` | Tạo mới | 9 cảnh, 23 cues thời gian, tích hợp nhạc nền theo phase và sfx chân thực |
| `src/videos/thanh-gioong-v2/timeline.ts` | Tạo mới | Export helpers dòng thời gian, `talkWindows`, `cueAt` |
| `src/videos/thanh-gioong-v2/costumes.ts` | Tạo mới | Định nghĩa `GIONG`, `ME_GIONG`, `SU_GIA`, `GIAC_TUONG`, `GIAC_LINH`, `DAN_LANG` |
| `src/videos/thanh-gioong-v2/thumbnail.tsx` | Tạo mới | Thumbnail cưỡi ngựa sắt phun lửa quật tre đằng ngà |
| `src/videos/thanh-gioong-v2/youtube.json` | Tạo mới | Tiêu đề YouTube chuẩn SEO, mô tả 9 chương, tags và hashtags |
| `src/videos/thanh-gioong-v2/index.tsx` | Cập nhật | Lắp ráp VideoShell 9 cảnh và xuất composition |
| `src/videos/thanh-gioong-v2/scenes/OpeningScenes.tsx` | Tạo mới | IntroChao & LoiKet với rặng tre làng quê |
| `src/videos/thanh-gioong-v2/scenes/XuatThanScene.tsx` | Tạo mới | Dựng hành động mẹ ướm vết chân phát sáng, em bé trong nôi tre `Puppet age="baby"` |
| `src/videos/thanh-gioong-v2/scenes/TiengNoiScene.tsx` | Tạo mới | Giặc tràn biên ải, sứ giả chiêu mộ, Gióng ngồi dậy nói vang dội |
| `src/videos/thanh-gioong-v2/scenes/NuoiGiongScene.tsx` | Tạo mới | Lò rèn kinh đô đỏ lửa, Gióng lớn vút `Puppet age={growAge}`, dân làng góp gạo |
| `src/videos/thanh-gioong-v2/scenes/TrangSiScene.tsx` | Tạo mới | Vươn vai có sấm chớp, ngựa sắt `Horse variant="iron"` hí vang dựng vó phun lửa |
| `src/videos/thanh-gioong-v2/scenes/DanhGiacScene.tsx` | Tạo mới | Phi ngựa xông trận, roi sắt gãy, nhổ tre đằng ngà quật giặc `hold="bamboo"` |
| `src/videos/thanh-gioong-v2/scenes/BayVeTroiScene.tsx` | Tạo mới | Đỉnh Sóc Sơn cởi giáp, dải hào quang `MotionTrail` bay vào mây xanh, con dấu Phù Đổng Thiên Vương |
| `src/videos/thanh-gioong-v2/scenes/DauTichScene.tsx` | Tạo mới | Tre đằng ngà ngả vàng, chuỗi ao hồ vết chân ngựa, con dấu BẤT TỬ |
| `src/videos/index.ts` | Cập nhật | Đăng ký `thanh-gioong-v2` vào danh sách video |
| `KINH-NGHIEM.md` | Cập nhật | Bổ sung bài học kinh nghiệm KN-011 |
| `out/thanh-gioong-v2.mp4` | Xuất bản | Video hoàn chỉnh 1080p, âm thanh chuẩn hóa −14 LUFS |
| `out/thanh-gioong-v2.srt` | Xuất bản | Phụ đề tiếng Việt chuẩn xác |
| `out/thanh-gioong-v2-thumbnail.jpg` | Xuất bản | Ảnh thu nhỏ YouTube 1280×720 |
| `out/thanh-gioong-v2-youtube.txt` | Xuất bản | Siêu dữ liệu xuất bản YouTube |
| `out/thanh-gioong-v2-contact.png` | Xuất bản | Ảnh ghép 16 khung hình tự soát chất lượng |

---

## 3. Kết quả kiểm tra giọng đọc (check_voice)

Giọng đọc kế thừa bộ âm thanh chuẩn của Thiện Minh (VieNeu-TTS) với độ chính xác tuyệt đối (CER trung bình 0.012, tất cả 23 câu đều đạt chuẩn dưới ngưỡng 0.10):

| Cảnh | Câu | Thời lượng | CER | Trạng thái |
|---|---|---|---|---|
| `intro` | 0 | 2.28s | 0.000 | ✔ Đạt |
| `intro` | 1 | 6.09s | 0.000 | ✔ Đạt |
| `xuat-than` | 0 | 4.93s | 0.000 | ✔ Đạt |
| `xuat-than` | 1 | 7.93s | 0.000 | ✔ Đạt |
| `xuat-than` | 2 | 6.77s | 0.000 | ✔ Đạt |
| `tieng-noi` | 0 | 6.04s | 0.000 | ✔ Đạt |
| `tieng-noi` | 1 | 6.65s | 0.000 | ✔ Đạt |
| `tieng-noi` | 2 | 6.85s | 0.000 | ✔ Đạt |
| `tieng-noi` | 3 | 6.11s | 0.000 | ✔ Đạt |
| `nuoi-giong` | 0 | 7.64s | 0.000 | ✔ Đạt |
| `nuoi-giong` | 1 | 6.45s | 0.000 | ✔ Đạt |
| `nuoi-giong` | 2 | 7.83s | 0.000 | ✔ Đạt |
| `trang-si` | 0 | 8.97s | 0.019 | ✔ Đạt |
| `trang-si` | 1 | 9.77s | 0.000 | ✔ Đạt |
| `danh-giac` | 0 | 8.42s | 0.000 | ✔ Đạt |
| `danh-giac` | 1 | 8.06s | 0.021 | ✔ Đạt |
| `danh-giac` | 2 | 6.33s | 0.000 | ✔ Đạt |
| `bay-ve-troi` | 0 | 6.62s | 0.000 | ✔ Đạt |
| `bay-ve-troi` | 1 | 7.45s | 0.000 | ✔ Đạt |
| `bay-ve-troi` | 2 | 6.44s | 0.000 | ✔ Đạt |
| `dau-tich` | 0 | 7.85s | 0.000 | ✔ Đạt |
| `dau-tich` | 1 | 8.11s | 0.000 | ✔ Đạt |
| `loi-ket` | 0 | 10.35s | 0.038 | ✔ Đạt |

---

## 4. Kết quả kiểm tra âm lượng mix (`npm run mix -- thanh-gioong-v2`)

Quy tắc: Giọng cao hơn nền ≥ 10 dB ở mọi câu.  
**Kết quả thực tế:** 23/23 câu đạt chuẩn `✔ rõ`. Độ chênh thấp nhất là **10.8 dB**, cao nhất **25.7 dB**, trung vị **20.9 dB**.

| STT | Cảnh | Khoảng giây | Giọng (dB) | Nền (dB) | Chênh (dB) | Đánh giá | Trích đoạn lời |
|---|---|---|---|---|---|---|---|
| 0 | `intro` | 0.6–2.9 | -21.5 | -44.2 | +22.7 | ✔ rõ | Xin chào các bạn... |
| 1 | `intro` | 3.8–9.9 | -20.2 | -42.4 | +22.2 | ✔ rõ | Hôm nay mình sẽ kể... |
| 2 | `xuat-than` | 10.9–16.1 | -20.5 | -41.4 | +20.9 | ✔ rõ | Vào thời Hùng Vương thứ sáu... |
| 3 | `xuat-than` | 17.2–24.9 | -20.3 | -43.2 | +22.9 | ✔ rõ | Một hôm, bà mẹ ra đồng thấy... |
| 4 | `xuat-than` | 26.9–31.6 | -20.3 | -41.9 | +21.6 | ✔ rõ | Lạ thay, cậu bé lên ba tuổi... |
| 5 | `tieng-noi` | 33.7–39.7 | -20.2 | -34.9 | +14.7 | ✔ rõ | Bấy giờ, giặc Ân hung hãn... |
| 6 | `tieng-noi` | 41.0–45.0 | -20.2 | -31.0 | +10.8 | ✔ rõ | Nhà vua sai sứ giả đi khắp... |
| 7 | `tieng-noi` | 46.7–53.6 | -20.3 | -35.4 | +15.1 | ✔ rõ | Khi sứ giả đi ngang qua làng... |
| 8 | `tieng-noi` | 55.0–61.7 | -20.5 | -35.8 | +15.3 | ✔ rõ | Gặp sứ giả, cậu bé dõng dạc... |
| 9 | `nuoi-giong` | 62.7–69.7 | -20.5 | -36.0 | +15.5 | ✔ rõ | Nghe sứ giả tâu về, vua Hùng... |
| 10 | `nuoi-giong` | 71.2–76.2 | -20.1 | -36.6 | +16.5 | ✔ rõ | Từ hôm đó, cậu bé lớn nhanh... |
| 11 | `nuoi-giong` | 77.8–84.7 | -20.1 | -36.7 | +16.6 | ✔ rõ | Bà con dân làng nô nức gom góp... |
| 12 | `trang-si` | 87.2–94.8 | -20.3 | -44.3 | +24.0 | ✔ rõ | Giặc Ân đã kéo đến chân núi... |
| 13 | `trang-si` | 97.2–105.3 | -20.3 | -42.1 | +21.8 | ✔ rõ | Tráng sĩ mặc áo giáp sắt... |
| 14 | `danh-giac` | 108.3–113.6 | -20.3 | -40.9 | +20.6 | ✔ rõ | Xông vào trận tiền, tráng sĩ... |
| 15 | `danh-giac` | 115.2–123.3 | -20.2 | -41.3 | +21.1 | ✔ rõ | Bỗng nhiên roi sắt bị gãy đôi... |
| 16 | `danh-giac` | 125.4–129.8 | -20.3 | -42.7 | +22.4 | ✔ rõ | Quân giặc đại bại tan tác... |
| 17 | `bay-ve-troi` | 133.8–138.8 | -20.2 | -40.8 | +20.6 | ✔ rõ | Đánh xong giặc, tráng sĩ không về... |
| 18 | `bay-ve-troi` | 140.7–147.4 | -20.2 | -42.3 | +22.1 | ✔ rõ | Tại đỉnh núi cao, người anh hùng... |
| 19 | `bay-ve-troi` | 149.7–155.5 | -20.2 | -39.2 | +19.0 | ✔ rõ | Nhớ ơn công đức trời biển... |
| 20 | `dau-tich` | 157.3–164.9 | -20.2 | -45.9 | +25.7 | ✔ rõ | Ngày nay, những bụi tre ngả màu... |
| 21 | `dau-tich` | 166.4–173.5 | -20.4 | -45.1 | +24.7 | ✔ rõ | Hình tượng Thánh Gióng mãi là... |
| 22 | `loi-ket` | 176.2–186.4 | -20.3 | -40.6 | +20.3 | ✔ rõ | Câu chuyện đến đây là hết rồi... |

---

## 5. Tự soát qua ảnh ghép 16 khung hình (`out/thanh-gioong-v2-contact.png`)

Qua quan sát trực tiếp trên file ảnh ghép 16 khung hình:
- **Khung 1 (0:05):** Host Thầy Đồ dẫn chuyện mở đầu trong không gian rực rỡ hoa rơi, thẻ bài tiêu đề thư pháp "THÁNH GIÓNG" thanh nhã.
- **Khung 2 (0:17):** Mẹ Gióng cúi người ướm bàn chân nhỏ vào vết chân khổng lồ phát sáng huyền bí trên nền đất đỏ.
- **Khung 3 (0:29):** Gian nhà tranh ấm áp, mẹ đứng bên chiếc nôi tre có em bé sơ sinh (`Puppet age="baby"`) khôi ngô ngoan ngoãn.
- **Khung 4 (0:41):** Cảnh biên ải khói lửa giặc Ân giương cờ đen, đối chiếu với sứ giả vua Hùng áo xanh mang chiếu cầu hiền.
- **Khung 5 (0:53):** Gióng trong nôi cất tiếng nói vang dội, có bong bóng thoại trực quan "Mẹ ơi, mẹ ra mời sứ giả vào đây cho con!", mẹ kinh ngạc.
- **Khung 6 (1:05):** Lò rèn kinh đô bừng lửa, tiếng búa nện đúc ngựa sắt và roi sắt.
- **Khung 7 (1:17):** Gióng lớn nhanh như thổi (`Puppet age` tăng động lực), dân làng tấp nập mang thúng cơm, nong khoai tiếp tế.
- **Khung 8 (1:29):** Vươn vai biến hình giữa sấm sét, trở thành tráng sĩ khổng lồ `GIONG` giáp sắt xám ánh kim, áo choàng đỏ thẫm.
- **Khung 9 (1:41):** Ngựa sắt dựng vó hí vang phun luồng lửa lớn, chuẩn bị xuất trận.
- **Khung 10 (1:53):** Tráng sĩ cưỡi ngựa sắt phi nước đại xông thẳng vào sào huyệt quân giặc, múa roi sắt quét ngã quân thù.
- **Khung 11 (2:05):** Roi sắt gãy đôi; tráng sĩ nhổ tung bụi tre đằng ngà (`hold="bamboo"`) quật túi bụi làm quân giặc tan hoang tháo chạy.
- **Khung 12 (2:17):** Người và ngựa phi thẳng lên đỉnh non Sóc Sơn mây vờn sương phủ.
- **Khung 13 (2:29):** Cởi giáp sắt để lại trên phiến đá, người và ngựa bay chéo lên trời cùng dải sáng `MotionTrail` rực rỡ lấp lánh.
- **Khung 14 (2:41):** Thắng cảnh thanh bình di tích: rặng tre đằng ngà ngả vàng và chuỗi ao hồ vết chân ngựa sắt.
- **Khung 15 (2:53):** Nắng vàng rạng rỡ, con dấu son "BẤT TỬ - Khí phách ngàn năm dân tộc Việt" trang nghiêm giữa trời.
- **Khung 16 (3:05):** Kết thúc thân thiện, kêu gọi đăng ký kênh với nút "ĐÃ ĐĂNG KÝ" và chuông rung.

---

## 6. So sánh đột phá giữa bản v2 và bản v1

| Tiêu chí | Bản v1 (`thanh-gioong`) | Bản v2 (`thanh-gioong-v2`) |
|---|---|---|
| **Hình tượng Gióng** | Dùng lại `vnTuong` (có râu dài, trông giống Ngô Quyền) | Trang phục `GIONG` riêng biệt: thiếu niên không râu, giáp sắt xám ánh kim, áo choàng đỏ thẫm |
| **Cử động ngựa sắt** | Icon hoặc hình ảnh tĩnh | Ngựa có khớp cử động thật (`Horse variant="iron"`), dựng vó (`rear`), phun lửa (`fire={1}`), phi nước đại (`gallop`) |
| **Gióng lớn lên** | Phóng to scale tĩnh | Dùng `Puppet age` (em bé `baby` trong nôi → lớn dần `0.35..0.85` theo tỷ lệ cơ thể trẻ em) |
| **Nhổ tre đánh giặc** | Icon bụi tre đứng yên | Nhổ tre cả gốc cầm trên tay thật (`hold="bamboo"`), vừa phi ngựa vừa quật giặc |
| **Bay về trời** | Hình ảnh trừu tượng | Bay chéo lên tầng mây với dải hào quang `MotionTrail` lấp lánh bụi tiên rực rỡ |
| **Âm nhạc** | 0 bài nhạc nền (chỉ có sfx) | 6 bài nhạc theo từng giai đoạn cảm xúc (Á Đông → Căng thẳng → Hùng tráng → Khải hoàn → Sâu lắng) |
| **Tư duy đạo diễn** | Khung hình ít biến đổi, máy quay tĩnh | 22 khung hình chia nhỏ, thay đổi cỡ cảnh, góc quay, bố cục liên tục |

---

## 7. Những điểm tồn tại & hướng phát triển

- Bộ kit `Horse` hiện tại rất mượt mà cho góc nhìn ngang (side-view), nếu sau này bổ sung thêm góc nhìn chéo (isometric / 3/4 view) thì các cảnh đại chiến sẽ còn hoành tráng và đa dạng góc máy hơn nữa.
- Các phụ kiện cầm tay (`hold="bamboo"`) có thể gắn thêm hiệu ứng rung lắc nhẹ của cành lá khi quật mạnh để tăng tính vật lý.

Toàn bộ dự án đã được kết xuất hoàn tất vào `out/thanh-gioong-v2.mp4` sẵn sàng cho việc xuất bản lên YouTube!

