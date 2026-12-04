/* Trap links /t/1 … /t/5 (T, 4 Dec 2026): each opens a different hidden Facebook post.
   Every open is logged in site_events (event 'trap') with time, city, device and IP so T can see who opened which link. */
const SC_SB = "https://lbeuqkerbenrpycuvohl.supabase.co", SC_SB_KEY = "sb_publishable_Lbqjl73U7lqbFNVB5Sj64A_vEe6z5cB";
const POSTS = { "1": "1127117613417605", "2": "1127121483417218", "3": "1127121476750552", "4": "1127120953417271", "5": "1127121496750550" };
const PREVIEW = /facebookexternalhit|WhatsApp|TelegramBot|Twitterbot|Slackbot|Discordbot|SkypeUriPreview|Viber|LinkedInBot|Googlebot|bingbot/i;
export async function onRequest(context){
  const n = String(context.params.n || "").replace(/\D/g, "");
  const post = POSTS[n];
  if(!post) return new Response(null, { status: 302, headers: { Location: "/" } });
  const req = context.request, cf = req.cf || {};
  const ua = req.headers.get("User-Agent") || "";
  const ip = req.headers.get("CF-Connecting-IP") || req.headers.get("X-Real-IP") || (req.headers.get("X-Forwarded-For") || "").split(",")[0] || "";
  const kind = PREVIEW.test(ua) ? "preview" : "open";
  const info = [n, kind, cf.city || "", cf.region || "", cf.country || "", ip, cf.asOrganization || "", (req.headers.get("Referer") || "").slice(0, 80), ua.slice(0, 160)].join("|");
  context.waitUntil(fetch(SC_SB + "/rest/v1/site_events", { method: "POST",
    headers: { apikey: SC_SB_KEY, Authorization: "Bearer " + SC_SB_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ site: "en", sid: "trap-" + n, event: "trap", info: info.slice(0, 300), device: /Mobi|Android|iPhone/i.test(ua) ? "mobile" : "desktop", lang: (req.headers.get("Accept-Language") || "").slice(0, 2) }) }).catch(() => null));
  const dest = "https://www.facebook.com/100083581294203/posts/" + post + "/";
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>Hurghada sun tips ☀️ – Self Care Pharmacy</title>'
    + '<meta property="og:title" content="Hurghada sun tips ☀️"><meta property="og:description" content="A quick tip for a healthy holiday in Hurghada – Self Care Pharmacy">'
    + '<meta property="og:image" content="https://selfcare-en.com/review-logo.jpg"><meta name="robots" content="noindex">'
    + '<meta http-equiv="refresh" content="1;url=' + dest + '"></head>'
    + '<body style="font-family:sans-serif;text-align:center;padding:40px">Opening… <a href="' + dest + '">tap here</a>'
    + '<script>try{fetch("' + SC_SB + '/rest/v1/site_events",{method:"POST",keepalive:true,headers:{apikey:"' + SC_SB_KEY + '",Authorization:"Bearer ' + SC_SB_KEY + '","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({site:"en",sid:"trap-' + n + '",event:"trap_c",info:["' + n + '",Intl.DateTimeFormat().resolvedOptions().timeZone,screen.width+"x"+screen.height,navigator.language,(navigator.languages||[]).join(",")].join("|")})})}catch(e){}'
    + 'setTimeout(function(){location.replace("' + dest + '")},400)<\/script></body></html>';
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
