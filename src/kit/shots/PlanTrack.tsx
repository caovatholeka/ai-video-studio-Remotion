// DỰNG CẢNH TỪ phan-canh.json (skill doi-ngu, B-019/B-020): mỗi khung = một mẫu khung + props JSON. Thợ dựng chủ yếu ĐIỀN DỮ LIỆU.
//   import plan from "../phan-canh.json";
//   export const BoMay: React.FC = () => <PlanTrack plan={plan} canh="bo-may-nha-nuoc" custom={{ k005: KhungTuDung }} />;
// Khung "mau": "tu-dung" lấy component trong `custom` theo id (dựng tay, dùng useShot() để biết thời gian trong khung).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../audio/sfx";
import type { CostumeId } from "../characters/bust/costumes";
import { ip } from "../core/anim";
import { BubbleVariant, SpeechBubble } from "../dialogue/dialogue";
import { Artifact } from "./Artifact";
import { Cards } from "./Cards";
import { CamMove, PlaceId, PlaceTime, ShotCtx } from "./common";
import { Crowd } from "./Crowd";
import { Establishing } from "./Establishing";
import { MapShot } from "./MapShot";
import { Portrait } from "./Portrait";
import { TranDanh } from "./TranDanh";

export const SHOTS: Record<string, React.FC<any>> = { Portrait, Crowd, Artifact, Establishing, MapShot, Cards, TranDanh };

export type Khung = {
  id: string;
  canh: string;
  cue?: number;
  tu: number; // giây từ đầu cảnh
  den: number;
  mau: string; // tên trong SHOTS hoặc "tu-dung"
  co?: "toan" | "trung" | "can" | "dacTa";
  diaDiem?: string;
  bienThe?: PlaceTime;
  nhanVat?: Array<{ id: string; viec?: string }>;
  may?: CamMove;
  chuyen?: "cat" | "mo"; // vào khung bằng cắt (mặc định) hoặc mờ chồng
  props?: Record<string, any>;
  sfx?: string[]; // "id@giây" hoặc "id@giây:âmLượng", giây tính từ đầu khung
  // bong bóng thoại trên mọi mẫu (truyện có lời nhân vật): giây từ đầu khung; text phải chép đúng một câu trong "bubbles" của cảnh (kichban.json)
  thoai?: Array<{ tu: number; den: number; text: string; ai?: string; kieu?: BubbleVariant; ben?: "trai" | "giua" | "phai" }>;
  lyDo?: string;
};
export type PhanCanh = {
  nhanVat: Record<string, { costume: CostumeId; ten?: string; vai?: string; dauHieu?: string[] }>;
  diaDiem: Record<string, { place: PlaceId; time?: PlaceTime; bienThe?: string[] }>;
  khung: Khung[];
  kitThieu?: unknown[]; // chuỗi, hoặc { id, loai, moTa, vd? } ở dây chuyền tự động (skill day-chuyen)
};

const FADE = 8;

// đổi id nhân vật trong plan → trang phục; điền sẵn tên/vai cho Portrait
const resolveProps = (plan: PhanCanh, k: Khung) => {
  const who = (v: any) => (typeof v === "string" && plan.nhanVat[v] ? plan.nhanVat[v].costume : v);
  const p: Record<string, any> = {};
  if (k.diaDiem && plan.diaDiem[k.diaDiem]) {
    p.place = plan.diaDiem[k.diaDiem].place;
    p.time = plan.diaDiem[k.diaDiem].time;
  }
  if (k.bienThe) p.time = k.bienThe;
  if (k.may) p.move = k.may;
  if (k.mau === "Portrait" && k.co && k.co !== "toan") p.co = k.co;
  Object.assign(p, structuredClone(k.props ?? {}));
  if (k.mau === "Portrait" && typeof p.who === "string" && plan.nhanVat[p.who]) {
    p.name ??= plan.nhanVat[p.who].ten;
    p.role ??= plan.nhanVat[p.who].vai;
  }
  if (k.mau === "Crowd" && p.leader && typeof p.leader.who === "string" && plan.nhanVat[p.leader.who]) p.leader.name ??= plan.nhanVat[p.leader.who].ten;
  if (p.who) p.who = who(p.who);
  if (Array.isArray(p.people)) p.people = p.people.map((x: any) => (typeof x === "string" ? who(x) : { ...x, who: who(x.who) }));
  for (const key of ["others", "walkers"]) if (Array.isArray(p[key])) p[key] = p[key].map((x: any) => ({ ...x, who: who(x.who) }));
  if (p.leader) p.leader = typeof p.leader === "string" ? { who: who(p.leader) } : { ...p.leader, who: who(p.leader.who) };
  return p;
};

