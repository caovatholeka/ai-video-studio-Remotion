// Kiểm tra font Google có bộ dấu tiếng Việt không, có những weight nào.
//   node scripts/check-font.mjs Bangers ChakraPetch Baloo2
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
for (const n of process.argv.slice(2)) {
  try {
    const info = require(`@remotion/google-fonts/${n}`).getInfo();
    const styles = Object.keys(info.fonts);
    const weights = Object.keys(info.fonts[styles[0]]);
    const vi = Boolean(info.unicodeRanges.vietnamese);
    console.log(`${vi ? "✔" : "✘"} ${n.padEnd(18)} tiếng Việt: ${vi ? "CÓ" : "KHÔNG"} | styles: ${styles.join(",")} | weights: ${weights.join(",")}`);
  } catch {
    console.log(`? ${n.padEnd(18)} không có trong @remotion/google-fonts (kiểm tra tên viết liền, vd "BeVietnamPro")`);
  }
}
