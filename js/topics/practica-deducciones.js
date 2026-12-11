import { fichas } from './fichas.js';
import { openings } from './openings.js';
import { transfers } from './transfers.js';

const ejercicio = (pregunta,solucion) => ({pregunta,solucion});
const lista = xs => xs.map(x=>'- '+x).join('\n');
const normal = t => t.trim().toLocaleLowerCase('es').replace(/\s+/gu,' ');
const formato = new Intl.NumberFormat('es-ES',{useGrouping:false,maximumSignificantDigits:9});
const valor = (n,u) => formato.format(n)+(u?' '+u:'');
const instruccionesDePantalla = /(?:\b(?:arrastr[ae]|deslizador|simulación|botón|pulsa|gráfic[oa] (?:anterior|de arriba)|figura (?:muestra|anterior)|el dibujo|esta figura|la figura(?! de ocho)|estas cartas|curva azul|en la pantalla)\b)/iu;
const remision = /\b(?:anterior(?:es)?|esa (?:función|expresión|matriz|recta)|ese (?:caso|valor|sistema)|estas hipótesis|con esos datos|del paso|que acabas|que obtuviste)\b/iu;

function practicaOriginal(s) {
  return !s.widget && !s.prediction && !s.reviewPrediction &&
    !['Taller','Taller guiado','Explica tu razonamiento','Contrasta los casos','Resolución guiada'].includes(s.kicker);
}

function tesisDeUnaOpcion(s,autonomo) {
  // En las ramas, la pregunta inicial acompaña una ilustración orientativa.
  // Exigimos un enunciado explícito incluso si esa ilustración está presente.
  const inicialIlustrada=autonomo && s.widget && !s.kicker && (s.prompt || '').length>=52;
  if ((!practicaOriginal(s) && !inicialIlustrada) || s.type!=='mcq' || !s.prompt || !s.explain) return;
  const premisas=[s.body,s.prompt].filter(Boolean).join('\n\n');
  if (instruccionesDePantalla.test(premisas) || remision.test(premisas)) return;
  const correcta=s.choices.find(o=>o.ok);
  const alternativas=s.choices.filter(o=>!o.ok && o.why && o.t!==correcta?.t && o.why.trim().length>12);
  if (!correcta || !alternativas.length) return;
  const alternativa=alternativas[0];
  const hayLista=/cu[aá]l(?:es)? (?:de |es (?:la|el) mejor|es correct)|de (?:estas|estos|las siguientes|los siguientes)|el(?:i|e)ge|selecciona/i.test(s.prompt);
  const datos=hayLista ? premisas+'\n\n'+lista(s.choices.map(o=>o.t)) : premisas;
  const defender=premisas.length%2===0;
  const propuesta=defender ? correcta : alternativa;
  const modelo=defender ? 'La propuesta responde a la pregunta. '+s.explain :
    'La propuesta falla. '+alternativa.why+'\n\nLa respuesta que satisface la pregunta es «'+correcta.t+'». '+s.explain;
  return ejercicio(datos+'\n\nUna persona propone «'+propuesta.t+'». Señala qué dato o regla permite aceptar o descartar su respuesta y corrígela si hace falta.',modelo);
}

function intentoNumerico(s) {
  if (!practicaOriginal(s) || s.type!=='numeric' || !Number.isFinite(s.answer) || !s.explain) return;
  const propuesto=s.wrong?.find(o=>Number.isFinite(o.v) && o.v!==s.answer && o.why?.trim().length>10);
  const caso=[s.body,s.prompt].filter(Boolean).join('\n\n');
  if (!propuesto || !caso || instruccionesDePantalla.test(caso) || remision.test(caso)) return;
  const diferencia=Math.abs(propuesto.v-s.answer);
  const sentido=propuesto.v>s.answer ? 'por encima':'por debajo';
  // Cuando los números son aproximados, el desvío calculado también es aproximado.
  const valorPropuesto=valor(propuesto.v,s.unit), esperado=s.display || valor(s.answer,s.unit);
  return ejercicio(caso+'\n\nSe ha anotado '+valorPropuesto+'. Reconstruye el cálculo y decide en qué sentido se desvía ese intento del resultado.',
    s.explain+'\n\nEl resultado de referencia es '+esperado+'. La anotación queda '+sentido+' en aproximadamente '+valor(diferencia,s.unit==='%'?'puntos porcentuales':s.unit)+'. '+propuesto.why);
}

