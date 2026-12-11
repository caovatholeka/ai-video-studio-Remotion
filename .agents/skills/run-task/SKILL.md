---
name: run-task
description: Nhận và thi công một PHIẾU GIAO VIỆC trong handoff/tasks/ (do Claude viết), tự kiểm tra rồi viết báo cáo vào handoff/reports/. Dùng khi người dùng nói "làm phiếu T-xxx" (Antigravity) hoặc gõ "/run-task T-xxx" (Claude Code).
---

# Thi công phiếu giao việc

Người dùng nói "làm phiếu T-007" (trong Antigravity) hoặc gõ `/run-task T-007` (trong Claude Code).

> **Claude Code đọc skill này?** Phiếu có `giao-cho: gemini` là việc của Gemini. Claude **không tự làm** (làm thay thì phép thử mất ý nghĩa); chỉ hướng dẫn người dùng mở Antigravity và dán câu giao phiếu.

1. **Tìm phiếu:** `handoff/tasks/T-007-*.md`. Đọc toàn bộ. Nếu dòng đầu không phải `trang-thai: san-sang` thì **dừng lại** và báo người dùng.
2. Đổi dòng đầu thành `trang-thai: dang-lam`.
3. Đọc `AGENTS.md`, **mục của vai ghi ở dòng `vai:`** trong skill `doi-ngu` (nếu phiếu có dòng này), cùng mọi skill và file mà phiếu liệt kê ở mục "Bối cảnh cần đọc". Không sửa quyết định của vai trước (ví dụ thợ dựng không đổi khung trong `phan-canh.json`); thấy sai thì ghi vào "Câu hỏi cho Claude".
4. **Làm đúng mục "Yêu cầu chi tiết"**, chỉ sửa các file ở mục "Được sửa". Gặp vướng mắc cần sửa file khác hoặc cần quyết định thiết kế thì **không tự quyết**: ghi vào báo cáo phần "Câu hỏi cho Claude" và làm phần còn lại.
5. **Chạy đủ "Lệnh kiểm tra".** Ảnh tĩnh (`out/<slug>/nhap/*.png`) phải mở ra xem. Nếu chưa đạt tiêu chí thì sửa rồi chạy lại (tối đa 3 vòng).
6. **Viết báo cáo** `handoff/reports/T-007.md`:
   ```markdown
   # Báo cáo T-007
   ## Kết quả: ĐẠT | CHƯA ĐẠT (tiêu chí nào)
   ## File đã sửa
   - path — thay đổi gì
   ## Lệnh đã chạy (kết quả thật, rút gọn nếu dài)
   ## Ảnh đã xem
   - out/<slug>/nhap/T-007-a.png — thấy gì, đối chiếu tiêu chí
   ## Làm khác yêu cầu (nếu có) + lý do
   ## Câu hỏi cho Claude
   ```
7. Nếu phiếu có render video: **lệnh render phải chạy SAU lần sửa code cuối cùng** (so thời gian file `out/<slug>/<slug>.mp4` với các file đã sửa).
8. Đổi dòng đầu phiếu thành `trang-thai: cho-duyet`. Báo người dùng một dòng: "Xong T-007, nhờ Claude duyệt."

Ảnh và video nháp ghi vào `out/<slug>/nhap/` (skill `don-dep`), không để lẻ ở `out/`.

**Không được:** xoá file (dọn dẹp là việc của Claude hoặc người dùng), cài thư viện, đổi cấu hình máy, sửa skill hay `AGENTS.md`, render cả video dài, tự đổi trạng thái thành `dat` (chỉ Claude được duyệt).
