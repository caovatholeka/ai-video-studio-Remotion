# Báo cáo Điều tra: Mẫu khung hình, Đạo cụ và Cổng kiểm tra Phân cảnh (Survey 2)

**Người thực hiện**: `teamwork_explorer_survey_2` (Shot Templates and Props Specialist)  
**Nhiệm vụ**: Khảo sát chi tiết bộ mẫu khung `src/kit/shots/mau.json`, `PlanTrack.tsx`, catalog, cú pháp `phan-canh.json`, kích cỡ cảnh/máy quay, đạo cụ/bối cảnh thời Hùng Vương/Văn Lang, ràng buộc cấm `tu-dung`, và cổng kiểm tra `npm run kiem-phan-canh -- thu-khung-d --code`.

---

## 1. Observation (Quan sát thực tế)

### 1.1. Bộ mẫu khung chuẩn trong `src/kit/shots/mau.json` và `src/kit/shots/PlanTrack.tsx`
- Trong `src/kit/shots/mau.json` (dòng 3–48), có đúng **6 mẫu khung chuẩn** được định nghĩa trong `shots` và 12 địa điểm trong `places`:
  ```json
  "places": ["nha-san", "ruong-lua", "ben-song", "bo-bien", "xuong-duc", "hang", "trong-hang", "nui-nghia-linh", "cung-dien", "giay-cuon", "giay", "toi"]
  ```
  Sáu mẫu khung gồm:
  1. `Portrait` (trang 0 catalog, dòng 5–11):
     - `co`: `["trung", "can", "dacTa"]`
     - `can`: `["who"]`
     - `props`: `who, name?, role?, nameAt?, year?, yearSub?, place?, time?, side?: left|right, co?, face?, faces?: [{at, face}], raiseAt?, hold?, others?: [{who, face?}] (≤3 người phía sau), move?`
  2. `Crowd` (trang 1 catalog, dòng 12–18):
     - `co`: `["toan", "trung"]`
     - `can`: `["people"]`
     - `props`: `people: [trang phục…], place?, time?, leader?: {who, name?, role?, face?, raiseAt?, hold?}, action?: dung|reo|cui|gioTay, actionAt?, density?: thua|vua|dong, title?, move?`
  3. `Artifact` (trang 2 catalog, dòng 19–26):
     - `co`: `["dacTa"]`
     - `can`: `["object", "title"]`
     - 12 hiện vật có sẵn: `["trong-dong", "trong-dong-nghieng", "riu-xoe", "riu-got-vuong", "gom-hoa-van", "gom-van-thung", "riu-da-mai", "riu-da-ghe", "con-so", "boc-trung", "banh-chung", "thuyen-dong-son"]`
     - `props`: `object, title, sub?, notes?: [{at, text}], bg?: toi|giay|giay-cuon, side?, spin?, appear?, move?`
  4. `Establishing` (trang 3 catalog, dòng 27–33):
     - `co`: `["toan"]`
     - `can`: `["place"]`
     - `props`: `place, time?, name?, sub?, nameAt?, year?, walkers?: [{who, from?: trai|phai, at?, run?}], particles?: dust|ember|firefly|leaf|petal|sparkle, weather?: mua|suong, move?`
  5. `MapShot` (trang 4 catalog, dòng 34–40):
     - `co`: `["toan"]`
     - `can`: `["bbox"]`
     - `props`: `bbox: [[kinhTây, vĩNam], [kinhĐông, vĩBắc]], title?, note?, labels?: [{lonlat, text, size?, at?}], markers?: [{at, lonlat, label?, color?, flag?, side?: tren|duoi|trai|phai}], routes?: [{pts, from, to, color?}], focus?: lonlat, move?`
  6. `Cards` (trang 5 catalog, dòng 41–47):
     - `co`: `["trung"]`
     - `can`: `["people"]`
     - `props`: `people: [{slot: 0|1|2, who, name, role?, appearAt?, face?, faces?, fallAt?, raiseAt?, hold?}], stamps?: [{at, text, sub?, x, y}], throws?, corner?, bg?`

