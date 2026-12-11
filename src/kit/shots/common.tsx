// PHẦN DÙNG CHUNG của các MẪU KHUNG (B-019): máy quay khoá trong phông, địa điểm dựng sẵn, chữ lớn.
// Mọi mốc thời gian của mẫu khung tính bằng GIÂY từ đầu khung (để viết thẳng trong phan-canh.json).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, clamp, easeInOut, ip } from "../core/anim";
import { font } from "../core/fonts";
import { C, INK } from "../core/palettes";
import { AsianHouse, Castle, CitySkyline, CityWall, Hut, Pagoda } from "../scenery/buildings";
import { Bookshelf, Lamp, Planet, Room, Table } from "../scenery/interior";
import { Dunes, Forest, Ground, Hills, Karst, Moon, Peaks, Sky, SkyPreset, Stars, Sun, Tree } from "../scenery/landscape";
import { BronzeWorkshop, Cave, RiceField, Riverbank, StiltHouse } from "../scenery/prehistoric";
import { LangBacSwamp, MeLinhPalace, NghiaLinhMountain, PaperScrollBg, VanLangPalace } from "../scenery/van-lang";
import { DaTrachSwamp, LuongFortress, TuyGate, VanXuanPalace } from "../scenery/van-xuan";
import { BoDienFortressScenery, DongNgoCampScenery, NuiNuaScenery, SaTruongCuuChanScenery } from "../scenery/ba-trieu";

// ─── Thời gian trong khung ───
export const ShotCtx = React.createContext<{ dur: number }>({ dur: 300 });
// f = frame từ đầu khung, dur = số frame của khung, t = tiến độ 0..1, s(giây) → frame
export const useShot = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { dur } = React.useContext(ShotCtx);
  return { f, dur, fps, t: clamp(f / Math.max(1, dur), 0, 1), s: (sec: number) => Math.round(sec * fps) };
};

// ─── Máy quay ───
// Phông trong kit chỉ rộng đúng 1920×1080 → zoom < 1 hoặc lia quá tay là lộ mép (KN-023). safeCam khoá khung trong phông.
export const safeCam = (c: Cam, w = 1920, h = 1080): Cam => {
  const zoom = Math.max(1, c.zoom);
  const hw = 960 / zoom;
  const hh = 540 / zoom;
  return { ...c, zoom, cx: clamp(c.cx, hw, w - hw), cy: clamp(c.cy, hh, h - hh) };
};

export type CamMove = "dung" | "day-vao" | "keo-ra" | "lia-trai" | "lia-phai" | "rung";
// Chuyển động máy theo kiểu, quanh tâm (cx, cy), zoom gốc z. "dung" vẫn trôi rất nhẹ để khung không chết.
export const moveCam = (t: number, move: CamMove, z = 1.08, cx = 960, cy = 540, f = 0): Cam => {
  const e = easeInOut(t);
  switch (move) {
    case "day-vao":
      return safeCam({ zoom: z * ip(e, [0, 1], [1, 1.14]), cx, cy });
    case "keo-ra":
      return safeCam({ zoom: z * ip(e, [0, 1], [1.14, 1]), cx, cy });
    case "lia-trai":
    case "lia-phai": {
      const zz = Math.max(z, 1.18);
      const room = 960 - 960 / zz;
      const d = move === "lia-trai" ? -1 : 1;
      return safeCam({ zoom: zz, cx: cx - d * room * 0.9 + d * room * 1.8 * e, cy });
    }
    case "rung":
      return safeCam({ zoom: z * 1.04, cx: cx + Math.sin(f / 7) * 6 + Math.sin(f / 3.1) * 3, cy: cy + Math.cos(f / 5.3) * 5 });
    default:
      return safeCam({ zoom: z * ip(t, [0, 1], [1, 1.03]), cx: cx + ip(t, [0, 1], [-8, 8]), cy });
  }
};

