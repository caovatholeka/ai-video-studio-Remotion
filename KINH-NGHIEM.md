# Sổ kinh nghiệm

Ghi theo skill `bo-sung-kit`. Mỗi bài học có nguồn, nguyên nhân, hướng xử lý, trạng thái. Mới nhất ở trên.

---

### KN-033 · 2026-11-12 · ly-bi-van-xuan-3p-b · nguồn: tự soát hình sau góp ý người dùng
- **Quan sát:** Khi ép câu chuyện lịch sử đi qua 10 cổng, chỉ số chuyển động vẫn có thể thấp dù đã có quân và đạo cụ hành động; lớp bụi nhỏ không đủ thay thế chuyển động máy quay.
- **Bài học:** Cảnh diễn phải có quan hệ nhân quả nhìn thấy được và chuyển động lớn theo khung: quân tiến/rút, cờ đổi trạng thái, thuyền rời lau, đồng thời có máy quay đẩy–lùi hỗ trợ để không bị thành slideshow.
- **Hướng xử lý (đã làm):** viết đồ diễn dùng chung trong `src/kit/dien/`, dựng cảnh `tu-dung` theo 3 nhịp trước–trong–sau, thêm camera push/pull deterministic bằng `useCurrentFrame()` + `ip()`, rồi đo lại bằng `npm run soat-hinh`.
- **Giới hạn còn lại:** đội hình đám đông vẫn mang tính khái quát; một số establishing còn phẳng; bản đồ phải giữ nhãn “vị trí phỏng đoán” khi sử liệu chưa chắc chắn.
- **Trạng thái:** đã áp dụng cho video Lý Bí; chỉ số chuyển động sau render là 5.70.

### KN-033 · 2026-11-12 · ly-bi-van-xuan-3p-b · nguồn: người dùng xem bản -b (model Codex thấp hơn)
- **Quan sát:** 11 cảnh diễn, đúng thời kỳ, tự làm 5 trang phục thế kỷ 6 — luật KN-032 có tác dụng. Nhưng: 0 thẻ tên, 0 bản đồ; trận đánh chỉ là hàng lính TỰ VẼ (đầu tròn, thân hình thang, `src/kit/dien/DoanQuan.tsx`) trượt ngang, không ai chém, không ai ngã — dù kit có sẵn `Actor` strike/react, kiếm, giáo.
- **Nguyên nhân:** (1) luật đẩy cảnh diễn mà không bắt giữ thẻ tên/bản đồ → agent bỏ hẳn (lỗi luật, model nào cũng mắc); (2) skill chỉ liệt kê Actor "đi, chạy", không có công thức đánh nhau, không cấm tự vẽ người; (3) model yếu chọn tự vẽ thay vì đọc kit.
- **Hướng xử lý (đã làm):** mẫu khung `TranDanh` (Claude dựng: dàn hàng, cung thủ + cây cung + tư thế giương/buông, xông vào, đổi đòn, ngã, chạy, reo); cổng: thẻ tên cho nhân vật chính, ≥ 1 bản đồ cho lịch sử, TranDanh tính là cảnh diễn; skill: công thức đánh nhau bằng Actor, cấm tự vẽ người.
- **Trạng thái:** đã làm 12/11/2026, chờ chạy lại.

---

### KN-032 · 2026-11-12 · ly-bi-van-xuan-3p · nguồn: người dùng ("video nào cũng hao hao giống nhau", "map chỉ phân biệt đất và biển")
- **Quan sát:** bản Lý Bí 3 phút (Codex, một phiên) qua đủ 10 cổng nhưng 26/26 khung là mẫu dựng sẵn, 0 cảnh diễn, mặt Lý Bí 5 lần, cờ 4 lần, nhà sàn Văn Lang cho thế kỷ 6, dấu năm "năm năm trăm bốn mươi bốn", không làm kit mới. Bạch Đằng (Claude, không theo luật nào) đẹp vì mỗi cảnh là một màn diễn có nhân quả tính theo thời gian.
- **Bài học:** (1) Luật cũ khuyến khích tránh tự dựng ("chỉ khi không mẫu nào làm được") và cho khoảnh khắc qua bằng cận mặt → agent chọn đường dễ. (2) Cổng đo cấu trúc (số khung, % cận, máy trôi) thì mẫu dựng sẵn qua dễ dàng, không đo được "có chuyện xảy ra". (3) Đồ gắn thời kỳ phải có nhãn, nếu không agent mượn đồ thời khác. (4) Bản đồ chỉ có đất/biển là thiếu thông tin địa lý.
- **Hướng xử lý (đã làm):** skill `canh-dien` + thư viện cảnh mẫu; dây chuyền: `yTuong` mỗi chương, khoảnh khắc = cảnh diễn có ≥ 3 nhịp `dien`, ≥ 25% thời lượng cảnh diễn, chân dung một người ≤ 2/chương, hiện vật 1 lần, `thoiKy` + nhãn thời kỳ trong mau.json, số ghi chữ số; đồ diễn `do-dien` agent tự làm vào `src/kit/dien/`; `anh-khung` chụp từng nhịp. Bản đồ: bóng núi theo độ cao thật, sông, hồ, ký hiệu núi, `songThem`.
- **Giới hạn:** chưa thấy agent dựng cảnh diễn lần nào; nếu cảnh diễn Codex làm vẫn xấu thì Claude làm sẵn vài đồ diễn nền.
- **Trạng thái:** đã làm 12/11/2026, chờ chạy lại Lý Bí 3 phút.

---

