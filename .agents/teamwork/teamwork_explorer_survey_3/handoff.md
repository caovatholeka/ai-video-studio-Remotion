# Handoff Report: Visual Directing Principles & Văn Lang Costume Analysis

**Agent**: `teamwork_explorer_survey_3` (Visual Directing and Costume Specialist)  
**Parent Conversation ID**: `dfd00d8c-661c-46fb-8d86-b73fa53a4c21`  
**Working Directory**: `.agents/teamwork/teamwork_explorer_survey_3/`  
**Reference Task**: T-005 (`handoff/tasks/T-005-teamwork-thu-khung-d.md`, `ORIGINAL_REQUEST.md`)

---

## 1. Observation

Direct observations from codebase inspection, skill specifications, and automated verification tools:

### 1.1 Team Roles & Machine Gates (`.agents/skills/doi-ngu/SKILL.md`)
- **Vai 2 · Đạo diễn** (lines 38–85):
  - Input: `kichban.json` (approved).
  - Output: `src/videos/<slug>/phan-canh.json` (frame breakdown) + list of `kitThieu`.
  - Machine gate: `npm run kiem-phan-canh -- <slug>` must pass with 0 errors.
  - Architecture: Each shot is configured via templates in `src/kit/shots/mau.json` (`Portrait`, `Crowd`, `Cards`, `Artifact`, `Establishing`, `MapShot`, or custom `tu-dung` when strictly justified). Built by `PlanTrack.tsx` without manual coordinate calculation.
  - Core quantitative constraints:
    - Alternating shot sizes (`co`): $\ge 25\%$ close-up/detail (`can` or `dacTa`).
    - Anti-lineup: $\ge 3$ characters in one frame must use `Crowd` or `Cards` (line 79: *"Không xếp hàng. Từ 3 nhân vật trở lên trong một khung $\to$ Crowd hoặc Cards"*).
    - Stillness limit: Frames $> 12\text{s}$ with stationary camera (`may: "dung"`) are flagged as fatal errors (line 80: *"Khung dài trên 12 giây mà máy đứng = ảnh tĩnh (lỗi)"*). Frames $> 15\text{s}$ require explicit `lyDo`.
    - Strict narration fidelity: Text on screen must only express what narration states (line 82: *"Chữ trên hình chỉ nói điều lời nói"*). Numbers, dates, centuries not in narration trigger a fatal validator error.
- **Vai 7 · Render & Soát** (lines 101–105):
  - Final command modifying files: `npm run render -- <slug>`.
  - Image quality & motion audit: `npm run soat-hinh -- <slug>`.
  - Automated metrics: 0 stillness segments $\ge 6\text{s}$ (where frame difference $YAVG < 0.6$), median motion $\ge 1.5$ (benchmark: Bạch Đằng median 3.8, 2% stillness, 0 segments $\ge 6\text{s}$), 0 discrepancies between planned kit elements and executed code.
  - Deliverables: `out/<slug>/<slug>.mp4`, `out/<slug>/nhap/soat-16.png`, `out/<slug>/nhap/soat-khoanh-khac.png`, and a report detailing at least 3 remaining weaknesses.

### 1.2 Visual Directing Philosophy (`.agents/skills/dao-dien-hinh-anh/SKILL.md`)
- **Narrative-driven visual storytelling** (lines 8–17): Visuals must make the audience see and feel the story, not merely accompany audio. Key emotional moments (*khoảnh khắc đắt giá*) must be rendered as active verbs showing a clear **BEFORE $\to$ AFTER** transformation (`"khoanhKhac": { "ten", "truoc", "sau" }`).
- **Shot vocabulary & human scale** (lines 41–50):
  - *Toàn cảnh (Wide)*: Subject occupies $< 1/3$ frame height $\to$ setting, scale, geography.
  - *Trung cảnh (Medium)*: Whole body or knees-up, $\approx 2/3$ frame height $\to$ interactions, structural hierarchy, relationships.
  - *Cận cảnh (Close-up)*: Head and shoulders occupy $\approx 1/2$ frame height $\to$ facial expression, decisive statements, psychological focus.
  - *Đặc tả (Extreme close-up)*: Object or detail occupies almost the entire frame $\to$ key cultural artifacts, evidence.
- **Camera kinetics** (lines 63–69):
  - `day-vao` (push in): Intensifying focus, gravity, royal decree.
  - `keo-ra` (pull out): Unveiling scale, communal scope, scene conclusion.
  - `lia-trai` / `lia-phai` (pan): Journey, geographical expanse.
  - `rung` (shake): Shock, thunderous impact.
  - `dung` (static): Restrained dignity, only acceptable in short durations ($< 12\text{s}$).
