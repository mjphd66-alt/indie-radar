# -*- coding: utf-8 -*-
"""把 saved-cn.js 里每篇的中文朗读稿合成为 mp3（稳健版：分块+重试+断点续传）。
用法：
  python gen_audio.py                       # 生成全部
  python gen_audio.py saved-dan-deepwork    # 只生成指定 id
输出 audio/<id>.mp3
"""
import asyncio, os, sys, re, json, subprocess
import edge_tts

VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+8%"
BASE = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(BASE, "audio")
os.makedirs(AUDIO_DIR, exist_ok=True)


def load_data():
    script = ("global.window={};require('./saved-cn.js');"
              "process.stdout.write(JSON.stringify(window.SAVED_CN));")
    out = subprocess.check_output(["node", "-e", script], cwd=BASE)
    return json.loads(out.decode("utf-8"))


def clean_for_tts(text):
    t = text.replace("`", "").replace("*", "")
    t = re.sub(r"[「」『』“”\"'（）()【】\[\]—–·：:，,；;。\n\r\t]", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def split_chunks(text, size=550):
    """按标点优先切块，每块 <= size 字。"""
    parts = re.split(r"(?<=[。！？!?])", text)
    chunks, cur = [], ""
    for p in parts:
        if len(cur) + len(p) <= size:
            cur += p
        else:
            if cur:
                chunks.append(cur)
            if len(p) > size:
                # 超长句再按长度硬切
                for i in range(0, len(p), size):
                    chunks.append(p[i:i+size])
                cur = ""
            else:
                cur = p
    if cur:
        chunks.append(cur)
    return [c for c in chunks if c.strip()]


async def tts_chunk(text, outfile, attempt=0):
    comm = edge_tts.Communicate(
        text, VOICE, rate=RATE,
        connect_timeout=15, receive_timeout=90,
        max_retries=4, retry_delay=1.5,
    )
    with open(outfile, "wb") as f:
        async for msg in comm.stream():
            if msg["type"] == "audio":
                f.write(msg["data"])


async def synth(id, zhs):
    narration = " ".join(clean_for_tts(z) for z in zhs)
    chunks = split_chunks(narration)
    part_dir = os.path.join(AUDIO_DIR, id + ".parts")
    os.makedirs(part_dir, exist_ok=True)
    print(f"[{id}] {len(narration)} chars -> {len(chunks)} chunks", flush=True)
    for i, ch in enumerate(chunks):
        pf = os.path.join(part_dir, f"{i:04d}.mp3")
        if os.path.exists(pf) and os.path.getsize(pf) > 500:
            continue
        ok = False
        for a in range(3):
            try:
                await tts_chunk(ch, pf)
                if os.path.getsize(pf) > 500:
                    ok = True
                    break
            except Exception as e:
                print(f"  chunk {i} attempt {a+1} failed: {type(e).__name__}", flush=True)
                if os.path.exists(pf):
                    os.remove(pf)
                await asyncio.sleep(2)
        if not ok:
            raise RuntimeError(f"chunk {i} failed after retries")
        print(f"  chunk {i+1}/{len(chunks)} ok ({os.path.getsize(pf)//1024}KB)", flush=True)
    # 合并：MP3 帧可直接顺序拼接
    final = os.path.join(AUDIO_DIR, id + ".mp3")
    tmp = final + ".part"
    with open(tmp, "wb") as out:
        for i in range(len(chunks)):
            pf = os.path.join(part_dir, f"{i:04d}.mp3")
            with open(pf, "rb") as f:
                out.write(f.read())
    os.replace(tmp, final)
    print(f"[{id}] DONE -> {final} ({os.path.getsize(final)//1024} KB, ~{len(narration)//300} min)", flush=True)


async def main():
    data = load_data()
    targets = sys.argv[1:] if len(sys.argv) > 1 else list(data.keys())
    for id in targets:
        if id not in data:
            print("skip unknown", id); continue
        await synth(id, data[id]["zhs"])


if __name__ == "__main__":
    asyncio.run(main())
