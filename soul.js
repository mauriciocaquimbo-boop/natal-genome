// Natal Genome — Soul tab + tap-to-open drawer (spiritual layer)
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const SIGNS=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const V="︎",SG="♈♉♊♋♌♍♎♏♐♑♒♓".split("").map(c=>c+V);
const PG={Sun:"☉",Moon:"☽",Mercury:"☿",Venus:"♀",Mars:"♂",Jupiter:"♃",Saturn:"♄",Uranus:"♅",Neptune:"♆",Pluto:"♇","North Node":"☊",Chiron:"⚷",Lilith:"⚸",Ceres:"⚳",Pallas:"⚴",Juno:"⚵",Vesta:"⚶","Part of Fortune":"⊗",Vertex:"Vx",ASC:"AC",MC:"MC"};
const gl=n=>["ASC","MC","Vertex"].includes(n)?PG[n]:(PG[n]||"")+V;
const ord=n=>n+(["th","st","nd","rd"][(n%100-20)%10]||["th","st","nd","rd"][n%100]||"th");
const si=s=>SIGNS.indexOf(s);
const ASPC={Conjunction:"#ffd166",Trine:"#5fd3a0",Sextile:"#7cc4ff",Square:"#ff6b4a",Opposition:"#ff4f8b",Quincunx:"#c792ea"};

// ---------------- correspondences (Western esoteric tradition) ----------------
// Tarot: Golden Dawn attributions of the 22 Major Arcana
const TAROT_SIGN=["The Emperor","The Hierophant","The Lovers","The Chariot","Strength","The Hermit","Justice","Death","Temperance","The Devil","The Star","The Moon"];
const TAROT_PLANET={Sun:"The Sun",Moon:"The High Priestess",Mercury:"The Magician",Venus:"The Empress",Mars:"The Tower",Jupiter:"Wheel of Fortune",Saturn:"The World",Uranus:"The Fool",Neptune:"The Hanged Man",Pluto:"Judgement"};
const TAROT={"The Fool":"fresh starts, trust and the leap of faith","The Magician":"skill, focus and making things happen with what you have","The High Priestess":"intuition, inner knowing and quiet wisdom","The Empress":"abundance, nurture, beauty and creativity","The Emperor":"structure, leadership and protective authority","The Hierophant":"tradition, teachers and shared belief","The Lovers":"choice, union and alignment with your values","The Chariot":"willpower, direction and victory through focus","Strength":"courage, gentle power and a steady heart","The Hermit":"solitude, inner guidance and seeking truth","Wheel of Fortune":"cycles, luck and turning points","Justice":"fairness, truth and cause and effect","The Hanged Man":"surrender, new perspective and sacred pause","Death":"endings that clear the way for rebirth","Temperance":"balance, patience and blending opposites","The Devil":"attachment, ambition and facing what binds you","The Tower":"sudden change and breakthrough","The Star":"hope, healing and renewed faith","The Moon":"dreams, the unconscious and the unknown","The Sun":"joy, vitality and success","Judgement":"awakening, calling and renewal","The World":"completion, wholeness and mastery"};
// One common modern mapping of the classical planets to the seven chakras
const CHAKRAS=[
 {k:"Root",sk:"Muladhara",c:"#e5484d",p:"Saturn",el:"earth",q:"safety, grounding, body and belonging",bal:"Feeling safe, steady and at home in your body.",low:"Anxiety, scarcity worries, feeling unrooted.",do:"Walk barefoot, keep routines, eat warm grounding food, tidy your space.",st:"Red jasper, smoky quartz, hematite"},
 {k:"Sacral",sk:"Svadhisthana",c:"#f0883e",p:"Jupiter",el:"water",q:"pleasure, creativity, emotion and flow",bal:"Enjoying life, creating freely, feeling emotions without drowning in them.",low:"Numbness, guilt around pleasure, creative blocks.",do:"Dance, swim, make art for fun, let yourself enjoy without earning it.",st:"Carnelian, orange calcite, moonstone"},
 {k:"Solar Plexus",sk:"Manipura",c:"#f5c518",p:"Mars",el:"fire",q:"will, confidence and personal power",bal:"Clear boundaries, self-belief and follow-through.",low:"People-pleasing, low motivation, or control and anger.",do:"Keep small promises to yourself, move your body hard, say no once a day.",st:"Citrine, tiger's eye, pyrite"},
 {k:"Heart",sk:"Anahata",c:"#3fb950",p:"Venus",el:"air",q:"love, compassion and connection",bal:"Giving and receiving love freely, forgiving, feeling connected.",low:"Guardedness, grief held tight, loneliness or over-giving.",do:"Practice gratitude, forgive one thing, spend time with people who feel safe.",st:"Rose quartz, green aventurine, jade"},
 {k:"Throat",sk:"Vishuddha",c:"#3aa0ff",p:"Mercury",el:"air",q:"truth, voice and expression",bal:"Saying what you mean kindly, listening well, expressing yourself.",low:"Swallowing your words, over-talking, fear of being judged.",do:"Journal, sing, have the honest conversation you've been putting off.",st:"Blue lace agate, sodalite, aquamarine"},
 {k:"Third Eye",sk:"Ajna",c:"#6e56cf",p:"Moon",el:"water",q:"intuition, insight and imagination",bal:"Trusting your inner knowing and seeing the bigger picture.",low:"Overthinking, confusion, ignoring gut feelings.",do:"Meditate, keep a dream journal, notice and follow small hunches.",st:"Amethyst, lapis lazuli, labradorite"},
 {k:"Crown",sk:"Sahasrara",c:"#c792ea",p:"Sun",el:"spirit",q:"spirit, purpose and connection to something greater",bal:"A felt sense of meaning, faith and being part of the whole.",low:"Feeling purposeless, cynical or disconnected.",do:"Pray or meditate, spend time in silence or nature, serve something bigger.",st:"Clear quartz, selenite, amethyst"}];
