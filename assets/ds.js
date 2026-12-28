/* دخول متتابع عند التمرير، وخلاص. */
const els = [...document.querySelectorAll('.r')];
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target;
    const sibs = [...el.parentElement.children].filter(c=>c.classList.contains('r'));
    el.style.transitionDelay = (sibs.indexOf(el)*70)+'ms';
    el.classList.add('in');
    io.unobserve(el);
    setTimeout(()=>{ el.classList.remove('r','in'); el.style.transitionDelay=''; }, 1100);
  });
},{rootMargin:'0px 0px -8% 0px'});
els.forEach(el=>io.observe(el));
