(() => {
  const controls = document.querySelector('#compare-controls');
  if (!controls) return;

  const options = [...controls.querySelectorAll('input')];
  const cells = [...document.querySelectorAll('[data-project]')];
  const status = document.querySelector('#compare-status');

  function update() {
    const selected = options.filter((option) => option.checked);
    const projects = new Set(selected.map((option) => option.value));
    for (const cell of cells) cell.hidden = !projects.has(cell.dataset.project);
    for (const option of options) option.disabled = selected.length === 1 && option.checked;
    status.textContent = selected.length + (selected.length === 1 ? ' project type shown' : ' project types shown');
  }

  controls.hidden = false;
  status.hidden = false;
  controls.addEventListener('change', update);
  update();
})();
