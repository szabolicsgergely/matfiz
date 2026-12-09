/* Döntött kanyar – közös szimulációs modul (feladatoldal, bemutató). Forrás: KG2 feladatoldal. */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
function bars(x,y,w,need,have,l1,l2){const mx=Math.max(need,have)*1.15||1,h=110,b=(v,c,xx,l)=>`<rect x="${xx}" y="${y+h-h*v/mx}" width="${w}" height="${h*v/mx}" fill="${c}" stroke="${C.ink}" stroke-width="1.2"/>`+T(xx+w/2,y+h+14,l,{s:10.5});
 return ln(x-6,y+h,x+2*w+22,y+h)+b(need,C.af,x,l1)+b(have,C.gf,x+w+16,l2);}
SZ.reg('dontott',{cim:'Döntött kanyar',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);const UI=(e,cap,sl)=>SZ.UI(e,cap,sl,pre);let anim=null;
UI(el,'Döntött kanyar keresztmetszete (a kör középpontja balra)',[['bv','sebesség (km/h)',0,c.vmax,1,c.v],['ba','dőlés α (°)',0,45,0.1,c.alpha],['bm','tapadási μ',0,0.8,0.05,c.mu],['br','a kanyar sugara (m)',50,500,10,c.r]]);
 const draw=()=>{const v=S2('bv')/3.6,a=S2('ba')*D,mu=S2('bm'),r=S2('br'),ac=v*v/r,f=ac*Math.cos(a)-10*Math.sin(a),N=10*Math.cos(a)+ac*Math.sin(a),need=f/N,vi=Math.sqrt(10*r*Math.tan(a))*3.6;
  const st=need>mu+1e-9?'out':need<-mu-1e-9?'in':'ok';
  const x0=40,y0=200,L=280;let s=`<polygon points="${x0},${y0} ${x0+L},${y0} ${x0+L},${y0-L*Math.tan(a)}" fill="url(#rast)" stroke="${C.ink}" stroke-width="1.4"/>`;
  const cx=x0+L*.6,cy=y0-L*.6*Math.tan(a),ux=Math.cos(a),uy=-Math.sin(a),nx=-Math.sin(a),ny=-Math.cos(a);
  s+=`<g transform="translate(${cx} ${cy}) rotate(${-a/D})"><rect x="-22" y="-18" width="44" height="18" fill="#C9D3DA" stroke="${C.ink}" stroke-width="1.2"/></g>`;
  const px=cx+nx*9,py=cy+ny*9,k=5;
  s+=arrow(px,py,px+nx*N*k,py+ny*N*k,C.o,2.4)+lab(px+nx*N*k-14,py+ny*N*k,'N',C.o);
  s+=arrow(px,py,px,py+10*k,C.g,2.4)+lab(px+6,py+10*k+4,'mg',C.g);
  if(Math.abs(f)>.05)s+=arrow(px,py,px-ux*f*k*(Math.abs(need)>mu?mu/Math.abs(need):1),py-uy*f*k*(Math.abs(need)>mu?mu/Math.abs(need):1),C.a,2.4)+T(px-ux*f*k*.5,py-uy*f*k*.5-10,'súrlódás',{s:10.5,c:C.a});
  s+=arrow(60,40,20,40,C.ink2,1.4)+T(66,44,'a kör középpontja',{s:10.5,c:C.ink2,a:'start'});
  s+=`<path d="M${x0+46} ${y0} A46 46 0 0 0 ${x0+46*Math.cos(a)} ${y0-46*Math.sin(a)}" fill="none" stroke="${C.p}" stroke-width="1.5"/>`+lab(x0+52,y0-6,'α',C.p);
  $('wf').innerHTML=svg(360,220,s);$('bvo').textContent=S2('bv')+' km/h';$('bao').textContent=fmt(S2('ba'),1)+'°';$('bmo').textContent=fmt(mu,2);$('bro').textContent=r+' m';
  $('wr').innerHTML=rd('súrlódás nélküli sebesség',fmt(vi,0)+' km/h')+rd('szükséges súrlódás / N',fmt(need,2))+rd('a_cp',fmt(ac,1)+' m/s²');
  $('wv').innerHTML=st==='ok'?'Az autó: <b class="y">a pályán marad</b>'+(Math.abs(need)<.02?' (súrlódás nélkül is)':need>0?' (a súrlódás befelé segít)':' (a súrlódás felfelé tartja)'):`Az autó: <b class="n">${st==='out'?'kifelé kicsúszik':'befelé lecsúszik'}</b>`;};
 bind(['bv','ba','bm','br'],draw);
 return {stop(){}};}});
})();
