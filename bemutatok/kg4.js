/* KG4 – Kozmikus sebességek és súlytalanság (fizika 11, IV. Körmozgás és gravitáció, 2026.12.17., csüt. 6–7. óra)
   v7 (2026.12.16. este, Szabolics): Plickers → 1. Newton ágyúja (v₁; v₂ csak említés) → 2. az ISS körpályája → 3. súly és súlytalanság
   (a súly meghatározása, Plickers 2 szkennelve, 2 videó, PET-palack) → 4. geostacionárius és geoszinkron műhold → 5. emelt érettségi 2012. máj. III/1
   (relatív ω) → csoportos A–F (KG4 lecke). Új fogalom csak a problémából, a táblára; külön definíciós dia nincs.
   Szimulációk: assets/szim/kozmikus.js (Kilövés), assets/szim/palyak.js (Pályák, 3D gömb + térkép; foldterkep.js kell hozzá). */
(function(){
const m=s=>`<span class="m" data-m="${s}"></span>`;
const fr=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const e=t=>`<div class="e">${t}</div>`;
const i=t=>`<i>${t}</i>`;
const W='#F4F3EC',Y='#EDE168',R='#F5A99F',B='#9CC7EA',Z='#A9DDA0',P='#D9B3E6';
const sv=s=>`<svg viewBox="0 0 300 130" xmlns="http://www.w3.org/2000/svg" font-family="STIX Two Text,serif" font-style="italic">${s}</svg>`;
const L=(x1,y1,x2,y2,c=W,w=1.6,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const K=(x,y,r,c=W,w=1.6,f='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const N=(x1,y1,x2,y2,c=R,w=2.2)=>{const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,h=Math.min(9,l*.45),bx=x2-ux*h,by=y2-uy*h;
 return L(x1,y1,bx,by,c,w)+`<path d="M${x2} ${y2}L${bx-uy*4.5} ${by+ux*4.5}L${bx+uy*4.5} ${by-ux*4.5}Z" fill="${c}"/>`;};
const Tx=(x,y,t,c=W,s=15,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="${a}">${t}</text>`;
const QR=st=>`<svg viewBox="-2 -2 41 41" style="${st}" shape-rendering="crispEdges"><path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM11 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM20 0h1v1h-1zM22 0h1v1h-1zM24 0h1v1h-1zM28 0h1v1h-1zM30 0h1v1h-1zM31 0h1v1h-1zM32 0h1v1h-1zM33 0h1v1h-1zM34 0h1v1h-1zM35 0h1v1h-1zM36 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM15 1h1v1h-1zM17 1h1v1h-1zM19 1h1v1h-1zM22 1h1v1h-1zM25 1h1v1h-1zM27 1h1v1h-1zM28 1h1v1h-1zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM16 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM24 2h1v1h-1zM26 2h1v1h-1zM27 2h1v1h-1zM28 2h1v1h-1zM30 2h1v1h-1zM32 2h1v1h-1zM33 2h1v1h-1zM34 2h1v1h-1zM36 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1zM15 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM18 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM30 3h1v1h-1zM32 3h1v1h-1zM33 3h1v1h-1zM34 3h1v1h-1zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM13 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM19 4h1v1h-1zM20 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM30 4h1v1h-1zM32 4h1v1h-1zM33 4h1v1h-1zM34 4h1v1h-1zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM18 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM25 5h1v1h-1zM27 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h1v1h-1zM31 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM34 6h1v1h-1zM35 6h1v1h-1zM36 6h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM15 7h1v1h-1zM24 7h1v1h-1zM26 7h1v1h-1zM27 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM4 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM30 8h1v1h-1zM31 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM1 9h1v1h-1zM2 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM21 9h1v1h-1zM26 9h1v1h-1zM31 9h1v1h-1zM34 9h1v1h-1zM35 9h1v1h-1zM3 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM14 10h1v1h-1zM17 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM27 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM0 11h1v1h-1zM1 11h1v1h-1zM2 11h1v1h-1zM5 11h1v1h-1zM7 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM16 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM28 11h1v1h-1zM29 11h1v1h-1zM31 11h1v1h-1zM36 11h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM17 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM29 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM33 12h1v1h-1zM34 12h1v1h-1zM35 12h1v1h-1zM36 12h1v1h-1zM0 13h1v1h-1zM2 13h1v1h-1zM3 13h1v1h-1zM4 13h1v1h-1zM8 13h1v1h-1zM13 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM28 13h1v1h-1zM29 13h1v1h-1zM31 13h1v1h-1zM1 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM12 14h1v1h-1zM15 14h1v1h-1zM17 14h1v1h-1zM21 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM31 14h1v1h-1zM32 14h1v1h-1zM33 14h1v1h-1zM35 14h1v1h-1zM36 14h1v1h-1zM0 15h1v1h-1zM1 15h1v1h-1zM2 15h1v1h-1zM4 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM10 15h1v1h-1zM13 15h1v1h-1zM14 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM21 15h1v1h-1zM22 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM29 15h1v1h-1zM30 15h1v1h-1zM31 15h1v1h-1zM32 15h1v1h-1zM36 15h1v1h-1zM0 16h1v1h-1zM1 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM12 16h1v1h-1zM13 16h1v1h-1zM16 16h1v1h-1zM19 16h1v1h-1zM21 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM30 16h1v1h-1zM32 16h1v1h-1zM34 16h1v1h-1zM35 16h1v1h-1zM0 17h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM5 17h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM22 17h1v1h-1zM24 17h1v1h-1zM29 17h1v1h-1zM31 17h1v1h-1zM34 17h1v1h-1zM35 17h1v1h-1zM1 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM19 18h1v1h-1zM21 18h1v1h-1zM24 18h1v1h-1zM25 18h1v1h-1zM26 18h1v1h-1zM27 18h1v1h-1zM28 18h1v1h-1zM31 18h1v1h-1zM34 18h1v1h-1zM35 18h1v1h-1zM36 18h1v1h-1zM1 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM11 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM26 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM31 19h1v1h-1zM32 19h1v1h-1zM36 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM9 20h1v1h-1zM11 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM19 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM29 20h1v1h-1zM30 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM34 20h1v1h-1zM1 21h1v1h-1zM4 21h1v1h-1zM9 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM25 21h1v1h-1zM28 21h1v1h-1zM33 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM3 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM15 22h1v1h-1zM16 22h1v1h-1zM18 22h1v1h-1zM22 22h1v1h-1zM25 22h1v1h-1zM26 22h1v1h-1zM27 22h1v1h-1zM28 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM33 22h1v1h-1zM35 22h1v1h-1zM36 22h1v1h-1zM1 23h1v1h-1zM3 23h1v1h-1zM4 23h1v1h-1zM7 23h1v1h-1zM8 23h1v1h-1zM9 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM19 23h1v1h-1zM28 23h1v1h-1zM31 23h1v1h-1zM32 23h1v1h-1zM35 23h1v1h-1zM36 23h1v1h-1zM1 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM12 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM30 24h1v1h-1zM32 24h1v1h-1zM34 24h1v1h-1zM36 24h1v1h-1zM0 25h1v1h-1zM1 25h1v1h-1zM2 25h1v1h-1zM7 25h1v1h-1zM9 25h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM29 25h1v1h-1zM34 25h1v1h-1zM0 26h1v1h-1zM3 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM11 26h1v1h-1zM14 26h1v1h-1zM18 26h1v1h-1zM20 26h1v1h-1zM21 26h1v1h-1zM22 26h1v1h-1zM26 26h1v1h-1zM27 26h1v1h-1zM28 26h1v1h-1zM30 26h1v1h-1zM31 26h1v1h-1zM32 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM0 27h1v1h-1zM3 27h1v1h-1zM4 27h1v1h-1zM7 27h1v1h-1zM9 27h1v1h-1zM11 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM16 27h1v1h-1zM21 27h1v1h-1zM26 27h1v1h-1zM27 27h1v1h-1zM29 27h1v1h-1zM30 27h1v1h-1zM35 27h1v1h-1zM36 27h1v1h-1zM0 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM9 28h1v1h-1zM11 28h1v1h-1zM12 28h1v1h-1zM13 28h1v1h-1zM17 28h1v1h-1zM22 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM32 28h1v1h-1zM33 28h1v1h-1zM34 28h1v1h-1zM36 28h1v1h-1zM8 29h1v1h-1zM9 29h1v1h-1zM10 29h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM16 29h1v1h-1zM17 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM21 29h1v1h-1zM23 29h1v1h-1zM25 29h1v1h-1zM26 29h1v1h-1zM27 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM33 29h1v1h-1zM0 30h1v1h-1zM1 30h1v1h-1zM2 30h1v1h-1zM3 30h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM6 30h1v1h-1zM11 30h1v1h-1zM12 30h1v1h-1zM13 30h1v1h-1zM15 30h1v1h-1zM17 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h1v1h-1zM35 30h1v1h-1zM36 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM13 31h1v1h-1zM14 31h1v1h-1zM16 31h1v1h-1zM17 31h1v1h-1zM18 31h1v1h-1zM20 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM23 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM33 31h1v1h-1zM35 31h1v1h-1zM0 32h1v1h-1zM2 32h1v1h-1zM3 32h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM8 32h1v1h-1zM9 32h1v1h-1zM10 32h1v1h-1zM11 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM21 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM35 32h1v1h-1zM0 33h1v1h-1zM2 33h1v1h-1zM3 33h1v1h-1zM4 33h1v1h-1zM6 33h1v1h-1zM8 33h1v1h-1zM15 33h1v1h-1zM18 33h1v1h-1zM20 33h1v1h-1zM22 33h1v1h-1zM23 33h1v1h-1zM26 33h1v1h-1zM27 33h1v1h-1zM28 33h1v1h-1zM29 33h1v1h-1zM30 33h1v1h-1zM32 33h1v1h-1zM33 33h1v1h-1zM36 33h1v1h-1zM0 34h1v1h-1zM2 34h1v1h-1zM3 34h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM8 34h1v1h-1zM9 34h1v1h-1zM11 34h1v1h-1zM13 34h1v1h-1zM15 34h1v1h-1zM16 34h1v1h-1zM19 34h1v1h-1zM21 34h1v1h-1zM24 34h1v1h-1zM25 34h1v1h-1zM27 34h1v1h-1zM35 34h1v1h-1zM36 34h1v1h-1zM0 35h1v1h-1zM6 35h1v1h-1zM10 35h1v1h-1zM13 35h1v1h-1zM14 35h1v1h-1zM15 35h1v1h-1zM18 35h1v1h-1zM19 35h1v1h-1zM20 35h1v1h-1zM21 35h1v1h-1zM28 35h1v1h-1zM30 35h1v1h-1zM32 35h1v1h-1zM36 35h1v1h-1zM0 36h1v1h-1zM1 36h1v1h-1zM2 36h1v1h-1zM3 36h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM8 36h1v1h-1zM10 36h1v1h-1zM11 36h1v1h-1zM12 36h1v1h-1zM14 36h1v1h-1zM15 36h1v1h-1zM17 36h1v1h-1zM19 36h1v1h-1zM20 36h1v1h-1zM22 36h1v1h-1zM24 36h1v1h-1zM25 36h1v1h-1zM26 36h1v1h-1zM27 36h1v1h-1zM29 36h1v1h-1zM30 36h1v1h-1zM32 36h1v1h-1zM34 36h1v1h-1zM35 36h1v1h-1zM36 36h1v1h-1z"/></svg>`;
const RAJZ={
 agyu:sv(K(80,74,44)+Tx(80,79,'Föld',W,12)+L(80,30,80,22,W,2)+`<rect x="80" y="17" width="14" height="6" fill="${W}"/>`+N(96,20,140,20,B)+Tx(122,14,'v',B,14)
  +K(80,74,52,Y,1.2)+N(80,22,80,40,R)+Tx(88,38,'mg',R,13,'start')+Tx(215,50,'mg = m·v²/R',W,15)+Tx(215,74,'T = 2πR/v',W,15)),
 iss:sv(K(70,70,38)+Tx(70,75,'Föld',W,12)+K(70,70,50,Y,1.2)+K(70,20,4,B,1.6,B)+N(74,20,112,20,B)+Tx(96,13,'v',B,13)+N(70,24,70,42,R)+Tx(76,40,'F',R,13,'start')
  +Tx(210,45,'γMm/r² = mv²/r',W,15)+Tx(210,75,'v = √(γM/r)',Y,16)),
 suly:sv(`<rect x="30" y="16" width="70" height="98" fill="none" stroke="${W}" stroke-width="1.6"/>`+`<rect x="48" y="96" width="34" height="8" fill="none" stroke="${W}" stroke-width="1.4"/>`
  +K(65,58,9)+L(65,67,65,88,W,1.6)+N(112,40,112,80,R)+Tx(122,64,'a = g',R,13,'start')
  +Tx(225,40,'súly: nyomja az',W,13)+Tx(225,58,'alátámasztást',W,13)+Tx(225,90,'együtt esnek → 0',Y,14)),
 geo:sv(K(70,65,30)+L(70,25,70,105,W,1)+`<ellipse cx="70" cy="65" rx="62" ry="10" fill="none" stroke="${Y}" stroke-width="1.4"/>`+K(132,65,4,B,1.6,B)
  +`<ellipse cx="70" cy="65" rx="62" ry="10" transform="rotate(-35 70 65)" fill="none" stroke="${R}" stroke-width="1.2" stroke-dasharray="4 3"/>`+K(86,44,3,R,1,R)+Tx(98,40,'Bp',R,11,'start')
  +Tx(225,45,'T = 1 nap',W,15)+Tx(225,75,'r³ = γMT²/4π²',W,15)),
 rel:sv(K(80,65,30)+`<path d="M58 40 A32 32 0 0 1 102 40" fill="none" stroke="${Z}" stroke-width="1.6"/>`+N(100,38,104,44,Z,1.6)+Tx(80,30,'ω_F',Z,12)
  +K(80,65,52,B,1.2)+N(120,32,128,44,B)+Tx(138,32,'ω',B,13,'start')
  +Tx(225,45,'ω − ω_F = 2π/8 h',W,14)+Tx(225,75,'ω + ω_F = 2π/8 h',W,14))
};
const F={
 N1:`<h4>1. Newton ágyúja</h4>${RAJZ.agyu}
  ${e('Everest: '+i('h')+' = 8,8 km ≪ '+i('R')+' = 6400 km')}
  ${e(i('mg')+' = '+i('m')+fr(i('v')+'²',i('R'))+'  ⇒  '+i('v')+'<sub>1</sub> = √('+i('gR')+')')}
  ${e(i('v')+'<sub>1</sub> = √(10 · 6,4·10⁶) = <span class="p">8 km/s</span>  <span class="k">1. kozmikus sebesség</span>')}
  ${e(i('T')+' = '+fr('2π'+i('R'),i('v')+'<sub>1</sub>')+' ≈ 5000 s ≈ <span class="p">84 perc</span>')}
  ${e('még gyorsabban: <span class="k">'+i('v')+'<sub>2</sub> ≈ 11,2 km/s</span> → nem tér vissza')}`,
 I:`<h4>2. Az ISS körpályája</h4>${RAJZ.iss}
  ${e(i('r')+' = 6800 km: '+i('g')+'′ = 10·(6400/6800)² ≈ 8,9 N/kg')}
  ${e(i('mg')+'′ = '+i('m')+fr(i('v')+'²',i('r'))+' ⇒ '+i('v')+' ≈ <span class="p">7,8 km/s</span>, '+i('T')+' ≈ <span class="p">92 perc</span>')}
  ${e('<span class="k">'+i('v')+' = √(γ'+fr(i('M'),i('r'))+')</span> → magasabban <span class="p">lassabban</span>')}`,
 S:`<h4>3. Súly és súlytalanság</h4>${RAJZ.suly}
  ${e('<span class="k">súly</span>: az az erő, amellyel a test nyomja az alátámasztást vagy húzza a felfüggesztést')}
  ${e('<span class="k">súlytalanság</span>: nem nyom, nem húz – együtt szabadon esnek')}
  ${e('Plickers: repülő B · hinta A · Hold, esés D · Mars C · ISS D')}`,
 G:`<h4>4. Geostacionárius műhold</h4>${RAJZ.geo}
  ${e(i('T')+' = 1 nap = 86 160 s;  γ'+fr(i('Mm'),i('r')+'²')+' = '+i('m')+fr('4π²'+i('r'),i('T')+'²'))}
  ${e(i('r')+' ≈ <span class="p">42 500 km</span>, '+i('h')+' ≈ <span class="p">36 000 km</span>, '+i('v')+' ≈ 3,1 km/s')}
  ${e('csak az <span class="k">Egyenlítő</span> fölött – Budapest fölött nem')}
  ${e('geoszinkron: döntött pálya → É–D ingázik')}`,
 E:`<h4>5. Érettségi 2012. május</h4>${RAJZ.rel}
  ${e('a Földhöz képest: ω<sub>rel</sub> = 2π / 8 h')}
  ${e('a) '+fr('1',i('T'))+' = '+fr('1','8 h')+' + '+fr('1','24 h')+' ⇒ <span class="p">'+i('T')+' = 6 h</span>')}
  ${e('b) '+fr('1',i('T'))+' = '+fr('1','8 h')+' − '+fr('1','24 h')+' ⇒ <span class="p">'+i('T')+' = 12 h</span>')}
  ${e('c) '+i('r')+'³ = γ'+i('M')+i('T')+'²/4π²: <span class="p">10 400 km</span>, ill. <span class="p">20 200 km</span>')}`,
 O:`<h4>Összefoglalás</h4>${sv(K(60,65,30)+Tx(60,70,'Föld',W,11)+K(60,65,40,Z,1.6)+`<ellipse cx="95" cy="65" rx="75" ry="48" fill="none" stroke="${B}" stroke-width="1.4"/>`+`<path d="M60 25 Q170 15 295 70" fill="none" stroke="${R}" stroke-width="1.6"/>`+Tx(250,40,'v ≥ v₂',R,13)+Tx(190,110,'v₁ < v < v₂',B,13)+Tx(28,118,'v₁',Z,13))}
  ${e('<span class="k">'+i('v')+'<sub>1</sub> = √('+i('gR')+') ≈ 8 km/s</span>,  körpálya: '+i('v')+' = √(γ'+fr(i('M'),i('r'))+')')}
  ${e('súlytalanság = szabadesés (körbeesés)')}
  ${e('geostacionárius: '+i('T')+' = 1 nap, '+i('h')+' ≈ 36 000 km, Egyenlítő')}
  ${e(i('v')+'<sub>2</sub> ≈ 11,2 km/s: nem tér vissza')}`
};
const tabla=(bal,jobb,most)=>most==='T'?`<div class="tb"><div class="fe teli most">${F[bal]}</div></div>`:
 `<div class="tb"><div class="fe${most==='L'?' most':''}">${bal?F[bal]:'<span class="ures">(üres)</span>'}</div><div class="fe${most==='R'?' most':''}">${jobb?F[jobb]:'<span class="ures">(üres)</span>'}</div></div>`;
const KEPEK={iss:'bemutatok/kep/iss.jpg',maszat:'bemutatok/kep/maszat.jpg'};

BEMUTATO({
 id:'kg4',
 cim:'KG4 · Kozmikus sebességek és súlytalanság',
 modulok:['kozmikus','foldterkep','palyak'],
 diak:[
/* QR */ {fej:'A mai feladatok',tipus:'html',lista:'QR-kód a feladatokhoz',tabla:tabla('','',''),
 html:`<div style="display:flex;align-items:center;justify-content:center;gap:5vw;height:100%">${QR('width:min(62vh,46vw);height:auto;display:block;background:#fff')}</div>`,
 jegyzet:`<p><b>Óra eleje:</b> amíg a Plickers-kártyákat kiosztod, a diákok beolvassák a QR-kódot (KG4 lecke). A csoportos részben (56′-től) ezt használják.</p>`},
/* Plickers */ {fej:'Plickers',tipus:'html',lista:'Plickers – a gravitációs törvény',tabla:tabla('','',''),
 html:`<div style="display:flex;align-items:center;justify-content:center;height:100%"><p style="font:700 6vw Tinos,serif">Plickers</p></div>`,
 jegyzet:`<p><b>0–8′ Plickers</b> (a Plickers saját vetítésével):</p>
 <p>1) Ki vonzza nagyobb erővel a másikat: a Föld az almát vagy az alma a Földet? → <b>B, egyforma</b> (Newton III.).</p>
 <p>2) Cavendish: 1,5·10⁻⁷ N, mindkét tömeg kétszeres → <b>C, 6·10⁻⁷ N</b>.</p>
 <p>3) Űrhajó 10 000 km-re, kétszer olyan messze, közben fél tömeg → <b>D, a nyolcadára</b>.</p>`},
/* 1 */ {fej:'1. probléma',tipus:'feladat',oldalt:1,kicker:'1. probléma',cim:'Newton ágyúja',szim:'kozmikus',cfg:{v:6,h:9,sl:['kv','kh','ka'],gombok:[],savok:['be','fo'],cim:'Newton ágyúja az Everesten – méretarányos rajz, légellenállás nélkül'},
 tabla:tabla('N1','','L'),
 szoveg:'<p>Newton gondolatkísérlete: a Mount Everest csúcsáról (8,8 km) vízszintesen kilövünk egy ágyúgolyót. Légellenállás nincs (<i>g</i> = 10 m/s², <i>R</i> = 6400 km).</p>',
 kerdes:'Mekkora sebességgel kell kilőni, hogy körbeessen a Földön? Mikor találja el hátulról az ágyút?',
 jegyzet:`<p><b>8–17′. Mi fog történni?</b> „Egyre gyorsabban lövünk vízszintesen.” Jóslás: rajzolják be a füzetbe a pályákat (egyre messzebb esik le → egyszer „lefut” a Föld görbülete alól, körbeesik). <b>Számít a golyó tömege?</b> Nem.</p>
 <p>r ≈ R. Körpályán a gravitáció adja a centripetális erőt: <i>mg</i> = <i>mv</i>²/<i>R</i> ⇒ <i>v</i>₁ = √(<i>gR</i>) = <b>8 km/s</b>; <i>T</i> = 2π<i>R</i>/<i>v</i>₁ ≈ <b>84 perc</b>. Táblára: <b>első kozmikus sebesség</b>.</p>
 <p><b>Szim:</b> ▶ Lövés 6, 7, 7,5 km/s-mal (a régi pályák halványan megmaradnak), aztán 8 km/s: kör.</p>
 <p><b>Csak említés (1 perc):</b> „És ha még gyorsabban lövünk?” Kapcsold be a csúszka alatt „a Nap foglya” tartományt, és lőj 11,5 km/s-mal: nem jön vissza. Egy mondat: a Föld vonzása egyre gyengül, a felemeléshez szükséges munka (az <i>F</i>(<i>r</i>) grafikon alatti terület) a végtelenig is véges – ezért elég egy véges sebesség: <b><i>v</i>₂ ≈ 11,2 km/s</b>. A részletek otthon (bónusz ★ Verne ágyúja).</p>`},
/* 2 */ {fej:'2. probléma',tipus:'feladat',oldalt:1,kicker:'2. probléma',cim:'Az ISS körpályája',szim:'palyak',kep:KEPEK.iss,kepcim:'A Nemzetközi Űrállomás (ISS)',
 cfg:{p:'iss',gombok:['iss','maszat','gps','geo'],kepek:{maszat:KEPEK.maszat},cim:'Műholdpályák – körpálya, valódi adatok'},
 tabla:tabla('N1','I','R'),
 szoveg:'<p>A Nemzetközi Űrállomás (ISS) kb. 400 km magasan, körpályán kering.</p>',
 kerdes:'Mekkora sebességgel kering, és hány perc alatt kerüli meg a Földet? <b>Dönts!</b> Egy magasabb körpályán gyorsabban vagy lassabban kell keringeni?',
 jegyzet:`<p><b>17–24′. Jóslás:</b> „ugyanúgy 8 km/s?”, „magasabban gyorsabban kell mennie, mert nagyobb kört fut be?” (hipotézis a füzetbe)</p>
 <p>r = 6800 km: <i>g</i>′ = <i>g</i>·(<i>R</i>/<i>r</i>)² ≈ <b>8,9 N/kg</b>; <i>mg</i>′ = <i>mv</i>²/<i>r</i> ⇒ <i>v</i> ≈ <b>7,8 km/s</b>, <i>T</i> ≈ <b>92 perc</b>.</p>
 <p><b>Általánosan (táblára):</b> γ<i>Mm</i>/<i>r</i>² = <i>mv</i>²/<i>r</i> ⇒ <b><i>v</i> = √(γ<i>M</i>/<i>r</i>)</b> – magasabban <b>lassabban</b>.</p>
 <p><b>Szim (Pályák):</b> az ISS nyoma a térképen hullámvonal (51,6°-os dőlés → az ISS ±51,6° szélesség között jár, Budapest fölé is eljut). Körönként kb. 23°-kal nyugatabbra kerül, mert közben a Föld elfordul. A gombokkal: MASZAT-1 (az első magyar műhold, 2012; a valódi pálya 350–1450 km-es ellipszis, itt 900 km-es körrel), GPS (20 200 km, 12 óra), geostacionárius – a sebesség egyre kisebb.</p>`},
/* 3 */ {fej:'3. probléma',tipus:'html',lista:'Súly és súlytalanság',tabla:tabla('I','S','R'),
 html:`<p class="kicker">3. probléma · Súly és súlytalanság</p><div class="big"><p>Az ISS pályáján a gravitációs térerősség 8,9 N/kg – alig kisebb, mint itt lent.</p></div>
 <p class="q" style="font-size:34px;font-weight:700;margin-top:4vh">Dönts! Van súlyuk az ISS-en az űrhajósoknak? Miért lebegnek?</p>`,
 jegyzet:`<p><b>24–36′. Jóslás:</b> „ott már nincs gravitáció” (tévképzet!) – de 8,9 N/kg, különben nem keringene.</p>
 <p><b>Hogyan döntsük el?</b> Mit mér a fürdőszobamérleg? Azt az erőt, amellyel nyomjuk. Táblára: <b>A súly az az erő, amellyel a test nyomja az alátámasztást vagy húzza a felfüggesztést.</b> (tankönyv 230. o.)</p>
 <p>Utána <b>Plickers 2</b> (következő dia), majd a két videó, végül a lyukas PET-palack.</p>`},
/* Plickers 2 */ {fej:'Plickers 2',tipus:'html',lista:'Plickers – súly (5 kérdés)',tabla:tabla('I','S','R'),
 html:`<div style="display:flex;align-items:center;justify-content:center;height:100%"><p style="font:700 5vw Tinos,serif">Plickers – a súly</p></div>`,
 jegyzet:`<p><b>Plickers 2 – szkennelve</b> (a Plickers saját vetítésével). Mindegyik: <i>Mekkora egy 1 kg-os test súlya…?</i> A: több mint 10 N · B: kb. 10 N · C: kevesebb, de nem 0 · D: 0</p>
 <p>1) utasszállító repülőn, 10 km magasan → <b>B</b> (9,97 N – a repülő egyenletesen halad, a padló tartja).</p>
 <p>2) hintán, a legalsó ponton áthaladva → <b>A</b> (<i>F</i> = <i>mg</i> + <i>mv</i>²/<i>r</i>).</p>
 <p>3) a Holdon leejtve, esés közben → <b>D</b> (szabadon esik; a Holdon állva 1,6 N lenne).</p>
 <p>4) a Mars felszínén, nyugalomban → <b>C</b> (≈ 3,7 N).</p>
 <p>5) az ISS fedélzetén → <b>D</b> (az ISS-szel együtt esik). Ha kérdezik: a repülőből kiugorva is 0 – amíg a légellenállás nem nő meg.</p>`},
/* videó 1 */ {fej:'Súlytalanság repülőgépen',tipus:'video',youtube:'1ieR8hIXUIg',start:170,end:240,cim:'Súlytalanság repülőgépen (2:50–4:00)',lista:'Videó: súlytalanság repülőgépen',tabla:tabla('I','S','R'),
 jegyzet:`<p><b>Videó 2:50–4:00.</b> Kérdés közben: „A repülő 8–10 km magasan van – ott alig kisebb a <i>g</i>. Akkor miért lebegnek?” → mert a géppel együtt szabadon esnek (ferde hajítás). A csoportos B feladat ugyanezt számolja (20 s súlytalanság).</p>`},
/* videó 2 */ {fej:'Mogyorókrém az ISS-en',tipus:'video',youtube:'DjpueFi5Jms',cim:'Mogyorókrém az ISS-en',lista:'Videó: mogyorókrém az ISS-en',tabla:tabla('I','S','R'),
 jegyzet:`<p><b>Videó (teljes).</b> Utána <b>kísérlet:</b> lyukas PET-palack vízzel, leejtve – esés közben nem folyik ki a víz.</p>
 <p>Táblára: <b>súlytalanság: a test nem nyomja az alátámasztást, nem húzza a felfüggesztést – az alátámasztással együtt szabadon esik.</b> A gravitációs erő nem 0, a súly 0. Az ISS „körbeesik” a Földön (mint Newton golyója).</p>`},
/* 4 */ {fej:'4. probléma',tipus:'feladat',oldalt:1,kicker:'4. probléma',cim:'Geostacionárius műhold',szim:'palyak',
 cfg:{p:'geo',gombok:['geo','geoszinkron','gps','iss'],kepek:{},cim:'Műholdpályák – körpálya, valódi adatok'},
 tabla:tabla('S','G','R'),
 szoveg:'<p>A tetőkön a parabolaantennák egész évben mozdulatlanul ugyanarra a pontra néznek az égen.</p>',
 kerdes:'Milyen magasan kering a műhold, amelyre néznek? <b>Dönts!</b> Állhat ilyen műhold Budapest fölött?',
 jegyzet:`<p><b>36–46′. Jóslás:</b> „Az antenna felfelé néz?” (Budapesten dél felé, kb. 35°-ra.) „Hol a műhold?”</p>
 <p>Mindig ugyanott: a Földdel együtt forog → <b><i>T</i> = 1 nap</b> (pontosan 23 h 56 min = 86 160 s). γ<i>Mm</i>/<i>r</i>² = <i>m</i>·4π²<i>r</i>/<i>T</i>² ⇒ <i>r</i>³ = γ<i>MT</i>²/4π² ⇒ <i>r</i> ≈ <b>42 500 km</b> (a szim valódi adatokkal 42 164 km), <i>h</i> ≈ <b>36 000 km</b>, <i>v</i> ≈ 3,1 km/s.</p>
 <p><b>Dönts!</b> Nem: a gravitáció a Föld középpontja felé húz, ezért a pálya síkja átmegy a Föld középpontján. A Föld tengelye körül együtt forogni csak az <b>Egyenlítő síkjában</b> lehet (táblára: <b>geostacionárius</b>).</p>
 <p><b>Szim:</b> „A Földhöz képest” gomb: a műhold áll. Geoszinkron gomb (30°): naponta egyszer ugyanoda ér, de É–D irányban ingázik (8-as a térképen) – az antennát mozgatni kellene. A dőlésszög csúszkát 0 → 30°-ra húzva látszik az átmenet.</p>
 <p><b>Ha marad idő:</b> hány geostacionárius műhold kell, hogy (a sarkvidékek kivételével) mindenhonnan látsszon egy? cos θ = <i>R</i>/<i>r</i> ≈ 0,15 → θ ≈ 81°, egy műhold 162°-ot lát be → <b>3</b> (Arthur C. Clarke ötlete, 1945).</p>`},
/* 5 */ {fej:'5. feladat',tipus:'feladat',oldalt:1,kicker:'5. feladat · emelt érettségi, 2012. május',cim:'Egyenlítői műhold',szim:'palyak',
 cfg:{p:'er_a',gombok:['er_a','er_b','geo'],kepek:{},foldhoz:true,felul:true,cim:'Egyenlítői pályák – felülnézet, a Földdel együtt forgó kamera'},
 tabla:tabla('G','E','R'),
 szoveg:'<p>Egy műhold az Egyenlítő fölött körpályán kering a Föld körül. A teljes egyenlítői tartomány fölötti elhaladáshoz 8 órára van szüksége.</p><p style="font-size:.8em">γ = 6,67·10⁻¹¹ N·m²/kg², <i>M</i> = 5,97·10²⁴ kg, <i>R</i> = 6370 km</p>',
 kerdes:'a) Mekkora a keringési ideje, ha a Föld forgásával egy irányban kering? b) És ha ellentétesen? c) Milyen magasan kering az a) esetben, és milyen magasra kellene feljuttatni a b) esetben?',
 jegyzet:`<p><b>46–56′. Jóslás:</b> „8 óra a keringési idő?” – Nem: a 8 óra a Földhöz képest mért idő, közben a Föld is elfordul.</p>
 <p>A Földhöz képest ω<sub>rel</sub> = 2π/8 h. a) Egy irányban: ω − ω<sub>F</sub> = ω<sub>rel</sub> ⇒ 1/<i>T</i> = 1/8 h + 1/24 h ⇒ <b><i>T</i> = 6 h</b>. b) Ellentétesen: ω + ω<sub>F</sub> = ω<sub>rel</sub> ⇒ 1/<i>T</i> = 1/8 h − 1/24 h ⇒ <b><i>T</i> = 12 h</b>.</p>
 <p>c) <i>r</i>³ = γ<i>MT</i>²/4π²: a) <i>r</i> ≈ 16 800 km → <b><i>h</i> ≈ 10 400 km</b>; b) <i>r</i> ≈ 26 600 km → <b><i>h</i> ≈ 20 200 km</b> (épp a GPS magassága). (Pontozás: 2 + 2 + 8 pont.)</p>
 <p><b>Dönts (ráadás):</b> melyiket olcsóbb feljuttatni? Az a)-t: alacsonyabban kering, és a Föld forgása is segít.</p>
 <p><b>Szim:</b> felülnézet, „A Földhöz képest”: az érettségi a) és b) gombbal a műhold 8 óránként ér ugyanoda (kiolvasás: „a Földhöz képest egy kör”). A „Földhöz képest” gombot kikapcsolva az álló csillagokhoz képest 6 h, illetve 12 h.</p>`},
/* csoportos */ {fej:'Csoportos feladatok',tipus:'html',lista:'Csoportos feladatmegoldás (A–F)',tabla:tabla('E','O','R'),
 html:`<div style="display:flex;align-items:center;gap:4vw;height:100%">${QR('width:min(62vh,40vw);height:auto;display:block;background:#fff')}
 <div style="font:26px Arimo,Arial,sans-serif;line-height:1.5"><p>A · Lebegés az ISS-en</p><p>B · Parabolarepülés</p><p>C · A nehezebb műhold</p><p>D · Magasabb pálya = gyorsabb?</p><p>E · Hogyan jut fel a rakéta?</p><p>F · Forgó űrállomás</p>
 <p style="margin-top:.8em"><b>Füzetbe dolgozzatok! Mindent számoljatok ki, a szimulációval csak ellenőrizzetek.</b></p></div></div>`,
 jegyzet:`<p><b>56–80′.</b> 4 csoport × 3 fő; csoportonként 2 feladat (pl. A+B, C+D, E+F, B+F). A lecke minden részkérdésénél Segítség és Ellenőrzés gomb. A végén 1–1 csoport bemutatja a döntését (tévképzetek: „nincs gravitáció”, „magasan vannak, ezért lebegnek”, „a nehezebb gyorsabb”, „magasabban gyorsabb”, „kozmikus sebességgel lövik ki”).</p>
 <p><b>Házi:</b> a KG4 lecke befejezése; bónusz ★: Verne ágyúja (v₂), Ki a Naprendszerből (v₃), súlyos és tehetetlen tömeg (Eötvös), kettőscsillag.</p>`},
/* összefoglaló */ {fej:'Összefoglalás',tipus:'html',lista:'Összefoglalás',tabla:tabla('O','','T'),
 html:`<p class="kicker">Összefoglaló ábra</p><h2>Körpályák és súlytalanság</h2>
 <div class="cols half"><div class="big"><p>${m('v_1=\\sq{gR}≈8')} km/s – körpálya a felszín közelében</p><p class="frag">Körpálya: ${m('v=\\sq{γ\\f{M}{r}}')} – magasabban lassabban</p><p class="frag">${m('v_2≈11,2')} km/s – nem tér vissza</p></div>
 <div class="big frag"><p>Súly: amivel a test nyomja az alátámasztást vagy húzza a felfüggesztést.</p><p>Súlytalanság = szabadesés.</p><p>Geostacionárius: ${m('T')} = 1 nap, ${m('h≈36 000')} km, csak az Egyenlítő fölött.</p></div></div>`,
 jegyzet:`<p>Az összefoglaló ábra a táblán épült; a diákok a weboldalon is megtalálják.</p>`}
 ]
});
})();
