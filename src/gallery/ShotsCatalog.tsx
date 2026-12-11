// CATALOG MẪU KHUNG (B-019): mỗi trang 150 frame là một mẫu khung đang chạy. Xem ảnh tĩnh ở frame 150·i + 100.
//   0 Portrait · 1 Crowd · 2 Artifact · 3 Establishing · 4 MapShot · 5 Cards · 6 Portrait (trung, bên phải, có người sau) · 7 đo kích thước hiện vật
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ARTIFACTS, ArtifactId } from "../kit/shots/Artifact";
import { Artifact } from "../kit/shots/Artifact";
import { Cards } from "../kit/shots/Cards";
import { ShotCtx } from "../kit/shots/common";
import { Crowd } from "../kit/shots/Crowd";
import { Establishing } from "../kit/shots/Establishing";
import { MapShot } from "../kit/shots/MapShot";
import { Portrait } from "../kit/shots/Portrait";

const PAGE = 150;

const Measure: React.FC = () => {
  const refs = React.useRef<Record<string, SVGGElement | null>>({});
  React.useEffect(() => {
    for (const [id, g] of Object.entries(refs.current)) {
      if (!g) continue;
      const b = g.getBBox();
      console.log(`BBOX ${id} [${Math.round(b.x)}, ${Math.round(b.y)}, ${Math.round(b.width)}, ${Math.round(b.height)}]`);
    }
  }, []);
  return (
    <svg width={1920} height={1080}>
      {(Object.keys(ARTIFACTS) as ArtifactId[]).map((id, i) => (
        <g key={id} transform={`translate(${240 + (i % 4) * 480} ${200 + Math.floor(i / 4) * 340}) scale(0.4)`}>
          <g ref={(el) => (refs.current[id] = el)}>{ARTIFACTS[id].el()}</g>
        </g>
      ))}
    </svg>
  );
};

const pages: React.ReactNode[] = [
  <Portrait who="hungVuong" name="Vua Hùng" role="Đứng đầu nhà nước Văn Lang" place="cung-dien" side="left" co="can" year="2879 TCN" yearSub="THEO TRUYỀN THUYẾT" faces={[{ at: 1.5, face: "Driven" }]} />,
  <Crowd people={["dongSonNam", "dongSonNu", "lacHau", "dongSonNam"]} place="cung-dien" leader={{ who: "hungVuong", name: "Vua Hùng" }} action="cui" actionAt={1} title="Triều đình Văn Lang" />,
  <Artifact object="trong-dong" title="Trống đồng Ngọc Lũ" sub="Văn hoá Đông Sơn · khoảng 2.500 năm trước" spin notes={[{ at: 1, text: "Mặt trời nhiều tia ở tâm" }, { at: 2, text: "Vòng chim Lạc bay quanh" }]} />,
  <Establishing place="nha-san" time="chieu" name="Làng Văn Lang" sub="Đồng bằng sông Hồng" walkers={[{ who: "dongSonNam" }, { who: "dongSonNu", from: "phai", at: 0.5 }]} particles="dust" />,
  <MapShot bbox={[[102.5, 17.5], [109, 23.2]]} title="15 bộ của Văn Lang" note="Vị trí phỏng đoán theo sử cũ" labels={[{ lonlat: [107.8, 19.2], text: "BIỂN ĐÔNG" }]}
    markers={[{ at: 0.3, lonlat: [105.85, 21.03], label: "Giao Chỉ" }, { at: 0.8, lonlat: [106.07, 21.18], label: "Vũ Ninh" }, { at: 1.3, lonlat: [105.77, 19.8], label: "Cửu Chân" }, { at: 1.8, lonlat: [105.68, 18.68], label: "Hoài Hoan" }]} focus={[105.8, 20.4]} />,
  <Cards people={[{ slot: 0, who: "lacHau", name: "Lạc hầu", role: "lo việc văn", appearAt: 0.6 }, { slot: 1, who: "hungVuong", name: "Vua Hùng", role: "đứng đầu", appearAt: 0 }, { slot: 2, who: "lacTuong", name: "Lạc tướng", role: "lo việc võ", appearAt: 1.2 }]} />,
  <Portrait who="boChinh" name="Bồ chính" role="Già làng cai quản làng, chạ" place="ruong-lua" side="right" co="trung" others={[{ who: "dongSonNam" }, { who: "dongSonNu" }]} move="lia-trai" />,
  <Measure />,
];
export const SHOTS_PAGES = pages.length * PAGE;

export const ShotsCatalog: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    {pages.map((p, i) => (
      <Sequence key={i} from={i * PAGE} durationInFrames={PAGE}>
        <ShotCtx.Provider value={{ dur: PAGE }}>{p}</ShotCtx.Provider>
      </Sequence>
    ))}
  </AbsoluteFill>
);
