import numpy as np, wave, json
SR=44100; D=30.0; N=int(SR*D); rng=np.random.default_rng(4)
def rd(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
st=[.35,3.5,5.35,6.95,8.95,10.35,11.95,13.0,15.9,17.75,20.25,27.55]
vo=np.zeros(N); lines=[]
for i,s in enumerate(st):
    a=rd(f"l{i}.wav"); k=int(s*SR); vo[k:k+len(a)]+=a[:N-k]
    env=[float(np.sqrt(np.mean(a[j:j+1470]**2))) for j in range(0,len(a),1470)]
    m=max(env); lines.append(dict(s=s,e=s+len(a)/SR,env=[round(x/m,2) for x in env]))
e=lines[10]["env"]; lo=int(np.argmin(np.convolve(e[30:75],np.ones(5),'same')[3:-3]))+33
lines[10]["split"]=st[10]+lo/30; print("split",lines[10]["split"])
json.dump(lines,open("lines.json","w"))
fx=np.zeros(N)
def add(s,a,g=1):
    k=int(s*SR); a=a[:N-k]; fx[k:k+len(a)]+=a*g
T=lambda d:np.arange(int(d*SR))/SR
def noise(d,lp):
    n=int(d*SR); F=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); F*=1/(1+(f/lp)**4); a=np.fft.irfft(F,n); return a/np.abs(a).max()
def pop(f0=300,f1=1300,d=.12):
    t=T(d); return np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*t/d)/SR)*np.exp(-t*28)
def swoosh(d=.35): 
    t=T(d); return noise(d,2500)*np.sin(np.pi*t/d)**2
add(14.72,pop(),.9); add(14.72,noise(.05,6000)*np.exp(-T(.05)*80),.5)
add(.9,pop(400,900),.3)
t=T(3.2); add(15.4,noise(3.2,90)*np.minimum(t/1.5,1),.6)
for s in (15.7,16.7,17.6): add(s,np.sin(2*np.pi*np.cumsum(70*np.exp(-T(.5)*4)+35)/SR)*np.exp(-T(.5)*7),.9)
t=T(2.2); add(18.6,noise(2.2,1400)*np.exp(-t*2.4),.95); add(18.6,noise(2.2,140)*np.exp(-t*1.8),.8)
for s in 18.6+rng.uniform(.2,1.6,14): add(s,noise(.08,3000)*np.exp(-T(.08)*50),.35)
for s in (3.2,8.75,20.15,25.5): add(s-.12,swoosh(),.16)
for s in (23.0,23.35,23.7,24.05): add(s+.55,noise(.1,3500)*np.exp(-T(.1)*30),.35)
t=T(.3); add(25.0,np.sin(2*np.pi*np.cumsum(260-500*t)/SR)*np.exp(-t*9),.7)
for k in range(7): add(26.45+k*.13,noise(.09,7000)*np.sin(np.pi*T(.09)/.09),.13)
t=T(.7); add(28.35,(np.sin(2*np.pi*1318*t)+.5*np.sin(2*np.pi*2637*t))*np.exp(-t*7),.22)
# playful plucked music
mu=np.zeros(N)
def pl(s,m,g,d=.45):
    if s>=D: return
    f=440*2**((m-69)/12); t=T(d); a=(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*9); k=int(s*SR); a=a[:N-k]; mu[k:k+len(a)]+=a*g
ch=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])]; b=60/126
s=0;i=0
while s<30:
    if not(14.6<s<20.1):
        r,c=ch[(i//8)%4]
        if i%4==0: pl(s,r,.5)
        if i%4==2: pl(s,r+7,.35)
        if i%2==1: [pl(s,n,.16) for n in c]
        if i%8 in(0,3,6): pl(s,c[(i//3)%3]+12,.22)
    s+=b/2;i+=1
env=np.convolve(np.abs(vo),np.ones(4000)/4000,'same'); duck=1-.55*np.clip(env*12,0,1)
mix=vo*.95+fx*.42+mu*.3*duck
mix[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR)); mix=np.tanh(mix*1.05); mix*=.93/np.abs(mix).max()
w=wave.open("mix.wav","w"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
