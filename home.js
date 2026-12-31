// Home page: manual control with chosen brightness
function level(k){return +(localStorage[k]??65)}
function slider(k,l){return `<div class="card ${k=='mb'?'blue':'red'}"><b>${l}: <span id="${k}">${level(k)}</span> %</b><input type="range" min="0" max="100" value="${level(k)}" oninput="localStorage.${k}=this.value;$('${k}').textContent=this.value"></div>`}
function homePage(){
  const d=new Date(),now=d.getHours()*60+d.getMinutes(),wait=a=>(a-now+1440)%1440;
  const next=timers.filter(t=>t.on&&!expired(t)).flatMap(t=>t.s).filter(s=>s[0]!=='').sort((x,y)=>wait(x[0])-wait(y[0]))[0];
  return `<h1>Moj akvarij</h1>${btn(st?'● Povezano':'○ Nije povezano','setup()')}
  <div class="hero"><small>Stanje rasvjete</small><h2>${!st?'Nepoznato':st.b||st.r?'Svjetla rade':'Svjetla su ugašena'}</h2><div class="row"><span>Plavo ${st?st.b:'–'} %</span><span>Crveno ${st?st.r:'–'} %</span></div></div>
  <h2>Ručna kontrola</h2>${slider('mb','Plavo')}${slider('mr','Crveno')}<div class="row">${btn('☼ Upali svjetla',"cmd('on '+level('mb')+' '+level('mr'))",'p')}${btn('⏻ Ugasi svjetla',"cmd('off')")}</div>
  <h2>Sljedeći termin</h2><div class="card">${next?`${hm(next[0])} – ${hm(next[1])}`:'Nema uključenih tajmera.'}</div>`}
