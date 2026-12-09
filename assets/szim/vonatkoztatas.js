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
function sav(el,o){el.innerHTML=`<div class="szk"><button class="btn main" type="button" data-act="go">Indítás ▶</button>
 <span class="szk-c">Kamera:</span><button class="btn" type="button" data-kam="fold">${o.k1}</button><button class="btn" type="button" data-kam="test">${o.k2}</button>
 <button class="btn" type="button" data-act="ero">Erők</button>${o.extra||''}</div>
 <div class="szk">${(o.sl||[]).map(([k,l,mn,mx,st,v])=>`<div class="sl"><label>${l}</label><input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output data-k="${k}o"></output></div>`).join('')}<span class="szk-ki" data-k="ki"></span></div>
 <div class="plate" data-k="rajz"></div>`;
 return k=>el.querySelector('[data-k="'+k+'"]');}
function gombok(el,P,rajz,ujra){const fr=()=>{el.querySelectorAll('[data-kam]').forEach(b=>b.classList.toggle('on',b.dataset.kam===P.kam));el.querySelector('[data-act=ero]').classList.toggle('on',P.ero);const v=el.querySelector('[data-act=sebesseg]');if(v)v.classList.toggle('on',P.seb);};
 el.querySelectorAll('[data-kam]').forEach(b=>b.onclick=()=>{P.kam=b.dataset.kam;fr();rajz();});
 el.querySelector('[data-act=ero]').onclick=()=>{P.ero=!P.ero;fr();rajz();};
 const v=el.querySelector('[data-act=sebesseg]');if(v)v.onclick=()=>{P.seb=!P.seb;fr();rajz();};
 el.querySelector('[data-act=go]').onclick=()=>ujra(true);fr();}
const csuszka=(g,P,k,fmtf,ujra)=>{const i=g(k);const fr=()=>{P[k]=+i.value;g(k+'o').textContent=fmtf(P[k]);};i.addEventListener('input',()=>{fr();ujra(false);});fr();};