// ─── Địa điểm dựng sẵn (phông kín khung 1920×1080) ───
export type PlaceTime = "ngay" | "chieu" | "dem";
export type PlaceId =
  | "nha-san" | "ruong-lua" | "ben-song" | "bo-bien" | "xuong-duc" | "hang" | "trong-hang"
  | "nui-nghia-linh" | "cung-dien" | "cung-dien-me-linh" | "dam-lay-lang-bac" | "giay-cuon" | "giay" | "toi"
  // địa điểm CHUNG cho mọi thể loại (ghép phông có sẵn của skill boi-canh)
  | "pho" | "lau-dai" | "phong" | "phong-co" | "phong-ma" | "phong-thi-nghiem" | "vu-tru" | "rung" | "rung-ma" | "nui-cao" | "sa-mac" | "lang-que" | "thanh-co"
  // Khởi nghĩa Bà Triệu
  | "nui-nua" | "bo-dien" | "sa-truong-cuu-chan" | "doanh-trai-dong-ngo"
  | "cung-dien-van-xuan" | "don-luong" | "cong-tuy" | "dam-lay-da-trach" | "chien-truong-van-xuan";
// ground: y mặt đất (để đặt người đi lại). sky: màu gần chân trời (làm lớp sương đẩy phông ra xa).
export const PLACES: Record<PlaceId, { label: string; ground: number; haze: Record<PlaceTime, string> }> = {
  "nha-san": { label: "nhà sàn Đông Sơn", ground: 800, haze: { ngay: "#dbeafe", chieu: "#fed7aa", dem: "#1e293b" } },
  "ruong-lua": { label: "ruộng lúa nước", ground: 860, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "ben-song": { label: "bến sông", ground: 900, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "bo-bien": { label: "bờ biển", ground: 900, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "xuong-duc": { label: "xưởng đúc đồng", ground: 880, haze: { ngay: "#fde68a", chieu: "#fdba74", dem: "#292524" } },
  hang: { label: "cửa hang đá vôi", ground: 860, haze: { ngay: "#dbeafe", chieu: "#fed7aa", dem: "#1e293b" } },
  "trong-hang": { label: "trong hang", ground: 880, haze: { ngay: "#334155", chieu: "#3f2a1d", dem: "#0f172a" } },
  "nui-nghia-linh": { label: "núi Nghĩa Lĩnh", ground: 900, haze: { ngay: "#fef9c3", chieu: "#fed7aa", dem: "#1e293b" } },
  "cung-dien": { label: "nhà sàn thủ lĩnh", ground: 860, haze: { ngay: "#fde68a", chieu: "#fdba74", dem: "#1e293b" } },
  "cung-dien-me-linh": { label: "kinh đô Mê Linh", ground: 860, haze: { ngay: "#fde68a", chieu: "#fdba74", dem: "#1e293b" } },
  "dam-lay-lang-bac": { label: "chiến trường Lãng Bạc", ground: 880, haze: { ngay: "#94a3b8", chieu: "#64748b", dem: "#0f172a" } },
  "giay-cuon": { label: "tranh giấy cuộn (truyền thuyết)", ground: 880, haze: { ngay: "#fef3c7", chieu: "#fde68a", dem: "#fee2e2" } },
  giay: { label: "nền giấy", ground: 880, haze: { ngay: "#f3ead7", chieu: "#f3ead7", dem: "#d8c9a8" } },
  toi: { label: "nền tối (đặc tả)", ground: 880, haze: { ngay: "#1f2937", chieu: "#1f2937", dem: "#0b0f17" } },
  pho: { label: "phố, thành phố hiện đại", ground: 880, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#0f172a" } },
  "lau-dai": { label: "lâu đài châu Âu", ground: 880, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  phong: { label: "phòng hiện đại", ground: 820, haze: { ngay: "#fef3c7", chieu: "#fed7aa", dem: "#1e293b" } },
  "phong-co": { label: "phòng cổ (gỗ, đèn dầu)", ground: 820, haze: { ngay: "#fde68a", chieu: "#fdba74", dem: "#292524" } },
  "phong-ma": { label: "phòng hoang (kinh dị)", ground: 820, haze: { ngay: "#334155", chieu: "#3f2a1d", dem: "#0b0f17" } },
  "phong-thi-nghiem": { label: "phòng thí nghiệm", ground: 820, haze: { ngay: "#e0f2fe", chieu: "#e0e7ff", dem: "#0f172a" } },
  "vu-tru": { label: "vũ trụ, hành tinh", ground: 900, haze: { ngay: "#0b1026", chieu: "#1a1033", dem: "#05070f" } },
  rung: { label: "rừng", ground: 880, haze: { ngay: "#dcfce7", chieu: "#fed7aa", dem: "#0f172a" } },
  "rung-ma": { label: "rừng cây chết (kinh dị)", ground: 880, haze: { ngay: "#475569", chieu: "#57423a", dem: "#0b0f17" } },
  "nui-cao": { label: "núi cao, chùa trên núi (kiếm hiệp)", ground: 900, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "sa-mac": { label: "sa mạc", ground: 900, haze: { ngay: "#fef3c7", chieu: "#fdba74", dem: "#1e293b" } },
  "lang-que": { label: "làng quê Á Đông (nhà ngói, tre)", ground: 860, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "thanh-co": { label: "thành cổ, tường thành", ground: 880, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "nui-nua": { label: "vùng núi Nưa hiểm trở", ground: 880, haze: { ngay: "#dbeafe", chieu: "#fed7aa", dem: "#0f172a" } },
  "bo-dien": { label: "căn cứ 7 đồn lũy Bồ Điền", ground: 880, haze: { ngay: "#e0f2fe", chieu: "#fed7aa", dem: "#1e293b" } },
  "sa-truong-cuu-chan": { label: "sa trường quyết chiến Cửu Chân", ground: 880, haze: { ngay: "#fef3c7", chieu: "#fca5a5", dem: "#1c1917" } },
  "doanh-trai-dong-ngo": { label: "doanh trại quân Đông Ngô", ground: 880, haze: { ngay: "#e0f2fe", chieu: "#fecaca", dem: "#0f172a" } },
  "cung-dien-van-xuan": { label: "sân điện Vạn Xuân", ground: 880, haze: { ngay: "#fef3c7", chieu: "#fed7aa", dem: "#1e293b" } },
  "don-luong": { label: "đồn quân Lương", ground: 880, haze: { ngay: "#cbd5e1", chieu: "#64748b", dem: "#0f172a" } },
  "cong-tuy": { label: "cổng quân Tùy", ground: 880, haze: { ngay: "#cbd5e1", chieu: "#475569", dem: "#0b1020" } },
  "dam-lay-da-trach": { label: "đầm Dạ Trạch", ground: 880, haze: { ngay: "#dbeafe", chieu: "#64748b", dem: "#0f172a" } },
  "chien-truong-van-xuan": { label: "chiến trường Vạn Xuân", ground: 880, haze: { ngay: "#fef3c7", chieu: "#c2410c", dem: "#1e293b" } },
};

const SKY: Record<PlaceTime, SkyPreset> = { ngay: "day", chieu: "dusk", dem: "night" };

export const PlaceBg: React.FC<{ place: PlaceId; time?: PlaceTime; seed?: number }> = ({ place, time = "ngay", seed = 1 }) => {
  switch (place) {
    case "nha-san":
      return <StiltHouse time={time} seed={seed} hasFire={time !== "ngay"} />;
    case "ruong-lua":
      return <RiceField time={time} seed={seed} farmers={false} />;
    case "ben-song":
      return <Riverbank variant="river" time={time} seed={seed} hasDugoutBoat />;
    case "bo-bien":
      return <Riverbank variant="coast" time={time} seed={seed} hasDugoutBoat />;
    case "xuong-duc":
      return <BronzeWorkshop time={time} seed={seed} />;
    case "hang":
      return <Cave view="ngoai" time={time} seed={seed} hasFire={time !== "ngay"} />;
    case "trong-hang":
      return <Cave view="trong" time={time} seed={seed} hasFire />;
    case "nui-nghia-linh":
      return <NghiaLinhMountain time={time} />;
    case "cung-dien":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={760} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1560} y={190} /> : <Sun x={1540} y={200} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Hills base={760} seed={`cd${seed}`} color={time === "dem" ? "#1e293b" : "#7d9a5b"} x0={-100} x1={2020} />
          <Ground y={840} color={time === "dem" ? "#3f3a33" : "#c9a874"} x0={-100} x1={2020} />
          <VanLangPalace x={960} y={860} scale={1.05} />
        </g>
      );
    case "cung-dien-me-linh":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={760} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1560} y={190} /> : <Sun x={1540} y={200} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Karst base={760} seed={`cdml-k${seed}`} far={time === "dem" ? "#1e293b" : "#64748b"} mid={time === "dem" ? "#0f172a" : "#475569"} x0={-100} x1={2020} />
          <Hills base={780} seed={`cdml-h${seed}`} color={time === "dem" ? "#0f172a" : "#2e5a27"} x0={-100} x1={2020} />
          <Ground y={860} color={time === "dem" ? "#292524" : "#a88858"} x0={-100} x1={2020} />
          <MeLinhPalace x={960} y={860} scale={1.05} />
        </g>
      );
    case "dam-lay-lang-bac":
      return (
        <g>
          <Sky preset={time === "dem" ? "night" : "storm"} horizon={780} x0={0} x1={1920} />
          {time === "dem" && <Moon x={1560} y={180} />}
          <Karst base={760} seed={`lb-k${seed}`} far={time === "dem" ? "#0f172a" : "#334155"} mid={time === "dem" ? "#0b0f19" : "#1e293b"} x0={-100} x1={2020} />
          <LangBacSwamp time={time} seed={seed} />
        </g>
      );
    case "giay-cuon":
      return <PaperScrollBg tint={time === "ngay" ? "warm" : time === "chieu" ? "gold" : "crimson"} seed={seed} />;
    case "giay":
      // PaperBg là HTML (AbsoluteFill), đặt trong <svg> thì không hiện → vẽ lại cùng màu bằng SVG
      return (
        <g>
          <defs>
            <radialGradient id={`giay${seed}`} cx="50%" cy="42%" r="75%">
              <stop offset="0%" stopColor={C.paperLight} />
              <stop offset="55%" stopColor={C.paper} />
              <stop offset="100%" stopColor={C.paperDark} />
            </radialGradient>
          </defs>
          <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#giay${seed})`} />
        </g>
      );
    case "pho":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={800} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1600} y={170} /> : <Sun x={1600} y={190} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <CitySkyline base={840} seed={`ph${seed}`} night={time === "dem"} x0={-100} x1={2020} />
          <Ground y={880} color={time === "dem" ? "#1f2430" : "#6b7280"} x0={-100} x1={2020} />
        </g>
      );
    case "lau-dai":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={800} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={400} y={180} /> : <Sun x={400} y={200} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Hills base={820} seed={`ld${seed}`} color={time === "dem" ? "#1e293b" : "#7d9a5b"} x0={-100} x1={2020} />
          <Castle x={1180} y={880} s={1.25} />
          <Ground y={880} color={time === "dem" ? "#2a3326" : "#8fae63"} x0={-100} x1={2020} />
        </g>
      );
    case "phong":
    case "phong-co":
    case "phong-ma":
    case "phong-thi-nghiem": {
      const style = ({ phong: "modern", "phong-co": "ancient", "phong-ma": "horror", "phong-thi-nghiem": "lab" } as const)[place];
      return (
        <g>
          <Room style={style} floorY={820} night={time === "dem"} />
          {style !== "lab" && <Bookshelf x={1500} y={820} />}
          <Table x={1100} y={820} />
          {time === "dem" && <rect x={-200} y={-200} width={2320} height={1480} fill="#0b1020" opacity={0.5} />}
          <Lamp x={1180} y={700} kind={style === "modern" || style === "lab" ? "desk" : style === "horror" ? "lantern" : "oil"} on={time !== "ngay"} />
        </g>
      );
    }
    case "vu-tru":
      return (
        <g>
          <rect x={-200} y={-200} width={2320} height={1480} fill={time === "chieu" ? "#1a1033" : "#070a18"} />
          <Stars count={160} seed={`vt${seed}`} maxY={1080} x0={0} x1={1920} />
          <Planet x={1450} y={760} r={300} color="#d98c5f" ring spin={0.2} />
          <Planet x={380} y={260} r={70} color="#7dd3fc" />
        </g>
      );
    case "rung":
    case "rung-ma": {
      const ma = place === "rung-ma";
      return (
        <g>
          <Sky preset={ma ? (time === "ngay" ? "storm" : "night") : SKY[time]} horizon={820} x0={0} x1={1920} />
          {(ma || time === "dem") && <Moon x={1500} y={170} />}
          <Hills base={760} seed={`r${seed}`} color={ma || time === "dem" ? "#1e293b" : "#5f8a4e"} x0={-100} x1={2020} />
          <Forest y={830} kind={ma ? "dead" : "pine"} count={14} scale={1.1} seed={`rf${seed}`} x0={-100} x1={2020} />
          <Ground y={880} color={ma ? "#2a2622" : time === "dem" ? "#1f2a1f" : "#4d7a3a"} x0={-100} x1={2020} />
        </g>
      );
    }
    case "nui-cao":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={820} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1560} y={170} /> : <Sun x={1560} y={190} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Peaks base={860} snow seed={`nc${seed}`} x0={-100} x1={2020} />
          <Forest y={890} kind="pine" count={8} scale={0.7} seed={`ncf${seed}`} x0={-100} x1={2020} />
          <Ground y={900} color={time === "dem" ? "#1f2a1f" : "#6b8f4e"} x0={-100} x1={2020} />
          <Pagoda x={1250} y={905} s={1} />
        </g>
      );
    case "sa-mac":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={860} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1500} y={190} /> : <Sun x={1500} y={210} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Dunes base={900} seed={`sm${seed}`} x0={-100} x1={2020} />
        </g>
      );
    case "lang-que":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={800} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1600} y={170} /> : <Sun x={1600} y={190} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Hills base={780} seed={`lq${seed}`} color={time === "dem" ? "#1e293b" : "#7d9a5b"} x0={-100} x1={2020} />
          <Ground y={860} color={time === "dem" ? "#3f3a33" : "#c9a874"} x0={-100} x1={2020} />
          <AsianHouse x={1150} y={860} s={1.1} />
          <Hut x={520} y={860} s={0.9} />
          <Tree kind="bamboo" x={1560} y={860} s={1.2} seed={seed} />
          <Tree kind="bamboo" x={240} y={860} s={1} seed={seed + 1} />
        </g>
      );
    case "thanh-co":
      return (
        <g>
          <Sky preset={SKY[time]} horizon={760} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1560} y={170} /> : <Sun x={1560} y={190} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Karst base={830} seed={`tc${seed}`} x0={-100} x1={2020} />
          <CityWall y={800} h={80} x0={-100} x1={2020} />
          <Ground y={880} color={time === "dem" ? "#3f3a33" : "#b9a27a"} x0={-100} x1={2020} />
        </g>
      );
    case "toi":
      return (
        <g>
          <defs>
            <radialGradient id={`toi${seed}`} cx="45%" cy="45%" r="75%">
              <stop offset="0%" stopColor="#3b3326" />
              <stop offset="100%" stopColor="#0d0b08" />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill={`url(#toi${seed})`} />
        </g>
      );
    case "nui-nua":
      return <NuiNuaScenery time={time} seed={seed} />;
    case "bo-dien":
      return <BoDienFortressScenery time={time} seed={seed} />;
    case "sa-truong-cuu-chan":
      return <SaTruongCuuChanScenery time={time} seed={seed} />;
    case "doanh-trai-dong-ngo":
      return <DongNgoCampScenery time={time} seed={seed} />;
    case "cung-dien-van-xuan":
      return <VanXuanPalace time={time} />;
    case "don-luong":
      return <LuongFortress time={time} />;
    case "cong-tuy":
      return <TuyGate time={time} />;
    case "dam-lay-da-trach":
      return <DaTrachSwamp time={time} />;
    case "chien-truong-van-xuan":
      return (
        <g>
          <Sky preset={time === "dem" ? "night" : time === "chieu" ? "dusk" : "storm"} horizon={780} x0={0} x1={1920} />
          {time === "dem" ? <Moon x={1560} y={180} /> : <Sun x={1560} y={190} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} />}
          <Hills base={790} seed={`vx-battle-${seed}`} color={time === "dem" ? "#1e293b" : "#526c4a"} x0={-100} x1={2020} />
          <Ground y={880} color={time === "dem" ? "#2a2622" : "#9a774d"} x0={-100} x1={2020} />
        </g>
      );
  }
};

