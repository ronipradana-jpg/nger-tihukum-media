"""Gabungkan gambar, narasi, efek suara, dan musik.
  python3 gabung.py bisu.mp4 narasi.mp3 YYYY-MM-DD FOLDER_TUJUAN
Hasil: nger-tihukum-YYYY-MM-DD.mp4 (Instagram) dan nger-tihukum-YYYY-MM-DD-tiktok.mp4 (di bawah 9,5 MB, untuk TikTok).
efek.json (opsional): [[adegan, detik, jenis], ...]; detik boleh "50%" dari panjang adegan. Jenis: pop, thud, ding, buz, whoosh."""
import datetime as dt,glob,json,os,subprocess,sys,wave
import numpy as np
bisu,nar,tgl,out=sys.argv[1:5]
def cari_musik():
    d=os.path.abspath(os.path.dirname(__file__))
    for r in(os.path.join(d,'..','..'),'/home/claude/nger-tihukum-media'):
        m=sorted(glob.glob(os.path.join(r,'musik','musik-*.m4a')))
        if m:return m
    sys.exit('Folder musik/ kosong')
m=cari_musik();lagu=m[(dt.date.fromisoformat(tgl)-dt.date(1970,1,1)).days%len(m)]
D=json.load(open('data.json'));B=D['beats'];dur=D['dur'];n=44100;a=np.zeros(int((dur+2)*n));r=np.random.default_rng(1);T=lambda d:np.arange(int(d*n))/n
def suara(j):
    if j=='pop':t=T(.12);return .2*np.sin(2*np.pi*(420*t+2200*t*t))*np.exp(-t*32)
    if j=='whoosh':t=T(.4);return .4*np.convolve(r.normal(size=len(t)),np.ones(24)/24,'same')*np.sin(np.pi*t/.4)**2
    if j=='thud':t=T(.25);return .5*(np.sin(2*np.pi*(90*t-90*t*t))*np.exp(-t*18)+.25*r.normal(size=len(t))*np.exp(-t*70))
    if j=='ding':t=T(.9);return .12*(np.sin(2*np.pi*1046*t)+.6*np.sin(2*np.pi*1568*t))*np.exp(-t*5)
    if j=='buz':t=T(.3);return .065*np.sign(np.sin(2*np.pi*150*t))*np.exp(-t*9)
    sys.exit('Jenis efek tidak dikenal: '+j)
def taruh(t,x):i=max(0,int(t*n));x=x[:len(a)-i];a[i:i+len(x)]+=x
for b in B[1:]:taruh(b-.15,suara('whoosh'))
if os.path.exists('efek.json'):
    for b,s,j in json.load(open('efek.json')):
        L=(B+[dur])[b+1]-B[b];taruh(B[b]+(float(s[:-1])/100*L if isinstance(s,str) else s),suara(j))
w=wave.open('.sfx.wav','wb');w.setparams((1,2,n,0,'NONE',''));w.writeframes((np.clip(a[:int(dur*n)],-1,1)*32767).astype('<i2').tobytes());w.close()
fc=(f'[1:a]loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100,adelay=150|150,apad,atrim=0:{dur},aformat=channel_layouts=stereo,asplit=2[v][k];'
 f'[3:a]atrim=0:{dur},loudnorm=I=-16:TP=-1.5,aresample=44100,volume=-9dB,afade=t=out:st={dur-2}:d=2[m];[m][k]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[d];'
 '[2:a]aformat=channel_layouts=stereo[s];[v][d][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.89[o]')
os.makedirs(out,exist_ok=True);ig=os.path.join(out,f'nger-tihukum-{tgl}.mp4');tt=ig[:-4]+'-tiktok.mp4'
def ff(*x):subprocess.run(['ffmpeg','-v','error','-y',*x],check=True)
ff('-i',bisu,'-i',nar,'-i','.sfx.wav','-stream_loop','-1','-i',lagu,'-filter_complex',fc,'-map','0:v','-map','[o]','-c:v','libx264','-b:v','3500k','-maxrate','6M','-bufsize','10M','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-ar','44100','-t',str(dur),'-movflags','+faststart',ig)
br=int(9.2e6*8/dur)-128000
for _ in range(4):
    ff('-i',ig,'-vf','scale=720:1280:flags=lanczos','-c:v','libx264','-b:v',str(br),'-maxrate',str(int(br*1.4)),'-bufsize',str(br*2),'-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',tt)
    if os.path.getsize(tt)<9.5e6:break
    br=int(br*.88)
else:sys.exit('Versi TikTok masih terlalu besar')
os.remove('.sfx.wav')
for f in(ig,tt):print(f,round(os.path.getsize(f)/1e6,1),'MB')
print('Musik:',os.path.basename(lagu))
