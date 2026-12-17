(function(){
const A=Astronomy,E=NatalEngine,C=CONTENT,norm=E.norm;
const $=id=>document.getElementById(id);
const SIGNS=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const V="︎",SG="♈♉♊♋♌♍♎♏♐♑♒♓".split("").map(c=>c+V);
const EL=["fire","earth","air","water"],MO=["Cardinal","Fixed","Mutable"];
const ELH={fire:"#ff6b4a",earth:"#7bd389",air:"#7cc4ff",water:"#b18cff"};
const PG={Sun:"☉",Moon:"☽",Mercury:"☿",Venus:"♀",Mars:"♂",Jupiter:"♃",Saturn:"♄",Uranus:"♅",Neptune:"♆",Pluto:"♇","North Node":"☊",Chiron:"⚷",Lilith:"⚸",Ceres:"⚳",Pallas:"⚴",Juno:"⚵",Vesta:"⚶","Part of Fortune":"⊗",Vertex:"Vx",ASC:"AC",MC:"MC"};
const gl=n=>["ASC","MC","Vertex"].includes(n)?PG[n]:PG[n]+V;
const CORE=["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","North Node","Chiron"];
const TEN=CORE.slice(0,10);
const PTS=["Lilith","Ceres","Pallas","Juno","Vesta","Part of Fortune","Vertex"];
const W={Sun:3,Moon:3,ASC:3,Mercury:2,Venus:2,Mars:2};
const ASPC={Conjunction:"#ffd166",Trine:"#5fd3a0",Sextile:"#7cc4ff",Square:"#ff6b4a",Opposition:"#ff4f8b",Quincunx:"#c792ea",Semisextile:"#8aa0c8",Semisquare:"#ff9e7a",Sesquiquadrate:"#ff9e7a",Parallel:"#ffd166",Contraparallel:"#ff4f8b"};
const ASPG={Conjunction:"☌",Trine:"△",Sextile:"✶",Square:"□",Opposition:"☍",Quincunx:"⚻",Semisextile:"⚺",Semisquare:"∠",Sesquiquadrate:"⚼",Parallel:"∥",Contraparallel:"#"};
const MAJ=new Set(["Conjunction","Sextile","Square","Trine","Opposition"]);
const fmt=l=>`${Math.floor(l%30)}°${String(Math.floor((l%1)*60)).padStart(2,"0")}′`;
const sgn=l=>Math.floor(norm(l)/30);
const ord=n=>n+(["th","st","nd","rd"][(n%100-20)%10]||["th","st","nd","rd"][n%100]||"th");
const DOM={Sun:[4],Moon:[3],Mercury:[2,5],Venus:[1,6],Mars:[0,7],Jupiter:[8,11],Saturn:[9,10],Uranus:[10],Neptune:[11],Pluto:[7]};
const EXA={Sun:0,Moon:1,Mercury:5,Venus:11,Mars:9,Jupiter:3,Saturn:6};
const TRAD=["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"];
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fdate=ms=>{const d=new Date(ms);return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`};
const fmy=ms=>{const d=new Date(ms);return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

// ---------- cities ----------
let CITY=null;
const fold=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function cities(){if(!CITY){CITY=CITIES.rows.split("\n").map(r=>{const[n,cc,ad,la,lo,tz]=r.split("|");return{n,f:fold(n),cc,ad,lat:+la,lon:+lo,tz:CITIES.tz[+tz]}})}return CITY}
const cname=c=>`${c.n}${c.ad?", "+c.ad:""}, ${CITIES.cc[c.cc]||c.cc}`;
let chosen=null,acSel=-1,acItems=[];
$("icity").addEventListener("input",()=>{chosen=null;const q=fold($("icity").value.trim());const L=$("aclist");if(q.length<2){L.hidden=true;return}
 const parts=q.split(",").map(s=>s.trim());const nm=parts[0],rest=parts.slice(1).join(" ");const all=cities();const out=[];
 for(const c of all){if(c.f.startsWith(nm)&&(!rest||fold(cname(c)).includes(rest))){out.push(c);if(out.length>=9)break}}
 if(out.length<9)for(const c of all){if(!c.f.startsWith(nm)&&c.f.includes(nm)&&(!rest||fold(cname(c)).includes(rest))){out.push(c);if(out.length>=9)break}}
 acItems=out;acSel=-1;L.innerHTML=out.map((c,i)=>`<li data-i="${i}">${c.n}<span>${c.ad?" · "+c.ad:""} · ${CITIES.cc[c.cc]||c.cc}</span></li>`).join("")||`<li><span>No match — try a nearby larger city or enter coordinates manually.</span></li>`;L.hidden=false});
$("aclist").addEventListener("mousedown",e=>{const li=e.target.closest("li[data-i]");if(li)pick(acItems[+li.dataset.i])});
$("icity").addEventListener("keydown",e=>{const L=$("aclist");if(L.hidden)return;if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();acSel=Math.max(0,Math.min(acItems.length-1,acSel+(e.key=="ArrowDown"?1:-1)));[...L.children].forEach((li,i)=>li.classList.toggle("on",i==acSel))}else if(e.key=="Enter"&&acSel>=0){e.preventDefault();pick(acItems[acSel])}});
$("icity").addEventListener("blur",()=>setTimeout(()=>$("aclist").hidden=true,150));
function pick(c){chosen=c;$("icity").value=cname(c);$("aclist").hidden=true;$("where").textContent=`${c.lat.toFixed(4)}°, ${c.lon.toFixed(4)}° · ${c.tz}`}
$("imanual").onchange=()=>$("manual").classList.toggle("on",$("imanual").checked);
$("inotime").onchange=()=>{$("itime").disabled=$("inotime").checked};
// ---------- time zones ----------
function tzOffsetMin(utcMs,tz){const f=new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});
 const p={};f.formatToParts(new Date(utcMs)).forEach(x=>p[x.type]=x.value);return(Date.UTC(+p.year,p.month-1,+p.day,+p.hour%24,+p.minute,+p.second)-utcMs)/60000}
function zonedToUtc(y,mo,d,h,mi,tz){const wall=Date.UTC(y,mo-1,d,h,mi);let utc=wall;for(let i=0;i<4;i++)utc=wall-tzOffsetMin(utc,tz)*60000;return utc}

// ---------- form ----------
$("f").addEventListener("submit",e=>{e.preventDefault();run()});
$("sample").onclick=()=>{$("iname").value="Alex Rivera";$("idate").value="1990-06-15";$("itime").value="14:30";$("inotime").checked=false;$("itime").disabled=false;$("imanual").checked=false;$("manual").classList.remove("on");
 const c=cities().find(c=>c.n=="Chicago"&&c.cc=="US");pick(c);run()};
function run(){$("err").textContent="";try{
 const ds=$("idate").value;if(!ds)throw"Enter a birth date.";const[y,mo,d]=ds.split("-").map(Number);if(y<1900||y>2099)throw"Dates from 1900 to 2099 are supported.";
 const noTime=$("inotime").checked;const[h,mi]=(noTime?"12:00":($("itime").value||"12:00")).split(":").map(Number);
 let lat,lon,utc,placeLabel,offH;
 if($("imanual").checked){lat=parseFloat($("ilat").value);lon=parseFloat($("ilon").value);offH=parseFloat($("ioff").value);if([lat,lon,offH].some(isNaN))throw"Fill in latitude, longitude and UTC offset.";if(Math.abs(lat)>89.9||Math.abs(lon)>180)throw"Coordinates out of range.";utc=Date.UTC(y,mo-1,d,h,mi)-offH*3600000;placeLabel=`${lat.toFixed(3)}°, ${lon.toFixed(3)}°`}
 else{if(!chosen)throw"Pick a birth place from the list (or enter coordinates manually).";lat=chosen.lat;lon=chosen.lon;utc=zonedToUtc(y,mo,d,h,mi,chosen.tz);offH=tzOffsetMin(utc,chosen.tz)/60;placeLabel=cname(chosen)}
 const input={name:$("iname").value.trim(),y,mo,d,h,mi,noTime,lat,lon,utc,offH,place:placeLabel,hs:$("ihs").value};
 const _rec={name:input.name,date:ds,time:$("itime").value,noTime,manual:$("imanual").checked,lat:$("ilat").value,lon:$("ilon").value,off:$("ioff").value,city:chosen?cname(chosen):"",cityKey:chosen?[chosen.n,chosen.cc,chosen.lat]:null,hs:input.hs};store.set("ng_last",JSON.stringify(_rec));try{window.NGPro&&NGPro.save(_rec)}catch(e){}
 document.body.classList.add("loading");setTimeout(()=>{try{build(input)}catch(ex){console.error(ex);$("err").textContent="Something went wrong building this chart: "+ex.message}document.body.classList.remove("loading")},20);
}catch(ex){$("err").textContent=typeof ex=="string"?ex:ex.message}}
// restore
function restore(o){chosen=null;$("iname").value=o.name||"";$("idate").value=o.date||"";$("itime").value=o.time||"12:00";$("inotime").checked=!!o.noTime;$("itime").disabled=!!o.noTime;$("imanual").checked=!!o.manual;$("manual").classList.toggle("on",!!o.manual);$("ilat").value=o.lat||"";$("ilon").value=o.lon||"";$("ioff").value=o.off||"";$("ihs").value=o.hs||"placidus";
 if(o.cityKey){const c=cities().find(c=>c.n==o.cityKey[0]&&c.cc==o.cityKey[1]&&Math.abs(c.lat-o.cityKey[2])<1e-3);if(c)pick(c)}}
(function(){const s=store.get("ng_last");if(!s)return;try{restore(JSON.parse(s))}catch(e){}})();

// ---------- numerology helpers ----------
const dsum=n=>String(n).split("").reduce((a,b)=>a+ +b,0);
const red=n=>{while(n>9&&![11,22,33].includes(n))n=dsum(n);return n};
const red1=n=>{while(n>9)n=dsum(n);return n};
const chain=n=>{const o=[n];while(n>9&&![11,22,33].includes(n)){n=dsum(n);o.push(n)}return o};
const LV={a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8,i:9,j:1,k:2,l:3,m:4,n:5,o:6,p:7,q:8,r:9,s:1,t:2,u:3,v:4,w:5,x:6,y:7,z:8};
const clean=s=>(s||"").toLowerCase().normalize("NFD").replace(/[^a-z]/g,"");

// ---------- state ----------
let S={};
function build(inp){
 const date=new Date(inp.utc);const ch=E.chart(date,inp.lat,inp.lon,inp.hs);
 const P={};for(const[n,p]of Object.entries(ch.pos))P[n]={name:n,...p};
 const noT=inp.noTime;
 if(noT){delete P["Part of Fortune"];delete P.Vertex}else{P.ASC={name:"ASC",lon:ch.asc,house:1,dec:null};P.MC={name:"MC",lon:ch.mc,house:10,dec:null}}
 for(const p of Object.values(P)){p.sign=SIGNS[sgn(p.lon)];p.el=EL[sgn(p.lon)%4];p.mo=MO[sgn(p.lon)%3];if(noT)p.house=null}
 const now=new Date();const age=(now-date)/31556952000;
 S={inp,ch,P,noT,date,now,age,asc:noT?0:ch.asc,cusps:noT?null:ch.cusps,night:noT?null:ch.night,pts:PTS.filter(n=>P[n]),body:[...CORE,...PTS].filter(n=>P[n])};
 S.aspects=computeAspects(P);S.parallels=computeParallels(P);
 S.phase=norm(P.Moon.lon-P.Sun.lon);
 S.tr=transitsNow();S.trAsp=transitAspects();S.prog=progressions();
 S.num=numerology(inp);
 S.sigs=signatures();
 $("empty").hidden=true;$("out").hidden=false;
 renderAll();go(location.hash.slice(1)||"chart");
 $("out").scrollIntoView({behavior:"smooth",block:"start"});
 setTimeout(()=>{try{S.cycles=lifeCycles();drawTimeline()}catch(e){console.error(e)}try{drawEclipses()}catch(e){console.error(e)}},30);
}

// ---------- aspects ----------
function computeAspects(P){const list=[["Conjunction",0,8],["Sextile",60,5],["Square",90,7],["Trine",120,7],["Opposition",180,8],["Quincunx",150,2.5],["Semisextile",30,1.5],["Semisquare",45,1.5],["Sesquiquadrate",135,1.5]];
 const names=Object.keys(P),out=[];const pt=n=>PTS.includes(n);
 for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++){const a=names[i],b=names[j];const angles=["ASC","MC","Vertex","Part of Fortune"];if(angles.includes(a)&&angles.includes(b))continue;
  let s=Math.abs(P[a].lon-P[b].lon)%360;s=Math.min(s,360-s);
  for(const[n,ang,orb]of list){let o=orb;if(pt(a)||pt(b))o=Math.min(o,ang%180==0?3:2);if(a=="Chiron"||b=="Chiron")o=Math.min(o,5);if(["North Node","ASC","MC"].some(x=>x==a||x==b))o=Math.min(o,Math.max(orb-2,1.5));
   if(S.noT&&(a=="Moon"||b=="Moon"))o=Math.min(o,ang%90==0?6:4);
   if(Math.abs(s-ang)<=o)out.push({a,b,type:n,orb:Math.abs(s-ang),minor:pt(a)||pt(b)})}}
 return out}
function computeParallels(P){const n=Object.keys(P).filter(k=>P[k].dec!=null),out=[];for(let i=0;i<n.length;i++)for(let j=i+1;j<n.length;j++){const x=P[n[i]].dec,y=P[n[j]].dec;if(Math.abs(x-y)<=1)out.push({a:n[i],b:n[j],type:"Parallel",orb:Math.abs(x-y)});else if(Math.abs(x+y)<=1)out.push({a:n[i],b:n[j],type:"Contraparallel",orb:Math.abs(x+y)})}return out}
function dignity(n){const s=sgn(S.P[n].lon);if(!DOM[n])return"";if(DOM[n].includes(s))return"Domicile";if(EXA[n]===s)return"Exaltation";if(DOM[n].some(x=>(x+6)%12===s))return"Detriment";if(EXA[n]!==undefined&&(EXA[n]+6)%12===s)return"Fall";return"Peregrine"}
const decan=l=>{const s=sgn(l),k=Math.floor((l%30)/10);return{k:k+1,sub:(s+4*k)%12}};

// ---------- transits / progressions ----------
function transitsNow(){const o={};for(const n of ["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","North Node","Chiron"]){const l=E.lonAt(n,S.now);if(l!=null)o[n]={lon:l,retro:E.speed(n,S.now)<0}}return o}
function transitAspects(){const slow=["Jupiter","Saturn","Uranus","Neptune","Pluto","Chiron","North Node"],tg=[...CORE,"ASC","MC"].filter(n=>S.P[n]),out=[];
 for(const t of slow){if(!S.tr[t])continue;for(const n of tg){let s=Math.abs(S.tr[t].lon-S.P[n].lon)%360;s=Math.min(s,360-s);for(const[nm,ang]of [["Conjunction",0],["Sextile",60],["Square",90],["Trine",120],["Opposition",180]])if(Math.abs(s-ang)<=3)out.push({t,n,type:nm,orb:Math.abs(s-ang)})}}
 return out.sort((a,b)=>a.orb-b.orb)}
function progressions(){const pd=new Date(S.date.getTime()+S.age*86400000);const o={};for(const n of ["Sun","Moon","Mercury","Venus","Mars"]){o[n]={lon:E.lonAt(n,pd),retro:E.speed(n,pd)<0}}
 const arc=norm(o.Sun.lon-S.P.Sun.lon);o.saMC=S.noT?null:norm(S.P.MC.lon+arc);o.phase=norm(o.Moon.lon-o.Sun.lon);
 // next progressed moon ingress
 const cur=sgn(o.Moon.lon);let t=pd.getTime(),k=0;while(k<60&&sgn(E.lonAt("Moon",new Date(t)))==cur){t+=0.05*86400000;k++}
 o.moonIngressReal=S.date.getTime()+((t-S.date.getTime())/86400000)*31556952000;o.moonNext=SIGNS[(cur+1)%12];
 // progressed sun sign change age
 o.contacts=[];for(const pn of ["Sun","Moon","Mercury","Venus","Mars"])for(const n of [...TEN,"ASC","MC"].filter(x=>S.P[x])){if(pn==n)continue;let s=Math.abs(o[pn].lon-S.P[n].lon)%360;s=Math.min(s,360-s);for(const[nm,ang]of [["Conjunction",0],["Square",90],["Trine",120],["Opposition",180],["Sextile",60]])if(Math.abs(s-ang)<=1)o.contacts.push({p:pn,n,type:nm,orb:Math.abs(s-ang)})}
 o.contacts.sort((a,b)=>a.orb-b.orb);return o}
function lifeCycles(){const b=S.date.getTime(),end=b+92*31556952000,day=86400000;const ev=[];
 function scan(body,target,step,label,color,maxPasses=99,minY=0){let t=b+Math.max(step*day*2,minY*31556952000),prev=null,passes=[];
  while(t<end){const l=E.lonAt(body,new Date(t));if(l==null)break;const d=((l-target+540)%360)-180;if(prev!=null&&Math.sign(d)!=Math.sign(prev.d)&&Math.abs(d)<30){let lo=prev.t,hi=t;for(let i=0;i<25;i++){const m=(lo+hi)/2;const dm=((E.lonAt(body,new Date(m))-target+540)%360)-180;if(Math.sign(dm)==Math.sign(prev.d))lo=m;else hi=m}passes.push(hi)}prev={t,d};t+=step*day}
  const groups=[];passes.forEach(p=>{const g=groups[groups.length-1];if(g&&p-g[g.length-1]<500*day)g.push(p);else groups.push([p])});
  groups.slice(0,maxPasses).forEach((g,i)=>ev.push({label:typeof label=="function"?label(i):label,color,first:g[0],last:g[g.length-1],age:(g[0]-b)/31556952000}))}
 const P=S.P;
 scan("Saturn",P.Saturn.lon,5,i=>["1st Saturn return","2nd Saturn return","3rd Saturn return"][i],"#b18cff",3,20);
 scan("Uranus",norm(P.Uranus.lon+180),5,"Uranus opposition","#7cc4ff",1,30);
 scan("Uranus",norm(P.Uranus.lon+90),5,"Uranus square","#7cc4ff",1,12);
 scan("Neptune",norm(P.Neptune.lon+90),5,"Neptune square","#7cc4ff",1,25);
 const pl=[];scan("Pluto",norm(P.Pluto.lon+90),5,"Pluto square","#ff4f8b",1,10);
 if(P.Chiron)scan("Chiron",P.Chiron.lon,5,"Chiron return","#c792ea",1,40);
 scan("North Node",P["North Node"].lon,4,i=>`Nodal return ${i+1}`,"#ffd166",5,10);
 // next jupiter return after now
 const jr=[];(function(){let t=S.now.getTime(),prev=null;const tg=P.Jupiter.lon;while(t<S.now.getTime()+13*31556952000){const d=((E.lonAt("Jupiter",new Date(t))-tg+540)%360)-180;if(prev!=null&&Math.sign(d)!=Math.sign(prev)&&Math.abs(d)<30){ev.push({label:"Next Jupiter return",color:"#5fd3a0",first:t,last:t,age:(t-b)/31556952000});break}prev=d;t+=3*day}})();
 return ev.filter(e=>e.age<=90).sort((a,b)=>a.age-b.age)}

// ---------- numerology ----------
function numerology(inp){const m=red(inp.mo),d=red(inp.d),yr=red(dsum(inp.y));const lpRaw=m+d+yr;const lp=red(lpRaw);const alt=red(dsum(""+inp.y+inp.mo+inp.d));
 const s1=n=>red1(n);const M=s1(inp.mo),Dd=s1(inp.d),Y=s1(dsum(inp.y));const lp1=s1(lp);
 const p1=red(M+Dd),p2=red(Dd+Y),p3=red(p1+p2),p4=red(M+Y);const e1=36-lp1;
 const c1=Math.abs(M-Dd),c2=Math.abs(Dd-Y),c3=Math.abs(c1-c2),c4=Math.abs(M-Y);
 return{m,d,yr,lpRaw,lp,alt,altRaw:dsum(""+inp.y+inp.mo+inp.d),bday:red(inp.d),bdayRaw:inp.d,att:red(inp.mo+inp.d),attRaw:inp.mo+inp.d,pins:[[0,e1,p1],[e1,e1+9,p2],[e1+9,e1+18,p3],[e1+18,99,p4]],chal:[c1,c2,c3,c4]}}
function nameNums(name){const s=clean(name);if(!s)return null;const sum=f=>s.split("").filter(f).reduce((a,c)=>a+LV[c],0);const ex=sum(()=>1),su=sum(c=>"aeiou".includes(c)),pe=sum(c=>!"aeiou".includes(c));
 const cnt=Array(10).fill(0);s.split("").forEach(c=>cnt[LV[c]]++);return{ex:red(ex),su:red(su),pe:red(pe),exC:chain(ex),suC:chain(su),peC:chain(pe),cnt}}
function personal(){const n=S.now;const Y=n.getFullYear(),M=n.getMonth()+1,Dd=n.getDate();const py=red(red(S.inp.mo)+red(S.inp.d)+red(dsum(Y)));const pm=red(py+red(M));const pd=red(pm+red(Dd));return{Y,py,pm,pd}}

// ---------- readings ----------
function reading(n){const p=S.P[n];const sg=C.SIGN[p.sign];
 if(n=="ASC")return `Rising in ${p.sign}: first impressions are ${sg[0]}. The style you meet the world with: ${sg[1]}. Your chart ruler is ${TRAD[sgn(p.lon)]}, placed in ${S.P[TRAD[sgn(p.lon)]].sign}${S.P[TRAD[sgn(p.lon)]].house?" in the "+ord(S.P[TRAD[sgn(p.lon)]].house)+" house":""}.`;
 if(n=="MC")return `Midheaven in ${p.sign}: your public path and reputation grow when you're ${sg[0]}. Career themes: ${sg[1]}.`;
 const pm=C.PLANET[n];let t=`${n} rules ${pm[0]} — ${pm[1]}. In ${p.sign} it's ${sg[0]}: ${sg[1]}.`;
 if(p.house)t+=` In the ${ord(p.house)} house, this plays out through ${C.HOUSE[p.house-1]}.`;
 const dg=dignity(n);if(dg&&C.DIGNITY[dg])t+=` ${n} is ${C.DIGNITY[dg]}.`;
 if(p.retro&&!["North Node","Lilith"].includes(n))t+=" Retrograde: its energy turns inward — reflective, revisited, or expressed in its own unconventional way.";
 if(p.dec!=null&&Math.abs(p.dec)>S.ch.eps)t+=` Out of bounds (declination ${p.dec.toFixed(1)}°): this planet operates outside the usual limits — wild, unusual or exceptionally talented.`;
 if(n=="Moon"&&S.noT)t+=" (Birth time unknown — the Moon may be up to ±6° from this position.)";
 return t}
function aspText(a){const pa=C.PLANET[a.a]?C.PLANET[a.a][0]:a.a,pb=C.PLANET[a.b]?C.PLANET[a.b][0]:a.b;const [vb,gls]=C.ASPECT[a.type].split(" — ");return `${a.a} (${pa}) ${vb} ${a.b} (${pb})${gls?" — "+gls:""}. ${a.orb<1?"Under 1° — one of the defining links in the chart.":a.orb<3?"A strong, always-on link.":"A background influence."}`}

// ---------- signatures ----------
function signatures(){const P=S.P,out=[];const has=n=>!!P[n];
 // stellium house
 if(!S.noT){const byH={};S.body.forEach(n=>{(byH[P[n].house]=byH[P[n].house]||[]).push(n)});Object.entries(byH).forEach(([h,l])=>{const core=l.filter(n=>TEN.includes(n));if(core.length>=3||l.length>=5)out.push({t:`${ord(+h)}-House Stellium`,c:"#ffd166",b:l,d:`${l.length} chart points sit in the ${ord(+h)} house (${l.join(", ")}). Life puts heavy emphasis on ${C.HOUSE[h-1]}.`,k:`${l.length} POINTS · HOUSE ${h}`,w:10+l.length})})}
 const bySign={};TEN.forEach(n=>{(bySign[P[n].sign]=bySign[P[n].sign]||[]).push(n)});Object.entries(bySign).forEach(([s,l])=>{if(l.length>=3)out.push({t:`${s} Stellium`,c:ELH[EL[SIGNS.indexOf(s)%4]],b:l,d:`${l.join(", ")} are all in ${s}. The ${C.SIGN[s][0]} style colors much of the personality.`,k:`${l.length} PLANETS IN ${s.toUpperCase()}`,w:9+l.length})});
 // big three
 out.push({t:"The Big Three",c:"#ffd166",b:["Sun","Moon",...(S.noT?[]:["ASC"])],d:`${P.Sun.sign} Sun (${C.SIGN[P.Sun.sign][0]}), ${P.Moon.sign} Moon (${C.SIGN[P.Moon.sign][0]})${S.noT?"":`, ${P.ASC.sign} Rising (${C.SIGN[P.ASC.sign][0]})`}. Core self, emotional self${S.noT?"":" and outer style"}.`,k:"SUN · MOON · RISING",w:8});
 // chart ruler
 if(!S.noT){const r=TRAD[sgn(P.ASC.lon)],rp=P[r],dg=dignity(r);out.push({t:`Chart Ruler · ${r}`,c:ELH[rp.el],b:[r,"ASC"],d:`${P.ASC.sign} Rising makes ${r} your chart ruler — the planet that steers the whole chart. It sits in ${rp.sign} in the ${ord(rp.house)} house${dg&&dg!="Peregrine"?`, ${C.DIGNITY[dg].split(" — ")[0]}`:""}. ${C.HOUSE[rp.house-1][0].toUpperCase()+C.HOUSE[rp.house-1].slice(1)} is where your life force gets directed.`,k:`${r.toUpperCase()} · ${rp.sign.toUpperCase()} · H${rp.house}`,w:9})}
 // tightest aspects
 S.aspects.filter(a=>MAJ.has(a.type)&&!a.minor&&a.orb<1).sort((a,b)=>a.orb-b.orb).slice(0,3).forEach(a=>out.push({t:`${a.a} ${a.type.toLowerCase()} ${a.b} · ${a.orb.toFixed(2)}°`,c:ASPC[a.type],b:[a.a,a.b],d:aspText(a),k:"NEAR-EXACT ASPECT",w:8-a.orb}));
 // angular
 if(!S.noT){const ang=[["ASC",P.ASC.lon],["DSC",norm(P.ASC.lon+180)],["MC",P.MC.lon],["IC",norm(P.MC.lon+180)]];TEN.forEach(n=>ang.forEach(([an,l])=>{let s=Math.abs(P[n].lon-l)%360;s=Math.min(s,360-s);if(s<=6)out.push({t:`${n} on the ${an}`,c:"#ffd166",b:[n,an=="ASC"||an=="DSC"?"ASC":"MC"],d:`${n} sits within ${s.toFixed(1)}° of the ${{ASC:"Ascendant — it's written all over your personality and appearance",DSC:"Descendant — it shows up through partners and close relationships",MC:"Midheaven — it's tied to your career and public image",IC:"IC — it lives in your home, roots and private life"}[an]}. Angular planets are among the loudest in a chart.`,k:"ANGULAR PLANET",w:8.5})}))}
 // dignities
 const strong=TEN.filter(n=>["Domicile","Exaltation"].includes(dignity(n)));if(strong.length)out.push({t:"Planets at Full Strength",c:"#7bd389",b:strong,d:`${strong.map(n=>`${n} in ${P[n].sign} (${dignity(n).toLowerCase()})`).join(", ")}. These planets express themselves cleanly and powerfully.`,k:"DIGNIFIED",w:6});
 const weak=TEN.filter(n=>["Detriment","Fall"].includes(dignity(n)));if(weak.length)out.push({t:"Planets Working Against the Grain",c:"#ff6b4a",b:weak,d:`${weak.map(n=>`${n} in ${P[n].sign} (${dignity(n).toLowerCase()})`).join(", ")}. These work in unusual ways — often the source of hard-won, original skill.`,k:"DEBILITATED",w:5});
 // mutual reception
 const trad=["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn"];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){const a=trad[i],b=trad[j];if(TRAD[sgn(P[a].lon)]==b&&TRAD[sgn(P[b].lon)]==a)out.push({t:`${a} ⇄ ${b} Mutual Reception`,c:"#7cc4ff",b:[a,b],d:`${a} sits in ${b}'s sign and ${b} in ${a}'s. They swap strengths and support each other like allies.`,k:"MUTUAL RECEPTION",w:7})}
 // patterns
 patterns().forEach(p=>out.push(p));
 // element
 const el=balance("el",EL),mo=balance("mo",MO);const tot=Object.values(el).reduce((a,b)=>a+b,0);const top=Object.entries(el).sort((a,b)=>b[1]-a[1]);
 const ED={fire:"action, passion and initiative",earth:"practicality, building and the physical world",air:"ideas, communication and connection",water:"emotion, intuition and depth"};
 out.push({t:`${top[0][0][0].toUpperCase()+top[0][0].slice(1)}-Dominant`,c:ELH[top[0][0]],b:S.body.filter(n=>P[n].el==top[0][0]&&TEN.includes(n)),d:`${Math.round(top[0][1]/tot*100)}% of the weighted chart is ${top[0][0]}: a temperament led by ${ED[top[0][0]]}.${top[3][1]/tot<.12?` ${top[3][0][0].toUpperCase()+top[3][0].slice(1)} is low (${Math.round(top[3][1]/tot*100)}%) — ${ED[top[3][0]]} may take conscious effort or come through other people.`:""}`,k:"ELEMENT BALANCE",w:5});
 // moon phase
 const ph=C.PHASES[Math.floor(S.phase/45)];out.push({t:`${ph[0]} Moon Phase`,c:"#c3cbe0",b:["Sun","Moon"],d:`Born ${S.phase.toFixed(0)}° into the lunar cycle (${ph[1]}). ${ph[2]}`,k:"LUNATION CYCLE",w:4});
 // retrogrades
 const rx=TEN.filter(n=>P[n].retro);const prx=rx.filter(n=>["Mercury","Venus","Mars"].includes(n));if(prx.length)out.push({t:`Retrograde ${prx.join(" & ")}`,c:"#c792ea",b:prx,d:`${prx.join(" and ")} ${prx.length>1?"were":"was"} retrograde at birth. These personal planets work inward first — thinking, valuing or acting in a reflective, revisiting way. ${rx.length} of 10 planets were retrograde in total.`,k:"RETROGRADE",w:5});
 // out of bounds
 const oob=TEN.filter(n=>P[n].dec!=null&&Math.abs(P[n].dec)>S.ch.eps);if(oob.length)out.push({t:"Out of Bounds",c:"#ff9e7a",b:oob,d:`${oob.join(", ")} ${oob.length>1?"are":"is"} beyond the Sun's maximum declination. Out-of-bounds planets act outside the usual rules — unconventional, sometimes extreme, often gifted.`,k:"DECLINATION",w:6});
 // hidden parallels
 S.parallels.filter(p=>p.orb<0.3&&TEN.includes(p.a)&&TEN.includes(p.b)).slice(0,2).forEach(p=>out.push({t:`Hidden link · ${p.a} ${p.type=="Parallel"?"∥":"#"} ${p.b}`,c:"#ffd166",b:[p.a,p.b],d:`${p.a} and ${p.b} are ${p.type.toLowerCase()} by declination (${p.orb.toFixed(2)}°) — ${p.type=="Parallel"?"a secret conjunction":"a secret opposition"} that doesn't show on the wheel.`,k:"DECLINATION ASPECT",w:4.5}));
 // transit now
 const big=S.trAsp.filter(t=>["Saturn","Uranus","Neptune","Pluto"].includes(t.t)&&t.orb<2).slice(0,3);if(big.length)out.push({t:"Right Now · Active Transits",c:"#ff4f8b",tr:true,b:[...new Set(big.map(t=>t.n))],d:big.map(t=>`Transiting ${t.t} ${t.type.toLowerCase()} your ${t.n} (${t.orb.toFixed(1)}°)`).join("; ")+". Slow-planet transits like these mark multi-month chapters of change.",k:"ACTIVE TRANSITS",w:7.5});
 return out.sort((a,b)=>b.w-a.w)}
function patterns(){const P=S.P,ns=TEN,out=[];const asp=(a,b,ang,orb)=>{let s=Math.abs(P[a].lon-P[b].lon)%360;s=Math.min(s,360-s);return Math.abs(s-ang)<=orb};const seen=new Set();
 for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++)for(let k=j+1;k<ns.length;k++){const[a,b,c]=[ns[i],ns[j],ns[k]];
  if(asp(a,b,120,7)&&asp(b,c,120,7)&&asp(a,c,120,7)){out.push({t:"Grand Trine",c:"#5fd3a0",b:[a,b,c],d:`${a}, ${b} and ${c} form a triangle of trines — a closed circuit of natural talent and ease in the ${P[a].el} element. Gifts flow; the challenge is using them on purpose.`,k:"ASPECT PATTERN",w:8.6})}
  for(const[x,y,z]of[[a,b,c],[a,c,b],[b,c,a]]){if(asp(x,y,180,8)&&asp(x,z,90,7)&&asp(y,z,90,7)){const key="T"+[x,y,z].sort().join();if(!seen.has(key)){seen.add(key);out.push({t:`T-Square · apex ${z}`,c:"#ff6b4a",b:[x,y,z],d:`${x} opposes ${y}, and both square ${z}. A high-tension engine: ${z} (${C.PLANET[z][0]}) is the pressure point that drives ambition and action.`,k:"ASPECT PATTERN",w:8.4})}}
   if(asp(x,z,150,2.5)&&asp(y,z,150,2.5)&&asp(x,y,60,4)){const key="Y"+[x,y,z].sort().join();if(!seen.has(key)){seen.add(key);out.push({t:`Yod · apex ${z}`,c:"#c792ea",b:[x,y,z],d:`${x} and ${y} (sextile) both quincunx ${z}. The "finger of fate": ${z} carries a special mission that takes constant adjustment.`,k:"ASPECT PATTERN",w:8.2})}}}}
 return out.slice(0,3)}
