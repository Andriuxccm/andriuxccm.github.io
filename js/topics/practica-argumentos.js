import { fragments } from '../lib/prose-fragments.js';
import { esProblema } from './practica-verbal.js';

const matematica=/\$|[=²³≤≥√∈∩∪⇒∀∃]|\b(?:paralel|pendiente|subgrupo|abierto|inyectiv|simetría|matriz|orden|derivada|probabilidad|sucesión|continuidad|transitiv|masa|energía|velocidad)/iu;
const remision=/\b(?:anterior|del paso|lo que acabas|del ejemplo anterior|ha[s]? obtenido|del primer caso)\b/iu;

function reconstruccion(step, modelo, bloques, pregunta) {
  // Se oculta el enlace interior, sin quitar datos del enunciado ni revelar toda la solución.
  const k=Math.floor(bloques.length/2);
  return {
    pregunta:pregunta+'\n\nUna solución comienza así:\n\n'+bloques.slice(0,k).join('\n\n')+
      '\n\nDespués de un paso omitido, continúa así:\n\n'+bloques.slice(k+1).join('\n\n')+
      '\n\nEscribe el paso que falta y explica cómo permite llegar a la línea siguiente.',
    solucion:'Un paso válido es el siguiente.\n\n'+bloques[k]+'\n\nEl razonamiento completo es:\n\n'+modelo,
    widget:step.widget
  };
}

export function argumentosDeLeccion(lesson) {
  const formales=[],verbales=[];
  const fuentes=new Set();
  for(const s of lesson.steps) {
    if(['Taller','Taller guiado','Contrasta los casos','Explica tu razonamiento','Reto de razonamiento'].includes(s.kicker))continue;
    const q=[s.body,s.prompt].filter(Boolean).join('\n\n');
    const modelo=s.notebook?.model || s.explain || s.after;
    if(!q || !modelo || q===modelo || remision.test(q) || !/[¿?]/.test(q) || fuentes.has(q)) continue;
    if(s.type==='interactive' || s.type==='order' || s.type==='multi')continue;
    const bloques=fragments(modelo);
    if(bloques.length<3 || bloques.some(x=>x.length<10)) continue;
    fuentes.add(q);
    const pregunta=s.choices ? q+'\n\n'+s.choices.map(o=>'- '+o.t).join('\n') : q;
    if(matematica.test(q+' '+modelo) && formales.length<3){
      formales.push(reconstruccion(s,modelo,bloques,pregunta));
    }
    // El caso inverso exige proponer la pregunta y las condiciones a partir de la evidencia.
    // Se admiten varias construcciones. La referencia incluye una que se sabe realizable.
    if(esProblema(q) && verbales.length<2 && !s.widget && !s.choices && !remision.test(modelo)){
      verbales.push({
        pregunta:'El informe de un problema conserva este razonamiento y ha perdido el enunciado.\n\n'+modelo+
          '\n\nReconstruye una situación que use esos datos y para la que la última afirmación responda a la pregunta. Indica qué condición de tu enunciado justifica el primer paso.',
        solucion:'Una situación que permite ese razonamiento es la siguiente.\n\n'+q+'\n\n'+modelo
      });
    }
  }
  return {formales,verbales};
}
