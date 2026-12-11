import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const f2 = (v) => (Math.round(v * 100) / 100).toString();

const DEG = Math.PI / 180;

// Galperin's billiards: a light block between a wall and a heavy block; every collision is perfectly elastic
const CLACK_CACHE = {};
const clacks = (M) => CLACK_CACHE[M] || (CLACK_CACHE[M] = (() => {
  let x1 = 1, v1 = 0, x2 = 2, v2 = -1, t = 0, n = 0;
  const w1 = 0.25, ev = [{ t, x1, v1, x2, v2, n }];
  for (let it = 0; it < 100000; it++) {
    const tc = v1 > v2 ? (x2 - (x1 + w1)) / (v1 - v2) : Infinity, tw = v1 < 0 ? x1 / -v1 : Infinity;
    if (tc === Infinity && tw === Infinity) break;
    if (tc <= tw) {
      x1 += v1 * tc; x2 += v2 * tc; t += tc;
      [v1, v2] = [((1 - M) * v1 + 2 * M * v2) / (1 + M), (2 * v1 + (M - 1) * v2) / (1 + M)];
    } else { x1 = 0; x2 += v2 * tw; t += tw; v1 = -v1; }
    ev.push({ t, x1, v1, x2, v2, n: ++n });
    if (v1 >= 0 && v2 >= v1) break;
  }
  return ev;
})());
const clackAt = (M, t) => {
  const ev = clacks(M);
  let lo = 0, hi = ev.length - 1;
  if (t >= ev[hi].t) lo = hi;
  else while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ev[m].t <= t) lo = m; else hi = m; }
  const e = ev[lo], dt = t - e.t;
  return { x1: e.x1 + e.v1 * dt, x2: e.x2 + e.v2 * dt, n: e.n };
};

// launched at (12, 16) m/s; at the top it bursts into 8 pieces of different masses, each with the same momentum kick (6 kg·m/s) in its own direction
const FW_M = [1, 2, 1, 3, 2, 1, 1, 2];
const FW_TOP = 16 / 9.8;
const fireworkAt = (t) => {
  const tEnd = FW_TOP + 1.13;
  const tt = Math.min(t, tEnd);
  if (tt <= FW_TOP) return { burst: false, tt, pieces: [[12 * tt, 16 * tt - 4.9 * tt * tt]] };
  const tau = tt - FW_TOP, x0 = 12 * FW_TOP, y0 = 16 * FW_TOP - 4.9 * FW_TOP * FW_TOP;
  return { burst: true, tt, tau, pieces: FW_M.map((m, k) => { const a = (k * Math.PI) / 4, dvx = (6 / m) * Math.cos(a), dvy = (6 / m) * Math.sin(a); return [x0 + (12 + dvx) * tau, y0 + dvy * tau - 4.9 * tau * tau]; }) };
};

