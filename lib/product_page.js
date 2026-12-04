/* Product pages for search engines and AI assistants (T, 4/12/2026).
   /p/<code>/<slug>        English
   /ru|de|cs/p/<code>/<slug>  Russian, German, Czech
   /p/ (and /ru/p/ …)      list of all products
   /sitemap-products.xml   every product page in the 4 languages
   Prices, photos and stock come live from Supabase (products); the translated name / use line / description
   come from seo_product_tx (filled from the shop's own translations). Prescription-only medicines get no page. */

export const SB = "https://lbeuqkerbenrpycuvohl.supabase.co";
export const SB_KEY = "sb_publishable_Lbqjl73U7lqbFNVB5Sj64A_vEe6z5cB";
export const SITE = "https://selfcare-en.com";
export const LANGS = ["en", "ru", "de", "cs"];
const WA = "201501401776";

/* prescription-only medicines (UK/EU rules) — never get a public page (T's Facebook restriction came from Rx drugs) */
const RX = /amoxicillin|azithromycin|cefixime|ciprofloxacin|clarithromycin|doxycycline|fosfomycin|levofloxacin|nitrofurantoin|metronidazole|nitazoxanide|ivermectin|streptomycin|domperidone|ondansetron|itopride|sulpiride|cyclobenzaprine|etoricoxib|metamizole|ergotamine|zolmitriptan|betamethasone|clobetasol|calcipotriol|hydroquinone|tretinoin|isotretinoin|adapalene|tacrolimus|fluocinolone|triamcinolone|mometasone|gentamicin|fusidic|dexamethasone|tobramycin|prednisolone|salbutamol|montelukast|pheniramine|sildenafil|tadalafil|dapoxetine|semaglutide|tirzepatide|liraglutide|metformin|gliclazide|dapagliflozin|sitagliptin|orlistat|modafinil|escitalopram|sertraline|mirtazapine|quetiapine|gabapentin|carbamazepine|amitriptyline|atomox|propranolol|bisoprolol|perindopril|amlodipine|indapamide|furosemide|clopidogrel|colchicine|ursodeoxycholic|eszopiclone|dydrogesterone|estradiol|letrozole|gestodene|drospirenone|levonorgestrel|progesterone|norethisterone/i;
const RX_CATS = ["antibiotics"];
const RX_NAMES = /testosterone|nandrolone|gonatesto|atomoxapex|limitless power|injection pen|mirena|flagyl|nanazoxide|zovirax 400|brufen retard|flamotal 800|amigrawist|\bavil\b/i;
export function isRx(p){
  if(RX_CATS.includes(String(p.main_category || "").toLowerCase())) return true;
  return RX.test(String(p.active_ingredient || "")) || RX_NAMES.test(String(p.name_en || ""));
}

