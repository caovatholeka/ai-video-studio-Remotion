// MẪU KHUNG: THẺ CHÂN DUNG (1–3 ô) — quan hệ, thứ bậc, ai kế ai, ai bị diệt. Bọc PortraitStage của kit, đổi mốc sang GIÂY.
//   <Cards people={[{ slot: 0, who: "lacHau", name: "Lạc hầu", role: "việc văn", appearAt: 0.5 },
//                   { slot: 1, who: "hungVuong", name: "Vua Hùng", role: "đứng đầu", appearAt: 0 }]} />
import React from "react";
import type { FaceType } from "react-peeps";
import type { HoldItem } from "../characters/bust/Bust";
import { PortraitStage } from "../scenes/PortraitStage";
import { useShot } from "./common";
import type { Who } from "./Portrait";

export type CardsProps = {
  people: Array<{ slot: 0 | 1 | 2; who: Who; name: string; role?: string; appearAt?: number; face?: FaceType; faces?: Array<{ at: number; face: FaceType }>; fallAt?: number; raiseAt?: number; hold?: HoldItem }>;
  stamps?: Array<{ at: number; text: string; sub?: string; x: number; y: number }>;
  throws?: Array<{ from: 0 | 1 | 2; to: 0 | 1 | 2 | "corner"; at: number; icon: string }>;
  corner?: { text: string; at: number; color?: string };
  bg?: string;
};

export const Cards: React.FC<CardsProps> = ({ people, stamps = [], throws = [], corner, bg }) => {
  const { s } = useShot();
  const opt = (v?: number) => (v === undefined ? undefined : s(v));
  return (
    <PortraitStage
      bg={bg}
      people={people.map((p) => ({
        slot: p.slot, costume: p.who, name: p.name, role: p.role, appearAt: s(p.appearAt ?? 0), face: p.face,
        faces: p.faces?.map((q) => ({ at: s(q.at), face: q.face })), fallAt: opt(p.fallAt), raiseAt: opt(p.raiseAt), hold: p.hold ?? "none",
      }))}
      stamps={stamps.map((x) => ({ ...x, at: s(x.at) }))}
      throws={throws.map((x) => ({ ...x, at: s(x.at) }))}
      corner={corner ? { ...corner, at: s(corner.at) } : undefined}
    />
  );
};
