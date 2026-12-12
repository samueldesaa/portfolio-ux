// Prints explicativos: pontos interativos com linha até o cartão lateral.
// Mostra a informação ao passar o mouse, tocar ou rolar a página (o print fica parado enquanto as informações passam).
let rows=[],tick=false;
function mountShots(root,items){
const touch=matchMedia('(hover:none)').matches;
const hand='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5A6.5 6.5 0 0 1 11.5 21h-.6a6 6 0 0 1-4.6-2.2L3.6 15.5a1.6 1.6 0 0 1 2.4-2.1L9 16"/></svg>';
let k=0;
const html=`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="wireG" x1="0" x2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#93C5FD"/></linearGradient></defs></svg>
  <div class="hint">${hand}${touch?'Toque nos pontos':'Passe o mouse nos pontos'} ou role a página</div>`+items.map(it=>{const f=(k++)%2==1;return `
  <section class="show ${it.ph?'ph':''} ${f?'flip':''}" data-n="${it.pins.length}">
    <div class="media"><div class="frame ${it.ph?'phone':''}">${it.ph?'':`<div class="bar"><i></i><i></i><i></i><em>${it.url}</em></div>`}
      <div class="scr"><img src="${it.src}" alt="${it.t}" loading="lazy">
      ${it.pins.map((p,i)=>`<button class="hs" style="left:${p[0]}%;top:${p[1]}%" data-i="${i}" aria-label="${p[2]}"><i>${i+1}</i></button>`).join('')}</div></div></div>
    <div class="panel"><h4>${it.t}</h4>
      <div class="tip"><div class="k"><span>Detalhe</span><span class="cnt">1 / ${it.pins.length}</span></div><p></p></div>
      ${it.pins.length>1?`<div class="steps">${it.pins.map((p,i)=>`<button data-i="${i}" aria-label="${p[2]}">${i+1}</button>`).join('')}<span class="prog"><s></s></span></div>`:''}
    </div>
    <svg class="wire"><path/><circle r="4"/></svg>
  </section>`}).join('');
root.innerHTML=html;
rows=[...root.querySelectorAll('.show')].map((el,ix)=>({el,data:items[ix],cur:-1,lockY:null}));
function draw(r,quiet){
  const w=r.el.querySelector('.wire'),pin=r.el.querySelectorAll('.hs')[r.cur],tip=r.el.querySelector('.tip');
  if(!pin||getComputedStyle(w).display=='none')return;
  const Z=parseFloat(document.body.style.zoom)||1,R=e=>{const q=e.getBoundingClientRect();return{left:q.left/Z,top:q.top/Z,right:q.right/Z,width:q.width/Z,height:q.height/Z}};
  const b=R(r.el),a=R(pin),t=R(tip);
  const flip=r.el.classList.contains('flip');
  const x1=a.left+a.width/2-b.left,y1=a.top+a.height/2-b.top;
  const x2=(flip?t.right+4:t.left-4)-b.left,y2=t.top+t.height/2-b.top;
  const dx=(x2-x1)*.5;
  const path=w.querySelector('path');path.setAttribute('d',`M${x1+(flip?-15:15)} ${y1} C ${x1+dx} ${y1}, ${x2-dx} ${y2}, ${x2} ${y2}`);
  const len=path.getTotalLength();w.style.setProperty('--len',len);
  const c=w.querySelector('circle');c.setAttribute('cx',x2);c.setAttribute('cy',y2);
  if(!quiet){w.classList.remove('go');void w.getBoundingClientRect();}w.classList.add('go');
}
function set(r,i){
  if(i===r.cur)return; r.cur=i; const p=r.data.pins[i];
  r.el.querySelectorAll('.hs,.steps button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  const tip=r.el.querySelector('.tip');tip.classList.add('swap');
  setTimeout(()=>{tip.querySelector('p').innerHTML=`<b>${p[2]}</b>${p[3]}`;tip.querySelector('.cnt').textContent=`${i+1} / ${r.data.pins.length}`;tip.classList.remove('swap')},180);
  const s=r.el.querySelector('.prog s');if(s)s.style.width=((i+1)/r.data.pins.length*100)+'%';
  draw(r);
}
rows.forEach(r=>{
  r.el.querySelectorAll('.hs,.steps button').forEach(b=>{
    const go=()=>{r.lockY=scrollY;set(r,+b.dataset.i)};
    b.addEventListener('mouseenter',go);b.addEventListener('click',go);b.addEventListener('focus',go);
  });
  r.el.querySelector('img').addEventListener('load',()=>{layout();const c=r.cur;r.cur=-1;set(r,Math.max(c,0))});
  r.set=i=>set(r,i);set(r,0);
});
const STEP=.55; // altura de rolagem por informação (fração da tela)
rows.forEach(r=>{const w=document.createElement('div');w.className='pwrap';r.el.before(w);w.appendChild(r.el);r.wrap=w});
function layout(){const vh=innerHeight;rows.forEach(r=>{const h=r.el.offsetHeight,n=r.data.pins.length;
  r.sticky=false; // rolagem natural (estilo aprovado na seção Central da IA) r.top=Math.max(70,(vh-h)/2);
  r.el.style.top=r.sticky?r.top+'px':''; r.wrap.style.height=r.sticky?(h+(n-1)*vh*STEP)+'px':'';})}
function onScroll(){const vh=innerHeight;rows.forEach(r=>{
  const b=r.wrap.getBoundingClientRect(); if(b.bottom<0||b.top>vh)return;
  if(r.lockY!==null&&Math.abs(scrollY-r.lockY)<160)return; r.lockY=null;
  const n=r.data.pins.length; let p;
  if(r.sticky){p=(r.top-b.top)/(b.height-r.el.offsetHeight)} else {p=(vh*.85-b.top)/(b.height+vh*.7)}
  set(r,Math.floor(Math.min(.999,Math.max(0,p))*n));
  if(r.sticky)draw(r,true);
})}
layout();window.__shotsLayout=layout;window.__shotsScroll=onScroll;


}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;window.__shotsScroll&&window.__shotsScroll()})}},{passive:true});
addEventListener('resize',()=>{if(!window.__shotsLayout)return;window.__shotsLayout();rows.forEach(r=>{const c=r.cur;r.cur=-1;r.set(c)})});
addEventListener('load',()=>{window.__shotsLayout&&window.__shotsLayout();window.__shotsScroll&&window.__shotsScroll()});
