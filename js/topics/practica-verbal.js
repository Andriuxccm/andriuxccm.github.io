import { openings } from './openings.js';
import { transfers } from './transfers.js';
import { ejemplosDeTaller } from './examen-variable.js';

const situaciones = new Map();
function situacion(temas, pregunta, solucion) {
  for (const tema of temas.split(' ')) {
    if (!situaciones.has(tema)) situaciones.set(tema, []);
    situaciones.get(tema).push({ pregunta, solucion });
  }
}

situacion('motion/position', 'En una vía recta, el andén es el origen y el sentido hacia el pueblo es positivo. Un tren sale de la marca −350 m y llega a la marca +120 m. ¿Cuál es su posición final y cuál ha sido su desplazamiento?', 'La posición final es +120 m respecto al andén. Para hallar el desplazamiento resta la posición inicial a la final. Obtienes 120 − (−350) = +470 m hacia el pueblo.');
situacion('motion/velocity', 'Una barca de remo avanza 180 m hacia el este y retrocede 60 m por la misma línea. La maniobra completa dura 80 s. ¿Qué rapidez media y qué velocidad media tuvo?', 'La distancia recorrida es 180 + 60 = 240 m. La rapidez media es 240/80 = 3 m/s. El desplazamiento es de 120 m al este, así que la velocidad media es de 1,5 m/s hacia el este.');
situacion('motion/acceleration', 'Una ciclista circula al este a 8 m/s. Un viento de frente la frena y cuatro segundos después sigue hacia el este a 5 m/s. Si tomas el este como positivo, ¿cuál fue su aceleración media?', 'La velocidad cambió en 5 − 8 = −3 m/s. Al dividir por cuatro segundos se obtiene −0,75 m/s². El signo indica que la aceleración media apuntaba al oeste.');
situacion('motion/kinematics-equations derivatives/motion-calculus', 'Una cabina de ascensor sube a 1 m/s cuando empieza a acelerar de manera constante a 0,5 m/s² durante 4 s. ¿Cuánto sube durante esos cuatro segundos?', 'Al final alcanza 1 + 0,5 × 4 = 3 m/s. Como la aceleración es constante, la velocidad media es (1 + 3)/2 = 2 m/s hacia arriba. Recorre 2 × 4 = 8 m.');
situacion('motion/free-fall', 'Una pelota cae desde el reposo. Desprecia el rozamiento y toma g = 10 m/s². En el primer segundo desciende 5 m. ¿Cuántos metros desciende solo durante el segundo siguiente?', 'La caída total al cabo de 2 s es ½ × 10 × 2² = 20 m. De ellos, 5 m corresponden al primer segundo. En el segundo desciende 15 m.');
situacion('motion/projectiles', 'Un chorro de agua sale horizontalmente de un tubo a 1,8 m/s, a 1,25 m del suelo. Con g = 10 m/s² y sin resistencia del aire, ¿a qué distancia horizontal cae?', 'El chorro empieza sin velocidad vertical. El tiempo de caída cumple 1,25 = 5t² y vale 0,5 s. Durante ese tiempo la velocidad horizontal se mantiene en 1,8 m/s. El alcance es 1,8 × 0,5 = 0,90 m.');
situacion('motion/stopping', 'Una conductora circula a 12 m/s. Desde que ve una señal hasta que frena pasan 0,75 s. Después reduce la velocidad uniformemente a razón de 3 m/s cada segundo. ¿Cuánta distancia necesita en total para detenerse?', 'Durante la reacción recorre 12 × 0,75 = 9 m. La frenada dura 12/3 = 4 s a una velocidad media de 6 m/s, otros 24 m. Necesita 33 m en total.');
situacion('motion/relative', 'Dos cintas transportadoras paralelas de un aeropuerto avanzan en el mismo sentido a 1,5 y 0,9 m/s. Dos maletas parten a la vez de la misma línea y permanecen quietas sobre sus cintas. ¿Qué distancia las separa al cabo de medio minuto?', 'La maleta más rápida gana 1,5 − 0,9 = 0,6 m cada segundo. En 30 s gana 18 m.');
situacion('equations/writing-equations algebra/letters', 'En el museo, una familia compra tres entradas del mismo precio y una guía de 4 €. El recibo suma 31 €. ¿Cuánto costó cada entrada?', 'Sea x el precio de una entrada en euros. El recibo da 3x + 4 = 31. Quitar los 4 € de la guía deja 27 € para tres entradas, a 9 € cada una.');
situacion('functions/piecewise porcentajes-modelos/unidad-3', 'Una lavandería cobra 6 € por cualquier carga de hasta 4 kg y 1,50 € por cada kilogramo adicional entero. ¿Cuánto se ahorra al lavar juntas dos bolsas de 3 kg en vez de lavar cada una por separado?', 'Cada bolsa separada entra en la tarifa mínima, en total 12 €. La carga conjunta pesa 6 kg y cuesta 6 + 2 × 1,50 = 9 €. Juntar las bolsas ahorra 3 €.');
situacion('ratios/inverse', 'Tres bombas idénticas vacían juntas una cisterna en 8 horas. Después de 2 horas de trabajo, una se para. Si no entra agua, ¿cuántas horas más necesitan las otras dos?', 'Vaciarla requiere 3 × 8 = 24 horas de una bomba. Las tres han trabajado el equivalente a 6 horas de una bomba. Quedan 18 horas de una bomba, que dos bombas completan en 9 horas.');
situacion('ratios/percent-change porcentajes-modelos/unidad-1', 'Tras una rebaja del 15 %, una tienda cobra 68 € por una lámpara. ¿Qué precio figuraba en la etiqueta antes de la rebaja?', 'Los 68 € son el 85 % del precio inicial. Divide 68 entre 0,85 y obtienes 80 €. Comprueba que el descuento de 12 € deja la lámpara en 68 €.');
situacion('ratios/fractions fracciones-representaciones/unidad-5', 'Una cooperativa dedica tres quintas partes de su huerto a hortalizas. Dentro de esa zona, la mitad son tomates. Si el huerto entero mide 200 m², ¿qué superficie ocupan los tomates?', 'Las hortalizas ocupan 200 × 3/5 = 120 m². Los tomates ocupan la mitad, 60 m². Equivale a 3/10 del huerto.');
situacion('geometry/pythagoras', 'Una técnica lleva un cable por la diagonal de un patio rectangular de 6 m por 8 m. Necesita además 0,5 m sueltos en cada extremo. ¿Le bastan 10,5 m de cable?', 'La diagonal mide √(6² + 8²) = 10 m. Los dos extremos añaden 1 m, así que hacen falta 11 m. Le faltan 0,5 m.');
situacion('equations/two-scales sistemas-metodos/unidad-3', 'Dos cafés y tres tostadas cuestan 13 €. Dos cafés y una tostada cuestan 7 €. Si todos los cafés tienen el mismo precio y también las tostadas, ¿cuánto cuesta cada cosa?', 'Al restar los recibos desaparece el precio de los dos cafés. Dos tostadas cuestan 6 €, a 3 € cada una. En el segundo recibo quedan 4 € para dos cafés, a 2 € cada uno.');
situacion('statistics/averages', 'Un autobús hace tres viajes y lleva una media de 18 viajeros por viaje. En el cuarto suben 30. ¿Cuál es ahora la media por viaje?', 'Los tres primeros viajes suman 3 × 18 = 54 viajeros. Al incluir el cuarto hay 84 viajeros en cuatro viajes. La nueva media es de 21 viajeros por viaje.');
situacion('functions/exponential powers/doubling', 'En un depósito de reciclaje se empieza con tres cajas. Al cierre de cada día se duplica el número de cajas almacenadas. ¿Al cierre de qué día se superan por primera vez las 70 cajas?', 'Al cierre de los días 1 a 5 hay 6, 12, 24, 48 y 96 cajas. El cuarto cierre aún queda por debajo de 70 y el quinto lo supera.');
situacion('quadratics/applications derivatives/optimization', 'Se quieren usar 24 m de valla para cerrar un huerto rectangular con uno de sus lados pegado a un muro. El muro cubre todo ese lado. ¿Qué dimensiones dan la mayor superficie?', 'Los dos lados que salen del muro miden x cada uno y el lado paralelo mide 24 − 2x. El área es x(24 − 2x) = 72 − 2(x − 6)². Su máximo es 72 m², con dos lados de 6 m y un lado vallado de 12 m.');
situacion('decimales-calculo/unidad-1', 'Una costurera tiene 2,35 m de cinta. Corta un trozo de 80 cm y otro de 1,1 m. ¿Cuántos centímetros le quedan?', 'Pasa todas las longitudes a centímetros. Había 235 cm y ha cortado 80 + 110 = 190 cm. Le quedan 45 cm.');
situacion('historias-suma-resta/unidad-2', 'En la estantería azul hay 27 cuentos. Son 8 menos que en la verde. ¿Cuántos cuentos hay entre las dos?', 'La verde tiene 27 + 8 = 35 cuentos. Entre las dos reúnen 27 + 35 = 62 cuentos.');
situacion('trigonometria-terreno/unidad-3', 'Una topógrafa sitúa el visor a 1,5 m sobre un terreno horizontal, a 14 m de un árbol vertical. Desde el visor, la copa forma un ángulo de elevación de 45°. ¿Cuánto mide el árbol?', 'La tangente de 45° es 1, así que la copa está 14 m por encima del visor. Al añadir la altura de este se obtiene 15,5 m desde el suelo.');

