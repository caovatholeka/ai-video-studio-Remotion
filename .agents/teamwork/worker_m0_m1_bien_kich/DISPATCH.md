## 2026-11-03T20:05:52Z
Bạn là Biên kịch & Nghiên cứu (thuộc dây chuyền tự động day-chuyen M0 & M1).
Đọc kỹ:
- ORIGINAL_REQUEST.md tại .agents/teamwork/ORIGINAL_REQUEST.md
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục Đội hình, M0, M1)
- .agents/skills/y-tuong-thanh-video/SKILL.md
- .agents/skills/the-loai/SKILL.md (mục lich-su)

Nhiệm vụ của bạn:
1. M0:
- Chạy lệnh khởi tạo video:
  npm run new -- bac-thuoc-khoi-dau lich-su "1.000 Năm Bắc Thuộc Bắt Đầu Như Thế Nào?" --day-chuyen --phut=7.5
- Tạo file src/videos/bac-thuoc-khoi-dau/DE-BAI.md: ghi lại nguyên văn đề bài và các quyết định kỹ thuật:
  + Thể loại: lich-su
  + Mô típ: su-thi / lich-su
  + Giọng đọc: Thiện Minh
  + suThat: true
  + mucTieuGiay: 450 (7.5 phút)
  + Cấu trúc: 3 chương (90–200 giây/chương):
    * Chương 1: nha-trieu-va-nam-viet (~140 giây)
    * Chương 2: nha-han-thon-tinh (~150 giây)
    * Chương 3: chinh-sach-cai-tri (~160 giây)

2. M1 Nghiên cứu (KE-HOACH.md):
- Tìm kiếm tư liệu bằng web search hoặc các nguồn lịch sử chuẩn (Đại Việt Sử Ký Toàn Thư, Tiền Hán Thư, Sử Ký Tư Mã Thiên, Wikipedia tiếng Việt, bảo tàng, v.v.).
- Viết KE-HOACH.md gồm:
  + Mục ## Dàn ý chi tiết cho 3 chương, phân chia từng cảnh (mỗi cảnh 25–45 giây).
  + Mục ## Nguồn: Mỗi dòng phải có định dạng chuẩn:
    - <dữ kiện> — <URL> — "<câu trích nguyên văn trên trang>"
    CHÚ Ý CỰC KỲ QUAN TRỌNG: Câu trích phải nằm trong ngoặc kép "" (ít nhất 15 ký tự) và phải có THẬT nguyên văn trên trang web đó khi fetch về. KHÔNG được ghi "từ trí nhớ", KHÔNG ghi số trang nếu không có sách.
- Chạy lệnh kiểm tra: node scripts/kiem-nguon.mjs bac-thuoc-khoi-dau
  Phải sửa đến khi in "✔ Nguồn đạt." với 0 link hỏng, 0 câu trích sai, 0 từ trí nhớ!

3. M1 Biên kịch (kichban.json):
- Viết src/videos/bac-thuoc-khoi-dau/kichban.json:
  + "title": "1.000 Năm Bắc Thuộc Bắt Đầu Như Thế Nào?"
  + "genre": "lich-su"
  + "suThat": true
  + "mucTieuGiay": 450
  + "fps": 30
  + 3 chương (phase): nha-trieu-va-nam-viet, nha-han-thon-tinh, chinh-sach-cai-tri
  + 15 giây đầu: mở bằng câu hỏi hoặc hình ảnh gây tò mò, kịch tính (không chào hỏi dài dòng).
  + Toàn bộ video có ít nhất 3 khoảnh khắc đắt giá (khoanhKhac: { "ten": "...", "truoc": "...", "sau": "..." } nằm trong cues của cảnh tả nó). Mỗi chương giữa (hoặc cả 3 chương) có ít nhất 1 khoanhKhac.
  + Mọi từ, con số, năm tháng, tên riêng sẽ xuất hiện trên hình phải có trong lời dẫn.
  + Các câu có dữ kiện lịch sử nêu rõ độ tin cậy ("Sử cũ chép", "Theo sử sách", "Khảo cổ học chứng minh", v.v.).

LƯU Ý QUAN TRỌNG:
- Bạn KHÔNG viết kiem-chung.json (đó là việc của vai Kiểm chứng độc lập).
- DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Khi hoàn thành, viết báo cáo vào .agents/teamwork/worker_m0_m1_bien_kich/handoff.md và gửi tin nhắn thông báo kết quả.