function pasoOmitido(s) {
  if (!practicaOriginal(s) || s.type!=='order' || s.items?.length<3 || !s.explain) return;
  const enunciado=[s.body,s.prompt].filter(Boolean).join('\n\n');
  if (!enunciado || instruccionesDePantalla.test(enunciado) || remision.test(enunciado)) return;
  const i=Math.floor(s.items.length/2);
  const pasos=s.items.map((v,j)=>(j+1)+'. '+(i===j?'□':v));
  return ejercicio(enunciado+'\n\nLa secuencia conserva este orden. Reconstruye el paso que ocupa la casilla y explica por qué se puede pasar de la línea anterior a la siguiente.\n\n'+pasos.join('\n'),
    'En la casilla va «'+s.items[i]+'». '+s.explain);
}

// Dos entradas del mismo modelo a abscisa fija permiten distinguir una curva
// que depende del parámetro de otra que solo depende de la abscisa.
function dosLecturas(s) {
  const w=s.widget;
  if (w?.kind!=='graph' || w.axes===false || w.axes?.xfmt || w.axes?.yfmt || !w.params) return;
  const base=Object.fromEntries(Object.entries(w.params).map(([k,v])=>[k,v.value]));
  const xs=[w.xmin,w.xmax];
  for (const pt of w.points || []) xs.push(typeof pt.x==='function'?pt.x(base):pt.x);
  for (const [k,p] of Object.entries(w.params)) {
    if (!p.label || p.slider===false || typeof p.label!=='string' || w.animate?.param===k || !Number.isFinite(p.value)) continue;
    for (const v of [p.min,p.max]) {
      if (!Number.isFinite(v) || p.value===v) continue;
      const otro={...base,[k]:v};
      for (const curva of w.curves || []) {
        if (typeof curva.f!=='function' || curva.param || curva.dash) continue;
        if (typeof curva.visible==='function' && (!curva.visible(base) || !curva.visible(otro))) continue;
        const extremo=(e,def,p)=>typeof e==='function'?e(p):e??def;
        const desde=Math.max(extremo(curva.from,w.xmin??-5,base),extremo(curva.from,w.xmin??-5,otro),w.xmin??-5);
        const hasta=Math.min(extremo(curva.to,w.xmax??5,base),extremo(curva.to,w.xmax??5,otro),w.xmax??5);
        const x=xs.find(n=>{
          if (!Number.isFinite(n) || n<desde || n>hasta) return false;
          const a=curva.f(n,base), b=curva.f(n,otro);
          return [a,b].every(y=>Number.isFinite(y) && y>=(w.ymin??-5) && y<=(w.ymax??5) && Math.abs(y*100-Math.round(y*100))<1e-8) && Math.abs(a-b)>0.05;
        });
        if (x==null) continue;
        const a=Number(curva.f(x,base).toFixed(2)), b=Number(curva.f(x,otro).toFixed(2));
        return ejercicio('En la curva de «'+s.title+'» se mantienen fijos la abscisa ('+formato.format(x)+') y los demás ajustes. Para «'+p.label+'» = '+formato.format(p.value)+' se lee una ordenada de '+formato.format(a)+'. Para «'+p.label+'» = '+formato.format(v)+' se lee '+formato.format(b)+'. ¿Es compatible el registro con que el parámetro no influya nunca sobre la ordenada? Justifica qué puedes deducir a partir de estas dos lecturas.',
          'A la misma abscisa se obtiene un cambio de ('+formato.format(b)+') − ('+formato.format(a)+') = '+formato.format(b-a)+'. Un par de resultados distintos con los demás ajustes fijos basta para refutar la independencia en todo el modelo. Para saber cómo varía la ordenada en otros puntos hay que consultar la curva o su regla.');
      }
    }
  }
}

