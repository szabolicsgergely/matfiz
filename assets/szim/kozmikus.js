/* KG4 – Kozmikus sebességek (2026.12.16.): közös szimulációs modulok (bemutató + KG4 lecke)
   kozmikus  – EGY szimuláció az 1., 2. és 3. kozmikus sebességhez: ágyú/műhold a Föld körül (pálya, energiacsíkok,
               energiaszint-körök), „Nap-nézet” a 3. kozmikus sebességhez. cfg: {v, h, m, a, sl:[…], gombok:[…], nap}
   utszamito – a gravitáció munkája: a testet a diák vezeti (WASD vagy sugár/érintő irány), futó munkaszámláló, F–r grafikon
   kettos    – kettőscsillag a közös tömegközéppont körül (bónusz) */
'use strict';
(function(){const {C,fmt,sig,arrow,T,ln,svg,rd,vd}=SZ;
const MU=4.096e14,R=6.4e6,MUS=1.327e20,AU=1.496e11,G=6.67e-11;   /* a feladatsor adatai: g = 10 m/s², R = 6400 km, γM = gR² = 4,1·10¹⁴ m³/s² */
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻'};
const sci=(x,n=2)=>{if(!isFinite(x))return'–';if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x))+1e-9);if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return (x<0?'−':'')+fmt(Math.abs(m),n-1)+'·10'+String(e<0?'−'+(-e):e).split('').map(c=>SUP[c]||c).join('');};
const Qi=(x,y,t,c,o={})=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:o.s||17,c,a:o.a||'start',halo:1});
const kor=(x,y,r,fill,w=1.6)=>SZ.fx(`<circle cx="${x}" cy="${y}" r="${r}"/>`,fill,w);
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
const idoS=t=>t<5400?fmt(t/60,0)+' perc':t<2*86400?fmt(t/3600,1)+' óra':t<400*86400?fmt(t/86400,1)+' nap':fmt(t/3.156e7,1)+' év';
/* energiaszintek: egyenlő ΔE lépcsők, r_k = R/(1 − k/N) */
const szintek=(N=8)=>Array.from({length:N},(_,k)=>R/(1-k/N));
const hk=x=>x<=0?0:200*Math.pow(2000,x/1000)-200, kh=h=>h<=0?0:1000*Math.log((h+200)/200)/Math.log(2000);   /* magasság: 0 … ~400 000 km, log csúszka */

/* pálya-integrálás (sebesség-Verlet), r0 = (0, r), v irány: α (0 = vízszintes, 90 = függőleges) */
function palya(mu,Rb,r0,v0,al,maxR,tMax){let x=0,y=r0,vx=v0*Math.cos(al),vy=v0*Math.sin(al),t=0,sw=0,ph=Math.atan2(y,x);const P=[[x,y,0]];
 let r=Math.hypot(x,y),ax=-mu*x/r**3,ay=-mu*y/r**3,ki='kor';
 for(let i=0;i<200000;i++){const h=Math.min(0.004*r/Math.max(Math.hypot(vx,vy),1),0.01*Math.sqrt(r**3/mu));
  vx+=ax*h/2;vy+=ay*h/2;x+=vx*h;y+=vy*h;r=Math.hypot(x,y);ax=-mu*x/r**3;ay=-mu*y/r**3;vx+=ax*h/2;vy+=ay*h/2;t+=h;
  const p2=Math.atan2(y,x);let d=p2-ph;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;sw+=d;ph=p2;
  if(i%5===0)P.push([x,y,t]);
  if(r<Rb){P.push([x,y,t]);ki='becsapodik';break;}
  if(r>maxR){P.push([x,y,t]);ki='kimegy';break;}
  if(Math.abs(sw)>2*Math.PI+0.05){P.push([x,y,t]);ki='kor';break;}
  if(t>tMax){ki='ido';break;}}
 return {P,ki,t};}

