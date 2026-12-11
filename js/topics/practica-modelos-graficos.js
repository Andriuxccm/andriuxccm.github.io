// Cada lectura se toma de la función que dibuja el curso, con sus ajustes de partida.
const numero = new Intl.NumberFormat('es-ES', { maximumSignificantDigits: 6, useGrouping: false });
const redondear = x => Number.isFinite(x) ? Number(x.toPrecision(6)) : NaN;
const fmt = x => numero.format(Object.is(x, -0) ? 0 : x);
const unidades = new Set(('s ms min h día días año años m mm cm km μm nm Mpc m² cm² mm² m³ cm³ L mL kg g mg mol K °C °F ° ″ rad Hz MHz kHz N kN Pa kPa hPa MPa atm mmHg V mV A mA Ω kΩ W kW MW J kJ MJ kcal eV MeV m/s km/s km/h m/s² mm/s² W/m² kW/m J/kg Pa·s N/m kg/m³ kJ/mol mC C T tesla dB ppm £ € %'.split(' ')));
const nombresUnidad = {
  segundo: 's', segundos: 's', minuto: 'min', minutos: 'min', hora: 'h', horas: 'h',
  dias: 'días', 'litros por hora': 'L/h', 'por segundo': 's⁻¹',
};
const magnitudSimbolo = {
  't s': 'tiempo', 't min': 'tiempo', 't h': 'tiempo', 'v m/s': 'velocidad',
  'v km/h': 'velocidad', 'a m/s²': 'aceleración', 'F N': 'fuerza',
  'R Ω': 'resistencia', 'λ nm': 'longitud de onda',
};
const unidadesSolamente = {
  s: 'tiempo', min: 'tiempo', h: 'tiempo', días: 'tiempo', años: 'tiempo',
  '°C': 'temperatura', '°F': 'temperatura', dB: 'nivel sonoro', MW: 'potencia',
};
const colores = { blue:'azul', coral:'coral', teal:'verde azulado', violet:'violeta', amber:'ámbar', green:'verde' };

function eje(label) {
  if (typeof label !== 'string') return;
  const texto = label.trim();
  const solo = nombresUnidad[texto] || texto;
  if (unidadesSolamente[solo]) return { nombre: unidadesSolamente[solo], unidad: solo };
  if (texto === 'pH') return { nombre: 'pH', unidad: '' };
  const partes = /^([^()]+?)\s*\(([^()]+)\)$/.exec(texto);
  if (!partes) {
    if (/^(fracción de |relación de masa$|albedo |grado de polarización$|coeficiente de elevación$)/i.test(texto)) return { nombre: texto, unidad: '' };
    return;
  }
  const dimension = partes[2].trim();
  const unidad = nombresUnidad[dimension] || (unidades.has(dimension) && dimension);
  if (!unidad) return;
  const nombre = partes[1].trim();
  return { nombre: magnitudSimbolo[nombre+' '+unidad] || nombre, unidad };
}

const conUnidad = (valor, eje) => fmt(valor) + (eje.unidad ? ' ' + eje.unidad : '');
const extremo = (valor, ajustes, defecto) => typeof valor === 'function' ? valor(ajustes) : valor ?? defecto;

function modelosDelPaso(step) {
  const w = step.widget;
  if (w?.kind === 'track' && typeof w.x === 'function') {
    const unidad = w.unit || 'm';
    if (!unidades.has(unidad)) return [];
    return [{
      kind: 'graph', xmin: 0, xmax: w.T ?? 5, ymin: w.xmin ?? 0, ymax: w.xmax ?? 20,
      axes: { xlabel: 't (s)', ylabel: 'x (' + unidad + ')' }, params: w.params,
      curves: [{ f: w.x, color: 'coral' }], grid: false,
    }];
  }
  if (w?.kind === 'energy' && typeof w.track === 'function') {
    const masa = w.params?.m?.value ?? w.m ?? 1;
    const g = w.g ?? 9.8;
    const masaMax = Math.max(masa,w.params?.m?.max ?? masa);
    return [{
      kind:'graph', xmin:w.xmin ?? -5, xmax:w.xmax ?? 5, ymin:0, ymax:(w.ymax ?? 6)*masaMax*g,
      axes:{xlabel:'posición en la pista (m)',ylabel:'energía potencial gravitatoria (J)'},
      params:w.params?.m ? {m:w.params.m} : {}, grid:false,
      curves:[{color:'teal', f:(x,p)=>(p.m ?? masa)*g*w.track(x)}],
    }];
  }
  if (w?.kind !== 'graph' || !w.axes || w.axes.xfmt || w.axes.yfmt || !w.curves) return [];
  return [w];
}

