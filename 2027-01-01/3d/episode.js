// 1 Jan 2027, Pasal Hari Ini: Pasal 1365 KUHPerdata
import {W,person,tag,diKepala,diTitik,hold,show,panjang,kantor,meja,centang,silang,capStempel,arm,mood,talk,lerp,cl,ss,pop,buatHero,kartu,dok,buku,rumah,uang,hp,bola,muncul,masuk,lambai,cap,mulai,ada} from './bantu.js';
const H=buatHero(),tg=person({shirt:0xd9542b,pants:0x33363f,hair:0x2a1a12,kumis:0x2a1a12,skin:0xb87d55}),hk=person({shirt:0xffffff,jacket:0x15171c,tie:0xf5f3ea,bun:1,hair:0x23150f,skin:0xd9a27a});
kantor(20,'PENGADILAN NEGERI');meja(40,'MUSYAWARAH');
const R=rumah(),bl=bola(),bk=buku('PASAL','1365','#1c3f7a',0x1c3f7a),u=uang(),h=hp(),nota=dok('NOTA',W.k,'PERBAIKAN'),ks=dok('KESEPAKATAN',W.h),gg=dok('GUGATAN',W.m),st=capStempel(),C=[0,1,2,3].map(()=>centang());
const kr=[['MELANGGAR','HUKUM',W.m],['ADA','KESALAHAN',W.k],['ADA','KERUGIAN',W.u],['SEBAB','AKIBAT',W.n]].map(a=>kartu(...a));
tag('Prang!',0,panjang(0)*.42,1.4,diTitik(.75,2.6,.6));tag('Kaca tetangga',0,panjang(0)*.7,9,diTitik(.9,2.6,.6));tag('Hukum Perdata',1,.6,9,diKepala(H,2.75));tag('Wajib ganti',2,panjang(2)*.5,9,diTitik(0,1.75,1.4));
tag('Foto dulu',4,.4,2.2,diKepala(tg,2.75));tag('Simpan nota',4,panjang(4)*.58,9,diTitik(1.2,2.55,1.4));tag('Tanda tangan',5,panjang(5)*.62,9,diTitik(40,2.8,1));tag('Gugat perdata',6,panjang(6)*.45,9,diTitik(19.9,2.75,1.4));
const rum=(p,x=1.2)=>{show(R,1);R.position.set(x,0,-1.4);R.utuh.visible=!p;R.pecah.visible=p};
const adegan=[
({t,s,L})=>{const k0=.7,k=cl((s-k0)/(L*.42-k0)),p=k>=1;rum(p);ada(H,-1.5,.9,.7);if(s<k0+.4){H.leg[1].rotation.x=-1.1*Math.sin(cl((s-.35)/.7)*3.14);arm(H,0,.5,.3);arm(H,1,-.8,.3)}bl.visible=k<1;bl.scale.setScalar(1);bl.position.set(lerp(-1.1,.65,k),lerp(.26,1.25,k)+Math.sin(k*3.14)*1.1,lerp(1.3,-.3,k));bl.rotation.set(t*9,0,t*5);if(p){mood(H,-1);arm(H,0,-2.5,.2,-1.1);arm(H,1,-2.5,.2,-1.1)}const w=masuk(tg,t,s-L*.6,3.6,1.5,1,.7,-.6);tg.g.visible=s>L*.6;mood(tg,-1);if(w){arm(tg,0,-1.6,.2,-.2);talk(tg,t)}},
({t,s,L})=>{ada(H,38.6,1.1,.5);arm(H,1,-1.8,.1,-.2);muncul(bk,s,.3,40.2,2.25,.9,1.45)},
({t,s,L})=>{rum(true,1.3);ada(H,-1.6,.9,.6);arm(H,1,-1.3,0,-.4);ada(tg,1.5,.9,-.6);const k=ss((s-L*.45)/1.1);mood(tg,k>.8?1:-1);if(k>.6)arm(tg,0,-1.3,0,-.4);muncul(u,s,.4,lerp(-.75,.75,k),1.05+Math.sin(k*3.14)*.5,1.4,.95)},
({t,s,L})=>{ada(H,0,-1);arm(H,0,-1.6,.35,-.2);arm(H,1,-1.6,.35,-.2);kr.forEach((k,i)=>{const a=L*(.3+i*.165);muncul(k,s,a,i%2?1.05:-1.05,i<2?2.05:.85,1.4,1.12);show(C[i],pop((s-a-.3)/.25)*.42);C[i].position.set((i%2?1.05:-1.05)+.72,(i<2?2.05:.85)-.35,1.6)})},
({t,s,L})=>{rum(true,.9);ada(tg,-1.5,1,.9);if(s<L*.55){arm(tg,1,-1.6,0,-.4);hold(h,tg,1,.15,.12);h.rotation.y=2.6}else arm(tg,1,-1.4,0,-.4);muncul(nota,s,L*.55,1.2,1.4,1.4,1.05)},
({t,s,L})=>{ada(H,38.75,1.05,.7);ada(tg,41.25,1.05,-.7);arm(H,1,-1.2,0,-.4);arm(tg,0,-1.2,0,-.4);if(s<L*.5){talk(H,t);}muncul(ks,s,L*.42,40,1.95,1,1.05);cap(st,s,L*.68,40.2,1.7,1.0)},
({t,s,L})=>{const w=masuk(H,t,s,16.6,18.6,1.1,1,.4);H.g.visible=true;if(w)arm(H,1,-1.35,0,-.3);muncul(gg,s,.5,19.9,1.7,1.4,1.0);ada(hk,21.5,.9,-.4);arm(hk,0,-1.0,.1,-.8)},
({t})=>{lambai(H,t);ada(tg,-1.7,.1);lambai(tg,t,1,1);ada(hk,1.7,.1);lambai(hk,t,0,2)}];
mulai({hero:H,tokoh:[tg,hk],props:[R,bl,bk,u,h,nota,ks,gg,...kr,st.stamp,st.seal,...C],adegan,ada:[0,1,2,3,5,6,7],bicara:[1,3,7],hukum:{teks:'Pasal 1365 KUHPerdata',dari:2,sampai:3},
batu:[['WAJIB GANTI?',0],['PASAL 1365',40],['GANTI RUGI',0],['EMPAT SYARAT',0],['KUMPULKAN BUKTI',0],['DAMAI DULU',40],['BARU GUGAT',20],['NGERTI HUKUM',0]]});
