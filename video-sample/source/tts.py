import os,json,base64,subprocess,sys
V=dict(N="nPczCjzI2devNBz1zQrb",M="TX3LPaxmHKxFdv7VOQHJ",C="Xb7hH8MSUJpSbSDYk0k2")
L=[("N","What if every lie you told... came true?"),
("N","Monday, 8:05 in the morning."),
("C","Homework, Milo."),
("M","Uh... my dog ate it."),
("C","You don't have a dog."),
("M","Yes, I do! A big one."),
("C","How big?"),
("M","Like... a dinosaur?"),
("N","The floor shakes."),
("N","And the wall falls down."),
("N","A dog, the size of a bus. In his mouth, one tiny sheet of paper."),
("C","Excused.")]
for i,(v,t) in enumerate(L):
    r=subprocess.run(["curl","-s","-o",f"l{i}.mp3","-w","%{http_code}","-H","xi-api-key: "+os.environ["ELEVENLABS_API_KEY"],"-H","Content-Type: application/json","-d",json.dumps(dict(text=t,model_id="eleven_multilingual_v2",voice_settings=dict(stability=.4,similarity_boost=.8,style=.35))),f"https://api.elevenlabs.io/v1/text-to-speech/{V[v]}?output_format=mp3_44100_128"],capture_output=True,text=True).stdout
    if r!="200": print(i,r,open(f"l{i}.mp3","rb").read()[:400]); sys.exit(1)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"l{i}.mp3","-af","silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16","-ar","44100","-ac","1",f"l{i}.wav"])
    print(i,subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"l{i}.wav"],capture_output=True,text=True).stdout.strip(),t)