function balance(key,keys){const t=Object.fromEntries(keys.map(k=>[k,0]));[...TEN,...(S.noT?[]:["ASC","MC"])].forEach(n=>t[S.P[n][key]]+=W[n]||1);return t}

// ---------- render ----------
let layers={points:true,transits:false,prog:false,aspects:true},nodes={},Wh={};
function renderAll(){const P=S.P,inp=S.inp;
 $("title").innerHTML=`Natal <span style="color:var(--gold)">Genome</span>${inp.name?" · "+esc(inp.name):""}`;
 const off=inp.offH,offs=(off>=0?"+":"−")+Math.floor(Math.abs(off))+":"+String(Math.round(Math.abs(off)%1*60)).padStart(2,"0");
 $("meta").textContent=`${inp.d} ${MONTHS[inp.mo-1].toUpperCase()} ${inp.y} · ${S.noT?"TIME UNKNOWN (NOON USED)":String(inp.h).padStart(2,"0")+":"+String(inp.mi).padStart(2,"0")+" LOCAL (UTC"+offs+")"} · ${inp.place.toUpperCase()} · TROPICAL · ${S.noT?"NO HOUSES":({placidus:"PLACIDUS",whole:"WHOLE SIGN",equal:"EQUAL"})[S.ch.system]+(S.ch.system!=S.inp.hs?" (PLACIDUS UNDEFINED AT THIS LATITUDE)":"")}${S.noT?"":" · "+(S.night?"NIGHT":"DAY")+" CHART"}`;
 $("asof").textContent=`TRANSITS AS OF ${fdate(S.now.getTime()).toUpperCase()} · AGE ${S.age.toFixed(1)}`;
 // KPIs
 const ph=C.PHASES[Math.floor(S.phase/45)];const k=[["SUN","Sun"],["MOON","Moon"]];if(!S.noT)k.push(["RISING","ASC"],["MIDHEAVEN","MC"]);
 let h=k.map(([l,n])=>{const p=P[n];return`<div class="kpi" data-k="p:${n}" style="border-top:3px solid ${ELH[p.el]}"><div class="l">${l}</div><div class="v">${SG[sgn(p.lon)]} ${p.sign}</div><div class="n">${fmt(p.lon)}${p.house?" · house "+p.house:""}</div></div>`}).join("");
 if(!S.noT){const r=TRAD[sgn(P.ASC.lon)];h+=`<div class="kpi" data-k="p:${r}" style="border-top:3px solid ${ELH[P[r].el]}"><div class="l">CHART RULER</div><div class="v">${gl(r)} ${r}</div><div class="n">${P[r].sign} · H${P[r].house}</div></div>`}
 h+=`<div class="kpi" data-k="phase" style="border-top:3px solid #c3cbe0"><div class="l">MOON PHASE</div><div class="v">${ph[0]}</div><div class="n">${S.phase.toFixed(0)}° into the cycle</div></div>`;
 const N=S.num;h+=`<div class="kpi" data-k="lp" style="border-top:3px solid var(--gold)"><div class="l">LIFE PATH</div><div class="v">${N.lpRaw>9&&N.lpRaw!=N.lp?N.lpRaw+" / "+N.lp:N.lp}</div><div class="n">${C.LP[N.lp].name}${C.KD[N.lpRaw]?" · karmic "+N.lpRaw:""}</div></div>`;
 $("kpis").innerHTML=h;
 drawWheel();drawSigs();drawBalances();drawPlacements();drawAspects();drawTransits();drawProg();drawNumerology();try{window.NGDaily&&NGDaily.render(S)}catch(e){console.error(e)}try{window.NGSoul&&NGSoul.render(S)}catch(e){console.error(e)}try{window.NGPro&&NGPro.after(S)}catch(e){console.error(e)}
 $("age").textContent=S.age.toFixed(1);
 $("foot").innerHTML=`Positions: astronomy-engine (VSOP87/NOVAS-grade) for Sun–Pluto, Swiss Ephemeris tables for Chiron, Ceres, Pallas, Juno, Vesta, the true Node and mean Lilith (1900–2100). Tropical zodiac. Historical time zones and daylight saving come from your browser's time-zone database — check the UTC offset above against your birth certificate. Weighting: Sun/Moon/ASC ×3, Mercury–Mars ×2, others ×1. Orbs: 8° conj/opp, 7° square/trine, 5° sextile, 2.5° quincunx, 1.5° minor; tighter for asteroids, points and angles. Astrology and numerology are symbolic languages, not sciences — read this as a mirror, not a forecast.`;
 applyLayers();select("Sun")}
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
function drawWheel(){const Sv=$("wheel");Sv.innerHTML="";const cx=320,cy=320,ns="http://www.w3.org/2000/svg",P=S.P;
 const ang=l=>Math.PI+(l-S.asc)*Math.PI/180;const pt=(l,r)=>[cx+r*Math.cos(ang(l)),cy-r*Math.sin(ang(l))];
 const el=(t,a,par=Sv)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);par.appendChild(e);return e};
 const R1=236,R2=272;
 const arc=(l1,l2,r1,r2,fill)=>{const[a,b]=pt(l1,r2),[c,d]=pt(l2,r2),[e,f]=pt(l2,r1),[g,h]=pt(l1,r1);return el("path",{d:`M${a},${b} A${r2},${r2} 0 0 0 ${c},${d} L${e},${f} A${r1},${r1} 0 0 1 ${g},${h}Z`,fill,stroke:"#1f2738"})};
 Wh.tr=el("g",{});el("circle",{cx,cy,r:340,fill:"none",stroke:"#1a2234","stroke-dasharray":"2 4"},Wh.tr);
 for(let i=0;i<12;i++){arc(i*30,i*30+30,R1,R2,ELH[EL[i%4]]).setAttribute("fill-opacity",.15);const[x,y]=pt(i*30+15,(R1+R2)/2);el("text",{x,y,"text-anchor":"middle","dominant-baseline":"central","font-size":17,fill:ELH[EL[i%4]]}).textContent=SG[i]}
 for(let d=0;d<360;d+=5){const big=d%30==0;const[a,b]=pt(d,R1),[c,e]=pt(d,big?R1-14:R1-7);el("line",{x1:a,y1:b,x2:c,y2:e,stroke:"#3a4560","stroke-width":big?1.3:.7})}
 el("circle",{cx,cy,r:R1,fill:"none",stroke:"#2a3550"});el("circle",{cx,cy,r:R2,fill:"none",stroke:"#2a3550"});el("circle",{cx,cy,r:128,fill:"#0b0f18",stroke:"#2a3550"});
 if(S.cusps){S.cusps.forEach((c,i)=>{const a_=i%3==0;const[a,b]=pt(c,128),[x2,y2]=pt(c,a_?R2+10:R1);el("line",{x1:a,y1:b,x2:x2,y2:y2,stroke:a_?"#ffd166":"#2a3550","stroke-width":a_?1.6:1});
  const nx=S.cusps[(i+1)%12];const mid=c+norm(nx-c)/2;const[tx,ty]=pt(mid,138);el("text",{x:tx,y:ty,"text-anchor":"middle","dominant-baseline":"central","font-size":9.5,fill:"#56627e"}).textContent=i+1});
  [["AC",P.ASC.lon],["DC",P.ASC.lon+180],["MC",P.MC.lon],["IC",P.MC.lon+180]].forEach(([t,l])=>{const[x,y]=pt(l,R2+22);el("text",{x,y,"text-anchor":"middle","dominant-baseline":"central","font-size":11,fill:"#ffd166","font-weight":600}).textContent=t})}
 Wh.ag=el("g",{});const PL=el("g",{});
 function spread(list,g){const s=[...list].sort((a,b)=>a.lon-b.lon);s.forEach(p=>p.dl=p.lon);for(let it=0;it<60;it++)for(let i=0;i<s.length;i++){const a=s[i],b=s[(i+1)%s.length];if(a===b)continue;const gg=norm(b.dl-a.dl);if(gg<g){const pu=(g-gg)/2;a.dl-=pu;b.dl+=pu}}}
 const bodies=S.body.map(n=>P[n]);spread(bodies.filter(p=>!PTS.includes(p.name)),7.2);spread(bodies.filter(p=>PTS.includes(p.name)),8);nodes={};
 bodies.forEach(p=>{const small=PTS.includes(p.name);const g=el("g",{style:"cursor:pointer"},PL);if(small)g.classList.add("pt");
  const[tx,ty]=pt(p.lon,R1),[ux,uy]=pt(p.lon,R1-12);el("line",{x1:tx,y1:ty,x2:ux,y2:uy,stroke:ELH[p.el],"stroke-width":2},g);
  const r=small?158:208;const[x,y]=pt(p.dl,r);const c=el("circle",{cx:x,cy:y,r:small?12:16,fill:"#111622",stroke:ELH[p.el],"stroke-width":1.4},g);
  el("text",{x,y:y+1,"text-anchor":"middle","dominant-baseline":"central","font-size":small?(p.name=="Vertex"?9:13):16,fill:small?"#c3cbe0":"#e6ebf5"},g).textContent=gl(p.name);
  if(!small){const[lx,ly]=pt(p.dl,181);el("text",{x:lx,y:ly,"text-anchor":"middle","dominant-baseline":"central","font-size":8.5,fill:"#7d8aa5"},g).textContent=Math.floor(p.lon%30)+"°"+(p.retro&&p.name!="North Node"?"℞":"")}
  g.addEventListener("click",()=>select(p.name));nodes[p.name]={g,c}});
 const trl=Object.entries(S.tr).map(([n,t])=>({name:n,lon:t.lon,retro:t.retro}));spread(trl,7.5);
 trl.forEach(t=>{const[x,y]=pt(t.dl,312);const[a,b]=pt(t.lon,R2),[c,d]=pt(t.lon,R2+8);el("line",{x1:a,y1:b,x2:c,y2:d,stroke:"#ff4f8b","stroke-width":1.5},Wh.tr);el("circle",{cx:x,cy:y,r:13,fill:"#1a1020",stroke:"#ff4f8b"},Wh.tr);
  el("text",{x,y:y+1,"text-anchor":"middle","dominant-baseline":"central","font-size":13,fill:"#ffc2d6"},Wh.tr).textContent=gl(t.name);const[lx,ly]=pt(t.dl,334);el("text",{x:lx,y:ly,"text-anchor":"middle","dominant-baseline":"central","font-size":8,fill:"#ff8fb3"},Wh.tr).textContent=Math.floor(t.lon%30)+"°"+(t.retro&&t.name!="North Node"?"℞":"")});
 Wh.pr=el("g",{});const prl=["Sun","Moon","Mercury","Venus","Mars"].map(n=>({name:n,lon:S.prog[n].lon}));if(S.prog.saMC!=null)prl.push({name:"MC",lon:S.prog.saMC});spread(prl,8);
 prl.forEach(t=>{const[x,y]=pt(t.dl,108);el("circle",{cx:x,cy:y,r:10,fill:"#0f1a14",stroke:"#5fd3a0","stroke-dasharray":"2 2"},Wh.pr);el("text",{x,y:y+1,"text-anchor":"middle","dominant-baseline":"central","font-size":t.name=="MC"?8:12,fill:"#b9f5d8"},Wh.pr).textContent=gl(t.name)});
 el("text",{x:cx,y:cy-6,"text-anchor":"middle","font-size":11,fill:"#7d8aa5"}).textContent="NATAL GENOME";el("text",{x:cx,y:cy+11,"text-anchor":"middle","font-size":9.5,fill:"#56627e"}).textContent=S.aspects.length+" aspects · "+bodies.length+" bodies";
 S.aspects.forEach(a=>{a.el=null;if(a.type=="Conjunction")return;const[x1,y1]=pt(P[a.a].lon,124),[x2,y2]=pt(P[a.b].lon,124);a.el=el("line",{x1,y1,x2,y2,stroke:ASPC[a.type],"stroke-width":MAJ.has(a.type)?Math.max(.6,2.6-a.orb/3):.7,"stroke-dasharray":MAJ.has(a.type)?(a.type=="Sextile"?"4 3":""):"2 3","stroke-opacity":.7},Wh.ag)})}
