import { esProblema } from './practica-verbal.js';

const simbolos = /[=√∈∩∪²³≤≥⇒∀∃$]|\b(?:matriz|pendiente|fracción|intervalo|ángulo|simetría|polígono|secuencia|raíz|probabilidad|relación|conjunto|operación|forma|curva|vector|circuito|enlace|simetría|estado|magnitud)\b/iu;
const remite = /\b(?:paso anterior|resultado anterior|has calculado|acabas de|que obtuviste)\b/iu;

// Las preguntas conservan la figura original y las condiciones declaradas por su autor.
export function ejerciciosConFigura(lesson) {
  const verbales=[], formales=[];
  for(const [index,step] of lesson.steps.entries()){
    if(!step.widget || !['mcq','multi','order','numeric','interactive','explain'].includes(step.type)) continue;
    if(['Taller','Taller guiado','Contrasta los casos'].includes(step.kicker)) continue;
    const enunciado=[step.body,step.prompt].filter(Boolean).join('\n\n');
    if(!enunciado || remite.test(enunciado)) continue;
    let pregunta=enunciado;
    let solucion=step.explain || step.notebook?.model || step.after;
    if(!solucion) continue;
    if(step.choices?.length){
      pregunta+='\n\n'+step.choices.map(c=>'- '+c.t).join('\n');
      solucion=step.choices.filter(c=>c.ok).map(c=>c.t).join(' · ')+'\n\n'+solucion;
    }
    if(step.type==='order'){
      pregunta+='\n\n'+[...step.items.slice(1),step.items[0]].map(x=>'- '+x).join('\n');
      solucion=step.items.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\n'+solucion;
    }
    if(step.type==='numeric') solucion=(step.display || step.answer.toLocaleString('es-ES'))+(step.unit?' '+step.unit:'')+'.\n\n'+solucion;
    if(step.type==='explain' && !/[¿?]/.test(enunciado)) continue;
    const item={pregunta,solucion,widget:step.widget, paso:index+1, ...(step.type==='numeric' && {respuesta:step.answer,unidad:step.unit,tol:step.tol,relTol:step.relTol,errores:step.wrong})};
    if(esProblema(enunciado)) verbales.push(item);
    else if(simbolos.test(enunciado)) formales.push(item);
  }
  return {verbales,formales};
}
