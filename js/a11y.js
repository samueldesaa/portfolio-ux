// Barra de acessibilidade: tamanho do texto (70% a 150%, de 5 em 5), alto contraste e chave de tema claro/escuro.
// As escolhas ficam salvas no navegador e valem para todas as páginas.
(function(){
  const KEY='a11y-portfolio', MIN=.7, MAX=1.5, STEP=.05;
  const st=Object.assign({z:1,hc:false,dark:false},JSON.parse(localStorage.getItem(KEY)||'{}'));
  delete st.motion; // a opção de desligar animações foi retirada
  st.z=Math.min(MAX,Math.max(MIN,Math.round(st.z*20)/20));
  const root=document.documentElement;
  const pct=()=>Math.round(st.z*100);
  function apply(){
    root.classList.toggle('theme-dark',st.dark);
    root.classList.toggle('hc',st.hc);
    document.body.style.zoom=st.z;
    const bar=document.getElementById('a11y');
    if(bar){bar.style.zoom=1/st.z;
      bar.querySelector('.zv').textContent=pct()+'%';
      bar.querySelector('[data-a="minus"]').disabled=st.z<=MIN+.001;
      bar.querySelector('[data-a="plus"]').disabled=st.z>=MAX-.001;
      bar.querySelector('[data-a="hc"]').setAttribute('aria-pressed',st.hc);
      const sw=bar.querySelector('[data-a="theme"]');sw.setAttribute('aria-checked',st.dark);
      sw.title=st.dark?'Tema escuro ativo. Clique para o tema claro':'Tema claro ativo. Clique para o tema escuro';}
    localStorage.setItem(KEY,JSON.stringify(st));
    dispatchEvent(new Event('resize'));
  }
  // ícones Tabler (traço)
  const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const icons={
    minus:svg('<path d="M4 19v-10.5a3.5 3.5 0 1 1 7 0v10.5"/><path d="M4 13h7"/><path d="M15 13h6"/>'),
    plus:svg('<path d="M4 19v-10.5a3.5 3.5 0 1 1 7 0v10.5"/><path d="M4 13h7"/><path d="M18 10v6"/><path d="M15 13h6"/>'),
    hc:svg('<circle cx="12" cy="12" r="9"/><path d="M12 17a5 5 0 0 0 0-10v10" fill="currentColor"/>'),
    sun:svg('<circle cx="12" cy="12" r="4"/><path d="M3 12h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7-.7.7m0 11.4.7.7m-12.1-.7-.7.7"/>'),
    moon:svg('<path d="M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z"/>')
  };
  function build(){
    const bar=document.createElement('div');
    bar.id='a11y';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Acessibilidade');
    bar.innerHTML=`
      <div class="a11y-g" role="group" aria-label="Tamanho do texto">
        <button class="a11y-b" data-a="minus" title="Diminuir texto (5%)" aria-label="Diminuir texto">${icons.minus}</button>
        <span class="zv" aria-live="polite" title="Tamanho do texto">100%</span>
        <button class="a11y-b" data-a="plus" title="Aumentar texto (5%)" aria-label="Aumentar texto">${icons.plus}</button>
      </div>
      <i class="a11y-sep"></i>
      <button class="a11y-b" data-a="hc" title="Alto contraste" aria-label="Alto contraste" aria-pressed="false">${icons.hc}</button>
      <i class="a11y-sep"></i>
      <button class="a11y-sw" data-a="theme" role="switch" aria-checked="false" aria-label="Tema escuro">
        <span class="t-sun">${icons.sun}</span><span class="t-moon">${icons.moon}</span><span class="knob"></span>
      </button>`;
    bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a;
      if(a==='minus')st.z=Math.max(MIN,+(st.z-STEP).toFixed(2));
      if(a==='plus')st.z=Math.min(MAX,+(st.z+STEP).toFixed(2));
      if(a==='hc')st.hc=!st.hc;
      if(a==='theme')st.dark=!st.dark;
      apply();});
    document.body.appendChild(bar);
  }
  // aplica o tema antes de desenhar, para não piscar
  root.classList.toggle('theme-dark',st.dark);root.classList.toggle('hc',st.hc);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{build();apply()});else{build();apply()}
})();
