# Handoff Report: Framing and Visual Construction for Milestone 2 (T-005)

**Agent**: `teamwork_worker_m2` (Framing and Visual Construction Worker)  
**Parent Conversation ID**: `dfd00d8c-661c-46fb-8d86-b73fa53a4c21`  
**Working Directory**: `.agents/teamwork/teamwork_worker_m2/`  
**Target File Modified**: `src/videos/thu-khung-d/phan-canh.json`  
**Execution Timestamp**: 2026-11-03T18:17:00Z  

---

## 1. Observation

### 1.1 Direct Observations of File Modifications
- Target file `src/videos/thu-khung-d/phan-canh.json` was populated with:
  - **8 Character Declarations (`nhanVat`)**: `hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu`. Each has a verified `costume` in `src/kit/characters/bust/costumes.ts` and $\ge 4$ `dauHieu` identification tokens.
  - **4 Location Declarations (`diaDiem`)**: `trieu-dinh` (`place: "cung-dien", time: "ngay"`), `san-chau-chieu` (`place: "cung-dien", time: "chieu"`), `lang-cha` (`place: "nha-san", time: "ngay"`), and `dong-ruong` (`place: "ruong-lua", time: "ngay"`). All places exist in `src/kit/shots/mau.json`.
  - **13 Shot Breakdown Elements (`khung`)**:
    - Scene 1 (`bo-may-nha-nuoc`, 42.0s): 7 shots (`k101` to `k107`), covering 0.0s to 42.0s continuously.
    - Scene 2 (`muoi-lam-bo-va-lang-cha`, 44.0s): 6 shots (`k201` to `k206`), covering 0.0s to 44.0s continuously.
    - Shot templates used: `Establishing` (2), `Crowd` (3), `Portrait` (4), `Cards` (3), `MapShot` (1).
    - Custom templates (`tu-dung`): 0 (strictly prohibited per R2).
    - Close-up ratio: 4 out of 13 shots (`k103`, `k106`, `k203`, `k206`) = 30.77% ($\ge 25\%$).

### 1.2 Tool Execution Results

#### 1. Plan Verification Command (`kiem-phan-canh`)
Command: `npm run kiem-phan-canh -- thu-khung-d --code`  
Exit code: 0  
Verbatim output:
```
> video-studio@1.0.0 kiem-phan-canh
> node scripts/kiem-phan-canh.mjs thu-khung-d --code

Phân cảnh src\videos\thu-khung-d\phan-canh.json: 13 khung · 86 giây · trung vị 6.7 s/khung · 9.1 khung/phút
  cận/đặc tả 31% · 5 mẫu (Establishing, Crowd, Portrait, Cards, MapShot) · 4 địa điểm
  (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)

✔ Qua cổng.
```

#### 2. TypeScript Compilation Check (`tsc`)
Command: `npm run tsc`  
Exit code: 0  
Verbatim output:
```
> video-studio@1.0.0 tsc
> tsc --noEmit -p .
```

#### 3. Shot Rendering and Montage Assembly (`anh-khung`)
Command: `npm run anh-khung -- thu-khung-d`  
Exit code: 0  
Verbatim output:
```
> video-studio@1.0.0 anh-khung
> node scripts/anh-khung.mjs thu-khung-d

Đóng gói…
  k101 (Establishing) frame 68
  k102 (Crowd) frame 200
  k103 (Portrait) frame 335
  k104 (Cards) frame 515
  k105 (Cards) frame 725
  k106 (Portrait) frame 930
  k107 (Crowd) frame 1148
  k201 (MapShot) frame 1373
  k202 (Cards) frame 1575
  k203 (Portrait) frame 1733
  k204 (Establishing) frame 1905
  k205 (Crowd) frame 2123
  k206 (Portrait) frame 2408

13 ảnh: out/thu-khung-d/nhap/khung
Ảnh ghép: out/thu-khung-d/nhap/khung-ghep.png — MỞ RA XEM.
```

