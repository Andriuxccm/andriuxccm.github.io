import { fix } from '../lib/svg.js';
const r = String.raw;

// ---- stable matching instance
const STU = ['A', 'B', 'C'], SCH = ['X', 'Y', 'Z'];
const PREF = { A: ['X', 'Y', 'Z'], B: ['Y', 'X', 'Z'], C: ['X', 'Y', 'Z'], X: ['B', 'A', 'C'], Y: ['A', 'B', 'C'], Z: ['A', 'B', 'C'] };
const PERMS = [['Z', 'Y', 'X'], ['X', 'Z', 'Y'], ['Y', 'Z', 'X'], ['X', 'Y', 'Z'], ['Z', 'X', 'Y'], ['Y', 'X', 'Z']];
const blocking = (k) => {
  const m = {}, inv = {};
  STU.forEach((s, i) => { m[s] = PERMS[k][i]; inv[PERMS[k][i]] = s; });
  const out = [];
  for (const s of STU) for (const sc of PREF[s]) {
    if (sc === m[s]) break;
    if (PREF[sc].indexOf(s) < PREF[sc].indexOf(inv[sc])) out.push([s, sc]);
  }
  return out;
};

// ---- second-price auction: your value is 100
const VALUE = 100;
const payoff = (bid, rival) => (bid > rival ? VALUE - rival : 0);

// rent division: big + small room cost £1000 in total
const surplus = (pBig) => ({ alice: 600 - pBig, bob: 450 - (1000 - pBig) });
// kidney exchange: donor i is compatible with patient j for each arrow [i, j]
const KID_POS = { 1: [1.5, 4], 2: [4.5, 5], 3: [7.5, 4], 4: [6.5, 1.3], 5: [2.5, 1.3] };
const KID_ARROWS = [[1, 2], [2, 1], [2, 3], [3, 4], [4, 2], [4, 5], [5, 4], [3, 1]];
const KID_PLANS = [
  { name: "intercambiar 1 ⇄ 2", cycles: [[1, 2]] },
  { name: "intercambiar 1 ⇄ 2 y 4 ⇄ 5", cycles: [[1, 2], [4, 5]] },
  { name: "ciclo 2 → 3 → 4 → 2", cycles: [[2, 3, 4]] },
  { name: "ciclo 1 → 2 → 3 → 1 e intercambio 4 ⇄ 5", cycles: [[1, 2, 3], [4, 5]] },
  { name: "intercambiar 4 ⇄ 5 solamente", cycles: [[4, 5]] },
];
const kidCount = (k) => KID_PLANS[k].cycles.reduce((a, c) => a + c.length, 0);

// the moving-knife procedure for three: each person's share of the cake to the left of x
const KNIFE = [
  { name: "Alicia", col: 'blue', F: (x) => x, dens: () => 1 },
  { name: 'Bob', col: 'coral', F: (x) => 2 * x - x * x, dens: (x) => 2 * (1 - x) },
  { name: "carol", col: 'teal', F: (x) => x * x * x, dens: (x) => 3 * x * x },
];
// cuts: Bob shouts at 1 − √(2/3), then Alice a third later; Carol keeps the rest
const KNIFE_CUTS = (() => {
  const cuts = [];
  let a = 0, left = [0, 1, 2];
  while (left.length > 1) {
    let best = null;
    for (const i of left) {
      let lo = a, hi = 1;
      for (let it = 0; it < 60; it++) { const m = (lo + hi) / 2; if (KNIFE[i].F(m) - KNIFE[i].F(a) >= 1 / 3) hi = m; else lo = m; }
      if (KNIFE[i].F(1) - KNIFE[i].F(a) >= 1 / 3 && (!best || hi < best.x)) best = { i, x: hi };
    }
    cuts.push({ from: a, to: best.x, who: best.i });
    a = best.x;
    left = left.filter((i) => i !== best.i);
  }
  cuts.push({ from: a, to: 1, who: left[0] });
  return cuts;
})();