- **Scene space & transitions** (lines 34, 70–76):
  - Change place/time/mood $\to$ new background or distinct variant (day/afternoon/night; fog/rain).
  - Continuous action in same setting $\to$ preserve background, switch shot size or camera angle.
  - Transitions: Hard cut (`cat`) for continuous internal pacing; cross-fade (`mo` / `fade`) for chapter and thematic transitions.

### 1.3 Machine Validator Logic (`scripts/kiem-phan-canh.mjs`)
- Lines 34–37: `nhanVat.<id>.costume` must exist in `COSTUMES` of `costumes.ts`. `dauHieu` must contain $\ge 2$ identification tokens.
- Line 38: `diaDiem.<id>.place` must exist in `MAU.places` (`["nha-san", "ruong-lua", "ben-song", "bo-bien", "xuong-duc", "hang", "trong-hang", "nui-nghia-linh", "cung-dien", "giay-cuon", "giay", "toi"]`).
- Lines 43–60: Unique `id`, valid `mau` in `mau.json`, valid `co` in `["toan", "trung", "can", "dacTa"]`, valid `may` in `["dung", "day-vao", "keo-ra", "lia-trai", "lia-phai", "rung"]`, all required props present per template.
- Lines 65–86:
  - First frame must start at $0.0\text{s}$ ($\pm 0.05\text{s}$).
  - Frames must connect seamlessly without gaps or overlaps ($|tu_{i+1} - den_i| \le 0.05\text{s}$).
  - Last frame must end exactly at scene duration ($|den_{last} - dur| \le 0.1\text{s}$).
  - Every cue sentence must be covered by $\ge 1$ frame.
  - Any cue with `khoanhKhac` requires at least one frame with `can`, `dacTa`, `Artifact`, or `tu-dung`.
- Lines 88–120: Narration text validation:
  - Any number, date, or century appearing in `name`, `sub`, `year`, `yearSub`, `title`, `role`, `note`, `notes`, `stamps`, `labels`, `markers`, `people`, or `leader` that is NOT found in the script cues triggers an immediate fatal error (`✖ chữ trên hình có số/niên đại không có trong lời`).
  - Hedging phrases (`theo sử cũ`, `theo truyền thuyết`, `phỏng đoán`, `chưa rõ`, `còn tranh cãi`) are exempted from keyword mismatch penalties.
- Lines 121–141:
  - Frame length $> 12\text{s}$ with `may == "dung"` triggers fatal error.
  - Percentage of `can` / `dacTa` $< 25\%$ triggers warning.
  - 4 consecutive frames with identical `co` triggers warning.
  - 3 consecutive frames with identical `mau` + `diaDiem` triggers warning.

### 1.4 Văn Lang Costume Definitions (`src/kit/characters/bust/costumes.ts`)
Observed specifications for all 8 Văn Lang characters:
1. `hungVuong` (lines 121–130):
   - Label: `"Vua Hùng"`, Tags: `["tien-su", "hung-vuong", "van-lang", "lich-su", "viet-co"]`
   - Torso: `#7c2d12` (regal bronze reddish-brown), Skin: `#b87c53`
   - Collar: `{ style: "v", inner: "#b87c53", band: "#fbbf24" }` (V-neck with bronze-gold border)
   - Emblems: `[{ kind: "mirror", fill: "#fbbf24", trim: "#78350f" }]` (circular bronze pectoral mirror)
   - Belt: `{ fill: "#78350f", buckle: "#fbbf24", tails: true }`
   - Headgear: `"featherCrown"`, Color: `#b45309`, Accent: `#fbbf24` (grand feather headdress)
   - Hair: `"BunFancy"`, FacialHair: `"FullMajestic"`, Face: `"Solemn"`
   - Body (Puppet): Pants `#451a03`, shoes `#78350f`, skirt `"ankle"`, skirtColor `#991b1b` (regal dark red robe)
2. `lacHau` (lines 131–139):
   - Label: `"Quan Lạc hầu"`, Tags: `["tien-su", "van-lang", "lich-su", "viet-co"]`
   - Torso: `#1e3a5f` (deep scholar navy/indigo), Skin: `#b87c53`
   - Collar: `{ style: "cross", inner: "#b87c53", band: "#d97706" }` (cross-collar robe / giao lĩnh)
   - Belt: `{ fill: "#78350f", tails: true }`
   - Headgear: `"tienSuHeadband"`, Color: `#78350f`, Accent: `#fbbf24`
   - Hair: `"Bun"`, FacialHair: `"Goatee"`, Face: `"Explaining"`
   - Body: Pants `#1e3a5f`, shoes `#78350f`, skirt `"ankle"`, skirtColor `#1e293b`
