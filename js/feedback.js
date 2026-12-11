// "Suggest an improvement": a small dialog that hands the learner's note, plus where they are,
// to a pre-filled GitHub issue.
import { h } from './lib/dom.js';
import { ORIGIN, paths } from './routes.js';

export const REPO = 'https://github.com/Andriuxccm/andriuxccm.github.io';

// kind → GitHub issue form (.github/ISSUE_TEMPLATE/<form>.yml) and title prefix
const KINDS = [
  { id: 'mistake', label: "Hay un error", form: 'mistake', tag: 'Mistake' },
  { id: 'confusing', label: "No se entiende", form: 'improvement', tag: 'Confusing' },
  { id: 'idea', label: "Tengo una idea", form: 'improvement', tag: 'Idea' },
];

// From a lesson: { course, lesson, step (1-based, or null for the whole lesson), total }.
// With no lesson, the suggestion is about Argon Learning in general.
export function openSuggest({ course, lesson, step, total } = {}) {
  const link = ORIGIN + (lesson ? paths.lesson(course.id, lesson.id, step) : paths.home());
  const place = lesson ? `${course.title} › ${lesson.title}${step ? ` › paso ${step} de ${total}` : ''}` : "Argon Learning en general";
  let kind = lesson ? KINDS[0] : KINDS[2];

  const chips = KINDS.map((k) =>
    h('button.suggest-kind', { type: 'button', 'aria-pressed': String(k === kind), onClick: () => {
      kind = k;
      chips.forEach((c, n) => c.setAttribute('aria-pressed', String(KINDS[n] === kind)));
    } }, k.label));
  const text = h('textarea.suggest-text#suggest-text', { rows: 4, placeholder: "¿Qué cambiarías? También puedes escribirlo en la siguiente página." });

  const title = () => `[${kind.tag}] ${lesson ? `${lesson.title}${step ? `, paso ${step}` : ''}` : ''}`;
  const github = () => {
    const q = new URLSearchParams({ title: title(), body: [place, link, text.value.trim()].join('\n\n') });
    window.open(`${REPO}/issues/new?${q}`, '_blank', 'noopener');
    dlg.remove();
  };

  // keys stay inside the dialog (the lesson player would otherwise treat Escape as "exit lesson")
  const onKeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Escape') dlg.remove();
  };
  const dlg = h('div.dialog-backdrop', { onClick: (e) => e.target === dlg && dlg.remove(), onKeydown },
    h('div.dialog.suggest', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'suggest-t' },
      h('h3#suggest-t', "Proponer una mejora"),
      h('p', lesson
        ? "¿Has encontrado un error, te has atascado o se te ocurre una forma más clara de explicarlo? Tu sugerencia ayudará a quien haga esta lección después."
        : "¿Has visto un error, echas en falta un tema o tienes una idea para mejorar Argon Learning? Cuéntanoslo."),
      h('p.suggest-where', place),
      h('div.suggest-kinds', { role: 'group', 'aria-label': "Tipo de sugerencia" }, chips),
      h('label.sr-only', { for: 'suggest-text' }, "Tu sugerencia"),
      text,
      h('p.suggest-note', "Se abrirá GitHub. Si publicas tu sugerencia, será pública. Necesitas una cuenta gratuita para hacerlo."),
      h('div.row',
        h('button.btn.btn-secondary', { type: 'button', onClick: () => dlg.remove() }, "Cancelar"),
        h('button.btn', { type: 'button', onClick: github }, "Abrir en GitHub"))));
  document.body.append(dlg);
  text.focus();
}
