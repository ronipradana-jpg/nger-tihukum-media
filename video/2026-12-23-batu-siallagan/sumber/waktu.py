"""Buat data.json (waktu adegan + teks per kata).
  python3 waktu.py narasi.txt narasi.mp3 [words.json]
narasi.txt: SATU BARIS = SATU ADEGAN. words.json: hasil transkrip ElevenLabs (words_download_url).
Tanpa words.json, waktu dibagi menurut jumlah huruf (kurang presisi, tapi jalan)."""
import difflib,json,re,subprocess,sys
JEDA=.15
baris=[b.split() for b in open(sys.argv[1],encoding='utf-8').read().splitlines() if b.strip()]
T=[w for b in baris for w in b]
dn=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',sys.argv[2]],capture_output=True,text=True,check=True).stdout)
n=lambda w:re.sub(r'\W','',w.lower())
S=[None]*len(T)
if len(sys.argv)>3:
    W=json.load(open(sys.argv[3]));W=[w for w in (W['words'] if isinstance(W,dict) else W) if w.get('type','word')=='word']
    if len(W)==len(T):S=[w['start'] for w in W]
    else:
        for m in difflib.SequenceMatcher(None,[n(w) for w in T],[n(w['text']) for w in W],autojunk=False).get_matching_blocks():
            for k in range(m.size):S[m.a+k]=W[m.b+k]['start']
        print(f'Peringatan: naskah {len(T)} kata, transkrip {len(W)} kata; waktu dicocokkan')
if S[0] is None:S[0]=0.
i=0;S2=S+[dn]
while i<len(T):  # isi yang kosong sebanding jumlah huruf
    j=i+1
    while S2[j] is None:j+=1
    tot=sum(len(w)+2 for w in T[i:j]);a=S2[i];x=a
    for k in range(i,j):
        S2[k]=x;x+=(S2[j]-a)*(len(T[k])+2)/tot
    i=j
S=[x+JEDA for x in S2[:-1]]
beats=[];k=0
for b in baris:beats.append(0 if k==0 else round(S[k]-.05,3));k+=len(b)
caps=[];cur=[];awal=set();k=0
for b in baris:awal.add(k);k+=len(b)
for i,(t,s) in enumerate(zip(T,S)):
    if cur and (i in awal or len(cur)>=3 or len(' '.join(w['t'] for w in cur)+' '+t)>19):caps.append(cur);cur=[]
    cur.append({'t':t,'s':round(s,3)})
    if t[-1] in ',.?!':caps.append(cur);cur=[]
if cur:caps.append(cur)
akhir=dn+JEDA;C=[{'s':0 if i==0 else c[0]['s'],'e':caps[i+1][0]['s'] if i+1<len(caps) else akhir+.4,'w':c} for i,c in enumerate(caps)]
dur=round(akhir+1.6,2)
json.dump({'beats':beats,'dur':dur,'caps':C},open('data.json','w'),ensure_ascii=False)
print(f'{len(beats)} adegan, durasi video {dur} dtk');[print(i,b,' '.join(x)) for i,(b,x) in enumerate(zip(beats,baris))]
