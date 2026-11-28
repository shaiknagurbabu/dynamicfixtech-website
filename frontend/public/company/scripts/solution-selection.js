(() => {
  const form = document.querySelector('#enquiry');
  if (!form) return;

  const service = form.elements.namedItem('service');
  const solution = form.elements.namedItem('solution');
  const context = document.querySelector('#project-context');

  function selectSolution(value = '') {
    solution.value = value;
    context.hidden = !value;
    context.textContent = value ? 'Selected solution: ' + value : '';
  }

  for (const link of document.querySelectorAll('[data-service]')) {
    if (link.getAttribute('href') !== '#contact') continue;
    link.addEventListener('click', () => {
      service.value = link.dataset.service;
      selectSolution(link.dataset.solution);
    });
  }

  const params = new URLSearchParams(window.location.search);
  const requestedService = params.get('service');
  if ([...service.options].some((option) => option.value && option.value === requestedService)) {
    service.value = requestedService;
    selectSolution((params.get('solution') || '').slice(0, 150));
  }

  service.addEventListener('change', () => selectSolution());
})();
