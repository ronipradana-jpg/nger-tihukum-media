// EPISODE 2026-12-27 (Kupas Kasus Viral): dipukul lalu viral, bisa damai lewat keadilan restoratif?
import {T,B,Z,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,kantor,meja,prasasti,centang,silang,capStempel,jalankan} from './mesin.js';
// TOKOH
const hero=person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22});
const pelaku=person({shirt:0xc8432b,pants:0x3a3f4c,hair:0x1a120c,skin:0xb87d55});
const perekam=person({shirt:0x2f9e8e,pants:0x2b3140,cap:0xe8a91c,skin:0xd09a70});
const penyidik=person({shirt:0x8a6a45,pants:0x3b3326,hair:0x15110d,skin:0xc98d63,fat:1.08});
const tokoh=[hero,pelaku,perekam,penyidik];
// JALAN + WARUNG (latar x=0)
{const g=new T.Group();g.position.set(0,0,-4.6);sc.add(g);add(g,box(5.6,2.6,2.0,.05),M(0xe9d6b0),0,1.3,0);add(g,box(6.2,.18,2.8,.04),M(0x2f7d57),0,2.7,.3);
 for(let i=0;i<6;i++)add(g,box(1.03,.12,.5,.02),M(i%2?0xf5f3ea:0x2f7d57),-2.6+i*1.04,2.62,1.55);
 add(g,box(4.6,.9,.6,.03),M(0x8a5a32),0,.45,1.25);for(let i=0;i<7;i++)add(g,box(.28,.36,.28,.03),M([0xe8a91c,0xc8322b,0x4f9a6a][i%3]),-1.9+i*.63,1.08,1.25);}
{add(sc,box(16,.04,1.9,.02),M(0x4a4d55,{roughness:.8}),0,.02,-1.6);for(let i=0;i<7;i++)add(sc,box(1.1,.05,.12,.02),M(0xf5f3ea),-6+i*2,.05,-1.6)}
// HP perekam: layar VIRAL
const layar=f=>cv(500,900,(g,w,h)=>{g.fillStyle='#12161F';g.fillRect(0,0,w,h);g.fillStyle='#fffdf5';g.fillRect(26,60,w-52,h-120);f(g,w,h)});
const viT=layar((g,w,h)=>{g.fillStyle='#2b3140';g.fillRect(26,60,w-52,520);g.fillStyle='#ffffff';g.beginPath();g.moveTo(200,240);g.lineTo(200,400);g.lineTo(330,320);g.fill();tx(g,'VIRAL',96,'#c8322b',w/2,700);
 for(let i=0;i<3;i++){const x=120+i*130,y=790;g.fillStyle='#e23b33';g.beginPath();g.arc(x-14,y,18,0,7);g.arc(x+14,y,18,0,7);g.fill();g.beginPath();g.moveTo(x-32,y+6);g.lineTo(x,y+40);g.lineTo(x+32,y+6);g.fill()}});
