// Kho riêng cho agent tạo ảnh/video: chỉ các tài khoản KHÁC muse-acc1.
// Không gọi Muse; chỉ sao chép phiên đăng nhập vào kho biệt lập.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT } from '../paths.mjs';

const source = path.resolve(ROOT, '..', 'tools', 'muse2api', 'data', 'accounts.json');
const home = path.join(process.env.LOCALAPPDATA || os.homedir(), 'video-studio', 'muse-gen-only');
if (!existsSync(source)) throw new Error(`Không thấy kho muse2api chính: ${source}`);
const accounts = JSON.parse(readFileSync(source, 'utf8'));
const selected = accounts.filter((a) => a.label !== 'muse-acc1' && a.enabled !== false && a.cookies?.hatch_sess);
if (!selected.length) throw new Error('Không có tài khoản Muse khác acc1 còn phiên hợp lệ.');
mkdirSync(path.join(home, 'data'), {recursive:true});
writeFileSync(path.join(home, 'data', 'accounts.json'), JSON.stringify(selected,null,2), {encoding:'utf8',mode:0o600});
console.log(`Đã chuẩn bị kho tạo ảnh/video riêng: ${selected.length} tài khoản, không có muse-acc1.`);
