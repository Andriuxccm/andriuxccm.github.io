const number = n => Number(n.toFixed(5)).toLocaleString('es-ES', { maximumFractionDigits: 5 });
const paint = color => 'var(--' + color + ')';
const almost = (a, b) => Math.abs(a - b) < 1e-8;
const fail = msg => ({ ok: false, msg });
const success = { ok: true };
const param = (label, min, max, step, value, color) => ({ label, min, max, step, value, color, format: number });

function disk({ s, plot }, x, y, color, { open = false, size = 6 } = {}) {
  return s('circle', { cx: plot.X(x), cy: plot.Y(y), r: size, fill: paint(open ? 'card' : color), stroke: paint(color), 'stroke-width': 3 });
}

function segment(ctx, a, b, y, color, leftClosed = false, rightClosed = false) {
  const { s, plot } = ctx;
  return [
    s('line', { x1: plot.X(a), y1: plot.Y(y), x2: plot.X(b), y2: plot.Y(y), stroke: paint(color), 'stroke-width': 5 }),
    disk(ctx, a, y, color, { open: !leftClosed }), disk(ctx, b, y, color, { open: !rightClosed }),
  ];
}

const band = { kind: 'graph', grid: false, axes: false, width: 580, height: 190, pad: 20, ymin: -0.5, ymax: 1.5, stackSliders: true };
const marker = (name, y, color) => ({ x: p => p[name], y: () => y, color, drag: { x: name }, r: 8 });

const interior = {
  type: 'interactive', title: '¿Cuánto cabe alrededor de un punto?',
  prompt: 'La franja verde contiene el 0 y llega hasta el 1 sin incluirlo. La naranja contiene los puntos que están a menos de un radio de su centro. Lleva el centro a 0,75 y consigue el mayor radio que mantenga toda la franja naranja dentro de la verde. Los círculos huecos marcan extremos excluidos.',
  widget: {
    ...band, xmin: -0.5, xmax: 1.5,
    params: { x: param('Centro', 0, 1, 0.05, 0, 'blue'), r: param('Radio', 0.05, 0.5, 0.05, 0.15, 'coral') },
    points: [marker('x', 0, 'blue')],
    under: ctx => [segment(ctx, 0, 1, 1, 'teal', true), segment(ctx, ctx.p.x - ctx.p.r, ctx.p.x + ctx.p.r, 0, 'coral')],
    readout: ({ x, r }) => 'Verde: [0; 1). Naranja: (' + number(x - r) + '; ' + number(x + r) + ').',
    goal: ({ x, r }) => !almost(x, 0.75) ? fail('Mueve el centro a 0,75. La distancia al borde depende del centro elegido.')
      : r > 0.25 ? fail('La franja naranja alcanza números mayores que 1. Prueba con un radio menor.')
      : r < 0.25 ? fail('Este radio cabe. Todavía puedes agrandarlo hasta que el extremo derecho coincida con 1.') : success,
    solution: { x: 0.75, r: 0.25 },
  },
  explain: 'Desde 0,75 hay una distancia de 0,75 hasta el borde izquierdo y de 0,25 hasta el derecho. El borde más próximo limita el radio. Con radio 0,25 obtenemos (0,50; 1). Como ese intervalo deja fuera el 1, cabe entero.',
};

const cover = {
  type: 'interactive', title: 'Encuentra el punto que falta',
  prompt: 'Queremos cubrir todos los números entre 0 y 1 con intervalos abiertos. Con el control N añadimos sucesivamente (1/2,1), (1/3,1) y así hasta (1/N,1). Arriba ves el objetivo en verde y abajo lo cubierto en azul. Lleva N a 8 y mueve el punto naranja a un número del objetivo que aún quede fuera.',
  widget: {
    ...band, xmin: -0.05, xmax: 1.05,
    params: { n: param('Último índice N', 2, 12, 1, 2, 'blue'), x: param('Punto de prueba', 0, 1, 0.03125, 0.5, 'coral') },
    points: [marker('x', 0, 'coral')],
    under: ctx => [segment(ctx, 0, 1, 1, 'teal'), segment(ctx, 1 / ctx.p.n, 1, 0, 'blue')],
    readout: ({ n, x }) => 'Cubierto: (' + number(1 / n) + '; 1), con extremo izquierdo 1/' + n + '. Punto de prueba: ' + number(x) + '.',
    goal: ({ n, x }) => n !== 8 ? fail('Llega hasta el octavo índice. Un punto descubierto con los primeros intervalos puede quedar cubierto al añadir más.')
      : x <= 0 || x >= 1 ? fail('El punto debe pertenecer al objetivo abierto (0,1). Sus dos extremos quedan fuera.')
      : x > 1 / n ? fail('El punto cae dentro del octavo intervalo. Mira a la izquierda de su extremo hueco o justo en ese extremo.') : success,
    solution: { n: 8, x: 0.0625 },
  },
  explain: 'Al añadir intervalos, el último contiene a los anteriores. Con N = 8 todos los números cubiertos son mayores que 1/8 y pueden estar tan cerca de él como quieras. Tanto 1/8 como 1/16 quedan sin cubrir. Aunque aumentes N, 1/(2N) siempre proporciona un nuevo punto descubierto.',
};

