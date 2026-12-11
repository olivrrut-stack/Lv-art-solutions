(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function set(o){nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)}
  btn.addEventListener('click',function(){set(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus()}});
  document.addEventListener('click',function(e){if(!e.target.closest('.top'))set(false)});
  matchMedia('(min-width:1180px)').addEventListener('change',function(){set(false)});

  /* Gallery row: arrow buttons scroll it; they disable at either end */
  var reel=document.getElementById('reel'),arrows=document.querySelectorAll('.gal-head .arrow');
  if(reel&&arrows.length===2){
    var upd=function(){var max=reel.scrollWidth-reel.clientWidth-2;arrows[0].disabled=reel.scrollLeft<=2;arrows[1].disabled=reel.scrollLeft>=max};
    [].forEach.call(arrows,function(b){b.addEventListener('click',function(){reel.scrollBy({left:+b.dataset.dir*reel.clientWidth*.8,behavior:reduce?'auto':'smooth'})})});
    reel.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  }

  /* Full-size viewer for every photo marked .lb-open (services + gallery) */
  var lb=document.getElementById('lb');
  if(lb&&lb.showModal){
    var items=[].slice.call(document.querySelectorAll('.lb-open')),cur=0,lbImg=document.getElementById('lb-img'),lbCap=document.getElementById('lb-cap'),lbN=document.getElementById('lb-n'),x0=null;
    var show=function(i){cur=(i+items.length)%items.length;var b=items[cur];lbImg.src=b.dataset.full;lbImg.alt=b.querySelector('img').alt;lbCap.textContent=b.dataset.cap;lbN.textContent=(cur+1)+' / '+items.length};
    items.forEach(function(b,i){b.addEventListener('click',function(){show(i);lb.showModal()})});
    lb.addEventListener('click',function(e){var s=e.target.closest('[data-step]');if(s){show(cur+ +s.dataset.step);return}if(e.target.closest('.lb-close')||e.target===lb||e.target.tagName==='FIGURE')lb.close()});
    lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1)});
    lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))});
    lb.addEventListener('close',function(){lbImg.removeAttribute('src')});
  }

  if(!('IntersectionObserver' in window))return;
  /* current section in the nav */
  var links={};[].forEach.call(document.querySelectorAll('.nav a'),function(a){var h=a.getAttribute('href');if(h.charAt(0)==='#')links[h.slice(1)]=a});
  var spy=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var id=en.target.id;[].forEach.call(document.querySelectorAll('.nav a'),function(a){a.removeAttribute('aria-current')});if(id&&links[id])links[id].setAttribute('aria-current','true')})},{rootMargin:'-35% 0px -60% 0px'});
  ['about','services','project','experience','who','how','gallery','contact'].forEach(function(id){var e=document.getElementById(id);if(e)spy.observe(e)});
  if(reduce)return;
  /* reveal on scroll */
  var rv=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rv.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  [].forEach.call(document.querySelectorAll('main section:not(.hero):not(.gal) h2, .svc li, .shots figure, .steps li, .feat-grid > div:last-child, .exp-grid > div'),function(e,i){
    if(e.closest('.top'))return;
    if(e.matches('.svc li,.steps li')){e.style.setProperty('--d',(Array.prototype.indexOf.call(e.parentNode.children,e)*70)+'ms')}
    e.classList.add('rv');rv.observe(e)});
})();
