// THỬ KHUNG B: Claude CHỈ ĐẠO (phan-canh.json chưa có props), Gemini dựng (phiếu T-004 điền props)
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { BoMayNhaNuoc, MuoiLamBoVaLangCha } from "./scenes/ToChucXaHoi";
import { kichban, total } from "./timeline";

const Video: React.FC = () => <VideoShell kichban={kichban} scenes={{ "bo-may-nha-nuoc": BoMayNhaNuoc, "muoi-lam-bo-va-lang-cha": MuoiLamBoVaLangCha }} />;

export default { slug: "thu-khung-b", component: Video, durationInFrames: total, kichban };
