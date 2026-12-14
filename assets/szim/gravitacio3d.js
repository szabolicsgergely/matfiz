/* KG3 – térbeli (3D) szemléltetések a gravitációs törvény felfedezéséhez. 2026.12.14.
   negyzetes:  miért 1/r²? – ugyanannyi „erővonal” r-szer messzebb r²-szer nagyobb felületen oszlik el (síkban csak r-szer hosszabb szakaszon: 1/r)
   holdalma2:  Newton almája és a Hold, megadott tömegekkel – az erők NEM egyenlők, a gyorsulások aránya 1 : 3600 = (1/60)²
   cav3d:      Cavendish torziós ingája térben (forgatható), tükör, fénysugár, skála + a fényfolt helye az idő függvényében
   A forgatás két rejtett csúszkában van (yaw, pitch), így az előadói nézet és a vetítő együtt mozog. Fehér lap. */
'use strict';
(function(){const {C,fmt,sig,arrow,T,ln,svg,rd,vd}=SZ;
const G=6.67e-11,FEHER='#FFFFFF',RF=6.37e6;
const Qi=(x,y,t,c,o={})=>T(x,y,t,{f:'STIX Two Text,serif',i:o.i===0?0:1,s:o.s||17,c,a:o.a||'start',halo:1});
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻'};
const supU=n=>String(n).split('').map(ch=>SUP[ch]||ch).join('');
const sciS=(x,n=2)=>{if(!isFinite(x))return'–';if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return fmt(m,n-1)+'·10'+supU(e<0?'−'+(-e):e);};
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
const csuszkak=(pre,L)=>L.map(([id,lab,mn,mx,st,v])=>`<div class="sl"><label for="${pre}${id}">${lab}</label><input type="range" id="${pre}${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output id="${pre}${id}o"></output></div>`).join('');
const kesz=(w,h,s)=>svg(w,h,s.split('#F4F3F0').join(FEHER));
const poly=(pts,fill,stroke,w=1.2,op=1)=>`<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" fill-opacity="${op}"/>`;
const vonal=(a,b,c,w=1.2,d='')=>ln(a[0].toFixed(1),a[1].toFixed(1),b[0].toFixed(1),b[1].toFixed(1),c,w,d);

/* kamera: yaw (függőleges tengely körül), pitch; perspektíva. Visszaad: p(x,y,z) → [sx, sy, mélység] */
function kamera(yaw,pitch,cx,cy,sc,dist){const cy_=Math.cos(yaw),sy_=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 return (x,y,z)=>{const x1=x*cy_+z*sy_,z1=-x*sy_+z*cy_;const y2=y*cp-z1*sp,z2=y*sp+z1*cp;const k=dist/(dist+z2);return [cx+x1*sc*k,cy-y2*sc*k,z2,k];};}
/* húzással forgatás a rejtett 'yw','pt' csúszkákon keresztül */
function forgathato(wf,$,S2,mn=-1.2,mx=1.2){let h=null;const allit=(id,v)=>{const e=$(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
 wf.addEventListener('pointerdown',ev=>{h=[ev.clientX,ev.clientY,S2('yw'),S2('pt')];wf.setPointerCapture(ev.pointerId);wf.style.cursor='grabbing';ev.preventDefault();});
 wf.addEventListener('pointermove',ev=>{if(!h)return;const k=wf.clientWidth||900;allit('yw',h[2]+(ev.clientX-h[0])/k*3.2);allit('pt',Math.max(mn,Math.min(mx,h[3]+(ev.clientY-h[1])/k*3.2)));});
 const v=()=>{h=null;wf.style.cursor='grab';};wf.addEventListener('pointerup',v);wf.addEventListener('pointercancel',v);wf.style.cursor='grab';wf.style.touchAction='none';}
const rejtett=(pre,yw,pt)=>`<input type="range" id="${pre}yw" min="-20" max="20" step="any" value="${yw}" hidden><input type="range" id="${pre}pt" min="-2" max="2" step="any" value="${pt}" hidden>`;

/* ---------- Miért 1/r²? ---------- */
SZ.reg('negyzetes',{cim:'Miért 1/r²?',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 el.innerHTML=`<div class="szk">${gomb(pre,'n3','Térben (3D)')}${gomb(pre,'n2','Síkban (2D)')}<span class="szk-sep"></span>${gomb(pre,'ng','Gömbhéjak')}${csuszkak(pre,[['nr','távolság',1,3,0.01,c.r||1]])}${rejtett(pre,c.yaw??-0.62,c.pitch??0.32)}</div><div class="plate" id="${pre}wf" style="background:${FEHER}"></div><div class="verdict" id="${pre}wv"></div>`;
 const P={d3:true,gomb:!!c.gomb};const W=900,H=420;
 function draw(){const r=S2('nr'),cam=kamera(S2('yw'),S2('pt'),190,H/2+10,92,8);let s=SZ.DEFS,el_=[];
  $('n3').classList.toggle('on',P.d3);$('n2').classList.toggle('on',!P.d3);$('ng').classList.toggle('on',P.gomb);$('ng').style.display=P.d3?'':'none';
  const n=4,h=0.5; // a „cső” (kúp) a forrásból: r távolságban r×r-es négyzet (2D-ben r hosszú szakasz)
  const pt=(x,u,v)=>P.d3?cam(x,u*x*h*2,v*x*h*2):cam(x,u*x*h*2,0);
  // forrás (a Föld helyett egy pont / kis gömb)
  const o=cam(0,0,0);
  // gömbhéjak (csak 3D): r = 1, 2, 3 körvonal-szerű ellipszisek helyett egyszerű körök a vetítésben
  if(P.d3&&P.gomb)[1,2,3].forEach(R=>{const k=cam(0,0,0)[3];s+=`<circle cx="${o[0]}" cy="${o[1]}" r="${R*92*k}" fill="none" stroke="${C.hair}" stroke-width="1.2" stroke-dasharray="4 4"/>`;});
  // a kúp oldalélei és belső sugarai
  const rays=[];for(let i=0;i<=n;i++)for(let j=0;j<=(P.d3?n:0);j++){const u=-h+i/n*2*h,v=P.d3?-h+j/n*2*h:0;rays.push([u/h/2,v/h/2]);}
  rays.forEach(([u,v])=>{const a=pt(0.001,u,v),b=pt(3.15,u,v);const szel=Math.abs(Math.abs(u)-0.5)<1e-6||(P.d3&&Math.abs(Math.abs(v)-0.5)<1e-6);el_.push([ (a[2]+b[2])/2+5, vonal(o,b,szel?C.ink2:C.af,szel?1.3:1,szel?'':'')]);});
  // felületek r = 1, 2, 3-nál (rácsozva r×r cellára), és a mozgatható r-nél
  const lap=(R,kiem)=>{let q='';if(P.d3){const sar=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>pt(R,u,v));q+=poly(sar,kiem?C.hl:'#EEEDE9',C.ink,kiem?1.8:1.1,kiem?.75:.55);
    const N=Math.round(R);if(Math.abs(R-N)<0.02)for(let k=1;k<N;k++){q+=vonal(pt(R,-.5+k/N,-.5),pt(R,-.5+k/N,.5),C.ink,1)+vonal(pt(R,-.5,-.5+k/N),pt(R,.5,-.5+k/N),C.ink,1);}}
   else{const a=pt(R,-.5,0),b=pt(R,.5,0);q+=vonal(a,b,kiem?'#8A6500':C.ink,kiem?5:3);const N=Math.round(R);if(Math.abs(R-N)<0.02)for(let k=1;k<N;k++){const m=pt(R,-.5+k/N,0);q+=`<circle cx="${m[0]}" cy="${m[1]}" r="3" fill="${C.ink}"/>`;}}
   return q;};
  [1,2,3].forEach(R=>{if(Math.abs(R-r)>0.02)el_.push([pt(R,0,0)[2],lap(R,false)]);});el_.push([pt(r,0,0)[2]-0.01,lap(r,true)]);
  el_.sort((a,b)=>b[0]-a[0]).forEach(e=>s+=e[1]);
  s+=`<circle cx="${o[0]}" cy="${o[1]}" r="11" fill="${C.wf}" stroke="${C.ink}" stroke-width="1.5"/>`;
  [1,2,3].forEach(R=>{const p=pt(R,.5,P.d3?-.5:0);s+=Qi(p[0]+6,p[1]+18,R+'r',C.ink2,{s:16,i:0});});
  // jobb oldal: a „sűrűség” (egységnyi felületre jutó vonalak) a távolság függvényében
  const GX=600,GY=70,GW=260,GH=250,gx=x=>GX+(x-1)/2*GW,gy=v=>GY+GH-v*GH;
  s+=ln(GX,GY+GH,GX+GW+6,GY+GH,C.ink,1.4)+ln(GX,GY+GH,GX,GY-6,C.ink,1.4);[1,2,3].forEach(x=>s+=ln(gx(x),GY+GH,gx(x),GY+GH+5,C.ink,1)+T(gx(x),GY+GH+20,x+'r',{s:13}));
  [0,.25,.5,1].forEach(v=>s+=ln(GX-5,gy(v),GX,gy(v),C.ink,1)+T(GX-8,gy(v)+4,v===1?'1':v===.5?'½':v===.25?'¼':'0',{s:13,a:'end'}));
  let d2='',d3='';for(let k=0;k<=80;k++){const x=1+2*k/80;d3+=(k?'L':'M')+gx(x).toFixed(1)+' '+gy(1/x/x).toFixed(1);d2+=(k?'L':'M')+gx(x).toFixed(1)+' '+gy(1/x).toFixed(1);}
  s+=`<path d="${d2}" fill="none" stroke="${P.d3?C.hair:C.a}" stroke-width="${P.d3?2:3}" stroke-dasharray="${P.d3?'6 5':''}"/><path d="${d3}" fill="none" stroke="${P.d3?C.a:C.hair}" stroke-width="${P.d3?3:2}" stroke-dasharray="${P.d3?'':'6 5'}"/>`;
  s+=Qi(gx(2.2),gy(1/2.2)-8,'1/r (síkban)',P.d3?C.ink2:C.a,{s:16,i:0})+Qi(gx(1.55),gy(1/1.55/1.55)+30,'1/r² (térben)',P.d3?C.a:C.ink2,{s:16,i:0});
  const v=P.d3?1/r/r:1/r;s+=`<circle cx="${gx(r)}" cy="${gy(v)}" r="7" fill="${C.a}" stroke="${C.ink}"/>`;
  s+=T(GX,GY-24,'egységnyi felületre jutó vonalak (erő)',{s:13,a:'start',c:C.ink2});
  s+=T(14,H-12,'húzd az ábrát a forgatáshoz',{s:12,a:'start',c:C.ink2});
  $('wf').innerHTML=kesz(W,H,s);$('nro').textContent=fmt(r,2)+' r';
  $('wv').innerHTML=P.d3?`Térben: ${fmt(r,1)}-szer messzebb a felület <b style="padding:0">${fmt(r*r,1)}-szer</b> nagyobb (A = 4πr²) → ugyanannyi vonal ${fmt(r*r,1)}-szer ritkábban: <b style="padding:0">F ∼ 1/r²</b>`:`Síkban: ${fmt(r,1)}-szer messzebb a vonal csak ${fmt(r,1)}-szer hosszabb (kerület 2πr) → a vonzás 1/r szerint csökkenne. A mi világunk háromdimenziós.`;}
 $('n3').onclick=()=>{P.d3=true;draw();};$('n2').onclick=()=>{P.d3=false;draw();};$('ng').onclick=()=>{P.gomb=!P.gomb;draw();};
 ['nr','yw','pt'].forEach(i=>$(i).addEventListener('input',draw));forgathato($('wf'),$,S2,-1.3,1.3);draw();return {stop(){}};}});

/* ---------- Newton almája és a Hold, tömegekkel ---------- */
SZ.reg('holdalma2',{cim:'Newton almája és a Hold',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const ma=c.ma||0.2,mh=c.mh||7.35e22,Tn=c.T||27.3;
 el.innerHTML=`<div class="szk">${csuszkak(pre,[['hr','a Hold pályasugara',20,80,0.1,c.rR||60.3]])}</div><div class="plate" id="${pre}wf" style="background:${FEHER}"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 if(el.closest('.slide'))$('wr').style.display='none';
 const W=900,H=400;let fi=0,ya=0;const lp=SZ.loop(dt=>{fi+=dt*0.5;ya=(ya+dt*40)%46;draw();});
 function draw(){const rR=S2('hr'),r=rR*RF,a=4*Math.PI**2*r/(Tn*86400)**2,gr=9.81/rR**2,ok=Math.abs(a/gr-1)<0.04;let s=SZ.DEFS;
  // bal: Föld, alma, Hold (nem méretarányos)
  const ex=150,ey=210,re=46,ro=re+rR*1.9;s+=`<circle cx="${ex}" cy="${ey}" r="${ro}" fill="none" stroke="${C.hair}" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  s+=SZ.fx(`<circle cx="${ex}" cy="${ey}" r="${re}"/>`,C.wf)+T(ex,ey+5,'Föld',{s:13});
  const hx=ex+ro*Math.cos(fi),hy=ey-ro*Math.sin(fi);
  const ux=(ex-hx)/ro,uy=(ey-hy)/ro;s+=arrow(hx+ux*14,hy+uy*14,hx+ux*48,hy+uy*48,C.a,3)+SZ.fx(`<circle cx="${hx}" cy="${hy}" r="13"/>`,'#D6D5D1',1.3)+T(hx,hy-20,'Hold',{s:13,halo:1});
  const ax=ex,ay0=ey-re-62,ay=ay0+Math.min(ya,40);s+=ln(ax-24,ey-re+2,ax-24,ey-re-40,C.br,4)+`<circle cx="${ax-24}" cy="${ey-re-50}" r="18" fill="${C.gf}" stroke="${C.g}" stroke-width="1.3"/>`;
  s+=`<circle cx="${ax}" cy="${ay}" r="7" fill="${C.af}" stroke="${C.a}" stroke-width="1.3"/>`+arrow(ax+12,ay,ax+12,ay+26,C.a,2.6);
  s+=T(14,H-12,'nem méretarányos',{s:12,a:'start',c:C.ink2});
  // jobb: két táblázatszerű oszloppár – erő (nagyon különböző) és gyorsulás (F/m)
  const X0=400;s+=T(X0,40,'',{});
  const sor=(y,cim,alma,hold,u,kiem)=>T(X0,y,cim,{s:15,a:'start',c:C.ink2})+T(X0+250,y,alma,{s:19,a:'end',c:kiem?C.a:C.ink,f:'STIX Two Text,serif'})+T(X0+460,y,hold,{s:19,a:'end',c:kiem?C.a:C.ink,f:'STIX Two Text,serif'})+T(X0+470,y,u,{s:14,a:'start',c:C.ink2});
  s+=T(X0+250,60,'alma',{s:16,a:'end',w:700})+T(X0+460,60,'Hold',{s:16,a:'end',w:700})+ln(X0,70,X0+500,70,C.ink,1.2);
  s+=sor(100,'tömeg',fmt(ma,1).replace(/,0$/,''),sciS(mh,3),'kg');
  s+=sor(136,'távolság a Föld középpontjától','1 R',fmt(rR,1)+' R','');
  s+=sor(172,'a Föld vonzóereje F = m·a',sciS(ma*9.81,3),sciS(mh*a,2),'N');
  s+=ln(X0,188,X0+500,188,C.hair,1)+sor(222,'gyorsulás a = F / m',sig(9.81,3),sciS(a,3),'m/s²',true);
  s+=T(X0,262,'Az erők nem egyenlők – a Hold tömege sokkal nagyobb.',{s:15,a:'start'})+T(X0,286,'A gyorsulás (az egységnyi tömegre jutó erő) csak a távolságtól függ:',{s:15,a:'start'});
  s+=Qi(X0+20,334,'g',C.a,{s:26})+Qi(X0+46,334,': a =',C.ink,{s:26,i:0})+T(X0+120,334,fmt(9.81/a,0),{s:26,a:'start',f:'STIX Two Text,serif',c:C.a})+Qi(X0+200,334,'≈',C.ink,{s:26,i:0})+T(X0+232,334,'('+fmt(rR,1)+')² = '+fmt(rR*rR,0),{s:26,a:'start',f:'STIX Two Text,serif',c:ok?C.g:C.ink});
  $('wf').innerHTML=kesz(W,H,s);$('hro').textContent=fmt(rR,1)+' R';
  $('wr').innerHTML=rd('a Hold gyorsulása',sciS(a,3)+' m/s²')+rd('g / a',fmt(9.81/a,0))+rd('(r/R)²',fmt(rR*rR,0));
  $('wv').innerHTML=vd('A gyorsulás a távolság négyzetével csökken',ok,'igen – egyezik a Hold mozgásával','nem egyezik');}
 $('hr').addEventListener('input',draw);lp.start();draw();return {stop(){lp.stop();}};}});

