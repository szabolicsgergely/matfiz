/* =====================================================================
   PÁLYÁK – műholdak pályája a forgó Föld körül (3D gömb + kiterített térkép)
   SZ.reg('palyak', …)  ·  cfg: {p:'iss'|'maszat'|'gps'|'geo'|'geoszinkron'|'er_a'|'er_b', h (km), i (fok),
     gombok:[…], foldhoz:false, felul:false, fut:true, sug:false (sugár), va:false (sebesség- és gyorsulásvektor)}
   Körpálya, valódi adatok: γM = 3,986·10¹⁴ m³/s², R = 6371 km, a Föld forgási ideje 23 h 56 min.
   A szárazföldek: assets/szim/foldterkep.js (Natural Earth 1:110m, közkincs).
   2026.12.16. (KG4): ISS-pálya, geostacionárius/geoszinkron, emelt érettségi 2012. máj. III/1 (relatív ω).
   ===================================================================== */
'use strict';
(function(){
const SZ=window.SZ,C=SZ.C,D=SZ.D;
const GM=3.986e14,RF=6371e3,TF=86164,WF=2*Math.PI/TF;
const BP={lat:47.5,lon:19.04};
const PRE={iss:['ISS',420,51.6],maszat:['MASZAT-1',900,69.5],gps:['GPS',20200,55],geo:['geostacionárius',35786,0],
 geoszinkron:['geoszinkron',35786,30],er_a:['érettségi a)',10395,0],er_b:['érettségi b)',20184,180]};
const gomb=(pre,id,t)=>`<button class="btn" type="button" id="${pre}${id}">${t}</button>`;
/* h-csúszka: logaritmikus 200 km … 40 000 km */
const HMIN=200,HMAX=40000,hs=s=>HMIN*Math.pow(HMAX/HMIN,s/10000),sh=h=>10000*Math.log(h/HMIN)/Math.log(HMAX/HMIN);
const SPMIN=10,SPMAX=20000,spd=s=>SPMIN*Math.pow(SPMAX/SPMIN,s/1000),sps=v=>1000*Math.log(v/SPMIN)/Math.log(SPMAX/SPMIN);
/* ---------- szárazföld-maszk (egyszer) ---------- */
let MASZK=null;
function maszk(){
 if(MASZK)return MASZK;
 const W=1024,H=512,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const X=lo=>(lo+180)/360*W,Y=la=>(90-la)/180*H;
 g.fillStyle='#000';
 for(const r of (window.FOLD_SZARAZ||[])){
  const pts=[];let prev=null,off=0;
  for(let k=0;k<r.length;k+=2){let lo=r[k];if(prev!=null){if(lo+off-prev>180)off-=360;else if(lo+off-prev<-180)off+=360;}lo+=off;prev=lo;pts.push([lo,r[k+1]]);}
  let mn=1e9,mx=-1e9,mnl=90;pts.forEach(p=>{mn=Math.min(mn,p[0]);mx=Math.max(mx,p[0]);mnl=Math.min(mnl,p[1]);});
  if(mx-mn>350){const a=pts[0][0],b=pts[pts.length-1][0];pts.push([b,-90],[a,-90]);}
  for(const sh of [-360,0,360]){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(X(p[0]+sh),Y(p[1])):g.moveTo(X(p[0]+sh),Y(p[1])));g.closePath();g.fill();}
 }
 const d=g.getImageData(0,0,W,H).data,m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=d[i*4+3]>127?1:0;
 /* színes térkép */
 const cm=document.createElement('canvas');cm.width=W;cm.height=H;const h=cm.getContext('2d');const img=h.createImageData(W,H);
 const oc=[0xC4,0xE0,0xEE],la=[0xBF,0xD9,0xA8],pa=[0xF4,0xF3,0xF0];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,c=m[i]?la:oc;let c2=c;
  if(m[i]&&((x>0&&!m[i-1])||(x<W-1&&!m[i+1])||(y>0&&!m[i-W])||(y<H-1&&!m[i+W])))c2=[0x6E,0x8A,0x5E];
  img.data[i*4]=c2[0];img.data[i*4+1]=c2[1];img.data[i*4+2]=c2[2];img.data[i*4+3]=255;}
 h.putImageData(img,0,0);
 MASZK={W,H,m,cm};return MASZK;
}
/* ---------- forgatások ---------- */
const mul=(A,v)=>[A[0]*v[0]+A[1]*v[1]+A[2]*v[2],A[3]*v[0]+A[4]*v[1]+A[5]*v[2],A[6]*v[0]+A[7]*v[1]+A[8]*v[2]];
/* kamera: a nézeti koordináták (x jobbra, y fel, z felénk) → világ (ECI, z = északi tengely) */
function kamera(az,el){const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 /* a felénk mutató irány a világban: (ce·ca, ce·sa, se); jobbra: (−sa, ca, 0); fel: (−se·ca, −se·sa, ce) */
 return [-sa,-se*ca,ce*ca, ca,-se*sa,ce*sa, 0,ce,se];}
