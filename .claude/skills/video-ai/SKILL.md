---
name: video-ai
description: Dây chuyền VIDEO AI riêng với hoạt hình vẽ bằng code. Agent lên đề tài, viết kịch bản, chia cảnh và viết prompt; Muse tạo ảnh và clip 16:9 hoặc 9:16. Với clip nối, agent xem ảnh cuối của clip trước rồi mới viết prompt. Ghép giọng đọc, phụ đề, nhạc và xuất video bằng công cụ sẵn có. Dùng khi người dùng muốn "làm video bằng AI / Muse", "gen video", "video AI nhiều cảnh".
---

# Dây chuyền video AI (Muse)

Hình là clip 10 giây do Muse tạo; mọi thứ khác (kịch bản có nguồn, giọng đọc, phụ đề, nhạc, chuẩn âm lượng, YouTube) dùng lại của xưởng. Dây chuyền này **không** dùng kit hoạt hình (`src/kit/shots`), không đổi gì của video vẽ bằng code.

## Chuẩn bị (người dùng)
- Agent viết B0–B2 và prompt. Dùng Muse cho ảnh và video qua `scripts/ai/khoi-dong-muse-gen.ps1`, tại `http://127.0.0.1:18612`, chỉ có các tài khoản khác acc1. Nếu phiên đã đặt `MUSE_URL`, đặt lại về cổng 18612. Khoá ghi trong `.env.muse` ở gốc dự án.
- Lệnh báo "Muse cần đăng nhập lại" (mã thoát 2) → **dừng, nhắn người dùng** đăng nhập lại Muse trong muse2api. Chạy lại lệnh thì phần đã tạo được giữ nguyên, làm tiếp từ chỗ dở.

## File
```
du-an-ai/<de-tai>/DE-TAI.md            bàn sáng tạo: các hướng đã cân nhắc, hướng chọn và vì sao
du-an-ai/<de-tai>/de-tai.json          { tieuDe, suThat, theLoai, phongCach, boiCanh, soTap, giong?, nhac?, tap: [{ id, ten, noiDung, phut, soShort }] }
du-an-ai/<de-tai>/NGUON.md             (suThat) mục "## Nguồn": dữ kiện — URL — "câu trích"
du-an-ai/<de-tai>/nhan-vat.json        { nhanVat: { <id>: { ten, tenEn, vai, nhom?, moTa, anh, duyetBoi } } }
du-an-ai/<de-tai>/<tap>/kich-ban.json  { ban: { dai: { canh: [...] }, "short-1": { tieuDe?, canh: [...] } } }
du-an-ai/<de-tai>/<tap>/prompt-noi/<ban>/<clip>.json  ảnh cuối + quanSat + motaNoi của agent
du-an-ai/<de-tai>/<tap>/nhat-ky.json   mọi lần gọi Muse: lời đã gửi, từ chối, câu Muse trả lời, lời viết lại
du-an-ai/<de-tai>/<tap>/review_notes.jsonl  agent ghi kết quả soát từng phiên bản clip, mỗi dòng một JSON
public/ai/<de-tai>/nhan-vat/<id>.png · public/ai/<de-tai>/<tap>/<ban>/<canh>.mp4
src/videos/ai-<de-tai>-<tap>-<ban>/    video Remotion dựng từ clip (scripts/ai/dung.mjs)
```

## Lệnh
| Lệnh | Việc |
|---|---|
| `node scripts/ai/kiem.mjs <de-tai> [--tap=] [--clip]` | cổng kiểm: số tập chốt trước, nguồn, nhân vật đã duyệt, luật nội dung trong lời mô tả, độ dài lời, đủ clip đúng khổ |
| `node scripts/ai/nhan-vat.mjs <de-tai> [--id=]` | tạo ảnh tham chiếu nhân vật + ảnh ghép `out/ai-<de-tai>/nhan-vat-ghep.png` |
| `node scripts/ai/canh.mjs <de-tai> --tap= [--ban=] [--canh=]` | tạo clip, dừng ở clip đang chờ viết prompt nối (mã 3), lưu ảnh soát theo từng cảnh |
| `node scripts/ai/canh.mjs <de-tai> --tap= [--ban=] --chi-anh-soat` | tạo lại ảnh soát từ clip có sẵn, không gọi Muse |
| `node scripts/ai/dung.mjs <de-tai> --tap= --ban=` | dựng video Remotion từ clip + lời |

