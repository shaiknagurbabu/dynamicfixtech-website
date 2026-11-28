(() => {
  const form = document.querySelector('#support-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of ['person', 'project', 'issue']) {
      const input = form.elements.namedItem(field);
      input.value = input.value.trim();
    }
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const message = [
      'Hello DynamicFix, I need project support.',
      '',
      'Name: ' + fields.get('person'),
      'Project: ' + fields.get('project'),
      'Area: ' + fields.get('area'),
      'Issue: ' + fields.get('issue'),
    ].join('\n');
    const whatsapp = new URL(form.action);
    whatsapp.searchParams.set('text', message);
    window.location.assign(whatsapp.href);
  });
})();
