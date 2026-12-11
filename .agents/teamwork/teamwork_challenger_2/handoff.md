# Handoff Report: Asset, Costume, and Prop Verification for Milestone 3 (T-005)

**Agent**: `teamwork_challenger_2`  
**Role**: Empirical Challenger (critic, specialist)  
**Target**: `src/videos/thu-khung-d/phan-canh.json`  
**Verdict**: **APPROVE**  

---

## 1. Observation

### 1.1 Direct Inspection of Source & Kit Files
- **Plan File**: `src/videos/thu-khung-d/phan-canh.json` (338 lines) defines:
  - `nhanVat`: 8 characters (`hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu`).
  - `diaDiem`: 4 locations (`trieu-dinh`, `san-chau-chieu`, `lang-cha`, `dong-ruong`).
  - `khung`: 13 shots (`k101`–`k107` for scene `bo-may-nha-nuoc`, `k201`–`k206` for scene `muoi-lam-bo-va-lang-cha`).
- **Costumes Library**: `src/kit/characters/bust/costumes.ts`:
  - `hungVuong`: line 121
  - `lacHau`: line 131
  - `lacTuong`: line 140
  - `myNuong`: line 150
  - `quanLang`: line 161
  - `boChinh`: line 169
  - `dongSonNam`: line 83
  - `dongSonNu`: line 92
- **Places Library**: `src/kit/shots/mau.json`:
  - `places`: `["nha-san", "ruong-lua", "ben-song", "bo-bien", "xuong-duc", "hang", "trong-hang", "nui-nghia-linh", "cung-dien", "giay-cuon", "giay", "toi"]` (line 3).
- **MapShot Specifications**: `src/kit/shots/MapShot.tsx` & `src/kit/maps/geo.tsx`:
  - `bbox: [LonLat, LonLat]` where `LonLat = [lon, lat]`.
  - In `k201` (lines 219–228):
    ```json
    "bbox": [[103.5, 17.5], [108.5, 23.0]],
    "markers": [
      { "at": 1.2, "lonlat": [105.85, 21.03], "label": "Giao Chỉ", "side": "duoi" },
      { "at": 2.4, "lonlat": [105.5, 21.2], "label": "Chu Diên", "side": "trai" },
      { "at": 3.6, "lonlat": [106.1, 21.15], "label": "Vũ Ninh", "side": "phai" },
      { "at": 4.8, "lonlat": [105.65, 18.8], "label": "Hoài Hoan", "side": "trai" },
      { "at": 6.0, "lonlat": [105.78, 19.8], "label": "Cửu Chân", "side": "phai" }
    ]
    ```

### 1.2 Empirical Execution of Verification Tooling
Ran test script `.agents/teamwork/teamwork_challenger_2/verify-assets.mjs` via `run_command`:
```
Command exited with code 0.
REAL PLAN RESULT: 0 ERRORS, 0 WARNINGS
✔ ALL MANDATORY ASSET, COSTUME, PLACE, TIMING, AND MAP CHECKS PASSED!
Mutation Harness Result: 7/7 tests passed.
>>> FINAL VERDICT: APPROVE <<<
```

Ran project verification gates via `run_command`:
1. `npm run kiem-phan-canh -- thu-khung-d --code`:
   ```
   Phân cảnh src\videos\thu-khung-d\phan-canh.json: 13 khung · 86 giây · trung vị 6.7 s/khung · 9.1 khung/phút
     cận/đặc tả 31% · 5 mẫu (Establishing, Crowd, Portrait, Cards, MapShot) · 4 địa điểm
     (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
   ✔ Qua cổng.
   ```
2. `npm run tsc`:
   ```
   Command exited with code 0.
   ```

---

## 2. Logic Chain

1. **Character & Costume Integrity**:
   - Each of the 8 characters declared in `nhanVat` defines a `costume` key matching an exported entry in `src/kit/characters/bust/costumes.ts` (`hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu`).
   - Every character referenced across all 13 frames (`props.who`, `props.leader.who`, `props.people`, `props.others`, `props.walkers`) maps directly to one of the 8 declared characters. No undeclared identifiers or typoed character IDs exist.
   - All 8 declared characters are actively used in the shots (no orphan declarations).

2. **Place & Background Consistency**:
   - Each entry in `diaDiem` maps to a valid place in `MAU.places`:
     - `trieu-dinh` $\to$ `cung-dien`
     - `san-chau-chieu` $\to$ `cung-dien`
     - `lang-cha` $\to$ `nha-san`
     - `dong-ruong` $\to$ `ruong-lua`
   - In frames declaring both `kh.diaDiem` and `props.place` (e.g. `k101`, `k102`, `k107`, `k204`, `k205`), `props.place` matches `diaDiem[kh.diaDiem].place` without conflict.

