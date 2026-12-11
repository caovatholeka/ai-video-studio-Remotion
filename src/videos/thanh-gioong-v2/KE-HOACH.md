# KẾ HOẠCH: Truyền thuyết Thánh Gióng (Bản Nâng Cấp Đạo Diễn Hình Ảnh — thanh-gioong-v2)

> Theo quy trình chuẩn của skill `dao-dien-hinh-anh`, `bo-sung-kit`, `mo-tip` và `y-tuong-thanh-video`.
> **Chủ đề:** Truyền thuyết Thánh Gióng (Phù Đổng Thiên Vương đánh giặc Ân).

---

## 1. Tóm tắt và góc kể

- **Tóm tắt:** Đời Hùng Vương thứ sáu, làng Phù Đổng có cậu bé lên ba không biết nói cười. Khi giặc Ân tràn vào bờ cõi, nghe tiếng loa sứ giả, cậu bé cất tiếng nói đầu tiên xin đi đánh giặc. Dân làng chung lòng góp gạo nuôi Gióng lớn nhanh như thổi. Khi giặc tới chân núi Trâu Sơn, Gióng vươn vai thành tráng sĩ, cưỡi ngựa sắt phun lửa xuất trận. Roi sắt gãy đôi, người anh hùng nhổ ngay tre đằng ngà bên đường quật tan quân thù, rồi một mình một ngựa bay thẳng lên trời từ đỉnh núi Sóc Sơn.
- **Góc kể & Tư duy đạo diễn:** 
  - Kể bằng hình ảnh động và cảm xúc: không để hình đứng yên, mỗi câu chuyện là một chuỗi hành động rõ nét.
  - Khắc họa sự trưởng thành kỳ diệu của người anh hùng từ tình thương của nhân dân (cả làng góp gạo) đến tinh thần quật cường bất khuất (roi sắt gãy nhổ tre đánh tiếp).
  - Tận dụng tối đa bộ kit thế hệ mới: `Horse` (ngựa sắt có khớp, phun lửa, chở người cưỡi `rider`), `Puppet age` (em bé lên ba trong nôi → cậu bé lớn dần → tráng sĩ vạm vỡ), `hold="bamboo"` (nhổ tre cả gốc quật giặc), `MotionTrail` (vệt sáng hào quang cưỡi mây bay về cõi bất tử).

- **Thể loại:** `co-tich` (kết hợp chất sử thi hào hùng của dân tộc)
- **Thời lượng:** ~3 phút 7 giây (9 cảnh, 5.630 khung hình ở 30 fps)

---

## 2. Nghiên cứu & Nguồn tham khảo

| Dữ kiện lịch sử / Dân gian | Nguồn 1 | Nguồn 2 | Trạng thái trong video |
|---|---|---|---|
| Đời vua Hùng Vương thứ sáu; người mẹ ướm vết chân to ở đồng mang thai, sinh con trai 3 tuổi chưa biết nói cười | *Đại Việt sử ký toàn thư* (Ngoại kỷ - Kỷ Hồng Bàng thị) | *Lĩnh Nam chích quái* (Truyện Đổng Thiên Vương) | Có (Cảnh 1) |
| Giặc Ân phương Bắc xâm lấn; vua Hùng tìm hiền tài; Gióng cất tiếng nói đầu tiên bảo mẹ mời sứ giả | *Đại Việt sử ký toàn thư* | *Việt điện u linh tập* & SGK Ngữ văn 6 | Có (Cảnh 2) |
| Vua rèn ngựa sắt, áo giáp sắt, roi sắt; dân làng gom gạo nuôi Gióng lớn nhanh như thổi | *Đại Việt sử ký toàn thư* | *Lĩnh Nam chích quái* | Có (Cảnh 3) |
| Giặc đến chân núi Trâu Sơn; Gióng vươn vai thành tráng sĩ cao lớn muôn trượng, mặc giáp cưỡi ngựa sắt phun lửa | *Đại Việt sử ký toàn thư* | *Lĩnh Nam chích quái* | Có (Cảnh 4) |
| Đánh giặc ở Trâu Sơn; roi sắt gãy, Gióng nhổ tre đằng ngà bên đường đánh tan quân thù | *Lĩnh Nam chích quái* | Truyền thuyết dân gian Phù Đổng | Có (Cảnh 5) |
| Thắng trận, tráng sĩ lên đỉnh núi Sóc Sơn (Vệ Linh) cởi áo giáp bay về trời; vua phong Phù Đổng Thiên Vương | *Đại Việt sử ký toàn thư* | *Việt điện u linh tập* | Có (Cảnh 6) |
| Dấu tích: tre đằng ngà ngả vàng vì lửa thiêu, ao hồ liên tiếp là vết chân ngựa sắt | *Lĩnh Nam chích quái* | Dân gian vùng Gia Lâm / Sóc Sơn | Có (Cảnh 7) |

