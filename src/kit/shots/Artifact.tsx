// MẪU KHUNG: ĐẶC TẢ HIỆN VẬT — vật chiếm gần nửa khung dưới đèn rọi, xoay/đẩy máy chậm; tên + ý giải thích chữ lớn hiện lần lượt bên cạnh.
// Thay cho "thẻ trắng có icon bé giữa cảnh" (KN-023). Dùng cho: hiện vật khảo cổ, đồ vật then chốt, bằng chứng.
//   <Artifact object="trong-dong" title="Trống đồng Ngọc Lũ" sub="Văn hoá Đông Sơn"
//     notes={[{ at: 1.5, text: "Mặt trời 14 tia ở tâm" }, { at: 4, text: "Vòng chim Lạc bay quanh" }]} bg="toi" />
import React from "react";
import { AbsoluteFill } from "remotion";
import { camTransform, clamp, easeOut, ip } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { BronzeAxe, BronzeDrum, Pottery, ShellMidden, StoneTool } from "../props/prehistoric";
import { ChungGiayCakes, DongSonWarship, EggSac, UprisingFlag } from "../props/van-lang";
import { TributePearls } from "../props/tribute";
import { AncientEasternWuSword, IvoryClogsAndHairpin, WhiteWarElephant } from "../props/ba-trieu";
import { BulletList, CamMove, moveCam, PlaceBg, useShot } from "./common";

// Mỗi hiện vật: vẽ ở gốc (0,0) với scale 1; box = [x, y, w, h] khung bao ở scale 1 (đo bằng getBBox, xem Catalog-Shots trang 3).
export const ARTIFACTS = {
  "trong-dong": { label: "Trống đồng (mặt)", box: [-380, -380, 760, 760], el: () => <BronzeDrum view="mat" glow /> },
  "trong-dong-nghieng": { label: "Trống đồng (nghiêng)", box: [-237, -188, 474, 423], el: () => <BronzeDrum view="nghieng" /> },
  "riu-xoe": { label: "Rìu xoè cân Đông Sơn", box: [18, -180, 203, 400], el: () => <BronzeAxe variant="xoe-can" /> },
  "riu-got-vuong": { label: "Rìu đồng gót vuông", box: [-15, -130, 193, 320], el: () => <BronzeAxe variant="got-vuong" /> },
  "gom-hoa-van": { label: "Gốm hoa văn", box: [-111, -168, 223, 348], el: () => <Pottery variant="co-hoa-van" /> },
  "gom-van-thung": { label: "Gốm văn thừng", box: [-130, -147, 260, 277], el: () => <Pottery variant="van-thung" /> },
  "riu-da-mai": { label: "Rìu đá mài", box: [-160, -180, 350, 370], el: () => <StoneTool variant="mai" /> },
  "riu-da-ghe": { label: "Công cụ đá ghè đẽo", box: [-95, -220, 190, 420], el: () => <StoneTool variant="ghe-deo" /> },
  "con-so": { label: "Cồn sò điệp", box: [-350, -140, 700, 340], el: () => <ShellMidden /> },
  "boc-trung": { label: "Bọc trăm trứng", box: [-237, -237, 474, 474], el: () => <EggSac glow={0.8} /> },
  "banh-chung": { label: "Bánh chưng, bánh giầy", box: [-240, -240, 480, 445], el: () => <ChungGiayCakes opened steam /> },
  "thuyen-dong-son": { label: "Thuyền chiến Đông Sơn", box: [-560, -223, 1143, 359], el: () => <DongSonWarship /> },
  "ngoc-trai-cong-nap": { label: "Ngọc trai cống nạp", box: [-270, -165, 540, 330], el: () => <TributePearls /> },
  "co-khoi-nghia": { label: "Cờ khởi nghĩa Mê Linh", box: [-160, -320, 540, 580], el: () => <UprisingFlag glow /> },
  "voi-chien-mot-nga": { label: "Voi trắng một ngà", box: [-280, -250, 560, 480], el: () => <WhiteWarElephant glow /> },
  "guoc-nga-tram-vang": { label: "Guốc ngà và Trâm vàng", box: [-240, -180, 480, 360], el: () => <IvoryClogsAndHairpin glow /> },
  "kiem-co-dong-ngo": { label: "Bảo kiếm cổ Đông Ngô", box: [-280, -160, 560, 320], el: () => <AncientEasternWuSword glow /> },
} satisfies Record<string, { label: string; box: number[]; el: () => React.ReactNode }>;
export type ArtifactId = keyof typeof ARTIFACTS;

export type ArtifactProps = {
  object: ArtifactId;
  title: string;
  sub?: string; // dòng phụ: văn hoá, niên đại, nơi tìm thấy
  notes?: Array<{ at: number; text: string }>; // ý giải thích hiện lần lượt (giây)
  bg?: "toi" | "giay" | "giay-cuon";
  side?: "left" | "right"; // vật nằm bên nào
  spin?: boolean; // xoay rất chậm (vật tròn như trống đồng)
  move?: CamMove;
  appear?: number; // giây vật hiện ra (bật lên)
};

export const Artifact: React.FC<ArtifactProps> = ({ object, title, sub, notes = [], bg = "toi", side = "left", spin, move = "day-vao", appear = 0 }) => {
  const { f, t, s } = useShot();
  const a = ARTIFACTS[object];
  const [bx, by, bw, bh] = a.box;
  const fit = Math.min(720 / bw, 700 / bh); // vừa hộp 720×700
  const left = side === "left";
  const ox = left ? 660 : 1260;
  const oy = 500;
  const pop = ip(f, [s(appear), s(appear) + 12], [0.82, 1], easeOut);
  const op = ip(f, [s(appear), s(appear) + 6], [0, 1]);
  const cam = moveCam(t, move, 1.02, 960, 540, f);
  const dark = bg === "toi";
  const ink = dark ? "#f8eed6" : INK;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <PlaceBg place={bg} />
        <defs>
          <radialGradient id={`spot${object}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={dark ? "#fff3c4" : "#ffffff"} stopOpacity={dark ? 0.35 : 0.55} />
            <stop offset="100%" stopColor={dark ? "#fff3c4" : "#ffffff"} stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={camTransform(cam)}>
          <ellipse cx={ox} cy={oy} rx={560} ry={480} fill={`url(#spot${object})`} />
          <ellipse cx={ox} cy={oy + bh * fit * 0.5 + 30} rx={bw * fit * 0.42} ry={26} fill="#000" opacity={0.28} />
          <g opacity={op} transform={`translate(${ox} ${oy}) scale(${fit * pop}) rotate(${spin ? f * 0.06 : ip(t, [0, 1], [-2, 2])}) translate(${-(bx + bw / 2)} ${-(by + bh / 2)})`}>
            {a.el()}
          </g>
        </g>
      </svg>
      <div style={{ position: "absolute", left: left ? 1160 : 110, top: 150, width: 660, opacity: clamp((f - s(appear + 0.3)) / 10, 0, 1) }}>
        <div style={{ fontFamily: font("title"), fontWeight: 900, fontSize: 68, lineHeight: 1.1, color: ink }}>{title}</div>
        {sub && <div style={{ marginTop: 14, fontFamily: font("body"), fontWeight: 700, fontSize: 34, color: dark ? "#fbbf24" : "#9a3412", letterSpacing: 1 }}>{sub}</div>}
        <div style={{ marginTop: 22, width: 160, height: 8, background: "#b23a2b" }} />
      </div>
      <BulletList items={notes} x={left ? 1160 : 110} y={sub ? 430 : 380} width={680} dark={dark} />
    </AbsoluteFill>
  );
};
