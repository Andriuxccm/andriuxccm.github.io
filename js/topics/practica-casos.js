import { openings } from './openings.js';
import { transfers } from './transfers.js';
import { casosCiencias } from './casos-ciencias.js';
import { esProblema } from './practica-verbal.js';

// En una especialidad, un anillo concreto o una sucesión pueden desempeñar el
// mismo papel que una muestra de laboratorio: se comprueba una afirmación en ellos.
const situacion = /(?:\b(?:sup[oó]n|imagina|considera|si |cuando |dado |dada |observas|mides|quedan|tienes|elige entre|al comparar|se registr|se mid|se observ|se encuentra|se obtiene|se construye|es posible|puede ocurrir|basta|necesariamente|contraejemplo|hipótesis|predicci[oó]n|conjetura)|^(?:En|Un|Una|Dos|Tres|Cada|Para|Tomas|Dispones de|Tienes|Partes de)\s|[^?!.\n]{16,}[.!]\s+¿)/iu;
const tarea = /[¿?]|\b(?:clasifica|comprueba|predice|decide|justifica|determina|describe|deduce|explica|compara|prop[oó]n|elige|averigua|estima|reconstruye|busca|demuestra|calcula|encuentra|diseña|construye|dibuja|observa|ajusta|arrastra)\b/iu;
const depende = /(?:\b(?:paso|ejercicio|caso|ejemplo|resultado|gráfico|gráfica|figura|tabla) anterior\b|\b(?:como antes|acabas de|que obtuviste|del apartado|mismo avión|donde empezó|en ese anillo|en el mismo anillo|segundo intento)\b)/iu;
const requiereFigura = /(?:\b(?:deslizador|simulación|figura|cursor|pantalla de arriba|foto estroboscópica)\b|\b(?:esta|esa|la) gráfica muestra|\b(?:mueve|arrastra|pulsa|ajusta el control)\b)/iu;
const adaptaciones = new Set(['Taller', 'Taller guiado', 'Reto de razonamiento', 'Contrasta los casos', 'Explica tu razonamiento', 'Ejemplo resuelto']);
const fmt = x => x.toLocaleString('es-ES', { maximumSignificantDigits: 9, useGrouping: false });

function casoEscrito(step, siguiente) {
  const texto = [step.body, step.prompt].filter(Boolean).join('\n\n');
  if (!texto || depende.test(texto) || (!step.widget && requiereFigura.test(texto))) return;
  if (!esProblema(texto) && !(tarea.test(texto) && (situacion.test(texto) || (step.widget && step.type === 'interactive')))) return;
  let solucion = step.notebook?.model || step.explain || step.after;
  if (!solucion && step.kicker === 'Antes de empezar' && siguiente?.kicker === 'Cómo se resuelve') solucion = siguiente.body;
  if (typeof solucion !== 'string' || !solucion.trim()) return;
  let pregunta = texto;
  if (step.choices) {
    const correctas = step.choices.filter(c => c.ok).map(c => c.t);
    if (!correctas.length) return;
    pregunta += '\n\n' + step.choices.map(c => '- ' + c.t).join('\n');
    solucion = correctas.join(' · ') + '\n\n' + solucion;
  }
  if (step.type === 'order') {
    if (!step.items?.length) return;
    pregunta += '\n\n' + [...step.items.slice(1), step.items[0]].map(t => '- ' + t).join('\n');
    solucion = step.items.join(' → ') + '\n\n' + solucion;
  }
  if (step.type === 'numeric' && Number.isFinite(step.answer)) {
    solucion = (step.display || fmt(step.answer)) + (step.unit ? ' ' + step.unit : '') + '.\n\n' + solucion;
  }
  return { pregunta, solucion, ...(step.widget && { widget: step.widget }), ...(step.type==='numeric' && {respuesta:step.answer, unidad:step.unit, tol:step.tol, relTol:step.relTol,errores:step.wrong}) };
}

