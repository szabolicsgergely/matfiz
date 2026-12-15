/* KG3 – Gravitációs erő: közös szimulációs modulok (feladatoldal, bemutató). 2026.12.10.
   holdalma · torzio (Cavendish) · fold (a Föld „lemérése”) · muhold · semleges (Föld–Hold) · newton (Newton ágyúja) */
'use strict';
(function(){const {C,fmt,sig,arrow,T,ln,svg,rd,vd}=SZ;
const G=6.67e-11,MF=5.97e24,RF=6.37e6,MH=7.35e22,DFH=3.84e8;
const Qi=(x,y,t,c,o={})=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s:o.s||17,c,a:o.a||'start',halo:1});
const kor=(x,y,r,fill,w=1.6)=>SZ.fx(`<circle cx="${x}" cy="${y}" r="${r}"/>`,fill,w);
const sci=(x,n=3)=>{if(!isFinite(x))return'–';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return fmt(m,n-1)+'·10<sup>'+(e<0?'−'+(-e):e)+'</sup>';};
const SUPg={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻'};
const sciS=(x,n=2)=>{if(!isFinite(x))return'–';if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return sig(x,n);const m=x/Math.pow(10,e);return fmt(m,n-1)+'·10'+String(e<0?'−'+(-e):e).split('').map(ch=>SUPg[ch]||ch).join('');};
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
function bars(x,y,w,h,items,max){let s=ln(x-6,y+h,x+items.length*(w+18),y+h);items.forEach(([v,c,l],k)=>{const hh=h*Math.min(1,v/max),xx=x+k*(w+18);s+=SZ.fx(`<rect x="${xx}" y="${y+h-hh}" width="${w}" height="${hh}"/>`,c,1.2)+T(xx+w/2,y+h+15,l,{s:12});});return s;}

/* ---------- 1. Newton almája és a Hold ---------- */
SZ.reg('holdalma',{cim:'Newton almája és a Hold',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 SZ.UI(el,'Ugyanaz az erő ejti le az almát és tartja pályán a Holdat? (nem méretarányos)',[['hr','a Hold pályasugara (Föld-sugárban)',20,80,0.1,c.rR||60.3],['ht','keringési idő (nap)',5,60,0.1,c.T||27.3]],pre);
 let fi=0,ya=0;const lp=SZ.loop(dt=>{fi+=dt*2*Math.PI/(S2('ht')/27.3*9);ya=(ya+dt*60)%60;draw();});
 function draw(){const rR=S2('hr'),Tn=S2('ht'),r=rR*RF,Tt=Tn*86400,a=4*Math.PI**2*r/Tt**2,gr=9.81/rR**2,ok=Math.abs(a/gr-1)<0.04;
  const ex=200,ey=180,re=30,ro=re+rR*2;let s=SZ.DEFS;
  s+=`<circle cx="${ex}" cy="${ey}" r="${ro}" fill="none" stroke="${C.hair}" stroke-width="1.5" stroke-dasharray="5 5"/>`+kor(ex,ey,re,C.wf)+T(ex,ey+5,'Föld',{s:12});
  const hx=ex+ro*Math.cos(fi),hy=ey-ro*Math.sin(fi);s+=kor(hx,hy,10,'#D6D5D1',1.3);
  const L=48,ux=(ex-hx)/ro,uy=(ey-hy)/ro;s+=arrow(hx,hy,hx+ux*L,hy+uy*L,C.a,2.6)+Qi(hx+ux*L+6,hy+uy*L-4,'a',C.a);
  // alma a fánál
  const tx=ex-8,ty=ey-re;s+=ln(tx,ty,tx,ty-30,C.br,4)+`<circle cx="${tx}" cy="${ty-38}" r="15" fill="${C.gf}" stroke="${C.g}" stroke-width="1.3"/>`;
  const ay=ty-26+Math.min(ya,24);s+=`<circle cx="${tx+14}" cy="${ay}" r="5" fill="${C.af}" stroke="${C.a}" stroke-width="1.2"/>`+arrow(tx+24,ay,tx+24,ay+22,C.g,2.2)+Qi(tx+28,ay+20,'g',C.g,{s:15});
  s+=T(540,28,'gyorsulás (×10⁻³ m/s²)',{s:13,c:C.ink2})+bars(480,50,46,240,[[a*1000,C.af,'a Holdé'],[gr*1000,C.gf,'g·(R/r)²']],Math.max(a,gr)*1000*1.15);
  s+=T(503,50+240-240*Math.min(1,a/(Math.max(a,gr)*1.15))-6,fmt(a*1000,2),{s:13,c:C.a})+T(567,50+240-240*Math.min(1,gr/(Math.max(a,gr)*1.15))-6,fmt(gr*1000,2),{s:13,c:C.g});
  $('wf').innerHTML=svg(660,360,s);$('hro').textContent=fmt(rR,1)+' R';$('hto').textContent=fmt(Tn,1)+' nap';
  $('wr').innerHTML=rd('a Hold gyorsulása',sci(a,3)+' m/s²')+rd('g / a',fmt(9.81/a,0))+rd('(r/R)²',fmt(rR*rR,0))+rd('1 s alatt „esik”',fmt(a/2*1000,2)+' mm');
  $('wv').innerHTML=vd('Newton 1/r² törvénye',ok,'egyezik a Hold mozgásával','nem egyezik');}
 bind(['hr','ht'],draw);lp.start();return {stop(){lp.stop();}};}});

