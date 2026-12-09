/* v-kör: a sebességvektor végpontja is körön jár – a_cp = v²/r szemléltetése.
   Csúszkák: r, v, a (egyik állandó, a másik kettő a = v²/r szerint együtt változik); vektorok átvitele a két ábra között. */
'use strict';
(function(){const {C,fmt}=SZ;
const f1=x=>Math.round(x*10)/10;
function nyil(x1,y1,x2,y2,c,w=5){const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const ux=(x2-x1)/L,uy=(y2-y1)/L,hl=Math.min(24,L*.45),hw=9,bx=x2-ux*hl,by=y2-uy*hl;
 return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx+ux)}" y2="${f1(by+uy)}" stroke="${c}" stroke-width="${w}"/><path d="M${f1(x2)} ${f1(y2)}L${f1(bx-uy*hw)} ${f1(by+ux*hw)}L${f1(bx+uy*hw)} ${f1(by-ux*hw)}Z" fill="${c}"/>`;}
const Q=(x,y,b,sub,c,a='middle')=>SZ.Q(x,y,b,sub,c,{s:34,a});
const RG={r:[.5,3,.05],v:[.5,5,.05],a:[.1,20,.05]};
const EGYS={r:'m',v:'m/s',a:'m/s²'};
SZ.reg('vkor',{cim:'A sebességvektor körbe forog (v-kör)',mount(el,c={},opt={}){const pre=opt.pre||'';const $=id=>el.querySelector('[data-k="'+id+'"]');
 const P={r:c.r||2,v:c.v||2,fix:c.fix||'r',phi:.5,fut:true,vk:!!c.vkor,x:0,anim:null,ap:0};P.a=P.v*P.v/P.r;
 el.innerHTML=`<div class="szk"><span class="szk-c">Állandó:</span>${['r','v','a'].map(k=>`<button class="btn" type="button" data-fix="${k}"><i>${k}</i></button>`).join('')}
  <span class="szk-sep"></span>${['r','v','a'].map(k=>`<div class="sl"><label><i>${k}</i></label><input type="range" data-k="${k}" min="${RG[k][0]}" max="${RG[k][1]}" step="${RG[k][2]}"><output data-k="${k}o"></output></div>`).join('')}</div>
  <div class="szk"><button class="btn on" type="button" data-act="fut">Lejátszás / szünet</button><button class="btn" type="button" data-act="vk">v-kör</button><button class="btn main" type="button" data-act="x"></button><span class="szk-ki" data-k="ki"></span></div>
  <div class="plate" data-k="rajz"></div>`;
 const sl={r:$('r'),v:$('v'),a:$('a')};
 const cl=(k,x)=>Math.min(RG[k][1],Math.max(RG[k][0],x));
 const frissit=()=>{for(const k of['r','v','a']){sl[k].value=P[k];sl[k].disabled=P.fix===k;$(k+'o').textContent=fmt(P[k],k==='a'?1:2)+' '+EGYS[k];}
  el.querySelectorAll('[data-fix]').forEach(b=>b.classList.toggle('on',b.dataset.fix===P.fix));
  el.querySelector('[data-act=vk]').classList.toggle('on',P.vk);el.querySelector('[data-act=fut]').classList.toggle('on',P.fut);
  el.querySelector('[data-act=x]').textContent=['v átvitele a v-körhöz →','a visszavitele a pályára ←','Vektorok: alaphelyzet'][P.x];
  const w=P.v/P.r;$('ki').innerHTML=`<i>ω</i> = <i>v</i>/<i>r</i> = ${fmt(w,2)} 1/s &nbsp;·&nbsp; <i>T</i> = 2π<i>r</i>/<i>v</i> = ${fmt(2*Math.PI/w,2)} s &nbsp;·&nbsp; <i>v</i>²/<i>r</i> = ${fmt(P.v*P.v/P.r,2)} m/s²`;};
 const allit=(k,x)=>{const fx=P.fix,oth=['r','v','a'].find(q=>q!==k&&q!==fx);P[k]=x;
  const szamol=()=>{if(oth==='a')P.a=P.v*P.v/P.r;else if(oth==='v')P.v=Math.sqrt(P.a*P.r);else P.r=P.v*P.v/P.a;};
  szamol();if(P[oth]!==cl(oth,P[oth])){P[oth]=cl(oth,P[oth]);/* vissza: k a másik kettőből */ if(k==='a')P.a=P.v*P.v/P.r;else if(k==='v')P.v=Math.sqrt(P.a*P.r);else P.r=P.v*P.v/P.a;}
  frissit();rajz();};
 for(const k of['r','v','a'])sl[k].addEventListener('input',()=>allit(k,+sl[k].value));
 el.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>{P.fix=b.dataset.fix;frissit();});
 el.querySelector('[data-act=fut]').onclick=()=>{P.fut=!P.fut;frissit();};
 el.querySelector('[data-act=vk]').onclick=()=>{P.vk=!P.vk;frissit();rajz();};
 el.querySelector('[data-act=x]').onclick=()=>{if(P.anim)return;if(P.x===2){P.x=0;frissit();rajz();return;}P.anim=P.x===0?'v':'a';P.ap=0;P.fut0=P.fut;P.fut=false;frissit();};
 const Kr=92,Kv=56,Ka=38,L0={x:330,y:330},R0={x:1050,y:330};
 const ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
 function rajz(){const ph=P.phi,R=P.r*Kr,c0=Math.cos(ph),s0=Math.sin(ph),bx=L0.x+R*c0,by=L0.y-R*s0,tx=-s0,ty=-c0,ix=-c0,iy=s0,V=P.v*Kv,A=Math.min(270,P.a*Ka);
  let h=SZ.DEFS;
  h+=SZ.T(L0.x,40,'A test pályája',{s:26,w:700})+SZ.T(R0.x,40,'A sebességvektorok közös kezdőpontból',{s:26,w:700,c:C.v});
  h+=`<line x1="690" y1="70" x2="690" y2="610" stroke="${C.hair}" stroke-width="2"/>`;
  h+=`<circle cx="${L0.x}" cy="${L0.y}" r="${f1(R)}" fill="none" stroke="${C.ink}" stroke-width="2.4" filter="url(#ink)"/><circle cx="${L0.x}" cy="${L0.y}" r="5" fill="${C.ink}"/>`;
  h+=nyil(L0.x,L0.y,bx,by,C.br,4)+Q((L0.x+bx)/2+22*tx*Math.sign(1),(L0.y+by)/2+22*ty+10,'r','',C.br);
  h+=`<circle cx="${f1(bx)}" cy="${f1(by)}" r="14" fill="${C.rosf}" stroke="${C.ink}" stroke-width="2"/>`;
  h+=nyil(bx,by,bx+tx*V,by+ty*V,C.v,6)+Q(bx+tx*(V+28),by+ty*(V+28)+12,'v','',C.v);
  if(P.x===2)h+=nyil(bx,by,bx+ix*A,by+iy*A,C.a,6)+Q(bx+ix*A*.55+26*tx,by+iy*A*.55+26*ty+12,'a','cp',C.a);
  // jobb oldal
  h+=`<circle cx="${R0.x}" cy="${R0.y}" r="6" fill="${C.ink}"/>`;
  if(P.vk)h+=`<circle cx="${R0.x}" cy="${R0.y}" r="${f1(V)}" fill="none" stroke="${C.v}" stroke-width="2.6" stroke-dasharray="12 9"/>`;
  const ex=R0.x+tx*V,ey=R0.y+ty*V;
  if(P.x>=1){h+=nyil(R0.x,R0.y,ex,ey,C.v,6)+Q(R0.x+tx*V*.55+26*c0,R0.y+ty*V*.55-26*s0+12,'v','',C.v)+`<circle cx="${f1(ex)}" cy="${f1(ey)}" r="8" fill="${C.hl}" stroke="${C.ink}" stroke-width="2"/>`;
   if(P.x===2||P.anim==='a')h+=nyil(ex,ey,ex+ix*A,ey+iy*A,C.a,6)+Q(ex+ix*A+30*ix+8,ey+iy*A+30*iy+12,'a','cp',C.a);}
  // átvitel animáció
  if(P.anim){const e=ease(P.ap);if(P.anim==='v'){const x0=bx+(R0.x-bx)*e,y0=by+(R0.y-by)*e;h+=`<g opacity=".85">${nyil(x0,y0,x0+tx*V,y0+ty*V,C.v,6)}</g>`;}
   else{const x0=ex+(bx-ex)*e,y0=ey+(by-ey)*e;h+=`<g opacity=".85">${nyil(x0,y0,x0+ix*A,y0+iy*A,C.a,6)}</g>`;}}
  $('rajz').innerHTML=`<svg viewBox="0 0 1400 640" xmlns="http://www.w3.org/2000/svg" font-family="Arimo,Arial,sans-serif">${h}</svg>`;}
 const L=SZ.loop(dt=>{if(P.anim){P.ap+=dt/1.2;if(P.ap>=1){P.x+=1;P.anim=null;P.fut=P.fut0;frissit();}}else if(P.fut)P.phi+=P.v/P.r*dt;rajz();});
 frissit();rajz();L.start();
 return {stop(){L.stop();}};}});
})();
