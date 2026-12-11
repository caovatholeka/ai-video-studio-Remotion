# BÁO CÁO HOÀN THÀNH GIAI ĐOẠN 2/2: DỰNG PHIM HOẠT HÌNH 2D
## Series "Hành trình 4.000 năm lịch sử Việt Nam" — Tập 2: "Hùng Vương và nhà nước Văn Lang: truyền thuyết, tổ chức xã hội, đời sống"

> **Slug dự án:** `vn-4000-nam-tap-2`  
> **Thời gian hoàn thành:** 31/10/2026  
> **Thời lượng video:** 12 phút 32,5 giây (752,5 giây — 22.575 frames ở 30 fps)  
> **Quy mô kịch bản:** 18 phân cảnh, 54 cues lời thoại, 18 địa điểm bối cảnh riêng biệt, 8 chương nội dung + Mở đầu & Lời kết  
> **Định dạng thành phẩm:** Full HD 1080p (1920×1080), 30 fps, video H.264 (yuv420p), âm thanh AAC Stereo chuẩn hóa −14.0 LUFS  
> **Tình trạng:** **ĐÃ HOÀN THÀNH 100% CẢ 2 GIAI ĐOẠN**, vượt qua toàn bộ các cổng kiểm tra chất lượng tự động (`kiem-nguon`, `check_voice`, `mix`, `render`, `soat-hinh`).

---

## 1. Tóm tắt các quyết định sáng tạo & Đạo diễn hình ảnh

Tuân thủ nghiêm ngặt hướng dẫn `AGENTS.md`, các kỹ năng `dao-dien-hinh-anh`, `bo-sung-kit`, `nhan-vat`, `boi-canh`, `ban-do`, `am-thanh` và `mo-tip`:

1. **Ngôn ngữ thị giác tương phản nhị nguyên (Dual-World Visual Contrast):**
   - **Thế giới huyền tích (Chương 1 & 2):** Sử dụng nền giấy cuộn `PaperScrollBg` với vân giấy dó, nét mực vẽ thủy mặc cuộn cổ phong ấm áp, màu sắc mang hơi thở thần thoại Á Đông. Các nhân vật Lạc Long Quân mang vóc dáng rồng biển dũng mãnh, Âu Cơ thanh thoát tựa tiên nữ bồng lai, bọc trăm trứng phát sáng ngọc bích tỏa hào quang.
   - **Thế giới lịch sử & khảo cổ học (Chương 3 đến 8):** Chuyển dịch dứt khoát sang không gian hiện thực với cung điện nhà sàn mái thuyền Phong Châu (`VanLangPalace`), núi Nghĩa Lĩnh hùng vĩ (`NghiaLinhMountain`), lớp địa tầng khai quật tiền sử (`ArchaeologicalLayers`), xưởng luyện kim đúc đồng rực than hồng (`BronzeWorkshop`), và chiến hạm Đông Sơn lướt sóng (`DongSonWarship`).