export default {
  id: 'matching',
  subject: 'math',
  title: "Emparejamientos, subastas y reparto justo",
  level: "Intermedio",
  cover: 'matching',
  tagline: "Las matemáticas ganadoras del Nobel de relacionar médicos con hospitales, diseñar subastas, compartir de manera justa e intercambiar riñones.",
  description: r`¿Cómo se debería asignar a los estudiantes a las escuelas o a los médicos a los hospitales? ¿Cómo debería diseñarse una subasta para que la gente puje honestamente? ¿Cómo se puede cortar un pastel para que nadie se sienta engañado? Explore los emparejamientos estables y el algoritmo Gale-Shapley, la veraz subasta de Vickrey, los protocolos inteligentes para una división justa, la división del alquiler sin envidia y los intercambios de riñones que salvan vidas.`,
  prereq: "Teoría de juegos",
  chapters: [
    {
      title: "Coincidencia",
      summary: "Parejas estables.",
      lessons: [
        {
          id: 'stable',
          title: "Emparejamientos estables",
          summary: "Ninguna pareja quiere huir",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Pares de bloqueo",
              body: r`Tres estudiantes (A, B, C) postulan a tres escuelas (X, Y, Z), cada una con una plaza. Cada estudiante clasifica las escuelas y cada escuela clasifica a los estudiantes.

Una coincidencia es **inestable** si algún estudiante y alguna escuela prefieren estar juntos que con sus coincidencias actuales. Esta pareja estudiante-escuela se llama **pareja bloqueadora**: tienen todas las razones para romper las reglas y llegar a un acuerdo. Una coincidencia sin par de bloqueo es **estable**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra una pareja estable",
              prompt: r`Las preferencias de cada persona se enumeran al lado (las mejores primero). Los pares de bloqueo se muestran como líneas de coral discontinuas. Prueba las posibles coincidencias hasta que encuentres una **estable**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 300,
                params: { k: { min: 0, max: 5, step: 1, value: 0, label: "emparejar", color: 'violet', format: (v) => STU.map((s, i) => `${s}–${PERMS[v][i]}`).join(', ') } },
                extra: ({ plot, p, s }) => {
                  const Y = { A: 5, B: 3, C: 1, X: 5, Y: 3, Z: 1 }, X = (n) => (STU.includes(n) ? 3.2 : 6.8);
                  const els = [];
                  STU.forEach((st, i) => els.push(s('line', { x1: plot.X(3.2), y1: plot.Y(Y[st]), x2: plot.X(6.8), y2: plot.Y(Y[PERMS[p.k][i]]), stroke: 'var(--violet)', 'stroke-width': 4 })));
                  for (const [st, sc] of blocking(p.k)) els.push(s('line', { x1: plot.X(3.2), y1: plot.Y(Y[st]), x2: plot.X(6.8), y2: plot.Y(Y[sc]), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '7 6' }));
                  for (const n of [...STU, ...SCH]) {
                    const left = STU.includes(n);
                    els.push(s('circle', { cx: plot.X(X(n)), cy: plot.Y(Y[n]), r: 17, class: left ? 'fl-blue' : 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 2 }));
                    const t = s('text', { x: plot.X(X(n)), y: plot.Y(Y[n]) + 6, class: 'lbl', 'text-anchor': 'middle', text: n });
                    t.style.fill = 'var(--card)';
                    els.push(t, s('text', { x: plot.X(X(n) + (left ? -0.5 : 0.5)), y: plot.Y(Y[n]) + 5, class: 'lbl', 'text-anchor': left ? 'end' : 'start', text: PREF[n].join(' > ') }));
                  }
                  return els;
                },
                readout: (p) => {
                  const b = blocking(p.k);
                  return b.length ? `pares de bloqueo: **${b.map(([x, y]) => `${x}–${y}`).join(', ')}**` : "**¡Estable!** Ningún estudiante y escuela preferirían cambiar.";
                },
                goal: (p) => blocking(p.k).length === 0,
                hint: "Mira cada pareja discontinua: ambos se prefieren a sus parejas actuales. Arregle uno emparejándolos.",
                solution: { k: 3 },
              },
              explain: r`Aquí hay dos coincidencias estables: A–X, B–Y, C–Z, donde A y B obtienen cada uno su **primera** opción, y A–Y, B–X, C–Z, donde las escuelas X e Y obtienen cada una su primera opción. Los emparejamientos estables pueden presentarse en varias versiones, favoreciendo a un lado u otro.`,
            },
            {
              type: 'mcq',
              title: "Por qué es importante la estabilidad",
              prompt: r`Antes de 1952, los hospitales estadounidenses reclutaban estudiantes de medicina con ofertas cada vez más tempranas y plazos cada vez más rápidos, y el mercado era caótico. ¿Por qué ayuda una coincidencia estable?`,
              choices: [
                { t: "Ningún estudiante y hospital tienen incentivos para llegar a un acuerdo paralelo, por lo que todos aceptan el resultado.", ok: true },
                { t: "Todos tienen su primera opción", why: "Esto suele ser imposible: dos estudiantes pueden querer ir al mismo hospital. La estabilidad simplemente significa que ninguna pareja quiere desertar junta." },
                { t: "Maximiza el número de coincidencias.", why: "La estabilidad se trata de incentivos, no del recuento de partidos." },
              ],
              explain: r`Una tarea inestable se deshace cuando los pares de bloqueo fallan. Desde 1952, el Programa Nacional de Emparejamiento de Residentes de EE. UU. ha utilizado un algoritmo que produce emparejamientos estables, y fue rediseñado en la década de 1990 por el economista Alvin Roth, utilizando el método que se describe en la siguiente lección.`,
            },
            {
              type: 'numeric',
              title: "Demasiados para comprobar",
              prompt: r`Con 3 estudiantes y 3 escuelas hay $3! = 6$ posibles coincidencias. ¿Cuántos hay con 10 estudiantes y 10 escuelas?`,
              answer: 3628800,
              wrong: [{ v: 100, why: r`Cuenta los ordenamientos: el primer alumno tiene 10 opciones, el siguiente 9, y así sucesivamente: $10!$.` }, { v: 1000, why: "Es 10 × 9 × 8 ×… × 1, no 10³." }],
              explain: r`$10! = 3{,}628{,}800$. Para las decenas de miles de médicos que coinciden en la residencia de EE. UU., comprobar cada coincidencia es inútil. Necesitamos un algoritmo que encuentre uno estable directamente.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas propuestas?",
              prompt: r`En el algoritmo Gale-Shapley con proponentes $n$ y revisores $n$, puede haber como máximo propuestas $n^2 - n + 1$ en total. ¿Qué es eso destinado a $n = 4$?`,
              answer: 13,
              explain: r`$16 - 4 + 1 = 13$. Dado que cada proponente propone matrimonio a cada revisor como máximo una vez, el algoritmo siempre termina rápidamente: alrededor de $n^2$ pasos, aunque el número de coincidencias posibles es $n!$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Compañeros de cuarto",
              prompt: r`Cuatro estudiantes deben formar parejas como compañeros de habitación (cualquiera puede compartir habitación con cualquiera). ¿Es siempre posible una pareja estable, como ocurre con dos bandos separados?`,
              choices: [
                { t: "No: hay preferencias para las cuales cada pareja tiene un par bloqueador", ok: true },
                { t: "Sí: Gale y Shapley lo demostraron", why: "Su teorema necesita dos lados separados (estudiantes y escuelas). Con un solo grupo puede fallar." },
                { t: "Sólo si hay un número par de estudiantes.", why: "Incluso con 4 estudiantes, un patrón de preferencia cíclico puede hacer que cada pareja sea inestable." },
              ],
              explain: r`Supongamos que a A le gusta más B, a B le gusta más C, a C le gusta más A y los tres clasifican a D en último lugar. Quien esté emparejado con D quiere cambiar, y uno de los otros dos aceptará con gusto. Gale y Shapley dieron ellos mismos este contraejemplo. La estructura de dos lados es lo que garantiza la estabilidad.`,
            },
          ],
          recap: [
            "Un par de bloqueo preferiría que ambos estuvieran emparejados.",
            "Una coincidencia sin par de bloqueo es estable.",
            "Puede haber varios emparejamientos estables, favoreciendo a diferentes bandos.",
          ],
        },
        {
          id: 'galeshapley',
          title: "El algoritmo Gale-Shapley",
          summary: "Proponer, sostener, rechazar",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Aceptación diferida",
              body: r`En 1962, David Gale y Lloyd Shapley encontraron un procedimiento que **siempre** produce una coincidencia estable:

1. Cada estudiante no coincidente postula a su escuela favorita que aún no los ha rechazado.
2. Cada escuela **tiene** al mejor candidato que ha visto hasta ahora y rechaza al resto. (La decisión no es definitiva: un mejor solicitante puede superar al actual).
3. Repita hasta que todos los estudiantes estén retenidos en algún lugar.

Ejecútelo en nuestro ejemplo: A se aplica a X, B a Y, C a X. X prefiere A a C, por lo que rechaza C. C se aplica a Y, pero Y prefiere B, por lo que rechaza C. C se aplica a Z, que acepta. Hecho: A–X, B–Y, C–Z.`,
            },
            {
              type: 'numeric',
              title: "Cuenta las aplicaciones",
              body: r`La ejecución de la última diapositiva: A se aplica a X y B a Y. C se aplica a X y se rechaza, luego a Y y se rechaza nuevamente, luego a Z y se retiene.`,
              prompt: r`¿Cuántas solicitudes se hicieron en total, contando las rechazadas?`,
              unit: "aplicaciones",
              answer: 5,
              wrong: [{ v: 3, why: "Cada estudiante presentó su solicitud al menos una vez, pero C fue rechazado dos veces antes de que Z aceptara. Cuenta cada aplicación." }, { v: 9, why: "Ese es el máximo posible para 3 estudiantes con 3 opciones cada uno. Cuenta las aplicaciones reales." }],
              explain: r`A → X, B → Y, C → X (rechazada), C → Y (rechazada), C → Z: **5** solicitudes. Cada estudiante postula a cada escuela como máximo una vez, por lo que el algoritmo siempre termina dentro de las solicitudes $n^2$.`,
            },
            {
              type: 'mcq',
              title: "¿Quién se beneficia?",
              prompt: r`Gale y Shapley demostraron algo sorprendente sobre el lado que realiza la solicitud. ¿Qué es?`,
              choices: [
                { t: "Cada solicitante obtiene el mejor socio que podría tener en cualquier pareja estable.", ok: true },
                { t: "El lado aplicador siempre obtiene peores resultados.", why: "Es todo lo contrario: postularse es una ventaja. Cada solicitante acaba con su mejor pareja estable." },
                { t: "No importa de qué lado se aplica", why: "En nuestro ejemplo, los estudiantes que postulan dan A–X, B–Y, mientras que las escuelas que postulan dan A–Y, B–X." },
              ],
              explain: r`El algoritmo es **óptimo para el solicitante**: entre todas las coincidencias estables, cada solicitante obtiene su mejor socio posible (y cada receptor el peor). Es por eso que los sistemas modernos de elección de escuela y residencia permiten que los estudiantes hagan propuestas. Shapley y Roth compartieron el Premio Nobel de Economía de 2012 por esta teoría y su aplicación en la práctica.`,
            },
            {
              type: 'mcq',
              title: "Las escuelas proponen",
              prompt: r`Ahora ejecute el algoritmo con las **escuelas** proponiendo a los estudiantes, usando las mismas preferencias. X propone a B, Y a A, Z a A; A tiene Y (A prefiere Y a Z); Luego, Z le propone matrimonio a B, pero B retiene a X, por lo que Z termina con C. ¿A qué estudiante le va peor que cuando los estudiantes propusieron matrimonio?`,
              choices: [
                { t: "Tanto A como B: obtienen su segunda opción (A–Y, B–X) en lugar de su primera", ok: true },
                { t: "Sólo C", why: "C obtiene Z de cualquier manera. A y B son los que salen perdiendo." },
                { t: "nadie", why: "Compara: los estudiantes que propusieron dieron A–X, B–Y; escuelas que proponen resultados A – Y, B – X." },
              ],
              explain: r`Las escuelas que proponen dan A–Y, B–X, C–Z: la combinación estable mejor para las escuelas y peor para los estudiantes. Quién propone realmente importa.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Ver aceptación diferida",
              body: r`Cuatro proponentes (A – D) y cuatro revisores (W – Z), cada uno con una lista de preferencias (lo mejor primero). Un proponente gratuito pregunta al siguiente revisor de su lista; un revisor tiene la mejor oferta hasta el momento y rechaza el resto. Avanza por el algoritmo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, maxWidth: 520, height: 300,
                params: { k: { min: 0, max: 8, step: 1, value: 0, label: "paso", color: 'violet' } },
                extra: ({ plot, p, s, arrow }) => { const M = ['A', 'B', 'C', 'D'], Wn = ['W', 'X', 'Y', 'Z'], mp = [[0, 1, 2, 3], [0, 2, 1, 3], [1, 0, 3, 2], [0, 3, 1, 2]], wp = [[3, 1, 0, 2], [0, 2, 1, 3], [2, 1, 3, 0], [1, 0, 3, 2]], next = [0, 0, 0, 0], held = [-1, -1, -1, -1], free = [0, 1, 2, 3]; let last = null; for (let step = 0; step < p.k && free.length; step++) { const m = free.shift(), w = mp[m][next[m]++], cur = held[w]; if (cur < 0) { held[w] = m; last = [m, w, true]; } else if (wp[w].indexOf(m) < wp[w].indexOf(cur)) { held[w] = m; free.unshift(cur); last = [m, w, true]; } else { free.unshift(m); last = [m, w, false]; } } const y = (i) => 4.3 - i * 1.15, out = []; held.forEach((m, w) => { if (m >= 0) out.push(s('line', { x1: plot.X(2.4), y1: plot.Y(y(m)), x2: plot.X(7.6), y2: plot.Y(y(w)), stroke: 'var(--teal)', 'stroke-width': 4, opacity: 0.8 })); }); if (last) out.push(arrow(plot.X(2.4), plot.Y(y(last[0]) - 0.12), plot.X(7.5), plot.Y(y(last[1]) - 0.12), { color: last[2] ? 'var(--teal)' : 'var(--coral)', width: 2.5 })); for (let i = 0; i < 4; i++) { out.push(s('circle', { cx: plot.X(2), cy: plot.Y(y(i)), r: 15, class: 'fl-blue' }), s('text', { x: plot.X(2), y: plot.Y(y(i)) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--card)', text: M[i] }), s('text', { x: plot.X(0.9), y: plot.Y(y(i)) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: mp[i].map((j) => Wn[j]).join(' ') }), s('circle', { cx: plot.X(8), cy: plot.Y(y(i)), r: 15, class: 'fl-pink' }), s('text', { x: plot.X(8), y: plot.Y(y(i)) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--card)', text: Wn[i] }), s('text', { x: plot.X(9.1), y: plot.Y(y(i)) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: wp[i].map((j) => M[j]).join(' ') })); } return out; },
                readout: (p) => { const M = ['A', 'B', 'C', 'D'], Wn = ['W', 'X', 'Y', 'Z'], mp = [[0, 1, 2, 3], [0, 2, 1, 3], [1, 0, 3, 2], [0, 3, 1, 2]], wp = [[3, 1, 0, 2], [0, 2, 1, 3], [2, 1, 3, 0], [1, 0, 3, 2]], next = [0, 0, 0, 0], held = [-1, -1, -1, -1], free = [0, 1, 2, 3]; let msg = "Todo el mundo empieza gratis."; for (let step = 0; step < p.k && free.length; step++) { const m = free.shift(), w = mp[m][next[m]++], cur = held[w]; if (cur < 0) { held[w] = m; msg = `${M[m]} le propone matrimonio a ${Wn[w]}, quien es libre y **retiene** la oferta.`; } else if (wp[w].indexOf(m) < wp[w].indexOf(cur)) { held[w] = m; free.unshift(cur); msg = `${M[m]} le propone matrimonio a ${Wn[w]}, quien prefiere ${M[m]} y **deja ${M[cur]}**.`; } else { free.unshift(m); msg = `${M[m]} le propone matrimonio a ${Wn[w]}, quien prefiere ${M[cur]} y **rechaza** ${M[m]}.`; } } return free.length ? msg : msg + " Todos coinciden: la coincidencia es **estable**."; },
              },
              after: r`Después de 8 propuestas, todos coinciden y ningún proponente ni revisor se prefieren entre sí antes que sus socios. Tenga en cuenta que los revisores solo cambian hacia arriba, mientras que los proponentes solo bajan en sus listas: esa asimetría es la razón por la que el lado proponente obtiene su mejor socio estable posible.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Puede ayudar mentir?",
              prompt: r`Cuando los estudiantes proponen algo, ¿podrá un estudiante conseguir una escuela mejor enumerando sus preferencias de manera deshonesta?`,
              choices: [
                { t: "No: para el lado proponente, la clasificación veraz es una estrategia dominante", ok: true },
                { t: "Sí: incluir primero una escuela \"segura\" es más inteligente", why: "En la aceptación diferida, un rechazo nunca perjudica tus posibilidades futuras, por lo que apuntar alto no cuesta nada." },
                { t: "Sí, clasificando menos escuelas", why: "Acortar tu lista sólo puede dejarte incomparable; nunca te conseguirá una mejor escuela." },
              ],
              explain: r`Debido a que las ofertas solo se **retienen**, postularse primero a una escuela con posibilidades remotas no cuesta nada: si te rechaza, simplemente sigues adelante. Dubins, Freedman y Roth demostraron que los proponentes no pueden ganar mintiendo. (Sin embargo, el lado receptor a veces puede hacerlo.) Es por eso que Boston y Nueva York cambiaron sus sistemas de asignación escolar a aceptación diferida en la década de 2000.`,
            },
          ],
          recap: [
            "Aceptación diferida: aplicar, retener lo mejor, rechazar el resto, repetir.",
            "Siempre termina con una coincidencia estable, dentro de n² aplicaciones.",
            "El lado solicitante obtiene su mejor resultado estable.",
          ],
        },
      ],
    },
    {
      title: "Subastas y equidad",
      summary: "Ofertas honestas y acciones justas.",
      lessons: [
        {
          id: 'vickrey',
          title: "Subastas veraces",
          summary: "¿Por qué el segundo precio es el primero?",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Dos subastas sobre sobre cerrado",
              body: r`Todos presentan una oferta secreta; gana la oferta más alta. ¿Pero qué paga el ganador?

