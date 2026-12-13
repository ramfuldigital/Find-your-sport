const app=document.querySelector('main'), modal=document.querySelector('dialog'),detail=document.querySelector('#detail')
const env={hall:'Sports hall or gym',court:'Outdoor court or park',field:'Grass or playing field',track:'Track or road',pool:'Swimming pool',water:'Open water',hills:'Hills and trails',snow:'Snow or ice'}
const traits={speed:'Quick reactions',stamina:'Going the distance',skill:'Precision and technique',power:'Explosive strength',style:'Creativity and movement',tactics:'Reading the game',calm:'Calm and focus'}
const formats={solo:'On my own',pair:'With a partner or rival',team:'As part of a team',group:'In a social group'}
const photos=['athletics','table','climb','wheel'],labels=['Athletics','Table tennis','Sport climbing','Wheelchair racing']
const steps=[
['profile','A little about you.','Optional details help tailor your first steps. Leave any blank.'],
['goal','What brings you here?','Choose your main motivation.',{fun:'Find a new hobby',fit:'Build fitness',people:'Meet new people',compete:'Compete and progress'}],
['traits','What gives you a buzz?','Pick up to three things you enjoy or want to develop.',traits,3],
['format','Who’s in your corner?','Choose up to two ways you enjoy taking part.',formats,2],
['env','Where would you train?','Choose any settings you like or can get to.',env,8],
['pace','What tempo suits you?','Think about the kind of session you’d look forward to.',{fast:'Short, intense bursts',steady:'Steady and focused'}],
['cost','What works for your budget?','Think about coaching, kit and facilities. Local prices vary.',{1:'Keep costs low',2:'Happy to rent kit or book a venue',3:'Open to specialist kit and travel'}],
['time','How often could you go?','We’ll suggest a starting rhythm. You can change this any time.',{casual:'A couple of times a month',weekly:'Once a week',regular:'Two or more times a week'}]]
let a={},at=0,slide=0,ranking=[],active=0
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
function render(content,mode='inner'){document.body.className=mode;app.innerHTML=content;scrollTo(0,0);app.focus({preventScroll:true})}
function home(){render(`<div class="hero"><div class="pictures">${photos.map((p,i)=>`<img class="${i===slide?'show':''}" src="${p}.jpg" alt="">`).join('')}</div>
<div class="pitch"><div class="tag"><i></i> Olympic &amp; Paralympic sport finder</div><h1>Find your<br><em>sport.</em></h1>
<p>From the track to the ice, discover a sport that fits your goals, your personality and your life.</p>
<div class="start"><button class="primary" onclick="resume()">${ranking.length?'View my matches':at?'Continue my quiz':'Find my sport'}</button><span><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>2 min quiz</span></div></div>
<div class="strip"><span>${sports.length} sports & disciplines</span><div class="switch"><b id="caption">${labels[slide]}</b>${labels.map((l,i)=>`<button aria-label="Show ${l}" aria-pressed="${slide===i}" onclick="photo(${i})"></button>`).join('')}</div></div></div>`,'landing')}
function photo(n){slide=n;document.querySelectorAll('.pictures img').forEach((im,i)=>im.classList.toggle('show',i===n));document.querySelectorAll('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));document.querySelector('#caption').textContent=labels[n]}
function resume(){if(modal.open)modal.close();ranking.length?result(active):quiz(at)}
function pop(html){detail.innerHTML=html;modal.showModal();modal.scrollTop=0}
function about(){pop(`<div class="tag">The method</div><h2>How it works</h2><p>Choose what you enjoy, who you want to train with and the settings you can reach. We compare your answers with ${sports.length} Olympic and Paralympic sports and disciplines, including winter and LA28 options.</p><p>Your interests and preferred setting carry the most weight. Format, budget, tempo and motivation refine the order. Ties favour easier access. Costs are estimates. This is a starting point, never a talent or eligibility assessment.</p><p>Age, experience and time shape your first steps. Adapted options add inclusive search suggestions. We keep your answers in this tab’s memory only. Opening a local search sends the sport, age category if selected, session type and town to Google Maps.</p><button class="primary" onclick="resume()">${ranking.length?'My results':'Go to quiz'}</button>`)}
function field(key,label,options){return `<label>${label}<select onchange="a['${key}']=this.value"><option value="">Prefer not to say</option>${options.map(o=>`<option ${a[key]===o?'selected':''}>${o}</option>`).join('')}</select></label>`}
function profile(){return `<div class="choices form"><label>First name or nickname<input maxlength="30" value="${esc(a.name)}" oninput="a.name=this.value.trim()" placeholder="Your name"></label>${field('age','Age group',['Under 12','12–17','18–24','25–34','35–49','50–64','65+'])}${field('level','Sporting background',['New to sport','Returning to sport','Active for fun','Competitive athlete'])}<label>Town or city<input placeholder="e.g. Nottingham" maxlength="70" value="${esc(a.town)}" oninput="a.town=this.value.trim()"></label>${field('session','Session preference',['Mixed','Women only','Men only'])}${field('access','Adapted sessions',['Include adaptive options','Wheelchair sessions','Visually impaired sessions','Deaf-friendly sessions','No preference'])}</div><small>Only used in this tab. No account or exact address needed.</small>`}
function quiz(n){at=n;let [k,t,sub,opts,m]=steps[n];render(`<div class="panel"><div class="progress"><button onclick="${n?'quiz('+(n-1)+')':'home()'}">Back</button><span>Step ${n+1} of ${steps.length}</span></div><div class="track"><div style="width:${(n+1)*100/steps.length}%"></div></div><h2>${t}</h2><p>${sub}</p>
${!opts?profile():`<div class="choices">${Object.entries({...opts,any:'No preference'}).map(([v,label])=>`<button class="option" data-val="${v}" aria-pressed="${(a[k]||[]).includes(v)}" onclick="choose(this)">${label}<i></i></button>`).join('')}</div><small role="status" id="hint"></small>`}
<div class="row"><button class="primary" id="continue" onclick="next()" ${opts&&!a[k]?.length?'disabled':''}>${n===steps.length-1?'Show my matches':'Continue'}</button>${!opts?'<button onclick="a={};quiz(1)">Skip details</button>':''}</div></div>`)}
function choose(el){let [k,,,opts,m]=steps[at],v=el.dataset.val,arr=(a[k]||[]).filter(x=>x!=='any');let hint=document.getElementById('hint');hint.textContent=''
if(!m||v==='any')arr=[v];else if(arr.includes(v))arr=arr.filter(x=>x!==v);else if(arr.length>=m){hint.textContent='Remove one choice before adding another.';return}else arr.push(v)
a[k]=arr;document.querySelectorAll('.option').forEach(b=>b.setAttribute('aria-pressed',arr.includes(b.dataset.val)));document.getElementById('continue').disabled=!arr.length}
function next(){if(at<steps.length-1)return quiz(at+1);ranking=sports.map(score).sort((x,y)=>y.points-x.points||x.s.cost-y.s.cost||x.s.name.localeCompare(y.s.name));result(0)}
const val=k=>a[k]?.[0]
function score(s){let points=0,why=[],miss=[];if(adapted()&&a.access==="Wheelchair sessions"&&["Table tennis","Wheelchair racing","Wheelchair basketball","Wheelchair tennis","Boccia","Curling","Fencing","Badminton"].includes(s.name)){points+=18;why.push("Wheelchair format")};if(a.access==='Visually impaired sessions'&&s.name==='Goalball')points+=18;let has=(k,v)=>s[k].split(' ').includes(v)
for(let [k,dict,w] of [['traits',traits,6],['env',env,13],['format',formats,5]]){
if(!val(k)||val(k)==='any')continue;let match=a[k].filter(x=>has(k,x));if(match.length){points+=w+(match.length-1)*3;why.push(...match.map(x=>dict[x]))}else miss.push(({env:'Check access to a suitable venue',format:'Try a different training format',traits:'Explore a new skill'})[k])}
if(val('pace')!=='any'){if(s.pace===val('pace')){points+=3;why.push(s.pace==='fast'?'Short bursts':'Steady focus')}else miss.push('The pace differs from your preference')}
if(val('cost')!=='any'&&s.cost>+val('cost')){points-=5*(s.cost-val('cost'));miss.push('May exceed your budget')}else if(val('cost')==='1'&&s.cost===1)why.push('Lower entry costs')
if(val('goal')==='people'&&(has('format','team')||has('format','group'))){points+=4;why.push('Social training')}
if(val('goal')==='fit'&&(has('traits','stamina')||has('traits','power'))){points+=4;why.push('Fitness challenge')}
if(val('goal')==='fun'&&s.cost===1)points+=2
if(val('goal')==='compete'&&(has('format','pair')||has('traits','speed')||has('traits','skill')))points+=2
return {s,points,why,miss}}
const junior=()=>['Under 12','12–17'].includes(a.age)
const adapted=()=>a.access&&a.access!=='No preference'
function search(s){let terms=[s.name,junior()?'junior':a.age?'adult':'',a.session||'',adapted()?a.access:'',a.level==='Competitive athlete'?'club training':'beginner club',a.town||'near me'].join(' ');return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(terms)}
function action(s){return `<div class="row"><a class="primary" target="_blank" rel="noreferrer" href="${esc(search(s))}">Search clubs ${a.town?'in '+esc(a.town):'near me'}</a><a href="https://everybodymoves.org.uk/" target="_blank" rel="noreferrer">Inclusive activities</a></div><small>Opens an external search. Confirm access, fees and availability with the club.</small>`}
function meta(s){return [s.env.split(' ').map(x=>env[x]).join(' / '),['','Lower cost','Moderate cost','Specialist kit or travel'][s.cost]].join(' · ')}
function result(i){active=i;let {s,why,miss}=ranking[i],goal=val('goal'),freq=val('time')
let timing={weekly:'Try one session each week for a month.',regular:'Try two club sessions in your first week if that fits your routine.',casual:'Pick two drop-in dates this month.',any:'Choose a second session before committing to a course.'}[freq]
let aim={people:'Ask about a regular group you can join.',fit:'Notice how your energy changes between sessions.',fun:'Keep track of the part you most want to do again.',compete:'Ask the coach about a first local competition.',any:'Decide whether you enjoyed the session enough to return.'}[goal]
render(`<div class="panel results"><div class="tag">${a.name?esc(a.name)+' · ':''}Your shortlist</div><div class="tabs">${ranking.slice(0,3).map(({s},n)=>`<button aria-pressed="${n===i}" onclick="result(${n})">${s.name}</button>`).join('')}</div><div class="tag">${i===0?'Top pick':'Alternative '+i}</div><h2>${s.name}</h2><p>${meta(s)}</p>
<div class="chips">${(why.length?why:['A sport to explore']).map(t=>'<span>'+t+'</span>').join('')}</div>
${miss.length?'<p>Worth considering · '+miss.join('. ')+'.</p>':''}
<h3>Your first month</h3><p>${junior()?'Ask a parent or carer to help find a junior session. ':''}${s.tryit} ${timing} ${aim}</p>
${adapted()?'<p>Ask the coach about '+esc(a.access.toLowerCase().replace('include ',''))+' and suitable equipment before travelling. Availability varies by sport.</p>':''}
${action(s)}<div class="row end"><button onclick="ranking=[];quiz(0)">Edit answers</button><button onclick="window.print()">Print plan</button><button onclick="ranking=[];a={};quiz(0)">Start over</button></div></div>`)}
function browse(){pop('<div class="tag">Sport directory</div><h2>Explore sports</h2><input type="search" placeholder="Search by sport or setting" aria-label="Search sports" oninput="filterSports(this.value)"><div id="list"></div>');filterSports('')}
function filterSports(q){document.querySelector('#list').innerHTML=sports.map((s,i)=>[s,i]).filter(([s])=>(s.name+' '+meta(s)).toLowerCase().includes(q.trim().toLowerCase())).sort(([x],[y])=>x.name.localeCompare(y.name)).map(([s,i])=>`<button onclick="showSport(${i})">${s.name}</button>`).join('')||'<p>No results. Try a broader search.</p>'}
function showSport(i){let s=sports[i];detail.innerHTML=`<button onclick="browse()">All sports</button><h2>${s.name}</h2><p>${meta(s)}</p><p>${s.tryit}</p>${action(s)}`;modal.scrollTop=0}
home()
