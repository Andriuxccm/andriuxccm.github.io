import { transfers } from './transfers.js';
import { relationUnit } from './relations.js';
import { terms } from './terms.js';
import { casosCiencias } from './casos-ciencias.js';

const note=(title,body,model,widget)=>({type:'explain',kicker:'Taller guiado',title,body,widget,
  notebook:{model,criteria:'Vuelve a tu respuesta. ¿Qué dato o relación justifica la conclusión?'}});
function opcion(s) {
  return s.choices?.find(o=>!o.ok && o.why);
}
function contenido(s) {
  return [s.body,s.prompt,s.choices?.map(c=>'- '+c.t).join('\n')].filter(Boolean).join('\n\n');
}
export function tallerRazonado(source,l) {
  const scenario=casosCiencias[source.id+'/'+l.id];
  const steps=(scenario?.pasos||[]).map((s,i)=>note(i?'Comprueba tu predicción':'Observa el caso',s.pregunta,s.solucion));
  const term=terms[source.id]?.[l.id];
  const chosen=l.steps.find(s=>opcion(s) && s.prompt && s.explain) || l.steps.find(s=>s.prompt && s.explain);
  if(!chosen) return null;
  const prior=l.steps.slice(0,l.steps.indexOf(chosen));
  if(term) steps.push(note('Pon la idea en palabras','¿Qué significa «'+term[0]+'» en este tema?',term[1]));
  const context=contenido(chosen);
  steps.push(note('De los datos a la conclusión',context,chosen.explain,chosen.widget));
  const wrong=opcion(chosen), number=chosen.wrong?.[0];
  if(wrong || number) {
    const proposed=wrong?.t ?? String(number.v)+(chosen.unit?' '+chosen.unit:'');
    steps.push(note('¿Qué cambiarías en este intento?', context+'\n\nUna persona propone «'+proposed+'». ¿Qué dato o propiedad permite comprobar esa propuesta?',(wrong?.why || number.why)+'\n\n'+chosen.explain,chosen.widget));
  }
  return {id:'taller-razonado',title:'Del enunciado a la solución',icon:'layers',summary:scenario?.pasos[0].pregunta||l.summary||l.title,
    background:prior,recap:l.recap,steps};
}

export function conGuiaDeOrigen(c) {
  return {...c,chapters:c.chapters.map(ch=>({...ch,lessons:ch.lessons.map(l=>{
    const workshop=tallerRazonado(c,l);
    const vocabulary=terms[c.id]?.[l.id];
    const application=transfers[c.id]?.[l.id];
    const relation=relationUnit(c.id+'/'+l.id);
    const practice=[...(workshop?.steps || [])];
    if(relation) practice.push(...relation.steps);
    if(application && !l.steps.some(step=>step.prompt===application[0] || step.body===application[0])) {
      practice.push({type:'explain',kicker:'Práctica de cierre',title:'Resuelve un caso distinto',
        body:application[0],notebook:{model:application[1],
          criteria:'Compara el dato que tomaste como punto de partida y la conclusión que obtuviste con los del ejemplo resuelto.'}});
    }
    return {...l,vocabulary:l.vocabulary || vocabulary,steps:[...(l.intro || []),...l.steps,...practice]};
  })}))};
}
