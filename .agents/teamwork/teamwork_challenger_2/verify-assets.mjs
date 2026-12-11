// verify-assets.mjs
// Adversarial verification harness for assets, costumes, places, timing offsets, and map bounds
// Target: src/videos/thu-khung-d/phan-canh.json

import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../../..");

const PLAN_PATH = path.join(ROOT, "src/videos/thu-khung-d/phan-canh.json");
const KICHBAN_PATH = path.join(ROOT, "src/videos/thu-khung-d/kichban.json");
const MAU_PATH = path.join(ROOT, "src/kit/shots/mau.json");
const COSTUMES_PATH = path.join(ROOT, "src/kit/characters/bust/costumes.ts");

console.log("================================================================================");
console.log("       EMPIRICAL ASSET, COSTUME, PLACE & TIMING VERIFICATION HARNESS            ");
console.log("================================================================================");

// Load primary files
const plan = JSON.parse(readFileSync(PLAN_PATH, "utf8"));
const kichban = JSON.parse(readFileSync(KICHBAN_PATH, "utf8"));
const mau = JSON.parse(readFileSync(MAU_PATH, "utf8"));
const costumesSrc = readFileSync(COSTUMES_PATH, "utf8");

// Parse COSTUMES from costumes.ts
const COSTUMES = new Set([...costumesSrc.matchAll(/^ {2}([A-Za-z]\w*): \{/gm)].map((m) => m[1]));
const PLACES = new Set(mau.places);
const SHOT_TYPES = mau.shots;

// Known valid FaceType options from react-peeps
const VALID_FACES = new Set([
  "Angry", "Awe", "Blank", "Calm", "CalmNM", "Cheeky", "CheersNM",
  "Concerned", "ConcernedFear", "Contempt", "Cute", "Cyclops", "Driven",
  "EatingHappy", "Explaining", "EyesClosed", "Fear", "Hectic",
  "LoveGrin", "LoveGrinTeeth", "Monster", "OldAged", "Rage", "Serious",
  "Smile", "SmileBig", "SmileLol", "SmileNM", "SmileTeeth", "Solemn",
  "Suspicious", "Tired", "VeryAngry"
]);

const VALID_ACTIONS = new Set(["dung", "reo", "cui", "gioTay"]);
const VALID_CAM_MOVES = new Set(["dung", "day-vao", "keo-ra", "lia-trai", "lia-phai", "rung"]);

export function runVerification(targetPlan, options = { silent: false }) {
  const errors = [];
  const warnings = [];
  const log = (msg) => { if (!options.silent) console.log(msg); };

  const declaredCharacters = targetPlan.nhanVat ?? {};
  const declaredPlaces = targetPlan.diaDiem ?? {};
  const shots = targetPlan.khung ?? [];

  // --------------------------------------------------------------------------
  // Check 1: Character declarations & Costumes
  // --------------------------------------------------------------------------
  log("\n--- [CHECK 1] Character Declarations & Costumes in costumes.ts ---");
  for (const [charId, charDef] of Object.entries(declaredCharacters)) {
    if (!charDef.costume) {
      errors.push(`Character '${charId}' has no 'costume' field.`);
    } else if (!COSTUMES.has(charDef.costume)) {
      errors.push(`Character '${charId}' declares costume '${charDef.costume}' which does NOT exist in costumes.ts.`);
    } else {
      log(`  ✔ Character '${charId}': costume='${charDef.costume}' (verified in costumes.ts)`);
    }

    if (!charDef.ten || typeof charDef.ten !== "string") {
      errors.push(`Character '${charId}' has missing or non-string 'ten'.`);
    }
    if (!charDef.vai || typeof charDef.vai !== "string") {
      errors.push(`Character '${charId}' has missing or non-string 'vai'.`);
    }
    if (!Array.isArray(charDef.dauHieu) || charDef.dauHieu.length < 2) {
      warnings.push(`Character '${charId}' should have at least 2 identification features (dauHieu).`);
    }
  }

  // --------------------------------------------------------------------------
  // Check 2: Character references in every shot
  // --------------------------------------------------------------------------
  log("\n--- [CHECK 2] Shot Character References Resolution ---");
  const referencedChars = new Set();

  shots.forEach((kh) => {
    const shotId = kh.id;
    const p = kh.props ?? {};

    // kh.nhanVat (if present)
    if (Array.isArray(kh.nhanVat)) {
      kh.nhanVat.forEach((nv) => {
        const id = typeof nv === "string" ? nv : nv.id;
        referencedChars.add(id);
        if (!declaredCharacters[id]) {
          errors.push(`Shot ${shotId}: references undeclared character '${id}' in kh.nhanVat.`);
        }
      });
    }

    // props.who (Portrait)
    if (p.who) {
      referencedChars.add(p.who);
      if (!declaredCharacters[p.who]) {
        errors.push(`Shot ${shotId} (Portrait): references undeclared character '${p.who}' in props.who.`);
      } else {
        log(`  ✔ Shot ${shotId} (Portrait): props.who='${p.who}' declared.`);
      }
    }

    // props.leader.who (Crowd)
    if (p.leader && p.leader.who) {
      referencedChars.add(p.leader.who);
      if (!declaredCharacters[p.leader.who]) {
        errors.push(`Shot ${shotId} (Crowd): references undeclared leader '${p.leader.who}' in props.leader.who.`);
      } else {
        log(`  ✔ Shot ${shotId} (Crowd): props.leader.who='${p.leader.who}' declared.`);
      }
    }

    // props.people (Crowd: string[] or Cards: object[])
    if (Array.isArray(p.people)) {
      p.people.forEach((item, idx) => {
        if (typeof item === "string") {
          referencedChars.add(item);
          if (!declaredCharacters[item]) {
            errors.push(`Shot ${shotId} (Crowd): references undeclared character '${item}' in props.people[${idx}].`);
          } else {
            log(`  ✔ Shot ${shotId} (Crowd): props.people[${idx}]='${item}' declared.`);
          }
        } else if (item && typeof item === "object") {
          if (item.who) {
            referencedChars.add(item.who);
            if (!declaredCharacters[item.who]) {
              errors.push(`Shot ${shotId} (Cards): references undeclared character '${item.who}' in props.people[${idx}].who.`);
            } else {
              log(`  ✔ Shot ${shotId} (Cards): props.people[${idx}].who='${item.who}' declared.`);
            }
          } else {
            errors.push(`Shot ${shotId} (Cards): props.people[${idx}] missing 'who'.`);
          }
        }
      });
    }

    // props.others (Portrait)
    if (Array.isArray(p.others)) {
      p.others.forEach((item, idx) => {
        if (item && item.who) {
          referencedChars.add(item.who);
          if (!declaredCharacters[item.who]) {
            errors.push(`Shot ${shotId} (Portrait): references undeclared character '${item.who}' in props.others[${idx}].who.`);
          } else {
            log(`  ✔ Shot ${shotId} (Portrait): props.others[${idx}].who='${item.who}' declared.`);
          }
        } else {
          errors.push(`Shot ${shotId} (Portrait): props.others[${idx}] missing 'who'.`);
        }
      });
    }

    // props.walkers (Establishing)
    if (Array.isArray(p.walkers)) {
      p.walkers.forEach((item, idx) => {
        if (item && item.who) {
          referencedChars.add(item.who);
          if (!declaredCharacters[item.who]) {
            errors.push(`Shot ${shotId} (Establishing): references undeclared character '${item.who}' in props.walkers[${idx}].who.`);
          } else {
            log(`  ✔ Shot ${shotId} (Establishing): props.walkers[${idx}].who='${item.who}' declared.`);
          }
        } else {
          errors.push(`Shot ${shotId} (Establishing): props.walkers[${idx}] missing 'who'.`);
        }
      });
    }
  });

  // Check for declared characters that are never used
  for (const charId of Object.keys(declaredCharacters)) {
    if (!referencedChars.has(charId)) {
      warnings.push(`Character '${charId}' is declared in nhanVat but never referenced in any shot.`);
    }
  }

  // --------------------------------------------------------------------------
  // Check 3: Places Declarations & References
  // --------------------------------------------------------------------------
  log("\n--- [CHECK 3] Place Declarations in mau.json & Shot Usage ---");
  const referencedPlaces = new Set();

  for (const [placeId, placeDef] of Object.entries(declaredPlaces)) {
    if (!placeDef.place) {
      errors.push(`diaDiem '${placeId}' is missing 'place' attribute.`);
    } else if (!PLACES.has(placeDef.place)) {
      errors.push(`diaDiem '${placeId}' declares place '${placeDef.place}' which does NOT exist in MAU.places (${[...PLACES].join(", ")}).`);
    } else {
      log(`  ✔ diaDiem '${placeId}': place='${placeDef.place}' exists in mau.json.`);
    }
  }

  shots.forEach((kh) => {
    const shotId = kh.id;
    const p = kh.props ?? {};

    if (kh.diaDiem) {
      referencedPlaces.add(kh.diaDiem);
      if (!declaredPlaces[kh.diaDiem]) {
        errors.push(`Shot ${shotId}: references undeclared diaDiem '${kh.diaDiem}'.`);
      } else {
        const expectedPlace = declaredPlaces[kh.diaDiem].place;
        if (p.place && p.place !== expectedPlace) {
          errors.push(`Shot ${shotId}: props.place '${p.place}' conflicts with diaDiem.${kh.diaDiem}.place '${expectedPlace}'.`);
        }
      }
    }

    if (p.place) {
      if (!PLACES.has(p.place)) {
        errors.push(`Shot ${shotId}: props.place '${p.place}' does NOT exist in MAU.places.`);
      }
    }
  });

  // --------------------------------------------------------------------------
  // Check 4: Relative Timing Offsets (0 <= at <= duration)
  // --------------------------------------------------------------------------
  log("\n--- [CHECK 4] Relative Timing Offsets in Frames ---");
  shots.forEach((kh) => {
    const shotId = kh.id;
    const p = kh.props ?? {};
    const dur = kh.den - kh.tu;

    if (dur <= 0) {
      errors.push(`Shot ${shotId}: invalid duration ${dur}s (tu=${kh.tu}, den=${kh.den}).`);
      return;
    }

    // Helper for timing check
    const checkOffset = (propName, val, contextDesc = "") => {
      if (val === undefined || val === null) return;
      if (typeof val !== "number" || Number.isNaN(val)) {
        errors.push(`Shot ${shotId}: ${propName}${contextDesc} must be a number, got ${typeof val} (${val}).`);
        return;
      }
      if (val < 0) {
        errors.push(`Shot ${shotId}: ${propName}${contextDesc} is negative (${val}s). Must be >= 0.`);
      } else if (val > dur) {
        errors.push(`Shot ${shotId}: ${propName}${contextDesc} (${val}s) exceeds shot duration (${dur.toFixed(2)}s).`);
      } else {
        log(`  ✔ Shot ${shotId}: ${propName}${contextDesc} = ${val}s in [0, ${dur.toFixed(2)}s]`);
      }
    };

    checkOffset("props.nameAt", p.nameAt);
    checkOffset("props.actionAt", p.actionAt);
    checkOffset("props.raiseAt", p.raiseAt);
    checkOffset("props.fallAt", p.fallAt);

    // props.walkers[].at
    if (Array.isArray(p.walkers)) {
      p.walkers.forEach((w, idx) => {
        checkOffset(`props.walkers[${idx}].at`, w.at, ` (walker '${w.who}')`);
      });
    }

    // props.faces[].at
    if (Array.isArray(p.faces)) {
      p.faces.forEach((f, idx) => {
        checkOffset(`props.faces[${idx}].at`, f.at, ` (face '${f.face}')`);
        if (!VALID_FACES.has(f.face)) {
          errors.push(`Shot ${shotId}: invalid face type '${f.face}' in props.faces[${idx}].`);
        }
      });
    }

    // props.people[].appearAt (Cards)
    if (Array.isArray(p.people)) {
      p.people.forEach((item, idx) => {
        if (typeof item === "object" && item !== null) {
          checkOffset(`props.people[${idx}].appearAt`, item.appearAt, ` (card '${item.who}')`);
          checkOffset(`props.people[${idx}].fallAt`, item.fallAt, ` (card '${item.who}')`);
          checkOffset(`props.people[${idx}].raiseAt`, item.raiseAt, ` (card '${item.who}')`);
          if (item.face && !VALID_FACES.has(item.face)) {
            errors.push(`Shot ${shotId}: invalid face type '${item.face}' in props.people[${idx}].face.`);
          }
        }
      });
    }

    // props.markers[].at (MapShot)
    if (Array.isArray(p.markers)) {
      let prevAt = -1;
      p.markers.forEach((m, idx) => {
        checkOffset(`props.markers[${idx}].at`, m.at, ` (marker '${m.label}')`);
        if (typeof m.at === "number") {
          if (m.at < prevAt) {
            warnings.push(`Shot ${shotId}: markers timing is not non-decreasing at index ${idx} ('${m.label}' at ${m.at}s < ${prevAt}s).`);
          }
          prevAt = m.at;
        }
      });
    }

    // props.labels[].at (MapShot)
    if (Array.isArray(p.labels)) {
      p.labels.forEach((l, idx) => {
        checkOffset(`props.labels[${idx}].at`, l.at, ` (label '${l.text}')`);
      });
    }

    // props.stamps[].at
    if (Array.isArray(p.stamps)) {
      p.stamps.forEach((s, idx) => {
        checkOffset(`props.stamps[${idx}].at`, s.at, ` (stamp '${s.text}')`);
      });
    }

    // props.notes[].at
    if (Array.isArray(p.notes)) {
      p.notes.forEach((n, idx) => {
        checkOffset(`props.notes[${idx}].at`, n.at, ` (note '${n.text}')`);
      });
    }
  });

  // --------------------------------------------------------------------------
  // Check 5: Geographic Bounds & MapShot Verification
  // --------------------------------------------------------------------------
  log("\n--- [CHECK 5] Geographic Bounding Box & Markers for Ancient Vietnam ---");
  const mapShots = shots.filter((kh) => kh.mau === "MapShot");

  if (mapShots.length === 0) {
    warnings.push("No MapShot frame found in plan.");
  }

  // Bounds for ancient Vietnam (Văn Lang: Red River Delta & North Central Vietnam)
  // Longitude roughly 102.0 to 110.0 E, Latitude roughly 16.5 to 24.5 N
  const VN_ANCIENT_GEO_LIMITS = {
    minLon: 102.0,
    maxLon: 110.0,
    minLat: 16.5,
    maxLat: 24.5,
  };

  mapShots.forEach((kh) => {
    const shotId = kh.id;
    const p = kh.props ?? {};
    const bbox = p.bbox;

    if (!Array.isArray(bbox) || bbox.length !== 2 || !Array.isArray(bbox[0]) || !Array.isArray(bbox[1])) {
      errors.push(`Shot ${shotId} (MapShot): props.bbox must be a 2x2 coordinate array [[wLon, sLat], [eLon, nLat]].`);
      return;
    }

    const [[wLon, sLat], [eLon, nLat]] = bbox;

    if ([wLon, sLat, eLon, nLat].some((c) => typeof c !== "number" || Number.isNaN(c))) {
      errors.push(`Shot ${shotId} (MapShot): bbox coordinates must be numbers, got ${JSON.stringify(bbox)}.`);
      return;
    }

    if (wLon >= eLon) {
      errors.push(`Shot ${shotId} (MapShot): West longitude (${wLon}) must be < East longitude (${eLon}).`);
    }
    if (sLat >= nLat) {
      errors.push(`Shot ${shotId} (MapShot): South latitude (${sLat}) must be < North latitude (${nLat}).`);
    }

    // Check if bbox is within reasonable bounds of Northern & North-Central Vietnam
    if (wLon < VN_ANCIENT_GEO_LIMITS.minLon || eLon > VN_ANCIENT_GEO_LIMITS.maxLon ||
        sLat < VN_ANCIENT_GEO_LIMITS.minLat || nLat > VN_ANCIENT_GEO_LIMITS.maxLat) {
      warnings.push(`Shot ${shotId} (MapShot): bbox ${JSON.stringify(bbox)} extends beyond typical ancient Vietnam bounds [102-110°E, 16.5-24.5°N].`);
    } else {
      log(`  ✔ Shot ${shotId} (MapShot): bbox ${JSON.stringify(bbox)} fits well within Northern/North-Central Vietnam.`);
    }

    // Check markers inside bbox
    if (Array.isArray(p.markers)) {
      p.markers.forEach((m, idx) => {
        if (!Array.isArray(m.lonlat) || m.lonlat.length !== 2) {
          errors.push(`Shot ${shotId}: marker[${idx}] lonlat must be [lon, lat], got ${JSON.stringify(m.lonlat)}.`);
          return;
        }
        const [lon, lat] = m.lonlat;
        if (typeof lon !== "number" || typeof lat !== "number") {
          errors.push(`Shot ${shotId}: marker[${idx}] coordinates must be numbers.`);
          return;
        }

        if (lon < wLon || lon > eLon || lat < sLat || lat > nLat) {
          errors.push(`Shot ${shotId}: marker '${m.label}' [${lon}, ${lat}] is OUTSIDE bbox [[${wLon}, ${sLat}], [${eLon}, ${nLat}]].`);
        } else {
          log(`  ✔ Marker '${m.label}' [lon=${lon}, lat=${lat}]: strictly enclosed in bbox.`);
        }
      });
    }
  });

  // --------------------------------------------------------------------------
  // Check 6: Crowd actions and camera moves
  // --------------------------------------------------------------------------
  shots.forEach((kh) => {
    const shotId = kh.id;
    if (kh.may && !VALID_CAM_MOVES.has(kh.may)) {
      errors.push(`Shot ${shotId}: invalid camera move '${kh.may}'. Allowed: ${[...VALID_CAM_MOVES].join(", ")}`);
    }
    if (kh.mau === "Crowd" && kh.props?.action) {
      if (!VALID_ACTIONS.has(kh.props.action)) {
        errors.push(`Shot ${shotId} (Crowd): invalid action '${kh.props.action}'. Allowed: ${[...VALID_ACTIONS].join(", ")}`);
      }
    }
  });

  // --------------------------------------------------------------------------
  // Check 7: Card Slots Collision
  // --------------------------------------------------------------------------
  shots.filter((kh) => kh.mau === "Cards").forEach((kh) => {
    const shotId = kh.id;
    const slotsUsed = new Set();
    const people = kh.props?.people ?? [];
    people.forEach((p, idx) => {
      if (p.slot !== 0 && p.slot !== 1 && p.slot !== 2) {
        errors.push(`Shot ${shotId} (Cards): person[${idx}] slot '${p.slot}' is invalid (must be 0, 1, or 2).`);
      } else {
        if (slotsUsed.has(p.slot)) {
          warnings.push(`Shot ${shotId} (Cards): multiple cards share slot ${p.slot}.`);
        }
        slotsUsed.add(p.slot);
      }
    });
  });

  return { errors, warnings };
}

// Execute on real plan
console.log("\nExecuting verification on REAL PLAN: src/videos/thu-khung-d/phan-canh.json");
const realResult = runVerification(plan);

console.log("\n================================================================================");
console.log(`REAL PLAN RESULT: ${realResult.errors.length} ERRORS, ${realResult.warnings.length} WARNINGS`);
console.log("================================================================================");

if (realResult.errors.length > 0) {
  console.log("ERRORS FOUND:");
  realResult.errors.forEach((e) => console.log(`  ✖ ${e}`));
} else {
  console.log("✔ ALL MANDATORY ASSET, COSTUME, PLACE, TIMING, AND MAP CHECKS PASSED!");
}

if (realResult.warnings.length > 0) {
  console.log("WARNINGS:");
  realResult.warnings.forEach((w) => console.log(`  ⚠ ${w}`));
}

// --------------------------------------------------------------------------
// Adversarial Self-Test / Mutation Probes
// --------------------------------------------------------------------------
console.log("\n================================================================================");
console.log("       ADVERSARIAL MUTATION TESTING (VERIFYING THE VERIFIER)                    ");
console.log("================================================================================");

const mutationTests = [
  {
    name: "Mutate costume to non-existent costume 'nonExistentCostume123'",
    fn: (p) => {
      p.nhanVat.hungVuong.costume = "nonExistentCostume123";
    },
    expectErrorMatch: /costumes\.ts/
  },
  {
    name: "Mutate shot props.who to undeclared character 'ghostCharacter'",
    fn: (p) => {
      p.khung[2].props.who = "ghostCharacter";
    },
    expectErrorMatch: /ghostCharacter/
  },
  {
    name: "Mutate shot props.place to invalid place 'sao-hoa'",
    fn: (p) => {
      p.khung[0].props.place = "sao-hoa";
    },
    expectErrorMatch: /MAU\.places/
  },
  {
    name: "Mutate timing offset appearAt to 999.0s (exceeds frame duration)",
    fn: (p) => {
      p.khung[3].props.people[0].appearAt = 999.0;
    },
    expectErrorMatch: /exceeds shot duration/
  },
  {
    name: "Mutate timing offset nameAt to negative value (-2.5s)",
    fn: (p) => {
      p.khung[2].props.nameAt = -2.5;
    },
    expectErrorMatch: /is negative/
  },
  {
    name: "Mutate MapShot marker coordinate outside bbox",
    fn: (p) => {
      const mapShot = p.khung.find((k) => k.mau === "MapShot");
      mapShot.props.markers[0].lonlat = [120.0, 30.0]; // Off in China/Pacific
    },
    expectErrorMatch: /OUTSIDE bbox/
  },
  {
    name: "Mutate MapShot bbox to inverted coordinates (East < West)",
    fn: (p) => {
      const mapShot = p.khung.find((k) => k.mau === "MapShot");
      mapShot.props.bbox = [[108.5, 17.5], [103.5, 23.0]];
    },
    expectErrorMatch: /West longitude .* must be < East longitude/
  }
];

let mutationsPassed = 0;
mutationTests.forEach((t, i) => {
  const clone = JSON.parse(JSON.stringify(plan));
  t.fn(clone);
  const res = runVerification(clone, { silent: true });
  const matched = res.errors.some((e) => t.expectErrorMatch.test(e));
  if (matched) {
    console.log(`  ✔ Mutation Test ${i + 1} PASSED: [${t.name}] correctly caught by verifier.`);
    mutationsPassed++;
  } else {
    console.error(`  ✖ Mutation Test ${i + 1} FAILED: [${t.name}] was NOT caught! Errors were:`, res.errors);
  }
});

console.log(`\nMutation Harness Result: ${mutationsPassed}/${mutationTests.length} tests passed.`);

if (realResult.errors.length === 0 && mutationsPassed === mutationTests.length) {
  console.log("\n>>> FINAL VERDICT: APPROVE <<<");
  process.exit(0);
} else {
  console.log("\n>>> FINAL VERDICT: REQUEST_CHANGES <<<");
  process.exit(1);
}
