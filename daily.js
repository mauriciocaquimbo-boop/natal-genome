// Natal Genome — Daily horoscope (transits for any date, computed offline in the browser)
(function(){
const E=window.NatalEngine,C=window.CONTENT,norm=E.norm;
const $=id=>document.getElementById(id);
const SIGNS=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const V="︎",SG="♈♉♊♋♌♍♎♏♐♑♒♓".split("").map(c=>c+V);
const PG={Sun:"☉",Moon:"☽",Mercury:"☿",Venus:"♀",Mars:"♂",Jupiter:"♃",Saturn:"♄",Uranus:"♅",Neptune:"♆",Pluto:"♇","North Node":"☊",Chiron:"⚷",ASC:"AC",MC:"MC"};
const gl=n=>["ASC","MC"].includes(n)?PG[n]:PG[n]+V;
const sgn=l=>Math.floor(norm(l)/30);
const ord=n=>n+(["th","st","nd","rd"][(n%100-20)%10]||["th","st","nd","rd"][n%100]||"th");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const TB=["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","North Node","Chiron"];
const ASP=[["Conjunction",0,"☌"],["Sextile",60,"✶"],["Square",90,"□"],["Trine",120,"△"],["Opposition",180,"☍"]];
const ASPC={Conjunction:"#ffd166",Trine:"#5fd3a0",Sextile:"#7cc4ff",Square:"#ff6b4a",Opposition:"#ff4f8b"};
const LIM={Sun:2,Mercury:2,Venus:2,Mars:2,Jupiter:2,Saturn:2,Uranus:1.5,Neptune:1.5,Pluto:1.5,"North Node":1,Chiron:1};
const WT={Moon:1,Sun:2,Mercury:1.6,Venus:1.8,Mars:2,Jupiter:2.4,Saturn:2.8,Uranus:2.6,Neptune:2.4,Pluto:2.8,"North Node":1.2,Chiron:1.4};
const WN={Sun:3,Moon:3,ASC:3,MC:2.5,Mercury:2,Venus:2.2,Mars:2.2,Jupiter:1.5,Saturn:1.6,Uranus:1,Neptune:1,Pluto:1,Chiron:1};
const WA={Conjunction:1.2,Opposition:1.1,Square:1.1,Trine:1,Sextile:.8};
let MK=4.5,LQ=12,NP=6,LI=34;
const SLOW=new Set(["Jupiter","Saturn","Uranus","Neptune","Pluto","North Node","Chiron"]);
const CONJT={Venus:1,Jupiter:1,Sun:.3,Moon:.3,Mercury:.3,"North Node":.3,Mars:-.6,Saturn:-.6,Pluto:-.6,Uranus:-.6,Neptune:-.3,Chiron:-.3};
const tone=(t,a)=>a=="Trine"||a=="Sextile"?1:a=="Conjunction"?CONJT[t]:-1;
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

// ---------- interpretation ----------
const TV={Sun:"The day's spotlight",Moon:"Today's mood",Mercury:"The day's conversations and plans",Venus:"Today's warmth and pleasure",Mars:"The day's drive",Jupiter:"Jupiter's generosity",Saturn:"Saturn's reality check",Uranus:"Uranus's jolt of change",Neptune:"Neptune's dreamy haze",Pluto:"Pluto's intensity","North Node":"The North Node's pull toward growth",Chiron:"Chiron's tender spotlight"};
const AV={Conjunction:"merges with",Sextile:"opens a door for",Square:"presses on",Trine:"flows easily into",Opposition:"pulls against"};
const ADV={
Sun:["Step forward: visibility works in your favor and people notice what you do.","Ego clashes are likely. Lead by example rather than insisting on being right."],
Moon:["Trust your gut and give yourself what you need emotionally; it pays off quickly.","Feelings run ahead of facts. Pause before reacting and name what you actually need."],
Mercury:["A good window to talk, write, pitch, sign or sort out a plan.","Double-check details and messages. Misunderstandings are easier to prevent than to fix."],
Venus:["Lean into connection, beauty and small pleasures. Kindness is returned.","Watch overspending and over-pleasing. Ask for what you want instead of hinting."],
Mars:["Momentum is on your side: start the hard task, train, make the move.","Short fuse energy. Channel it into effort, not arguments, and slow down on the road."],
Jupiter:["Say yes to growth: opportunities, generosity and a wider view are available.","Big promises and overconfidence. Keep the vision, but trim the excess."],
Saturn:["Steady work counts double. Commit, structure and finish something that lasts.","Delays or pressure test your patience. Do the next responsible step and don't force results."],
Uranus:["Fresh ideas and lucky breaks from the unexpected. Try the new approach.","Restless and disruptive. Expect plans to change and keep some flexibility."],
Neptune:["Imagination, music, compassion and intuition are strong. Create or rest.","Things are not as clear as they look. Avoid big decisions until the fog lifts."],
Pluto:["Real depth and influence: you can change something at the root.","Power struggles or obsessive thinking. Let go of what you can't control."],
"North Node":["A meaningful nudge toward who you're becoming. Follow the pull.","You may be tempted by the comfortable old pattern. Choose growth."],
Chiron:["Healing conversations and honest vulnerability go well.","An old sore spot is touched. Be gentle with yourself and others."]};
const NATAL=n=>n=="ASC"?"Ascendant (how you come across)":n=="MC"?"Midheaven (career and reputation)":`${n} (${C.PLANET[n]?C.PLANET[n][0]:n})`;
const MOONSIGN=["impulsive, brave and quick to act","steady, sensual and comfort-seeking","chatty, curious and restless","tender, protective and home-loving","warm, proud and expressive","practical, tidy and detail-minded","sociable, fair-minded and cooperative","intense, private and deep-feeling","upbeat, adventurous and honest","focused, serious and goal-driven","detached, inventive and friendly","dreamy, intuitive and soft-hearted"];
const MOONHOUSE=["You're more emotionally visible today. Take care of your body and how you show up.","Money, comfort and self-worth are on your mind. A good day to tidy your finances.","Errands, messages and short trips fill the day. Reach out to a sibling or neighbor.","Home and family call. Nest, cook, or spend time with the people who feel like home.","Play, romance and creativity light up. Make something or do something just for fun.","Routines, health and to-do lists get attention. Small fixes bring real relief.","Partners and one-on-one connections are in focus. Listen as much as you talk.","Deep conversations, shared money or intimacy come up. Honesty builds trust.","You want a bigger view: learning, travel plans or a meaningful conversation.","Work and reputation are in focus. Your efforts are more visible than usual.","Friends, groups and future plans bring good energy. Connect with your people.","A quieter day for rest, reflection and recharging. Protect your alone time."];
const PHASEDAY=["Set an intention and start something new, even small.","Push past hesitation and take the first concrete steps.","Decide and act. Obstacles now show you what to adjust.","Refine and improve. Tweak what you started rather than restarting.","Things come to light. Celebrate, release, and notice what's finished.","Share what you've learned and say thank you.","Clear out and let go of what isn't working.","Rest, reflect and wrap up before the next cycle."];
const PHN=["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
const RETRO={Mercury:"review, re-read and back up before you sign or send",Venus:"old loves and spending habits resurface; revisit, don't rush",Mars:"slow down on new fights and launches; rework instead",Jupiter:"inner growth over outer expansion",Saturn:"rebuild foundations and revisit commitments",Uranus:"inner change before outer change",Neptune:"see through old illusions",Pluto:"deep inner housecleaning",Chiron:"revisit an old wound with more compassion"};
const DAYNUM={1:"start something and take the lead",2:"cooperate, listen and be patient",3:"express yourself and be social",4:"work steadily and get organized",5:"welcome change and try something new",6:"care for home, family and responsibilities",7:"reflect, study and spend time alone",8:"focus on money, goals and decisions",9:"finish, forgive and clear space",11:"trust intuition and inspiration",22:"build something big and practical",33:"lead with compassion"};

// ---------- math ----------
const sep=(a,b)=>{let s=Math.abs(a-b)%360;return Math.min(s,360-s)};
const dsum=n=>String(n).split("").reduce((a,b)=>a+ +b,0);
const red=n=>{while(n>9&&![11,22,33].includes(n))n=dsum(n);return n};
const dayStart=ds=>{const[y,m,d]=ds.split("-").map(Number);return new Date(y,m-1,d,0,0,0)};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const addDays=(ds,k)=>{const d=dayStart(ds);d.setDate(d.getDate()+k);return iso(d)};
const hhmm=d=>d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
const cache={};
function sky(ds){if(cache[ds])return cache[ds];const t0=dayStart(ds).getTime(),t1=dayStart(addDays(ds,1)).getTime();const H=24,step=(t1-t0)/H;
 const L={};for(const b of TB){L[b]=[];for(let i=0;i<=H;i++)L[b].push(E.lonAt(b,new Date(t0+i*step)))}
 const noon=new Date(t0+12*step);const pos={};for(const b of TB){const l=L[b][12];if(l==null)continue;pos[b]={lon:l,retro:b!="North Node"&&E.speed(b,noon)<0,ingress:sgn(L[b][0])!=sgn(L[b][H])?SIGNS[sgn(L[b][H])]:null}}
 const phase=norm(pos.Moon.lon-pos.Sun.lon);
 return cache[ds]={ds,t0,t1,step,L,pos,phase,noon}}
function timeAt(sk,i){return new Date(sk.t0+i*sk.step)}
// refine minimum orb between hourly samples
function minOrb(sk,fa,fb,ang){let best=1e9,bi=0;for(let i=0;i<=24;i++){const o=Math.abs(sep(fa(i),fb(i))-ang);if(o<best){best=o;bi=i}}
 let lo=Math.max(0,bi-1),hi=Math.min(24,bi+1);for(let k=0;k<40;k++){const m1=lo+(hi-lo)/3,m2=hi-(hi-lo)/3;const f=x=>{const i=Math.floor(x),fr=x-i;const g=fn=>{const a=fn(i),b=fn(Math.min(24,i+1));let d=b-a;if(d>180)d-=360;if(d<-180)d+=360;return a+d*fr};return Math.abs(sep(g(fa),g(fb))-ang)};if(f(m1)<f(m2))hi=m2;else lo=m1}
 const x=(lo+hi)/2;const i=Math.floor(x),fr=x-i;const g=fn=>{const a=fn(i),b=fn(Math.min(24,i+1));let d=b-a;if(d>180)d-=360;if(d<-180)d+=360;return a+d*fr};return{orb:Math.abs(sep(g(fa),g(fb))-ang),at:x}}

function personalDay(S,ds){const sk=sky(ds);const tg=[...Object.keys(WN)].filter(n=>S.P[n]);const out=[];
 for(const t of TB){if(!sk.pos[t])continue;for(const n of tg){if(t==n&&SLOW.has(t))continue;const nl=S.P[n].lon;for(const[a,ang,g]of ASP){
  const noonOrb=Math.abs(sep(sk.L[t][12],nl)-ang);let m=null;
  if(t=="Moon"){if(noonOrb>9)continue;m=minOrb(sk,i=>sk.L.Moon[i],()=>nl,ang);if(m.orb>1||m.at<=0.01||m.at>=23.99)continue}
  else{const lim=LIM[t];if(noonOrb>lim)continue;m=minOrb(sk,i=>sk.L[t][i],()=>nl,ang)}
  const orb=t=="Moon"?m.orb:noonOrb;const lim=t=="Moon"?1:LIM[t];
  const appl=Math.abs(sep(sk.L[t][13],nl)-ang)<Math.abs(sep(sk.L[t][12],nl)-ang);
  const exact=m.orb<.25&&m.at>.01&&m.at<23.99;
  const sc=WT[t]*WN[n]*WA[a]*(1-.5*orb/lim)*(appl?1.1:.9)*(exact?1.25:1);
  out.push({t,n,a,g,orb,appl,exact,at:exact||t=="Moon"?timeAt(sk,m.at):null,score:sc,tone:tone(t,a)})}}}
 out.sort((x,y)=>y.score-x.score);
 const fast=out.filter(x=>!SLOW.has(x.t)),slow=out.filter(x=>SLOW.has(x.t));
 const cat={love:x=>["Venus","Moon"].includes(x.t)||["Venus","Moon"].includes(x.n),work:x=>["Saturn","Sun","Mercury","Jupiter"].includes(x.t)||["MC","Saturn","Sun"].includes(x.n),energy:x=>["Mars","Sun"].includes(x.t)||["Mars","Sun","ASC"].includes(x.n)};
 const val=x=>x.tone*x.score*(SLOW.has(x.t)?.35:1);
 const meter=f=>{const v=out.filter(f).reduce((s,x)=>s+val(x),0);return Math.max(1,Math.min(5,Math.round(3+v/MK)))};
 const net=out.reduce((s,x)=>s+val(x),0),load=out.reduce((s,x)=>s+x.score*(SLOW.has(x.t)?.35:1),0);
 const moonH=S.cusps?E.houseOf(sk.pos.Moon.lon,S.cusps):((sgn(sk.pos.Moon.lon)-sgn(S.P.Sun.lon)+12)%12)+1;
 const [Y,M,D]=ds.split("-").map(Number);const pd=red(red(red(S.inp.mo)+red(S.inp.d)+red(dsum(Y)))+red(M)+red(D));
 return{ds,sk,list:out,fast,slow,net0:net,load0:load,meters:{Love:meter(cat.love),Work:meter(cat.work),Energy:meter(cat.energy)},net,load,moonH,pd,
  label:(fast.length==0||load<LQ)?"Quiet":net>NP?"Flowing":net<-NP?"Challenging":load>LI?"Intense":"Mixed"}}

function skyAspects(sk){const out=[];const b=TB.filter(x=>x!="North Node"&&x!="Chiron");
 for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const p=b[i],q=b[j];for(const[a,ang,g]of ASP){
  if(p=="Moon"||q=="Moon"){const m=minOrb(sk,k=>sk.L[p][k],k=>sk.L[q][k],ang);if(m.orb<.5&&m.at>.01&&m.at<23.99)out.push({p,q,a,g,orb:m.orb,at:timeAt(sk,m.at),w:(WT[p]+WT[q])*WA[a]*.6,tone:tone(p=="Moon"?q:p,a)})}
  else{const o=Math.abs(sep(sk.L[p][12],sk.L[q][12])-ang);if(o<=1.5&&!(SLOW.has(p)&&SLOW.has(q)&&o>1))out.push({p,q,a,g,orb:o,at:null,w:(WT[p]+WT[q])*WA[a]*(1-o/3),tone:a=="Conjunction"?(CONJT[p]+CONJT[q])/2:tone(p,a)})}}}
 return out.sort((x,y)=>y.w-x.w)}

// ---------- render ----------
let CUR=null,SIGNSEL=null;
const dots=v=>"●".repeat(v)+"<span style='opacity:.25'>"+"●".repeat(5-v)+"</span>";
const LC={Quiet:"#8aa0c8",Flowing:"#5fd3a0",Challenging:"#ff6b4a",Intense:"#ff4f8b",Mixed:"#ffd166"};
function render(S){if(!$("v-daily"))return;if(!CUR)CUR=iso(new Date());$("ddate").value=CUR;const r=personalDay(S,CUR);const sk=r.sk;
 const d=dayStart(CUR);$("dhead").textContent=`${WD[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
 const ph=Math.floor(norm(sk.phase+22.5)/45)%8;const msn=sgn(sk.pos.Moon.lon);
 $("dkpis").innerHTML=[["DAY TONE",`<span style="color:${LC[r.label]}">${r.label}</span>`],["MOON",`${SG[msn]} ${SIGNS[msn]}`],["PHASE",PHN[ph]],["PERSONAL DAY",r.pd]].map(([k,v])=>`<div class="dk"><div class="dkk">${k}</div><div class="dkv">${v}</div></div>`).join("")+
  `<div class="dk"><div class="dkk">LOVE · WORK · ENERGY</div><div class="dm">${Object.entries(r.meters).map(([k,v],i)=>`<div class="dmr"><span>${k}</span><span style="color:${["#ffd166","#7cc4ff","#ff6b4a"][i]}">${dots(v)}</span></div>`).join("")}</div></div>`;
 const top=r.fast.slice(0,3);const cardOf=(x,i)=>{const hn=["ASC","MC"].includes(x.n)?null:S.P[x.n].house;
  return`<div class="card" style="border-color:${ASPC[x.a]}"><b>${gl(x.t)} ${x.t} ${x.g} your ${gl(x.n)} ${x.n==="ASC"?"Ascendant":x.n==="MC"?"Midheaven":x.n} <span class="pill" style="background:${ASPC[x.a]}22;color:${ASPC[x.a]}">${x.a}</span>${x.exact||x.t=="Moon"?` <span class="pill" style="background:#ffffff12;color:#c3cbe0">${x.exact?"exact":"peaks"} ~${hhmm(x.at)}</span>`:` <span class="sub">${x.orb.toFixed(1)}° ${x.appl?"building":"easing"}</span>`}</b>
  <p>${TV[x.t]} ${AV[x.a]} your natal ${NATAL(x.n)}.${hn&&!S.noT?` This touches your ${ord(hn)} house: ${C.HOUSE[hn-1]}.`:""} ${ADV[x.t][x.tone>=0?0:1]}${SLOW.has(x.t)?` <span class="sub">Slow-moving: part of a longer chapter, active for weeks.</span>`:""}</p></div>`};
 $("dmain").innerHTML=(top.length?top.map(cardOf).join(""):`<div class="card" style="border-color:#8aa0c8"><b>A quiet day for you</b><p>No fast-moving planets touch your chart closely today. Good for routine, rest and catching up.</p></div>`)+
  (r.slow.length?`<h2 style="margin:18px 0 8px">The bigger picture · slow planets active this month</h2>`+r.slow.slice(0,3).map(cardOf).join(""):"");
 const mh=r.moonH;
 const retro=Object.entries(sk.pos).filter(([n,p])=>p.retro&&RETRO[n]).map(([n])=>n);const ing=Object.entries(sk.pos).filter(([n,p])=>p.ingress).map(([n,p])=>`${gl(n)} ${n} enters ${p.ingress}`);
 $("dside").innerHTML=`<div class="card" style="border-color:#c3cbe0"><b>☽${V} Moon in ${SIGNS[msn]} · your ${ord(mh)} house${S.noT?" (solar houses)":""}</b><p>The mood is ${MOONSIGN[msn]}. ${MOONHOUSE[mh-1]}</p></div>
  <div class="card" style="border-color:#b18cff"><b>${PHN[ph]} · ${Math.round(sk.phase)}°</b><p>${PHASEDAY[ph]}</p></div>
  <div class="card" style="border-color:#ffd166"><b>Personal day ${r.pd} · ${C.NUM[r.pd]}</b><p>Numerology for this date: ${DAYNUM[r.pd]}.</p></div>
  ${ing.length?`<div class="card" style="border-color:#7cc4ff"><b>Sign changes today</b><p>${ing.join(" · ")}</p></div>`:""}
  <div class="card" style="border-color:#ff8fb3"><b>Retrograde ${retro.length?"· "+retro.length:""}</b><p>${retro.length?retro.map(n=>`${gl(n)} <b style="display:inline">${n}</b>: ${RETRO[n]}`).join("<br>"):"No planets are retrograde. Forward motion is easier."}</p></div>`;
 // sky table
 $("dsky").innerHTML=`<tr><th>PLANET</th><th>SIGN</th><th>YOUR HOUSE</th></tr>`+TB.filter(n=>sk.pos[n]).map(n=>{const p=sk.pos[n];const h=S.cusps?E.houseOf(p.lon,S.cusps):null;return`<tr><td>${gl(n)} ${n}${p.retro?" ℞":""}</td><td>${SG[sgn(p.lon)]} ${SIGNS[sgn(p.lon)]} ${Math.floor(p.lon%30)}°</td><td>${h?ord(h)+" · "+C.HOUSESHORT[h-1]:"—"}</td></tr>`}).join("");
 // week strip
 let w="";for(let k=0;k<7;k++){const ds=addDays(CUR,k),q=personalDay(S,ds),dd=dayStart(ds),x=q.fast.find(a=>a.at)||q.fast[0];
  w+=`<div class="wd${k==0?" on":""}" data-d="${ds}"><div class="sub">${WD[dd.getDay()]} ${dd.getDate()}</div><div class="wl" style="color:${LC[q.label]}">${q.label}</div><div class="wa">${x?`${gl(x.t)}${x.g}${gl(x.n)}`:"—"}</div><div class="wm">${Object.values(q.meters).map(v=>`<i style="height:${v*5}px"></i>`).join("")}</div></div>`}
 $("dweek").innerHTML=w;document.querySelectorAll("#dweek .wd").forEach(e=>e.onclick=()=>{CUR=e.dataset.d;render(S)});
 drawSigns(S,sk)}
function drawSigns(S,sk){const sa=skyAspects(sk);if(SIGNSEL==null)SIGNSEL=sgn(S.P.Sun.lon);
 $("dsignchips").innerHTML=SIGNS.map((s,i)=>`<a data-s="${i}" class="${i==SIGNSEL?"on":""}">${SG[i]} ${s}</a>`).join("");
 document.querySelectorAll("#dsignchips a").forEach(a=>a.onclick=()=>{SIGNSEL=+a.dataset.s;drawSigns(S,sk)});
 const s=SIGNSEL,h=b=>((sgn(sk.pos[b].lon)-s+12)%12)+1;const mh=h("Moon"),sh=h("Sun");
 const parts=[`<div class="card" style="border-color:#c3cbe0"><b>☽${V} Moon in your ${ord(mh)} house · ${C.HOUSESHORT[mh-1]}</b><p>${MOONHOUSE[mh-1]}</p></div>`];
 sa.slice(0,2).forEach(x=>{const hp=h(x.p),hq=h(x.q);parts.push(`<div class="card" style="border-color:${ASPC[x.a]}"><b>${gl(x.p)} ${x.p} ${x.g} ${gl(x.q)} ${x.q} <span class="pill" style="background:${ASPC[x.a]}22;color:${ASPC[x.a]}">${x.a}</span>${x.at?` <span class="sub">~${hhmm(x.at)}</span>`:""}</b><p>${hp==hq?`Lands in your ${ord(hp)} house (${C.HOUSE[hp-1]}).`:`Links your ${ord(hp)} house (${C.HOUSE[hp-1]}) with your ${ord(hq)} house (${C.HOUSE[hq-1]}).`} ${ADV[x.p=="Moon"?x.q:x.p][x.tone>=0?0:1]}</p></div>`)});
 parts.push(`<div class="card" style="border-color:#ffd166"><b>☉${V} Sun in your ${ord(sh)} house · this month's focus</b><p>${C.HOUSE[sh-1][0].toUpperCase()+C.HOUSE[sh-1].slice(1)}.</p></div>`);
 $("dsign").innerHTML=`<div class="sub" style="margin:2px 0 10px">${SG[s]} ${SIGNS[s]} · solar houses counted from ${SIGNS[s]}, for anyone with the Sun in ${SIGNS[s]}.</div>`+parts.join("")}
function init(){const dd=$("ddate");if(!dd||dd.dataset.w)return;dd.dataset.w=1;const S=()=>window.NG.S();
 dd.onchange=()=>{if(dd.value){CUR=dd.value;render(S())}};
 $("dprev").onclick=()=>{CUR=addDays(CUR,-1);render(S())};$("dnext").onclick=()=>{CUR=addDays(CUR,1);render(S())};$("dtoday").onclick=()=>{CUR=iso(new Date());render(S())}}
window.NGDaily={cal:(a,b,c,d)=>{MK=a;LQ=b;NP=c;LI=d;for(const k in cache)delete cache[k]},render:S=>{init();SIGNSEL=null;render(S)},personalDay,sky,skyAspects};
})();
