(() => {
  const storageKey = 'bip-page-language';
  const supported = new Set(['en', 'ru', 'es', 'uk']);
  const saved = localStorage.getItem(storageKey);

  const setLanguage = (language) => {
    const next = supported.has(language) ? language : 'en';
    document.documentElement.lang = next;
    document.querySelectorAll('[data-lang]').forEach((element) => {
      element.hidden = element.dataset.lang !== next;
    });
    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === next));
    });
    document.title = document.body.getAttribute(`data-title-${next}`) ?? document.title;
    localStorage.setItem(storageKey, next);
  };

  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.setLang));
  });

  setLanguage(saved ?? 'en');
})();
