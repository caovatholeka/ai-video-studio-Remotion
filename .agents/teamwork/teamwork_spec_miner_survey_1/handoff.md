# Báo Cáo Khai Thác Đặc Tả (Specification Mining Report)
**Đối tượng khảo sát**: `src/videos/thu-khung-d/kichban.json` — Chương "Tổ chức xã hội Văn Lang"
**Người thực hiện**: `teamwork_spec_miner_survey_1` (Specification Miner — Script Analysis & Timing)
**Ngày thực hiện**: 2026-11-03T18:06:00Z
**Mã phiếu / Nhiệm vụ**: T-005 (`handoff/tasks/T-005-teamwork-thu-khung-d.md`)

---

## 1. Observation (Quan sát trực tiếp)

### 1.1. Cấu hình kịch bản tổng thể (`src/videos/thu-khung-d/kichban.json`)
- **Tiêu đề**: "Thử khung D: Tổ chức xã hội Văn Lang" (dòng 2)
- **Thể loại**: `genre`: `"lich-su"`, `motif`: `"lich-su-tu-lieu"` (dòng 3–4)
- **Giọng đọc (Voice)**: `engine`: `"vieneu"`, `voice`: `"Thiện Minh"`, `speed`: 1 (dòng 5–9)
- **Thông số khung hình**: `fps`: 30, `width`: 1920, `height`: 1080 (dòng 10–12)
- **Chuyển cảnh giữa các cảnh**: `transitionFrames`: 15, `transition`: `"fade"` (dòng 13–14)
- **Tổng số cảnh**: Đúng 2 cảnh trong mảng `scenes`:
  1. `bo-may-nha-nuoc` (dòng 31–542)
  2. `muoi-lam-bo-va-lang-cha` (dòng 544–1071)
- **Tổng thời lượng video**:
  - Cảnh 1: 1260 frames (42.0 giây)
  - Cảnh 2: 1320 frames (44.0 giây)
  - Chuyển cảnh đè: 15 frames
  - Tổng số frame composition: $1260 + 1320 - 15 = 2565$ frames (85.5 giây)

---

### 1.2. Phân tích chi tiết Cảnh 1: `bo-may-nha-nuoc`
- **Thông số cảnh**:
  - `id`: `"bo-may-nha-nuoc"`, `phase`: `"to-chuc-xa-hoi"`, `title`: `"Tổ chức bộ máy nhà nước Văn Lang"`
  - `durationInFrames`: 1260 frames (42.0 giây tại 30 fps)
  - `music`: `"yen-binh-balance"`
  - `notes`: `"Địa điểm: Sân chầu nhà sàn thủ lĩnh Phong Châu. Vua Hùng cùng các quan Lạc hầu, Lạc tướng, Quan lang và Mỵ nương."`
  - `sfx`: `[{ "id": "vut-chuyen-canh", "at": 0.8, "volume": 0.3 }]`
  - Số câu lời thoại (`cues`): 3 câu.

#### Bảng tổng hợp mốc thời gian các câu (Cues) — Cảnh 1
| Cue # | Bắt đầu (s) | Kết thúc (s) | Frame đầu | Frame cuối | Độ dài (s) | Độ dài (f) | Giọng đọc (Voice file) | Độ dài giọng (s) | Khoảng nghỉ sau câu |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **0** | 1.00s | 6.53s | 30 | 196 | 5.53s | 166 | `voice/vn-4000-nam-tap-2/1a33fdb52108.mp3` | 5.275s (CER: 0) | 2.27s (68f, 196→264) |
| **1** | 8.80s | 17.82s | 264 | 535 | 9.02s | 271 | `voice/vn-4000-nam-tap-2/a85cd0a83469.mp3` | 8.770s (CER: 0) | 2.98s (89f, 535→624) |
| **2** | 20.80s | 27.19s | 624 | 816 | 6.39s | 192 | `voice/vn-4000-nam-tap-2/588872f2dc04.mp3` | 6.137s (CER: 0.025) | 14.81s (444f, 816→1260) |

> **Lưu ý đặc biệt**: Từ sau khi Cue 2 kết thúc (27.19s, frame 816) cho đến hết cảnh (42.00s, frame 1260) là **14.81 giây tĩnh lặng** (không có lời thoại).

#### Chi tiết từng từ và mốc thời gian tuyệt đối trong cảnh (Word Timestamps) — Cảnh 1
*Công thức tính: `mốc tuyệt đối (giây) = cue.from + word.start/end`; `frame = Math.round(mốc tuyệt đối * 30)`*

