// CHƯƠNG 7: TỔNG KẾT DI SẢN & HẸN TẬP SAU
// Cảnh 16: tong-ket-di-san (Đại sảnh bảo tàng: 4 tủ kính hiện vật tiêu biểu, 4 thế hệ tiền sử)
// Cảnh 17: hen-tap-sau (Chân núi Nghĩa Lĩnh hoàng hôn, bóng thủ lĩnh Hùng Vương, teaser Tập 2)
// Cảnh 18: loi-ket (Host Thầy Đồ, nút Đăng ký, chuông rung, câu hỏi tương tác)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { RiceField } from "../../../kit/scenery/prehistoric";
import { StoneTool, Pottery, BronzeDrum } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { Particles } from "../../../kit/effects/effects";
import { LoiKet } from "../../../kit/scenes/LoiKet";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const TongKetDiSanScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tong-ket-di-san");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 400, cy: 540 },
    { at: sec(c0.from + 5), zoom: 1.1, cx: 750, cy: 530 },
    { at: sec(c1.from), zoom: 1.16, cx: 1150, cy: 530 },
    { at: sec(c2.from), zoom: 1.22, cx: 960, cy: 490 },
    { at: 1260, zoom: 1.26, cx: 960, cy: 480 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0a09" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Nền đại sảnh bảo tàng khảo cổ học sang trọng, ánh đèn vàng ấm */}
          <rect x={0} y={0} width={1920} height={1080} fill="#1c1917" />
          <line x1={0} y1={860} x2={1920} y2={860} stroke="#44403c" strokeWidth={6} />
          <rect x={0} y={860} width={1920} height={220} fill="#0c0a09" />
          <Particles kind="dust" count={60} color="#fbbf24" />

          {/* Cue 0: Bốn bục kính trưng bày 4 cột mốc tiến hóa công cụ */}
          <g transform="translate(0 320)">
            {[
              {
                x: 320,
                name: "RÌU TAY AN KHÊ",
                age: "800.000 năm",
                color: "#dc2626",
                node: <StoneTool variant="ghe-deo" scale={0.55} />,
              },
              {
                x: 740,
                name: "RÌU MÀI BẮC SƠN",
                age: "10.000 năm",
                color: "#0284c7",
                node: <StoneTool variant="mai" scale={0.55} />,
              },
              {
                x: 1180,
                name: "GỐM PHÙNG NGUYÊN",
                age: "4.000 năm",
                color: "#d97706",
                node: <Pottery variant="co-hoa-van" scale={0.5} />,
              },
              {
                x: 1600,
                name: "TRỐNG ĐỒNG ĐÔNG SƠN",
                age: "2.800 năm",
                color: "#16a34a",
                node: <BronzeDrum view="mat" scale={0.45} />,
              },
            ].map((item, idx) => (
              <g key={idx} transform={`translate(${item.x} 0)`}>
                {/* Bục đá trưng bày */}
                <rect x={-150} y={160} width={300} height={380} rx={12} fill="#292524" stroke="#57534e" strokeWidth={4} />
                {/* Hộp kính chụp trong suốt */}
                <rect x={-140} y={-40} width={280} height={200} rx={8} fill="#ffffff" stroke="#94a3b8" strokeWidth={3} opacity={0.12} />
                {/* Đèn spotlight chiếu rọi từ trên */}
                <polygon points="0,-160 -120,-40 120,-40" fill="#fef08a" opacity={0.12} />
                {/* Hiện vật */}
                <g transform="translate(0 60)">{item.node}</g>
                {/* Thẻ tên hiện vật */}
                <rect x={-120} y={200} width={240} height={60} rx={8} fill="#1c1917" stroke={item.color} strokeWidth={3} />
                <text x={0} y={225} fontSize={15} fontFamily={font("title")} fontWeight={800} fill="#f8fafc" textAnchor="middle">
                  {item.name}
                </text>
                <text x={0} y={248} fontSize={13} fontFamily={font("body")} fontWeight={700} fill={item.color} textAnchor="middle">
                  {item.age}
                </text>
              </g>
            ))}
          </g>

          {/* Cue 1: Phục dựng 4 thế hệ người tiền sử bước ra tiếp nối */}
          {f >= sec(c1.from) && (
            <g transform="translate(0 30)">
              <Actor
                costume="tienSuNam"
                scale={0.34}
                ground={920}
                start={{ x: 380, pose: "dung" }}
                script={[
                  { at: 0, do: "pose", pose: "dung" },
                  { at: sec(c1.from + 2), do: "pose", pose: "chiTay" },
                ]}
              />
              <Actor
                costume="tienSuNu"
                scale={0.33}
                ground={920}
                start={{ x: 740, pose: "dung" }}
                script={[
                  { at: 0, do: "pose", pose: "dung" },
                  { at: sec(c1.from + 3), do: "pose", pose: "chaoTay" },
                ]}
              />
              <Actor
                costume="dongSonNam"
                scale={0.36}
                ground={920}
                start={{ x: 1160, pose: "dung" }}
                script={[
                  { at: 0, do: "pose", pose: "dung" },
                  { at: sec(c1.from + 4), do: "pose", pose: "khoanhTay" },
                ]}
              />
              <Actor
                costume="dongSonThuLinh"
                scale={0.38}
                ground={920}
                start={{ x: 1540, pose: "dung" }}
                script={[
                  { at: 0, do: "pose", pose: "dung" },
                  { at: sec(c1.from + 5), do: "pose", pose: "reoHo" },
                ]}
              />
            </g>
          )}

          {/* Cue 2: Ngọn lửa văn minh bản địa bừng sáng */}
          {f >= sec(c2.from) && (
            <g transform="translate(960 160)">
              <rect x={-360} y={-45} width={720} height={90} rx={16} fill="#0f172a" stroke="#f59e0b" strokeWidth={5} opacity={0.96} />
              <text x={0} y={-8} fontSize={22} fontFamily={font("title")} fontWeight={900} fill="#fef08a" textAnchor="middle" letterSpacing={2}>
                NGỌN LỬA VĂN MINH BẢN ĐỊA BẤT DIỆT
              </text>
              <text x={0} y={24} fontSize={15} fontFamily={font("body")} fontWeight={700} fill="#cbd5e1" textAnchor="middle">
                Nền móng vững bền mở ra 4.000 năm lịch sử dựng nước và giữ nước
              </text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const HenTapSauScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("hen-tap-sau");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 720, cy: 620 },
    { at: sec(c1.from), zoom: 1.15, cx: 1120, cy: 540 },
    { at: sec(c2.from), zoom: 1.22, cx: 850, cy: 480 },
    { at: 960, zoom: 1.26, cx: 800, cy: 470 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#2b1408" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Cánh đồng lúa nước chân núi Nghĩa Lĩnh trong ánh hoàng hôn rực rỡ */}
          <RiceField time="chieu" seed={99} farmers={false} />
          <Particles kind="dust" count={45} color="#ea580c" />

          {/* Dãy núi Nghĩa Lĩnh linh thiêng ở phía xa */}
          <g opacity={0.4}>
            <polygon points="1200,680 1450,420 1700,680" fill="#451a03" stroke={INK} strokeWidth={4} />
            <polygon points="1380,680 1580,360 1780,680" fill="#2e1002" stroke={INK} strokeWidth={4} />
          </g>

          {/* Vị thủ lĩnh Hùng Vương đứng trên mỏm đá giơ cao ngọn giáo */}
          <g transform="translate(1380 720)">
            <ellipse cx={0} cy={160} rx={160} ry={50} fill="#44403c" stroke={INK} strokeWidth={5} />
            <Actor
              costume="dongSonThuLinh"
              scale={0.52}
              ground={160}
              start={{ x: 0, pose: "dung" }}
              script={[
                { at: 0, do: "pose", pose: "dung" },
                { at: sec(c0.from + 3), do: "pose", pose: "chiTay" },
                { at: sec(c1.from), do: "hold", item: "bambooSpear" },
                { at: sec(c1.from + 2), do: "pose", pose: "reoHo" },
                { at: sec(c2.from), do: "pose", pose: "dung" },
              ]}
            />
          </g>

          {/* Cue 1: Dấu hỏi lớn lóe sáng trên đỉnh núi */}
          {f >= sec(c1.from) && f < sec(c2.from) && (
            <g transform="translate(960 380)">
              <circle cx={0} cy={0} r={90} fill="#b91c1c" stroke="#fef08a" strokeWidth={6} filter="drop-shadow(0 10px 25px rgba(0,0,0,0.5))" />
              <text x={0} y={35} fontSize={90} fontFamily={font("title")} fontWeight={900} fill="#ffffff" textAnchor="middle">
                ?
              </text>
            </g>
          )}

          {/* Cue 2: Poster hé lộ Tập 2 */}
          {f >= sec(c2.from) && (
            <g transform="translate(680 480)">
              <rect x={-340} y={-220} width={680} height={440} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.97} />
              <rect x={-330} y={-210} width={660} height={50} rx={10} fill="#b91c1c" />
              <text x={0} y={-176} fontSize={22} fontFamily={font("title")} fontWeight={900} fill="#fef3c7" textAnchor="middle" letterSpacing={2}>
                ĐÓN XEM TẬP TIẾP THEO
              </text>
              <text x={0} y={-100} fontSize={30} fontFamily={font("title")} fontWeight={900} fill="#1c1917" textAnchor="middle">
                TẬP 2: THỜI ĐẠI HÙNG VƯƠNG
              </text>
              <text x={0} y={-55} fontSize={24} fontFamily={font("title")} fontWeight={800} fill="#b45309" textAnchor="middle">
                HUYỀN THOẠI & SỰ THẬT LỊCH SỬ
              </text>
              <line x1={-260} y1={-25} x2={260} y2={-25} stroke="#cbd5e1" strokeWidth={2} />
              <text x={0} y={15} fontSize={16} fontFamily={font("body")} fontWeight={600} fill="#475569" textAnchor="middle">
                Nhà nước Văn Lang · Mười lăm bộ lạc · Nỏ thần Cổ Loa
              </text>
              <rect x={-180} y={50} width={360} height={60} rx={14} fill="#0f172a" stroke="#f59e0b" strokeWidth={3} />
              <text x={0} y={88} fontSize={18} fontFamily={font("title")} fontWeight={800} fill="#fbbf24" textAnchor="middle">
                PHÁT SÓNG THỨ BẢY TUẦN TỚI
              </text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const LoiKetScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("loi-ket");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  const talkWindows: [number, number][] = [
    [sec(c0.from), sec(c0.from + (c0.voice?.duration ?? 8.0))],
    [sec(c1.from), sec(c1.from + (c1.voice?.duration ?? 8.0))],
    [sec(c2.from), sec(c2.from + (c2.voice?.duration ?? 8.0))],
  ];

  return (
    <AbsoluteFill>
      <LoiKet
        host="vnThayDo"
        line="Hẹn gặp lại!"
        buttonAt={sec(c1.from)}
        talkWindows={talkWindows}
        bg="#efe2c4"
        accent="#b91c1c"
      />
      <svg width={1920} height={1080} style={{ position: "absolute", pointerEvents: "none" }}>
        <Particles kind="sparkle" count={45} color="#b91c1c" />
      </svg>
      {/* Khung câu hỏi thảo luận hiện lên ở câu 2 */}
      {f >= sec(c2.from) && (
        <div
          style={{
            position: "absolute",
            left: 980,
            top: 140,
            width: 820,
            padding: "24px 36px",
            background: "#ffffff",
            border: `5px solid ${INK}`,
            borderRadius: 18,
            boxShadow: `10px 10px 0 ${INK}`,
          }}
        >
          <div style={{ fontFamily: font("title"), fontWeight: 800, fontSize: 26, color: "#b91c1c" }}>
            CÂU HỎI THẢO LUẬN:
          </div>
          <div style={{ fontFamily: font("body"), fontWeight: 700, fontSize: 22, color: "#1c1917", marginTop: 8 }}>
            Bạn ấn tượng nhất với nền văn hóa khảo cổ nào? Hãy chia sẻ suy nghĩ bên dưới nhé!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

