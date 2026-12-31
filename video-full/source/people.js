const NM={M:'milo',NI:'nina',T:'theo',MO:'mom',D:'dylan',K:'kevin',G:'gran',PR:'principal'};
const POSE={down:[190,260,165,365],up:[250,150,250,-30],shrug:[245,250,260,95],hip:[255,260,120,305],point:[230,190,340,95],hold:[190,260,62,250],phone:[210,270,95,150],chin:[215,220,70,62],hug:[230,200,110,190],wave:[260,170,280,-10],cheeks:[230,170,170,-10]};
const EMO={smug:{lid:30,bi:6,bo:-6,mood:1},happy:{lid:0,bi:0,bo:0,mood:2},neutral:{lid:0,bi:4,bo:4,mood:0},sad:{lid:10,bi:-18,bo:16,mood:-1},angry:{lid:14,bi:18,bo:-10,mood:-1},shock:{lid:0,bi:-14,bo:-14,wide:1,mood:3},nerv:{lid:6,bi:-10,bo:10,mood:4,sweat:1},cry:{lid:16,bi:-20,bo:18,mood:-1,tears:1},joy:{lid:0,bi:-6,bo:-4,mood:2,tears:1},bored:{lid:34,bi:4,bo:4,mood:0},soft:{lid:12,bi:-8,bo:6,mood:2}};
const capHat=w=>{sh(()=>{g.moveTo(-184,-170+w);g.bezierCurveTo(-178,-355+w,178,-355+w,184,-170+w);g.quadraticCurveTo(0,-252+w,-184,-170+w)},lg(-150,-310,150,-170,'#6474f2','#3a48c4','#262b86'),11);el(-80,-262+w,40,13,'rgba(255,255,255,.45)',0,-.45);sh(()=>{g.moveTo(146,-196+w);g.quadraticCurveTo(290,-222+w,304,-170+w);g.quadraticCurveTo(230,-150+w,172,-160+w);g.closePath()},'#20246e',10);boltP(0,-262+w,.52)};
const C={
 milo:{sk:'#e3f6ff',s2:'#a9d8f2',h:['#ffb14a','#ff7d1a','#bd4a05'],hood:1,shoe:'#ff7d1a',mole:1,hat:capHat},
 nina:{sk:'#ffe8d6',s2:'#eeb08f',h:['#ff9fd0','#e8478f','#9c1f5f'],hood:1,shoe:'#e8478f',
  back:t=>{const w=Math.sin(t*2.5)*10;sh(()=>{g.moveTo(90,-230);g.bezierCurveTo(300,-300,330+w,-60,250+w,60);g.bezierCurveTo(215,10,190,-60,110,-90)},lg(100,-250,260,40,'#5a3a8f','#2d1a55'),11)},
  hat:()=>{sh(()=>{g.moveTo(-190,-95);g.bezierCurveTo(-215,-330,215,-330,190,-95);g.bezierCurveTo(165,-190,90,-215,30,-222);g.bezierCurveTo(-30,-170,-130,-170,-190,-95)},lg(-100,-300,120,-120,'#7a52b8','#3f2573'),11);el(150,-235,26,26,'#ffe14a',8)}},
 theo:{sk:'#fff3cf',s2:'#efc988',h:['#bfe9ff','#7cc4ee','#3f86b8'],shoe:'#fff',dots:1,
  behind:t=>{const w=Math.sin(t*3)*12;sh(()=>{g.moveTo(-120,70);g.quadraticCurveTo(-250+w,300,-210+w,520);g.lineTo(210+w,520);g.quadraticCurveTo(250+w,300,120,70);g.closePath()},lg(0,70,0,520,'#5fd672','#1f8a4c'),11)},
  back:()=>{for(let i=-3;i<4;i++){const a=i*.33;at(Math.sin(a)*205,-95-Math.cos(a)*205,1,()=>poly([[-34,18],[0,-52],[34,18]],'#ffb02e',9),a)}el(0,-100,212,204,lg(-100,-300,120,60,'#7be88a','#2ca35a'),12)},
  hat:()=>{sh(()=>{g.moveTo(-196,-110);g.bezierCurveTo(-200,-330,200,-330,196,-110);g.quadraticCurveTo(0,-262,-196,-110)},lg(-100,-300,120,-120,'#7be88a','#2ca35a'),11);for(const s of[-1,1]){el(s*70,-262,26,28,'#fff',8);el(s*70+4,-258,11,14,INK,0)}for(let i=-3;i<4;i++){const x=i*46;at(x,-186+x*x*.0016,1,()=>poly([[-15,-6],[0,22],[15,-6]],'#fff',5))}}},
 dylan:{sk:'#ffe0b8',s2:'#eba66a',h:['#4fd8d0','#159a9a','#0a5c66'],jacket:1,shoe:'#fff',
  hat:()=>sh(()=>{g.moveTo(-178,-150);g.bezierCurveTo(-200,-250,-120,-300,-60,-290);g.bezierCurveTo(-40,-380,150,-390,215,-300);g.bezierCurveTo(170,-310,160,-280,178,-150);g.quadraticCurveTo(120,-235,-20,-222);g.quadraticCurveTo(-120,-220,-178,-150)},lg(-80,-370,120,-160,'#ffe680','#f2a81c'),11)},
 mom:{sk:'#e3f6ff',s2:'#a9d8f2',h:['#c79bff','#8a55d8','#532a96'],apron:1,shoe:'#8a55d8',lash:1,
  back:()=>sh(()=>{g.moveTo(-195,-150);g.bezierCurveTo(-270,40,-230,130,-150,130);g.lineTo(150,130);g.bezierCurveTo(230,130,270,40,195,-150);g.closePath()},lg(0,-200,0,130,'#3a48a8','#1d2362'),11),
  hat:()=>sh(()=>{g.moveTo(-196,-70);g.bezierCurveTo(-230,-340,230,-340,196,-70);g.bezierCurveTo(170,-170,90,-230,-40,-236);g.bezierCurveTo(-120,-200,-175,-160,-196,-70)},lg(-100,-310,120,-100,'#5667d8','#262d7c'),11)},
 gran:{sk:'#e9f4ff',s2:'#b4cfe6',h:['#ff9a8a','#d94a4a','#8f2036'],sweater:1,shoe:'#8a5a44',glasses:1,lash:1,
  back:()=>el(0,-300,92,80,lg(0,-380,0,-220,'#fff','#b9b3cf'),11),
  hat:()=>sh(()=>{g.moveTo(-194,-90);g.bezierCurveTo(-220,-330,220,-330,194,-90);g.bezierCurveTo(150,-200,60,-215,0,-232);g.bezierCurveTo(-60,-215,-150,-200,-194,-90)},lg(-100,-300,120,-100,'#fff','#b9b3cf'),11)},
 kevin:{sk:'#efe6ff',s2:'#bda9e6',h:['#7d8aa8','#4a5675','#262e47'],tie:1,shoe:'#2b2b3a',
  hat:()=>sh(()=>{g.moveTo(-186,-130);g.bezierCurveTo(-200,-310,190,-330,188,-130);g.bezierCurveTo(150,-215,-20,-190,-90,-232);g.bezierCurveTo(-120,-200,-170,-190,-186,-130)},lg(-100,-300,120,-120,'#8a5a3a','#4a2a18'),11)},
 principal:{sk:'#ffd8c8',s2:'#e89a86',h:['#b98a5a','#85562f','#4d2d14'],tie:1,shoe:'#3a2417',stache:1},
 cook:{sk:'#ffe8cf',s2:'#e6b080',h:['#fff','#dfe6f2','#a9b4c9'],shoe:'#555',stache:1,hat:()=>{for(const q of[-95,0,95])el(q,-340+Math.abs(q)*.2,82,76,'#fff',10);rr(-130,-300,260,90,14,'#fff',10);g.fillStyle='#fff';g.fillRect(-100,-345,200,60)}},
 rosa:{sk:'#ffe0c4',s2:'#dfa077',h:['#8fe0a0','#3fa866','#1d6b45'],shoe:'#3fa866',lash:1,back:()=>{for(const s of[-1,1])el(s*205,-20,56,95,'#7a3b1e',11)},hat:()=>sh(()=>{g.moveTo(-190,-95);g.bezierCurveTo(-215,-330,215,-330,190,-95);g.quadraticCurveTo(0,-300,-190,-95)},'#7a3b1e',11)},
 ygran:{sk:'#e9f4ff',s2:'#b4cfe6',h:['#ff9a8a','#d94a4a','#8f2036'],shoe:'#8a5a44',lash:1,back:()=>el(0,-310,80,70,'#c9752e',11),hat:()=>sh(()=>{g.moveTo(-190,-95);g.bezierCurveTo(-215,-330,215,-330,190,-95);g.quadraticCurveTo(0,-300,-190,-95)},'#c9752e',11)}};