SZ.reg('kozmikus',{cim:'Kozmikus sebességek',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const slAll={kv:['kv','sebesség (km/s)',0,20,0.05,c.v??7.9],kh:['kh','magasság',0,1000,1,Math.round(kh(c.h??300))],km:['km','tömeg (kg)',1,4,0.001,Math.log10(c.m??1000)],ka:['ka','irány a vízszinteshez',0,90,1,c.a??0]};
 const slk=c.sl||['kv','kh'];
 SZ.UI(el,c.cim||'Kozmikus sebességek – méretarányos rajz, légellenállás nélkül',slk.map(k=>slAll[k]),pre);
 const gb=c.gombok||['v1','v2','nap'];const GB={v1:'v = v₁',v2:'v = v₂',v3:'v = v₃',iss:'ISS · 400 km',gps:'GPS · 20 200 km',geo:'geostac.',hold:'Hold',fel:'felszín',nap:'Nap-nézet'};
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'kgo','▶ Lövés')}${gb.map(k=>gomb(pre,'kb_'+k,GB[k])).join('')}</div>`);
 let nap=!!c.nap,path=null,k=0,tPlay=0;
 const get=()=>({v:S2('kv')*1000,h:$('kh')?hk(S2('kh'))*1000:(c.h??300)*1000,m:$('km')?(x=>{const e=Math.pow(10,Math.floor(Math.log10(x))-1);return Math.round(x/e)*e;})(Math.pow(10,S2('km'))):(c.m??1000),al:($('ka')?S2('ka'):(c.a??0))*SZ.D});
 const lp=SZ.loop(dt=>{if(!path)return false;tPlay+=dt;const P=path.P,Ttot=P[P.length-1][2],rate=Ttot/(nap?9:6);const tt=tPlay*rate;while(k<P.length-1&&P[k+1][2]<=tt)k++;draw();if(k>=P.length-1)return false;});
 function szamol(){const {v,h,al}=get();
  if(!nap){const r0=R+h;const E=v*v/2-MU/r0,apo=E<0?Math.min(-MU/E,60*R):60*R;const maxR=Math.max(2.2*R,Math.min(apo*1.05,14*R),r0*1.4)*1.35;
   path=palya(MU,R,r0,v,al,E>=0?Math.max(maxR,6*R):apo*1.2+R,6e6);}
  else{const v2=Math.sqrt(2*MU/R),vinf=v>v2?Math.sqrt(v*v-v2*v2):0,vF=Math.sqrt(MUS/AU);path=vinf>0?palya(MUS,0.05*AU,AU,vF+vinf,0,7*AU,3.2e9):null;}
  k=0;tPlay=0;}
 function viewR(){const {v,h,al}=get();const r0=R+h,E=v*v/2-MU/r0;if(E>=0)return Math.max(6*R,r0*1.5);
  const a=-MU/(2*E),apo=Math.min(2*a-Math.min(r0,2*a),60*R);return Math.min(Math.max(2.1*R,Math.max(apo,r0)*1.15),Math.max(8*R,r0*1.5));}
 function draw(){const {v,h,m,al}=get(),r0=R+h,W=900,H=430;let s=SZ.DEFS;
  if($('kvo'))$('kvo').textContent=fmt(v/1000,2)+' km/s';if($('kho'))$('kho').textContent=h<1e7?fmt(h/1000,0)+' km':fmt(h/1e6,0)+' ezer km';
  if($('kmo'))$('kmo').textContent=m>=1000?fmt(m/1000,m%1000?1:0)+' t':fmt(m,0)+' kg';if($('kao'))$('kao').textContent=fmt(al/SZ.D,0)+'°';
  if(!nap){const vr=viewR(),cx=215,cy=215,sc=200/vr,Rp=R*sc;
   /* energiaszint-körök */
   szintek(8).forEach((rr,i)=>{if(i&&rr*sc<205)s+=`<circle cx="${cx}" cy="${cy}" r="${rr*sc}" fill="none" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 5" opacity=".6"/>`;});
   s+=kor(cx,cy,Rp,C.wf);if(Rp>26)s+=T(cx,cy+5,'Föld',{s:13});
   /* hegy + ágyú */
   const top=cy-r0*sc,hw=Math.max(6,Math.min(16,Rp*.12));s+=`<path d="M${cx-hw} ${cy-Rp+1} L${cx} ${Math.min(top,cy-Rp-8)} L${cx+hw} ${cy-Rp+1}Z" fill="${C.brf}" stroke="${C.br}" stroke-width="1.2"/>`;
   const ty=Math.min(top,cy-Rp-8);s+=`<rect x="${cx-4}" y="${ty-5}" width="14" height="6" fill="${C.ink}" transform="rotate(${-al/SZ.D} ${cx} ${ty-2})"/>`;
   if(path){let p='';const P=path.P;for(let i=0;i<=k;i++)p+=(i?'L':'M')+(cx+P[i][0]*sc).toFixed(1)+' '+(cy-P[i][1]*sc).toFixed(1);s+=`<path d="${p}" fill="none" stroke="${C.a}" stroke-width="2.2"/>`;
    const q=P[k];const qx=cx+q[0]*sc,qy=cy-q[1]*sc;if(qx>-20&&qx<450)s+=`<circle cx="${qx}" cy="${qy}" r="5.5" fill="${C.ink}"/>`;
    s+=T(12,418,'eltelt idő: '+idoS(q[2]),{s:14,a:'start',c:C.ink2});}
   else{const vx=Math.cos(al),vy=-Math.sin(al),L=24+40*Math.min(1,v/12000);s+=arrow(cx+6,ty-2,cx+6+vx*L,ty-2+vy*L,C.v,2.8)+Qi(cx+10+vx*L,ty-6+vy*L,'v',C.v);}
   s+=T(12,22,'szaggatott zöld körök: energiaszintek (egyenlő ΔE lépcsők)',{s:12,a:'start',c:C.g});
   /* energiacsíkok, 1 kg-ra (MJ/kg) */
   const em=v*v/2/1e6,eh=-MU/r0/1e6,eo=em+eh,X=520,Y0=205,scE=150/Math.max(64,em,Math.abs(eo));
   s+=T(640,34,'energia 1 kg-ra (MJ)',{s:14,w:700});s+=ln(X-10,Y0,X+260,Y0,C.ink,1.4)+T(X+266,Y0+5,'0',{s:12,a:'start'});
   const bar=(i,val,col,lab)=>{const x=X+i*90,hh=val*scE;s+=SZ.fx(`<rect x="${x}" y="${hh>=0?Y0-hh:Y0}" width="58" height="${Math.max(1,Math.abs(hh))}"/>`,col,1.2)+T(x+29,hh>=0?Y0-hh-8:Y0-hh+18,fmt(val,1),{s:14,w:700})+T(x+29,Y0+(hh<0?-10:18),lab,{s:13,c:C.ink2});};
   bar(0,em,C.vf,'mozgási');bar(1,eh,C.gf,'helyzeti');bar(2,eo,eo>=0?C.af:'#D6D5D1','összes');
   s+=T(640,412,eo>=0?'összes energia ≥ 0  →  kiszökik':'összes energia < 0  →  a Föld foglya',{s:15,w:700,c:eo>=0?C.a:C.ink});
   $('wf').innerHTML=svg(W,H,s);
   const g=MU/r0**2,v1=Math.sqrt(MU/r0),v2=v1*Math.SQRT2,Tk=2*Math.PI*r0/v1;
   const typ=!path?'–':path.ki==='becsapodik'?'becsapódik':path.ki==='kimegy'?(eo>=0?'elhagyja a Földet':'messzire elszáll'):Math.abs(v-v1)<40&&al===0?'körpálya':'ellipszis';
   $('wr').innerHTML=rd('térerősség itt',fmt(g,2)+' N/kg')+rd('körpályához (v₁)',fmt(v1/1000,2)+' km/s')+rd('szökéshez (v₂)',fmt(v2/1000,2)+' km/s')+rd('körpálya ideje',idoS(Tk))
    +(slk.includes('km')||c.mutatE?rd('gravitációs erő',sci(m*g)+' N')+rd('mozgási energia',sci(m*v*v/2)+' J')+rd('ΔE<sub>hely</sub> a felszínhez',sci(MU*m*(1/R-1/r0))+' J'):'')+rd('a pálya',typ);
   $('wv').innerHTML='';}
  else{/* Nap-nézet: a 3. kozmikus sebesség */
   const cx=250,cy=215,vr=6*AU,sc=205/vr,v2=Math.sqrt(2*MU/R),vinf=v>v2?Math.sqrt(v*v-v2*v2):0,vF=Math.sqrt(MUS/AU),vs=Math.SQRT2*vF,vn=Math.sqrt(vinf**2+v2**2);
   [[1,''],[1.52,'Mars'],[5.2,'Jupiter']].forEach(([a,n])=>{s+=`<circle cx="${cx}" cy="${cy}" r="${a*AU*sc}" fill="none" stroke="${C.hair}" stroke-width="1.2"/>`+(n?T(cx,cy+a*AU*sc+14,n,{s:12,c:C.ink2}):'');});
   s+=kor(cx,cy,12,C.of)+T(cx,cy+30,'Nap',{s:13});
   s+=`<circle cx="${cx}" cy="${cy-AU*sc}" r="5" fill="${C.w}"/>`+arrow(cx,cy-AU*sc,cx+46,cy-AU*sc,C.w,2.4)+Qi(cx+50,cy-AU*sc-6,'v',C.w,{s:15})+T(cx+58,cy-AU*sc-2,'F',{s:10,c:C.w,a:'start'})+T(cx-8,cy-AU*sc-8,'Föld',{s:12,a:'end'});
   if(path){let p='';const P=path.P;for(let i=0;i<=k;i++)p+=(i?'L':'M')+(cx+P[i][0]*sc).toFixed(1)+' '+(cy-P[i][1]*sc).toFixed(1);s+=`<path d="${p}" fill="none" stroke="${C.a}" stroke-width="2.2"/>`;const q=P[k];s+=`<circle cx="${cx+q[0]*sc}" cy="${cy-q[1]*sc}" r="4.5" fill="${C.ink}"/>`+T(12,418,'eltelt idő: '+idoS(q[2]),{s:14,a:'start',c:C.ink2});}
   s+=T(560,40,'A Föld 30 km/s-mal kering a Nap körül',{s:15,w:700,a:'start'})+T(560,66,'a Napból kiszökéshez kell: √2 · 29,8 = '+fmt(vs/1000,1)+' km/s',{s:14,a:'start'});
   s+=T(560,92,'a Föld vonzásából kiérve még kell: '+fmt((vs-vF)/1000,1)+' km/s',{s:14,a:'start'})+T(560,128,'indulás a felszínről: v = '+fmt(v/1000,2)+' km/s',{s:14,a:'start',c:C.v,w:700});
   s+=T(560,154,'a Föld vonzásából kiérve: √(v² − v₂²) = '+fmt(vinf/1000,1)+' km/s',{s:14,a:'start'})+T(560,180,'a Naphoz képest: 29,8 + '+fmt(vinf/1000,1)+' = '+fmt((vF+vinf)/1000,1)+' km/s',{s:14,a:'start'});
   s+=T(560,226,'energia: ½v² = ½v∞² + ½v₂²',{s:15,a:'start',f:'STIX Two Text,serif'})+T(560,252,'v₃ = √(v∞² + v₂²) = √(12,3² + 11,3²) ≈ 16,7 km/s',{s:15,a:'start',f:'STIX Two Text,serif'});
   const ok=vF+vinf>=vs;s+=T(560,300,vinf===0?'nem szökik ki a Föld vonzásából':ok?'elhagyja a Naprendszert':'a Nap foglya marad',{s:16,w:700,a:'start',c:ok?C.a:C.ink});
   $('wf').innerHTML=svg(W,H,s);
   $('wr').innerHTML=rd('indulási sebesség',fmt(v/1000,2)+' km/s')+rd('v∞ (Földtől távol)',fmt(vinf/1000,1)+' km/s')+rd('Naphoz képest',fmt((vF+vinf)/1000,1)+' km/s')+rd('kell (Napból)',fmt(vs/1000,1)+' km/s');
   $('wv').innerHTML=vd('Elhagyja a Naprendszert',ok,'igen','nem');}
  if($('kb_nap'))$('kb_nap').textContent=nap?'Föld-nézet':'Nap-nézet';}
 const re=()=>{path=null;lp.stop();draw();};
 slk.forEach(id=>$(id).addEventListener('input',re));
 $('kgo').onclick=()=>{szamol();lp.start();draw();};
 const setV=x=>{$('kv').value=(x/1000).toFixed(2);re();},setH=hh=>{if($('kh')){$('kh').value=Math.round(kh(hh));}re();};
 const r0f=()=>R+get().h,V3=Math.sqrt((Math.SQRT2-1)**2*MUS/AU+2*MU/R);
 const act={v1:()=>{if(nap){nap=false;}setV(Math.sqrt(MU/r0f()));},v2:()=>{if(nap)nap=false;setV(Math.sqrt(2*MU/r0f()));},v3:()=>{nap=true;setV(V3+5);},
  iss:()=>setH(400),gps:()=>setH(20200),geo:()=>setH(35900),hold:()=>setH(378000),fel:()=>setH(0),nap:()=>{nap=!nap;if(nap&&S2('kv')<11.4)$('kv').value=((V3+5)/1000).toFixed(2);re();}};
 gb.forEach(k=>{const b=$('kb_'+k);if(b)b.onclick=act[k];});
 draw();if(c.auto){szamol();lp.start();}return {stop(){lp.stop();}};}});

