## 2026-11-03T20:32:51Z
Bạn là Đạo diễn tổng (thuộc dây chuyền tự động day-chuyen M3).
Đọc kỹ:
- AGENTS.md
- .agents/skills/day-chuyen/SKILL.md (mục M3 · Bộ nhận diện và kit, phần Đạo diễn tổng)
- .agents/skills/doi-ngu/SKILL.md (mục Vai 2 · Đạo diễn)
- .agents/skills/dao-dien-hinh-anh/SKILL.md
- .agents/skills/nhan-vat/SKILL.md
- .agents/skills/boi-canh/SKILL.md
- .agents/skills/the-loai/SKILL.md (mục lich-su)
- src/kit/shots/mau.json
- src/videos/bac-thuoc-khoi-dau/kichban.json

Nhiệm vụ của bạn:
1. Xem xét kịch bản và câu chuyện của `bac-thuoc-khoi-dau`.
2. Soạn thảo `src/videos/bac-thuoc-khoi-dau/phan-canh.json`:
   - `nhanVat`: Khai báo các nhân vật tham gia câu chuyện. Mỗi nhân vật có:
     `{ "costume": "...", "ten": "...", "vai": "...", "dauHieu": ["dấu hiệu 1", "dấu hiệu 2"] }`
     Các nhân vật cần có:
     + `anDuongVuong`: Vua Thục Phán An Dương Vương (costume: `vnVua`)
     + `trieuDa`: Triệu Đà - Nam Việt Vũ Vương (costume: `trieuDa` - nằm trong kitThieu)
     + `hanVuDe`: Hán Vũ Đế Lưu Triệt (costume: `hanVuDe` - nằm trong kitThieu)
     + `lacTuong`: Tầng lớp Lạc tướng quý tộc Âu Lạc (costume: `lacTuong`)
     + `loBacDuc`: Phục Ba tướng quân Lộ Bác Đức (costume: `bacTuong`)
     + `toDinh`: Thái thú Tô Định (costume: `toDinh` - nằm trong kitThieu)
     + `haiBaTrung`: Trưng Trắc - thủ lĩnh khởi nghĩa (costume: `haiBaTrung` - nằm trong kitThieu)
     + `danChung`: Dân chúng Lạc Việt bị bóc lột (costume: `vnNongDan`)
     + `quanLinhHan`: Quân lính nhà Hán chiếm đóng (costume: `bacLinh`)
     LƯU Ý: Mỗi nhân vật một trang phục riêng biệt, mỗi nhân vật tối thiểu 2 dấu hiệu nhận diện (`dauHieu`).
   - `diaDiem`: Khai báo các địa điểm phù hợp mạch truyện (phải dùng place có trong `src/kit/shots/mau.json` hoặc trong `kitThieu`):
     + `thanhCoLoa`: { "place": "thanh-co", "time": "ngay" }
     + `cungDienPhienNgung`: { "place": "cung-dien", "time": "ngay" }
     + `kinhDoTruongAn`: { "place": "cung-dien", "time": "chieu" }
     + `bienGiaoChi`: { "place": "bo-bien", "time": "ngay" }
     + `langQueLacViet`: { "place": "lang-que", "time": "ngay" }
     + `nhaSanLacTuong`: { "place": "nha-san", "time": "ngay" }
     + `chienDiaXungTran`: { "place": "thanh-co", "time": "dem" }
     + `khongGianTuLieu`: { "place": "giay", "time": "ngay" }
     + `khongGianToi`: { "place": "toi", "time": "dem" }
   - `kitThieu`: Liệt kê các món đồ câu chuyện cần nhưng kit chưa có:
     Cần 4 trang phục mới cho nhân vật lịch sử quan trọng:
     + `{ "id": "trieuDa", "loai": "trang-phuc", "ten": "Triệu Đà", "moTa": "Vua Nam Việt thời cổ, áo hoàng bào đỏ sẫm viền vàng kim, đai ngọc, búi tóc búi trâm cài kiểu Chiến Quốc - Tần Triệu", "dungO": ["nha-trieu-va-nam-viet"] }`
     + `{ "id": "hanVuDe", "loai": "trang-phuc", "ten": "Hán Vũ Đế", "moTa": "Đế vương Tây Hán, hoàng bào huyền sắc viền đỏ son rồng vàng, mũ miện cửu lưu đế vương Trung Hoa", "dungO": ["nha-han-thon-tinh"] }`
     + `{ "id": "toDinh", "loai": "trang-phuc", "ten": "Thái thú Tô Định", "moTa": "Quan lại đô hộ phương Bắc thời Tây Hán, quan phục màu chàm xám, mũ quan cánh chuồn cổ, mặt gian xảo tham tàn", "dungO": ["chinh-sach-cai-tri"] }`
     + `{ "id": "haiBaTrung", "loai": "trang-phuc", "ten": "Nữ tướng Hai Bà Trưng", "moTa": "Nữ tướng Lạc Việt khởi nghĩa, giáp y hoa vàng viền đỏ thắm, khăn chít đầu đỏ, nét mặt kiên nghị quật cường", "dungO": ["chinh-sach-cai-tri"] }`
     + 1 hiện vật mới:
       `{ "id": "ngoc-trai-cong-nap", "loai": "hien-vat", "ten": "Ngọc trai cống nạp", "moTa": "Ngọc trai biển sâu và sừng tê giác, đồi mồi trong hộp tráp cống phẩm", "dungO": ["chinh-sach-cai-tri"] }`

3. Kiểm tra file `src/videos/bac-thuoc-khoi-dau/index.tsx` đảm bảo có `planScenes(plan, kichban)`.
4. Chạy kiểm tra cổng máy:
   node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=nhan-dien
   Đảm bảo cổng in ra:
   `✔ nhan-dien (...)`
   `✔ Đạt: nhan-dien`
5. Viết báo cáo bàn giao tại `.agents/teamwork/worker_m3_dao_dien_tong/handoff.md` và nhắn tin thông báo kết quả.
