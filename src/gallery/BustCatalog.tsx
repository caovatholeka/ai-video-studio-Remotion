// Catalog tủ đồ nhân vật bán thân. Mỗi frame = 1 trang (16 nhân vật).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BustSvg } from "../kit/characters/bust/Bust";
import { COSTUMES, COSTUME_IDS, CostumeDef } from "../kit/characters/bust/costumes";
import { font } from "../kit/core/fonts";

export const BUST_PER_PAGE = 16;
export const BUST_PAGES = Math.ceil(COSTUME_IDS.length / BUST_PER_PAGE);

export const BustCatalog: React.FC = () => {
  const page = useCurrentFrame() % BUST_PAGES;
  const ids = COSTUME_IDS.slice(page * BUST_PER_PAGE, (page + 1) * BUST_PER_PAGE);
  return (
    <AbsoluteFill style={{ backgroundColor: "#efe6d2", flexDirection: "row", flexWrap: "wrap", padding: "20px 10px", alignContent: "flex-start" }}>
      {ids.map((id) => {
        const c = COSTUMES[id] as CostumeDef;
        return (
          <div key={id} style={{ width: 237, height: 520, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", overflow: "hidden" }}>
            <BustSvg costume={id} width={200} />
            <div style={{ fontFamily: font("body"), fontWeight: 800, fontSize: 21, marginTop: 4 }}>{c.label}</div>
            <div style={{ fontFamily: "monospace", fontSize: 15, color: "#555" }}>{id}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
