const value = x => x.toLocaleString('es-ES',{maximumSignificantDigits:9,useGrouping:false});
const dependent = /\b(anterior|anteriores|arriba|mism[oa]s?|esta (?:gráfica|figura|máquina|tabla)|este (?:gráfico|ejemplo)|en la figura)\b/i;

function standalone(step) {
  return step.type==='numeric' && !step.widget && !dependent.test(step.prompt) &&
    (!step.body || !dependent.test(step.body)) && (step.body || /\d/.test(step.prompt));
}

export function pairedProblems(lesson) {
  const cases = lesson.steps.filter(standalone);
  for (const [i,first] of cases.entries()) {
    const second = cases.slice(i+1).find(s=> s.unit===first.unit && s.prompt !== first.prompt &&
      Math.abs(s.answer-first.answer) > Math.max(0.001,Math.abs(s.answer)*0.05,Math.abs(first.answer)*0.05,
        (s.tol||Math.abs(s.answer)*(s.relTol||0))+(first.tol||Math.abs(first.answer)*(first.relTol||0))));
    if (!second) continue;
    const selectFirst = Array.from(lesson.id).reduce((sum,c) => sum+c.charCodeAt(0),0)%2 === 0;
    const target = selectFirst ? first : second;
    const label = value(target.answer)+(target.unit?' '+target.unit:'');
    const describe = s => [s.body,s.prompt].filter(Boolean).join('\n\n');
    const identify = {type:'mcq',title:'Relaciona un resultado con su problema',
      body:'**Problema A**\n\n'+describe(first)+'\n\n**Problema B**\n\n'+describe(second),
      prompt:'Una hoja de respuestas muestra '+label+' (aproximadamente, si hay redondeo). ¿A cuál de los dos problemas corresponde?',
      choices:[{t:'Problema A',ok:selectFirst,why:first.explain},{t:'Problema B',ok:!selectFirst,why:second.explain}],
      hint:'Estima la respuesta de cada problema por separado. Fíjate en lo que pide cada enunciado, aunque los datos se parezcan.',
      explain:'**A.** '+first.explain+'\n\n**B.** '+second.explain};
    if (!first.unit) return [identify];
    const distance = Math.abs(first.answer-second.answer);
    const tolerance = (first.tol || Math.abs(first.answer)*(first.relTol||0)) + (second.tol || Math.abs(second.answer)*(second.relTol||0));
    return [identify, {type:'numeric',title:'Compara los dos resultados',body:identify.body,
      prompt:'Resuelve los dos problemas. ¿Cuál es la diferencia absoluta entre sus resultados?',answer:distance,
      unit:first.unit,tol:Math.max(tolerance,1e-6,distance*1e-7),
      hint:'Se piden tres operaciones: resolver A, resolver B y restar el resultado menor al mayor.',
      explain:identify.explain+'\n\n**Comparación.** Resta el menor al mayor: '+value(Math.max(first.answer,second.answer))+' − ('+value(Math.min(first.answer,second.answer))+') = '+value(distance)+' '+first.unit+'.'}];
  }
  return [];
}
