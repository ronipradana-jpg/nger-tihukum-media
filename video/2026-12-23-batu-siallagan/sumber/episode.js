// EPISODE: Batu Persidangan Siallagan, pengadilan adat Batak
import {T,B,Z,R,rr,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,prasasti,centang,silang,jalankan} from './mesin.js';
// TOKOH
const host=person({shirt:0xf3ead6,pants:0x33414f,ulos:1,hair:0x1c1512,shoe:0x6b4a30});
const raja=person({shirt:0x1b1718,pants:0x7a1f1c,kain:0x9c241f,ulos:1,kumis:0x8f8a84,fat:1.12,skin:0xa86f48,sarung:0x7a1f1c,polos:1});
const datu=person({shirt:0xe5dcc4,pants:0xd9cfb6,kain:0xf0e6cc,skin:0x9c6642,kumis:0xe8e4da,sarung:0x2b2320,polos:1});
const terdakwa=person({shirt:0x8a7a5a,pants:0x5a4a3a,hair:0x15100e,skin:0xb57b52,polos:1});
const korban=person({shirt:0x3f7f86,pants:0x46382e,hair:0x2a1c16,skin:0xc08a60,sarung:0x3a2a4a,polos:1});
const penA=person({shirt:0xd08a2e,pants:0x3a2f28,kain:0x23306b,skin:0xa9714a,sarung:0x23306b,polos:1});
const penB=person({shirt:0x5b7d3a,pants:0x3a2f28,kain:0x6b2323,skin:0xb57b52,sarung:0x6b2323,polos:1});
const tokoh=[host,raja,datu,terdakwa,korban,penA,penB];
// BATU SIDANG
const batu=[M(0x9b9a94),M(0x8b8b87),M(0xaaa79e)];const CX=0,CZ=-1.9,RD=1.85;
function kursi(p,x,z,ry,i=0){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);add(g,box(.7,.46,.6,.09),batu[i%3],0,.23,0);add(g,box(.7,.95,.17,.08),batu[(i+1)%3],0,.62,-.3);return g}
const sudut=[0,40,-40,80,-80,118,-118,150,-150].map(d=>d*Math.PI/180);
const posK=sudut.map(a=>[CX+Math.sin(a)*RD,CZ-Math.cos(a)*RD,-a]);
const kur=posK.map(([x,z,r],i)=>kursi(sc,x,z,r,i));
const meja=new T.Group();meja.position.set(CX,0,CZ);sc.add(meja);add(meja,new T.CylinderGeometry(.62,.55,.16,9),batu[2],0,.55,0);add(meja,new T.CylinderGeometry(.26,.34,.5,8),batu[1],0,.25,0);
// RUMAH BOLON
function rumah(x,z,ry,s=1){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);sc.add(g);const k=M(0x4a2f22),mr=M(0x8f2a20);
 for(const a of[-1.15,0,1.15])for(const b of[-1.4,0,1.4])add(g,new T.CylinderGeometry(.11,.13,1.1,7),k,a,.55,b);
 add(g,box(2.8,.2,3.3,.04),k,0,1.15,0);add(g,box(2.6,.95,3.0,.04),mr,0,1.7,0);
 const gor=(w,h,f)=>cv(w,h,(c,W,H)=>{c.fillStyle='#8f2a20';c.fillRect(0,0,W,H);const cc=['#f3ead6','#17120f'];for(let r=0;r<f;r++){const y=(r+.5)*H/f;for(let i=-1;i<W/50+1;i++){c.strokeStyle=cc[(r+i+99)%2];c.lineWidth=8;c.beginPath();c.arc(i*50+(r%2)*25,y,17,0,4.6);c.stroke();c.beginPath();c.arc(i*50+(r%2)*25+20,y,8,2,6.5);c.stroke()}}});
 add(g,new T.PlaneGeometry(2.6,.9),new T.MeshStandardMaterial({map:gor(780,270,3),roughness:1}),0,1.7,1.515);add(g,box(.62,.6,.05,.02),M(0x2a1a14),0,1.62,1.53);
 const N=12,P=[],I=[];for(let i=0;i<=N;i++){const u=i/N*2-1,zz=u*2.5,rd=3.55+1.05*u*u,ev=2.15+.42*u*u,hw=1.75-.12*u*u;P.push(-hw,ev,zz, 0,rd,zz, hw,ev,zz);if(i<N){const a=i*3;I.push(a,a+1,a+3, a+1,a+4,a+3, a+1,a+2,a+4, a+2,a+5,a+4)}}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(P,3));rg.setIndex(I);rg.computeVertexNormals();add(g,rg,M(0x6d5238,{side:2}));
 const tri=new T.Shape([new T.Vector2(-1.5,2.2),new T.Vector2(1.5,2.2),new T.Vector2(0,4.05)]);const tg=new T.ShapeGeometry(tri);const uv=tg.attributes.uv,pp=tg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+1.5)/3,(pp.getY(i)-2.2)/1.85);add(g,tg,new T.MeshStandardMaterial({map:gor(700,430,5),roughness:1,side:2}),0,0,1.75);
 for(const zz of[2.5,-2.5]){const h=add(g,new T.ConeGeometry(.08,.6,5),M(0xf3ead6),0,4.75,zz);h.rotation.x=zz>0?.6:-.6}
 return g}