function applyLayers(){document.querySelectorAll(".pt").forEach(g=>g.style.display=layers.points?"":"none");Wh.tr.style.display=layers.transits?"":"none";Wh.pr.style.display=layers.prog?"":"none";Wh.ag.style.display=layers.aspects?"":"none";S.aspects.forEach(a=>{if(a.el)a.el.style.display=(a.minor&&!layers.points)?"none":""})}
document.querySelectorAll("#tog button[data-l]").forEach(b=>b.onclick=()=>{layers[b.dataset.l]=!layers[b.dataset.l];b.classList.toggle("on",layers[b.dataset.l]);applyLayers()});
$("reset").onclick=()=>clearHi();
function setHi(bodies,f){const B=new Set(bodies);Object.entries(nodes).forEach(([n,o])=>{o.g.style.opacity=B.has(n)?1:.18;o.c.setAttribute("stroke-width",B.has(n)?2.6:1.4)});S.aspects.forEach(a=>{if(a.el)a.el.setAttribute("stroke-opacity",f(a)?1:.05)})}
function clearHi(){Object.values(nodes).forEach(o=>{o.g.style.opacity=1;o.c.setAttribute("stroke-width",1.4)});S.aspects.forEach(a=>a.el&&a.el.setAttribute("stroke-opacity",.7));document.querySelectorAll(".sig").forEach(s=>s.classList.remove("on"))}
function card(n){const p=S.P[n];const dg=dignity(n);const dc=decan(p.lon);return`<div class="card" data-n="${n}" title="Tap for the full reading" style="border-color:${ELH[p.el]}"><b>${gl(n)} ${n} · ${SG[sgn(p.lon)]} ${p.sign} ${fmt(p.lon)}${p.retro&&n!="North Node"?" ℞":""}${p.house?" · House "+p.house:""}</b><p>${reading(n)}</p><div class="sub" style="margin-top:6px">${p.el} · ${p.mo.toLowerCase()} · decan ${dc.k} (${SIGNS[dc.sub]})${dg?" · "+dg:""}${p.dec!=null?" · dec "+p.dec.toFixed(2)+"°":""}</div></div>`}
function select(n){if(!S.P[n])return;document.querySelectorAll(".sig").forEach(s=>s.classList.remove("on"));const rel=new Set([n]);const bonds=[...S.aspects,...S.parallels].filter(a=>a.a==n||a.b==n).sort((a,b)=>a.orb-b.orb);bonds.forEach(a=>{rel.add(a.a);rel.add(a.b)});
 setHi([...rel],a=>a.a==n||a.b==n);$("focus").innerHTML=card(n)+(bonds.length?`<div class="sub">LINKS: ${bonds.map(a=>`<span style="color:${ASPC[a.type]}">${ASPG[a.type]}</span> ${a.a==n?a.b:a.a} ${a.orb.toFixed(1)}°`).join(" · ")}</div>`:"")}
