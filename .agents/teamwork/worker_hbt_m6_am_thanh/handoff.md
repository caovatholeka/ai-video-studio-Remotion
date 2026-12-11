# Handoff Report: M6 Âm thanh & Nhạc nền (Video `hai-ba-trung`)

## 1. Observation
- **Trạng thái ban đầu**:
  Lệnh `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` ban đầu báo 11 lỗi thiếu cấu hình `music` cho toàn bộ 11 cảnh (`c0-mo-dau` đến `c10-ket-thuc-tri-an-va-keu-goi`):
  ```
  ✖ am-thanh (0s) — 11 lỗi
      · cảnh "c0-mo-dau": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
      ...
      · cảnh "c10-ket-thuc-tri-an-va-keu-goi": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)
  ✖ CHƯA ĐẠT: am-thanh
  ```
- **File kịch bản & thư viện**:
  - `src/videos/hai-ba-trung/kichban.json` có 11 cảnh với tổng thời lượng 409.2 giây (~6.8 phút), gồm 40 câu thuyết minh (`cues`).
  - Thư viện nhạc `src/kit/audio/music-library.json` và thư viện hiệu ứng `src/kit/audio/sfx-library.json` đã có sẵn đầy đủ các bài nhạc sử thi và hiệu ứng cần thiết.
- **3 Khoảnh khắc đắt giá và hiệu ứng SFX**:
  - Khoảnh khắc 1 (`c3-thi-sach-bi-hai` cue 2, sec 20.0-27.52, khung `k113` sec 18-28.5): có tiếng tuốt kiếm thề rửa thù `kiem-rut@2.5:0.7` và trống trận `trong-tran-1@3.0:0.6`.
  - Khoảnh khắc 2 (`c4-loi-the-hat-mon` cue 2, sec 26.0-32.82, khung `k204` sec 24.5-33.5): có tiếng trống trận `trong-tran@0.5:0.6` và trống nhịp `trong-tran-nhip@1.0:0.3`.
  - Khoảnh khắc 3 (`c9-cam-khe-va-khi-tiet` cue 2, sec 22.0-28.95, khung `k315` sec 21.5-30): có tiếng sóng nước `song-nuoc@0.5:0.4` và té nước `toe-nuoc-lon@4.5:0.5`.
  - Toàn bộ các mã hiệu sfx (`vut-chuyen-canh`, `kiem-rut`, `dong-dau`, `trong-tran-1`, `kiem-vung-1`, `ho-xung-tran`, `song-nuoc`, `pop`, `kiem-cham`, `dam-trung`, `tu-va`, `rec-war-drums-1-taiko`, `rec-sword-battle-vikings`, `rec-war-cry-1`, `lua-chay`, `rec-sword-clash-1`, `toe-nuoc-lon`, `trong-tran-nhip`, `reo-ho`, `gio`) đều tồn tại trong `src/kit/audio/sfx-library.json`.
- **Kết quả đo mix âm thanh**:
  - Render riêng stem giọng (`hai-ba-trung-voice.wav`) và stem nền (`hai-ba-trung-bed.wav`) trong `out/hai-ba-trung/nhap/mix/`.
  - Đo chênh lệch dB bằng `volumedetect` trên từng câu: 40/40 câu (100%) đạt `✔ rõ` (chênh lệch giọng/nền >= 10 dB).
  - Thấp nhất: 11.6 dB (vượt xa mức sàn 10 dB).
  - Trung vị: 18.1 dB.
  - Số câu nền át giọng (< 6 dB): 0 câu (0%).
  - Số câu tạm (6-10 dB): 0 câu (0%).
- **Lệnh kiểm tra cổng tự động**:
  ```bash
  npm run kiem-video -- hai-ba-trung --buoc=am-thanh
  ```
  Kết quả thực tế:
  ```
  ✔ am-thanh (307s)

  ✔ Đạt: am-thanh
  ```
- **Lệnh kiểm tra kiểu TypeScript**:
  `npm run tsc` kết thúc với mã thoát 0 (không có lỗi kiểu).

