// Đồng bộ skill cho Antigravity: chép .claude/skills/* → .agents/skills/* (Antigravity đọc .agents/skills).
// Nguồn gốc duy nhất là .claude/skills — KHÔNG sửa trực tiếp trong .agents/skills.
// Kiểm tra luôn AGENTS.md < 24 KB (Antigravity cắt bớt file lớn hơn).
//   node scripts/sync-agent-skills.mjs
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, ".claude/skills");
const DST = path.join(ROOT, ".agents/skills");

if (existsSync(DST)) rmSync(DST, { recursive: true, force: true });
mkdirSync(DST, { recursive: true });
const names = readdirSync(SRC).filter((n) => statSync(path.join(SRC, n)).isDirectory());
for (const n of names) cpSync(path.join(SRC, n), path.join(DST, n), { recursive: true });
writeFileSync(path.join(DST, "_TU-DONG-SINH.txt"), "Thư mục này do scripts/sync-agent-skills.mjs sinh ra từ .claude/skills. Sửa ở .claude/skills rồi chạy lại script.\n");

const size = statSync(path.join(ROOT, "AGENTS.md")).size;
console.log(`Đã đồng bộ ${names.length} skill → .agents/skills: ${names.join(", ")}`);
console.log(`AGENTS.md: ${(size / 1024).toFixed(1)} KB ${size > 24 * 1024 ? "⚠ VƯỢT 24 KB — Antigravity sẽ cắt bớt, hãy rút gọn!" : "(ổn, < 24 KB)"}`);