export default {
  id: 'momentum',
  subject: 'physics',
  title: "Cantidad de movimiento y colisiones",
  level: "Intermedio",
  cover: 'momentum',
  tagline: "Choques, retrocesos y cohetes: la cantidad que nunca cambia.",
  description: r`¿Por qué un camión lento golpea más fuerte que una pelota de tenis rápida? Aprenda sobre cantidad de movimiento y impulso, choque carros en colisiones pegajosas y rebotantes, vea por qué cantidad de movimiento siempre se conserva, realice un seguimiento de las colisiones indirectas en una mesa de billar y encuentre el centro de masa que se mueve serenamente en cada explosión.`,
  prereq: "Fuerzas y leyes de Newton, y Energía",
  chapters: [
    {
      title: "Cantidad de movimiento",
      summary: "Masa en movimiento y el impulso que lo cambia.",
      lessons: [
        {
          id: 'impulse',
          title: "Cantidad de movimiento & impulso",
          summary: "p = mv y FΔt = Δp",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Cantidad de movimiento",
              body: r`**cantidad de movimiento** es
$$p = m\,v$$
medido en kg·m/s. Al igual que la velocidad, tiene una **dirección**: en una dimensión, el signo te indica en qué dirección.

Newton escribió originalmente su segunda ley en términos de cantidad de movimiento: la fuerza neta es igual a la tasa de cambio de cantidad de movimiento, $F = \frac{\Delta p}{\Delta t}$. Para una masa constante, esto es lo mismo que $F = ma$.`,
            },
            {
              type: 'mcq',
              title: "Más difícil de detener",
              prompt: "¿Qué es más difícil de detener: un automóvil de 1500 kg que rueda a 2 m/s o una pelota de tenis de 0,06 kg lanzada a 50 m/s?",
              choices: [
                { t: "el auto", ok: true },
                { t: "la pelota de tenis", why: r`La pelota es rápida, pero pequeña. Multiplica la masa por la velocidad: $0.06 \times 50 = 3$ para la pelota versus $1500 \times 2 = 3000$ para el auto.` },
                { t: "Son igualmente difíciles de detener", why: "Compara masa × velocidad para cada uno." },
              ],
              explain: r`Lo que importa es **cantidad de movimiento**, masa multiplicada por la velocidad. El auto lento tiene 1000 veces el cantidad de movimiento de la bola rápida.`,
            },
            {
              type: 'numeric',
              title: "Calcular",
              prompt: "¿Cuál es el cantidad de movimiento de un corredor de 70 kg que se mueve a 8 m/s?",
              unit: 'kg·m/s',
              answer: 560,
              wrong: [{ v: 8.75, tol: 0.01, why: r`Multiplicar: $p = mv$.` }, { v: 2240, why: r`cantidad de movimiento es $mv$, no $\tfrac12 mv^2$ (eso es energía cinética) o $mv^2$.` }],
              explain: r`$p = mv = 70 \times 8 = 560$ kg·m/s.`,
            },
            {
              type: 'explain',
              title: "Impulso",
              body: r`Al reorganizar $F = \frac{\Delta p}{\Delta t}$ se obtiene **impulso**:
$$F\,\Delta t = \Delta p$$
Para cambiar el cantidad de movimiento de algo en una cantidad determinada, puedes usar una fuerza grande durante un tiempo breve o una fuerza pequeña durante un tiempo prolongado.

Esa es la idea detrás de las bolsas de aire, las zonas de deformación, doblar las rodillas al aterrizar y atrapar un huevo dejando que las manos se muevan hacia atrás con él. Al alargar el tiempo se reduce la fuerza.`,
            },
            {
              type: 'mcq',
              title: "Bolsas de aire",
              prompt: "En caso de accidente, su cantidad de movimiento cae a cero en cualquier sentido. ¿Cómo te protege un airbag?",
              choices: [
                { t: "Hace que la parada tarde más tiempo, por lo que la fuerza sobre ti es menor.", ok: true },
                { t: "Reduce tu cambio en cantidad de movimiento", why: "Aún pasas de velocidad máxima a cero, por lo que Δp es el mismo. El airbag cambia la *hora*." },
                { t: "Te empuja hacia atrás antes del choque.", why: "Las bolsas de aire se inflan en el propio choque y su función es amortiguarlo, no empujarlo." },
              ],
              explain: r`$F = \frac{\Delta p}{\Delta t}$. El $\Delta p$ es fijo, pero el airbag podría alargar el tiempo de parada de unos pocos milisegundos (golpeando el tablero) a decenas de milisegundos, reduciendo la fuerza máxima varias veces.`,
            },
            {
              type: 'numeric',
              title: "Atrapar",
              prompt: "Una pelota de 0,15 kg llega a 30 m/s y es atrapada, deteniéndose en 0,05 s. ¿Qué fuerza promedio actúa sobre la mano del receptor?",
              unit: 'N',
              answer: 90,
              wrong: [
                { v: 4.5, why: r`Ese es el cambio en cantidad de movimiento. Dividir por el tiempo: $F = \Delta p / \Delta t$.` },
                { v: 0.225, tol: 0.001, why: r`Divide por el tiempo, no multipliques.` },
              ],
              explain: r`$\Delta p = 0.15 \times 30 = 4.5$ kg·m/s. $F = \frac{4.5}{0.05} = 90$ N. Si el receptor deja que su mano se mueva hacia atrás de modo que la captura tarde 0,15 s, la fuerza cae a 30 N.`,
            },
            {
              type: 'interactive',
              title: "Salvando un huevo",
              body: r`Un huevo de 60 g golpea a 5 m/s, por lo que debe perder cantidad de movimiento $0.06 \times 5 = 0.3$ N·s: el área bajo la gráfica fuerza-tiempo. Si la fuerza sube y baja como un triángulo, la fuerza máxima es $2 \times \text{impulso} / \text{tiempo}$. El huevo se rompe por encima de unos **25 N**. Encuentra el tiempo de parada más corto que lo salve.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 120, grid: false, height: 260, axes: { xlabel: "tiempo (ms)", ylabel: "fuerza (norte)", xticks: 10, yticks: 20 },
                params: { t: { min: 5, max: 60, step: 1, value: 10, label: "detener el tiempo", color: 'coral', format: (v) => `${v} ms` } },
                curves: [{ f: () => 25, color: 'coral', dash: true }],
                under: ({ plot, p, s }) => { const F = (2 * 0.3) / (p.t / 1000); return [s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(p.t / 2)} ${plot.Y(Math.min(F, 125))} L${plot.X(p.t)} ${plot.Y(0)} Z`, class: F > 25 ? 'fl-coral-soft' : 'fl-teal-soft', stroke: F > 25 ? 'var(--coral)' : 'var(--teal)', 'stroke-width': 2.5 })]; },
                readout: (p) => { const F = (2 * 0.3) / (p.t / 1000); return `área = 0,3 N·s · fuerza máxima **${F.toFixed(1)} N** · ${F > 25 ? "grietas" : "sobrevive"}`; },
                goal: (p) => p.t === 24,
                hint: "Pico = 2 × 0,3 / t debe ser como máximo 25 N.",
                solution: { t: 24 },
              },
              explain: r`$t = 2 \times 0.3 / 25 = 0.024$ s: **24 ms**. El área (impulso) está fijada por el cantidad de movimiento del huevo; estirar el tiempo aplasta la cima. Un cojín, una zona de deformación o las rodillas dobladas funcionan de la misma manera.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Rebote versus parada",
              prompt: "Una pelota golpea una pared a 10 m/s. En el caso A, se detiene en seco. En el caso B, rebota hacia atrás a 10 m/s. ¿En qué caso el impulso desde la pared es más grande?",
              choices: [
                { t: "B, el rebote: dos veces más grande", ok: true },
                { t: "A, parando", why: r`Al detenerse, la velocidad cambia en 10 m/s. El rebote lo cambia de $+10$ a $-10$: un cambio de 20 m/s.` },
                { t: "Son iguales", why: "Revertir la velocidad es un cambio mayor que simplemente detenerse." },
              ],
              explain: r`El impulso es $\Delta p = m\,\Delta v$. Parada: $\Delta v = 0 - 10 = -10$. Recuperandose: $\Delta v = -10 - 10 = -20$. Para rebotar se necesita el doble de impulso, porque la pared tiene que detener la pelota **y** lanzarla hacia atrás.`,
            },
          ],
          recap: [
            r`cantidad de movimiento $p = mv$ tiene una dirección.`,
            r`impulso $F\Delta t = \Delta p$: un tiempo de parada mayor significa una fuerza menor.`,
            "Rebotar implica un cambio mayor en cantidad de movimiento que detenerse.",
          ],
        },
        {
          id: 'conservation-momentum',
          title: "Conservación de cantidad de movimiento",
          summary: "El total nunca cambia",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Conservación de cantidad de movimiento",
              body: r`::: key
Si ninguna fuerza externa actúa sobre un sistema, su cantidad de movimiento total permanece constante.
:::

¿Por qué? Dentro del sistema, las fuerzas se presentan en pares de la tercera ley. Cada empujón que recibe una parte, otra parte lo hace en la dirección opuesta, exactamente durante el mismo tiempo. Sus cambios cantidad de movimiento se cancelan.

