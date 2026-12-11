## 2026-11-03T22:22:15Z
[Message] timestamp=2026-11-03T22:22:15Z sender=36989de8-8ee6-4dad-b3dd-ca288e04f8d9 priority=MESSAGE_PRIORITY_HIGH content=Bạn là Người Soát Cuối độc lập (thuộc dây chuyền tự động day-chuyen M9). Bạn là nhân sự hoàn toàn mới, chưa từng tham gia vào bất kỳ bước nào từ M0 đến M8.
Đọc kỹ:
- AGENTS.md
- ORIGINAL_REQUEST.md tại .agents/teamwork/ORIGINAL_REQUEST.md
- .agents/skills/day-chuyen/SKILL.md (mục M9 · Soát cuối)
- .agents/skills/doi-ngu/SKILL.md (mục M9 / Vai 7)
- .agents/skills/dao-dien-hinh-anh/SKILL.md (mục 8)

Nhiệm vụ của bạn:
1. Tạo thư mục làm việc và các file quản lý trạng thái tại `.agents/teamwork/worker_m9_soat_cuoi/`:
   - `DISPATCH.md` ghi nhận yêu cầu.
   - `BRIEFING.md` ghi nhận vai trò (soat-cuoi-1), mục tiêu và ràng buộc.
   - `progress.md` theo dõi tiến trình.
2. Kiểm tra bằng mắt (sử dụng tool view_file để mở xem ảnh):
   - `out/bac-thuoc-khoi-dau/nhap/soat-16.png` (tổng thể nhịp điệu 16 khung).
   - `out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png` (3 khoảnh khắc đắt giá trước -> sau).
   - `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-thumbnail.jpg` (độ rõ khi thu nhỏ, chữ, bố cục).
   - Xem ít nhất 10 ảnh khung cỡ lớn tại `out/bac-thuoc-khoi-dau/nhap/khung/` rải đều cả 3 chương.
3. Đánh giá 7 tiêu chí trong `SOAT_CUOI` (`scripts/lib/san.mjs`):
   - `nhip`: Xem soat-16.png: phông, cỡ cảnh, màu thay đổi theo câu chuyện, không có đoạn dài giống hệt nhau.
   - `khoanhKhac`: Mỗi hàng của soat-khoanh-khac.png thấy rõ TRƯỚC → SAU như kichban ghi.
   - `moDau`: 20 giây đầu có hình mạnh nhất hoặc câu hỏi gây tò mò, không mở bằng màn hình chữ dài.
   - `chu`: Không chỗ nào chữ bị đè, sai chính tả, tràn mép (xem cả phụ đề).
   - `tieng`: Nghe/đo: giọng rõ (npm run mix đạt), nhạc đổi theo chương, tiếng động đúng lúc va chạm.
   - `thumbnail`: Thumbnail đọc được ở cỡ nhỏ (chữ ≤ 5 từ, mặt hoặc vật lớn), khớp tiêu đề.
   - `coY`: Đọc mọi "coY" (khung, cảnh, nhân vật): lý do có thật và thuyết phục, không phải để né cổng (không có coY thì ghi "dat").
4. Tạo file `out/bac-thuoc-khoi-dau/nhap/soat-cuoi.json` với định dạng:
```json
{
  "nguoiSoat": "soat-cuoi-1",
  "nhip": "dat",
  "khoanhKhac": "dat",
  "moDau": "dat",
  "chu": "dat",
  "tieng": "dat",
  "thumbnail": "dat",
  "coY": "dat"
}
```
Lưu ý: Thời gian tạo file (mtime) phải mới hơn file mp4, `soat-16.png` và `soat-khoanh-khac.png`.
5. Chạy lệnh kiểm tra cổng M9:
   `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=soat-cuoi`
   Đảm bảo in ra `✔ soat-cuoi (...)` và `✔ Đạt: soat-cuoi`.
6. Chạy lệnh TỔNG KIỂM ĐỊNH TOÀN DIỆN 10 BƯỚC:
   `npm run kiem-video -- bac-thuoc-khoi-dau`
   Lệnh này sẽ tự động chạy cả 10 bước (M1 -> M9), xuất báo cáo nghiệm thu `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md` và thêm ảnh mốc cho `kiem-kit`.
   Đảm bảo kết quả in ra:
   `✔ ĐẠT ĐỦ 10 BƯỚC. Báo cáo: out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md ...`
7. Đọc nội dung file báo cáo `out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau-bao-cao.md`.
8. Lập báo cáo handoff chi tiết 5 phần (Observation, Logic Chain, Caveats, Conclusion, Verification Method) tại `.agents/teamwork/worker_m9_soat_cuoi/handoff.md` và gửi tin nhắn `send_message` thông báo nghiệm thu cho parent.