const CRYSTAL_SIGN=[["Carnelian","Red jasper","Bloodstone"],["Rose quartz","Emerald","Malachite"],["Citrine","Agate","Tiger's eye"],["Moonstone","Pearl","Selenite"],["Sunstone","Pyrite","Carnelian"],["Amazonite","Peridot","Moss agate"],["Lapis lazuli","Opal","Rose quartz"],["Obsidian","Malachite","Labradorite"],["Turquoise","Sodalite","Amethyst"],["Garnet","Smoky quartz","Onyx"],["Amethyst","Fluorite","Aquamarine"],["Aquamarine","Amethyst","Moonstone"]];
const CRYSTAL={"Carnelian":"courage, motivation and creative fire","Red jasper":"stamina and grounding","Bloodstone":"strength and steady courage","Rose quartz":"self-love and gentle compassion","Emerald":"loyalty, love and abundance","Malachite":"transformation and emotional release","Citrine":"joy, confidence and abundance","Agate":"balance and calm thinking","Tiger's eye":"focus and grounded confidence","Moonstone":"intuition, cycles and new beginnings","Pearl":"purity, calm and emotional healing","Selenite":"cleansing and peace","Sunstone":"warmth, optimism and leadership","Pyrite":"will, protection and prosperity","Amazonite":"soothing worry and speaking truth","Peridot":"releasing old patterns and renewal","Moss agate":"growth, patience and nature connection","Lapis lazuli":"truth, wisdom and inner vision","Opal":"creativity and emotional expression","Obsidian":"protection and facing the shadow","Labradorite":"magic, intuition and transformation","Turquoise":"protection, travel and wholeness","Sodalite":"clear thought and honest expression","Amethyst":"intuition, calm and spiritual protection","Garnet":"commitment, passion and grounding","Smoky quartz":"grounding and releasing heavy energy","Onyx":"inner strength and self-control","Fluorite":"focus and mental clarity","Aquamarine":"calm courage and clear communication"};
const COLOR_SIGN=[["Red","#e5484d"],["Green","#3fb950"],["Yellow","#f5c518"],["Silver","#c3cbe0"],["Gold","#ffb224"],["Navy","#3e63dd"],["Pink","#ff8fb3"],["Deep red","#a1173a"],["Purple","#8e4ec6"],["Charcoal","#6b7280"],["Electric blue","#3aa0ff"],["Sea green","#2fb9a1"]];
const BODY_SIGN=["head and face","throat and neck","arms, hands and lungs","chest and stomach","heart and spine","digestion","kidneys and lower back","reproductive system","hips and thighs","bones, knees and skin","ankles and circulation","feet"];

// ---------------- soul-level interpretations ----------------
// North Node sign: [growing toward, past-life gift (South Node, opposite sign), comfort-zone trap]
const NODE=[
 ["independence, courage and trusting your own instincts","harmony, partnership and seeing every side","losing yourself in other people's needs and waiting for permission"],
 ["simplicity, self-worth and building something steady","depth, intensity and the power to transform","crisis, control and holding on to drama"],
 ["curiosity, listening and staying open to many views","faith, vision and big-picture truth","preaching, restlessness and thinking you already know"],
 ["home, feelings and caring for your inner life","discipline, achievement and public responsibility","living for status and hiding your softer side"],
 ["creativity, joy and shining as yourself","community, ideas and group belonging","staying detached and blending into the crowd"],
 ["practical service, health and daily devotion","compassion, imagination and spiritual sensitivity","escaping into fantasy, guilt or victimhood"],
 ["partnership, diplomacy and receiving from others","self-reliance, courage and decisiveness","going it alone and acting before considering others"],
 ["intimacy, shared resources and deep change","stability, loyalty and material comfort","clinging to security and resisting change"],
 ["faith, adventure and seeking meaning","knowledge, communication and versatility","overthinking, gossip and scattering your energy"],
 ["responsibility, achievement and inner authority","nurturing, emotional sensitivity and family bonds","dependence, moodiness and staying in the safe nest"],
 ["community, innovation and the bigger cause","creative self-expression and natural charisma","needing applause and making everything about you"],
 ["surrender, compassion and spiritual trust","analysis, skill and practical service","perfectionism, worry and trying to control every detail"]];
