/* Kúpinga – közös szimulációs modul (feladatoldal, bemutató). Forrás: KG2 feladatoldal. */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
function bars(x,y,w,need,have,l1,l2){const mx=Math.max(need,have)*1.15||1,h=110,b=(v,c,xx,l)=>`<rect x="${xx}" y="${y+h-h*v/mx}" width="${w}" height="${h*v/mx}" fill="${c}" stroke="${C.ink}" stroke-width="1.2"/>`+T(xx+w/2,y+h+14,l,{s:10.5});
 return ln(x-6,y+h,x+2*w+22,y+h)+b(need,C.af,x,l1)+b(have,C.gf,x+w+16,l2);}
SZ.reg('kupinga',{cim:'Kúpinga',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);const UI=(e,cap,sl)=>SZ.UI(e,cap,sl,pre);let anim=null;
const P=c.mode==='pend';UI(el,P?'Kúpinga: fonálerő, nehézségi erő, eredő':'Kúpinga a patak fölött',P?[['kT','periódusidő (s)',0.5,2,0.01,c.T],['kl','fonálhossz (cm)',20,100,1,c.L*100],['kmm','tömeg (g)',50,300,10,c.m*1000]]:[['kp','kilendülés φ (°)',10,70,0.5,c.phi],['km','tömeg (kg)',40,120,5,c.m],['kl','kötélhossz (m)',4,12,0.5,c.L],['kw','a patak szélessége (m)',6,16,0.5,12],['kk','a karabíner teherbírása (N)',600,2000,50,c.Kmax]]);
 const draw=()=>{let phi,m=P?S2('kmm')/1000:S2('km'),L=P?S2('kl')/100:S2('kl'),pw0=P?0:S2('kw'),Kmax=P?0:S2('kk'),T0=0;if(P){T0=S2('kT');const cs=10*T0*T0/(4*Math.PI*Math.PI*L);phi=cs>=1?0:Math.acos(cs)/D;}else phi=S2('kp');
  const r=L*Math.sin(phi*D),K=m*10/Math.cos(phi*D),v=Math.sqrt(10*r*Math.tan(phi*D)),sc=P?Math.min(300,160/L):Math.min(20,190/L);
  const ox=180,oy=24,bx=ox+r*sc*(P?1:1),by=oy+L*Math.cos(phi*D)*sc;let s=ln(ox-90,oy,ox+90,oy,C.ink,P?2:4)+ln(ox,oy,ox,oy+L*sc+10,C.ink2,1,'3 4');
  if(!P){const pw=pw0*sc/2;s+=`<rect x="${ox-pw}" y="${oy+L*sc+30}" width="${2*pw}" height="10" fill="#AAD8EC" stroke="${C.ink}" stroke-width="1"/>`+T(ox,oy+L*sc+56,'patak: '+fmt(pw0,1)+' m',{s:11});}
  s+=`<ellipse cx="${ox}" cy="${by}" rx="${Math.max(1,r*sc)}" ry="${Math.max(1,r*sc*.18)}" fill="none" stroke="${C.ink2}" stroke-dasharray="4 4"/>`+ln(ox,oy,bx,by,C.ink,1.6);
  const fs=P?7/m:0.07,kx=-Math.sin(phi*D),ky=-Math.cos(phi*D);
  s+=arrow(bx,by,bx+kx*K*fs*(P?1:1)*(P?1:1),by+ky*K*fs,C.o,2.6)+lab(bx+kx*K*fs-14,by+ky*K*fs+4,'K',C.o);
  s+=arrow(bx,by,bx,by+m*10*fs,C.g,2.6)+lab(bx+6,by+m*10*fs,'mg',C.g);
  if(phi>1)s+=arrow(bx,by,bx-m*10*Math.tan(phi*D)*fs,by,C.a,2.2)+T(bx-m*10*Math.tan(phi*D)*fs/2,by-6,'eredő',{s:10.5,c:C.a});
  s+=`<circle cx="${bx}" cy="${by}" r="${P?7:9}" fill="#D6D7D1" stroke="${C.ink}" stroke-width="1.2"/>`;
  $('wf').innerHTML=svg(360,Math.max(P?220:250,oy+L*sc+(P?40:70)),s);$('klo').textContent=P?S2('kl')+' cm':fmt(L,1)+' m';
  if(P){$('kTo').textContent=fmt(T0,2)+' s';$('kmmo').textContent=S2('kmm')+' g';$('wr').innerHTML=rd('φ',fmt(phi,1)+'°')+rd('r',fmt(r*100,1)+' cm')+rd('fonálerő',fmt(K,2)+' N');$('wv').innerHTML=phi===0?`<b class="n">ilyen lassan nem kering kúpingaként (T ≤ ${fmt(2*Math.PI*Math.sqrt(L/10),2)} s)</b>`:vd('Legalább 30°',phi>=30,'igen','nem');}
  else{$('kpo').textContent=fmt(phi,1)+'°';$('kmo').textContent=m+' kg';$('kwo').textContent=fmt(pw0,1)+' m';$('kko').textContent=S2('kk')+' N';$('wr').innerHTML=rd('kör átmérője',fmt(2*r,1)+' m')+rd('kötélerő',fmt(K,0)+' N')+rd('sebesség',fmt(v,1)+' m/s');
   $('wv').innerHTML=vd('A karabíner',K<=Kmax,'bírja','elszakad')+' · '+vd('Átér a túlpartra',2*r>=pw0-.05,'igen','nem');}};
 bind(P?['kT','kl','kmm']:['kp','km','kl','kw','kk'],draw);
 return {stop(){}};}});
})();
