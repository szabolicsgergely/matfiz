/* =====================================================================
   KÖZÖS SZIMULÁCIÓS KÖNYVTÁR (Könyv arculat) – window.SZ
   Egy szimulációs modul: assets/szim/<id>.js, amely így regisztrál:
     SZ.reg('<id>', { cim:'…', mount(el, cfg, opt) { …; return { stop(){…} } } });
   - el: a tároló elem; cfg: kezdőértékek; opt.pre: azonosító-előtag (alapértelmezés '')
   - ugyanaz a modul fut a feladatoldalon, a szimulációs oldalon és a bemutatóban.
   ===================================================================== */
'use strict';
(function(){
const SZ=window.SZ=window.SZ||{};
SZ.mod=SZ.mod||{};
SZ.reg=(id,m)=>{SZ.mod[id]=m;};
SZ.D=Math.PI/180;
SZ.C={v:'#1F4E8C',vf:'#8FC3E3',a:'#B3302A',af:'#EC8F86',g:'#2C6B37',gf:'#9DCB8C',o:'#94480C',of:'#F2B15E',p:'#773B70',pf:'#C998C6',w:'#1A6990',wf:'#AAD8EC',ros:'#A2304E',rosf:'#F0A9B4',tu:'#1C6A60',tuf:'#9FD4C6',br:'#6A4536',brf:'#D6B866',ink:'#1C1C1C',ink2:'#585A55',path:'#E2E1DD',hair:'#D6D5D1',field:'#FFFFFF',surf:'#FBFAF8',hl:'#EDE168',paper:'#F4F3F0'};
const C=SZ.C;
SZ.fmt=(x,d=0)=>{const s=(+x).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return s.join(',').replace(/^-/,'−');};
SZ.sig=(x,n=3)=>{if(!isFinite(x))return'–';if(x===0)return'0';const d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(x))));return SZ.fmt(x,d);};
SZ.arrow=(x1,y1,x2,y2,col,w=2.6)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return'';const ux=dx/L,uy=dy/L,h=10,hw=3.4,bx=x2-ux*h,by=y2-uy*h;
 return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="${w}"/><polygon points="${x2},${y2} ${bx-uy*hw},${by+ux*hw} ${bx+uy*hw},${by-ux*hw}" fill="${col}"/>`;};
SZ.T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-family="${o.f||'Arimo,Arial,sans-serif'}" font-size="${o.s||12}" fill="${o.c||C.ink}" text-anchor="${o.a||'middle'}"${o.i?' font-style="italic"':''}${o.w?` font-weight="${o.w}"`:''}${o.halo?' paint-order="stroke" stroke="#F4F3F0" stroke-width="4" stroke-linejoin="round"':''}>${t}</text>`;
/* fizikai mennyiség: Q(x,y,'F','cp',szín) – dőlt betű, álló index */
SZ.Q=(x,y,b,sub,c,o={})=>SZ.T(x,y,`<tspan font-style="italic">${b}</tspan>`+(sub?`<tspan font-size="${(o.s||16)*.68}" dy="${(o.s||16)*.25}">${sub}</tspan>`:''),{f:'STIX Two Text,Cambria Math,serif',s:o.s||16,c,a:o.a||'start',halo:1});
SZ.ln=(x1,y1,x2,y2,c=C.ink,w=1.4,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''}/>`;
SZ.DEFS=`<defs><pattern id="rast" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="1.7" cy="1.7" r=".8" fill="#1C1C1C" opacity=".16"/></pattern><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.4" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
/* nyomdai hatás (Könyv): színelcsúszott kitöltés + raszter + befutott fekete körvonal. el: alakzat fill/stroke nélkül */
SZ.fx=(el,fill,w=1.6)=>`<g transform="translate(1.6 1.1)" fill="${fill}" stroke="none">${el}</g><g fill="url(#rast)" stroke="none">${el}</g><g fill="none" stroke="#1C1C1C" stroke-width="${w}" stroke-linejoin="round" filter="url(#ink)">${el}</g>`;
SZ.svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
SZ.rd=(l,v)=>`<div class="rd"><span>${l}</span><b>${v}</b></div>`;
SZ.vd=(t,ok,y,n)=>`${t}: <b class="${ok?'y':'n'}">${ok?y:n}</b>`;
/* Szabványos felület: ábra + felirat + csúszkák + kiolvasás + ítélet. Az azonosítók: pre+'wf', pre+'wr', pre+'wv', pre+<csúszka-id>. */
SZ.UI=(el,cap,sl,pre='')=>{el.innerHTML=`<div class="plate" id="${pre}wf"></div><p class="cap">${cap}</p>`+sl.map(([id,lab,mn,mx,st,v])=>`<div class="sl"><label for="${pre}${id}">${lab}</label><input type="range" id="${pre}${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output id="${pre}${id}o"></output></div>`).join('')+`<div class="read" id="${pre}wr"></div><div class="verdict" id="${pre}wv"></div>`;};
SZ.ui$=pre=>{const $=id=>document.getElementById(pre+id);return {$,S2:id=>+$(id).value,bind:(ids,draw)=>{ids.forEach(i=>$(i).addEventListener('input',draw));draw();}};};
/* animáció-segéd: a mount által visszaadott stop() leállítja */
SZ.loop=f=>{let raf=null,t0=0,on=false;const st=t=>{const dt=Math.min(.05,(t-t0)/1000);t0=t;if(f(dt)===false){on=false;raf=null;return;}raf=requestAnimationFrame(st);};
 return {start(){if(on)return;on=true;t0=performance.now();raf=requestAnimationFrame(st);},stop(){on=false;if(raf)cancelAnimationFrame(raf);raf=null;},get fut(){return on;}};};
SZ.mount=(id,el,cfg={},opt={})=>{const m=SZ.mod[id];if(!m){el.textContent='Hiányzó szimuláció: '+id;return {stop(){}};}return m.mount(el,cfg,opt)||{stop(){}};};
})();
