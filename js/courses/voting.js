const r = String.raw;

// ── a small election engine: 3 candidates, 4 ballot types ──
const TYPES = [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'B', 'A'], ['C', 'A', 'B']];
const CANDS = ['A', 'B', 'C'];
const COL = { A: 'blue', B: 'coral', C: 'teal' };
function ballots(p) {
  return TYPES.map((t, i) => ({ order: t, n: p[`n${i}`] }));
}
const top = (scores) => {
  const best = Math.max(...Object.values(scores));
  const w = Object.keys(scores).filter((k) => scores[k] === best);
  return w.length === 1 ? w[0] : 'tie';
};
function plurality(bs) {
  const s = { A: 0, B: 0, C: 0 };
  for (const b of bs) s[b.order[0]] += b.n;
  return s;
}
function runoff(bs) {
  const s = plurality(bs);
  const low = Math.min(...Object.values(s));
  const losers = CANDS.filter((c) => s[c] === low);
  if (losers.length > 1) return 'tie';
  const out = losers[0];
  const s2 = {};
  for (const c of CANDS) if (c !== out) s2[c] = 0;
  for (const b of bs) {
    const pick = b.order.find((c) => c !== out);
    s2[pick] += b.n;
  }
  return top(s2);
}
function borda(bs) {
  const s = { A: 0, B: 0, C: 0 };
  for (const b of bs) b.order.forEach((c, i) => (s[c] += (2 - i) * b.n));
  return s;
}
function condorcet(bs) {
  for (const c of CANDS) {
    if (CANDS.every((d) => d === c || bs.reduce((acc, b) => acc + (b.order.indexOf(c) < b.order.indexOf(d) ? b.n : -b.n), 0) > 0)) return c;
  }
  return 'none';
}
const params = (v) => Object.fromEntries(v.map((x, i) => [`n${i}`, { min: 0, max: 10, step: 1, value: x, label: TYPES[i].join(' > '), color: COL[TYPES[i][0]], format: (y) => `${y}` }]));
const electionExtra = ({ plot, p, s }) => {
  const sc = plurality(ballots(p));
  const max = Math.max(1, ...Object.values(sc));
  return CANDS.flatMap((c, i) => {
    const x = 1 + i * 2, hgt = (sc[c] / max) * 2.6;
    return [
      s('rect', { x: plot.X(x - 0.6), y: plot.Y(hgt), width: plot.X(x + 0.6) - plot.X(x - 0.6), height: plot.Y(0) - plot.Y(hgt), rx: 6, class: `fl-${COL[c]}` }),
      s('text', { x: plot.X(x), y: plot.Y(0) + 22, 'text-anchor': 'middle', style: 'font-weight:700;font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))', text: c }),
      s('text', { x: plot.X(x), y: plot.Y(hgt) - 8, 'text-anchor': 'middle', class: 'lbl', text: `${sc[c]} primero` }),
    ];
  });
};
const electionReadout = (p) => {
  const bs = ballots(p);
  const name = (w) => (w === 'tie' ? 'tie' : w === 'none' ? "ninguno (¡un ciclo!)" : `**${w}**`);
  return `Pluralidad: ${name(top(plurality(bs)))} · Escorrentía: ${name(runoff(bs))} · Borda: ${name(top(borda(bs)))} · Condorcet: ${name(condorcet(bs))}`;
};

// ── instant runoff monotonicity: k of the B > C > A voters move A to the top ──
const irvBallots = (k) => ({ n0: 6 + k, n1: 6 - k, n2: 0, n3: 5 });
// ── gerrymandering: 5 × 5 grid of voters (1 = orange), three district maps ──
const GRID = [
  [1, 1, 1, 1, 0],
  [1, 1, 0, 0, 1],
  [0, 0, 1, 1, 1],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0],
];
const MAPS = [
  { name: "tiras verticales", d: (r, c) => c },
  { name: "tiras horizontales", d: (r) => r },
  { name: "bloques", d: (r, c) => [[0, 0, 1, 1, 1], [0, 0, 1, 1, 2], [0, 3, 2, 2, 2], [3, 3, 3, 3, 2], [4, 4, 4, 4, 4]][r][c] },
];
const districtResults = (m) => {
  const o = [0, 0, 0, 0, 0];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) o[MAPS[m].d(r, c)] += GRID[r][c];
  return o; // orange voters in each district (of 5)
};
// ── Banzhaf power: parties with 4, 3, 2, 1 seats ──
const SEATS = [4, 3, 2, 1];
const swings = (q) => {
  const cnt = [0, 0, 0, 0];
  for (let mask = 0; mask < 16; mask++) {
    const tot = SEATS.reduce((a, w, i) => a + (mask >> i & 1 ? w : 0), 0);
    if (tot >= q) SEATS.forEach((w, i) => { if (mask >> i & 1 && tot - w < q) cnt[i]++; });
  }
  return cnt;
};

// an instant-runoff count with 100 voters; each group is coloured by its first choice
const IRV_GROUPS = [
  { n: 34, rank: ['A', 'B', 'C', 'D'], col: 'blue' },
  { n: 28, rank: ['B', 'C', 'A', 'D'], col: 'coral' },
  { n: 22, rank: ['C', 'B', 'A', 'D'], col: 'teal' },
  { n: 10, rank: ['D', 'C', 'B', 'A'], col: 'amber' },
  { n: 6, rank: ['D', 'B', 'C', 'A'], col: 'amber' },
];
// who each group backs once the listed candidates are out
const irvVote = (g, out) => g.rank.find((c) => !out.includes(c));

