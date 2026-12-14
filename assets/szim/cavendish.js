/* KG3 – Cavendish-kísérlet és a „kimutatható-e?” feladatok szimulációi. 2026.12.14.
   cavendish: a torziós inga felülnézetből (az elfordulás nagyítva), tükör, fénymutató, skála + a fényfolt helye az idő függvényében
   vonzas:    két test (golyók vagy emberek) vonzóereje, összevetve egy küszöbbel (mérleg, érzékelés) logaritmikus skálán
   Fehér lap; vetítéskor a kiolvasósor rejtve (a lényeg az ábrán és az ítéletben van). */
'use strict';
(function(){const {C,fmt,sig,arrow,T,ln,svg,rd,vd}=SZ;
const G=6.67e-11,g0=9.81,FEHER='#FFFFFF';
const Qi=(x,y,t,c,o={})=>T(x,y,t,{f:'STIX Two Text,serif',i:o.i===0?0:1,s:o.s||17,c,a:o.a||'start',halo:1});
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻'};
const supU=n=>String(n).split('').map(ch=>SUP[ch]||ch).join('');
const sciS=(x,n=2)=>{if(!isFinite(x))return'–';if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return fmt(m,n-1)+'·10'+supU(e<0?'−'+(-e):e);};
const kor=(x,y,r,fill,w=1.6)=>SZ.fx(`<circle cx="${x}" cy="${y}" r="${r}"/>`,fill,w);
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
const csuszkak=(pre,L)=>L.map(([id,lab,mn,mx,st,v])=>`<div class="sl"><label for="${pre}${id}">${lab}</label><input type="range" id="${pre}${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"><output id="${pre}${id}o"></output></div>`).join('');
const kesz=(w,h,s)=>svg(w,h,s.split('#F4F3F0').join(FEHER));
const keplet=(x,y,c=C.a)=>{const f=24;return Qi(x,y,'F',c,{s:f})+Qi(x+20,y,'=',C.ink,{s:f,i:0})+Qi(x+44,y,'γ',C.ink,{s:f})+Qi(x+98,y-13,'m₁·m₂',C.ink,{s:f,a:'middle'})+ln(x+66,y-6,x+130,y-6,C.ink,1.5)+Qi(x+98,y+19,'r²',C.ink,{s:f,a:'middle'});};

/* ---------- Cavendish torziós ingája ---------- */
SZ.reg('cavendish',{cim:'Cavendish torziós ingája',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const m=c.m||0.73,L=c.L||1.8,Tp=(c.T||7)*60,I=2*m*(L/2)**2,D=4*Math.PI**2*I/Tp**2,w0=2*Math.PI/Tp,TAV=6; // m: kis golyó, L: rúd, Tp: lengésidő (s), ernyő 6 m-re
 el.innerHTML=`<div class="szk">${gomb(pre,'cgo','Indítás / szünet')}${gomb(pre,'csw','Gömbök átfordítása')}${gomb(pre,'cre','Alaphelyzet')}<span class="szk-sep"></span>${csuszkak(pre,[['cM','nagy gömb',0,200,1,c.M??158],['cd','távolság',15,40,0.5,c.d??23]])}</div><div class="plate" id="${pre}wf" style="background:${FEHER}"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 if(el.closest('.slide'))$('wr').style.display='none';
 const W=900,H=400,cx=215,cy=205,hl=140,SX=470,SY=205,PXcm=26,GX=575,GY=44,GW=300,GH=300,TW=40; // TW: a grafikon időablaka (perc)
 let ph=0,om=0,t=0,sg=1,on=false,hist=[[0,0]];
 const F_=()=>G*m*S2('cM')/(S2('cd')/100)**2,pe_=()=>sg*F_()*L/D,folt=p=>2*p*TAV*100; // fényfolt kitérése cm-ben
 const lp=SZ.loop(dt=>{const h=dt*60/20;for(let k=0;k<20;k++){om+=(-w0*w0*(ph-pe_())-0.3*w0*om)*h;ph+=om*h;t+=h;}
  const tm=t/60;if(tm-hist[hist.length-1][0]>=0.05)hist.push([tm,folt(ph)]);if(hist.length>3000)hist.shift();draw();});
 function draw(){const M=S2('cM'),d=S2('cd')/100,F=F_(),pe=pe_();let s=SZ.DEFS;
  const dpx=d*300,th=Math.max(-0.5,Math.min(0.5,ph*100)),ca=Math.cos(th),sa=Math.sin(th);
  // nagy gömbök: a rúd két végénél, átellenes oldalon (átfordítással a másik oldalra kerülnek)
  [[1,-1],[-1,1]].forEach(([sx,sy])=>{s+=kor(cx+sx*hl,cy+sg*sy*dpx,30,'#8A8985');});
  s+=Qi(cx+hl+38,cy-sg*dpx+7,'M',C.ink,{s:20});
  const x1=cx+hl*ca,y1=cy-hl*sa,x2=cx-hl*ca,y2=cy+hl*sa;
  s+=ln(x1,y1,x2,y2,C.ink,4)+kor(x1,y1,11,'#C9C8C3',1.3)+kor(x2,y2,11,'#C9C8C3',1.3)+Qi(x1+4,y1+(sg>0?30:-18),'m',C.ink,{s:18});
  // erőnyilak a kis golyókon (a nagy gömb felé; jelzésszerű hossz)
  const La=M>0?34:0;if(La){s+=arrow(x1,y1,x1,y1-sg*La,C.a,3.2)+arrow(x2,y2,x2,y2+sg*La,C.a,3.2)+Qi(x1+12,y1-sg*La/2+6,'F',C.a,{s:20})+Qi(x2-28,y2+sg*La/2+6,'F',C.a,{s:20});}
  // torziós szál (felülről pont) és tükör
  s+=`<circle cx="${cx}" cy="${cy}" r="6" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`+ln(cx+16*sa-14*ca,cy+16*ca+14*sa-0,cx+16*sa+14*ca,cy+16*ca-14*sa,C.ink,4);
  s+=ln(cx,cy,cx+hl+60,cy,C.ink2,1,'5 4');
  // ernyő skálával és fényfolt
  s+=ln(SX,SY-5.4*PXcm,SX,SY+5.4*PXcm,C.ink,2);for(let q=-5;q<=5;q++)s+=ln(SX,SY-q*PXcm,SX+(q%5?8:14),SY-q*PXcm,C.ink,1)+(q%5?'':T(SX+20,SY-q*PXcm+5,(q>0?'+':q<0?'−':'')+Math.abs(q)+' cm',{s:13,a:'start'}));
  const sp=folt(ph),yy=SY-Math.max(-5.3,Math.min(5.3,sp))*PXcm;
  s+=`<line x1="${cx+16*sa}" y1="${cy+16*ca}" x2="${SX}" y2="${yy}" stroke="${C.a}" stroke-width="1.6" opacity=".75"/>`+`<circle cx="${SX-3}" cy="${yy}" r="7" fill="${C.a}"/>`;
  s+=T(SX,SY+5.4*PXcm+22,'ernyő (6 m)',{s:12,c:C.ink2});
  s+=T(14,H-12,'felülnézet · az elfordulás 100-szoros nagyításban · 1 s = 1 perc',{s:12,a:'start',c:C.ink2});
  // grafikon: a fényfolt helye az idő függvényében
  const t0=Math.max(0,t/60-TW),gx=tm=>GX+(tm-t0)/TW*GW,gy=v=>GY+GH/2-v/5.5*(GH/2);
  s+=ln(GX,GY,GX,GY+GH,C.ink,1.4)+ln(GX,GY+GH/2,GX+GW+6,GY+GH/2,C.ink,1.2);
  for(let q=-5;q<=5;q+=5){const y=gy(q);s+=ln(GX-5,y,GX,y,C.ink,1)+T(GX-8,y+4,(q>0?'+':q<0?'−':'')+Math.abs(q),{s:13,a:'end'});if(q)s+=ln(GX,y,GX+GW,y,C.hair,1);}
  for(let k=0;k<=TW;k+=10){const x=gx(t0+k);s+=ln(x,GY+GH,x,GY+GH+5,C.ink,1)+T(x,GY+GH+20,fmt(t0+k,0),{s:13});}
  s+=T(GX+GW,GY+GH+40,'idő (perc)',{s:12,a:'end',c:C.ink2})+T(GX-8,GY-14,'fényfolt (cm)',{s:12,a:'start',c:C.ink2});
  [1,-1].forEach(z=>{const y=gy(z*Math.abs(folt(pe)));s+=ln(GX,y,GX+GW,y,C.g,1.3,'6 4');});
  s+=T(GX+GW,gy(Math.abs(folt(pe)))-6,'egyensúly',{s:12,a:'end',c:C.g,halo:1});
  let dd='';hist.filter(p=>p[0]>=t0).forEach((p,k)=>{dd+=(k?'L':'M')+gx(p[0]).toFixed(1)+' '+gy(Math.max(-5.5,Math.min(5.5,p[1]))).toFixed(1);});
  if(dd)s+=`<path d="${dd}" fill="none" stroke="${C.a}" stroke-width="2.4"/>`;
  $('wf').innerHTML=kesz(W,H,s);$('cMo').textContent=fmt(M,0)+' kg';$('cdo').textContent=fmt(d*100,1)+' cm';
  $('wr').innerHTML=rd('vonzóerő <i>F</i>',sciS(F,3)+' N')+rd('egyensúlyi elfordulás',fmt(Math.abs(pe)*180/Math.PI,3)+'°')+rd('lengésidő',fmt(Tp/60,0)+' perc')+rd('eltelt idő',fmt(t/60,1)+' perc');
  $('wv').innerHTML=`<i>F</i> = ${sciS(F,3)} N · a rúd elfordulása ${fmt(Math.abs(pe)*180/Math.PI,3)}° · a fényfolt kitérése <b style="padding:0">${fmt(Math.abs(folt(pe)),2)} cm</b> (átfordítás után kétszer ennyit mozdul)`;}
 $('cgo').onclick=()=>{on=!on;on?lp.start():lp.stop();};
 $('csw').onclick=()=>{sg=-sg;if(!on){on=true;lp.start();}draw();};
 $('cre').onclick=()=>{ph=0;om=0;t=0;sg=1;hist=[[0,0]];draw();};
 ['cM','cd'].forEach(i=>$(i).addEventListener('input',draw));
 draw();return {stop(){lp.stop();}};}});

/* ---------- Két test vonzása – kimutatható / érezhető? ---------- */
SZ.reg('vonzas',{cim:'Két test vonzóereje',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const konyv=c.mod==='konyv',ember=c.mod==='ember'||konyv,K=c.kuszob||(ember?1e-3:9.81e-7),KN=c.kuszobNev||(ember?'a bőrön még érezhető legkisebb erő (1 mN)':'0,1 mg súlya (a mérleg pontossága)');
 const L=konyv?[['v1','ember',30,120,1,c.m1??70],['v2','könyv',0.2,3,0.1,c.m2??1.2],['vr','távolság',0.1,1,0.01,c.r??0.15]]:ember?[['v1','1. tömeg',20,120,1,c.m1??70],['v2','2. tömeg',20,120,1,c.m2??60],['vr','távolság',0.3,3,0.05,c.r??1]]:[['v1','kis golyó',0.1,2,0.01,c.m1??0.73],['v2','nagy gömb',10,300,1,c.m2??158],['vr','távolság',0.1,0.6,0.005,c.r??0.23]];
 el.innerHTML=`<div class="szk">${csuszkak(pre,L)}</div><div class="plate" id="${pre}wf" style="background:${FEHER}"></div><div class="verdict" id="${pre}wv"></div><div class="read" id="${pre}wr"></div>`;
 if(el.closest('.slide'))$('wr').style.display='none';
 const W=900,H=330,BX=520,BW=340,LO=-10,HI=3; // logaritmikus erőskála: 10⁻¹⁰ … 10³ N
 function test(x,y,m,lab,k2){if(konyv&&k2){const w=34*Math.cbrt(m/1.2),h=46*Math.cbrt(m/1.2);return SZ.fx(`<rect x="${x-w/2}" y="${y-60-h/2}" width="${w}" height="${h}"/>`,C.rosf,1.4)+T(x,y-60+5,'FIZ',{s:11,w:700})+T(x,y+22,lab,{s:14});}
  if(ember){const k=Math.cbrt(m/70),h=110*k;return SZ.fx(`<circle cx="${x}" cy="${y-h*0.78}" r="${15*k}"/>`,'#E8C9A6',1.4)+SZ.fx(`<rect x="${x-22*k}" y="${y-h*0.62}" width="${44*k}" height="${h*0.62}" rx="${14*k}"/>`,C.vf,1.4)+T(x,y+22,lab,{s:14});}
  const r=Math.max(7,48*Math.cbrt(m/300));return kor(x,y-r,r,'#8A8985')+T(x,y+22,lab,{s:14});}
 function draw(){const m1=S2('v1'),m2=S2('v2'),r=S2('vr'),F=G*m1*m2/(r*r),ok=F>=K;let s=SZ.DEFS;
  const yb=230,x1=110,x2=x1+Math.min(330,60+r/(konyv?1:ember?3:0.6)*270),u=ember?' kg':' kg';
  s+=ln(30,yb,470,yb,C.hair,1.2);
  s+=test(x1,yb,m1,fmt(m1,ember?0:2)+u)+test(x2,yb,m2,fmt(m2,konyv?1:0)+u,true);
  const rr=(m,k2)=>konyv&&k2?20:ember?26*Math.cbrt(m/70):Math.max(7,48*Math.cbrt(m/300))+6,o1=rr(m1),o2=rr(m2,true),ya=ember?yb-60:yb-Math.max(7,48*Math.cbrt(m2/300)),Fmn=G*L[0][2]*L[1][2]/L[2][3]**2,Fmx=G*L[0][3]*L[1][3]/L[2][2]**2,La=30+120*Math.max(0,Math.min(1,Math.log(F/Fmn)/Math.log(Fmx/Fmn)));
  /* 2026.12.14.: a nyíl hossza az erővel nő (logaritmikusan, jelzésszerűen) – közelebb hosszabb nyíl; a két nyíl kicsit eltolva, hogy átfedéskor is látsszanak */
  s+=arrow(x1+o1-4,ya-9,x1+o1-4+La,ya-9,C.a,3.4)+arrow(x2-o2+4,ya+9,x2-o2+4-La,ya+9,C.a,3.4)+Qi(x1+o1+4,ya-20,'F',C.a,{s:20})+Qi(x2-o2-18,ya+34,'F',C.a,{s:20});
  s+=ln(x1,yb+40,x2,yb+40,C.ink2,1.2)+ln(x1,yb+33,x1,yb+47,C.ink2,1.2)+ln(x2,yb+33,x2,yb+47,C.ink2,1.2)+Qi((x1+x2)/2,yb+66,'r = '+fmt(r,ember?2:3).replace(/,?0+$/,'')+' m',C.ink2,{s:18,a:'middle',i:0});
  s+=keplet(40,56);
  // logaritmikus összevetés
  const bx=v=>BX+(Math.log10(Math.max(v,1e-12))-LO)/(HI-LO)*BW,y0=80,bh=34,gap=62;
  s+=T(BX,y0-38,'erők összevetése (N, logaritmikus skála)',{s:13,a:'start',c:C.ink2});
  const sorok=[[F,C.a,'a két test vonzóereje'],[K,'#8A8985',KN]];if(konyv)sorok.push([m2*g0,C.g,'a könyv súlya (a Föld vonzása)']);else if(ember)sorok.push([m1*g0,C.g,'a Föld vonzása az 1. testre']);
  sorok.forEach(([v,col,nev],k)=>{const y=y0+k*gap;s+=SZ.fx(`<rect x="${BX}" y="${y}" width="${Math.max(2,bx(v)-BX)}" height="${bh}"/>`,k===0?C.af:k===1?'#D6D5D1':C.gf,1.2)+T(BX+6,y-6,nev,{s:13,a:'start'})+(bx(v)>BX+BW-90?T(bx(v)-8,y+bh/2+6,sciS(v,2)+' N',{s:16,a:'end',c:C.ink,halo:1}):T(Math.max(BX+8,bx(v))+8,y+bh/2+6,sciS(v,2)+' N',{s:16,a:'start',c:k===0?C.a:C.ink,halo:1}));});
  const ya2=y0+sorok.length*gap;s+=ln(BX,ya2,BX+BW,ya2,C.ink,1.2);
  for(let e=LO;e<=HI;e+=2){const x=bx(Math.pow(10,e));s+=ln(x,ya2,x,ya2+5,C.ink,1)+T(x,ya2+20,'10'+supU(e<0?'−'+(-e):e),{s:13});}
  s+=ln(bx(K),y0-10,bx(K),ya2,C.ink,1.2,'5 4');
  const hany=K/F;
  $('wf').innerHTML=kesz(W,H,s);$('v1o').textContent=fmt(m1,ember?0:2)+' kg';$('v2o').textContent=fmt(m2,konyv?1:0)+' kg';$('vro').textContent=konyv?fmt(r*100,0)+' cm':fmt(r*(ember?1:100),ember?2:1)+(ember?' m':' cm');
  $('wr').innerHTML=rd('vonzóerő <i>F</i>',sciS(F,3)+' N')+rd('küszöb',sciS(K,2)+' N')+rd(ok?'a küszöb hányszorosa':'ennyiszer kisebb a küszöbnél',ok?fmt(F/K,1):sig(hany,2));
  $('wv').innerHTML=vd(ember?'Érezhető a vonzás':'Kimutatható a mérleggel',ok,'igen','nem')+` · <i>F</i> = ${sciS(F,3)} N`+(ok?'':`, kb. ${sig(hany,2)}-szer kisebb a küszöbnél`);}
 ['v1','v2','vr'].forEach(i=>$(i).addEventListener('input',draw));draw();return {stop(){}};}});
})();
