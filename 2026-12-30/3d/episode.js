// 30 Des 2026, Tanya Hukum: ijazah ditahan perusahaan
import {W,person,tag,diKepala,diTitik,hold,show,panjang,kantor,meja,centang,silang,capStempel,arm,mood,talk,lerp,ss,pop,buatHero,kartu,dok,ijazahT,loket,brankas,hp,muncul,masuk,lambai,cap,mulai,ada} from './bantu.js';
const H=buatHero(),bos=person({shirt:0xffffff,jacket:0x4b3b5c,tie:0xc8322b,hair:0x2a1a12,fat:1.15,skin:0xb87d55}),hrd=person({shirt:0xe8a91c,bun:1,hair:0x23150f,skin:0xd9a27a}),dinas=person({shirt:0xb8a06a,pants:0x6b5a3a,hair:0x1a120c});
kantor(20,'PERUSAHAAN');meja(40,'BAGIAN HRD');
const ij=ijazahT(),ijB=ijazahT(),lam=dok('LAMARAN',W.n),se=dok('SURAT',W.m,'EDARAN'),jan=dok('PERJANJIAN',W.h,'TERTULIS'),sur=dok('SURAT',W.n,'PERMINTAAN'),lap=dok('LAPORAN',W.k),bk=brankas(),lk=loket('DINAS TENAGA KERJA'),h=hp(),X=[silang(),silang()],C=[centang(),centang()];
tag('Sudah resign',0,.3,2.2,diKepala(H,2.75));tag('Jaminan kerja',1,panjang(1)*.5,9,diTitik(40,2.75,.6));tag('Ijazah aslinya?',2,panjang(2)*.4,9,diTitik(1.1,2.75,1));
tag('Dilarang',3,panjang(3)*.5,9,diTitik(1.15,.75,1.3));tag('Dibiayai perusahaan',4,panjang(4)*.3,9,diTitik(-1.05,.62,1.3));tag('Foto buktinya',5,panjang(5)*.62,9,diTitik(18.6,2.75,1.2));
const adegan=[
({t,s})=>{H.g.position.set(18.7,0,1);H.g.rotation.y=.5;mood(H,-1);arm(H,1,-1.2,.1,-.5);ada(bos,21.3,1,-.4);arm(bos,0,-1.5,.1,-.5);hold(ij,bos,0,.2,.25);arm(bos,1,-.3,.5,-1.6);show(bk,.001)},
({t,s,L})=>{ada(H,38.8,1.1,.7);H.g.visible=true;arm(H,1,-1.35,0,-.3);ada(hrd,40.9,-.65,-.3);hrd.g.position.y=.35;const k=ss((s-L*.35)/.8);if(k>.6)arm(hrd,0,-1.5,0,-.4);talk(hrd,t);muncul(ij,s,.1,lerp(39.45,40.5,k),1.75,lerp(1.5,.6,k),.85)},
({t,s,L})=>{H.g.position.set(-1.1,0,.9);H.g.rotation.y=.4;mood(H,-1);arm(H,1,-1.3,.05,-.5);arm(H,0,-2.3,.1,-1.8);muncul(lam,s,.2,1.1,1.55,1,1.15);show(X[0],pop((s-L*.55)/.3)*.8);X[0].position.set(1.1,1.4,1.4)},
({t,s,L})=>{H.g.position.set(0,0,-.5);arm(H,0,-1.5,.35,-.2);arm(H,1,-1.5,.35,-.2);muncul(se,s,.2,-1.15,1.5,1.2,1.2);muncul(ijB,s,L*.35,1.15,1.6,1.2,1.15);show(X[0],pop((s-L*.55)/.3)*.85);X[0].position.set(1.15,1.6,1.6)},
({t,s,L})=>{H.g.position.set(0,0,-.6);arm(H,1,-2.4,.2,-.4);muncul(ij,s,.4,-1.05,1.45,1.2,1.15);muncul(jan,s,L*.55,1.2,1.5,1.2,1.15);show(C[0],pop((s-L*.72)/.3)*.6);C[0].position.set(1.7,.95,1.6)},
({t,s,L})=>{const k=ss((s-L*.3)/.7);H.g.position.set(18.6,0,1.1);H.g.rotation.y=.6;arm(H,1,-1.35,0,-.3);ada(bos,21.2,1,-.5);if(k>.5)arm(bos,0,-1.4,0,-.4);muncul(sur,s,.1,lerp(19.4,20.5,k),1.7,1.5,.8);if(s>L*.6){arm(H,0,-1.6,0,-.7);hold(h,H,0,.15,.15);arm(H,1,-.4)}},
({t,s,L})=>{show(lk,1);lk.position.set(.5,0,-.2);ada(dinas,.7,-.9,-.2);dinas.g.position.y=.3;talk(dinas,t);const w=masuk(H,t,s,-3.6,-1.3,1.1,1,.6);H.g.visible=true;if(w)arm(H,1,-1.35,0,-.4);muncul(lap,s,L*.35,lerp(-.5,.4,ss((s-L*.5)/.6)),1.65,1.1,.75);show(C[0],pop((s-L*.8)/.3)*.6);C[0].position.set(1.2,1.5,1.3)},
({t})=>{lambai(H,t);ada(hrd,-1.7,.1);lambai(hrd,t,1,1);ada(dinas,1.7,.1);lambai(dinas,t,0,2)}];
mulai({hero:H,tokoh:[bos,hrd,dinas],props:[ij,ijB,lam,se,jan,sur,lap,bk,lk,h,...X,...C],adegan,ada:[0,1,2,3,4,5,6,7],bicara:[0,2,3,4,7],hukum:{teks:'SE Menaker M/5/HK.04.00/V/2025',dari:3,sampai:4},
batu:[['IJAZAH DITAHAN?',20],['JADI JAMINAN',40],['SUSAH MELAMAR',0],['DILARANG',0],['PENGECUALIAN',0],['MINTA TERTULIS',20],['LAPOR DISNAKER',0],['NGERTI HUKUM',0]]});
