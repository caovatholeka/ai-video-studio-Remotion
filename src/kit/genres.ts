// CÔNG THỨC THỂ LOẠI — điểm bắt đầu khi làm video mới. Chọn genre → dùng đúng bảng màu, font, chỉnh màu, nhân vật, bối cảnh, hiệu ứng.
// Xem ảnh mẫu: render still composition "Showcase-TheLoai" (mỗi frame = 1 thể loại, đúng thứ tự mảng dưới).
import type { CostumeId } from "./characters/bust/costumes";
import type { GradePreset } from "./effects/grade";
import { PALETTES, Palette } from "./core/palettes";

export type GenreRecipe = {
  id: string;
  label: string;
  palette: Palette;
  fonts: { title: string; body: string; bubble: string };
  grade: GradePreset;
  grain: number;
  costumes: CostumeId[];
  scenery: string[]; // component gợi ý trong kit/scenery
  effects: string[]; // component gợi ý trong kit/effects
  icons: string[]; // icon gợi ý (node scripts/icons.mjs add ...)
  music: string; // không khí nhạc nền
  pacing: string; // nhịp dựng
};

export const GENRES: GenreRecipe[] = [
  {
    id: "lich-su", label: "Lịch sử / chiến tranh", palette: PALETTES.lichSu,
    fonts: { title: "title", body: "body", bubble: "comic" }, grade: "warm", grain: 0.35,
    costumes: ["vnTuong", "vnLinh", "vnVua", "vnQuan", "vnNongDan", "bacTuong", "bacLinh", "samurai"],
    scenery: ["PaperBg", "Karst", "Water", "CityWall", "AsianHouse", "Pagoda", "MapBase/makeRoute"],
    effects: ["Flames", "Smoke", "Particles(dust)", "OldFilm", "Stamp", "LowerThird"],
    icons: ["fluent-emoji-flat:crossed-swords", "fluent-emoji-flat:scroll", "fluent-emoji-flat:horse", "game-icons:bow-arrow"],
    music: "trống trận, nhạc cụ dân tộc, hùng tráng", pacing: "cảnh 8–20s, bản đồ mở đầu, kết bằng mốc năm",
  },
  {
    id: "co-tich", label: "Cổ tích / truyền thuyết", palette: PALETTES.coTich,
    fonts: { title: "calligraphy", body: "body", bubble: "comic" }, grade: "dream", grain: 0.2,
    costumes: ["vnNongDan", "vnNuTuThan", "vnThayDo", "vnVua", "daoSi", "congChua", "honMa"],
    scenery: ["Sky(day)", "Clouds", "Hills", "Hut", "Tree(bamboo/willow)", "Water"],
    effects: ["Particles(petal/sparkle)", "Aura", "LightRays"],
    icons: ["fluent-emoji-flat:fish", "fluent-emoji-flat:rooster", "fluent-emoji-flat:turtle", "fluent-emoji-flat:dragon"],
    music: "sáo trúc, đàn tranh, nhẹ nhàng", pacing: "kể chậm, nhiều khung dẫn truyện (CaptionBox)",
  },
  {
    id: "kinh-di", label: "Kinh dị / tâm linh", palette: PALETTES.kinhDi,
    fonts: { title: "horror", body: "body", bubble: "hand" }, grade: "horror", grain: 0.5,
    costumes: ["honMa", "xacSong", "maCaRong", "phuThuyAc", "vnNongDan"],
    scenery: ["Sky(night)", "Moon", "Tree(dead)", "Room(horror)", "Hut"],
    effects: ["Fog", "Lightning", "Rain", "Glitch", "Particles(firefly)", "Vignette(mạnh)"],
    icons: ["fluent-emoji-flat:ghost", "fluent-emoji-flat:bat", "fluent-emoji-flat:skull", "fluent-emoji-flat:spider"],
    music: "drone trầm, tiếng gió, giật mình (SFX)", pacing: "chậm → giật bất ngờ (jump scare 1–2 lần), im lặng có chủ đích",
  },
  {
    id: "vien-tuong", label: "Khoa học viễn tưởng", palette: PALETTES.vienTuong,
    fonts: { title: "scifi", body: "body", bubble: "scifi" }, grade: "neon", grain: 0.2,
    costumes: ["phiHanhGia", "cyberpunk", "bacSi"],
    scenery: ["Sky(night)", "Stars", "Planet", "CitySkyline(night)", "Room(lab)"],
    effects: ["Glitch", "Aura", "LightRays", "Particles(sparkle)", "SpeedLines"],
    icons: ["fluent-emoji-flat:rocket", "fluent-emoji-flat:robot", "fluent-emoji-flat:alien", "fluent-emoji-flat:flying-saucer"],
    music: "synth, điện tử không gian", pacing: "nhanh, nhiều chuyển cảnh slide/wipe",
  },
  {
    id: "kiem-hiep", label: "Kiếm hiệp / tiên hiệp", palette: PALETTES.kiemHiep,
    fonts: { title: "fantasy", body: "body", bubble: "comic" }, grade: "none", grain: 0.25,
    costumes: ["kiemKhach", "nuHiep", "daoSi", "nhaSu", "samurai"],
    scenery: ["Peaks(snow=false)", "Tree(bamboo)", "Fog", "Pagoda", "Water"],
    effects: ["SpeedLines", "ImpactText", "Particles(petal/leaf)", "Aura", "shake"],
    icons: ["game-icons:crossed-swords", "game-icons:dragon-head", "game-icons:pagoda"],
    music: "cổ cầm, sáo, trống khi giao đấu", pacing: "tĩnh → bùng nổ khi đánh (Puppet thuThe→chemXuong + SpeedLines)",
  },
  {
    id: "giai-thich", label: "Giải thích / top 10 / kiến thức", palette: PALETTES.giaiThich,
    fonts: { title: "headline", body: "body", bubble: "body" }, grade: "none", grain: 0,
    costumes: ["bacSi", "vanPhong", "hocSinh"],
    scenery: ["nền phẳng màu palette.bg", "Room(modern)"],
    effects: ["Tag", "LowerThird", "Avatar (đám đông DiceBear CC0)", "Icon"],
    icons: ["fluent-emoji-flat:light-bulb", "fluent-emoji-flat:books", "fluent-emoji-flat:magnifying-glass-tilted-left", "fluent-emoji-flat:globe-showing-asia-australia"],
    music: "lo-fi, upbeat nhẹ", pacing: "nhanh, mỗi ý 4–8s, số thứ tự to, icon minh hoạ",
  },
  {
    id: "hai-huoc", label: "Hài hước / đời thường", palette: PALETTES.haiHuoc,
    fonts: { title: "comicTitle", body: "body", bubble: "comic" }, grade: "warm", grain: 0.15,
    costumes: ["vanPhong", "dauBep", "hocSinh", "haiTac", "canhSat"],
    scenery: ["Room(modern)", "Table", "CitySkyline(day)", "Hills"],
    effects: ["ImpactText", "SpeedLines", "SpeechBubble(shout)", "shake"],
    icons: ["fluent-emoji-flat:bomb", "fluent-emoji-flat:money-bag"],
    music: "ukulele, kèn vui, hiệu ứng 'boing'", pacing: "nhịp nhanh, punchline có chữ tượng thanh + rung",
  },
  {
    id: "trinh-tham", label: "Trinh thám / noir", palette: PALETTES.trinhTham,
    fonts: { title: "headline", body: "body", bubble: "hand" }, grade: "noir", grain: 0.45,
    costumes: ["thamTu", "canhSat", "vanPhong", "maCaRong"],
    scenery: ["CitySkyline(night)", "Room(modern, night)", "Lamp(desk)"],
    effects: ["Rain", "Fog", "CaptionBox", "Vignette(mạnh)"],
    icons: ["fluent-emoji-flat:magnifying-glass-tilted-left", "fluent-emoji-flat:hourglass-not-done"],
    music: "jazz trầm, saxophone", pacing: "dẫn truyện ngôi thứ nhất bằng CaptionBox, hé lộ manh mối dần",
  },
  {
    id: "thieu-nhi", label: "Thiếu nhi / con vật", palette: PALETTES.coTich,
    fonts: { title: "kids", body: "kids", bubble: "kids" }, grade: "dream", grain: 0,
    costumes: ["hocSinh", "congChua", "phiHanhGia", "vnNongDan"],
    scenery: ["Sky(day)", "Clouds", "Hills", "Tree(round/palm)", "Sun"],
    effects: ["Particles(bubble/sparkle)", "LightRays"],
    icons: ["fluent-emoji-flat:elephant", "fluent-emoji-flat:tiger", "fluent-emoji-flat:turtle", "fluent-emoji-flat:monkey"],
    music: "vui tươi, xylophone", pacing: "chậm vừa, câu ngắn, lặp lại, màu tươi",
  },
];

export const genre = (id: string) => {
  const g = GENRES.find((x) => x.id === id);
  if (!g) throw new Error(`Không có thể loại "${id}". Có: ${GENRES.map((x) => x.id).join(", ")}`);
  return g;
};
