(() => {
  const form = document.querySelector('#brief-form');
  if (!form) return;

  const preview = document.querySelector('#brief-text');
  const status = document.querySelector('#brief-status');
  const actions = document.querySelector('#brief-actions');
  const share = document.querySelector('#share-brief');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of ['person', 'goal']) {
      const input = form.elements.namedItem(field);
      input.value = input.value.trim();
    }
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const lines = [
      'DynamicFix project brief',
      '',
      'Name: ' + fields.get('person'),
      'Project type: ' + fields.get('type'),
    ];
    const company = fields.get('company').trim();
    const timeline = fields.get('timeline');
    const features = fields.getAll('feature');
    if (company) lines.push('Company: ' + company);
    if (timeline) lines.push('Timeline: ' + timeline);
    if (features.length) lines.push('', 'Features:', ...features.map((feature) => '- ' + feature));
    lines.push('', 'Project goal:', fields.get('goal'));

    preview.textContent = lines.join('\n');
    const whatsapp = new URL(form.action);
    whatsapp.searchParams.set('text', preview.textContent);
    share.href = whatsapp.href;
    preview.hidden = false;
    actions.hidden = false;
    status.textContent = 'Your brief is ready to copy, download, print, or share.';
    preview.focus();
  });

  form.addEventListener('input', () => {
    if (actions.hidden) return;
    actions.hidden = true;
    status.textContent = 'Select Preview brief again to include your changes.';
  });

  document.querySelector('#download-brief').addEventListener('click', () => {
    const blob = new Blob([preview.textContent + '\n'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'DynamicFix_Project_Brief.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  document.querySelector('#copy-brief').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preview.textContent);
      status.textContent = 'Brief copied to the clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(preview);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'Automatic copy is unavailable. You can select and copy the brief above.';
    }
  });

  document.querySelector('#print-brief').addEventListener('click', () => window.print());
})();