function drawSigs(){$("sigs").innerHTML=S.sigs.map((s,i)=>`<div class="card sig" data-i="${i}" style="border-left-color:${s.c}"><b>${s.t}</b><p>${s.d}</p><div class="tag">${s.k}</div></div>`).join("");
 document.querySelectorAll(".sig").forEach(e=>e.onclick=()=>{const s=S.sigs[e.dataset.i];const B=new Set(s.b);setHi(s.b,a=>B.has(a.a)&&B.has(a.b));document.querySelectorAll(".sig").forEach(x=>x.classList.remove("on"));e.classList.add("on");
  if(s.tr&&!layers.transits){layers.transits=true;document.querySelector('#tog [data-l="transits"]').classList.add("on");applyLayers()}
  $("focus").innerHTML=`<div class="card" style="border-color:${s.c}"><b>${s.t}</b><p>${s.d}</p></div><div class="sub">LIT: ${s.b.filter(b=>S.P[b]).map(b=>gl(b)+" "+b).join(" · ")}</div>`})}
function bars(id,t,col,sep){const tot=Object.values(t).reduce((a,b)=>a+b,0)||1,mx=Math.max(...Object.values(t))||1;return Object.entries(t).map(([k,v])=>`<div class="bar"><span class="k">${k.toUpperCase()}</span><span class="t"><span class="f" style="width:${v/mx*100}%;background:${col(k)}"></span></span><span class="c">${Math.round(v/tot*100)}%</span></div>`).join("")}
function drawBalances(){const P=S.P;$("elem").innerHTML=bars("elem",balance("el",EL),k=>ELH[k]);$("mod").innerHTML=bars("mod",balance("mo",MO),k=>({Cardinal:"#ffd166",Fixed:"#ff8f6b",Mutable:"#9aa8ff"})[k]);
 if(S.noT){$("hemi").innerHTML=`<div class="sub">Needs a birth time.</div>`;$("hlpanel").hidden=true;return}$("hlpanel").hidden=false;
 const hs={Above:0,Below:0,East:0,West:0};TEN.forEach(n=>{const h=P[n].house,w=W[n]||1;hs[h>=7?"Above":"Below"]+=w;hs[(h>=10||h<=3)?"East":"West"]+=w});const col={Above:"#ffd166",Below:"#56627e",East:"#ff6b4a",West:"#7cc4ff"};
 $("hemi").innerHTML=bars(0,{Above:hs.Above,Below:hs.Below},k=>col[k])+'<div style="height:6px"></div>'+bars(0,{East:hs.East,West:hs.West},k=>col[k])+`<div class="sub" style="margin-top:8px">${hs.Above>hs.Below*1.4?"Above-heavy: a public, outward-facing life.":hs.Below>hs.Above*1.4?"Below-heavy: a private, inner-focused life built from the roots.":"Balanced above and below."} ${hs.East>hs.West*1.4?"East-heavy: self-directed — you make your own way.":hs.West>hs.East*1.4?"West-heavy: life gets built through other people.":""}</div>`;
 const hl=Array(12).fill(0),hc=Array(12).fill(0);S.body.forEach(n=>{hl[P[n].house-1]+=W[n]||1;hc[P[n].house-1]++});const hm=Math.max(...hl);
 $("houses").innerHTML=`<svg viewBox="0 0 960 150" style="width:100%">${hl.map((v,i)=>`<rect x="${i*80+14}" y="${118-v/hm*100}" width="52" height="${v/hm*100}" rx="5" fill="${v==hm?"#ffd166":"#3a4a6e"}"/><text x="${i*80+40}" y="134" text-anchor="middle" font-size="12" fill="#c3cbe0">${i+1}</text><text x="${i*80+40}" y="147" text-anchor="middle" font-size="10" fill="#56627e">${C.HOUSESHORT[i]}</text>${v?`<text x="${i*80+40}" y="${110-v/hm*100}" text-anchor="middle" font-size="11" fill="#c3cbe0">${hc[i]} pt${hc[i]>1?"s":""}</text>`:""}`).join("")}</svg>`}
function drawPlacements(){const P=S.P;const order=[...S.body,...(S.noT?[]:["ASC","MC"])];
 $("ptable").innerHTML=`<tr><th>BODY</th><th>SIGN</th><th>DEGREE</th><th>HOUSE</th><th>DECAN</th><th>DIGNITY</th><th>DECL.</th><th>RULED BY</th></tr>`+order.map(n=>{const p=P[n],dc=decan(p.lon),dg=dignity(n);const dgc={Domicile:"#7bd389",Exaltation:"#5fd3a0",Detriment:"#ff6b4a",Fall:"#ff4f8b",Peregrine:"#56627e"}[dg]||"#56627e";
  return`<tr class="click" data-n="${n}"><td>${gl(n)} ${n}</td><td><span style="color:${ELH[p.el]}">${SG[sgn(p.lon)]}</span> ${p.sign}</td><td class="mono">${fmt(p.lon)}${p.retro&&n!="North Node"?" ℞":""}</td><td class="mono">${p.house||"—"}</td><td class="mono">${dc.k} · ${SG[dc.sub]}</td><td>${dg?`<span class="pill" style="background:${dgc}22;color:${dgc}">${dg}</span>`:""}</td><td class="mono">${p.dec!=null?(p.dec>0?"+":"")+p.dec.toFixed(2)+"°"+(Math.abs(p.dec)>S.ch.eps?" OOB":""):"—"}</td><td>${TRAD[sgn(p.lon)]}</td></tr>`}).join("");
 document.querySelectorAll("#ptable tr.click").forEach(r=>r.onclick=()=>{go("chart");select(r.dataset.n)});
 // dispositors
 const trad=["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn"];const ruler=n=>TRAD[sgn(P[n].lon)];const finals=trad.filter(n=>ruler(n)==n);const mr=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){const a=trad[i],b=trad[j];if(ruler(a)==b&&ruler(b)==a)mr.push([a,b])}
 const chainOf=n=>{const seen=[n];let c=n;while(true){const r=ruler(c);if(seen.includes(r)){seen.push(r);break}seen.push(r);c=r}return seen};
 $("disp").innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">${finals.map(f=>`<span class="pill" style="background:#ffd16622;color:#ffd166;font-size:12px;padding:4px 10px">Final dispositor · ${gl(f)} ${f}</span>`).join("")}${mr.map(([a,b])=>`<span class="pill" style="background:#7cc4ff22;color:#7cc4ff;font-size:12px;padding:4px 10px">Mutual reception · ${gl(a)} ⇄ ${gl(b)}</span>`).join("")}${!finals.length&&!mr.length?`<span class="sub">No final dispositor — the chain loops, so no single planet runs the show.</span>`:""}</div>`+
 `<table>${trad.map(n=>{const c=chainOf(n);return`<tr><td style="width:120px">${gl(n)} ${n} <span class="sub">${P[n].sign.slice(0,3)}</span></td><td class="mono">${c.slice(1).map((x,i)=>(i==c.length-2&&c.indexOf(x)<c.length-1?"↺ ":"→ ")+gl(x)+" "+x).join("  ")}</td></tr>`}).join("")}</table><div class="sub" style="margin-top:8px">Traditional rulerships. Follow each arrow to the planet that rules the sign it sits in; the chain ends where a planet sits in its own sign (final dispositor) or loops.</div>`;
 // sect
 if(S.noT){$("sectname").textContent="needs birth time";$("sect").innerHTML=`<div class="sub">Day/night (sect) depends on whether the Sun was above the horizon, which needs a birth time.</div>`}
 else{const n=S.night;$("sectname").textContent=n?"night chart":"day chart";const L=n?"Moon":"Sun",B=n?"Venus":"Jupiter",M=n?"Mars":"Saturn",O=n?"Saturn":"Mars";
  $("sect").innerHTML=[[`Sect light · ${L}`,n?"The Sun was below the horizon: a night chart. The Moon leads — instinct, feeling and responsiveness carry extra weight.":"The Sun was above the horizon: a day chart. The Sun leads — purpose, visibility and conscious will carry extra weight.","#c3cbe0"],
  [`Benefic of sect · ${B}`,`${B} is the most helpful planet in a ${n?"night":"day"} chart. Here it's in ${P[B].sign}${P[B].house?" in the "+ord(P[B].house)+" house":""} — that's a main channel for ease and support.`,"#7bd389"],
  [`Malefic of sect · ${M}`,`${M} is the more manageable difficulty in a ${n?"night":"day"} chart. In ${P[M].sign}${P[M].house?" (house "+P[M].house+")":""}, its challenges tend to be constructive.`,"#ff6b4a"],
  [`Out-of-sect malefic · ${O}`,`${O} is the harder planet in this chart. In ${P[O].sign}${P[O].house?" (house "+P[O].house+")":""}, this is where life's sharpest lessons tend to come from.`,"#b18cff"]].map(([t,d,c])=>`<div class="card" style="border-color:${c}"><b>${t}</b><p>${d}</p></div>`).join("")}
 // other systems
 const cy=chineseYear();const el=balance("el",EL),mo=balance("mo",MO);const lowEl=Object.entries(el).sort((a,b)=>a[1]-b[1])[0];const topMo=Object.entries(mo).sort((a,b)=>b[1]-a[1])[0];const tot=Object.values(mo).reduce((a,b)=>a+b,0);const dc=decan(P.Sun.lon);
 $("other").innerHTML=[["CHINESE ZODIAC",`${C.CELEM[(cy-4+400)%10]} ${C.CHINESE[(cy-4+1200)%12]}`,`Lunar year beginning in ${cy} (new year by the second new moon after the winter solstice).`],
  ["SUN DECAN",`${P.Sun.sign} ${["I","II","III"][dc.k-1]}`,`Sun at ${Math.floor(P.Sun.lon%30)}° ${P.Sun.sign}, in the ${SIGNS[dc.sub]} decan — a ${C.SIGN[SIGNS[dc.sub]][0].split(",")[0]} undertone.`],
  ["LEAD MODALITY",topMo[0],`${Math.round(topMo[1]/tot*100)}% of the weighted chart. ${{Cardinal:"Built to start things.",Fixed:"Built to sustain and finish.",Mutable:"Built to adapt and connect."}[topMo[0]]}`],
  ["LOWEST ELEMENT",lowEl[0][0].toUpperCase()+lowEl[0].slice(1),"The quality that may take conscious effort, or that you seek in others."],
  ["BIRTHSTONE",C.STONE[S.inp.mo-1],`Modern birthstone for ${MONTHS[S.inp.mo-1]}.`],
  ["RETROGRADES",`${TEN.filter(n=>P[n].retro).length} of 10`,TEN.filter(n=>P[n].retro).join(", ")||"None — every planet was direct."]].map(([l,b,d])=>`<div class="nb"><div class="l">${l}</div><div class="big" style="font-size:21px">${b}</div><div class="d">${d}</div></div>`).join("")}
