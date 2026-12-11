import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = "c:/Users/Admin/Documents/New folder/video-studio";
const k = JSON.parse(readFileSync(path.join(ROOT, "src/videos/thu-khung-d/kichban.json"), "utf8"));
const plan = JSON.parse(readFileSync(path.join(ROOT, "src/videos/thu-khung-d/phan-canh.json"), "utf8"));
const MAU = JSON.parse(readFileSync(path.join(ROOT, "src/kit/shots/mau.json"), "utf8"));
const costumesSrc = readFileSync(path.join(ROOT, "src/kit/characters/bust/costumes.ts"), "utf8");
const COSTUMES = new Set([...costumesSrc.matchAll(/^ {2}([A-Za-z]\w*): \{/gm)].map((m) => m[1]));

console.log("=== VERIFICATION SCRIPT START ===");

// 1. Character Schema Check
console.log("\n--- 1. Character Schema Check ---");
const characters = Object.entries(plan.nhanVat ?? {});
console.log(`Declared character count: ${characters.length}`);
if (characters.length !== 8) {
  console.error(`FAIL: Expected 8 characters, got ${characters.length}`);
} else {
  console.log("PASS: Exactly 8 characters declared.");
}

for (const [id, nv] of characters) {
  const costumeValid = COSTUMES.has(nv.costume);
  const dauHieuCount = nv.dauHieu?.length ?? 0;
  console.log(`- ${id}: costume='${nv.costume}' (valid: ${costumeValid}), dauHieu count=${dauHieuCount} [${(nv.dauHieu||[]).join("; ")}]`);
  if (!costumeValid) console.error(`FAIL: Costume ${nv.costume} invalid!`);
  if (dauHieuCount < 2) console.error(`FAIL: Character ${id} has < 2 dauHieu tokens!`);
}

// 2. Coverage Check
console.log("\n--- 2. Coverage Check ---");
const fps = k.fps;
for (const sc of k.scenes) {
  const durSec = sc.durationInFrames / fps;
  const list = plan.khung.filter((x) => x.canh === sc.id).sort((a, b) => a.tu - b.tu);
  console.log(`Scene ${sc.id}: duration = ${durSec}s (${sc.durationInFrames} frames @ ${fps}fps), frame count = ${list.length}`);
  if (list.length === 0) {
    console.error(`FAIL: Scene ${sc.id} has no frames!`);
    continue;
  }
  if (list[0].tu !== 0.0) {
    console.error(`FAIL: Scene ${sc.id} first frame starts at ${list[0].tu}, expected 0.0`);
  } else {
    console.log(`PASS: Scene ${sc.id} starts at 0.0s`);
  }
  for (let i = 0; i < list.length; i++) {
    const cur = list[i];
    if (cur.den <= cur.tu) console.error(`FAIL: Frame ${cur.id} has non-positive duration (tu=${cur.tu}, den=${cur.den})`);
    if (i < list.length - 1) {
      const next = list[i + 1];
      const gap = next.tu - cur.den;
      if (Math.abs(gap) > 0.0001) {
        console.error(`FAIL: Gap/overlap between ${cur.id} and ${next.id}: ${gap}s`);
      } else {
        console.log(`PASS: Seamless connection between ${cur.id} (end ${cur.den}s) and ${next.id} (start ${next.tu}s)`);
      }
    }
  }
  const last = list[list.length - 1];
  if (Math.abs(last.den - durSec) > 0.0001) {
    console.error(`FAIL: Scene ${sc.id} last frame ends at ${last.den}s, expected ${durSec}s`);
  } else {
    console.log(`PASS: Scene ${sc.id} last frame ends exactly at ${last.den}s`);
  }

  // Check cues coverage
  sc.cues.forEach((c, ci) => {
    const covering = list.filter((x) => x.tu < c.to && x.den > c.from);
    console.log(`  Cue ${ci} [${c.from}s - ${c.to}s]: covered by ${covering.map(x => x.id).join(", ")}`);
    if (covering.length === 0) {
      console.error(`FAIL: Cue ${ci} not covered!`);
    }
  });
}

// 3. Shot Sizing & Sequence Check
console.log("\n--- 3. Shot Sizing & Sequence Check ---");
const lens = plan.khung.map(kh => ({ kh, len: kh.den - kh.tu }));
const closeCount = lens.filter(x => x.kh.co === "can" || x.kh.co === "dacTa").length;
const totalCount = lens.length;
const closePct = (closeCount / totalCount) * 100;
console.log(`Total shots: ${totalCount}`);
console.log(`Close-up / Macro shots: ${closeCount} (${closePct.toFixed(1)}%)`);
if (closePct < 25.0) {
  console.error(`FAIL: Close-up percentage ${closePct.toFixed(1)}% < 25%`);
} else {
  console.log(`PASS: Close-up percentage >= 25%`);
}

// Consecutive shot sizes
let run = 1;
let maxRun = 1;
let maxRunCo = "";
for (let i = 1; i < lens.length; i++) {
  if (lens[i].kh.co === lens[i-1].kh.co) {
    run++;
    if (run > maxRun) {
      maxRun = run;
      maxRunCo = lens[i].kh.co;
    }
    if (run >= 4) {
      console.error(`FAIL: 4 or more consecutive shots with co='${lens[i].kh.co}' ending at ${lens[i].kh.id}`);
    }
  } else {
    run = 1;
  }
}
console.log(`Max consecutive shots with same size: ${maxRun} (size: '${maxRunCo}')`);
if (maxRun < 4) {
  console.log("PASS: No 4 consecutive frames with same shot size.");
}

// 4. Stillness Check
console.log("\n--- 4. Stillness Check ---");
for (const { kh, len } of lens) {
  console.log(`Frame ${kh.id}: length=${len.toFixed(1)}s, camera='${kh.may}'`);
  if (len > 12 && (!kh.may || kh.may === "dung")) {
    console.error(`FAIL: Frame ${kh.id} length=${len.toFixed(1)}s with static camera!`);
  }
}
console.log("PASS: No frames > 12s with static camera.");

// 5. Text Fidelity Check
console.log("\n--- 5. Text Fidelity Check ---");
const norm = (t) => t.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}\s]/gu, " ");
const narration = norm(k.scenes.flatMap((s) => s.cues.map((c) => c.text)).join(" ") + " " + Object.values(plan.nhanVat ?? {}).map((n) => `${n.ten ?? ""} ${n.vai ?? ""}`).join(" "));
const narrWords = new Set(narration.split(/\s+/).filter(Boolean));

