import { fix } from '../lib/svg.js';
import { label, box, seg, dot, pointer, poly, ground, curve } from '../lib/draw.js';

const r = String.raw;
const G = 9.8;
const fmt1 = (v) => (Math.round(v * 100) / 100).toString();

// braking car: starts at 6 m/s, decelerates with a < 0 until it stops
const V0 = 6;
const brakeX = (t, p) => {
  const ts = V0 / -p.a;
  return t < ts ? V0 * t + 0.5 * p.a * t * t : (V0 * V0) / (2 * -p.a);
};


// stopping: 0.7 s reaction at constant speed, then braking at 7 m/s²
const RT = 0.7, DEC = 7;
const stopX = (t, p) => (t < RT ? p.v * t : t < RT + p.v / DEC ? p.v * RT + p.v * (t - RT) - 0.5 * DEC * (t - RT) ** 2 : p.v * RT + (p.v * p.v) / (2 * DEC));
const stopV = (t, p) => (t < RT ? p.v : Math.max(0, p.v - DEC * (t - RT)));
const stopD = (v) => v * RT + (v * v) / (2 * DEC);
const D2R = Math.PI / 180;

// the monkey hangs 20 m away and 10 m up; the dart is aimed straight at it and the monkey lets go the moment the dart fires
const MONKEY_V = [30, 22, 17];
const monkeyRound = (t) => {
  const D = Math.hypot(20, 10);
  let s = t;
  for (let k = 0; k < 3; k++) { const hit = D / MONKEY_V[k], len = hit + 1.6; if (s < len) return { k, v: MONKEY_V[k], hit, tau: Math.min(s, hit) }; s -= len; }
  return { k: 2, v: MONKEY_V[2], hit: D / MONKEY_V[2], tau: D / MONKEY_V[2] };
};