// Los talleres guiados presentan un único caso a través de preguntas sucesivas.
// Conservamos el relato entero para que cada referencia tenga su antecedente.
function casoGuiado(steps) {
  return {
    pregunta: steps.map(s => s.body).join('\n\n'),
    solucion: steps.map(s => s.notebook.model).join('\n\n'),
  };
}

const referenciaVisual = /(?<![\p{L}\d])(?:deslizador|arrastra|pulsa|simulaci[oó]n|(?:figura|gráfica|fotografía|imagen) (?:muestra|anterior)|foto estroboscópica|(?:esta|esa) (?:figura|gráfica)|(?:este|ese) (?:gráfico|dibujo)|(?:observa|mira|mueve|arrastra|ajusta) (?:la|el|los|las) (?:figura|punto|gráfica|control|cursor)|curva (?:azul|roja)|en la pantalla)(?![\p{L}\d])/iu;
const dependeDelAnterior = /(?<![\p{L}\d])(?:anterior(?:es)?|comparado con el lugar donde empezó|para (?:el mismo|la misma)|en (?:ese|el mismo) (?:anillo|caso|ejemplo|modelo|problema|sistema)|del paso|que acabas|que obtuviste)(?![\p{L}\d])/iu;

// Palabras del relato, comprobadas en el enunciado antes de añadir las opciones.
// Así un cálculo aislado o una elección de definiciones conserva su lugar en la lección.
const situacionesDelTexto = [
  'euros?|kg|cm|km|horas?|segundos?|litros?|viajes?|edad|edades|monedas?|vasos?|receta|mezcla|entradas?',
  'factura|alquiler|descuento|precio|rebaja|capital|saldo|tienda|ventas?|empresa|presupuesto|compra|clientes?|personas?|familias?',
  'alumn[oa]s?|clase|colegio|equipo|partid[oa]|puntos? por|votos?|urnas?|bolsas?|fichas?|tarjetas?|cartas?|dados?|jugador|juego',
  'premio|paquetes?|cajas?|cuadernos?|botón|botones|rotulador|lápiz|lápices|gomas?|cucharas?|juguetes?|páginas?|libros?|platos?',
  'fruta|plazas?|asientos?|autobús|autobuses|tren(?:es)?|coches?|barcas?|barcos?|autos?|bicicleta|ciclista|corredor|pista|carrera',
  'vuelo|avión|vehículo|estaciones?|viajer[oa]s?|ascensor|rampa|puentes?|muros?|edificios?|habitaciones|habitación|terreno|jardín|patio',
  'camino|sendero|carretera|plano a escala|mapa|puertas?|baldosas?|pantallas?|luces?|fuente de luz|bombilla|lámpara|espejos?|cables?|antena',
  'señal|sonido|ondas?|reloj|termómetro|báscula|sensores?|detector|aparato|instrumento|laboratorio|mediciones?|experimento|muestras?|sondeo',
  'encuesta|población|cultivo|árbol|bosque|pez|estrella|planeta|órbita|satélite|telescopio|fotones?|partículas?|átomos?|moléculas?',
  'material|recipientes?|botellas?|depósito|cisterna|tubo|grifo|piscina|río|agua|aire|calor|temperatura|gas|líquido',
  'fuerza|masa|peso|presión|densidad|voltaje|resistencias?|carga eléctrica|corriente|motor|muelles?|pelota|bloques?|péndulo|energía',
  'potencia eléctrica|velocidad|aceleración|frenada|trayecto|distancia recorrida|altitud|altavoz|píxeles?|contraseña|archivo|memoria|red de|mensajes?|ordenador',
  'servidor|robot',
];
const contexto = new RegExp('(?:(?<![\\p{L}\\d])(?:' + situacionesDelTexto.join('|') + ')(?![\\p{L}\\d])|€|m/s)', 'iu');

