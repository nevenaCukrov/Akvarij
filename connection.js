// MQTT connection, saving (only on "Spremi") and commands
// timer: {on, once, until, s:[[from,to,blueStart,blueEnd,redStart,redEnd]]}
let client,last='',dirty=false,timers=[],saved='';
const gen=()=>steps.map(s=>'S,'+s.join()).concat(timers.flatMap(t=>[['P',+t.on,+t.once,t.until,t.name||''].join(),...t.s.map(s=>'T,'+s.join())])).join('\n');
function parse(c){steps=[];timers=[];c.split('\n').forEach(l=>{const [k,...x]=l.split(','),v=x.map(Number);
  if(k=='S')steps.push(v);if(k=='P')timers.push({on:!!v[0],once:!!v[1],until:v[2],name:x[3]||'',s:[]});if(k=='T')timers.at(-1)?.s.push(v)})}
function setup(){const host=prompt('EMQX adresa (bez https://)',localStorage.host||''),user=prompt('Korisničko ime',localStorage.user||''),pass=prompt('Lozinka','');
  if(host&&user&&pass){Object.assign(localStorage,{host:host.trim(),user,pass});location.reload()}}
function redraw(){const k=st?st.run+','+st.src:'';if(tab=='Home'||k!=last){last=k;draw()}}
function load(){$('splash').hidden=true;draw();if(!localStorage.host)return;
  client=mqtt.connect('wss://'+localStorage.host+':8084/mqtt',{username:localStorage.user,password:localStorage.pass});
  client.on('connect',()=>client.subscribe(['akvarij/cfg4','akvarij/status'],{qos:1}));
  client.on('message',(t,m)=>{const v=String(m);
    if(t=='akvarij/status'){st=v=='offline'?null:JSON.parse(v);redraw()}
    else if(!dirty){parse(v);saved=v;draw()}});
  client.on('close',()=>{st=null;redraw()})}
const saveBtn=()=>`<button id="sv" class="p" onclick="save()">${dirty?'Spremi promjene':'Spremi'}</button>`;
function mark(){dirty=true;if($('sv'))$('sv').textContent='Spremi promjene'}
function save(){
  if(!client?.connected)return alert('Nije spremljeno. Provjerite vezu.');
  if([...steps,...timers.flatMap(t=>t.s)].some(s=>s.includes('')))return alert('Popunite sva polja u svim koracima.');
  if(timers.some(t=>t.s.some(s=>s[0]==s[1])))return alert('Početak i kraj koraka moraju biti različiti.');
  const bad=clash();if(bad)return alert(bad);
  timers.forEach(t=>{if(t.once&&t.on&&!t.until)t.until=expiry(t)});
  const c=gen();if(c.length>3800)return alert('Previše koraka za pločicu.');
  client.publish('akvarij/cfg4',c,{qos:1,retain:true});saved=c;dirty=false;openTimer=-1;draw()}
function cmd(c){if(!st||!client.connected)return alert('Akvarij nije dostupan.');client.publish('akvarij/cmd',c,{qos:1})}