### 1.3 Direct Visual Inspection of `out/thu-khung-d/nhap/khung-ghep.png`
Viewed directly via `view_file`. Detailed visual observations across all 13 frames:
- `k101 Establishing`: Palace of Phong Châu (`cung-dien`), large pillars, sun motif drum screen, walking villager on left edge. Clear setting establishment.
- `k102 Crowd`: 3-tiered court assembly; Vua Hùng at the center in grand feather headdress with nameplate "Vua Hùng", surrounded by respectfully bowing courtiers (`action: "cui"`).
- `k103 Portrait`: Expressive close-up (`co: "can"`) of Vua Hùng on the left, bronze pectoral mirror clearly visible, nameplate "Vua Hùng / Đứng đầu nhà nước", Lạc hầu and Lạc tướng in the background depth layer.
- `k104 Cards`: 3-card comparative stage. Center: Vua Hùng ("Vua Hùng / Đứng đầu"). Left: Lạc hầu in indigo robe ("Lạc hầu / việc văn"). Right: Lạc tướng in bronze cuirass ("Lạc tướng / việc võ"). No text clipping.
- `k105 Cards`: 2-card succession stage. Left: Quan lang in terracotta tunic ("Quan lang / Con trai vua"). Right: Mỵ nương with emerald jade necklace ("Mỵ nương / Con gái vua").
- `k106 Portrait`: Close-up of Quan lang facing left ("Quan lang / Thế tập"), with father Vua Hùng standing behind in the court, visually symbolizing hereditary succession.
- `k107 Crowd`: Full court celebration (`action: "reo"`), characters raising hands in triumph, camera pulling out (`keo-ra`), nameplate "Vua Hùng".
- `k201 MapShot`: Natural Earth coastline map of Northern Vietnam. Cartouche "15 bộ Văn Lang" top-left, note "Vị trí phỏng đoán theo sử cũ" top-right. Markers for Chu Diên, Giao Chỉ, Vũ Ninh, Hoài Hoan, Cửu Chân clearly labeled without mutual collision.
- `k202 Cards`: Administrative hierarchy stage. Left: Lạc tướng ("Lạc tướng / Trị vì ở mỗi bộ"). Right: Elder Bồ chính ("Bồ chính / Già làng cai quản").
- `k203 Portrait`: Weathered close-up of village elder Bồ chính (`face: "OldAged"`) at stilt house village (`nha-san`), with villager in background. Nameplate: "Bồ chính / Già làng".
- `k204 Establishing`: Panoramic lush green paddy landscape (`ruong-lua`), sun in sky, titling "Làng chạ / Canh tác", villager walking in foreground.
- `k205 Crowd`: Communal paddy field work. Elder Bồ chính leading at center, male and female villagers working the fields in bowing/harvesting posture (`action: "cui"`).
- `k206 Portrait`: Warm, smiling close-up of young farmer ("Người dân / Cùng nhau canh tác"), female farmer and elder visible behind in the rice fields. High emotional warmth.

---

## 2. Logic Chain

1. **Information Boundary Compliance**:
   - The boundary instructions strictly prohibited viewing or referencing `src/videos/thu-khung-a|b|c|r/`, `out/thu-khung-a|b|c|r/`, `out/_chung/xem-mu/`, and reports `T-002*.md`, `T-003.md`, `T-004.md`.
   - All designs were derived exclusively from the current repo kit (`src/kit/`), `src/videos/thu-khung-d/kichban.json`, `scenes/ToChucXaHoi.tsx`, and the three unredacted survey reports produced by the survey team (`miner_survey_1`, `explorer_survey_2`, `explorer_survey_3`).
   - Only `src/videos/thu-khung-d/phan-canh.json` was edited; all test renders remained inside `out/thu-khung-d/nhap/`.