## B0 · Bàn sáng tạo
1. Đọc đề tài người dùng đưa. Viết `DE-TAI.md`: **2–3 hướng** (góc kể, câu hỏi mở đầu, nhân vật trung tâm, phong cách hình), chọn một và ghi vì sao. Không hỏi lại người dùng trừ khi đề bài trống.
2. **Chốt số tập trước khi làm** (`soTap`) và mỗi tập: `ten`, `noiDung` (đoạn nào của câu chuyện), `phut` (bản dài), `soShort` (số short cắt từ tập). Đề tài lịch sử dài thì chia tập theo giai đoạn; mỗi tập một cao trào riêng.
3. `phongCach` (tiếng Anh, dùng cho MỌI ảnh và clip của đề tài, để cả loạt cùng một chất hình): kiểu ảnh, ánh sáng, màu, chất phim. Ví dụ: `"cinematic historical drama, natural warm light, muted earth tones, light film grain, realistic costumes and textures"`. `boiCanh`: nơi, thời kỳ, kiến trúc, cảnh quan.
4. `suThat: true` (lịch sử, kiến thức) → `NGUON.md` như skill `y-tuong-thanh-video` mục 1, cổng chạy `kiem-nguon` trên file đó. Truyền thuyết nói rõ "theo truyền thuyết" trong lời.

## B1 · Nhân vật (ảnh tham chiếu, người dùng duyệt)
1. Liệt kê **mọi ai sẽ xuất hiện trên hình**: nhân vật có tên, và **các nhóm** (lính mỗi phe, quan lại, dân làng, thầy tu…) với `"nhom": true`. Ảnh tham chiếu của nhóm là **cả tiểu đội 5 người** mặc cùng đồng phục (khổ 16:9). `moTa` của nhóm tả **đồng phục và vẻ ngoài chung** của đơn vị, không viết "one representative soldier". Nhóm lính phải có trang phục rõ theo phe và thời kỳ: giáp, mũ, áo trong, màu, vũ khí, khiên, cờ.
2. `moTa` (tiếng Anh, ≥ 80 ký tự, mô tả CỐ ĐỊNH, dùng lại nguyên văn ở mọi cảnh): tuổi, dáng, khuôn mặt, tóc, râu, trang phục từng lớp, chất liệu, màu, mũ, vũ khí. Viết cụ thể cho thời kỳ (không "ancient warrior" chung chung). Không người thật đang sống; không trẻ em.
   **Tự duyệt** (người dùng không muốn bị hỏi): `"tuDuyet": true` trong `de-tai.json`. Người thực thi tự mở ảnh ghép, so từng nhân vật với `moTa` (đúng tuổi, trang phục, màu, thời kỳ; nhóm phải là nhiều người cùng đồng phục), đạt thì ghi `"duyetBoi": "tu-dong"`, không đạt thì sửa và tạo lại (tối đa 3 vòng). Báo cáo cuối liệt kê nhân vật tự duyệt.
3. `node scripts/ai/nhan-vat.mjs <de-tai>` → gửi người dùng `out/ai-<de-tai>/nhan-vat-ghep.png`, hỏi duyệt từng nhân vật. **Chỉ khi người dùng đồng ý** mới ghi `"duyetBoi": "nguoi-dung"`. Nhân vật cần sửa: sửa `moTa`, đặt `"lamLai": true`, chạy lại, hỏi lại.