function muestras(w, curva, p) {
  if (curva.visible && !curva.visible(p)) return;
  const xmin = w.xmin ?? -5, xmax = w.xmax ?? 5, ymin = w.ymin ?? -5, ymax = w.ymax ?? 5;
  const desde = Math.max(xmin, extremo(curva.from, p, xmin));
  const hasta = Math.min(xmax, extremo(curva.to, p, xmax));
  if (!(desde < hasta && ymin < ymax)) return;
  // La ventana se desplaza si parte de la curva sale de los ejes o pasa por un extremo.
  for (const [inicio, fin] of [[0.15, 0.85], [0.1, 0.5], [0.5, 0.9], [0.25, 0.65]]) {
    const puntos = [inicio, (inicio + fin) / 2, fin].map(fraccion => {
      const x = redondear(desde + (hasta - desde) * fraccion);
      return { x, y: redondear(curva.f(x, p)) };
    });
    if (puntos.some(({x,y}) => !Number.isFinite(y) || x < desde || x > hasta || y < ymin || y > ymax)) continue;
    const [a,b,c] = puntos;
    if (!(a.x < b.x && b.x < c.x)) continue;
    const resolucion = (ymax - ymin) / 30;
    if (Math.min(Math.abs(a.y-b.y), Math.abs(b.y-c.y), Math.abs(a.y-c.y)) < resolucion) continue;
    return { puntos, desde, hasta };
  }
}

function fichaDeModelo(w, curva, step, lesson) {
  const horizontal = eje(w.axes.xlabel), vertical = eje(w.axes.ylabel);
  if (!horizontal || !vertical || typeof curva.f !== 'function' || curva.param || curva.dash) return;
  const p = Object.fromEntries(Object.entries(w.params || {}).map(([k,v])=>[k,v.value]));
  const muestra = muestras(w, curva, p);
  if (!muestra) return;
  const {puntos, desde, hasta} = muestra;
  const color = curva.color || 'blue';
  const widget = {
    kind: 'graph', axes: w.axes, xmin: w.xmin, xmax: w.xmax, ymin: w.ymin, ymax: w.ymax,
    grid: w.grid, gridY: w.gridY, height: w.height, padL: w.padL, padB:w.padB,
    curves: [{color, f: x=>curva.f(x,p), from:desde, to:hasta}],
    points: puntos.map(({x,y},i)=>({x:()=>x, y:()=>y, label:['A','B','C'][i], color})),
  };
  const cual = w.curves.filter(c=>c.f && !c.dash && (!c.visible || c.visible(p))).length > 1 && colores[color]
    ? ' Se muestra la curva de color '+colores[color]+'.' : '';
  const titulo = [lesson.title,step.title].filter((valor,i,lista)=>valor && lista.indexOf(valor)===i).join(' · ');
  const contexto = 'Modelo de «'+titulo+'». Eje horizontal: '+w.axes.xlabel+'. Eje vertical: '+w.axes.ylabel+'.'+cual;
  return { widget, contexto, horizontal, vertical, puntos, curva, w, p };
}

