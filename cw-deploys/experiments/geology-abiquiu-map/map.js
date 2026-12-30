// Draws the map on a canvas. All geometry is in metres from the north-west corner of the quadrangle (x east, y south).
const PLACES=[['Abiquiú',5238,4916,'t'],['Barranca',2707,5230,'t'],['Rancho de Abiquiú',6964,3240,'t'],['Rio Chama',9400,3640,'w',.08],['Rio Chama',2165,4052,'w',.3],['Cerrito Blanco',4696,3394,'p',-1.1],['Arroyo del Cobre',3190,1450,'w',1.35],['Mesa de Abiquiú',5330,6120,'p',-.95],['Lobato Mesa',6900,11900,'p',1.35],['El Alto',1100,13250,'p'],['Madera Canyon',8720,1350,'w',1.25],['Abiquiú Creek',4300,7080,'w',-.95]];
const FAULTS=[['Cañones fault',560,700,-.9],['Garcia fault',2290,2300,-1.25],['Cerrito Blanco fault',4230,3780,-1.25],['Barranca fault',2330,6200,-.75],['Plaza Colorado fault',6000,1960,-.45],['Madera Canyon fault',6800,3560,-.6],['Abiquiú fault',4990,3080,-1.1]];
const DY={Tcd:'Tcd','Tcd?':'Tcd',Tbb:'Tbb',Tbr:'Tbr'};
function undelta(p){const o=[];let x=0,y=0;for(let i=0;i<p.length;i+=2){x+=p[i];y+=p[i+1];o.push([x,y])}return o}
function toPath(rings,close){const P=new Path2D();for(const r of rings){r.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));if(close)P.closePath()}return P}
function prep(G){for(const p of G.polys){p.pts=p.r.map(undelta);p.P=toPath(p.pts,1);p.b=base(p.u)}
 for(const l of G.lines){l.pts=undelta(l.p);l.P=toPath([l.pts]);l.k=l.t in DY?'dike':l.t.startsWith('contact')?'contact':l.t.startsWith('low')?'low':l.t.startsWith('inc')?'fissure':l.t.startsWith('syn')?'syn':'fault'}
 G.polys.sort((a,b)=>b.a-a.a);return G}