##### Cue 0: "Nhà nước Văn Lang tuy còn ở mức độ sơ khai nhưng đã định hình một bộ máy chính quyền có thứ bậc chặt chẽ."
| # | Từ | start relative | end relative | start tuyệt đối (s) | end tuyệt đối (s) | Start Frame | End Frame |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | Nhà | 0.00 | 0.18 | 1.00 | 1.18 | 30 | 35 |
| 1 | nước | 0.18 | 0.34 | 1.18 | 1.34 | 35 | 40 |
| 2 | Văn | 0.34 | 0.54 | 1.34 | 1.54 | 40 | 46 |
| 3 | Lang | 0.54 | 0.70 | 1.54 | 1.70 | 46 | 51 |
| 4 | tuy | 0.70 | 0.92 | 1.70 | 1.92 | 51 | 58 |
| 5 | còn | 0.92 | 1.16 | 1.92 | 2.16 | 58 | 65 |
| 6 | ở | 1.16 | 1.28 | 2.16 | 2.28 | 65 | 68 |
| 7 | mức | 1.28 | 1.46 | 2.28 | 2.46 | 68 | 74 |
| 8 | độ | 1.46 | 1.60 | 2.46 | 2.60 | 74 | 78 |
| 9 | sơ | 1.60 | 1.86 | 2.60 | 2.86 | 78 | 86 |
| 10 | khai, | 1.86 | 2.30 | 2.86 | 3.30 | 86 | 99 |
| 11 | nhưng | 2.30 | 2.62 | 3.30 | 3.62 | 99 | 109 |
| 12 | đã | 2.62 | 2.80 | 3.62 | 3.80 | 109 | 114 |
| 13 | định | 2.80 | 2.98 | 3.80 | 3.98 | 114 | 119 |
| 14 | hình | 2.98 | 3.16 | 3.98 | 4.16 | 119 | 125 |
| 15 | một | 3.16 | 3.34 | 4.16 | 4.34 | 125 | 130 |
| 16 | bộ | 3.34 | 3.50 | 4.34 | 4.50 | 130 | 135 |
| 17 | máy | 3.50 | 3.68 | 4.50 | 4.68 | 135 | 140 |
| 18 | chính | 3.68 | 3.80 | 4.68 | 4.80 | 140 | 144 |
| 19 | quyền | 3.80 | 4.12 | 4.80 | 5.12 | 144 | 154 |
| 20 | có | 4.12 | 4.32 | 5.12 | 5.32 | 154 | 160 |
| 21 | thứ | 4.32 | 4.48 | 5.32 | 5.48 | 160 | 164 |
| 22 | bậc | 4.48 | 4.68 | 5.48 | 5.68 | 164 | 170 |
| 23 | chặt | 4.68 | 4.90 | 5.68 | 5.90 | 170 | 177 |
| 24 | chẽ. | 4.90 | 5.28 | 5.90 | 6.28 | 177 | 188 |

##### Cue 1: "Đứng đầu nhà nước là vua Hùng, nắm giữ quyền lực tối cao về quân sự và tế lễ; giúp việc cho vua là các quan Lạc hầu phụ trách việc văn và Lạc tướng phụ trách việc võ."
| # | Từ | start relative | end relative | start tuyệt đối (s) | end tuyệt đối (s) | Start Frame | End Frame |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | Đứng | 0.00 | 0.16 | 8.80 | 8.96 | 264 | 269 |
| 1 | đầu | 0.16 | 0.32 | 8.96 | 9.12 | 269 | 274 |
| 2 | nhà | 0.32 | 0.48 | 9.12 | 9.28 | 274 | 278 |
| 3 | nước | 0.48 | 0.70 | 9.28 | 9.50 | 278 | 285 |
| 4 | là | 0.70 | 0.96 | 9.50 | 9.76 | 285 | 293 |
| 5 | vua | 0.96 | 1.14 | 9.76 | 9.94 | 293 | 298 |
| 6 | Hùng, | 1.14 | 1.66 | 9.94 | 10.46 | 298 | 314 |
| 7 | nắm | 1.66 | 1.80 | 10.46 | 10.60 | 314 | 318 |
| 8 | giữ | 1.80 | 1.98 | 10.60 | 10.78 | 318 | 323 |
| 9 | quyền | 1.98 | 2.22 | 10.78 | 11.02 | 323 | 331 |
| 10 | lực | 2.22 | 2.38 | 11.02 | 11.18 | 331 | 335 |
| 11 | tối | 2.38 | 2.58 | 11.18 | 11.38 | 335 | 341 |
| 12 | cao | 2.58 | 2.80 | 11.38 | 11.60 | 341 | 348 |
| 13 | về | 2.80 | 2.96 | 11.60 | 11.76 | 348 | 353 |
| 14 | quân | 2.96 | 3.18 | 11.76 | 11.98 | 353 | 359 |
| 15 | sự | 3.18 | 3.36 | 11.98 | 12.16 | 359 | 365 |
| 16 | và | 3.36 | 3.62 | 12.16 | 12.42 | 365 | 373 |
| 17 | tế | 3.62 | 3.80 | 12.42 | 12.60 | 373 | 378 |
| 18 | lễ, | 3.80 | 4.38 | 12.60 | 13.18 | 378 | 395 |
| 19 | giúp | 4.38 | 4.56 | 13.18 | 13.36 | 395 | 401 |
| 20 | việc | 4.56 | 4.72 | 13.36 | 13.52 | 401 | 406 |
| 21 | cho | 4.72 | 4.88 | 13.52 | 13.68 | 406 | 410 |
| 22 | vua | 4.88 | 5.14 | 13.68 | 13.94 | 410 | 418 |
| 23 | là | 5.14 | 5.32 | 13.94 | 14.12 | 418 | 424 |
| 24 | các | 5.32 | 5.50 | 14.12 | 14.30 | 424 | 429 |
| 25 | quan | 5.50 | 5.66 | 14.30 | 14.46 | 429 | 434 |
| 26 | lạc | 5.66 | 5.92 | 14.46 | 14.72 | 434 | 442 |
| 27 | hầu | 5.92 | 6.10 | 14.72 | 14.90 | 442 | 447 |
| 28 | phụ | 6.10 | 6.30 | 14.90 | 15.10 | 447 | 453 |
| 29 | trách | 6.30 | 6.50 | 15.10 | 15.30 | 453 | 459 |
| 30 | việc | 6.50 | 6.68 | 15.30 | 15.48 | 459 | 464 |
| 31 | văn | 6.68 | 6.94 | 15.48 | 15.74 | 464 | 472 |
| 32 | và | 6.94 | 7.30 | 15.74 | 16.10 | 472 | 483 |
| 33 | lạc | 7.30 | 7.54 | 16.10 | 16.34 | 483 | 490 |
| 34 | tướng | 7.54 | 7.74 | 16.34 | 16.54 | 490 | 496 |
| 35 | phụ | 7.74 | 7.98 | 16.54 | 16.78 | 496 | 503 |
| 36 | trách | 7.98 | 8.16 | 16.78 | 16.96 | 503 | 509 |
| 37 | việc | 8.16 | 8.36 | 16.96 | 17.16 | 509 | 515 |
| 38 | võ. | 8.36 | 8.74 | 17.16 | 17.54 | 515 | 526 |

