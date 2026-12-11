import { buildTimeline, Kichban } from "../../kit/core/timeline";
import data from "./kichban.json";

export const kichban = data as Kichban;
export const { sec, getScene, total, cues, talkWindows, cueAt } = buildTimeline(kichban);
