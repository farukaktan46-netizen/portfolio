(() => {
  const button = document.querySelector('.project-menu-button');
  const menu = document.querySelector('.project-menu');

  if (!button || !menu) return;

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Projeleri kapat' : 'Projeleri aç');
    menu.classList.toggle('open', open);
  };

  button.addEventListener('click', () => {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  document.addEventListener('pointerdown', (event) => {
    if (!menu.classList.contains('open')) return;
    if (!menu.contains(event.target) && !button.contains(event.target)) setOpen(false);
  });
})();
