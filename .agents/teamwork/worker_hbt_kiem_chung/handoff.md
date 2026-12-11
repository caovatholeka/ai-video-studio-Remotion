# Báo cáo Bàn giao (Handoff Report) — M1: Kiểm chứng Kịch bản `hai-ba-trung`

## 1. Observation (Quan sát)
- `src/videos/hai-ba-trung/kichban.json`:
  - `title`: `"Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc"`
  - `genre`: `"lich-su"`, `suThat`: `true`, `mucTieuGiay`: `450`
  - Gồm 11 cảnh (`c0-mo-dau` đến `c10-ket-thuc-tri-an-va-keu-goi`), tổng cộng 40 câu thoại (cues).
  - Có 3 khoảnh khắc đắt giá phân bổ ở các chương chính (`c3-thi-sach-bi-hai` câu 2, `c4-loi-the-hat-mon` câu 2, `c9-cam-khe-va-khi-tiet` câu 2).
- `src/videos/hai-ba-trung/KE-HOACH.md`:
  - Mục `## 3. Nguồn` chứa 25 dòng nguồn tư liệu với các đường dẫn sống từ Wikipedia tiếng Việt:
    - `https://vi.wikipedia.org/wiki/Hai_B%C3%A0_Tr%C6%B0ng`
    - `https://vi.wikipedia.org/wiki/Kh%E1%BB%9Fi_ngh%C4%A9a_Hai_B%C3%A0_Tr%C6%B0ng`
    - `https://vi.wikipedia.org/wiki/T%C3%B4_%C4%90%E1%BB%8Bnh`
    - `https://vi.wikipedia.org/wiki/Thi_S%C3%A1ch`
    - `https://vi.wikipedia.org/wiki/Chi%E1%BA%BFn_tranh_H%C3%A1n%E2%80%93Vi%E1%BB%87t_(42%E2%80%9343)`
  - Kết quả chạy kiểm tra nguồn ban đầu:
    ```
    node scripts/kiem-nguon.mjs hai-ba-trung
    25 dòng nguồn · 25 có link · 0 link hỏng · câu trích khớp 25, không khớp 0 · số trang 0 · ghi "từ trí nhớ" 0
    ✔ Nguồn đạt.
    ```
- Cổng kiểm định kịch bản `scripts/kiem-video.mjs`:
  - Yêu cầu `nguoiViet` (`worker_hbt_bien_kich`) khác `nguoiKiem` (`worker_hbt_kiem_chung`).
  - Kiểm tra từng cue: khớp `text` 100%, `loai` hợp lệ (`su-kien`, `truyen-thuyet`, `dan-chuyen`, không chứa `hu-cau` vì `suThat: true`), `nguon` phải có trong mục Nguồn của `KE-HOACH.md`, và `ketQua` là `dat`.

## 2. Logic Chain (Chuỗi lập luận)
1. Từ Observation về cấu trúc 40 câu thoại trong `kichban.json`, phân tích ngữ nghĩa từng câu:
   - 30 câu chứa dữ kiện lịch sử xác thực về sự kiện, nhân vật, chức tước, địa danh, thời gian: gán `loai: "su-kien"` và liên kết với URL nguồn tài liệu tương ứng trong `KE-HOACH.md`.
   - 4 câu liên quan đến truyền tụng thi ca, lời thề Hát Môn và giai thoại voi trận, nữ tướng: gán `loai: "truyen-thuyet"` và liên kết với nguồn `Khởi nghĩa Hai Bà Trưng`.
   - 6 câu mang tính chất mở đầu (hook), khơi gợi tò mò, cảm thán chuyển đoạn, tri ân và kêu gọi đăng ký kênh (CTA): gán `loai: "dan-chuyen"`, không chứa dữ kiện cần kiểm chứng nguồn.
2. Thiết lập đầy đủ 40 bản ghi trong `src/videos/hai-ba-trung/kiem-chung.json` với `nguoiViet: "worker_hbt_bien_kich"` và `nguoiKiem: "worker_hbt_kiem_chung"`.
3. Kiểm tra tính toàn vẹn: xác nhận số lượng bản ghi bằng đúng 40/40, không sót câu nào, không có câu orphan, văn bản khớp chính xác từng ký tự với kịch bản gốc.

## 3. Caveats (Lưu ý)
- No caveats. Toàn bộ 40 câu thoại trong kịch bản đều đã được kiểm tra, không có mâu thuẫn lịch sử hay dữ kiện chưa có nguồn.

## 4. Conclusion (Kết luận)
- Giai đoạn M1 (Kiểm chứng lịch sử) đã hoàn thành xuất sắc, tuân thủ 100% Integrity Mandate và quy chuẩn dây chuyền tự động.
- File `src/videos/hai-ba-trung/kiem-chung.json` đã được tạo hoàn chỉnh.
- Cổng máy `npm run kiem-video -- hai-ba-trung --buoc=kich-ban` đạt chuẩn tuyệt đối. Sẵn sàng cho mốc tiếp theo (M2: Giọng đọc).

## 5. Verification Method (Phương pháp kiểm chứng độc lập)
Chạy các lệnh kiểm tra sau tại thư mục gốc của repo:
```bash
# 1. Kiểm tra nguồn tư liệu sống
node scripts/kiem-nguon.mjs hai-ba-trung

# 2. Kiểm tra cổng M1 kịch bản và kiểm chứng
npm run kiem-video -- hai-ba-trung --buoc=kich-ban

# 3. Kiểm tra kiểu TypeScript dự án
npm run tsc
```
Kết quả mong đợi:
- `kiem-nguon.mjs` in: `✔ Nguồn đạt.`
- `npm run kiem-video` in: `✔ Đạt: kich-ban`
- `npm run tsc` kết thúc không có lỗi (code 0).