const hp=paper(viT,.42,.76,.05,0x12161F);
const hpBesar=paper(viT,1.3,2.35,.08,0x12161F);
// BUK!
const bkT=cv(600,600,(g,w,h)=>{g.fillStyle='#FFD02E';g.beginPath();for(let i=0;i<24;i++){const a=i/24*Math.PI*2,r=i%2?170:290;g.lineTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r)}g.closePath();g.fill();g.strokeStyle='#12161F';g.lineWidth=10;g.stroke();tx(g,'BUK!',150,'#c8322b',w/2,h/2+52)});
const buk=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:bkT,transparent:true}));sc.add(buk);
// LAPORAN polisi
const lpT=cv(600,800,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.fillStyle='#1c3f7a';g.fillRect(0,0,w,150);tx(g,'LAPORAN',92,'#FFD02E',w/2,110);lines(g,50,220,500,7,62)});
const lapor=paper(lpT,.6,.8);
const tanyaT=cv(400,400,(g,w,h)=>{g.fillStyle='#FFD02E';g.beginPath();g.arc(w/2,h/2,190,0,7);g.fill();tx(g,'?',300,'#12161F',w/2,h/2+105)});
const tanya=paper(tanyaT,.8,.8,.05,0xe8a91c);
// TIMBANGAN + KUHAP
const timb=new T.Group();sc.add(timb);const emas=M(0xe8a91c,{roughness:.35,metalness:.3});
add(timb,new T.CylinderGeometry(.5,.6,.18,20),M(0x5b3a22),0,.09,0);add(timb,new T.CylinderGeometry(.06,.07,2.0,12),emas,0,1.1,0);
const balok=new T.Group();balok.position.y=2.1;timb.add(balok);add(balok,box(2.4,.08,.08,.03),emas,0,0,0);
const piring=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*1.15,0,0);balok.add(p);add(p,new T.CylinderGeometry(.01,.01,.6,4),emas,0,-.3,0);add(p,new T.CylinderGeometry(.38,.25,.1,18),emas,0,-.62,0);return p});
const bkKT=cv(600,800,(g,w,h)=>{g.fillStyle='#1c3f7a';g.fillRect(0,0,w,h);g.strokeStyle='#FFD02E';g.lineWidth=14;g.strokeRect(30,30,w-60,h-60);tx(g,'KUHAP',130,'#FFD02E',w/2,330);tx(g,'BARU',110,'#ffffff',w/2,500)});
const kuhap=paper(bkKT,.9,1.2,.22,0x1c3f7a);
// KARTU SYARAT
const kartu=(a,b,c)=>paper(cv(800,500,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.fillStyle=c;g.fillRect(0,0,w,40);tx(g,a,110,'#12161F',w/2,230);tx(g,b,90,c,w/2,380)}),1.5,.94,.06,0x12161F);
const kAncam=kartu('ANCAMAN','RINGAN','#2f7d57'),kPertama=kartu('PERTAMA','KALI','#2f7d57');
const kSeks=kartu('KEKERASAN','SEKSUAL','#c8322b'),kNyawa=kartu('MERENGGUT','NYAWA','#c8322b');
// TEKANAN
const tkT=cv(600,400,(g,w,h)=>{g.fillStyle='#c8322b';g.fillRect(0,0,w,h);tx(g,'TEKANAN',110,'#fff',w/2,250)});
const tekan=paper(tkT,1.3,.86,.06,0x7a1f1c);
// UANG + KUITANSI BEROBAT
const uT=cv(800,400,(g,w,h)=>{g.fillStyle='#4f9a6a';g.fillRect(0,0,w,h);g.strokeStyle='#dff2d8';g.lineWidth=12;g.strokeRect(20,20,w-40,h-40);g.fillStyle='#dff2d8';g.beginPath();g.arc(w/2,h/2,110,0,7);g.fill();tx(g,'Rp',110,'#2f6d45',w/2,h/2+38)});
const uang=paper(uT,1.0,.5);
const kwT=cv(600,800,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.fillStyle='#c8322b';g.fillRect(w/2-50,60,100,240);g.fillRect(w/2-120,130,240,100);tx(g,'BIAYA',84,'#12161F',w/2,420);tx(g,'BEROBAT',84,'#12161F',w/2,520);lines(g,60,590,480,2,60)});
const kwit=paper(kwT,.9,1.2,.05,0xc8322b);
// SURAT KESEPAKATAN
const skT=cv(700,900,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);tx(g,'KESEPAKATAN',70,'#1c3f7a',w/2,110);tx(g,'DAMAI',70,'#1c3f7a',w/2,190);lines(g,60,250,580,6,55);
 g.strokeStyle='#12161F';g.lineWidth=6;for(const x of[180,520]){g.beginPath();g.moveTo(x-90,760);g.lineTo(x+90,760);g.stroke();g.beginPath();g.moveTo(x-70,730);g.bezierCurveTo(x-30,640,x,800,x+60,700);g.stroke()}});