3. `lacTuong` (lines 140–149):
   - Label: `"Quan Lạc tướng"`, Tags: `["tien-su", "van-lang", "lich-su", "viet-co"]`
   - Torso: `#334155` (slate military grey), Skin: `#b87c53`
   - Armor: `{ fill: "#b45309", trim: "#fbbf24" }` (bronze cuirass with gold trim)
   - Collar: `{ style: "v", inner: "#b87c53", band: "#fbbf24" }`
   - Emblems: `[{ kind: "panel", fill: "#92400e", trim: "#fbbf24" }]`
   - Belt: `{ fill: "#1e293b", buckle: "#fbbf24", tails: true }`
   - Headgear: `"featherCrown"`, Color: `#92400e`, Accent: `#fde68a`
   - Hair: `"BunFancy"`, FacialHair: `"MoustacheThin"`, Face: `"Driven"`
   - Body: Pants `#334155`, shoes `#78350f`, skirt `"knee"`, skirtColor `#78350f` (combat mobility knee skirt)
4. `quanLang` (lines 160–168):
   - Label: `"Quan lang"`, Tags: `["tien-su", "van-lang", "lich-su", "viet-co"]`
   - Torso: `#9a3412` (terracotta warm orange), Skin: `#b87c53`
   - Collar: `{ style: "v", inner: "#b87c53", band: "#d97706" }`
   - Belt: `{ fill: "#78350f", tails: true }`
   - Headgear: `"tienSuHeadband"`, Color: `#9a3412`, Accent: `#fbbf24`
   - Hair: `"Short"`, FacialHair: `"None"`, Face: `"Driven"`
   - Body: Pants `#9a3412`, shoes `#b87c53`, skirt `"knee"`, skirtColor `#c2410c`
5. `myNuong` (lines 150–159):
   - Label: `"Mỵ nương"`, Tags: `["tien-su", "van-lang", "lich-su", "viet-co"]`
   - Torso: `#be185d` (royal lotus pink/crimson), Skin: `#d4956c`
   - Collar: `{ style: "yem", inner: "#fce7f3", band: "#f43f5e" }` (traditional halter neckline)
   - Emblems: `[{ kind: "necklace", fill: "#10b981", trim: "#047857" }]` (jade bead necklace)
   - Belt: `{ fill: "#9d174d", tails: true }`
   - Headgear: `"tienSuHeadband"`, Color: `#be185d`, Accent: `#fde047`
   - Hair: `"LongBangs"`, FacialHair: `"None"`, Face: `"Smile"`
   - Body: Pants `#be185d`, shoes `#d4956c`, skirt `"ankle"`, skirtColor `#db2777`
6. `boChinh` (lines 169–176):
   - Label: `"Già làng Bồ chính"`, Tags: `["tien-su", "van-lang", "lich-su", "viet-co"]`
   - Torso: `#6b7280` (coarse rustic grey), Skin: `#a8714c` (weathered sun-darkened skin)
   - Collar: `{ style: "cross", inner: "#f3f4f6", band: "#4b5563" }`
   - Belt: `{ fill: "#374151", tails: true }`
   - Hair: `"GrayShort"`, FacialHair: `"GrayFull"`, Face: `"OldAged"`
   - Body: Pants `#4b5563`, shoes `#1f2937`, skirt `"knee"`, skirtColor `#6b7280`
7. `dongSonNam` (lines 83–91):
   - Label: `"Nam Lạc Việt Đông Sơn"`, Tags: `["tien-su", "dong-son", "lich-su", "viet-co"]`
   - Torso: `#334155` (deep slate indigo), Skin: `#b87c53`
   - Collar: `{ style: "v", inner: "#b87c53", band: "#92400e" }`
   - Emblems: `[{ kind: "panel", fill: "#92400e", trim: "#d97706" }]`
   - Headgear: `"tienSuHeadband"`, Color: `#92400e`, Accent: `#fbbf24`
   - Hair: `"BunFancy"`, FacialHair: `"None"`, Face: `"Driven"`
   - Body: Pants `#334155`, shoes `#b87c53`, skirt `"knee"`, skirtColor `#78350f`
8. `dongSonNu` (lines 92–100):
   - Label: `"Nữ Lạc Việt Đông Sơn"`, Tags: `["tien-su", "dong-son", "lich-su", "viet-co"]`
   - Torso: `#854d0e` (earthy ochre brown), Skin: `#be845b`
   - Collar: `{ style: "round", inner: "#be845b", band: "#d97706" }`
   - Emblems: `[{ kind: "necklace", fill: "#f59e0b", trim: "#78350f" }]` (amber/shell bead necklace)
   - Headgear: `"tienSuHeadband"`, Color: `#b45309`, Accent: `#fde68a`
   - Hair: `"BunCurly"`, FacialHair: `"None"`, Face: `"SmileNM"`
   - Body: Pants `#854d0e`, shoes `#be845b`, skirt `"ankle"`, skirtColor `#92400e`

