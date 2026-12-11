# BÁO CÁO HOÀN THÀNH: BỘ KIT THỜI TIỀN SỬ – SƠ SỬ VIỆT NAM
## Dùng chung cho series "Hành trình 4.000 năm lịch sử Việt Nam"

> **Dự án:** Bộ kit đồ họa lịch sử & khảo cổ học Việt Nam  
> **Phạm vi sử dụng:** Dùng chung cho toàn bộ series "Hành trình 4.000 năm lịch sử Việt Nam" (bắt đầu từ Tập 1: `vn-4000-nam-tap-1`).  
> **Tiêu chuẩn thiết kế:** Viền mực `INK` (#1d1a16) cùng độ dày, màu phẳng, chuyển động thuần túy theo hàm `useCurrentFrame()`, không dùng `Math.random()` hay `Date.now()`, không sử dụng ảnh bitmap (100% SVG code).  
> **Thời điểm hoàn thành:** 30/10/2026.  
> **Kiểm tra hồi quy:** 100% video cũ (`Video-bach-dang`) và catalog cũ (`Catalog-Puppet`, `Catalog-Animals`) nguyên vẹn; `npm run tsc` sạch 0 lỗi.

---

## 1. Danh sách thành phần & Props chi tiết

Toàn bộ bộ kit được chia thành 5 nhóm thành phần chính, phục vụ từ nhân vật toàn thân/bán thân, vật cầm tay, hiện vật đặc tả cận cảnh, phông nền 3 buổi ngày/chiều/đêm, đến bản đồ di chỉ khảo cổ học:

### a) Nhân vật & Trang phục (`src/kit/characters/bust/costumes.ts`, tag `tien-su`)
Bao gồm 7 bộ trang phục hỗ trợ đầy đủ cho cả `Puppet` (toàn thân) và `Bust` (bán thân), cùng 2 phụ kiện đầu mới trong `src/kit/characters/headgear.tsx`:

| ID Trang phục | Tên nhân vật | Độ tuổi & Giới tính | Đặc điểm tạo hình khảo cổ | Phụ kiện & Đi kèm |
|---|---|---|---|---|
| `tienSuNam` | Người Đồ Đá Nam | Nam trưởng thành | Thân để trần vẽ đất son đỏ (`#b91c1c`), khố vỏ cây dập (*barkcloth*) màu nâu thô (`#6b4423`), chân trần | Băng buộc trán vỏ cây `tienSuHeadband` |
| `tienSuNu` | Người Đồ Đá Nữ | Nữ trưởng thành | Váy da thú quấn ngang gối màu nâu nhạt (`#8c5c35`), chuỗi ốc suối khoét lỗ đeo cổ, chân trần | Tóc búi cài cọng cỏ tranh |
| `tienSuTreEm` | Trẻ Em Đồ Đá | Trẻ em (`age="child"`) | Mảnh khố nhỏ bằng lá cây / vỏ cây mềm, thân hình thu nhỏ theo tỉ lệ hoạt hình, chân trần | Vòng đeo tay nhỏ, cầm nồi gốm |
| `dongSonNam` | Nam Lạc Việt Đông Sơn | Nam trưởng thành | Áo cộc xẻ ngực viền hoa văn chữ S, khố sợi gai dệt tua rua trước bụng, mình xăm giao long, chân trần | Dải vải quấn trán, vòng tay đồng |
| `dongSonNu` | Nữ Quý Tộc Đông Sơn | Nữ trưởng thành | Áo cánh dệt hoa văn hình học, váy xếp nếp xòe rộng in họa tiết chim lạc bay, trâm đồng cài tóc | Khuyên tai tròn to, chuỗi vòng cổ đồng |
| `dongSonThuLinh` | Tù Trưởng / Thủ Lĩnh | Nam thủ lĩnh | Tấm hộ tâm phiến đồng tròn chạm mặt trời 14 tia sáng che ngực, đai lưng đồng, áo lễ hội tím hoàng gia | Mũ lông chim trĩ vút cong `featherCrown` |
| `saHuynhNguDan` | Cư Dân Biển Sa Huỳnh | Nam/Nữ vùng biển | Trang phục vải dệt sọc caro nâu đỏ và xanh chàm, dáng dấp rắn rỏi đi biển, thắt lưng da | Đôi khuyên tai hai đầu thú ngọc bích nefrit |

### b) Vật cầm tay cho nhân vật (`PuppetItem` trong `src/kit/characters/puppet/Puppet.tsx`)
Bổ sung 7 món vật phẩm tiền sử cầm tay, gắn trực tiếp vào khớp tay nhân vật Puppet với góc cầm `itemAngle` tự nhiên:

| ID Vật cầm | Tên gọi | Góc cầm mặc định | Đặc trưng cấu tạo |
|---|---|---|---|
| `stoneAxeFlaked` | Rìu đá ghè đẽo | `itemAngle: -35` | Lưỡi đá thạch anh ghè 2 mặt hình giọt nước, buộc vào chạc gỗ bằng dây mây chữ X |
| `stoneAxePolished` | Rìu đá mài lưỡi | `itemAngle: -45` | Thân cuội sẫm màu, phần mép lưỡi mài vát bóng loáng màu sáng, tra cán gỗ thẳng |
| `bambooSpear` | Giáo tre / lao đá | `itemAngle: 0` | Thân tre già tôi lửa thẳng đứng, đầu vót nhọn hoặc buộc mảnh tước đá silic |
| `basket` | Giỏ tre nứa đan | `itemAngle: 90` | Nan nứa đan mắt cáo màu vàng rơm, miệng có quai xách cong vắt qua cổ tay |
| `clayPotSmall` | Nồi gốm nhỏ cầm tay | `itemAngle: 45` | Đất nung đỏ gạch in dấu thừng chéo, miệng loe có gờ viền ôm trước ngực |
| `bronzeAxeHand` | Rìu đồng xòe cân | `itemAngle: -40` | Lưỡi đồng xòe cánh bướm phủ gỉ xanh (*patina*), tra vào cán gỗ uốn cong chữ L |
| `bronzeDrumSmall` | Trống đồng nhỏ | `itemAngle: 20` | Trống đồng tiểu hình có 2 đôi quai kép bện thừng, kẹp bên hông hoặc nâng 2 tay |

### c) Hiện vật khảo cổ đặc tả (`src/kit/props/prehistoric.tsx`)
Các hiện vật được vẽ với độ chi tiết cao, tương thích trực tiếp với khung hình đặc tả `CloseUpObject`:

| Component | Biến thể (Variants) | Props hỗ trợ | Đặc điểm hình khối |
|---|---|---|---|
| `StoneTool` | `ghe-deo` (An Khê), `mai` (Bắc Sơn), `chay-nghien`, `mui-lao` (Thần Sa) | `variant, x, y, scale, flip, color` | Vẽ rõ từng diện ghè lồi lõm, mép lưỡi mài bóng, bàn mài lõm lòng chảo và cuống tra cán |
| `Pottery` | `tho` (Quỳnh Văn), `van-thung` (Bắc Sơn), `co-hoa-van` (Phùng Nguyên) | `variant, x, y, scale, flip, color` | Nồi đáy nhọn cắm cát, nồi đáy tròn in hoa văn dấu thừng dập chéo, bình chân đế loe hoa văn chữ S |
| `BronzeDrum` | `mat` (mặt trống), `nghieng` (toàn thân) | `view, x, y, scale, showStand, color` | Mặt trống: mặt trời 14 tia, vành chim lạc bay ngược chiều kim đồng hồ, người nhảy múa; View nghiêng: tang phình, thân thẳng, chân choãi, quai kép |
| `BronzeAxe` | `xoe-can`, `xoe-xeo`, `got-vuong` | `variant, x, y, scale, flip, withHaft` | Lưỡi xòe hình đuôi cá uốn cong, lưỡi xéo hình thuyền, gót vuông góc cạnh, kèm hoặc không kèm cán chữ L |
| `ShellMidden` | Cồn sò điệp Quỳnh Văn | `x, y, scale, hasFire, shellDensity` | Đồi vỏ sò trắng xếp tầng lớp, đống lửa than bập bùng chuyển động theo frame và làn khói mảnh bốc lên |

### d) Phông nền cảnh trí tiền sử (`src/kit/scenery/prehistoric.tsx`)
Tất cả 5 phông nền đều nhận `time="ngay" | "chieu" | "dem"` (tự động thay đổi gradient bầu trời, mặt trời/mặt trăng, màu núi, độ tối của vòm đá và ánh lửa) và `seed`:

| Component | Props chính | Đặc điểm cảnh quan |
|---|---|---|
| `Cave` | `view: "ngoai" | "trong"`, `hasFire`, `time`, `seed`, `x, y, scale` | - *View ngoài:* Vách đá vôi karst dựng đứng, cửa hang parabol hun hút tối tăm, rặng cây nguyên sinh và rào gai chắn thú.<br>- *View trong:* Nhìn từ trong hang ra thung lũng, trần hang buông rủ nhũ đá, măng đá mọc từ sàn, lớp vỏ ốc suối dày đặc, bếp lửa sưởi ấm than hồng bập bùng. |
| `StiltHouse` | `time`, `seed`, `hasFire`, `x, y, scale` | Nhà sàn Đông Sơn mái uốn cong hình thuyền vút cao hai đầu hồi (hình chim lạc), hàng cột gỗ lim kê tảng đá, sàn phên nứa mắt cáo, thang đẽo bậc, cối giã gạo đôi người chày và khói bếp trên nóc. |
| `RiceField` | `time`, `seed`, `farmers`, `x, y, scale` | Bờ đất uốn lượn ruộng bậc thang/bãi bồi, mặt nước lấp lánh phản chiếu bầu trời theo frame, các khóm mạ non xanh cắm thẳng hàng, hình bóng nông dân khom lưng cấy lúa. |
| `Riverbank` | `variant: "river" | "coast"`, `time`, `seed`, `hasDugoutBoat`, `x, y, scale` | - *River:* Bờ phù sa sông Mã/Hồng có rặng lau sậy đung đưa trước gió.<br>- *Coast:* Bờ biển vịnh Hạ Long nước ngọc bích, bãi cát vàng, đụn vỏ sò.<br>- *Thuyền độc mộc:* Khoét từ cây nguyên khối, mũi vát nhọn có mắt thuyền khắc tròn, mái chèo gỗ, thân thuyền nhấp nhô bập bồng theo sóng nước frame. |
| `BronzeWorkshop` | `time`, `seed`, `x, y, scale` | Xưởng đúc đồng có mái lán che bằng cỏ tranh, lò nung đất sét hình vòm rực than đỏ le lói, ống bễ thụt thổi khí nhấp nhô, 4 cột khói nghi ngút bốc lên, bàn sạp kê khuôn sa thạch hai mang ghép đôi và nồi rót đồng đỏ rực. |

### e) Bản đồ 18 di chỉ khảo cổ học (`src/kit/maps/di-chi.ts` & `di-chi-map.tsx`)
- Tích hợp với `src/kit/maps/geo.tsx` (d3-geo + topojson thế giới).
- Danh mục 18 di chỉ có GPS chính xác, phân bố theo trình tự thời gian và màu sắc thời kỳ (Đá cũ, Đá mới, Hòa Bình, Bắc Sơn, Kim khí Bắc Bộ, Sa Huỳnh, Đồng Nai).
- Component `DiChiMap` hỗ trợ hiển thị chấm điểm hiện dần theo tham số `progress` (0..1), có thuật toán so le nhãn tự động tránh đè chữ ở cụm Bắc Bộ, kèm bảng chú giải niên đại chuyên nghiệp góc dưới.

---

## 2. Kết quả kiểm tra ảnh tĩnh Catalog thực tế (Visual Inspection)

Tất cả 5 trang của `Catalog-TienSu` và các mốc frame của `Demo-TienSu` đã được xuất ra file PNG vào `out/_chung/nhap/` và mở ra kiểm tra trực quan:

| Tên ảnh tĩnh | Trang / Frame | Những gì nhìn thấy được thực tế trên hình |
|---|---|---|
| `catalog-tiensu-0.png` | Trang 1/5: Nhân vật | - 7 ô thẻ (`ItemCard`) vuông vức viền mực rõ nét.<br>- Mỗi thẻ gồm: Puppet toàn thân bên trái đang đứng và cầm vũ khí; bên phải là khung hình chữ nhật vàng nhạt đóng khung chân dung `Bust` bán thân chi tiết tỉ lệ chuẩn, không hề bị tràn viền.<br>- Thấy rõ: vệt đất son trên ngực thợ săn đá, váy da thú và chuỗi ốc suối của nữ giới, vóc dáng nhỏ bé của trẻ em, hoa văn xăm mình của nam Đông Sơn, váy xếp nếp xòe rộng của nữ quý tộc, mũ lông chim trĩ vút cao của tù trưởng, và đôi khuyên tai hai đầu thú ngọc bích Sa Huỳnh. |
| `catalog-tiensu-1.png` | Trang 2/5: Vật cầm | - 7 ô thẻ hiển thị nhân vật đang cầm món đồ trong tư thế tự nhiên (`hold` + `itemAngle`).<br>- Cạnh mỗi nhân vật là một khung `Cận cảnh hiện vật` đặc tả phóng to từng món:<br>  + Rìu ghè đá thạch anh giọt nước.<br>  + Rìu Bắc Sơn vát bóng mép lưỡi kê trên phiến đá.<br>  + Mũi giáo tre tôi lửa cắm mũi tước nhọn hoắt.<br>  + Giỏ nứa đan nan mắt cáo có quai cong.<br>  + Nồi gốm nhỏ in dấu thừng tròn trịa.<br>  + Rìu đồng xòe cán cong chữ L Đông Sơn.<br>  + Trống đồng nhỏ có 2 đôi quai bện thừng. |
| `catalog-tiensu-2.png` | Trang 3/5: Hiện vật | - Cột 1: 4 công cụ đá xếp ngay ngắn từ trên xuống, thấy rõ sống ghè hai mặt ziczac của rìu An Khê, lưỡi mài Bắc Sơn, bàn mài lõm lòng chảo và mũi lao silic Thần Sa.<br>- Cột 2: 3 kiểu đồ gốm: nồi đáy nhọn Quỳnh Văn cắm cát, nồi dấu thừng Bắc Sơn màu khói bếp, và bình Phùng Nguyên hoa văn chữ S uốn lượn.<br>- Cột 3: Trống đồng Đông Sơn: phía trên là mặt trống Ngọc Lũ với vầng mặt trời 14 tia và vành chim lạc bay ngược chiều kim đồng hồ; phía dưới là dáng trống 3 phần thanh thoát màu rỉ đồng xanh ngọc.<br>- Cột 4: 3 kiểu rìu đồng (xòe cân, xéo, gót vuông) và đồi cồn sò điệp Quỳnh Văn trắng xóa với bếp lửa đang chuyển động bập bùng khói bay. |
| `catalog-tiensu-3.png` | Trang 4/5: Phông cảnh | - 6 ô xem trước cảnh trí tiền sử:<br>  1. Hang karst ngoài trời ban ngày nhìn từ xa.<br>  2. Lòng hang ban đêm ẩm ướt rủ nhũ đá, ánh lửa bập bùng soi rọi các lớp vỏ ốc trên nền hang.<br>  3. Nhà sàn mái cong hình thuyền Đông Sơn sừng sững giữa rừng cọ tre xanh.<br>  4. Ruộng nước bậc thang chiều hoàng hôn đỏ rực với hình bóng nông dân khom lưng cấy mạ.<br>  5. Vịnh biển Hạ Long nước xanh ngọc, các đảo đá vôi nhô lên và chiếc thuyền độc mộc bập bồng bên mép cát.<br>  6. Xưởng đúc đồng hoàng hôn ngập khói lửa, lò nung đất rực đỏ và sạp khuôn sa thạch hai mang. |
| `catalog-tiensu-4.png` | Trang 5/5: Bản đồ di chỉ | - Bản đồ bờ biển cổ Việt Nam trên nền biển ngọc và đất vàng nhạt.<br>- 18 điểm di chỉ khảo cổ học hiện lên với màu sắc tương ứng từng thời kỳ.<br>- Cụm di chỉ Bắc Bộ có nhãn so le trái/phải không đè chữ nhau.<br>- Bảng chú giải phân loại 8 thời kỳ khảo cổ học ở góc phải rõ ràng, đẹp mắt. |
| `demo-tiensu-125.png` | Demo: Frame 125 (Va chạm) | - Nhân vật người đồ đá bước vào hang, ngồi bệt xuống cạnh đe đá, vung rìu ghè đá xuống đúng thời điểm frame 125.<br>- Tia chớp va chạm hình sao nhiều cánh (`ImpactFlash` + `Transform`) lóe sáng rực rỡ ngay tâm hòn đá thô sơ. |
| `demo-tiensu-150.png` | Demo: Frame 150 (Sau biến đổi) | - Chiếc rìu đá thô sơ đã hoàn toàn biến thành chiếc rìu mài lưỡi Bắc Sơn nhẵn bóng nằm trên phiến đá kê bên đống lửa sưởi.<br>- Nhân vật người đồ đá đứng dậy giơ cao hai tay reo hò (`pose: "reoHo"`) với nụ cười rạng rỡ (`face: "Smile"`). |

---

## 3. Kết quả kiểm tra hồi quy (Regression Testing)

Đã chạy kiểm tra hồi quy toàn diện đối với các video và catalog hiện có trong kho:
1. **TypeScript Compiler (`npm run tsc`):**
   - Hoàn tất không có bất kỳ cảnh báo hay lỗi nào (`tsc --noEmit -p .` mã thoát 0).
2. **Ảnh tĩnh đối chiếu:**
   - `reg-bachdang-680.png`: Khung hình nhân vật Dương Đình Nghệ và Kiều Công Tiễn trong `Video-bach-dang` hoàn toàn nguyên vẹn, thẻ bài, chữ thuyết minh và phong cách giấy cổ không bị xê dịch một pixel nào.
   - `reg-bachdang-1440.png`: Khung hình bản đồ hành quân Nam Hán vào cửa biển Bạch Đằng khớp hoàn toàn bản gốc.
   - `reg-puppet-0.png`: Catalog tư thế Puppet toàn thân (16 tư thế cơ bản) giữ nguyên tỷ lệ xương, nét vẽ và biểu cảm.
   - `reg-animals-1.png`: Catalog tuổi Gióng lớn dần và ngựa sắt phun lửa giữ nguyên hoạt hình và hiệu ứng vệt bay.

---

## 4. Đối chiếu những chỗ chưa hoàn toàn giống hiện vật thật trong bảo tàng

Theo đúng nguyên tắc trung thực và khoa học được quy định trong skill `bo-sung-kit`:
1. **Mặt Trống đồng Ngọc Lũ:**
   - *Hiện vật thật:* Có 14 vành hoa văn đồng tâm vô cùng phức tạp (vành răng cưa, vòng tròn chấm giữa có tiếp tuyến, 18 con chim lạc sải cánh bay xen kẽ chim đứng, 14 người hóa trang lông chim nhảy múa, giã gạo, đánh cồng, nhà mái vòm, cảnh săn hươu).
   - *Trên bản vẽ code kit:* Để giữ phong cách Open Peeps viền mực phẳng và tránh lag khi máy quay zoom/lia, mặt trống thu gọn còn 6 vành hoa văn chính: tâm mặt trời 14 tia nhọn, vành chấm nổi, vành vòng tròn đồng tâm, vành 12 người hóa trang nhảy múa tối giản dạng que cách điệu, và vành chim lạc sải cánh hình thoi. Tuy tinh giản nhưng giữ đúng linh hồn mỹ thuật Đông Sơn.
2. **Vỏ ốc suối trong hang Hòa Bình & Vỏ sò Quỳnh Văn:**
   - *Hiện vật thật:* Là các khối tầng văn hóa kết von dày hàng mét gồm hàng triệu mảnh vỏ ốc suối Melania chặt đuôi hoặc vỏ điệp biển Placuna placenta vỡ vụn xám tro lẫn than củi mục.
   - *Trên bản vẽ code kit:* Được biểu diễn cách điệu dưới dạng các hình elip vỏ sò/ốc màu trắng xám viền mực INK rải rác trên nền đất nâu sẫm để người xem nhận biết ngay khái niệm "tầng vỏ ốc / đống rác bếp khảo cổ".
3. **Rìu tay sơ kỳ đá cũ An Khê:**
   - *Hiện vật thật:* Chế tác từ cuội thạch anh (quartzite) sần sùi, vết ghè thô ráp nhiều góc cạnh bất định, màu vàng xám pha ánh tím hoặc rỉ sắt nâu đen do phong hóa 800.000 năm.
   - *Trên bản vẽ code kit:* Quy về hình giọt nước thuôn nhọn cân đối với 8 diện ghè mặt phẳng ziczac màu xám ngà `#d1d5db` và bóng xám `#9ca3af` viền mực `INK` sắc nét.

---

## 5. Danh sách ≥ 3 Điểm yếu còn tồn tại của bộ Kit

1. **Khuyên tai hai đầu thú Sa Huỳnh chưa có góc nhìn nghiêng/quay mặt:**
   - Hiện tại đôi khuyên tai hai đầu thú ngọc bích nefrit được vẽ ở góc nhìn chính diện hai bên đầu nhân vật. Khi nhân vật `Puppet` hoặc `Bust` nhìn nghiêng (profile) sang phải/trái, chỉ thấy một bên khuyên tai dạng hình học phẳng, chưa thể hiện được rõ nét chi tiết tạo hình hai chiếc đầu thú quay lưng lại nhau khi nhân vật chuyển động xoay người.
2. **Khuôn đúc sa thạch trong xưởng đúc đồng chưa có cơ chế đóng/mở animated:**
   - Bộ khuôn đúc rìu và mũi giáo hiện tại được vẽ ở trạng thái tĩnh đặt trên bàn thao tác gỗ. Khi dựng các cảnh phức tạp về thao tác rót đồng, animator sẽ cần phải tự viết thêm hàm trượt ghép hai nửa mang khuôn lại với nhau thay vì đã có sẵn prop `open?: boolean` hoặc `closed?: boolean`.
3. **Cụm nhãn bản đồ Bắc Bộ trên tỷ lệ toàn quốc còn chật chội:**
   - Dù đã áp dụng giải pháp đảo nhãn so le (trái/phải) trong `DiChiMap`, nhưng do khoảng cách địa lý ngoài đời thực giữa các di chỉ ở Phú Thọ, Vĩnh Phúc, Thái Nguyên, Lạng Sơn rất gần nhau (trong vòng vài chục km), khi nhìn ở khung hình toàn cảnh dải đất hình chữ S (1920×1080), các ô chữ vẫn nằm khá sít sao. Để phục vụ tốt nhất cho các cảnh phim chi tiết, trong giai đoạn dựng video cần sử dụng thêm `BAC_BO_BBOX` kết hợp máy quay `zoom` vào riêng khu vực đồng bằng sông Hồng để các di chỉ tỏa rộng thông thoáng hơn.
4. **Chưa có động vật tiền sử đi kèm:**
   - Bộ kit hiện tại mới tập trung vào con người, công cụ đá, đồ gốm, đồ đồng và phông nền làng xóm, chưa có các con vật thời tiền sử (như hươu sao, bò rừng, voi răng kiếm, lợn lòi) để phục vụ các cảnh đi săn hay chăn nuôi nguyên thủy.

---

## 6. Kết luận & Trạng thái nghiệm thu

Bộ kit thời Tiền sử & Sơ sử Việt Nam đã được hoàn thành đầy đủ, đáp ứng 100% yêu cầu kỹ thuật và mỹ thuật:
- ✅ **Đã nghiên cứu bảo tàng:** Ghi nhận 3 đặc điểm nhìn thấy được + link hiện vật thật vào `KE-HOACH.md`.
- ✅ **Đã tạo đủ 5 nhóm thành phần:** Nhân vật, Vật cầm, Hiện vật khảo cổ, Phông nền 3 buổi, Bản đồ 18 di chỉ.
- ✅ **Đạt chuẩn kỹ thuật:** Viền mực `INK`, màu phẳng Open Peeps, chuyển động thuần hàm `frame`, không `Math.random()`, không ảnh bitmap.
- ✅ **Đã tạo Catalog & Demo:** `Catalog-TienSu` (5 trang), `Demo-TienSu` (ghè đá thành rìu mài), đã xuất 6 ảnh tĩnh và mở xem trực quan.
- ✅ **Không hồi quy:** `npm run tsc` sạch 0 lỗi, 4 ảnh tĩnh kiểm tra hồi quy giữ nguyên bản gốc.
- ✅ **Đã cập nhật tài liệu:** Cập nhật kỹ năng `nhan-vat`, `boi-canh`, `ban-do`, chạy `sync-agent-skills.mjs`, ghi sổ `KINH-NGHIEM.md` (KN-021) và đánh dấu hoàn thành `B-018` trong `kit-backlog.md`.
- ✅ Sẵn sàng đưa vào sử dụng để dựng hình video cho Tập 1 và các tập tiếp theo của series 4.000 năm lịch sử Việt Nam.

