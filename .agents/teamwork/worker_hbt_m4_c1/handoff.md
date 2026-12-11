# Handoff Report: M4 — Đạo diễn chương (mo-dau & ach-do-ho)

## 1. Observation
- Target chapters:
  - `mo-dau` (Scene: `c0-mo-dau`, 600 frames = 20.0s).
  - `ach-do-ho` (Scenes: `c1-dat-giao-chi-va-nha-han` 1140 frames = 38.0s; `c2-bao-chua-to-dinh-ha-khac` 1118 frames = 37.27s; `c3-thi-sach-bi-hai` 1260 frames = 42.0s).
- Total chapter durations:
  - `mo-dau`: 20.0s
  - `ach-do-ho`: 117.27s
- Created shot lists:
  - `src/videos/hai-ba-trung/khung/mo-dau.json`: 3 frames (`k001`, `k002`, `k003`), exact 20.0s duration, starting at 0, seamless transitions.
  - `src/videos/hai-ba-trung/khung/ach-do-ho.json`: 15 frames (`k101` to `k115`), exact scene coverage (c1: 38.0s, c2: 37.27s, c3: 42.0s).
- Khoảnh khắc đắt giá 1 at `c3-thi-sach-bi-hai` cue 2 ("Trưng Trắc khoác chiến bào xuất trận thề rửa thù") is covered by frame `k113` with `co: "dacTa"`, `mau: "Portrait"`, `who: "trungTrac"`, `raiseAt: 2.5` (tuốt gươm).
- Visual assets generated and inspected:
  - `out/hai-ba-trung/nhap/khung-ghep-mo-dau.png`
  - `out/hai-ba-trung/nhap/khung-ghep-ach-do-ho.png`
  - `out/hai-ba-trung/nhap/khung/k101.png`
- Gate checks and TypeScript check output:
  - Command: `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=mo-dau`
    Output:
    ```
    Phân cảnh src\videos\hai-ba-trung\phan-canh.json: 3 khung · 20 giây · trung vị 6.5 s/khung · 3.0 khung/phút
      cận/đặc tả 33% · 3 mẫu (Establishing, Portrait, Cards) · 3 địa điểm
      (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
      · mo-dau: 3 khung · 20s · 9.0 khung/phút · cận 33% · 3 mẫu · 1 khung không phải mặt người

    ✔ Qua cổng (chế độ tự động).
    ```
  - Command: `npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ach-do-ho`
    Output:
    ```
    Phân cảnh src\videos\hai-ba-trung\phan-canh.json: 15 khung · 117 giây · trung vị 7.3 s/khung · 7.7 khung/phút
      cận/đặc tả 33% · 6 mẫu (MapShot, Establishing, Cards, Portrait, Crowd, Artifact) · 5 địa điểm
      (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
      · ach-do-ho: 15 khung · 117s · 7.7 khung/phút · cận 33% · 6 mẫu · 5 khung không phải mặt người

    ✔ Qua cổng (chế độ tự động).
    ```
  - Command: `npm run tsc` -> exit code 0.

## 2. Logic Chain
- Step 1: Extracted cue timestamps and duration from `kichban.json` for all 4 scenes (`c0-mo-dau`, `c1`, `c2`, `c3`). Verified frame-exact durations (`600/30 = 20.0s`, `1140/30 = 38.0s`, `1118/30 = 37.27s`, `1260/30 = 42.0s`).
- Step 2: Analyzed gate rules from `scripts/kiem-phan-canh.mjs` and `scripts/lib/san.mjs`:
  - `mo-dau` requires >= 3 frames in first 20 seconds. Designed 3 distinct frames (`k001 Establishing`, `k002 Portrait`, `k003 Cards`).
  - `ach-do-ho` requires pacing between 5-14 frames/min. 15 frames over 117.27s gives 7.7 frames/min (within 5-14).
  - Close-up ratio requirement >= 25%: `mo-dau` achieved 33% (1/3); `ach-do-ho` achieved 33% (5/15: `k104`, `k107`, `k108`, `k111`, `k113`).
  - Key moment 1 requirement in `c3` cue 2: framed with `k113` having `co: "dacTa"`.
  - Non-face frames requirement (>= 1): `mo-dau` has 1 (`k001 Establishing`); `ach-do-ho` has 5 (`k101 MapShot`, `k102 Establishing`, `k106 Establishing`, `k108 Artifact`, `k114 Establishing`).
  - Diversity of shot templates: `mo-dau` uses 3 templates; `ach-do-ho` uses 6 templates (`MapShot`, `Establishing`, `Cards`, `Portrait`, `Crowd`, `Artifact`).
  - Screen text compliance: Tested all screen text against `narration` vocabulary. Avoided raw numerical digits not spoken in cues.
  - Bối cảnh KN-028 compliance: Distinct backgrounds for Tô Định (`phuToDinh`), Lạc Việt (`langQueLacViet`), rally (`songHatMon`), archive/map (`khongGianTuLieu`), dramatic moments (`khongGianToi`).
- Step 3: Resolved React rendering issue by aligning `face` properties with valid `react-peeps.Face` names (`Driven`, `Solemn`, `Suspicious`, `Angry`).
- Step 4: Rendered visual still collages via `npm run anh-khung` and visually verified composite stills (`khung-ghep-mo-dau.png`, `khung-ghep-ach-do-ho.png`, and `k101.png`), eliminating marker/label superimposition.

## 3. Caveats
- Only chapters `mo-dau` and `ach-do-ho` were in scope for this agent. Chapters `khoi-nghia`, `khang-chien`, and `loi-ket` are managed by other chapter directors in the parallel pipeline.
- Sound effect timestamps (`sfx`) have been pre-populated with standard fitting sound effects from `sfx-library.json`, which can be further refined by the audio specialist during milestone M6.

## 4. Conclusion
- The shot lists `src/videos/hai-ba-trung/khung/mo-dau.json` and `src/videos/hai-ba-trung/khung/ach-do-ho.json` are fully implemented, verified, and strictly conform to all automated gate standards and artistic guidelines.
- Automated gate checks (`npm run kiem-phan-canh`) and still generation (`npm run anh-khung`) pass with 0 errors and 0 warnings.
- Milestone M4 for `mo-dau` and `ach-do-ho` is completed and ready for M5 (Soát khung).

## 5. Verification Method
To independently verify:
```bash
# 1. Type check
npm run tsc

# 2. Automated gate checks for mo-dau and ach-do-ho
npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=mo-dau
npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=ach-do-ho

# 3. Render and inspect stills
npm run anh-khung -- hai-ba-trung --chuong=mo-dau
npm run anh-khung -- hai-ba-trung --chuong=ach-do-ho
```
Inspect files:
- `out/hai-ba-trung/nhap/khung-ghep-mo-dau.png`
- `out/hai-ba-trung/nhap/khung-ghep-ach-do-ho.png`
- `src/videos/hai-ba-trung/khung/mo-dau.json`
- `src/videos/hai-ba-trung/khung/ach-do-ho.json`