---

## 3. Dấu hiệu nhận diện nhân vật (3 dấu hiệu nhận diện)

1. **Thánh Gióng (Tráng sĩ):**
   - **Gương mặt & Tuổi:** Thiếu niên dũng mãnh, nét mặt quyết tâm (`Driven`), tuyệt đối **không râu** (`facialHair: "None"`), tóc ngắn (`hair: "Short"`), khác hẳn hình tượng Ngô Quyền hay tướng lĩnh lớn tuổi.
   - **Trang phục (`GIONG`):** Giáp sắt màu xám bạc ánh kim (`armor: { fill: "#8d96a0", trim: "#dfe4e8" }`), hộ tâm kính sáng, áo choàng đỏ thẫm (`cape: "#9b1d20"`), mũ hộ đầu sắt `helmetDome`.
   - **Chiến mã & Vũ khí:** Cưỡi ngựa sắt khớp động phun lửa `Horse variant="iron" fire={1}`, tay cầm roi sắt dài và bụi tre đằng ngà nhổ cả gốc (`hold="bamboo"`).
2. **Thánh Gióng lúc nhỏ:**
   - Dùng `Puppet age="baby"` khi nằm nôi và `Puppet age={0.25..0.7}` khi lớn dần; trang phục mộc mạc áo nâu vải thô `vnNongDan`.
3. **Mẹ Gióng:**
   - Phụ nữ nông thôn Bắc Bộ xưa, áo tứ thân vạt nâu yếm đỏ thắm (`vnNuTuThan`), khăn mỏ quạ hiền hậu, nét mặt yêu thương chăm sóc (`SmileBig`, `Awe`).
4. **Sứ giả triều đình:**
   - Quan văn áo chầu xanh lam (`vnQuan`), mũ cánh chuồn, tay cầm loa rao lệnh và chiếu thư đỏ của vua Hùng.
5. **Quân giặc Ân:**
   - Tướng giặc `bacTuong` và quân lính `bacLinh` giáp đen/xanh sẫm, khiếp sợ bỏ chạy và quỳ hàng trước sức mạnh tráng sĩ.

---

## 4. Bảng phân cảnh theo KHUNG (theo chuẩn skill `dao-dien-hinh-anh`)