- Trong `src/kit/shots/PlanTrack.tsx` (dòng 18 và 47–68):
  - `SHOTS: Record<string, React.FC<any>> = { Portrait, Crowd, Artifact, Establishing, MapShot, Cards };`
  - Hàm `resolveProps(plan, k)` tự động:
    - Ánh xạ ID từ `plan.nhanVat[who]` sang costume và điền sẵn `name`, `role` cho `Portrait` và `Crowd.leader`.
    - Chuyển `k.diaDiem` thành `props.place` và `props.time`.
    - Gán `props.move = k.may`.
    - Chuyển danh sách `people`, `others`, `walkers` từ ID sang costume tương ứng.
  - Dòng 102–103:
    ```tsx
    const C = k.mau === "tu-dung" ? custom[k.id] : SHOTS[k.mau];
    if (!C) throw new Error(`Khung ${k.id}: chưa có mẫu "${k.mau}"${k.mau === "tu-dung" ? " (thêm vào custom)" : ""}`);
    ```

### 1.2. Hiện trạng triển khai tại `src/videos/thu-khung-d/`
- `src/videos/thu-khung-d/scenes/ToChucXaHoi.tsx` (dòng 8–9):
  ```tsx
  export const BoMayNhaNuoc: React.FC = () => <PlanTrack plan={plan} canh="bo-may-nha-nuoc" />;
  export const MuoiLamBoVaLangCha: React.FC = () => <PlanTrack plan={plan} canh="muoi-lam-bo-va-lang-cha" />;
  ```
  Không truyền thuộc tính `custom={{ ... }}` vào `PlanTrack`.
- `src/videos/thu-khung-d/phan-canh.json`:
  ```json
  {
    "nhanVat": {},
    "diaDiem": {},
    "khung": [],
    "kitThieu": []
  }
  ```
- `src/videos/thu-khung-d/kichban.json`:
  - Cảnh 1: `"id": "bo-may-nha-nuoc"`, `durationInFrames: 1260` (= 42.0 giây tại 30 fps).
    - Cue 1 (1.00s – 6.53s): "Nhà nước Văn Lang tuy còn ở mức độ sơ khai nhưng đã định hình một bộ máy chính quyền có thứ bậc chặt chẽ."
    - Cue 2 (8.80s – 17.82s): "Đứng đầu nhà nước là vua Hùng, nắm giữ quyền lực tối cao về quân sự và tế lễ; giúp việc cho vua là các quan Lạc hầu phụ trách việc văn và Lạc tướng phụ trách việc võ."
    - Cue 3 (20.80s – 27.19s): "Con trai vua được gọi là Quan lang, con gái vua là Mỵ nương; ngôi vua được truyền theo lối cha truyền con nối, gọi là thế tập."
  - Cảnh 2: `"id": "muoi-lam-bo-va-lang-cha"`, `durationInFrames: 1320` (= 44.0 giây tại 30 fps).
    - Cue 1 (1.00s – 8.22s): "Về mặt hành chính, vua Hùng chia cả nước làm 15 bộ, gồm những vùng đất quen thuộc như Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan hay Cửu Chân."
    - Cue 2 (11.20s – 18.37s): "Trị vì ở mỗi bộ là một Lạc tướng; dưới các bộ là các đơn vị làng, chạ hay kẻ do già làng, gọi là Bồ chính, trực tiếp cai quản."
    - Cue 3 (20.50s – 28.37s): "Xã hội Văn Lang vận hành trên nền tảng công xã nông thôn bền chặt, nơi đất đai thuộc sở hữu chung của cộng đồng làng chạ và người dân cùng nhau canh tác."
  - Tổng thời lượng: 86.0 giây.

### 1.3. Cơ chế kiểm tra của công cụ `scripts/kiem-phan-canh.mjs`
Chạy thực tế lệnh:
```powershell
npm run kiem-phan-canh -- thu-khung-d --code
```
Kết quả trả về:
```
Phân cảnh src\videos\thu-khung-d\phan-canh.json: 0 khung · 0 giây · trung vị 0.0 s/khung · 0.0 khung/phút
  cận/đặc tả 0% · 0 mẫu () · 0 địa điểm
  (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
  ✖ khung: chưa có khung nào

✖ CHƯA QUA CỔNG: 1 lỗi
```