function redactar({widget, contexto, horizontal, vertical, puntos}) {
  const [a,b,c] = puntos;
  const X = x=>conUnidad(x,horizontal), Y = y=>conUnidad(y,vertical);
  const x = horizontal.nombre, y = vertical.nombre;
  const punto = p=>'('+X(p.x)+'; '+Y(p.y)+')';
  const ficha = (texto,solucion)=>({pregunta:contexto+'\n\n'+texto,solucion,widget});
  const incremento = c.y-a.y, intervalo = c.x-a.x;
  const prevista = a.y + incremento*(b.x-a.x)/intervalo;
  const errorRecta = b.y-prevista;
  const precision = 0.00002 * Math.max(Math.abs(a.y), Math.abs(b.y), Math.abs(c.y));
  const unidadTasa = (vertical.unidad || 'unidades de '+y)+' por '+(horizontal.unidad || 'unidad de '+x);
  return {
    verbales: [
      ficha('Dos personas transcriben '+y+' cuando '+x+' vale '+X(b.x)+'. Una anota '+Y(a.y)+' y otra '+Y(b.y)+'. ¿Qué lectura respalda la gráfica y en cuánto se desvía la otra?',
        'La vertical que sale de '+X(b.x)+' pasa por B. El modelo da aproximadamente '+Y(b.y)+'. La discrepancia absoluta de la primera anotación es '+Y(Math.abs(a.y-b.y))+'.'),
      ficha('Una anotación conserva la lectura «'+y+' = '+Y(c.y)+'», pero se ha borrado el valor de '+x+'. Los tres candidatos son '+[a,b,c].map(q=>X(q.x)).join(', ')+'. ¿Cuál concuerda con la curva?',
        'Los puntos A, B y C dan aproximadamente '+[a,b,c].map(q=>Y(q.y)).join(', ')+' en ese orden. Entre los tres candidatos, la anotación corresponde a C, con '+x+' = '+X(c.x)+'.'),
    ],
    formales: [
      ficha('Usa las lecturas redondeadas A = '+punto(a)+' y C = '+punto(c)+'. Calcula la variación media de '+y+' por unidad de '+x+' sobre ese intervalo. Explica su signo.',
        'El cambio vertical es '+Y(incremento)+' y el avance horizontal es '+X(intervalo)+'. Su cociente vale aproximadamente '+fmt(incremento/intervalo)+' '+unidadTasa+'. El signo '+(incremento>0?'positivo indica un aumento':'negativo indica una disminución')+' entre los extremos.'),
      ficha('Con A = '+punto(a)+' y C = '+punto(c)+', interpola linealmente el valor en '+X(b.x)+'. El modelo da '+Y(b.y)+' en B. ¿Qué diferencia hay entre el modelo y la interpolación? Usa seis cifras significativas como máximo.',
        'La fracción recorrida es ('+fmt(b.x)+' − '+fmt(a.x)+') / ('+fmt(c.x)+' − '+fmt(a.x)+'). Aplicada al cambio entre A y C da una predicción de '+Y(prevista)+'. '+(Math.abs(errorRecta)<=precision
          ? 'El valor del modelo coincide con la interpolación dentro de la precisión de las lecturas. Una coincidencia en B por sí sola no determina la curva completa.'
          : 'Modelo menos interpolación vale aproximadamente '+Y(errorRecta)+'. El signo sitúa B '+(errorRecta>0?'por encima':'por debajo')+' de la recta AC.')),
    ],
  };
}

// En estos pares de ejes una integral representa otra magnitud física del tema.
function acumulacion(modelo) {
  const {w, widget, puntos, contexto, horizontal, vertical} = modelo;
  const [a,b,c] = puntos;
  const tiempo = horizontal.nombre==='tiempo' && horizontal.unidad==='s';
  let magnitud, unidad;
  if (tiempo && vertical.nombre==='velocidad' && vertical.unidad==='m/s') [magnitud,unidad]=['desplazamiento','m'];
  if (tiempo && vertical.nombre==='aceleración' && vertical.unidad==='m/s²') [magnitud,unidad]=['cambio de velocidad','m/s'];
  if (tiempo && /potencia/.test(vertical.nombre) && vertical.unidad==='W') [magnitud,unidad]=['energía transferida','J'];
  if (tiempo && /fuerza/.test(vertical.nombre) && vertical.unidad==='N') [magnitud,unidad]=['impulso de la fuerza','N·s'];
  if (tiempo && /corriente/.test(vertical.nombre) && vertical.unidad==='A') [magnitud,unidad]=['carga transferida','C'];
  if (!magnitud) return;
  const primero=(b.x-a.x)*(a.y+b.y)/2, segundo=(c.x-b.x)*(b.y+c.y)/2;
  const pares=puntos.map(p=>'('+fmt(p.x)+'; '+fmt(p.y)+')').join(', ');
  return {
    widget,pregunta:contexto+'\n\nLas lecturas (tiempo en s; '+w.axes.ylabel+') son '+pares+'. Estima la siguiente magnitud entre A y C: '+magnitud+' mediante dos trapecios. Indica en qué supuesto se basa la estimación.',
    solucion:'En AB, el ancho temporal por la semisuma de las dos lecturas da '+fmt(primero)+' '+unidad+'. En BC da '+fmt(segundo)+' '+unidad+'. La suma con signo es aproximadamente '+fmt(primero+segundo)+' '+unidad+'. El método aproxima cada tramo por la recta entre sus extremos. Si el tramo es lineal, su área trapezoidal es exacta para las lecturas sin redondear.',
  };
}

