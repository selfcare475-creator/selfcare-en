#!/usr/bin/env python3
"""Build public/hotels.html — every hotel we deliver to, with the delivery price.
Input: tools/hotels.json  [{"n":name,"f":fee,"free":bool}]  (export of hotel_delivery_fees, active rows)
Usage: python3 tools/hotels_build.py   (T 3/12/2026)"""
import json, html, pathlib, re, datetime
ROOT = pathlib.Path(__file__).resolve().parent.parent
H = json.loads((ROOT/'tools'/'hotels.json').read_text())
def area(h):
    n = h['n'].lower(); f = h['f']
    if 'gouna' in n or 'makadi' in n: return 'Makadi Bay & El Gouna'
    if 'sahl' in n: return 'Sahl Hasheesh'
    if any(k in n for k in ('soma','safaga','kalawy','abu soma')) or f >= 700: return 'Soma Bay & Safaga'
    if f == 400: return 'Makadi Bay & El Gouna'
    if f == 300: return 'Sahl Hasheesh'
    return 'Hurghada'
ORDER = ['Hurghada','Sahl Hasheesh','Makadi Bay & El Gouna','Soma Bay & Safaga']
groups = {a: [] for a in ORDER}
seen = set()
for h in sorted(H, key=lambda x: x['n'].lower()):
    k = re.sub(r'\W+','',h['n'].lower())
    if k in seen: continue
    seen.add(k); groups[area(h)].append(h)
free_n = sum(1 for h in H if h['free'])
def price(h): return '<b class="free">Free delivery</b>' if h['free'] else f'{int(h["f"])} EGP'
def nice(n): return n if any(c.isupper() for c in n) else n.title()
rows = []
for a in ORDER:
    if not groups[a]: continue
    rows.append(f'<section class="grp"><h2>{html.escape(a)} <small>{len(groups[a])} hotels</small></h2><ul>')
    for h in groups[a]:
        rows.append(f'<li><span>{html.escape(nice(h["n"]))}</span><span>{price(h)}</span></li>')
    rows.append('</ul></section>')
total = sum(len(v) for v in groups.values())
today = datetime.date.today().isoformat()
desc = f"Self Care Pharmacy delivers medicines and pharmacy products to {total} hotels in Hurghada, Sahl Hasheesh, Makadi Bay, El Gouna and Soma Bay. Free delivery to {free_n} hotels; full price list per hotel."
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hotels we deliver to in Hurghada – delivery price per hotel | Self Care Pharmacy</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="https://selfcare-en.com/hotels">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="Pharmacy delivery to your hotel in Hurghada – all hotels and prices">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="https://selfcare-en.com/hotels">
<meta property="og:type" content="website">
<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@type":"WebPage","name":"Hotels Self Care Pharmacy delivers to","url":"https://selfcare-en.com/hotels","dateModified":today,"about":{"@id":"https://selfcare-en.com/#el-mina"},"description":desc})}</script>
<style>:root{{--o:#E8561C;--n:#1F3151;--bg:#FAF7F4;--line:#EADFD6;--mut:#5b6578}}
*{{box-sizing:border-box}}
body{{margin:0;font-family:Nunito,"Segoe UI",Arial,sans-serif;color:var(--n);background:var(--bg);line-height:1.6}}
header{{background:var(--o);color:#fff;padding:16px}}
header a{{color:#fff;text-decoration:none;font-weight:900;font-size:19px}}
main{{max-width:760px;margin:0 auto;padding:8px 16px 40px}}
h1{{font-size:23px;line-height:1.25;margin:18px 0 8px}}
.lead{{margin:0 0 12px}}
.find{{width:100%;height:46px;border:1px solid var(--line);border-radius:14px;padding:0 14px;font:inherit;font-size:16px;background:#fff;margin:6px 0 4px}}
.grp{{background:#fff;border:1px solid var(--line);border-radius:16px;padding:6px 16px 8px;margin:14px 0}}
.grp h2{{font-size:17px;margin:10px 0 6px}}
.grp h2 small{{font-weight:600;color:var(--mut);font-size:13px}}
.grp ul{{list-style:none;margin:0;padding:0}}
.grp li{{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid #f1e8e1;font-size:15px}}
.grp li span:last-child{{white-space:nowrap;font-weight:800}}
.free{{color:#1f9d55}}
.note{{background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 16px;margin:14px 0;font-size:14.5px}}
a{{color:var(--o)}}
.cta{{display:inline-block;background:var(--n);color:#fff;text-decoration:none;font-weight:800;border-radius:999px;padding:10px 18px;margin:8px 8px 4px 0}}
.cta.wa{{background:#1f9d55}}
footer{{text-align:center;color:var(--mut);font-size:13px;padding:18px 16px 28px}}
:focus-visible{{outline:3px solid var(--o);outline-offset:2px}}</style>
</head>
<body>
<header><a href="/">Self Care Pharmacy · Hurghada</a></header>
<main>
<h1>Hotels we deliver to – delivery price per hotel</h1>
<p class="lead">Self Care Pharmacy (licensed pharmacy in Hurghada) delivers medicines, skin care and travel essentials to <b>{total} hotels</b> in Hurghada, Sahl Hasheesh, Makadi Bay, El Gouna and Soma Bay. <b>{free_n} hotels get free delivery.</b> Orders are handed over at the hotel reception, same day. Pay on delivery, cash or card.</p>
<input class="find" type="search" placeholder="Type your hotel name…" aria-label="Find your hotel">
{"".join(rows)}
<div class="note">Your hotel is not on the list? We still deliver across the Hurghada area – send us a message and we will tell you the price. Minimum order 500 EGP. Open every day 10:00–02:00.</div>
<a class="cta" href="/">Order online</a> <a class="cta wa" href="https://wa.me/201501401776">WhatsApp</a>
<p style="margin-top:14px"><a href="/faq">Questions and answers</a></p>
</main>
<footer>Prices in Egyptian pounds (EGP). Updated {today}.</footer>
<script>(function(){{var i=document.querySelector(".find");i.addEventListener("input",function(){{var q=i.value.toLowerCase().replace(/\\s+/g,"");document.querySelectorAll(".grp").forEach(function(g){{var n=0;g.querySelectorAll("li").forEach(function(li){{var ok=!q||li.firstChild.textContent.toLowerCase().replace(/\\s+/g,"").indexOf(q)>=0;li.style.display=ok?"":"none";if(ok)n++;}});g.style.display=n?"":"none";}});}});}})();</script>
</body>
</html>
'''
(ROOT/'public'/'hotels.html').write_text(page, encoding='utf-8')
print(total, free_n)
