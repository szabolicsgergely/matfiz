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
const GX=572,GY=58,GW=262,GH=290,RMAX=10;
/* kör: óriási sugárnál (ráközelítéskor) csak a látható ív, sokszögként – a böngésző így nem akad meg */
function kor(ox,oy,R,tele,attr){if(R<3000)return `<circle cx="${ox}" cy="${oy}" r="${R}" ${attr}/>`;
 const x1=PX-60,x2=PX+PW+60,t1=Math.acos(Math.max(-1,Math.min(1,(x2-ox)/R))),t2=Math.acos(Math.max(-1,Math.min(1,(x1-ox)/R)));let d='';
 for(let k=0;k<=60;k++){const t=t1+(t2-t1)*k/60;d+=(k?'L':'M')+(ox+R*Math.cos(t)).toFixed(1)+' '+(oy-R*Math.sin(t)).toFixed(1);}
 if(tele)d+=`L${x1} ${PY+PH+60}L${x2} ${PY+PH+60}Z`;return `<path d="${d}" ${attr}/>`;}
/* egyszerű perspektivikus kamera a 3D nézethez */
function kamera(yaw,pitch,cx,cy,sc,dist){const a=Math.cos(yaw),b=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 return (x,y,z)=>{const x1=x*a+z*b,z1=-x*b+z*a;const y2=y*cp-z1*sp,z2=y*sp+z1*cp;const k=dist/(dist+z2);return [cx+x1*sc*k,cy-y2*sc*k,z2,k];};}

