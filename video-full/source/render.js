const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const tl=JSON.parse(fs.readFileSync('tl.json')),L=JSON.parse(fs.readFileSync('../vid/lines.json')),S=JSON.parse(fs.readFileSync('introsubs.json'));
const [mode,a,b]=process.argv.slice(2),br=await chromium.launch(),p=await br.newPage();const errs=new Set();p.on('pageerror',e=>errs.add(e.message));
await p.goto('file://'+process.cwd()+'/base.html');await p.evaluate(([l,s,t])=>initFull(l,s,t),[L,S,tl]);
const fr=async t=>Buffer.from((await p.evaluate(t=>{drawFull(t);return c.toDataURL('image/jpeg',.92)},t)).split(',')[1],'base64');
if(mode=='still'){let i=+b||0;for(const t of a.split(',')){try{fs.writeFileSync(`st/${String(i++).padStart(3,'0')}.jpg`,await fr(+t))}catch(e){console.log(t,e.message.slice(0,300))}}}
else{const s=+a,e=+b,F=30,f=`seg/${String(s).padStart(6,'0')}.mp4`;const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',''+F,'-i','-','-c:v','libx264','-threads','1','-crf','20','-preset','veryfast','-g','60','-pix_fmt','yuv420p',f+'.part.mp4'],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>ff.on('close',r));
for(let i=s;i<e;i++)if(!ff.stdin.write(await fr(i/F)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();if(await done==0)fs.renameSync(f+'.part.mp4',f)}
for(const e of errs)console.log('ERR',e);await br.close()})()