const coverProof = {
  type: 'order', title: 'De ocho intervalos a cualquier selección finita',
  prompt: 'Alguien propone escoger sus intervalos favoritos, incluso con índices enormes. Ordena el argumento que funciona para cualquier selección finita no vacía.',
  items: ['Entre los índices elegidos hay uno mayor que todos los demás o igual a ellos. Llámalo N.',
    'Todos los intervalos elegidos están dentro de (1/N,1), porque 1/n ≥ 1/N cuando n ≤ N.',
    'Elige x = 1/(2N). Es positivo y se encuentra a la izquierda de 1/N.',
    'Ese x pertenece a (0,1) y queda fuera de toda la selección. Por tanto, la selección propuesta falla.'],
  explain: 'La familia completa sí cubre el intervalo. Dado un x positivo menor que 1, existe un entero n mayor que 1/x. Entonces 1/n < x < 1. Esta cubierta abierta en particular carece de subcubierta finita, y basta una para descartar la compacidad.',
};

const seam = {
  type: 'interactive', title: 'Dos marcas, un mismo estado',
  prompt: 'Dos cursores recorren una vuelta desde 0 hasta 1. A cada posición del control le corresponde un punto del aro. Busca dos valores distintos que se superpongan sobre él. Si coinciden, verás un disco naranja dentro de un anillo azul.',
  widget: {
    kind: 'graph', equal: true, xmin: -1.35, xmax: 1.35, ymin: -1.25, ymax: 1.25, grid: false, axes: false, width: 410, maxWidth: 410, pad: 22,
    params: { a: param('Marca azul', 0, 1, 0.05, 0.25, 'blue'), b: param('Marca naranja', 0, 1, 0.05, 0.5, 'coral') },
    extra: ctx => {
      const { s, plot, p } = ctx;
      const at = t => [Math.cos(2 * Math.PI * t), Math.sin(2 * Math.PI * t)];
      return [
        s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(1) - plot.X(0), ry: plot.Y(0) - plot.Y(1), fill: 'none', stroke: paint('teal'), 'stroke-width': 4 }),
        disk(ctx, ...at(p.a), 'blue', { size: 12, open: true }), disk(ctx, ...at(p.b), 'coral'),
      ];
    },
    readout: ({ a, b }) => 'Ángulos recorridos desde el extremo derecho: azul ' + number(360 * a) + '°, naranja ' + number(360 * b) + '°.',
    goal: ({ a, b }) => almost(a, b) ? fail('Has elegido dos veces el mismo valor del intervalo. Busca valores distintos.')
      : almost(Math.abs(a - b), 1) ? success : fail('Las posiciones del aro aún se distinguen. ¿Cuánto hay que avanzar para volver al punto de partida?'),
    solution: { a: 0, b: 1 },
  },
  explain: 'El 0 indica la salida y el 1 indica una vuelta entera. Ambos describen el mismo punto del aro. Cada valor interior describe un punto distinto. Pasar al cociente significa tratar como una sola posición todas las marcas que representan el mismo punto.',
};

const seamCase = {
  type: 'mcq', title: 'Un arco que cruza la unión',
  prompt: 'Un detector se enciende en un arco abierto centrado en la unión de 0 y 1. El arco llega a una décima de vuelta en cada sentido, sin incluir sus bordes. ¿En qué posiciones del control se enciende?',
  choices: [
    { t: '[0; 0,1) y (0,9; 1]', ok: true },
    { t: 'Solo en [0; 0,1)', why: 'Al acercarte desde 1 también entras en el arco. Además, 0 y 1 describen el mismo estado y deben dar la misma lectura.' },
    { t: 'En (0,1; 0,9)', why: 'Es el tramo largo alrededor de media vuelta. La unión, que está en el centro del arco buscado, quedaría fuera.' },
    { t: 'En (0; 0,1) y (0,9; 1)', why: 'Ambos extremos del control representan el centro del arco. Aquí han quedado excluidos.' },
  ],
  explain: 'Primero corta el aro por la unión. El arco se divide en dos trozos, uno junto a cada extremo del control. En el espacio [0,1], [0; 0,1) es abierto relativo porque se obtiene al intersectar (−0,1; 0,1) con [0,1]. Lo mismo sucede con (0,9; 1]. La unión de ambos es abierta, tal como exige la definición de abierto en el cociente.',
};

