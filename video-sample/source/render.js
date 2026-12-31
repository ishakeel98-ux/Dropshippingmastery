const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const L=JSON.parse(fs.readFileSync('lines.json')),W='#ffffff',M='#ffe14a',C='#d3b8ff';
const T=[['¿Y si cada mentira que dices... se hiciera realidad?',W],['Lunes, 8:05 de la mañana.',W],['La tarea, Milo.',C],['Eh... se la comió mi perro.',M],['Tú no tienes perro.',C],['¡Sí que tengo! Uno grande.',M],['¿Qué tan grande?',C],['Como... ¿un dinosaurio?',M],['El suelo tiembla.',W],['Y la pared se derrumba.',W],0,['Justificado.',C]];
let S=[];L.forEach((l,i)=>{if(i==10){S.push([l.s,l.split,'Un perro del tamaño de un autobús.',W],[l.split,l.e+.3,'En el hocico, una hojita de papel.',W])}else S.push([l.s,Math.min(l.e+.3,L[i+1]?L[i+1].s-.05:30),...T[i]])});
const f=x=>{const ms=Math.round(x*1000);return `00:00:${String(Math.floor(ms/1000)).padStart(2,'0')},${String(ms%1000).padStart(3,'0')}`};
fs.writeFileSync('sub.srt',S.map((s,i)=>`${i+1}\n${f(s[0])} --> ${f(s[1])}\n${s[2]}\n`).join('\n'));
const b=await chromium.launch(),stills=process.argv[2];
const mk=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+process.cwd()+'/scene.html');await p.evaluate(([l,s])=>init(l,s),[L,S]);return p};
const fr=async(p,t)=>Buffer.from((await p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.93)},t)).split(',')[1],'base64');
if(stills){const p=await mk();let i=0;for(const t of stills.split(','))fs.writeFileSync(`s${String(i++).padStart(2,'0')}.jpg`,await fr(p,+t))}
else{const ps=await Promise.all([mk(),mk(),mk(),mk()]);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i','mix.wav','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','30','-movflags','+faststart','out.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<900;i+=4){for(const x of await Promise.all(ps.map((p,j)=>fr(p,(i+j)/30))))if(!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})()