// Chiron sign: [wound, gift]
const CHIRON=[
 ["feeling you don't have the right to exist or take up space","helping others find their courage and identity"],
 ["insecurity around worth, money or your body","teaching others that they are enough as they are"],
 ["feeling unheard, misunderstood or not smart enough","finding words that heal and helping others speak"],
 ["a tender wound around family, home or being cared for","creating safe emotional homes for others"],
 ["fear of being seen or celebrated for who you are","helping others shine and play without shame"],
 ["feeling never good enough, perfect or useful enough","healing through practical care, health and service"],
 ["pain around relationships, fairness or being chosen","teaching balance and healthy, equal love"],
 ["deep trust wounds around betrayal, power or intimacy","guiding others through crisis and transformation"],
 ["questioning faith, meaning or your own beliefs","helping others find their truth and purpose"],
 ["pressure to achieve or a wound around authority","modelling healthy, compassionate leadership"],
 ["feeling like an outsider who doesn't fit in","helping misfits find belonging and community"],
 ["porous boundaries and feeling everyone's pain","compassion, spiritual healing and creative inspiration"]];
const SATURN=["learn to lead yourself and act with patient courage","build real self-worth and lasting security","commit your mind; master one subject deeply","build emotional maturity and a secure inner home","let yourself shine with confidence that's earned","serve with skill without demanding perfection","build relationships that are fair, committed and adult","face power, trust and intimacy honestly","build a faith and philosophy that's truly yours","own your authority and build something that lasts","find your place in community without losing yourself","give structure to compassion and protect your energy"];
const LILITH=["anger and independence you were taught to hide","desire, pleasure and your body's own wisdom","unfiltered words and the right to speak your mind","needs, softness and the right to be cared for","pride, attention and the urge to be adored","messiness, imperfection and your own standards","refusing to compromise just to keep the peace","raw intensity, sexuality and personal power","wildness, freedom and beliefs of your own","ambition and authority on your own terms","rebellion and being different on purpose","sensitivity, mysticism and escaping the rules"];
const PRACTICE={Sun:"Do one thing every day that is purely yours: not for approval, just for joy.",Moon:"Check in with your feelings daily and give yourself one small comfort without guilt.",Mercury:"Write, talk it out or teach. Your mind clears when ideas leave your head.",Venus:"Make your space beautiful and spend time with people and things you truly love.",Mars:"Move your body and take one brave action, especially when you feel stuck.",Jupiter:"Say yes to learning and generosity; your luck grows when you share it.",Saturn:"Build slowly: a routine, a commitment, a skill. Time is on your side.",Uranus:"Try something new on purpose and let yourself be different.",Neptune:"Protect your energy, then dream: music, prayer, water and art refill you.",Pluto:"Let go of one thing you're gripping. Transformation follows release.","North Node":"Choose the unfamiliar option that scares you a little; that's the growth path.",Chiron:"Talk about the tender spot with someone safe. Your wound becomes your medicine.",Lilith:"Notice where you shrink yourself, and stop.","Part of Fortune":"Do more of what comes easily and brings joy; luck follows ease.",Vertex:"Pay attention to 'chance' meetings; they're often turning points.",ASC:"Lead with the qualities of your rising sign when meeting people and new situations.",MC:"Let your career path reflect the qualities of this sign."};
const ASPWORK={Conjunction:"Two energies act as one. Learn to use them together on purpose instead of letting one take over.",Sextile:"An opportunity that needs a nudge. It works when you take the first step.",Square:"A creative tension. Expect friction that pushes you to grow; small, consistent action turns it into strength.",Trine:"A natural gift that flows easily. Use it on purpose so it doesn't go to waste.",Opposition:"A balancing act, often felt through other people. The work is finding the middle way.",Quincunx:"Two parts of you that speak different languages. Keep adjusting rather than forcing one answer."};
const MISSING_EL={fire:"No fire: motivation and confidence may need tending. Build Solar Plexus energy: movement, sunlight, small brave actions.",earth:"No earth: staying grounded, practical and in your body may take effort. Root chakra work helps: routines, nature, walking barefoot, eating well.",air:"No air: stepping back to think, talk and see other views may take effort. Throat and Heart work help: journaling, conversation, breathwork.",water:"No water: feelings may be harder to access or express. Sacral and Third Eye work help: water, music, rest, dream journaling."};

