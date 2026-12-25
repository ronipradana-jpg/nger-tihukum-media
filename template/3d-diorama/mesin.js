// MESIN 3D nger.tihukum, gaya diorama kertas lipat. Jangan diubah untuk konten harian; isi harian ada di episode.js.
import * as T from 'three';
import {RoundedBoxGeometry} from 'a/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'a/environments/RoomEnvironment.js';
const D=await (await fetch('data.json')).json(); // {words:[{w,s,e,b}], beats:[start...], dur}
const B=D.beats, DUR=D.dur;
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const rr=(a,b)=>a+(b-a)*R();
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=x=>{x=cl(x);return x*x*(3-2*x)};
const lerp=(a,b,t)=>a+(b-a)*t, pop=x=>{x=cl(x);return x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const rnd=new T.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,preserveDrawingBuffer:true});
rnd.setSize(1080,1920,false);rnd.shadowMap.enabled=true;rnd.shadowMap.type=T.PCFSoftShadowMap;
rnd.toneMapping=T.ACESFilmicToneMapping;rnd.toneMappingExposure=1.05;
const sc=new T.Scene();sc.fog=new T.Fog(0xdfe3cf,26,85);
sc.environment=new T.PMREMGenerator(rnd).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.3;
const cam=new T.PerspectiveCamera(38,1080/1920,.1,200);
sc.add(new T.HemisphereLight(0xe6f0ff,0x5f5a3a,.95));
const sun=new T.DirectionalLight(0xffe0b0,2.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
// ---- tekstur
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.9,flatShading:true,...o});
const soilT=cv(2048,1536,(g,w,h)=>{const lap=['#6e3b24','#8a4f2c','#5b3126','#9b6a3c','#4c2a28','#7a4630','#3b2226'];
 for(let i=0;i<lap.length;i++){g.fillStyle=lap[i];g.beginPath();const y0=i*h/7;g.moveTo(0,h);g.lineTo(0,y0);for(let x=0;x<=w;x+=16)g.lineTo(x,(i?y0:-40)+22*Math.sin(x/w*Math.PI*2*(2+i%3)+i)+9*Math.sin(x/w*Math.PI*2*7+i*2));g.lineTo(w,h);g.fill()}
 for(let i=0;i<900;i++){const x=R()*w,y=R()*h,k=rr(5,22);g.fillStyle=R()<.5?'#ffffff12':'#00000020';g.beginPath();g.moveTo(x,y);g.lineTo(x+k,y+rr(-8,8));g.lineTo(x+k*.4,y+k*.7);g.fill()}});
soilT.wrapS=soilT.wrapT=T.RepeatWrapping;
const grassT=cv(512,512,(g,w,h)=>{g.fillStyle='#6f8f3c';g.fillRect(0,0,w,h);for(let i=0;i<12000;i++){g.strokeStyle=`hsla(${rr(65,95)},${rr(35,60)}%,${rr(20,48)}%,.6)`;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+rr(-5,5),y+rr(4,12));g.stroke()}});
grassT.wrapS=grassT.wrapT=T.RepeatWrapping;
sc.background=cv(256,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#4a86a8');q.addColorStop(.35,'#a8cfd0');q.addColorStop(.55,'#f7e2b6');q.addColorStop(1,'#f7e2b6');g.fillStyle=q;g.fillRect(0,0,w,h)});
const add=(p,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const box=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01));
// ---- tanah terpotong
const Z=2.4,X0=-16,X1=66,W=X1-X0,XC=(X0+X1)/2;
{const t=soilT.clone();t.repeat.set(W/16,1);const b=add(sc,new T.PlaneGeometry(W,12,1,1),M(0xffffff,{map:t,roughness:1,bumpMap:t,bumpScale:1}),XC,-6.22,Z);
 const g=grassT.clone();g.repeat.set(W/4,11/4);const top=add(sc,new T.PlaneGeometry(W,11),M(0xffffff,{map:g,roughness:1}),XC,0,Z-5.5);top.rotation.x=-Math.PI/2;
 add(sc,box(W,.26,.3,.1),M(0x64843a,{roughness:1}),XC,-.12,Z-.1);
 for(let i=0;i<140;i++){const s=rr(.06,.24);const m=add(sc,new T.DodecahedronGeometry(s,1),M(new T.Color().setHSL(.08,rr(.05,.2),rr(.3,.55)),{roughness:1}),rr(X0,X1),rr(-9,-.7),Z-.02);m.scale.set(1,.7,.5);m.rotation.z=R()*3}}
{const N=52000,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.022,0,0,.022,0,0,.02,.2,.03],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));
 const im=new T.InstancedMesh(g,new T.MeshStandardMaterial({side:2,roughness:1}),N),o=new T.Object3D(),c=new T.Color();
 for(let i=0;i<N;i++){const cx=[0,20,40][i%3];o.position.set(cx+rr(-7,7),0,Z-Math.pow(R(),1.4)*10.8);o.rotation.set(rr(-.4,.4),R()*6,rr(-.4,.4));o.scale.setScalar(rr(.5,1.3));o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.setHSL(rr(.19,.27),rr(.4,.6),rr(.22,.42)))}
 im.receiveShadow=true;im.frustumCulled=false;sc.add(im)}
