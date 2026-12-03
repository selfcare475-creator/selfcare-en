#!/usr/bin/env python3
"""Update the review numbers shown on selfcare-en.com.
Usage: python3 tools/update_reviews.py <google_count> <google_rating e.g. 5.0> <fb_count> <fb_percent>
Used by the weekly review-count task (T 3/12/2026). Prints what changed."""
import re, sys, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE = ROOT / "tools" / "reviews.json"
g_n, g_r, fb_n, fb_p = int(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
old = json.loads(STATE.read_text())
changed = []

def sub(path, pattern, repl, flags=0):
    p = ROOT / path
    s = p.read_text(encoding="utf-8")
    t, n = re.subn(pattern, repl, s, flags=flags)
    if n and t != s:
        p.write_text(t, encoding="utf-8"); changed.append(f"{path}: {n}")

# home page reviews slide
sub("public/index.html", r"var REV = \{ fb_pct:\d+, fb_n:\d+, g_rating:\"[\d.]+\", g_n:\d+ \};",
    f'var REV = {{ fb_pct:{fb_p}, fb_n:{fb_n}, g_rating:"{g_r}", g_n:{g_n} }};')
# structured data (Google rating) on home + pharmacy-hurghada
for f in ("public/index.html", "public/pharmacy-hurghada.html"):
    sub(f, r'("ratingValue": ?")[\d.]+(", ?"reviewCount": ?")\d+(")', rf'\g<1>{g_r}\g<2>{g_n}\g<3>')
# visible text "(126 reviews)" etc. next to the Google rating
o = old["g_n"]
for f in ("public/pharmacy-hurghada.html", "public/llms.txt"):
    sub(f, rf"\({o}(\s)", rf"({g_n}\1")
STATE.write_text(json.dumps({"g_n": g_n, "g_rating": g_r, "fb_n": fb_n, "fb_pct": fb_p}) + "\n")
print("changed:", changed or "nothing")
