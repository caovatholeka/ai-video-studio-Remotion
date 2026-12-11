## 2026-11-03T20:36:55Z
Bạn là Kỹ sư Kit (thuộc dây chuyền tự động day-chuyen M3).
Đọc kỹ:
- AGENTS.md (đặc biệt 5 quy tắc không được phá: frame-deterministic, tự kiểm bằng mắt, giấy phép, không sửa làm hỏng video cũ)
- .agents/skills/day-chuyen/SKILL.md (mục M3 · Bộ nhận diện và kit, phần Kỹ sư kit)
- .agents/skills/bo-sung-kit/SKILL.md
- .agents/skills/nhan-vat/SKILL.md
- src/videos/bac-thuoc-khoi-dau/phan-canh.json (mục kitThieu)

Nhiệm vụ của bạn:
1. Đăng ký và bổ sung 5 món kitThieu vào bộ kit dùng chung:
   - 4 trang phục bổ sung vào `src/kit/characters/bust/costumes.ts` (đúng cú pháp, 2 dấu cách thụt lề, thiết kế đẹp, trang trọng, lịch sử):
     + `trieuDa`: Vua Nam Việt thời cổ (áo hoàng bào sẫm, đai hoàng tộc, búi tóc trâm cài thời Tần Triệu, facialHair, sắc thái đế vương cổ).
     + `hanVuDe`: Hán Vũ Đế Lưu Triệt (hoàng bào huyền sắc thêu rồng/hoa văn, mũ miện cửu lưu đế vương Trung Hoa, thần thái uy nghiêm).
     + `toDinh`: Thái thú Tô Định (quan phục đô hộ nhà Hán, mũ cánh chuồn cổ / sa quan, nét mặt gian xảo / tham lam Contempt hoặc Suspicious).
     + `haiBaTrung`: Nữ tướng Trưng Trắc (giáp y hoa vàng viền đỏ, khăn chít đầu đỏ, nét mặt kiên cường Driven/Serious).
   - 1 hiện vật bổ sung vào `src/kit/shots/Artifact.tsx` và `src/kit/shots/mau.json`:
     + `ngoc-trai-cong-nap`: Vẽ component SVG nguyên bản bằng code React (hộp tráp sơn mài mở nắp đựng các chuỗi ngọc trai biển sâu phát sáng, ngà voi hoặc sừng tê cống phẩm, box bao quanh hợp lý). Thêm vào `ARTIFACTS` trong `Artifact.tsx` và thêm `"ngoc-trai-cong-nap"` vào danh sách `"objects"` trong `src/kit/shots/mau.json`.
2. Kiểm tra biên dịch và hiển thị:
   - Chạy `npm run tsc` kiểm tra không có lỗi kiểu.
   - Chạy lệnh: `npm run xem-kit -- bac-thuoc-khoi-dau`
     Lệnh này sẽ render ảnh xem thử từng món vào `out/bac-thuoc-khoi-dau/nhap/kit/<id>.png` và `out/bac-thuoc-khoi-dau/nhap/kit-ghep.png`.
   - Chạy `npm run kiem-kit` đảm bảo bộ kit không làm vỡ các video cũ trong repo.
3. Ghi báo cáo chi tiết vào `.agents/teamwork/worker_m3_ky_su_kit/handoff.md` và nhắn tin thông báo kết quả để đội trưởng giao cho người Soát kit độc lập.