// Se conservan el supuesto y la consecuencia literalmente. El resultado depende
// únicamente del valor lógico de la implicación, no de inventar una medición.
function implicacion(t,titulo) {
  if (typeof t!=='string') return;
  const re=/(?:^|[.!?]\s+|\n)(Si\s+([^,;:\n.!?]{8,150}),\s+(?:entonces\s+)?([^;:\n.!?]{8,165}))[.!](?=\s|$)/gu;
  for (const [,tesis,hipotesis,conclusion] of t.matchAll(re)) {
    if (/[¿?]|\*|\$\$|\b(?:podría|podrías|debería|deberían|puede que|quizá|casi|calcula|prueba|compara|observa|intenta|recuerda|imagina|usa|sustitúyelo|despeja|sup[oó]n)\b|aproximad/iu.test(tesis)) continue;
    if (/^(?:luego|ambas|ambos|lo|uno|él|ella|el autor|el más pequeño|sumaras|lo haces)\b/iu.test(hipotesis)) continue;
    if ([hipotesis,conclusion].some(p=>(p.match(/\$/g)||[]).length%2 || /[=<>≤≥+-]$/u.test(p.trim()))) continue;
    return ejercicio('En «'+titulo+'» aparece la afirmación «'+tesis+'». ¿Qué dos hechos tendría que establecer un intento de refutación? ¿Bastaría observar que la hipótesis falla?',
      'Un contraejemplo tendría que satisfacer «'+hipotesis+'» y hacer falsa la afirmación «'+conclusion+'». Al fallar el supuesto, el caso queda fuera de lo que afirma esta implicación y no la refuta.');
  }
}

// Las dos aplicaciones proceden de secuencias escritas para el mismo objetivo.
function dosCasos(a,b) {
  if (!a || !b || normal(a[0])===normal(b[0])) return;
  return ejercicio('**Primera situación**\n\n'+a[0]+'\n\n**Segunda situación**\n\n'+b[0]+
    '\n\nResuelve las dos situaciones por separado. En cada una, señala una relación concreta que conecte los datos con tu conclusión.',
    '**Primera situación**\n\n'+a[1]+'\n\n**Segunda situación**\n\n'+b[1]);
}

// Si un taller desarrolla un único problema, convierte el primer resultado en
// un lema explícito y pide las deducciones posteriores con sus mismos datos.
function cadenaGuiada(steps) {
  const guiados=steps.filter(s=>s.kicker==='Resolución guiada' && s.notebook?.model && s.body);
  if (guiados.length<2 || guiados.some(s=>instruccionesDePantalla.test(s.body))) return;
  const [base,...resto]=guiados;
  return ejercicio('**Dato ya establecido**\n\n'+base.body+'\n\n'+base.notebook.model+
    '\n\n**Deduce las consecuencias**\n\n'+resto.map((s,i)=>(i+1)+'. '+s.body).join('\n\n'),
    resto.map((s,i)=>(i+1)+'. '+s.notebook.model).join('\n\n'));
}

function ejemploParalelo(steps) {
  const inicial=steps.find(s=>s.kicker==='Ejemplo guiado' && s.notebook?.model);
  const segundo=steps.find(s=>s.type==='numeric' && s.prompt && s.explain && Number.isFinite(s.answer));
  if (!inicial || !segundo || [inicial.body,segundo.prompt].some(t=>!t || instruccionesDePantalla.test(t) || remision.test(t))) return;
  return ejercicio('**Ejemplo resuelto**\n\n'+inicial.body+'\n\n'+inicial.notebook.model+
    '\n\n**Aplica la misma relación a estos datos**\n\n'+segundo.prompt,
    segundo.explain+'\n\nEl resultado es '+(segundo.display || valor(segundo.answer,segundo.unit))+'.');
}

function aplicarRegla(lesson) {
  const regla=lesson.recap?.[0];
  const practica=lesson.steps.find(s=>s.title==='Ahora te toca' && s.notebook?.model && s.body);
  if (!regla || !practica || !practica.body.includes('?') || instruccionesDePantalla.test(practica.body)) return;
  return ejercicio('Parte de esta regla del tema «'+lesson.title+'»: '+regla+'\n\n'+practica.body+' Expón qué parte de la regla utilizas para responder.',
    practica.notebook.model);
}

