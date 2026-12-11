# Review and Adversarial Verification Report: Milestone 3 (Task T-005)

**Reviewer**: `teamwork_reviewer_2` (Specification and Machine Gate Reviewer & Adversarial Critic)  
**Target Work Product**: `src/videos/thu-khung-d/phan-canh.json`  
**Verdict**: **APPROVE**

---

## 1. Observation

Direct observations obtained during independent verification on 2026-11-03:

1. **Automated Gate Execution**:
   - Command: `npm run kiem-phan-canh -- thu-khung-d --code`
   - Exit code: `0`
   - Verbatim stdout:
     ```text
     > video-studio@1.0.0 kiem-phan-canh
     > node scripts/kiem-phan-canh.mjs thu-khung-d --code

     Phân cảnh src\videos\thu-khung-d\phan-canh.json: 13 khung · 86 giây · trung vị 6.7 s/khung · 9.1 khung/phút
       cận/đặc tả 31% · 5 mẫu (Establishing, Crowd, Portrait, Cards, MapShot) · 4 địa điểm
       (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)

     ✔ Qua cổng.
     ```

2. **TypeScript Compilation**:
   - Command: `npm run tsc`
   - Exit code: `0`
   - Verbatim stdout:
     ```text
     > video-studio@1.0.0 tsc
     > tsc --noEmit -p .
     ```

3. **Frame Timing & Coverage**:
   - Scene 1 (`bo-may-nha-nuoc`):
     - Expected duration: 42.0s (`durationInFrames: 1260` at 30 fps in `src/videos/thu-khung-d/kichban.json:34`).
     - Frame coverage: 7 frames (`k101` to `k107` in `src/videos/thu-khung-d/phan-canh.json:71-208`).
     - Start: `k101.tu = 0.0`
     - Transitions:
       - `k101.den = 4.5` -> `k102.tu = 4.5` (delta: 0.00s)
       - `k102.den = 8.8` -> `k103.tu = 8.8` (delta: 0.00s)
       - `k103.den = 13.5` -> `k104.tu = 13.5` (delta: 0.00s)
       - `k104.den = 20.8` -> `k105.tu = 20.8` (delta: 0.00s)
       - `k105.den = 27.5` -> `k106.tu = 27.5` (delta: 0.00s)
       - `k106.den = 34.5` -> `k107.tu = 34.5` (delta: 0.00s)
     - End: `k107.den = 42.0` (matches exactly 42.0s).
   - Scene 2 (`muoi-lam-bo-va-lang-cha`):
     - Expected duration: 44.0s (`durationInFrames: 1320` at 30 fps in `src/videos/thu-khung-d/kichban.json:547`).
     - Frame coverage: 6 frames (`k201` to `k206` in `src/videos/thu-khung-d/phan-canh.json:210-334`).
     - Start: `k201.tu = 0.0`
     - Transitions:
       - `k201.den = 8.5` -> `k202.tu = 8.5` (delta: 0.00s)
       - `k202.den = 13.5` -> `k203.tu = 13.5` (delta: 0.00s)
       - `k203.den = 19.0` -> `k204.tu = 19.0` (delta: 0.00s)
       - `k204.den = 25.0` -> `k205.tu = 25.0` (delta: 0.00s)
       - `k205.den = 33.5` -> `k206.tu = 33.5` (delta: 0.00s)
     - End: `k206.den = 44.0` (matches exactly 44.0s).
   - All 6 cues across both scenes are fully covered by at least 1 frame with zero gaps or overlaps.

4. **Text Fidelity**:
   - All on-screen text elements in `props` were extracted and checked against `narration` in `src/videos/thu-khung-d/kichban.json`:
     - Names/roles: "Vua Hùng", "Đứng đầu nhà nước", "Lạc hầu", "việc văn", "Lạc tướng", "việc võ", "Quan lang", "Con trai vua", "Mỵ nương", "Con gái vua", "Thế tập", "Trị vì ở mỗi bộ", "Bồ chính", "Già làng cai quản", "Già làng", "Làng chạ", "Canh tác", "Người dân", "Cùng nhau canh tác".
     - Map labels: "Giao Chỉ", "Chu Diên", "Vũ Ninh", "Hoài Hoan", "Cửu Chân".
     - Map note: "Vị trí phỏng đoán theo sử cũ" (contains hedge phrase per `scripts/kiem-phan-canh.mjs:116`).
     - Map title: "15 bộ Văn Lang".
   - Unmentioned numbers: 0 (the only number is 15 in "15 bộ Văn Lang", which is explicitly in cue 0 text: `"vua Hùng chia cả nước làm 15 bộ"`).
   - Dates/Centuries: 0 (no dates, no `thế kỷ`, no `2879 TCN`).

5. **Character Schema**:
   - Declared characters in `phan-canh.json:2-51`: Exactly 8 characters (`hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu`).
   - All 8 costumes are defined in `src/kit/characters/bust/costumes.ts`:
     - `hungVuong` (lines 121-130)
     - `lacHau` (lines 131-139)
     - `lacTuong` (lines 140-149)
     - `quanLang` (lines 160-168)
     - `myNuong` (lines 150-159)
     - `boChinh` (lines 169-176)
     - `dongSonNam` (lines 83-91)
     - `dongSonNu` (lines 92-100)
   - Identification tokens (`dauHieu`): Exactly 4 tokens for each character (requirement: $\ge 2$).

6. **Shot Sizing**:
   - Total frames: 13.
   - Close-up / Macro shots (`can` / `dacTa`): 4 frames (`k103`, `k106`, `k203`, `k206`) = 30.77% (requirement: $\ge 25\%$).
   - Run length: Maximum consecutive frames of the same shot size is 2 (`k104`-`k105` are `trung`, `k107`-`k201` are `toan`). No run of 4 consecutive identical sizes exists.