### 1.5 Target Script Analysis (`src/videos/thu-khung-d/kichban.json`)
The script contains two scenes:
- **Scene 1: `bo-may-nha-nuoc`** (duration: 1260 frames = $42.0\text{s}$ at 30 fps):
  - Cue 0 ($1.00\text{s} - 6.53\text{s}$): *"Nhà nước Văn Lang tuy còn ở mức độ sơ khai nhưng đã định hình một bộ máy chính quyền có thứ bậc chặt chẽ."*
  - Cue 1 ($8.80\text{s} - 17.82\text{s}$): *"Đứng đầu nhà nước là vua Hùng, nắm giữ quyền lực tối cao về quân sự và tế lễ; giúp việc cho vua là các quan Lạc hầu phụ trách việc văn và Lạc tướng phụ trách việc võ."*
  - Cue 2 ($20.80\text{s} - 27.19\text{s}$): *"Con trai vua được gọi là Quan lang, con gái vua là Mỵ nương; ngôi vua được truyền theo lối cha truyền con nối, gọi là thế tập."*
- **Scene 2: `muoi-lam-bo-va-lang-cha`** (duration: 1320 frames = $44.0\text{s}$ at 30 fps):
  - Cue 0 ($1.00\text{s} - 8.22\text{s}$): *"Về mặt hành chính, vua Hùng chia cả nước làm 15 bộ, gồm những vùng đất quen thuộc như Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan hay Cửu Chân."*
  - Cue 1 ($11.20\text{s} - 18.37\text{s}$): *"Trị vì ở mỗi bộ là một Lạc tướng; dưới các bộ là các đơn vị làng, chạ hay kẻ do già làng, gọi là Bồ chính, trực tiếp cai quản."*
  - Cue 2 ($20.50\text{s} - 28.37\text{s}$): *"Xã hội Văn Lang vận hành trên nền tảng công xã nông thôn bền chặt, nơi đất đai thuộc sở hữu chung của cộng đồng làng chạ và người dân cùng nhau canh tác."*

---

## 2. Logic Chain

From the observed facts and constraints, we deduce the following structural directing decisions:

### 2.1 Narrative Structure & Spatial Progression
1. **Scene 1 (`bo-may-nha-nuoc`) Logic**:
   - The scene moves from macro political structure $\to$ central executive power (King + Civil/Military Ministers) $\to$ royal family lineage & hereditary succession.
   - *Spatial Setting*: Imperial longhouse/palace courtyard (`cung-dien` or `nha-san`). Starting with `Establishing` or wide `Crowd` establishes the solemnity of the state court.
   - *Key Moment*: The supreme triarch (Vua Hùng, Lạc hầu, Lạc tướng). Narration explicitly contrasts civil (`việc văn`) and military (`việc võ`). This demands a dedicated close-up (`Portrait` of Vua Hùng) followed by a structural 3-slot card (`Cards`) placing Vua Hùng in the center (slot 1), Lạc hầu on the left (slot 0, văn), and Lạc tướng on the right (slot 2, võ).
   - *Closing Bridge ($27.19\text{s} - 42.0\text{s}$)*: Because narration finishes at $27.19\text{s}$, the remaining $14.81\text{s}$ cannot be left blank, nor can it sit as a single static frame (which would trigger the $>12\text{s}$ static frame error). It must be structured with dynamic transitions (e.g., Quan lang & Mỵ nương lineage card $\to$ solemn court assembly with dynamic camera push-in and subtle character animation).

2. **Scene 2 (`muoi-lam-bo-va-lang-cha`) Logic**:
   - The scene moves from macro territorial administration (15 bộ) $\to$ regional/local governance (Lạc tướng $\to$ Bồ chính) $\to$ communal grassroots agriculture (làng chạ communal farming).
   - *Spatial Setting*: Begins on the cartographic plane (`MapShot`), moves to village hall / chieftain house (`nha-san`), and concludes in communal paddy fields (`ruong-lua`).
   - *Key Moment 1 (15 bộ)*: Natural Earth cartography (`MapShot`) centered on Northern and North-Central Vietnam (`bbox: [[103.5, 17.5], [108.5, 23.0]]`). Markers must only label the 5 regions mentioned in narration: Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan, Cửu Chân.
   - *Key Moment 2 (Lạc tướng & Bồ chính)*: Structural comparison between regional lord (`lacTuong`) and village elder (`boChinh`), transitioning to close-up of Bồ chính at `nha-san`.
   - *Key Moment 3 (Công xã nông thôn)*: Wide/Medium communal crowd (`Crowd`) at `ruong-lua` with `dongSonNam` and `dongSonNu`, led by `boChinh`, performing agricultural bowing/harvesting actions (`action: "cui"`), driving camera push-in.