rumah(3.7,-6.1,-.35,.95);rumah(20,-2.2,0,1.12);rumah(15.6,-5.6,.3,.9);rumah(24.6,-5.8,-.3,.9);
// POHON HARIARA
{const g=new T.Group();g.position.set(-3.1,0,-5.4);sc.add(g);const k=M(0x6b5140);add(g,new T.CylinderGeometry(.35,.6,3,8),k,0,1.5,0);for(let i=0;i<7;i++){const a=i*.9,m=add(g,new T.CylinderGeometry(.05,.1,2.4,5),k,Math.cos(a)*.62,1.2,Math.sin(a)*.62);m.rotation.z=Math.cos(a)*.2}
 for(let i=0;i<15;i++){const a=i*2.4,r=.4+i*.12;add(g,new T.IcosahedronGeometry(rr(.75,1.15),1),M([0x3c6a34,0x4d7f3b,0x5f9143][i%3]),Math.cos(a)*r,3.6+rr(-.3,1.3),Math.sin(a)*r*.8)}}
// MUSEUM
{const g=new T.Group();g.position.set(40,0,-3.4);sc.add(g);const w=M(0xf4efe4),n=M(0x5a1f1a);add(g,box(6.2,3.4,1.4,.05),w,0,1.7,-.8);add(g,box(6.6,.35,2.2,.05),n,0,3.5,-.5);for(const x of[-2.7,-1.35,1.35,2.7])add(g,new T.CylinderGeometry(.17,.2,3.3,8),w,x,1.65,.25);add(g,box(6.8,.2,2.4,.04),M(0xcfc7b6),0,.1,0);
 add(g,new T.PlaneGeometry(5.6,.62),new T.MeshStandardMaterial({map:cv(1500,166,(c,W,H)=>{c.fillStyle='#5a1f1a';c.fillRect(0,0,W,H);tx(c,'MUSEUM MAHKAMAH AGUNG',88,'#f3e3bd',W/2,114)}),roughness:1}),0,4.02,.62);add(g,box(5.8,.8,.12,.03),n,0,4.02,.54);add(g,box(1.2,2,.08,.02),M(0x3a2a24),0,1.2,-.08)}
