import json,wave,numpy as np
SR=44100;d=json.load(open("tl.json"));L=d["L"];S={s["n"]:s for s in d["shots"]};D=d["total"];N=int(D*SR)+SR;rng=np.random.default_rng(3)
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
vo=np.zeros(N);fx=np.zeros(N);mu=np.zeros(N)
def put(B,s,a,g=1):
    k=int(s*SR)
    if 0<=k<N: a=a[:N-k];B[k:k+len(a)]+=a*g
for i,l in enumerate(L): put(vo,l["s"],rd(f"v{i}.wav"))
T=lambda x:np.arange(int(x*SR))/SR
def noise(x,lp,hp=0):
    n=int(x*SR);F=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);F*=1/(1+(f/lp)**4)
    if hp:F*=1-1/(1+(f/hp)**4)
    a=np.fft.irfft(F,n);return a/np.abs(a).max()
def pop(q=1):
    t=T(.14);return np.sin(2*np.pi*np.cumsum(280+1000*q*t/.14)/SR)*np.exp(-t*26)
def clink():
    t=T(.5);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((2350,.6,12),(3870,.4,16),(5630,.25,24)))
def swoosh(x=.32):
    t=T(x);return noise(x,2600)*np.sin(np.pi*t/x)**2
def bell(f=1318,x=1.2,k=5):
    t=T(x);return(np.sin(2*np.pi*f*t)+.5*np.sin(4.01*np.pi*f*t))*np.exp(-t*k)
def thud():
    t=T(.6);return np.sin(2*np.pi*np.cumsum(75*np.exp(-t*4)+36)/SR)*np.exp(-t*6)
def ls(n,k):return L[S[n]["l"][k]]["s"]
def cut(n,k,j):return L[S[n]["l"][k]]["cuts"][j]
for s in d["shots"]:
    if s["n"] not in("vanish","who","nine","dark","hug","truth","nothing","cupboard"): put(fx,s["s"]-.12,swoosh(),.13)
for l in L:
    if l["en"].startswith("Pop"):
        n=3 if l["en"].startswith("Pop. Pop.") else 1
        for i in range(n):put(fx,l["s"]-.06+i*.42,pop(),.75)
    for p,c in zip(l["en"].split("|"),l["cuts"]):
        k=p.lower().count("clink")
        if k:
            st=l["e"]-k*.42 if p.strip().lower().startswith("clink")==False else c
            for i in range(k):put(fx,st+.05+i*(.38 if k>1 else .1),clink(),.42)
put(fx,ls("night1",6),pop(),.5);put(fx,S["gran"]["s"]+.1,swoosh(),.1)
for i in range(26):put(fx,ls("coins",0)+.4+rng.uniform(0,2),clink()[:6000],.12)
b=cut("basket",1,1)
for x,g in((b+.2,.7),(b+1.3,.7),(cut("basket",1,2)-.35,.3)):put(fx,x,thud(),g)
put(fx,cut("basket",1,2)+.15,swoosh(.5),.4)
for i in range(3):put(fx,ls("rules",i+1),bell(880+i*120,.5,9),.16)
t=T(1.1);put(fx,ls("elephant",2)+.4,(np.sign(np.sin(2*np.pi*np.cumsum(330+130*np.sin(np.pi*t/1.1)+18*np.sin(60*t))/SR))*.4)*np.sin(np.pi*t/1.1)**.6*.6,.35)
def cheer(x):
    t=T(x);return noise(x,2200,350)*np.minimum(t*4,1)*np.minimum((x-t)*2,1)*(1+.4*np.sin(2*np.pi*5*t))
put(fx,ls("canteen",2)+.2,cheer(2.8),.3);put(fx,ls("exam",3-0) if len(S["exam"]["l"])>3 else ls("exam",2),bell(),.0)
put(fx,S["party"]["s"],cheer(5.9),.22);put(fx,S["text"]["s"]+.5,bell(1760,.4,10),.2);put(fx,cut("text",0,1)+.2,bell(1400,.4,10),.2)
P=S["party2"];put(fx,P["s"],cheer(max(.6,ls("party2",0)-P["s"]+.1)),.22)
b=ls("vanish",1)
for x in(.95,1.6,2.2,2.6):put(fx,b+x,clink(),.4)
put(fx,ls("vanish",0),noise(2,900)*np.exp(-T(2)*2),.25)
put(fx,ls("kevin2",0)+.05,pop(-.25)[::1],.5)
for k in range(12):put(fx,S["station"]["s"]+k*.95,noise(.35,900)*np.exp(-T(.35)*9),.16)
x=cut("cement",0,2)+.1;put(fx,x,thud(),.9);put(fx,x,noise(.5,1800)*np.exp(-T(.5)*12),.35)
x=S["door"]["s"];dur=ls("door",3)+.6-x;t=T(dur);put(fx,x,noise(dur,5000,600)*np.minimum(t,1)*np.minimum((dur-t)*2,1),.085)
x=ls("punch",0)+1.5;put(fx,x,thud(),.9);put(fx,x,noise(.1,3500)*np.exp(-T(.1)*30),.5)
t=T(.5);put(fx,ls("bark",0)+.1,np.sin(2*np.pi*np.cumsum(1500+900*np.sin(np.pi*t/.5))/SR)*np.sin(np.pi*t/.5),.22)
x=cut("bark",0,1);t=T(.55);wf=np.tanh(4*np.sin(2*np.pi*np.cumsum(210*np.exp(-t*3)+70)/SR))*np.exp(-t*6);put(fx,x+.05,wf+noise(.55,1200)*np.exp(-t*7),.8)
put(fx,S["wig"]["s"],swoosh(1.3),.5);put(fx,ls("wig",1)+2.6,cheer(1.6),.25)
for n in("clock1","stage","nothing"):
    s=S[n]
    for k in np.arange(s["s"]+.2,s["e"]-.1,.5):put(fx,k,noise(.03,5000)*np.exp(-T(.03)*120),.22 if n!="stage" else .1)
