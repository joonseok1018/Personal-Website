/* =======================================
   NKDermaTech — Core Interactions
   - Mobile nav toggle
   - Active link highlight
   - Sticky header shadow
   - Reveal-on-scroll (robust + fallback)
   ======================================= */

(function(){
  const body = document.body;

  /* Mobile nav toggle */
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  if(btn && nav){
    const toggle = () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    };
    btn.addEventListener('click', toggle);

    // Close on link click
    nav.addEventListener('click', (e)=>{
      const t = e.target;
      if(t instanceof Element && t.tagName === 'A' && nav.classList.contains('open')){
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded','false');
      }
    });
  }

  /* Active link highlight */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a=>{
    const href = a.getAttribute('href') || '';
    if(href.endsWith(path)) a.classList.add('current');
  });

  /* Sticky header shadow */
  const onScroll = ()=>{
    if(window.scrollY > 6) body.classList.add('is-scrolled');
    else body.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  /* Reveal-on-scroll */
  const revealables = document.querySelectorAll('.reveal, .card, .kpi, .section h2, .section .sub, .hero .container');
  revealables.forEach(el => el.classList.add('reveal'));

  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, {threshold:0.12});
    revealables.forEach(el=>io.observe(el));
  } else {
    revealables.forEach(el=>el.classList.add('in'));
  }
})();