const ShotBox: React.FC<{ dur: number; fadeIn: boolean; children: React.ReactNode }> = ({ dur, fadeIn, children }) => {
  const f = useCurrentFrame();
  return (
    <ShotCtx.Provider value={{ dur }}>
      <AbsoluteFill style={{ opacity: fadeIn ? ip(f, [0, FADE], [0, 1]) : 1 }}>{children}</AbsoluteFill>
    </ShotCtx.Provider>
  );
};

// Mọi cảnh của video dựng từ phan-canh.json, khỏi viết component từng cảnh:
//   <VideoShell kichban={kichban} scenes={planScenes(plan, kichban, { k031: KhungTuDung })} />
// Cảnh nào cần dựng tay hoàn toàn thì ghi đè: { ...planScenes(plan, kichban), "mo-dau": MoDau }.
export const planScenes = (plan: PhanCanh, kichban: { scenes: Array<{ id: string }> }, custom: Record<string, React.FC> = {}) =>
  Object.fromEntries(
    kichban.scenes.map((s) => {
      const Scene: React.FC = () => <PlanTrack plan={plan} canh={s.id} custom={custom} />;
      Scene.displayName = `Canh_${s.id}`;
      return [s.id, Scene];
    }),
  ) as Record<string, React.FC>;

export const PlanTrack: React.FC<{ plan: PhanCanh; canh: string; custom?: Record<string, React.FC> }> = ({ plan, canh, custom = {} }) => {
  const { fps } = useVideoConfig();
  const list = plan.khung.filter((k) => k.canh === canh).sort((a, b) => a.tu - b.tu);
  if (!list.length) throw new Error(`phan-canh.json chưa có khung nào cho cảnh "${canh}"`);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {list.map((k, i) => {
        const from = Math.round(k.tu * fps);
        const to = Math.round(k.den * fps);
        const next = list[i + 1];
        const tail = next?.chuyen === "mo" ? FADE : 0; // khung sau mờ chồng lên → khung này kéo dài thêm
        const C = k.mau === "tu-dung" ? custom[k.id] : SHOTS[k.mau];
        if (!C) throw new Error(`Khung ${k.id}: chưa có mẫu "${k.mau}"${k.mau === "tu-dung" ? " (thêm vào custom)" : ""}`);
        return (
          <Sequence key={k.id} from={from} durationInFrames={Math.max(1, to - from + tail)} name={`${k.id} · ${k.mau}`}>
            <ShotBox dur={to - from} fadeIn={k.chuyen === "mo"}>
              <C {...resolveProps(plan, k)} />
              {(k.thoai ?? []).map((b, j) => {
                // bong bóng ở nửa trên, đuôi chỉ xuống phía người nói (mẫu khung đặt người chính ở trái/phải/giữa)
                const x = b.ben === "phai" ? 1380 : b.ben === "giua" ? 960 : 540;
                return <SpeechBubble key={"t" + j} from={Math.round(b.tu * fps)} to={Math.round(b.den * fps)} text={b.text} speaker={b.ai} variant={b.kieu} x={x} y={330} tailX={x + (b.ben === "phai" ? 70 : -70)} tailY={460} />;
              })}
              {(k.sfx ?? []).map((x, j) => {
                const [id, rest = "0"] = x.split("@");
                const [at, vol] = rest.split(":").map(Number);
                return <Sfx key={j} id={id} at={Math.round(at * fps)} volume={vol || 0.6} />;
              })}
            </ShotBox>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
