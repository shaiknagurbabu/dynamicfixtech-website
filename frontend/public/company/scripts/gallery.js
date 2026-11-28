(() => {
  const track = document.querySelector('#gallery-track');
  if (!track) return;

  const controls = document.querySelector('.gallery-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const cards = [...track.children];

  function syncControls() {
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  }

  function move(direction) {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const stride = cards[0].getBoundingClientRect().width + gap;
    const index = Math.round(track.scrollLeft / stride) + direction;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: index * stride, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  controls.hidden = false;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', syncControls, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  window.addEventListener('resize', syncControls);
  syncControls();
})();
