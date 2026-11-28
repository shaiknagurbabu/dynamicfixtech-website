(() => {
  const search = document.querySelector('#directory-search');
  if (!search) return;

  const input = document.querySelector('#directory-query');
  const status = document.querySelector('#directory-status');
  const empty = document.querySelector('#directory-empty');
  const entries = [...document.querySelectorAll('#directory-results article')].map((element) => ({
    element,
    searchable: (element.textContent + ' ' + element.dataset.keywords).toLowerCase(),
  }));

  function filter() {
    const terms = input.value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    let count = 0;
    for (const { element, searchable } of entries) {
      element.hidden = !terms.every((term) => searchable.includes(term));
      if (!element.hidden) count += 1;
    }
    status.textContent = count + (count === 1 ? ' result' : ' results');
    empty.hidden = count !== 0;
  }

  search.hidden = false;
  input.value = (new URLSearchParams(window.location.search).get('q') || '').slice(0, 120);
  input.addEventListener('input', filter);
  filter();
})();
