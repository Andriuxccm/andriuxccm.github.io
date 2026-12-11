import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// approximate colour of a wavelength (nm) for display
function wl2rgb(l) {
  let R = 0, G = 0, B = 0;
  if (l >= 380 && l < 440) [R, G, B] = [-(l - 440) / 60, 0, 1];
  else if (l < 490) [R, G, B] = [0, (l - 440) / 50, 1];
  else if (l < 510) [R, G, B] = [0, 1, -(l - 510) / 20];
  else if (l < 580) [R, G, B] = [(l - 510) / 70, 1, 0];
  else if (l < 645) [R, G, B] = [1, -(l - 645) / 65, 0];
  else if (l <= 780) [R, G, B] = [1, 0, 0];
  const fade = l < 420 ? 0.3 + (0.7 * (l - 380)) / 40 : l > 700 ? 0.3 + (0.7 * (780 - l)) / 80 : 1;
  const c = (x) => Math.round(255 * Math.max(0, x * fade) ** 0.8);
  return l < 380 || l > 780 ? null : `rgb(${c(R)},${c(G)},${c(B)})`;
}
const colourName = (l) => (l < 380 ? "ultravioleta (invisible)" : l < 450 ? 'violet' : l < 495 ? 'blue' : l < 570 ? 'green' : l < 590 ? "amarillo" : l < 620 ? "naranja" : l <= 750 ? 'red' : "infrarrojos (invisibles)");

const VT = 0.02585;
const diodeI = (V) => 1e-12 * (Math.exp(V / VT) - 1) * 1000; // in mA

// a solar cell in sunlight: short-circuit current 3 A, open-circuit voltage 0.62 V
const ISC = 3, I0 = ISC / (Math.exp(0.62 / VT) - 1);
const cellI = (V) => Math.max(0, ISC - I0 * (Math.exp(V / VT) - 1));
const PMAX = (() => { let m = 0; for (let v = 0; v <= 0.62; v += 0.0005) m = Math.max(m, v * cellI(v)); return m; })();
// transistor counts of landmark chips
const CHIPS = [[1971, 2300, '4004'], [1978, 29000, '8086'], [1985, 275000, '386'], [1993, 3.1e6, 'Pentium'], [2000, 42e6, "pentio 4"], [2006, 291e6, "Núcleo 2"], [2010, 1.17e9, "núcleo i7"], [2015, 1.75e9, 'Skylake'], [2020, 16e9, 'M1'], [2023, 134e9, 'M2 Ultra']];

// carriers on a jittered grid: holes on the p side (x < 0), electrons on the n side (x > 0); each sits on a fixed ion
const PN_SITES = (() => { const out = []; for (let i = 0; i < 16; i++) for (let j = 0; j < 6; j++) out.push([-3.75 + 0.5 * i, 0.4 + 0.5 * j, (i * 7 + j * 13) % 10]); return out; })();
const pnWidth = (t) => 1.4 * (1 - Math.exp(-Math.max(0, t - 0.8) / 1.6));

export default {
  id: 'semiconductors',
  subject: 'physics',
  title: "Semiconductores",
  level: "Avanzado",
  cover: 'semiconductors',
  tagline: "Bandas prohibidas, diodos, LED, células solares, transistores y ley de Moore.",
  description: r`El silicio no es ni un buen conductor ni un buen aislante, y eso es exactamente lo que hace posible la tecnología moderna. Aprenda cómo las bandas prohibidas, el dopaje y las uniones producen diodos, LED, células solares y transistores dentro de cada chip, luego extraiga la mayor potencia de una célula solar y pruebe cincuenta años de la ley de Moore.`,
  prereq: "Electricidad y circuitos",
  chapters: [
    {
      title: "Materiales intermedios",
      summary: "Bandas y dopaje.",
      lessons: [
        {
          id: 'bands',
          title: "Brechas de banda",
          summary: "Conductores, aisladores y elementos intermedios.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Bandas de energía",
              body: r`En un sólido, los electrones sólo pueden tener energías en ciertos rangos llamados **bandas**. Dos son los más importantes:
- la **banda de valencia**: electrones unidos por enlaces químicos, incapaces de moverse libremente;
- la **banda de conducción**: electrones libres para vagar y transportar corriente.

La brecha de energía entre ellos, la **banda prohibida**, lo decide todo:

| Materiales | Banda prohibida | Comportamiento |
|---|---|---|
| Metal (cobre) | ninguno: las bandas se superponen | conduce fácilmente |
| Silicio | 1,1 eV | semiconductor |
| diamante | 5,5 eV | aislante |

(1 eV, un electronvoltio, es la energía que gana un electrón al cruzar 1 voltio).`,
            },
            {
              type: 'mcq',
              kicker: "Haz una predicción",
              title: "Calentarlo",
              prompt: r`¿Qué sucede con la resistencia eléctrica del silicio puro a medida que se calienta?`,
              choices: [
                { t: "Disminuye: se conduce mejor", ok: true },
                { t: "Aumenta, como un metal.", why: "Los metales se vuelven más resistivos cuando están calientes. Los semiconductores se comportan al revés." },
                { t: "sigue igual", why: "La temperatura tiene un gran efecto sobre los semiconductores." },
              ],
              explain: r`El calor les da a algunos electrones suficiente energía para saltar la banda prohibida a la banda de conducción, creando más portadores de carga. Entonces, un semiconductor caliente conduce **mejor**, lo opuesto a un metal, donde los átomos más calientes simplemente dispersan más los electrones. Los termistores de termostatos y alarmas contra incendios utilizan exactamente este efecto.`,
            },
            {
              type: 'numeric',
              title: "Un gran salto",
              prompt: r`A temperatura ambiente, la energía térmica típica de un electrón es de aproximadamente $0.026$ eV. ¿Cuántas veces mayor es la banda prohibida del silicio de $1.1$ eV? (Número entero más cercano).`,
              unit: '×',
              answer: 1.1 / 0.026,
              tol: 1,
              wrong: [{ v: 0.024, tol: 0.002, why: "Divide la banda prohibida por la energía térmica, y no al revés." }],
              explain: r`$\frac{1.1}{0.026} \approx 42$. Sólo los electrones con una suerte excepcional obtienen suficiente energía térmica para saltar la brecha, por lo que el silicio puro tiene muy pocos electrones libres: aproximadamente uno por cada pocos billones de átomos a temperatura ambiente. Por eso se comporta tan mal y por eso pequeñas cantidades de impureza lo cambian tanto.`,
            },
            {
              type: 'numeric',
              title: "El umbral del silicio",
              prompt: r`La banda prohibida del silicio es de 1,12 eV. ¿Cuál es la longitud de onda más larga de la luz cuyos fotones pueden elevar un electrón a través de ella? ($\lambda = 1240/E$ nm; 10 nm más cercano).`,
              unit: 'nm',
              answer: 1240 / 1.12,
              tol: 6,
              explain: r`$\frac{1240}{1.12} \approx 1100$ nm, en el infrarrojo cercano. El silicio absorbe toda la luz visible (razón por la cual las células solares se ven oscuras), pero es transparente a longitudes de onda infrarrojas más largas, que se utilizan para inspeccionar los chips de silicio desde atrás.`,
            },
            {
              type: 'interactive',
              title: "El color de un LED",
              body: r`En un LED, un electrón atraviesa la banda prohibida y emite un fotón que transporta la energía de la brecha. Su longitud de onda es $\lambda = \frac{1240\ \text{nm·eV}}{E_g}$. Elige la banda prohibida para un LED **rojo** a **650 nm**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.5, grid: false, axes: false, maxWidth: 420, height: 280,
                params: { Eg: { min: 1, max: 3.5, step: 0.01, value: 2.5, label: "banda prohibida", color: 'violet', format: (v) => `${v.toFixed(2)} eV` } },
                extra: ({ plot, p, s, arrow }) => { const lam = 1239.84 / p.Eg, hue = lam > 700 ? 0 : lam < 400 ? 275 : 275 * (700 - lam) / 300, col = lam > 780 || lam < 380 ? 'var(--ink-3)' : `hsl(${hue.toFixed(0)}, 85%, 50%)`, y0 = 0.6, y1 = 0.6 + p.Eg; return [s('rect', { x: plot.X(1), y: plot.Y(y0), width: plot.X(5) - plot.X(1), height: plot.Y(0) - plot.Y(y0), class: 'fl-blue-soft', stroke: 'var(--blue)' }), s('rect', { x: plot.X(1), y: plot.Y(y1 + 0.6), width: plot.X(5) - plot.X(1), height: plot.Y(y1) - plot.Y(y1 + 0.6), class: 'fl-coral-soft', stroke: 'var(--coral)' }), s('text', { x: plot.X(3), y: plot.Y(0.3) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "banda de valencia" }), s('text', { x: plot.X(3), y: plot.Y(y1 + 0.3) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: "banda de conducción" }), arrow(plot.X(2), plot.Y(y1), plot.X(2), plot.Y(y0), { color: 'var(--ink-2)', width: 2.5 }), s('circle', { cx: plot.X(2), cy: plot.Y(y1 + 0.05), r: 6, class: 'fl-ink' }), s('path', { d: Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${plot.X(2.4 + (i / 40) * 5).toFixed(1)} ${plot.Y((y0 + y1) / 2 + 0.25 * Math.sin((i / 40) * Math.PI * 2 * (4 + (lam < 2000 ? 2000 / lam : 1)))).toFixed(1)}`).join(''), fill: 'none', stroke: col, 'stroke-width': 3 })]; },
                readout: (p) => { const l = 1239.84 / p.Eg; const name = l < 380 ? "ultravioleta" : l < 450 ? 'violet' : l < 495 ? 'blue' : l < 570 ? 'green' : l < 590 ? "amarillo" : l < 620 ? "naranja" : l < 750 ? 'red' : "infrarrojos"; return `longitud de onda del fotón **${l.toFixed(0)} nm** (${name})`; },
                goal: (p) => Math.abs(1239.84 / p.Eg - 650) < 5,
                hint: "mi = 1240/650 eV.",
                solution: { Eg: 1.91 },
              },
              explain: r`$E_g = 1240/650 \approx 1.9$ eV, la brecha de las aleaciones utilizadas en los LED rojos. Los LED azules necesitan alrededor de 2,7 eV, lo que tardó hasta la década de 1990 en lograrse con el nitruro de galio (premio Nobel en 2014). La brecha de 1,1 eV del silicio emitiría en el infrarrojo y es muy ineficaz a la hora de emitir luz.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Agujeros",
              prompt: r`Cuando un electrón salta a la banda de conducción, deja un espacio en el enlace. Los electrones vecinos pueden entrar en esa brecha. ¿Cómo se comporta este **agujero**?`,
              choices: [
                { t: "Como una carga positiva que se mueve en dirección opuesta a los electrones.", ok: true },
                { t: "Como una carga negativa", why: "El agujero es donde falta un electrón, por lo que la región queda con una carga neta positiva." },
                { t: "no se mueve", why: "A medida que los electrones saltan uno tras otro, el agujero efectivamente viaja." },
              ],
              explain: r`Cuando el electrón de al lado salta al agujero, el agujero se mueve en dirección opuesta. Un agujero actúa como un portador de carga **positiva**. En los semiconductores, la corriente es transportada por electrones **y** huecos.`,
            },
          ],
          recap: [
            "La banda prohibida separa los electrones ligados (valencia) y libres (conducción).",
            "Metales: sin hueco. Silicio: 1,1 eV. Aisladores: grandes huecos.",
            "Los semiconductores se conducen mejor cuando están calientes. Los agujeros actúan como portadores positivos.",
          ],
        },
        {
          id: 'doping',
          title: "Dopaje",
          summary: "tipo n y tipo p",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Una pizca de impureza",
              body: r`El silicio puro conduce mal. Los ingenieros añaden pequeñas cantidades de otros elementos, un proceso llamado **dopaje**. El silicio tiene 4 electrones externos, cada uno de los cuales forma un enlace con un vecino.