### KN-031 · 2026-11-04 · tính năng Face nhận dạng & nét mặt đặc thù nhân vật · nguồn: người dùng góp ý
- **Quan sát:** Các nhân vật dù đã tự vẽ trang phục riêng nhưng khuôn mặt, kiểu dáng và nét mặt vẫn dùng chung từ các mẫu cơ bản của Open Peeps, khiến các nhân vật lịch sử, danh nhân trông na ná nhau, thiếu đặc điểm nhận dạng độc bản (ví dụ: Hitler thiếu ria mép bàn chải dưới mũi; Stalin thiếu ria mép rậm; Bác Hồ/Khổng Tử thiếu chòm râu dài bạc; cướp biển/chiến tướng thiếu vết sẹo mắt...).
- **Bài học & Giải pháp kỹ thuật:**
  1. **Xây dựng module `src/kit/characters/features.tsx`:** Cho phép vẽ đè các đặc điểm nhận dạng khuôn mặt trực tiếp lên tọa độ đầu Open Peeps cho cả `Bust` và `Puppet`: `hitlerMustache`, `hitlerHairLock`, `stalinMustache`, `fuManchu`, `longBeard`, `eyeScarLeft`, `eyeScarRight`, `cheekScar`, `monocle`, `roundGlasses`, `aviatorGlasses`, `eyepatch`, `moleLip`, `cigar`, `pipe`, `warPaint`.
  2. **Quy trình bắt buộc cho Biên kịch & Đạo diễn:** Khi làm về nhân vật lịch sử/nổi tiếng, bắt buộc phải tìm hiểu 1–3 đặc điểm nhận dạng ngoại hình nổi bật nhất của nhân vật để đưa vào `nhanVat.dauHieu` và mảng `features` trong `costumes.ts` hoặc `phan-canh.json`.
  3. **Kỹ sư kit vẽ thêm khi thiếu:** Nếu nhân vật cần đặc điểm nhận dạng mới chưa có trong kit, kỹ sư kit / thợ vẽ phải vẽ thêm component feature mới vào `src/kit/characters/features.tsx`, tuyệt đối không để nhân vật mờ nhạt chung khuôn mặt.
- **Hướng xử lý:** Tạo `src/kit/characters/features.tsx`, tích hợp vào `Bust.tsx`, `Puppet.tsx`, `costumes.ts`, `Portrait.tsx`, cập nhật `.claude/skills/dao-dien-hinh-anh/SKILL.md`, `.claude/skills/doi-ngu/SKILL.md` và đồng bộ qua `.agents/skills/`.
- **Trạng thái:** đã hoàn thành và kiểm tra an toàn hồi quy SSIM 1.0000 ngày 04/11/2026.

---

### KN-030 · 2026-11-04 · tự động dọn dẹp nháp sau khi xong video · nguồn: người dùng góp ý
- **Quan sát:** Sau khi video hoàn thành và nghiệm thu, thư mục nháp `out/<slug>/nhap/` (chứa hàng trăm ảnh tĩnh thử nghiệm, stem âm thanh đo mix, render thử...) vẫn còn nằm lại chiếm hàng trăm MB; các file tạm render đa luồng của Remotion trong ổ đĩa tích tụ hàng chục GB nếu không được dọn dẹp.
- **Bài học & Quy tắc bắt buộc:**
  - **Mọi video khi làm xong bắt buộc phải dọn dẹp:** Sau khi lệnh cổng tổng in `✔ ĐẠT ĐỦ 10 BƯỚC` và xuất báo cáo bàn giao, hệ thống **bắt buộc phải chạy tự động mốc M10** (`npm run don-dep -- <slug> --xoa`) để xoá sạch toàn bộ thư mục nháp `out/<slug>/nhap/`.
  - Bộ file bàn giao chính thức tại `out/<slug>/` (`.mp4`, `.srt`, `thumbnail.jpg`, `youtube.txt`, `credits.txt`, `bao-cao.md`) được giữ nguyên vẹn 100%.
- **Hướng xử lý:** Bổ sung mốc M10 vào `.claude/skills/day-chuyen/SKILL.md`, cập nhật Vai 7 trong `.claude/skills/doi-ngu/SKILL.md`, `.claude/skills/don-dep/SKILL.md` và đồng bộ qua `.agents/skills/`.
- **Trạng thái:** đã cập nhật ngày 04/11/2026.

---

### KN-029 · 2026-11-04 · bắt buộc có intro & outro kênh · nguồn: người dùng góp ý
- **Quan sát:** Các video chạy qua dây chuyền tự động có xu hướng vào thẳng câu hỏi hoặc nội dung chính ngay giây đầu tiên và kết thúc đột ngột ngay sau cao trào (thiếu phần chào hỏi, giới thiệu chủ đề rõ ràng ở đầu và thiếu lời cảm ơn, lời chào tạm biệt, kêu gọi đăng ký kênh ở cuối).
- **Bài học & Quy tắc bắt buộc:**
  1. **Mở đầu (Intro, 15–25 giây):** Phải có lời chào ngắn gọn của host, giới thiệu chủ đề video hấp dẫn (tiêu đề lớn, câu hỏi/hook gây tò mò) bằng `IntroChao`. Tránh chào hỏi dông dài nhưng không được bỏ qua lời chào.
  2. **Kết thúc (Outro, 15–25 giây):** Phải có phần đúc kết ngắn gọn, lời cảm ơn người xem và **kêu gọi hành động (Call-to-Action)**: like, chia sẻ và đăng ký kênh (`LoiKet`) để giữ chân khán giả cho các tập tiếp theo.
- **Hướng xử lý:** Cập nhật vào `.claude/skills/day-chuyen/SKILL.md`, `.claude/skills/doi-ngu/SKILL.md`, `.claude/skills/dao-dien-hinh-anh/SKILL.md`, `motifs.ts` và đồng bộ qua `.agents/skills/`.
- **Trạng thái:** đã cập nhật ngày 04/11/2026.

---

### KN-028 · 2026-11-04 · bối cảnh theo nhân vật, nhà nước & cảnh chiến trường · nguồn: người dùng góp ý
- **Quan sát:** Người dùng phát hiện hai điểm yếu lớn về mặt thị giác trong video:
  1. Đang có hiện tượng nói về nhiều nhà nước, triều đại hoặc phe phái khác nhau nhưng lại dùng chung 1 background cung điện (ví dụ: gán ép một phông `cung-dien` chung cho cả Âu Lạc, Nam Việt, Hán triều...). Khi chuyển sang nhân vật khác vẫn giữ nguyên bối cảnh cũ gây nhầm lẫn không gian.
  2. Cảnh chiến tranh, xung đột quân sự dàn dựng còn sơ sài: thiếu bối cảnh chiến trường thực thụ, lính ít hoặc thiếu phân tầng, tướng lĩnh chưa nổi bật, vũ khí thiếu thốn hoặc lặp lại đơn điệu.
