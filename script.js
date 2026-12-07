// MiraBoard — minimal interactions

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navActions = document.querySelector('.nav-actions');

  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('mobile-open');
      if (isOpen) {
        navLinks.classList.remove('mobile-open');
        navActions.classList.remove('mobile-open');
        toggle.classList.remove('open');
      } else {
        navLinks.classList.add('mobile-open');
        navActions.classList.add('mobile-open');
        toggle.classList.add('open');
      }
    });
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        navLinks.classList.remove('mobile-open');
        navActions.classList.remove('mobile-open');
        toggle.classList.remove('open');
      }
    });
  });

  // Subtle reveal on scroll for cards
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.dash-card, .feature-card, .step, .audience-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});
