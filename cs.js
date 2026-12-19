/* Case study template: renders one entry of window.CASES and adds its motion. */
{
const {ICON,reduce,fine}=window.CS;
const key=document.body.dataset.case,C=window.CASES[key];
const root=document.getElementById('cs');
const strip=s=>s.replace(/\s+\d+\s*\/\s*\d+\s*$/,'');
const stage=(o,cls='')=>`<div class="stagebox ${cls}" style="aspect-ratio:${o.ar}">${o.s.map(([k,x,y,w,m])=>`<div class="scr${m?' mob':''}" style="left:${x}%;top:${y}%;width:${w}%"${m?' data-depth="1"':''}><img src="assets/cs/${k}.webp" alt="" loading="lazy" decoding="async"></div>`).join('')}</div>`;
const blocks={
  head:b=>`<div class="shead"><p class="ey" data-reveal>${b.eyebrow}</p><h2 data-split>${b.title}</h2>${b.lede?`<p data-reveal>${b.lede}</p>`:''}</div>`,
  quote:b=>`<blockquote class="quote" style="margin:0" data-reveal><q>${b.q}</q><small>${b.cap}</small></blockquote>`,
  cards:b=>`<div class="cardset">${b.title?`<h3 data-reveal>${b.title}</h3>`:''}<div class="cgrid">${b.items.map(([t,d])=>`<div class="cg" data-reveal><b>${t}</b><p>${d}</p></div>`).join('')}</div></div>`,
  callout:b=>`<div class="callout" data-reveal data-callout><span>${b.html}</span></div>`,
  stage:b=>`<figure class="stagefig" data-reveal>${stage(b)}<figcaption>${strip(b.cap)}</figcaption></figure>`,
  ba:b=>`<figure class="stagefig" data-reveal><div class="ba" data-ba><div class="b"><small>BEFORE</small><span>${b.before}</span></div><div class="a"><small>AFTER</small>${b.after}</div></div><figcaption>${b.cap}</figcaption></figure>`,
  tiles:b=>`<div class="tiles">${b.items.map(([n,t])=>`<div class="tile" data-reveal><b>${n}</b><p>${t}</p></div>`).join('')}</div>`
};
const N=window.CASES[C.next[0]];
root.innerHTML=`
<div class="crumbs"><a class="back" href="work.html">${ICON.arrow} All work</a><div class="crumb-r"><span>Work&nbsp; / &nbsp;${C.crumb}</span><a class="chip" href="#s1">${C.read}</a></div></div>
<header class="cs-hero" id="overview">
  <div class="meta" data-hero>${C.meta.map(m=>`<span>${m}</span>`).join('')}</div>
  <h1 class="cs-h1" id="h1">${C.h1}</h1>
  <p class="cs-lede" data-hero>${C.lede}</p>
  <div class="ccm">${C.ccm.map(([l,t],i)=>i<2?`<div data-hero><small>${l}</small><p>${t}</p></div>`:`<div data-hero><span class="big">${l}</span><p>${t}</p></div>`).join('')}</div>
  <div data-hero-stage>${stage(C.hero,'hero-stage')}</div>
  <div class="facts" data-reveal>${C.facts.map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div>
</header>
<div class="vidwrap" data-reveal><video src="assets/video/${C.video}" muted loop playsinline preload="metadata" aria-label="Walkthrough of the product screens"></video><span class="vid-label">WALKTHROUGH</span><button class="vid-btn" type="button"><i>▶</i><span>Play walkthrough</span></button></div>
<div class="cs-body">
  <nav class="toc" aria-label="On this page"><p>ON THIS PAGE</p><a href="#overview">Overview</a>${C.sections.map((s,i)=>`<a href="#s${i+1}">${i<5?`<span>0${i+1}</span>`:''}${s.toc}</a>`).join('')}<i class="ind"></i></nav>
  <div class="content">${C.sections.map((s,i)=>`<section class="sec" id="s${i+1}" style="padding:0">${s.b.map(b=>blocks[b.type](b)).join('')}</section>`).join('')}</div>
</div>
<div class="next"><a class="nx" href="${N.slug}" data-reveal><div><span class="ey">NEXT PROJECT</span><h2>${C.next[1]}</h2><p>${C.next[2]}</p></div><span class="go"><svg viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>
<a class="allwork link-arrow" href="work.html"><svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M10 4 6 8l4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg> Back to all work</a></div>`;

/* Walkthrough video: plays while on screen, with a manual toggle */
const vw=root.querySelector('.vidwrap'),v=vw.querySelector('video'),vb=vw.querySelector('.vid-btn');let manual=null;
const setBtn=()=>{vb.querySelector('i').textContent=v.paused?'▶':'❚❚';vb.querySelector('span').textContent=v.paused?'Play walkthrough':'Pause';};
vb.addEventListener('click',()=>{if(v.paused){v.play().catch(()=>{});manual='play';}else{v.pause();manual='pause';}});
v.addEventListener('play',setBtn);v.addEventListener('pause',setBtn);
if(!reduce)new IntersectionObserver(es=>es.forEach(e=>{if(manual==='pause')return;e.isIntersecting?v.play().catch(()=>{}):v.pause();}),{threshold:.35}).observe(vw);

/* Motion */
const g=window.gsap;
if(g&&!reduce){
  const tl=g.timeline({defaults:{ease:'expo.out'}});
  if(window.SplitText){const s=SplitText.create('#h1',{type:'lines',mask:'lines',linesClass:'split-line'});tl.from(s.lines,{yPercent:105,duration:1.1,stagger:.09},0);}
  tl.from('[data-hero]',{opacity:0,y:18,duration:.9,stagger:.07},.15)
    .from('.hero-stage',{opacity:0,y:30,duration:1.2},.35)
    .from('.hero-stage .scr',{opacity:0,y:60,duration:1.3,stagger:.14},.45);
  // Reading progress
  g.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
  // Screens rise into their stage, phones drift a little faster for depth
  document.querySelectorAll('.stagefig .stagebox').forEach(box=>{
    g.from(box.querySelectorAll('.scr'),{y:50,opacity:0,duration:1.2,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:box,start:'top 80%',once:true}});
    box.querySelectorAll('.scr[data-depth]').forEach(m=>g.fromTo(m,{yPercent:6},{yPercent:-6,ease:'none',scrollTrigger:{trigger:box,start:'top bottom',end:'bottom top',scrub:.6}}));
  });
  document.querySelectorAll('.hero-stage .scr[data-depth]').forEach(m=>g.to(m,{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.hero-stage',start:'top 60%',end:'bottom top',scrub:.6}}));
  // Callout bar draws in
  document.querySelectorAll('[data-callout]').forEach(c=>g.fromTo(c,{'--bar':0},{'--bar':1,duration:.9,ease:'expo.out',delay:.2,scrollTrigger:{trigger:c,start:'top 88%',once:true}}));
  // Before / after: the old line fades back, the new one lands on top
  document.querySelectorAll('[data-ba]').forEach(b=>{const t=g.timeline({scrollTrigger:{trigger:b,start:'top 75%',once:true}});
    t.from(b.querySelector('.b'),{opacity:0,y:20,duration:.8,ease:'expo.out'}).from(b.querySelector('.a'),{opacity:0,y:40,scale:.97,duration:1,ease:'expo.out'},'+=.15').fromTo(b.querySelector('.b span'),{textDecorationColor:'rgba(209,31,104,0)'},{textDecorationColor:'rgba(209,31,104,.6)',duration:.6},'-=.6');});
  // Video eases in from slightly smaller
  g.fromTo('.vidwrap video',{scale:1.06},{scale:1,ease:'none',scrollTrigger:{trigger:'.vidwrap',start:'top bottom',end:'center center',scrub:.6}});
}
/* Table of contents follows the reader */
const links=[...root.querySelectorAll('.toc a')],ind=root.querySelector('.toc .ind');
const mark=i=>{links.forEach((a,j)=>a.classList.toggle('on',j===i));const a=links[i];if(a&&ind){ind.style.transform=`translateY(${a.offsetTop}px)`;ind.style.height=a.offsetHeight+'px';}};
mark(0);
const targets=links.map(a=>document.querySelector(a.getAttribute('href')));
if(window.ScrollTrigger)targets.forEach((t,i)=>t&&ScrollTrigger.create({trigger:t,start:'top 45%',end:'bottom 45%',onToggle:s=>s.isActive&&mark(i)}));
window.CS.reveal();
}