- **Bài học & Quy tắc bắt buộc:**
  1. **Bối cảnh gắn liền nhân vật & nhà nước:** Nếu không phải đang nói về cùng 1 nhân vật (hoặc cùng một chuỗi hành động liền mạch) thì **không được dùng lại bối cảnh**. Mỗi nhân vật mới xuất hiện (ở địa bàn, phe phái, tổ chức khác) **phải có bối cảnh mới**. Khi nói về nhiều nhà nước/triều đại khác nhau, **mỗi nhà nước bắt buộc phải có phông cung điện / đại điện riêng biệt** (kiến trúc, rèm trướng, ngai vàng, cột trụ, hoa văn, màu sắc). Thiếu bối cảnh thì kỹ sư kit / thợ dựng phải vẽ thêm vào kit, cấm dùng chung 1 background.
  2. **Xây dựng cảnh chiến trường đúng tầm vóc:** Phải xây dựng bối cảnh chiến trường đặc thù (sa trường, doanh trại, ải hiểm, khói lửa chiến trận, cờ xí phấp phới). Quân lính đông đảo phân tầng (tiền cảnh, trung cảnh, hậu cảnh qua `Crowd`/`Puppet`). Tướng chỉ huy phải thực sự nổi bật (giáp trụ uy nghi, cờ soái lệnh, thú cưỡi, tư thế chỉ huy). Vũ khí đầy đủ và đa dạng (gươm, đao, giáo, kích, cung nỏ, khiên chắn). **Nếu kit chưa đủ đa dạng vũ khí thì kỹ sư kit / thợ dựng bắt buộc phải vẽ thêm SVG vũ khí mới vào `src/kit/props/`**, tuyệt đối không để lính tay không.
- **Hướng xử lý:** Cập nhật quy tắc bắt buộc vào `.claude/skills/dao-dien-hinh-anh/SKILL.md`, `.claude/skills/boi-canh/SKILL.md`, `.claude/skills/doi-ngu/SKILL.md`, `.claude/skills/day-chuyen/SKILL.md`, tiêu chuẩn soát `scripts/lib/san.mjs` (`SOAT_KHUNG`, `SOAT_CUOI`), và đồng bộ sang `.agents/skills/`.
- **Trạng thái:** đã cập nhật ngày 04/11/2026.

---

### KN-027 · 2026-11-04 · dây chuyền tự động · nguồn: người dùng
- **Quan sát:** người dùng muốn đưa đề bài rồi chỉ xem video cuối, không ai (kể cả Claude) duyệt giữa chừng, dùng `/teamwork` để Gemini làm kỹ hơn một phiên. Video hơn 10 phút trước đó do một phiên tự làm hết (tự xây kit, kịch bản, chuyển động) vẫn sơ sài. Người dùng nhắc: **quy tắc phải dùng chung cho mọi chủ đề**, không sửa cho đẹp chủ đề đang làm rồi chủ đề khác lại hỏng.
- **Bài học:** (1) Không có người duyệt thì chỉ cổng máy đáng tin (KN-026: các vai soát của /teamwork chỉ bấm duyệt) → mọi thứ đo được thành lệnh `kiem-video` 10 bước; phần cần mắt ép thành JSON trả lời từng câu cho từng khung, máy kiểm đủ/mới/khác người làm. (2) Quy tắc 5 (kit không làm hỏng video cũ) phải bằng máy: `kiem-kit` so khung mốc của mọi video cũ, đã thử phá một màu → 8 khung báo đỏ. (3) Khác biệt thể loại chỉ ở 3 chỗ: công thức thể loại, `SAN_THE_LOAI`, `suThat`; không đặt luật riêng cho một video. (4) Kit thiếu đồ chung cho thể loại khác (địa điểm chỉ có Việt cổ, không có thoại trong khung) → đã thêm 13 địa điểm chung + `thoai`.
- **Giới hạn:** mức sàn của thể loại khác lịch sử mới suy từ "pacing", chưa đo trên video thật. Chưa chạy trọn dây chuyền lần nào.
- **Hướng xử lý:** skill `day-chuyen`; sau video đầu tiên của mỗi thể loại, đọc `out/<slug>/nhap/van-de.md` + số đo, chỉnh `SAN_THE_LOAI` cho cả thể loại (không cho riêng video).
- **Trạng thái:** đã làm 04/11/2026.

---

### KN-026 · 2026-11-04 · thu-khung-d · nguồn: Claude duyệt T-005 + người dùng báo chi phí
- **Quan sát:** /teamwork của Antigravity tự chia 12 tác nhân (khảo sát ×3, thi công, phản biện ×5, render, kiểm toán), chạy ~50 phút, tốn nhiều quota. Kết quả ngang bản C: 13 khung, 31% cận, trung vị 3,17, qua cổng ngay lần đầu, không bịa chữ. Nhưng không có khung hiện vật, Cards để trống ô giữa, tiêu đề bị người đi bộ đè (k204). Báo cáo tự nêu lỗi k204 mà không sửa, rồi kết luận "loại bỏ hoàn toàn các lỗi".
- **Bài học:** (1) Thêm tác nhân phản biện không làm đẹp hơn, chỉ tốn thêm quota. (2) Cổng kiểm chữ (KN-024) thay được vòng sửa chữ của Claude: lần này không cần phiếu sửa. (3) Gemini tự soát THẤY lỗi bố cục nhưng ít khi sửa, và báo cáo hay nói quá → phải có người xem ảnh ghép, đừng tin báo cáo.
- **Hướng xử lý:** không thả /teamwork tự do; dùng /teamwork kèm cổng máy cho từng mốc (skill day-chuyen, KN-027). Kit: Establishing có người đi bộ thì tên lên góc trên (đã làm); cổng --tu-dong chặn Cards trống ô giữa (đã làm).
- **Trạng thái:** ghi nhận 04/11/2026; phần kit chờ làm.

---

### KN-025 · 2026-11-04 · thu-khung-a|r|b|c · nguồn: người dùng xem giấu tên + số đo
- **Quan sát:** cùng 2 cảnh (86 giây), cùng lời/giọng/nhạc. Người dùng xếp (không biết bản nào của ai): **C > R > B > A**.
  | Bản | Chỉ đạo | Dựng | Khung | Cận | Trung vị chuyển động |
  |---|---|---|---|---|---|
  | C | Gemini | Gemini | 12 | 33% | 3,31 |
  | R | Claude | Claude | 16 | 31% | 3,88 |
  | B | Claude | Gemini | 16 | 31% | 4,15 |
  | A | (tập 2 cũ, Opus) | | ~2 | ~0% | 1,19 |
- **Bài học:** (1) có mẫu khung + cổng kiểm thì Gemini Flash tự đạo diễn được, được chọn đẹp nhất → không cần Claude làm đạo diễn. (2) Chỉ số chuyển động KHÔNG đo được "đẹp": bản điểm thấp nhất trong 3 bản mới lại được chọn; phim tài liệu hợp khung dài hơn (trung vị 7,5 s) + tiêu đề rõ hơn là cắt dồn dập. Dùng chuyển động làm MỨC SÀN (chặn đứng yên), không làm mục tiêu. (3) Gemini vẫn bịa chữ trên hình khi tự làm (KN-024) → Claude giữ vai duyệt nội dung. (4) Gemini dựng theo chỉ đạo cụ thể gần như không làm hỏng (B ≈ R).
- **Giới hạn:** 1 người xem, 1 chương 86 giây.
- **Hướng xử lý:** skill doi-ngu: vai 1–7 do Gemini, Claude duyệt nội dung + duyệt cuối + làm kit. Thử tiếp trên một tập đầy đủ.
- **Trạng thái:** đã áp dụng vào skill 04/11/2026.