function deduccionEscrita(lesson) {
  const pasos=lesson.steps;
  const primero=pasos.find(s=>s.kicker==='Antes de empezar' && s.notebook?.model);
  const regla=pasos.find(s=>s.kicker==='Cómo se resuelve' && s.body);
  if (primero && regla && !instruccionesDePantalla.test(primero.body)) {
    return ejercicio(regla.body+'\n\n'+primero.body,primero.notebook.model);
  }
  // Algunos proyectos contienen un argumento completo con su propia solución.
  const argumento=pasos.find(s=>s.title==='Decide qué se puede deducir' && s.notebook?.model) ||
    pasos.find(s=>s.notebook?.model && s.body?.includes('?') && !s.widget && !s.kicker);
  if (argumento && !instruccionesDePantalla.test(argumento.body) && !remision.test(argumento.body)) {
    return ejercicio(argumento.body,argumento.notebook.model);
  }
}

function condiciones(card,primaria) {
  if (!card.formula || !card.simbolos || !card.condiciones || !card.ejemplo) return;
  if (primaria) return ejercicio('Lee la regla «'+card.nombre+'»: $'+card.formula+'$. Explícala con tus palabras y enseña cómo la usarías en una cuenta o un dibujo.',
    card.simbolos+'\n\n'+card.condiciones+'\n\n'+card.ejemplo);
  return ejercicio('Para aplicar la regla «'+card.nombre+'», una solución escribe $'+card.formula+'$. Explica qué representan las magnitudes u objetos y qué condiciones debe comprobar quien use la expresión.',
    card.simbolos+'\n\n'+card.condiciones+'\n\n'+card.ejemplo);
}

const comunes = new Set('sobre entre desde parte punto mismo misma valor valores donde forma datos segun hasta puede pueden regla cada caso casos cuando cambio otras otros otro esta este estas estos ejemplo todos todas tiene como para debe antes primer primera entonces total result resultado luego ahora cantidad'.split(' '));
function palabras(t) {
  const tokens=t.toLocaleLowerCase('es').normalize('NFD').replace(/\p{M}/gu,'').match(/[a-z]{4,}/g)||[];
  return new Set(tokens.filter(x=>!comunes.has(x)).map(x=>x.slice(0,6)));
}

function fichasDelTema(c,l) {
  const exactas=fichas[c.id+'--'+l.id] || (c.sourceId && fichas[c.id]);
  if (exactas) return exactas;
  const cards=fichas[c.id] || [];
  const material=[l.title,l.summary,...(l.recap || []),...l.steps.map(s=>s.body || s.prompt || '')].filter(Boolean).join(' ');
  const claves=palabras(material);
  return cards.filter(card=>{
    if (card.formula && material.includes(card.formula)) return true;
    const nombre=[...palabras(card.nombre)].filter(x=>claves.has(x)).length;
    const contexto=[...palabras(card.simbolos+' '+card.condiciones)].filter(x=>claves.has(x)).length;
    return nombre>=1 && contexto>=2 || contexto>=5;
  });
}

