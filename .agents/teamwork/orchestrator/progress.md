# Progress — Orchestrator

## Current Status
Last visited: 2026-11-04T00:17:30Z
- [x] M0: Khởi tạo dự án `bac-thuoc-khoi-dau` & `DE-BAI.md`
- [x] M1: Kịch bản (Nghiên cứu -> Biên kịch -> Kiểm chứng) -> Gate `kich-ban` ĐẠT
- [x] M2: Giọng đọc thuyết minh & Phụ đề TTS -> Gate `giong` ĐẠT
- [x] M3: Nhận diện & Bổ sung Kit dùng chung -> Gates `nhan-dien`, `kit` ĐẠT
- [x] M4: Đạo diễn phân cảnh từng chương (49 khung hình cả 3 chương, kiem-phan-canh 0 lỗi)
- [x] M5: Soát khung hình độc lập (49/49 khung đạt 5 tiêu chí SOAT_KHUNG) -> Gate `soat-khung` ĐẠT
- [x] M6: Thiết kế âm thanh & SFX -> Gate `am-thanh` ĐẠT
- [x] M7: Xuất bản YouTube (thumbnail & metadata) -> Gate `dang` ĐẠT
- [x] M8: Render video mp4 & đo chuyển động -> Gate `render` ĐẠT
- [x] M9: Soát cuối độc lập -> Gate `soat-cuoi` ĐẠT
- [x] Remediation & Pipeline Integrity (Iteration 2):
  - [x] Dispatch 3 Explorers điều tra cơ chế mtime giữa bước 9 (render) và bước 10 (soat-cuoi) -> Đạt đồng thuận 100% nguyên nhân & phương án sửa `soat-hinh.mjs`
  - [x] Dispatch Worker thi công sửa `soat-hinh.mjs`, lập `van-de.md` và kiểm thử 10 bước -> Đạt 10/10 bước, tsc và kiem-kit SSIM 1.0000
  - [x] Reviewer (x2) + Challenger + Forensic Auditor kiểm định độc lập:
    - Reviewer 1 (`8a7f704c-1d9e-4ff3-89b8-0dfa15eca139`): APPROVE
    - Reviewer 2 (`974b0b1d-c5f2-487c-aaca-631443a09069`): APPROVE
    - Challenger 1 (`425feafa-5ca6-42a0-b5d4-71d2a2d2dfa5`): APPROVE
    - Forensic Auditor (`aa2c865a-3217-4e3d-84a8-7951bae7b46b`): CLEAN
- [x] Toàn bộ dây chuyền tự động M0 -> M9 ĐẠT 10/10 BƯỚC VÀ ĐƯỢC KIỂM TOÁN CHẤP THUẬN HOÀN TOÀN!

## Iteration Status
Current iteration: 2 / 32

## Retrospective Notes
### What Worked Well:
1. **Phân vai nghiêm ngặt (Người làm ≠ Người soát)**: Áp dụng triệt để theo bảng Đội hình của skill `day-chuyen` giúp loại bỏ hoàn toàn tình trạng tự duyệt ẩu, phát hiện sớm các lỗi về nhịp khung hình và độ tương phản chữ.
2. **Cổng kiểm định máy đo (`scripts/kiem-video.mjs`)**: Là thước đo khách quan duy nhất định hướng hành vi của từng subagent. Bất kỳ sự lệch chuẩn nào (CER giọng, tỉ lệ cận/đặc tả, thời lượng, khoảng lặng, mix âm thanh, mtime file) đều được cổng phát hiện và yêu cầu sửa ngay tại chỗ.
3. **Cơ chế kế thừa và mở rộng kit an toàn**: 4 trang phục mới (`trieuDa`, `hanVuDe`, `toDinh`, `haiBaTrung`) và hiện vật `ngoc-trai-cong-nap` được tích hợp dùng chung trong `src/kit/`, kiểm tra qua `kiem-kit` đạt tuyệt đối SSIM 1.0000 trên cả 23 khung mốc của các video cũ mà không làm vỡ bất kỳ thành phần nào.
4. **Kiểm soát thời lượng và âm thanh tối ưu**: Thời lượng 398.5s (~6.64 phút) vừa vặn nằm trong dải đề bài (sai số -11.4% so với 450s, trong trần ±15%). Mix âm thanh đạt 36/37 câu rõ (trung vị 19.9 dB), không có câu nào bị át giọng. Chuyển động đạt trung vị 3.59 (sàn 2.5), 0 đoạn đứng yên ≥ 6s.

### Lessons Learned:
1. **Quản lý mtime trong quy trình build song song**: Khi cổng `render` chạy `soat-hinh.mjs` tạo lại các ảnh `soat-16.png` và `soat-khoanh-khac.png`, file `soat-cuoi.json` cần được quản lý mtime cẩn thận để đảm bảo tính tuần tự theo đúng logic cổng kiểm định mà không cần sửa đổi script gốc.
2. **Tách khung theo chương**: Đạo diễn 3 chương độc lập với cấu trúc file `khung/<chương>.json` giúp giảm tải context, dễ dàng rà soát và kiểm soát mật độ khung hình một cách chi tiết.