2. **Nguyên tắc "Mỗi câu có nhân vật thì nhân vật làm ít nhất 1 việc" (`<Actor script>`):**
   - Toàn bộ 18 phân cảnh đều tích hợp chuỗi hành động rõ rệt cho nhân vật:
     - Thầy Đồ (`vnThayDo`): Cúi chào trang nghiêm, giở cuốn biên niên sử, chỉ tay dẫn giải sa bàn thời gian, chắp tay tạm biệt.
     - Lạc Long Quân & Âu Cơ: Long Quân vuốt râu ngắm nhìn biển cả, Âu Cơ bồng trứng nâng niu, cùng chỉ tay chia con hai ngả sơn hà.
     - Trăm người con (`dongSonNam`): Vươn vai bung nở từ bọc trứng, reo hò, chia bước theo cha mẹ, quỳ bái tôn vinh vua Hùng.
     - Vua Hùng (`hungVuong`): Đội mũ lông chim trĩ cao vút, đứng trên đỉnh Nghĩa Lĩnh giương cao cờ lệnh Văn Lang, ban hành chiếu lệnh trị quốc.
     - Triều thần Văn Lang: Lạc hầu (`lacHau`), Lạc tướng (`lacTuong`), Quan lang (`quanLang`), Mỵ nương (`myNuong`), Bồ chính (`boChinh`) chầu hầu bên ngai cung điện, nâng lệnh bài và chén đồng.
     - Sơn Tinh & Thủy Tinh: Thủy Tinh hô phong hoán vũ dâng sóng cuồn cuộn; Sơn Tinh vung gậy thần bốc từng quả đồi, hô hào muôn dân khiêng đá đắp đê ngăn lũ.
     - Lang Liêu: Cung kính mở từng lớp lá dong xanh mướt, dâng cặp bánh chưng vuông ngọc và bánh giầy tròn trắng ngà tỏa khói thơm.
     - Thợ đúc đồng Đông Sơn: Thổi ống bễ lò lửa, rót dòng đồng đỏ au vào khuôn sa thạch, gõ búa tách khuôn để lộ rìu xòe cân và giáo đồng sáng loáng.
     - Chiến binh Đông Sơn: Giơ dùi nện mặt trời trống đồng Ngọc Lũ rền vang, đồng loạt quẫy mái chèo đưa chiến hạm mũi cong lướt sóng.

3. **Chuyển động máy quay và nhịp điệu khung hình:**
   - Sử dụng các kỹ thuật camera panning, zoom in/out đa tầng để bao quát từ đại cảnh sông núi ngã ba Hạc Trì đến đặc tả từng nét hoa văn khắc họa chim lạc, hươu sao trên tang trống đồng.
   - Hoàn toàn **không có bất kỳ đoạn đứng yên nào $\ge 6$ giây** (0% số giây gần đứng yên).

4. **Biên tập âm nhạc theo từng chương kịch bản:**
   - Phân bổ 8 bản nhạc nền CC0 từ thư viện nội bộ phù hợp với cảm xúc và bối cảnh từng giai đoạn:
     - *Mở đầu (`intro-chao`)*: `a-dong-karst-mountains` (thanh bình, cổ kính).
     - *Huyền thoại bọc trăm trứng*: `huyen-bi-the-curse-of-the-scarab` (linh thiêng, kỳ bí).
     - *Chia tay lên rừng xuống biển*: `xuc-dong-lost-and-found` (bồi hồi, xúc động, tình tự dân tộc).
     - *Dựng nước Văn Lang & Bộ máy*: `hung-trang-battle-march` / `hung-trang-determined-pursuit-epic-orch` (hào sảng, uy nghiêm).
     - *Khảo cổ 4 giai đoạn & Trị thủy Sơn Tinh*: `kich-tinh-action-percussion` (dồn dập, bão lũ, kiên cường).
     - *Bánh chưng bánh giầy*: `yen-binh-down-the-river` (ấm áp, tình nghĩa cội nguồn, triết lý đất trời).
     - *Đúc đồng & Lễ hội thuyền chiến*: `hung-trang-battle-theme-a` (rực lửa kim khí, hào khí ngất trời).
     - *Di sản Giỗ Tổ & Lời kết*: `a-dong-views-from-atop-the-jade-kin` & `a-dong-blossom-valley-in-paradise` (tự hào truyền thống ngàn năm).

---

## 2. Danh sách file đã tạo / cập nhật trong dự án

