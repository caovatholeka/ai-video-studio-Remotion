---
name: dao-dien-hinh-anh
description: Tư duy đạo diễn hình ảnh cho video, gồm chia khung hình theo ý nghĩa câu chuyện, chọn cỡ cảnh và chuyển động máy quay, quyết định khi nào đổi phông nền, khi nào chuyển cảnh và chuyển kiểu gì, dựng khoảnh khắc đắt giá thành hành động, giữ hình tượng nhân vật nhận ra được. Không có luật cứng theo giây. Agent tự suy luận theo chủ đề và mô típ. Dùng khi viết phân cảnh trong KE-HOACH.md, trước khi dựng hình, và khi tự soát hình.
---

# Đạo diễn hình ảnh: nghĩ như người kể chuyện bằng hình

Lời thuyết minh nói **chuyện gì xảy ra**. Hình ảnh phải cho người xem **thấy và cảm** điều đó.
Không có công thức cố định "x giây đổi khung" hay "mỗi cảnh một phông". Mọi quyết định xuất phát từ **câu chuyện, cảm xúc và mô típ**. Ghi quyết định cùng **lý do** vào bảng phân cảnh để người khác hiểu và sửa được.

## 1. Đọc kịch bản theo nhịp, không theo câu
Trước khi vẽ, đọc toàn bộ lời thuyết minh rồi đánh dấu:
- **Nhịp cảm xúc:** chỗ nào bình yên, tò mò, căng dần, bùng nổ, lắng xuống.
- **Mở đầu & Kết thúc:** Cảnh mở đầu phải có người dẫn (host) chào hỏi và hiện tiêu đề giới thiệu chủ đề rõ ràng (dùng `IntroChao`). Cảnh kết thúc phải có lời cảm ơn và kêu gọi đăng ký kênh (dùng `LoiKet`).
- **Khoảnh khắc đắt giá:** 3–6 điểm người xem sẽ nhớ. Ví dụ: truyện cổ tích là phép màu, cú lật ngược; vụ án là lúc lộ manh mối, lúc lộ hung thủ; bài giải thích là lúc "à ra thế"; truyện ma là lúc thứ đáng sợ hiện ra; sử thi là đòn quyết định. Mục 4 có danh sách theo từng mô típ. **Các khoảnh khắc này phải được DỰNG THÀNH HÀNH ĐỘNG**: thấy nhân vật làm việc đó, có chuyển động, có âm thanh. Kể bằng lời kèm một hình tĩnh là không đủ.
- **Chỗ nối:** đoạn chuyển giữa các khoảnh khắc. Có thể nhẹ nhàng hơn, dùng hình gợi tả, bản đồ, chữ.
- **Đối chiếu động từ** (cho từng khoảnh khắc đắt giá): lấy động từ trong lời, viết ra **trạng thái TRƯỚC → SAU** mà mắt thấy được. Không viết được trạng thái sau thì chưa dựng. Ghi vào `kichban.json` trên câu tả nó: `"khoanhKhac": { "ten", "truoc", "sau" }`, để `npm run soat-hinh` kiểm tra (mục 8).

  Mọi động từ đều rơi vào vài **kiểu thay đổi**. Mỗi kiểu có một cách dựng chung:
  | Kiểu thay đổi | Phải thấy trên hình | Ví dụ ở các mô típ |
  |---|---|---|
  | **Tác động** (đánh, chém, đẩy, đâm, va) | lấy đà → ra đòn (vung thành cung) → **bên bị tác động phản ứng** (ngã, văng, vỡ, lõm) đúng lúc chạm, kèm rung và tiếng | sử thi: chém, quật; kiếm hiệp: chưởng; thiếu nhi: quả bóng đập vỡ kính; giải thích: thiên thạch va Trái Đất |
  | **Biến đổi** (lớn lên, biến hình, hoá đá, hỏng, chín, đổi màu) | trạng thái A rõ → khoảnh khắc chuyển (loé sáng, xoay, co rồi bung) → trạng thái B rõ, **khác hẳn hình dáng** | cổ tích: hoá thân; viễn tưởng: robot lắp ráp; giải thích: nước đóng băng; tiểu sử: cậu bé thành ông vua |
  | **Di chuyển** (đi, chạy, bay, rơi, trốn, đuổi) | chủ thể **luôn trong khung** suốt câu: máy quay bám theo hoặc nền trôi; có điểm đi và điểm đến | mọi mô típ |
  | **Xuất hiện / biến mất / để lại** | trước thì không có (hoặc có), sau thì có (hoặc mất), và **vật để lại vẫn nằm đó** | kinh dị: bóng ma hiện ra; trinh thám: món đồ biến mất; cổ tích: để lại áo giáp |
  | **Phát hiện / nhận ra** | cận mặt đổi nét (ngạc nhiên, sợ) + đặc tả thứ được phát hiện, cắt qua lại | trinh thám: dấu vân tay; kinh dị: cánh cửa hé mở; giải thích: kết quả thí nghiệm |
  | **Tăng / giảm, đông / thưa** | số lượng hoặc kích thước **đổi trên hình** (thêm người, cột cao dần, số đếm chạy) | sử thi: quân kéo đến; top list: con số kỷ lục; giải thích: dân số tăng |
  | **Quá trình** (làm ra, chế tạo, nuôi lớn, lan truyền) | dựng xen 3–5 khung ngắn hoặc sơ đồ có mũi tên chạy theo từng bước | rèn vũ khí, trồng cây, virus lây, tim bơm máu |