/* ---------- Cavendish torziós ingája térben ---------- */
SZ.reg('cav3d',{cim:'Cavendish torziós ingája (3D)',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const m=c.m||0.73,L=c.L||1.8,Tp=(c.T||7)*60,I=2*m*(L/2)**2,D=4*Math.PI**2*I/Tp**2,w0=2*Math.PI/Tp,TAV=6;
 el.innerHTML=`<div class="szk">${gomb(pre,'cgo','Indítás / szünet')}${gomb(pre,'csw','Gömbök átfordítása')}${gomb(pre,'cre','Alaphelyzet')}<span class="szk-sep"></span>${csuszkak(pre,[['cM','nagy gömb',0,200,1,c.M??158],['cd','távolság',15,40,0.5,c.d??23]])}${rejtett(pre,c.yaw??-0.5,c.pitch??0.42)}</div><div class="plate" id="${pre}wf" style="background:${FEHER}"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 if(el.closest('.slide'))$('wr').style.display='none';
 const W=900,H=420,GX=620,GY=60,GW=250,GH=280,TW=40;
 let ph=0,om=0,t=0,sg=1,on=false,hist=[[0,0]];
 const F_=()=>G*m*S2('cM')/(S2('cd')/100)**2,pe_=()=>sg*F_()*L/D,folt=p=>2*p*TAV*100;
 const lp=SZ.loop(dt=>{const h=dt*60/20;for(let k=0;k<20;k++){om+=(-w0*w0*(ph-pe_())-0.3*w0*om)*h;ph+=om*h;t+=h;}const tm=t/60;if(tm-hist[hist.length-1][0]>=0.05)hist.push([tm,folt(ph)]);if(hist.length>3000)hist.shift();draw();});
 function draw(){const M=S2('cM'),d=S2('cd')/100,F=F_(),pe=pe_();let s=SZ.DEFS;const cam=kamera(S2('yw'),S2('pt'),300,H/2+30,150,7);
  const th=Math.max(-0.5,Math.min(0.5,ph*60)); // az elfordulás erősen nagyítva
  const hl=1.0,dz=0.5*d/0.23,Rb=0.17,rb=0.06,el_=[];
  const P=(x,y,z)=>cam(x,y,z);
  const rot=(x,z)=>[x*Math.cos(th)-z*Math.sin(th),x*Math.sin(th)+z*Math.cos(th)];
  const gomb3=(x,y,z,r,fill,lab)=>{const p=P(x,y,z);const R=r*150*p[3];el_.push([p[2],SZ.fx(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${R.toFixed(1)}"/>`,fill,1.3)+(lab?Qi(lab==='M'?p[0]-R-6:p[0]+R+4,p[1]+(lab==='M'?R+18:6),lab,C.ink,{s:19,a:lab==='M'?'end':'start'}):'')]);return p;};
  const szakasz=(a,b,col,w,dd='')=>{const p=P(...a),q=P(...b);el_.push([(p[2]+q[2])/2,vonal(p,q,col,w,dd)]);};
  // talapzat és állvány
  const tal=[[-1.3,-0.75,-0.9],[1.3,-0.75,-0.9],[1.3,-0.75,0.9],[-1.3,-0.75,0.9]].map(p=>P(...p));s+=poly(tal,'#F1F0EC',C.ink2,1);
  szakasz([-1.25,-0.75,-0.8],[-1.25,1.1,-0.8],C.ink2,3);szakasz([-1.25,1.1,-0.8],[0,1.1,0],C.ink2,3);
  // a nagy gömbök forgatható tartója (átfordítás: a gömbök a rúd másik oldalára kerülnek)
  const g1=[hl,0,sg*dz],g2=[-hl,0,-sg*dz];szakasz([g1[0],-0.75,g1[2]],[g1[0],-Rb,g1[2]],C.ink2,2);szakasz([g2[0],-0.75,g2[2]],[g2[0],-Rb,g2[2]],C.ink2,2);
  gomb3(...g1,Rb,'#8A8985','M');gomb3(...g2,Rb,'#8A8985','');
  // torziós szál, rúd, kis golyók
  szakasz([0,1.1,0],[0,0,0],C.ink,1.1);
  const [ax,az]=rot(hl,0),[bx,bz]=rot(-hl,0);szakasz([bx,0,bz],[ax,0,az],C.ink,4);
  const p1=gomb3(ax,0,az,rb,'#C9C8C3','m'),p2=gomb3(bx,0,bz,rb,'#C9C8C3','');
  // erőnyilak a kis golyókon a nagy gömbök felé (jelzésszerű)
  if(M>0){const f1=P(ax,0,az+sg*0.32),f2=P(bx,0,bz-sg*0.32);el_.push([p1[2]-0.02,arrow(p1[0],p1[1],f1[0],f1[1],C.a,3)]);el_.push([p2[2]-0.02,arrow(p2[0],p2[1],f2[0],f2[1],C.a,3)]);}
  // tükör a szálon
  const [mx1,mz1]=rot(0,0.001);const tk=[[-.09,.1],[.09,.1],[.09,.22],[-.09,.22]].map(([u,y])=>{const [x,z]=rot(u,0.02);return P(x,y,z);});el_.push([P(0,.16,0)[2]-0.05,poly(tk,'#D9E6EE',C.ink,1.2)]);
  // lámpa, fénysugár és skála (a ingától „messze”, itt rövidítve)
  const lamp=[-0.6,0.16,2.4],sk=2.6,spot=Math.max(-0.75,Math.min(0.75,folt(ph)/5*0.75));
  szakasz(lamp,[0,0.16,0.02],C.a,1.4);szakasz([0,0.16,0.02],[spot+0.6*0+0.6,0.16,sk],C.a,1.4);
  const sk1=P(-0.15,0.16,sk),sk2=P(1.35,0.16,sk);el_.push([sk1[2],vonal(sk1,sk2,C.ink,3)]);
  for(let q=-5;q<=5;q++){const x=0.6+q*0.15,a=P(x,0.16,sk),b=P(x,0.24,sk);el_.push([a[2],vonal(a,b,C.ink,q%5?1:1.6)]);}
  const sp=P(0.6+spot,0.2,sk);el_.push([sp[2]-0.1,`<circle cx="${sp[0]}" cy="${sp[1]}" r="7" fill="${C.a}"/>`]);
  const lp_=P(...lamp);el_.push([lp_[2],`<rect x="${lp_[0]-12}" y="${lp_[1]-9}" width="24" height="18" fill="${C.hl}" stroke="${C.ink}" stroke-width="1.2"/>`]);
  el_.sort((a,b)=>b[0]-a[0]).forEach(e=>s+=e[1]);
  s+=T(14,H-12,'húzd az ábrát a forgatáshoz · az elfordulás erősen nagyítva · 1 s = 1 perc',{s:12,a:'start',c:C.ink2});
  // grafikon
  const t0=Math.max(0,t/60-TW),gx=tm=>GX+(tm-t0)/TW*GW,gy=v=>GY+GH/2-v/5.5*(GH/2);
  s+=ln(GX,GY,GX,GY+GH,C.ink,1.4)+ln(GX,GY+GH/2,GX+GW+6,GY+GH/2,C.ink,1.2);
  for(let q=-5;q<=5;q+=5){const y=gy(q);s+=ln(GX-5,y,GX,y,C.ink,1)+T(GX-8,y+4,(q>0?'+':q<0?'−':'')+Math.abs(q),{s:13,a:'end'});if(q)s+=ln(GX,y,GX+GW,y,C.hair,1);}
  for(let k=0;k<=TW;k+=10){const x=gx(t0+k);s+=ln(x,GY+GH,x,GY+GH+5,C.ink,1)+T(x,GY+GH+20,fmt(t0+k,0),{s:13});}
  s+=T(GX+GW,GY+GH+40,'idő (perc)',{s:12,a:'end',c:C.ink2})+T(GX-8,GY-14,'fényfolt a skálán (cm)',{s:12,a:'start',c:C.ink2});
  [1,-1].forEach(z=>{const y=gy(z*Math.abs(folt(pe)));s+=ln(GX,y,GX+GW,y,C.g,1.3,'6 4');});
  let dd='';hist.filter(p=>p[0]>=t0).forEach((p,k)=>{dd+=(k?'L':'M')+gx(p[0]).toFixed(1)+' '+gy(Math.max(-5.5,Math.min(5.5,p[1]))).toFixed(1);});if(dd)s+=`<path d="${dd}" fill="none" stroke="${C.a}" stroke-width="2.4"/>`;
  $('wf').innerHTML=kesz(W,H,s);$('cMo').textContent=fmt(M,0)+' kg';$('cdo').textContent=fmt(d*100,1)+' cm';
  $('wr').innerHTML=rd('vonzóerő <i>F</i>',sciS(F,3)+' N')+rd('egyensúlyi elfordulás',fmt(Math.abs(pe)*180/Math.PI,3)+'°')+rd('eltelt idő',fmt(t/60,1)+' perc');
  $('wv').innerHTML=`<i>F</i> = ${sciS(F,3)} N · a rúd elfordulása ${fmt(Math.abs(pe)*180/Math.PI,3)}° · a fényfolt kitérése 6 m-en ${fmt(Math.abs(folt(pe)),2)} cm`;}
 $('cgo').onclick=()=>{on=!on;on?lp.start():lp.stop();};$('csw').onclick=()=>{sg=-sg;if(!on){on=true;lp.start();}draw();};$('cre').onclick=()=>{ph=0;om=0;t=0;sg=1;hist=[[0,0]];draw();};
 ['cM','cd','yw','pt'].forEach(i=>$(i).addEventListener('input',draw));forgathato($('wf'),$,S2,-0.2,1.3);draw();return {stop(){lp.stop();}};}});
})();
