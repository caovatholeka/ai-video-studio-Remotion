# Worker tạo giọng đọc: nạp model MỘT lần, đọc lần lượt mọi câu trong file yêu cầu (JSON) → WAV.
# Chạy bằng Python của môi trường TTS (xem voice.config.json), không chạy bằng Python chung.
#   <python-tts> tts_worker.py request.json
# request.json: {"engine": "vieneu", "items": [{"key", "text", "voice", "ref_audio", "out"}], "result": "result.json"}
# In ra từng dòng JSON (tiến độ) và ghi kết quả vào "result".
import json
import pathlib
import sys
import time

import soundfile as sf


def load_engine(engine: str, language: str = "vi"):
    if engine == "vieneu":
        from vieneu import Vieneu

        tts = Vieneu()

        def synth(item):
            if item.get("ref_audio"):
                return tts.infer(item["text"], ref_audio=item["ref_audio"])
            return tts.infer(item["text"], voice=item.get("voice") or None)

        def save(audio, path):
            tts.save(audio, path)

        # Trên GPU (backend pytorch) đọc THEO LÔ: nhiều câu cùng giọng chạy chung một lượt → nhanh ~3 lần
        # và GPU làm việc thật (đọc từng câu thì GPU gần như rảnh, CPU phải điều phối liên tục).
        synth_batch = None
        if getattr(tts, "backend", "") == "pytorch" and hasattr(tts, "infer_batch"):

            def synth_batch(items):
                first = items[0]
                if first.get("ref_audio"):
                    return tts.infer_batch([i["text"] for i in items], ref_audio=first["ref_audio"])
                return tts.infer_batch([i["text"] for i in items], voice=first.get("voice") or None)

        voices = [v[0] if isinstance(v, (list, tuple)) else v for v in tts.list_preset_voices()]
        return synth, save, voices, synth_batch

    if engine == "omnivoice":
        # LƯU Ý: trọng số OmniVoice là CC-BY-NC — KHÔNG dùng cho video kiếm tiền.
        import torch
        from omnivoice import OmniVoice

        model = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map="cuda:0", dtype=torch.float16)

        def synth(item):
            kw = {"language": "vi"}
            if item.get("ref_audio"):
                kw.update(ref_audio=item["ref_audio"], ref_text=item.get("ref_text"))
            elif item.get("voice"):
                kw["instruct"] = item["voice"]
            return model.generate(text=item["text"], **kw)[0]

        def save(audio, path):
            sf.write(path, audio, 24000)

        return synth, save, [], None

    if engine == "kokoro":
        if language not in ("en-US", "en-GB"):
            raise SystemExit("Kokoro trong pipeline này chỉ hỗ trợ en-US hoặc en-GB.")
        import numpy as np
        from kokoro import KPipeline

        code = "a" if language == "en-US" else "b"
        tts = KPipeline(lang_code=code)
        default_voice = "am_michael" if code == "a" else "bf_emma"

        def synth(item):
            if item.get("ref_audio"):
                raise ValueError("Kokoro không hỗ trợ ref_audio; chọn một giọng preset tiếng Anh.")
            voice = item.get("voice") or default_voice
            if not voice.startswith(code):
                raise ValueError(f"Giọng {voice} không khớp ngôn ngữ {language}.")
            chunks = [np.asarray(audio, dtype=np.float32) for _, _, audio in tts(item["text"], voice=voice)]
            if not chunks:
                raise ValueError("Kokoro không tạo được âm thanh cho câu này.")
            gap = np.zeros(int(0.12 * 24000), dtype=np.float32)
            return np.concatenate([part for i, chunk in enumerate(chunks) for part in ((gap, chunk) if i else (chunk,))])

        def save(audio, output):
            sf.write(output, audio, 24000)

        return synth, save, [], None

    raise SystemExit(f"Engine không hỗ trợ: {engine}")


BATCH = 16  # số câu mỗi lô (lô to hơn nhanh hơn chút nhưng báo tiến độ thưa hơn; GPU 12 GB chạy được tới 32)


def main():
    req = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    t0 = time.time()
    synth, save, voices, synth_batch = load_engine(req.get("engine", "vieneu"), req.get("language", "vi"))
    print(json.dumps({"event": "loaded", "seconds": round(time.time() - t0, 1), "voices": voices, "batch": bool(synth_batch)}, ensure_ascii=False), flush=True)
    results = {}

    def finish(item, audio, gen_s):
        pathlib.Path(item["out"]).parent.mkdir(parents=True, exist_ok=True)
        save(audio, item["out"])
        info = sf.info(item["out"])
        r = {"key": item["key"], "duration": round(info.frames / info.samplerate, 3), "gen_s": round(gen_s, 2)}
        results[item["key"]] = r
        print(json.dumps({"event": "done", **r}, ensure_ascii=False), flush=True)

    items = req["items"]
    if synth_batch:
        # Gom theo giọng (mỗi lô chỉ một giọng), giữ thứ tự gốc trong từng nhóm.
        groups = {}
        for it in items:
            groups.setdefault((it.get("voice"), it.get("ref_audio")), []).append(it)
        for group in groups.values():
            for i in range(0, len(group), BATCH):
                part = group[i : i + BATCH]
                t = time.time()
                audios = synth_batch(part)
                per = (time.time() - t) / len(part)
                for it, a in zip(part, audios):
                    finish(it, a, per)
    else:
        for it in items:
            t = time.time()
            finish(it, synth(it), time.time() - t)
    ordered = [results[it["key"]] for it in items]
    pathlib.Path(req["result"]).write_text(json.dumps(ordered, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
