document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const langSelect = document.getElementById('language-select');
  
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.remove();
  }

  // --- LANGUAGE LOGIC ---
  function updateLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
    
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (typeof translations !== 'undefined' && translations[key] && translations[key][lang]) {
        el.innerHTML = translations[key][lang];
      }
    });
  }

  const currentLang = localStorage.getItem('language') || 'alanian';
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener('change', (e) => {
      updateLanguage(e.target.value);
    });
  }
  updateLanguage(currentLang);

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
  elementsToAnimate.forEach(el => {
    observer.observe(el);
  });

  // --- RSVP FORM LOGIC ---
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');
  
  if (rsvpForm && rsvpSuccess) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simulate form submission
      rsvpForm.style.display = 'none';
      rsvpSuccess.style.display = 'block';
      // Animate success message in
      rsvpSuccess.style.animation = 'slideIn 0.5s ease forwards';
    });
  }
});
