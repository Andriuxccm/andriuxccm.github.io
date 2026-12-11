import { cursoDeOrigen } from './preparar-curso.js';
import { ciencia2 } from './problemas-ciencias-2.js';
import { ciencia0 } from './problemas-ciencias-0.js';
import { ciencia1 } from './problemas-ciencias-1.js';
import { retos } from './retos-matematicas.js';
import { evaluacionEtapas } from './evaluacion-etapas.js';
import { problemasDeModelo } from './problemas-de-modelo.js';
import { examenLogaritmos } from './examen-logaritmos.js';
import { extrasEspecialidadesFisica } from './retos-especialidades-fisica.js';
import { extrasFisicaAplicada } from './retos-fisica-aplicada.js';
import { extrasAlgebras } from './retos-algebras-nuevas.js';
import { extrasAnalisis } from './retos-analisis-nuevos.js';
import { extrasCursosRamas } from './retos-cursos-ramas.js';
import { examenRelatividad } from './relatividad-general.js';
import { casoVariable } from './examen-variable.js';
import { transfers } from './transfers.js';
import { terms } from './terms.js';
import { examenLecturas } from './graph-practice.js';
import { casosRelacion } from './relations.js';
import { ampliaciones } from './ampliaciones-autonomia.js';
import { matesA } from './examen-mates-a.js';
import { matesB } from './examen-mates-b.js';
import { matesC } from './examen-mates-c.js';
import { cienciaA } from './examen-ciencias-a.js';
import { cienciaB } from './examen-ciencias-b.js';
import { casosContraste } from './casos-contraste.js';
import { casosMatematicas } from './casos-matematicas.js';
import { casosCiencias } from './casos-ciencias.js';

const instruccion = /\b(?:usa(?:ndo)?|utiliza(?:ndo)?|aplica(?:ndo)?|emplea(?:ndo)?|mediante el método|por el método|factoriza(?:ndo)?|sustituye|despeja|multiplica ambos|divide ambos|primero calcula|recuerda que|pista|utilice|utilice la|calcula primero|calcule primero|comienza por|empieza por|siguiendo los pasos|sustituy[ae]|aplique|aplicando|ayúdate|simplifique|encontraste|acabamos de|recuerde|sugerencia)\b/iu;
const remite = /\b(?:anterior(?:es)?|de antes|de arriba|de la figura|en la figura|este gráfico|esta gráfica|el dibujo|el diagrama|la simulación|el deslizador|la curva azul|acabas de|que obtuviste|del ejemplo|de la pantalla|anteriormente|el gráfico de arriba|que acabas|que encontraste|este deslizador|la curva azul|la figura muestra|las cifras de arriba)\b/iu;
const ayudaExplicita = /(?:\b(?:defini[oó] el|recuerd[ae] que|con la f[oó]rmula|sustituyendo|ahora divide|ya has calculado|el paso anterior|pista\s*:|hint\s*:)|\([^)]{0,70}(?:÷|\\approx|\\(?:tan|sin|cos)\^)[^)]*\))/iu;
function propio(l, step) {
  const question=[step.body,step.prompt].filter(Boolean).join('\n\n');
  if (!question || step.widget || instruccion.test(question) || remite.test(question) || ayudaExplicita.test(question) ||
      /\b(?:la derivada de .+? es|puedes usar|podemos usar|por la fórmula|consejo|como acabas|acabas de|como vimos|sabemos que al|vuelve a|si has|en el paso|de la pregunta|del paso|el ejemplo anterior)\b|\([^)]*(?:\\approx|≈|\\tan\^|\\sin\^|\\cos\^)[^)]*\)/iu.test(question)) return null;
  if (step.type === 'numeric' && Number.isFinite(step.answer) && /\d/.test(question)) {
    return {pregunta:question,solucion:step.explain,respuesta:step.answer,unidad:step.unit || '',tol:step.tol,relTol:step.relTol,variante:'Cálculo',leccion:l.id};
  }
  return null;
}
function construirCaso(curso, lesson) {
  const termino = terms[curso]?.[lesson.id];
  if (!termino) return;
  // The model is one admissible example. The pupil chooses the unknown and
  // supplies the data, so a different valid construction must receive credit.
  for (const step of lesson.steps) {
    const caso = propio(lesson,step);
    if (!caso || !caso.unidad || !Number.isSafeInteger(caso.respuesta)) continue;
    const meta = caso.respuesta.toLocaleString('es-ES') + ' ' + caso.unidad;
    return {pregunta:'Redacta un problema sobre «'+lesson.title+'» cuya respuesta sea '+meta+'. Elige datos distintos a los de clase y deja la cantidad buscada sin dar. Demuestra que tus datos determinan esa respuesta.',
      solucion:'Una referencia para comprobar tu construcción es este problema: '+caso.pregunta+'\n\n'+caso.solucion+'\n\nPara valorar otro ejemplo, reconstruye el resultado solo con sus datos y comprueba su unidad.',
      variante:'Construcción con resultado fijado'};
  }
  const [enunciado,modelo] = transfers[curso][lesson.id];
  return {pregunta:'Diseña una pregunta sobre «'+termino[0]+'» que se pueda decidir a partir de una situación concreta. Especifica la situación, resuelve tu pregunta y señala el hecho del que depende tu conclusión.',
    solucion:'Una construcción posible es esta: '+enunciado+'\n\n'+modelo+'\n\nOtra construcción también sirve si precisa qué se pregunta y ofrece una observación, propiedad o cálculo que permita decidirlo.',
    variante:'Construcción de un ejemplo'};
}