Chi tiết kiểm tra mã nguồn `scripts/kiem-phan-canh.mjs`:
1. **Kiểm tra `plan.nhanVat`**:
   - `nv.costume` phải thuộc `COSTUMES` trong `src/kit/characters/bust/costumes.ts` (dòng 35).
   - `nv.dauHieu` phải có ít nhất 2 dấu hiệu, nếu không cảnh báo `⚠ nên ghi ≥ 2 dấu hiệu nhận diện` (dòng 36).
2. **Kiểm tra `plan.diaDiem`**:
   - `d.place` phải thuộc `MAU.places` (12 địa điểm chuẩn) (dòng 38).
3. **Kiểm tra `plan.khung`**:
   - Không được rỗng; ID không trùng lặp (dòng 41–44).
   - `kh.mau`: phải thuộc `MAU.shots` hoặc `"tu-dung"` (dòng 46).
   - `kh.co`: bắt buộc phải có và phải là một trong `["toan", "trung", "can", "dacTa"]` (dòng 47–48).
   - `kh.may`: nếu có, phải là một trong `["dung", "day-vao", "keo-ra", "lia-trai", "lia-phai", "rung"]` (dòng 49).
   - `kh.diaDiem`: nếu có, phải được khai báo trong `plan.diaDiem` (dòng 50).
   - `kh.nhanVat`: các nhân vật trong danh sách phải được khai báo trong `plan.nhanVat` (dòng 51).
   - Đạo cụ bắt buộc (`can`): phải có trong `kh.props[r]` hoặc `r === "place"` kèm `kh.diaDiem` (dòng 52–56).
   - Khung `tu-dung`: bắt buộc phải có `lyDo` (dòng 57).
   - Nếu $\ge 3$ nhân vật mà không dùng `Crowd` hoặc `Cards` $\rightarrow$ cảnh báo nguy cơ xếp hàng (dòng 59).
4. **Kiểm tra phủ thời gian**:
   - Khung đầu tiên của mỗi cảnh phải bắt đầu từ `tu: 0` ($|\text{tu}| \le 0.05$) (dòng 69).
   - Mọi khung phải có `den > tu` (dòng 72).
   - Khung liên tiếp không được hở hoặc chồng lấn ($|\text{b.tu} - \text{a.den}| \le 0.05$) (dòng 74).
   - Khung cuối cùng phải kết thúc đúng thời lượng cảnh ($|\text{last.den} - \text{dur}| \le 0.1$) (dòng 78).
5. **Kiểm tra chữ trên hình (Screen Texts)**:
   - Dòng 91–118:
     - Lọc mọi số `\d[\d.,]*` và thế kỷ `thế kỷ [ivxlc]+` trên chữ hiển thị (`name`, `sub`, `year`, `yearSub`, `title`, `role`, `note`, `notes`, `stamps`, `labels`, `markers`, `people`, `leader`).
     - **Nếu xuất hiện số hoặc niên đại không có trong lời thuyết minh $\rightarrow$ BÁO LỖI (✖)**. Ví dụ: đưa "2879 TCN" vào hình sẽ bị báo lỗi vì lời thuyết minh của `thu-khung-d` không có số này! Số duy nhất có trong lời cảnh 2 là "15" (15 bộ).
     - Nếu câu dài $\ge 5$ từ mà $> 50\%$ từ ngữ không có trong lời và không phải câu rào đón $\rightarrow$ CẢNH BÁO (⚠).
6. **Kiểm tra nhịp và cỡ cảnh**:
   - Khung dài $> 12$ giây mà máy đứng (`!kh.may` hoặc `kh.may === "dung"`) $\rightarrow$ BÁO LỖI (✖) vì biến thành ảnh tĩnh (KN-019) (dòng 123).
   - Khung dài $> 15$ giây $\rightarrow$ CẢNH BÁO (⚠) nếu không có `lyDo` (dòng 124).
   - Tỷ lệ khung cận/đặc tả (`can` hoặc `dacTa`) phải $\ge 25\%$; nếu nhỏ hơn $\rightarrow$ CẢNH BÁO (⚠) (dòng 131).
   - 4 khung liên tiếp cùng cỡ cảnh $\rightarrow$ CẢNH BÁO (⚠) (dòng 136).
   - 3 khung liên tiếp cùng mẫu và cùng địa điểm $\rightarrow$ CẢNH BÁO (⚠) (dòng 137).