// ---------------- drawer ----------------
function ensureDrawer(){if($("ngdrawer"))return;const d=document.createElement("div");d.innerHTML=`<div id="ngscrim"></div><aside id="ngdrawer" role="dialog" aria-modal="true" aria-labelledby="ngdt" tabindex="-1"><div class="ngdh"><div><div id="ngdk"></div><h3 id="ngdt"></h3></div><button id="ngdx" aria-label="Close">×</button></div><div id="ngdb"></div></aside>`;document.body.append(...d.children);
 $("ngscrim").onclick=close;$("ngdx").onclick=close;document.addEventListener("keydown",e=>{if(e.key=="Escape")close()})}
let lastFocus=null;
function open(kicker,title,color,body){ensureDrawer();lastFocus=document.activeElement;$("ngdk").textContent=kicker;$("ngdk").style.color=color||"#ffd166";$("ngdt").innerHTML=title;$("ngdb").innerHTML=body;$("ngdrawer").style.setProperty("--dc",color||"#ffd166");$("ngdb").scrollTop=0;document.body.classList.add("ngd-on");setTimeout(()=>$("ngdrawer").focus(),30)}
function close(){if(!document.body.classList.contains("ngd-on"))return;document.body.classList.remove("ngd-on");if(lastFocus&&lastFocus.focus)lastFocus.focus()}
const cap=h=>String(h).replace(/^([a-z])/,m=>m.toUpperCase());
const sec=(t,html,c)=>`<div class="ds"${c?` style="border-color:${c}"`:""}><div class="dsl">${t}</div><div class="dsb">${cap(html)}</div></div>`;
const chips=a=>`<div class="dchip">${a.map(x=>`<span>${x}</span>`).join("")}</div>`;

// ---------------- drawer content builders ----------------
function corr(signIdx,planet){const cr=CRYSTAL_SIGN[signIdx];const tp=TAROT_PLANET[planet];const ch=CHAKRAS.find(c=>c.p==planet);
 return sec("Tarot",`<b>${TAROT_SIGN[signIdx]}</b> for ${SIGNS[signIdx]}: ${TAROT[TAROT_SIGN[signIdx]]}.${tp?`<br><b>${tp}</b> for ${planet}: ${TAROT[tp]}.`:""}`)+
  sec("Crystals",cr.map(c=>`<b>${c}</b>: ${CRYSTAL[c]}`).join("<br>"))+
  (ch?sec("Chakra",`<b style="color:${ch.c}">${ch.k} chakra</b> (${ch.sk}): ${ch.q}. ${ch.do}`):"")+
  sec("Color & body",`<span class="sw" style="background:${COLOR_SIGN[signIdx][1]}"></span>${COLOR_SIGN[signIdx][0]} · ${SIGNS[signIdx]} traditionally rules the ${BODY_SIGN[signIdx]}.`)}
function planetDrawer(n){const NG=window.NG,S=NG.S(),C=NG.C,p=S.P[n];if(!p)return;const sx=si(p.sign);
 const MJ=["Conjunction","Sextile","Square","Trine","Opposition","Quincunx"];const asp=S.aspects.filter(a=>(a.a==n||a.b==n)&&MJ.includes(a.type)).sort((a,b)=>a.orb-b.orb).slice(0,6);
 let body=sec("Reading",esc(NG.reading(n)));
 if(n=="North Node"){const k=NODE[sx];body+=sec("Growing toward",k[0])+sec(`Past-life gifts · South Node in ${SIGNS[(sx+6)%12]}`,k[1])+sec("The comfort-zone trap",k[2])}
 if(n=="Chiron")body+=sec("Core wound",CHIRON[sx][0])+sec("Healing gift",CHIRON[sx][1]);
 if(n=="Saturn")body+=sec("Soul lesson",`To ${SATURN[sx]}.`);
 if(n=="Lilith")body+=sec("Reclaiming",`Your shadow power lives in ${LILITH[sx]}.`);
 if(asp.length)body+=sec("Strongest links",asp.map(a=>{const o=a.a==n?a.b:a.a;return`<a class="dl" data-asp="${S.aspects.indexOf(a)}"><span style="color:${ASPC[a.type]||"#c3cbe0"}">${a.type}</span> ${gl(o)} ${o=="ASC"?"Ascendant":o=="MC"?"Midheaven":o} <span class="sub">${a.orb.toFixed(1)}°</span></a>`}).join(""));
 if(PRACTICE[n])body+=sec("Working with it",PRACTICE[n],"#5fd3a0");
 body+=corr(sx,n);
 body+=`<div class="dacts"><button class="btn ghost" data-wheel="${esc(n)}">Show on the wheel</button></div>`;
 open(`${n.toUpperCase()} · ${p.sign.toUpperCase()}${p.house?" · HOUSE "+p.house:""}`,`${gl(n)} ${n} in ${SG[sx]} ${p.sign}`,COLOR_SIGN[sx][1],body)}
