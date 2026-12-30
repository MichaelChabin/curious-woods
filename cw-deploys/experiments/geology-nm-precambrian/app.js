// The map. x is east, z is south, y is up; horizontal and vertical units are both kilometres.
{
const $=i=>document.getElementById(i),T=THREE,NX=1150,NY=1280,CELL=.5,FT=.3048,box=$('map');
const RAMP=[[-20000,'#061a40'],[-15000,'#0b3570'],[-10000,'#1a5fa3'],[-5000,'#4a95cc'],[0,'#c95f74'],[4000,'#e88f7c'],[8000,'#f6c39c'],[13000,'#fff0d2']],SHORE='#a9d8ee';
const fmt=n=>(n<0?'−':'')+Math.abs(Math.round(n/10)*10).toLocaleString('en-US');
const UNIT=['','granite and granitic gneiss, 1.71 to 1.65 billion years','granodiorite, diorite and gabbro, 1.78 to 1.71 billion years','pelitic schist, Paleoproterozoic','quartzite, about 1.70 to 1.67 billion years','metamorphosed sediments, Paleoproterozoic','metarhyolite and felsic schist, about 1.70 to 1.68 billion years','metamorphosed mafic volcanics, Paleoproterozoic','plutonic rock, Mesoproterozoic and Paleoproterozoic, undivided','granite, mainly 1.45 to 1.35 billion years','sedimentary rock, Mesoproterozoic'];
// name, text, lon, lat, heading, tilt, distance (km)
const TOUR=[['Sandia Mountains to Albuquerque Basin','The biggest step in the state. Broadhead puts the relief here at over 30,000 ft in less than 20 miles. The same old rock caps out near 10,300 ft in the Sandias and lies around 20,000 ft below sea level under the valley.',-106.6,35.0,35,62,210],
['Delaware Basin','The surface slides down toward the southeast corner, past −20,000 ft. The bump beside it is the Central Basin Platform.',-103.6,32.35,-25,60,330],
['San Juan Basin','A lopsided bowl, deepest near its northeast edge at about −7,800 ft. It climbs abruptly to the Nacimiento uplift on the east.',-107.3,36.3,30,58,330],
['Sangre de Cristo Mountains','Here the old rock is the scenery. Wheeler Peak, at the top of the state, is Precambrian, so this surface is simply today’s ground.',-105.5,36.2,-30,60,260],
['Valles Caldera','The surface is carried straight across the caldera, as if the volcano weren’t there. Two drill holes pin it, one inside the caldera and one just west. The rest is my guess.',-106.55,35.9,-10,55,170],
['Mogollon-Datil volcanic field','The emptiest part of the map. No contours, very few wells, and a thick volcanic pile on top. Where my surface wanted to rise above today’s ground, I held it just beneath.',-108.2,33.3,10,50,300]];
// lon, lat, kind (u uplift, b basin, t town), name, priority
const PLACES=[[-107.4,36.5,'b','San Juan Basin',9],[-104.75,36.8,'b','Raton Basin',5],[-104.93,35.98,'b','Las Vegas Basin',5],[-106.77,34.93,'b','Albuquerque Basin',10],[-106.04,35.6,'b','Española Basin',6],[-105.75,36.75,'b','San Luis Basin',5],[-103.75,35.05,'b','Tucumcari Basin',5],[-103.55,32.2,'b','Delaware Basin',10],[-106.93,33.05,'b','Jornada del Muerto Basin',5],[-106.81,32.08,'b','Mesilla Basin',6],[-106.04,33.1,'b','Tularosa Basin',7],[-107.75,34.08,'b','San Agustin Basin',5],[-103.1,36.35,'b','Dalhart Basin',4],[-105.42,36.55,'u','Wheeler Peak',9],[-105.75,35.85,'u','Sangre de Cristo Mountains',8],[-106.87,36.02,'u','Nacimiento uplift',6],[-108.25,35.22,'u','Zuni Mountains',7],[-106.45,35.21,'u','Sandia Mountains',8],[-105.6,34.55,'u','Pedernal uplift',6],[-103.95,36.6,'u','Sierra Grande uplift',5],[-106.15,36.65,'u','Tusas Mountains',6],[-103.35,35.85,'u','Bravo Dome',4],[-103.17,32.5,'u','Central Basin Platform',4],[-106.55,35.9,'u','Valles Caldera',7],[-108.3,33.4,'u','Mogollon-Datil volcanic field',6],[-106.55,32.85,'u','San Andres Mountains',5],[-105.94,35.687,'t','Santa Fe',10],[-106.65,35.084,'t','Albuquerque',9],[-105.573,36.407,'t','Taos',4],[-106.78,32.31,'t','Las Cruces',6],[-108.2,36.73,'t','Farmington',5],[-108.74,35.53,'t','Gallup',4],[-104.52,33.39,'t','Roswell',6],[-104.23,32.42,'t','Carlsbad',5],[-103.72,35.17,'t','Tucumcari',3],[-108.28,32.77,'t','Silver City',4],[-106.89,34.06,'t','Socorro',4],[-106.32,36.21,'t','Abiquiú',5]];
// lon/lat to map kilometres: UTM zone 13 on GRS80
const utm=(lo,la)=>{const r=Math.PI/180,a=6378137,e=.00669438,p=la*r,l=(lo+105)*r,s=Math.sin(p),c=Math.cos(p),t=(s/c)**2,n=a/Math.sqrt(1-e*s*s),C=e/(1-e)*c*c,A=l*c,
 M=a*((1-e/4-3*e*e/64-5*e**3/256)*p-(3*e/8+3*e*e/32+45*e**3/1024)*Math.sin(2*p)+(15*e*e/256+45*e**3/1024)*Math.sin(4*p)-35*e**3/3072*Math.sin(6*p));
 return[(5e5+.9996*n*(A+(1-t+C)*A**3/6+(5-18*t+t*t+72*C)*A**5/120)-115000)/1000,(4105000-.9996*(M+n*Math.tan(p)*(A*A/2+(5-t+9*C+4*C*C)*A**4/24+(61-58*t+t*t)*A**6/720)))/1000]};
const pic=async u=>{const i=new Image;i.src=u;await i.decode();const c=document.createElement('canvas');c.width=NX;c.height=NY;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,NX,NY).data};
const HEAD=`precision highp float;uniform sampler2D D;uniform float ex,cut,showG,showI,showC;uniform vec3 c0,c1,c2,c3,c4,c5,c6,c7,c8;
const vec2 N=vec2(1150.,1280.);
vec4 at(vec2 g){return texture2D(D,(clamp(floor(g),vec2(0.),N-1.)+.5)/N);}
vec2 bil(vec2 k){vec2 g=k/.5-.5,f=fract(g);g=floor(g);return mix(mix(at(g).xy,at(g+vec2(1,0)).xy,f.x),mix(at(g+vec2(0,1)).xy,at(g+vec2(1,1)).xy,f.x),f.y);}
float top(vec2 h){return max(h.x,h.y-cut);}
vec3 ramp(float f){vec3 c=mix(c0,c1,clamp((f+20000.)/5000.,0.,1.));c=mix(c,c2,clamp((f+15000.)/5000.,0.,1.));c=mix(c,c3,clamp((f+10000.)/5000.,0.,1.));c=mix(c,c8,clamp((f+5000.)/5000.,0.,1.));if(f<0.)return c;c=mix(c4,c5,clamp(f/4000.,0.,1.));c=mix(c,c6,clamp((f-4000.)/4000.,0.,1.));return mix(c,c7,clamp((f-8000.)/5000.,0.,1.));}
`;
const VS=HEAD+`varying vec2 k;void main(){k=position.xz;vec2 h=bil(k);gl_Position=projectionMatrix*modelViewMatrix*vec4(k.x,top(h)*ex,k.y,1.);}`;
const FS=HEAD+`varying vec2 k;
float ln(float f,float step,float w){float q=f/step,d=abs(fract(q-.5)-.5)/max(fwidth(q),1e-5);return(1.-smoothstep(w-.5,w+.5,d))*(1.-smoothstep(.25,.6,fwidth(q)));}
void main(){vec4 m=at(k/.5);if(m.z<.5)discard;vec2 h=bil(k);float z=top(h),e=.4,sx=max(ex,4.);
 float dx=top(bil(k+vec2(e,0.)))-top(bil(k-vec2(e,0.))),dy=top(bil(k+vec2(0.,e)))-top(bil(k-vec2(0.,e)));
 vec3 n=normalize(vec3(-dx*sx,2.*e,-dy*sx));float s=dot(n,normalize(vec3(-.55,.75,-.45))),li=clamp(.42+.78*s,.22,1.25);
 float f=h.x/.0003048,unit=mod(m.w,128.);bool intr=m.w>127.5,bare=h.y-cut<=h.x+.012;vec3 c;
 if(bare){c=ramp(f);
  if(showG>.5&&m.z>3.5){c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),.65);vec2 q=k/6.;float d=abs(fract(q.x+q.y)-.5);c=mix(c,vec3(.93,.91,.92),(1.-smoothstep(.12,.18,d))*.45);}
  c*=li;
  float wall=1.-smoothstep(.22,.42,length(vec2(dx,dy)));if(showC>.5){c=mix(c,vec3(.10,.04,.12),.5*wall*ln(f,1000.,.6));c=mix(c,vec3(.10,.04,.12),.85*wall*ln(f,5000.,1.1));float a=abs(f)/max(fwidth(f),1e-5);c=mix(c,vec3(1.),wall*(1.-smoothstep(1.,1.9,a)));}
 }else{c=mix(vec3(.60,.60,.43),vec3(.86,.83,.70),clamp((z-.9)/2.2,0.,1.))*li;}
 if(showI>.5&&intr&&bare){vec2 q=fract(k/3.)-.5;float fw=length(fwidth(k/3.));c=mix(c,vec3(.10,.04,.12),mix(1.-smoothstep(.2,.2+max(fw,.02),length(q)),.35,smoothstep(.25,.5,fw)));}
 gl_FragColor=vec4(c,1.);}`;
