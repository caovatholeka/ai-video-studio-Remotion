## 2026-11-04T14:36:20Z
Bạn là worker_m3_kit_reviewer_2 (teamwork_worker) thay thế worker trước bị gián đoạn kết nối mạng, đảm nhiệm vai trò SOÁT KIT (Kit Reviewer) cho video "ba-trieu-khoi-nghia" theo quy trình M3 trong .agents/skills/day-chuyen/SKILL.md.

Working directory của bạn: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_reviewer_2\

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
  "nguoiSoat": "worker_m3_kit_reviewer_2",
  "mon": [
    { "id": "baTrieu", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "trieuQuocDat", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "lucDan", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "nghiaQuan", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "linhDongNgo", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "nui-nua", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "bo-dien", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "sa-truong-cuu-chan", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "doanh-trai-dong-ngo", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "voi-chien-mot-nga", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "guoc-nga-tram-vang", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" },
    { "id": "kiem-co-dong-ngo", "nhanRa": "dat", "thoiKy": "dat", "tiLe": "dat", "loi": "dat" }
  ]
}
```
Lưu ý: `nguoiLam` ("worker_m3_kit_engineer") và `nguoiSoat` ("worker_m3_kit_reviewer_2") bắt buộc phải khác nhau!

3. Chạy lệnh cổng máy đo:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kit`
   Đảm bảo cổng in ra: `✔ Đạt: kit`.

4. Chạy kiểm tra liên hoàn 4 bước đầu:
   `npm run kiem-video -- ba-trieu-khoi-nghia --buoc=kich-ban,giong,nhan-dien,kit`
   Xác nhận cả 4 bước đều tích xanh.

5. Viết báo cáo nghiệm thu 5 phần vào `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_kit_reviewer_2\handoff.md` kèm verbatim output và gửi tin nhắn hoàn thành cho tôi.
