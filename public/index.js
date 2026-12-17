/* public/index.js — blitzcloud (Ultraviolet-App client script)
 * Seasonal themes, moving lights, clock, arcade, favorites and the standard UV hooks.
 * Pairs with public/index.html. Needs the usual UV files: uv/uv.bundle.js, uv/uv.config.js,
 * register-sw.js, search.js and /baremux/index.js. */
'use strict';
/* ===== seasons, moving lights & falling particles ===== */
const SEASONS={
winter:{n:'snowsearch',e:'❄️',bg:'#050814',a:'#38bdf8',b:'#818cf8',c:'#22d3ee',t:'#e0f2fe'},
spring:{n:'bloomsearch',e:'🌸',bg:'#060d0b',a:'#f472b6',b:'#86efac',c:'#c084fc',t:'#fce7f3'},
summer:{n:'sunsearch',e:'☀️',bg:'#0d0804',a:'#fbbf24',b:'#fb7185',c:'#f97316',t:'#fef3c7'},
autumn:{n:'leafsearch',e:'🍂',bg:'#0c0503',a:'#fb923c',b:'#ef4444',c:'#eab308',t:'#ffedd5'}};
const ICONS={
winter:'<path id="a1" d="M32 5v54M32 15l-8-7M32 15l8-7M32 49l-8 7M32 49l8 7"/><use href="#a1" transform="rotate(60 32 32)"/><use href="#a1" transform="rotate(120 32 32)"/>',
spring:'<ellipse id="a1" cx="32" cy="17" rx="7" ry="12"/>'+[72,144,216,288].map(d=>'<use href="#a1" transform="rotate('+d+' 32 32)"/>').join('')+'<circle cx="32" cy="32" r="4"/>',
summer:'<circle cx="32" cy="32" r="11"/>'+[...Array(8)].map((_,i)=>'<path d="M32 6v9" transform="rotate('+i*45+' 32 32)"/>').join(''),
autumn:'<path d="M32 6C48 16 54 36 32 58C10 36 16 16 32 6Z"/><path d="M32 22v36M32 34l-9-7M32 43l9-7"/>'};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=Math.random,dpr=Math.min(devicePixelRatio||1,2);
let AC='#38bdf8',BG1='#0e1b3a',BG2='#050814',cs='winter',RGB=[[56,189,248],[129,140,248],[34,211,238],[224,242,254]],W2=0,H2=0,P=[],mxp=.5,myp=.5,px=.5,py=.5;
const fxc=document.getElementById('fx'),X=fxc.getContext('2d'),lg=document.getElementById('logo'),wm=document.getElementById('wm'),seasons=document.getElementById('seasons');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(x,y,t)=>'#'+rgb(x).map((v,i)=>Math.round(v*t+rgb(y)[i]*(1-t)).toString(16).padStart(2,'0')).join('');
const autoSeason=()=>{const m=new Date().getMonth();return m<2||m==11?'winter':m<5?'spring':m<8?'summer':'autumn'};
const ORB=[{sx:.8,sy:.62,p:0,r:.62,k:0},{sx:.55,sy:.9,p:2,r:.58,k:1},{sx:.9,sy:.5,p:4,r:.66,k:2}];
function spawn(){const n=Math.min(cs=='summer'?55:130,W2/9|0);P=Array.from({length:n},()=>({x:rnd()*W2,y:rnd()*H2,r:rnd()*2+.6,s:rnd()*.5+.2,p:rnd()*6.28,a:rnd()*6.28,v:(rnd()-.5)*.04,c:rnd()}))}
function size(){W2=innerWidth;H2=innerHeight;fxc.width=W2*dpr;fxc.height=H2*dpr;X.setTransform(dpr,0,0,dpr,0,0);spawn();if(RM)loop(0)}
function light(cx,cy,r,c,a){const g=X.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');X.fillStyle=g;X.fillRect(cx-r,cy-r,2*r,2*r)}
function loop(ts){const t=ts/1000;X.clearRect(0,0,W2,H2);px+=(mxp-px)*.04;py+=(myp-py)*.04;
X.globalCompositeOperation='lighter';
ORB.forEach(o=>light(W2*(.5+.4*Math.sin(t*o.sx+o.p))+(px-.5)*40,H2*(.45+.34*Math.cos(t*o.sy+o.p*1.7))+(py-.5)*40,Math.max(W2,H2)*o.r*.55,RGB[o.k],.42));
light(px*W2,py*H2,Math.max(180,W2*.16),RGB[3],.22);
X.globalCompositeOperation='source-over';
for(const p of P){
if(cs=='summer'){p.y-=p.s*.35;p.x+=Math.sin(t*.8+p.p)*.3;if(p.y<-8){p.y=H2+8;p.x=rnd()*W2}
const al=.25+.55*Math.abs(Math.sin(t*1.2+p.p));X.fillStyle='rgba(255,214,102,'+al*.25+')';X.beginPath();X.arc(p.x,p.y,p.r*4,0,7);X.fill();X.fillStyle='rgba(255,240,180,'+al+')';X.beginPath();X.arc(p.x,p.y,p.r*.9,0,7);X.fill();continue}
p.y+=p.s*(.6+p.r*.35)*(cs=='winter'?1:.8);p.x+=Math.sin(t*.9+p.p)*.35+(px-.5)*p.r*.6;
if(p.y>H2+10){p.y=-10;p.x=rnd()*W2}if(p.x>W2+10)p.x=-10;if(p.x<-10)p.x=W2+10;
if(cs=='winter'){X.fillStyle='rgba(235,245,255,'+(.25+p.r*.25)+')';X.beginPath();X.arc(p.x,p.y,p.r,0,7);X.fill()}
else{X.save();X.translate(p.x,p.y);X.rotate(p.a*3+t*.6*(p.c<.5?1:-1));
if(cs=='spring'){X.fillStyle='rgba(255,172,208,'+(.35+p.c*.4)+')';X.beginPath();X.ellipse(0,0,p.r*2.8,p.r*1.5,0,0,7);X.fill()}
else{X.fillStyle=['#f97316','#dc2626','#eab308'][p.c*3|0];X.globalAlpha=.8;X.beginPath();X.moveTo(0,-p.r*3);X.quadraticCurveTo(p.r*2.6,-p.r,0,p.r*3);X.quadraticCurveTo(-p.r*2.6,-p.r,0,-p.r*3);X.fill();X.globalAlpha=1}
X.restore()}}
if(!RM)requestAnimationFrame(loop)}
function setSeason(k,keep){if(keep)try{localStorage.snT=k}catch{}
const key=k=='auto'?autoSeason():k,s=SEASONS[key]||SEASONS.winter,r=document.documentElement.style;cs=key;
r.setProperty('--bg',s.bg);r.setProperty('--a',s.a);r.setProperty('--b',s.b);r.setProperty('--c',s.c);r.setProperty('--t',s.t);r.setProperty('--ar',rgb(s.a).join(' '));
document.querySelector('meta[name=theme-color]').content=s.bg;document.title=s.n;
document.querySelector('link[rel=icon]').href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">'+s.e+'</text></svg>');
wm.textContent=s.n.slice(0,-6);const sp=document.createElement('span');sp.textContent='search';wm.append(sp);
lg.innerHTML='<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="56" y2="56"><stop style="stop-color:var(--t)"/><stop offset="1" style="stop-color:var(--a)"/></linearGradient></defs><g stroke="url(#g)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none">'+ICONS[key]+'</g>';
AC=s.a;BG1=mix(s.a,s.bg,.16);BG2=s.bg;RGB=[s.a,s.b,s.c,s.t].map(rgb);spawn();
[...seasons.children].forEach(b=>b.classList.toggle('on',b.dataset.k==k));if(RM)loop(0)}
[['winter','❄️'],['spring','🌸'],['summer','☀️'],['autumn','🍂'],['auto','Auto']].forEach(([k,l])=>{const b=document.createElement('button');b.type='button';b.className='sb';b.dataset.k=k;b.textContent=l;b.title=k=='auto'?'Match the current season':SEASONS[k].n;b.setAttribute('aria-label',b.title);b.onclick=()=>setSeason(k,1);seasons.append(b)});
addEventListener('resize',size);addEventListener('pointermove',e=>{mxp=e.clientX/W2;myp=e.clientY/H2});
size();let saved='auto';try{saved=localStorage.snT||'auto'}catch{}setSeason(saved);if(!RM)requestAnimationFrame(loop);
const f=document.getElementById('uv-form'),q=document.getElementById('uv-address'),box=document.getElementById('sug');let items=[],i=-1,t;
f.addEventListener('pointermove',e=>{const r=f.getBoundingClientRect();f.style.setProperty('--mx',e.clientX-r.left+'px');f.style.setProperty('--my',e.clientY-r.top+'px')});
function show(a,recent){items=a;i=-1;const k=a.map(s=>{const b=document.createElement('button');b.type='button';b.className='s';b.textContent=BN[s]?s+'  ·  '+BN[s]:s;b.onclick=()=>{if(BN[s]){q.value=s+' ';q.focus();show([])}else{q.value=s;f.requestSubmit()}};return b});
if(cr){const d=document.createElement('button');d.type='button';d.className='calc';d.textContent='= '+cr;d.onclick=()=>{try{navigator.clipboard.writeText(cr)}catch{}q.value=cr;cr='';q.focus();show([])};k.unshift(d)}
if(recent&&a.length){const c=document.createElement('button');c.type='button';c.className='clr';c.textContent='Clear recent';c.onclick=()=>{rec=[];try{localStorage.removeItem('snR')}catch{}show([])};k.push(c)}
box.replaceChildren(...k);box.hidden=!k.length}
q.addEventListener('input',()=>{clearTimeout(t);const v=q.value.trim();cr=calc(v);if(!v)return show(rec,1);if(v[0]=='!'&&!v.includes(' '))return show(Object.keys(BN).filter(b=>b.startsWith(v)));show([])});
q.addEventListener('keydown',e=>{if(e.key==='Escape'){cr='';return show([])}if(!items.length||!/^Arrow(Up|Down)$/.test(e.key))return;e.preventDefault();i=(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;box.querySelectorAll('.s').forEach((b,n)=>b.classList.toggle('on',n===i));q.value=items[i]});
addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}});
addEventListener('click',e=>{if(!f.contains(e.target)){cr='';show([])}});

