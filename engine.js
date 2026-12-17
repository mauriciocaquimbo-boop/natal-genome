// Natal engine — depends on global Astronomy (astronomy-engine) and optional TABLES {jd0,step,bodies:{Chiron:[...],...}}
(function(root){
const A=root.Astronomy;const D2R=Math.PI/180,R2D=180/Math.PI;
const norm=x=>((x%360)+360)%360;
function jdOf(date){return date.getTime()/86400000+2440587.5}
function T(jd){return (jd-2451545)/36525}
function obliq(jd){const t=T(jd);const e0=23.43929111-(46.8150*t+0.00059*t*t-0.001813*t*t*t)/3600;const om=(125.04452-1934.136261*t)*D2R,L=(280.4665+36000.7698*t)*D2R,Lp=(218.3165+481267.8813*t)*D2R;
 const de=(9.20*Math.cos(om)+0.57*Math.cos(2*L)+0.10*Math.cos(2*Lp)-0.09*Math.cos(2*om))/3600;return e0+de}
function eclLon(body,date){if(body==="Sun")return A.SunPosition(date).elon;if(body==="Moon")return A.EclipticGeoMoon(date).lon;
 const v=A.GeoVector(body,date,true);return A.Ecliptic(v).elon}
function meanNode(jd){const t=T(jd);return norm(125.0445479-1934.1362891*t+0.0020754*t*t+t*t*t/467441-t*t*t*t/60616000)}
function meanLilith(jd){const t=T(jd);return norm(83.3532465+4069.0137287*t-0.01032*t*t-t*t*t/80053+t*t*t*t/18999000+180)}
function tableLon(name,jd){const tb=root.TABLES;if(!tb||!tb.bodies[name])return null;const i=(jd-tb.jd0)/tb.step;const k=Math.floor(i);const arr=tb.bodies[name];if(k<1||k>=arr.length-2)return null;
 const f=i-k;const p=[arr[k-1],arr[k],arr[k+1],arr[k+2]].map(x=>x/100);for(let j=1;j<4;j++){while(p[j]-p[j-1]>180)p[j]-=360;while(p[j]-p[j-1]<-180)p[j]+=360}
 // cubic lagrange through k-1..k+2
 const x=f;const L=p[0]*(-x*(x-1)*(x-2)/6)+p[1]*((x+1)*(x-1)*(x-2)/2)+p[2]*(-(x+1)*x*(x-2)/2)+p[3]*((x+1)*x*(x-1)/6);return norm(L)}
function lonAt(name,date){const jd=jdOf(date);
 if(["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"].includes(name))return eclLon(name,date);
 if(name==="North Node"){return tableLon("TrueNode",jd)??meanNode(jd)}
 if(name==="Lilith")return tableLon("Lilith",jd)??meanLilith(jd);
 return tableLon(name,jd)}
function speed(name,date){const a=lonAt(name,new Date(date.getTime()-43200000)),b=lonAt(name,new Date(date.getTime()+43200000));if(a==null||b==null)return 0;let d=b-a;if(d>180)d-=360;if(d<-180)d+=360;return d}
function declination(lon,lat,eps){return Math.asin(Math.sin(lat*D2R)*Math.cos(eps*D2R)+Math.cos(lat*D2R)*Math.sin(eps*D2R)*Math.sin(lon*D2R))*R2D}
function eclLat(name,date){if(name==="Sun")return 0;if(name==="Moon")return A.EclipticGeoMoon(date).lat;if(["Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"].includes(name))return A.Ecliptic(A.GeoVector(name,date,true)).elat;return 0}
// houses
function ascFrom(ramc,lat,eps){const r=ramc*D2R,e=eps*D2R,f=lat*D2R;return norm(Math.atan2(Math.cos(r),-(Math.sin(r)*Math.cos(e)+Math.tan(f)*Math.sin(e)))*R2D)}
function mcFrom(ramc,eps){const r=ramc*D2R,e=eps*D2R;let m=Math.atan2(Math.sin(r),Math.cos(r)*Math.cos(e))*R2D;return norm(m)}
function placidus(ramc,lat,eps){const e=eps*D2R,f=lat*D2R;const cusp=(offset,frac,above)=>{// iterative semi-arc
  let ra=norm(ramc+offset);for(let i=0;i<50;i++){const lon=norm(Math.atan2(Math.sin(ra*D2R),Math.cos(ra*D2R)*Math.cos(e))*R2D);const dec=Math.asin(Math.sin(e)*Math.sin(lon*D2R));const x=Math.tan(f)*Math.tan(dec);if(Math.abs(x)>=1)return null;
   const ad=Math.asin(x)*R2D;const sa=above?90+ad:90-ad;const nra=norm(above?ramc+frac*sa:ramc+180-frac*sa);// below horizon measured from IC
   if(Math.abs(((nra-ra+540)%360)-180)<1e-7){ra=nra;break}ra=nra}
  return norm(Math.atan2(Math.sin(ra*D2R),Math.cos(ra*D2R)*Math.cos(e))*R2D)};
 const mc=mcFrom(ramc,eps),asc=ascFrom(ramc,lat,eps);
 const c11=cusp(30,1/3,true),c12=cusp(60,2/3,true),c2=cusp(120,2/3,false),c3=cusp(150,1/3,false);
 if([c11,c12,c2,c3].some(x=>x==null))return null;
 const c=[asc,c2,c3,norm(mc+180),norm(c11+180),norm(c12+180),norm(asc+180),norm(c2+180),norm(c3+180),mc,c11,c12];return c}
function wholeSign(asc){const s=Math.floor(asc/30)*30;return Array.from({length:12},(_,i)=>norm(s+i*30))}
function equal(asc){return Array.from({length:12},(_,i)=>norm(asc+i*30))}
function houseOf(lon,c){for(let i=0;i<12;i++){const a=c[i],b=c[(i+1)%12];if(norm(lon-a)<norm(b-a))return i+1}return 1}
function chart(date,lat,lon,system="placidus"){const jd=jdOf(date),eps=obliq(jd);
 const gast=A.SiderealTime(date);const ramc=norm(gast*15+lon);
 const asc=ascFrom(ramc,lat,eps),mc=mcFrom(ramc,eps);
 // vertex: asc of co-latitude at ramc+180
 const vx=ascFrom(norm(ramc+180),90-lat,eps);
 let cusps=system==="placidus"?placidus(ramc,lat,eps):system==="whole"?wholeSign(asc):equal(asc);let used=system;if(!cusps){cusps=wholeSign(asc);used="whole"}
 const names=["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","North Node","Chiron","Lilith","Ceres","Pallas","Juno","Vesta"];
 const pos={};for(const n of names){const l=lonAt(n,date);if(l==null)continue;const la=eclLat(n,date);pos[n]={lon:l,speed:speed(n,date),dec:["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"].includes(n)?declination(l,la,eps):null};pos[n].retro=n!=="Lilith"&&pos[n].speed<0}
 const sunH=houseOf(pos.Sun.lon,cusps);const night=(()=>{const alt=norm(pos.Sun.lon-asc);return alt<180})();// sun between asc and dsc going ccw = below horizon
 const pof=night?norm(asc+pos.Sun.lon-pos.Moon.lon):norm(asc+pos.Moon.lon-pos.Sun.lon);
 pos["Part of Fortune"]={lon:pof,speed:1,dec:null};pos["Vertex"]={lon:vx,speed:1,dec:null};
 for(const n in pos){pos[n].house=houseOf(pos[n].lon,cusps)}
 return{jd,eps,ramc,asc,mc,cusps,system:used,pos,night,vertex:vx}}
root.NatalEngine={chart,lonAt,jdOf,norm,houseOf,speed,meanNode};
})(typeof window!=="undefined"?window:globalThis);
