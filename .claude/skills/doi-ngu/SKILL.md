---
name: doi-ngu
description: Chia việc làm một video thành 7 VAI (biên kịch, đạo diễn, kỹ sư kit, giọng, thợ dựng, âm thanh, render và soát), mỗi vai một phiên làm việc riêng, nhận một file đầu vào, nộp một file đầu ra, qua một cổng kiểm bằng máy rồi mới chuyển vai sau. Dùng khi làm video dài (trên 3 phút), khi giao việc cho Gemini Flash, hoặc khi người dùng nói "chia vai", "làm theo đội", "phiếu cho vai …".
---

# Đội làm video: 7 vai, mỗi vai một phiên

**Vì sao chia vai:** khi một model làm một lèo cả video 12 phút, nó phải giữ cả nghiên cứu, kịch bản, kit, toạ độ, âm thanh trong đầu. Kết quả thường thấy (KN-019, KN-023): mỗi cảnh dài 40–60 giây với một khung đứng, nhân vật nhỏ xếp hàng ngang, thẻ chữ bé giữa màn hình. Chia vai thì mỗi phiên chỉ đọc **một skill và một file đầu vào**, làm **một việc**, và bị **một cổng máy** chặn lại nếu làm ẩu.

## Luật chung cho mọi vai
1. **Mỗi vai một phiên mới** (mở cuộc trò chuyện mới trong Antigravity hoặc Claude Code). Không mang lịch sử phiên trước sang.
2. Chỉ đọc: `AGENTS.md`, mục của vai mình trong skill này, các skill vai mình được liệt kê, và **file đầu vào**.
3. **Không sửa quyết định của vai trước.** Thấy sai thì ghi vào mục "Câu hỏi" trong báo cáo, làm phần còn lại. Ví dụ thợ dựng không tự đổi cỡ cảnh trong `phan-canh.json`.
4. **Cổng là lệnh máy, không phải lời tự đánh giá.** Chưa qua cổng thì không chuyển vai. Báo cáo dán kết quả thật của lệnh.
5. Phiếu giao việc ghi `vai: <tên>` ở đầu (xem `handoff/TEMPLATE.md`). Vai và phiếu theo đúng thứ tự dưới đây.

## Bảng vai

| # | Vai | Ai làm (khuyến nghị) | Đầu vào | Đầu ra | Cổng (phải qua) |
|---|---|---|---|---|---|
| 1 | **Biên kịch** | Gemini (có `search_web`) | yêu cầu người dùng | `KE-HOACH.md` mục Nguồn + Dàn ý; `kichban.json` (chỉ `cues.text`, `khoanhKhac`, `say`) | `npm run kiem-nguon -- <slug>` đạt · người dùng duyệt |
| 2 | **Đạo diễn** | **Gemini** (thử 04/11: bản Gemini tự đạo diễn được người dùng chọn đẹp nhất, KN-025); Claude duyệt | `kichban.json` đã duyệt | `phan-canh.json` (danh sách khung, xem dưới) + danh sách **kit còn thiếu** | `npm run kiem-phan-canh -- <slug>` đạt |
| 3 | **Kỹ sư kit** | Claude; việc nhỏ rõ ràng giao Gemini | danh sách kit thiếu | thành phần mới trong `src/kit/**` + trang catalog | `npm run tsc` · ảnh catalog đã mở xem · ảnh hồi quy `Video-bach-dang` 680/1440 |
| 4 | **Giọng** | bất kỳ (chỉ chạy lệnh) | `kichban.json` | giọng + mốc thời gian thật trong `kichban.json` | `check_voice` CER < 0,05 mọi câu |
| 5 | **Thợ dựng** | Gemini Flash, **mỗi phiếu một chương** (~1–3 phút video) | `phan-canh.json` (các khung của chương) | `scenes/*.tsx` (`PlanTrack` + khung `tu-dung`) | `npm run tsc` · ảnh tĩnh **mỗi khung một ảnh** đã mở xem · `npm run kiem-phan-canh -- <slug> --code` |
| 6 | **Âm thanh** | Gemini Flash | `phan-canh.json` (cột `sfx`, giai đoạn nhạc) | `sfx`/`music` trong `kichban.json`, `<Sfx>` trong cảnh | `npm run mix -- <slug>`: mọi câu ≥ 10 dB |
| 7 | **Render & soát** | Gemini chạy lệnh; **Claude duyệt hình** | toàn bộ | mp4, srt, thumbnail, youtube.txt, báo cáo | `npm run render` là lệnh cuối · `npm run soat-hinh`: 0 đoạn đứng yên ≥ 6 giây, trung vị chuyển động ≥ 2,5, kế hoạch ↔ code 0 thiếu |