const wood=M(0xb98a4e),leaf=[M(0x3f7a33,{roughness:1}),M(0x568f3a,{roughness:1}),M(0x2f6630,{roughness:1})];
function tree(x,z,s=1){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);sc.add(g);add(g,new T.CylinderGeometry(.12,.18,1,6),M(0x5f4230),0,.5,0);
 for(let i=0;i<4;i++){const m=add(g,new T.ConeGeometry(1.05-.2*i,1.25,8),M([0x3d6b45,0x4a7a4a,0x588a50,0x669a58][i]),0,1.4+i*.72,0);m.rotation.y=i}}
[[-5.6,-6.6,1.0],[-7.4,-5.4,1.2],[6.4,-6.4,1.1],[8,-5,1.2],[13.6,-6,1.1],[26.4,-6,1.1],[28.5,-5,1.3],[33.5,-6,1.1],[46.6,-6,1.1],[49,-5,1.3]].forEach(a=>tree(...a));
{const l=add(sc,new T.PlaneGeometry(170,40,60,14),new T.MeshStandardMaterial({color:0x4d9aa8,flatShading:true,roughness:.35,metalness:.1}),20,-.5,-30);l.rotation.x=-Math.PI/2;const p=l.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,rr(-.12,.12));l.geometry.computeVertexNormals();l.castShadow=false}
for(const [x,h,w,c] of[[-14,9,12,0x5f8a7a],[-2,6,10,0x74a08a],[9,10,13,0x5f8a7a],[22,7,12,0x74a08a],[34,11,14,0x5f8a7a],[47,8,12,0x74a08a],[60,10,13,0x5f8a7a]]){const m=add(sc,new T.ConeGeometry(w,h,9,4),new T.MeshStandardMaterial({color:c,flatShading:true,fog:false,roughness:1}),x,h/2-1,-46);const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>-h/2+.1&&p.getY(i)<h/2-.1){const k=1+.22*Math.sin(i*3.1);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}m.geometry.computeVertexNormals();m.castShadow=false}
const cloudM=new T.MeshStandardMaterial({color:0xffffff,roughness:1,fog:false,flatShading:true,emissive:0xf0e6d8,emissiveIntensity:.35});const clouds=[];
for(let i=0;i<12;i++){const g=new T.Group();g.position.set(-14+i*7,rr(9,17),-34);for(let k=0;k<7;k++){const m=new T.Mesh(new T.IcosahedronGeometry(rr(1,2.1),1),cloudM);m.position.set((k-3)*1.3,rr(-.4,.7),rr(-.5,.5));m.scale.y=.45;g.add(m)}sc.add(g);clouds.push(g)}
// ---- tokoh
const skin=M(0xc98d63,{roughness:.6});const blk=M(0x15171c,{roughness:.45});
function person(o){const g=new T.Group();sc.add(g);const P={g};const hip=new T.Group();hip.position.y=.86;g.add(hip);P.hip=hip;
 const sh=M(o.shirt),pt=M(o.pants||0x2b3140);const sk=o.skin?M(o.skin,{roughness:.6}):skin;
 add(hip,box(.52,.26,.34,.12),pt,0,.04,0);const to=new T.Group();to.position.y=.1;hip.add(to);P.to=to;
 const b=add(to,new T.CapsuleGeometry(.3,.38,3,10),o.jacket?M(o.jacket):sh,0,.4,0);b.scale.set(1.05*(o.fat||1),1,.72*(o.fat||1));
 if(o.jacket){const m=add(to,new T.CapsuleGeometry(.3,.36,8,28),sh,0,.42,.02);m.scale.set(.42,.98,.72);const tie=add(to,box(.075,.42,.03,.01),M(o.tie||0xFFC61A),0,.43,.235)}
 else if(!o.polos){for(let i=0;i<3;i++)add(to,new T.SphereGeometry(.022,6,5),M(0xe9d9b0),0,.28+i*.14,.225*(o.fat||1))}
 const hd=new T.Group();hd.position.y=.95;to.add(hd);P.hd=hd;add(hd,new T.CylinderGeometry(.1,.12,.12,8),sk,0,0,0);
 const h=add(hd,new T.SphereGeometry(.37,14,11),sk,0,.36,0);h.scale.set(1,1.05,.94);
 for(const s of[-1,1]){add(hd,new T.SphereGeometry(.075,14,10),sk,s*.36,.34,0);
  const e=add(hd,new T.SphereGeometry(.05,14,10),blk,s*.13,.38,.315);e.scale.set(.85,1.25,.5);e.castShadow=false;(P.eyes??=[]).push(e);
  const w=add(hd,new T.SphereGeometry(.014,8,6),new T.MeshBasicMaterial({color:0xffffff}),s*.13+.015,.405,.345);w.castShadow=false;
  const br=add(hd,box(.13,.03,.03,.01),blk,s*.13,.5,.315);(P.brow??=[]).push(br);
  if(o.glasses){const r=add(hd,new T.TorusGeometry(.105,.014,8,24),blk,s*.13,.38,.345);r.castShadow=false}}
 if(o.glasses)add(hd,box(.05,.015,.015,.004),blk,0,.39,.36);
 const no=add(hd,new T.SphereGeometry(.045,12,8),sk,0,.29,.35);
 P.mo=add(hd,new T.TorusGeometry(.07,.013,8,16,Math.PI),M(0x5b2420),0,.205,.315);P.mo.castShadow=false;
 const hr=o.hair?M(o.hair):blk;const ha=add(hd,new T.SphereGeometry(.385,14,9,0,6.3,0,1.35),hr,0,.38,-.035);
 if(o.peci){add(hd,new T.CylinderGeometry(.335,.355,.27,32),M(0x0d0f14,{roughness:.9}),0,.7,-.01)}
 if(o.cap){const c=M(o.cap);add(hd,new T.SphereGeometry(.39,28,14,0,6.3,0,1.4),c,0,.41,-.02);const v=add(hd,new T.CylinderGeometry(.27,.27,.035,24),c,0,.5,.3)}
 if(o.caping){const m=add(hd,new T.ConeGeometry(.62,.36,12,1,true),M(0xd9b56a,{side:2}),0,.76,0);add(hd,new T.TorusGeometry(.6,.025,5,12),M(0xa8823f),0,.59,0).rotation.x=Math.PI/2}
 if(o.pith){add(hd,new T.SphereGeometry(.4,12,7,0,6.3,0,1.45),M(o.pith),0,.5,0);const v=add(hd,new T.CylinderGeometry(.46,.56,.07,14),M(o.pith),0,.53,.03);add(hd,new T.CylinderGeometry(.41,.43,.07,14),M(0x5b3a22),0,.59,.01)}
 if(o.kain){const c=M(o.kain);add(hd,new T.CylinderGeometry(.37,.385,.17,12),c,0,.58,-.02);add(hd,new T.ConeGeometry(.1,.26,5),c,.3,.72,-.1).rotation.z=-.5}
 if(o.kumis){for(const s of[-1,1]){const m=add(hd,box(.13,.045,.05,.02),M(o.kumis),s*.065,.255,.355);m.rotation.z=-s*.25}}
 if(o.sarung){add(hip,new T.CylinderGeometry(.3,.37,.5,10),M(o.sarung),0,-.16,0)}
 if(o.ulos){const u=cv(256,64,(g,w,h)=>{g.fillStyle='#7a1f1c';g.fillRect(0,0,w,h);g.fillStyle='#17120f';g.fillRect(0,0,w,14);g.fillRect(0,h-14,w,14);g.fillStyle='#f0e2c0';for(let i=0;i<w;i+=16){g.fillRect(i,24,8,5);g.fillRect(i+8,34,8,5)}});const m=add(to,new T.TorusGeometry(.43,.085,4,20),new T.MeshStandardMaterial({map:u,roughness:1,flatShading:true}),0,.42,0);u.wrapS=T.RepeatWrapping;u.repeat.set(4,1);m.scale.set(.88,1.02,1.9);m.rotation.set(0,0,0);m.rotation.y=Math.PI/2;m.rotation.x=-.62;m.rotation.order='ZYX'}
 if(o.bun){add(hd,new T.SphereGeometry(.17,18,14),hr,0,.8,-.12);}
 P.arm=[];P.leg=[];const slv=o.jacket?M(o.jacket):sh;
 for(const s of[-1,1]){const a=new T.Group();a.position.set(s*.34*(o.fat||1),.66,0);to.add(a);add(a,new T.CapsuleGeometry(.095,.26,2,8),slv,0,-.16,0);const f=new T.Group();f.position.y=-.36;a.add(f);add(f,new T.CapsuleGeometry(.08,.2,2,8),o.jacket?slv:sk,0,-.12,0);const hn=add(f,new T.SphereGeometry(.095,16,12),sk,0,-.32,0);a.f=f;a.h=hn;P.arm.push(a);
  const l=new T.Group();l.position.set(s*.14,0,0);hip.add(l);add(l,new T.CapsuleGeometry(.125,.26,2,8),pt,0,-.2,0);const k=new T.Group();k.position.y=-.4;l.add(k);add(k,new T.CapsuleGeometry(.11,.22,2,8),pt,0,-.17,0);add(k,box(.21,.13,.36,.06),M(o.shoe||0x1b1b1f),0,-.39,.06);l.k=k;P.leg.push(l)}
 return P}
