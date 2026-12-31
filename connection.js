// MQTT connection, saving and commands
let client,last='';
const gen=()=>steps.map(s=>'S,'+s.join()).concat(times.flatMap(t=>['T,'+t.a+','+t.b,...t.s.map(s=>'U,'+s.join())])).join('\n');
function parse(c){steps=[];times=[];c.split('\n').forEach(l=>{const [k,...x]=l.split(','),v=x.map(Number);
  if(k=='S')steps.push(v);if(k=='T')times.push({a:v[0],b:v[1],s:[]});if(k=='U')times.at(-1)?.s.push(v)})}
function setup(){const host=prompt('EMQX adresa (bez https://)',localStorage.host||''),user=prompt('Korisničko ime',localStorage.user||''),pass=prompt('Lozinka','');
  if(host&&user&&pass){Object.assign(localStorage,{host:host.trim(),user,pass});location.reload()}}
function redraw(){if(tab=='Home'||st?.run!=last){last=st?.run;draw()}}
function load(){$('splash').hidden=true;draw();if(!localStorage.host)return;
  client=mqtt.connect('wss://'+localStorage.host+':8084/mqtt',{username:localStorage.user,password:localStorage.pass});
  client.on('connect',()=>{client.subscribe(['akvarij/cfg3','akvarij/status'],{qos:1});setTimeout(()=>loaded=true,3000)});
  client.on('message',(t,m)=>{const v=String(m);
    if(t=='akvarij/status'){st=v=='offline'?null:JSON.parse(v);redraw()}
    else{loaded=true;if(v!=gen()){parse(v);draw()}}});
  client.on('close',()=>{st=null;redraw()})}
function save(){if(!loaded||!client?.connected)return alert('Nije spremljeno. Provjerite vezu.');
  if(gen().length>3800)return alert('Previše koraka za pločicu.');
  client.publish('akvarij/cfg3',gen(),{qos:1,retain:true})}
function cmd(c){if(!st||!client.connected)return alert('Akvarij nije dostupan.');client.publish('akvarij/cmd',c,{qos:1})}