function aspectDrawer(i){const NG=window.NG,S=NG.S(),C=NG.C,a=S.aspects[i];if(!a)return;const c=ASPC[a.type]||"#c3cbe0";
 const pm=x=>C.PLANET[x]?`<b>${x}</b>: ${C.PLANET[x][0]} — ${C.PLANET[x][1]}.`:"";
 const body=sec("Reading",esc(NG.aspText(a)))+sec("How to work with it",ASPWORK[a.type]||C.ASPECT[a.type]||"","#5fd3a0")+sec("The two players",pm(a.a)+"<br>"+pm(a.b))+
  sec("Strength",`${a.orb.toFixed(2)}° from exact. ${a.orb<1?"Very tight: one of the defining links in the chart.":a.orb<3?"Strong and always on.":"A background influence."}`)+
  `<div class="dacts"><button class="btn ghost" data-p="${esc(a.a)}">${gl(a.a)} ${a.a} ›</button><button class="btn ghost" data-p="${esc(a.b)}">${gl(a.b)} ${a.b} ›</button></div>`;
 open(`ASPECT · ${a.type.toUpperCase()}`,`${gl(a.a)} ${a.a} <span style="color:${c}">${a.type.toLowerCase()}</span> ${gl(a.b)} ${a.b}`,c,body)}
function numberDrawer(label,val){const C=window.NG.C;const n=parseInt(String(val).split("/").pop());if(!C.NUM[n]){return}
 const L=C.LP[n];const raw=parseInt(String(val).split("/")[0]);const kd=C.KD[raw];
 let body=sec("Meaning",`<b>${esc(label)}</b> ${esc(val)}: ${C.NUM[n]}.`);
 if(L)body+=sec("Core nature",L.core)+sec("Strengths",L.str,"#7bd389")+sec("Shadows",L.sh,"#ff6b4a")+sec("Work & money",L.work)+sec("Relationships",L.love)+sec("Growth lesson",L.les,"#5fd3a0");
 if(kd)body+=sec(`Karmic debt ${kd.code} · ${kd.title}`,`${kd.what} <br><b>Shows up as:</b> ${kd.shows}<br><b>The way through:</b> ${kd.way}`,"#ff6b4a");
 if([11,22,33].includes(raw)||[11,22,33].includes(n))body+=sec("Master number","Master numbers carry a higher, more demanding version of their root number: big potential that asks for maturity.","#ffd166");
 open(`NUMEROLOGY · ${esc(label)}`,`${esc(label.replace(/^[A-Z]/,c=>c).toLowerCase().replace(/^\w/,c=>c.toUpperCase()))} <span style="color:#ffd166">${esc(val)}</span>`,"#ffd166",body)}
function chakraDrawer(k){const c=CHAKRAS.find(x=>x.k==k);const r=S_ch[k]||{pl:[],v:0};
 open(`CHAKRA · ${c.sk.toUpperCase()}`,`<span style="color:${c.c}">●</span> ${c.k} chakra`,c.c,sec("Governs",c.q)+sec("In your chart",r.pl.length?`Fed by ${r.pl.map(n=>`<a class="dl" data-p="${n}" style="display:inline">${gl(n)} ${n}</a>`).join(", ")}. ${r.v>=4?"One of your most active centers.":r.v<=1.5?"One of your quieter centers: it benefits from conscious attention.":"Moderately active."}`:"No planet strongly feeds this center; it benefits from conscious attention.")+sec("When balanced",c.bal,"#7bd389")+sec("When blocked",c.low,"#ff6b4a")+sec("Practices",c.do,"#5fd3a0")+sec("Crystals",c.st)+`<div class="sub" style="margin-top:10px">Planet–chakra pairings follow one common modern system (${c.p} ↔ ${c.k}); traditions differ.</div>`)}
