// "Share this step": a small dialog showing the step's link, ready to copy or send to a friend.
// The link opens the lesson right at that step.
import { h } from './lib/dom.js';
import { icons } from './lib/icons.js';
import { ORIGIN, paths } from './routes.js';

// a step title as plain text: no maths dollars, bold stars or {colour:...} markup
const plain = (s = '') => s.replace(/\{[a-z-]+:([^}]*)\}/g, '$1').replace(/[$*_`\\]/g, '').replace(/\s+/g, ' ').trim();

// From a lesson: { course, lesson, step (1-based, or null for the whole lesson), total }.
export function openShare({ course, lesson, step, total }) {
  const link = ORIGIN + paths.lesson(course.id, lesson.id, step);
  const title = step ? plain(lesson.steps[step - 1]?.title) : '';
  const what = title ? `${title}, de “${lesson.title}”` : `“${lesson.title}”`;
  const message = `${what} en Argon Learning: ${link}`;
  const opener = document.activeElement;

  // the whole link, wrapping if it must, so it's never cut off; clicking it selects all of it
  const selectUrl = () => {
    const r = document.createRange();
    r.selectNodeContents(url);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
  };
  const url = h('div.share-url#share-url', { role: 'textbox', 'aria-readonly': 'true', 'aria-labelledby': 'share-label', tabindex: 0, onFocus: selectUrl, onClick: selectUrl },
    // a line break is allowed after each slash or question mark, so a wrapped link splits between its parts
    link.split(/(?<=[/?])/).flatMap((part) => [part, h('wbr')]));
  const copyLabel = h('span', "Copiar");
  const copyBtn = h('button.btn.share-copy', { type: 'button', onClick: copy }, h('span.share-copy-icon', { html: icons.link }), copyLabel);
  let reset = 0;
  async function copy() {
    // the clipboard API can be missing, refused, or left waiting on a permission prompt: then copy the selected field
    const wrote = await Promise.race([navigator.clipboard?.writeText(link).then(() => true, () => false) ?? false, new Promise((ok) => setTimeout(() => ok(false), 600))]);
    if (!wrote) {
      selectUrl();
      document.execCommand("copiar");
    }
    copyBtn.classList.add('btn-success', 'is-copied');
    copyBtn.querySelector('.share-copy-icon').innerHTML = icons.check;
    copyLabel.textContent = "Copiado";
    status.textContent = "Enlace copiado al portapapeles.";
    clearTimeout(reset);
    reset = setTimeout(() => {
      copyBtn.classList.remove('btn-success', 'is-copied');
      copyBtn.querySelector('.share-copy-icon').innerHTML = icons.link;
      copyLabel.textContent = "Copiar";
      status.textContent = '';
    }, 2200);
  }

  const app = (icon, label, attrs) => h(attrs.href ? 'a.share-app' : 'button.share-app', attrs, h('span.share-app-icon', { html: icon }), h('span', label));
  const apps = [
    app(icons.mail, "Correo electrónico", { href: `mailto:?${new URLSearchParams({ subject: title || lesson.title, body: message }).toString().replace(/\+/g, '%20')}` }),
    app(icons.chat, 'WhatsApp', { href: `https://wa.me/?${new URLSearchParams({ text: message })}`, target: '_blank', rel: 'noopener' }),
    navigator.share ? app(icons.dots, "Más opciones", { type: 'button', onClick: () => navigator.share({ title: title || lesson.title, text: `${what} en Argon Learning`, url: link }).catch(() => {}) }) : null,
  ];
  const status = h('p.sr-only', { role: 'status', 'aria-live': 'polite' });

  const close = () => {
    clearTimeout(reset);
    dlg.remove();
    opener?.focus?.({ preventScroll: true });
  };
  // keys stay inside the dialog (the lesson player would otherwise treat Escape as "exit lesson")
  const onKeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Escape') close();
  };
  const dlg = h('div.dialog-backdrop', { onClick: (e) => e.target === dlg && close(), onKeydown },
    h('div.dialog.share', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'share-t' },
      h('button.icon-btn.share-close', { type: 'button', 'aria-label': "Cerrar", html: icons.x, onClick: close }),
      h('h3#share-t', step ? "Compartir este paso" : "Compartir esta lección"),
      h('div.share-card', { style: { '--cc': `var(--${course.subject === 'physics' ? 'coral' : 'blue'})` } },
        h('div.share-where', step ? `${course.title} · ${lesson.title} · paso\u00a0${step}\u00a0of\u00a0${total}` : course.title),
        h('div.share-title', title || lesson.title)),
      h('p.share-label#share-label', "Este enlace lleva directamente a este punto:"),
      h('div.share-link', url, copyBtn),
      h('div.share-apps', apps),
      status));
  document.body.append(dlg);
  copyBtn.focus();
}
