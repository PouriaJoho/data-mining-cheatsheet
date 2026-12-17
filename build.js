// اجرا: node build.js  →  index.html
const fs=require('fs'),{marked}=require('marked'),katex=require('katex');
const TG='https://t.me/BioMedical_Informatics_Academy';
const star='<div class="star"><b>DimDate</b><b>↓</b><b>DimProduct</b><b>→</b><b class="f">FactSales</b><b>←</b><b>DimCustomer</b><b>↑</b><b>DimStore</b></div>';
const md=fs.readFileSync('content.md','utf8').replace(/```mermaid[\s\S]*?```/,star).replace(/^---$/gm,'');
function html(src){const math=[];
 src=src.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g,(_,d,i)=>`@@${math.push(katex.renderToString(d||i,{displayMode:!!d,throwOnError:false}))-1}@@`);
 return marked.parse(src).replace(/<table>/g,'<div class="tbl"><table>').replace(/<\/table>/g,'</table></div>').replace(/@@(\d+)@@/g,(_,n)=>math[n])}
const chapters=[];let n=0;
for(const part of md.split(/^## /m).slice(1)){
 const nl=part.indexOf('\n'),title=part.slice(0,nl).trim(),[intro,...cards]=part.slice(nl).split(/^### /m);
 const sub=/^۲\./.test(title);if(!sub)chapters.push({title,body:''});const ch=chapters.at(-1);
 if(sub)ch.body+=`<h2 class="sub">${title}</h2>`;
 if(intro.trim())ch.body+=`<div class="intro">${html(intro)}</div>`;
 for(const c of cards){const k=c.indexOf('\n');let h=c.slice(0,k);
  const lv=(h.match(/`\[(ضروری|مهم|تکمیلی)\]`/)||[])[1];h=h.replace(/`\[.*?\]`/,'').trim();
  const m=h.match(/^([EFT]-?\d+b?) —|— (F-\d+[a-z]?)$/),id=m?m[1]||m[2]:'c'+(++n),cls={'ضروری':'e','مهم':'i','تکمیلی':'a'}[lv];
  ch.body+=`<article id="${id}" data-level="${cls||''}"${h.startsWith('نکات کلیدی')?' class="key"':''}><div class="head"><h3><bdi>${h}</bdi></h3>${lv?`<span class="tag ${cls}">${lv}</span>`:''}<label><input type="checkbox"> مرور شد</label></div>${html(c.slice(k))}</article>`}}
let main=chapters.map((c,i)=>`<section class="chapter" id="s${i}"><h2>${c.title}</h2>${c.body}</section>`).join('');
const ids=new Set([...main.matchAll(/article id="([EFT][^"]+)"/g)].map(m=>m[1]));let skip=0,td=0;
main=main.split(/(<[^>]+>)/).map(t=>{if(t[0]==='<'){if(/^<(h3|math|pre)\b/.test(t))skip++;if(/^<\/(h3|math|pre)>/.test(t))skip--;if(/^<td/.test(t))td=1;if(t==='</td>')td=0;return t}
 return skip?t:t.replace(/\b([EF]-\d+[a-z]?|T\d+)\b/g,x=>{const id=ids.has(x)?x:x.replace(/[a-z]$/,'');return ids.has(id)&&!(td&&x[0]==='T')?`<a href="#${id}">${x}</a>`:x})}).join('');
const nav=chapters.map((c,i)=>`<a href="#s${i}">${c.title.replace(/ \(.*\)/,'')}</a>`).join('')+'<a href="#channel">کانال آموزشی</a>';
fs.writeFileSync('index.html',`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>برگه تقلب تعاملی داده‌کاوی و انبار داده</title><meta name="description" content="مرور سریع داده‌کاوی و انبار داده به فارسی: مفاهیم، فرمول‌ها، جدول‌های مقایسه و مثال‌های حل‌شده.">
<link rel="stylesheet" href="vendor/vendor.css"><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#1b1f4b"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-180.png"><meta property="og:title" content="برگه تقلب تعاملی داده‌کاوی"><meta property="og:description" content="مفاهیم، فرمول‌ها و مثال‌های حل‌شده به فارسی">
<style>${fs.readFileSync('src/style.css','utf8')}</style></head><body>
<header><div class="bar"><button class="btn" id="menu" aria-label="فهرست">☰</button><input id="q" type="search" placeholder="جست‌وجو: آنتروپی، Apriori، SCD …" aria-label="جست‌وجو"><button class="btn" id="mode" aria-label="تغییر پوسته">◐</button><a class="btn tg" href="${TG}" target="_blank" rel="noopener">کانال تلگرام</a></div>
<div class="chips">${[['all','همه'],['e','ضروری'],['i','مهم'],['a','تکمیلی'],['todo','مرورنشده']].map(([k,v])=>`<button data-f="${k}" aria-pressed="${k==='all'}">${v}</button>`).join('')}<span id="count" aria-live="polite"></span></div><div id="prog"></div></header>
<div class="hero"><div><h1>داده‌کاوی و انبار داده، در یک برگه‌ی تعاملی</h1><p>مفاهیم، فرمول‌ها، مقایسه‌ها و مثال‌های حل‌شده برای مرور پیش از امتحان. جست‌وجو کنید، سطح اهمیت را برگزینید و پیشرفت خود را علامت بزنید.</p><a class="cta" href="#s0">شروع مرور</a><button class="btn" id="install">نصب روی دستگاه</button> <a href="${TG}" target="_blank" rel="noopener">آکادمی انفورماتیک پزشکی</a></div>
<figure><canvas width="640" height="480" aria-label="نمایش تعاملی K-Means"></canvas><figcaption>K-Means زنده: برای افزودن نقطه کلیک کنید. <button class="btn" id="again">داده‌ی تازه</button></figcaption></figure></div>
<div class="layout"><nav aria-label="فصل‌ها">${nav}</nav><main>${main}
<section class="channel" id="channel"><h2>آکادمی انفورماتیک پزشکی</h2><p><bdi>Medical Informatics Academy</bdi><br>کانال آموزشی ما در تلگرام. برای همراهی با ما عضو شوید.</p><a class="cta" href="${TG}" target="_blank" rel="noopener">عضویت در کانال تلگرام</a></section></main></div>
<footer>تهیه‌شده توسط <a href="${TG}">Medical Informatics Academy</a></footer><button class="btn" id="top">بازگشت به بالا</button>
<script>${fs.readFileSync('src/app.js','utf8')}</script></body></html>`);
console.log(chapters.length,'chapters',(main.match(/<article/g)||[]).length,'cards',(main.match(/katex-error/g)||[]).length,'math errors')

const list=['./','index.html','manifest.webmanifest',...['vendor','vendor/fonts','icons'].flatMap(d=>fs.readdirSync(d).filter(f=>/\.(css|woff2|png)$/.test(f)).map(f=>d+'/'+f))];
const ver=require('crypto').createHash('md5').update(fs.readFileSync('index.html')).update(fs.readFileSync('vendor/vendor.css')).digest('hex').slice(0,8);
fs.writeFileSync('sw.js',`const V='dm-${ver}',FILES=${JSON.stringify(list)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dm-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(r.mode==='navigate'?fetch(r).catch(()=>caches.match('index.html')):caches.match(r).then(h=>h||fetch(r)))});
`);
