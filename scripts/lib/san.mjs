// MỨC SÀN CHẤT LƯỢNG của dây chuyền tự động (skill day-chuyen). Một chỗ duy nhất: cổng nào cũng đọc từ đây.
// Đây là SÀN chặn làm ẩu, không phải công thức (KN-008, KN-025), và DÙNG CHUNG cho mọi thể loại:
// SAN = mức chung; SAN_THE_LOAI chỉ nới/siết vài số theo nhịp dựng của thể loại (src/kit/genres.ts → pacing).
// Số đo thật mới có ở lịch sử: bản được chọn đẹp nhất (thu-khung-c) 8,4 khung/phút, 33% cận, trung vị chuyển động 3,31;
// bản bị chê (thu-khung-a) 1,4 khung/phút, 0% cận, 1,19. Số của thể loại khác suy từ "pacing" — chỉnh lại sau video đầu tiên
// của thể loại đó (ghi KINH-NGHIEM.md), KHÔNG chỉnh để một video cụ thể qua cổng.
export const SAN = {
  // Phân cảnh (mỗi chương, tính trên các khung của chương)
  khungPhutMin: 5, // ít hơn = cảnh dài 40–60 giây một khung (KN-019)
  khungPhutMax: 14, // nhiều hơn = cắt dồn dập, phim tài liệu khó theo
  canMin: 0.25, // tỉ lệ khung cận/đặc tả (KN-013)
  khungMaxGiay: 15, // khung dài hơn phải tách
  mayDungMaxGiay: 12, // máy đứng quá mức này = ảnh tĩnh
  mauKhacMin: 3, // chương từ 6 khung trở lên dùng ≥ 3 mẫu khung khác nhau
  khongMatMin: 1, // mỗi chương ≥ 1 khung không phải mặt người (Artifact | MapShot | Establishing | tu-dung)
  moDauGiay: 20, // 20 giây đầu video…
  moDauKhungMin: 3, // …có ≥ 3 khung (giữ chân người xem)
  // Kịch bản và giọng
  doDaiLech: 0.15, // tổng thời lượng lệch mục tiêu tối đa ±15%
  chuongGiay: [90, 200], // lời mỗi chương (trừ chương đầu/cuối được ngắn hơn); video < 5 phút không áp
  khoanhKhacMin: 3, // cả video
  langCuoiCanhMax: 4, // giây không lời ở cuối cảnh (KN-023)
  cerMax: 0.08, // tỉ lệ lỗi ký tự Whisper nghe lại mỗi câu
  // Âm thanh
  mixDbMin: 10, // giọng cao hơn nền (dB) — mục tiêu mọi câu
  mixDbSan: 6, // dưới mức này là nền át giọng → lỗi
  mixTamDuocMax: 0.1, // tối đa 10% số câu nằm trong 6–10 dB (cao trào)
  // Video đã render (soat-hinh)
  chuyenDongTrungVi: 2.5,
  dungYenPhanTramMax: 5,
  doanDungYenMax: 0, // đoạn ≥ 6 giây gần đứng yên
  // Soát bằng mắt
  vongSuaMax: 3, // một khung sửa quá 3 vòng → dùng phương án dự phòng (skill day-chuyen)
  // Cảnh diễn (khung tự dựng: chuyện XẢY RA trên hình, skill canh-dien) — để video không thành chuỗi mặt người + thẻ chữ
  canhDienMin: 0.25, // tỉ lệ thời lượng là cảnh diễn (cả video)
  nhipDienMin: 3, // mỗi cảnh diễn ghi ≥ 3 nhịp "dien" (trước → biến cố → sau)
  chanDungLapMax: 2, // một nhân vật làm khung chân dung tối đa 2 lần mỗi chương
};

// Chỉnh theo thể loại (chỉ các số khác mức chung). Lý do lấy từ "pacing" trong src/kit/genres.ts.
export const SAN_THE_LOAI = {
  "kinh-di": { khungPhutMin: 4, chuyenDongTrungVi: 1.8, dungYenPhanTramMax: 12, langCuoiCanhMax: 6 }, // chậm, im lặng có chủ đích → giật
  "co-tich": { khungPhutMin: 4 }, // kể chậm, khung dẫn truyện
  "thieu-nhi": { khungPhutMin: 4, khungPhutMax: 12 }, // chậm vừa, câu ngắn lặp lại
  "giai-thich": { khungPhutMin: 6, khungPhutMax: 16, canMin: 0.2, canhDienMin: 0.15 }, // mỗi ý 4–8 giây; "cận" gồm đặc tả vật/biểu tượng
  "vien-tuong": { khungPhutMax: 16 }, // nhanh, nhiều chuyển cảnh
  "hai-huoc": { khungPhutMax: 18 }, // nhịp nhanh, punchline
  "kiem-hiep": { khungPhutMax: 18 }, // tĩnh → bùng nổ khi đánh
};
export const sanCho = (genre) => ({ ...SAN, ...(SAN_THE_LOAI[genre] ?? {}) });

