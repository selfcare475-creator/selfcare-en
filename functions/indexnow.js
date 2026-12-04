/* Tell Bing, Yandex and the other IndexNow engines about every product page — open /indexnow?go=1 after big changes (T, 4/12/2026) */
import { allProducts, pagePath, LANGS, SITE } from "../lib/product_page.js";
const KEY = "4a0a2ef786ffa56579ccd2939cdd7230";
export async function onRequest(context){
  const url = new URL(context.request.url);
  if(url.searchParams.get("go") !== "1") return new Response("add ?go=1", { status: 400 });
  const ps = await allProducts();
  const list = [SITE + "/", SITE + "/p/", SITE + "/ru/p/", SITE + "/de/p/", SITE + "/cs/p/"];
  ps.forEach(p => LANGS.forEach(l => list.push(SITE + pagePath(l, p.pharmacy_code, p.name_en))));
  const body = JSON.stringify({ host: "selfcare-en.com", key: KEY, keyLocation: SITE + "/" + KEY + ".txt", urlList: list });
  const out = [];
  for(const ep of ["https://api.indexnow.org/indexnow", "https://yandex.com/indexnow", "https://www.bing.com/indexnow"]){
    try{ const r = await fetch(ep, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body }); out.push(ep + " -> " + r.status); }
    catch(e){ out.push(ep + " -> error"); }
  }
  return new Response(list.length + " pages\n" + out.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
