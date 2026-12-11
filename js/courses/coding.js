import { codeBlock as formatCodeBlock } from '../lib/code.js';
import { fix } from '../lib/svg.js';

function codeBlock(lines) {
  const commands = { 'turn left': 'girar a la izquierda', 'turn right': 'girar a la derecha',
    forward: 'avanzar', 'if path left': 'si hay camino a la izquierda', 'if wall ahead': 'si hay un muro delante',
    'if path ahead': 'si hay camino delante', 'if path right': 'si hay camino a la derecha',
    'while not at flag': 'mientras no estés en la bandera', end: 'fin', else: 'si no' };
  const display = (line) => line.replace(/^(\s*)(.+)$/, (all, indent, command) => indent +
    (commands[command] || command.replace(/^repeat (\w+)(?: times)?$/, 'repetir $1 veces')
      .replace(/^forward (\d+)$/, 'avanzar $1').replace(/^turn left A degrees$/, 'girar A grados a la izquierda')));
  return formatCodeBlock(Array.isArray(lines) ? lines.map(display) : lines);
}

const r = String.raw;
// inline code inside String.raw templates (a literal backtick would end the template)
const c = (t) => '`' + t + '`';

// ---------- static pictures of the robot's grid ----------
const DIRS = { '>': 0, v: 90, '<': 180, '^': 270 };
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
// rows: robot world strings; marks: [[x, y, 'A']]; path: [[x, y], ...] drawn dotted
function gridFig(rows, { marks = [], path = null, label = "Tablero del robot", cell = 56 } = {}) {
  const w = Math.max(...rows.map((row) => row.length)), ht = rows.length, pad = 6;
  return {
    kind: 'figure', w: w * cell + 2 * pad, h: ht * cell + 2 * pad, maxWidth: Math.min(520, w * cell * 0.92), label,
    draw: ({ s }) => {
      const X = (x) => pad + x * cell + cell / 2, Y = (y) => pad + y * cell + cell / 2;
      const els = [];
      rows.forEach((row, y) => [...row].forEach((ch, x) => {
        els.push(s('rect', { x: X(x) - cell / 2 + 1.5, y: Y(y) - cell / 2 + 1.5, width: cell - 3, height: cell - 3, rx: 8, class: ch === '#' ? 'rb-wall' : 'rb-floor' }));
      }));
      if (path) els.push(s('path', { d: 'M' + path.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L'), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 4, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }));
      rows.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch === 'F') els.push(s('g', { transform: `translate(${X(x)} ${Y(y)})` }, s('circle', { r: 20, class: 'fl-teal-soft' }), s('path', { d: 'M-7 15 V-15', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linecap': 'round' }), s('path', { d: 'M-6 -15 L13 -8 L-6 -1 Z', class: 'fl-teal' })));
        if (ch === '*') els.push(s('path', { d: `M${X(x)} ${Y(y) - 13} l11 13 l-11 13 l-11 -13 Z`, class: 'fl-amber', stroke: 'var(--card)', 'stroke-width': 2 }));
        if (ch in DIRS) els.push(s('g', { transform: `translate(${X(x)} ${Y(y)}) rotate(${DIRS[ch]})` }, s('circle', { r: 19, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 3 }), s('path', { d: 'M-6 -9 L10 0 L-6 9 Z', fill: 'var(--card)' })));
      }));
      for (const [x, y, t] of marks) {
        els.push(s('circle', { cx: X(x), cy: Y(y), r: 16, class: 'fl-violet' }));
        els.push(s('text', { x: X(x), y: Y(y) + 6, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--card);${FS(17)}`, text: t }));
      }
      return els;
    },
  };
}

// ---------- turtle drawings (graph widget) ----------
// repeat n: forward 1, turn left a degrees. Returns the points, scaled and centred to fit the view.
function turtlePts(n, a, { copies = 1, spin = 0, poly = null } = {}) {
  const pts = [[0, 0]];
  let x = 0, y = 0, hd = 0;
  for (let c = 0; c < copies; c++) {
    const sides = poly ? poly[0] : n, turn = poly ? poly[1] : a;
    for (let i = 0; i < sides; i++) {
      x += Math.cos((hd * Math.PI) / 180); y += Math.sin((hd * Math.PI) / 180);
      pts.push([x, y]);
      hd += turn;
    }
    hd += spin;
  }
  return pts;
}
function fitPts(pts, W = 5.6, H = 4.4) {
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min(W / Math.max(x1 - x0, 1e-6), H / Math.max(y1 - y0, 1e-6), 6);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return { pts: pts.map(([x, y]) => [(x - cx) * k, (y - cy) * k]), k };
}
const closes = (pts) => Math.hypot(pts[pts.length - 1][0] - pts[0][0], pts[pts.length - 1][1] - pts[0][1]) < 1e-6;
function turtleDraw({ plot, s }, raw, heading) {
  const { pts } = fitPts(raw);
  const P = (q) => `${plot.X(q[0]).toFixed(1)} ${plot.Y(q[1]).toFixed(1)}`;
  const [ex, ey] = pts[pts.length - 1];
  const rot = -heading;
  return [
    s('path', { d: 'M' + pts.map(P).join('L'), fill: closes(raw) ? 'var(--teal-soft)' : 'none', 'fill-rule': 'evenodd', stroke: 'var(--teal)', 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }),
    s('circle', { cx: plot.X(pts[0][0]), cy: plot.Y(pts[0][1]), r: 6, class: 'fl-ink' }),
    s('g', { transform: `translate(${plot.X(ex).toFixed(1)} ${plot.Y(ey).toFixed(1)}) rotate(${rot})` }, s('circle', { r: 13, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 3 }), s('path', { d: 'M-4 -6 L8 0 L-4 6 Z', fill: 'var(--card)' })),
  ];
}
const gapTo = (raw) => Math.hypot(raw[raw.length - 1][0], raw[raw.length - 1][1]);
function turtleSpec({ n = 4, a = 90, nRange = [1, 12], aRange = [0, 180], showN = true, showA = true, goal, solution, hint, height }) {
  const params = {
    n: { min: nRange[0], max: nRange[1], step: 1, value: n, label: "repite", color: 'violet', slider: showN },
    a: { min: aRange[0], max: aRange[1], step: 1, value: a, label: "girar", color: 'coral', format: (v) => `${v}°`, slider: showA },
  };
  return {
    kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -2.6, ymax: 2.6, grid: false, axes: false, maxWidth: 460, clipExtra: true, height,
    params,
    extra: (ctx) => turtleDraw(ctx, turtlePts(ctx.p.n, ctx.p.a), ctx.p.n * ctx.p.a),
    readout: (p) => {
      const raw = turtlePts(p.n, p.a);
      return `giro total: ${p.n} × ${p.a}° = **${p.n * p.a}°** · ${closes(raw) ? "el camino **se cierra**" : `finaliza los pasos ${fix(gapTo(raw), 2)} desde el principio`}`;
    },
    goal, solution, hint,
  };
}

// ---------- robot worlds ----------
const W_DEMO = ['>..###', '##.###', '##...F'];
const W_PREDICT = ['.....', '.....', '.....', '.....', '^....'];
const W_FIRST = ['>...#', '###.#', '###.F'];
const W_DOWN = ['v####', '.####', '..*.F'];
const W_ORDER = ['###F', '....', '.###', '^###'];
const W_STAIRS13 = ['>*###', '#.*##', '##.*#', '###.F'];
const W_FIX1 = ['v###', '.###', '...F'];
const W_EXTRA = ['..F..', '.....', '>....'];
const W_LATE = ['>...#', '#.#.#', '#.#F#'];
const W_TWO = ['>.###', '#.###', '#.*.F'];
const W_MOVED = ['>*.##', '##.##', '##*.F'];
const W_HALL = ['>.......F'];
const W_STEPS = ['####F', '###*.', '##*.#', '#*.##', '>.###'];
const W_RING = ['>.*..', '####.', '####*', '####.', 'F.*..'];
const W_ZIG = ['>.*####', '##..*##', '####..*', '######F'];
const W_UP = ['##F##', '##.##', '>..##', '#####', '#####'];
const W_DN = ['#####', '#####', '>..##', '##.##', '##F##'];
const W_HALL5 = ['>....F'];
const W_HALL3 = ['>..F##'];
const W_WIND1 = ['#####', '##..F', '##.##', '>..##'];
const W_WIND2 = ['>..##', '##.##', '##..F'];
const W_MAZE1 = ['>......', '######.', '.....#.', '.#.###.', '.#.#...', '.#.#.##', '.#....F'];
const W_MAZE2 = ['>....#.', '####.#.', '...#...', '.#####.', '...#...', '.#.#.##', '.#....F'];
const W_ISLAND = ['.......', '.#####.', '.#...#.', '.#.F.#.', '.#...#.', '.##.##.', '>......'];
const W_LONG = ['>#.....', '.###.##', '...#...', '##.###.', '.#.....', '.#####.', '......F'];

const FOLLOW = ['while not at flag', 'if path ahead', 'forward', 'else', 'if path left', 'turn left', 'else', 'turn right', 'end', 'end', 'end'];
const LEFT_HAND = ['while not at flag', 'if path left', 'turn left', 'forward', 'else', 'if path ahead', 'forward', 'else', 'turn right', 'end', 'end', 'end'];
const RIGHT_HAND = ['while not at flag', 'if path right', 'turn right', 'forward', 'else', 'if path ahead', 'forward', 'else', 'turn left', 'end', 'end', 'end'];
const MOVES = ['forward', 'turn left', 'turn right'];

export default {
  id: 'coding',
  subject: 'math',
  title: "Aprender a pensar programando",
  level: "Básico",
  cover: 'coding',
  tagline: "Programar un robot y una tortuga dibujante: secuencias, bucles, decisiones, variables y funciones.",
  description: r`Las computadoras hacen exactamente lo que se les dice, una instrucción a la vez. Aprenda a pensar como un programador: escriba instrucciones paso a paso para un robot, busque errores de programación, reduzca programas largos con bucles, deje que el robot decida por sí mismo con "si" y "mientras", dibuje estrellas con una tortuga y rastree el código real línea por línea a medida que cambian sus variables.`,
  chapters: [
    {
      title: "Instrucciones",
      summary: "Secuencias y errores de programación.",
      lessons: [
        {
          id: 'sequence',
          title: "Paso a paso",
          summary: "Los programas son instrucciones exactas.",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un robot que hace lo que le dicen",
              body: r`Un **programa** es una lista de instrucciones que una computadora sigue exactamente, en orden, una a la vez. Nunca adivina lo que quisiste decir.

Este robot entiende tres instrucciones: **adelante** (mover un cuadrado en la dirección que mira), **girar a la izquierda** y **girar a la derecha** (girar en el lugar un cuarto de vuelta). Pulsa **Ejecutar** para verlo seguir el programa, o **Paso** para seguir una instrucción a la vez.`,
              widget: { kind: 'robot', world: W_DEMO, readonly: true, program: ['forward', 'forward', 'turn right', 'forward', 'forward', 'turn left', 'forward', 'forward', 'forward'] },
              after: r`Nueve instrucciones, seguidas en orden desde arriba. La línea resaltada es la que se está realizando. Girar no mueve el robot; solo cambia en qué dirección irá **hacia adelante**.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde termina?",
              body: r`El robot comienza en la esquina inferior izquierda, mirando hacia arriba. Ejecuta este programa:

${codeBlock(['forward', 'forward', 'turn right', 'forward', 'forward', 'forward', 'turn right', 'forward'])}`,
              widget: gridFig(W_PREDICT, { marks: [[3, 3, 'A'], [3, 1, 'B'], [2, 3, 'C'], [3, 2, 'D']] }),
              prompt: "¿En qué cuadrado termina el robot?",
              choices: [
                { t: 'A', ok: true },
                { t: 'B', why: "Después del segundo giro a la derecha, el robot mira hacia abajo, no hacia arriba: dos giros a la derecha desde \"arriba\" lo hacen mirar en la dirección opuesta." },
                { t: 'C', why: "Cuenta los delanteros después del primer turno: son tres, por lo que el robot llega a la cuarta columna." },
                { t: 'D', why: "Ahí es donde está el robot antes de la última línea. El **adelante** final lo mueve una casilla más." },
              ],
              explain: r`Sube dos cuadrados, luego gira a la derecha (ahora mirando hacia la derecha) y avanza tres cuadrados, luego gira a la derecha nuevamente (ahora mirando hacia abajo) y avanza un cuadrado: cuadrado **A**. El truco al leer un programa es realizar un seguimiento de dos cosas en cada línea: dónde está el robot y en qué dirección mira.`,
            },
            {
              type: 'interactive',
              title: "Tu primer programa",
              prompt: r`Construye un programa que lleve al robot a la bandera. Toca los comandos para agregarlos; toca una línea para insertarla después de ella o ✕ para eliminarla. Luego presione **Verificar**.`,
              widget: { kind: 'robot', world: W_FIRST, palette: MOVES, solution: ['forward', 'forward', 'forward', 'turn right', 'forward', 'forward', 'turn left', 'forward'], hint: "Vaya tres casillas a la derecha, luego dos hacia abajo y luego una a la derecha." },
              explain: r`Una solución: **adelante** ×3, **girar a la derecha**, **adelante** ×2, **girar a la izquierda**, **adelante**. Ocho instrucciones. Ejecútelo antes de comprobarlo: probar su propio programa es la mitad de la programación.`,
            },
            {
              type: 'explain',
              title: "La izquierda es la izquierda del robot.",
              body: r`**Girar a la izquierda** significa la izquierda del robot, no la izquierda de tu pantalla. Cuando el robot mira **hacia abajo** la pantalla, su izquierda es la **derecha** de la pantalla, al igual que cuando alguien camina hacia usted, su mano izquierda está a su derecha.

Los programadores llaman a esto una instrucción **relativa**: lo que hace depende del estado actual del robot. Un buen hábito es imaginar que *eres* el robot, mirando hacia donde él mira, y girar la cabeza con él.`,
              widget: gridFig(['.v.', '...'], { marks: [[2, 0, 'L'], [0, 0, 'R']], label: "Un robot boca abajo, con la izquierda y la derecha marcadas." }),
              after: r`El robot mira hacia abajo, por lo que su izquierda (**L**) está a la derecha de la pantalla y su derecha (**R**) está a la izquierda de la pantalla.`,
            },
            {
              type: 'mcq',
              title: "Frente a ti",
              prompt: r`El robot mira **hacia abajo** la pantalla. Corre **gire a la izquierda**, luego **adelante**. ¿En qué dirección se mueve en la pantalla?`,
              choices: [
                { t: "Derecha", ok: true },
                { t: "Izquierda", why: "Esa es la pantalla de la izquierda. Mirando hacia abajo, la izquierda del robot es la derecha de la pantalla." },
                { t: "arriba", why: "Un solo cuarto de vuelta mirando hacia abajo apunta hacia los lados, no hacia arriba." },
                { t: "abajo", why: "Al girar se cambia la dirección, por lo que el robot ya no mira hacia abajo." },
              ],
              explain: r`Girar a la izquierda desde "abajo" (un cuarto de vuelta en el sentido contrario a las agujas del reloj mientras mira la pantalla, como ocurre cada giro a la izquierda cuando se ve desde arriba) apunta a la **derecha** de la pantalla. Arriba → izquierda → abajo → derecha → arriba es el ciclo de giros a la izquierda como se ve en la pantalla.`,
            },
            {
              type: 'interactive',
              title: "Recoge la gema",
              prompt: r`Este robot comienza mirando **abajo**. Llévalo hasta la bandera y recoge la gema en el camino (recoge una gema al pasar sobre ella).`,
              widget: { kind: 'robot', world: W_DOWN, palette: MOVES, solution: ['forward', 'forward', 'turn left', 'forward', 'forward', 'forward', 'forward'], hint: "Primero baja dos casillas. ¿Qué giro hace que un robot boca abajo tenga la cabeza correcta?" },
              explain: r`**avanzar** ×2, **girar a la izquierda** (mirando hacia abajo, la izquierda es la derecha de la pantalla), luego **avanzar** ×4, recogiendo la gema en el camino.`,
            },
            {
              type: 'order',
              title: "Descifrar el programa",
              body: r`Aquí el robot comprende instrucciones más importantes, como "mover 2 hacia adelante". El robot comienza desde abajo, mirando hacia arriba.`,
              widget: gridFig(W_ORDER),
              prompt: "Ordena las instrucciones para que el robot llegue a la bandera.",
              items: ["mover 2 adelante", "girar a la derecha", "mover 3 adelante", "girar a la izquierda", "avanzar 1"],
              explain: r`Sube 2 hasta el corredor, gira a la derecha, sigue 3, gira a la izquierda (ahora mirando hacia arriba) y sube 1 hasta la bandera. Cualquier otro orden choca contra una pared: en un programa, **el orden importa** tanto como las instrucciones mismas.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Una larga escalera",
              prompt: r`Guía al robot por las escaleras hasta la bandera y recoge las tres gemas.`,
              widget: { kind: 'robot', world: W_STAIRS13, palette: MOVES, solution: ['forward', 'turn right', 'forward', 'turn left', 'forward', 'turn right', 'forward', 'turn left', 'forward', 'turn right', 'forward', 'turn left', 'forward'], hint: "Cada escalera tiene los mismos cuatro movimientos: adelante, girar a la derecha, adelante, girar a la izquierda." },
              explain: r`Se necesitan 13 instrucciones, y las mismas cuatro (**adelante**, **girar a la derecha**, **adelante**, **girar a la izquierda**) se repiten tres veces antes del último **adelante**. Escribir lo mismo una y otra vez es tedioso y fácil equivocarse. Dentro de dos lecciones, los **bucles** reducirán este programa a un puñado de líneas.`,
            },
          ],
          recap: [
            "Un programa es una lista de instrucciones exactas, realizadas en orden.",
            "Realiza un seguimiento de la posición y dirección del robot en cada línea.",
            "\"Izquierda\" y \"derecha\" son relativas a la forma en que mira el robot.",
          ],
        },
        {
          id: 'bugs',
          title: "Encontrar errores de programación",
          summary: "Depurando como un detective",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Errores de programación",
              body: r`Un **error de programación** es un error en un programa: hace algo distinto a lo que pretendía su autor. Los ingenieros llamaron a las fallas "errores de programación" mucho antes que las computadoras, y en 1947 los operadores de la computadora Harvard Mark II grabaron una polilla real, encontrada atascada en un relé, en su libro de registro como el "primer caso real de error de programación encontrado".

errores de programación son normales. Cada programador los escribe y gran parte de la programación consiste en **depurar**: encontrarlos y solucionarlos. La computadora nunca se equivoca acerca de lo que dice su programa; el error de programación siempre está en la brecha entre lo que *escribiste* y lo que *quisiste decir*.`,
            },
            {
              type: 'interactive',
              title: "Arreglar el giro",
              prompt: r`Este programa estaba destinado a llevar al robot a la bandera, pero algo anda mal. Ejecútelo, busque el error de programación y arréglelo. (Toca una línea para elegir dónde van los nuevos comandos; ✕ elimina una línea).`,
              widget: { kind: 'robot', world: W_FIX1, palette: MOVES, program: ['forward', 'forward', 'turn right', 'forward', 'forward', 'forward'], solution: ['forward', 'forward', 'turn left', 'forward', 'forward', 'forward'], maxLines: 6, hint: "¿En qué dirección debe girar un robot boca abajo para girar hacia la derecha?" },
              explain: r`La línea 3 debe ser **girar a la izquierda**: mirando hacia abajo, la izquierda del robot es la derecha de la pantalla. Probablemente el autor pensó en el derecho de la pantalla en lugar del del robot. Muchos errores de programación surgen exactamente de este tipo de desajuste entre dos puntos de vista.`,
            },
            {
              type: 'mcq',
              title: "Un cuadrado demasiado lejos",
              body: r`Este programa debería llevar al robot hasta la bandera, pero el robot termina un cuadrado a la **derecha** de ella.

${codeBlock(['forward', 'forward', 'forward', 'turn left', 'forward', 'forward'])}`,
              widget: gridFig(W_EXTRA),
              prompt: "¿Cuál es la solución?",
              choices: [
                { t: "Eliminar una de las tres primeras líneas **adelante**", ok: true },
                { t: "Cambia **girar a la izquierda** por **girar a la derecha**", why: "Girar hacia la derecha apunta al robot hacia abajo, fuera de la parte inferior de la cuadrícula." },
                { t: "Eliminar el último **reenviar**", why: "Entonces el robot se detendría un cuadrado debajo de donde termina ahora: todavía una columna demasiado a la derecha." },
                { t: "Añade **girar a la izquierda** y **adelante** al final", why: "Eso soluciona el síntoma con movimientos adicionales. El verdadero error se produce antes: el robot gira un cuadrado demasiado tarde." },
              ],
              explain: r`El robot camina tres cuadrados antes de girar, por lo que sube una columna demasiado tarde. La eliminación anticipada de un **adelante** soluciona la causa. Parchar un error de programación al final ("simplemente agrega un movimiento hacia atrás") a menudo funciona para esta cuadrícula, pero deja el error real en su lugar, listo para morder más tarde.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El accidente no es el error de programación",
              body: r`Este programa debe avanzar tres casillas hacia la derecha y luego bajar dos hasta la bandera. Pulsa **Paso** repetidamente y compare lo que hace el robot con lo que *debería* hacer en cada línea.`,
              widget: { kind: 'robot', world: W_LATE, readonly: true, program: ['forward', 'turn right', 'forward', 'forward', 'forward', 'forward'] },
              after: r`El robot falla en la línea 5, pero no hay ningún problema con la línea 5: **adelante** está exactamente ahí en el programa previsto. El error ocurrió antes, cuando el robot giró demasiado pronto y solo *apareció* más tarde. Cuando depures, busca la **primera** línea donde la realidad y la intención se separan.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde está el error de programación?",
              body: r`En el programa que acaba de recorrer, el robot choca contra el borde inferior de la línea 5.`,
              prompt: "¿Qué línea es el verdadero error de programación?",
              choices: [
                { t: "Línea 2: el turno llega demasiado pronto", ok: true },
                { t: "Línea 5: el delantero que choca", why: "La línea 5 es un **reenvío** perfectamente bueno; Para entonces, el robot ya está en el lugar equivocado." },
                { t: "Línea 1: el primer delantero", why: "La línea 1 hace exactamente lo que dice el plan: un paso a la derecha." },
                { t: "Línea 6: el último delantero", why: "La línea 6 ni siquiera funciona: el robot se detiene cuando choca." },
              ],
              explain: r`La línea 2 gira después de un cuadrado en lugar de tres. El programa previsto es **adelante** ×3, **girar a la derecha**, **adelante** ×2: las mismas instrucciones en un orden diferente. Los errores que surgen lejos de su causa son los que hacen que la depuración parezca un trabajo de detective.`,
            },
            {
              type: 'interactive',
              title: "Dos errores de programación",
              prompt: r`Este programa tiene **dos** errores de programación. Arréglalos para que el robot recoja la gema y llegue a la bandera, usando como máximo 8 líneas.`,
              widget: { kind: 'robot', world: W_TWO, palette: MOVES, program: ['forward', 'turn right', 'forward', 'turn right', 'forward', 'forward', 'forward'], solution: ['forward', 'turn right', 'forward', 'forward', 'turn left', 'forward', 'forward', 'forward'], maxLines: 8, hint: "Avanza por él. El robot debe bajar dos casillas, no una, y luego dirigirse a la derecha." },
              explain: r`Necesita un segundo **adelante** después del primer giro (para llegar a la fila inferior), y el segundo giro debe ser **girar a la izquierda** (mirando hacia abajo, la izquierda es la derecha de la pantalla). Arregle un error de programación a la vez y vuelva a ejecutarlo después de cada arreglo: dos errores de programación a la vez son mucho más confusos que uno.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Una línea fuera de lugar",
              prompt: r`Todas las instrucciones que este programa necesita ya están aquí, pero una línea está en el lugar equivocado. Arreglarlo sin agregar líneas (como máximo 8).`,
              widget: { kind: 'robot', world: W_MOVED, palette: MOVES, program: ['forward', 'forward', 'turn right', 'forward', 'turn left', 'forward', 'forward', 'forward'], solution: ['forward', 'forward', 'turn right', 'forward', 'forward', 'turn left', 'forward', 'forward'], maxLines: 8, hint: "El robot debe llegar a la fila inferior antes de girar a la izquierda. Elimine el primer turno y agréguelo nuevamente más abajo." },
              explain: r`El **giro a la izquierda** en la línea 5 llega un **adelante** demasiado pronto. Muévelo hacia abajo un lugar: **adelante** ×2, **girar a la derecha**, **adelante** ×2, **girar a la izquierda**, **adelante** ×2. Los errores de programación pequeños, como una línea fuera de lugar, son los más comunes, y recorrerlos es la forma más rápida de encontrarlos.`,
            },
          ],
          recap: [
            "Un error de programación es una brecha entre lo que dice un programa y lo que quiso decir su autor.",
            "La línea donde las cosas van visiblemente mal a menudo no es la del error de programación.",
            "Continúe, compare con su intención y arregle un error de programación a la vez.",
          ],
        },
      ],
    },
    {
      title: "Bucles",
      summary: "Diciéndolo una vez.",
      lessons: [
        {
          id: 'loops',
          title: "Repítete",
          summary: "Programas de reducción de bucles",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Bucles",
              body: r`El programa de escaleras utilizó las mismas cuatro instrucciones tres veces. Un **bucle** dice "haz esto varias veces" una vez:

${codeBlock(['repeat 3 times', '  forward', '  turn right', '  forward', '  turn left', 'end', 'forward'])}

Las líneas sangradas entre **repetición** y **fin** son el **cuerpo** del bucle. El robot recorre el cuerpo 3 veces y luego continúa hasta **finalizar**. Son 7 líneas en lugar de 13, y si la escalera tuviera 100 escalones, solo cambiaríamos los 3 por 100.`,
            },
            {
              type: 'interactive',
              title: "Un largo pasillo",
              prompt: r`Lleva el robot al final del corredor usando **como máximo 3 líneas**. (Toca el número en una línea **repetida** para cambiarlo).`,
              widget: { kind: 'robot', world: W_HALL, palette: ['forward', 'repeat', 'end'], maxLines: 3, solution: ['repeat 8', 'forward', 'end'], hint: "Cuenta los cuadrados entre el robot y la bandera." },
              explain: r`**repetir 8 veces**, **adelante**, **finalizar**. La bandera está a 8 casillas de distancia. Obtener el conteo exacto es una fuente clásica de errores de programación: uno de menos o uno de más es tan común que tiene un nombre, el **error de uno por uno**.`,
            },
            {
              type: 'interactive',
              title: "Subiendo las escaleras",
              prompt: r`Recoge todas las gemas en el camino hacia la bandera, en **como máximo 6 líneas**.`,
              widget: { kind: 'robot', world: W_STEPS, palette: ['forward', 'turn left', 'turn right', 'repeat', 'end'], maxLines: 6, solution: ['repeat 4', 'forward', 'turn left', 'forward', 'turn right', 'end'], hint: "Encuentra los movimientos para una escalera (un cuadrado hacia la derecha, luego un cuadrado hacia arriba) y repítelos." },
              explain: r`Una escalera es **adelante**, **girar a la izquierda**, **adelante**, **girar a la derecha** y hay 4 escaleras. Detectar el patrón que se repite es el verdadero trabajo; una vez que lo ves, el bucle se escribe solo.`,
            },
            {
              type: 'numeric',
              title: "Contando movimientos",
              body: r`${codeBlock(['repeat 3 times', '  forward', '  repeat 2 times', '    turn right', '  end', 'end'])}`,
              prompt: r`¿Cuántos movimientos (hacia adelante y giros) hace el robot?`,
              answer: 9,
              wrong: [{ v: 5, why: "El bucle interior se ejecuta completamente cada vez que se ejecuta el cuerpo exterior: 2 vueltas cada vez, 3 veces." }, { v: 6, why: "Cada recorrido del cuerpo exterior realiza 1 avance y 2 giros: 3 movimientos, realizados 3 veces." }],
              explain: r`Cada vuelta del bucle exterior: 1 hacia adelante + 2 vueltas = 3 movimientos. El bucle exterior se ejecuta 3 veces: $3 \times 3 = 9$ se mueve. (Dos giros a la derecha forman un giro en U, por lo que el robot camina hacia adelante y hacia atrás, hacia adelante y hacia atrás, hacia adelante y hacia atrás). Un bucle dentro de un bucle es un **bucle anidado**.`,
            },
            {
              type: 'numeric',
              title: "Bucles dentro de bucles",
              body: r`${codeBlock(['repeat 4 times', '  repeat 5 times', '    forward', '  end', '  turn right', 'end'])}`,
              prompt: r`¿Cuántas veces el robot se mueve **hacia adelante**?`,
              answer: 20,
              wrong: [{ v: 9, why: "Los conteos se multiplican, no se suman: el bucle interno de 5 se ejecuta una vez por cada una de las 4 repeticiones externas." }, { v: 24, why: "Eso también cuenta los turnos. Sólo los delanteros: 5 por repetición exterior." }],
              explain: r`$4 \times 5 = 20$ hacia adelante (y 4 vueltas): el robot camina alrededor de un cuadrado de 5 lados. Los bucles anidados se multiplican, por eso unas pocas líneas de código pueden hacer que una computadora haga millones de cosas.`,
            },
            {
              type: 'interactive',
              title: "Alrededor de la cuadra",
              prompt: r`Recoge las tres gemas y alcanza la bandera en **como máximo 6 líneas**. Necesitarás un bucle dentro de un bucle.`,
              widget: { kind: 'robot', world: W_RING, palette: ['forward', 'turn left', 'turn right', 'repeat', 'end'], maxLines: 6, solution: ['repeat 3', 'repeat 4', 'forward', 'end', 'turn right', 'end'], hint: "Cada lado tiene 4 avances seguidos de un giro a la derecha, y hay tres lados." },
              explain: r`**repetir 3** { **repetir 4** { **adelante** }, **girar a la derecha** }. El bucle interior camina hacia un lado; el bucle exterior tiene tres lados. (El último giro a la derecha deja al robot boca arriba sobre la bandera, lo cual está bien).`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "El largo zigzag",
              prompt: r`Recoge todas las gemas y llega a la bandera en **como máximo 7 líneas**.`,
              widget: { kind: 'robot', world: W_ZIG, palette: ['forward', 'turn left', 'turn right', 'repeat', 'end'], maxLines: 7, solution: ['repeat 3', 'forward', 'forward', 'turn right', 'forward', 'turn left', 'end'], hint: "Un escalón de esta escalera tiene dos cuadrados de ancho y uno de abajo." },
              explain: r`Cada paso es **adelante**, **adelante**, **girar a la derecha**, **adelante**, **girar a la izquierda**, y hay tres: 7 líneas con el bucle, contra 15 sin él. Los bucles acortan los programas, pero lo más importante es que les hacen decir lo que usted *quiere decir*: "haga este paso tres veces".`,
            },
          ],
          recap: [
            "Un bucle recorre su cuerpo un número fijo de veces.",
            "Los bucles anidados se multiplican: 4 repeticiones de 5 repeticiones son 20.",
            "Primero busque el patrón repetido y luego envuélvalo en un bucle.",
          ],
        },
        {
          id: 'turtle',
          title: "Geometría de tortuga",
          summary: "Dibujar formas con bucles",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una tortuga dibujante",
              body: r`En la década de 1960, Seymour Papert y sus colegas crearon el lenguaje **Logo**, en el que los niños programaban una "tortuga" que dibuja mientras camina. El programa aquí es:

${codeBlock(['repeat N times', '  forward 1', '  turn left A degrees'])}

El punto negro es donde empezó la tortuga; la tortuga coralina muestra dónde se detiene. Cambia el número de repeticiones y el ángulo de giro.`,
              widget: turtleSpec({ n: 4, a: 90 }),
              after: r`Con 4 repeticiones de un giro de 90° se obtiene un cuadrado. La mayoría de los otros escenarios ofrecen caminos que no se cierran, pero algunos dan polígonos, estrellas y espirales. (Se cambia el tamaño del dibujo para que quepa, de modo que todos los lados tengan la misma longitud independientemente de la forma).`,
            },
            {
              type: 'interactive',
              title: "Un hexágono",
              prompt: r`La tortuga repite 6 veces. Elige el giro para que dibuje un hexágono regular (seis lados y ángulos iguales, cerrándose).`,
              widget: turtleSpec({ n: 6, a: 45, showN: false, goal: (p) => p.a === 60, solution: { a: 60 }, hint: "Después de 6 vueltas, la tortuga debe mirar hacia donde empezó: una vuelta completa en total." }),
              explain: r`$360° \div 6 = 60°$. Para volver al inicio mirando en la misma dirección, la tortuga debe girar un círculo completo, $360°$, en total, repartido a partes iguales entre las 6 esquinas.`,
            },
            {
              type: 'numeric',
              title: "Nueve lados",
              prompt: r`¿Qué ángulo de giro hace que la tortuga dibuje una figura regular de 9 lados (un nonágono) con 9 repeticiones?`,
              unit: '°',
              answer: 40,
              wrong: [{ v: 140, why: "Ese es el ángulo dentro de cada esquina de la forma. La tortuga gira en el ángulo exterior: 180° − 140°." }, { v: 9, why: "Comparte el giro completo de 360° entre 9 esquinas." }],
              explain: r`$360° \div 9 = 40°$. Observa que la tortuga gira en el ángulo **exterior**. El ángulo interior del nonágono es $180° - 40° = 140°$.`,
            },
            {
              type: 'explain',
              title: "El teorema del giro total",
              body: r`Cada vez que la tortuga camina alrededor de una forma cerrada que no se cruza y regresa mirando hacia donde empezó, ha girado **exactamente 360°** en total. Ese es el **teorema de giro total**, y es por eso que los ángulos exteriores de cualquier polígono simple (regular o no) suman $360°$.

Para un polígono regular con lados $n$, cada vuelta es $\dfrac{360°}{n}$ y cada ángulo interior es $180° - \dfrac{360°}{n}$. Pensar como la tortuga convierte los datos geométricos en algo que puedes sentir al caminar.`,
            },
            { /*anim:coding*/
              type: 'explain',
              kicker: "Explora",
              title: "Contando las vueltas",
              body: r`Observa cómo dibuja la tortuga y esté atento al dial: suma cada giro que hace la tortuga y se aleja más cada vez que el total pasa un círculo completo. Prueba las estrellas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 3.35, ymin: -1.2, ymax: 1.2, grid: false, axes: false,
                animate: { param: 't', speed: 1.6, autoplay: true },
                params: { sh: { min: 0, max: 3, step: 1, value: 1, label: "forma", color: 'violet', format: (v) => ["pentágono (giro 72,0°)", "Estrella de 5 puntas (giro 144,0°)", "Estrella de 7 puntas (giro 154,3°)", "Estrella de 8 puntas (giro 135,0°)"][v] } },
                extra: ({ plot, p, s }) => {
                  const [n, k] = [[5, 1], [5, 2], [7, 3], [8, 3]][p.sh], beta = (2 * Math.PI * k) / n, R = 1, phi0 = Math.PI / 2;
                  const V = (j) => [R * Math.cos(phi0 + j * beta), R * Math.sin(phi0 + j * beta)];
                  const cyc = n * 1.5 + 2, tt = p.t % cyc;
                  const seg = Math.min(n, Math.floor(tt / 1.5)), u = tt - seg * 1.5;
                  const els = [];
                  // path so far
                  const pts = [V(0)];
                  for (let j = 1; j <= seg; j++) pts.push(V(j));
                  let pos = V(seg), turned = seg * beta;
                  if (seg < n) {
                    const a = Math.min(1, u), [x0, y0] = V(seg), [x1, y1] = V(seg + 1);
                    pos = [x0 + (x1 - x0) * a, y0 + (y1 - y0) * a];
                    pts.push(pos);
                    if (u > 1) turned += beta * Math.min(1, (u - 1) / 0.5);
                  }
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  const head = phi0 + beta / 2 + Math.PI / 2 + turned;
                  const tri = [[16, 0], [-9, 9], [-9, -9]].map(([a, b]) => [plot.X(pos[0]) + a * Math.cos(head) + b * Math.sin(head), plot.Y(pos[1]) - (a * Math.sin(head) - b * Math.cos(head))]);
                  els.push(s('path', { d: tri.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('') + 'Z', class: 'fl-teal', stroke: 'var(--card)', 'stroke-width': 2 }));
                  // the dial: a spiral whose angle is the total turning, one ring per full turn
                  const cx = 2.35, cy = 0.05, h0 = phi0 + beta / 2 + Math.PI / 2;
                  els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: plot.X(0.85) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  const sp = [];
                  for (let i = 0; i <= 160; i++) { const a = (turned * i) / 160, rr = 0.3 + 0.13 * (a / (2 * Math.PI)); sp.push([cx + rr * Math.cos(h0 + a), cy + rr * Math.sin(h0 + a)]); }
                  if (turned > 0.01) els.push(s('path', { d: sp.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
                  const tip = sp[sp.length - 1];
                  els.push(s('line', { x1: plot.X(cx), y1: plot.Y(cy), x2: plot.X(tip[0]), y2: plot.Y(tip[1]), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(s('text', { x: plot.X(cx), y: plot.Y(-1.12), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--teal)', text: `girado ${Math.round((turned * 180) / Math.PI)}°` }));
                  return els;
                },
                readout: (p) => { const [n, k] = [[5, 1], [5, 2], [7, 3], [8, 3]][p.sh]; return `${n} vueltas de ${fix((360 * k) / n, 1)}° = ${360 * k}° en total = **${k} vuelta completa${k > 1 ? 's' : ''}** (la tortuga rodea el ${k === 1 ? "una vez" : k + " veces"} medio)`; },
              },
              after: r`Un polígono simple siempre suma exactamente una vuelta completa, 360°. Una estrella que se cruza a sí misma da vueltas alrededor de su centro más de una vez, por lo que sus vueltas suman 2, 3,… vueltas completas: $5 \times 144° = 720°$. De cualquier manera el total es un número entero de vueltas, porque la tortuga termina mirando hacia donde empezó. Es por eso que una forma de $n$ vueltas iguales se cierra cuando cada vuelta es $360°$, o $720°$, o cualquier número entero de vueltas completas, dividida por $n$.`,
            },
            {
              type: 'numeric',
              title: "Dentro de un octágono",
              prompt: r`¿Cuál es el ángulo interior de un octágono regular (8 lados)?`,
              unit: '°',
              answer: 135,
              wrong: [{ v: 45, why: "Ese es el turno de la tortuga en cada esquina (el ángulo exterior). El ángulo interior es 180° menos eso." }, { v: 1080, why: "Esa es la suma de los ocho ángulos interiores. Dividir por 8." }],
              explain: r`Cada vuelta es $360° \div 8 = 45°$, por lo que cada ángulo interior es $180° - 45° = 135°$. Una señal de alto tiene ocho esquinas de $135°$.`,
            },
            {
              type: 'interactive',
              title: "Una estrella de cinco puntas",
              prompt: r`Con 5 repeticiones, encuentra el giro que dibuja una **estrella de cinco puntas** (y se cierra). ¡Un pentágono no cuenta!`,
              widget: turtleSpec({ n: 5, a: 100, showN: false, goal: (p) => (p.a === 144 ? true : { ok: false, msg: p.a === 72 ? "Eso es un pentágono. Intente girar mucho más bruscamente en cada punto." : "La estrella debe cerrarse después de 5 repeticiones. Pruebe con ángulos mayores a 90°." }), solution: { a: 144 } }),
              explain: r`Un giro de $144°$ dibuja la estrella. Cinco vueltas de $144°$ suman $720°$: la tortuga gira **dos veces** mientras la dibuja. Los caminos cerrados que se cruzan pueden sumar cualquier número entero de vueltas completas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuándo cierra?",
              prompt: r`La tortuga repite **adelante 1, gira a la izquierda 150°** una y otra vez. ¿Después de cuántas repeticiones regresa por primera vez al inicio, mirando hacia donde comenzó?`,
              answer: 12,
              wrong: [{ v: 5, why: "Cinco vueltas de 150° forman 750°, que no es un número entero de vueltas completas." }, { v: 2.4, why: "El número de repeticiones debe ser un número entero: el giro total debe ser múltiplo de 360°." }],
              hint: r`Necesita que $150° \times n$ sea un número entero de vueltas completas: el $n$ más pequeño con $150n$ un múltiplo de $360$.`,
              explain: r`$150n$ debe ser un múltiplo de $360$. Dividiendo el factor común 30: $5n$ debe ser múltiplo de $12$, por lo que el más pequeño es $n = 12$. Luego la tortuga ha dado vueltas completas $1800° = 5$, dibujando una estrella de 12 puntas. Configura el explorador en 12 repeticiones y 150° para verlo.`,
            },
          ],
          recap: [
            "Una tortuga dibuja repitiendo \"adelante, gira\".",
            "Una forma cerrada simple necesita un giro de 360° en total.",
            "N-gon regular: giro 360°/n; las estrellas giran varios círculos completos.",
          ],
        },
      ],
    },
    {
      title: "Decisiones",
      summary: "Programas que reaccionan.",
      lessons: [
        {
          id: 'conditions',
          title: "Si esto, entonces aquello",
          summary: "Condiciones y bucles while",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Un robot con sensores",
              body: r`Hasta ahora, cada programa funcionaba sólo en la red para la que fue escrito. Los programas reales deben hacer frente a situaciones que sus autores nunca vieron. Entonces le damos al robot **sensores**: puede verificar si hay un **camino adelante**, un **camino a la izquierda** o un **camino a la derecha** (no hay pared en esa dirección), y un bloque **si** se ejecuta solo cuando su condición es verdadera:

${codeBlock(['if path left', '  turn left', 'else', '  turn right', 'end'])}

Si hay un camino a la izquierda del robot, gira a la izquierda; **de lo contrario** (de lo contrario) gira a la derecha. Corre exactamente una de las dos ramas.`,
            },
            {
              type: 'interactive',
              title: "Un programa, dos grillas",
              prompt: r`Escribe **un** programa que funcione en **ambas** cuadrículas (use los botones de Cuadrícula para alternar entre ellas). El pasillo sube por un lado y baja por el otro.`,
              widget: { kind: 'robot', worlds: [W_UP, W_DN], palette: ['forward', 'turn left', 'turn right', 'if path left', 'else', 'end'], solution: ['forward', 'forward', 'if path left', 'turn left', 'else', 'turn right', 'end', 'forward', 'forward'], hint: "Avanza dos veces. Luego deje que el robot compruebe qué lado está abierto antes de girar." },
              explain: r`**adelante** ×2; **si el camino es a la izquierda**: **girar a la izquierda**, **de lo contrario**: **girar a la derecha**; luego **adelante** ×2. Un programa con decisiones es **general**: resuelve toda una familia de problemas, no sólo uno.`,
            },
            {
              type: 'numeric',
              title: "¿Qué sucursal corre?",
              body: r`El robot se enfrenta a un cuadrado abierto (sin pared delante).

${codeBlock(['if wall ahead', '  turn right', 'else', '  forward', '  forward', 'end', 'turn left'])}`,
              prompt: "¿Cuántos movimientos hace el robot?",
              answer: 3,
              wrong: [{ v: 4, why: "El **girar a la derecha** está dentro de la rama **if**, que se salta cuando no hay pared." }, { v: 2, why: "El **giro a la izquierda** después del **fin** pasa por cualquier ramal que se haya tomado." }],
              explain: r`No hay pared adelante, por lo que se omite la rama **if** y se ejecuta la rama **else** (dos hacia adelante). Luego **gira a la izquierda**, que viene después de **fin**, corre en cualquier dirección. Total: 3 movimientos.`,
            },
            {
              type: 'explain',
              title: "Mientras bucles",
              body: r`Un bucle **repetido** necesita saber de antemano cuántas veces se ejecutará. Un bucle ** while ** continúa mientras su condición sea verdadera, comprobando antes de cada ejecución de su cuerpo:

${codeBlock(['while not at flag', '  forward', 'end'])}

Esto camina por un corredor de *cualquier* longitud. Pero cuidado: si el cuerpo nunca hace que la condición sea falsa (por ejemplo, el robot sólo gira y nunca se mueve), el bucle se ejecuta para siempre. Se trata de un **bucle infinito**, uno de los errores de programación más famosos de todos.`,
            },
            {
              type: 'interactive',
              title: "Cualquier longitud de corredor",
              prompt: r`Escribe un programa de **como máximo 3 líneas** que lleve al robot a la bandera en ambas cuadrículas.`,
              widget: { kind: 'robot', worlds: [W_HALL5, W_HALL3], palette: ['forward', 'repeat', 'while not at flag', 'end'], maxLines: 3, solution: ['while not at flag', 'forward', 'end'], hint: "Un bucle repetido necesita un conteo fijo, pero los corredores tienen diferentes longitudes." },
              explain: r`**mientras no esté en la bandera**: **adelante**. Las mismas tres líneas funcionan para un corredor de 5, 3 o 3 millones de longitud. El bucle decide por sí mismo cuándo detenerse.`,
            },
            {
              type: 'interactive',
              title: "Sigue el camino",
              prompt: r`Este programa sigue un camino sinuoso, pero sólo si cada curva gira **a la izquierda**. Cámbielo para que funcione en ambas rejillas. (Toca una línea para elegir dónde van los nuevos comandos).`,
              widget: { kind: 'robot', worlds: [W_WIND1, W_WIND2], palette: ['forward', 'turn left', 'turn right', 'if path left', 'else', 'end'], program: ['while not at flag', 'if path ahead', 'forward', 'else', 'turn left', 'end', 'end'], solution: FOLLOW, hint: "Reemplace el simple \"girar a la izquierda\" con una decisión: gire a la izquierda si hay un camino a la izquierda; de lo contrario, gire a la derecha." },
              explain: r`Dentro de **else**, reemplaza **girar a la izquierda** con **si el camino es a la izquierda**: **girar a la izquierda**, **else**: **girar a la derecha**, **fin**. Ahora, en cada curva, el robot mira antes de girar. Los bloques dentro de bloques, como bucles dentro de bucles, son la forma en que los programas cortos manejan situaciones complicadas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una bifurcación en el camino",
              body: r`El programa de seguimiento de caminos que acabas de crear llega a un cruce con forma de **T**: el camino adelante está bloqueado y hay caminos tanto a la izquierda como a la derecha.

${codeBlock(FOLLOW.map((l, i) => '  '.repeat([0, 1, 2, 1, 2, 3, 2, 3, 2, 1, 0][i]) + l))}`,
              prompt: "¿Qué hace el robot?",
              choices: [
                { t: "Gira a la izquierda y sigue", ok: true },
                { t: "Gira a la derecha y continúa.", why: "Primero verifica **ruta izquierda**, y eso es cierto, por lo que la rama **else** nunca se ejecuta." },
                { t: "Se detiene, porque se abren dos caminos.", why: "Nada en el programa lo detiene. Siempre toma la primera rama cuya condición sea verdadera." },
                { t: "Se atasca girando en el acto", why: "Después de girar a la izquierda tiene un camino por delante, por lo que la próxima vez avanza." },
              ],
              explain: r`El **if** comprueba primero el "camino a la izquierda". Como hay uno, el robot gira a la izquierda y la próxima vez que recorre el circuito avanza. El programa ni siquiera parece correcto. El **orden** de las comprobaciones decide qué sucede cuando varias condiciones son verdaderas, que es exactamente la idea detrás de la regla para resolver laberintos en la siguiente lección.`,
            },
          ],
          recap: [
            "Un bloque if se ejecuta sólo cuando su condición es verdadera; else cubre el otro caso.",
            "Un bucle while se repite hasta que su condición se vuelve falsa.",
            "Un bucle cuya condición nunca cambia se ejecuta para siempre.",
          ],
        },
        {
          id: 'mazes',
          title: "Escapar de laberintos",
          summary: "La regla del seguidor de pared",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una mano en la pared",
              body: r`Un viejo truco para escapar de un laberinto: pon tu mano izquierda en la pared y sigue caminando sin soltarte nunca. Seguirás cada giro, hurgarás en cada callejón sin salida y volverás a salir, y finalmente llegarás a la salida.

Como programa, la regla del robot en cada cuadrado es:
1. Si hay un camino a la **izquierda**, gira a la izquierda y da un paso adelante.
2. De lo contrario, si hay un camino **por delante**, da un paso adelante.
3. De lo contrario, gire a la derecha (y vuelva a intentarlo).

La regla 1 mantiene la "mano izquierda" del robot en la pared: abraza cada giro a la izquierda.`,
            },
            {
              type: 'interactive',
              title: "El robot giratorio",
              prompt: r`Este programa intenta la regla de la mano izquierda, pero el robot simplemente gira en el lugar. Arréglalo para que escape de ambos laberintos.`,
              widget: { kind: 'robot', worlds: [W_MAZE1, W_MAZE2], palette: ['forward', 'turn left', 'turn right', 'if path left', 'if path ahead', 'else', 'end', 'while not at flag'], program: ['while not at flag', 'if path left', 'turn left', 'else', 'if path ahead', 'forward', 'else', 'turn right', 'end', 'end', 'end'], solution: LEFT_HAND, speed: 160, hint: "Después de girar a la izquierda, ¿qué debe hacer el robot antes de volver a comprobarlo? De lo contrario, su izquierda es el camino por el que acaba de llegar." },
              explain: r`Añade **adelante** justo después de **girar a la izquierda** (dentro de la misma rama). Sin él, después de girar a la izquierda, el robot vuelve a comprobar su izquierda, que ahora es por donde vino, encuentra un camino, gira de nuevo y gira para siempre. La regla 1 es "girar a la izquierda **y dar un paso**", y el programa tiene que decir ambas cosas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una isla en el medio",
              body: r`Aquí la bandera se encuentra en una habitación en el medio, y las paredes alrededor de esa habitación no están unidas a las paredes exteriores. Ejecute la regla de la mano izquierda y observe.`,
              widget: { kind: 'robot', world: W_ISLAND, readonly: true, program: LEFT_HAND, speed: 120 },
              after: r`El robot da vueltas por el exterior indefinidamente, manteniendo su mano en una pared que nunca conduce a la habitación, y el programa lo detiene después de 200 movimientos. El seguidor de pared solo está garantizado para funcionar cuando cada pared está conectada al exterior (un laberinto "simplemente conectado", sin bucles).`,
            },
            {
              type: 'mcq',
              title: "¿Por qué fracasó?",
              prompt: "¿Por qué el seguidor del muro nunca llega a la bandera en el laberinto de la isla?",
              choices: [
                { t: "La pared que sigue forma un circuito cerrado que nunca toca la habitación de la bandera.", ok: true },
                { t: "El laberinto es demasiado grande para el programa.", why: "El tamaño no importa: el robot seguiría una pared conectada de cualquier longitud hasta su final." },
                { t: "Debería haber usado su mano derecha en su lugar.", why: "Siguiendo la pared derecha desde el principio, circula el mismo bucle exterior al revés." },
                { t: "El programa tiene un error de programación", why: "El programa sigue su regla perfectamente. La regla en sí simplemente no se adapta a este tipo de laberinto." },
              ],
              explain: r`Un seguidor de pared traza la pared en la que comienza. Si esa pared es un circuito cerrado, el robot la rodea para siempre. Los programas correctos aún pueden fallar cuando sus **suposiciones** (aquí, "todas las paredes se conectan con el exterior") no se cumplen. Algoritmos de laberintos más inteligentes, que marcan dónde han estado, resuelven cualquier laberinto.`,
            },
            {
              type: 'interactive',
              title: "Batería baja",
              prompt: r`La batería de este robot permite sólo **25 movimientos**. La regla de la mano izquierda se adentra en un largo callejón sin salida y se agota. Cambia el programa para que el robot llegue a la bandera a tiempo.`,
              widget: { kind: 'robot', world: W_LONG, battery: 25, palette: ['forward', 'turn left', 'turn right', 'if path left', 'if path right', 'if path ahead', 'else', 'end', 'while not at flag'], program: LEFT_HAND, solution: RIGHT_HAND, speed: 160, hint: "Intenta mantener la otra mano en la pared: cambie cada izquierda por una derecha (y cada derecha por una izquierda)." },
              explain: r`La **regla de la mano derecha** (intercambiar izquierda y derecha en todo momento) alcanza esta bandera en 17 movimientos; la regla de la izquierda necesita 47. Ambos siempre funcionan en un laberinto simplemente conectado, pero cuál es más rápido depende del laberinto. No hay almuerzo gratis: una simple regla no permite saber cuál es el camino más corto.`,
            },
            {
              type: 'mcq',
              title: "Cada cuadrado, dos veces como máximo",
              prompt: r`En un laberinto sin bucles, un seguidor de pared camina a lo largo de cada corredor como máximo dos veces (una vez en cada sentido). ¿Qué garantiza eso?`,
              choices: [
                { t: "Siempre termina, aunque puede explorar primero la mayor parte del laberinto.", ok: true },
                { t: "Siempre toma el camino más corto.", why: "Puede explorar cada callejón sin salida antes de encontrar la salida, como lo demostró el laberinto de batería baja." },
                { t: "Nunca visita un callejón sin salida", why: "Se mete en todos los callejones sin salida que encuentra, luego da media vuelta y vuelve a salir." },
              ],
              explain: r`Recorrer cada corredor como máximo dos veces significa que el recorrido total es como máximo el doble de la longitud de todos los corredores, por lo que el robot no puede deambular para siempre. Pero no es el camino más corto. Encontrar rutas más cortas requiere una idea diferente: explorar hacia afuera desde el principio, primero los cuadrados más cercanos (**búsqueda primero en amplitud**), que encontrará en el curso de Algoritmos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El costo de los callejones sin salida",
              prompt: r`Un robot que sigue paredes camina por un pasillo recto que tiene **3 pasillos laterales sin salida**, cada uno de 4 cuadrados de largo, todos a su izquierda. ¿Cuántos **movimientos adicionales hacia adelante** cuestan los callejones sin salida, en comparación con caminar directamente por el pasillo?`,
              answer: 24,
              wrong: [{ v: 12, why: "El robot entra en cada callejón sin salida y luego vuelve a salir." }, { v: 8, why: "Ese es el costo de un callejón sin salida (4 entradas, 4 salidas). Hay tres." }],
              explain: r`Cada callejón sin salida cuesta 4 casillas de entrada y 4 de atrás: 8 de adelante (más turnos). Tres de ellos: **24** delanteros extra. Un seguidor de pared paga por cada callejón sin salida en su lado del laberinto, razón por la cual la elección de la mano puede ser tan importante.`,
            },
          ],
          recap: [
            "La regla de la mano izquierda: gira a la izquierda y da un paso si puedes; si no, avanza, o gira a la derecha.",
            "Siempre escapa de un laberinto cuyas paredes conectan todas con el exterior.",
            "Qué mano es más rápida depende del laberinto.",
          ],
        },
      ],
    },
    {
      title: "Memoria",
      summary: "Variables, bucles que cuentan y funciones.",
      lessons: [
        {
          id: 'variables',
          title: "Cajas con Nombres",
          summary: "Variables y asignación",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: 'Variables',
              body: r`Los programas necesitan recordar cosas. Una **variable** es un cuadro con nombre que contiene un valor. La línea ${c('x = 5')} significa "ponga 5 en el cuadro llamado x". Es una **instrucción**, no una ecuación.

Siga este programa y observe las cajas.`,
              widget: {
                kind: 'trace',
                lines: ['x = 5', 'y = x + 2', 'x = x * 3', 'print(x, y)'],
                run: function* () {
                  let x = 5;
                  yield { line: 0, vars: { x } };
                  const y = x + 2;
                  yield { line: 1, vars: { x, y } };
                  x = x * 3;
                  yield { line: 2, vars: { x, y } };
                  yield { line: 3, vars: { x, y }, out: `${x} ${y}` };
                },
              },
              after: r`${c('x = x * 3')} no tendría sentido como ecuación, pero como instrucción está clara: calcula el lado derecho usando el valor *actual* (5 × 3 = 15), luego escribe la respuesta en el cuadro. Observa que **y permanece 7**: se calculó a partir de x una vez y no sigue a x cuando x cambia más adelante. (El símbolo ${c('*')} significa multiplicar).`,
            },
            {
              type: 'numeric',
              title: "Una copia, no un enlace.",
              body: r`${codeBlock(['a = 3', 'b = a', 'a = 10', 'print(b)'])}`,
              prompt: "¿Qué imprime este programa?",
              answer: 3,
              wrong: [{ v: 10, why: "`b = a` copia el valor 3 en b en ese momento. Cambiar un más tarde no toca b." }],
              explain: r`La línea 2 copia el **valor actual** de a, 3, en b. Luego, la línea 3 cambia a, pero b mantiene su 3. Las variables contienen valores, no fórmulas: si desea que b siga a a, debe actualizarla nuevamente.`,
            },
            {
              type: 'mcq',
              title: "Intercambiando dos cajas",
              body: r`Las variables a y b contienen 1 y 2. Queremos intercambiarlas, de modo que a contenga 2 y b contenga 1.`,
              prompt: "¿Qué programa funciona?",
              choices: [
                { t: r`${c('t = a')}, luego ${c('a = b')}, luego ${c('b = t')}`, ok: true },
                { t: r`${c('a = b')}, luego ${c('b = a')}`, why: "Después de `a = b`, ambas casillas contienen 2 y el 1 original se pierde para siempre. Luego `b = a` copia 2 nuevamente." },
                { t: r`${c('b = a')}, luego ${c('a = b')}`, why: "Ahora ambos terminan reteniendo 1: la primera línea destruye el 2 antes de que pueda guardarse." },
              ],
              explain: r`Sobrescribir un cuadro destruye lo que había en él, por lo que primero guarda una copia en un cuadro temporal ${c('t')}. Es como intercambiar las bebidas en dos vasos: necesitas un tercer vaso.`,
            },
            {
              type: 'interactive',
              title: "Trabajar al revés",
              prompt: r`Elige el valor inicial ${c('n')} para que el programa imprima **20**. Revíselo para comprobarlo.`,
              widget: {
                kind: 'trace',
                lines: ['x = n', 'x = x * 2', 'x = x + 4', 'print(x)'],
                params: { n: { min: 0, max: 20, step: 1, value: 3, label: 'n', color: 'violet' } },
                run: function* (p) {
                  let x = p.n;
                  yield { line: 0, vars: { n: p.n, x } };
                  x = x * 2;
                  yield { line: 1, vars: { n: p.n, x } };
                  x = x + 4;
                  yield { line: 2, vars: { n: p.n, x } };
                  yield { line: 3, vars: { n: p.n, x }, out: x };
                },
                goal: (p) => p.n * 2 + 4 === 20,
                solution: { n: 8 },
                hint: "Deshaz los pasos desde abajo: antes de sumar 4, x debía haber sido 16.",
              },
              explain: r`Deshaga cada línea al revés: antes de "+ 4" el valor era $20 - 4 = 16$, y antes de "× 2" era $16 \div 2 = 8$. Entonces ${c('n = 8')}. Ejecutar un programa al revés en tu cabeza es un poderoso truco de depuración.`,
            },
            {
              type: 'numeric',
              title: "Cuadrando una y otra vez",
              body: r`${codeBlock(['x = 2', 'x = x * x', 'x = x * x', 'x = x * x', 'print(x)'])}`,
              prompt: "¿Qué imprime esto?",
              answer: 256,
              wrong: [{ v: 16, why: "Eso es después de dos cuadraturas. Hay tres." }, { v: 8, why: "Cada línea eleva al cuadrado el valor actual: 2 → 4 → 16 → …" }, { v: 64, why: "Cada línea multiplica x por sí misma, no por 2: 2 → 4 → 16 → 256." }],
              explain: r`$2 \to 4 \to 16 \to 256$. Cada línea eleva al cuadrado el valor actual, por lo que después de tres líneas $x = 2^8 = 256$. La cuadratura repetida crece ferozmente rápido, y es el truco que usan las computadoras para calcular enormes potencias rápidamente (la criptografía depende de ello).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un cambio sin caja de repuesto.",
              body: r`${codeBlock(['a = 7', 'b = 3', 'a = a + b', 'b = a - b', 'a = a - b', 'print(a, b)'])}`,
              prompt: r`¿Qué valor tiene **a** al final?`,
              answer: 3,
              wrong: [{ v: 7, why: "Trázalo con atención: después de la línea 3, a = 10; después de la línea 4, b = 10 − 3 = 7; después de la línea 5, a = 10 − 7." }, { v: 10, why: "Esa es una línea posterior a la 3. Dos líneas más cambian las cosas." }, { v: 4, why: "La línea 5 usa la nueva b (7), no la 3 original." }],
              explain: r`Línea 3: $a = 10$. Línea 4: $b = 10 - 3 = 7$. Línea 5: $a = 10 - 7 = 3$. Entonces el programa imprime $3\ 7$: ¡los valores se intercambiaron sin un tercer cuadro! El truco funciona porque a contiene brevemente la **suma**, de la cual se puede recuperar cualquiera de los originales.`,
            },
          ],
          recap: [
            "Una variable es un cuadro con nombre; “x = …” le pone un valor.",
            "Primero se resuelve el lado derecho, utilizando los valores actuales.",
            "Asignar copias de un valor; sobrescribir destruye el anterior.",
          ],
        },
        {
          id: 'counting',
          title: "Bucles con memoria",
          summary: "Contadores, totales y off-by-one",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Totales acumulados",
              body: r`Combina un bucle con una variable y podrás sumar cosas. Aquí ${c('for i in range(1, n + 1)')} ejecuta su cuerpo una vez por cada valor $i = 1, 2, \dots, n$. Revíselo y pruebe diferentes valores de $n$.`,
              widget: {
                kind: 'trace',
                lines: ['total = 0', 'for i in range(1, n + 1):', '    total = total + i', 'print(total)'],
                vars: ['n', 'i', 'total'],
                params: { n: { min: 1, max: 10, step: 1, value: 5, label: 'n', color: 'violet' } },
                run: function* (p) {
                  let total = 0;
                  yield { line: 0, vars: { n: p.n, total } };
                  for (let i = 1; i <= p.n; i++) {
                    yield { line: 1, vars: { n: p.n, i, total } };
                    total += i;
                    yield { line: 2, vars: { n: p.n, i, total } };
                  }
                  yield { line: 3, vars: { n: p.n, total }, out: total };
                },
              },
              after: r`La variable ${c('total')} es un **acumulador**: comienza en 0 y el bucle sigue sumando. Para $n = 5$ imprime $1 + 2 + 3 + 4 + 5 = 15$. La línea sangrada es el cuerpo del bucle y se ejecuta una vez por valor de ${c('i')}.`,
            },
            {
              type: 'numeric',
              title: "Agregando cuadrados",
              body: r`${codeBlock(['total = 0', 'for i in range(1, 5):', '    total = total + i * i', 'print(total)'])}`,
              prompt: r`¿Qué imprime esto? (Cuidado: ${c('range(1, 5)')} da $1, 2, 3, 4$; se detiene **antes** 5.)`,
              answer: 30,
              wrong: [{ v: 55, why: "Eso incluye 5² = 25. El rango se detiene antes de 5." }, { v: 10, why: "Eso suma 1 + 2 + 3 + 4. El cuerpo suma i × i, los cuadrados." }],
              explain: r`$1 + 4 + 9 + 16 = 30$. En Python, ${c('range(a, b)')} comienza en $a$ y se detiene justo **antes** de $b$. Olvidar eso produce un error de uno en uno.`,
            },
            {
              type: 'interactive',
              title: "Llegando a 55",
              prompt: r`Configura $n$ para que el programa imprima **55**.`,
              widget: {
                kind: 'trace',
                lines: ['total = 0', 'for i in range(1, n + 1):', '    total = total + i', 'print(total)'],
                vars: ['n', 'i', 'total'],
                params: { n: { min: 1, max: 15, step: 1, value: 4, label: 'n', color: 'violet' } },
                speed: 200,
                run: function* (p) {
                  let total = 0;
                  yield { line: 0, vars: { n: p.n, total } };
                  for (let i = 1; i <= p.n; i++) {
                    yield { line: 1, vars: { n: p.n, i, total } };
                    total += i;
                    yield { line: 2, vars: { n: p.n, i, total } };
                  }
                  yield { line: 3, vars: { n: p.n, total }, out: total };
                },
                goal: (p) => (p.n * (p.n + 1)) / 2 === 55,
                solution: { n: 10 },
                hint: "El programa suma 1 + 2 +… + n. Continúe hasta que el total sea 55.",
              },
              explain: r`$1 + 2 + \dots + 10 = 55$. Hay un atajo: $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$ y $\dfrac{10 \times 11}{2} = 55$. Un buen programador a menudo reemplaza un bucle con una fórmula, pero es más fácil ejecutar correctamente el bucle primero.`,
            },
            {
              type: 'explain',
              title: "Postes de cerca",
              body: r`¿Cuántos postes necesita una valla de 10 metros, con un poste cada metro? No 10 sino **11**: uno en cada extremo. Contar los espacios y contar las publicaciones difieren en uno, y mezclarlos es el **error de uno en uno**, probablemente el error de programación más común en toda la programación.

En el código, se esconde en los límites del bucle: ¿el bucle se ejecuta mientras $i < 10$ o mientras $i \le 10$? ¿El conteo comienza en 0 o en 1? Cuando escribas un bucle, prueba manualmente los casos más pequeños: ¿qué sucede con $n = 0$ y $n = 1$?`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas veces?",
              prompt: r`¿Cuántas veces funciona el cuerpo del ${c('for i in range(3, 12):')}?`,
              answer: 9,
              wrong: [{ v: 10, why: "El rango incluye 3 pero se detiene antes de 12: son 12 − 3 valores." }, { v: 8, why: "Cuéntalos: 3, 4, 5, 6, 7, 8, 9, 10, 11." }],
              explain: r`${c('range(3, 12)')} es $3, 4, \dots, 11$: esos son los valores de $12 - 3 = 9$. Python eligió "detenerse antes del final" para que ${c('range(a, b)')} siempre tenga exactamente valores $b - a$, lo que ayuda a evitar errores de valla.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El más grande hasta ahora",
              body: r`Los bucles pueden funcionar a través de una **lista** de valores. Para encontrar el más grande, mantenga el más grande visto hasta ahora en una variable y actualícelo cada vez que aparezca algo más grande.`,
              widget: {
                kind: 'trace',
                lines: ['scores = [4, 9, 2, 9, 7, 12, 5]', 'best = scores[0]', 'for x in scores:', '    if x > best:', '        best = x', 'print(best)'],
                vars: ['x', 'best'],
                speed: 360,
                run: function* () {
                  const scores = [4, 9, 2, 9, 7, 12, 5];
                  yield { line: 0, vars: {} };
                  let best = scores[0];
                  yield { line: 1, vars: { best } };
                  for (const x of scores) {
                    yield { line: 2, vars: { x, best } };
                    yield { line: 3, vars: { x, best } };
                    if (x > best) { best = x; yield { line: 4, vars: { x, best } }; }
                  }
                  yield { line: 5, vars: { best }, out: best };
                },
              },
              after: r`${c('scores[0]')} es el primer elemento (los programadores cuentan desde 0). La comparación se ejecuta para cada elemento, pero ${c('best')} cambia sólo dos veces: a las 9 y a las 12. El segundo 9 no cuenta, porque $9 > 9$ es falso. Este patrón "mejor hasta ahora" encuentra un máximo en una sola pasada por la lista.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contando múltiplos",
              body: r`${codeBlock(['count = 0', 'for i in range(1, 101):', '    if i % 3 == 0:', '        count = count + 1', 'print(count)'])}

El símbolo ${c('%')} da el resto después de la división, por lo que ${c('i % 3 == 0')} es verdadero cuando $i$ es múltiplo de 3.`,
              prompt: "¿Qué imprime este programa?",
              answer: 33,
              wrong: [{ v: 34, why: "¿Está incluido 0? El rango comienza en 1, y los múltiplos de 3 del 3 al 99 son 99 ÷ 3." }, { v: 100, why: "El recuento aumenta sólo cuando la condición if es verdadera." }, { v: 33.33, tol: 0.01, why: "No puedes contar un tercio de un número: cuenta los múltiplos enteros 3, 6,…, 99." }],
              explain: r`El rango va de 1 a 100, y los múltiplos de 3 entre ellos son $3, 6, \dots, 99$: hay $99 \div 3 = 33$ de ellos. Un **contador** es un acumulador que suma 1 cada vez que sucede algo, aquí combinado con un **if** dentro de un bucle.`,
            },
          ],
          recap: [
            "Un acumulador comienza en 0 y un bucle continúa sumándose.",
            "rango(a, b) va desde a hasta b − 1: b − a valores.",
            "Los errores uno por uno (poste de valla) se ocultan en los límites del bucle; probar casos pequeños.",
          ],
        },
        {
          id: 'functions',
          title: "Funciones",
          summary: "Nómbralo una vez, úsalo en todas partes",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Hacer tus propias instrucciones",
              body: r`Una **función** es un fragmento de código con nombre que puedes usar una y otra vez. Lo defines una vez con ${c('def')}, luego lo **llamas** por su nombre, dándole entradas (**argumentos**). Puede devolver un resultado con ${c('return')}:

${codeBlock(['def double(x):', '    return 2 * x', '', 'print(double(5))      # prints 10', 'print(double(double(3)))   # prints 12'])}

Dentro de la función, ${c('x')} es un cuadro nuevo que contiene cualquier valor que se haya pasado. Las funciones le permiten crear grandes programas a partir de piezas pequeñas, probadas y bien nombradas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Viendo una llamada",
              body: r`Recorra un programa que llama a una función dos veces. Observa cómo el programa ingresa a la función, calcula y regresa con la respuesta.`,
              widget: {
                kind: 'trace',
                lines: ['def area(w, h):', '    return w * h', '', 'a = area(3, 4)', 'b = area(a, 2)', 'print(a + b)'],
                vars: ['w', 'h', 'a', 'b'],
                run: function* () {
                  yield { line: 0, vars: {} };
                  yield { line: 3, vars: {} };
                  yield { line: 1, vars: { w: 3, h: 4 } };
                  const a = 12;
                  yield { line: 3, vars: { a } };
                  yield { line: 4, vars: { a } };
                  yield { line: 1, vars: { w: a, h: 2, a } };
                  const b = 24;
                  yield { line: 4, vars: { a, b } };
                  yield { line: 5, vars: { a, b }, out: a + b };
                },
              },
              after: r`Definir la función (línea 1) no la ejecuta; simplemente le enseña a la computadora una nueva palabra. Cada llamada llena ${c('w')} y ${c('h')} con nuevos valores, ejecuta el cuerpo y reemplaza la llamada con el valor devuelto: ${c('area(3, 4)')} se convierte en 12 y ${c('area(12, 2)')} se convierte en 24.`,
            },
            {
              type: 'numeric',
              title: "Una función de una función",
              body: r`${codeBlock(['def f(x):', '    return x * x + 1', '', 'print(f(f(2)))'])}`,
              prompt: "¿Qué imprime esto?",
              answer: 26,
              wrong: [{ v: 5, why: "Eso es f(2). Luego se aplica la f exterior a ese resultado." }, { v: 17, why: "Trabaja de adentro hacia afuera: f(2) = 5, y luego f(5) = 5 × 5 + 1." }],
              explain: r`Primero el interior: $f(2) = 2 \times 2 + 1 = 5$. Entonces $f(5) = 5 \times 5 + 1 = 26$. Las llamadas se anidan como corchetes en aritmética: la más interna se resuelve primero.`,
            },
            {
              type: 'interactive',
              title: "Una flor de cuadrados",
              prompt: r`Una función tortuga dibuja un cuadrado. El programa lo llama repetidamente, girando un poco entre cuadrados:

${codeBlock(['def square():', '    repeat 4 times: forward 1, turn left 90', '', 'repeat 12 times:', '    square()', '    turn left T degrees'])}

Elige $T$ para que los 12 cuadrados se extiendan uniformemente por todos lados y la flor se cierre.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -2.6, ymax: 2.6, grid: false, axes: false, maxWidth: 460, clipExtra: true,
                params: { t: { min: 0, max: 60, step: 1, value: 10, label: '$T$', color: 'coral', format: (v) => `${v}°` } },
                extra: (ctx) => turtleDraw(ctx, turtlePts(0, 0, { copies: 12, spin: ctx.p.t, poly: [4, 90] }), 12 * ctx.p.t),
                readout: (p) => `12 vueltas de ${p.t}° = **${12 * p.t}°** en total`,
                goal: (p) => p.t === 30,
                solution: { t: 30 },
                hint: "Las 12 vueltas adicionales deberían sumar un círculo completo.",
              },
              explain: r`$360° \div 12 = 30°$. La función oculta los detalles de dibujar un cuadrado, por lo que el programa principal puede hablar de la idea más amplia: "dibujar un cuadrado, girar, repetir". Eso es **abstracción**, la razón principal por la que existen las funciones.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué molestarse?",
              prompt: "Un programa dibuja 50 cuadrados, cada uno con 4 líneas de código. ¿Por qué una función square() es mejor que copiar esas 4 líneas 50 veces?",
              choices: [
                { t: "Una corrección o cambio realizado una vez en la función se aplica a los 50 cuadrados.", ok: true },
                { t: "La computadora ejecuta funciones más rápido que el código copiado", why: "La velocidad es más o menos la misma (llamar a una función incluso cuesta un poquito). La ganancia es para las personas que escriben y leen el código." },
                { t: "El código copiado no está permitido en la mayoría de los idiomas.", why: "Está permitido; es simplemente una mala idea. Cada copia es otro lugar donde esconderse un error de programación." },
              ],
              explain: r`Con 50 copias, un error de programación debe repararse 50 veces y la falta de una copia crea un nuevo error de programación. Con una función, hay una copia para probar y arreglar. Los programadores llaman a esto **SECO**: No te repitas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una función que se llama a sí misma.",
              body: r`Una función puede llamarse **a sí misma** en un problema menor. El factorial $n! = n \times (n - 1) \times \dots \times 1$ se puede definir así: $n! = n \times (n - 1)!$, deteniéndose en $1! = 1$. Pase y observe cómo las llamadas pasan a ${c('fact(1)')}, luego relájese mientras cada una devuelve su respuesta.`,
              widget: {
                kind: 'trace',
                lines: ['def fact(n):', '    if n <= 1:', '        return 1', '    return n * fact(n - 1)', '', 'print(fact(4))'],
                vars: ['running', 'n', 'returns'],
                speed: 520,
                run: function* () {
                  const call = (k) => ({ raw: `fact(${k})` });
                  yield { line: 0, vars: {} };
                  yield { line: 5, vars: { running: call(4) } };
                  for (let n = 4; n >= 1; n--) {
                    yield { line: 1, vars: { running: call(n), n } };
                    if (n <= 1) { yield { line: 2, vars: { running: call(1), n, returns: 1 } }; break; }
                    yield { line: 3, vars: { running: call(n), n } };
                  }
                  let v = 1;
                  for (let n = 2; n <= 4; n++) { v *= n; yield { line: 3, vars: { running: call(n), n, returns: v } }; }
                  yield { line: 5, vars: { returns: 24 }, out: 24 };
                },
              },
              after: r`Cada llamada espera la siguiente, más pequeña: ${c('fact(4)')} necesita ${c('fact(3)')}, que necesita ${c('fact(2)')}, hasta ${c('fact(1)')}, que simplemente devuelve 1. Luego, las multiplicaciones en espera terminan: $4 \times 3 \times 2 \times 1 = 24$. Esto es **recursión**; el curso Recursión y recurrencias lo explora en profundidad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una suma recursiva",
              body: r`${codeBlock(['def s(n):', '    if n == 0:', '        return 0', '    return n + s(n - 1)', '', 'print(s(6))'])}`,
              prompt: "¿Qué imprime esto?",
              answer: 21,
              wrong: [{ v: 15, why: "Eso es s(5). s(6) agrega 6 más." }, { v: 720, why: "¡Serían 6! (multiplicando). Esta función agrega." }, { v: 6, why: "s(6) es 6 + s(5), y s(5) no es cero: sigue relajándote." }],
              explain: r`$s(6) = 6 + s(5) = 6 + 5 + s(4) = \dots = 6 + 5 + 4 + 3 + 2 + 1 + 0 = 21$. Es el total acumulado de la lección anterior, escrito de forma recursiva. El **caso base** $s(0) = 0$ detiene la cadena; sin él, la función se llamaría a sí misma para siempre.`,
            },
          ],
          recap: [
            "Una función es un fragmento de código reutilizable y con nombre; def lo define, la llamada lo ejecuta.",
            "Los argumentos llenan las variables de la función; devolver devuelve un valor.",
            "Las funciones evitan la repetición; Las funciones recursivas se llaman a sí mismas en casos más pequeños.",
          ],
        },
      ],
    },
  ],
};
