(() => {
  const viewer = document.querySelector('#gallery-viewer');
  if (!viewer) return;

  const cards = [...document.querySelectorAll('.gallery-card')];
  const image = document.querySelector('#viewer-image');
  const title = document.querySelector('#viewer-title');
  const caption = document.querySelector('#viewer-caption');
  const position = document.querySelector('#viewer-position');
  let index = 0;
  let opener;

  function showImage(requestedIndex) {
    index = (requestedIndex + cards.length) % cards.length;
    const card = cards[index];
    const source = card.querySelector('img');
    title.textContent = card.querySelector('h3').textContent;
    image.src = source.src;
    image.alt = source.alt;
    caption.textContent = card.querySelector('p').textContent;
    position.textContent = (index + 1) + ' of ' + cards.length;
  }

  for (const [cardIndex, card] of cards.entries()) {
    const button = card.querySelector('.gallery-open');
    button.disabled = false;
    button.addEventListener('click', () => {
      opener = button;
      showImage(cardIndex);
      viewer.showModal();
    });
  }
  document.querySelector('#viewer-close').addEventListener('click', () => viewer.close());
  document.querySelector('#viewer-previous').addEventListener('click', () => showImage(index - 1));
  document.querySelector('#viewer-next').addEventListener('click', () => showImage(index + 1));
  viewer.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showImage(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  viewer.addEventListener('close', () => opener?.focus());
})();