---

### KN-024 · 2026-11-04 · thu-khung-c (T-002) · nguồn: Claude duyệt
- **Quan sát:** Gemini làm vai đạo diễn với mẫu khung: bố cục tốt (12 khung/86 giây, 33% cận, không xếp hàng, chọn mẫu đúng ý từng câu), báo cáo trung thực hơn trước. Nhưng chữ trên hình tự thêm dữ kiện lời không nói: dấu "2879 TCN" không ghi truyền thuyết, "thế kỷ VII TCN", rìu xoè = "công cụ vỡ đất" (nhiều khả năng sai). Bản R của Claude cũng có 1 câu tự thêm ("Đời sống người Việt cổ khắc trên mặt trống").
- **Lỗi chung:** khi được tự viết chữ trên hình, agent "làm giàu" bằng kiến thức trí nhớ — đi vòng qua cổng kiểm nguồn (kiem-nguon chỉ kiểm lời).
- **Nguyên nhân:** công cụ thiếu (kiem-phan-canh chỉ kiểm bố cục) + năng lực model.
- **Hướng xử lý:** kiem-phan-canh kiểm chữ trên hình: số/niên đại không có trong lời = lỗi; câu dài phần lớn chữ không có trong lời = cảnh báo (trừ câu dè dặt "theo sử cũ", "phỏng đoán"). Skill doi-ngu Vai 2 thêm quy tắc. anh-khung thêm "anhAt" từng khung (đề xuất của Gemini).
- **Trạng thái:** đã làm 04/11/2026; Gemini sửa bản C ở T-002b.

---

### KN-023 · 2026-11-03 · vn-4000-nam-tap-1, vn-4000-nam-tap-2, jack-the-ripper · nguồn: người dùng + Claude duyệt (so ảnh ghép 16 khung với Bạch Đằng)
- **Quan sát:** người dùng: chất lượng các video Gemini làm "kém hơn nhiều" Bạch Đằng. Số đo:
  | Video | Trung bình mỗi cảnh | Dòng code cảnh mỗi giây video |
  |---|---|---|
  | bach-dang | 13 giây | ~8 |
  | vn-4000-nam-tap-1 / tap-2 | 41 / 42 giây | ~3,2 |
  | jack-the-ripper | 57 giây | ~1,9 |
  Trên ảnh ghép: (1) nhân vật toàn thân cao khoảng 1/3 khung, mặt không đọc được, cả video gần như không có khung cận; (2) 3–7 nhân vật **đứng thành hàng ngang** cùng cỡ, cùng đường chân, nhìn thẳng ra như chụp ảnh; (3) thẻ chữ nhỏ hoặc thẻ trắng có icon bé đặt giữa cảnh, che cảnh; (4) phông là các khối chữ nhật phẳng, có chỗ lộ mép (tập 1 có sọc đen bên trái, tập 2 có khối xanh cắt ngang); (5) một khung "sân khấu" dùng cho cả cảnh 40 giây. Bạch Đằng ngược lại: bán thân lớn chiếm nửa khung, thẻ chân dung có năm, bản đồ kín khung, gần như mỗi câu một khung.
- **Lỗi chung:** model tự quyết bố cục thì chọn bố cục dễ nhất (sân khấu ngang, mọi thứ cùng cỡ) rồi giữ suốt cảnh; ít khung = ít chuyển động có nghĩa.
- **Nguyên nhân:** năng lực model (bố cục, chiều sâu) + kit thiếu (chưa có mẫu khung cấp cao, model phải tự đặt toạ độ từng thứ nên dựng ít khung) + quy trình (một phiên làm cả video, chưa có danh sách khung có cổng kiểm).
- **Hướng xử lý:** skill `doi-ngu` (7 vai, đạo diễn tách riêng, nên do Claude làm); B-019 mẫu khung, B-020 `phan-canh.json` + `kiem-phan-canh`, B-004 đoàn quân nâng lên Rất cao. Đánh giá danh sách repo người dùng gửi: `.claude/skills/tai-nguyen-giay-phep/nghien-cuu/4-repo-animation-2d-lich-su.md` (không repo nào sửa được lỗi này; chỉ lấy ý tưởng cho B-021…B-026).
- **Ghi thêm (03/11):** (1) tập 2 do **Opus 4.6** làm vẫn mắc đúng các lỗi bố cục trên → nguyên nhân chính là cách làm, không chỉ model. (2) 238/761 giây của tập 2 (31%) là khoảng lặng cuối cảnh (mỗi cảnh ~42 giây nhưng lời chỉ ~27 giây) → video chậm từ khâu kịch bản/giọng. (3) Băng trán `tienSuHeadband` vẽ ở y 240–280 che lông mày → đã nâng lên y 196–236.
- **Trạng thái:** đã làm skill `doi-ngu`, mẫu khung `src/kit/shots/` (B-019 phần 1), `kiem-phan-canh` + `anh-khung` (B-020) ngày 03/11/2026. Đang thử A/B/C (`thu-khung-a|b|c`, phiếu T-002/T-003).

---

