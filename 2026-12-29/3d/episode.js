// EPISODE 2026-12-26 (Perdata): belanja online barang tidak sesuai, apa hak konsumen?
import {T,B,Z,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,kantor,meja,prasasti,centang,silang,jalankan} from './mesin.js';
// TOKOH
const hero=person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22});
const kurir=person({shirt:0xe8742a,pants:0x2b3140,cap:0xe8742a,skin:0xb87d55});
const penjual=person({shirt:0x2f9e8e,pants:0x33363f,hair:0x1a120c,skin:0xd09a70,fat:1.1});
const petugas=person({shirt:0xffffff,jacket:0x6f4a8e,bun:1,hair:0x23150f,skin:0xd9a27a});
const tokoh=[hero,kurir,penjual,petugas];
// RUMAH (latar x=0)
{const g=new T.Group();g.position.set(0,0,-4.4);sc.add(g);add(g,box(6.4,2.8,2.2,.05),M(0xf3e3c3),0,1.4,0);const rf=add(g,new T.ConeGeometry(4.7,1.4,4),M(0x9a4a32),0,3.5,0);rf.rotation.y=Math.PI/4;rf.scale.z=.55;
 add(g,box(1,1.8,.08,.03),M(0x5b3a22),-.6,.9,1.12);for(const x of[-2.2,1.6])add(g,box(1.1,.8,.08,.03),M(0x8fc4e0,{roughness:.15}),x,1.6,1.12);
 for(const x of[2.5,-2.9])add(g,new T.SphereGeometry(.45,10,8),M(0x4f9a45),x,.4,1.6)}
// KARDUS
const kardus=new T.Group();sc.add(kardus);add(kardus,box(.9,.55,.6,.04),M(0xc9965a),0,0,0);add(kardus,box(.92,.08,.1,.02),M(0xd8c08a),0,.24,.25);
const tutup=new T.Group();tutup.position.set(0,.29,-.3);kardus.add(tutup);add(tutup,box(.92,.04,.62,.02),M(0xb88650),0,0,.31);
// SEPATU
const sepatu=c=>{const g=new T.Group();sc.add(g);add(g,box(.66,.09,.27,.04),M(0xf1ece0),0,0,0);add(g,box(.42,.26,.25,.08),M(c),-.1,.17,0);add(g,box(.3,.13,.24,.06),M(c),.17,.1,0);add(g,box(.06,.06,.2,.02),M(0xffffff),.05,.2,0);return g};
const merah=sepatu(0xc8322b),hitam=sepatu(0x1d1f24),hitamB=sepatu(0x1d1f24);
// HP dan KERTAS
const layar=(f)=>cv(500,900,(g,w,h)=>{g.fillStyle='#12161F';g.fillRect(0,0,w,h);g.fillStyle='#fffdf5';g.fillRect(26,60,w-52,h-120);f(g,w,h)});
const gbSepatu=(g,x,y,k,c)=>{g.fillStyle=c;g.fillRect(x-60*k,y-40*k,95*k,70*k);g.fillRect(x+20*k,y-5*k,60*k,35*k);g.fillStyle='#f1ece0';g.fillRect(x-65*k,y+30*k,150*k,16*k)};
const pesT=layar((g,w,h)=>{tx(g,'PESANAN',66,'#1c3f7a',w/2,170);gbSepatu(g,w/2,420,1.6,'#1d1f24');tx(g,'HITAM 42',58,'#12161F',w/2,640)});
const pes=paper(pesT,.9,1.62,.06,0x12161F);
const recT=layar((g,w,h)=>{g.fillStyle='#2b3140';g.fillRect(26,60,w-52,h-120);g.fillStyle='#e23b33';g.beginPath();g.arc(110,140,30,0,7);g.fill();tx(g,'REC',60,'#ffffff',210,162);g.fillStyle='#c9965a';g.fillRect(140,440,220,150)});
const rec=paper(recT,.42,.76,.05,0x12161F);
const hpS=paper(pesT,.42,.76,.05,0x12161F);
const komT=layar((g,w,h)=>{tx(g,'KOMPLAIN',70,'#c8322b',w/2,160);g.strokeStyle='#b9b3a2';g.lineWidth=8;g.strokeRect(60,220,170,170);g.strokeRect(270,220,170,170);tx(g,'FOTO',40,'#8a8478',145,320);tx(g,'STRUK',40,'#8a8478',355,320);lines(g,60,450,380,4,50);g.fillStyle='#2f7d57';g.fillRect(90,700,320,90);tx(g,'KIRIM',56,'#fff',w/2,765)});
const kom=paper(komT,1.5,2.7,.1,0x12161F);
const foT=cv(400,400,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#bfe0f0';g.fillRect(25,25,w-50,h-90);gbSepatu(g,w/2,170,1.3,'#c8322b')});
const foto=paper(foT,.62,.62);
const stT=cv(400,640,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);tx(g,'STRUK',64,'#12161F',w/2,100);lines(g,40,160,320,6,55);tx(g,'LUNAS',60,'#2f7d57',w/2,560)});
const struk=paper(stT,.5,.8);
const ikT=cv(1000,700,(g,w,h)=>{g.fillStyle='#FFD02E';g.fillRect(0,0,w,h);g.strokeStyle='#12161F';g.lineWidth=14;g.strokeRect(20,20,w-40,h-40);tx(g,'IKLAN',120,'#12161F',w/2,160);gbSepatu(g,w/2,400,2.6,'#1d1f24');tx(g,'HITAM 42',80,'#12161F',w/2,640)});
const iklan=paper(ikT,2.0,1.4,.08,0x12161F);
const uT=cv(800,400,(g,w,h)=>{g.fillStyle='#4f9a6a';g.fillRect(0,0,w,h);g.strokeStyle='#dff2d8';g.lineWidth=12;g.strokeRect(20,20,w-40,h-40);g.fillStyle='#dff2d8';g.beginPath();g.arc(w/2,h/2,110,0,7);g.fill();tx(g,'Rp',110,'#2f6d45',w/2,h/2+38)});
const uang=paper(uT,1.0,.5),uang2=paper(uT,1.0,.5);
const kaT=cv(800,800,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.fillStyle='#c8322b';g.fillRect(0,0,w,170);tx(g,'7 HARI',110,'#fff',w/2,125);g.strokeStyle='#b9b3a2';g.lineWidth=4;
 for(let i=0;i<7;i++){const x=70+(i%4)*170,y=250+Math.floor(i/4)*230;g.strokeRect(x,y,150,200);tx(g,String(i+1),90,'#12161F',x+75,y+130)}});
