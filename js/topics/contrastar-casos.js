import { openings } from './openings.js';
import { transfers } from './transfers.js';
import { retos } from './retos-matematicas.js';
import { ejemplosDeTaller } from './examen-variable.js';

const logaritmos = [
  ['Una placa duplica su temperatura absoluta en un modelo idealizado. ¿Qué cambio registra el logaritmo en base dos de la razón entre la temperatura y una referencia fija?', 'Si la razón inicial es r, la final es 2r. La diferencia es log₂(2r) − log₂(r) = 1, con independencia del valor inicial.'],
  retos['functions--logarithms'],
];

function cuaderno(title, body, model, criteria) {
  return {type:'explain', kicker:'Contrasta los casos', title, body, notebook:{model,criteria}};
}

export function contrastarCasos(curso, leccion) {
  const key = curso + '--' + leccion.id;
  const [[primera, razonA], [segunda, razonB]] = key === 'functions--logarithms' ? logaritmos : [
    openings[curso][leccion.id], transfers[curso][leccion.id],
  ];
  const comparacion = '**Caso A**\n\n' + primera + '\n\n**Caso B**\n\n' + segunda;
  const steps = [
    cuaderno('Reconstruye el enunciado', 'Se conserva la solución de un problema sobre «' + leccion.title + '» pero se perdió la pregunta.\n\n' + razonA + '\n\nEscribe un enunciado para el que este razonamiento sea válido. Incluye los datos o supuestos que necesita.', primera,
      'Tu enunciado puede ser distinto. Comprueba que cada dato usado en la solución se pueda obtener de él y que la conclusión responda a tu pregunta.'),
    cuaderno('Compara las condiciones', comparacion + '\n\nResuelve los dos casos. Señala en cada uno el dato o la condición de la que depende tu conclusión. ¿Qué parte del razonamiento puedes reutilizar?',
      '**Caso A**\n\n' + razonA + '\n\n**Caso B**\n\n' + razonB,
      'Revisa tus dos conclusiones por separado. Identifica una coincidencia o una diferencia concreta entre las justificaciones.'),
  ];
  const [a,b] = ejemplosDeTaller(curso + '/' + leccion.id);
  if (a && b) {
    steps.push(cuaderno('Elige cómo relacionar los datos',a.pregunta,a.solucion,'Comprueba que cada operación corresponde a una relación del enunciado.'),
      {type:'numeric',title:'Resuelve con otros datos',prompt:b.pregunta,answer:b.respuesta,tol:b.tol,unit:b.unidad,explain:b.solucion});
  }
  return {id:'contrastar-casos',title:'Reconstruir y comparar dos casos',summary:primera,icon:'layers',steps,recap:leccion.recap};
}
