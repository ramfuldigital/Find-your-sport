const fs=require('fs'),assert=require('assert')
const stub={focus(){},showModal(){},close(){}},document={body:{},querySelector:()=>stub,getElementById:()=>stub,querySelectorAll:()=>[]},scrollTo=()=>{};
eval(['sports.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
for(let n=0;n<8;n++)quiz(n)
for(let n=0;n<500;n++){
a={town:"A&B",name:"<sample>"}
for(let [k,,,o] of steps.slice(1)){let opts=Object.keys(o);a[k]=[opts[Math.floor(Math.random()*opts.length)]]}
next();assert(ranking.length===60 && ranking.every(r=>Number.isFinite(r.points)));result(2);assert(!app.innerHTML.includes('<sample>'))
}
for(let [env,format,traits,pace] of [['pool','solo','calm','steady'],['snow','team','tactics','steady'],['hall','pair','speed','fast']]){a={env:[env],format:[format],traits:[traits],pace:[pace],goal:['fun'],cost:['1'],time:['weekly']};next();console.log(ranking.slice(0,3).map(r=>r.s.name))}
browse();showSport(0);about();console.log('OK')
`)