/* ---------- 2. Cavendish torziós ingája ---------- */
SZ.reg('torzio',{cim:'Cavendish torziós ingája',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 SZ.UI(el,'Torziós inga felülnézetből – az elfordulás 100-szorosra nagyítva, az idő 60-szorosra gyorsítva',[['tM','a nagy gömb tömege (kg)',0,200,1,c.M??158],['td','középpontok távolsága (cm)',15,40,0.5,c.d??23]],pre);
 const m=c.m||0.73,L=c.L||1.8,Tp=(c.T||7)*60,I=2*m*(L/2)**2,D=4*Math.PI**2*I/Tp**2,w0=2*Math.PI/Tp;
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'tgo','Indítás / szünet')}${gomb(pre,'tsw','Gömbök átfordítása')}${gomb(pre,'tre','Alaphelyzet')}</div>`);
 let ph=0,om=0,t=0,sg=1,on=false;const lp=SZ.loop(dt=>{for(let k=0;k<10;k++){const h=dt*60/10,F=G*m*S2('tM')/(S2('td')/100)**2,pe=sg*F*L/D;om+=(-w0*w0*(ph-pe)-0.5*w0*om)*h;ph+=om*h;t+=h;}draw();});
 function draw(){const M=S2('tM'),d=S2('td')/100,F=G*m*M/d**2,pe=sg*F*L/D,sp=2*ph*6*100;
  const cx=230,cy=180,hl=150,k=100,dpx=d*300,tm=Math.asin(Math.max(0,Math.min(1,(dpx-44)/hl))),th=Math.max(-tm,Math.min(tm,ph*k)),ca=Math.cos(th),sa=Math.sin(th);let s=SZ.DEFS;
  // nagy gömbök (rögzített)
  [[1,-1],[-1,1]].forEach(([sx,sy])=>{s+=kor(cx+sx*hl,cy+sg*sy*dpx,30,'#8A8985');});
  s+=T(cx+hl+42,cy-sg*dpx+6,'M',{f:'STIX Two Text,serif',i:1,s:17});
  // rúd és kis golyók
  const x1=cx+hl*ca,y1=cy-hl*sa,x2=cx-hl*ca,y2=cy+hl*sa;s+=ln(x1,y1,x2,y2,C.ink,4)+kor(x1,y1,10,'#C9C8C3',1.3)+kor(x2,y2,10,'#C9C8C3',1.3);
  s+=`<circle cx="${cx}" cy="${cy}" r="6" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`+ln(cx-18*sa-14*ca,cy-18*ca+14*sa,cx-18*sa+14*ca,cy-18*ca-14*sa,C.ink,4);
  s+=ln(cx,cy,cx,cy-hl-10,C.ink2,1,'5 4');
  // fénysugár és skála
  const sx=600,sy0=180;s+=ln(sx,sy0-150,sx,sy0+150,C.ink,2);for(let q=-5;q<=5;q++)s+=ln(sx,sy0-q*30,sx+(q%5?8:14),sy0-q*30,C.ink,1)+(q%5?'':T(sx+30,sy0-q*30+4,q+' cm',{s:11}));
  const yy=sy0-Math.max(-5.2,Math.min(5.2,sp))*30;s+=`<line x1="${cx}" y1="${cy-18}" x2="${sx}" y2="${yy}" stroke="${C.a}" stroke-width="1.4" opacity=".7"/>`+`<circle cx="${sx-4}" cy="${yy}" r="6" fill="${C.a}"/>`+T(sx-40,sy0+168,'ernyő (6 m-re)',{s:12,c:C.ink2});
  $('wf').innerHTML=svg(660,360,s);$('tMo').textContent=fmt(M,0)+' kg';$('tdo').textContent=fmt(d*100,1)+' cm';
  $('wr').innerHTML=rd('vonzóerő <i>F</i>',sci(F,3)+' N')+rd('egyensúlyi elfordulás',fmt(Math.abs(pe)*180/Math.PI,3)+'°')+rd('a fényfolt egyensúlyi kitérése',fmt(Math.abs(2*pe*600),2)+' cm')+rd('eltelt idő',fmt(t/60,1)+' perc');
  $('wv').innerHTML=vd('0,1 mg-os mérleggel',F>9.81e-7,'kimutatható','nem mutatható ki')+' · lengésidő: '+fmt(Tp/60,0)+' perc';}
 $('tgo').onclick=()=>{on=!on;on?lp.start():lp.stop();};$('tsw').onclick=()=>{sg=-sg;if(!on){on=true;lp.start();}draw();};$('tre').onclick=()=>{ph=0;om=0;t=0;sg=1;draw();};
 bind(['tM','td'],draw);return {stop(){lp.stop();}};}});

/* ---------- 3. Megmérjük a Földet ---------- */
SZ.reg('fold',{cim:'A Föld lemérése és a forgás',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 /* 2026.12.14. (Szabolics): a Föld belső szerkezete helyett a forgás: γmM/R² = mg + m·r·ω² (r = R·cos φ, a tengelytől mért távolság).
    A gravitációs erő adja a nehézségi erőt ÉS a forgáshoz szükséges centripetális erőt. A centripetális rész nyila erősen nagyítva. */
 SZ.UI(el,'A gravitációs erő a forgó Föld felszínén: nehézségi erő + centripetális erő',[['fphi','földrajzi szélesség (°)',0,90,1,c.phi??0],['fT','egy nap hossza (óra)',1.4,24,0.1,c.T||24]],pre);
 function draw(){const g0=9.81,R=RF,M=g0*R*R/G,rho=M/(4/3*Math.PI*R**3),phi=S2('fphi')*Math.PI/180,Tn=S2('fT')*3600,w=2*Math.PI/Tn;
  const gg=G*M/R**2,acp=R*Math.cos(phi)*w*w; // gravitációs térerősség és a centripetális gyorsulás nagysága
  const gx=-gg*Math.cos(phi)+acp,gy=-gg*Math.sin(phi),gm=Math.hypot(gx,gy); // mért g = g_grav − a_cp (vektorosan; x: a tengelytől kifelé)
  let s=SZ.DEFS;const cx=250,cy=205,r=150;
  s+=SZ.fx(`<circle cx="${cx}" cy="${cy}" r="${r}"/>`,C.wf,1.6)+ln(cx,cy-r-34,cx,cy+r+24,C.ink2,1.4,'8 5')+ln(cx-r,cy,cx+r,cy,C.hair,1,'4 4')+T(cx-r-6,cy+4,'Egyenlítő',{s:12,a:'end',c:C.ink2});
  s+=`<path d="M${cx-22} ${cy-r-20} A22 7 0 1 0 ${cx+22} ${cy-r-20}" fill="none" stroke="${C.p}" stroke-width="2"/>`+arrow(cx+18,cy-r-16,cx+24,cy-r-21,C.p,2)+Qi(cx+30,cy-r-24,'ω',C.p,{s:20});
  const px=cx+r*Math.cos(phi),py=cy-r*Math.sin(phi);
  if(phi>0.15)s+=ln(px,py,cx,py,C.ink2,1,'3 3')+Qi((px+cx)/2-4,py-6,'r',C.ink2,{s:16});
  /* vektorháromszög: F_grav = mg + F_cp (a centripetális rész 25-szörösen nagyítva); az mg és az F_cp egy párhuzamos sávban, hogy ne takarják az F_grav-ot */
  const L=150,k=L/gg,NAG=25,ux=-Math.cos(phi),uy=Math.sin(phi),nx=-uy,ny=ux,ox=-nx*20,oy=-ny*20;
  const fx=px+ux*L,fy=py+uy*L,cp=acp*k*NAG,mx=fx+cp,my=fy;
  s+=arrow(px,py,fx,fy,C.a,3.6)+T((px+fx)/2+nx*16,(py+fy)/2+ny*16-2,'<tspan font-family="STIX Two Text,serif" font-style="italic" font-size="20">F</tspan><tspan font-size="12" dy="5">grav</tspan>',{s:16,c:C.a,halo:1});
  s+=arrow(px+ox,py+oy,mx+ox,my+oy,C.g,3.2)+T((px+mx)/2+ox*2.1,(py+my)/2+oy*2.1+6,'<tspan font-family="STIX Two Text,serif" font-style="italic">mg</tspan>',{s:19,c:C.g,halo:1});
  if(cp>4)s+=arrow(mx+ox,my+oy,fx+ox,fy+oy,C.o,3)+T(fx+ox-cp/2+ox*1.2,fy+oy+oy*1.2+5,'m·r·ω²',{s:14,c:C.o,f:'STIX Two Text,serif',halo:1});
  s+=`<circle cx="${px}" cy="${py}" r="6" fill="#D6D5D1" stroke="${C.ink}" stroke-width="1.4"/>`;
  s+=T(12,20,'a centripetális rész nyila 25-szörösen nagyítva',{s:12,a:'start',c:C.ink2});
  // jobb oldal: számok
  const X0=470;s+=Qi(X0,52,'γ',C.ink,{s:22})+T(X0+16,52,'mM/R² = mg + m·r·ω²',{s:20,a:'start',f:'STIX Two Text,serif'})+T(X0,78,'(r = R·cos φ: a forgástengelytől mért távolság)',{s:12,a:'start',c:C.ink2});
  const sor=(y,l,v,c)=>T(X0,y,l,{s:15,a:'start',c:C.ink2})+T(X0+400,y,v,{s:20,a:'end',c:c||C.ink,f:'STIX Two Text,serif'});
  s+=sor(122,'a gravitáció gyorsítása γM/R²',fmt(gg,3)+' m/s²',C.a)+sor(156,'centripetális gyorsulás r·ω²',fmt(acp,acp<0.1?4:2)+' m/s²',C.o)+sor(190,'mért nehézségi gyorsulás g',fmt(gm,3)+' m/s²',C.g)+sor(224,'eltérés',fmt((gg-gm)/gg*100,2)+' %');
  s+=ln(X0,244,X0+400,244,C.hair,1)+sor(276,'a Föld tömege M = gR²/γ',sciS(M,3)+' kg')+sor(308,'átlagsűrűség',fmt(rho,0)+' kg/m³')+T(X0,336,'a felszíni kőzetek: kb. 2700 kg/m³ → a belseje sűrűbb (vasmag)',{s:13,a:'start',c:C.ink2});
  $('wf').innerHTML=svg(900,400,s);$('fphio').textContent=fmt(S2('fphi'),0)+'°';$('fTo').textContent=fmt(S2('fT'),1)+' óra';
  $('wr').innerHTML=rd('γM/R²',fmt(gg,3)+' m/s²')+rd('r·ω²',fmt(acp,4)+' m/s²')+rd('mért g',fmt(gm,3)+' m/s²')+rd('M',sci(M,3)+' kg')+rd('ρ',fmt(rho,0)+' kg/m³');
  $('wv').innerHTML=gm<0.05*gg?'A forgás „elvinné” a teljes gravitációs erőt: az Egyenlítőn <b>súlytalanok</b> lennénk (13.★).':vd('A forgás miatti eltérés',(gg-gm)/gg<0.01,'1%-nál kisebb: elhanyagolható','1%-nál nagyobb: nem hanyagolható el');}
 bind(['fphi','fT'],draw);return {stop(){}};}});

/* ---------- 4. Műhold körpályán ---------- */
SZ.reg('muhold',{cim:'Műhold körpályán',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 const hk=x=>200*Math.pow(200,x/1000),kh=h=>1000*Math.log(h/200)/Math.log(200);
 SZ.UI(el,'Műhold körpályán – méretarányos rajz, 1 s = 1000 s (a Föld is forog)',[['mh','magasság (km)',0,1000,1,Math.round(kh(c.h||420))]],pre);
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'mp1','ISS · 420 km')}${gomb(pre,'mp2','GPS · 20 200 km')}${gomb(pre,'mp3','geostacionárius')}</div>`);
 let fi=0,fe=0;const lp=SZ.loop(dt=>{const h=hk(S2('mh'))*1000,r=RF+h,Tt=2*Math.PI*Math.sqrt(r**3/(G*MF));fi+=dt*1000*2*Math.PI/Tt;fe+=dt*1000*2*Math.PI/86164;draw();});
 function draw(){const hkm=hk(S2('mh')),r=RF+hkm*1000,v=Math.sqrt(G*MF/r),Tt=2*Math.PI*r/v;
  const cx=230,cy=180,op=Math.min(165,140*r/RF),ep=op*RF/r;let s=SZ.DEFS;
  s+=`<circle cx="${cx}" cy="${cy}" r="${op}" fill="none" stroke="${C.v}" stroke-width="1.5" stroke-dasharray="6 5"/>`+kor(cx,cy,ep,C.wf);
  const bx=cx+ep*Math.cos(fe+1.2),by=cy-ep*Math.sin(fe+1.2);s+=`<circle cx="${bx}" cy="${by}" r="4" fill="${C.ros}"/>`;
  const sx=cx+op*Math.cos(fi),sy=cy-op*Math.sin(fi);s+=SZ.fx(`<rect x="${sx-7}" y="${sy-5}" width="14" height="10"/>`,'#D6D5D1',1.3);
  const tx=-Math.sin(fi),ty=-Math.cos(fi);s+=arrow(sx,sy,sx+tx*50,sy+ty*50,C.v,2.6)+Qi(sx+tx*50+6,sy+ty*50,'v',C.v);
  const ux=(cx-sx)/op,uy=(cy-sy)/op;s+=arrow(sx,sy,sx+ux*36,sy+uy*36,C.a,2.6)+Qi(sx+ux*36+6,sy+uy*36+14,'F',C.a);
  s+=T(455,300,'rózsaszín pont: Budapest',{s:12,c:C.ink2,a:'start'});
  s+=T(470,60,'r = R + h = '+fmt(r/1000,0)+' km',{s:15,a:'start'})+T(470,95,'F = mv²/r  ⇒  v = √(γM/r)',{s:15,a:'start',f:'STIX Two Text,serif'})+T(470,130,'T = 2πr/v',{s:15,a:'start',f:'STIX Two Text,serif'});
  $('wf').innerHTML=svg(660,360,s);$('mho').textContent=fmt(hkm,0)+' km';
  $('wr').innerHTML=rd('sebesség',fmt(v/1000,2)+' km/s')+rd('keringési idő',Tt<7200?fmt(Tt/60,1)+' perc':fmt(Tt/3600,2)+' óra')+rd('kör naponta',fmt(86400/Tt,2))+rd('3 óra alatt',fmt(10800/Tt,2)+' kör');
  $('wv').innerHTML=vd('Egy 3 órás este alatt kétszer is áthaladhat',10800/Tt>=1.9,'igen','nem');}
 const set=h=>{$('mh').value=Math.round(kh(h));draw();};$('mp1').onclick=()=>set(420);$('mp2').onclick=()=>set(20200);$('mp3').onclick=()=>set(35786);
 bind(['mh'],draw);lp.start();return {stop(){lp.stop();}};}});

