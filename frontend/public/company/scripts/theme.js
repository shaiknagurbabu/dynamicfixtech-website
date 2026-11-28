(() => {
  const key = 'dynamicfix-site-theme';
  const device = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference = 'system';

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // System appearance still works with browser storage disabled.
  }

  function apply() {
    root.dataset.theme = preference === 'system' ? (device.matches ? 'dark' : 'light') : preference;
  }

  apply();
  device.addEventListener('change', apply);

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('#site-theme');
    if (!control) return;
    control.value = preference;
    control.closest('label').hidden = false;
    control.addEventListener('change', () => {
      preference = control.value;
      apply();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The selected appearance still applies to this page.
      }
    });
  });
})();
