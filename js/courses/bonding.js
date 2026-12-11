import { fix } from '../lib/svg.js';
import { r, FS, build, view, transfer, pick, row, bars } from './_chem.js';

// the electron sea: ions on a grid, electrons wandering among them (and drifting when a battery is on)
const SEA = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 30 }, () => ({ x: rnd() * 10, y: 0.5 + rnd() * 4, a: 0.25 + rnd() * 0.35, w: 0.7 + rnd() * 1.2, ph: rnd() * 6.28, v: (rnd() - 0.5) * 0.6 }));
})();
let seaDrift = 0, seaLast = 0;

// ---------- ionic bonding: where the energy really comes from ----------
const IONIC_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// energy (kJ/mol, from separate gas atoms): remove Na's electron, give it to Cl, then let the ions build a crystal
const ionicE = (t) => 496 * IONIC_SM((t - 1) / 0.5) - 349 * IONIC_SM((t - 1.6) / 0.5) - 787 * IONIC_SM((t - 2.8) / 1.8);
// a 4 x 4 patch of rock-salt: the first pair plus seven more pairs that drift in from scattered spots
const IONIC_GRID = (() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cells = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) cells.push({ gx: 3.2 + (i - 1.5) * 0.92, gy: 2.75 + (j - 1.5) * 0.92, na: (i + j) % 2 === 0 });
  // the original pair lands in the middle of the patch
  const na0 = cells.findIndex((c) => c.na && Math.abs(c.gx - 2.74) < 0.01 && Math.abs(c.gy - 2.29) < 0.01);
  const cl0 = cells.findIndex((c) => !c.na && Math.abs(c.gx - 3.66) < 0.01 && Math.abs(c.gy - 2.29) < 0.01);
  cells.forEach((c, k) => {
    if (k === na0) Object.assign(c, { sx: 1.5, sy: 2.75, first: true });
    else if (k === cl0) Object.assign(c, { sx: 4.9, sy: 2.75, first: true });
    else Object.assign(c, { sx: 0.5 + rnd() * 5.4, sy: 0.45 + rnd() * 4.6 });
  });
  return cells;
})();

// ---------- H2: energy against distance (a Morse curve with H2's real bond length and depth) ----------
const H2_E = (r) => 436 * ((1 - Math.exp(-0.0194 * (r - 74))) ** 2 - 1);
const H2_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// distance between the nuclei (pm) over time: approach, get squeezed too close, spring back
const h2R = (t) => (t < 3 ? 400 - 326 * H2_SM(t / 3) : t < 4 ? 74 - 41 * H2_SM(t - 3) : t < 5 ? 33 + 41 * H2_SM(t - 4) : 74);