export default {
  id: 'motion',
  subject: 'physics',
  title: "Movimiento",
  level: "Básico",
  cover: 'motion',
  tagline: "Lee gráficas de movimiento y calcula cuándo se encuentran dos móviles, cuánto dura una caída y qué distancia hace falta para frenar.",
  description: r`Sigue la posición de un móvil con fotografías y gráficas. Pasa de una pendiente a una velocidad y de un área a un desplazamiento. Después combina movimientos en un mismo eje para resolver encuentros, persecuciones con salida tardía y caídas libres.`,
  prereq: "Resolución de ecuaciones",
  chapters: [
    {
      title: "Describiendo el movimiento",
      summary: "Dónde está, a qué velocidad y cómo cambia.",
      lessons: [
        {
          id: 'position',
          title: "¿Dónde está?",
          summary: "Posición, distancia y desplazamiento.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Distancia versus desplazamiento",
              body: r`Los físicos rastrean la posición con una recta numérica: eligen un origen ($x = 0$) y una dirección positiva.

- **Distancia** es la cantidad de terreno que cubres. Nunca es negativo.
- **Desplazamiento** es el cambio de posición, final menos inicial:
$$\Delta x = x_\text{final} - x_\text{inicial}$$

El desplazamiento tiene un **signo** que te indica la dirección. Un juguete que rueda de $x = 1$ m a $x = 6$ m tiene $\Delta x = 6 - 1 = +5$ m. Si luego retrocede a $x = 1$, su desplazamiento durante todo el viaje es $1 - 1 = 0$, aunque cubrió 10 m de distancia.

::: key
La distancia pregunta "¿qué tan lejos viajaste?" El desplazamiento pregunta "¿qué tan lejos estás de donde empezaste y en qué dirección?"
:::`,
            },
            {
              type: 'numeric',
              title: "Una pelota en una pista",
              body: r`Pulsa **Jugar** y mira la pelota. Los números en la pista son posiciones en metros.`,
              widget: {
                kind: 'track', object: "Bola", xmin: -4, xmax: 6, T: 4, tickStep: 1, strobe: 0,
                x: (t) => (t < 1.5 ? 2 * t : 3 - 2 * (t - 1.5)),
                v: (t) => (t < 1.5 ? 2 : -2),
                flags: [{ x: 0, label: "Empezar", color: 'teal' }],
              },
              prompt: "¿Qué distancia total recorrió la pelota?",
              unit: 'm',
              answer: 8,
              wrong: [
                { v: 2, why: "Así de lejos llegó desde el principio. Pero recorrió 3 m en una dirección y luego 5 m hacia atrás, cubriendo más terreno que eso." },
                { v: -2, why: "Allí acabó, a -2 m. La pregunta es cuánto terreno cubrió." },
                { v: 5, why: "También giró 3 m a la derecha antes de dar la vuelta." },
              ],
              explain: r`La pelota rodó 3 m hacia la derecha (hasta $x = 3$), luego 5 m hacia la izquierda (hasta $x = -2$). La distancia total es $3 + 5 = 8$ m.`,
            },
            {
              type: 'mcq',
              title: "¿Pero dónde terminó?",
              prompt: "Comparado con el lugar donde empezó, ¿dónde terminó la pelota?",
              choices: [
                { t: "2 m a la izquierda del inicio", ok: true },
                { t: "2 m a la derecha de la salida", why: "Fue 3 m a la derecha pero luego 5 m a la izquierda, por lo que terminó en el lado izquierdo de la salida." },
                { t: "8 m a la izquierda de la salida", why: "8 m es el terreno total cubierto. Parte de ese viaje lo pasé yendo bien." },
                { t: "De vuelta al principio", why: "Retrocedió 5 m, que es más de los 3 m que salió." },
              ],
              explain: r`Comenzaba en $x = 0$ y terminaba en $x = -2$ m: 2 m a la izquierda.`,
            },
            {
              type: 'numeric',
              title: "Calcular un desplazamiento",
              body: r`Un auto de juguete comienza en $x = 4$ m y termina en $x = -3$ m.`,
              prompt: r`¿Cuál es su desplazamiento $\Delta x$?`,
              lhs: r`$\Delta x =$`,
              unit: 'm',
              answer: -7,
              wrong: [
                { v: 7, why: "El auto se movió en dirección negativa, por lo que su desplazamiento es negativo." },
                { v: 1, why: r`El desplazamiento es final menos inicial: $-3 - 4$, no $-3 + 4$.` },
                { v: -1, why: r`El desplazamiento es final menos inicial: $-3 - 4 = -7$.` },
              ],
              explain: r`$\Delta x = x_\text{final} - x_\text{inicial} = -3 - 4 = -7$m. El auto se desplazó 7 m en dirección negativa.`,
            },
            {
              type: 'multi',
              title: "Viajes de ida y vuelta",
              prompt: "¿Qué viajes tienen un desplazamiento de cero? Selecciona todo lo que corresponda.",
              choices: [
                { t: "Correr exactamente una vuelta a una pista de 400 m.", ok: true },
                { t: "Caminar a la escuela y luego regresar a casa.", ok: true },
                { t: "Caminando 10 m al norte", why: "Terminas a 10 m de donde empezaste, por lo que el desplazamiento es 10 m al norte." },
                { t: "Conducir de una ciudad a otra", why: "Terminas en un lugar nuevo, por lo que tu desplazamiento no es cero." },
              ],
              explain: r`Cualquier viaje que termine donde empezó tiene desplazamiento cero, por largo que haya sido. Una vuelta a una pista de 400 m: distancia 400 m, desplazamiento 0.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El ascensor",
              body: r`Un ascensor va desde el piso 2 hasta el piso 9, luego baja al piso 4. Cada piso tiene 3 m de altura.`,
              widget: {
                kind: 'figure', h: 290, label: "Hueco del ascensor: sube del piso 2 al 9, luego baja al 4", maxWidth: 420,
                draw: () => {
                  const Y = (f) => 270 - (f - 1) * 26, els = [];
                  for (let f = 1; f <= 10; f++) els.push(seg([150, Y(f)], [330, Y(f)], { color: 'line-2', width: 2 }), label(140, Y(f) - 6, `piso ${f}`, { size: 14, anchor: 'end', color: [2, 9, 4].includes(f) ? 'ink' : 'ink-3', weight: [2, 9, 4].includes(f) ? 700 : 600 }));
                  els.push(pointer(205, Y(2) - 4, 205, Y(9) + 4, 'coral', 4), label(196, (Y(2) + Y(9)) / 2, "arriba", { size: 14, anchor: 'end', color: 'coral' }));
                  els.push(pointer(265, Y(9) + 4, 265, Y(4) - 4, 'blue', 4), label(274, (Y(9) + Y(4)) / 2, "abajo", { size: 14, anchor: 'start', color: 'blue' }));
                  els.push(seg([350, Y(1)], [350, Y(2)], { width: 2 }), seg([344, Y(1)], [356, Y(1)], { width: 2 }), seg([344, Y(2)], [356, Y(2)], { width: 2 }), label(362, (Y(1) + Y(2)) / 2 + 5, '3 m', { size: 13, anchor: 'start' }));
                  return els;
                },
              },
              prompt: "¿Qué distancia total recorrió el ascensor?",
              unit: 'm',
              answer: 36,
              wrong: [
                { v: 6, why: "Ese es su desplazamiento (2 pisos arriba). El ascensor subió 7 pisos y bajó 5 pisos." },
                { v: 12, why: "Ésa es la cantidad de pisos recorridos. Cada piso mide 3 m." },
                { v: 21, why: "No olvides el viaje de regreso desde el piso 9 al piso 4." },
              ],
              explain: r`Subir 7 pisos ($2 \to 9$) y bajar 5 pisos ($9 \to 4$): 12 pisos en total, entonces $12 \times 3 = 36$ m.

Su desplazamiento es de solo $+2$ pisos $= +6$ m (hacia arriba), porque termina 2 pisos arriba de donde empezó.`,
            },
          ],
          recap: [
            "La posición se mide desde un origen, con una dirección positiva elegida.",
            r`El desplazamiento es $\Delta x = x_\text{final} - x_\text{inicial}$. Su signo indica el sentido del desplazamiento.`,
            "La distancia es el terreno total recorrido y nunca es negativa.",
          ],
        },
        {
          id: 'velocity',
          title: "Velocidad",
          summary: "¿Qué tan rápido y en qué dirección?",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              title: "La velocidad es una pendiente.",
              body: r`**Velocidad** es la rapidez con la que cambia la posición:
$$v = \frac{\Delta x}{\Delta t}$$

Pulsa **Reproducir**. La gráfica traza la posición del automóvil en función del tiempo. La velocidad constante da una **línea recta**, y la velocidad es su **pendiente**: cada segundo la línea se eleva 2 m.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 12, T: 5, tickStep: 2, strobe: 1, graphs: ['x'], xg: { ymin: 0, ymax: 12, step: 2 },
                x: (t) => 2 * t, v: () => 2,
              },
            },
            {
              type: 'numeric',
              title: "Una foto estroboscópica",
              body: r`Una cámara parpadeaba una vez por segundo cuando este automóvil pasaba, dejando una leve marca cada vez.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 12, T: 5, tickStep: 1, strobe: 1, startAtEnd: true,
                x: (t) => 2 * t, v: () => 2,
              },
              prompt: "¿Qué tan rápido va el auto?",
              unit: 'm/s',
              answer: 2,
              wrong: [
                { v: 10, why: "Hasta ahí llegó en total. La velocidad es la distancia por segundo." },
                { v: 5, why: "Esa es la cantidad de segundos. ¿cuantos metros recorre en cada uno?" },
                { v: 0.5, why: "Eso son segundos por metro. La velocidad es metros por segundo." },
              ],
              explain: r`Las marcas están separadas 2 m y 1 s: el coche recorre 2 m cada segundo, por lo que su velocidad es 2 m/s.`,
            },
            {
              type: 'interactive',
              title: "Llega a la meta",
              body: r`Establece la velocidad del auto para que llegue a la bandera a 15 m **exactamente** cuando el cronómetro llegue a 5 s. Luego presiona **Reproducir** para probarlo.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 20, T: 5, tickStep: 2, strobe: 1, graphs: ['x'], xg: { ymin: 0, ymax: 20, step: 5 },
                params: { v: { min: 0, max: 5, step: 0.5, value: 1, label: '$v$', format: (v) => `${fix(v, 1)} m/s` } },
                flags: [{ x: 15, label: "Terminar" }],
                x: (t, p) => p.v * t, v: (t, p) => p.v,
                needRun: true,
                goal: (p) => (p.v === 3 ? true : { ok: false, msg: `A ${p.v} m/s el auto alcanzó ${fmt1(p.v * 5)} m después de 5 s.` }),
                solution: { v: 3 },
              },
              explain: r`Debe recorrer 15 m en 5 s: $v = \dfrac{15\text{ m}}{5\text{ s}} = 3$ m/s.`,
            },
            {
              type: 'mcq',
              title: "Leer el gráfico",
              body: r`La gráfica muestra las posiciones de tres autos, A, B y C.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 15, grid: 1, gridY: 3, height: 340,
                axes: { xlabel: 't (s)', ylabel: 'x (m)' },
                curves: [
                  { f: (t) => 3 * t, color: 'coral', to: () => 5 },
                  { f: (t) => t + 4, color: 'blue', to: () => 6 },
                  { f: (t) => 12 - 2 * t, color: 'teal', to: () => 6 },
                ],
                extra: ({ plot, s }) => [
                  s('text', { x: plot.X(4.3), y: plot.Y(13), class: 'lbl fl-coral', text: 'A' }),
                  s('text', { x: plot.X(5.7), y: plot.Y(10.6), class: 'lbl fl-blue', text: 'B' }),
                  s('text', { x: plot.X(5.6), y: plot.Y(1.2), class: 'lbl fl-teal', text: 'C' }),
                ],
              },
              prompt: "¿Qué coche se mueve más rápido?",
              fixed: true,
              cols: 2,
              choices: [
                { t: 'A', ok: true },
                { t: 'B', why: r`La línea de B es la más plana de las tres: sólo gana 1 m por segundo.` },
                { t: 'C', why: r`La línea de C se inclina hacia abajo: se mueve hacia atrás a 2 m/s. La línea de A es más pronunciada.` },
                { t: "Todos se mueven a la misma velocidad.", why: "Las líneas tienen diferente pendiente, por lo que las velocidades difieren." },
              ],
              explain: r`La velocidad es la pendiente de la línea posición-tiempo. A se eleva 3 m cada segundo (3 m/s). B se eleva 1 m por segundo (1 m/s). C *cae* 2 m por segundo, por lo que se mueve en dirección negativa a 2 m/s.`,
            },
            {
              type: 'explain',
              title: "Rapidez y velocidad",
              body: r`El auto C tiene una velocidad de $-2$ m/s. El signo menos significa que se está moviendo en dirección negativa.

- **Velocidad** incluye la dirección y el sentido (un signo en una dimensión).
- La **rapidez** es el módulo de la velocidad. La rapidez de C es 2 m/s.

Para un viaje completo, los promedios son:
$$\text{velocidad media} = \frac{\text{desplazamiento}}{\text{tiempo}}, \qquad \text{rapidez media} = \frac{\text{distancia}}{\text{tiempo}}$$`,
            },
            {
              type: 'numeric',
              title: "La trampa del viaje por carretera",
              body: r`Conduces 60 km a 60 km/h, luego otros 60 km a 30 km/h.`,
              prompt: "¿Cuál es la rapidez media de todo el viaje?",
              unit: "kilómetros por hora",
              answer: 40,
              wrong: [{ v: 45, why: r`Un promedio de 60 y 30 da 45, pero pasaste **más tiempo** conduciendo a menor velocidad. Calcula el tiempo total.` }],
              hint: "¿Cuánto tiempo duró cada mitad del viaje?",
              explain: r`Los primeros 60 km duran 1 hora. Los segundos 60 km duran 2 horas. Son 120 km en 3 horas:
$$\text{rapidez media} = \frac{120\text{ km}}{3\text{ h}} = 40\text{ km/h}.$$
El promedio se acerca a 30 porque pasaste el doble de tiempo a esa velocidad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Al revés",
              body: r`Un ciclista está en $x = 10$ m cuando $t = 2$ s, y en $x = 4$ m cuando $t = 5$ s.`,
              prompt: "¿Cuál es la velocidad promedio durante ese tiempo?",
              lhs: r`$v =$`,
              unit: 'm/s',
              answer: -2,
              wrong: [
                { v: 2, why: "La posición del ciclista *disminuyó*, por lo que la velocidad es negativa." },
                { v: -6, why: r`$-6$ m es el desplazamiento. Divídelo por el tiempo empleado.` },
              ],
              explain: r`$$v = \frac{\Delta x}{\Delta t} = \frac{4 - 10}{5 - 2} = \frac{-6}{3} = -2\text{ m/s}$$`,
            },
          ],
          recap: [
            r`Velocidad $v = \Delta x / \Delta t$: la pendiente del gráfico posición-tiempo.`,
            "En una recta, el signo de la velocidad indica el sentido. La rapidez es su valor absoluto.",
            "La velocidad media se obtiene dividiendo el desplazamiento por el tiempo total. Para la rapidez media se usa la distancia recorrida.",
          ],
        },
        {
          id: 'acceleration',
          title: "Aceleración",
          summary: "Cuando la velocidad cambia",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Aceleración",
              body: r`La **aceleración media** en un intervalo mide cuánto cambia la velocidad por unidad de tiempo:
$$a = \frac{\Delta v}{\Delta t}$$
Su unidad es metros por segundo **por segundo**, escrito m/s².

Pulsa **Reproducir**. La velocidad de este automóvil crece 2 m/s cada segundo, por lo que $a = 2$ m/s². La gráfica de velocidad es una línea recta con pendiente 2. La gráfica de posición **se curva** hacia arriba, porque el automóvil cubre más terreno cada segundo.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 25, T: 5, tickStep: 5, strobe: 1, graphs: ['x', 'v'], showVector: true, vecScale: 10,
                xg: { ymin: 0, ymax: 25, step: 5 }, vg: { ymin: 0, ymax: 10, step: 2 },
                x: (t) => t * t, v: (t) => 2 * t,
              },
            },
            {
              type: 'mcq',
              title: "Extendiéndose",
              body: r`Otra foto estroboscópica, con una marca cada segundo. El auto parte del reposo.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 25, T: 5, tickStep: 5, strobe: 1, startAtEnd: true,
                x: (t) => t * t, v: (t) => 2 * t,
              },
              prompt: "¿Qué hace el auto?",
              choices: [
                { t: "acelerando", ok: true },
                { t: "Moviéndose a una velocidad constante", why: "A una velocidad constante, las marcas estarían espaciadas uniformemente." },
                { t: "desacelerando", why: "Los espacios se vuelven *más grandes*, por lo que cubre más terreno cada segundo." },
              ],
              explain: r`Los espacios crecen: 1 m, luego 3 m, 5 m, 7 m, 9 m. El auto recorre más terreno cada segundo, por lo que acelera.`,
            },
            {
              type: 'numeric',
              title: "Cero a 100",
              body: r`Un coche deportivo pasa del reposo a 27 m/s (unos 100 km/h) en 9 segundos.`,
              prompt: "¿Cuál es su aceleración promedio?",
              unit: 'm/s²',
              answer: 3,
              wrong: [
                { v: 243, why: "La aceleración es el cambio de velocidad *dividido* por el tiempo." },
                { v: 1 / 3, tol: 0.01, why: "Ese es el tiempo dividido por la velocidad. Dale la vuelta." },
              ],
              explain: r`$$a = \frac{\Delta v}{\Delta t} = \frac{27 - 0}{9} = 3\text{ m/s}^2$$
Cada segundo el auto gana otros 3 m/s.`,
            },
            {
              type: 'mcq',
              title: "En lo más alto",
              body: r`Lanzas una pelota hacia arriba. Durante un instante en la cima de su vuelo, su velocidad es cero.`,
              prompt: "¿Cuál es su aceleración en ese instante?",
              choices: [
                { t: "9,8 m/s², hacia abajo", ok: true },
                { t: "Cero", why: r`Velocidad cero no significa aceleración cero. Si la aceleración fuera cero, la velocidad seguiría siendo cero y la pelota quedaría suspendida en el aire para siempre.` },
                { t: "9,8 m/s², hacia arriba", why: "La gravedad tira hacia abajo todo el tiempo, tanto al subir como al bajar." },
                { t: "Depende de lo fuerte que lo hayas lanzado", why: "La gravedad le da a cada objeto que cae libremente la misma aceleración, sin importar cómo fue lanzado." },
              ],
              explain: r`La gravedad sigue tirando de la pelota hacia abajo todo el tiempo, por lo que su aceleración siempre es de aproximadamente 9,8 m/s² hacia abajo. En la parte superior, la velocidad pasa por cero: de arriba a abajo. La aceleración se trata de cómo *cambia* la velocidad, no de cómo es ahora.`,
            },
            {
              type: 'mcq',
              title: "Señales",
              body: r`Un automóvil se mueve en dirección **negativa** y desacelera.`,
              prompt: "¿Cuál es el signo de su aceleración?",
              cols: 2,
              choices: [
                { t: "Positivo", ok: true },
                { t: "Negativo", why: r`Su velocidad es negativa (digamos $-10$ m/s) y se acerca a cero (digamos $-6$ m/s). El cambio, $-6 - (-10) = +4$, es positivo.` },
                { t: "Cero", why: "La velocidad está cambiando, por lo que la aceleración no es cero." },
              ],
              explain: r`"Reducir la velocidad" significa que los puntos de aceleración **opuestos** a la velocidad. La velocidad es negativa, por lo que la aceleración es positiva. Por ejemplo, pasar de $-10$ m/s a $-6$ m/s en 2 s da $a = \frac{-6 - (-10)}{2} = +2$ m/s².`,
            },
            {
              type: 'interactive',
              title: "Detente en la fila",
              body: r`Este auto se mueve a 6 m/s cuando comienza a frenar. Elige su aceleración (negativa) para que se detenga **exactamente** en la línea de parada, 9 m más adelante. Presiona **Reproducir** para probar.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 20, T: 6, tickStep: 2, strobe: 0.5, graphs: ['v'], vg: { ymin: 0, ymax: 8, step: 2 },
                params: { a: { min: -4, max: -0.5, step: 0.5, value: -1, label: '$a$', color: 'violet', format: (v) => `${fix(v, 1)} m/s²` } },
                flags: [{ x: 9, label: "Línea de parada" }],
                x: brakeX, v: (t, p) => Math.max(0, V0 + p.a * t),
                needRun: true,
                goal: (p) => (p.a === -2 ? true : { ok: false, msg: `Con a = ${String(p.a).replace('-', '−')} m/s² el automóvil se detuvo en ${fmt1((V0 * V0) / (2 * -p.a))} m.` }),
                solution: { a: -2 },
              },
              explain: r`El automóvil desacelera de 6 m/s a 0 a un ritmo constante, por lo que su velocidad promedio es 3 m/s. Para recorrer 9 m a 3 m/s se necesitan 3 s. Perder 6 m/s en 3 s significa $a = -2$ m/s².`,
            },
            {
              type: 'explain',
              title: "Área bajo el gráfico de velocidad",
              body: r`He aquí una idea poderosa. En un gráfico de velocidad-tiempo, el **área** debajo de la línea es igual al **desplazamiento**.

Para velocidad constante es un rectángulo: velocidad × tiempo. Para el auto que acelera a 2 m/s², es un triángulo. Arrastra el control deslizante para cambiar $t$:`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5.5, ymin: 0, ymax: 11, grid: 1, gridY: 2, height: 320,
                axes: { xlabel: 't (s)', ylabel: 'v (m/s)' },
                params: { T: { min: 0.5, max: 5, step: 0.5, value: 3, label: '$t$', color: 'blue' } },
                curves: [{ f: (t) => 2 * t, color: 'blue' }],
                extra: ({ plot, p, s }) => [
                  s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(p.T)} ${plot.Y(0)} L${plot.X(p.T)} ${plot.Y(2 * p.T)} Z`, class: 'fl-blue', opacity: 0.22 }),
                  s('line', { x1: plot.X(p.T), x2: plot.X(p.T), y1: plot.Y(0), y2: plot.Y(2 * p.T), stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }),
                ],
                readout: (p) => r`$\text{área} = \tfrac12 \times ${fix(p.T, 1)} \times ${2 * p.T} = ${fix(p.T * p.T, 2)}$ m`,
              },
              after: r`Compárelo con la foto estroboscópica anterior en esta lección. Después de 3 s el auto estaba a 9 m y el área es $\tfrac12 \times 3 \times 6 = 9$. ✓`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Acelera y luego navega",
              widget: {
                kind: 'graph', xmin: 0, xmax: 6.5, ymin: 0, ymax: 12, grid: 1, gridY: 2, height: 300,
                axes: { xlabel: 't (s)', ylabel: 'v (m/s)' },
                curves: [{ f: (t) => (t < 4 ? 2.5 * t : 10), color: 'coral', to: () => 6 }],
              },
              prompt: "¿Qué distancia recorre este objeto en los 6 segundos que se muestran?",
              unit: 'm',
              answer: 40,
              wrong: [
                { v: 60, why: "Durante los primeros 4 s el objeto fue más lento que 10 m/s. El área allí es un triángulo, no un rectángulo." },
                { v: 20, why: "Esa es sólo una de las dos piezas. Agrega el triángulo y el rectángulo." },
                { v: 10, why: "Esa es la velocidad final. Encuentra el área debajo de la gráfica." },
              ],
              hint: "Divide el área en un triángulo (0 a 4 s) y un rectángulo (4 a 6 s).",
              explain: r`Triángulo de 0 a 4 s: $\tfrac12 \times 4 \times 10 = 20$ m. Rectángulo de 4 a 6 s: $2 \times 10 = 20$ m. Total: **40m**.`,
            },
            {
              type: 'explain',
              title: 'Un reloj para comparar dos movimientos',
              body: r`Dos carros usan la misma pista recta en carriles paralelos. El rojo pasa por el origen a 3 m/s en el instante $t=0$. El azul espera allí hasta $t=3$ s, parte del reposo y acelera a 4 m/s². El reloj de la pista marca $t$ y el tiempo que lleva acelerando el azul es $u=t-3$.

Con las posiciones en metros y los tiempos en segundos, el rojo sigue $x_R=3t$. El azul sigue $x_A=0$ hasta que arranca y después $x_A=2(t-3)^2$. El encuentro exige **igual posición en el mismo instante**. En la gráfica, la pendiente representa la velocidad y la separación vertical entre curvas representa la distancia longitudinal entre los carros.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 7, ymin: 0, ymax: 35, grid: 1, gridY: 5, height: 300,
                axes: { xlabel: 't (s)', ylabel: 'x (m)' },
                curves: [{ f: t => 3 * t, color: 'coral' }, { f: t => 2 * Math.max(0, t - 3) ** 2, color: 'blue' }],
              },
            },
            {
              type: 'numeric',
              title: 'El alcance después de la espera',
              prompt: r`El rojo pasa por el origen a 3 m/s en $t=0$. El azul arranca allí en $t=3$ s y, desde entonces, su posición en metros es $2(t-3)^2$. ¿Qué tiempo marca el reloj de la pista cuando el azul alcanza al rojo?`,
              unit: 's', answer: 6,
              wrong: [
                { v: 1.5, why: 'En ese instante el carro azul sigue esperando en el origen. Su parábola solo describe el tramo que empieza a los 3 s.' },
                { v: 3, why: 'Ese es el tiempo que transcurre desde la salida del azul hasta el alcance. El reloj de la pista ya marcaba 3 s cuando arrancó.' },
              ],
              explain: r`Igualando posiciones, $3t=2(t-3)^2$ da $(2t-3)(t-6)=0$. Solo $t=6$ s pertenece al intervalo $t\ge3$ s. El azul lleva 3 s acelerando y ambos están a 18 m del origen. En $t=1{,}5$ s el azul estaba en reposo y el rojo ya estaba a 4,5 m.`,
            },
          ],
          recap: [
            r`La aceleración media $\bar a = \Delta v / \Delta t$ es la pendiente de la recta entre dos puntos de la gráfica velocidad-tiempo, medida en m/s².`,
            "Reducir la velocidad significa que la aceleración apunta en dirección opuesta a la velocidad.",
            "El área con signo entre la gráfica de velocidad y el eje del tiempo da el desplazamiento.",
          ],
        },
      ],
    },
    {
      title: "Ecuaciones de movimiento",
      summary: "Aceleración constante, desde la frenada de los coches hasta la caída libre.",
      lessons: [
        {
          id: 'kinematics-equations',
          title: "Las tres ecuaciones del movimiento con aceleración constante",
          summary: "Ecuaciones para aceleración constante",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Dos ecuaciones de un gráfico",
              body: r`Comience con una velocidad $v_0$ y acelere a una constante $a$ durante el tiempo $t$.

**Velocidad:** ganas $a$ cada segundo, por lo que
$$v = v_0 + at$$

**Desplazamiento:** el área bajo el gráfico es un rectángulo ($v_0 t$) más un triángulo ($\tfrac12 \cdot t \cdot at$):
$$\Delta x = v_0 t + \tfrac12 a t^2$$`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 14, grid: 1, gridY: 2, height: 300,
                axes: { xlabel: 't', ylabel: 'v' },
                params: { T: { min: 1, max: 5, step: 0.5, value: 4, label: '$t$', color: 'blue' } },
                curves: [{ f: (t) => 3 + 2 * t, color: 'blue' }],
                extra: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0), y: plot.Y(3), width: plot.X(p.T) - plot.X(0), height: plot.Y(0) - plot.Y(3), class: 'fl-teal', opacity: 0.3 }),
                  s('path', { d: `M${plot.X(0)} ${plot.Y(3)} L${plot.X(p.T)} ${plot.Y(3)} L${plot.X(p.T)} ${plot.Y(3 + 2 * p.T)} Z`, class: 'fl-blue', opacity: 0.3 }),
                  s('text', { x: plot.X(p.T / 2), y: plot.Y(1.2), 'text-anchor': 'middle', class: 'lbl', text: 'v₀t' }),
                  s('text', { x: plot.X(p.T * 0.66), y: plot.Y(3 + p.T * 0.6), 'text-anchor': 'middle', class: 'lbl', text: '½at²' }),
                ],
                readout: (p) => r`$v_0 = 3,\ a = 2:\quad \Delta x = 3(${fix(p.T, 1)}) + \tfrac12(2)(${fix(p.T, 1)})^2 = ${fix(3 * p.T + p.T * p.T, 2)}$`,
              },
            },
            {
              type: 'numeric',
              title: "Del reposo",
              body: r`Un auto parte del reposo y acelera a 2 m/s² durante 5 s.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 12, grid: 1, gridY: 2, height: 280,
                axes: { xlabel: 't (s)', ylabel: 'v (m/s)' },
                curves: [{ f: (t) => 2 * t, color: 'blue', to: () => 5 }],
              },
              prompt: "¿Qué distancia recorre?",
              unit: 'm',
              answer: 25,
              wrong: [
                { v: 50, why: "El coche sólo alcanza 10 m/s al final. El área debajo de la gráfica es un triángulo, así que recuerda el ½." },
                { v: 10, why: "Esa es la velocidad final, en m/s." },
              ],
              explain: r`El área bajo la gráfica de velocidad es un triángulo con base 5 s y altura 10 m/s: $\tfrac12 \times 5 \times 10 = 25$ m.`,
            },
            {
              type: 'explain',
              title: "Relaciona la velocidad con el desplazamiento",
              body: r`Si desconoces la duración del movimiento, despeja $t$ en $v = v_0 + at$ y sustitúyelo en la ecuación del desplazamiento. Después de un poco de álgebra, $t$ desaparece:
$$v^2 = v_0^2 + 2a\,\Delta x$$

Juntas, estas son las tres ecuaciones de aceleración constante:

$$\begin{aligned} v &= v_0 + at \\ \Delta x &= v_0 t + \tfrac12 a t^2 \\ v^2 &= v_0^2 + 2a\,\Delta x \end{aligned}$$

Sólo funcionan cuando la aceleración es **constante**.`,
            },
            {
              type: 'mcq',
              title: "Distancia de frenado",
              body: r`Un automóvil frena hasta detenerse con la misma desaceleración sea cual sea su velocidad.`,
              prompt: "Si el auto va el doble de rápido, ¿cómo cambia su distancia de frenado?",
              cols: 2,
              choices: [
                { t: "4 veces más tiempo", ok: true },
                { t: "el doble de tiempo", why: r`Al doble de velocidad, tarda el doble en detenerse, **y** viaja más rápido en promedio durante ese tiempo. Los dos efectos se multiplican.` },
                { t: "lo mismo", why: "Un coche más rápido necesita más espacio para detenerse." },
                { t: "8 veces más tiempo", why: r`La distancia de frenado crece con el *cuadrado* de la velocidad: $2^2 = 4$.` },
              ],
              explain: r`Detenerse significa que la velocidad final es $v = 0$. Entonces $0 = v_0^2 + 2a\Delta x$, entonces
$$\Delta x = \frac{v_0^2}{2|a|}.$$
La distancia crece con el **cuadrado** de la velocidad: el doble de velocidad significa $2^2 = 4$ veces la distancia de frenado. Por eso los límites de velocidad cerca de las escuelas son tan importantes.`,
            },
            {
              type: 'numeric',
              title: "Parada de emergencia",
              body: r`Un automóvil que circula a 20 m/s frena con una desaceleración de 5 m/s².`,
              prompt: "¿Qué distancia recorre antes de detenerse?",
              unit: 'm',
              answer: 40,
              wrong: [
                { v: 4, why: "Ese es el tiempo que tarda en detenerse, en segundos. Ahora encuentra la distancia." },
                { v: 80, why: r`No olvides el 2 en $v^2 = v_0^2 + 2a\Delta x$.` },
                { v: 100, why: r`Ese es $20 \times 5$. Utilice $\Delta x = v_0^2 / (2|a|)$.` },
              ],
              explain: r`$$\Delta x = \frac{v_0^2}{2|a|} = \frac{20^2}{2 \times 5} = \frac{400}{10} = 40\text{ m}$$
Comprueba con el tiempo: se detiene después de $20/5 = 4$ s a una velocidad promedio de 10 m/s, por lo que $4 \times 10 = 40$ m. ✓`,
            },
            {
              type: 'numeric',
              title: "Pista",
              body: r`Un avión necesita alcanzar 80 m/s para despegar. Partiendo del reposo acelera a 4 m/s².`,
              prompt: "¿Cuál es la longitud mínima de pista?",
              unit: 'm',
              answer: 800,
              wrong: [
                { v: 1600, why: r`Recuerda el 2: $\Delta x = v^2/(2a)$.` },
                { v: 20, why: "Ese es el tiempo en segundos. Encuentra la distancia." },
              ],
              explain: r`$$v^2 = v_0^2 + 2a\Delta x \;\Rightarrow\; 80^2 = 0 + 2(4)\Delta x \;\Rightarrow\; \Delta x = \frac{6400}{8} = 800\text{ m}$$`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Hora de despegue",
              prompt: "Para el mismo avión, ¿cuánto dura el recorrido de despegue?",
              unit: 's',
              answer: 20,
              wrong: [{ v: 200, why: r`Utiliza $v = v_0 + at$: $80 = 4t$.` }],
              explain: r`$v = v_0 + at$ da $80 = 0 + 4t$, por lo que $t = 20$ s.

Comprueba con la ecuación de desplazamiento: $\tfrac12 (4)(20)^2 = 800$ m. ✓`,
            },
            {
              type: 'numeric',
              title: 'Una raíz fuera del tramo de frenado',
              prompt: r`Un carro avanza a 12 m/s. Desde $t=0$ frena con aceleración de $-2$ m/s² hasta detenerse y después permanece quieto. ¿Cuándo pasa por una marca a 32 m de donde empezó a frenar?`,
              unit: 's', answer: 4,
              wrong: [{ v: 8, why: 'La expresión cuadrática predice una vuelta atrás si se prolonga la aceleración. El carro de este problema queda inmóvil a los 6 s.' }],
              explain: r`La velocidad $12-2t$ se anula a los 6 s, tras recorrer 36 m. Dentro del tramo de frenado, $12t-t^2=32$ da $(t-4)(t-8)=0$. La raíz de 4 s pertenece al tramo. A los 8 s el carro sigue en la posición de parada, 36 m.`,
            },
          ],
          recap: [
            r`$v = v_0 + at$, $\;\Delta x = v_0 t + \tfrac12 at^2$, $\;v^2 = v_0^2 + 2a\Delta x$, solo para aceleración constante.`,
            r`La distancia de frenado es $v_0^2 / (2|a|)$: el doble de velocidad significa cuatro veces la distancia.`,
            "Elige la ecuación que omita la cantidad que no conoces.",
          ],
        },
        {
          id: 'free-fall',
          title: "Caída libre",
          summary: "Todo cae de la misma manera",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: 'g = 9.8 m/s²',
              body: r`Cerca de la superficie de la Tierra, un objeto en caída libre acelera hacia abajo a
$$g \approx 9.8\text{ m/s}^2$$
Cada segundo cae 9,8 m/s más rápido. **Todo** objeto, pesado o liviano, cae con la misma aceleración, siempre que la resistencia del aire sea pequeña. (Un objeto más pesado se tira con más fuerza, pero también es más difícil acelerarlo y los dos efectos se cancelan exactamente).

Aquí hay una bola que cae fotografiada cada 0,2 s:`,
              widget: {
                kind: 'figure', w: 600, h: 330, label: "Imagen estroboscópica de una bola que cae",
                draw: ({ s }) => {
                  const els = [];
                  const sc = 54; // px per metre
                  els.push(s('line', { x1: 200, x2: 200, y1: 30, y2: 30 + 5 * sc, stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  for (let m = 0; m <= 5; m++) {
                    els.push(s('line', { x1: 192, x2: 208, y1: 30 + m * sc, y2: 30 + m * sc, stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                    els.push(s('text', { x: 184, y: 35 + m * sc, 'text-anchor': 'end', class: 'tick', text: `${m} m` }));
                  }
                  let ly = -Infinity; // label rows are nudged apart where the balls are close, with a leader line
                  for (let k = 0; k <= 5; k++) {
                    const t = k * 0.2;
                    const d = 0.5 * G * t * t;
                    const y = 30 + d * sc;
                    const row = Math.max(y, ly + 20);
                    ly = row;
                    els.push(s('circle', { cx: 250, cy: y, r: 8, class: 'fl-coral', opacity: k === 5 ? 1 : 0.55 }));
                    if (row - y > 2) els.push(s('path', { d: `M260 ${y} L272 ${row}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1 }));
                    els.push(s('text', { x: 280, y: row + 5, class: 'tick', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: `t = ${t.toFixed(1)} s` }));
                    els.push(s('text', { x: 380, y: row + 5, class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: `v = ${(G * t).toFixed(2)} m/s` }));
                  }
                  return els;
                },
              },
              after: r`La velocidad crece $9.8 \times 0.2 = 1.96$ m/s en cada intervalo de 0,2 s, y los intervalos se hacen cada vez más largos.`,
            },
            {
              type: 'mcq',
              title: "Pesado versus ligero",
              body: r`Se dejan caer una pelota de bolos y una pelota de tenis desde la misma altura en el mismo momento. Ignore la resistencia del aire.`,
              prompt: "¿Cuál llega primero al suelo?",
              choices: [
                { t: "Aterrizan al mismo tiempo", ok: true },
                { t: "la bola de bolos", why: r`La bola de bolos se tira con más fuerza, pero también es más difícil ponerla en movimiento. Los dos efectos se cancelan exactamente.` },
                { t: "la pelota de tenis", why: "Los objetos más ligeros no caen más rápido." },
              ],
              explain: r`Sin resistencia del aire, todos los objetos caen con la misma aceleración. La gravedad atrae con más fuerza los objetos más pesados, pero necesitan más fuerza para acelerar en la misma cantidad.

En 1971, el astronauta David Scott lo probó en la Luna, donde no hay aire. Un martillo y una pluma, al caer juntos, cayeron al suelo al mismo tiempo.`,
            },
            {
              type: 'numeric',
              title: "Velocidad después de 3 segundos",
              body: r`Se deja caer una piedra desde el reposo (tome $g = 9.8$ m/s²).`,
              prompt: "¿A qué velocidad cae después de 3 s?",
              unit: 'm/s',
              answer: 29.4,
              tol: 0.05,
              wrong: [
                { v: 44.1, tol: 0.05, why: "Esa es la distancia que cae en 3 s. La velocidad utiliza $v = gt$." },
                { v: 3.27, tol: 0.05, why: r`Multiplica, no dividas: $v = g \times t$.` },
              ],
              explain: r`$v = v_0 + gt = 0 + 9.8 \times 3 = 29.4$ m/s. ¡Eso es más de 100 km/h en sólo 3 segundos!`,
            },
            {
              type: 'numeric',
              title: "Distancia después de 3 segundos",
              prompt: "¿Qué altura ha caído la piedra en esos 3 s?",
              unit: 'm',
              answer: 44.1,
              tol: 0.05,
              wrong: [
                { v: 88.2, tol: 0.05, why: r`Recuerda el $\tfrac12$ en $\tfrac12 g t^2$.` },
                { v: 29.4, tol: 0.05, why: "Esa es la velocidad después de 3 s, no la distancia." },
                { v: 14.7, tol: 0.05, why: r`Es necesario cuadrar el tiempo: $\tfrac12 \times 9.8 \times 3^2$.` },
              ],
              explain: r`$\Delta y = \tfrac12 g t^2 = \tfrac12 \times 9.8 \times 9 = 44.1$ m.

Comprueba: la velocidad aumentó constantemente de 0 a 29,4 m/s, por lo que la velocidad promedio fue de 14,7 m/s y $14.7 \times 3 = 44.1$. ✓`,
            },
            { /*anim:motion*/
              type: 'explain',
              kicker: "Explora",
              title: "Los números impares de Galileo",
              body: r`Galileo cronometró bolas que rodaban por rampas y encontró un patrón hermoso. Aquí una bola cae desde el reposo, con un destello en cada "tic" de tiempo. Compara los espacios entre los destellos y los mosaicos de la derecha.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -26.5, ymax: 1, grid: false, axes: false, height: 400,
                animate: { param: 't', speed: 0.8, max: 7, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const tt = Math.min(5, p.t), n = Math.floor(tt + 1e-9), cols = ['blue', 'coral', 'teal', 'amber', 'violet'];
                  const T = (x, y, text, o = {}) => s('text', { x, y, 'text-anchor': o.a || 'middle', class: 'halo-text', style: `font-size:max(calc(${o.fs || 13}px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;${o.fill ? 'fill:' + o.fill : ''}`, text });
                  const els = [s('line', { x1: plot.X(1.5), x2: plot.X(1.5), y1: plot.Y(0), y2: plot.Y(-25), stroke: 'var(--line-2)', 'stroke-width': 2 })];
                  for (let k = 1; k <= n; k++) {
                    const y0 = -((k - 1) ** 2), y1 = -(k ** 2), c = cols[k - 1];
                    els.push(s('circle', { cx: plot.X(1.5), cy: plot.Y(y1), r: 7, fill: 'none', stroke: `var(--${c})`, 'stroke-width': 2 }));
                    els.push(s('path', { d: `M${plot.X(2.1)} ${plot.Y(y0) + 2} h6 V${plot.Y(y1) - 2} h-6`, fill: 'none', stroke: `var(--${c})`, 'stroke-width': 2 }));
                    els.push(T(plot.X(2.1) + 12, (plot.Y(y0) + plot.Y(y1)) / 2 + 5, String(2 * k - 1), { a: 'start', fill: `var(--${c})` }));
                  }
                  els.push(s('circle', { cx: plot.X(1.5), cy: plot.Y(-tt * tt), r: 10, class: 'fl-ink' }));
                  // tiles: the k-th gap is an L-shaped layer that turns a (k-1)-square into a k-square
                  const size = Math.min(44, (plot.X(9.6) - plot.X(4.4)) / 5), x0 = plot.X(4.4), y0 = plot.Y(-1) - 20;
                  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
                    const k = Math.max(i, j) + 1;
                    const show = k <= n ? 1 : k === n + 1 ? Math.max(0, (tt - n) * 1.2 - 0.2) : 0;
                    els.push(s('rect', { x: x0 + i * size + 1.5, y: y0 + j * size + 1.5, width: size - 3, height: size - 3, rx: 4, class: show > 0 ? `fl-${cols[k - 1]}` : 'fl-surface', opacity: show > 0 ? 0.25 + 0.6 * Math.min(1, show) : 1 }));
                  }
                  if (n) els.push(T(x0 + 2.5 * size, y0 + 5 * size + 30, n === 1 ? '1 = 1²' : `${Array.from({ length: n }, (_, k) => 2 * k + 1).join(' + ')} = ${n * n} = ${n}²`, { fs: 15 }));
                  return els;
                },
                readout: (p) => { const tt = Math.min(5, p.t); return `tiempo ${fix(tt, 2)} marca · unidades ${fix(tt * tt, 2)} caídas`; },
              },
              after: r`En tiempos iguales, un cuerpo que cae cubre distancias en la proporción $1 : 3 : 5 : 7 : 9 : \dots$, los números impares. Súmalos y siempre obtendrás un cuadrado: $1 + 3 + 5 + 7 = 16 = 4^2$. Cada número impar es la capa en forma de L que crece de un cuadrado al siguiente. Entonces la distancia total crece como el **cuadrado del tiempo**, que es exactamente $d = \tfrac12 g t^2$.`,
            },
            {
              type: 'numeric',
              title: "¿Qué profundidad tiene el pozo?",
              body: r`Dejas caer una piedra en un pozo y escuchas el chapoteo 2,0 s después. Ignore el tiempo que tarda el sonido en regresar.`,
              prompt: "¿Qué profundidad tiene el pozo?",
              unit: 'm',
              answer: 19.6,
              tol: 0.05,
              wrong: [
                { v: 39.2, tol: 0.05, why: r`Recuerda el $\tfrac12$ en $\tfrac12 g t^2$.` },
                { v: 9.8, tol: 0.05, why: r`Es necesario cuadrar el tiempo: $\tfrac12 \times 9.8 \times 2^2$.` },
              ],
              explain: r`$\Delta y = \tfrac12 g t^2 = \tfrac12 \times 9.8 \times 2^2 = 19.6$m. (En la vida real, el sonido tarda unos 0,06 s en ascender 20 m, por lo que la profundidad real es un poco menor).`,
            },
            {
              type: 'mcq',
              title: "Arriba y abajo",
              body: r`Lanzas una pelota hacia arriba a 15 m/s y la atrapas a la misma altura. Ignore la resistencia del aire.`,
              prompt: "¿Qué tan rápido se mueve cuando regresa a tu mano?",
              choices: [
                { t: "15 m/s, hacia abajo", ok: true },
                { t: "Más lento que 15 m/s", why: "Sin resistencia del aire, nada le quita energía a la pelota." },
                { t: "Más rápido que 15 m/s", why: "La gravedad ralentiza la pelota en su ascenso exactamente tanto como la acelera en su descenso." },
                { t: '0 m/s', why: "Sólo está en reposo por un instante en la cima." },
              ],
              explain: r`El movimiento es simétrico. Al ascender, la gravedad retira 9,8 m/s cada segundo hasta que la bola se detiene. Al descender, aumenta 9,8 m/s cada segundo durante el mismo tiempo. La pelota regresa con la misma velocidad, ahora apuntando hacia abajo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿A qué altura?",
              body: r`Se lanza una pelota hacia arriba a 19,6 m/s.`,
              prompt: "¿Qué altura máxima alcanza sobre el punto de lanzamiento?",
              unit: 'm',
              answer: 19.6,
              tol: 0.05,
              wrong: [
                { v: 2, why: "Ese es el momento de llegar a la cima, en segundos. Ahora encuentra la altura." },
                { v: 39.2, tol: 0.05, why: r`Recuerda el 2 en el denominador: $h = v_0^2 / (2g)$.` },
              ],
              hint: r`En la parte superior, $v = 0$. Utilice $v^2 = v_0^2 - 2g\,h$.`,
              explain: r`En la parte superior $v = 0$, entonces $0 = v_0^2 - 2gh$:
$$h = \frac{v_0^2}{2g} = \frac{19.6^2}{2 \times 9.8} = 19.6\text{ m}.$$
Se necesitan $19.6 / 9.8 = 2$ s para llegar allí, y a una velocidad promedio de 9,8 m/s eso es $9.8 \times 2 = 19.6$ m. ✓`,
            },
            {
              type: 'numeric',
              title: 'Dos pelotas con salidas a distinta hora',
              prompt: r`Desde una plataforma a 45 m se suelta una pelota. Un segundo después se lanza otra verticalmente hacia arriba a 20 m/s desde el suelo, junto a la plataforma. Usa $g=10$ m/s² y desprecia el aire. ¿Cuántos segundos después de soltar la primera se encuentran a la misma altura? Redondea a centésimas.`,
              unit: 's', answer: 7 / 3, tol: 0.01,
              hint: r`El origen vertical está en el suelo. Durante el vuelo de la segunda pelota, sus relojes marcan $t$ y $t-1$ segundos.`,
              explain: r`Las alturas son $y_1=45-5t^2$ y $y_2=20(t-1)-5(t-1)^2$ para $t\ge1$. Al igualarlas se cancelan los términos en $t^2$ y queda $45=30t-25$. A los $7/3\approx2{,}33$ s ambas están a $160/9\approx17{,}78$ m sobre el suelo. La segunda lleva $4/3$ s en vuelo.`,
            },
          ],
          recap: [
            r`Sin resistencia del aire, todo cae con aceleración $g \approx 9.8$ m/s² hacia abajo.`,
            r`En una caída desde el reposo, con el eje vertical positivo hacia abajo, $v = gt$ y $\Delta y = \tfrac12 g t^2$.`,
            "Sin resistencia del aire, un objeto lanzado hacia arriba vuelve a la altura de partida con la misma rapidez y en sentido contrario.",
          ],
        },
      ],
    },
    {
      title: "Movimiento en dos dimensiones",
      summary: "De lado y de arriba a abajo al mismo tiempo.",
      lessons: [
        {
          id: 'projectiles',
          title: "Proyectiles",
          summary: "Dos movimientos a la vez",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Compruébalo tú mismo",
              body: r`Prensa **Launch**. La bola de naranja {coral:orange se dispara horizontalmente a 10 m/s de una cordación de 20 m. La bola de la bola de rotura {violet: se deja caer en el mismo momento. Compara las marcas de estroboscópices.`,
              widget: {
                kind: 'projectile', h0: 20, xmin: -3, xmax: 25, ymax: 22, angle: 0, speed: 10, drop: true, strobe: 0.25, slow: 1.5, height: 330,
                readout: () => r`Ambas bolas están en todo momento a la misma altura.`,
                needLaunch: false,
              },
              after: r`En cada destello, las dos bolas están a la **misma altura**. El movimiento horizontal es constante (las marcas naranjas están equidistantes hacia los lados), mientras que el movimiento vertical es de caída libre, el mismo para ambos.

::: key
El movimiento horizontal y vertical son independientes. Horizontalmente: velocidad constante. Verticalmente: caída libre con aceleración $g$.
:::`,
            },
            {
              type: 'mcq',
              title: "Rodado versus caído",
              body: r`Una bola rueda por el borde de una mesa. En el mismo instante, se deja caer una segunda pelota desde la misma altura.`,
              prompt: "¿Qué pelota llega primero al suelo? (Ignore la resistencia del aire).",
              choices: [
                { t: "Aterrizan al mismo tiempo", ok: true },
                { t: "La pelota caída", why: r`La bola rodante tiene que avanzar más *de lado*, pero cae a la misma altura con la misma aceleración.` },
                { t: "la bola rodante", why: "Moverse de lado no hace que caiga más rápido." },
              ],
              explain: r`La gravedad sólo actúa verticalmente. El movimiento lateral no afecta la rapidez con la que cae una pelota, por lo que ambas bolas caen a la misma altura al mismo tiempo.`,
            },
            {
              type: 'numeric',
              title: "Fuera del acantilado",
              body: r`Una pelota se patea horizontalmente a 8 m/s desde un acantilado de 19,6 m de altura.`,
              widget: {
                kind: 'figure', h: 280, label: "Balón lanzado de lado desde un acantilado de 19,6 m",
                draw: () => {
                  const top = 70, base = 240, edge = 200, land = 440;
                  const path = [...Array(21)].map((_, i) => { const t = i / 20; return [edge + (land - edge) * t, top + (base - top) * t * t]; });
                  return [
                    poly([[90, base], [90, top], [edge, top], [edge, base]], { fill: 'amber', stroke: 'ink', width: 2.5 }), ...ground(30, 580, base),
                    curve(path, { color: 'coral', width: 2.5, dash: '6 7' }),
                    dot(edge, top - 9, 'coral', 9), pointer(edge + 14, top - 30, edge + 84, top - 30, 'coral'), label(edge + 92, top - 25, '8 m/s', { size: 15, anchor: 'start', color: 'coral' }),
                    pointer(70, top + 4, 70, base - 4, 'ink-2', 2), pointer(70, base - 4, 70, top + 4, 'ink-2', 2), label(62, (top + base) / 2 + 5, '19.6 m', { size: 15, anchor: 'end' }),
                    pointer(edge + 4, base + 34, land - 4, base + 34, 'ink-2', 2), pointer(land - 4, base + 34, edge + 4, base + 34, 'ink-2', 2), label((edge + land) / 2, base + 30, '?', { size: 18 }),
                  ];
                },
              },
              prompt: "¿A qué distancia de la base del acantilado cae?",
              unit: 'm',
              answer: 16,
              wrong: [
                { v: 2, why: "Ese es el tiempo que permanece en el aire, en segundos. Multiplica por la velocidad horizontal." },
                { v: 156.8, tol: 0.1, why: r`Ese es $8 \times 19.6$. Primero encuentra el tiempo desde la altura.` },
              ],
              hint: r`Primero encuentra cuánto tiempo tarda en caer 19,6 m: $\tfrac12 g t^2 = 19.6$.`,
              explain: r`**Vertical:** $19.6 = \tfrac12 (9.8) t^2$, por lo que $t^2 = 4$ y $t = 2$ s.

**Horizontal:** constante 8 m/s durante 2 s, por lo que $8 \times 2 = 16$ m.`,
            },
            {
              type: 'explain',
              title: "Dividiendo la velocidad de lanzamiento",
              body: r`Cuando lanzas a una velocidad $v$ y un ángulo $\theta$ por encima de la horizontal, divide la velocidad en dos partes:
$$v_x = v\cos\theta, \qquad v_y = v\sin\theta$$

Pulsa **Iniciar** y observe las flechas. La {blue:flecha horizontal} nunca cambia. La {teal:flecha vertical} se encoge, gira y crece hacia abajo, como una pelota lanzada hacia arriba.`,
              widget: {
                kind: 'projectile', h0: 0, xmin: -2, xmax: 40, ymax: 16, showVectors: true, vecScale: 4, strobe: 0.3, slow: 1.4,
                params: { angle: { min: 15, max: 75, step: 1, value: 50, label: r`$\theta$` }, speed: { min: 10, max: 19, step: 1, value: 17, label: '$v$' } },
                readout: ({ angle, speed }) => r`$v_x = ${fix(speed * Math.cos((angle * Math.PI) / 180), 2)}$ m/s, $\quad v_y = ${fix(speed * Math.sin((angle * Math.PI) / 180), 2)}$ m/s`,
                needLaunch: false,
              },
            },
            { /*anim2:motion*/
              type: 'explain',
              kicker: "Explora",
              title: "El mono y el cazador.",
              body: r`Un rompecabezas clásico. Un cazador apunta con un dardo **directo** a un mono que cuelga de una rama. El mono, asustado por el ruido, se suelta en el mismo momento en que se dispara el dardo. ¿Debería el cazador apuntar más bajo? Mira tres disparos a diferentes velocidades.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.5, xmax: 23, ymin: -0.6, ymax: 12.5, grid: false, axes: false, maxWidth: 600,
                animate: { param: 't', speed: 0.8, max: 3 * 1.6 + Math.hypot(20, 10) * (1 / 30 + 1 / 22 + 1 / 17), autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { v, tau, hit } = monkeyRound(p.t), c = 20 / Math.hypot(20, 10), sn = 10 / Math.hypot(20, 10), drop = 4.9 * tau * tau, els = [];
                  els.push(s('line', { x1: plot.X(-1.5), x2: plot.X(23), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  els.push(s('line', { x1: plot.X(17.5), x2: plot.X(23), y1: plot.Y(10.6), y2: plot.Y(10.6), stroke: 'var(--amber)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(20), y2: plot.Y(10), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
                  // paths so far
                  const dart = [], mk = [];
                  for (let i = 0; i <= 40; i++) { const q = (tau * i) / 40; dart.push(`${i ? 'L' : 'M'}${plot.X(v * c * q).toFixed(1)} ${plot.Y(v * sn * q - 4.9 * q * q).toFixed(1)}`); }
                  els.push(s('path', { d: dart.join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                  // where each would be without gravity, and how far both have dropped
                  const gx = v * c * tau, gy = v * sn * tau;
                  if (drop > 0.15) {
                    els.push(s('line', { x1: plot.X(gx), y1: plot.Y(gy), x2: plot.X(gx), y2: plot.Y(gy - drop), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '3 3' }));
                    els.push(s('line', { x1: plot.X(20), y1: plot.Y(10), x2: plot.X(20), y2: plot.Y(10 - drop), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '3 3' }));
                  }
                  els.push(s('circle', { cx: plot.X(20), cy: plot.Y(10 - drop), r: 8, class: 'fl-amber', stroke: 'var(--ink-2)', 'stroke-width': 1.5 }));
                  els.push(s('circle', { cx: plot.X(gx), cy: plot.Y(gy - drop), r: 5, class: 'fl-coral' }));
                  els.push(s('rect', { x: plot.X(-0.9), y: plot.Y(0.9), width: plot.X(1.2) - plot.X(0), height: plot.Y(0) - plot.Y(0.9), rx: 3, class: 'fl-ink' }));
                  if (tau >= hit - 1e-9) els.push(s('text', { x: plot.X(20) + 16, y: plot.Y(10 - drop) - 6, class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--coral)', text: "¡golpear!" }));
                  return els;
                },
                readout: (p) => { const { v, tau, hit } = monkeyRound(p.t); return `dardo a ${v} m/s · ${fix(tau, 2)} s · ambos han caído ${fix(4.9 * tau * tau, 2)} m por debajo de sus posiciones sin gravedad${tau >= hit - 1e-9 ? " · **golpear**" : ''}`; },
              },
              after: r`Apunta directamente a él. Sin gravedad, el dardo volaría a lo largo de la línea discontinua y el mono se quedaría quieto, por lo que el dardo impactaría. La gravedad atrae a ambos hacia abajo en la misma cantidad, $\frac12 g t^2$, en cada momento (el violeta cae), por lo que aún impacta, sea cual sea la velocidad del dardo. Un dardo más rápido se encuentra con el mono que está más arriba. La única manera de fallar es con un dardo tan lento que el mono llegue primero al suelo.`,
            },
            {
              type: 'interactive',
              title: "Golpea el objetivo",
              body: r`Ajusta el ángulo y la velocidad de lanzamiento para que la pelota aterrice en el objetivo a 30 m de distancia.`,
              widget: {
                kind: 'projectile', h0: 0, xmin: -2, xmax: 45, ymax: 25, strobe: 0.25,
                params: { angle: { min: 10, max: 80, step: 1, value: 30, label: r`$\theta$` }, speed: { min: 5, max: 25, step: 1, value: 12, label: '$v$' } },
                target: { x: 30, w: 3 },
                readout: ({ angle, speed }) => r`$\theta = ${angle}°,\ v = ${speed}$ m/s`,
                solution: { angle: 45, speed: 17 },
                validate() {
                  const range = (17 * 17 * Math.sin(Math.PI / 2)) / G;
                  return Math.abs(range - 30) <= 1.5 ? null : "la solución no alcanza el objetivo";
                },
              },
              explain: r`En terreno llano el alcance es
$$R = \frac{v^2 \sin 2\theta}{g}.$$
Por ejemplo, $\theta = 45°$ y $v = 17$ m/s dan $R = \frac{289}{9.8} \approx 29.5$ m. Muchas otras combinaciones también funcionan.`,
            },
            {
              type: 'interactive',
              title: "El mejor angulo",
              body: r`Ahora la velocidad se fija en 18 m/s. Encuentra el ángulo de lanzamiento que envía la pelota **más lejos**. Prueba algunos lanzamientos y compare las distancias.`,
              widget: {
                kind: 'projectile', h0: 0, xmin: -2, xmax: 36, ymax: 18, strobe: 0, speed: 18,
                params: { angle: { min: 5, max: 85, step: 1, value: 20, label: r`$\theta$` } },
                readout: ({ angle, last }) => (last ? r`Último lanzamiento: $\theta = ${last.angle}°$ pasó a $${last.range.toFixed(2)}$ m` : r`$\theta = ${angle}°$. Pulsa **Iniciar** para medir el alcance.`),
                goal: (run) => (Math.abs(run.angle - 45) <= 1 ? true : { ok: false, msg: `En ${run.angle}° pasó a ${run.range.toFixed(2)} m. Algún otro ángulo va más allá.` }),
                solution: { angle: 45 },
              },
              explain: r`El rango $R = \frac{v^2 \sin 2\theta}{g}$ es mayor cuando $\sin 2\theta = 1$, lo que significa $2\theta = 90°$ y $\theta = 45°$. Aquí eso da $\frac{18^2}{9.8} \approx 33.1$ m.

Si es demasiado bajo, la pelota tocará el suelo antes de llegar lejos. Demasiado alto y pasa el tiempo subiendo en lugar de avanzar.`,
            },
            {
              type: 'mcq',
              title: "Ángulos gemelos",
              body: r`A 18 m/s, un lanzamiento a 30° aterriza a 28,6 m de distancia.`,
              prompt: "¿Qué otro ángulo cae exactamente en el mismo lugar?",
              cols: 2,
              choices: [
                { t: '60°', ok: true },
                { t: '15°', why: r`$\sin(2 \times 15°) = \sin 30° = 0.5$, pero $\sin 60° \approx 0.87$. No es lo mismo.` },
                { t: '45°', why: "45° da el alcance máximo, que es superior a 28,6 m." },
                { t: '90°', why: "Disparada hacia arriba, la pelota regresa hacia abajo, con un alcance de cero." },
              ],
              hint: "Inicie en algunos ángulos en la diapositiva anterior. Los ángulos que están a la misma distancia a cada lado de 45° aterrizan en el mismo lugar.",
              explain: r`El alcance depende de $\sin 2\theta$ y $\sin 60° = \sin 120°$. Entonces $\theta = 30°$ y $\theta = 60°$ aterrizan en el mismo lugar. En general, los ángulos **complementarios** (que suman 90°) dan rangos iguales. El disparo de 60° simplemente vuela más alto y tarda más.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "En la cima",
              body: r`Se lanza una pelota con velocidad $v$ y ángulo $\theta$.`,
              prompt: "¿Cuál es su velocidad en el punto más alto de su trayectoria?",
              choices: [
                { t: r`$v\cos\theta$, horizontal`, ok: true },
                { t: "Cero", why: "Sólo la parte *vertical* es cero en la parte superior. La pelota todavía se mueve hacia los lados." },
                { t: r`$v$, horizontal`, why: r`En la parte superior sólo queda la parte horizontal, $v\cos\theta$. La parte vertical, $v\sin\theta$, ha bajado a cero.` },
                { t: r`$v\sin\theta$, horizontal`, why: r`$v\sin\theta$ es la velocidad *vertical* inicial, y esa es la parte que ha caído a cero.` },
              ],
              explain: r`En la parte superior, la velocidad vertical ha caído a cero, pero la velocidad horizontal $v_x = v\cos\theta$ nunca cambia. Entonces la pelota se mueve horizontalmente en $v\cos\theta$, que es su velocidad más lenta de todo el vuelo.`,
            },
          ],
          recap: [
            "Los movimientos horizontales y verticales son independientes.",
            r`Horizontalmente: constante $v_x = v\cos\theta$. Verticalmente: caída libre a partir de $v_y = v\sin\theta$.`,
            r`En terreno llano, alcance $R = v^2 \sin 2\theta / g$: máximo a 45°, igual para ángulos complementarios.`,
          ],
        },
      ],
    },
    {
      title: "Movimiento en el mundo real",
      summary: "Detenerse de forma segura y moverse en relación con los demás.",
      lessons: [
        {
          id: 'stopping',
          title: "Distancias de parada",
          summary: "Tiempo para pensar más frenado",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Dos partes",
              body: r`Cuando aparece un peligro, el conductor necesita tiempo para darse cuenta y reaccionar: normalmente unos 0,7 s para un conductor alerta, más si está cansado o distraído. Durante esa **distancia de pensamiento**, el auto sigue yendo a toda velocidad. Sólo entonces los frenos inician la **distancia de frenado**:
$$d = \underbrace{v\,t_r}_{\text{reflexión}} + \underbrace{\frac{v^2}{2a}}_{\text{frenado}}$$
donde $v$ es la velocidad, $t_r$ el tiempo de reacción y $a$ la desaceleración de frenado (unos 7 m/s² en carretera seca).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Deténgase antes del cruce",
              prompt: r`Un niño sale 40 m más adelante. Tiempo de reacción 0,7 s, frenado a 7 m/s². ¿Cuál es la **velocidad entera más rápida** (en m/s) a la que el automóvil todavía se detiene antes de la bandera? Pulsa Reproducir para probar.`,
              widget: {
                kind: 'track', xmin: 0, xmax: 60, T: 4.3, tickStep: 10, strobe: 0.35, graphs: ['v'], vg: { ymin: 0, ymax: 25, step: 5 },
                params: { v: { min: 10, max: 24, step: 1, value: 22, label: '$v$', format: (v) => `${v} m/s (${Math.round(v * 2.237)} mph)` } },
                flags: [{ x: 40, label: "cruzando" }],
                x: stopX, v: stopV,
                needRun: true,
                goal: (p) => (p.v === 19 ? true : stopD(p.v) > 40 ? { ok: false, msg: `A ${p.v} m/s el coche necesita ${stopD(p.v).toFixed(1)} m: no se detiene a tiempo.` } : { ok: false, msg: `En ${p.v} m/s se detiene después de ${stopD(p.v).toFixed(1)} m. Es seguro, pero ¿puede una velocidad más rápida detenerse a tiempo?` }),
                solution: { v: 19 },
              },
              explain: r`A 19 m/s: $0.7 \times 19 + \frac{19^2}{14} = 13.3 + 25.8 = 39.1$ m ✓. A 20 m/s necesita 42,6 m ✗. Observa cómo la parte de frenado crece mucho más rápido que la parte de pensamiento.`,
            },
            {
              type: 'numeric',
              title: "Duplica la velocidad",
              prompt: r`Si duplica su velocidad, ¿en qué factor aumenta la distancia de **frenado**?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`La distancia de frenado es $\frac{v^2}{2a}$: depende del **cuadrado** de la velocidad.` }],
              explain: r`$\frac{(2v)^2}{2a} = 4 \times \frac{v^2}{2a}$. El doble de velocidad significa cuatro veces la energía cinética que deben quitar los frenos y cuatro veces la distancia.`,
            },
            {
              type: 'numeric',
              title: "Ojos fuera del camino",
              prompt: r`Un conductor mira un teléfono durante 1,5 s mientras viaja a 30 m/s (aproximadamente 67 mph). ¿Qué distancia recorre el automóvil, sin dirección ni frenos, en ese tiempo?`,
              unit: 'm',
              answer: 45,
              wrong: [{ v: 20, why: "Distancia = velocidad × tiempo: 30 × 1,5." }],
              explain: r`$30 \times 1.5 = 45$ m: unas diez longitudes de coches, sin que nadie conduzca realmente.`,
            },
            {
              type: 'mcq',
              title: "Carreteras mojadas",
              prompt: r`En una carretera mojada, la desaceleración del frenado puede reducirse a la mitad. ¿Qué pasa con la distancia de frenado?`,
              choices: [
                { t: "La parte de frenado se duplica; la parte del pensamiento no ha cambiado", ok: true },
                { t: "todo se duplica", why: "La distancia de pensamiento depende sólo de la velocidad y el tiempo de reacción, no de la superficie de la carretera." },
                { t: "Nada cambia", why: r`La distancia de frenado es $\frac{v^2}{2a}$: reducir a la mitad $a$ la duplica.` },
              ],
              explain: r`Distancia de frenado $\propto \frac{1}{a}$, por lo que reduciendo a la mitad el agarre se duplica. Pensando en la distancia Al $= v t_r$ no le importa la carretera. Es por eso que los códigos de circulación recomiendan duplicar la distancia de seguimiento en mojado.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "20 contra 30",
              widget: {
                kind: 'figure', h: 210, label: "El coche a 50 km/h: tiempo de reacción, luego frenada, antes de alcanzar al niño 14 m más adelante",
                draw: () => {
                  const X = (m) => 50 + m * 34, y = 100;
                  return [
                    seg([X(-0.5), y], [X(15.5), y], { color: 'ink-3', width: 12 }),
                    box(X(0) - 26, y - 34, 46, 24, 'coral', { soft: true, stroke: 'coral', rx: 6 }), label(X(0), y - 50, "coche, 13,4 m/s", { size: 13, color: 'coral' }),
                    seg([X(14), y - 46], [X(14), y + 8], { color: 'amber', width: 4 }), dot(X(14), y - 52, 'amber', 9), label(X(14), y - 66, "niño", { size: 13, anchor: 'middle' }),
                    seg([X(0), y + 26], [X(9.4), y + 26], { color: 'blue', width: 4 }), label(X(4.7), y + 48, "reaccionando (0,7 s): aún no hay frenado", { size: 13, color: 'blue', weight: 600 }),
                    seg([X(9.4), y + 26], [X(14), y + 26], { color: 'violet', width: 4 }), label(X(11.7), y + 48, "frenado a 7 m/s²", { size: 13, color: 'violet', weight: 600 }),
                    seg([X(0), y + 76], [X(14), y + 76], { width: 1.5 }), seg([X(0), y + 70], [X(0), y + 82], { width: 1.5 }), seg([X(14), y + 70], [X(14), y + 82], { width: 1.5 }), label(X(7), y + 100, "14 m del niño", { size: 13 }),
                  ];
                },
              },
              prompt: r`Un niño corre 14 m más adelante. A 8,9 m/s (20 mph), un automóvil se detiene en 11,9 m: justo a tiempo. A 30 mph (13,4 m/s), con el mismo tiempo de reacción (0,7 s) y frenado (7 m/s²), ¿a qué velocidad sigue yendo el automóvil cuando llega al niño? (1 decimal, en m/s.)`,
              hint: r`Dos etapas. Primero, ¿qué distancia recorre el automóvil a máxima velocidad durante el tiempo de reacción de 0,7 s? Luego frena el resto de los 14 m: utiliza $v^2 = v_0^2 - 2ad$ con esa distancia más corta.`,
              unit: 'm/s',
              answer: Math.sqrt(13.4 ** 2 - 2 * 7 * (14 - 0.7 * 13.4)),
              tol: 0.1,
              wrong: [{ v: 13.4, why: "El automóvil frena parte de la distancia: después de pensar 0,7 × 13,4 = 9,4 m, frena los 4,6 m restantes." }, { v: 0, why: r`A 30 mph la distancia de frenado es $9.4 + 12.8 = 22.2$ m, más de 14 m.` }],
              explain: r`Pensando: $0.7 \times 13.4 = 9.4$ m, dejando 4,6 m de frenada. Luego $v^2 = 13.4^2 - 2 \times 7 \times 4.6 \approx 115$, entonces $v \approx 10.7$ m/s (24 mph). El coche más lento se detiene; cuanto más rápido se golpea al niño, casi a su velocidad original completa. Es por eso que los límites de 20 mph cerca de las escuelas salvan vidas.`,
            },
          ],
          recap: [
            r`Distancia de frenado = distancia de pensamiento $vt_r$ + distancia de frenado $v^2/2a$.`,
            "La distancia de frenado crece con el cuadrado de la velocidad.",
            "La distracción, el cansancio y las carreteras mojadas pueden multiplicar las distancias de parada.",
          ],
        },
        {
          id: 'relative',
          title: "Movimiento relativo",
          summary: "Depende de quién esté mirando",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Marcos de referencia",
              body: r`Siéntate en un tren que se mueve a 30 m/s y camina hacia adelante a 1 m/s. En relación con el tren te mueves a 1 m/s; con respecto al suelo, 31 m/s. Las velocidades siempre se miden **en relación** con algo, un **marco de referencia**.

A velocidades cotidianas, las velocidades se suman como vectores: velocidad relativa al suelo = su velocidad relativa al tren + velocidad del tren relativa al suelo.`,
            },
            {
              type: 'numeric',
              title: "De frente",
              prompt: r`Dos trenes que circulan por la misma vía se dirigen uno hacia el otro a 30 m/s y 20 m/s, separados por 1 km. ¿Cuántos segundos faltarían para que se encontraran?`,
              unit: 's',
              answer: 20,
              wrong: [{ v: 100, why: "Se acercan entre sí a 30 + 20 = 50 m/s, no a 10 m/s." }, { v: 33.3, tol: 0.1, why: "Ambos trenes se mueven: la distancia se cierra a 50 m/s." }],
              explain: r`En relación con un tren, el otro se acerca a $30 + 20 = 50$ m/s. La brecha de 1000 m se cierra en $\frac{1000}{50} = 20$ s.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cruzando el rio",
              prompt: r`Un barco se mueve a 4 m/s a través del agua; el río fluye a 3 m/s hacia la derecha. Elige el ángulo para apuntar el barco río arriba de modo que viaje **en línea recta** hacia la orilla opuesta.`,
              widget: {
                kind: 'graph', xmin: -4.5, xmax: 4.5, ymin: -0.8, ymax: 4.6, grid: false, axes: false, equal: true, maxWidth: 480,
                params: { th: { min: 0, max: 80, step: 0.5, value: 20, label: "ángulo aguas arriba", color: 'blue', format: (v) => `${v.toFixed(1)}°` } },
                extra: ({ plot, p, s, arrow }) => {
                  const bx = -4 * Math.sin(p.th * D2R), by = 4 * Math.cos(p.th * D2R);
                  const rx = bx + 3, ry = by;
                  const A = (x1, y1, x2, y2, c, w) => arrow(plot.X(x1), plot.Y(y1), plot.X(x2), plot.Y(y2), { color: `var(--${c})`, width: w, head: 12 });
                  return [
                    s('rect', { x: plot.X(-4.5), y: plot.Y(4.3), width: plot.X(4.5) - plot.X(-4.5), height: plot.Y(-0.3) - plot.Y(4.3), class: 'fl-blue-soft', opacity: 0.5 }),
                    A(0, 0, bx, by, 'blue', 4), A(bx, by, rx, ry, 'teal', 4), A(0, 0, rx, ry, 'coral', 5),
                    s('text', { x: plot.X(bx / 2) - 10, y: plot.Y(by / 2), class: 'lbl', 'text-anchor': 'end', style: 'fill: var(--blue)', text: "barco" }),
                    s('text', { x: plot.X(bx + 1.5), y: plot.Y(by) - 10, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--teal)', text: "actual" }),
                  ];
                },
                readout: (p) => {
                  const side = 3 - 4 * Math.sin(p.th * D2R);
                  return Math.abs(side) < 0.05 ? "El coral resultante apunta **en línea recta**." : `El barco se desplaza ${side > 0 ? "aguas abajo" : "aguas arriba"} a ${Math.abs(side).toFixed(2)} m/s.`;
                },
                goal: (p) => Math.abs(3 - 4 * Math.sin(p.th * D2R)) < 0.05,
                hint: r`El componente aguas arriba del barco, $4\sin\theta$, debe cancelar la corriente de 3 m/s.`,
                solution: { th: 48.5 },
              },
              explain: r`Necesitas $4\sin\theta = 3$, entonces $\theta = \sin^{-1} 0.75 \approx 48.6°$. El barco avanza diagonalmente por el agua, pero en relación con las orillas se mueve en línea recta, a $4\cos\theta \approx 2.65$ m/s.`,
            },
            {
              type: 'numeric',
              title: "Hora de cruzar",
              prompt: r`El río tiene 60 m de ancho y el barco lo cruza en línea recta a 2,65 m/s. ¿Cuánto dura el cruce? (El segundo más cercano).`,
              unit: 's',
              answer: 23,
              tol: 0.6,
              wrong: [{ v: 15, why: "Sólo la parte de la velocidad del barco que cruza el río (2,65 m/s) lo lleva a través." }],
              explain: r`$\frac{60}{2.65} \approx 23$ s. (Si el barco simplemente apuntara en línea recta, cruzaría más rápido, en 15 s, pero aterrizaría 45 m río abajo.)`,
            },
            {
              type: 'mcq',
              title: "Lluvia inclinada",
              prompt: r`La lluvia cae directamente en un día sin viento. ¿Por qué parece inclinarse hacia usted cuando conduce?`,
              choices: [
                { t: "En relación con el automóvil, la lluvia tiene una velocidad horizontal hacia usted igual a la velocidad del automóvil.", ok: true },
                { t: "El movimiento del coche crea un viento que arrastra la lluvia.", why: "Se perturba algo de aire, pero el efecto principal es simplemente la velocidad relativa: en tu fotograma, la lluvia se mueve hacia atrás." },
                { t: "Es una ilusión óptica provocada por el parabrisas.", why: "Es un movimiento relativo real, la misma razón por la que inclinas un paraguas hacia adelante cuando caminas." },
              ],
              explain: r`En el marco del automóvil, velocidad de la lluvia = (velocidad de la lluvia sobre el suelo) − (velocidad del automóvil): hacia abajo ** y ** hacia atrás. Cuanto más rápido conduces, más inclinado parece.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Volando en el viento",
              prompt: r`Un avión vuela 600 km hasta una ciudad y regresa a una velocidad de 300 km/h. En comparación con un día sin viento, ¿un viento constante de 60 km/h que sopla a lo largo de la ruta hace que el viaje de ida y vuelta sea más corto, más largo o igual?`,
              choices: [
                { t: "más largo", ok: true },
                { t: "Lo mismo: el viento de cola y el viento de cara se cancelan", why: r`No se cancelan a tiempo: con el viento, $\frac{600}{360} = 1.67$ h; en contra, $\frac{600}{240} = 2.5$ h. Total 4,17 h frente a 4 h.` },
                { t: "más corto", why: "El avión pasa más tiempo luchando contra el viento en contra del que gana con el viento de cola." },
              ],
              explain: r`Sin viento: $2 \times \frac{600}{300} = 4$ h. Con viento: $\frac{600}{360} + \frac{600}{240} = 1.67 + 2.5 = 4.17$ h. El avión pasa **más tiempo** con viento en contra que con viento de cola, por lo que cualquier viento a lo largo de la ruta alarga el viaje de ida y vuelta.`,
            },
            {
              type: 'explain',
              title: 'Alcanzar a un móvil que lleva ventaja',
              body: r`Un tranvía parte 24 m por delante de una bicicleta y sigue a 3 m/s. La bicicleta parte del reposo, acelera a 2 m/s² durante 4 s y mantiene después los 8 m/s alcanzados. Mide $t$ desde la salida de la bicicleta y $x$ desde su punto de partida.

Al cumplirse 4 s, la bicicleta está en $x=16$ m y el tranvía en $x=36$ m. En esos primeros segundos la bicicleta solo recupera terreno después de superar los 3 m/s del tranvía. Todavía quedan 20 m por cerrar. En el segundo tramo, la velocidad de acercamiento es constante e igual a $8-3=5$ m/s. Tarda otros 4 s en cubrir la diferencia: el alcance ocurre a los 8 s, en $x=48$ m.`,
            },
            {
              type: 'numeric',
              title: 'Una ventaja que se mantiene o disminuye',
              prompt: r`Dos carros circulan a 5 m/s por vías paralelas en el mismo sentido. El delantero lleva 27 m de ventaja. Durante 2 s mantienen sus velocidades. Después, solo el trasero acelera a 1,5 m/s² de forma constante. ¿Cuántos segundos después del inicio de la observación quedan a la par?`,
              unit: 's', answer: 8,
              wrong: [{ v: 6, why: 'El reloj común incluye los dos segundos iniciales durante los que se mantiene la separación.' }],
              explain: r`La ventaja sigue siendo de 27 m cuando comienza la aceleración. Desde ese instante el trasero recupera $\tfrac12\cdot1{,}5u^2$ metros en $u$ segundos porque sus velocidades iniciales eran iguales. Al igualar esa distancia a 27 m sale $u=6$ s. El reloj común marca $2+6=8$ s. El delantero está en $27+5\cdot8=67$ m desde la posición inicial del trasero.`,
            },
          ],
          recap: [
            "Las velocidades se miden en relación con un marco de referencia.",
            "Las velocidades relativas se suman como vectores (a velocidades cotidianas).",
            "Para cruzar un río en línea recta, apunte río arriba para cancelar la corriente.",
          ],
        },
      ],
    },
  ],
};
