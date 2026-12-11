import { problemasMatematicas } from './problemas-ramas-matematicas.js';
import { problemasFisica } from './problemas-ramas-fisica.js';

function problemaDeTransferencia(id, lessonId) {
  const caso = problemasMatematicas[id] || problemasFisica[id];
  if (!caso || caso[0] !== lessonId) return [];
  const [, title, body, pista, desarrollo, comprobacion] = caso;
  return [{
    type: 'explain', kicker: 'Problema de transferencia', title, body,
    guide: [pista],
    notebook: {
      model: [pista, desarrollo, comprobacion].join('\n\n'),
      criteria: 'Reconstruye el paso que te faltaba y comprueba tu conclusión con los datos del enunciado.',
    },
  }];
}

// Los capítulos comparten reproductor, progreso y pantalla de examen con los cursos originales.
export function cursoRama({id,title,cover,subject,tagline,description,lessons,level='Avanzado',stage,capitulos}) {
  const units=lessons.map(l=>{
    const ejemplo=l.pasos.map((body,i)=>({
      type:'explain',title:l.title,kicker:'Ejemplo resuelto · '+(i+1)+' de '+l.pasos.length,
      body:i===0 ? l.idea+'\n\n'+body : body
    }));
    const background=[
      {title:'Situación inicial',prompt:l.pregunta,body:l.idea,widget:l.widget},
      ...ejemplo.map((s,i)=>({...s,title:'Paso '+(i+1)}))
    ];
    const practica=l.calculo ? {
      type:'numeric',title:'Ahora te toca',background,prompt:l.practica,...l.calculo,explain:l.solucion
    } : {
      type:'explain',title:'Ahora te toca',background,body:l.practica,
      notebook:{model:[l.solucion,l.respuesta].filter(Boolean).join('\n\n'),
        criteria:'Compara el resultado y la justificación con tu respuesta.'}
    };
    return {
      id:l.id,title:l.title,icon:'layers',summary:l.pregunta,recap:[l.idea],
      steps:[
        {type:'mcq',title:l.title,prompt:l.pregunta,widget:l.widget,
          choices:[{t:l.opciones[0],ok:true},{t:l.opciones[1],why:l.diagnostico}],explain:l.idea},
        ...ejemplo,...(l.actividades || []),practica,...problemaDeTransferencia(id,l.id)
      ]
    };
  });
  const corte=capitulos?.corte ?? Math.ceil(units.length/2);
  const chapters=corte < units.length ? [
    {title:capitulos?.primero || 'De la intuición al modelo',lessons:units.slice(0,corte)},
    {title:capitulos?.segundo || 'Aplicaciones y límites',lessons:units.slice(corte)}
  ] : [{title,lessons:units}];
  return {id,title,cover,subject,tagline,description,level,standalone:true,
    stage:stage || (subject==='physics'?'Física avanzada':'Especializaciones'),chapters,
    examen:lessons.map(l=>({leccion:l.id,pregunta:l.reto,solucion:l.modelo,variante:'Resolución independiente'}))};
}
