const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const theme=t=>{document.documentElement.dataset.theme=t;store.set('theme',t)};
theme(store.get('theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#mode').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\u200c/g,' ');
const cards=$$('article'),index=cards.map(c=>norm(c.textContent)),done=new Set(store.get('done',[]));let level='all';
function filter(){const q=norm($('#q').value.trim());let n=0;
 cards.forEach((c,k)=>{const ok=(level==='all'||(level==='todo'?!done.has(c.id):c.dataset.level===level))&&index[k].includes(q);c.hidden=!ok;n+=ok});
 const active=q||level!=='all';$$('.intro,.sub').forEach(e=>e.hidden=!!active);
 $$('.chapter').forEach(s=>s.hidden=!!active&&!s.querySelector('article:not([hidden])'));
 $('#count').textContent=n?`${n.toLocaleString('fa')} کارت، ${done.size.toLocaleString('fa')} مرورشده`:'نتیجه‌ای نیست؛ عبارت یا فیلتر را تغییر دهید'}
$('#q').oninput=()=>{filter();$('main').scrollIntoView()};
$$('[data-f]').forEach(b=>b.onclick=()=>{level=b.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));filter();$('main').scrollIntoView()});
cards.forEach(c=>{const box=c.querySelector('input');box.checked=done.has(c.id);c.classList.toggle('done',box.checked);
 box.onchange=()=>{done[box.checked?'add':'delete'](c.id);c.classList.toggle('done',box.checked);store.set('done',[...done]);filter()}});
function reveal(){const t=document.getElementById(location.hash.slice(1));if(t&&t.closest('[hidden]')){$('#q').value='';$('[data-f=all]').click();t.scrollIntoView()}}
addEventListener('hashchange',reveal);
$('#menu').onclick=e=>{e.stopPropagation();$('nav').classList.toggle('open')};document.addEventListener('click',()=>$('nav').classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==$('#q')){e.preventDefault();$('#q').focus()}if(e.key==='Escape')$('nav').classList.remove('open')});
addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.width=100*scrollY/(h.scrollHeight-innerHeight)+'%';$('#top').style.display=scrollY>600?'block':'none';
 const cur=$$('.chapter:not([hidden])').filter(s=>s.getBoundingClientRect().top<200).pop();$$('nav a').forEach(a=>a.classList.toggle('on',!!cur&&a.hash==='#'+cur.id))},{passive:true});
$('#top').onclick=()=>scrollTo(0,0);filter();
// K-Means demo
const cv=$('canvas'),g=cv.getContext('2d'),col=['#0f9d8a','#e8960c','#d6466f'];let P=[],M=[],timer;
const rnd=(a,s)=>a+(Math.random()-.5)*s;
const near=p=>M.reduce((b,m,j)=>Math.hypot(p.x-m.x,p.y-m.y)<Math.hypot(p.x-M[b].x,p.y-M[b].y)?j:b,0);
function draw(){g.clearRect(0,0,640,480);P.forEach(p=>{g.fillStyle=col[near(p)];g.beginPath();g.arc(p.x,p.y,7,0,7);g.fill()});
 M.forEach((m,j)=>{g.fillStyle=col[j];g.strokeStyle='#888';g.lineWidth=4;g.beginPath();g.rect(m.x-12,m.y-12,24,24);g.fill();g.stroke()})}
function run(){clearInterval(timer);timer=setInterval(()=>{let moved=0;M=M.map((m,j)=>{const c=P.filter(p=>near(p)===j);if(!c.length)return m;
 const x=c.reduce((s,p)=>s+p.x,0)/c.length,y=c.reduce((s,p)=>s+p.y,0)/c.length;moved+=Math.hypot(x-m.x,y-m.y);return{x,y}});draw();if(moved<1)clearInterval(timer)},450)}
function reset(){P=[[170,140],[470,160],[320,350]].flatMap(([x,y])=>Array.from({length:28},()=>({x:rnd(x,160),y:rnd(y,140)})));
 M=col.map(()=>({x:rnd(320,560),y:rnd(240,400)}));draw();run()}
cv.onclick=e=>{const r=cv.getBoundingClientRect();P.push({x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*480/r.height});draw();run()};
$('#again').onclick=reset;reset();

// PWA
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js');
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
if(matchMedia('(display-mode: standalone)').matches)$('#install').hidden=true;
$('#install').onclick=()=>ask?ask.prompt():alert('در iPhone: در Safari دکمه‌ی Share و سپس Add to Home Screen را بزنید.\nدر سایر دستگاه‌ها: از منوی مرورگر گزینه‌ی «نصب برنامه» یا «افزودن به صفحه اصلی» را انتخاب کنید.');
addEventListener('appinstalled',()=>$('#install').hidden=true);
