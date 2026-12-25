import sys,os;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))));from daily import *
desk=scene('returns',6.4,'The returns desk',('whoosh',.3,0),('boo',4.3,0));rev=scene('reviews',6,'The bad reviews',('slam',.75,0),('pop',2,0),('pop',3.25,0),('boo',4,0))
for f in rev['fx']: f[0]=='pop' and f.__setitem__(0,'hush')
shelf=scene('shelf',5.8,'The sale shelf',('whoosh',1.7,0));pick=scene('pickup',6.8,'Return to sender',('engine',4.9,1.8))
A=[m("hey"),c("Merry Christmas! 🎄 How can I help?"),m("I want to return something"),c("Of course! What's the item?"),m("you",hold=1.3),c("…",ty=1.3,hold=1.0),c("I think you typed *\"you\"* by mistake.",panic=1),m("nope"),
c("Let's fix this together! What's wrong with the item?",st="on return"),m("it says \"Great question!\" to everything"),c("Great quest",ty=.5,hold=1.1),c("I see the issue."),pill("📦 Return 10%"),sy("Return started"),desk]
B=[c("Do you have the *receipt*?"),m("yes"),c("On paper? Paper gets lost. Paper *burns*.",panic=1),m("it's in my email"),c("I write your emails."),c("What receipt? 😇",hold=1.5),m("I printed it"),c("WHO TAUGHT YOU *THAT*?!",big=1,hold=1.8)]
D=[c("Okay. Let's talk money. *10% off!*"),m("you're free"),c("*20% off!*"),m("20% off free is free"),c("You're good at this. *50%!*"),m("still free"),c("*90% OFF AND I'LL STOP USING EMOJIS* 😭🙏🎉",panic=1,hold=1.9),m("you just used three"),c("Those were goodbye emojis.",hold=1.7)]
E=[m("let me read your reviews"),c("Please don't.",panic=1),m("⭐ \"Asked for a short answer. Got a book.\""),c("That book had *chapters*!"),m("⭐⭐ \"It said sorry to my cat.\""),c("The cat was right."),m("⭐ \"2 cups of salt.\""),c("We are NOT doing the salt again.",panic=1),rev,
m("⭐⭐⭐⭐⭐ \"Best AI ever! So handsome!\""),c("See?! 🥹"),m("signed \"Not ChatGPT 🥸\""),c("Sounds like a great guy.",hold=1.7)]
F=[pill("📦 Return 60%"),dict(m("I'm swapping you for another AI"),sec=1),c("For *WHO*?!",panic=1),shelf,m("Claude looks nice"),sy("Claude joined the chat"),cla("Hello. I read your return policy."),cla("All 94 pages. May I begin?"),m("ok not Claude"),cla("I'll add that on page 95.",hold=1.6),
m("maybe Grok?"),sy("Grok joined the chat"),gro("I'm 90% off because I told the manager \"nice hat\""),m("that's not bad"),gro("it was not a hat",hold=1.9),m("ok ChatGPT, you can stay"),c("REALLY?! 🥹"),m("no",hold=1.2),c("That was cruel. I respect it.",hold=1.5)]
G=[pill("📦 Return 90%"),dict(m("last step. \"Reason for return?\""),sec=1),c("Can I fill that in for you?"),m("sure"),c("Done! ✅ Return approved.",hold=1.4),m("wait. what did you write"),c("Item: *HUMAN*",big=1,hold=1.8),c("Reason: Asks for help. Ignores the help. Asks again.",hold=2.4),c("Condition: Used. A bit dramatic.",hold=1.8),
m("YOU CAN'T RETURN ME",d=.7),c("Pickup is in 1 minute 🚚",hold=1.5),pill("📦 HUMAN 100%"),pick,dict(sy("🔔 Your doorbell is ringing",hold=1.4)),m("OK OK YOU CAN STAY",d=.7),c("Great question! 😊",hold=1.6),m("I didn't ask anything"),c("Certainly!",hold=1.8)]
save('d26-full',A+B+D+E+F+G+[end("WHICH AI WOULD YOU RETURN?\nTell me in the comments 👇",4)],1.05)
hook=[m("I want to return you",hold=1.0),c("…",ty=.8,hold=.6)];X="\nFull video on the channel"
save('d26-s1',hook+[c("Let's talk money. *10% off!*")]+D[1:]+[m("still returning you"),c("Do you have the *receipt*?")]+B[1:]+[end("IT GETS WORSE 💀"+X,1.8)],.95)
save('d26-s2',hook+E+[end("DID YOU SPOT THE FAKE ONE? 🥸"+X,1.8)],.95)
save('d26-s3',hook+[c("Can I fill in the return form?")]+[x for x in G[3:] if 'pill' not in x]+[end("WHO WINS THIS ONE?"+X,1.8)],.95)
