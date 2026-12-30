// The same map laid over real ground, at true scale. x is east, z is south, y is up, all in metres.
function make3D(box,G,I,elev,o,pick){
 const T=THREE,W=G.w,H=G.h,B=790,Y0=1900,r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),sc=new T.Scene,cam=new T.PerspectiveCamera(38,1,40,90000);
 const small=Math.min(screen.width,screen.height)<700,TH=Math.min(small?3072:4096,r.capabilities.maxTextureSize),TW=Math.round(TH*W/H);
 r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.outputEncoding=T.LinearEncoding;sc.background=new T.Color('#173f3e');box.append(r.domElement);
 const ctl=new T.OrbitControls(cam,r.domElement);ctl.maxPolarAngle=1.54;ctl.minDistance=350;ctl.maxDistance=42000;ctl.screenSpacePanning=false;ctl.enableDamping=false;
 const at=(x,y)=>elev(Math.min(W-1,Math.max(1,x)),Math.min(H-1,Math.max(1,y)));
 // ground
 const tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tx=tc.getContext('2d'),tex=new T.CanvasTexture(tc);tex.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());
 const paint=()=>{drawMap(tx,G,I,{k:TW/W,x:0,y:0,u:TH/1900,w:TW,h:TH},{...o,places:0,sec:null});tex.needsUpdate=true;go()};
 const st=small?40:26,nx=Math.round(W/st),ny=Math.round(H/st),pos=new Float32Array((nx+1)*(ny+1)*3),uv=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint32Array(nx*ny*6);
 // bilinear height from the 20 m grid, so slopes stay smooth
 const bil=(x,y)=>{const a=x/20-.5,b=y/20-.5,i=Math.floor(a),j=Math.floor(b),f=a-i,g=b-j,q=(m,n)=>at(m*20+10,n*20+10);return(q(i,j)*(1-f)+q(i+1,j)*f)*(1-g)+(q(i,j+1)*(1-f)+q(i+1,j+1)*f)*g};
 let n=0,m=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=i/nx*W,y=j/ny*H;pos.set([x-W/2,bil(x,y)-Y0,y-H/2],n*3);uv.set([i/nx,1-j/ny],n*2);if(i<nx&&j<ny){const a=n,b=n+1,c=n+nx+1,d=c+1;ix.set([a,c,b,b,c,d],m);m+=6}n++}
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.BufferAttribute(pos,3));ge.setAttribute('uv',new T.BufferAttribute(uv,2));ge.setIndex(new T.BufferAttribute(ix,1));
 const gm=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),ground=new T.Mesh(ge,gm);ground.renderOrder=2;sc.add(ground);
 // plain sides of the block
 const edge=[];for(let i=0;i<=nx;i++)edge.push(i);for(let j=1;j<=ny;j++)edge.push(j*(nx+1)+nx);for(let i=nx-1;i>=0;i--)edge.push(ny*(nx+1)+i);for(let j=ny-1;j>=0;j--)edge.push(j*(nx+1));
 const sp=[],si=[],scol=[];edge.forEach((e,i)=>{const x=pos[e*3],y=pos[e*3+1],z=pos[e*3+2];sp.push(x,y,z,x,B-Y0,z);const c=Math.abs(Math.abs(z)-H/2)<1?.47:.36;scol.push(c,c*.98,c*.94,c*.6,c*.6,c*.58);if(i)si.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)});
 const sg=new T.BufferGeometry;sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));sg.setAttribute('color',new T.Float32BufferAttribute(scol,3));sg.setIndex(si);const sm=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),side=new T.Mesh(sg,sm);side.renderOrder=1;sc.add(side);
 // cross sections, cut off at the real ground surface
 const TOP=2620,fence=new T.Group,panels=[];
 const panel=(S,flip)=>{const cw=Math.min(small?3072:4096,r.capabilities.maxTextureSize),k=cw/S.L,ch=Math.round((TOP-B)*k),q=document.createElement('canvas');q.width=cw;q.height=ch;const c=q.getContext('2d'),key=o.his?'m':'c',X=x=>x*k,Y=z=>(TOP-z)*k,[a,b,d,e]=S.l;
  c.beginPath();c.moveTo(0,ch);for(let i=0;i<=600;i++){const f=i/600;c.lineTo(f*cw,Y(bil(a+(d-a)*f,b+(e-b)*f)-3))}c.lineTo(cw,ch);c.clip();
  const pth=rs=>{const P=new Path2D;for(const p of rs)undelta(p).forEach((v,i)=>i?P.lineTo(X(v[0]),Y(v[1])):P.moveTo(X(v[0]),Y(v[1])));return P};
  for(const p of S.poly){const P=pth(p.r);c.fillStyle=U[p.u][key];c.fill(P,'evenodd');if(!flip)(S.hit??=[]).push([p.u,P])}
  for(const l of S.ln){c.lineWidth=(l.k=='c'?9:l.k=='f'?24:28)*k;c.strokeStyle=l.k=='d'?U.Tcd[key]:'#1a1413';c.stroke(pth([l.p]))}
  c.font=`600 ${95*k}px "Barlow Semi Condensed","Arial Narrow",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(const[t,x,z]of S.tx)if('SVMX'.includes(U[base(t)[0]].g)&&bil(a+(d-a)*x/S.L,b+(e-b)*x/S.L)-z>60){c.save();c.translate(X(x),Y(z));if(flip)c.scale(-1,1);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=18*k;c.strokeText(sym(t),0,0);c.fillStyle='#1a1413';c.fillText(sym(t),0,0);c.restore()}
  const t=new T.CanvasTexture(q);t.anisotropy=4;return new T.MeshBasicMaterial({map:t,alphaTest:.5,side:flip?T.BackSide:T.FrontSide})};
 const build=()=>{for(const p of panels){fence.remove(p);p.material.map.dispose();p.material.dispose()}panels.length=0;for(const S of G.sec){S.hit=null;const[a,b,d,e]=S.l,g=new T.PlaneGeometry(S.L,TOP-B);for(const f of[0,1]){const p=new T.Mesh(g,panel(S,f));p.position.set((a+d)/2-W/2,(TOP+B)/2-Y0,(b+e)/2-H/2);p.rotation.y=-Math.atan2(e-b,d-a);p.userData=S;fence.add(p);panels.push(p)}}};
 fence.visible=false;sc.add(fence);let built=null;
 // labels
 const lay=document.createElement('div');lay.className='lab';box.append(lay);const L=[];
 const add=(t,x,y,c,h)=>{const s=document.createElement('span');s.textContent=t;s.className=c;lay.append(s);L.push({s,x,y,c,z:bil(x,y)+(h||25),w:0})};
 for(const[t,x,y,q]of PLACES)add(t,x,y,q);for(const[t,x,y]of FAULTS)add(t,x,y,'f');for(const S of G.sec){add(S.n,S.l[0],S.l[1],'s',60);add(S.n+'′',S.l[2],S.l[3],'s',60)}
 const ndl=box.querySelector('#north i'),v=new T.Vector3;let clear=0;
 const hid=(l)=>{if(sl){const c=sl.get();if(((l.x-c.x)*-Math.sin(c.a)+(l.y-c.y)*Math.cos(c.a))*near>30)return 1}if(clear>.3)return 0;const cx=cam.position.x+W/2,cy=cam.position.z+H/2,cz=cam.position.y+Y0;for(let i=1;i<50;i++){const f=(i/50)**2,x=l.x+(cx-l.x)*f,y=l.y+(cy-l.y)*f,z=l.z+15+(cz-l.z)*f;if(x<0||y<0||x>W||y>H||z>2600)return 0;if(at(x,y)>z+6)return 1}return 0};
 const labels=()=>{const w=box.clientWidth,h=box.clientHeight,put=[];for(const l of L){v.set(l.x-W/2,l.z-Y0,l.y-H/2).project(cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h;let ok=v.z<1&&x>0&&x<w&&y>0&&y<h&&(l.c=='s'?clear>.3||o.sections:l.c=='f'?o.places&&o.faults:o.places);l.w||=l.s.offsetWidth;if(ok)ok=!put.some(p=>Math.abs(p[0]-x)<(p[2]+l.w)/2+4&&Math.abs(p[1]-y)<20)&&!hid(l);l.s.style.visibility=ok?'visible':'hidden';if(ok){put.push([x,y,l.w]);l.s.style.transform=`translate(${x-l.w/2}px,${y-10}px)`}}};
 let raf=0;const go=()=>{raf||=requestAnimationFrame(()=>{raf=0;if(!box.clientWidth)return;r.render(sc,cam);labels();if(sl&&grip.p){v.set(grip.p[0]-W/2,grip.p[2]-Y0,grip.p[1]-H/2).project(cam);const x=(v.x+1)/2*box.clientWidth,y=(1-v.y)/2*box.clientHeight;grip.style.transform=`translate(${Math.min(box.clientWidth-130,Math.max(4,x-60))}px,${Math.min(box.clientHeight-60,Math.max(64,y+8))}px)`}if(ndl)ndl.style.transform=`rotate(${ctl.getAzimuthalAngle()}rad)`})};
 ctl.addEventListener('change',()=>{const x=cam.position.x+W/2,y=cam.position.z+H/2;if(x>0&&y>0&&x<W&&y<H)cam.position.y=Math.max(cam.position.y,at(x,y)-Y0+40);if(sl&&sideOf(sl.get())!=near)reface();go()});
 const look=(x,y,d,az,el)=>{const t=bil(x,y)-Y0;ctl.target.set(x-W/2,t,y-H/2);cam.position.set(x-W/2+d*Math.cos(el)*Math.sin(az),t+d*Math.sin(el),y-H/2+d*Math.cos(el)*Math.cos(az));ctl.update();go()};
 const wide=()=>Math.max(1,1/Math.max(.3,cam.aspect));
 // slice: the ground in front of the cut is hidden and the cut face shows the section
 r.localClippingEnabled=true;const pl=new T.Plane,fc=document.createElement('canvas'),fx=fc.getContext('2d');let ft=null,face=null,sl=null,grab=null,near=1;
 const sideOf=c=>{const nx=-Math.sin(c.a),ny=Math.cos(c.a);return(cam.position.x+W/2-c.x)*nx+(cam.position.z+H/2-c.y)*ny>=0?1:-1};
 const reface=()=>{if(!sl)return;const c=sl.get();near=sideOf(c);const nx=-Math.sin(c.a)*near,nz=Math.cos(c.a)*near; // unit vector toward the viewer
  const[a,b,d,e]=sl.S.ends(c.x,c.y,near>0?c.a:c.a+Math.PI),S=sl.S.cutAt(a,b,d,e),w=small?1500:2400,h=Math.round(w*(TOPZ-BOT)/S.L);if(fc.width!=w||fc.height!=h){fc.width=w;fc.height=h;ft?.dispose();ft=null}sl.S.draw(fx,S,w,h,{his:o.his,u:w/1150});
  if(!ft){ft=new T.CanvasTexture(fc);ft.generateMipmaps=false;ft.minFilter=T.LinearFilter;ft.anisotropy=4}ft.needsUpdate=true;
  if(!face){face=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({alphaTest:.4,side:T.DoubleSide}));sc.add(face)}face.material.map=ft;face.material.needsUpdate=true;face.scale.set(S.L,TOPZ-BOT,1);face.position.set((a+d)/2-W/2+nx*4,(TOPZ+BOT)/2-Y0,(b+e)/2-H/2+nz*4);face.rotation.y=-Math.atan2(e-b,d-a);
  pl.normal.set(-nx,0,-nz);pl.constant=(c.x-W/2)*nx+(c.y-H/2)*nz;face.userData=S;const m=S.L/2;grip.p=[S.X(m),S.Y(m),BOT];sl.changed?.(S);go()};
 const grip=document.createElement('button');grip.id='grip';grip.type='button';grip.textContent='Drag the cut';box.append(grip);
 const ray=e=>{const b=r.domElement.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);return rc.ray};
 // distance along the cut's own normal of the point nearest the pointer's ray
 const along=(e,p,n)=>{const q=ray(e),w=p.clone().sub(q.origin),b=n.dot(q.direction),d=1-b*b;return d<.02?null:(b*q.direction.dot(w)-n.dot(w))/d};
 const start=(e,p)=>{const c=sl.get(),n=new T.Vector3(-Math.sin(c.a),0,Math.cos(c.a)),t=along(e,p,n);if(t==null)return;grab={p,n,t,x:c.x,y:c.y,a:c.a};ctl.enabled=false};
 const move=e=>{if(!grab)return;const t=along(e,grab.p,grab.n);if(t==null)return;const d=t-grab.t;sl.set({x:Math.min(W-150,Math.max(150,grab.x+grab.n.x*d)),y:Math.min(H-150,Math.max(150,grab.y+grab.n.z*d)),a:grab.a})};
 const stop=()=>{if(grab){grab=null;ctl.enabled=true;sl.done()}};
 grip.addEventListener('pointerdown',e=>{if(!sl)return;e.preventDefault();grip.setPointerCapture(e.pointerId);start(e,new T.Vector3(grip.p[0]-W/2,grip.p[2]-Y0,grip.p[1]-H/2))});grip.addEventListener('pointermove',move);grip.addEventListener('pointerup',stop);grip.addEventListener('pointercancel',stop);
 r.domElement.addEventListener('pointerdown',e=>{if(!sl||!e.isPrimary||e.button)return;ray(e);const h=rc.intersectObject(face)[0];if(!h)return;const S=face.userData,z=h.point.y+Y0,s=h.uv.x*S.L;if(z>S.gz(s)+70)return;e.stopImmediatePropagation();dn=[e.clientX,e.clientY];r.domElement.setPointerCapture(e.pointerId);start(e,h.point.clone())},true);
 r.domElement.addEventListener('pointermove',move);r.domElement.addEventListener('pointerup',stop);r.domElement.addEventListener('pointercancel',stop);
 const api={slice(q){sl=q;grip.style.display=q?'block':'none';if(face)face.visible=!!q;for(const m of[gm,sm]){m.clippingPlanes=q?[pl]:null;m.needsUpdate=true}if(q)reface();go()},reface,sliceView(){const c=sl.get(),n=[-Math.sin(c.a),Math.cos(c.a)],k=n[1]>=-.01?1:-1,L=sl.S.ends(c.x,c.y,c.a);look((L[0]+L[2])/2,(L[1]+L[3])/2,Math.max(9000,Math.hypot(L[2]-L[0],L[3]-L[1])*1.33)*(small?wide()*.8:1),Math.atan2(n[0]*k,n[1]*k)+.22,.4)},paint(){if(sl)reface();if(built!=null&&built!=!!o.his&&fence.visible){build();built=!!o.his}paint()},go,
  home(){look(W/2,H/2+900,24000*wide(),.28,.74)},
  focus(b,az=.35,el=.55){look((b[0]+b[2])/2,(b[1]+b[3])/2,Math.max(b[2]-b[0],b[3]-b[1])*1.55*wide(),az,el)},
  zoom(f){v.copy(cam.position).sub(ctl.target);v.setLength(Math.min(ctl.maxDistance,Math.max(ctl.minDistance,v.length()/f)));cam.position.copy(ctl.target).add(v);ctl.update();go()},
  turn(a,b){v.copy(cam.position).sub(ctl.target);const s=new T.Spherical().setFromVector3(v);s.theta+=a;s.phi=Math.min(1.5,Math.max(.05,s.phi+b));cam.position.copy(ctl.target).add(v.setFromSpherical(s));ctl.update();go()},
  clear(f){clear=f;fence.visible=f>0;if(f>0&&built!=!!o.his){build();built=!!o.his}gm.transparent=sm.transparent=f>0;gm.opacity=Math.max(.1,1-f);sm.opacity=(1-f)*.6;gm.depthWrite=sm.depthWrite=f<.3;side.visible=f<.5;gm.needsUpdate=sm.needsUpdate=true;go()},
  size(){const w=box.clientWidth,h=box.clientHeight;if(!w)return;cam.aspect=w/h;cam.updateProjectionMatrix();r.setSize(w,h);go()}};
 let dn=null;const el=r.domElement,rc=new T.Raycaster;el.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY]});el.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7)return;const b=el.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);
  if(sl){const h=rc.intersectObject(face)[0];if(h){const S=face.userData,z=h.point.y+Y0,s=h.uv.x*S.L,u=S.unit(s,z);if(u){pick(null,null,u,z>S.gz(s)?'Mapped at the surface here':`${Math.round((S.gz(s)-z)/10)*10} m below the surface in this model`);return}}}
  if(clear>.45)for(const h of rc.intersectObjects(panels)){const S=h.object.userData,q=tx,i=h.object.material.map.image,x=h.uv.x*i.width,y=(1-h.uv.y)*i.height;const f=S.l,z=TOP-(1-h.uv.y)*(TOP-B);if(bil(f[0]+(f[2]-f[0])*h.uv.x,f[1]+(f[3]-f[1])*h.uv.x)<z)continue;q.setTransform(1,0,0,1,0,0);const u=[...S.hit].reverse().find(p=>q.isPointInPath(p[1],x,y,'evenodd'));if(u){pick(null,null,u[0],`Section ${S.n}, about ${Math.round(z/10)*10} m above sea level`);return}}
  {const h=rc.intersectObject(ground).find(h=>!sl||pl.distanceToPoint(h.point)>-1);if(h)pick(h.point.x+W/2,h.point.z+H/2)}});
 api.size();api.home();paint();return api}