const room = {
  type: 'interactive', title: 'Un entorno con dos mandos',
  prompt: 'El marco verde representa (0,3) × (1,3). Su borde está excluido. En azul dibujas un rectángulo abierto centrado en (2; 1,5). Busca la mayor semianchura y la mayor semialtura que caben a la vez. Cada semimedida va del centro hasta un lado.',
  widget: {
    kind: 'graph', xmin: -0.2, xmax: 3.8, ymin: -0.1, ymax: 3.45, width: 470, maxWidth: 470, equal: true, grid: 0.5, axes: { xticks: 1, yticks: 1 },
    params: { w: param('Semianchura', 0.25, 1.75, 0.25, 0.5, 'blue'), h: param('Semialtura', 0.25, 1.5, 0.25, 1, 'coral') },
    extra: ({ s, plot, p }) => {
      const rect = (l, r, b, t, color, dash) => s('rect', { x: plot.X(l), y: plot.Y(t), width: plot.X(r) - plot.X(l), height: plot.Y(b) - plot.Y(t), stroke: paint(color), fill: paint(color), 'fill-opacity': 0.12, 'stroke-width': 3, 'stroke-dasharray': dash });
      return [rect(0, 3, 1, 3, 'teal', '8 4'), rect(2 - p.w, 2 + p.w, 1.5 - p.h, 1.5 + p.h, 'blue', '3 3'), disk({ s, plot }, 2, 1.5, 'coral')];
    },
    readout: ({ w, h }) => 'Interior azul: (' + number(2 - w) + '; ' + number(2 + w) + ') × (' + number(1.5 - h) + '; ' + number(1.5 + h) + ').',
    goal: ({ w, h }) => w > 1 ? fail('El borde derecho azul sobrepasa x = 3. Reduce la semianchura.')
      : h > 0.5 ? fail('El borde inferior azul baja de y = 1. Reduce la semialtura.')
      : w < 1 ? fail('Cabe, pero todavía puedes ensancharlo hasta alcanzar el borde derecho.')
      : h < 0.5 ? fail('Cabe, pero todavía puedes aumentar la semialtura hasta alcanzar el borde inferior.') : success,
    solution: { w: 1, h: 0.5 },
  },
  explain: 'A derecha e izquierda quedan 1 y 2 unidades. La menor fija la semianchura en 1. Arriba y abajo quedan 1,5 y 0,5 unidades, por eso la semialtura llega a 0,5. El rectángulo abierto (1,3) × (1,2) cabe dentro del original, también donde sus bordes coinciden.',
};

export const laboratorios = {
  'unidad-1': [interior, {
    type: 'explain', title: 'Tres preguntas para situar una marca',
    body: 'Para saber si 0,75 es **interior**, basta encontrar un radio positivo que quepa. Para saber si pertenece al **cierre**, pregunta si cada intervalo abierto centrado allí toca el conjunto. Para saber si pertenece a la **frontera**, comprueba si cada intervalo toca además el exterior.',
    after: 'En [0,1), el punto 0 sí pertenece al conjunto. Para cualquier radio r > 0, el propio 0 está dentro y −r/2 está fuera del conjunto, ambos a distancia menor que r del centro. Por eso 0 es frontera. El punto 1 también es frontera, aunque queda excluido. Para cada radio r > 0, el propio 1 está fuera y 1 − mín(r/2; 1/2) está dentro.',
  }],
  'unidad-2': [cover, coverProof],
  'unidad-3': [seam, seamCase, {
    type: 'explain', title: '¿Qué pasa con una cubierta al enrollar el intervalo?',
    body: 'Imagina que unas pegatinas abiertas cubren todo el aro. Antes de pegar el intervalo puedes marcar en la tira qué posiciones llevan cada pegatina. Las marcas de una pegatina forman su **preimagen**. Como enrollar la tira es una función continua, la preimagen de cada pegatina abierta es abierta en la tira.',
    after: 'Estas preimágenes cubren [0,1]. Sabemos que el intervalo cerrado es compacto, de modo que unas cuantas bastan. Vuelve a enrollar la tira. Como cada punto del aro procede de uno de la tira, esas mismas pegatinas cubren el aro. Acabas de probar que el aro es compacto. El razonamiento se aplica a la imagen de cualquier espacio compacto por una función continua.',
  }],
  'problemas-de-transferencia': [room],
};

