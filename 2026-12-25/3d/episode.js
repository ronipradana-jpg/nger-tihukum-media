// EPISODE 2026-12-25 (Hukum & Syariah): anak angkat dalam Islam dan hukum Indonesia
import {T,B,Z,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,kantor,meja,prasasti,centang,silang,jalankan} from './mesin.js';
// TOKOH
const hero=person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22});
const istri=person({shirt:0x2f9e8e,pants:0x3a2f4a,bun:1,hair:0x23150f,skin:0xd9a27a});
const anak=person({shirt:0xe8a91c,pants:0x33363f,hair:0x1a120c,skin:0xc98d63});
const guru=person({shirt:0xffffff,jacket:0x6f4a8e,bun:1,hair:0x2a1a12,skin:0xd09a70});
const hakim=person({shirt:0xffffff,jacket:0x1b1b1f,tie:0x2f7d57,hair:0x1c130e,skin:0xb87d55,shoe:0x1b1b1f});
const kdA=person({shirt:0xb03a48,pants:0x5a4428,cap:0x3a2e1e,skin:0xb87d55});
const kdI=person({shirt:0x9b6ab8,pants:0x33363f,bun:1,hair:0x1a120c,skin:0xc98d63});
const tokoh=[hero,istri,anak,guru,hakim,kdA,kdI];
// RUMAH (latar x=0)
{const g=new T.Group();g.position.set(0,0,-4.4);sc.add(g);add(g,box(6.4,2.8,2.2,.05),M(0xe9f0e0),0,1.4,0);const rf=add(g,new T.ConeGeometry(4.7,1.4,4),M(0x2f6d5a),0,3.5,0);rf.rotation.y=Math.PI/4;rf.scale.z=.55;
 add(g,box(1,1.8,.08,.03),M(0x6b4528),.3,.9,1.12);for(const x of[-2.1,2.1])add(g,box(.9,.8,.08,.03),M(0x8fc4e0,{roughness:.15}),x,1.6,1.12);
 for(const x of[-2.7,-1.6])add(g,new T.SphereGeometry(.45,10,8),M(0x4f9a45),x,.4,1.6)}
// BAYI dalam selimut
const bayi=new T.Group();sc.add(bayi);add(bayi,box(.62,.3,.34,.12),M(0xf6e6ad),0,0,0);add(bayi,new T.SphereGeometry(.14,14,10),M(0xd9a27a),.3,.07,0);
// KERTAS
const akT=cv(720,1000,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.strokeStyle='#2f7d57';g.lineWidth=14;g.strokeRect(24,24,w-48,h-48);tx(g,'AKTA',130,'#2f7d57',w/2,190);tx(g,'KELAHIRAN',96,'#2f7d57',w/2,300);
 tx(g,'AYAH:',64,'#12161F',190,450);g.fillStyle='#b9b3a2';g.fillRect(320,420,320,22);tx(g,'IBU:',64,'#12161F',170,560);g.fillRect(320,530,320,22);lines(g,90,660,540,4,60)});
const akta=paper(akT,1.0,1.39);
const peT=cv(720,1000,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.strokeStyle='#1b1b1f';g.lineWidth=12;g.strokeRect(24,24,w-48,h-48);tx(g,'PENETAPAN',98,'#1b1b1f',w/2,190);tx(g,'PENGADILAN',80,'#1b1b1f',w/2,290);
 lines(g,90,380,540,6,58);g.strokeStyle='#2f7d57';g.lineWidth=12;g.beginPath();g.arc(530,840,95,0,7);g.stroke();tx(g,'SAH',62,'#2f7d57',530,862)});
const pen=paper(peT,1.5,2.08),penK=paper(peT,.55,.76);
const foT=cv(800,600,(g,w,h)=>{g.fillStyle='#8a5a32';g.fillRect(0,0,w,h);g.fillStyle='#f3ead2';g.fillRect(40,40,w-80,h-80);g.fillStyle='#bfe0f0';g.fillRect(60,60,w-120,h-260);
 for(const [x,c] of [[250,'#b03a48'],[550,'#9b6ab8']]){g.fillStyle='#c98d63';g.beginPath();g.arc(x,200,60,0,7);g.fill();g.fillStyle=c;g.fillRect(x-75,265,150,200)}
 g.fillStyle='#f6e6ad';g.fillRect(345,330,110,60);tx(g,'ORANG TUA KANDUNG',46,'#5b3a22',w/2,520)});