/* ---------- F ∼ mM/r² (2026.12.15.): arányosság γ nélkül – m, M, r csúszkával, az erő a kiindulóhoz képest ---------- */
SZ.reg('aranyos',{cim:'F ∼ mM/r²',mount(el,c={},opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 SZ.UI(el,'Hányszorosára változik a vonzóerő?',[['am','m (az alma tömege, ×)',1,4,0.5,1],['aM','M (a Föld tömege, ×)',1,4,0.5,1],['ar','r (a távolság, ×)',1,3,0.5,1]],pre);
 const x0=(v)=>fmt(v,v%1?1:0);
 function draw(){const m_=S2('am'),M_=S2('aM'),r=S2('ar'),k=m_*M_/(r*r),W=640,H=330,y=150,X0=95,d=160*r*0.95,X1=X0+d;
  const RM=42*Math.cbrt(M_),Rm=11*Math.cbrt(m_),L=Math.max(14,Math.min(230,60*Math.sqrt(k)));let s=SZ.DEFS;
  s+=ln(X0,y+80,X1,y+80,C.ink2,1.2)+ln(X0,y+72,X0,y+88,C.ink2,1.2)+ln(X1,y+72,X1,y+88,C.ink2,1.2)+Qi((X0+X1)/2-30,y+108,'r',C.ink2,{s:20})+T((X0+X1)/2-14,y+106,'×'+x0(r),{s:17,a:'start',c:C.ink2});
  s+=kor(X0,y,RM,C.wf)+Qi(X0-8,y+7,'M',C.ink,{s:22})+kor(X1,y,Rm,'#D6D5D1',1.4)+Qi(X1-6,y-Rm-10,'m',C.ink,{s:20});
  s+=arrow(X1-Rm,y,X1-Rm-L,y,C.a,4)+arrow(X0+RM,y,X0+RM+L,y,C.a,4);
  s+=Qi(X1-Rm-L/2-8,y-16,'F',C.a,{s:22})+Qi(X0+RM+L/2-8,y-16,'F',C.a,{s:22});
  s+=Qi(330,48,'F',C.a,{s:30})+T(356,46,' = '+(k>=1?x0(Math.round(k*100)/100):fmt(k,2))+' × F₀',{s:28,a:'start',c:C.a,f:'STIX Two Text,serif'});
  $('wf').innerHTML=svg(W,H,s);$('amo').textContent='×'+x0(m_);$('aMo').textContent='×'+x0(M_);$('aro').textContent='×'+x0(r);
  $('wv').innerHTML=`<span>${x0(m_)} · ${x0(M_)} / ${x0(r)}² = <b style="padding:0">${fmt(k,k<1?3:2)}</b>-szeres erő</span>`;$('wr').innerHTML='';}
 bind(['am','aM','ar'],draw);return {stop(){}};}});

