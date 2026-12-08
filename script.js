/* ===== Loader ===== */
addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('off'),500));
/* ===== Theme toggle (remembered) ===== */
const root=document.documentElement,tb=document.getElementById('theme');
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
tb.onclick=()=>{const d=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=d;tb.textContent=d==='dark'?'☀':'☾';try{localStorage.setItem('theme',d)}catch(e){}};
/* ===== Typing animation ===== */
const words=['Neurorehabilitation Specialist','Physiotherapy Academician','Researcher & Educator','Stroke & Pediatric Neuro-Rehab'];
const ty=document.getElementById('type');let w=0,c=0,del=false;
(function tick(){const s=words[w];ty.textContent=s.slice(0,c);if(!del&&c++===s.length){del=true;return setTimeout(tick,1400)}
if(del&&--c<0){del=false;c=0;w=(w+1)%words.length}setTimeout(tick,del?35:70)})();
/* ===== Scroll progress, back-to-top, active nav ===== */
const bar=document.getElementById('bar'),top_=document.getElementById('top'),links=[...document.querySelectorAll('nav li a')];
addEventListener('scroll',()=>{const h=root.scrollHeight-innerHeight;bar.style.width=(scrollY/h*100)+'%';top_.classList.toggle('on',scrollY>600)},{passive:true});
top_.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>secObs.observe(s));
/* ===== Reveal, counters, skill bars ===== */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');
t.querySelectorAll('[data-n]').forEach(n=>{const to=+n.dataset.n;let i=0;const st=setInterval(()=>{i+=Math.max(1,to/40);if(i>=to){i=to;clearInterval(st)}n.textContent=Math.round(i)},30)});
t.querySelectorAll('.meter i').forEach(m=>m.style.width=m.dataset.w+'%');rv.unobserve(t)}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>rv.observe(el));
/* ===== Ripple ===== */
document.querySelectorAll('.btn').forEach(b=>b.addEventListener('click',e=>{const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),d=document.createElement('span');
d.className='rip';d.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.append(d);setTimeout(()=>d.remove(),600)}));
/* ===== Lightbox ===== */
const lb=document.getElementById('lb');document.querySelectorAll('.gal img').forEach(i=>i.onclick=()=>{lb.firstElementChild.src=i.src;lb.classList.add('on')});
lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
/* ===== Contact form: opens the visitor's email app (no server needed) ===== */
document.getElementById('cf').onsubmit=e=>{e.preventDefault();const f=e.target;
location.href=`mailto:joyal.tejpal25384@paruluniversity.ac.in?subject=${encodeURIComponent('Message from '+f.n.value)}&body=${encodeURIComponent(f.m.value+'\n\n'+f.e.value)}`};
document.getElementById('yr').textContent=new Date().getFullYear();
