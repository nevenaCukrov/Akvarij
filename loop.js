// Step editor (shared with Timer) and Loop page. g = -1 is the loop, otherwise a timer slot.
let openStep='';
const list=g=>g<0?steps:times[g].s;
function field(label,g,i,k){const time=k%4>1;
  return `<label><small>${label}</small><input type="number" min="0" max="${time?1440:255}" step="${time?'any':1}" value="${list(g)[i][k]}" onchange="setv(${g},${i},${k},this)"></label>`}
function setv(g,i,k,e){const v=Math.min(+e.max,Math.max(0,+e.value));list(g)[i][k]=k%4>1?v:Math.round(v);e.value=list(g)[i][k];save()}
function light(g,i,name,c,k){return `<div class="card ${c}"><b>${name}</b><div class="row">${field('Početak (0–255)',g,i,k)}${field('Kraj (0–255)',g,i,k+1)}</div><div class="row">${field('Prijelaz (min)',g,i,k+2)}${field('Zadržavanje (min)',g,i,k+3)}</div></div>`}
function addStep(g){openStep=g+':'+(list(g).push([0,255,1,1,0,255,1,1])-1);save();draw()}
function delStep(g,i){if(!confirm('Obrisati korak?'))return;list(g).splice(i,1);openStep='';save();draw()}
function toggle(id){openStep=openStep==id?'':id;draw();return false}
const editor=g=>list(g).map((s,i)=>`<details class="card" ${openStep==g+':'+i?'open':''}><summary onclick="return toggle('${g}:${i}')"><b>Korak ${i+1}</b> · ${Math.max(s[2]+s[3],s[6]+s[7])} min</summary>${light(g,i,'Plavo svjetlo','blue',0)}${light(g,i,'Crveno svjetlo','red',4)}${btn('Obriši korak',`delStep(${g},${i})`)}</details>`).join('')+btn('+ Dodaj korak',`addStep(${g})`);
const state=()=>!st?'Nije povezano':['Zaustavljen','Radi','Pauziran'][st.run]+(st.run&&st.src>=0?' (termin '+(st.src+1)+')':'');
function start(){if(!steps.length)return alert('Dodajte barem jedan korak.');cmd('start')}
function loopPage(){
  return `<h1>Loop</h1><div class="hero"><small>${state()}</small><div class="row">${btn('▷ Pokreni','start()','p')}${btn('⏸ Pauza',"cmd('pause')")}${btn('□ Zaustavi',"cmd('off')")}</div></div><h2>Koraci ciklusa</h2>`+editor(-1)}
