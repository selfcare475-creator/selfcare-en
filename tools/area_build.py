#!/usr/bin/env python3
"""Area landing pages (El Gouna, Makadi Bay, Sahl Hasheesh, Soma Bay) x 5 languages.
Hotel lists and fees come from hotel_delivery_fees (snapshot 2/12/2026, T approved showing fees).
Re-run after changing fees/hotels: python3 tools/area_build.py"""
import json, html, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public"
BASE = "https://selfcare-en.com"
WA = "https://wa.me/201501401776"
MAPS = "https://www.google.com/maps/search/?api=1&query=Self+Care+Pharmacy+Hurghada&query_place_id=ChIJz3J1UgCHUhQRPFgtITmletw"

AREAS = {
 "el-gouna": dict(fee=400, geo=(27.395, 33.678), hotels=["Ancient Sands El Gouna","Casa Cook El Gouna","Cook's Club El Gouna","Creek Hotel","Dawar El Omda El Gouna","Fanadir Hotel El Gouna","La Maison Bleue El Gouna","Mangroovy El Gouna","Mosaique Hotel El Gouna","Movenpick Resort & Spa El Gouna","Steigenberger Golf Resort El Gouna","Sultan Bey El Gouna","The Three Corners Ocean View El Gouna"],
   name=dict(en="El Gouna",de="El Gouna",ru="Эль-Гуна",cs="El Gouna",pl="El Gouna"),
   loc=dict(en="in El Gouna",de="in El Gouna",ru="в Эль-Гуне",cs="v El Gouně",pl="w El Gounie")),
 "makadi-bay": dict(fee=400, geo=(26.99, 33.89), hotels=["Albatros Makadi Resort","Cleopatra Luxury Resort Makadi Bay","Grand Waterworld Makadi","Harmony Makadi Bay","Iberotel Makadi Beach","Jaz Aquaviva","Jaz Makadi Blue","Jaz Makadi Gardens","Jaz Makadi Oasis Resort","Jaz Makadi Saraya Palms","Jaz Makadi Saraya Resort","Jaz Makadi Star & Spa","Jaz Makadina Resort","Jaz Palmariva Beach","Labranda Club Makadi Resort","Labranda Garden Makadi","Labranda Royal Makadi Resort","Lemon & Soul Makadi","Makadi Bay Hotel","Makadi Heights","Makadi Palace","Makadi Spa Hotel","Pickalbatros Makadi Aqua Park","Prima Life Makadi Resort & Spa","Royal Pharaohs Makadi","Serenity Makadi Beach","Siva Golden Bay Makadi","Sol Y Mar Makadi Sun","Steigenberger Makadi","Stella Beach Resort & Spa Makadi Bay","Stella Di Mare Makadi Bay","Stella Gardens Resort & Spa Makadi Bay","Sunrise Royal Makadi Resort","The Club Azur Resort","The Grand Makadi","Tia Heights Makadi Bay","TUI Blue Makadi Gardens","Xanadu Makadi Bay"],
   name=dict(en="Makadi Bay",de="Makadi Bay",ru="Макади-Бэй",cs="Makadi Bay",pl="Makadi Bay"),
   loc=dict(en="in Makadi Bay",de="in Makadi Bay",ru="в Макади-Бэй",cs="v Makadi Bay",pl="w Makadi Bay")),
 "sahl-hasheesh": dict(fee=300, geo=(27.04, 33.88), hotels=["Al Kasr Sahl Hasheesh","Azzurra Sahl Hasheesh","Baron Palace Sahl Hasheesh","Gravity Sahl Hasheesh Resort","Kai Sahl Hasheesh","Kaisol Romance Resort Sahl Hasheesh","Old Palace Resort Sahl Hasheesh","Premier Le Reve Hotel & Spa","Pyramisa Beach Resort Sahl Hasheesh","Serenity Sahl Hasheesh","The Oberoi Sahl Hasheesh","The V Luxury Resort Sahl Hasheesh","Tropitel Sahl Hasheesh Resort","Veranda Sahl Hasheesh Resort","Zen Resort Sahl Hasheesh"],
   name=dict(en="Sahl Hasheesh",de="Sahl Hasheesh",ru="Сахль-Хашиш",cs="Sahl Hasheesh",pl="Sahl Hasheesh"),
   loc=dict(en="in Sahl Hasheesh",de="in Sahl Hasheesh",ru="в Сахль-Хашише",cs="v Sahl Hasheesh",pl="w Sahl Hasheesh")),
 "soma-bay": dict(fee=700, geo=(26.85, 33.98), hotels=["Amarina Abu Soma Resort","Amwaj Beach Club Abu Soma","Aqua Mondo Abu Soma","Caribbean World Soma Bay","Eagles Paradise Abu Soma Resort","Imperial Shams Abu Soma","Jaz Soma Beach","Kempinski Soma Bay","Lamar Resort Abu Soma","Movenpick Soma Bay","Robinson Soma Bay","Sentido Palm Royale Soma Bay","Shams Prestige Abu Soma","Sheraton Soma Bay","Solymar Soma Beach","Steigenberger Resort Ras Soma","Sun Beach Hotel Abu Soma","The Breakers Soma Bay","The Cascades Soma Bay"],
   name=dict(en="Soma Bay & Abu Soma",de="Soma Bay & Abu Soma",ru="Сома-Бэй и Абу-Сома",cs="Soma Bay a Abu Soma",pl="Soma Bay i Abu Soma"),
   loc=dict(en="in Soma Bay and Abu Soma",de="in Soma Bay und Abu Soma",ru="в Сома-Бэй и Абу-Сома",cs="v Soma Bay a Abu Soma",pl="w Soma Bay i Abu Soma")),
}

