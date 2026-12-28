// EPISODE 2026-12-28 (HTN): apa bedanya DPR, DPD, dan MPR?
import {T,B,Z,cl,ss,lerp,pop,sc,cv,M,add,box,person,reset,mood,walk,arm,talk,tx,lines,paper,tag,diKepala,diTitik,diAtas,hold,show,panjang,kantor,meja,prasasti,centang,silang,capStempel,kacaPembesar,jalankan} from './mesin.js';
// TOKOH
const hero=person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22});
const dpr=person({shirt:0xffffff,jacket:0x3a3f4c,tie:0xc8322b,hair:0x1a120c,skin:0xb87d55});
const dpd=person({shirt:0xffffff,jacket:0x2f7d57,tie:0xf5f3ea,bun:1,hair:0x23150f,skin:0xd9a27a});
const pemilih=person({shirt:0xe8a91c,pants:0x2b3140,cap:0xc8432b,skin:0xc98d63});
const pres=person({shirt:0xffffff,jacket:0x15171c,tie:0x8a1f1c,peci:1,skin:0xc08a5e,fat:1.05});
const tokoh=[hero,dpr,dpd,pemilih,pres];
// KARTU HURUF BESAR
const kartu=(a,b,c,w=1.5,h=.94)=>paper(cv(800,500,(g,W,H)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,W,H);g.fillStyle=c;g.fillRect(0,0,W,70);tx(g,a,b?150:200,c,W/2,b?260:330);if(b)tx(g,b,74,'#12161F',W/2,410)}),w,h,.06,0x12161F);
const kD=kartu('DPR','','#1c3f7a'),kP=kartu('DPD','','#2f7d57'),kM=kartu('MPR','','#b8860b');
const sD=kartu('DPR','UNDANG-UNDANG','#1c3f7a'),sP=kartu('DPD','SUARA DAERAH','#2f7d57'),sM=kartu('MPR','KONSTITUSI','#b8860b');
const tanya=paper(cv(400,400,(g,w,h)=>{g.fillStyle='#FFD02E';g.beginPath();g.arc(w/2,h/2,190,0,7);g.fill();tx(g,'?',300,'#12161F',w/2,h/2+105)}),.8,.8,.05,0xe8a91c);
// KOTAK SUARA + SURAT SUARA + BENDERA POLOS
const kotak=new T.Group();sc.add(kotak);add(kotak,box(1.1,.9,.8,.05),M(0xf5f3ea),0,.45,0);add(kotak,box(.5,.04,.08,.01),M(0x12161F),0,.91,0);
add(kotak,new T.PlaneGeometry(.95,.4),new T.MeshStandardMaterial({map:cv(600,250,(g,w,h)=>{g.fillStyle='#1c3f7a';g.fillRect(0,0,w,h);tx(g,'PEMILU',150,'#FFD02E',w/2,185)})}),0,.5,.41);
const surat=paper(cv(300,400,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);for(let i=0;i<3;i++){g.strokeStyle='#12161F';g.lineWidth=6;g.strokeRect(40,40+i*115,220,90)}g.fillStyle='#c8322b';g.beginPath();g.arc(150,200,26,0,7);g.fill()}),.35,.46);
const bendera=[0xc8322b,0x2f7d57,0xe8a91c,0x6f4a8e].map((c,i)=>{const g=new T.Group();sc.add(g);add(g,new T.CylinderGeometry(.03,.03,2.2,8),M(0xdedad0),0,1.1,0);add(g,box(.7,.45,.03,.01),M(c),.37,1.95,0);return g});
// DOKUMEN RUU -> UU, ANGGARAN, KACA PEMBESAR
const dok=(a,c)=>paper(cv(600,800,(g,w,h)=>{g.fillStyle='#fffdf5';g.fillRect(0,0,w,h);g.fillStyle=c;g.fillRect(0,0,w,170);tx(g,a,a.length>4?90:130,'#ffffff',w/2,125);lines(g,60,240,480,7,62)}),.9,1.2);
const ruu=dok('RUU','#6f6a60'),uu=dok('UU','#1c3f7a'),ruuD=dok('RUU DAERAH','#2f7d57');
const koin=new T.Group();sc.add(koin);for(let i=0;i<5;i++)add(koin,new T.CylinderGeometry(.32,.32,.08,24),M(0xe8a91c,{metalness:.4,roughness:.35}),0,.04+i*.09,0);
add(koin,new T.PlaneGeometry(.7,.4),new T.MeshBasicMaterial({map:cv(300,170,(g,w,h)=>{tx(g,'Rp',140,'#2f6d45',w/2,135)}),transparent:true}),0,.75,.1);
const mag=kacaPembesar(),cap=capStempel();
// PETA PROVINSI: petak dengan pin sama banyak
const petak=[0,1,2].map(i=>{const g=new T.Group();sc.add(g);add(g,box(1.3,.12,1.0,.05),M([0x8fbf7a,0xd9c27a,0x9ac0d6][i]),0,.06,0);
 add(g,new T.PlaneGeometry(1.2,.3),new T.MeshBasicMaterial({map:cv(500,120,(q,w,h)=>{q.fillStyle='#ffffffdd';q.fillRect(0,0,w,h);tx(q,'PROVINSI',80,'#12161F',w/2,90)})}),0,.13,.51);
 for(const x of[-.3,0,.3]){add(g,new T.CylinderGeometry(.04,.04,.35,8),M(0x12161F),x,.3,0);add(g,new T.SphereGeometry(.1,12,10),M(0x2f7d57),x,.52,0)}return g});