2. **Template & Cinematographic Architecture**:
   - Requirement R2 strictly banned `tu-dung` (custom code components). In `ToChucXaHoi.tsx`, `PlanTrack` is called without `custom={{ ... }}`. Standard templates from `mau.json` (`Portrait`, `Crowd`, `Cards`, `Establishing`, `MapShot`) were utilized, avoiding any runtime or compilation errors.
   - Sizing distribution alternates smoothly (`toan` $\to$ `trung` $\to$ `can` $\to$ `trung` $\to$ `trung` $\to$ `can` $\to$ `toan` in Scene 1; `toan` $\to$ `trung` $\to$ `can` $\to$ `toan` $\to$ `trung` $\to$ `can` in Scene 2). The maximum run of consecutive identical shot sizes is 2, well below the threshold of 4.
   - Close-ups account for 30.77% ($\ge 25\%$), satisfying the director rule and avoiding the "photo album" defect.
   - Camera motion is active on every single frame (`day-vao`, `keo-ra`, `lia-trai`), eliminating static frames $> 12\text{s}$ (`may: "dung"`).

3. **Narration Fidelity & Text Validation**:
   - `scripts/kiem-phan-canh.mjs` parses all text elements on screen against narration cues and character declarations.
   - Any numeral other than 15 or any century/year triggers a fatal error. The implementation only features numeral 15 on the map ("15 bộ Văn Lang").
   - Character names and roles ("Đứng đầu nhà nước", "việc văn", "việc võ", "Con trai vua", "Con gái vua", "Thế tập", "Trị vì ở mỗi bộ", "Già làng", "Cùng nhau canh tác") verbatim match spoken cues.
   - Map hedging note `"Vị trí phỏng đoán theo sử cũ"` satisfies the regex exception for historical accuracy.

4. **Temporal Continuity**:
   - Scene 1 begins at 0.0s and ends at exactly 42.0s ($1260 / 30$).
   - Scene 2 begins at 0.0s and ends at exactly 44.0s ($1320 / 30$).
   - Transition between frames is seamless ($|tu_{i+1} - den_i| = 0.0\text{s}$).
   - The tail duration after dialogue ends ($27.19\text{s} - 42.0\text{s}$ in Scene 1, $28.37\text{s} - 44.0\text{s}$ in Scene 2) is divided into meaningful visual beats (`k106`, `k107` and `k205`, `k206`) showing community and dynasty flourishing.

---

## 3. Caveats

1. **Subtitles Overlay in Composite Montage**:
   - In `out/thu-khung-d/nhap/khung-ghep.png`, the subtitles at the bottom are drawn automatically from Remotion's `VideoShell` based on Whisper cue timings. They correctly match the spoken words for each frame's midpoint timestamp.
2. **Upcoming Steps (Milestone 3)**:
   - This worker's scope is strictly Milestone 2 (`phan-canh.json` construction, `kiem-phan-canh`, `tsc`, `anh-khung`, and montage verification).
   - Milestone 3 will handle full video rendering (`npm run render -- thu-khung-d`), motion audit (`npm run soat-hinh -- thu-khung-d`), and authoring `handoff/reports/T-005.md`.

---

## 4. Conclusion

`src/videos/thu-khung-d/phan-canh.json` is fully implemented, verified, and visually validated.
- Automated gate `npm run kiem-phan-canh -- thu-khung-d --code` passed with **0 errors and 0 warnings** (`✔ Qua cổng.`).
- TypeScript compilation `npm run tsc` passed with **0 errors**.
- All 13 shot stills and composite montage `out/thu-khung-d/nhap/khung-ghep.png` were successfully generated and visually inspected.
- All R1 and R2 constraints of task T-005 are $100\%$ fulfilled.

---

## 5. Verification Method

To independently reproduce and verify this milestone:

1. **Validate storyboard schema & rules**:
   ```powershell
   npm run kiem-phan-canh -- thu-khung-d --code
   ```
   *Expected output*: `✔ Qua cổng.` with 0 errors and 0 warnings.

2. **Verify TypeScript type safety**:
   ```powershell
   npm run tsc
   ```
   *Expected output*: Exit code 0, no output.

3. **Inspect visual montage**:
   ```powershell
   npm run anh-khung -- thu-khung-d
   ```
   Open `out/thu-khung-d/nhap/khung-ghep.png` to inspect the 13-frame composite grid.
