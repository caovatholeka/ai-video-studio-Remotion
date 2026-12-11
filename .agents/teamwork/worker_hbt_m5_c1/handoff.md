# Handoff Report: M5 — Soát khung độc lập (mo-dau & ach-do-ho)

## 1. Observation
- Target chapters: `mo-dau` (3 frames: `k001`, `k002`, `k003`) and `ach-do-ho` (15 frames: `k101`–`k115`).
- Frame stills and composite images inspected:
  - Composites: `out/hai-ba-trung/nhap/khung-ghep-mo-dau.png`, `out/hai-ba-trung/nhap/khung-ghep-ach-do-ho.png`.
  - Individual high-resolution frame stills: `out/hai-ba-trung/nhap/khung/k001.png` through `k003.png`, and `k101.png` through `k115.png`.
- Visual observations per frame:
  - `k001` (Establishing): Làng quê Lạc Việt, nhà tranh, lũy tre, người dân mặc áo nâu nón lá bước đi tự nhiên; tiêu đề "Đất Việt - Bắc thuộc tăm tối" và phụ đề rõ ràng, không đè lấn.
  - `k002` (Portrait): Trưng Trắc cận cảnh mặc chiến bào hoàng kim, khăn đỏ trán, búi khăn lụa trắng, biểu cảm Driven kiên định; thẻ tên "Trưng Trắc - Thủ lĩnh khởi nghĩa" bên phải cân đối.
  - `k003` (Cards): Thẻ đôi Trưng Trắc (slot 0) và Trưng Nhị (slot 2), giữa có con dấu "Hai Bà Trưng - Mê Linh"; nhận diện trang phục phân biệt rõ (giáp vàng vs giáp bạc viền đỏ), không che khuất thông tin.
  - `k101` (MapShot): Bản đồ cổ Giao Chỉ (Natural Earth), đường bờ biển Vịnh Bắc Bộ và đảo Hải Nam chuẩn xác; nhãn "Mê Linh" và "Chu Diên" định vị chuẩn xác.
  - `k102` (Establishing): Mê Linh, hai chị em Trưng Trắc và Trưng Nhị dạo bước trong khung cảnh làng quê thanh bình.
  - `k103` (Cards): Thẻ liên minh Trưng Trắc (Mê Linh) và Thi Sách (Chu Diên), con dấu "Liên minh Hào tộc".
  - `k104` (Portrait): Cận cảnh Thi Sách nét mặt trang nghiêm Solemn, giáp Lạc tướng.
  - `k105` (Crowd): Đám đông nghĩa quân đội mũ lông chim Đông Sơn và dân chúng tập hợp quanh thủ lĩnh Trưng Trắc.
  - `k106` (Establishing): Phủ Thái thú Giao Chỉ thời Đông Hán, tường thành gạch đá và lính Đông Hán đi tuần bên phải; phân biệt rạch ròi bối cảnh kiến trúc nhà Hán với làng quê Lạc Việt theo đúng KN-028.
  - `k107` (Portrait): Tô Định mặc quan phục Hán màu tối, nét mặt ngờ vực Suspicious.
  - `k108` (Artifact): Rương châu báu ngọc trai cống nạp, ngà voi, bảo vật bóc lột, tiêu đề "Vơ vét của cải - Ruộng đất người dân" góc trên phải.
  - `k109` (Portrait): Quân lính Đông Hán mũ sắt chóp đỏ, giáp vảy cá xanh xám, nét mặt hung hãn Angry.
  - `k110` (Crowd): Dân chúng Lạc Việt sục sôi giơ tay phẫn nộ trước ách đô hộ.
  - `k111` (Portrait): Thi Sách dũng cảm đứng lên công khai chống lại chính quyền đô hộ.
  - `k112` (Cards): Thẻ Tô Định và Thi Sách; thẻ Thi Sách bị dấu gạch chéo đỏ và tem "Sát hại Chu Diên" thể hiện kịch tính biến cố lịch sử.
  - `k113` (Portrait): Khoảnh khắc đắt giá 1, đặc tả Trưng Trắc khoác chiến bào hoàng kim, tuốt gươm thề rửa thù nợ nước trên nền tối huyền bí.
  - `k114` (Establishing): Toàn cảnh bến sông Mê Linh / sông Hát, thuyền độc mộc ven bờ, Trưng Trắc đi tuần chuẩn bị khởi nghĩa.
  - `k115` (Crowd): Nghĩa quân Đông Sơn giáp ngực và mũ lông chim tề tựu đông đảo ven sông reo hò xung trận quanh thủ lĩnh Trưng Trắc.
