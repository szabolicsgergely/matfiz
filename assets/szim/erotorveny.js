/* KG3 – A gravitációs erőtörvény összefoglaló szimulációja. 2026.12.14.
   erotorveny: két nézet ugyanabban a modulban
   · „Két test”: a Föld és egy második test, egyenlő nagyságú, ellentétes erők (Newton III.), F ~ 1/r² a grafikonon
   · „Erőtér”: a Föld centrális erőtere arányos nyilakkal, ki-be kapcsolható szintvonalakkal (egyenlő energialépcsők);
     a felszínre nagyítva a tér helyileg homogén (párhuzamos, egyforma nyilak, egyenlő közű szintvonalak). */
'use strict';
(function(){const {C,fmt,sig,arrow,T,ln,svg,rd,vd}=SZ;
const G=6.67e-11,MF=5.97e24,RF=6.37e6,MH=7.35e22,G0=G*MF/RF**2;
const Qi=(x,y,t,c,o={})=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:o.s||17,c,a:o.a||'start',halo:1});
const sci=(x,n=3)=>{if(!isFinite(x))return'–';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return fmt(m,n-1)+'·10<sup>'+(e<0?'−'+(-e):e)+'</sup>';};
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
const W=900,H=372,PX=16,PY=10,PW=460,PH=352,PCX=PX+PW/2,PCY=PY+PH/2; // bal: ábra · jobb: grafikon
const GX=540,GY=34,GW=330,GH=286,RMAX=10; // grafikon: r = 1…10 R

