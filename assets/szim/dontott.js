/* Döntött kanyar – közös szimulációs modul (feladatoldal, bemutató). Forrás: KG2 feladatoldal. */
'use strict';
(function(){const {C,D,fmt,arrow,T,ln,svg,rd,vd}=SZ;
const lab=(x,y,t,c,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:15,c,a});
function bars(x,y,w,need,have,l1,l2){const mx=Math.max(need,have)*1.15||1,h=110,b=(v,c,xx,l)=>`${SZ.fx(`<rect x="${xx}" y="${y+h-h*v/mx}" width="${w}" height="${h*v/mx}"/>`,c,1.2)}`+T(xx+w/2,y+h+14,l,{s:10.5});
 return ln(x-6,y+h,x+2*w+22,y+h)+b(need,C.af,x,l1)+b(have,C.gf,x+w+16,l2);}
SZ.reg('dontott',{cim:'Döntött kanyar',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);const UI=(e,cap,sl)=>SZ.UI(e,cap,sl,pre);let anim=null;
UI(el,'Döntött kanyar keresztmetszete (a kör középpontja balra)',[['bv','sebesség (km/h)',0,c.vmax,1,c.v],['ba','dőlés α (°)',0,45,0.1,c.alpha],['bm','tapadási μ',0,0.8,0.05,c.mu],['br','a kanyar sugara (m)',50,500,10,c.r]]);
 /* második nézet: a pálya térben (ferde) vagy felülről, az autó körbe megy (3× gyorsítva) */
 {const wf=$('wf'),cap=wf.nextElementSibling;const box=document.createElement('div');box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;align-items:start';
  wf.before(box);const f1=document.createElement('figure'),f2=document.createElement('figure');f1.style.margin=f2.style.margin='0';box.append(f1,f2);f1.append(wf,cap);
  f2.innerHTML=`<div class="plate" id="${pre}w3"></div><p class="cap">A pálya térben <span style="font-weight:400">(3× gyorsítva)</span></p><button class="btn" type="button" id="${pre}b3">Nézet: felülről</button>`;
  cap.insertAdjacentHTML('afterend',`<button class="btn" type="button" id="${pre}bk">Komponensek</button>`);}
 let komp=false;
 const V3={th:-Math.PI/2,el:28,off:0,st:'ok'};
 const d3=()=>{const v=S2('bv')/3.6,a=S2('ba')*D,mu=S2('bm'),r=S2('br'),ac=v*v/r,f=ac*Math.cos(a)-10*Math.sin(a),N=10*Math.cos(a)+ac*Math.sin(a),need=f/N;
  const st=need>mu+1e-9?'out':need<-mu-1e-9?'in':'ok';V3.st=st;
  const W=360,H=260,cx=180,cy=126,sc=118,w=.34,el=V3.el*D,se=Math.sin(el),ce=Math.cos(el);
  const pr=(X,Y,Z)=>[cx+X*sc,cy+(Y*se-Z*ce)*sc];const pt=(th,rad,z)=>pr(rad*Math.cos(th),rad*Math.sin(th),z);
  const edge=(sgn)=>{const rad=1+sgn*w/2*Math.cos(a),z=sgn*w/2*Math.sin(a);let d='';for(let k=0;k<=72;k++){const p=pt(k/72*2*Math.PI,rad,z);d+=(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);}return d+'Z';};
  let s=`${SZ.fx(`<path d="${edge(1)} ${edge(-1)}" fill-rule="evenodd"/>`,'#E2E1DD',1.2)}<path d="${edge(1)} ${edge(-1)}" fill="url(#rast)" fill-rule="evenodd"/>`;
  const o=pr(0,0,0);s+=`<circle cx="${o[0]}" cy="${o[1]}" r="3" fill="${C.ink}"/>`+T(o[0]+6,o[1]-5,'a kör középpontja',{s:10,a:'start',c:C.ink2});
  if(V3.el<80){const tp=pr(0,0,.5);s+=ln(o[0],o[1],tp[0],tp[1],C.ink2,1,'3 3');}
  const th=V3.th,rad=1+V3.off*Math.cos(a),z=V3.off*Math.sin(a),P0=[rad*Math.cos(th),rad*Math.sin(th),z];
  const t=[-Math.sin(th),Math.cos(th),0],u=[Math.cos(th)*Math.cos(a),Math.sin(th)*Math.cos(a),Math.sin(a)],n=[-Math.cos(th)*Math.sin(a),-Math.sin(th)*Math.sin(a),Math.cos(a)];
  const Lc=.11,Wc=.05,cor=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>pr(P0[0]+t[0]*Lc*i+u[0]*Wc*j,P0[1]+t[1]*Lc*i+u[1]*Wc*j,P0[2]+t[2]*Lc*i+u[2]*Wc*j));
  s+=`<polygon points="${cor.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="#8FC3E3" stroke="${C.ink}" stroke-width="1.2"/>`;
  const p0=pr(...P0),k3=.0062,ar3=(vec,len,col,lb)=>{const q=pr(P0[0]+vec[0]*len,P0[1]+vec[1]*len,P0[2]+vec[2]*len);return arrow(p0[0],p0[1],q[0],q[1],col,2.2)+(lb?lab(q[0]+4,q[1],lb,col):'');};
  s+=ar3(t,.3,C.v,'v')+ar3(n,N*k3*3.6,C.o,'N')+ar3([0,0,-1],10*k3*3.6,C.g,'mg');
  if(st!=='ok')s+=T(W/2,H-10,st==='out'?'az autó kifelé csúszik':'az autó befelé (lefelé) csúszik',{s:11,c:C.a});
  s+=T(10,16,'r = '+r+' m, α = '+fmt(S2('ba'),1)+'°',{s:11,a:'start',c:C.ink2});
  $('w3').innerHTML=svg(W,H,s);};
 const draw=()=>{const v=S2('bv')/3.6,a=S2('ba')*D,mu=S2('bm'),r=S2('br'),ac=v*v/r,f=ac*Math.cos(a)-10*Math.sin(a),N=10*Math.cos(a)+ac*Math.sin(a),need=f/N,vi=Math.sqrt(10*r*Math.tan(a))*3.6;
  const st=need>mu+1e-9?'out':need<-mu-1e-9?'in':'ok';
  const x0=40,y0=200,L=280;let s=`<polygon points="${x0},${y0} ${x0+L},${y0} ${x0+L},${y0-L*Math.tan(a)}" fill="url(#rast)" stroke="${C.ink}" stroke-width="1.4"/>`;
  const cx=x0+L*.45,cy=y0-L*.45*Math.tan(a),ux=Math.cos(a),uy=-Math.sin(a),nx=-Math.sin(a),ny=-Math.cos(a);
  s+=`<g transform="translate(${cx} ${cy}) rotate(${-a/D})">${SZ.fx(`<rect x="-22" y="-18" width="44" height="18"/>`,'#C9D3DA',1.2)}</g>`;
  const px=cx+nx*9,py=cy+ny*9,k=8.5;
  s+=arrow(px,py,px+nx*N*k,py+ny*N*k,C.o,2.4)+lab(px+nx*N*k-14,py+ny*N*k,'N',C.o);
  s+=arrow(px,py,px,py+10*k,C.g,2.4)+lab(px+6,py+10*k+4,'mg',C.g);
  if(Math.abs(f)>.05)s+=arrow(px,py,px-ux*f*k*(Math.abs(need)>mu?mu/Math.abs(need):1),py-uy*f*k*(Math.abs(need)>mu?mu/Math.abs(need):1),C.a,2.4)+T(px-ux*f*k*.5,py-uy*f*k*.5-10,'súrlódás',{s:10.5,c:C.a});
  if(komp){const Nx=N*Math.sin(a)*k,Ny=N*Math.cos(a)*k;s+=arrow(px,py,px-Nx,py,C.o,1.6).replace('stroke-width="1.6"','stroke-width="1.6" stroke-dasharray="5 4"')+arrow(px,py,px,py-Ny,C.o,1.6).replace('stroke-width="1.6"','stroke-width="1.6" stroke-dasharray="5 4"')+T(px-Nx-4,py+14,'N·sin α',{s:10,c:C.o,a:'end'})+T(px+6,py-Ny+4,'N·cos α',{s:10,c:C.o,a:'start'});
   s+=arrow(px,py+16,px-ac*k,py+16,C.a,2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="7 4"')+T(px-ac*k-4,py+30,'eredő = m·a',{s:10,c:C.a,a:'end'});}
  s+=arrow(60,40,20,40,C.ink2,1.4)+T(66,44,'a kör középpontja',{s:10.5,c:C.ink2,a:'start'});
  s+=`<path d="M${x0+46} ${y0} A46 46 0 0 0 ${x0+46*Math.cos(a)} ${y0-46*Math.sin(a)}" fill="none" stroke="${C.p}" stroke-width="1.5"/>`+lab(x0+52,y0-6,'α',C.p);
  $('wf').innerHTML=svg(360,220,s);$('bvo').textContent=S2('bv')+' km/h';$('bao').textContent=fmt(S2('ba'),1)+'°';$('bmo').textContent=fmt(mu,2);$('bro').textContent=r+' m';
  $('wr').innerHTML=rd('súrlódás nélküli sebesség',fmt(vi,0)+' km/h')+rd('szükséges súrlódás / N',fmt(need,2))+rd('<i>a</i><sub>cp</sub>',fmt(ac,1)+' m/s²');
  $('wv').innerHTML=st==='ok'?'Az autó: <b class="y">a pályán marad</b>'+(Math.abs(need)<.02?' (súrlódás nélkül is)':need>0?' (a súrlódás befelé segít)':' (a súrlódás felfelé tartja)'):`Az autó: <b class="n">${st==='out'?'kifelé kicsúszik':'befelé lecsúszik'}</b>`;};
 bind(['bv','ba','bm','br'],draw);
 ['bv','ba','bm','br'].forEach(i=>$(i).addEventListener('input',()=>{V3.off=0;}));
 $('b3').onclick=()=>{V3.el=V3.el<80?90:28;$('b3').textContent=V3.el<80?'Nézet: felülről':'Nézet: térben';d3();};
 $('bk').onclick=()=>{komp=!komp;$('bk').classList.toggle('on',komp);draw();};
 const Lp=SZ.loop(dt=>{const v=S2('bv')/3.6,r=S2('br');V3.th+=v/r*dt*3;if(V3.st==='out')V3.off=Math.min(.17,V3.off+dt*.04);else if(V3.st==='in')V3.off=Math.max(-.17,V3.off-dt*.04);d3();});d3();Lp.start();
 return {stop(){Lp.stop();}};}});
})();