export function slugify(s){
  return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[–—]/g, "-").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "product";
}
export function pagePath(lang, code, nameEn){
  return (lang === "en" ? "" : "/" + lang) + "/p/" + encodeURIComponent(String(code).toLowerCase()) + "/" + slugify(nameEn);
}
const esc = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sb(path){
  const r = await fetch(SB + "/rest/v1/" + path, { headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY }, cf: { cacheTtl: 600, cacheEverything: true } });
  if(!r.ok) throw new Error("sb " + r.status);
  return r.json();
}
const COLS = "pharmacy_code,name_en,name_cz,active_ingredient,use_en,use_cz,desc_en,price_egp,image_url,main_category,out_of_stock,is_active";
export async function allProducts(){
  const out = [];
  for(let from = 0; from < 5000; from += 1000){
    const rows = await sb("products?select=" + COLS + "&is_active=eq.true&order=pharmacy_code&offset=" + from + "&limit=1000");
    out.push(...rows); if(rows.length < 1000) break;
  }
  return out.filter(p => p.pharmacy_code && p.name_en && !isRx(p));
}
async function txFor(codes, lang){
  if(!codes.length) return {};
  const rows = await sb("seo_product_tx?select=code,name,use_line,descr&lang=eq." + lang + "&code=in.(" + codes.map(c => '"' + String(c).replace(/"/g, "") + '"').join(",") + ")");
  const m = {}; rows.forEach(r => m[r.code] = r); return m;
}
async function allTx(lang){
  const m = {};
  for(let from = 0; from < 5000; from += 1000){
    const rows = await sb("seo_product_tx?select=code,name,use_line&lang=eq." + lang + "&order=code&offset=" + from + "&limit=1000");
    rows.forEach(r => m[r.code] = r); if(rows.length < 1000) break;
  }
  return m;
}

const T = {
  en: { html: "en", t: "price & hotel delivery in Hurghada", order: "Order with hotel delivery", ask: "Ask the pharmacist on WhatsApp",
        price: "Price", inStock: "In stock", out: "Temporarily out of stock – ask us on WhatsApp", ai: "Active ingredient", cat: "Category", more: "More products",
        home: "Shop", all: "All products", del: "Same-day delivery to your hotel in Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay and Soma Bay. Pay on delivery – cash or card.",
        pharm: "Self Care Pharmacy – licensed pharmacy in Hurghada (El Mina & Sherry Street), open daily 10:00–02:00.", listTitle: "All products – Self Care Pharmacy Hurghada",
        listDesc: "Medicines, skin care, sun care, vitamins and souvenirs from an Egyptian pharmacy in Hurghada, delivered to your hotel the same day.", egp: "EGP" },
  ru: { html: "ru", t: "цена и доставка в отель в Хургаде", order: "Заказать с доставкой в отель", ask: "Спросить фармацевта в WhatsApp",
        price: "Цена", inStock: "В наличии", out: "Временно нет в наличии – напишите нам в WhatsApp", ai: "Действующее вещество", cat: "Категория", more: "Другие товары",
        home: "Магазин", all: "Все товары", del: "Доставка в отель в тот же день: Хургада, Эль-Гуна, Сахл-Хашиш, Макади-Бэй и Сома-Бэй. Оплата при получении – наличными или картой.",
        pharm: "Self Care Pharmacy – лицензированная аптека в Хургаде (Эль-Мина и Шерри-стрит), ежедневно 10:00–02:00.", listTitle: "Все товары – Self Care Pharmacy Хургада",
        listDesc: "Лекарства, уход за кожей, солнцезащитные средства, витамины и сувениры из египетской аптеки в Хургаде с доставкой в отель в тот же день.", egp: "EGP" },
  de: { html: "de", t: "Preis & Lieferung ins Hotel in Hurghada", order: "Mit Hotellieferung bestellen", ask: "Apotheker per WhatsApp fragen",
        price: "Preis", inStock: "Auf Lager", out: "Vorübergehend nicht vorrätig – fragen Sie uns per WhatsApp", ai: "Wirkstoff", cat: "Kategorie", more: "Weitere Produkte",
        home: "Shop", all: "Alle Produkte", del: "Lieferung ins Hotel am selben Tag: Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay und Soma Bay. Zahlung bei Lieferung – bar oder mit Karte.",
        pharm: "Self Care Pharmacy – lizenzierte Apotheke in Hurghada (El Mina & Sherry Street), täglich 10:00–02:00 Uhr.", listTitle: "Alle Produkte – Self Care Pharmacy Hurghada",
        listDesc: "Medikamente, Hautpflege, Sonnenschutz, Vitamine und Souvenirs aus einer ägyptischen Apotheke in Hurghada – Lieferung ins Hotel am selben Tag.", egp: "EGP" },
  cs: { html: "cs", t: "cena a doručení do hotelu v Hurghadě", order: "Objednat s doručením do hotelu", ask: "Zeptat se lékárníka na WhatsAppu",
        price: "Cena", inStock: "Skladem", out: "Dočasně nedostupné – napište nám na WhatsApp", ai: "Účinná látka", cat: "Kategorie", more: "Další produkty",
        home: "Obchod", all: "Všechny produkty", del: "Doručení do hotelu tentýž den: Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay a Soma Bay. Platba při převzetí – hotově nebo kartou.",
        pharm: "Self Care Pharmacy – licencovaná lékárna v Hurghadě (El Mina a Sherry Street), denně 10:00–02:00.", listTitle: "Všechny produkty – Self Care Pharmacy Hurghada",
        listDesc: "Léky, péče o pleť, opalovací krémy, vitamíny a suvenýry z egyptské lékárny v Hurghadě s doručením do hotelu tentýž den.", egp: "EGP" }
};
const CAT = {
  cosmetics: { en: "Cosmetics", ru: "Косметика", de: "Kosmetik", cs: "Kosmetika" },
  eva_cosmetics: { en: "Cosmetics", ru: "Косметика", de: "Kosmetik", cs: "Kosmetika" },
  hair_care: { en: "Hair care", ru: "Уход за волосами", de: "Haarpflege", cs: "Péče o vlasy" },
  vitamins: { en: "Vitamins & supplements", ru: "Витамины и добавки", de: "Vitamine & Nahrungsergänzung", cs: "Vitamíny a doplňky" },
  digestion: { en: "Stomach & digestion", ru: "Желудок и пищеварение", de: "Magen & Verdauung", cs: "Žaludek a trávení" },
  skin_care: { en: "Skin care", ru: "Уход за кожей", de: "Hautpflege", cs: "Péče o pleť" },
  pain_relief: { en: "Pain relief", ru: "Обезболивающие", de: "Schmerzmittel", cs: "Proti bolesti" },
  sun_beach: { en: "Sun & beach", ru: "Солнце и пляж", de: "Sonne & Strand", cs: "Slunce a pláž" },
  cold_flu: { en: "Cold & flu", ru: "Простуда и грипп", de: "Erkältung & Grippe", cs: "Nachlazení a chřipka" },
  chronic_care: { en: "Everyday health", ru: "Здоровье", de: "Gesundheit", cs: "Zdraví" },
  weight_loss_diabetes: { en: "Weight & diet", ru: "Вес и питание", de: "Gewicht & Ernährung", cs: "Hmotnost a výživa" },
  oral_care: { en: "Oral care", ru: "Уход за полостью рта", de: "Mundpflege", cs: "Péče o ústa" },
  mens_health: { en: "Men's care", ru: "Для мужчин", de: "Für Männer", cs: "Pro muže" },
  womens_care: { en: "Women's care", ru: "Для женщин", de: "Für Frauen", cs: "Pro ženy" },
  sleep: { en: "Sleep", ru: "Сон", de: "Schlaf", cs: "Spánek" },
  allergy: { en: "Allergy", ru: "Аллергия", de: "Allergie", cs: "Alergie" },
  eyes_ears: { en: "Eyes & ears", ru: "Глаза и уши", de: "Augen & Ohren", cs: "Oči a uši" }
};
const catName = (k, l) => (CAT[k] && CAT[k][l]) || (CAT[k] && CAT[k].en) || "";

function img(u, w){
  u = String(u || "");
  if(/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(u)) return u.replace(/\/image\/upload\/(f_auto,q_auto\/)?/, "/image/upload/c_pad,b_white,w_" + w + ",h_" + w + ",f_auto,q_auto/");
  return u;
}
function names(p, tx, lang){
  const t = tx || {};
  const name = (t.name || (lang === "cs" && p.name_cz) || p.name_en || "").trim();
  const use = (t.use_line || (lang === "cs" ? p.use_cz : p.use_en) || "").trim();
  const desc = (t.descr || (lang === "en" ? p.desc_en : "") || "").trim();
  return { name, use, desc: desc && desc !== use ? desc : "" };
}
function shopUrl(lang, code){ return SITE + "/?" + (lang === "en" ? "" : "lang=" + lang + "&") + "item=" + encodeURIComponent(code); }

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:Nunito,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F6F4F1;color:#1F3151;line-height:1.5}
a{color:#C2410C}header{background:linear-gradient(135deg,#C2410C,#D9531C);color:#fff;padding:12px 16px;display:flex;align-items:center;gap:10px;justify-content:space-between}
header a{color:#fff;text-decoration:none;font-weight:900;font-size:17px}header nav a{font-weight:700;font-size:13px;margin-left:10px;opacity:.9}
main{max-width:860px;margin:0 auto;padding:16px}.crumbs{font-size:13px;color:#6b7891;margin:2px 0 12px}.crumbs a{color:#6b7891}
.card{background:#fff;border-radius:20px;padding:18px;box-shadow:0 6px 20px rgba(31,49,81,.06);display:grid;gap:18px}
@media(min-width:700px){.card{grid-template-columns:320px 1fr}}.ph{background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center}
.ph img{width:100%;max-width:220px;height:auto;aspect-ratio:1;object-fit:contain}@media(min-width:700px){.ph img{max-width:320px}}h1{font-size:24px;line-height:1.2;margin:0 0 6px}
.use{font-weight:800;color:#C2410C;margin:0 0 10px}.price{font-size:28px;font-weight:900;margin:6px 0}.stock{font-size:13px;font-weight:800;color:#15803d}.stock.no{color:#92400e}
.btn{display:block;text-align:center;background:#C2410C;color:#fff;text-decoration:none;font-weight:900;padding:13px 16px;border-radius:999px;margin:14px 0 8px}
.btn.wa{background:#fff;color:#0c6f64;border:1.5px solid #25D366;display:table;margin:6px auto 4px;padding:8px 18px;font-size:13px;font-weight:800}dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:14px;margin:12px 0 0}dt{color:#6b7891}dd{margin:0;font-weight:700}
.desc{font-size:15px;margin:14px 0 0}.del{background:#FFF4EC;border-radius:14px;padding:12px 14px;font-size:14px;margin-top:14px}
h2{font-size:18px;margin:26px 0 10px}.rel{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.rel a{background:#fff;border-radius:14px;padding:10px;text-decoration:none;color:#1F3151;font-weight:700;font-size:13px;display:flex;flex-direction:column;gap:6px}
.rel img{width:100%;height:110px;object-fit:contain}.langs{font-size:13px;margin-top:22px}.langs a{margin-right:10px}
footer{max-width:860px;margin:24px auto;padding:0 16px 30px;font-size:13px;color:#6b7891}.list a{display:block;padding:6px 0;border-bottom:1px solid #eee;text-decoration:none;color:#1F3151}
.list span{color:#6b7891;font-size:13px}`;

function shell(lang, o){
  const t = T[lang];
  return `<!doctype html><html lang="${t.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title><meta name="description" content="${esc(o.desc)}"><link rel="canonical" href="${esc(o.canonical)}">
${(o.alts || []).map(a => `<link rel="alternate" hreflang="${a.l}" href="${esc(a.href)}">`).join("")}
<meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${esc(o.canonical)}">
${o.image ? `<meta property="og:image" content="${esc(o.image)}"><meta property="og:type" content="product">` : ""}
<link rel="icon" href="/favicon-48.png"><style>${CSS}</style>${o.ld ? `<script type="application/ld+json">${JSON.stringify(o.ld).replace(/</g, "\\u003c")}</script>` : ""}</head>
<body><header><a href="${lang === "en" ? "/" : "/?lang=" + lang}">Self Care Pharmacy</a><nav><a href="${lang === "en" ? "/" : "/?lang=" + lang}">${esc(t.all)}</a></nav></header>
<main>${o.body}</main><footer>${esc(t.pharm)}<br>WhatsApp: +20 150 140 1776</footer></body></html>`;
}

export async function productPage(lang, code){
  const rows = await sb("products?select=" + COLS + "&is_active=eq.true&pharmacy_code=ilike." + encodeURIComponent(code) + "&limit=1");
  const p = rows[0];
  if(!p || isRx(p)) return null;
  const tx = (await txFor([p.pharmacy_code], lang))[p.pharmacy_code];
  const t = T[lang], n = names(p, tx, lang);
  const relRows = (await sb("products?select=" + COLS + "&is_active=eq.true&out_of_stock=is.false&main_category=eq." + encodeURIComponent(p.main_category || "") + "&pharmacy_code=neq." + encodeURIComponent(p.pharmacy_code) + "&limit=40")).filter(r => !isRx(r)).slice(0, 8);
  const relTx = lang === "en" ? {} : await txFor(relRows.map(r => r.pharmacy_code), lang);
  const path = pagePath(lang, p.pharmacy_code, p.name_en), url = SITE + path;
  const price = Math.round(Number(p.price_egp) || 0), inStock = !p.out_of_stock;
  const image = img(p.image_url, 800);
  const title = `${n.name} – ${t.t} | Self Care Pharmacy`;
  const desc = [n.use.replace(/\.$/, ""), `${t.price}: ${price} ${t.egp}`, t.del].filter(Boolean).join(". ").slice(0, 300);
  const alts = LANGS.map(l => ({ l: T[l].html, href: SITE + pagePath(l, p.pharmacy_code, p.name_en) })).concat([{ l: "x-default", href: SITE + pagePath("en", p.pharmacy_code, p.name_en) }]);
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "Product", name: n.name, image: image ? [image] : undefined, description: n.desc || n.use || undefined, sku: p.pharmacy_code, category: catName(p.main_category, lang) || undefined,
      offers: { "@type": "Offer", url, price: price, priceCurrency: "EGP", availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Pharmacy", name: "Self Care Pharmacy", url: SITE + "/" },
        shippingDetails: { "@type": "OfferShippingDetails", shippingDestination: { "@type": "DefinedRegion", addressCountry: "EG" }, deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" } } } } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: SITE + (lang === "en" ? "/" : "/?lang=" + lang) },
      { "@type": "ListItem", position: 2, name: t.all, item: SITE + (lang === "en" ? "" : "/" + lang) + "/p/" },
      { "@type": "ListItem", position: 3, name: n.name, item: url } ] } ] };
  const body = `<div class="crumbs"><a href="${lang === "en" ? "/" : "/?lang=" + lang}">${esc(t.home)}</a> › <a href="${lang === "en" ? "" : "/" + lang}/p/">${esc(t.all)}</a> › ${esc(catName(p.main_category, lang))}</div>
<article class="card"><div class="ph">${image ? `<img src="${esc(image)}" alt="${esc(n.name)}" width="320" height="320" fetchpriority="high">` : ""}</div>
<div><h1>${esc(n.name)}</h1>${n.use ? `<p class="use">${esc(n.use)}</p>` : ""}
<div class="price">${price} ${t.egp}</div><div class="stock${inStock ? "" : " no"}">${esc(inStock ? t.inStock : t.out)}</div>
<a class="btn" href="${esc(shopUrl(lang, p.pharmacy_code))}">${esc(t.order)}</a>
<a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent(n.name)}" rel="nofollow">${esc(t.ask)}</a>
<dl>${p.active_ingredient ? `<dt>${esc(t.ai)}</dt><dd>${esc(p.active_ingredient)}</dd>` : ""}${catName(p.main_category, lang) ? `<dt>${esc(t.cat)}</dt><dd>${esc(catName(p.main_category, lang))}</dd>` : ""}</dl>
${n.desc ? `<p class="desc">${esc(n.desc)}</p>` : ""}<div class="del">${esc(t.del)}</div></div></article>
${relRows.length ? `<h2>${esc(t.more)}</h2><div class="rel">${relRows.map(r => { const rn = names(r, relTx[r.pharmacy_code], lang); return `<a href="${esc(pagePath(lang, r.pharmacy_code, r.name_en))}"><img src="${esc(img(r.image_url, 240))}" alt="" loading="lazy" width="150" height="110">${esc(rn.name)}<span>${Math.round(Number(r.price_egp) || 0)} ${t.egp}</span></a>`; }).join("")}</div>` : ""}
<div class="langs">${LANGS.filter(l => l !== lang).map(l => `<a href="${esc(pagePath(l, p.pharmacy_code, p.name_en))}" hreflang="${l}">${{ en: "English", ru: "Русский", de: "Deutsch", cs: "Čeština" }[l]}</a>`).join("")}</div>`;
  return { html: shell(lang, { title, desc, canonical: url, alts, image, ld, body }), path };
}

export async function listPage(lang){
  const t = T[lang], ps = await allProducts(), tx = lang === "en" ? {} : await allTx(lang);
  const groups = {};
  ps.forEach(p => { const k = p.main_category || "other"; (groups[k] = groups[k] || []).push(p); });
  const body = `<h1>${esc(t.all)}</h1><p>${esc(t.listDesc)}</p>` + Object.keys(groups).sort().map(k =>
    `<h2>${esc(catName(k, lang) || k)}</h2><div class="list">${groups[k].map(p => { const n = names(p, tx[p.pharmacy_code], lang);
      return `<a href="${esc(pagePath(lang, p.pharmacy_code, p.name_en))}">${esc(n.name)} <span>– ${Math.round(Number(p.price_egp) || 0)} EGP${n.use ? " · " + esc(n.use) : ""}</span></a>`; }).join("")}</div>`).join("");
  const canonical = SITE + (lang === "en" ? "" : "/" + lang) + "/p/";
  const alts = LANGS.map(l => ({ l: T[l].html, href: SITE + (l === "en" ? "" : "/" + l) + "/p/" })).concat([{ l: "x-default", href: SITE + "/p/" }]);
  return shell(lang, { title: t.listTitle, desc: t.listDesc, canonical, alts, body });
}

export async function sitemap(){
  const ps = await allProducts();
  const urls = [];
  const altBlock = p => LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(SITE + pagePath(l, p.pharmacy_code, p.name_en))}"/>`).join("");
  LANGS.forEach(l => urls.push(`<url><loc>${SITE}${l === "en" ? "" : "/" + l}/p/</loc></url>`));
  ps.forEach(p => LANGS.forEach(l => urls.push(`<url><loc>${esc(SITE + pagePath(l, p.pharmacy_code, p.name_en))}</loc>${altBlock(p)}</url>`)));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>`;
}

/* route handler shared by /p/* and /<lang>/p/* */
export async function handle(context, lang){
  const url = new URL(context.request.url);
  const m = url.pathname.match(/\/p\/?([^/]*)\/?([^/]*)\/?$/);
  const code = m ? decodeURIComponent(m[1] || "") : "";
  const H = { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=1800" };
  try{
    if(!code) return new Response(await listPage(lang), { headers: H });
    if(!/^[A-Za-z0-9_.]{1,40}$/.test(code)) return notFound(lang);
    const r = await productPage(lang, code);
    if(!r) return notFound(lang);
    if(decodeURI(url.pathname) !== decodeURI(r.path)) return new Response(null, { status: 301, headers: { Location: r.path } }); /* old / wrong slug → the real one */
    return new Response(r.html, { headers: H });
  }catch(e){
    return new Response("Temporary error", { status: 503, headers: { "content-type": "text/plain", "retry-after": "60" } });
  }
}
function notFound(lang){
  return new Response(shell(lang, { title: "Self Care Pharmacy Hurghada", desc: T[lang].listDesc, canonical: SITE + "/",
    body: `<h1>${esc(T[lang].all)}</h1><p><a href="${lang === "en" ? "" : "/" + lang}/p/">${esc(T[lang].all)}</a> · <a href="/">${esc(T[lang].home)}</a></p>` }).replace("<head>", '<head><meta name="robots" content="noindex">'),
    { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
}
