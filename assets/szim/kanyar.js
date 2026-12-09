/* Vízszintes kanyar – közös szimulációs modul (feladatoldal, bemutató). Forrás: KG2 feladatoldal. */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
function bars(x,y,w,need,have,l1,l2){const mx=Math.max(need,have)*1.15||1,h=110,b=(v,c,xx,l)=>`<rect x="${xx}" y="${y+h-h*v/mx}" width="${w}" height="${h*v/mx}" fill="${c}" stroke="${C.ink}" stroke-width="1.2"/>`+T(xx+w/2,y+h+14,l,{s:10.5});
 return ln(x-6,y+h,x+2*w+22,y+h)+b(need,C.af,x,l1)+b(have,C.gf,x+w+16,l2);}
SZ.reg('kanyar',{cim:'Vízszintes kanyar',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);const UI=(e,cap,sl)=>SZ.UI(e,cap,sl,pre);let anim=null;
UI(el,c.obj==='bike'?'Kerékpáros a kanyarban':c.obj==='láda'?'Láda a platón a kanyarban':'Autó a vízszintes kanyarban',[['cv','sebesség (km/h)',5,120,1,c.v],['cr','sugár (m)',5,200,1,c.r],['cm','tapadási μ',0.05,1,0.05,c.mu]]);
 $('wr').insertAdjacentHTML('beforebegin',`<div style="margin-top:8px"><button class="btn" id="${pre}cgo" type="button">Indítás ▶</button></div>`);
 let s0=null,t0=0;
 const draw=()=>{const v=S2('cv'),r=S2('cr'),mu=S2('cm'),vs=v/3.6,need=vs*vs/(10*r),ok=need<=mu+1e-9;
  let s='';const cx=40,cy=210,R=170;s+=`<path d="M${cx+R} ${cy} A${R} ${R} 0 0 0 ${cx} ${cy-R}" fill="none" stroke="${C.path}" stroke-width="22"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="3" fill="${C.ink}"/>`+T(cx+8,cy-6,'K',{s:11});
  // pálya: kört írunk le; ha kevés a súrlódás, a valódi sugár R·need/μ (a kanyar elején érintő kör)
  const Rp=ok?R:R*need/mu,ccx=cx+R-Rp;let th=Math.PI/4,px,py;
  if(s0!==null){th=s0/Rp;if(!ok){let d='';for(let k=0;k<=40;k++){const t=th*k/40;d+=(k?'L':'M')+(ccx+Rp*Math.cos(t)).toFixed(1)+' '+(cy-Rp*Math.sin(t)).toFixed(1);}s+=`<path d="${d}" fill="none" stroke="${C.a}" stroke-width="1.4" stroke-dasharray="5 4"/>`;}}
  px=(s0===null?cx:ccx)+(s0===null?R:Rp)*Math.cos(th);py=cy-(s0===null?R:Rp)*Math.sin(th);
  const tx=-Math.sin(th),ty=-Math.cos(th),inx=-Math.cos(th),iny=Math.sin(th);
  s+=`<rect x="${px-9}" y="${py-6}" width="18" height="12" transform="rotate(${-90+th/D*-1+0} ${px} ${py})" fill="#C9D3DA" stroke="${C.ink}" stroke-width="1.2"/>`;
  s+=arrow(px,py,px+40*tx,py+40*ty,C.v)+lab(px+40*tx+6,py+40*ty-4,'v',C.v);
  const L=Math.min(70,20+40*Math.min(need,mu)/Math.max(mu,.05));s+=arrow(px,py,px+inx*L,py+iny*L,C.a,2.6)+T(px+inx*L-4,py+iny*L+16,'F'+'<tspan font-size="10" dy="3">s</tspan>',{f:'STIX Two Text,serif',i:1,s:15,c:C.a,a:'end'});
  if(!ok&&s0===null)s+=arrow(px,py,px+38,py-14,C.ink2,1.4,'')+T(px+40,py-18,'kicsúszik',{s:11,c:C.a});
  s+=bars(250,40,32,need,mu,'kell','van')+T(282,30,'súrlódási együttható',{s:10.5});
  if(c.obj==='bike'){const al=Math.atan(need)/D;s+=T(282,200,`bedőlés: ${fmt(al,1)}°`,{s:12});}
  $('wf').innerHTML=svg(360,230,s);
  $('cvo').textContent=v+' km/h';$('cro').textContent=r+' m';$('cmo').textContent=fmt(mu,2);
  $('wr').innerHTML=rd('szükséges μ',fmt(need,2))+rd('határsebesség',fmt(Math.sqrt(mu*10*r)*3.6,0)+' km/h')+rd('a_cp',fmt(vs*vs/r,1)+' m/s²');
  $('wv').innerHTML=vd(c.obj==='láda'?'A láda':'Az '+(c.obj==='bike'?'kerékpár':'autó'),ok,'nem csúszik meg','megcsúszik');
  return {Rp,ok,th,px,py};};
 const stop=()=>{if(anim){cancelAnimationFrame(anim);anim=null;}};
 const step=t=>{const dt=Math.min(.05,(t-t0)/1000);t0=t;const v=S2('cv');s0+=dt*(40+v*1.6);const st=draw();
  if(st.th>(st.ok?Math.PI/2:Math.PI*.75)||st.py<40||st.px>340||s0>600){stop();$('cgo').textContent='Újra ▶';return;}anim=requestAnimationFrame(step);};
 $('cgo').onclick=()=>{stop();s0=0;t0=performance.now();$('cgo').textContent='Indítás ▶';anim=requestAnimationFrame(step);};
 ['cv','cr','cm'].forEach(i=>$(i).addEventListener('input',()=>{if(s0!==null){stop();s0=null;$('cgo').textContent='Indítás ▶';}}));
 bind(['cv','cr','cm'],draw);
 return {stop(){if(anim){cancelAnimationFrame(anim);anim=null;}}};}});
})();
