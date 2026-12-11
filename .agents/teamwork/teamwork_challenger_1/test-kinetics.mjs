import { readFileSync } from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const kichbanPath = path.join(rootDir, "src/videos/thu-khung-d/kichban.json");
const phanCanhPath = path.join(rootDir, "src/videos/thu-khung-d/phan-canh.json");

console.log("=== EMPIRICAL CHALLENGER KINETICS & CONTINUITY TEST HARNESS ===");
console.log(`Reading kichban from: ${kichbanPath}`);
console.log(`Reading phan-canh from: ${phanCanhPath}\n`);

const kichban = JSON.parse(readFileSync(kichbanPath, "utf8"));
const phanCanh = JSON.parse(readFileSync(phanCanhPath, "utf8"));

const fps = kichban.fps || 30;
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message, details = "") {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    failedTests++;
    console.error(`  [FAIL] ${message}`);
    if (details) console.error(`         Details: ${details}`);
  }
}

console.log("-----------------------------------------------------------------");
console.log("TEST SUITE 1: Floating Point Continuity & Gap/Overlap Precision");
console.log("-----------------------------------------------------------------");

const scenes = kichban.scenes;
const activeKineticTypes = new Set(["day-vao", "keo-ra", "lia-trai", "lia-phai", "rung"]);

for (const sc of scenes) {
  console.log(`\nAnalyzing Scene: "${sc.id}" (${sc.title})`);
  const sceneShots = phanCanh.khung
    .filter((k) => k.canh === sc.id)
    .sort((a, b) => a.tu - b.tu);

  assert(sceneShots.length > 0, `Scene "${sc.id}" has shots defined`, `Found ${sceneShots.length} shots`);

  if (sceneShots.length === 0) continue;

  // 1.1 Check first shot starts at 0.0
  const firstShot = sceneShots[0];
  const firstTuDiff = Math.abs(firstShot.tu - 0.0);
  assert(
    firstTuDiff <= 0.001,
    `First shot ${firstShot.id} starts at 0.0s (delta: ${firstTuDiff.toFixed(6)}s)`,
    `Expected 0.0, got ${firstShot.tu}`
  );

  // 1.2 Check consecutive shot continuity: |b.tu - a.den| <= 0.001
  for (let i = 0; i < sceneShots.length - 1; i++) {
    const a = sceneShots[i];
    const b = sceneShots[i + 1];
    const gap = Math.abs(b.tu - a.den);
    assert(
      gap <= 0.001,
      `Continuity between ${a.id} (ends ${a.den}s) and ${b.id} (starts ${b.tu}s) delta <= 0.001s (|${b.tu} - ${a.den}| = ${gap.toFixed(6)}s)`,
      `Gap/Overlap: ${b.tu - a.den}s`
    );

    // Frame-level integer check: Math.round(b.tu * fps) === Math.round(a.den * fps)
    const frameAEnd = Math.round(a.den * fps);
    const frameBStart = Math.round(b.tu * fps);
    assert(
      frameAEnd === frameBStart,
      `Frame alignment between ${a.id} [frame ${Math.round(a.tu * fps)}..${frameAEnd}] and ${b.id} [frame ${frameBStart}..${Math.round(b.den * fps)}] exact match`,
      `frameAEnd (${frameAEnd}) !== frameBStart (${frameBStart})`
    );
  }

  // 1.3 Check every shot has den > tu
  for (const shot of sceneShots) {
    const dur = shot.den - shot.tu;
    assert(
      dur > 0,
      `Shot ${shot.id} has positive duration (${dur.toFixed(3)}s: ${shot.tu}s -> ${shot.den}s)`,
      `Duration is non-positive: ${dur}`
    );
  }
}

console.log("\n-----------------------------------------------------------------");
console.log("TEST SUITE 2: Total Scene Duration Matching Down to ms and Frame");
console.log("-----------------------------------------------------------------");