// Video SỰ THẬT (nói về thế giới thật: lịch sử, kiến thức, vụ án có thật) → mọi câu có dữ kiện phải có nguồn mở được.
// Video HƯ CẤU (cổ tích, truyện ma, viễn tưởng, kiếm hiệp, hài, thiếu nhi) → nội dung truyện là "hu-cau", không cần nguồn;
// câu nào nêu dữ kiện thật (năm, khoa học, địa danh có thật) vẫn cần nguồn. kichban.json ghi rõ "suThat": true | false.
export const SU_THAT_MAC_DINH = { "lich-su": true, "giai-thich": true };

// Câu hỏi bắt buộc của người soát (mỗi khung / mỗi món kit trả "dat" hoặc mô tả lỗi). Cổng kiem-video kiểm đủ khoá.
export const SOAT_KHUNG = {
  chu: "Mọi chữ (tên, tiêu đề, nhãn bản đồ, phụ đề) đọc rõ, không bị người/vật/chữ khác đè, không tràn mép",
  bocCuc: "Không có ô trống vô lý (thẻ trống ô giữa, nửa khung trống), nhân vật chính đủ lớn và ở chỗ dễ thấy",
  nhanVat: "Mặt nhìn rõ (không bị cắt mất mắt/miệng, mũ không che mắt), đúng trang phục và đúng vai của nhân vật đó",
  khopLoi: "Hình đúng điều câu lời đang nói (người, nơi, vật, hành động), chữ trên hình không nói thêm điều lời không nói",
  dien: "CHỈ khung tự dựng: xem các ảnh <id>-b1, b2, b3… theo thứ tự — thấy rõ trước → biến cố → sau như \"dien\" ghi, nhiều thứ cùng chuyển động có nghĩa (không chỉ máy trôi), đọc được ai làm gì (khung mẫu ghi dat)",
  dep: "Màu, phông, ánh sáng hợp bối cảnh câu chuyện; KN-028: không dùng chung cung điện cho nhiều nhà nước, nhân vật mới phải có bối cảnh mới, cảnh chiến tranh phải có chiến trường nhiều lính + tướng nổi bật + vũ khí đa dạng; không vật thừa, lỗi vẽ",
};
export const SOAT_KIT = {
  nhanRa: "Nhìn là nhận ra đúng thứ được yêu cầu (người xem không cần đọc chú thích)",
  thoiKy: "Đúng bối cảnh câu chuyện (thời kỳ, văn hoá hoặc thế giới truyện): trang phục, kiến trúc, đồ vật không lẫn bối cảnh khác",
  tiLe: "Tỉ lệ, nét vẽ, bảng màu cùng phong cách với đồ cũ trong kit (đặt cạnh nhau không lạc tông)",
  loi: "Không lỗi vẽ: không mảng hở, không chồng sai lớp, không phần tử lơ lửng, chữ không tràn",
};
export const SOAT_CUOI = {
  nhip: "Xem soat-16.png: phông, cỡ cảnh, màu thay đổi theo câu chuyện; KN-028: không dùng chung background cung điện cho các nhà nước, chiến trường đa dạng vũ khí và quân binh, không đoạn dài giống hệt nhau",
  khoanhKhac: "Mỗi hàng của soat-khoanh-khac.png thấy rõ TRƯỚC → SAU như kichban ghi",
  moDau: "20 giây đầu có hình mạnh nhất hoặc câu hỏi gây tò mò, không mở bằng màn hình chữ dài",
  chu: "Không chỗ nào chữ bị đè, sai chính tả, tràn mép (xem cả phụ đề)",
  tieng: "Nghe/đo: giọng rõ (npm run mix đạt), nhạc đổi theo chương, tiếng động đúng lúc va chạm",
  thumbnail: "Thumbnail đọc được ở cỡ nhỏ (chữ ≤ 5 từ, mặt hoặc vật lớn), khớp tiêu đề",
  coY: 'Đọc mọi "coY" (khung, cảnh, nhân vật): lý do có thật và thuyết phục, không phải để né cổng (không có coY thì ghi dat)',
};