const kal=paper(kaT,1.3,1.3,.06,0xc8322b);
kantor(20,'BPSK');meja(40,'TOKO ONLINE');
const X=[silang(),silang()],C=[centang(),centang()];
const st=['SALAH KIRIM','DIDIAMKAN','TIDAK SESUAI','HAK KONSUMEN','REKAM','KOMPLAIN','7 HARI','BPSK','TERLINDUNGI','NGERTI HUKUM'].map((s,i)=>prasasti(s,[0,40,40,0,0,0,40,20,0,0][i]));
const props=[kardus,merah,hitam,hitamB,pes,rec,hpS,kom,foto,struk,iklan,uang,uang2,kal,...X,...C,...st];
// LABEL
tag('Yang datang',0,3.4,9,diTitik(.15,2.55,1.1));
tag('Komplain',1,.3,9,diKepala(hero,2.75));
tag('Diam saja',1,1.0,9,diKepala(penjual,3.05));
tag('Tidak sesuai',2,panjang(2)*.45,9,diTitik(41.4,2.6,.8));
tag('Ganti rugi',3,.8,1.0,diTitik(-1.6,3.0,1.0));
tag('Tukar barang',3,1.8,1.3,diTitik(0,3.6,1.0));
tag('Uang kembali',3,3.0,9,diTitik(1.6,3.0,1.0));
tag('Rekam',4,.5,9,diTitik(-.15,2.05,1.4));
tag('Foto',5,1.9,9,diTitik(-1.3,1.35,1.4));
tag('Bukti bayar',5,3.0,9,diTitik(1.4,1.2,1.4));
tag('Atau pengadilan',7,panjang(7)*.68,9,diTitik(17.7,1.0,1.3));
tag('Hak terpenuhi',8,panjang(8)*.45,9,diTitik(.9,2.7,1.0));
// KAMERA
const K=[
 [[0,2.6,13.2],[0,-.3,0],[.2,2.4,12.0],[.1,-.35,0]],
 [[39.0,2.8,14.6],[39.6,-.2,0],[39.4,2.6,13.6],[39.6,-.25,0]],
 [[40,2.9,14.8],[40,-.15,0],[40.1,2.8,13.8],[40,-.2,0]],
 [[0,2.9,14.6],[0,-.2,0],[0,2.7,13.6],[0,-.25,0]],
 [[.2,2.6,13.2],[.1,-.3,0],[.3,2.4,12.0],[.2,-.35,0]],
 [[0,2.9,14.6],[0,-.2,0],[0,2.7,13.4],[0,-.25,0]],
 [[39.6,2.9,15.0],[39.8,-.15,0],[40,2.8,14.0],[40,-.2,0]],
 [[18.6,2.9,16.4],[19.6,-.1,0],[19.8,2.8,15.2],[20,-.15,0]],
 [[0,2.8,13.6],[0,-.3,0],[0,2.6,12.4],[0,-.3,0]],
 [[0,2.7,13],[0,-.3,0],[0,2.5,11.8],[0,-.3,0]]];