const foto=paper(foT,1.4,1.05,.05,0x8a5a32);
const waT=cv(720,1000,(g,w,h)=>{g.fillStyle='#fdf6dc';g.fillRect(0,0,w,h);g.strokeStyle='#e8a91c';g.lineWidth=14;g.strokeRect(24,24,w-48,h-48);tx(g,'WASIAT',120,'#12161F',w/2,200);lines(g,90,300,540,8,60)});
const was=paper(waT,.8,1.1);
// PAI harta 2/3 + 1/3
const pai=new T.Group();sc.add(pai);const pa=add(pai,new T.CylinderGeometry(1.1,1.1,.35,40,1,false,0,Math.PI*4/3),M(0x2f7d57,{roughness:.5}),0,0,0);
const irisan=new T.Group();pai.add(irisan);add(irisan,new T.CylinderGeometry(1.1,1.1,.35,40,1,false,Math.PI*4/3,Math.PI*2/3),M(0xe8a91c,{roughness:.4}),0,0,0);
// TALI darah
const tali=new T.Group();sc.add(tali);add(tali,new T.CylinderGeometry(.06,.06,1,10),M(0xc8322b,{roughness:.4}),0,0,0).rotation.z=Math.PI/2;
add(tali,new T.SphereGeometry(.2,14,10),M(0xc8322b),0,0,0);
kantor(20,'PENGADILAN AGAMA');meja(40,'SEKOLAH');
const X=[silang(),silang()],C=[centang(),centang()];
const st=['DIASUH','AKTA BEDA','BELUM SAH','PENETAPAN','SEAGAMA','DARAH TETAP','ASAL-USUL','WASIAT 1/3','SAH','NGERTI HUKUM'].map((s,i)=>prasasti(s,i==1?40:i==3||i==4?20:0));
const props=[bayi,akta,pen,penK,foto,was,pai,tali,...X,...C,...st];
// LABEL
tag('Bayi saudara',0,1.0,9,diTitik(-1.9,1.3,1.0));
tag('Akta kelahiran',1,1.0,9,diTitik(40.9,3.0,.9));
tag('Hanya diasuh',2,panjang(2)*.35,9,diKepala(hero,2.8));
tag('Penetapan',3,panjang(3)*.5,9,diTitik(20,.35,1.8));
tag('Islam',4,.6,9,diTitik(17.9,.3,1.6));tag('Seagama',4,panjang(4)*.6,9,diTitik(21.9,.3,1.6));
tag('Orang tua kandung',5,.8,9,diTitik(-2.0,.35,1.4));
tag('Saat siap',6,panjang(6)*.45,9,diTitik(1.0,.5,1.6));
tag('Bukan ahli waris',7,.8,9,diKepala(anak,1.95));tag('Maks 1/3',7,panjang(7)*.6,9,diTitik(.9,.6,1.6));
tag('Terlindungi',8,panjang(8)*.45,9,diTitik(1.9,.4,1.3));
// KAMERA
const K=[
 [[0,2.6,13.2],[0,-.3,0],[.2,2.4,12.0],[.1,-.35,0]],
 [[39.0,2.8,14.6],[39.6,-.2,0],[39.4,2.6,13.6],[39.6,-.25,0]],
 [[0,2.8,13.6],[0,-.25,0],[0,2.6,12.4],[0,-.3,0]],
 [[18.6,2.9,16.4],[19.6,-.1,0],[19.8,2.8,15.2],[20,-.15,0]],
 [[20,2.9,15.2],[20,-.15,0],[20.1,2.7,14],[20,-.2,0]],
 [[-.3,2.9,15.2],[-.2,-.25,0],[0,2.7,14.0],[0,-.3,0]],
 [[.3,2.7,14.0],[.2,-.3,0],[.3,2.5,13.0],[.3,-.35,0]],
 [[0,2.9,14.8],[0,-.25,0],[0,2.7,13.8],[0,-.3,0]],
 [[0,2.8,13.6],[0,-.3,0],[0,2.6,12.4],[0,-.3,0]],
 [[0,2.7,13],[0,-.3,0],[0,2.5,11.8],[0,-.3,0]]];
