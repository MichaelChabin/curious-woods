// A cross section anywhere. The layers are a model fitted to Maldonado's four sections, his mapped contacts and his faults.
// Heights are metres above sea level; distances are metres from the north-west corner of the map.
const LAY5=['Tto','Ttc','Ta','Trc','Te'],CAPS=[null,'Tlb','Teb','Ttd','Ttoc'],BOT=790,TOPZ=2700;
function makeSlicer(G,M,I,elev){
 const px=i=>{const q=document.createElement('canvas');q.width=i.width;q.height=i.height;const x=q.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height)};
 const ly=px(I.layers),cp=px(I.caps),sf=px(I.surface),W=G.w,H=G.h,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const seg=[];for(const l of G.lines)if(l.k=='fault'||l.k=='dike')for(let i=1;i<l.pts.length;i++)seg.push([...l.pts[i-1],...l.pts[i],l]);
 const ground=(x,y)=>{const a=cl(x/20-.5,0,W/20-2),b=cl(y/20-.5,0,H/20-2),i=a|0,j=b|0,f=a-i,g=b-j,e=(m,n)=>elev(m*20+10,n*20+10);return(e(i,j)*(1-f)+e(i+1,j)*f)*(1-g)+(e(i,j+1)*(1-f)+e(i+1,j+1)*f)*g};
 const layer=(k,x,y)=>{const a=cl(x/100-.5,0,M.nx-1.001),b=cl(y/100-.5,0,M.ny-1.001),i=a|0,j=b|0,f=a-i,g=b-j,e=(m,n)=>{const p=((k*M.ny+n)*M.nx+m)*4;return(ly.data[p]*256+ly.data[p+1])/10-1000};return(e(i,j)*(1-f)+e(i+1,j)*f)*(1-g)+(e(i,j+1)*(1-f)+e(i+1,j+1)*f)*g};
 const capAt=(x,y)=>{const p=(cl(y/H*cp.height|0,0,cp.height-1)*cp.width+cl(x/W*cp.width|0,0,cp.width-1))*4;return[cp.data[p+2],(cp.data[p]*256+cp.data[p+1])/10-1000]};
 const surf=(x,y)=>{const p=(cl(y/H*sf.height|0,0,sf.height-1)*sf.width+cl(x/W*sf.width|0,0,sf.width-1))*4;return M.units[sf.data[p]-1]};
 const secD=(x,y)=>Math.min(...G.sec.map(({l:[a,b,c,d]})=>{const u=c-a,v=d-b,t=cl(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);return Math.hypot(x-a-t*u,y-b-t*v)}));
 const cross=(a,b,c,d,s)=>{const r=c-a,t=d-b,u=s[2]-s[0],v=s[3]-s[1],q=r*v-t*u;if(!q)return null;const f=((s[0]-a)*v-(s[1]-b)*u)/q,g=((s[0]-a)*t-(s[1]-b)*r)/q;return f>0&&f<1&&g>=0&&g<=1?f:null};
 // ends of the line through (x,y) with direction a, trimmed to the map
 const ends=(x,y,a)=>{const u=Math.cos(a),v=Math.sin(a);let lo=-1e9,hi=1e9;for(const[p,d,m]of[[x,u,W],[y,v,H]])if(Math.abs(d)>1e-9){const s=(20-p)/d,t=(m-20-p)/d;lo=Math.max(lo,Math.min(s,t));hi=Math.min(hi,Math.max(s,t))}return[x+u*lo,y+v*lo,x+u*hi,y+v*hi]};
 const cutAt=(a,b,c,d)=>{const L=Math.hypot(c-a,d-b),n=Math.max(60,Math.min(560,Math.round(L/22))),ds=L/n,X=s=>a+(c-a)*s/L,Y=s=>b+(d-b)*s/L,ux=(c-a)/L,uy=(d-b)/L,g=[],q=[];
  for(let i=0;i<=n;i++)g.push(ground(X(i*ds),Y(i*ds)));const gz=s=>{const t=cl(s/ds,0,n-1e-6),i=t|0;return g[i]+(g[i+1]-g[i])*(t-i)};
  const dk=[];for(const s of seg){const f=cross(a,b,c,d,s);if(f==null)continue;if(s[4].k=='dike'){if(DY[s[4].t]!='Tbb')dk.push({s:f*L,u:DY[s[4].t]});continue}const w=Math.hypot(s[2]-s[0],s[3]-s[1])||1;q.push({s:f*L,sn:Math.abs((ux*(s[3]-s[1])-uy*(s[2]-s[0]))/w),t:s[4].t})}
  q.sort((m,n)=>m.s-n.s);const F=[];for(const f of q){if(F.length&&f.s-F.at(-1).s<45)continue;if(f.s>30&&f.s<L-30)F.push(f)}
  // each fault block gets its own straight-line-extended layers, so nothing bends across a fault
  const B=[];for(let i=0;i<=F.length;i++){const s0=i?F[i-1].s:0,s1=i<F.length?F[i].s:L,w=s1-s0,m=Math.min(i||i<F.length?110:0,w*.35),p0=s0+(i?m:0),p1=s1-(i<F.length?m:0),c_=Math.max(2,Math.ceil((p1-p0)/60)),h=LAY5.map((_,k)=>Array.from({length:c_+1},(_,j)=>{const s=p0+(p1-p0)*j/c_;return layer(k,X(s),Y(s))}));
   if(w<700)h.forEach(r=>{const n=r.length,mx=(n-1)/2,my=r.reduce((a,b)=>a+b)/n;let u=0,v=0;r.forEach((z,j)=>{u+=(j-mx)*(z-my);v+=(j-mx)**2});r.forEach((_,j)=>r[j]=my+u/v*(j-mx))});B.push({s0,s1,at:(k,s)=>{const t=(s-p0)/(p1-p0)*c_,r=h[k];if(t<=0){const e=Math.min(3,c_),v=cl((r[e]-r[0])/((p1-p0)/c_*e),-.35,.35);return r[0]+v*Math.max(-400,s-p0)}if(t>=c_){const e=Math.min(3,c_),v=cl((r[c_]-r[c_-e])/((p1-p0)/c_*e),-.35,.35);return r[c_]+v*Math.min(400,s-p1)}const j=t|0;return r[j]+(r[j+1]-r[j])*(t-j)}})}
  F.forEach((f,i)=>{const o=LAY5.map((_,k)=>B[i+1].at(k,f.s)-B[i].at(k,f.s)).sort((a,b)=>a-b)[2];f.o=o;let dip=70,m=1800;for(const[x,y,p]of M.dips){const e=Math.hypot(x-X(f.s),y-Y(f.s));if(e<m){m=e;dip=p}}const ap=Math.max(Math.tan(.52),Math.tan(dip*Math.PI/180)*f.sn);f.k=Math.abs(o)<12?0:(o<0?1:-1)/ap;f.g=gz(f.s);f.p=[];f.pos=z=>f.s+f.k*(f.g-z)});
  // walk down, ending the smaller fault wherever two meet
  let act=F.map((f,i)=>i),blk=B.map((_,i)=>i);B.forEach(k=>{k.l=[];k.r=[]});for(let z=TOPZ;z>=BOT-20;z-=12){let go=1;while(go){go=0;for(let i=1;i<act.length;i++)if(F[act[i]].pos(z)<=F[act[i-1]].pos(z)){const e=Math.abs(F[act[i]].o)<Math.abs(F[act[i-1]].o)?i:i-1;act.splice(e,1);blk.splice(i,1);go=1;break}}
   blk.forEach((k,i)=>{B[k].l.push([i?cl(F[act[i-1]].pos(z),0,L):0,z]);B[k].r.push([i<act.length?cl(F[act[i]].pos(z),0,L):L,z])});for(const i of act)F[i].p.push([F[i].pos(z),z])}
  const top=[];for(let s=0;s<=L;s+=Math.min(40,L/40)){const u=surf(X(s),Y(s)),e=top.at(-1);if(e&&e.u==u)e.b=s+40;else top.push({u,a:s,b:s+40})}
  const caps=[];for(let i=0;i<=n;i++){const[k,z]=capAt(X(i*ds),Y(i*ds)),e=caps.at(-1);if(e&&e.k==k)e.p.push([i*ds,z]);else caps.push({k,p:[[i*ds,z]]})}
  const far=[];for(let s=0;s<L;s+=100){if(secD(X(s),Y(s))>2000){const e=far.at(-1);if(e&&e[1]>=s)e[1]=s+100;else far.push([s,s+100])}}
  const marks=G.sec.map(S=>{const f=cross(a,b,c,d,S.l);return f==null?null:[S.n,f*L]}).filter(Boolean);
  const unit=(s,z)=>{const G0=gz(s);if(z>G0)return z<G0+75?surf(X(s),Y(s)):null;const[k,cz]=capAt(X(s),Y(s));if(k&&z>cz)return CAPS[k];if(dk.some(q=>Math.abs(q.s-s)<25))return'Tcd';for(const b of B){const i=b.l.findIndex(p=>p[1]<=z);if(i<0)continue;if(s>=b.l[i][0]&&s<=b.r[i][0]){for(let j=0;j<5;j++)if(z>b.at(j,s))return LAY5[j];return'PzMz'}}return'PzMz'};
  return{a,b,c,d,L,g,ds,B,F,dk,top,caps,far,marks,unit,gz,X,Y}};
 const draw=(c,S,w,h,o)=>{const k=w/S.L,X=s=>s*k,Y=z=>h-(z-BOT)*k,key=o.his?'m':'c',u=Math.max(1,o.u||1);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.save();
  c.beginPath();c.moveTo(0,h);S.g.forEach((z,i)=>c.lineTo(X(i*S.ds),Y(z)));c.lineTo(w,h);c.clip();
  for(const b of S.B){if(!b.l.length)continue;c.save();c.beginPath();b.l.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));for(let i=b.r.length-1;i>=0;i--)c.lineTo(X(b.r[i][0])+.6,Y(b.r[i][1]));c.closePath();c.clip();c.fillStyle=U.PzMz[key];c.fillRect(0,0,w,h);
   let x0=S.L,x1=0;for(const p of b.l)x0=Math.min(x0,p[0]);for(const p of b.r)x1=Math.max(x1,p[0]);const n=Math.max(2,Math.ceil((x1-x0)/45));
   for(let j=4;j>=0;j--){const P=new Path2D;for(let i=0;i<=n;i++){const s=x0+(x1-x0)*i/n;P.lineTo(X(s),Y(b.at(j,s)))}const E=new Path2D(P);E.lineTo(X(x1),-9);E.lineTo(X(x0),-9);E.closePath();c.fillStyle=U[LAY5[j]][key];c.fill(E);c.strokeStyle='rgba(26,20,19,.75)';c.lineWidth=1.1*u;c.stroke(P)}c.restore()}
  for(const d of S.dk){c.strokeStyle=U[d.u][key];c.lineWidth=2.6*u;c.beginPath();c.moveTo(X(d.s),0);c.lineTo(X(d.s),h);c.stroke()}
  c.strokeStyle='#14100f';c.lineWidth=2.4*u;for(const f of S.F){c.beginPath();for(const p of f.p)c.lineTo(X(p[0]),Y(p[1]));c.stroke()}
  for(const q of S.caps){if(!q.k)continue;c.beginPath();for(const p of q.p)c.lineTo(X(p[0]),Y(p[1]));c.lineTo(X(q.p.at(-1)[0]),0);c.lineTo(X(q.p[0][0]),0);c.closePath();c.fillStyle=U[CAPS[q.k]][key];c.fill();c.strokeStyle='#14100f';c.lineWidth=u;c.stroke()}
  if(S.far.length){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.6*u;for(const[m,n]of S.far){c.save();c.beginPath();c.rect(X(m),0,X(n)-X(m),h);c.clip();c.beginPath();for(let x=X(m)-h;x<X(n);x+=11*u){c.moveTo(x,h);c.lineTo(x+h,0)}c.stroke();c.restore()}}
  // unit symbols where a layer is thick enough
  c.font=`600 ${12.5*u}px "Barlow Semi Condensed","Arial Narrow",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(const b of S.B){if(b.s1-b.s0<46*u/k)continue;const N=Math.max(1,Math.round((b.s1-b.s0)*k/(230*u)));for(let i=0;i<N;i++){const s=b.s0+(b.s1-b.s0)*(i+.5)/N;let t=Math.min(S.gz(s),capZ(S,s))-15;for(let j=0;j<=5;j++){const e=j<5?Math.max(BOT,b.at(j,s)):BOT,q=(t+Math.max(e,BOT))/2;if((t-e)*k>14*u){const T=j<5?LAY5[j]:'PzMz';if(S.unit(s,q)==T&&c.measureText(T=='PzMz'?'older rock':sym(T)).width<(b.s1-b.s0)*k/N*.85){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2.5*u;const n=T=='PzMz'?'older rock':sym(T);c.strokeText(n,X(s),Y(q));c.fillStyle='#1a1413';c.fillText(n,X(s),Y(q))}}t=Math.min(t,e)}}}
  c.restore();
  // ribbon: exactly what is mapped at the surface
  const lift=8*u,th=7*u;for(const t of S.top){const m=U[base(t.u||'Qac')[0]][key],m2=base(t.u||'Qac')[1];c.beginPath();const n=Math.max(1,Math.ceil((t.b-t.a)/40));for(let i=0;i<=n;i++){const s=Math.min(S.L,t.a+(t.b-t.a)*i/n);c.lineTo(X(s),Y(S.gz(s))-lift)}c.strokeStyle='#14100f';c.lineWidth=th+1.6*u;c.stroke();c.strokeStyle=m;c.lineWidth=th;c.stroke();if(m2){c.strokeStyle=U[m2][key];c.lineWidth=th*.45;c.stroke()}}
  c.beginPath();S.g.forEach((z,i)=>c.lineTo(X(i*S.ds),Y(z)));c.strokeStyle='#14100f';c.lineWidth=1.5*u;c.stroke();
  c.font=`700 ${14*u}px "Barlow Semi Condensed","Arial Narrow",sans-serif`;c.textAlign='center';c.textBaseline='middle';for(const[n,s]of S.marks){const y=Y(S.gz(s))-lift-13*u;c.fillStyle='#fff';c.strokeStyle='#14100f';c.lineWidth=u;c.beginPath();c.arc(X(s),y-3*u,9*u,0,7);c.fill();c.stroke();c.fillStyle='#14100f';c.fillText(n,X(s),y-2.4*u)}};
 const capZ=(S,s)=>{const[k,z]=capAt(S.X(s),S.Y(s));return k?z:9e3};
 return{ends,cutAt,draw,ground}}
