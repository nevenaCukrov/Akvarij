// Loop page. step: [blueStart,blueEnd,blueMove,blueHold,redStart,redEnd,redMove,redHold]
let openStep=-1;
function field(label,i,k){const time=k%4>1;
  return `<label><small>${label}</small><input type="number" min="0" max="${time?1440:100}" step="any" value="${steps[i][k]}" onchange="setv(${i},${k},this)"></label>`}
function clamp(e){return e.value===''?'':Math.min(+e.max,Math.max(0,+e.value))}
function setv(i,k,e){e.value=steps[i][k]=clamp(e);mark()}
function light(i,name,c,k){return `<div class="card ${c}"><b>${name}</b><div class="row">${field('Početak (%)',i,k)}${field('Kraj (%)',i,k+1)}</div><div class="row">${field('Prijelaz (min)',i,k+2)}${field('Zadržavanje (min)',i,k+3)}</div></div>`}
function addStep(){openStep=steps.push(Array(8).fill(''))-1;mark();draw()}
function delStep(i){if(!confirm('Obrisati korak?'))return;steps.splice(i,1);openStep=-1;mark();draw()}
function toggle(i){openStep=openStep==i?-1:i;draw();return false}
const state=()=>!st?'Nije povezano':st.src>=0&&st.run?'Radi tajmer':['Zaustavljen','Radi','Pauziran'][st.run];
function start(){if(dirty)return alert('Prvo spremite promjene.');if(!steps.length)return alert('Dodajte barem jedan korak.');cmd('start')}
function loopPage(){
  return `<h1>Loop</h1><div class="hero"><small>${state()}</small><div class="row">${btn('▷ Pokreni','start()','p')}${btn('⏸ Pauza',"cmd('pause')")}${btn('□ Zaustavi',"cmd('stop')")}</div></div><h2>Koraci ciklusa</h2>`+
  steps.map((s,i)=>`<details class="card" ${openStep==i?'open':''}><summary onclick="return toggle(${i})"><b>Korak ${i+1}</b></summary>${light(i,'Plavo svjetlo','blue',0)}${light(i,'Crveno svjetlo','red',4)}${btn('Obriši korak',`delStep(${i})`)}</details>`).join('')+btn('+ Dodaj korak','addStep()')+saveBtn()}