/* ---------- Útszámító: a gravitáció munkája két energiaszint között ---------- */
SZ.reg('utszamito',{cim:'Útszámító – a gravitáció munkája',mount(el,c={},opt={}){const pre=opt.pre||'';const {$}=SZ.ui$(pre);
 const m=c.m??1000;
 el.innerHTML=`<div class="szk"><button class="btn" type="button" id="${pre}umod">Vezérlés: WASD</button><button class="btn" type="button" id="${pre}uuj">Vissza A-ba</button><button class="btn" type="button" id="${pre}utor">Utak törlése</button><span id="${pre}upad" style="display:inline-flex;gap:6px;margin-left:auto"></span></div>
 <div class="plate" id="${pre}wf" tabindex="0" style="outline:none;touch-action:none"></div><p class="cap">Vezesd a ${m>=1000?fmt(m/1000,0)+' t':m+' kg'}-os testet A-ból B-be (W A S D billentyűk vagy a gombok)!</p>
 <div class="read" id="${pre}wr"></div><div class="verdict" id="${pre}wv"></div>`;
 let rad=false,pos,path,W=0,utak=[],nyom={};const A=[0,R],B=[2*R*Math.cos(20*SZ.D),2*R*Math.sin(20*SZ.D)];
 const reset=()=>{pos=[...A];path=[[...A]];W=0;};reset();
 const keys={w:0,a:0,s:0,d:0};
 const pad=()=>{const L=rad?{w:'↑ ki',s:'↓ be',a:'↺',d:'↻'}:{w:'W ↑',s:'S ↓',a:'A ←',d:'D →'};$('upad').innerHTML=`<button class="btn" data-k="a">${L.a}</button><button class="btn" data-k="w">${L.w}</button><button class="btn" data-k="s">${L.s}</button><button class="btn" data-k="d">${L.d}</button>`;
  $('upad').querySelectorAll('button').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();keys[k]=1;lp.start();},off=()=>{keys[k]=0;};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);});};
 const lp=SZ.loop(dt=>{const sp=0.9*R*dt;let dx=0,dy=0;const r=Math.hypot(pos[0],pos[1]),ux=pos[0]/r,uy=pos[1]/r;
  if(rad){const tr=(keys.w-keys.s),tt=(keys.a-keys.d);dx=(ux*tr-uy*tt)*sp;dy=(uy*tr+ux*tt)*sp;}else{dx=(keys.d-keys.a)*sp;dy=(keys.w-keys.s)*sp;}
  if(!dx&&!dy){draw();return Object.values(keys).some(Boolean);}
  let nx=pos[0]+dx,ny=pos[1]+dy;const nr=Math.hypot(nx,ny);if(nr<R){nx*=R/nr;ny*=R/nr;}if(nr>3.6*R){nx*=3.6*R/nr;ny*=3.6*R/nr;}
  /* a gravitáció munkája: F·Δs a szakasz felezőpontjában */
  const mx=(pos[0]+nx)/2,my=(pos[1]+ny)/2,mr=Math.hypot(mx,my),F=MU*m/mr**2;W+=-F*(mx/mr*(nx-pos[0])+my/mr*(ny-pos[1]));
  pos=[nx,ny];path.push([nx,ny]);if(Math.hypot(nx-B[0],ny-B[1])<0.06*R&&!nyom.kesz){nyom.kesz=1;utak.push({p:path.slice(),W});}
  draw();return true;});
 const kd=e=>{const map={w:'w',a:'a',s:'s',d:'d',arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};const k=map[e.key.toLowerCase()];if(!k)return;e.preventDefault();e.stopPropagation();keys[k]=1;lp.start();};
 const ku=e=>{const map={w:'w',a:'a',s:'s',d:'d',arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};const k=map[e.key.toLowerCase()];if(k){keys[k]=0;e.stopPropagation();}};
 el.addEventListener('keydown',kd);el.addEventListener('keyup',ku);
 function draw(){const cx=230,cy=200,sc=192/(3.7*R);let s=SZ.DEFS;
  szintek(8).forEach((rr,i)=>{if(rr<3.7*R)s+=`<circle cx="${cx}" cy="${cy}" r="${rr*sc}" fill="none" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 5" opacity=".65"/>`;});
  s+=kor(cx,cy,R*sc,C.wf)+T(cx,cy+5,'Föld',{s:13});
  const pl=(P,col,w)=>{let p='';P.forEach((q,i)=>p+=(i?'L':'M')+(cx+q[0]*sc).toFixed(1)+' '+(cy-q[1]*sc).toFixed(1));return `<path d="${p}" fill="none" stroke="${col}" stroke-width="${w}"/>`;};
  const UC=[C.v,C.p,C.o,C.tu,C.br];utak.slice(-5).forEach((u,i)=>s+=pl(u.p,UC[i%5],1.6));s+=pl(path,C.a,2.4);
  s+=`<circle cx="${cx+A[0]*sc}" cy="${cy-A[1]*sc}" r="4" fill="${C.ink}"/>`+T(cx+A[0]*sc-12,cy-A[1]*sc-6,'A',{s:16,w:700});
  s+=`<circle cx="${cx+B[0]*sc}" cy="${cy-B[1]*sc}" r="7" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`+T(cx+B[0]*sc+14,cy-B[1]*sc+5,'B',{s:16,w:700,a:'start'});
  const r=Math.hypot(pos[0],pos[1]),px=cx+pos[0]*sc,py=cy-pos[1]*sc;s+=SZ.fx(`<rect x="${px-7}" y="${py-5}" width="14" height="10"/>`,'#D6D5D1',1.3);
  const F=MU*m/r**2,L=Math.max(14,46*(R/r)**2);s+=arrow(px,py,px-pos[0]/r*L,py+pos[1]/r*L,C.a,2.8)+Qi(px-pos[0]/r*L+6,py+pos[1]/r*L+14,'F',C.a,{s:15});
  /* F–r grafikon, a bejárt sugártartomány alatti terület */
  const gx=500,gy=330,gw=360,gh=260,rx=x=>gx+(x/R-1)*gw/2.6,fy=f=>gy-f/(MU*m/R**2)*gh;
  for(let i=0;i<=13;i++)s+=ln(gx+i*gw/13,gy,gx+i*gw/13,gy-gh,C.hair,.8);for(let j=0;j<=10;j++)s+=ln(gx,gy-j*gh/10,gx+gw,gy-j*gh/10,C.hair,.8);
  const r1=R,r2=Math.min(r,3.6*R);let ar=`M${rx(r1)} ${gy}`;for(let q=0;q<=40;q++){const x=r1+(r2-r1)*q/40;ar+=`L${rx(x).toFixed(1)} ${fy(MU*m/x**2).toFixed(1)}`;}ar+=`L${rx(r2)} ${gy}Z`;
  if(r2>r1+1)s+=`<path d="${ar}" fill="${C.gf}" opacity=".7"/>`;
  let cu='';for(let q=0;q<=60;q++){const x=R+2.6*R*q/60;cu+=(q?'L':'M')+rx(x).toFixed(1)+' '+fy(MU*m/x**2).toFixed(1);}s+=`<path d="${cu}" fill="none" stroke="${C.a}" stroke-width="2.4"/>`;
  s+=ln(gx,gy,gx+gw+10,gy,C.ink,1.4)+ln(gx,gy,gx,gy-gh-10,C.ink,1.4);
  [1,2,3].forEach(q=>s+=T(rx(q*R),gy+18,q===1?'R':q+'R',{s:13,f:'STIX Two Text,serif',i:1}));s+=T(gx+gw+4,gy+18,'r',{s:15,f:'STIX Two Text,serif',i:1});
  s+=T(gx-6,fy(MU*m/R**2)+5,sci(MU*m/R**2,2)+' N',{s:12,a:'end'})+T(gx-6,fy(MU*m/R**2/4)+5,sci(MU*m/R**2/4,2)+' N',{s:12,a:'end'})+T(gx+4,gy-gh-14,'F (N)',{s:13,a:'start',f:'STIX Two Text,serif',i:1});
  s+=`<circle cx="${rx(r2)}" cy="${fy(MU*m/r2**2)}" r="4.5" fill="${C.ink}"/>`+T(gx+gw/2,gy+38,'zöld terület = a felemeléshez szükséges munka (R-től r-ig)',{s:12,c:C.g});
  $('wf').innerHTML=svg(900,400,s);
  const dE=MU*m*(1/R-1/r);
  $('wr').innerHTML=rd('távolság',fmt(r/R,2)+' R')+rd('gravitációs erő',sci(F)+' N')+rd('a gravitáció munkája',sci(W)+' J')+rd('a mi munkánk',sci(-W)+' J')+rd('ΔE<sub>hely</sub> (A-hoz)',sci(dE)+' J');
  $('wv').innerHTML=utak.length?'<span>Megtett utak A→B: '+utak.slice(-5).map((u,i)=>`<b style="border-color:${UC[i%5]}">${sci(-u.W,3)} J</b>`).join(' ')+' – mind ugyanannyi!</span>':'<span>B-ben (r = 2R): ΔE<sub>hely</sub> = γMm/(2R) = '+sci(MU*m/(2*R),2)+' J</span>';}
 $('umod').onclick=()=>{rad=!rad;$('umod').textContent='Vezérlés: '+(rad?'sugár / érintő':'WASD');pad();$('wf').focus();};
 $('uuj').onclick=()=>{reset();nyom={};draw();$('wf').focus();};$('utor').onclick=()=>{utak=[];reset();nyom={};draw();};
 $('wf').addEventListener('pointerdown',()=>$('wf').focus());
 if(c.rad){rad=true;$('umod').textContent='Vezérlés: sugár / érintő';}pad();draw();
 return {stop(){lp.stop();el.removeEventListener('keydown',kd);el.removeEventListener('keyup',ku);}};}});

