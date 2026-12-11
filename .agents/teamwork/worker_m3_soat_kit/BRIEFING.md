# BRIEFING — 2026-11-04T03:49:15Z

## Mission
Độc lập kiểm tra, soát chất lượng các món kit mới cho video `bac-thuoc-khoi-dau` (M3b dây chuyền day-chuyen), thẩm định các ảnh xem thử png, lập file `out/bac-thuoc-khoi-dau/nhap/soat-kit.json`, đảm bảo cổng `kiem-video` bước `kit` và chuỗi mốc đạt 100%.

## 🔒 My Identity
- Archetype: qa
- Roles: qa, implementer, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m3_soat_kit
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M3 · Bộ nhận diện và kit (Soát kit)

## 🔒 Key Constraints
- Độc lập với Kỹ sư Kit: nguoiLam ("ky-su-kit-1") và nguoiSoat ("soat-kit-1") phải khác nhau.
- File `soat-kit.json` phải được ghi sau thời điểm tạo các ảnh png xem thử.
- Mở và thẩm định thực tế từng ảnh xem thử kit (`trieuDa.png`, `hanVuDe.png`, `toDinh.png`, `haiBaTrung.png`, `ngoc-trai-cong-nap.png`, `kit-ghep.png`).
- Đủ 4 tiêu chí SOAT_KIT: nhanRa, thoiKy, tiLe, loi.
- Cổng máy `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kit` và `--buoc=kich-ban,giong,nhan-dien,kit` phải in ✔ Đạt.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-04T03:49:15Z

## Task Summary
- **What to build**: Soát kit bằng mắt và máy, tạo `out/bac-thuoc-khoi-dau/nhap/soat-kit.json`, chạy kiểm tra cổng, lập handoff.
- **Success criteria**: Cổng kiem-video bước kit và chuỗi bước đều pass.
- **Interface contracts**: `scripts/lib/san.mjs` (SOAT_KIT), `scripts/kiem-video.mjs`.
- **Code layout**: Kit tại `src/kit/`, kết quả soát tại `out/bac-thuoc-khoi-dau/nhap/`.

## Key Decisions Made
- Thẩm định 5/5 món kitThieu đạt xuất sắc cả 4 tiêu chí (nhanRa, thoiKy, tiLe, loi).
- Ghi nhận `nguoiLam: ky-su-kit-1`, `nguoiSoat: soat-kit-1` đảm bảo tính độc lập hai agent.
- Xác nhận timestamp của `soat-kit.json` mới hơn các file png xem thử.

## Change Tracker
- **Files modified**: out/bac-thuoc-khoi-dau/nhap/soat-kit.json (khởi tạo thẩm định kit)
- **Build status**: pass (✔ Đạt: kit; ✔ Đạt: kich-ban, giong, nhan-dien, kit)
- **Pending issues**: none

## Quality Status
- **Build/test result**: pass (code 0)
- **Lint status**: 0 violations
- **Tests added/modified**: validation via kiem-video.mjs

## Loaded Skills
- Source: .agents/skills/day-chuyen/SKILL.md
  - Core methodology: Dây chuyền tự động, cổng máy kiem-video, phân vai M1-M10.
- Source: .agents/skills/bo-sung-kit/SKILL.md
  - Core methodology: Tiêu chuẩn mở rộng kit, catalog, thẩm định trực quan.

## Artifact Index
- `out/bac-thuoc-khoi-dau/nhap/soat-kit.json` — Kết quả soát kit theo tiêu chí SOAT_KIT
- `.agents/teamwork/worker_m3_soat_kit/handoff.md` — Báo cáo bàn giao nghiệm thu M3