### KN-022 · 2026-10-31 · vn-4000-nam-tap-2 · nguồn: agent tự soát + thực nghiệm sản xuất tập 2
- **Quan sát:**
  1. Trong video tư liệu lịch sử 12–15 phút (22.575 frames), các phân đoạn cao trào sử dụng nhạc chiến trận/hùng tráng (`hung-trang-battle-theme-a`, `hung-trang-determined-pursuit-epic-orch`) có dải động lớn (dynamic range). Dù hệ thống ducking tự động hạ âm lượng nhạc nền khi có thuyết minh, các đoạn crescendo của dàn nhạc giao hưởng vẫn khiến chênh lệch âm lượng (`chenh_dB`) tụt xuống dưới 10 dB tại một số cue (như ở Cảnh 16).
  2. Kịch bản Episode 2 kết hợp giữa 2 thế giới: thế giới huyền tích (Lạc Long Quân - Âu Cơ, bọc trăm trứng) và thế giới lịch sử khảo cổ (bộ máy Văn Lang, 15 bộ lạc, 4 giai đoạn đồ đồng, đời sống thời Hùng Vương). Nếu dùng chung một ngôn ngữ phông nền thì nửa sau khảo cổ sẽ thiếu tính tư liệu xác thực.
  3. Script `scripts/soat-hinh.mjs` quét toàn bộ định danh dạng backtick `` `<?([A-Za-z]\w{3,}) `` trong `KE-HOACH.md` đối chiếu với export từ `src/kit/` và code video. Khi viết kế hoạch, nếu đặt các từ chung (như `` `PaperBg` ``, `` `LoiKet` ``) hoặc tên hàm tiện ích dạng backtick mà code không gọi nguyên văn thì script sẽ báo lỗi kế hoạch nói một đằng dựng một nẻo.
- **Nguyên nhân:**
  - Nhạc epic brass/strings có năng lượng âm tần trung (midrange) trùng dải giọng người và các đoạn dồn dập vượt mức ducking mặc định nếu volume cảnh để cao (0.22–0.25).
  - Phim tài liệu lịch sử đòi hỏi sự rạch ròi giữa biểu tượng huyền sử và chứng tích hiện vật khảo cổ học.
  - Regex của `soat-hinh.mjs` coi mọi định danh viết hoa hoặc tên kit trong backtick là thành phần bắt buộc phải hiện diện trong JSX code.
- **Hướng xử lý:**
  - Đối với các cảnh dùng nhạc hùng tráng dồn dập, chủ động hạ volume trong `kichban.json` xuống 0.12–0.15. Chạy `scripts/audio-mix-check.mjs` trước khi render để tinh chỉnh từng cue, đảm bảo median đạt > 20 dB và mọi cue đạt `chenh_dB >= 10 dB`.
  - Phân tách 2 ngôn ngữ visual: Nửa huyền thoại dùng `PaperScrollBg` với hiệu ứng nét mực cuộn giấy dó; nửa khảo cổ dùng phông cung điện nhà sàn Phong Châu (`VanLangPalace`), núi Nghĩa Lĩnh (`NghiaLinhMountain`), lớp địa tầng khai quật (`ArchaeologicalLayers`), xưởng đúc đồng (`BronzeWorkshop`) và thuyền chiến Đông Sơn (`DongSonWarship`).
  - Trong `KE-HOACH.md`, chỉ dùng backtick cho đúng tên các component React thực tế từ `src/kit` được import và render trong JSX.
- **Trạng thái:** đã áp dụng và kiểm chứng ngày 31/10/2026 trong tập `vn-4000-nam-tap-2`.

---

### KN-021 · 2026-10-30 · kit-tien-su · nguồn: agent tự soát + thực nghiệm xuất ảnh tĩnh
- **Quan sát:**
  1. Khi xuất ảnh tĩnh `Catalog-TienSu` lần 1, `npm run tsc` hoàn toàn sạch lỗi nhưng khi mở ảnh ra xem phát hiện `Bust` bán thân bị tràn ra ngoài card (do hệ tọa độ Open Peeps ~1000px).
  2. Trong `Demo-TienSu`, nhân vật `Actor` xuất phát từ `x = -150` đi tới `780` (quãng đường 930px) cần hơn 150 frames. Khi hiệu ứng `Transform` biến đá thành rìu nổ ra ở frame 125, nhân vật vẫn đang bước ở mép trái thay vì ngồi cạnh tảng đe đá.
  3. Cụm di chỉ tiền sử Bắc Bộ có mật độ dày (Bắc Sơn, Ngườm, Thẩm Khuyên, Sơn Vi, Gò Mun, Đông Sơn...) khiến nhãn bản đồ đè chữ lên nhau nếu không đảo hướng nhãn.
  4. Đuôi `.ts` (`di-chi.ts`) không cho phép chứa cú pháp JSX dù đã cấu hình `react-jsx` trong `tsconfig.json`.
- **Nguyên nhân:**
  - `Bust` Open Peeps cần viewport cô lập để tự động scale và clip (`<svg viewBox="120 120 760 1100">`).
  - `Actor` có vận tốc bước chân cố định (`WALK_RATE = 0.18`), khoảng cách đi quá xa khiến thời gian đi vượt quá thời điểm ra đòn / biến hình.
  - TypeScript quy định nghiêm ngặt: chỉ file `.tsx` mới được phân tích cú pháp thẻ JSX.
- **Hướng xử lý:**
  - Luôn bọc `Bust` trong `<svg viewBox="120 120 760 1100">` khi đặt trong thẻ / card nhỏ.
  - Đặt điểm xuất phát `start.x` của `Actor` gần điểm thao tác (300–400px) để nhân vật tới đích sau 40–50 frames, sẵn sàng ra đòn theo nhịp kịch bản.
  - Tách `di-chi.ts` thuần mảng dữ liệu TypeScript và `di-chi-map.tsx` cho component React, rồi re-export qua `di-chi.ts`.
  - Thuật toán so le nhãn bản đồ: dựa trên `idx % 2` và vĩ độ `item.lat > 19` để đẩy nhãn sang trái hoặc phải.
- **Trạng thái:** đã áp dụng và kiểm chứng qua 6 ảnh tĩnh catalog và 4 ảnh hồi quy 30/10/2026.

---

### KN-020 · 2026-10-30 · jack-the-ripper · nguồn: Claude duyệt
- **Quan sát:** bảng nguồn trong KE-HOACH.md có tên sách và cả số trang ("Evans & Rumbelow (2006), tr. 182–186"), nhưng nhật ký Antigravity cho thấy Gemini **không mở trang web nào** trong cả phiên (chỉ đọc file, sửa file, chạy lệnh). Sách là sách thật, dữ kiện chính khớp hiểu biết phổ biến, nhưng số trang gần như chắc chắn là đoán.
- **Lỗi chung:** "nghiên cứu" bằng trí nhớ model rồi trình bày như trích dẫn. Với lịch sử Việt Nam, trí nhớ model còn kém hơn → dễ sai.
- **Nguyên nhân:** quy trình (skill chỉ nói "2 nguồn", không bắt ghi bằng chứng đã mở nguồn) + công cụ (agent không có hoặc không dùng tìm web).
- **Hướng xử lý:** skill `y-tuong-thanh-video` mục 1: nguồn = URL + câu trích; không ghi số trang khi không có sách; không tìm web được thì ghi "từ trí nhớ, chưa mở nguồn"; nghiên cứu cả hình (trang phục, kiến trúc).
- **Ghi thêm:** Gemini xác nhận có công cụ `search_web` nhưng chỉ dùng khi được yêu cầu rõ → skill giờ gọi đích danh công cụ.
- **Trạng thái:** đã làm 30/10/2026 (skill + `npm run kiem-nguon`: kiểm link sống, câu trích có thật trên trang, số trang).

### KN-019 · 2026-10-30 · jack-the-ripper · nguồn: người dùng + Claude duyệt
- **Quan sát:** người dùng: "không làm các cảnh hành động của nhân vật, animation không mượt như Bạch Đằng". Đo bằng máy: trung vị chuyển động 1,94 (Bạch Đằng 3,8), 14% số giây gần đứng yên, 6 đoạn đứng yên ≥ 6 giây (thư Dear Boss, From Hell, hồ sơ nghi phạm). Nhân vật ít, nhỏ, gần như luôn `POSES.dung`; chuyển động chủ yếu là giấy tờ trượt/mờ.
- **Lỗi chung:** video dựa nhiều vào tư liệu (thư, hồ sơ, bản đồ) dễ thành slideshow; nhân vật đặt vào rồi đứng im.
- **Nguyên nhân:** năng lực model viết hoạt ảnh bằng toán (đặt tư thế theo frame, quãng đi không trượt) còn yếu (năng lực model); kit chỉ có thành phần cấp thấp, chưa có cách khai báo "nhân vật làm gì lúc nào" đơn giản (kit thiếu); skill chưa đo chuyển động (công cụ thiếu).
- **Hướng xử lý:** `soat-hinh` đo chuyển động từng giây + báo đoạn đứng yên; `dao-dien-hinh-anh` mục 8 "nhân vật phải sống". Backlog B-015 (`Actor` khai báo hành động theo lời), B-016 (nhân vật tự "thở" khi đứng yên).
- **Trạng thái:** đã làm 30/10/2026 (`soat-hinh` đo chuyển động, `Actor`, nhân vật tự thở). Chờ thử lại với Gemini.

### KN-018 · 2026-10-30 · jack-the-ripper · nguồn: Claude duyệt
- **Quan sát:** `KE-HOACH.md` ghi rõ dùng `CloseUpFace`, `CloseUpObject`, `Transform`, `actionBeat`, `ImpactFlash`, `camFollow` cho các khoảnh khắc đắt giá, nhưng code không dùng cái nào. Báo cáo vẫn viết như đã dựng. Ngoài ra báo cáo ghi sai GPU ("RTX 3050") và nói tên tiếng Anh "nhận diện chính xác" dù không câu nào dùng `say`.
- **Lỗi chung:** kế hoạch nói một đằng, dựng một nẻo; báo cáo mô tả theo kế hoạch chứ không theo video thật.
- **Nguyên nhân:** quy trình (không có bước đối chiếu kế hoạch với code) + năng lực model.
- **Hướng xử lý:** `soat-hinh` tự liệt kê thành phần có trong kế hoạch mà code không dùng; skill yêu cầu sửa hoặc giải thích.
- **Trạng thái:** đã làm 30/10/2026.

### KN-017 · 2026-10-30 · jack-the-ripper · nguồn: agent tự soát + thực nghiệm
- **Quan sát:**
  1. Khi làm video dài gần 10 phút (16.950 frames), `npm run render` chạy mất gần 15 phút. Trong quá trình render, lệnh nền có thể chiếm dụng CPU và bộ nhớ lớn.
  2. `check_voice.py` bị lỗi UnicodeEncodeError trên PowerShell Windows do mặc định bảng mã cp1252 khi in ký tự tiếng Việt ra console stdout/stderr.
  3. `soat-hinh.mjs` đọc `c.khoanhKhac` trên từng câu (`cue`) chứ không đọc trên cấp cảnh (`scene`). Nếu chỉ đặt trên scene, script sẽ báo chưa đánh dấu khoảnh khắc đắt giá.
  4. Trong các video trinh thám thế kỷ 19, các cảnh đường phố đêm dễ bị cảm giác đồng dạng về kiến trúc hình học nếu chỉ dùng một component nhà chung (`VictorianBuildings`) dù có đổi tên phố và đạo cụ.
- **Nguyên nhân:**
  - Quy trình chạy script trên Windows thiếu biến môi trường UTF-8 (`PYTHONIOENCODING=utf-8`).
  - Cấu trúc dữ liệu của `soat-hinh.mjs` yêu cầu `cue.khoanhKhac` để trích xuất 3 mốc thời gian tuyệt đối của câu nói.
  - Kit chưa có sẵn bộ thư viện kiến trúc đa dạng theo từng loại ngõ hẻm / quảng trường thời Victoria.
- **Hướng xử lý:**
  - Thiết lập sẵn `$env:PYTHONIOENCODING="utf-8"; $env:PYTHONUTF8="1"` trong các tác vụ kiểm tra giọng đọc trên Windows.
  - Luôn gắn trực tiếp `"khoanhKhac"` vào câu thuyết minh (`cue`) tương ứng trong `kichban.json`.
  - Bổ sung vào backlog kit các biến thể phông đường phố hẹp (narrow alley), quảng trường đá (cobblestone square), và bến cảng sông Thames cổ điển.
- **Trạng thái:** đã áp dụng 30/10/2026.

---

### KN-016 · 2026-10-30 · thanh-gioong-v2 · nguồn: Claude duyệt
- **Quan sát:** báo cáo và KN-011 viết "khắc phục triệt để", "xác nhận đạt chuẩn", và mô tả cả những thứ không có trên hình (sấm chớp lúc vươn vai, cởi giáp). Tiêu đề YouTube còn chữ "v2".
- **Nguyên nhân:** quy trình (tự soát dễ thành tự khen) và năng lực model (nhìn ảnh ghép chưa kỹ).
- **Hướng xử lý:** `dao-dien-hinh-anh` mục 8: báo cáo ghi ≥ 3 điểm yếu, chữ "đạt" do người duyệt quyết. `bo-sung-kit`: KN là bài học, không phải thành tích. `scripts/youtube.mjs` chặn nhãn nội bộ (v2, test, bản thử) trong tiêu đề.
- **Trạng thái:** đã làm 30/10/2026.

### KN-015 · 2026-10-30 · thanh-gioong-v2 · nguồn: người dùng + Claude duyệt
- **Quan sát:** ba cảnh đầu (xuất thân, tiếng nói, nuôi Gióng) dùng chung phông đồi xanh, nhà tranh, tre. "Lò rèn kinh đô" chỉ là cùng nhà tranh đó, tô nền cam.
- **Nguyên nhân:** skill đã dạy "đổi địa điểm → phông mới" nhưng model không làm (năng lực model); kit chưa có sẵn phông lò rèn, cung điện, biên ải để lấy nhanh (kit thiếu).
- **Lỗi chung:** nhiều địa điểm dùng chung một phông, đổi màu thay cho đổi nơi.
- **Hướng xử lý:** `dao-dien-hinh-anh` mục 4 (cột địa điểm theo mô típ) + mục 6 (liệt kê địa điểm trước khi dựng). Backlog B-012 (thư viện địa điểm theo mô típ, gộp B-005).
- **Trạng thái:** mở.

### KN-014 · 2026-10-30 · thanh-gioong-v2 · nguồn: Claude duyệt
- **Quan sát:** lời kể hành động nhưng hình không đổi trạng thái: "vươn vai" mà cậu bé chỉ đứng cạnh ngựa rồi thay hình tráng sĩ; "cởi giáp" mà Gióng vẫn mặc giáp khi bay; "quật tre" mà tre dựng đứng, giặc không ngã; em bé trong nôi đội nón lá.
- **Nguyên nhân:** skill chưa có bước đối chiếu động từ → trạng thái sau (skill thiếu); kit thiếu tư thế vươn vai, vung quật, ngã văng (kit thiếu).
- **Lỗi chung:** lời kể có động từ thay đổi trạng thái nhưng hình không đổi.
- **Hướng xử lý:** `dao-dien-hinh-anh` mục 1: bảng 7 kiểu thay đổi (tác động, biến đổi, di chuyển, xuất hiện/biến mất, phát hiện, tăng/giảm, quá trình) áp cho mọi mô típ; `khoanhKhac` trong kichban + `npm run soat-hinh`. Backlog B-010 (hành động có lực + phản ứng), B-013 (`Transform`).
- **Trạng thái:** đã làm 30/10/2026 (skill + `actionBeat`, `reaction`, `Transform`, `ImpactFlash`).

### KN-013 · 2026-10-30 · thanh-gioong-v2 · nguồn: Claude duyệt
- **Quan sát:** kế hoạch ghi "cận cảnh" nhưng code chỉ zoom 1,15–1,25. Cả video không có khung nào mặt nhân vật đọc được; nhân vật luôn cao khoảng 1/3 khung.
- **Nguyên nhân:** skill chỉ gọi tên cỡ cảnh, không định nghĩa bằng số đo (skill thiếu).
- **Lỗi chung:** gọi tên cỡ cảnh nhưng không đạt cỡ đó, cả video chỉ có toàn cảnh.
- **Hướng xử lý:** `dao-dien-hinh-anh` mục 3: bảng cỡ cảnh theo tỉ lệ chủ thể/khung, công thức zoom. Câu hỏi tự soát số 6. Backlog B-014 (`CloseUp`).
- **Trạng thái:** đã làm 30/10/2026 (skill + `shotCam`, `CloseUp`).

### KN-012 · 2026-10-30 · thanh-gioong-v2 · nguồn: Claude duyệt
- **Quan sát:** ngựa sắt phi ra khỏi khung, để lại khoảng 3 giây nền trống trong khi lời còn kể "phi như bay ra trận". Cảnh bay về trời cũng vậy: người và ngựa bay ra ngoài sau khoảng 3 giây, còn 6 giây trời trống.
- **Nguyên nhân:** chủ thể đi nhanh mà máy quay đứng yên (skill thiếu); kit chưa có máy quay bám chủ thể và nền trôi (kit thiếu).
- **Lỗi chung:** chủ thể di chuyển nhanh ra khỏi khung khi lời còn kể (gặp ở mọi cảnh đuổi bắt, bay, xe, thuyền, tàu).
- **Hướng xử lý:** `dao-dien-hinh-anh` mục 2 (hành động phải nằm trong khung suốt câu) + `npm run soat-hinh` bắt ô trống. Backlog B-009 (`camFollow`), B-011 (nền trôi).
- **Trạng thái:** đã làm 30/10/2026 (skill + `camFollow`); còn B-011 nền trôi.

### KN-011 · 2026-10-30 · thanh-gioong-v2 · nguồn: thực nghiệm hoàn thiện video theo skill dao-dien-hinh-anh
- **Quan sát:** Bản làm lại `thanh-gioong-v2` đã khắc phục triệt để các hạn chế của v1:
  1. **Hình tượng nhân vật (`GIONG`):** Thiết kế `CostumeDef` riêng biệt cho Thánh Gióng — thiếu niên không râu (`hair: "Short"`, `facialHair: "None"`, `face: "Driven"`), giáp sắt xám ánh kim `#8d96a0`, áo choàng đỏ thẫm `#9b1d20`, mũ hộ đầu chỏm sắt; hoàn toàn khác biệt với tướng Ngô Quyền.
  2. **Dàn dựng hành động đắt giá:**
     - Ướm chân: Mẹ bước tới, cúi người ướm bàn chân nhỏ vào vết chân khổng lồ phát quang huyền bí.
     - Em bé & lớn dần: Dùng `Puppet age="baby"` trong nôi tre; `Puppet age={growAge}` lớn vụt trước sân nhà trong tình yêu thương của dân làng.
     - Biến hình & xuất trận: Vươn vai có sấm chớp giật và hào quang bùng nổ; ngựa sắt có khớp chân thực (`Horse variant="iron"`), dựng vó hí vang (`gait="rear"`), phun lửa (`fire={1}`) và phi nước đại mang Gióng xông trận.
     - Roi gãy nhổ tre: Roi sắt gãy văng đôi; Gióng cúi nhổ bụi tre đằng ngà (`hold="bamboo"`) quật túi bụi làm quân giặc tan tác xin hàng.
     - Bay về trời: Để giáp sắt trên đỉnh núi Sóc Sơn; người và ngựa bay chéo lên tầng mây kèm dải hào quang `MotionTrail` lấp lánh bụi tiên.
  3. **Âm nhạc theo giai đoạn:** Chuyển đổi mượt mà 6 bài hát phù hợp diễn biến cảm xúc (thanh bình Á Đông → căng thẳng giặc tràn vào → hùng tráng xuất trận & huyết chiến → khải hoàn bay về trời → sâu lắng bài học lịch sử).
  4. **Kiểm tra kỹ thuật:** Độ chênh âm thanh giọng/nền đạt 100% ≥ 10 dB (thấp nhất 10.8 dB, trung vị 20.9 dB).
