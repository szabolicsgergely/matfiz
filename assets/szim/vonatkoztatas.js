/* Vonatkoztatási rendszerek – ugyanaz a mozgás két kamerával: a földhöz (inerciarendszer) és a gyorsuló/forgó testhez rögzítve.
   Modulok: 'busz' (fékező busz, csúszó táska), 'plato' (láda a platón kanyarban, felülnézet), 'forgato' (golyós forgató / kúpinga).
   Mindháromban: kamera-váltó, erők ki/be, lejátszás. */
'use strict';
(function(){const {C,fmt}=SZ;
const f1=x=>Math.round(x*10)/10;
function nyil(x1,y1,x2,y2,c,w=5,dash){const L=Math.hypot(x2-x1,y2-y1);if(L<4)return'';const ux=(x2-x1)/L,uy=(y2-y1)/L,hl=Math.min(20,L*.5),hw=7.5,bx=x2-ux*hl,by=y2-uy*hl;
 return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx+ux)}" y2="${f1(by+uy)}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/><path d="M${f1(x2)} ${f1(y2)}L${f1(bx-uy*hw)} ${f1(by+ux*hw)}L${f1(bx+uy*hw)} ${f1(by-ux*hw)}Z" fill="${c}"/>`;}
const Q=(x,y,b,sub,c,a='start')=>SZ.Q(x,y,b,sub,c,{s:30,a});
const alak=(d,fill)=>`<path d="${d}" fill="${fill}" transform="translate(2 1.5)"/><path d="${d}" fill="url(#rast)"/><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linejoin="round" filter="url(#ink)"/>`;
const rp=(x,y,w,h)=>`M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`;
/* közös vezérlősáv */
function sav(el,o){el.innerHTML=`<div class="szk"><button class="btn main" type="button" data-act="go">Indítás</button>
 <span class="szk-c">Kamera:</span><button class="btn" type="button" data-kam="fold">${o.k1}</button><button class="btn" type="button" data-kam="test">${o.k2}</button>
 <button class="btn" type="button" data-act="ero">Erők</button>${o.extra||''}</div>
 <div class="szk">${(o.sl||[]).map(([k,l,mn,mx,st,v])=>`<div class="sl"><label>${l}</label><input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output data-k="${k}o"></output></div>`).join('')}<span class="szk-ki" data-k="ki"></span></div>
 <div class="plate" data-k="rajz"></div><p class="cap" data-k="cap"></p>`;
 return k=>el.querySelector('[data-k="'+k+'"]');}
function gombok(el,P,rajz,ujra){const fr=()=>{el.querySelectorAll('[data-kam]').forEach(b=>b.classList.toggle('on',b.dataset.kam===P.kam));el.querySelector('[data-act=ero]').classList.toggle('on',P.ero);const v=el.querySelector('[data-act=sebesseg]');if(v)v.classList.toggle('on',P.seb);};
 el.querySelectorAll('[data-kam]').forEach(b=>b.onclick=()=>{P.kam=b.dataset.kam;fr();rajz();});
 el.querySelector('[data-act=ero]').onclick=()=>{P.ero=!P.ero;fr();rajz();};
 const v=el.querySelector('[data-act=sebesseg]');if(v)v.onclick=()=>{P.seb=!P.seb;fr();rajz();};
 el.querySelector('[data-act=go]').onclick=()=>ujra(true);fr();}
const csuszka=(g,P,k,fmtf,ujra)=>{const i=g(k);const fr=()=>{P[k]=+i.value;g(k+'o').textContent=fmtf(P[k]);};i.addEventListener('input',()=>{fr();ujra(false);});fr();};

/* vonatkoztatási pont: kis kereszt + x tengely + felirat */
const vpont=(x,y,t,fel)=>`<g><circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="#FFFFFF" stroke="${C.ink}" stroke-width="2"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2.5" fill="${C.ink}"/>${nyil(x,y,x+70,y,C.ink,2.5)}${SZ.T(x+74,y+6,'x',{s:20,i:1,a:'start',f:'STIX Two Text,serif'})}${SZ.T(x-12,fel?y-20:y+34,t,{s:17,c:C.ink2,w:700,a:'start',halo:1})}</g>`;
SZ.vpont=vpont;

/* ============ 1. Fékező platós autó, láda a platón ============ */
SZ.reg('fekezes',{cim:'Fékező platós autó – ki honnan nézi?',mount(el,c={},opt={}){
 const g=sav(el,{k1:'a földön állva',k2:'az autón ülve',extra:'<button class="btn" type="button" data-act="sebesseg">Sebességek</button>',sl:[['a','fékezés: <i>a</i>',1,8,0.5,c.a||5],['mu','tapadási <i>μ</i>',0,.8,.05,c.mu??.3]]});
 const P={kam:c.kamera||'fold',ero:!!c.erok,seb:true,a:5,mu:.3},gg=10;const v0=8,tpre=1,Lt=8,Lc=2.4,bl=.8,rel0=2.6;
 let S;const reset=()=>{S={t:0,xt:Lt,vt:v0,xg:Lt-Lc-rel0,vg:v0,kont:false,fek:false,vege:false,csusz:false};};
 /* xt: az autó eleje; a plató eleje (a fülke hátfala) xt-Lc; xg: a láda eleje */
 const lep=dt=>{if(S.vege)return;S.t+=dt;const fek=S.t>tpre&&S.vt>0;S.fek=fek;const at=fek?-P.a:0;S.vt=Math.max(0,S.vt+at*dt);S.xt+=S.vt*dt;
  if(!S.kont){const rel=S.vg-S.vt;let ag;
   if(rel>1e-6){ag=-P.mu*gg;S.csusz=true;}else if(fek&&P.a>P.mu*gg){ag=-P.mu*gg;S.csusz=true;}else{ag=at;S.csusz=false;}
   S.vg=Math.max(S.vt,S.vg+ag*dt);if(S.vg-S.vt<1e-6&&!(fek&&P.a>P.mu*gg))S.csusz=false;
   S.xg+=S.vg*dt;if(S.xg>=S.xt-Lc)S.kont=true;}
  if(S.kont){S.vg=S.vt;S.xg=S.xt-Lc;S.csusz=false;}
  if(S.vt===0&&S.vg<1e-6&&S.t>tpre+v0/P.a+.8)S.vege=true;};
 const rajz=()=>{const fold=P.kam==='fold',K=fold?36:66,z=K/36,X=x=>fold?40+x*K:700+(x-S.xt+Lt/2)*K,road=420;let h=SZ.DEFS;
  h+=`<rect x="0" y="${road}" width="1400" height="40" fill="${C.path}"/>`;for(let x=-60;x<100;x+=5){const sx=X(x);if(sx<-20||sx>1420)continue;h+=`<line x1="${f1(sx)}" y1="${road-170}" x2="${f1(sx)}" y2="${road}" stroke="${C.br}" stroke-width="5"/>${SZ.fx(`<circle cx="${f1(sx)}" cy="${road-180}" r="16"/>`,C.gf,1.5)}`;}
  for(let x=-60;x<100;x+=2){const sx=X(x);if(sx<-60||sx>1420)continue;h+=`<line x1="${f1(sx)}" y1="${road+20}" x2="${f1(sx+K)}" y2="${road+20}" stroke="#fff" stroke-width="4"/>`;}
  // vonatkoztatási pont
  h+=fold?vpont(X(2),road+44,'vonatkoztatási pont: az út'):'';
  // autó: plató + fülke
  const xr=X(S.xt-Lt),xp=X(S.xt-Lc),xf=X(S.xt),pl=road-70*z;
  h+=alak(rp(xr,pl,xp-xr,22),C.vf)+alak(`M${f1(xp)} ${pl+22}V${pl-70*z}H${f1(xf-40*z)}L${f1(xf)} ${pl-20*z}V${pl+22}Z`,C.wf);
  h+=`<rect x="${f1(xp+12*z)}" y="${pl-60*z}" width="${f1(xf-xp-60*z)}" height="${34*z}" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`;
  h+=`<line x1="${f1(xp)}" y1="${pl-70*z}" x2="${f1(xp)}" y2="${pl+22}" stroke="${C.ink}" stroke-width="6"/>`;
  h+=`<circle cx="${f1(xr+60*z)}" cy="${road-16*z}" r="${22*z}" fill="${C.ink2}"/><circle cx="${f1(xf-50*z)}" cy="${road-16*z}" r="${22*z}" fill="${C.ink2}"/>`;
  if(!fold)h+=vpont(xp+16,pl-70*z,'vonatkoztatási pont: az autó',1);
  // láda
  const gx=X(S.xg),gw=bl*K;h+=alak(rp(gx-gw,pl-gw,gw,gw),C.of);const gc=gx-gw/2,gy=pl-gw/2;
  if(P.seb){if(fold&&S.vt>.05)h+=nyil(xf-30,pl-120,xf-30+S.vt*14,pl-120,C.v,5)+Q(xf-30+S.vt*14+6,pl-128,'v','autó',C.v);
   const vg=fold?S.vg:S.vg-S.vt;if(Math.abs(vg)>.05)h+=nyil(gc,pl-110,gc+vg*14,pl-110,C.v,5)+Q(gc+vg*14+6,pl-118,'v','láda',C.v);
   if(fold&&S.fek)h+=nyil(xf-30,pl-170,xf-30-P.a*14,pl-170,C.a,5)+Q(xf-30-P.a*14-8,pl-178,'a','autó',C.a,'end');}
  if(P.ero){h+=nyil(gc,gy,gc,gy+100,C.g,5)+Q(gc+8,gy+104,'G','',C.g)+nyil(gc,gy,gc,gy-100,C.o,5)+Q(gc+8,gy-92,'F','ny',C.o);
   let Fs=0;if(S.fek&&!S.kont)Fs=S.csusz?P.mu*gg:P.a;
   if(Fs>0)h+=nyil(gc,pl-4,gc-Fs*18,pl-4,C.tu,5)+Q(gc-Fs*18-6,pl+24,'F','s',C.tu,'end');
   const fal=S.kont&&S.fek?P.a:0;if(fal>0)h+=nyil(gx,gy+10,gx-fal*18,gy+10,C.o,5)+Q(gx-fal*18-6,gy+40,'F','fal',C.o,'end');
   if(!fold&&S.fek)h+=nyil(gx,gy-16,gx+P.a*18,gy-16,C.ros,5,'10 6')+Q(gx+P.a*18+6,gy-22,'F','teh',C.ros);}
  g('cap').innerHTML=(fold?'Kamera a földön: inerciarendszer':'Kamera az autón: gyorsuló (fékező) rendszer')+' <span style="font-weight:400">· '+(S.vege?'Az autó megállt.':S.fek?(S.csusz?'Az autó fékez – a láda csúszik a platón.':S.kont?'Az autó fékez – a láda a fülkének támaszkodik.':'Az autó fékez – a láda tapad.'):S.t>0?'Az autó egyenletesen halad.':'Indítás')+'</span>';
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 520" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`a láda megcsúszik, ha <i>a</i> &gt; <i>μ g</i> = ${fmt(P.mu*gg,1)} m/s²`;};
 const L=SZ.loop(dt=>{lep(dt);rajz();if(S.vege)return false;});
 const ujra=ind=>{L.stop();reset();rajz();if(ind)L.start();};
 csuszka(g,P,'a',x=>fmt(x,1)+' m/s²',ujra);csuszka(g,P,'mu',x=>fmt(x,2),ujra);gombok(el,P,rajz,ujra);reset();rajz();
 return {stop(){L.stop();}};}});

/* ============ 2. Láda a platón, kanyarban (felülnézet) ============ */
SZ.reg('plato',{cim:'Láda a platón a kanyarban',mount(el,c={},opt={}){
 const g=sav(el,{k1:'a földről',k2:'a platóról',sl:[['v','sebesség',18,90,1,c.v||36],['mu','tapadási <i>μ</i>',.1,1,.05,c.mu||.4]]});
 const P={kam:c.kamera||'fold',ero:!!c.erok,v:36,mu:.4},R=c.r||40,gg=10,half=.6;
 let S;const reset=()=>{S={s:0,th:0,off:0,rog:false,vege:false,kezd:false};};
 const ad=()=>{const v=P.v/3.6,need=v*v/(gg*R);return{v,need,ok:need<=P.mu+1e-9,Rp:need<=P.mu?R:R*need/P.mu};};
 const lep=dt=>{const A=ad();S.kezd=true;S.s+=A.v*dt;S.th=S.s/R;
  if(!A.ok&&!S.rog){/* a láda R' sugarú érintő körön megy: távolsága O-tól */const ph=S.s/A.Rp,cx=R-A.Rp,x=cx+A.Rp*Math.cos(ph),y=A.Rp*Math.sin(ph);S.off=Math.hypot(x,y)-R;if(S.off>=half){S.off=half;S.rog=true;}}
  if(S.th>Math.PI/2*.92)S.vege=true;};
 const rajz=()=>{const A=ad(),fold=P.kam==='fold';let h=SZ.DEFS;const th=S.th;
  if(fold){const K=12,O={x:150,y:598},pt=(r,a)=>[O.x+r*K*Math.cos(a),O.y-r*K*Math.sin(a)];
   h+=`<path d="M${O.x+(R+4)*K} ${O.y}A${(R+4)*K} ${(R+4)*K} 0 0 0 ${O.x} ${O.y-(R+4)*K}L${O.x} ${O.y-(R-4)*K}A${(R-4)*K} ${(R-4)*K} 0 0 1 ${O.x+(R-4)*K} ${O.y}Z" fill="${C.path}"/>`;
   h+=vpont(O.x,O.y,'vonatkoztatási pont: az út (a kör középpontja)');
   for(let k=0;k<7;k++){const[x,y]=pt(R+6.5,k*Math.PI/12);h+=`${SZ.fx(`<circle cx="${f1(x)}" cy="${f1(y)}" r="13"/>`,C.gf,1.5)}`;}
   const[tx,ty]=pt(R,th),ang=-th/SZ.D;
   h+=`<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(ang)})">${alak(rp(-1.2*K,-3*K,2.4*K,6*K),C.vf)}${alak(rp(-1.2*K,-3*K,2.4*K,1.6*K),C.wf)}</g>`;
   // láda: off kifelé
   const[bx,by]=pt(R+S.off,th-1/R);h+=`<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${f1(ang)})">${alak(rp(-.6*K,-.6*K,1.2*K,1.2*K),C.of)}</g>`;
   if(P.ero){const ix=-Math.cos(th),iy=Math.sin(th),Fs=Math.min(A.need,P.mu)*gg*14;h+=nyil(bx,by,bx+ix*Fs,by+iy*Fs,C.tu,5)+Q(bx+ix*Fs-10,by+iy*Fs-12,'F','s',C.tu,'end');
    const vx=-Math.sin(th),vy=-Math.cos(th);h+=nyil(bx,by,bx+vx*120,by+vy*120,C.v,5)+Q(bx+vx*120+10,by+vy*120,'v','',C.v);}
   }
  else{const K=48,X0=840,Y0=330,O={x:X0-R*K,y:Y0},rot=(r,a)=>[O.x+r*K*Math.cos(a-th),O.y-r*K*Math.sin(a-th)];
   h+=`<line x1="${X0-4*K}" y1="0" x2="${X0-4*K}" y2="640" stroke="${C.path}" stroke-width="2"/>`;
   h+=`<rect x="${X0-4*K}" y="0" width="${8*K}" height="640" fill="${C.path}" opacity=".7"/>`;
   for(let k=-3;k<12;k++){const[x,y]=rot(R+6,k*Math.PI/40);if(y>-30&&y<670)h+=`${SZ.fx(`<circle cx="${f1(x)}" cy="${f1(y)}" r="24"/>`,C.gf,1.5)}`;}
   h+=alak(rp(X0-1.2*K,Y0-3*K,2.4*K,6*K),C.vf)+alak(rp(X0-1.2*K,Y0-3*K,2.4*K,1.6*K),C.wf);
   h+=vpont(X0-1.2*K+14,Y0+2.6*K,'vonatkoztatási pont: az autó');h+=`<line x1="${X0+1.2*K}" y1="${Y0-1.2*K}" x2="${X0+1.2*K}" y2="${Y0+3*K}" stroke="${C.ink}" stroke-width="6"/>`;
   const bx=X0+S.off*K,by=Y0+1*K;h+=alak(rp(bx-.6*K,by-.6*K,1.2*K,1.2*K),C.of);
   if(P.ero){const Fs=Math.min(A.need,P.mu)*gg*20,Fcf=A.v*A.v/(R+S.off)*20;
    h+=nyil(bx-.6*K,by,bx-.6*K-Fs,by,C.tu,5)+Q(bx-.6*K-Fs-6,by-14,'F','s',C.tu,'end');
    h+=nyil(bx+.6*K,by,bx+.6*K+Fcf,by,C.ros,5,'10 6')+Q(bx+.6*K+Fcf+6,by-14,'F','cf',C.ros);
    if(S.rog&&A.need>P.mu){const Ff=(A.need-P.mu)*gg*20;h+=nyil(X0+1.2*K,by+30,X0+1.2*K-Ff,by+30,C.o,5)+Q(X0+1.2*K-Ff-6,by+60,'F','fal',C.o,'end');}}
   h+=nyil(200,120,90,120,C.ink2,3)+SZ.T(210,128,'a kör középpontja',{s:20,a:'start',c:C.ink2});}
  g('cap').innerHTML=(fold?'Kamera a földön (felülnézet): inerciarendszer':'Kamera a platón: forgó rendszer')+' <span style="font-weight:400">· '+(!S.kezd?'Indítás':S.rog?'A láda kicsúszott a plató széléig.':A.ok?'A láda a platón marad.':'A láda csúszik a platón…')+'</span>';
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 640" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`<i>r</i> = ${R} m · szükséges <i>μ</i> = <i>v</i>²/(<i>g r</i>) = ${fmt(A.need,2)} ${A.ok?'≤':'&gt;'} ${fmt(P.mu,2)}`;};
 const L=SZ.loop(dt=>{lep(dt);rajz();if(S.vege)return false;});
 const ujra=ind=>{L.stop();reset();rajz();if(ind)L.start();};
 csuszka(g,P,'v',x=>x+' km/h',ujra);csuszka(g,P,'mu',x=>fmt(x,2),ujra);gombok(el,P,rajz,ujra);reset();rajz();
 return {stop(){L.stop();}};}});

/* ============ 3. Golyós forgató (kúpinga a tengelyen) ============ */
SZ.reg('forgato',{cim:'A golyós forgató',mount(el,c={},opt={}){
 const g=sav(el,{k1:'a teremből',k2:'a forgóval együtt forogva',extra:'<button class="btn" type="button" data-act="komp">Komponensek</button>',sl:[['w','szögsebesség <i>ω</i>',0,16,.1,c.w||10],['L','zsinórhossz <i>L</i>',.1,.5,.01,c.L||.2]]});
 const P={kam:c.kamera||'fold',ero:!!c.erok,w:10,L:.2},gg=9.81;let S={th:0,w:0,fel:false};
 const fi=w=>{const cs=gg/(w*w*P.L);return cs>=1||!isFinite(cs)?0:Math.acos(cs);};
 const rajz=()=>{const fold=P.kam==='fold',w=S.w,phi=fi(w),K=(160+260*(P.L-.1)/.4)/P.L,ax=700,py=110,r=P.L*Math.sin(phi),yb=py+P.L*Math.cos(phi)*K;let h=SZ.DEFS;
  const th=fold?S.th:0,depth=Math.sin(th),bx=ax+r*K*Math.cos(th),by=yb+r*K*.18*depth;
  if(!fold){for(let k=-12;k<12;k++){const x=((k*130-S.th*220)%(24*130)+24*130)%(24*130)-200;h+=`<rect x="${f1(x)}" y="70" width="46" height="460" fill="${C.path}" opacity=".7"/>`;}}
  h+=`<line x1="${ax}" y1="60" x2="${ax}" y2="560" stroke="${C.ink}" stroke-width="10"/><rect x="${ax-60}" y="556" width="120" height="22" fill="${C.ink2}"/><line x1="0" y1="578" x2="1400" y2="578" stroke="${C.ink}" stroke-width="2"/>`;
  h+=fold?vpont(260,578,'vonatkoztatási pont: a terem'):vpont(ax,470,'vonatkoztatási pont: a forgó tengelye');
  if(fold&&r>0)h+=`<ellipse cx="${ax}" cy="${f1(yb)}" rx="${f1(r*K)}" ry="${f1(r*K*.18)}" fill="none" stroke="${C.ink2}" stroke-width="2" stroke-dasharray="8 6"/>`;
  const behind=fold&&depth<0;const golyo=`<line x1="${ax}" y1="${py}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${C.ink}" stroke-width="3"/>${SZ.fx(`<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(22*(fold?1+.12*depth:1))}"/>`,C.rosf,2)}`;
  h+=`<circle cx="${ax}" cy="${py}" r="8" fill="${C.ink}"/>`;h+=behind?golyo:'';
  if(!behind)h+=golyo;
  if(P.ero){const F=.3*P.L*K/gg,Gl=gg*F,ux=(ax-bx),uy=(py-by),ul=Math.hypot(ux,uy)||1,Kl=gg/Math.cos(phi)*F;
   h+=nyil(bx,by,bx,by+Gl,C.g,5)+Q(bx+10,by+Gl,'G','',C.g);
   const kk=Kl/(P.L*K);h+=nyil(bx,by,bx+ux*kk,by+uy*kk,C.o,5)+Q(bx+ux*kk+(ux<0?10:-10),by+uy*kk,'K','',C.o,ux<0?'start':'end');if(P.komp)h+=nyil(bx,by,bx+ux*kk,by,C.o,2.5,'8 5')+nyil(bx,by,bx,by+uy*kk,C.o,2.5,'8 5')+SZ.T(bx+ux*kk,by+26,'K·sin φ',{s:20,c:C.o,a:'middle'})+SZ.T(bx+(ux<0?-10:10),by+uy*kk+6,'K·cos φ',{s:20,c:C.o,a:ux<0?'end':'start'});
   const Fh=w*w*r*F,dir=Math.sign(bx-ax)||1;
   if(fold){if(Fh>2)h+=nyil(bx,by+40,bx-dir*Fh*Math.abs(Math.cos(th)),by+40,C.a,4,'10 6')+Q(bx-dir*Fh*Math.abs(Math.cos(th))/2,by+80,'F','cp',C.a,'middle');}
   else if(Fh>2)h+=nyil(bx,by,bx+Fh,by,C.ros,5,'10 6')+Q(bx+Fh+8,by-8,'F','cf',C.ros);}
  const w0=Math.sqrt(gg/P.L);g('cap').innerHTML=(fold?'Kamera a teremben: inerciarendszer':'Kamera a forgóhoz rögzítve: forgó rendszer')+' <span style="font-weight:400">· '+(phi>0?`φ = ${fmt(phi/SZ.D,1)}° (cos φ = g/(ω²L))`:`ω < √(g/L) = ${fmt(w0,1)} 1/s: a golyó lent marad`+' · a forgás 4× lassítva')+'</span>';
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 630" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`küszöb: <i>ω</i><sub>0</sub> = √(<i>g</i>/<i>L</i>) = ${fmt(w0,2)} 1/s`;};
 const L=SZ.loop(dt=>{if(S.fel){S.w=Math.min(P.w,S.w+P.w*dt/4);if(S.w>=P.w)S.fel=false;}S.th+=S.w*dt*.25;rajz();});
 const ujra=ind=>{if(ind){S.w=0;S.fel=true;}else if(!S.fel)S.w=P.w;rajz();};
 const wmax=()=>Math.floor(Math.sqrt(3*gg/P.L)*10)/10;const wi=g('w');
 const korlat=()=>{wi.max=wmax();if(+wi.value>wmax())wi.value=wmax();P.w=+wi.value;g('wo').textContent=fmt(P.w,1)+' 1/s';};
 csuszka(g,P,'w',x=>fmt(x,1)+' 1/s',ujra);csuszka(g,P,'L',x=>fmt(x*100,0)+' cm',ujra);g('L').addEventListener('input',()=>{korlat();ujra(false);});korlat();gombok(el,P,rajz,ujra);
 el.querySelector('[data-act=go]').textContent='Felpörgetés';
 {const kb=el.querySelector('[data-act=komp]');kb.onclick=()=>{P.komp=!P.komp;kb.classList.toggle('on',P.komp);rajz();};}S.w=P.w;rajz();L.start();
 return {stop(){L.stop();}};}});
})();
