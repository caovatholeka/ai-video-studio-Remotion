// Trình diễn 9 thể loại — mỗi frame là 1 cảnh mẫu dựng 100% từ kit. Cũng là CÔNG THỨC THAM KHẢO khi làm video mới.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { GENRES } from "../kit/genres";
import { ColorGrade, Grain, Vignette } from "../kit/effects/grade";
import { Aura, Explosion, Flames, Fog, ImpactText, LightRays, Particles, Rain, SpeedLines } from "../kit/effects/effects";
import { Clouds, Forest, Hills, Karst, Moon, Peaks, Sky, Stars, Sun, Tree } from "../kit/scenery/landscape";
import { AsianHouse, CitySkyline, CityWall, Hut, Pagoda } from "../kit/scenery/buildings";
import { Lamp, Planet, Room, Table } from "../kit/scenery/interior";
import { Water } from "../kit/scenery/water";
import { Puppet } from "../kit/characters/puppet/Puppet";
import { Bust, placeBust } from "../kit/characters/bust/Bust";
import { POSES, mixPose } from "../kit/characters/puppet/poses";
import { Avatar, Flag, Icon } from "../kit/props/props";
import { CaptionBox, LowerThird, SpeechBubble, Stamp, Tag, TitleCard } from "../kit/dialogue/dialogue";
import { font } from "../kit/core/fonts";

const W: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={{ position: "absolute" }}>{children}</svg>;

const LichSu = () => (
  <>
    <W>
      <Sky preset="paper" horizon={760} />
      <Sun x={1500} y={250} />
      <Karst base={640} />
      <CityWall y={800} />
      <Flag x={300} y={420} w={150} h={100} color="#b23a2b" text="吳" />
      <line x1={300} y1={420} x2={300} y2={800} stroke="#5a3519" strokeWidth={10} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Puppet key={i} costume="vnLinh" pose={mixPose(POSES.dung, POSES.chiTay, 0)} x={560 + i * 150} y={1000} scale={0.36} hold="spear" itemAngle={180} seed={i} />
      ))}
      <Bust costume="vnTuong" raise={1} hold="sword" transform={placeBust(1520, 760, 0.55)} />
    </W>
    <LowerThird from={0} to={999} name="NGÔ QUYỀN" title="898 – 944 · Người mở nền độc lập" />
    <Stamp at={-30} text="938" x={1580} y={80} />
  </>
);

const CoTich = () => (
  <>
    <W>
      <Sky preset="day" horizon={800} />
      <Clouds y={180} />
      <Hills base={760} color="#a8d5a2" seed="h1" />
      <Hills base={820} color="#7cc07a" seed="h2" />
      <Hut x={1400} y={840} s={1.1} />
      <Tree kind="bamboo" x={1700} y={860} s={1.2} />
      <Tree kind="willow" x={260} y={860} s={1.3} />
      <rect x={-100} y={840} width={2200} height={300} fill="#58a35b" />
      <Puppet costume="vnNuTuThan" pose="dung" x={760} y={980} scale={0.5} face="Smile" />
      <Icon name="fluent-emoji-flat:fish" x={1000} y={930} size={120} />
      <Particles kind="petal" count={30} />
    </W>
    <CaptionBox from={-300} to={999} text="Ngày xửa ngày xưa, ở một làng nọ có hai chị em cùng cha khác mẹ…" />
  </>
);

const KinhDi = () => (
  <ColorGrade preset="horror">
    <W>
      <Sky preset="night" top="#0d1b1e" bottom="#2a3d3a" horizon={820} />
      <Moon x={1450} y={220} r={90} sky="#14262a" />
      <Stars count={60} />
      <rect x={-100} y={800} width={2200} height={400} fill="#0b1110" />
      <Tree kind="dead" x={300} y={830} s={1.6} />
      <Tree kind="dead" x={1650} y={840} s={1.3} />
      <Hut x={1180} y={830} s={0.9} />
      <Puppet costume="honMa" pose="dung" x={720} y={980} scale={0.6} />
      <Icon name="fluent-emoji-flat:bat" x={1300} y={300} size={90} />
      <Icon name="fluent-emoji-flat:bat" x={1180} y={360} size={60} flip />
      <Fog y={760} opacity={0.3} />
      <Particles kind="firefly" count={20} color="#c9d6a3" />
    </W>
    <TitleCard title="NGÔI NHÀ HOANG" subtitle="Chuyện kể lúc nửa đêm" fontName="horror" color="#e9efe6" accent="#c9d6a3" at={-200} size={120} top={70} />
  </ColorGrade>
);