// GAPURA MPR (gabungan)
const gap=new T.Group();sc.add(gap);const emas=M(0xe8a91c,{roughness:.35,metalness:.3});
for(const s of[-1,1])add(gap,box(.3,2.9,.3,.05),emas,s*2.0,1.45,0);
add(gap,new T.BoxGeometry(4.6,.8,.14),[emas,emas,emas,emas,M(0xffffff,{map:cv(1200,140,(g,w,h)=>{g.fillStyle='#b8860b';g.fillRect(0,0,w,h);tx(g,'MPR = DPR + DPD',100,'#fffdf5',w/2,105)})}),emas],0,3.0,0);
// BUKU UUD + SUMPAH
const buku=paper(cv(600,800,(g,w,h)=>{g.fillStyle='#7a1f1c';g.fillRect(0,0,w,h);g.strokeStyle='#FFD02E';g.lineWidth=14;g.strokeRect(30,30,w-60,h-60);tx(g,'UNDANG-',90,'#FFD02E',w/2,300);tx(g,'UNDANG',90,'#FFD02E',w/2,410);tx(g,'DASAR',110,'#ffffff',w/2,560)}),1.0,1.33,.2,0x7a1f1c);
const pena=new T.Group();sc.add(pena);add(pena,new T.CylinderGeometry(.03,.03,.5,10),M(0x12161F),0,0,0).rotation.z=.6;
kantor(20,'GEDUNG DPR');meja(40,'SIDANG MPR');
const C=[centang(),centang(),centang()];
const st=['BEDANYA?','DPR','TIGA FUNGSI','DPD','RUU DAERAH','MPR','UUD','SINGKATNYA','NGERTI HUKUM'].map((s,i)=>prasasti(s,[0,0,20,0,20,0,40,0,0][i]));
const props=[kD,kP,kM,sD,sP,sM,tanya,kotak,surat,...bendera,ruu,uu,ruuD,koin,mag,cap.stamp,cap.seal,...petak,gap,buku,pena,...C,...st];
// LABEL
tag('Pemilu',1,.4,2.2,diTitik(-1.7,1.5,.6));
tag('Anggota DPR',1,panjang(1)*.62,9,diKepala(dpr,2.75));
tag('Membentuk UU',2,.6,1.8,diTitik(19.0,2.45,1.1));
tag('Anggaran',2,panjang(2)*.42,1.6,diTitik(20.25,1.4,1.1));
tag('Mengawasi',2,panjang(2)*.72,9,diTitik(21.5,2.5,1.2));
tag('Wakil daerah',3,.5,9,diKepala(dpd,2.75));
tag('Jumlah sama',3,panjang(3)*.62,9,diTitik(0,.9,1.4));
tag('Otonomi daerah',4,panjang(4)*.75,9,diTitik(20.1,3.1,1.1));
tag('Dilantik',6,panjang(6)*.75,9,diKepala(pres,2.8));
// KAMERA
const K=[
 [[0,2.8,13.6],[0,-.25,0],[0,2.6,12.4],[0,-.3,0]],
 [[0,2.7,13.4],[0,-.3,0],[.2,2.6,12.4],[.1,-.3,0]],
 [[19.6,2.9,15.8],[19.8,-.1,0],[20,2.8,14.6],[20,-.15,0]],
 [[0,2.9,14.0],[0,-.25,0],[0,2.7,13.0],[0,-.3,0]],
 [[19.4,2.9,15.8],[19.8,-.1,0],[20,2.8,14.8],[20,-.15,0]],
 [[0,2.9,14.8],[0,-.15,0],[0,2.8,13.8],[0,-.2,0]],
 [[39.6,2.9,15.0],[39.8,-.15,0],[40,2.8,14.0],[40,-.2,0]],
 [[0,2.9,14.6],[0,-.2,0],[0,2.7,13.6],[0,-.25,0]],
 [[0,2.7,13],[0,-.3,0],[0,2.5,11.8],[0,-.3,0]]];