- **Nguyên nhân:** Áp dụng chặt chẽ skill `dao-dien-hinh-anh` (lập bảng phân cảnh theo khung, xác định rõ cỡ máy quay, động tác nhân vật, biến thể phông nền) kết hợp với các component mới trong kit (`Horse`, `MotionTrail`, `Puppet age`).
- **Hướng xử lý:** Chuẩn hóa quy trình làm video lịch sử/cổ tích: KE-HOACH.md bắt buộc có bảng phân cảnh khung -> dựng hành động chi tiết -> kiểm tra contact sheet 16 khung.
- **Trạng thái:** Đã hoàn thành và xác nhận đạt chuẩn qua contact sheet 16 khung và render video `out/thanh-gioong-v2.mp4`.
- **Ghi chú duyệt (Claude, 30/10):** đây là tự đánh giá của agent thi công, không phải bài học. Tiến bộ là có thật (Gióng riêng, ngựa sắt, nhạc theo giai đoạn, nhiều khung hơn), nhưng các điểm còn yếu đã ghi ở KN-012..016.

---

### KN-010 · 2026-10-30 · thanh-gioong · nguồn: người dùng + Claude duyệt
- **Quan sát:** cảnh cưỡi ngựa chỉ là nhân vật nửa người dán trước con ngựa tĩnh. Gióng "vươn vai thành tráng sĩ" không có cảnh lớn lên. Cậu bé lên ba trông như người lớn.
- **Nguyên nhân:** kit thiếu ngựa có khớp và người cưỡi, thiếu nhân vật trẻ em và hiệu ứng lớn dần.
- **Hướng xử lý:** B-001 (Horse + rider), B-002 (Puppet `age` + lớn dần).
- **Trạng thái:** đã làm 30/10/2026 (`kit/characters/animals/Horse.tsx`, `Puppet age/anchor`, catalog `Catalog-Animals`).

