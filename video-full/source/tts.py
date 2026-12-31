import os,json,base64,subprocess,sys,re
from concurrent.futures import ThreadPoolExecutor
V=dict(N="nPczCjzI2devNBz1zQrb",M="TX3LPaxmHKxFdv7VOQHJ",NI="cgSgspJ2msm6clMCkdW9",T="jBpfuIE2acCO8z3wKNLl",MO="EXAVITQu4vr4xnSDxMaL",G="pFZP5JQG7iQjIQuC4Bku",D="bIHbv24MWmeRgasZH58o",K="onwK4e9ZLuTAKqWW03F9",PR="JBFqnCBsd6RMkjVDRZzb")
FB=dict(T="FGY2WhTYpPnrIDTdsKH5")
L=[];shot=None
for l in open("script.txt"):
    l=l.rstrip("\n")
    if l.startswith("#"): shot=l[1:]; continue
    if not l: continue
    a=l.split("~"); assert len(a)==3,l; assert a[1].count("|")==a[2].count("|"),l
    L.append(dict(spk=a[0],en=a[1],es=a[2],shot=shot))
json.dump(L,open("script.json","w"),ensure_ascii=False)
txts=[x["en"].replace("|"," ") for x in L]
print(len(L),"lines",sum(len(t.split()) for t in txts),"words",sum(map(len,txts)),"chars")
if len(sys.argv)>1: sys.exit()
def go(i):
    f=f"v{i}.json"
    if os.path.exists(f): return
    v=V[L[i]["spk"]]
    for vid in (v,FB.get(L[i]["spk"],v)):
        for _ in range(3):
            r=subprocess.run(["curl","-s","-m","60","-H","xi-api-key: "+os.environ["ELEVENLABS_API_KEY"],"-H","Content-Type: application/json","-d",json.dumps(dict(text=txts[i],model_id="eleven_multilingual_v2",voice_settings=dict(stability=.42,similarity_boost=.8,style=.35,speed=.95))),f"https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128"],capture_output=True,text=True).stdout
            try: d=json.loads(r)
            except Exception: d={}
            if "audio_base64" in d: open(f,"w").write(r); return
    return i,r[:300]
with ThreadPoolExecutor(3) as ex:
    bad=[x for x in ex.map(go,range(len(L))) if x]
print("failed",len(bad),bad[:3])