export default {
  id: 'bonding',
  subject: 'physics',
  title: "Enlaces químicos",
  level: "Intermedio",
  cover: 'bonding',
  tagline: "Construir moléculas átomo a átomo: iones, pares compartidos, estructuras de Lewis, resonancia y metales.",
  description: r`¿Por qué los átomos se unen y por qué en cantidades tan particulares: dos hidrógenos por un oxígeno, cuatro por un carbono? Transfiera electrones de metales a no metales para producir iones, luego construya moléculas usted mismo uniendo átomos en la pantalla mientras sus electrones se emparejan en vivo. Aprenda a dibujar estructuras de Lewis, use la carga formal para elegir la mejor, vea por qué el ozono y el benceno necesitan más de un dibujo y termine con los átomos que rompen la regla del octeto y el mar de electrones que mantiene unido un metal.`,
  prereq: "Reacciones químicas",
  chapters: [
    {
      title: "¿Por qué se unen los átomos?",
      summary: "Electrones externos, iones y pares compartidos.",
      lessons: [
        {
          id: 'valence',
          title: "Electrones de valencia",
          summary: "Sólo participa la capa exterior.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Los electrones más externos.",
              body: r`Un átomo es un núcleo diminuto envuelto en capas de electrones. Sólo los electrones de la capa **más externa**, los **electrones de valencia**, participan en el enlace: los internos están demasiado profundos para ser compartidos o entregados.

Un **símbolo de Lewis** dibuja cada electrón de valencia como un punto alrededor del símbolo del elemento. Los puntos van primero uno por lado y solo después comienzan a emparejarse.`,
              widget: view(null, { atoms: row(['H', 'C', 'N', 'O', 'F', 'Ne'], 95), h: 190, extra: ({ s, M }) => M.atoms.map((a, i) => s('text', { x: a.x, y: 165, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(14)}`, text: String([1, 4, 5, 6, 7, 8][i]) })) }),
              after: r`Para los elementos del grupo principal, el recuento se puede leer directamente en la tabla periódica: los átomos del grupo 1 tienen 1 electrón de valencia, el grupo 2 tiene 2 y los grupos del 13 al 18 tienen de 3 a 8. Los elementos de la misma columna tienen el mismo número, razón por la cual se comportan de manera similar.`,
            },
            {
              type: 'numeric',
              title: "Cuenta los puntos",
              prompt: r`El fósforo se encuentra en el grupo 15, directamente debajo del nitrógeno. ¿Cuántos electrones de valencia tiene un átomo de fósforo?`,
              unit: "electrones",
              answer: 5,
              wrong: [{ v: 15, why: "Para los grupos 13 a 18, reste 10 del número del grupo: los átomos del grupo 15 tienen 5 electrones externos." }, { v: 3, why: "Ésa es la cantidad de enlaces que suele formar el fósforo (tres puntos desapareados), no cuántos electrones externos tiene." }],
              explain: r`Cinco, lo mismo que el nitrógeno que está encima. Su símbolo de Lewis tiene un par y tres puntos individuales, como el del nitrógeno.`,
            },
            {
              type: 'mcq',
              title: "Parecido familiar",
              prompt: "¿Qué elemento tiene el mismo número de electrones de valencia que el oxígeno?",
              choices: [
                { t: "azufre", ok: true },
                { t: "nitrógeno", why: "El nitrógeno es vecino del oxígeno en la misma fila, con un electrón menos (5)." },
                { t: "Neón", why: "El neón tiene una capa completa de 8, dos más que el oxígeno." },
                { t: "flúor", why: "El flúor tiene 7, uno más que el oxígeno." },
              ],
              explain: r`El azufre está directamente debajo del oxígeno en el grupo 16, por lo que también tiene seis electrones de valencia. Es por eso que el sulfuro de hidrógeno ($\mathrm{H_2S}$) tiene el mismo patrón de fórmula que el agua ($\mathrm{H_2O}$).`,
            },
            {
              type: 'explain',
              title: "Los caparazones completos están contentos.",
              body: r`Los **gases nobles** (helio, neón, argón y demás) casi nunca reaccionan. Sus capas exteriores están llenas: dos electrones para el helio, ocho para los demás.

Otros átomos se unen de maneras que dejan a cada átomo con una capa exterior completa como la de un gas noble: ocho electrones, la **regla del octeto**, o dos para el hidrógeno. Hay dos formas principales de llegar:
- **entregar electrones**, de un átomo con algunos de repuesto a un átomo que está casi lleno (enlace iónico), o
- **compartir** pares de electrones, de modo que cada par cuente para ambos átomos (enlace covalente).`,
              widget: view(null, { atoms: row(['He', 'Ne', 'Ar'], 90, 150), h: 170 }),
            },
            {
              type: 'interactive',
              title: "Un punto, un vínculo",
              prompt: r`Cada punto (naranja) es un electrón que busca pareja. Toca el oxígeno, luego el hidrógeno, para unirlos con un par compartido. Une ambos hidrógenos.`,
              widget: build({ atoms: [['O', 300, 150], ['H', 170, 150], ['H', 430, 150]], target: 'O', h: 260 }),
              explain: r`El oxígeno tiene dos electrones individuales, por lo que forma **dos** enlaces; El hidrógeno tiene uno, por lo que produce uno. Cada vínculo es un par compartido. Después el oxígeno está rodeado por 8 electrones (dos enlaces y dos pares libres) y cada hidrógeno por 2: agua, $\mathrm{H_2O}$.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos enlaces?",
              prompt: r`El símbolo de Lewis del nitrógeno tiene un par y tres puntos individuales. ¿Cuántos enlaces suele formar un átomo de nitrógeno?`,
              unit: "enlaces",
              answer: 3,
              wrong: [{ v: 5, why: "Cinco es el número de electrones de valencia. El par ya está emparejado: sólo los puntos individuales forman enlaces." }],
              explain: r`Tres. Cada electrón se empareja con uno de un átomo asociado, por lo que el nitrógeno con tres hidrógenos produce amoníaco, $\mathrm{NH_3}$, y queda un par solitario.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Gas natural",
              prompt: r`Dale a este átomo de carbono una capa completa usando hidrógeno. Consejo: toque el carbón para seleccionarlo, luego cada toque en **+ H** agrega un hidrógeno ya unido a él.`,
              widget: build({ atoms: [['C', 300, 150]], palette: { H: 5 }, target: 'C', h: 280 }),
              explain: r`El carbono tiene cuatro electrones individuales, por lo que se une a **cuatro** hidrógenos: metano, $\mathrm{CH_4}$, la parte principal del gas natural. Un quinto hidrógeno no tiene adónde ir: la capa de carbono ya está llena con ocho.`,
            },
          ],
          recap: [
            "Los electrones de valencia (externos) realizan el enlace; El número de grupo indica cuántos.",
            "Los átomos se unen para alcanzar una capa completa: 8 electrones o 2 para el hidrógeno.",
            "Cada punto de un símbolo de Lewis suele convertirse en un enlace.",
          ],
        },
        {
          id: 'ionic',
          title: "Enlaces iónicos",
          summary: "Entrega de electrones",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Regalando electrones",
              body: r`Los metales a la izquierda de la tabla periódica tienen sólo uno, dos o tres electrones de valencia, sujetos sin apretar. A los no metales de la derecha les faltan unos pocos electrones para alcanzar una capa completa y atraen con fuerza los adicionales.

Cuando se encuentran, los electrones pasan del metal al no metal. Ambos terminan con capas completas, pero ahora son **iones**: el metal ha perdido carga negativa y se ha vuelto positiva, el no metal la ha ganado y se ha vuelto negativa. Las cargas opuestas se atraen y esa atracción es un **enlace iónico**.
$$\mathrm{Na \to Na^+ + e^-} \qquad \mathrm{Cl + e^- \to Cl^-}$$`,
            },
            {
              type: 'interactive',
              title: "Hacer sal de mesa",
              prompt: r`Toca el átomo de sodio y luego el átomo de cloro para mover un electrón. Proporcione a ambos átomos una capa de gas noble.`,
              widget: transfer([['Na', 200, 110], ['Cl', 400, 110]], { solution: [1, -1] }),
              explain: r`El electrón de valencia del sodio pasa al cloro. El sodio queda con su capa interna completa (como el neón) y se convierte en $\mathrm{Na^+}$; el cloro ahora tiene ocho (como el argón) y se convierte en $\mathrm{Cl^-}$. Juntos son cloruro de sodio, NaCl.`,
            },
            {
              type: 'mcq',
              title: "¿De qué manera?",
              prompt: "¿Por qué el cloro no cede sus siete electrones al sodio?",
              choices: [
                { t: "Mover un electrón es mucho más fácil que mover siete", ok: true, why: null },
                { t: "Los electrones solo pueden moverse de izquierda a derecha en la tabla periódica", why: "A los electrones no les importa la disposición de la mesa. Se trata de cuán fuertemente los sujeta cada átomo." },
                { t: "El sodio acabaría con demasiados protones", why: "Los electrones en movimiento nunca cambian la cantidad de protones que tiene un átomo." },
              ],
              explain: r`Ambas rutas darían capas completas, pero extraer siete electrones del cloro costaría una enorme cantidad de energía, mientras que el sodio cede su único electrón externo a bajo costo. Los átomos toman la ruta con la menor cantidad de electrones movidos.`,
            },
            { /*chemanim:bonding.ionic*/
              type: 'explain',
              kicker: "Explora",
              title: "¿Quién paga la transferencia?",
              body: r`Incluso mover **un** electrón es cuesta arriba. Extraerlo del sodio cuesta 496 kJ/mol; El cloro sólo devuelve 349 kJ/mol cuando se consume. Entonces, ¿por qué se forma sal? Observa la energía a medida que el electrón se mueve y los iones se juntan.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 0.8, max: 6, loop: false },
                extra: ({ plot, p, s }) => {
                  const t = p.t, X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [];
                  const gather = IONIC_SM((t - 2.8) / 1.8), fadeIn = IONIC_SM((t - 2.5) / 0.4), moved = IONIC_SM((t - 1) / 1.1);
                  // ions (or, before the hop, the two neutral atoms)
                  for (const c of IONIC_GRID) {
                    if (!c.first && fadeIn <= 0) continue;
                    const x = c.sx + (c.gx - c.sx) * gather, y = c.sy + (c.gy - c.sy) * gather;
                    const ion = !c.first || moved >= 1;
                    const rad = c.na ? (ion ? 0.27 : 0.46) : ion ? 0.43 : 0.38;
                    const op = c.first ? 1 : fadeIn;
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: (X(rad) - X(0)), fill: c.na ? 'var(--violet-soft)' : 'var(--teal-soft)', stroke: c.na ? 'var(--violet)' : 'var(--teal)', 'stroke-width': 2.5, opacity: op }));
                    out.push(s('text', { x: X(x), y: Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: `opacity:${op};${FS(c.first ? 14 : 12)}`, text: (c.na ? 'Na' : 'Cl') + (ion ? (c.na ? '⁺' : '⁻') : '') }));
                  }
                  // the travelling electron: circles sodium, hops across, then circles chlorine until the crystal forms
                  const ang = t * 4;
                  let ex, ey;
                  if (t < 1) { ex = 1.5 + 0.62 * Math.cos(ang); ey = 2.75 + 0.62 * Math.sin(ang); }
                  else if (t < 2.1) { const u = IONIC_SM((t - 1) / 1.1); ex = 1.5 + 0.62 + (4.9 - 0.55 - 1.5 - 0.62) * u; ey = 2.75 + 1.1 * Math.sin(Math.PI * u); }
                  else { ex = 4.9 - 0.55 * Math.cos(ang); ey = 2.75 + 0.55 * Math.sin(ang); }
                  const eOp = 1 - IONIC_SM((t - 2.6) / 0.3);
                  if (eOp > 0) out.push(s('circle', { cx: X(ex), cy: Y(ey), r: 6, fill: 'var(--amber)', stroke: 'var(--warn)', 'stroke-width': 1.5, opacity: eOp }));
                  // energy ladder on the right
                  const E = ionicE(t), EY = (e) => 0.5 + ((e + 700) / 1250) * 5.1;
                  out.push(s('line', { x1: X(7.2), x2: X(7.2), y1: Y(EY(560)), y2: Y(EY(-690)), stroke: 'var(--axis)', 'stroke-width': 2 }));
                  out.push(s('text', { x: X(7.2), y: Y(EY(560)) - 8, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "energía" }));
                  const level = (e, txt, col, on) => {
                    if (!on) return;
                    out.push(s('line', { x1: X(7.0), x2: X(7.6), y1: Y(EY(e)), y2: Y(EY(e)), stroke: col, 'stroke-width': 2.5 }));
                    out.push(s('text', { x: X(7.75), y: Y(EY(e)) + 5, class: 'lbl', style: `fill:${col};${FS(12)}`, text: txt }));
                  };
                  level(0, "átomos: 0", 'var(--ink-2)', true);
                  level(496, "e⁻ de Na: +496", 'var(--coral)', t > 1.5);
                  level(147, "hacia Cl: +147", 'var(--coral)', t > 2.1);
                  level(-640, 'crystal: −640', 'var(--success)', t > 4.6);
                  out.push(s('circle', { cx: X(7.3), cy: Y(EY(E)), r: 7, fill: E > 0 ? 'var(--coral)' : 'var(--success)' }));
                  return out;
                },
                readout: (p) => {
                  const t = p.t, E = fix(ionicE(t), 0);
                  if (t < 1) return `Dos átomos neutros · energía ${E} kJ/mol`;
                  if (t < 2.5) return `Entrega del electrón: energía ${E} kJ/mol, cuesta arriba`;
                  if (t < 4.6) return `Los iones se juntan formando un cristal: energía ${E} kJ/mol`;
                  return `Cristal de sal: energía ${E} kJ/mol, muy por debajo de los átomos`;
                },
              },
              after: r`La transferencia de electrones por sí sola cuesta alrededor de $+147$ kJ/mol. Lo que vale la pena es la atracción posterior: empaquetar los iones en un cristal, cada uno rodeado por cargas opuestas, libera alrededor de 787 kJ/mol (la **energía reticular**). En general, la sal termina aproximadamente 640 kJ/mol por debajo de los átomos separados. El enlace iónico no se trata realmente de que los átomos "quieran" capas completas; se trata de la enorme atracción entre cargas opuestas.`,
            },
            {
              type: 'interactive',
              title: "Cloruro de magnesio",
              prompt: r`El magnesio tiene dos electrones de valencia. Mueve los electrones hasta que cada átomo tenga una capa completa.`,
              widget: transfer([['Cl', 140, 110], ['Mg', 300, 110], ['Cl', 460, 110]], { solution: [-1, 2, -1] }),
              explain: r`El magnesio cede un electrón a cada cloro y se convierte en $\mathrm{Mg^{2+}}$. Se necesitan **dos** iones de cloruro para equilibrar un ión de magnesio, por lo que la fórmula es $\mathrm{MgCl_2}$. La fórmula de un compuesto iónico simplemente registra la proporción que hace que las cargas se cancelen.`,
            },
            {
              type: 'numeric',
              title: "Los cargos deben cancelarse.",
              prompt: r`El aluminio forma iones $\mathrm{Al^{3+}}$ y el oxígeno forma iones $\mathrm{O^{2-}}$. En el óxido de aluminio, ¿cuántos iones de óxido hay por cada **dos** iones de aluminio?`,
              unit: "iones de óxido",
              answer: 3,
              wrong: [{ v: 2, why: r`Dos de cada uno dan $2 \times (+3) + 2 \times (-2) = +2$: no neutral.` }, { v: 1.5, why: "Eso es por ion de aluminio. La pregunta es por dos, por lo que la respuesta es un número entero." }],
              explain: r`Dos $\mathrm{Al^{3+}}$ llevan $+6$; tres $\mathrm{O^{2-}}$ llevan $-6$. Entonces el óxido de aluminio es $\mathrm{Al_2O_3}$, el material de los zafiros y los rubíes.`,
            },
            {
              type: 'explain',
              title: "Cargas más fuertes, sólidos más duros",
              body: r`Un sólido iónico no está hecho de moléculas separadas: es una enorme red tridimensional de iones alternos, cada uno rodeado por vecinos de carga opuesta. La atracción entre dos iones crece con el producto de sus cargas y disminuye con la distancia entre ellos, lo que se refleja en la cantidad de calor que se necesita para fundir el cristal.`,
              widget: bars([['NaF', 993, 'teal'], ['NaCl', 801, 'teal'], ['NaBr', 747, 'teal'], ['NaI', 661, 'teal'], ['CaO', 2613, 'coral'], ['MgO', 2852, 'coral']], { ymax: 3200, yticks: 800, ylabel: "punto de fusión (°C)", height: 300 }),
              after: r`Al pasar del fluoruro al yoduro, el ion negativo se hace más grande, los iones se separan más y el punto de fusión desciende. El óxido de magnesio tiene cargas de $+2$ y $-2$, cuatro veces el producto de $+1$ y $-1$ del cloruro de sodio, y se funde a más de 2800 °C. Recubre hornos exactamente por esa razón.`,
            },
            {
              type: 'mcq',
              title: "Sal y electricidad",
              prompt: "La sal sólida no conduce la electricidad, pero la sal derretida o disuelta en agua sí lo hace. ¿Por qué?",
              choices: [
                { t: "En el sólido, los iones están bloqueados en su lugar; en un liquido se pueden mover", ok: true },
                { t: "El agua añade electrones libres a la sal.", why: "El agua pura apenas conduce. La carga la transportan los propios iones de la sal." },
                { t: "La fusión convierte los iones nuevamente en átomos neutros.", why: "Los iones permanecen iones cuando la sal se derrite: por eso la masa fundida conduce." },
              ],
              explain: r`Una corriente mueve una carga. El sólido está lleno de iones cargados, pero sólo pueden vibrar en su lugar. Derrítelo o disuélvelo y los iones podrán desplazarse libremente, $\mathrm{Na^+}$ en un sentido y $\mathrm{Cl^-}$ en el otro.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "La receta del zafiro",
              prompt: r`Hacer óxido de aluminio: dar a cada átomo una capa de gas noble. (Cada aluminio tiene tres electrones para dar; cada oxígeno necesita dos).`,
              widget: transfer([['Al', 200, 70], ['Al', 400, 70], ['O', 130, 180], ['O', 300, 180], ['O', 470, 180]], { h: 250, solution: [3, 3, -2, -2, -2] }),
              explain: r`En total se mueven seis electrones: tres de cada aluminio, dos de cada oxígeno. El resultado son dos $\mathrm{Al^{3+}}$ y tres $\mathrm{O^{2-}}$, con cargas $+6$ y $-6$ que se cancelan exactamente. No importa qué aluminio alimenta qué oxígeno, sólo los totales.`,
            },
          ],
          recap: [
            "Los metales pierden electrones para convertirse en iones positivos; los no metales los obtienen para convertirse en iones negativos.",
            "Una fórmula iónica es la relación que hace que las cargas se cancelen: NaCl, MgCl₂, Al₂O₃.",
            "Cargas más grandes e iones más pequeños forman sólidos iónicos más fuertes.",
          ],
        },
        {
          id: 'covalent',
          title: "Compartiendo electrones",
          summary: "El enlace covalente",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Cuando ninguno de los dos dará",
              body: r`Dos átomos no metálicos atraen con fuerza a los electrones, por lo que ninguno los entrega. En lugar de eso, **comparten**: un electrón de cada átomo forma un **par compartido** que se encuentra entre los dos núcleos y es atraído por ambos. Ese par compartido es un **enlace covalente**, dibujado como una línea.

El truco es que un par compartido cuenta para la capa de **ambos** átomos. En $\mathrm{H_2}$ cada hidrógeno ve dos electrones, una capa completa como la del helio.`,
              widget: view(null, { atoms: [['H', 250, 90], ['H', 350, 90]], bonds: [[0, 1, 1]], h: 170 }),
            },
            { /*chemanim:bonding.covalent*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos átomos se encuentran",
              body: r`Junte dos átomos de hidrógeno y observe la energía. Lejos, se ignoran. A medida que sus nubes de electrones se superponen, ambos electrones pueden sentarse entre los dos núcleos, atraídos por ambos, y la energía cae.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.4, grid: false, axes: false, height: 330,
                animate: { param: 't', speed: 0.7, max: 6, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [];
                  const r = h2R(p.t), E = H2_E(r);
                  // atoms on top: 400 pm spans 6.8 units
                  const half = (r / 400) * 3.4, c = 5, yA = 5.2, R = 0.95;
                  const overlap = Math.max(0, 1 - r / 190);
                  out.push(s('ellipse', { cx: X(c), cy: Y(yA), rx: X(half + R * 0.8) - X(0), ry: (Y(0) - Y(R * 0.75)), fill: 'var(--blue)', opacity: 0.32 * overlap }));
                  for (const sx of [-1, 1]) {
                    out.push(s('circle', { cx: X(c + sx * half), cy: Y(yA), r: X(R) - X(0), fill: 'var(--blue)', opacity: 0.16 }));
                    out.push(s('circle', { cx: X(c + sx * half), cy: Y(yA), r: 6, fill: 'var(--ink)' }));
                  }
                  out.push(s('text', { x: X(c), y: Y(yA - 1.2), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(13)}`, text: `${fix(r, 0)} pm de diferencia` }));
                  // energy curve below
                  const RX = (rr) => 1.0 + ((rr - 25) / 385) * 8.6, EY = (e) => 1.85 + (e / 500) * 1.6;
                  out.push(s('line', { x1: X(1.0), x2: X(9.7), y1: Y(EY(0)), y2: Y(EY(0)), stroke: 'var(--axis)', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }));
                  out.push(s('text', { x: X(9.7), y: Y(EY(0)) - 7, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(12)}`, text: "muy separados: 0" }));
                  let d = '';
                  for (let rr = 31; rr <= 410; rr += 2) d += `${d ? 'L' : 'M'}${X(RX(rr)).toFixed(1)} ${Y(EY(Math.min(500, H2_E(rr)))).toFixed(1)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  if (p.t > 2.6) {
                    out.push(s('line', { x1: X(RX(74)), x2: X(RX(74)), y1: Y(EY(0)), y2: Y(EY(-436)), stroke: 'var(--success)', 'stroke-width': 2, 'stroke-dasharray': '3 4' }));
                    out.push(s('text', { x: X(RX(74) + 0.25), y: Y(EY(-436)) + 18, class: 'lbl', style: `fill:var(--success);${FS(12)}`, text: '74 pm, −436 kJ/mol' }));
                  }
                  out.push(s('circle', { cx: X(RX(r)), cy: Y(EY(Math.min(500, E))), r: 8, fill: 'var(--amber)', stroke: 'var(--warn)', 'stroke-width': 2 }));
                  out.push(s('text', { x: X(9.7), y: Y(0.15), 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "distancia entre los núcleos →" }));
                  return out;
                },
                readout: (p) => {
                  const r = h2R(p.t), E = fix(H2_E(r), 0);
                  if (p.t < 0.6) return `Muy separados: energía ${E} kJ/mol`;
                  if (p.t < 3) return `Nubes superpuestas: energía ${E} kJ/mol`;
                  if (p.t < 4.5) return `Apretados demasiado cerca, los núcleos se repelen: energía ${E} kJ/mol`;
                  return `El fondo del pozo: energía ${E} kJ/mol`;
                },
              },
              after: r`El vínculo es el fondo del pozo de energía. A las 74 pm, la atracción de ambos núcleos sobre el par compartido se equilibra mediante la repulsión de los núcleos entre sí; Acércate y la energía se dispara. La profundidad del pozo, 436 kJ/mol, es la energía que tendrías que poner para separar los átomos nuevamente: la **energía de enlace** de $\mathrm{H_2}$.`,
            },
            {
              type: 'interactive',
              title: "Cloro gaseoso",
              prompt: r`Los átomos de cloro tienen siete electrones de valencia cada uno. Une los dos átomos para que ambos tengan una capa completa.`,
              widget: build({ atoms: [['Cl', 220, 140], ['Cl', 380, 140]], target: 'ClCl', h: 240 }),
              explain: r`Un par compartido lo hace. Cada cloro ahora tiene 6 electrones en pares libres más 2 en el enlace: 8. Los pares que no se comparten se llaman **pares libres**; cada Cl en $\mathrm{Cl_2}$ tiene tres.`,
            },
            {
              type: 'interactive',
              title: "Amoníaco",
              prompt: r`Genera amoníaco a partir de un nitrógeno y tres hidrógenos.`,
              widget: build({ palette: { N: 1, H: 3 }, target: 'N', h: 280 }),
              explain: r`El nitrógeno forma tres enlaces y mantiene un par solitario. Ese par solitario importa mucho: es lo que permite que el amoníaco agarre un protón y actúe como base, y (como verás en Formas Moleculares) empuja los hidrógenos hacia una pirámide.`,
            },
            {
              type: 'numeric',
              title: "Parejas solitarias en el agua",
              prompt: r`¿Cuántos pares libres tiene el átomo de oxígeno en una molécula de agua?`,
              unit: "pares solitarios",
              answer: 2,
              wrong: [{ v: 3, why: "El oxígeno parte de seis electrones de valencia y utiliza dos de ellos en los enlaces, quedando cuatro: dos pares." }, { v: 4, why: "Eso cuenta los electrones. Dos electrones forman un par." }],
              explain: r`Dos. Los seis electrones de valencia del oxígeno forman dos enlaces (un electrón cada uno) y dos pares libres. Alrededor del oxígeno: electrones $2 \times 2 + 2 \times 2 = 8$.`,
            },
            {
              type: 'mcq',
              title: "El primo del oxígeno",
              prompt: "El azufre está en el mismo grupo que el oxígeno. ¿Cuál es la fórmula de su compuesto más simple con hidrógeno?",
              choices: [
                { t: r`$\mathrm{H_2S}$`, ok: true },
                { t: r`$\mathrm{HS}$`, why: "Eso dejaría al azufre con un electrón desapareado: tiene dos puntos únicos para emparejar, como el oxígeno." },
                { t: r`$\mathrm{H_6S}$`, why: "Seis es el número de electrones de valencia, pero cuatro de ellos ya están emparejados como pares libres." },
              ],
              explain: r`Sulfuro de hidrógeno, $\mathrm{H_2S}$, el gas que huele a huevos podridos. Misma columna, mismo número de enlaces.`,
            },
            {
              type: 'interactive',
              title: "Alcohol de madera",
              prompt: r`Construye metanol, $\mathrm{CH_4O}$: un carbono, un oxígeno y cuatro hidrógenos, cada átomo con una capa completa.`,
              widget: build({ palette: { C: 1, O: 1, H: 4 }, target: 'CO', h: 300 }),
              explain: r`Los cuatro enlaces del carbono van a tres hidrógenos y al oxígeno; El segundo enlace del oxígeno va al último hidrógeno: $\mathrm{CH_3OH}$. Contar primero los enlaces (C 4, O 2, H 1) indica qué átomos pueden ubicarse en el medio: el hidrógeno, con un enlace, solo puede estar en el exterior.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Dos carbonos",
              prompt: r`Construir etano, $\mathrm{C_2H_6}$.`,
              widget: build({ palette: { C: 2, H: 6 }, target: 'CC', h: 300 }),
              explain: r`Los dos carbonos se unen entre sí y cada uno utiliza sus tres enlaces restantes en hidrógenos. La capacidad del carbono para unirse a otros carbonos, en cadenas y anillos de cualquier longitud, es la base de la química orgánica.`,
            },
          ],
          recap: [
            "Un enlace covalente es un par de electrones compartidos; cuenta para ambos átomos.",
            "Recuentos habituales de enlaces: H 1, O 2, N 3, C 4, halógenos 1.",
            "Los pares no compartidos son pares solitarios.",
          ],
        },
      ],
    },
    {
      title: "Estructuras de Lewis",
      summary: "Dibujando cada electrón.",
      lessons: [
        {
          id: 'multiple',
          title: "Enlaces dobles y triples",
          summary: "Compartiendo más de un par",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Cuando un par no es suficiente",
              body: r`Dos átomos pueden compartir **dos** pares (un doble enlace, dibujado como dos líneas) o **tres** pares (un triple enlace). Cada par extra compartido cuenta para las capas de ambos átomos.

En el generador, toque un vínculo para cambiarlo de simple a doble y triple. O toque un átomo y luego el otro nuevamente.`,
              widget: view(null, { atoms: [['O', 140, 90], ['O', 230, 90], ['N', 370, 90], ['N', 460, 90]], bonds: [[0, 1, 2], [2, 3, 3]], h: 170 }),
            },
            {
              type: 'interactive',
              title: "Gas oxígeno",
              prompt: r`Une los dos átomos de oxígeno de manera que cada uno tenga ocho electrones a su alrededor.`,
              widget: build({ atoms: [['O', 230, 140], ['O', 370, 140]], target: 'O=O', h: 240 }),
              explain: r`Con un enlace simple, cada oxígeno tendría solo 7 electrones y uno quedaría desapareado. Un enlace **doble** comparte dos pares: $2 \times 2 + 2 \times 2 = 8$ alrededor de cada oxígeno, con dos pares libres cada uno.`,
            },
            {
              type: 'interactive',
              title: "Gas nitrógeno",
              prompt: r`Ahora los dos átomos de nitrógeno que constituyen el 78% del aire.`,
              widget: build({ atoms: [['N', 230, 140], ['N', 370, 140]], target: 'N#N', h: 240 }),
              explain: r`El nitrógeno necesita tres electrones más, por lo que los átomos comparten **tres** pares: un triple enlace, con un par solitario en cada átomo. Es uno de los enlaces más fuertes de la química, razón por la cual el gas nitrógeno no es reactivo y por eso se necesita tanta energía para producir fertilizante a partir de él.`,
            },
            {
              type: 'interactive',
              title: "Dióxido de carbono",
              prompt: r`Construye $\mathrm{CO_2}$ con cada capa de átomo llena.`,
              widget: build({ palette: { C: 1, O: 2 }, target: 'O=C=O', h: 280 }),
              explain: r`O=C=O: el carbono forma dos dobles enlaces (cuatro enlaces en total) y cada oxígeno forma un doble enlace (dos enlaces) con dos pares libres.`,
            },
            {
              type: 'explain',
              title: "Más corto y más fuerte",
              body: r`Más electrones compartidos acercan los dos núcleos y los mantienen más apretados. Para enlaces carbono-carbono:`,
              widget: bars([['C–C\n154 pm', 348, 'blue'], ['C=C\n134 pm', 614, 'violet'], ['C≡C\n120 pm', 839, 'coral']], { ymax: 1000, yticks: 250, ylabel: "energía de enlace (kJ/mol)", height: 280, labelSize: 14 }),
              after: r`Los números debajo de cada barra son longitudes de enlace en picómetros (billonésimas de metro). Un triple enlace es el más corto y requiere más energía para romperse.`,
            },
            {
              type: 'numeric',
              title: "¿Dos veces más fuerte?",
              widget: bars([['C–C\n154 pm', 348, 'blue'], ['C=C\n134 pm', 614, 'violet'], ['C≡C\n120 pm', 839, 'coral']], { ymax: 1000, yticks: 250, ylabel: "energía de enlace (kJ/mol)", height: 280, labelSize: 14 }),
              prompt: r`Usando la tabla, ¿cuántas veces más fuerte es un enlace doble C=C que un enlace simple C–C? (Dos decimales).`,
              answer: 1.76,
              tol: 0.02,
              wrong: [{ v: 2, why: r`Calculalo a partir del cuadro: $614 \div 348$.` }],
              explain: r`$614 \div 348 \approx 1.76$: menos del doble. El segundo par se encuentra a los lados de la línea entre los núcleos (un "enlace π", ver Formas moleculares), donde se superpone menos y se sujeta con menos fuerza que el primero.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Cianuro de hidrógeno",
              prompt: r`Construir HCN.`,
              widget: build({ palette: { H: 1, C: 1, N: 1 }, target: 'C#N', h: 280 }),
              explain: r`H–C≡N. El hidrógeno sólo puede formar un enlace, por lo que debe estar en el extremo; el carbono en el medio usa un enlace de hidrógeno y tres de nitrógeno, y el nitrógeno mantiene un par solitario.`,
            },
          ],
          recap: [
            "Los átomos pueden compartir dos pares (doble enlace) o tres (triple enlace).",
            "Más pares compartidos: vínculos más cortos y más fuertes, pero cada par extra suma menos.",
          ],
        },
        {
          id: 'lewis',
          title: "Dibujar estructuras de Lewis",
          summary: "Una receta que siempre funciona",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Un presupuesto de electrones",
              body: r`Para moléculas más grandes, adivinar se vuelve difícil. Una **estructura de Lewis** muestra cada electrón de valencia y existe una receta para dibujar uno:
1. **Cuenta** todos los electrones de valencia (suma uno por cada carga negativa, quita uno por cada carga positiva).
2. **Conecta** los átomos con enlaces simples. El hidrógeno siempre sale al exterior; el átomo que forma más enlaces suele ir en el medio.
3. **Gasta** los electrones restantes como pares libres, primero los átomos externos, hasta que cada uno tenga ocho.
4. Si el átomo del medio aún es corto, convierta un par solitario de un vecino en un par compartido adicional (un doble enlace).`,
            },
            {
              type: 'numeric',
              title: "Presupuesto de CO₂",
              prompt: r`¿Cuántos electrones de valencia hay en total en una molécula $\mathrm{CO_2}$?`,
              unit: "electrones",
              answer: 16,
              wrong: [{ v: 10, why: "Cuenta ambos oxígenos: 4 + 6 + 6." }, { v: 12, why: "El oxígeno tiene 6 electrones de valencia, el carbono 4." }],
              explain: r`$4 + 2 \times 6 = 16$. En O=C=O se gastan como 4 enlaces (8 electrones) y 4 pares libres (8 electrones).`,
            },
            {
              type: 'numeric',
              title: "Presupuesto para un ion",
              prompt: r`¿Cuántos electrones de valencia tiene el ion nitrato, $\mathrm{NO_3^-}$?`,
              unit: "electrones",
              answer: 24,
              wrong: [{ v: 23, why: "El signo menos significa un electrón extra: añádelo." }, { v: 22, why: "Un ion negativo tiene un electrón extra, no uno menos." }],
              explain: r`$5 + 3 \times 6 + 1 = 24$. La carga te dice que el ion tiene un electrón más que los átomos neutros.`,
            },
            {
              type: 'mcq',
              title: "¿Quién va en el medio?",
              prompt: "En el cianuro de hidrógeno, HCN, ¿qué átomo se encuentra en el medio?",
              choices: [
                { t: "Carbono", ok: true },
                { t: "Hidrógeno", why: "El hidrógeno sólo puede formar un enlace, por lo que nunca puede estar entre dos átomos." },
                { t: "nitrógeno", why: "El nitrógeno forma tres enlaces, el carbono cuatro: el átomo que forma más enlaces suele ir en el medio." },
              ],
              explain: "Carbono, el átomo que forma más enlaces. El hidrógeno, con un enlace, está siempre en el exterior.",
            },
            {
              type: 'interactive',
              title: "Formaldehído",
              prompt: r`Construye formaldehído, $\mathrm{CH_2O}$ (el líquido conservante en viejos frascos de museo).`,
              widget: build({ palette: { C: 1, O: 1, H: 2 }, target: 'C=O', h: 300 }),
              explain: r`Carbono en el medio con dos hidrógenos y un **doble** enlace con el oxígeno. Verificación de receta: electrones de valencia $4 + 2 + 6 = 12$. Dos enlaces C-H y el doble enlace C=O utilizan 8 de ellos, y los dos pares libres del oxígeno utilizan los últimos 4.`,
            },
            {
              type: 'numeric',
              title: "Donde se fue el resto",
              prompt: r`En el formaldehído que construiste, ¿cuántos pares libres hay en total (en todos los átomos)?`,
              unit: "pares solitarios",
              answer: 2,
              wrong: [{ v: 4, why: "El carbono y el hidrógeno no tienen ninguno aquí: sólo el oxígeno tiene pares libres." }],
              explain: r`Dos, ambos con oxígeno. El carbono utiliza sus cuatro electrones en los enlaces y el hidrógeno nunca tiene pares libres.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Ácido del vinagre",
              prompt: r`El ácido acético, $\mathrm{C_2H_4O_2}$, tiene un grupo $\mathrm{CH_3}$ unido a un carbono que transporta un oxígeno mediante un doble enlace y un grupo OH. Constrúyelo.`,
              widget: build({ palette: { C: 2, O: 2, H: 4 }, target: 'CC(=O)O', h: 320 }),
              explain: r`$\mathrm{CH_3}$–C(=O)–O–H. Esta disposición C(=O)OH, un grupo **ácido carboxílico**, aparece en todo, desde vinagre hasta ácidos grasos y aminoácidos.`,
            },
          ],
          recap: [
            "Cuenta los electrones (ajustándolos según la carga), conéctelos, llene los átomos externos y luego fije el medio con enlaces múltiples.",
            "El átomo que forma más enlaces suele ir en el medio; H está siempre afuera.",
          ],
        },
        {
          id: 'formal',
          title: "Cargo formal",
          summary: "¿Qué dibujo es mejor?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Electrones que un átomo puede llamar propios.",
              body: r`En una estructura de Lewis, dé a cada átomo su propio par de electrones libres más **la mitad** de cada par compartido. Si eso suma más o menos que los electrones de valencia del átomo, lleva una **carga formal**:
$$\text{carga formal} = \text{electrones de valencia} - \text{electrones de pares libres} - \text{enlaces}$$
Las cargas formales deben sumar la carga de toda la molécula o ion. Cuando hay una variedad de estructuras, la mejor generalmente tiene cargas formales lo más pequeñas posible, con cualquier carga negativa en el átomo más electronegativo.`,
            },
            {
              type: 'numeric',
              title: "Amonio",
              prompt: r`En el ion amonio, $\mathrm{NH_4^+}$, el nitrógeno forma cuatro enlaces y no tiene pares libres. ¿Cuál es su carga formal?`,
              answer: 1,
              wrong: [{ v: -1, why: r`$5 - 0 - 4 = +1$: el nitrógeno "posee" cuatro electrones pero tiene cinco electrones de valencia.` }, { v: 0, why: "El nitrógeno normalmente forma tres enlaces; con cuatro ha cedido una parte de un electrón más." }],
              explain: r`$5 - 0 - 4 = +1$. La carga positiva del ion se encuentra sobre el nitrógeno. Esto sucede cuando el par solitario del amoníaco atrapa un protón ($\mathrm{H^+}$): el par solitario se convierte en un cuarto enlace.`,
            },
            {
              type: 'interactive',
              title: "Construir amonio",
              prompt: r`Construye $\mathrm{NH_4^+}$. Selecciona un átomo y toque **Cargar ±** para cargarlo.`,
              widget: build({ palette: { N: 1, H: 4 }, charges: true, target: '[NH4+]', netCharge: 1, h: 300 }),
              explain: r`Con cuatro enlaces y ningún par único, el nitrógeno conserva sólo cuatro electrones en lugar de cinco: carga formal $+1$. El constructor sólo acepta la estructura una vez que se muestra el cargo.`,
            },
            {
              type: 'mcq',
              title: "Dos formas de extraer CO₂",
              prompt: r`Ambas estructuras a continuación usan 16 electrones y le dan a cada átomo ocho. ¿Cuál es la mejor descripción del dióxido de carbono?`,
              widget: view(null, { atoms: [['O', 70, 80, { lp: 2 }], ['C', 150, 80], ['O', 230, 80, { lp: 2 }], ['O', 370, 80, { q: 1, lp: 1 }], ['C', 450, 80], ['O', 530, 80, { q: -1, lp: 3 }]], bonds: [[0, 1, 2], [1, 2, 2], [3, 4, 3], [4, 5, 1]], h: 170, extra: ({ s }) => [s('text', { x: 150, y: 155, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: 'A' }), s('text', { x: 450, y: 155, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: 'B' })] }),
              choices: [
                { t: "R: sin cargos formales", ok: true },
                { t: "B: tiene un triple enlace más fuerte", why: "Un triple enlace por sí solo no mejora una estructura. B tiene que separar los cargos para conseguirlo." },
                { t: "Ambos lo describen igual de bien.", why: "B necesita a + y a − en dos oxígenos, lo que cuesta energía. A no tiene ninguno." },
              ],
              explain: r`A, O=C=O, tiene carga formal cero en todas partes; B pone $+1$ en un oxígeno y $-1$ en el otro. Separar cargas cuesta energía, por lo que A es la mejor imagen y los experimentos coinciden: ambos enlaces C – O en $\mathrm{CO_2}$ tienen la misma longitud.`,
            },
            {
              type: 'interactive',
              title: "Hidróxido",
              prompt: r`Construye el ion hidróxido, $\mathrm{OH^-}$.`,
              widget: build({ palette: { O: 1, H: 1 }, charges: true, target: '[OH-]', netCharge: -1, h: 260 }),
              explain: r`El oxígeno con un enlace y tres pares libres posee electrones $6 + 1 = 7$, uno más que sus seis electrones de valencia: carga formal $-1$. El hidróxido es lo que queda cuando el agua pierde un protón.`,
            },
            {
              type: 'numeric',
              title: "Cianuro",
              prompt: r`En el ion cianuro, $[\mathrm{C{\equiv}N}]^-$, el carbono y el nitrógeno tienen cada uno un par solitario. ¿Cuál es la carga formal sobre el carbono?`,
              answer: -1,
              wrong: [{ v: 1, why: r`$4 - 2 - 3$ es negativo.` }, { v: 0, why: r`El carbono posee electrones $2 + 3 = 5$, uno más que sus cuatro.` }],
              explain: r`$4 - 2 - 3 = -1$, y el del nitrógeno es $5 - 2 - 3 = 0$, sumando el $-1$ del ion. La carga negativa se encuentra en el carbono, razón por la cual el cianuro se une a los metales a través de su carbono: así es como envenena, al fijarse en el hierro en la citocromo c oxidasa, la enzima que las células utilizan para quemar oxígeno.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Monóxido de carbono",
              prompt: r`Construye CO para que ambos átomos tengan ocho electrones. Necesitará un enlace triple y cargas.`,
              widget: build({ palette: { C: 1, O: 1 }, charges: true, target: '[C-]#[O+]', netCharge: 0, h: 260 }),
              explain: r`$\mathrm{^-C{\equiv}O^+}$. En un triple enlace, cada átomo tiene un par solitario. El carbono posee entonces 5 electrones (carga $-1$) y oxígeno 5 (carga $+1$). Es una estructura sorprendente, la carga negativa en el átomo menos electronegativo, pero es la única manera de dar a ambos átomos un octeto, y explica por qué el CO se une tan fuertemente a través de su carbono al hierro de la hemoglobina.`,
            },
          ],
          recap: [
            "Carga formal = electrones de valencia − electrones de pares libres − enlaces.",
            "Los cargos formales se suman al cargo total.",
            "Prefiere estructuras con las cargas formales más pequeñas.",
          ],
        },
        {
          id: 'resonance',
          title: "Resonancia",
          summary: "Cuando un dibujo no es suficiente",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Las dos caras del ozono",
              body: r`El ozono, $\mathrm{O_3}$, se puede dibujar con el doble enlace a la izquierda o a la derecha. Ambos dibujos son igual de buenos, ¿cuál es el correcto?`,
              widget: view(null, {
                atoms: [['O', 60, 120, { q: -1, lp: 3 }], ['O', 140, 75, { q: 1, lp: 1 }], ['O', 220, 120, { lp: 2 }], ['O', 380, 120, { lp: 2 }], ['O', 460, 75, { q: 1, lp: 1 }], ['O', 540, 120, { q: -1, lp: 3 }]],
                bonds: [[0, 1, 1], [1, 2, 2], [3, 4, 2], [4, 5, 1]], h: 190,
                extra: ({ s }) => [s('text', { x: 300, y: 112, 'text-anchor': 'middle', class: 'lbl', style: FS(26), text: '↔' })],
              }),
              after: r`Ni. Las mediciones muestran que **ambos** enlaces O–O en el ozono tienen la misma longitud, 128 pm, entre un enlace simple O–O (148 pm) y un doble enlace O=O (121 pm). La molécula real es una mezcla de los dos dibujos, llamada **resonancia**: el segundo par compartido se distribuye entre ambos enlaces.`,
            },
            {
              type: 'interactive',
              title: "Dibujar ozono",
              prompt: r`Dibuja una de las dos estructuras del ozono: tres oxígenos, cada átomo con ocho electrones, se muestran las cargas.`,
              widget: build({ palette: { O: 3 }, charges: true, target: '[O-][O+]=O', netCharge: 0, h: 280 }),
              explain: r`El oxígeno del medio forma tres enlaces y mantiene un par solitario (carga $+1$); un extremo forma un enlace doble (sin carga), el otro un enlace simple con tres pares libres (carga $-1$). Cambia los extremos y tendrás la otra estructura de resonancia.`,
            },
            {
              type: 'numeric',
              title: "Medio enlace",
              prompt: r`El ozono comparte tres pares de enlaces en dos enlaces O – O. ¿Cuál es el **orden de enlace** promedio (número de pares compartidos por enlace)?`,
              answer: 1.5,
              wrong: [{ v: 2, why: "Sólo uno de los dos eslabones es doble en cada dibujo." }, { v: 3, why: "Ese es el total, repartido en dos enlaces." }],
              explain: r`$3 \div 2 = 1.5$: cada enlace es “uno y medio”, lo que coincide con su longitud entre un enlace simple y uno doble.`,
            },
            {
              type: 'mcq',
              title: "Un malentendido común",
              prompt: "¿Qué NO significa resonancia?",
              choices: [
                { t: "La molécula oscila rápidamente entre las dos estructuras.", ok: true },
                { t: "La disposición real de los electrones se encuentra entre los dibujos.", why: "Eso es exactamente lo que significa resonancia." },
                { t: "Una sola estructura de Lewis no puede describir la molécula", why: "Eso es cierto: por eso sorteamos varios." },
              ],
              explain: r`Una mula es un cruce entre un caballo y un burro; no es un caballo un momento y un burro al siguiente. Asimismo, el ozono es siempre la mezcla. Los dibujos separados son sólo una limitación a la hora de dibujar pares de electrones como líneas.`,
            },
            {
              type: 'explain',
              title: "Tres formas de compartir",
              body: r`El ion nitrato, $\mathrm{NO_3^-}$, tiene **tres** estructuras igualmente buenas: el doble enlace puede ir a cualquiera de los tres oxígenos. Los tres enlaces N-O resultan idénticos.`,
              widget: view(null, { atoms: [['N', 300, 110, { q: 1 }], ['O', 300, 40, { lp: 2 }], ['O', 230, 150, { q: -1, lp: 3 }], ['O', 370, 150, { q: -1, lp: 3 }]], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], h: 200 }),
            },
            {
              type: 'numeric',
              title: "Orden de enlace del nitrato",
              prompt: r`El nitrato distribuye cuatro pares de enlaces en tres enlaces N-O. ¿Cuál es el orden de enlace de cada uno? (Dos decimales).`,
              answer: 1.33,
              tol: 0.01,
              wrong: [{ v: 1.5, why: "Serían tres pares sobre dos enlaces (ozono). Aquí son cuatro pares sobre tres." }],
              explain: r`$4 \div 3 \approx 1.33$. La distribución de electrones sobre varios átomos de esta manera, la **deslocalización**, reduce su energía y hace que el ion sea más estable.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Compartiendo el cargo",
              prompt: r`En el ion acetato (del vinagre), la carga negativa no está pegada a un átomo. Aprovecha cada átomo que lleva la carga negativa en **alguna** estructura de resonancia.`,
              widget: pick({ atoms: [['C', 150, 150], ['C', 270, 150], ['O', 340, 80, { lp: 2 }], ['O', 340, 220, { q: -1, lp: 3 }]], bonds: [[0, 1, 1], [1, 2, 2], [1, 3, 1]], overrides: [[0, { h: 3 }]], h: 290, answer: [2, 3], extraMsg: "Los carbonos nunca llevan la carga: el doble enlace sólo se mueve entre los oxígenos.", missMsg: "Hay una segunda estructura de resonancia: mueve el doble enlace al otro oxígeno." }),
              explain: r`Ambos oxígenos. Mueve el doble enlace C=O al otro oxígeno y el $-1$ se mueve con él. La carga se comparte, la mitad en cada oxígeno, y ambos enlaces C-O tienen la misma longitud (127 pm). Ésta es la razón por la que el ácido acético cede su protón con bastante facilidad.`,
            },
          ],
          recap: [
            "Cuando existen varias estructuras de Lewis igualmente buenas, la molécula real es una mezcla (resonancia).",
            "Orden de enlace = pares compartidos ÷ enlaces: 1,5 en ozono, 1,33 en nitrato.",
            "Los electrones deslocalizados hacen que las moléculas sean más estables.",
          ],
        },
      ],
    },
    {
      title: "Más allá del octeto",
      summary: "Excepciones y metales.",
      lessons: [
        {
          id: 'exceptions',
          title: "Rompiendo la regla del octeto",
          summary: "Muy pocos, demasiados y números impares",
          icon: 'flag',
          steps: [
            {
              type: 'explain',
              title: "Reglas generales",
              body: r`La regla del octeto funciona notablemente bien para el carbono, el nitrógeno, el oxígeno y el flúor, pero es una regla general y hay tres tipos de excepciones:
- **Muy pocos:** los compuestos de boro y berilio suelen tener sólo seis o cuatro electrones alrededor del átomo central.
- **Números impares:** una molécula con un número impar de electrones no puede emparejarlos todos. Estos **radicales** (como NO y $\mathrm{NO_2}$) tienden a ser muy reactivos.
- **Demasiados:** los átomos del tercer período hacia abajo (fósforo, azufre, cloro, xenón...) son lo suficientemente grandes como para unirse a cinco o seis vecinos.`,
            },
            {
              type: 'interactive',
              title: "Trifluoruro de boro",
              prompt: r`Construye $\mathrm{BF_3}$. El boro tiene sólo tres electrones de valencia, por lo que con el flúor no puede llegar a ocho.`,
              widget: build({ palette: { B: 1, F: 3 }, target: 'FB(F)F', lenient: ['B'], h: 300 }),
              explain: r`Tres enlaces simples dan a cada flúor su octeto, pero el boro sólo tiene seis electrones a su alrededor. Un doble enlace B=F fijaría el boro pero pondría una carga formal $+1$ en el flúor, el elemento más electronegativo de todos, por lo que se prefiere la estructura con sólo seis alrededor del boro.`,
            },
            {
              type: 'mcq',
              title: "Un asiento vacio",
              prompt: r`$\mathrm{BF_3}$ reacciona instantáneamente con amoníaco, $\mathrm{NH_3}$, para formar una sola molécula. ¿Qué ocurre?`,
              choices: [
                { t: "El par solitario del nitrógeno forma un enlace con el boro, llenando su octeto", ok: true },
                { t: "El boro cede electrones al nitrógeno.", why: "El boro es el que tiene escasez de electrones. No puede prescindir de ninguno." },
                { t: "Un flúor pasa del boro al nitrógeno.", why: "Ningún átomo intercambia lugares: las dos moléculas simplemente se unen." },
              ],
              explain: r`El par solitario del amoníaco se convierte en un par compartido entre N y B, un enlace en el que ambos electrones provienen del mismo átomo. Las moléculas que aceptan un par solitario como este se denominan **ácidos de Lewis**; Los donantes como el amoníaco son **bases de Lewis**.`,
            },
            {
              type: 'interactive',
              title: "Hexafluoruro de azufre",
              prompt: r`Construye $\mathrm{SF_6}$, un gas utilizado para aislar interruptores de alto voltaje.`,
              widget: build({ palette: { S: 1, F: 6 }, target: 'FS(F)(F)(F)(F)F', h: 320 }),
              explain: r`El azufre se une a los seis flúor, utilizando sus seis electrones de valencia. Cada flúor tiene su octeto; El azufre está rodeado por seis pares de enlaces.`,
            },
            {
              type: 'numeric',
              title: "Un átomo lleno de gente",
              prompt: r`¿Cuántos electrones se comparten alrededor del átomo de azufre en $\mathrm{SF_6}$?`,
              unit: "electrones",
              answer: 12,
              wrong: [{ v: 6, why: "Seis enlaces, pero cada enlace es un par de electrones." }, { v: 8, why: "El azufre rompe aquí la regla del octeto: cuenta los enlaces." }],
              explain: r`Seis enlaces × 2 electrones = 12. Un átomo del segundo período como el oxígeno no podría hacer esto: es demasiado pequeño para albergar a seis vecinos a su alrededor, y su capa sólo puede contener ocho.`,
            },
            {
              type: 'mcq',
              title: "Encuentra el radical",
              prompt: "¿Cuál de estas moléculas debe tener un electrón desapareado?",
              choices: [
                { t: r`$\mathrm{NO_2}$ (17 electrones de valencia)`, ok: true },
                { t: r`$\mathrm{CO_2}$ (16 electrones de valencia)`, why: "Se puede emparejar un número par de electrones." },
                { t: r`$\mathrm{H_2O}$ (8 electrones de valencia)`, why: "Ocho electrones: cuatro pares, no sobra ninguno." },
                { t: r`$\mathrm{NH_3}$ (8 electrones de valencia)`, why: "Ocho electrones: cuatro pares, no sobra ninguno." },
              ],
              explain: r`Diecisiete es impar, por lo que se debe dejar un electrón desapareado. El dióxido de nitrógeno es el gas marrón del smog urbano; su único electrón lo hace reactivo y dos moléculas $\mathrm{NO_2}$ se emparejan fácilmente para formar $\mathrm{N_2O_4}$.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Cinco vecinos",
              prompt: r`Construir pentacloruro de fósforo, $\mathrm{PCl_5}$.`,
              widget: build({ palette: { P: 1, Cl: 5 }, target: 'ClP(Cl)(Cl)(Cl)Cl', h: 320 }),
              explain: r`El fósforo utiliza los cinco electrones de valencia en cinco enlaces: diez electrones a su alrededor. Su primo más pequeño, el nitrógeno, solo forma $\mathrm{NCl_3}$: no hay $\mathrm{NCl_5}$.`,
            },
          ],
          recap: [
            "El boro a menudo tiene sólo seis electrones (BF₃) y acepta fácilmente un par solitario.",
            "Los recuentos de electrones impares significan radicales (NO, NO₂).",
            "Los átomos del período 3 e inferiores pueden unirse a 5 o 6 vecinos (PCl₅, SF₆).",
          ],
        },
        {
          id: 'metallic',
          title: "Enlaces metálicos",
          summary: "Un mar de electrones compartidos",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Un mar de electrones",
              body: r`En un metal, cada átomo deja que sus electrones de valencia vayan a un grupo compartido por toda la pieza. Lo que queda es una red de iones positivos unidos por un "mar" de electrones que pertenece a todos ellos: un **enlace metálico**.

Enciende la batería para empujar el mar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 250,
                params: { V: { min: 0, max: 1, step: 1, value: 0, label: "Batería", format: (v) => (v ? "en" : "apagado") } },
                animate: { param: 't', speed: 1, autoplay: true },
                extra: ({ plot, p, s }) => {
                  if (p.t < seaLast) seaDrift = 0;
                  seaDrift += (p.t - seaLast) * (p.V ? 0.9 : 0);
                  seaLast = p.t;
                  const out = [];
                  for (const e of SEA) {
                    const x = (((e.x + e.v * p.t + e.a * Math.sin(e.w * p.t + e.ph) - seaDrift) % 10) + 10) % 10;
                    const y = e.y + e.a * Math.cos(e.w * 1.3 * p.t + e.ph);
                    out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5.5, fill: 'var(--blue)' }));
                  }
                  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
                    const x = 0.85 + i * 1.66, y = 0.9 + j * 1.6;
                    out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 20, fill: 'var(--violet-soft)', stroke: 'var(--violet)', 'stroke-width': 3 }));
                    out.push(s('text', { x: plot.X(x), y: plot.Y(y) + 7, 'text-anchor': 'middle', class: 'lbl', style: FS(19), text: '+' }));
                  }
                  return out;
                },
                readout: (p) => (p.V ? "Todo el mar deriva hacia el extremo + de la batería: una corriente eléctrica." : "Los electrones vagan al azar: no hay flujo general."),
              },
              after: r`El mar explica qué hace que los metales sean metales: los electrones libres transportan corriente eléctrica y calor, y absorben y reemiten luz de casi cualquier color, lo que da brillo a los metales.`,
            },
            {
              type: 'mcq',
              title: "Doblar o romper",
              prompt: "Golpea un metal y se abolla; Golpea un cristal de sal y se rompe. ¿Por qué la diferencia?",
              choices: [
                { t: "Al deslizar una capa de sal, se enfrentan cargas similares; En un metal el mar sigue reteniendo los iones.", ok: true },
                { t: "Los átomos metálicos son más blandos que los iones.", why: "Los iones de un metal son igualmente duros. Se trata de cómo responde el vínculo cuando las capas se deslizan." },
                { t: "Los cristales de sal contienen agua que se congela.", why: "La sal seca también se rompe." },
              ],
              explain: r`En NaCl, se desplaza una capa en un ion y $\mathrm{Na^+}$ se ubica junto a $\mathrm{Na^+}$, $\mathrm{Cl^-}$ junto a $\mathrm{Cl^-}$: se repelen y el cristal se divide. En un metal cada ion es positivo y el mar de electrones fluye a su alrededor donde quiera que se muevan, por lo que las capas pueden deslizarse sin que se rompa el enlace.`,
            },
            {
              type: 'explain',
              title: "Más electrones, metal más fuerte",
              body: r`Durante la tercera era, el sodio cede al mar un electrón por átomo, el magnesio dos y el aluminio tres. Más electrones e iones más cargados significan un enlace metálico más fuerte, lo que se nota en la temperatura necesaria para hervir el metal.`,
              widget: bars([['Na\n1 e⁻', 883, 'violet'], ['Mg\n2 e⁻', 1090, 'violet'], ['Al\n3 e⁻', 2519, 'violet']], { ymax: 3000, yticks: 1000, ylabel: "punto de ebullición (°C)", height: 280, labelSize: 14 }),
            },
            {
              type: 'numeric',
              title: "Contando el mar",
              prompt: r`El cobre aporta aproximadamente un electrón por átomo al mar. Un centímetro cúbico de cobre pesa 8,96 gy la masa molar del cobre es 63,55 g/mol. ¿Aproximadamente cuántos electrones libres hay en él? (Utilice $6.02 \times 10^{23}$ por mol; escríbalo como 1.2e22.)`,
              answer: 8.49e22,
              relTol: 0.03,
              wrong: [{ v: 0.141, why: "Esa es la cantidad de moles. Multiplica por el número de Avogadro." }],
              explain: r`$8.96 \div 63.55 = 0.141$ mol de átomos, multiplicado por $6.02 \times 10^{23}$ da aproximadamente $8.5 \times 10^{22}$ electrones libres, en un trozo del tamaño de un terrón de azúcar. Con tantos portadores, una corriente necesita que se desvíen sólo una fracción de milímetro por segundo.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué las aleaciones son más duras?",
              prompt: "El acero (hierro con un poco de carbono) y el bronce (cobre con estaño) son más duros que los metales puros. ¿Por qué?",
              choices: [
                { t: "Los átomos de diferente tamaño atascan las capas para que no puedan deslizarse tan fácilmente", ok: true },
                { t: "Los átomos agregados eliminan electrones del mar.", why: "El mar sigue ahí; las aleaciones todavía conducen y se doblan." },
                { t: "Las aleaciones son compuestos iónicos.", why: "Las aleaciones siguen siendo metálicas: no hay iones positivos y negativos separados." },
              ],
              explain: r`Los metales puros son blandos porque sus ordenadas capas de átomos idénticos se deslizan unas sobre otras. Unos pocos átomos de tamaño extraño actúan como arena entre las capas. Por eso la Edad del Bronce supuso un gran paso adelante con respecto al cobre.`,
            },
            {
              type: 'order',
              title: "Lo suficientemente caliente como para derretirse",
              prompt: "Póngalos en orden de punto de fusión, el más bajo primero.",
              items: [r`Oxígeno, $\mathrm{O_2}$ (moléculas separadas)`, "Sodio (un metal débil)", "Cloruro de sodio (un cristal iónico)", "Tungsteno (un metal fuerte)"],
              explain: r`Oxígeno $-218$ °C, sodio 98 °C, cloruro de sodio 801 °C, tungsteno 3422 °C (el más alto de cualquier metal, de ahí los filamentos de las bombillas). El oxígeno es el más bajo porque al derretirlo sólo se separan moléculas enteras, que apenas se atraen entre sí; Los enlaces covalentes dentro de las moléculas no se rompen. Más sobre esas fuerzas débiles en Fuerzas entre moléculas.`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "Lo que el mar explica",
              prompt: "¿Cuáles de estas propiedades de los metales provienen del mar de electrones compartido?",
              choices: [
                { t: "Conducir electricidad", ok: true },
                { t: "Conduciendo bien el calor", ok: true },
                { t: "ser brillante", ok: true },
                { t: "Doblarse sin romperse", ok: true },
                { t: "Ser magnético", why: "Sólo unos pocos metales (hierro, níquel, cobalto) son magnéticos, lo que proviene de sus electrones internos no apareados (d), no del mar como tal." },
              ],
              explain: r`Todo menos magnetismo. Los electrones libres transportan carga y calor, reflejan la luz y siguen reteniendo los iones a medida que las capas se deslizan. La mayoría de los metales, desde el cobre hasta el oro y el aluminio, no son magnéticos en absoluto.`,
            },
          ],
          recap: [
            "Metales: iones positivos en un mar compartido de electrones.",
            "El mar explica la conducción, el brillo y la maleabilidad.",
            "Más electrones por átomo: enlace metálico más fuerte.",
          ],
        },
      ],
    },
  ],
};