function chineseYear(){const y=S.inp.y;const sol=A.Seasons(y-1).dec_solstice;const nm1=A.SearchMoonPhase(0,sol,40);const nm2=A.SearchMoonPhase(0,nm1.AddDays(1),40);
 const cnyCN=new Date(nm2.date.getTime()+8*3600000);const cnyDay=Date.UTC(cnyCN.getUTCFullYear(),cnyCN.getUTCMonth(),cnyCN.getUTCDate());const bCN=new Date(S.date.getTime()+8*3600000);const bDay=Date.UTC(bCN.getUTCFullYear(),bCN.getUTCMonth(),bCN.getUTCDate());return bDay>=cnyDay?y:y-1}
let af="All";
function drawAspects(){const P=S.P;const ns=[...TEN,"North Node","Chiron",...(S.noT?[]:["ASC","MC"])].filter(n=>P[n]);const n=ns.length,c=34;let h=`<svg viewBox="0 0 ${c*(n+1)+4} ${c*(n+1)+4}" style="width:100%">`;
 ns.forEach((a,i)=>{h+=`<text x="${c*(i+1)+c/2}" y="${c*(i+1)+c/2+5}" text-anchor="middle" font-size="15" fill="${ELH[P[a].el]}">${gl(a)}</text>`;for(let j=0;j<i;j++){const b=ns[j];const as=S.aspects.find(x=>(x.a==a&&x.b==b)||(x.a==b&&x.b==a));const x=c*(j+1),y=c*(i+1);
  h+=`<rect x="${x+1}" y="${y+1}" width="${c-2}" height="${c-2}" rx="3" fill="${as?ASPC[as.type]+"22":"#0b0f18"}" stroke="#1f2738"/>`;if(as)h+=`<text x="${x+c/2}" y="${y+c/2+1}" text-anchor="middle" font-size="13" fill="${ASPC[as.type]}">${ASPG[as.type]}</text><text x="${x+c/2}" y="${y+c-4}" text-anchor="middle" font-size="7" fill="#7d8aa5">${as.orb.toFixed(1)}</text>`}});
 $("grid").innerHTML=h+"</svg>";
 $("afilt").innerHTML=["All","Major","Minor","Points"].map(t=>`<button data-t="${t}" class="${t==af?"on":""}">${t}</button>`).join("");document.querySelectorAll("#afilt button").forEach(b=>b.onclick=()=>{af=b.dataset.t;drawAspects()});
 const L=S.aspects.filter(a=>af=="All"||(af=="Major"&&MAJ.has(a.type)&&!a.minor)||(af=="Minor"&&!MAJ.has(a.type))||(af=="Points"&&a.minor)).sort((a,b)=>a.orb-b.orb);
 $("asp").innerHTML=`<tr><th>ASPECT</th><th>TYPE</th><th>ORB</th><th>STRENGTH</th></tr>`+L.map((a,i)=>`<tr class="click" data-i="${S.aspects.indexOf(a)}"><td>${gl(a.a)} ${ASPG[a.type]} ${gl(a.b)} <span style="color:#7d8aa5;font-size:11px">${a.a} – ${a.b}</span></td><td><span class="pill" style="background:${ASPC[a.type]}22;color:${ASPC[a.type]}">${a.type}</span></td><td class="mono">${a.orb.toFixed(2)}°</td><td><div style="height:6px;background:#0b0f18;border-radius:3px"><div style="height:6px;border-radius:3px;width:${Math.max(6,100-a.orb/8*100)}%;background:${ASPC[a.type]}"></div></div></td></tr>`).join("");
 document.querySelectorAll("#asp tr.click").forEach(r=>r.onclick=()=>{const a=S.aspects[r.dataset.i];go("chart");setHi([a.a,a.b],x=>x===a);$("focus").innerHTML=`<div class="card" style="border-color:${ASPC[a.type]}"><b>${a.a} ${a.type.toLowerCase()} ${a.b} · ${a.orb.toFixed(2)}°</b><p>${aspText(a)}</p></div>`});
 $("par").innerHTML=`<tr><th>LINK</th><th>TYPE</th><th>ORB</th></tr>`+[...S.parallels].sort((a,b)=>a.orb-b.orb).map(a=>`<tr><td>${gl(a.a)} ${ASPG[a.type]} ${gl(a.b)} <span style="color:#7d8aa5;font-size:11px">${a.a} – ${a.b}</span></td><td><span class="pill" style="background:${ASPC[a.type]}22;color:${ASPC[a.type]}">${a.type}</span></td><td class="mono">${a.orb.toFixed(2)}°</td></tr>`).join("")+`<tr><td colspan="3" class="sub">Parallels act like conjunctions, contraparallels like oppositions — measured north/south of the celestial equator.</td></tr>`}
