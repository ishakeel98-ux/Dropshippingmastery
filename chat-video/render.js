// usage: node render.js scripts/<name>.json [wide|short]   (add "still 5,12" to only save test frames)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
(async()=>{const[,,file,shape='wide',mode,at]=process.argv,FPS=30,N=4,name=path.basename(file,'.json')+'-'+shape,out=path.join(__dirname,'out'),dir=path.join(out,name+'-frames');
fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const S=JSON.parse(fs.readFileSync(file)),b=await chromium.launch();for(const p of S.players)p.src='data:image/svg+xml;base64,'+fs.readFileSync(path.join(__dirname,p.logo)).toString('base64');
const viewport=shape=='short'?{width:1080,height:1920}:{width:1920,height:1080};let info;
const pages=await Promise.all([...Array(N)].map(async()=>{const p=await b.newPage({viewport});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.join(__dirname,S.template||'template.html'));info=await p.evaluate(s=>init(s),S);return p}));
const shot=async(p,t,f)=>{await p.evaluate(t=>seek(t),t);await p.screenshot({path:f,type:'jpeg',quality:93})};
console.log(name,info.duration.toFixed(1)+'s');
if(mode=='still'){for(const t of at.split(','))await shot(pages[0],+t,path.join(out,`${name}-${t}.jpg`));fs.rmSync(dir,{recursive:true});await b.close();return}
const total=Math.round(info.duration*FPS);let n=0;await Promise.all(pages.map(async p=>{while(n<total){const i=n++;await shot(p,i/FPS,path.join(dir,String(i).padStart(5,'0')+'.jpg'))}}));await b.close();
const ev=path.join(dir,'events.json'),wav=path.join(dir,'a.wav');fs.writeFileSync(ev,JSON.stringify(info));execFileSync('python3',[path.join(__dirname,'audio.py'),ev,wav],{stdio:'inherit'});
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',FPS,'-i',path.join(dir,'%05d.jpg'),'-i',wav,'-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','18','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-15:TP=-1.5,alimiter=limit=0.8:level=false','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(out,name+'.mp4')],{stdio:'inherit'});
fs.rmSync(dir,{recursive:true});console.log('done',path.join(out,name+'.mp4'))})();
