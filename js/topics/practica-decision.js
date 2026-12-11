import { ejemplosDeTaller } from './examen-variable.js';
import { openings } from './openings.js';
import { transfers } from './transfers.js';

const fmt = n => n.toLocaleString('es-ES', { maximumSignificantDigits: 9, useGrouping: false });
const cantidad = (n, unidad) => fmt(n) + (unidad ? ' ' + unidad : '');
const normal = texto => texto.trim().replace(/\s+/gu, ' ').toLocaleLowerCase('es');
const remision = /(?:\b(?:anterior(?:es)?|acabas de|que obtuviste|en ese anillo|en el mismo caso|para el mismo|para la misma|compara con antes|donde empezó|otra foto estroboscópica)\b|\b(?:esos|dichos) (?:datos|resultados)\b)/iu;
const visual = /\b(?:deslizador|simulación|cursor|foto estroboscópica|gráfica muestra|figura muestra|en la figura|el dibujo|esta gráfica|estas cartas|pulsa|arrastra)\b/iu;
const apartado = /\b(?:siguientes?|opci[oó]n|opciones|cuál de|cuáles de|cuáles son|selecciona)\b/iu;
const adaptado = new Set(['Taller', 'Taller guiado', 'Explica tu razonamiento', 'Contrasta los casos', 'Reto de razonamiento', 'Resolución guiada']);

