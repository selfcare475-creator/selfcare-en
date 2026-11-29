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

/* block: h = title, it = [heading, text] (the search phrases), fh = FAQ title, fq = [question, answer] */
const BLOCK = {
  en: { h: "Self Care Pharmacy Hurghada – a pharmacy near you, delivered to your hotel",
    it: [
      ["Looking for a pharmacy near me in Hurghada?", "Self Care is a licensed pharmacy in Hurghada with two branches – El Mina (next to El Mina Mosque) and Sherry Street. Open every day 10:00–02:00."],
      ["Pharmacy delivery to Hurghada hotels", "Same-day delivery every day 12:00–23:00 to your hotel reception or gate in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay and Soma Bay. Free delivery to selected hotels."],
      ["Fixed, transparent prices", "Every price is shown on the site before you order, in EGP and in your own currency. You pay on delivery – nothing in advance."],
      ["Egyptian medicine alternatives", "Can't find the medicine you use at home? Search the site by active ingredient, or send us the name or a photo of the box on WhatsApp and our pharmacist will suggest the Egyptian equivalent."],
      ["English-speaking pharmacists", "Our pharmacists answer you on WhatsApp in English. The website is also in Czech, Slovak, Polish, German, Russian and Ukrainian."],
      ["Original medicines from a licensed pharmacy", "Only original products from a licensed Egyptian pharmacy. Medicines that need cooling come in a cooling bag."]
    ],
    fh: "Frequently asked questions",
    fq: [
      ["Is there a pharmacy that delivers to my hotel in Hurghada?", "Yes. Self Care Pharmacy delivers every day from 12:00 to 23:00 to hotels in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay and Soma Bay. Marsa Alam: next-day delivery."],
      ["How fast is the delivery?", "Preparation and delivery take at least 90 minutes. You choose the delivery time – today or tomorrow – when you order."],
      ["How do I pay?", "On delivery, after you receive your order: cash in EGP, EUR or USD, or by card. Card payments above 3000 EGP have a 3% fee."],
      ["Is there a minimum order or a delivery fee?", "The minimum order is 500 EGP. Delivery is free to selected hotels; for other hotels the fee is shown before you order."],
      ["Can you find the Egyptian version of my medicine?", "Yes. Send us the name, the active ingredient or a photo of the box on WhatsApp and our pharmacist will tell you the Egyptian equivalent we have."],
      ["Do you speak English?", "Yes. Our pharmacists answer on WhatsApp in English, and you can order on the website in 7 languages."]
    ] },
  cs: { h: "Self Care Pharmacy Hurghada – lékárna nablízku s doručením do hotelu",
    it: [
      ["Hledáte lékárnu v Hurghadě nablízku?", "Self Care je licencovaná lékárna v Hurghadě se dvěma pobočkami – El Mina (vedle mešity El Mina) a Sherry Street. Otevřeno denně 10:00–02:00."],
      ["Doručení z lékárny do hotelů v Hurghadě", "Doručujeme ještě tentýž den, denně 12:00–23:00, na recepci nebo k bráně hotelu v Hurghadě, El Gouně, Sahl Hasheesh, Makadi Bay a Soma Bay. Do vybraných hotelů doprava zdarma."],
      ["Pevné a přehledné ceny", "Každou cenu vidíte na webu ještě před objednáním, v EGP i ve vaší měně. Platíte až při převzetí – nic předem."],
      ["Egyptské alternativy vašich léků", "Nemůžete najít lék, který užíváte doma? Vyhledejte ho na webu podle účinné látky, nebo nám pošlete název či fotku krabičky na WhatsApp a náš lékárník vám doporučí egyptskou obdobu."],
      ["Lékárníci mluví anglicky", "Naši lékárníci vám odpoví na WhatsAppu anglicky. Web je v češtině, slovenštině, angličtině, polštině, němčině, ruštině a ukrajinštině."],
      ["Originální léky z licencované lékárny", "Pouze originální produkty z licencované egyptské lékárny. Léky, které potřebují chlazení, vozíme v chladicí tašce."]
    ],
    fh: "Časté dotazy",
    fq: [
      ["Doručuje nějaká lékárna v Hurghadě až do hotelu?", "Ano. Self Care Pharmacy doručuje denně od 12:00 do 23:00 do hotelů v Hurghadě, El Gouně, Sahl Hasheesh, Makadi Bay a Soma Bay. Marsa Alam: doručení další den."],
      ["Jak rychlé je doručení?", "Příprava a doručení trvá nejméně 90 minut. Čas doručení – dnes nebo zítra – si vyberete při objednávce."],
      ["Jak se platí?", "Při převzetí objednávky: v hotovosti v EGP, EUR nebo USD, nebo kartou. U platby kartou nad 3000 EGP se přičítá poplatek 3 %."],
      ["Je minimální objednávka nebo poplatek za dopravu?", "Minimální objednávka je 500 EGP. Do vybraných hotelů je doprava zdarma, u ostatních uvidíte cenu dopravy před objednáním."],
      ["Najdete egyptskou verzi mého léku?", "Ano. Pošlete nám na WhatsApp název, účinnou látku nebo fotku krabičky a lékárník vám řekne, jakou egyptskou obdobu máme."],
      ["Domluvím se anglicky?", "Ano. Lékárníci odpovídají na WhatsAppu anglicky a na webu objednáte v 7 jazycích včetně češtiny."]
    ] },
  sk: { h: "Self Care Pharmacy Hurghada – lekáreň nablízku s doručením do hotela",
    it: [
      ["Hľadáte lekáreň v Hurghade nablízku?", "Self Care je licencovaná lekáreň v Hurghade s dvoma pobočkami – El Mina (vedľa mešity El Mina) a Sherry Street. Otvorené denne 10:00–02:00."],
      ["Doručenie z lekárne do hotelov v Hurghade", "Doručujeme ešte v ten istý deň, denne 12:00–23:00, na recepciu alebo k bráne hotela v Hurghade, El Goune, Sahl Hasheesh, Makadi Bay a Soma Bay. Do vybraných hotelov doprava zadarmo."],
      ["Pevné a prehľadné ceny", "Každú cenu vidíte na webe ešte pred objednaním, v EGP aj vo vašej mene. Platíte až pri prevzatí – nič vopred."],
      ["Egyptské alternatívy vašich liekov", "Nemôžete nájsť liek, ktorý užívate doma? Vyhľadajte ho na webe podľa účinnej látky, alebo nám pošlite názov či fotku škatuľky na WhatsApp a náš lekárnik vám odporučí egyptskú obdobu."],
      ["Lekárnici hovoria po anglicky", "Naši lekárnici vám odpovedia na WhatsAppe po anglicky. Web je v slovenčine, češtine, angličtine, poľštine, nemčine, ruštine a ukrajinčine."],
      ["Originálne lieky z licencovanej lekárne", "Iba originálne produkty z licencovanej egyptskej lekárne. Lieky, ktoré potrebujú chladenie, vozíme v chladiacej taške."]
    ],
    fh: "Časté otázky",
    fq: [
      ["Doručuje nejaká lekáreň v Hurghade až do hotela?", "Áno. Self Care Pharmacy doručuje denne od 12:00 do 23:00 do hotelov v Hurghade, El Goune, Sahl Hasheesh, Makadi Bay a Soma Bay. Marsa Alam: doručenie na druhý deň."],
      ["Aké rýchle je doručenie?", "Príprava a doručenie trvá najmenej 90 minút. Čas doručenia – dnes alebo zajtra – si vyberiete pri objednávke."],
      ["Ako sa platí?", "Pri prevzatí objednávky: v hotovosti v EGP, EUR alebo USD, alebo kartou. Pri platbe kartou nad 3000 EGP sa pripočíta poplatok 3 %."],
      ["Je minimálna objednávka alebo poplatok za dopravu?", "Minimálna objednávka je 500 EGP. Do vybraných hotelov je doprava zadarmo, pri ostatných uvidíte cenu dopravy pred objednaním."],
      ["Nájdete egyptskú verziu môjho lieku?", "Áno. Pošlite nám na WhatsApp názov, účinnú látku alebo fotku škatuľky a lekárnik vám povie, akú egyptskú obdobu máme."],
      ["Dohovorím sa po anglicky?", "Áno. Lekárnici odpovedajú na WhatsAppe po anglicky a na webe objednáte v 7 jazykoch vrátane slovenčiny."]
    ] },
  pl: { h: "Self Care Pharmacy Hurghada – apteka w pobliżu z dostawą do hotelu",
    it: [
      ["Szukasz apteki w pobliżu w Hurghadzie?", "Self Care to licencjonowana apteka w Hurghadzie z dwoma oddziałami – El Mina (obok meczetu El Mina) i Sherry Street. Otwarte codziennie 10:00–02:00."],
      ["Dostawa z apteki do hoteli w Hurghadzie", "Dowozimy tego samego dnia, codziennie 12:00–23:00, do recepcji lub bramy hotelu w Hurghadzie, El Gounie, Sahl Hasheesh, Makadi Bay i Soma Bay. Do wybranych hoteli dostawa gratis."],
      ["Stałe i przejrzyste ceny", "Każdą cenę widzisz na stronie przed zamówieniem, w EGP i w swojej walucie. Płacisz przy odbiorze – nic z góry."],
      ["Egipskie zamienniki Twoich leków", "Nie możesz znaleźć leku, który bierzesz w domu? Wyszukaj go na stronie po substancji czynnej albo wyślij nam nazwę lub zdjęcie opakowania na WhatsApp, a nasz farmaceuta poleci egipski odpowiednik."],
      ["Farmaceuci mówiący po angielsku", "Nasi farmaceuci odpowiadają na WhatsApp po angielsku. Strona jest też po polsku, czesku, słowacku, niemiecku, rosyjsku i ukraińsku."],
      ["Oryginalne leki z licencjonowanej apteki", "Tylko oryginalne produkty z licencjonowanej egipskiej apteki. Leki wymagające chłodzenia przywozimy w torbie chłodzącej."]
    ],
    fh: "Najczęstsze pytania",
    fq: [
      ["Czy jakaś apteka w Hurghadzie dowozi do hotelu?", "Tak. Self Care Pharmacy dowozi codziennie od 12:00 do 23:00 do hoteli w Hurghadzie, El Gounie, Sahl Hasheesh, Makadi Bay i Soma Bay. Marsa Alam: dostawa następnego dnia."],
      ["Jak szybka jest dostawa?", "Przygotowanie i dostawa trwają co najmniej 90 minut. Godzinę dostawy – dziś lub jutro – wybierasz przy zamówieniu."],
      ["Jak się płaci?", "Przy odbiorze zamówienia: gotówką w EGP, EUR lub USD albo kartą. Przy płatności kartą powyżej 3000 EGP doliczana jest opłata 3%."],
      ["Czy jest minimalne zamówienie lub opłata za dostawę?", "Minimalne zamówienie to 500 EGP. Do wybranych hoteli dostawa jest gratis, dla pozostałych koszt zobaczysz przed zamówieniem."],
      ["Czy znajdziecie egipski odpowiednik mojego leku?", "Tak. Wyślij nam na WhatsApp nazwę, substancję czynną lub zdjęcie opakowania, a farmaceuta powie Ci, jaki egipski odpowiednik mamy."],
      ["Czy mówicie po angielsku?", "Tak. Farmaceuci odpowiadają na WhatsApp po angielsku, a na stronie zamówisz w 7 językach, także po polsku."]
    ] },
  ru: { h: "Self Care Pharmacy Хургада – аптека рядом с доставкой в отель",
    it: [
      ["Ищете аптеку рядом в Хургаде?", "Self Care — лицензированная аптека в Хургаде с двумя филиалами: Эль-Мина (рядом с мечетью Эль-Мина) и Шерри-стрит. Открыто каждый день 10:00–02:00."],
      ["Доставка из аптеки в отели Хургады", "Доставляем в тот же день, ежедневно 12:00–23:00, на ресепшен или к воротам отеля в Хургаде, Эль-Гуне, Сахл-Хашише, Макади-Бэй и Сома-Бэй. В выбранные отели — бесплатно."],
      ["Фиксированные и прозрачные цены", "Все цены видны на сайте до заказа — в египетских фунтах (EGP) и в вашей валюте. Оплата при получении — ничего заранее."],
      ["Египетские аналоги ваших лекарств", "Не можете найти лекарство, которое принимаете дома? Найдите его на сайте по действующему веществу или пришлите нам название или фото упаковки в WhatsApp — фармацевт подберёт египетский аналог."],
      ["Фармацевты говорят по-английски", "Наши фармацевты отвечают в WhatsApp по-английски. Сайт также на русском, украинском, чешском, словацком, польском и немецком."],
      ["Оригинальные лекарства из лицензированной аптеки", "Только оригинальные товары из лицензированной египетской аптеки. Лекарства, которым нужен холод, привозим в термосумке."]
    ],
    fh: "Частые вопросы",
    fq: [
      ["Есть ли в Хургаде аптека с доставкой в отель?", "Да. Self Care Pharmacy доставляет каждый день с 12:00 до 23:00 в отели Хургады, Эль-Гуны, Сахл-Хашиша, Макади-Бэй и Сома-Бэй. Марса-Алам: доставка на следующий день."],
      ["Как быстро доставка?", "Сборка и доставка занимают не меньше 90 минут. Время доставки — сегодня или завтра — вы выбираете при заказе."],
      ["Как оплатить?", "При получении заказа: наличными в EGP, EUR или USD или картой. При оплате картой свыше 3000 EGP добавляется комиссия 3%."],
      ["Есть ли минимальный заказ или плата за доставку?", "Минимальный заказ — 500 EGP. В выбранные отели доставка бесплатна, для остальных стоимость видна до заказа."],
      ["Найдёте египетский аналог моего лекарства?", "Да. Пришлите в WhatsApp название, действующее вещество или фото упаковки — фармацевт скажет, какой египетский аналог у нас есть."],
      ["Вы говорите по-английски?", "Да. Фармацевты отвечают в WhatsApp по-английски, а на сайте можно заказать на 7 языках, в том числе на русском."]
    ] },
  ua: { h: "Self Care Pharmacy Хургада – аптека поруч із доставкою в готель",
    it: [
      ["Шукаєте аптеку поруч у Хургаді?", "Self Care — ліцензована аптека в Хургаді з двома філіями: Ель-Міна (біля мечеті Ель-Міна) і Шеррі-стріт. Відчинено щодня 10:00–02:00."],
      ["Доставка з аптеки в готелі Хургади", "Доставляємо того ж дня, щодня 12:00–23:00, на рецепцію або до воріт готелю в Хургаді, Ель-Гуні, Сахл-Хашиші, Макаді-Бей і Сома-Бей. До вибраних готелів — безкоштовно."],
      ["Фіксовані й прозорі ціни", "Усі ціни видно на сайті до замовлення — в EGP і у вашій валюті. Оплата при отриманні — нічого наперед."],
      ["Єгипетські аналоги ваших ліків", "Не можете знайти ліки, які приймаєте вдома? Знайдіть їх на сайті за діючою речовиною або надішліть нам назву чи фото упаковки у WhatsApp — фармацевт підбере єгипетський аналог."],
      ["Фармацевти говорять англійською", "Наші фармацевти відповідають у WhatsApp англійською. Сайт також українською, російською, чеською, словацькою, польською та німецькою."],
      ["Оригінальні ліки з ліцензованої аптеки", "Лише оригінальні товари з ліцензованої єгипетської аптеки. Ліки, яким потрібен холод, привозимо в термосумці."]
    ],
    fh: "Часті запитання",
    fq: [
      ["Чи є в Хургаді аптека з доставкою в готель?", "Так. Self Care Pharmacy доставляє щодня з 12:00 до 23:00 у готелі Хургади, Ель-Гуни, Сахл-Хашиша, Макаді-Бей і Сома-Бей. Марса-Алам: доставка наступного дня."],
      ["Як швидко доставка?", "Збирання і доставка займають щонайменше 90 хвилин. Час доставки — сьогодні чи завтра — ви обираєте під час замовлення."],
      ["Як оплатити?", "При отриманні замовлення: готівкою в EGP, EUR або USD чи карткою. При оплаті карткою понад 3000 EGP додається комісія 3%."],
      ["Чи є мінімальне замовлення або плата за доставку?", "Мінімальне замовлення — 500 EGP. До вибраних готелів доставка безкоштовна, для інших вартість видно до замовлення."],
      ["Чи знайдете єгипетський аналог моїх ліків?", "Так. Надішліть у WhatsApp назву, діючу речовину або фото упаковки — фармацевт скаже, який єгипетський аналог у нас є."],
      ["Ви говорите англійською?", "Так. Фармацевти відповідають у WhatsApp англійською, а на сайті можна замовити 7 мовами, зокрема українською."]
    ] },
  de: { h: "Self Care Pharmacy Hurghada – Apotheke in der Nähe mit Lieferung ins Hotel",
    it: [
      ["Apotheke in der Nähe in Hurghada gesucht?", "Self Care ist eine lizenzierte Apotheke in Hurghada mit zwei Filialen – El Mina (neben der El-Mina-Moschee) und Sherry Street. Täglich geöffnet 10:00–02:00 Uhr."],
      ["Apotheken-Lieferung in Hotels in Hurghada", "Lieferung am selben Tag, täglich 12:00–23:00 Uhr, an die Rezeption oder das Hoteltor in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay und Soma Bay. Gratis-Lieferung zu ausgewählten Hotels."],
      ["Feste, transparente Preise", "Jeden Preis sehen Sie vor der Bestellung auf der Website, in EGP und in Ihrer Währung. Bezahlt wird bei Lieferung – nichts im Voraus."],
      ["Ägyptische Alternativen zu Ihren Medikamenten", "Sie finden Ihr Medikament von zu Hause nicht? Suchen Sie auf der Website nach dem Wirkstoff oder schicken Sie uns den Namen oder ein Foto der Packung per WhatsApp – unser Apotheker nennt Ihnen das ägyptische Gegenstück."],
      ["Englischsprachige Apotheker", "Unsere Apotheker antworten Ihnen per WhatsApp auf Englisch. Die Website gibt es auch auf Deutsch, Tschechisch, Slowakisch, Polnisch, Russisch und Ukrainisch."],
      ["Originale Medikamente aus einer lizenzierten Apotheke", "Nur Originalprodukte aus einer lizenzierten ägyptischen Apotheke. Kühlpflichtige Medikamente kommen in einer Kühltasche."]
    ],
    fh: "Häufige Fragen",
    fq: [
      ["Gibt es eine Apotheke in Hurghada, die ins Hotel liefert?", "Ja. Self Care Pharmacy liefert täglich von 12:00 bis 23:00 Uhr in Hotels in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay und Soma Bay. Marsa Alam: Lieferung am nächsten Tag."],
      ["Wie schnell ist die Lieferung?", "Vorbereitung und Lieferung dauern mindestens 90 Minuten. Die Lieferzeit – heute oder morgen – wählen Sie bei der Bestellung."],
      ["Wie bezahle ich?", "Bei Lieferung, nachdem Sie die Bestellung erhalten haben: bar in EGP, EUR oder USD oder mit Karte. Bei Kartenzahlung über 3000 EGP kommt eine Gebühr von 3% hinzu."],
      ["Gibt es einen Mindestbestellwert oder eine Liefergebühr?", "Der Mindestbestellwert beträgt 500 EGP. Zu ausgewählten Hotels ist die Lieferung gratis, bei anderen Hotels sehen Sie die Gebühr vor der Bestellung."],
      ["Finden Sie die ägyptische Version meines Medikaments?", "Ja. Schicken Sie uns per WhatsApp den Namen, den Wirkstoff oder ein Foto der Packung – unser Apotheker sagt Ihnen, welches ägyptische Gegenstück wir haben."],
      ["Sprechen Sie Englisch?", "Ja. Unsere Apotheker antworten per WhatsApp auf Englisch, und auf der Website bestellen Sie in 7 Sprachen, auch auf Deutsch."]
    ] },
  /* Arabic: only on /pharmacy-hurghada (the shop never opens in Arabic by itself) */
  ar: { h: "صيدلية سيلف كير الغردقة – صيدلية قريبة منك وبتوصّل للفندق",
    it: [
      ["بتدوّر على صيدلية قريبة في الغردقة؟", "سيلف كير صيدلية مرخّصة في الغردقة ليها فرعين: الميناء (جنب مسجد الميناء) وشارع شيري. فاتحين كل يوم من 10 الصبح لـ 2 بالليل."],
      ["توصيل أدوية لفنادق الغردقة", "بنوصّل في نفس اليوم، كل يوم من 12 الضهر لـ 11 بالليل، للريسيبشن أو بوابة الفندق في الغردقة والجونة وسهل حشيش ومكادي وسوما باي. التوصيل مجاني لفنادق مختارة."],
      ["أسعار ثابتة وواضحة", "كل سعر ظاهر على الموقع قبل ما تطلب، بالجنيه وبعملتك. والدفع عند الاستلام، مفيش حاجة مقدّم."],
      ["بدائل مصرية لأدويتك", "مش لاقي الدوا اللي بتاخده في بلدك؟ دوّر عليه في الموقع بالمادة الفعالة، أو ابعتلنا اسمه أو صورة العلبة على واتساب والصيدلي يقولك البديل المصري."],
      ["صيادلة بيتكلموا إنجليزي", "الصيادلة بيردّوا على واتساب بالإنجليزي، والموقع متاح بـ 7 لغات."],
      ["أدوية أصلية من صيدلية مرخّصة", "منتجات أصلية بس من صيدلية مصرية مرخّصة، والأدوية اللي محتاجة تبريد بتيجي في شنطة تبريد."]
    ],
    fh: "", fq: [] }
};

module.exports = { SEO, BLOCK };
