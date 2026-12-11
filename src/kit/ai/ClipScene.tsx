// CẢNH KỂ CHUYỆN = CHUỖI CLIP VIDEO AI (dây chuyền video-ai): các clip của cảnh phát nối nhau dưới một đoạn thuyết minh liền mạch.
// Lời dài hơn tổng clip → mọi clip chạy chậm đều (tối đa còn 0,75 lần), vẫn thiếu thì dừng hình ở khung cuối clip cuối.
// Lời ngắn hơn → clip cuối bị cắt ở hết cảnh.
import React from "react";
import { AbsoluteFill, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DUCK, duckGain, stemOn, useDuckIntervals } from "../audio/sfx";

export type ClipAi = { src: string; giay: number; amLuongGoc?: number };

const Mot: React.FC<{ c: ClipAi; rate: number; n: number; giuCuoi: boolean; amLuong: number; batDau: number; doDaiAm: number }> = ({ c, rate, n, giuCuoi, amLuong, batDau, doDaiAm }) => {
  const f = useCurrentFrame(); // frame trong clip này
  const { fps } = useVideoConfig();
  const duck = useDuckIntervals();
  const dongBang = giuCuoi && f >= n - 1;
  const batTieng = amLuong > 0 && doDaiAm > 0 && !dongBang && stemOn("bed");
  const fadeFrames = Math.max(1, Math.min(Math.round(fps * 0.08), Math.floor(doDaiAm / 2)));
  const volume = (frame: number) => amLuong * Math.max(0, Math.min(1, frame / fadeFrames, (doDaiAm - 1 - frame) / fadeFrames)) * duckGain(duck, batDau + frame, DUCK.loop);
  const v = <OffthreadVideo src={staticFile(c.src)} playbackRate={rate} volume={batTieng ? volume : 0} muted={!batTieng} style={{ width: "100%", height: "100%", objectFit: "cover" }} />;
  return <AbsoluteFill>{dongBang ? <Freeze frame={n - 1}>{v}</Freeze> : v}</AbsoluteFill>;
};

// clips = chuỗi clip của cảnh kể; src + clipGiay = kiểu cũ một clip (video dựng trước 13/11 vẫn chạy)
export const ClipScene: React.FC<{ clips?: ClipAi[]; src?: string; clipGiay?: number; sceneFrames: number; amLuong?: number }> = ({ clips: ds, src, clipGiay = 10, sceneFrames, amLuong = 0 }) => {
  const clips = ds?.length ? ds : [{ src: src!, giay: clipGiay }];
  const { fps } = useVideoConfig();
  const lens = clips.map((c) => Math.max(1, Math.floor(c.giay * fps) - 2));
  const tong = lens.reduce((a, b) => a + b, 0);
  const rate = Math.min(1, Math.max(0.75, tong / Math.max(1, sceneFrames)));
  const play = lens.map((l) => Math.floor(l / rate)); // số frame cảnh mỗi clip chiếm
  const starts = play.map((_, i) => play.slice(0, i).reduce((a, b) => a + b, 0));
  const last = clips.length - 1;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {clips.map((c, i) => (
        // clip cuối không giới hạn độ dài: hết clip mà lời chưa xong thì dừng ở khung cuối
        <Sequence key={i} from={starts[i]} durationInFrames={i === last ? undefined : play[i]} layout="none">
          <Mot c={c} rate={rate} n={play[i]} giuCuoi={i === last} amLuong={c.amLuongGoc ?? amLuong} batDau={starts[i]} doDaiAm={Math.min(play[i], sceneFrames - starts[i])} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