function reset(P,t,ph=0){P.g.visible=true;P.g.scale.setScalar(1);P.g.rotation.set(0,0,0);P.hip.position.y=.86+.012*Math.sin(t*3+ph);P.to.rotation.set(0,.03*Math.sin(t*1.3+ph),0);P.hd.rotation.set(.04*Math.sin(t*1.7+ph),.12*Math.sin(t*.9+ph),0);
 P.arm.forEach((a,i)=>{const s=i?1:-1;a.rotation.set(.06*Math.sin(t*2+ph),0,s*.14);a.f.rotation.set(-.25,0,0)});P.leg.forEach(l=>{l.rotation.set(0,0,0);l.k.rotation.set(0,0,0)});
 const bl=((t+ph+.6)%2.7)<.12?.12:1;P.eyes.forEach(e=>e.scale.y=1.25*bl);mood(P,1)}
function mood(P,m){P.mo.rotation.z=m>0?Math.PI:0;P.mo.scale.y=m>0?1:.55;P.mo.position.y=m>0?.235:.17;P.brow.forEach((b,i)=>{b.rotation.z=m>0?0:(i?-1:1)*.35;b.position.y=m>0?.5:.51})}
function walk(P,t){const w=t*9;P.leg.forEach((l,i)=>{const a=Math.sin(w+i*Math.PI);l.rotation.x=a*.65;l.k.rotation.x=Math.max(0,Math.sin(w+i*Math.PI+1.9))*.8});P.arm.forEach((a,i)=>a.rotation.x=-Math.sin(w+i*Math.PI)*.5);P.hip.position.y=.85+.05*Math.abs(Math.cos(w))}
function arm(P,i,x,z=0,f=-.4){P.arm[i].rotation.x=x;P.arm[i].rotation.z=(i?1:-1)*(.12+z);P.arm[i].f.rotation.x=f}
const talk=(P,t)=>{P.mo.scale.y=.4+.7*Math.abs(Math.sin(t*11))};
// ---- kertas
const tx=(g,s,size,col,x,y,a='center')=>{g.font=`400 ${size}px Alfa`;const m=g.canvas.width*.9,w=g.measureText(s).width;if(w>m)g.font=`400 ${size*m/w}px Alfa`;g.fillStyle=col;g.textAlign=a;g.fillText(s,x,y)};
await document.fonts.load('400 40px Alfa');
const lines=(g,x,y,w,n,st,c='#b9b3a2')=>{for(let i=0;i<n;i++){g.fillStyle=c;g.fillRect(x,y+i*st,w*(i==n-1?.6:1),8)}};
function paper(t,w,h,d=.03,back=0xf3ecd6){const g=new T.Group();const m=add(g,new T.BoxGeometry(w,h,d),[0,0,0,0].map(()=>M(back)).concat([M(0xffffff,{map:t,roughness:.6}),M(back)]));sc.add(g);return g}
// ---- properti siap pakai (panggil dari episode.js)
export function kantor(x=20,nama='KANTOR PERTANAHAN'){const off=new T.Group();off.position.set(x,0,-1.6);sc.add(off);
{const wl=M(0xf1ead8),nv=M(0x1c3f7a);add(off,box(5,2.9,2.4,.05),wl,0,1.45,-.6);add(off,box(5.5,.3,3,.05),nv,0,3.0,-.5);const rf=add(off,new T.ConeGeometry(3.7,1.2,4),M(0xb4512e),0,3.75,-.5);rf.rotation.y=Math.PI/4;rf.scale.z=.62;
 for(const x of[-2.2,-1,1,2.2])add(off,new T.CylinderGeometry(.11,.13,2.7,16),M(0xffffff),x,1.4,.85);add(off,box(5.4,.2,1.4,.04),M(0xc9c3b4),0,.1,.8);
 add(off,box(1,1.8,.08,.03),M(0x5b3a22),0,1.1,.62);for(const x of[-1.65,1.65])add(off,box(.85,.95,.08,.03),M(0x8fc4e0,{roughness:.15,metalness:.2}),x,1.5,.62);
 const sg=add(off,new T.BoxGeometry(4.3,.56,.08),[nv,nv,nv,nv,M(0xffffff,{map:cv(1400,180,(g,w,h)=>{g.fillStyle='#1c3f7a';g.fillRect(0,0,w,h);tx(g,nama,Math.min(118,2000/nama.length*1.05),'#FFD02E',w/2,132)})}),nv],0,3.62,1.15);sg.scale.set(1.12,1.25,1);}
return off}
export function meja(x=40,nama='PPAT'){{const g=new T.Group();g.position.set(x,0,.3);sc.add(g);add(g,box(3.4,.12,1.2,.04),M(0x8a5a32,{roughness:.4}),0,.98,0);add(g,box(3.1,.9,.08,.03),M(0x74492a),0,.5,.45);for(const s of[-1,1])add(g,box(.12,.95,1,.03),M(0x74492a),s*1.55,.48,0);
 const w=M(0x1c3f7a);add(g,new T.BoxGeometry(1.5,.42,.06),[w,w,w,w,M(0xffffff,{map:cv(700,196,(q,a,b)=>{q.fillStyle='#FFD02E';q.fillRect(0,0,a,b);tx(q,nama,Math.min(170,900/nama.length),'#12161F',a/2,158)})}),w],0,.6,.52);
 // latar kantor kecil
 add(g,box(6.4,3.6,.15,.04),M(0xe9dfc8),0,1.8,-2.2);for(let r=0;r<3;r++){add(g,box(2.2,.07,.35,.02),M(0x8a5a32),-1.7,1.5+r*.6,-1.95);for(let i=0;i<11;i++)add(g,box(.14,.42,.25,.02),M([0xa8342e,0x1c3f7a,0x2f7d57,0xe8a91c,0x6f4a8e][(i*3+r)%5]),-2.65+i*.18,1.76+r*.6,-1.95)}
 add(g,box(6.4,.06,3.2,.02),M(0xb98a5e,{roughness:.5}),0,.02,-.7)}}
