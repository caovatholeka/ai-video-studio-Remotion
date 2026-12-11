// Cảnh chào mở đầu, cảnh bối cảnh (Dương Đình Nghệ – Kiều Công Tiễn – Ngô Quyền) và cảnh kết.
// Dựng từ cảnh dùng chung trong src/kit/scenes; mọi mốc hình ảnh lấy theo câu thuyết minh (cueAt).
import React from "react";
import { IntroChao } from "../../../kit/scenes/IntroChao";
import { LoiKet } from "../../../kit/scenes/LoiKet";
import { PortraitStage } from "../../../kit/scenes/PortraitStage";
import { COSTUMES, CostumeDef } from "../../../kit/characters/bust/costumes";
import { Karst } from "../../../kit/scenery/landscape";
import { cueAt, talkWindows } from "../timeline";

const DUONG_DINH_NGHE: CostumeDef = { ...(COSTUMES.vnTuong as CostumeDef), cape: "#2f4f3a", hair: "GrayBun", facialHair: "GrayFull", face: "Calm" };
const KIEU_CONG_TIEN: CostumeDef = {
  ...(COSTUMES.vnTuong as CostumeDef),
  torso: "#3b2f4a",
  cape: "#1d1a24",
  armor: { fill: "#2b2433", trim: "#8e7cc3" },
  pauldrons: { fill: "#5c4a6e", trim: "#8e7cc3" },
  emblems: [],
  headgear: "none",
  hair: "Short",
  facialHair: "MoustacheThin",
  face: "Suspicious",
};

export const IntroScene: React.FC = () => (
  <IntroChao
    host="vnThayDo"
    topic="Trận Bạch Đằng"
    sub="Năm 938 · Ngô Quyền đánh tan quân Nam Hán"
    topicAt={cueAt("intro", 1, -0.2)}
    talkWindows={talkWindows("intro")}
    bg="#efe2c4"
    backdrop={
      <g opacity={0.35}>
        <Karst base={1080} />
      </g>
    }
  />
);

export const BoiCanhScene: React.FC = () => {
  const c = (i: number, o = 0) => cueAt("boi-canh", i, o);
  return (
    <PortraitStage
      people={[
        { slot: 0, costume: DUONG_DINH_NGHE, name: "Dương Đình Nghệ", role: "Tiết độ sứ (931–937)", appearAt: c(0, -0.3), fallAt: c(1, 1.6) },
        { slot: 2, costume: KIEU_CONG_TIEN, name: "Kiều Công Tiễn", role: "gia tướng phản nghịch", appearAt: c(1, -0.2), faces: [{ at: c(3), face: "Fear" }], fallAt: c(4, 2.2) },
        { slot: 1, costume: "vnTuong", name: "Ngô Quyền", role: "con rể Dương Đình Nghệ", appearAt: c(2, -0.2), face: "Driven", raiseAt: c(4, 1.6) },
      ]}
      stamps={[
        { at: c(0, -0.5), text: "931", x: 70, y: 24 },
        { at: c(1, -0.4), text: "937", x: 520, y: 24 },
        { at: c(4, -0.4), text: "938", x: 980, y: 24 },
      ]}
      corner={{ text: "NAM HÁN", flagText: "漢", at: c(3, 0.3) }}
      throws={[{ from: 2, to: "corner", at: c(3, 1.0), dur: 36, icon: "fluent-emoji-flat:scroll" }]}
    />
  );
};

export const LoiKetScene: React.FC = () => <LoiKet host="vnThayDo" talkWindows={talkWindows("loi-ket")} line="Hẹn gặp lại!" buttonAt={cueAt("loi-ket", 0, 1.2)} />;
