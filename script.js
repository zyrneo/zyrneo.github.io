const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const languageButton = document.querySelector('#language-toggle');

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('portfolio-theme', theme);
}

function setLanguage(language) {
  root.lang = language === 'en' ? 'en' : 'zh-Hant';
  document.querySelectorAll('[data-zh][data-en]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  localStorage.setItem('portfolio-language', language);
}

setTheme(localStorage.getItem('portfolio-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
setLanguage(localStorage.getItem('portfolio-language') || 'zh');

themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
languageButton.addEventListener('click', () => setLanguage(root.lang === 'en' ? 'zh' : 'en'));

const animatedItems = document.querySelectorAll('.news-list article, .work-card, .bio-copy, footer');
animatedItems.forEach((item) => item.classList.add('reveal-item'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
animatedItems.forEach((item) => observer.observe(item));