## 2. Tự hỏi ở mỗi đoạn
| Câu hỏi | Gợi ý trả lời |
|---|---|
| Người xem cần **thấy** gì để hiểu câu này? | Thứ đó phải nằm ở tâm khung, đủ lớn. Câu nói về đôi mắt, vết chân, lá thư → cận cảnh hoặc đặc tả. |
| Đây là thông tin hay cảm xúc? | Thông tin (ai, ở đâu, khi nào) → toàn cảnh, bản đồ, nhãn. Cảm xúc (sợ, giận, quyết tâm) → cận mặt nhân vật, đổi nét mặt. |
| **Không gian có đổi không?** | Đổi địa điểm, nhảy thời gian, đổi phe (ta/địch), đổi tâm trạng lớn → **phông mới hoặc biến thể** (giờ trong ngày, thời tiết, góc nhìn khác của cùng nơi). Vẫn ở chỗ cũ, vẫn liền mạch → giữ phông, đổi cỡ cảnh hoặc góc máy. |
| **Nhân vật mới hay nhà nước mới?** | Chuyển sang nhân vật mới ở phe/địa bàn khác → **bắt buộc vẽ phông mới**. Nhiều nhà nước khác nhau → **mỗi nước một phông cung điện riêng**, cấm dùng chung (mục 2b). |
| Khung hiện tại đã đứng quá lâu chưa? | Câu chuyện tiến mà hình đứng yên → người xem chán. Nhưng khoảnh khắc lặng, suy tư, đáng sợ thì **giữ khung lâu là có chủ đích**. |
| Nhân vật này nhận ra được không? | Mỗi nhân vật chính có **dấu hiệu nhận diện** riêng, khác các video khác (xem mục 5). |
| Hành động có nằm **trong khung suốt câu** lời đang tả nó không? | Chủ thể đi nhanh (phi ngựa, bay, chạy, xe, tàu, thuyền) → máy quay **bám theo** (`cx`, `cy` theo vị trí nhân vật) hoặc nền trôi ngược. Nhân vật ra khỏi khung khi lời còn đang kể về nó = khung trống, người xem hụt. |
| Có cách nào **cho thấy** thay vì **nói**? | Tra bảng "kiểu thay đổi" ở mục 1. "Kéo đến đông" → đoàn người tràn qua khung. "Lớn nhanh" → lớn dần trên hình. "Không ai tin anh ta" → cận các khuôn mặt quay đi. "Nhiệt độ tăng 2 độ" → nhiệt kế dâng lên, băng tan. |

## 2b. Quy tắc cốt lõi về Bối cảnh & Chiến trường (KN-028, BẮT BUỘC)
Người làm đạo diễn và thợ dựng hình phải tuân thủ nghiêm ngặt 2 nguyên tắc sau:

1. **Đổi bối cảnh theo nhân vật & nhà nước (Chấm dứt dùng chung 1 background):**
   - **Nếu không phải đang nói về cùng 1 nhân vật (hoặc cùng một chuỗi hành động liền mạch của nhân vật đó) thì KHÔNG DÙNG LẠI BỐI CẢNH CŨ.** Mỗi khi một nhân vật mới xuất hiện (ở địa bàn, phe phái, tổ chức khác), đạo diễn và thợ dựng **phải vẽ thêm bối cảnh mới** đại diện cho không gian của nhân vật đó.
   - **Xoá bỏ hoàn toàn hiện tượng nhiều nhà nước dùng chung 1 background cung điện:** Khi kịch bản đề cập đến nhiều nhà nước, triều đại hoặc chính thể khác nhau (ví dụ: Âu Lạc thời An Dương Vương, Nam Việt thời Triệu Đà, triều đình Tây Hán, dinh thự Thứ sử/Thái thú...), **MỖI NHÀ NƯỚC BẮT BUỘC PHẢI CÓ BỐI CẢNH CUNG ĐIỆN / TRỤ SỞ RIÊNG BIỆT**.
     - Cung điện Nam Việt (Phiên Ngung) phải khác cung điện Hán triều (Trường An) và khác nhà sàn thủ lĩnh Âu Lạc/Văn Lang.
     - Khác biệt rõ rệt về phong cách kiến trúc, hệ cột trụ, rèm trướng, ngai vàng, biểu tượng vương quyền, hoạ tiết hoa văn và bảng màu.
     - Nếu kit hiện tại chưa có bối cảnh riêng cho nhà nước đó: Kỹ sư kit và thợ dựng **phải vẽ thêm phông mới hoặc biến thể kiến trúc mới vào kit**, tuyệt đối không được gán ép một `place: "cung-dien"` chung chung cho tất cả.

2. **Dựng cảnh chiến tranh / chiến trường đúng tầm vóc:**
   - Khi có cảnh chiến tranh, xung đột vũ trang, viễn chinh hay khởi nghĩa: **bắt buộc phải xây dựng các bối cảnh chiến trường thực thụ** (`chien-truong`, `doanh-trai`, `cong-thanh`, `hai-chien`, khói lửa, hào lũy, ải hiểm, cờ trận phấp phới...). Tuyệt đối không để cảnh chiến tranh diễn ra sơ sài trên phông rỗng hay chỉ có vài người đứng nhìn.
   - **Lực lượng quân lính đông đảo, có chiều sâu:** Bố trí nhiều nhân vật lính qua `Crowd`, `Puppet` phân tầng (tiền cảnh, trung cảnh, hậu cảnh) với các binh chủng rõ ràng (bộ binh, kỵ binh, cung thủ).
   - **Tướng lĩnh chỉ huy phải thực sự nổi bật:** Tướng cầm quân phải khác biệt hoàn toàn với lính thường (giáp trụ uy nghi, mũ trụ đặc trưng, cờ soái lệnh sau lưng, kiếm tuốt trần hoặc cưỡi ngựa/voi chiến, đứng ở vị trí chỉ huy tiền quân hoặc trung tâm).
   - **Vũ khí đầy đủ và đa dạng:** Phải trang bị đầy đủ các loại vũ khí tương ứng thời kỳ lịch sử (gươm, đao, giáo, mác, kích, cung nỏ, khiên mây/khiên đồng...). **Nếu kit chưa đủ đa dạng vũ khí thì kỹ sư kit / thợ dựng BẮT BUỘC PHẢI VẼ THÊM SVG VŨ KHÍ MỚI**, không được để quân lính tay không hoặc lặp lại một loại vũ khí đơn điệu.