const decisionesEditoriales = {
  'fisica-computacional/estabilidad': [
    'Un modelo enfría una pieza hacia el ambiente. La diferencia de temperatura empieza en 8 °C y debe seguir siendo positiva mientras disminuye. El programa la actualiza con $D_{n+1}=(1-2h)D_n$. Un equipo propone un paso h=0,25 y otro h=0,75. Ambos describen su opción como válida porque el tamaño del error termina disminuyendo. ¿Qué simulación respeta además el sentido físico del enfriamiento?',
    'Con h=0,25 el factor vale 0,5 y las diferencias siguen 8, 4, 2, 1. Con h=0,75 el factor es −0,5 y aparecen 8, −4, 2, −1. Ambas sucesiones tienden a cero, pero solo el primer paso mantiene la pieza por encima del ambiente en cada instante calculado.',
  ],
  'aprendizaje-estadistico/unidad-1': [
    'Dos equipos quieren estimar cómo funcionará un clasificador en imágenes de cámaras nuevas. El primero reparte al azar los fotogramas de cada cámara entre entrenamiento y prueba. El segundo reserva cámaras enteras para prueba. Una cámara produce secuencias casi idénticas. ¿Qué partición usarías para tomar la decisión de compra y qué estaría midiendo la otra?',
    'Reservaría cámaras completas. Así, cada cámara de prueba es nueva para el modelo, como ocurrirá tras la compra. Mezclar fotogramas deja escenas casi repetidas en ambos conjuntos y mide en parte cuánto reconoce el clasificador las cámaras que ya vio.',
  ],
  'errores-medicion/unidad-1': [
    'Una cooperativa admite un error máximo del 1 % respecto al patrón. En la prueba A la báscula da 102 g para un patrón de 100 g. En B da 1004 g para un patrón de 1000 g. Se propone rechazar B porque se desvía más gramos. Decide qué pruebas pasan y justifica el criterio.',
    'A se desvía 2 g y su error relativo es 2/100 = 2 %, por encima del límite. B se desvía 4 g, que respecto a 1000 g es el 0,4 %. B pasa y A falla. La norma usa como referencia el patrón de cada prueba.',
  ],
  'trigonometria-ambigua/unidad-3': [
    'Dos planos de una estructura triangular especifican el ángulo A=30° y el lado b=10 m. El plano I da a=7 m y el II da a=11 m, con cada letra minúscula opuesta al ángulo del mismo nombre. ¿Para cuál pedirías otra medida antes de fabricar la estructura?',
    'En I, la ley de los senos da sen B = 10·sen 30°/7 = 5/7. B puede medir unos 45,6° o 134,4° y en ambos casos queda un tercer ángulo positivo. Hay dos estructuras posibles. En II, sen B = 5/11, con B próximo a 27° o a 153°. El segundo valor, sumado a 30°, supera 180°. Solo I requiere otra medida para elegir.',
  ],
  'coding/conditions': [
    'Un sistema debe dar acceso a partir de los 16 años cumplidos, pero bloquear cualquier tarjeta caducada. La regla A admite si edad ≥ 16 y la tarjeta está vigente. La regla B admite si edad > 16 o la tarjeta está vigente. Propón dos pruebas que permitan al equipo detectar los permisos indebidos de B por motivos distintos.',
    'Prueba primero a una persona de 15 años con tarjeta vigente. B la deja entrar por la vigencia, aunque no cumple la edad. Prueba después a una de 20 años con tarjeta caducada. B la deja entrar por la edad. A bloquea ambas y también acepta, como se pide, a una persona de 16 años con tarjeta vigente.',
  ],
  'circles/tangents': [
    'Un sendero recto debe empezar en un poste y tocar el borde de un estanque circular sin entrar en él. El radio mide 5 m. Hay dos postes posibles, a 13 m y a 4 m del centro. Decide desde cuál se puede trazar el sendero y calcula la distancia hasta el punto de contacto.',
    'El poste a 4 m está dentro del estanque. Desde él cualquier sendero empezaría dentro. Para el exterior, el radio al punto de tangencia forma un ángulo recto con el sendero. La longitud es √(13² − 5²) = 12 m. Hay dos puntos de tangencia simétricos a la misma distancia.',
  ],
  'bonding/multiple': [
    'Dos maquetas representan eteno y etino. Un estudiante afirma que girar libremente un grupo alrededor del enlace C=C conserva todo el solapamiento entre carbonos, igual que al girar un enlace simple C–C. Otro cuenta dos enlaces π en el C≡C del etino. ¿Qué nota corregirías en la exposición y qué dibujo de orbitales respaldaría la otra?',
    'En C=C hay un enlace σ a lo largo del eje y uno π por solapamiento lateral. Un giro relativo altera ese solapamiento π, así que hay que corregir la primera nota. En C≡C hay un σ y dos π formados por dos pares de orbitales p en planos perpendiculares. Ese dibujo respalda la segunda nota.',
  ],
  'thermochem/coupling': [
    'Bajo las condiciones de trabajo, una transformación requiere ΔG=+8 kJ por mol de producto. Cada avance de un proceso auxiliar aporta ΔG=−5 kJ por mol de producto. Un diseño acopla un avance auxiliar a la transformación y otro acopla dos. ¿Qué diseño puede impulsar la transformación en el sentido indicado y qué dato faltaría para prometer una producción rápida?',
    'El primer diseño da +8−5 = +3 kJ/mol y el segundo +8−10 = −2 kJ/mol. El balance del segundo favorece el sentido propuesto si los avances están realmente acoplados. Para prometer rapidez hacen falta datos cinéticos, como la barrera de activación o una velocidad medida.',
  ],
  'acids/indicators': [
    'Al valorar un ácido añadiendo base, el salto brusco de pH en torno a la equivalencia va de 7,5 a 9,3. Dos indicadores cambian de color en los intervalos 4,1–5,2 y 8,0–9,0. Se propone usar el primero porque su cambio empieza antes. ¿Qué indicador escogerías y qué error introduce detectar el viraje demasiado pronto?',
    'El intervalo 8,0–9,0 queda dentro del salto brusco y localiza mejor el volumen de equivalencia. El otro cambia antes de ese salto al añadir la base. Si se detiene allí la valoración, se registra un volumen inferior al necesario para alcanzar la equivalencia.',
  ],
  'organic/skeletal': [
    'Una ficha muestra una línea quebrada abierta de tres segmentos simples y otra muestra un triángulo de tres segmentos simples. Ambas representan hidrocarburos sin cargas. El catálogo las clasifica como moléculas con la misma fórmula porque cuenta tres enlaces dibujados en cada una. ¿Conservarías esa clasificación?',
    'En la línea abierta hay dos extremos y dos vértices interiores, cuatro carbonos. Los hidrógenos que completan cuatro enlaces por carbono dan C₄H₁₀. El triángulo tiene tres vértices y cada carbono enlaza con otros dos, por lo que su fórmula es C₃H₆. Hace falta corregir la clasificación.',
  ],
  'chirality/cip': [
    'Una base de datos ordena los grupos unidos a un centro estereogénico por su número de carbonos. Con ese criterio da prioridad a –CH₂CH₃ frente a –CH₂OH y también a –CH(OH)CH₃ frente a –CH₂OH. ¿Qué par queda mal ordenado según las reglas CIP? Comprueba los dos.',
    'Los primeros átomos son carbonos en los cuatro casos. En el primer par, las listas del nivel siguiente son [C,H,H] y [O,H,H]. Gana –CH₂OH porque O tiene mayor número atómico que C. En el segundo par se comparan [O,C,H] y [O,H,H]. Tras empatar en O, C gana a H. Allí sí tiene prioridad –CH(OH)CH₃.',
  ],
  'mechanisms/synthesis': [
    'En un mapa de transformaciones se permite oxidar un alcohol primario a aldehído o uno secundario a cetona, conservando el esqueleto y el carbono del grupo funcional. Se quiere llegar a propanona. Dos rutas de un solo paso parten, respectivamente, de propan-1-ol y de propan-2-ol. ¿Cuál es compatible con el mapa? Identifica el producto inicial de la otra ruta.',
    'En el propan-2-ol, el carbono que lleva el grupo OH es el central y es secundario. Al oxidarlo, el carbonilo queda en el centro y se obtiene propanona. En el propan-1-ol el grupo OH está en el carbono terminal, primario. El aldehído correspondiente es propanal.',
  ],
  'drugs/affinity': [
    'En un modelo de unión a un solo sitio, la ocupación de equilibrio es f=L/(Kᴅ+L), con L la concentración libre. El ligando A tiene Kᴅ=2 nM y el B tiene Kᴅ=8 nM. Un informe compara A a 2 nM con B a 8 nM y concluye que sus afinidades son iguales porque las ocupaciones coinciden. ¿Aceptarías la conclusión? Diseña una comparación a la misma concentración.',
    'La ocupación es la mitad cuando L=Kᴅ, así que esas mediciones dan 0,5 por construcción. A una concentración común de 8 nM, A ocupa 8/(2+8)=0,8 de los sitios y B ocupa 8/(8+8)=0,5. El menor Kᴅ de A indica mayor afinidad en este modelo.',
  ],
};

