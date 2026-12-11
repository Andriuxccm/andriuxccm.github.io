import { h } from '../lib/dom.js';
import { md } from '../lib/md.js';

import { terms } from './terms.js';

export function topicReference(meta, getSource) {
  const panel = h('details.step-guide', h('summary', 'Consultar conceptos, fórmulas y ejemplos'));
  let loading = false;
  panel.addEventListener('toggle', async () => {
    if (!panel.open || loading || panel.childElementCount > 1) return;
    loading = true;
    try {
      const source = await getSource(meta.sourceId);
      const lesson = source.chapters.flatMap(ch => ch.lessons).find(l => l.id === meta.sourceLesson);
      const entries = [];
      const term = terms[meta.sourceId]?.[meta.sourceLesson];
      if (term) entries.push(h('details.guide-part',h('summary',term[0]),h('div.prose',{html:md(term[1])})));
      for (const step of lesson.steps.filter(s => s.type === 'explain')) {
        const terms = [...step.body.matchAll(/\*\*([\p{L}][\p{L} -]{1,42})\*\*/gu)].map(m=>m[1]);
        const label = [...new Set(terms)].slice(0,3).join(' · ') || step.title;
        entries.push(h('details.guide-part',h('summary',label),h('div.prose',{html:md(step.body)})));
      }
      entries.push(h('details.guide-part',h('summary','Ideas que debes poder explicar'),
        h('ul',lesson.recap.map(r=>h('li.prose',{html:md(r)})))));
      const example = lesson.steps.find(s => s.type !== 'explain' && !s.widget && s.explain);
      if (example) entries.push(h('details.guide-part',h('summary','Ejemplo resuelto · '+example.title),
        h('div.prose',{html:md([example.body,example.prompt,example.choices?.map(c => '- '+c.t).join('\n'),example.explain].filter(Boolean).join('\n\n'))})));
      panel.append(...entries);
    } catch {
      const error = h('p','No se ha podido cargar el material. Cierra y vuelve a abrir para reintentar.');
      panel.append(error);
      panel.addEventListener('toggle',()=>error.remove(),{once:true});
    } finally { loading = false; }
  });
  return h('div.wrap',panel);
}
