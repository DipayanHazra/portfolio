const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
const list='<ul>'+['HTML & CSS','JavaScript','Frontend','Backend','APIs','Made in India'].map(t=>`<li>✳ ${t.replace('&','&amp;')}</li>`).join('').repeat(matchMedia('(prefers-reduced-motion: reduce)').matches?1:4)+'</ul>';
$('.track').innerHTML=list+list.replace('<ul>','<ul aria-hidden="true">');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))));
document.querySelectorAll('.r').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el);el.addEventListener('transitionend',()=>el.style.transitionDelay='0s',{once:true})});
const menu=$('#menu'),nav=$('#nav'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=()=>setMenu(false);
const v=$('video');v.muted=true;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.autoplay=false;v.pause()}
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText('dipayan2023@outlook.com');e.target.textContent='Copied ✓'}catch{$('#status').textContent='dipayan2023@outlook.com'}};
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),st=$('#status');st.textContent='Sending…';
try{const r=await fetch('/api/contact',{method:'POST',body:JSON.stringify(d)});const j=await r.json();if(!r.ok)throw j;f.reset();st.textContent='Thank you! Your message was saved.'}
catch(x){st.innerHTML='';st.append('Error: '+(x.error||'the server is not connected.')+' ');const a=document.createElement('a');a.className='u';a.href='mailto:dipayan2023@outlook.com?subject='+encodeURIComponent('Hello from '+d.name)+'&body='+encodeURIComponent(d.message);a.textContent='Send by email instead ↗';st.append(a)}};
fetch('/api/repos').then(r=>r.json()).then(a=>{if(!a.length)return;$('#repos').replaceChildren(...a.map(x=>{const c=document.createElement('a');c.className='glass card';c.href=x.url;c.target='_blank';c.rel='noopener';
c.innerHTML='<div class="top"><svg class="ico"><use href="#gh"/></svg><svg class="arr"><use href="#a"/></svg></div><h3></h3><p></p>';c.querySelector('h3').textContent=x.name;c.querySelector('p').textContent=[x.about,x.lang].filter(Boolean).join(' · ')||'View repository';return c}))}).catch(()=>{});
