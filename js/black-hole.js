import { h } from './lib/dom.js';

export function blackHole() {
  const film = h('video', { muted: true, playsinline: true, loop: true, preload: 'none', 'aria-hidden': 'true' });
  const control = h('button.orbit-control', { type: 'button', hidden: true });
  const art = h('div.hero-art',
    h('picture',h('source',{media:'(orientation: portrait)',srcset:'/img/gargantua.webp'}),h('img', { src: '/img/gargantua.webp', srcset: '/img/gargantua.webp 1254w, /img/gargantua-4k.webp 3840w', sizes: '(orientation: portrait) 95vw, 100vw', width: 1254, height: 1254, fetchpriority: 'high',
      alt: 'Agujero negro rodeado de un disco de gas incandescente. Su luz dibuja un arco por encima y otro por debajo de la sombra.' })),
    film, control);

  function mount() {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let enabled = !motion.matches;
    let visible = false;
    let disposed = false;

    function label() {
      const playing = !film.paused;
      const name = playing ? 'Pausar la animación' : 'Reproducir la animación';
      control.setAttribute('aria-label', name);
    }
    function sync() {
      if (!enabled || !visible || document.hidden) {
        film.pause();
        return;
      }
      const width = art.clientWidth * (window.devicePixelRatio || 1);
      const landscape = matchMedia('(orientation: landscape)').matches;
      const src = landscape && width > 1000 ? '/img/gargantua-4k.mp4' : '/img/gargantua-orbita.mp4';
      if (film.getAttribute('src') !== src) film.src = src;
      film.play().catch(error => {
        if (!disposed && error.name !== 'AbortError') label();
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    function preferenceChanged() {
      enabled = !motion.matches;
      sync();
    }
    film.muted = true;
    film.onplaying = () => { film.classList.add('is-visible'); label(); };
    film.onpause = label;
    film.onerror = () => { film.classList.remove('is-visible'); control.hidden = true; };
    control.onclick = () => { enabled = film.paused; sync(); };
    control.hidden = false;
    label();
    const size = new ResizeObserver(sync);
    size.observe(art);
    observer.observe(art);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', preferenceChanged);
    return () => {
      disposed = true;
      observer.disconnect();
      size.disconnect();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', preferenceChanged);
      film.onplaying = film.onpause = film.onerror = control.onclick = null;
      film.pause();
      if (film.hasAttribute('src')) {
        film.removeAttribute('src');
        film.load();
      }
    };
  }
  return { art, mount };
}
