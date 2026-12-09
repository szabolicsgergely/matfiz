/* Kanyarodó repülőgép (2015. okt. emelt érettségi) – közös modul. Forrás: allomas-fiz11-4-k2-repulo.html szimulátora. */
'use strict';
(function(){const G=9.8,D=Math.PI/180;
const C={v:'#1F4E8C',vf:'#8FC3E3',a:'#B3302A',af:'#EC8F86',g:'#2C6B37',gf:'#9DCB8C',A:'#94480C',Af:'#F2B15E',p:'#773B70',pf:'#C998C6',ink:'#1C1C1C',ink2:'#585A55',path:'#E2E1DD',hair:'#D6D5D1'};
const fmt=SZ.fmt,sig=SZ.sig;
let S;
function arrow(x1,y1,x2,y2,col,w=3,lab='',lx=0,ly=0,big=false){
 const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return'';
 const ux=dx/L,uy=dy/L,h=big?13:11,hw=big?4.5:3.6,bx=x2-ux*h,by=y2-uy*h;
 let s=`<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="${w}" stroke-linecap="butt"/>`;
 s+=`<polygon points="${x2},${y2} ${bx-uy*hw},${by+ux*hw} ${bx+uy*hw},${by-ux*hw}" fill="${col}"/>`;
 if(lab)s+=`<text x="${x2+lx}" y="${y2+ly}" font-family="STIX Two Text,serif" font-style="italic" font-size="19" fill="${col}" text-anchor="middle">${lab}</text>`;
 return s;}
function plane(cx,cy,phi,k=1){ // szemből, phi fokban, jobbra dől (a kör középpontja jobbra)
 const w=`<g transform="translate(${cx} ${cy}) rotate(${phi}) scale(${k})">`;
 const shapes=`<rect x="-118" y="-4" width="236" height="8"/><ellipse cx="-52" cy="10" rx="9" ry="8"/><ellipse cx="52" cy="10" rx="9" ry="8"/><circle r="17"/>`;
 return w+`<g transform="translate(1.6 1.1)" fill="#C9D3DA" stroke="none">${shapes}</g><g fill="url(#rast)" stroke="none">${shapes}</g><g fill="none" stroke="${C.ink}" stroke-width="1.7" filter="url(#ink)">${shapes}</g></g>`;}
function angArc(cx,cy,r,a1,a2,col,lab,lr){ // szögek fokban, képernyő-koordináta (0 = jobbra, pozitív = lefelé)
 const p=a=>[cx+r*Math.cos(a*D),cy+r*Math.sin(a*D)],[x1,y1]=p(a1),[x2,y2]=p(a2),m=(a1+a2)/2,[lx,ly]=[cx+lr*Math.cos(m*D),cy+lr*Math.sin(m*D)];
 return `<path d="M${x1} ${y1} A${r} ${r} 0 0 ${a2>a1?1:0} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="1.6"/><text x="${lx}" y="${ly+6}" font-family="STIX Two Text,serif" font-style="italic" font-size="17" fill="${col}" text-anchor="middle">${lab}</text>`;}

/* Szemből nézet: mode = 'task' | 'forces' | 'sum' | 'comp' | 'sim' */
function backSVG(phi,mode,mass=200){
 const T=mode==='task',W=360,H=T?250:262,cx=T?150:140,cy=T?130:128;
 let s=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A megdőlt repülőgép szemből${T?'':', a rá ható erőkkel'}">`;
 s+=`<line x1="10" y1="${cy}" x2="${W-10}" y2="${cy}" stroke="${C.ink2}" stroke-width="1" stroke-dasharray="6 4"/>`;
 s+=`<text x="${W-14}" y="${cy-8}" font-family="Arimo,Arial,sans-serif" font-size="12" fill="${C.ink2}" text-anchor="end">vízszintes</text>`;
 s+=plane(cx,cy,phi,T?1:.5);
 const txt=(x,y,t,col,anc='middle',sz=18)=>`<text x="${x}" y="${y}" font-family="STIX Two Text,serif" font-style="italic" font-size="${sz}" fill="${col}" text-anchor="${anc}">${t}</text>`;
 if(T){
  const L=100,x2=cx+L*Math.sin(phi*D),y2=cy-L*Math.cos(phi*D);
  s+=angArc(cx,cy,80,0,phi,C.p,'φ',98);
  s+=`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-L-10}" stroke="${C.ink2}" stroke-width="1" stroke-dasharray="3 4"/>`;
  s+=arrow(cx,cy,x2,y2,C.A,3.4,'A',12,-4,true);
  s+=`<text x="${W-14}" y="${H-14}" font-family="Arimo,Arial,sans-serif" font-size="12" fill="${C.ink2}" text-anchor="end">a kör középpontja: jobbra →</text>`;
  return s+'</svg>';}
 const L0=mode==='sim'?84*Math.min(1.2,Math.max(.6,mass/200)):88;
 const ax=cx+L0*Math.tan(phi*D),ay=cy-L0;
 s+=`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-L0-22}" stroke="${C.ink2}" stroke-width="1" stroke-dasharray="3 4"/>`;
 s+=angArc(cx,cy,36,-90,-90+phi,C.p,'φ',50);
 if(mode==='sum'||mode==='sim'){
  s+=`<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${cy-11}" stroke="${C.g}" stroke-width="2" stroke-dasharray="6 4"/><polygon points="${ax},${cy} ${ax-3.6},${cy-11} ${ax+3.6},${cy-11}" fill="${C.g}"/>`;
  s+=arrow(cx,cy,ax,cy,C.a,3.6,'',0,0,true);
  s+=`<text x="${ax+10}" y="${cy+20}" font-family="STIX Two Text,serif" font-style="italic" font-size="18" fill="${C.a}">F<tspan font-size="12" dy="4" font-style="normal">cp</tspan></text>`;
 }
 if(mode==='comp'){
  s+=`<line x1="${ax}" y1="${ay}" x2="${cx}" y2="${ay}" stroke="${C.A}" stroke-width="1" stroke-dasharray="3 3"/><line x1="${ax}" y1="${ay}" x2="${ax}" y2="${cy}" stroke="${C.A}" stroke-width="1" stroke-dasharray="3 3"/>`;
  s+=arrow(cx,cy,cx,ay,C.A,2,'',0,0)+arrow(cx,cy,ax,cy,C.A,2,'',0,0);
  s+=txt(cx-8,(cy+ay)/2,'A<tspan font-style="normal">·cos </tspan>φ',C.A,'end',15)+txt(ax+8,cy-8,'A<tspan font-style="normal">·sin </tspan>φ',C.A,'start',15);
 }
 s+=arrow(cx,cy,ax,ay,C.A,3.6,'A',12,-4,true);
 s+=arrow(cx,cy,cx,cy+L0,C.g,3.6,'G',14,-2,true);
 if(mode==='sim')s+=`<text x="12" y="${H-10}" font-family="Arimo,Arial,sans-serif" font-size="12" fill="${C.ink2}">A + G = F<tspan font-size="9" dy="3">cp</tspan><tspan dy="-3"> (G eltolva, szaggatott)</tspan></text>`;
 return s+'</svg>';}

/* Felülnézet */
function topSVG(R,theta,Rref){
 const W=360,H=290,cx=180,cy=140,fixed=S.top==='r',sc=fixed?130/3000:100/R,rp=R*sc;
 const nice=[50,100,200,500,1000,2000,5000,10000,20000,50000];let L=nice[0];for(const n of nice){if(n*sc<=130)L=n;}
 let s=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Felülnézet: a gép körpályája">`;
 if(Rref&&Math.abs(Rref/R-1)>.03){const rr=Rref*sc;if(rr<700)s+=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${C.hair}" stroke-width="1.4" stroke-dasharray="5 5"/>`;}
 s+=`<circle cx="${cx}" cy="${cy}" r="${rp}" fill="none" stroke="${C.path}" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="${rp}" fill="none" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2 6"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="3.2" fill="${C.ink}"/><text x="${cx+7}" y="${cy-6}" font-family="Arimo,Arial,sans-serif" font-size="12" fill="${C.ink}">K</text>`;
 const px=cx+rp*Math.cos(theta),py=cy+rp*Math.sin(theta);
 // sugár
 s+=`<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${C.ink2}" stroke-width="1" stroke-dasharray="4 4"/>`;
 // v érintő (óramutatóval egyezően halad: theta nő)
 const tx=-Math.sin(theta),ty=Math.cos(theta);
 s+=arrow(px,py,px+tx*46,py+ty*46,C.v,3,'v',tx*12-ty*10,ty*12+tx*10+6);
 const al=Math.min(38,rp*.6);s+=arrow(px,py,px+(cx-px)/rp*al,py+(cy-py)/rp*al,C.a,3,'',0,0);
 if(fixed&&rp>132)s+=`<text x="${W/2}" y="18" font-family="Arimo,Arial,sans-serif" font-size="12" fill="${C.a}" text-anchor="middle">A kör nagyobb a képnél – válts a változó skálára!</text>`;
 // gép felülnézete
 const ang=Math.atan2(ty,tx)/D;
 s+=`<g transform="translate(${px} ${py}) rotate(${ang})"><path d="M14 0 L-12 -2.5 L-12 2.5 Z M2 0 L-4 -15 L-7 -15 L-4 0 L-7 15 L-4 15 Z M-10 0 L-14 -6 L-15 -6 L-13 0 L-15 6 L-14 6 Z" fill="#C9D3DA" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/></g>`;
 // méretarány
 const lp=L*sc,x0=18,y0=H-18;
 s+=`<line x1="${x0}" y1="${y0}" x2="${x0+lp}" y2="${y0}" stroke="${C.ink}" stroke-width="1.6"/><line x1="${x0}" y1="${y0-5}" x2="${x0}" y2="${y0+5}" stroke="${C.ink}" stroke-width="1.6"/><line x1="${x0+lp}" y1="${y0-5}" x2="${x0+lp}" y2="${y0+5}" stroke="${C.ink}" stroke-width="1.6"/>`;
 s+=`<text x="${x0+lp/2}" y="${y0-8}" font-family="Arimo,Arial,sans-serif" font-size="12" fill="${C.ink}" text-anchor="middle">${L>=1000?fmt(L/1000,0)+' km':L+' m'}</text>`;
 if(Rref&&Math.abs(Rref/R-1)>.03&&Rref*sc<700)s+=`<text x="${W-12}" y="${H-12}" font-family="Arimo,Arial,sans-serif" font-size="11" fill="${C.ink2}" text-anchor="end">szaggatott: a feladat köre (1,23 km)</text>`;
 return s+'</svg>';}
SZ.reg('repulo',{cim:'Kanyarodó repülőgép',mount(el,c={},opt={}){const pre=opt.pre||'';const $=id=>document.getElementById(pre+id);
 const c0={v:c.v||300,p:c.p||30,m:c.m||200};
 S={v:c0.v,p:c0.p,m:c0.m,th:-Math.PI/2,top:'r'};const my=S;
 el.innerHTML=`<div class="views"><figure><div class="plate" id="${pre}vBack"></div><figcaption class="cap">Szemből: erők</figcaption></figure><figure><div class="plate" id="${pre}vTop"></div><figcaption class="cap">Felülről: a pálya <span style="font-weight:400">(10× gyorsítva)</span></figcaption><button class="btn" id="${pre}bTop" type="button">Mód: változik a sugár ⇄</button></figure></div>
 <div class="read"><div class="rd"><span>a kör sugara</span><b id="${pre}oR">–</b></div><div class="rd"><span>felhajtóerő</span><b id="${pre}oA">–</b></div><div class="rd"><span>terhelés A/G</span><b id="${pre}oN">–</b></div><div class="rd"><span>egy kör ideje</span><b id="${pre}oT">–</b></div></div>
 <div class="sl"><label for="${pre}sV">sebesség <i>v</i></label><input type="range" id="${pre}sV" min="150" max="600" step="10" value="${S.v}"><output id="${pre}tV"></output></div>
 <div class="sl"><label for="${pre}sP">dőlés <i>φ</i></label><input type="range" id="${pre}sP" min="5" max="60" step="0.5" value="${S.p}"><output id="${pre}tP"></output></div>
 <div class="sl"><label for="${pre}sM">tömeg <i>m</i></label><input type="range" id="${pre}sM" min="50" max="400" step="10" value="${S.m}"><output id="${pre}tM"></output></div>
 <button class="btn" id="${pre}bReset" type="button">Vissza a feladat adataira</button>`;
 const phys=()=>{const v=my.v/3.6,R=v*v/(G*Math.tan(my.p*D)),A=my.m*1000*G/Math.cos(my.p*D);return{v,R,A,n:1/Math.cos(my.p*D),T:2*Math.PI*R/v};};
 const R0=(c0.v/3.6)**2/(G*Math.tan(c0.p*D));
 const drawTop=()=>{S=my;$('vTop').innerHTML=topSVG(phys().R,my.th,R0);};
 const render=()=>{S=my;const P=phys();$('tV').textContent=my.v+' km/h';$('tP').textContent=fmt(my.p,my.p%1?1:0)+'°';$('tM').textContent=my.m+' t';
  $('oR').textContent=P.R>=1000?sig(P.R/1000,3)+' km':fmt(P.R,0)+' m';$('oA').textContent=sig(P.A/1e6,3)+' MN';$('oN').textContent=fmt(P.n,2);
  $('oT').textContent=P.T>=120?fmt(P.T/60,1)+' min':fmt(P.T,0)+' s';$('vBack').innerHTML=backSVG(my.p,'sim',my.m);drawTop();};
 for(const[id,k]of[['sV','v'],['sP','p'],['sM','m']])$(id).addEventListener('input',e=>{my[k]=+e.target.value;render();});
 $('bReset').onclick=()=>{my.v=c0.v;my.p=c0.p;my.m=c0.m;$('sV').value=my.v;$('sP').value=my.p;$('sM').value=my.m;render();};
 $('bTop').onclick=()=>{my.top=my.top==='r'?'s':'r';$('bTop').textContent=my.top==='r'?'Mód: változik a sugár ⇄':'Mód: változik a skála ⇄';drawTop();};
 render();
 const L=SZ.loop(dt=>{const P=phys();my.th+=(P.v/P.R)*dt*10;drawTop();});L.start();
 return {stop(){L.stop();}};}});
})();
