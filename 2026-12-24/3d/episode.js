// EPISODE 2026-12-24 (Pidana): menyimpan senjata api tanpa izin
import {T,B,Z,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,kantor,meja,prasasti,capStempel,centang,silang,jalankan} from './mesin.js';
// TOKOH
const hero=person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22});
const pol=person({shirt:0x8a6a3a,pants:0x5a4428,cap:0x3a2e1e,shoe:0x1b1b1f,skin:0xb87d55});
const pol2=person({shirt:0x8a6a3a,pants:0x5a4428,bun:1,hair:0x1c130e,skin:0xd09a70,shoe:0x1b1b1f});
const istri=person({shirt:0xd96a8a,pants:0x3a2f4a,bun:1,hair:0x23150f,skin:0xd9a27a});
const anak=person({shirt:0x3fa0d0,pants:0x33363f,hair:0x1a120c,skin:0xc98d63});
const tokoh=[hero,pol,pol2,istri,anak];
// RUMAH (latar x=0)
{const g=new T.Group();g.position.set(-.6,0,-4.2);sc.add(g);add(g,box(6,2.8,2.2,.05),M(0xf0e2c4),0,1.4,0);const rf=add(g,new T.ConeGeometry(4.5,1.4,4),M(0x9c4a2e),0,3.5,0);rf.rotation.y=Math.PI/4;rf.scale.z=.55;
 add(g,box(1,1.8,.08,.03),M(0x6b4528),-.4,.9,1.12);for(const x of[-2.1,1.6])add(g,box(.9,.8,.08,.03),M(0x8fc4e0,{roughness:.15}),x,1.6,1.12)}
// GUDANG kecil kiri
{const g=new T.Group();g.position.set(-4.6,0,-1.6);g.rotation.y=.35;sc.add(g);add(g,box(2.2,2,1.8,.04),M(0x9b6a3c),0,1,0);const r=add(g,box(2.6,.15,2.2,.03),M(0x5b3a22),0,2.1,0);r.rotation.x=.12;add(g,box(.9,1.5,.06,.02),M(0x4a2f22),0,.75,.92)}
// PETI kakek
const peti=new T.Group();peti.position.set(-1.7,0,.4);sc.add(peti);add(peti,box(1.2,.6,.7,.04),M(0x7a4a28),0,.3,0);add(peti,box(1.22,.08,.72,.02),M(0xc79a3a),0,.45,0);
const tutup=new T.Group();tutup.position.set(0,.6,-.35);peti.add(tutup);add(tutup,box(1.22,.14,.72,.04),M(0x8a5a32),0,.07,.36);
// LEMARI
const lem=new T.Group();lem.position.set(2.1,0,-.6);sc.add(lem);add(lem,box(1.3,2.2,.7,.04),M(0x8a5a32),0,1.1,0);add(lem,box(1.1,.06,.6,.02),M(0x6b4528),0,1.2,.03);
const pintu=new T.Group();pintu.position.set(-.64,1.1,.37);lem.add(pintu);add(pintu,box(1.26,2.1,.06,.03),M(0xa06a3a),.63,0,0);add(pintu,new T.SphereGeometry(.05,8,6),M(0xc79a3a),1.1,0,.05);
// PISTOL (bentuk sederhana, tanpa merek)
function pistol(){const g=new T.Group();sc.add(g);const b=M(0x3a3d42,{roughness:.5,metalness:.4});add(g,box(.52,.13,.1,.03),b,.1,.06,0);const gr=add(g,box(.13,.3,.1,.03),M(0x5b3a22),-.08,-.12,0);gr.rotation.z=-.3;add(g,box(.05,.1,.04,.01),b,.02,-.05,0);return g}
const ps=pistol(),psB=pistol();
// KOTAK serah
const kotak=new T.Group();sc.add(kotak);add(kotak,box(.7,.4,.5,.04),M(0xc9a26a),0,.2,0);add(kotak,box(.72,.05,.1,.01),M(0xc8322b),0,.41,0);
// SEL penjara
const sel=new T.Group();sc.add(sel);{const m=M(0x4a4f58,{metalness:.6,roughness:.4});for(let i=0;i<14;i++){const a=i/14*Math.PI*2;add(sel,new T.CylinderGeometry(.04,.04,2.8,6),m,Math.cos(a)*1.0,1.4,Math.sin(a)*1.0)}add(sel,new T.TorusGeometry(1.0,.06,6,28),m,0,2.8,0).rotation.x=Math.PI/2;add(sel,new T.TorusGeometry(1.0,.06,6,28),m,0,.1,0).rotation.x=Math.PI/2}
// KERTAS SYARAT
const syT=cv(720,1000,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.strokeStyle='#5a4428';g.lineWidth=12;g.strokeRect(24,24,w-48,h-48);tx(g,'SYARAT',120,'#5a4428',w/2,180);tx(g,'IZIN',110,'#5a4428',w/2,300);for(let i=0;i<5;i++){g.strokeStyle='#5a4428';g.lineWidth=8;g.strokeRect(90,380+i*115,60,60);g.fillStyle='#b9b3a2';g.fillRect(190,400+i*115,430,18)}});
const sy=paper(syT,.9,1.25);
meja(40,'IZIN SENJATA');kantor(20,'KANTOR POLISI');
const {stamp,seal}=capStempel();
const X=[silang(),silang()],C=[centang(),centang()];
const st=['PISTOL WARISAN','DISIMPAN','DIPERIKSA','TANPA IZIN','MAKS 15 TAHUN','IZIN DARI POLISI','JANGAN DISENTUH','LAPOR POLISI','AMAN','NGERTI HUKUM'].map((s,i)=>prasasti(s,i==5?40:i==7?20:0));
const props=[ps,psB,kotak,sel,sy,stamp,seal,...X,...C,...st];
// LABEL
tag('Pistol tua',0,1.0,9,diTitik(-1.9,1.6,.4));
tag('Lemari',1,.8,9,diTitik(2.1,2.55,-.6));
tag('Polisi',2,1.4,9,diKepala(pol));
tag('Tanpa izin',3,panjang(3)*.45,9,diTitik(-1.3,.55,1.5));
tag('Penjara',4,.8,9,diTitik(1.6,2.0,.6));
tag('Syarat ketat',5,panjang(5)*.55,9,diTitik(40.9,2.75,.9));
tag('Jangan disentuh',6,panjang(6)*.4,9,diTitik(.7,1.4,1.2));
tag('Serahkan',7,panjang(7)*.6,9,diTitik(20.5,1.3,1.2));
// KAMERA [pos awal, lihat awal, pos akhir, lihat akhir]
const K=[
 [[-.6,2.6,13.6],[-.6,-.3,0],[-.4,2.3,12.2],[-.4,-.35,0]],
 [[.9,2.6,13.6],[.9,-.3,0],[1.3,2.4,12.6],[1.1,-.3,0]],
 [[.4,2.8,14.4],[.3,-.25,0],[.2,2.5,13.2],[.2,-.3,0]],
 [[0,2.9,13.4],[0,-.2,0],[0,2.7,12.4],[0,-.25,0]],
 [[0,3.0,13.6],[0,-.3,0],[0,2.6,12.4],[0,-.35,0]],
 [[39.2,2.8,14],[40,-.2,0],[40.2,2.6,12.8],[40,-.25,0]],
 [[.2,2.4,13],[.2,-.35,0],[.3,2.2,12],[.3,-.4,0]],
 [[19.0,2.9,17],[19.8,-.1,0],[19.9,2.7,15.6],[20,-.15,0]],
 [[0,2.8,13.6],[0,-.3,0],[0,2.6,12.4],[0,-.3,0]],
 [[0,2.7,13],[0,-.3,0],[0,2.5,11.8],[0,-.3,0]]];
