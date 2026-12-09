/* Óriáscentrifuga (Rotor) – közös szimulációs modul (feladatoldal, bemutató). Forrás: KG2 feladatoldal. */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
function bars(x,y,w,need,have,l1,l2){const mx=Math.max(need,have)*1.15||1,h=110,b=(v,c,xx,l)=>`${SZ.fx(`<rect x="${xx}" y="${y+h-h*v/mx}" width="${w}" height="${h*v/mx}"/>`,c,1.2)}`+T(xx+w/2,y+h+14,l,{s:10.5});
 return ln(x-6,y+h,x+2*w+22,y+h)+b(need,C.af,x,l1)+b(have,C.gf,x+w+16,l2);}
SZ.reg('rotor',{cim:'Óriáscentrifuga (Rotor)',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);const UI=(e,cap,sl)=>SZ.UI(e,cap,sl,pre);let anim=null;
UI(el,'A Rotor oldalnézetben: erők a falon „tapadó” utasra',[['rn','fordulatszám (1/perc)',10,80,1,c.n],['rm','μ (ruha–fal)',0.1,0.6,0.05,c.mu],['rdm','átmérő (m)',2,10,0.5,2*c.r]]);
 const draw=()=>{const n=S2('rn'),mu=S2('rm'),rr=S2('rdm')/2,w=2*Math.PI*n/60,N=rr*w*w/10,F=Math.min(mu*N,1),ok=mu*N>=1-1e-9;
  const hw=rr*30,xl=180-hw,xr=180+hw,yb=262;
  let s=ln(xl,30,xl,yb,C.ink,3)+ln(xr,30,xr,yb,C.ink,3)+ln(180,20,180,yb+8,C.ink2,1,'8 3 2 3')+`<path d="M160 18 A20 7 0 1 0 200 18" fill="none" stroke="${C.p}" stroke-width="1.5"/>`+T(206,16,'ω',{f:'STIX Two Text,serif',i:1,s:14,c:C.p,a:'start'});
  s+=ln(xl,yb,xr,yb,ok?C.hair:C.ink,2,ok?'4 4':'')+arrow(180,yb+14,xr,yb+14,C.br,1)+arrow(180,yb+14,xl,yb+14,C.br,1)+T(180,yb+27,'d = '+fmt(2*rr,1)+' m',{s:10.5,c:C.br});
  const py=ok?120:150,px=xr-24;s+=`${SZ.fx(`<rect x="${px}" y="${py-45}" width="24" height="90"/>`,'#F2B15E',1.2)}${SZ.fx(`<circle cx="${px+12}" cy="${py-56}" r="10"/>`,'#F2B15E',1.2)}`;
  const Ln=Math.min(Math.max(30,hw*2-40),45*N);s+=arrow(px-2,py,px-2-Ln,py,C.a,2.8)+T(px-2-Ln,py-8,'F<tspan font-size="10" dy="3">ny</tspan>',{f:'STIX Two Text,serif',i:1,s:15,c:C.a});
  s+=arrow(xr+4,py,xr+4,py-90*F,C.g,2.8)+T(xr+10,py-90*F,'F<tspan font-size="10" dy="3">s</tspan>',{f:'STIX Two Text,serif',i:1,s:15,c:C.g,a:'start'});
  s+=arrow(px+12,py+46,px+12,py+46+90,C.ink,2.4)+T(px+18,py+132,'mg',{f:'STIX Two Text,serif',i:1,s:14,a:'start'});
  if(!ok)s+=T(180,yb-8,'az utas lecsúszik',{s:11,c:C.a});
  $('wf').innerHTML=svg(360,296,s);$('rno').textContent=n+'/perc';$('rmo').textContent=fmt(mu,2);$('rdmo').textContent=fmt(2*rr,1)+' m';
  $('wr').innerHTML=rd('ω',fmt(w,2)+' 1/s')+rd('legkisebb fordulatszám',fmt(Math.sqrt(10/(mu*rr))*60/(2*Math.PI),1)+'/perc')+rd('<i>F</i><sub>ny</sub> / <i>mg</i>',fmt(N,2))+rd('<i>μ</i>·<i>F</i><sub>ny</sub> / <i>mg</i>',fmt(mu*N,2));
  $('wv').innerHTML=vd('Az utasok',ok,'fennmaradnak','lecsúsznak');};
 bind(['rn','rm','rdm'],draw);
 return {stop(){}};}});
})();
