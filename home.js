/* Home page: content, loader, hero, marquee, testimonials. */
{
const {ICON,reduce,fine}=window.CS;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Case study cards */
const CARDS=[
 {href:'cs-claims.html',img:'scr-claims',tag:'Billing & claims · hospital web app',t:'KompleteCare EMR — Getting paid by HMOs',d:'Hospitals treated HMO patients, then struggled to get paid. I led the design of authorisation codes, claims, bills and payment reconciliation.',k:'200+ hospitals signed up at launch'},
 {href:'cs-consultation.html',img:'scr-ic',tag:'Telemedicine · patient web app',t:'KompleteCare — Instant consultation',d:'When no doctor was online, patients left. I redesigned the flow so every state has a next step, including a bell that alerts offline doctors.',k:'+20% completed consultations'},
 {href:'cs-insura360.html',img:'scr-ins',tag:'Insurance marketplace · web',t:'Insura360 — health insurance marketplace',d:'Choosing an HMO plan is confusing. I designed a marketplace that compares plans side by side and uses an AI guide to suggest the best fit.',k:'AI-guided plan discovery'},
 {href:'cs-inpatient.html',img:'scr-ward',tag:'Ward management · web + WhatsApp',t:'KompleteCare EMR — In-patient admission',d:'Nobody could see which beds were free, and care got lost between shifts. I designed bed management for doctors, nurses and cleaners.',k:'Doctors, nurses and cleaners in one flow'}
];
$('#cards').innerHTML=CARDS.map(c=>`<a class="card" href="${c.href}" data-reveal>
  <div class="vis"><img src="assets/${c.img}.webp" alt="" width="1148" height="760" loading="lazy" data-parallax></div>
  <div class="body"><span class="tag">${esc(c.tag)}</span><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p>
  <div class="foot2"><span class="pill ok">${esc(c.k)}</span><span class="link-arrow">View case study ${ICON.arrow}</span></div></div></a>`).join('');

/* UI shots, two rows moving in opposite directions */
const R1=[['r1-0','Career Compass · browse jobs'],['r1-1','KEPAH · maintenance requests'],['r1-2','BlackWolf Universe · website'],['r1-3','Afrihealth+ · landing page'],['r1-4','Takween · merchant app site'],['r1-5','Career Compass · employer dashboard'],['r1-6','KEPAH · work orders'],['r1-7','Sharwama Hub · home page'],['r1-8','Orca Slicer · landing page'],['r1-9','SFx · referral page']];
const R2=[['r2-0','C.E.R.T.S. · mobile home','m'],['r2-1','KEPAH · vendor overview','w'],['r2-2','Career Compass · buy job credits','w'],['r2-3','C.E.R.T.S. · add a credential','m'],['r2-4','BlackWolf Universe · red tech','w'],['r2-5','AssetCard · get started','m'],['r2-6','KEPAH · vendor performance','w'],['r2-7','C.E.R.T.S. · profile','m'],['r2-8','Food ordering app · home','m'],['r2-9','Orca Slicer · features','w'],['r2-10','SFx · mobile referral','m'],['r2-11','Career Compass · applicants','w']];
const shot=([k,alt,t='d'])=>`<figure class="shot ${t}" style="margin:0"><img src="assets/ui/${k}.webp" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;
$('#t1').innerHTML=R1.map(shot).join('')+R1.map(shot).join('');
$('#t2').innerHTML=R2.map(shot).join('')+R2.map(shot).join('');
$('#t1').querySelectorAll('figure').forEach((f,i)=>i>=R1.length&&f.setAttribute('aria-hidden','true'));
$('#t2').querySelectorAll('figure').forEach((f,i)=>i>=R2.length&&f.setAttribute('aria-hidden','true'));

/* How I work */
const STEPS=[['Understand','I sit with the people who will use it: nurses, pharmacists, claims officers.'],['Prioritise','Evidence over opinions. We choose the few things that matter most.'],['Design','Clear journeys, systems and interactions, tested early and handed off cleanly.'],['Learn','Ship, measure, listen. Then make it better.']];
$('#steps').innerHTML=STEPS.map(([h,p],i)=>`<div class="step" data-reveal><span class="n">0${i+1}</span><h3>${h}</h3><p>${p}</p></div>`).join('');

/* Testimonials */
const user='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const PEOPLE=[
 {n:'Ifunanya Ugwu',role:'Product Designer · LinkedIn recommendation',pre:'I had the pleasure of working with Chidinma…',msg:['I can confidently say she is an exceptional Product Designer.','Her ability to guide teams, make thoughtful decisions, and hold herself accountable earns the trust and respect of everyone she works with.']},
 {n:'Samuel Alaba',role:'LinkedIn recommendation',pre:'Chidinma is exactly who she presents herself to be…',msg:['Chidinma is exactly who she presents herself to be.','A pleasure to work with. 👏🏾']},
 {n:'Anifowose Tobi',role:'LinkedIn recommendation',pre:'I’ve worked with Chidinma for several years…',msg:['I’ve worked with Chidinma for several years, and her consistency is one of the qualities I admire most about her.','She brings energy, commitment, passion, and thoughtfulness to everything the team does. She’s always striving to improve, and it shows: her work only gets stronger with time.','Her curious nature also helps the team spot use cases we hadn’t even considered. In short, she’s a great addition to any team, and I genuinely enjoy working with her.']},
 {n:'Mecha Ifeanyi Samuel',role:'LinkedIn recommendation',pre:'Working with Chidinma has been nothing short of excellent.',msg:['Working with Chidinma has been nothing short of excellent.','She’s diligent, professional, and deeply committed to delivering her best. Her leadership and product skills is top notch.','I recommend her to anyone, anytime.']}
];
const inbox=$('#inbox'),thread=$('#thread');
inbox.innerHTML=PEOPLE.map((p,i)=>`<button class="row" role="tab" id="tab${i}" aria-controls="thread" aria-selected="${i===0}"><span class="av">${user}</span><span><b>${esc(p.n)}</b><span>${esc(p.pre)}</span></span></button>`).join('');
const draw=i=>{const p=PEOPLE[i];thread.setAttribute('aria-labelledby','tab'+i);
  thread.innerHTML=`<div class="th-head"><span class="av">${user}</span><b>${esc(p.n)}</b><span>${esc(p.role)}</span></div>
  <div class="bubbles">${p.msg.map((m,j)=>`<div class="bub${j===1?' r':''}">${esc(m)}</div>`).join('')}<div class="bub me">That honestly made my day. Thank you! 🥹</div><div class="deliv">Delivered</div></div>
  <a class="say" href="mailto:${window.CS.MAIL}">Want to work together? Say hi… <i>↑</i></a>`;};
draw(0);
let cur=0;
const pick=i=>{if(i===cur)return;cur=i;inbox.querySelectorAll('.row').forEach((r,j)=>r.setAttribute('aria-selected',j===i));
  if(reduce||!window.gsap){draw(i);return;}
  gsap.to(thread,{opacity:0,y:6,filter:'blur(4px)',duration:.16,ease:'power2.in',onComplete:()=>{draw(i);
    gsap.fromTo(thread,{opacity:0,y:8,filter:'blur(4px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.4,ease:'expo.out',clearProps:'filter'});
    gsap.from(thread.querySelectorAll('.bub'),{opacity:0,y:10,duration:.45,ease:'expo.out',stagger:.07,delay:.05});}});};
inbox.querySelectorAll('.row').forEach((r,i)=>{r.addEventListener('click',()=>pick(i));r.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();const n=(i+1)%4;inbox.children[n].focus();pick(n);}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+3)%4;inbox.children[n].focus();pick(n);}});});

/* Live Abuja clock (WAT) */
const clock=$('#clock');const tick=()=>{clock.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Lagos'}).format(new Date());};tick();setInterval(tick,15000);

/* Greeting bubble: 15 languages */
const HELLO=[['Hello!','ENGLISH'],['Nnọọ!','IGBO'],['Báwo ni!','YORUBA'],['Sannu!','HAUSA'],['Bonjour!','FRENCH'],['Hola!','SPANISH'],['Jambo!','SWAHILI'],['Ciao!','ITALIAN'],['Hallo!','GERMAN'],['Olá!','PORTUGUESE'],['Namaste!','HINDI'],['Marhaba!','ARABIC'],['Nǐ hǎo!','MANDARIN'],['Konnichiwa!','JAPANESE'],['Annyeong!','KOREAN']];
const greet=$('#greet');greet.innerHTML=HELLO.map(([h,l],i)=>`<div class="${i?'':'on'}"><b>${h}</b><small>${l}</small></div>`).join('');
const gs=[...greet.children];let gi=0;

/* Motion */
const g=window.gsap;
const heroIn=()=>{
  if(!g||reduce){window.CS.reveal();return;}
  const tl=g.timeline({defaults:{ease:'expo.out'}});
  const h1=$('#h1');
  if(window.SplitText){const s=SplitText.create(h1,{type:'lines',mask:'lines',linesClass:'split-line'});tl.from(s.lines,{yPercent:105,duration:1.1,stagger:.09},0);}
  else tl.from(h1,{opacity:0,y:24,duration:1},0);
  tl.from('[data-hero]',{opacity:0,y:18,duration:.9,stagger:.08},.15)
    .from('#stage',{opacity:0,scale:.96,y:20,duration:1.2},.1)
    .from('#stage .me',{opacity:0,y:40,scale:.92,duration:1.3},.35)
    .from('#stage .ring',{scale:.8,opacity:0,duration:1.4,stagger:.1},.3)
    .from('#stage .sticky',{opacity:0,y:30,rotate:-4,duration:1.1},.6)
    .from('#greet',{opacity:0,scale:.9,x:-10,duration:.8,transformOrigin:'left center'},.85);
  window.CS.reveal();
  // Ambient life in the stage: slow float, soft ring breath, sticky sway
  g.to('#stage .me',{y:-10,rotate:1.5,duration:3.2,ease:'sine.inOut',yoyo:true,repeat:-1});
  g.to('#greet',{y:-6,duration:3.2,ease:'sine.inOut',yoyo:true,repeat:-1});
  g.to('#stage .ring',{scale:1.035,opacity:.6,duration:4,ease:'sine.inOut',yoyo:true,repeat:-1,stagger:1});
  g.to('#stage .sticky',{rotate:3.5,duration:3.6,ease:'sine.inOut',yoyo:true,repeat:-1});
  // Testimonials memoji: hides behind the window, pops out and waves when the section arrives
  const pk=document.querySelector('.peek'),hand=pk.querySelector('.hand');let idle;
  const wave=()=>g.timeline().to(hand,{opacity:1,scale:1,duration:.25,ease:'back.out(2)'},0).fromTo(hand,{rotate:-12},{rotate:24,duration:.17,ease:'sine.inOut',yoyo:true,repeat:5},0.05).to(hand,{rotate:0,duration:.2,ease:'power2.out'}).to(hand,{opacity:0,scale:.7,duration:.35,ease:'power2.in'},'+=.6');
  g.set(pk,{y:120});g.set(hand,{scale:.6});
  ScrollTrigger.create({trigger:'.msg-stage',start:'top 70%',once:true,onEnter:()=>{
    g.timeline().to(pk,{y:-34,rotate:-4,duration:.9,ease:'back.out(1.6)'}).add(wave(),'-=.25').to(pk,{y:0,rotate:0,duration:.9,ease:'power3.inOut'},'+=.1')
     .add(()=>{idle=g.to(pk,{y:-8,rotate:-2,duration:3,ease:'sine.inOut',yoyo:true,repeat:-1});});}});
  let busy=false;const again=()=>{if(busy)return;busy=true;idle&&idle.pause();g.timeline({onComplete:()=>{busy=false;idle&&idle.restart();}}).to(pk,{y:-30,rotate:-4,duration:.45,ease:'back.out(1.6)'}).add(wave(),'-=.15').to(pk,{y:0,rotate:0,duration:.6,ease:'power3.inOut'},'+=.1');};
  pk.addEventListener('click',again);if(fine)pk.addEventListener('pointerenter',again);
  // Greetings crossfade with a touch of blur
  setInterval(()=>{if(document.hidden)return;const a=gs[gi];gi=(gi+1)%gs.length;const b=gs[gi];
    g.to(a,{opacity:0,y:-6,filter:'blur(3px)',duration:.35,ease:'power2.in'});
    g.fromTo(b,{opacity:0,y:6,filter:'blur(3px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.5,ease:'expo.out',delay:.2});},1900);
  // Stage follows the pointer a little
  if(fine){const st=$('#stage'),me=st.querySelector('.me');const qx=g.quickTo(me,'x',{duration:1.2,ease:'power3.out'}),qr=g.quickTo(st,'rotationY',{duration:1.2,ease:'power3.out'});
    g.set(st,{transformPerspective:1400});
    st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5;qx(dx*14);qr(dx*4);});
    st.addEventListener('pointerleave',()=>{qx(0);qr(0);});}
};
if(reduce||!g){gs.forEach((d,i)=>d.classList.toggle('on',i===0));setInterval(()=>{gs[gi].classList.remove('on');gi=(gi+1)%gs.length;gs[gi].classList.add('on');},2400);}

/* Marquee: endless, eases to a crawl on hover */
if(g&&!reduce){
  const loops=[['#t1',-1,55],['#t2',1,65]].map(([sel,dir,dur])=>{const t=$(sel);const w=t.scrollWidth/2;
    const tw=dir<0?g.fromTo(t,{x:0},{x:-w,duration:dur,ease:'none',repeat:-1}):g.fromTo(t,{x:-w},{x:0,duration:dur,ease:'none',repeat:-1});return tw;});
  const m=$('#marquee');
  if(fine){m.addEventListener('pointerenter',()=>loops.forEach(l=>g.to(l,{timeScale:.15,duration:.8,ease:'power2.out'})));m.addEventListener('pointerleave',()=>loops.forEach(l=>g.to(l,{timeScale:1,duration:.8,ease:'power2.in'})));}
  // Scrolling nudges the rows a little faster, then they settle
  ScrollTrigger.create({trigger:m,start:'top bottom',end:'bottom top',onUpdate:s=>{const v=Math.min(Math.abs(s.getVelocity())/900,2.5);loops.forEach(l=>{g.to(l,{timeScale:1+v,duration:.3,overwrite:true});g.to(l,{timeScale:1,duration:1.2,delay:.3,ease:'power2.out'});});}});
  ScrollTrigger.create({trigger:m,start:'top bottom',end:'bottom top',onToggle:s=>loops.forEach(l=>s.isActive?l.play():l.pause())});
}

/* Loader: shows when the site is opened fresh (not when moving between its pages) */
const L=$('.loader'),root=document.documentElement;
const finish=()=>{root.classList.remove('boot');L.remove();window.CS.lenis&&window.CS.lenis.start();window.ScrollTrigger&&ScrollTrigger.refresh();};
if(!root.classList.contains('boot')||!g||reduce){if(L)L.remove();root.classList.remove('boot');heroIn();}
else{
  window.CS.lenis&&window.CS.lenis.stop();window.scrollTo(0,0);
  const q=s=>L.querySelectorAll(s);
  g.set('main,header.nav',{opacity:0});
  const tl=g.timeline({defaults:{ease:'expo.out'}});
  tl.to(q('.glow'),{opacity:.6,duration:1.4,ease:'sine.out'},0)
    .to(q('.col'),{y:()=>-100*q('.wheel')[0].offsetHeight,duration:2.4,ease:'power3.inOut'},.1)
    .to(q('.track i'),{scaleX:1,duration:2.4,ease:'power3.inOut'},.1)
    .to(q('.ctr'),{y:-50,opacity:0,duration:.7,ease:'power3.inOut'},2.75)
    .to(q('.glow'),{opacity:1,duration:.7},2.75)
    .fromTo(q('.lg'),{opacity:0,y:30,scale:.94},{opacity:1,y:0,scale:1,duration:.8},2.85);
  // the name writes itself, letter by letter, out of a slight tilt
  q('.hl .nm span').forEach((sp,i)=>{const pair=[sp,q('.hr .nm span')[i]];tl.fromTo(pair,{opacity:0,y:14,rotate:-8,clipPath:'inset(-20% 100% -20% 0)'},{opacity:1,y:0,rotate:0,clipPath:'inset(-20% 0% -20% 0)',duration:.5,ease:'power3.out'},3.15+i*.12);});
  tl.to('.loader .seam',{height:'100%',duration:.6,ease:'expo.inOut'},'+=.35')
    .set('main,header.nav',{opacity:1})
    .add(()=>heroIn(),'+=.05')
    .to('.loader .hl',{xPercent:-101,duration:1.15,ease:'expo.inOut'},'<-.05')
    .to('.loader .hr',{xPercent:101,duration:1.15,ease:'expo.inOut'},'<')
    .fromTo('main,header.nav',{scale:1.03},{scale:1,duration:1.4,ease:'expo.out',clearProps:'transform'},'<')
    .to('.loader .seam',{opacity:0,duration:.4},'<.25')
    .add(finish);
  L.addEventListener('click',()=>{if(tl.time()<4.2)tl.seek(4.2);},{once:true});
}
}