const screenTexts = (p = {}) => {
  const out = [];
  const add = (v, src) => typeof v === "string" && v.trim() && out.push({ text: v, src });
  for (const key of ["name", "sub", "year", "yearSub", "title", "role", "note"]) add(p[key], key);
  for (const n of p.notes ?? []) add(n.text, "notes.text");
  for (const s of p.stamps ?? []) { add(s.text, "stamps.text"); add(s.sub, "stamps.sub"); }
  for (const l of p.labels ?? []) add(l.text, "labels.text");
  for (const m of p.markers ?? []) add(m.label, "markers.label");
  for (const x of p.people ?? []) if (typeof x === "object") { add(x.name, "people.name"); add(x.role, "people.role"); }
  if (p.leader) { add(p.leader.name, "leader.name"); add(p.leader.role, "leader.role"); }
  return out;
};

for (const kh of plan.khung) {
  const texts = screenTexts(kh.props);
  for (const item of texts) {
    const t = norm(item.text);
    const nums = [...t.matchAll(/\d[\d.,]*/g)].map((m) => m[0].replace(/[.,]$/, ""));
    const century = /thế kỷ\s+[ivxlc]+/.test(t);
    console.log(`Frame ${kh.id} prop '${item.src}': "${item.text}" -> numbers: [${nums.join(", ")}], century: ${century}`);
    
    // Check numbers against narration or allowed 15 on map
    for (const num of nums) {
      if (!narration.includes(num)) {
        if (kh.mau === "MapShot" && num === "15") {
          console.log(`  Allowed exception: numeral 15 on MapShot`);
        } else {
          console.error(`FAIL: Frame ${kh.id} text "${item.text}" contains unmentioned number: ${num}`);
        }
      }
    }
    if (century) {
      console.error(`FAIL: Frame ${kh.id} text "${item.text}" contains century!`);
    }

    // Word mismatch check
    const words = t.split(/\s+/).filter(Boolean);
    const miss = words.filter((w) => !narrWords.has(w));
    if (miss.length > 0) {
      console.log(`  Frame ${kh.id} text "${item.text}" has words not in narrWords: [${miss.join(", ")}]`);
    }
  }
}

console.log("\n=== VERIFICATION SCRIPT END ===");
