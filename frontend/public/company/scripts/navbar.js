(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const tools = nav.querySelector('.nav-tools');
  const summary = tools.querySelector('summary');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open) tools.open = false;
  }

  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));

  nav.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (tools.open) {
      tools.open = false;
      summary.focus();
    } else if (nav.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!tools.contains(event.target)) tools.open = false;
  });

  for (const link of nav.querySelectorAll('a')) {
    link.addEventListener('click', () => setMenu(false));
  }
})();
