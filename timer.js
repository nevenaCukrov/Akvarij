// Timer page: works like an alarm app
let openTimer=-1;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const title=i=>timers[i].name||'Tajmer '+(i+1);
function rename(i,e){e.value=timers[i].name=e.value.replace(/[,\r\n]/g,' ').trim();mark()}
function openCard(i){openTimer=openTimer==i?-1:i;draw()}
const expired=t=>t.once&&t.until&&t.until<Date.now()/1000;
const pieces=([a,b])=>a===''||b===''?[]:a<b?[[a,b]]:[[a,1440],[0,b]];
const overlap=(x,y)=>pieces(x).some(([a,b])=>pieces(y).some(([c,d])=>a<d&&c<b));
function clash(){const all=timers.flatMap((t,i)=>t.on&&!expired(t)?t.s.map(s=>[i+1,s]):[]);
  for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)if(overlap(all[i][1],all[j][1]))return `Vremena se preklapaju: ${title(all[i][0]-1)} i ${title(all[j][0]-1)}.`}
// "Jednom": the moment when every step has finished one time
function expiry(t){const n=new Date();return Math.max(...t.s.map(([,b])=>{const d=new Date(n);d.setHours(b/60|0,b%60,0,0);if(d<=n)d.setDate(d.getDate()+1);return d/1000|0}))||0}
function edit(i){timers[i].until=0;mark()}
function addTimer(){timers.push({on:false,once:false,until:0,name:'',s:[]});openTimer=timers.length-1;addTime(openTimer)}
function delTimer(i){if(!confirm('Obrisati tajmer?'))return;timers.splice(i,1);openTimer=-1;mark();draw()}
function addTime(i){timers[i].s.push(Array(6).fill(''));edit(i);draw()}
function delTime(i,j){if(!confirm('Obrisati korak?'))return;timers[i].s.splice(j,1);edit(i);draw()}
function switchTimer(i,on){const t=timers[i];t.on=on;const bad=on&&(t.until=0,clash());if(bad){t.on=false;alert(bad)}else edit(i);draw()}
function repeat(i,v){timers[i].once=v=='1';edit(i)}
function setTime(i,j,k,e){timers[i].s[j][k]=e.value?min(e.value):'';edit(i)}
function setLevel(i,j,k,e){e.value=timers[i].s[j][k]=clamp(e);edit(i)}
function timerPage(){
  const num=(i,j,k,l)=>`<label><small>${l}</small><input type="number" min="0" max="100" value="${timers[i].s[j][k]}" onchange="setLevel(${i},${j},${k},this)"></label>`;
  const time=(i,j,k,l)=>`<label><small>${l}</small><input type="time" value="${timers[i].s[j][k]===''?'':hm(timers[i].s[j][k])}" onchange="setTime(${i},${j},${k},this)"></label>`;
  return `<h1>Timer</h1>`+timers.map((t,i)=>`<div class="card"><h2 onclick="openCard(${i})">${openTimer==i?'▼':'▶'} ${esc(title(i))}</h2><small>${t.s.filter(s=>s[0]!==''&&s[1]!=='').map(s=>hm(s[0])+' – '+hm(s[1])).join(', ')}</small>${btn(t.on&&!expired(t)?'● Uključen':'○ Isključen',`switchTimer(${i},${!(t.on&&!expired(t))})`,t.on&&!expired(t)?'p':'')}`+(openTimer!=i?'</div>':`
  <label><small>Ime tajmera</small><input maxlength="30" value="${esc(t.name||'')}" placeholder="Tajmer ${i+1}" onchange="rename(${i},this)"></label>
  <select onchange="repeat(${i},this.value)"><option value="0">Svaki dan</option><option value="1" ${t.once?'selected':''}>Jednom</option></select>`+
  t.s.map((s,j)=>`<div class="card"><b>Korak ${j+1}</b><div class="row">${time(i,j,0,'Od')}${time(i,j,1,'Do')}</div><div class="card blue"><b>Plavo</b><div class="row">${num(i,j,2,'Početak (%)')}${num(i,j,3,'Kraj (%)')}</div></div><div class="card red"><b>Crveno</b><div class="row">${num(i,j,4,'Početak (%)')}${num(i,j,5,'Kraj (%)')}</div></div>${btn('Obriši korak',`delTime(${i},${j})`)}</div>`).join('')+
  `${btn('+ Dodaj korak',`addTime(${i})`)}${btn('Obriši tajmer',`delTimer(${i})`)}</div>`)).join('')+btn('+ Novi tajmer','addTimer()')+saveBtn()}