export function papanTanah(judul,a,b){ // papan di bawah tanah x=0: depan merah (a), belakang hijau (b)
const pl=(n,c)=>cv(1200,620,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.strokeStyle='#ffffffcc';g.lineWidth=14;g.strokeRect(30,30,w-60,h-60);tx(g,judul,78,'#ffffffdd',w/2,190);tx(g,n,n.length>5?210:240,'#fff',w/2,440)});
const plaque=new T.Group();plaque.position.set(0,-1.75,Z+.02);sc.add(plaque);
{const side=M(0x8a8f98);const m=new T.Mesh(new T.BoxGeometry(3.9,2.0,.3),[side,side,side,side,M(0xffffff,{map:pl(a,'#a8342e')}),M(0xffffff,{map:pl(b,'#1f8a55')})]);m.castShadow=true;plaque.add(m);
 plaque.m=m; plaque.fr=add(sc,box(4.3,2.4,.16,.08),M(0x4a3020),0,-1.75,Z-.04);}
const roots=[];for(const s of[-1,1]){const r=add(sc,new T.CylinderGeometry(.05,.05,.7,10),M(0x9aa0aa,{metalness:.6,roughness:.4}),s*1.5,-.3,Z+.02);roots.push(r)}
 return {atur(tampil,skala=1,balik=0){plaque.visible=plaque.fr.visible=tampil;roots.forEach(r=>r.visible=tampil);plaque.scale.setScalar(Math.max(.01,skala));plaque.fr.scale.setScalar(Math.max(.01,skala));plaque.m.rotation.y=Math.PI*balik;plaque.position.z=Z+.1+Math.sin(Math.PI*balik)*2.1}}}
