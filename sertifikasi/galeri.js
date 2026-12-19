(() => {
  const viewer = document.getElementById('viewer');
  if (!viewer.showModal) return;

  const stage = viewer.querySelector('.stage');
  const picture = stage.querySelector('img');
  const zoom = document.getElementById('zoom');
  const title = document.getElementById('viewer-title');
  const position = document.getElementById('position');
  let slides, index, start;

  function setZoom(enlarged, x = .5, y = .5) {
    const width = picture.clientWidth;
    stage.classList.toggle('zoomed', enlarged);
    zoom.setAttribute('aria-label', enlarged ? 'Perkecil gambar' : 'Perbesar gambar');
    zoom.firstElementChild.className = enlarged ? 'bi bi-zoom-out' : 'bi bi-zoom-in';
    if (enlarged) {
      picture.style.width = Math.max(Math.min(picture.naturalWidth, width * 3), width * 2) + 'px';
    } else {
      picture.style.removeProperty('width');
    }
    stage.scrollLeft = picture.clientWidth * x - stage.clientWidth / 2;
    stage.scrollTop = picture.clientHeight * y - stage.clientHeight / 2;
  }

  function show(next) {
    index = (next + slides.length) % slides.length;
    const item = slides[index];
    picture.src = item.href;
    picture.alt = item.querySelector('img').alt;
    title.textContent = item.dataset.title || 'Galeri babak final';
    position.textContent = (item.dataset.title ? 'Sertifikat ' : 'Foto ') + (index + 1) + ' dari ' + slides.length;
    setZoom(false);
  }

  document.querySelectorAll('[data-gallery]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      slides = Array.from(document.querySelectorAll('[data-gallery="' + link.dataset.gallery + '"]'));
      show(slides.indexOf(link));
      viewer.showModal();
    });
  });
  document.getElementById('close').addEventListener('click', () => viewer.close());
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (stage.classList.contains('zoomed') && event.target === stage) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  zoom.addEventListener('click', () => setZoom(!stage.classList.contains('zoomed')));
  stage.addEventListener('click', event => {
    const rect = picture.getBoundingClientRect();
    setZoom(!stage.classList.contains('zoomed'),
      (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  });

  stage.addEventListener('touchstart', event => {
    start = !stage.classList.contains('zoomed') && event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(index + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });
})();