/* clock (device time) */
const tm=document.getElementById('tm'),dt=document.getElementById('dt');let h12=null,ct;try{h12=JSON.parse(localStorage.snH)}catch{}
function clock(){const n=new Date(),P=new Intl.DateTimeFormat([],{hour:'numeric',minute:'2-digit',...(h12===null?{}:{hour12:h12})}).formatToParts(n),v=k=>(P.find(p=>p.type===k)||{}).value;tm.textContent=v('hour')+':'+v('minute');if(v('dayPeriod')){const s=document.createElement('i');s.textContent=v('dayPeriod');tm.append(s)}dt.textContent=n.toLocaleDateString([],{weekday:'long',day:'numeric',month:'long'});clearTimeout(ct);ct=setTimeout(clock,1000-n.getMilliseconds())}
clock();document.getElementById('clk').onclick=()=>{h12=!(h12===null?/[ap]m/i.test(new Date().toLocaleTimeString()):h12);try{localStorage.snH=JSON.stringify(h12)}catch{}clock()};

/* search engine switcher */
const EN=[['https://duckduckgo.com/?q=%s','DuckDuckGo'],['https://www.google.com/search?q=%s','Google'],['https://www.bing.com/search?q=%s','Bing'],['https://search.brave.com/search?q=%s','Brave']],eb=document.getElementById('eng'),ei=document.getElementById('uv-search-engine');let ex=0;try{ex=+localStorage.snE||0}catch{}
const setE=()=>{eb.textContent=EN[ex][1];ei.value=EN[ex][0]};setE();eb.onclick=()=>{ex=(ex+1)%EN.length;try{localStorage.snE=ex}catch{}setE()};

