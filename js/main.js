// site root (works from index.html and from pages/*.html)
const SITE_ROOT=document.currentScript?new URL('../',document.currentScript.src).href:'';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// mobile nav toggle (hamburger)
const mb=$('#mb'),nl=$('#nl');
if(mb && nl){
  const scrim=document.createElement('div');scrim.className='nav-scrim';document.body.appendChild(scrim);
  const setNav=o=>{
    nl.classList.toggle('open',o);scrim.classList.toggle('show',o);
    document.documentElement.classList.toggle('nav-open',o);
    mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');
  };
  mb.onclick=()=>setNav(!nl.classList.contains('open'));
  scrim.addEventListener('click',()=>setNav(false));
  nl.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nl.classList.contains('open')){setNav(false);mb.focus()}});
  matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)setNav(false)});
}

// mark current nav item active based on page or path
const currPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#nl a').forEach(a=>{
  const href=(a.getAttribute('href')||'').split('/').pop();
  if(href === currPath || (currPath === '' && href === 'index.html')){
    a.classList.add('active');
  }
});

// a page inside the Team dropdown also lights up "Team"
document.querySelectorAll('#nl .sub-menu a.active').forEach(a=>{
  const p=a.closest('.has-sub'); if(p){const t=p.querySelector(':scope>a'); if(t) t.classList.add('active');}
});

// events (rendered when grid exists on page)
const grid=$('#evgrid');
if(grid && typeof CONFIG !== 'undefined' && CONFIG.events){
  function renderEvents(f){
    grid.innerHTML=CONFIG.events.filter(e=>f==='all'||e.side===f).map(e=>`
    <article class="card ${e.side==='devil'?'devil-c':''}">
      <div class="tag">${e.side==='devil'?'Devil':'Dev'} · ${esc(e.cat)}</div>
      <h3>${esc(e.name)}</h3><p>${esc(e.desc)}</p>
      <div class="meta"><span>Date: ${esc(e.date)}</span><span>Venue: ${esc(e.venue)}</span></div>
      ${e.url?`<a class="btn ghost" href="${esc(e.url)}" target="_blank" rel="noopener">Register for ${esc(e.name)}</a>`:`<a class="btn ghost" aria-disabled="true" href="#">Link coming soon</a>`}
    </article>`).join('');
  }
  document.querySelectorAll('.chip[data-f]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('.chip[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));renderEvents(b.dataset.f)});
  renderEvents('all');
}

// schedule (rendered when days container exists on page)
const days=$('#days'),tl=$('#tl');
if(days && tl && typeof CONFIG !== 'undefined' && CONFIG.schedule){
  function renderDay(i){
    [...days.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    tl.innerHTML=CONFIG.schedule[i].items.map(x=>`<li class="${x.s==='devil'?'dv':''}"><time>${esc(x.t)}</time><p>${esc(x.n)}</p></li>`).join('');
  }
  CONFIG.schedule.forEach((d,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=d.day;b.onclick=()=>renderDay(i);days.appendChild(b)});
  renderDay(0);
}

// registration
if(typeof CONFIG !== 'undefined' && CONFIG.registration){
  [['rg1','individual'],['rg2','team'],['rg3','college']].forEach(([id,k])=>{
    const u=CONFIG.registration[k],a=$('#'+id);
    if(a && u){a.href=u;a.target='_blank';a.rel='noopener';a.textContent='Register now';a.removeAttribute('aria-disabled')}
  });
  if(CONFIG.registration.deadline && $('#deadline')){$('#deadline').textContent=CONFIG.registration.deadline;$('#deadline').classList.remove('ph')}
}

// leaderboard
const lb=$('#lb');
if(lb && typeof CONFIG !== 'undefined' && CONFIG.leaderboard){
  const rows=[...CONFIG.leaderboard.rows].sort((a,b)=>b.points-a.points);
  lb.innerHTML=rows.map((r,i)=>`<tr><td class="rank">${i+1}</td><td>${esc(r.college)}</td><td class="pts">${r.points}</td></tr>`).join('');
  if($('#upd')) $('#upd').textContent=CONFIG.leaderboard.updated?('Last updated: '+CONFIG.leaderboard.updated):'Placeholder scores. Live results appear once scoring begins.';
}

// countdown
if($('#count') && $('#cd') && typeof CONFIG !== 'undefined' && CONFIG.start){
  const t0=new Date(CONFIG.start).getTime(),p2=n=>String(n).padStart(2,'0');
  function tick(){
    let d=Math.max(0,t0-Date.now());
    if($('#cd')) $('#cd').textContent=p2(Math.floor(d/864e5));
    if($('#ch')) $('#ch').textContent=p2(Math.floor(d%864e5/36e5));
    if($('#cm')) $('#cm').textContent=p2(Math.floor(d%36e5/6e4));
    if($('#cs')) $('#cs').textContent=p2(Math.floor(d%6e4/1e3));
  }
  tick();setInterval(tick,1000);
  if(Date.now()>=t0){
    $('#count').innerHTML='<span class="live-badge">THE MAHASANGRAM HAS BEGUN</span>';
    const cn=$('.count-note');if(cn)cn.remove();
  }
}

// particles + parallax for hero
const cv=$('#fx'),hero=$('#home'),hi=$('#heroin');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(cv && hero){
  const cx=cv.getContext('2d');
  let W,H,P=[],raf;
  function size(){W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight;
    const n=Math.min(70,Math.floor(W/16));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.25+.08,a:Math.random()*.6+.2,d:Math.random()*6.28}))}
  function draw(){
    cx.clearRect(0,0,W,H);
    for(const p of P){
      p.y-=p.v;p.d+=.01;p.x+=Math.sin(p.d)*.2;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}
      cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.28);
      cx.fillStyle=p.x>W*.72?`rgba(176,60,62,${p.a*.7})`:`rgba(224,184,100,${p.a})`;cx.fill();
    }
    raf=requestAnimationFrame(draw);
  }
  size();addEventListener('resize',size);
  if(!reduce){
    draw();
    document.addEventListener('visibilitychange',()=>{document.hidden?cancelAnimationFrame(raf):draw()});
    if(hi) addEventListener('scroll',()=>{const y=scrollY;if(y<innerHeight)hi.style.transform=`translateY(${y*.12}px)`},{passive:true});
  }
}

