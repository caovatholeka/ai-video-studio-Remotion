// THỬ KHUNG D: Gemini dùng /teamwork của Antigravity tự chia việc, làm hết (phiếu T-005). Cảnh dựng bằng PlanTrack.
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { BoMayNhaNuoc, MuoiLamBoVaLangCha } from "./scenes/ToChucXaHoi";
import { kichban, total } from "./timeline";

const Video: React.FC = () => <VideoShell kichban={kichban} scenes={{ "bo-may-nha-nuoc": BoMayNhaNuoc, "muoi-lam-bo-va-lang-cha": MuoiLamBoVaLangCha }} />;

export default { slug: "thu-khung-d", component: Video, durationInFrames: total, kichban };