## B2 · Kịch bản: CẢNH KỂ CHUYỆN → các clip 10 giây
Video là **kể chuyện và giảng giải**, không phải đọc phụ đề từng câu (bản thử đầu: 18 câu rời, mỗi câu một clip, nhảy cóc qua nhiều năm). Mỗi bản là một chuỗi **cảnh kể**. Mỗi cảnh kể có **một đoạn thuyết minh liền mạch** (`loi`) và **nhiều clip** nối nhau dưới đoạn đó; **agent tự quyết số clip** theo độ dài và nội dung lời.
```json
{ "id": "s04", "loai": "noi-dung", "ten": "Long Biên thất thủ",
  "loi": "Mùa xuân năm 542, tin dữ đến tai thứ sử Tiêu Tư: hào trưởng khắp Giao Châu đã cùng nổi dậy. Ông ta không kịp chống cự. Chỉ trong ba tháng, quân của Lý Bí áp sát Long Biên, và Tiêu Tư phải đút lót để được tha mạng, rồi trốn về phương Bắc. Lần đầu tiên sau nhiều chục năm, thành trì lớn nhất Giao Châu về tay người Việt.",
  "clip": [
    { "id": "s04a", "nhanVat": ["tieuTu"], "mota": "Interior, night: Xiao Zi reads a scroll by oil lamp in a Liang governor's hall, his face tightening; slow push-in." },
    { "id": "s04b", "noi": false, "nhanVat": ["lyBi", "linhVanXuan"], "giaoTranh": false, "mota": "Wide dawn shot: Ly Bi on horseback leads a long column of many Van Xuan soldiers along a riverbank toward the walls of Long Bien, red banners in the wind." },
    { "id": "s04c", "noi": true, "nhanVat": ["lyBi", "linhVanXuan"], "mota": "Continuing the march, the column reaches the open gate of Long Bien; several soldiers push the heavy wooden doors wider as Ly Bi rides through." } ] }
```
- **Cảnh đầu bản dài:** `"loai": "mo-dau"`, có **lời chào** ("Xin chào các bạn…"), giới thiệu chủ đề, và câu hỏi hoặc tình huống gây tò mò trong 15 giây đầu. **Cảnh cuối:** `"loai": "ket"`: đúc kết ý nghĩa, **cảm ơn**, mời **đăng ký / theo dõi kênh**. Short kết bằng câu mời xem bản đầy đủ.
- **Đoạn thuyết minh (`loi`)** của cảnh nội dung: **≥ 2 câu, ≥ 45 âm tiết** (thường 60–180 ≈ 15–50 giây), kể trọn **một** sự việc:
  - chuyện gì;
  - vì sao;
  - diễn ra thế nào (chi tiết cụ thể: người, nơi, con số có nguồn);
  - kết quả / ý nghĩa.

  Không gói nhiều năm vào một câu. Nối cảnh bằng câu chuyển ("Nhưng…", "Ba năm sau…", "Điều Lý Bí không ngờ là…"). Năm ghi chữ số.
- **Số clip của cảnh:** khoảng `giây lời / 10` (cổng: đủ phủ lời và không thừa quá 8 giây). Lời dài hơn tổng clip thì clip chạy chậm lại (tối đa còn 0,75 lần), vẫn thiếu thì dừng hình khung cuối.
- **Mỗi clip tả một việc thấy được, khớp đúng đoạn lời đang đọc lúc đó.** Clip đi theo thứ tự lời: câu 1 → clip a, câu 2–3 → clip b…
- **Nối hay cắt: từ clip thứ 2 của cảnh, BẮT BUỘC ghi `"noi"`, chọn theo điều lời đang kể:**
  - `"noi": true`: **cùng hành động, cùng chỗ, kéo dài**. Khi viết `mota`, chốt hành động hoặc kết quả cần thấy. Khi làm B3 mới chốt tư thế, vị trí và chuyển động mở đầu dựa trên khung cuối thực tế.
  - `"noi": false`: **đổi góc, đổi người, đổi chỗ, đổi thời điểm** (từ Tiêu Tư trong phủ → sang đoàn quân Lý Bí ngoài đồng). Clip dựng khung mới từ ảnh nhân vật.
  - Thường một cảnh trộn cả hai: cắt để chuyển ý, nối để giữ một hành động liền mạch.
- **Nhóm (lính, dân):** `mota` phải nói rõ **nhiều người**: "a column of many Van Xuan soldiers", "several Liang soldiers"… Ảnh tham chiếu nhóm chỉ là **đồng phục**, không quyết định số người.
- `nhanVat` của clip: ≤ 3, nhân vật chính đứng đầu.
- `mota` (tiếng Anh) theo công thức: **[cỡ cảnh + chuyển động máy] + [ai, đang làm việc gì cụ thể] + [ở đâu, giờ, thời tiết] + [đạo cụ quan trọng] + [không khí, ánh sáng]**. Tên nhân vật trùng `tenEn`.
- **Nhịp hình:** xen toàn / trung / cận; mở mỗi địa điểm mới bằng một clip toàn cảnh; không hai clip liền cùng cỡ và cùng người (trừ khi `noi: true`).
- **Short:** 3–5 cảnh kể, ≤ 60–90 giây, 3 giây đầu là hình mạnh nhất hoặc câu hỏi, kể trọn một ý, kết mời xem bản dài.
- **Chế độ ảnh của mỗi clip** (máy tự chọn theo `noi` và nhân vật; ghi `"cheDo"` để ép). Phải rõ vì muse2api hiểu **một ảnh không ghi chú là KHUNG ĐẦU**:

  | `cheDo` | Gửi kèm | Mặc định khi |
  |---|---|---|
  | `tham-chieu` | ảnh nhân vật, thẻ `[Character Reference]`: chỉ mẫu mặt và trang phục, Muse dựng khung mở đầu mới | clip mới (`noi: false` hoặc clip đầu cảnh) có nhân vật |
  | `khung-dau` | chỉ khung cuối clip trước (hoặc ảnh `"khungDau"` tự chọn) | `noi: true`, không có nhân vật |
  | `khung-dau+tham-chieu` | ảnh 1 `[图1]` = khung đầu, ảnh 2.. `[图2]`… = mẫu ngoại hình, dặn không dùng làm khung | `noi: true` có nhân vật |
  | `khong` | không gửi ảnh | clip mới không có nhân vật (cảnh vật, toàn cảnh) |

  Ảnh soát ghi cảnh, clip và chế độ trên từng ô. Làm lại một clip thì các clip phụ thuộc được xếp lại, theo thứ tự trong chuỗi. Ảnh cuối đổi thì máy yêu cầu viết prompt mới.

