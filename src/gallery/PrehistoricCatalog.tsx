// Bộ Catalog & Demo giới thiệu Kit Thời Tiền sử & Sơ sử Việt Nam
// Frame 0: Nhân vật (7 bộ trang phục Puppet & Bust)
// Frame 1: Vật cầm (7 món PuppetItem)
// Frame 2: Hiện vật khảo cổ (StoneTool, Pottery, BronzeDrum, BronzeAxe, ShellMidden)
// Frame 3: Phông nền cảnh trí ngày / chiều / đêm (Cave, StiltHouse, RiceField, Riverbank, BronzeWorkshop)
// Frame 4: Bản đồ 18 di chỉ khảo cổ học Việt Nam
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Puppet } from "../kit/characters/puppet/Puppet";
import { Bust } from "../kit/characters/bust/Bust";
import { Actor } from "../kit/characters/puppet/Actor";
import { Transform, ImpactFlash } from "../kit/effects/transform";
import {
  StoneTool,
  Pottery,
  BronzeDrum,
  BronzeAxe,
  ShellMidden,
} from "../kit/props/prehistoric";
import { EggSac, ChungGiayCakes, DongSonWarship } from "../kit/props/van-lang";
import {
  Cave,
  StiltHouse,
  RiceField,
  Riverbank,
  BronzeWorkshop,
} from "../kit/scenery/prehistoric";
import { NghiaLinhMountain } from "../kit/scenery/van-lang";
import { Dragon } from "../kit/characters/animals/Dragon";
import { DiChiMap } from "../kit/maps/di-chi";
import { font } from "../kit/core/fonts";
import { INK } from "../kit/core/palettes";

export const PREHISTORIC_PAGES = 6;

// Header trang trí cho từng trang catalog
const PageHeader: React.FC<{ title: string; subtitle: string; page: number }> = ({
  title,
  subtitle,
  page,
}) => (
  <g transform="translate(60 45)">
    <rect x={0} y={0} width={1800} height={66} rx={12} fill="#1d1a16" />
    <text
      x={25}
      y={42}
      fontSize={22}
      fontFamily={font("title")}
      fontWeight={800}
      fill="#fef3c7"
      letterSpacing={1.5}
    >
      KIT TIỀN SỬ – SƠ SỬ VIỆT NAM | {title}
    </text>
    <text
      x={1775}
      y={42}
      fontSize={16}
      fontFamily={font("body")}
      fontWeight={600}
      fill="#94a3b8"
      textAnchor="end"
    >
      TRANG {page + 1}/{PREHISTORIC_PAGES} · {subtitle}
    </text>
  </g>
);

// Khung chứa từng món vật phẩm
const ItemCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, title, sub, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      x={0}
      y={0}
      width={w}
      height={h}
      rx={14}
      fill="#fffdf8"
      stroke={INK}
      strokeWidth={4}
    />
    <rect
      x={0}
      y={h - 56}
      width={w}
      height={56}
      rx={10}
      fill="#f1e6d0"
      stroke={INK}
      strokeWidth={3}
    />
    <text
      x={w / 2}
      y={h - 32}
      fontSize={19}
      fontFamily={font("title")}
      fontWeight={700}
      textAnchor="middle"
      fill={INK}
    >
      {title}
    </text>
    <text
      x={w / 2}
      y={h - 12}
      fontSize={12.5}
      fontFamily="monospace"
      textAnchor="middle"
      fill="#64748b"
    >
      {sub}
    </text>
    {children}
  </g>
);