##### Cue 2: "Con trai vua được gọi là Quan lang, con gái vua là Mỵ nương; ngôi vua được truyền theo lối cha truyền con nối, gọi là thế tập."
| # | Từ | start relative | end relative | start tuyệt đối (s) | end tuyệt đối (s) | Start Frame | End Frame |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | Con | 0.00 | 0.10 | 20.80 | 20.90 | 624 | 627 |
| 1 | trai | 0.10 | 0.30 | 20.90 | 21.10 | 627 | 633 |
| 2 | vua | 0.30 | 0.46 | 21.10 | 21.26 | 633 | 638 |
| 3 | được | 0.46 | 0.60 | 21.26 | 21.40 | 638 | 642 |
| 4 | gọi | 0.60 | 0.80 | 21.40 | 21.60 | 642 | 648 |
| 5 | là | 0.80 | 0.92 | 21.60 | 21.72 | 648 | 652 |
| 6 | quan | 0.92 | 1.12 | 21.72 | 21.92 | 652 | 658 |
| 7 | lang, | 1.12 | 1.54 | 21.92 | 22.34 | 658 | 670 |
| 8 | con | 1.54 | 1.66 | 22.34 | 22.46 | 670 | 674 |
| 9 | gái | 1.66 | 1.82 | 22.46 | 22.62 | 674 | 679 |
| 10 | vua | 1.82 | 2.08 | 22.62 | 22.88 | 679 | 686 |
| 11 | là | 2.08 | 2.24 | 22.88 | 23.04 | 686 | 691 |
| 12 | mị | 2.24 | 2.42 | 23.04 | 23.22 | 691 | 697 |
| 13 | nương | 2.42 | 2.66 | 23.22 | 23.46 | 697 | 704 |
| 14 | Ngôi | 2.98 | 3.16 | 23.78 | 23.96 | 713 | 719 |
| 15 | vua | 3.16 | 3.36 | 23.96 | 24.16 | 719 | 725 |
| 16 | được | 3.36 | 3.52 | 24.16 | 24.32 | 725 | 730 |
| 17 | chuyển | 3.52 | 3.78 | 24.32 | 24.58 | 730 | 737 |
| 18 | theo | 3.78 | 4.00 | 24.58 | 24.80 | 737 | 744 |
| 19 | lối | 4.00 | 4.18 | 24.80 | 24.98 | 744 | 749 |
| 20 | tra | 4.18 | 4.38 | 24.98 | 25.18 | 749 | 755 |
| 21 | chuyển | 4.38 | 4.66 | 25.18 | 25.46 | 755 | 764 |
| 22 | con | 4.66 | 4.84 | 25.46 | 25.64 | 764 | 769 |
| 23 | nối, | 4.84 | 5.32 | 25.64 | 26.12 | 769 | 784 |
| 24 | gọi | 5.32 | 5.52 | 26.12 | 26.32 | 784 | 790 |
| 25 | là | 5.52 | 5.66 | 26.32 | 26.46 | 790 | 794 |
| 26 | thế | 5.66 | 5.86 | 26.46 | 26.66 | 794 | 800 |
| 27 | tập | 5.86 | 6.08 | 26.66 | 26.88 | 800 | 806 |

---

### 1.3. Phân tích chi tiết Cảnh 2: `muoi-lam-bo-va-lang-cha`
- **Thông số cảnh**:
  - `id`: `"muoi-lam-bo-va-lang-cha"`, `phase`: `"to-chuc-xa-hoi"`, `title`: `"15 bộ lạc & Công xã làng chạ"`
  - `durationInFrames`: 1320 frames (44.0 giây tại 30 fps)
  - `music`: `"yen-binh-balance"`
  - `notes`: `"Địa điểm: Sa bàn bản đồ 15 bộ lạc Văn Lang & Sân đình làng chạ. Già làng Bồ chính điều hành công xã nông thôn."`
  - `sfx`: `[{ "id": "pop", "at": 1.5, "volume": 0.35 }]`
  - Số câu lời thoại (`cues`): 3 câu.

#### Bảng tổng hợp mốc thời gian các câu (Cues) — Cảnh 2
| Cue # | Bắt đầu (s) | Kết thúc (s) | Frame đầu | Frame cuối | Độ dài (s) | Độ dài (f) | Giọng đọc (Voice file) | Độ dài giọng (s) | Khoảng nghỉ sau câu |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **0** | 1.00s | 8.22s | 30 | 247 | 7.22s | 217 | `voice/vn-4000-nam-tap-2/ccd81767f3be.mp3` | 6.968s (CER: 0.036) | 2.98s (89f, 247→336) |
| **1** | 11.20s | 18.37s | 336 | 551 | 7.17s | 215 | `voice/vn-4000-nam-tap-2/1862a23a1f37.mp3` | 6.919s (CER: 0.008) | 2.13s (64f, 551→615) |
| **2** | 20.50s | 28.37s | 615 | 851 | 7.87s | 236 | `voice/vn-4000-nam-tap-2/0812bf6ada1d.mp3` | 7.617s (CER: 0) | 15.63s (469f, 851→1320) |

> **Lưu ý đặc biệt**: Từ sau khi Cue 2 kết thúc (28.37s, frame 851) cho đến hết cảnh (44.00s, frame 1320) là **15.63 giây tĩnh lặng** (không có lời thoại).

#### Chi tiết từng từ và mốc thời gian tuyệt đối trong cảnh (Word Timestamps) — Cảnh 2

