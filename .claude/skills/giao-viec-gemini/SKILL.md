---
name: giao-viec-gemini
description: Claude chia việc và giao phần thi công cho Gemini trong Antigravity qua phiếu giao việc (handoff/), rồi duyệt kết quả. Dùng khi người dùng muốn "giao cho Gemini", "để Antigravity làm", hoặc khi việc lặp lại nhiều, ít cần phán đoán (thêm trang phục, dựng cảnh theo bản vẽ chi tiết, sửa hàng loạt).
---

# Giao việc cho Gemini (Antigravity)

Đọc `handoff/README.md` trước. **Không bao giờ tự chạy `agy`/Antigravity từ Claude Code** (vi phạm điều khoản Google với gói cá nhân, có thể bị khoá tài khoản). Người dùng là người giao phiếu cho Gemini bằng tin nhắn thường.

## Việc nào nên giao, việc nào Claude giữ
| Giao cho Gemini | Claude tự làm |
|---|---|
| Thêm trang phục, mũ, tư thế, đạo cụ theo mô tả rõ | Nghiên cứu, kịch bản, phân cảnh, câu hỏi cho người dùng |
| Dựng một cảnh khi đã có bảng phân cảnh và mốc thời gian | Thiết kế kiến trúc kit, sửa lỗi khó |
| Khai báo âm thanh theo danh sách | Tạo giọng (`gen-voice`), kiểm tra giọng |
| Sửa hàng loạt (đổi màu, đổi chữ) | Duyệt kết quả, render bản cuối |

## Video dài: chia phiếu theo vai
Theo skill `doi-ngu`: mỗi phiếu thuộc **một vai**, ghi `vai:` ở đầu phiếu; đầu vào, đầu ra đúng bảng vai; tiêu chí đạt = cổng của vai đó. Vai đạo diễn (`phan-canh.json`) Claude nên tự làm.

## Viết phiếu tốt (Gemini Flash làm tốt khi phiếu cụ thể)
1. Chép `handoff/TEMPLATE.md` thành `handoff/tasks/T-<số>-<ten-ngan>.md`. Số tăng dần, xem thư mục `tasks/`.
2. **Một phiếu = một việc nhỏ**, xong trong 15–30 phút. Việc lớn thì chia nhiều phiếu.
3. "Được sửa": liệt kê **đúng file**. Nếu cần tạo file mới, ghi rõ tên.
4. "Yêu cầu chi tiết": nêu số liệu cụ thể (toạ độ, màu hex, id, frame), chỉ đường tới code mẫu cần bắt chước ("làm giống mục `vnLinh` trong costumes.ts").
5. "Tiêu chí đạt": **chỉ những thứ kiểm tra được** bằng lệnh hoặc ảnh, kèm frame cụ thể.
6. Đặt `trang-thai: san-sang`, rồi đưa người dùng **câu dán sẵn** (Antigravity không có lệnh `/run-task`, skill nạp theo nội dung tin nhắn): "Mở Antigravity → cuộc trò chuyện mới → chọn Gemini → dán: `Làm phiếu T-xxx. Đọc .agents/skills/run-task/SKILL.md rồi làm đúng theo đó.`"
7. Skill thay đổi thì chạy `node scripts/sync-agent-skills.mjs` để Antigravity thấy bản mới.

## Duyệt (khi người dùng báo "duyệt T-xxx")
1. Đọc `handoff/reports/T-xxx.md`.
2. **Tự kiểm lại**, không tin báo cáo:
   - So file đã sửa với mục "Được sửa": `git status` nếu repo có git, nếu không thì so thời gian sửa file (`ls -lt src/...`).
   - `npm run tsc`.
   - Tự xuất lại các ảnh tĩnh trong tiêu chí và **mở ra xem**.
   - Có ảnh hưởng video cũ không: ảnh tĩnh `Video-bach-dang` frame 680 và 1440.
3. Đạt thì đổi phiếu sang `trang-thai: dat`, ghi 1 dòng nhận xét cuối phiếu. Chưa đạt thì viết phiếu `T-xxx-b` nêu đúng chỗ sai, tiêu chí giữ nguyên.
4. Báo người dùng kết quả duyệt (đạt hoặc chưa đạt, vì sao).

## Lưu ý về model
- Gemini 3.8 Flash là model miễn phí trong Antigravity, quota làm mới hằng tuần. Phiếu càng cụ thể thì Flash càng làm đúng.
- Việc cần phán đoán thẩm mỹ thì Claude tự làm hoặc yêu cầu Gemini xuất ảnh để Claude xem.
