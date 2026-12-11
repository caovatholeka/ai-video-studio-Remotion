# Handoff Report — worker_m4_dao_dien_c1

**Agent ID**: worker_m4_dao_dien_c1  
**Milestone**: M4 · Đạo diễn từng chương (Chương 1: `nha-trieu-va-nam-viet`)  
**Timestamp**: 2026-11-03T21:01:00Z  

---

## 1. Observation
- **Nhiệm vụ được giao**:
  - Xây dựng phân cảnh chi tiết cho Chương 1 (`nha-trieu-va-nam-viet`) của video `bac-thuoc-khoi-dau`.
  - File đích: `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`.
  - Phạm vi gồm 4 cảnh: `c1-khoi-dau-au-lac` (1016 frames = 33.87s), `c1-nam-viet-trieu-da` (928 frames = 30.93s), `c1-tranh-cai-su-hoc` (990 frames = 33.00s), `c1-thoa-hiep-lac-tuong` (957 frames = 31.90s). Tổng thời lượng: 129.70s.
- **Dữ liệu kịch bản & nhân vật**:
  - `kichban.json`: Chương 1 có tổng cộng 13 cues thuyết minh với độ dài và từ ngữ cụ thể từ voice sync. Không có thoại bóng thoại `bubbles`. Cảnh 4 cue 2 có khoảnh khắc đắt giá `"Triệu Đà khống chế Lạc tướng"`.
  - `phan-canh.json`: Nhân vật hợp lệ gồm `anDuongVuong` (vnVua), `trieuDa` (trieuDa), `lacTuong` (lacTuong), `danChung` (vnNongDan), `quanLinhHan` (bacLinh). Địa điểm gồm `thanhCoLoa`, `cungDienPhienNgung`, `chienDiaXungTran`, `khongGianTuLieu`, `khongGianToi`, `langQueLacViet`, `nhaSanLacTuong`.
- **Thực thi cổng kiểm**:
  - Lệnh: `node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-trieu-va-nam-viet`
  - Kết quả:
    ```
    Phân cảnh src\videos\bac-thuoc-khoi-dau\phan-canh.json: 17 khung · 130 giây · trung vị 7.5 s/khung · 7.9 khung/phút
      cận/đặc tả 41% · 6 mẫu (Establishing, Artifact, Portrait, Crowd, MapShot, Cards) · 7 địa điểm
      (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)
      · nha-trieu-va-nam-viet: 17 khung · 130s · 7.9 khung/phút · cận 41% · 6 mẫu · 6 khung không phải mặt người

    ✔ Qua cổng (chế độ tự động).
    ```
  - Lỗi: 0. Cảnh báo: 0.
- **Xuất ảnh khung & thẩm định trực quan**:
  - Lệnh: `npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-trieu-va-nam-viet`
  - Đã xuất 17 ảnh khung lẻ tại `out/bac-thuoc-khoi-dau/nhap/khung/k101.png` đến `k117.png` và ảnh ghép tại `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png`.
  - Mở xem trực tiếp bằng công cụ `view_file`:
    - `k101`: Establishing thành Cổ Loa, người dân đi ngang, tựa chữ rõ ràng.
    - `k102`: Artifact đặc tả trống đồng Đông Sơn xoay dưới đèn rọi, nền tối tương phản tốt.
    - `k103`: Portrait An Dương Vương cận cảnh, nét mặt uy nghiêm.
    - `k104`: Crowd quân dân tề tựu quanh An Dương Vương tại thành Cổ Loa.
    - `k105`: Portrait Triệu Đà trung cảnh với trang phục quý tộc phương Bắc.
    - `k106`: Portrait Triệu Đà cận cảnh cùng lính hộ vệ trên nền chiến địa.
    - `k107`: Establishing kinh đô Phiên Ngung tráng lệ.
    - `k108`: Crowd triều đình Phiên Ngung cúi mình trước Triệu Vũ Đế.
    - `k109`: MapShot thể hiện 4 vùng đất Nam Hải, Quế Lâm, Tượng quận, Âu Lạc với đường bờ biển thật.
    - `k110`: Portrait Triệu Đà cận cảnh trầm ngâm trước vấn đề chính thống.
    - `k111`: Cards cân đối giữa Triệu Đà (ô 0) và An Dương Vương (ô 2) với con dấu CHÍNH THỐNG ở giữa và nhãn góc SỬ HỌC VIỆT NAM.
    - `k112`: Establishing chiến địa âm u đánh dấu thời kỳ mất độc lập tự chủ.
    - `k113`: Portrait đặc tả Triệu Đà dưới nền tối khẳng định bản chất xâm lược.
    - `k114`: Establishing làng bản Lạc Việt thanh bình với nhà sàn và rặng tre.
    - `k115`: Crowd dân làng quây quần quanh Lạc tướng bên nhà sàn.
    - `k116`: Portrait cận cảnh Triệu Đà ban ấn tín ngầm giám sát (khoảnh khắc đắt giá).
    - `k117`: Portrait cận cảnh Lạc tướng kiên nghị sẵn sàng đón nhận biến động lớn.

