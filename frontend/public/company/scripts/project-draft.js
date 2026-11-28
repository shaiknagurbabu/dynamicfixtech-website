(() => {
  const form = document.querySelector('#brief-form');
  if (!form) return;

  const save = document.querySelector('#save-brief-draft');
  const restore = document.querySelector('#restore-brief-draft');
  const remove = document.querySelector('#delete-brief-draft');
  const controls = document.querySelector('#brief-draft-controls');
  const status = document.querySelector('#brief-draft-status');
  const fields = ['person', 'company', 'type', 'timeline', 'goal'];
  const features = [...form.querySelectorAll('input[name="feature"]')];
  const key = 'dynamicfix-project-brief-draft-v1';

  function report(message) {
    status.hidden = false;
    status.textContent = message;
  }

  function readDraft() {
    const draft = JSON.parse(localStorage.getItem(key) || 'null');
    return draft && typeof draft === 'object' && Array.isArray(draft.features) ? draft : null;
  }

  save.addEventListener('click', () => {
    const draft = Object.fromEntries(fields.map((name) => [name, form.elements.namedItem(name).value]));
    draft.features = features.filter((item) => item.checked).map((item) => item.value);
    try {
      localStorage.setItem(key, JSON.stringify(draft));
      controls.hidden = false;
      report('Draft saved in this browser. Saving again replaces it.');
    } catch {
      report('This browser could not save the draft.');
    }
  });

  restore.addEventListener('click', () => {
    try {
      const draft = readDraft();
      if (!draft) {
        controls.hidden = true;
        report('No saved draft was found.');
        return;
      }
      for (const name of fields) {
        form.elements.namedItem(name).value = typeof draft[name] === 'string' ? draft[name] : '';
      }
      for (const item of features) item.checked = draft.features.includes(item.value);
      form.dispatchEvent(new Event('input', { bubbles: true }));
      report('Draft restored. Select Preview brief to continue.');
    } catch {
      report('This browser could not restore the draft.');
    }
  });

  remove.addEventListener('click', () => {
    try {
      localStorage.removeItem(key);
      controls.hidden = true;
      report('Saved draft deleted. The current form is still available.');
      save.focus();
    } catch {
      report('This browser could not delete the saved draft.');
    }
  });

  save.hidden = false;
  try {
    controls.hidden = !readDraft();
  } catch {
    controls.hidden = true;
  }
})();