LANGS = {
 "en": dict(suffix="", site="/", label="English",
  title="Pharmacy delivery to hotels {loc} – Self Care Pharmacy",
  desc="Licensed Hurghada pharmacy delivering to {n} hotels {loc} the same day, 12:00–23:00. Delivery fee {fee} EGP, official prices, pay on delivery.",
  h1="Pharmacy delivery to your hotel {loc}",
  intro="Staying {loc}? Self Care Pharmacy, a licensed pharmacy in Hurghada, delivers medicines, sun care, vitamins, baby care and travel essentials to your hotel. You order online or on WhatsApp in your own language.",
  facts=["Same-day delivery, every day 12:00–23:00 – you choose the time.",
         "Delivery fee {loc}: {fee} EGP, shown before you order.",
         "Official Egyptian prices printed on the box – no tourist mark-up.",
         "Pay on delivery: cash (EGP, EUR, USD) or card. Nothing in advance.",
         "Minimum order 500 EGP. We deliver to your hotel's reception or gate."],
  hotels_h="Hotels {loc} we deliver to ({n})",
  hotels_note="Your hotel is not on the list? Send us its name on WhatsApp and we will tell you the delivery fee.",
  how_h="How to order", how=["Open selfcare-en.com and add products to your basket.","Type your hotel name and choose a delivery time.","We confirm on WhatsApp and bring the order to your hotel – you pay when you receive it."],
  order="Order online", more="Questions and answers", faq="/faq"),
 "de": dict(suffix="-de", site="/?lang=de", label="Deutsch",
  title="Apotheke mit Lieferung ins Hotel {loc} – Self Care Pharmacy",
  desc="Lizenzierte Apotheke aus Hurghada, liefert am selben Tag in {n} Hotels {loc}, 12:00–23:00 Uhr. Liefergebühr {fee} EGP, offizielle Preise, Zahlung bei Lieferung.",
  h1="Apotheke mit Lieferung in Ihr Hotel {loc}",
  intro="Sie machen Urlaub {loc}? Self Care Pharmacy, eine lizenzierte Apotheke in Hurghada, liefert Medikamente, Sonnenschutz, Vitamine, Babypflege und Reisebedarf in Ihr Hotel. Sie bestellen online oder per WhatsApp in Ihrer Sprache.",
  facts=["Lieferung am selben Tag, täglich 12:00–23:00 Uhr – Sie wählen die Uhrzeit.",
         "Liefergebühr {loc}: {fee} EGP, vor der Bestellung sichtbar.",
         "Offizielle ägyptische Preise, aufgedruckt auf der Packung – kein Touristenaufschlag.",
         "Zahlung bei Lieferung: bar (EGP, EUR, USD) oder mit Karte. Nichts im Voraus.",
         "Mindestbestellwert 500 EGP. Wir liefern an die Rezeption oder das Tor Ihres Hotels."],
  hotels_h="Hotels {loc}, in die wir liefern ({n})",
  hotels_note="Ihr Hotel ist nicht dabei? Schicken Sie uns den Namen per WhatsApp, und wir nennen Ihnen die Liefergebühr.",
  how_h="So bestellen Sie", how=["Öffnen Sie selfcare-en.com und legen Sie Produkte in den Warenkorb.","Geben Sie Ihr Hotel ein und wählen Sie die Lieferzeit.","Wir bestätigen per WhatsApp und bringen die Bestellung ins Hotel – Sie zahlen bei Erhalt."],
  order="Online bestellen", more="Fragen und Antworten", faq="/faq-de"),
 "ru": dict(suffix="-ru", site="/?lang=ru", label="Русский",
  title="Аптека с доставкой в отель {loc} – Self Care Pharmacy",
  desc="Лицензированная аптека Хургады доставляет в {n} отелей {loc} в тот же день, 12:00–23:00. Доставка {fee} EGP, официальные цены, оплата при получении.",
  h1="Аптека с доставкой в ваш отель {loc}",
  intro="Отдыхаете {loc}? Self Care Pharmacy – лицензированная аптека в Хургаде – доставляет лекарства, средства от солнца, витамины, детские товары и всё нужное в поездке прямо в ваш отель. Заказ – онлайн или в WhatsApp на вашем языке.",
  facts=["Доставка в тот же день, ежедневно 12:00–23:00 – время выбираете вы.",
         "Стоимость доставки {loc}: {fee} EGP, видна до оформления заказа.",
         "Официальные египетские цены, напечатанные на упаковке, – без наценки для туристов.",
         "Оплата при получении наличными (EGP, EUR, USD), после проверки заказа. Ничего заранее.",
         "Минимальный заказ 500 EGP. Доставляем на ресепшен или к воротам отеля."],
  hotels_h="Отели {loc}, куда мы доставляем ({n})",
  hotels_note="Вашего отеля нет в списке? Напишите нам его название в WhatsApp, и мы скажем стоимость доставки.",
  how_h="Как заказать", how=["Откройте selfcare-en.com/?lang=ru и добавьте товары в корзину.","Введите название отеля и выберите время доставки.","Мы подтвердим заказ в WhatsApp и привезём его в отель – оплата при получении."],
  order="Заказать онлайн", more="Вопросы и ответы", faq="/faq-ru"),
 "cs": dict(suffix="-cs", site="https://selfcare-en.com/?lang=cs", label="Čeština",
  title="Lékárna s doručením do hotelu {loc} – Self Care Pharmacy",
  desc="Licencovaná lékárna z Hurghady doručuje do {n} hotelů {loc} ještě týž den, 12:00–23:00. Doručení {fee} EGP, oficiální ceny, platba při převzetí.",
  h1="Lékárna s doručením do vašeho hotelu {loc}",
  intro="Jste na dovolené {loc}? Self Care Pharmacy, licencovaná lékárna v Hurghadě, vám doručí léky, opalovací krémy, vitamíny, dětskou péči i cestovní potřeby až do hotelu. Objednáte online nebo přes WhatsApp ve svém jazyce.",
  facts=["Doručení týž den, denně 12:00–23:00 – čas si vyberete.",
         "Cena doručení {loc}: {fee} EGP, uvidíte ji před objednáním.",
         "Oficiální egyptské ceny vytištěné na krabičce – žádná přirážka pro turisty.",
         "Platba při převzetí: hotově (EGP, EUR, USD) nebo kartou. Nic předem.",
         "Minimální objednávka 500 EGP. Doručujeme na recepci nebo k bráně hotelu."],
  hotels_h="Hotely {loc}, kam doručujeme ({n})",
  hotels_note="Váš hotel v seznamu není? Pošlete nám jeho název přes WhatsApp a řekneme vám cenu doručení.",
  how_h="Jak objednat", how=["Otevřete selfcare-en.com a vložte produkty do košíku.","Napište název hotelu a vyberte čas doručení.","Potvrdíme přes WhatsApp a přivezeme objednávku do hotelu – platíte při převzetí."],
  order="Objednat online", more="Otázky a odpovědi", faq="/faq-cs"),
 "pl": dict(suffix="-pl", site="/?lang=pl", label="Polski",
  title="Apteka z dostawą do hotelu {loc} – Self Care Pharmacy",
  desc="Licencjonowana apteka z Hurghady dostarcza do {n} hoteli {loc} tego samego dnia, 12:00–23:00. Dostawa {fee} EGP, oficjalne ceny, płatność przy odbiorze.",
  h1="Apteka z dostawą do Twojego hotelu {loc}",
  intro="Wypoczywasz {loc}? Self Care Pharmacy, licencjonowana apteka w Hurghadzie, dostarcza leki, kremy z filtrem, witaminy, artykuły dla dzieci i rzeczy na wyjazd prosto do hotelu. Zamawiasz online lub przez WhatsApp w swoim języku.",
  facts=["Dostawa tego samego dnia, codziennie 12:00–23:00 – godzinę wybierasz sam.",
         "Koszt dostawy {loc}: {fee} EGP, widoczny przed zamówieniem.",
         "Oficjalne egipskie ceny wydrukowane na opakowaniu – bez marży dla turystów.",
         "Płatność przy odbiorze: gotówką (EGP, EUR, USD) lub kartą. Nic z góry.",
         "Minimalne zamówienie 500 EGP. Dostarczamy do recepcji lub bramy hotelu."],
  hotels_h="Hotele {loc}, do których dostarczamy ({n})",
  hotels_note="Twojego hotelu nie ma na liście? Napisz nam jego nazwę na WhatsApp, a podamy koszt dostawy.",
  how_h="Jak zamówić", how=["Otwórz selfcare-en.com/?lang=pl i dodaj produkty do koszyka.","Wpisz nazwę hotelu i wybierz godzinę dostawy.","Potwierdzimy na WhatsApp i przywieziemy zamówienie do hotelu – płacisz przy odbiorze."],
  order="Zamów online", more="Pytania i odpowiedzi", faq="/faq-pl"),
}