// Compara dos configuraciones solo cuando un deslizador altera la curva y ambas
// lecturas siguen siendo visibles y válidas en el mismo intervalo de entrada.
function compararAjustes(modelo) {
  const {w,p,curva,puntos,widget,horizontal,vertical,contexto} = modelo;
  const [a,b,c] = puntos;
  for (const [clave,def] of Object.entries(w.params || {})) {
    if (def.slider===false || !def.label || !Number.isFinite(def.value)) continue;
    for (const valor of [def.max,def.min]) {
      if (!Number.isFinite(valor) || valor===p[clave]) continue;
      const nuevo = {...p,[clave]:valor};
      if (curva.visible && !curva.visible(nuevo)) continue;
      const desde = Math.max(widget.curves[0].from,extremo(curva.from,nuevo,w.xmin ?? -5));
      const hasta = Math.min(widget.curves[0].to,extremo(curva.to,nuevo,w.xmax ?? 5));
      if (a.x<desde || c.x>hasta) continue;
      const lecturas = puntos.map(q=>redondear(curva.f(q.x,nuevo)));
      if (lecturas.some(y=>!Number.isFinite(y) || y<(w.ymin ?? -5) || y>(w.ymax ?? 5))) continue;
      const [ya,yb,yc] = lecturas;
      if (Math.abs(yb-b.y)<((w.ymax ?? 5)-(w.ymin ?? -5))/20) continue;
      const etiqueta = valor => def.format ? def.format(valor) : fmt(valor);
      const Y = y=>conUnidad(y,vertical), X = x=>conUnidad(x,horizontal);
      const inicial = etiqueta(p[clave]), alternativo = etiqueta(valor);
      if (inicial===alternativo) continue;
      const doble = {...widget,curves:[
        {...widget.curves[0],color:'blue',from:desde,to:hasta},
        {color:'coral',f:x=>curva.f(x,nuevo),from:desde,to:hasta},
      ],points:[]};
      const presentacion = contexto.split(' Se muestra la curva de color ')[0]+' Los valores de '+def.label+' son '+inicial+' (azul) y '+alternativo+' (coral).';
      const cambioA = ya-a.y, cambioC = yc-c.y;
      const precision = 0.00004*Math.max(...[ya,a.y,yc,c.y].map(Math.abs));
      return {
        verbal: {widget:doble,pregunta:presentacion+'\n\nCon '+horizontal.nombre+' = '+X(b.x)+', una lectura de '+vertical.nombre+' da '+Y(yb)+'. ¿Qué ajuste la explica? ¿Cuánto cambiaría la lectura al usar el otro?',
          solucion:'El modelo azul da '+Y(b.y)+' y el coral da '+Y(yb)+'. La lectura corresponde al ajuste '+alternativo+'. Pasar al ajuste azul cambia el resultado en '+Y(b.y-yb)+' (azul menos coral).'},
        formal: {widget:doble,pregunta:presentacion+'\n\nUna hipótesis predice que el cambio de ajuste suma una constante a toda la curva. Para '+horizontal.nombre+' = '+X(a.x)+', las salidas azul y coral son '+Y(a.y)+' y '+Y(ya)+'. Para '+X(c.x)+', son '+Y(c.y)+' y '+Y(yc)+'. Contrasta la hipótesis con esos dos pares.',
          solucion:'Coral menos azul da '+Y(cambioA)+' en la primera entrada y '+Y(cambioC)+' en la segunda. '+(Math.abs(cambioA-cambioC)<=precision
            ? 'La diferencia coincide dentro de la precisión mostrada. Estas dos observaciones son compatibles con un desplazamiento constante. Para establecerlo en todo el intervalo hace falta comprobar la expresión del modelo.'
            : 'Los valores difieren incluso teniendo en cuenta el redondeo. El efecto del ajuste depende de la entrada, por lo que un desplazamiento constante no explica ambas observaciones.')},
      };
    }
  }
}

export function modelosGraficos(course, lesson) {
  const salida = {verbales:[], formales:[]};
  let conAcumulacion = false, conComparacion = false;
  // El taller de lectura general ya reutiliza una curva de otra lección.
  if (lesson.id==='lectura-visual') return salida;
  const tema = course.sourceId ? course.title : lesson.title;
  for (const step of lesson.steps || []) {
    if (step.kicker === 'Reto de razonamiento' || step.title === 'Compara dos puntos') continue;
    for (const w of modelosDelPaso(step)) {
      for (const curva of w.curves) {
        const modelo = fichaDeModelo(w,curva,step,{title:tema});
        if (!modelo) continue;
        if (!salida.verbales.length) {
          const base = redactar(modelo);
          salida.verbales.push(...base.verbales);
          salida.formales.push(...base.formales);
        }
        if (!conAcumulacion) {
          const integral = acumulacion(modelo);
          if (integral) {salida.formales.push(integral);conAcumulacion=true;}
        }
        const comparacion = !conComparacion && compararAjustes(modelo);
        if (comparacion) {
          salida.verbales.push(comparacion.verbal);
          salida.formales.push(comparacion.formal);
          conComparacion = true;
        }
        if (conComparacion && conAcumulacion) return salida;
      }
    }
  }
  return salida;
}
