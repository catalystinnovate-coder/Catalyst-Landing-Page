/* Catalyst shared header behaviour: mobile menu, glass/hide/progress, hover pill, footer wordmark. Extracted from the homepage. */
(function(){
/* ── MOBILE NAV ── */
window.closeMobileNav=closeMobileNav;
function closeMobileNav() {
  const nav = document.getElementById('mobile-nav');
  const burger = document.getElementById('hamburger');
  if (nav) nav.classList.remove('open');
  if (burger) { burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  document.body.style.overflow = '';
}
const hamburgerBtn = document.getElementById('hamburger');
if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', function() {
    const overlay = document.getElementById('mobile-nav');
    const isOpen = overlay.classList.contains('open');
    if (isOpen) {
      closeMobileNav();
    } else {
      overlay.classList.add('open');
      this.classList.add('open');
      this.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  });
  document.addEventListener('keydown', function(e) {
    const overlay = document.getElementById('mobile-nav');
    if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) { closeMobileNav(); hamburgerBtn.focus(); }
  });
  window.matchMedia('(min-width: 769px)').addEventListener('change', function(e) { if (e.matches) closeMobileNav(); });
}


})();
/* header: glass on scroll, hide on scroll-down, progress hairline */
(function(){
  var nav=document.querySelector('.site-nav');if(!nav)return;
  var burger=document.getElementById('hamburger'),lastY=window.scrollY,ticking=false,darkEls=[].slice.call(document.querySelectorAll('[data-nav="dark"]'));
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function update(){
    var y=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight;
    nav.classList.toggle('is-scrolled',y>24);
    var dark=false;darkEls.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<=48&&r.bottom>=48)dark=true;});
    nav.setAttribute('data-theme',dark?'dark':'light');
    nav.style.setProperty('--p',max>0?Math.min(1,Math.max(0,y/max)).toFixed(4):0);
    var down=y>lastY+4,up=y<lastY-4;
    var locked=still||nav.querySelector('.has-dropdown.open')||(burger&&burger.classList.contains('open'))||nav.querySelector(':focus-visible');
    if(y<160||up||locked)nav.classList.remove('is-hidden');else if(down)nav.classList.add('is-hidden');
    if(down||up)lastY=y;
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
  update();
})();
/* header: hover indicator glides between links */
(function(){
  var ul=document.querySelector('.nav-links'),ind=ul&&ul.querySelector('.nav-indicator');if(!ind)return;
  function to(li){
    if(!ind.classList.contains('on')){ind.style.transition='none';}
    ind.style.setProperty('--x',li.offsetLeft+'px');ind.style.setProperty('--w',li.offsetWidth+'px');
    void ind.offsetWidth;ind.style.transition='';ind.classList.add('on');
  }
  [].forEach.call(ul.children,function(li){
    if(li===ind||li.classList.contains('sep'))return;
    li.addEventListener('mouseenter',function(){to(li);});
    li.addEventListener('focusin',function(){to(li);});
  });
  ul.addEventListener('mouseleave',function(){ind.classList.remove('on');});
  ul.addEventListener('focusout',function(e){if(!ul.contains(e.relatedTarget))ind.classList.remove('on');});
})();
/* footer: wordmark letters rise in once */
(function(){
  var mark=document.querySelector('.footer-mark');if(!mark)return;
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.documentElement.classList.add('hf-js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){mark.classList.add('in');io.disconnect();}});},{threshold:0.35});
  io.observe(mark);
})();