CSS = """:root{--o:#E8561C;--n:#1F3151;--bg:#FAF7F4;--line:#EADFD6;--mut:#5b6578}
*{box-sizing:border-box}
body{margin:0;font-family:Nunito,"Segoe UI",Arial,sans-serif;color:var(--n);background:var(--bg);line-height:1.65}
header{background:var(--o);color:#fff;padding:16px}
header a{color:#fff;text-decoration:none;font-weight:900;font-size:19px}
nav.lang{background:#fff;border-bottom:1px solid var(--line);display:flex;gap:6px;overflow-x:auto;padding:10px 16px}
nav.lang a{flex:0 0 auto;text-decoration:none;color:var(--n);font-weight:800;font-size:13px;border:1px solid var(--line);border-radius:999px;padding:5px 12px;background:#fff}
nav.lang a[aria-current]{background:var(--n);color:#fff;border-color:var(--n)}
main{max-width:760px;margin:0 auto;padding:8px 16px 40px}
h1{font-size:23px;line-height:1.25;margin:18px 0 8px}
h2{font-size:17px;margin:22px 0 6px}
.box{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin:12px 0}
.box ul{margin:0;padding-left:20px}.box li{margin:4px 0}
ul.hotels{columns:2;column-gap:24px;padding-left:20px;margin:6px 0}
ul.hotels li{break-inside:avoid;margin:2px 0}
@media(max-width:520px){ul.hotels{columns:1}}
.note{color:var(--mut);font-size:14.5px}
a{color:var(--o)}
.cta{display:inline-block;background:var(--n);color:#fff;text-decoration:none;font-weight:800;border-radius:999px;padding:10px 18px;margin:8px 8px 4px 0}
.cta.wa{background:#1f9d55}
footer{text-align:center;color:var(--mut);font-size:13px;padding:18px 16px 28px}
:focus-visible{outline:3px solid var(--o);outline-offset:2px}"""