### 2.2 Shot Sizing, Camera Motion & Monotony Avoidance
1. **Sizing Distribution**:
   - Total frames across both scenes: 12 to 14 frames.
   - Target $\ge 25\%$ `can` / `dacTa`: At least 3–4 frames must be `can` or `dacTa` (`Portrait` with `co: "can"`, or `dacTa`).
   - Sizing sequence rule: Never permit 4 consecutive frames of identical shot size (`run < 4`). Alternate: `toan` $\to$ `can` $\to$ `trung` $\to$ `can` $\to$ `toan` $\to$ `trung`.
2. **Template & Setting Variety**:
   - Never allow 3 consecutive frames with the same `mau` and `diaDiem`.
   - Utilize 5 of the 6 standard templates: `Establishing`, `Portrait`, `Crowd`, `Cards`, `MapShot`. (Avoid `tu-dung` as instructed in R2).
   - Settings shift dynamically: `cung-dien` (Scene 1) $\to$ Cartographic (Scene 2 Cue 0) $\to$ `nha-san` (Scene 2 Cue 1) $\to$ `ruong-lua` (Scene 2 Cue 2).
3. **Motion Metric Guarantee (`soat-hinh`)**:
   - Frames must avoid `may: "dung"` when $> 6\text{s}$ to prevent stillness warnings.
   - Use `day-vao` ($1.04\times - 1.06\times$), `keo-ra`, or `lia-trai` across all frames.
   - In `Crowd`, leverage `action: "cui"` or `action: "reo"` with `actionAt` staggered with narration.
   - In `Cards`, stagger `appearAt` for slots 0, 1, 2 to generate continuous visual activity.
   - In `Portrait`, include `faces: [{ at: ..., face: ... }]` to alter facial expressions mid-shot.

### 2.3 Strict On-Screen Narration Fidelity
1. **Machine Error Prevention**:
   - `scripts/kiem-phan-canh.mjs` strictly scans every string in `props` for numbers, dates, centuries, and vocabulary not found in narration + character declarations.
   - *Forbidden*: Do NOT add `"2879 TCN"`, `"Hùng Vương thứ I"`, `"Thế kỷ VII TCN"`, `"Trống đồng"`, `"Lưỡi cày đồng"`. None of these exist in the narration of `thu-khung-d`.
   - *Allowed Text*:
     - Character names & roles: `"Vua Hùng"`, `"Quan Lạc hầu"`, `"Quan Lạc tướng"`, `"Quan lang"`, `"Mỵ nương"`, `"Già làng Bồ chính"`.
     - Roles matching narration: `"nắm giữ quyền lực tối cao"`, `"phụ trách việc văn"`, `"phụ trách việc võ"`, `"con trai vua"`, `"con gái vua"`, `"trực tiếp cai quản"`.
     - Map markers: `"Giao Chỉ"`, `"Chu Diên"`, `"Vũ Ninh"`, `"Hoài Hoan"`, `"Cửu Chân"`.
     - Map Title: `"15 bộ"` or `"15 bộ Văn Lang"` (all words exist in narration).
     - Map Note: `"Vị trí phỏng đoán theo sử cũ"` (specifically permitted by the validator regex in line 116).

---

## 3. Caveats

1. **Voice Duration Padding**: In `kichban.json`, Cue 2 of `bo-may-nha-nuoc` ends its speech at $27.19\text{s}$, while the scene duration is $42.0\text{s}$. Similarly, Cue 2 of `muoi-lam-bo-va-lang-cha` finishes speech at $28.37\text{s}$, while the scene duration is $44.0\text{s}$. This leaves $14.8\text{s}$ and $15.6\text{s}$ of tail duration. Directors must divide these intervals into purposeful visual beats rather than single stretched frames.
2. **Template Constraint (No `tu-dung`)**: Task R2 explicitly mandates using only ready-made templates from `mau.json`. While custom SVG animation could illustrate specific agricultural tools or battles, staying strictly within `mau.json` guarantees $100\%$ zero-code-drift and zero missing components.
3. **Artifact Template Omission**: Although `Artifact` is a valid template in `mau.json`, the narration for `thu-khung-d` does not mention specific archaeological artifacts (such as "trống đồng", "rìu xòe", "thạp đồng"). Using `Artifact` with unmentioned titles risks triggering lexical mismatch warnings in `kiem-phan-canh.mjs`. It is safer to rely on `Portrait`, `Crowd`, `Cards`, `MapShot`, and `Establishing`.

