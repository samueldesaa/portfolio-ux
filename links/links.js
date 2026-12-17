// Página de links: janela de prévia dos projetos e botão de compartilhar.
(function(){
  const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

  // ---------- janela de prévia ----------
  const dlg=$('#prev'),corpo=$('#pv-body');
  function tamanho(d){
    corpo.classList.toggle('cel',d==='cel');
    $$('#pv-dev button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===d));
  }
  $$('[data-prev]').forEach(b=>b.onclick=()=>{
    $('#pv-t').textContent=b.dataset.t;$('#pv-out').href=b.dataset.prev;
    const p=document.createElement('p'),f=document.createElement('iframe');p.textContent='Carregando…';
    f.title='Prévia: '+b.dataset.t;f.onload=()=>p.remove();f.src=b.dataset.prev;corpo.replaceChildren(p,f);
    tamanho('cel' in b.dataset?'cel':'pc');
    dlg.style.zoom=1/(parseFloat(document.body.style.zoom)||1); // não aumenta junto com o texto da página
    dlg.showModal();
  });
  $('#pv-dev').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tamanho(b.dataset.d)});
  $('#pv-x').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>corpo.replaceChildren());

  // ---------- compartilhar ----------
  $('#share').onclick=async()=>{
    const url='https://portfolio-ux-nine.vercel.app/links',s=$('#share span');
    try{
      if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:document.title,url});return}
      await navigator.clipboard.writeText(url);s.textContent='Link copiado';
    }catch(e){if(e.name==='AbortError')return;s.textContent=url.replace('https://','')}
    setTimeout(()=>s.textContent='Compartilhar esta página',3000);
  };
})();
