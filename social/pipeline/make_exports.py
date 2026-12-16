"""Build platform exports from one base edit. Usage: python3 -I make_exports.py BASE.json [platform ...]
Platforms: tt (TikTok), ig_a / ig_b (Instagram Trial Reels hooks A and B), yt (YouTube Shorts).
Base: {"id", "preset" ("v1" W51 nerves | "v2" ED-forward), "cta_overrides": {platform: {...}}, "board", "shots" (a shot may carry "skip": ["tt"]), "tags", "hooks": {"tt", "ig_a", "ig_b", "yt"}, "hook_until", "hook_y", "captions_after_hook",
       "cta_start_at_caption", "highlight", "out_dir", "cache_dir"}"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FOUR = ["Spectator", "Pressure Cooker", "Bad-Night Loop", "New-Partner Nerves"]
PLAT = {
    "tt":   dict(label="TikTok", title="Which one are you?", items=["Spectator", "Pressure Cooker", "New-Partner Nerves"],
                 sub="“Beat the nerves” · free 3-min quiz", sub2=None, cta="QUIZ IN BIO", panel_y=760, hi=True),
    "ig_a": dict(label="Instagram A", title="Which one are you?", items=FOUR, sub="“Beat the nerves” · free 3-min quiz",
                 sub2="Send this to someone who needs it", cta="LINK IN BIO", panel_y=740, hi=True),
    "ig_b": dict(label="Instagram B", title="Which one are you?", items=FOUR, sub="“Beat the nerves” · free 3-min quiz",
                 sub2="Send this to someone who needs it", cta="LINK IN BIO", panel_y=740, hi=True),
    "yt":   dict(label="YouTube", title="Overthinker?", items=[], sub="“Physical or mental?” · free 2-min quiz",
                 sub2=None, cta="QUIZ LINK ON OUR CHANNEL", panel_y=790, hi=False),
}

THREE = ["Overthinker", "Flow Check", "Mixed Signals"]
QUIZ = "“Physical or mental?” · free 2-min quiz"
PLAT_V2 = {  # ED-forward videos (series.md v2): every platform points to the Physical-or-mental quiz
    "tt":   dict(label="TikTok", title="Which one are you?", items=THREE, sub=QUIZ, sub2=None, cta="QUIZ IN BIO", panel_y=760, hi=False),
    "ig_a": dict(label="Instagram A", title="Which one is he?", items=THREE, sub=QUIZ, sub2="Send this to him", cta="LINK IN BIO", panel_y=740, hi=False),
    "ig_b": dict(label="Instagram B", title="Which one is he?", items=THREE, sub=QUIZ, sub2="Send this to him", cta="LINK IN BIO", panel_y=740, hi=False),
    "yt":   dict(label="YouTube", title="Find out why.", items=[], sub=QUIZ, sub2=None, cta="QUIZ LINK ON OUR CHANNEL", panel_y=790, hi=False),
}
PRESETS = {"v1": PLAT, "v2": PLAT_V2}

def remap_shots(base, key):
    """Drop shots marked "skip": [platform] (e.g. an R2 beat cut from TikTok) and renumber what points at them."""
    keep = [i for i, s in enumerate(base["shots"]) if key not in s.get("skip", [])]; m = {o: n for n, o in enumerate(keep)}
    shots = [{k: v for k, v in base["shots"][i].items() if k != "skip"} for i in keep]
    tags = [dict(t, shot=m[t["shot"]]) for t in base.get("tags", []) if t["shot"] in m]
    bd = base.get("board")
    if bd:
        bd = dict(bd, items=[dict(it, shot=m[it["shot"]]) for it in bd["items"] if it["shot"] in m])
        if bd.get("glow"): bd["glow"] = dict(bd["glow"], shot=m[bd["glow"]["shot"]]) if bd["glow"]["shot"] in m else None
        if bd.get("start"): bd["start"] = dict(bd["start"], shot=m.get(bd["start"]["shot"], 0))
    return shots, tags, bd

def build(base, key):
    p = dict(PRESETS[base.get("preset", "v1")][key], **base.get("cta_overrides", {}).get(key, {})); out_dir = base["out_dir"]; os.makedirs(out_dir, exist_ok=True); os.makedirs(base["cache_dir"], exist_ok=True)
    spec = {k: base[k] for k in ["hook_until", "hook_y"] if k in base}
    spec["shots"], tags, board = remap_shots(base, key)
    if board: spec["board"] = board
    cah = base.get("captions_after_hook", False); spec["captions_after_hook"] = cah.get(key, False) if isinstance(cah, dict) else cah
    spec.update({"tags": tags, "hook": base["hooks"][key], "sfx": True,
                 "out": os.path.join(out_dir, f'{base["id"]} - {p["label"]}.mp4'),
                 "workdir": os.path.join(base["cache_dir"], key), "cache_dir": base["cache_dir"],
                 "cta_overlay": {"start_at_caption": base.get("cta_start_at_caption"), "start": base.get("cta_start"), "title": p["title"], "items": p["items"],
                                 "sub": p["sub"], "sub2": p["sub2"], "cta": p["cta"], "stagger": 0.3, "panel_y": p["panel_y"],
                                 "highlight": base.get("highlight") if p["hi"] else None},
                 "endcard": {"simple": True, "cta": p["cta"], "dur": 1.2}})
    sp = os.path.join(base["cache_dir"], f"spec_{key}.json"); json.dump(spec, open(sp, "w"), indent=1)
    r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "assemble.py"), sp], capture_output=True, text=True)
    try: res = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception: res = {"ok": False, "err": r.stderr[-500:] or r.stdout[-500:]}
    return spec["out"], res

if __name__ == "__main__":
    base = json.load(open(sys.argv[1])); keys = sys.argv[2:] or ["tt", "ig_a", "ig_b", "yt"]
    for k in keys:
        out, res = build(base, k)
        print(json.dumps({"platform": k, "out": out, "ok": res.get("ok"), "err": (res.get("err") or "")[-200:]}))