// side walls: what's left of the cover in khaki, old rock below it
const WV=HEAD+`attribute float t;varying vec2 k;varying float y;void main(){k=position.xz;float a=top(bil(k));y=mix(-8.2,a,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(k.x,y*ex,k.y,1.);}`;
const WF=HEAD+`varying vec2 k;varying float y;void main(){float p=bil(k).x;vec3 c=y>p?vec3(.70,.66,.50):vec3(.36,.24,.33);if(y>p&&fract(y*1.6)<.12)c*=.88;gl_FragColor=vec4(c,1.);}`;

(async()=>{try{
 const[a,b,L]=await Promise.all([pic('geology-nm-precambrian/precambrian.png'),pic('geology-nm-precambrian/ground.png'),fetch('geology-nm-precambrian/lines.json').then(r=>r.json())]);
 const n=NX*NY,D=new Float32Array(n*4);for(let i=0;i<n;i++){const j=i*4;D[j]=((a[j]<<8|a[j+1])/4-10000)/1000;D[j+1]=((b[j]<<8|b[j+1])/4-10000)/1000;D[j+2]=Math.round(a[j+2]/16);D[j+3]=b[j+2]}
 const cell=(x,z)=>(Math.min(NY-1,Math.max(0,Math.floor(z/CELL)))*NX+Math.min(NX-1,Math.max(0,Math.floor(x/CELL))))*4;
 const bil=(x,z,q)=>{const u=x/CELL-.5,v=z/CELL-.5,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,h=(m,o)=>D[cell((m+.5)*CELL,(o+.5)*CELL)+q];return(h(i,j)*(1-f)+h(i+1,j)*f)*(1-g)+(h(i,j+1)*(1-f)+h(i+1,j+1)*f)*g};
 const tex=new T.DataTexture(D,NX,NY,T.RGBAFormat,T.FloatType);tex.magFilter=tex.minFilter=T.NearestFilter;tex.needsUpdate=true;
 const U={D:{value:tex},ex:{value:5},cut:{value:12},showG:{value:1},showI:{value:1},showC:{value:1}};RAMP.forEach((r,i)=>U['c'+i]={value:new T.Color(r[1])});U.c8={value:new T.Color(SHORE)};
 const top=(x,z)=>Math.max(bil(x,z,0),bil(x,z,1)-U.cut.value);
 const r=new T.WebGLRenderer({antialias:true}),sc=new T.Scene,cam=new T.PerspectiveCamera(32,1,2,6000);r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setClearColor('#dfe6e6');box.prepend(r.domElement);
 const st=Math.min(screen.width,screen.height)<700?1:.5,w=NX*CELL/st-1,h=NY*CELL/st-1,pos=new Float32Array((w+1)*(h+1)*3),ix=new Uint32Array(w*h*6);let c=0;for(let j=0,p=0;j<=h;j++)for(let i=0;i<=w;i++){pos[p++]=i*st+.25;pos[p++]=0;pos[p++]=j*st+.25}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let any=0;for(const[p,q]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]])any|=D[cell((i+p)*st,(j+q)*st)+2];if(!any)continue;const o=j*(w+1)+i;ix[c++]=o;ix[c++]=o+w+1;ix[c++]=o+1;ix[c++]=o+1;ix[c++]=o+w+1;ix[c++]=o+w+2}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(new T.BufferAttribute(ix.subarray(0,c),1));
 const add=(g,v,f)=>{const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:v,fragmentShader:f,side:T.DoubleSide}));m.frustumCulled=false;sc.add(m);return m};add(g,VS,FS);
 const wp=[],wt=[],wi=[];L.ring.forEach(([x,z],i)=>{wp.push(x/1000,0,z/1000,x/1000,0,z/1000);wt.push(0,1);if(i){const o=i*2;wi.push(o-2,o-1,o,o,o-1,o+1)}});
 const wg=new T.BufferGeometry;wg.setAttribute('position',new T.Float32BufferAttribute(wp,3));wg.setAttribute('t',new T.Float32BufferAttribute(wt,1));wg.setIndex(wi);add(wg,WV,WF);
 // wells ride on the surface
 const W=L.wells.map(q=>({x:q[0]/1000,z:q[1]/1000,v:q[2],k:q[3],n:q[4],off:q[5]})),pg=new T.BufferGeometry;pg.setAttribute('position',new T.Float32BufferAttribute(W.flatMap(q=>[q.x,0,q.z]),3));pg.setAttribute('t',new T.Float32BufferAttribute(W.map(q=>q.off?3:q.k),1));
 const pr=r.getPixelRatio(),pts=new T.Points(pg,new T.ShaderMaterial({uniforms:U,vertexShader:HEAD+`attribute float t;varying float q;void main(){q=t;vec4 p=modelViewMatrix*vec4(position.x,top(bil(position.xz))*ex+1.2,position.z,1.);gl_Position=projectionMatrix*p;gl_PointSize=${(7*pr).toFixed(1)};}`,fragmentShader:`precision highp float;varying float q;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;vec3 c=q<.5?vec3(.05,.35,.38):q<2.5?vec3(1.):vec3(.85,.1,.1);gl_FragColor=vec4(d>.33?vec3(.05,.12,.14):c,1.);}`}));pts.visible=false;pts.frustumCulled=false;sc.add(pts);
 const ctl=new T.OrbitControls(cam,r.domElement);ctl.maxPolarAngle=1.5;ctl.minDistance=40;ctl.maxDistance=2600;ctl.enableDamping=false;ctl.screenSpacePanning=false;
 const labs=PLACES.map(([lo,la,k,n,p])=>{const[x,z]=utm(lo,la),e=document.createElement('span');e.className=k;e.textContent=n;$('labs').append(e);return{x,z,e,p,k,w:0}}).sort((a,b)=>b.p-a.p);
 const pin=document.createElement('div');pin.id='pin';box.append(pin);let P=null,labOn=true,cw=1,ch=1,q=0;const v=new T.Vector3;
 const scr=(x,z)=>{v.set(x,top(x,z)*U.ex.value,z).project(cam);return[(v.x+1)/2*cw,(1-v.y)/2*ch]};
 const draw=()=>{q=0;r.render(sc,cam);const used=[];for(const l of labs){let s=scr(l.x,l.z),on=labOn;const W=l.w||=l.e.offsetWidth,X=l.k=='t'?s[0]-3:s[0]-W/2,Y=s[1]-9;if(X<4||Y<4||X+W>cw-4||Y>ch-20)on=false;if(on&&used.some(u=>X<u[0]+u[2]+5&&X+W+5>u[0]&&Math.abs(Y-u[1])<18))on=false;if(on)used.push([X,Y,W]);l.e.style.visibility=on?'':'hidden';l.e.style.transform=`translate(${X}px,${Y}px)`}
  if(P){const s=scr(P.x,P.z);pin.style.display='block';pin.style.transform=`translate(${s[0]}px,${s[1]}px)`}};
 const go=()=>{q||=requestAnimationFrame(draw)};ctl.addEventListener('change',go);
 const size=()=>{cw=box.clientWidth;ch=box.clientHeight;r.setSize(cw,ch);cam.aspect=cw/ch;cam.updateProjectionMatrix();go()};const ro=new ResizeObserver(size);ro.observe(box);size();
 const C=[285,320];let fly=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 // look at (x,z) from a compass heading (degrees, the way you look), tilt from overhead, distance
 const view=(x,z,head,tilt,d,now)=>{const t=tilt*Math.PI/180,a=head*Math.PI/180,y=top(x,z)*U.ex.value,to=new T.Vector3(x,y,z),p=new T.Vector3(x-Math.sin(a)*Math.sin(t)*d,y+Math.cos(t)*d,z+Math.cos(a)*Math.sin(t)*d);cancelAnimationFrame(fly);
  if(now||calm){ctl.target.copy(to);cam.position.copy(p);ctl.update();go();return}const f0=ctl.target.clone(),p0=cam.position.clone(),t0=performance.now();const s=n=>{let k=Math.min(1,(n-t0)/1100);const e=k*k*(3-2*k);ctl.target.lerpVectors(f0,to,e);cam.position.lerpVectors(p0,p,e);ctl.update();go();if(k<1)fly=requestAnimationFrame(s)};fly=requestAnimationFrame(s)};
 ctl.addEventListener('start',()=>cancelAnimationFrame(fly));
 const far=()=>Math.max(1080,1180/Math.max(.35,cam.aspect));
 const info=(x,z)=>{const j=cell(x,z);if(!D[j+2])return;P={x,z};const pc=bil(x,z,0)/.0003048,gr=bil(x,z,1)/.0003048,k=D[j+2],un=D[j+3]%128,dep=Math.max(0,gr-pc);let best=null,bd=1e9;for(const s of W){if(s.k||s.off)continue;const d=Math.hypot(s.x-x,s.z-z);if(d<bd){bd=d;best=s}}
  const near=bd*.621371,wl=`${best.n}, ${near<1?'under a mile':Math.round(near)+(Math.round(near)==1?' mile':' miles')} away, reached it at ${fmt(best.v)} ft.`,box=$('info');box.textContent='';const el=(t,s,p=box)=>{const e=document.createElement(t);e.textContent=s;p.append(e);return e};
  if(k==1){el('h3','Precambrian rock at the surface');const d=el('dl','');el('dt','Height',d);el('dd',fmt(gr)+' ft',d);el('p',UNIT[un]?UNIT[un][0].toUpperCase()+UNIT[un].slice(1)+', on the 2003 state map.':'')}
  else{el('h3',pc<0?'Below sea level here':'Buried here');const d=el('dl','');for(const[s,t]of[['Precambrian surface',fmt(pc)+' ft'],['Ground today',fmt(gr)+' ft'],['Rock removed',fmt(dep)+' ft']]){el('dt',s,d);el('dd',t,d)}
   el('p',k==2?'Drilled nearby. '+wl:k==3?'Broadhead’s interpretation. Nearest well to Precambrian rock: '+wl:'A guess. Nearest well to Precambrian rock: '+wl)}
  if(pc<-20000)el('p','This is below Broadhead’s deepest contour, −20,000 ft, so the number is extrapolated.');
  if(D[j+3]>127)el('p','Younger magma came through here, so some of the old rock is missing.');go()};
 // tap: march along the ray until it goes under the surface
 const pick=e=>{const b=r.domElement.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;if(pts.visible){let m=null,md=9;for(const s of W){const t=scr(s.x,s.z),d=Math.hypot(t[0]-X,t[1]-Y);if(d<md){md=d;m=s}}if(m){info(m.x,m.z);const p=document.createElement('p');p.textContent=`Well: ${m.n}. `+(m.off?`Table says ${fmt(m.v)} ft; left out, because its numbers don't agree.`:m.k==2?`Stopped at ${fmt(m.v)} ft without reaching Precambrian rock.`:m.k==1?`Estimated at ${fmt(m.v)} ft.`:`Reached it at ${fmt(m.v)} ft.`);$('info').append(p);return}}
  const o=cam.position.clone(),d=new T.Vector3(X/b.width*2-1,1-Y/b.height*2,.5).unproject(cam).sub(o).normalize();if(d.y>=-.001)return;const E=U.ex.value;let t=Math.max(0,(4.2*E-o.y)/d.y);const end=(-8.2*E-o.y)/d.y,s=Math.max(.15,(end-t)/3000);for(;t<end;t+=s){const x=o.x+d.x*t,z=o.z+d.z*t;if(x<0||z<0||x>575||z>640||!D[cell(x,z)+2])continue;if(o.y+d.y*t<=top(x,z)*E){info(x,z);return}}};
 let dn=null;r.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);r.domElement.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<5)pick(e);dn=null});
 const strip=()=>{const s=+$('strip').value/100;U.cut.value=s*s*9;$('so').textContent=s==1?'All of it':s==0?'None':`Top ${fmt(U.cut.value/.0003048)} ft`;go()},ex=()=>{const e=+$('ex').value,o=U.ex.value,k=ctl.target;const y=top(k.x,k.z)*(e-o);U.ex.value=e;k.y+=y;cam.position.y+=y;$('eo').textContent=e==1?'True scale':e+'×';ctl.update();go()};
 $('strip').oninput=strip;$('ex').oninput=ex;
 const btn=(p,s,f)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>f(b);$(p).append(b);return b};
 btn('views','From above',()=>view(...C,0,1,far()*1.13));btn('views','Tilted',()=>view(...C,-6,44,far()));let run=0;
 btn('views','Strip it again',()=>{cancelAnimationFrame(run);const t0=performance.now(),s=n=>{const k=Math.min(1,Math.max(0,(n-t0-500)/5000));$('strip').value=k*100;strip();if(k<1)run=requestAnimationFrame(s)};if(calm){$('strip').value=100;strip()}else run=requestAnimationFrame(s)});$('strip').addEventListener('pointerdown',()=>cancelAnimationFrame(run));
 const tog=(s,on,f)=>{const b=btn('lay',s,b=>{on=!on;b.setAttribute('aria-pressed',on);f(on);go()});b.setAttribute('aria-pressed',on)};
 tog('Contour lines',true,o=>U.showC.value=+o);tog('Names',true,o=>labOn=o);tog('Wells',false,o=>pts.visible=o);tog('Guesses',true,o=>U.showG.value=+o);tog('Younger magma',true,o=>U.showI.value=+o);
 const lo=-20000,hi=13000,pc=f=>(f-lo)/(hi-lo)*100;$('ramp').style.background=`linear-gradient(90deg,${RAMP.map(q=>(q[0]?'':SHORE+' '+pc(0)+'%,')+q[1]+' '+pc(q[0])+'%').join()})`;$('tick').innerHTML=[-20000,-10000,0,5000,13000].map(f=>`<span style="left:${pc(f)}%">${fmt(f)}</span>`).join('');
 TOUR.forEach(([n,s,lo,la,h,t,d])=>{const e=document.createElement('div');e.innerHTML=`<h3>${n}</h3><p>${s}</p>`;const b=document.createElement('button');b.textContent='Go there';b.onclick=()=>{$('strip').value=100;strip();const[x,z]=utm(lo,la);view(x,z,h,t,d);info(x,z);box.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})};e.append(b);$('tour').append(e)});
 box.addEventListener('keydown',e=>{if(e.target!=box)return;const o=cam.position.clone().sub(ctl.target),s=new T.Spherical().setFromVector3(o),k=e.key;if(k=='ArrowLeft')s.theta-=.1;else if(k=='ArrowRight')s.theta+=.1;else if(k=='ArrowUp')s.phi=Math.max(.02,s.phi-.08);else if(k=='ArrowDown')s.phi=Math.min(1.5,s.phi+.08);else if(k=='+'||k=='=')s.radius*=.88;else if(k=='-')s.radius/=.88;else return;e.preventDefault();cam.position.setFromSpherical(s).add(ctl.target);ctl.update();go()});
 strip();U.ex.value=5;$('eo').textContent='5×';view(...C,-6,44,far(),1);{const[x,z]=utm(-106.766,34.93);info(x,z)}$('load').remove();document.fonts?.ready.then(()=>{labs.forEach(l=>l.w=0);go()});window.dbg={view,info,utm,U,go,D,cell,bil};
}catch(e){console.error(e);$('load').textContent='The map did not load. It needs WebGL and a connection. Reload to try again.'}})();
}
