import { sitemap } from "../lib/product_page.js";
export async function onRequest(){
  try{ return new Response(await sitemap(), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } }); }
  catch(e){ return new Response("error", { status: 503 }); }
}
