/* KG4 – Kozmikus sebességek (2026.12.16.): közös szimulációs modulok (bemutató + KG4 lecke)
   kozmikus  – Kilövés a Földről a Naprendszerbe: EGY szimuláció mind a négy problémához (Föld-közeli → Naprendszer nagyítás,
               erőtér, energiaszintek, színes tartományok a sebesség-csúszka alatt). cfg: {v, h, m, a, z, sl:[…], gombok:[…], nap}
   utszamito – a gravitáció munkája: a testet a diák vezeti (sugár/érintő irány), a megtett utak és energiájuk megmaradnak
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

/* ===== Kilövés a Földről a Naprendszerbe (2026.12.16. du., 2. változat) =====
   Egy szimuláció mind a négy problémához. A szonda mozgását a Naphoz rögzített rendszerben számoljuk (a Nap és a Föld vonzása),
   a pontokat a Föld középpontjához viszonyítva tároljuk.
   A Föld 1 CsE sugarú körön kering (ω = √(μ_N/CsE³)). A Hold vonzását elhanyagoljuk.
   Az indítás helye úgy van megválasztva, hogy a Földtől távol a szonda a Föld keringésének irányában haladjon
   (így a 3. kozmikus sebesség pontosan v₃ = √(v∞² + v₂²), v∞ = (√2 − 1)·v_F). Rajz: a Föld-közeli nézetben az ágyú
   mindig felül, a szonda jobbra indul; a Naprendszer-nézetben a Nap a középpont. */
const OM=Math.sqrt(MUS/AU**3),VF=Math.sqrt(MUS/AU),VINF3=(Math.SQRT2-1)*VF,RNAP=6.96e8,RHOLD=3.84e8,SOI=1.5e9;
const BOLYGOK=[[0.39,'Merkúr'],[0.72,'Vénusz'],[1,'Föld'],[1.52,'Mars'],[5.2,'Jupiter'],[9.54,'Szaturnusz'],[19.2,'Uránusz'],[30.1,'Neptunusz']];
const ZMIN=3.9,ZMAX=12.95; /* a látómező fél szélessége: 10^z m */
const NEZET=[['Ágyú közelről',4.3],['Föld közel',null],['Föld–Hold',8.72],['Naprendszer',12.72]];
const sstep=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
/* indítás: hely (φ) és sebességvektor; a pálya az óramutató járásával egyezően kerüli a Földet */
function indit(r0,v,al){const E=v*v/2-MU/r0,h=r0*v*Math.cos(al);let fi=-Math.PI/2;
 if(E>0){const e=Math.sqrt(1+2*E*h*h/MU**2),p=h*h/MU,c0=Math.max(-1,Math.min(1,(p/r0-1)/e)),th0=Math.acos(c0),thi=Math.acos(-1/e);fi=Math.PI/2+(thi-th0);}
 const rx=Math.cos(fi),ry=Math.sin(fi),tx=Math.sin(fi),ty=-Math.cos(fi);
 return {fi,x:r0*rx,y:r0*ry,vx:v*(Math.cos(al)*tx+Math.sin(al)*rx),vy:v*(Math.cos(al)*ty+Math.sin(al)*ry)};}
/* heliocentrikus gyorsulás (Nap + Föld), X, Y a Naptól */
function gyors(X,Y,t){const sx=AU*Math.cos(OM*t),sy=AU*Math.sin(OM*t),x=X-sx,y=Y-sy,r=Math.hypot(x,y),d=Math.hypot(X,Y);
 return [-MU*x/r**3-MUS*X/d**3,-MU*y/r**3-MUS*Y/d**3,r,d];}
/* RK4, változó lépésköz, heliocentrikus változókkal; a tárolt pont: [x, y, t] a Föld középpontjától */
function repul(r0,v,al){const s=indit(r0,v,al);let X=AU+s.x,Y=s.y,VX=s.vx,VY=VF+s.vy,t=0,swE=0,swS=0,phE=Math.atan2(s.y,s.x),phS=null;const P=[[s.x,s.y,0]];let ki='ido',tK=null;
 const f=(xx,yy,vvx,vvy,tt)=>{const g=gyors(xx,yy,tt);return [vvx,vvy,g[0],g[1]];};
 for(let i=0;i<150000;i++){const g0=gyors(X,Y,t),r=g0[2],d=g0[3];
  if(r<R-1){ki='becsapodik';break;}
  if(d>60*AU){ki='kiszokik';break;}
  const h=Math.min(0.012*Math.min(r**1.5/Math.sqrt(MU),d**1.5/Math.sqrt(MUS)),0.2+0.05*t);
  const k1=[VX,VY,g0[0],g0[1]],k2=f(X+k1[0]*h/2,Y+k1[1]*h/2,VX+k1[2]*h/2,VY+k1[3]*h/2,t+h/2),k3=f(X+k2[0]*h/2,Y+k2[1]*h/2,VX+k2[2]*h/2,VY+k2[3]*h/2,t+h/2),k4=f(X+k3[0]*h,Y+k3[1]*h,VX+k3[2]*h,VY+k3[3]*h,t+h);
  X+=h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);Y+=h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);VX+=h/6*(k1[2]+2*k2[2]+2*k3[2]+k4[2]);VY+=h/6*(k1[3]+2*k2[3]+2*k3[3]+k4[3]);t+=h;
  const x=X-AU*Math.cos(OM*t),y=Y-AU*Math.sin(OM*t);P.push([x,y,t]);
  const pe=Math.atan2(y,x);let dd=pe-phE;if(dd>Math.PI)dd-=2*Math.PI;if(dd<-Math.PI)dd+=2*Math.PI;swE+=dd;phE=pe;if(tK==null&&Math.abs(swE)>=2*Math.PI)tK=t-h*(Math.abs(swE)-2*Math.PI)/Math.max(1e-12,Math.abs(dd));
  const rr=Math.hypot(x,y);
  if(rr<SOI&&Math.abs(swE)>2*Math.PI+0.03){ki='kor';break;}
  if(rr>2*SOI){const ps=Math.atan2(Y,X);if(phS!==null){let q=ps-phS;if(q>Math.PI)q-=2*Math.PI;if(q<-Math.PI)q+=2*Math.PI;swS+=q;}phS=ps;
   if(Math.abs(swS)>2*Math.PI){ki='napkor';break;}}
  if(t>1.5e9){ki='ido';break;}}
 const Pc=P[P.length-1];if(ki==='becsapodik'){const k=R/Math.hypot(Pc[0],Pc[1]);P.push([Pc[0]*k,Pc[1]*k,Pc[2]]);}
 return {P,ki,fi:s.fi,T:ki==='kor'&&tK!=null?tK:P[P.length-1][2],E:(VX*VX+VY*VY)/2-MUS/Math.hypot(X,Y)};}
/* a sebesség-csúszka alatti tartományok (km/s), indítás r0 magasságból, α szögben */
function tartomanyok(r0,al){const v2=Math.sqrt(2*MU/r0),v1=Math.sqrt(MU/r0),v3=Math.sqrt(VINF3**2+v2*v2),c=Math.cos(al);let vc;
 if(r0<R*1.0002)vc=al<1e-6?v1:v2;else{const den=(r0*c/R)**2-1;vc=den<=0?v2:Math.min(v2,Math.sqrt(2*MU*(1/R-1/r0)/den));}
 return {vc,v1:al<1e-6?v1:null,v2,v3};}
const tipus=(v,tt)=>v<tt.vc-1e-6?'becsapódik':v<tt.v2?(tt.v1&&Math.abs(v-tt.v1)<Math.max(30,tt.v1*0.006)?'körpálya':'ellipszis – a Föld foglya'):v<tt.v3?'kiszökik a Földtől, de a Nap foglya marad':'elhagyja a Naprendszert';