/* ---------- 5. Föld–Hold semleges pont ---------- */
SZ.reg('semleges',{cim:'Föld–Hold semleges pont (Apollo)',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 /* 2026.12.14. (2.): a gravitációs térerősség (N/kg) a Föld–Hold egyenesen; a függőleges tengely az eredő térerősség (fel: a Hold felé, le: a Föld felé).
    A csúszka a semleges pont közelében pontosan a semleges pontra ugrik. */
 const mA=c.m||44000,xs=DFH/(1+Math.sqrt(MH/MF));
 SZ.UI(el,'Az Apollo-11 a Föld–Hold egyenesen: a két test gravitációs térerőssége és az eredőjük',[['sx','távolság a Föld középpontjától (ezer km)',10,380,1,c.x||192]],pre);
 function draw(){const xv=S2('sx'),x=Math.abs(xv*1e6-xs)<0.8e6?xs:xv*1e6,gF=G*MF/x**2,gH=G*MH/(DFH-x)**2,e=gH-gF,S0=Math.abs(e)<1e-9;
  const X=v=>90+v/DFH*720,yl=78;let s=SZ.DEFS;s+=kor(X(0),yl,30,C.wf)+T(X(0)-40,yl+5,'Föld',{s:14,a:'end'})+kor(X(DFH),yl,11,'#D6D5D1',1.3)+T(X(DFH),yl+34,'Hold',{s:14});
  s+=ln(X(0),yl,X(DFH),yl,C.hair,1)+`<circle cx="${X(xs)}" cy="${yl}" r="3.5" fill="${C.ink}"/>`+T(X(xs),yl-50,'S',{s:15,halo:1})+ln(X(xs),yl-44,X(xs),yl-4,C.ink2,1,'2 3');
  const px=X(x),lg=v=>Math.min(170,34*Math.log10(1+v*1e4));
  s+=`<polygon points="${px-10},${yl-8} ${px+10},${yl} ${px-10},${yl+8}" fill="${C.of}" stroke="${C.ink}" stroke-width="1.2"/>`+T(px-16,yl+5,'Apollo',{s:14,a:'end',halo:1});
  const Lf=lg(gF),Lh=lg(gH);
  s+=arrow(px,yl+18,px-Lf,yl+18,C.v,3.2)+T(px-Lf,yl+40,'a Föld tere '+sciS(gF,3)+' N/kg',{s:13,c:C.v,a:Lf>120?'start':'middle',halo:1})+arrow(px,yl-22,px+Lh,yl-22,C.ros,3.2)+T(px+Lh,yl-30,'a Hold tere '+sciS(gH,3)+' N/kg',{s:13,c:C.ros,a:'end',halo:1});
  // grafikon: az eredő térerősség (N/kg), előjelesen, logaritmikus skálán
  const y0=232,HG=80,sc=v=>Math.sign(v)*HG*Math.min(1,Math.log10(1+Math.abs(v)*1e4)/5.1);
  s+=ln(X(0),y0,X(DFH),y0,C.ink,1.2)+ln(X(0),y0-HG-8,X(0),y0+HG+8,C.ink,1.2)+T(X(0)-8,y0+4,'0',{s:12,a:'end'});
  [0.01,1].forEach(v=>{[1,-1].forEach(z=>{const y=y0-sc(z*v);s+=ln(X(0)-5,y,X(0),y,C.ink,1)+T(X(0)-8,y+4,(z<0?'−':'')+fmt(v,v<1?2:0),{s:12,a:'end'})+ln(X(0),y,X(DFH),y,C.hair,1);});});
  let p='';for(let k=1;k<=300;k++){const xx=k/301*DFH,ee=G*MH/(DFH-xx)**2-G*MF/xx**2;p+=(k>1?'L':'M')+X(xx).toFixed(1)+' '+(y0-sc(ee)).toFixed(1);}
  s+=`<path d="${p}" fill="none" stroke="${C.p}" stroke-width="2.6"/>`+`<circle cx="${px}" cy="${y0-sc(e)}" r="6" fill="${C.p}" stroke="${C.ink}"/>`+ln(X(xs),y0-HG-8,X(xs),y0+HG+8,C.ink2,1,'4 4');
  s+=T(X(0)+8,y0-HG-14,'eredő gravitációs térerősség (N/kg) · fel: a Hold felé, le: a Föld felé · logaritmikus skála',{s:12,a:'start',c:C.ink2})+T(X(DFH),y0+HG+20,'távolság a Föld középpontjától',{s:12,a:'end',c:C.ink2});
  s+=T(56,26,S0?`Semleges pont: a két térerősség egyenlő, az eredő 0 (${fmt(x/1e6,1)} ezer km, az út ${fmt(x/DFH*100,0)}%-ánál)`:`Az eredő térerősség ${e>0?'a Hold':'a Föld'} felé mutat (az út ${fmt(x/DFH*100,0)}%-ánál)`,{s:15,a:'start',c:S0?C.ink:C.ink2});
  $('wf').innerHTML=svg(900,334,s);$('sxo').textContent=S0?fmt(x/1e6,1)+' ezer km':fmt(x/1e6,0)+' ezer km';
  $('wr').innerHTML=rd('a Föld tere',sci(gF,3)+' N/kg')+rd('a Hold tere',sci(gH,3)+' N/kg')+rd('erő az Apollóra (44 t)',S0?'0 N':sci(Math.abs(e)*mA,3)+' N')+rd('az út hányad része',fmt(x/DFH*100,0)+'%');
  $('wv').innerHTML='';}
 bind(['sx'],draw);return {stop(){}};}});