export function esProblema(pregunta) {
  const relato = pregunta.split('\n- ')[0];
  return contexto.test(relato) && (relato.includes('?') || /\b(?:calcula|determina|averigua|estima|encuentra|decide|compara|explica|identifica|reconstruye|justifica|demuestra|predice|halla|obtén)\b/iu.test(relato));
}

function casoDelPaso(step) {
  const enunciado = [step.body, step.prompt].filter(Boolean).join('\n\n');
  if (!enunciado || step.type === 'interactive' || referenciaVisual.test(enunciado) || dependeDelAnterior.test(enunciado)) return;
  if (step.type === 'numeric' && Number.isFinite(step.answer) && step.explain) {
    const valor = step.display || step.answer.toLocaleString('es-ES', { maximumSignificantDigits: 10 });
    return { pregunta: enunciado, respuesta:step.answer, unidad:step.unit, tol:step.tol, relTol:step.relTol, errores:step.wrong, solucion: `${valor}${step.unit ? ' ' + step.unit : ''}.\n\n${step.explain}` };
  }
  if (step.choices && step.explain) {
    const respuestas = step.choices.filter(c => c.ok).map(c => c.t);
    if (!respuestas.length) return;
    return {
      pregunta: enunciado + '\n\n' + step.choices.map(c => '- ' + c.t).join('\n'),
      solucion: respuestas.join(' · ') + '\n\n' + step.explain,
    };
  }
  if (step.notebook?.model) return { pregunta: enunciado, solucion: step.notebook.model };
  if (step.after && /[¿?]/u.test(enunciado)) return { pregunta: enunciado, solucion: step.after };
}