/* ============ 1. Fékező busz, csúszó táska ============ */
SZ.reg('busz',{cim:'Fékező busz – ki honnan nézi?',mount(el,c={},opt={}){
 const g=sav(el,{k1:'a földön állva',k2:'a buszban ülve',extra:'<button class="btn" type="button" data-act="sebesseg">Sebességek</button>',sl:[['a','fékezés: <i>a</i>',2,8,0.5,c.a||4]]});
 const P={kam:c.kamera||'fold',ero:!!c.erok,seb:true,a:4};const v0=8,tpre=1,Lb=10,K=36,bag=.7,rel0=3.2,m=1;
 let S;const reset=()=>{S={t:0,xb:Lb,vb:v0,xg:Lb-rel0,vg:v0,kont:false,fek:false,vege:false};};
 const lep=dt=>{if(S.vege)return;S.t+=dt;const fek=S.t>tpre&&S.vb>0;S.fek=fek;const ab=fek?-P.a:0;S.vb=Math.max(0,S.vb+ab*dt);S.xb+=S.vb*dt;
  if(!S.kont){S.xg+=S.vg*dt;if(S.xg>=S.xb-.15){S.kont=true;S.xg=S.xb-.15;}}if(S.kont){S.vg=S.vb;S.xg=S.xb-.15;}
  if(S.vb===0&&S.kont&&S.t>tpre+v0/P.a+.8)S.vege=true;};
 const rajz=()=>{const fold=P.kam==='fold',X=x=>fold?40+x*K:700+(x-S.xb+Lb/2)*K,road=430;let h=SZ.DEFS;
  // út és oszlopok
  h+=`<rect x="0" y="${road}" width="1400" height="40" fill="${C.path}"/>`;for(let x=-40;x<80;x+=5){const sx=X(x);if(sx<-20||sx>1420)continue;h+=`<line x1="${f1(sx)}" y1="${road-180}" x2="${f1(sx)}" y2="${road}" stroke="${C.br}" stroke-width="5"/><circle cx="${f1(sx)}" cy="${road-190}" r="16" fill="${C.gf}" stroke="${C.ink}" stroke-width="1.5"/>`;}
  for(let x=-40;x<80;x+=2){const sx=X(x);if(sx<-60||sx>1420)continue;h+=`<line x1="${f1(sx)}" y1="${road+20}" x2="${f1(sx+K)}" y2="${road+20}" stroke="#fff" stroke-width="4"/>`;}
  // busz
  const xr=X(S.xb-Lb),xf=X(S.xb);h+=alak(rp(xr,road-130,xf-xr,110),C.wf);for(let k=0;k<4;k++)h+=`<rect x="${f1(xr+30+k*80)}" y="${road-118}" width="58" height="40" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`;
  h+=`<circle cx="${f1(xr+70)}" cy="${road-12}" r="20" fill="${C.ink2}"/><circle cx="${f1(xf-70)}" cy="${road-12}" r="20" fill="${C.ink2}"/><line x1="${f1(xr+6)}" y1="${road-34}" x2="${f1(xf-6)}" y2="${road-34}" stroke="${C.ink}" stroke-width="2"/>`;
  // táska
  const gx=X(S.xg),gw=bag*K;h+=alak(rp(gx-gw,road-34-46,gw,46),C.of);
  const gc=gx-gw/2,gy=road-57;
  if(P.seb){h+=nyil(xf-40,road-150,xf-40+S.vb*(fold?14:0)+.001,road-150,C.v,5);if(fold&&S.vb>.05)h+=Q(xf-40+S.vb*14+6,road-160,'v','busz',C.v);
   const vg=fold?S.vg:S.vg-S.vb;if(Math.abs(vg)>.05)h+=nyil(gc,road-100,gc+vg*14,road-100,C.v,5)+Q(gc+vg*14+6,road-108,'v','táska',C.v);
   if(fold&&S.fek)h+=nyil(xf-40,road-200,xf-40-P.a*14,road-200,C.a,5)+Q(xf-40-P.a*14-8,road-210,'a','busz',C.a,'end');}
  if(P.ero){h+=nyil(gc,gy,gc,gy+80,C.g,5)+Q(gc+8,gy+80,'G','',C.g)+nyil(gc,gy,gc,gy-80,C.o,5)+Q(gc+8,gy-70,'F','ny',C.o);
   const fal=S.kont&&S.fek?P.a*m:0;if(fal>0)h+=nyil(gx,gy+8,gx-fal*16,gy+8,C.o,5)+Q(gx-fal*16-6,gy+40,'F','fal',C.o,'end');
   if(!fold&&S.fek)h+=nyil(gx,gy-14,gx+P.a*16,gy-14,C.ros,5,'10 6')+Q(gx+P.a*16+6,gy-20,'F','teh',C.ros);}
  h+=SZ.T(20,44,fold?'Kamera a földön: inerciarendszer':'Kamera a buszban: gyorsuló (fékező) rendszer',{s:28,w:700,a:'start'})+SZ.T(20,80,S.vege?'A busz megállt.':S.fek?'A busz fékez.':S.t>0?'A busz egyenletesen halad.':'Indítás ▶',{s:22,a:'start',c:C.ink2});
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 500" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`a táska és a padló között nincs súrlódás`;};
 const L=SZ.loop(dt=>{lep(dt);rajz();if(S.vege)return false;});
 const ujra=ind=>{L.stop();reset();rajz();if(ind)L.start();};
 csuszka(g,P,'a',x=>fmt(x,1)+' m/s²',ujra);gombok(el,P,rajz,ujra);reset();rajz();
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
  if(fold){const K=12,O={x:150,y:615},pt=(r,a)=>[O.x+r*K*Math.cos(a),O.y-r*K*Math.sin(a)];
   h+=`<path d="M${O.x+(R+4)*K} ${O.y}A${(R+4)*K} ${(R+4)*K} 0 0 0 ${O.x} ${O.y-(R+4)*K}L${O.x} ${O.y-(R-4)*K}A${(R-4)*K} ${(R-4)*K} 0 0 1 ${O.x+(R-4)*K} ${O.y}Z" fill="${C.path}"/>`;
   h+=`<circle cx="${O.x}" cy="${O.y}" r="6" fill="${C.ink}"/>`+SZ.T(O.x+14,O.y-12,'a kör középpontja',{s:20,a:'start',c:C.ink2});
   for(let k=0;k<7;k++){const[x,y]=pt(R+6.5,k*Math.PI/12);h+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="13" fill="${C.gf}" stroke="${C.ink}" stroke-width="1.5"/>`;}
   const[tx,ty]=pt(R,th),ang=-th/SZ.D;
   h+=`<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(ang)})">${alak(rp(-1.2*K,-3*K,2.4*K,6*K),C.vf)}${alak(rp(-1.2*K,-3*K,2.4*K,1.6*K),C.wf)}</g>`;
   // láda: off kifelé
   const[bx,by]=pt(R+S.off,th-1/R);h+=`<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${f1(ang)})">${alak(rp(-.6*K,-.6*K,1.2*K,1.2*K),C.of)}</g>`;
   if(P.ero){const ix=-Math.cos(th),iy=Math.sin(th),Fs=Math.min(A.need,P.mu)*gg*9;h+=nyil(bx,by,bx+ix*Fs,by+iy*Fs,C.tu,5)+Q(bx+ix*Fs-10,by+iy*Fs-12,'F','s',C.tu,'end');
    const vx=-Math.sin(th),vy=-Math.cos(th);h+=nyil(bx,by,bx+vx*90,by+vy*90,C.v,5)+Q(bx+vx*90+10,by+vy*90,'v','',C.v);}
   h+=SZ.T(20,44,'Kamera a földön (felülnézet): inerciarendszer',{s:28,w:700,a:'start'});}
  else{const K=48,X0=840,Y0=330,O={x:X0-R*K,y:Y0},rot=(r,a)=>[O.x+r*K*Math.cos(a-th),O.y-r*K*Math.sin(a-th)];
   h+=`<line x1="${X0-4*K}" y1="0" x2="${X0-4*K}" y2="640" stroke="${C.path}" stroke-width="2"/>`;
   h+=`<rect x="${X0-4*K}" y="0" width="${8*K}" height="640" fill="${C.path}" opacity=".7"/>`;
   for(let k=-3;k<12;k++){const[x,y]=rot(R+6,k*Math.PI/40);if(y>-30&&y<670)h+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="24" fill="${C.gf}" stroke="${C.ink}" stroke-width="1.5"/>`;}
   h+=alak(rp(X0-1.2*K,Y0-3*K,2.4*K,6*K),C.vf)+alak(rp(X0-1.2*K,Y0-3*K,2.4*K,1.6*K),C.wf);
   h+=`<line x1="${X0+1.2*K}" y1="${Y0-1.2*K}" x2="${X0+1.2*K}" y2="${Y0+3*K}" stroke="${C.ink}" stroke-width="6"/>`;
   const bx=X0+S.off*K,by=Y0+1*K;h+=alak(rp(bx-.6*K,by-.6*K,1.2*K,1.2*K),C.of);
   if(P.ero){const Fs=Math.min(A.need,P.mu)*gg*14,Fcf=A.v*A.v/(R+S.off)*14;
    h+=nyil(bx-.6*K,by,bx-.6*K-Fs,by,C.tu,5)+Q(bx-.6*K-Fs-6,by-14,'F','s',C.tu,'end');
    h+=nyil(bx+.6*K,by,bx+.6*K+Fcf,by,C.ros,5,'10 6')+Q(bx+.6*K+Fcf+6,by-14,'F','cf',C.ros);
    if(S.rog&&A.need>P.mu){const Ff=(A.need-P.mu)*gg*14;h+=nyil(X0+1.2*K,by+30,X0+1.2*K-Ff,by+30,C.o,5)+Q(X0+1.2*K-Ff-6,by+60,'F','fal',C.o,'end');}}
   h+=SZ.T(X0-R*K>-1e9?20:20,44,'Kamera a platón: forgó rendszer',{s:28,w:700,a:'start'})+nyil(200,120,90,120,C.ink2,3)+SZ.T(210,128,'a kör középpontja',{s:20,a:'start',c:C.ink2});}
  h+=SZ.T(20,80,!S.kezd?'Indítás ▶':S.rog?'A láda kicsúszott a plató széléig.':A.ok?'A láda a platón marad.':'A láda csúszik a platón…',{s:22,a:'start',c:C.ink2});
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 640" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`<i>r</i> = ${R} m · szükséges <i>μ</i> = <i>v</i>²/(<i>g r</i>) = ${fmt(A.need,2)} ${A.ok?'≤':'&gt;'} ${fmt(P.mu,2)}`;};
 const L=SZ.loop(dt=>{lep(dt);rajz();if(S.vege)return false;});
 const ujra=ind=>{L.stop();reset();rajz();if(ind)L.start();};
 csuszka(g,P,'v',x=>x+' km/h',ujra);csuszka(g,P,'mu',x=>fmt(x,2),ujra);gombok(el,P,rajz,ujra);reset();rajz();
 return {stop(){L.stop();}};}});

/* ============ 3. Golyós forgató (kúpinga a tengelyen) ============ */
SZ.reg('forgato',{cim:'A golyós forgató',mount(el,c={},opt={}){
 const g=sav(el,{k1:'a teremből',k2:'a forgóval együtt forogva',sl:[['w','szögsebesség <i>ω</i>',0,16,.1,c.w||10],['L','zsinórhossz <i>L</i>',.1,.5,.01,c.L||.2]]});
 const P={kam:c.kamera||'fold',ero:!!c.erok,w:10,L:.2},gg=9.81;let S={th:0,w:0,fel:false};
 const fi=w=>{const cs=gg/(w*w*P.L);return cs>=1||!isFinite(cs)?0:Math.acos(cs);};
 const rajz=()=>{const fold=P.kam==='fold',w=S.w,phi=fi(w),K=Math.min(900,260/P.L),ax=700,py=110,r=P.L*Math.sin(phi),yb=py+P.L*Math.cos(phi)*K;let h=SZ.DEFS;
  const th=fold?S.th:0,depth=Math.sin(th),bx=ax+r*K*Math.cos(th),by=yb+r*K*.18*depth;
  if(!fold){for(let k=-12;k<12;k++){const x=((k*130-S.th*220)%(24*130)+24*130)%(24*130)-200;h+=`<rect x="${f1(x)}" y="70" width="46" height="460" fill="${C.path}" opacity=".7"/>`;}}
  h+=`<line x1="${ax}" y1="60" x2="${ax}" y2="560" stroke="${C.ink}" stroke-width="10"/><rect x="${ax-60}" y="556" width="120" height="22" fill="${C.ink2}"/>`;
  if(fold&&r>0)h+=`<ellipse cx="${ax}" cy="${f1(yb)}" rx="${f1(r*K)}" ry="${f1(r*K*.18)}" fill="none" stroke="${C.ink2}" stroke-width="2" stroke-dasharray="8 6"/>`;
  const behind=fold&&depth<0;const golyo=`<line x1="${ax}" y1="${py}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${C.ink}" stroke-width="3"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(22*(fold?1+.12*depth:1))}" fill="${C.rosf}" stroke="${C.ink}" stroke-width="2"/>`;
  h+=`<circle cx="${ax}" cy="${py}" r="8" fill="${C.ink}"/>`;h+=behind?golyo:'';
  if(!behind)h+=golyo;
  if(P.ero){const F=11,Gl=gg*F,ux=(ax-bx),uy=(py-by),ul=Math.hypot(ux,uy)||1,Kl=gg/Math.cos(phi)*F;
   h+=nyil(bx,by,bx,by+Gl,C.g,5)+Q(bx+10,by+Gl,'G','',C.g);
   h+=nyil(bx,by,bx+ux/ul*Kl,by+uy/ul*Kl,C.o,5)+Q(bx+ux/ul*Kl+(ux<0?10:-10),by+uy/ul*Kl,'K','',C.o,ux<0?'start':'end');
   const Fh=w*w*r*F,dir=Math.sign(bx-ax)||1;
   if(fold){if(Fh>2)h+=nyil(bx,by+40,bx-dir*Fh*Math.abs(Math.cos(th)),by+40,C.a,4,'10 6')+Q(bx-dir*Fh*Math.abs(Math.cos(th))/2,by+80,'F','cp',C.a,'middle');}
   else if(Fh>2)h+=nyil(bx,by,bx+Fh,by,C.ros,5,'10 6')+Q(bx+Fh+8,by-8,'F','cf',C.ros);}
  h+=SZ.T(20,44,fold?'Kamera a teremben: inerciarendszer':'Kamera a forgóhoz rögzítve: forgó rendszer',{s:28,w:700,a:'start'});
  const w0=Math.sqrt(gg/P.L);h+=SZ.T(20,80,phi>0?`φ = ${fmt(phi/SZ.D,1)}° (cos φ = g/(ω²L))`:`ω < √(g/L) = ${fmt(w0,1)} 1/s: a golyó lent marad`,{s:22,a:'start',c:C.ink2});
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 600" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`küszöb: <i>ω</i><sub>0</sub> = √(<i>g</i>/<i>L</i>) = ${fmt(w0,2)} 1/s`;};
 const L=SZ.loop(dt=>{if(S.fel){S.w=Math.min(P.w,S.w+P.w*dt/4);if(S.w>=P.w)S.fel=false;}S.th+=S.w*dt*.25;rajz();});
 const ujra=ind=>{if(ind){S.w=0;S.fel=true;}else if(!S.fel)S.w=P.w;rajz();};
 csuszka(g,P,'w',x=>fmt(x,1)+' 1/s',ujra);csuszka(g,P,'L',x=>fmt(x*100,0)+' cm',ujra);gombok(el,P,rajz,ujra);
 el.querySelector('[data-act=go]').textContent='Felpörgetés ▶';S.w=P.w;rajz();L.start();
 return {stop(){L.stop();}};}});
})();