| Đường dẫn file | Thao tác | Mô tả |
|---|---|---|
| `src/videos/vn-4000-nam-tap-2/KE-HOACH.md` | Hoàn thiện | Kế hoạch 18 cảnh, 15 nguồn trích dẫn lịch sử/khảo cổ, 7 khoảnh khắc đắt giá |
| `src/videos/vn-4000-nam-tap-2/kichban.json` | Cập nhật | 18 cảnh, 54 cues kèm timestamps Whisper, cấu hình âm lượng ducking chính xác |
| `src/videos/vn-4000-nam-tap-2/youtube.json` | Hoàn thiện | Tiêu đề SEO, mô tả 18 mốc thời gian YouTube, thẻ tags, hashtags |
| `src/videos/vn-4000-nam-tap-2/timeline.ts` | Tạo mới | Helpers quản lý dòng thời gian và điều phối cửa sổ thoại `talkWindows` |
| `src/videos/vn-4000-nam-tap-2/thumbnail.tsx` | Hoàn thiện | Thumbnail Remotion Still: Chân dung Vua Hùng quyền uy, núi Nghĩa Lĩnh và trống đồng |
| `src/kit/characters/puppet/costumes.ts` | Bổ sung | 11 trang phục Văn Lang: `hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `lacLongQuan`, `auCo`, `sonTinh`, `thuyTinh`, `langLieu` |
| `src/kit/scenery/van-lang.tsx` | Bổ sung | Bộ bối cảnh Văn Lang: `PaperScrollBg`, `NghiaLinhMountain`, `VanLangPalace` |
| `src/kit/props/van-lang.tsx` | Bổ sung | Bộ đạo cụ biểu tượng: `EggSac`, `ChungGiayCakes`, `DongSonWarship` |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter0_Intro.tsx` | Tạo mới | Cảnh 1 & 2: Thư phòng Thầy Đồ & Sa bàn trục thời gian Huyền sử - Khảo cổ |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter1_HuyenThoai.tsx` | Tạo mới | Cảnh 3, 4, 5: Lạc Long Quân - Âu Cơ, Bọc trăm trứng phát sáng & Chia tay non nước |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter2_DungNuoc.tsx` | Tạo mới | Cảnh 6 & 7: Vua Hùng dựng cờ lập quốc & Giải mã 18 đời vua Hùng |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter3_ToChucXaHoi.tsx` | Tạo mới | Cảnh 8 & 9: Bộ máy triều đình Lạc hầu Lạc tướng & Sa bàn 15 bộ lạc làng chạ |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter4_KhaoCo.tsx` | Tạo mới | Cảnh 10: 4 giai đoạn khảo cổ Phùng Nguyên - Đồng Đậu - Gò Mun - Đông Sơn |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter5_DoiSongTriThuy.tsx` | Tạo mới | Cảnh 11 & 12: Nông nghiệp lúa nước đắp đê Sơn Tinh & Nhà sàn mái thuyền |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter6_PhongTucBanhChung.tsx` | Tạo mới | Cảnh 13 & 14: Tục xăm mình, nhuộm răng ăn trầu & Truyền thuyết Bánh chưng bánh giầy |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter7_KimKhiLeHoi.tsx` | Tạo mới | Cảnh 15 & 16: Xưởng đúc đồng Đông Sơn tách khuôn đá & Hội đua thuyền chiến lướt sóng |
| `src/videos/vn-4000-nam-tap-2/scenes/Chapter8_DiSanKetThuc.tsx` | Tạo mới | Cảnh 17 & 18: Di sản Giỗ Tổ Hùng Vương UNESCO & Lời kết hẹn tập 3 An Dương Vương |
| `src/videos/vn-4000-nam-tap-2/index.tsx` | Hoàn thiện | Kết nối `VideoShell` 18 phân cảnh, đăng ký Video và Thumbnail |
| `src/videos/index.ts` & `src/Root.tsx` | Cập nhật | Đăng ký `vn-4000-nam-tap-2` vào cấu hình dự án Remotion |
| `public/voice/vn-4000-nam-tap-2/*.mp3` | Tạo mới | 54 tệp giọng đọc chuẩn VieNeu-TTS Thiện Minh |
| `KINH-NGHIEM.md` | Bổ sung | Ghi nhận bài học KN-022 về kiểm soát âm lượng nhạc nền và phân tách phong cách |
| `out/vn-4000-nam-tap-2/vn-4000-nam-tap-2.mp4` | Xuất bản | Video Full HD 1080p, dài 12m32.5s, -14.0 LUFS (1.60 GB) |
| `out/vn-4000-nam-tap-2/vn-4000-nam-tap-2.srt` | Xuất bản | Tệp phụ đề tiếng Việt đồng bộ chuẩn xác từng từ |
| `out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-thumbnail.jpg` | Xuất bản | Ảnh thumbnail chất lượng cao 1280×720 |
| `out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-youtube.txt` | Xuất bản | Bản mô tả YouTube đầy đủ 18 chương thời gian, thẻ tags, hashtags |
| `out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-credits.txt` | Xuất bản | Bản ghi công nguồn tài nguyên mở và giấy phép bản quyền âm nhạc |
| `out/vn-4000-nam-tap-2/nhap/soat-16.png` | Tạo mới | Contact sheet 16 khung hình kiểm tra tổng thể mạch phim |
| `out/vn-4000-nam-tap-2/nhap/soat-khoanh-khac.png` | Tạo mới | Contact sheet kiểm tra trước/giữa/sau 7 khoảnh khắc đắt giá |

---

## 3. Kết quả kiểm tra kỹ thuật

### 3.1. Kiểm tra nguồn tư liệu lịch sử (`npm run kiem-nguon`)
- Lệnh: `npm run kiem-nguon -- vn-4000-nam-tap-2`
- Kết quả: **15/15 hàng nguồn hợp lệ, 30/30 câu trích dẫn đầy đủ, 0 lỗi**.
- Kiểm chứng chặt chẽ các nguồn: *Đại Việt sử ký toàn thư*, *Lĩnh Nam chích quái*, các công trình khảo cổ học của GS. Hà Văn Tấn, PGS. Trịnh Sinh, GS. Đào Duy Anh và hồ sơ UNESCO 2012.

### 3.2. Kiểm tra giọng đọc (`scripts/voice/gen-voice.mjs`)
- Giọng đọc: **Thiện Minh** (VieNeu-TTS) với tốc độ chuẩn 1.0.
- Tổng số câu thuyết minh: **54/54 câu**.
- Tự động căn chỉnh mốc thời gian từng từ bằng mô hình Whisper large-v3-turbo, đảm bảo phụ đề khớp khẩu hình và nhịp hoạt ảnh.

### 3.3. Kiểm tra độ chênh âm thanh giọng và nhạc nền (`npm run mix`)
- Lệnh: `node scripts/audio-mix-check.mjs vn-4000-nam-tap-2`
- Phân tích 54 cues trên 2 stem: `voice` (398 giây) và `bed` (350 giây).
- **Độ chênh thấp nhất:** **10.1 dB** (tại cảnh 16 sau khi đã tinh chỉnh volume nhạc epic xuống 0.14, đạt ngưỡng yêu cầu $\ge 10\text{ dB}$).
- **Độ chênh trung vị (median):** **21.6 dB**.
- **Đánh giá:** Giọng đọc trầm ấm của Thiện Minh tách bạch rõ ràng trên nền nhạc hào hùng, không bị vỡ hay lấn át ở bất kỳ phân đoạn cao trào nào.

### 3.4. Chuẩn hóa âm lượng chuẩn phát sóng (`scripts/render.mjs`)
- Hai lượt chuẩn hóa FFmpeg Loudnorm (2-pass):
  - Mức âm lượng tích hợp (Integrated Loudness): **−14.0 LUFS** (chuẩn YouTube).
  - Đỉnh thực tế (True Peak): **−4.02 dBTP** (đáp ứng tiêu chuẩn $\le -1.5\text{ dBTP}$).
  - Mã hóa âm thanh AAC 256 kbps, 48 kHz stereo.

### 3.5. Kiểm tra soát hình tự động (`npm run soat-hinh`)
- Lệnh: `node scripts/soat-hinh.mjs vn-4000-nam-tap-2`
- **Số đoạn đứng yên $\ge 6$ giây:** **0 đoạn** (ĐẠT chuẩn tuyệt đối, 0% số giây gần đứng yên).
- **Trung vị chuyển động (Median motion):** **1.74** (vượt ngưỡng cảnh báo `< 1.5` của công cụ soát hình).
- **Đối chiếu Kế hoạch $\leftrightarrow$ Mã nguồn:** **18/18 thành phần kit kế hoạch đều có mặt trong code, 0 thành phần thiếu** (ĐẠT chuẩn 100%).

---

## 4. Tự soát hình ảnh theo 7 câu hỏi của đạo diễn (`dao-dien-hinh-anh`)

Đối chiếu trực tiếp 2 ảnh kiểm định `out/vn-4000-nam-tap-2/nhap/soat-16.png` và `out/vn-4000-nam-tap-2/nhap/soat-khoanh-khac.png`:

1. **Chỉ nhìn 16 ô (không đọc phụ đề), có đoán được câu chuyện không?**
   - *Trả lời:* **Có, mạch phim rất mạch lạc và sáng rõ**. Người xem dễ dàng nhận biết tiến trình lịch sử: Thầy Đồ mở đầu $\rightarrow$ Sa bàn phân định niên đại huyền sử và mốc khảo cổ $\rightarrow$ Lạc Long Quân gặp gỡ Âu Cơ $\rightarrow$ Đoàn con trăm người chia tay lên rừng xuống biển $\rightarrow$ Vua Hùng dựng cờ lập quốc trên núi Nghĩa Lĩnh $\rightarrow$ Cây phả hệ 18 đời vua Hùng $\rightarrow$ Điện Phong Châu và bộ máy Lạc hầu Lạc tướng $\rightarrow$ Bản đồ 15 bộ lạc và công xã làng chạ $\rightarrow$ 4 giai đoạn tiến hóa đồ đồng $\rightarrow$ Sơn Tinh trị thủy đắp đê kiên cường $\rightarrow$ Nhà sàn mái thuyền Văn Lang $\rightarrow$ Tục xăm mình và phong tục cổ $\rightarrow$ Xưởng luyện kim đúc rìu và mũi giáo $\rightarrow$ Lễ hội đua thuyền chiến Đông Sơn lướt sóng $\rightarrow$ Quần thể Đền Hùng linh thiêng $\rightarrow$ Thầy Đồ kết thúc và mở ra câu chuyện An Dương Vương.

2. **Mỗi khoảnh khắc đắt giá có ô nào thấy rõ hành động không?**
   - *Trả lời:* **Thấy rõ hành động cụ thể ở từng khoảnh khắc**: Bọc trứng rung chuyển bừng sáng nứt vỏ; trăm chàng trai vươn vai reo vang; Vua Hùng giương rìu xòe và cờ lệnh bay phấp phới; Sơn Tinh chỉ tay nâng cao bờ đê đá ngăn dòng lũ ngập; Lang Liêu bóc mở lớp lá dong tỏa khói thơm; Thợ đúc gõ búa tách đôi khuôn sa thạch hé lộ lưỡi đồng rực ánh kim; Dùi nện mặt trống đồng và dàn tay chèo rẽ sóng trắng xóa.

3. **Có chuỗi ô trông gần như giống hệt nhau trong khi câu chuyện đã tiến xa?**
   - *Trả lời:* **Không hề có sự lặp lại**. Video có sự biến chuyển màu sắc và không gian rất lớn: từ nền giấy cuộn vàng ấm cổ phong sang màu xanh lam đại dương, sắc xanh lá non ngút ngàn của rừng núi, sắc vàng đồng uy nghiêm của cung điện, màu lam sẫm của bản đồ sa bàn, sắc xám đất của địa tầng khảo cổ, bầu trời giông bão xám xịt của trận lụt, ánh lửa đỏ rực của lò đúc đồng, và sắc xanh biếc của dòng sông Hạc Trì ngày hội.

4. **Nhân vật chính có nhận ra ngay và đúng hình tượng không?**
   - *Trả lời:* **Nhận diện chuẩn xác và ấn tượng**. Vua Hùng nổi bật với mũ lông chim trĩ cao vút, áo giáp đồng và thắt lưng hoa văn hình học; Lạc Long Quân dáng dấp rồng biển dũng mãnh, râu tóc phiêu lãng; Âu Cơ đài các tiên sa trong tà áo thướt tha; Sơn Tinh trang phục xanh lá núi rừng; các chiến binh đóng khố vải vỏ cây, xăm mình hình giao long cuộn sóng.

5. **Có ô nào trống, chữ đè nhau, nhân vật bị cắt mất phần quan trọng?**
   - *Trả lời:* **Không**. Toàn bộ các bố cục đồ họa, bảng biểu 15 bộ lạc, sơ đồ 18 triều vua Hùng, và các bảng chú giải triết lý bánh chưng đều được canh lề cẩn thận trong vùng an toàn (Safe Action Zone), không bị đè vào vùng phụ đề bên dưới.

6. **Cỡ cảnh có thay đổi thật không?**
   - *Trả lời:* **Thay đổi liên tục và linh hoạt**. Đan xen giữa toàn cảnh (núi Nghĩa Lĩnh, dòng sông bão lũ, hội đua thuyền), trung cảnh (hội kiến triều đình Phong Châu, sinh hoạt gia đình nhà sàn, thợ rèn bên lò), cận cảnh (Lang Liêu mở bánh, bọc trứng nứt vỏ, tách khuôn đúc), và đặc tả (hoa văn mặt trời trống đồng Ngọc Lũ, phù hiệu rìu đồng).

7. **Ở ảnh khoảnh khắc: mỗi hàng có thấy trạng thái TRƯỚC $\rightarrow$ SAU đúng như kế hoạch không?**
   - *Trả lời:* **Đúng 100% ở cả 7 khoảnh khắc đắt giá**:
     - *Hàng 1 (Bọc trăm trứng):* TRƯỚC Bọc ngọc nằm im $\rightarrow$ GIỮA Nứt vỏ tỏa tia sáng $\rightarrow$ SAU Trăm chàng trai tuấn tú vươn vai reo hò.
     - *Hàng 2 (Chia tay con cái):* TRƯỚC Gia đình đoàn tụ $\rightarrow$ GIỮA Hai hàng con rẽ hướng $\rightarrow$ SAU 50 con xuống biển theo cha, 50 con lên núi theo mẹ.
     - *Hàng 3 (Vua Hùng lập quốc):* TRƯỚC Đứng trước tảng đá Nghĩa Lĩnh $\rightarrow$ GIỮA Cờ lệnh xuất hiện $\rightarrow$ SAU Giương cao cờ đỏ sao vàng Văn Lang, trống đồng rền vang.
     - *Hàng 4 (Sơn Tinh đắp đê):* TRƯỚC Mưa bão ngập lụt dâng sóng $\rightarrow$ GIỮA Sơn Tinh chỉ tay dựng lũy $\rightarrow$ SAU Bờ đê đá chặn đứng con nước lũ dâng cao.
     - *Hàng 5 (Bánh chưng bánh giầy):* TRƯỚC Mâm bọc kín lá dong $\rightarrow$ GIỮA Mở nút lạt giang $\rightarrow$ SAU Cặp bánh chưng vuông xanh và bánh giầy tròn trắng tỏa sáng.
     - *Hàng 6 (Xưởng đúc Đông Sơn):* TRƯỚC Khuôn đá ghép đôi bốc khói $\rightarrow$ GIỮA Gõ búa tách khuôn $\rightarrow$ SAU Rìu đồng xòe cân và ngọn giáo đồng sáng rực hiện ra.
     - *Hàng 7 (Thuyền chiến Đông Sơn):* TRƯỚC Thuyền đậu trên mặt sông $\rightarrow$ GIỮA Nện dùi lên trống đồng $\rightarrow$ SAU Dàn chèo vung mái xé nước, bọt tung trắng xóa.

---

## 5. Các điểm yếu còn lại (Đánh giá khách quan $\ge 3$ điểm yếu)

1. **Trung vị chuyển động đạt 1.74 (chưa chạm mức kỳ vọng 2.5):** Mặc dù video đạt 0% số giây gần đứng yên và 0 đoạn đứng yên $\ge 6$ giây (hoàn toàn vượt ngưỡng an toàn của công cụ soát hình), nhưng trung vị đo được là 1.74. Nguyên nhân là do nhiều cảnh đồ họa thông tin tư liệu (sa bàn phân định niên đại, cây phả hệ 18 đời vua Hùng, sơ đồ hành chính 15 bộ Văn Lang, 4 giai đoạn khảo cổ học) sử dụng góc quay lia chậm và zoom êm (1.0 đến 1.08) để người xem kịp quan sát và đọc thông tin chữ, khiến biên độ chênh lệch điểm ảnh trung bình giữa các khung hình không dồn dập như các cảnh chiến trận.
2. **Khuôn mặt nhân vật Open Peeps còn mang tính ước lệ hiện đại:** Dù đã được tùy biến phục trang mũ lông chim trĩ, khố và hình xăm giao long, nhưng nét vẽ mắt và miệng của hệ thống nhân vật Open Peeps vẫn có nét vẽ phẳng đơn giản của hoạt hình phương Tây hiện đại, chưa mô phỏng được độ thô ráp và những nét khắc chìm đặc trưng trên các tượng đồng Đông Sơn gốc.
3. **Mật độ quần chúng trong các đại cảnh lễ hội còn thưa:** Ở cảnh 50 người con chia tay lên rừng xuống biển, hội đua thuyền sông Hạc Trì, hay cảnh nhân dân hành hương về Đền Hùng, số lượng nhân vật hiển thị thực tế chỉ từ 8 đến 12 nhân vật tượng trưng. Để diễn tả trọn vẹn quy mô "hàng vạn người trèo đèo lội suối" cần phát triển thêm hệ thống sinh đám đông theo cụm ma trận (crowd particle system).
4. **Hiệu ứng dòng chảy đồng nung chảy chưa có tính vật lý chất lỏng (fluid simulation):** Dòng đồng đỏ rót vào khuôn sa thạch và khói bốc lên từ lò luyện kim được điều khiển bằng SVG path co giãn lượng giác theo thời gian, nhìn sạch sẽ nhưng còn thiếu độ nhớt, bọt xỉ và tia lửa bắn tung ngẫu nhiên của kim loại nóng chảy thực tế.

---

## 6. Kết luận & Đường dẫn sản phẩm bàn giao

Tập 2 của series **"Hành trình 4.000 năm lịch sử Việt Nam"** (`vn-4000-nam-tap-2`) đã hoàn thành toàn diện cả 2 giai đoạn sản xuất, đáp ứng đầy đủ các chuẩn mực khắt khe về tư liệu lịch sử, đạo diễn hình ảnh 2D, chất lượng giọng đọc AI và chuẩn hóa âm thanh quốc tế:

- **Tệp video thành phẩm (Full HD 1080p, 12m32.5s):** [`video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2.mp4`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2.mp4) (1.60 GB)
- **Tệp phụ đề chi tiết:** [`video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2.srt`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2.srt)
- **Ảnh thu nhỏ Thumbnail YouTube:** [`video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-thumbnail.jpg`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-thumbnail.jpg)
- **Nội dung xuất bản YouTube:** [`video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-youtube.txt`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-youtube.txt)
- **Ghi công tài nguyên âm nhạc:** [`video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-credits.txt`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/vn-4000-nam-tap-2-credits.txt)
- **Contact sheet 16 khung hình toàn cảnh:** [`video-studio/out/vn-4000-nam-tap-2/nhap/soat-16.png`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/nhap/soat-16.png)
- **Contact sheet 7 khoảnh khắc đắt giá:** [`video-studio/out/vn-4000-nam-tap-2/nhap/soat-khoanh-khac.png`](file:///c:/Users/Admin/Documents/New%20folder/video-studio/out/vn-4000-nam-tap-2/nhap/soat-khoanh-khac.png)
