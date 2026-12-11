## 2026-11-03T21:56:11Z
Bạn là Kỹ sư Render (thuộc dây chuyền tự động day-chuyen M8).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M8 · Render)
- .agents/skills/doi-ngu/SKILL.md (Vai 7 · Render & soát)
- .agents/skills/don-dep/SKILL.md

Nhiệm vụ của bạn:
1. Thực hiện render video cuối:
   Chạy lệnh:
   npm run render -- bac-thuoc-khoi-dau
   (Lệnh sẽ tạo file video out/bac-thuoc-khoi-dau/bac-thuoc-khoi-dau.mp4, phụ đề .srt, thumbnail và file thông tin youtube.txt).
   Lưu ý: `npm run render` là lệnh cuối cùng có sửa/tạo file xuất bản; mp4 phải mới hơn lần sửa code/kịch bản cuối.
2. Kiểm tra cổng render và số đo chuyển động:
   Chạy lệnh:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=render
   Cổng sẽ tự động chạy `soat-hinh.mjs`, đo trung vị chuyển động (yêu cầu ≥ 2.5), tỷ lệ đứng yên (≤ 5%) và kiểm tra không có đoạn nào đứng yên ≥ 6s (`doanDungYenMax: 0`), đồng thời kiểm tra sự tồn tại của `out/bac-thuoc-khoi-dau/nhap/soat-khoanh-khac.png` và `soat-16.png`.
   Đảm bảo cổng in ra:
   `✔ render (...)`
   `✔ Đạt: render`
3. Kiểm tra chuỗi 9 bước:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh,dang,render
4. Ghi báo cáo chi tiết tại `.agents/teamwork/worker_m8_render/handoff.md` và nhắn tin thông báo kết quả.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