function drawTransits(){const TT={Jupiter:"expansion, opportunity and growth",Saturn:"testing, structure and maturity",Uranus:"sudden change, freedom and breakthroughs",Neptune:"inspiration, confusion and dissolving old forms",Pluto:"deep transformation and power shifts",Chiron:"healing old wounds","North Node":"fated direction and timing"};
 const TA={Conjunction:"is crossing",Sextile:"is sextile",Square:"is squaring",Trine:"is trining",Opposition:"is opposing"};
 $("tr").innerHTML=S.trAsp.length?`<tr><th>TRANSIT</th><th>ASPECT</th><th>ORB</th></tr>`+S.trAsp.map(t=>`<tr><td><span style="color:#ff8fb3">${gl(t.t)} t.${t.t}</span> → ${["ASC","MC"].includes(t.n)?"":gl(t.n)+" "}${t.n}<div style="font-size:11.5px;color:#7d8aa5;margin-top:2px">${t.t} ${TA[t.type]} your ${t.n} (${C.PLANET[t.n]?C.PLANET[t.n][0]:t.n}): ${TT[t.t]}.</div></td><td><span class="pill" style="background:${ASPC[t.type]}22;color:${ASPC[t.type]}">${t.type}</span></td><td class="mono">${t.orb.toFixed(2)}°</td></tr>`).join(""):`<tr><td class="sub">No slow-planet transits within 3° right now — a quieter stretch.</td></tr>`}