7. **Kiểm tra mã nguồn (`--code`)**:
   - Nếu có khung `tu-dung`, kiểm tra regex `\b${kh.id}\s*:` trong `scenes/*.tsx` hoặc `index.tsx` (dòng 149).
   - Kiểm tra các cảnh có `<PlanTrack ... canh="${c}">` hoặc `planScenes` (dòng 151).

### 1.4. Đạo cụ, nhân vật và bối cảnh cho thời Hùng Vương / Văn Lang
- **Trang phục trong `src/kit/characters/bust/costumes.ts`**:
  - `hungVuong`: Vua Hùng (mũ lông chim `featherCrown`, áo màu `#7c2d12`, râu `FullMajestic`, hộ tâm kính, trang trọng).
  - `lacHau`: Quan Lạc hầu (áo `#1e3a5f`, khăn đầu `tienSuHeadband`, râu `Goatee`, nét mặt `Explaining`, phụ trách việc văn).
  - `lacTuong`: Quan Lạc tướng (áo `#334155`, giáp đồng `#b45309`, mũ `featherCrown`, râu `MoustacheThin`, nét mặt `Driven`, phụ trách việc võ và trị vì các bộ).
  - `quanLang`: Quan lang (áo `#9a3412`, khăn đầu, tóc `Short`, con trai vua).
  - `myNuong`: Mỵ nương (áo `#be185d`, yếm hồng, chuỗi hạt ngọc bích, tóc `LongBangs`, con gái vua).
  - `boChinh`: Già làng Bồ chính (áo `#6b7280`, tóc bạc `GrayShort`, râu bạc `GrayFull`, nét mặt `OldAged`, cai quản làng chạ).
  - `dongSonNam`: Nam cư dân/nông dân Lạc Việt (áo xám `#334155`, da ngăm).
  - `dongSonNu`: Nữ cư dân Lạc Việt (áo nâu vàng `#854d0e`, yếm vòng cổ).
- **Bối cảnh (`PlaceId` trong `src/kit/shots/common.tsx` và `prehistoric.tsx`, `van-lang.tsx`)**:
  - `cung-dien`: Cung điện Văn Lang / Nhà sàn thủ lĩnh Phong Châu (mái cong hình thuyền chiến, cột gỗ lim, sập ngai bọc da hổ, tựa lưng hình mặt trời trống đồng, núi Nghĩa Lĩnh phía xa). Rất phù hợp cho cảnh 1 `bo-may-nha-nuoc`.
  - `nha-san`: Nhà sàn Đông Sơn thời cổ (làng chạ, bếp lửa). Rất phù hợp cho cảnh 2 `muoi-lam-bo-va-lang-cha`.
  - `ruong-lua`: Ruộng lúa nước (công xã nông thôn, người dân cùng canh tác). Rất phù hợp cho cue cuối cảnh 2.
  - `nui-nghia-linh`: Đỉnh núi Nghĩa Lĩnh, cội nguồn.
  - `ben-song`: Bến sông có thuyền độc mộc.
- **Hiện vật khảo cổ (`Artifact.tsx`)**:
  - `trong-dong`: Mặt trống đồng Ngọc Lũ / Đông Sơn (mặt trời ở tâm, chim Lạc bay quanh).
  - `riu-xoe`, `riu-got-vuong`: Rìu đồng Đông Sơn.
  - `thuyen-dong-son`: Thuyền chiến Đông Sơn.
  - `banh-chung`: Bánh chưng, bánh giầy.
  - `boc-trung`: Bọc trăm trứng.
- **Bản đồ (`MapShot` & `src/gallery/ShotsCatalog.tsx` trang 4)**:
  - Bbox chuẩn cho Văn Lang: `[[102.5, 17.5], [109, 23.2]]`.
  - Các bộ trong lời kể: Giao Chỉ `[105.85, 21.03]`, Chu Diên `[105.5, 21.1]`, Vũ Ninh `[106.07, 21.18]`, Cửu Chân `[105.77, 19.8]`, Hoài Hoan `[105.68, 18.68]`.
  - Nhãn biển: BIỂN ĐÔNG `[107.8, 19.2]`.
  - Ghi chú (`note`): `"Vị trí phỏng đoán theo sử cũ"` (chống bịa toạ độ lịch sử).

