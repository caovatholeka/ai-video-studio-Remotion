---
name: bo-sung-kit
description: Vòng học để bộ công cụ (src/kit) lớn dần. Rút bài học từ mỗi demo, từ lần duyệt video và từ đánh giá của người dùng, ghi vào KINH-NGHIEM.md, xếp ưu tiên trong kit-backlog.md, làm thành phần mới dùng chung (nhân vật, con vật, đạo cụ, hiệu ứng, cảnh mẫu), kiểm tra bằng catalog, rồi cập nhật skill. Dùng sau mỗi video, khi người dùng góp ý, hoặc khi đang làm video mà kit thiếu thứ câu chuyện cần.
---

# Bổ sung kit từ kinh nghiệm

Kit không được thiết kế xong một lần. Nó **lớn lên theo từng video**. Mỗi lần làm hoặc duyệt video là một lần học.

```
Nguồn bài học → ghi KINH-NGHIEM.md → phân loại → kit-backlog.md (ưu tiên) → làm vào kit → kiểm tra catalog → cập nhật skill → đóng bài học
```

## 1. Nguồn bài học
- **Đánh giá của người dùng** (quan trọng nhất): chép gần nguyên văn ý họ.
- **Lần duyệt video** (của Claude hoặc agent khác): `npm run soat-hinh` (ảnh 16 khung + ảnh từng khoảnh khắc, skill `dao-dien-hinh-anh` mục 8), kết quả `npm run mix`, `check_voice.py`.
- **Báo cáo của agent thi công:** mục "chỗ chưa làm được" và "làm khác yêu cầu".
- **Lúc đang làm video:** gặp chỗ kit thiếu, phải chế tạm hoặc phải thay bằng hình sai câu chuyện.

## 2. Ghi vào `KINH-NGHIEM.md` (gốc repo), mỗi bài học một mục
```markdown
### KN-012 · 2026-10-30 · thanh-gioong · nguồn: người dùng
- Quan sát: cảnh cưỡi ngựa chỉ dán ảnh nửa người trước con ngựa tĩnh.
- Nguyên nhân: [kit thiếu | skill thiếu | năng lực model | quy trình] — kit không có ngựa có khớp và người cưỡi.
- Hướng xử lý: thêm Horse (đi, phi, dựng vó) + rider gắn Puppet → backlog B-003.
- Trạng thái: mở | đã làm (ngày, commit/file) | bỏ (lý do)
```
**Khái quát hoá trước khi ghi** (quan trọng nhất): lỗi thấy ở một video gần như luôn là trường hợp riêng của một lỗi chung. Trước khi viết "Hướng xử lý", tự hỏi:
1. Lỗi này **thuộc kiểu gì**? (thiếu cận cảnh, khung trống khi chủ thể di chuyển, lời và hình lệch nhau, dùng chung phông cho nhiều địa điểm…)
2. Nó sẽ xảy ra ở **mô típ nào khác**? Ví dụ "ngựa phi ra khỏi khung" cũng là xe đuổi nhau (trinh thám), tàu bay (viễn tưởng), con thỏ chạy (thiếu nhi).
3. Sửa ở **tầng chung nhất** có thể: quy tắc trong skill, công cụ kiểm tra trong `scripts/`, thành phần có tham số trong kit. Thứ chỉ dùng cho một câu chuyện thì để trong thư mục video.

Ghi "Hướng xử lý" ở mức chung; tên video chỉ là ví dụ minh hoạ. Đặt tên thành phần kit theo **chức năng** (`camFollow`, `ImpactReaction`), không theo truyện (`quatTreGiong`).

**Bài học là thứ đã sai hoặc cách mới vừa học được**, không phải bản tự khen. Một mục KN liệt kê toàn thành tích mà không có "Quan sát" nào là lỗi thì không phải bài học: thành tích ghi trong báo cáo, không ghi ở đây.

**Phân loại nguyên nhân thật lòng.** Đừng đổ hết cho "năng lực model". Phần lớn lỗi lặp lại là do kit hoặc skill chưa dạy.

## 3. Phân loại và đưa vào `kit-backlog.md`
| Loại | Làm ở đâu |
|---|---|
| Thiếu thành phần dùng lại được (con vật, nhân vật, đạo cụ, phông, hiệu ứng, cảnh mẫu) | `src/kit/**` + catalog + skill tương ứng |
| Chỉ dùng cho 1 video | Trong `src/videos/<slug>/`, không đưa vào kit |
| Thiếu hướng dẫn hoặc quy tắc | Sửa skill liên quan (thêm "bài học" ngắn, có ví dụ) |
| Thiếu công cụ kiểm tra | `scripts/` + nêu trong skill |

**Ưu tiên** = số mô típ hoặc video sẽ dùng lại × mức người dùng thấy rõ lỗi. Ví dụ ngựa (sử thi, tiểu sử, kiếm hiệp, cổ tích) được ưu tiên hơn thuyền rồng (một video).

## 4. Làm thành phần mới vào kit: chuẩn bắt buộc
- **Dùng chung, có tham số:** màu, tư thế, biến thể, `flip`, `scale`. Không gắn chết vào một câu chuyện.
- **Cùng phong cách:** viền mực `INK`, màu phẳng, cùng độ dày nét với Open Peeps.
- **Xác định theo frame:** chuyển động là hàm của `frame` hoặc `phase` (giống `walkPose`), không dùng state.
- **Có catalog:** thêm một trang vào `src/gallery/*Catalog*` hoặc tạo composition `Catalog-<Ten>`. Xuất ảnh tĩnh và **mở ra xem**. Thành phần có chuyển động thì xuất thêm một đoạn video ngắn (`--frames`) hoặc chuỗi ảnh.
- **Không làm hỏng cái cũ:** `npm run tsc`, ảnh tĩnh `Video-bach-dang` (680, 1440) và các catalog cũ.
- **Ghi vào skill:** thêm mục sử dụng ngắn (props, ví dụ 3–5 dòng) vào skill phù hợp (`nhan-vat`, `boi-canh`, `hieu-ung`…), rồi `node scripts/sync-agent-skills.mjs`.

## 5. Đóng vòng
- Đổi trạng thái bài học trong `KINH-NGHIEM.md` (đã làm, file nào) và mục trong `kit-backlog.md`.
- Nếu bài học thay đổi cách làm (không chỉ thêm đồ), cập nhật skill quy trình (`mo-tip`, `dao-dien-hinh-anh`, `y-tuong-thanh-video`).
- Khi báo người dùng, nói rõ đã học được gì và lần sau khác đi ở đâu.

## Khi đang làm video mà kit thiếu
1. Ghi ngay một bài học (trạng thái mở).
2. Nếu thành phần dùng lại được và có thể làm trong khoảng ≤ 1 giờ: **làm vào kit luôn** theo mục 4, rồi dùng.
3. Nếu quá lớn: làm bản tối giản trong thư mục video, ghi backlog để làm bản kit sau, và **nói rõ trong báo cáo**.
4. Tuyệt đối không thay bằng hình sai câu chuyện mà không báo (ví dụ dùng tướng râu rậm cho Thánh Gióng).