export const retoFinal = {
  id: 'reto-final-la-rueda', title: 'Dos alarmas en una rueda', icon: 'layers',
  summary: 'Decide qué afirma realmente cada alarma cuando el mando completa una vuelta.',
  steps: [{
    type: 'explain', title: 'El informe del taller',
    body: 'Un mando da una vuelta completa mientras el indicador t recorre [0,2]. Las posiciones t = 0 y t = 2 representan el mismo estado físico. La alarma A se activa en [0; 0,2) y en (1,8; 2]. La alarma B se activa en [0; 0,2) y también en el punto aislado t = 2. Para cada alarma decide si asigna un único valor a cada estado de la rueda y si los estados activos forman un abierto en ella. Por último, decide si la rueda entera es compacta. Justifica las cinco decisiones.',
    notebook: {
      model: '1. Los únicos indicadores distintos del mismo estado son 0 y 2. Las dos alarmas se activan en ambos, así que las dos están bien definidas. 2. Para A, la preimagen del conjunto activo es la unión de dos intervalos abiertos relativos de [0,2]. El conjunto activo es abierto en la rueda. 3. Para B, toda vecindad relativa de 2 contiene puntos menores que 2 y mayores que 1,8 donde B está apagada. La preimagen no es abierta, así que los estados activos de B tampoco forman un abierto. 4. El intervalo [0,2] es compacto. La proyección que lo enrolla es continua y sobreyectiva. Al llevar una cubierta abierta de la rueda al intervalo, se obtiene una cubierta abierta con una subcubierta finita; sus abiertos originales cubren la rueda. Por tanto, la rueda es compacta.',
      criteria: 'Comprueba que has tratado tanto 0 como 2, que justificas la apertura de cada zona activa y que el argumento de compacidad se refiere a toda la rueda.',
    },
  }],
  recap: ['Una función sobre el cociente exige el mismo valor en puntos identificados. La apertura de una zona se comprueba por su preimagen. Una imagen continua de un compacto es compacta.'],
};

export const examenAdicional = [
  {
    leccion: 'unidad-1', variante: 'Cambio del espacio ambiente',
    pregunta: 'La pantalla de un instrumento solo muestra valores de X = [0,4]. Una zona de aviso es A = [0,2). Calcula el interior y la frontera de A primero en X y luego en la recta real completa. Explica las diferencias.',
    solucion: 'En X, [0,2) es la intersección de (−1,2) con X. Su interior relativo es todo A y su frontera es {2}. Una vecindad relativa suficientemente pequeña de 0 contiene solo puntos de A. En la recta real cualquier intervalo abierto centrado en 0 contiene negativos. El interior pasa a ser (0,2) y la frontera es {0,2}.',
  },
  {
    leccion: 'unidad-2', variante: 'Análisis de una afirmación',
    pregunta: 'Un equipo observa los tiempos X = {1, 1/2, 1/3, …} de un cronómetro. Otro conserva también el instante 0 y obtiene Y = X ∪ {0}. Con la topología heredada de la recta, ¿cuál de estos registros es compacto? Justifica ambos veredictos.',
    solucion: 'X es acotado y le falta su único punto de acumulación, 0. Por tanto no es cerrado en la recta y no es compacto. En Y una vecindad abierta de 0 contiene todos los 1/n salvo un número finito. En cualquier cubierta abierta de Y elige un miembro que contenga a 0 y luego un miembro para cada punto restante. Así obtienes una subcubierta finita. También se puede comprobar que Y es cerrado y acotado en la recta.',
  },
  {
    leccion: 'reto-final-la-rueda', variante: 'Compatibilidad de un sensor',
    pregunta: 'En una pista circular un robot completa una vuelta cuando su contador t pasa de 0 a 4. En la unión de la pista pueden aparecer tanto 0 como 4. Dos propuestas para mostrar un valor en cada posición son f(t) = t y g(t) = t(4−t). ¿Cuál define una lectura continua en toda la pista? ¿Qué conjunto de valores toma esa lectura?',
    solucion: 'f(0) = 0 y f(4) = 4 corresponden al mismo punto físico, de modo que f ni siquiera define una lectura única. En cambio g(0) = g(4) = 0. El polinomio g es continuo en el intervalo y, al coincidir en la única pareja identificada, induce una lectura continua en el cociente. Como g(t) = 4 − (t−2)², el máximo es 4 en t = 2 y el mínimo es 0 en los extremos. Por continuidad se alcanzan todos los valores de [0,4].',
  },
];
