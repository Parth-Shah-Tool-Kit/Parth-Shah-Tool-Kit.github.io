(function(){
  var vids=document.querySelectorAll('.clip video, video.auto');
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){vids.forEach(function(v){v.removeAttribute('autoplay');v.pause();v.controls=true;});return;}
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    if(e.isIntersecting){v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(){v.controls=true;});}else{v.pause();}});},{threshold:.35});
  vids.forEach(function(v){io.observe(v);});
})();
(function(){
  var nav=document.querySelector('.nav');if(!nav)return;
  var t=nav.querySelector('.menu-toggle');
  if(t)t.addEventListener('click',function(){var o=nav.classList.toggle('open');t.setAttribute('aria-expanded',o);});
  var d=nav.querySelector('.has-drop'),b=d&&d.querySelector('button');
  if(b){
    b.addEventListener('click',function(e){e.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o);});
    document.addEventListener('click',function(e){if(!d.contains(e.target)){d.classList.remove('open');b.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){d.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});
  }
})();