const H=hero,kecil=(P,k=.68)=>P.g.scale.setScalar(k);
const adegan=[
 // 0 mengasuh bayi
 ({t,s,L})=>{H.g.position.set(-.5,0,.6);H.g.rotation.y=.25;arm(H,0,-1.25,.15,-1.0);arm(H,1,-1.25,.15,-1.0);hold(bayi,H,0,.25,.05);bayi.scale.setScalar(1);bayi.rotation.set(0,0,.08*Math.sin(t*3));bayi.position.x=-.25;
  reset(istri,t,1);istri.g.position.set(.9,0,.4);istri.g.rotation.y=-.5;arm(istri,0,-1.0,.1,-.6);if(s>1.2)mood(H,1)},
 // 1 sekolah: akta masih nama orang tua kandung
 ({t,s,L})=>{reset(guru,t,2);guru.g.position.set(40,.42,-.75);talk(guru,t);arm(guru,1,-1.6,0,-.3);H.g.position.set(38.0,0,.8);H.g.rotation.y=.7;reset(anak,t,1);kecil(anak);anak.g.position.set(38.75,0,1.1);anak.g.rotation.y=.4;
  show(akta,pop((s-.5)/.35));akta.position.set(40.9,1.75,.9);akta.rotation.set(0,-.2,0);if(s>L*.5){mood(H,-1);H.hd.rotation.x=.15}
  show(X[0],pop((s-L*.55)/.3)*.5);X[0].position.set(40.9,1.65,1.1)},
 // 2 mengasuh saja belum sah
 ({t,s,L})=>{H.g.position.set(-.4,0,.6);H.g.rotation.y=.2;mood(H,-1);H.hd.rotation.x=.25;reset(anak,t,1);kecil(anak);anak.g.position.set(.8,0,.8);anak.g.rotation.y=-.3;arm(H,0,-.4,.4,-1.1);
  show(X[0],pop((s-L*.35)/.3)*1.0);X[0].position.set(.2,2.0,1.3)},
 // 3 menuju pengadilan
 ({t,s,L})=>{const w=cl(s/(L*.6));H.g.position.set(lerp(16.6,19.2,w),0,.9);if(w<1){H.g.rotation.y=1.45;walk(H,t)}else H.g.rotation.y=.4;reset(istri,t,1);istri.g.position.set(lerp(15.8,18.2,w),0,.7);if(w<1){istri.g.rotation.y=1.45;walk(istri,t)}else istri.g.rotation.y=.4;
  reset(hakim,t,2);hakim.g.position.set(20.9,0,.8);hakim.g.rotation.y=-.4;if(w>=1){talk(hakim,t);arm(hakim,1,-2.2,0,-.2)}
  show(pen,pop((s-L*.5)/.4)*.9);pen.position.set(20,2.25+.04*Math.sin(t*2),1.5);pen.rotation.set(0,.12*Math.sin(t),0)},
 // 4 pengadilan agama, seagama
 ({t,s,L})=>{H.g.position.set(18.9,0,.9);H.g.rotation.y=.4;reset(istri,t,1);istri.g.position.set(17.9,0,.7);istri.g.rotation.y=.4;reset(hakim,t,2);hakim.g.position.set(21.0,0,.8);hakim.g.rotation.y=-.5;talk(hakim,t);arm(hakim,0,-1.4,.05,-.3);hold(penK,hakim,0,.12,.1);
  show(C[0],pop((s-.7)/.3)*.7);C[0].position.set(17.4,1.6,1.3);show(C[1],pop((s-L*.62)/.3)*.7);C[1].position.set(22.0,1.6,1.3);if(s>L*.65)mood(H,1)},
 // 5 hubungan darah tidak putus
 ({t,s,L})=>{reset(kdA,t,1);reset(kdI,t,2);kdA.g.position.set(-2.4,0,.4);kdA.g.rotation.y=.5;kdI.g.position.set(-1.5,0,.2);kdI.g.rotation.y=.4;reset(anak,t,1);kecil(anak);anak.g.position.set(.1,0,.8);
  H.g.position.set(1.3,0,.5);H.g.rotation.y=-.4;reset(istri,t,2);istri.g.position.set(2.2,0,.3);istri.g.rotation.y=-.5;
  const k=ss((s-.4)/.8);tali.visible=true;tali.scale.set(lerp(.01,1.6,k),1,1);tali.position.set(-.75,1.25,.6);tali.children[1].scale.setScalar(1/Math.max(.01,lerp(.01,1.6,k)));
  arm(anak,0,-1.3,.2,-.2);arm(kdI,1,-1.2,.1,-.3);show(C[0],pop((s-L*.6)/.3)*.6);C[0].position.set(-.75,1.9,.9)},
 // 6 ceritakan asal-usul
 ({t,s,L})=>{H.g.position.set(-.6,0,.6);H.g.rotation.y=.5;reset(anak,t,1);kecil(anak,.8);anak.g.position.set(.9,0,.7);anak.g.rotation.y=-.6;
  arm(H,1,-1.2,.05,-.4);show(foto,pop((s-.3)/.4)*.85);foto.position.set(.15,1.25,1.3);foto.rotation.set(-.1,.2,0);if(s>L*.5)mood(anak,1)},
 // 7 bukan ahli waris, wasiat wajibah maks 1/3
 ({t,s,L})=>{H.g.position.set(-1.8,0,.4);H.g.rotation.y=.4;reset(anak,t,1);kecil(anak,.8);anak.g.position.set(1.8,0,.6);anak.g.rotation.y=-.4;
  show(pai,pop((s-.3)/.4));pai.position.set(0,.85+.03*Math.sin(t*2),.9);pai.rotation.set(.5,0,0);const k=ss((s-L*.55)/.6);irisan.position.set(k*.6,k*.15,k*.25);
  show(was,pop((s-L*.4)/.35)*.7);was.position.set(-.15,2.15,.9);was.rotation.set(0,.1,0);arm(H,1,-1.6,0,-.2)},
 // 8 status jelas, terlindungi
 ({t,s,L})=>{H.g.position.set(-.9,0,.6);reset(istri,t,1);istri.g.position.set(.9,0,.5);istri.g.rotation.y=-.2;reset(anak,t,2);kecil(anak,.8);anak.g.position.set(0,0,.9);
  const j=s>.6?Math.abs(Math.sin((s-.6)*6)):0;anak.g.position.y=j*.3;arm(anak,0,-2.7,.3,-.1);arm(anak,1,-2.7,.3,-.1);arm(H,1,-.6,.6,-.3);arm(istri,0,-.6,.6,-.3);
  show(penK,pop((s-.3)/.4)*1.6);penK.position.set(-1.55,1.5,1.2);penK.rotation.set(0,.3,0);show(C[0],pop((s-L*.45)/.3)*.85);C[0].position.set(0,2.6,.9)},
 // 9 penutup
 ({t,s,L})=>{H.g.position.set(0,0,.9);arm(H,0,-.2,0,-.3);arm(H,1,-2.7,.35+.25*Math.sin(t*9),-.25);reset(istri,t,1);istri.g.position.set(-1.3,0,.1);reset(anak,t,2);kecil(anak);anak.g.position.set(1.25,0,.2);arm(anak,0,-2.6,.3+.25*Math.sin(t*8+1),-.2)}
];
const bicara=[0,6,9];
jalankan({K,adegan,props,tokoh,
 hukum:{teks:'PP 54/2007 Pasal 4; KHI Pasal 209 ayat (2)',dari:5,sampai:7},
 sebelum({b,t,s,L}){reset(H,t);if(bicara.includes(b)&&s<L-.1)talk(H,t*.8);irisan.position.set(0,0,0);
  const p=st[b];if(p)show(p,pop((s-(b==0?-1:.12))/.35));}});
