// CHƯƠNG 8: DI SẢN NGÀN NĂM & HẸN TẬP 3
// Cảnh 17: di-san-gio-to-hung-vuong (Khu di tích Đền Hùng, Di sản UNESCO & Ngày Giỗ Tổ mùng 10 tháng 3)
// Cảnh 18: hen-tap-sau-va-loi-ket (Thư phòng ấm áp: Host Thầy Đồ, Sa bàn thành Cổ Loa hé mở Tập 3, Chào kết)
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Room, Table, Bookshelf, Lamp } from "../../../kit/scenery/interior";
import { NghiaLinhMountain } from "../../../kit/scenery/van-lang";
import { Particles, Smoke } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const DiSanGioToHungVuongScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("di-san-gio-to-hung-vuong");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay từ chân núi bay lướt lên Đền Thượng uy nghiêm
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 560 },
    { at: 420, zoom: 1.12, cx: 960, cy: 510 },
    { at: 850, zoom: 1.05, cx: 960, cy: 530 },
  ]);

  // Huy hiệu UNESCO bừng sáng ở câu 2
  const unescoSpring = spring({ frame: f - sec(c1.from + 1.0), fps, config: { damping: 13 } });

  // Bảng câu ca dao hiện ra ở câu 3
  const caDaoSpring = spring({ frame: f - sec(c2.from + 1.0), fps, config: { damping: 13 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#2d1f14" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Núi Nghĩa Lĩnh rợp bóng cây cổ thụ với Đền Thượng và cờ hội */}
          <NghiaLinhMountain hasTemple smoke />

          {/* Tia nắng trời rực rỡ */}
          <g opacity={0.35}>
            <polygon points="960,0 750,1080 1170,1080" fill="#fef08a" />
            <polygon points="960,0 420,1080 640,1080" fill="#fef08a" />
            <polygon points="960,0 1280,1080 1500,1080" fill="#fef08a" />
          </g>

          {/* Khói trầm hương ngút ngàn từ lư hương Đền Hùng */}
          <Smoke x={960} y={480} size={45} intensity={0.8} color="#fef3c7" seed={1} />
          <Smoke x={880} y={500} size={40} intensity={0.7} color="#fef3c7" seed={2} />
          <Smoke x={1040} y={500} size={40} intensity={0.7} color="#fef3c7" seed={3} />

          {/* Dòng người trẩy hội Đền Hùng mùng 10 tháng 3 */}
          <Actor
            costume="dongSonNam"
            scale={0.38}
            ground={850}
            start={{ x: 420, pose: "dung" }}
            script={[
              { at: 0, do: "walk", to: 540 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "cuiChao" },
              { at: sec(c2.from), do: "pose", pose: "reoHo" },
            ]}
          />
          <Actor
            costume="myNuong"
            scale={0.38}
            ground={850}
            start={{ x: 1450, pose: "dung" }}
            script={[
              { at: 0, do: "walk", to: 1350 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from), do: "pose", pose: "chaoTay" },
            ]}
          />

          {/* Bảng vinh danh UNESCO năm 2012 */}
          {unescoSpring > 0.01 && (
            <g
              transform={`translate(960 ${240 + (1 - unescoSpring) * 60}) scale(${unescoSpring})`}
              opacity={unescoSpring}
            >
              <rect
                x={-380}
                y={-70}
                width={760}
                height={140}
                rx={18}
                fill="#fffdf5"
                stroke="#d97706"
                strokeWidth={4}
                filter="drop-shadow(0 15px 30px rgba(0,0,0,0.5))"
              />
              <text
                x={0}
                y={-28}
                fontSize={21}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#991b1b"
                textAnchor="middle"
              >
                DI SẢN VĂN HÓA PHI VẬT THỂ ĐẠI DIỆN CỦA NHÂN LOẠI
              </text>
              <line x1={-300} y1={-12} x2={300} y2={-12} stroke="#d97706" strokeWidth={2} />
              <text
                x={0}
                y={20}
                fontSize={18}
                fontFamily={font("body")}
                fontWeight={700}
                fill="#92400e"
                textAnchor="middle"
              >
                TÍN NGƯỠNG THỜ CÚNG HÙNG VƯƠNG TẠI PHÚ THỌ (UNESCO 2012)
              </text>
              <text
                x={0}
                y={46}
                fontSize={14}
                fontStyle="italic"
                fontFamily={font("body")}
                fill="#b45309"
                textAnchor="middle"
              >
                Biểu tượng tinh thần đại đoàn kết và cội nguồn giống nòi
              </text>
            </g>
          )}

          {/* Bảng câu ca dao mùng 10 tháng 3 ở câu 3 */}
          {caDaoSpring > 0.01 && (
            <g
              transform={`translate(960 ${780 + (1 - caDaoSpring) * 60}) scale(${caDaoSpring})`}
              opacity={caDaoSpring}
            >
              <rect
                x={-340}
                y={-50}
                width={680}
                height={100}
                rx={14}
                fill="#7f1d1d"
                stroke="#fbbf24"
                strokeWidth={3}
                filter="drop-shadow(0 12px 25px rgba(0,0,0,0.4))"
              />
              <text
                x={0}
                y={-14}
                fontSize={22}
                fontStyle="italic"
                fontFamily={font("title")}
                fontWeight={800}
                fill="#fef08a"
                textAnchor="middle"
              >
                "Dù ai đi ngược về xuôi
              </text>
              <text
                x={0}
                y={24}
                fontSize={22}
                fontStyle="italic"
                fontFamily={font("title")}
                fontWeight={800}
                fill="#fef08a"
                textAnchor="middle"
              >
                Nhớ ngày Giỗ Tổ mồng mười tháng ba"
              </text>
            </g>
          )}

          <Particles kind="dust" count={50} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const HenTapSauVaLoiKetScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("hen-tap-sau-va-loi-ket");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay đẩy nhẹ vào Thầy Đồ dẫn chuyện
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 880, cy: 540 },
    { at: 400, zoom: 1.1, cx: 960, cy: 520 },
    { at: 800, zoom: 1.15, cx: 1000, cy: 510 },
  ]);

  // Nút Subscribe & Chuông thông báo nảy lên ở câu 3
  const subSpring = spring({ frame: f - sec(c2.from + 2.0), fps, config: { damping: 11, mass: 0.7 } });

  // Sa bàn thành ốc Cổ Loa hé mở ở câu 2
  const coLoaSpring = spring({ frame: f - sec(c1.from + 1.0), fps, config: { damping: 13 } });

  const talkHost = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
    [sec(c2.from), sec(c2.to)],
  ] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#2b1810" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Thư phòng sử học cổ ấm áp */}
          <Room style="ancient" floorY={780} />
          <Bookshelf x={240} y={480} />
          <Table x={1280} y={780} />
          <Lamp kind="oil" on x={1180} y={690} />

          {/* Sa bàn hé lộ Thành ốc Cổ Loa & Nỏ liên châu ở câu 2 */}
          {coLoaSpring > 0.01 && (
            <g
              transform={`translate(1420 ${340 + (1 - coLoaSpring) * 60}) scale(${coLoaSpring})`}
              opacity={coLoaSpring}
            >
              <rect
                x={-240}
                y={-120}
                width={480}
                height={240}
                rx={16}
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth={3}
                filter="drop-shadow(0 15px 30px rgba(0,0,0,0.5))"
              />
              <text
                x={0}
                y={-75}
                fontSize={20}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#38bdf8"
                textAnchor="middle"
              >
                HÉ MỞ TẬP 3: AN DƯƠNG VƯƠNG
              </text>
              <line x1={-180} y1={-60} x2={180} y2={-60} stroke="#38bdf8" strokeWidth={1.5} />
              {/* Vòng thành ốc Cổ Loa xoáy tròn */}
              <circle cx={0} cy={15} r={55} fill="none" stroke="#94a3b8" strokeWidth={4} strokeDasharray="8 6" />
              <circle cx={0} cy={15} r={38} fill="none" stroke="#cbd5e1" strokeWidth={4} />
              <circle cx={0} cy={15} r={20} fill="#f59e0b" stroke={INK} strokeWidth={2} />
              <text
                x={0}
                y={95}
                fontSize={15}
                fontFamily={font("body")}
                fill="#f1f5f9"
                textAnchor="middle"
              >
                Thành ốc 9 vòng · Nỏ thần liên châu
              </text>
            </g>
          )}

          {/* Host Thầy Đồ chào tạm biệt và hẹn gặp lại */}
          <Actor
            costume="vnThayDo"
            scale={0.44}
            ground={870}
            start={{ x: 780, pose: "dung" }}
            talk={talkHost}
            talkFace="Smile"
            script={[
              { at: 0, do: "walk", to: 820 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "suyNghi" },
              { at: sec(c1.from), do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from + 3.0), do: "pose", pose: "cuiChao" },
              { at: sec(c2.to - 0.5), do: "pose", pose: "chaoTay" },
            ]}
          />

          {/* Nút Đăng ký và Chuông thông báo bật nảy vui tươi ở câu 3 */}
          {subSpring > 0.01 && (
            <g
              transform={`translate(1380 ${620 + (1 - subSpring) * 80}) scale(${subSpring})`}
              opacity={subSpring}
            >
              {/* Nút Đăng ký */}
              <rect
                x={-180}
                y={-40}
                width={360}
                height={80}
                rx={40}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={3}
                filter="drop-shadow(0 10px 20px rgba(220,38,38,0.5))"
              />
              <text
                x={-20}
                y={10}
                fontSize={24}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#ffffff"
                textAnchor="middle"
              >
                ĐĂNG KÝ KÊNH
              </text>
              {/* Biểu tượng chuông vàng */}
              <g transform="translate(120 0) scale(0.9)">
                <circle cx={0} cy={0} r={24} fill="#fef08a" stroke="#ca8a04" strokeWidth={2} />
                <path
                  d="M -10 6 L 10 6 L 8 -6 C 8 -12 -8 -12 -8 -6 Z"
                  fill="#ca8a04"
                />
                <circle cx={0} cy={10} r={3} fill="#ca8a04" />
              </g>
            </g>
          )}

          <Particles kind="dust" count={60} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