const H=hero,KR=kurir,PJ=penjual,PT=petugas;
const buka=k=>{tutup.rotation.x=-2.0*k};
const adegan=[
 // 0 paket datang, isinya sepatu merah
 ({t,s,L})=>{H.g.position.set(-.6,0,.6);H.g.rotation.y=.35;reset(KR,t,1);const w=cl(s/1.2);KR.g.position.set(lerp(4.5,1.15,w),0,.6);
  if(w<1){KR.g.rotation.y=-1.45;walk(KR,t)}else{KR.g.rotation.y=-.45;if(s>2.4)arm(KR,1,-.4,.3,-.3)}
  arm(H,0,-1.2,.15,-.8);arm(H,1,-1.2,.15,-.8);kardus.visible=true;kardus.scale.setScalar(1);kardus.rotation.set(0,.2,0);
  if(s<1.9){arm(KR,0,-1.2,.1,-.6);arm(KR,1,-1.2,.1,-.6);kardus.position.set(KR.g.position.x-.25,1.25,1.05)}else kardus.position.set(lerp(.9,.15,cl((s-1.9)/.4)),1.25,1.05);
  buka(ss((s-2.7)/.5));show(merah,pop((s-3.0)/.4)*1.25);merah.position.set(.15,1.6+.55*ss((s-3)/.6),1.1);merah.rotation.set(.1,t*.8,0);
  show(pes,pop((s-.3)/.4));pes.scale.multiplyScalar(.72);pes.position.set(-1.6,3.0,1.0);pes.rotation.set(0,.2,0);
  if(s>L*.78){mood(H,-1);show(X[0],pop((s-L*.8)/.3)*.55);X[0].position.set(.15,2.2,1.5);X[0].scale.multiplyScalar(.8)}},
 // 1 komplain, penjual diam
 ({t,s,L})=>{reset(PJ,t,2);PJ.g.position.set(40.2,.42,-.75);PJ.g.rotation.y=s>.8?Math.PI*.82:0;arm(PJ,0,-.6,-.4,-1.8);arm(PJ,1,-.6,-.4,-1.8);
  H.g.position.set(38.4,0,.8);H.g.rotation.y=.7;arm(H,1,-1.5,0,-.2);hold(hpS,H,1,.12,.15);hpS.rotation.set(0,.6,0);mood(H,-1);talk(H,t)},
 // 2 iklan vs barang: dilarang
 ({t,s,L})=>{reset(PJ,t,2);PJ.g.position.set(40.4,.42,-.75);mood(PJ,-1);PJ.hd.rotation.x=.25;H.g.position.set(38.2,0,.9);H.g.rotation.y=.6;arm(H,1,-2.0,0,-.1);
  show(iklan,pop((s-.2)/.4));iklan.position.set(39.3,2.6+.03*Math.sin(t*2),.6);
  show(merah,pop((s-L*.35)/.4)*1.4);merah.position.set(41.4,2.0,.8);merah.rotation.set(.1,t*.8,0);
  show(X[0],pop((s-L*.62)/.3)*.7);X[0].position.set(41.4,2.0,1.3)},
 // 3 hak: ganti rugi, tukar, uang kembali
 ({t,s,L})=>{H.g.position.set(0,0,.6);arm(H,0,-1.9,.3,-.2);arm(H,1,-1.9,.3,-.2);mood(H,1);
  show(uang,pop((s-.8)/.35)*1.0);uang.position.set(-1.6,2.3+.05*Math.sin(t*3),1.0);uang.rotation.set(0,.25,0);
  show(hitam,pop((s-1.8)/.35)*1.4);hitam.position.set(0,3.15,1.0);hitam.rotation.set(.15,t*.8,0);
  show(uang2,pop((s-3.0)/.35)*1.0);uang2.position.set(1.6,2.3+.05*Math.sin(t*3+1),1.0);uang2.rotation.set(0,-.25,0)},
 // 4 rekam saat membuka paket
 ({t,s,L})=>{H.g.position.set(-.9,0,.7);H.g.rotation.y=.5;arm(H,1,-1.55,.1,-.15);hold(rec,H,1,.15,.25);rec.rotation.set(-.15,.9,0);
  kardus.visible=true;kardus.scale.setScalar(1.1);kardus.position.set(.8,.3,1.0);kardus.rotation.set(0,-.3,0);buka(ss((s-1.0)/.8));
  show(merah,pop((s-1.6)/.4)*1.1);merah.position.set(.8,.75+.2*ss((s-1.6)/.5),1.0);merah.rotation.set(0,-.4,0)},
 // 5 komplain lewat aplikasi + foto + struk
 ({t,s,L})=>{H.g.position.set(-1.7,0,.6);H.g.rotation.y=.4;arm(H,1,-1.6,.1,-.2);show(kom,pop((s-.2)/.4));kom.position.set(.5,1.85,.8);kom.rotation.set(0,-.12,0);
  const f=ss((s-1.7)/.6),g=ss((s-2.9)/.6);show(foto,f>0?1:0);foto.position.set(lerp(-1.3,.28,f),lerp(.9,2.55,f),lerp(1.4,.9,f));foto.rotation.set(0,-.12,(1-f)*.6);
  show(struk,g>0?1:0);struk.position.set(lerp(1.6,.73,g),lerp(.9,2.55,g),lerp(1.4,.9,g));struk.rotation.set(0,-.12,-(1-g)*.6);struk.scale.setScalar(g>0?lerp(1,.62,g):.001);foto.scale.setScalar(f>0?lerp(1,.55,f):.001);
  if(s>L*.85){show(C[0],pop((s-L*.85)/.25)*.6);C[0].position.set(.5,.6,1.3)}},
 // 6 ganti rugi paling lambat 7 hari
 ({t,s,L})=>{reset(PJ,t,2);PJ.g.position.set(40.6,.42,-.75);PJ.g.rotation.y=-.3;H.g.position.set(38.4,0,.9);H.g.rotation.y=.6;
  show(kal,pop((s-.2)/.4));kal.position.set(41.95,1.85+.03*Math.sin(t*2),.7);kal.scale.multiplyScalar(.85);
  const k=ss((s-L*.45)/.9);arm(PJ,0,-1.4,0,-.2);uang.visible=k>0;uang.scale.setScalar(.7);uang.position.set(lerp(40.3,38.75,k),1.35+Math.sin(Math.PI*k)*.5,lerp(-.3,1.2,k));uang.rotation.set(-.3,0,0);
  if(k>=1){arm(H,1,-1.3,0,-.2);mood(H,1);show(C[0],pop((s-L*.45-.9)/.3)*.6);C[0].position.set(38.6,2.9,1.0)}},
 // 7 adukan ke BPSK
 ({t,s,L})=>{const w=cl(s/(L*.5));H.g.position.set(lerp(16.4,19.2,w),0,.9);if(w<1){H.g.rotation.y=1.45;walk(H,t)}else{H.g.rotation.y=.4;talk(H,t)}
  reset(PT,t,2);PT.g.position.set(20.9,0,.8);PT.g.rotation.y=-.4;if(w>=1){arm(PT,1,-1.6,0,-.3);talk(PT,t*.9)}
  arm(H,0,-1.0,.05,-.6);hold(struk,H,0,.12,.1);struk.rotation.set(0,.5,0)},
 // 8 bukti lengkap, hak terpenuhi
 ({t,s,L})=>{H.g.position.set(-.4,0,.6);const j=s>.6?Math.abs(Math.sin((s-.6)*6)):0;H.g.position.y=j*.35;arm(H,0,-2.7,.3,-.1);arm(H,1,-1.4,.1,-.2);mood(H,1);
  hold(hitamB,H,1,.2,.1);hitamB.scale.setScalar(1.2);hitamB.rotation.set(0,.3,0);show(C[0],pop((s-L*.4)/.3)*.85);C[0].position.set(.9,2.0,1.0)},
 // 9 penutup
 ({t,s,L})=>{H.g.position.set(0,0,.9);arm(H,0,-.2,0,-.3);arm(H,1,-2.7,.35+.25*Math.sin(t*9),-.25);reset(KR,t,1);KR.g.position.set(-1.5,0,.1);reset(PJ,t,2);PJ.g.position.set(1.8,0,.1);arm(PJ,0,-2.6,.3+.25*Math.sin(t*8+1),-.2)}
];
const bicara=[0,3,5,8,9];
jalankan({K,adegan,props,tokoh,
 hukum:{teks:'UU 8/1999 Pasal 19 ayat (3)',dari:6,sampai:6},
 sebelum({b,t,s,L}){reset(H,t);tutup.rotation.x=0;H.g.position.y=0;if(bicara.includes(b)&&s<L-.1)talk(H,t*.8);
  const p=st[b];if(p)show(p,pop((s-(b==0?-1:.12))/.35));}});
