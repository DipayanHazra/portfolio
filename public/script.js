const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
const list='<ul>'+['HTML & CSS','JavaScript','Frontend','Backend','APIs'].map(t=>`<li>✳ ${t.replace('&','&amp;')}</li>`).join('').repeat(matchMedia('(prefers-reduced-motion: reduce)').matches?1:4)+'</ul>';
if($('.track'))$('.track').innerHTML=list+list.replace('<ul>','<ul aria-hidden="true">');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))));
document.querySelectorAll('.r').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el);el.addEventListener('transitionend',()=>el.style.transitionDelay='0s',{once:true})});
const menu=$('#menu'),nav=$('#nav'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
addEventListener('click',e=>{if(!e.target.closest('header'))setMenu(false)});addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const v=$('video');v.muted=true;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.autoplay=false;v.pause()}
if($('#form'))$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText('dipayan2023@outlook.com');e.target.textContent='Copied ✓'}catch{$('#status').textContent='dipayan2023@outlook.com'}};
if($('#form'))$('#form').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),st=$('#status');if(d.website)return;
const link='mailto:dipayan2023@outlook.com?subject='+encodeURIComponent('Portfolio message from '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+'\n'+d.email);
const a=document.createElement('a');a.className='u';a.href=link;a.textContent='Open it here ↗';st.replaceChildren('Opening your email app. Press Send there. Nothing happened? ',a);location.href=link};
if($('#repos'))fetch('/api/repos').then(r=>r.json()).then(a=>{if(!a.length)return;$('#repos').replaceChildren(...a.map(x=>{const c=document.createElement('a');c.className='glass card';c.href=x.url;c.target='_blank';c.rel='noopener';
c.innerHTML='<div class="top"><svg class="ico"><use href="#gh"/></svg><svg class="arr"><use href="#a"/></svg></div><h3></h3><p></p>';c.querySelector('h3').textContent=x.name;c.querySelector('p').textContent=[x.about,x.lang].filter(Boolean).join(' · ')||'View repository';return c}))}).catch(()=>{});
