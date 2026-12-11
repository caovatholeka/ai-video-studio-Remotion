# Giao việc giữa các agent (Claude ↔ Gemini/Antigravity)

**Claude lập kế hoạch, thiết kế và kiểm tra; Gemini (Antigravity) làm phần thi công.** Hai bên trao đổi **qua file** trong thư mục này, không qua API.

> **Vì sao không để Claude tự gọi Antigravity?** FAQ của Antigravity (antigravity.google/docs/faq) **cấm** bọc lệnh `agy` trong agent bên thứ ba với gói cá nhân. Vi phạm có thể bị **khoá tài khoản Google**. Vì vậy, **người dùng tự bấm** để Gemini nhận việc, chỉ mất 1 lệnh.

## Vòng làm việc
```
Claude: viết phiếu  handoff/tasks/T-007-ten-viec.md    (trạng thái: san-sang)
   ↓
Người dùng: mở Antigravity, cuộc trò chuyện MỚI, chọn model Gemini, gõ (tin nhắn thường, KHÔNG có dấu /):
            "Làm phiếu T-007. Đọc .agents/skills/run-task/SKILL.md rồi làm đúng theo đó."
            (Antigravity không có lệnh /run-task — đó là lệnh của Claude Code. Đừng dùng /teamwork hay /goal cho phiếu: phiếu đã chia sẵn vai và có cổng kiểm.)
   ↓
Gemini: làm đúng phạm vi → tự kiểm tra → viết  handoff/reports/T-007.md → đổi trạng thái: cho-duyet
   ↓
Người dùng: báo Claude "duyệt T-007"
   ↓
Claude: kiểm tra (tsc, ảnh tĩnh, render thử) → dat (xong) hoặc viết phiếu sửa T-007b
```

## Trạng thái phiếu (dòng `trang-thai:` đầu file)
`nhap` (Claude đang viết) → `san-sang` (Gemini được làm) → `dang-lam` → `cho-duyet` → `dat` | `can-sua`

## Quy tắc cho người thi công (Gemini)
1. Chỉ sửa **các file được liệt kê** trong mục "Được sửa". Cần sửa file khác thì **dừng lại và ghi vào báo cáo**, không tự làm.
2. Đọc `AGENTS.md` và các skill được phiếu chỉ định (`.agents/skills/…`, bản sao của `.claude/skills/…`).
3. Chạy **đủ các lệnh kiểm tra** trong phiếu. Dán kết quả thật vào báo cáo, không tóm tắt "đã chạy ok".
4. Ảnh tĩnh phải **mở ra xem**. Mô tả trong báo cáo thấy gì, chỗ nào chưa đạt.
5. Không xoá file, không đổi cấu hình máy, không cài thư viện mới nếu phiếu không cho phép.

## Làm cả một video mới
**Một lệnh, không ai duyệt giữa chừng:** dán prompt đầu tiên trong **`handoff/MAU-PROMPT.md`** vào `/teamwork` (skill `day-chuyen`).
**Từng bước, có duyệt:** cũng trong **`handoff/MAU-PROMPT.md`**: 6 bước, mỗi bước một khối prompt dán vào Antigravity (Gemini làm), Claude duyệt kịch bản và bản cuối. Không cần Claude viết phiếu cho từng bước.

## Tệp
- `TEMPLATE.md`: mẫu phiếu (Claude chép ra để viết).
- `tasks/`: phiếu giao việc.
- `reports/`: báo cáo của người thi công.
- Skill cho Antigravity: `.agents/skills/run-task/SKILL.md`. Đồng bộ skill: `node scripts/sync-agent-skills.mjs`.
