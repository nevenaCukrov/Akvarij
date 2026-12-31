// Timer page: every day, may run past midnight
function addTime(){const a=min($('a').value),b=min($('b').value);
  if(isNaN(a)||isNaN(b)||a==b)return alert('Unesite dva različita vremena.');times.push({a,b,s:[]});save();draw()}
function delTime(i){if(!confirm('Obrisati termin?'))return;openStep='';times.splice(i,1);save();draw()}
function setTime(i,k,e){const v=min(e.value),o=times[i];if(isNaN(v)||v==o[k=='a'?'b':'a'])return draw();o[k]=v;save();draw()}
function timerPage(){
  const piece=(a,b)=>`<i style="left:${a/14.4}%;width:${(b-a)/14.4}%;background:#7fd8c4"></i>`;
  return `<h1>Timer</h1><p>Termini se ponavljaju svaki dan.</p><div class="hero"><b>Dnevni pregled</b><div class="bar">${times.map(({a,b})=>a<b?piece(a,b):piece(a,1440)+piece(0,b)).join('')}</div><small class="row"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></small>
  <small>${state()}</small><div class="row">${btn('⏸ Pauza',"cmd('pause')")}${btn('▷ Nastavi',"cmd('resume')")}${btn('□ Zaustavi',"cmd('off')")}</div></div><h2>Novi termin</h2><div class="card"><div class="row"><label>Od<input type="time" id="a" value="12:00"></label><label>Do<input type="time" id="b" value="14:00"></label></div>${btn('+ Spremi termin','addTime()','p')}</div><h2>Spremljeni termini</h2>`+
  times.map(({a,b},i)=>`<div class="card"><h2>Termin ${i+1}</h2><div class="row"><label>Od<input type="time" value="${hm(a)}" onchange="setTime(${i},'a',this)"></label><label>Do<input type="time" value="${hm(b)}" onchange="setTime(${i},'b',this)"></label></div>${editor(i)}${btn('Obriši termin',`delTime(${i})`)}</div>`).join('')}
