// intro subtitles (same text and timing as the sample)
const fs=require('fs'),L=JSON.parse(fs.readFileSync('../vid/lines.json')),W='#ffffff',M='#ffe14a',C='#d3b8ff';
const T=[['¿Y si cada mentira que dices... se hiciera realidad?',W],['Lunes, 8:05 de la mañana.',W],['La tarea, Milo.',C],['Eh... se la comió mi perro.',M],['Tú no tienes perro.',C],['¡Sí que tengo! Uno grande.',M],['¿Qué tan grande?',C],['Como... ¿un dinosaurio?',M],['El suelo tiembla.',W],['Y la pared se derrumba.',W],0,['Justificado.',C]];let S=[];
L.forEach((l,i)=>{if(i==10)S.push([l.s,l.split,'Un perro del tamaño de un autobús.',W],[l.split,l.e+.3,'En el hocico, una hojita de papel.',W]);else S.push([l.s,Math.min(l.e+.3,L[i+1]?L[i+1].s-.05:29.6),...T[i]])});fs.writeFileSync('introsubs.json',JSON.stringify(S));
const tl=JSON.parse(fs.readFileSync('tl.json'));const A=[...S.map(s=>s.slice(0,3)),...tl.L.flatMap(l=>l.subs)];const f=x=>{const m=Math.round(x*1000);return new Date(m).toISOString().slice(11,23).replace('.',',')};
fs.writeFileSync('es.srt',A.map((s,i)=>`${i+1}\n${f(s[0])} --> ${f(s[1])}\n${s[2]}\n`).join('\n'));
// two sample times per shot
fs.writeFileSync('times.txt',tl.shots.flatMap(s=>[s.s+(s.e-s.s)*.28,s.s+(s.e-s.s)*.8]).map(x=>x.toFixed(2)).join(','));
