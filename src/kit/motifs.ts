// MÔ TÍP — "khuôn kể chuyện" theo chủ đề. Agent đọc yêu cầu → TỰ CHỌN 1 mô típ (theo `match` + phán đoán) → làm theo:
// cấu trúc giai đoạn (tỉ lệ thời lượng), nhạc theo giai đoạn, lời chào/kết, giọng, thumbnail, công thức tiêu đề.
// Không hỏi lại người dùng những gì mô típ đã quyết. Chi tiết cách dùng: skill .claude/skills/mo-tip/SKILL.md
import type { CostumeId } from "./characters/bust/costumes";

export type MusicMood =
  | "hung-trang" | "cang-thang" | "bi-an" | "u-am" | "bi-trang" | "chien-thang" | "yen-binh" | "a-dong"
  | "co-tich" | "vui-tuoi" | "hai-huoc" | "giai-thich" | "vien-tuong" | "trinh-tham" | "intro-jingle";

export type Phase = {
  id: string; // ghi vào scene.phase trong kichban.json
  label: string; // tên giai đoạn (gợi ý tên chương YouTube)
  share: number; // tỉ lệ thời lượng (tổng các phase ≈ 1)
  music: MusicMood | null; // không khí nhạc nền (null = chỉ âm thanh hiệu ứng)
  hint: string; // gợi ý nội dung & hình ảnh
};

export type Motif = {
  id: string;
  label: string;
  genre: string; // công thức hình ảnh trong genres.ts
  match: string[]; // từ khoá gợi ý chọn mô típ
  minutes: [number, number]; // thời lượng đề xuất (phút)
  voice: { name: string; speed: number }; // giọng VieNeu
  host: CostumeId; // người dẫn chuyện ở cảnh chào/kết
  intro: string[]; // mẫu lời chào ({kenh} {chu_de} {hook}); bỏ {kenh} nếu channel.config.json chưa có tên
  outro: string[];
  phases: Phase[];
  titleFormulas: string[]; // {chu_de} {nhan_vat} {nam} {hook} {so}
  thumbnail: { mood: string; text: string; hero: string };
};

const CHAO = "Xin chào các bạn, rất vui được gặp lại các bạn{kenh_tren}.";