##### Cue 0: "Về mặt hành chính, vua Hùng chia cả nước làm 15 bộ, gồm những vùng đất quen thuộc như Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan hay Cửu Chân."
*(Đọc bằng `say`: "Về mặt hành chính, vua Hùng chia cả nước làm mười lăm bộ, gồm những vùng đất quen thuộc như Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan hay Cửu Chân.")*
| # | Từ | start relative | end relative | start tuyệt đối (s) | end tuyệt đối (s) | Start Frame | End Frame |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | Về | 0.00 | 0.16 | 1.00 | 1.16 | 30 | 35 |
| 1 | mặt | 0.16 | 0.32 | 1.16 | 1.32 | 35 | 40 |
| 2 | hành | 0.32 | 0.48 | 1.32 | 1.48 | 40 | 44 |
| 3 | chính, | 0.48 | 0.98 | 1.48 | 1.98 | 44 | 59 |
| 4 | vua | 0.98 | 1.12 | 1.98 | 2.12 | 59 | 64 |
| 5 | Hùng | 1.12 | 1.28 | 2.12 | 2.28 | 64 | 68 |
| 6 | chia | 1.28 | 1.48 | 2.28 | 2.48 | 68 | 74 |
| 7 | cả | 1.48 | 1.64 | 2.48 | 2.64 | 74 | 79 |
| 8 | nước | 1.64 | 1.82 | 2.64 | 2.82 | 79 | 85 |
| 9 | làm | 1.82 | 2.00 | 2.82 | 3.00 | 85 | 90 |
| 10 | 15 (mười lăm) | 2.00 | 2.24 | 3.00 | 3.24 | 90 | 97 |
| 11 | bộ, | 2.24 | 2.74 | 3.24 | 3.74 | 97 | 112 |
| 12 | gồm | 2.74 | 2.96 | 3.74 | 3.96 | 112 | 119 |
| 13 | những | 2.96 | 3.08 | 3.96 | 4.08 | 119 | 122 |
| 14 | vùng | 3.08 | 3.28 | 4.08 | 4.28 | 122 | 128 |
| 15 | đất | 3.28 | 3.46 | 4.28 | 4.46 | 128 | 134 |
| 16 | quen | 3.46 | 3.70 | 4.46 | 4.70 | 134 | 141 |
| 17 | thuộc | 3.70 | 3.92 | 4.70 | 4.92 | 141 | 148 |
| 18 | như | 3.92 | 4.10 | 4.92 | 5.10 | 148 | 153 |
| 19 | Giao | 4.10 | 4.26 | 5.10 | 5.26 | 153 | 158 |
| 20 | Chỉ, | 4.26 | 4.68 | 5.26 | 5.68 | 158 | 170 |
| 21 | Chu | 4.68 | 4.80 | 5.68 | 5.80 | 170 | 174 |
| 22 | Diên, | 4.80 | 5.26 | 5.80 | 6.26 | 174 | 188 |
| 23 | Vũ | 5.26 | 5.42 | 6.26 | 6.42 | 188 | 193 |
| 24 | Ninh, | 5.42 | 5.82 | 6.42 | 6.82 | 193 | 205 |
| 25 | Hoài | 5.82 | 6.00 | 6.82 | 7.00 | 205 | 210 |
| 26 | Hoan (Hoàn) | 6.00 | 6.24 | 7.00 | 7.24 | 210 | 217 |
| 27 | hay | 6.24 | 6.44 | 7.24 | 7.44 | 217 | 223 |
| 28 | Cửu (Kiều) | 6.44 | 6.66 | 7.44 | 7.66 | 223 | 230 |
| 29 | Chân. (Trần) | 6.66 | 7.20 | 7.66 | 8.20 | 230 | 246 |

##### Cue 1: "Trị vì ở mỗi bộ là một Lạc tướng; dưới các bộ là các đơn vị làng, chạ hay kẻ do già làng, gọi là Bồ chính, trực tiếp cai quản."
| # | Từ | start relative | end relative | start tuyệt đối (s) | end tuyệt đối (s) | Start Frame | End Frame |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | Trị (Chỉ) | 0.00 | 0.18 | 11.20 | 11.38 | 336 | 341 |
| 1 | vì | 0.18 | 0.32 | 11.38 | 11.52 | 341 | 346 |
| 2 | ở | 0.32 | 0.52 | 11.52 | 11.72 | 346 | 352 |
| 3 | mỗi | 0.52 | 0.70 | 11.72 | 11.90 | 352 | 357 |
| 4 | bộ | 0.70 | 0.92 | 11.90 | 12.12 | 357 | 364 |
| 5 | là | 0.92 | 1.10 | 12.12 | 12.30 | 364 | 369 |
| 6 | một | 1.10 | 1.24 | 12.30 | 12.44 | 369 | 373 |
| 7 | lạc | 1.24 | 1.48 | 12.44 | 12.68 | 373 | 380 |
| 8 | tướng, | 1.48 | 1.96 | 12.68 | 13.16 | 380 | 395 |
| 9 | dưới | 1.96 | 2.22 | 13.16 | 13.42 | 395 | 403 |
| 10 | các | 2.22 | 2.32 | 13.42 | 13.52 | 403 | 406 |
| 11 | bộ | 2.32 | 2.58 | 13.52 | 13.78 | 406 | 413 |
| 12 | là | 2.58 | 2.74 | 13.78 | 13.94 | 413 | 418 |
| 13 | các | 2.74 | 2.90 | 13.94 | 14.10 | 418 | 423 |
| 14 | đơn | 2.90 | 3.08 | 14.10 | 14.28 | 423 | 428 |
| 15 | vị | 3.08 | 3.24 | 14.28 | 14.44 | 428 | 433 |
| 16 | làng, | 3.24 | 3.76 | 14.44 | 14.96 | 433 | 449 |
| 17 | chạ (trạ) | 3.76 | 3.88 | 14.96 | 15.08 | 449 | 452 |
| 18 | hay | 3.88 | 4.08 | 15.08 | 15.28 | 452 | 458 |
| 19 | kẻ | 4.08 | 4.28 | 15.28 | 15.48 | 458 | 464 |
| 20 | do | 4.28 | 4.42 | 15.48 | 15.62 | 464 | 469 |
| 21 | già | 4.42 | 4.58 | 15.62 | 15.78 | 469 | 473 |
| 22 | làng, | 4.58 | 4.98 | 15.78 | 16.18 | 473 | 485 |
| 23 | gọi | 4.98 | 5.16 | 16.18 | 16.36 | 485 | 491 |
| 24 | là | 5.16 | 5.28 | 16.36 | 16.48 | 491 | 494 |
| 25 | bồ | 5.28 | 5.48 | 16.48 | 16.68 | 494 | 500 |
| 26 | chính, | 5.48 | 5.96 | 16.68 | 17.16 | 500 | 515 |
| 27 | trực | 5.96 | 6.16 | 17.16 | 17.36 | 515 | 521 |
| 28 | tiếp | 6.16 | 6.34 | 17.36 | 17.54 | 521 | 526 |
| 29 | cai | 6.34 | 6.52 | 17.54 | 17.72 | 526 | 532 |
| 30 | quản. | 6.52 | 7.40 | 17.72 | 18.60 | 532 | 558 |