const alas=new T.Group();alas.position.set(40.75,0,.5);sc.add(alas);add(alas,box(2.3,.8,1.7,.05),M(0x5a1f1a),0,.4,0);{const m=new T.Group();m.scale.setScalar(.36);m.position.set(0,.8,.62);alas.add(m);posK.forEach(([x,z,r],i)=>kursi(m,x,z,r,i));add(m,new T.CylinderGeometry(.62,.55,.5,9),batu[2],0,.3,CZ)}
{const gl=new T.Mesh(new T.BoxGeometry(2.1,1,1.6),new T.MeshStandardMaterial({color:0xcfeaf0,transparent:true,opacity:.17,roughness:.05}));gl.position.set(0,1.3,0);alas.add(gl)}
// PROPERTI
const kal=paper(cv(700,860,(g,w,h)=>{g.fillStyle='#d9b56a';g.fillRect(0,0,w,h);g.strokeStyle='#5a3a1a';g.lineWidth=12;g.strokeRect(14,14,w-28,h-28);tx(g,'HARI BAIK',92,'#5a1f1a',w/2,130);g.lineWidth=6;for(let r=0;r<5;r++)for(let c=0;c<5;c++){const x=65+c*116,y=190+r*124;g.strokeRect(x,y,106,112);if(r==2&&c==3){g.fillStyle='#b32a20';g.fillRect(x+4,y+4,98,104)}else{g.beginPath();const k=(r*5+c)%4;if(k==0)g.arc(x+53,y+56,22,0,6.3);if(k==1){g.moveTo(x+30,y+30);g.lineTo(x+76,y+82)}if(k==2){g.moveTo(x+30,y+82);g.lineTo(x+53,y+30);g.lineTo(x+76,y+82)}if(k==3){g.moveTo(x+28,y+56);g.lineTo(x+78,y+56)}g.stroke()}}}),1.35,1.66,.08,0xb98a4e);
function karung(){const g=new T.Group();sc.add(g);const c=M(0xd8c08a);const b=add(g,new T.SphereGeometry(.36,9,7),c,0,.32,0);b.scale.set(1,1,.8);add(g,new T.CylinderGeometry(.16,.1,.18,8),c,0,.72,0);add(g,new T.TorusGeometry(.11,.03,5,9),M(0x7a1f1c),0,.64,0).rotation.x=Math.PI/2;return g}
const kr=[0,1,2,3,4].map(karung);
const tongkat=new T.Group();sc.add(tongkat);add(tongkat,new T.CylinderGeometry(.04,.055,2.3,6),M(0x3a251a),0,1.15,0);for(let i=0;i<4;i++)add(tongkat,new T.IcosahedronGeometry(.1-.012*i,0),M(i%2?0x7a1f1c:0x5a3a24),0,1.2+i*.27,0);add(tongkat,new T.ConeGeometry(.12,.3,6),M(0x17120f),0,2.4,0);
const pasung=new T.Group();sc.add(pasung);add(pasung,box(2.3,.26,.22,.04),M(0x7d5a38),0,.42,0);add(pasung,box(2.3,.26,.22,.04),M(0x6b4a2c),0,.15,0);for(const s of[-1,1])add(pasung,box(.16,.75,.3,.03),M(0x4a2f22),s*1.1,.36,0);
const pedang=new T.Group();sc.add(pedang);add(pedang,box(.13,1.35,.035,.01),M(0xc9ced2,{metalness:.7,roughness:.35}),0,.7,0);add(pedang,box(.46,.09,.1,.02),M(0xc79a3a),0,1.4,0);add(pedang,box(.09,.36,.09,.03),M(0x3a251a),0,1.6,0);add(pedang,new T.IcosahedronGeometry(.08,0),M(0xc79a3a),0,1.8,0);
const X=silang(),C=[centang(),centang()];
const st=['RUANG SIDANG BATAK','HUTA SIALLAGAN','RAJA DAN DATU','DUA PENASIHAT','GANTI 4 KALI','JADI BUDAK','DIPASUNG','HUKUMAN MATI','BERAKHIR','MASIH ADA','SEJARAH HUKUM SUMUT'].map((s,i)=>prasasti(s,i==5?20.1:i==6?20.45:i==9?40:0));
const props=[kal,...kr,tongkat,pasung,pedang,X,...C,...st];
// LABEL
tag('Kursi batu',1,1.8,9,diTitik(-1.55,1.45,-1.2));tag('Pohon hariara',1,panjang(1)*.68,9,diTitik(-2.6,4.0,-5));
tag('Raja',2,.3,9,diTitik(0,2.35,-3.6));tag('Datu',2,panjang(2)*.5,9,diKepala(datu,2.6));
tag('Penasihat terdakwa',3,.9,9,diKepala(penA,2.55));tag('Penasihat korban',3,panjang(3)*.62,9,diKepala(penB,2.55));
tag('Terdakwa',4,.2,1.6,diKepala(terdakwa));tag('Korban',4,.5,1.6,diKepala(korban));
tag('Pasung',6,panjang(6)*.4,9,diTitik(20,1.95,.9));tag('Musyawarah',6,panjang(6)*.62,9,diTitik(22,2.75,.2));
tag('Replika',9,panjang(9)*.45,9,diTitik(40.9,2.05,.5));
// KAMERA
const K=[
 [[0.0,3.25,15.62],[0.0,-0.05,0.0],[0.3,2.85,13.48],[0.0,-0.1,0.0]],
 [[-2.6,3.05,15.62],[-0.3,0.2,0.0],[1.6,3.25,15.19],[0.0,0.2,0.0]],
 [[0.0,3.45,13.48],[0.0,-0.15,0.0],[0.0,3.05,12.2],[0.0,-0.2,0.0]],
 [[0.8,2.45,14.12],[0.0,-0.2,0.0],[-0.3,2.25,12.41],[0.0,-0.2,0.0]],
 [[-0.5,2.25,13.7],[0.0,-0.25,0.0],[0.3,2.05,12.41],[0.0,-0.25,0.0]],
 [[19.2,2.05,13.91],[19.8,-0.1,0.0],[20.4,1.95,12.84],[20.2,-0.1,0.0]],
 [[21.0,2.15,14.34],[20.4,-0.05,0.0],[20.5,1.95,13.2],[20.5,-0.1,0.0]],
 [[0.0,3.05,12.84],[0.0,-0.2,0.0],[0.0,2.35,12.2],[0.0,-0.45,0.0]],
 [[0.0,1.45,13.48],[0.0,-0.45,0.0],[0.0,1.05,12.84],[0.0,-0.7,0.0]],
 [[39.0,2.05,15.62],[40.0,0.2,0.0],[40.3,1.95,13.48],[40.2,0.15,0.0]],
 [[0.0,2.55,14.34],[0.0,-0.05,0.0],[0.0,2.25,12.2],[0.0,-0.1,0.0]]];
