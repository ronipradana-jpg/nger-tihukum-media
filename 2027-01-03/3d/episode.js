// 3 Jan 2027, Pidana: setahun KUHP dan KUHAP baru
import {W,person,tag,diKepala,diTitik,hold,show,panjang,kantor,meja,centang,silang,arm,mood,talk,lerp,cl,ss,pop,buatHero,kartu,dok,buku,jeruji,sapu,cctv,gedungKecil,muncul,masuk,lambai,mulai,ada} from './bantu.js';
const H=buatHero(),tk=person({shirt:0xe8762b,pants:0x33363f,hair:0x1a120c,skin:0xb87d55}),py=person({shirt:0xffffff,jacket:0x4a5560,tie:0x1c3f7a,hair:0x2a1a12,glasses:1}),kb=person({shirt:0x2f9e6e,bun:1,hair:0x23150f,skin:0xd9a27a});
kantor(20,'PENGADILAN');meja(40,'PENYIDIK');
const k1=buku('KUHP','BARU','#7a1f1c'),k2=buku('KUHAP','BARU','#1c3f7a',0x1c3f7a),th=kartu('1','TAHUN',W.k,1.3,.81),jr=jeruji(),sp=sapu(),lima=kartu('< 5','TAHUN',W.h,1.9,1.19),cc=cctv(),g3=[gedungKecil('RS',0x2f7d57),gedungKecil('PANTI',0xb8860b),gedungKecil('SEKOLAH',0x1c3f7a)],dm=dok('DAMAI',W.h),x3=[kartu('KORUPSI','',W.m,1.7,1.06),kartu('TERORISME','',W.m,1.7,1.06),kartu('KEKERASAN','SEKSUAL',W.m,1.7,1.06)],X=[0,1,2].map(()=>silang()),C=[centang(),centang()];
tag('Penjara',1,.2,panjang(1)*.45,diTitik(0,3.0,.9));tag('Kerja sosial',1,panjang(1)*.62,9,diKepala(tk,2.7));tag('Ancaman pidana',2,panjang(2)*.4,9,diTitik(20.6,2.8,1.4));tag('Direkam',4,panjang(4)*.5,9,diTitik(40,3.0,.6));tag('Pelaku',5,.3,9,diKepala(tk,2.7));tag('Korban',5,.3,9,diKepala(kb,2.8));
const nyapu=(P,t,x,z)=>{arm(P,0,-1.0,-.15,-.5);arm(P,1,-1.2,-.15,-.5);show(sp,1);sp.position.set(x+.35*Math.sin(t*5),0,z);sp.rotation.set(-.15,0,.28*Math.sin(t*5))};
const adegan=[
({t,s,L})=>{ada(H,0,-.4);arm(H,0,-1.5,.35,-.2);arm(H,1,-1.5,.35,-.2);muncul(k1,s,s<.05?-1:-.4,-1.15,1.4,1.2,1.15);muncul(k2,s,.5,1.15,1.4,1.2,1.15);muncul(th,s,.1,0,.75,1.6,.85)},
({t,s,L})=>{ada(tk,0,.5);const k=ss((s-L*.5)/.7);show(jr,1);jr.position.set(0,k*5,1.2);mood(tk,k>.4?1:-1);if(k<.4){arm(tk,0,-1.4,0,-.8);arm(tk,1,-1.4,0,-.8)}else nyapu(tk,t,.1,1.3)},
({t,s,L})=>{ada(H,18.7,1,.5);arm(H,1,-1.8,.1,-.2);muncul(lima,s,L*.3,20.6,1.75,1.4,1.2);show(C[0],pop((s-L*.7)/.3)*.7);C[0].position.set(21.5,1.15,1.8)},
({t,s,L})=>{g3.forEach((g,i)=>{muncul(g,s,L*(.12+.24*i),-1.6+i*1.6,0,-.1,1.05,0)});const x=lerp(-1.7,1.4,cl(s/L));ada(tk,x,1.2,.2);nyapu(tk,t,x+.25,1.7)},
({t,s,L})=>{ada(py,38.7,.95,.7);talk(py,t);arm(py,1,-1.1,0,-.7);ada(tk,41.2,.95,-.7);mood(tk,-1);show(cc,1);cc.position.set(40,2.75,.5);cc.rotation.set(.45,.15+.3*Math.sin(t),0);cc.scale.setScalar(1.35);cc.lampu.visible=Math.sin(t*7)>-.2},
({t,s,L})=>{const k=ss((s-.2)/1);ada(tk,lerp(-2.6,-.72,k),.9,1.0);ada(kb,lerp(2.6,.72,k),.9,-1.0);if(k>.9){arm(tk,1,-1.2,-.1,-.25);arm(kb,0,-1.2,-.1,-.25)}ada(H,0,-.9);muncul(dm,s,L*.45,0,1.0,1.6,.75);show(C[0],pop((s-L*.75)/.3)*.5);C[0].position.set(.45,.7,1.9)},
({t,s,L})=>{ada(H,18.3,.3,.4);mood(H,-1);arm(H,1,-1.7,.2,-.2);x3.forEach((k,i)=>{const p=[[19.1,2.2],[20.95,2.2],[20.2,1.0]][i];muncul(k,s,L*(.1+.17*i),p[0],p[1],1.4,1);show(X[i],pop((s-L*.68-i*.12)/.25)*.62);X[i].position.set(p[0],p[1],1.75)})},
({t})=>{lambai(H,t);ada(kb,-1.7,.1);lambai(kb,t,1,1);ada(py,1.7,.1);lambai(py,t,0,2)}];
mulai({hero:H,tokoh:[tk,py,kb],props:[k1,k2,th,jr,sp,lima,cc,...g3,dm,...x3,...X,...C],adegan,ada:[0,2,5,6,7],bicara:[0,2,6,7],hukum:{teks:'Pasal 85 KUHP (UU 1/2023)',dari:3,sampai:3},
batu:[['SETAHUN BERLAKU',0],['BUKAN PENJARA',0],['PERKARA RINGAN',20],['KERJA SOSIAL',0],['WAJIB DIREKAM',40],['BISA DAMAI',0],['TIDAK BISA',20],['NGERTI HUKUM',0]]});