| Cảnh | Khung | Lời (câu nào) | Thấy gì | Cỡ / máy quay | Phông (mới / giữ / biến thể) | Chuyển sang khung sau | Vì sao |
|---|---|---|---|---|---|---|---|
| `intro` | K0.1 | Câu 0 (Xin chào...) | Host `vnThayDo` vẫy tay chào vui vẻ trên nền hoa rơi | Trung cận; zoom 1.0; đứng yên | Phông chào chung (bình yên) | Cắt thẳng | Giới thiệu người dẫn chuyện |
| `intro` | K0.2 | Câu 1 (Hôm nay mình kể...) | Thẻ HÔM NAY "THÁNH GIÓNG" bật ra; rặng tre xa xôi | Trung cảnh; zoom nhẹ 1.05 | Giữ phông | Fade sang Cảnh 1 | Nêu bật chủ đề huyền sử |
| `xuat-than` | K1.1 | Câu 0 (Thời Hùng Vương...) | Toàn cảnh làng Phù Đổng thanh bình, nhà tranh vách đất, rặng tre xanh ngát | Toàn cảnh; lia nhẹ từ trái sang phải | Mới: Làng quê ngày thanh bình | Cắt thẳng sang đặc tả | Thiết lập không gian thời gian cổ xưa |
| `xuat-than` | K1.2 | Câu 1 (Bà mẹ ra đồng ướm vết chân...) | **Dựng hành động:** Mẹ bước đi tới (`walkPose`), cúi ướm bàn chân nhỏ vào vết chân khổng lồ phát sáng huyền bí | Cận cảnh đặc tả mặt đất (zoom 1.3) | Biến thể: Cận cảnh đồng đất có vết chân thần | Cắt thẳng | Khoảnh khắc thụ thai thần kỳ đắt giá |
| `xuat-than` | K1.3 | Câu 2 (Lên ba tuổi không nói cười...) | Trong nôi tre, em bé Gióng (`Puppet age="baby"`) nằm ngoan, mẹ ân cần đứng bên | Trung cảnh nhà tranh (zoom 1.15) | Mới: Gian nhà ấm cúng | Fade sang Cảnh 2 | Nhấn mạnh sự lạ lùng trước khi có biến cố |
| `tieng-noi` | K2.1 | Câu 0 (Giặc Ân hung hãn tràn vào...) | Quân giặc Ân rầm rộ giương cờ đen, khói bụi u ám | Toàn cảnh; máy đẩy vào dồn dập | Mới: Biên ải khói mây u ám | Cắt thẳng | Báo động hiểm họa ngoại xâm |
| `tieng-noi` | K2.2 | Câu 1 (Nhà vua sai sứ giả...) | Sứ giả triều đình `vnQuan` cưỡi ngựa/đi nhanh gióng loa rao tìm người tài | Trung cảnh; lia theo sứ giả | Mới: Đường làng tìm hiền tài | Cắt thẳng | Cầu hiền tài cấp bách |
| `tieng-noi` | K2.3 | Câu 2 (Cậu bé cất tiếng nói đầu tiên...) | **Dựng hành động:** Gióng trong nôi ngồi bật dậy cất tiếng nói vang dội, mẹ kinh ngạc lùi lại | Cận cảnh; zoom 1.25 đẩy vào mặt Gióng | Biến thể: Cửa nhà tranh | Cắt thẳng | Tiếng nói đầu tiên làm rúng động non sông |
| `tieng-noi` | K2.4 | Câu 3 (Gặp sứ giả đòi ngựa sắt...) | Gióng dõng dạc nói; biểu tượng ngựa sắt, giáp sắt, roi sắt hiện lên | Trung cảnh; máy quay trang nghiêm | Giữ phông | Fade sang Cảnh 3 | Yêu cầu vũ khí thần kỳ |
| `nuoi-giong` | K3.1 | Câu 0 (Vua Hùng gom sắt đúc ngựa...) | **Dựng hành động:** Lò rèn đỏ rực, búa nện chan chát đúc ngựa sắt và roi sắt | Trung cảnh lò rèn; lửa bùng cháy | Mới: Lò rèn kinh đô đỏ lửa | Cắt thẳng | Khí thế toàn quốc chuẩn bị vũ khí |
| `nuoi-giong` | K3.2 | Câu 1 (Lớn nhanh như thổi, áo chật...) | **Dựng hành động:** Gióng lớn vút trên màn hình (`Puppet age` tăng từ 0.35 lên 0.75), áo căng chật ních | Cận cảnh Gióng (zoom 1.2) | Mới: Trước sân nhà | Cắt thẳng | Phép lạ lớn nhanh như thổi |
| `nuoi-giong` | K3.3 | Câu 2 (Cả làng gom gạo nuôi Gióng...) | Dân làng tấp nập gánh cơm, đội thúng gạo tới nuôi cậu bé | Toàn cảnh; lia ngang | Biến thể: Làng quê tấp nập nghĩa tình | Fade sang Cảnh 4 | Tình đoàn kết toàn dân nuôi anh hùng |
| `trang-si` | K4.1 | Câu 0 (Giặc đến Trâu Sơn; vươn vai...) | **Dựng hành động:** Gióng đứng dậy vươn vai, biến hình thành tráng sĩ khổng lồ `GIONG`, sấm sét rung trời | Trung cảnh chuyển sang góc thấp tôn vinh | Mới: Chân núi Trâu Sơn | Cắt thẳng | Khoảnh khắc chuyển mình vĩ đại |
| `trang-si` | K4.2 | Câu 1 (Cưỡi ngựa sắt phun lửa xuất trận...) | **Dựng hành động:** Ngựa sắt hí vang dựng vó (`rear`), Gióng nhảy lên yên, ngựa phi nước đại (`gallop`) phun luồng lửa lớn | Toàn cảnh rộng; máy rung và lia theo | Biến thể: Lửa đỏ chiến trận | Cắt thẳng sang trận đánh | Khí thế xuất quân dũng mãnh |
| `danh-giac` | K5.1 | Câu 0 (Múa roi sắt quật liên hồi...) | **Dựng hành động:** Gióng cưỡi ngựa sắt phi xông trận, vung roi sắt quét sạch giặc | Trung cảnh hành động; SpeedLines, rung giật | Mới: Chiến trường khói lửa Trâu Sơn | Cắt thẳng | Đòn tấn công phủ đầu giòn giã |
| `danh-giac` | K5.2 | Câu 1 (Roi gãy; nhổ tre đằng ngà quật...) | **Dựng hành động:** Roi sắt gãy đôi! Gióng cúi nhổ bụi tre đằng ngà (`hold="bamboo"`), quật túi bụi quân thù | Cận cảnh hành động (zoom 1.2); thẻ báo động | Biến thể: Bụi tre bật gốc khói lửa | Cắt thẳng | Tinh thần bất khuất, linh hoạt sáng tạo |
| `danh-giac` | K5.3 | Câu 2 (Giặc tan tác, cõi bờ bình yên...) | Quân giặc tháo chạy tan tác, tướng giặc quỳ lạy xin hàng; cờ giặc gãy đổ | Toàn cảnh rộng; máy lùi dần hé lộ | Biến thể: Khói lửa tan dần | Fade sang Cảnh 6 | Thắng lợi hoàn toàn, non sông sạch bóng thù |
| `bay-ve-troi` | K6.1 | Câu 0 (Phi thẳng lên đỉnh Sóc Sơn...) | Tráng sĩ cưỡi ngựa phi lên đỉnh non cao Sóc Sơn mây vờn sương phủ | Toàn cảnh hùng vĩ; máy quay hướng lên trời | Mới: Đỉnh núi Sóc Sơn tiên cảnh | Cắt thẳng | Không màng danh lợi về chốn thanh tịnh |
| `bay-ve-troi` | K6.2 | Câu 1 (Cởi giáp sắt, người ngựa bay về trời...) | **Dựng hành động:** Để giáp sắt trên đỉnh núi; người và ngựa bay chéo lên trời có vệt sáng `MotionTrail` lấp lánh | Góc rộng nhìn lên; máy đẩy theo hướng bay | Biến thể: Tầng mây vàng rực rỡ | Cắt thẳng | Bay về cõi bất tử thần tiên |
| `bay-ve-troi` | K6.3 | Câu 2 (Vua phong Phù Đổng Thiên Vương...) | Con dấu son uy nghiêm "PHÙ ĐỔNG THIÊN VƯƠNG" đập xuống giữa trời mây | Toàn cảnh; trang trọng | Giữ phông | Fade sang Cảnh 7 | Tôn vinh danh hiệu muôn đời |
| `dau-tich` | K7.1 | Câu 0 (Tre ngả vàng, ao hồ vết chân ngựa...) | Toàn cảnh những rặng tre đằng ngà vàng óng, chuỗi hồ ao in dấu chân ngựa | Toàn cảnh phong cảnh thanh bình | Mới: Thắng cảnh di tích Sóc Sơn | Cắt thẳng | Minh chứng ngàn năm của truyền thuyết |
| `dau-tich` | K7.2 | Câu 1 (Biểu tượng bất diệt lòng yêu nước...) | Con dấu vàng son "BẤT TỬ - KHÍ PHÁCH ĐẠI VIỆT" vững chãi giữa trời | Trung cảnh; ánh sáng chan hòa | Biến thể: Nắng rực rỡ | Fade sang LoiKet | Đúc kết bài học tinh thần dân tộc |
| `loi-ket` | K8.1 | Câu 0 (Câu chuyện đến đây là hết...) | Host `vnThayDo` vẫy tay tạm biệt; nút "ĐÃ ĐĂNG KÝ" và chuông rung sinh động | Trung cảnh ấm áp | Mới: Phông kết | Mờ đen kết thúc | Kêu gọi đăng ký và tương tác |