## 3. Từ vựng hình ảnh (chọn theo ý nghĩa)
**Cỡ cảnh** (đo bằng **chủ thể chiếm bao nhiêu chiều cao khung**, không đo bằng số zoom):
| Cỡ | Chủ thể trên màn hình | Dùng cho |
|---|---|---|
| Toàn cảnh | người cao < 1/3 khung, thấy rõ nơi chốn | nơi chốn, quy mô |
| Trung cảnh | cả người hoặc từ gối lên, khoảng 2/3 khung | hành động |
| Cận | đầu và vai chiếm khoảng nửa khung, **nét mặt đọc được** | cảm xúc, câu nói quan trọng |
| Đặc tả | một chi tiết lấp gần kín khung | vết chân, roi gãy, lá thư |

Cách tính: `zoom ≈ chiều cao muốn có trên màn hình ÷ chiều cao chủ thể ở khung gốc`. Ví dụ Puppet scale 0,42 cao khoảng 400px, đầu và vai khoảng 150px; muốn đầu và vai cao 540px (nửa khung) thì **zoom ≈ 3,5**. **Zoom 1,1–1,3 chỉ là đẩy nhẹ, KHÔNG phải cận cảnh** (KN-013). Cận mặt nhân vật có thể dùng `Bust` (nét mặt to, rõ) thay vì zoom Puppet.
- **Góc thấp:** nhân vật vĩ đại, đáng sợ. **Góc cao:** nhân vật nhỏ bé, cô độc.

**Công cụ trong kit** (xem chạy: composition `Demo-Directing`):
| Cần | Dùng |
|---|---|
| Khung theo cỡ cảnh cho một Puppet | `shotCam(x, ground, scale, "toan" | "trung" | "can" | "dacTa")` → đẩy máy: `camMix(shotCam(…,"toan"), shotCam(…,"can"), ip(f,[a,b],[0,1],easeInOut))` |
| Chủ thể di chuyển nhanh | `camFollow(f, (k) => [x(k), y(k)], { lockY, lead, smooth, bounds })` |
| Chuyển êm giữa hai máy quay | `camMix(camA, camB, t)` |
| Khung cận mặt / đặc tả riêng | `<CloseUp f from to enter="iris" focus={toScreen(cam, x, y)} mood lines>` + `<CloseUpFace costume face talking />` hoặc `<CloseUpObject>` (`kit/scenes/CloseUp`) |
| **Nhân vật làm việc theo lời** (đi vào, dừng, chỉ, đánh, bị văng, đi ra) | **`<Actor script={[…]}>`** — cách mặc định (skill `nhan-vat` mục 8) |
| Tác động (đánh, ném…) + phản ứng | `actionBeat`, `reaction`, `ImpactFlash`, `shake` (skill `nhan-vat` mục 7); trong Actor dùng `do: "strike"` / `do: "react"` |
| Biến đổi | `<Transform style="flash|spin|grow|smoke">` (skill `hieu-ung`) |

**Máy quay** (`camKeys` trong `kit/core/anim`):
- **đẩy vào:** dồn nén, nhấn mạnh;
- **lùi ra:** hé lộ quy mô, kết đoạn;
- **lia ngang:** đi theo hành trình, khám phá;
- **rung:** va chạm, nổ;
- **đứng yên:** trang nghiêm, rình rập.

**Chuyển cảnh** (giữa các cảnh trong `kichban.json`, hoặc trong một cảnh):
- **cắt thẳng:** liền mạch, nhịp nhanh;
- **mờ dần (fade):** thời gian trôi, kết một chương;
- **trượt hoặc lau (slide/wipe):** đổi địa điểm, đổi phe;
- **mờ qua màu trắng:** phép màu, hồi tưởng;
- **cắt khớp hình:** cùng hình dạng ở hai cảnh, ví dụ vết chân khổng lồ → bàn chân em bé;
- **dựng xen (montage):** nhiều khung ngắn liên tiếp cho một quá trình (rèn ngựa sắt, cả làng góp gạo).

**Chữ trên hình:** nhãn năm, tên nhân vật (`LowerThird`), khung dẫn truyện (`CaptionBox`), chỉ dùng khi giúp hiểu nhanh hơn, không lặp lại phụ đề.