s=S["nothing"]
for k in np.arange(s["s"],S["truth"]["s"]+3,.85):put(fx,k,thud(),.4);put(fx,k+.2,thud(),.25)
for k in range(3):put(fx,S["nine"]["s"]+.15+k*.75,bell(392,2.4,1.8),.28)
for i in range(4):put(fx,cut("flash",0,1)+i*.42,thud(),.4)
put(fx,S["tail"]["s"]+.75,pop(),.6);put(fx,S["tail"]["s"]+.8,bell(1568,.9,5),.2)
put(fx,S["idea"]["s"]+3,bell(1568,.7,7),.1);put(fx,S["mom3"]["s"]+.3,noise(.3,1800)*np.exp(-T(.3)*14),.6)
for k in range(4):put(fx,S["rosa"]["s"]+.7+k*.16,(np.sin(2*np.pi*770*T(.1))+np.sin(2*np.pi*1336*T(.1)))*.5,.13)
put(fx,S["frog"]["e"]-1.6,np.sign(np.sin(2*np.pi*130*T(.3)))*(np.sin(2*np.pi*30*T(.3))>0)*.3,.4)
# music by mood
def pl(s,m,g,x=.5,k=9):
    f=440*2**((m-69)/12);t=T(x);put(mu,s,(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*k)*np.minimum(t*400,1),g)
def pad(s,x,notes,g):
    t=T(x);a=sum(np.sin(2*np.pi*440*2**((m-69)/12)*t+q)+.35*np.sin(2*np.pi*440*2**((m-69)/12)*1.004*t) for q,m in enumerate(notes));put(mu,s,a*np.minimum(t/1.2,1)*np.minimum((x-t)/1.2,1),g)
MOOD={}
def mood(a,b,m):
    on=False
    for s in d["shots"]:
        if s["n"]==a:on=True
        if on:MOOD[s["n"]]=m
        if s["n"]==b:break
mood("teaser","end","fun");mood("teaser","teaser","tense");mood("nina1","warn","sad");mood("space","space","sad");mood("night1","night1","soft");mood("party","text","party");mood("party2","faces","tense");mood("vanish","vanish","none");mood("who","dogwall","sad");mood("station","clock1","tense");mood("gran2","door","sad");mood("mirror","mirror","tense");mood("speech","speech","fun");mood("bark","wig","fun");mood("stage","truth","sadpiano");mood("nine","dark","none");mood("back","mom3","warm");mood("rosa","rosa","warm");mood("night2","night2","soft");mood("flash","lift","tense")
FUN=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])];SAD=[(45,[60,64,69]),(41,[60,65,69]),(48,[60,64,67]),(43,[59,62,67])];WARM=[(41,[60,65,69]),(43,[62,67,71]),(48,[64,67,72]),(45,[60,64,69])]
G=[]
for s in d["shots"]:
    m=MOOD[s["n"]]
    if G and G[-1][2]==m:G[-1][1]=s["e"]
    else:G.append([s["s"],s["e"],m])
for a,b,m in G:
    if m in("fun","party"):
        bt=60/(126 if m=="fun" else 138);s=a;i=0
        while s<b-.2:
            r,c=FUN[(i//8)%4]
            if i%4==0:pl(s,r,.5)
            if i%4==2:pl(s,r+7,.35)
            if i%2==1:[pl(s,n,.15) for n in c]
            if i%8 in(0,3,6):pl(s,c[(i//3+i//32)%3]+12,.2)
            if m=="party" and i%2==0:put(mu,s,thud()[:9000],.6)
            s+=bt/2;i+=1
    elif m in("sad","soft","sadpiano","warm"):
        pr=WARM if m=="warm" else SAD;st=.42 if m!="sadpiano" else .5;s=a;i=0
        while s<b-.3:
            r,c=pr[(i//8)%4];q=[r,c[0],c[1],c[2],c[1]+12,c[2],c[1],c[0]][i%8]
            pl(s,q+(12 if m=="soft" else 0),.26,1.6,2.6)
            if i%8==0:pad(s,min(st*8+1,b-s+.6),[r]+c,.045 if m!="warm" else .07)
            s+=st;i+=1
    elif m=="tense":
        s=a;i=0
        while s<b-.3:
            pl(s,38+(1 if(i//8)%2 else 0),.42,.4,8)
            if i%8==0:pad(s,min(3.2,b-s+.5),[50,53,57 if(i//8)%2==0 else 56],.05)
            if i%4==3:pl(s,74+[0,1,3,1][(i//4)%4],.08,1,4)
            s+=.33;i+=1
env=np.convolve(np.abs(vo),np.ones(5000)/5000,'same');duck=1-.5*np.clip(env*12,0,1)
mix=vo*.95+fx*.42+mu*.3*duck
mix=mix[:int(D*SR)];w=wave.open("../vid/mix.wav");old=rd("../vid/mix.wav");k=int(29.7*SR);fd=int(.25*SR);o=old[:k].copy();o[-fd:]*=np.linspace(1,0,fd)
mix=np.tanh(mix*1.05);mix*=.93/np.abs(mix).max()
rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>.02]**2));print("intro rms",rms(o),"rest",rms(mix[k:]))
mix[:k]=o*min(1.0,rms(mix[k:])/rms(o)) if rms(o)>rms(mix[k:]) else o
mix[-int(1*SR):]*=np.linspace(1,0,SR)
w=wave.open("mix.wav","w");w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());print(len(mix)/SR)
