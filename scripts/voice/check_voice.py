# KIỂM TRA GIỌNG ĐỌC KHI KHÔNG NGHE ĐƯỢC: Whisper nghe lại từng câu → so với câu đọc dự kiến.
# Báo tỉ lệ lỗi ký tự (CER) từng câu; câu nào CER cao = đọc sai/nuốt chữ → tạo lại hoặc sửa "say".
# Ghi thêm mốc thời gian TỪNG TỪ vào kichban.json (cue.voice.words) để làm phụ đề karaoke.
#   <python-tts> scripts/voice/check_voice.py <video-studio-root> <slug>
import json
import pathlib
import re
import subprocess
import sys
import unicodedata

# In tiếng Việt ra console Windows (PowerShell mặc định cp1252) không bị UnicodeEncodeError (KN-017).
for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8")
    except Exception:
        pass

import numpy as np
import torch
from transformers import pipeline

root, slug = pathlib.Path(sys.argv[1]), sys.argv[2]
kb_path = root / "src" / "videos" / slug / "kichban.json"
kb = json.loads(kb_path.read_text(encoding="utf-8"))
language = kb.get("language") or (kb.get("voice", {}).get("language") if isinstance(kb.get("voice"), dict) else None) or "vi"
whisper_language = "vi" if language == "vi" else "en"
norm = lambda s: re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", unicodedata.normalize("NFC", s).lower())).strip()


# Giọng Bắc đọc x=s, tr=ch, r=d=gi → Whisper hay viết sai chính tả dù đọc đúng. So sánh "theo giọng Bắc" để không báo nhầm.
def accent_bac(t):
    t = re.sub(r"\btr", "ch", t)
    t = re.sub(r"\bgi", "d", t)
    t = re.sub(r"\bx", "s", t)
    return re.sub(r"\br", "d", t)


def load_padded(path, pad=0.5):
    # Đệm im lặng 2 đầu: chống Whisper "ảo giác" (bịa câu) với đoạn ngắn bị cắt sát.
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-af", f"adelay={int(pad*1000)}:all=1,apad=pad_dur={pad}", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    return {"raw": np.frombuffer(raw, dtype=np.float32).copy(), "sampling_rate": 16000}, pad


def edit(a, b):
    d = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(b) + 1):
            cur = d[j]
            d[j] = min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] != b[j - 1]))
            prev = cur
    return d[len(b)]


# Đổi chữ số sang chữ (cả câu dự kiến lẫn câu Whisper nghe được, vì Whisper hay viết "1.000", "938").
def spoken(text):
    if language != "vi":
        return text
    out = subprocess.run(["node", str(root / "scripts" / "voice" / "vi-text.mjs"), text], capture_output=True, text=True, encoding="utf-8").stdout
    return out.split("→", 1)[-1].strip() if "→" in out else text


say_of = lambda c: c.get("say") or spoken(c["text"])

asr = pipeline("automatic-speech-recognition", model="openai/whisper-large-v3-turbo", torch_dtype=torch.float16, device="cuda:0")
rows = []
for s in kb["scenes"]:
    for c in s["cues"]:
        if not c.get("voice"):
            continue
        audio = str(root / "public" / c["voice"]["file"])
        ref = norm(say_of(c))
        best = None
        for p in (0.5, 0.0):  # Whisper đôi khi "bịa" câu (vd "Hãy subscribe cho kênh…") → nghe 2 lần, lấy lần khớp nhất
            inp, pad = load_padded(audio, p)
            o = asr(inp, generate_kwargs={"language": whisper_language, "task": "transcribe"}, return_timestamps="word")
            h = norm(spoken(o["text"]))
            compare = accent_bac if language == "vi" else lambda x: x
            score = edit(list(compare(ref)), list(compare(h))) / max(1, len(ref))
            if best is None or score < best[0]:
                best = (score, o, h, pad)
        cer, out, hyp, pad = best
        strict = edit(list(ref), list(hyp)) / max(1, len(ref))
        c["voice"]["words"] = [{"text": w["text"].strip(), "start": round(max(0, w["timestamp"][0] - pad), 2), "end": round(max(0, (w["timestamp"][1] or w["timestamp"][0]) - pad), 2)} for w in out.get("chunks", [])]
        c["voice"]["cer"] = round(cer, 3)
        rows.append((s["id"], round(cer, 3), c["text"][:50], out["text"].strip()[:70]))
        flag = f"  ⚠ KIỂM TRA LẠI → gen-voice --redo {s['id']}#{s['cues'].index(c)}" if cer > 0.08 else ""
        print(json.dumps({"canh": s["id"], "cer": round(cer, 3), "cer_chinh_ta": round(strict, 3), "du_kien": c["text"][:60], "whisper_nghe": out["text"].strip()}, ensure_ascii=False) + flag, flush=True)

kb_path.write_text(json.dumps(kb, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
avg = sum(r[1] for r in rows) / max(1, len(rows))
print(f"TRUNG BÌNH CER = {avg:.3f} trên {len(rows)} câu (≤ 0.05 là tốt; Whisper cũng tự sai một ít với tên riêng).")
