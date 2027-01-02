{
const $=i=>document.getElementById(i),SX=13000,SY=15000,GW=1625,GH=1875,IX=5059,IY=10607,IS=1600,BASE=250,FT=3.28084;
const stage=$('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let H,ID,H2,ID2,S,ex=1,dirty=true,cut=0,ang=90,off=0,ghost=0;
const U={};for(const k of['rock','cut','hi','ghost','ex','road'])U[k]={value:0};U.rock.value=1;U.hi.value=-1;U.ex.value=1;U.pl={value:new THREE.Vector3(0,1,0)};for(const k of['tr','tp','tr2','tp2','tu','tu2','ts','tw','tw2','tt'])U[k]={value:null};
// sharp air photo: NT x NT tiles of 2400 m, loaded around wherever you look
const NT=Math.min(innerWidth,innerHeight)<600?2:3,TM=2400,TX=6,TY=7;U.al={value:new Float32Array(NT*NT)};U.to={value:new THREE.Vector2(0,0)};
U.col={value:LAYERS.map(l=>new THREE.Color().setStyle(l[1],'srgb'))};
const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(s);i.src='mesa-above-the-pecos/'+s});
const px=i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height).data};
const bil=(A,w,h,x,y)=>{x=Math.max(0,Math.min(w-1.001,x));y=Math.max(0,Math.min(h-1.001,y));const i=x|0,j=y|0,a=x-i,b=y-j,k=j*w+i;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+w]*(1-a)+A[k+w+1]*a)*b};
// ground height at e,s (metres from the north-west corner); finer near the house, blended at the patch edge
const hgt=(e,s)=>{const g=bil(H,GW,GH,e/8-.5,s/8-.5),m=Math.min(e-IX,s-IY,IX+IS-e,IY+IS-s);if(m<=0)return g;const f=bil(H2,400,400,(e-IX)/4-.5,(s-IY)/4-.5),k=Math.min(1,m/60);return g+(f-g)*k};
const unit=(e,s)=>{if(e>IX&&s>IY&&e<IX+IS&&s<IY+IS)return ID2[((s-IY)/4|0)*400+((e-IX)/4|0)];return ID[Math.min(GH-1,s/8|0)*GW+Math.min(GW-1,e/8|0)]};
const layer=(k,e,s)=>bil(S[k],325,375,e/40,s/40);
const inBox=(e,s)=>e>0&&e<SX&&s>0&&s<SY;
// every layer boundary below a point, top down: [layer index, top height, bottom height]
const log=(e,s)=>{const h=hgt(e,s),u=unit(e,s),t=layer(0,e,s),g=layer(1,e,s),y=layer(2,e,s),b=layer(3,e,s),d=y-b,q=[];
 let top=h;const add=(i,lo)=>{if(top-lo>.5){q.push([i,top,lo]);top=lo}};
 if(u===1)add(0,h-7.6);if(u===2)add(1,h-7.6);if(u===3)add(2,Math.min(h-1,t));
 add(3,g);add(4,y);add(5,y-d*.34);add(6,y-d*.68);add(7,y-d*.9);add(8,b);q.push([9,top,-1e4]);return q};