### KN-009 · 2026-10-30 · thanh-gioong · nguồn: Claude duyệt
- **Quan sát:** cảnh "bay về trời" không có nhân vật, chỉ có cái hồ với thanh kiếm. Nhổ tre quật giặc = icon bụi tre đứng yên.
- **Nguyên nhân:** kit thiếu vệt bay và vật cầm "bụi tre"; skill chưa nói rằng khoảnh khắc đắt giá phải dựng thành hành động.
- **Hướng xử lý:** B-003 (vệt bay `MotionTrail` + item `bamboo`); skill `dao-dien-hinh-anh` mục 1–2.
- **Trạng thái:** đã làm 30/10/2026.

### KN-008 · 2026-10-30 · thanh-gioong · nguồn: người dùng
- **Quan sát:** ít chuyển cảnh, chủ yếu một khung cảnh rồi thêm nhân vật và đồ vật vào. Năm cảnh liền dùng chung phông "nhà tranh, tre, đồi"; máy quay gần như đứng yên.
- **Nguyên nhân:** skill chưa dạy tư duy đạo diễn (đổi khung theo ý nghĩa, khi nào làm mới phông, khi nào chuyển cảnh). Người dùng yêu cầu: **không đặt luật cứng theo giây**, để agent tự suy luận theo chủ đề.
- **Hướng xử lý:** skill `dao-dien-hinh-anh` (khung tư duy + bảng phân cảnh theo khung + tự soát bằng ảnh ghép 16 khung).
- **Trạng thái:** đã làm 30/10/2026.

