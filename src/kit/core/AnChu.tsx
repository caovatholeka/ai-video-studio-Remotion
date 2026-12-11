// ẨN MỌI CHỮ khi render với --props='{"lop":"khongChu"}' (lệnh kiem-chu so ảnh có chữ / không chữ để biết chữ nằm đâu, đè lên gì).
// Bình thường không render gì → không đổi hình video.
import React from "react";
import { getInputProps } from "remotion";

const CSS = `*{color:transparent!important;text-shadow:none!important;-webkit-text-stroke:0!important}text,tspan{fill:transparent!important;stroke:transparent!important}`;
export const AnChu: React.FC = () => ((getInputProps() as { lop?: string })?.lop === "khongChu" ? <style>{CSS}</style> : null);