Ai làm đạo diễn: **Gemini** (tạm chốt 04/11, KN-025). Thử giấu tên trên cùng một chương: bản Gemini tự đạo diễn (C) > Claude làm hết (R) > Claude chỉ đạo + Gemini dựng (B) > bản cũ (A). **Claude giữ vai duyệt nội dung**: bản C chỉ đạt sau khi Claude bắt được chữ bịa trên hình (KN-024). Chỉ số chuyển động là mức sàn, không phải mục tiêu: bản được chọn có số thấp nhất trong ba bản mới.

## Vai 1 · Biên kịch
Skill: `mo-tip`, `y-tuong-thanh-video` (mục 1–3), `tai-nguyen-giay-phep` (mục lời thuyết minh).
- Nguồn = URL đã mở + câu trích nguyên văn. Không mở được thì ghi "từ trí nhớ, chưa mở nguồn".
- Lịch sử dân tộc: tách rõ "theo truyền thuyết / theo sử cũ" với "khảo cổ học xác nhận".
- **Bắt buộc có cảnh Mở đầu và Kết thúc:** Mở đầu có lời chào ngắn gọn + giới thiệu chủ đề rõ ràng (dùng cảnh `IntroChao`); Kết thúc có lời đúc kết, cảm ơn và kêu gọi người xem like, share, đăng ký kênh (dùng cảnh `LoiKet`).
- **Tìm hiểu đặc điểm nhận dạng khuôn mặt (KN-031):** Tra cứu đặc điểm nhận dạng ngoại hình nổi bật nhất của nhân vật (ria mép, sẹo, kính, râu dài, nốt ruồi, tẩu thuốc...) ghi vào mô tả nhân vật.
- Đánh dấu `khoanhKhac` (trước → sau) trên câu tả nó. Không viết code, không chọn phông.
- **Dừng**, chờ người dùng duyệt kịch bản.

## Vai 2 · Đạo diễn: viết `src/videos/<slug>/phan-canh.json`
Skill: `dao-dien-hinh-anh` (toàn bộ), `nhan-vat`, `boi-canh`, `ban-do`. **Mở ảnh catalog mẫu khung trước**: `npx remotion still Catalog-Shots out/_chung/nhap/shots-<i>.png --frame=<150·i+100>` (i = 0…6). Danh mục mẫu, props và địa điểm: `src/kit/shots/mau.json`.

Mỗi khung là **một mẫu khung + props**. `PlanTrack` tự dựng khung từ file này, nên thợ dựng không phải tính toạ độ:

| Mẫu | Cỡ | Dùng cho |
|---|---|---|
| `Portrait` | trung / can / dacTa | giới thiệu nhân vật, câu cảm xúc, lời quyết định (bán thân lớn kiểu Bạch Đằng, người phụ mờ phía sau) |
| `Crowd` | toan / trung | dân làng, triều đình, quân lính, lễ hội (3 tầng sâu, mọi người quay về người dẫn đầu) |
| `Cards` | trung | quan hệ, thứ bậc, ai kế ai, ai bị diệt (1–3 thẻ chân dung) |
| `Artifact` | dacTa | hiện vật, đồ vật then chốt, bằng chứng |
| `Establishing` | toan | mở một địa điểm mới, nhảy thời gian |
| `MapShot` | toan | vị trí, lãnh thổ, đường đi (bờ biển thật) |
| `tu-dung` | bất kỳ | **cảnh diễn**: chuyện xảy ra trên hình (đánh nhau, phục kích, biến hình, ma hiện…), mọi khoảnh khắc đắt giá; ghi `lyDo` + `dien` (≥ 3 nhịp), viết component theo skill `canh-dien` |