export const PrehistoricCatalog: React.FC = () => {
  const frame = useCurrentFrame();
  const page = frame % PREHISTORIC_PAGES;

  return (
    <AbsoluteFill style={{ backgroundColor: "#f5edd6" }}>
      <svg width={1920} height={1080}>
        {/* ─── TRANG 0: NHÂN VẬT & TRANG PHỤC TIỀN SỬ ─── */}
        {page === 0 && (
          <g>
            <PageHeader
              title="1. NHÂN VẬT & TRANG PHỤC (7 BỘ)"
              subtitle="costumes.ts · tag: tien-su · Dùng cho Puppet & Bust"
              page={page}
            />

            {/* Hàng trên: 4 nhân vật thời Đồ đá & Đông Sơn */}
            {[
              {
                id: "tienSuNam",
                name: "Người Đồ Đá Nam",
                sub: "Đất son, khố vỏ cây, chân trần",
                costume: "tienSuNam" as const,
                hold: "stoneAxeFlaked" as const,
              },
              {
                id: "tienSuNu",
                name: "Người Đồ Đá Nữ",
                sub: "Váy da thú, chuỗi ốc suối",
                costume: "tienSuNu" as const,
                hold: "basket" as const,
              },
              {
                id: "tienSuTreEm",
                name: "Trẻ Em Đồ Đá",
                sub: "Khố lá cây, vóc nhỏ nhắn",
                costume: "tienSuTreEm" as const,
                hold: "clayPotSmall" as const,
                age: "child" as const,
              },
              {
                id: "dongSonNam",
                name: "Nam Lạc Việt Đông Sơn",
                sub: "Khố tua rua, xăm mình, dải trán",
                costume: "dongSonNam" as const,
                hold: "bronzeAxeHand" as const,
              },
            ].map((char, i) => (
              <ItemCard
                key={char.id}
                x={60 + i * 445}
                y={130}
                w={425}
                h={435}
                title={char.name}
                sub={char.sub}
              >
                {/* Puppet toàn thân bên trái */}
                <g transform="translate(115 350)">
                  <Puppet
                    x={0}
                    y={0}
                    costume={char.costume}
                    pose="dung"
                    scale={0.34}
                    hold={char.hold}
                    age={char.age}
                    seed={i + 1}
                  />
                </g>

                {/* Bust bán thân bên phải trong khung svg gọn gàng */}
                <g transform="translate(235 60)">
                  <rect
                    x={0}
                    y={0}
                    width={165}
                    height={260}
                    rx={8}
                    fill="#fefce8"
                    stroke="#d97706"
                    strokeWidth={2}
                  />
                  <svg x={5} y={5} width={155} height={225} viewBox="120 120 760 1100">
                    <Bust costume={char.costume} seed={i + 10} />
                  </svg>
                  <text
                    x={82}
                    y={250}
                    fontSize={13}
                    fontFamily={font("title")}
                    fontWeight={700}
                    fill="#78350f"
                    textAnchor="middle"
                  >
                    Bust bán thân
                  </text>
                </g>
              </ItemCard>
            ))}

            {/* Hàng dưới: 3 nhân vật Đông Sơn, Sa Huỳnh & Thủ lĩnh */}
            {[
              {
                id: "dongSonNu",
                name: "Nữ Quý Tộc Đông Sơn",
                sub: "Váy xòe họa tiết chim, trâm đồng",
                costume: "dongSonNu" as const,
                hold: "bronzeDrumSmall" as const,
              },
              {
                id: "dongSonThuLinh",
                name: "Tù Trưởng / Thủ Lĩnh",
                sub: "Mũ lông chim trĩ, hộ tâm phiến",
                costume: "dongSonThuLinh" as const,
                hold: "bronzeAxeHand" as const,
              },
              {
                id: "saHuynhNguDan",
                name: "Cư Dân Biển Sa Huỳnh",
                sub: "Khuyên tai 2 đầu thú ngọc bích",
                costume: "saHuynhNguDan" as const,
                hold: "bambooSpear" as const,
              },
            ].map((char, i) => (
              <ItemCard
                key={char.id}
                x={60 + i * 595}
                y={585}
                w={570}
                h={445}
                title={char.name}
                sub={char.sub}
              >
                {/* Puppet toàn thân */}
                <g transform="translate(170 360)">
                  <Puppet
                    x={0}
                    y={0}
                    costume={char.costume}
                    pose="dung"
                    scale={0.36}
                    hold={char.hold}
                    seed={i + 50}
                  />
                </g>

                {/* Bust bán thân */}
                <g transform="translate(340 50)">
                  <rect
                    x={0}
                    y={0}
                    width={190}
                    height={280}
                    rx={8}
                    fill="#fefce8"
                    stroke="#d97706"
                    strokeWidth={2}
                  />
                  <svg x={5} y={5} width={180} height={245} viewBox="120 120 760 1100">
                    <Bust costume={char.costume} seed={i + 60} />
                  </svg>
                  <text
                    x={95}
                    y={270}
                    fontSize={14}
                    fontFamily={font("title")}
                    fontWeight={700}
                    fill="#78350f"
                    textAnchor="middle"
                  >
                    Bust bán thân
                  </text>
                </g>
              </ItemCard>
            ))}
          </g>
        )}

        {/* ─── TRANG 1: VẬT CẦM TIỀN SỬ (PuppetItem) ─── */}
        {page === 1 && (
          <g>
            <PageHeader
              title="2. VẬT CẦM TAY (PUPPET ITEMS)"
              subtitle="Puppet.tsx · hold: stoneAxeFlaked | stoneAxePolished | bambooSpear | basket..."
              page={page}
            />

            {/* 7 món vật cầm trên puppet và cận cảnh */}
            {[
              {
                id: "stoneAxeFlaked",
                name: "Rìu đá ghè đẽo",
                sub: "Đá thạch anh buộc chạc gỗ",
                costume: "tienSuNam" as const,
                renderItem: <StoneTool variant="ghe-deo" scale={0.32} />,
              },
              {
                id: "stoneAxePolished",
                name: "Rìu đá mài lưỡi",
                sub: "Rìu Bắc Sơn vát bóng lưỡi",
                costume: "tienSuNu" as const,
                renderItem: <StoneTool variant="mai" scale={0.35} />,
              },
              {
                id: "bambooSpear",
                name: "Mũi giáo tre / lao đá",
                sub: "Tre tôi lửa cắm mũi nhọn",
                costume: "tienSuNam" as const,
                renderItem: <StoneTool variant="mui-lao" scale={0.45} />,
              },
              {
                id: "basket",
                name: "Giỏ tre nứa đan",
                sub: "Nan mắt cáo đựng ốc suối",
                costume: "tienSuNu" as const,
                renderItem: (
                  <g>
                    <ellipse cx={0} cy={10} rx={45} ry={35} fill="#ca8a04" stroke={INK} strokeWidth={5} />
                    <path d="M -35 -5 C -35 -45 35 -45 35 -5" fill="none" stroke="#713f12" strokeWidth={6} strokeLinecap="round" />
                  </g>
                ),
              },
              {
                id: "clayPotSmall",
                name: "Nồi gốm nhỏ cầm tay",
                sub: "Đất nung thô in dấu thừng",
                costume: "tienSuTreEm" as const,
                age: "child" as const,
                renderItem: <Pottery variant="van-thung" scale={0.3} />,
              },
              {
                id: "bronzeAxeHand",
                name: "Rìu đồng xòe cân",
                sub: "Cán cong chữ L Đông Sơn",
                costume: "dongSonNam" as const,
                renderItem: <BronzeAxe variant="xoe-can" scale={0.4} />,
              },
              {
                id: "bronzeDrumSmall",
                name: "Trống đồng nhỏ",
                sub: "Tiểu hình có quai bện thừng",
                costume: "dongSonThuLinh" as const,
                renderItem: <BronzeDrum view="nghieng" scale={0.38} />,
              },
            ].map((item, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              const cardW = 425;
              const cardH = 440;
              const cx = 60 + col * 445;
              const cy = 130 + row * 460;

              return (
                <ItemCard
                  key={item.id}
                  x={cx}
                  y={cy}
                  w={cardW}
                  h={cardH}
                  title={item.name}
                  sub={`hold="${item.id}"`}
                >
                  {/* Nhân vật đang cầm vật phẩm */}
                  <g transform="translate(125 355)">
                    <Puppet
                      x={0}
                      y={0}
                      costume={item.costume}
                      pose="dung"
                      scale={0.34}
                      hold={item.id as any}
                      age={item.age}
                      seed={i + 10}
                    />
                  </g>
                  {/* Cận cảnh vật phẩm bên cạnh */}
                  <g transform="translate(240 65)">
                    <rect
                      x={0}
                      y={0}
                      width={160}
                      height={260}
                      rx={8}
                      fill="#fefce8"
                      stroke="#d97706"
                      strokeWidth={2}
                    />
                    <text
                      x={80}
                      y={30}
                      fontSize={14}
                      fontFamily={font("title")}
                      fontWeight={700}
                      fill="#78350f"
                      textAnchor="middle"
                    >
                      Cận cảnh hiện vật
                    </text>
                    <g transform="translate(80 135)">
                      {item.renderItem}
                    </g>
                    <text
                      x={80}
                      y={245}
                      fontSize={11.5}
                      fontFamily={font("body")}
                      fill="#5a3519"
                      textAnchor="middle"
                    >
                      {item.sub}
                    </text>
                  </g>
                </ItemCard>
              );
            })}
          </g>
        )}

        {/* ─── TRANG 2: HIỆN VẬT KHẢO CỔ (PROPS) ─── */}
        {page === 2 && (
          <g>
            <PageHeader
              title="3. HIỆN VẬT KHẢO CỔ ĐẶC TẢ (PROPS)"
              subtitle="prehistoric.tsx · StoneTool | Pottery | BronzeDrum | BronzeAxe | ShellMidden"
              page={page}
            />

            {/* Cột 1: Công cụ đá StoneTool 4 biến thể */}
            <ItemCard
              x={60}
              y={130}
              w={340}
              h={890}
              title="CÔNG CỤ ĐÁ (StoneTool)"
              sub="ghe-deo | mai | chay-nghien | mui-lao"
            >
              <g transform="translate(170 110)">
                <StoneTool variant="ghe-deo" scale={0.38} />
                <text x={0} y={95} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Rìu An Khê (ghe-deo)
                </text>
              </g>
              <g transform="translate(170 290)">
                <StoneTool variant="mai" scale={0.4} />
                <text x={0} y={95} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Rìu Bắc Sơn (mai)
                </text>
              </g>
              <g transform="translate(170 470)">
                <StoneTool variant="chay-nghien" scale={0.45} />
                <text x={0} y={85} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Bàn mài & Chày nghiền
                </text>
              </g>
              <g transform="translate(170 650)">
                <StoneTool variant="mui-lao" scale={0.52} />
                <text x={0} y={80} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Mảnh tước Thần Sa (mui-lao)
                </text>
              </g>
            </ItemCard>

            {/* Cột 2: Đồ gốm Pottery 3 biến thể */}
            <ItemCard
              x={420}
              y={130}
              w={340}
              h={890}
              title="ĐỒ GỐM CỔ (Pottery)"
              sub="tho (Quỳnh Văn) | van-thung | co-hoa-van"
            >
              <g transform="translate(170 140)">
                <Pottery variant="tho" scale={0.52} />
                <text x={0} y={120} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Nồi đáy nhọn Quỳnh Văn (tho)
                </text>
              </g>
              <g transform="translate(170 380)">
                <Pottery variant="van-thung" scale={0.48} />
                <text x={0} y={115} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Gốm in dấu thừng Bắc Sơn
                </text>
              </g>
              <g transform="translate(170 620)">
                <Pottery variant="co-hoa-van" scale={0.45} />
                <text x={0} y={110} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Bình Phùng Nguyên hoa văn chữ S
                </text>
              </g>
            </ItemCard>

            {/* Cột 3: Trống đồng Đông Sơn (BronzeDrum) mặt & nghiêng */}
            <ItemCard
              x={780}
              y={130}
              w={420}
              h={890}
              title="TRỐNG ĐỒNG ĐÔNG SƠN (BronzeDrum)"
              sub='view="mat" | view="nghieng"'
            >
              <g transform="translate(210 190)">
                <BronzeDrum view="mat" scale={0.65} />
                <text x={0} y={155} fontSize={14} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Mặt trống Ngọc Lũ (mặt trời, chim lạc)
                </text>
              </g>
              <g transform="translate(210 560)">
                <BronzeDrum view="nghieng" scale={0.58} />
                <text x={0} y={145} fontSize={14} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Dáng trống 3 phần: tang, thân, chân
                </text>
              </g>
            </ItemCard>

            {/* Cột 4: Rìu đồng BronzeAxe & Cồn sò điệp ShellMidden */}
            <ItemCard
              x={1220}
              y={130}
              w={640}
              h={890}
              title="RÌU ĐỒNG & CỒN SÒ ĐIỆP (BronzeAxe / ShellMidden)"
              sub="xoe-can | xoe-xeo | got-vuong · animation khói & lửa"
            >
              {/* 3 kiểu rìu đồng */}
              <g transform="translate(115 150)">
                <BronzeAxe variant="xoe-can" scale={0.52} />
                <text x={0} y={120} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Rìu xòe cân
                </text>
              </g>
              <g transform="translate(320 150)">
                <BronzeAxe variant="xoe-xeo" scale={0.52} />
                <text x={0} y={120} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Rìu lưỡi xéo
                </text>
              </g>
              <g transform="translate(525 150)">
                <BronzeAxe variant="got-vuong" scale={0.52} />
                <text x={0} y={120} fontSize={13.5} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Rìu gót vuông
                </text>
              </g>

              {/* Cồn sò điệp có bếp lửa và khói chuyển động */}
              <g transform="translate(320 530)">
                <ShellMidden scale={0.62} />
                <text x={0} y={220} fontSize={15} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK}>
                  Cồn sò điệp Quỳnh Văn (ShellMidden) với đống lửa chuyển động theo frame
                </text>
              </g>
            </ItemCard>
          </g>
        )}

        {/* ─── TRANG 3: PHÔNG NỀN BỐI CẢNH (SCENERY) ─── */}
        {page === 3 && (
          <g>
            <PageHeader
              title="4. PHÔNG NỀN CẢNH TRÍ (SCENERY)"
              subtitle="Cave | StiltHouse | RiceField | Riverbank | BronzeWorkshop · time: ngay|chieu|dem"
              page={page}
            />

            {/* Ô 1: Cave view ngoai (ngày) */}
            <g transform="translate(60 130)">
              <rect x={0} y={0} width={580} height={420} rx={12} fill="#000" stroke={INK} strokeWidth={4} />
              <g clipPath="url(#clip-c1)">
                <clipPath id="clip-c1">
                  <rect x={0} y={0} width={580} height={420} rx={12} />
                </clipPath>
                <g transform="scale(0.302 0.388)">
                  <Cave view="ngoai" time="ngay" />
                </g>
              </g>
              <rect x={0} y={370} width={580} height={50} rx={8} fill="#ffffff" opacity={0.92} stroke={INK} strokeWidth={2} />
              <text x={290} y={403} fontSize={17} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={INK}>
                Hang karst (view="ngoai", time="ngay")
              </text>
            </g>

            {/* Ô 2: Cave view trong (đêm, có lửa ấm) */}
            <g transform="translate(670 130)">
              <rect x={0} y={0} width={580} height={420} rx={12} fill="#000" stroke={INK} strokeWidth={4} />
              <g clipPath="url(#clip-c2)">
                <clipPath id="clip-c2">
                  <rect x={0} y={0} width={580} height={420} rx={12} />
                </clipPath>
                <g transform="scale(0.302 0.388)">
                  <Cave view="trong" time="dem" hasFire />
                </g>
              </g>
              <rect x={0} y={370} width={580} height={50} rx={8} fill="#ffffff" opacity={0.92} stroke={INK} strokeWidth={2} />
              <text x={290} y={403} fontSize={17} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={INK}>
                Lòng hang & nhũ đá (view="trong", time="dem", có lửa)
              </text>
            </g>

            {/* Ô 3: StiltHouse (nhà sàn Đông Sơn) */}
            <g transform="translate(1280 130)">
              <rect x={0} y={0} width={580} height={420} rx={12} fill="#000" stroke={INK} strokeWidth={4} />
              <g clipPath="url(#clip-c3)">
                <clipPath id="clip-c3">
                  <rect x={0} y={0} width={580} height={420} rx={12} />
                </clipPath>
                <g transform="scale(0.302 0.388)">
                  <StiltHouse time="ngay" hasFire />
                </g>
              </g>
              <rect x={0} y={370} width={580} height={50} rx={8} fill="#ffffff" opacity={0.92} stroke={INK} strokeWidth={2} />
              <text x={290} y={403} fontSize={17} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={INK}>
                Nhà sàn mái cong hình thuyền (StiltHouse)
              </text>
            </g>

            {/* Ô 4: RiceField (ruộng lúa nước Lạc Việt) */}
            <g transform="translate(60 590)">
              <rect x={0} y={0} width={580} height={430} rx={12} fill="#000" stroke={INK} strokeWidth={4} />
              <g clipPath="url(#clip-c4)">
                <clipPath id="clip-c4">
                  <rect x={0} y={0} width={580} height={430} rx={12} />
                </clipPath>
                <g transform="scale(0.302 0.398)">
                  <RiceField time="chieu" farmers />
                </g>
              </g>
              <rect x={0} y={380} width={580} height={50} rx={8} fill="#ffffff" opacity={0.92} stroke={INK} strokeWidth={2} />
              <text x={290} y={413} fontSize={17} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={INK}>
                Ruộng nước cấy lúa (RiceField, time="chieu")
              </text>
            </g>

            {/* Ô 5: Riverbank / Coast có thuyền độc mộc */}
            <g transform="translate(670 590)">
              <rect x={0} y={0} width={580} height={430} rx={12} fill="#000" stroke={INK} strokeWidth={4} />
              <g clipPath="url(#clip-c5)">
                <clipPath id="clip-c5">
                  <rect x={0} y={0} width={580} height={430} rx={12} />
                </clipPath>
                <g transform="scale(0.302 0.398)">
                  <Riverbank variant="coast" time="ngay" hasDugoutBoat />
                </g>
              </g>
              <rect x={0} y={380} width={580} height={50} rx={8} fill="#ffffff" opacity={0.92} stroke={INK} strokeWidth={2} />
              <text x={290} y={413} fontSize={17} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={INK}>
                Bờ biển vịnh Hạ Long & Thuyền độc mộc (Riverbank)
              </text>
            </g>

            {/* Ô 6: BronzeWorkshop xưởng đúc đồng */}
            <g transform="translate(1280 590)">
              <rect x={0} y={0} width={580} height={430} rx={12} fill="#000" stroke={INK} strokeWidth={4} />
              <g clipPath="url(#clip-c6)">
                <clipPath id="clip-c6">
                  <rect x={0} y={0} width={580} height={430} rx={12} />
                </clipPath>
                <g transform="scale(0.302 0.398)">
                  <BronzeWorkshop time="chieu" />
                </g>
              </g>
              <rect x={0} y={380} width={580} height={50} rx={8} fill="#ffffff" opacity={0.92} stroke={INK} strokeWidth={2} />
              <text x={290} y={413} fontSize={17} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={INK}>
                Xưởng đúc đồng & Lò nung khói (BronzeWorkshop)
              </text>
            </g>
          </g>
        )}

        {/* ─── TRANG 5: THỜI ĐẠI HÙNG VƯƠNG & NƯỚC VĂN LANG (TẬP 2) ─── */}
        {page === 5 && (
          <g>
            <PageHeader
              title="6. THỜI ĐẠI HÙNG VƯƠNG & NƯỚC VĂN LANG"
              subtitle="Trang phục Vua Hùng, linh thú & đạo cụ thời Văn Lang"
              page={page}
            />

            {/* Hàng trên: 4 nhân vật thời Văn Lang & Truyền thuyết */}
            {[
              { id: "hungVuong", title: "Vua Hùng", sub: "hungVuong · featherCrown" },
              { id: "lacHau", title: "Quan Lạc hầu", sub: "lacHau · văn quan" },
              { id: "lacTuong", title: "Quan Lạc tướng", sub: "lacTuong · võ quan" },
              { id: "myNuong", title: "Mỵ nương", sub: "myNuong · công chúa" },
            ].map((char, i) => (
              <ItemCard
                key={char.id}
                x={60 + i * 440}
                y={130}
                w={410}
                h={420}
                title={char.title}
                sub={char.sub}
              >
                <g transform="translate(130 350)">
                  <Puppet costume={char.id as any} pose="dung" scale={0.34} x={0} y={0} />
                </g>
                <g transform="translate(290 270)">
                  <Bust costume={char.id as any} transform="scale(0.2)" />
                </g>
              </ItemCard>
            ))}

            {/* Hàng dưới: Rồng thần, Bọc trăm trứng, Bánh chưng bánh giầy, Thuyền Đông Sơn */}
            <ItemCard x={60} y={570} w={410} h={440} title="Rồng Thần (Dragon)" sub="animals/Dragon.tsx · uốn lượn frame">
              <g transform="translate(250 200)">
                <Dragon x={0} y={0} scale={0.65} variant="azure" swim fire={0.4} />
              </g>
            </ItemCard>

            <ItemCard x={500} y={570} w={410} h={440} title="Bọc trăm trứng" sub="props/van-lang.tsx · EggSac">
              <g transform="translate(205 190)">
                <EggSac scale={0.85} glow={0.8} />
              </g>
            </ItemCard>

            <ItemCard x={940} y={570} w={410} h={440} title="Bánh chưng & Bánh giầy" sub="props/van-lang.tsx · ChungGiayCakes">
              <g transform="translate(205 200)">
                <ChungGiayCakes scale={0.72} opened steam />
              </g>
            </ItemCard>

            <ItemCard x={1380} y={570} w={480} h={440} title="Thuyền chiến Đông Sơn" sub="props/van-lang.tsx · DongSonWarship">
              <g transform="translate(240 220)">
                <DongSonWarship scale={0.38} rowing />
              </g>
            </ItemCard>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ─── DEMO TIỀN SỬ: Người đồ đá đi vào hang, ngồi ghè đá, đá biến thành rìu mài ───
export const DemoTienSu: React.FC = () => {
  const frame = useCurrentFrame();
  const G = 890; // mặt đất trong lòng hang
  const TRANSFORM_AT = 125; // frame biến đổi

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0d14" }}>
      <svg width={1920} height={1080}>
        {/* Bối cảnh: trong lòng hang đá vôi có đống lửa ấm */}
        <Cave view="trong" time="dem" hasFire />

        {/* Tảng đe đá đặt trên nền hang */}
        <ellipse cx={880} cy={G + 15} rx={55} ry={22} fill="#64748b" stroke={INK} strokeWidth={4} />

        {/* Hiệu ứng biến đổi hòn đá cuội thô sơ thành chiếc rìu đá mài lưỡi sắc bén */}
        <Transform
          f={frame}
          at={TRANSFORM_AT}
          x={880}
          y={G}
          h={120}
          style="flash"
          from={<StoneTool variant="ghe-deo" x={880} y={G - 25} scale={0.35} />}
          to={<StoneTool variant="mai" x={880} y={G - 30} scale={0.38} />}
        />

        {/* Loé sáng va chạm khi ghè đá ở các nhịp gõ */}
        {[65, 85, 105, TRANSFORM_AT].map((hitFrame) => (
          <ImpactFlash
            key={hitFrame}
            f={frame}
            at={hitFrame}
            x={880}
            y={G - 30}
            size={hitFrame === TRANSFORM_AT ? 95 : 45}
            color={hitFrame === TRANSFORM_AT ? "#fef08a" : "#f97316"}
          />
        ))}

        {/* Nhân vật người đồ đá: đi vào từ x=380, ngồi xuống bên đe đá x=750, ghè đá nhiều nhịp, reo mừng */}
        <Actor
          costume="tienSuNam"
          scale={0.42}
          ground={G}
          start={{ x: 380, pose: "dung" }}
          script={[
            { at: 5, do: "walk", to: 750, then: "ngoiBet" },
            { at: 50, do: "hold", item: "stoneAxeFlaked" },
            { at: 65, do: "strike", kind: "chemXuong" },
            { at: 85, do: "strike", kind: "chemXuong" },
            { at: 105, do: "strike", kind: "chemXuong" },
            { at: TRANSFORM_AT, do: "strike", kind: "chemXuong" },
            { at: TRANSFORM_AT + 12, do: "pose", pose: "reoHo" },
            { at: TRANSFORM_AT + 15, do: "face", face: "Smile" },
          ]}
        />
      </svg>

      {/* Chú thích thông tin demo */}
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 40,
          background: "rgba(29, 26, 22, 0.88)",
          border: "4px solid #d97706",
          borderRadius: 14,
          padding: "14px 24px",
          color: "#fff",
          fontFamily: font("body"),
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 900, color: "#fef08a" }}>
          Demo-TienSu (Actor + Transform)
        </div>
        <div style={{ fontSize: 17, color: "#e2e8f0", marginTop: 4 }}>
          Người đồ đá đi vào hang → ngồi bệt ghè đá (strike: chemXuong) → Transform thành rìu mài
        </div>
      </div>
    </AbsoluteFill>
  );
};
