import { buildTimeline, Kichban } from "../../kit/core/timeline";
import { genre } from "../../kit/genres";
import data from "./kichban.json";

export const kichban = data as unknown as Kichban;
export const G = genre(kichban.genre ?? "vien-tuong");
export const { sec, getScene, total, cues } = buildTimeline(kichban);
