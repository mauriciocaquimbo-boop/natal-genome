// Natal Genome app layer: saved charts, full-version unlock, install hint
(function(){
// ---- settings: fill these in once the Gumroad product exists ----
const CFG={
 productId:"",            // Gumroad product ID (Product → Content → License key → product_id)
 buyUrl:"https://caquimbo.gumroad.com/l/natal-genome",
 priceNote:"Pay what you want",
};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const LOCKED=["soul","timing","numerology"];
const isPro=()=>{try{const o=JSON.parse(ls.get("ng_pro")||"null");return !!(o&&o.key)}catch(e){return false}};

// ---------- saved charts ----------
const profiles=()=>{try{return JSON.parse(ls.get("ng_profiles")||"[]")}catch(e){return[]}};
function save(rec){if(!rec||!rec.date)return;const id=(rec.name||"").trim().toLowerCase()+"|"+rec.date;let p=profiles().filter(x=>x.id!=id);p.unshift({...rec,id,saved:Date.now()});ls.set("ng_profiles",JSON.stringify(p.slice(0,20)));drawProfiles()}
function drawProfiles(){const el=$("profiles");if(!el)return;const p=profiles();const cur=(()=>{try{const S=window.NG.S();return S?(S.inp.name||"").trim().toLowerCase():""}catch(e){return""}})();
 el.innerHTML=p.length?`<span class="pfl">My charts</span>`+p.map(x=>`<span class="pfc${(x.name||"").trim().toLowerCase()==cur?" on":""}"><button class="pfb" data-pid="${esc(x.id)}">${esc(x.name||"Unnamed")}<i>${esc(x.date)}</i></button><button class="pfx" data-del="${esc(x.id)}" aria-label="Remove ${esc(x.name||"chart")}">×</button></span>`).join(""):""}
document.addEventListener("click",e=>{const b=e.target.closest("[data-pid]");if(b){const o=profiles().find(x=>x.id==b.dataset.pid);if(o){window.NG.load(o);window.scrollTo({top:0,behavior:"smooth"})}return}
 const d=e.target.closest("[data-del]");if(d){ls.set("ng_profiles",JSON.stringify(profiles().filter(x=>x.id!=d.dataset.del)));drawProfiles()}});

// ---------- full version ----------
function paywall(view){const what={soul:"the Soul tab: life purpose, healing, chakras, tarot, crystals and spirit numbers",timing:"Timing: transits, progressions, eclipses and your life-cycle calendar",numerology:"full Numerology: name numbers, pinnacles, challenges, karmic debt and lessons"}[view]||"this";
 return`<div class="pw"><div class="pwi">✦</div><h3>Unlock the full Natal Genome</h3><p>Your free chart includes the wheel, placements, aspects and today's horoscope. Support the app once to unlock ${what}, plus any date and the week ahead in Daily.</p><button class="btn" data-unlock>Unlock everything</button></div>`}
function applyLock(){const pro=isPro();document.body.classList.toggle("ng-free",!pro);
 LOCKED.forEach(v=>{const sec=$("v-"+v);if(!sec)return;let pw=sec.querySelector(":scope > .pw");if(!pro&&!pw){sec.insertAdjacentHTML("afterbegin",paywall(v))}else if(pro&&pw)pw.remove()});
 const dw=$("dweek");if(dw){let t=document.getElementById("dteaser");if(!pro&&!t){dw.insertAdjacentHTML("beforebegin",`<div id="dteaser" class="pw sm"><p>Pick any date, see the week ahead and read all 12 sun signs with the full version.</p><button class="btn" data-unlock>Unlock everything</button></div>`)}else if(pro&&t)t.remove()}
 const pb=$("probadge");if(pb)pb.innerHTML=pro?`<span class="pill" style="background:#5fd3a022;color:#5fd3a0">✦ Full version</span>`:`<button class="btn ghost" data-unlock style="padding:6px 12px">✦ Unlock full version</button>`}
// free users: Daily stays on today
document.addEventListener("click",e=>{if(isPro())return;if(e.target.closest("#dprev,#dnext,#dweek .wd,#dsignchips a")){e.stopPropagation();e.preventDefault();openUnlock()}},true);
document.addEventListener("change",e=>{if(!isPro()&&e.target.id=="ddate"){e.stopPropagation();openUnlock();const t=new Date();e.target.value=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}},true);

function openUnlock(){const ready=!!(CFG.productId&&CFG.buyUrl);
 const body=`<div class="ds"><div class="dsl">What you get</div><div class="dsb">The Soul tab (life purpose, past-life gifts, healing, chakras, tarot, crystals, spirit numbers), Timing (transits, progressions, eclipses, life cycles), full Numerology, and Daily horoscopes for any date with the week ahead and all 12 signs. One payment, yours forever, on this device.</div></div>
 ${ready?`<div class="ds"><div class="dsl">Step 1 · Support the app</div><div class="dsb">${esc(CFG.priceNote)}. You'll get a license key by email.<div class="dacts"><a class="btn" href="${esc(CFG.buyUrl)}" target="_blank" rel="noopener">Get my license key</a></div></div></div>
 <div class="ds"><div class="dsl">Step 2 · Enter your key</div><div class="dsb"><input id="lkey" placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="width:100%;margin-top:6px"><div class="dacts"><button class="btn" id="lgo">Unlock</button></div><div id="lmsg" class="sub" style="margin-top:8px"></div></div></div>`
 :`<div class="ds"><div class="dsl">Coming soon</div><div class="dsb">Unlocking is being set up. Check back shortly.</div></div>`}`;
 window.NGSoul.open("FULL VERSION","✦ Unlock everything","#ffd166",body);
 const go=$("lgo");if(go)go.onclick=verify}
async function verify(){const k=($("lkey").value||"").trim();const m=$("lmsg");if(!k){m.textContent="Paste the key from your email.";return}
 m.textContent="Checking your key…";$("lgo").disabled=true;
 try{const r=await fetch("https://api.gumroad.com/v2/licenses/verify",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({product_id:CFG.productId,license_key:k})});
  const j=await r.json();const p=j&&j.purchase;
  if(j.success&&p&&!p.refunded&&!p.chargebacked&&!p.disputed){ls.set("ng_pro",JSON.stringify({key:k,at:Date.now(),email:p.email||""}));m.textContent="Unlocked. Thank you for supporting Natal Genome ✦";applyLock();setTimeout(()=>{document.getElementById("ngdx")&&document.getElementById("ngdx").click()},1200)}
  else m.textContent=j&&j.message?j.message:"That key didn't check out. Check for typos and try again.";
 }catch(e){m.textContent="Couldn't reach the license server. Check your connection and try again."}
 $("lgo").disabled=false}
document.addEventListener("click",e=>{if(e.target.closest("[data-unlock]")){e.preventDefault();openUnlock()}});

// ---------- install hint (iPhone Safari, not yet installed) ----------
function installHint(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1);
 const standalone=window.navigator.standalone||matchMedia("(display-mode: standalone)").matches;
 if(!ios||standalone||ls.get("ng_hint_closed"))return;
 const d=document.createElement("div");d.id="ihint";d.innerHTML=`<span>Install Natal Genome: tap <b>Share</b> <span aria-hidden="true">⬆︎</span> then <b>Add to Home Screen</b>.</span><button aria-label="Dismiss">×</button>`;
 document.body.appendChild(d);d.querySelector("button").onclick=()=>{ls.set("ng_hint_closed","1");d.remove()}}


