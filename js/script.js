/* ================================================================
   CONVENIÊNCIA LOMBADA — script.js
   JavaScript puro. Preloader, header dinâmico, menu mobile,
   scroll reveal, parallax leve, efeito ripple, formulário -> WhatsApp,
   botão voltar ao topo.
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. preloader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('done'), 300);
  });

  /* ---------- 2. header dinâmico ---------- */
  const header = document.getElementById('site-header');
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- 3. menu mobile ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 4. scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), (i % 6) * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- 5. parallax leve no hero ---------- */
  const heroMedia = document.querySelector('.hero-media img');
  if (heroMedia) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroMedia.style.transform = `translateY(${y * 0.15}px) scale(1.06)`;
      }
    }, { passive: true });
  }

  /* ---------- 6. efeito ripple nos botões ---------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple-el';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- 7. botão voltar ao topo ---------- */
  const backToTop = document.getElementById('back-to-top');
  const toggleBackToTop = () => backToTop.classList.toggle('show', window.scrollY > 600);
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 8. formulário de contato -> WhatsApp ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('f-nome').value.trim();
      const telefone = document.getElementById('f-telefone').value.trim();
      const mensagem = document.getElementById('f-mensagem').value.trim();

      let texto = `Olá! Meu nome é ${nome}.`;
      if (telefone) texto += ` Meu telefone é ${telefone}.`;
      if (mensagem) texto += ` ${mensagem}`;

      const url = `https://wa.me/5548996705425?text=${encodeURIComponent(texto)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- 9. ano atual no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