---

## 2. Logic Chain (Chuỗi suy luận)

1. **Ràng buộc cấm `tu-dung`**:
   - *Quan sát*: Yêu cầu T-005 R2 nêu rõ: *"Chỉ dùng mẫu có sẵn trong src/kit/shots/mau.json, không dùng tu-dung."*
   - *Mã nguồn*: Trong `src/videos/thu-khung-d/scenes/ToChucXaHoi.tsx`, `PlanTrack` được gọi trực tiếp không có thuộc tính `custom`.
   - *Suy luận*: Nếu phân cảnh khai báo `mau: "tu-dung"`, khi render `PlanTrack` sẽ ném ngoại lệ Runtime: `Khung ...: chưa có mẫu "tu-dung" (thêm vào custom)` và lệnh `npm run kiem-phan-canh --code` sẽ báo lỗi `✖ khung tự dựng chưa có trong custom={{ ... }}`. Do đó, 100% các khung trong `phan-canh.json` phải chọn từ 6 mẫu chuẩn (`Portrait`, `Crowd`, `Artifact`, `Establishing`, `MapShot`, `Cards`).

2. **Quy tắc về cỡ cảnh và nhịp dựng**:
   - *Quan sát*: `kiem-phan-canh.mjs` kiểm tra tỷ lệ khung cận/đặc tả $\ge 25\%$, không có 4 khung liên tiếp cùng cỡ, không có khung nào $> 12$ giây với máy tĩnh (`may: "dung"`), và mọi khung phải có cỡ cảnh (`co`).
   - *Suy luận*:
     - Mỗi cảnh (~42–44 giây) nên được chia thành 4–5 khung (trung bình 8–10 giây/khung, khớp với 3 câu thuyết minh).
     - Phải luân phiên linh hoạt: `toan` (Establishing/MapShot) $\rightarrow$ `can` (Portrait) $\rightarrow$ `trung` (Cards/Crowd).
     - Với các khung kéo dài trên 10–12 giây, bắt buộc đặt chuyển động máy (`may: "day-vao"`, `may: "lia-trai"`, hoặc `may: "keo-ra"`), tuyệt đối không để `may: "dung"`.
     - Phải có ít nhất 3–4 khung cận/đặc tả trên tổng số ~9–10 khung (tỷ lệ $\approx 35\text{--}40\% > 25\%$).

3. **Quy tắc về nội dung chữ trên màn hình (Screen Texts)**:
   - *Quan sát*: `kiem-phan-canh.mjs` đối chiếu từng chữ số và niên đại trên hình với văn bản trong `kichban.json`. Lời thoại cảnh 1 không có con số nào; cảnh 2 chỉ có duy nhất số "15" (15 bộ).
   - *Suy luận*:
     - Không được đưa các niên đại ngoài lề vào tem chữ `year`, chẳng hạn "2879 TCN" hay "thế kỷ VII TCN" vì sẽ bị cổng kiểm tra gạch lỗi ngay lập tức (`chữ trên hình có số/niên đại không có trong lời`).
     - Chỉ được đưa tiêu đề, tên nhân vật, vai trò và địa danh có thật trong kịch bản: "Vua Hùng", "Lạc hầu", "Lạc tướng", "Quan lang", "Mỵ nương", "Bồ chính", "Giao Chỉ", "Chu Diên", "Vũ Ninh", "Hoài Hoan", "Cửu Chân".
     - Trong `MapShot`, tiêu đề là `"15 bộ của Văn Lang"`, `note` là `"Vị trí phỏng đoán theo sử cũ"`.