def slug(area, lang): return f"pharmacy-{area}{LANGS[lang]['suffix']}"

def build(area, lang):
    a, L, e = AREAS[area], LANGS[lang], html.escape
    n = len(a["hotels"]); loc = a["loc"][lang]
    f = lambda s: s.format(loc=loc, n=n, fee=a["fee"], name=a["name"][lang])
    url = f"{BASE}/{slug(area, lang)}"
    alts = "\n".join(f'<link rel="alternate" hreflang="{l}" href="{BASE}/{slug(area, l)}">' for l in LANGS)
    alts += f'\n<link rel="alternate" hreflang="x-default" href="{BASE}/{slug(area, "en")}">'
    ld = {"@context": "https://schema.org", "@type": "Service", "@id": url + "#service", "url": url, "inLanguage": lang,
          "name": f(L["h1"]), "serviceType": "Pharmacy delivery to hotels",
          "provider": {"@type": "Pharmacy", "@id": f"{BASE}/#el-mina", "name": "Self Care Pharmacy", "telephone": "+201501401776", "url": f"{BASE}/",
                       "address": {"@type": "PostalAddress", "streetAddress": "Next to El Mina Mosque, El Mina", "addressLocality": "Hurghada", "addressCountry": "EG"}},
          "areaServed": {"@type": "Place", "name": AREAS[area]["name"]["en"], "geo": {"@type": "GeoCoordinates", "latitude": a["geo"][0], "longitude": a["geo"][1]}},
          "hoursAvailable": {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "12:00", "closes": "23:00"},
          "offers": {"@type": "Offer", "name": "Hotel delivery", "price": a["fee"], "priceCurrency": "EGP"}}
    nav = "".join(f'<a href="/{slug(area, l)}" hreflang="{l}" lang="{l}"' + (' aria-current="page"' if l == lang else "") + f'>{LANGS[l]["label"]}</a>' for l in LANGS)
    others = " · ".join(f'<a href="/{slug(o, lang)}">{e(AREAS[o]["name"][lang])}</a>' for o in AREAS if o != area)
    facts = "".join(f"<li>{e(f(x))}</li>" for x in L["facts"])
    hotels = "".join(f"<li>{e(h)}</li>" for h in a["hotels"])
    how = "".join(f"<li>{e(x)}</li>" for x in L["how"])
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(f(L['title']))}</title>
<meta name="description" content="{e(f(L['desc']))}">
<link rel="canonical" href="{url}">
{alts}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="{e(f(L['h1']))}">
<meta property="og:description" content="{e(f(L['desc']))}">
<meta property="og:url" content="{url}">
<meta property="og:type" content="website">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<header><a href="{L['site']}">Self Care Pharmacy · Hurghada</a></header>
<nav class="lang" aria-label="Language">{nav}</nav>
<main>
<h1>{e(f(L['h1']))}</h1>
<p>{e(f(L['intro']))}</p>
<div class="box"><ul>{facts}</ul></div>
<h2>{e(f(L['hotels_h']))}</h2>
<div class="box"><ul class="hotels">{hotels}</ul><p class="note">{e(L['hotels_note'])}</p></div>
<h2>{e(L['how_h'])}</h2>
<ol>{how}</ol>
<p><a class="cta" href="{L['site']}">{e(L['order'])}</a><a class="cta wa" href="{WA}" rel="noopener">WhatsApp +20 150 140 1776</a></p>
<p><a href="{L['faq']}">{e(L['more'])}</a> · {others} · <a href="{MAPS}" rel="noopener">Google Maps 5.0 ★</a></p>
</main>
<footer>Self Care Pharmacy · Hurghada, Egypt · +20 150 140 1776</footer>
</body>
</html>
"""

if __name__ == "__main__":
    for area in AREAS:
        for lang in LANGS:
            (ROOT / f"{slug(area, lang)}.html").write_text(build(area, lang), encoding="utf-8")
    print("built", len(AREAS) * len(LANGS), "pages")