SZ.reg('erotorveny',{cim:'A gravitációs erőtörvény',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const csk=[['er','távolság',1.5,10,0.1,c.r||3],['em','2. test (Hold-tömeg)',1,81,1,c.m||1],['ep','próbatest',1,100,1,c.mp||10],['ez','nagyítás',0,3.5,0.01,c.z||0],['dr','felület távolsága',1,3,0.01,1]].map(([id,lab,mn,mx,st,v])=>`<div class="sl"><label for="${pre}${id}">${lab}</label><input type="range" id="${pre}${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output id="${pre}${id}o"></output></div>`).join('');
 const rejt=`<input type="range" id="${pre}sz" min="0" max="1" step="1" value="${c.sz===0||c.sz===false?0:1}" hidden><input type="range" id="${pre}md" min="0" max="2" step="1" value="${c.md||0}" hidden><input type="range" id="${pre}zt" min="0" max="1" step="1" value="0" hidden><input type="range" id="${pre}d3" min="0" max="1" step="1" value="0" hidden><input type="range" id="${pre}yw" min="-20" max="20" step="any" value="-0.6" hidden><input type="range" id="${pre}pt" min="-2" max="2" step="any" value="0.35" hidden><input type="range" id="${pre}px" min="-20" max="20" step="any" value="${c.px!==undefined?c.px:0}" hidden><input type="range" id="${pre}py" min="-20" max="20" step="any" value="${c.py!==undefined?c.py:3}" hidden>`;
 el.innerHTML=`<div class="szk">${gomb(pre,'mk','Két test')}${gomb(pre,'mt','Erőtér')}<span class="szk-sep"></span>${gomb(pre,'m0','Erő')}${gomb(pre,'m1','Térerősség')}${gomb(pre,'m2','Helyzeti energia')}<span class="szk-sep" id="${pre}msep"></span>${gomb(pre,'msz','Energiaszintek')}${gomb(pre,'mhz','Ráközelítés a felszínre')}${gomb(pre,'m3d','3D: miért 1/r²?')}${csk}${rejt}</div><div class="plate" id="${pre}wf" style="background:${FEHER};touch-action:none"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 if(el.closest('.slide'))$('wr').style.display='none'; // vetítéskor a kiolvasósor helyett nagyobb ábra
 const P={mod:c.mod||'ket'};const SZV=()=>S2('sz')===1,MD=()=>S2('md');
 const sor=id=>$(id).closest('.sl');
 function gomb_(){$('mk').classList.toggle('on',P.mod==='ket');$('mt').classList.toggle('on',P.mod==='ter');$('msz').classList.toggle('on',SZV());
  const ter=P.mod==='ter';[0,1,2].forEach(k=>{$('m'+k).classList.toggle('on',MD()===k);$('m'+k).style.display=ter&&!D3()?'':'none';});$('msep').style.display=ter&&!D3()?'':'none';sor('er').style.display=ter?'none':'';sor('em').style.display=ter?'none':'';sor('ez').style.display=ter?'':'none';sor('ep').style.display=ter?'':'none';
  const d3=D3();$('msz').style.display=ter&&!d3?'':'none';$('mhz').style.display=ter&&!d3?'':'none';$('m3d').style.display=ter?'':'none';$('m3d').classList.toggle('on',d3);
  $('mhz').textContent=S2('zt')===1?'Vissza: az egész Föld':'Ráközelítés a felszínre';$('mhz').classList.toggle('on',S2('zt')===1);if(ter&&d3){sor('ez').style.display='none';sor('ep').style.display='none';}sor('dr').style.display=ter&&d3?'':'none';}
 const D3=()=>P.mod==='ter'&&S2('d3')===1;
 const kesz=s=>svg(W,H,s.split('#F4F3F0').join(FEHER)); // a feliratok „glóriája” is fehér

 /* ---- grafikon: F(r) newtonban ---- */
 const gx=r=>GX+(r-1)/(RMAX-1)*GW;
 function grafikon(F1,kepl,ter,mark,md=0){let s='';const neg=md===2,lp=lepes(F1),ymax=Math.max(F1,lp*Math.ceil(F1/lp-1e-9)),gy=neg?(F=>GY-F/ymax*GH):(F=>GY+GH-F/ymax*GH);
  s+=ln(GX,GY+GH,GX+GW+8,GY+GH,neg?C.hair:C.ink,1.4)+ln(GX,GY+GH,GX,GY-8,C.ink,1.4)+(neg?ln(GX,GY,GX+GW+8,GY,C.ink,1.4):'');
  for(let r=1;r<=RMAX;r++){s+=ln(gx(r),GY+GH,gx(r),GY+GH+5,C.ink,1)+T(gx(r),GY+GH+19,String(r),{s:13});}
  for(let F=0;F<=ymax*1.0001;F+=lp){const v=neg?-F:F,y=gy(v);s+=ln(GX-5,y,GX,y,C.ink,1)+T(GX-8,y+4,(neg&&F?'−':'')+sciS(F,2),{s:13,a:'end'});if(F)s+=ln(GX,y,GX+GW,y,C.hair,1);}
  s+=T(GX+GW+6,GY+GH+38,'r (Föld-sugár)',{s:12,a:'end',c:C.ink2});s+=T(GX-8,GY-16,['F (N)','g (N/kg)','E (J)'][md],{s:13,a:'end',f:'STIX Two Text,serif',c:C.ink2});
  if(ter)s+=ter;
  let d='';for(let k=0;k<=200;k++){const r=1+(RMAX-1)*k/200;d+=(k?'L':'M')+gx(r).toFixed(1)+' '+gy(neg?-F1/r:F1/r/r).toFixed(1);}
  s+=`<path d="${d}" fill="none" stroke="${neg?C.g:C.a}" stroke-width="2.8"/>`;
  s+=kepl;
  if(mark)s+=mark(gy);
  return s;}
 // az erőtörvény képlete a grafikon fölött, nagyban
 const kepletF=(x,y,md=0)=>{const f=24,c=md===2?C.g:C.a,neg=md===2?'−':'';return Qi(x,y,['F','g','E'][md],c,{s:f})+Qi(x+20,y,'= '+neg,C.ink,{s:f,i:0})+Qi(x+44+(neg?14:0),y,'γ',C.ink,{s:f})+Qi(x+92+(neg?14:0),y-13,md===1?'M':'M·m',C.ink,{s:f,a:'middle'})+ln(x+64+(neg?14:0),y-6,x+120+(neg?14:0),y-6,C.ink,1.5)+Qi(x+92+(neg?14:0),y+19,md===2?'r':'r²',C.ink,{s:f,a:'middle'});};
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
  let rmin=1e9,rmax=0,amin=1e9,amax=-1e9;const sp=36;
  for(let x=PX+sp/2;x<PX+PW;x+=sp)for(let y=PY+sp/2;y<PY+PH;y+=sp){const [X,Y]=S2W(x,y),r=Math.hypot(X,Y);if(r<1)continue;rmin=Math.min(rmin,r);rmax=Math.max(rmax,r);const a=Math.atan2(Y,X);amin=Math.min(amin,a);amax=Math.max(amax,a);}
  const rk=Math.max(...[[PX,PY],[PX+PW,PY],[PX,PY+PH],[PX+PW,PY+PH]].map(([x,y])=>{const [X,Y]=S2W(x,y);return Math.hypot(X,Y);}));
  // szintvonalak: egyenlő energialépcsők (U = −γMm/r)
  const md=MD();if(SZV()){const lo=Math.max(1,fy-PH/2/sc),hi=fy+PH/2/sc,dU=(1/lo-1/hi)/8;
   for(let k=0;k<60;k++){const u=1-k*dU;if(u<=0)break;const r=1/u;if(r>rk)break;if(r*sc<0.5)continue;
    s+=kor(ox,oy,r*sc,false,`fill="none" stroke="${C.g}" stroke-width="1.4" stroke-dasharray="7 5" opacity=".85"`);}}
  s+=kor(ox,oy,sc,true,`fill="${C.wf}" stroke="${C.ink}" stroke-width="1.6"`); // óriási sugárnál csak a látható ív (a nagyítás így akadásmentes)
  // erőnyilak: mindenhol jól láthatók, befelé mutatnak, kifelé kissé rövidülnek (nem pontosan arányosak)
  /* 2026.12.14.: sűrűbb rács, a Földhöz közelebb hosszabb nyilak (jelzésszerűen ∼1/r²) */
  const sp2=36;for(let x=PX+sp2/2;x<PX+PW;x+=sp2)for(let y=PY+sp2/2;y<PY+PH;y+=sp2){const [X,Y]=S2W(x,y),r=Math.hypot(X,Y);const L=Math.min(33,11+30/(r*r));if(r-L/sc<1)continue;const ux=-X/r,uy=Y/r;
   s+=(md===2?'<g opacity=".22">':'')+arrow(x-ux*L/2,y-uy*L/2,x+ux*L/2,y+uy*L/2,C.af,2.4)+(md===2?'</g>':'');}
  // próbatest és a rá ható erő
  const pr=Math.hypot(pX,pY),Fp=mp*G0/(pr*pr),[qx,qy]=W2S(pX,pY),Lp=30+50/(pr*pr),ux=-pX/pr,uy=pY/pr;
  const gp=G0/(pr*pr),Ep=-mp*G0*RF/pr,dE=mp*G0*RF*(1-1/pr);if(md!==2)s+=arrow(qx,qy,qx+ux*Lp,qy+uy*Lp,C.a,4.2);
  s+=`<circle cx="${qx}" cy="${qy}" r="11" fill="#D6D5D1" stroke="${C.ink}" stroke-width="1.6"/>`+Qi(qx,qy+5,'m',C.ink,{s:15,a:'middle'});
  const fent=uy>=0,yF=fent?qy-22:qy+34,yH=fent?qy+30:qy-20; /* 2026.12.14.: a felirat egyben, középre igazítva – nem ugrik át a próbatest másik oldalára */
  s+=T(qx,yH,'h = '+((pr-1)*RF/1000>=100?fmt((pr-1)*RF/1000,0):fmt((pr-1)*RF/1000,1))+' km',{s:14,c:C.ink2,halo:1})+T(qx,yF,'<tspan font-family="STIX Two Text,serif" font-style="italic" font-size="22">'+['F','g','E'][md]+'</tspan> = '+[sciS(Fp,3)+' N',sciS(gp,3)+' N/kg','−'+sciS(-Ep,3)+' J'][md],{s:18,a:'middle',c:md===2?C.g:C.a,halo:1});
  s+='</g>'+`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="none" stroke="${C.ink}" stroke-width="1.25"/>`;
  if(Z<4)s+=T(ox,oy+5,'Föld',{s:13});else s+=T(PX+PW-10,PY+PH-12,'a Föld felszíne',{s:13,a:'end',halo:1});
  if(SZV())s+=T(PX+10,PY+PH-12,'zöld szaggatott: energiaszintek (egyenlő ΔE lépcsők)',{s:12,a:'start',c:C.g,halo:1});
  const meret=PH/sc*RF/1000;
  s+=T(PX+10,PY+20,'látómező: '+(meret>=10?fmt(meret,0):fmt(meret,1))+' km',{s:12,a:'start',c:C.ink2,halo:1});
  // grafikon: a próbatestre ható erő és a látott tartomány sávja
  const r1=Math.max(1,rmin),r2=Math.min(RMAX,rmax);let band='';
  if(rmax>=1){const x1=gx(r1),x2=Math.max(gx(r2),x1+2);band=`<rect x="${x1}" y="${GY}" width="${x2-x1}" height="${GH}" fill="${C.hl}" opacity=".45"/>`+(x2-x1>70?T((x1+x2)/2,GY+16,'amit látunk',{s:12,c:C.ink2}):T(x2+6,GY+16,'← amit látunk',{s:12,c:C.ink2,a:'start'}));}
  s+=md===2?kepletF(GX+120,GY+GH-70,2):kepletF(GX+150,GY-26+8,md);
  if(md===0)s+=gTengely(mp);
  const V1=[mp*G0,G0,mp*G0*RF][md],Vp=[Fp,gp,Ep][md],lab=[F=>'F = '+sciS(F,3)+' N',g=>'g = '+sciS(g,3)+' N/kg',E=>'E = −'+sciS(-E,3)+' J'][md];
  s+=grafikon(V1,'',band,gy=>pr<=RMAX?pont(gy,pr,Vp,md===2?C.g:C.a,lab(Vp),{R:7,s:17}):T(GX+GW,GY+GH-30,'a próbatest 10 R-nél messzebb van →',{s:12,a:'end',c:C.ink2}),md);
  const dg=rmax>=1?(1/(r1*r1)-1/(rmax*rmax))*(r1*r1):0,da=amax-amin,inh=Math.max(dg,da);
  $('wf').innerHTML=kesz(s);$('ezo').textContent='×'+(Z<10?fmt(Z,1):fmt(Z,0));$('epo').textContent=fmt(mp,0)+' kg';
  $('wr').innerHTML=rd('a próbatest távolsága',fmt(pr,2)+' R = '+fmt(pr*RF/1000,0)+' km')+rd('erő a próbatestre',sci(Fp,3)+' N')+rd('térerősség itt',sig(G0/(pr*pr),3)+' N/kg')+rd('a térerősség változása a látómezőben',(inh<0.001?'< 0,1':fmt(inh*100,inh<0.1?1:0))+' %');
  if(md===2)$('wv').innerHTML=`<span>Helyzeti energia (nulla a végtelenben): <i>E</i> = −γ<i>Mm</i>/<i>r</i> = <span style="font-weight:700">−${sci(-Ep,3)} J</span> · a felszínhez képest Δ<i>E</i> = ${sci(dE,3)} J`+(pr<1.01?` ≈ <i>mgh</i> = ${sci(mp*G0*(pr-1)*RF,3)} J</span>`:'</span>');else $('wv').innerHTML=`<span>Térerősség a próbatest helyén: <i>g</i> = <i>F</i>/<i>m</i> = <span style="font-weight:700">${sig(G0/(pr*pr),3)} N/kg</span> · </span>`+vd('a látott tartományban az erőtér',inh<0.02,'homogén (párhuzamos, egyforma nyilak)','centrális');}


 /* jobb oldali tengely: a gravitációs térerősség (N/kg) – ugyanaz a görbe, F/m-mel átskálázva (m-től független) */
 function gTengely(mp){const F1=mp*G0,lp=lepes(F1),ymax=Math.max(F1,lp*Math.ceil(F1/lp-1e-9)),gy=F=>GY+GH-F/ymax*GH;let s=ln(GX+GW+8,GY+GH,GX+GW+8,GY-8,C.ink2,1.2);
  for(let F=0;F<=ymax*1.0001;F+=lp){const y=gy(F);s+=ln(GX+GW+8,y,GX+GW+13,y,C.ink2,1)+T(GX+GW+16,y+4,sig(F/mp,3),{s:12,a:'start',c:C.ink2});}
  return s+T(GX+GW+16,GY-16,'g (N/kg)',{s:13,a:'start',f:'STIX Two Text,serif',c:C.ink2});}

 /* ---- 3D: miért 1/r²? (2026.12.14. éjjel: a korábbi „1/r²” ábra mintájára) – a Föld középpontjából induló gúla;
    r, 2r, 3r távolságban 1, 4, 9 egységnyi felület; húzással a gúla forog, a Föld áll ---- */
 const poly=(pts,fill,stroke,w=1.2,op=1)=>`<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" fill-opacity="${op}"/>`;
 const vonal=(a,b,c,w=1.2)=>ln(a[0].toFixed(1),a[1].toFixed(1),b[0].toFixed(1),b[1].toFixed(1),c,w);
 function ter3d(){let s=SZ.DEFS;const r=S2('dr'),RF3=0.45,sc=66,cx=PX+190,cy=PCY-4;
  const cam=kamera(S2('yw'),S2('pt'),cx,cy,sc,8),pt=(x,u,v)=>cam(x,u*x,v*x),o=cam(0,0,0),el_=[];
  // erővonalak: a Föld felszínéről indulnak, a gúla belsejében (5×5 irány)
  const n=4;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=-.5+i/n,v=-.5+j/n,m=Math.hypot(1,u,v),k=RF3/m;const a=pt(k,u,v),b=pt(3.2,u,v);
   const szel=i===0||i===n||j===0||j===n;el_.push([(a[2]+b[2])/2+5,vonal(a,b,szel?C.ink2:C.af,szel?1.4:1.3)]);}
  // minden irányban erővonalak (egyenletes eloszlás a gömbön), a gúlán kívül halványabban
  {const N=70,ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,rr=Math.sqrt(1-y*y),t=ga*i,d=[rr*Math.cos(t),y,rr*Math.sin(t)];
   if(d[0]>0&&Math.abs(d[1]/d[0])<=.5&&Math.abs(d[2]/d[0])<=.5)continue; // a gúlán belül már van vonal
   const a=cam(d[0]*RF3,d[1]*RF3,d[2]*RF3),b=cam(d[0]*3.2,d[1]*3.2,d[2]*3.2);el_.push([(a[2]+b[2])/2+5,vonal(a,b,C.af,1.1)]);}}
  const lap=(R,kiem)=>{let q=poly([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>pt(R,u,v)),kiem?C.hl:'#EEEDE9',C.ink,kiem?1.8:1.1,kiem?.75:.55);
   const N=Math.round(R);if(Math.abs(R-N)<0.02)for(let k=1;k<N;k++)q+=vonal(pt(R,-.5+k/N,-.5),pt(R,-.5+k/N,.5),C.ink,1)+vonal(pt(R,-.5,-.5+k/N),pt(R,.5,-.5+k/N),C.ink,1);return q;};
  [1,2,3].forEach(R=>{if(Math.abs(R-r)>0.02)el_.push([pt(R,0,0)[2],lap(R,false)]);});el_.push([pt(r,0,0)[2]-0.01,lap(r,true)]);
  {let q='';for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const P_=pt(r,-.5+i/n,-.5+j/n);q+=`<circle cx="${P_[0].toFixed(1)}" cy="${P_[1].toFixed(1)}" r="4" fill="${C.a}" stroke="${C.ink}" stroke-width=".8"/>`;}
   el_.push([pt(r,0,0)[2]-0.02,q]);}
  // a Föld: áll (a vetítésben mindig ugyanaz a kör), a gúla csúcsa a középpontjában
  el_.push([o[2],`<circle cx="${o[0]}" cy="${o[1]}" r="${(RF3*sc*o[3]).toFixed(1)}" fill="${C.wf}" stroke="${C.ink}" stroke-width="1.6"/>`+T(o[0],o[1]+5,'Föld',{s:13})]);
  s+=`<defs><clipPath id="${pre}c3"><rect x="${PX}" y="${PY}" width="${PW}" height="${PH}"/></clipPath></defs><g clip-path="url(#${pre}c3)">`;el_.sort((a,b)=>b[0]-a[0]).forEach(e=>s+=e[1]);
  [1,2,3].forEach(R=>{const p=pt(R,.5,-.5);s+=Qi(p[0]+6,p[1]+18,R===1?'r':R+'r',C.ink2,{s:16,i:0});});
  s+='</g>'+T(PX+10,PY+24,'a sárga felületet mindig '+(n+1)*(n+1)+' erővonal döfi át (piros pöttyök)',{s:15,a:'start',c:C.a,halo:1})+T(PX+10,PY+PH-12,'húzd az ábrát: a gúla forog',{s:12,a:'start',c:C.ink2});
  s+=`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="none" stroke="${C.ink}" stroke-width="1.25"/>`;
  // jobb oldal: egységnyi felületre jutó vonalak (az erő) a távolság függvényében
  const gx=x=>GX+(x-1)/2*GW,gy=v=>GY+GH-v*GH;
  s+=ln(GX,GY+GH,GX+GW+6,GY+GH,C.ink,1.4)+ln(GX,GY+GH,GX,GY-6,C.ink,1.4);[1,2,3].forEach(x=>s+=ln(gx(x),GY+GH,gx(x),GY+GH+5,C.ink,1)+T(gx(x),GY+GH+20,x===1?'r':x+'r',{s:13}));
  [[0,'0'],[1/9,'⅑'],[.25,'¼'],[1,'1']].forEach(([v,t])=>s+=ln(GX-5,gy(v),GX,gy(v),C.ink,1)+T(GX-8,gy(v)+4,t,{s:13,a:'end'})+(v?ln(GX,gy(v),GX+GW,gy(v),C.hair,1):''));
  let d='';for(let k=0;k<=80;k++){const x=1+2*k/80;d+=(k?'L':'M')+gx(x).toFixed(1)+' '+gy(1/x/x).toFixed(1);}
  s+=`<path d="${d}" fill="none" stroke="${C.a}" stroke-width="3"/>`+`<circle cx="${gx(r)}" cy="${gy(1/r/r)}" r="7" fill="${C.a}" stroke="${C.ink}"/>`;
  s+=T(GX,GY-24,'egységnyi felületre jutó vonalak (erő)',{s:13,a:'start',c:C.ink2})+Qi(gx(1.6),gy(1/1.6/1.6)+34,'∼ 1/r²',C.a,{s:18,i:0});
  $('wf').innerHTML=kesz(s);$('dro').textContent=(Math.abs(r-1)<0.005?'':fmt(r,2))+' r';
  $('wv').innerHTML=`<span>${fmt(r,1)}-szer messzebb a felület <b style="padding:0">${fmt(r*r,1)}-szer</b> nagyobb (gömbön: 4π<i>r</i>²), ugyanannyi erővonal ${fmt(r*r,1)}-szer ritkábban: <b style="padding:0"><i>F</i> ∼ 1/<i>r</i>²</b></span>`;}
 function draw(){gomb_();P.mod==='ter'?(D3()?ter3d():ter()):ket();}
 ['er','em','ep','px','py','d3','yw','pt','sz','md','dr'].forEach(i=>$(i).addEventListener('input',draw));
 /* ráközelítés: a 'zt' rejtett csúszka a cél (0/1); mindkét ablak maga animálja a nagyítást (folyamatos zoom, ugyanaz a grafikon) */
 let anim=null;$('zt').addEventListener('input',()=>{const e=$('ez'),a=+e.value,b=S2('zt')===1?3.5:0,t0=performance.now(),dur=1800;if(anim)cancelAnimationFrame(anim);
  const lep=now=>{const u=Math.min(1,(now-t0)/dur),k=u<.5?2*u*u:1-2*(1-u)*(1-u);e.value=a+(b-a)*k;probaHelyre();draw();if(u<1)anim=requestAnimationFrame(lep);else anim=null;};anim=requestAnimationFrame(lep);});
 $('ez').addEventListener('input',()=>{probaHelyre();draw();});
 $('mk').onclick=()=>{P.mod='ket';draw();};$('mt').onclick=()=>{P.mod='ter';draw();};$('msz').onclick=()=>kapcs('sz');[0,1,2].forEach(k=>{$('m'+k).onclick=()=>allit('md',k);});
 const lp=null;const kapcs=id=>{const e=$(id);e.value=S2(id)===1?0:1;e.dispatchEvent(new Event('input',{bubbles:true}));};
 $('mhz').onclick=()=>kapcs('zt');$('m3d').onclick=()=>kapcs('d3');
 /* a próbatest húzása: a rejtett csúszkák értékét állítjuk, 'input' eseménnyel (így a másik ablak is követi) */
 const wf=$('wf');let huz=false;
 const svgPont=ev=>{const sv=wf.querySelector('svg');if(!sv)return null;const p=sv.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;const m=sv.getScreenCTM();return m?p.matrixTransform(m.inverse()):null;};
 const allit=(id,v)=>{const e=$(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
 /* 3D nézet forgatása húzással */
 let fh=null;wf.addEventListener('pointerdown',ev=>{if(!D3())return;fh=[ev.clientX,ev.clientY,S2('yw'),S2('pt')];wf.setPointerCapture(ev.pointerId);ev.preventDefault();});
 wf.addEventListener('pointermove',ev=>{if(!fh)return;const k=wf.clientWidth||900;allit('yw',fh[2]+(ev.clientX-fh[0])/k*3.2);allit('pt',Math.max(-1.3,Math.min(1.3,fh[3]+(ev.clientY-fh[1])/k*3.2)));});
 ['pointerup','pointercancel'].forEach(t=>wf.addEventListener(t,()=>{fh=null;}));
 wf.addEventListener('pointerdown',ev=>{if(P.mod!=='ter'||D3()||!nez)return;const q=svgPont(ev);if(!q)return;const [qx,qy]=nez.W2S(S2('px'),S2('py'));
  if(Math.hypot(q.x-qx,q.y-qy)<26){huz=true;wf.setPointerCapture(ev.pointerId);ev.preventDefault();}});
 wf.addEventListener('pointermove',ev=>{if(!huz)return;const q=svgPont(ev);if(!q)return;const x=Math.min(PX+PW-14,Math.max(PX+14,q.x)),y=Math.min(PY+PH-14,Math.max(PY+14,q.y));let [X,Y]=nez.S2W(x,y);const r=Math.hypot(X,Y);
  const rm=1+13/nez.sc;if(r<rm){const k=rm/(r||1);X=r?X*k:0;Y=r?Y*k:rm;}allit('px',X);allit('py',Y);});
 const vege=()=>{huz=false;};wf.addEventListener('pointerup',vege);wf.addEventListener('pointercancel',vege);
 draw();return {stop(){if(lp)lp.stop();}};}});
})();