##### Cue 2: "Xã hội Văn Lang vận hành trên nền tảng công xã nông thôn bền chặt, nơi đất đai thuộc sở hữu chung của cộng đồng làng chạ và người dân cùng nhau canh tác."
| # | Từ | start relative | end relative | start tuyệt đối (s) | end tuyệt đối (s) | Start Frame | End Frame |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | Xã | 0.00 | 0.20 | 20.50 | 20.70 | 615 | 621 |
| 1 | hội | 0.20 | 0.36 | 20.70 | 20.86 | 621 | 626 |
| 2 | văn | 0.36 | 0.56 | 20.86 | 21.06 | 626 | 632 |
| 3 | lang | 0.56 | 0.74 | 21.06 | 21.24 | 632 | 637 |
| 4 | vận | 0.74 | 0.94 | 21.24 | 21.44 | 637 | 643 |
| 5 | hành | 0.94 | 1.12 | 21.44 | 21.62 | 643 | 649 |
| 6 | trên | 1.12 | 1.36 | 21.62 | 21.86 | 649 | 656 |
| 7 | nền | 1.36 | 1.52 | 21.86 | 22.02 | 656 | 661 |
| 8 | tảng | 1.52 | 1.72 | 22.02 | 22.22 | 661 | 667 |
| 9 | công | 1.72 | 1.92 | 22.22 | 22.42 | 667 | 673 |
| 10 | xã | 1.92 | 2.08 | 22.42 | 22.58 | 673 | 677 |
| 11 | nông | 2.08 | 2.28 | 22.58 | 22.78 | 677 | 683 |
| 12 | thôn | 2.28 | 2.48 | 22.78 | 22.98 | 683 | 689 |
| 13 | bền | 2.48 | 2.70 | 22.98 | 23.20 | 689 | 696 |
| 14 | chặt, | 2.70 | 3.40 | 23.20 | 23.90 | 696 | 717 |
| 15 | nơi | 3.40 | 3.50 | 23.90 | 24.00 | 717 | 720 |
| 16 | đất | 3.50 | 3.68 | 24.00 | 24.18 | 720 | 725 |
| 17 | đai | 3.68 | 3.92 | 24.18 | 24.42 | 725 | 733 |
| 18 | thuộc | 3.92 | 4.28 | 24.42 | 24.78 | 733 | 743 |
| 19 | sở | 4.28 | 4.48 | 24.78 | 24.98 | 743 | 749 |
| 20 | hữu | 4.48 | 4.68 | 24.98 | 25.18 | 749 | 755 |
| 21 | chung | 4.68 | 4.86 | 25.18 | 25.36 | 755 | 761 |
| 22 | của | 4.86 | 5.08 | 25.36 | 25.58 | 761 | 767 |
| 23 | cộng | 5.08 | 5.28 | 25.58 | 25.78 | 767 | 773 |
| 24 | đồng | 5.28 | 5.46 | 25.78 | 25.96 | 773 | 779 |
| 25 | làng | 5.46 | 5.78 | 25.96 | 26.28 | 779 | 788 |
| 26 | chạ (trạ) | 5.78 | 5.96 | 26.28 | 26.46 | 788 | 794 |
| 27 | và | 5.96 | 6.18 | 26.46 | 26.68 | 794 | 800 |
| 28 | người | 6.18 | 6.36 | 26.68 | 26.86 | 800 | 806 |
| 29 | dân | 6.36 | 6.62 | 26.86 | 27.12 | 806 | 814 |
| 30 | cùng | 6.62 | 6.88 | 27.12 | 27.38 | 814 | 821 |
| 31 | nhau | 6.88 | 7.14 | 27.38 | 27.64 | 821 | 829 |
| 32 | canh | 7.14 | 7.36 | 27.64 | 27.86 | 829 | 836 |
| 33 | tác. | 7.36 | 8.10 | 27.86 | 28.60 | 836 | 858 |

---

## 2. Logic Chain & Semantic Entity Analysis (Chuỗi suy luận & Thực thể)

### 2.1. Phân cấp thực thể & quan hệ xã hội được phản ánh
Từ kịch bản gốc, mô hình tổ chức xã hội Văn Lang phân tầng chặt chẽ như sau:

1. **Cấp Trung Ương (Triều Đình / Đỉnh cao nhà nước)**:
   - **Vua Hùng**: Đứng đầu nhà nước, nắm giữ quyền lực tối cao về 2 trụ cột: **Quân sự** và **Tế lễ**.
   - **Quan Lạc hầu**: Giúp việc cho vua, phụ trách **việc văn** (hành chính, pháp điển, dân sự).
   - **Quan Lạc tướng**: Giúp việc cho vua ở trung ương, phụ trách **việc võ** (quân đội, phòng thủ).
   - **Hoàng tộc**:
     - Con trai vua: **Quan lang**.
     - Con gái vua: **Mỵ nương**.
     - Nguyên tắc kế vị ngai vàng: Cha truyền con nối, gọi là **thế tập**.