function tarotDrawer(card,why){open("TAROT · MAJOR ARCANA",card,"#c792ea",sec("Meaning",TAROT[card])+sec("Why it's yours",why)+`<div class="sub" style="margin-top:10px">Sign and planet cards follow the Golden Dawn attributions used by most modern tarot.</div>`)}
function crystalDrawer(c,why){open("CRYSTAL",c,"#7cc4ff",sec("Traditionally used for",CRYSTAL[c]||"")+sec("Why it's yours",why)+sec("Simple use","Keep it where you'll see it, hold it while you set an intention, or wear it. Crystals are a focus for intention, not a medical treatment."))}

// ---------------- Soul tab ----------------
let S_ch={},REG={};
function render(S){const NG=window.NG,C=NG.C;if(!$("v-soul"))return;const P=S.P;REG={};
 const tile=(key,kick,title,sub,color,fn)=>{REG[key]=fn;return`<button class="st" data-sk="${key}" style="--tc:${color}"><span class="stk">${kick}</span><span class="stt">${title}</span><span class="sts">${sub}</span></button>`};
 // snapshot
 const nn=P["North Node"],nx=si(nn.sign),sx=(nx+6)%12;const ch=P.Chiron,sa=P.Saturn,li=P.Lilith;
 const sr=(S.cycles||[]).filter(e=>/Saturn return/.test(e.label));const nextSR=sr.find(e=>e.age>S.age)||null;const lastSR=[...sr].reverse().find(e=>e.age<=S.age)||null;
 let t="";
 t+=tile("nn","LIFE DIRECTION",`${gl("North Node")} North Node in ${nn.sign}${nn.house?" · H"+nn.house:""}`,NODE[nx][0],"#ffd166",()=>planetDrawer("North Node"));
 t+=tile("sn","PAST-LIFE GIFTS",`☋${V} South Node in ${SIGNS[sx]}`,NODE[nx][1],"#c3cbe0",()=>open("SOUTH NODE · "+SIGNS[sx].toUpperCase(),`☋${V} South Node in ${SG[sx]} ${SIGNS[sx]}`,"#c3cbe0",sec("What you came in with",`Gifts of ${NODE[nx][1]}. These come naturally, almost like memories.`)+sec("The trap",`Leaning on them too hard leads to ${NODE[nx][2]}.`,"#ff6b4a")+sec("The balance",`Use these gifts in service of your North Node in ${nn.sign}: ${NODE[nx][0]}.`,"#5fd3a0")+corr(sx,null)));
 if(ch)t+=tile("ch","CORE WOUND & GIFT",`${gl("Chiron")} Chiron in ${ch.sign}${ch.house?" · H"+ch.house:""}`,`Wound: ${CHIRON[si(ch.sign)][0]}`,"#c792ea",()=>planetDrawer("Chiron"));
 t+=tile("sa","LIFE LESSON",`${gl("Saturn")} Saturn in ${sa.sign}${sa.house?" · H"+sa.house:""}`,`To ${SATURN[si(sa.sign)]}.${nextSR?` Next Saturn return at age ${Math.round(nextSR.age)}.`:""}`,"#b18cff",()=>planetDrawer("Saturn"));
 if(li)t+=tile("li","SHADOW & POWER",`${gl("Lilith")} Lilith in ${li.sign}${li.house?" · H"+li.house:""}`,`Reclaim ${LILITH[si(li.sign)]}`,"#ff4f8b",()=>planetDrawer("Lilith"));
 if(P["Part of Fortune"])t+=tile("pf","SOUL'S JOY",`⊗ Part of Fortune in ${P["Part of Fortune"].sign} · H${P["Part of Fortune"].house||"—"}`,`Ease and luck come through being ${C.SIGN[P["Part of Fortune"].sign][0]}.`,"#5fd3a0",()=>planetDrawer("Part of Fortune"));
 else t+=tile("pf","SOUL'S JOY","⊗ Part of Fortune","Needs a birth time: it moves about 1° every 4 minutes.","#56627e",()=>open("PART OF FORTUNE","⊗ Part of Fortune","#5fd3a0",sec("What it is","A point calculated from the Sun, Moon and Ascendant that shows where joy and ease flow most naturally.")+sec("Why it's missing","It depends on the exact birth time. Add a time to see it.")));
 $("soulsnap").innerHTML=t;
 // saturn timeline note
 $("soulsat").innerHTML=sr.length?sr.map(e=>`<span class="pill" style="background:${e.age<=S.age?"#b18cff22":"#ffffff0c"};color:${e.age<=S.age?"#b18cff":"#c3cbe0"}">${esc(e.label)} · age ${Math.round(e.age)} · ${new Date(e.first).getFullYear()}</span>`).join(" "):"";
 // chakras
 S_ch={};const w={Sun:3,Moon:3,Mercury:2,Venus:2,Mars:2,Jupiter:1.5,Saturn:1.5};CHAKRAS.forEach(c=>S_ch[c.k]={pl:[],v:0});
 const tight=n=>S.aspects.filter(a=>(a.a==n||a.b==n)&&["Conjunction","Sextile","Square","Trine","Opposition"].includes(a.type)&&a.orb<3).length;
 CHAKRAS.forEach(c=>{const n=c.p;const dg=NG.dignity(n);let v=w[n]+tight(n)*.5+(dg=="Domicile"||dg=="Exaltation"?1:dg=="Detriment"||dg=="Fall"?-.5:0);S_ch[c.k].pl.push(n);S_ch[c.k].v=v});
 // outer planets add to higher/lower centers
 [["Uranus","Crown"],["Neptune","Third Eye"],["Pluto","Root"]].forEach(([n,k])=>{S_ch[k].pl.push(n);S_ch[k].v+=.5+tight(n)*.25});
 const mx=Math.max(...Object.values(S_ch).map(x=>x.v));
 $("soulchak").innerHTML=[...CHAKRAS].reverse().map(c=>{const r=S_ch[c.k];const pct=Math.round(r.v/mx*100);return`<button class="ckr" data-ck="${c.k}"><span class="chd" style="background:${c.c};box-shadow:0 0 ${6+pct/8}px ${c.c}"></span><span class="chn">${c.k}<i>${c.sk}</i></span><span class="chb"><i style="width:${pct}%;background:${c.c}"></i></span><span class="chp">${r.pl.map(gl).join(" ")}</span></button>`}).join("");
 const bal=NG.balance("el",["fire","earth","air","water"]);const missing=Object.entries(bal).filter(([k,v])=>v==0).map(([k])=>k);
 const top=Object.entries(S_ch).sort((a,b)=>b[1].v-a[1].v);
 $("soulchaknote").innerHTML=`Most active: <b style="color:${CHAKRAS.find(c=>c.k==top[0][0]).c}">${top[0][0]}</b> · quietest: <b style="color:${CHAKRAS.find(c=>c.k==top[6][0]).c}">${top[6][0]}</b>.`+(missing.length?missing.map(m=>`<div class="card" style="border-color:#ffd166;margin-top:10px"><b>Element to cultivate</b><p>${MISSING_EL[m]}</p></div>`).join(""):"");
 // cards & stones
 const big=[["Sun","Sun"],["Moon","Moon"]];if(!S.noT)big.push(["Rising","ASC"]);
 const grp=[];big.forEach(([lab,n])=>{const g=grp.find(g=>g.s==P[n].sign);if(g)g.lab+=" & "+lab;else grp.push({lab,n,s:P[n].sign})});
 let cs="";grp.forEach(({lab,n})=>{const x=si(P[n].sign);const card=TAROT_SIGN[x];const cr=CRYSTAL_SIGN[x][0];
  cs+=`<div class="cst"><div class="csl">${lab} · ${SG[x]} ${P[n].sign}</div>`+tile(`t_${n}`,"TAROT",card,TAROT[card],"#c792ea",()=>tarotDrawer(card,`${card} is the Major Arcana card of ${SIGNS[x]}, the sign of your ${lab}.`))+tile(`c_${n}`,"CRYSTAL",cr,CRYSTAL[cr],"#7cc4ff",()=>crystalDrawer(cr,`${cr} is traditionally paired with ${SIGNS[x]}, the sign of your ${lab}. Also: ${CRYSTAL_SIGN[x].slice(1).join(", ")}.`))+`<div class="csc"><span class="sw" style="background:${COLOR_SIGN[x][1]}"></span>${COLOR_SIGN[x][0]}</div></div>`});
 $("soulcards").innerHTML=cs;
 // spirit numbers
 const N=S.num;const nmn=NG.nameNums(S.inp.name);const pr=NG.personal();let sn="";
 const lpv=N.lpRaw>9&&N.lpRaw!=N.lp?`${N.lpRaw}/${N.lp}`:`${N.lp}`;
 sn+=tile("n_lp","LIFE PATH",lpv,C.LP[N.lp].name,"#ffd166",()=>numberDrawer("LIFE PATH",lpv));
 if(nmn){sn+=tile("n_su","SOUL URGE",nmn.su,C.NUM[nmn.su],"#ff8fb3",()=>numberDrawer("SOUL URGE",nmn.su));
  const cnt=nmn.cnt,m=Math.max(...cnt.slice(1));const hp=[1,2,3,4,5,6,7,8,9].filter(i=>cnt[i]==m&&m>0);const miss=[1,2,3,4,5,6,7,8,9].filter(i=>!cnt[i]);
  sn+=tile("n_hp","HIDDEN PASSION",hp.join(" & "),hp.map(i=>C.LESSON[i]).join("; "),"#5fd3a0",()=>open("NUMEROLOGY · HIDDEN PASSION",`Hidden passion <span style="color:#5fd3a0">${hp.join(" & ")}</span>`,"#5fd3a0",sec("What it is","The number that repeats most in your full name: a talent and drive that keeps pulling at you.")+hp.map(i=>sec(`Number ${i}`,`${C.LESSON[i]}. ${C.NUM[i]}.`)).join("")));
  sn+=tile("n_kl","KARMIC LESSONS",miss.length?miss.join(", "):"none",miss.length?"Numbers missing from your name":"Every number appears in your name","#ff6b4a",()=>open("NUMEROLOGY · KARMIC LESSONS",`Karmic lessons <span style="color:#ff6b4a">${miss.join(", ")||"none"}</span>`,"#ff6b4a",sec("What they are","Numbers missing from your full birth name: qualities this life asks you to develop on purpose.")+(miss.length?miss.map(i=>sec(`Lesson ${i}`,C.LESSON[i])).join(""):sec("None","Every number appears in the name: no karmic lessons."))))}
 const kdh=[N.lpRaw,N.bdayRaw,...(nmn?[...nmn.exC,...nmn.suC,...nmn.peC]:[])].filter(x=>C.KD[x]);const kdu=[...new Set(kdh)];
 if(kdu.length)sn+=tile("n_kd","KARMIC DEBT",kdu.map(k=>C.KD[k].code).join(" · "),kdu.map(k=>C.KD[k].title).join("; "),"#ff4f8b",()=>open("NUMEROLOGY · KARMIC DEBT",`Karmic debt <span style="color:#ff4f8b">${kdu.map(k=>C.KD[k].code).join(" · ")}</span>`,"#ff4f8b",sec("What it means","A lesson said to be carried in from before: a pattern that repeats until it's faced. It marks where the work is, not a punishment.")+kdu.map(k=>sec(`${C.KD[k].code} · ${C.KD[k].title}`,`${C.KD[k].what}<br><b>Shows up as:</b> ${C.KD[k].shows}<br><b>The way through:</b> ${C.KD[k].way}`,"#ff4f8b")).join("")));
 sn+=tile("n_py",`PERSONAL YEAR ${pr.Y}`,pr.py,C.PY[pr.py]||C.NUM[pr.py],"#7cc4ff",()=>numberDrawer(`PERSONAL YEAR ${pr.Y}`,pr.py));
 $("soulnums").innerHTML=sn;
}
// ---------------- click wiring (capture phase so it wins over older handlers) ----------------
document.addEventListener("click",e=>{const NG=window.NG;if(!NG||!NG.S())return;const t=e.target;
 let el;
 if((el=t.closest("[data-sk]"))){e.preventDefault();REG[el.dataset.sk]&&REG[el.dataset.sk]();return}
 if((el=t.closest("[data-ck]"))){chakraDrawer(el.dataset.ck);return}
 if((el=t.closest("#ngdrawer [data-asp]"))){aspectDrawer(+el.dataset.asp);return}
 if((el=t.closest("#ngdrawer [data-p]"))){planetDrawer(el.dataset.p);return}
 if((el=t.closest("#ngdrawer [data-wheel]"))){const n=el.dataset.wheel;close();NG.go("chart");NG.select(n);return}
 if((el=t.closest("#ptable tr[data-n]"))){e.stopPropagation();planetDrawer(el.dataset.n);return}
 if((el=t.closest("#asp tr[data-i]"))){e.stopPropagation();aspectDrawer(+el.dataset.i);return}
 if((el=t.closest("#focus .card[data-n]"))){planetDrawer(el.dataset.n);return}
 if((el=t.closest("#kpis .kpi[data-k]"))){const k=el.dataset.k;if(k.startsWith("p:"))planetDrawer(k.slice(2));else if(k=="lp"){const N=NG.S().num;numberDrawer("LIFE PATH",N.lpRaw>9&&N.lpRaw!=N.lp?`${N.lpRaw}/${N.lp}`:`${N.lp}`)}else if(k=="phase"){const S=NG.S(),ph=NG.C.PHASES[Math.floor(S.phase/45)];open("MOON PHASE AT BIRTH",ph[0],"#c3cbe0",sec("Your lunar type",esc(ph[2]))+sec("Angle",`${S.phase.toFixed(0)}° from the Sun to the Moon. It describes how you meet life's cycles.`))}return}
 if((el=t.closest("#core .nb, #namenums .nb"))){const l=el.querySelector(".l"),b=el.querySelector(".big");if(l&&b&&b.textContent.trim()!="—")numberDrawer(l.textContent.trim(),b.textContent.trim());return}
},true);
window.NGSoul={render,open,planet:planetDrawer,aspect:aspectDrawer};
})();
