#!/usr/bin/env python3
"""Builds per-language FAQ pages: public/faq.html (en), faq-de, faq-ru, faq-cs, faq-pl.
Facts as of Dec 2026 (T approved the question list 2/12/2026)."""
import json, html, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "public"
BASE = "https://selfcare-en.com"
MAPS = "https://www.google.com/maps/search/?api=1&query=Self+Care+Pharmacy+Hurghada&query_place_id=ChIJz3J1UgCHUhQRPFgtITmletw"
WA = "https://wa.me/201501401776"

PAGES = {
 "en": dict(slug="faq", site="/", label="English",
  title="Pharmacy delivery to your hotel in Hurghada – FAQ | Self Care Pharmacy",
  desc="Answers for tourists: hotel delivery in Hurghada, El Gouna, Sahl Hasheesh, Makadi and Soma Bay, free delivery hotels, opening hours, prices, payment and languages.",
  h1="Pharmacy delivery to your hotel in Hurghada – questions and answers",
  intro="Self Care Pharmacy is a licensed pharmacy in Hurghada, Egypt. Tourists order online or on WhatsApp in their own language and get their order delivered to the hotel the same day. Here are short answers to the questions we hear most.",
  order="Order online", wa="WhatsApp +20 150 140 1776", maps="Self Care Pharmacy on Google Maps (5.0 ★)",
  qa=[
   ("Is there a pharmacy in Hurghada that delivers to my hotel?",
    "Yes. Self Care Pharmacy is a licensed pharmacy in Hurghada. You order on selfcare-en.com or on WhatsApp in your language, and we deliver to your hotel the same day."),
   ("Which areas and hotels do you deliver to?",
    "Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay and Soma Bay – 231 hotels are listed on our website. Marsa Alam gets next-day delivery."),
   ("Is hotel delivery free?",
    "Delivery is free to 57 hotels. For every other hotel the delivery fee is shown on the website before you order."),
   ("When do you deliver and how fast?",
    "Every day from 12:00 to 23:00, on the same day. You choose the delivery time that suits you when you order."),
   ("What are the pharmacy's opening hours?",
    "Both branches are open every day from 10:00 to 02:00."),
   ("Do tourists pay higher prices?",
    "No. Medicines are sold at the official Egyptian price printed on the box. There is no tourist mark-up."),
   ("How do I pay?",
    "You pay on delivery, in cash (EGP, EUR or USD) or by card (a 3% card fee applies above 3,000 EGP). Nothing is paid in advance."),
   ("Is there a minimum order?",
    "Yes, the minimum order is 500 EGP."),
   ("Do you deliver to my room?",
    "We deliver to your hotel's reception or gate, and you collect the order there."),
   ("Can you find the Egyptian version of my medicine?",
    "Yes. Send the name, the active ingredient or a photo of the box on WhatsApp, and our pharmacist will tell you the Egyptian equivalent."),
   ("Which languages do you speak?",
    "The website is in 7 languages: English, Czech, Slovak, Polish, German, Russian and Ukrainian. On WhatsApp we reply in your language."),
   ("Is Self Care a real, licensed pharmacy?",
    "Yes. It is a licensed Egyptian pharmacy with two branches you can visit: El Mina, next to El Mina Mosque, and Sherry Street, behind Sherry Hotel, Hurghada."),
   ("What about medicines that must be kept cold?",
    "Products that need refrigeration are delivered in a cooling bag."),
  ]),
 "de": dict(slug="faq-de", site="/?lang=de", label="Deutsch",
  title="Apotheke mit Lieferung ins Hotel in Hurghada – FAQ | Self Care Pharmacy",
  desc="Antworten für Urlauber: Lieferung ins Hotel in Hurghada, El Gouna, Sahl Hasheesh, Makadi und Soma Bay, Hotels mit Gratis-Lieferung, Öffnungszeiten, Preise und Bezahlung.",
  h1="Apotheke mit Lieferung ins Hotel in Hurghada – Fragen und Antworten",
  intro="Self Care Pharmacy ist eine lizenzierte Apotheke in Hurghada, Ägypten. Urlauber bestellen online oder per WhatsApp in ihrer Sprache und bekommen die Bestellung noch am selben Tag ins Hotel geliefert. Hier die kurzen Antworten auf die häufigsten Fragen.",
  order="Online bestellen", wa="WhatsApp +20 150 140 1776", maps="Self Care Pharmacy auf Google Maps (5,0 ★)",
  qa=[
   ("Gibt es in Hurghada eine Apotheke, die ins Hotel liefert?",
    "Ja. Self Care Pharmacy ist eine lizenzierte Apotheke in Hurghada. Sie bestellen auf selfcare-en.com oder per WhatsApp in Ihrer Sprache, und wir liefern noch am selben Tag in Ihr Hotel."),
   ("In welche Orte und Hotels liefern Sie?",
    "Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay und Soma Bay – auf unserer Website sind 231 Hotels gelistet. Nach Marsa Alam liefern wir am nächsten Tag."),
   ("Ist die Lieferung ins Hotel kostenlos?",
    "In 57 Hotels ist die Lieferung kostenlos. Für alle anderen Hotels sehen Sie die Liefergebühr auf der Website, bevor Sie bestellen."),
   ("Wann liefern Sie und wie schnell?",
    "Jeden Tag von 12:00 bis 23:00 Uhr, am selben Tag. Die passende Lieferzeit wählen Sie bei der Bestellung."),
   ("Wann hat die Apotheke geöffnet?",
    "Beide Filialen haben täglich von 10:00 bis 02:00 Uhr geöffnet."),
   ("Zahlen Touristen höhere Preise?",
    "Nein. Medikamente kosten den offiziellen ägyptischen Preis, der auf der Packung aufgedruckt ist. Es gibt keinen Touristenaufschlag."),
   ("Wie bezahle ich?",
    "Sie zahlen bei Lieferung, bar (EGP, EUR oder USD) oder mit Karte (ab 3.000 EGP fällt eine Kartengebühr von 3 % an). Es wird nichts im Voraus bezahlt."),
   ("Gibt es einen Mindestbestellwert?",
    "Ja, der Mindestbestellwert beträgt 500 EGP."),
   ("Liefern Sie bis ins Zimmer?",
    "Wir liefern an die Rezeption oder das Tor Ihres Hotels, dort nehmen Sie die Bestellung entgegen."),
   ("Finden Sie die ägyptische Version meines Medikaments?",
    "Ja. Schicken Sie uns den Namen, den Wirkstoff oder ein Foto der Packung per WhatsApp, und unser Apotheker nennt Ihnen das ägyptische Gegenstück."),
   ("Welche Sprachen sprechen Sie?",
    "Die Website gibt es in 7 Sprachen: Englisch, Tschechisch, Slowakisch, Polnisch, Deutsch, Russisch und Ukrainisch. Auf WhatsApp antworten wir in Ihrer Sprache."),
   ("Ist Self Care eine echte, lizenzierte Apotheke?",
    "Ja. Es ist eine lizenzierte ägyptische Apotheke mit zwei Filialen, die Sie besuchen können: El Mina, neben der El-Mina-Moschee, und Sherry Street, hinter dem Sherry Hotel, Hurghada."),
   ("Was ist mit Medikamenten, die gekühlt werden müssen?",
    "Produkte, die gekühlt werden müssen, liefern wir in einer Kühltasche."),
  ]),
 "ru": dict(slug="faq-ru", site="/?lang=ru", label="Русский",
  title="Аптека с доставкой в отель в Хургаде – вопросы и ответы | Self Care Pharmacy",
  desc="Ответы для туристов: доставка в отель в Хургаде, Эль-Гуне, Сахль-Хашише, Макади и Сома-Бэй, отели с бесплатной доставкой, часы работы, цены и оплата.",
  h1="Аптека с доставкой в отель в Хургаде – вопросы и ответы",
  intro="Self Care Pharmacy – лицензированная аптека в Хургаде, Египет. Туристы заказывают онлайн или в WhatsApp на своём языке и получают заказ в отель в тот же день. Ниже – короткие ответы на самые частые вопросы.",
  order="Заказать онлайн", wa="WhatsApp +20 150 140 1776", maps="Self Care Pharmacy на Google Картах (5,0 ★)",
  qa=[
   ("Есть ли в Хургаде аптека с доставкой в отель?",
    "Да. Self Care Pharmacy – лицензированная аптека в Хургаде. Вы заказываете на selfcare-en.com или в WhatsApp на своём языке, и мы доставляем заказ в ваш отель в тот же день."),
   ("Куда и в какие отели вы доставляете?",
    "Хургада, Эль-Гуна, Сахль-Хашиш, Макади-Бэй и Сома-Бэй – на нашем сайте 231 отель. В Марса-Алам доставляем на следующий день."),
   ("Доставка в отель бесплатная?",
    "В 57 отелей доставка бесплатная. Для остальных отелей стоимость доставки видна на сайте до оформления заказа."),
   ("Когда и как быстро вы доставляете?",
    "Каждый день с 12:00 до 23:00, в тот же день. Удобное время доставки вы выбираете при заказе."),
   ("Часы работы аптеки?",
    "Оба филиала работают ежедневно с 10:00 до 02:00."),
   ("Для туристов цены выше?",
    "Нет. Лекарства продаются по официальной египетской цене, напечатанной на упаковке. Туристической наценки нет."),
   ("Как оплатить?",
    "Оплата при получении наличными – в египетских фунтах, евро или долларах. Заранее ничего платить не нужно: вы платите после того, как получили и проверили заказ."),
   ("Есть ли минимальная сумма заказа?",
    "Да, минимальный заказ – 500 египетских фунтов."),
   ("Вы доставляете в номер?",
    "Мы доставляем на ресепшен или к воротам вашего отеля, там вы и забираете заказ."),
   ("Можете найти египетский аналог моего лекарства?",
    "Да. Пришлите в WhatsApp название, действующее вещество или фото упаковки, и наш фармацевт подскажет египетский аналог."),
   ("На каких языках вы говорите?",
    "Сайт работает на 7 языках: английском, чешском, словацком, польском, немецком, русском и украинском. В WhatsApp мы отвечаем на вашем языке."),
   ("Self Care – настоящая лицензированная аптека?",
    "Да. Это лицензированная египетская аптека с двумя филиалами, куда можно прийти: Эль-Мина, рядом с мечетью Эль-Мина, и улица Шерри, за отелем Sherry, Хургада."),
   ("А лекарства, которые нужно хранить в холоде?",
    "Товары, требующие охлаждения, мы доставляем в сумке-холодильнике."),
  ]),
 "cs": dict(slug="faq-cs", site="https://selfcare-en.com/?lang=cs", label="Čeština",
  title="Lékárna s doručením do hotelu v Hurghadě – časté dotazy | Self Care Pharmacy",
  desc="Odpovědi pro turisty: doručení do hotelu v Hurghadě, El Gouně, Sahl Hasheeshi, Makadi a Soma Bay, hotely s doručením zdarma, otevírací doba, ceny a platba.",
  h1="Lékárna s doručením do hotelu v Hurghadě – otázky a odpovědi",
  intro="Self Care Pharmacy je licencovaná lékárna v Hurghadě v Egyptě. Turisté objednávají online nebo přes WhatsApp ve svém jazyce a objednávku dostanou do hotelu ještě týž den. Tady jsou krátké odpovědi na nejčastější otázky.",
  order="Objednat online", wa="WhatsApp +20 150 140 1776", maps="Self Care Pharmacy na Mapách Google (5,0 ★)",
  qa=[
   ("Je v Hurghadě lékárna, která doručuje do hotelu?",
    "Ano. Self Care Pharmacy je licencovaná lékárna v Hurghadě. Objednáte na selfcare-en.com nebo přes WhatsApp ve svém jazyce a my objednávku doručíme do vašeho hotelu ještě týž den."),
   ("Kam a do kterých hotelů doručujete?",
    "Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay a Soma Bay – na našem webu je 231 hotelů. Do Marsa Alam doručujeme následující den."),
   ("Je doručení do hotelu zdarma?",
    "Do 57 hotelů je doručení zdarma. U ostatních hotelů uvidíte cenu doručení na webu ještě před objednáním."),
   ("Kdy doručujete a jak rychle?",
    "Každý den od 12:00 do 23:00, ještě týž den. Čas doručení si vyberete při objednávce."),
   ("Jaká je otevírací doba lékárny?",
    "Obě pobočky mají otevřeno denně od 10:00 do 02:00."),
   ("Platí turisté vyšší ceny?",
    "Ne. Léky prodáváme za oficiální egyptskou cenu vytištěnou na krabičce. Žádná přirážka pro turisty."),
   ("Jak zaplatím?",
    "Platíte při převzetí, v hotovosti (EGP, EUR nebo USD) nebo kartou (nad 3 000 EGP se účtuje poplatek 3 % za kartu). Nic se neplatí předem."),
   ("Je nějaká minimální objednávka?",
    "Ano, minimální objednávka je 500 EGP."),
   ("Doručujete až na pokoj?",
    "Doručujeme na recepci nebo k bráně vašeho hotelu, kde si objednávku převezmete."),
   ("Najdete egyptskou verzi mého léku?",
    "Ano. Pošlete přes WhatsApp název, účinnou látku nebo fotku krabičky a náš lékárník vám řekne egyptský ekvivalent."),
   ("Jakými jazyky mluvíte?",
    "Web je v 7 jazycích: angličtině, češtině, slovenštině, polštině, němčině, ruštině a ukrajinštině. Na WhatsApp odpovídáme ve vašem jazyce."),
   ("Je Self Care skutečná licencovaná lékárna?",
    "Ano. Je to licencovaná egyptská lékárna se dvěma pobočkami, které můžete navštívit: El Mina, vedle mešity El Mina, a Sherry Street, za hotelem Sherry, Hurghada."),
   ("A co léky, které musí zůstat v chladu?",
    "Produkty, které potřebují chlazení, doručujeme v chladicí tašce."),
  ]),
 "pl": dict(slug="faq-pl", site="/?lang=pl", label="Polski",
  title="Apteka z dostawą do hotelu w Hurghadzie – pytania i odpowiedzi | Self Care Pharmacy",
  desc="Odpowiedzi dla turystów: dostawa do hotelu w Hurghadzie, El Gounie, Sahl Hasheesh, Makadi i Soma Bay, hotele z darmową dostawą, godziny otwarcia, ceny i płatność.",
  h1="Apteka z dostawą do hotelu w Hurghadzie – pytania i odpowiedzi",
  intro="Self Care Pharmacy to licencjonowana apteka w Hurghadzie w Egipcie. Turyści zamawiają online lub przez WhatsApp w swoim języku i dostają zamówienie do hotelu tego samego dnia. Oto krótkie odpowiedzi na najczęstsze pytania.",
  order="Zamów online", wa="WhatsApp +20 150 140 1776", maps="Self Care Pharmacy w Mapach Google (5,0 ★)",
  qa=[
   ("Czy w Hurghadzie jest apteka z dostawą do hotelu?",
    "Tak. Self Care Pharmacy to licencjonowana apteka w Hurghadzie. Zamawiasz na selfcare-en.com lub przez WhatsApp w swoim języku, a my dostarczamy zamówienie do hotelu tego samego dnia."),
   ("Dokąd i do jakich hoteli dostarczacie?",
    "Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay i Soma Bay – na naszej stronie jest 231 hoteli. Do Marsa Alam dostarczamy następnego dnia."),
   ("Czy dostawa do hotelu jest darmowa?",
    "Do 57 hoteli dostawa jest darmowa. Dla pozostałych hoteli koszt dostawy widać na stronie przed złożeniem zamówienia."),
   ("Kiedy dostarczacie i jak szybko?",
    "Codziennie od 12:00 do 23:00, tego samego dnia. Godzinę dostawy wybierasz przy zamówieniu."),
   ("W jakich godzinach otwarta jest apteka?",
    "Oba oddziały są otwarte codziennie od 10:00 do 02:00."),
   ("Czy turyści płacą wyższe ceny?",
    "Nie. Leki sprzedajemy po oficjalnej egipskiej cenie wydrukowanej na opakowaniu. Bez marży dla turystów."),
   ("Jak zapłacić?",
    "Płacisz przy odbiorze, gotówką (EGP, EUR lub USD) albo kartą (powyżej 3000 EGP doliczamy 3% opłaty za kartę). Nic nie płacisz z góry."),
   ("Czy jest minimalna kwota zamówienia?",
    "Tak, minimalne zamówienie to 500 EGP."),
   ("Czy dostarczacie do pokoju?",
    "Dostarczamy do recepcji lub bramy hotelu – tam odbierasz zamówienie."),
   ("Czy znajdziecie egipski odpowiednik mojego leku?",
    "Tak. Wyślij na WhatsApp nazwę, substancję czynną lub zdjęcie opakowania, a nasz farmaceuta poda egipski odpowiednik."),
   ("W jakich językach mówicie?",
    "Strona jest w 7 językach: angielskim, czeskim, słowackim, polskim, niemieckim, rosyjskim i ukraińskim. Na WhatsApp odpowiadamy w Twoim języku."),
   ("Czy Self Care to prawdziwa, licencjonowana apteka?",
    "Tak. To licencjonowana egipska apteka z dwoma oddziałami, które możesz odwiedzić: El Mina, obok meczetu El Mina, oraz Sherry Street, za hotelem Sherry, Hurghada."),
   ("A leki, które trzeba przechowywać w chłodzie?",
    "Produkty wymagające chłodzenia dostarczamy w torbie termicznej."),
  ]),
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
.qa{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin:12px 0}
.qa h2{font-size:16.5px;margin:0 0 4px;line-height:1.35}
.qa p{margin:0}
a{color:var(--o)}
.cta{display:inline-block;background:var(--n);color:#fff;text-decoration:none;font-weight:800;border-radius:999px;padding:10px 18px;margin:8px 8px 4px 0}
.cta.wa{background:#1f9d55}
footer{text-align:center;color:var(--mut);font-size:13px;padding:18px 16px 28px}
:focus-visible{outline:3px solid var(--o);outline-offset:2px}"""

def build(lang, p):
    url = f"{BASE}/{p['slug']}"
    sfx = "" if lang == "en" else "-" + lang
    e = html.escape
    alts = "\n".join(f'<link rel="alternate" hreflang="{l}" href="{BASE}/{q["slug"]}">' for l, q in PAGES.items())
    alts += f'\n<link rel="alternate" hreflang="x-default" href="{BASE}/faq">'
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "@id": url + "#faq", "url": url,
          "inLanguage": lang, "name": p["h1"],
          "about": {"@id": f"{BASE}/#org"},
          "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["qa"]]}
    org = {"@context": "https://schema.org", "@type": "Pharmacy", "@id": f"{BASE}/#el-mina",
           "name": "Self Care Pharmacy", "url": f"{BASE}/", "telephone": "+201501401776",
           "image": f"{BASE}/icon-512.png", "priceRange": "$",
           "address": {"@type": "PostalAddress", "streetAddress": "Next to El Mina Mosque, El Mina", "addressLocality": "Hurghada", "addressRegion": "Red Sea Governorate", "addressCountry": "EG"},
           "geo": {"@type": "GeoCoordinates", "latitude": 27.2315625, "longitude": 33.8398125},
           "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "10:00", "closes": "02:00"}],
           "areaServed": ["Hurghada", "El Gouna", "Sahl Hasheesh", "Makadi Bay", "Soma Bay", "Marsa Alam"],
           "hasMap": MAPS}
    nav = "".join(f'<a href="/{q["slug"]}" hreflang="{l}" lang="{l}"' + (' aria-current="page"' if l == lang else "") + f'>{q["label"]}</a>' for l, q in PAGES.items())
    qas = "\n".join(f'<section class="qa"><h2>{e(q)}</h2><p>{e(a)}</p></section>' for q, a in p["qa"])
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(p['title'])}</title>
<meta name="description" content="{e(p['desc'])}">
<link rel="canonical" href="{url}">
{alts}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="{e(p['h1'])}">
<meta property="og:description" content="{e(p['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:type" content="website">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(org, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<header><a href="{p['site']}">Self Care Pharmacy · Hurghada</a></header>
<nav class="lang" aria-label="Language">{nav}</nav>
<main>
<h1>{e(p['h1'])}</h1>
<p>{e(p['intro'])}</p>
{qas}
<p><a class="cta" href="{p['site']}">{e(p['order'])}</a><a class="cta wa" href="{WA}" rel="noopener">{e(p['wa'])}</a></p>
<p><a href="{MAPS}" rel="noopener">{e(p['maps'])}</a> · <a href="/pharmacy-hurghada">Self Care Pharmacy Hurghada</a></p>
<p><a href="/pharmacy-el-gouna{sfx}">El Gouna</a> · <a href="/pharmacy-makadi-bay{sfx}">Makadi Bay</a> · <a href="/pharmacy-sahl-hasheesh{sfx}">Sahl Hasheesh</a> · <a href="/pharmacy-soma-bay{sfx}">Soma Bay</a></p>
</main>
<footer>Self Care Pharmacy · Hurghada, Egypt · +20 150 140 1776</footer>
</body>
</html>
"""

for lang, p in PAGES.items():
    (ROOT / f"{p['slug']}.html").write_text(build(lang, p), encoding="utf-8")
    print("wrote", p["slug"])