## 4. Thiên hướng theo mô típ (gợi ý, không bắt buộc)
| Mô típ | Nhịp và máy quay | Khoảnh khắc đắt giá hay gặp | Địa điểm thường cần phông riêng |
|---|---|---|---|
| **su-thi** | xen toàn cảnh (bản đồ, đội quân) với cận anh hùng; cao trào nhiều khung ngắn, rung, lửa; kết khung rộng trang nghiêm | quân kéo đến, mưu kế lộ ra, đòn quyết định, kẻ thù tháo chạy | kinh thành, doanh trại, chiến trường, sông/biển, bản đồ |
| **tieu-su** | nhịp đều theo năm tháng; chuyển mờ khi nhảy thời gian; nhãn năm | tuổi thơ báo hiệu, bước ngoặt, thành tựu, lúc ra đi | quê nhà, trường/nơi học, nơi làm việc lớn, nơi yên nghỉ |
| **co-tich** | nhịp mềm, chuyển mờ, màu sáng; phép màu có ánh sáng; chính/phản diện màu tương phản | phép màu, thử thách, cú lật ngược, phần thưởng/trừng phạt | làng, nhà, rừng, cung điện, nơi thần tiên |
| **kinh-di** | giữ khung lâu, đẩy vào rất chậm, bóng tối; cú giật = cắt thẳng + rung + glitch | dấu hiệu lạ đầu tiên, thứ đáng sợ hiện ra, sự thật lộ ra | nhà hoang, hành lang, phòng tối, nghĩa địa, rừng đêm |
| **giai-thich** | mỗi ý một bố cục rõ (số to, icon, sơ đồ); chuyển trượt | câu hỏi, cơ chế hoạt động, "à ra thế", ví dụ đời thường | sơ đồ, phòng thí nghiệm, cảnh đời thường minh hoạ |
| **top-list** | nhịp đều, mỗi mục một khung giới thiệu số thứ tự | từng mục, mục số 1 bất ngờ | mỗi mục một bối cảnh riêng |
| **kiem-hiep** | khung tĩnh trước khi đánh rồi bùng nổ bằng vệt tốc độ; toàn cảnh núi sương giữa các trận | xuất chiêu, đối đầu, tuyệt chiêu cuối | núi sương, quán trọ, võ đường, vách đá |
| **vien-tuong** | máy quay trôi chậm qua không gian; ánh sáng neon; tiếng ù nền | khám phá, trục trặc, bước nhảy công nghệ | phòng điều khiển, hành tinh, vũ trụ, thành phố tương lai |
| **trinh-tham** | cận và đặc tả nhiều; dựng xen manh mối; dựng lại hiện trường bằng màu khác | hiện trường, manh mối then chốt, lộ hung thủ | hiện trường, văn phòng điều tra, phòng thẩm vấn, đường phố đêm |
| **thieu-nhi** | màu tươi, nhịp vui, phóng to bất ngờ, chữ tượng thanh | gặp bạn mới, rắc rối, giải quyết, bài học | nhà, vườn, trường, rừng thú |

Cột "địa điểm" là gợi ý để lên danh sách phông **trước khi dựng**: mỗi địa điểm khác nhau trong lời kể thì cần phông khác (hoặc biến thể rõ). Kit chưa có phông nào thì ghi backlog (skill `bo-sung-kit`), đừng tô màu lại phông cũ cho "giống".

## 5. Hình tượng nhân vật & Đặc điểm nhận dạng khuôn mặt (KN-031)
- **Nghiên cứu đặc điểm nhận dạng khuôn mặt (Face Recognition):** Khi kể về nhân vật lịch sử, danh nhân hay nhân vật nổi tiếng, biên kịch và đạo diễn **bắt buộc phải tìm hiểu các đặc điểm nhân dạng độc bản** của nhân vật đó để khán giả nhìn là nhận ra ngay:
  - Ví dụ: Hitler có ria mép bàn chải đen dưới mũi (`hitlerMustache`) + lọn tóc chéo trán (`hitlerHairLock`); Stalin có ria mép rậm chữ bát (`stalinMustache`); Churchill có điếu xì gà ngậm lệch miệng (`cigar`); Bác Hồ / Khổng Tử có chòm râu dài bạc (`longBeard`); Tướng trận / cướp biển có vết sẹo mắt (`eyeScarLeft`/`eyeScarRight`) hoặc bịt mắt (`eyepatch`); Học giả / Gandhi có kính tròn trí thức (`roundGlasses`); Sĩ quan Phổ có kính một mắt (`monocle`); Tướng lĩnh phương Đông có ria mép dài buông thõng (`fuManchu`).
  - Ghi các đặc điểm này vào mảng `features` trong `costumes.ts` (thuộc `CostumeDef`) hoặc truyền vào `Portrait`/`Puppet`.
  - Nếu nhân vật có đặc điểm nhận dạng đặc thù chưa có trong `src/kit/characters/features.tsx`: Kỹ sư kit và thợ vẽ **bắt buộc phải vẽ thêm feature SVG mới vào kit**, tuyệt đối không để nhân vật có khuôn mặt giống nhau mờ nhạt.
