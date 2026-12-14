/* Prime Ageless Fit — shared funnel script.
   ALL links and prices live here. Change once, every page updates. */
window.PRIME = {
  CURRENCY: '$',
  COACH_NAME: 'Erik',
  SUPPORT_EMAIL: 'support@primeagelessfit.com',
  PIXEL_ID: '1898149967789043',

  // Front end: The Exit Plan (Weeks 1+2). Test $17 first, then $27.
  FRONT_PRICE: 17,
  FRONT_COMPARE: 94,
  // TODO: create the $17 "Exit Plan" product in Hotmart and paste its checkout link here.
  FRONT_CHECKOUT: 'https://pay.hotmart.com/S102099559G?checkoutMode=10&bid=1794971055127',

  BUMP_PRICE: 9,          // Exit Plan Kitchen — set as order bump inside Hotmart
  PHASE2_PRICE: 47,       // Upsell: Greek Goddess = Phase 2 (one-click widget)
  PHASE2_COMPARE: 94,
  LITE_PRICE: 19,         // Downsell: Phase 2, Week 1 only (one-click widget)
  CIRCLE_PRICE: 29,       // monthly
  // TODO: Hotmart subscription link for the Circle.
  CIRCLE_CHECKOUT: '',
  COACHING_PRICE: 497,    // founding price, 5 spots

  // VSL: leave '' until the new Exit Plan VSL is recorded — the page shows a placeholder.
  VSL_SRC: '',
  VSL_POSTER: '',
  VSL_CAPTIONS: '',
  // Phase 2 upsell video (separate slot: <div class="vsl" data-vsl="phase2">)
  PHASE2_VSL_SRC: '',
  PHASE2_VSL_POSTER: ''
};

(function(){
  const P = window.PRIME;
  const money = n => P.CURRENCY + n;
  const fill = (sel, v) => document.querySelectorAll(sel).forEach(el => el.textContent = v);
  fill('[data-front]', money(P.FRONT_PRICE));
  fill('[data-front-was]', money(P.FRONT_COMPARE));
  fill('[data-bump]', money(P.BUMP_PRICE));
  fill('[data-phase2]', money(P.PHASE2_PRICE));
  fill('[data-phase2-was]', money(P.PHASE2_COMPARE));
  fill('[data-lite]', money(P.LITE_PRICE));
  fill('[data-circle]', money(P.CIRCLE_PRICE));
  fill('[data-coaching]', money(P.COACHING_PRICE));
  fill('[data-coach]', P.COACH_NAME);
  fill('[data-year]', new Date().getFullYear());
  document.querySelectorAll('[data-support]').forEach(a => { a.textContent = P.SUPPORT_EMAIL; a.href = 'mailto:' + P.SUPPORT_EMAIL; });

  function track(ev, params){
    try { if (window.fbq) fbq('track', ev, params || {}); } catch(e){}
  }
  window.primeTrack = track;

  // Front-end buy buttons
  document.querySelectorAll('[data-buy="front"]').forEach(a => {
    a.href = P.FRONT_CHECKOUT; a.rel = 'noopener';
    a.addEventListener('click', () => track('InitiateCheckout', {value: P.FRONT_PRICE, currency: 'USD', content_name: 'The Exit Plan'}));
  });
  // Circle (monthly) buttons
  document.querySelectorAll('[data-buy="circle"]').forEach(a => {
    if (P.CIRCLE_CHECKOUT) { a.href = P.CIRCLE_CHECKOUT; a.rel = 'noopener'; }
    a.addEventListener('click', () => track('InitiateCheckout', {value: P.CIRCLE_PRICE, currency: 'USD', content_name: 'Exit Plan Circle'}));
  });
  // Buttons that scroll to the Hotmart one-click widget on upsell pages
  document.querySelectorAll('[data-scroll-widget]').forEach(a => {
    a.addEventListener('click', e => {
      const w = document.getElementById('hotmart-sales-funnel');
      if (w) { e.preventDefault(); w.scrollIntoView({behavior: 'smooth', block: 'center'}); }
    });
  });

  // VSL slot: real video if VSL_SRC is set, otherwise a calm placeholder
  document.querySelectorAll('[data-vsl]').forEach(box => {
    const k = box.dataset.vsl === 'phase2' ? 'PHASE2_VSL' : 'VSL';
    const src = P[k + '_SRC'], poster = P[k + '_POSTER'], caps = k === 'VSL' ? P.VSL_CAPTIONS : '';
    if (!src) return;
    box.classList.remove('is-preview');
    box.innerHTML = '<video controls playsinline preload="metadata"' + (poster ? ' poster="' + poster + '"' : '') + '>' +
      '<source src="' + src + '" type="video/mp4">' +
      (caps ? '<track kind="captions" srclang="en" label="English" src="' + caps + '" default>' : '') + '</video>';
    const v = box.querySelector('video');
    let started = false;
    v.addEventListener('play', () => { if (!started) { started = true; track('VideoStart'); } });
  });

  // Sticky CTA: show once the first hero button scrolls away
  const sticky = document.querySelector('.sticky'), hero = document.querySelector('[data-hero-cta]');
  if (sticky && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => sticky.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(hero);
  }

  // Gentle reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
    document.querySelectorAll('.rev').forEach(el => io.observe(el));
  } else document.querySelectorAll('.rev').forEach(el => el.classList.add('in'));
})();
