/* Puts the SEO texts from seo_content.js into the live files. Safe to run again (replaces between markers).
   usage (repo root):  node tools/seo/build_seo.js
   - public/index.html          : Google title/description (SC_SEO), bottom block (English by default) + its CSS,
                                  in-page copy of the block for switching language, call from scApplyStaticTexts
   - functions/_middleware.js   : SC_SEO, block per ?lang= (so Google reads each language), FAQPage per language
   - public/pharmacy-hurghada.html : block in every language section, title/description, FAQPage */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const { SEO, BLOCK } = require("./seo_content.js");
const SHOP_LANGS = ["en", "cs", "sk", "pl", "ru", "ua", "de"];
const fail = m => { console.error("FAILED: " + m); process.exit(1); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jsonForScript = o => JSON.stringify(o).replace(/</g, "\\u003c");

/* ---------- renderers ---------- */
const MORE = { en: "Details & FAQ", cs: "Podrobnosti a časté dotazy", sk: "Podrobnosti a časté otázky", pl: "Szczegóły i pytania",
  ru: "Подробнее и вопросы", ua: "Докладніше та запитання", de: "Details & häufige Fragen", ar: "التفاصيل" };
function blockInner(l, tag){ /* compact: phrases as small tags; details + FAQ folded under one button */
  const b = BLOCK[l];
  let h = '<h2 class="sc-seo-h">' + esc(b.h) + "</h2>";
  h += '<div class="sc-seo-tags">' + b.it.map(([i, t]) => "<" + tag + ' class="sc-seo-tag"><span aria-hidden="true">' + i + "</span>" + esc(t) + "</" + tag + ">").join("") + "</div>";
  h += '<details class="sc-seo-more"><summary>' + esc(MORE[l]) + "</summary>";
  h += '<div class="sc-seo-list">' + b.it.map(([i, t, p]) => "<p><b>" + esc(t) + ":</b> " + esc(p) + "</p>").join("") + "</div>";
  if(b.fq.length){
    h += '<h2 class="sc-seo-fh">' + esc(b.fh) + "</h2>";
    h += '<div class="sc-seo-faq">' + b.fq.map(([q, a]) => "<details><summary>" + esc(q) + "</summary><p>" + esc(a) + "</p></details>").join("") + "</div>";
  }
  return h + "</details>";
}
function faqLd(l){
  return { "@context": "https://schema.org", "@type": "FAQPage", "inLanguage": SEO[l] ? SEO[l].html : l,
    "mainEntity": BLOCK[l].fq.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) };
}
function seoVar(kw){
  return kw + " SC_SEO = {\n" + SHOP_LANGS.map(l => "  " + l + ": { html: " + JSON.stringify(SEO[l].html) + ", title: " + JSON.stringify(SEO[l].title) + ",\n        desc: " + JSON.stringify(SEO[l].desc) + " }").join(",\n") + "\n};";
}
function replaceSeoVar(src, kw){
  const a = src.indexOf(kw + " SC_SEO = {"); if(a < 0) fail(kw + " SC_SEO not found");
  const b = src.indexOf("\n};", a); if(b < 0) fail("SC_SEO end not found");
  return src.slice(0, a) + seoVar(kw) + src.slice(b + 3);
}
function between(src, start, end, content, insertFn){
  const a = src.indexOf(start), b = src.indexOf(end);
  if(a >= 0 && b > a) return src.slice(0, a) + start + content + src.slice(b);
  if(a >= 0 || b >= 0) fail("broken markers " + start);
  return insertFn(start + content + end);
}
function insertOnce(src, anchor, text, before){
  const n = src.split(anchor).length - 1; if(n !== 1) fail("anchor x" + n + ": " + anchor.slice(0, 70));
  return src.replace(anchor, before ? text + anchor : anchor + text);
}

