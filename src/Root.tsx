import React from "react";
import { Composition } from "remotion";
import { VIDEOS } from "./videos";
import { BUST_PAGES, BustCatalog } from "./gallery/BustCatalog";
import { PUPPET_PAGES, PuppetCatalog, PuppetMotionDemo } from "./gallery/PuppetCatalog";
import { GENRE_PAGES, GenreShowcase } from "./gallery/GenreShowcase";
import { ANIMAL_PAGES, AnimalCatalog, HorseRideDemo } from "./gallery/AnimalCatalog";
import { DirectingDemo } from "./gallery/DirectingDemo";
import { ActorDemo } from "./gallery/ActorDemo";
import { PREHISTORIC_PAGES, PrehistoricCatalog, DemoTienSu } from "./gallery/PrehistoricCatalog";
import { SHOTS_PAGES, ShotsCatalog } from "./gallery/ShotsCatalog";
import { XemKhung } from "./gallery/XemKhung";

// Composition id của video = "Video-<slug>"; thumbnail = "Thumb-<slug>" (xuất 1280×720 bằng --scale=0.6667). Catalog-* là trang tra cứu bộ công cụ (render still để xem).
export const RemotionRoot: React.FC = () => (
  <>
    {VIDEOS.filter((v) => "thumbnail" in v && v.thumbnail).map((v) => (
      <Composition key={"t" + v.slug} id={`Thumb-${v.slug}`} component={(v as unknown as { thumbnail: React.FC }).thumbnail} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {VIDEOS.map((v) => (
      <Composition
        key={v.slug}
        id={`Video-${v.slug}`}
        component={v.component}
        durationInFrames={v.durationInFrames}
        fps={v.kichban.fps}
        width={v.kichban.width}
        height={v.kichban.height}
      />
    ))}
    <Composition id="Catalog-Bust" component={BustCatalog} durationInFrames={BUST_PAGES} fps={30} width={1920} height={1080} />
    <Composition id="Catalog-Puppet" component={PuppetCatalog} durationInFrames={PUPPET_PAGES} fps={30} width={1920} height={1080} />
    <Composition id="Showcase-TheLoai" component={GenreShowcase} durationInFrames={GENRE_PAGES} fps={30} width={1920} height={1080} />
    <Composition id="Catalog-Animals" component={AnimalCatalog} durationInFrames={ANIMAL_PAGES} fps={30} width={1920} height={1080} />
    <Composition id="Demo-HorseRide" component={HorseRideDemo} durationInFrames={210} fps={30} width={1920} height={1080} />
    <Composition id="Demo-Directing" component={DirectingDemo} durationInFrames={480} fps={30} width={1920} height={1080} />
    <Composition id="Demo-Actor" component={ActorDemo} durationInFrames={300} fps={30} width={1920} height={1080} />
    <Composition id="Demo-PuppetMotion" component={PuppetMotionDemo} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Composition id="Catalog-TienSu" component={PrehistoricCatalog} durationInFrames={PREHISTORIC_PAGES} fps={30} width={1920} height={1080} />
    <Composition id="Catalog-Shots" component={ShotsCatalog} durationInFrames={SHOTS_PAGES} fps={30} width={1920} height={1080} />
    <Composition id="Demo-TienSu" component={DemoTienSu} durationInFrames={180} fps={30} width={1920} height={1080} />
    <Composition id="Xem-Khung" component={XemKhung} durationInFrames={300} fps={30} width={1920} height={1080} defaultProps={{ mau: "Portrait", props: { who: "hungVuong", name: "Vua Hùng", role: "Đứng đầu nhà nước" } }} />
  </>
);
