const scenarios = new Set(['motion','forces','electricity','energy','heat','waves','oceanwaves','navigation','maps','light','sound','circular','astronomy','climate','weather','materials','gravity','thermo','fluids','planets','skyoptics','telescopes','exoplanets','tides','earthquakes','sports','optics','rotation','gyroscopes','machines']);
const format = x => x.toLocaleString('es-ES', { maximumFractionDigits: 2, useGrouping: false });

function sample(spec, fractions = [0.2,0.35,0.55,0.73,0.85]) {
  if (spec.kind !== 'graph' || spec.axes === false || spec.axes?.xfmt || spec.axes?.yfmt) return;
  const { xmin = -5, xmax = 5, ymin = -5, ymax = 5 } = spec;
  const p = Object.fromEntries(Object.entries(spec.params || {}).map(([k,v]) => [k,v.value]));
  for (const curve of spec.curves || []) {
    if (!curve.f || curve.param || curve.dash || (curve.visible && !curve.visible(p))) continue;
    const edge = (v, fallback) => typeof v === 'function' ? v(p) : v ?? fallback;
    const left = Math.max(xmin, edge(curve.from, xmin));
    const right = Math.min(xmax, edge(curve.to, xmax));
    if (!(left < right)) continue;
    const points = fractions.map(t => {
      const x = Number((left + t * (right-left)).toFixed(2));
      return {x, y:curve.f(x,p)};
    }).filter(pt => pt.x > left && pt.x < right && Number.isFinite(pt.y) && pt.y > ymin && pt.y < ymax);
    const a = points[0];
    const b = points.find(pt => a && pt.x > a.x && Math.abs(pt.y-a.y) > Math.max(0.1,(ymax-ymin)*0.14));
    if (b) return {a,b,p,curve,left,right};
  }
}

export function graphPractice(source, lesson) {
  if (source.subject !== 'math' && !scenarios.has(source.id)) return;
  for (const step of lesson.steps) {
    if (!step.widget) continue;
    const pair = sample(step.widget);
    if (!pair) continue;
    const {a,b,p,curve,left,right} = pair;
    const {xmin,xmax,ymin,ymax,axes,grid,gridX,gridY,equal} = step.widget;
    const widget = {kind:'graph',xmin,xmax,ymin,ymax,axes,grid,gridX,gridY,equal,
      curves:[{color:'blue',f:x=>curve.f(x,p),from:left,to:right}],
      points:[a,b].map((pt,i)=>({x:()=>pt.x,y:()=>pt.y,label:i?'B':'A',color:i?'coral':'teal'}))};
    const high = a.y > b.y ? 'A':'B';
    const prompt = 'Compara las alturas de A y B en la curva. ¿Qué punto tiene la coordenada vertical mayor?';
    const first = {type:'mcq',title:'Compara dos puntos',body:step.title,widget,prompt,
      choices:[{t:high,ok:true},{t:high==='A'?'B':'A',why:'Sigue cada punto horizontalmente hasta el eje vertical. Compara las alturas que has marcado.'}],
      explain:'A tiene altura aproximada '+format(a.y)+' y B tiene altura aproximada '+format(b.y)+'. El valor mayor corresponde a '+high+'.'};
    const y1=Number(a.y.toFixed(2)), y2=Number(b.y.toFixed(2));
    const avance=Number((b.x-a.x).toFixed(2));
    const tasa=Number(((y2-y1)/avance).toFixed(2));
    return {id:'lectura-visual',title:'Interpreta la figura',summary:step.title,icon:'layers',steps:[first,
      {type:'numeric',title:'Calcula el cambio',widget,body:'Usa estas lecturas redondeadas: altura de A = '+format(y1)+' y altura de B = '+format(y2)+'.',
        prompt:'¿Cuánto cambia la coordenada vertical al pasar de A a B? Incluye el signo.',answer:Number((y2-y1).toFixed(2)),
        hint:'Empieza por la lectura final y réstale la inicial.',explain:'Cambio = lectura de B menos lectura de A = ('+format(y2)+') − ('+format(y1)+') = '+format(y2-y1)+'.'},
      {type:'numeric',title:'Relaciona ambos cambios',widget,
        body:'En la horizontal, A está en '+format(a.x)+' y B en '+format(b.x)+'. Sus alturas redondeadas son '+format(y1)+' y '+format(y2)+'.',
        prompt:'¿Cuánto cambia la altura por unidad de avance horizontal, en promedio? Redondea a dos decimales.',answer:tasa,tol:0.0050001,
        explain:'La variación vertical es '+format(y2-y1)+' y el avance horizontal es '+format(avance)+'. Su cociente, '+format(tasa)+', es la pendiente de la recta que pasa por A y B.'},
      {type:'mcq',title:'¿Qué puedes concluir?',prompt:'Si solo te dan las coordenadas de A y B, ¿bastan esas dos lecturas para conocer la curva completa entre ellas?',
        choices:[{t:'Hace falta conocer la regla o tener más información.',ok:true},{t:'Sí, la curva tiene que ser la recta que une los puntos.',why:'Una recta y una curva pueden pasar por los mismos dos puntos.'}],
        explain:'Dos puntos determinan una recta, pero el fenómeno solo seguirá esa recta si tienes un motivo para suponer que la relación es lineal.'}],
      recap:['Compara las coordenadas de los puntos. El cambio entre dos lecturas es el valor final menos el inicial.']};
  }
}

export function examenLecturas(source, lesson, seed) {
  // Use only lessons with a visual-reading workshop for remediation. Both readings
  // come from the same visible curve and the same parameter settings.
  const workshop = graphPractice(source,lesson);
  if (!workshop) return;
  const offset = (seed >>> 0) % 4 / 100;
  const fractions = [0.11,0.28,0.48,0.67,0.91].map(t=>t+offset);
  const graph = workshop.steps[0].widget;
  const pair = sample(graph,fractions);
  if (!pair) return;
  const {a,b} = pair;
  const ya = Number(a.y.toFixed(2)), yb = Number(b.y.toFixed(2));
  const dx = Number((b.x-a.x).toFixed(2));
  const cambio = (yb-ya)/dx;
  const punto = (x,y) => '(' + format(x) + ' | ' + format(y) + ')';
  return {pregunta:'En «'+lesson.title+'», un registro da dos parejas de coordenadas (horizontal | vertical): '+punto(a.x,ya)+' y '+punto(b.x,yb)+'. Entre esas lecturas, ¿cuál fue el cambio vertical medio por unidad de avance horizontal? Da el resultado con su signo y dos decimales.',
    respuesta:Number(cambio.toFixed(2)),tol:0.0050001,variante:'Tasa media entre dos lecturas',
    solucion:'La coordenada vertical cambia en ('+format(yb)+') − ('+format(ya)+') = '+format(yb-ya)+'. La horizontal avanza '+format(dx)+'. Dividir el primer cambio entre el segundo da '+format(cambio)+' por unidad horizontal.'};
}