- Liệt kê nhân vật chính cùng **3 dấu hiệu nhận diện** (tuổi, trang phục, đạo cụ, đặc điểm mặt). **Không dùng lại nguyên trang phục của nhân vật video khác**: tạo `CostumeDef` riêng trong video.
- Trang phục phải hợp tuổi và tình huống (em bé không đội nón lá, người trong nhà không cầm vũ khí nếu không có lý do).
- Tuổi và dáng phải đúng câu chuyện: trẻ em dùng `age` của `Puppet` (baby / child / số 0..1 để lớn dần); người cưỡi con vật dùng `Horse` + `rider` (con vật khác: xem backlog).
- Kit thiếu thứ câu chuyện cần → **làm thêm** (xem skill `bo-sung-kit`), đừng thay bằng hình gần giống làm sai câu chuyện.

## 5b. Mẫu khung dựng sẵn (thêm 03/11/2026, B-019)
`src/kit/shots/`: `Portrait` (bán thân lớn), `Crowd` (đám đông 3 tầng), `Cards` (thẻ chân dung), `Artifact` (đặc tả hiện vật), `Establishing` (toàn cảnh địa điểm), `MapShot` (bản đồ). Ảnh: `Catalog-Shots` frame 150·i + 100. Danh sách khung viết vào `phan-canh.json` (định dạng: skill `doi-ngu` mục Vai 2), `PlanTrack` dựng thẳng từ file đó, `npm run kiem-phan-canh` là cổng kiểm.

## 6. Ghi vào KE-HOACH.md: bảng phân cảnh theo KHUNG
| Cảnh | Khung | Lời (câu nào) | Thấy gì | Cỡ / máy quay | Phông (mới / giữ / biến thể) | Chuyển sang khung sau | Vì sao |
|---|---|---|---|---|---|---|---|
Mỗi khoảnh khắc đắt giá ghi thêm "**dựng hành động:** kiểu thay đổi (mục 1), trước → sau" và cho biết cần thành phần kit nào. Trước khi dựng, liệt kê **danh sách địa điểm** của cả video và phông dùng cho từng nơi.

## 7. Hiện thực trong code
- **Nhiều khung trong một cảnh:** chia theo câu thuyết minh, ví dụ:
  ```tsx
  const f = useCurrentFrame();
  const shot = f < cueAt("x", 1) ? 0 : f < cueAt("x", 3) ? 1 : 2; // khung đổi theo LỜI, không theo số cứng
  const cam = [camA, camB, camC][shot];                         // mỗi khung có camKeys riêng
  ```
  Chuyển giữa các khung trong cảnh: cắt thẳng (đổi `shot`), mờ (`opacity` bằng `ip` quanh mốc), hoặc lia và zoom liền (một `camKeys` dài).
- **Dựng xen:** nhiều `<Sequence>` ngắn trong cùng cảnh, mỗi Sequence một bố cục.
- **Chuyển cảnh giữa các cảnh:** `kichban.json → "transition"` (mặc định). Cảnh nào cần kiểu riêng thì ghi `"notes"` và xử lý ở đầu hoặc cuối cảnh.
- Mọi mốc hình gắn với lời: `cueAt(sceneId, i, offset)`.

