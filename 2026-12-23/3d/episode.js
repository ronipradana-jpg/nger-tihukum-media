// EPISODE (contoh: beli tanah cuma pakai kuitansi). Salin file ini dan ganti isinya setiap hari.
import {T,B,Z,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,kantor,meja,papanTanah,patokBatas,kacaPembesar,capStempel,centang,silang,jalankan} from './mesin.js';
// 1. TOKOH
const hero=person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22});
const seller=person({shirt:0x2f9e6e,pants:0x6b5a45,cap:0xd9542b,fat:1.18,skin:0xb87d55});
const other=person({shirt:0xb03a48,pants:0x33363f,hair:0x2a1a12});
const ppat=person({shirt:0xffffff,jacket:0x6f4a8e,tie:0xf2b8c6,bun:1,hair:0x23150f,skin:0xd9a27a});
// 2. PROPERTI
const kT=cv(1024,560,(g,w,h)=>{g.fillStyle='#fdf6dc';g.fillRect(0,0,w,h);g.fillStyle='#e8a91c';g.fillRect(0,0,120,h);g.strokeStyle='#c9b98a';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);tx(g,'KUITANSI',110,'#12161F',570,150);lines(g,180,215,760,3,60);tx(g,'LUNAS',120,'#c8322b',720,500);g.strokeStyle='#c8322b';g.lineWidth=10;g.strokeRect(500,395,440,130)});
const sT=cv(720,1000,(g,w,h)=>{g.fillStyle='#2f7d57';g.fillRect(0,0,w,h);g.strokeStyle='#f1d681';g.lineWidth=12;g.strokeRect(36,36,w-72,h-72);tx(g,'SERTIFIKAT',104,'#f6e6ad',w/2,330);tx(g,'TANAH',104,'#f6e6ad',w/2,450);g.strokeRect(210,560,300,220);g.beginPath();g.moveTo(210,700);g.lineTo(350,560);g.moveTo(350,780);g.lineTo(510,640);g.stroke()});
const aT=cv(720,1000,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.strokeStyle='#1c3f7a';g.lineWidth=12;g.strokeRect(24,24,w-48,h-48);tx(g,'AKTA',130,'#1c3f7a',w/2,200);tx(g,'JUAL BELI',110,'#1c3f7a',w/2,320);lines(g,100,400,520,6,56)});
const kui=paper(kT,1.05,.58),ser=paper(sT,.7,.97,.06,0x2f7d57),ak=paper(aT,.66,.92),kuiB=paper(kT,2.9,1.58,.06),serB=paper(sT,1.9,2.6,.12,0x2f7d57);
kantor(20,'KANTOR PERTANAHAN');meja(40,'PPAT');
const papan=papanTanah('TERCATAT ATAS NAMA','PENJUAL','KAMU');
const {pk,dash}=patokBatas(),{stamp,seal}=capStempel(),mag=kacaPembesar(),X=[silang(),silang()],C=[centang(),centang()];
const props=[kui,ser,ak,kuiB,serB,stamp,seal,mag,...X,...C,...pk,...dash];
// 3. LABEL KUNING: tag(teks, nomor adegan, muncul detik ke-, lama, posisi)
tag('Kuitansi',0,panjang(0)*.62,9,diAtas(kui,.38));
tag('Penjual',0,.15,1.5,diKepala(seller));
tag('2 tahun kemudian',1,0,1.3,diKepala(hero,2.75));
tag('Sertifikat',1,1.6,9,diAtas(ser,.6));
tag('Dijual lagi',2,panjang(2)*.6,9,diKepala(other));
tag('Bukti bayar',3,.5,9,diTitik(-.95,5.15,1.3));tag('Balik nama',3,panjang(3)*.5,9,diTitik(1.0,5.15,1.3));
tag('Cek sertifikat',4,.5,9,diAtas(serB,.9));
tag('Patok batas',5,.5,9,diTitik(-2.0,1.0,Z));
tag('Akta Jual Beli',6,.7,9,diTitik(40,3.05,-.6));
tag('Balik nama',7,.2,9,diTitik(21.3,2.0,.2));
tag('Simpan',9,panjang(9)*.5,9,diAtas(kui,.38));
// 4. KAMERA per adegan: [posisi awal, titik pandang awal, posisi akhir, titik pandang akhir]
const K=[
 [[0,2.0,13.6],[0,.55,0],[.2,1.9,10.8],[.1,.8,0]],
 [[.4,2.0,12.4],[.2,.8,0],[.6,1.8,10.8],[.45,.85,0]],
 [[0,.6,15],[0,-.6,0],[0,.1,16],[0,-1.25,0]],
 [[0,3.0,14.6],[0,2.2,0],[0,2.9,13.2],[0,2.35,0]],
 [[20,2.4,16.5],[20,1.4,0],[20.1,2.3,14],[20,1.4,0]],
 [[-3.2,5.4,15.8],[-.1,-.4,0],[2.6,4.9,15.8],[.1,-.4,0]],
 [[41.6,3.0,13],[40,1.2,0],[40,2.8,11],[40,1.15,0]],
 [[19.4,2.4,14.8],[19.8,1.4,0],[20.1,2.3,13.6],[20,1.5,0]],
 [[0,.1,16],[0,-1.25,0],[0,.4,15],[0,-1.05,0]],
 [[-.4,2,12],[0,.8,0],[.1,1.9,10.8],[.05,.85,0]],
 [[0,2.4,12],[0,.9,0],[0,2.2,10],[0,.9,0]]];