function person(n,o){const c=C[n],{m=0,look=0,lookY=0,t=0,pose='down',sad}=o,[h1,h2,h3]=o.h||c.h,E=EMO[o.emo||'neutral'],wide=E.wide||0;
 const [pl,pr2]=pose.split('/').length>1?pose.split('/'):[pose,pose];const mk=(p,s)=>{const q=POSE[p]||POSE.down;return[q[0]*s,q[1],q[2]*s,q[3]]};
 let aL=o.aL||mk(pl,-1),aR=o.aR||mk(pr2,1);const seed=n.length*1.7,b=o.blink??(((t+seed)%3.1)<.1);
 if(pr2=='wave')aR=[260,170,280+Math.sin(t*9)*25,-10];
 c.behind&&!o.nocape&&c.behind(t);
 for(const s of[-1,1]){const st=o.walk?Math.sin(t*12)*s*40:0;gl([s*55,400,s*78+st*.5,500,s*70+st,590],62,'#3d4468','#23284a');g.save();g.translate(st,-Math.max(0,st)*.5);g.scale(s,1);sh(()=>{g.moveTo(28,575);g.lineTo(118,575);g.quadraticCurveTo(170,605,166,648);g.lineTo(20,648);g.closePath()},lg(0,570,0,650,c.shoe,'#fff'),9);ln([24,640,160,640],8,'#fff');ln([20,650,166,650],9);g.restore()}
 gl([-100,150,...aL],62,h1,h2);gl([100,150,...aR],62,h1,h2);
 if(c.hood)el(0,70,150,75,h3,10);
 sh(()=>{g.moveTo(-125,85);g.bezierCurveTo(-165,220,-150,330,-138,430);g.quadraticCurveTo(0,462,138,430);g.bezierCurveTo(150,330,165,220,125,85);g.quadraticCurveTo(0,150,-125,85)},lg(-150,80,160,430,h1,h2,h3));
 if(c.hood){poly([[-85,300],[85,300],[112,395],[-112,395]],h2,8);rr(-140,415,280,34,14,h3,8);for(const s of[-1,1]){ln([s*34,128,s*42,180,s*36,225],12);ln([s*34,128,s*42,180,s*36,225],6,'#fff')}}
 if(c.jacket){poly([[-46,110],[46,110],[52,440],[-52,440]],'#fff',8);ln([-140,424,140,424],20,h3)}
 if(c.apron){sh(()=>g.roundRect(-85,190,170,245,26),'#ffe9a8',8);ln([-80,195,-100,110],9,'#ffe9a8');ln([80,195,100,110],9,'#ffe9a8');rr(-45,300,90,60,12,'#ffd05a',6)}
 if(c.tie){poly([[-50,105],[0,190],[50,105]],'#fff',7);poly([[-20,130],[20,130],[30,270],[0,310],[-30,270]],'#e23b4e',8)}
 if(c.dots)for(const[x,y]of[[-70,200],[20,180],[70,260],[-30,290],[-85,350],[60,370]])el(x,y,13,13,'#ffe14a',0);
 if(c.sweater||o.sweater){for(let i=0;i<4;i++)sh(()=>{for(let k=-4;k<5;k++)g[k==-4?'moveTo':'lineTo'](k*32,200+i*62+(k%2?14:-8))},null,9,i%2?'#ffe14a':'#5fd0ff')}
 if(o.sweater){at(0,280,.42,()=>{sh(()=>{g.moveTo(-60,-110);g.lineTo(60,-110);g.lineTo(185,-20);g.lineTo(140,60);g.lineTo(90,20);g.lineTo(90,150);g.lineTo(-90,150);g.lineTo(-90,20);g.lineTo(-140,60);g.lineTo(-185,-20);g.closePath()},'#3fcf8a',16);boltP(0,30,.8)})}
 if(!o.nohands)for(const h of[aL,aR])glove(h[2],h[3]);
 o.prop&&o.prop(aL,aR);
 g.save();g.translate(0,Math.sin(t*3+seed)*3-m*7+(o.dy||0));g.rotate(Math.sin(t*2.2+seed)*.018+(o.tilt||0));
 c.back&&c.back(t);
 el(0,-95,188,180,rg(-60,-165,330,'#fff',c.sk,c.s2),12);
 g.save();g.beginPath();g.ellipse(0,-95,182,174,0,0,7);g.clip();g.globalAlpha*=.35;sh(()=>{g.moveTo(200,-250);g.quadraticCurveTo(150,40,-90,80);g.lineTo(200,110);g.closePath()},'#8d78d8',0);g.restore();
 if(n=='principal'){for(const s of[-1,1])el(s*178,-150,30,44,'#6b4a33',8);if(!o.bald)sh(()=>{g.moveTo(-150,-205);g.bezierCurveTo(-150,-330,150,-340,160,-205);g.quadraticCurveTo(0,-265,-150,-205)},'#8a5a34',11);else el(-50,-235,40,16,'#fff',0,-.4)}
 c.hat&&!o.nohat&&c.hat(wide?-14:0);
 for(const s of[-1,1]){const x=s*66+look*12,y=-100;
  if(b||o.closed)ln([x-40,y,x,y+(o.closed==2?-22:14),x+40,y],10);else{const h=54+wide*9;el(x,y,48,h,'#fff',9);const k=1-wide*.4,px=x+look*15,py=y+lookY*16+4;el(px,py,24*k,30*k,INK,0);el(px+8*k,py-11*k,8*k,10*k,'#fff',0);el(px-8*k,py+12*k,5*k,6*k,'#fff',0);
   if(E.lid){g.save();g.beginPath();g.ellipse(x,y,48,h,0,0,7);g.clip();sh(()=>g.rect(x-60,y-h-20,120,20+E.lid),c.s2,9);g.restore();el(x,y,48,h,null,9)}}
  if(c.lash)ln([x+s*42,y-26,x+s*62,y-42],8);
  if(c.glasses){sh(()=>g.arc(x,y,62,0,7),'rgba(255,255,255,.18)',10,'#8a5a2a')}
  const ty=y-74-wide*18;ln([x-s*46,ty+E.bi,x,ty-15+(E.bi+E.bo)/3,x+s*44,ty+E.bo],16,n=='gran'?'#8f88a8':INK)}
 if(c.glasses)ln([-6+look*12,-100,6+look*12,-100],10,'#8a5a2a');
 for(const s of[-1,1])for(let i=0;i<3;i++)ln([s*128+i*13-10,-26,s*128+i*13-18,-8],6,'#ff7fa0');
 if(c.mole){el(-78,-2,8,8,'#4a2a2a',0)}
 const mx=look*12,M=E.mood;
 if(m>.12||M==3){const mm=Math.max(m,M==3?.45:0),w=34+mm*20,hh=14+mm*46;const f=()=>{if(E.mood<0||M==3||M==4){g.ellipse(mx,-24+hh*.6,w*.85,hh*.62,0,0,7)}else{g.moveTo(mx-w,-26);g.quadraticCurveTo(mx,-40,mx+w,-26);g.quadraticCurveTo(mx+w*.9,-26+hh*1.25,mx,-24+hh*1.25);g.quadraticCurveTo(mx-w*.9,-26+hh*1.25,mx-w,-26)}};sh(f,'#7c1737',9);g.save();g.beginPath();f();g.clip();if(M>0&&M<3)rr(mx-60,-50,120,24+mm*8,4,'#fff',0);el(mx,-16+hh*1.1,w*.62,16,'#ff6f86',0);g.restore();sh(f,null,9)}
 else if(M==1){ln([mx-46,-16,mx+16,18,mx+62,-28],11);ln([mx+54,-38,mx+71,-25],9)}
 else if(M==4){ln([mx-44,-6,mx-14,-26,mx,-8],10);ln([mx,-8,mx+16,10,mx+44,-12],10)}
 else if(M==2)ln([mx-46,-18,mx,22,mx+46,-18],11);else ln([mx-32,-2,mx,-2+M*20,mx+32,-2],10);
 if(c.stache)sh(()=>{g.moveTo(mx,-44);g.bezierCurveTo(mx-40,-66,mx-100,-40,mx-104,-8);g.quadraticCurveTo(mx-50,-22,mx,-26);g.quadraticCurveTo(mx+50,-22,mx+104,-8);g.bezierCurveTo(mx+100,-40,mx+40,-66,mx,-44)},'#5a3a24',8);
 if(E.sweat)for(let i=0;i<2;i++){const k=(t*.8+i*.5)%1;g.save();g.globalAlpha*=1-k*.7;at(i?160:-156,-150+k*110,1.15,()=>sh(()=>{g.moveTo(0,-24);g.quadraticCurveTo(22,8,0,14);g.quadraticCurveTo(-22,8,0,-24)},lg(0,-24,0,14,'#fff','#4db8ff'),6));g.restore()}
 if(E.tears)for(const s of[-1,1]){const k=(t*.6+(s+1)*.25)%1;g.save();g.globalAlpha*=1-k*.6;at(s*82,-50+k*110,.9,()=>sh(()=>{g.moveTo(0,-24);g.quadraticCurveTo(22,8,0,14);g.quadraticCurveTo(-22,8,0,-24)},'#6fd0ff',6));g.restore()}
 g.restore();o.front&&o.front(aL,aR)}
