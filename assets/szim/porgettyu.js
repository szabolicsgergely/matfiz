/* Pörgettyű: csövön átvezetett zsinór, a végén kis test (m) kering, a másik végén alátétek (M) lógnak.
   Egyensúly: K = M g = m ω² L (L: a zsinór a cső tetejétől a testig), a zsinór lehajlása sin β = m/M. */
'use strict';
(function(){const {C,fmt}=SZ;const f1=x=>Math.round(x*10)/10;
function nyil(x1,y1,x2,y2,c,w=5,dash){const L=Math.hypot(x2-x1,y2-y1);if(L<4)return'';const ux=(x2-x1)/L,uy=(y2-y1)/L,hl=Math.min(20,L*.5),hw=7.5,bx=x2-ux*hl,by=y2-uy*hl;
 return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx+ux)}" y2="${f1(by+uy)}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/><path d="M${f1(x2)} ${f1(y2)}L${f1(bx-uy*hw)} ${f1(by+ux*hw)}L${f1(bx+uy*hw)} ${f1(by-ux*hw)}Z" fill="${c}"/>`;}
const Q=(x,y,b,sub,c,a='start')=>SZ.Q(x,y,b,sub,c,{s:30,a});
SZ.reg('porgettyu',{cim:'A pörgettyű',mount(el,c={},opt={}){
 el.innerHTML=`<div class="szk"><button class="btn on" type="button" data-act="fut">Lejátszás / szünet</button><button class="btn" type="button" data-act="ero">Erők</button>
  <div class="sl"><label>szögsebesség <i>ω</i></label><input type="range" data-k="w" min="3" max="20" step="0.1" value="${c.w||9}"><output data-k="wo"></output></div></div>
  <div class="szk"><div class="sl"><label>alátétek <i>M</i></label><input type="range" data-k="M" min="20" max="200" step="10" value="${c.M||60}"><output data-k="Mo"></output></div>
  <div class="sl"><label>kis test <i>m</i></label><input type="range" data-k="m" min="5" max="40" step="1" value="${c.m||15}"><output data-k="mo"></output></div><span class="szk-ki" data-k="ki"></span></div>
  <div class="plate" data-k="rajz"></div>`;
 const g=k=>el.querySelector('[data-k="'+k+'"]');const P={fut:true,ero:!!c.erok,th:0},gg=9.81,Lmin=.08,Lmax=.85,Stot=1.0,K=620;
 const be=()=>{P.w=+g('w').value;P.M=+g('M').value;P.m=+g('m').value;g('wo').textContent=fmt(P.w,1)+' 1/s';g('Mo').textContent=P.M+' g';g('mo').textContent=P.m+' g';};
 const rajz=()=>{const m=P.m/1000,M=P.M/1000,w=P.w;let L=M*gg/(m*w*w),all='';
  if(L>Lmax){L=Lmax;all='A kis test kihúzta a zsinórt: az alátétek a csőnek ütköztek.';}else if(L<Lmin){L=Lmin;all='Túl lassú: az alátétek lehúzzák a kis testet a csőhöz.';}
  const sb=Math.min(.95,m/M),cb=Math.sqrt(1-sb*sb),r=L*cb,dr=L*sb,ax=700,ty=150,tb=290;let h=SZ.DEFS;
  // pálya (ellipszis) és test
  const ry=.22,th=P.th,bx=ax+r*K*Math.cos(th),by=ty+dr*K+r*K*ry*Math.sin(th),behind=Math.sin(th)<0;
  const orbit=`<ellipse cx="${ax}" cy="${f1(ty+dr*K)}" rx="${f1(r*K)}" ry="${f1(r*K*ry)}" fill="none" stroke="${C.ink2}" stroke-width="2" stroke-dasharray="8 6"/>`;
  const test=`<line x1="${ax}" y1="${ty}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(16+4*Math.sin(th))}" fill="${C.rosf}" stroke="${C.ink}" stroke-width="2"/>`;
  h+=orbit+(behind?test:'');
  // cső (kézben)
  h+=`<rect x="${ax-12}" y="${ty}" width="24" height="${tb-ty}" fill="#C6C7C1" stroke="${C.ink}" stroke-width="2"/><rect x="${ax-34}" y="${ty+70}" width="68" height="70" rx="0" fill="${C.brf}" stroke="${C.ink}" stroke-width="1.6"/>`+SZ.T(ax+44,ty+110,'kéz',{s:18,a:'start',c:C.ink2});
  if(!behind)h+=test;
  // zsinór a cső alatt + alátétek
  const hh=Math.max(.05,Stot-L),wy=tb+hh*K*.4;h+=`<line x1="${ax}" y1="${tb}" x2="${ax}" y2="${f1(wy)}" stroke="${C.ink}" stroke-width="2.5"/>`;
  const n=Math.round(P.M/10);for(let k=0;k<n;k++)h+=`<rect x="${ax-26}" y="${f1(wy+k*6.5)}" width="52" height="6" fill="#C6C7C1" stroke="${C.ink}" stroke-width="1.2"/>`;
  h+=SZ.T(ax+40,wy+n*3.5+6,`alátétek: M = ${P.M} g`,{s:20,a:'start',w:700});
  if(P.ero){const F=60/(M*gg);const Kp=M*gg*F,ux=(ax-bx),uy=(ty-by),ul=Math.hypot(ux,uy)||1;
   h+=nyil(bx,by,bx+ux/ul*Kp*Math.min(1,.9*ul/Kp),by+uy/ul*Kp*Math.min(1,.9*ul/Kp),C.o,5)+Q(bx+ux/ul*Math.min(Kp,.9*ul)+(ux<0?8:-8),by+uy/ul*Math.min(Kp,.9*ul)-10,'K','',C.o,ux<0?'start':'end');
   h+=nyil(bx,by,bx,by+m*gg*F,C.g,5)+Q(bx+8,by+m*gg*F+18,'mg','',C.g);
   const ey=wy+n*7;h+=nyil(ax-40,wy,ax-40,wy-Kp*.6,C.o,5)+Q(ax-48,wy-Kp*.6,'K','',C.o,'end')+nyil(ax-40,ey,ax-40,ey+Kp*.6,C.g,5)+Q(ax-48,ey+Kp*.6,'Mg','',C.g,'end');}
  h+=SZ.T(20,40,'A pörgettyű',{s:28,w:700,a:'start'})+SZ.T(20,74,all||'A zsinórerő tartja körpályán a kis testet.',{s:21,a:'start',c:all?C.a:C.ink2})+SZ.T(1380,700,'a forgás 4× lassítva',{s:16,a:'end',c:C.ink2});
  g('rajz').innerHTML=`<svg viewBox="0 0 1400 720" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;
  g('ki').innerHTML=`<i>L</i> = ${fmt(L*100,0)} cm · <i>T</i> = ${fmt(2*Math.PI/w,2)} s · <i>K</i> = <i>M g</i> = ${fmt(M*gg,2)} N · <i>m ω</i>²<i>L</i> = ${fmt(m*w*w*L,2)} N`;};
 ['w','M','m'].forEach(k=>g(k).addEventListener('input',()=>{be();rajz();}));
 el.querySelector('[data-act=fut]').onclick=e=>{P.fut=!P.fut;e.currentTarget.classList.toggle('on',P.fut);};
 el.querySelector('[data-act=ero]').onclick=e=>{P.ero=!P.ero;e.currentTarget.classList.toggle('on',P.ero);rajz();};
 el.querySelector('[data-act=ero]').classList.toggle('on',P.ero);
 be();rajz();const L=SZ.loop(dt=>{if(P.fut)P.th+=P.w*dt*.25;rajz();});L.start();
 return {stop(){L.stop();}};}});
})();
