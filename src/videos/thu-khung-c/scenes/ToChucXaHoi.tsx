// Cảnh dựng từ phan-canh.json. Khung "tu-dung" (nếu có) thêm vào custom={{ <id>: Component }}.
import React from "react";
import { PhanCanh, PlanTrack } from "../../../kit/shots/PlanTrack";
import data from "../phan-canh.json";

const plan = data as unknown as PhanCanh;

export const BoMayNhaNuoc: React.FC = () => <PlanTrack plan={plan} canh="bo-may-nha-nuoc" />;
export const MuoiLamBoVaLangCha: React.FC = () => <PlanTrack plan={plan} canh="muoi-lam-bo-va-lang-cha" />;
