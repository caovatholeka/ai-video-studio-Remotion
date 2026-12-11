// Kho font Google CÓ bộ dấu tiếng Việt (đã kiểm bằng scripts/check-font.mjs). Tất cả giấy phép OFL — không cần ghi nguồn.
// Dùng: font("horror") → trả về fontFamily; chỉ font nào được gọi mới được tải.
// Thêm font: chạy `node scripts/check-font.mjs TenFont` → nếu ✔ thì import loadFont và thêm 1 dòng vào LOADERS.
import { loadFont as beVietnamPro } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as patrickHand } from "@remotion/google-fonts/PatrickHand";
import { loadFont as playfairDisplay } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as grenzeGotisch } from "@remotion/google-fonts/GrenzeGotisch";
import { loadFont as pottaOne } from "@remotion/google-fonts/PottaOne";
import { loadFont as bangers } from "@remotion/google-fonts/Bangers";
import { loadFont as chakraPetch } from "@remotion/google-fonts/ChakraPetch";
import { loadFont as baloo2 } from "@remotion/google-fonts/Baloo2";
import { loadFont as ebGaramond } from "@remotion/google-fonts/EBGaramond";
import { loadFont as oswald } from "@remotion/google-fonts/Oswald";
import { loadFont as pangolin } from "@remotion/google-fonts/Pangolin";
import { loadFont as charm } from "@remotion/google-fonts/Charm";

type Loader = () => string;
const VI = ["vietnamese", "latin"] as any;
const w = (...ws: string[]) => ws as any;

const LOADERS: Record<string, Loader> = {
  body: () => beVietnamPro("normal", { weights: w("500", "700", "800"), subsets: VI }).fontFamily, // phụ đề, giải thích, tin tức
  comic: () => patrickHand("normal", { weights: w("400"), subsets: VI }).fontFamily, // bong bóng thoại
  title: () => playfairDisplay("normal", { weights: w("700", "900"), subsets: VI }).fontFamily, // tiêu đề lịch sử sang trọng
  serif: () => ebGaramond("normal", { weights: w("500", "700"), subsets: VI }).fontFamily, // lời dẫn cổ điển
  horror: () => grenzeGotisch("normal", { weights: w("700", "900"), subsets: VI }).fontFamily, // kinh dị, gothic
  fantasy: () => pottaOne("normal", { weights: w("400"), subsets: VI }).fontFamily, // kiếm hiệp, cổ tích phương Đông
  calligraphy: () => charm("normal", { weights: w("700"), subsets: VI }).fontFamily, // thư pháp mềm, cổ tích
  comicTitle: () => bangers("normal", { weights: w("400"), subsets: VI }).fontFamily, // tiêu đề hài, hành động, chữ tượng thanh
  scifi: () => chakraPetch("normal", { weights: w("600", "700"), subsets: VI }).fontFamily, // viễn tưởng, công nghệ
  kids: () => baloo2("normal", { weights: w("700", "800"), subsets: VI }).fontFamily, // thiếu nhi, tròn trịa
  headline: () => oswald("normal", { weights: w("600", "700"), subsets: VI }).fontFamily, // top 10, tin tức, tiêu đề hẹp
  hand: () => pangolin("normal", { weights: w("400"), subsets: VI }).fontFamily, // chữ viết tay, nhật ký
};

const cache: Record<string, string> = {};
export type FontName = keyof typeof LOADERS;
export const font = (name: FontName | string): string => {
  if (!cache[name]) {
    const loader = LOADERS[name];
    if (!loader) throw new Error(`Font "${name}" chưa đăng ký trong kit/core/fonts.ts. Có: ${Object.keys(LOADERS).join(", ")}`);
    cache[name] = loader();
  }
  return cache[name];
};
export const FONT_NAMES = Object.keys(LOADERS);