```jsonc
{
  "nhanVat": {        // id → trang phục (costumes.ts) + tên/vai (Portrait tự lấy làm bảng tên) + ≥ 2 dấu hiệu nhận diện
    "ngoQuyen": { "costume": "vnTuong", "ten": "Ngô Quyền", "vai": "Tiết độ sứ", "dauHieu": ["mũ đỏ", "râu quai nón", "giáp vảy vàng"] }
  },
  "diaDiem": {        // id → place trong mau.json + giờ (ngay|chieu|dem)
    "kinh-do": { "place": "cung-dien", "time": "ngay" }
  },
  "khung": [          // MỖI CÂU ÍT NHẤT MỘT KHUNG; các khung của một cảnh nối liền từ 0 tới hết cảnh
    {
      "id": "k012", "canh": "ke-hoach", "cue": 1,
      "tu": 8.8, "den": 13.2,          // GIÂY TỪ ĐẦU CẢNH (như from/to của câu trong kichban.json)
      "mau": "Portrait", "co": "can", "diaDiem": "kinh-do", "may": "day-vao",   // may: dung|day-vao|keo-ra|lia-trai|lia-phai|rung
      "nhanVat": [{ "id": "ngoQuyen", "viec": "đổi nét mặt quyết đoán" }],
      "props": { "who": "ngoQuyen", "nameAt": 1.0, "side": "left", "faces": [{ "at": 1.7, "face": "Driven" }] },  // mốc trong props: giây từ đầu KHUNG
      "sfx": ["trong-tran@1.2"],       // "id@giây từ đầu khung" hoặc "id@giây:âmLượng"
      "thoai": [{ "tu": 0.5, "den": 3.5, "text": "<chép đúng một câu trong bubbles của cảnh>", "ai": "Ngô Quyền", "kieu": "shout", "ben": "trai" }],  // bong bóng thoại, mọi mẫu
      "lyDo": "lệnh phản công: cận mặt tướng, đẩy máy cho thấy quyết tâm"
    }
  ],
  "kitThieu": [{ "id": "voi-chien", "loai": "khac", "moTa": "voi chiến có khớp (B-006)", "vd": { "mau": "tu-dung" } }]  // dây chuyền tự động: { id, loai, moTa } (skill day-chuyen M3)
}
```
Mốc chữ khớp lời: lấy giờ từng từ trong `kichban.json` (`cue.from + voice.words[i].start`), trừ `tu` của khung → `nameAt`, `appearAt`, `markers[].at`.

Nguyên tắc (không phải luật giây; đây là các điểm `npm run kiem-phan-canh -- <slug>` báo):
- **Cỡ cảnh xen kẽ**, ≥ 25% khung cận/đặc tả. Khoảnh khắc đắt giá phải có khung `can`/`dacTa`/`Artifact`/`tu-dung` (nếu không: lỗi); dây chuyền tự động (`--tu-dong`) đòi hẳn cảnh diễn `tu-dung` (skill `canh-dien`).
- **Không xếp hàng.** Từ 3 nhân vật trở lên trong một khung → `Crowd` hoặc `Cards`.
- **Khung dài trên 12 giây mà máy đứng = ảnh tĩnh** (lỗi). Khung dài trên 15 giây phải có `lyDo`.
- Thông tin (tên, năm, số liệu) để mẫu khung hiện chữ lớn (`name`, `title`, `notes`, `year`). Không vẽ thẻ chữ nhỏ giữa cảnh.
- **Chữ trên hình chỉ nói điều lời nói** (T-002). Số, năm, thế kỷ không có trong lời → cổng báo LỖI; câu giải thích tự suy → CẢNH BÁO. Muốn thêm dữ kiện thì vai biên kịch đưa vào lời (có nguồn, qua `kiem-nguon`). Mốc truyền thuyết (2879 TCN, 18 đời vua) luôn kèm "theo truyền thuyết".
- Vị trí lịch sử chưa chắc chắn → `MapShot` có `note` ("Vị trí phỏng đoán theo sử cũ"); không tự bịa toạ độ cho nơi còn tranh cãi.
- **Bối cảnh theo nhân vật & nhà nước (KN-028, BẮT BUỘC):** Không phải cùng một nhân vật/hành động liền mạch thì không dùng lại bối cảnh cũ. Nhân vật mới ở phe/nơi khác phải có bối cảnh mới. Nhiều nhà nước, triều đại khác nhau **bắt buộc phải có phông cung điện / đại điện riêng biệt**, tuyệt đối cấm dùng chung 1 background cung điện.
- **Cảnh chiến tranh / chiến trường (KN-028, BẮT BUỘC):** Xây dựng bối cảnh chiến trường thực thụ (khói lửa, doanh trại, ải hiểm), lính đông đảo phân tầng (`Crowd`, `Puppet`), tướng chỉ huy nổi bật (giáp trụ, cờ soái lệnh, ngựa/voi chiến), vũ khí đầy đủ và đa dạng (gươm, đao, giáo, cung nỏ, khiên).
- **Đặc điểm khuôn mặt nhận dạng (KN-031, BẮT BUỘC):** Mỗi nhân vật phải có các nét đặc thù khuôn mặt (`features` trong `costumes.ts`: ria mép bàn chải, vết sẹo mắt, kính tròn, râu dài, tẩu thuốc...) để người xem nhận ra ngay, không để các nhân vật dùng chung khuôn mặt mờ nhạt.
- Thiếu thứ gì trong kit (đặc điểm mặt mới, bối cảnh cung điện nhà nước mới, bối cảnh chiến trường, vũ khí mới) thì ghi `kitThieu`, kỹ sư kit vẽ thêm, không bắt thợ dựng dùng tạm đồ không hợp.

