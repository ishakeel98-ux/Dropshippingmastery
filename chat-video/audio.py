"""Synthesises every sound (music + effects) from scratch, so there is nothing to license."""
import json,sys,wave
import numpy as np
R=48000;info=json.load(open(sys.argv[1]));n=int(info["duration"]*R)+R
fx=np.zeros(n);mu=np.zeros(n);duck=np.ones(n);rng=np.random.default_rng(1)
T=lambda d:np.arange(int(d*R))/R
def add(b,t,s,g):
    i=int(t*R);s=s[:max(0,n-i)];b[i:i+len(s)]+=g*s
def tone(f0,f1,d,k):
    t=T(d);f=f1+(f0-f1)*np.exp(-t*30);return np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*k)*np.minimum(1,t*400)
def noise(d,k,lp=1):
    s=rng.standard_normal(int(d*R));s=np.convolve(s,np.ones(lp)/lp,'same');return s*np.exp(-T(d)*k)
beat=60/112;basses=[[45,45,48,43],[45,41,43,43],[40,40,43,45],[45,48,50,43]];secs=[e['t'] for e in info['events'] if e['k'] in('round','sec')]
for q in range(int(info["duration"]/beat)+1):
    t=q*beat;sec=sum(x<=t for x in secs);bass=basses[sec%4];calm=(q//32)%3==2
    if not(calm and q%4):add(mu,t,tone(140,48,.3,14),.5)
    add(mu,t+beat/2,noise(.05,90),.07)
    f=440*2**((bass[q//4%4]-69)/12)
    for j in(0,.5,.75):
        x=T(.2);add(mu,t+j*beat,np.tanh(2*np.sin(2*np.pi*f*x))*np.exp(-x*14)*np.minimum(1,x*300),.2)
    add(mu,t+beat*(q%2)*.5,tone(f*8,f*8,.18,20),.05)
for e in info["events"]:
    t=e["t"];k=e["k"]
    if k=="pop":add(fx,t,tone(380+90*e["i"],760+140*e["i"],.14,28),.42)
    elif k=="send":add(fx,t,tone(500,950,.16,24),.4);add(fx,t+.06,tone(1200,1300,.12,30),.2)
    elif k=="type":
        c=t
        while c<t+e["d"]-.05:add(fx,c,noise(.02,240,3),.16*rng.uniform(.6,1));c+=rng.uniform(.07,.13)
    elif k=="whoosh":
        x=T(.4);add(fx,t-.1,np.convolve(rng.standard_normal(len(x)),np.ones(9)/9,'same')*np.sin(np.pi*x/.4)**2,.5)
    elif k=="round":
        add(fx,t,tone(160,45,.6,6),.8);add(fx,t,noise(.3,10,3),.35)
        for j,f in enumerate((440,554,659,880)):add(fx,t+.08*j,tone(f,f,.35,9),.2)
    elif k=="hush":
        add(fx,t,tone(300,60,.5,8),.5);i=int(t*R);duck[i:i+int(e["d"]*R)]=0
    elif k=="pour":x=noise(e["d"],0,2);add(fx,t,(x-np.roll(x,3))*np.minimum(1,T(e["d"])*6),.12)
    elif k=="sip":x=T(e["d"]);add(fx,t,noise(e["d"],0,5)[:len(x)]*(.5+.5*np.sin(2*np.pi*13*x))*np.minimum(1,(e["d"]-x)*8),.4)
    elif k=="engine":x=T(e["d"]);f=75+30*np.sin(2*np.pi*.5*x);add(fx,t,np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/R))*np.minimum(1,np.minimum(x*4,(e["d"]-x)*4)),.13)
    elif k=="boo":[add(fx,t+.42*j,tone(f,f*.97,.5,5),.3) for j,f in enumerate((392,370,349,330))]
    elif k=="ding":[add(fx,t+.45*j,tone(f,f,1,4),.35) for j,f in enumerate((784,622))]
    elif k=="tick":add(fx,t,tone(1900,1500,.05,70),.3)
    elif k=="slam":
        x=T(.9);add(fx,t-.9,np.sin(2*np.pi*np.cumsum(200+700*(x/.9)**2)/R)*(x/.9)**2,.13)
        add(fx,t,tone(200,38,.9,5),1);add(fx,t,noise(.35,12,4),.7)
        x=T(.55);add(fx,t+.3,np.sign(np.sin(2*np.pi*116*x))*np.minimum(1,(.55-x)*20),.16)
        i=int((t-.9)*R);j=int((t+1.5)*R);duck[i:j]=0
c=np.cumsum(np.concatenate([np.ones(1500),duck]));duck=(c[1500:]-c[:-1500])/1500
m=np.tanh((mu*duck*.5+fx)*.9);m[-R//2:]*=1
m=(np.clip(m,-1,1)*32000).astype('<i2')
with wave.open(sys.argv[2],'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(m.tobytes())