## 2. Logic Chain
1. Từ quan sát 11 cảnh thiếu `music`, thiết kế hệ thống nhạc nền tương ứng với diễn biến tâm lý và kịch tính lịch sử của video:
   - `c0-mo-dau`: `"a-dong-generic-2-minute-asian-arran"` (nhạc cụ Á Đông trang trọng mở đầu).
   - `c1-dat-giao-chi-va-nha-han`: `"a-dong-solemn-asian-string-melody-l"` (u tối, trầm uất dưới ách đô hộ).
   - `c2-bao-chua-to-dinh-ha-khac`: `"cang-thang-tension"` (căng thẳng áp bức trước bạo quyền).
   - `c3-thi-sach-bi-hai`: `"bi-trang-sad-orchestral-theme"` (bi tráng, tang thương chuyển thành ý chí).
   - `c4-loi-the-hat-mon`: `"hung-trang-determined-pursuit-epic-orch"` (hào hùng dấy binh, tiếng trống vang dậy).
   - `c5-nghia-quan-quet-sach-65-thanh`: giữ liền bài `"hung-trang-determined-pursuit-epic-orch"` (khí thế tiến công dồn dập, liền mạch không ngắt quãng giữa c4 và c5).
   - `c6-to-dinh-thao-chay-ve-bac`: `"chien-thang-victory"` (chiến thắng vang dội giải phóng non sông).
   - `c7-trung-nu-vuong-dinh-do-me-linh`: `"chien-thang-new-sunrise-v2"` (thái bình thịnh trị, triều đại độc lập).
   - `c8-ma-vien-nam-chinh-lang-bac`: `"hung-trang-battle-theme-a"` (trận chiến Lãng Bạc ác liệt chống xâm lăng).
   - `c9-cam-khe-va-khi-tiet`: `"bi-trang-sad-orchestral-theme"` (khí tiết bất khuất tuẫn tiết nơi dòng Hát Giang).
   - `c10-ket-thuc-tri-an-va-keu-goi`: `"chien-thang-a-legend-will-rise-orchestra"` (tri ân Hai Bà Trưng, tự hào dân tộc).
2. Thiết lập âm lượng `volume: 0.15` cho tất cả các phân đoạn nhạc, đảm bảo nhạc nền vừa đủ nâng đỡ cảm xúc nhưng không cạnh tranh dải tần âm lượng với giọng thuyết minh.
3. Khi đo mix lần 1, câu 16 của `c4-loi-the-hat-mon` đạt 8 dB (~ tạm) do tiếng `trong-tran-nhip@2.0:0.5` vang lên đúng lúc câu thoại bắt đầu. Đã điều chỉnh khung `k204` trong `src/videos/hai-ba-trung/khung/khoi-nghia.json` thành `"trong-tran@0.5:0.6"` và `"trong-tran-nhip@1.0:0.3"`. Do frame `k204` bắt đầu tại giây 24.5 và câu thoại bắt đầu tại giây 26.0, các tiếng trống rơi vào khoảng nghỉ giữa 2 câu (giây 25.0 và 25.5), giúp câu 16 tăng từ 8 dB lên 11.6 dB.
4. Kết quả là 100% (40/40 câu) đều đạt mức chênh lệch >= 10 dB (`✔ rõ`).
5. Lệnh cổng máy `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` xác nhận đạt toàn bộ điều kiện về nhạc, sfx, 3 khoảnh khắc đắt giá và chuẩn mix.

## 3. Caveats
- Các file stem WAV trong `out/hai-ba-trung/nhap/mix/` là tài nguyên nháp phục vụ đo lường tự động của Remotion, sẽ được dọn dẹp ở mốc M10 (`npm run don-dep -- hai-ba-trung --xoa`).
- Không có ngoại lệ vi phạm nào về âm thanh hoặc thời lượng.

## 4. Conclusion
Mốc M6 (Thiết kế âm thanh & nhạc nền) cho video `hai-ba-trung` đã hoàn thành xuất sắc:
- 11/11 cảnh có nhạc nền khớp chủ đề và mood lịch sử.
- 100% hiệu ứng SFX hợp lệ trong danh mục `sfx-library.json`.
- Cả 3 khoảnh khắc đắt giá đều có tiếng động đặc trưng đúng thời điểm.
- Độ nổi của giọng thuyết minh đạt 100% `✔ rõ` (chênh lệch thấp nhất 11.6 dB, trung vị 18.1 dB).
- Cổng kiểm định máy `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` đã in `✔ Đạt: am-thanh`. Sẵn sàng bàn giao cho M7 (Đăng YouTube).

## 5. Verification Method
1. Chạy lệnh kiểm tra cổng tự động M6:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=am-thanh
   ```
   Kỳ vọng: In `✔ Đạt: am-thanh` và không có bất kỳ lỗi nào.
2. Kiểm tra biên bản đo mix:
   Kiểm tra bảng đo stem giọng/nền hoặc chạy script đo:
   ```bash
   node scripts/audio-mix-check.mjs hai-ba-trung
   ```
   Kỳ vọng: Không có câu nào `< 6 dB`, tỷ lệ câu `6–10 dB` dưới 10% (thực tế 0%), trung vị chênh lệch `>= 10 dB` (thực tế 18.1 dB).
3. Kiểm tra tính toàn vẹn mã nguồn:
   ```bash
   npm run tsc
   ```
   Kỳ vọng: Mã thoát 0.