const transzp=A=>[A[0],A[3],A[6],A[1],A[4],A[7],A[2],A[5],A[8]];

SZ.reg('palyak',{cim:'Műholdpályák a forgó Föld körül',mount(el,c={},opt={}){
 const pre=opt.pre||'';const {$,S2}=SZ.ui$(pre);
 const p0=PRE[c.p||'iss']||PRE.iss;
 const h0=c.h??p0[1],i0=c.i??p0[2];
 SZ.UI(el,c.cim||'Műholdpályák – körpálya, valódi adatok (a Föld forog)',[
  ['ph','magasság',0,10000,1,sh(h0)],['pi','dőlésszög az Egyenlítő síkjához',0,180,0.1,i0],['ps','időgyorsítás',0,1000,1,sps(c.sp||ajSeb(h0))],['pd','a pont távolsága a középponttól',1,7,0.01,c.bpd??2.5]],pre);
 const GB=(c.gombok||['iss','maszat','gps','geo','geoszinkron','er_a','er_b']).filter(k=>PRE[k]);
 el.insertAdjacentHTML('afterbegin',`<div class="szk">${gomb(pre,'pgo','❚❚ Megállít')}${gomb(pre,'ptor','Nyom törlése')}<span class="szk-sep"></span>${gomb(pre,'pfh','A Földhöz képest')}${gomb(pre,'pfe','Felülről')}<span class="szk-sep"></span>${gomb(pre,'psug','Sugár')}${gomb(pre,'pva','Sebesség, gyorsulás')}${gomb(pre,'pbp','Budapest fölött')}<span class="szk-sep"></span>${GB.map(k=>gomb(pre,'pb_'+k,PRE[k][0])).join('')}</div>`);
 $('wr').style.display='none';
 const plate=$('wf');plate.style.position='relative';plate.style.background='#FFFFFF';
 const kimg=document.createElement('img');kimg.style.cssText='position:absolute;left:8px;top:8px;width:22%;max-width:220px;border:1px solid #1C1C1C;display:none;pointer-events:none';plate.appendChild(kimg);
 const kepFris=()=>{const k=Object.keys(PRE).find(k=>PRE[k][0]===st.nev);const src=k&&(c.kepek||{})[k];if(src){kimg.src=src;kimg.style.display='block';}else kimg.style.display='none';};
 const cv=document.createElement('canvas');cv.style.display='block';cv.style.width='100%';cv.style.touchAction='none';plate.appendChild(cv);
 const g=cv.getContext('2d');
 const M=maszk();
 const st={t:0,u:0,fut:c.fut!==false,foldhoz:!!c.foldhoz,felul:!!c.felul,sug:!!c.sug,va:!!c.va,bp:!!c.bp,az:-35*D,el:22*D,nyom:[],rel:[],nev:c.nev||p0[0]};
 if(st.felul)st.el=89*D;
 function ajSeb(h){const r=RF+h*1000,T=2*Math.PI*Math.sqrt(r*r*r/GM);return Math.min(SPMAX,Math.max(SPMIN,T/12));}
 const par=()=>{const h=hs(S2('ph')),r=RF+h*1000,inc=S2('pi')*D,n=Math.sqrt(GM/(r*r*r));return {h,r,inc,n,T:2*Math.PI/n,v:n*r,sp:spd(S2('ps'))};};
 /* gömbi render-puffer */
 let W=0,H=0,dpr=1,G=null,gimg=null,gs=0;
 function meret(){const w=plate.clientWidth||800;dpr=Math.min(2,window.devicePixelRatio||1);W=w;const sl=el.closest('.slide');let cap=1e9;if(sl){cap=625;const rs=sl.getBoundingClientRect(),rp=plate.getBoundingClientRect();if(rs.height>0&&rp.height>0){const k=rs.height/sl.offsetHeight;cap=Math.max(380,Math.min(660,sl.offsetHeight-(rp.top-rs.top)/k-74));}}H=Math.round(Math.min(w*0.43,cap));
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+'px';g.setTransform(dpr,0,0,dpr,0,0);
  gs=Math.min(340,Math.round(H*0.94));G=document.createElement('canvas');G.width=gs;G.height=gs;gimg=G.getContext('2d').createImageData(gs,gs);rajz();}
 /* geometria */
 const geo=()=>{const P=par();const gx=H*0.5+6,gy=H*0.5,Rmax=H*0.46;const rs=Math.max(P.r*1.06,RF*1.12,st.bp?S2('pd')*RF*1.12:0);const Rg=Rmax*RF/rs;return {P,gx,gy,Rg,sc:Rg/RF};};
 const allas=(P,u)=>{const cu=Math.cos(u),su=Math.sin(u);return [P.r*cu,P.r*su*Math.cos(P.inc),P.r*su*Math.sin(P.inc)];};
 const ecef=(p,th)=>{const c2=Math.cos(th),s2=Math.sin(th);return [c2*p[0]+s2*p[1],-s2*p[0]+c2*p[1],p[2]];};
 const lonlat=p=>{const r=Math.hypot(p[0],p[1],p[2]);return [Math.atan2(p[1],p[0])/D,Math.asin(p[2]/r)/D];};
 function rajzGomb(Rg,th){
  /* minden pixel: nézeti irány → világ → (ha a Földhöz képest nézünk, a kamera forog a Földdel) */
  const A=kamera(st.az,st.el);const N=gs,half=N/2,d=gimg.data,Mm=M.m,MW=M.W,MH=M.H;
  const ex=st.foldhoz?0:th;const cE=Math.cos(ex),sE=Math.sin(ex);
  for(let py=0;py<N;py++){const y=(half-py-.5)/half;for(let px=0;px<N;px++){const x=(px+.5-half)/half;const q=x*x+y*y,i=(py*N+px)*4;
   if(q>1){d[i+3]=0;continue;}const z=Math.sqrt(1-q);
   const wx=A[0]*x+A[1]*y+A[2]*z,wy=A[3]*x+A[4]*y+A[5]*z,wz=A[6]*x+A[7]*y+A[8]*z;
   const fx=cE*wx+sE*wy,fy=-sE*wx+cE*wy;
   let lo=Math.atan2(fy,fx),la=Math.asin(Math.max(-1,Math.min(1,wz)));
   const mx=Math.min(MW-1,Math.floor((lo/Math.PI+1)/2*MW)),my=Math.min(MH-1,Math.floor((0.5-la/Math.PI)*MH));
   const land=Mm[my*MW+mx];const sh=0.78+0.22*z;
   if(land){d[i]=0xBF*sh;d[i+1]=0xD9*sh;d[i+2]=0xA8*sh;}else{d[i]=0xC4*sh;d[i+1]=0xE0*sh;d[i+2]=0xEE*sh;}d[i+3]=255;}}
  G.getContext('2d').putImageData(gimg,0,0);
 }
 function nyil(x1,y1,x2,y2,col,w){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<3)return;const ux=dx/L,uy=dy/L,hl=Math.min(13,L*.45),hw=hl*.42,bx=x2-ux*hl,by=y2-uy*hl;
  g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(bx,by);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(x2,y2);g.lineTo(bx-uy*hw,by+ux*hw);g.lineTo(bx+uy*hw,by-ux*hw);g.closePath();g.fill();}
 function vet(p,A,gx,gy,sc){const v=mul(transzp(A),p);return [gx+v[0]*sc,gy-v[1]*sc,v[2]];}
 function rajz(){
  if(!W)return;const {P,gx,gy,Rg,sc}=geo();const th=WF*st.t;
  g.clearRect(0,0,W,H);
  /* ----- gömb ----- */
  const A=kamera(st.az,st.el);
  /* a kamera a Földhöz képest nézetben a Földdel forog: a világ-pontokat ECEF-ben adjuk meg */
  const W3=p=>st.foldhoz?ecef(p,th):p;
  const lathato=(s)=>s[2]>0||Math.hypot(s[0]-gx,s[1]-gy)>Rg;
  /* hátsó rétegek: pálya hátsó fele */
  const pont=(p)=>vet(W3(p),A,gx,gy,sc);
  const vonal=(pts,col,w,elol,dash)=>{g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();let on=false;
   for(const s of pts){const ok=elol?lathato(s):!lathato(s);if(ok){on?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]);on=true;}else on=false;}g.stroke();g.setLineDash([]);};
  /* a teljes körpálya (az állócsillagokhoz képest) – a Földhöz képest nézetben nem rajzoljuk */
  const kor=[];if(!st.foldhoz)for(let k=0;k<=180;k++)kor.push(pont(allas(P,k/180*2*Math.PI)));
  const relp=st.foldhoz?st.rel.map(p=>vet(p,A,gx,gy,sc)):[];
  vonal(kor,'#9DB4C8',1.2,false,[4,4]);vonal(relp,C.pf,1.6,false);
  rajzGomb(Rg,th);g.imageSmoothingEnabled=true;g.drawImage(G,gx-Rg,gy-Rg,2*Rg,2*Rg);
  g.strokeStyle=C.ink;g.lineWidth=1.3;g.beginPath();g.arc(gx,gy,Rg,0,2*Math.PI);g.stroke();
  /* Egyenlítő és tengely */
  const eq=[];for(let k=0;k<=120;k++){const a=k/120*2*Math.PI;eq.push(vet(st.foldhoz?[RF*Math.cos(a),RF*Math.sin(a),0]:[RF*Math.cos(a),RF*Math.sin(a),0],A,gx,gy,sc));}
  g.strokeStyle='rgba(28,28,28,.55)';g.lineWidth=1;g.beginPath();let on=false;for(const s of eq){if(s[2]>0){on?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]);on=true;}else on=false;}g.stroke();
  const np=vet([0,0,RF*1.18],A,gx,gy,sc),npb=vet([0,0,RF],A,gx,gy,sc);if(np[2]>-1e9){g.strokeStyle=C.ink2;g.lineWidth=1.2;g.beginPath();g.moveTo(npb[0],npb[1]);g.lineTo(np[0],np[1]);g.stroke();
   g.font='12px Arimo,Arial,sans-serif';g.fillStyle=C.ink2;g.textAlign='center';g.fillText('É',np[0],np[1]-4);}
  /* talppont-nyom a felszínen (a Földdel együtt forog) */
  const nyomP=st.nyom.map(q=>{const la=q[1]*D,lo=q[0]*D;const e=[RF*Math.cos(la)*Math.cos(lo),RF*Math.cos(la)*Math.sin(lo),RF*Math.sin(la)];
   const w=st.foldhoz?e:(()=>{const c2=Math.cos(th),s2=Math.sin(th);return [c2*e[0]-s2*e[1],s2*e[0]+c2*e[1],e[2]];})();return vet(w,A,gx,gy,sc);});
  g.strokeStyle=C.a;g.lineWidth=2;g.beginPath();on=false;for(const s of nyomP){if(s[2]>0){on?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]);on=true;}else on=false;}g.stroke();
  /* Budapest */
  const bl=BP.lat*D,bo=BP.lon*D;const be=[RF*Math.cos(bl)*Math.cos(bo),RF*Math.cos(bl)*Math.sin(bo),RF*Math.sin(bl)];
  const bw=st.foldhoz?be:[Math.cos(th)*be[0]-Math.sin(th)*be[1],Math.sin(th)*be[0]+Math.cos(th)*be[1],be[2]];const bs=vet(bw,A,gx,gy,sc);
  if(bs[2]>0){g.fillStyle=C.ros;g.beginPath();g.arc(bs[0],bs[1],3.6,0,2*Math.PI);g.fill();g.font='12px Arimo,Arial,sans-serif';g.textAlign='left';g.fillStyle=C.ink;g.fillText('Budapest',bs[0]+6,bs[1]+4);}
  /* 2026.12.16. este: „Budapest fölött” – a Föld középpontjából Budapesten át húzott félegyenes a Földdel forog, és kúpot súrol;
     rajta egy csúszkával mozgatható pont, a pontban a gravitációs térerősség (a Föld középpontja felé) és a pont által leírt kör középpontja */
  if(st.bp){g.save();g.beginPath();g.rect(0,0,H+12,H);g.clip();const dd=S2('pd')*RF,bl2=BP.lat*D,u=bw.map(x=>x/RF);const far=Math.max(dd*1.06,1.6*H/sc);
   const P3=s=>vet([u[0]*s,u[1]*s,u[2]*s],A,gx,gy,sc);
   const kz=dd*Math.sin(bl2),kr=dd*Math.cos(bl2);
   /* kúp: a pont köre és néhány alkotó */
   const kk=[];for(let k=0;k<=120;k++){const a=k/120*2*Math.PI;kk.push(vet([kr*Math.cos(a),kr*Math.sin(a),kz],A,gx,gy,sc));}
   vonal(kk,'rgba(119,59,112,.35)',1.4,false,[5,4]);vonal(kk,C.p,1.8,true,[7,4]);
   /* Budapest szélességi köre (a pályája a Föld forgásával) */
   const szk=[];for(let k=0;k<=160;k++){const a=k/160*2*Math.PI;szk.push(vet([RF*Math.cos(bl2)*Math.cos(a),RF*Math.cos(bl2)*Math.sin(a),RF*Math.sin(bl2)],A,gx,gy,sc));}
   vonal(szk,C.p,2.6,true);vonal(szk,'rgba(119,59,112,.45)',1.4,false,[4,4]);
   /* a kúp alkotói a felszíntől a végtelenig (a kép széléig) */
   for(let j=0;j<16;j++){const a=j/16*2*Math.PI,dv=[Math.cos(bl2)*Math.cos(a),Math.cos(bl2)*Math.sin(a),Math.sin(bl2)];const al=[];
    for(let k=0;k<=40;k++){const s2=RF+(far-RF)*k/40;al.push(vet([dv[0]*s2,dv[1]*s2,dv[2]*s2],A,gx,gy,sc));}vonal(al,'rgba(119,59,112,.3)',1,true);vonal(al,'rgba(119,59,112,.14)',1,false);}
   /* félegyenes: a Földön belül szaggatott, kívül telt */
   const bel=[P3(0),P3(RF)];g.strokeStyle=C.ros;g.lineWidth=1.6;g.setLineDash([5,4]);g.beginPath();g.moveTo(bel[0][0],bel[0][1]);g.lineTo(bel[1][0],bel[1][1]);g.stroke();g.setLineDash([]);
   const kint=[];for(let k=0;k<=60;k++)kint.push(P3(RF+(far-RF)*k/60));vonal(kint,'rgba(162,48,78,.4)',1.6,false,[3,3]);vonal(kint,C.ros,2.4,true);
   g.fillStyle=C.ink;g.beginPath();g.arc(gx,gy,3,0,2*Math.PI);g.fill();
   /* a kör középpontja a tengelyen, és a kör sugara */
   const K=vet([0,0,kz],A,gx,gy,sc),Ps=P3(dd);
   g.strokeStyle=C.ink2;g.lineWidth=1.2;g.setLineDash([3,4]);g.beginPath();g.moveTo(gx,gy);g.lineTo(K[0],K[1]);g.stroke();
   g.strokeStyle=C.p;g.lineWidth=1.6;g.beginPath();g.moveTo(K[0],K[1]);g.lineTo(Ps[0],Ps[1]);g.stroke();g.setLineDash([]);
   g.fillStyle=C.p;g.beginPath();g.arc(K[0],K[1],4,0,2*Math.PI);g.fill();
   g.font='13px Arimo,Arial,sans-serif';g.textAlign=K[0]<Ps[0]?'right':'left';g.fillText('a kör középpontja',K[0]+(K[0]<Ps[0]?-8:8),K[1]-6);
   /* a pont és a térerősség */
   if(lathato(Ps)){const gv=GM/(dd*dd);let ax=gx-Ps[0],ay=gy-Ps[1];const al=Math.hypot(ax,ay)||1,proj=Math.min(1,al/(sc*dd));
    const La=Math.min(al-6,(36+40*Math.sqrt(Math.min(1,gv/9.8)))*Math.max(.45,proj));
    nyil(Ps[0],Ps[1],Ps[0]+ax/al*La,Ps[1]+ay/al*La,C.a,3.2);
    g.fillStyle=C.ros;g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.arc(Ps[0],Ps[1],6,0,2*Math.PI);g.fill();g.stroke();
    const jobb=ax<0;g.textAlign=jobb?'left':'right';
    g.font='italic bold 20px "STIX Two Text",serif';g.fillStyle=C.a;{const tx=Ps[0]+(jobb?24:-24),ty=Ps[1]+(ay>0?34:-22),tt='g = '+SZ.fmt(gv,2)+' N/kg';g.strokeStyle='#fff';g.lineWidth=5;g.lineJoin='round';g.strokeText(tt,tx,ty);g.fillText(tt,tx,ty);}}
  g.restore();}
  /* elülső pályarészek */
  vonal(kor,'#5C7FA0',1.4,true,[5,4]);vonal(relp,C.p,2,true);
  /* műhold */
  const sp=allas(P,st.u);const ss=pont(sp);
  /* 2026.12.16.: sugár (a Föld középpontjától) és a sebesség-, gyorsulásvektor, ki-be kapcsolható */
  if(lathato(ss)&&st.sug){g.strokeStyle=C.ink;g.lineWidth=1.6;g.setLineDash([7,5]);g.beginPath();g.moveTo(gx,gy);g.lineTo(ss[0],ss[1]);g.stroke();g.setLineDash([]);
   g.fillStyle=C.ink;g.beginPath();g.arc(gx,gy,3,0,2*Math.PI);g.fill();
   g.font='italic 18px "STIX Two Text",serif';g.textAlign='center';const mx=(gx+ss[0])/2,my=(gy+ss[1])/2,nx=-(ss[1]-gy),ny=ss[0]-gx,nl=Math.hypot(nx,ny)||1;g.fillText('r',mx+nx/nl*12,my+ny/nl*12+6);}
  if(lathato(ss)&&st.va){const du=0.002,s2=pont(allas(P,st.u+du));let dx=s2[0]-ss[0],dy=s2[1]-ss[1];const vl=Math.hypot(dx,dy)||1,proj=Math.min(1,vl/(sc*P.r*du));
   const Lv=(34+30*Math.min(1,P.v/8000))*Math.max(.35,proj);nyil(ss[0],ss[1],ss[0]+dx/vl*Lv,ss[1]+dy/vl*Lv,C.v,3);
   g.font='italic bold 20px "STIX Two Text",serif';g.fillStyle=C.v;g.textAlign='center';g.fillText('v',ss[0]+dx/vl*(Lv+12),ss[1]+dy/vl*(Lv+12)+6);
   const ax=gx-ss[0],ay=gy-ss[1],al=Math.hypot(ax,ay)||1,ga=GM/(P.r*P.r),La=Math.min(al-4,22+30*Math.sqrt(Math.min(1,ga/9.8)));
   nyil(ss[0],ss[1],ss[0]+ax/al*La,ss[1]+ay/al*La,C.a,3);g.fillStyle=C.a;g.fillText('a',ss[0]+ax/al*(La+12)+8,ss[1]+ay/al*(La+12)+6);}
  if(lathato(ss)){g.fillStyle=C.v;g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.arc(ss[0],ss[1],6,0,2*Math.PI);g.fill();g.stroke();
   g.font='bold 13px Arimo,Arial,sans-serif';g.fillStyle=C.v;const lw=g.measureText(st.nev).width,bal=ss[0]+9+lw>H+14;if(bal){g.textAlign='center';g.fillText(st.nev,Math.max(lw/2+4,Math.min(ss[0],H+14-lw/2)),ss[1]-12);}else{g.textAlign='left';g.fillText(st.nev,ss[0]+9,ss[1]-7);}}
  /* felirat a gömbhöz */
  g.font='12px Arimo,Arial,sans-serif';g.fillStyle=C.ink2;g.textAlign='left';
  g.fillText(st.foldhoz?'nézet: a Földdel együtt forgó kamera':'nézet: a csillagokhoz rögzített kamera (a Föld forog)',8,H-8);
  /* ----- térkép ----- */
  const mx0=H+18,mw=Math.min(W-mx0-8,2*(H-92)),mh=mw/2,my0=8;
  g.drawImage(M.cm,mx0,my0,mw,mh);g.strokeStyle=C.ink;g.lineWidth=1.2;g.strokeRect(mx0,my0,mw,mh);
  const MX=lo=>mx0+(lo+180)/360*mw,MY=la=>my0+(90-la)/180*mh;
  g.lineWidth=.6;g.strokeStyle='rgba(28,28,28,.25)';for(let lo=-150;lo<=150;lo+=30){g.beginPath();g.moveTo(MX(lo),my0);g.lineTo(MX(lo),my0+mh);g.stroke();}
  for(let la=-60;la<=60;la+=30){g.beginPath();g.moveTo(mx0,MY(la));g.lineTo(mx0+mw,MY(la));g.stroke();}
  g.lineWidth=1;g.strokeStyle='rgba(28,28,28,.6)';g.beginPath();g.moveTo(mx0,MY(0));g.lineTo(mx0+mw,MY(0));g.stroke();
  g.font='11px Arimo,Arial,sans-serif';g.fillStyle=C.ink2;g.textAlign='left';g.fillText('Egyenlítő',mx0+4,MY(0)-3);
  /* nyom */
  g.save();g.beginPath();g.rect(mx0,my0,mw,mh);g.clip();
  g.strokeStyle=C.a;g.lineWidth=2;g.beginPath();let pl=null;for(const q of st.nyom){const x=MX(q[0]),y=MY(q[1]);if(pl==null||Math.abs(q[0]-pl)>180)g.moveTo(x,y);else g.lineTo(x,y);pl=q[0];}g.stroke();
  g.fillStyle=C.ros;g.beginPath();g.arc(MX(BP.lon),MY(BP.lat),3.5,0,2*Math.PI);g.fill();g.fillStyle=C.ink;g.font='11px Arimo,Arial,sans-serif';g.fillText('Budapest',MX(BP.lon)+5,MY(BP.lat)-4);
  const cur=lonlat(ecef(sp,th));g.fillStyle=C.v;g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.arc(MX(cur[0]),MY(cur[1]),5.5,0,2*Math.PI);g.fill();g.stroke();
  g.restore();
  /* ----- kiolvasás ----- */
  const ty=my0+mh+22;const sor=[['keringési idő',idoStr(P.T)],['sebesség',SZ.fmt(P.v/1000,2)+' km/s'],['magasság',SZ.fmt(P.h,0)+' km'],['dőlésszög',SZ.fmt(S2('pi'),1)+'°']];
  const tr=Math.abs(P.inc)<1e-6?1/(1/P.T-1/TF):Math.abs(P.inc-Math.PI)<1e-6?1/(1/P.T+1/TF):null;
    sor.push(['a Földhöz képest egy kör',tr==null?'–':(Math.abs(tr)>1e7?'végtelen (áll)':idoStr(Math.abs(tr))+(tr<0?' (nyugat felé)':''))]);
  sor.push(['keringés naponta',SZ.fmt(86400/P.T,2)]);
  const cw=mw/3;sor.forEach((s,k)=>{const x=mx0+(k%3)*cw,y=ty+Math.floor(k/3)*38;g.fillStyle=C.ink2;g.font='11.5px Arimo,Arial,sans-serif';g.textAlign='left';const fw=g.measureText(s[0]).width;if(fw>cw-8)g.font=(11.5*(cw-8)/fw).toFixed(1)+'px Arimo,Arial,sans-serif';g.fillText(s[0],x,y);
   g.fillStyle=C.ink;g.font='17px "STIX Two Text","Cambria Math",serif';g.fillText(s[1],x,y+19);});
  $('pho').textContent=SZ.fmt(P.h,0)+' km';$('pio').textContent=SZ.fmt(S2('pi'),1)+'°';$('pso').textContent=SZ.fmt(P.sp,0)+'×';
  $('pgo').textContent=st.fut?'❚❚ Megállít':'▶ Indít';$('pfh').classList.toggle('on',st.foldhoz);$('pfe').classList.toggle('on',st.el>80*D);$('psug').classList.toggle('on',st.sug);$('pva').classList.toggle('on',st.va);$('pbp').classList.toggle('on',st.bp);$('pdo').textContent=SZ.fmt(S2('pd')*RF/1000,0)+' km';
  GB.forEach(k=>$('pb_'+k).classList.toggle('on',Math.abs(PRE[k][1]-P.h)<P.h*0.004&&Math.abs(PRE[k][2]-S2('pi'))<0.3));
  const geoOk=Math.abs(P.h-35786)<150&&S2('pi')<0.3;
  $('wv').innerHTML=geoOk?'Geostacionárius: mindig ugyanazon pont fölött áll.':(Math.abs(P.h-35786)<150?'Geoszinkron: naponta egyszer kerül ugyanoda, de É–D irányban ingázik.':'');
 }
 function idoStr(s){if(s<7200)return SZ.fmt(s/60,1)+' perc';if(s<3*86400)return SZ.fmt(s/3600,2)+' óra';return SZ.fmt(s/86400,1)+' nap';}
 /* léptetés */
 function lep(dt){const P=par();let rest=dt*P.sp;const maxd=Math.min(2*D/P.n,600);
  while(rest>0){const d=Math.min(rest,maxd);rest-=d;st.t+=d;st.u+=P.n*d;const th=WF*st.t;const e=ecef(allas(P,st.u),th);
   st.nyom.push(lonlat(e));if(st.nyom.length>3000)st.nyom.shift();st.rel.push(e);if(st.rel.length>3000)st.rel.shift();}
 }
 const L=SZ.loop(dt=>{if(st.fut)lep(dt);rajz();});
 const torol=()=>{st.nyom=[];st.rel=[];};
 ['ph','pi'].forEach(id=>$(id).addEventListener('input',()=>{torol();st.nev='műhold';kepFris();rajz();}));
 $('ps').addEventListener('input',rajz);
 $('pgo').addEventListener('click',()=>{st.fut=!st.fut;rajz();});
 $('ptor').addEventListener('click',()=>{torol();rajz();});
 $('psug').addEventListener('click',()=>{st.sug=!st.sug;rajz();});
 const bpSor=()=>{$('pd').closest('.sl').style.display=st.bp?'':'none';el.style.setProperty('--psl',st.bp?4:3);};bpSor();
 $('pbp').addEventListener('click',()=>{st.bp=!st.bp;bpSor();rajz();});$('pd').addEventListener('input',rajz);$('pva').addEventListener('click',()=>{st.va=!st.va;rajz();});
 $('pfh').addEventListener('click',()=>{st.foldhoz=!st.foldhoz;torol();rajz();});
 $('pfe').addEventListener('click',()=>{st.el=st.el>80*D?22*D:89*D;rajz();});
 GB.forEach(k=>$('pb_'+k).addEventListener('click',()=>{const p=PRE[k];$('ph').value=sh(p[1]);$('pi').value=p[2];$('ps').value=sps(ajSeb(p[1]));st.nev=p[0];torol();st.t=0;st.u=0;kepFris();rajz();}));
 /* húzással forgatható gömb */
 let drag=null;cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();if(e.clientX-r.left>H+10)return;drag={x:e.clientX,y:e.clientY,az:st.az,el:st.el};cv.setPointerCapture(e.pointerId);});
 cv.addEventListener('pointermove',e=>{if(!drag)return;st.az=drag.az-(e.clientX-drag.x)*0.008;st.el=Math.max(-89*D,Math.min(89*D,drag.el+(e.clientY-drag.y)*0.008));rajz();});
 cv.addEventListener('pointerup',()=>{drag=null;});
 kepFris();
 let rtm=0;const ro=new ResizeObserver(()=>{meret();if(el.closest('.slide')){clearTimeout(rtm);rtm=setTimeout(()=>{if(el.isConnected)meret();},600);}});ro.observe(plate);meret();
 L.start();
 return {stop(){L.stop();ro.disconnect();}};
}});
})();