function datosDelCaso(s, siguiente) {
  if (adaptado.has(s.kicker) || s.prediction || s.reviewPrediction) return;
  const texto = [s.body, s.prompt].filter(Boolean).join('\n\n');
  if (!texto || remision.test(texto) || (!s.widget && visual.test(texto))) return;
  let pregunta = texto, correcto, error, motivo;
  const solucion = s.explain || s.notebook?.model || (s.kicker === 'Antes de empezar' && siguiente?.kicker === 'Cómo se resuelve' ? siguiente.body : undefined);
  if (!solucion || typeof solucion !== 'string') return;
  if (s.type === 'numeric' && Number.isFinite(s.answer)) {
    correcto = s.display || cantidad(s.answer, s.unit);
    const tolerancia = Math.max(s.tol || 0, Math.abs(s.answer) * (s.relTol || 0));
    const fallo = s.wrong?.find(o => Number.isFinite(o.v) && Math.abs(o.v - s.answer) > tolerancia && o.why?.trim());
    if (fallo) { error = cantidad(fallo.v, s.unit); motivo = fallo.why; }
  } else if (s.type === 'mcq' && s.choices?.length) {
    const validas = s.choices.filter(o => o.ok);
    if (validas.length !== 1) return;
    correcto = validas[0].t;
    const fallo = s.choices.find(o => !o.ok && o.t !== correcto && o.why?.trim());
    if (fallo) { error = fallo.t; motivo = fallo.why; }
    if (apartado.test(texto) || /(?:…|\.{3}|:)\s*$/u.test(texto)) pregunta += '\n\n' + s.choices.map(o => '- ' + o.t).join('\n');
  } else if (s.notebook?.model && texto.includes('?')) {
    // Se puede auditar un «sí» o un «no» explícito sin inferir la polaridad del resto del texto.
    correcto = /^(Sí|No)(?=[.,:;\s])/iu.exec(solucion)?.[1];
  }
  if (!correcto) return;
  return { pregunta, correcto, error, motivo, solucion, widget: s.widget, respuesta: s.answer, unidad: s.unit || '' };
}

function conWidget(caso, figura) {
  return figura ? { ...caso, widget: figura } : caso;
}