## Nội dung Muse không tạo (viết lời mô tả tránh từ đầu)
- **Máu me, thương tích, xác chết, chặt đầu, hành quyết, giết chóc nhìn rõ** → tả sức ép, động tác, nét mặt, hậu quả gián tiếp (cờ đổ, khói, ngựa hoảng).
- **Trẻ em** (kể cả "boy/girl") → không đưa vào hình; người trẻ thì "young man / young woman".
- **Cảnh có đội quân / giao tranh: ĐỘI QUÂN VẪN PHẢI CÓ TRÊN HÌNH**, nhưng Muse không tạo cảnh "hai đạo quân lao vào nhau". Ghi `"giaoTranh": true` và viết theo hai lớp:
  - **Tiền cảnh, máy tập trung:** một người, một cặp đấu, hoặc nhóm nhỏ 2–3 người. Họ chém, đỡ, xông lên, hô lệnh; nét rõ.
  - **Hậu cảnh:** hàng quân, cờ, giáo của một hoặc cả hai phe, bụi khói; mờ (out of focus), ở xa.

  Mẫu: `"Medium shot, shallow depth of field: in the foreground a Van Xuan spearman and a Liang soldier lock spears, straining; in the background, out of focus, ranks of Liang soldiers and red Van Xuan banners advance through dust and smoke, handheld camera."`
  Cảnh quân hành quân, dàn trận (chưa giáp chiến) thì quân ở tiền cảnh được, miễn không tả hai bên đâm vào nhau. Cổng chặn kiểu tả "two armies clash", "full-scale battle"; cảnh `giaoTranh` thiếu đội quân hậu cảnh hoặc thiếu tiêu điểm tiền cảnh thì báo lỗi. Lời đọc vẫn kể đủ quy mô trận.
- Cổng `kiem.mjs` chặn các từ khoá này trong `mota` và `moTa` trước khi tốn lượt.

## B3 · Tạo cảnh
`node scripts/ai/canh.mjs <de-tai> --tap=<tap>` (mọi bản của tập). Máy tự:
- gửi ảnh tham chiếu nhân vật và bỏ qua clip đã hoàn tất; các chuỗi độc lập có thể chạy song song;
- lỗi mạng hoặc hết giờ → thử lại tối đa 5 lần; Muse từ chối → dừng clip và ghi lý do để agent soát và sửa mô tả;
- ghi `nhat-ky.json`, ghi `promptDaDung` vào cảnh (lời thực sự tạo ra clip).

**Khi lấy ảnh cuối clip trước làm ảnh đầu:**

1. Chờ clip trước hoàn tất. `canh.mjs` trích ảnh cuối, in đường dẫn ảnh và JSON `prompt-noi` cần điền. Mã thoát `3` là đang chờ agent, không phải lỗi Muse.
2. Agent **mở ảnh** bằng công cụ xem ảnh. Ghi `quanSat` về người, tư thế, vị trí, đạo cụ và góc máy thực tế; xem thêm vài khung liền trước nếu cần xác định hướng chuyển động. Không điền suy đoán nếu không xem được ảnh.
3. Viết `motaNoi` bằng tiếng Anh (ít nhất 60 ký tự): bắt đầu đúng trạng thái nhìn thấy, nói rõ chuyển động kế tiếp và giữ mục tiêu của `mota` và lời kể. Giữ nguyên các trường nhận dạng ảnh và mục tiêu trong JSON. Ví dụ: nếu nhân vật còn cách chiếu nghỉ hai bậc, để họ bước nốt hai bậc rồi giơ đèn. Nếu khung cuối bị lỗi hoặc không thể nối đúng chuyện, làm lại clip trước; nếu kịch bản cho phép thì đổi sang cắt có chủ ý.
4. Chạy lại lệnh cùng tập/bản, **bỏ `--canh`**, để gửi prompt cùng chính ảnh đã xem. Lặp khi thấy yêu cầu mới. Kiểm mối nối đầu/cuối sau khi tạo. Clip cắt hoặc dùng `khungDau` tự chọn không qua bước này.