7. **Camera Motion & Stillness**:
   - Frame durations: range from 4.3s to 10.5s.
   - Maximum frame duration: 10.5s (`k206`).
   - Static camera (`may: "dung"`): 0 frames (all frames utilize dynamic motion: `day-vao`, `keo-ra`, or `lia-trai`).
   - No frame exceeds 12s.

8. **Integrity & Visual Render Verification**:
   - Inspected `src/videos/thu-khung-d/index.tsx` and `scenes/ToChucXaHoi.tsx`: Authentic `PlanTrack` implementation directly consuming `phan-canh.json`.
   - Remotion still test renders:
     - `npx remotion still Video-thu-khung-d out/thu-khung-d/nhap/test-k101.png --frame=60`: Rendered successfully.
     - `npx remotion still Video-thu-khung-d out/thu-khung-d/nhap/test-k103.png --frame=300`: Rendered successfully (Vua Hùng portrait + lower-third banner).
     - `npx remotion still Video-thu-khung-d out/thu-khung-d/nhap/test-k201.png --frame=1400`: Rendered successfully (Map with 15 bộ title, markers, pulses).

---

## 2. Logic Chain

1. **Observation 1 & 2 -> Machine Gate Compliance**:
   - Both `npm run kiem-phan-canh -- thu-khung-d --code` and `npm run tsc` exited with code 0.
   - `kiem-phan-canh.mjs` confirmed: zero structural errors, zero warnings left unaddressed, 31% close-up ratio, all shots declared in `mau.json`, all places declared in `mau.places`, and code references in `scenes/ToChucXaHoi.tsx` matching `canh` IDs.

2. **Observation 3 -> Seamless Timeline Continuity**:
   - Each transition from frame $i$ to $i+1$ has $(b.tu - a.den) = 0.00s$.
   - At 30 fps, every second offset is a decimal multiple of 0.1s, yielding exact integer frame values ($tu \times 30 \in \mathbb{Z}$).
   - Both scenes begin at $0.0s$ and end at exactly $42.0s$ (1260 frames) and $44.0s$ (1320 frames) respectively, ensuring zero frame dropping, zero blank screen flashes, and zero duration drift.

3. **Observation 4 -> Text Fidelity and Historical Caution**:
   - There are no fabricated centuries (`thế kỷ`), dates (`2879 TCN`), or invented statistics.
   - The single numeral present on screen is the allowed 15 on the map shot (`k201`), which matches verbatim narration in cue 0.
   - The map includes the hedge label `"Vị trí phỏng đoán theo sử cũ"`, adhering to historical accuracy principles.

4. **Observation 5 -> Character Schema Integrity**:
   - All 8 characters have costumes strictly present in `costumes.ts`.
   - Each character contains 4 concrete identification tokens in `dauHieu`, exceeding the minimum requirement of 2.

5. **Observation 6 & 7 -> Visual Rhythm & Dynamics**:
   - A close-up ratio of 30.77% satisfies the $\ge 25\%$ threshold, preventing the flat wide-shot monotony seen in early drafts.
   - No run of identical shot sizes reaches 3 or 4, ensuring visual variety.
   - Zero frames use static camera (`may: "dung"`), and all shot durations remain strictly $\le 10.5s$ ($< 12.0s$), eliminating static slide syndrome.

6. **Observation 8 -> Anti-Cheating & Integrity Assurance**:
   - Code inspections and independent still renders proved that `phan-canh.json` is genuinely wired into Remotion via `PlanTrack` without facade mocks or hardcoded test bypasses.

**Conclusion**: All technical specifications and machine gates are 100% satisfied with high execution quality.

---

## 3. Caveats

- **Scope boundary**: This review evaluated the specification, machine gates, character schema, and structural constraints of `phan-canh.json` and its rendering pipeline. Full video audio stem mixing dB balance (`npm run mix`) and complete end-to-end MP4 compilation are covered under the sibling review/render role.
- **Forbidden boundaries strictly observed**: No forbidden directories or reports (`thu-khung-a|b|c|r`, `T-002*.md`, `T-003.md`, `T-004.md`, `out/_chung/xem-mu/`) were read or accessed.

---

## 4. Conclusion

**Verdict: APPROVE**

`src/videos/thu-khung-d/phan-canh.json` passes all machine gates and technical constraints cleanly without errors or warnings. Integrity verification confirmed authentic, non-facade implementation.

---

## 5. Verification Method

To independently reproduce this verification:

1. **Run machine gate validation**:
   ```bash
   npm run kiem-phan-canh -- thu-khung-d --code
   ```
   *Expected outcome*: Exits with code 0, outputs `✔ Qua cổng`.

2. **Run TypeScript check**:
   ```bash
   npm run tsc
   ```
   *Expected outcome*: Exits with code 0, zero diagnostic errors.

3. **Run custom programmatic verification script**:
   ```bash
   node .agents/teamwork/teamwork_reviewer_2/verify_checks.mjs
   ```
   *Expected outcome*: Exits with code 0, confirms 8 characters, seamless 42s/44s coverage, 30.8% close-up ratio, max run length 2, max shot duration 10.5s, 0 unmentioned numbers.

4. **Test frame rendering via Remotion**:
   ```bash
   npx remotion still Video-thu-khung-d out/thu-khung-d/nhap/test-k103.png --frame=300
   npx remotion still Video-thu-khung-d out/thu-khung-d/nhap/test-k201.png --frame=1400
   ```
   *Expected outcome*: Generates visual PNG stills exhibiting valid composition, typography, and props.