// Lớp sương đẩy phông ra xa (rẻ hơn làm mờ). k: 0 = không, 0.5 = xa hẳn.
export const Haze: React.FC<{ place: PlaceId; time?: PlaceTime; k?: number }> = ({ place, time = "ngay", k = 0.3 }) => (
  <rect x={-200} y={-200} width={2320} height={1480} fill={PLACES[place].haze[time]} opacity={k} />
);

// ─── Chữ lớn (đọc được trên điện thoại): tên ≥ 56px, phụ ≥ 32px. Đặt ngoài SVG (HTML). ───
export const NamePlate: React.FC<{ name: string; role?: string; x: number; y: number; at?: number; color?: string; align?: "left" | "right" }> = ({
  name,
  role,
  x,
  y,
  at = 0.3,
  color = "#b23a2b",
  align = "left",
}) => {
  const { f, s } = useShot();
  const a = s(at);
  if (f < a) return null;
  const k = ip(f, [a, a + 12], [0, 1], (v) => 1 - Math.pow(1 - v, 3));
  return (
    <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? 1920 - x : undefined, top: y, opacity: k, transform: `translateX(${(1 - k) * (align === "left" ? -60 : 60)}px)`, textAlign: align }}>
      <div style={{ display: "inline-block", padding: "12px 32px", background: color, color: "#fff", fontFamily: font("title"), fontWeight: 900, fontSize: 64, lineHeight: 1.1, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}` }}>{name}</div>
      {role && (
        <div style={{ marginTop: 14, display: "block" }}>
          <span style={{ display: "inline-block", padding: "8px 22px", background: "#f8eed6", color: INK, fontFamily: font("body"), fontWeight: 800, fontSize: 36, border: `5px solid ${INK}` }}>{role}</span>
        </div>
      )}
    </div>
  );
};

// Danh sách ý hiện lần lượt (thay cho bảng chữ nhỏ giữa cảnh). Mỗi ý ≥ 38px.
export const BulletList: React.FC<{ items: Array<{ at: number; text: string }>; x: number; y: number; width?: number; dark?: boolean }> = ({ items, x, y, width = 640, dark }) => {
  const { f, s } = useShot();
  return (
    <div style={{ position: "absolute", left: x, top: y, width, display: "flex", flexDirection: "column", gap: 18 }}>
      {items.map((it, i) => {
        const a = s(it.at);
        if (f < a) return null;
        const k = ip(f, [a, a + 10], [0, 1]);
        return (
          <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 24}px)`, display: "flex", gap: 16, alignItems: "flex-start", fontFamily: font("body"), fontWeight: 700, fontSize: 40, lineHeight: 1.25, color: dark ? "#f8eed6" : INK }}>
            <span style={{ flex: "0 0 auto", width: 22, height: 22, marginTop: 14, borderRadius: 4, background: "#b23a2b", border: `3px solid ${dark ? "#f8eed6" : INK}` }} />
            <span>{it.text}</span>
          </div>
        );
      })}
    </div>
  );
};
