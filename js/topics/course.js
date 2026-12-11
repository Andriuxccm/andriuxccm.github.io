import { conProgresion } from './progresion.js';
import { contrastarCasos } from './contrastar-casos.js';
import { tallerRazonado } from './taller-razonado.js';
import { fragments } from '../lib/prose-fragments.js';
import { transfers } from './transfers.js';
import { terms } from './terms.js';
import { openings } from './openings.js';
import { workshops } from './workshops.js';
import { pairedProblems } from './diagnosis.js';
import { inversePractice } from './inverse-practice.js';
import { graphPractice } from './graph-practice.js';
import { relationUnit } from './relations.js';
import { logAplicaciones } from './log-aplicaciones.js';
import { logarithms } from './logarithms.js';

// The source IDs remain the keys for the original lessons and their saved progress.
export const topicId = (course, lesson) => course + '--' + lesson;

function unit(name, steps, recap, id, summary) {
  return { id, title: name, steps, recap, summary, icon: 'layers' };
}

function reflection(title, body, model, criteria, widget) {
  return { type: 'explain', kicker: 'Explica tu razonamiento', title, body, widget,
    notebook: { model, criteria } };
}

const conversions = {
  km: ['m', 1000], m: ['cm', 100], cm: ['mm', 10],
  horas: ['minutos', 60], minutos: ['segundos', 60], kg: ['g', 1000],
  kW: ['W', 1000], kJ: ['J', 1000], kPa: ['Pa', 1000], litros: ['mililitros', 1000],
};

function transfer(step) {
  const convert = conversions[step.unit];
  if (!convert || step.type !== 'numeric' || !Number.isSafeInteger(step.answer * convert[1])) return;
  const [unit, factor] = convert;
  return { ...step, title: 'Expresa el resultado en otra unidad', lhs: undefined,
    guide: undefined, wrong: undefined, display: undefined, unit,
    prompt: step.prompt + ' Resuelve la pregunta y expresa ese mismo resultado en ' + unit + '.',
    answer: step.answer * factor, tol: step.tol == null ? undefined : step.tol * factor,
    hint: 'Calcula primero en la unidad del enunciado. Cada unidad de partida equivale a ' + factor + ' ' + unit + '.',
    explain: step.explain + '\n\nPara pasar de ' + step.unit + ' a ' + unit + ', multiplica por ' + factor + '. El resultado es ' + (step.answer * factor).toLocaleString('es-ES') + ' ' + unit + '.' };
}

function applicationUnit(lesson) {
  const { steps, recap } = lesson;
  const review = [];
  const example = steps.find(s => s.type === 'numeric' && s.wrong?.length && !s.widget) ||
    steps.find(s => s.type === 'mcq' && s.choices.some(c => !c.ok && c.why) && !s.widget);
  if (example) {
    const numeric = example.type === 'numeric';
    const error = numeric ? example.wrong[0] : example.choices.find(c => !c.ok && c.why);
    const proposed = numeric ? error.v.toLocaleString('es-ES', { maximumSignificantDigits: 9 }) + (example.unit ? ' ' + example.unit : '') : error.t;
    review.push(reflection('Localiza el error', [example.body, example.prompt, numeric ? '' : example.choices.map(c => '- ' + c.t).join('\n'), 'Alguien propone esta respuesta:', proposed,
      '¿Dónde falla el razonamiento? Escribe una corrección y explica cómo la comprobarías.'].filter(Boolean).join('\n\n'),
      error.why + '\n\n' + example.explain, 'Comprueba que has señalado el error concreto y que tu corrección responde a la pregunta.'));
  }
  review.push(...pairedProblems(lesson));
  const reverse = inversePractice(lesson);
  if (reverse) review.push(reverse);
  const variant = steps.map(transfer).find(Boolean);
  if (variant) review.push(variant);
  const final = steps.findLast(s => s.type !== 'explain');
  if (final) review.push(reflection('Justifica tu respuesta',
    [final.body, final.prompt, final.type === 'mcq' || final.type === 'multi' ? final.choices.map(c => '- ' + c.t).join('\n') : '',
      final.type === 'order' ? 'Elementos que debes ordenar: ' + [...final.items].reverse().join(' · ') : '',
      'Explica el recorrido desde los datos o las observaciones hasta tu conclusión.'].filter(Boolean).join('\n\n'),
    final.explain, 'Compara el punto de partida, el paso decisivo y la conclusión con los de la explicación.', final.widget));
  review.push(reflection('Construye otro ejemplo', 'Elige una de estas ideas. Inventa un ejemplo distinto que la cumpla y explica cómo lo comprobarías.\n\n' +
    recap.map(x => '- ' + x).join('\n'), steps.find(s => s.explain)?.explain || recap[0],
    'El ejemplo de referencia es una posibilidad. Revisa si tu caso cumple las mismas condiciones y si otra persona podría comprobarlo.'));
  return unit('Aplicación y comprobación', review, recap, 'aplicacion', 'Diagnóstico de errores y justificación');
}