export function patokBatas(){const pk=[[-2.2,Z-.02],[2.2,Z-.02],[2.2,-2.6],[-2.2,-2.6]].map(([x,z])=>{const g=new T.Group();sc.add(g);add(g,box(.24,1.7,.24,.04),M(0xe8e4da),0,-.15,0);add(g,box(.25,.3,.25,.04),M(0xc8322b),0,.58,0);g.userData={x,z};return g});
const dash=[];for(let e=0;e<4;e++){const a=pk[e].userData,b=pk[(e+1)%4].userData;for(let i=0;i<9;i++){const u=(i+.5)/9;const m=add(sc,box(e%2?.08:.3,.05,e%2?.3:.08,.02),new T.MeshStandardMaterial({color:0xFFD02E,emissive:0xFFB800,emissiveIntensity:.6}),lerp(a.x,b.x,u),.16,lerp(a.z,b.z,u));m.userData={e,u};dash.push(m)}}
return {pk,dash}}
export function kacaPembesar(){const mag=new T.Group();sc.add(mag);add(mag,new T.TorusGeometry(.48,.07,12,36),M(0x12161F,{roughness:.3}));add(mag,new T.CylinderGeometry(.07,.09,.8,14),M(0xe8a91c),.62,-.62,0).rotation.z=Math.PI/4;const gl=add(mag,new T.CircleGeometry(.46,36),new T.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.28,roughness:.05}));gl.castShadow=false;
return mag}
export function capStempel(){const stamp=new T.Group();sc.add(stamp);add(stamp,new T.CylinderGeometry(.07,.09,.35,16),M(0x7a3b1d,{roughness:.4}),0,.28,0);add(stamp,new T.SphereGeometry(.11,16,12),M(0x7a3b1d,{roughness:.4}),0,.48,0);add(stamp,new T.CylinderGeometry(.17,.17,.1,24),M(0xc8322b),0,.05,0);
const seal=add(sc,new T.CylinderGeometry(.13,.13,.012,28),M(0xc8322b));
return {stamp,seal}}
const ex=new T.ExtrudeGeometry(new T.Shape([[-.5,.05],[-.32,.22],[-.12,.02],[.36,.5],[.54,.32],[-.12,-.34]].map(p=>new T.Vector2(...p))),{depth:.14,bevelSize:.03,bevelThickness:.03,bevelSegments:3});
const ck=()=>{const m=new T.Mesh(ex,M(0x0fa04a,{emissive:0x04501f,emissiveIntensity:.5}));m.castShadow=false;sc.add(m);return m};
const cr=()=>{const g=new T.Group();for(const s of[-1,1])add(g,box(1.05,.24,.18,.05),M(0xe23b33,{emissive:0x7a0d0a,emissiveIntensity:.5})).rotation.z=s*Math.PI/4;g.children.forEach(m=>m.castShadow=false);sc.add(g);return g};

