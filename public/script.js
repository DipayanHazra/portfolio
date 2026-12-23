const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
const list='<ul>'+['HTML & CSS','JavaScript','Frontend','Backend','APIs'].map(t=>`<li>✳ ${t.replace('&','&amp;')}</li>`).join('').repeat(matchMedia('(prefers-reduced-motion: reduce)').matches?1:4)+'</ul>';
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))));
function initPage(){
if($('.track'))$('.track').innerHTML=list+list.replace('<ul>','<ul aria-hidden="true">');
document.querySelectorAll('.r').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el);el.addEventListener('transitionend',()=>el.style.transitionDelay='0s',{once:true})});
if($('#form'))$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText('dipayan2023@outlook.com');e.target.textContent='Copied ✓'}catch{$('#status').textContent='dipayan2023@outlook.com'}};
if($('#form'))$('#form').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),st=$('#status');if(d.website)return;
const link='mailto:dipayan2023@outlook.com?subject='+encodeURIComponent('Portfolio message from '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+'\n'+d.email);
const a=document.createElement('a');a.className='u';a.href=link;a.textContent='Open it here ↗';st.replaceChildren('Opening your email app. Press Send there. Nothing happened? ',a);location.href=link};
if($('#repos'))fetch('/api/repos').then(r=>r.json()).then(a=>{if(!a.length)return;$('#repos').replaceChildren(...a.map(x=>{const c=document.createElement('a');c.className='glass card';c.href=x.url;c.target='_blank';c.rel='noopener';
c.innerHTML='<div class="top"><svg class="ico"><use href="#gh"/></svg><svg class="arr"><use href="#a"/></svg></div><h3></h3><p></p>';c.querySelector('h3').textContent=x.name;c.querySelector('p').textContent=[x.about,x.lang].filter(Boolean).join(' · ')||'View repository';return c}))}).catch(()=>{});
}
initPage();
const menu=$('#menu'),nav=$('#nav'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
addEventListener('click',e=>{if(!e.target.closest('header'))setMenu(false)});addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const v=$('video');v.muted=true;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.autoplay=false;v.pause()}
const tip=$('#tip');$('#coffee').onclick=()=>tip.showModal();$('#tip-x').onclick=()=>tip.close();
tip.onclick=e=>{const r=tip.getBoundingClientRect();if(e.target===tip&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))tip.close()};
// Elastic overscroll (iPhones already bounce natively)
if(!CSS.supports('-webkit-touch-callout','none')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let off=0,timer,y0=0;
  const move=(v,spring)=>{off=Math.max(-90,Math.min(90,v));document.querySelectorAll('body>main,body>.marquee,body>footer').forEach(el=>{el.style.transition=spring?'translate .6s cubic-bezier(.34,1.56,.64,1)':'none';el.style.translate='0 '+off+'px'})};
  const atEdge=d=>d<0?scrollY<=0:d>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-1;
  addEventListener('wheel',e=>{if(tip.open||e.ctrlKey||!atEdge(e.deltaY))return;move(off-e.deltaY*.25*(1-Math.abs(off)/100));clearTimeout(timer);timer=setTimeout(()=>move(0,true),120)},{passive:true});
  addEventListener('touchstart',e=>y0=e.touches[0].clientY,{passive:true});
  addEventListener('touchmove',e=>{const y=e.touches[0].clientY,d=y-y0;if(!tip.open&&atEdge(-d))move(d*.3);else{y0=y;if(off)move(0)}},{passive:true});
  ['touchend','touchcancel'].forEach(t=>addEventListener(t,()=>{if(off)move(0,true)}));
  document.documentElement.style.overscrollBehaviorY=document.body.style.overscrollBehaviorY='none';
}
// Swap pages in place so the background video never restarts
const PAGES=/(\/|\/(index|about|quote)(\.html)?)$/;
let here=location.pathname,visit=0;
const SK={"home": "<main class=\"skmain\" aria-busy=\"true\"><div class=\"skw skc\"><div class=\"skh\"><div class=\"sk \" style=\"width:min(5.6em,100%);height:var(--h)\"></div><div class=\"sk \" style=\"width:2em;height:var(--h);margin-left:.6em\"></div></div><div class=\"sk \" style=\"width:min(20rem,85%);height:18px;margin:8px 0 14px\"></div><div class=\"skr\"><div class=\"sk skp\" style=\"width:132px;height:48px\"></div><div class=\"sk skp\" style=\"width:118px;height:48px\"></div></div></div></main>", "about": "<main class=\"skmain\" aria-busy=\"true\"><div class=\"skw skt\"><div class=\"skh\"><div class=\"sk \" style=\"width:2em;height:var(--h)\"></div><div class=\"sk \" style=\"width:2.4em;height:var(--h);margin-left:.6em\"></div></div><div class=\"sk skbox\" style=\"height:auto;padding:1.6rem;display:grid;gap:14px;border-radius:22px\"><div class=\"sk \" style=\"width:60%;height:14px;margin:0\"></div><div class=\"sk \" style=\"width:100%;height:14px;margin:0\"></div><div class=\"sk \" style=\"width:90%;height:14px;margin:0\"></div><div class=\"sk \" style=\"width:95%;height:14px;margin:0\"></div><div class=\"sk \" style=\"width:70%;height:14px;margin:0\"></div></div><div class=\"sk \" style=\"height:52px;border-radius:0;margin-top:1.5rem\"></div></div></main>", "quote": "<main class=\"skmain\" aria-busy=\"true\"><div class=\"skw skt\"><div class=\"skh\"><div class=\"sk \" style=\"width:2.1em;height:var(--h)\"></div><div class=\"sk \" style=\"width:2.2em;height:var(--h);margin-left:.6em\"></div></div><div class=\"sk \" style=\"width:min(19rem,80%);height:18px;margin:0\"></div><div class=\"skg\"><div class=\"sk \" style=\"height:170px;border-radius:22px\"></div><div class=\"sk \" style=\"height:170px;border-radius:22px\"></div></div><div class=\"sk \" style=\"height:380px;border-radius:22px\"></div></div></main>"};
async function go(url,push){
  const id=++visit;setMenu(false);
  // placeholder only if the next page is slow to arrive
  const wait=setTimeout(()=>{document.querySelectorAll('body>main,body>.marquee').forEach(el=>el.remove());$('body>footer').insertAdjacentHTML('beforebegin',SK[/about/.test(url)?'about':/quote/.test(url)?'quote':'home']);scrollTo({top:0,behavior:'instant'})},150);
  try{
    const r=await fetch(url);if(!r.ok)throw 0;
    const doc=new DOMParser().parseFromString(await r.text(),'text/html');
    if(id!==visit)return;clearTimeout(wait);
    const next=doc.querySelectorAll('body>main,body>.marquee');if(!next.length)throw 0;
    document.querySelectorAll('body>main,body>.marquee').forEach(el=>el.remove());
    $('body>footer').before(...next);
    document.body.className=doc.body.className;nav.innerHTML=doc.querySelector('#nav').innerHTML;
    if(push)try{history.pushState(null,'',r.url)}catch{}
    here=location.pathname;setMenu(false);scrollTo({top:0,behavior:'instant'});initPage();
  }catch{if(id===visit){clearTimeout(wait);location.href=url}}
}
addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||a.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(a.getAttribute('href')[0]==='#'||a.origin!==location.origin||!PAGES.test(a.pathname))return;
  e.preventDefault();go(a.href,true);
});
addEventListener('popstate',()=>{if(location.pathname!==here)go(location.href,false)});
// hide the first-load skeleton once fonts are ready (0.5s at most)
Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,500))]).then(()=>$('#skel').classList.add('done'));
