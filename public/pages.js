/* Catalyst subpage motion: reveals the shared components as they scroll into view. */
(function(){
  var PRM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!('IntersectionObserver' in window)||PRM)return;
  document.documentElement.classList.add('pp-js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  var idx={};
  document.querySelectorAll('.pg-cases-grid,.pg-three-grid,.pg-cases .pp-head,.pg-three .pp-head,.pp-who .pp-wrap,.pp-marquee,.pp-intensive').forEach(function(el){
    if(!el.classList.contains('pg-cases-grid')&&!el.classList.contains('pg-three-grid')){el.classList.add('pp-rise');}
    io.observe(el);
  });
})();
