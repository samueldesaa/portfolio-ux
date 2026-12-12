// Animações do portfólio (escolhidas da prévia em animacoes.html).
// Cada elemento recebe data-m="tipo" e anima uma vez quando entra na tela.
// Quem prefere menos movimento (configuração do sistema) vê tudo parado.
(function(){
  // quem ativou "reduzir movimento" no sistema vê a versão suave (só aparecer e desenhar)
  const sys=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reduce=false, soft=sys, calm=soft;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!calm;
  const root=document.documentElement;
  const $=(s,r=document)=>[...r.querySelectorAll(s)];
  if(!reduce) root.classList.add('motion');
  if(soft) root.classList.add('soft');

  const io=reduce?null:new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target;el.classList.add('in');io.unobserve(el);
    if(el.dataset.count!==undefined)count(el);
    if(el.dataset.type!==undefined)type(el);
  }),{threshold:.18,rootMargin:'0px 0px -6% 0px'});

  function tag(sel,kind,{d=0,step=0,root:r=document}={}){
    const idx=new Map(); // a escada recomeça em cada grupo (mesmo pai)
    $(sel,r).forEach(el=>{if(el.dataset.m)return;const i=idx.get(el.parentElement)||0;idx.set(el.parentElement,i+1);
      el.dataset.m=kind;el.style.setProperty('--d',(d+Math.min(i,8)*step).toFixed(2)+'s');io&&io.observe(el)});
  }
  // 15 · letra por letra
  function chars(el,d=0){
    if(el.dataset.m)return;el.setAttribute('aria-label',el.innerText.replace(/\s+/g,' ').trim());
    let i=0;const walk=n=>[...n.childNodes].forEach(c=>{
      if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{
        if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const g=document.createElement('span');g.className='mwr';g.setAttribute('aria-hidden','true');
        [...w].forEach(ch=>{const s=document.createElement('span');s.className='mch';s.textContent=ch;s.style.setProperty('--i',i++);g.append(s)});f.append(g)});c.replaceWith(f)}
      else if(c.nodeType===1&&c.tagName!=='BR')walk(c)});
    walk(el);el.dataset.m='chars';el.style.setProperty('--d',d+'s');io&&io.observe(el);
  }
  // 16 · palavra por palavra
  function words(el,d=0){
    if(el.dataset.m)return;let i=0;
    const walk=n=>[...n.childNodes].forEach(c=>{
      if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{
        if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=document.createElement('span');s.className='mwd';s.textContent=w;s.style.setProperty('--i',i++);f.append(s)});c.replaceWith(f)}
      else if(c.nodeType===1&&c.tagName!=='BR')walk(c)});
    walk(el);el.dataset.m='words';el.style.setProperty('--d',d+'s');io&&io.observe(el);
  }
  // 13 · contador
  function count(el){
    const t=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.textContent));if(!t)return;
    const m=t.textContent.match(/^(\D*)(\d+)(.*)$/s);if(!m)return;const to=+m[2],t0=performance.now(),dur=1400;
    (function f(now){const p=Math.min(1,(now-t0)/dur);t.textContent=m[1]+Math.round(to*(1-Math.pow(1-p,3)))+m[3];if(p<1)requestAnimationFrame(f)})(t0);
  }
  // 17 · máquina de escrever
  function type(el){
    const full=el.dataset.full;el.textContent='';let k=0;el.classList.add('typing');
    setTimeout(function step(){el.textContent=full.slice(0,++k);if(k<full.length)setTimeout(step,38);else setTimeout(()=>el.classList.remove('typing'),1600)},parseFloat(el.dataset.type)||0);
  }
  function typer(el,delay){
    if(reduce||el.dataset.full)return;el.dataset.full=el.textContent;el.setAttribute('aria-label',el.textContent);
    el.style.minHeight=el.offsetHeight+'px';el.dataset.type=delay*1000;io.observe(el);
  }
  // 37 · onda no clique
  function ripple(e){
    const b=e.currentTarget,r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*1.2,s=document.createElement('span');
    s.className='mrip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
    b.appendChild(s);setTimeout(()=>s.remove(),650);
  }
  function interactions(r=document){
    if(reduce)return;
    $('.btn,.tabs button,.steps button,.nextprev a,.cta',r).forEach(b=>{if(b._rip)return;b._rip=1;b.classList.add('rip-host');b.addEventListener('pointerdown',ripple)});
    if(!fine)return;
    // 22 + 39 · inclinação 3D e holofote nos cards de case
    $('.case-card',r).forEach(c=>{if(c._tilt)return;c._tilt=1;
      c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
        c.style.setProperty('--rx',((.5-y)*7).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*9).toFixed(2)+'deg');
        c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');c.classList.add('tilting')});
      c.addEventListener('pointerleave',()=>c.classList.remove('tilting'))});
    // 23 · botão magnético no "Vamos criar algo juntos"
    $('.cta',r).forEach(c=>{const i=c.querySelector('.ibtn');if(!i||c._mag)return;c._mag=1;
      c.addEventListener('pointermove',e=>{const b=i.getBoundingClientRect(),x=e.clientX-(b.left+b.width/2),y=e.clientY-(b.top+b.height/2);i.style.transform=`translate(${Math.max(-18,Math.min(18,x*.25))}px,${Math.max(-18,Math.min(18,y*.25))}px)`});
      c.addEventListener('pointerleave',()=>i.style.transform='')});
  }

  // ---------- página inicial ----------
  function home(){
    tag('header.top','down');
    tag('.hero .eyebrow:not(.role)','fade',{d:.1});
    const h1=document.querySelector('.hero h1');if(h1)chars(h1,.15);
    const role=document.querySelector('.hero .role');if(role)typer(role,.85);
    tag('.hero .intro','up',{d:.75});
    tag('.hero .btns .btn','up',{d:.95,step:.12});
    tag('.photo .circle','spring',{d:.25});
    tag('.photo img.me','rise',{d:.5});
    tag('.photo .code','right',{d:1.05});
    tag('.stack>span','fade',{d:.2});
    tag('.stack .tech','spring',{d:.25,step:.05});
    tag('.stats>div','up',{step:.1});
    $('.stats b').forEach(b=>{b.dataset.count='';io&&io.observe(b)});
    if(!calm)$('.stats .ico,.process .ico').forEach((e,i)=>{e.classList.add('mfloat');e.style.setProperty('--fd',(-i*.7)+'s')});
    // cabeçalhos de seção
    $('section h2').forEach(h=>words(h,.05));
    tag('section .eyebrow','fade');
    tag('section .sh>p,section .sh>.link,section .sh>.links','up',{d:.15});
    tag('.rule','draw',{d:.2});
    tag('#tabs button','up',{step:.06});
    tag('.case-card','up',{step:.1});
    tag('.case-card .img','blur',{d:.15,step:.1});
    tag('#sobre p','up',{step:.08});
    tag('#sobre h3','up');
    const sk=document.querySelector('.skills');if(sk){$('li',sk).forEach((li,i)=>li.style.setProperty('--i',i));tag('.skills','bars');tag('.skills li','left',{step:.08})}
    tag('.process>div','cascade',{step:.12});
    tag('.quote','up',{d:.1});
    const q=document.querySelector('.quote p');if(q&&!q.querySelector('.mhl'))q.innerHTML=q.innerHTML.replace('compreendida por quem a utiliza','<span class="mhl">compreendida por quem a utiliza</span>');
    tag('.tl .ev','up',{step:.08});
    tag('.tl .ev .ph','mask',{d:.1,step:.08});
    tag('.cv h3','up');
    tag('.line','line',{d:.1});
    tag('.line li','left',{d:.15,step:.1});
    tag('.contact ul li','right',{step:.08});
    tag('.cta','zin',{d:.3});
    // 25 · ponto "disponível"
    const av=$('.contact p').find(p=>/Disponível/.test(p.textContent));
    if(av&&!av.querySelector('.mlive'))av.insertAdjacentHTML('afterbegin','<span class="mlive" aria-hidden="true"></span>');
    // 31 · parallax suave na foto
    const hero=document.querySelector('.hero');
    if(hero&&fine&&!reduce){const layers=[['.photo .circle',10],['.photo img.me',22],['.photo .code',34]].map(([s,k])=>[document.querySelector(s),k]).filter(a=>a[0]);
      hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;layers.forEach(([el,k])=>el.style.transform=`translate3d(${(x*k).toFixed(1)}px,${(y*k).toFixed(1)}px,0)`)});
      hero.addEventListener('pointerleave',()=>layers.forEach(([el])=>el.style.transform=''))}
  }

  // ---------- página de case ----------
  function caseP(r){
    tag('header.top','down');
    tag('.cs-hero .big','zin',{d:.05,root:r});
    tag('.cs-hero .eyebrow','fade',{d:.15,root:r});
    const h1=r.querySelector('.cs-hero h1');if(h1)chars(h1,.2);
    tag('.cs-hero p','up',{d:.55,root:r});
    tag('.cs-cover','zout',{d:.2,root:r});
    tag('.cs-meta>div','up',{d:.5,step:.07,root:r});
    $('.sec-h',r).forEach(s=>{tag('img','spring',{root:s});const i=s.querySelector('img');i&&!calm&&setTimeout(()=>i.classList.add('mfloat'),1200);const h=s.querySelector('h2');h&&words(h,.1);tag(':scope>div>span','fade',{root:s})});
    tag('.duo .box,.ucards .box,.dcards .box','up',{step:.1,root:r});
    tag('.box li','left',{d:.2,step:.06,root:r});
    tag('.proc-box','up',{root:r});
    tag('.ptrack','line',{d:.15,root:r});
    tag('.ptrack li','up',{d:.25,step:.1,root:r});
    tag('.metrics>div','spring',{step:.1,root:r});
    $('.metrics b',r).forEach(b=>{b.dataset.count='';io&&io.observe(b)});
    tag('.result .q','up',{d:.2,root:r});
    tag('.nextprev a','up',{step:.1,root:r});
  }

  // 40 · barra de leitura no topo
  function progress(){
    if(document.querySelector('.mprog'))return;
    const p=document.createElement('div');p.className='mprog';p.setAttribute('aria-hidden','true');document.body.appendChild(p);
    const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;p.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};
    addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
  }

  // segurança: o que já passou da tela (rolagem rápida ou link para âncora) aparece também
  let tick=0;
  function sweep(){tick=0;$('[data-m]:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.94){el.classList.add('in');io&&io.unobserve(el);if(el.dataset.count!==undefined)count(el);if(el.dataset.type!==undefined)type(el)}})}
  if(!reduce)addEventListener('scroll',()=>{if(!tick)tick=setTimeout(sweep,140)},{passive:true});
  function run(){
    progress();
    const c=document.getElementById('case');
    if(c){caseP(c)}else home();
    interactions();
  }
  window.Motion={scan:r=>{const c=r||document.getElementById('case');if(c)caseP(c);interactions(c||document)},count,reduce,soft,full:!calm};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* rolagem suave e leve para os links internos do menu (#sobre, #cases, ...) */
(()=>{
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; // easeInOutCubic
  let raf=0;
  function glide(target,push){
    const el=target==='#topo'||target==='#'?document.body:document.querySelector(target);if(!el)return false;
    const y0=scrollY,y1=Math.max(0,Math.min(el===document.body?0:el.getBoundingClientRect().top+scrollY-24,document.documentElement.scrollHeight-innerHeight));
    const d=y1-y0,dur=Math.min(1100,Math.max(550,Math.abs(d)*.45));let t0=0;
    cancelAnimationFrame(raf);document.documentElement.style.scrollBehavior='auto';
    const step=ts=>{if(!t0)t0=ts;const p=Math.min(1,(ts-t0)/dur);scrollTo(0,y0+d*ease(p));
      if(p<1)raf=requestAnimationFrame(step);else{document.documentElement.style.scrollBehavior='';arrive(el)}};
    raf=requestAnimationFrame(step);
    if(push)history.pushState(null,'',target==='#topo'?location.pathname:target);
    return true;
  }
  function arrive(el){ // leve realce no título da seção ao chegar
    const h=el.querySelector&&el.querySelector('.sec-h, h2');if(!h)return;
    h.classList.remove('marrive');void h.offsetWidth;h.classList.add('marrive');
  }
  // cancela se a pessoa rolar por conta própria
  ['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>{if(raf){cancelAnimationFrame(raf);raf=0;document.documentElement.style.scrollBehavior=''}},{passive:true}));
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const u=new URL(a.getAttribute('href'),location.href);
    if(u.pathname!==location.pathname||!u.hash)return;
    if(glide(u.hash,true))e.preventDefault();
  });
  // chegando de outra página com #secao: desliza a partir do topo
  if(location.hash&&location.hash.length>1&&document.querySelector('.top')){
    addEventListener('load',()=>{const h=location.hash;if(!document.querySelector(h))return;scrollTo(0,0);setTimeout(()=>glide(h,false),120)},{once:true});
  }
})();
