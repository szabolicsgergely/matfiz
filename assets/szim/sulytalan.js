/* =====================================================================
   SÚLYTALANSÁG – SZ.reg('sulytalan', …)  ·  cfg: {mod:'iss'|'repulo', v:false (sebességvektor), a:true (gyorsulásvektor)}
   2026.12.16. (KG4, Szabolics kérése):
   'iss'    – az ISS közelről, benne egy űrhajós; mindkettőre berajzolva az ottani g′ (8,9 m/s², a Föld felé):
              együtt esnek, a mérleg 0-t mutat.
   'repulo' – súlytalansági repülés (141 m/s, 45°-os emelkedés → 20 s parabola → kivétel 1,8 g-vel);
              a gépre és az utasra berajzolt gyorsulás, a mérleg (70 kg-os utas) mutatja a súlyt.
   Nem méretarányos; g = 10 m/s².
   ===================================================================== */
(function(){const {C,fmt,arrow,T,svg,rd}=SZ;
const D=Math.PI/180,G=10;
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
const Qi=(x,y,t,c,s=20,a='start')=>T(x,y,t,{f:'STIX Two Text,serif',i:1,s,c,a,halo:1});

/* egyszerű emberalak (helyi koordinátában, (0,0) a test közepe, a „fel” −y) */
function ember(x,y,rot,lab,k=1){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">`+
 `<rect x="-11" y="-20" width="22" height="34" rx="9" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.6"/>`+
 `<circle cx="0" cy="-31" r="10" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.6"/><rect x="-6" y="-35" width="12" height="7" rx="3" fill="${C.wf}" stroke="${C.ink}" stroke-width="1"/>`+
 `<path d="M-10 -14 L-26 -2 M10 -14 L26 -26 M-6 13 L-9 38 M6 13 L11 38" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`+
 `<path d="M-10 -14 L-26 -2 M10 -14 L26 -26 M-6 13 L-9 38 M6 13 L11 38" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" fill="none"/>`+
 (lab?T(0,58,lab,{s:13,c:C.ink2}):'')+`</g>`;}
function merleg(x,y,N,szoveg=true){return `<rect x="${x-34}" y="${y}" width="68" height="14" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.4"/>`+
 (szoveg?T(x-44,y+13,'mérleg: '+fmt(N,0)+' N',{s:17,w:700,a:'end',c:C.ink,halo:1}):'');}

/* ---------- a súlytalansági repülés pályája (előre kiszámolva) ---------- */
const V0=141,RHO=V0*V0/(0.8*G);       /* a kivételi ív sugara: v²/ρ = 0,8 g ⇒ a padló 1,8 mg-vel nyom */
function palya(){const P=[],dt=0.05;let x=0,y=0,vx=V0,vy=0,t=0,fazis='vizszintes';
 const ido={vizszintes:6,fel:Math.PI/4*RHO/V0,parabola:20,le:Math.PI/4*RHO/V0};const sor=['vizszintes','fel','parabola','le'];
 for(const f of sor){const n=Math.round(ido[f]/dt);for(let k=0;k<n;k++){let ax=0,ay=0;
   if(f==='fel'||f==='le'){const v=Math.hypot(vx,vy);ax=-vy/v*v*v/RHO;ay=vx/v*v*v/RHO;}else if(f==='parabola'){ay=-G;}
   P.push({t,x,y,vx,vy,ax,ay,f});
   vx+=ax*dt;vy+=ay*dt;if(f!=='parabola'){const v=Math.hypot(vx,vy);vx*=V0/v;vy*=V0/v;}x+=vx*dt;y+=vy*dt;t+=dt;}}
 return P;}

SZ.reg('sulytalan',{cim:'Súlytalanság',mount(el,c={},opt={}){const pre=opt.pre||'';const {$}=SZ.ui$(pre);
 const mod=c.mod==='repulo'?'repulo':'iss';
 SZ.UI(el,mod==='iss'?'Az ISS közelről – nem méretarányos; g′ = 8,9 m/s² a pálya magasságában':'Súlytalansági repülés – nem méretarányos; 70 kg-os utas, g = 10 m/s²',[],pre);
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'sgo','❚❚ Megállít')}<span class="szk-sep"></span>${gomb(pre,'sva','Gyorsulás')}${gomb(pre,'svv','Sebesség')}</div>`);
 const st={fut:true,t:0,a:c.a!==false,v:!!c.v};if(el.closest('.teljes')||el.classList.contains('teljes'))$('wr').style.display='none';
 $('sgo').onclick=()=>{st.fut=!st.fut;$('sgo').textContent=st.fut?'❚❚ Megállít':'▶ Indít';if(st.fut)lp.start();};
 $('sva').onclick=()=>{st.a=!st.a;draw();};$('svv').onclick=()=>{st.v=!st.v;draw();};
 const P=mod==='repulo'?palya():null,TC=P?P[P.length-1].t:12;
 const lp=SZ.loop(dt=>{if(!st.fut)return false;st.t+=Math.max(0,dt)*(mod==='repulo'?2:1);draw();});
 const W=1000,H=mod==='repulo'?600:520;

 function drawISS(){const t=st.t,fi=t*2*Math.PI/12+1.1;let s=SZ.DEFS+`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`;
  /* áttekintő: Föld, pálya, ISS */
  const ex=135,ey=300,re=78,ro=112,ix=ex+ro*Math.cos(fi),iy=ey-ro*Math.sin(fi);
  {const fk=SZ.foldKep&&SZ.foldKep();s+=fk?`<image href="${fk}" x="${ex-re}" y="${ey-re}" width="${2*re}" height="${2*re}"/><circle cx="${ex}" cy="${ey}" r="${re}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`:SZ.fx(`<circle cx="${ex}" cy="${ey}" r="${re}"/>`,C.wf);s+=T(ex,ey+5,'Föld',{s:15,halo:1});}
  s+=`<circle cx="${ex}" cy="${ey}" r="${ro}" fill="none" stroke="${C.ink2}" stroke-width="1.2" stroke-dasharray="6 5"/>`;
  if(st.a){const L=46;s+=arrow(ix,iy,ix+(ex-ix)/ro*L,iy+(ey-iy)/ro*L,C.a,3);}
  if(st.v){const L=46;s+=arrow(ix,iy,ix-Math.sin(fi)*L,iy-Math.cos(fi)*L,C.v,3);}
  s+=`<circle cx="${ix}" cy="${iy}" r="7" fill="${C.ink}" stroke="#fff" stroke-width="1.5"/>`+T(ix,iy-14,'ISS',{s:14,w:700,halo:1});
  s+=T(20,30,'nem méretarányos',{s:13,a:'start',c:C.ink2});
  /* nagyított kép: a Föld lent */
  const bx=272,by=14,bw=714,bh=492;
  s+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#FBFAF8" stroke="${C.ink}" stroke-width="1.3"/>`;
  s+=`<path d="M${bx} ${by+bh-26} Q ${bx+bw/2} ${by+bh-70} ${bx+bw} ${by+bh-26} L${bx+bw} ${by+bh} L${bx} ${by+bh}Z" fill="${C.wf}" stroke="${C.ink}" stroke-width="1.2"/>`+T(bx+bw/2,by+bh-14,'a Föld felé',{s:14,c:C.ink2});
  s+=T(bx+12,by+24,'az ISS közelről',{s:14,a:'start',c:C.ink2});
  /* napelemek és rácsszerkezet */
  s+=`<line x1="${bx+40}" y1="104" x2="${bx+bw-40}" y2="104" stroke="${C.ink}" stroke-width="3"/>`;
  [[bx+40,104],[bx+bw-150,104]].forEach(([x,y])=>{s+=SZ.fx(`<rect x="${x}" y="${y-44}" width="110" height="34"/><rect x="${x}" y="${y+16}" width="110" height="34"/>`,C.brf,1.2);});
  /* modul */
  const mx=bx+60,my=150,mw=bw-120,mh=250;
  s+=SZ.fx(`<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="40"/>`,'#E2E1DD',1.6)+`<line x1="${mx+mw/2}" y1="104" x2="${mx+mw/2}" y2="${my}" stroke="${C.ink}" stroke-width="3"/>`;
  s+=`<rect x="${mx+24}" y="${my+14}" width="${mw-48}" height="${mh-28}" rx="28" fill="#FFFFFF" stroke="${C.ink2}" stroke-width="1"/>`;
  /* űrhajós lebeg, a padlón mérleg */
  const ax=mx+mw*0.34+14*Math.sin(t*0.7),ay=my+mh/2-22+10*Math.sin(t*1.1),rot=18*Math.sin(t*0.45)-10;
  s+=merleg(mx+mw*0.34,my+mh-30,0);
  s+=ember(ax,ay,rot,'',1.6);
  /* g′ mindkettőre */
  const L=110,px=mx+mw*0.76,py=my+mh/2-40;
  if(st.a){s+=arrow(ax+30,ay,ax+30,ay+L,C.a,4)+Qi(ax+42,ay+L*0.6,'g′ = 8,9 m/s²',C.a,20);
   s+=`<circle cx="${px}" cy="${py}" r="5" fill="${C.ink}"/>`+arrow(px,py,px,py+L,C.a,4)+Qi(px+12,py+L*0.6,'g′ = 8,9 m/s²',C.a,20)+T(px,py-12,'az ISS',{s:14,c:C.ink2,halo:1});}
  if(st.v){s+=arrow(ax+30,ay-20,ax+150,ay-20,C.v,4)+Qi(ax+156,ay-13,'v',C.v,20)+arrow(px,py,px+110,py,C.v,4)+Qi(px+116,py+7,'v',C.v,20);}
  s+=`<rect x="0.6" y="0.6" width="${W-1.2}" height="${H-1.2}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;
  $('wf').innerHTML=svg(W,H,s);
  $('wr').innerHTML=rd('térerősség a pályán','8,9 N/kg')+rd('a Föld vonzása (80 kg)','710 N')+rd('a mérleg','0 N')+rd('sebesség','7,7 km/s');
  $('wv').innerHTML='Az ISS és az űrhajós ugyanazzal a gyorsulással esik: nem nyomja a padlót – <b>súlytalanság</b>.';}

 function drawRep(){const tt=((st.t%TC)+TC)%TC,k=Math.min(P.length-1,Math.floor(tt/0.05)),q=P[k];
  let s=SZ.DEFS+`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`;
  /* áttekintő pálya */
  const x0=P[0].x,x1=P[P.length-1].x,ymax=Math.max(...P.map(p=>p.y)),sx=(W-80)/(x1-x0),sy=Math.min(sx*2.2,150/ymax);
  const X=x=>40+(x-x0)*sx,Y=y=>190-y*sy;
  const seg=f=>P.filter(p=>p.f===f).map((p,i)=>(i?'L':'M')+X(p.x).toFixed(1)+' '+Y(p.y).toFixed(1)).join('');
  s+=`<path d="${seg('vizszintes')+seg('fel')+seg('le')}" fill="none" stroke="${C.ink2}" stroke-width="2"/><path d="${seg('parabola')}" fill="none" stroke="${C.g}" stroke-width="4"/>`;
  const pk=P.find(p=>p.f==='parabola'&&p.vy<=0)||P[0];s+=T(X(pk.x),Y(pk.y)-14,'súlytalanság: 20 s',{s:15,w:700,c:C.g,halo:1});
  const f1=P.find(p=>p.f==='fel'),f2=P.find(p=>p.f==='le');s+=T(X(f1.x)+30,Y(f1.y)-14,'1,8 g',{s:14,c:C.ink2,halo:1})+T(X(f2.x)+70,Y(f2.y)-6,'1,8 g',{s:14,c:C.ink2,halo:1});
  s+=T(20,24,'nem méretarányos (függőlegesen nyújtva)',{s:13,a:'start',c:C.ink2});
  const th=Math.atan2(q.vy,q.vx);
  s+=`<g transform="translate(${X(q.x)} ${Y(q.y)}) rotate(${-th/D})"><path d="M-22 -4 L18 -4 L26 0 L18 4 L-22 4 Z M-6 0 L-14 -16 L-8 -16 L6 0 Z M-6 0 L-14 16 L-8 16 L6 0 Z M-22 0 L-28 -10 L-24 -10 L-16 0Z" fill="${C.ink}"/></g>`;
  /* nagyított kabin (a földi rendszerben, a géppel együtt bólint) */
  const cx=500,cy=400,cw=420,ch=140,deg=-th/D;
  s+=`<rect x="8" y="204" width="${W-16}" height="${H-212}" fill="#FBFAF8" stroke="${C.ink}" stroke-width="1.2"/>`+T(20,226,'a gép belseje közelről',{s:14,a:'start',c:C.ink2})+T(W-24,240,'mérleg (70 kg): '+fmt(70*Math.hypot(q.ax,q.ay+G),0)+' N',{s:22,w:700,a:'end',c:q.f==='parabola'?C.g:C.ink,halo:1});
  const par=q.f==='parabola',tau=par?(tt-P.find(p=>p.f==='parabola').t):0,emel=par?24*Math.sin(Math.PI*tau/20):0;
  const N=70*Math.hypot(q.ax-0,q.ay+G);
  s+=`<g transform="rotate(${deg} ${cx} ${cy})">`+SZ.fx(`<rect x="${cx-cw/2}" y="${cy-ch/2}" width="${cw}" height="${ch}" rx="60"/>`,'#E2E1DD',1.6)+
   `<rect x="${cx-cw/2+26}" y="${cy-ch/2+16}" width="${cw-52}" height="${ch-32}" rx="40" fill="#FFFFFF" stroke="${C.ink2}" stroke-width="1"/>`+
   [-140,-60,60,140].map(dx=>`<rect x="${cx+dx-14}" y="${cy-ch/2+22}" width="28" height="18" rx="6" fill="${C.wf}" stroke="${C.ink2}"/>`).join('')+
   merleg(cx-90,cy+ch/2-30,N,false)+ember(cx-90,cy+ch/2-74-emel,par?-20*Math.sin(Math.PI*tau/20):0,'',1.15)+`</g>`;
  /* gyorsulások a földi rendszerben: a gépé és az utasé ugyanaz */
  const rot=(x,y)=>{const a=th,c2=Math.cos(-a),s2=Math.sin(-a);return [cx+(x-cx)*c2-(y-cy)*s2,cy+(x-cx)*s2+(y-cy)*c2];};
  const [ux,uy]=rot(cx-60,cy+ch/2-74-emel),[gx,gy]=rot(cx+110,cy);
  const am=Math.hypot(q.ax,q.ay),k9=9;
  if(st.a){if(am>0.3){const dx=q.ax*k9,dy=-q.ay*k9;s+=arrow(ux,uy,ux+dx,uy+dy,C.a,3.6)+Qi(ux+dx+8,uy+dy+(dy>0?16:-4),'a',C.a,20);
    s+=`<circle cx="${gx}" cy="${gy}" r="4" fill="${C.ink}"/>`+arrow(gx,gy,gx+dx,gy+dy,C.a,3.6)+Qi(gx+dx+8,gy+dy+(dy>0?16:-4),'a = '+fmt(am,1)+' m/s²',C.a,19);}
   else s+=Qi(gx+8,gy-12,'a = 0',C.a,19);}
  if(st.v){const L=90;s+=arrow(gx,gy,gx+Math.cos(th)*L,gy-Math.sin(th)*L,C.v,3.6)+Qi(gx+Math.cos(th)*(L+10),gy-Math.sin(th)*(L+10)+6,'v',C.v,20);}
  s+=`<rect x="0.6" y="0.6" width="${W-1.2}" height="${H-1.2}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;
  $('wf').innerHTML=svg(W,H,s);
  const fn={vizszintes:'egyenes vonalú egyenletes repülés',fel:'felhúzás (1,8 g)',parabola:'parabola: súlytalanság',le:'kivétel (1,8 g)'}[q.f];
  $('wr').innerHTML=rd('szakasz',fn)+rd('sebesség',fmt(Math.hypot(q.vx,q.vy),0)+' m/s')+rd('a gép és az utas gyorsulása',fmt(am,1)+' m/s²')+rd('a mérleg (70 kg)',fmt(N,0)+' N')+(par?rd('a súlytalanságból eltelt',fmt(tau,1)+' s'):'');
  $('wv').innerHTML=par?'A gép és az utas is csak a gravitáció hatására mozog (<i>a</i> = <i>g</i>): nem nyomja a padlót – <b>súlytalanság</b>.':'';}

 function draw(){mod==='iss'?drawISS():drawRep();$('sva').classList.toggle('on',st.a);$('svv').classList.toggle('on',st.v);}
 draw();lp.start();return {stop(){lp.stop();}};}});
})();