// ADEGAN
const H=hero;
const kecil=P=>{P.g.scale.setScalar(.68)};
const adegan=[
 // 0 menemukan pistol di peti
 ({t,s,L})=>{tutup.rotation.x=-1.6*ss(s/.6);H.g.position.set(-.6,0,.6);H.g.rotation.y=-.7;const k=ss((s-.6)/.8);arm(H,0,lerp(-.9,-1.35,k),.1,-.4);hold(ps,H,0,.12,.1);ps.scale.setScalar(1.6);ps.rotation.set(0,.3,0);if(s>1.5){mood(H,-1);H.hd.rotation.x=-.1}},
 // 1 menyimpan di lemari
 ({t,s,L})=>{tutup.rotation.x=-1.6;const w=cl(s/1.4);H.g.position.set(lerp(-.4,1.3,w),0,lerp(.6,.5,w));if(w<1){H.g.rotation.y=1.45;walk(H,t)}else H.g.rotation.y=2.6;
  const op=s<L*.7?ss((s-1.0)/.5):1-ss((s-L*.7)/.5);pintu.rotation.y=-1.7*op;
  if(s<L*.55){arm(H,1,-1.4,.05,-.3);hold(ps,H,1,.1,.1);ps.scale.setScalar(1.6)}else{ps.visible=true;ps.scale.setScalar(1.6);ps.position.set(2.1,1.35,-.55);ps.rotation.set(0,0,0)}},
 // 2 polisi datang memeriksa
 ({t,s,L})=>{tutup.rotation.x=-1.6;H.g.position.set(-.3,0,.6);H.g.rotation.y=.4;mood(H,-1);reset(pol,t,1);const w=cl(s/1.6);pol.g.position.set(lerp(5.5,1.2,w),0,.8);if(w<1){pol.g.rotation.y=-1.45;walk(pol,t)}else{pol.g.rotation.y=-.5;talk(pol,t);arm(pol,0,-1.5,0,-.2)}
  if(s>1.6){H.hd.rotation.y=.25;arm(H,1,-2.4,.3,-1.0)}},
 // 3 tanpa izin = pidana
 ({t,s,L})=>{H.g.position.set(1.1,0,.6);H.g.rotation.y=-.4;mood(H,-1);H.hd.rotation.x=.2;show(psB,pop((s-.3)/.4)*4.2);psB.position.set(-1.0,1.55+.05*Math.sin(t*2),1.0);psB.rotation.set(0,.15*Math.sin(t),0);
  show(X[0],pop((s-L*.45)/.3)*.9);X[0].position.set(-1.0,1.4,1.5)},
 // 4 penjara 15 tahun
 ({t,s,L})=>{H.g.position.set(0,0,.6);mood(H,-1);H.hd.rotation.x=.3;arm(H,0,-.3,.4,-1.2);arm(H,1,-.3,.4,-1.2);const k=cl((s-.3)/.4);sel.visible=true;sel.scale.setScalar(1);sel.position.set(0,lerp(4.5,0,k*k),.6)},
 // 5 izin dari polisi, syarat ketat
 ({t,s,L})=>{reset(pol2,t,2);pol2.g.position.set(40,.42,-.75);talk(pol2,t);arm(pol2,1,-1.6,0,-.3);H.g.position.set(38.7,0,.75);H.g.rotation.y=.75;arm(H,1,-1.0,0,-.7);
  show(sy,pop((s-L*.35)/.35)*1.0);sy.position.set(40.9,1.75,.9);sy.rotation.set(0,-.2,0);for(let i=0;i<2;i++){show(C[i],pop((s-L*.6-i*.35)/.3)*.35);C[i].position.set(40.55,2.18-i*.15*1.15,1.05)}},
 // 6 jangan disentuh
 ({t,s,L})=>{tutup.rotation.x=-1.6;H.g.position.set(-.8,0,.7);H.g.rotation.y=.3;arm(H,1,-1.55,.05,0);arm(H,0,-.2,.1,-.3);ps.visible=true;ps.scale.setScalar(2.8);ps.position.set(.7,.15,1.2);ps.rotation.set(-Math.PI/2,0,.4);
  show(X[0],pop((s-L*.4)/.3)*.6);X[0].position.set(.7,.75,1.5)},
 // 7 serahkan ke kantor polisi
 ({t,s,L})=>{reset(pol,t,1);pol.g.position.set(20.9,0,.6);pol.g.rotation.y=-.6;const w=cl(s/(L*.5));H.g.position.set(lerp(17.4,19.7,w),0,.7);if(w<1){H.g.rotation.y=1.45;walk(H,t)}else H.g.rotation.y=.6;
  arm(H,0,-1.3,.1,-.6);arm(H,1,-1.3,.1,-.6);kotak.visible=true;kotak.scale.setScalar(1);const g=cl((s-L*.6)/.5);const hx=H.g.position.x+.45;kotak.position.set(lerp(hx,20.5,g),1.0,.95);kotak.rotation.set(0,0,0);if(g>0){arm(pol,0,-1.3,.1,-.6);arm(pol,1,-1.3,.1,-.6);talk(pol,t)}
  show(C[0],pop((s-L*.85)/.3)*.6);C[0].position.set(20.2,2.0,1.4)},
 // 8 keluarga aman
 ({t,s,L})=>{H.g.position.set(-.2,0,.7);reset(istri,t,1);istri.g.position.set(-1.4,0,.5);istri.g.rotation.y=.3;reset(anak,t,2);kecil(anak);anak.g.position.set(1.0,0,.8);anak.g.rotation.y=-.3;
  const j=s>.6?Math.abs(Math.sin((s-.6)*6)):0;anak.g.position.y=j*.3;arm(anak,0,-2.7,.3,-.1);arm(anak,1,-2.7,.3,-.1);arm(H,0,-.6,.6,-.3);arm(istri,1,-.6,.6,-.3);show(C[0],pop((s-.8)/.3)*.85);C[0].position.set(0,3.0,.8)},
 // 9 penutup
 ({t,s,L})=>{H.g.position.set(0,0,.9);arm(H,0,-.2,0,-.3);arm(H,1,-2.7,.35+.25*Math.sin(t*9),-.25);reset(istri,t,1);istri.g.position.set(-1.3,0,.1);reset(anak,t,2);kecil(anak);anak.g.position.set(1.25,0,.2);arm(anak,0,-2.6,.3+.25*Math.sin(t*8+1),-.2)}
];
const bicara=[0,1,6,9];
jalankan({K,adegan,props,tokoh,
 hukum:{teks:'Pasal 306 KUHP (UU 1/2023)',dari:3,sampai:4},
 sebelum({b,t,s,L}){reset(H,t);if(bicara.includes(b)&&s<L-.1)talk(H,t*.8);pintu.rotation.y=0;tutup.rotation.x=0;
  const p=st[b];if(p)show(p,pop((s-(b==0?-1:.12))/.35));}});
