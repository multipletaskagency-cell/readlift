// Readlift Agency — script.js

document.addEventListener('DOMContentLoaded', function () {

  // ── Active nav link ──────────────────────────
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // ── Mobile nav toggle ────────────────────────
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { navLinks.classList.remove('open'); });
    });
  }

  // ── Scroll reveal ────────────────────────────
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  // ── Contact form ─────────────────────────────
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name    = (form.querySelector('#name')    || {}).value || '';
      const email   = (form.querySelector('#email')   || {}).value || '';
      const service = (form.querySelector('#service') || {}).value || '';
      const message = (form.querySelector('#message') || {}).value || '';
      if (!name.trim() || !email.trim() || !message.trim()) return;
      const subject = encodeURIComponent('Book Marketing Enquiry — ' + name);
      const body    = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email +
        (service ? '\nService Interest: ' + service : '') +
        '\n\nMessage:\n' + message
      );
      window.location.href = 'mailto:readliftagency@gmail.com?subject=' + subject + '&body=' + body;
      form.reset();
      if (success) { success.style.display = 'block'; setTimeout(function () { success.style.display = 'none'; }, 7000); }
    });
  }

});