// Variaciones en las que las condiciones para conservar una igualdad o deshacer
// un producto se pueden deducir exactamente de la forma matemática de la ficha.
function variacion(card) {
  const expr=(card.formula || '').replace(/\s+/gu,'');
  const suma=/^([A-Za-z])=([A-Za-z])([+-])([A-Za-z])$/.exec(expr);
  if (suma && new Set([suma[1],suma[2],suma[4]]).size===3) {
    const [,y,a,op,b]=suma;
    const incremento=op==='+'?'2h':'0';
    return ejercicio('La ficha «'+card.nombre+'» usa $'+card.formula+'$. Dentro del dominio de la regla, aumenta tanto $'+a+'$ como $'+b+'$ en el mismo incremento $h$. Calcula el cambio en $'+y+'$.\n\n'+card.simbolos,
      'La expresión nueva es $('+a+'+h)'+op+'('+b+'+h)$. Al restar el valor anterior queda $h'+op+'h='+incremento+'$. '+card.condiciones);
  }
  const prod=/^([A-Za-z])=([A-Za-z])(?:\\cdot|\\times)?([A-Za-z])$/.exec(expr);
  if (prod && new Set(prod.slice(1)).size===3) {
    const [,y,a,b]=prod;
    return ejercicio('Según «'+card.nombre+'», $'+card.formula+'$. Si $'+a+'$ se multiplica por un factor positivo $k$, ¿qué transformación de $'+b+'$ conserva exactamente $'+y+'$? Compruébala algebraicamente, para valores que sigan siendo admisibles.\n\n'+card.simbolos,
      'Divide el otro factor por $k$. El nuevo producto vale $(k'+a+')('+b+'/k)='+a+b+'$ porque $k$ se cancela. '+card.condiciones);
  }
  const cociente=/^([A-Za-z])=\\[dt]?frac\{([A-Za-z])\}\{([A-Za-z])\}$/.exec(expr);
  if (cociente && new Set(cociente.slice(1)).size===3) {
    const [,y,a,b]=cociente;
    return ejercicio('El modelo «'+card.nombre+'» escribe $'+card.formula+'$. Dos registros tienen distintos numeradores y denominadores, todos positivos. ¿Qué igualdad entre productos decide si ambos generan el mismo valor de $'+y+'$?\n\n'+card.simbolos,
      'Llama $('+a+'_1,'+b+'_1)$ y $('+a+'_2,'+b+'_2)$ a los registros. La igualdad de cocientes equivale a $'+a+'_1'+b+'_2='+a+'_2'+b+'_1$, al multiplicar por los dos denominadores, que son positivos. '+card.condiciones);
  }
}

