## 2026-11-04T14:20:36Z
Bạn là worker_m3_kit_reviewer (teamwork_worker) đảm nhiệm vai trò SOÁT KIT (Kit Reviewer) cho video "ba-trieu-khoi-nghia" theo quy trình M3 trong .agents/skills/day-chuyen/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_reviewer\

Yêu cầu gốc: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md
BẠN PHẢI ĐỌC:
- ORIGINAL_REQUEST.md
- AGENTS.md
- src/videos/ba-trieu-khoi-nghia/phan-canh.json (mục kitThieu)
- .agents/skills/day-chuyen/SKILL.md (mục M3 Soát kit)
- scripts/lib/san.mjs (mục SOAT_KIT)

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Nhiệm vụ cụ thể của bạn:
1. Thẩm định trực quan 12 file ảnh của 12 món kit mới trong `out/ba-trieu-khoi-nghia/nhap/kit/*.png` và ảnh ghép `out/ba-trieu-khoi-nghia/nhap/kit-ghep.png`.
   - 5 trang phục: `baTrieu`, `trieuQuocDat`, `lucDan`, `nghiaQuan`, `linhDongNgo`.
   - 4 địa điểm: `nui-nua`, `bo-dien`, `sa-truong-cuu-chan`, `doanh-trai-dong-ngo`.
   - 3 hiện vật: `voi-chien-mot-nga`, `guoc-nga-tram-vang`, `kiem-co-dong-ngo`.
2. Ghi file `out/ba-trieu-khoi-nghia/nhap/soat-kit.json`:
```json
{
  "nguoiLam": "worker_m3_kit_engineer",
  "nguoiSoat": "worker_m3_kit_reviewer",
  "mon": [
    { "id": "baTrieu", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    ...
  ]
}
```
Mỗi khoá trả lời câu hỏi tương ứng trong `SOAT_KIT`: `nhanRa` (nhận ra được nhân vật/địa điểm/hiện vật), `thoiKy` (đúng bối cảnh lịch sử thời Tam Quốc/Đông Ngô năm 248), `tiLe` (tỉ lệ chuẩn), `loi` (không lỗi vẽ). Ghi "dat" nếu đạt hoặc ghi lỗi cụ thể.
Lưu ý: `nguoiLam` và `nguoiSoat` bắt buộc phải là 2 agent khác nhau!

3. Chạy lệnh cổng máy đo:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kit`
   Đảm bảo cổng in ra: `✔ Đạt: kit`.

4. Chạy kiểm tra liên hoàn 4 bước đầu:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien,kit`
   Xác nhận cả 4 bước đều tích xanh.

5. Viết báo cáo nghiệm thu 5 phần vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_reviewer\handoff.md` kèm verbatim output và gửi tin nhắn hoàn thành cho tôi.