function drawProg(){const p=S.prog;const ph=C.PHASES[Math.floor(p.phase/45)];const cards=[
 [`Progressed Sun · ${SIGNS[sgn(p.Sun.lon)]} ${fmt(p.Sun.lon)}`,sgn(p.Sun.lon)!=sgn(S.P.Sun.lon)?`Your progressed Sun has moved from ${S.P.Sun.sign} into ${SIGNS[sgn(p.Sun.lon)]}: the ${C.SIGN[SIGNS[sgn(p.Sun.lon)]][0]} style is layered over your core ${S.P.Sun.sign} identity.`:`Your progressed Sun is still in ${S.P.Sun.sign}; it moves about 1° a year.`,"#ffd166"],
 [`Progressed Moon · ${SIGNS[sgn(p.Moon.lon)]} ${fmt(p.Moon.lon)}`,`Emotionally, you're in ${C.PROGMOON[SIGNS[sgn(p.Moon.lon)]]}. It enters ${p.moonNext} around ${fmy(p.moonIngressReal)} — ${C.PROGMOON[p.moonNext]}.`,"#c3cbe0"],
 [`Progressed lunar phase · ${ph[0]}`,`The progressed Moon is ${p.phase.toFixed(0)}° from the progressed Sun (${ph[1]}). ${ph[2]}`,"#b18cff"]];
 if(p.saMC!=null)cards.push([`Solar-arc Midheaven · ${SIGNS[sgn(p.saMC)]} ${fmt(p.saMC)}`,`Your career point has arced ${sgn(p.saMC)!=sgn(S.P.MC.lon)?`from ${S.P.MC.sign} into ${SIGNS[sgn(p.saMC)]}: career direction tilts toward a ${C.SIGN[SIGNS[sgn(p.saMC)]][0]} style.`:`within ${S.P.MC.sign}.`}`,"#7cc4ff"]);
 ["Mercury","Venus","Mars"].forEach(n=>{if(p[n].retro!=S.P[n].retro)cards.push([`Progressed ${n} ${p[n].retro?"has turned retrograde":"has turned direct"}`,p[n].retro?`A long inward phase for ${C.PLANET[n][0]} — revisiting, rethinking, reworking.`:`${C.PLANET[n][0][0].toUpperCase()+C.PLANET[n][0].slice(1)} moves forward again after a long inward phase.`,"#c792ea"])});
 p.contacts.slice(0,3).forEach(c=>cards.push([`Progressed ${c.p} ${c.type.toLowerCase()} natal ${c.n} · ${c.orb.toFixed(2)}°`,`A slow, year-long activation linking ${C.PLANET[c.p][0]} with ${C.PLANET[c.n]?C.PLANET[c.n][0]:c.n}.`,"#5fd3a0"]));
 $("prog").innerHTML=cards.map(([t,d,c])=>`<div class="card" style="border-color:${c}"><b>${t}</b><p>${d}</p></div>`).join("")}
function drawTimeline(){const s=$("tl");const ev=S.cycles||[];const maxA=Math.max(62,Math.min(92,Math.ceil(S.age+30)));const x=a=>40+a*(920/maxA);let h="";
 const N=S.num;N.pins.forEach(([a,b,n],i)=>{const bb=Math.min(b,maxA);if(a>=maxA)return;h+=`<rect x="${x(a)}" y="200" width="${x(bb)-x(a)-2}" height="22" rx="4" fill="${["#2a3550","#3a2f55","#2f4a3a","#4a3a2a"][i]}"/><text x="${(x(a)+x(bb))/2}" y="215" text-anchor="middle" font-size="10" fill="#c3cbe0">pinnacle ${n} · ${a}–${b>=99?"":b}</text>`});
 for(let a=0;a<=maxA;a+=5)h+=`<line x1="${x(a)}" y1="182" x2="${x(a)}" y2="188" stroke="#3a4560"/><text x="${x(a)}" y="240" text-anchor="middle" font-size="10" fill="#56627e">${a}</text>`;h+=`<line x1="${x(0)}" y1="185" x2="${x(maxA)}" y2="185" stroke="#3a4560"/>`;
 const lv=[];ev.filter(e=>e.age<=maxA).forEach(e=>{let L=0;while(lv[L]!=null&&x(e.age)-lv[L]<120)L++;if(L>4)L=4;lv[L]=x(e.age);const y=165-L*32;const span=e.last-e.first>40*86400000?`${fmy(e.first)}–${fmy(e.last)}`:fmy(e.first);
  h+=`<line x1="${x(e.age)}" y1="${y+6}" x2="${x(e.age)}" y2="185" stroke="${e.color}" stroke-opacity=".5"/><circle cx="${x(e.age)}" cy="185" r="4" fill="${e.color}"/><text x="${x(e.age)}" y="${y-8}" text-anchor="middle" font-size="11" fill="${e.color}">${e.label}</text><text x="${x(e.age)}" y="${y+4}" text-anchor="middle" font-size="9" fill="#7d8aa5">${span}</text>`});
 h+=`<line x1="${x(S.age)}" y1="10" x2="${x(S.age)}" y2="226" stroke="#ffd166" stroke-width="2" stroke-dasharray="3 3"/><text x="${x(S.age)}" y="255" text-anchor="middle" font-size="10" fill="#ffd166" font-weight="600">NOW · ${S.age.toFixed(1)}</text>`;s.innerHTML=h}
function drawEclipses(){const b=S.date;let t=A.MakeTime(new Date(b.getTime()-400*86400000));let le=A.SearchLunarEclipse(t),lastL=null;while(le.peak.date<b){lastL=le;le=A.NextLunarEclipse(le.peak)}
 let se=A.SearchGlobalSolarEclipse(t),lastS=null;while(se.peak.date<b){lastS=se;se=A.NextGlobalSolarEclipse(se.peak)}
 let fm=A.SearchMoonPhase(180,A.MakeTime(new Date(b.getTime()-31*86400000)),32);let lastF=null;while(fm&&fm.date<b){lastF=fm;fm=A.SearchMoonPhase(180,fm.AddDays(1),32)}
 let nm=A.SearchMoonPhase(0,A.MakeTime(new Date(b.getTime()-31*86400000)),32);let lastN=null;while(nm&&nm.date<b){lastN=nm;nm=A.SearchMoonPhase(0,nm.AddDays(1),32)}
 const where=l=>{const h=S.cusps?E.houseOf(l,S.cusps):null;return `${SIGNS[sgn(l)]} ${fmt(l)}${h?" · house "+h:""}`};
 const close=l=>{const hits=[...CORE,"ASC","MC"].filter(n=>S.P[n]).map(n=>{let s=Math.abs(S.P[n].lon-l)%360;return[n,Math.min(s,360-s)]}).filter(x=>x[1]<=3).sort((a,b)=>a[1]-b[1]);return hits.length?` Falls on your natal ${hits.map(h=>`${h[0]} (${h[1].toFixed(1)}°)`).join(", ")} — a strong lifelong marker for that planet's themes.`:""};
 const cards=[];if(lastS){const l=A.SunPosition(lastS.peak).elon;cards.push(["Prenatal solar eclipse",`${fdate(lastS.peak.date.getTime())} · ${lastS.kind} · ${where(l)}`,`The last solar eclipse before birth points to a life theme of new beginnings in ${SIGNS[sgn(l)]} matters${S.cusps?` and the ${ord(E.houseOf(l,S.cusps))} house (${C.HOUSE[E.houseOf(l,S.cusps)-1]})`:""}.${close(l)}`,"#ffd166"])}
 if(lastL){const l=A.EclipticGeoMoon(lastL.peak).lon;cards.push(["Prenatal lunar eclipse",`${fdate(lastL.peak.date.getTime())} · ${lastL.kind} · ${where(l)}`,`Highlights where emotional culminations and release play out${S.cusps?`: the ${ord(E.houseOf(l,S.cusps))} house (${C.HOUSE[E.houseOf(l,S.cusps)-1]})`:""}.${close(l)}`,"#c3cbe0"])}
 const lf=lastF&&(!lastN||lastF.date>lastN.date)?["Prenatal full moon",lastF,A.EclipticGeoMoon(lastF).lon]:["Prenatal new moon",lastN,A.EclipticGeoMoon(lastN).lon];
 cards.push([lf[0],`${fdate(lf[1].date.getTime())} · ${where(lf[2])}`,`The last lunation before birth (the "prenatal syzygy") was a ${lf[0].includes("full")?"full":"new"} moon in ${SIGNS[sgn(lf[2])]}, adding ${/^[aeiou]/.test(C.SIGN[SIGNS[sgn(lf[2])]][0])?"an":"a"} ${C.SIGN[SIGNS[sgn(lf[2])]][0]} undertone.${close(lf[2])}`,"#b18cff"]);
 $("ecl").innerHTML=cards.map(([t,d,p,c])=>`<div class="card" style="border-color:${c}"><b>${t}</b><div class="sub">${d}</div><p style="margin-top:4px">${p}</p></div>`).join("")}