- **Subasta de primer precio**: el ganador paga su propia puja. Los postores tienen una razón para **sombrear** sus ofertas por debajo de lo que el artículo vale para ellos, adivinando qué tan bajo pueden llegar.
- **Subasta de segundo precio (Vickrey)**: el ganador paga la **segunda oferta más alta**. William Vickrey lo analizó en 1961 y descubrió que la mejor estrategia es simplemente ofrecer su verdadero valor. Compartió el Premio Nobel de Economía de 1996.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Es la honestidad la mejor política?",
              prompt: r`El artículo vale 100 para ti. El eje horizontal es la oferta más alta del rival, que no sabes. La línea discontinua es tu pago si ofreces 100; la línea continua es su pago con la oferta elegida. Encuentra la oferta que **nunca** sea peor que cualquier otra, hagan lo que hagan los rivales.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 200, ymin: -110, ymax: 110, grid: 25, gridY: 50, height: 300, padL: 52,
                axes: { xlabel: "oferta rival más alta", ylabel: "tu recompensa" },
                params: { bid: { min: 0, max: 200, step: 5, value: 70, label: "tu oferta", color: 'violet' } },
                curves: [
                  { f: (x) => payoff(VALUE, x), color: 'ink', dash: true, width: 2 },
                  { f: (x, p) => payoff(p.bid, x), color: 'violet', width: 3.5 },
                ],
                extra: ({ plot, p, s }) => {
                  if (p.bid === VALUE) return [];
                  const lo = Math.min(p.bid, VALUE), hi = Math.max(p.bid, VALUE);
                  return [s('rect', { x: plot.X(lo), y: plot.Y(110), width: plot.X(hi) - plot.X(lo), height: plot.Y(-110) - plot.Y(110), class: 'fl-coral-soft', opacity: 0.4 })];
                },
                readout: (p) => (p.bid < VALUE ? `En el rango sombreado, usted **pierde** una subasta que habría ganado con una ganancia al ofertar 100.` : p.bid > VALUE ? `En el rango sombreado usted **gana** pero paga más de lo que vale el artículo para usted.` : "**Pujar por su valor**: usted gana exactamente cuando ganar es rentable."),
                goal: (p) => p.bid === VALUE,
                hint: "Busca la oferta que nunca abandone una región sombreada donde lo hubiera hecho mejor.",
                solution: { bid: 100 },
              },
              explain: r`Tu oferta solo decide **si** ganas, no **qué** pagas (eso lo establece el rival). Al ofertar por su valor real, se gana exactamente cuando el precio está por debajo de su valor. Hacer ofertas más bajas corre el riesgo de perder ganancias rentables; Al ofertar más, se corre el riesgo de pagar demasiado. Por lo tanto, las ofertas veraces son una **estrategia dominante**: mejor sin importar lo que hagan los demás.`,
            },
            {
              type: 'numeric',
              title: "¿Qué paga el ganador?",
              prompt: r`En una subasta de segundo precio, las pujas son 120, 95 y 80. ¿Cuánto paga el ganador?`,
              answer: 95,
              wrong: [{ v: 120, why: "Esa es la oferta ganadora. En una subasta de segundo precio, el ganador paga la segunda oferta más alta." }],
              explain: r`El postor 120 gana y paga **95**. Una subasta ordinaria de precio creciente (inglesa) funciona de la misma manera: la puja se detiene justo por encima del límite del segundo postor más alto. Las ofertas por poder en línea, donde usted ingresa su máximo y el sistema ofrece ofertas por usted, funcionan según el mismo principio.`,
            },
            {
              type: 'mcq',
              title: "La subasta holandesa",
              prompt: r`En una subasta de flores holandesa, un reloj comienza con un precio alto y avanza; el primer postor que presiona el botón compra al precio actual. ¿A qué subasta sobre sobre cerrado equivale?`,
              choices: [
                { t: "Primer precio: debes decidir de antemano a qué precio saltar y pagas ese precio.", ok: true },
                { t: "Segundo precio", why: "Pagas el precio al que **detienes** el reloj, no el precio del siguiente postor." },
                { t: "Ninguno", why: "Su plan es sólo un precio \"de parada\" único, como una oferta sellada de primer precio." },
              ],
              explain: r`No se revela ninguna información hasta que alguien detiene el reloj, por lo que su estrategia es solo un precio, exactamente como una oferta sellada de primer precio, y se aplica el mismo sombreado de oferta. De manera similar, la subasta inglesa de precio creciente es estratégicamente similar a la subasta de segundo precio.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál recauda más dinero?",
              prompt: r`En una subasta de oferta cerrada de primer precio, los postores sombrean sus ofertas por debajo de sus valores; en una subasta de segundo precio ofrecen sus valores reales pero pagan la segunda oferta más alta. Bajo supuestos estándar (valores privados independientes, postores neutrales al riesgo), ¿quién recauda más dinero en promedio?`,
              choices: [
                { t: r`Recaudan lo mismo en promedio (equivalencia de ingresos)`, ok: true },
                { t: r`Primer precio, porque los ganadores pagan sus propias ofertas`, why: r`Los postores sombrean sus ofertas exactamente lo suficiente como para cancelar esto en promedio.` },
                { t: r`Segundo precio, porque las ofertas son más altas.`, why: r`Ofertas más altas, pero el ganador paga la segunda más alta; en promedio, los dos efectos coinciden.` },
              ],
              explain: r`El teorema de equivalencia de ingresos (Vickrey, Myerson) dice que muchos formatos de subasta dan al vendedor los mismos ingresos esperados. Las diferencias aparecen cuando los postores son reacios al riesgo, los valores están vinculados o los postores pueden coludir, razón por la cual el diseño de subastas sigue siendo un campo grande.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Vender las ondas",
              prompt: r`En 2000, el Reino Unido subastó licencias de telefonía móvil 3G utilizando un diseño de economistas como Ken Binmore y Paul Klemperer. ¿Qué pasó?`,
              choices: [
                { t: "Recaudó alrededor de £22,5 mil millones de libras, mucho más allá de las expectativas.", ok: true },
                { t: "nadie pujó", why: "La competencia era intensa: había más postores que licencias, lo que mantenía los precios altos." },
                { t: "Las licencias se fueron por casi nada.", why: "Eso sucedió en algunos otros países con subastas mal diseñadas; El diseño del Reino Unido mantuvo alta la competencia." },
              ],
              explain: r`Alrededor de £22,5 mil millones, aproximadamente el 2,5% del PIB del Reino Unido. Era crucial asegurarse de que hubiera más postores que licencias. Paul Milgrom y Robert Wilson ganaron el Premio Nobel de 2020 por el diseño de subastas, en gran parte inspirado en las ventas de espectro.`,
            },
          ],
          recap: [
            "Las subastas de primer precio fomentan el sombreado de ofertas.",
            "En una subasta de segundo precio (Vickrey), el ganador paga la segunda oferta más alta.",
            "Ofrecer su verdadero valor es una estrategia dominante en una subasta de segundo precio.",
          ],
        },
        {
          id: 'cake',
          title: "Cortar el pastel",
          summary: "División justa sin árbitro",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Yo corto, tu eliges",
              body: r`Dos personas quieren compartir un pastel de manera justa, pero valoran sus partes de manera diferente y no hay árbitro. La antigua solución: **uno corta, el otro elige**.

