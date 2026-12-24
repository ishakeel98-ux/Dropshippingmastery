// Draws the Bot Meltdown channel art. Usage: node make.js
const {chromium}=require('playwright'),path=require('path');
// mascot: a chat-bubble robot head whose bottom edge melts into drips (700x800 box)
function bot({outline='#fff',ow=0,simple=false}={}){
 const x0=70,x1=630,y0=150,r=120,v=560,g=26; // drips, right to left: [width, bottom]
 const dr=simple?[[132,640],[160,770],[122,620],[94,700]]:[[100,650],[92,740],[110,625],[82,790],[72,670]];
 const k=(x1-x0-g*(dr.length-1))/dr.reduce((a,d)=>a+d[0],0);let x=x1,p=`M${x0} ${y0+r}Q${x0} ${y0} ${x0+r} ${y0}H${x1-r}Q${x1} ${y0} ${x1} ${y0+r}`;
 dr.forEach(([w,b],i)=>{w*=k;p+=`V${b-w/2}A${w/2} ${w/2} 0 0 1 ${x-w} ${b-w/2}`;x-=w;if(i<dr.length-1){p+=`V${v+g/2}A${g/2} ${g/2} 0 0 0 ${x-g} ${v+g/2}`;x-=g}});p+='Z';
 const D='#1b0f3b',ant='M350 150C350 90 420 100 412 52';
 const shape=(s,w)=>`<path d="${p}" ${s} stroke-width="${w}" stroke-linejoin="round"/>`;
 return `<defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd93b"/><stop offset=".5" stop-color="#ff8a2b"/><stop offset="1" stop-color="#ff2f55"/></linearGradient></defs>
 ${ow?`<g fill="none" stroke="${outline}">${shape('',ow*2)}<path d="${ant}" stroke-width="${26+ow*2}" stroke-linecap="round"/><circle cx="412" cy="46" r="${34+ow}" fill="${outline}" stroke="none"/></g>`:''}
 <path d="${ant}" fill="none" stroke="#ffd93b" stroke-width="26" stroke-linecap="round"/><circle cx="412" cy="46" r="34" fill="#ff2f55"/>
 ${shape('fill="url(#m)"',0)}
 ${simple?'':`<path d="M118 262q4-62 66-66" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="20" stroke-linecap="round"/>`}
 <circle cx="225" cy="335" r="86" fill="#fff"/><circle cx="240" cy="345" r="${simple?40:32}" fill="${D}"/>${simple?'':'<circle cx="252" cy="333" r="10" fill="#fff"/>'}
 <path d="M420 278l112 112m0-112l-112 112" stroke="${D}" stroke-width="${simple?46:38}" stroke-linecap="round"/>
 <path d="M222 500q32-46 64 0t64 0t64 0t64 0" fill="none" stroke="${D}" stroke-width="${simple?36:30}" stroke-linecap="round" stroke-linejoin="round"/>`}
const page=(w,h,bg,b)=>`<!DOCTYPE html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}svg{overflow:visible}body{width:${w}px;height:${h}px;overflow:hidden;position:relative;background:${bg};font-family:Inter,"Noto Color Emoji",sans-serif;color:#fff}.a{position:absolute}.b{position:absolute;font-weight:750;font-size:50px;line-height:1.2;padding:24px 36px;border-radius:32px;white-space:nowrap}</style>${b}`;
const BG='radial-gradient(circle at 50% 50%,#5a2bb8,#2a1566 45%,#130a2e)';
const bub=(x,y,t,bg,c='#fff',rot=0,side='left')=>`<div class="b" style="${side}:${x}px;top:${y}px;background:${bg};color:${c};box-shadow:0 0 34px ${bg}88;transform:rotate(${rot}deg)">${t}</div>`;
const G='#10a37f',B='#4b74ff',O='#e2734c',Y='#ffd23f',W='#eceef5',R='#ff2f55',K='#17130a';
const banner=page(2560,1440,BG,`
<div class="a" style="inset:0;background:radial-gradient(circle,#ffffff14 3px,transparent 3.5px) 0 0/64px 64px"></div>
${bub(70,560,"I’m totally fine 🙂",G,'#fff',-3)}${bub(190,700,'ez 😎',W,K,2)}${bub(60,810,'wait',B,'#fff',-2)}
${bub(80,545,'Delete him 😈',Y,K,3,'right')}${bub(210,670,'bro 💀',W,K,-2,'right')}${bub(70,805,'HE SAID IT',R,'#fff',2,'right')}
${bub(300,190,'Define “meltdown” 🤔',O,'#fff',-4)}${bub(330,230,'It wasn’t me',B,'#fff',4,'right')}${bub(420,1130,'Can we start over?',G,'#fff',3)}${bub(380,1150,'You were removed',R,'#fff',-3,'right')}
<div class="a" style="left:0;right:0;top:551px;height:338px;display:flex;align-items:center;justify-content:center;gap:38px">
<svg viewBox="40 0 620 810" height="310">${bot({ow:12})}</svg>
<div><div style="font-weight:900;font-size:122px;line-height:.98;letter-spacing:-.025em">BOT<br><span style="color:#ffd93b">MELTDOWN</span></div><div style="font-weight:650;font-size:37px;margin-top:16px">AI group chats that go very wrong</div></div></div>`);
const icon=page(800,800,'radial-gradient(circle at 50% 45%,#7a3df0,#35187d 60%,#1b0f3b)',`<svg class="a" style="left:142px;top:98px" width="516" height="604" viewBox="0 0 700 820">${bot({ow:16})}</svg>`);
const mark=page(150,150,'transparent',`<svg class="a" style="left:11px;top:2px" width="128" height="146" viewBox="0 -10 700 800">${bot({ow:22,simple:true})}</svg>`);
(async()=>{const b=await chromium.launch();for(const[n,w,h,html]of[['profile-picture',800,800,icon],['banner',2560,1440,banner],['watermark',150,150,mark]]){const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,n+'.png'),omitBackground:n=='watermark'})}
await b.close()})();
