/* KG3 – A gravitációs erőtörvény összefoglaló szimulációja. 2026.12.14. (2. változat: fehér lap, próbatest, grafikon N-ban)
   erotorveny: két nézet ugyanabban a modulban
   · „Két test”: a Föld és egy második test, egyenlő nagyságú, ellentétes erők (Newton III.), F(r) grafikon newtonban
   · „Erőtér”: a Föld centrális erőtere jól látható (nem arányos hosszú) nyilakkal, ki-be kapcsolható szintvonalakkal;
     húzható próbatest, rajta az erő nyila; a grafikonon a próbatestre ható erő (N). A felszínre nagyítva a tér homogén.
   A próbatest helye két rejtett csúszkában van, így az előadói nézet és a vetítő ablak együtt mozog. */
'use strict';
(function(){const {C,fmt,sig,arrow,T,ln,svg,rd,vd}=SZ;
const G=6.67e-11,MF=5.97e24,RF=6.37e6,MH=7.35e22,G0=G*MF/RF**2;
const FEHER='#FFFFFF';
const Qi=(x,y,t,c,o={})=>T(x,y,t,{f:'STIX Two Text,serif',i:o.i===0?0:1,s:o.s||17,c,a:o.a||'start',halo:1});
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻','-':'⁻'};
const supU=n=>String(n).split('').map(ch=>SUP[ch]||ch).join('');
// szám rövid alakban, SVG-be (felső index unicode-dal) és HTML-be
const sciS=(x,n=2)=>{if(!isFinite(x))return'–';if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return (Math.abs(m-1)<1e-9?'':fmt(m,n-1)+'·')+'10'+supU(e<0?'−'+(-e):e);};
const sci=(x,n=3)=>{if(!isFinite(x))return'–';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return fmt(m,n-1)+'·10<sup>'+(e<0?'−'+(-e):e)+'</sup>';};
const lepes=mx=>{const r=mx/4,p=Math.pow(10,Math.floor(Math.log10(r))),q=r/p;return (q<=1?1:q<=2?2:q<=2.5?2.5:q<=5?5:10)*p;};
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
const W=900,H=410,PX=12,PY=8,PW=470,PH=394,PCX=PX+PW/2,PCY=PY+PH/2; // bal: ábra · jobb: grafikon
const GX=578,GY=58,GW=300,GH=290,RMAX=10;

SZ.reg('erotorveny',{cim:'A gravitációs erőtörvény',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const csk=[['er','távolság',1.5,10,0.1,c.r||3],['em','2. test (Hold-tömeg)',1,81,1,c.m||1],['ep','próbatest',1,100,1,c.mp||10],['ez','nagyítás',0,3.5,0.01,c.z||0]].map(([id,lab,mn,mx,st,v])=>`<div class="sl"><label for="${pre}${id}">${lab}</label><input type="range" id="${pre}${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output id="${pre}${id}o"></output></div>`).join('');
 const rejt=`<input type="range" id="${pre}hh" min="0.3" max="19.5" step="any" value="10" hidden><input type="range" id="${pre}hx" min="0.06" max="0.94" step="any" value="0.5" hidden><input type="range" id="${pre}hm" min="0" max="1" step="1" value="0" hidden><input type="range" id="${pre}px" min="-20" max="20" step="any" value="${c.px!==undefined?c.px:0}" hidden><input type="range" id="${pre}py" min="-20" max="20" step="any" value="${c.py!==undefined?c.py:3}" hidden>`;
 el.innerHTML=`<div class="szk">${gomb(pre,'mk','Két test')}${gomb(pre,'mt','Erőtér')}<span class="szk-sep"></span>${gomb(pre,'msz','Szintvonalak')}${gomb(pre,'mhz','A felszín közelében')}${csk}${rejt}</div><div class="plate" id="${pre}wf" style="background:${FEHER};touch-action:none"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 if(el.closest('.slide'))$('wr').style.display='none'; // vetítéskor a kiolvasósor helyett nagyobb ábra
 const P={mod:c.mod||'ket',sz:c.sz!==undefined?!!c.sz:true};
 const sor=id=>$(id).closest('.sl');
 function gomb_(){$('mk').classList.toggle('on',P.mod==='ket');$('mt').classList.toggle('on',P.mod==='ter');$('msz').classList.toggle('on',P.sz);
  const ter=P.mod==='ter';sor('er').style.display=ter?'none':'';sor('em').style.display=ter?'none':'';sor('ez').style.display=ter?'':'none';sor('ep').style.display=ter?'':'none';
  $('msz').style.display=ter&&!HOM()?'':'none';$('mhz').style.display=ter?'':'none';$('mhz').textContent=HOM()?'Vissza: centrális tér':'A felszín közelében';$('mhz').classList.toggle('on',HOM());if(ter)sor('ez').style.display=HOM()?'none':'';}
 const HOM=()=>P.mod==='ter'&&S2('hm')===1;
 const kesz=s=>svg(W,H,s.split('#F4F3F0').join(FEHER)); // a feliratok „glóriája” is fehér

 /* ---- grafikon: F(r) newtonban ---- */
 const gx=r=>GX+(r-1)/(RMAX-1)*GW;
 function grafikon(F1,kepl,ter,mark){let s='';const lp=lepes(F1),ymax=Math.max(F1,lp*Math.ceil(F1/lp-1e-9)),gy=F=>GY+GH-F/ymax*GH;
  s+=ln(GX,GY+GH,GX+GW+8,GY+GH,C.ink,1.4)+ln(GX,GY+GH,GX,GY-8,C.ink,1.4);
  for(let r=1;r<=RMAX;r++){s+=ln(gx(r),GY+GH,gx(r),GY+GH+5,C.ink,1)+T(gx(r),GY+GH+19,String(r),{s:13});}
  for(let F=0;F<=ymax*1.0001;F+=lp){const y=gy(F);s+=ln(GX-5,y,GX,y,C.ink,1)+T(GX-8,y+4,sciS(F,2),{s:13,a:'end'});if(F)s+=ln(GX,y,GX+GW,y,C.hair,1);}
  s+=T(GX+GW+6,GY+GH+38,'r (Föld-sugár)',{s:12,a:'end',c:C.ink2});s+=T(GX-8,GY-16,'F (N)',{s:13,a:'end',f:'STIX Two Text,serif',c:C.ink2});
  if(ter)s+=ter;
  let d='';for(let k=0;k<=200;k++){const r=1+(RMAX-1)*k/200;d+=(k?'L':'M')+gx(r).toFixed(1)+' '+gy(F1/r/r).toFixed(1);}
  s+=`<path d="${d}" fill="none" stroke="${C.a}" stroke-width="2.8"/>`;
  s+=kepl;
  if(mark)s+=mark(gy);
  return s;}
 // az erőtörvény képlete a grafikon fölött, nagyban
 const kepletF=(x,y)=>{const f=24;return Qi(x,y,'F',C.a,{s:f})+Qi(x+20,y,'=',C.ink,{s:f,i:0})+Qi(x+44,y,'γ',C.ink,{s:f})+Qi(x+92,y-13,'M·m',C.ink,{s:f,a:'middle'})+ln(x+64,y-6,x+120,y-6,C.ink,1.5)+Qi(x+92,y+19,'r²',C.ink,{s:f,a:'middle'});};
 const pont=(gy,r,F,c,lab,o={})=>{const x=gx(r),y=gy(F);return ln(x,y,x,GY+GH,c,1.2,'4 4')+ln(GX,y,x,y,c,1.2,'4 4')+`<circle cx="${x}" cy="${y}" r="${o.R||5.5}" fill="${c}" stroke="${C.ink}" stroke-width="1"/>`+(lab?T(x+10,y-10,lab,{s:o.s||14,a:'start',c,halo:1,f:o.f}):'');};

 /* ---- 1. Két test ---- */
 function ket(){const r=S2('er'),mH=S2('em'),m=mH*MH,F=G*MF*m/(r*RF)**2,F1=G*MF*m/RF**2;let s=SZ.DEFS;
  const ex=PX+70,ey=PCY-10,re=34,bx=ex+(r/RMAX)*(PW-110),rb=Math.max(6,re*Math.cbrt(m/MF));
  s+=ln(ex,ey+re+66,bx,ey+re+66,C.ink2,1.2)+ln(ex,ey+re+58,ex,ey+re+74,C.ink2,1.2)+ln(bx,ey+re+58,bx,ey+re+74,C.ink2,1.2)+Qi((ex+bx)/2-5,ey+re+92,'r',C.ink2,{s:20});
  s+=SZ.fx(`<circle cx="${ex}" cy="${ey}" r="${re}"/>`,C.wf)+T(ex,ey+5,'Föld',{s:13});
  s+=SZ.fx(`<circle cx="${bx}" cy="${ey}" r="${rb}"/>`,'#D6D5D1',1.3)+T(bx,ey+rb+17,mH===1?'Hold':fmt(mH,0)+' Hold-tömeg',{s:13});
  const L=26+150*Math.pow(1.5/r,2); // jól látható, a távolsággal érezhetően csökkenő nyíl (nem pontosan arányos)
  const ya=ey-re-26,yb=ey+re+22; // a két erő két külön „sávban”, hogy ne takarják egymást
  s+=ln(bx,ey-rb,bx,ya,C.ink2,1,'3 3')+arrow(bx,ya,bx-L,ya,C.a,3.4)+Qi(bx-L/2-6,ya-10,'F',C.a,{s:22});
  s+=ln(ex,ey+re,ex,yb,C.ink2,1,'3 3')+arrow(ex,yb,ex+L,yb,C.a,3.4)+Qi(ex+L/2-6,yb+26,'F',C.a,{s:22});
  s+=kepletF(GX+150,GY-26+8);
  s+=grafikon(F1,'',null,gy=>{let mk='';if(2*r<=RMAX)mk+=pont(gy,2*r,F/4,C.p,'2r: ¼',{R:4.5,s:14});if(3*r<=RMAX)mk+=pont(gy,3*r,F/9,C.p,'3r: ⅑',{R:4.5,s:14});return mk+pont(gy,r,F,C.a,'F = '+sciS(F,2)+' N',{R:7,s:17});});
  $('wf').innerHTML=kesz(s);$('ero').textContent=fmt(r,1)+' R';$('emo').textContent=fmt(mH,0);
  $('wr').innerHTML=rd('vonzóerő <i>F</i>',sci(F,3)+' N')+rd('távolság',fmt(r*RF/1000,0)+' km')+rd('a Föld gyorsulása',sci(F/MF,2)+' m/s²')+rd('a test gyorsulása',sci(F/m,3)+' m/s²');
  $('wv').innerHTML='A két erő egyenlő nagyságú, ellentétes irányú. Kétszeres távolságban az erő negyedére, háromszorosnál kilencedére csökken.';}

 /* ---- 2. Erőtér, nagyítással, próbatesttel ---- */
 let nez=null; // az utolsó rajz vetítése (húzáshoz)
 /* nagyításkor a próbatest a látómező ugyanazon pontjára kerül (a felszín fölött), így minden nagyításnál használható */
 const helyKepernyon=S2W=>S2W(PCX+PW*0.2,PY+PH*0.3);
 function probaHelyre(){const Z=Math.pow(10,S2('ez')),sc=36*Z,fy=1-1/Z;const [X,Y]=helyKepernyon((x,y)=>[(x-PCX)/sc,fy-(y-PCY)/sc]);$('px').value=X;$('py').value=Y;}
 function ter(){const ez=S2('ez'),Z=Math.pow(10,ez),s1=36,sc=s1*Z,fy=1-1/Z,mp=S2('ep'); // a nézet közepe: a Föld közepe (Z=1) → a felszín legfelső pontja
  const W2S=(X,Y)=>[PCX+X*sc,PCY-(Y-fy)*sc],S2W=(x,y)=>[(x-PCX)/sc,fy-(y-PCY)/sc];nez={W2S,S2W,sc};
  // a próbatest: ha kiesett a látómezőből (nagyításkor), a látómező felső harmadába kerül
  let pX=S2('px'),pY=S2('py');{const [qx,qy]=W2S(pX,pY);if(qx<PX+14||qx>PX+PW-14||qy<PY+14||qy>PY+PH-14||Math.hypot(pX,pY)<1){[pX,pY]=helyKepernyon(S2W);$('px').value=pX;$('py').value=pY;}}
  let s=SZ.DEFS+`<defs><clipPath id="${pre}cl"><rect x="${PX}" y="${PY}" width="${PW}" height="${PH}"/></clipPath></defs><g clip-path="url(#${pre}cl)">`;
  const [ox,oy]=W2S(0,0);
  let rmin=1e9,rmax=0,amin=1e9,amax=-1e9;const sp=48;
  for(let x=PX+sp/2;x<PX+PW;x+=sp)for(let y=PY+sp/2;y<PY+PH;y+=sp){const [X,Y]=S2W(x,y),r=Math.hypot(X,Y);if(r<1)continue;rmin=Math.min(rmin,r);rmax=Math.max(rmax,r);const a=Math.atan2(Y,X);amin=Math.min(amin,a);amax=Math.max(amax,a);}
  const rk=Math.max(...[[PX,PY],[PX+PW,PY],[PX,PY+PH],[PX+PW,PY+PH]].map(([x,y])=>{const [X,Y]=S2W(x,y);return Math.hypot(X,Y);}));
  // szintvonalak: egyenlő energialépcsők (U = −γMm/r)
  if(P.sz){const lo=Math.max(1,fy-PH/2/sc),hi=fy+PH/2/sc,dU=(1/lo-1/hi)/8;
   for(let k=0;k<60;k++){const u=1-k*dU;if(u<=0)break;const r=1/u;if(r>rk)break;if(r*sc<0.5)continue;
    s+=`<circle cx="${ox}" cy="${oy}" r="${r*sc}" fill="none" stroke="${C.g}" stroke-width="1.4" stroke-dasharray="7 5" opacity=".85"/>`;}}
  s+=`<circle cx="${ox}" cy="${oy}" r="${sc}" fill="${C.wf}" stroke="${C.ink}" stroke-width="1.6"/>`; // szűrő nélkül: a nagyítás akadásmentes
  // erőnyilak: mindenhol jól láthatók, befelé mutatnak, kifelé kissé rövidülnek (nem pontosan arányosak)
  for(let x=PX+sp/2;x<PX+PW;x+=sp)for(let y=PY+sp/2;y<PY+PH;y+=sp){const [X,Y]=S2W(x,y),r=Math.hypot(X,Y);const L=16+24/(r*r);if(r-L/sc<1.0001)continue;const ux=-X/r,uy=Y/r;
   s+=arrow(x-ux*L/2,y-uy*L/2,x+ux*L/2,y+uy*L/2,C.af,2.4);}
  // próbatest és a rá ható erő
  const pr=Math.hypot(pX,pY),Fp=mp*G0/(pr*pr),[qx,qy]=W2S(pX,pY),Lp=30+50/(pr*pr),ux=-pX/pr,uy=pY/pr;
  s+=arrow(qx,qy,qx+ux*Lp,qy+uy*Lp,C.a,4.2);
  s+=`<circle cx="${qx}" cy="${qy}" r="11" fill="#D6D5D1" stroke="${C.ink}" stroke-width="1.6"/>`+Qi(qx,qy+5,'m',C.ink,{s:15,a:'middle'});
  const fent=uy>=0,yF=fent?qy-22:qy+34,yH=fent?qy+30:qy-20; /* 2026.12.14.: a felirat egyben, középre igazítva – nem ugrik át a próbatest másik oldalára */
  s+=T(qx,yH,'h = '+((pr-1)*RF/1000>=100?fmt((pr-1)*RF/1000,0):fmt((pr-1)*RF/1000,1))+' km',{s:14,c:C.ink2,halo:1})+T(qx,yF,'<tspan font-family="STIX Two Text,serif" font-style="italic" font-size="22">F</tspan> = '+sciS(Fp,3)+' N',{s:18,a:'middle',c:C.a,halo:1});
  s+='</g>'+`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="none" stroke="${C.ink}" stroke-width="1.25"/>`;
  if(Z<4)s+=T(ox,oy+5,'Föld',{s:13});else s+=T(PX+PW-10,PY+PH-12,'a Föld felszíne',{s:13,a:'end',halo:1});
  const meret=PH/sc*RF/1000;
  s+=T(PX+10,PY+20,'látómező: '+(meret>=10?fmt(meret,0):fmt(meret,1))+' km',{s:12,a:'start',c:C.ink2,halo:1});
  // grafikon: a próbatestre ható erő és a látott tartomány sávja
  const r1=Math.max(1,rmin),r2=Math.min(RMAX,rmax);let band='';
  if(rmax>=1){const x1=gx(r1),x2=Math.max(gx(r2),x1+2);band=`<rect x="${x1}" y="${GY}" width="${x2-x1}" height="${GH}" fill="${C.hl}" opacity=".45"/>`+(x2-x1>70?T((x1+x2)/2,GY+16,'amit látunk',{s:12,c:C.ink2}):T(x2+6,GY+16,'← amit látunk',{s:12,c:C.ink2,a:'start'}));}
  s+=kepletF(GX+150,GY-26+8);
  s+=grafikon(mp*G0,'',band,gy=>pr<=RMAX?pont(gy,pr,Fp,C.a,'F = '+sciS(Fp,3)+' N',{R:7,s:17}):T(GX+GW,GY+GH-30,'a próbatest 10 R-nél messzebb van →',{s:12,a:'end',c:C.ink2}));
  const dg=rmax>=1?(1/(r1*r1)-1/(rmax*rmax))*(r1*r1):0,da=amax-amin,inh=Math.max(dg,da);
  $('wf').innerHTML=kesz(s);$('ezo').textContent='×'+(Z<10?fmt(Z,1):fmt(Z,0));$('epo').textContent=fmt(mp,0)+' kg';
  $('wr').innerHTML=rd('a próbatest távolsága',fmt(pr,2)+' R = '+fmt(pr*RF/1000,0)+' km')+rd('erő a próbatestre',sci(Fp,3)+' N')+rd('térerősség itt',sig(G0/(pr*pr),3)+' N/kg')+rd('a térerősség változása a látómezőben',(inh<0.001?'< 0,1':fmt(inh*100,inh<0.1?1:0))+' %');
  $('wv').innerHTML=vd('A látott tartományban az erőtér',inh<0.02,'homogén (párhuzamos, egyforma nyilak)','nem homogén – centrális');}

 /* ---- 3. A felszín közelében: külön nézet (20 km magas szelet), nincs nagyítás-animáció ---- */
 const HV=20; // km
 function hom(){const mp=S2('ep'),h=S2('hh'),fx=S2('hx');let s=SZ.DEFS;const gy0=PY+PH-46,ky=(gy0-PY-12)/HV,Y=hk=>gy0-hk*ky;
  nez=null;
  s+=`<rect x="${PX}" y="${gy0}" width="${PW}" height="${PY+PH-gy0}" fill="${C.wf}"/>`+ln(PX,gy0,PX+PW,gy0,C.ink,1.6)+T(PX+PW-10,PY+PH-14,'a Föld felszíne',{s:13,a:'end'});
  for(let k=0;k<=HV;k+=5){s+=ln(PX,Y(k),PX+8,Y(k),C.ink,1)+T(PX+12,Y(k)+4,k+' km',{s:12,a:'start',c:C.ink2});}
  const sp=48;for(let x=PX+60;x<PX+PW-10;x+=sp)for(let y=PY+30;y<gy0-20;y+=sp)s+=arrow(x,y-14,x,y+14,C.af,2.4);
  const qx=PX+fx*PW,qy=Y(h),F=mp*G0*(1/(1+h*1000/RF))**2;
  s+=arrow(qx,qy,qx,qy+58,C.a,4.2)+`<circle cx="${qx}" cy="${qy}" r="11" fill="#D6D5D1" stroke="${C.ink}" stroke-width="1.6"/>`+Qi(qx,qy+5,'m',C.ink,{s:15,a:'middle'});
  s+=T(qx,qy-22,'<tspan font-family="STIX Two Text,serif" font-style="italic" font-size="22">F</tspan> = '+sig(F,4)+' N',{s:18,a:'middle',c:C.a,halo:1})+T(qx+16,qy+30,'h = '+fmt(h,1)+' km',{s:14,a:'start',c:C.ink2,halo:1});
  s+=`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="none" stroke="${C.ink}" stroke-width="1.25"/>`;
  // grafikon: F(h) 0–20 km között – szinte vízszintes
  const F0=mp*G0,gxh=v=>GX+v/HV*GW,gyF=v=>GY+GH-v/(F0*1.15)*GH;
  s+=ln(GX,GY+GH,GX+GW+8,GY+GH,C.ink,1.4)+ln(GX,GY+GH,GX,GY-8,C.ink,1.4);
  for(let k=0;k<=HV;k+=5)s+=ln(gxh(k),GY+GH,gxh(k),GY+GH+5,C.ink,1)+T(gxh(k),GY+GH+19,String(k),{s:13});
  [0,.5,1].forEach(q=>{const y=gyF(F0*q);s+=ln(GX-5,y,GX,y,C.ink,1)+T(GX-8,y+4,sig(F0*q,3),{s:13,a:'end'});});
  s+=T(GX+GW+6,GY+GH+38,'h (km)',{s:12,a:'end',c:C.ink2})+T(GX-8,GY-16,'F (N)',{s:13,a:'end',f:'STIX Two Text,serif',c:C.ink2});
  let d='';for(let k=0;k<=40;k++){const hh=HV*k/40;d+=(k?'L':'M')+gxh(hh).toFixed(1)+' '+gyF(mp*G0/(1+hh*1000/RF)**2).toFixed(1);}
  s+=`<path d="${d}" fill="none" stroke="${C.a}" stroke-width="2.8"/>`+`<circle cx="${gxh(h)}" cy="${gyF(F)}" r="7" fill="${C.a}" stroke="${C.ink}"/>`;
  s+=T(GX+GW/2,GY+GH*0.55,'20 km-en is csak 0,6%-kal kisebb',{s:14,c:C.ink2});
  $('wf').innerHTML=kesz(s);$('epo').textContent=fmt(mp,0)+' kg';
  $('wr').innerHTML=rd('magasság',fmt(h,1)+' km')+rd('erő a próbatestre',sig(F,4)+' N')+rd('térerősség',sig(F/mp,4)+' N/kg');
  $('wv').innerHTML=vd('A felszín közelében az erőtér',true,'homogén: párhuzamos, egyforma nyilak, F ≈ mg','');}
 function draw(){gomb_();P.mod==='ter'?(HOM()?hom():ter()):ket();}
 ['er','em','ep','px','py','hh','hx','hm'].forEach(i=>$(i).addEventListener('input',draw));
 $('ez').addEventListener('input',()=>{probaHelyre();draw();});
 $('mk').onclick=()=>{P.mod='ket';draw();};$('mt').onclick=()=>{P.mod='ter';draw();};$('msz').onclick=()=>{P.sz=!P.sz;draw();};
 const lp=null;$('mhz').onclick=()=>{const e=$('hm');e.value=HOM()?0:1;e.dispatchEvent(new Event('input',{bubbles:true}));};
 /* a próbatest húzása: a rejtett csúszkák értékét állítjuk, 'input' eseménnyel (így a másik ablak is követi) */
 const wf=$('wf');let huz=false;
 const svgPont=ev=>{const sv=wf.querySelector('svg');if(!sv)return null;const p=sv.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;const m=sv.getScreenCTM();return m?p.matrixTransform(m.inverse()):null;};
 const allit=(id,v)=>{const e=$(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
 let huzH=false;const gy0H=PY+PH-46,kyH=(gy0H-PY-12)/20;
 wf.addEventListener('pointerdown',ev=>{if(!HOM())return;const q=svgPont(ev);if(!q)return;const qx=PX+S2('hx')*PW,qy=gy0H-S2('hh')*kyH;if(Math.hypot(q.x-qx,q.y-qy)<26){huzH=true;wf.setPointerCapture(ev.pointerId);ev.preventDefault();}});
 wf.addEventListener('pointermove',ev=>{if(!huzH)return;const q=svgPont(ev);if(!q)return;allit('hx',Math.max(0.06,Math.min(0.94,(q.x-PX)/PW)));allit('hh',Math.max(0.3,Math.min(19.5,(gy0H-q.y)/kyH)));});
 ['pointerup','pointercancel'].forEach(t=>wf.addEventListener(t,()=>{huzH=false;}));
 wf.addEventListener('pointerdown',ev=>{if(P.mod!=='ter'||HOM()||!nez)return;const q=svgPont(ev);if(!q)return;const [qx,qy]=nez.W2S(S2('px'),S2('py'));
  if(Math.hypot(q.x-qx,q.y-qy)<26){huz=true;wf.setPointerCapture(ev.pointerId);ev.preventDefault();}});
 wf.addEventListener('pointermove',ev=>{if(!huz)return;const q=svgPont(ev);if(!q)return;const x=Math.min(PX+PW-14,Math.max(PX+14,q.x)),y=Math.min(PY+PH-14,Math.max(PY+14,q.y));let [X,Y]=nez.S2W(x,y);const r=Math.hypot(X,Y);
  const rm=1+13/nez.sc;if(r<rm){const k=rm/(r||1);X=r?X*k:0;Y=r?Y*k:rm;}allit('px',X);allit('py',Y);});
 const vege=()=>{huz=false;};wf.addEventListener('pointerup',vege);wf.addEventListener('pointercancel',vege);
 draw();return {stop(){if(lp)lp.stop();}};}});
})();