## Vai 3 · Kỹ sư kit
Skill: `bo-sung-kit` mục 4 (chuẩn bắt buộc), `mo-rong`. Làm theo `kitThieu` của đạo diễn và `kit-backlog.md`. Vào **kit chung**, có tham số, xác định theo frame, có trang catalog. Không vẽ riêng trong thư mục video.
- Đặc biệt chú ý KN-028 & KN-031: Vẽ các bối cảnh cung điện riêng biệt khi có nhiều nhà nước/triều đại; vẽ bối cảnh chiến trường và bổ sung đa dạng các loại vũ khí SVG mới (đao, thương, kích, cung nỏ, khiên...); vẽ thêm các đặc điểm khuôn mặt nhận diện mới vào `src/kit/characters/features.tsx`.

## Vai 4 · Giọng
Skill: `giong-doc`. Chạy `gen-voice`, rồi `check_voice`. Sửa câu đọc sai bằng `say`. Không sửa lời.

## Vai 5 · Thợ dựng (một chương mỗi phiếu)
Skill: `lam-video` (bước 4–5), `nhan-vat` mục 8 (`Actor`), `hieu-ung`, `boi-canh`.
- Tuân thủ nghiêm ngặt KN-028: Không tái sử dụng bối cảnh khi chuyển nhân vật khác; không dùng chung 1 background cung điện cho các nhà nước khác nhau; cảnh chiến tranh phải dàn dựng chiến trường đa tầng lớp lính, tướng nổi bật và vũ khí đầy đủ.
- Cảnh dựng bằng `<PlanTrack plan={plan} canh="<id cảnh>" custom={{ k007: KhungTuDung }} />` (`src/kit/shots/PlanTrack.tsx`). Khung có mẫu: chỉ kiểm props. Khung `tu-dung`: viết component dùng `useShot()` (frame từ đầu khung) và `Actor`.
- Mỗi khung xuất **một ảnh tĩnh** ở giữa khung (`out/<slug>/nhap/<id>.png`), mở ra xem, ghi vào báo cáo thấy gì.
- Không làm được một khung như kế hoạch → dựng gần nhất có thể, ghi rõ trong báo cáo, **không im lặng đổi**.

## Vai 6 · Âm thanh
Skill: `am-thanh`. Đọc `sfx` của từng khung và giai đoạn nhạc của chương. Tiếng lớn đặt vào khoảng nghỉ giữa hai câu. Nhạc hùng tráng: âm lượng 0,12–0,15 (KN-022).

## Vai 7 · Render, soát & dọn dẹp
Skill: `dao-dien-hinh-anh` mục 8, `dang-youtube`, `don-dep`.
- `npm run render -- <slug>` là lệnh cuối cùng có sửa code. Sửa gì sau đó thì render lại.
- `npm run soat-hinh -- <slug>`, dán số đo. Báo cáo ghi ≥ 3 điểm yếu; chữ "đạt" do Claude hoặc người dùng quyết.
- **Dọn dẹp bắt buộc sau khi hoàn thành (KN-030):** Ngay sau khi render và báo cáo xong, chạy `npm run don-dep -- <slug> --xoa` để xoá sạch toàn bộ thư mục nháp `out/<slug>/nhap/` (ảnh thử, stem mix), trả lại máy gọn gàng cho người dùng. Không để lại file thừa.

## Làm một video mới theo đội
**Không ai duyệt giữa chừng (người dùng chỉ đưa đề bài):** skill `day-chuyen`. Cùng 7 vai này, thêm vai kiểm chứng và người soát cho từng bước; Antigravity `/teamwork` chạy một lèo, cổng tổng `npm run kiem-video` thay Claude duyệt.

**Có người duyệt:** Người dùng dán từng khối prompt trong **`handoff/MAU-PROMPT.md`** (6 bước, mỗi bước một phiên). Đạo diễn chia theo chương 2–3 phút lời; mỗi chương một phiên, chỉ thêm khung của cảnh thuộc chương đó (`phase` trong kichban.json). `index.tsx` dùng `planScenes(plan, kichban)` để mọi cảnh dựng từ `phan-canh.json`.

## Gợi ý chia phiếu cho video 12 phút (khi Claude viết phiếu)
`T-a` biên kịch → (người dùng duyệt) → `T-b` đạo diễn → `T-c…` kit thiếu (mỗi thành phần một phiếu) → `T-d` giọng → `T-e1…e6` thợ dựng (mỗi chương một phiếu) → `T-f` âm thanh → `T-g` render & soát → Claude duyệt.