const VienTuong = () => {
  const f = useCurrentFrame();
  return (
    <>
      <W>
        <Sky preset="night" top="#0b0c2a" bottom="#2d1b4e" />
        <Stars count={180} />
        <Planet x={1500} y={300} r={160} color="#7d5bd6" ring />
        <Planet x={300} y={820} r={260} color="#d98c5f" />
        <Icon name="fluent-emoji-flat:flying-saucer" x={1100} y={250} size={160} rotate={-10} />
        <Puppet costume="phiHanhGia" pose="chaoTay" x={900} y={820} scale={0.55} rotate={-12 + Math.sin(f / 20) * 4} />
        <Icon name="fluent-emoji-flat:robot" x={1350} y={760} size={180} />
        <Particles kind="sparkle" count={25} color="#00e5ff" />
      </W>
      <SpeechBubble from={-30} to={999} text="Xin chào, người Trái Đất!" speaker="Robot X-9" x={1350} y={560} tailX={1350} tailY={680} fontName="scifi" maxWidth={560} />
    </>
  );
};

const KiemHiep = () => (
  <>
    <W>
      <Sky preset="paper" top="#e8e4d8" bottom="#f6f3ea" />
      <Peaks base={700} color="#b9c3bd" snow={false} seed="p1" />
      <Peaks base={760} color="#8a9c94" snow={false} seed="p2" minH={120} maxH={260} />
      <Pagoda x={1650} y={720} s={0.7} roof="#3f7f74" />
      <Fog y={680} />
      <rect x={-100} y={880} width={2200} height={300} fill="#5d6f68" />
      <Forest y={900} kind="bamboo" count={5} x0={-100} x1={500} />
      <SpeedLines cx={960} cy={640} count={50} color="#1a1a1a" inner={380} />
      <Puppet costume="kiemKhach" pose="thuThe" x={700} y={1000} scale={0.55} hold="sword" itemAngle={-60} />
      <Puppet costume="nuHiep" pose="chemXuong" x={1250} y={1000} scale={0.55} hold="sword" flip />
      <Particles kind="leaf" count={20} />
      <ImpactText text="VÚT!" x={980} y={420} at={-6} size={150} />
    </W>
  </>
);

