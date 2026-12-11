import { inversePractice } from './inverse-practice.js';

const print = x => x.toLocaleString('es-ES',{maximumSignificantDigits:9,useGrouping:false});
const answerText = (s,v) => print(v) + (s.unit ? ' '+s.unit : '');
function writing(title, context, prompt, model, criteria, widget) {
  return {type:'explain',kicker:'Taller',title,body:[context,prompt].filter(Boolean).join('\n\n'),widget,notebook:{model,criteria}};
}
const optionsText = s => s.choices.map(c=>'- '+c.t).join('\n');
function numerical(s, context) {
  const steps = [];
  if (s.wrong?.length) {
    // All values are the author's own diagnoses for this exact question.
    const error = s.wrong[0];
    steps.push(writing('Reconstruye el error',context,'Una persona obtiene **'+answerText(s,error.v)+'**. ¿Qué confusión podría llevar a ese resultado? ¿Cómo se lo explicarías?',error.why+'\n\n'+s.explain,
      'Comprueba que has explicado el error y dado una forma de corregirlo.',s.widget));
    if (s.wrong.length>1) {
      const other = s.wrong.find(w=>w.v!==error.v);
      if (other) steps.push(writing('Distingue dos errores',context,'Otra persona obtiene **'+answerText(s,other.v)+'**. Compara los dos intentos. ¿Qué revisarías en este segundo caso?',other.why+'\n\n'+s.explain,
        'Explica qué cambio harías en cada intento y cómo comprobarías la respuesta.',s.widget));
    }
  } else {
    steps.push(writing('Plantea el cálculo',context,'Antes de calcular, escribe qué buscas y cómo relacionarías los datos. Si la figura aporta información, indica qué leerías en ella.',s.explain,
      'Comprueba si tu planteamiento permite calcular la cantidad pedida con los datos disponibles.',s.widget));
  }
  const reverse = inversePractice({steps:[s]});
  if (reverse) steps.push(reverse, inversePractice({steps:[s]}, true));
  else steps.push(writing('Comprueba por otra vía',context,'Resuelve el problema y propón una comprobación: volver al dato inicial, comparar con una medida, estimar el tamaño del resultado o comprobar las unidades.',
    s.explain+'\n\nResultado de referencia: '+answerText(s,s.answer)+'.','Comprueba tanto el significado del resultado como el cálculo.',s.widget));
  return steps;
}
function choices(s, context) {
  const wrong = s.choices.filter(c=>!c.ok && c.why);
  const right = s.choices.filter(c=>c.ok);
  if (!wrong.length || !right.length) return [];
  const full = context+'\n\n'+optionsText(s);
  const error = wrong[0];
  const steps = [writing('Pon a prueba una propuesta',full,'Una persona elige «'+error.t+'». ¿Qué detalle del enunciado revisarías con ella?',
    error.why+'\n\n'+s.explain,'Identifica qué condición incumple la propuesta.',s.widget)];
  if (s.type==='multi' && right.length>1) {
    const target = right.at(-1);
    steps.push({type:'mcq',title:'Completa la selección',body:context+'\n\nYa se han seleccionado:\n\n'+right.slice(0,-1).map(c=>'- '+c.t).join('\n'),
      widget:s.widget,prompt:'¿Qué otra opción debes añadir?',choices:[{...target,ok:true},...wrong],explain:s.explain});
  } else {
    steps.push(writing('Defiende la respuesta',full,'¿Qué observación o cálculo respalda tu elección? Explica también por qué descartarías la alternativa más parecida.',
      'La respuesta esperada es '+right.map(c=>c.t).join(' · ')+'.\n\n'+s.explain,'Compara la razón que has dado con la explicación de referencia.',s.widget));
  }
  return steps;
}
function order(s,context) {
  if(s.items.length<3 || new Set(s.items).size!==s.items.length) return [];
  const missing = Math.floor(s.items.length/2);
  const target=s.items[missing];
  return [{type:'mcq',title:'Reconstruye el orden',widget:s.widget,body:context+'\n\n'+s.items.map((x,i)=>(i+1)+'. '+(i===missing?'□':x)).join('\n'),
    prompt:'¿Qué elemento falta en la casilla?',choices:s.items.map((t,i)=>({t,ok:i===missing,why:i===missing?undefined:'Este elemento ocupa el lugar '+(i+1)+' en la secuencia.'})),explain:s.explain},
    writing('Justifica una posición',context,'Explica por qué «'+target+'» queda entre «'+s.items[missing-1]+'» y «'+s.items[missing+1]+'».',s.explain,'Comprueba que se cumple el criterio a ambos lados de la posición.',s.widget)];
}
function simulation(s, context) {
  return [writing('Predice antes de mover',context,'Observa el estado inicial y anota qué cambio harías primero y qué esperas ver. Prueba tu predicción en la figura.',
    s.widget.hint && typeof s.widget.hint==='string' ? s.widget.hint+'\n\n'+s.explain : s.explain,'Distingue lo que predijiste de lo que observaste.',s.widget),
    {...s,title:'Alcanza el objetivo',kicker:'Prueba tu estrategia'}];
}

export function workshops(lesson) {
  const units=[];
  for(const [index,s] of lesson.steps.entries()){
    if(s.type==='explain') continue;
    const context=[s.body,s.prompt].filter(Boolean).join('\n\n');
    const tasks=s.type==='numeric'?numerical(s,context):s.choices?choices(s,context):s.type==='order'?order(s,context):s.type==='interactive'?simulation(s,context):[];
    if(tasks.length) units.push({id:'taller-'+(index+1),title:s.title,summary:tasks[0].title,icon:lesson.icon,steps:tasks,background:lesson.steps.slice(0,index),recap:[]});
  }
  return units;
}