export const MOTIFS: Motif[] = [
  {
    id: "su-thi",
    label: "Sử thi — trận đánh, sự kiện lịch sử",
    genre: "lich-su",
    match: ["trận", "chiến", "khởi nghĩa", "kháng chiến", "đánh", "chiến dịch", "thủy chiến", "năm 9", "nhà Trần", "Nguyên Mông", "Bạch Đằng", "Điện Biên"],
    minutes: [2, 6],
    voice: { name: "Thiện Minh", speed: 1.0 },
    host: "vnThayDo",
    intro: [CHAO, "Hôm nay, chúng ta sẽ cùng nhau tìm hiểu về {hook}."],
    outro: ["Cảm ơn các bạn đã theo dõi. Nếu thấy hay, hãy đăng ký kênh để cùng khám phá những trang sử hào hùng tiếp theo nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.07, music: "a-dong", hint: "IntroChao: host + thẻ HÔM NAY" },
      { id: "mo-dau", label: "Mở đầu", share: 0.06, music: "a-dong", hint: "Tiêu đề lớn + câu móc (năm, địa danh, kết cục gây tò mò)" },
      { id: "boi-canh", label: "Bối cảnh", share: 0.2, music: "bi-an", hint: "PortraitStage (ai, quan hệ, phản bội) + bản đồ" },
      { id: "xung-dot", label: "Nguyên nhân", share: 0.12, music: "cang-thang", hint: "Bản đồ đường hành quân, quân địch kéo đến" },
      { id: "chuan-bi", label: "Chuẩn bị / kế sách", share: 0.15, music: "bi-an", hint: "Nhân vật chính bày kế (bong bóng thoại), mặt cắt / sơ đồ giải thích" },
      { id: "cao-trao", label: "Diễn biến", share: 0.2, music: "hung-trang", hint: "Trận đánh: máy quay rung, lửa, tiếng hô vào khoảng nghỉ" },
      { id: "ket", label: "Kết quả & ý nghĩa", share: 0.12, music: "chien-thang", hint: "Ăn mừng, dấu năm, ý nghĩa lịch sử" },
      { id: "chao", label: "Lời kết", share: 0.08, music: "a-dong", hint: "LoiKet: cảm ơn + đăng ký" },
    ],
    titleFormulas: ["{chu_de} {nam}: {nhan_vat} {hook}", "{hook}: {chu_de} {nam}", "{nhan_vat} và {chu_de} | Kể chuyện lịch sử bằng hoạt hình"],
    thumbnail: { mood: "hoàng hôn đỏ / lửa trận", text: "≤ 3 từ: tên trận + dấu năm", hero: "anh hùng giơ vũ khí, mặt quyết liệt; quân địch hoảng sợ phía sau" },
  },
  {
    id: "lich-su-tu-lieu",
    label: "Lịch sử tư liệu — một thời kỳ dài, nhiều giai đoạn, khảo cổ, series nhiều tập",
    genre: "lich-su",
    match: ["lịch sử", "khảo cổ", "tiền sử", "thời kỳ", "nền văn hóa", "văn hóa", "hành trình", "nguồn gốc", "triều đại", "thời đại", "tập 1", "tập", "năm lịch sử", "người tiền sử", "đồ đá", "đồ đồng"],
    minutes: [8, 15],
    voice: { name: "Thiện Minh", speed: 1.0 },
    host: "vnThayDo",
    intro: [CHAO, "Hôm nay, chúng ta cùng bước vào {chu_de}: {hook}."],
    outro: ["Cảm ơn các bạn đã đồng hành. Tập sau chúng ta sẽ đi tiếp hành trình này. Hãy đăng ký kênh và bật chuông để không bỏ lỡ nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.05, music: "a-dong", hint: "IntroChao: host + thẻ tên series + số tập" },
      { id: "cau-hoi", label: "Câu hỏi mở đầu", share: 0.06, music: "bi-an", hint: "Câu móc lớn + DÒNG THỜI GIAN toàn tập (các mốc sẽ đi qua)" },
      { id: "giai-doan", label: "Các giai đoạn", share: 0.66, music: "yen-binh", hint: "MỖI giai đoạn = 1 chương YouTube = 2–4 cảnh 30–60s, mỗi cảnh một ĐỊA ĐIỂM riêng; bản đồ nơi tìm thấy, đời sống người thời đó (Actor làm việc), đặc tả hiện vật (CloseUpObject), biến đổi công cụ/kỹ thuật (Transform); đổi nhạc theo không khí từng giai đoạn" },
      { id: "tong-ket", label: "Tổng kết", share: 0.1, music: "chien-thang", hint: "Dòng thời gian đầy đủ, ý nghĩa, điều còn tranh luận" },
      { id: "tap-sau", label: "Hẹn tập sau", share: 0.05, music: "bi-an", hint: "Hé lộ tập sau bằng 1 hình + 1 câu hỏi" },
      { id: "chao", label: "Lời kết", share: 0.08, music: "a-dong", hint: "LoiKet: cảm ơn + đăng ký" },
    ],
    titleFormulas: ["{chu_de} | Tập {so}: {hook}", "{hook} — {chu_de} (Tập {so})"],
    thumbnail: { mood: "nền cổ, ánh sáng ấm, hiện vật nổi bật", text: "≤ 4 từ + số tập", hero: "1 hiện vật/1 người thời đó thật to, có vòng sáng; nhãn TẬP {so}" },
  },
  {
    id: "tieu-su",
    label: "Tiểu sử — cuộc đời một nhân vật",
    genre: "lich-su",
    match: ["cuộc đời", "tiểu sử", "là ai", "vua", "danh nhân", "anh hùng", "nhà thơ", "bà", "ông"],
    minutes: [3, 8],
    voice: { name: "Thiện Minh", speed: 1.0 },
    host: "vnThayDo",
    intro: [CHAO, "Hôm nay, chúng ta sẽ cùng tìm hiểu về cuộc đời của {chu_de}, {hook}."],
    outro: ["Cảm ơn các bạn đã theo dõi. Nhân vật lịch sử nào bạn muốn nghe tiếp? Hãy để lại bình luận và đăng ký kênh nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.06, music: "a-dong", hint: "IntroChao" },
      { id: "xuat-than", label: "Xuất thân", share: 0.18, music: "yen-binh", hint: "Quê hương, gia đình, tuổi thơ (PortraitStage, bản đồ)" },
      { id: "con-duong", label: "Con đường lập nghiệp", share: 0.22, music: "bi-an", hint: "Thử thách, người thầy, bước ngoặt" },
      { id: "dinh-cao", label: "Đỉnh cao", share: 0.24, music: "hung-trang", hint: "Chiến công/tác phẩm lớn nhất" },
      { id: "cuoi-doi", label: "Cuối đời", share: 0.14, music: "bi-trang", hint: "Mất mát, những năm cuối" },
      { id: "di-san", label: "Di sản", share: 0.1, music: "chien-thang", hint: "Ảnh hưởng tới hậu thế, nơi thờ, tên đường" },
      { id: "chao", label: "Lời kết", share: 0.06, music: "a-dong", hint: "LoiKet" },
    ],
    titleFormulas: ["{nhan_vat}: {hook}", "Cuộc đời {nhan_vat} — {hook}"],
    thumbnail: { mood: "chân dung lớn, nền cổ", text: "tên nhân vật + 1 từ gây tò mò", hero: "nhân vật cận cảnh, biểu cảm mạnh" },
  },
  {
    id: "co-tich",
    label: "Cổ tích / truyền thuyết / truyện dân gian",
    genre: "co-tich",
    match: ["sự tích", "cổ tích", "truyền thuyết", "ngày xửa", "Tấm Cám", "Thạch Sanh", "Sơn Tinh", "Thánh Gióng", "Lạc Long Quân", "Âu Cơ", "An Dương Vương", "Mỵ Châu", "Chử Đồng Tử", "Từ Thức", "dân gian", "ngụ ngôn", "truyện"],
    minutes: [3, 8],
    voice: { name: "Ngọc Linh", speed: 0.97 },
    host: "vnThayDo",
    intro: [CHAO, "Hôm nay mình sẽ kể cho các bạn nghe câu chuyện {chu_de}."],
    outro: ["Câu chuyện đến đây là hết rồi. Các bạn rút ra bài học gì? Hãy bình luận và đăng ký kênh để nghe thêm nhiều câu chuyện hay nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.07, music: "co-tich", hint: "IntroChao" },
      { id: "mo-dau", label: "Ngày xửa ngày xưa", share: 0.15, music: "co-tich", hint: "CaptionBox, làng quê, giới thiệu nhân vật" },
      { id: "bien-co", label: "Biến cố", share: 0.2, music: "bi-an", hint: "Mâu thuẫn, kẻ xấu xuất hiện" },
      { id: "thu-thach", label: "Thử thách", share: 0.25, music: "cang-thang", hint: "Phép màu, con vật giúp đỡ, đối đầu" },
      { id: "ket", label: "Kết thúc", share: 0.18, music: "chien-thang", hint: "Ở hiền gặp lành / bài học" },
      { id: "bai-hoc", label: "Bài học", share: 0.08, music: "yen-binh", hint: "Một câu bài học trên thẻ giấy" },
      { id: "chao", label: "Lời kết", share: 0.07, music: "co-tich", hint: "LoiKet" },
    ],
    titleFormulas: ["{chu_de} | {hook}", "{chu_de} — Truyện cổ tích Việt Nam hoạt hình"],
    thumbnail: { mood: "tươi sáng, phép màu lấp lánh", text: "tên truyện", hero: "nhân vật chính + con vật/vật phép" },
  },
  {
    id: "kinh-di",
    label: "Kinh dị / truyện ma / tâm linh",
    genre: "kinh-di",
    match: ["ma", "kinh dị", "rùng rợn", "tâm linh", "ám", "nhà hoang", "quỷ", "nửa đêm", "bí ẩn đáng sợ", "ám ảnh", "đáng sợ", "rùng mình", "horror", "ma quỷ", "oan hồn"],
    minutes: [4, 10],
    voice: { name: "Thiền Tâm Đức", speed: 0.95 },
    host: "vnThayDo",
    intro: ["Xin chào các bạn{kenh_tren}. Hãy tắt đèn, đeo tai nghe vào…", "Câu chuyện đêm nay có tên: {chu_de}."],
    outro: ["Các bạn có tin vào chuyện này không? Hãy kể câu chuyện của bạn ở phần bình luận và đăng ký kênh. Chúc các bạn ngủ ngon… nếu có thể."],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.06, music: "u-am", hint: "IntroChao nền tối, nến, đom đóm" },
      { id: "khong-khi", label: "Không khí", share: 0.17, music: "u-am", hint: "Bối cảnh: làng, nhà, đêm; im lặng có chủ đích" },
      { id: "dau-hieu", label: "Dấu hiệu lạ", share: 0.22, music: "bi-an", hint: "Tiếng động, bóng người, đồ vật xê dịch" },
      { id: "leo-thang", label: "Leo thang", share: 0.25, music: "cang-thang", hint: "Gần hơn, nhanh hơn" },
      { id: "dinh-diem", label: "Đỉnh điểm", share: 0.15, music: null, hint: "Giật mình: Lightning + shake + Glitch + 1 tiếng lớn TRONG KHOẢNG NGHỈ" },
      { id: "ket", label: "Kết bỏ ngỏ", share: 0.09, music: "u-am", hint: "Câu hỏi để lại" },
      { id: "chao", label: "Lời kết", share: 0.06, music: "u-am", hint: "LoiKet nền tối" },
    ],
    titleFormulas: ["{chu_de} | {hook}", "Chuyện có thật: {chu_de}"],
    thumbnail: { mood: "tối, xanh lục lạnh, 1 điểm sáng", text: "≤ 3 từ, màu đỏ/trắng", hero: "bóng ma hoặc khuôn mặt sợ hãi cận cảnh" },
  },
  {
    id: "giai-thich",
    label: "Giải thích / khoa học / vì sao",
    genre: "giai-thich",
    match: ["vì sao", "tại sao", "là gì", "hoạt động", "khoa học", "giải thích", "bí mật", "cơ chế"],
    minutes: [3, 8],
    voice: { name: "Minh Đức", speed: 1.05 },
    host: "bacSi",
    intro: [CHAO, "Bạn có bao giờ thắc mắc {hook}? Hôm nay chúng ta sẽ cùng giải đáp."],
    outro: ["Hy vọng video đã giúp bạn hiểu rõ hơn. Còn điều gì bạn thắc mắc? Hãy bình luận và đăng ký kênh nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Câu hỏi", share: 0.1, music: "giai-thich", hint: "IntroChao host hiện đại, câu hỏi lớn" },
      { id: "nen-tang", label: "Kiến thức nền", share: 0.25, music: "giai-thich", hint: "Icon + nhãn, sơ đồ đơn giản" },
      { id: "giai-thich", label: "Giải thích", share: 0.35, music: "bi-an", hint: "Từng bước, mỗi ý 4–8s, đánh số" },
      { id: "vi-du", label: "Ví dụ thực tế", share: 0.15, music: "vui-tuoi", hint: "Đời sống hằng ngày" },
      { id: "tom-tat", label: "Tóm tắt", share: 0.08, music: "giai-thich", hint: "3 gạch đầu dòng" },
      { id: "chao", label: "Lời kết", share: 0.07, music: "giai-thich", hint: "LoiKet" },
    ],
    titleFormulas: ["Vì sao {chu_de}? {hook}", "{chu_de} hoạt động như thế nào?"],
    thumbnail: { mood: "nền sáng phẳng, màu thương hiệu", text: "câu hỏi ngắn + dấu ?", hero: "host chỉ tay + icon to" },
  },
  {
    id: "top-list",
    label: "Top N / sự thật thú vị",
    genre: "giai-thich",
    match: ["top", "sự thật", "điều", "bất ngờ", "thú vị", "kỷ lục", "những"],
    minutes: [3, 10],
    voice: { name: "Mai Anh", speed: 1.05 },
    host: "vanPhong",
    intro: [CHAO, "Hôm nay là {so} {chu_de} có thể bạn chưa biết. Số {so} sẽ khiến bạn bất ngờ đấy!"],
    outro: ["Bạn thấy điều nào bất ngờ nhất? Bình luận cho mình biết và đăng ký kênh nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Mở đầu", share: 0.08, music: "vui-tuoi", hint: "IntroChao" },
      { id: "muc", label: "Các mục (đếm ngược)", share: 0.82, music: "giai-thich", hint: "Mỗi mục 1 cảnh: số to + icon + 2–3 câu; đổi nhạc ở mục cuối (bi-an/hung-trang)" },
      { id: "chao", label: "Lời kết", share: 0.1, music: "vui-tuoi", hint: "LoiKet" },
    ],
    titleFormulas: ["{so} {chu_de} khiến bạn bất ngờ", "Top {so} {chu_de} | {hook}"],
    thumbnail: { mood: "màu bão hoà, tương phản", text: "con số to + 1–2 từ", hero: "vật thể nổi bật + mặt ngạc nhiên" },
  },
  {
    id: "kiem-hiep",
    label: "Kiếm hiệp / võ hiệp / tiên hiệp",
    genre: "kiem-hiep",
    match: ["kiếm hiệp", "võ lâm", "giang hồ", "cao thủ", "tiên hiệp", "môn phái", "võ công"],
    minutes: [4, 10],
    voice: { name: "Thanh Bình", speed: 1.0 },
    host: "daoSi",
    intro: [CHAO, "Hôm nay, hãy cùng mình bước vào giang hồ với câu chuyện {chu_de}."],
    outro: ["Hồi sau sẽ rõ! Đăng ký kênh để không bỏ lỡ phần tiếp theo nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.06, music: "a-dong", hint: "IntroChao host đạo sĩ" },
      { id: "nhan-vat", label: "Nhân vật", share: 0.16, music: "a-dong", hint: "Giới thiệu chính/phản diện (LowerThird)" },
      { id: "an-oan", label: "Ân oán", share: 0.2, music: "bi-an", hint: "Nguyên do thù hận" },
      { id: "giao-dau", label: "Giao đấu", share: 0.3, music: "hung-trang", hint: "Puppet thuThe→chemXuong, SpeedLines, chữ VÚT!" },
      { id: "ket", label: "Kết", share: 0.2, music: "bi-trang", hint: "Ai thắng, cái giá phải trả" },
      { id: "chao", label: "Lời kết", share: 0.08, music: "a-dong", hint: "LoiKet" },
    ],
    titleFormulas: ["{chu_de} | {hook}"],
    thumbnail: { mood: "mực tàu + đỏ, sương núi", text: "tên chiêu/tên truyện", hero: "2 kiếm khách đối đầu" },
  },
  {
    id: "vien-tuong",
    label: "Viễn tưởng / vũ trụ / tương lai",
    genre: "vien-tuong",
    match: ["vũ trụ", "hành tinh", "người ngoài hành tinh", "tương lai", "robot", "AI", "du hành", "hố đen"],
    minutes: [3, 8],
    voice: { name: "Hải Đăng", speed: 1.02 },
    host: "phiHanhGia",
    intro: [CHAO, "Hôm nay chúng ta sẽ du hành tới {chu_de}."],
    outro: ["Vũ trụ còn vô vàn điều bí ẩn. Đăng ký kênh để cùng khám phá tiếp nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.07, music: "vien-tuong", hint: "IntroChao nền sao" },
      { id: "kham-pha", label: "Khám phá", share: 0.3, music: "vien-tuong", hint: "Planet, Stars, icon UFO/robot" },
      { id: "bi-an", label: "Bí ẩn", share: 0.3, music: "bi-an", hint: "Câu hỏi lớn, Glitch nhẹ" },
      { id: "giai-ma", label: "Giả thuyết", share: 0.25, music: "cang-thang", hint: "Các giả thuyết, sơ đồ" },
      { id: "chao", label: "Lời kết", share: 0.08, music: "vien-tuong", hint: "LoiKet" },
    ],
    titleFormulas: ["{chu_de}: {hook}"],
    thumbnail: { mood: "tím/xanh neon, sao", text: "≤ 3 từ", hero: "phi hành gia nhỏ trước hành tinh khổng lồ" },
  },
  {
    id: "trinh-tham",
    label: "Trinh thám / vụ án / giải mã",
    genre: "trinh-tham",
    match: ["vụ án", "bí ẩn", "điều tra", "mất tích", "giải mã", "thám tử", "hung thủ", "sát nhân", "kẻ sát nhân", "giết người", "án mạng", "sát thủ", "tội phạm", "phá án", "chưa có lời giải", "hàng loạt", "true crime", "serial killer", "killer", "murder", "tội ác"],
    minutes: [5, 12],
    voice: { name: "Thiền Tâm Đức", speed: 1.0 },
    host: "thamTu",
    intro: [CHAO, "Hôm nay chúng ta sẽ cùng giải mã {chu_de}."],
    outro: ["Bạn nghĩ sao về vụ việc này? Hãy để lại giả thuyết của bạn và đăng ký kênh nhé. Hẹn gặp lại!"],
    phases: [
      { id: "chao", label: "Lời chào", share: 0.06, music: "trinh-tham", hint: "IntroChao host thám tử, mưa" },
      { id: "vu-viec", label: "Vụ việc", share: 0.2, music: "trinh-tham", hint: "CaptionBox ngôi thứ nhất" },
      { id: "manh-moi", label: "Manh mối", share: 0.3, music: "bi-an", hint: "Từng manh mối, PortraitStage nghi phạm" },
      { id: "nut-that", label: "Nút thắt", share: 0.2, music: "cang-thang", hint: "Lật ngược" },
      { id: "su-that", label: "Sự thật", share: 0.18, music: "bi-trang", hint: "Kết luận" },
      { id: "chao", label: "Lời kết", share: 0.06, music: "trinh-tham", hint: "LoiKet" },
    ],
    titleFormulas: ["{chu_de}: {hook}", "Bí ẩn {chu_de} — sự thật là gì?"],
    thumbnail: { mood: "noir trắng đen + 1 màu đỏ", text: "≤ 3 từ + dấu ?", hero: "nghi phạm/thám tử, vòng đỏ khoanh chi tiết" },
  },
  {
    id: "thieu-nhi",
    label: "Thiếu nhi / con vật / bài học cho bé",
    genre: "thieu-nhi",
    match: ["bé", "thiếu nhi", "trẻ em", "con vật", "học", "mầm non", "cho bé"],
    minutes: [2, 5],
    voice: { name: "Ngọc Linh", speed: 0.93 },
    host: "hocSinh",
    intro: ["Xin chào các bạn nhỏ{kenh_tren}!", "Hôm nay chúng mình cùng {chu_de} nhé!"],
    outro: ["Các bạn nhỏ có vui không? Nhớ đăng ký kênh để xem thêm nhiều video hay nhé. Tạm biệt!"],
    phases: [
      { id: "chao", label: "Chào bạn nhỏ", share: 0.1, music: "vui-tuoi", hint: "IntroChao nền sáng, bong bóng" },
      { id: "noi-dung", label: "Nội dung", share: 0.65, music: "vui-tuoi", hint: "Câu ngắn, lặp lại, icon con vật to" },
      { id: "on-tap", label: "Ôn tập", share: 0.15, music: "co-tich", hint: "Hỏi – đáp" },
      { id: "chao", label: "Tạm biệt", share: 0.1, music: "vui-tuoi", hint: "LoiKet" },
    ],
    titleFormulas: ["{chu_de} | Video cho bé"],
    thumbnail: { mood: "màu tươi, tròn trịa", text: "1–2 từ to", hero: "con vật dễ thương cười" },
  },
];

export const motif = (id: string) => {
  const m = MOTIFS.find((x) => x.id === id);
  if (!m) throw new Error(`Không có mô típ "${id}". Có: ${MOTIFS.map((x) => x.id).join(", ")}`);
  return m;
};

// Gợi ý mô típ theo từ khoá (agent vẫn phải tự phán đoán — đây chỉ là điểm bắt đầu).
// So khớp theo TỪ NGUYÊN VẸN (không khớp nửa chữ: "ma" không được khớp "mai", "manh", "máy").
const words = (s: string) => s.toLowerCase().normalize("NFC").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const hasPhrase = (text: string[], phrase: string[]) => text.some((_, i) => phrase.every((w, j) => text[i + j] === w));
export const suggestMotif = (request: string) => {
  const t = words(request);
  // Từ khoá nhiều chữ (tên riêng: "Thánh Gióng") nặng điểm hơn từ đơn ("đánh").
  return MOTIFS.map((m) => ({ id: m.id, score: m.match.filter((k) => hasPhrase(t, words(k))).reduce((a, k) => a + words(k).length, 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
};
