/* Shared behaviour for every page: nav, footer, theme, smooth scroll, reveals. */
{
const ICON = {
  arrow:'<svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.3" stroke="currentColor" stroke-width="1.4"/><path d="M8.9 12.9 11.8 10 8.9 7.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  sun:'<svg class="sun" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  moon:'<svg class="moon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  li:'<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M18.5 0h-17C.7 0 0 .6 0 1.4v17.2c0 .8.7 1.4 1.5 1.4h17c.8 0 1.5-.6 1.5-1.4V1.4C20 .6 19.3 0 18.5 0ZM5.9 17H3V7.5h2.9V17ZM4.4 6.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM17 17h-2.9v-4.6c0-1.1 0-2.5-1.6-2.5-1.5 0-1.8 1.2-1.8 2.5V17H7.8V7.5h2.8v1.3h.1c.4-.8 1.4-1.5 2.8-1.5 3 0 3.6 2 3.6 4.5V17Z"/></svg>'
};
const LOGO = '<span class="logo" aria-hidden="true"></span>';
const PAGES=[['index.html','Home'],['work.html','Work'],['about.html','About']];
const CV='https://drive.google.com/file/d/17ebJ9KLwXrJ6Q3vwM5GMFknH8AgBw84c/view?usp=drivesdk';
const MAIL='thechidinmasamson@gmail.com', LI='https://www.linkedin.com/in/chidinma-samson-a31a89135/';
const page=document.body.dataset.page||'';
const here=p=>(page==='home'&&p==='index.html')||(page==='work'&&p==='work.html')||(page==='about'&&p==='about.html');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
window.CS={ICON,LOGO,MAIL,reduce,fine};
document.querySelectorAll('.ic-arrow').forEach(e=>e.outerHTML=ICON.arrow);

/* Nav */
const navEl=document.querySelector('[data-nav]');
if(navEl){
  navEl.className='nav wrap';
  navEl.innerHTML=`<div class="nav-in">
    <a class="brand" href="index.html" aria-label="Chidinma Samson, home">${LOGO}<span class="bt">CHIDINMA SAMSON</span></a>
    <nav class="nav-links" aria-label="Main">
      ${PAGES.slice(1).map(([h,t])=>`<a class="nl" href="${h}"${here(h)?' aria-current="page"':''}>${t}</a>`).join('')}
      <a class="nl" href="${CV}" target="_blank" rel="noopener">Resume</a>
      <span class="pill ok status">Available now · open to remote roles</span>
      <button class="icon-btn theme-btn" type="button" aria-label="Switch colour theme">${ICON.sun}${ICON.moon}</button>
      <a class="btn" href="mailto:${MAIL}">Contact</a>
    </nav>
    <div class="nav-tools"><button class="icon-btn theme-btn" type="button" aria-label="Switch colour theme">${ICON.sun}${ICON.moon}</button><button class="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false">${ICON.menu}</button></div>
  </div>`;
  const sheet=document.createElement('div');sheet.className='sheet';sheet.innerHTML=`<div class="sheet-in" role="dialog" aria-label="Menu">
    <div class="row"><span class="pill ok">Available now</span><button class="icon-btn" type="button" aria-label="Close menu">${ICON.close}</button></div>
    ${PAGES.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="${CV}" target="_blank" rel="noopener">Resume</a><a href="mailto:${MAIL}" style="color:var(--accent)">Contact · ${MAIL}</a></div>`;
  document.body.appendChild(sheet);
  const mb=navEl.querySelector('.menu-btn');
  const setMenu=o=>{sheet.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);if(o&&window.gsap&&!reduce)gsap.fromTo(sheet.querySelector('.sheet-in'),{y:-12,opacity:0,scale:.98},{y:0,opacity:1,scale:1,duration:.35,ease:'expo.out'});};
  mb.addEventListener('click',()=>setMenu(true));
  sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('[aria-label="Close menu"]'))setMenu(false);});
  addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
}

/* Theme: dark by default, remembered per browser, circular reveal where supported */
document.querySelectorAll('.theme-btn').forEach(b=>b.addEventListener('click',e=>{
  const next=document.documentElement.dataset.theme==='light'?'dark':'light';
  const apply=()=>{document.documentElement.dataset.theme=next;try{localStorage.setItem('cs-theme',next)}catch(_){}};
  if(!document.startViewTransition||reduce){apply();return;}
  const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(apply).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:600,easing:'cubic-bezier(.77,0,.175,1)',pseudoElement:'::view-transition-new(root)'}));
}));