// En estos casos el alcance de una ley, el contraejemplo o el paso de prueba
// dependen del enunciado específico y no se pueden obtener cambiando números.
const porFormula = new Map([
  ['\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T',[
    'Sea T una aplicación lineal entre espacios de dimensión finita y supón que el dominio y el codominio tienen la misma dimensión. Demuestra que T es inyectiva si y solo si es sobreyectiva.',
    'Por rango–nulidad, tener núcleo de dimensión cero equivale a que el rango sea la dimensión del dominio. Como coincide con la dimensión del codominio, esto equivale a que la imagen sea todo el codominio. El núcleo cero caracteriza la inyectividad.']],
  ['\\rho(gh)=\\rho(g)\\rho(h)',[
    'En una representación lineal ρ, ¿qué matriz debe corresponder al inverso de g? Dedúcelo aplicando la regla de composición a gg⁻¹ y g⁻¹g.',
    'Ambos productos de elementos dan la identidad del grupo. Por tanto ρ(g)ρ(g⁻¹)=I y ρ(g⁻¹)ρ(g)=I. Estas dos igualdades identifican ρ(g⁻¹) con la inversa de ρ(g).']],
  ['\\partial A=\\overline A\\cap\\overline{X\\setminus A}',[
    'En un espacio X, demuestra que A y su complemento tienen la misma frontera. ¿Obliga eso a que contengan los mismos puntos de la frontera?',
    'Un punto de la frontera tiene todo entorno en contacto con A y con su complemento. Al invertir sus papeles, la condición permanece idéntica. La pertenencia puede cambiar. En la recta, 0 pertenece a [0,1) y no a su complemento, aunque está en las dos fronteras.']],
  ['\\operatorname{rk}([E]-[F])=\\dim E-\\dim F',[
    'Añades un mismo espacio vectorial G a los dos términos de una diferencia virtual [E]−[F]. Demuestra que la operación conserva el rango virtual sin elegir bases.',
    'La dimensión de una suma directa es aditiva. El nuevo rango es (dim E + dim G) − (dim F + dim G). Se cancelan las dos apariciones de dim G y queda dim E − dim F.']],
  ['\\sigma=\\frac{nq^2\\tau}{m}',[
    'En el modelo de Drude se invierte el signo de la carga de todos los portadores manteniendo su módulo, la densidad, la masa y el tiempo de relajación. ¿Permite la conductividad escalar distinguir ambos casos?',
    'La carga entra como q². Al reemplazar q por −q, su cuadrado y los demás factores conservan el mismo valor. La conductividad escalar predicha es idéntica para ambos signos.']],
  ['P=\\sigma A T^4',[
    'Un cuerpo negro mantiene su área y su temperatura absoluta pasa de T a kT, con k positivo. ¿Qué transformación del área compensaría exactamente ese cambio si se quisiera conservar la potencia radiada?',
    'La cuarta potencia de la temperatura se multiplica por k⁴. Para conservar σAT⁴, el área debe dividirse por k⁴. Así σ(A/k⁴)(kT)⁴=σAT⁴.']],
  ['\\nu_3=\\nu_1+\\nu_2',[
    'En una mezcla de frecuencias que cumple ν₃=ν₁+ν₂ se mantiene fija ν₃ y se aumenta ν₁ en δ. ¿Qué cambio exige esto para ν₂? ¿Hasta dónde tiene sentido si ambas frecuencias de entrada deben ser positivas?',
    'De ν₁+δ+ν₂′=ν₁+ν₂ resulta ν₂′=ν₂−δ. Para un aumento δ positivo, hay que mantener δ<ν₂ para que la nueva segunda frecuencia siga siendo positiva.']],
  ['A+B+C=180^\\circ',[
    'Dos ángulos de un triángulo euclídeo tienen medidas A y B. Aumenta A en δ y reduce B en δ, manteniendo ambos positivos. Justifica qué sucede con el tercer ángulo.',
    'La suma de los dos primeros sigue siendo (A+δ)+(B−δ)=A+B. El tercero mide 180°−(A+B), así que permanece igual. Al mantenerse positivas las tres medidas, siguen siendo ángulos admisibles.']],
  ['a(b+c)=ab+ac',[
    'Dibuja 14 filas de 23 cuadritos. Una persona las separa en 10 y 4 filas. Otra hace dos bloques iguales de 7 filas. Escribe la cuenta de cada persona y explica por qué las dos dan el mismo resultado.',
    'La primera cuenta es 23×10 + 23×4 = 230 + 92 = 322. La segunda es 23×7 + 23×7 = 161 + 161 = 322. Las dos particiones abarcan las mismas 14 filas, una sola vez cada una.']],
  ['A=bh',[
    'Dos rectángulos tienen la misma base positiva. Si uno tiene más área, ¿qué se deduce sobre su altura? Argumenta por qué importa la hipótesis sobre la base.',
    'Sus áreas son bh₁ y bh₂. Al dividir la desigualdad por la misma base positiva se conserva su sentido y se recupera el orden de las alturas. Si las bases fueran distintas, una mayor base también podría explicar la diferencia de áreas.']],
  ['d=\\frac{vt}{2}',[
    'Se mide una profundidad mediante el tiempo de ida y vuelta t de un pulso de rapidez v. Un segundo medio tiene rapidez kv, con k positivo. ¿Qué tiempo de ida y vuelta correspondería a la misma profundidad?',
    'Iguala vt/2 y kv t′/2. Al cancelar los factores comunes se obtiene t′=t/k. El factor dos cuenta ida y vuelta en ambas mediciones.']],
  ['a+I=b+I\\iff a-b\\in I',[
    'Si a y b representan la misma clase módulo un ideal I, y c y d también, demuestra que a+c y b+d representan la misma clase.',
    'Se tiene a−b∈I y c−d∈I. Su suma pertenece a I porque el ideal es cerrado bajo suma. Como (a+c)−(b+d)=(a−b)+(c−d), las clases de a+c y b+d coinciden.']],
  ['G/\\ker\\varphi\\cong\\operatorname{im}\\varphi',[
    'Un homomorfismo φ de grupos tiene núcleo trivial. A partir del primer teorema de isomorfía, ¿con qué grupo se identifica su dominio? ¿Qué condición permitiría identificarlo con todo el codominio?',
    'El cociente por el núcleo trivial es isomorfo al dominio. El teorema lo identifica con la imagen de φ. Para que la imagen sea todo el codominio, φ debe ser sobreyectivo.']],
]);