---

## 4. Conclusion & Structured Recommendations

### 4.1 Recommended Character Declarations (`nhanVat`)
To pass `kiem-phan-canh.mjs` with $\ge 2$ identification tokens each:

```jsonc
"nhanVat": {
  "hungVuong": {
    "costume": "hungVuong",
    "ten": "Vua Hùng",
    "vai": "Đứng đầu nhà nước",
    "dauHieu": ["mũ lông chim vàng", "hộ tâm kính đồng", "râu dài uy nghiêm", "áo nâu đỏ vạt V"]
  },
  "lacHau": {
    "costume": "lacHau",
    "ten": "Lạc hầu",
    "vai": "Phụ trách việc văn",
    "dauHieu": ["áo chàm vạt chéo", "chòm râu dê trí thức", "băng trán sơ sử", "khuôn mặt giảng giải"]
  },
  "lacTuong": {
    "costume": "lacTuong",
    "ten": "Lạc tướng",
    "vai": "Phụ trách việc võ",
    "dauHieu": ["giáp đồng viền vàng", "mũ lông chim chiến binh", "ria mép sắc bén", "váy ngắn ngang gối"]
  },
  "quanLang": {
    "costume": "quanLang",
    "ten": "Quan lang",
    "vai": "Con trai vua",
    "dauHieu": ["áo cam đất nung", "băng trán tiền sử", "tóc ngắn trẻ tuổi", "khuôn mặt kiên định"]
  },
  "myNuong": {
    "costume": "myNuong",
    "ten": "Mỵ nương",
    "vai": "Con gái vua",
    "dauHieu": ["yếm đào hồng thắm", "chuỗi ngọc bích", "tóc dài buông xõa", "nụ cười thanh tú"]
  },
  "boChinh": {
    "costume": "boChinh",
    "ten": "Bồ chính",
    "vai": "Già làng",
    "dauHieu": ["tóc bạc râu bạc", "áo vải xám mộc mạc", "khuôn mặt già lão", "váy thô ngắn"]
  },
  "dongSonNam": {
    "costume": "dongSonNam",
    "ten": "Nam Lạc Việt",
    "vai": "Người dân canh tác",
    "dauHieu": ["búi tóc củ hành", "tấm che ngực thô", "váy ngắn làm đồng", "khuôn mặt lao động"]
  },
  "dongSonNu": {
    "costume": "dongSonNu",
    "ten": "Nữ Lạc Việt",
    "vai": "Người dân canh tác",
    "dauHieu": ["búi tóc xoăn tròn", "chuỗi hạt vỏ sò", "váy dài dệt thổ cẩm", "khuôn mặt tươi tắn"]
  }
}
```

### 4.2 Recommended Locations (`diaDiem`)

```jsonc
"diaDiem": {
  "trieu-dinh": {
    "place": "cung-dien",
    "time": "ngay"
  },
  "san-chau-chieu": {
    "place": "cung-dien",
    "time": "chieu"
  },
  "lang-cha": {
    "place": "nha-san",
    "time": "ngay"
  },
  "dong-ruong": {
    "place": "ruong-lua",
    "time": "ngay"
  }
}
```

### 4.3 Complete Shot Blueprint for `phan-canh.json`

