(() => {
  const viewer = document.querySelector('.screen-viewer');
  if (!viewer.showModal) return;

  const original = viewer.querySelector('.original');
  const image = original.querySelector('img');
  const label = viewer.querySelector('.screen-label');
  let slides;
  let index;

  function show(position) {
    index = (position + slides.length) % slides.length;
    const slide = slides[index];
    original.href = slide.href;
    image.src = slide.href;
    image.alt = slide.querySelector('img').alt;
    label.textContent = `${slide.textContent.trim()} · ${index + 1}/${slides.length}`;
  }

  for (const app of document.querySelectorAll('.app-showcase')) {
    const screens = app.querySelectorAll('.app-screen');
    screens.forEach((link, position) => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        slides = screens;
        viewer.querySelector('h2').textContent = app.querySelector('h2').textContent;
        show(position);
        viewer.showModal();
      });
    });
  }

  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  let start;
  original.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  original.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(index + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });
})();
