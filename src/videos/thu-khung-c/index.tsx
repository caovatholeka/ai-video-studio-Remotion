// THỬ KHUNG C: Gemini (vai đạo diễn, phiếu T-002) viết phan-canh.json, cảnh dựng bằng PlanTrack (mẫu khung src/kit/shots).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { BoMayNhaNuoc, MuoiLamBoVaLangCha } from "./scenes/ToChucXaHoi";
import { kichban, total } from "./timeline";

const Video: React.FC = () => <VideoShell kichban={kichban} scenes={{ "bo-may-nha-nuoc": BoMayNhaNuoc, "muoi-lam-bo-va-lang-cha": MuoiLamBoVaLangCha }} />;

export default { slug: "thu-khung-c", component: Video, durationInFrames: total, kichban };