export function verbal(course, lesson) {
  const items = new Map();
  const add = (item, editorial = false) => {
    if (item?.pregunta?.trim() && item.solucion?.trim() && (editorial || esProblema(item.pregunta))) {
      const key = item.pregunta.trim().replace(/\s+/gu, ' ');
      if (!items.has(key)) items.set(key, item);
    }
  };
  const source = course.sourceId || course.id;
  const topic = course.sourceLesson || lesson.id;
  const delTema = !course.sourceId || ['inicio', 'practica', 'aplicacion', 'contrastar-casos', 'taller-razonado', 'reto-final'].includes(lesson.id);
  const addTopic = () => {
    for (const item of situaciones.get(source + '/' + topic) || []) add(item, true);
    for (const entry of [openings[source]?.[topic], transfers[source]?.[topic]]) {
      if (entry) add({ pregunta: entry[0], solucion: entry[1] });
    }
    const [ejemplo] = ejemplosDeTaller(source + '/' + topic);
    add(ejemplo);
  };
  if (delTema) addTopic();
  const steps = lesson.steps || [];
  if (steps.length && steps.every(s => s.kicker === 'Resolución guiada' && s.notebook?.model)) {
    add(casoGuiado(steps));
  } else {
    for (const step of steps) {
      // Los talleres generados de apoyo reutilizan el enunciado con instrucciones
      // metacognitivas o con una figura. El problema original ya está en el tema.
      if ((step.widget && !course.standalone && !(step.widget.kind === 'figure' && step.body && step.prompt)) || ['Taller', 'Taller guiado', 'Explica tu razonamiento', 'Contrasta los casos'].includes(step.kicker)) continue;
      add(casoDelPaso(step));
    }
  }
  if (!items.size && course.sourceId) addTopic();
  return [...items.values()];
}
