(() => {
  const form = document.querySelector('#support-form');
  if (!form) return;

  const preview = document.querySelector('#support-preview');
  const message = document.querySelector('#support-message');
  const status = document.querySelector('#support-status');
  const whatsappLink = document.querySelector('#support-whatsapp');
  const download = document.querySelector('#support-download');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of ['person', 'project', 'issue']) {
      const input = form.elements.namedItem(field);
      input.value = input.value.trim();
    }
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const lines = [
      'Hello DynamicFix, I need project support.',
      '',
      'Name: ' + fields.get('person'),
      'Project: ' + fields.get('project'),
      'Area: ' + fields.get('area'),
    ];
    const impact = fields.get('impact');
    if (impact) lines.push('Impact: ' + impact);
    lines.push('', 'Issue:', fields.get('issue'));
    message.textContent = lines.join('\n');

    const whatsapp = new URL(form.action);
    whatsapp.searchParams.set('text', message.textContent);
    whatsappLink.href = whatsapp.href;
    download.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(message.textContent + '\n');
    preview.hidden = false;
    status.textContent = 'Your request is ready to download or send through WhatsApp.';
    message.focus();
  });

  form.addEventListener('input', () => {
    if (preview.hidden) return;
    preview.hidden = true;
    status.textContent = 'Select Preview request again to include your changes.';
  });
})();
