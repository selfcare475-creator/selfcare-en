/* SEO texts — one source for: the bottom block of the home page (all languages), the Google title/description
   (SC_SEO), the FAQ for Google (FAQPage), and the extra sections of /pharmacy-hurghada.
   Edit here, then run:  node tools/seo/build_seo.js   (from the repo root)
   Facts only — every line must stay true (hours, areas, fees, minimum order). */

const SEO = {
  en: { html: "en",
    title: "Self Care Pharmacy Hurghada – Pharmacy Near You, Delivered to Your Hotel",
    desc: "Licensed pharmacy in Hurghada with same-day hotel delivery. Fixed prices, Egyptian medicine alternatives and English-speaking pharmacists. Pay on delivery." },
  cs: { html: "cs",
    title: "Self Care Pharmacy Hurghada – lékárna nablízku s doručením do hotelu",
    desc: "Licencovaná lékárna v Hurghadě s doručením do hotelu ještě tentýž den. Pevné ceny, egyptské alternativy léků, web v češtině. Platba při převzetí." },
  sk: { html: "sk",
    title: "Self Care Pharmacy Hurghada – lekáreň nablízku s doručením do hotela",
    desc: "Licencovaná lekáreň v Hurghade s doručením do hotela v ten istý deň. Pevné ceny, egyptské alternatívy liekov, web v slovenčine. Platba pri prevzatí." },
  pl: { html: "pl",
    title: "Self Care Pharmacy Hurghada – apteka w pobliżu z dostawą do hotelu",
    desc: "Licencjonowana apteka w Hurghadzie z dostawą do hotelu tego samego dnia. Stałe ceny, egipskie zamienniki leków, strona po polsku. Płatność przy odbiorze." },
  ru: { html: "ru",
    title: "Self Care Pharmacy Хургада – аптека рядом с доставкой в отель",
    desc: "Лицензированная аптека в Хургаде с доставкой в отель в тот же день. Фиксированные цены, египетские аналоги лекарств, сайт на русском. Оплата при получении." },
  ua: { html: "uk",
    title: "Self Care Pharmacy Хургада – аптека поруч із доставкою в готель",
    desc: "Ліцензована аптека в Хургаді з доставкою в готель того ж дня. Фіксовані ціни, єгипетські аналоги ліків, сайт українською. Оплата при отриманні." },
  de: { html: "de",
    title: "Self Care Pharmacy Hurghada – Apotheke in der Nähe mit Hotellieferung",
    desc: "Lizenzierte Apotheke in Hurghada mit Lieferung ins Hotel am selben Tag. Feste Preise, ägyptische Alternativen zu Medikamenten, Website auf Deutsch. Zahlung bei Lieferung." }
};