---

## 2. Logic Chain
1. Từ yêu cầu của dây chuyền M4 và quy tắc chất lượng `sanCho("lich-su")`, phân cảnh Chương 1 cần nhịp dựng từ 5–14 khung/phút, thời lượng mỗi khung không quá 15s, máy đứng không quá 12s, tỷ lệ cận/đặc tả ≥ 25%, đa dạng ≥ 3 mẫu khung và ≥ 1 khung không phải mặt người.
2. Với 4 cảnh có tổng thời lượng 129.70s, chúng tôi phân chia thành 17 khung hình (k101–k117), đạt trung bình 7.5s/khung (7.9 khung/phút), nằm hoàn hảo trong dải chuẩn tham chiếu.
3. 20 giây đầu video (`c1-khoi-dau-au-lac`) được bố trí 4 khung hình (k101 bắt đầu 0s, k102 lúc 6s, k103 lúc 12.5s, k104 lúc 18.5s), vượt yêu cầu sàn ≥ 3 khung hình để thu hút người xem ngay từ đầu.
4. Tỷ lệ cỡ cảnh cận và đặc tả đạt 41.2% (7/17 khung: k102, k103, k106, k110, k113, k116, k117), vượt xa mức sàn 25%.
5. Cỡ cảnh được xen kẽ liên tục (toan, dacTa, can, toan, trung, can, toan, trung, toan, can, trung, toan, dacTa, toan, trung, can, can), không bao giờ có 3 khung liền cùng cỡ cảnh (tối đa 2 khung).
6. Toàn bộ 6 mẫu khung trong kit đều được khai thác hiệu quả (Establishing: 4, Artifact: 1, Portrait: 7, Crowd: 3, MapShot: 1, Cards: 1), trong đó có 6 khung không phải mặt người (Establishing, Artifact, MapShot).
7. Mọi khung đều có chuyển động máy quay rõ rệt (`day-vao`, `keo-ra`, `lia-trai`, `lia-phai`), không có khung nào dùng máy đứng `dung`.
8. Khoảnh khắc đắt giá ở Cảnh 4 cue 2 được bao phủ bởi khung k116 và k117 đều có cỡ cận `can`, thể hiện trực quan việc Triệu Đà ban ấn tín ngầm giám sát và ánh mắt kiên nghị của Lạc tướng.
9. 100% chữ hiển thị trên màn hình (`name`, `sub`, `title`, `role`, `notes`, `markers`) được rà soát bằng công cụ đối chiếu tự động, bảo đảm mọi từ ngữ, danh từ và số liệu đều có thật trong lời thuyết minh hoặc khai báo nhân vật của dự án.

---

## 3. Caveats
- No caveats. Toàn bộ 17 khung hình khớp hoàn toàn với kịch bản gốc và qua cổng tự động không lỗi.

---

## 4. Conclusion
- Phân cảnh chi tiết Chương 1 (`nha-trieu-va-nam-viet`) đã hoàn thành xuất sắc tại `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`.
- Đã vượt qua cổng kiểm tra `kiem-phan-canh` với chế độ tự động khắt khe (`--tu-dong --code`) đạt 0 lỗi, 0 cảnh báo.
- Ảnh khung tĩnh và ảnh ghép đã được render và thẩm định trực quan, sẵn sàng chuyển tiếp sang các vai tiếp theo trong dây chuyền (soát khung, âm thanh, render).

---

## 5. Verification Method
- **Kiểm tra cổng phân cảnh**:
  ```bash
  node scripts/kiem-phan-canh.mjs bac-thuoc-khoi-dau --code --tu-dong --chuong=nha-trieu-va-nam-viet
  ```
- **Kiểm tra xuất ảnh khung**:
  ```bash
  npm run anh-khung -- bac-thuoc-khoi-dau --chuong=nha-trieu-va-nam-viet
  ```
- **File kiểm tra trực quan**:
  `out/bac-thuoc-khoi-dau/nhap/khung-ghep-nha-trieu-va-nam-viet.png`