3. **Relative Timing Offsets Boundary Adherence**:
   - Every frame satisfies $\Delta t = kh.den - kh.tu > 0$.
   - All 27 relative timing offsets (`appearAt`, `nameAt`, `actionAt`, `faces[].at`, `walkers[].at`, `markers[].at`) satisfy $0 \le \text{offset} \le \Delta t$:
     - `k101` ($\Delta t = 4.5\text{s}$): walkers at $0.5\text{s}, 1.2\text{s} \le 4.5\text{s}$.
     - `k102` ($\Delta t = 4.3\text{s}$): actionAt at $1.2\text{s} \le 4.3\text{s}$.
     - `k103` ($\Delta t = 4.7\text{s}$): nameAt at $0.8\text{s}$, face at $1.8\text{s} \le 4.7\text{s}$.
     - `k104` ($\Delta t = 7.3\text{s}$): cards appearAt at $0.2\text{s}, 1.2\text{s}, 2.5\text{s} \le 7.3\text{s}$.
     - `k105` ($\Delta t = 6.7\text{s}$): cards appearAt at $0.3\text{s}, 1.6\text{s} \le 6.7\text{s}$.
     - `k106` ($\Delta t = 7.0\text{s}$): nameAt at $0.5\text{s}$, face at $1.5\text{s} \le 7.0\text{s}$.
     - `k107` ($\Delta t = 7.5\text{s}$): actionAt at $1.0\text{s} \le 7.5\text{s}$.
     - `k201` ($\Delta t = 8.5\text{s}$): markers at $1.2\text{s}, 2.4\text{s}, 3.6\text{s}, 4.8\text{s}, 6.0\text{s} \le 8.5\text{s}$.
     - `k202` ($\Delta t = 5.0\text{s}$): cards appearAt at $0.3\text{s}, 2.0\text{s} \le 5.0\text{s}$.
     - `k203` ($\Delta t = 5.5\text{s}$): nameAt at $0.6\text{s}$, face at $1.5\text{s} \le 5.5\text{s}$.
     - `k204` ($\Delta t = 6.0\text{s}$): nameAt at $0.5\text{s}$, walkers at $0.2\text{s}, 1.0\text{s} \le 6.0\text{s}$.
     - `k205` ($\Delta t = 8.5\text{s}$): actionAt at $1.0\text{s} \le 8.5\text{s}$.
     - `k206` ($\Delta t = 10.5\text{s}$): nameAt at $0.8\text{s}$, face at $2.5\text{s} \le 10.5\text{s}$.

4. **Geographic Coordinate & Map Fidelity**:
   - `k201` `bbox: [[103.5, 17.5], [108.5, 23.0]]` accurately scopes the Northern & North-Central territory of ancient Vietnam (Red River Delta down through Thanh Hoa / Nghe An).
   - Coordinates conform to the `[longitude, latitude]` format required by `d3-geo` / `makeGeo`.
   - All 5 marker coordinates strictly lie within the bounding box:
     - Giao Chỉ ($105.85^\circ\text{E}, 21.03^\circ\text{N}$)
     - Chu Diên ($105.50^\circ\text{E}, 21.20^\circ\text{N}$)
     - Vũ Ninh ($106.10^\circ\text{E}, 21.15^\circ\text{N}$)
     - Hoài Hoan ($105.65^\circ\text{E}, 18.80^\circ\text{N}$)
     - Cửu Chân ($105.78^\circ\text{E}, 19.80^\circ\text{N}$)
   - Markers appear sequentially ($1.2\text{s} \to 2.4\text{s} \to 3.6\text{s} \to 4.8\text{s} \to 6.0\text{s}$) matching the spoken narrative order.

5. **Test Harness Soundness & Mutation Verification**:
   - The test script `verify-assets.mjs` was stress-tested with 7 distinct mutation vectors (mutating costume names, inserting ghost characters, invalid place names, out-of-range timing offsets, negative timing offsets, out-of-bounds marker coordinates, and inverted bbox coordinates).
   - In all 7 cases, the harness caught the deliberate violations, verifying that the passing verdict on the real plan is non-trivial and mathematically sound.

---

## 3. Caveats

- **Audio/Narration Alignment**: While marker and card timing offsets were checked against frame boundaries $\Delta t$, deep phoneme/word-level acoustic synchronization is evaluated by the audio specialist and other peer checkers.
- **Visual Aesthetic Composition**: Visual review of the rendered composited frames (`khung-ghep.png`) is handled in Milestone 4 by the visual reviewers.

---

## 4. Conclusion

All asset declarations, costume IDs, character references, place identifiers, relative timing offsets, and map bounding box/marker coordinates in `src/videos/thu-khung-d/phan-canh.json` are fully valid, conformant to the `src/kit` contracts, and empirically verified without error.

**Verdict**: **APPROVE**

---

## 5. Verification Method

To independently reproduce and verify this assessment:

1. Run the asset verification and mutation harness:
   ```bash
   node .agents/teamwork/teamwork_challenger_2/verify-assets.mjs
   ```
   *Expected output*: Code 0, `0 ERRORS, 0 WARNINGS`, `7/7 mutation tests passed`, `>>> FINAL VERDICT: APPROVE <<<`.

2. Run the director plan gate check:
   ```bash
   npm run kiem-phan-canh -- thu-khung-d --code
   ```
   *Expected output*: `✔ Qua cổng.`

3. Run TypeScript compilation check:
   ```bash
   npm run tsc
   ```
   *Expected output*: Clean exit with code 0.
