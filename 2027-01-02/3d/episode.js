// 2 Jan 2027, Sejarah Hukum: pernyataan domein 1870
import {T,W,M,add,box,person,tag,diKepala,diTitik,hold,show,panjang,kantor,meja,centang,silang,capStempel,arm,mood,talk,lerp,cl,ss,pop,buatHero,kartu,dok,buku,papan,tanaman,bendera,muncul,masuk,lambai,cap,mulai,ada,sc} from './bantu.js';
const H=buatHero(),pn=person({shirt:0x6b7f5a,pants:0x4a3b2a,caping:1,skin:0xa8703f}),pj=person({shirt:0xf5f0e0,pants:0xf0ead6,pith:0xf5efdc,kumis:0xb98a4e,skin:0xe8c09a,shoe:0x3a2a1a}),tt=person({shirt:0x2b2b33,kain:0x7a3b1d,sarung:0x6f4a2e,kumis:0xdddddd,skin:0xa8703f}),us=person({shirt:0xffffff,jacket:0xd9cba0,tie:0x5b3a22,pith:0xe0d2a8,skin:0xe8c09a,fat:1.2});
kantor(20,'PERKEBUNAN');meja(40,'TAHUN 1870');
const sw=tanaman(4,9),tb=tanaman(2,9,0x3f7a33,.6,5.6),pp=papan('MILIK NEGARA',W.m),dm=dok('PERNYATAAN',W.m,'DOMEIN'),bt=kartu('MANA','SURATNYA?',W.m),sr=dok('SURAT',W.a,'TANAH'),sewa=dok('SEWA',W.k,'TANAH'),ua=buku('UUPA','1960','#7a1f1c'),bd=bendera(),st=capStempel(),X=[silang(),silang()],C=centang(),atr=kartu('MENGATUR','',W.h,1.7,1.06),mil=kartu('MEMILIKI','',W.m,1.7,1.06);
const ck=new T.Group();sc.add(ck);add(ck,new T.CylinderGeometry(.035,.04,1.4,8),M(0x8a5a32),0,0,0);add(ck,box(.34,.3,.05,.02),M(0x7a828c),0,-.7,.14).rotation.x=.9;
tag('Garapan turun-temurun',0,.2,panjang(0)*.5,diKepala(pn,2.85));tag('Hindia Belanda',1,.5,9,diKepala(pj,3.15));tag('Tanpa bukti',2,panjang(2)*.3,9,diKepala(pn,2.85));tag('Pengakuan adat',3,panjang(3)*.35,9,diTitik(-.9,2.85,.9));tag('Tidak ada',3,panjang(3)*.75,9,diTitik(1.5,2.55,1.2));tag('Puluhan tahun',4,panjang(4)*.55,9,diTitik(19.5,2.6,1.4));tag('Dicabut',5,panjang(5)*.72,9,diTitik(1.35,2.5,1.2));
const sawah=()=>{show(sw,1);sw.position.set(0,0,-.6)};
const cangkul=(P,t)=>{const a=-1.6-.7*Math.sin(t*4);arm(P,0,a,-.1,-.5);arm(P,1,a,-.1,-.5);hold(ck,P,1,.1,-.1);ck.rotation.set(a*.5+1.2,0,.2)};
const adegan=[
({t,s,L})=>{sawah();ada(pn,-1.2,.7,.4);const d=s>L*.55;if(!d)cangkul(pn,t);else{mood(pn,-1);arm(pn,0,-.4,.3);arm(pn,1,-.4,.3)}const k=cl((s-L*.55)/.35);show(pp,k>0?.88:0);pp.position.set(1.0,lerp(4,0,k*k),1.1)},
({t,s,L})=>{ada(pj,38.9,.95,.5);talk(pj,t);arm(pj,1,-1.4,0,-.3);muncul(dm,s,.5,40.4,2.05,.9,1.3);cap(st,s,L*.6,40.6,1.75,.9)},
({t,s,L})=>{sawah();ada(pn,-1.5,.8,.7);mood(pn,-1);arm(pn,0,-.9,.6,-.9);arm(pn,1,-.9,.6,-.9);ada(pj,1.5,.8,-.6);talk(pj,t);arm(pj,0,-1.6,.1,-.1);if(s<L*.6)muncul(bt,s,.4,0,1.35,1.5,.85);const k=cl((s-L*.62)/.35);show(pp,k>0?.85:0);pp.position.set(0,lerp(4,0,k*k),1.5)},
({t,s,L})=>{sawah();ada(pn,-1.6,.8,.9);ada(tt,-.2,.8,-.9);arm(pn,1,-1.15,-.1,-.3);arm(tt,0,-1.15,-.1,-.3);talk(tt,t);muncul(sr,s,L*.6,1.5,1.45,1.2,1);show(X[0],pop((s-L*.75)/.3)*.75);X[0].position.set(1.5,1.4,1.6)},
({t,s,L})=>{show(tb,1);tb.position.set(20,0,1.3);ada(us,18.7,1.6,.4);arm(us,1,-1.4,0,-.3);talk(us,t);muncul(sewa,s,.5,19.9,1.7,1.7,.95);ada(pn,21.6,1.5,-.2);cangkul(pn,t)},
({t,s,L})=>{show(bd,.8);bd.position.set(-2.0,0,-1);ada(H,-.1,-.8);arm(H,0,-1.7,.3,-.2);muncul(ua,s,.4,-1.0,1.55,1.2,1.25);const k=ss((s-L*.72)/.5);muncul(dm,s,L*.45,1.35,1.4,1.2,1);dm.rotation.z=-.25*k;show(X[0],pop((s-L*.7)/.3)*.8);X[0].position.set(1.35,1.4,1.6)},
({t,s,L})=>{sawah();ada(H,0,.2);arm(H,s<L*.5?0:1,-1.7,.3,-.2);muncul(atr,s,L*.15,-1.15,1.5,1.4,1);muncul(mil,s,L*.58,1.15,1.5,1.4,1);show(C,pop((s-L*.3)/.3)*.6);C.position.set(-.6,.95,1.7);show(X[1],pop((s-L*.7)/.3)*.6);X[1].position.set(1.15,1.45,1.8)},
({t})=>{lambai(H,t);ada(pn,-1.7,.1);lambai(pn,t,1,1);ada(tt,1.7,.1);lambai(tt,t,0,2)}];
mulai({hero:H,tokoh:[pn,pj,tt,us],props:[sw,tb,pp,dm,bt,sr,sewa,ua,bd,ck,st.stamp,st.seal,...X,C,atr,mil],adegan,ada:[5,6,7],hukum:{teks:'UU 5/1960 (UUPA)',dari:5,sampai:6},
batu:[['TANAH SIAPA?',0],['DOMEIN',40],['TANPA BUKTI',0],['HAK ADAT',0],['DISEWA KEBUN',20],['UUPA 1960',0],['NEGARA MENGATUR',0],['NGERTI HUKUM',0]]});