const surat=paper(skT,1.3,1.68,.05);
const pena=new T.Group();sc.add(pena);add(pena,new T.CylinderGeometry(.03,.03,.5,10),M(0x12161F),0,0,0).rotation.z=.6;
const cap=capStempel();
kantor(20,'POLSEK');meja(40,'PENYIDIK');
const X=[silang(),silang(),silang()],C=[centang(),centang()];
const st=['VIRAL','MINTA MAAF','LAPOR POLISI','RESTORATIF','SYARAT','SUKARELA','PULIHKAN','KESEPAKATAN','TIDAK BISA','NGERTI HUKUM'].map((s,i)=>prasasti(s,[0,0,20,0,0,0,0,40,20,0][i]));
const props=[hp,hpBesar,buk,lapor,tanya,timb,kuhap,kAncam,kPertama,kSeks,kNyawa,tekan,uang,kwit,surat,pena,cap.stamp,cap.seal,...X,...C,...st];
// LABEL
tag('Dipukul',0,.7,1.6,diKepala(hero,2.75));
tag('Direkam',0,2.4,1.0,diKepala(perekam,2.6));
tag('Minta maaf',1,.6,9,diKepala(pelaku,2.75));
tag('Laporan',2,1.2,9,diTitik(18.6,2.9,1.2));
tag('KUHAP baru',3,1.4,9,diTitik(1.7,2.7,1.0));
tag('Tanpa paksaan',5,panjang(5)*.5,9,diKepala(hero,2.75));
tag('Ganti biaya',6,panjang(6)*.45,9,diKepala(pelaku,2.75));
tag('Ditandatangani',7,panjang(7)*.55,9,diTitik(40.2,3.2,.9));
// KAMERA
const K=[
 [[0,2.6,13.2],[0,-.3,0],[.2,2.4,12.0],[.1,-.35,0]],
 [[0,2.8,13.6],[0,-.25,0],[.1,2.6,12.4],[0,-.3,0]],
 [[18.8,2.9,16.0],[19.6,-.1,0],[19.6,2.8,15.0],[19.8,-.15,0]],
 [[0,2.9,14.6],[0,-.2,0],[0,2.7,13.6],[0,-.25,0]],
 [[0,2.8,14.2],[0,-.2,0],[0,2.6,13.2],[0,-.25,0]],
 [[0,2.8,13.6],[0,-.25,0],[0,2.6,12.6],[0,-.3,0]],
 [[0,2.7,13.4],[0,-.3,0],[.1,2.5,12.4],[0,-.3,0]],
 [[39.6,2.9,15.0],[39.8,-.15,0],[40,2.8,14.0],[40,-.2,0]],
 [[19.4,2.9,15.8],[19.8,-.1,0],[20,2.8,14.8],[20,-.15,0]],
 [[0,2.7,13],[0,-.3,0],[0,2.5,11.8],[0,-.3,0]]];