/* block: h = title, it = [icon, heading (the search phrase), one short line], fh = FAQ title, fq = [question, answer] */
const BLOCK = {
  en: { h: "Self Care Pharmacy Hurghada – a pharmacy near you",
    it: [
      ["📍", "Pharmacy near me in Hurghada", "2 licensed branches: El Mina & Sherry Street. Open daily 10:00–02:00."],
      ["🏨", "Pharmacy delivery to Hurghada hotels", "Same day, 12:00–23:00: Hurghada, El Gouna, Sahl Hasheesh, Makadi & Soma Bay."],
      ["🏷️", "Fixed Egyptian medicine prices", "The official price printed on the box – no tourist mark-up."],
      ["💊", "Egyptian medicine alternatives", "Send the name or a photo of your medicine – we find the Egyptian equivalent."],
      ["🗣️", "English-speaking pharmacists", "We answer on WhatsApp in English, German, Russian and Czech."],
      ["✅", "Original medicines, pay on delivery", "Licensed pharmacy, genuine products only. Nothing paid in advance."]
    ],
    fh: "Frequently asked questions",
    fq: [
      ["Is there a pharmacy that delivers to my hotel in Hurghada?", "Yes – every day 12:00–23:00 to hotels in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay and Soma Bay. Marsa Alam: next day."],
      ["Are medicine prices fixed?", "Yes. We sell medicines at the official Egyptian price printed on the box."],
      ["How do I pay?", "On delivery: cash in EGP, EUR or USD, or by card (3% fee above 3000 EGP)."],
      ["Minimum order and delivery fee?", "Minimum order 500 EGP. Free delivery to selected hotels; for others the fee is shown before you order."],
      ["Can you find the Egyptian version of my medicine?", "Yes. Send the name, active ingredient or a photo of the box on WhatsApp and our pharmacist will tell you the equivalent."],
      ["Which languages do you speak?", "On WhatsApp we answer in English, German, Russian and Czech. The website is in 7 languages."]
    ] },
  cs: { h: "Self Care Pharmacy Hurghada – lékárna nablízku",
    it: [
      ["📍", "Lékárna nablízku v Hurghadě", "2 licencované pobočky: El Mina a Sherry Street. Denně 10:00–02:00."],
      ["🏨", "Doručení léků do hotelů v Hurghadě", "Tentýž den 12:00–23:00: Hurghada, El Gouna, Sahl Hasheesh, Makadi a Soma Bay."],
      ["🏷️", "Pevné egyptské ceny léků", "Oficiální cena vytištěná na krabičce – žádná přirážka pro turisty."],
      ["💊", "Egyptské alternativy léků", "Pošlete název nebo fotku léku – najdeme egyptskou obdobu."],
      ["🗣️", "Mluvíme česky", "Na WhatsAppu odpovídáme česky, anglicky, německy a rusky."],
      ["✅", "Originální léky, platba při převzetí", "Licencovaná lékárna, jen originální produkty. Nic se neplatí předem."]
    ],
    fh: "Časté dotazy",
    fq: [
      ["Doručuje lékárna v Hurghadě až do hotelu?", "Ano – denně 12:00–23:00 do hotelů v Hurghadě, El Gouně, Sahl Hasheesh, Makadi Bay a Soma Bay. Marsa Alam: další den."],
      ["Jsou ceny léků pevné?", "Ano. Léky prodáváme za oficiální egyptskou cenu vytištěnou na krabičce."],
      ["Jak se platí?", "Při převzetí: hotově v EGP, EUR nebo USD, nebo kartou (nad 3000 EGP poplatek 3 %)."],
      ["Minimální objednávka a doprava?", "Minimální objednávka 500 EGP. Do vybraných hotelů doprava zdarma, u ostatních uvidíte cenu před objednáním."],
      ["Najdete egyptskou verzi mého léku?", "Ano. Pošlete na WhatsApp název, účinnou látku nebo fotku krabičky a lékárník vám řekne obdobu."],
      ["Jakými jazyky mluvíte?", "Na WhatsAppu odpovídáme česky, anglicky, německy a rusky. Web je v 7 jazycích."]
    ] },
  sk: { h: "Self Care Pharmacy Hurghada – lekáreň nablízku",
    it: [
      ["📍", "Lekáreň nablízku v Hurghade", "2 licencované pobočky: El Mina a Sherry Street. Denne 10:00–02:00."],
      ["🏨", "Doručenie liekov do hotelov v Hurghade", "V ten istý deň 12:00–23:00: Hurghada, El Gouna, Sahl Hasheesh, Makadi a Soma Bay."],
      ["🏷️", "Pevné egyptské ceny liekov", "Oficiálna cena vytlačená na škatuľke – žiadna prirážka pre turistov."],
      ["💊", "Egyptské alternatívy liekov", "Pošlite názov alebo fotku lieku – nájdeme egyptskú obdobu."],
      ["🗣️", "Dohovoríte sa po česky", "Na WhatsAppe odpovedáme po česky, anglicky, nemecky a rusky."],
      ["✅", "Originálne lieky, platba pri prevzatí", "Licencovaná lekáreň, iba originálne produkty. Nič sa neplatí vopred."]
    ],
    fh: "Časté otázky",
    fq: [
      ["Doručuje lekáreň v Hurghade až do hotela?", "Áno – denne 12:00–23:00 do hotelov v Hurghade, El Goune, Sahl Hasheesh, Makadi Bay a Soma Bay. Marsa Alam: na druhý deň."],
      ["Sú ceny liekov pevné?", "Áno. Lieky predávame za oficiálnu egyptskú cenu vytlačenú na škatuľke."],
      ["Ako sa platí?", "Pri prevzatí: v hotovosti v EGP, EUR alebo USD, alebo kartou (nad 3000 EGP poplatok 3 %)."],
      ["Minimálna objednávka a doprava?", "Minimálna objednávka 500 EGP. Do vybraných hotelov doprava zadarmo, pri ostatných uvidíte cenu pred objednaním."],
      ["Nájdete egyptskú verziu môjho lieku?", "Áno. Pošlite na WhatsApp názov, účinnú látku alebo fotku škatuľky a lekárnik vám povie obdobu."],
      ["Akými jazykmi hovoríte?", "Na WhatsAppe odpovedáme po česky, anglicky, nemecky a rusky. Web je v 7 jazykoch."]
    ] },
  pl: { h: "Self Care Pharmacy Hurghada – apteka w pobliżu",
    it: [
      ["📍", "Apteka w pobliżu w Hurghadzie", "2 licencjonowane oddziały: El Mina i Sherry Street. Codziennie 10:00–02:00."],
      ["🏨", "Dostawa leków do hoteli w Hurghadzie", "Tego samego dnia 12:00–23:00: Hurghada, El Gouna, Sahl Hasheesh, Makadi i Soma Bay."],
      ["🏷️", "Stałe egipskie ceny leków", "Oficjalna cena wydrukowana na opakowaniu – bez dopłat dla turystów."],
      ["💊", "Egipskie zamienniki leków", "Wyślij nazwę lub zdjęcie leku – znajdziemy egipski odpowiednik."],
      ["🗣️", "Farmaceuci mówiący po angielsku", "Odpowiadamy na WhatsApp po angielsku, niemiecku, rosyjsku i czesku."],
      ["✅", "Oryginalne leki, płatność przy odbiorze", "Licencjonowana apteka, tylko oryginalne produkty. Nic nie płacisz z góry."]
    ],
    fh: "Najczęstsze pytania",
    fq: [
      ["Czy apteka w Hurghadzie dowozi do hotelu?", "Tak – codziennie 12:00–23:00 do hoteli w Hurghadzie, El Gounie, Sahl Hasheesh, Makadi Bay i Soma Bay. Marsa Alam: następnego dnia."],
      ["Czy ceny leków są stałe?", "Tak. Sprzedajemy leki po oficjalnej egipskiej cenie wydrukowanej na opakowaniu."],
      ["Jak się płaci?", "Przy odbiorze: gotówką w EGP, EUR lub USD albo kartą (powyżej 3000 EGP opłata 3%)."],
      ["Minimalne zamówienie i dostawa?", "Minimalne zamówienie 500 EGP. Do wybranych hoteli dostawa gratis, dla pozostałych koszt widać przed zamówieniem."],
      ["Czy znajdziecie egipski odpowiednik mojego leku?", "Tak. Wyślij na WhatsApp nazwę, substancję czynną lub zdjęcie opakowania, a farmaceuta poda odpowiednik."],
      ["W jakich językach mówicie?", "Na WhatsApp odpowiadamy po angielsku, niemiecku, rosyjsku i czesku. Strona jest w 7 językach."]
    ] },
  ru: { h: "Self Care Pharmacy Хургада – аптека рядом",
    it: [
      ["📍", "Аптека рядом в Хургаде", "2 лицензированных филиала: Эль-Мина и Шерри-стрит. Ежедневно 10:00–02:00."],
      ["🏨", "Доставка лекарств в отели Хургады", "В тот же день 12:00–23:00: Хургада, Эль-Гуна, Сахл-Хашиш, Макади и Сома-Бэй."],
      ["🏷️", "Фиксированные египетские цены на лекарства", "Официальная цена, напечатанная на упаковке, – без наценки для туристов."],
      ["💊", "Египетские аналоги лекарств", "Пришлите название или фото лекарства – подберём египетский аналог."],
      ["🗣️", "Говорим по-русски", "Отвечаем в WhatsApp на русском, английском, немецком и чешском."],
      ["✅", "Оригинальные лекарства, оплата при получении", "Лицензированная аптека, только оригинальные товары. Ничего заранее."]
    ],
    fh: "Частые вопросы",
    fq: [
      ["Есть ли в Хургаде аптека с доставкой в отель?", "Да – каждый день 12:00–23:00 в отели Хургады, Эль-Гуны, Сахл-Хашиша, Макади-Бэй и Сома-Бэй. Марса-Алам: на следующий день."],
      ["Цены на лекарства фиксированные?", "Да. Мы продаём лекарства по официальной египетской цене, напечатанной на упаковке."],
      ["Как оплатить?", "При получении: наличными в EGP, EUR или USD или картой (свыше 3000 EGP комиссия 3%)."],
      ["Минимальный заказ и доставка?", "Минимальный заказ 500 EGP. В выбранные отели доставка бесплатна, для остальных стоимость видна до заказа."],
      ["Найдёте египетский аналог моего лекарства?", "Да. Пришлите в WhatsApp название, действующее вещество или фото упаковки – фармацевт подскажет аналог."],
      ["На каких языках вы говорите?", "В WhatsApp отвечаем на русском, английском, немецком и чешском. Сайт – на 7 языках."]
    ] },
  ua: { h: "Self Care Pharmacy Хургада – аптека поруч",
    it: [
      ["📍", "Аптека поруч у Хургаді", "2 ліцензовані філії: Ель-Міна і Шеррі-стріт. Щодня 10:00–02:00."],
      ["🏨", "Доставка ліків у готелі Хургади", "Того ж дня 12:00–23:00: Хургада, Ель-Гуна, Сахл-Хашиш, Макаді і Сома-Бей."],
      ["🏷️", "Фіксовані єгипетські ціни на ліки", "Офіційна ціна, надрукована на упаковці, – без націнки для туристів."],
      ["💊", "Єгипетські аналоги ліків", "Надішліть назву або фото ліків – підберемо єгипетський аналог."],
      ["🗣️", "Фармацевти говорять англійською", "Відповідаємо у WhatsApp англійською, німецькою, російською та чеською."],
      ["✅", "Оригінальні ліки, оплата при отриманні", "Ліцензована аптека, лише оригінальні товари. Нічого наперед."]
    ],
    fh: "Часті запитання",
    fq: [
      ["Чи є в Хургаді аптека з доставкою в готель?", "Так – щодня 12:00–23:00 у готелі Хургади, Ель-Гуни, Сахл-Хашиша, Макаді-Бей і Сома-Бей. Марса-Алам: наступного дня."],
      ["Ціни на ліки фіксовані?", "Так. Ми продаємо ліки за офіційною єгипетською ціною, надрукованою на упаковці."],
      ["Як оплатити?", "При отриманні: готівкою в EGP, EUR або USD чи карткою (понад 3000 EGP комісія 3%)."],
      ["Мінімальне замовлення і доставка?", "Мінімальне замовлення 500 EGP. До вибраних готелів доставка безкоштовна, для інших вартість видно до замовлення."],
      ["Чи знайдете єгипетський аналог моїх ліків?", "Так. Надішліть у WhatsApp назву, діючу речовину або фото упаковки – фармацевт підкаже аналог."],
      ["Якими мовами ви говорите?", "У WhatsApp відповідаємо англійською, німецькою, російською та чеською. Сайт – 7 мовами."]
    ] },
  de: { h: "Self Care Pharmacy Hurghada – Apotheke in der Nähe",
    it: [
      ["📍", "Apotheke in der Nähe in Hurghada", "2 lizenzierte Filialen: El Mina und Sherry Street. Täglich 10:00–02:00 Uhr."],
      ["🏨", "Apotheken-Lieferung in Hotels in Hurghada", "Am selben Tag 12:00–23:00 Uhr: Hurghada, El Gouna, Sahl Hasheesh, Makadi und Soma Bay."],
      ["🏷️", "Feste ägyptische Medikamentenpreise", "Der offizielle Preis auf der Packung – kein Touristenaufschlag."],
      ["💊", "Ägyptische Alternativen zu Medikamenten", "Schicken Sie Namen oder Foto Ihres Medikaments – wir finden das ägyptische Gegenstück."],
      ["🗣️", "Wir sprechen Deutsch", "Wir antworten per WhatsApp auf Deutsch, Englisch, Russisch und Tschechisch."],
      ["✅", "Originale Medikamente, Zahlung bei Lieferung", "Lizenzierte Apotheke, nur Originalprodukte. Nichts im Voraus."]
    ],
    fh: "Häufige Fragen",
    fq: [
      ["Gibt es eine Apotheke in Hurghada, die ins Hotel liefert?", "Ja – täglich 12:00–23:00 Uhr in Hotels in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay und Soma Bay. Marsa Alam: am nächsten Tag."],
      ["Sind die Medikamentenpreise fest?", "Ja. Wir verkaufen Medikamente zum offiziellen ägyptischen Preis, der auf der Packung steht."],
      ["Wie bezahle ich?", "Bei Lieferung: bar in EGP, EUR oder USD oder mit Karte (über 3000 EGP 3% Gebühr)."],
      ["Mindestbestellwert und Liefergebühr?", "Mindestbestellwert 500 EGP. Gratis-Lieferung zu ausgewählten Hotels, sonst sehen Sie die Gebühr vor der Bestellung."],
      ["Finden Sie die ägyptische Version meines Medikaments?", "Ja. Schicken Sie per WhatsApp Namen, Wirkstoff oder ein Foto der Packung – unser Apotheker nennt Ihnen das Gegenstück."],
      ["Welche Sprachen sprechen Sie?", "Per WhatsApp antworten wir auf Deutsch, Englisch, Russisch und Tschechisch. Die Website gibt es in 7 Sprachen."]
    ] },
  /* Arabic: only on /pharmacy-hurghada (the shop never opens in Arabic by itself) */
  ar: { h: "صيدلية سيلف كير الغردقة – صيدلية قريبة منك",
    it: [
      ["📍", "صيدلية قريبة في الغردقة", "فرعين مرخّصين: الميناء وشارع شيري. كل يوم من 10 الصبح لـ 2 بالليل."],
      ["🏨", "توصيل أدوية لفنادق الغردقة", "في نفس اليوم من 12 الضهر لـ 11 بالليل: الغردقة، الجونة، سهل حشيش، مكادي، سوما باي."],
      ["🏷️", "أسعار ثابتة للأدوية المصرية", "السعر الرسمي المطبوع على العلبة، من غير أي زيادة على السياح."],
      ["💊", "بدائل مصرية لأدويتك", "ابعت اسم الدوا أو صورته، ونقولك البديل المصري."],
      ["🗣️", "صيادلة بيتكلموا لغات", "بنرد على واتساب بالإنجليزي والألماني والروسي والتشيكي."],
      ["✅", "أدوية أصلية والدفع عند الاستلام", "صيدلية مرخّصة، منتجات أصلية بس، ومفيش دفع مقدّم."]
    ],
    fh: "", fq: [] }
};

module.exports = { SEO, BLOCK };