- **tipo n:** añade fósforo, que tiene **5** electrones externos. Cuatro forman vínculos y el quinto queda suelto y libre para conducir. Los portadores adicionales son electrones **negativos**.
- **tipo p:** añade boro, que tiene **3** electrones externos. A un enlace le falta un electrón: un **hueco**. Los portadores adicionales son agujeros **positivos**.

Incluso un átomo dopante por cada millón de átomos de silicio puede aumentar enormemente la conductividad.`,
            },
            {
              type: 'mcq',
              title: "Arsénico",
              prompt: r`El arsénico, como el fósforo, tiene 5 electrones externos. Agregarlo al silicio hace...`,
              cols: 2,
              choices: [
                { t: "silicio tipo n", ok: true },
                { t: "silicio tipo p", why: "El tipo p necesita átomos con 3 electrones externos, como el boro o el galio." },
              ],
              explain: r`Cinco electrones externos significan un electrón de repuesto por átomo de arsénico, por lo que el silicio se vuelve **tipo n** (la n significa portadores negativos).`,
            },
            {
              type: 'numeric',
              title: "Un poco hace mucho",
              prompt: r`El silicio tiene aproximadamente $5 \times 10^{22}$ átomos por cm³. Si un átomo entre un millón se reemplaza por fósforo, donando cada uno un electrón libre, ¿cuántos electrones libres por cm³ se agregan? (En unidades de $10^{16}$.)`,
              unit: r`$\times 10^{16}$ por cm³`,
              answer: 5,
              wrong: [{ v: 0.5, why: r`$5 \times 10^{22} \div 10^6 = 5 \times 10^{16}$.` }, { v: 50, why: r`Uno entre un millón: divida por $10^6$, dando $5 \times 10^{16}$.` }],
              explain: r`$5 \times 10^{22} / 10^6 = 5 \times 10^{16}$ electrones libres por cm³, aproximadamente cinco millones de veces más que el $10^{10}$ del silicio puro. El dopado con un átomo entre un millón multiplica la conductividad millones de veces: por eso las fábricas de chips necesitan una pureza tan extraordinaria.`,
            },
            {
              type: 'numeric',
              title: "Portadores minoritarios",
              prompt: r`En silicio a temperatura ambiente, (electrones libres por cm³) × (huecos por cm³) $\approx 10^{20}$, sin embargo está dopado. (En silicio puro ambos son $10^{10}$.) Un cristal de tipo n tiene electrones libres $10^{16}$ por cm³. ¿Cuántos agujeros por cm³ tiene?`,
              hint: r`Electrones × agujeros $= 10^{20}$, entonces agujeros $= \frac{10^{20}}{10^{16}}$.`,
              unit: "por cm³",
              answer: 1e4,
              relTol: 0.02,
              wrong: [{ v: 1e10, relTol: 0.02, why: r`Eso es silicio puro. Con electrones $10^{16}$, la regla del producto da $10^{20} / 10^{16}$.` }, { v: 1e36, relTol: 0.02, why: r`Divide, no multipliques: agujeros $= 10^{20} / 10^{16}$.` }],
              explain: r`$10^{20} / 10^{16} = 10^4$ agujeros por cm³, un millón de veces menos que en el silicio puro. La avalancha de electrones adicionales llena casi todos los agujeros. Los electrones son los **portadores mayoritarios** aquí y los huecos son los raros **portadores minoritarios**, y lo contrario en el silicio tipo p. Los portadores minoritarios resultan ser muy importantes en uniones y células solares.`,
            },
            {
              type: 'interactive',
              title: "Una pizca de fósforo",
              body: r`El silicio puro tiene sólo unos $10^{10}$ electrones libres por cm³. Cada átomo de fósforo suma uno. El silicio tiene átomos $5 \times 10^{22}$ por cm³. Encuentra el nivel de dopaje que multiplica los electrones libres por un **millón**.`,
              widget: {
                kind: 'graph', xmin: 10, xmax: 19, ymin: 9, ymax: 19, grid: false, height: 260, axes: { xlabel: "átomos dopantes por cm³ (potencia de 10)", ylabel: "electrones libres por cm³ (potencia de 10)", xticks: 1, yticks: 2, xAt: 10, yAt: 9 },
                params: { x: { min: 10, max: 18, step: 0.5, value: 12, label: "dopaje", color: 'coral', format: (v) => `$10^{${fix(v, 1)}}$ por cm³` } },
                curves: [{ f: (x) => { const N = 10 ** x; return Math.log10(N / 2 + Math.sqrt(N * N / 4 + 1e20)); }, color: 'violet', width: 3 }, { f: () => 10, color: 'muted', dash: true }],
                points: [{ x: (p) => p.x, y: (p) => { const N = 10 ** p.x; return Math.log10(N / 2 + Math.sqrt(N * N / 4 + 1e20)); }, color: 'coral' }],
                readout: (p) => { const N = 10 ** p.x, n = N / 2 + Math.sqrt(N * N / 4 + 1e20); return `electrones libres ×**${(n / 1e10).toExponential(1)}** · un fósforo por **${(5e22 / N).toExponential(1)}** átomos de silicio`; },
                goal: (p) => p.x === 16,
                hint: "Un millón de veces 10¹⁰ es 10¹⁶.",
                solution: { x: 16 },
              },
              explain: r`A $10^{16}$ átomos de fósforo por cm³, sólo se reemplaza **un átomo entre 5 millones**, pero los electrones libres, y por tanto la conductividad, aumentan un millón de veces. Por debajo de $10^{10}$, el dopante no hace ninguna diferencia: dominan los propios electrones liberados térmicamente del silicio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Está cargado el silicio dopado?",
              prompt: r`Un cristal de silicio tipo n tiene muchos electrones libres. ¿Está el cristal en su conjunto cargado negativamente?`,
              choices: [
                { t: "No: cada núcleo de fósforo tiene un protón extra para equilibrar su electrón extra", ok: true },
                { t: "Sí: tiene electrones extra.", why: "Los átomos de fósforo trajeron consigo esos electrones, junto con los protones correspondientes." },
                { t: "esta cargado positivamente", why: "Cada átomo agregado es neutro, por lo que el cristal permanece neutral en general." },
              ],
              explain: r`Los átomos de fósforo son neutros: 15 protones y 15 electrones. El dopaje añade electrones **móviles**, pero cada uno está equilibrado por un ion fósforo positivo fijo. El cristal permanece neutral. Esto se vuelve importante en un cruce, donde los operadores de telefonía móvil se alejan y dejan atrás los iones fijos.`,
            },
          ],
          recap: [
            "Tipo n: los dopantes de 5 electrones (P, As) donan electrones libres.",
            "Tipo p: los dopantes de 3 electrones (B, Ga) crean agujeros.",
            "Los cristales dopados permanecen eléctricamente neutros en general.",
          ],
        },
      ],
    },
    {
      title: "Dispositivos",
      summary: "Cruces que hacen cosas útiles.",
      lessons: [
        {
          id: 'diodes',
          title: "Diodos",
          summary: "Calles de sentido único para la corriente",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "La unión p-n",
              body: r`Une silicio tipo p y tipo n. Cerca del límite, los electrones libres del lado n llenan los huecos del lado p. Esto deja una delgada **zona de agotamiento** sin portadores libres, y los iones fijos que quedan crean un campo eléctrico a través de ella.

- **Besgoría directa** (+ en el lado p): el voltaje externo empuja esta barrera y la contrae. Por encima de aproximadamente 0,6 V para el silicio, la corriente fluye libremente.
- **Sesgo inverso:** la barrera se hace más amplia. Casi no fluye corriente.

Un **diodo** es una válvula unidireccional para corriente.`,
            },
            { /*anim:semiconductors*/
              type: 'explain',
              kicker: "Explora",
              title: "Construyendo la barrera",
              body: r`Izquierda: silicio tipo p, lleno de {blue:holes} (círculos abiertos), cada uno equilibrado por un ion negativo fijo (-). Derecha: tipo n, lleno de {coral:electrones} (puntos) libres, cada uno equilibrado por un ion positivo fijo (+). Observa cómo se encuentran las dos partes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.1, xmax: 4.1, ymin: -0.85, ymax: 3.35, grid: false, axes: false, maxWidth: 600,
                animate: { param: 't', speed: 1, max: 9, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const w = pnWidth(p.t), els = [];
                  els.push(s('rect', { x: plot.X(-4), y: plot.Y(3.2), width: plot.X(4) - plot.X(-4), height: plot.Y(0.15) - plot.Y(3.2), class: 'fl-surface', stroke: 'var(--line-2)' }));
                  if (w > 0.02) els.push(s('rect', { x: plot.X(-w), y: plot.Y(3.2), width: plot.X(w) - plot.X(-w), height: plot.Y(0.15) - plot.Y(3.2), class: 'fl-amber-soft' }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(3.2), y2: plot.Y(0.15), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));
                  for (const [x, y, ph] of PN_SITES) {
                    const pSide = x < 0, gone = Math.abs(x) < w;
                    // the fixed ion: a small minus on the p side, a small plus on the n side
                    els.push(s('path', { d: pSide ? `M${plot.X(x) - 4} ${plot.Y(y)}h8` : `M${plot.X(x) - 4} ${plot.Y(y)}h8M${plot.X(x)} ${plot.Y(y) - 4}v8`, stroke: gone ? 'var(--ink)' : 'var(--ink-3)', 'stroke-width': gone ? 2.5 : 1.3 }));
                    if (gone) continue;
                    const jx = 0.09 * Math.sin(3.1 * p.t + ph), jy = 0.09 * Math.cos(2.3 * p.t + 1.7 * ph);
                    els.push(s('circle', pSide ? { cx: plot.X(x + jx), cy: plot.Y(y + jy) - 9, r: 4.5, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2 } : { cx: plot.X(x + jx), cy: plot.Y(y + jy) - 9, r: 4.5, class: 'fl-coral' }));
                  }
                  // the built-in field points from the + ions to the − ions: right to left
                  if (w > 0.15) {
                    const y0 = -0.35, X0 = plot.X(w), X1 = plot.X(-w), Y = plot.Y(y0);
                    els.push(s('path', { d: `M${X0} ${Y}L${X1} ${Y}M${X1 + 9} ${Y - 5}L${X1} ${Y}L${X1 + 9} ${Y + 5}`, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
                  }
                  els.push(s('text', { x: plot.X(-2.4), y: plot.Y(-0.35) + 5, 'text-anchor': 'middle', class: 'tick', text: 'p-type' }));
                  els.push(s('text', { x: plot.X(2.4), y: plot.Y(-0.35) + 5, 'text-anchor': 'middle', class: 'tick', text: 'n-type' }));
                  return els;
                },
                readout: (p) => { const w = pnWidth(p.t), n = PN_SITES.filter(([x]) => Math.abs(x) < w).length; return w < 0.05 ? "acaba de unirse" : `{amber:zona de agotamiento}: ${n / 2} los electrones han llenado los huecos ${n / 2} · {violet:campo incorporado} ${fix((100 * w) / 1.4, 0)}% de su fuerza final`; },
              },
              after: r`Los electrones cerca del límite se cruzan y llenan huecos en el otro lado, y ambos portadores desaparecen. Lo que dejan atrás es una zona sin portadores libres, sólo iones fijos: negativos en el lado p, positivos en el lado n. Esas cargas crean un campo eléctrico que empuja hacia atrás a más electrones que intentan cruzar, por lo que la zona deja de crecer. Esta **zona de agotamiento** es la barrera unidireccional del diodo. Un voltaje directo lo aplasta para que fluya la corriente; un voltaje inverso lo amplía y casi nada pasa.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La curva del diodo.",
              body: r`Esta es la corriente a través de un diodo de silicio cuando cambia el voltaje a través de él.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 0.8, ymin: -5, ymax: 50, grid: 0.2, gridY: 10, height: 320, axes: { xlabel: "V (voltios)", ylabel: "yo (ma)" },
                params: { V: { min: -1, max: 0.72, step: 0.02, value: 0.5, label: "voltaje", color: 'blue', format: (v) => `${v.toFixed(2)} V` } },
                curves: [{ f: (V) => diodeI(V), color: 'coral' }],
                points: [{ x: (p) => p.V, y: (p) => Math.min(55, diodeI(p.V)), color: 'blue' }],
                readout: (p) => {
                  const I = diodeI(p.V);
                  return I < 0 ? r`polarización inversa: $I \approx 0$ (solo $${(-I * 1e9).toFixed(1)}$ pA)` : r`$I = ${I < 0.01 ? I.toExponential(1) : f2(I)}$ mA`;
                },
              },
              after: r`Casi nada fluye hasta aproximadamente 0,6 V, luego la corriente se dispara **exponencialmente**: cada 0,06 V adicional la multiplica por aproximadamente 10. A la inversa, solo pasa una pequeña corriente de fuga.`,
            },
            {
              type: 'numeric',
              title: "Diez veces por 60 milivoltios",
              prompt: r`La corriente de un diodo crece como $e^{V/0.026\text{ V}}$ en su dirección de avance. ¿En qué factor aproximadamente crece la corriente cuando el voltaje aumenta 60 mV? (Número entero más cercano).`,
              hint: r`La corriente se multiplica por $e^{0.060/0.026}$. Calcula primero el exponente.`,
              unit: '×',
              answer: Math.exp(0.06 / 0.026),
              tol: 0.6,
              wrong: [{ v: 2.3, tol: 0.1, why: r`Ese es el exponente, $\frac{0.06}{0.026}$. El factor es $e^{2.3}$.` }],
              explain: r`$e^{0.06/0.026} = e^{2.3} \approx 10$. Entonces, cada 60 mV adicionales multiplica la corriente por diez: es por eso que la corriente de un diodo parece encenderse repentinamente cerca de 0,6-0,7 V, y por qué un pequeño cambio en el voltaje a través de un LED genera un gran cambio en el brillo.`,
            },
            {
              type: 'numeric',
              title: "Duplicar la corriente",
              prompt: r`La corriente de un diodo se multiplica por diez por cada 60 mV de tensión directa adicional. ¿Cuántos milivoltios más se necesitan para **duplicar** la corriente? ($\log_{10} 2 \approx 0.301$.)`,
              hint: r`Diez veces se necesitan 60 mV, por lo que un factor de $10^x$ requiere $60x$ mV. La duplicación es un factor de $10^{0.301}$.`,
              unit: 'mV',
              answer: 60 * Math.log10(2),
              tol: 0.3,
              wrong: [{ v: 30, why: r`Duplicar no es la mitad de ×10. Son 0,301 de década.` }],
              explain: r`$60 \times 0.301 \approx 18$ mV. Esa sensibilidad exponencial es la razón por la que los LED necesitan una resistencia limitadora de corriente: de lo contrario, un pequeño cambio en el voltaje causaría un enorme aumento en la corriente.`,
            },
            {
              type: 'numeric',
              title: "Corriente a través de un diodo.",
              widget: {
                kind: 'figure', h: 262, label: "Un suministro de 5 V, un diodo de silicio y una resistencia de 1 kΩ en un bucle", maxWidth: 500,
                draw: () => {
                  const T = 50, B = 205, L = 120, R = 470, d = 300;
                  return [Dw.wire(`M${L} ${T} H${R} V${B} H${L} Z`), Dw.cell(L, 128), Dw.resistor(R, 128, { vertical: true }),
                    Dw.box(d - 30, T - 24, 60, 48, 'surface', { rx: 0 }), Dw.poly([[d - 18, T - 18], [d - 18, T + 18], [d + 14, T]], { fill: 'violet', stroke: 'violet', width: 2.5, soft: false }), Dw.seg([d + 15, T - 18], [d + 15, T + 18], { color: 'violet', width: 4 }),
                    Dw.label(L - 40, 133, '5 V', { size: 15, anchor: 'end', weight: 700 }), Dw.label(R + 34, 133, '1 kΩ', { size: 15, anchor: 'start', weight: 700, color: 'coral' }),
                    Dw.label(d, T - 30, "diodo", { size: 14, color: 'violet', weight: 700 }), Dw.label(d, T + 42, "toma 0,7 V", { size: 13, color: 'violet' }),
                    Dw.pointer(340, B + 22, 260, B + 22, 'blue', 3), Dw.label(300, B + 42, "¿actual =?", { size: 14, color: 'blue', weight: 700 })];
                },
              },
              prompt: r`Un diodo de silicio cae aproximadamente 0,7 V cuando conduce. En serie con una resistencia de 1 kΩ con un suministro de 5 V, ¿cuánta corriente fluye, en miliamperios?`,
              hint: r`El diodo toma 0,7 V de los 5 V, por lo que la resistencia obtiene el resto: $5 - 0.7 = 4.3$ V. Luego $I = \frac{V}{R}$ con $R = 1000\ \Omega$.`,
              unit: 'mA',
              answer: 4.3,
              tol: 0.01,
              explain: r`La resistencia obtiene $5 - 0.7 = 4.3$ V, por lo que $I = \frac{4.3}{1000} = 4.3$ mA. Tratar el diodo como una caída fija de 0,7 V es la primera aproximación estándar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Carga desde la red eléctrica",
              prompt: r`La red eléctrica es CA: cambia de dirección 50 o 60 veces por segundo. Un teléfono necesita CC. ¿Qué le hace un solo diodo a la CA?`,
              choices: [
                { t: "Pasa solo la mitad de cada ciclo en una dirección, lo que genera una corriente unidireccional irregular.", ok: true },
                { t: "Convierte CA en CC perfectamente suave", why: "Un diodo simplemente elimina las mitades inversas. El suavizado necesita condensadores y más circuitos." },
                { t: "Bloquea completamente el aire acondicionado.", why: "Sólo bloquea los semiciclos en sentido inverso." },
              ],
              explain: r`Un solo diodo es un **rectificador de media onda**: corta los semiciclos inversos. En su lugar, cuatro diodos en un **puente** giran las mitades inversas y los condensadores suavizan las irregularidades. Cada cargador de teléfono contiene este circuito.`,
            },
          ],
          recap: [
            "Una unión p-n forma una zona de agotamiento con un campo incorporado.",
            "Conductos de polarización directa por encima de aproximadamente 0,6 V. Bloques de polarización inversa.",
            "Los diodos rectifican la CA en corriente unidireccional.",
          ],
        },
        {
          id: 'leds',
          title: "LED y células solares",
          summary: "Luz adentro, luz apagada",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Luz de un cruce",
              body: r`En una unión polarizada directamente, los electrones caen desde la banda de conducción hacia los huecos, liberando su energía. En algunos materiales, esa energía sale como un **fotón** de luz, con energía igual a la banda prohibida. Eso es un **diodo emisor de luz** (LED).

La energía del fotón y la longitud de onda están vinculadas por $E = hc/\lambda$. Un formulario útil:
$$\lambda\ (\text{nm}) \approx \frac{1240}{E\ (\text{eV})}$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseñar un LED verde",
              prompt: r`Elige una banda prohibida que genere un LED **verde**, de alrededor de 530 nm.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 200,
                params: { E: { min: 1.2, max: 3.4, step: 0.05, value: 1.9, label: "banda prohibida", color: 'violet', format: (v) => `${v.toFixed(2)} eV` } },
                extra: ({ plot, p, s }) => {
                  const l = 1240 / p.E, c = wl2rgb(l);
                  return [
                    s('circle', { cx: plot.X(5), cy: plot.Y(2), r: 70, fill: c || 'var(--surface)', opacity: 0.25 }),
                    s('circle', { cx: plot.X(5), cy: plot.Y(2), r: 44, fill: c || 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 3 }),
                    c ? null : s('text', { x: plot.X(5), y: plot.Y(2) + 6, 'text-anchor': 'middle', class: 'lbl', text: "invisibles" }),
                  ];
                },
                readout: (p) => r`$\lambda \approx \dfrac{1240}{${p.E.toFixed(2)}} = ${Math.round(1240 / p.E)}$ nm: **${colourName(1240 / p.E)}**`,
                goal: (p) => { const l = 1240 / p.E; return l >= 520 && l <= 545; },
                hint: r`Resuelve $1240 / E = 530$.`,
                solution: { E: 2.35 },
              },
              explain: r`$E = 1240 / 530 \approx 2.34$ eV. Los LED verdes reales utilizan nitruro de indio y galio, ajustados alrededor de esta banda prohibida. Los LED rojos solo necesitan alrededor de 1,9 eV y se inventaron por primera vez, en 1962. Un LED **azul** brillante y eficiente, que necesitaba alrededor de 2,7 eV, tardó hasta la década de 1990 y ganó el Premio Nobel de Física de 2014. Hizo posible la iluminación LED blanca.`,
            },
            {
              type: 'numeric',
              title: "Un control remoto de televisión",
              prompt: r`El control remoto de un televisor enciende un LED infrarrojo a 940 nm. ¿Qué banda prohibida necesita su semiconductor, en eV? (2 decimales.)`,
              hint: r`Banda prohibida $E = \frac{1240}{\lambda}$ eV con $\lambda$ en nm.`,
              unit: 'eV',
              answer: 1240 / 940,
              tol: 0.01,
              wrong: [{ v: 1165600, relTol: 0.01, why: r`Es $1240 / \lambda$, no $1240 \times \lambda$.` }],
              explain: r`$E \approx 1240 / 940 \approx 1.32$ eV, por debajo de aproximadamente 1,65 eV de la luz más roja que podemos ver, por lo que los destellos son invisibles. Apunte con un control remoto a la cámara de un teléfono y presione un botón: el sensor de silicio de la cámara, sensible a aproximadamente 1100 nm, muestra los destellos como un brillo blanco púrpura.`,
            },
            {
              type: 'numeric',
              title: "Un LED azul",
              prompt: r`Un LED azul emite luz a 450 nm. ¿Qué banda prohibida necesita su semiconductor? ($E = 1240/\lambda$; 2 decimales.)`,
              unit: 'eV',
              answer: 1240 / 450,
              tol: 0.01,
              explain: r`$\frac{1240}{450} \approx 2.76$ eV. Fabricar LED azules eficientes a partir de nitruro de galio llevó décadas; Akasaki, Amano y Nakamura ganaron el Premio Nobel de Física en 2014 por ello, porque el azul hizo posible la iluminación LED blanca.`,
            },
            {
              type: 'numeric',
              title: "Encendiendo un LED",
              prompt: r`Un LED cae 2 V y funciona a 20 mA. ¿Cuánta potencia utiliza, en milivatios?`,
              unit: 'mW',
              answer: 40,
              explain: r`$2 \times 0.020 = 0.04$ W $= 40$ mW. Un LED moderno convierte quizás el 40% de esa cantidad en luz, frente a aproximadamente el 5% de una bombilla de filamento antigua.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un color puro",
              prompt: r`Una bombilla de filamento brilla en todos los colores a la vez, pero un LED rojo emite una estrecha franja roja. ¿Por qué?`,
              choices: [
                { t: "Cada fotón proviene de un electrón que cae a través de la misma banda prohibida, por lo que todos los fotones tienen casi la misma energía.", ok: true },
                { t: "El LED tiene un filtro de plástico rojo que bloquea los demás colores.", why: "Algunas carcasas de LED están teñidas, pero la luz se crea en rojo: los LED con carcasa transparente también brillan en un solo color." },
                { t: "Los LED funcionan más fríos y las cosas geniales se iluminan en rojo", why: "Un objeto frío y brillante emitiría principalmente infrarrojos y una amplia gama de colores. El color del LED lo establece su banda prohibida, no su temperatura." },
              ],
              explain: r`Un filamento caliente emite un amplio espectro térmico, principalmente en forma de calor infrarrojo. Todos los fotones de un LED provienen del mismo salto, por lo que comparten casi la misma energía: una dispersión de sólo unos 20 a 30 nm. Los LED "blancos" hacen trampa: un LED azul brilla sobre un fósforo amarillo y la mezcla parece blanca a nuestros ojos. Ejecute la misma unión a la inversa, dejando que los fotones creen los electrones, y tendrá una célula solar: las siguientes lecciones.`,
            },
          ],
          recap: [
            r`LED: energía del fotón ≈ banda prohibida; $\lambda(\text{nm}) \approx 1240 / E(\text{eV})$.`,
            "Los espacios más grandes dan una luz más azul. LED azules habilitados para iluminación LED blanca.",
            "La luz de un LED es casi de un color, porque cada fotón cruza el mismo espacio.",
          ],
        },
        {
          id: 'transistors',
          title: "Transistores",
          summary: "El interruptor que cambió el mundo",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Un interruptor sin partes móviles",
              body: r`Un **transistor** permite que una pequeña señal controle una corriente mayor. El tipo más común hoy en día es el **MOSFET**:

- La corriente puede fluir entre dos terminales, la **fuente** y el **drenaje**, a través de un canal de silicio.
- Un tercer terminal, la **puerta**, se encuentra encima del canal, separado por una fina capa aislante.
- Un voltaje en la puerta atrae a los portadores de carga al canal, girándolo **en**. Eliminar el voltaje y los interruptores del canal **off**.

Utilizados como interruptores de encendido/apagado, los transistores construyen las puertas lógicas del curso de Lógica Digital. Usados ​​parcialmente, **amplifican**: un pequeño cambio en el voltaje de la puerta genera un gran cambio en la corriente.`,
            },
            {
              type: 'mcq',
              title: "Amplificadores",
              prompt: r`Un micrófono produce un pequeño voltaje oscilante. ¿Cómo puede un transistor hacerlo lo suficientemente fuerte como para hacer funcionar un altavoz?`,
              choices: [
                { t: "El pequeño voltaje en la puerta controla una corriente mucho mayor extraída de una batería o fuente de alimentación.", ok: true },
                { t: "El transistor crea energía.", why: "La energía extra proviene de la fuente de alimentación. El transistor simplemente controla su flujo." },
                { t: "Almacena la señal y la libera toda a la vez.", why: "Un amplificador funciona continuamente: la salida sigue la forma de la entrada, sólo que es más grande." },
              ],
              explain: r`Es como una pequeña mano en un gran grifo de agua: la señal de entrada controla el flujo y la energía proviene del suministro. La corriente de salida copia la forma de la entrada en un tamaño mucho mayor. Antes de los transistores, los amplificadores utilizaban válvulas de vacío frágiles y calientes.`,
            },
            {
              type: 'numeric',
              title: "Ganancia actual",
              prompt: r`Un transistor bipolar tiene una ganancia de corriente de 100: la corriente que lo atraviesa (corriente del colector) es 100 veces la pequeña corriente de control (corriente de base). Si la corriente de base es de 20 µA, ¿cuál es la corriente del colector, en mA?`,
              unit: 'mA',
              answer: 2,
              wrong: [{ v: 2000, why: "Eso está en µA. 2000 µA = 2 mA." }, { v: 0.2, why: r`$100 \times 20$ µA $= 2000$ µA $= 2$ mA.` }],
              explain: r`$100 \times 20$ µA $= 2$ mA. Una señal pequeña que controla una grande es **amplificación**: las primeras radios de transistores y audífonos usaban exactamente esto.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué los chips usan CMOS?",
              prompt: r`Casi todos los chips están construidos a partir de lógica **CMOS**, en la que cada puerta empareja un transistor de tipo n y uno de tipo p para que uno esté siempre apagado. ¿Cuál es la gran ventaja?`,
              choices: [
                { t: "Cuando no hay conmutación, casi no hay camino para la corriente, por lo que las puertas usan energía solo cuando cambian de estado.", ok: true },
                { t: "Hace que los transistores sean más grandes y más fáciles de fabricar.", why: "Los transistores CMOS son pequeños. La ventaja es que uno de cada par siempre está apagado, bloqueando la corriente constante." },
                { t: "Permite que los chips funcionen sin fuente de alimentación.", why: "Los chips todavía necesitan energía, sobre todo cuando se cambian." },
              ],
              explain: r`En un inversor CMOS, la salida se conecta al suministro a través de un transistor tipo p o a tierra a través de uno tipo n, nunca a ambos. En un estado estacionario, no fluye corriente directa. Así es como miles de millones de transistores pueden compartir la batería de un teléfono. (El calor todavía proviene del cambio, razón por la cual los chips se calientan cuando se trabaja duro).`,
            },
            {
              type: 'interactive',
              title: "La ley de moore",
              body: r`En 1971 el primer microprocesador tenía 2.300 transistores. Regla de Gordon Moore: el recuento **se duplica cada dos años**. Los puntos son chips reales. Encuentra el primer año en que la regla predice más de **10 mil millones** de transistores.`,
              widget: {
                kind: 'graph', xmin: 1970, xmax: 2025, ymin: 3, ymax: 11, grid: false, height: 280, axes: { xlabel: "año", ylabel: "transistores (potencia de 10)", xticks: 10, yticks: 1, xAt: 1970, yAt: 3 },
                params: { y: { min: 1971, max: 2025, step: 1, value: 1990, label: "año", color: 'coral', format: (v) => String(v) } },
                curves: [{ f: (x) => Math.log10(2300) + ((x - 1971) / 2) * Math.log10(2), color: 'violet', width: 3 }, { f: () => 10, color: 'teal', dash: true }],
                points: [{ x: (p) => p.y, y: (p) => Math.log10(2300) + ((p.y - 1971) / 2) * Math.log10(2), color: 'coral' }],
                extra: ({ plot, s }) => [[1971, 2300], [1978, 29000], [1989, 1.2e6], [1993, 3.1e6], [2000, 4.2e7], [2008, 7.3e8], [2012, 1.4e9], [2017, 1.9e10], [2020, 1.6e10], [2023, 1.3e11]].map(([x, n]) => s('circle', { cx: plot.X(x), cy: plot.Y(Math.log10(n)), r: 5, class: 'fl-amber' })),
                readout: (p) => { const n = 2300 * 2 ** ((p.y - 1971) / 2); return `${p.y}: la regla predice transistores **${n >= 1e9 ? (n / 1e9).toFixed(1) + " mil millones" : n >= 1e6 ? (n / 1e6).toFixed(1) + " millones" : Math.round(n).toLocaleString('es-ES')}**`; },
                goal: (p) => p.y === 2016,
                hint: "Necesita alrededor de 22 duplicaciones: 2300 × 2²² ≈ 9,6 mil millones es poco.",
                solution: { y: 2016 },
              },
              explain: r`Veintidós duplicaciones (44 años, 2015) dan 9.600 millones; para **2016** la regla supera los 10 mil millones. Los chips reales (puntos ámbar) siguieron la regla notablemente bien durante medio siglo. Una línea recta en esta escala logarítmica significa un crecimiento exponencial: un factor de un millón cada 40 años.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pequeños interruptores",
              prompt: r`El primer transistor (Bell Labs, 1947) tenía aproximadamente un centímetro de ancho. Los transistores modernos tienen características de alrededor de 20 nm de ancho. ¿Aproximadamente cuántas veces más pequeño es eso en longitud?`,
              hint: r`Coloque ambos en la misma unidad: 1 cm $= 10^{-2}$ m y 20 nm $= 2 \times 10^{-8}$ m. Dividir.`,
              unit: '×',
              answer: 0.01 / 20e-9,
              relTol: 0.05,
              wrong: [{ v: 2000, why: r`1 cm $= 10^{-2}$ m y 20 nm $= 2 \times 10^{-8}$ m: la relación es $5 \times 10^5$.` }, { v: 50000000, why: r`Comprueba las potencias de diez: $\frac{10^{-2}}{2 \times 10^{-8}} = 5 \times 10^5$.` }],
              explain: r`$\dfrac{10^{-2}\ \text{m}}{2 \times 10^{-8}\ \text{m}} = 500{,}000$ veces más pequeño en longitud y aproximadamente $2.5 \times 10^{11}$ veces más pequeño en área. Por eso miles de millones de transistores caben en un chip del tamaño de una uña. John Bardeen, Walter Brattain y William Shockley compartieron el Premio Nobel de 1956 por inventar el transistor.`,
            },
          ],
          recap: [
            "El voltaje de compuerta de un MOSFET activa o desactiva un canal entre la fuente y el drenaje.",
            "Los transistores actúan como interruptores (lógica) o amplificadores (señales).",
            "Los transistores cada vez más reducidos ponen miles de millones en un solo chip.",
          ],
        },
      ],
    },
    {
      title: "Poder y progreso",
      summary: "Las células solares y la marcha del transistor.",
      lessons: [
        {
          id: 'solar',
          title: "Células solares",
          summary: "Encontrar el punto de máxima potencia",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Luz encendida, corriente apagada",
              body: r`Tres ideas de lecciones anteriores hacen una célula solar:

- **Los fotones y la banda prohibida.** Un fotón de longitud de onda $\lambda$ transporta $E \approx \frac{1240}{\lambda\,[\text{nm}]}$ eV. Si $E$ es mayor que la banda prohibida del silicio (1,1 eV), eleva un electrón a la banda de conducción y deja un **agujero** detrás. Cualquier energía superior a 1,1 eV se elimina en forma de calor. Un fotón con menos de 1,1 eV no puede liberar ningún electrón y lo atraviesa.
- **El campo incorporado de la unión.** Donde el silicio tipo p se encuentra con el silicio tipo n, un campo eléctrico atraviesa la unión. Empuja los electrones liberados hacia el lado n y los huecos hacia el lado p, por lo que no pueden simplemente recombinarse. Conecte un cable y fluirá alrededor del circuito: una corriente generada por la luz.
- **Potencia y eficiencia.** La potencia eléctrica es $P = IV$. La **eficiencia** de un panel es la potencia eléctrica dividida por la potencia de la luz solar que incide sobre él.`,
            },
            {
              type: 'mcq',
              title: "Un diodo a la luz del sol.",
              prompt: "Una célula solar es una gran unión p-n. Cuando la luz del sol incide sobre él, ¿qué hace que fluya una corriente?",
              choices: [
                { t: "Los fotones liberan pares electrón-hueco, y el campo incorporado de la unión barre los electrones en una dirección y perfora en la otra.", ok: true },
                { t: "La luz calienta la celda y el calor genera corriente.", why: "En realidad, el calor reduce la producción de una célula solar. La corriente proviene de fotones que liberan cargas." },
                { t: "La luz del sol contiene corriente eléctrica.", why: "La luz transporta energía en fotones; la célula convierte esa energía en cargas separadas." },
              ],
              hint: "De las lecciones anteriores: un fotón con suficiente energía eleva un electrón a través de la banda prohibida, dejando un agujero detrás. ¿Qué le hace entonces el campo eléctrico incorporado a la unión a ese electrón y a ese hueco?",
              explain: r`Un fotón con más energía que la banda prohibida eleva un electrón a la banda de conducción, dejando un agujero. Cerca de la unión, el campo eléctrico incorporado impulsa al electrón hacia el lado n y al agujero hacia el lado p. Conecte un cable y fluirán para encontrarse nuevamente: una corriente impulsada por la luz, el **efecto fotovoltaico**.`,
            },
            {
              type: 'interactive',
              title: "El punto de máxima potencia",
              body: r`La curva azul es la corriente de la celda en cada voltaje; la curva ámbar es la potencia, $P = IV$. En cortocircuito (0 V), la corriente es grande pero no se entrega energía; En circuito abierto (0,62 V) hay voltaje pero no corriente. Elige el voltaje de funcionamiento que proporcione **la mayor potencia**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.7, ymin: 0, ymax: 3.4, grid: false, height: 300, axes: { xlabel: "tensión (V)", ylabel: 'A / W', xticks: 0.1, yticks: 0.5, xfmt: (v) => v.toFixed(1) },
                params: { V: { min: 0, max: 0.62, step: 0.01, value: 0.3, label: "tensión de funcionamiento", color: 'violet', format: (v) => `${v.toFixed(2)} V` } },
                curves: [{ f: (v) => cellI(v), to: 0.62, color: 'blue', width: 3, n: 400 }, { f: (v) => v * cellI(v), to: 0.62, color: 'amber', width: 3, n: 400 }],
                points: [{ x: (p) => p.V, y: (p) => cellI(p.V), color: 'blue' }, { x: (p) => p.V, y: (p) => p.V * cellI(p.V), color: 'amber' }],
                readout: (p) => `Corriente **${cellI(p.V).toFixed(2)} A** × voltaje **${p.V.toFixed(2)} V** = potencia **${(p.V * cellI(p.V)).toFixed(3)} W** (mejor ${PMAX.toFixed(3)} W posible)`,
                goal: (p) => p.V * cellI(p.V) >= 0.99 * PMAX,
                hint: "La potencia alcanza su punto máximo justo antes de que la corriente comience a caer.",
                solution: { V: 0.54 },
              },
              explain: r`La potencia alcanza un máximo de aproximadamente 0,54 V, donde la corriente todavía está cerca de su máximo pero el voltaje está casi en su punto más alto: aproximadamente 1,55 W de esta celda. Los inversores solares buscan constantemente este **punto de máxima potencia**, porque cambia a medida que cambian la luz del sol y la temperatura.`,
            },
            {
              type: 'numeric',
              title: "Eficiencia",
              prompt: r`Un panel solar de 1,6 m² a plena luz del sol (1000 W/m²) produce 340 W. ¿Cuál es su eficiencia, en porcentaje? (Número entero más cercano).`,
              hint: r`Luz solar en el panel: $1.6 \times 1000$ W. Eficiencia = corte de energía ÷ entrada de energía, como porcentaje.`,
              unit: '%',
              answer: (340 / 1600) * 100,
              tol: 0.6,
              wrong: [{ v: 34, why: "El panel recibe 1,6 × 1000 = 1600 W de luz solar, no 1000 W." }, { v: 4.7, tol: 0.1, why: "Divide la salida por la entrada: 340 ÷ 1600." }],
              explain: r`$\frac{340}{1600} \approx 21\%$, típico de los paneles de silicio actuales. El resto de la energía de la luz solar se refleja, pasa o termina en forma de calor.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no al 100%?",
              prompt: r`Incluso una célula de silicio perfecta de unión simple no puede convertir más de un tercio de la luz solar en electricidad. ¿Por qué?`,
              choices: [
                { t: "Los fotones por debajo de la banda prohibida no se absorben y la energía adicional de los fotones por encima se pierde en forma de calor.", ok: true },
                { t: "El silicio refleja dos tercios de toda la luz", why: "Los revestimientos antirreflectantes reducen los reflejos a un pequeño porcentaje. El verdadero límite es la banda prohibida." },
                { t: "La electricidad siempre pierde dos tercios en los cables.", why: "Las pérdidas de cableado son pequeñas. El límite fundamental proviene de cómo interactúan los fotones con la banda prohibida." },
              ],
              hint: "La banda prohibida del silicio es de 1,1 eV. ¿Qué le sucede a un fotón con menos energía que esa? Y un fotón azul de 3 eV libera todavía sólo un electrón: ¿adónde va su energía extra?",
              explain: r`Los fotones infrarrojos con menos de 1,1 eV pasan directamente. Un fotón azul con 3 eV todavía produce solo un par electrón-hueco, y los 1,9 eV adicionales se convierten en calor. Al equilibrar estas pérdidas se obtiene el **límite de Shockley-Queisser**, aproximadamente el 33 % para una única unión. El apilamiento de células con diferentes bandas prohibidas (células multiunión, utilizadas en satélites) ha alcanzado más del 47%.`,
            },
            {
              type: 'numeric',
              title: "Factor de relleno",
              prompt: r`Una célula solar tiene un voltaje de circuito abierto de 0,6 V y una corriente de cortocircuito de 3 A, pero su mejor punto de funcionamiento ofrece solo 1,4 W. Su **factor de llenado** es la potencia máxima dividida por $V_{oc}I_{sc}$. ¿Qué es? (2 decimales.)`,
              hint: r`$\frac{1.4}{0.6 \times 3}$.`,
              answer: 1.4 / 1.8,
              tol: 0.01,
              explain: r`$\frac{1.4}{0.6 \times 3} \approx 0.78$. La curva corriente-voltaje tiene una "rodilla" redondeada, por lo que nunca se puede tener el voltaje y la corriente completos al mismo tiempo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El valor de una azotea",
              prompt: r`Una casa consume unos 3.500 kWh de electricidad al año. Sus paneles reciben el equivalente a unas 1.000 horas de luz solar al año, y cada metro cuadrado de panel proporciona 200 W a plena luz del sol. ¿Cuántos metros cuadrados de paneles cubrirían el uso anual de la casa?`,
              unit: 'm²',
              answer: 3500000 / (1000 * 200),
              tol: 0.3,
              wrong: [{ v: 3.5, tol: 0.1, why: "Cada m² produce 200 W × 1000 h = 200 kWh al año. Divide 3500 entre 200." }, { v: 17500, tol: 10, why: "Consulta las unidades: 3500 kWh son 3.500.000 Wh." }],
              hint: r`Cada metro cuadrado da $200 \text{ W} \times 1000 \text{ h} = 200$ kWh al año.`,
              explain: r`Cada m² produce 200 kWh al año, es decir, $\frac{3500}{200} = 17.5$ m², una decena de paneles típicos que se instalan en muchos tejados. En lugares más soleados (2000 horas de pleno sol equivalente), la mitad de esa área sería suficiente.`,
            },
          ],
          recap: [
            "Las células solares separan los pares de electrones y huecos formados por la luz con un campo incorporado en la unión.",
            "La potencia alcanza su punto máximo en el punto de máxima potencia, por debajo del voltaje de circuito abierto.",
            "La física de banda prohibida limita las células de unión simple a aproximadamente el 33%; los paneles reales alcanzan alrededor del 20-23%.",
          ],
        },
        {
          id: 'moore',
          title: "Ley de Moore",
          summary: "Cincuenta años de duplicación",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Duplicando, una y otra vez",
              body: r`Si algo se **duplica** cada $T$ años, entonces después de $t$ años se ha duplicado $\frac{t}{T}$ veces y ha crecido en un factor de
$$2^{t/T}$$
Duplicar cada 3 años durante 12 años es 4 duplicaciones: $2^4 = 16$ veces mayor. Un crecimiento como este es **exponencial**. En un gráfico con escala logarítmica, donde cada paso hacia arriba se multiplica por 10, se muestra como una línea recta.

Empaquetar más transistores en el mismo chip significa hacer cada uno más pequeño. El área y el ancho están vinculados: reduce el ancho de un cuadrado en un factor $k$ y su área se reduce en $k^2$.

Encotirse no puede continuar para siempre. Un átomo de silicio tiene aproximadamente 0,2 nm de ancho, y capas insulantes muy delgadas comienzan a filtrarse, porque los electrones pueden **tunnel** a través de barreras de sólo unos pocos átomos de espesor (un efecto cuántico del curso de Física Cuántica).`,
            },
            {
              type: 'mcq',
              title: "La suposición de Gordon Moore",
              prompt: r`En 1965, Gordon Moore (más tarde fundador de Intel) notó que la cantidad de transistores en un chip se duplicaba a un ritmo regular. En 1975 revisó su predicción y la duplicó cada dos años. En 50 años, ¿cuántas duplicaciones son eso?`,
              choices: [
                { t: "25 duplicaciones, un factor de aproximadamente 33 millones", ok: true },
                { t: "25 duplicaciones, un factor de 50", why: r`25 duplicaciones se multiplican por $2^{25}$, no por $25 \times 2$.` },
                { t: "100 duplicaciones", why: "Duplicar cada dos años durante 50 años es 50 ÷ 2 = 25 duplicaciones." },
              ],
              explain: r`$2^{25} \approx 3.4 \times 10^7$. Ninguna otra tecnología ha mejorado de manera tan constante durante tanto tiempo. Probemos el reclamo con chips reales.`,
            },
            {
              type: 'interactive',
              title: "Ajustar el tiempo de duplicación",
              body: r`Los puntos muestran el número de transistores de los chips emblemáticos (en una escala logarítmica, por lo que una duplicación constante forma una línea recta). La línea parte del primer microprocesador de Intel, el 4004 (1971), y se duplica al ritmo que elijas. Encuentra el tiempo de duplicación que mejor se ajuste a los datos.`,
              widget: {
                kind: 'graph', xmin: 1968, xmax: 2026, ymin: 3, ymax: 11.5, grid: false, height: 320, padL: 52, axes: { xlabel: "año", ylabel: "transistores", xticks: 10, yticks: 1, xAt: 1968, yAt: 3, xfmt: (v) => String(v), yfmt: (v) => `10${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰', '¹¹'][Math.round(v)] ?? ''}` },
                params: { T: { min: 1, max: 4, step: 0.1, value: 3, label: "tiempo de duplicación", color: 'coral', format: (v) => `${v.toFixed(1)} años` } },
                curves: [{ f: (y, p) => Math.log10(2300) + ((y - 1971) / p.T) * Math.log10(2), from: 1971, color: 'coral', width: 2.5 }],
                extra: ({ plot, s }) => CHIPS.flatMap(([y, n, name]) => [s('circle', { cx: plot.X(y), cy: plot.Y(Math.log10(n)), r: 5, class: 'fl-blue' }), s('text', { x: plot.X(y) + 7, y: plot.Y(Math.log10(n)) + 13, class: 'tick', text: name })]),
                readout: (p) => { const err = Math.sqrt(CHIPS.reduce((s, [y, n]) => s + (Math.log10(n) - Math.log10(2300) - ((y - 1971) / p.T) * Math.log10(2)) ** 2, 0) / CHIPS.length); return `Error típico: un factor de **${(10 ** err).toFixed(1)}**`; },
                goal: (p) => p.T >= 1.9 && p.T <= 2.3,
                hint: "De 2.300 transistores en 1971 a más de 100.000 millones en 2023, es aproximadamente 26 duplicaciones en 52 años.",
                solution: { T: 2.1 },
              },
              explain: r`Un tiempo de duplicación de unos dos años se adapta a medio siglo de chips, desde 2.300 transistores hasta más de 100.000 millones: unas 26 duplicaciones. La línea recta en un gráfico logarítmico es la firma del crecimiento exponencial.`,
            },
            {
              type: 'numeric',
              title: "Transistores de contracción",
              prompt: r`Si el número de transistores en un chip del mismo tamaño se duplica, cada transistor debe ocupar la mitad del área. ¿En qué factor debe reducirse su ancho? (3 decimales).`,
              answer: 1 / Math.SQRT2,
              tol: 0.001,
              wrong: [{ v: 0.5, why: r`El área es el ancho al cuadrado, por lo que dividir el área a la mitad reduce el ancho en $\frac{1}{\sqrt2}$.` }],
              hint: r`El área de un transistor cuadrado es ancho × ancho. Si el área se multiplica por $\frac12$, el ancho se multiplica por el número cuyo cuadrado es $\frac12$.`,
              explain: r`La mitad del área significa $\frac{1}{\sqrt2} \approx 0.707$ del ancho: aproximadamente un 30% más estrecho cada dos años. Las características más pequeñas de hoy tienen sólo unas pocas docenas de átomos de diámetro, razón por la cual la ley de Moore se ha ralentizado y los chips ahora crecen apilando transistores en 3D y empaquetando varios chips juntos.`,
            },
            {
              type: 'mcq',
              title: "Límites",
              prompt: "¿Por qué los transistores no pueden seguir encogiéndose para siempre?",
              choices: [
                { t: "A unos pocos nanómetros, los electrones atraviesan barreras que deberían bloquearlos y te quedas sin átomos.", ok: true },
                { t: "Los transistores más pequeños siempre son más lentos", why: "Los transistores más pequeños generalmente han sido más rápidos. Los problemas son la fuga cuántica y el tamaño atómico." },
                { t: "El silicio se vuelve radiactivo cuando es pequeño", why: "El tamaño no hace que el silicio sea radiactivo. Los túneles cuánticos y el tamaño de los átomos son los límites reales." },
              ],
              hint: "Un átomo de silicio tiene aproximadamente 0,2 nm de ancho, entonces, ¿cuántos átomos de ancho tiene una característica de 5 nm? Y recordemos los túneles de la Física Cuántica: ¿qué pueden hacer los electrones cuando una barrera es muy delgada?",
              explain: r`Un átomo de silicio tiene aproximadamente 0,2 nm de ancho, por lo que una característica de 5 nm es sólo unos 25 átomos de ancho. A esa escala electrons **túnel** a través de capas aislantes delgadas (un efecto cuántico del curso de Física Cuántica), la fuga de corriente y el calor. Los ingenieros siguen encontrando soluciones inteligentes, desde transistores de "gate-all-around" en 3D hasta fichas apiladas.`,
            },
            {
              type: 'numeric',
              title: "Características de contracción",
              prompt: r`Si el área de un transistor se reduce a la mitad cada 2 años, su tamaño lineal se reduce en $\sqrt2$ cada 2 años. ¿En qué factor se reduce el tamaño lineal en 10 años? (2 decimales.)`,
              hint: r`10 años son 5 lotes de 2 años, por lo que el tamaño se reduce $\sqrt2$ cinco veces: $(\sqrt2)^5$.`,
              answer: Math.pow(2, 2.5),
              tol: 0.01,
              explain: r`Cinco divisiones de área: el tamaño lineal se reduce en $\sqrt{2}^5 = 2^{2.5} \approx 5.66$. Durante 50 años, esa composición tomó características desde aproximadamente 10 µm hasta unas pocas decenas de nanómetros.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Predecir un chip",
              prompt: r`A partir de 2300 transistores en 1971 y duplicándose cada 2 años, ¿cuántos transistores predeciría para 2021, en miles de millones? (1 decimal).`,
              unit: "mil millones",
              answer: (2300 * 2 ** 25) / 1e9,
              tol: 0.1,
              wrong: [{ v: (2300 * 2 ** 50) / 1e9, relTol: 0.05, why: "50 años con una duplicación cada 2 años son 25 duplicaciones, no 50." }, { v: (2300 * 25 * 2) / 1e9, tol: 0.001, why: r`Duplicar multiplica: $2300 \times 2^{25}$.` }],
              hint: r`$2^{25} = 33{,}554{,}432$.`,
              explain: r`$2300 \times 2^{25} \approx 7.7 \times 10^{10}$, unos 77 mil millones. Los chips más grandes de principios de la década de 2020 contenían decenas de miles de millones (el M1 Max de Apple tenía 57 mil millones), por lo que la predicción está en el estadio correcto después de 50 años, una racha notable para una predicción hecha con un puñado de puntos de datos.`,
            },
          ],
          recap: [
            "Ley de Moore: el número de transistores se duplicó aproximadamente cada dos años durante medio siglo.",
            "El crecimiento exponencial aparece como una línea recta en una escala logarítmica.",
            "La contracción ahora enfrenta límites atómicos y cuánticos; El progreso continúa a través de diseños 3D.",
          ],
        },
      ],
    },
  ],
};
