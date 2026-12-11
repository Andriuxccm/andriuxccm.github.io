import { h } from '../lib/dom.js';
import { md } from '../lib/md.js';
import { paths } from '../routes.js';
import { preguntasExamen } from './banco-examen.js';

const referenciaLogaritmos=[
  ['6.3 · Convertir entre forma exponencial y logarítmica y calcular valores','inicio','valores','aproximacion'],
  ['6.4 · Interpretar dominio, asíntotas, crecimiento y traslaciones','graficas','dominio','graficas-transformadas'],
  ['6.5 · Desarrollar y condensar expresiones y cambiar de base','propiedades','aproximacion'],
  ['6.6 · Resolver ecuaciones exponenciales y logarítmicas y descartar soluciones','ecuaciones','ecuaciones-compuestas','modelos-inversos']
];

function referenciaLog(course){
  const lessons=new Map(course.chapters.flatMap(ch=>ch.lessons).map(l=>[l.id,l]));
  return h('section',h('h3','Objetivos de álgebra y precálculo'),
    h('p','Correspondencia con objetivos de las secciones 6.3 a 6.6 de Algebra and Trigonometry 2e.'),
    h('ul',referenciaLogaritmos.map(([objetivo,...ids])=>h('li',objetivo,
      h('ul',ids.map(id=>h('li',h('a',{href:paths.lesson(course.id,id)},lessons.get(id).title))))))),
    h('a.back-link',{href:'https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-key-concepts'},'Consultar los objetivos de OpenStax'));
}

export function cobertura(meta,loadCourse) {
  const panel=h('details.step-guide',h('summary','Qué se enseña, qué se practica y qué entra en el examen'));
  let loading=false;
  panel.addEventListener('toggle',async()=>{
    if(!panel.open || loading || panel.childElementCount>1)return;
    loading=true;
    try {
      const course=await loadCourse(meta.id);
      const source=meta.sourceId ? await loadCourse(meta.sourceId) : course;
      const bank=preguntasExamen(meta,source);
      const problemasPorLeccion=new Map();
      for (const q of bank) {
        const id=q.repasoLeccion || (!meta.sourceId && q.leccion);
        if (!id || q.repasoCurso) continue;
        if (!problemasPorLeccion.has(id)) problemasPorLeccion.set(id,[]);
        problemasPorLeccion.get(id).push(q);
      }
      const sections=course.chapters.map(chapter=>h('section',h('h3',chapter.title),
        ...chapter.lessons.map(lesson=>{
          const questions=problemasPorLeccion.get(lesson.id) || [];
          const tasks=lesson.steps.flatMap((step,i)=>step.type==='explain' && !step.notebook && !step.prediction ? [] :
            [h('li',h('a',{href:paths.lesson(meta.id,lesson.id,i+1)},step.title || 'Actividad '+(i+1)))]);
          return h('details.guide-part',h('summary',lesson.title),
            (lesson.recap || []).map(text=>h('div.prose',{html:md(text)})),
            tasks.length?h('ul',tasks):h('p','Lectura y ejemplo guiado.'),
            h('p.muted',questions.length ? 'Problemas del examen vinculados a esta lección: '+questions.length : 'Sin problema final vinculado específicamente a esta lección.'));
        })));
      const total=course.chapters.reduce((n,ch)=>n+ch.lessons.length,0);
      panel.append(h('p','En este curso hay '+total+' lecciones. El examen de referencia reúne '+bank.length+' problemas. '+problemasPorLeccion.size+' de las '+total+' lecciones tienen un problema de examen vinculado directamente.'),
        h('p','Abre una lección del índice para ver qué practicarás y entrar en la actividad.'));
      if(meta.id==='functions--logarithms')panel.append(referenciaLog(course));
      panel.append(...sections,
        h('a.back-link',{href:paths.exam(meta.id)},'Abrir el examen del curso'));
    } catch {
      const retry=h('button.btn',{onclick:()=>{retry.remove();panel.open=false;panel.open=true;}},'Volver a cargar el temario');
      panel.append(retry);
    } finally {loading=false;}
  });
  return panel;
}
