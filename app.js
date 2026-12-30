// Shared data, helpers and navigation
const $=id=>document.getElementById(id);
let tab='Home',st=null,loaded=false,steps=[],times=[]; // step: [bStart,bEnd,bMove,bHold,rStart,rEnd,rMove,rHold]
const hm=v=>String(v/60|0).padStart(2,'0')+':'+String(v%60).padStart(2,'0'),min=s=>s.split(':')[0]*60+ +s.split(':')[1];
const btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`;
const PAGES={Loop:()=>loopPage(),Home:()=>homePage(),Timer:()=>timerPage()};
function draw(){
  $('m').innerHTML=PAGES[tab]();
  $('n').innerHTML=Object.keys(PAGES).map(t=>btn(t,`tab='${t}';draw()`,t==tab?'on':'')).join('')}
