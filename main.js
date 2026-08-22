document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const langSelect = document.getElementById('language-select');
  
  // --- THEME LOGIC ---
  const currentTheme = localStorage.getItem('theme') || 'light';
  if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark-theme');
    if (themeToggle) themeToggle.textContent = 'MODE: DARK';
  } else {
    document.documentElement.classList.remove('dark-theme');
    if (themeToggle) themeToggle.textContent = 'MODE: LIGHT';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark-theme');
      if (document.documentElement.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = 'MODE: DARK';
      } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = 'MODE: LIGHT';
      }
    });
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
});
