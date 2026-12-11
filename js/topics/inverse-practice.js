import { machine } from '../courses/_figs.js';

// Use only isolated arithmetic equalities that also verify numerically. A chain
// embedded in a larger expression may describe a different calculation.
const number = '(\\d{1,6}(?:[.,]\\d{1,4})?)';
const equality = new RegExp('^' + number + '\\s*(\\+|-|−|\\\\times|\\\\cdot|×|·|\\\\div|÷|/)\\s*' + number + '\\s*=\\s*' + number + '$');
const format = x => x.toLocaleString('es-ES',{useGrouping:false,maximumFractionDigits:5});
const operators = {
  '+': ['+', '−', (a,b)=>a+b, 'resta el primer sumando al total'],
  '-': ['−', '−', (a,b)=>a-b, 'resta el resultado al número inicial'],
  '*': ['×', '÷', (a,b)=>a*b, 'divide el producto entre el factor conocido'],
  '/': ['÷', '÷', (a,b)=>a/b, 'divide el dividendo entre el cociente'],
};
function normalized(op) {
  if (['\\times','\\cdot','×','·'].includes(op)) return '*';
  if (['\\div','÷','/'].includes(op)) return '/';
  return op==='−' ? '-' : op;
}
export function inversePractice(lesson, missingBoth = false) {
  for (const step of lesson.steps) {
    for (const match of (step.explain || '').matchAll(/\$([^$\n]+)\$/g)) {
      const parsed = equality.exec(match[1].trim());
      if (!parsed) continue;
      const [a,b,result] = [parsed[1],parsed[3],parsed[4]].map(n=>Number(n.replace(',','.')));
      const key = normalized(parsed[2]);
      const [sign,inverse,compute,method] = operators[key];
      if (a<=0 || b<=0 || result<=0 || Math.abs(compute(a,b)-result)>1e-8 || a===1 || b===1) continue;
      if (missingBoth) {
        const a2 = key === '+' ? a/2 : key === '-' ? a+1 : 2*a;
        const b2 = key === '+' ? b+a/2 : key === '-' ? b+1 : key === '*' ? b/2 : 2*b;
        return {type:'mcq', title:'¿Qué ocurre si faltan ambos datos?',
          soloTaller:true,
          prompt:'En el cálculo de «'+step.title+'» se borran los dos números. Solo queda □ '+sign+' □ = '+format(result)+'. Las casillas admiten números positivos. ¿Puedes reconstruir una única pareja?',
          choices:[{t:'Hay varias parejas posibles.',ok:true},{t:'El resultado basta para recuperar los dos números.',why:'Prueba a cambiar un número y a compensar ese cambio en el otro.'}],
          explain:'Comprueba estas dos posibilidades: '+format(a)+' '+sign+' '+format(b)+' = '+format(result)+' y '+format(a2)+' '+sign+' '+format(b2)+' = '+format(result)+'. Saber uno de los dos datos permitiría recuperar el otro.'};
      }
      const box = key === '+' || key === '*' ? machine([sign + format(a)], {input:'?',output:format(result)}) : undefined;
      const reverse = key==='+' || key==='*' ? [result,a] : [a,result];
      return {type:'numeric',soloTaller:true,title:'Recupera un dato del cálculo',widget:box,body:'En «'+step.title+'» se usó esta operación. Ahora conoces el resultado y falta uno de los datos.',
        prompt:format(a)+' '+sign+' □ = '+format(result)+'. ¿Qué número corresponde a la casilla?',answer:b,
        hint:'Para recuperar el dato, '+method+'.',
        explain:'Primero, '+method+': '+format(reverse[0])+' '+inverse+' '+format(reverse[1])+' = '+format(b)+'. Comprueba volviendo a la operación del enunciado: '+format(a)+' '+sign+' '+format(b)+' = '+format(result)+'.'};
    }
  }
}