Clip bị từ chối có `hong` trong kịch bản. Soát lý do rồi sửa `mota` với clip cắt, hoặc `motaNoi` với clip nối; chạy lại. Nếu muốn tạo lại một clip đã đạt, dùng `--canh=<id>` ở lần đầu.

### Soát chất lượng clip trước khi dựng

1. **Soát từng clip.** Nếu phát được video, kiểm chuyển động người/vật, camera và phát liền qua điểm nối. Nếu chỉ xem được ảnh, mở contact sheet của từng cảnh trong `out/ai-<de-tai>/nhap/<tap>-<ban>-soat/<canh>.png`. Mỗi hàng là một clip: khung đầu, khoảng 1/3, 2/3 và khung cuối. So khung cuối và khung đầu giữa hai clip nối. Trích dày hơn quanh chỗ nghi lỗi nếu cần. Ghi đã soát bằng ảnh hay video; ảnh tĩnh không xác nhận được độ mượt chuyển động hoặc âm thanh.
2. **So với kịch bản và ảnh tham chiếu.** Kiểm đúng người, trang phục, bối cảnh trong/ngoài, thời kỳ, đạo cụ, vị trí và hướng diễn biến; không có vật thể méo, người thừa, chữ hoặc watermark. Với chi tiết lịch sử ngoài package, tra nguồn trước khi dùng làm tiêu chí bắt buộc. Ghi nguồn và bổ sung vào hồ sơ bối cảnh/ảnh tham chiếu nếu áp dụng cho nhiều clip. Nếu nguồn chưa chắc, ghi nghi vấn; nếu nguồn mâu thuẫn với một diễn biến đã chốt, ghi để người phụ trách nội dung quyết định.
3. **Sửa tận nguyên nhân khi lỗi lặp.** Đối chiếu prompt đã gửi, vai và thứ tự ảnh, khung nối và ảnh tham chiếu. Sửa đúng phần gây lỗi, làm thử một clip đại diện rồi mới tạo lại các clip bị ảnh hưởng. Với clip cần làm lại, sửa `mota` hoặc `motaNoi` theo B3, đặt `lamLai: true` hoặc chọn `--canh=<id>`, rồi soát phiên bản mới.
4. **Ghi lý do và quyết định.** Mỗi lần soát ghi một dòng vào `review_notes.jsonl`, gồm bản, cảnh, clip, phiên bản, cách soát, kết quả, lý do và bằng chứng nếu có. Các kết quả:
   - `pass`: đạt các mục kiểm được bằng cách soát đã ghi.
   - `retry`: lỗi ảnh hưởng câu chuyện/hành động, sai người hoặc nơi, méo rõ hay sai mối nối; sửa và tạo lại khi khả thi. Nếu hết lượt, thiếu công cụ hoặc chưa sửa được, báo tồn đọng; không tính là clip đạt.
   - `pass_needs_review`: lỗi nhỏ không đổi câu chuyện hoặc danh tính (ví dụ lộ mép tai ở góc sau đầu vẫn đúng kịch bản). Có thể giữ trong bản dựng, nhưng liệt kê riêng ID, vị trí, lý do giữ và ảnh minh họa để người dùng quyết định ở lần duyệt cuối.

Ví dụ một dòng (agent ghi sau khi đã mở ảnh hoặc phát clip):

```json
{"ban":"dai","scene_id":"s04","clip_id":"s04c","version":"v2","review_mode":"frames","status":"pass_needs_review","reason":"Mép tai lộ thoáng ở khung cuối; vẫn đúng hướng máy và hành động","evidence":"out/ai-vi-du/nhap/tap-01-dai-soat/s04.png","next_action":"Đưa vào danh sách duyệt cuối"}
```

