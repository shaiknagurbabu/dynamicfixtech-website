(() => {
  const form = document.querySelector('#enquiry');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.namedItem('name');
    const details = form.elements.namedItem('details');
    const service = form.elements.namedItem('service').value;
    const solution = form.elements.namedItem('solution').value;

    name.value = name.value.trim();
    details.value = details.value.trim();
    if (!form.reportValidity()) return;

    const message = [
      'Hello DynamicFix, I would like to discuss a project.',
      '',
      'Name: ' + name.value,
      'Service: ' + service,
    ];
    const company = form.elements.namedItem('company').value.trim();
    const timeline = form.elements.namedItem('timeline').value;
    if (company) message.push('Company: ' + company);
    if (timeline) message.push('Timeline: ' + timeline);
    if (solution) message.push('Solution: ' + solution);
    message.push('Project details: ' + details.value);

    const whatsapp = new URL(form.action);
    whatsapp.searchParams.set('text', message.join('\n'));
    window.location.assign(whatsapp.href);
  });
})();
