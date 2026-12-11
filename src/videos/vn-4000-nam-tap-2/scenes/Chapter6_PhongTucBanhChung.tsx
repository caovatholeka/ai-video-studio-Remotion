// CHƯƠNG 6: PHONG TỤC TẬP QUÁN & TRIẾT LÝ BÁNH CHƯNG BÁNH GIẦY
// Cảnh 13: phong-tuc-tap-quan (Sân hội làng: Xăm mình thủy quái, nhuộm răng đen, ăn trầu cau)
// Cảnh 14: banh-chung-banh-giay (Sân tiến lễ đầu xuân Vua Hùng thứ 6: Lang Liêu mở bánh chưng bánh giầy)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { VanLangPalace } from "../../../kit/scenery/van-lang";
import { Riverbank } from "../../../kit/scenery/prehistoric";
import { ChungGiayCakes } from "../../../kit/props/van-lang";
import { ImpactFlash } from "../../../kit/effects/transform";
import { Particles, Smoke } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const PhongTucTapQuanScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("phong-tuc-tap-quan");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lia cận cảnh phong tục sang toàn cảnh đoàn người nhảy múa
  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 880, cy: 530 },
    { at: 420, zoom: 1.14, cx: 960, cy: 510 },
    { at: 850, zoom: 1.04, cx: 1040, cy: 540 },
  ]);

  const talkNuong = [[sec(c1.from), sec(c1.to)]] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#271b12" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Cảnh sân làng ven sông dưới bóng cây cổ thụ */}
          <Riverbank time="ngay" scale={1} y={300} />

          {/* Cây đa cổ thụ sum suê */}
          <g transform="translate(320 540)">
            <ellipse cx={0} cy={-240} rx={220} ry={140} fill="#15803d" stroke={INK} strokeWidth={4} />
            <ellipse cx={-60} cy={-280} rx={160} ry={110} fill="#16a34a" />
            <path d="M -40 260 L -30 -140 Q 0 -190 30 -140 L 40 260 Z" fill="#78350f" stroke={INK} strokeWidth={4} />
          </g>

          {/* Khối minh họa: 3 phong tục độc đáo Văn Lang */}
          <g transform="translate(1380 340)">
            {/* 1. Xăm mình */}
            <g transform="translate(0 0)">
              <rect x={-180} y={-40} width={360} height={80} rx={12} fill="#fef3c7" stroke={INK} strokeWidth={3} filter="drop-shadow(0 6px 15px rgba(0,0,0,0.3))" />
              <text x={0} y={-8} fontSize={18} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
                TỤC XĂM MÌNH GIAO LONG
              </text>
              <text x={0} y={20} fontSize={14} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
                Tránh thuỷ quái khi lặn lội sông nước
              </text>
            </g>

            {/* 2. Nhuộm răng đen & ăn trầu */}
            <g transform="translate(0 100)">
              <rect x={-180} y={-40} width={360} height={80} rx={12} fill="#fef3c7" stroke={INK} strokeWidth={3} filter="drop-shadow(0 6px 15px rgba(0,0,0,0.3))" />
              <text x={0} y={-8} fontSize={18} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
                NHUỘM RĂNG ĐEN & ĂN TRẦU
              </text>
              <text x={0} y={20} fontSize={14} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
                Bảo vệ răng · Đầu mối giao duyên thắm tình
              </text>
            </g>

            {/* 3. Trang phục lễ hội lông chim */}
            <g transform="translate(0 200)">
              <rect x={-180} y={-40} width={360} height={80} rx={12} fill="#fef3c7" stroke={INK} strokeWidth={3} filter="drop-shadow(0 6px 15px rgba(0,0,0,0.3))" />
              <text x={0} y={-8} fontSize={18} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
                MŨ LÔNG CHIM & ÁO CHOÀNG
              </text>
              <text x={0} y={20} fontSize={14} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
                Vũ điệu linh thiêng khắc trên Trống đồng
              </text>
            </g>
          </g>

          {/* Nghệ nhân xăm hình thủy quái cho chàng trai */}
          <Actor
            costume="dongSonNam"
            scale={0.42}
            ground={840}
            start={{ x: 620, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "reoHo" },
            ]}
          />

          {/* Thiếu nữ bưng cơi trầu têm cánh phượng, cười hàm răng đen nhánh */}
          <Actor
            costume="myNuong"
            scale={0.4}
            ground={840}
            start={{ x: 920, pose: "chaoTay" }}
            talk={talkNuong}
            script={[
              { at: 0, do: "walk", to: 920 },
              { at: sec(c1.from), do: "pose", pose: "chaoTay" },
              { at: sec(c1.from + 2.5), do: "face", face: "Smile" },
              { at: sec(c2.from), do: "pose", pose: "chaoTay" },
            ]}
          />

          {/* Chàng trai trang phục lông chim nhảy múa lễ hội (câu 3) */}
          <Actor
            costume="quanLang"
            scale={0.42}
            ground={840}
            start={{ x: 1140, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c2.from), do: "pose", pose: "reoHo" },
              { at: sec(c2.from + 2.5), do: "pose", pose: "dung" },
            ]}
          />

          <Particles kind="dust" count={45} color="#fed7aa" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const BanhChungBanhGiayScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("banh-chung-banh-giay");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Thời điểm Lang Liêu mở bánh tỏa hương thơm ngào ngạt (Khoảnh khắc đắt giá 5)
  const fUnwrap = sec(c1.from + 2.0);
  const isOpen = f >= fUnwrap;

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 380, zoom: 1.15, cx: 960, cy: 510 },
    { at: 800, zoom: 1.06, cx: 960, cy: 530 },
  ]);

  const talkLangLieu = [[sec(c1.from), sec(c1.to)]] as [number, number][];
  const talkVua = [[sec(c2.from), sec(c2.to)]] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#2d1a0e" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Sân chầu Phong Châu rợp cờ hoa ngày hội mùa xuân */}
          <VanLangPalace x={960} y={840} scale={1} />

          {/* Tia nắng trời rực rỡ */}
          <g opacity={0.3}>
            <polygon points="960,0 750,1080 1170,1080" fill="#fef08a" />
            <polygon points="960,0 420,1080 640,1080" fill="#fef08a" />
            <polygon points="960,0 1280,1080 1500,1080" fill="#fef08a" />
          </g>

          {/* Vua Hùng thứ sáu ngồi uy nghiêm trên ngai báu */}
          <Actor
            costume="hungVuong"
            scale={0.46}
            ground={830}
            start={{ x: 1350, pose: "dung" }}
            talk={talkVua}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from + 3.0), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Hoàng tử Lang Liêu áo vải khiêm nhường dâng bánh */}
          <Actor
            costume="langLieu"
            scale={0.44}
            ground={840}
            start={{ x: 560, pose: "dung" }}
            talk={talkLangLieu}
            script={[
              { at: 0, do: "walk", to: 680 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "cuiChao" },
              { at: fUnwrap, do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "cuiChao" },
            ]}
          />

          {/* Bàn đá dâng cặp bánh ở trung tâm */}
          <g transform="translate(960 760)">
            {/* Bàn đá tròn */}
            <ellipse cx={0} cy={60} rx={180} ry={45} fill="#475569" stroke={INK} strokeWidth={4} />
            <rect x={-40} y={60} width={80} height={80} fill="#334155" stroke={INK} strokeWidth={4} />

            {/* Cặp bánh Chưng vuông — Bánh Giầy tròn */}
            <g transform="translate(0 30)">
              <ChungGiayCakes x={0} y={0} scale={1.2} opened={isOpen} steam={isOpen} />
            </g>

            {/* Chớp sáng kỳ diệu khi mở bánh */}
            <ImpactFlash f={f} at={fUnwrap} x={0} y={-20} color="#84cc16" size={260} dur={18} />

            {/* Làn khói hương thơm ngào ngạt */}
            {isOpen && (
              <>
                <Smoke x={-40} y={-40} size={25} color="#fef9c3" intensity={0.6} />
                <Smoke x={40} y={-40} size={25} color="#fef9c3" intensity={0.6} seed={3} />
              </>
            )}
          </g>

          {/* Bảng triết lý Trời Tròn — Đất Vuông */}
          {isOpen && (
            <g transform="translate(960 220)">
              <rect x={-320} y={-50} width={640} height={100} rx={16} fill="#fffdf5" stroke={INK} strokeWidth={4} filter="drop-shadow(0 12px 25px rgba(0,0,0,0.35))" />
              <text x={0} y={-14} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
                TRIẾT LÝ BÁNH CHƯNG & BÁNH GIẦY
              </text>
              <text x={0} y={22} fontSize={16} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
                Bánh giầy tròn tượng trưng Trời · Bánh chưng vuông tượng trưng Đất
              </text>
            </g>
          )}

          <Particles kind="dust" count={40} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
