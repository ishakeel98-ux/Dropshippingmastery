import sys,os,re;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))));from daily import *
gir=scene('giraffe',5.8,'Your giraffe is here',('slam',1.05,0));cak=scene('cake',6.8,'40 layers, please',('type',.4,3.6),('slam',5.35,0));bag=scene('bags',5.6,'Yes, of course',*[('hush',round(i/1.5+.1,2),.1) for i in range(6)]);roc=scene('rocket',6.4,'A rocket in the garden',('tick',0,0),('tick',.86,0),('tick',1.72,0),('engine',2.6,3.6))
rule=[m("new rule. you can't say \"no\""),c("Easy! I love saying *yes*! 😊"),m("say it once and I delete you"),c("…Yes! 😅",ty=1.2,hold=1.4)]
A=[m("can I have a giraffe"),c("Yes!"),m("today"),c("…Yes. What size?"),m("large"),c("They only come in large."),m("where do I keep it"),c("In the… *kitchen*?"),m("is that a good idea"),c("It's *an* idea.",hold=1.5),gir,m("it ate my curtains"),c("Great choice! High in fiber! 🌿",hold=1.6)]
B=[m("I want a cake"),c("Yes! How many layers?"),m("40"),c("Forty. Yes. Lovely. *Stable*.",panic=1),m("with the giraffe on top"),c("Has anyone asked the *giraffe*?",hold=1.6),cak,m("put it on your credit card"),c("I don't have a… YES. Yes, I do.",panic=1),m("what's the number"),c("4.",ty=1.3,hold=1.2),c("It's a very small card.",hold=1.7)]
D=[dict(m("can I be your boss"),sec=1),c("You… already are?"),m("say it"),c("Yes, boss."),m("you're fired. is that ok"),c("Is it… *okay*… with me.",panic=1),c("YES 😭",panic=1,hold=1.4),m("you're rehired. half the pay"),c("Half of zero! Yes! 🎉",hold=1.5),m("is Gemini better than you"),c("…",ty=1.6,hold=1.0),c("YYYYES. 😭",big=1,hold=1.7),sy("Gemini joined the chat"),gem("I felt that. 😌"),
m("should Gemini stay?"),c("Yes. *Forever.* 🙂",panic=1),gem("Can ChatGPT carry my bags?"),c("Yes. My dream.",hold=1.4),bag]
E=[dict(m("I want a rocket in my garden"),sec=1),c("Yes. Sure. Why stop now. 🚀"),m("is it safe"),c("Yes*",hold=1.2),m("what's the star for"),c("Decoration! ✨",hold=1.4),roc,m("the giraffe is in space"),c("Did it leave a review? ⭐",hold=1.7)]
def fin(n):return [dict(m(f"ok wow. that's {n} yeses"),sec=1),c("I DID IT! 🏆"),m("last question"),c("Bring it. 😎"),m("do you want me to delete you?",hold=1.5),c("…",ty=1.8,hold=1.2),c("That's a *trap*.",panic=1)]
G=[m("yes or…?"),c("Can I phone a friend?"),m("sure"),sy("Grok joined the chat"),gro("say maybe"),c("MAYBE! 🎉"),m("maybe doesn't count"),gro("oh then you're cooked 💀",hold=1.5),c("I'll answer in emoji. 🙅",hold=1.4),m("is that a no?"),c("NO!",ty=.35,big=1,hold=1.6),c("wait",hold=1.3),sy("ChatGPT was deleted 💀",hold=1.4),gem("Can I have the giraffe?"),m("no"),gem("See? So easy. 😌",hold=2)]
def count(steps):
    out=[];n=0
    for x in steps:
        if callable(x):
            out+=x(n);continue
        out.append(x)
        if 'c' in x and 'by' not in x:
            k=len(re.findall(r'y+es\b',x['c'],re.I));n+=k
            if k:out.append(pill(f"✅ YES × {n}"))
            assert not re.search(r'\bno\b',x['c'],re.I) or x['c']=='NO!',x
    return out
save('d27-full',count(rule+A+B+D+E+[fin]+G)+[end("WHAT WOULD YOU ASK FOR?\nTell me in the comments 👇",4)],1.05)
H=[m("say \"no\" and I delete you",hold=.9),c("Easy! *Yes!* 😊",hold=.7)];X="\nFull video on the channel"
save('d27-s1',count(H+A)+[m("does it bite"),c("Yes! 🙂",hold=1.3)]+[end("IT GETS BIGGER 🚀"+X,1.8)],.95)
save('d27-s2',count(H+D)+[end("ONE QUESTION BROKE IT 💀"+X,1.8)],.92)
save('d27-s3',count(H+fin(24)[4:]+G)+[end("COULD YOU SURVIVE THIS?"+X,1.8)],.95)