---

## 5. Âm nhạc theo giai đoạn (Chọn từ kho 88 bài thực tế)

| Cảnh | Giai đoạn (phase) | Mã bài hát chọn | Thể loại / Nhạc cụ | Lý do chọn |
|---|---|---|---|---|
| `intro` | `chao` | `a-dong-blossom-valley-in-paradise` | Sáo trúc, đàn tranh, phong vị Á Đông | Mở đầu thanh bình, đưa người xem vào không gian cổ tích |
| `xuat-than` | `mo-dau` | `a-dong-blossom-valley-in-paradise` | (tiếp nối bài trên) | Liền mạch không khí làng quê thuở dựng nước, không đổi nhạc vụn vặt |
| `tieng-noi` | `bien-co` | `cang-thang-tension` | Dàn dây kịch tính, dồn nén | Giặc xâm lược và tiếng gọi cứu nước nghẹt thở |
| `nuoi-giong` | `thu-thach` | `cang-thang-tension` | (tiếp nối bài trên) | Khẩn trương chuẩn bị vũ khí và lương thực cứu quốc |
| `trang-si` | `thu-thach` | `hung-trang-battle-theme-a` | Dàn nhạc giao hưởng hùng tráng, trống trận | Biến hình thành tráng sĩ, ngựa sắt xuất quân |
| `danh-giac` | `cao-trao` | `hung-trang-determined-pursuit-epic-orch` | Nhịp nhanh, dồn dập, hào khí xung trận | Trận huyết chiến Trâu Sơn quét sạch giặc Ân |
| `bay-ve-troi` | `ket` | `chien-thang-a-legend-will-rise-orchestra` | Khúc khải hoàn tráng lệ, thánh thót | Chiến thắng vẻ vang, người anh hùng hóa bất tử |
| `dau-tich` | `bai-hoc` | `yen-binh-down-the-river` | Giai điệu mộc mạc, sâu lắng, thanh bình | Dấu tích lịch sử và bài học bất diệt |
| `loi-ket` | `chao` | `yen-binh-down-the-river` | (tiếp nối bài trên) | Lời chào tạm biệt thân thiện và ấm áp |

---

## 6. Mục "Quyết định" (Tự quyết theo skill `mo-tip`)

1. **Mô típ:** `co-tich` kết hợp tinh thần sử thi anh hùng dân tộc.
2. **Thời lượng:** Bản đầy đủ 3 phút 7 giây (23 câu thuyết minh trọn vẹn, không cắt cụt).
3. **Giọng đọc:** Thiện Minh (VieNeu-TTS) — trầm ấm, đĩnh đạc, chuẩn xác từng câu (CER = 0.012).
4. **Hình ảnh nhân vật:** Thánh Gióng mang diện mạo riêng biệt `GIONG` (thiếu niên không râu, giáp sắt xám, áo choàng đỏ thẫm), khác biệt hoàn toàn với Ngô Quyền.
5. **Đạo cụ & hành động:** Ngựa sắt có khớp cử động thật (`Horse`), Gióng lớn nhanh bằng `age`, nhổ tre cả gốc `hold="bamboo"`, vệt sáng bay về trời `MotionTrail`.
6. **Thumbnail:** Tương phản cao, hình ảnh tráng sĩ Gióng dũng mãnh cưỡi ngựa sắt phun lửa bên cạnh tiêu đề lớn nổi bật và con dấu HÙNG VƯƠNG.