for (const sc of scenes) {
  const sceneShots = phanCanh.khung
    .filter((k) => k.canh === sc.id)
    .sort((a, b) => a.tu - b.tu);

  if (sceneShots.length === 0) continue;

  const expectedFrames = sc.durationInFrames;
  const expectedSeconds = expectedFrames / fps;
  const expectedMs = expectedSeconds * 1000;

  const lastShot = sceneShots[sceneShots.length - 1];
  const actualSeconds = lastShot.den;
  const actualMs = actualSeconds * 1000;
  const actualFrames = Math.round(actualSeconds * fps);

  const msDelta = Math.abs(actualMs - expectedMs);
  const frameDelta = Math.abs(actualFrames - expectedFrames);

  console.log(`\nScene: "${sc.id}"`);
  console.log(`  Expected: ${expectedFrames} frames | ${expectedSeconds.toFixed(3)}s (${expectedMs.toFixed(1)}ms)`);
  console.log(`  Actual:   ${actualFrames} frames | ${actualSeconds.toFixed(3)}s (${actualMs.toFixed(1)}ms)`);

  assert(
    msDelta <= 1.0,
    `Duration in ms matches kichban.json (|${actualMs} - ${expectedMs}| = ${msDelta.toFixed(3)}ms <= 1ms)`,
    `Delta ms: ${msDelta}`
  );

  assert(
    frameDelta === 0,
    `Duration in frames matches kichban.json exact (actual ${actualFrames} === expected ${expectedFrames})`,
    `Delta frames: ${frameDelta}`
  );
}

console.log("\n-----------------------------------------------------------------");
console.log("TEST SUITE 3: Camera Motion Parameters & Kinetics (>6s Rule)");
console.log("-----------------------------------------------------------------");

for (const sc of scenes) {
  const sceneShots = phanCanh.khung
    .filter((k) => k.canh === sc.id)
    .sort((a, b) => a.tu - b.tu);

  console.log(`\nScene "${sc.id}" Camera Kinetics:`);
  for (const shot of sceneShots) {
    const dur = shot.den - shot.tu;
    const may = shot.may;

    // Check active kinetic type
    const hasActiveMotion = activeKineticTypes.has(may);
    assert(
      hasActiveMotion,
      `Shot ${shot.id} (${dur.toFixed(1)}s, mẫu: ${shot.mau}) has active kinetic motion: "${may}"`,
      `Motion "${may}" is not in active kinetic set [${[...activeKineticTypes].join(", ")}]`
    );

    // Check stationary camera rule when duration > 6s
    if (dur > 6.0) {
      const isStationary = !may || may === "dung";
      assert(
        !isStationary,
        `Shot ${shot.id} duration ${dur.toFixed(1)}s > 6.0s is NOT stationary (camera: "${may}")`,
        `Shot has stationary camera on duration > 6s`
      );
    }
  }
}

console.log("\n-----------------------------------------------------------------");
console.log("TEST SUITE 4: Tail Duration Coverage & Dialogue Transition Smoothness");
console.log("-----------------------------------------------------------------");

// Dialogue end times specified in task & verified from kichban.json:
// Scene 1: cue 2 ends at 27.19s, total scene 42.0s. Tail = 14.81s
// Scene 2: cue 2 ends at 28.37s, total scene 44.0s. Tail = 15.63s
const dialogueEndings = {
  "bo-may-nha-nuoc": 27.19,
  "muoi-lam-bo-va-lang-cha": 28.37,
};