export const centang=ck,silang=cr;
// ---- label kuning
const ov=document.getElementById('ov'),tags=[];
function tag(s,b,off0,len,fn){const e=document.createElement('div');e.className='o tag';e.textContent=s;ov.appendChild(e);tags.push({e,b,off0,len,fn})}
const v=new T.Vector3();
export const diKepala=(P,h=2.45)=>()=>v.set(P.g.position.x,h,P.g.position.z);
export const diTitik=(x,y,z)=>()=>v.set(x,y,z);
export const diAtas=(o,dy)=>()=>v.copy(o.position).add(new T.Vector3(0,dy,0));
export const hold=(o,P,i,dz=.12,dy=.1)=>{P.g.updateMatrixWorld(true);P.arm[i].h.getWorldPosition(o.position);o.position.z+=dz;o.position.y+=dy;o.rotation.set(-.08,P.g.rotation.y*.6,0);o.visible=true;o.scale.setScalar(1)};
export const show=(o,k)=>{o.visible=k>.001;o.scale.setScalar(Math.max(.001,k))};
export const panjang=b=>(b<B.length-1?B[b+1]:DUR)-B[b];
// ---- jalankan episode
export function jalankan({K,adegan,props,tokoh,sebelum,hukum,teksBawah=[]}){
window.frame=t=>{
 let b=0;while(b<B.length-1&&t>=B[b+1])b++;const s=t-B[b],L=panjang(b),u=cl(s/L);
 for(const p of props)p.visible=false;for(const p of tokoh)p.g.visible=false;clouds.forEach((c,i)=>c.position.x=-14+i*7+t*.12);
 if(sebelum)sebelum({b,t,s,L,u});adegan[b]({t,s,L,u});
 // kamera
 const e=ss(u),k=K[b],p=[0,1,2].map(i=>lerp(k[0][i],k[2][i],e)),a=[0,1,2].map(i=>lerp(k[1][i],k[3][i],e));
 const q=b&&Math.abs(K[b-1][2][0]-k[0][0])<8?1-ss(s/.45):0;if(q>0){const o=K[b-1];for(let i=0;i<3;i++){p[i]=lerp(p[i],o[2][i],q);a[i]=lerp(a[i],o[3][i],q)}}
 cam.position.set(...p);cam.lookAt(...a);cam.updateMatrixWorld();
 sun.target.position.set(a[0],0,0);sun.position.set(a[0]+7,11,12);
 rnd.render(sc,cam);
 // overlay
 for(const g of tags){const k=g.b==b?pop((s-g.off0)/.25)*(s>g.off0+g.len?0:1):0;g.e.style.display=k>0?'':'none';if(k>0){g.fn().project(cam);const w=g.e.offsetWidth,x=cl((v.x+1)*540,w/2+30,1050-w/2),y=(1-v.y)*960;g.e.style.transform=`translate(${x-w/2}px,${y-g.e.offsetHeight-26}px) scale(${k})`}}
 const c=D.caps.find(c=>t>=c.s&&t<c.e);const el=document.getElementById('cap');el.style.top=1465+'px';if(c){let h=0;c.w.forEach((w,i)=>{if(t>=w.s)h=i});el.innerHTML=c.w.map((w,i)=>`<span class="${i==h?'h':''}">${w.t}</span>`).join(' ');el.style.transform=`scale(${.9+.1*pop((t-c.s)/.15+.3)})`}else el.innerHTML='';
 const lw=document.getElementById('law'),hk=hukum&&b>=hukum.dari&&b<=hukum.sampai&&(b>hukum.dari||s>L*.3);lw.style.display=hk?'':'none';if(hk){lw.innerHTML='<small>Dasar hukum</small>'+hukum.teks;lw.style.transform=`translateX(-50%) scale(${b==hukum.dari?pop((s-L*.3)/.25):1})`}
 document.getElementById('end').style.display=b==B.length-1?'':'none';
};

if(adegan.length!==B.length||K.length!==B.length)throw new Error(`Jumlah adegan ${adegan.length} / kamera ${K.length} harus = baris narasi ${B.length}`);
window.ready=1}
export function prasasti(tulisan,x){ // batu bertulisan di lapisan tanah
const g=new T.Group();g.position.set(x,-.86,Z+.05);sc.add(g);const bt=M(0xa79f93);const m=add(g,box(3.5,.92,.34,.1),bt);
 add(g,new T.PlaneGeometry(3.3,.78),new T.MeshStandardMaterial({map:cv(1100,260,(c,w,h)=>{c.fillStyle='#a79f93';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=R()<.5?'#00000012':'#ffffff14';c.fillRect(R()*w,R()*h,rr(3,20),rr(2,7))}c.font='400 100px Alfa';const z=Math.min(150,1000/c.measureText(tulisan).width*100);tx(c,tulisan,z,'#ffffff55',w/2+4,h/2+z*.37+4);tx(c,tulisan,z,'#3a2a24',w/2,h/2+z*.37)}),roughness:1}),0,0,.176);return g}
export {T,D,B,DUR,Z,R,rr,cl,ss,lerp,pop,sc,cv,M,add,box,tree,person,reset,mood,walk,arm,talk,tx,lines,paper,tag};