// La objeción y la decisión aceptada tienen respaldo independiente en los datos
// de sus respectivos casos. Una respuesta ha de reparar el informe y verificar
// el otro. Nunca se presupone que una misma fórmula describe ambos fenómenos.
function auditoria(a, b) {
  const nota = (c, informe) => c.pregunta + '\n\nConclusión anotada: «' + informe + '».';
  const primeroErroneo = (a.pregunta.length + b.pregunta.length) % 2 === 0;
  const mala = nota(a, a.error), buena = nota(b, b.correcto);
  const correccion = a.motivo + '\n\nLa conclusión corregida es «' + a.correcto + '». ' + a.solucion;
  const respaldo = 'Se mantiene «' + b.correcto + '». ' + b.solucion;
  return conWidget({
    pregunta: '**Informe A**\n\n' + (primeroErroneo ? mala : buena) + '\n\n**Informe B**\n\n' + (primeroErroneo ? buena : mala) + '\n\nUno de los informes requiere una corrección. Reescribe su conclusión, identifica el dato o la condición que descarta la versión inicial y comprueba la conclusión del otro informe.',
    solucion: '**Informe A**\n\n' + (primeroErroneo ? correccion : respaldo) + '\n\n**Informe B**\n\n' + (primeroErroneo ? respaldo : correccion),
  }, a.widget || b.widget);
}

// Dos configuraciones de un mismo taller producen resultados comparables. La
// intersección de los intervalos determina si un único registro basta para ambas.
function registroComun(a, b) {
  const x = a.respuesta, y = b.respuesta, u = a.unidad || '';
  if (u !== (b.unidad || '') || !Number.isFinite(x) || !Number.isFinite(y)) return;
  const d = Math.abs(x - y), mitad = d / 2, tolerancia = d / 4, centro = (x + y) / 2;
  if (!(d > 0) || [x, y, d, mitad, tolerancia, centro].some(v => Math.abs(v * 1000 - Math.round(v * 1000)) > 1e-8)) return;
  const comprobar = (c, v) => c.solucion + '\n\nResultado: ' + cantidad(v, u) + '.';
  return {
    pregunta: '**Configuración A**\n\n' + a.pregunta + '\n\n**Configuración B**\n\n' + b.pregunta + '\n\nSe quiere archivar un único número como aproximación de los dos resultados. El error absoluto permitido en cada caso es ' + cantidad(tolerancia, u) + '. Decide si esa precisión basta. ¿Qué número común necesitaría el menor margen posible y cuál sería ese margen?',
    solucion: '**Configuración A**\n\n' + comprobar(a, x) + '\n\n**Configuración B**\n\n' + comprobar(b, y) + '\n\nLos resultados distan ' + cantidad(d, u) + '. Cualquier número común queda a una distancia de al menos ' + cantidad(mitad, u) + ' de uno de ellos. El punto medio, ' + cantidad(centro, u) + ', queda a esa distancia de ambos. Es el mejor registro común y su error supera el permitido de ' + cantidad(tolerancia, u) + '.',
  };
}

function mismaPregunta(a, b) {
  const clave = c => normal(c.pregunta.split('\n\n- ')[0]);
  return clave(a) === clave(b);
}

function mismaFigura(a, b) {
  return !a.widget || !b.widget || a.widget === b.widget;
}

function informePublicado(par) {
  if (!par || !par[0].includes('?') || remision.test(par[0]) || visual.test(par[0])) return;
  const correcto = /^(Sí|No)(?=[.,:;\s])/iu.exec(par[1])?.[1];
  if (correcto) return { pregunta: par[0], correcto, solucion: par[1] };
}

export function decisiones(course, lesson) {
  const casos = [];
  const origen = course.sourceId || course.id, tema = course.sourceLesson || lesson.id;
  const delTema = !course.sourceId || lesson.id === 'inicio';
  const steps = lesson.steps || [];
  for (const [i, s] of steps.entries()) {
    const c = datosDelCaso(s, steps[i + 1]);
    if (c && !casos.some(v => mismaPregunta(v, c))) casos.push(c);
  }
  if (delTema) {
    for (const par of [openings[origen]?.[tema], transfers[origen]?.[tema]]) {
      const c = informePublicado(par);
      if (c && !casos.some(v => mismaPregunta(v, c))) casos.push(c);
    }
  }
  const resultado = [], usados = new Set();
  const editorial = delTema && decisionesEditoriales[origen + '/' + tema];
  if (editorial) resultado.push({ pregunta: editorial[0], solucion: editorial[1] });
  for (const a of casos) {
    if (!a.error || usados.has(a)) continue;
    const b = casos.find(c => c !== a && !usados.has(c) && mismaFigura(c, a) && normal(c.correcto) !== normal(a.error));
    if (b) { resultado.push(auditoria(a, b)); usados.add(a); usados.add(b); }
  }
  const clave = course.standalone ? (lesson.id === 'taller-datos' ? course.id : '') : delTema ? origen + '/' + tema : '';
  const [a, b] = ejemplosDeTaller(clave);
  if (a && b) {
    const registro = registroComun(a, b);
    if (registro) resultado.push(registro);
  }
  return resultado;
}