/* ---------- Kettőscsillag (bónusz) ---------- */
SZ.reg('kettos',{cim:'Kettőscsillag',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 SZ.UI(el,'Két csillag a közös tömegközéppont körül (1 s = 1 év)',[['m1','m₁ (10³⁰ kg)',1,10,0.5,c.m1??2],['m2','m₂ (10³⁰ kg)',1,10,0.5,c.m2??6],['dd','távolság (10¹¹ m)',2,10,0.5,c.d??6]],pre);
 let fi=0;const lp=SZ.loop(dt=>{const d=S2('dd')*1e11,M=(S2('m1')+S2('m2'))*1e30,T_=2*Math.PI*Math.sqrt(d**3/(G*M));fi+=dt*3.156e7*2*Math.PI/T_;draw();});
 function draw(){const m1=S2('m1')*1e30,m2=S2('m2')*1e30,d=S2('dd')*1e11,M=m1+m2,r1=d*m2/M,r2=d*m1/M,om=Math.sqrt(G*M/d**3),T_=2*Math.PI/om,cx=260,cy=215,sc=190/(10e11*0.75);let s=SZ.DEFS;
  s+=`<circle cx="${cx}" cy="${cy}" r="${r1*sc}" fill="none" stroke="${C.o}" stroke-dasharray="5 4"/>`+`<circle cx="${cx}" cy="${cy}" r="${r2*sc}" fill="none" stroke="${C.v}" stroke-dasharray="5 4"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="3" fill="${C.ink}"/>`+T(cx,cy+18,'TKP',{s:12});
  s+=`<circle cx="${cx}" cy="${cy}" r="${1.496e11*sc}" fill="none" stroke="${C.hair}" stroke-width="1"/>`;
  const x1=cx+r1*sc*Math.cos(fi),y1=cy-r1*sc*Math.sin(fi),x2=cx-r2*sc*Math.cos(fi),y2=cy+r2*sc*Math.sin(fi);
  s+=kor(x1,y1,8+2*Math.cbrt(m1/1e30),C.of)+kor(x2,y2,8+2*Math.cbrt(m2/1e30),C.vf);s+=Qi(x1+14,y1-10,'m₁',C.ink,{s:15})+Qi(x2+14,y2-10,'m₂',C.ink,{s:15});
  s+=T(560,60,'r₁ = d·m₂/(m₁+m₂),  r₂ = d·m₁/(m₁+m₂)',{s:15,a:'start',f:'STIX Two Text,serif'})+T(560,92,'ω² = γ(m₁+m₂)/d³',{s:15,a:'start',f:'STIX Two Text,serif'})+T(560,124,'halvány kör: a Föld pályája (1 CsE)',{s:13,a:'start',c:C.ink2});
  $('wf').innerHTML=svg(900,430,s);$('m1o').textContent=fmt(S2('m1'),1);$('m2o').textContent=fmt(S2('m2'),1);$('ddo').textContent=fmt(S2('dd'),1);
  $('wr').innerHTML=rd('r₁',sci(r1)+' m')+rd('r₂',sci(r2)+' m')+rd('vonzóerő',sci(G*m1*m2/d**2)+' N')+rd('keringési idő',fmt(T_/3.156e7,2)+' év')+rd('v₁',fmt(om*r1/1000,1)+' km/s')+rd('v₂',fmt(om*r2/1000,1)+' km/s');
  $('wv').innerHTML='';}
 bind(['m1','m2','dd'],draw);lp.start();return {stop(){lp.stop();}};}});
})();