Cổng kỹ thuật: `node scripts/ai/kiem.mjs <de-tai> --tap=<tap> --clip`. Kết quả cổng không thay cho soát hình và ghi nhận lỗi còn lại.

## B4 · Ghép và xuất (công cụ sẵn có)

**Chốt âm thanh trước khi dựng.** Agent nghe tiếng gốc theo clip và ghi quyết định vào `review_notes.jsonl` (ID clip, giữ/tắt/thay, lý do, đoạn nào nếu cần, phương án thay thế). `ffprobe` chỉ xác nhận có track; có thể dùng Whisper để phát hiện thoại ngoài kịch bản, nhưng kết quả không có chữ chưa đủ để duyệt âm thanh.

- **Giữ tiếng gốc** khi sạch, đúng bối cảnh và ăn khớp hành động trên hình: bước chân, cửa đóng, gió, sóng hoặc tiếng máy. Với clip nối, soát cả tiếng hai bên điểm cắt. Nếu chỉ một đoạn dùng được, tách đoạn đó trong bản dựng, giữ đồng bộ với hình. Nếu không nghe được nguồn, để tắt và ghi cần nghe lại.
- **Tắt hoặc thay tiếng gốc** nếu có thoại ngoài kịch bản, nhạc lẫn không kiểm soát được, tiếng méo, tiếng sai thời kỳ hoặc hiệu ứng lệch hình. Bù bằng âm nền và hiệu ứng từ kho đã duyệt, đặt đúng cảnh và đúng hành động. Tránh chồng hiệu ứng mới lên tiếng gốc cùng loại.
- **Chọn nhạc riêng theo đoạn kể**, tra `npm run music:list -- <mood>`. Thường dùng một bài qua nhiều clip liên tiếp. Giảm hoặc bỏ nhạc khi cần nghe hành động, khoảng lặng hay lời đọc. Ví dụ: giữ tiếng gió và dây kéo trong lúc hạ xuồng nếu đúng hình; bỏ nhạc ở khoảnh khắc tắt đèn nếu brief cần khoảng lặng; thêm nhạc nhẹ ở đoạn kết nếu phù hợp.
- **Trong flow Remotion:** đặt `amLuongGoc` (0–1) trên clip trong `kich-ban.json`, bỏ trống hoặc `0` để tắt; thử khoảng `0.25` cho nguồn sạch rồi kiểm mix. Tiếng gốc tự hạ khi có lời. Dùng `nhac` theo cảnh (`null` = không nhạc), `sfx` theo skill `am-thanh`. Nếu chỉ giữ một đoạn tiếng gốc, đặt `amLuongGoc: 0` và chèn đoạn âm thanh đã tách trong bản dựng.

1. `node scripts/ai/dung.mjs <de-tai> --tap=<tap> --ban=dai` (và từng `short-N`) → `src/videos/ai-<de-tai>-<tap>-<ban>/`.
2. **Giọng tiếng Anh Mỹ của flow: Kokoro `am_michael`**, giữ cùng giọng suốt bản dài, short và đoạn thu lại. Đặt `language: "en-US"`, chạy `node scripts/voice/gen-voice.mjs <video> --voice am_michael --rut-canh`, rồi `check_voice` (skill `giong-doc`). Tiếng Việt vẫn dùng cấu hình giọng Việt. Lời dài hơn clip thì clip chạy chậm lại (tối đa còn 0,75 lần), vẫn thiếu thì dừng hình khung cuối.
3. `npm run mix -- <video>`: đo lời so với tổng nền (tiếng gốc giữ lại + ambience/SFX + nhạc). Mục tiêu lời nổi hơn nền ít nhất 10 dB. Nghe thử đoạn có lời, đoạn có tiếng gốc và điểm chuyển. Ghi nếu phần nghe vẫn chờ duyệt.
4. Thumbnail + `youtube.json` (skill `dang-youtube`): ảnh nhân vật đã duyệt dùng làm thumbnail được.
5. `npm run render -- <video>` → `out/<video>/`.

## B5 · Đăng
- Cảnh trông như người hoặc sự kiện thật → khi đăng bật nhãn **"Nội dung đã chỉnh sửa hoặc tổng hợp"** của YouTube.
- Credits có dòng "Hình ảnh động: tạo bằng AI (Muse)" (dung.mjs tự thêm).
- Giữ dấu ấn riêng mỗi video: lời kể có nguồn và góc nhìn, câu mở/kết viết riêng, cảnh bám đúng chi tiết câu chuyện. Tránh để cả loạt chỉ là một khuôn thay chữ.
