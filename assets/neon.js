(() => {
  const menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  const box = document.getElementById('privacy-note'), ok = document.getElementById('privacy-ok'), reopen = document.getElementById('privacy-open');
  function setMenu(v){
    menu.setAttribute('aria-expanded', String(v));
    menu.textContent=v?'Zamknij':'Menu';
    nav.classList.toggle('visible',v);
  }
  menu.addEventListener('click',()=>setMenu(!nav.classList.contains('visible')));
  document.addEventListener('click',e=>{ if(e.target!==menu)setMenu(false); });
  let manual=false;
  function show() {
    box.hidden=false;
    document.body.style.paddingBottom=(box.offsetHeight+25)+'px';
  }
  const size=()=>{ if(!box.hidden)document.body.style.paddingBottom=(box.offsetHeight+25)+'px'; };
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(box);
  window.addEventListener('resize',size);
  function close(){
    try{localStorage.setItem('privacy-ok','1');}catch{}
    box.hidden=true; document.body.style.paddingBottom='';
    box.querySelector('details').open=false;
    if(manual){reopen.focus();manual=false;}
  }
  ok.addEventListener('click',close);
  reopen.addEventListener('click',()=>{manual=true;show();ok.focus({preventScroll:true});});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(nav.classList.contains('visible')){setMenu(false);menu.focus();}
      else if(!box.hidden) close();
    }
  });
  let seen=false;
  try{seen=localStorage.getItem('privacy-ok')==='1';}catch{}
  if(!seen)show();
})();