- El cortador lo divide en dos trozos que considera iguales, ya que se quedará con el que quede.
- El que elige se queda con la pieza que prefiere.

Cada uno recibe al menos la mitad **según su propia medida**, y ninguno envidia al otro: la división es **libre de envidia**.`,
            },
            {
              type: 'numeric',
              title: "Diferentes gustos",
              prompt: r`La mitad de un bizcocho es de chocolate y la otra mitad de vainilla. A Alice le gustan ambos por igual; A Bob sólo le importa el chocolate. Alice corta el pastel en una mitad de chocolate y una mitad de vainilla (igual a ella) y Bob elige. ¿Qué fracción de su propio valor total recibe Bob, como porcentaje?`,
              unit: '%',
              answer: 100,
              wrong: [{ v: 50, why: "Bob sólo valora el chocolate y puede quedarse con la mitad entera del chocolate. Según su medida, eso es todo lo que le importa." }],
              explain: r`Bob se queda con la mitad del chocolate: **100%** de lo que valora. Alice recibe la mitad de vainilla, que para ella vale exactamente el 50%. Cuando los gustos difieren, una división justa puede dar a las personas **más** de lo que les corresponde según sus propios estándares.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El final de la cereza",
              prompt: r`Un pastel largo tiene cerezas apiladas hacia el extremo derecho. Bob lo valora con densidad $2x$ a lo largo de su longitud (de 0 a 1), por lo que el extremo derecho es lo que más le importa. Bob está cortando: coloca el corte donde las dos piezas valen **exactamente lo mismo** para Bob.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 2.2, grid: 0.1, gridY: 0.5, height: 260, axes: { xlabel: "posición a lo largo del pastel", ylabel: "La densidad de valor de Bob", xfmt: (v) => v.toFixed(1) },
                params: { c: { min: 0.3, max: 0.95, step: 0.005, value: 0.5, slider: false } },
                curves: [{ f: (x) => 2 * x, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.c, y: () => 0, drag: { x: 'c' }, color: 'violet', r: 9 }],
                under: ({ plot, p, s }) => [
                  s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(p.c)} ${plot.Y(0)} L${plot.X(p.c)} ${plot.Y(2 * p.c)} Z`, class: 'fl-blue-soft' }),
                  s('path', { d: `M${plot.X(p.c)} ${plot.Y(0)} L${plot.X(1)} ${plot.Y(0)} L${plot.X(1)} ${plot.Y(2)} L${plot.X(p.c)} ${plot.Y(2 * p.c)} Z`, class: 'fl-amber-soft' }),
                ],
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(p.c), x2: plot.X(p.c), y1: plot.Y(0), y2: plot.Y(2.1), stroke: 'var(--violet)', 'stroke-width': 2.5 }),
                ],
                readout: (p) => r`corte en $${p.c.toFixed(3)}$: la pieza izquierda vale $${(p.c * p.c).toFixed(3)}$ para Bob, la pieza derecha $${(1 - p.c * p.c).toFixed(3)}$`,
                goal: (p) => Math.abs(p.c * p.c - 0.5) < 0.005,
                hint: r`El valor de la pieza izquierda es el área del triángulo, $c^2$. Hazlo $\frac12$.`,
                solution: { c: 0.705 },
              },
              explain: r`$c^2 = \frac12$ da $c = \frac{1}{\sqrt2} \approx 0.707$. Ahora bien, si Alicia, que valora todas las partes por igual, elige, se queda con la porción **izquierda**: el 70,7% del pastel según su medida. Bob todavía obtiene exactamente la mitad del suyo. Un cortador cuyos gustos difieren de las manos del que elige, el que elige recibe una bonificación.`,
            },
            {
              type: 'mcq',
              title: "Tres personas",
              prompt: r`Con tres personas, un intento natural: Alice corta el pastel en tres trozos que cree que son iguales; Bob elige primero, luego Carol y Alice toma la última. ¿Está esto libre de envidia?`,
              choices: [
                { t: "No: Carol podría valorar la pieza de Bob más que la que recibió, por lo que envidia a Bob.", ok: true },
                { t: "Sí: cada uno eligió libremente", why: "Bob y Alice están bien, pero Carol sólo puede elegir entre dos piezas. Quizás envidie la elección de Bob." },
                { t: "Sí, porque las piezas de Alice son iguales.", why: "Son iguales a Alice, no necesariamente a Carol." },
              ],
              explain: r`La división sin envidia entre tres personas es sorprendentemente complicada. John Selfridge y John Conway encontraron de forma independiente un protocolo elegante alrededor de 1960, que implicaba recortar una pieza y dividir los recortes. Para cualquier número de personas, Haris Aziz y Simon Mackenzie no encontraron hasta 2016 un procedimiento con un número finito garantizado (aunque astronómicamente grande) de pasos.`,
            },
            { /*anim:matching*/
              type: 'explain',
              kicker: "Explora",
              title: "El cuchillo en movimiento",
              body: r`Un procedimiento que **es** justo para tres, inventado por Lester Dubins y Edwin Spanier en 1961. Un cuchillo se desliza lentamente por el pastel. En el momento en que el trozo de su izquierda vale un tercio de todo el pastel **para alguien**, grita "¡para!", lo toma y se va. Repetir con quien quede. Las curvas muestran cuánto le gusta a cada persona cada parte del pastel.`,
              widget: {
                kind: 'graph', xmin: -0.02, xmax: 1.02, ymin: -1.5, ymax: 3.2, grid: false, axes: false, height: 330,
                animate: { param: 't', speed: 0.1, max: 0.85, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const end = KNIFE_CUTS[KNIFE_CUTS.length - 2].to, x = Math.min(end, p.t), over = p.t >= end + 0.12, els = [];
                  // taste curves (density of value along the cake)
                  KNIFE.forEach((k) => {
                    const pts = Array.from({ length: 61 }, (_, i) => [i / 60, k.dens(i / 60)]);
                    els.push(s('path', { d: pts.map(([u, v], i) => `${i ? 'L' : 'M'}${plot.X(u).toFixed(1)} ${plot.Y(v * 0.85 + 0.3).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${k.col})`, 'stroke-width': 2.5 }));
                  });
                  // the cake: pieces already handed out take their owner's colour
                  const y0 = plot.Y(0), y1 = plot.Y(-0.7);
                  els.push(s('rect', { x: plot.X(0), y: y0, width: plot.X(1) - plot.X(0), height: y1 - y0, rx: 6, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  KNIFE_CUTS.forEach((c, n) => {
                    const done = n < KNIFE_CUTS.length - 1 ? x >= c.to : over;
                    if (done) els.push(s('rect', { x: plot.X(c.from), y: y0, width: plot.X(c.to) - plot.X(c.from), height: y1 - y0, class: `fl-${KNIFE[c.who].col}`, opacity: 0.75 }));
                    if (done) els.push(s('text', { x: plot.X((c.from + c.to) / 2), y: (y0 + y1) / 2 + 5, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: KNIFE[c.who].name }));
                  });
                  if (!over) els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(-1.0), y2: plot.Y(0.15), stroke: 'var(--ink)', 'stroke-width': 3 }));
                  for (const [k, u, v, a] of [[0, 1, 1, 'end'], [1, 0.03, 2, 'start'], [2, 0.97, 3, 'end']]) els.push(s('text', { x: plot.X(u), y: plot.Y(v * 0.85 + 0.3) - 8, 'text-anchor': a, class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${KNIFE[k].col})`, text: KNIFE[k].name }));
                  return els;
                },
                readout: (p) => {
                  const end = KNIFE_CUTS[KNIFE_CUTS.length - 2].to, x = Math.min(end, p.t), cur = KNIFE_CUTS.find((c) => x < c.to) || KNIFE_CUTS[KNIFE_CUTS.length - 2];
                  const left = KNIFE_CUTS.slice(KNIFE_CUTS.indexOf(cur)).map((c) => c.who);
                  const vals = left.map((i) => `{${KNIFE[i].col}:${KNIFE[i].name} ${fix(Math.max(0, KNIFE[i].F(x) - KNIFE[i].F(cur.from)) * 100, 0)}%}`).join(' · ');
                  return p.t >= end ? "Alice grita; Carol, la última que queda, se lleva el resto. Cada uno tiene una pieza que, según sus propios ojos, vale al menos un tercio." : `valor de la pieza que queda del cuchillo: ${vals} (un tercio es 33%)`;
                },
              },
              after: r`A Bob le encanta el extremo izquierdo, por lo que grita primero y se va con una pieza corta que valora exactamente en $\tfrac13$. Alice grita a continuación. Carol nunca gritó, por lo que cree que cada pedazo tomado valía **menos** que un tercio: lo que queda vale al menos un tercio para ella (de hecho, alrededor del 86%). Cada uno recibe una parte justa según su propia medida, aunque el procedimiento no evita la envidia.`,
            },
            {
              type: 'mcq',
              title: "Libre de envidia",
              prompt: r`En "Yo corto, tú eliges", ¿qué garantía es válida para **ambas** personas?`,
              choices: [
                { t: r`Cada persona recibe una pieza que valora al menos tanto como la otra (sin envidia)`, ok: true },
                { t: r`Ambos obtienen exactamente la mitad del pastel en peso.`, why: r`Cada uno recibe al menos la mitad según sus propios valores, no necesariamente por peso.` },
                { t: r`El cortador siempre obtiene la mejor pieza.`, why: r`El cortador recibe exactamente la mitad de su propio valor; el que elige puede hacerlo mejor.` },
              ],
              explain: r`El cortador hace dos piezas que valoran por igual, por lo que están contentos con cualquiera de ellas; el que elige toma el que prefiere. Nadie envidia al otro: la división está **libre de envidia**. Para tres o más personas existen procedimientos libres de envidia, pero son sorprendentemente complicados.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cortar por tus propios valores",
              prompt: r`Un pastel de 30 cm tiene chocolate en su mitad izquierda, que valoras el doble por centímetro que la mitad derecha normal. ¿Dónde debes cortar (medido desde el extremo izquierdo) para que ambas piezas valgan exactamente lo mismo **para ti**? (En centímetros)`,
              unit: 'cm',
              answer: 11.25,
              tol: 0.05,
              wrong: [{ v: 15, why: r`Con 15 cm, la mitad de chocolate te valdría el doble.` }],
              explain: r`Su valor total es $2 \times 15 + 1 \times 15 = 45$ unidades, por lo que cada pieza debe valer 22,5. El trozo izquierdo de longitud $x$ (todo chocolate) vale $2x$, por lo que $x = 11.25$ cm. La división justa sólo necesita la **propia** valoración de cada persona, no un acuerdo sobre el valor del pastel.`,
            },
          ],
          recap: [
            "Cortar y elegir ofrece a dos personas una división sin envidia.",
            "Cada persona obtiene al menos su parte justa según su propia valoración.",
            "La división sin envidia entre tres o más personas necesita protocolos más inteligentes.",
          ],
        },
        {
          id: 'rent',
          title: "Dividir el alquiler",
          summary: "Precios de habitaciones sin envidia",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Dos habitaciones, una en alquiler",
              body: r`Alice y Bob comparten un piso con una habitación grande y una habitación pequeña. El alquiler total es de £1.000. ¿Cómo deberían dividirlo?

Cada uno dice cuánto valen las habitaciones para ellos (sumando el alquiler): Alice valora la habitación grande en £600 y la pequeña en £400; Bob los valora en £550 y £450. Una división está **libre de envidia** si cada uno prefiere su propia habitación y precio a los del otro: su **excedente**, valor menos precio, es al menos igual de grande.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Establecer el precio",
              prompt: r`Alice ocupa la habitación grande, Bob la pequeña. Elige el precio de la habitación grande $p$ (la habitación pequeña cuesta $1000 - p$) para que el reparto sea libre de envidia **y** ambos obtengan el mismo excedente.`,
              widget: {
                kind: 'graph', xmin: 500, xmax: 650, ymin: -60, ymax: 110, grid: 25, gridY: 25, height: 270, padL: 48, axes: { xlabel: "precio de la habitación grande (£)", ylabel: "excedente (£)", xAt: 500, yAt: -60 },
                params: { p: { min: 500, max: 650, step: 5, value: 520, slider: false } },
                curves: [{ f: (x) => surplus(x).alice, color: 'coral', width: 3 }, { f: (x) => surplus(x).bob, color: 'blue', width: 3 }, { f: () => 0, color: 'ink', width: 1 }],
                points: [{ x: (p) => p.p, y: (p) => surplus(p.p).alice, drag: { x: 'p' }, color: 'coral' }, { x: (p) => p.p, y: (p) => surplus(p.p).bob, color: 'blue' }],
                under: ({ plot, s }) => [s('rect', { x: plot.X(550), y: plot.Y(110), width: plot.X(600) - plot.X(550), height: plot.Y(-60) - plot.Y(110), class: 'fl-teal-soft', opacity: 0.5 })],
                extra: ({ plot, s }) => [
                  s('text', { x: plot.X(575), y: plot.Y(100), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: 'envy-free' }),
                ],
                readout: (p) => {
                  const u = surplus(p.p);
                  return `habitación grande £${p.p}, pequeña £${1000 - p.p}: el excedente de Alice **£${u.alice}**, el de Bob **£${u.bob}**`;
                },
                goal: (p) => p.p === 575,
                hint: "Encuentra dónde se cruzan las dos líneas sobrantes.",
                solution: { p: 575 },
              },
              explain: r`En $p = £575$, Alice paga £575 por una habitación que para ella vale £600 (excedente de £25), y Bob paga £425 por una habitación que vale £450 (excedente de £25). Cualquier precio entre £550 y £600 es envidiable; £575 comparten las ganancias por igual.`,
            },
            {
              type: 'numeric',
              title: "El límite de Bob",
              body: r`Bob valora la habitación grande en £550 y la habitación pequeña en £450. Alice toma la habitación grande al precio $p$ y Bob paga el resto, $1000 - p$, por la habitación pequeña.`,
              prompt: r`¿Cuál es el precio **más bajo** para la habitación grande en la que Bob no envidia a Alice?`,
              hint: r`El excedente de Bob en la habitación pequeña, $450 - (1000 - p)$, debe ser al menos lo que obtendría en la habitación grande, $550 - p$.`,
              unit: '£',
              answer: 550,
              wrong: [{ v: 600, why: "Ese es el precio más alto que Alice aceptará por la habitación grande." }, { v: 500, why: "A £500 cada una, Bob preferiría tener la habitación grande (que para él vale £550) que la pequeña (£450)." }],
              explain: r`Bob está feliz cuando $450 - (1000 - p) \ge 550 - p$, que le da $p \ge 550$. Debajo de eso, la gran sala se convierte en una ganga que Bob desearía tener.`,
            },
            {
              type: 'mcq',
              title: "Más compañeros de piso",
              prompt: r`¿Existe siempre un reparto de alquiler sin envidias para cualquier número de compañeros de piso y de habitaciones?`,
              choices: [
                { t: "Sí, bajo suposiciones leves (como que todos prefieran una habitación gratuita a una paga), como lo demostró Francis Su usando el lema de Sperner.", ok: true },
                { t: "No: con tres o más personas siempre hay alguien que envidia", why: "Sorprendentemente, un resultado combinatorio sobre triángulos de colores garantiza una división sin envidia." },
                { t: "Sólo si todos valoran las habitaciones de la misma manera.", why: "Las diferentes valoraciones son exactamente lo que hace que las divisiones sin envidia sean interesantes, y todavía existen." },
              ],
              explain: r`La prueba de Francis Su de 1999 utiliza **el lema de Sperner**, un hecho sobre cómo colorear las esquinas de los triángulos en un triángulo subdividido. Sitios web como Spliddit ponen en práctica estas ideas para el alquiler, las tareas del hogar y los costos compartidos.`,
            },
            {
              type: 'mcq',
              title: "¿Intercambiar las habitaciones?",
              prompt: r`Volviendo a los valores originales (Alice: grande £600, pequeño £400; Bob: grande £550, pequeño £450). Supongamos que Bob ocupa la habitación grande y Alice la pequeña. ¿Existe un $p$ con precio de habitación grande que lo haga libre de envidia?`,
              choices: [
                { t: r`No: Alice necesitaría $p \ge 600$, pero Bob necesitaría $p \le 550$`, ok: true },
                { t: r`Sí: $p = £575$ vuelve a funcionar`, why: r`A £575, el excedente de Bob es $550 - 575 = -£25$, mientras que la habitación pequeña le daría $450 - 425 = £25$: envidia a Alice.` },
                { t: "Sí: cualquier precio vale si ambos están de acuerdo.", why: "La ausencia de envidia depende de los valores propios de cada uno, que ningún acuerdo cambia." },
              ],
              explain: r`Alice está contenta con la habitación pequeña sólo si $400 - (1000 - p) \ge 600 - p$, es decir, $p \ge 600$. Bob se contenta con la sala grande sólo si $550 - p \ge 450 - (1000 - p)$, es decir, $p \le 550$. Ambos no pueden aguantar. Darle a Alice la habitación grande vale $600 + 450 = £1050$ para la pareja; el intercambio solo $550 + 400 = £950$. Las divisiones sin envidia siempre utilizan una asignación que maximiza el valor total.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Preferencias más fuertes",
              prompt: r`Alice ahora valora la habitación grande en £700 (la pequeña £300), mientras que Bob todavía las valora en £550 y £450. ¿Qué precio por la habitación grande da a ambos el mismo excedente?`,
              unit: '£',
              answer: 625,
              wrong: [{ v: 575, why: "La valoración de Alice cambió. Resuelve 700 − p = 450 − (1000 − p)." }],
              explain: r`$700 - p = p - 550$, entonces $p = £625$: cada uno obtiene £75 de excedente. Alice paga más porque quiere más la habitación grande y eso los beneficia a ambos.`,
            },
          ],
          recap: [
            "Sin envidia: cada uno prefiere su propia habitación a su precio.",
            "Con dos personas hay un abanico de precios sin envidia; el excedente igual elige uno.",
            "Existen divisiones de alquiler sin envidia para cualquier número de personas (Su, según el lema de Sperner).",
          ],
        },
        {
          id: 'kidneys',
          title: "Intercambio de riñones",
          summary: "Emparejamiento que salva vidas",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Intercambio de donantes",
              body: r`Muchas personas que necesitan un riñón tienen un amigo o familiar dispuesto a donarlo, pero cuyo riñón no es compatible (el tipo de sangre o de tejido no coincide). La venta de riñones es ilegal en casi todas partes, entonces, ¿cómo se puede ayudar a esos pares?

**Intercambio**: si el donante 1 coincide con el paciente 2 y el donante 2 coincide con el paciente 1, los dos pares se intercambian. Los ciclos más largos (1 → 2 → 3 → 1) también funcionan. Alvin Roth, Tayfun Sönmez y Utku Ünver diseñaron los sistemas de correspondencia que se utilizan actualmente en EE. UU. y el Reino Unido.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Planifica los intercambios",
              prompt: r`Cinco pares incompatibles. Una flecha de $i$ a $j$ significa que el donante $i$ puede donar al paciente $j$. Los intercambios deben ser ciclos de duración 2 o 3, y ningún par puede estar en dos ciclos. Elige el plan que ofrezca **la mayor cantidad de trasplantes**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: 0, ymax: 6.2, grid: false, axes: false, height: 300,
                params: { k: { min: 0, max: 4, step: 1, value: 0, label: "planear", color: 'violet', format: (v) => KID_PLANS[v].name } },
                extra: ({ plot, p, s, arrow }) => {
                  const used = new Set();
                  for (const c of KID_PLANS[p.k].cycles) c.forEach((v, i) => used.add(`${v}-${c[(i + 1) % c.length]}`));
                  const els = [];
                  for (const [a, b] of KID_ARROWS) {
                    const [x1, y1] = KID_POS[a], [x2, y2] = KID_POS[b];
                    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, off = 0.18, sh = 0.55;
                    const on = used.has(`${a}-${b}`);
                    els.push(arrow(plot.X(x1 + (dx / L) * sh + nx * off), plot.Y(y1 + (dy / L) * sh + ny * off), plot.X(x2 - (dx / L) * sh + nx * off), plot.Y(y2 - (dy / L) * sh + ny * off), { color: on ? 'var(--violet)' : 'var(--ink-3)', width: on ? 4 : 2, head: 11 }));
                  }
                  for (const [id, [x, y]] of Object.entries(KID_POS)) {
                    const inPlan = KID_PLANS[p.k].cycles.some((c) => c.includes(+id));
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 20, class: inPlan ? 'fl-teal' : 'fl-surface', stroke: 'var(--ink)', 'stroke-width': 2 }));
                    els.push(s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', class: 'lbl', text: id }));
                  }
                  return els;
                },
                readout: (p) => `**${kidCount(p.k)}** trasplantes (${KID_PLANS[p.k].name})`,
                goal: (p) => kidCount(p.k) === 5,
                hint: "Busca un ciclo de 3 que utilice los pares 1 y 2, dejando los pares 4 y 5 libres para intercambiarse entre sí.",
                solution: { k: 3 },
              },
              explain: r`El ciclo de 3 1 → 2 → 3 → 1 más el intercambio 4 ⇄ 5 otorga trasplantes a los **5** pacientes. El tentador ciclo 3 2 → 3 → 4 bloquea los otros intercambios y solo ayuda a 3. Elegir bien los intercambios es un problema de optimización que los sistemas reales resuelven con programación entera en miles de pares.`,
            },
            {
              type: 'numeric',
              title: "Cirugía simultánea",
              prompt: r`Los intercambios en un ciclo generalmente se realizan al mismo tiempo, por lo que nadie puede echarse atrás después de que su pareja haya recibido un riñón. ¿Cuántas operaciones (extirpaciones y trasplantes) necesita un ciclo de 3 vías a la vez?`,
              unit: "operaciones",
              answer: 6,
              wrong: [{ v: 3, why: "A cada uno de los 3 donantes se le extrae un riñón y cada uno de los 3 pacientes recibe uno." }],
              explain: r`3 operaciones de donación más 3 trasplantes: 6 equipos quirúrgicos y quirófanos a la vez. Por eso los ciclos de más de 3 son raros.`,
            },
            {
              type: 'mcq',
              title: "Cadenas",
              prompt: r`Un **donante altruista** ofrece un riñón a un extraño, iniciando una cadena: se lo dan al paciente 1, el donante 1 se lo da al paciente 2, y así sucesivamente. ¿Por qué no es necesario que las cadenas sean simultáneas?`,
              choices: [
                { t: "Si un donante se echa atrás, la cadena se detiene antes de tiempo: nadie ha donado un riñón sin que su pareja lo reciba", ok: true },
                { t: "Es ilegal hacer cadenas simultáneamente", why: "Se trata de incentivos: en una cadena, cada pareja recibe antes de que su donante dé." },
                { t: "Porque los donantes altruistas son más rápidos de operar", why: "La cuestión es el orden: el paciente de cada par recibe antes de que su donante done." },
              ],
              explain: r`En una cadena, el paciente de cada par recibe un riñón **antes** de que su donante le dé uno, por lo que un eslabón roto no le cuesta un riñón a nadie. Se han llevado a cabo cadenas de decenas de trasplantes en todo Estados Unidos.`,
            },
            {
              type: 'numeric',
              title: "Posibles cambios",
              prompt: r`Diez pares de pacientes-donantes incompatibles se unen a un registro. Si, en principio, cada par pudiera intercambiarse entre sí, ¿cuántos posibles intercambios bidireccionales habría que considerar?`,
              answer: 45,
              hint: "Cada uno de los 10 pares podría intercambiarse con otros 9, dando 10 × 9. Pero un intercambio entre el par A y el par B es el mismo intercambio que uno entre B y A, por lo que cada intercambio se ha contado dos veces.",
              explain: r`$\binom{10}{2} = \frac{10 \times 9}{2} = 45$. La compatibilidad real descarta la mayoría de ellos, y la parte difícil es elegir un conjunto de intercambios y cadenas que no se superpongan, un problema de optimización resuelto por computadora en los programas nacionales.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un regalo, muchas vidas.",
              prompt: r`Un donante altruista inicia una cadena a través de 10 pares incompatibles, y el donante del último par se lo da a alguien en la lista de espera. ¿Cuántos trasplantes produce la cadena en total?`,
              unit: "trasplantes",
              answer: 11,
              wrong: [{ v: 10, why: "Cuenta también la donación final a la lista de espera." }, { v: 1, why: "El regalo del altruista activa cada donación en la cadena." }],
              explain: r`10 pacientes en las parejas, más 1 en lista de espera: **11** trasplantes procedentes de un único regalo altruista. La teoría del emparejamiento ayuda a convertir la generosidad individual en el mayor impacto posible.`,
            },
          ],
          recap: [
            "Las parejas donante-paciente incompatibles pueden intercambiarse en ciclos de 2 o 3.",
            "Elegir qué ciclos ejecutar es un problema de optimización.",
            "Las cadenas iniciadas por donantes altruistas pueden producir muchos trasplantes.",
          ],
        },
        {
          id: 'assignment',
          title: "El problema de la asignación",
          summary: "¿Quién debería hacer qué trabajo?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Emparejar personas con trabajos",
              body: r`Tres trabajadores, tres trabajos y una tabla de cuánto tiempo (en horas) tardaría cada trabajador en cada trabajo. Asigne a cada trabajador exactamente un trabajo para que el tiempo **total** sea el menor posible.

Este es el **problema de asignación**. Con los trabajadores $n$ hay posibles asignaciones $n!$, por lo que comprobarlas todas rápidamente se vuelve inútil. Pero existen algoritmos inteligentes, como el método húngaro (Kuhn, 1955), que lo resuelven rápidamente.`,
            },
            {
              type: 'numeric',
              title: "Demasiados para comprobar",
              prompt: r`¿Cuántas formas diferentes hay de asignar 10 trabajadores a 10 puestos de trabajo, uno cada uno?`,
              answer: 3628800,
              explain: r`$10! = 3{,}628{,}800$. Para 20 trabajadores se trata de $2.4 \times 10^{18}$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra la tarea más barata",
              prompt: r`Las horas que cada trabajador necesita por trabajo se muestran en la tabla. Revise las 6 tareas posibles y encuentre la que tenga el **total más pequeño**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, maxWidth: 520, height: 260,
                params: { k: { min: 0, max: 5, step: 1, value: 0, label: "tarea", color: 'violet', format: (v) => `#${v + 1}` } },
                extra: ({ plot, p, s }) => { const C = [[1, 4, 6], [2, 9, 9], [5, 3, 8]], P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][p.k], W = ["anna", 'Bob', "gato"], J = ['A', 'B', 'C'], out = [], T = (x, y, t, st) => s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: st || 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: t }); J.forEach((j, c) => out.push(T(2.5 + 1.5 * c, 4.4, `trabajo ${j}`, 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))'))); W.forEach((w, r) => { out.push(T(0.9, 3.4 - r, w)); C[r].forEach((v, c) => { const on = P[r] === c; out.push(s('rect', { x: plot.X(1.9 + 1.5 * c), y: plot.Y(3.8 - r), width: plot.X(1.2) - plot.X(0), height: plot.Y(0) - plot.Y(0.8), rx: 6, class: on ? 'fl-violet' : 'fl-card', stroke: 'var(--line-2)' }), s('text', { x: plot.X(2.5 + 1.5 * c), y: plot.Y(3.4 - r) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px))', fill: on ? 'var(--card)' : 'var(--ink-2)', text: String(v) })); }); }); out.push(T(8.3, 2.4, `total ${P.reduce((t, c, r) => t + C[r][c], 0)}h`, 'font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))')); return out; },
                readout: (p) => { const C = [[1, 4, 6], [2, 9, 9], [5, 3, 8]], P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][p.k]; return `Ann → ${'ABC'[P[0]]}, Bob → ${'ABC'[P[1]]}, Cat → ${'ABC'[P[2]]} · total **${P.reduce((t, c, r) => t + C[r][c], 0)} horas**`; },
                goal: (p) => p.k === 4,
                hint: "Bob es lento en todo excepto en el trabajo A.",
                solution: { k: 4 },
              },
              explain: r`Lo mejor es Ann → C, Bob → A, Cat → B: $6 + 2 + 3 = 11$ horas. Observa que Ann no consigue su mejor trabajo (A, 1 hora): Bob es mucho peor en los otros trabajos que es mejor que le den A.`,
            },
            {
              type: 'mcq',
              title: "¿Coger lo mejor primero?",
              body: r`Horas que cada trabajador necesita para cada trabajo:

| | trabajo A | trabajo B | trabajo C |
|---|---|---|---|
| **Ana** | 1 | 4 | 6 |
| **Bob** | 2 | 9 | 9 |
| **gato** | 5 | 3 | 8 |`,
              prompt: r`Un enfoque codicioso elige primero la entrada más barata de la tabla (Ann → A, 1 hora), luego la más barata restante, y así sucesivamente. ¿Qué total da aquí?`,
              choices: [
                { t: "13 horas: peor que las mejores 11 posibles", ok: true },
                { t: "11 horas: el codicioso siempre encuentra lo mejor", why: "Después de Ann → A, el restante más barato es Cat → B (3), dejando a Bob → C (9): 13 horas." },
                { t: "18 horas", why: "Greedy elige Ann → A (1), luego Cat → B (3), luego Bob → C (9)." },
              ],
              explain: r`Codicioso da $1 + 3 + 9 = 13$. Conseguir la mejor combinación desde el principio puede obligar a tomar decisiones costosas más adelante. El método húngaro evita esto ajustando toda la tabla a la vez.`,
            },
            {
              type: 'numeric',
              title: "Cambiando una fila",
              body: r`La misma tabla de horarios:

| | trabajo A | trabajo B | trabajo C |
|---|---|---|---|
| **Ana** | 1 | 4 | 6 |
| **Bob** | 2 | 9 | 9 |
| **gato** | 5 | 3 | 8 |`,
              prompt: r`El método húngaro se basa en un hecho simple: si suma el mismo número a cada entrada en la fila de un trabajador, la mejor asignación sigue siendo la misma. Si cada uno de los tiempos de Bob aumentara en 5 horas, ¿en cuánto cambiaría el mejor total?`,
              unit: 'h',
              answer: 5,
              explain: r`Bob hace exactamente un trabajo en cada tarea, por lo que cada total aumenta exactamente en 5 y la clasificación de las tareas no cambia. El algoritmo resta los mínimos de filas y columnas para crear ceros y luego busca una asignación utilizando solo ceros.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fuerza bruta para veinte",
              prompt: r`Una computadora verifica un millón de asignaciones por segundo. ¿Aproximadamente cuántos **miles de años** se necesitarían para verificar todas las asignaciones $20! \approx 2.43 \times 10^{18}$ de 20 trabajadores? (Un año equivale aproximadamente a $3.16 \times 10^7$ segundos).`,
              unit: "mil años",
              answer: 2.43e18 / 1e6 / 3.156e7 / 1000,
              relTol: 0.03,
              explain: r`$\frac{2.43 \times 10^{18}}{10^6} = 2.4 \times 10^{12}$ s, unos **77.000 años**. El método húngaro resuelve el mismo problema en aproximadamente $n^3 = 8{,}000$ pasos: una fracción de milisegundo.`,
            },
          ],
          recap: [
            "Asigne n trabajadores a n trabajos para minimizar el costo total: n! posibilidades.",
            "Las elecciones codiciosas pueden fracasar; el método húngaro encuentra el óptimo en aproximadamente n³ pasos.",
            "Agregar una constante a una fila o columna no cambia la mejor asignación.",
          ],
        },
      ],
    },
  ],
};
