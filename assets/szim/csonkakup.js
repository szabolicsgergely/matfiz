/* Forgó, felfelé szűkülő csonkakúp: hol tapad a belső falon a test? (KG2 bónusz 16.) – közös modul */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
const dash=(x1,y1,x2,y2,c)=>arrow(x1,y1,x2,y2,c,1.6).replace('stroke-width="1.6"','stroke-width="1.6" stroke-dasharray="5 4"');
SZ.reg('csonkakup',{cim:'Forgó csonkakúp',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 const R0=c.R0||3,H=c.H||5.6,g=10;
 SZ.UI(el,'Forgó csonkakúp keresztmetszete',[['ch','a test magassága (m)',0,H,0.05,c.h??4],['cn','fordulatszám (1/perc)',10,60,0.5,c.n||34],['cm','tapadási μ',0.2,0.9,0.05,c.mu||.5],['ca','a fal dőlése (°)',4,16,1,c.alpha||10]],pre);
 $('wr').insertAdjacentHTML('beforebegin',`<div style="margin-top:6px"><button class="btn main" type="button" id="${pre}cgo">Elengedés</button><button class="btn on" type="button" id="${pre}cer">Erők</button><button class="btn" type="button" id="${pre}cko">Komponensek</button></div>`);
 let erok=true,komp=false,S=null;
 const fiz=h=>{const a=S2('ca')*D,w=S2('cn')*2*Math.PI/60,mu=S2('cm'),r=R0-h*Math.tan(a),Nn=w*w*r*Math.cos(a)-g*Math.sin(a),f=w*w*r*Math.sin(a)+g*Math.cos(a);
  const rk=mu>Math.tan(a)?g*(Math.cos(a)+mu*Math.sin(a))/(w*w*(mu*Math.cos(a)-Math.sin(a))):Infinity,hk=(R0-rk)/Math.tan(a);
  return {a,w,mu,r,Nn,f,rk,hk,el:Nn<=0,tap:Nn>0&&f<=mu*Nn+1e-9};};
 const draw=()=>{const h=S?S.h:S2('ch'),F=fiz(h),a=F.a,rt=R0-H*Math.tan(a);
  const sc=38,cx=180,yb=262,X=r=>cx+r*sc,Y=z=>yb-z*sc;let s='';
  // tengely, falak
  s+=ln(cx,Y(H)-14,cx,yb+10,C.ink2,1,'8 3 2 3')+`<path d="M${cx-18} ${Y(H)-16} A18 6 0 1 0 ${cx+18} ${Y(H)-16}" fill="none" stroke="${C.p}" stroke-width="1.5"/>`+T(cx+24,Y(H)-18,'ω',{f:'STIX Two Text,serif',i:1,s:14,c:C.p,a:'start'});
  s+=ln(X(-R0),yb,X(-rt),Y(H),C.ink,2.6)+ln(X(R0),yb,X(rt),Y(H),C.ink,2.6)+ln(X(-R0)-8,yb,X(R0)+8,yb,C.ink2,1.2);
  // tapadási zóna a jobb falon
  const hk=Math.max(0,Math.min(H,F.hk));
  s+=`<line x1="${X(R0)+5}" y1="${yb}" x2="${X(R0-hk*Math.tan(a))+5}" y2="${Y(hk)}" stroke="${C.g}" stroke-width="4"/>`;
  if(hk<H)s+=`<line x1="${X(R0-hk*Math.tan(a))+5}" y1="${Y(hk)}" x2="${X(rt)+5}" y2="${Y(H)}" stroke="${C.a}" stroke-width="4"/>`;
  if(F.hk>0&&F.hk<H)s+=ln(X(R0-hk*Math.tan(a))+8,Y(hk),X(R0)+40,Y(hk),C.ink2,1,'2 3')+T(X(R0)+42,Y(hk)+4,'határ: '+fmt(F.hk,2)+' m',{s:10.5,a:'start',c:C.ink2});
  s+=T(X(R0)+10,yb-6,'tapad',{s:10.5,a:'start',c:C.g})+(hk<H?T(X(rt)+10,Y(H)+12,'nem tapad',{s:10.5,a:'start',c:C.a}):'');
  // test a falon
  const bx=X(F.r),by=Y(h),tx=-Math.sin(a),ty=-Math.cos(a),nx=-Math.cos(a),ny=Math.sin(a);
  s+=`<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(a/D).toFixed(1)})">${SZ.fx(`<rect x="-14" y="-9" width="14" height="18"/>`,'#F2B15E',1.2)}</g>`;
  const px=bx-7*Math.cos(a),py=by,k=4.2;
  if(erok&&!F.el){const N=F.Nn,fr=Math.min(F.f,F.mu*N);
   s+=arrow(px,py,px+nx*N*k,py+ny*N*k,C.o,2.8)+lab(px+nx*N*k-4,py+ny*N*k+16,'F',C.o,'end')+T(px+nx*N*k-4,py+ny*N*k+19,'ny',{s:9,c:C.o,a:'start'});
   s+=arrow(px,py,px,py+g*k,C.g,2.8)+lab(px+6,py+g*k,'mg',C.g);
   s+=arrow(px,py,px+tx*fr*k,py+ty*fr*k,C.tu,2.8)+lab(px+tx*fr*k+6,py+ty*fr*k,'F',C.tu)+T(px+tx*fr*k+15,py+ty*fr*k+3,'s',{s:9,c:C.tu,a:'start'});
   if(komp){s+=dash(px,py,px+nx*N*k,py,C.o)+dash(px,py,px,py+ny*N*k,C.o)+dash(px,py,px+tx*fr*k,py,C.tu)+dash(px,py,px,py+ty*fr*k,C.tu);}
   s+=dash(px,py-14,px-F.w*F.w*F.r*k,py-14,C.a)+T(px-F.w*F.w*F.r*k/2,py-20,'eredő = m·ω²r',{s:10,c:C.a});}
  if(F.el)s+=T(cx,30,'itt a test elválik a faltól',{s:11,c:C.a});
  $('wf').innerHTML=svg(360,290,s);
  $('cho').textContent=fmt(h,2)+' m';$('cno').textContent=fmt(S2('cn'),1)+'/perc';$('cmo').textContent=fmt(F.mu,2);$('cao').textContent=S2('ca')+'°';
  $('wr').innerHTML=rd('sugár itt','<i>r</i> = '+fmt(F.r,2)+' m')+rd('legkisebb sugár a tapadáshoz',isFinite(F.rk)?fmt(F.rk,2)+' m':'nincs (μ ≤ tg α)')+rd('szükséges súrlódás / nyomóerő',F.el?'–':fmt(F.f/F.Nn,2));
  $('wv').innerHTML=F.el?vd('A test',false,'','elválik a faltól, leesik'):S&&S.v>0?'A test: <b class="n">lefelé csúszik a fal mentén</b>':vd('A test itt',F.tap,'tapad','nem tapad – a fal mentén lefelé indul');};
 const L=SZ.loop(dt=>{const F=fiz(S.h),need=F.f-F.mu*F.Nn;/* a fal mentén lefelé gyorsít, ha nem elég a súrlódás; tapadó zónában lassul */
  if(F.el){S=null;draw();return false;}
  S.v=Math.max(0,S.v+need*dt*.6);if(S.v<=0&&need<=0){S.v=0;$('ch').value=S.h.toFixed(2);S=null;draw();return false;}
  S.h=Math.max(0,S.h-S.v*Math.cos(F.a)*dt);if(S.h<=0){S.h=0;$('ch').value=0;S=null;draw();return false;}draw();});
 $('cgo').onclick=()=>{L.stop();S={h:S2('ch'),v:0};L.start();};
 $('cer').onclick=()=>{erok=!erok;$('cer').classList.toggle('on',erok);draw();};
 $('cko').onclick=()=>{komp=!komp;$('cko').classList.toggle('on',komp);draw();};
 bind(['ch','cn','cm','ca'],()=>{if(S){L.stop();S=null;}draw();});
 return {stop(){L.stop();}};}});
})();
