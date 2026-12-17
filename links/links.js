// Página de links: botão de compartilhar.
(function(){
  const $=s=>document.querySelector(s);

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
