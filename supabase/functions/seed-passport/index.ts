import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const publishableKeys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}");
const API_KEY = publishableKeys.default;

const esc = (v: unknown) => String(v ?? "")
  .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
  .replaceAll('"',"&quot;").replaceAll("'","&#039;");

const statusLabel: Record<string,string> = {
  unplanted:"未播種", sown:"已播種", germinated:"發芽", growing:"生長中",
  flowering_fruiting:"開花／結果", harvested:"收成完成", failed:"種植失敗", tracking_ended:"追蹤結束"
};

async function rest(path: string) {
  const res = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
    headers: { apikey: API_KEY, Accept: "application/json" }
  });
  if (!res.ok) throw new Error(await res.text());
  return await res.json();
}

function storageUrl(bucket:string,path:string|null){
  if(!path) return "";
  return SUPABASE_URL + "/storage/v1/object/public/" + bucket + "/" + path.split("/").map(encodeURIComponent).join("/");
}

Deno.serve(async (req: Request) => {
  try {
    const url = new URL(req.url);
    const marker = "/seed-passport/";
    let code = "";
    const idx = url.pathname.indexOf(marker);
    if (idx >= 0) code = decodeURIComponent(url.pathname.slice(idx + marker.length));
    if (!code) code = url.searchParams.get("code") || "";
    if (!code) return new Response("Missing seed code", { status: 400 });

    const seeds = await rest(
      "seeds?seed_code=eq." + encodeURIComponent(code) +
      "&select=id,seed_code,seed_name,crop_name,variety_name,current_status,record_status,description,cultivation_notes,recommended_sowing_season,best_before,native_local_tag,photo_url,harvest_month,profiles!seeds_issuer_user_id_fkey(display_name,public_region)&limit=1"
    );
    const seed = seeds[0];
    if (!seed) {
      return new Response("<!doctype html><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><body style='font-family:system-ui;padding:32px'>找不到這組 Seed ID。</body>", {
        status: 404, headers: { "content-type":"text/html; charset=utf-8" }
      });
    }

    const [history, footprints, posts] = await Promise.all([
      rest("seed_status_history?seed_id=eq."+seed.id+"&select=status,created_at&order=created_at.desc"),
      rest("seed_transfer_footprints?seed_id=eq."+seed.id+"&select=from_region,to_region,created_at&order=created_at.asc"),
      rest("growth_posts?seed_id=eq."+seed.id+"&is_deleted=eq.false&select=id,title,body,status,created_at,profiles!growth_posts_author_id_fkey(display_name),growth_post_images(storage_path,sort_order)&order=created_at.desc&limit=30")
    ]);

    const photo = storageUrl("seed-photos", seed.photo_url);
    const historyHtml = history.length ? history.map((x:any)=>`
      <div class="row"><span>${esc(new Date(x.created_at).toLocaleDateString("zh-TW"))}</span><strong>${esc(statusLabel[x.status]||x.status)}</strong></div>`).join("") : "<p class='muted'>尚無狀態紀錄。</p>";
    const footprintHtml = footprints.length ? footprints.map((x:any)=>`
      <div class="row"><span>${esc(new Date(x.created_at).toLocaleDateString("zh-TW"))}</span><strong>${esc(x.from_region||"未公開地區")} → ${esc(x.to_region||"未公開地區")}</strong></div>`).join("") : "<p class='muted'>尚無轉讓紀錄。</p>";
    const postsHtml = posts.length ? posts.map((p:any)=>{
      const img = [...(p.growth_post_images||[])].sort((a:any,b:any)=>a.sort_order-b.sort_order)[0];
      return `<article class="post">${img?`<img src="${esc(storageUrl("growth-posts",img.storage_path))}" alt="">`:""}<div><div class="small">${esc(p.profiles?.display_name||"種植者")} ・ ${esc(new Date(p.created_at).toLocaleDateString("zh-TW"))}</div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><span class="badge">${esc(statusLabel[p.status]||p.status)}</span></div></article>`;
    }).join("") : "<p class='muted'>尚無公開種植紀錄。</p>";

    const html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(seed.seed_name||seed.variety_name)}｜種子履歷</title>
<style>
:root{--brand:#404040;--bg:#f5f1ea;--card:#fffdf9;--line:#e6e0d7;--muted:#77736d}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:#202020;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans TC","PingFang TC",sans-serif}
header{background:var(--brand);color:#fff;padding:26px 20px}.wrap{max-width:860px;margin:auto}.eyebrow{font-size:11px;letter-spacing:.2em;opacity:.75}.code{font-size:13px;word-break:break-all;opacity:.9}
main{padding:20px}.card{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px;margin-bottom:16px}.hero{width:100%;max-height:420px;object-fit:cover;border-radius:16px;margin-bottom:14px}
h1{margin:5px 0 6px;font-size:30px}h2{font-size:19px;margin:0 0 12px}h3{margin:5px 0}.muted,.small{color:var(--muted)}.small{font-size:12px}
.badge{display:inline-block;border-radius:999px;padding:6px 10px;background:#ece7df;font-size:12px;font-weight:700}.row{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid var(--line);font-size:13px}
.post{display:grid;grid-template-columns:120px 1fr;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}.post img{width:120px;height:100px;object-fit:cover;border-radius:12px}
.notice{font-size:12px;line-height:1.6;color:var(--muted)}@media(max-width:560px){.post{grid-template-columns:1fr}.post img{width:100%;height:210px}.row{flex-direction:column;gap:4px}}
</style></head><body>
<header><div class="wrap"><div class="eyebrow">SEED PASSPORT</div><h1>${esc(seed.seed_name||seed.crop_name+"・"+seed.variety_name)}</h1><div class="code">${esc(seed.seed_code)}</div></div></header>
<main class="wrap">
<section class="card">${photo?`<img class="hero" src="${esc(photo)}" alt="">`:""}
<span class="badge">${esc(statusLabel[seed.current_status]||seed.current_status)}</span>
<p><strong>${esc(seed.crop_name)}・${esc(seed.variety_name)}</strong></p>
<p>${esc(seed.description)}</p>
<p class="small">採種：${esc(String(seed.harvest_month).slice(0,7))}　｜　保存期限：${esc(seed.best_before||"未設定")}</p>
<p class="small">發行農家：${esc(seed.profiles?.display_name||"合作農家")} ${seed.profiles?.public_region?"・"+esc(seed.profiles.public_region):""}</p>
${seed.native_local_tag?"<span class='badge'>原生／地方品種</span>":""}
${seed.cultivation_notes?`<h2 style="margin-top:18px">栽培注意事項</h2><p>${esc(seed.cultivation_notes)}</p>`:""}
${seed.recommended_sowing_season?`<p class="small">建議播種季節：${esc(seed.recommended_sowing_season)}</p>`:""}
</section>
<section class="card"><h2>生長階段歷史</h2>${historyHtml}</section>
<section class="card"><h2>匿名化流通足跡</h2>${footprintHtml}</section>
<section class="card"><h2>公開種植紀錄</h2>${postsHtml}</section>
<section class="card notice">此 QR 僅用於查看種子永久身分與公開履歷，不會進行所有權轉讓。種子轉讓必須由目前持有人產生一次性驗證碼，並由接收者登入後確認。</section>
</main></body></html>`;

    return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=60"}});
  } catch (e) {
    return new Response("Seed Passport error", { status: 500 });
  }
});