export function openingStep(sourceId, lesson) {
  const entry = openings[sourceId]?.[lesson.id];
  if (!entry) return null;
  const [question, model] = entry;
  return reflection('Antes de empezar', question, model, 'Vuelve a tu respuesta. ¿Qué observación o relación justifica la conclusión?');
}

function syllabus(source, lesson) {
  const first = openingStep(source.id, lesson);
  if (!first) throw new Error('Falta el caso inicial de ' + source.id + '/' + lesson.id);
  const labs = workshops(lesson);
  const byIndex = new Map(labs.map(l => [Number(l.id.slice('taller-'.length))-1,l]));
  const units = [];
  // The first lesson plays the original teaching sequence without interrupting a
  // simulation with extra drills. Each existing workshop keeps its saved ID.
  for (const [index,activity] of lesson.steps.entries()) {
    if (activity.type === 'explain') continue;
    const lab = byIndex.get(index);
    units.push({id:'taller-'+(index+1), title:activity.title, icon:lesson.icon,
      summary:lab?.summary || activity.title, recap:[], background:lesson.steps.slice(0,index),
      steps:lab?.steps.length ? lab.steps : [activity]});
  }
  const [term, definition] = terms[source.id][lesson.id];
  const [challenge, solution] = transfers[source.id][lesson.id];
  const concept = { type: 'explain', kicker: 'Vocabulario del tema', title: term, body: definition };
  const initial = unit(lesson.title,[...(lesson.intro || []),...lesson.steps],lesson.recap,'inicio',lesson.summary || lesson.title);
  const parts = fragments(first.notebook.model);
  const workedSteps = parts.map((part,i)=>({
    type:'explain', kicker:'Ejemplo resuelto', title:'Paso '+(i+1),body:part,reviewPrediction:i===parts.length-1,
    background:[{title:'Enunciado',body:first.body},...parts.slice(0,i).map((body,j)=>({title:'Paso '+(j+1),body}))]
  }));
  const practical = unit('Ejemplo guiado',[concept,{...first,notebook:undefined,prediction:true,kicker:'Predice el resultado'},...workedSteps], [definition], 'practica', first.body);
  const final = unit('Práctica de cierre', [
    reflection('Resuelve un caso nuevo', challenge, solution,
      'Comprueba si tus pasos justifican la conclusión. Si usaste otro método, explica por qué funciona.')
  ], lesson.recap, 'reto-final', challenge);
  const applications = [graphPractice(source,lesson),relationUnit(source.id+'/'+lesson.id),applicationUnit(lesson),final].filter(Boolean);
  const chapters = [
    {title:lesson.title,lessons:[initial,practical]},
    ...(units.length ? [{title:'Talleres de práctica',lessons:units}] : []),
    {title:'Aplicación y comprobación',lessons:applications},
  ];
  for (const chapter of chapters) {
    for (const item of chapter.lessons) item.vocabulary = [term, definition];
  }
  return chapters;
}

function capitulosLogaritmos(lesson) {
  const units=new Map(logarithms(lesson).map(l=>[l.id,l]));
  const select=(...ids)=>ids.map(id=>units.get(id));
  return [
    {title:'Fundamentos y propiedades',lessons:select('inicio','valores','graficas','propiedades','aproximacion')},
    {title:'Funciones, ecuaciones y parámetros',lessons:select('dominio','graficas-transformadas','ecuaciones','ecuaciones-compuestas','inecuaciones','parametros')},
    {title:'Modelos, mediciones y escalas',lessons:[units.get('modelos'),...logAplicaciones.slice(0,3)]},
    {title:'Cálculo y números complejos',lessons:logAplicaciones.slice(3)},
    {title:'Práctica de cierre',lessons:select('reto')}
  ];
}

export function topicCourse(source, lesson) {
  const title = lesson.title;
  const chapters = source.id === 'functions' && lesson.id === 'logarithms'
    ? capitulosLogaritmos(lesson) : syllabus(source,lesson);
  const workshop = tallerRazonado(source, lesson);
  const last = chapters.at(-1).lessons;
  last.splice(last.length - 1, 0, ...[workshop, contrastarCasos(source.id, lesson)].filter(Boolean));
  return { id: topicId(source.id, lesson.id), sourceId: source.id, sourceLesson: lesson.id,
    subject: source.subject, title, level: source.level, cover: source.cover,
    tagline: lesson.summary || title, description: (lesson.summary || title) + '. Itinerario de origen: ' + source.title + '.', chapters: conProgresion(chapters) };
}