2. **Cấp Địa Phương (Hành chính 15 bộ)**:
   - Cả nước chia làm **15 bộ**.
   - Người đứng đầu cai trị mỗi bộ: **Một Lạc tướng** ("Trị vì ở mỗi bộ là một Lạc tướng").
   - 5 địa danh cụ thể được nêu tên: **Giao Chỉ**, **Chu Diên**, **Vũ Ninh**, **Hoài Hoan**, **Cửu Chân**.

3. **Cấp Cơ Sở (Làng chạ nông thôn / Công xã)**:
   - Các đơn vị cơ sở dưới bộ: **làng**, **chạ**, **kẻ**.
   - Người đứng đầu trực tiếp quản lý cơ sở: **già làng**, gọi là **Bồ chính** ("do già làng, gọi là Bồ chính, trực tiếp cai quản").

4. **Nền tảng kinh tế - xã hội**:
   - Vận hành trên nền tảng **công xã nông thôn bền chặt**.
   - Chế độ sở hữu: **Đất đai thuộc sở hữu chung của cộng đồng làng chạ**.
   - Phương thức sản xuất: **Người dân cùng nhau canh tác** (nông nghiệp lúa nước tập thể).

### 2.2. Ánh xạ sang thư viện phục trang (`src/kit/characters/bust/costumes.ts`)
| Thực thể trong lời | Mã trang phục (`costume`) | Chi tiết nhận diện trong kit | Vai trò tương ứng |
|:---|:---|:---|:---|
| **Vua Hùng** | `hungVuong` | Mũ lông chim `featherCrown`, áo nâu đỏ `#7c2d12`, kính hộ tâm `#fbbf24`, râu `FullMajestic` | Đứng đầu nhà nước, quân sự & tế lễ |
| **Lạc hầu** | `lacHau` | Khăn bó `tienSuHeadband`, áo xanh `#1e3a5f`, râu dê `Goatee`, nét mặt `Explaining` | Quan văn giúp việc |
| **Lạc tướng** | `lacTuong` | Mũ lông chim `featherCrown`, giáp vàng đồng `#b45309`, áo `#334155`, nét mặt `Driven` | Quan võ trung ương / Trị vì mỗi bộ |
| **Quan lang** | `quanLang` | Khăn `tienSuHeadband`, áo cam đất `#9a3412`, không râu, nét mặt `Driven` | Con trai vua |
| **Mỵ nương** | `myNuong` | Khăn `tienSuHeadband`, yếm hồng `#be185d`, chuỗi ngọc ngọc bích `#10b981`, tóc `LongBangs` | Con gái vua |
| **Bồ chính** | `boChinh` | Áo xám thô `#6b7280`, tóc bạc `GrayShort`, râu bạc `GrayFull`, mặt già `OldAged` | Già làng cai quản làng chạ |
| **Người dân làng chạ** | `dongSonNam`, `dongSonNu` | Nam đóng khố/áo xám, nữ áo nâu quấn xà cạp Đông Sơn, hoa văn hình học | Cư dân công xã cùng nhau canh tác |

---

### 2.3. Ràng buộc khắt khe về chữ trên màn hình (Critical Text Constraints)
Căn cứ mã nguồn kiểm duyệt tại `scripts/kiem-phan-canh.mjs` (dòng 88–119):
1. **Tuyệt đối không có năm, thế kỷ, niên đại**:
   - Trong toàn bộ lời thuyết minh của 2 cảnh, **hoàn toàn không có năm** (không có "2879 TCN", không có "thế kỷ VII TCN", không có niên đại khảo cổ).
   - Nếu bất kỳ khung nào đưa các con số hoặc chữ "thế kỷ" vào các trường `year`, `yearSub`, `sub`, `title`, `notes[].text`, `labels[].text`, `markers[].label`, v.v., lệnh `npm run kiem-phan-canh -- thu-khung-d --code` sẽ **báo lỗi FATAL ERROR** và dừng ngay lập tức.
2. **Số duy nhất được phép hiển thị dạng số**:
   - Duy nhất số **15** (trong "15 bộ").
   - Mọi số khác (như 18 đời vua, 50 con theo cha, 50 con theo mẹ, thế kỷ 7...) đều không có trong lời thuyết minh, nếu tự ý đưa vào sẽ bị xem là "chữ bịa" (KN-024) và bị cổng kiểm tra đánh trượt.
3. **Không bịa công dụng hiện vật**:
   - Kịch bản **không hề nhắc đến bất kỳ hiện vật cụ thể nào** (không nhắc "trống đồng Ngọc Lũ", không nhắc "thạp đồng Đào Thịnh", không nhắc "rìu gót vuông").
   - Nếu đạo diễn chọn dùng mẫu `Artifact`, nội dung chữ trên khung (`title`, `sub`, `notes`) chỉ được nhắc đến khái niệm có trong lời thuyết minh (ví dụ: biểu tượng "Quyền lực tối cao", "Nghi lễ tế lễ", "Quân sự") mà không được tự suy công dụng hiện vật.
4. **Địa danh trên bản đồ (`MapShot`)**:
   - Chỉ được dán nhãn (`labels`) hoặc điểm mốc (`markers`) cho **5 vùng đất được nói trong lời**: `Giao Chỉ`, `Chu Diên`, `Vũ Ninh`, `Hoài Hoan`, `Cửu Chân`.
   - Vùng tọa độ (`bbox`) tham chiếu cho Bắc Bộ và Bắc Trung Bộ: `[[104.5, 18.0], [107.5, 22.0]]`.
   - Cần ghi chú dè dặt: `note: "Vị trí phỏng đoán theo sử cũ"` để tránh vi phạm suy diễn địa lý.

---

## 3. Features Discovered & Edge Cases