SZ.reg('erotorveny',{cim:'A gravitációs erőtörvény',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const csk=[['er','távolság',1.5,10,0.1,c.r||3],['em','2. test (Hold-tömeg)',1,81,1,c.m||1],['ez','nagyítás',0,3.5,0.01,c.z||0]].map(([id,lab,mn,mx,st,v])=>`<div class="sl"><label for="${pre}${id}">${lab}</label><input type="range" id="${pre}${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output id="${pre}${id}o"></output></div>`).join('');
 el.innerHTML=`<div class="szk">${gomb(pre,'mk','Két test')}${gomb(pre,'mt','Erőtér')}<span class="szk-sep"></span>${gomb(pre,'msz','Szintvonalak')}${gomb(pre,'mhz','Ugrás a felszínre')}${csk}</div><div class="plate" id="${pre}wf"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 const P={mod:c.mod||'ket',sz:c.sz!==undefined?!!c.sz:true};
 const sor=id=>$(id).closest('.sl');
 function gomb_(){$('mk').classList.toggle('on',P.mod==='ket');$('mt').classList.toggle('on',P.mod==='ter');$('msz').classList.toggle('on',P.sz);
  const ter=P.mod==='ter';sor('er').style.display=ter?'none':'';sor('em').style.display=ter?'none':'';sor('ez').style.display=ter?'':'none';
  $('msz').style.display=ter?'':'none';$('mhz').style.display=ter?'':'none';}

 /* ---- grafikon: F/F(R) = 1/r² ---- */
 const gx=r=>GX+(r-1)/(RMAX-1)*GW, gy=q=>GY+GH-q*GH;
 function grafikon(cim,jel,ter,mark){let s='';
  s+=ln(GX,GY+GH,GX+GW+8,GY+GH,C.ink,1.4)+ln(GX,GY+GH,GX,GY-8,C.ink,1.4);
  for(let r=1;r<=RMAX;r++){s+=ln(gx(r),GY+GH,gx(r),GY+GH+5,C.ink,1)+T(gx(r),GY+GH+19,String(r),{s:12});}
  for(let q=0;q<=4;q++){const y=gy(q/4);s+=ln(GX-5,y,GX,y,C.ink,1)+T(GX-9,y+4,q===0?'0':q===4?'1':fmt(q/4,2),{s:12,a:'end'});if(q)s+=ln(GX,y,GX+GW,y,C.hair,1);}
  s+=T(GX+GW,GY+GH+38,'r / R',{s:13,a:'end',f:'STIX Two Text,serif',i:1});s+=T(GX,GY-16,cim,{s:13,a:'start',c:C.ink2});
  let d='';for(let k=0;k<=200;k++){const r=1+(RMAX-1)*k/200;d+=(k?'L':'M')+gx(r).toFixed(1)+' '+gy(1/r/r).toFixed(1);}
  s+=`<path d="${d}" fill="none" stroke="${C.a}" stroke-width="2.6"/>`;
  if(ter)s+=ter;
  if(mark)s+=mark;
  s+=Qi(gx(1.35),gy(0.86),jel,C.a,{s:18});
  return s;}
 function pont(r,c,lab,o={}){const x=gx(r),y=gy(1/r/r);return ln(x,y,x,GY+GH,c,1.2,'4 4')+ln(GX,y,x,y,c,1.2,'4 4')+`<circle cx="${x}" cy="${y}" r="5.5" fill="${c}" stroke="${C.ink}" stroke-width="1"/>`+(lab?T(x+9,y-9,lab,{s:13,a:'start',c,halo:1,...o}):'');}

 /* ---- 1. Két test ---- */
 function ket(){const r=S2('er'),mH=S2('em'),m=mH*MH,F=G*MF*m/(r*RF)**2;let s=SZ.DEFS;
  const ex=PX+70,ey=PCY,re=34,bx=ex+r*re*(PW-120)/(re*RMAX),rb=Math.max(6,re*Math.cbrt(m/MF));
  s+=`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="none"/>`;
  s+=ln(ex,ey+re+60,bx,ey+re+60,C.ink2,1.2)+ln(ex,ey+re+52,ex,ey+re+68,C.ink2,1.2)+ln(bx,ey+re+52,bx,ey+re+68,C.ink2,1.2)+Qi((ex+bx)/2-5,ey+re+84,'r',C.ink2);
  s+=SZ.fx(`<circle cx="${ex}" cy="${ey}" r="${re}"/>`,C.wf)+T(ex,ey+4,'Föld',{s:12});
  s+=SZ.fx(`<circle cx="${bx}" cy="${ey}" r="${rb}"/>`,'#D6D5D1',1.3)+T(bx,ey+rb+16,mH===1?'Hold':fmt(mH,0)+' Hold-tömeg',{s:12});
  const L=Math.max(6,220*Math.pow(1.5/r,2)); // a nyíl hossza ~ F: a távolság négyzetével csökken (1,5 R-nél 220 px)
  const ya=ey-re-22,yb=ey+re+18; // a két erő két külön „sávban”, hogy ne takarják egymást
  s+=ln(bx,ey-rb,bx,ya,C.ink2,1,'3 3')+arrow(bx,ya,bx-L,ya,C.a,3)+T(bx-L/2,ya-10,'a Föld vonzza a testet',{s:12,c:C.a,halo:1});
  s+=ln(ex,ey+re,ex,yb,C.ink2,1,'3 3')+arrow(ex,yb,ex+L,yb,C.a,3)+T(ex+Math.max(L/2,70),yb+18,'a test vonzza a Földet',{s:12,c:C.a,halo:1});
  s+=T(PX+PW/2,PY+PH-14,'A két erő egyenlő nagyságú és ellentétes irányú (Newton III.)',{s:13,c:C.ink2});
  let mk=pont(r,C.a,'');if(2*r<=RMAX)mk+=pont(2*r,C.p,'2r: ¼-ére');if(3*r<=RMAX)mk+=pont(3*r,C.p,'3r: ⅑-ére',{});
  s+=grafikon('az erő a felszíni értékhez viszonyítva','F / F(R)',null,mk);
  $('wf').innerHTML=svg(W,H,s);$('ero').textContent=fmt(r,1)+' R';$('emo').textContent=fmt(mH,0);
  $('wr').innerHTML=rd('vonzóerő <i>F</i>',sci(F,3)+' N')+rd('távolság',fmt(r*RF/1000,0)+' km')+rd('kétszer olyan messze',sci(F/4,3)+' N')+rd('a Föld gyorsulása',sci(F/MF,3)+' m/s²')+rd('a test gyorsulása',sci(F/m,3)+' m/s²');
  $('wv').innerHTML='Kétszer akkora távolságban az erő <b>negyedére</b>, háromszor akkoránál <b>kilencedére</b> csökken.';}

 /* ---- 2. Erőtér, nagyítással ---- */
 function ter(){const ez=S2('ez'),Z=Math.pow(10,ez),s1=36,sc=s1*Z,fy=1-1/Z; // a nézet közepe: a Föld közepe (Z=1) → a felszín legfelső pontja
  const W2S=(X,Y)=>[PCX+X*sc,PCY-(Y-fy)*sc],S2W=(x,y)=>[(x-PCX)/sc,fy-(y-PCY)/sc];
  let s=SZ.DEFS+`<defs><clipPath id="${pre}cl"><rect x="${PX}" y="${PY}" width="${PW}" height="${PH}"/></clipPath></defs><g clip-path="url(#${pre}cl)">`;
  const [ox,oy]=W2S(0,0);
  // szintvonalak: egyenlő energialépcsők (U = −γMm/r)
  let rmin=1e9,rmax=0,amin=1e9,amax=-1e9;const sp=46;
  for(let x=PX+sp/2;x<PX+PW;x+=sp)for(let y=PY+sp/2;y<PY+PH;y+=sp){const [X,Y]=S2W(x,y),r=Math.hypot(X,Y);if(r<1)continue;rmin=Math.min(rmin,r);rmax=Math.max(rmax,r);const a=Math.atan2(Y,X);amin=Math.min(amin,a);amax=Math.max(amax,a);}
  const cr=[[PX,PY],[PX+PW,PY],[PX,PY+PH],[PX+PW,PY+PH]].map(([x,y])=>{const [X,Y]=S2W(x,y);return Math.hypot(X,Y);}),rk=Math.max(...cr);
  if(P.sz){const lo=Math.max(1,fy-PH/2/sc),hi=fy+PH/2/sc,dU=(1/lo-1/hi)/8;let n=0;
   for(let k=0;k<60;k++){const u=1-k*dU;if(u<=0)break;const r=1/u;if(r>rk)break;if(r*sc<0.5)continue;
    s+=`<circle cx="${ox}" cy="${oy}" r="${r*sc}" fill="none" stroke="${C.g}" stroke-width="1.3" stroke-dasharray="7 5" opacity=".85"/>`;n++;}}
  // a Föld
  s+=Z<4?SZ.fx(`<circle cx="${ox}" cy="${oy}" r="${sc}"/>`,C.wf):`<circle cx="${ox}" cy="${oy}" r="${sc}" fill="${C.wf}" stroke="${C.ink}" stroke-width="1.6"/>`;
  // arányos erőnyilak (hossz ~ g(r) = g₀·R²/r²)
  for(let x=PX+sp/2;x<PX+PW;x+=sp)for(let y=PY+sp/2;y<PY+PH;y+=sp){const [X,Y]=S2W(x,y),r=Math.hypot(X,Y);const L=40/(r*r);if(r-L/sc<1.0001)continue;const ux=-X/r,uy=Y/r;
   s+=L<4?`<circle cx="${x}" cy="${y}" r="1.6" fill="${C.a}"/>`:arrow(x,y,x+ux*L,y+uy*L,C.a,2.2);}
  s+='</g>'+`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="none" stroke="${C.ink}" stroke-width="1.25"/>`;
  if(Z<4)s+=T(ox,oy+5,'Föld',{s:13});else s+=T(PX+PW-10,PY+PH-12,'a Föld felszíne',{s:13,a:'end',halo:1});
  const meret=PH/sc*RF/1000; // a látómező magassága km-ben
  s+=T(PX+10,PY+22,'látómező: '+(meret>=10?fmt(meret,0):fmt(meret,1))+' km',{s:13,a:'start',halo:1});
  // grafikon: g(r) és a látott tartomány sávja
  const r1=Math.max(1,rmin),r2=Math.min(RMAX,rmax);let band='';
  if(rmax>=1){const x1=gx(r1),x2=Math.max(gx(r2),x1+2);band=`<rect x="${x1}" y="${GY}" width="${x2-x1}" height="${GH}" fill="${C.hl}" opacity=".55"/>`+(x2-x1>70?T((x1+x2)/2,GY+GH-10,'amit látunk',{s:12,c:C.ink2}):T(x2+6,GY+GH-10,'← amit látunk',{s:12,c:C.ink2,a:'start'}));}
  s+=grafikon('a gravitációs térerősség a felszíni g-hez viszonyítva','g / g₀',band,'');
  const dg=rmax>=1?(1/(r1*r1)-1/(rmax*rmax))*(r1*r1):0,da=amax-amin,inh=Math.max(dg,da);
  $('wf').innerHTML=svg(W,H,s);$('ezo').textContent='×'+(Z<10?fmt(Z,1):fmt(Z,0));
  $('wr').innerHTML=rd('nagyítás','×'+fmt(Z,Z<10?1:0))+rd('a térerősség változása a látómezőben',(inh<0.001?'< 0,1':fmt(inh*100,inh<0.1?1:0))+' %')+rd('felszíni térerősség <i>g</i>₀',fmt(G0,2)+' N/kg')+rd('a nyilak iránya közt eltérés',fmt(da*180/Math.PI,da<0.1?2:0)+'°');
  $('wv').innerHTML=vd('A látott tartományban az erőtér',inh<0.02,'homogén (párhuzamos, egyforma nyilak)','nem homogén – centrális');}

 function draw(){gomb_();P.mod==='ter'?ter():ket();}
 ['er','em','ez'].forEach(i=>$(i).addEventListener('input',draw));
 $('mk').onclick=()=>{P.mod='ket';draw();};$('mt').onclick=()=>{P.mod='ter';draw();};$('msz').onclick=()=>{P.sz=!P.sz;draw();};
 let lp=null,cel=0;$('mhz').onclick=()=>{cel=S2('ez')<1.75?3.5:0;if(lp)lp.stop();lp=SZ.loop(dt=>{const v=S2('ez'),d=cel-v;if(Math.abs(d)<0.01){$('ez').value=cel;draw();return false;}$('ez').value=v+Math.sign(d)*Math.min(Math.abs(d),dt*1.4);draw();});lp.start();};
 draw();return {stop(){if(lp)lp.stop();}};}});
})();