// ---------- numerology render ----------
function drawNumerology(){const N=S.num,C_=C;const pr=personal();
 const lpLabel=N.lpRaw!=N.lp?`${N.lpRaw}/${N.lp}`:`${N.lp}`;
 const core=[["LIFE PATH",lpLabel,C.LP[N.lp].name+" — "+C.NUM[N.lp]],["BIRTHDAY",N.bdayRaw>9&&N.bdayRaw!=N.bday?`${N.bdayRaw}/${N.bday}`:`${N.bday}`,C.NUM[N.bday]],["ATTITUDE",N.attRaw!=N.att?`${N.attRaw}/${N.att}`:`${N.att}`,"Month + day: your first impression. "+C.NUM[N.att]],["MATURITY","—","Life Path + Expression — add a name"],[`PERSONAL YEAR ${pr.Y}`,pr.py,C.NUM[pr.py]],["PERSONAL MONTH",pr.pm,C.NUM[pr.pm]],["PERSONAL DAY",pr.pd,C.NUM[pr.pd]]];
 const nm=$("name2");nm.value=S.inp.name;
 const drawName=()=>{const nn=nameNums(nm.value);const c=core.map(r=>[...r]);if(nn){const mat=red(red1(N.lp)+red1(nn.ex));c[3]=["MATURITY",mat,C.NUM[mat]]}
  $("core").innerHTML=c.map(([l,b,d])=>`<div class="nb"><div class="l">${l}</div><div class="big">${b}</div><div class="d">${d}</div></div>`).join("");
  $("namenums").innerHTML=nn?[["EXPRESSION",nn.ex,nn.exC,"Natural talents"],["SOUL URGE",nn.su,nn.suC,"Deepest desire"],["PERSONALITY",nn.pe,nn.peC,"How others read you"]].map(([l,n,ch,d])=>`<div class="nb"><div class="l">${l}</div><div class="big">${n}</div><div class="d">${d}: ${C.NUM[n]}<div class="sub" style="font-size:10px">${ch.join(" → ")}</div></div></div>`).join(""):`<div class="sub">Type a name to see Expression, Soul Urge and Personality.</div>`;
  drawKD(nn);drawLessons(nn)};
 nm.oninput=drawName;drawName();
 // pinnacles
 const x=a=>20+Math.min(a,62)*(480/62);let h="";N.pins.forEach(([a,b,n],i)=>{const cur=S.age>=a&&S.age<b;const by=S.inp.y;h+=`<rect x="${x(a)}" y="30" width="${x(Math.min(b,62))-x(a)-3}" height="70" rx="8" fill="${cur?"#ffd16622":"#0b0f18"}" stroke="${cur?"#ffd166":"#2a3550"}"/><text x="${(x(a)+x(Math.min(b,62)))/2}" y="68" text-anchor="middle" font-size="28" font-weight="700" fill="${cur?"#ffd166":"#c3cbe0"}" font-family="Space Grotesk,sans-serif">${n}</text><text x="${(x(a)+x(Math.min(b,62)))/2}" y="90" text-anchor="middle" font-size="9" fill="#7d8aa5">${b>=99?(by+a)+"+":(by+a)+"–"+(by+b)}</text><text x="${(x(a)+x(Math.min(b,62)))/2}" y="22" text-anchor="middle" font-size="9" fill="#56627e">age ${a}${b<99?"–"+b:"+"}</text>`});
 const curP=N.pins.find(([a,b])=>S.age>=a&&S.age<b);if(curP)h+=`<text x="20" y="128" font-size="10.5" fill="#c3cbe0">Current pinnacle ${curP[2]}: ${C.NUM[curP[2]].toLowerCase()}.</text>`;$("pin").innerHTML=h;
 const CH=["0 — a free choice: no single hurdle, every lesson available","1 — standing on your own feet","2 — oversensitivity and self-doubt","3 — scattering your expression","4 — rigidity versus discipline","5 — restlessness versus commitment","6 — over-responsibility and control","7 — isolation and distrust","8 — money, power and control"];
 $("chal").innerHTML=`CHALLENGES · 1st ${CH[N.chal[0]]} · 2nd ${CH[N.chal[1]]} · main ${CH[N.chal[2]]} · final ${CH[N.chal[3]]}`;
 // life path deep dive
 const L=C.LP[N.lp];$("lptitle").textContent=`Life Path ${N.lp} · ${L.name} · deep dive`;const one=red1(N.lp);
 let sv=`<circle cx="115" cy="115" r="100" fill="none" stroke="#2a3550" stroke-width="10"/><circle cx="115" cy="115" r="100" fill="none" stroke="#ffd166" stroke-width="10" stroke-dasharray="${2*Math.PI*100*one/9} 999" transform="rotate(-90 115 115)" stroke-linecap="round"/>`;
 for(let i=1;i<=9;i++){const a=(i-1)/9*2*Math.PI-Math.PI/2+Math.PI/9;sv+=`<text x="${115+78*Math.cos(a)}" y="${115+78*Math.sin(a)+4}" text-anchor="middle" font-size="12" fill="${i==one?"#ffd166":"#56627e"}" font-weight="${i==one?700:400}">${i}</text>`}
 sv+=`<text x="115" y="${C.KD[N.lpRaw]?112:126}" text-anchor="middle" font-size="46" font-weight="700" fill="#ffd166" font-family="Space Grotesk,sans-serif">${N.lp}</text>${C.KD[N.lpRaw]?`<text x="115" y="138" text-anchor="middle" font-size="12" fill="#ff6b4a">karmic ${N.lpRaw}</text>`:""}`;$("lpsvg").innerHTML=sv;
 $("lpmath").innerHTML=`COMPONENT METHOD<br>month ${S.inp.mo}→${N.m} · day ${S.inp.d}→${N.d} · year ${S.inp.y}→${N.yr}<br>${N.m} + ${N.d} + ${N.yr} = <b style="color:${C.KD[N.lpRaw]?"#ff6b4a":"#e6ebf5"}">${N.lpRaw}</b>${N.lpRaw!=N.lp?" → "+N.lp:""}<br><br>ALL-DIGITS METHOD<br>${(""+S.inp.y+S.inp.mo+S.inp.d).split("").join("+")} = ${N.altRaw} → ${N.alt}<br><br>${N.alt==N.lp?"Both methods agree.":"The methods differ ("+N.lp+" vs "+N.alt+"); the component method is the more widely used."}`;
 const ln=[["Core nature",L.core,"#ffd166"],["Strengths",L.str,"#7bd389"],["Shadows",L.sh,"#ff6b4a"],["Work & money",L.work,"#7cc4ff"],["Relationships",L.love,"#b18cff"],["Growth lesson",L.les,"#c3cbe0"]];
 $("lp").innerHTML=ln.map(([t,d,c])=>`<div class="card" style="border-color:${c};margin:0"><b>${t}</b><p>${d}</p></div>`).join("");
 // cycle
 const yrs=[];const curPY=pr.py;let start=pr.Y-(red1(curPY)-1);for(let y=start;y<start+9;y++){yrs.push([y,red(red(S.inp.mo)+red(S.inp.d)+red(dsum(y)))])}
 $("cyc").innerHTML=yrs.map(([y,v])=>`<div class="${y==pr.Y?"now":""}"><span>${y}</span><b style="color:${y==pr.Y?"#ffd166":"#e6ebf5"}">${v}</b><span>${C.PY[v]||""}</span></div>`).join("");
 $("cycnote").textContent=`The current 9-year cycle began in ${start} (personal year 1) and closes in ${start+8}. ${pr.Y} is a ${pr.py} year: ${C.NUM[pr.py].toLowerCase()}.`}
function drawKD(nn){const N=S.num;const rows=[["Life Path",[N.lpRaw,...(N.lpRaw!=N.lp?chain(N.lpRaw).slice(1):[])],"date"],["Birthday",chain(N.bdayRaw),"date"]];if(nn)rows.push(["Expression",nn.exC,"name"],["Soul Urge",nn.suC,"name"],["Personality",nn.peC,"name"]);
 const hits=[];$("kdtab").innerHTML=`<tr><th>POSITION</th><th>CHAIN</th><th>KARMIC DEBT</th></tr>`+rows.map(([k,ch,src])=>{const hit=ch.find(n=>C.KD[n]);if(hit)hits.push(hit);return`<tr><td>${k}<div class="sub" style="font-size:10px">${src}</div></td><td class="mono">${ch.join(" → ")}</td><td>${hit?`<span class="pill" style="background:#ff6b4a22;color:#ff6b4a">${C.KD[hit].code} · ${C.KD[hit].title}</span>`:`<span class="sub">—</span>`}</td></tr>`}).join("")+(C.KD[N.attRaw]?`<tr><td colspan="3" class="sub" style="font-size:10.5px">Attitude (month + day) totals ${N.attRaw}. It isn't a classic karmic-debt position, but some readers note it.</td></tr>`:"");
 const u=[...new Set(hits)];$("kdtext").innerHTML=`<div class="card" style="border-color:#c3cbe0"><b>What karmic debt means</b><p>In numerology, a karmic debt number is a lesson said to be carried in from before — a pattern that repeats until it's faced. It isn't a punishment; it marks where the work is.</p></div>`+(u.length?u.map(k=>{const d=C.KD[k];return`<div class="card" style="border-color:#ff6b4a"><b>${d.code} · ${d.title}</b><p>${d.what}</p></div><div class="card" style="border-color:#ff9e7a"><b>How ${k} tends to show up</b><p>${d.shows}</p></div><div class="card" style="border-color:#7bd389"><b>The way through</b><p>${d.way}</p></div>`}).join(""):`<div class="card" style="border-color:#7bd389"><b>No karmic debt numbers found</b><p>None of the core positions pass through 13, 14, 16 or 19${nn?"":" (add a name to check the name-based positions)"}.</p></div>`)}
function drawLessons(nn){if(!nn){$("lessons").innerHTML=`<div class="sub">Add a name to see karmic lessons (missing numbers) and hidden passion (most repeated number).</div>`;return}const cnt=nn.cnt;const mx=Math.max(...cnt);const hp=[1,2,3,4,5,6,7,8,9].filter(i=>cnt[i]==mx&&mx>0);const miss=[1,2,3,4,5,6,7,8,9].filter(i=>!cnt[i]);
 let h=`<svg viewBox="0 0 450 110" style="width:100%">${[1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${(i-1)*50+6}" y="${80-cnt[i]/mx*65}" width="38" height="${cnt[i]/mx*65}" rx="4" fill="${hp.includes(i)?"#ffd166":"#3a4a6e"}"/><rect x="${(i-1)*50+6}" y="15" width="38" height="65" rx="4" fill="none" stroke="${cnt[i]?"#1f2738":"#ff6b4a"}" stroke-dasharray="${cnt[i]?"":"3 3"}"/><text x="${(i-1)*50+25}" y="98" text-anchor="middle" font-size="12" fill="#c3cbe0">${i}</text><text x="${(i-1)*50+25}" y="10" text-anchor="middle" font-size="9" fill="#7d8aa5">×${cnt[i]}</text>`).join("")}</svg>`;
 h+=`<div class="card" style="border-color:#ffd166"><b>Hidden passion · ${hp.join(" & ")}</b><p>${hp.map(i=>C.LESSON[i]).join("; ")} — the number your name repeats most is a talent that pulls at you.</p></div><div class="card" style="border-color:#ff6b4a"><b>Karmic lessons · ${miss.join(", ")||"none"}</b><p>${miss.length?miss.map(i=>`<b style="display:inline;color:#ffd166">${i}</b> ${C.LESSON[i]}`).join(" · "):"Every number appears in the name — no karmic lessons."}</p></div>`;$("lessons").innerHTML=h}

// ---------- routing ----------
const VIEWS=["daily","chart","soul","placements","aspects","timing","numerology"];
function go(v){if(!VIEWS.includes(v))v="chart";document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id=="v-"+v));document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.v==v));if(location.hash!="#"+v)history.replaceState(null,"","#"+v)}
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>go(a.dataset.v));
window.addEventListener("hashchange",()=>{if(!$("out").hidden)go(location.hash.slice(1))});
window.NG={build,S:()=>S,load:o=>{restore(o);run()},C,reading,aspText,dignity,nameNums,personal,balance,go,select};
if(window.NG_PRESET){const P=window.NG_PRESET;$("iname").value=P.name;$("idate").value=P.date;$("inotime").checked=P.noTime;$("itime").disabled=P.noTime;$("itime").value=P.time||"12:00";$("imanual").checked=false;$("manual").classList.remove("on");const c=cities().find(c=>c.n==P.city&&(c.ad||"").includes(P.ad)&&c.cc==P.cc);if(c){pick(c);run()}}
else if(store.get("ng_last")&&$("idate").value&&(chosen||$("imanual").checked))run();
})();
