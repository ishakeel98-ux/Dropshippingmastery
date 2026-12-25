"""Helpers for writing one-on-one scripts (see README)."""
import json,os
H=os.path.dirname(os.path.abspath(__file__))
L=json.load(open(H+'/scripts/typing-full.json'))['players']
def c(t,**k):return dict(c=t,**k)
def by(i):return lambda t,**k:dict(c=t,by=i,**k)
gem,cla,gro=by('gemini'),by('claude'),by('grok')
def m(t,**k):k.setdefault('hold',round(max(.75,.4+len(t)*.024),2));return dict(me=t,**k)
def sy(t,**k):return dict(sys=t,**k)
def pill(t):return dict(pill=t)
def scene(n,d,cap,*fx):return dict(scene=n,d=d,cap=cap,fx=[list(f) for f in fx])
def end(t,h=3.5):return dict(end=t,hold=h)
def save(n,steps,pace=1,players=None):
    t=json.dumps(dict(template='solo.html',pace=pace,players=players or L),ensure_ascii=False,indent=1)[:-2]+',\n "steps": [\n'+',\n'.join('  '+json.dumps(x,ensure_ascii=False) for x in steps)+'\n ]\n}\n'
    json.loads(t);open(f'{H}/scripts/{n}.json','w').write(t)