export default {
  id: 'voting',
  subject: 'math',
  title: "Sistemas de votación y equidad",
  level: "Intermedio",
  cover: 'voting',
  tagline: "Elecciones, paradojas, gerrymanders, escaños y poder de voto.",
  description: r`¿Quién "debería" ganar unas elecciones? Depende de cómo cuentes. Compara sistemas de votación en las mismas papeletas, conozca la paradoja de Condorcet y el teorema de imposibilidad de Arrow, observe cómo la segunda vuelta castiga a un candidato por obtener apoyo, vuelva a dibujar distritos para cambiar una elección, vea cómo dividir los escaños puede salir extrañamente mal y mida quién realmente tiene el poder.`,
  prereq: "Lógica y demostración",
  chapters: [
    {
      title: "Contando votos",
      summary: "Mismas papeletas, diferentes ganadores.",
      lessons: [
        {
          id: 'methods',
          title: "Métodos de votación",
          summary: "Pluralidad, escorrentía, Borda",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Una elección, nueve votantes",
              body: r`Nueve votantes clasifican a tres candidatos:

| votantes | 1er | 2do | 3er |
|---|---|---|---|
| 4 | A | B | C |
| 3 | B | C | A |
| 2 | C | B | A |

¿Quién debería ganar? Depende del método:
- **Pluralidad**: gana la mayor cantidad de votos de primera opción.
- **Segunda vuelta instantánea**: elimine al candidato con la menor cantidad de primeras opciones, mueva esas boletas a su siguiente opción y repita.
- **Cuenta Borda**: 2 puntos por el 1er lugar, 1 por el 2do, 0 por el 3er.`,
            },
            {
              type: 'mcq',
              title: "Pluralidad",
              body: r`Las clasificaciones de los nueve votantes:

| votantes | 1er | 2do | 3er |
|---|---|---|---|
| 4 | A | B | C |
| 3 | B | C | A |
| 2 | C | B | A |`,
              prompt: r`¿Quién gana por pluralidad?`,
              cols: 3,
              choices: [
                { t: 'A', ok: true },
                { t: 'B', why: "B tiene 3 votos de primera opción. A tiene 4." },
                { t: 'C', why: "C tiene sólo 2 votos de primera opción." },
              ],
              explain: r`A tiene 4 votos de primera opción, la mayor cantidad. ¡Pero 5 de los 9 votantes ocupan el puesto A **último**!`,
            },
            {
              type: 'numeric',
              title: "Conteo de borda",
              body: r`Los mismos nueve votantes:

| votantes | 1er | 2do | 3er |
|---|---|---|---|
| 4 | A | B | C |
| 3 | B | C | A |
| 2 | C | B | A |`,
              prompt: r`¿Cuál es la puntuación Borda de B (2 puntos por el 1.º, 1 por el 2.º, 0 por el 3.º)?`,
              answer: 12,
              wrong: [{ v: 6, why: r`Cuenta también los segundos puestos de B: los 4 votantes A y los 2 votantes C dan cada uno a B 1 punto.` }, { v: 9, why: r`$3 \times 2 + 4 \times 1 + 2 \times 1 = 12$.` }],
              explain: r`B obtiene $3 \times 2 = 6$ puntos por los primeros lugares más $4 + 2 = 6$ por los segundos lugares: **12**. A obtiene $4 \times 2 = 8$ y C obtiene $2 \times 2 + 3 \times 1 = 7$. Entonces Borda elige **B**, y también lo hace la segunda vuelta instantánea (C es eliminado y sus 2 votos van a B, superando a A 5 a 4).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer que los métodos no estén de acuerdo",
              prompt: r`Cada control deslizante establece cuántos votantes emiten cada tipo de boleta. En este momento todos los métodos concuerdan. Cambia los números para que **pluralidad y Borda elijan ganadores diferentes**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: -0.6, ymax: 3.2, grid: false, axes: false, height: 230,
                params: params([6, 2, 1, 0]),
                extra: electionExtra,
                readout: electionReadout,
                goal: (p) => { const bs = ballots(p); const a = top(plurality(bs)), b = top(borda(bs)); return a !== 'tie' && b !== 'tie' && a !== b; },
                hint: "Prueba la elección de nueve votantes anterior: 4 para A > B > C, 3 para B > C > A, 2 para C > B > A.",
                solution: { n0: 4, n1: 3, n2: 2, n3: 0 },
              },
              explain: r`Un candidato que es la **primera** opción de muchos votantes pero la **última** opción de muchos otros puede ganar la pluralidad y perder a Borda, donde el amplio apoyo de la segunda opción también cuenta.`,
            },
            {
              type: 'numeric',
              title: "Puntos borda",
              prompt: r`Con 4 candidatos, un conteo de Borda da 3 puntos para la primera preferencia, 2 para la segunda, 1 para la tercera y 0 para la última. Un candidato ocupa el primer lugar por 5 votantes, el segundo por 3 votantes y el último por 2 votantes. ¿Cuántos puntos obtiene?`,
              answer: 21,
              explain: r`$5 \times 3 + 3 \times 2 + 2 \times 0 = 21$. Borda premia el agrado de la mayoría, no solo ser la primera opción de muchas personas.`,
            },
            {
              type: 'mcq',
              title: "Votación de aprobación",
              prompt: r`En la **votación de aprobación**, cada votante marca a cada candidato que considera aceptable y el que tiene más marcas gana. ¿Cuál es su principal atractivo?`,
              choices: [
                { t: "Nunca se perjudica a un favorito apoyando también a un candidato de compromiso, lo que reduce el efecto spoiler.", ok: true },
                { t: "Siempre elige al ganador de Condorcet.", why: "A menudo es así, pero no siempre: depende de dónde trazan la línea de aprobación los votantes." },
                { t: "Necesita votantes para clasificar a cada candidato.", why: "Es más simple que clasificar: simplemente aprobar o no." },
              ],
              explain: r`Aprobar un favorito con posibilidades remotas **y** un compromiso viable no cuesta nada. Algunas sociedades científicas y las ciudades de Fargo y St. Louis utilizan la votación de aprobación. Sin embargo, como todo método, tiene defectos: los teoremas del estilo de las flechas también se aplican a él, en forma modificada.`,
            },
          ],
          recap: [
            "La pluralidad sólo cuenta las primeras opciones. Runoff y Borda utilizan clasificaciones completas.",
            "Las mismas papeletas pueden producir diferentes ganadores según diferentes métodos.",
            "Un ganador por pluralidad puede quedar en último lugar por mayoría.",
          ],
        },
        {
          id: 'paradoxes',
          title: "Paradojas electorales",
          summary: "Condorcet y Flecha",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Cara a cara",
              body: r`El marqués de Condorcet (1785) sugirió un estándar natural: un candidato que vence a **todos** los demás candidatos en una contienda uno a uno debería ganar. Un candidato así es un **ganador Condorcet**.

En la elección de nueve votantes, B vence a A (5 a 4) y B vence a C (7 a 2), por lo que B es el ganador de Condorcet, pero la pluralidad eligió a A.`,
            },
            {
              type: 'mcq',
              title: "Piedra, papel, tijera",
              prompt: r`Se clasifican tres votantes: A > B > C, B > C > A y C > A > B. ¿Quién es el ganador de Condorcet?`,
              choices: [
                { t: "No hay ninguno: A vence a B, B vence a C y C vence a A.", ok: true },
                { t: 'A', why: "C vence a A: dos de los tres votantes prefieren C a A." },
                { t: 'B', why: "A vence a B: dos votantes prefieren A a B." },
              ],
              explain: r`Cada candidato gana un enfrentamiento y pierde otro, por lo que las preferencias del grupo forman un **ciclo**, aunque cada individuo es perfectamente consistente. Esta es la **paradoja de Condorcet**: las mayorías pueden ser intransitivas.`,
            },
            {
              type: 'explain',
              title: "Teorema de imposibilidad de Arrow",
              body: r`En 1951, Kenneth Arrow preguntó: ¿existe **algún** método de votación clasificada que satisfaga algunas condiciones obviamente razonables?

1. Si todos los votantes prefieren X a Y, el grupo también debería hacerlo.
2. La clasificación del grupo de X versus Y debería depender sólo de cómo los votantes clasifican a X versus Y (agregar o eliminar un tercer candidato no debería cambiar la situación).
3. No existe un dictador cuya preferencia decida siempre.

Arrow demostró que con tres o más candidatos, **ningún método satisface a los tres**. Ganó el Premio Nobel de Economía en 1972, en parte por este resultado.`,
            },
            {
              type: 'numeric',
              title: "Todos los concursos",
              prompt: r`Para encontrar un ganador de Condorcet entre 5 candidatos, ¿cuántas contiendas cara a cara diferentes deben compararse?`,
              answer: 10,
              wrong: [{ v: 20, why: "A vs B es el mismo concurso que B vs A: dividir por 2." }, { v: 5, why: r`Cada par de candidatos es un concurso: $\binom{5}{2}$.` }],
              explain: r`Pares $\binom{5}{2} = \frac{5 \times 4}{2} = 10$. Las boletas clasificadas contienen toda la información necesaria para realizar cada una de estas contiendas a la vez.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el spoiler",
              body: r`100 votantes. 40 prefieren A. El resto prefiere B a A, pero a $c$ de ellos les gusta más el candidato C (con B en segundo lugar). En el caso de pluralidad, cada votante respalda sólo a su favorito. Encuentra el número **más pequeño** de votantes C que entrega la elección a A, aunque la mayoría de los votantes prefieren B a A.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 82, grid: false, axes: false, maxWidth: 480, height: 300,
                params: { c: { min: 0, max: 40, step: 1, value: 10, label: "votantes C", color: 'amber' } },
                extra: ({ plot, p, s }) => { const bars = [['A', 40, 'coral', 0.8], ['B', 60 - p.c, 'blue', 2.2], ['C', p.c, 'amber', 3.6], ['A', 40, 'coral', 6.4], ['B', 60, 'blue', 7.8]], out = []; for (const [n, v, c, x] of bars) out.push(s('rect', { x: plot.X(x), y: plot.Y(v), width: plot.X(1.1) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 4, class: `fl-${c}` }), s('text', { x: plot.X(x + 0.55), y: plot.Y(v) - 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: `${n}: ${v}` })); out.push(s('text', { x: plot.X(2.7), y: plot.Y(77), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "voto de pluralidad" }), s('text', { x: plot.X(7.65), y: plot.Y(77), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "A contra B, cara a cara" })); return out; },
                readout: (p) => { const B = 60 - p.c; const win = 40 > B && 40 > p.c ? 'A' : B > p.c && B > 40 ? 'B' : p.c > 40 ? 'C' : "una corbata"; return `Ganador de pluralidad: **${win}** · cara a cara, B vence a A **60–40**`; },
                goal: (p) => p.c === 21,
                hint: "A gana la pluralidad una vez que los votos de primera opción de B caen por debajo de 40.",
                solution: { c: 21 },
              },
              explain: r`Con 21 votantes C, el apoyo de primera opción de B cae a 39 y A gana con 40, aunque 60 votantes prefieren B a A. C no puede ganar, pero cambia quién lo hace: el efecto saboteador. Los sistemas de clasificación, como la segunda vuelta instantánea, transferirían los votos de C a B.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El efecto spoiler",
              prompt: r`En una elección pluralista, el candidato B lidera a C. Luego ingresa un nuevo candidato, D, similar a B, y C gana. ¿Cuál de las condiciones de Arrow se rompe aquí la pluralidad?`,
              choices: [
                { t: "Condición 2: un candidato irrelevante cambió el resultado B versus C", ok: true },
                { t: "Condición 1", why: "No todos preferían B a C, por lo que la condición 1 no se aplica." },
                { t: "Condición 3", why: "No hay ningún dictador en la votación por pluralidad." },
              ],
              explain: r`Las opiniones de los votantes sobre B versus C no cambiaron, pero dividir el voto tipo B le dio la victoria a C. Ese es el **efecto spoiler**, una violación de la "independencia de alternativas irrelevantes". El teorema de Arrow dice que todo método de clasificación debe romper **algo**: diseñar elecciones significa elegir con qué defectos vivir.`,
            },
          ],
          recap: [
            "Un ganador de Condorcet vence a todos los rivales cara a cara, pero puede que no exista.",
            "Las preferencias mayoritarias pueden formar ciclos (la paradoja de Condorcet).",
            "Flecha: ningún método clasificado con más de 3 candidatos cumple todas las condiciones de equidad.",
          ],
        },
        {
          id: 'irv',
          title: "Voto alternativo por eliminación",
          summary: "Votaciones ordenadas y una extraña paradoja",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Eliminar y transferir",
              body: r`**La votación de segunda vuelta instantánea** (IRV o "votación por orden de preferencia") utiliza boletas por orden de preferencia:
1. Cuenta las primeras preferencias. Si alguien tiene mayoría, gana.
2. De lo contrario, elimine al candidato con la menor cantidad de primeras preferencias y pase cada una de sus boletas a su siguiente opción.
3. Repita.

Se utiliza en las elecciones australianas, para el alcalde de la ciudad de Nueva York y en las elecciones presidenciales irlandesas.`,
            },
            { /*anim:voting*/
              type: 'explain',
              kicker: "Explora",
              title: "Mira el conteo",
              body: r`100 votantes clasifican a cuatro candidatos. Cada barra está hecha de papeletas, coloreadas según la **primera** elección del votante. En cada ronda, el candidato que quedó en último lugar queda eliminado y sus votos pasan al siguiente nombre que aún está en carrera. La línea discontinua es la mayoría (51 votos).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4.4, ymin: -9, ymax: 72, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 0.55, max: 7, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const C = ['A', 'B', 'C', 'D'], stages = [[], ['D'], ['D', 'C']];
                  const k = Math.min(2, Math.floor(p.t / 2.4)), f = Math.min(1, Math.max(0, (p.t - 2.4 * k - 1.2) / 1));
                  const out0 = stages[k], out1 = stages[Math.min(2, k + 1)], e = k < 2 ? f * f * (3 - 2 * f) : 0;
                  const els = [s('line', { x1: plot.X(0.1), x2: plot.X(4.3), y1: plot.Y(51), y2: plot.Y(51), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' })];
                  C.forEach((c, i) => {
                    let y = 0;
                    const x0 = plot.X(i + 0.25), w = plot.X(0.6) - plot.X(0);
                    IRV_GROUPS.forEach((g) => {
                      // a group's ballots fade out of the old candidate's bar and grow in the new one's
                      const a = irvVote(g, out0) === c ? 1 : 0, b = irvVote(g, out1) === c ? 1 : 0, amt = g.n * (a + (b - a) * e);
                      if (amt > 0.01) { els.push(s('rect', { x: x0, y: plot.Y(y + amt), width: w, height: plot.Y(y) - plot.Y(y + amt), class: `fl-${g.col}`, opacity: 0.8, stroke: 'var(--card)', 'stroke-width': 1 })); y += amt; }
                    });
                    const outNow = out0.includes(c);
                    els.push(s('text', { x: x0 + w / 2, y: plot.Y(0) + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: outNow ? 'fill:var(--ink-3);text-decoration:line-through' : '', text: c }));
                    if (!outNow && y > 0) els.push(s('text', { x: x0 + w / 2, y: plot.Y(y) - 8, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: String(Math.round(y)) }));
                  });
                  return els;
                },
                readout: (p) => ["Ronda 1: A lidera con 34, pero nadie tiene la mayoría. **D** es el último y queda eliminado.", "Ronda 2: Las papeletas de D fueron para C (10) y B (6). Ahora **C** es el último y queda eliminado.", "Ronda 3: Todas las papeletas de C prefieren a B. **B gana con 66**, aunque A lideró el primer conteo."][Math.min(2, Math.floor(p.t / 2.4))],
              },
              after: r`A tenía la mayor cantidad de primeras opciones, por lo que A ganaría un voto plural. Pero la mayoría de los votantes obtuvieron una clasificación baja en A: una vez que sus favoritos fueron eliminados, sus votos pasaron a B. La segunda vuelta instantánea encuentra un candidato aceptable para la mayoría, a costa de un conteo más largo y (como verá) de algún comportamiento extraño propio.`,
            },
            {
              type: 'numeric',
              title: "Ejecutar el conteo",
              prompt: r`17 votantes: 6 rango A > B > C, 6 rango B > C > A y 5 rango C > A > B. Según IRV, ¿cuántos votos tiene el ganador en la ronda final?`,
              unit: "votos",
              answer: 11,
              wrong: [{ v: 6, why: "Al principio nadie tiene mayoría. Eliminar C (5 votos) y transferir esas papeletas." }, { v: 12, why: "Las papeletas de C van a su **segunda** opción, A, no a B." }],
              explain: r`Primera ronda: A 6, B 6, C 5. C queda eliminado y sus 5 papeletas (C > A > B) se transfieren a A. Ronda final: A **11**, B 6. A gana.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Más apoyo, menos victorias?",
              prompt: r`A ha ganado. Ahora algunos de los votantes B > C > A se acercan a A y mueven a A a la **parte superior** de sus boletas (A > B > C), lo que sólo debería ayudar a A. Encuentra cuántos deben cambiar para que A **pierda**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 3.4, grid: false, axes: false, height: 220,
                params: { k: { min: 0, max: 6, step: 1, value: 0, label: "votantes cambiando a A > B > C", color: 'blue' } },
                extra: (o) => electionExtra({ ...o, p: irvBallots(o.p.k) }),
                readout: (p) => {
                  const bs = ballots(irvBallots(p.k)), pl = plurality(bs), w = runoff(bs);
                  return `primera ronda A ${pl.A}, B ${pl.B}, C ${pl.C} → ganador de la segunda vuelta instantánea: **${w}**`;
                },
                goal: (p) => runoff(ballots(irvBallots(p.k))) !== 'A',
                hint: "El peligro para A es que B sea eliminado en lugar de C.",
                solution: { k: 2 },
              },
              explain: r`Con **2** cambiadores: A 8, B 4, C 5. Ahora **B** es eliminado, y sus 4 papeletas (B > C > A) van a C: C 9, A 8. ¡A pierde porque ganó apoyo! Este fracaso de la **monotonicidad** ocurre porque quien sea eliminado primero puede cambiar todo el resultado.`,
            },
            {
              type: 'mcq',
              title: 'Burlington, 2009',
              prompt: r`En las elecciones a la alcaldía de Burlington, Vermont de 2009, celebradas bajo el IRV, un candidato centrista habría vencido a cada rival cara a cara, pero fue eliminado en la segunda vuelta. ¿Qué muestra eso?`,
              choices: [
                { t: "El IRV puede eliminar a un ganador de Condorcet que tiene pocas primeras preferencias", ok: true },
                { t: "Los votos fueron contados mal.", why: "El conteo fue correcto. Es una propiedad del método: ser la segunda opción de muchos votantes no te protege de la eliminación." },
                { t: "No hubo ningún ganador del Condorcet", why: "Hubo uno: perdió en la segunda vuelta porque muy pocos votantes lo colocaron en primer lugar." },
              ],
              explain: r`El IRV sólo tiene en cuenta las primeras preferencias a la hora de decidir a quién eliminar, por lo que un candidato de compromiso que guste ampliamente puede quedar excluido. Burlington derogó la IRV en 2010 (y luego la recuperó para algunas elecciones). Cada método tiene sus ventajas y desventajas.`,
            },
            {
              type: 'numeric',
              title: "Las transferencias deciden",
              prompt: r`Tres candidatos: A tiene 40 primeras preferencias, B 35 y C 25. C es eliminado y todos los votantes de C clasifican a B en segundo lugar. ¿Cuántos votos tiene B en la ronda final?`,
              answer: 60,
              explain: r`B obtiene $35 + 25 = 60$ y supera a A con 40, aunque A lideraba las primeras preferencias. La segunda vuelta instantánea permite que los partidarios de un candidato débil sigan influyendo en el resultado.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un ciclo disfrazado",
              prompt: r`Volvamos a los 17 votantes originales (6 A > B > C, 6 B > C > A, 5 C > A > B). ¿Hay un ganador de Condorcet?`,
              choices: [
                { t: "No: A vence a B, B vence a C y C vence a A.", ok: true },
                { t: "si, un", why: "C vence a A: 11 votantes (los grupos B > C > A y C > A > B) prefieren C a A." },
                { t: "Sí, B.", why: "A vence a B 11 a 6." },
              ],
              explain: r`A vence a B 11–6, B vence a C 12–5, C vence a A 11–6: un ciclo de Condorcet. En las elecciones con ciclos es exactamente donde los métodos discrepan y aparecen paradojas como la no monotonicidad.`,
            },
          ],
          recap: [
            "El IRV elimina al último candidato y transfiere las papeletas.",
            "Puede fallar la monotonicidad: más apoyo puede hacer perder a un candidato.",
            "Puede eliminar a un ganador de Condorcet con pocas primeras preferencias.",
          ],
        },
      ],
    },
    {
      title: "Compartir justamente",
      summary: "Distritos, escaños y poder.",
      lessons: [
        {
          id: 'gerrymander',
          title: "Delimitación de distritos",
          summary: "Mismos votos, diferentes ganadores",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Los distritos deciden",
              body: r`Muchos países eligen un representante por **distrito**. Los mismos votos pueden producir resultados muy diferentes dependiendo de dónde se tracen los límites de los distritos.

Trazar líneas para favorecer a un partido se llama **gerrymandering**, en honor al gobernador de Massachusetts, Elbridge Gerry, cuyo mapa de distrito de 1812 incluía un distrito con forma de salamandra.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Redibujar el mapa",
              prompt: r`25 votantes: 15 azules (60%) y 10 naranjas (40%). Deben dividirse en 5 distritos de 5 votantes cada uno. Prueba los mapas: encuentre aquel en el que **naranja**, la minoría, gana la mayoría de los escaños.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 5.3, ymin: -0.3, ymax: 5.3, grid: false, axes: false, maxWidth: 360,
                params: { m: { min: 0, max: 2, step: 1, value: 0, label: "mapa", color: 'violet', format: (v) => MAPS[v].name } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  const shade = ['fl-violet-soft', 'fl-teal-soft', 'fl-amber-soft', 'fl-pink-soft', 'fl-blue-soft'];
                  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
                    const d = MAPS[p.m].d(r, c), x = c, y = 4 - r;
                    els.push(s('rect', { x: plot.X(x), y: plot.Y(y + 1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), class: shade[d], stroke: 'var(--card)', 'stroke-width': 1 }));
                  }
                  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
                    const d = MAPS[p.m].d(r, c), x = c, y = 4 - r;
                    if (c < 4 && MAPS[p.m].d(r, c + 1) !== d) els.push(s('line', { x1: plot.X(x + 1), x2: plot.X(x + 1), y1: plot.Y(y), y2: plot.Y(y + 1), stroke: 'var(--ink)', 'stroke-width': 3.5 }));
                    if (r < 4 && MAPS[p.m].d(r + 1, c) !== d) els.push(s('line', { x1: plot.X(x), x2: plot.X(x + 1), y1: plot.Y(y), y2: plot.Y(y), stroke: 'var(--ink)', 'stroke-width': 3.5 }));
                    els.push(s('circle', { cx: plot.X(x + 0.5), cy: plot.Y(y + 0.5), r: (plot.X(1) - plot.X(0)) * 0.28, class: GRID[r][c] ? 'fl-amber' : 'fl-blue' }));
                  }
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(5), width: plot.X(5) - plot.X(0), height: plot.Y(0) - plot.Y(5), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3.5 }));
                  return els;
                },
                readout: (p) => {
                  const res = districtResults(p.m), o = res.filter((x) => x >= 3).length;
                  return `Resultados del distrito (votantes naranjas de 5): ${res.join(', ')} → el naranja gana **${o}** asiento${o === 1 ? '' : 's'}, el azul gana **${5 - o}**`;
                },
                goal: (p) => districtResults(p.m).filter((x) => x >= 3).length >= 3,
                hint: "Orange necesita 3 votantes en cada uno de los 3 distritos. ¿Qué mapa agrupa a los votantes naranjas de esa manera?",
                solution: { m: 1 },
              },
              explain: r`Con **franjas horizontales**, el naranja gana 3 de 5 escaños con sólo el 40% de los votos. Con franjas verticales, cada distrito es 3 o 2 azul, por lo que el naranja **no gana nada**. El mapa compacto de "bloques" ofrece 2 escaños, igualando la cuota del 40% de Orange. Nadie cambió su voto; sólo las líneas se movían.`,
            },
            {
              type: 'mcq',
              title: "Embalaje y craqueo",
              prompt: r`Los gerrymanderers utilizan dos trucos contra los votantes del otro partido. ¿Cuál los describe?`,
              choices: [
                { t: "El embalaje los apiña en unos pocos distritos que ganan por márgenes enormes; el agrietamiento los extiende finamente por lo que se pierden por todas partes", ok: true },
                { t: "El embalaje elimina a los votantes del registro; El cracking desalienta la participación", why: "Eso sería supresión de votantes. Gerrymandering funciona únicamente según el lugar donde van las líneas." },
                { t: "Ambos implican agrandar los distritos.", why: "El tamaño de los distritos se mantiene igual; sólo cambian sus formas." },
              ],
              explain: r`Franjas verticales **crack** naranja: 2 votantes naranjas en cada distrito, perdiendo cada vez. Empacar colocaría a los 10 votantes naranjas en 2 distritos, que ganarían 5-0, desperdiciando votos, mientras que los azules se quedarían con los otros 3.`,
            },
            {
              type: 'numeric',
              title: "Votos desperdiciados",
              prompt: r`Un voto se **desperdicia** si se emite para un perdedor o para un ganador más allá de los 3 votos necesarios para ganar un distrito de 5 votantes. Con franjas verticales (cada distrito 3 azules, 2 naranjas), ¿cuántos votos naranjas se desperdician en total?`,
              answer: 10,
              wrong: [{ v: 2, why: "Eso es en un distrito. Hay 5 distritos." }, { v: 0, why: "Cada voto naranja fue para un candidato perdedor." }],
              explain: r`Los 10 votos naranjas fueron para los perdedores, mientras que los azules no desperdiciaron ninguno: cada voto azul era necesario para ganar 3-2. La **brecha de eficiencia** es la diferencia en votos desperdiciados dividida por todos los votos: $\frac{10 - 0}{25} = 40\%$, un desequilibrio extremo.`,
            },
            {
              type: 'mcq',
              title: "Forma de medición",
              prompt: r`Una forma de señalar un gerrymander es por **forma** de distrito. La puntuación de Polsby-Popper compara el área de un distrito con la de un círculo con el mismo perímetro. ¿Qué distrito obtiene la puntuación más baja?`,
              choices: [
                { t: r`Un distrito largo y serpenteante con una frontera irregular`, ok: true },
                { t: r`Un distrito compacto, más o menos cuadrado`, why: r`Las formas compactas obtienen una puntuación alta; un círculo puntúa el máximo, 1.` },
                { t: r`Un distrito circular`, why: r`Un círculo tiene la puntuación más alta posible.` },
              ],
              explain: r`Los límites ondulados añaden un perímetro sin área, lo que reduce la puntuación. Pero la forma por sí sola no es una prueba: los límites naturales, como las costas, también son irregulares, por lo que los tribunales también consideran medidas como votos desperdiciados.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El otro lado",
              prompt: r`Ahora tome el mapa de franjas horizontales, que favorece el color naranja. Los distritos tienen 4, 3, 3, 0 y 0 votantes naranjas. ¿Cuántos votos **azules** se desperdician en total?`,
              answer: 9,
              wrong: [{ v: 5, why: "Los distritos ganadores del partido azul (5 azules cada uno) también desperdician 2 votos cada uno, más de los 3 necesarios." }, { v: 10, why: "Cuenta cuidadosamente: 1 + 2 + 2 votos azules perdedores, más 2 + 2 votos excedentes en los dos distritos azules." }],
              explain: r`Distritos perdedores: $1 + 2 + 2 = 5$ desperdició votos azules. Distritos ganadores (5-0): excedente de $2 + 2 = 4$. Total **9**, mientras que el naranja desperdicia sólo 1 (su cuarto voto en la primera fila). Brecha de eficiencia $\frac{9 - 1}{25} = 32\%$ a favor de Orange.`,
            },
          ],
          recap: [
            "Los mismos votos pueden producir recuentos de escaños muy diferentes en mapas diferentes.",
            "Empacar y craquear desperdicia los votos del partido objetivo.",
            "La brecha de eficiencia mide el desequilibrio en los votos desperdiciados.",
          ],
        },
        {
          id: 'apportionment',
          title: "Reparto de escaños",
          summary: "El redondeo y sus paradojas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Solo asientos completos",
              body: r`Un parlamento debe dividir los escaños entre las regiones en proporción a la población, pero los escaños son números enteros. **Método de Hamilton**:
1. Calcula la cuota exacta de cada región: $\text{escaños} \times \dfrac{\text{población}}{\text{población total}}$.
2. Dar a cada región la parte entera de su cuota.
3. Distribuya los asientos sobrantes entre las fracciones más grandes.`,
            },
            {
              type: 'numeric',
              title: "Pruébalo",
              prompt: r`Tres estados tienen poblaciones de 5,3 millones, 3,1 millones y 1,6 millones de habitantes, y comparten 10 escaños. Usando el método de Hamilton, ¿cuántos escaños obtiene el estado **más pequeño**?`,
              unit: "asientos",
              answer: 2,
              wrong: [{ v: 1, why: "Cuotas: 5.3, 3.1, 1.6. Las partes enteras dan 5 + 3 + 1 = 9, por lo que queda un asiento y pasa a la fracción más grande: 0,6." }, { v: 1.6, why: "Los asientos deben ser números enteros. Utilice la regla de redondeo de Hamilton." }],
              explain: r`En total 10 millones, por lo que las cuotas son exactamente 5,3, 3,1 y 1,6 escaños. Las piezas enteras dan $5 + 3 + 1 = 9$. El escaño que sobra va al resto más grande, 0,6, por lo que el estado más pequeño obtiene **2**, para una división final de 5, 3, 2.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un método divisor",
              prompt: r`**El método de Jefferson** (llamado D'Hondt en Europa) funciona de manera diferente: elige un divisor $d$ y asigna a cada estado asientos $\left\lfloor \frac{\text{población}}{d} \right\rfloor$ (redondeando hacia abajo). Ajusta $d$ (en millones) hasta que se repartan exactamente 10 asientos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 8, grid: false, axes: false, height: 200,
                params: { d: { min: 0.6, max: 1.2, step: 0.01, value: 1, label: 'divisor d', color: 'violet', format: (v) => `${v.toFixed(2)} millones` } },
                extra: ({ plot, p, s }) => [5.3, 3.1, 1.6].flatMap((pop, i) => {
                  const seats = Math.floor(pop / p.d), x = 1 + i * 2;
                  const els = [s('text', { x: plot.X(x), y: plot.Y(0) - 6, 'text-anchor': 'middle', class: 'lbl', text: `${pop}M: ${seats}` })];
                  for (let k = 0; k < seats; k++) els.push(s('rect', { x: plot.X(x - 0.35), y: plot.Y(1.2 + k * 0.85 + 0.7), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(0.7), rx: 4, class: ['fl-blue', 'fl-coral', 'fl-teal'][i] }));
                  return els;
                }),
                readout: (p) => {
                  const t = [5.3, 3.1, 1.6].map((x) => Math.floor(x / p.d));
                  return `asientos: ${t.join(' + ')} = **${t[0] + t[1] + t[2]}**${t[0] + t[1] + t[2] === 10 ? ' ✓' : ''}`;
                },
                goal: (p) => [5.3, 3.1, 1.6].reduce((a, x) => a + Math.floor(x / p.d), 0) === 10,
                hint: "Un divisor de 1 reparte muy pocos escaños. Bájalo gradualmente.",
                solution: { d: 0.85 },
              },
              explain: r`Cualquier divisor entre aproximadamente 0,81 y 0,88 da **6, 3, 1**, en comparación con el 5, 3, 2 de Hamilton. Redondear hacia abajo después de dividir tiende a favorecer a los estados (o partidos) grandes. Los métodos divisores nunca sufren la paradoja de Alabama, pero pueden dar a un estado más de su cuota redondeada.`,
            },
            {
              type: 'numeric',
              title: "Restos más grandes",
              prompt: r`Diez escaños se reparten entre tres partidos con el 53%, 27% y 20% de los votos. El método de Hamilton otorga a cada partido su cuota de números enteros (5, 2, 2) y luego entrega los escaños sobrantes a los que quedan más grandes. ¿Cuántos escaños obtiene el partido del 27%?`,
              unit: "asientos",
              answer: 3,
              wrong: [{ v: 2, why: r`Un asiento sobra después de los pisos y los 0,7 restantes son los más grandes.` }],
              explain: r`Las cuotas son 5,3, 2,7 y 2,0. Los pisos dan 9 plazas; el último va al resto más grande, 0,7, por lo que el partido del 27% obtiene **3**. Finales: 5, 3, 2.`,
            },
            {
              type: 'mcq',
              title: "Ningún método perfecto",
              prompt: r`El método de Hamilton puede sufrir la paradoja de Alabama; Los métodos divisores pueden violar la "cuota" (dar a un estado más o menos escaños que su cuota redondeada en cualquier sentido). ¿Qué demostraron Balinski y Young en 1980?`,
              choices: [
                { t: r`Ningún método de reparto puede mantenerse siempre dentro de la cuota y evitar todas esas paradojas poblacionales.`, ok: true },
                { t: r`El método de Hamilton es perfecto.`, why: r`Siempre se mantiene dentro de la cuota, pero sufre las paradojas de Alabama y la población.` },
                { t: r`El método de Webster no tiene defectos`, why: r`El método de Webster evita las paradojas, pero en ocasiones puede violar la cuota.` },
              ],
              explain: r`Al igual que el teorema de Arrow para la votación, el teorema de Balinski-Young muestra que algunos objetivos de equidad chocan. Elegir un método significa elegir con qué defecto vivir; la Cámara de Representantes de los Estados Unidos utiliza el método del divisor Huntington-Hill.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La paradoja de Alabama",
              prompt: r`En 1880, los funcionarios estadounidenses notaron algo extraño en el método de Hamilton. Cuando la Cámara de Representantes se amplió de 299 a 300 escaños, ¿qué pasó con Alabama?`,
              choices: [
                { t: "Habría **perdido** un escaño, aunque el total subió", ok: true },
                { t: "Obtuvo dos escaños", why: "La sorpresa fue la contraria: una Cámara más grande significaba un escaño menos para Alabama." },
                { t: "nada", why: "El cálculo mostró que Alabama cayó de 8 escaños a 7." },
              ],
              explain: r`Con 299 escaños, Alabama obtuvo 8, pero con 300 escaños obtuvo sólo 7, porque el crecimiento de la Cámara desplazó los restos fraccionarios de modo que otros estados la superaron. Esta **paradoja de Alabama** ayudó a impulsar a Estados Unidos a adoptar otros métodos. Más tarde, Balinski y Young demostraron que ningún método puede dar siempre a cada estado su cuota redondeada hacia arriba o hacia abajo **y** evitar paradojas como esta: otro teorema de imposibilidad.`,
            },
          ],
          recap: [
            "El método de Hamilton: dar cuotas enteras y luego las sobras a los remanentes más grandes.",
            "La paradoja de Alabama: más escaños totales pueden significar menos para un estado.",
            "Al igual que la votación, el prorrateo no puede satisfacer todas las propiedades de equidad a la vez.",
          ],
        },
        {
          id: 'power',
          title: "Poder de voto",
          summary: "Los asientos no son lo mismo que la influencia",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "¿Quién decide realmente?",
              body: r`En un parlamento, los partidos votan en bloque y una coalición aprueba una ley si sus escaños alcanzan la **cuota**. Un partido es **crítico** en una coalición ganadora si la coalición perdería sin él.

El **índice de poder de Banzhaf** cuenta con qué frecuencia cada partido es crítico, en todas las coaliciones ganadoras. La participación de un partido en esos "cambios" mide su influencia real, que puede ser muy diferente de su proporción de escaños.`,
            },
            {
              type: 'numeric',
              title: "Una pequeña fiesta",
              prompt: r`Cuatro partidos tienen 4, 3, 2 y 1 escaños (10 en total); se necesita una mayoría de 6. Contando todas las coaliciones ganadoras, los cuatro partidos son críticos 5, 3, 3 y 1 veces. ¿Qué porcentaje de poder tiene el partido de 1 escaño? (3 decimales).`,
              answer: 1 / 12,
              tol: 0.001,
              wrong: [{ v: 0.1, why: "Esa es su proporción de escaños. Participación de poder = sus oscilaciones ÷ oscilaciones totales = 1 ÷ 12." }],
              explain: r`$\frac{1}{5 + 3 + 3 + 1} = \frac{1}{12} \approx 0.083$, algo menos de su 10% de plazas. Observa que los partidos de 3 y 2 escaños tienen **igual** poder.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cambiar la cuota",
              prompt: r`Cambiar la cuota necesaria para aprobar una ley. Encuentra la cuota en la que el partido con 1 escaño **no tiene ningún poder**, a pesar de tener un escaño.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: 0, ymax: 6, grid: false, axes: false, height: 220,
                params: { q: { min: 6, max: 10, step: 1, value: 6, label: "cuota", color: 'violet', format: (v) => `${v} de 10 plazas` } },
                extra: ({ plot, p, s }) => {
                  const sw = swings(p.q), tot = sw.reduce((a, b) => a + b, 0);
                  return SEATS.flatMap((w, i) => {
                    const x = 1 + i * 2, hgt = (sw[i] / tot) * 9;
                    return [
                      s('rect', { x: plot.X(x - 0.6), y: plot.Y(hgt + 0.6), width: plot.X(1.2) - plot.X(0), height: plot.Y(0) - plot.Y(hgt), rx: 5, class: ['fl-blue', 'fl-coral', 'fl-teal', 'fl-amber'][i] }),
                      s('text', { x: plot.X(x), y: plot.Y(0.15), 'text-anchor': 'middle', class: 'lbl', text: `asiento ${w}${w > 1 ? 's' : ''}` }),
                      s('text', { x: plot.X(x), y: plot.Y(hgt + 0.6) - 6, 'text-anchor': 'middle', class: 'lbl', text: `${Math.round((100 * sw[i]) / tot)}%` }),
                    ];
                  });
                },
                readout: (p) => `cuota ${p.q}: oscilaciones ${swings(p.q).join(', ')} (las alturas de las barras muestran la participación de poder de cada parte)`,
                goal: (p) => swings(p.q)[3] === 0,
                hint: "El partido con un escaño sólo importa si la adición de su escaño único alguna vez hace que una coalición supere la cuota.",
                solution: { q: 9 },
              },
              explain: r`Con una cuota de **9**, el partido de 1 escaño nunca es crítico: cualquier coalición que llegue a 9 con él ya tiene 9 sin él, o de todos modos se queda corta. Tiene el 10% de los escaños pero el 0% del poder. En la cuota 10 (unanimidad), todos los partidos tienen el mismo poder, ya que cualquiera puede vetar.`,
            },
            {
              type: 'mcq',
              title: "Luxemburgo, 1958",
              prompt: r`En la Comunidad Económica Europea original, Francia, Alemania e Italia obtuvieron 4 votos cada uno, Bélgica y los Países Bajos 2 y Luxemburgo 1. Las leyes necesitaban 12 de los 17 votos. ¿Cuánto poder tenía Luxemburgo?`,
              choices: [
                { t: "Ninguno: todos los demás totales son iguales, por lo que el voto único de Luxemburgo nunca podría inclinar una coalición de 11 a 12", ok: true },
                { t: "Alrededor del 6%, igualando su porcentaje de votos", why: "Comprueba: todos los demás países tienen un número par de votos, por lo que cualquier coalición de ellos suma un número par." },
                { t: "un veto", why: "Un veto necesitaría que la cuota requiera cada voto." },
              ],
              explain: r`Sin Luxemburgo, los totales de la coalición son siempre iguales, por lo que ya son al menos 12 o como máximo 10. Sumar 1 nunca cambia el resultado. Luxemburgo fue un votante **ficticio** desde 1958 hasta que las ponderaciones cambiaron en 1973.`,
            },
            {
              type: 'numeric',
              title: "Poder banzhaf",
              prompt: r`Tres partidos tienen 3, 2 y 1 escaños, y una mayoría necesita 4. Un partido es **crítico** en una coalición ganadora si la coalición fracasaría sin él. Las coaliciones ganadoras son {3, 2}, {3, 1} y {3, 2, 1}. ¿Qué fracción de todas las apariciones críticas pertenece al partido de los tres escaños? (Decimal.)`,
              answer: 0.6,
              tol: 0.001,
              explain: r`El partido de tres escaños es fundamental en las tres coaliciones; el partido de dos escaños sólo en {3, 2}; el partido de 1 escaño solo en {3, 1}. Son 3 de 5 apariciones críticas: **0,6**. Los partidos de 2 y 1 escaño tienen el mismo poder (0,2 cada uno), a pesar de sus diferentes tamaños.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Igual poder",
              prompt: r`Volvamos al parlamento 4, 3, 2, 1. Con una cuota de 8, los partidos son críticos 3, 3, 1 y 1 veces. ¿Qué porcentaje de poder tiene el partido de 4 escaños? (3 decimales).`,
              answer: 3 / 8,
              tol: 0.001,
              wrong: [{ v: 0.4, why: "Esa es su proporción de escaños." }],
              explain: r`$\frac{3}{3 + 3 + 1 + 1} = 0.375$, exactamente igual que el partido de 3 escaños. Con una cuota de 8, el partido más grande no gana nada con su escaño adicional. El poder depende tanto de las reglas como de los números.`,
            },
          ],
          recap: [
            "Un partido es fundamental cuando su salida convierte a una coalición ganadora en una perdedora.",
            "El poder de Banzhaf cuenta con las apariciones críticas; puede diferir enormemente del asiento compartido.",
            "Algunos votantes pueden ocupar escaños pero no tener ningún poder (tontos).",
          ],
        },
        {
          id: 'jury',
          title: "La sabiduría de las multitudes",
          summary: "Teorema del jurado de Condorcet",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Muchos jueces imperfectos",
              body: r`En 1785 el Marqués de Condorcet preguntó: si cada miembro de un jurado tiene razón con probabilidad $p$, independientemente de los demás, ¿con qué frecuencia tiene razón la **mayoría**?

Su respuesta, el **teorema del jurado**: si $p > \frac12$, la mayoría es más confiable que cualquier miembro del jurado, y su confiabilidad aumenta hacia la certeza a medida que el jurado crece. Si $p < \frac12$, sucede lo contrario.`,
            },
            {
              type: 'numeric',
              title: "Tres jurados",
              prompt: r`Cada uno de los 3 miembros del jurado tiene razón con una probabilidad de 0,6, de forma independiente. La mayoría tiene razón si al menos 2 tienen razón. ¿Cuál es la probabilidad de que eso ocurra? (3 decimales).`,
              answer: 0.648,
              tol: 0.001,
              hint: r`Los tres correctos: $0.6^3$. Exactamente dos correctos: $3 \times 0.6^2 \times 0.4$.`,
              explain: r`$0.6^3 + 3 \times 0.6^2 \times 0.4 = 0.216 + 0.432 = 0.648$. Ya es mejor que el 0,6 de un jurado.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué tan grande es el jurado?",
              prompt: r`Cada votante tiene razón con probabilidad $p = 0.6$. Aumente el número (impar) de votantes y encuentre el grupo **más pequeño** cuya mayoría tenga razón al menos el **90%** de las veces.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 101, ymin: 0.4, ymax: 1, grid: false, height: 260, axes: { xlabel: "número de votantes", ylabel: "posibilidad de que la mayoría tenga razón", xticks: 20, yticks: 0.1, yAt: 0.4 },
                params: { n: { min: 1, max: 101, step: 2, value: 11, label: "votantes", color: 'coral' } },
                curves: [{ f: () => 0.9, color: 'teal', dash: true }],
                extra: ({ plot, p, s }) => { const maj = (n) => { let t = 0, c = 1; for (let k = 0; k <= n; k++) { if (k > n / 2) t += c * 0.6 ** k * 0.4 ** (n - k); c = (c * (n - k)) / (k + 1); } return t; }, out = []; for (let n = 1; n <= 101; n += 2) out.push(s('circle', { cx: plot.X(n), cy: plot.Y(maj(n)), r: n === p.n ? 7 : 3, class: n === p.n ? 'fl-coral' : 'fl-violet' })); return out; },
                readout: (p) => { let t = 0, c = 1; for (let k = 0; k <= p.n; k++) { if (k > p.n / 2) t += c * 0.6 ** k * 0.4 ** (p.n - k); c = (c * (p.n - k)) / (k + 1); } return `Votantes ${p.n}: mayoría de derecha **${(100 * t).toFixed(1)}%** del tiempo`; },
                goal: (p) => p.n === 41,
                hint: "La probabilidad pasa del 90% entre 30 y 50 votantes.",
                solution: { n: 41 },
              },
              explain: r`Se necesitan **41** votantes (90,3%); 39 dan el 89,8%. Individualmente cada uno es apenas mejor que una moneda, pero juntos se vuelven bastante confiables y con 101 votantes la mayoría tiene razón el 98% de las veces.`,
            },
            {
              type: 'mcq',
              title: "Peor que una moneda",
              prompt: r`¿Qué sucede si cada votante tiene razón sólo el 45% de las veces y el grupo crece?`,
              choices: [
                { t: "La mayoría tiene cada vez más probabilidades de estar equivocada.", ok: true },
                { t: "La mayoría todavía mejora, sólo que más lentamente.", why: "Con p por debajo de la mitad, agregar votantes amplifica el error en lugar de la verdad." },
                { t: "Se queda en el 45%", why: "La confiabilidad de la mayoría se aleja de la mitad en cualquier dirección que apunte p." },
              ],
              explain: r`La ley de los grandes números empuja a la fracción de votantes correctos hacia $p$. Si $p < \frac12$, es casi seguro que la mayoría estará equivocada. Las multitudes amplifican cualquier tendencia que tengan los individuos.`,
            },
            {
              type: 'mcq',
              title: "La suposición oculta",
              prompt: r`El teorema supone que los votantes se equivocan **independientemente**. ¿Qué situación rompe más esa suposición?`,
              choices: [
                { t: "Todos forman su opinión a partir de la misma fuente de noticias.", ok: true },
                { t: "Los votantes viven en diferentes ciudades.", why: "La geografía por sí sola no correlaciona los errores." },
                { t: "Algunos votantes son ligeramente mejores que otros", why: "Variar habilidades está bien siempre que el promedio esté por encima de la mitad y los errores sean independientes." },
              ],
              explain: r`Si todos copian una fuente, el grupo es efectivamente un solo votante y la multitud no aporta nada. La "sabiduría de las multitudes" depende de juicios diversos e independientes, razón por la cual los jurados deliberan sólo después de escuchar las pruebas por sí mismos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cinco buenos jueces",
              prompt: r`Cinco jueces tienen razón cada uno el 70% de las veces, de forma independiente. ¿Qué porcentaje de las veces tiene razón la mayoría (al menos 3)? (1 decimal).`,
              unit: '%',
              answer: 83.692,
              tol: 0.1,
              hint: r`Suma las posibilidades de que exactamente 3, 4 y 5 acierten: $\binom{5}{k}0.7^k0.3^{5-k}$.`,
              explain: r`$10 \times 0.343 \times 0.09 + 5 \times 0.2401 \times 0.3 + 0.16807 = 0.3087 + 0.36015 + 0.16807 \approx 0.837$: **83,7%**, frente al 70% de un juez.`,
            },
          ],
          recap: [
            "Si cada votante tiene razón con p > ½ independientemente, a la mayoría le va mejor.",
            "La confiabilidad se acerca a la certeza a medida que el grupo crece (41 votantes con p = 0,6 dan el 90%).",
            "Las opiniones correlacionadas o p < ½ destruyen el efecto.",
          ],
        },
      ],
    },
  ],
};