/* Footer: CTA, mini game, links */
const footEl=document.querySelector('[data-footer]');
if(footEl){
  footEl.className='wrap';
  footEl.innerHTML=`<div class="cta" data-reveal>
    <div class="glow"></div>
    <div class="cta-copy">
      <p class="eyebrow" style="color:var(--accent)">Have a product challenge?</p>
      <h2 data-split>Let’s build something people <em>actually enjoy using.</em></h2>
      <p>Available now for remote Product Design and Product Lead roles. Tell me what you are trying to make easier.</p>
      <div class="cta-row"><a class="btn" href="mailto:${MAIL}">Get in touch</a><a class="btn ghost" href="${LI}" target="_blank" rel="noopener">${ICON.li} Connect on LinkedIn</a></div>
      <div class="email-chip"><span>${MAIL}</span><button class="copy" type="button">Copy</button></div>
    </div>
    <div class="mini" aria-label="A tiny whack-a-bug game">
      <b>Before you email me,<br><em>whack a bug.</em></b>
      <div class="board">${['Jargon','Dead end','Tiny tap'].map(l=>`<button class="hole" type="button" aria-label="Whack the ${l} bug"><span class="lab">${l}</span><img class="mole" src="assets/mole.png" alt=""></button>`).join('')}</div>
      <div class="score"><span>YOU <span class="you">00</span>&nbsp;&nbsp;&nbsp; BUGS <span class="bugs">00</span></span><i>Tap the mole</i></div>
    </div>
  </div>
  <footer class="foot"><div class="l">${LOGO}<span>© 2026 Chidinma Samson · Designed with intention.</span></div><nav aria-label="Footer"><a href="work.html">Work</a><a href="about.html">About</a><a href="${CV}" target="_blank" rel="noopener">Resume</a></nav></footer>`;
  const copy=footEl.querySelector('.copy');
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(MAIL);copy.textContent='Copied';}catch(_){copy.textContent='Select it';}setTimeout(()=>copy.textContent='Copy',1600);});
  // Mini game: one mole at a time, unhurried
  const holes=[...footEl.querySelectorAll('.hole')],you=footEl.querySelector('.you'),bugs=footEl.querySelector('.bugs');let hit=0,popped=0,cur=-1,timer;
  const pad=n=>String(n).padStart(2,'0');
  const pop=()=>{holes.forEach(h=>h.classList.remove('up','hit'));let n;do{n=Math.floor(Math.random()*3)}while(n===cur);cur=n;holes[n].classList.add('up');popped++;bugs.textContent=pad(popped);timer=setTimeout(pop,1500+Math.random()*700);};
  holes.forEach(h=>h.addEventListener('click',()=>{if(!h.classList.contains('up'))return;h.classList.replace('up','hit');hit++;you.textContent=pad(hit);clearTimeout(timer);timer=setTimeout(pop,650);}));
  new IntersectionObserver(es=>es.forEach(e=>{clearTimeout(timer);if(e.isIntersecting&&!reduce)timer=setTimeout(pop,600);}),{threshold:.4}).observe(footEl.querySelector('.mini'));
  if(fine){const cta=footEl.querySelector('.cta'),g=cta.querySelector('.glow');cta.addEventListener('pointermove',e=>{const r=cta.getBoundingClientRect();window.gsap&&gsap.to(g,{x:(e.clientX-r.left)-r.width+280,y:(e.clientY-r.top)+40,duration:1.4,ease:'power3.out',overwrite:'auto'});});}
}

/* Smooth scroll + scroll-linked motion */
let lenis=null;
if(window.gsap){
  gsap.registerPlugin(ScrollTrigger);
  if(window.SplitText)gsap.registerPlugin(SplitText);
  if(window.Lenis&&!reduce){
    lenis=new Lenis({duration:1.05,easing:t=>1-Math.pow(1-t,4),smoothWheel:true});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();lenis.scrollTo(t,{offset:-100});}});
  }
  window.CS.lenis=lenis;
  // Hide nav when reading down, bring it back on any scroll up
  const nav=document.querySelector('.nav');let lastY=0;
  if(nav)ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{const y=s.scroll();nav.classList.toggle('is-hidden',y>lastY&&y>240);lastY=y;}});
}
const reveal=()=>{
  if(!window.gsap||reduce){document.querySelectorAll('[data-reveal]').forEach(el=>{el.style.opacity=1;el.style.transform='none'});return;}
  // Headlines: lines rise out of a mask
  document.querySelectorAll('[data-split]').forEach(h=>{
    if(!window.SplitText)return;
    const s=SplitText.create(h,{type:'lines',mask:'lines',linesClass:'split-line'});
    gsap.from(s.lines,{yPercent:105,duration:1,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:h,start:'top 88%',once:true}});
  });
  // Blocks: fade up in small groups
  ScrollTrigger.batch('[data-reveal]',{start:'top 90%',once:true,onEnter:els=>gsap.to(els,{opacity:1,y:0,duration:.9,ease:'expo.out',stagger:.07,overwrite:true})});
  // Numbers count up once
  document.querySelectorAll('[data-count]').forEach(el=>{
    const end=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',o={v:0};
    ScrollTrigger.create({trigger:el,start:'top 95%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:1.6,ease:'power3.out',onUpdate:()=>el.textContent=pre+Math.round(o.v)+suf})});
  });
  // Gentle parallax on screens inside frames
  document.querySelectorAll('[data-parallax]').forEach(el=>gsap.fromTo(el,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.6}}));
};
window.CS.reveal=reveal;
document.documentElement.classList.add('js');
if(!document.body.dataset.deferReveal)(document.fonts?document.fonts.ready:Promise.resolve()).then(reveal);
}
