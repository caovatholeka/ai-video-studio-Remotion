// THỬ KHUNG A (đối chứng): đúng code cảnh của tập 2 — 2 cảnh chương "Tổ chức xã hội". Không sửa.
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { BoMayNhaNuocScene, MuoiLamBoVaLangChaScene } from "../vn-4000-nam-tap-2/scenes/Chapter3_ToChucXaHoi";
import { kichban, total } from "./timeline";

const Video: React.FC = () => <VideoShell kichban={kichban} scenes={{ "bo-may-nha-nuoc": BoMayNhaNuocScene, "muoi-lam-bo-va-lang-cha": MuoiLamBoVaLangChaScene }} />;

export default { slug: "thu-khung-a", component: Video, durationInFrames: total, kichban };
