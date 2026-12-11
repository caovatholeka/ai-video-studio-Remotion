// CHƯƠNG 1: HUYỀN THOẠI KHỞI NGUYÊN — CỘI NGUỒN CON RỒNG CHÁU TIÊN
// Cảnh 3: lac-long-quan-au-co (Tranh cuộn giấy cổ: Thần Rồng Lạc Long Quân gặp Tiên nữ Âu Cơ)
// Cảnh 4: boc-tram-trung (Động tiên Long Trang: Quả bọc ngọc nứt bung nở ra trăm người con trai)
// Cảnh 5: chia-tay-len-rung-xuong-bien (Ngã ba sông núi: 50 con lên núi, 50 con xuống biển, cội nguồn Đồng bào)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Dragon } from "../../../kit/characters/animals/Dragon";
import { EggSac } from "../../../kit/props/van-lang";
import { PaperScrollBg } from "../../../kit/scenery/van-lang";
import { Cave } from "../../../kit/scenery/prehistoric";
import { Riverbank } from "../../../kit/scenery/prehistoric";
import { Transform, ImpactFlash } from "../../../kit/effects/transform";
import { Particles } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const LacLongQuanAuCoScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("lac-long-quan-au-co");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay đẩy nhẹ lia ngang từ biển qua núi
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 800, cy: 540 },
    { at: 400, zoom: 1.08, cx: 960, cy: 520 },
    { at: 800, zoom: 1.15, cx: 1080, cy: 510 },
  ]);

  const talkL = [[sec(c1.from), sec(c1.to)]] as [number, number][];
  const talkA = [[sec(c2.from), sec(c2.to)]] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Nền phong cách tranh cuộn giấy cổ */}
          <PaperScrollBg tint="warm" clouds />

          {/* Một bên sóng biển xanh biếc, một bên non cao mây ngàn */}
          <g opacity={0.65}>
            <Riverbank time="ngay" scale={1} y={200} />
          </g>

          {/* Bóng Rồng Thần lượn lờ dưới làn sóng nước */}
          <g transform="translate(420 820)" opacity={0.75}>
            <Dragon x={0} y={0} scale={0.75} variant="azure" swim fire={0} />
          </g>

          {/* Lạc Long Quân: thần Rồng vạm vỡ, áo khố vảy rồng */}
          <Actor
            costume="lacLongQuan"
            scale={0.46}
            ground={860}
            start={{ x: 580, pose: "dung" }}
            talk={talkL}
            script={[
              { at: 0, do: "walk", to: 720 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "dung" },
              { at: sec(c1.from), do: "pose", pose: "chiTay" },
              { at: sec(c1.from + 3.5), do: "pose", pose: "giuongKiem" },
              { at: sec(c2.from), do: "pose", pose: "khoanhTay" },
              { at: sec(c2.from + 3.0), do: "pose", pose: "chaoTay" },
            ]}
          />

          {/* Âu Cơ: tiên nữ chốn non cao xiêm y hồng mềm mại */}
          <Actor
            costume="auCo"
            scale={0.44}
            ground={860}
            start={{ x: 1350, pose: "dung" }}
            talk={talkA}
            script={[
              { at: 0, do: "walk", to: 1180 },
              { at: sec(c0.from + 2.5), do: "pose", pose: "chaoTay" },
              { at: sec(c1.from + 1.0), do: "pose", pose: "suyNghi" },
              { at: sec(c2.from), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from + 2.5), do: "face", face: "Smile" },
            ]}
          />

          {/* Dải hoa tiên và hào quang lấp lánh giữa hai người */}
          <Particles kind="dust" count={50} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const BocTramTrungScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("boc-tram-trung");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Khoảnh khắc quả bọc nứt nở hoa: gắn theo cue 1
  const hatchFrame = sec(c1.from + 3.5);
  const isHatched = f >= hatchFrame;

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: hatchFrame - 15, zoom: 1.12, cx: 960, cy: 510 },
    { at: hatchFrame, zoom: 1.25, cx: 960, cy: 490 },
    { at: 700, zoom: 1.08, cx: 960, cy: 530 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b4b" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Động tiên Long Trang huyền ảo */}
          <Cave view="trong" time="chieu" hasFire={false} />

          {/* Lạc Long Quân đứng che chở bên trái */}
          <Actor
            costume="lacLongQuan"
            scale={0.45}
            ground={860}
            start={{ x: 420, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "pose", pose: "suyNghi" },
              { at: hatchFrame, do: "pose", pose: "reoHo" },
              { at: hatchFrame + 25, do: "pose", pose: "khoanhTay" },
            ]}
          />

          {/* Âu Cơ đứng bên nôi hoa bên phải */}
          <Actor
            costume="auCo"
            scale={0.43}
            ground={860}
            start={{ x: 1480, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "suyNghi" },
              { at: hatchFrame, do: "pose", pose: "chaoTay" },
              { at: hatchFrame + 20, do: "face", face: "Smile" },
            ]}
          />

          {/* ── BỌC TRĂM TRỨNG PHÁT SÁNG Ở TÂM KHUNG HÌNH ── */}
          <Transform
            f={f}
            at={hatchFrame}
            x={960}
            y={720}
            h={220}
            style="flash"
            from={<EggSac scale={1.15} glow={0.6} hatched={false} />}
            to={<EggSac scale={1.15} glow={1.0} hatched={true} />}
          />

          {/* Hiệu ứng chớp sáng khi quả bọc nứt nở */}
          <ImpactFlash f={f} at={hatchFrame} x={960} y={620} size={180} color="#fef08a" />

          {/* Khi đã nở: hàng trăm chàng trai xuất hiện vươn vai reo hò */}
          {isHatched && (
            <g transform="translate(960 760)" opacity={Math.min(1, (f - hatchFrame) / 18)}>
              {[-360, -260, -160, -60, 60, 160, 260, 360].map((cx, i) => (
                <g key={i} transform={`translate(${cx} 0)`}>
                  <Actor
                    costume="dongSonNam"
                    scale={0.34}
                    ground={90}
                    start={{ x: 0, pose: "dung" }}
                    script={[
                      { at: hatchFrame, do: "pose", pose: "reoHo" },
                      { at: hatchFrame + 15, do: "face", face: "Smile" },
                    ]}
                  />
                </g>
              ))}
            </g>
          )}

          <Particles kind="sparkle" count={45} color="#fde047" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const ChiaTayLenRungXuongBienScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("chia-tay-len-rung-xuong-bien");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 400, zoom: 1.1, cx: 960, cy: 520 },
    { at: 800, zoom: 1.05, cx: 960, cy: 530 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          <PaperScrollBg tint="gold" clouds />

          {/* Dải núi cao bên phải, bờ biển bên trái */}
          <g transform="translate(1420 540)">
            <polygon points="-250,300 0,-150 250,300" fill="#78350f" opacity={0.65} stroke={INK} strokeWidth={6} />
          </g>
          <g transform="translate(450 780)">
            <ellipse cx={0} cy={0} rx={420} ry={70} fill="#38bdf8" opacity={0.5} stroke={INK} strokeWidth={5} />
          </g>

          {/* Lạc Long Quân dẫn 50 con xuống biển */}
          <Actor
            costume="lacLongQuan"
            scale={0.44}
            ground={860}
            start={{ x: 860, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "turn", flip: true },
              { at: sec(c1.from), do: "walk", to: 420 },
              { at: sec(c1.to), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from), do: "turn", flip: false },
            ]}
          />
          {/* Đoàn con theo cha xuống biển */}
          {[-80, -160, -240].map((ox, i) => (
            <g key={i} transform={`translate(${ox} 0)`}>
              <Actor
                costume="dongSonNam"
                scale={0.34}
                ground={860}
                start={{ x: 860 + ox, pose: "dung" }}
                script={[
                  { at: sec(c1.from + 0.3 * i), do: "walk", to: 380 + ox },
                  { at: sec(c2.from), do: "pose", pose: "chaoTay" },
                ]}
              />
            </g>
          ))}

          {/* Âu Cơ dẫn 50 con lên núi */}
          <Actor
            costume="auCo"
            scale={0.42}
            ground={860}
            start={{ x: 1060, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "turn", flip: false },
              { at: sec(c1.from), do: "walk", to: 1520 },
              { at: sec(c1.to), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from), do: "turn", flip: true },
            ]}
          />
          {/* Đoàn con theo mẹ lên núi */}
          {[80, 160, 240].map((ox, i) => (
            <g key={i} transform={`translate(${ox} 0)`}>
              <Actor
                costume="dongSonNam"
                scale={0.34}
                ground={860}
                start={{ x: 1060 + ox, pose: "dung" }}
                script={[
                  { at: sec(c1.from + 0.3 * i), do: "walk", to: 1560 + ox },
                  { at: sec(c2.from), do: "pose", pose: "chaoTay" },
                ]}
              />
            </g>
          ))}

          {/* Dải sáng vàng thiêng liêng kết nối hai phương trời */}
          <path
            d="M 420 780 Q 960 480 1520 760"
            fill="none"
            stroke="#fbbf24"
            strokeWidth={10}
            strokeDasharray="16 12"
            opacity={0.8}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