Esta ley se mantiene incluso cuando la energía parece desvanecerse en calor o sonido. Es una de las leyes más fundamentales de la física.`,
            },
            {
              type: 'mcq',
              title: "Separar",
              body: r`Dos patinadores se quedan quietos sobre hielo sin fricción y luego se empujan entre sí. Uno tiene el doble de masa que el otro.`,
              prompt: "¿Cómo se comparan sus velocidades después?",
              choices: [
                { t: "El patinador más ligero se mueve el doble de rápido", ok: true },
                { t: "Se mueven a la misma velocidad", why: "Obtienen empujes iguales y opuestos (tercera ley), es decir, momentos iguales y opuestos, pero masas diferentes." },
                { t: "El patinador más pesado se mueve más rápido.", why: "El mismo empujón le da al patinador más ligero una mayor velocidad." },
              ],
              explain: r`Se empujan entre sí con fuerzas iguales y opuestas durante el mismo tiempo, por lo que obtienen momentos iguales y opuestos: $m v_1 = 2m\,v_2$, que significa $v_1 = 2v_2$. Su cantidad de movimiento total era cero antes y sigue siendo cero después.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Mira el total",
              body: r`Envía el carrito azul al rojo. Prueba diferentes masas y velocidades y observe el **cantidad de movimiento** total antes y después.`,
              widget: {
                kind: 'collide', e: 0.6,
                params: { m1: { min: 1, max: 6, step: 1, value: 2, label: '$m_1$' }, m2: { min: 1, max: 6, step: 1, value: 4, label: '$m_2$' }, v1: { min: 0.5, max: 4, step: 0.5, value: 3, label: '$v_1$' } },
              },
              after: "Elijas lo que elijas, el cantidad de movimiento total (el primer número) es el mismo después de la colisión que antes. La energía cinética suele disminuir.",
            },
            {
              type: 'numeric',
              title: "Retroceso",
              body: r`Un rifle de 4 kg dispara una bala de 0,01 kg a 400 m/s. El rifle y la bala comienzan en reposo.`,
              prompt: "¿Qué tan rápido retrocede el rifle?",
              unit: 'm/s',
              answer: 1,
              wrong: [
                { v: 400, why: "El rifle es 400 veces más pesado que la bala, por lo que se mueve 400 veces más lento." },
                { v: 1600, why: r`Utiliza la conservación cantidad de movimiento: $0.01 \times 400 = 4 \times v$.` },
              ],
              explain: r`El total cantidad de movimiento comienza en cero: $0.01 \times 400 = 4 \times v_\text{fusil}$, por lo que $v_\text{fusil} = 1$ m/s, al revés. Esa es la "patada" contra tu hombro.`,
            },
            {
              type: 'mcq',
              title: "Cohetes",
              prompt: "¿Cómo acelera un cohete en el espacio vacío?",
              choices: [
                { t: "Lanza el escape hacia atrás y gana igual cantidad de movimiento hacia adelante.", ok: true },
                { t: "El escape empuja contra el aire detrás de él.", why: "No hay aire en el espacio. La conservación del cantidad de movimiento es todo lo que necesita un cohete." },
                { t: "No puede: los cohetes necesitan algo para impulsarse", why: "El cohete empuja su propio escape. El cantidad de movimiento total del cohete más el escape sigue siendo el mismo." },
              ],
              explain: r`Rocket plus exhaust es un sistema cerrado con cantidad de movimiento total constante. El escape rápido que retrocede significa que el cohete debe ganar cantidad de movimiento hacia adelante. Es exactamente el retroceso de un rifle, disparando continuamente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Salto en barco",
              body: r`Una persona de 60 kg salta desde la parte trasera de un barco de 120 kg en reposo, saliendo a 3 m/s.`,
              prompt: "¿A qué velocidad avanza el barco? (Ignore la resistencia del agua).",
              unit: 'm/s',
              answer: 1.5,
              wrong: [{ v: 6, why: r`El barco es más pesado, por lo que se mueve *más lento*: $60 \times 3 = 120 \times v$.` }, { v: 3, why: "El barco tiene el doble de masa, por lo que alcanza la mitad de velocidad." }],
              explain: r`$60 \times 3 = 120 \times v$, entonces $v = 1.5$ m/s. Cualquiera que haya bajado de un pequeño barco a un muelle ha sentido que el barco se alejaba.`,
            },
          ],
          recap: [
            "Sin fuerza externa, el cantidad de movimiento total de un sistema permanece constante.",
            "Retroceso: cuando las piezas parten del reposo y se separan, obtienen momentos iguales y opuestos.",
            "Los cohetes funcionan mediante conservación cantidad de movimiento, incluso en el espacio vacío.",
          ],
        },
      ],
    },
    {
      title: "Colisiones",
      summary: "Pegajoso y saltarín.",
      lessons: [
        {
          id: 'sticky',
          title: "Colisiones pegajosas",
          summary: "Perfectamente inelástico",
          icon: 'hand',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Permanecer unidos",
              body: r`Un carro de 2 kg que se mueve a 3 m/s choca contra un carro de 1 kg en reposo. Se mantienen unidos.`,
              prompt: "¿Qué tan rápido se mueven juntos después?",
              unit: 'm/s',
              answer: 2,
              wrong: [
                { v: 3, why: "La masa combinada es mayor, por lo que la velocidad compartida debe ser menor." },
                { v: 1.5, why: r`El cantidad de movimiento total es $2 \times 3 = 6$ y la masa total es 3 kg, por lo que $6/3$.` },
              ],
              explain: r`cantidad de movimiento antes: $2 \times 3 = 6$ kg·m/s. Después: $(2 + 1)\,v = 6$, entonces $v = 2$ m/s.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Carros pegajosos",
              body: r`Estos carros se pegan entre sí al impactar. Compara la energía cinética antes y después.`,
              widget: {
                kind: 'collide', e: 0,
                params: { m1: { min: 1, max: 6, step: 1, value: 2, label: '$m_1$' }, m2: { min: 1, max: 6, step: 1, value: 1, label: '$m_2$' }, v1: { min: 1, max: 4, step: 0.5, value: 3, label: '$v_1$' } },
              },
              after: "El cantidad de movimiento se conserva, pero desaparece parte de la energía cinética. Entra en calor, sonido y dobla los carros.",
            },
            {
              type: 'explain',
              title: "Colisiones perfectamente inelásticas",
              body: r`Cuando los objetos se pegan:
$$v_\text{final} = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$$
cantidad de movimiento se conserva. La energía cinética **no**: una colisión pegajosa pierde la mayor energía cinética que permite la conservación cantidad de movimiento.`,
            },
            {
              type: 'numeric',
              title: "Energía perdida",
              prompt: "En la colisión de calentamiento (2 kg a 3 m/s se pegan a 1 kg en reposo, luego ambos se mueven a 2 m/s), ¿cuánta energía cinética se pierde?",
              unit: 'J',
              answer: 3,
              wrong: [
                { v: 9, why: "Esa es la energía cinética anterior. Resta la energía cinética después de (6 J)." },
                { v: 6, why: "Esa es la energía cinética posterior. Réstalo de los 9 J anteriores." },
              ],
              explain: r`Antes: $\tfrac12 (2)(3^2) = 9$ J. Después: $\tfrac12 (3)(2^2) = 6$ J. Perdido: 3 J, un tercio del original.`,
            },
            {
              type: 'numeric',
              title: "De frente",
              body: r`Un automóvil de 1000 kg que se mueve hacia el este a 20 m/s choca de frente con un automóvil de 1500 kg que se mueve hacia el oeste a 10 m/s. Se cierran entre sí. (Toma el este como positivo).`,
              prompt: "¿Cuál es su velocidad justo después del choque?",
              unit: 'm/s',
              answer: 2,
              wrong: [
                { v: 14, why: r`El oeste es la dirección negativa: el cantidad de movimiento del segundo coche es el $-15{,}000$.` },
                { v: 15, why: "Utiliza cantidad de movimiento, no solo velocidades." },
              ],
              explain: r`Total cantidad de movimiento: $1000(20) + 1500(-10) = 20{,}000 - 15{,}000 = 5000$ kg·m/s. Dividir por 2500 kg: $v = +2$ m/s, lentamente hacia el este.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Péndulo balístico",
              body: r`Una bala de 0,01 kg impacta en un bloque de madera de 2 kg que cuelga de cuerdas y se clava en él. El bloque (con la bala dentro) se eleva 0,05 m. ($g = 9.8$m/s²)`,
              widget: {
                kind: 'figure', h: 240, label: "Una bala impacta en un bloque colgante, que se eleva 0,05 m.", maxWidth: 480,
                draw: () => {
                  const top = 30, P = [330, top], L = 160, ang = 0.42, B0 = [330, top + L], B1 = [330 + L * Math.sin(ang), top + L * Math.cos(ang)];
                  return [Dw.box(230, top - 14, 200, 14, 'ink-3', { rx: 2 }), Dw.seg([P[0] - 20, P[1]], [B0[0] - 20, B0[1] - 20], { color: 'ink-3', width: 1.5, dash: '4 5' }), Dw.seg([P[0] + 20, P[1]], [B0[0] + 20, B0[1] - 20], { color: 'ink-3', width: 1.5, dash: '4 5' }),
                    Dw.box(B0[0] - 30, B0[1] - 20, 60, 40, 'amber', { soft: true, stroke: 'ink-3', rx: 4 }),
                    Dw.seg([P[0] - 20, P[1]], [B1[0] - 20, B1[1] - 20], { width: 2 }), Dw.seg([P[0] + 20, P[1]], [B1[0] + 20, B1[1] - 20], { width: 2 }), Dw.box(B1[0] - 30, B1[1] - 20, 60, 40, 'amber', { soft: true, stroke: 'ink', rx: 4 }),
                    Dw.box(100, B0[1] - 4, 26, 8, 'ink', { rx: 3 }), Dw.pointer(132, B0[1], 200, B0[1], 'coral', 3), Dw.label(110, B0[1] - 16, "¿bala 0,01 kg: velocidad ?", { size: 13, anchor: 'start', color: 'coral' }),
                    Dw.label(B0[0], B0[1] + 38, "bloque de 2 kg", { size: 13 }), Dw.seg([B1[0] + 44, B1[1] + 20], [B1[0] + 44, B0[1] + 20], { width: 1.5 }), Dw.label(B1[0] + 52, (B1[1] + B0[1]) / 2 + 24, "se eleva 0,05 m", { size: 13, anchor: 'start' })];
                },
              },
              prompt: "¿A qué velocidad iba la bala?",
              unit: 'm/s',
              answer: 201 * Math.sqrt(2 * 9.8 * 0.05),
              tol: 1,
              wrong: [{ v: Math.sqrt(2 * 9.8 * 0.05), tol: 0.02, why: r`Esa es la velocidad del bloque justo después del impacto. Utilice cantidad de movimiento para volver a la viñeta: $0.01\,v = 2.01 \times 0.99$.` }],
              hint: r`Dos pasos: la energía da la velocidad del bloque después del impacto, $v = \sqrt{2gh}$. Luego cantidad de movimiento da la velocidad de la bala.`,
              explain: r`**Oscilación hacia arriba (energía):** $v_\text{después} = \sqrt{2 \times 9.8 \times 0.05} \approx 0.99$ m/s.
**Impacto (cantidad de movimiento):** $0.01\,v_b = 2.01 \times 0.99$, entonces $v_b \approx 199$ m/s.

La energía **no** se conserva en el impacto en sí (es pegajosa), pero sí durante el balanceo. Antes de los cronómetros electrónicos, así se medía la velocidad de las balas.`,
            },
          ],
          recap: [
            r`Colisiones pegajosas: $v = \frac{m_1v_1 + m_2v_2}{m_1 + m_2}$.`,
            "cantidad de movimiento siempre se conserva en una colisión. La energía cinética se pierde en los inelásticos.",
            "Observa las señales de objetos que se mueven en direcciones opuestas.",
          ],
        },
        {
          id: 'bouncy',
          title: "Colisiones rebotantes",
          summary: "Colisiones elásticas",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "La cuna de Newton",
              body: r`En una cuna de Newton, se retira una bola de acero y se deja que se balancee hacia las demás.`,
              prompt: "¿Qué ocurre?",
              choices: [
                { t: "Una bola sale volando por el otro lado aproximadamente a la misma velocidad.", ok: true },
                { t: "Dos bolas salen volando a la mitad de velocidad.", why: r`Eso conservaría cantidad de movimiento ($2 \times \tfrac12 = 1$), pero reduciría a la mitad la energía cinética. Las bolas de acero rebotan casi perfectamente, por lo que conservan su energía.` },
                { t: "Todas las bolas se mueven juntas lentamente.", why: "Sería una colisión complicada. Las bolas de acero rebotan." },
              ],
              explain: r`Sólo "una bola a la misma velocidad" conserva **tanto** cantidad de movimiento como la energía cinética. En colisiones casi perfectamente elásticas (**elásticas**), ambas cantidades se conservan.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Carros elásticos",
              body: r`Estos carros tienen parachoques perfectamente elásticos. Prueba primero con masas iguales, luego un carro pesado golpeando a uno liviano, luego un carro liviano golpeando a uno pesado.`,
              widget: {
                kind: 'collide', e: 1,
                params: { m1: { min: 1, max: 6, step: 1, value: 2, label: '$m_1$' }, m2: { min: 1, max: 6, step: 1, value: 2, label: '$m_2$' }, v1: { min: 1, max: 4, step: 0.5, value: 3, label: '$v_1$' } },
              },
              after: "Con masas iguales, los carros intercambian velocidades: el que se mueve se detiene en seco y el otro toma su velocidad. Tanto cantidad de movimiento como la energía cinética permanecen iguales.",
            },
            {
              type: 'explain',
              title: "Colisiones elásticas",
              body: r`En una colisión **elástica**, tanto cantidad de movimiento como la energía cinética se conservan. Para una masa en movimiento $m_1$ (velocidad $v$) que golpea $m_2$ en reposo, al resolver ambas ecuaciones se obtiene
$$v_1' = \frac{m_1 - m_2}{m_1 + m_2}\,v, \qquad v_2' = \frac{2m_1}{m_1 + m_2}\,v$$
- Masas iguales: $v_1' = 0$ y $v_2' = v$. Se intercambian.
- Muy fuerte impacta ligero: el ligero dispara casi a $2v$.
- El ligero golpea muy fuerte: el ligero rebota casi a $v$.`,
            },
            { /*anim:momentum*/
              type: 'explain',
              kicker: "Explora",
              title: "Contando clacks",
              body: r`Un rompecabezas encontrado por Gregory Galperin en 2003. Un bloque pesado se desliza hacia uno liviano que se encuentra cerca de una pared. Todo está libre de fricción y cada colisión es perfectamente elástica. Cuenta **todas** las colisiones (bloque contra bloque y bloque de luz contra la pared) hasta que los bloques se separen para siempre.`,
              widget: {
                kind: 'graph', xmin: -0.25, xmax: 4.6, ymin: -0.15, ymax: 1.0, grid: false, axes: false, height: 200,
                animate: { param: 't', speed: 0.45, max: 10, autoplay: true },
                params: { m: { min: 0, max: 2, step: 1, value: 1, label: "bloque pesado", color: 'blue', format: (v) => ["1 kg (igual que el light)", '100 kg', '10,000 kg'][v] } },
                extra: ({ plot, p, s }) => {
                  const M = [1, 100, 10000][p.m], { x1, x2 } = clackAt(M, p.t), els = [];
                  els.push(s('line', { x1: plot.X(-0.2), x2: plot.X(4.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  els.push(s('rect', { x: plot.X(-0.2), y: plot.Y(0.95), width: plot.X(0) - plot.X(-0.2), height: plot.Y(0) - plot.Y(0.95), class: 'fl-muted' }));
                  const box = (x, w, h, cls, lab) => [s('rect', { x: plot.X(x), y: plot.Y(h), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(h), rx: 4, class: cls }), s('text', { x: plot.X(x + w / 2), y: plot.Y(h / 2) + 5, 'text-anchor': 'middle', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));font-weight:800;fill:#fff', text: lab })];
                  els.push(box(Math.min(x1, 4.6), 0.25, 0.25, 'fl-coral', '1'), box(Math.min(x2, 4.6), 0.6, 0.6, 'fl-blue', ['1', '100', '10⁴'][p.m]));
                  return els;
                },
                readout: (p) => { const M = [1, 100, 10000][p.m], { n } = clackAt(M, p.t), total = clacks(M).length - 1; return `colisiones hasta ahora: **${n}**${n === total ? " (no pasará más)" : ''}`; },
              },
              after: r`Con bloques iguales hay **3** colisiones. Con un bloque 100 veces más pesado quedan **31**; con 10.000 veces más pesado, **314**; luego 3141, 31415,… ¡los dígitos de $\pi$! La razón está oculta en las dos leyes de conservación. Trace las dos velocidades (adecuadamente escaladas) como un punto: la conservación de la energía la mantiene en un círculo, y cada colisión la mueve un pequeño paso fijo alrededor de ese círculo, alrededor de $\frac{1}{\sqrt{M}}$ radianes cuando el bloque pesado es $M$ veces más pesado. Aproximadamente $\pi\sqrt{M}$ de esos pasos encajan antes de que los bloques se separen.`,
            },
            {
              type: 'numeric',
              title: "Golpes pesados ligeros",
              prompt: "Un carro de 3 kg a 4 m/s golpea elásticamente a un carro de 1 kg en reposo. ¿A qué velocidad se mueve después el carro de 1 kg?",
              unit: 'm/s',
              answer: 6,
              wrong: [
                { v: 2, why: r`Esa es la velocidad del carro de 3 kg después: $\frac{3 - 1}{4} \times 4 = 2$. El carro ligero obtiene $\frac{2 \times 3}{4} \times 4$.` },
                { v: 3, why: r`Eso es lo que daría una colisión pegajosa. Las colisiones elásticas también conservan energía cinética.` },
                { v: 12, why: r`$v_2' = \frac{2m_1}{m_1 + m_2}v = \frac{6}{4} \times 4$.` },
              ],
              explain: r`$v_2' = \frac{2(3)}{3 + 1} \times 4 = 6$ m/s y $v_1' = \frac{3 - 1}{4} \times 4 = 2$ m/s. Marca cantidad de movimiento: $3(2) + 1(6) = 12 = 3(4)$. ✓ Consultar energía: $\tfrac12(3)(4) + \tfrac12(1)(36) = 6 + 18 = 24 = \tfrac12(3)(16)$. ✓`,
            },
            {
              type: 'interactive',
              title: "Detenerse en seco",
              body: r`Elige las masas de modo que el carro azul **se detenga por completo** después de una colisión elástica con el carro rojo en reposo.`,
              widget: {
                kind: 'collide', e: 1, needRun: true,
                params: { m1: { min: 1, max: 6, step: 1, value: 2, label: '$m_1$' }, m2: { min: 1, max: 6, step: 1, value: 5, label: '$m_2$' } },
                goal: (p, res) => (res && Math.abs(res.u1) < 1e-9 ? true : { ok: false, msg: !res ? "Pulsa Ir primero." : res.u1 > 0 ? "El carro azul siguió avanzando. Haz que el carrito rojo sea más pesado." : "El carro azul rebotó. Haz que el carro rojo sea más claro." }),
                solution: { m1: 3, m2: 3 },
              },
              explain: r`$v_1' = \frac{m_1 - m_2}{m_1 + m_2}v = 0$ exactamente cuando $m_1 = m_2$. Es por eso que una bola blanca puede detenerse en seco después de golpear de frente a otra bola en el billar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tirachinas de gravedad",
              body: r`Una sonda espacial pasa junto a un enorme planeta que se acerca a él, gira detrás del planeta y regresa por donde vino. Es como una pelota de ping-pong que rebota elásticamente en la parte delantera de un camión en movimiento.`,
              prompt: "¿Cómo cambia la velocidad de la sonda?",
              choices: [
                { t: "se acelera", ok: true },
                { t: "se ralentiza", why: "Rebotar en un objeto que se mueve hacia ti te aleja más rápido de lo que llegaste." },
                { t: "sigue igual", why: "En relación con el planeta, la velocidad es la misma antes y después. En relación con el Sol, el movimiento del planeta aumenta." },
              ],
              explain: r`En el marco del planeta, la sonda llega y sale a la misma velocidad (un "rebote" elástico). Pero el planeta se está moviendo, por lo que en el marco del Sol la sonda gana hasta el doble de la velocidad del planeta. La Voyager 2 utilizó tirachinas en Júpiter, Saturno y Urano para llegar a Neptuno.`,
            },
          ],
          recap: [
            "Las colisiones elásticas conservan tanto cantidad de movimiento como energía cinética.",
            "Masas iguales intercambian velocidades. La luz de alto impacto envía la luz a hasta 2v.",
            "Los tirachinas de gravedad son \"colisiones\" elásticas con planetas en movimiento.",
          ],
        },
      ],
    },
    {
      title: "Más allá de las líneas rectas",
      summary: "Colisiones indirectas y centro de masa.",
      lessons: [
        {
          id: 'glancing',
          title: "Colisiones de mirada",
          summary: "Cantidad de movimiento como vector",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Cantidad de movimiento tiene dirección",
              body: r`En dos dimensiones, cantidad de movimiento es un **vector**: se conserva por separado en cada dirección. La flecha cantidad de movimiento total antes de una colisión es igual a la flecha cantidad de movimiento total después.

Cuando una bola de billar en movimiento golpea una bola estacionaria descentrada, la bola objetivo se mueve a lo largo de la **línea que une los dos centros** en el momento del impacto (esa es la dirección del empujón que recibe).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Córtelo en el bolsillo",
              prompt: r`La bola blanca (blanca) se mueve hacia la derecha a 2 m/s. Elige el ángulo de la línea de centros en el impacto para que la bola objetivo (coral) se dirija **30° por encima** de la dirección original de la bola blanca, hacia la tronera.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.2, ymax: 2.4, grid: false, axes: false, maxWidth: 480,
                params: { a: { min: 0, max: 80, step: 1, value: 50, label: "línea de centros", color: 'coral', format: (v) => `${v}° arriba` } },
                extra: ({ plot, p, s, arrow }) => {
                  const th = p.a * DEG, vo = 2 * Math.cos(th), vc = 2 * Math.sin(th);
                  const v = (x0, y0, x1, y1, c, w = 4) => arrow(plot.X(x0), plot.Y(y0), plot.X(x1), plot.Y(y1), { color: `var(--${c})`, width: w, head: 12 });
                  return [
                    s('rect', { x: plot.X(-3), y: plot.Y(2.4), width: plot.X(3) - plot.X(-3), height: plot.Y(-2.2) - plot.Y(2.4), class: 'fl-teal-soft' }),
                    s('circle', { cx: plot.X(2.6 * Math.cos(30 * DEG)), cy: plot.Y(2.6 * Math.sin(30 * DEG)), r: 14, class: 'fl-ink' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(2.6 * Math.cos(30 * DEG)), y2: plot.Y(2.6 * Math.sin(30 * DEG)), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    v(-2.4, 0, -0.6, 0, 'ink-3', 2.5),
                    v(0, 0, vo * Math.cos(th), vo * Math.sin(th), 'coral'),
                    v(0, 0, vc * Math.sin(th), -vc * Math.cos(th), 'blue'),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 12, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(-0.32 * Math.cos(th)), cy: plot.Y(-0.32 * Math.sin(th)), r: 12, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 1.5 }),
                  ];
                },
                readout: (p) => {
                  const th = p.a * DEG;
                  return r`bola objetivo: $${(2 * Math.cos(th)).toFixed(2)}$ m/s en ${p.a}° arriba; bola blanca: $${(2 * Math.sin(th)).toFixed(2)}$ m/s en ${90 - p.a}° debajo`;
                },
                goal: (p) => p.a === 30,
                hint: "La bola objetivo siempre viaja a lo largo de la línea de centros.",
                solution: { a: 30 },
              },
              explain: r`Ajusta la línea de centros a 30°. La bola objetivo sale a $2\cos 30° \approx 1.73$ m/s a lo largo de ella, y la bola blanca a $2\sin 30° = 1$ m/s, a **90°** de la bola objetivo. Los jugadores de billar aprenden a esperar esta división en ángulo recto.`,
            },
            {
              type: 'numeric',
              title: "Comprueba el cantidad de movimiento",
              prompt: r`En ese tiro (masas iguales), la bola objetivo se mueve a 1,73 m/s a 30° por encima del eje x y la bola blanca a 1 m/s a 60° por debajo. ¿Cuál es la componente x total de la velocidad después de la colisión? (2 decimales.)`,
              unit: 'm/s',
              answer: 1.73 * Math.cos(30 * DEG) + 1 * Math.cos(60 * DEG),
              tol: 0.01,
              wrong: [{ v: 2.73, tol: 0.01, why: "Toma componentes: multiplica cada velocidad por el coseno de su ángulo." }],
              explain: r`$1.73\cos 30° + 1\cos 60° = 1.50 + 0.50 = 2.00$ m/s, igualando los 2 m/s originales de la bola blanca. Los componentes y se cancelan: $1.73\sin 30° - 1\sin 60° = 0.87 - 0.87 = 0$. cantidad de movimiento se conserva en ambas direcciones.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué 90°?",
              prompt: r`Para masas iguales en una colisión elástica (inicialmente en reposo), ¿por qué siempre se separan a 90°?`,
              choices: [
                { t: "La conservación de cantidad de movimiento y de la energía cinética juntas obliga a los vectores de velocidad a satisfacer a Pitágoras, lo que significa que son perpendiculares.", ok: true },
                { t: "porque las bolas son redondas", why: "La redondez marca la dirección del empuje; los 90° provienen de conservar tanto cantidad de movimiento como energía." },
                { t: "Es sólo aproximadamente cierto por coincidencia.", why: "Se deduce exactamente de las leyes de conservación (ignorando el giro y la fricción)." },
              ],
              explain: r`cantidad de movimiento: $\mathbf v = \mathbf v_1 + \mathbf v_2$. Energía: $v^2 = v_1^2 + v_2^2$. Al elevar al cuadrado el primero se obtiene $v^2 = v_1^2 + v_2^2 + 2\mathbf v_1 \cdot \mathbf v_2$, por lo que el producto escalar debe ser cero: perpendicular. Los físicos de partículas utilizan esta firma para reconocer colisiones entre partículas de igual masa, como los protones en las cámaras de burbujas.`,
            },
            {
              type: 'numeric',
              title: "Un corte fino",
              prompt: r`Ahora un corte fino: la bola blanca, a 2 m/s, simplemente corta la bola objetivo, por lo que la línea de centros está en $75°$ de su trayectoria. La bola objetivo se mueve a lo largo de esa línea en $2\cos 75°$. ¿Qué tan rápido es eso, en m/s? (2 decimales.)`,
              unit: 'm/s',
              answer: 2 * Math.cos(75 * DEG),
              tol: 0.01,
              wrong: [{ v: 2 * Math.sin(75 * DEG), tol: 0.01, why: r`Esa es la velocidad de la bola blanca después, $2\sin 75°$. La bola objetivo obtiene $2\cos 75°$.` }],
              explain: r`$2\cos 75° \approx 0.52$ m/s. La bola blanca mantiene la mayor parte de su velocidad, $2\sin 75° \approx 1.93$ m/s, desviada sólo por $15°$, todavía en $90°$ con respecto a la bola objetivo. Comprueba la energía: $0.52^2 + 1.93^2 \approx 4 = 2^2$ ✓. Los cortes finos apenas mueven la bola objetivo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un golpe frontal",
              prompt: r`Si la bola blanca golpea el punto muerto de la bola objetivo (línea de centros a 0°), ¿qué tan rápido se mueve la bola blanca después?`,
              unit: 'm/s',
              answer: 0,
              wrong: [{ v: 2, why: "La bola objetivo toma todos los cantidad de movimiento: 2 cos 0° = 2 m/s." }, { v: 1, why: r`La velocidad de la bola blanca es $2\sin 0° = 0$.` }],
              explain: r`Se detiene en seco y la bola objetivo se mueve a 2 m/s: el "disparo aturdidor" en el billar. Todo el cantidad de movimiento y la energía pasan de una bola a otra, como la cuna de Newton.`,
            },
          ],
          recap: [
            "En 2D, cantidad de movimiento se conserva en cada dirección por separado.",
            "La bola golpeada se mueve a lo largo de la línea de centros.",
            "Masas iguales, elásticas, una en reposo: se separan a 90°.",
          ],
        },
        {
          id: 'com',
          title: "Centro de masa",
          summary: "El punto que se mueve simplemente",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "El punto de equilibrio",
              body: r`El **centro de masa** de un sistema es la posición promedio ponderada en masa:
$$x_{\text{cm}} = \frac{m_1 x_1 + m_2 x_2 + \cdots}{m_1 + m_2 + \cdots}$$
El cantidad de movimiento total de un sistema es igual a su masa total multiplicada por la velocidad de su centro de masa. Entonces, cuando no actúan fuerzas externas, el centro de masa se mueve a una **velocidad constante**, por muy violentamente que vuelen las piezas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Equilibra la varilla",
              prompt: r`Una barra liviana de 6 m de largo tiene una masa de 2 kg en el extremo izquierdo y una masa de 4 kg en el extremo derecho. Arrastra el pivote hasta el centro de masa para que la varilla se equilibre.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 6.5, ymin: -1.2, ymax: 1.5, grid: false, axes: false, height: 200,
                params: { x: { min: 0, max: 6, step: 0.1, value: 3, slider: false } },
                points: [{ x: (p) => p.x, y: () => -0.35, drag: { x: 'x' }, color: 'violet', r: 9 }],
                extra: ({ plot, p, s }) => {
                  const torque = 2 * (0 - p.x) + 4 * (6 - p.x), tilt = Math.max(-12, Math.min(12, -torque * 2));
                  const cx = plot.X(p.x), cy = plot.Y(0);
                  return [
                    s('path', { d: `M${cx} ${cy + 6} l-14 26 h28 z`, class: 'fl-ink' }),
                    s('g', { transform: `rotate(${tilt} ${cx} ${cy})` },
                      s('line', { x1: plot.X(0), x2: plot.X(6), y1: cy, y2: cy, stroke: 'var(--ink)', 'stroke-width': 5 }),
                      s('rect', { x: plot.X(0) - 14, y: cy - 28, width: 28, height: 28, rx: 4, class: 'fl-blue' }),
                      s('rect', { x: plot.X(6) - 20, y: cy - 40, width: 40, height: 40, rx: 4, class: 'fl-coral' })),
                  ];
                },
                readout: (p) => `pivotar en ${p.x.toFixed(1)} m: ${Math.abs(2 * p.x - 4 * (6 - p.x)) < 1e-6 ? "**¡equilibrado!**" : 2 * p.x > 4 * (6 - p.x) ? "puntas a la izquierda" : "consejos a la derecha"}`,
                goal: (p) => Math.abs(p.x - 4) < 1e-6,
                hint: r`$x_{\text{cm}} = \frac{2 \times 0 + 4 \times 6}{2 + 4}$.`,
                solution: { x: 4 },
              },
              explain: r`$x_{\text{cm}} = \frac{0 + 24}{6} = 4$ m desde la izquierda: el doble de distancia de la masa ligera que de la pesada. Equilibrio de pares allí: $2 \times 4 = 4 \times 2$.`,
            },
            {
              type: 'numeric',
              title: "Tierra y Luna",
              prompt: r`La masa de la Luna es $\frac{1}{81}$ de la de la Tierra y está a 384.000 km de distancia. ¿A qué distancia del centro de la Tierra está el centro de masa Tierra-Luna (el **baricentro**)? (10 km más cercanos)`,
              unit: 'km',
              answer: Math.round(384000 / 82 / 10) * 10,
              tol: 10,
              wrong: [{ v: Math.round(384000 / 81 / 10) * 10, tol: 10, why: r`La masa total son piezas $81 + 1 = 82$: $\frac{384{,}000}{82}$.` }],
              explain: r`$\frac{1 \times 384{,}000}{81 + 1} \approx 4{,}680$ km, dentro de la Tierra (radio 6.371 km). Ambos cuerpos orbitan este punto mensualmente, por lo que la Tierra se tambalea ligeramente: el mismo tipo de oscilación permite a los astrónomos detectar planetas alrededor de otras estrellas.`,
            },
            {
              type: 'mcq',
              title: "Un fuego artificial",
              prompt: r`Un cohete de fuegos artificiales estalla en la cima de su vuelo en muchos fragmentos que vuelan en todas direcciones. Ignorando la resistencia del aire, ¿qué sucede con el centro de masa de todos los fragmentos?`,
              choices: [
                { t: "Continúa en la misma parábola que seguía el cohete.", ok: true },
                { t: "Se detiene donde ocurrió la explosión.", why: "Las fuerzas de explosión son internas; no pueden cambiar el centro de movimiento de la masa." },
                { t: "se dispara hacia arriba", why: "Sólo las fuerzas externas (aquí, la gravedad) afectan el centro de masa." },
              ],
              explain: r`Las fuerzas internas vienen en pares iguales y opuestos, por lo que se cancelan en el total. Sólo la gravedad actúa sobre el sistema, por lo que el centro de masa continúa a lo largo de su parábola, incluso cuando las piezas se dispersan.`,
            },
            { /*anim2:momentum*/
              type: 'explain',
              kicker: "Explora",
              title: "El estallido y el punto de equilibrio",
              body: r`Un proyectil de fuegos artificiales vuela y explota en la parte superior en ocho pedazos de masas **diferentes** (los puntos más grandes son más pesados), lanzados en todas direcciones. El anillo {violet:violet} marca el centro de masa de las piezas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 41, ymin: -0.6, ymax: 17, grid: false, axes: false, maxWidth: 640,
                animate: { param: 't', speed: 0.9, max: FW_TOP + 1.13 + 1.8, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const f = fireworkAt(p.t), els = [], tot = FW_M.reduce((a, b) => a + b, 0);
                  els.push(s('line', { x1: plot.X(-1), x2: plot.X(41), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  // the shell's original parabola, all the way to the ground
                  const par = [];
                  for (let i = 0; i <= 80; i++) { const q = (2 * FW_TOP * i) / 80; par.push(`${i ? 'L' : 'M'}${plot.X(12 * q).toFixed(1)} ${plot.Y(16 * q - 4.9 * q * q).toFixed(1)}`); }
                  els.push(s('path', { d: par.join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
                  if (!f.burst) { const [x, y] = f.pieces[0]; els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: 'fl-amber' })); }
                  else {
                    let cx = 0, cy = 0;
                    // faint trails of the pieces since the burst
                    FW_M.forEach((m, k) => {
                      const pts = [];
                      for (let i = 0; i <= 24; i++) { const g = fireworkAt(FW_TOP + 1e-9 + (f.tau * i) / 24); pts.push(`${i ? 'L' : 'M'}${plot.X(g.pieces[k][0]).toFixed(1)} ${plot.Y(g.pieces[k][1]).toFixed(1)}`); }
                      els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 1.5, opacity: 0.45 }));
                    });
                    f.pieces.forEach(([x, y], k) => { cx += FW_M[k] * x; cy += FW_M[k] * y; els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 2.5 + 2.5 * Math.sqrt(FW_M[k]), class: 'fl-amber', opacity: 0.9 })); });
                    els.push(s('circle', { cx: plot.X(cx / tot), cy: plot.Y(cy / tot), r: 9, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  }
                  return els;
                },
                readout: (p) => { const f = fireworkAt(p.t); return f.burst ? `${fix(f.tau, 2)} s después de la explosión · el centro de masa todavía está exactamente en la curva discontinua` : "concha ascendente"; },
              },
              after: r`La explosión son todas fuerzas **internas**: cada empujón que recibe una pieza, otra recibe un empujón igual y opuesto, por lo que el cantidad de movimiento total no cambia. La gravedad todavía atrae la masa total como antes. Entonces, el centro de masa continúa a lo largo de la parábola original del caparazón como si nada hubiera pasado, al menos hasta que la primera pieza golpea el suelo y se une una nueva fuerza externa.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el punto de equilibrio",
              prompt: r`Una masa de 2 kg se encuentra en $x = 0$ y una masa de 3 kg en $x = 5$ m. ¿Dónde está su centro de masa?`,
              unit: 'm',
              answer: 3,
              tol: 0.001,
              explain: r`$\frac{2 \times 0 + 3 \times 5}{2 + 3} = 3$ m, más cerca de la masa más pesada.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Caminando en un barco",
              prompt: r`Una persona de 60 kg se encuentra en un extremo de un bote de 120 kg que flota en reposo y tiene 3 m de largo. Caminan hasta el otro extremo. Ignorando la resistencia del agua, ¿qué distancia se mueve el barco?`,
              unit: 'm',
              answer: 1,
              wrong: [{ v: 3, why: "El barco se mueve hacia el otro lado para que el centro de masa permanezca quieto." }, { v: 1.5, why: r`La persona se mueve $d$ respecto al agua y al barco $3 - d$: $60d = 120(3 - d)$.` }],
              explain: r`El centro de masa no se puede mover. Si la persona se mueve $d$ hacia delante respecto al agua y el barco $3 - d$ hacia atrás, entonces $60d = 120(3 - d)$, dando $d = 2$ m: el barco se desliza hacia atrás **1 m**. Cualquiera que haya bajado de un pequeño barco a un embarcadero conoce la sensación.`,
            },
          ],
          recap: [
            r`Centro de masa: $x_{\text{cm}} = \sum m_i x_i / \sum m_i$.`,
            "Sin fuerzas externas, se mueve a velocidad constante, hagan lo que hagan las piezas.",
            "El baricentro Tierra-Luna se encuentra a 4.680 km del centro de la Tierra.",
          ],
        },
        {
          id: 'stacked',
          title: "El truco de las bolas apiladas",
          summary: "Una pelota de tenis lanzada por una pelota de baloncesto.",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Déjalos juntos",
              body: r`Sostén una pelota de tenis encima de una pelota de baloncesto y déjalas caer juntas. La pelota de baloncesto golpea el suelo y rebota, luego inmediatamente se encuentra con la pelota de tenis que aún cae, y la pelota de tenis se dispara mucho más alto de lo que se dejó caer.

Para ver por qué, imagine que ambas bolas golpean el suelo con una velocidad $v$ y que cada colisión es perfectamente elástica. La pelota de baloncesto rebota hacia arriba en $v$ justo cuando la pelota de tenis llega bajando a $v$.`,
            },
            {
              type: 'numeric',
              title: "Tres veces más rápido",
              prompt: r`Trate la pelota de baloncesto mucho más pesada. En el marco de la pelota de baloncesto, la pelota de tenis se acerca en $2v$ y rebota en $2v$. Suma nuevamente la velocidad ascendente de la pelota de baloncesto $v$: ¿cuántas veces más rápido que $v$ sale la pelota de tenis? Y dado que la altura crece con la velocidad al cuadrado, ¿cuántas veces aumenta? (Dé el factor de altura).`,
              answer: 9,
              wrong: [{ v: 3, why: "Ese es el factor de velocidad. La altura es proporcional a la velocidad al cuadrado." }],
              explain: r`Sale en $2v + v = 3v$, y desde la altura $\propto v^2$, sube $3^2 = 9$ veces más alto desde donde cayó (ignorando las pérdidas de energía).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La masa importa",
              prompt: r`Para un par real, la velocidad de rebote elástico de la bola superior es $v' = \frac{3M - m}{M + m}\,v$, donde $M$ es la masa de la bola inferior y $m$ la de la bola superior. Encuentra la relación de masa $\frac{m}{M}$ que envía la bola superior hacia arriba a **2,5 v**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 3.2, grid: false, height: 260, axes: { xlabel: "relación de masa m / M", ylabel: "velocidad de rebote (×v)", xticks: 0.2, yticks: 0.5 },
                params: { r: { min: 0, max: 1, step: 0.001, value: 0.5, label: 'm / M', color: 'coral', format: (v) => v.toFixed(3) } },
                curves: [{ f: (x) => (3 - x) / (1 + x), color: 'violet', width: 3 }, { f: () => 2.5, color: 'teal', dash: true }],
                points: [{ x: (p) => p.r, y: (p) => (3 - p.r) / (1 + p.r), color: 'coral' }],
                readout: (p) => { const u = (3 - p.r) / (1 + p.r); return `la bola superior sale en **${u.toFixed(3)} v** · sube **${(u * u).toFixed(2)}×** su altura de caída`; },
                goal: (p) => Math.abs((3 - p.r) / (1 + p.r) - 2.5) < 0.005,
                hint: r`Resuelve $\frac{3 - r}{1 + r} = 2.5$.`,
                solution: { r: 0.143 },
              },
              explain: r`$3 - r = 2.5 + 2.5r$ da $r = \frac17 \approx 0.14$. Una pelota de tenis real (58 g) sobre una pelota de baloncesto (600 g) tiene $r \approx 0.1$, dando alrededor de $2.6v$ y casi 7 veces la altura, antes de las pérdidas en los rebotes.`,
            },
            {
              type: 'mcq',
              title: "¿De dónde viene la energía?",
              prompt: r`La pelota de tenis termina con mucha más energía que al principio. ¿De dónde vino?`,
              choices: [
                { t: "De la pelota de baloncesto, que rebota mucho más lentamente de lo habitual.", ok: true },
                { t: "desde el suelo", why: "El suelo simplemente invierte la pelota de baloncesto. La energía se transfiere en el choque entre bolas." },
                { t: "Se crea en la colisión.", why: "La energía se conserva: lo que gana la pelota de tenis, lo pierde la pelota de baloncesto." },
              ],
              explain: r`En el límite de una pelota superior muy ligera, la pelota de baloncesto conserva casi todo su cantidad de movimiento pero cede una gran parte de su energía cinética. Pruébalo y observa: la pelota de baloncesto apenas rebota.`,
            },
            {
              type: 'numeric',
              title: "Desde un metro",
              prompt: r`En el caso ideal (bola superior muy ligera, rebotes perfectamente elásticos), el par se deja caer desde 1 m. ¿A qué altura sube la bola superior?`,
              unit: 'm',
              answer: 9,
              explain: r`Velocidad $3v$ significa altura $9 \times 1 = 9$ m. En la práctica, las pérdidas de energía reducen mucho esto, pero el efecto sigue siendo dramático.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres en una pila",
              prompt: r`Apila tres bolas, cada una mucho más liviana que la de abajo, y déjalas caer. La bola del medio sale en $3v$ (como antes); la bola superior lo encuentra mientras sigue cayendo en $v$. En colisiones elásticas ideales, ¿cuántas veces su altura de caída se eleva la bola superior?`,
              answer: 49,
              wrong: [{ v: 27, why: r`La bola superior sale en $2 \times 3v + v = 7v$ y la altura crece como la velocidad al cuadrado.` }],
              explain: r`En el marco de la bola del medio, la bola superior se acerca a $3v + v = 4v$ y rebota en $4v$; agregar $3v$ da $7v$. Altura: $7^2 = 49$ veces. La misma acumulación de rebotes se utiliza a menudo como analogía de cómo una supernova explota con tanta violencia las capas exteriores de una estrella.`,
            },
          ],
          recap: [
            "Una bola ligera sobre otra pesada rebota hasta 3v, elevándose hasta 9 veces más alto.",
            r`Velocidad de rebote elástico: $v' = \frac{3M - m}{M + m}v$.`,
            "La energía proviene de la pelota de abajo, que apenas rebota.",
          ],
        },
      ],
    },
  ],
};