Promise.all(['height.png','height2.png','strata.png','rock.jpg','photo.jpg','rock2.jpg','photo2.jpg','roads.png','roads2.png'].map(img)).then(start).catch(e=>{$('load').textContent='Part of the model did not load. Try refreshing the page.';console.error(e)});
function start([ih,ih2,is,ir,ip,ir2,ip2,iw,iw2]){
 const un=(i,n)=>{const a=px(i),h=new Float32Array(n),u=new Uint8Array(n);for(let k=0;k<n;k++){h[k]=(a[k*4]*256+a[k*4+1])/16;u[k]=a[k*4+2]}return[h,u]};
 [H,ID]=un(ih,GW*GH);[H2,ID2]=un(ih2,160000);const st=un(is,325*375*4)[0];S=[0,1,2,3].map(k=>st.subarray(k*325*375,(k+1)*325*375));
 const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.LinearSRGBColorSpace;stage.prepend(R.domElement);
 U.col.value=LAYERS.map(l=>{const n=parseInt(l[1].slice(1),16);return new THREE.Vector3((n>>16)/255,(n>>8&255)/255,(n&255)/255)});
 const tex=i=>{const t=new THREE.Texture(i);t.anisotropy=R.capabilities.getMaxAnisotropy();t.flipY=false;t.needsUpdate=true;return t};
 U.tr.value=tex(ir);U.tp.value=tex(ip);U.tr2.value=tex(ir2);U.tp2.value=tex(ip2);U.tw.value=tex(iw);U.tw2.value=tex(iw2);
 const idt=(a,w,h)=>{const t=new THREE.DataTexture(a,w,h,THREE.RedFormat,THREE.UnsignedByteType);t.unpackAlignment=1;t.needsUpdate=true;return t};U.tu.value=idt(ID,GW,GH);U.tu2.value=idt(ID2,400,400);
 {const a=new Float32Array(325*375*4);for(let k=0;k<325*375;k++)for(let c=0;c<4;c++)a[k*4+c]=S[c][k];const t=new THREE.DataTexture(a,325,375,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;U.ts.value=t}
 const scene=new THREE.Scene,G=new THREE.Group;scene.add(G);
 const cam=new THREE.PerspectiveCamera(34,1,40,90000),C=new THREE.OrbitControls(cam,R.domElement);
 C.screenSpacePanning=false;C.maxPolarAngle=1.54;C.minDistance=350;C.maxDistance=42000;C.addEventListener('change',()=>dirty=true);
 const common=`uniform float rock,cut,hi,ghost,road;uniform vec3 pl,col[10];uniform sampler2D tr,tp,tr2,tp2,tu,tu2,ts,tw,tw2,tt;uniform float al[${NT*NT}];uniform vec2 to;varying vec3 p;
 float tl(ivec2 k){if(k.x<0||k.y<0||k.x>=${TX}||k.y>=${TY})return 1.;ivec2 d=k-ivec2(to);if(d.x<0||d.y<0||d.x>=${NT}||d.y>=${NT})return 0.;return al[(k.y%${NT})*${NT}+k.x%${NT}];}
 float sharp(vec2 q){vec2 g=q/${TM}.;ivec2 k=ivec2(floor(g));vec2 f=fract(g);vec2 n=smoothstep(0.,.14,f),m=smoothstep(0.,.14,1.-f);
  return tl(k)*mix(tl(k-ivec2(1,0)),1.,n.x)*mix(tl(k+ivec2(1,0)),1.,m.x)*mix(tl(k-ivec2(0,1)),1.,n.y)*mix(tl(k+ivec2(0,1)),1.,m.y);}
 bool gone(){return cut>.5&&p.x*pl.x+p.z*pl.y>pl.z;}
 vec2 es(){return vec2(p.x+${SX/2}.,p.z+${SY/2}.);}
 vec4 lay(vec2 q){q=clamp(q/40.,vec2(0.),vec2(323.99,373.99));ivec2 i=ivec2(q);vec2 f=q-vec2(i);return mix(mix(texelFetch(ts,i,0),texelFetch(ts,i+ivec2(1,0),0),f.x),mix(texelFetch(ts,i+ivec2(0,1),0),texelFetch(ts,i+ivec2(1,1),0),f.x),f.y);}
 float hash(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
 float noi(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}`;
 const mat=(v,f,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:v,fragmentShader:common+f,side:THREE.DoubleSide},o));
 const small=Math.min(innerWidth,innerHeight)<600;
 const sheet=(x0,y0,w,h,nx,ny,f)=>{const P=new Float32Array((nx+1)*(ny+1)*3),I=new Uint32Array(nx*ny*6);let q=0;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const e=x0+w*i/nx,s=y0+h*j/ny;P[q++]=e-SX/2;P[q++]=f(e,s);P[q++]=s-SY/2}q=0;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I[q++]=k;I[q++]=k+nx+1;I[q++]=k+1;I[q++]=k+1;I[q++]=k+nx+1;I[q++]=k+nx+2}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(I,1));return g};
 const vs='varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const face=(g,inset)=>{const m=new THREE.Mesh(g,mat(vs,`void main(){if(gone())discard;vec2 q=es(),v=(q-vec2(${IX}.,${IY}.))/${IS}.;float m=min(min(v.x,v.y),min(1.-v.x,1.-v.y));
  ${inset?'':'if(m>.0005)discard;'}
  vec2 w=q/vec2(${SX}.,${SY}.);vec3 a=texture2D(tp,w).rgb,hq=texture2D(tt,q/${NT*TM}.).rgb;a=mix(a,hq,sharp(q));vec3 c=mix(a,texture2D(tr,w).rgb,rock);float id=texture2D(tu,w).r,rd=texture2D(tw,w).r;
  ${inset?'v=clamp(v,0.,1.);c=mix(c,mix(texture2D(tp2,v).rgb,texture2D(tr2,v).rgb,rock),smoothstep(0.,.05,m));id=texture2D(tu2,v).r;rd=mix(rd,texture2D(tw2,v).r,smoothstep(0.,.05,m));':''}
  id=floor(id*255.+.5);if(hi>=0.&&abs(id-1.-hi)>.5)c=mix(vec3(dot(c,vec3(.33))),vec3(.93,.9,.86),.55);if(road>.5)c=mix(c,mix(vec3(1.,.95,.62),vec3(.13,.05,.05),step(.5,rock)),min(1.,rd*1.15));
  gl_FragColor=vec4(c,1.);}`));m.frustumCulled=false;G.add(m)};
 // the coarse mesh lines up with the fine patch so the seam closes
 const step=small?20:13;
 {const k=Math.round(SX/step),j=Math.round(SY/step);face(sheet(0,0,SX,SY,k,j,hgt),0)}
 face(sheet(IX-1,IY-1,IS+2,IS+2,small?200:400,small?200:400,hgt),1);
 // cut faces and outer walls: each point looks up which layer it is in
 const wf=c=>`varying float h;varying float u;varying float t;void main(){${c?'':'if(gone())discard;'}vec4 L=lay(es());float y=p.y,d=L.z-L.w;int k;
  if(u<1.5&&y>h-7.6)k=0;else if(u>1.5&&u<2.5&&y>h-7.6)k=1;else if(y>L.x&&u>2.5&&u<3.5)k=2;else if(y>L.y)k=3;else if(y>L.z)k=4;else if(y>L.z-d*.34)k=5;else if(y>L.z-d*.68)k=6;else if(y>L.z-d*.9)k=7;else if(y>L.w)k=8;else k=9;
  vec3 a=col[k];float r=y-L.y;float w=fwidth(r);
  // drawn-in bedding, for looks: dune slants in the Glorieta, flat beds elsewhere, mottling in the old crust
  float s=k==3?.5+.5*sin((r+mod(t,46.)*.33*(mod(floor(r/9.),2.)<1.?1.:.8))*1.5+floor(r/9.)*2.):k==9?noi(vec2(t*.02,y*.03))*.6+noi(vec2(t*.07,y*.1))*.4:noi(vec2(t*.0016,r*(k<5?.33:.085)));
  float fine=k==9||k>4?1.:1.-smoothstep(.6,2.,w);a*=mix(1.,.84+.3*s,fine*(k==3?.6:1.));if(k==3)a*=.93+.11*noi(vec2(t*.003,r*.25));
  float e=1e5;if(k!=0)e=min(abs(y-L.y),min(abs(y-L.z),abs(y-L.w)));float dash=step(.45,fract(t/130.));
  e=min(e,dash>0.?min(abs(y-L.z+d*.34),min(abs(y-L.z+d*.68),abs(y-L.z+d*.9))):1e5);a*=mix(.45,1.,smoothstep(w*.5,w*1.6,e));
  if(hi>=0.&&abs(float(k)-hi)>.5)a=mix(vec3(dot(a,vec3(.33))),vec3(.9,.87,.83),.5);
  ${c?'':'a*=.9;'}gl_FragColor=vec4(a,1.);}`;
 const wv='attribute vec3 q;varying vec3 p;varying float h;varying float u;varying float t;void main(){p=position;h=q.x;u=q.y;t=q.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const m0=mat(wv,wf(0)),m1=mat(wv,wf(1));m1.polygonOffset=true;m1.polygonOffsetFactor=-1;m1.polygonOffsetUnits=-1;
 const wall=(pts,m)=>{const P=[],Q=[],I=[];let t=0;pts.forEach(([e,s],i)=>{if(i)t+=Math.hypot(e-pts[i-1][0],s-pts[i-1][1]);const h=hgt(e,s),u=unit(Math.min(SX-1,e),Math.min(SY-1,s));P.push(e-SX/2,BASE,s-SY/2,e-SX/2,h,s-SY/2);Q.push(h,u,t,h,u,t);if(i){const a=i*2-2;I.push(a,a+2,a+1,a+1,a+2,a+3)}});
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('q',new THREE.Float32BufferAttribute(Q,3));g.setIndex(I);const o=new THREE.Mesh(g,m);o.frustumCulled=false;G.add(o);return o};
 const run=(a,b,n)=>Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
 wall([...run([0,0],[SX,0],1000),...run([SX,0],[SX,SY],1150),...run([SX,SY],[0,SY],1000),...run([0,SY],[0,0],1150)],m0);
 // ground line along every cut, and the house
 let cw=null,ends=null;
 const hx=HOME[0]-SX/2,hz=HOME[1]-SY/2;
 // ang is the compass bearing the slice runs along; the side to the right of it is taken away
 const slice=()=>{if(cw){G.remove(cw);cw.geometry.dispose();cw=null}const a=ang*Math.PI/180,ux=Math.sin(a),uz=-Math.cos(a),nx=-uz,nz=ux;
  const d=hx*nx+hz*nz+off;U.pl.value.set(nx,nz,d+.5);if(!cut)return;
  const o=[nx*d+SX/2,nz*d+SY/2];let t0=-1e9,t1=1e9;for(const[q,v,m]of[[o[0],ux,SX],[o[1],uz,SY]]){if(Math.abs(v)<1e-6){if(q<0||q>m)return;continue}let p=(0-q)/v,r=(m-q)/v;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r)}
  if(t1-t0<20)return;ends=[[o[0]+ux*t0,o[1]+uz*t0],[o[0]+ux*t1,o[1]+uz*t1]];cw=wall(run(...ends,Math.min(2600,Math.round((t1-t0)/6))),m1)};
 // the restored top of the sandstone
 const gm=new THREE.Mesh(sheet(0,0,SX,SY,324,374,(e,s)=>layer(0,e,s)),mat('attribute float g;varying float k;varying vec3 p;varying vec3 vn;void main(){k=g;p=position;vn=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  `varying float k;varying vec3 vn;void main(){if(k<0.||gone())discard;vec3 n=normalize(vn);if(n.y<0.)n=-n;float s=.62+.45*dot(n,normalize(vec3(-.9,.75,-.6)));float c=p.y*3.28084/100.;float l=abs(fract(c-.5)-.5)/fwidth(c);vec3 a=vec3(.99,.93,.78)*s;a=mix(a*.72,a,smoothstep(.3,1.2,l));gl_FragColor=vec4(a,.68);}`,{transparent:true,depthWrite:false}));
 {const q=gm.geometry,n=q.attributes.position.count,a=new Float32Array(n),b=q.attributes.position.array;for(let i=0;i<n;i++)a[i]=b[i*3+1]-hgt(b[i*3]+SX/2,b[i*3+2]+SY/2);q.setAttribute('g',new THREE.BufferAttribute(a,1));q.computeVertexNormals()}
 gm.visible=false;gm.frustumCulled=false;gm.renderOrder=4;G.add(gm);
 const rod=new THREE.Line(new THREE.BufferGeometry,new THREE.LineBasicMaterial({color:0x0d8f88,depthTest:false}));rod.frustumCulled=false;rod.visible=false;rod.renderOrder=8;G.add(rod);
 // camera
 let fly=null;
 const go=(o,ms=1500)=>{const T=new THREE.Vector3(o.at[0]-SX/2,(hgt(...o.at)-(o.dn||(o.cut?60:0)))*ex,o.at[1]-SY/2),z=o.d*(cam.aspect<1?1.2/Math.max(cam.aspect,.6):1),a=o.az*Math.PI/180,l=o.el*Math.PI/180;
  const to=new THREE.Vector3(Math.sin(a)*Math.cos(l),Math.sin(l),-Math.cos(a)*Math.cos(l)).multiplyScalar(z).add(T);
  if(calm||!ms){C.target.copy(T);cam.position.copy(to);C.update();dirty=true;return}
  fly={t:performance.now(),ms,a:cam.position.clone(),b:to,c:C.target.clone(),d:T}};
 const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true};const ro=new ResizeObserver(size);ro.observe(stage);size();
 const START={at:[6900,7900],d:24000,az:200,el:42};go(START,0);
 const tog=(b,v)=>$(b).setAttribute('aria-pressed',!!v);
 const fade=$('fade');fade.oninput=()=>{U.rock.value=fade.value/100;dirty=true};
 const setCut=v=>{cut=v;U.cut.value=v;tog('bcut',v);$('slice').hidden=!v;slice();dirty=true};
 const pos=$('pos'),move=o=>{off=o;pos.value=Math.sign(o)*Math.sqrt(Math.abs(o)/9000)*100;slice();dirty=true};
 pos.oninput=()=>{const v=pos.value/100;off=v*Math.abs(v)*9000;slice();dirty=true};
 const view=()=>({at:HOME,d:7500,az:ang+104,el:15,cut:1});
 $('bcut').onclick=()=>{shut();if(cut){setCut(0);go(START)}else{ang=90;move(0);setCut(1);go(view())}};
 $('bturn').onclick=()=>{ang=(ang+45)%360;slice();go(view(),900)};$('bhome').onclick=()=>{move(0);go(view(),900)};
 const setGhost=v=>{ghost=v;gm.visible=!!v;tog('bghost',v);dirty=true};$('bghost').onclick=()=>setGhost(ghost?0:1);
 $('broad').onclick=()=>{U.road.value=1-U.road.value;tog('broad',U.road.value);dirty=true};
 $('bex').onclick=()=>{const k=ex;ex=ex>1?1:3;G.scale.y=ex;const y=C.target.y;C.target.y=y*ex/k;cam.position.y+=C.target.y-y;C.update();tog('bex',ex>1);$('exn').textContent=ex>1?'Heights are tripled, so slopes look far steeper than they are.':'Drawn to true scale: a foot up is a foot across.';dirty=true};
 $('north').onclick=()=>{const d=cam.position.clone().sub(C.target),r=Math.hypot(d.x,d.z);cam.position.set(C.target.x,cam.position.y,C.target.z+r);C.update();dirty=true};
 // drag turns or moves; Shift swaps the two, and two fingers always move
 const mode=m=>{C.mouseButtons.LEFT=m?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;C.touches.ONE=m?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;tog('mturn',!m);tog('mmove',m);R.domElement.style.cursor=m?'move':'grab'};
 $('mturn').onclick=()=>mode(0);$('mmove').onclick=()=>mode(1);mode(0);
 // while you move, stay over the map and follow the lie of the land
 const lie=(x,z)=>{let a=0;for(const i of[-200,0,200])for(const j of[-200,0,200])a+=hgt(x+SX/2+i,z+SY/2+j);return a/9*ex},was=new THREE.Vector3;let held=false;
 C.addEventListener('start',()=>{held=true;was.copy(C.target)});C.addEventListener('end',()=>held=false);
 const follow=()=>{const t=C.target;if(!held||fly||(t.x===was.x&&t.z===was.z)){return}const x=Math.max(-SX/2,Math.min(SX/2,t.x)),z=Math.max(-SY/2,Math.min(SY/2,t.z)),y=lie(x,z)-lie(was.x,was.z);
  cam.position.x+=x-t.x;cam.position.z+=z-t.z;cam.position.y+=y;t.set(x,t.y+y,z);was.copy(t)};C.addEventListener('change',follow);
 // sharp photo tiles
 const TP=2048,big=new THREE.DataTexture(null,NT*TP,NT*TP,THREE.RGBAFormat);big.wrapS=big.wrapT=THREE.RepeatWrapping;big.magFilter=THREE.LinearFilter;big.minFilter=THREE.LinearMipmapLinearFilter;big.generateMipmaps=true;big.anisotropy=R.capabilities.getMaxAnisotropy();big.needsUpdate=true;U.tt.value=big;
 const slot=new Array(NT*NT).fill(''),ready=[];
 const tiles=()=>{if(U.rock.value>.98||cam.position.distanceTo(C.target)>14000)return;
  const o=[C.target.x+SX/2,C.target.z+SY/2].map((v,i)=>Math.max(0,Math.min((i?TY:TX)-NT,Math.round(v/TM-NT/2))));U.to.value.set(o[0],o[1]);
  for(let j=o[1];j<o[1]+NT;j++)for(let i=o[0];i<o[0]+NT;i++){const k=(j%NT)*NT+i%NT,n=i+'_'+j;if(slot[k]===n)continue;slot[k]=n;U.al.value[k]=0;
   img('t/'+n+'.jpg').then(async m=>{if(m.decode)await m.decode().catch(()=>{});if(slot[k]===n){ready.push([k,n,m,i,j]);dirty=true}}).catch(()=>{if(slot[k]===n)setTimeout(()=>{if(slot[k]===n){slot[k]='';dirty=true}},4000)})}};
 const fill=()=>{const q=ready.shift();if(q&&slot[q[0]]===q[1]){const t=new THREE.Texture(q[2]);R.copyTextureToTexture(new THREE.Vector2(q[3]%NT*TP,q[4]%NT*TP),t,big);U.al.value[q[0]]=.01}
  for(let k=0;k<NT*NT;k++){const a=U.al.value[k];if(a>0&&a<1){U.al.value[k]=Math.min(1,a+.07);dirty=true}}if(ready.length)dirty=true};
 // labels: black over light ground, white over dark, read from the picture just drawn
 const labs=PLACES.map(([n,e,s,w])=>{const d=document.createElement('div');d.className='lab'+(w===2?' big':w&&w!==4?' r':'');d.textContent=n;if(w===2)d.insertAdjacentHTML('beforeend','<svg width="16" height="30" viewBox="0 0 16 30" aria-hidden="true"><path d="M8 1V28M2 20L8 28.5L14 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');$('labs').append(d);return{d,e,s,w}});
 const goneAt=(e,s)=>cut&&(e-SX/2)*U.pl.value.x+(s-SY/2)*U.pl.value.y>U.pl.value.z+1;
 const v3=new THREE.Vector3;
 const hidden=(x,y,z)=>{const o=cam.position,n=60;for(let i=1;i<n-1;i++){const k=i/n,X=o.x+(x-o.x)*k,Y=o.y+(y-o.y)*k,Z=o.z+(z-o.z)*k,e=X+SX/2,s=Z+SY/2;if(inBox(e,s)&&!goneAt(e,s)&&Y<(hgt(e,s)-12)*ex)return true}return false};
 const place=()=>{const w=stage.clientWidth,h=stage.clientHeight,used=[];const b=$('read').hidden?null:$('read').getBoundingClientRect(),z0=stage.getBoundingClientRect();
  for(const o of labs){const y=hgt(o.e,o.s),X=o.e-SX/2,Z=o.s-SY/2;v3.set(X,(y+(o.w===2?0:12))*ex,Z).project(cam);const pm=h/2/Math.tan(cam.fov*Math.PI/360)/cam.position.distanceTo(new THREE.Vector3(X,y*ex,Z)),x=(v3.x+1)/2*w,q=(1-v3.y)/2*h-(o.w===2?Math.max(7,26*pm)+45:o.w===4?26:0),W2=o.d.offsetWidth/2||40;
  const ok=v3.z<1&&x>W2&&x<w-W2&&q>14&&q<h-10&&!goneAt(o.e,o.s)&&!used.some(u=>Math.abs(u[0]-x)<u[2]+W2+6&&Math.abs(u[1]-q)<21)&&!(b&&x-W2<b.right-z0.left&&q>b.top-z0.top-10)&&(o.w===2||!hidden(X,(y+12)*ex,Z));o.d.style.visibility=ok?'visible':'hidden';if(ok){used.push([x,q,W2]);o.x=x;o.q=q;o.W2=W2;o.d.style.transform=`translate(${x}px,${q}px) translate(-50%,-50%)`}}
  const a=Math.atan2(cam.position.x-C.target.x,cam.position.z-C.target.z);$('north').style.transform=`rotate(${a}rad)`};
 const gl=R.getContext(),lin=Float32Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});let inked=0,stale=false;
 const ink=()=>{const r=R.getPixelRatio(),h=R.domElement.height,w=R.domElement.width;
  for(const o of labs){if(o.d.style.visibility!=='visible')continue;const x=Math.max(0,Math.round((o.x-o.W2)*r)),n=Math.min(w-x,Math.round(o.W2*2*r)),b=new Uint8Array(n*4),a=[];if(n<1)continue;
   for(const k of[-4,3]){gl.readPixels(x,Math.round(h-(o.q+k)*r),n,1,gl.RGBA,gl.UNSIGNED_BYTE,b);for(let i=0;i<b.length;i+=12)a.push(b[i+3]<128?.65:.2126*lin[b[i]]+.7152*lin[b[i+1]]+.0722*lin[b[i+2]])}
   a.sort((p,q)=>p-q);const B=(a[a.length*.15|0]+.05)/.05,V=1.05/(a[a.length*.85|0]+.05),c=o.c==='#fff'?(B>V*1.2?'#000':'#fff'):(V>B*1.2?'#fff':'#000');if(c!==o.c)o.d.style.color=o.c=c}};
 // the drill log
 const read=$('read'),shut=()=>{read.hidden=true;rod.visible=false;dirty=true};
 const add=(p,t,s,c)=>{const e=document.createElement(t);if(s)e.textContent=s;if(c)e.className=c;p.append(e);return e};
 const rnd=(f,d)=>f<30?Math.round(f):d>4?Math.round(f/100)*100:Math.round(f/10)*10;
 const drill=(e,s,title)=>{const q=log(e,s),h=q[0][1];read.hidden=false;read.textContent='';const x=add(read,'button','×');x.setAttribute('aria-label','Close');x.onclick=shut;
  add(read,'h3',title||'If you drilled here');add(read,'div','Ground is '+Math.round(h*FT).toLocaleString('en-US')+' ft above sea level.').style.marginBottom='8px';
  let from='0';q.forEach(([i,a,b])=>{const to=rnd((h-b)*FT,i<4||i>4?i:4).toLocaleString('en-US');const r=add(read,'div','','b'+(i>4?' est':''));add(r,'i').style.background=LAYERS[i][1];add(r,'span',LAYERS[i][0]);add(r,'span',i===9?'from about '+from+' ft':from+' to '+to+' ft');from=to});
  add(read,'div','Feet below the ground. The dimmer rows are estimates.','small').style.marginTop='8px';
  rod.geometry.dispose();rod.geometry=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(e-SX/2,hgt(e,s)+(title?0:170),s-SY/2),new THREE.Vector3(e-SX/2,cut&&!goneAt(e,s)&&Math.hypot(e-HOME[0],s-HOME[1])<1&&Math.abs(off)<1?BASE:hgt(e,s),s-SY/2)]);rod.visible=!!(title?cut:1);dirty=true};
 const ray=new THREE.Raycaster,cast=(x,y)=>{const r=R.domElement.getBoundingClientRect();ray.setFromCamera({x:(x-r.left)/r.width*2-1,y:1-(y-r.top)/r.height*2},cam);const o=ray.ray.origin,d=ray.ray.direction,f=t=>[o.x+d.x*t+SX/2,o.z+d.z*t+SY/2,(o.y+d.y*t)/ex],far=o.length()+20000;let pt=0;
  for(let t=0;t<far;t+=12){const[e,s,z]=f(t);if(inBox(e,s)&&!goneAt(e,s)&&z<hgt(e,s)){let a=pt,b=t;for(let i=0;i<14;i++){const m=(a+b)/2,q=f(m);if(inBox(q[0],q[1])&&!goneAt(q[0],q[1])&&q[2]<hgt(q[0],q[1]))b=m;else a=m}const q=f(b);return q[2]<BASE?null:q}pt=t}return null};
 let dn=null;R.domElement.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];fly=null});
 R.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const q=cast(e.clientX,e.clientY);if(q)drill(q[0],q[1],Math.hypot(q[0]-HOME[0],q[1]-HOME[1])<25?'Under the house':'')});
 STOPS.forEach(s=>{const d=document.createElement('div');d.className='stop';d.id=s.id;const b=add(d,'button');b.setAttribute('aria-expanded','false');b.append(s.n);add(b,'small',s.s);const y=add(d,'div','','body');y.hidden=true;y.innerHTML=s.h;$('stops').append(d);
  b.onclick=()=>{const o=y.hidden;document.querySelectorAll('.stop').forEach(q=>{q.lastChild.hidden=true;q.firstChild.setAttribute('aria-expanded','false')});shut();setGhost(0);if(!o){setCut(0);return}
   y.hidden=false;b.setAttribute('aria-expanded','true');if(s.cut){ang=s.cut[0];if(s.id==='fold'){const a=ang*Math.PI/180,nx=Math.cos(a),nz=Math.sin(a);move((s.at[0]-HOME[0])*nx+(s.at[1]-HOME[1])*nz)}else move(s.cut[1]);setCut(1)}else setCut(0);setGhost(s.ghost);if(s.log)drill(...s.log,'Under the house');go(s)}});
 const n=ID.length,ct=new Float64Array(12);for(let i=0;i<n;i++)ct[ID[i]]++;
 LAYERS.forEach(([t,c,x],i)=>{const on=i<6,b=add($('key'),on?'button':'div'),k=add(b,'i');k.style.background=c;const d=add(b,'span');add(d,'b',t+(on?', '+Math.round(ct[i+1]/n*100)+'%':', underground only'));d.append(x);if(!on)return;b.setAttribute('aria-pressed','false');
  b.onclick=()=>{U.hi.value=U.hi.value===i?-1:i;[...$('key').querySelectorAll('button')].forEach((q,j)=>q.setAttribute('aria-pressed',j===U.hi.value));if(U.rock.value<.5){fade.value=100;U.rock.value=1}dirty=true}});
 $('load').remove();slice();
 const ease=x=>x*x*(3-2*x);
 (function tick(now){requestAnimationFrame(tick);
  if(fly){const k=ease(Math.max(0,Math.min(1,(now-fly.t)/fly.ms)));cam.position.lerpVectors(fly.a,fly.b,k);C.target.lerpVectors(fly.c,fly.d,k);C.update();dirty=true;if(k>=1)fly=null}
  if(!dirty&&stale&&now-inked>160)dirty=true;if(dirty){dirty=false;tiles();fill();cam.near=Math.max(5,cam.position.distanceTo(C.target)/60);cam.updateProjectionMatrix();R.render(scene,cam);place();stale=true;if(now-inked>160){ink();inked=now;stale=false}}})(performance.now());
 const open=()=>{const s=STOPS.find(q=>'#'+q.id===location.hash);if(s&&$(s.id).lastChild.hidden)$(s.id).firstChild.click();return s};addEventListener('hashchange',open);open();
 window.__t={C,cam,U,slot,go,hgt,log,HOME,drill};
}}
