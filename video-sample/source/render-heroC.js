const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const L=JSON.parse(fs.readFileSync('lines.json')),W='#ffffff',M='#ffe14a',C='#d3b8ff';
const T=[['¿Y si cada mentira que dices... se hiciera realidad?',W],['Lunes, 8:05 de la mañana.',W],['La tarea, Milo.',C],['Eh... se la comió mi perro.',M],['Tú no tienes perro.',C],['¡Sí que tengo! Uno grande.',M],['¿Qué tan grande?',C],['Como... ¿un dinosaurio?',M],['El suelo tiembla.',W],['Y la pared se derrumba.',W],0,['Justificado.',C]];
let S=[];L.forEach((l,i)=>{if(i==10){S.push([l.s,l.split,'Un perro del tamaño de un autobús.',W],[l.split,l.e+.3,'En el hocico, una hojita de papel.',W])}else S.push([l.s,Math.min(l.e+.3,L[i+1]?L[i+1].s-.05:30),...T[i]])});
const f=x=>{const ms=Math.round(x*1000);return `00:00:${String(Math.floor(ms/1000)).padStart(2,'0')},${String(ms%1000).padStart(3,'0')}`};
fs.writeFileSync('sub.srt',S.map((s,i)=>`${i+1}\n${f(s[0])} --> ${f(s[1])}\n${s[2]}\n`).join('\n'));
const b=await chromium.launch(),stills=process.argv[2];
const mk=async(br=b)=>{const p=await br.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+process.cwd()+'/scene-heroC.html');await p.evaluate(([l,s])=>init(l,s),[L,S]);return p};
const fr=async(p,t)=>Buffer.from((await p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.93)},t)).split(',')[1],'base64');
if(stills){const p=await mk();let i=0;for(const t of stills.split(','))fs.writeFileSync(`s${String(i++).padStart(2,'0')}.jpg`,await fr(p,+t))}
else{const bs=await Promise.all([0,1,2,3].map(()=>chromium.launch()));
await Promise.all(bs.map(async(br,k)=>{const p=await mk(br);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-threads','1','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',`seg${k}.mp4`],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>ff.on('close',r));
for(let i=k*225;i<(k+1)*225;i++)if(!ff.stdin.write(await fr(p,i/30)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await done;await br.close()}))}
await b.close()})()