function originales(source,l,seed,derivado) {
  const key=source.id+'/'+l.id, result=[];
  const log = key === 'functions/logarithms';
  const add=(item,repaso)=>{
    if (item) result.push({...item,leccion:l.id,...(derivado ? {repasoLeccion:repaso} : {})});
  };
  const nuevo=examenRelatividad[key] || matesA[key] || matesB[key] || matesC[key] || cienciaA[key] || cienciaB[key];
  add(nuevo,log ? 'reto' : 'reto-final');
  const tema=source.id+'--'+l.id;
  add(ciencia0[tema] || ciencia1[tema] || ciencia2[tema],'inicio');
  for(const item of problemasDeModelo(key,seed)) add(item,'inicio');
  const reto=retos[source.id+'--'+l.id];
  if (!log && reto && !instruccion.test(reto[0]) && !remite.test(reto[0]) && !ayudaExplicita.test(reto[0])) {
    add({pregunta:reto[0],solucion:reto[1],variante:'Cambio de condiciones'},'contrastar-casos');
  }
  add(casosContraste[key],'contrastar-casos');
  add(casosMatematicas[key],log ? 'modelos' : 'contrastar-casos');
  add(casoVariable(key,seed),'contrastar-casos');
  for(const item of casosCiencias[key]?.examen || []) add(item,'taller-razonado');
  for(const item of casosRelacion(key,seed)) add(item,'variantes');
  if (!log) {
    add(examenLecturas(source,l,seed),'lectura-visual');
    add(construirCaso(source.id,l),'contrastar-casos');
  }
  return result;
}
export function preguntasExamen(c,source,seed=1) {
  if(c.standalone) {
    if(source.examen) return [...source.examen, ...extrasAlgebras(c.id,seed),
      ...extrasAnalisis(c.id,seed), ...extrasCursosRamas(c.id,seed), ...extrasFisicaAplicada(c.id,seed), ...extrasEspecialidadesFisica(c.id,seed)];
    const propios=source.chapters?.flatMap(ch=>ch.lessons.flatMap(l=>(l.examen || []).map(x=>({...x,leccion:l.id}))));
    if(propios?.length) return propios;
    const authored=ampliaciones[c.id].examen.map(x=>({...x,leccion:'taller-integrado-1'}));
    const variable=casoVariable(c.id,seed);
    if(variable) authored.push({...variable,leccion:'taller-datos'});
    return evaluacionEtapas(c, source, [...(source.examenAdicional || []), ...authored]);
  }
  const lessons=cursoDeOrigen(source).chapters.flatMap(x=>x.lessons);
  const items=c.sourceId?lessons.filter(l=>l.id===c.sourceLesson):lessons;
  const unique=new Map();
  for(const lesson of items){
    for(const entry of originales(source,lesson,seed,!!c.sourceId)){
      if(!unique.has(entry.pregunta)) unique.set(entry.pregunta,entry);
    }
  }
  if (c.id==='functions--logarithms') {
    for (const q of examenLogaritmos(seed)) unique.set(q.pregunta,q);
  }
  return [...unique.values()];
}