// ---------- simplified app shell ----------
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function shell(S){const i=S.inp;const sm=$("shortmeta");if(sm){const t=S.noT?"time unknown":new Date(2000,0,1,i.h,i.mi).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});sm.textContent=`${i.d} ${MON[i.mo-1]} ${i.y} · ${t} · ${(i.place||"").split(",").slice(0,2).join(",")}`}
 const bp=$("birthpanel");if(bp&&!bp.dataset.w){bp.dataset.w=1;const h2=bp.querySelector("h2");h2.outerHTML=`<div class="bpt"><h2 style="margin:0">Birth data</h2><button type="button" class="btn ghost" id="bpedit" style="padding:6px 12px">Edit</button></div>`;
  $("bpedit").onclick=()=>{bp.classList.toggle("collapsed");$("bpedit").textContent=bp.classList.contains("collapsed")?"Edit":"Hide"}}
 document.body.classList.add("has-chart");if(bp){bp.classList.add("collapsed");const e=$("bpedit");if(e)e.textContent="Edit"}
 markMore()}
function markMore(){const v=(location.hash||"").slice(1);document.body.dataset.view=v||"daily";const m=document.querySelector("#nav a.more");if(m)m.classList.toggle("on",["placements","aspects","timing"].includes(v))}
window.addEventListener("hashchange",markMore);
document.addEventListener("click",e=>{if(e.target.closest("#nav a,[data-go]"))setTimeout(markMore,0);if(e.target.closest("#nav a.more")){e.stopPropagation();e.preventDefault();
 const it=[["placements","☰","Placements","Every planet, sign, house and dignity"],["aspects","△","Aspects","How your planets talk to each other"],["timing","⏱","Timing","Transits, progressions and life cycles"]];
 window.NGSoul.open("MORE","More","#c3cbe0",`<div class="mlist">${it.map(([v,g,t,d])=>`<button class="mli" data-go="${v}"><b>${g}</b><span>${t}<i>${d}</i></span></button>`).join("")}<button class="mli" data-go="edit"><b>✎</b><span>Edit birth data<i>Change the name, date, time or place</i></span></button><a class="mli" href="guide.html"><b>?</b><span>Beginner's guide<i>New to astrology? Start here</i></span></a>${isPro()?"":`<button class="mli" data-unlock><b>✦</b><span>Unlock full version<i>Soul, Timing, Numbers, any date</i></span></button>`}</div>`);return}
 const g=e.target.closest("[data-go]");if(g){const v=g.dataset.go;document.getElementById("ngdx").click();if(v=="edit"){const bp=$("birthpanel");bp.classList.remove("collapsed");$("bpedit").textContent="Hide";window.scrollTo({top:0,behavior:"smooth"})}else window.NG.go(v)}},true);

let first=true;window.NGPro={save,after:S=>{drawProfiles();applyLock();shell(S)},isPro};
drawProfiles();applyLock();installHint();
if("serviceWorker" in navigator&&(location.protocol=="https:"||location.hostname=="localhost"))navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
