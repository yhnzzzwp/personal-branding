(() => {
  const galleries = [...document.querySelectorAll('[data-gallery]')];
  const toggle = document.querySelector('.motion-toggle');
  if (!galleries.length || !toggle) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;

  function updateToggle() {
    toggle.textContent = playing ? 'Pause slideshows' : 'Play slideshows';
  }

  const syncTimers = galleries.map((gallery, galleryIndex) => {
    const photos = [...gallery.querySelectorAll('.slides img')];
    const counter = gallery.querySelector('.counter');
    let index = 0;
    let timer;
    let visible = !('IntersectionObserver' in window);

    function show(offset) {
      photos[index].classList.remove('current');
      photos[index].setAttribute('aria-hidden', 'true');
      index = (index + offset + photos.length) % photos.length;
      photos[index].classList.add('current');
      photos[index].removeAttribute('aria-hidden');
      counter.textContent = (index + 1) + ' / ' + photos.length;
    }

    function sync() {
      clearInterval(timer);
      if (playing && visible && !document.hidden && !gallery.matches(':focus-within')) {
        timer = setInterval(() => show(1), 5500 + galleryIndex * 650);
      }
    }

    gallery.querySelector('.gallery-controls').hidden = false;
    gallery.querySelector('[data-prev]').addEventListener('click', () => show(-1));
    gallery.querySelector('[data-next]').addEventListener('click', () => show(1));
    gallery.addEventListener('focusin', sync);
    gallery.addEventListener('focusout', () => queueMicrotask(sync));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }).observe(gallery);
    }
    sync();
    return sync;
  });

  function refresh() {
    updateToggle();
    syncTimers.forEach(sync => sync());
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    playing = !playing;
    refresh();
  });
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', () => {
    playing = !motion.matches;
    refresh();
  });
  refresh();
})();

(() => {
  const preview = document.querySelector('.preview');
  if (!preview || typeof preview.showModal !== 'function') return;

  const title = preview.querySelector('#preview-title');
  const image = preview.querySelector('.preview-image');
  const close = preview.querySelector('.close-preview');

  for (const link of document.querySelectorAll('.enlarge')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.closest('.project').querySelector('h3').textContent;
      image.src = link.href;
      image.alt = link.closest('.project-media').querySelector('img').alt;
      preview.showModal();
      close.focus();
    });
  }
  close.addEventListener('click', () => preview.close());
  preview.addEventListener('click', event => {
    if (event.target !== preview) return;
    const box = preview.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) preview.close();
  });
})();
