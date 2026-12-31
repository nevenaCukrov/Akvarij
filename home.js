// Home page
function wait(t){const d=new Date();return (t.a-d.getHours()*60-d.getMinutes()+1440)%1440}
function homePage(){
  const next=[...times].sort((a,b)=>wait(a)-wait(b))[0],pc=v=>st?Math.round(v/2.55):'–';
  return `<h1>Moj akvarij</h1>${btn(st?'● Povezano':'○ Nije povezano','setup()')}
  <div class="hero"><small>Stanje rasvjete</small><h2>${!st?'Nepoznato':st.b||st.r?'Svjetla rade':'Svjetla su ugašena'}</h2><div class="row"><span>Plavo ${pc(st?.b)} %</span><span>Crveno ${pc(st?.r)} %</span></div></div>
  <h2>Ručna kontrola</h2><div class="row">${btn('☼ Upali svjetla',"cmd('on')",'p')}${btn('⏻ Ugasi svjetla',"cmd('off')")}</div>
  <h2>Sljedeći termin</h2><div class="card">${next?`${hm(next.a)} – ${hm(next.b)}`:'Dodajte termin u Timeru.'}</div>`}