/* 2026.12.17.: földgömb kontinensekkel (ortografikus vetület, a Mount Everest a korong tetején); a szárazföld: foldterkep.js */
let FOLDKEP=undefined;
function foldKep(){if(FOLDKEP!==undefined)return FOLDKEP;FOLDKEP=null;const F=window.FOLD_SZARAZ;if(!F)return null;
 const MW=720,MH=360,mc=document.createElement('canvas');mc.width=MW;mc.height=MH;const mg=mc.getContext('2d');mg.fillStyle='#000';
 const X=lo=>(lo+180)/360*MW,Y=la=>(90-la)/180*MH;
 for(const r of F){const pts=[];let prev=null,off=0;for(let k=0;k<r.length;k+=2){let lo=r[k];if(prev!=null){if(lo+off-prev>180)off-=360;else if(lo+off-prev<-180)off+=360;}lo+=off;prev=lo;pts.push([lo,r[k+1]]);}
  let mn=1e9,mx=-1e9;pts.forEach(p=>{mn=Math.min(mn,p[0]);mx=Math.max(mx,p[0]);});if(mx-mn>350){const a=pts[0][0],b=pts[pts.length-1][0];pts.push([b,-90],[a,-90]);}
  for(const sh of [-360,0,360]){mg.beginPath();pts.forEach((p,i)=>i?mg.lineTo(X(p[0]+sh),Y(p[1])):mg.moveTo(X(p[0]+sh),Y(p[1])));mg.closePath();mg.fill();}}
 const md=mg.getImageData(0,0,MW,MH).data;
 const N=420,cv=document.createElement('canvas');cv.width=N;cv.height=N;const g=cv.getContext('2d'),img=g.createImageData(N,N),d=img.data;
 const la0=(27.99-90)*Math.PI/180,lo0=86.93*Math.PI/180;
 const Fv=[Math.cos(la0)*Math.cos(lo0),Math.cos(la0)*Math.sin(lo0),Math.sin(la0)],Ev=[-Math.sin(lo0),Math.cos(lo0),0],Nv=[-Math.sin(la0)*Math.cos(lo0),-Math.sin(la0)*Math.sin(lo0),Math.cos(la0)];
 for(let py=0;py<N;py++)for(let px=0;px<N;px++){const x=(px+.5)/N*2-1,y=1-(py+.5)/N*2,q=x*x+y*y,i=(py*N+px)*4;if(q>1){d[i+3]=0;continue;}const z=Math.sqrt(1-q);
  const wx=x*Ev[0]+y*Nv[0]+z*Fv[0],wy=x*Ev[1]+y*Nv[1]+z*Fv[1],wz=x*Ev[2]+y*Nv[2]+z*Fv[2];
  const lo=Math.atan2(wy,wx),la=Math.asin(Math.max(-1,Math.min(1,wz)));const mx=Math.min(MW-1,Math.floor((lo/Math.PI+1)/2*MW)),my=Math.min(MH-1,Math.floor((0.5-la/Math.PI)*MH));
  const land=md[(my*MW+mx)*4+3]>128,sh=0.8+0.2*z;if(land){d[i]=0xBF*sh;d[i+1]=0xD9*sh;d[i+2]=0xA8*sh;}else{d[i]=0xC4*sh;d[i+1]=0xE0*sh;d[i+2]=0xEE*sh;}d[i+3]=255;}
 g.putImageData(img,0,0);FOLDKEP=cv.toDataURL('image/png');return FOLDKEP;}