4. **Sơ đồ phân bổ mẫu khung cho 2 cảnh của T-005**:
   - **Cảnh 1 (`bo-may-nha-nuoc`, 42.0s)**:
     - Khung 1 (0 – 8.0s, 8s): Mẫu `Crowd` (Toàn/Trung cảnh `toan`), bối cảnh `cung-dien`, chủ đề triều đình Văn Lang, leader là `hungVuong`, đám đông triều thần `["lacHau", "lacTuong", "dongSonNam"]`, hành động `dung` hoặc `cui`. Phù hợp câu giới thiệu bộ máy chính quyền sơ khai nhưng thứ bậc chặt chẽ.
     - Khung 2 (8.0 – 14.5s, 6.5s): Mẫu `Portrait` (Cận cảnh `can`), nhân vật `hungVuong`, `side: "left"`, bối cảnh `cung-dien`, `face: "Solemn"`, `may: "day-vao"`. Phù hợp câu "Đứng đầu nhà nước là vua Hùng, nắm giữ quyền lực tối cao về quân sự và tế lễ".
     - Khung 3 (14.5 – 21.0s, 6.5s): Mẫu `Cards` (Trung cảnh `trung`), 2 thẻ nhân vật `lacHau` (slot 0, "việc văn") và `lacTuong` (slot 2, "việc võ"). Phù hợp câu "giúp việc cho vua là các quan Lạc hầu phụ trách việc văn và Lạc tướng phụ trách việc võ".
     - Khung 4 (21.0 – 29.0s, 8s): Mẫu `Cards` (Trung cảnh `trung`), 2 thẻ nhân vật `quanLang` (slot 0, "con trai vua") và `myNuong` (slot 2, "con gái vua"). Phù hợp câu "Con trai vua được gọi là Quan lang, con gái vua là Mỵ nương".
     - Khung 5 (29.0 – 42.0s, 13s): Mẫu `Portrait` (Cận cảnh `can`), nhân vật `hungVuong`, `may: "day-vao"` (bắt buộc vì > 12s), `face: "Driven"`, tên "Vua Hùng", vai trò "Ngôi vua cha truyền con nối". Phù hợp câu "ngôi vua được truyền theo lối cha truyền con nối, gọi là thế tập".
   - **Cảnh 2 (`muoi-lam-bo-va-lang-cha`, 44.0s)**:
     - Khung 6 (0 – 10.5s, 10.5s): Mẫu `MapShot` (Toàn cảnh `toan`), `bbox: [[102.5, 17.5], [109, 23.2]]`, `title: "15 bộ của Văn Lang"`, `note: "Vị trí phỏng đoán theo sử cũ"`, các markers: Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan, Cửu Chân. Phù hợp câu phân chia 15 bộ.
     - Khung 7 (10.5 – 16.5s, 6s): Mẫu `Portrait` (Cận cảnh `can`), nhân vật `lacTuong`, vai trò "Trị vì ở mỗi bộ", bối cảnh `nha-san`, `face: "Solemn"`, `may: "day-vao"`. Phù hợp câu "Trị vì ở mỗi bộ là một Lạc tướng".
     - Khung 8 (16.5 – 22.5s, 6s): Mẫu `Portrait` (Cận cảnh `can`), nhân vật `boChinh`, vai trò "Già làng cai quản làng, chạ", bối cảnh `nha-san`, `face: "OldAged"`, `may: "day-vao"`. Phù hợp câu "dưới các bộ là các đơn vị làng, chạ hay kẻ do già làng, gọi là Bồ chính, trực tiếp cai quản".
     - Khung 9 (22.5 – 32.0s, 9.5s): Mẫu `Establishing` (Toàn cảnh `toan`), bối cảnh `nha-san`, `name: "Làng chạ Văn Lang"`, `sub: "Nền tảng công xã nông thôn"`, walkers gồm `dongSonNam` và `dongSonNu`. Phù hợp câu nền tảng công xã nông thôn bền chặt.
     - Khung 10 (32.0 – 44.0s, 12s): Mẫu `Crowd` (Toàn/Trung cảnh `trung`), bối cảnh `ruong-lua`, `density: "vua"`, `people: ["dongSonNam", "dongSonNu"]`, `action: "gioTay"`, `may: "day-vao"`. Phù hợp câu "nơi đất đai thuộc sở hữu chung của cộng đồng làng chạ và người dân cùng nhau canh tác".
   - Tổng cộng: 10 khung, 4 khung cận (`can`), 3 khung trung (`trung`), 3 khung toàn (`toan`). Tỷ lệ cận đạt 40% ($\ge 25\%$), không có 4 khung cùng cỡ liên tiếp, không có khung nào $>12$s bị đứng máy, khớp 100% thời lượng 42.0s và 44.0s.