const H=hero,DR=dpr,DD=dpd,PM=pemilih,PR=pres;
const adegan=[
 // 0 bingung: tiga kartu
 ({t,s,L})=>{H.g.position.set(0,0,.9);mood(H,-1);H.hd.rotation.z=.15*Math.sin(t*2);arm(H,1,-2.2,.1,-1.9);
  [kD,kP,kM].forEach((k,i)=>{show(k,s<.05?.62:pop((s-.6-i*1.0)/.35)*.62);k.position.set(-1.6+i*1.6,1.25+.04*Math.sin(t*2+i),1.5);k.rotation.set(0,.25-.25*i,0)});
  show(tanya,pop((s-L*.75)/.3)*.6);tanya.position.set(.9,2.0,1.3)},
 // 1 DPR: pemilu, partai politik
 ({t,s,L})=>{reset(PM,t,1);reset(DR,t,2);H.g.position.set(-3.0,0,.8);H.g.rotation.y=.5;
  kotak.visible=true;kotak.scale.setScalar(1);kotak.position.set(-1.7,0,.6);
  PM.g.position.set(-.9,0,.9);PM.g.rotation.y=-.9;const d=ss((s-.4)/.9);arm(PM,0,-1.3,0,-.2);
  surat.visible=d<1;surat.scale.setScalar(1);surat.position.set(lerp(-1.25,-1.7,d),lerp(1.45,.95,d),lerp(1.0,.6,d));surat.rotation.set(-.6,0,0);
  bendera.forEach((f,i)=>{show(f,pop((s-1.3-i*.25)/.3));f.position.set(-.2+i*.65,0,-.8)});
  const w=ss((s-L*.5)/.6);DR.g.visible=s>L*.5;DR.g.position.set(lerp(3.4,1.6,w),0,.9);DR.g.rotation.y=-.3;if(w<1)walk(DR,t);else arm(DR,1,-2.5,.3+.2*Math.sin(t*8),-.2)},
 // 2 DPR: membentuk UU, anggaran, mengawasi
 ({t,s,L})=>{reset(DR,t,2);DR.g.position.set(17.9,0,.9);DR.g.rotation.y=.35;talk(DR,t);arm(DR,1,-1.4,0,-.3);
  const a=L*.28;show(ruu,s<a?pop((s-.3)/.3):0);ruu.position.set(19.0,1.75,1.1);
  const c=ss((s-.9)/.4);cap.stamp.visible=s>.7&&s<a+.3;cap.stamp.scale.setScalar(1.4);cap.stamp.position.set(19.0,lerp(3.0,2.35,c),1.3);cap.stamp.rotation.x=Math.PI/2;
  show(uu,s>=a?1:0);uu.position.set(19.0,1.75,1.1);
  show(koin,pop((s-L*.38)/.3)*1.2);koin.position.set(20.25,.45,1.1);
  show(mag,pop((s-L*.68)/.3));mag.position.set(21.5,1.9+.06*Math.sin(t*3),1.2);mag.rotation.set(0,0,.2*Math.sin(t*2));
  [uu,koin,mag].forEach((o,i)=>{if(s>L*(.24+.3*i)){show(C[i],pop((s-L*(.24+.3*i))/.25)*.35);C[i].position.set(19.0+i*1.25+.4,.75,1.5)}})},
 // 3 DPD: wakil daerah, tiap provinsi sama
 ({t,s,L})=>{reset(DD,t,1);DD.g.position.set(0,0,-.6);arm(DD,1,-2.5,.3+.2*Math.sin(t*7),-.2);
  petak.forEach((p,i)=>{show(p,pop((s-.6-i*.4)/.35));p.position.set(-1.55+i*1.55,0,1.3);p.scale.multiplyScalar(.8)});
  show(kP,pop((s-.2)/.3)*.6);kP.position.set(-1.7,2.3,.2);
  if(s>L*.62){show(C[0],pop((s-L*.62)/.25)*.4);C[0].position.set(2.6,1.0,1.5)}},
 // 4 DPD bawa RUU daerah ke DPR
 ({t,s,L})=>{reset(DD,t,1);reset(DR,t,2);const w=cl(s/(L*.45));DD.g.position.set(lerp(16.4,19.0,w),0,.9);if(w<1){DD.g.rotation.y=1.4;walk(DD,t)}else{DD.g.rotation.y=.3;talk(DD,t)}
  DR.g.position.set(21.2,0,.8);DR.g.rotation.y=-.5;if(w>=1){arm(DR,1,-1.0,0,-.4);mood(DR,1)}
  if(s<L*.7){arm(DD,0,-1.2,.05,-.5);hold(ruuD,DD,0,.15,.15);ruuD.rotation.set(0,.4,0)}
  else{const k=ss((s-L*.7)/.4);ruuD.visible=true;ruuD.scale.setScalar(lerp(1,1.3,k));ruuD.position.set(20.1,lerp(1.6,2.3,k)+.04*Math.sin(t*3),1.1);ruuD.rotation.set(0,0,0);
   show(C[0],pop((s-L*.8)/.25)*.4);C[0].position.set(20.9,1.5,1.5)}},
 // 5 MPR = DPR + DPD
 ({t,s,L})=>{reset(DR,t,2);reset(DD,t,1);const w=ss(s/(L*.4));DR.g.position.set(lerp(-3.6,-.8,w),0,.6);DD.g.position.set(lerp(3.6,.8,w),0,.6);
  if(w<1){DR.g.rotation.y=1.4;DD.g.rotation.y=-1.4;walk(DR,t);walk(DD,t)}else{arm(DR,1,-.9,-.5,-.3);arm(DD,0,-.9,-.5,-.3);mood(DR,1);mood(DD,1)}
  show(gap,pop((s-L*.35)/.4));gap.position.set(0,0,-.9);
  const kk=s<L*.35?1:1-ss((s-L*.35)/.3);
  show(kD,pop((s-.2)/.3)*.45*kk);kD.position.set(DR.g.position.x,1.6,1.2);kD.rotation.set(0,0,0);
  show(kP,pop((s-.4)/.3)*.45*kk);kP.position.set(DD.g.position.x,1.6,1.2);kP.rotation.set(0,0,0)},
 // 6 MPR: ubah & tetapkan UUD, lantik presiden
 ({t,s,L})=>{reset(PR,t,2);show(buku,pop((s-.3)/.35));buku.position.set(40,1.9+.03*Math.sin(t*2),.6);buku.rotation.set(-.15,0,0);
  pena.visible=s>.9&&s<L*.55;pena.scale.setScalar(1);pena.position.set(40.3+.12*Math.sin(t*10),2.0,.95);
  const w=ss((s-L*.5)/.6);PR.g.visible=s>L*.5;PR.g.position.set(lerp(43.0,41.0,w),0,1.0);PR.g.rotation.y=w<1?-1.4:-.3;if(w<1)walk(PR,t);else{arm(PR,1,-2.6,.05,-.1);arm(PR,0,-.9,.3,-.8)}
  show(kM,pop((s-.2)/.3)*.5);kM.position.set(38.5,1.6,1.2);kM.rotation.set(0,.15,0)},
 // 7 ringkasan
 ({t,s,L})=>{H.g.position.set(0,0,-.8);arm(H,1,-1.7,.2,-.2);
  [sD,sP,sM].forEach((k,i)=>{show(k,pop((s-.5-i*L*.22)/.35)*.78);k.position.set(-1.6+i*1.6,1.35+.03*Math.sin(t*2+i),1.2);k.rotation.set(0,.12-.12*i,0);
   if(s>.8+i*L*.22){show(C[i],pop((s-.8-i*L*.22)/.25)*.3);C[i].position.set(-1.1+i*1.6,.85,1.6)}})},
 // 8 penutup
 ({t,s,L})=>{H.g.position.set(0,0,.9);arm(H,0,-.2,0,-.3);arm(H,1,-2.7,.35+.25*Math.sin(t*9),-.25);reset(DR,t,1);DR.g.position.set(-1.7,0,.1);arm(DR,1,-2.6,.3+.25*Math.sin(t*8),-.2);reset(DD,t,2);DD.g.position.set(1.7,0,.1);arm(DD,0,-2.6,.3+.25*Math.sin(t*8+1),-.2)}
];
const bicara=[0,7,8];
const ada={0:1,7:1,8:1};
jalankan({K,adegan,props,tokoh,
 hukum:{teks:'UUD 1945 Pasal 2, 3, 20, 20A, 22C, 22D',dari:2,sampai:4},
 sebelum({b,t,s,L}){reset(H,t);H.g.visible=!!ada[b];H.g.position.y=0;if(bicara.includes(b)&&s<L-.1)talk(H,t*.8);
  const p=st[b];if(p)show(p,pop((s-(b==0?-1:.12))/.35));}});