SZ.foldKep=foldKep;
SZ.reg('kozmikus',{cim:'Kilövés a Földről a Naprendszerbe',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const vet=!!el.closest('.slide');
 const z0=c.z!=null?c.z:c.nap?NEZET.find(n=>n[0]==='Naprendszer')[1]:null;
 const slAll={kv:['kv','sebesség (km/s)',0,20,0.01,c.v??7.9],kh:['kh','magasság',0,1000,1,Math.round(kh(c.h??9))],km:['km','tömeg (kg)',1,4,0.001,Math.log10(c.m??1000)],ka:['ka','irány a vízszinteshez',0,90,1,c.a??0]};
 const slk=['kv','kh','ka','km'].filter(k=>k!=='km'||(c.sl||[]).includes('km')); /* 2026.12.16.: a magasság és a szög mindig állítható */
 SZ.UI(el,c.cim||'Kilövés a Földről – légellenállás nélkül, a Hold vonzása nélkül',slk.map(k=>slAll[k]).concat([['kz','nagyítás',ZMIN,ZMAX,0.01,z0??ZMIN]]),pre);
 const GB={v1:'v = v₁',v2:'v = v₂',v3:'v = v₃',iss:'ISS · 400 km',issa:'ISS-adatok',gps:'GPS · 20 200 km',geo:'geostac.',hold:'Hold',fel:'felszín'};const gb=(c.gombok||['v1','v2','v3']).filter(k=>GB[k]);
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'kgo','▶ Lövés')}${gomb(pre,'ktor','Pályák törlése')}<span class="szk-sep"></span>${NEZET.map((n,i)=>gomb(pre,'kn'+i,n[0])).join('')}<span class="szk-sep"></span>${gomb(pre,'kft','Erőtér')}${gomb(pre,'ken','Energiaszintek')}${gomb(pre,'kva','Sebesség, gyorsulás')}${gb.length?'<span class="szk-sep"></span>':''}${gb.map(k=>gomb(pre,'kb_'+k,GB[k])).join('')}</div>`);
 /* színes tartományok a sebesség-csúszka alatt */
 const SAV=[['be','becsapódik',C.af],['fo','a Föld foglya',C.vf],['na','a Nap foglya',C.gf],['ki','elhagyja a Naprendszert',C.of]];
 const lathato=new Set(c.savok||SAV.map(x=>x[0])); /* 2026.12.16.: a tartományok egyenként ki-be kapcsolhatók (cfg.savok: a kezdetben látható tartományok) */
 const kvRow=$('kv').closest('.sl');kvRow.insertAdjacentHTML('beforeend',`<div id="${pre}ksv" style="grid-column:2;position:relative;height:28px;margin-top:-6px"></div><div id="${pre}ksk" style="grid-column:2;display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:-4px">${SAV.map(([k,t,col])=>`<button type="button" id="${pre}ks_${k}" style="all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font:12px Arimo,Arial,sans-serif;color:#1C1C1C;padding:2px 0"><span style="width:14px;height:12px;border:1px solid #1C1C1C;background:${col}"></span>${t}</button>`).join('')}</div>`);
 SAV.forEach(([k])=>$('ks_'+k).addEventListener('click',()=>{lathato.has(k)?lathato.delete(k):lathato.add(k);savok();}));
 if(vet)$('wr').style.display='none';
 const st={ter:c.ter!==false,szint:c.szint!==false,va:!!c.va,path:null,regi:[],tPlay:0,fut:false};
 const get=()=>({v:S2('kv')*1000,h:$('kh')?hk(S2('kh'))*1000:(c.h??9)*1000,m:$('km')?(x=>{const e=Math.pow(10,Math.floor(Math.log10(x))-1);return Math.round(x/e)*e;})(Math.pow(10,S2('km'))):(c.m??1000),al:($('ka')?S2('ka'):(c.a??0))*SZ.D});
 const illeszt=()=>{const {h}=get();const r0=R+h;$('kz').value=Math.max(ZMIN,Math.min(ZMAX,Math.log10(Math.max(2.25*R,r0*1.35))));};
 if(z0==null)illeszt();
 const rate=()=>{const z=S2('kz'),V=Math.pow(10,z),w=sstep(9.3,10.6,z),lm=Math.log10(MU)*(1-w)+Math.log10(MUS)*w;return Math.max(10,Math.pow(V,1.5)/Math.pow(10,lm/2)/2.2);};
 /* 2026.12.16.: zárt (körül-/ellipszis-) pályán a golyó nem áll meg egy kör után, csak becsapódáskor vagy kiszökéskor */
 const lp=SZ.loop(dt=>{const p=st.path;if(!p)return false;st.tPlay+=dt*rate();if(p.ki!=='kor'&&st.tPlay>=p.T){st.tPlay=p.T;draw();return false;}draw();});
 const idx=(P,t)=>{let a=0,b=P.length-1;if(t>=P[b][2])return b;while(b-a>1){const m=(a+b)>>1;if(P[m][2]<=t)a=m;else b=m;}return a;};
 function savok(){const {h,al}=get(),tt=tartomanyok(R+h,al),mx=20000,f=v=>Math.max(0,Math.min(1,v/mx));
  const seg=(a,b,col,t)=>{if(b<=a||a>=mx)return'';const x1=f(a),x2=f(Math.min(b,mx));return `<div title="${t}" style="position:absolute;top:2px;bottom:2px;left:calc(10px + (100% - 20px)*${x1});width:calc((100% - 20px)*${x2-x1});background:${col};border:1px solid #1C1C1C;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:11px/24px Arimo,Arial,sans-serif;color:#1C1C1C;padding-left:4px">${t}</div>`;};
  const L=k=>lathato.has(k);let s=(L('be')?seg(0,tt.vc,C.af,'becsapódik'):'')+(L('fo')?seg(tt.vc,tt.v2,C.vf,'a Föld foglya'):'')+(L('na')?seg(tt.v2,tt.v3,C.gf,'a Nap foglya'):'')+(L('ki')?seg(tt.v3,mx,C.of,'elhagyja a Naprendszert'):'');
  SAV.forEach(([k])=>{$('ks_'+k).style.opacity=L(k)?1:.35;$('ks_'+k).firstChild.style.background=L(k)?SAV.find(x=>x[0]===k)[2]:'transparent';});
  if(tt.v1&&L('fo'))s+=`<div title="körpálya" style="position:absolute;top:-2px;bottom:-2px;left:calc(10px + (100% - 20px)*${f(tt.v1)} - 1.5px);width:3px;background:${C.v}"></div>`;
  $('ksv').innerHTML=s;}
 /* a rajz geometriája */
 const W=1000,H=520,CX=W/2,CY=H/2,HW=W/2-10;
 function draw(){const {v,h,m,al}=get(),r0=R+h,z=S2('kz'),V=Math.pow(10,z),sc=HW/V,w=sstep(9.3,10.6,z),tt=tartomanyok(r0,al);
  const p=st.path,zart=p&&p.ki==='kor',tn=p?(zart?st.tPlay%p.T:Math.min(st.tPlay,p.T)):0,fi=p?p.fi:indit(r0,v,al).fi,rho=(Math.PI/2-fi)*(1-w),cr=Math.cos(rho),sr=Math.sin(rho);
  const EX=t=>AU*Math.cos(OM*t),EY=t=>AU*Math.sin(OM*t);
  const kk=1-sstep(Math.log10(0.25*R),Math.log10(1.6*R),z),FX=kk*0.6*V,FY=kk*(r0-0.25*V); /* 2026.12.17.: közelről az ágyúra nézünk (vízszintes hajítás) */
  const D=(x,y,t)=>{const X=x+w*EX(t),Y=y+w*EY(t);return [CX+(X*cr-Y*sr-FX)*sc,CY-(X*sr+Y*cr-FY)*sc];};
  const Dinv=(sx,sy)=>{const X=(sx-CX)/sc+FX,Y=-(sy-CY)/sc+FY;return [X*cr+Y*sr,-X*sr+Y*cr];}; /* képernyő → (nem forgatott) rajzkoordináta */
  const [ex,ey]=D(0,0,tn),[nx,ny]=D(-EX(tn),-EY(tn),tn);   /* a Föld és a Nap helye a képen */
  const EXw=w*EX(tn),EYw=w*EY(tn),NXw=-(1-w)*EX(tn),NYw=-(1-w)*EY(tn);
  let s=SZ.DEFS+`<defs><clipPath id="${pre}kcl"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${pre}kcl)"><rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`;
  const korv=(x,y,r,attr)=>r>1.5&&r<40000&&Math.hypot(x-CX,y-CY)-r<W&&Math.hypot(x-CX,y-CY)+r>40?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" ${attr}/>`:'';
  /* energiaszintek: a Föld körül (közeli nézet), a Nap körül (Naprendszer-nézet) */
  if(st.szint){const oE=0.75*(1-w),oN=0.75*w;
   if(oE>0.04)szintek(8).forEach((rr,i)=>{if(i)s+=korv(ex,ey,rr*sc,`fill="none" stroke="${C.g}" stroke-width="1.3" stroke-dasharray="7 5" opacity="${oE}"`);});
   if(oN>0.04)for(let k=-3;k<8;k++){if(!k)continue;s+=korv(nx,ny,AU/(1-k/8)*sc,`fill="none" stroke="${C.g}" stroke-width="1.3" stroke-dasharray="7 5" opacity="${oN}"`);}}
  /* bolygópályák és a Hold pályája */
  if(w>0.05)BOLYGOK.forEach(([a,n])=>{const rr=a*AU*sc;if(rr<14)return;s+=korv(nx,ny,rr,`fill="none" stroke="#9A9B95" stroke-width="1.2" opacity="${w}"`);if(n!=='Föld'&&rr<HW*1.2)s+=T(nx,ny-rr-6,n,{s:13,c:C.ink2,halo:1});});
  {const rr=RHOLD*sc;if(rr>18&&rr<HW*3){s+=korv(ex,ey,rr,`fill="none" stroke="#9A9B95" stroke-width="1.2" stroke-dasharray="2 4"`);s+=`<circle cx="${ex+rr*0.7071}" cy="${ey-rr*0.7071}" r="${Math.max(3,1.737e6*sc)}" fill="#D6D5D1" stroke="${C.ink}"/>`+T(ex+rr*0.7071+10,ey-rr*0.7071+4,'Hold',{s:13,a:'start',c:C.ink2,halo:1});}}
  /* erőtér: jól látható nyilak, a vonzócentrum felé; hosszuk a térerősség logaritmusával nő */
  if(st.ter){const sp=48,pts=[];let lo=1e99,hi=-1e99;
   for(let x=sp/2;x<W;x+=sp)for(let y=sp/2;y<H;y+=sp){const [X,Y]=Dinv(x,y);const qx=X-EXw,qy=Y-EYw,rE=Math.hypot(qx,qy),nX=X-NXw,nY=Y-NYw,rN=Math.hypot(nX,nY);
    if(rE*sc<Math.max(R*sc,4)+14||rN*sc<Math.max(RNAP*sc,7)+14)continue;
    const gx=-MU*qx/rE**3-w*MUS*nX/rN**3,gy=-MU*qy/rE**3-w*MUS*nY/rN**3,g=Math.hypot(gx,gy),lg=Math.log10(g);lo=Math.min(lo,lg);hi=Math.max(hi,lg);pts.push([x,y,gx/g,gy/g,lg]);}
   pts.forEach(([x,y,ux,uy,lg])=>{const L=12+22*(hi>lo?(lg-lo)/(hi-lo):.5),dx=(ux*cr-uy*sr),dy=-(ux*sr+uy*cr);s+=arrow(x-dx*L/2,y-dy*L/2,x+dx*L/2,y+dy*L/2,C.af,2.2);});}
  /* a Nap */
  {const rn=Math.max(RNAP*sc,8);if(Math.hypot(nx-CX,ny-CY)<W+rn){s+=kor(nx,ny,rn,C.of);if(w>0.3)s+=T(nx,ny+rn+16,'Nap',{s:14,halo:1});}}
  /* a régi pályák halványan, az aktuális pirossal */
  const vonal=(P,n,attr)=>{let d='',lx=-1e9,ly=-1e9;for(let i=0;i<=n;i++){const [x,y]=D(P[i][0],P[i][1],P[i][2]);if(i<n&&Math.abs(x-lx)<1.2&&Math.abs(y-ly)<1.2)continue;
    if(Math.abs(x)>1e5||Math.abs(y)>1e5)continue;d+=(d?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);lx=x;ly=y;}return d?`<path d="${d}" fill="none" ${attr}/>`:'';};
  st.regi.forEach(q=>{s+=vonal(q.P,q.P.length-1,`stroke="${C.a}" stroke-width="1.6" opacity=".28"`);});
  /* a Föld, hegy és ágyú (felül) */
  const re=Math.max(R*sc,4);const fk=re>12&&re<3500?foldKep():null;if(re>=3500)s+=`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${re.toFixed(1)}" fill="#C9DDB0" stroke="${C.ink}" stroke-width="1.6"/>`;else if(fk)s+=`<image href="${fk}" x="${(ex-re).toFixed(1)}" y="${(ey-re).toFixed(1)}" width="${(2*re).toFixed(1)}" height="${(2*re).toFixed(1)}"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${re.toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`;else s+=kor(ex,ey,re,C.wf,re>12?1.6:1.2);if(re>30&&re<3500&&w<0.5)s+=T(ex,ey+5,'Föld',{s:14,halo:1});else if(re<=30)s+=T(ex+re+6,ey+16,'Föld',{s:13,a:'start',c:C.ink2,halo:1});
  if(re>40){const top=ey-re,hh=Math.max(h*sc,20),hw=Math.max(14,Math.min(Math.max(26,0.45*h*sc),re*.11));s+=`<path d="M${ex-hw} ${top+1} L${ex} ${top-hh} L${ex+hw} ${top+1}Z" fill="${C.brf}" stroke="${C.br}" stroke-width="1.2"/>`;
   s+=`<rect x="${ex-4}" y="${top-hh-6}" width="16" height="7" fill="${C.ink}" transform="rotate(${-al/SZ.D} ${ex} ${top-hh-2})"/>`;}
  if(p){const k=idx(p.P,tn);s+=vonal(p.P,zart&&st.tPlay>=p.T?p.P.length-1:k,`stroke="${C.a}" stroke-width="2.6"`);const [qx,qy]=D(p.P[k][0],p.P[k][1],p.P[k][2]);const bent=qx>-10&&qx<W+10&&qy>-10&&qy<H+10;
   if(bent&&st.va){const k2=Math.min(p.P.length-1,k+1),k1=k2-1,q1=p.P[k1],q2=p.P[k2],dtt=q2[2]-q1[2]||1,vx=(q2[0]-q1[0])/dtt,vy=(q2[1]-q1[1])/dtt,vv=Math.hypot(vx,vy)||1;
    const sx=(vx*cr-vy*sr)/vv,sy=-(vx*sr+vy*cr)/vv,Lv=30+50*Math.min(1,vv/12000);s+=arrow(qx,qy,qx+sx*Lv,qy+sy*Lv,C.v,3.4)+Qi(qx+sx*(Lv+14)-6,qy+sy*(Lv+14)+7,'v',C.v,{s:22});
    const rx=p.P[k][0],ry=p.P[k][1],rr=Math.hypot(rx,ry)||1,ga=MU/(rr*rr),ax=-(rx*cr-ry*sr)/rr,ay=(rx*sr+ry*cr)/rr,La=24+36*Math.sqrt(Math.min(1,ga/9.8));
    s+=arrow(qx,qy,qx+ax*La,qy+ay*La,C.a,3.4)+Qi(qx+ax*(La+14)-6,qy+ay*(La+14)+7,'a',C.a,{s:22});}
   if(bent)s+=`<circle cx="${qx}" cy="${qy}" r="6" fill="${C.ink}" stroke="#fff" stroke-width="1.5"/>`;}
  else if(re>40){const top=ey-re-Math.max(h*sc,20)-2,L=30+50*Math.min(1,v/16000);s+=arrow(ex+8,top,ex+8+Math.cos(al)*L,top-Math.sin(al)*L,C.v,3.2)+Qi(ex+14+Math.cos(al)*L,top-6-Math.sin(al)*L,'v',C.v,{s:20});}
  s+='</g>'+`<rect x="0.6" y="0.6" width="${W-1.2}" height="${H-1.2}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;
  /* feliratok: sebesség, kimenet, idő, látómező */
  const ty=tipus(v,tt),kesz=p&&(zart?st.tPlay>=p.T:tn>=p.T);
  s+=T(14,34,'v = '+fmt(v/1000,2)+' km/s',{s:24,a:'start',c:C.v,w:700,halo:1,f:'STIX Two Text,serif'});
  if(p)s+=T(14,62,(kesz?'':'… ')+ty,{s:19,a:'start',w:700,halo:1,c:ty==='becsapódik'?C.a:C.ink});
  if(p)s+=T(14,H-14,'eltelt idő: '+idoS(zart?st.tPlay:tn),{s:15,a:'start',c:C.ink2,halo:1});
  const L=2*V;s+=T(W-14,H-14,'a kép szélessége: '+(L<3e9?fmt(L/1000,0)+' km':fmt(L/AU,L<3*AU?2:0)+' CsE'),{s:14,a:'end',c:C.ink2,halo:1});
  if(st.szint)s+=T(W-14,26,'zöld szaggatott: energiaszintek',{s:13,a:'end',c:C.g,halo:1});
  $('wf').innerHTML=svg(W,H,s);
  if($('kvo'))$('kvo').textContent=fmt(v/1000,2)+' km/s';if($('kho'))$('kho').textContent=h<1e7?fmt(h/1000,0)+' km':fmt(h/1e6,0)+' ezer km';
  if($('kmo'))$('kmo').textContent=m>=1000?fmt(m/1000,m%1000?1:0)+' t':fmt(m,0)+' kg';if($('kao'))$('kao').textContent=fmt(al/SZ.D,0)+'°';
  $('kzo').textContent=V*2<3e9?fmt(V*2/1000,0)+' km':fmt(V*2/AU,1)+' CsE';
  const g=MU/r0**2,v1=Math.sqrt(MU/r0),v2=v1*Math.SQRT2,Tk=2*Math.PI*r0/v1,vinf=v>v2?Math.sqrt(v*v-v2*v2):0;
  $('wr').innerHTML=rd('térerősség itt',fmt(g,2)+' N/kg')+rd('körpályához (v₁)',fmt(v1/1000,2)+' km/s')+rd('szökéshez (v₂)',fmt(v2/1000,2)+' km/s')+rd('körpálya ideje',idoS(Tk))
   +(slk.includes('km')||c.mutatE?rd('gravitációs erő',sci(m*g)+' N')+rd('mozgási energia',sci(m*v*v/2)+' J')+rd('ΔE<sub>hely</sub> a felszínhez',sci(MU*m*(1/R-1/r0))+' J'):'')
   +(vinf?rd('a Föld vonzásából kiérve',fmt(vinf/1000,1)+' km/s')+rd('a Naphoz képest',fmt((VF+vinf)/1000,1)+' km/s'):'')+rd('a pálya',ty);
  $('wv').innerHTML='';
  $('kft').classList.toggle('on',st.ter);$('ken').classList.toggle('on',st.szint);$('kva').classList.toggle('on',st.va);}
 /* nagyítás animálva (mindkét ablak maga animálja, a kattintás tükröződik) */
 let za=null;const zoomTo=b=>{const e=$('kz'),a=+e.value,t0=performance.now(),dur=1600;if(za)cancelAnimationFrame(za);
  const l=now=>{const u=Math.min(1,(now-t0)/dur),k=u<.5?2*u*u:1-2*(1-u)*(1-u);e.value=a+(b-a)*k;draw();if(u<1)za=requestAnimationFrame(l);else za=null;};za=requestAnimationFrame(l);};
 NEZET.forEach((n,i)=>{$('kn'+i).onclick=()=>{const {h}=get();zoomTo(n[1]??Math.max(ZMIN,Math.log10(Math.max(2.25*R,(R+h)*1.35))));};});
 const ujra=()=>{if(st.path&&st.tPlay>0){st.regi.push(st.path);if(st.regi.length>8)st.regi.shift();}st.path=null;st.tPlay=0;lp.stop();savok();draw();};
 ['kv','ka','km'].forEach(id=>{if($(id))$(id).addEventListener('input',ujra);});
 if($('kh'))$('kh').addEventListener('input',()=>{st.regi=[];ujra();const {h}=get();if(Math.log10((R+h)*1.25)>S2('kz'))illeszt();draw();});
 $('kz').addEventListener('input',draw);
 $('kgo').onclick=()=>{const {v,h,al}=get();if(st.path&&st.tPlay>0){st.regi.push(st.path);if(st.regi.length>8)st.regi.shift();}st.path=repul(R+h,v,al);st.tPlay=0;lp.start();draw();};
 $('ktor').onclick=()=>{st.regi=[];draw();};
 $('kft').onclick=()=>{st.ter=!st.ter;draw();};$('kva').onclick=()=>{st.va=!st.va;draw();};$('ken').onclick=()=>{st.szint=!st.szint;draw();};
 const setV=x=>{$('kv').value=(x/1000).toFixed(2);ujra();},setH=hh=>{if($('kh')){$('kh').value=Math.round(kh(hh));st.regi=[];illeszt();}ujra();};
 const r0f=()=>R+get().h;
 const act={v1:()=>setV(Math.ceil(Math.sqrt(MU/r0f())/10)*10),v2:()=>setV(Math.sqrt(2*MU/r0f())+5),v3:()=>setV(Math.sqrt(VINF3**2+2*MU/r0f())+5),
  iss:()=>setH(400),issa:()=>{if($('kh')){$('kh').step='any';$('kh').value=kh(400);st.regi=[];illeszt();}if($('ka'))$('ka').value=0;setV(Math.round(Math.sqrt(MU/r0f())/10)*10);$('kgo').onclick();},gps:()=>setH(20200),geo:()=>setH(36200),hold:()=>setH(378000),fel:()=>setH(0)};
 gb.forEach(k=>{const b=$('kb_'+k);if(b)b.onclick=act[k];});
 savok();draw();if(c.auto)$('kgo').onclick();return {stop(){lp.stop();if(za)cancelAnimationFrame(za);}};}});

/* ---------- Útszámító: a gravitáció munkája két energiaszint között (2026.12.16. du., 2. változat) ----------
   A KG3 erőtér-szimulációjára épül: erőtér-nyilak, energiaszintek, F–r grafikon newtonban. Vezérlés csak sugár/érintő
   irányban (W/S: kifelé/befelé, A/D: körív mentén, vagy a gombok). A test helye két rejtett csúszkában van ('input'
   eseménnyel), így a bemutató előadói nézete és a vetítő ablak együtt mozog. A „Vissza A-ba” után az addigi út halványan
   megmarad, mellette az odajutáshoz szükséges energia. */
SZ.reg('utszamito',{cim:'Útszámító – a gravitáció munkája',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 /* módok (cfg.mod): 'ut' (alap) – a testet a diák vezeti, a grafikonon a zöld terület és az mgh-téglalap;
    'lepcso' – az emelés lépésekre bontva: minden lépésben a két végpont közti γMm/(rᵢ·rᵢ₊₁) erővel számolunk (a téglalapok összege mindig ugyanannyi);
    'vegtelen' – mennyi munka kell a végtelenig? (F–r és ΔE–r grafikon, táblázat, nullszint a felszínen / a végtelenben) */
 const vet=!!el.closest('.slide'),mod=c.mod||'ut';
 const sl=(id,t,a,b,s,v)=>`<div class="sl"><label for="${pre}${id}">${t}</label><input type="range" id="${pre}${id}" min="${a}" max="${b}" step="${s}" value="${v}"><output id="${pre}${id}o"></output></div>`;
 const fel=mod==='ut'?`<div class="szk"><button class="btn" type="button" id="${pre}uuj">Vissza A-ba</button><button class="btn" type="button" id="${pre}utor">Utak törlése</button><span class="szk-sep"></span><span id="${pre}upad" style="display:inline-flex;gap:6px"></span></div>`
  :mod==='vegtelen'?`<div class="szk"><button class="btn" type="button" id="${pre}unull">Nullszint: a felszínen</button></div>`:'';
 const cap={ut:'Vezesd a testet A-ból B-be! W / S: kifelé / befelé, A / D: körív mentén (vagy a gombok, nyomva tartva).',
  lepcso:'Az emelés lépésekben: minden lépésben a két végpont közti γMm/(rᵢ·rᵢ₊₁) erővel számolunk.',
  vegtelen:'Mennyi munka kell, hogy a testet egyre messzebb vigyük?'}[mod];
 el.innerHTML=`${fel}<div class="plate" id="${pre}wf" tabindex="0" style="outline:none;touch-action:none"></div><p class="cap">${cap}</p>
 ${sl('um','tömeg',100,5000,100,c.m??1000)}
 ${mod==='vegtelen'?sl('ur','távolság',0,3,0.01,c.lr??0.3):sl('ub',mod==='lepcso'?'meddig emeljük':'B távolsága',1.5,3.5,0.1,c.rb??2)}
 ${mod==='lepcso'?sl('un','lépések száma',1,10,1,c.n??1):''}
 <input type="range" id="${pre}ux" min="-4" max="4" step="any" value="0" hidden><input type="range" id="${pre}uy" min="-4" max="4" step="any" value="1" hidden>
 <div class="read" id="${pre}wr"></div><div class="verdict" id="${pre}wv"></div>`;
 if(vet)$('wr').style.display='none';
 const RM=3.6,BA=25*SZ.D;let path=[[0,1]],Wg=0,utak=[],null0=false;
 const m=()=>S2('um'),rB=()=>mod==='vegtelen'?Math.pow(10,S2('ur')):S2('ub'),B=()=>[rB()*Math.cos(BA),rB()*Math.sin(BA)];
 /* a gravitáció munkája egy szakaszon (R egységben adott pontok): −∫F·ds, a felezőpontban */
 const szakasz=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,mr=Math.hypot(mx,my),F=MU*m()/(mr*R)**2;return -F*R*(mx/mr*(b[0]-a[0])+my/mr*(b[1]-a[1]));};
 const pos=()=>[S2('ux'),S2('uy')];
 const keys={w:0,a:0,s:0,d:0};
 const pad=()=>{$('upad').innerHTML=[['a','↺ körív'],['w','↑ kifelé'],['s','↓ befelé'],['d','körív ↻']].map(([k,t])=>`<button class="btn" type="button" data-k="${k}">${t}</button>`).join('');
  $('upad').querySelectorAll('button').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();keys[k]=1;lp.start();},off=()=>{keys[k]=0;};b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(t=>b.addEventListener(t,off));});};
 const allit=(x,y)=>{$('ux').value=x;$('uy').value=y;$('ux').dispatchEvent(new Event('input',{bubbles:true}));$('uy').dispatchEvent(new Event('input',{bubbles:true}));};
 const lp=SZ.loop(dt=>{const sp=0.9*dt,[x,y]=pos(),r=Math.hypot(x,y),ux=x/r,uy=y/r,tr=keys.w-keys.s,tt=keys.a-keys.d;
  if(!tr&&!tt)return Object.values(keys).some(Boolean);
  let nx,ny;if(tt&&!tr){const fi=Math.atan2(y,x)+tt*sp/r;nx=r*Math.cos(fi);ny=r*Math.sin(fi);}else{nx=x+ux*tr*sp-uy*tt*sp;ny=y+uy*tr*sp+ux*tt*sp;}
  const nr=Math.hypot(nx,ny);if(nr<1){nx/=nr;ny/=nr;}if(nr>RM){nx*=RM/nr;ny*=RM/nr;}allit(nx,ny);return true;});
 /* mindkét ablakban: a hely változásakor az út és a munka frissül */
 let ujY=false;const lep=()=>{const p=pos(),q=path[path.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])<1e-9)return;Wg+=szakasz(q,p);path.push(p);draw();};
 $('ux').addEventListener('input',()=>{ujY=true;});$('uy').addEventListener('input',()=>{if(ujY){ujY=false;lep();}});
 const KM={w:'w',a:'a',s:'s',d:'d',arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};
 const kd=e=>{if(mod!=='ut')return;const k=KM[(e.key||'').toLowerCase()];if(!k)return;e.preventDefault();e.stopPropagation();keys[k]=1;lp.start();};
 const ku=e=>{const k=KM[(e.key||'').toLowerCase()];if(k&&mod==='ut'){keys[k]=0;e.stopPropagation();}};
 el.addEventListener('keydown',kd);el.addEventListener('keyup',ku);
 const W=1000,H=500,PW=500,cx=250,cy=262,sc=232/3.75; /* bal: erőtér (R egységben) · jobb: F–r grafikon */
 const pl=(P,attr)=>{let p='';P.forEach((q,i)=>p+=(i?'L':'M')+(cx+q[0]*sc).toFixed(1)+' '+(cy-q[1]*sc).toFixed(1));return `<path d="${p}" fill="none" ${attr}/>`;};
 const Q=(x,y,t,o={})=>T(x,y,t,Object.assign({s:16,f:'STIX Two Text,serif',halo:1},o));
 /* F–r grafikon (közös): x: 1 … rmax (R egységben), y: 0 … mg; 10 sor (0,1 mg) – a négyzetek megszámolhatók */
 function grafF(gx,gy,gw,gh,rmax,F1,oszl){const rx=q=>gx+(q-1)/(rmax-1)*gw,fy=f=>gy-f/F1*gh;let s='';
  for(let i=0;i<=oszl;i++)s+=ln(gx+i*gw/oszl,gy,gx+i*gw/oszl,gy-gh,C.hair,.8);for(let j=0;j<=10;j++)s+=ln(gx,gy-j*gh/10,gx+gw,gy-j*gh/10,C.hair,.8);
  return {rx,fy,s,gorbe(){let cu='';for(let q=0;q<=120;q++){const xx=1+(rmax-1)*Math.pow(q/120,1.6);cu+=(q?'L':'M')+rx(xx).toFixed(1)+' '+fy(F1/xx/xx).toFixed(1);}return `<path d="${cu}" fill="none" stroke="${C.a}" stroke-width="2.8"/>`;},
   terulet(r2,op=.75){if(r2<=1.001)return '';let ar=`M${rx(1)} ${gy}`;for(let q=0;q<=80;q++){const xx=1+(r2-1)*q/80;ar+=`L${rx(xx).toFixed(1)} ${fy(F1/xx/xx).toFixed(1)}`;}return `<path d="${ar}L${rx(r2)} ${gy}Z" fill="${C.gf}" opacity="${op}"/>`;},
   tengely(jel){let t=ln(gx,gy,gx+gw+10,gy,C.ink,1.4)+ln(gx,gy,gx,gy-gh-14,C.ink,1.4);jel.forEach(q=>t+=ln(rx(q),gy,rx(q),gy+5,C.ink,1)+Q(rx(q),gy+22,q===1?'R':q+'R',{s:15,i:1}));
    t+=Q(gx+gw+6,gy+22,'r',{s:17,i:1});[[1,'mg'],[0.25,'']].forEach(([k])=>t+=ln(gx-5,fy(F1*k),gx,fy(F1*k),C.ink,1)+T(gx-8,fy(F1*k)+5,sci(F1*k,2)+' N',{s:13,a:'end'}));
    return t+Q(gx+6,gy-gh-20,'F (N)',{a:'start',i:1});}};}
 function terPanel(s,gyuruk){szintek(8).forEach((rr,i)=>{if(!gyuruk&&i&&rr/R<3.9)s.v+=`<circle cx="${cx}" cy="${cy}" r="${rr/R*sc}" fill="none" stroke="${C.g}" stroke-width="1.4" stroke-dasharray="7 5" opacity=".8"/>`;});
  const sp=38;for(let gx=12+sp/2;gx<PW;gx+=sp)for(let gy=sp/2;gy<H;gy+=sp){const X=(gx-cx)/sc,Y=(cy-gy)/sc,rr=Math.hypot(X,Y);if(rr<1.25)continue;const L=Math.min(30,10+26/(rr*rr)),ux=-X/rr,uy=Y/rr;s.v+=arrow(gx-ux*L/2,gy-uy*L/2,gx+ux*L/2,gy+uy*L/2,C.af,2.2);}
  s.v+=kor(cx,cy,sc,C.wf)+T(cx,cy+5,'Föld',{s:14});}
 function draw(){const mm=m(),F1=MU*mm/R**2,mgR=F1*R;const s={v:SZ.DEFS+`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`};
  $('umo').textContent=mm>=1000?fmt(mm/1000,1)+' t':fmt(mm,0)+' kg';
  if(mod==='vegtelen')return drawV(s,mm,F1,mgR);
  $('ubo').textContent=fmt(rB(),1)+' R';
  if(mod==='lepcso')return drawL(s,mm,F1,mgR);
  const [x,y]=pos(),r=Math.hypot(x,y);terPanel(s,false);
  /* korábbi utak halványan, mellettük a szükséges energia */
  utak.forEach(u=>{s.v+=pl(u.p,`stroke="${C.v}" stroke-width="2" opacity=".35"`);const e=u.p[u.p.length-1];s.v+=T(cx+e[0]*sc+8,cy-e[1]*sc-8,sci(-u.W,2)+' J',{s:16,a:'start',c:C.v,halo:1,w:700,f:'STIX Two Text,serif'});});
  s.v+=pl(path,`stroke="${C.v}" stroke-width="3"`);
  const b=B();s.v+=`<circle cx="${cx}" cy="${cy-sc}" r="5" fill="${C.ink}"/>`+T(cx-10,cy-sc-8,'A',{s:20,w:700,a:'end',halo:1});
  s.v+=`<circle cx="${cx+b[0]*sc}" cy="${cy-b[1]*sc}" r="9" fill="none" stroke="${C.ink}" stroke-width="2"/>`+T(cx+b[0]*sc+14,cy-b[1]*sc+6,'B',{s:20,w:700,a:'start',halo:1});
  /* a test és a rá ható erő */
  const px=cx+x*sc,py=cy-y*sc,L=26+40/(r*r);s.v+=arrow(px,py,px-x/r*L,py+y/r*L,C.a,3.6)+SZ.fx(`<rect x="${px-9}" y="${py-7}" width="18" height="14"/>`,'#D6D5D1',1.4);
  s.v+=T(px+14,py+(y>0?-14:24),sci(-Wg,2)+' J',{s:19,a:'start',c:C.v,w:700,halo:1,f:'STIX Two Text,serif'});
  s.v+=ln(PW+10,8,PW+10,H-8,C.hair,1);
  /* F–r grafikon: a bejárt sugártartomány alatti terület; szaggatott téglalap: mgh (mintha az erő végig mg lenne) */
  const g=grafF(PW+80,H-70,W-PW-110,H-150,RM,F1,13);s.v+=g.s;const r2=Math.min(r,RM);s.v+=g.terulet(r2);
  if(c.mgh!==false&&r2>1.02)s.v+=`<rect x="${g.rx(1)}" y="${g.fy(F1)}" width="${g.rx(r2)-g.rx(1)}" height="${g.fy(0)-g.fy(F1)}" fill="none" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="6 4"/>`+Q(g.rx(r2)-6,g.fy(F1)+20,'mgh',{a:'end',i:1,c:C.ink2});
  s.v+=g.gorbe()+g.tengely([1,2,3]);
  s.v+=ln(g.rx(rB()),H-70,g.rx(rB()),H-70-(H-150),C.ink2,1.2,'5 4')+T(g.rx(rB())+4,H-70-(H-150)+14,'B',{s:15,w:700,a:'start'});
  const Fr=F1/r2/r2;s.v+=`<circle cx="${g.rx(r2)}" cy="${g.fy(Fr)}" r="6" fill="${C.ink}"/>`+Q(g.rx(r2)+10,g.fy(Fr)+(Fr>0.7*F1?26:-10),'F = '+sci(Fr,2)+' N',{a:'start',c:C.a,w:700});
  s.v+=T(PW+80+(W-PW-110)/2,H-22,'zöld terület = a felemeléshez szükséges munka (R-től r-ig)',{s:14,c:C.g});
  $('wf').innerHTML=svg(W,H,s.v);
  const dE=MU*mm*(1/R-1/(r*R));
  $('wr').innerHTML=rd('távolság',fmt(r,2)+' R')+rd('gravitációs erő',sci(MU*mm/(r*R)**2)+' N')+rd('a mi munkánk eddig',sci(-Wg)+' J')+rd('ΔE<sub>hely</sub> (A-hoz képest)',sci(dE)+' J')+rd('mgh-val számolva',sci(mm*10*(r-1)*R)+' J');
  const vege=Math.hypot(x-b[0],y-b[1])<0.07;
  $('wv').innerHTML=vege?'<span>B-ben vagy: a szükséges energia <b>'+sci(-Wg,2)+' J</b>. Menj vissza A-ba, és próbálj másik utat!</span>':'';}
 /* lépcsős közelítés: R = r₀ < r₁ < … < rₙ = r, egyenlő lépésekben; a téglalap magassága γMm/(rᵢ·rᵢ₊₁) – a két végponti erő közé esik */
 function drawL(s,mm,F1,mgR){const n=S2('un'),rb=rB(),rr=Array.from({length:n+1},(_,i)=>1+(rb-1)*i/n);$('uno').textContent=n;
  terPanel(s,true);rr.forEach((q,i)=>{if(i)s.v+=`<circle cx="${cx}" cy="${cy}" r="${q*sc}" fill="none" stroke="${C.g}" stroke-width="1.6" stroke-dasharray="${i===n?'':'6 5'}"/>`;});
  s.v+=ln(cx,cy-sc,cx,cy-rb*sc,C.v,3);rr.forEach(q=>s.v+=`<circle cx="${cx}" cy="${cy-q*sc}" r="4.5" fill="${C.v}"/>`);
  s.v+=Q(cx+8,cy-sc+18,'R',{a:'start',i:1})+Q(cx+8,cy-rb*sc-6,'r',{a:'start',i:1,w:700});
  s.v+=ln(PW+10,8,PW+10,H-8,C.hair,1);
  const g=grafF(PW+80,H-70,W-PW-110,H-150,RM,F1,13);s.v+=g.s+g.terulet(rb,.35);let Sum=0;
  for(let i=0;i<n;i++){const a=rr[i],b=rr[i+1],Fi=F1/(a*b);Sum+=Fi*(b-a)*R;
   s.v+=`<rect x="${g.rx(a)}" y="${g.fy(Fi)}" width="${g.rx(b)-g.rx(a)}" height="${g.fy(0)-g.fy(Fi)}" fill="${C.gf}" fill-opacity=".8" stroke="${C.g}" stroke-width="1.8"/>`;}
  s.v+=g.gorbe()+g.tengely([1,2,3]);
  if(n===1)s.v+=Q(g.rx(rb)+8,g.fy(F1/rb)+5,'γMm/(R·r)',{a:'start',i:1,c:C.g,w:700});
  else if(n<=4){const a=rr[0],b=rr[1];s.v+=Q(g.rx(b)+8,g.fy(F1/(a*b))+5,'γMm/(r₀r₁)',{a:'start',i:1,c:C.g,w:700});}
  s.v+=Q(W-40,150,'a téglalapok összege:',{a:'end',c:C.g,w:700,s:19})+Q(W-40,176,sci(Sum,3)+' J',{a:'end',c:C.g,w:700,s:19});
  s.v+=Q(W-40,214,'γMm(1/R − 1/r) =',{a:'end',s:19,i:1})+Q(W-40,240,sci(MU*mm/R*(1-1/rb),3)+' J',{a:'end',s:19});
  $('wf').innerHTML=svg(W,H,s.v);
  $('wr').innerHTML=rd('lépések',n)+rd('Σ téglalap',sci(Sum)+' J')+rd('γMm(1/R − 1/r)',sci(MU*mm/R*(1-1/rb))+' J');$('wv').innerHTML='';}
 /* a végtelenig: bal F–r (R … 12R), jobb ΔE–r, a nullszint a felszínen vagy a végtelenben */
 function drawV(s,mm,F1,mgR){const r=rB(),RX=12;$('uro').textContent=(r<10?fmt(r,1):fmt(r,0))+' R';
  const g=grafF(80,H-70,370,H-150,RX,F1,11);s.v+=g.s+g.terulet(Math.min(r,RX))+g.gorbe()+g.tengely([1,2,4,6,8,10]);
  if(r>RX)s.v+=arrow(g.rx(RX)-30,H-90,g.rx(RX)+18,H-90,C.g,3)+Q(g.rx(RX)+20,H-98,'…',{a:'start',c:C.g,w:700});
  /* táblázat a bal grafikon üres jobb felső részén */
  const sor=[[2,'2R'],[10,'10R'],[100,'100R'],[1000,'1000R']];let ty=86;s.v+=Q(250,ty-26,'r',{a:'start',i:1,w:700})+Q(320,ty-26,'ΔE (J)',{a:'start',w:700});
  sor.forEach(([q,t])=>{const on=r>=q*0.995;s.v+=Q(250,ty,t,{a:'start',i:1,c:on?C.ink:C.hair})+Q(320,ty,on?sci(mgR*(1-1/q),3):'?',{a:'start',c:on?C.g:C.ink2,w:on?700:400});ty+=28;});
  s.v+=ln(500,8,500,H-8,C.hair,1);
  /* ΔE–r (vagy E_hely–r) grafikon */
  const hx=580,hy=H-70,hw=380,hh=H-150,ex=q=>hx+(q-1)/(RX-1)*hw,ey=E=>null0?hy-hh-(E/mgR)*hh*0.92:hy-(E/mgR)*hh*0.92; /* null0: E_hely ≤ 0, a 0 a grafikon tetején */
  for(let i=0;i<=11;i++)s.v+=ln(hx+i*hw/11,hy,hx+i*hw/11,hy-hh,C.hair,.8);
  const Ef=q=>null0?-mgR/q:mgR*(1-1/q);let cu='';for(let q=0;q<=120;q++){const xx=1+(RX-1)*Math.pow(q/120,1.6);cu+=(q?'L':'M')+ex(xx).toFixed(1)+' '+ey(Ef(xx)).toFixed(1);}
  const yA=null0?ey(0):ey(mgR);s.v+=ln(hx,yA,hx+hw,yA,C.ink2,1.4,'7 5')+Q(hx+hw,yA-8,null0?'0 (a végtelenben)':'mgR = '+sci(mgR,2)+' J',{a:'end',c:C.ink2});
  s.v+=`<path d="${cu}" fill="none" stroke="${C.g}" stroke-width="3"/>`;
  const y0=null0?ey(-mgR):hy;s.v+=ln(hx,hy,hx+hw+10,hy,C.ink,1.4)+ln(hx,hy,hx,hy-hh-14,C.ink,1.4);
  if(null0)s.v+=Q(hx-8,ey(-mgR)+5,'−mgR',{a:'end',i:1})+Q(hx-8,ey(0)+5,'0',{a:'end'})+Q(hx+6,hy-hh-24,'E',{a:'start',i:1})+T(hx+18,hy-hh-18,'hely',{s:12,a:'start'});
  else s.v+=Q(hx-8,hy+5,'0',{a:'end'})+Q(hx+6,hy-hh-24,'ΔE (J)',{a:'start',i:1});
  [1,2,4,6,8,10].forEach(q=>s.v+=ln(ex(q),hy,ex(q),hy+5,C.ink,1)+Q(ex(q),hy+22,q===1?'R':q+'R',{s:15,i:1}));s.v+=Q(hx+hw+6,hy+22,'r',{s:17,i:1});
  const rc=Math.min(r,RX),Ec=Ef(r);s.v+=`<circle cx="${ex(rc)}" cy="${ey(Ec)}" r="7" fill="${C.ink}"/>`+(r>RX?arrow(ex(RX)-24,ey(Ec)+22,ex(RX)+14,ey(Ec)+22,C.g,3):'');
  s.v+=Q(Math.min(ex(rc),hx+hw-170)+(r>RX?-10:12),ey(Ec)+90,(null0?'E = ':'ΔE = ')+sci(Ec,3)+' J',{a:'start',c:C.g,w:700});
  $('wf').innerHTML=svg(W,H,s.v);
  $('wr').innerHTML=rd('távolság',fmt(r,1)+' R')+rd('ΔE (a felszínhez képest)',sci(mgR*(1-1/r))+' J')+rd('E<sub>hely</sub> (0 a végtelenben)',sci(-mgR/r)+' J');$('wv').innerHTML='';}
 if(mod==='ut'){
  const vissza=()=>{if(path.length>1){utak.push({p:path.slice(),W:Wg});if(utak.length>10)utak.shift();}path=[[0,1]];Wg=0;$('ux').value=0;$('uy').value=1;draw();};
  $('uuj').onclick=()=>{vissza();$('wf').focus();};$('utor').onclick=()=>{utak=[];path=[[0,1]];Wg=0;$('ux').value=0;$('uy').value=1;draw();};
  ['um','ub'].forEach(id=>$(id).addEventListener('input',()=>{utak=[];path=[[0,1]];Wg=0;$('ux').value=0;$('uy').value=1;draw();}));
  $('wf').addEventListener('pointerdown',()=>$('wf').focus());pad();
 }else{(mod==='lepcso'?['um','ub','un']:['um','ur']).forEach(id=>$(id).addEventListener('input',draw));
  if(mod==='vegtelen')$('unull').onclick=()=>{null0=!null0;$('unull').textContent='Nullszint: '+(null0?'a végtelenben':'a felszínen');draw();};}
 draw();
 return {stop(){lp.stop();el.removeEventListener('keydown',kd);el.removeEventListener('keyup',ku);}};}});
/* ---------- Kettőscsillag (bónusz) ---------- */
SZ.reg('kettos',{cim:'Kettőscsillag',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 SZ.UI(el,'Két csillag a közös tömegközéppont körül (1 s = 1 év)',[['m1','m₁ (10³⁰ kg)',1,10,0.5,c.m1??2],['m2','m₂ (10³⁰ kg)',1,10,0.5,c.m2??6],['dd','távolság (10¹¹ m)',2,10,0.5,c.d??6]],pre);
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'kva','Sebesség, gyorsulás')}</div>`);let va=!!c.va;$('kva').onclick=()=>{va=!va;draw();};
 let fi=0;const lp=SZ.loop(dt=>{const d=S2('dd')*1e11,M=(S2('m1')+S2('m2'))*1e30,T_=2*Math.PI*Math.sqrt(d**3/(G*M));fi+=dt*3.156e7*2*Math.PI/T_;draw();});
 function draw(){const m1=S2('m1')*1e30,m2=S2('m2')*1e30,d=S2('dd')*1e11,M=m1+m2,r1=d*m2/M,r2=d*m1/M,om=Math.sqrt(G*M/d**3),T_=2*Math.PI/om,cx=260,cy=215,sc=190/(10e11*0.75);let s=SZ.DEFS;
  s+=`<circle cx="${cx}" cy="${cy}" r="${r1*sc}" fill="none" stroke="${C.o}" stroke-dasharray="5 4"/>`+`<circle cx="${cx}" cy="${cy}" r="${r2*sc}" fill="none" stroke="${C.v}" stroke-dasharray="5 4"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="3" fill="${C.ink}"/>`+T(cx,cy+18,'TKP',{s:12});
  s+=`<circle cx="${cx}" cy="${cy}" r="${1.496e11*sc}" fill="none" stroke="${C.hair}" stroke-width="1"/>`;
  const x1=cx+r1*sc*Math.cos(fi),y1=cy-r1*sc*Math.sin(fi),x2=cx-r2*sc*Math.cos(fi),y2=cy+r2*sc*Math.sin(fi);
  s+=kor(x1,y1,8+2*Math.cbrt(m1/1e30),C.of)+kor(x2,y2,8+2*Math.cbrt(m2/1e30),C.vf);s+=Qi(x1+14,y1-10,'m₁',C.ink,{s:15})+Qi(x2+14,y2-10,'m₂',C.ink,{s:15});
  if(va){const rm=Math.max(r1,r2),tx=-Math.sin(fi),ty=-Math.cos(fi);[[x1,y1,r1,1],[x2,y2,r2,-1]].forEach(([x,y,r,sg])=>{const L=18+52*r/rm;s+=arrow(x,y,x+sg*tx*L,y+sg*ty*L,C.v,3)+Qi(x+sg*tx*(L+12)-5,y+sg*ty*(L+12)+6,'v',C.v,{s:19});
   const ax=cx-x,ay=cy-y,al=Math.hypot(ax,ay)||1,La=Math.min(al-6,14+40*r/rm);if(La>4)s+=arrow(x,y,x+ax/al*La,y+ay/al*La,C.a,3)+Qi(x+ax/al*(La+12)-5,y+ay/al*(La+12)+6,'a',C.a,{s:19});});}
  s+=T(560,60,'r₁ = d·m₂/(m₁+m₂),  r₂ = d·m₁/(m₁+m₂)',{s:15,a:'start',f:'STIX Two Text,serif'})+T(560,92,'ω² = γ(m₁+m₂)/d³',{s:15,a:'start',f:'STIX Two Text,serif'})+T(560,124,'halvány kör: a Föld pályája (1 CsE)',{s:13,a:'start',c:C.ink2});
  $('wf').innerHTML=svg(900,430,s);$('m1o').textContent=fmt(S2('m1'),1);$('m2o').textContent=fmt(S2('m2'),1);$('ddo').textContent=fmt(S2('dd'),1);
  $('wr').innerHTML=rd('r₁',sci(r1)+' m')+rd('r₂',sci(r2)+' m')+rd('vonzóerő',sci(G*m1*m2/d**2)+' N')+rd('keringési idő',fmt(T_/3.156e7,2)+' év')+rd('v₁',fmt(om*r1/1000,1)+' km/s')+rd('v₂',fmt(om*r2/1000,1)+' km/s');
  $('wv').innerHTML='';$('kva').classList.toggle('on',va);}
 bind(['m1','m2','dd'],draw);lp.start();return {stop(){lp.stop();}};}});
})();
