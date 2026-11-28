(() => {
  const summary = document.querySelector('#checklist-summary');
  if (!summary) return;

  const items = [...document.querySelectorAll('.checklist input[type="checkbox"]')];
  const count = document.querySelector('#checklist-count');
  const progress = document.querySelector('#checklist-progress');
  const storageStatus = document.querySelector('#checklist-storage');
  const reset = document.querySelector('#checklist-reset');
  const key = 'dynamicfix-readiness-checklist-v1';
  let stored = [];

  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(value)) stored = value;
  } catch {
    stored = [];
  }

  function update() {
    const completed = items.filter((item) => item.checked).map((item) => item.value);
    progress.value = completed.length;
    count.textContent = completed.length + ' of ' + items.length + ' prepared';
    reset.disabled = completed.length === 0;
    try {
      localStorage.setItem(key, JSON.stringify(completed));
      storageStatus.textContent = 'Progress is saved in this browser.';
    } catch {
      storageStatus.textContent = 'Progress is available until you close or reload this page.';
    }
  }

  for (const item of items) {
    item.checked = stored.includes(item.value);
    item.addEventListener('change', update);
  }
  reset.addEventListener('click', () => {
    for (const item of items) item.checked = false;
    update();
    items[0].focus();
  });

  summary.hidden = false;
  reset.hidden = false;
  progress.max = items.length;
  update();
})();