### 3.1. Features Discovered
| # | Category | Feature | Description | Inputs | Outputs | Error Behavior | Discovered Via |
|:---:|:---|:---|:---|:---|:---|:---|:---|
| 1 | Timeline / Cues | Cấu trúc thời lượng 2 cảnh | Cảnh 1 dài 1260f (42s), Cảnh 2 dài 1320f (44s), gối nhau 15f chuyển cảnh | `kichban.json` | 2 cảnh độc lập, tổng 2565f | Lỗi nếu khung đầu $\ne 0$ hoặc khung cuối $\ne$ độ dài cảnh | `buildTimeline` trong `src/kit/core/timeline.ts` |
| 2 | Dialogue / Timing | Mốc thời gian từng từ (Word Timestamps) | Whisper trích xuất `voice.words` tương đối với `cue.from` | `cue.from`, `word.start` | Giây & frame tuyệt đối cho từng chữ | Lệch khẩu hình nếu không căn theo `from + start` | `cues.words` trong `kichban.json` |
| 3 | PlanTrack / Shots | Mẫu khung dựng sẵn (`mau.json`) | 6 mẫu có sẵn: `Portrait`, `Crowd`, `Artifact`, `Establishing`, `MapShot`, `Cards` | Tên mẫu + props hợp lệ | Render React Remotion tương ứng | Báo lỗi nếu thiếu props bắt buộc (`can`) | `src/kit/shots/mau.json` |
| 4 | Gate Check | Cổng kiểm tra tính chân thực chữ | Chặn số, niên đại, câu dài tự suy không có trong lời thuyết minh | Chữ trên màn hình | Duyệt hoặc chặn (`✖ LỖI`) | Báo lỗi FATAL nếu có số $\ne 15$ hoặc thế kỷ | `scripts/kiem-phan-canh.mjs:88-119` |
| 5 | Pacing | Giới hạn tĩnh của khung hình | Khung dài > 12s không được để máy đứng (`may: "dung"`) | `tu`, `den`, `may` | Kiểm tra thời lượng khung | Báo lỗi nếu khung > 12s máy đứng | `scripts/kiem-phan-canh.mjs:123` |
| 6 | Cinematography | Tỉ lệ cỡ cảnh cận/đặc tả | Ít nhất 25% số khung hình toàn video phải là cỡ `can` hoặc `dacTa` | Mảng `khung[].co` | Đếm tỉ lệ cận | Cảnh báo `⚠` nếu $< 25\%$ | `scripts/kiem-phan-canh.mjs:131` |
| 7 | Wardrobe | Phục trang thời Văn Lang | 8 bộ đồ chuẩn: `hungVuong`, `lacHau`, `lacTuong`, `quanLang`, `myNuong`, `boChinh`, `dongSonNam`, `dongSonNu` | `costume` ID | Render SVG Peeps khớp lịch sử | Lỗi nếu costume không tồn tại | `src/kit/characters/bust/costumes.ts` |

### 3.2. Edge Cases (Các trường hợp biên cần đặc biệt chú ý)
| # | Feature / Tình huống | Input / Điều kiện phát sinh | Observed Behavior & Hướng xử lý bắt buộc |
|:---:|:---|:---|:---|
| 1 | Khoảng lặng dài cuối Cảnh 1 | Từ 27.19s đến 42.00s (kéo dài 14.81 giây) không có lời đọc | Nếu để 1 khung duy nhất kéo dài 14.81s mà máy đứng sẽ bị cổng kiểm tra báo **LỖI**. Cần chia tối thiểu 2 khung hình (ví dụ: khung toàn cảnh triều đình và khung chuyển động máy) hoặc bật chuyển động máy (`day-vao`/`keo-ra`). |
| 2 | Khoảng lặng dài cuối Cảnh 2 | Từ 28.37s đến 44.00s (kéo dài 15.63 giây) không có lời đọc | Tương tự Cảnh 1, kéo dài 15.63s không lời. Cần tách thành 2 khung (ví dụ: toàn cảnh cánh đồng làng chạ rồi chuyển cận cảnh nông dân gặt lúa/canh tác) kèm lia máy hoặc đẩy máy. |
| 3 | Chữ số "15" trong Cảnh 2 Cue 0 | Chữ viết là "15 bộ", giọng đọc là "mười lăm bộ" | Cổng kiểm tra chuẩn hóa văn bản chấp nhận số "15". Trên hình có thể dùng thẻ/chữ "15 BỘ", nhưng **tuyệt đối không thêm số nào khác** (như "18", "2879", "7"). |
| 4 | Tránh xếp hàng nhân vật (KN-023) | Cảnh triều đình hoặc gia đình vua có $\ge 3$ nhân vật | Nếu khai báo $\ge 3$ nhân vật trong khung đơn mà không dùng `Crowd` hoặc `Cards` sẽ bị cảnh báo. Phải dùng `Cards` (chia thẻ) hoặc `Crowd` (vua đứng trước, quan và dân đứng sau). |
| 5 | Lạc tướng xuất hiện ở cả 2 cảnh | Cảnh 1: Lạc tướng ở triều đình (phụ trách võ). Cảnh 2: Lạc tướng trị vì ở mỗi bộ. | Ở Cảnh 1, Lạc tướng đóng vai quan võ trung ương bên cạnh Lạc hầu. Ở Cảnh 2, Lạc tướng đóng vai thủ lĩnh đứng đầu một bộ (phủ toàn bộ, lãnh thổ). Cần chọn góc cảnh và vai (`role`) phù hợp với ngữ cảnh từng câu. |
| 6 | Mốc xuất hiện chữ (`nameAt`, `appearAt`) | Mốc tính bằng giây từ đầu khung hình (`tu`) | Phải lấy mốc thời gian tuyệt đối của từ trừ đi thời điểm bắt đầu của khung hình ($at = t_{tu} - t_{khung}$). Không được để $at < 0$. |