- Timestamp check:
  - `mo-dau.json` mtime: `2026-11-04T10:04:36.391Z` > max frame image mtime (`2026-11-04T09:53:43.217Z`).
  - `ach-do-ho.json` mtime: `2026-11-04T10:04:51.637Z` > max frame image mtime (`2026-11-04T09:55:14.018Z`).
- Automated Gate Results:
  - Command: `npm run kiem-video -- hai-ba-trung --buoc=soat-khung`
  - Output:
    ```
    > video-studio@1.0.0 kiem-video
    > node scripts/kiem-video.mjs hai-ba-trung --buoc=soat-khung

    ✔ soat-khung (0s)

    ✔ Đạt: soat-khung
    ```
  - TypeScript check: `npm run tsc` exited with code 0 (no errors).

## 2. Logic Chain
1. Per `DISPATCH.md` and pipeline protocol M5, Frame Reviewer 1 is assigned to inspect chapters `mo-dau` (k001-k003) and `ach-do-ho` (k101-k115).
2. The director (`nguoiDung`) is `worker_hbt_m4_c1`, and reviewer (`nguoiSoat`) is `worker_hbt_m5_c1`. Both are distinct agents as required by the pipeline gate.
3. Every frame was opened and visually examined across the 5 SOAT_KHUNG criteria (`chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep`) against `scripts/lib/san.mjs` and KN-028 rules.
4. Each frame was found to have clear typography without overlap or edge spill (`chu`), balanced layout adhering to standard shot design (`bocCuc`), distinct character design and visible facial expressions (`nhanVat`), complete alignment with narration cues (`khopLoi`), and proper aesthetic styling distinguishing Đông Hán rule from Lạc Việt culture (`dep`).
5. Based on this thorough visual confirmation, `mo-dau.json` and `ach-do-ho.json` were written with `"dat"` for all 5 criteria across all 18 frames.
6. The timestamps of both review files were confirmed to be newer than all corresponding frame image files.
7. The automated gate `npm run kiem-video -- hai-ba-trung --buoc=soat-khung` was executed and reported `✔ Đạt: soat-khung`.

## 3. Caveats
- No caveats. All 18 frames in scope were inspected both in composite views and in individual high-resolution PNG stills. The review is complete, independent, and genuine.

## 4. Conclusion
- Chapters `mo-dau` (3 frames) and `ach-do-ho` (15 frames) of video `hai-ba-trung` are thoroughly reviewed and pass all M5 criteria.
- Review results are preserved at `out/hai-ba-trung/nhap/soat-khung/mo-dau.json` and `out/hai-ba-trung/nhap/soat-khung/ach-do-ho.json`.
- The milestone M5 review for `mo-dau` and `ach-do-ho` is complete.

## 5. Verification Method
- Independent command verification:
  `npm run kiem-video -- hai-ba-trung --buoc=soat-khung`
- Inspect created review files:
  - `out/hai-ba-trung/nhap/soat-khung/mo-dau.json`
  - `out/hai-ba-trung/nhap/soat-khung/ach-do-ho.json`
- Invalidation condition: Any modification to frame stills or composition plans for `mo-dau` or `ach-do-ho` without re-rendering stills and re-running review.
