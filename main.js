(function(){
  var d=document,root=d.documentElement;
  var burger=d.querySelector('.hamburger'),drawer=d.getElementById('mob-drawer'),overlay=d.getElementById('mob-overlay');
  if(!burger||!drawer||!overlay){return;}
  var closeBtn=drawer.querySelector('.mob-close');
  function open(){drawer.classList.add('open');overlay.classList.add('open');burger.setAttribute('aria-expanded','true');root.style.overflow='hidden';if(closeBtn){closeBtn.focus();}}
  function close(){drawer.classList.remove('open');overlay.classList.remove('open');burger.setAttribute('aria-expanded','false');root.style.overflow='';burger.focus();}
  burger.addEventListener('click',open);
  overlay.addEventListener('click',close);
  if(closeBtn){closeBtn.addEventListener('click',close);}
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('open')){close();}});
  drawer.addEventListener('click',function(e){if(e.target.closest('a')){root.style.overflow='';}});
  window.matchMedia('(min-width:769px)').addEventListener('change',function(m){if(m.matches&&drawer.classList.contains('open')){close();}});
})();