const proyectos = {
  'didactica-matematica/proyecto-razonado':[
    'En una clase de 20 personas, los aciertos en un problema de transferencia pasan de 9 a 14. Demuestra el mínimo de estudiantes que tuvieron que pasar del error al acierto. ¿Podrían haber sido más?',
    'Si g estudiantes ganaron un acierto y p lo perdieron, el cambio neto da g−p=14−9=5. Por tanto g≥5. Es posible que g=5 si nadie empeora. También puede haber g=6 y p=1, pues inicialmente había suficientes aciertos y errores para esos cambios.'],
  'manos-y-numeros/taller-integrado-1':[
    'Una palmada se escribe con un botón y cada paso, con una piedra. El mensaje repite «palma, paso, paso». Alguien coloca botón, piedra, botón. ¿Dónde aparece la primera diferencia? Cambia un solo objeto para arreglarlo.',
    'Los dos primeros objetos sirven para palma y paso. El tercer movimiento también es un paso y necesita otra piedra. Cambia el último botón por una piedra.'],
  'dibujar-y-orientarse/taller-integrado-2':[
    'La casa y el colegio son dos puntos distintos. Dos personas dibujan semirrectas: una empieza en la casa y pasa por el colegio, la otra empieza en el colegio y pasa por la casa. ¿Qué parte del camino pertenece a las dos?',
    'Toda la parte recta entre la casa y el colegio, incluidos los dos puntos. Más allá de la casa solo pasa la semirrecta que empezó en el colegio. Más allá del colegio solo pasa la que empezó en la casa. La parte común es el segmento.'],
  'grado-topologia/reto-final-la-rueda':[
    'Una rueda identifica los extremos 0 y 2 de [0,2]. Una alarma solo está encendida en el estado común de esos extremos. Demuestra que su región activa es cerrada y decide si también es abierta en la rueda.',
    'Con la proyección cociente, la preimagen de la región activa es {0,2}, cerrada en [0,2]. Su complemento tiene preimagen (0,2), abierta en el intervalo, lo que prueba la cerradura de la región. La preimagen {0,2} no es abierta porque todo entorno relativo de 0 contiene puntos positivos próximos. Por tanto la región no es abierta.'],
  'grado-defensa/proyecto-razonado':[
    'Dos modelos de coste fijo y variable predicen C₁(q)=20+5q y C₂(q)=40+3q. Demuestra para qué tamaños de lote las dos predicciones coinciden. Si el mismo aparato mide ambos modelos con error máximo ε por lectura, ¿qué diferencia haría disjuntos sus intervalos?',
    'Igualar los costes da 2q=20, de modo que únicamente coinciden en q=10. La diferencia absoluta es |2q−20|. Dos intervalos de radio ε quedan disjuntos si esta distancia es mayor que 2ε. Para q=20 la distancia es 20 y bastaría ε<10.']
};

export function deducciones(course,lesson) {
  const elegidas=new Map();
  function incluir(e) {
    if (e?.pregunta && e.solucion) elegidas.set(normal(e.pregunta),e);
  }
  const cards=fichasDelTema(course,lesson);
  const proyecto=proyectos[course.id+'/'+lesson.id];
  if (proyecto) incluir(ejercicio(...proyecto));
  const primaria=/primaria|infantil/iu.test(course.stage || '');
  for (const card of cards) incluir(condiciones(card,primaria));
  for (const card of cards) {
    const propio=porFormula.get(card.formula);
    if (propio) incluir(ejercicio(...propio));
    if (!primaria) incluir(variacion(card));
  }
  incluir(cadenaGuiada(lesson.steps));
  incluir(ejemploParalelo(lesson.steps));
  incluir(aplicarRegla(lesson));
  for (const s of lesson.steps) {
    incluir(pasoOmitido(s));
    incluir(tesisDeUnaOpcion(s,course.standalone));
    incluir(intentoNumerico(s));
    if (practicaOriginal(s)) incluir(implicacion(s.explain,s.title) || implicacion(s.body,s.title));
  }
  for (const s of lesson.steps) {
    const lectura=dosLecturas(s);
    if (lectura) { incluir(lectura); break; }
  }
  const id=course.sourceId || course.id, objetivo=course.sourceLesson || lesson.id;
  incluir(dosCasos(openings[id]?.[objetivo],transfers[id]?.[objetivo]));
  if (!elegidas.size) incluir(deduccionEscrita(lesson));
  return [...elegidas.values()];
}
