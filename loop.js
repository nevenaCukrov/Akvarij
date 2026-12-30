// Loop page
let openStep=-1;
function field(label,i,k){const time=k%4>1;
  return `<label><small>${label}</small><input type="number" min="0" max="${time?1440:255}" step="${time?'any':1}" value="${steps[i][k]}" onchange="setv(${i},${k},this)"></label>`}
function setv(i,k,e){const v=Math.min(+e.max,Math.max(0,+e.value));steps[i][k]=k%4>1?v:Math.round(v);e.value=steps[i][k];save()}
function light(i,name,c,k){return `<div class="card ${c}"><b>${name}</b><div class="row">${field('Početak (0–255)',i,k)}${field('Kraj (0–255)',i,k+1)}</div><div class="row">${field('Prijelaz (min)',i,k+2)}${field('Zadržavanje (min)',i,k+3)}</div></div>`}
function addStep(){openStep=steps.push([0,255,1,1,0,255,1,1])-1;save();draw()}
function delStep(i){if(!confirm('Obrisati korak?'))return;steps.splice(i,1);openStep=-1;save();draw()}
function start(){if(!steps.length)return alert('Dodajte barem jedan korak.');cmd('start')}
function loopPage(){
  return `<h1>Loop</h1><div class="hero"><small>${!st?'Nije povezano':['Zaustavljen','Radi','Pauziran'][st.run]}</small><div class="row">${btn('▷ Pokreni','start()','p')}${btn('⏸ Pauza',"cmd('pause')")}${btn('□ Zaustavi',"cmd('off')")}</div></div><h2>Koraci ciklusa</h2>`+
  steps.map((s,i)=>`<details class="card" ${i==openStep?'open':''}><summary onclick="openStep=openStep==${i}?-1:${i};draw();return false"><b>Korak ${i+1}</b> · ${Math.max(s[2]+s[3],s[6]+s[7])} min</summary>${light(i,'Plavo svjetlo','blue',0)}${light(i,'Crveno svjetlo','red',4)}${btn('Obriši korak',`delStep(${i})`)}</details>`).join('')+btn('+ Dodaj korak','addStep()')}