// 5. ADEGAN: satu fungsi per baris narasi. t = detik video, s = detik dalam adegan, L = panjang adegan, u = 0..1
const H=hero,S=seller,O=other;
const adegan=[
 // 0
 ({t,s,L,u})=>{H.g.position.set(-.55,0,.5);reset(S,t,1);S.g.position.set(1.0,0,.5);const go=cl((s-1.9)/1.6);
  H.g.rotation.y=.35;arm(H,1,-1.25-.1*Math.sin(t*5),.1,-.5);hold(kui,H,1,.16,.18);
  if(go>0){S.g.rotation.y=1.45;S.g.position.x=1.0+go*4.5;walk(S,t)}else{S.g.rotation.y=-.45;arm(S,0,-1.1+.15*Math.sin(t*8),0,-.4);talk(S,t)}},
 // 1
 ({t,s,L,u})=>{H.g.position.set(-.6,0,.5);reset(O,t,2);const w=cl(s/1.5);O.g.position.set(lerp(5,1.15,w),0,.5);
  if(w<1){O.g.rotation.y=-1.45;walk(O,t)}else{O.g.rotation.y=-.35;talk(O,t);mood(O,-1)}
  arm(O,0,-1.3,.05,-.5);hold(ser,O,0,.14,.3);H.g.rotation.y=.5;if(s>1.2){mood(H,-1);arm(H,0,-2.5,.2,-1.1);arm(H,1,-2.5,.2,-1.1);H.hd.rotation.y=.2;H.hip.position.y+=.05*Math.max(0,Math.sin((s-1.2)*9))*Math.max(0,1-(s-1.2))}},
 // 2
 ({t,s,L,u})=>{H.g.position.set(-1.0,0,.6);mood(H,-1);H.hd.rotation.x=.45;arm(H,1,-.9,0,-1.6);reset(O,t,2);O.g.position.set(1.0,0,.6);O.hd.rotation.x=.45;mood(O,-1);arm(O,0,-1.0,0,-.9);hold(ser,O,0,.14,.15);
  show(X[0],pop((s-1.4)/.3));X[0].position.set(1.75,-.95,Z+.6);X[0].scale.multiplyScalar(.75)},
 // 3
 ({t,s,L,u})=>{H.g.position.set(0,0,.9);mood(H,u<.5?1:-1);arm(H,0,-2.7,.25,-.2);arm(H,1,-2.7,.25,-.2);show(kuiB,pop(s/.4));kuiB.position.set(0,3.62,1.0);kuiB.rotation.set(0,.12*Math.sin(t*1.5),.02*Math.sin(t*2));
  // tanda
  show(C[0],pop((s-.5)/.3)*.75);C[0].position.set(-.95,4.75,1.3);const q=panjang(3)*.5;show(X[0],pop((s-q)/.3)*.65);X[0].position.set(1.0,4.75,1.3)},
 // 4
 ({t,s,L,u})=>{H.g.position.set(18.9,0,1.3);H.g.rotation.y=.45;arm(H,1,-1.5,.05,-.2);H.hd.rotation.x=-.05;show(serB,pop((s-.25)/.4)*.66);serB.position.set(20.75,1.45+.04*Math.sin(t*2),1.6);serB.rotation.set(0,-.18+.06*Math.sin(t),0);
  mag.visible=true;const a=t*2.2;mag.position.set(20.65+.35*Math.cos(a),1.45+.4*Math.sin(a*.8),2.05);mag.scale.setScalar(.7*pop((s-.6)/.3)||.001);show(C[0],pop((s-L*.68)/.3)*.8);C[0].position.set(21.4,.75,2.1)},
 // 5
 ({t,s,L,u})=>{H.g.position.set(-.1,0,-.2);const n=cl(Math.floor((s-.3)/(L*.19)),0,3);H.g.rotation.y=[-.7,.7,2.2,-2.2][n];arm(H,n%2?1:0,-1.4,.1,-.1);
  pk.forEach((g,i)=>{const k=cl((s-.25-i*L*.19)/.28);g.visible=k>0;g.position.set(g.userData.x,lerp(2.6,0,k*k),g.userData.z);g.scale.setScalar(1)});
  dash.forEach(m=>{const k=cl((s-L*.35-(m.userData.e+m.userData.u)*L*.12)/.15);m.visible=k>0;m.scale.setScalar(k||.001)})},
 // 6
 ({t,s,L,u})=>{reset(H,t);reset(S,t,1);reset(ppat,t,2);ppat.g.position.set(40,.42,-.75);H.g.position.set(38.75,0,.75);H.g.rotation.y=.75;S.g.position.set(41.3,0,.75);S.g.rotation.y=-.75;H.hd.rotation.x=.12;S.hd.rotation.x=.12;arm(H,1,-1.0,0,-.7);arm(S,0,-1.0,0,-.7);
  ak.visible=true;ak.scale.setScalar(1.08);const d=pop((s-.4)/.4);ak.position.set(40,1.5+(1-d)*2,.35);ak.rotation.set(-.3,0,0);const hit=L*.62,k=cl((s-hit+.3)/.3),r=cl((s-hit-.1)/.4);talk(ppat,t);
  arm(ppat,1,-1.7,0,-.3);stamp.visible=true;stamp.scale.setScalar(1.3);stamp.rotation.set(Math.PI/2-.3,0,0);const zz=lerp(1.5,.45,k*k)+r*1.2;stamp.position.set(40.17,1.36+(zz-.45)*.3,zz);stamp.visible=s>hit-.6&&r<.98;
  if(s>hit){seal.visible=true;seal.scale.setScalar(1.3);seal.rotation.set(Math.PI/2-.3,0,0);seal.position.set(40.17,1.34,.47)}},
 // 7
 ({t,s,L,u})=>{H.g.position.set(18.7,0,1.2);H.g.rotation.y=.8;const k=ss((s-.5)/(L-.7));arm(H,1,-1.5,0,-.1);ak.visible=true;ak.position.set(lerp(19.3,20,k),lerp(1.5,1.25,k)+Math.sin(Math.PI*k)*1.1,lerp(1.7,-.9,k));ak.rotation.set(0,Math.sin(k*9)*.5,0);ak.scale.setScalar(lerp(1.25,.6,k))},
 // 8
 ({t,s,L,u})=>{H.g.position.set(0,0,.6);const j=s>.9?Math.abs(Math.sin((s-.9)*6)):0;H.g.position.y=j*.45;arm(H,0,-2.8,.3,-.1);arm(H,1,-2.8,.3,-.1);show(C[0],pop((s-1.0)/.3)*.85);C[0].position.set(1.6,-.95,Z+.5)},
 // 9
 ({t,s,L,u})=>{H.g.position.set(-.6,0,.5);H.g.rotation.y=.4;arm(H,1,-1.25,.1,-.5);hold(kui,H,1,.16,.18);const w=cl((s-L*.45)/1.1);if(s>L*.42){reset(S,t,1);S.g.position.set(lerp(5,1.05,w),0,.5);if(w<1){S.g.rotation.y=-1.45;walk(S,t)}else{S.g.rotation.y=-.45;arm(S,0,-1.2,0,-.4)}}else mood(H,-1)},
 // 10
 ({t,s,L,u})=>{H.g.position.set(0,0,.9);arm(H,0,-.2,0,-.3);arm(H,1,-2.7,.35+.25*Math.sin(t*9),-.25);reset(S,t,1);S.g.position.set(1.25,0,-.3);reset(ppat,t,2);ppat.g.position.set(-1.25,0,-.3);H.hd.rotation.y=0}
];
const bicara=[0,1,3,9,10];
jalankan({K,adegan,props,tokoh:[hero,seller,other,ppat],
 hukum:{teks:'Pasal 37 ayat (1) PP 24/1997',dari:6,sampai:7},
 teksBawah:[2,8], // adegan dengan papan bawah tanah: teks digeser turun
 sebelum({b,t,s,L}){
  papan.atur(b==2||b==8,b==2?pop((s-.15)/.4):1,b==8?ss((s-.35)/.6):0);
  if(b!=6)reset(H,t);
  if(bicara.includes(b)&&s<L-.1)talk(H,t*.8);
 }});
