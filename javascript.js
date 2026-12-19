(() => {
  const menu = document.querySelector('#navbarNav');
  const toggler = document.querySelector('.navbar-toggler');

  function closeMenu() {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    }
  }

  document.querySelector('.navbar').addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('show')) {
      closeMenu();
      toggler.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.navbar')) closeMenu();
  });

  const topButton = document.createElement('button');
  topButton.type = 'button';
  topButton.className = 'scroll-to-top';
  topButton.setAttribute('aria-label', 'Kembali ke atas');
  topButton.innerHTML = '<i class="bi bi-arrow-up" aria-hidden="true"></i>';
  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    document.querySelector('.navbar-brand').focus({ preventScroll: true });
  });
  document.querySelector('.social-links').append(topButton);

  const sections = document.querySelectorAll('main section[id]');
  const links = menu.querySelectorAll('a[href^="#"]');
  let currentSection;
  function updateNavigation() {
    topButton.hidden = window.scrollY < 450;
    if (!links.length) return;

    let active = '#hero';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 110) active = '#' + section.id;
    }
    if (active === currentSection) return;
    currentSection = active;
    for (const link of links) {
      if (link.hash === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();

  if (!document.body.classList.contains('home')) return;

  if (location.protocol === 'http:' || location.protocol === 'https:') {
    document.getElementById('roi-link').href = 'analisis-roi/';
  }

  const filters = document.querySelector('.filters');
  const cards = document.querySelectorAll('.portfolio-card');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button');
    if (!selected) return;
    const category = selected.dataset.filter;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', button === selected);
    }
    for (const card of cards) {
      card.hidden = category !== 'all' && category !== card.dataset.category;
    }
    updateNavigation();
  });

  const form = document.forms['tsfintech-contact-form'];
  const service = form.elements.layanan;
  const selectedService = document.getElementById('selected-service');
  function showService() {
    selectedService.textContent = service.value;
  }
  service.addEventListener('change', showService);
  window.addEventListener('pageshow', showService);
  for (const link of document.querySelectorAll('.service-link')) {
    const name = link.closest('article').querySelector('h3').textContent.trim();
    link.setAttribute('aria-label', 'Diskusikan Kebutuhan ' + name);
    link.addEventListener('click', () => {
      service.value = name;
      showService();
    });
  }
  const submit = form.querySelector('.btn-kirim');
  const status = form.querySelector('.form-status');
  const scriptURL = 'https://script.google.com/macros/s/AKfycby8jdcM64XhDWmKYb3SytiDIfEkaeXKvGh1h1m9oSeUZbdA5mvd2H1dovx_KrEs5EpO/exec';

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Mengirim pesan…';
    try {
      const response = await fetch(scriptURL, { method: 'POST', body: new FormData(form) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      status.textContent = 'Terima kasih, pesan Anda sudah terkirim.';
      form.reset();
      showService();
    } catch {
      status.textContent = 'Pesan belum terkirim. Periksa koneksi Anda dan coba lagi.';
    } finally {
      submit.disabled = false;
    }
  });
})();