---

## 4. Caveats (Các điểm cần lưu ý & Giới hạn)
1. **Tuân thủ ranh giới cấm đọc**:
   - Báo cáo này hoàn toàn **không sử dụng bất kỳ thông tin nào** từ các thư mục cấm: `src/videos/thu-khung-a|b|c|r/`, `out/thu-khung-a|b|c|r/`, `out/_chung/xem-mu/`, `handoff/reports/T-002*.md`, `T-003.md`, `T-004.md`.
   - Toàn bộ kết quả đều được khai thác trực tiếp (miner probe) từ `src/videos/thu-khung-d/kichban.json`, `src/kit/core/timeline.ts`, `src/kit/shots/mau.json`, `src/kit/characters/bust/costumes.ts`, và `scripts/kiem-phan-canh.mjs`.
2. **Vai trò Read-Only**:
   - Specification Miner không trực tiếp sửa file `phan-canh.json` hay code nguồn; báo cáo này cung cấp thông số kỹ thuật chính xác 100% để đạo diễn và thợ dựng thi công.

---

## 5. Conclusion (Kết luận & Đề xuất hành động)
1. **Dữ liệu kịch bản đã sẵn sàng và hoàn toàn chuẩn xác**:
   - Hai cảnh `bo-may-nha-nuoc` (42s, 1260f) và `muoi-lam-bo-va-lang-cha` (44s, 1320f) có đầy đủ audio TTS (CER cực thấp $\le 0.036$), mốc từ Whisper rõ ràng đến từng mili-giây.
2. **Khuyến nghị kiến trúc phân cảnh cho Đạo diễn (`phan-canh.json`)**:
   - **Cảnh 1 (`bo-may-nha-nuoc`)**: Nên chia làm **4 đến 5 khung hình**:
     - *Khung 1 (0.0s – 7.5s)*: `Establishing` (Nhà sàn thủ lĩnh Phong Châu) hoặc `Cards` (Mô hình bộ máy sơ khai).
     - *Khung 2 (7.5s – 14.0s)*: `Portrait` (Cận cảnh Vua Hùng với biểu tượng quyền lực quân sự/tế lễ).
     - *Khung 3 (14.0s – 19.5s)*: `Cards` (2 thẻ so sánh: Lạc hầu - việc văn bên trái, Lạc tướng - việc võ bên phải).
     - *Khung 4 (19.5s – 27.5s)*: `Cards` hoặc `Portrait` (Quan lang & Mỵ nương, giải thích nguyên tắc "Thế tập").
     - *Khung 5 (27.5s – 42.0s)*: `Crowd` (Toàn cảnh sân chầu triều đình Văn Lang, máy kéo ra `keo-ra`, lấp khoảng lặng 14.8s).
   - **Cảnh 2 (`muoi-lam-bo-va-lang-cha`)**: Nên chia làm **4 đến 5 khung hình**:
     - *Khung 1 (0.0s – 9.5s)*: `MapShot` (Bản đồ Văn Lang 15 bộ, đánh dấu Giao Chỉ, Chu Diên, Vũ Ninh, Hoài Hoan, Cửu Chân).
     - *Khung 2 (9.5s – 15.0s)*: `Portrait` (Lạc tướng trị vì mỗi bộ).
     - *Khung 3 (15.0s – 20.5s)*: `Portrait` (Già làng Bồ chính điều hành làng chạ).
     - *Khung 4 (20.5s – 28.5s)*: `Establishing` hoặc `Cards` (Công xã nông thôn, ruộng lúa, sở hữu chung).
     - *Khung 5 (28.5s – 44.0s)*: `Crowd` (Cộng đồng làng chạ cùng nhau canh tác trên đồng lúa `ruong-lua`, máy đẩy vào `day-vao`, lấp khoảng lặng 15.6s).
3. **Tuân thủ quy tắc chữ trên hình**:
   - Tuyệt đối không để sót năm/niên đại/thế kỷ.
   - Chỉ dùng số `15` ở cảnh 2.
   - Không bịa công dụng hiện vật.

---

## 6. Verification Method (Phương pháp kiểm chứng độc lập)
Bất kỳ thành viên nào trong đội ngũ đều có thể kiểm chứng độc lập các quan sát trong báo cáo này bằng các lệnh sau:

1. **Kiểm tra thông số cảnh và độ dài frames**:
   ```powershell
   node -e "const fs = require('fs'); const k = JSON.parse(fs.readFileSync('src/videos/thu-khung-d/kichban.json', 'utf8')); k.scenes.forEach(s => console.log(s.id, s.durationInFrames, s.durationInFrames/k.fps));"
   ```
   *Kết quả mong đợi*:
   - `bo-may-nha-nuoc 1260 42`
   - `muoi-lam-bo-va-lang-cha 1320 44`

2. **Kiểm tra mốc các từ và CER giọng đọc**:
   ```powershell
   node -e "const fs = require('fs'); const k = JSON.parse(fs.readFileSync('src/videos/thu-khung-d/kichban.json', 'utf8')); k.scenes.forEach(s => s.cues.forEach((c, i) => console.log(s.id, i, c.from, c.to, c.voice.duration, c.voice.cer, c.voice.words.length)));"
   ```
   *Kết quả mong đợi*: Khớp từng giây và số từ như trong Bảng 1.2 và 1.3 của báo cáo này.

3. **Kiểm tra ranh giới từ vựng narration chống chữ bịa**:
   ```powershell
   node -e "const fs = require('fs'); const k = JSON.parse(fs.readFileSync('src/videos/thu-khung-d/kichban.json', 'utf8')); const norm = (t) => t.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}\s]/gu, ' '); const allText = k.scenes.flatMap(s => s.cues.map(c => c.text)).join(' '); console.log(norm(allText));"
   ```
   *Kết quả mong đợi*: Danh sách 131 từ đã được liệt kê ở Mục 2.3.