for (const sc of scenes) {
  const dialogueEnd = dialogueEndings[sc.id];
  const sceneDur = sc.durationInFrames / fps;
  const tailDuration = sceneDur - dialogueEnd;

  console.log(`\nScene: "${sc.id}" Tail Analysis:`);
  console.log(`  Dialogue ends at: ${dialogueEnd}s`);
  console.log(`  Scene ends at:    ${sceneDur}s`);
  console.log(`  Tail duration:    ${tailDuration.toFixed(2)}s`);

  const sceneShots = phanCanh.khung
    .filter((k) => k.canh === sc.id)
    .sort((a, b) => a.tu - b.tu);

  // Find shots that overlap or occur during the tail period (from dialogueEnd to sceneDur)
  const tailShots = sceneShots.filter((k) => k.den > dialogueEnd);

  assert(
    tailShots.length >= 2,
    `Tail period (${tailDuration.toFixed(2)}s) covered by multiple shots (found ${tailShots.length} shots: ${tailShots.map((s) => s.id).join(", ")})`,
    `Expected at least 2 shots in tail to avoid visual stagnation, found ${tailShots.length}`
  );

  // Verify transition shot covering the dialogue ending
  const transitionShot = sceneShots.find((k) => k.tu <= dialogueEnd && k.den >= dialogueEnd);
  assert(
    transitionShot !== undefined,
    `Shot ${transitionShot?.id} smoothly bridges the dialogue ending point (${transitionShot?.tu}s -> ${transitionShot?.den}s spans ${dialogueEnd}s)`,
    `No shot bridges dialogue end at ${dialogueEnd}s`
  );

  // Check closing shot reaches scene end exactly
  const lastShot = sceneShots[sceneShots.length - 1];
  assert(
    Math.abs(lastShot.den - sceneDur) <= 0.001,
    `Closing shot ${lastShot.id} sustains visual presentation up to scene finish ${sceneDur}s (lastShot.den = ${lastShot.den}s)`,
    `Closing shot ends prematurely at ${lastShot.den}s`
  );

  // Check visual liveliness in tail shots (dynamic elements, faces, walkers, actions)
  for (const shot of tailShots) {
    const p = shot.props || {};
    const hasVisualEvents =
      (p.faces && p.faces.length > 0) ||
      (p.action !== undefined) ||
      (p.walkers && p.walkers.length > 0) ||
      (p.nameAt !== undefined) ||
      (p.people && p.people.some((x) => x.appearAt !== undefined || x.face !== undefined));

    assert(
      hasVisualEvents,
      `Tail shot ${shot.id} (${shot.mau}, ${shot.tu}s-${shot.den}s) contains dynamic visual events (no frozen visuals)`,
      `Shot ${shot.id} lacks visual animation events in props`
    );
  }
}

console.log("\n-----------------------------------------------------------------");
console.log("TEST SUITE 5: Adversarial Boundary & Props Timing Integrity");
console.log("-----------------------------------------------------------------");

for (const shot of phanCanh.khung) {
  const shotDur = shot.den - shot.tu;
  const p = shot.props || {};

  // Check nameAt timing within shot duration
  if (p.nameAt !== undefined) {
    assert(
      p.nameAt >= 0 && p.nameAt < shotDur,
      `Shot ${shot.id}: nameAt (${p.nameAt}s) is within shot duration (${shotDur.toFixed(2)}s)`
    );
  }

  // Check actionAt timing within shot duration
  if (p.actionAt !== undefined) {
    assert(
      p.actionAt >= 0 && p.actionAt < shotDur,
      `Shot ${shot.id}: actionAt (${p.actionAt}s) is within shot duration (${shotDur.toFixed(2)}s)`
    );
  }

  // Check faces timing within shot duration
  if (p.faces && Array.isArray(p.faces)) {
    for (const f of p.faces) {
      assert(
        f.at >= 0 && f.at < shotDur,
        `Shot ${shot.id}: face change at (${f.at}s) is within shot duration (${shotDur.toFixed(2)}s)`
      );
    }
  }

  // Check walkers timing within shot duration
  if (p.walkers && Array.isArray(p.walkers)) {
    for (const w of p.walkers) {
      assert(
        w.at >= 0 && w.at < shotDur,
        `Shot ${shot.id}: walker at (${w.at}s) is within shot duration (${shotDur.toFixed(2)}s)`
      );
    }
  }

  // Check markers timing within shot duration
  if (p.markers && Array.isArray(p.markers)) {
    for (const m of p.markers) {
      assert(
        m.at >= 0 && m.at < shotDur,
        `Shot ${shot.id}: map marker at (${m.at}s) is within shot duration (${shotDur.toFixed(2)}s)`
      );
    }
  }

  // Check people appearAt timing within shot duration
  if (p.people && Array.isArray(p.people)) {
    for (const pe of p.people) {
      if (pe.appearAt !== undefined) {
        assert(
          pe.appearAt >= 0 && pe.appearAt < shotDur,
          `Shot ${shot.id}: card person (${pe.who || pe.name}) appearAt (${pe.appearAt}s) is within shot duration (${shotDur.toFixed(2)}s)`
        );
      }
    }
  }
}

console.log("\n=================================================================");
console.log(`SUMMARY: Total Tests: ${totalTests} | Passed: ${passedTests} | Failed: ${failedTests}`);
console.log(`VERDICT: ${failedTests === 0 ? "PASSED (APPROVE)" : "FAILED (REQUEST_CHANGES)"}`);
console.log("=================================================================");

if (failedTests > 0) {
  process.exit(1);
}
