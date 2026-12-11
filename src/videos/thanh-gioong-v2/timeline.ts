import { buildTimeline, Kichban } from "../../kit/core/timeline";
import { genre } from "../../kit/genres";
import data from "./kichban.json";

export const kichban = data as Kichban;
export const G = genre(kichban.genre ?? "co-tich");
export const { sec, getScene, total, cues, talkWindows, cueAt } = buildTimeline(kichban);
