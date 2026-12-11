// SỔ ĐĂNG KÝ VIDEO. Mỗi video = 1 thư mục trong src/videos/<slug>/ có index.tsx export default { slug, component, durationInFrames, kichban }.
// `npm run new -- <slug>` tự thêm dòng import ở đây.
import bachDang from "./bach-dang";
import thanhGioong from "./thanh-gioong";
import thanhGioongV2 from "./thanh-gioong-v2";
import jackTheRipper from "./jack-the-ripper";
import vn4000NamTap1 from "./vn-4000-nam-tap-1";
import vn4000NamTap2 from "./vn-4000-nam-tap-2";
import roiXuongDayDaiDuong from "./roi-xuong-day-dai-duong";
import thuKhungA from "./thu-khung-a";
import thuKhungB from "./thu-khung-b";
import thuKhungC from "./thu-khung-c";
import thuKhungR from "./thu-khung-r";
import thuKhungD from "./thu-khung-d";
import bacThuocKhoiDau from "./bac-thuoc-khoi-dau";
import haiBaTrung from "./hai-ba-trung";
import baTrieuKhoiNghia from "./ba-trieu-khoi-nghia";
import aiVanXuanAiTap01Dai from "./ai-van-xuan-ai-tap-01-dai";
import aiVanXuanAiTap01Short1 from "./ai-van-xuan-ai-tap-01-short-1";
import aiVanXuanAiTap01Short2 from "./ai-van-xuan-ai-tap-01-short-2";
import aiVanXuanAiTap01Short3 from "./ai-van-xuan-ai-tap-01-short-3";
import romanSlave117 from "./roman-slave-117";
import solarOdyssey001 from "./solar-odyssey-001";
import aiVeyotraBlackHole001Tap01Dai from "./ai-veyotra-black-hole-001-tap-01-dai";

import aiVeyotraExoplanetsEp01Tap01Dai from "./ai-veyotra-exoplanets-ep01-tap-01-dai";

export const VIDEOS = [bachDang, thanhGioong, thanhGioongV2, jackTheRipper, vn4000NamTap1, vn4000NamTap2, roiXuongDayDaiDuong, thuKhungA, thuKhungB, thuKhungC, thuKhungR, thuKhungD, bacThuocKhoiDau, haiBaTrung, baTrieuKhoiNghia, aiVanXuanAiTap01Dai, aiVanXuanAiTap01Short1, aiVanXuanAiTap01Short2, aiVanXuanAiTap01Short3, romanSlave117, solarOdyssey001, aiVeyotraBlackHole001Tap01Dai, aiVeyotraExoplanetsEp01Tap01Dai];