## 8. Tự soát hình (bắt buộc trước khi báo xong)
```bash
npm run soat-hinh -- <slug>
# → out/<slug>/nhap/soat-16.png          16 khung rải đều (tổng thể)
# → out/<slug>/nhap/soat-khoanh-khac.png mỗi khoảnh khắc đắt giá ("khoanhKhac" trong kichban.json) một hàng: đầu / giữa / cuối câu
```
Mở ảnh và tự trả lời **thật lòng**:
1. Chỉ nhìn 16 ô (không đọc phụ đề), có đoán được câu chuyện không?
2. Mỗi khoảnh khắc đắt giá có ô nào **thấy rõ hành động** không?
3. Có chuỗi ô trông gần như giống hệt nhau trong khi câu chuyện đã tiến xa? Nếu có, đổi khung hay đổi phông.
4. Nhân vật chính có nhận ra ngay và đúng hình tượng không?
5. Có ô nào trống, chữ đè nhau, nhân vật bị cắt mất phần quan trọng?
6. **Cỡ cảnh có thay đổi thật không?** Nếu cả 16 ô nhân vật đều cao khoảng 1/3 khung thì video chỉ có toàn cảnh. Phải có vài ô cận (mặt đọc được) và ô đặc tả ở khoảnh khắc đắt giá.
7. Ở ảnh khoảnh khắc: mỗi hàng có thấy trạng thái SAU đúng như đã ghi không? Có ô nào trống hoặc chủ thể đã ra khỏi khung khi lời còn kể?
8. **Bối cảnh có bị dùng chung trái quy tắc không? (KN-028):** Kiểm tra xem có hiện tượng nhiều nhà nước/triều đại/phe phái khác nhau mà lại dùng chung một background cung điện không? Nhân vật mới xuất hiện ở nơi khác đã có bối cảnh mới chưa?
9. **Cảnh chiến tranh có đúng tầm vóc không? (KN-028):** Đã có bối cảnh chiến trường thực thụ (khói lửa, doanh trại, ải hiểm...) chưa? Quân lính có đủ đông và đa tầng không? Tướng lĩnh có nổi bật với giáp trụ và cờ lệnh không? Vũ khí có đầy đủ đa dạng (gươm, đao, giáo, cung nỏ, khiên...) hay bị thiếu thốn/lặp lại đơn điệu?

`soat-hinh` còn **tự đo** hai thứ, mọi cảnh báo ⚠ phải sửa hoặc ghi lý do trong báo cáo:
- **Chuyển động** theo từng giây: báo các đoạn hình gần như đứng yên ≥ 6 giây (slideshow) kèm tên cảnh. Mốc tham khảo: Bạch Đằng trung vị 3,8, 2% số giây đứng yên, 0 đoạn. Trung vị < 1,5 nghĩa là cả video ít chuyển động.
- **Kế hoạch ↔ code:** thành phần kit nêu trong `KE-HOACH.md` mà code không dùng. Ghi trong kế hoạch là phải dựng; không dựng được thì sửa kế hoạch và nói vì sao (KN-018).

**Nhân vật phải "sống" (KN-019):** nhân vật đứng một tư thế suốt câu là hình chết. Trong mỗi câu có nhân vật, cho nhân vật **làm ít nhất một việc** khớp lời — cách dễ nhất là `<Actor script>` (skill `nhan-vat` mục 8): đi vào/ra (`walkTravel`), quay đầu, chỉ tay, đổi tư thế (`posePlay`), nói (`talking` theo `talkWindows`), phản ứng (`reaction`). Video tư liệu (thư, bản đồ, hồ sơ) vẫn cần người: cận tay cầm thư, thám tử cúi xem, đám đông xôn xao.

**Tự soát phải thật lòng.** Báo cáo ghi **ít nhất 3 điểm yếu còn lại**, kể cả khi đã sửa nhiều. Không viết "khắc phục triệt để", "đạt chuẩn": chữ "đạt" do người duyệt (Claude hoặc người dùng) quyết.

Câu nào trả lời "không đạt" thì sửa trước khi báo cáo. Ghi bài học vào `KINH-NGHIEM.md` (skill `bo-sung-kit`).
