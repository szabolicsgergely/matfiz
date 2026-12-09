/* Kúpinga – közös szimulációs modul (feladatoldal, bemutató). Forrás: KG2 feladatoldal. */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
function bars(x,y,w,need,have,l1,l2){const mx=Math.max(need,have)*1.15||1,h=110,b=(v,c,xx,l)=>`${SZ.fx(`<rect x="${xx}" y="${y+h-h*v/mx}" width="${w}" height="${h*v/mx}"/>`,c,1.2)}`+T(xx+w/2,y+h+14,l,{s:10.5});
 return ln(x-6,y+h,x+2*w+22,y+h)+b(need,C.af,x,l1)+b(have,C.gf,x+w+16,l2);}
SZ.reg('kupinga',{cim:'Kúpinga',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);const UI=(e,cap,sl)=>SZ.UI(e,cap,sl,pre);let anim=null;
const P=c.mode==='pend';UI(el,P?'Kúpinga: fonálerő, nehézségi erő, eredő':'Kúpinga a patak fölött',P?[['kT','periódusidő (s)',0.5,2,0.01,c.T],['kl','fonálhossz (cm)',20,100,1,c.L*100],['kmm','tömeg (g)',50,300,10,c.m*1000]]:[['kw','a patak szélessége (m)',8,14,0.1,c.w||12],['km','tömeg (kg)',40,120,5,c.m],['kk','a karabíner teherbírása (N)',600,2000,50,c.Kmax]]);
 const draw=()=>{let phi,m=P?S2('kmm')/1000:S2('km'),L=P?S2('kl')/100:S2('kl'),pw0=P?0:S2('kw'),Kmax=P?0:S2('kk'),T0=0;if(P){T0=S2('kT');const cs=10*T0*T0/(4*Math.PI*Math.PI*L);phi=cs>=1?0:Math.acos(cs)/D;}else phi=S2('kp');
  const r=L*Math.sin(phi*D),K=m*10/Math.cos(phi*D),v=Math.sqrt(10*r*Math.tan(phi*D)),sc=P?Math.min(300,160/L):Math.min(20,190/L);
  const ox=180,oy=24,bx=ox+r*sc*(P?1:1),by=oy+L*Math.cos(phi*D)*sc;let s=ln(ox-90,oy,ox+90,oy,C.ink,P?2:4)+ln(ox,oy,ox,oy+L*sc+10,C.ink2,1,'3 4');
  if(!P){const pw=pw0*sc/2;s+=`${SZ.fx(`<rect x="${ox-pw}" y="${oy+L*sc+30}" width="${2*pw}" height="10"/>`,'#AAD8EC',1)}`+T(ox,oy+L*sc+56,'patak: '+fmt(pw0,1)+' m',{s:11});}
  s+=`<ellipse cx="${ox}" cy="${by}" rx="${Math.max(1,r*sc)}" ry="${Math.max(1,r*sc*.18)}" fill="none" stroke="${C.ink2}" stroke-dasharray="4 4"/>`+ln(ox,oy,bx,by,C.ink,1.6);
  const fs=P?7/m:0.07,kx=-Math.sin(phi*D),ky=-Math.cos(phi*D);
  s+=arrow(bx,by,bx+kx*K*fs*(P?1:1)*(P?1:1),by+ky*K*fs,C.o,2.6)+lab(bx+kx*K*fs-14,by+ky*K*fs+4,'K',C.o);
  s+=arrow(bx,by,bx,by+m*10*fs,C.g,2.6)+lab(bx+6,by+m*10*fs,'mg',C.g);
  if(phi>1)s+=arrow(bx,by,bx-m*10*Math.tan(phi*D)*fs,by,C.a,2.2)+T(bx-m*10*Math.tan(phi*D)*fs/2,by-6,'eredő',{s:10.5,c:C.a});
  s+=`${SZ.fx(`<circle cx="${bx}" cy="${by}" r="${P?7:9}"/>`,'#E2E1DD',1.2)}`;
  $('wf').innerHTML=svg(360,Math.max(P?220:250,oy+L*sc+(P?40:70)),s);$('klo').textContent=P?S2('kl')+' cm':fmt(L,1)+' m';
  if(P){$('kTo').textContent=fmt(T0,2)+' s';$('kmmo').textContent=S2('kmm')+' g';$('wr').innerHTML=rd('φ',fmt(phi,1)+'°')+rd('r',fmt(r*100,1)+' cm')+rd('fonálerő',fmt(K,2)+' N');$('wv').innerHTML=phi===0?`<b class="n">ilyen lassan nem kering kúpingaként (T ≤ ${fmt(2*Math.PI*Math.sqrt(L/10),2)} s)</b>`:vd('Legalább 30°',phi>=30,'igen','nem');}
  else{$('kpo').textContent=fmt(phi,1)+'°';$('kmo').textContent=m+' kg';$('kwo').textContent=fmt(pw0,1)+' m';$('kko').textContent=S2('kk')+' N';$('wr').innerHTML=rd('kör átmérője',fmt(2*r,1)+' m')+rd('kötélerő',fmt(K,0)+' N')+rd('sebesség',fmt(v,1)+' m/s');
   $('wv').innerHTML=vd('A karabíner',K<=Kmax,'bírja','elszakad')+' · '+vd('Átér a túlpartra',2*r>=pw0-.05,'igen','nem');}};
 /* patak: sematikus, animált kúpinga (a diák körbe lendül), erők és komponensek kapcsolhatók */
 let th=0,erok=true,komp=false,lp=null;
 if(!P){$('wr').insertAdjacentHTML('beforebegin',`<div style="margin-top:6px"><button class="btn on" type="button" id="${pre}ke">Erők</button><button class="btn" type="button" id="${pre}kc">Komponensek</button></div>`);
  $('ke').onclick=()=>{erok=!erok;$('ke').classList.toggle('on',erok);drawPatak();};$('kc').onclick=()=>{komp=!komp;$('kc').classList.toggle('on',komp);drawPatak();};}
 const dash=(x1,y1,x2,y2,c)=>arrow(x1,y1,x2,y2,c,1.6).replace('stroke-width="1.6"','stroke-width="1.6" stroke-dasharray="5 4"');
 const drawPatak=()=>{const L=c.L||8,w=S2('kw'),m=S2('km'),Kmax=S2('kk'),r=w/2,ph=Math.asin(Math.min(.999,r/L)),phi=ph/D,K=m*10/Math.cos(ph),v=Math.sqrt(10*r*Math.tan(ph));
  const sc=15,ox=180,yp=34,H=9.6,yg=yp+H*sc,yb=yp+L*Math.cos(ph)*sc,rx=r*sc,ry=rx*.2,xl=ox-rx,xr=ox+rx;
  let s='';
  // felfüggesztés: rögzített pont (sraffozott tartó)
  s+=ln(ox-34,yp,ox+34,yp,C.ink,2);for(let k=-30;k<=30;k+=8)s+=ln(ox+k,yp,ox+k+7,yp-7,C.ink,1);
  s+=ln(ox,yp,ox,yg,C.ink2,1,'3 4');
  // partok és patak (sematikus)
  s+=`<rect x="${xl}" y="${yg+3}" width="${xr-xl}" height="10" fill="#AAD8EC"/>`+ln(xl,yg+3,xr,yg+3,C.w,1.2);
  s+=ln(0,yg,xl,yg,C.ink,2)+ln(xr,yg,360,yg,C.ink,2);for(let x=4;x<xl-4;x+=9)s+=ln(x,yg,x-6,yg+7,C.ink,1);for(let x=xr+8;x<360;x+=9)s+=ln(x,yg,x-6,yg+7,C.ink,1);
  s+=arrow(ox,yg+26,xr,yg+26,C.br,1)+arrow(ox,yg+26,xl,yg+26,C.br,1)+T(ox,yg+40,'patak: '+fmt(w,1)+' m',{s:11,c:C.br});
  // pálya
  s+=`<ellipse cx="${ox}" cy="${yb}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.ink2}" stroke-dasharray="4 4"/>`;
  const bx=ox+rx*Math.cos(th),by=yb+ry*Math.sin(th),front=Math.sin(th)>=0;
  const kotel=ln(ox,yp,bx,by,C.ink,1.6)+T(ox+(bx-ox)*.5+(bx>ox?6:-6),yp+(by-yp)*.5,'8 m',{s:10,a:bx>ox?'start':'end',c:C.ink2});
  const test=`${SZ.fx(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${(9+2*Math.sin(th)).toFixed(1)}"/>`,'#F0A9B4',1.2)}`;
  s+=kotel+test;
  if(erok){const gs=.42*L*sc,f=gs/(m*10),kx=(ox-bx)*(K*f)/(L*sc),ky=(yp-by)*(K*f)/(L*sc),hx=(ox-bx)*(m*10*Math.tan(ph)*f)/(r*sc||1);
   s+=arrow(bx,by,bx+kx,by+ky,C.o,2.8)+lab(bx+kx+(kx<0?-14:6),by+ky,'K',C.o)+arrow(bx,by,bx,by+gs,C.g,2.8)+lab(bx+6,by+gs,'mg',C.g);
   if(komp)s+=dash(bx,by,bx+kx,by,C.o)+dash(bx,by,bx,by+ky,C.o)+T(bx+kx,by+14,'K·sin φ',{s:10,c:C.o,a:kx<0?'end':'start'})+T(bx+(kx<0?6:-6),by+ky+10,'K·cos φ',{s:10,c:C.o,a:kx<0?'start':'end'});
   s+=dash(bx,by+18,bx+hx,by+18,C.a)+T(bx+hx/2,by+30,'eredő',{s:10,c:C.a});}
  $('wf').innerHTML=svg(360,yg+48,s);
  $('kwo').textContent=fmt(w,1)+' m';$('kmo').textContent=m+' kg';$('kko').textContent=S2('kk')+' N';
  $('wr').innerHTML=rd('kilendülés φ',fmt(phi,1)+'°')+rd('kötélerő',fmt(K,0)+' N')+rd('sebesség',fmt(v,1)+' m/s')+rd('fél kör ideje',fmt(Math.PI*r/v,1)+' s');
  $('wv').innerHTML=vd('A karabíner',K<=Kmax,'bírja','elszakad');
  return v/r;};
 if(!P){lp=SZ.loop(dt=>{const om=Math.sqrt(10*Math.tan(Math.asin(Math.min(.999,S2('kw')/2/(c.L||8))))/(S2('kw')/2));th+=om*dt;drawPatak();});lp.start();}
 if(P)bind(['kT','kl','kmm'],draw);else bind(['kw','km','kk'],drawPatak);
 return {stop(){if(lp)lp.stop();}};}});
})();