/* ---------- 1) home page ---------- */
const IDX = path.join(ROOT, "public", "index.html");
let html = fs.readFileSync(IDX, "utf8");
html = replaceSeoVar(html, "var");
html = html.replace(/<title>[^<]*<\/title>/, "<title>" + esc(SEO.en.title) + "</title>");
html = html.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(SEO.en.desc).replace(/"/g, "&quot;") + '">');

const CSS = '<style id="sc-seo-css">' +
  '.sc-seo{margin:14px 14px 4px;background:#fff;border:1px solid #E3E7EC;border-radius:14px;padding:12px;color:#5a6676;font-size:12px;line-height:1.45}' +
  '.sc-seo h2{font-size:13px;font-weight:900;color:#1F3151;margin:0 0 8px;line-height:1.3}' +
  '.sc-seo-tags{display:flex;flex-wrap:wrap;gap:6px}' +
  '.sc-seo .sc-seo-tag{margin:0;display:inline-flex;align-items:center;gap:5px;background:#F4F6F8;border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:700;color:#1F3151;line-height:1.2}' +
  '.sc-seo-tag span{font-size:12px}' +
  '.sc-seo-more{margin-top:10px;border-top:1px solid #EEF0F3;padding-top:8px}' +
  '.sc-seo summary{cursor:pointer;list-style:none;position:relative;padding-right:22px;font-weight:800;color:#1F3151}' +
  '.sc-seo summary::-webkit-details-marker{display:none}' +
  '.sc-seo summary::after{content:"+";position:absolute;right:0;top:-1px;width:18px;height:18px;border-radius:50%;background:#F3F5F7;color:#D6501B;font-weight:900;text-align:center;line-height:18px}' +
  '.sc-seo details[open]>summary::after{content:"–"}' +
  '.sc-seo-more>summary{font-size:12px;color:#D6501B}' +
  '.sc-seo-list{margin-top:8px}.sc-seo-list p{margin:0 0 6px}.sc-seo-list b{color:#1F3151}' +
  '.sc-seo .sc-seo-fh{font-size:12.5px;margin:10px 0 2px}' +
  '.sc-seo-faq details{border-top:1px solid #EEF0F3;padding:8px 0}.sc-seo-faq details:first-child{border-top:0}' +
  '.sc-seo-faq summary{font-size:12px}.sc-seo-faq p{margin:4px 0 0}' +
  '</style>';
html = between(html, "<!--SC-SEO-CSS-->", "<!--/SC-SEO-CSS-->", CSS, t => insertOnce(html, "</head>\n<body>", t, true));

const pageBlocks = {}; SHOP_LANGS.forEach(l => pageBlocks[l] = blockInner(l, "h3"));
const SECTION = '<section class="sc-seo" id="scSeoBlock" lang="en" data-l="en">' + pageBlocks.en + "</section>" +
  "<script>window.SC_SEO_BLOCK=" + jsonForScript(pageBlocks) + ";" +
  'window.scApplySeoBlock=function(l){try{var el=document.getElementById("scSeoBlock");if(!el)return;if(!window.SC_SEO_BLOCK[l])l="en";' +
  'if(el.getAttribute("data-l")===l)return;el.innerHTML=window.SC_SEO_BLOCK[l];el.setAttribute("data-l",l);el.setAttribute("lang",l==="ua"?"uk":l);}catch(e){}};</script>';
html = between(html, "<!--SC-SEO-BLOCK-->", "<!--/SC-SEO-BLOCK-->", SECTION,
  t => insertOnce(html, '<footer>© 2026 Self Care Pharmacy', t + "\n\n", true));

const HOOK = "  try{ if(window.scApplySeoBlock) window.scApplySeoBlock(displayLanguage); }catch(e){} /*sc-seo-block*/\n";
if(html.indexOf("/*sc-seo-block*/") < 0) html = insertOnce(html, "function scApplyStaticTexts(){\n  scApplySeo();\n", HOOK, false);
fs.writeFileSync(IDX, html);

/* ---------- 2) middleware (what Google receives for / and /?lang=xx) ---------- */
const MW = path.join(ROOT, "functions", "_middleware.js");
let mw = fs.readFileSync(MW, "utf8");
mw = replaceSeoVar(mw, "const");
const faqs = {}; SHOP_LANGS.forEach(l => faqs[l] = '<script type="application/ld+json">' + jsonForScript(faqLd(l)) + "</script>");
const DATA = "\nconst SC_SEO_BLOCK = " + JSON.stringify(pageBlocks) + ";\nconst SC_SEO_FAQ = " + JSON.stringify(faqs) + ";\n";
mw = between(mw, "/*SC-SEO-DATA*/", "/*/SC-SEO-DATA*/", DATA, t => insertOnce(mw, "\n/* Cloudflare Pages middleware", "\n" + t, true));
if(mw.indexOf("/*sc-seo-rw*/") < 0){
  mw = insertOnce(mw, "' + itemTags;", " + (SC_SEO_FAQ[lang] || \"\") /*sc-seo-rw*/;", false).replace("' + itemTags; + (SC_SEO_FAQ", "' + itemTags + (SC_SEO_FAQ");
  mw = insertOnce(mw, '      .on("head", { element(e){ e.append(links, { html: true }); } })\n',
    '      .on("#scSeoBlock", { element(e){ const b = SC_SEO_BLOCK[lang]; if(b && lang !== "en"){ e.setInnerContent(b, { html: true }); e.setAttribute("lang", m.html); e.setAttribute("data-l", lang); } } }) /*sc-seo-rw*/\n', false);
}
fs.writeFileSync(MW, mw);

/* ---------- 3) /pharmacy-hurghada ---------- */
const AB = path.join(ROOT, "public", "pharmacy-hurghada.html");
let ab = fs.readFileSync(AB, "utf8");
ab = ab.replace(/<title>[^<]*<\/title>/, "<title>Self Care Pharmacy Hurghada – licensed pharmacy near you with hotel delivery</title>");
ab = ab.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Licensed pharmacy in Hurghada with two branches and same-day delivery to your hotel. Fixed prices, Egyptian medicine alternatives, English-speaking pharmacists. Open daily 10:00–02:00, pay on delivery.">');
/* FAQPage: replace the old one with the English FAQ that is now visible on the page */
{
  const re = /<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema.org",\s*"@type": "FAQPage"[\s\S]*?<\/script>/;
  const newFaq = '<script type="application/ld+json">\n' + JSON.stringify(faqLd("en"), null, 2).replace(/</g, "\\u003c") + "\n</script>";
  if(re.test(ab)) ab = ab.replace(re, newFaq);
  else if(ab.indexOf('"@type": "FAQPage"') < 0) ab = insertOnce(ab, "<style>", newFaq + "\n", true);
}
ab = between(ab, "/*sc-seo-css*/", "/*/sc-seo-css*/",
  "\n.sc-seo-tags{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.sc-seo-tag{margin:0;display:inline-flex;gap:5px;align-items:center;background:#F4F6F8;border-radius:999px;padding:5px 10px;font-size:12.5px}.sc-seo-more{margin:0 0 10px}.sc-seo-list p{margin:0 0 6px}details{border-top:1px solid var(--line);padding:7px 0}summary{cursor:pointer;font-weight:800}details p{margin:4px 0 0}\n",
  t => insertOnce(ab, "</style>", t, true));
const SECT = { en: "en", cs: "cs", pl: "pl", de: "de", ru: "ru", uk: "ua", ar: "ar" };
for(const [id, l] of Object.entries(SECT)){
  const open = '<section id="' + id + '"'; const a = ab.indexOf(open); if(a < 0) fail("section " + id);
  const b = ab.indexOf("</section>", a);
  let sec = ab.slice(a, b);
  sec = sec.replace(/<!--sc-seo-->[\s\S]*?<!--\/sc-seo-->\n?/, "");
  const content = "<!--sc-seo-->" + blockInner(l, "h3").replace(/ class="sc-seo-(h|fh)"/g, "") + "<!--/sc-seo-->\n";
  const at = sec.indexOf("<h2>") >= 0 ? sec.indexOf("<h2>") : sec.indexOf('<a class="cta"');
  if(at < 0) fail("insert point " + id);
  sec = sec.slice(0, at) + content + sec.slice(at);
  ab = ab.slice(0, a) + sec + ab.slice(b);
}
fs.writeFileSync(AB, ab);
console.log("ok: index.html, _middleware.js, pharmacy-hurghada.html");