const H=hero,PL=pelaku,RK=perekam,PY=penyidik;
const adegan=[
 // 0 dipukul saat cekcok, direkam, viral
 ({t,s,L})=>{reset(PL,t,1);reset(RK,t,2);H.g.position.set(-.9,0,.6);H.g.rotation.y=.6;PL.g.position.set(.6,0,.6);PL.g.rotation.y=-.7;
  if(s<.45){talk(H,t);talk(PL,t*1.1);mood(PL,-1);arm(PL,1,-1.0,.3,-.5);arm(H,0,-1.0,.2,-.4)}
  const p=ss((s-.45)/.2);if(s>=.45){mood(PL,-1);arm(PL,0,lerp(-.5,-1.6,p),.1,-.1);mood(H,-1);H.to.rotation.z=.18*p;H.to.rotation.x=-.15*p;arm(H,1,-2.2,.1,-1.8)}
  buk.visible=s>.5&&s<2.0;buk.position.set(-1.45,2.95,1.4);buk.scale.setScalar(Math.max(.001,1.3*pop((s-.5)/.25)));
  RK.g.position.set(1.85,0,.2);RK.g.rotation.y=-.9;arm(RK,0,-1.6,.1,-.3);hold(hp,RK,0,.12,.2);hp.rotation.set(0,-.6,0);
  show(hpBesar,0);hpBesar.position.set(.75,3.05+.03*Math.sin(t*3),1.2);hpBesar.rotation.set(0,-.15,0)},
 // 1 pelaku minta maaf, tawarkan damai
 ({t,s,L})=>{reset(PL,t,1);H.g.position.set(-1.0,0,.6);H.g.rotation.y=.55;mood(H,-1);arm(H,1,-.4,.1,-.6);
  PL.g.position.set(.9,0,.6);PL.g.rotation.y=-.6;mood(PL,-1);const bw=ss(s/.6)*(s<L*.55?1:1-ss((s-L*.55)/.4));PL.to.rotation.x=.45*bw;PL.hd.rotation.x=.3*bw;
  if(s<L*.55){arm(PL,0,-1.1,-.35,-1.4);arm(PL,1,-1.1,-.35,-1.4)}else{arm(PL,0,-1.35,.05,-.15);talk(PL,t)}},
 // 2 lapor polisi: bisa berhenti?
 ({t,s,L})=>{reset(PY,t,2);const w=cl(s/(L*.4));H.g.position.set(lerp(16.6,18.9,w),0,.9);if(w<1){H.g.rotation.y=1.45;walk(H,t)}else{H.g.rotation.y=.35}
  arm(H,0,-1.0,.05,-.6);hold(lapor,H,0,.12,.1);lapor.rotation.set(0,.5,0);PY.g.position.set(21.0,0,.8);PY.g.rotation.y=-.45;if(w>=1)talk(PY,t*.9);
  show(tanya,pop((s-L*.55)/.35)*.9);tanya.position.set(20,2.85+.05*Math.sin(t*3),1.0)},
 // 3 keadilan restoratif, KUHAP baru
 ({t,s,L})=>{H.g.position.set(-1.9,0,.7);H.g.rotation.y=.4;arm(H,1,-1.7,.2,-.2);mood(H,1);
  show(timb,pop((s-.2)/.4)*1.0);timb.position.set(0,0,.4);const sw=.35*Math.cos(Math.min(s,3.5)*2.4)*Math.exp(-s*.6);balok.rotation.z=sw;piring.forEach(p=>p.rotation.z=-sw);
  show(kuhap,pop((s-1.2)/.4)*1.0);kuhap.position.set(1.7,1.55+.04*Math.sin(t*2),1.0);kuhap.rotation.set(0,-.25,0);
  if(s>L*.8){show(C[0],pop((s-L*.8)/.3)*.6);C[0].position.set(0,3.0,1.0)}},
 // 4 syarat: ancaman ringan, pertama kali
 ({t,s,L})=>{reset(PL,t,1);H.g.position.set(-1.6,0,.6);H.g.rotation.y=.4;arm(H,1,-1.6,.15,-.2);PL.g.position.set(1.6,0,.5);PL.g.rotation.y=-.4;mood(PL,-1);
  show(kAncam,pop((s-.3)/.35)*.7);kAncam.position.set(0,2.05,1.2);kAncam.rotation.set(0,0,0);
  show(kPertama,pop((s-L*.45)/.35)*.7);kPertama.position.set(0,1.1,1.2);kPertama.rotation.set(0,0,0);
  if(s>L*.3){show(C[0],pop((s-L*.3)/.25)*.4);C[0].position.set(.75,2.05,1.5)}if(s>L*.7){show(C[1],pop((s-L*.7)/.25)*.4);C[1].position.set(.75,1.1,1.5)}},
 // 5 setuju sukarela, tanpa tekanan
 ({t,s,L})=>{reset(PL,t,1);H.g.position.set(-.9,0,.6);H.g.rotation.y=.4;mood(H,1);H.hd.rotation.x=.25*Math.max(0,Math.sin(s*5))*(s>.4&&s<2.2?1:0);
  PL.g.position.set(1.3,0,.6);PL.g.rotation.y=-.5;
  show(tekan,pop((s-L*.25)/.35)*.8);tekan.position.set(.25,2.5,1.2);
  if(s>L*.55){show(X[0],pop((s-L*.55)/.25)*.65);X[0].position.set(.25,2.5,1.7)}
  if(s>L*.3){show(C[0],pop((s-L*.3)/.25)*.5);C[0].position.set(-1.9,2.7,1.0)}},
 // 6 pelaku ganti biaya berobat
 ({t,s,L})=>{reset(PL,t,1);H.g.position.set(-1.2,0,.6);H.g.rotation.y=.5;PL.g.position.set(1.2,0,.6);PL.g.rotation.y=-.5;
  show(kwit,pop((s-.2)/.35)*.9);kwit.position.set(0,2.8+.03*Math.sin(t*2),.9);
  const k=ss((s-L*.4)/.9);arm(PL,0,-1.4,0,-.2);uang.visible=k>0;uang.scale.setScalar(.7);uang.position.set(lerp(.85,-.85,k),1.35+Math.sin(Math.PI*k)*.4,1.1);uang.rotation.set(-.3,0,0);
  if(k>=1){arm(H,1,-1.3,0,-.2);mood(H,1);mood(PL,1);show(C[0],pop((s-L*.4-.9)/.3)*.5);C[0].position.set(-1.9,2.5,1.0)}},
 // 7 kesepakatan ditandatangani di depan penyidik
 ({t,s,L})=>{reset(PY,t,2);reset(PL,t,1);PY.g.position.set(40.0,.42,-.75);PY.g.rotation.y=0;arm(PY,0,-.6,-.4,-1.8);arm(PY,1,-.6,-.4,-1.8);
  H.g.position.set(38.3,0,.9);H.g.rotation.y=.6;PL.g.position.set(41.7,0,.9);PL.g.rotation.y=-.6;
  show(surat,pop((s-.2)/.35)*1.0);surat.position.set(40,2.2+.03*Math.sin(t*2),1.1);
  const a=ss((s-L*.35)/.5),b=ss((s-L*.6)/.5);arm(H,1,-1.5*a,0,-.2);arm(PL,0,-1.5*b,0,-.2);
  pena.visible=s>L*.3;pena.scale.setScalar(1);pena.position.set(s<L*.6?39.6+.1*Math.sin(t*12):40.4+.1*Math.sin(t*12),1.8,1.3);
  const c=ss((s-L*.8)/.3);cap.stamp.visible=s>L*.72;cap.stamp.scale.setScalar(1.4);cap.stamp.position.set(40.35,lerp(2.6,1.7,c),1.25);cap.stamp.rotation.x=Math.PI/2;
  cap.seal.visible=c>=1;cap.seal.scale.setScalar(1.4);cap.seal.position.set(40.35,1.65,1.15);cap.seal.rotation.x=Math.PI/2},
 // 8 pengecualian: kekerasan seksual, nyawa
 ({t,s,L})=>{reset(PY,t,2);PY.g.position.set(21.6,0,.8);PY.g.rotation.y=-.3;arm(PY,1,-1.6,0,-.3);mood(PY,-1);talk(PY,t*.9);
  show(kSeks,pop((s-.2)/.35)*.95);kSeks.position.set(18.6,2.5,1.2);kSeks.rotation.set(0,.12,0);
  show(kNyawa,pop((s-L*.35)/.35)*.95);kNyawa.position.set(20.4,2.5,1.2);kNyawa.rotation.set(0,-.12,0);
  if(s>L*.55){show(X[1],pop((s-L*.55)/.25)*.55);X[1].position.set(18.6,2.5,1.7);show(X[2],pop((s-L*.65)/.25)*.55);X[2].position.set(20.4,2.5,1.7)}},
 // 9 penutup
 ({t,s,L})=>{H.g.position.set(0,0,.9);arm(H,0,-.2,0,-.3);arm(H,1,-2.7,.35+.25*Math.sin(t*9),-.25);reset(PL,t,1);PL.g.position.set(-1.6,0,.1);reset(RK,t,2);RK.g.position.set(1.7,0,.1);arm(RK,0,-2.6,.3+.25*Math.sin(t*8+1),-.2)}
];
const bicara=[3,4,9];
jalankan({K,adegan,props,tokoh,
 hukum:{teks:'Pasal 80 & 82 KUHAP (UU 20/2025)',dari:4,sampai:4},
 sebelum({b,t,s,L}){reset(H,t);H.g.position.y=0;balok.rotation.z=0;if(bicara.includes(b)&&s<L-.1)talk(H,t*.8);
  const p=st[b];if(p)show(p,pop((s-(b==0?-1:.12))/.35));}});
