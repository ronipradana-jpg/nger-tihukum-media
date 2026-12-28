// 31 Des 2026, HAN: minta data ke kantor pemerintah
import {W,person,tag,diKepala,diTitik,hold,show,panjang,kantor,meja,centang,silang,capStempel,arm,mood,talk,lerp,ss,pop,buatHero,kartu,dok,kalender,loket,gembok,palu,muncul,masuk,lambai,cap,mulai,ada} from './bantu.js';
const H=buatHero(),pt=person({shirt:0xb8a06a,pants:0x6b5a3a,hair:0x1a120c,skin:0xb87d55}),at=person({shirt:0xb8a06a,pants:0x6b5a3a,peci:1,glasses:1,fat:1.15}),w1=person({shirt:0xb03a48,bun:1,hair:0x23150f,skin:0xd9a27a}),w2=person({shirt:0x2f9e6e,cap:0xd9542b});
kantor(20,'KANTOR PEMERINTAH');meja(40,'INFORMASI');
const ang=dok('DATA',W.k,'ANGGARAN'),hak=kartu('HAK','INFORMASI',W.h,1.9,1.19),mint=dok('PERMINTAAN',W.n),k10=kalender('10','HARI KERJA'),k7=kalender('+7','HARI KERJA',W.n),r1=dok('RAHASIA',W.m,'PERTAHANAN'),r2=dok('DATA',W.u,'PRIBADI'),kb=dok('KEBERATAN',W.m),lk=loket('KOMISI INFORMASI','#1c3f7a'),pl=palu(),G=[gembok(),gembok()],st=capStempel(),X=silang(),C=[centang(),centang()];
tag('Data anggaran?',0,.3,2.4,diKepala(H,2.75));tag('Pulang saja',0,panjang(0)*.6,9,diKepala(pt,2.75));tag('Setiap orang',1,.4,9,diKepala(H,2.8));tag('Tanda bukti',2,panjang(2)*.62,9,diTitik(40.2,2.75,1));
tag('Wajib dijawab',3,panjang(3)*.15,9,diTitik(-1.15,.35,1.4));tag('Perpanjangan',3,panjang(3)*.62,9,diTitik(1.15,.35,1.4));tag('Atasan petugas',5,panjang(5)*.45,9,diKepala(at,2.8));
const adegan=[
({t,s,L})=>{ada(H,18.7,1,.5);arm(H,1,-1.3,.1,-.5);muncul(ang,s,.2,19.75,1.5,1.4,.72);ada(pt,21.3,1,-.4);if(s>L*.55){mood(H,-1);arm(pt,1,-1.6,.7,-.1);talk(pt,t);mood(pt,-1);show(X,pop((s-L*.62)/.3)*.6);X.position.set(19.75,1.45,1.8)}},
({t,s,L})=>{ada(H,0,-.5);arm(H,1,-2.7,.2,-.2);ada(w1,-1.7,-.1);arm(w1,0,-2.6,.2,-.2);ada(w2,1.7,-.1);arm(w2,1,-2.6,.2,-.2);muncul(hak,s,.5,0,1.15,1.5,.95);show(C[0],pop((s-L*.7)/.3)*.6);C[0].position.set(.9,.75,1.9)},
({t,s,L})=>{ada(H,38.7,1.1,.7);arm(H,1,-1.35,0,-.3);ada(pt,41.1,-.65,-.3);pt.g.position.y=.35;talk(pt,t);muncul(mint,s,.15,lerp(39.4,40.2,ss((s-.6)/.6)),1.85,1,1);cap(st,s,L*.55,40.35,1.65,1.0)},
({t,s,L})=>{ada(H,0,-.7);arm(H,s<L*.6?0:1,-1.7,.3,-.2);muncul(k10,s,.4,-1.15,1.45,1.2,1.05);muncul(k7,s,L*.58,1.15,1.45,1.2,1.05)},
({t,s,L})=>{ada(H,0,-.7);arm(H,0,-.6,.1,-1.9);muncul(r1,s,L*.3,-1.15,1.5,1.2,1.2);muncul(r2,s,L*.62,1.15,1.5,1.2,1.2);G.forEach((g,i)=>muncul(g,s,L*(.42+i*.32),i?1.15:-1.15,1.2,1.45,.95))},
({t,s,L})=>{ada(H,18.6,1.1,.6);arm(H,1,-1.35,0,-.3);const w=masuk(at,t,s-L*.3,23.6,21.2,1,.9,-.5);at.g.visible=s>L*.3;if(w)arm(at,0,-1.4,0,-.4);muncul(kb,s,.2,lerp(19.5,20.5,ss((s-L*.6)/.6)),1.7,1.5,.85)},
({t,s,L})=>{show(lk,1);lk.position.set(.5,0,-.2);ada(w1,.9,-.9,-.2);w1.g.position.y=.3;talk(w1,t);const w=masuk(H,t,s,-3.6,-1.35,1.1,1,.6);H.g.visible=true;if(w)arm(H,1,-1.3,0,-.4);muncul(kb,s,L*.35,-.35,1.7,.9,.7);const q=Math.max(0,Math.sin((s-L*.5)*7));muncul(pl,s,L*.45,1.1,1.1,.5,.95);pl.rotation.z=-.2-.55*q},
({t})=>{lambai(H,t);ada(w1,-1.7,.1);lambai(w1,t,1,1);ada(w2,1.7,.1);lambai(w2,t,0,2)}];
mulai({hero:H,tokoh:[pt,at,w1,w2],props:[ang,hak,mint,k10,k7,r1,r2,kb,lk,pl,...G,st.stamp,st.seal,X,...C],adegan,ada:[0,1,2,3,4,5,6,7],bicara:[1,3,4,7],hukum:{teks:'UU 14/2008 Pasal 4, 17, 22, 35, 37',dari:3,sampai:4},
batu:[['DISURUH PULANG?',20],['HAK KAMU',0],['AJUKAN DULU',40],['10 + 7 HARI',0],['DIRAHASIAKAN',0],['KEBERATAN',20],['BAWA KE SINI',0],['NGERTI HUKUM',0]]});