---

## 3. Caveats (Điểm lưu ý & Giới hạn)
1. **Chế độ Read-only của Explorer**: Báo cáo này mang tính chất khảo sát, phân tích và hướng dẫn kỹ thuật; không thực hiện chỉnh sửa trực tiếp vào file nguồn `phan-canh.json`. Việc điền dữ liệu phân cảnh thuộc thẩm quyền của vai Đạo diễn / Thợ dựng được đội trưởng phân công.
2. **Tuân thủ ranh giới cấm đọc**: Explorer tuyệt đối không truy cập, không tham chiếu bất kỳ tệp tin nào thuộc danh sách cấm (`src/videos/thu-khung-a/b/c/r`, `out/thu-khung-a/b/c/r`, `handoff/reports/T-002*.md`, `T-003.md`, `T-004.md`). Mọi phân tích hoàn toàn dựa trên bộ kit chuẩn `src/kit/`, mã nguồn `scripts/kiem-phan-canh.mjs`, và kịch bản `src/videos/thu-khung-d/kichban.json`.
3. **Mốc thời gian trong `props`**: Các thuộc tính như `at`, `nameAt`, `appearAt`, `actionAt`, `markers[].at` đều tính bằng **GIÂY từ đầu mỗi khung hình** (không phải frame, cũng không phải giây từ đầu cảnh hay video). Cần nhắc nhợ thợ dựng trừ đi `tu` khi lấy mốc từ `kichban.json`.

---

## 4. Conclusion (Kết luận)

1. **Khả năng đáp ứng của bộ kit**: 6 mẫu khung trong `mau.json` (`Portrait`, `Crowd`, `Artifact`, `Establishing`, `MapShot`, `Cards`) cùng tủ đồ nhân vật thời Đông Sơn (`hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu`) và các bối cảnh (`cung-dien`, `nha-san`, `ruong-lua`) đáp ứng 100% nhu cầu dựng hình cho cả hai cảnh của T-005.
2. **Điều kiện vượt qua cổng `npm run kiem-phan-canh -- thu-khung-d --code`**:
   - KHÔNG dùng `tu-dung` (chỉ dùng 6 mẫu có sẵn).
   - Khung bắt đầu từ 0.0s, kết thúc đúng 42.0s (cảnh 1) và 44.0s (cảnh 2), không hở, không đè.
   - Không đưa số lạ (như "2879 TCN") lên màn hình; chỉ dùng từ ngữ khớp với lời thuyết minh.
   - Luân phiên cỡ cảnh sao cho tỷ lệ `can`/`dacTa` $\ge 25\%$, không có 4 khung liền cùng cỡ.
   - Mọi khung kéo dài $> 12$ giây bắt buộc phải có camera chuyển động (`may: "day-vao"`, `may: "lia-trai"`, v.v.).
   - Mọi khung đều nên có trường `lyDo` để giải thích ý đồ đạo diễn và triệt tiêu các cảnh báo (warnings).

---

## 5. Verification Method (Phương pháp kiểm chứng độc lập)

1. **Kiểm tra cú pháp và kiểu dữ liệu TypeScript**:
   ```powershell
   npm run tsc
   ```
   *Kỳ vọng*: Mã thoát 0, không có lỗi kiểu.

2. **Kiểm tra cổng phân cảnh**:
   ```powershell
   npm run kiem-phan-canh -- thu-khung-d --code
   ```
   *Kỳ vọng*: In dòng `✔ Qua cổng` (hoặc `✔ Qua cổng (còn X cảnh báo)`), không có bất kỳ dòng lỗi `✖` nào, mã thoát 0.

3. **Kiểm tra Catalog mẫu khung bằng hình ảnh**:
   Xuất các khung hình tiêu biểu trong `Catalog-Shots` để xem thực tế:
   - Frame 100: Portrait Vua Hùng
   - Frame 250: Crowd triều đình Văn Lang
   - Frame 400: Artifact trống đồng Ngọc Lũ
   - Frame 550: Establishing làng Văn Lang
   - Frame 700: MapShot 15 bộ Văn Lang
   - Frame 850: Cards Lạc hầu, Vua Hùng, Lạc tướng
   - Frame 1000: Portrait Già làng Bồ chính
