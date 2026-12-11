// Tra cứu & trích icon từ các bộ Iconify ĐÃ DUYỆT GIẤY PHÉP vào src/kit/props/icons.generated.json
//   node scripts/icons.mjs search rong dragon      → tìm theo từ khoá (tiếng Anh)
//   node scripts/icons.mjs add fluent-emoji-flat:dragon noto:tiger game-icons:crossed-swords
//   node scripts/icons.mjs list                     → icon đã có trong dự án
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

// Chỉ các bộ này được phép (giấy phép cho video kiếm tiền). Muốn thêm bộ: kiểm tra info.json → license.spdx.
export const SETS = {
  "fluent-emoji-flat": { license: "MIT", credit: null },
  noto: { license: "Apache-2.0", credit: null },
  "game-icons": { license: "CC-BY-3.0", credit: "Icons by game-icons.net contributors (CC BY 3.0) — https://game-icons.net" },
};
const OUT = new URL("../src/kit/props/icons.generated.json", import.meta.url);
const load = (set) => require(`@iconify-json/${set}/icons.json`);
const db = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "search") {
  for (const set of Object.keys(SETS)) {
    const names = Object.keys(load(set).icons).filter((n) => args.some((a) => n.includes(a.toLowerCase())));
    if (names.length) console.log(`\n[${set}] (${SETS[set].license}) ${names.length} kết quả:\n  ` + names.slice(0, 60).join("  "));
  }
} else if (cmd === "add") {
  for (const ref of args) {
    const [set, name] = ref.split(":");
    if (!SETS[set]) throw new Error(`Bộ "${set}" chưa được duyệt giấy phép. Bộ hợp lệ: ${Object.keys(SETS).join(", ")}`);
    const data = load(set);
    const icon = data.icons[name] ?? (data.aliases?.[name] && data.icons[data.aliases[name].parent]);
    if (!icon) throw new Error(`Không thấy ${ref}`);
    db[ref] = { body: icon.body, width: icon.width ?? data.width ?? 16, height: icon.height ?? data.height ?? 16, license: SETS[set].license, credit: SETS[set].credit };
    console.log("+", ref);
  }
  writeFileSync(OUT, JSON.stringify(db, null, 1));
} else if (cmd === "list") {
  console.log(Object.keys(db).join("\n") || "(trống)");
} else {
  console.log("Dùng: search <từ khoá...> | add <bo:ten...> | list");
}
