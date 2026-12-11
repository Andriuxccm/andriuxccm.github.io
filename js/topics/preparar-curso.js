import { conProgresion } from './progresion.js';
import { conTalleres } from './ampliaciones-autonomia.js';
import { conGuiaDeOrigen } from './taller-razonado.js';

const originales=new WeakMap();

// Course modules export one canonical object. Keep its original chapters for
// per-topic derivation, whether the learner opens the parent or the topic first.
export function prepararCurso(course) {
  if (!originales.has(course)) {
    originales.set(course,{...course});
    course.chapters=conProgresion((course.standalone ? conTalleres(course) : conGuiaDeOrigen(course)).chapters);
  }
  return course;
}
export function cursoDeOrigen(course) {
  return originales.get(course) || course;
}
