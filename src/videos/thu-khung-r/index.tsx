// THỬ KHUNG R (tham chiếu): Claude làm CẢ đạo diễn lẫn thợ dựng — phan-canh.json đủ props, cảnh dựng bằng PlanTrack (mẫu khung src/kit/shots).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { BoMayNhaNuoc, MuoiLamBoVaLangCha } from "./scenes/ToChucXaHoi";
import { kichban, total } from "./timeline";

const Video: React.FC = () => <VideoShell kichban={kichban} scenes={{ "bo-may-nha-nuoc": BoMayNhaNuoc, "muoi-lam-bo-va-lang-cha": MuoiLamBoVaLangCha }} />;

export default { slug: "thu-khung-r", component: Video, durationInFrames: total, kichban };
