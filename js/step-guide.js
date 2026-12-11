import { fragments } from './lib/prose-fragments.js';
import { h } from './lib/dom.js';
import { md } from './lib/md.js';

const strategies = {
  numeric: [
    'Escribe qué cantidad buscas y pon un signo de interrogación en su lugar. Anota por separado los valores conocidos con sus unidades.',
    'Relaciona la incógnita con los datos mediante una operación, una fórmula o una lectura de la figura. Si necesitas un valor intermedio, calcúlalo primero. Si queda un dato independiente sin conocer, explica qué información falta.',
    'Vuelve al enunciado con tu resultado. Comprueba las unidades y prueba si el valor obtenido cumple la relación inicial.',
  ],
  mcq: [
    'Antes de mirar las opciones, expresa con tus palabras qué tendría que cumplir una respuesta correcta.',
    'Prueba cada opción con esa condición. Si dos parecen posibles, busca el detalle del enunciado que permite distinguirlas.',
    'Explica por qué encaja la opción elegida y en qué falla la alternativa que más te hizo dudar.',
  ],
  multi: [
    'Convierte el enunciado en una pregunta que se pueda contestar con sí o no para cada opción.',
    'Lee una opción cada vez y busca una razón para marcarla o dejarla fuera.',
    'Repasa también las que dejaste sin marcar. Todas las que cumplen la condición deben quedar seleccionadas.',
  ],
  order: [
    'Busca qué elemento puede ir primero según el criterio del enunciado.',
    'Coloca el siguiente y explica qué determina su posición respecto al anterior. Repite con los que quedan.',
    'Recorre la lista por parejas. Comprueba que cada pareja sigue el mismo criterio.',
  ],
  interactive: [
    'Localiza el objetivo en el enunciado y observa el estado inicial de la figura.',
    'Haz un solo cambio y observa su efecto. Decide a partir de ese cambio cuál debería ser tu siguiente movimiento.',
    'Compara el estado final con cada condición del objetivo antes de comprobar tu respuesta.',
  ],
  explain: [
    'Lee el primer fragmento y explica con tus palabras la idea que introduce.',
    'Recorre los fragmentos en orden. En cada uno, identifica qué añade a la idea anterior. Si aparece un ejemplo, intenta anticipar el siguiente paso.',
    'Aparta la vista del texto y explica la idea usando el ejemplo, la figura o una situación que conozcas.',
  ],
};

// Consecutive equalities often encode several operations in one printed line.
function calculationSteps(text) {
  if (/\\\$|\$\$/.test(text)) return [];
  const match = text.match(/\$([^$\n]+)\$/);
  if (!match || /\\begin|[<>]|\\text\{[^}]*=/.test(match[1])) return [];
  const terms = match[1].split(/\s*=\s*/);
  if (terms.length < 3 || terms.some(t => !t || /[&,;]/.test(t) || (t.match(/\{/g) || []).length !== (t.match(/\}/g) || []).length)) return [];
  return terms.slice(1).map((term, i) => '$' + terms[i] + ' = ' + term + '$');
}

function section(label, content, open = false) {
  return h('details.guide-part', { open }, h('summary', label), content);
}

function prose(text) {
  return h('div.prose', { html: md(text) });
}

// Quote the lesson's own explanation so that a term keeps its local meaning.
function vocabulary(lesson) {
  const entries = new Map(lesson?.vocabulary ? [lesson.vocabulary] : []);
  for (const step of lesson?.steps || []) {
    if (step.type !== 'explain') continue;
    for (const paragraph of step.body.split(/\n\s*\n/)) {
      if (/:::|\$\$|^\s*</m.test(paragraph)) continue;
      for (const sentence of fragments(paragraph)) {
        const term = sentence.match(/\*\*([\p{L}][\p{L}\s-]{1,48})\*\*/u)?.[1];
        if (!term || entries.has(term) || !/\b(es|son|significa|llama|llaman|mide|indica|describe|representa|define|cuenta)\b/i.test(sentence)) continue;
        entries.set(term, sentence);
      }
    }
  }
  return [...entries].map(([term, sentence]) => section(term, prose(sentence)));
}

function firstMove(step) {
  if (step.type === 'interactive') {
    const controls = Object.entries(step.widget?.params || {})
      .filter(([, param]) => param && param.slider !== false && typeof param.label === 'string');
    if (controls.length) {
      const first = controls[0][1].label;
      return 'Observa el estado inicial. Mueve el control **' + first + '** un paso y observa qué cambia antes de volver a moverlo.';
    }
  }
  if (step.type !== 'numeric' || !step.explain || /\\\$|\$\$/.test(step.explain)) return;
  const formula = step.explain.match(/\$([^$\n]+)\$/)?.[1];
  if (!formula || /\\begin|[<>;&]/.test(formula)) return;
  const terms = formula.split(/\s*=\s*/);
  if (terms.length < 2) return;
  const initial = terms[0];
  if (/^[\d\s.,+-]+$/.test(initial) || !initial || /[{}]/.test(initial.replace(/\{[^{}]*\}/g, ''))) return;
  if (/\\(?:times|cdot|frac|tfrac|div|sqrt)|[+*/^]/.test(initial)) {
    return 'Empieza por esta expresión: $' + initial + '$. Identifica qué representa cada término y calcula primero lo que esté agrupado.';
  }
  if (/^[a-zA-Z]$/.test(initial) && terms.length > 2 && !/[{}]/.test(terms[1].replace(/\{[^{}]*\}/g, ''))) {
    return 'La resolución parte de $' + initial + '=' + terms[1] + '$. Identifica qué valores aporta el enunciado antes de efectuar el cálculo.';
  }
}

export function stepGuide(step, lesson) {
  const reading = step.type === 'explain';
  const actions = [...(step.guide || strategies[step.type])];
  if (!step.guide) {
    const move = firstMove(step);
    if (move) actions[1] = move;
    const hint = step.hint || step.widget?.hint;
    if (typeof hint === 'string') actions[1] += '\n\n' + hint;
    if (step.type === 'numeric' && step.unit) actions[0] += ' Expresa la respuesta en ' + step.unit + '.';
  }
  const guide = h('details.step-guide', h('summary', 'Guía paso a paso'));
  guide.addEventListener('toggle', () => {
    if (!guide.open || guide.childElementCount > 1) return;
    const steps = h('ol.guide-actions', actions.map(s => h('li', prose(s))));
    guide.append(steps);
    const terms = vocabulary(lesson);
    if (terms.length) guide.append(section('Vocabulario de esta lección', terms));
    const explanation = reading ? [step.body, step.after] : [step.explain];
    const parts = explanation.flatMap(fragments);
    const worked = h('ol.guide-actions', parts.map(s => {
      const calculations = calculationSteps(s);
      return h('li', prose(s), calculations.length ? section('Desglosar esta igualdad',
        h('ol', calculations.map(line => h('li', prose(line))))) : null);
    }));
    guide.append(section(reading ? 'Leer el contenido por partes' : 'Resolución explicada de este ejercicio', worked, !step.guide));
    if (step.wrong?.length) {
      guide.append(section('Entender un resultado distinto', step.wrong.map(w =>
        section('Si te ha salido ' + String(w.v).replace('.', ','), prose(w.why)))));
    } else if (step.choices?.some(c => !c.ok && c.why)) {
      guide.append(section('Comparar el razonamiento de las opciones', step.choices.filter(c => !c.ok && c.why)
        .map(c => h('div', prose(c.t), prose(c.why)))));
    }
  });
  return guide;
}