const GiaiThich = () => (
  <AbsoluteFill style={{ background: "#f7f9fc" }}>
    <W>
      <rect x={0} y={0} width={1920} height={150} fill="#2f6bff" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${760} ${260 + i * 230})`}>
          <rect x={0} y={0} width={1040} height={190} rx={24} fill="#fff" stroke="#0f172a" strokeWidth={6} />
          <circle cx={95} cy={95} r={62} fill={["#ffb703", "#2f6bff", "#06d6a0"][i]} stroke="#0f172a" strokeWidth={6} />
          <text x={95} y={98} textAnchor="middle" dominantBaseline="central" fontFamily={font("headline")} fontWeight={700} fontSize={80} fill="#fff">{i + 1}</text>
          <Icon name={["fluent-emoji-flat:light-bulb", "fluent-emoji-flat:books", "fluent-emoji-flat:globe-showing-asia-australia"][i]} x={950} y={95} size={130} />
          <text x={190} y={110} fontFamily={font("body")} fontWeight={800} fontSize={50} fill="#0f172a">{["Đọc sách mỗi ngày", "Học một kỹ năng mới", "Đi du lịch một mình"][i]}</text>
        </g>
      ))}
      <Puppet costume="bacSi" pose="chiTay" x={380} y={1000} scale={0.62} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Avatar key={i} seed={`kh${i}`} style="notionists" x={1000 + i * 130} y={985} size={120} bg="#e9f1ff" />
      ))}
    </W>
    <div style={{ position: "absolute", top: 30, width: "100%", textAlign: "center", fontFamily: font("headline"), fontWeight: 700, fontSize: 90, color: "#fff" }}>TOP 3 THÓI QUEN THAY ĐỔI CUỘC ĐỜI</div>
  </AbsoluteFill>
);

const HaiHuoc = () => (
  <>
    <W>
      <Room style="modern" floorY={860} />
      <Table x={1300} y={1000} />
      <Lamp x={1200} y={830} kind="desk" />
      <Puppet costume="vanPhong" pose="soHai" x={600} y={1020} scale={0.62} face="Fear" />
      <Puppet costume="dauBep" pose="chongNanh" x={1500} y={1020} scale={0.62} face="Rage" flip />
      <Explosion x={1250} y={780} at={-6} size={180} />
      <ImpactText text="BỐP!" x={1250} y={560} at={-5} size={170} color="#ef476f" />
    </W>
    <SpeechBubble from={-30} to={999} text="AI ĂN VỤNG NỒI THỊT KHO CỦA TÔI?!" variant="shout" x={1380} y={330} tailX={1460} tailY={440} maxWidth={620} />
  </>
);

const TrinhTham = () => (
  <ColorGrade preset="noir">
    <W>
      <Sky preset="storm" top="#1b1b1f" bottom="#3a3a40" />
      <CitySkyline base={1080} night />
      <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.35} />
      <Puppet costume="thamTu" pose="suyNghi" x={1300} y={1060} scale={0.75} />
      <Lamp x={1580} y={1060} kind="lantern" />
      <Rain count={200} />
      <Fog y={900} opacity={0.18} />
    </W>
    <CaptionBox from={-60} to={999} text="Đêm ấy mưa rất to. Tôi biết kẻ thủ ác vẫn còn trong thành phố…" fontName="hand" bg="#f2c14e" />
  </ColorGrade>
);

const ThieuNhi = () => (
  <>
    <W>
      <Sky preset="day" horizon={820} />
      <LightRays x={300} y={160} opacity={0.18} color="#fff6c8" />
      <Sun x={300} y={160} r={100} color="#ffe066" />
      <Clouds y={200} count={4} />
      <Hills base={800} color="#9ed98c" seed="k1" />
      <rect x={-100} y={820} width={2200} height={300} fill="#7cc07a" />
      <Tree kind="palm" x={1700} y={860} s={1.1} />
      <Tree kind="round" x={250} y={880} s={1.1} />
      <Icon name="fluent-emoji-flat:elephant" x={1250} y={800} size={260} />
      <Icon name="fluent-emoji-flat:tiger" x={1530} y={880} size={170} flip />
      <Icon name="fluent-emoji-flat:turtle" x={1000} y={930} size={120} />
      <Puppet costume="hocSinh" pose="chaoTay" x={650} y={1000} scale={0.58} />
      <Particles kind="bubble" count={25} />
    </W>
    <div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", fontFamily: font("kids"), fontWeight: 800, fontSize: 110, color: "#ff7a59", WebkitTextStroke: "6px #2b2d42" }}>Bé đi sở thú!</div>
  </>
);

const SAMPLES: Record<string, React.FC> = {
  "lich-su": LichSu, "co-tich": CoTich, "kinh-di": KinhDi, "vien-tuong": VienTuong, "kiem-hiep": KiemHiep,
  "giai-thich": GiaiThich, "hai-huoc": HaiHuoc, "trinh-tham": TrinhTham, "thieu-nhi": ThieuNhi,
};

export const GENRE_PAGES = GENRES.length;
export const GenreShowcase: React.FC = () => {
  const g = GENRES[useCurrentFrame() % GENRES.length];
  const Sample = SAMPLES[g.id];
  return (
    <AbsoluteFill style={{ background: g.palette.bg }}>
      <Sample />
      {g.grain > 0 && <Grain opacity={g.grain} />}
      <Vignette strength={g.id === "kinh-di" || g.id === "trinh-tham" ? 0.75 : 0.35} />
      <div style={{ position: "absolute", right: 24, bottom: 20, padding: "6px 18px", background: "rgba(0,0,0,0.6)", color: "#fff", fontFamily: "monospace", fontSize: 24, borderRadius: 8 }}>
        genre: {g.id} — {g.label}
      </div>
    </AbsoluteFill>
  );
};
