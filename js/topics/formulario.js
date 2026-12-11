import { h } from '../lib/dom.js';
import { md } from '../lib/md.js';
import { fichas } from './fichas.js';

export function formulario(c, loadCourse) {
  const cards = fichas[c.id] || [];
  if (!cards.length && !(c.standalone && loadCourse)) return null;
  const panel = h('details.step-guide', h('summary', 'Consultar reglas, símbolos y ejemplos'));
  let loaded = false;
  panel.addEventListener('toggle', async () => {
    if (!panel.open || loaded) return;
    loaded = true;
    for (const card of cards) {
      panel.append(h('details.guide-part', h('summary', card.nombre),
        card.formula ? h('div.prose', { html: md('$' + card.formula + '$') }) : null,
        h('p', card.simbolos), h('p', card.condiciones), h('p', card.ejemplo)));
    }
    if (!loadCourse || !c.standalone) return;
    try {
      const course = await loadCourse(c.id);
      for (const chapter of course.chapters) {
        for (const lesson of chapter.lessons) {
          const notes = lesson.recap || [];
          const model = lesson.steps.find(s => s.notebook?.model || s.explain);
          if (!notes.length && !model) continue;
          panel.append(h('details.guide-part', h('summary', lesson.title),
            notes.map(s => h('div.prose', { html: md(s) })),
            model ? h('div.prose', { html: md([model.prompt || model.body, model.notebook?.model || model.explain].filter(Boolean).join('\n\n')) }) : null));
        }
      }
    } catch { panel.append(h('p', 'No se ha podido cargar el contenido del curso.')); }
  });
  return panel;
}