#### Cảnh 1: `bo-may-nha-nuoc` (Tổng thời lượng: $42.0\text{s}$ = 1260 frames)
| ID | Cue | Từ (s) | Đến (s) | Mẫu | Cỡ | Máy | Địa điểm | Nhân vật / Props | Lý do nghệ thuật |
|---|---|---|---|---|---|---|---|---|---|
| `k101` | 0 | 0.0 | 4.5 | `Establishing` | `toan` | `day-vao` | `trieu-dinh` | place: `cung-dien`, walkers: `[{who: "dongSonNam", at: 0.5}, {who: "dongSonNu", from: "phai", at: 1.2}]` | Mở đầu nhà nước Văn Lang: toàn cảnh điện chầu trang nghiêm, người đi qua tạo sức sống |
| `k102` | 0 | 4.5 | 8.8 | `Crowd` | `trung` | `day-vao` | `trieu-dinh` | people: `["dongSonNam", "dongSonNu"]`, leader: `{who: "hungVuong", name: "Vua Hùng"}`, action: `cui`, actionAt: 1.2 | Định hình chính quyền thứ bậc: quần thần triều kiến Vua Hùng |
| `k103` | 1 | 8.8 | 13.5 | `Portrait` | `can` | `day-vao` | `trieu-dinh` | who: `hungVuong`, name: "Vua Hùng", role: "Đứng đầu nhà nước", nameAt: 0.8, side: "left", faces: `[{at: 1.8, face: "Solemn"}]`, others: `[{who: "lacHau"}, {who: "lacTuong"}]` | Cận cảnh Vua Hùng: nhấn mạnh quyền lực tối cao về quân sự và tế lễ |
| `k104` | 1 | 13.5 | 20.8 | `Cards` | `trung` | `day-vao` | `trieu-dinh` | people: `[{slot: 1, who: "hungVuong", name: "Vua Hùng", role: "Đứng đầu", appearAt: 0.2}, {slot: 0, who: "lacHau", name: "Lạc hầu", role: "việc văn", appearAt: 1.2}, {slot: 2, who: "lacTuong", name: "Lạc tướng", role: "việc võ", appearAt: 2.5}]` | Bộ máy tam đầu chế: Vua Hùng ở giữa, Lạc hầu văn quan bên trái, Lạc tướng võ quan bên phải |
| `k105` | 2 | 20.8 | 27.5 | `Cards` | `trung` | `day-vao` | `san-chau-chieu` | people: `[{slot: 0, who: "quanLang", name: "Quan lang", role: "Con trai vua", appearAt: 0.3}, {slot: 2, who: "myNuong", name: "Mỵ nương", role: "Con gái vua", appearAt: 1.6}]` | Con trai là Quan lang, con gái là Mỵ nương: giới thiệu thế hệ kế tục |
| `k106` | 2 | 27.5 | 34.5 | `Portrait` | `can` | `day-vao` | `san-chau-chieu` | who: `quanLang`, name: "Quan lang", role: "Thế tập", nameAt: 0.5, side: "right", co: "can", faces: `[{at: 1.5, face: "Driven"}]`, others: `[{who: "hungVuong"}]` | Thế tập cha truyền con nối: cận cảnh Quan lang tiếp bước vua cha |
| `k107` | 2 | 34.5 | 42.0 | `Crowd` | `toan` | `keo-ra` | `san-chau-chieu` | people: `["lacHau", "lacTuong", "dongSonNam"]`, leader: `{who: "hungVuong", name: "Vua Hùng"}`, action: `reo`, actionAt: 1.0 | Kết cảnh: kéo máy ra toàn cảnh triều đình hưng thịnh vững bền |

*Cảnh 1 Metrics Check*:
- Tổng số khung: 7 khung. Thời lượng $42.0\text{s}$. Khung bắt đầu $0.0\text{s}$, kết thúc $42.0\text{s}$.
- Khung cận/đặc tả: 2/7 khung (`k103`, `k106`) = $28.6\%$ ($\ge 25\%$, đạt chuẩn).
- Không có khung nào $> 12\text{s}$ đứng máy. Độ dài trung bình: $6.0\text{s}$.
- Xen kẽ cỡ cảnh: `toan` $\to$ `trung` $\to$ `can` $\to$ `trung` $\to$ `trung` $\to$ `can` $\to$ `toan` (tối đa 2 cỡ liền nhau, không bao giờ tới 4).
- Địa điểm: biến thể chiều (`san-chau-chieu`) ở nửa sau phản ánh bước chuyển thời gian.

---

