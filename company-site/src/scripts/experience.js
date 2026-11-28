(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const filters = document.querySelector('.solution-filters');
  const solutions = [...document.querySelectorAll('[data-category]')];
  const status = document.querySelector('#filter-status');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  menu.hidden = false;
  menu.addEventListener('click', () => {
    setMenu(menu.getAttribute('aria-expanded') === 'false');
  });
  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  for (const link of nav.querySelectorAll('a')) {
    link.addEventListener('click', () => {
      if (!nav.classList.contains('is-open')) return;
      setMenu(false);

    });
  }

  const filterButtons = filters ? [...filters.querySelectorAll('button')] : [];
  if (filters) filters.hidden = false;
  for (const button of filterButtons) {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      for (const option of filterButtons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      let count = 0;
      for (const solution of solutions) {
        solution.hidden = category !== 'all' && solution.dataset.category !== category;
        if (!solution.hidden) count += 1;
      }
      status.textContent = count + ' solution examples shown.';
    });
  }

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });
  for (const element of document.querySelectorAll('.cards article, .process li')) {
    observer.observe(element);
  }
})();