// El registro inverso se limita a tres abscisas posibles, de modo que sigue
// siendo válido incluso si la curva completa no es inyectiva. Se congela el
// modelo tal como estaba al tomar las medidas y se conservan las unidades del eje.
function registroInverso(step) {
  const w = step.widget;
  if (w?.kind !== 'graph' || !w.axes?.xlabel || !w.axes.ylabel || w.axes.xfmt || w.axes.yfmt || w.curves?.length !== 1) return;
  const curva = w.curves[0];
  if (!curva.f || curva.param || curva.dash || typeof w.axes.xlabel !== 'string' || typeof w.axes.ylabel !== 'string') return;
  const ajustes = Object.fromEntries(Object.entries(w.params || {}).map(([k, v]) => [k, v.value]));
  if (curva.visible && !curva.visible(ajustes)) return;
  const borde = v => typeof v === 'function' ? v(ajustes) : v;
  const desde = Math.ceil(Math.max(w.xmin, borde(curva.from) ?? w.xmin));
  const hasta = Math.floor(Math.min(w.xmax, borde(curva.to) ?? w.xmax));
  if (!Number.isFinite(desde) || !Number.isFinite(hasta) || hasta - desde < 4) return;
  const puntos = [0.2, 0.5, 0.8].map(fraccion => {
    const x = Math.round(desde + fraccion * (hasta - desde));
    return { x, y: curva.f(x, ajustes) };
  });
  if (puntos.some(p => !Number.isFinite(p.y) || !(p.y >= w.ymin && p.y <= w.ymax))) return;
  const observaciones = puntos.map(p => Math.round(p.y * 100) / 100);
  const separacion = Math.max(0.02, (w.ymax - w.ymin) * 0.06);
  if (observaciones.some((y, i) => observaciones.slice(i + 1).some(z => Math.abs(y - z) < separacion))) return;
  const indice = Math.abs(puntos[0].x + puntos[2].x) % 3;
  const objetivo = puntos[indice];
  const registro = puntos.map((p, i) => `${fmt(p.x)} → ${fmt(observaciones[i])}`).join(', ');
  const { xmin, xmax, ymin, ymax, axes, grid, gridX, gridY } = w;
  const widget = { kind: 'graph', xmin, xmax, ymin, ymax, axes, grid, gridX, gridY,
    curves: [{ f: x => curva.f(x, ajustes), from: borde(curva.from), to: borde(curva.to), color: curva.color }],
    points: puntos.map(p => ({ x: () => p.x, y: () => p.y, color: 'teal' })) };
  return {
    pregunta: `En la gráfica de «${step.title}» se hicieron tres lecturas de «${axes.ylabel}», con «${axes.xlabel}» igual a ${puntos.map(p => fmt(p.x)).join(', ')}. Una ficha conserva solo la lectura vertical ${fmt(observaciones[indice])}, redondeada a centésimas. ¿A cuál de las tres posiciones corresponde?`,
    solucion: `Los pares de lecturas (horizontal → vertical), redondeando la segunda coordenada a centésimas, son ${registro}. Solo la abscisa ${fmt(objetivo.x)} concuerda con la ficha.`, widget,
  };
}

function casoGuiado(pasos) {
  return { pregunta: pasos.map(s => s.pregunta).join('\n\n'), solucion: pasos.map(s => s.solucion).join('\n\n') };
}

export function casosDelTema(course, lesson) {
  const encontrados = new Map();
  function agregar(caso) {
    if (!caso?.pregunta?.trim() || !caso.solucion?.trim()) return;
    const clave = caso.pregunta.trim().replace(/\s+/gu, ' ').toLocaleLowerCase('es');
    if (!encontrados.has(clave)) encontrados.set(clave, caso);
  }
  const origen = course.sourceId || course.id;
  const tema = course.sourceLesson || lesson.id;
  const usarInicio = !course.sourceId || ['inicio', 'practica'].includes(lesson.id);
  const usarCierre = !course.sourceId || ['inicio', 'reto-final', 'reto'].includes(lesson.id);
  if (usarInicio && origen === 'trigid' && tema === 'proofs') {
    agregar({
      pregunta: 'Dos programas calculan la inclinación de una cámara a partir del ángulo x. El primero devuelve $(1-\\cos^2 x)/\\sin x$ y el segundo devuelve $\\sin x$. ¿Entregan la misma lectura para cualquier ángulo real? Comprueba qué sucede cuando la cámara queda horizontal, con x = 0.',
      solucion: 'La identidad pitagórica permite escribir el numerador como $\\sin^2 x$. Para $\\sin x\\ne0$ la división da $\\sin x$. En $x=0$ el primer programa intenta dividir cero por cero y el segundo devuelve cero. Sus expresiones coinciden donde ambas están definidas, pero sus dominios son distintos.',
    });
  }
  for (const par of [usarInicio && openings[origen]?.[tema], usarCierre && transfers[origen]?.[tema]]) {
    if (par && tarea.test(par[0]) && situacion.test(par[0])) agregar({ pregunta: par[0], solucion: par[1] });
  }
  if (!course.sourceId || lesson.id === 'taller-razonado') {
    const pasos = casosCiencias[origen + '/' + tema]?.pasos;
    if (pasos?.length) agregar(casoGuiado(pasos));
  }
  const steps = lesson.steps || [];
  if (steps.length && steps.every(s => s.kicker === 'Resolución guiada' && s.notebook?.model)) {
    agregar(casoGuiado(steps.map(s => ({ pregunta: s.body, solucion: s.notebook.model }))));
  } else {
    let registro;
    for (const [i, s] of steps.entries()) {
      if (adaptaciones.has(s.kicker)) continue;
      agregar(casoEscrito(s, steps[i + 1]));
      if (!registro) registro = registroInverso(s);
    }
    agregar(registro);
  }
  return [...encontrados.values()];
}
