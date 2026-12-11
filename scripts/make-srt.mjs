// Xuất phụ đề .srt cho YouTube từ src/videos/<slug>/kichban.json (cùng công thức thời gian với video).
//   node scripts/make-srt.mjs <slug>
import { readFileSync, writeFileSync } from "node:fs";
import { outFile } from "./paths.mjs";

export const makeSrt = (slug) => {
  const k = JSON.parse(readFileSync(new URL(`../src/videos/${slug}/kichban.json`, import.meta.url), "utf8"));
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  const ts = (frame) => {
    const ms = Math.round((frame / k.fps) * 1000);
    return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
  };
  let start = 0;
  const lines = [];
  k.scenes.forEach((s, i) => {
    if (i > 0) start += k.scenes[i - 1].durationInFrames - k.transitionFrames;
    for (const c of s.cues) lines.push(`${lines.length + 1}\n${ts(start + Math.round(c.from * k.fps))} --> ${ts(start + Math.round(c.to * k.fps))}\n${c.text}\n`);
  });
  writeFileSync(outFile(slug, ".srt"), "﻿" + lines.join("\n"), "utf8");
  return lines.length;
};

if (process.argv[1].endsWith("make-srt.mjs")) {
  const slug = process.argv[2];
  if (!slug) throw new Error("Dùng: node scripts/make-srt.mjs <slug>");
  console.log(`Đã ghi ${makeSrt(slug)} dòng phụ đề → out/${slug}/${slug}.srt`);
}