/* ---------- 6. Newton ágyúja ---------- */
SZ.reg('newton',{cim:'Newton ágyúja',mount(el,c,opt={}){const pre=opt.pre||'';const {$,S2,bind}=SZ.ui$(pre);
 SZ.UI(el,'Newton ágyúja: vízszintes lövés 300 km magasról (méretarányos, légellenállás nélkül)',[['nv','kezdősebesség (km/s)',1,12,0.05,c.v||6]],pre);
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'ngo','Lövés')}</div>`);
 const r0=RF+3e5;let path=[],k=0;const lp=SZ.loop(()=>{k=Math.min(path.length-1,k+4);draw();if(k>=path.length-1)return false;});
 function sim(){const v0=S2('nv')*1000;let x=0,y=r0,vx=v0,vy=0,t=0,h=5,tot=0;path=[[x,y]];for(let i=0;i<40000;i++){const r=Math.hypot(x,y),a=-G*MF/r**3;vx+=a*x*h;vy+=a*y*h;x+=vx*h;y+=vy*h;t+=h;if(i%6===0)path.push([x,y]);if(Math.hypot(x,y)<RF){path.push([x,y]);break;}if(Math.hypot(x,y)>4*RF)break;tot+=Math.atan2(vy,vx);if(t>2.2*2*Math.PI*Math.sqrt(r0**3/(G*MF)))break;}k=0;}
 function draw(){const v=S2('nv'),v1=Math.sqrt(G*MF/r0)/1000,v2=v1*Math.SQRT2;const cx=330,cy=180,sc=135/RF;let s=SZ.DEFS;
  s+=kor(cx,cy,RF*sc,C.wf)+`<path d="M${cx-10} ${cy-RF*sc} L${cx} ${cy-r0*sc-2} L${cx+10} ${cy-RF*sc}Z" fill="${C.brf}" stroke="${C.br}"/>`;
  if(path.length){let p='';for(let i=0;i<=k;i++)p+=(i?'L':'M')+(cx+path[i][0]*sc).toFixed(1)+' '+(cy-path[i][1]*sc).toFixed(1);s+=`<path d="${p}" fill="none" stroke="${C.a}" stroke-width="2"/>`;const q=path[k];s+=`<circle cx="${cx+q[0]*sc}" cy="${cy-q[1]*sc}" r="5" fill="${C.ink}"/>`;}
  const typ=v<v1-0.03?'becsapódik a Földbe':v<v1+0.03?'körpálya':v<v2?'ellipszispálya':'elhagyja a Földet';
  $('wf').innerHTML=svg(660,360,s);$('nvo').textContent=fmt(v,2)+' km/s';
  $('wr').innerHTML=rd('körpályához kell (300 km)',fmt(v1,2)+' km/s')+rd('a szökéshez kell',fmt(v2,2)+' km/s')+rd('a pálya',typ);$('wv').innerHTML='';}
 $('ngo').onclick=()=>{sim();lp.start();};$(  'nv').addEventListener('input',()=>{path=[];draw();});draw();return {stop(){lp.stop();}};}});
})();
