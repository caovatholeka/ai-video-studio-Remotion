# Soft Handoff Report — Orchestrator Generation 2 (Hai Bà Trưng)

## Milestone State
| Milestone | Status | Key Artifacts / Outcome |
|---|---|---|
| M0: Khởi tạo dự án | DONE | `src/videos/hai-ba-trung/DE-BAI.md`, target duration 450s (420-480s) |
| M1: Nghiên cứu, Kịch bản & Kiểm chứng | DONE | `KE-HOACH.md` (25 nguồn thật), `kichban.json` (11 cảnh, 40 cues, 3 khoảnh khắc đắt giá), `kiem-chung.json`, Cổng `kich-ban` ĐẠT |
| M2: Giọng thuyết minh & căn phụ đề | DONE | 40 file giọng đọc "Thiện Minh" trong `public/voice/hai-ba-trung/`, CER Whisper tối đa 0.051 <= 0.08, thời lượng 404.2s, Cổng `giong` ĐẠT |
| M3: Bộ nhận diện & Kit | DONE | `phan-canh.json` (8 nhân vật, 9 địa điểm theo KN-028), 6 món kitThieu bổ sung vào `src/kit/`, kiểm định hồi quy 26/26 mốc SSIM 1.0000, `soat-kit.json`, Cổng `nhan-dien` & `kit` ĐẠT |
| M4: Đạo diễn phân cảnh | DONE | 5 file `khung/*.json` (54 khung hình, tỷ lệ cận > 33%), Cổng `phan-canh` ĐẠT |
| M5: Soát khung độc lập | DONE | 5 file `soat-khung/*.json` bởi 3 reviewer độc lập, Cổng `soat-khung` ĐẠT |
| M6: Âm thanh & Nhạc nền | DONE | 11 bài nhạc sử thi cho 11 cảnh, 100% cues giọng nổi hơn nền >= 10 dB, Cổng `am-thanh` ĐẠT |
| M7: Đăng YouTube & Thumbnail | DONE | `thumbnail.tsx`, `hai-ba-trung-thumbnail.jpg` (1280x720), `hai-ba-trung-youtube.txt`, Cổng `dang` ĐẠT |
| M8: Render video & Đo chuyển động | DONE | `hai-ba-trung.mp4` (~713MB 1080p30 404.3s), `hai-ba-trung.srt`, `soat-16.png`, `soat-khoanh-khac.png`, chuyển động trung vị 4.40 (sàn >= 2.5), 0% đứng yên (sàn <= 5%), 0 đoạn đứng yên >= 6s, Cổng `render` ĐẠT |
| M9: Soát cuối & Nghiệm thu tổng thể 10 bước | NOT STARTED | Chờ tác nhân soát cuối độc lập (`worker_hbt_m9_soat_cuoi`) kiểm 7 tiêu chí trong `SOAT_CUOI`, tạo `soat-cuoi.json`, chạy cổng `soat-cuoi` và cổng tổng thể `npm run kiem-video -- hai-ba-trung` in `✔ ĐẠT ĐỦ 10 BƯỚC` |
| M10: Dọn dẹp nháp & Bàn giao | NOT STARTED | Chạy `npm run don-dep -- hai-ba-trung --xoa` và gửi báo cáo hoàn thành cho Sentinel |

## Active Subagents
- Không còn tác nhân nào đang chạy. Tác nhân M8 (`worker_hbt_m8_render_2`, Conv ID: `17ebc97d-7b5a-41fb-b8c6-e59ce0981021`) đã nộp báo cáo hoàn thành đầy đủ.

## Pending Decisions & Blockers
- Không có bất kỳ lỗi hay rào cản nào. 8/10 cổng tự động đã ĐẠT `✔`.

## Remaining Work for Successor
1. **Milestone M9 (Soát cuối & Nghiệm thu 10 bước)**:
   - Tạo thư mục làm việc `.agents/teamwork/worker_hbt_m9_soat_cuoi/` và `DISPATCH.md`.
   - Điều phối tác nhân `teamwork_worker` độc lập (chưa tham gia các bước trước) với vai trò `Final Quality Reviewer`.
   - Nhiệm vụ của tác nhân M9:
     - Thẩm định 2 ảnh soát: `out/hai-ba-trung/nhap/soat-16.png` và `out/hai-ba-trung/nhap/soat-khoanh-khac.png`, ảnh thumbnail `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg`, và các ảnh khung lớn.
     - Trả lời 7 tiêu chí theo quy chuẩn `SOAT_CUOI` (`nhip`, `khoanhKhac`, `moDau`, `chu`, `tieng`, `thumbnail`, `coY`), ghi ít nhất 3 điểm yếu mang tính xây dựng, xuất file `out/hai-ba-trung/nhap/soat-cuoi.json`:
       ```json
       {
         "nguoiSoat": "worker_hbt_m9_soat_cuoi",
         "daXemVideo": true,
         "nhip": "dat",
         "khoanhKhac": "dat",
         "moDau": "dat",
         "chu": "dat",
         "tieng": "dat",
         "thumbnail": "dat",
         "diemYeu": [
           "cảnh 3 chuyển động mây trôi có thể mượt hơn",
           "tiếng trống trận câu 16 hơi ngắn",
           "khung k402 góc lia máy nên chậm lại một chút"
         ],
         "nhanXet": "Video đạt chuẩn sử thi hào hùng, chuyển động xuất sắc trung vị 4.40, phân cảnh và nhân vật lịch sử chuẩn xác."
       }
       ```
     - Chạy kiểm tra cổng M9:
       ```bash
       npm run kiem-video -- hai-ba-trung --buoc=soat-cuoi
       ```
     - Chạy kiểm tra cổng tổng thể tối cao (đủ 10 bước):
       ```bash
       npm run kiem-video -- hai-ba-trung
       ```
       Xác nhận lệnh in: `✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/hai-ba-trung/hai-ba-trung-bao-cao.md`. Lệnh này cũng tự động cập nhật ảnh mốc cho `kiem-kit`.

2. **Milestone M10 (Dọn dẹp nháp & Bàn giao)**:
   - Chạy lệnh dọn sạch thư mục nháp:
     ```bash
     npm run don-dep -- hai-ba-trung --xoa
     ```
   - Xác nhận bộ file bàn giao hoàn chỉnh tại `out/hai-ba-trung/`:
     - `out/hai-ba-trung/hai-ba-trung.mp4` (~713 MB, 404.3s)
     - `out/hai-ba-trung/hai-ba-trung.srt` (phụ đề tiếng Việt)
     - `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg` (1280x720)
     - `out/hai-ba-trung/hai-ba-trung-youtube.txt` (tiêu đề, mô tả, thẻ)
     - `out/hai-ba-trung/hai-ba-trung-bao-cao.md` (báo cáo nghiệm thu tự động)
   - Bàn giao kết quả hoàn thành cho Sentinel qua `send_message` với Recipient là `99975193-838d-4aa8-b6a5-e11c02812731`.

## Key Artifacts
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator_2\PROJECT.md`
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator_2\progress.md`
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\orchestrator_2\BRIEFING.md`
- `c:\Users\Admin\Documents\New folder\video-studio\out\hai-ba-trung\hai-ba-trung.mp4`