const mid=pts=>{let L=0,s=[0];for(let i=1;i<pts.length;i++)s.push(L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return d=>{d=Math.min(L,Math.max(0,d));let i=1;while(i<s.length-1&&s[i]<d)i++;const f=(d-s[i-1])/(s[i]-s[i-1]||1),a=pts[i-1],b=pts[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0]),L]}};
// v: {k: pixels per metre, x,y: pixel offset, u: size of one design pixel, w,h}
function drawMap(c,G,I,v,o){
 const{k,u}=v,W=G.w,H=G.h,key=o.his?'m':'c',X=x=>x*k+v.x,Y=y=>y*k+v.y,m=()=>c.setTransform(k,0,0,k,v.x,v.y),s=()=>c.setTransform(1,0,0,1,0,0),lw=p=>p*u/k;
 const quad=toPath([[[G.q[0],G.q[1]],[G.q[2],G.q[3]],[G.q[4],G.q[5]],[G.q[6],G.q[7]]]],1);
 s();c.clearRect(0,0,v.w,v.h);c.save();m();c.clip(quad);
 const pat={},stripe=(a,b)=>pat[a+b]??=(()=>{const n=Math.max(8,Math.round(13*u)),q=document.createElement('canvas');q.width=q.height=n;const x=q.getContext('2d');x.fillStyle=U[a][key];x.fillRect(0,0,n,n);x.strokeStyle=U[b][key];x.lineWidth=n*.34;x.beginPath();for(const d of[-n,0,n]){x.moveTo(d-2,n+2);x.lineTo(d+n+2,-2)}x.stroke();const p=c.createPattern(q,'repeat');p.setTransform(new DOMMatrix([1/k,0,0,1/k,0,0]));return p})();
 for(const p of G.polys){c.fillStyle=p.b[1]&&!o.his?stripe(p.b[0],p.b[1]):U[p.b[0]][key];c.fill(p.P,'evenodd')}
 if(o.shade){c.globalCompositeOperation='multiply';c.imageSmoothingEnabled=true;c.drawImage(I.hs,0,0,W,H);c.globalCompositeOperation='source-over'}
 if(o.fade){c.fillStyle='rgba(255,255,255,.72)';for(const p of G.polys)if('QT'.includes(U[p.b.at(-1)].g))c.fill(p.P,'evenodd')}
 if(o.topo){c.globalCompositeOperation='multiply';c.globalAlpha=.42;c.drawImage(I.topo,0,0,W,H);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 if(o.sel){c.fillStyle='rgba(255,255,255,.68)';for(const p of G.polys)if(!o.sel.some(q=>p.b.includes(q)))c.fill(p.P,'evenodd')}
 c.lineJoin='round';
 const dash=t=>t.includes('concealed')?[.1,4]:t.includes('approx')?[9,4]:[];
 const st=(l,w,col)=>{const d=dash(l.t);c.setLineDash(d.map(lw));c.lineCap=d[0]===.1?'round':'butt';c.lineWidth=lw(w);c.strokeStyle=col;c.stroke(l.P);c.setLineDash([])};
 const z=Math.min(1.5,Math.max(.75,Math.sqrt(k/u/.09)));
 if(o.contacts)for(const l of G.lines)if(l.k=='contact')st({...l,t:l.t.includes('approx')?'approx':''},.6*z,'rgba(35,25,20,.8)');
 for(const l of G.lines)if(l.k=='dike'){c.lineWidth=lw(2.4*z);c.strokeStyle=U[DY[l.t]][key];c.stroke(l.P)}
 if(o.faults)for(const l of G.lines){
  if(l.k=='fault'){if(l.t.includes('concealed'))st({...l,t:''},3.6*z,'rgba(255,255,255,.45)');st(l,2*z,'#111')}
  if(l.k=='low'||l.k=='fissure'){st(l,(l.k=='low'?1.8:1.4)*z,'#111');const f=mid(l.pts),L=f(0)[3],step=lw(l.k=='low'?14:16);c.lineWidth=lw(1.5);c.lineCap='butt';c.beginPath();for(let d=step/2;d<L;d+=step){const[x,y,a]=f(d),n=l.k=='low'?(l.s||-1):1,q=lw(6);c.moveTo(x,y);c.lineTo(x-Math.sin(a)*n*q,y+Math.cos(a)*n*q)}c.stroke()}
  if(l.k=='syn'){c.lineWidth=lw(1.8);c.strokeStyle='#b0105e';c.stroke(l.P)}}
 c.restore();s();
 const halo=(t,x,y,font,col,rot=0,al='center',hw=3)=>{c.save();c.translate(x,y);c.rotate(rot);c.font=font;c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=hw*u;c.strokeText(t,0,0);c.fillStyle=col;c.fillText(t,0,0);c.restore()};
 const inV=(x,y)=>x>-40*u&&y>-40*u&&x<v.w+40*u&&y<v.h+40*u,F=(n,w=500)=>`${w} ${n*u}px "Barlow Semi Condensed","Arial Narrow",sans-serif`;
 const boxes=[],free=(x,y,w,h)=>{for(const b of boxes)if(Math.abs(b[0]-x)<(b[2]+w)/2&&Math.abs(b[1]-y)<(b[3]+h)/2)return 0;boxes.push([x,y,w,h]);return 1};
 if(o.faults){for(const l of G.lines)if((l.k=='fault')&&l.t.includes('queried')){const[a,b]=mid(l.pts)(mid(l.pts)(0)[3]/2);if(inV(X(a),Y(b)))halo('?',X(a),Y(b),F(13,700),'#111')}
  for(const b of G.balls){const x=X(b.b[0]),y=Y(b.b[1]),ex=X(b.e[0]),ey=Y(b.e[1]);if(!inV(x,y))continue;const d=Math.hypot(x-ex,y-ey)||1,r=8*u*z;const px=ex+(x-ex)/d*r,py=ey+(y-ey)/d*r;c.strokeStyle=c.fillStyle='#111';c.lineWidth=1.3*u;c.beginPath();c.moveTo(ex,ey);c.lineTo(px,py);c.stroke();c.beginPath();c.arc(px,py,2.6*u*z,0,7);c.fill()}}
 if(o.sections)for(const S of G.sec){const[a,b,d,e]=S.l,on=o.sec==S.n;c.strokeStyle=on?'#c4161c':'#222';c.lineWidth=(on?2.4:1)*u;c.beginPath();c.moveTo(X(a),Y(b));c.lineTo(X(d),Y(e));c.stroke();const A=Math.atan2(e-b,d-a);for(const[x,y,t,g]of[[a,b,S.n,1],[d,e,S.n+'′',-1]]){const px=X(x)+Math.cos(A)*g*16*u,py=Y(y)+Math.sin(A)*g*16*u;free(px,py,20*u,20*u);halo(t,px,py,F(17,700),on?'#c4161c':'#111',0,'center',5)}
  if(on&&o.at!=null){const x=X(a+(d-a)*o.at),y=Y(b+(e-b)*o.at);c.fillStyle='#fff';c.strokeStyle='#c4161c';c.lineWidth=3*u;c.beginPath();c.arc(x,y,7*u,0,7);c.fill();c.stroke()}}
 if(o.places)for(const[t,x,y,q,r]of PLACES){if(!inV(X(x),Y(y)))continue;const f=F(q=='t'?15:14,600);c.font=f;const w=c.measureText(t).width;if(free(X(x),Y(y),r?w*.75:w,r?w*.6:17*u))halo(t,X(x),Y(y),(q=='w'?'italic ':'')+f,q=='w'?'#0b4f78':'#111',r||0,'center',4)}
 if(o.faults&&o.places)for(const[t,x,y,r]of FAULTS){if(!inV(X(x),Y(y)))continue;const f=F(12.5,700);c.font=f;const w=c.measureText(t).width;if(free(X(x),Y(y),w*.7,w*.55))halo(t,X(x),Y(y),f,'#7a0c10',r)}
 if(o.dips)for(const p of G.pts){if(p.t!='b'&&p.t!='h')continue;const x=X(p.x),y=Y(p.y);if(!inV(x,y)||k/u<.075||!free(x,y,17*u,17*u))continue;c.strokeStyle='#111';c.lineWidth=1.3*u;c.beginPath();
  if(p.t=='h'){c.arc(x,y,5*u,0,7);c.moveTo(x-5*u,y);c.lineTo(x+5*u,y);c.moveTo(x,y-5*u);c.lineTo(x,y+5*u);c.stroke();continue}
  const a=p.s*Math.PI/180,sx=Math.sin(a),sy=-Math.cos(a),dx=Math.cos(a),dy=Math.sin(a);c.moveTo(x-sx*8*u,y-sy*8*u);c.lineTo(x+sx*8*u,y+sy*8*u);c.moveTo(x,y);c.lineTo(x+dx*4.5*u,y+dy*4.5*u);c.stroke();halo(String(p.d),x+dx*12*u,y+dy*12*u,F(11,600),'#111')}
 if(o.samples)for(const p of G.pts)if(p.t=='s'){const x=X(p.x),y=Y(p.y);if(!inV(x,y))continue;c.strokeStyle='#c4161c';c.lineWidth=2*u;c.beginPath();c.moveTo(x-4*u,y-4*u);c.lineTo(x+4*u,y+4*u);c.moveTo(x+4*u,y-4*u);c.lineTo(x-4*u,y+4*u);c.stroke();if((k/u>.12||AGES[p.n])&&free(x+20*u,y,30*u,12*u))halo(p.n,x+8*u,y,F(12,600),'#c4161c',0,'left')}
 if(o.labels){c.font=F(12);for(const p of G.polys){const x=X(p.c[0]),y=Y(p.c[1]);if(!inV(x,y))continue;const t=sym(p.u),w=c.measureText(t).width+4*u;if(p.a*k*k<Math.max(w*13*u*1.25,260*u*u))continue;if(free(x,y,w,13*u))halo(t,x,y,F(12),'#1b1412',0,'center',2.5)}}
 m();c.lineWidth=lw(1.6);c.strokeStyle='#111';c.stroke(quad);s();
}
const AGES={A13:'El Alto Basalt, 2.86 ± 0.05 Ma',A23:'Cerrito de la Ventana dike, 19.58 ± 0.09 Ma',A48:'Lobato Basalt, 9.51 ± 0.21 Ma',A65:'Dike of Red Wash Canyon, 19.63 ± 0.40 Ma'};
function sectionSVG(S,o={}){const top=2620,T=S.n=='D'?-90:330,bot=S.n=='D'?860:790,L=S.L,key=o.his?'m':'c',f=o.f||115;let h='';
 const d=(r,z)=>r.map(p=>'M'+undelta(p).map(q=>q[0]+' '+(top-q[1])).join('L')+(z?'Z':'')).join('');
 for(const p of S.poly)h+=`<path d="${d(p.r,1)}" fill="${U[p.u][key]}" fill-rule="evenodd" data-u="${p.u}"/>`;
 for(const l of S.ln)h+=`<path d="${d([l.p])}" fill="none" stroke="${l.k=='d'?U.Tcd[key]:'#1a1413'}" stroke-width="${l.k=='c'?7:l.k=='f'?18:22}"/>`;
 for(const[t,x,y]of S.tx)h+=`<text x="${x}" y="${top-y}" font-size="${f}" text-anchor="middle" dominant-baseline="central" fill="#1a1413" stroke="#fff" stroke-opacity=".6" stroke-width="${f*.2}" paint-order="stroke">${sym(t)}</text>`;
 for(const e of S.n=='D'?[1000,1500,2000,2500]:[1000,1500,2000])h+=`<path d="M-60 ${top-e}H0" stroke="currentColor" stroke-width="10"/><text x="-80" y="${top-e}" font-size="${f}" text-anchor="end" dominant-baseline="central" fill="currentColor">${e.toLocaleString()} m</text>`;
 h+=`<text x="0" y="${T+120}" font-size="${f*1.6}" font-weight="700" fill="currentColor">${S.n}</text><text x="${L}" y="${T+120}" font-size="${f*1.6}" font-weight="700" text-anchor="end" fill="currentColor">${S.n}′</text>`;
 return `<svg viewBox="-620 ${T-60} ${L+680} ${top-bot+60-T}" ${o.mm?`style="width:${(L+680)/24}mm;height:${(top-bot+60-T)/24}mm"`:''} font-family="Barlow Semi Condensed,Arial Narrow,sans-serif" role="img" aria-label="Cross section ${S.n} to ${S.n} prime">${h}<g class="cur"></g></svg>`}
