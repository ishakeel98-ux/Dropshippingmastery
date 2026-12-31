import json,base64,subprocess,os
from concurrent.futures import ThreadPoolExecutor
L=json.load(open("script.json"))
def dec(i):
    if not os.path.exists(f"v{i}.wav"):
        d=json.load(open(f"v{i}.json")); open(f"v{i}.mp3","wb").write(base64.b64decode(d["audio_base64"]))
        subprocess.run(["ffmpeg","-v","error","-y","-i",f"v{i}.mp3","-af","silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-2","-ar","44100","-ac","1",f"v{i}.wav"])
    import wave; w=wave.open(f"v{i}.wav"); return w.getnframes()/44100
with ThreadPoolExecutor(4) as ex: D=list(ex.map(dec,range(len(L))))
# extra silent beat BEFORE a shot's first line / AFTER its last line
PRE=dict(teaser=.5,coins=.2,space=.4,party=.5,vanish=1.0,who=1.0,cupboard=.3,kevin=.3,gran=.4,station=.5,door=.6,mirror=.6,wig=.7,stage=.8,nine=1.2,dark=1.5,back=.8,hug=1.2,cap=.5,frog=.8,rosa=.4,night2=.8,flash=.3,lift=.8,tail=1.4,end=.9,careful=.2,nina1=.4,party2=.2,stairs=.8,faces=.4,bed=.5,theo=.3,tree=.3,elephant=.5,dylan=.5,idea=.6,cement=.4,truth=.6)
POST=dict(teaser=.8,tree=1.0,coins=1.2,basket=1.4,rules=.3,careful=1.6,elephant=1.0,canteen=1.0,exam=1.0,night1=1.2,space=1.0,nina2=1.2,warn=.8,party=.6,party2=.9,vanish=1.6,cupboard=1.0,marks=.9,mom2=.8,dogwall=1.6,kevin=.3,kevin2=.8,station=.6,cement=.8,clock1=.8,gran2=.8,door=1.2,punch=.4,mirror=.6,bark=1.3,stage=.5,nothing=.9,truth=1.0,nine=1.0,dark=1.6,hug=.8,cap=1.0,mom3=1.6,frog=.7,rabbit=.9,drawer=.8,rosa=1.6,flash=.8,lift=1.6,tail=1.4,end=3.2,japan=.8,comments=1.4,text=.6)
def build(gap,k):
    t=29.7; shots=[]
    for i,l in enumerate(L):
        if not shots or shots[-1]["n"]!=l["shot"]:
            if shots: t+=POST.get(shots[-1]["n"],.25)*k; shots[-1]["e"]=t
            shots.append(dict(n=l["shot"],s=t,l=[])); t+=PRE.get(l["shot"],.12)*k
        else: t+=gap
        l["s"]=t; l["e"]=t+D[i]; t=l["e"]; shots[-1]["l"].append(i)
    t+=POST["end"]*k; shots[-1]["e"]=t
    return t,shots
print("speech",sum(D),"base",build(.35,1)[0])
g,k=.35,1.0
while build(g,k)[0]<600 and g<.62: g+=.01;k+=.02
tot,sh=build(g,k); print("gap",g,"k",k,"total",tot)
for i,l in enumerate(L):
    a=json.load(open(f"v{i}.json"))["alignment"]; st=a["character_start_times_seconds"]; en=a["character_end_times_seconds"]
    ps=l["en"].split("|"); es=l["es"].split("|"); subs=[];c=0;off=st[0];sc=(l["e"]-l["s"])/max(.1,(en[-1]-off))
    cuts=[]
    for p in ps: cuts.append(l["s"]+(st[min(c,len(st)-1)]-off)*sc); c+=len(p)+1
    cuts[0]=l["s"]; nxt=L[i+1]["s"] if i+1<len(L) else tot
    for j,e in enumerate(es): subs.append([cuts[j],cuts[j+1] if j+1<len(es) else min(l["e"]+.3,nxt-.04),e])
    l["cuts"]=cuts; l["subs"]=subs
import wave,numpy as np
for i,l in enumerate(L):
    w=wave.open(f"v{i}.wav"); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
    e=np.array([np.sqrt(np.mean(x[j:j+1470]**2)) for j in range(0,len(x),1470)]); l["env"]=[round(float(v),2) for v in np.clip(e/np.percentile(e,95),0,1)]
json.dump(dict(L=L,shots=sh,total=tot),open("tl.json","w"),ensure_ascii=False)
for s in sh: print(s["n"],round(s["s"],1),round(s["e"]-s["s"],1),end=" | ")
