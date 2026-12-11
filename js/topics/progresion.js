// Cada modelo de solución procede del mismo caso que su enunciado.
// Conservar dos intentos distintos evita convertir el reto en una copia del ejemplo guiado.
function retoDePaso(s) {
  if(s.kicker==='Taller' || s.kicker==='Taller guiado' || s.reviewPrediction || s.prediction) return;
  const texto=[s.body,s.prompt].filter(Boolean).join('\n\n');
  if(!texto || /\b(?:anterior|que obtuviste|del primer caso)\b/iu.test(texto)) return;
  const solucion=s.explain || s.notebook?.model || s.after;
  if(!solucion) return;
  if(s.type==='numeric' && Number.isFinite(s.answer)){
    const valor=(s.display || s.answer.toLocaleString('es-ES',{maximumSignificantDigits:9}))+(s.unit?' '+s.unit:'');
    const intento=s.wrong?.find(x=>x.why && Number.isFinite(x.v) && x.v!==s.answer);
    if(intento){
      const propuesto=intento.v.toLocaleString('es-ES',{maximumSignificantDigits:9})+(s.unit?' '+s.unit:'');
      return {contexto:texto,pregunta:'En una hoja aparece '+propuesto+'. Decide si lo aceptarías y defiende tu decisión con un cálculo.',solucion:intento.why+'\n\n'+solucion+'\n\nResultado: '+valor,widget:s.widget};
    }
    return {contexto:texto,pregunta:'Resuelve la pregunta y justifica el resultado con los datos del enunciado.',solucion:solucion+'\n\nResultado: '+valor,widget:s.widget};
  }
  if(s.choices){
    const c=s.choices.find(x=>x.ok), d=s.choices.find(x=>!x.ok && x.why);
    if(!c || !d || s.choices.some(x=>/anteriores|(?:la|las) (?:opci[oó]n|respuestas?) [ABC]\b/i.test(x.t))) return;
    const par=texto.length%2 ? [c,d] : [d,c];
    return {contexto:texto,pregunta:'Compara estas dos propuestas. Decide qué puedes sostener y explica qué falla en la otra.\n\n- '+par[0].t+'\n- '+par[1].t,
      solucion:'«'+c.t+'». '+solucion+'\n\nSobre «'+d.t+'»: '+d.why,widget:s.widget};
  }
  if(s.notebook?.model && /[¿?]/.test(texto)){
    return {contexto:texto,pregunta:'Escribe una solución que otra persona pueda comprobar.',solucion,widget:s.widget};
  }
}

function actividades(leccion) {
  const candidatos=leccion.steps.map(retoDePaso).filter(Boolean);
  return candidatos;
}

export function conProgresion(chapters) {
  const todas=chapters.flatMap(ch=>ch.lessons);
  const candidatos=new Map(todas.map(l=>[l,actividades(l)]));
  return chapters.map(ch=>({...ch,lessons:ch.lessons.map(l=>{
    // Preferimos otro caso de esta unidad. Si la unidad es un taller de un solo caso,
    // se contrasta con un problema vecino del mismo capítulo y se indica la procedencia.
    const propios=candidatos.get(l);
    const indice=todas.indexOf(l);
    const previas=todas.slice(0,indice).reverse();
    const material=[l.title,l.summary,...l.steps.map(s=>s.body || s.prompt || '')].join(' ').toLowerCase();
    const afinidad=caso=>{
      const palabras=new Set(caso.contexto.toLowerCase().match(/[a-záéíóúñ]{6,}/g)||[]);
      return [...palabras].filter(p=>material.includes(p)).length;
    };
    const vecinas=[...ch.lessons.filter(otra=>previas.includes(otra)).reverse(),...previas];
    const opciones=[...new Set(vecinas)].flatMap(otra=>(candidatos.get(otra)||[]).map(caso=>({otra,caso,afin:afinidad(caso)})));
    const cercano=opciones.sort((a,b)=>b.afin-a.afin)[0];
    const local=propios.findLast(c=>c.pregunta.startsWith('En una hoja') || c.pregunta.startsWith('Compara')) || propios.at(-1);
    const otra=local ? null : cercano || todas.flatMap(otra=>(candidatos.get(otra)||[]).map(caso=>({otra,caso})))[0];
    const eleccion=local || otra?.caso;
    if(!eleccion) return l;
    const paso={type:'explain',kicker:'Reto de razonamiento',title:otra?'Resuelve otro caso':'Defiende tu solución',
      body:eleccion.contexto+'\n\n'+eleccion.pregunta,widget:eleccion.widget,
      notebook:{model:eleccion.solucion,criteria:'Comprueba si has justificado la conclusión con los datos del caso.'}};
    if(otra) paso.background=[{title:otra.otra.title,body:otra.otra.summary || otra.otra.title}];
    return {...l,steps:[...l.steps,paso]};
  })}));
}
