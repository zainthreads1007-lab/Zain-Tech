// app.js - theme toggle, mobile menu, reveal on scroll and simple contact form behavior

(function(){
  // Elements
  const THEME_KEY = 'zain-theme';
  const root = document.documentElement;
  const themeToggleButtons = document.querySelectorAll('#theme-toggle, .theme-toggle');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const yearEls = document.querySelectorAll('#year, #year-2, #year-3, #year-4, #year-5, #year-6');

  // Set current year in footers
  const year = new Date().getFullYear();
  yearEls.forEach(e => e && (e.textContent = year));

  // Init theme from localStorage or prefers-color-scheme
  function initTheme(){
    const stored = localStorage.getItem(THEME_KEY);
    if(stored){
      root.setAttribute('data-theme', stored);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
    updateToggleIcon();
  }

  function updateToggleIcon(){
    const current = root.getAttribute('data-theme');
    themeToggleButtons.forEach(btn => {
      if(!btn) return;
      btn.textContent = current === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-pressed', current === 'dark');
    });
  }

  function toggleTheme(){
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    updateToggleIcon();
  }

  themeToggleButtons.forEach(btn => {
    btn && btn.addEventListener('click', toggleTheme);
  });

  // Mobile menu open/close
  if(hamburger){
    hamburger.addEventListener('click', () => {
      if(!nav) return;
      nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
      // simple animation for mobile nav
      nav.style.flexDirection = 'column';
      nav.style.gap = '10px';
      nav.style.background = 'var(--panel)';
      nav.style.padding = '12px';
      nav.style.position = 'absolute';
      nav.style.right = '16px';
      nav.style.top = '64px';
      nav.style.borderRadius = '10px';
      nav.style.boxShadow = 'var(--card-shadow)';
    });
  }

  // Scroll reveal using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => observer.observe(r));

  // Smooth anchor link scrolling
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href') || '';
    if(href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });

  // Simple contact form handling (client-side only)
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(evt){
      evt.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')?.trim();
      const email = data.get('email')?.trim();
      const message = data.get('message')?.trim();
      const status = document.getElementById('form-status');
      if(!name || !email || !message){
        status.textContent = 'Please fill required fields.';
        return;
      }
      // Note: This example doesn't send to server. Hook this up to your backend or Formspree.
      status.textContent = 'Sending…';
      setTimeout(() => {
        form.reset();
        status.textContent = 'Thanks! We received your message — we will be in touch.';
      }, 900);
    });
  }

  // Initialize
  initTheme();
})();



  
      