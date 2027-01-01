{
const $=i=>document.getElementById(i),W=447000,N=5428000,CX=463000,CY=5410000,GW=1600,GH=1800,SX=32000,SY=36000,BASE=-450;
const stage=$('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let H,ID,ex=1,L=0,dirty=true,cut=0,hi=-1,rock=1,flow=0;
const U={L:{value:0},rock:{value:1},cut:{value:0},hi:{value:-1},ex:{value:1},tr:{value:null},tb:{value:null},th:{value:null},tu:{value:null},ts:{value:null}};
const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(s);i.src='salt-spring-island/'+s});
const px=i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height).data};
// height by UTM, bilinear, metres
const hgt=(e,n)=>{let x=(e-W)/20-.5,y=(N-n)/20-.5;x=Math.max(0,Math.min(GW-1.001,x));y=Math.max(0,Math.min(GH-1.001,y));const i=x|0,j=y|0,a=x-i,b=y-j,k=j*GW+i;return(H[k]*(1-a)+H[k+1]*a)*(1-b)+(H[k+GW]*(1-a)+H[k+GW+1]*a)*b};
const unit=(e,n)=>{const i=(e-W)/20|0,j=(N-n)/20|0;return i<0||j<0||i>=GW||j>=GH?0:ID[j*GW+i]};
const inBox=(e,n)=>e>W&&e<W+SX&&n<N&&n>N-SY;
const ll=(e,n)=>{const X=(e-CX)/1e3,Y=(n-CY)/1e3,f=c=>c[0]+c[1]*X+c[2]*Y+c[3]*X*Y+c[4]*X*X+c[5]*Y*Y,d=(v,a,b)=>{const s=v<0?b:a;v=Math.abs(v);return Math.floor(v)+'° '+((v%1)*60).toFixed(2)+'′ '+s};return d(f(LAT),'N','S')+', '+d(f(LON),'E','W')};
Promise.all(['height.png','units.png','rock.jpg','bare.jpg','section.png'].map(img)).then(start).catch(e=>{$('load').textContent='Part of the model did not load. Try refreshing the page.';console.error(e)});
function start([ih,iu,ir,ib,is]){
 const a=px(ih);H=new Float32Array(GW*GH);for(let k=0;k<H.length;k++)H[k]=(a[k*4]*256+a[k*4+1])/4-400;
 const b=px(iu);ID=new Uint8Array(GW*GH);for(let k=0;k<ID.length;k++)ID[k]=b[k*4];
 const R=new THREE.WebGLRenderer({antialias:true,alpha:true,logarithmicDepthBuffer:false});R.setPixelRatio(Math.min(devicePixelRatio,2));stage.prepend(R.domElement);
 const tex=i=>{const t=new THREE.Texture(i);t.anisotropy=R.capabilities.getMaxAnisotropy();t.needsUpdate=true;return t};
 U.tr.value=tex(ir);U.tb.value=tex(ib);U.ts.value=tex(is);
 const hf=new Uint16Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)hf[(GH-1-j)*GW+i]=THREE.DataUtils.toHalfFloat(H[j*GW+i]);
 const t=new THREE.DataTexture(hf,GW,GH,THREE.RedFormat,THREE.HalfFloatType);t.internalFormat='R16F';t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;U.th.value=t;
 const cl=new Uint8Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const u=ID[j*GW+i];cl[(GH-1-j)*GW+i]=u?UNITS[u-1][1]+1:0}
 const tu=new THREE.DataTexture(cl,GW,GH,THREE.RedFormat,THREE.UnsignedByteType);tu.internalFormat='R8';tu.unpackAlignment=1;tu.needsUpdate=true;U.tu.value=tu;
 const scene=new THREE.Scene,G=new THREE.Group;scene.add(G);
 const cam=new THREE.PerspectiveCamera(36,1,200,200000),C=new THREE.OrbitControls(cam,R.domElement);
 C.maxPolarAngle=1.5;C.minDistance=900;C.maxDistance=90000;C.addEventListener('change',()=>dirty=true);
 // the cut runs along Greenwood's line A-A'; the south-east side is taken away
 const A=SEC[0],B=SEC[1],dl=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/dl,uy=(B[1]-A[1])/dl;
 const side=(e,n)=>(e-A[0])*uy-(n-A[1])*ux; // >0 = south-east
 const common=`uniform float L,rock,cut,hi;uniform sampler2D tr,tb,th,tu,ts;varying vec3 p;
 bool gone(){return cut>.5&&(p.x-(${(A[0]-CX).toFixed(1)}))*${uy.toFixed(6)}-(-p.z-(${(A[1]-CY).toFixed(1)}))*${ux.toFixed(6)}>0.;}
 vec3 wet(vec3 c,float d){float k=1.-exp(-d/22.);return mix(c,mix(vec3(.16,.50,.58),vec3(.035,.20,.29),1.-exp(-d/110.)),.42+.5*k);}`;
 const mat=(v,f,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:v,fragmentShader:common+f,side:THREE.DoubleSide},o));
 const small=Math.min(innerWidth,innerHeight)<600,st=small?3:2,nx=Math.floor(GW/st),ny=Math.floor(GH/st);
 {const P=new Float32Array((nx+1)*(ny+1)*3),I=new Uint32Array(nx*ny*6);let q=0;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const e=W+SX*i/nx,n=N-SY*j/ny;P[q++]=e-CX;P[q++]=hgt(e,n);P[q++]=CY-n}q=0;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I[q++]=k;I[q++]=k+nx+1;I[q++]=k+1;I[q++]=k+1;I[q++]=k+nx+1;I[q++]=k+nx+2}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(I,1));
  const m=new THREE.Mesh(g,mat('varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',`
  void main(){if(gone())discard;vec2 u=vec2(p.x/${SX}.+.5,.5-p.z/${SY}.);float h=texture2D(th,u).r;
  vec3 r=texture2D(tr,u).rgb,b=texture2D(tb,u).rgb;vec3 c=mix(b,r,rock);
  float id=floor(texture2D(tu,u).r*255.+.5);
  if(hi>=0.&&h>0.&&abs(id-1.-hi)>.5)c=mix(vec3(dot(c,vec3(.33))),vec3(.9),.55);
  float d=L-h;if(d>0.)c=wet(c,d);
  float w=fwidth(h)*1.2+.15;if(abs(L)>.5)c=mix(c,vec3(1.),.8*(1.-smoothstep(0.,w,abs(d))));
  gl_FragColor=vec4(c,1.);}`));m.frustumCulled=false;G.add(m)}
 // walls: rock from the base to the ground, water from the ground to the sea surface
 const wall=(pts,base,c)=>{const P=[],T=[],I=[];pts.forEach(([e,n],i)=>{const h=hgt(e,n);for(const k of[0,1,2]){P.push(e-CX,k?h:base,CY-n);T.push(k)}if(i){const a=i*3-3,b=i*3;I.push(a,b,a+1,a+1,b,b+1,a+1,b+1,a+2,a+2,b+1,b+2)}});
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('k',new THREE.Float32BufferAttribute(T,1));g.setIndex(I);
  const m=new THREE.Mesh(g,mat('uniform float L;attribute float k;varying vec3 p;varying float q;void main(){p=position;q=k;vec3 v=position;if(k>1.5)v.y=max(v.y,L);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}',
  `varying float q;void main(){${c?'':'if(gone())discard;'}gl_FragColor=q>1.001?vec4(.10,.36,.44,1.):vec4(mix(vec3(.23,.25,.27),vec3(.40,.41,.40),smoothstep(${BASE}.,0.,p.y)),1.);}`));m.frustumCulled=false;G.add(m);return m};
 const run=(a,b,n)=>Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
 const e1=W+.01,e2=W+SX-.01,n1=N-.01,n2=N-SY+.01;wall([...run([e1,n1],[e2,n1],400),...run([e2,n1],[e2,n2],450),...run([e2,n2],[e1,n2],400),...run([e1,n2],[e1,n1],450)],BASE);
 const hit=s=>{let t=0;while(inBox(A[0]+ux*(t+s*20),A[1]+uy*(t+s*20)))t+=s*20;return t};
 const t0=hit(-1),t1=hit(1),at=t=>[A[0]+ux*t,A[1]+uy*t];
 const cw=new THREE.Group;cw.visible=false;G.add(cw);cw.add(wall(run(at(t0),at(0),200),BASE,1),wall(run(at(dl),at(t1),200),BASE,1));
 {const w=wall(run(at(0),at(dl),800),-1497,1);w.position.set(-uy*8,0,-ux*8);cw.add(w);
  const g=new THREE.BufferGeometry,v=(t,y)=>[at(t)[0]-CX,y,CY-at(t)[1]];
  const P=[],T=[],I=[],n=800;for(let i=0;i<=n;i++){const t=dl*i/n,h=hgt(...at(t));P.push(...v(t,-1496),...v(t,1049.5));T.push(i/n,h,i/n,h);if(i){const a=i*2-2;I.push(a,a+2,a+1,a+1,a+2,a+3)}}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('q',new THREE.Float32BufferAttribute(T,2));g.setIndex(I);
  const m=new THREE.Mesh(g,mat('attribute vec2 q;varying vec2 o;varying vec3 p;void main(){p=position;o=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  `varying vec2 o;void main(){vec4 c=texture2D(ts,vec2(o.x,(p.y+1496.)/2545.5));float d=dot(c.rgb,vec3(.33));if(p.y>o.y){if(c.a<.5||d>.35||p.y<max(o.y,0.)+30.)discard;c=vec4(.1,.1,.12,1.);}else if(c.a<.5)discard;gl_FragColor=vec4(c.rgb,1.);}`));m.frustumCulled=false;m.position.set(uy*4,0,ux*4);cw.add(m)}
 // camera
 const vec=(e,n,y)=>new THREE.Vector3(e-CX,y*ex,CY-n);let fly=null;
 const go=(p,ms=1400)=>{const T=vec(p.at[0],p.at[1],p.y===undefined?Math.max(0,hgt(...p.at))*.5:p.y),z=p.d*(cam.aspect<1?1.25/Math.max(cam.aspect,.6):1.0),a=p.az*Math.PI/180,l=p.el*Math.PI/180;
  const to=new THREE.Vector3(Math.sin(a)*Math.cos(l),Math.sin(l),-Math.cos(a)*Math.cos(l)).multiplyScalar(z).add(T);
  if(calm||!ms){C.target.copy(T);cam.position.copy(to);C.update();dirty=true;return}
  fly={t:performance.now(),ms,a:cam.position.clone(),b:to,c:C.target.clone(),d:T}};
 const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true};const ro=new ResizeObserver(size);ro.observe(stage);size();
 const HOME={at:[464500,5409300],d:39000,az:196,el:44,y:0};go(HOME,0);
 // sea level
 const lev=$('lev');let tide=null;
 const show=()=>{U.L.value=L;lev.value=L;$('levo').textContent=Math.abs(L)<.5?'Today':L<=-305?'Drained':(L>0?'+':'−')+Math.abs(Math.round(L))+' m';dirty=true};
 const sea=(to,ms=2200)=>{if(calm||!ms){L=to;tide=null;show()}else tide={t:performance.now(),ms,a:L,b:to}};
 lev.oninput=()=>{tide=null;L=+lev.value;show()};$('bfull').onclick=()=>sea(0);$('bdrain').onclick=()=>sea(-310,3500);
 const tog=(b,v)=>$(b).setAttribute('aria-pressed',v);
 $('brock').onclick=()=>{rock=1-rock;U.rock.value=rock;tog('brock',!!rock);dirty=true};
 const setCut=v=>{cut=v;U.cut.value=v;cw.visible=!!v;tog('bcut',!!v);dirty=true};
 $('bcut').onclick=()=>{setCut(1-cut);if(cut)go({at:[462300,5407600],d:24000,az:118,el:21,y:700});else go(HOME)};
 $('bex').onclick=()=>{const k=ex;ex=3-ex;G.scale.y=ex;cam.position.y*=1;C.target.y*=ex/k;C.update();tog('bex',ex>1);$('exn').textContent=ex>1?'Heights and depths are doubled.':'Drawn to true scale: one metre up is one metre across.';dirty=true};
 $('north').onclick=()=>{const d=cam.position.clone().sub(C.target),r=Math.hypot(d.x,d.z);cam.position.set(C.target.x,cam.position.y,C.target.z+r);C.update();dirty=true};
 // labels
 const labs=PLACES.map(([n,e,m,w])=>{const d=document.createElement('div');d.className='lab'+(w===2?' big':w?' w':'');d.textContent=n;$('labs').append(d);return{d,e,m,w}});
 const dotG=new THREE.BufferGeometry;dotG.setAttribute('position',new THREE.Float32BufferAttribute(FLOWERS.flatMap(([e,n])=>[e-CX,hgt(e,n)+25,CY-n]),3));
 const cv=document.createElement('canvas');cv.width=cv.height=64;{const x=cv.getContext('2d');x.fillStyle='#fff';for(let k=0;k<7;k++){x.beginPath();x.arc(32+17*Math.cos(k*.8976),32+17*Math.sin(k*.8976),11,0,7);x.fill()}x.fillStyle='#b3125f';x.beginPath();x.arc(32,32,9,0,7);x.fill()}
 const dots=new THREE.Points(dotG,new THREE.PointsMaterial({size:small?15:18,sizeAttenuation:false,map:new THREE.CanvasTexture(cv),transparent:true,alphaTest:.4,depthTest:false}));dots.visible=false;dots.frustumCulled=false;dots.material.size*=R.getPixelRatio();G.add(dots);
 const line=new THREE.Line(new THREE.BufferGeometry,new THREE.LineBasicMaterial({color:0xff2f92,depthTest:false}));line.frustumCulled=false;line.visible=false;line.renderOrder=5;G.add(line);
 const v3=new THREE.Vector3;
 const place=()=>{const w=stage.clientWidth,h=stage.clientHeight,used=[];for(const o of labs){const y=Math.max(hgt(o.e,o.m),o.w===1?L:0);v3.set(o.e-CX,(y+20)*ex,CY-o.m).project(cam);const x=(v3.x+1)/2*w,q=(1-v3.y)/2*h,W2=o.d.offsetWidth/2||40;
  let ok=v3.z<1&&x>W2&&x<w-W2&&q>14&&q<h-10&&!(cut&&side(o.e,o.m)>0)&&!used.some(u=>Math.abs(u[0]-x)<u[2]+W2+4&&Math.abs(u[1]-q)<19);o.d.style.visibility=ok?'visible':'hidden';if(ok){used.push([x,q,W2]);o.x=x;o.q=q;o.W2=W2;o.d.style.transform=`translate(${x}px,${q}px) translate(-50%,-50%)`}}
  const a=Math.atan2(cam.position.x-C.target.x,cam.position.z-C.target.z);$('north').style.transform=`rotate(${a}rad)`};
 // label ink: black over light ground, white over dark, read from the picture just drawn
 const gl=R.getContext(),lin=Float32Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});let inked=0,stale=false;
 const ink=()=>{const r=R.getPixelRatio(),h=R.domElement.height,w=R.domElement.width,sky=matchMedia('(prefers-color-scheme:dark)').matches&&document.documentElement.dataset.theme!=='light'||document.documentElement.dataset.theme==='dark'?.02:.7;
  for(const o of labs){if(o.d.style.visibility!=='visible')continue;const x=Math.max(0,Math.round((o.x-o.W2)*r)),n=Math.min(w-x,Math.round(o.W2*2*r)),b=new Uint8Array(n*4),a=[];if(n<1)continue;
   for(const k of[-4,3]){gl.readPixels(x,Math.round(h-(o.q+k)*r),n,1,gl.RGBA,gl.UNSIGNED_BYTE,b);for(let i=0;i<b.length;i+=12)a.push(b[i+3]<128?sky:.2126*lin[b[i]]+.7152*lin[b[i+1]]+.0722*lin[b[i+2]])}
   a.sort((p,q)=>p-q);const B=(a[a.length*.15|0]+.05)/.05,V=1.05/(a[a.length*.85|0]+.05)*(o.w===1&&L>hgt(o.e,o.m)?2.2:1),c=o.c==='#fff'?(B>V*1.2?'#000':'#fff'):(V>B*1.2?'#fff':'#000');if(c!==o.c)o.d.style.color=o.c=c}};
 // profiles, true scale unless too flat to read
 const prof=(c,a,b,ship)=>{const w=c.clientWidth||320,D=Math.hypot(b[0]-a[0],b[1]-a[1]),n=w*2|0,p=[];for(let i=0;i<=n;i++){const e=a[0]+(b[0]-a[0])*i/n,m=a[1]+(b[1]-a[1])*i/n;p.push([hgt(e,m),unit(e,m)])}
  let lo=Math.min(0,...p.map(q=>q[0]))-25,top=Math.max(40,...p.map(q=>q[0]))+25,s=w/D,ve=1;while(!ship&&(top-lo)*s*ve<70&&ve<20)ve++;
  const h=(top-lo)*s*ve,pr=Math.min(devicePixelRatio,2);c.width=w*pr;c.height=(h+20)*pr;c.style.height=h+20+'px';const x=c.getContext('2d');x.scale(pr,pr);x.fillStyle='#e6f1f2';x.fillRect(0,0,w,h);const Y=z=>(top-z)*s*ve;
  x.fillStyle='#2f8399';x.fillRect(0,Y(0),w,h-Y(0));
  if(ship){let k=0;p.forEach((q,i)=>{if(q[0]<p[k][0])k=i});const X=k/2,bw=32*s,y0=Y(p[k][0]),y1=Y(p[k][0]+225);x.fillStyle='#14161a';x.beginPath();x.moveTo(X-bw/2-.5,y0);x.lineTo(X-bw/2-.5,y1+4);x.lineTo(X,y1);x.lineTo(X+bw/2+.5,y1+4);x.lineTo(X+bw/2+.5,y0);x.fill()}
  p.forEach(([z,u],i)=>{x.fillStyle='#8b8a80';x.fillRect(i/2,Y(z),1,h-Y(z));if(u){x.fillStyle=CLASSES[UNITS[u-1][1]][1];x.fillRect(i/2,Y(z),1,Math.min(7,h-Y(z)))}});
  x.fillStyle=getComputedStyle(document.body).color;x.font='13px "Libre Franklin",sans-serif';x.fillText((D/1e3).toFixed(1)+' km across, '+(ve>1?'heights ×'+ve:'true scale'),0,h+15);return p};
 const read=$('read');const say=(f)=>{read.hidden=false;read.textContent='';const b=document.createElement('button');b.textContent='×';b.setAttribute('aria-label','Close');b.onclick=()=>{read.hidden=true;line.visible=false;dirty=true};read.append(b);f(read)};
 const add=(p,t,s)=>{const e=document.createElement(t);e.textContent=s;p.append(e);return e};
 const drawLine=(a,b)=>{line.geometry.dispose();line.geometry=new THREE.BufferGeometry().setFromPoints(run(a,b,200).map(([e,n])=>new THREE.Vector3(e-CX,hgt(e,n)+12,CY-n)));line.visible=true;dirty=true};
 let pick=null;const endLine=()=>{pick=null;tog('bline',false)};
 $('bline').onclick=()=>{if(pick){endLine();read.hidden=true;return}pick=[];tog('bline',true);say(r=>{add(r,'b','Tap two points');add(r,'span','You get the ground and seafloor between them.')})};
 // tap: march a ray down to the ground
 const ray=new THREE.Raycaster,cast=(x,y)=>{const r=R.domElement.getBoundingClientRect();ray.setFromCamera({x:(x-r.left)/r.width*2-1,y:1-(y-r.top)/r.height*2},cam);const o=ray.ray.origin,d=ray.ray.direction,f=t=>{const e=o.x+d.x*t+CX,n=CY-o.z-d.z*t;return[e,n,(o.y+d.y*t)/ex]};
  const far=o.length()+40000;let pt=0;for(let t=0;t<far;t+=30){const[e,n,z]=f(t);if(inBox(e,n)&&!(cut&&side(e,n)>0)){if(z<hgt(e,n)){let a=pt,b=t;for(let i=0;i<14;i++){const m=(a+b)/2,q=f(m);if(inBox(q[0],q[1])&&q[2]<hgt(q[0],q[1]))b=m;else a=m}const q=f(b);return z<hgt(e,n)-400?null:q}}pt=t}return null};
 let dn=null;R.domElement.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];fly=null});
 R.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const q=cast(e.clientX,e.clientY);if(!q)return;const[E,M]=q,z=hgt(E,M),u=unit(E,M);
  if(pick){pick.push([E,M]);if(pick.length<2){say(r=>{add(r,'b','Now the second point')});return}const[a,b]=pick;endLine();drawLine(a,b);say(r=>{add(r,'b','Your profile');const c=add(r,'canvas','');const p=prof(c,a,b),zs=p.map(v=>v[0]);add(r,'span',`Highest ${Math.round(Math.max(...zs))} m, lowest ${Math.round(Math.min(...zs))} m. Colours show the rock at the surface.`)});return}
  line.visible=false;dirty=true;
  say(r=>{if(u&&z>0){const[n,k,d,c]=UNITS[u-1];add(r,'b',n);add(r,'div',d);add(r,'div',`${CLASSES[k][0]}, ${Math.round(z)} m up. Map code ${c}.`)}
   else if(z>0){add(r,'b',Math.round(z)+' m up');add(r,'div','Not on Greenwood\'s map, or under a lake.')}
   else{add(r,'b',`${Math.round(-z)} m deep (${(-z/1.8288).toFixed(0)} fathoms)`);add(r,'div','From the NOAA grid. Not for navigation.')}
   add(r,'div',ll(E,M)).className='small'})});
 // stops
 STOPS.forEach((s,i)=>{const d=document.createElement('div');d.className='stop';d.id=s.id;const b=document.createElement('button');b.setAttribute('aria-expanded','false');b.append(s.n);add(b,'small',s.s);const y=document.createElement('div');y.className='body';y.hidden=true;y.innerHTML=(s.prof?'<canvas></canvas>':'')+s.h;d.append(b,y);$('stops').append(d);
  y.querySelectorAll('[data-l]').forEach(q=>q.onclick=()=>sea(+q.dataset.l));
  b.onclick=()=>{const o=y.hidden;document.querySelectorAll('.stop').forEach(q=>{q.lastChild.hidden=true;q.firstChild.setAttribute('aria-expanded','false')});dots.visible=false;line.visible=false;dirty=true;if(!o)return;
   y.hidden=false;b.setAttribute('aria-expanded','true');if(cut)setCut(0);read.hidden=true;dots.visible=!!s.flowers;sea(s.L);go(s);if(s.prof){drawLine(...s.prof);prof(y.querySelector('canvas'),...s.prof,s.ship)}}});
 CLASSES.forEach(([n,c,t,km],i)=>{const b=document.createElement('button');b.setAttribute('aria-pressed','false');const k=document.createElement('i');k.style.background=c;const d=document.createElement('span');add(d,'b',`${n}, ${Math.round(km/182.2*100)}%`);d.append(t);b.append(k,d);$('key').append(b);
  b.onclick=()=>{hi=hi===i?-1:i;U.hi.value=hi;[...$('key').children].forEach((q,j)=>q.setAttribute('aria-pressed',j===hi));if(!rock)$('brock').click();dirty=true}});
 $('load').remove();show();
 const ease=x=>x*x*(3-2*x);
 (function tick(now){requestAnimationFrame(tick);if(tide){const k=Math.min(1,(now-tide.t)/tide.ms);L=tide.a+(tide.b-tide.a)*ease(Math.max(0,k));show();if(k>=1)tide=null}
  if(fly){const k=ease(Math.max(0,Math.min(1,(now-fly.t)/fly.ms)));cam.position.lerpVectors(fly.a,fly.b,k);C.target.lerpVectors(fly.c,fly.d,k);C.update();dirty=true;if(k>=1)fly=null}
  if(!dirty&&stale&&now-inked>160)dirty=true;if(dirty){dirty=false;R.render(scene,cam);place();stale=true;if(now-inked>160){ink();inked=now;stale=false}}})(performance.now());
 const open=()=>{const s=STOPS.find(q=>'#'+q.id===location.hash);if(s)document.querySelector('#'+s.id+'>button').click();return s};addEventListener('hashchange',open);
 if(!open()&&!calm)setTimeout(()=>{if(L===0&&!tide&&+lev.value===0)sea(-310,5000)},1500);
 window.__t={go,sea,cast,hgt,HOME};
}}