#### Cảnh 2: `muoi-lam-bo-va-lang-cha` (Tổng thời lượng: $44.0\text{s}$ = 1320 frames)
| ID | Cue | Từ (s) | Đến (s) | Mẫu | Cỡ | Máy | Địa điểm | Nhân vật / Props | Lý do nghệ thuật |
|---|---|---|---|---|---|---|---|---|---|
| `k201` | 0 | 0.0 | 8.5 | `MapShot` | `toan` | `day-vao` | - | bbox: `[[103.5, 17.5], [108.5, 23.0]]`, title: "15 bộ Văn Lang", note: "Vị trí phỏng đoán theo sử cũ", markers: `[{at: 1.2, lonlat: [105.85, 21.03], label: "Giao Chỉ"}, {at: 2.4, lonlat: [105.5, 21.2], label: "Chu Diên"}, {at: 3.6, lonlat: [106.1, 21.15], label: "Vũ Ninh"}, {at: 4.8, lonlat: [105.65, 18.8], label: "Hoài Hoan"}, {at: 6.0, lonlat: [105.78, 19.8], label: "Cửu Chân"}]` | Bản đồ 15 bộ Văn Lang: 5 địa danh lần lượt nhấp nháy xuất hiện khớp lời đọc |
| `k202` | 1 | 8.5 | 13.5 | `Cards` | `trung` | `day-vao` | `lang-cha` | people: `[{slot: 0, who: "lacTuong", name: "Lạc tướng", role: "Trị vì ở mỗi bộ", appearAt: 0.3}, {slot: 2, who: "boChinh", name: "Bồ chính", role: "Già làng cai quản", appearAt: 2.0}]` | Phân cấp quản lý: Lạc tướng cấp bộ đối chiếu Bồ chính cấp làng chạ |
| `k203` | 1 | 13.5 | 19.0 | `Portrait` | `can` | `day-vao` | `lang-cha` | who: `boChinh`, name: "Bồ chính", role: "Già làng", nameAt: 0.6, side: "left", co: "can", faces: `[{at: 1.5, face: "OldAged"}]`, others: `[{who: "dongSonNam"}]` | Cận cảnh già làng Bồ chính: người trực tiếp cai quản công xã làng chạ |
| `k204` | 2 | 19.0 | 25.0 | `Establishing` | `toan` | `lia-trai` | `dong-ruong` | place: `ruong-lua`, name: "Làng chạ", sub: "Canh tác", nameAt: 0.5, walkers: `[{who: "dongSonNam", at: 0.2}, {who: "dongSonNu", from: "phai", at: 1.0}]` | Chuyển cảnh sang không gian nông thôn: ruộng lúa bát ngát, dân làng đi làm đồng |
| `k205` | 2 | 25.0 | 33.5 | `Crowd` | `trung` | `day-vao` | `dong-ruong` | people: `["dongSonNam", "dongSonNu"]`, leader: `{who: "boChinh", name: "Bồ chính"}`, action: `cui`, actionAt: 1.0 | Công xã nông thôn bền chặt: người dân cùng nhau canh tác trên ruộng đất chung |
| `k206` | 2 | 33.5 | 44.0 | `Portrait` | `can` | `day-vao` | `dong-ruong` | who: `dongSonNam`, name: "Người dân", role: "Cùng nhau canh tác", nameAt: 0.8, side: "left", co: "can", faces: `[{at: 2.5, face: "Smile"}]`, others: `[{who: "dongSonNu"}, {who: "boChinh"}]` | Cận cảnh nụ cười người nông dân Lạc Việt: sức sống trường tồn của công xã |

*Cảnh 2 Metrics Check*:
- Tổng số khung: 6 khung. Thời lượng $44.0\text{s}$. Khung bắt đầu $0.0\text{s}$, kết thúc $44.0\text{s}$.
- Khung cận/đặc tả: 2/6 khung (`k203`, `k206`) = $33.3\%$ ($\ge 25\%$, đạt chuẩn).
- Không có khung nào $> 12\text{s}$ đứng máy.
- Xen kẽ cỡ cảnh: `toan` $\to$ `trung` $\to$ `can` $\to$ `toan` $\to$ `trung` $\to$ `can` (nhịp điệu hoàn hảo, luân chuyển cỡ cảnh mượt mà).
- Địa điểm: Chuyển dịch không gian logic từ Toàn quốc (Bản đồ) $\to$ Cơ sở (Nhà sàn làng chạ) $\to$ Đời sống cộng đồng (Ruộng lúa).

---

## 5. Verification Method

To independently verify the validity of these directing and costume recommendations:

1. **Verify Costume Existence**:
   ```bash
   node -e "
     const fs = require('fs');
     const src = fs.readFileSync('src/kit/characters/bust/costumes.ts', 'utf8');
     const list = ['hungVuong', 'lacHau', 'lacTuong', 'quanLang', 'myNuong', 'boChinh', 'dongSonNam', 'dongSonNu'];
     list.forEach(c => console.log(c, src.includes(c + ':') ? '✔ FOUND' : '✖ MISSING'));
   "
   ```
2. **Verify Plan Gate Validator**:
   Save the blueprint as `src/videos/thu-khung-d/phan-canh.json` and run:
   ```bash
   npm run kiem-phan-canh -- thu-khung-d
   ```
   *Expected result*: `✔ Qua cổng` with 0 fatal errors (`✖`), $\ge 25\%$ cận/đặc tả, no frame overlap, and no unapproved words/dates.
3. **Verify Motion and Visual Rhythm**:
   After assembly and rendering:
   ```bash
   npm run soat-hinh -- thu-khung-d
   ```
   *Expected result*:
   - 0 segments of stillness $\ge 6\text{s}$.
   - Median motion $\ge 1.5$.
   - Opening `out/thu-khung-d/nhap/soat-16.png` confirms clear alternation of wide shots, communal compositions, and expressive character portraits.