/* ===== extra interactions ===== */
// scroll progress bar + back-to-top
const bar=document.createElement('div');bar.id='progress';document.body.appendChild(bar);
const topBtn=document.createElement('button');topBtn.id='totop';topBtn.setAttribute('aria-label','Back to top');topBtn.textContent='\u2191';
topBtn.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});document.body.appendChild(topBtn);
addEventListener('scroll',()=>{
  const h=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=(h>0?scrollY/h*100:0)+'%';
  topBtn.classList.toggle('show',scrollY>innerHeight*.8);
},{passive:true});

// footer to-top buttons
document.querySelectorAll('.footer-totop').forEach(btn=>{
  btn.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
});

// section reveal for headings
const revObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revObs.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('section:not(#home) h2, .page-header h1').forEach(h=>{h.classList.add('reveal');revObs.observe(h)});

// optional live leaderboard
async function pullScores(){
  if(typeof CONFIG === 'undefined' || !CONFIG.leaderboard || !CONFIG.leaderboard.feedUrl || !lb) return;
  try{
    const r=await fetch(CONFIG.leaderboard.feedUrl,{cache:'no-store'});if(!r.ok)throw 0;
    const d=(await r.json()).sort((a,b)=>b.points-a.points);
    lb.innerHTML=d.map((x,i)=>`<tr><td class="rank">${i+1}</td><td>${esc(x.college)}</td><td class="pts">${Number(x.points)||0}</td></tr>`).join('');
    if($('#upd')) $('#upd').textContent='Last updated: '+new Date().toLocaleTimeString();
  }catch(e){if($('#upd')) $('#upd').textContent='Live scores unavailable right now. Showing the last saved standings.'}
}
if(typeof CONFIG !== 'undefined' && CONFIG.leaderboard && CONFIG.leaderboard.feedUrl) {
  pullScores();
  setInterval(pullScores,60000);
}

// custom blazing sword cursor with click tilt (desktop / fine-pointer devices)
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.documentElement.classList.add('sword-cursor-active');
  const sc=document.createElement('div');
  sc.id='sword-cursor';
  sc.setAttribute('aria-hidden','true');
  const img=document.createElement('img');
  img.src=SITE_ROOT+'images/Blazing%20Golden%20Ornate%20Fantasy%20Sword.png';
  img.alt='';
  img.draggable=false;
  sc.appendChild(img);
  document.body.appendChild(sc);

  let tiltTimer=0;
  const interactive='a,button,input,select,textarea,[role="button"],.chip';

  addEventListener('mousemove',e=>{
    sc.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
    if(!sc.classList.contains('is-visible')) sc.classList.add('is-visible');
    sc.classList.toggle('is-hover',!!(e.target && e.target.closest && e.target.closest(interactive)));
  },{passive:true});

  document.addEventListener('mouseleave',()=>sc.classList.remove('is-visible'));
  document.addEventListener('mouseenter',()=>sc.classList.add('is-visible'));

  addEventListener('mousedown',()=>{
    clearTimeout(tiltTimer);
    sc.classList.add('is-tilted');
  },{passive:true});

  addEventListener('mouseup',()=>{
    clearTimeout(tiltTimer);
    tiltTimer=setTimeout(()=>sc.classList.remove('is-tilted'),130);
  },{passive:true});

  addEventListener('blur',()=>sc.classList.remove('is-tilted','is-visible'));
}

