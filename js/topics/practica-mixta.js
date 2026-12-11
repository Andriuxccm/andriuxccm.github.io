import { h, shuffle } from '../lib/dom.js';
import { md } from '../lib/md.js';
import { openings } from './openings.js';
import { transfers } from './transfers.js';
import { createWidget, loadWidgets } from '../widgets/index.js';
import { retos } from './retos-matematicas.js';

export function practicaMixta(course, loadCourse) {
  const panel = h('details.step-guide', h('summary', 'Practicar sin saber qué método toca'));
  let started = false;
  panel.addEventListener('toggle', async () => {
    if (!panel.open || started) return;
    started = true;
    const cases = [];
    if (course.standalone) {
      const loaded = await loadCourse(course.id);
      for (const chapter of loaded.chapters) {
        for (const lesson of chapter.lessons) {
          const s = lesson.steps[0];
          const following = lesson.steps[1];
          const model = s?.notebook?.model || (s?.kicker === 'Antes de empezar' && following?.type === 'explain' ? following.body : s?.after);
          if (s?.body && model) cases.push([s.body, model, lesson.title, s.widget]);
        }
      }
    } else {
      const id = course.sourceId || course.id;
      const parent = course.sourceId ? await loadCourse(id) : course;
      const chapter = parent.chapters.find(ch => ch.lessons.some(l => l.id === course.sourceLesson));
      const lessons = chapter ? chapter.lessons : parent.chapters.flatMap(ch => ch.lessons);
      for (const lesson of lessons) {
        const first = openings[id]?.[lesson.id];
        const final = retos[id + '--' + lesson.id] || transfers[id]?.[lesson.id];
        for (const item of [first, final]) if (item) cases.push([...item, lesson.title]);
      }
    }
    if (!cases.length) {
      panel.append(h('p', 'Los problemas de este curso usan las figuras de las lecciones. Puedes resolverlos desde el recorrido de abajo.'));
      return;
    }
    const card = h('div.guide-part');
    let index = 0;
    const order = shuffle(cases);
    let figure;
    async function show() {
      figure?.destroy?.();
      const position = index++;
      const [question, model, topic, widget] = order[position];
      const answer = h('textarea.num-input.reasoning-input', { rows: 3, 'aria-label':'Tu solución', placeholder:'¿Qué datos usarías y por qué?' });
      const solution = h('details.guide-part', h('summary', 'Comparar mi solución'), h('div.prose', {html:md(model)}), h('p.muted', topic));
      const next = index < order.length ? h('button.btn', {type:'button',onclick:show}, 'Probar otro problema') : null;
      card.replaceChildren(h('div.prose', {html:md(question)}), answer, solution);
      if (next) card.append(next);
      if (widget) {
        const box = h('div.figure');
        card.insertBefore(box, answer);
        await loadWidgets({ widget });
        if (index === position + 1 && box.isConnected) figure = createWidget(box, widget, {onChange() {}});
      }
    }
    panel.append(card);
    show();
  });
  return panel;
}