/* offline support */

const off=document.getElementById('off'),arc=document.getElementById('arc');
const sync=()=>{off.hidden=navigator.onLine||!arc.hidden};addEventListener('online',sync);addEventListener('offline',sync);

/* arcade */
const cv=document.getElementById('gc'),C=cv.getContext('2d'),W=360,H=480,R=Math.random,tabs=document.getElementById('tabs'),hs=document.getElementById('hs');C.scale(2,2);
let cur,dead,sc,raf,pt=0,ac=0,best={};try{best=JSON.parse(localStorage.snB||'{}')}catch{}
const die=()=>{if(dead)return;dead=1;if(sc>(best[cur.n]||0)){best[cur.n]=sc;try{localStorage.snB=JSON.stringify(best)}catch{}}};
const rr=(x,y,w,h,r,c)=>{C.fillStyle=c;C.beginPath();C.roundRect(x,y,w,h,r);C.fill()};
const orb=(x,y,r)=>{const q=C.createRadialGradient(x-r/3,y-r/3,1,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(1,AC);C.fillStyle=q;C.shadowColor=AC;C.shadowBlur=14;C.beginPath();C.arc(x,y,r,0,7);C.fill();C.shadowBlur=0};
const GAMES={
Snake(){let s=[[9,12],[9,13],[9,14]],d=[0,-1],n=d,f=[5,5],c=0,sx=0,sy=0;
const put=()=>{do f=[R()*18|0,R()*24|0];while(s.some(p=>p[0]==f[0]&&p[1]==f[1]))};
return{step(){if(++c<7)return;c=0;d=n;const h=[s[0][0]+d[0],s[0][1]+d[1]];if(h[0]<0||h[1]<0||h[0]>17||h[1]>23||s.some(p=>p[0]==h[0]&&p[1]==h[1]))return die();s.unshift(h);if(h[0]==f[0]&&h[1]==f[1]){sc++;put()}else s.pop()},
draw(){s.forEach((p,i)=>rr(p[0]*20+1,p[1]*20+1,18,18,i?6:9,i?AC+Math.round(255*(1-i/(s.length+6))).toString(16).padStart(2,'0'):'#fff'));orb(f[0]*20+10,f[1]*20+10,7)},
k(e){const m={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[e];if(m&&!(m[0]==-d[0]&&m[1]==-d[1]))n=m},
p(t,x,y){if(t=='d'){sx=x;sy=y}else if(t=='u'){const dx=x-sx,dy=y-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>20)this.k(Math.abs(dx)>Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp'))}}}},
Flurry(){let y=240,v=0,P=[],c=0,on=0;const up=()=>{on=1;v=-6.4};
return{step(){if(!on)return;v+=.34;y+=v;if(c++%95==0)P.push({x:W,g:80+R()*240});for(const p of P){p.x-=2.4;if(!p.s&&p.x+54<80){p.s=1;sc++}if(91>p.x&&69<p.x+54&&(y-11<p.g||y+11>p.g+135))die()}P=P.filter(p=>p.x>-60);if(y<0||y>H)die()},
draw(){for(const p of P){rr(p.x,-20,54,p.g+20,14,AC+'40');rr(p.x,p.g+135,54,H,14,AC+'40')}orb(80,y,11);if(!on){C.fillStyle='#8ea6c9';C.font='400 15px Outfit,system-ui,sans-serif';C.fillText('Tap or press Space to flap',W/2,H/2+60)}},
k(e){if(e==' '||e=='ArrowUp'||e=='w')up()},p(t){if(t=='d')up()}}},
Avalanche(){let x=W/2,B=[],c=0;const mv=px=>{x=Math.max(16,Math.min(W-16,px))};
return{step(){c++;if(c%Math.max(10,26-(c/240|0))==0)B.push({x:R()*(W-40),y:-30,w:22+R()*38,s:2.2+R()*1.6+c/900});for(const b of B){b.y+=b.s;if(b.x<x+12&&b.x+b.w>x-12&&b.y+22>H-46&&b.y<H-18)die()}B=B.filter(b=>b.y<H+30);if(c%30==0)sc++},
draw(){B.forEach(b=>rr(b.x,b.y,b.w,22,9,AC+'4d'));orb(x,H-32,14)},
k(e){mv(x+(e=='ArrowLeft'||e=='a'?-30:e=='ArrowRight'||e=='d'?30:0))},p(t,px){if(t!='u')mv(px)}}}};
function frame(t){raf=requestAnimationFrame(frame);ac+=Math.min(t-pt,50);pt=t;while(ac>=16.67){if(!dead)cur.step();ac-=16.67}
const b=C.createLinearGradient(0,0,0,H);b.addColorStop(0,BG1);b.addColorStop(1,BG2);C.fillStyle=b;C.fillRect(0,0,W,H);
C.textAlign='center';C.fillStyle='rgba(255,255,255,.12)';C.font='200 110px Outfit,system-ui,sans-serif';C.fillText(sc,W/2,130);cur.draw();hs.textContent='Best '+(best[cur.n]||0);
if(dead){C.fillStyle='rgba(5,11,24,.72)';C.fillRect(0,0,W,H);C.fillStyle='#eaf3ff';C.font='600 30px Outfit,system-ui,sans-serif';C.fillText('Game over',W/2,H/2-6);C.font='400 15px Outfit,system-ui,sans-serif';C.fillStyle='#8ea6c9';C.fillText('Tap or press Space to retry',W/2,H/2+24)}}
function play(n){cancelAnimationFrame(raf);cur=GAMES[n]();cur.n=n;dead=0;sc=0;ac=0;pt=performance.now();[...tabs.querySelectorAll('.pill')].forEach(b=>b.classList.toggle('on',b.textContent===n));raf=requestAnimationFrame(frame)}
Object.keys(GAMES).forEach(n=>{const b=document.createElement('button');b.className='pill';b.textContent=n;b.onclick=()=>play(n);tabs.insertBefore(b,hs)});
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.onpointerdown=e=>{if(dead)return play(cur.n);cur.p&&cur.p('d',...pos(e))};
cv.onpointerup=e=>{if(!dead&&cur.p)cur.p('u',...pos(e))};
cv.onpointermove=e=>{if(!dead&&cur.p)cur.p('m',...pos(e))};
const openArc=()=>{arc.hidden=false;sync();play(cur?cur.n:'Snake')},closeArc=()=>{arc.hidden=true;cancelAnimationFrame(raf);sync()};
addEventListener('keydown',e=>{if(arc.hidden||e.key==='Tab')return;e.stopImmediatePropagation();if(e.key==='Escape')return closeArc();e.preventDefault();if(dead&&(e.key===' '||e.key==='Enter'))return play(cur.n);cur.k(e.key)},true);
document.getElementById('gm').onclick=off.onclick=openArc;document.getElementById('x').onclick=closeArc;arc.onclick=e=>{if(e.target===arc)closeArc()};
sync();

/* search helpers: calculator, bangs, recent searches */
let cr='',rec=[];try{rec=JSON.parse(localStorage.snR||'[]')}catch{}
const BN={'!w':'Wikipedia','!yt':'YouTube','!gh':'GitHub','!r':'Reddit','!mdn':'MDN','!so':'Stack Overflow','!maps':'OpenStreetMap','!a':'Amazon'};
const OK=new RegExp('^[0-9+*/%().^ -]+$'),OP=new RegExp('[+*/%^-]');
function calc(v){if(!OK.test(v)||!OP.test(v.slice(1)))return'';try{const r=Function('"use strict";return('+v.split('^').join('**')+')')();return Number.isFinite(r)?String(+r.toPrecision(12)):''}catch{return''}}
q.addEventListener('focus',()=>{if(!q.value&&rec.length)show(rec,1)});

/* favorites + most used sites */
const sites=document.getElementById('sites');let S={},FL=[];try{S=JSON.parse(localStorage.snS||'{}')}catch{}
const hostOf=u=>{try{const h=new URL(/^https?:/i.test(u)?u:'https://'+u).hostname;return h.startsWith('www.')?h.slice(4):h}catch{return''}};
const sv=()=>{try{localStorage.snS=JSON.stringify(S)}catch{}};
const mk=h=>S[h]||(S[h]={u:'https://'+h+'/',l:h,n:0,p:0,x:0});
[['Wikipedia','https://en.wikipedia.org/'],['Hacker News','https://news.ycombinator.com/'],['Reddit','https://old.reddit.com/'],['GitHub','https://github.com/'],['MDN','https://developer.mozilla.org/']].forEach(([l,u])=>{const h=hostOf(u);if(!S[h])S[h]={u,l,n:0,p:0,x:0}});
const addBtn=document.createElement('button');addBtn.type='button';addBtn.className='chip add';addBtn.textContent='+ Add site';
addBtn.onclick=()=>{const inp=document.createElement('input');inp.className='chip addin';inp.placeholder='example.com';inp.setAttribute('aria-label','Site address');addBtn.replaceWith(inp);inp.focus();
const done=ok=>{if(ok){const h=hostOf(inp.value);if(h&&h.includes('.')){const s=mk(h);s.p=1;s.x=0;sv()}}render()};
inp.onkeydown=e=>{if(e.key==='Enter')done(1);if(e.key==='Escape')done(0)};inp.onblur=()=>done(0)};
function render(){FL=Object.entries(S).filter(e=>!e[1].x).sort((a,b)=>b[1].p-a[1].p||b[1].n-a[1].n).slice(0,10);
sites.replaceChildren(...FL.map(([h,s])=>{const w=document.createElement('span');w.className='chip';
const a=document.createElement('a');a.href=s.u;a.dataset.h=h;
const im=document.createElement('img');im.alt='';im.width=im.height=20;im.src='https://icons.duckduckgo.com/ip3/'+h+'.ico';im.onerror=()=>{const d=document.createElement('b');d.textContent=h[0].toUpperCase();im.replaceWith(d)};
a.append(im,s.l);
const r=document.createElement('button');r.type='button';r.className='rm';r.title='Remove';r.setAttribute('aria-label','Remove '+s.l);r.textContent='×';r.onclick=()=>{s.x=1;s.p=0;sv();render()};
w.append(a,r);return w}),addBtn)}
render();
sites.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.dataset.h){e.preventDefault();mk(a.dataset.h).n++;sv();openSite(a.href)}});
f.addEventListener('submit',()=>{const v=q.value.trim();if(!v)return;rec=[v,...rec.filter(x=>x!==v)].slice(0,6);try{localStorage.snR=JSON.stringify(rec)}catch{}
const h=hostOf(v);if(v[0]!=='!'&&!v.includes(' ')&&h.includes('.')){const s=mk(h);s.n++;s.x=0;sv()}});
addEventListener('keydown',e=>{if(e.altKey&&arc.hidden&&e.code.startsWith('Digit')){const s=FL[+e.code.slice(5)-1];if(s){e.preventDefault();openSite(s[1].u)}}});


/* ===== Ultraviolet (keeps the standard Ultraviolet-App hooks) ===== */
const uvf=document.getElementById('uv-frame'),view=document.getElementById('view'),vh=document.getElementById('vh'),searchEngine=document.getElementById('uv-search-engine'),errEl=document.getElementById('uv-error'),errCode=document.getElementById('uv-error-code');
const BANGS={w:'https://en.wikipedia.org/w/index.php?search=',yt:'https://www.youtube.com/results?search_query=',gh:'https://github.com/search?q=',r:'https://old.reddit.com/search?q=',mdn:'https://developer.mozilla.org/en-US/search?q=',so:'https://stackoverflow.com/search?q=',maps:'https://www.openstreetmap.org/search?query=',a:'https://www.amazon.com/s?k='};
let conn;
async function transport(){if(!window.BareMux)return;conn=conn||new BareMux.BareMuxConnection('/baremux/worker.js');const wisp=(location.protocol==='https:'?'wss':'ws')+'://'+location.host+'/wisp/';if((await conn.getTransport())!=='/epoxy/index.mjs')await conn.setTransport('/epoxy/index.mjs',[{wisp}])}
function pick(v){const m=/^!(\w+)\s+(.+)$/.exec(v),b=m&&BANGS[m[1].toLowerCase()];if(b)return b+encodeURIComponent(m[2]);if(typeof search==='function')return search(v,searchEngine.value);try{return new URL(v).href}catch{}if(!v.includes(' ')&&v.includes('.'))return 'https://'+v;return searchEngine.value.replace('%s',encodeURIComponent(v))}
function fail(m,e){errEl.textContent=m;errCode.textContent=String(e)}
async function openSite(url){errEl.textContent='';errCode.textContent='';
try{await registerSW()}catch(e){return fail('Failed to register service worker.',e)}
try{await transport()}catch(e){return fail('Could not start the proxy connection.',e)}
uvf.src=__uv$config.prefix+__uv$config.encodeUrl(url);vh.textContent=hostOf(url);view.hidden=false;show([]);q.blur()}
function closeView(){view.hidden=true;uvf.src='about:blank';vh.textContent=''}
f.addEventListener('submit',e=>{e.preventDefault();const v=q.value.trim();if(v)openSite(pick(v))});
document.getElementById('vx').onclick=closeView;
document.getElementById('vr').onclick=()=>{try{uvf.contentWindow.location.reload()}catch{uvf.src=uvf.src}};
uvf.addEventListener('load',()=>{try{const p=uvf.contentWindow.location.pathname;if(p.startsWith(__uv$config.prefix))vh.textContent=hostOf(__uv$config.decodeUrl(p.slice(__uv$config.prefix.length)))}catch{}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!view.hidden&&arc.hidden)closeView()});

window.__snow=1;