// ADEGAN
const duduk=(P,i,t,ph)=>{const[x,z,r]=posK[i];reset(P,t,ph);P.g.position.set(x,0,z);P.g.rotation.y=r;P.g.position.x+=Math.sin(r)*.06;P.hip.position.y=.64;P.leg.forEach(l=>{l.rotation.x=-1.45;l.k.rotation.x=1.45});arm(P,0,-.5,0,-.7);arm(P,1,-.5,0,-.7)};
const di=(P,x,z,ry,t,ph=0)=>{reset(P,t,ph);P.g.position.set(x,0,z);P.g.rotation.y=ry};
const bawa=(o,x,y,z,k=1)=>{o.visible=k>.001;o.position.set(x,y,z);o.scale.setScalar(Math.max(.001,k));o.rotation.set(0,0,0)};
const adegan=[
 ({t,s,L})=>{di(host,-.1,.9,.1,t);arm(host,1,-1.0,.7,-.3);arm(host,0,-.8-.15*Math.sin(t*4),.2,-.8);kur.forEach((k,i)=>k.scale.setScalar(Math.max(.001,s<.05?1:pop((s-.0-i*.0)/.01))))},
 ({t,s,L})=>{di(host,1.7,1.0,-.75,t);arm(host,0,-1.45,.35,-.1);const f=Math.floor(cl((s-1.6)/.16,0,9));kur.forEach((k,i)=>k.position.y=(s>1.6&&i==f)?.18:0)},
 ({t,s,L})=>{duduk(raja,0,t,1);if(s<L*.45){arm(raja,1,-1.7,.2,-.7);talk(raja,t)}duduk(penA,3,t,2);duduk(penB,4,t,3);di(datu,1.35,.9,-.35,t,4);arm(datu,1,-1.0,.25,-.5);bawa(tongkat,0,0,0);datu.g.updateMatrixWorld(true);datu.arm[1].h.getWorldPosition(tongkat.position);tongkat.position.y=0;tongkat.position.z+=.05;
  show(kal,pop((s-L*.5)/.35));kal.position.set(-.95,1.35,1.0);kal.rotation.set(0,.12,0);arm(datu,0,s>L*.5?-1.4:-.3,.1,-.1);show(C[0],pop((s-L*.72)/.3)*.62);C[0].position.set(-.35,.72,1.35)},
 ({t,s,L})=>{duduk(raja,0,t,1);di(terdakwa,-.55,.7,.1,t,2);mood(terdakwa,-1);terdakwa.hd.rotation.x=.2;di(korban,.6,.7,-.1,t,3);mood(korban,-1);di(penA,-1.65,.95,.45,t,4);di(penB,1.65,.95,-.45,t,5);const h=L*.55;
  if(s<h){arm(penA,1,-1.5-.2*Math.sin(t*7),.1,-.3);talk(penA,t)}else{arm(penB,0,-1.5-.2*Math.sin(t*7),.1,-.3);talk(penB,t);mood(terdakwa,1)}},
 ({t,s,L})=>{duduk(raja,0,t,1);di(terdakwa,-1.5,.8,.6,t,2);di(korban,1.5,.8,-.6,t,3);mood(terdakwa,-1);if(s<L*.4)mood(korban,-1);
  bawa(kr[0],-.75,0,1.1,pop((s-.3)/.3));for(let i=1;i<5;i++){const k=(s-L*.42-(i-1)*.3)/.35;if(k>0){const x=[0,.72,.36,.36][i-1]+.0,y=[0,0,.62,0][i-1],z=[1.2,1.2,1.1,1.75][i-1],e=ss(k);bawa(kr[i],lerp(-1.1,x,e),y+Math.sin(Math.PI*cl(k))*1.0,z)}}arm(terdakwa,1,s>L*.4?-1.4:-.5,.1,-.2);if(s>L*.7)arm(korban,0,-1.2,.1,-.5)},
 ({t,s,L,u})=>{const x=lerp(18.6,21,u);di(terdakwa,x,.9,1.35,t);walk(terdakwa,t*.7);terdakwa.to.rotation.x=.35;mood(terdakwa,-1);arm(terdakwa,0,-2.6,.1,-.6);arm(terdakwa,1,-2.6,.1,-.6);bawa(kr[0],x+.25,1.75,.9,1.15);kr[0].rotation.z=-.2;bawa(kr[1],22,0,.6);bawa(kr[2],22.6,0,.4);bawa(kr[3],22.3,.6,.5);di(raja,17.7,.2,.9,t,2);arm(raja,1,-1.4,.1,-.1)},
 ({t,s,L})=>{const m=s>L*.35;di(terdakwa,19.3,.35,.15,t,1);terdakwa.hip.position.y=.3;terdakwa.leg.forEach((l,i)=>{l.rotation.set(-1.5,(i?-1:1)*-.12,0);l.k.rotation.x=0});mood(terdakwa,-1);terdakwa.hd.rotation.x=.25;arm(terdakwa,0,.3,.25,-.2);arm(terdakwa,1,.3,.25,-.2);{const k=cl((s-L*.26)/.32);pasung.visible=k>0;pasung.position.set(19.35,lerp(3.8,0,k*k),1.12)}
  di(raja,21.45,-.3,0,t,2);di(penA,22.3,.6,-.8,t,3);di(penB,20.75,.55,.8,t,4);if(m){arm(penA,0,-1.2-.2*Math.sin(t*6),.1,-.5);arm(penB,1,-1.2-.2*Math.sin(t*5+1),.1,-.5);talk(s%1<.5?penA:penB,t)}},
 ({t,s,L})=>{duduk(raja,0,t,1);mood(raja,-1);duduk(penA,3,t,2);mood(penA,-1);duduk(penB,4,t,3);mood(penB,-1);const k=cl((s-L*.5)/.22);pedang.visible=k>0;pedang.position.set(0,lerp(3.4,.35,k*k),CZ+.15);pedang.rotation.set(0,0,.06);pedang.scale.setScalar(1.15)},
 ({t,s,L})=>{const k=ss((s-.5)/(L*.55));pedang.visible=k<1;pedang.position.set(0,lerp(.5,-2.2,k),1.7);pedang.rotation.set(0,0,0);pedang.scale.setScalar(1.1);di(raja,-1.35,.7,.5,t,1);di(host,1.35,.7,-.5,t,2);raja.hd.rotation.x=.25*(1-k);host.hd.rotation.x=.25*(1-k);show(C[0],pop((s-L*.72)/.3)*.8);C[0].position.set(0,1.2,1.6)},
 ({t,s,L})=>{di(host,38.75,.9,.65,t);arm(host,1,-1.45,.1,-.15);if(s>L*.5)host.g.position.y=.12*Math.abs(Math.sin((s-L*.5)*7))},
 ({t,s,L})=>{di(host,0,1.0,0,t);arm(host,1,-2.7,.35+.25*Math.sin(t*9),-.25);di(raja,-1.35,.2,.1,t,1);di(datu,1.35,.2,-.1,t,2);duduk(penA,3,t,3);duduk(penB,4,t,4);tongkat.visible=true;tongkat.scale.setScalar(1);tongkat.position.set(1.95,0,.5)}];
jalankan({K,adegan,props,tokoh,hukum:null,sebelum({b,s}){const p=st[b];if(p){const k=pop((s-(b==0?-1:.12))/.35);show(p,k)}}});
