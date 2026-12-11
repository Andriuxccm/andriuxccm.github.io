import { ejemplosDeTaller } from './examen-variable.js';
import { figurasDelTaller } from './figuras-del-taller.js';
import { primaria } from './examen-primaria.js';
import { secundaria } from './examen-secundaria.js';
import { grado } from './examen-grado.js';
import { especializaciones } from './examen-especializaciones.js';

export const ampliaciones = {...primaria,...secundaria,...grado,...especializaciones};

export function conTalleres(c) {
  const bank=ampliaciones[c.id];
  if(!bank) return c;
  const lessons=bank.lecciones.map((lesson,i)=>({
    id:'taller-integrado-'+(i+1),title:lesson.titulo,icon:'layers',summary:lesson.pasos[0].pregunta,
    steps:lesson.pasos.map((s,j)=>({type:'explain',kicker:'Resolución guiada',title:'Paso '+(j+1),body:s.pregunta,
      background:lesson.pasos.slice(0,j).map((prior,k)=>({title:'Paso '+(k+1),prompt:prior.pregunta,explain:prior.solucion})),
      notebook:{model:s.solucion,criteria:'Comprueba cómo el resultado de este paso responde a la pregunta.'}})),
    recap:lesson.pasos.slice(-1).map(s=>s.solucion)
  }));
  const [a,b]=ejemplosDeTaller(c.id);
  if(a && b) lessons.push({
    id:'taller-datos',title:'Resolver con otros datos',icon:'layers',summary:a.pregunta,recap:[a.solucion],
    steps:[
      {type:'explain',kicker:'Ejemplo guiado',title:'Interpreta el primer caso',body:a.pregunta,
        widget:figurasDelTaller(c.id,2),notebook:{model:a.solucion,criteria:'Identifica las condiciones, reconstruye la operación y comprueba la unidad de la respuesta.'}},
      {type:'numeric',title:'Cambia los datos',prompt:b.pregunta,answer:b.respuesta,unit:b.unidad,
        widget:figurasDelTaller(c.id,3),tol:b.tol,explain:b.solucion},
    ]
  });
  return {...c,chapters:[...c.chapters,{title:'Taller de resolución',lessons}]};
}