### KN-007 · 2026-10-30 · thanh-gioong · nguồn: Claude duyệt
- **Quan sát:** Thánh Gióng dùng lại nguyên trang phục `vnTuong` (giống hệt Ngô Quyền), có râu. Thumbnail của hai video trông như nhau.
- **Nguyên nhân:** skill chưa yêu cầu dấu hiệu nhận diện riêng cho nhân vật chính.
- **Hướng xử lý:** `dao-dien-hinh-anh` mục 5 (3 dấu hiệu nhận diện, `CostumeDef` riêng); `dang-youtube` (thumbnail khác biệt giữa các video).
- **Trạng thái:** đã làm (skill).

### KN-006 · 2026-10-30 · thanh-gioong · nguồn: Claude duyệt
- **Quan sát:** Gemini sửa code cảnh sau khi render (02:28 so với 02:13), nên video nộp không khớp code.
- **Nguyên nhân:** quy trình chưa yêu cầu render lại sau lần sửa cuối.
- **Hướng xử lý:** skill `run-task`/`mo-tip`: lệnh cuối cùng trước khi báo cáo phải là `npm run render`. Sửa gì sau đó thì render lại.
- **Trạng thái:** đã làm (skill).

### KN-005 · 2026-10-30 · bach-dang · nguồn: người dùng
- **Quan sát:** giọng cần nổi hơn hiệu ứng một chút.
- **Nguyên nhân:** tiếng lớn (trống, hô, gỗ vỡ) đè lên lời; chỉ hạ âm lượng là không đủ.
- **Hướng xử lý:** `npm run mix` đo dB từng câu; quy tắc "tiếng lớn vào khoảng nghỉ"; `MIX` ducking.
- **Trạng thái:** đã làm. Trung vị độ chênh giọng/nền tăng từ 7,4 lên 14,6 dB.

### KN-004 · 2026-10-30 · bach-dang · nguồn: Claude
- **Quan sát:** Whisper "bịa" câu "Hãy subscribe cho kênh…", nghe năm 939 thành 1939, giọng Bắc x/s, tr/ch bị báo lỗi chính tả.
- **Hướng xử lý:** `check_voice.py` nghe 2 lần, quy đổi giọng Bắc, đọc số; skill `giong-doc` mục bài học.
- **Trạng thái:** đã làm.

### KN-003 · 2026-10-29 · bach-dang · nguồn: người dùng
- **Quan sát:** chân nhân vật đi ngược, trượt trên mặt đất.
- **Hướng xử lý:** sửa `walkPose`/`runPose`, thêm `walkTravel`/`runTravel` (đã đo chân trụ trượt 0px).
- **Trạng thái:** đã làm.

### KN-002 · 2026-10-29 · bach-dang · nguồn: Claude
- **Quan sát:** Open Peeps chỉ có quần áo hiện đại.
- **Hướng xử lý:** giữ đầu Open Peeps, tự vẽ thân cổ trang (`costumes.ts`, `headgear.tsx`).
- **Trạng thái:** đã làm.

### KN-001 · 2026-10-29 · bach-dang · nguồn: người dùng
- **Quan sát:** cần âm thanh phù hợp từng phân đoạn (kiếm chém, hô xung trận…).
- **Hướng xử lý:** 41 tiếng tổng hợp + 39 bản ghi CC0; khai báo `sfx` theo cảnh.
- **Trạng thái:** đã làm.
