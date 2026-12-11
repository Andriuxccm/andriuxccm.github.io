import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;

// galaxy rotation-curve model (kpc, km/s, solar masses)
const G = 4.3e-6, MD = 6e10, RD = 3, RC = 4;
const mVis = (x) => MD * (1 - Math.exp(-x / RD) * (1 + x / RD));
const vVis2 = (x) => (G * mVis(x)) / x;
const vHalo2 = (x, vh) => vh * vh * (1 - (RC / x) * Math.atan(x / RC));
const vTot = (x, vh) => Math.sqrt(vVis2(x) + vHalo2(x, vh));
const OBS = [4, 8, 12, 16, 20, 25, 30].map((x) => [x, Math.round(vTot(x, 200))]);

// a forest of stars for Olbers' paradox: fixed random positions in a 100 × 100 square
const FOREST = (() => { let a = 77; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; return Array.from({ length: 2000 }, () => [100 * u() - 50, 100 * u() - 50]); })();
const SR = 0.35; // star radius
const sightLines = (R, n) => { const stars = FOREST.slice(0, n).filter(([x, y]) => Math.hypot(x, y) < R + SR && Math.hypot(x, y) > 1), out = []; for (let k = 0; k < 240; k++) { const th = (2 * Math.PI * k) / 240, dx = Math.cos(th), dy = Math.sin(th); let best = R; for (const [x, y] of stars) { const t = x * dx + y * dy; if (t <= 0 || t > best) continue; const d2 = x * x + y * y - t * t; if (d2 < SR * SR) best = Math.min(best, t - Math.sqrt(SR * SR - d2)); } out.push([th, best, best < R]); } return out; };
// flat ΛCDM with H0 = 67.7 km/s/Mpc, Ωm = 0.31, ΩΛ = 0.69 (radiation ignored)
const OM = 0.31, OL = 0.69, TH = 977.8 / 67.7; // Hubble time in Gyr
const ageAt = (a) => (2 / (3 * Math.sqrt(OL))) * Math.asinh(Math.sqrt(OL / OM) * a ** 1.5) * TH;
const AGE = ageAt(1);
// expansion history for any Ωm, ΩΛ: a(t) by RK4 on a'' = −Ωm/(2a²) + ΩΛ a (time in Hubble times)
const historyCache = new Map();
const historyPath = (plot, om, ol, tmax) => 'M' + history(om, ol).pts.filter(([t]) => t * TH <= tmax).map(([t, a]) => `${plot.X(t * TH).toFixed(1)} ${plot.Y(Math.min(a, 3.2)).toFixed(1)}`).join('L');
const history = (om, ol) => {
  const key = `${om}|${ol}`;
  if (historyCache.has(key)) return historyCache.get(key);
  const ok = 1 - om - ol, acc = (a) => -om / (2 * a * a) + ol * a;
  let a = 0.01, v = Math.sqrt(om / a + ok + ol * a * a), t = (2 / 3) * a ** 1.5 / Math.sqrt(om);
  const pts = [[0, 0], [t, a]];
  let today = null;
  let turned = false;
  while (t < 10 && a > 0.005 && a < 6) {
    const h = Math.min(0.004, (0.01 * a) / Math.abs(v)); // small steps while a changes quickly
    const k1a = v, k1v = acc(a), k2a = v + (h / 2) * k1v, k2v = acc(a + (h / 2) * k1a), k3a = v + (h / 2) * k2v, k3v = acc(a + (h / 2) * k2a), k4a = v + h * k3v, k4v = acc(a + h * k3a);
    const na = a + (h / 6) * (k1a + 2 * k2a + 2 * k3a + k4a);
    v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    if (today === null && a < 1 && na >= 1 && v > 0) today = t + (h * (1 - a)) / (na - a);
    a = na; t += h;
    if (v < 0) turned = true;
    pts.push([t, a]);
  }
  if (a <= 0.005) pts.push([t, 0]);
  const res = { pts, today, crunch: turned, crunchAt: a <= 0.005 ? t : null };
  historyCache.set(key, res);
  return res;
};
// triangle on a sphere with one corner at the north pole and two on the equator, Δ apart in longitude
const sphereView = (P) => { const el = 0.45, az = -0.7; const x1 = P[0] * Math.cos(az) - P[1] * Math.sin(az), y1 = P[0] * Math.sin(az) + P[1] * Math.cos(az); return [y1, P[2] * Math.cos(el) - x1 * Math.sin(el), x1 * Math.cos(el) + P[2] * Math.sin(el)]; };

// a matter-only universe: size a = t^(2/3), with today t = 1 and c = 1; light reaching us today left at t_e = 0.05.
// Our distance to the light at time t is 3 t^(2/3) (1 − t^(1/3)); to the galaxy that sent it, 3 t^(2/3) (1 − t_e^(1/3)).
const TEAR_TE = 0.05;
const tearLight = (t) => 3 * t ** (2 / 3) * (1 - t ** (1 / 3));
const tearGal = (t) => 3 * t ** (2 / 3) * (1 - TEAR_TE ** (1 / 3));
const tearT = (t) => TEAR_TE + (1 - TEAR_TE) * Math.min(1, Math.max(0, (t - 0.8) / 9));

export default {
  id: 'cosmology',
  subject: 'physics',
  title: "Cosmología moderna",
  level: "Avanzado",
  cover: 'cosmology',
  tagline: "La extensión del espacio, el resplandor del Big Bang, la materia oscura, la energía oscura, los primeros minutos y el futuro lejano.",
  description: r`¿Por qué el cielo nocturno está oscuro? ¿Qué es el tenue resplandor de microondas que llena el cielo? ¿Por qué las galaxias giran demasiado rápido y por qué se acelera la expansión del universo? Siga la evidencia que dio forma a la cosmología moderna, desde la luz estirada hasta el helio producido en los primeros minutos después del Big Bang, luego mida la forma del espacio y diseñe universos que crujan o se expandan para siempre.`,
  prereq: "Astronomía y cosmología",
  chapters: [
    {
      title: "Luz desde el principio",
      summary: "Corrimiento al rojo, oscuridad y fondo cósmico.",
      lessons: [
        {
          id: 'olbers',
          title: "¿Por qué el cielo nocturno está oscuro?",
          summary: "La paradoja de Olbers",
          icon: 'moon',
          steps: [
            {
              type: 'explain',
              title: "Un bosque de estrellas",
              body: r`Imagina un universo infinito e inmutable lleno uniformemente de estrellas. Mira en cualquier dirección y su línea de visión eventualmente llegará a una estrella, como mirar hacia un bosque denso, donde cada línea de visión termina en el tronco de un árbol. Entonces todo el cielo debería brillar con tanta intensidad como la superficie del Sol.

Este enigma lleva el nombre de Heinrich Olbers (1823), aunque Kepler y otros lo plantearon antes.`,
            },
            {
              type: 'mcq',
              title: "Conchas de estrellas",
              body: r`La luz de una estrella se extiende sobre una esfera en crecimiento. Una esfera dos veces más grande tiene **4 veces** el área, por lo que una estrella dos veces más lejos parece **4 veces** más tenue. El brillo cae como $\frac{1}{r^2}$.`,
              prompt: r`Dividimos el espacio en finas capas que nos rodean, todas igualmente gruesas. Un caparazón dos veces más lejos parece más tenue estrella por estrella. ¿Cómo se compara su luz **total** con la de un caparazón más cercano?`,
              hint: r`El área de un caparazón es $4\pi r^2$. Doble $r$ y el caparazón tendrá 4 veces el área, por lo que (con las estrellas distribuidas uniformemente) tendrá 4 veces más estrellas. Cada uno es 4 veces más tenue. ¿Cuál es el total?`,
              choices: [
                { t: "Lo mismo: cada estrella es 4 veces más tenue, pero el caparazón contiene 4 veces más estrellas", ok: true },
                { t: "Un cuarto menos", why: "Cada estrella es una cuarta parte más brillante, pero el área de la capa (y el número de estrellas) crece como r², lo que se cancela exactamente." },
                { t: "el doble", why: "El brillo cae como 1/r² y el número de estrellas crece como r²: se cancelan." },
              ],
              explain: r`Cada capa aporta la misma luz, por lo que infinitas capas darían un brillo infinito (o, teniendo en cuenta que las estrellas más cercanas bloquearan a las más lejanas, un cielo tan brillante como la superficie de una estrella en todas partes). La resolución: el universo tiene una **edad finita** (unos 13.800 millones de años), por lo que sólo podemos ver la luz desde una distancia limitada. La expansión también estira y atenúa la luz lejana.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Líneas de visión",
              body: r`Estás en el centro de un campo de estrellas (un corte 2D). Cada línea de visión que termina en una estrella se dibuja brillante; Las líneas que escapan del círculo discontinuo son el cielo oscuro. El círculo está hasta donde alcanza la vista: en nuestro universo, la distancia que ha recorrido la luz desde que se formaron las primeras estrellas. Cambia la densidad de las estrellas y el tamaño de la región visible.`,
              widget: {
                kind: 'graph', equal: true, xmin: -51, xmax: 51, ymin: -51, ymax: 51, grid: false, axes: false, maxWidth: 440,
                params: { R: { min: 5, max: 50, step: 1, value: 15, label: "¿Qué tan lejos puedes ver?", color: 'violet' }, n: { min: 100, max: 2000, step: 50, value: 600, label: "numero de estrellas", color: 'amber' } },
                curves: [{ param: { x: (t, p) => p.R * Math.cos(t), y: (t, p) => p.R * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const L = sightLines(p.R, p.n); let hit = '', miss = ''; for (const [th, d, h] of L) { const seg = `M${plot.X(0)} ${plot.Y(0)}L${plot.X(d * Math.cos(th)).toFixed(1)} ${plot.Y(d * Math.sin(th)).toFixed(1)}`; if (h) hit += seg; else miss += seg; } let st = ''; for (const [x, y] of FOREST.slice(0, p.n)) st += `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`; return [s('rect', { x: plot.X(-51), y: plot.Y(51), width: plot.X(51) - plot.X(-51), height: plot.Y(-51) - plot.Y(51), fill: '#0d1020' }), s('path', { d: miss, stroke: '#3b4266', 'stroke-width': 1 }), s('path', { d: hit, stroke: '#ffd36b', 'stroke-width': 1.2 }), s('path', { d: st, stroke: '#f5f3ea', 'stroke-width': 3, 'stroke-linecap': 'round' })]; },
                readout: (p) => { const L = sightLines(p.R, p.n); return `líneas de visión que terminan en una estrella: **${Math.round((100 * L.filter((x) => x[2]).length) / L.length)}%** del cielo`; },
              },
              after: r`Con una pequeña región visible, la mayor parte del cielo permanece oscuro por muchas estrellas que haya. La región crece y el cielo se llena: en un universo infinitamente viejo e infinito, cada línea de visión terminaría en una estrella. La edad finita de nuestro universo es lo que deja los vacíos.`,
            },
            {
              type: 'mcq',
              title: "¿Es suficiente la expansión?",
              prompt: r`Supongamos que el universo fuera infinitamente viejo pero aún estuviera en expansión. ¿El corrimiento al rojo por sí solo mantendría oscuro el cielo nocturno?`,
              choices: [
                { t: r`Sería útil (la luz distante se alarga y se atenúa), pero la edad finita del universo es la razón más importante.`, ok: true },
                { t: r`Sí: el corrimiento al rojo es la respuesta completa`, why: r`Los cálculos muestran que el corrimiento al rojo atenúa la luz de las estrellas distantes, pero la edad finita importa más.` },
                { t: r`No: la expansión hace que el cielo sea más brillante`, why: r`La expansión estira y diluye la luz, haciéndola más tenue.` },
              ],
              explain: r`Edward Harrison demostró que la razón principal es el tiempo: las estrellas no han brillado el tiempo suficiente y la luz no ha viajado lo suficientemente lejos como para llenar el cielo. El desplazamiento al rojo aumenta la oscuridad al estirar la luz que recibimos a longitudes de onda más largas y débiles, como el fondo de microondas de 2,7 K.`,
            },
            {
              type: 'mcq',
              title: "La respuesta de un poeta",
              prompt: r`En 1848, décadas antes de la cosmología moderna, Edgar Allan Poe sugirió una explicación para el oscuro cielo nocturno. ¿Qué idea propuso?`,
              choices: [
                { t: r`El universo es demasiado joven para que la luz de las estrellas más distantes haya llegado todavía hasta nosotros`, ok: true },
                { t: r`Las nubes de polvo bloquean la luz.`, why: r`El polvo se calentaría y brillaría; esta idea falla.` },
                { t: r`Las estrellas son demasiado débiles para verlas a lo lejos`, why: r`Cada capa de estrellas contribuye igualmente por lejos que sea; El desmayo por sí solo no resuelve la paradoja.` },
              ],
              explain: r`La suposición de Poe es esencialmente la respuesta moderna: en un universo de edad finita, sólo vemos estrellas dentro de una distancia finita, por lo que la mayoría de las líneas de visión terminan en la oscuridad. La expansión, que desplaza al rojo la luz distante, también ayuda.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿A qué distancia de una estrella?",
              prompt: r`Las estrellas son tan escasas que una línea de visión típica viajaría unos $10^{24}$ años luz antes de chocar con una. Pero sólo podemos ver luz que ha viajado como máximo unos $1.4 \times 10^{10}$ años luz. ¿Aproximadamente qué fracción del cielo está cubierta por estrellas? (Délo como decimal, como 1.4e-14.)`,
              answer: 1.4e-14,
              relTol: 0.05,
              wrong: [{ v: 7e13, relTol: 0.1, why: "Eso está al revés. Divide la distancia que podemos ver por la distancia típica a una estrella." }],
              explain: r`$\frac{1.4 \times 10^{10}}{10^{24}} = 1.4 \times 10^{-14}$: las estrellas cubren sólo una centésima parte del cielo. Edgar Allan Poe adivinó la respuesta en 1848: la luz de las estrellas más distantes no ha tenido tiempo de llegar hasta nosotros.`,
            },
          ],
          recap: [
            "En un universo infinito, eterno y estático, el cielo nocturno sería resplandeciente.",
            "Cada capa de estrellas aporta la misma luz: la atenuación (1/r²) y los números (r²) se cancelan.",
            "Una edad finita y una expansión cósmica mantienen oscuro el cielo nocturno.",
          ],
        },
        {
          id: 'redshift',
          title: "Espacio de estiramiento",
          summary: "Corrimiento al rojo cosmológico",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Luz estirada con el universo.",
              body: r`A medida que el universo se expande, la longitud de onda de la luz que lo atraviesa se extiende en el mismo factor. Los cosmólogos describen el tamaño del universo mediante un **factor de escala** $a$ (igual a 1 en la actualidad). La luz emitida cuando el universo tenía un factor de escala $a$ llega con su longitud de onda estirada en $\frac{1}{a}$. Su **corrimiento al rojo** $z$ está definido por
$$1 + z = \frac{\lambda_{\text{observado}}}{\lambda_{\text{emitido}}} = \frac{1}{a}$$`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -2.6, ymax: 2.6, grid: false, axes: false, height: 240,
                params: { a: { min: 0.1, max: 1, step: 0.05, value: 0.5, label: "factor de escala cuando se emite", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [
                  { f: (x) => 1.3 + 0.9 * Math.sin((2 * Math.PI * x) / 0.8), color: 'blue', width: 2.5 },
                  { f: (x, p) => -1.3 + 0.9 * Math.sin((2 * Math.PI * x * p.a) / 0.8), color: 'coral', width: 2.5 },
                ],
                extra: ({ plot, s }) => [
                  s('text', { x: plot.X(0.1), y: plot.Y(2.45), class: 'tick', text: "emitido" }),
                  s('text', { x: plot.X(0.1), y: plot.Y(-0.15), class: 'tick', text: "recibido hoy" }),
                ],
                readout: (p) => r`longitud de onda estirada $\times ${(1 / p.a).toFixed(2)}$, $\;$ corrimiento al rojo $z = ${(1 / p.a - 1).toFixed(2)}$`,
              },
              after: r`Esto no es exactamente un cambio Doppler de las galaxias que vuelan a través del espacio: es el espacio mismo expandiéndose mientras la luz está en tránsito. Las galaxias más distantes vistas por el telescopio espacial James Webb tienen corrimientos al rojo superiores a 10: su luz se originó cuando el universo tenía menos de una décima parte de su tamaño actual.`,
            },
            {
              type: 'numeric',
              title: "Un tercio del tamaño",
              prompt: r`La luz abandonó una galaxia cuando el universo tenía un tercio de su tamaño actual. ¿Qué corrimiento al rojo $z$ medimos?`,
              hint: r`$1 + z = \frac1a$, y aquí $a = \frac13$.`,
              answer: 2,
              wrong: [{ v: 3, why: r`$1 + z = 3$, entonces $z = 2$.` }, { v: 1 / 3, tol: 0.01, why: r`Ese es el factor de escala. $1 + z = \frac{1}{a} = 3$.` }],
              explain: r`$1 + z = \frac{1}{1/3} = 3$, entonces $z = 2$: cada longitud de onda se ha triplicado. La luz ultravioleta emitida entonces puede llegar en forma de infrarrojos.`,
            },
            {
              type: 'interactive',
              title: "Mirando hacia atrás en el tiempo",
              body: r`Un corrimiento al rojo más alto significa que la luz se fue antes. Utilizando el modelo cosmológico estándar, encuentre el corrimiento al rojo de la luz que se produjo cuando el universo tenía sólo **mil millones de años**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 14, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "tiempo cósmico (miles de millones de años)", ylabel: "factor de escala a", xticks: 2, yticks: 0.25 },
                params: { z: { min: 0, max: 20, step: 0.01, value: 2, label: "corrimiento al rojo $z$", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ param: { x: (a) => ageAt(a), y: (a) => a, t0: 0.001, t1: 1 }, color: 'violet', width: 3, n: 300 }],
                points: [{ x: (p) => ageAt(1 / (1 + p.z)), y: (p) => 1 / (1 + p.z), color: 'coral' }, { x: () => AGE, y: () => 1, color: 'ink' }],
                readout: (p) => { const t = ageAt(1 / (1 + p.z)); return `la luz salió cuando el universo tenía **${t.toFixed(2)} mil millones de años** y ha viajado ${(AGE - t).toFixed(2)} mil millones de años`; },
                goal: (p) => Math.abs(ageAt(1 / (1 + p.z)) - 1) < 0.01,
                hint: "Son entre las 5 y las 6.",
                solution: { z: 5.68 },
              },
              explain: r`Alrededor de $z = 5.7$, cuando el universo tenía el 15% de su tamaño actual. La curva muestra la historia de la expansión: rápida al principio, desacelerando bajo la gravedad y luego (en los últimos miles de millones de años) acelerándose nuevamente. JWST ve galaxias más allá de $z = 13$, menos de 350 millones de años después del Big Bang.`,
            },
            {
              type: 'numeric',
              title: "Por qué JWST ve en infrarrojos",
              prompt: r`Los átomos de hidrógeno emiten fuertemente a una longitud de onda ultravioleta de 121,6 nm. ¿A qué longitud de onda llega esta luz desde una galaxia con corrimiento al rojo $z = 10$? (Nm. más cercano)`,
              hint: r`Las longitudes de onda se extienden en $1 + z = 11$: $121.6 \times 11$ nm.`,
              unit: 'nm',
              answer: 121.6 * 11,
              tol: 1,
              wrong: [{ v: 1216, why: r`Multiplica por $1 + z = 11$, no por $z$.` }],
              explain: r`$121.6 \times 11 \approx 1338$ nm: infrarrojo, invisible al ojo. Es por eso que el Telescopio Espacial James Webb observa en infrarrojo y se mantiene extremadamente frío, para que su propio calor no inunde la tenue luz extendida.`,
            },
            {
              type: 'numeric',
              title: "Una línea desplazada",
              prompt: r`El hidrógeno emite una línea roja a 656 nm. En una galaxia con corrimiento al rojo $z = 1$, las longitudes de onda se alargan en un factor $1 + z$. ¿A qué longitud de onda observamos esta línea, en nanómetros?`,
              unit: 'nm',
              answer: 1312,
              explain: r`$656 \times 2 = 1312$ nm, en el infrarrojo. El universo tenía la mitad de su tamaño actual cuando salió la luz.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Más allá de su edad",
              prompt: r`La luz de una galaxia en $z = 10$ ha viajado durante unos 13.300 millones de años. ¿A qué distancia está la galaxia **ahora**?`,
              choices: [
                { t: "Unos 31 mil millones de años luz: el espacio siguió expandiéndose mientras la luz viajaba", ok: true },
                { t: "13,3 mil millones de años luz", why: "Ese es el tiempo del viaje de la luz. El espacio se ha expandido desde que se fue la luz, llevando a la galaxia mucho más lejos." },
                { t: "Menos de 13,3 mil millones de años luz", why: "La expansión sólo añade distancia. La galaxia está ahora mucho más lejos de lo que sugiere el tiempo de viaje de la luz." },
              ],
              explain: r`La expansión amplió el camino detrás de la luz, por lo que hoy la galaxia está a unos 31 mil millones de años luz de distancia. El borde del universo observable está a unos 46 mil millones de años luz de distancia en todas direcciones, a pesar de que el universo tiene sólo 13,8 mil millones de años. Nada viaja más rápido que la luz **a través** del espacio, pero el espacio mismo puede crecer.`,
            },
            { /*anim:cosmology*/
              type: 'explain',
              kicker: "Explora",
              title: "Luz que primero se aleja",
              body: r`En un universo en expansión simple (hecho sólo de materia), una {blue:galaxy} nos envía un pulso de {amber:light} cuando el universo tiene el 5% de su edad actual. La franja superior muestra distancias de nosotros en cada momento; el siguiente gráfico los registra. Las distancias están en unidades de viaje de la luz durante la edad actual del universo.`,
              widget: {
                kind: 'graph', xmin: -0.12, xmax: 2.05, ymin: -0.15, ymax: 1.45, grid: false, axes: false, height: 360, maxWidth: 560,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const t = tearT(p.t), els = [];
                  // the strip: distance across at height 1.25
                  const yS = 1.25;
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(2), y1: plot.Y(yS), y2: plot.Y(yS), stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(yS), r: 7, class: 'fl-ink' }));
                  els.push(s('text', { x: plot.X(0), y: plot.Y(yS) - 13, 'text-anchor': 'middle', class: 'tick', text: "nosotros" }));
                  els.push(s('circle', { cx: plot.X(tearGal(t)), cy: plot.Y(yS), r: 7, class: 'fl-blue' }));
                  els.push(s('circle', { cx: plot.X(tearLight(t)), cy: plot.Y(yS), r: 6, class: 'fl-amber' }));
                  // the graph: time across (scaled to x from 0 to 2), distance up (the galaxy's curve stops at the top of the graph)
                  const X = (tt) => plot.X(2 * tt), Y = (d) => plot.Y(d);
                  els.push(s('line', { x1: X(0), x2: X(1), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('line', { x1: X(0), x2: X(0), y1: Y(0), y2: Y(1.02), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('text', { x: X(1), y: Y(0) + 16, 'text-anchor': 'end', class: 'tick', text: "hoy" }));
                  els.push(s('text', { x: X(0) + 6, y: Y(1.02) + 4, class: 'tick', text: "distancia" }));
                  const curve = (fn, col) => { const pts = []; for (let i = 0; i <= 80; i++) { const tt = TEAR_TE + ((t - TEAR_TE) * i) / 80; if (fn(tt) > 1) break; pts.push(`${i ? 'L' : 'M'}${X(tt).toFixed(1)} ${Y(fn(tt)).toFixed(1)}`); } els.push(s('path', { d: pts.join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 3 })); };
                  curve(tearGal, 'blue');
                  curve(tearLight, 'amber');
                  if (t > 8 / 27) els.push(s('circle', { cx: X(8 / 27), cy: Y(4 / 9), r: 4.5, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const t = tearT(p.t), dl = 2 * t ** (-1 / 3) - 3; return `${fix(100 * t, 0)}% de la edad actual · la luz está a ${fix(tearLight(t), 3)} de distancia y ${dl > 0.005 ? "**llegando más lejos**" : dl < -0.005 ? "acercándose" : "momentáneamente quieto"}`; },
              },
              after: r`La luz siempre se mueve hacia nosotros a través del espacio que la rodea, pero al principio ese espacio se aleja de nosotros más rápido de lo que la luz puede cruzarlo, por lo que la luz es arrastrada **lejos**. A medida que la expansión se ralentiza, la luz gana terreno, gira cuando el universo tiene aproximadamente el 30% de su edad actual y finalmente llega hasta nosotros. Mientras tanto, la galaxia que la envió ha sido llevada mucho más allá de donde alguna vez estuvo la luz. Por eso "¿a qué distancia está?" No tiene una respuesta única en cosmología: la distancia cuando la luz se fue, la distancia más larga que la luz estuvo de nosotros y la distancia ahora son todas diferentes.`,
            },
          ],
          recap: [
            r`La expansión se extiende ligera: $1 + z = \lambda_{\text{obs}}/\lambda_{\text{emitir}} = 1/a$.`,
            "El corrimiento al rojo nos dice cuánto ha crecido el universo desde que se fue la luz.",
            "Las galaxias más distantes conocidas tienen z > 10.",
          ],
        },
        {
          id: 'cmb',
          title: "El resplandor",
          summary: "El fondo cósmico de microondas",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Un resplandor de todas partes",
              body: r`En 1965, Arno Penzias y Robert Wilson no pudieron deshacerse de un débil silbido de microondas en su antena de radio, procedente igualmente de todas direcciones. Resultó ser el **fondo cósmico de microondas** (CMB): luz liberada unos 380.000 años después del Big Bang.

Antes de eso, el universo era una niebla opaca y caliente de partículas cargadas. Cuando se enfrió a unos 3000 K, los electrones y los núcleos se combinaron en átomos neutros (**recombinación**) y la luz finalmente pudo viajar libremente. Esa luz ha estado viajando desde entonces, alargada por un factor de aproximadamente 1100.`,
            },
            {
              type: 'numeric',
              title: "Enfriamiento con expansión",
              prompt: r`La temperatura de esta radiación cae como $\frac{1}{a}$: cuando las longitudes de onda de la luz se estiran en un factor de 1100, su temperatura cae en el mismo factor. Si fue liberado aproximadamente a 3000 K, ¿cuál es su temperatura hoy? (2 decimales.)`,
              unit: 'K',
              answer: 3000 / 1100,
              tol: 0.02,
              wrong: [{ v: 3000 * 1100, relTol: 0.01, why: "La radiación se enfría a medida que se expande: divídala por 1100." }],
              explain: r`$3000 / 1100 \approx 2.73$ K. El valor medido es $2.725$ K, justo por encima del cero absoluto. El CMB tiene un espectro de cuerpo negro casi perfecto, con un máximo en una longitud de onda de aproximadamente 1 mm.`,
            },
            {
              type: 'numeric',
              title: "Donde el brillo alcanza su punto máximo",
              prompt: r`La ley de Wien dice que el espectro de un cuerpo negro alcanza su punto máximo en $\lambda_{\text{máximo}} = \frac{2.898\ \text{mm·K}}{T}$. ¿A qué longitud de onda alcanza su máximo el fondo de 2,725 K? (2 decimales.)`,
              unit: 'mm',
              answer: 2.898 / 2.725,
              tol: 0.01,
              wrong: [{ v: 2.725 / 2.898, tol: 0.01, why: "Divide la constante por la temperatura, no al revés." }],
              explain: r`$\frac{2.898}{2.725} \approx 1.06$ mm: microondas, por eso es el fondo cósmico de **microondas**. Antes de la televisión digital, alrededor del 1% de la estática de un televisor analógico no sintonizado procedía de ella.`,
            },
            {
              type: 'mcq',
              title: "Pequeñas ondas",
              prompt: r`En 1992, el satélite COBE descubrió que la temperatura del CMB varía en el cielo sólo aproximadamente 1 parte en 100.000. ¿Por qué son tan importantes estas pequeñas ondas?`,
              choices: [
                { t: "Son las semillas de la estructura: regiones ligeramente más densas crecieron por gravedad hasta convertirse en galaxias y cúmulos.", ok: true },
                { t: "Muestran que el instrumento estaba defectuoso.", why: "Las ondas han sido confirmadas por muchos experimentos, incluidos WMAP y Planck." },
                { t: "Demuestran que el universo no se está expandiendo", why: "Son totalmente coherentes con la expansión y, de hecho, la miden con precisión." },
              ],
              explain: r`La gravedad amplificó esas pequeñas diferencias durante miles de millones de años en la red cósmica de galaxias. El patrón detallado de ondas, mapeado por WMAP y Planck, precisa la edad del universo (13.800 millones de años), su geometría (casi plana) y sus ingredientes. George Smoot y John Mather ganaron el Premio Nobel en 2006 por el COBE.`,
            },
            {
              type: 'interactive',
              title: "Corriendo el resplandor hacia atrás",
              body: r`El fondo cósmico de microondas tiene hoy un brillo de 2,725 K. Su temperatura varía con el tamaño del universo: $T = 2.725\ \text{K} \times (1 + z)$, donde $1 + z$ es cuánto espacio se ha extendido desde entonces. Primero se formaron átomos, dejando que la luz viajara libremente, a unos **3.000 K**. Encuentra ese corrimiento al rojo.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 3.7, ymin: 0, ymax: 1.15, grid: false, height: 260, axes: { xlabel: "longitud de onda (potencia de 10 µm)", ylabel: "brillo (escalado)", xticks: 0.5, yticks: 0.25, xAt: -0.5 },
                params: { z: { min: 0, max: 1500, step: 1, value: 200, label: "corrimiento al rojo z", color: 'coral' } },
                curves: [{ f: (x, p) => { const T = 2.725 * (1 + p.z), B = (l) => 1 / (l ** 5 * (Math.exp(14388 / (l * T)) - 1)); return B(10 ** x) / B(2897.8 / T); }, color: 'violet', width: 3, n: 600 }, { f: (x) => { const T = 2.725, B = (l) => 1 / (l ** 5 * (Math.exp(14388 / (l * T)) - 1)); return B(10 ** x) / B(2897.8 / T); }, color: 'muted', dash: true, n: 400 }],
                readout: (p) => { const T = 2.725 * (1 + p.z); return `temperatura **${T.toFixed(0)} K** · picos de brillo en ${(2897.8 / T).toFixed(2)} µm (hoy: 1063 µm, discontinuo)`; },
                goal: (p) => Math.abs(2.725 * (1 + p.z) - 3000) < 6,
                hint: '1 + z = 3000 / 2.725.',
                solution: { z: 1100 },
              },
              explain: r`$1 + z = 3000/2.725 \approx 1100$: el espacio se ha dilatado unas 1.100 veces desde que surgió la luz, 380.000 años después del Big Bang. Luego brilló con un color naranja apagado, con su pico cerca de 1 µm en el infrarrojo; El estiramiento ha trasladado ese brillo a microondas milimétricas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fotones por todas partes",
              prompt: r`Cada centímetro cúbico de espacio contiene alrededor de 411 fotones CMB, mientras que el universo tiene un promedio de sólo 0,25 protones por **metro cúbico**. ¿Aproximadamente cuántos fotones CMB hay por protón? (En miles de millones).`,
              unit: "mil millones",
              answer: 411e6 / 0.25 / 1e9,
              relTol: 0.03,
              wrong: [{ v: 411 / 0.25 / 1e9, relTol: 0.05, why: "Convertir unidades: un metro cúbico equivale a un millón de centímetros cúbicos." }],
              hint: r`Un metro cúbico contiene $10^6$ cm³, por lo que $411 \times 10^6$ fotones por m³.`,
              explain: r`$\frac{4.1 \times 10^8}{0.25} \approx 1.6 \times 10^9$: alrededor de 1.600 millones de fotones por cada protón. Esta proporción se fijó en los primeros momentos después del Big Bang y controla cómo se formaron los primeros elementos, como se mostrará en una lección posterior.`,
            },
          ],
          recap: [
            "El CMB es luz liberada unos 380.000 años después del Big Bang.",
            "Se ha enfriado de unos 3.000 K a 2.725 K a medida que el universo se expandía 1.100 veces.",
            "Sus diminutas ondas fueron las semillas de las galaxias.",
          ],
        },
      ],
    },
    {
      title: "El universo oscuro",
      summary: "Materia oscura, energía oscura y los primeros elementos.",
      lessons: [
        {
          id: 'darkmatter',
          title: "Materia oscura",
          summary: "Galaxias que giran demasiado rápido",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Curvas de rotación",
              body: r`Las estrellas orbitan el centro de su galaxia. Si la mayor parte de la masa estuviera en las regiones centrales brillantes, las estrellas exteriores deberían moverse más lentamente, al igual que Neptuno orbita más lentamente que Mercurio: $v = \sqrt{GM/r}$.

En la década de 1970, Vera Rubin y Kent Ford midieron las velocidades orbitales de las estrellas y el gas en galaxias espirales. Mucho más allá del disco brillante, las velocidades no disminuyeron. Se quedaron planos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ajustar la curva de rotación",
              prompt: r`Los puntos son velocidades orbitales medidas. La curva discontinua es lo que predicen por sí solas las estrellas visibles y el gas. Añade un **halo de materia oscura** invisible hasta que la curva total (sólida) coincida con los datos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 32, ymin: 0, ymax: 260, grid: 5, gridY: 50, height: 300, padL: 52,
                axes: { xlabel: "distancia (kpc)", ylabel: "velocidad (km/s)" },
                params: { vh: { min: 0, max: 300, step: 10, value: 0, label: "halo de materia oscura", color: 'violet', format: (v) => `${v} km/s` } },
                curves: [
                  { f: (x) => Math.sqrt(vVis2(x)), from: () => 0.3, color: 'amber', dash: true, width: 2.5 },
                  { f: (x, p) => vTot(x, p.vh), from: () => 0.3, color: 'violet', width: 3.5 },
                ],
                extra: ({ plot, s }) => OBS.map(([x, v]) => s('circle', { cx: plot.X(x), cy: plot.Y(v), r: 6, class: 'fl-ink' })),
                readout: (p) => {
                  const ratio = (vHalo2(30, p.vh) * 30) / G / mVis(30);
                  return p.vh ? r`materia oscura dentro de 30 kpc: $${ratio.toFixed(1)}\times$ la masa visible` : "solo materia visible";
                },
                goal: (p) => OBS.every(([x, v]) => Math.abs(vTot(x, p.vh) - v) < 8),
                hint: "Los puntos exteriores se sitúan cerca de los 200 km/s. El halo debe mantener la curva alejada del centro.",
                solution: { vh: 200 },
              },
              explain: r`El ajuste necesita varias veces más masa invisible que masa visible, distribuida en un vasto halo alrededor de la galaxia. Fritz Zwicky había encontrado un desajuste similar en los cúmulos de galaxias allá por 1933. Las lentes gravitacionales y las ondas del CMB apuntan a la misma conclusión: alrededor del 85% de toda la materia es **materia oscura**, que no emite ni absorbe luz. Aún se desconoce de qué está hecho.`,
            },
            {
              type: 'numeric',
              title: "Masa que crece",
              prompt: r`Para una órbita circular, $v^2 = \frac{G M(r)}{r}$, donde $M(r)$ es la masa dentro del radio $r$. Si la velocidad orbital es la misma a 10 kpc y a 30 kpc, ¿cuántas veces más masa hay dentro de 30 kpc que dentro de 10 kpc?`,
              hint: r`Siendo $v$ igual, $M(r) = \frac{v^2 r}{G}$ crece en proporción a $r$. 30 kpc es 3 veces 10 kpc.`,
              unit: '×',
              answer: 3,
              wrong: [{ v: 1, why: r`Con $v$ constante, $M(r) = \frac{v^2 r}{G}$ crece en proporción a $r$.` }, { v: 9, why: r`$M \propto r$ (no $r^2$) cuando $v$ es constante.` }],
              explain: r`$M(r) = \frac{v^2 r}{G}$, por lo que con $v$ constante, la masa crece al ritmo del radio: 3 veces más en 30 kpc, aunque hay muy poca luz visible ahí fuera.`,
            },
            {
              type: 'numeric',
              title: "Pesando la Vía Láctea",
              prompt: r`Los vecinos del Sol orbitan a unos 220 km/s, y la curva de rotación se mantiene cerca de esa velocidad hasta los 30 kpc. Usando $M = \frac{v^2 r}{G}$ con $G = 4.3 \times 10^{-6}$ kpc·(km/s)²/M☉, ¿cuánta masa hay dentro de 30 kpc? (En unidades de masas solares $10^{11}$; 1 decimal).`,
              unit: r`$\times 10^{11}$ M☉`,
              answer: (220 ** 2 * 30) / 4.3e-6 / 1e11,
              tol: 0.1,
              wrong: [{ v: (220 * 30) / 4.3e-6 / 1e11, relTol: 0.05, why: "Cuadra la velocidad." }],
              explain: r`$\frac{220^2 \times 30}{4.3 \times 10^{-6}} \approx 3.4 \times 10^{11}$ masas solares, mientras que todas las estrellas y el gas de la Vía Láctea suman sólo alrededor de $6 \times 10^{10}$. La mayor parte de la masa de nuestra galaxia es oscura.`,
            },
            {
              type: 'mcq',
              title: "¿Qué podría ser?",
              prompt: r`¿Cuál de ellas ha sido **descartada** como la forma principal de materia oscura?`,
              choices: [
                { t: r`Gas y polvo ordinarios que simplemente son demasiado débiles para verlos`, ok: true },
                { t: r`Partículas pesadas desconocidas (como WIMP)`, why: r`Estos siguen siendo candidatos; Los experimentos los están buscando.` },
                { t: r`Partículas muy ligeras llamadas axiones.`, why: r`Los axiones siguen siendo uno de los principales candidatos.` },
              ],
              explain: r`La nucleosíntesis del Big Bang y el fondo cósmico de microondas fijan la cantidad de materia ordinaria en aproximadamente una sexta parte de toda la materia. El gas oculto también brillaría en rayos X o absorbería la luz. La mayor parte de la materia oscura debe ser algo nuevo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El grupo de balas",
              prompt: r`Dos cúmulos de galaxias chocaron hace unos 150 millones de años. Los telescopios de rayos X muestran el gas caliente (la mayor parte de la materia ordinaria) amontonado en el centro, frenado por la colisión. Las lentes gravitacionales muestran que la mayor parte de la **masa** navegó con las galaxias, muy por delante del gas. ¿Por qué es esta una evidencia tan fuerte de la materia oscura?`,
              choices: [
                { t: "La masa está separada de donde está la mayor parte de la materia ordinaria, por lo que debe ser algo más que apenas interactúa", ok: true },
                { t: "Muestra que la gravedad es más débil de lo esperado.", why: "La cuestión es dónde está la masa, no qué tan fuerte es la gravedad." },
                { t: "El gas debe estar hecho de materia oscura.", why: "El gas brilla intensamente en los rayos X: es materia ordinaria. La masa se encuentra principalmente en otros lugares." },
              ],
              explain: r`Si no hubiera materia oscura y simplemente se modificara la gravedad, la masa lente debería seguir a la materia ordinaria, principalmente el gas. En cambio, la masa pasó a través de la colisión casi sin fricción, como se esperaba de partículas que interactúan sólo a través de la gravedad (y quizás muy débilmente en caso contrario).`,
            },
          ],
          recap: [
            "Las curvas de rotación de las galaxias permanecen planas mucho más allá del disco visible.",
            "Esto implica enormes halos de materia oscura invisible.",
            "Aproximadamente el 85% de la materia del universo es oscura.",
          ],
        },
        {
          id: 'darkenergy',
          title: "Energía Oscura",
          summary: "El universo en aceleración",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Acelerando",
              body: r`La gravedad lo une todo, por lo que los astrónomos esperaban que la expansión del universo fuera **lentumbre**. En 1998, dos equipos midieron estrellas distantes en explosión (supernovas tipo Ia, que alcanzan un pico casi el mismo brillo, convirtiéndolos en "vellas estandararias"). Las supernovas distantes eran más débiles de lo esperado: más lejos de lo que permitiría un universo lento.

La expansión se está **acelerando**. Saul Perlmutter, Brian Schmidt y Adam Riess compartieron el Premio Nobel de 2011. Lo que sea que impulse la aceleración se llama **energía oscura**.`,
            },
            {
              type: 'numeric',
              title: "El presupuesto cósmico",
              prompt: r`Según las mediciones del satélite Planck, la materia ordinaria (todo lo que está formado por átomos) constituye aproximadamente el 5% del contenido energético del universo, y la materia oscura, aproximadamente el 27%. ¿Qué porcentaje es energía oscura?`,
              unit: '%',
              answer: 68,
              wrong: [{ v: 32, why: "Eso es materia (ordinario más oscuro). El resto es energía oscura: 100 − 32." }, { v: 95, why: "Eso es todo excepto materia ordinaria. Resta también la materia oscura." }],
              explain: r`$100 - 5 - 27 = 68\%$. Todo lo que hemos visto (estrellas, planetas, gas, nosotros) constituye aproximadamente el 5% del cosmos. El otro 95% es materia y energía oscuras, cuya naturaleza sigue siendo una de las mayores cuestiones abiertas de la física.`,
            },
            {
              type: 'mcq',
              title: "Una energía constante",
              prompt: r`La explicación más simple de la energía oscura es la **constante cosmológica** de Einstein: una energía fija por metro cúbico de espacio vacío. A medida que el universo se expande, ¿qué sucede con su importancia en relación con la materia?`,
              choices: [
                { t: "Crece: la materia se adelgaza a medida que el espacio se expande, pero la energía de cada metro cúbico de espacio permanece fija", ok: true },
                { t: "Se desvanece como la materia", why: "La densidad de la materia disminuye a medida que crece el volumen; una densidad de energía constante por definición no lo hace." },
                { t: "Se mantienen en la misma proporción para siempre.", why: "La densidad de la materia cae en 1/a³ mientras que la constante cosmológica permanece igual, por lo que el equilibrio cambia." },
              ],
              explain: r`La densidad de la materia cae como $\frac{1}{a^3}$, pero una constante cosmológica no se diluye en absoluto. Al principio, la materia dominó y la expansión se desaceleró; Hace unos 6 mil millones de años la energía oscura comenzó a ganar y la expansión comenzó a acelerarse.`,
            },
            {
              type: 'numeric',
              title: "El cambio",
              prompt: r`La densidad de la materia cae como $\Omega_m/a^3$, mientras que la de la energía oscura permanece en $\Omega_\Lambda$. Hoy $\Omega_m = 0.31$ y $\Omega_\Lambda = 0.69$. ¿A qué corrimiento al rojo eran iguales? (2 decimales.)`,
              lhs: r`$z =$`,
              answer: 1 / Math.pow(0.31 / 0.69, 1 / 3) - 1,
              tol: 0.01,
              wrong: [{ v: Math.pow(0.31 / 0.69, 1 / 3), tol: 0.01, why: r`Ese es el factor de escala $a$. Convertir: $z = \frac1a - 1$.` }],
              hint: r`Resuelva $\frac{0.31}{a^3} = 0.69$, luego $z = \frac1a - 1$.`,
              explain: r`$a = \left(\frac{0.31}{0.69}\right)^{1/3} \approx 0.77$, entonces $z \approx 0.31$: hace unos 3.500 millones de años. (En realidad, la expansión comenzó a acelerarse un poco antes, cerca de $z \approx 0.6$, porque la energía oscura empuja con más fuerza de lo que atrae la materia una vez que su densidad es la mitad).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Con y sin energía oscura",
              body: r`Compara la historia de expansión de nuestro universo con un universo que tiene la misma materia pero no energía oscura. El tiempo está en miles de millones de años desde el Big Bang; el punto marca "hoy" (factor de escala 1).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 3, grid: false, height: 280, axes: { xlabel: "tiempo (miles de millones de años)", ylabel: "factor de escala", xticks: 10, yticks: 1 },
                params: { ol: { min: 0, max: 0.69, step: 0.01, value: 0.69, label: "energía oscura $\\Omega_\\Lambda$", color: 'violet', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => [s('path', { d: historyPath(plot, 0.31, p.ol, 40), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 })],
                points: [{ x: (p) => (history(0.31, p.ol).today || 0) * TH, y: () => 1, color: 'coral' }],
                readout: (p) => { const H = history(0.31, p.ol); return `Edad actual de este universo: **${((H.today || 0) * TH).toFixed(1)} mil millones de años** · ${p.ol > 0.2 ? "la expansión finalmente se acelera" : "la expansión sigue ralentizándose"}`; },
              },
              after: r`Sin energía oscura, la curva se curva (siempre desacelerando) y el universo sería hoy más joven, alrededor de 11.600 millones de años, incómodamente cerca de las edades de sus estrellas más antiguas. Con $\Omega_\Lambda = 0.69$, la curva gira hacia arriba: expansión acelerada y una edad de 13.800 millones de años que se ajusta a las estrellas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La peor predicción",
              prompt: r`La teoría cuántica sugiere que el espacio vacío debería tener energía, y una estimación ingenua da una constante cosmológica aproximadamente $10^{120}$ veces mayor que el valor medido. ¿Qué nos dice eso?`,
              choices: [
                { t: "Algo profundo falta en nuestra comprensión de la energía del vacío o la gravedad.", ok: true },
                { t: "Las medidas deben estar equivocadas por un factor de $10^{120}$", why: "Varios métodos independientes (supernovas, CMB, agrupación de galaxias) coinciden en el valor medido." },
                { t: "La energía oscura está hecha de materia ordinaria.", why: "La materia ordinaria se diluye a medida que el universo se expande. La energía oscura no." },
              ],
              explain: r`Este desajuste, a veces llamado "la peor predicción de la física", es el **problema de la constante cosmológica**. Una energía del vacío tan grande habría destrozado el universo antes de que se pudieran formar galaxias. Explicar por qué el valor real es tan pequeño, pero no cero, es una de las mayores cuestiones abiertas en física.`,
            },
          ],
          recap: [
            "Supernovas distantes revelaron en 1998 que la expansión cósmica se está acelerando.",
            "La causa se llama energía oscura: alrededor del 68% de la energía del universo.",
            "Una constante cosmológica gana importancia a medida que la materia se adelgaza.",
          ],
        },
        {
          id: 'nucleosynthesis',
          title: "Los primeros tres minutos",
          summary: "De donde vino el helio",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Un horno cósmico",
              body: r`En los primeros segundos después del Big Bang, el universo estaba demasiado caliente para que los núcleos atómicos sobrevivieran. Los protones y neutrones se intercambiaban de un lado a otro. A medida que se enfrió, los neutrones (un poco más pesados) se hicieron más escasos y algunos se desintegraron. Cuando se pudieron formar los núcleos, unos minutos después, había aproximadamente **1 neutrón por cada 7 protones**.

Luego, en cuestión de minutos, casi todos los neutrones quedaron encerrados en núcleos de helio-4 (2 protones + 2 neutrones). Esta es la **nucleosíntesis del Big Bang**.`,
            },
            {
              type: 'numeric',
              title: "Predecir el helio",
              widget: {
                kind: 'figure', h: 200, label: "2 neutrones y 14 protones: 2 neutrones y 2 protones se unen en un núcleo de helio-4 y 12 protones permanecen solteros como hidrógeno", maxWidth: 520,
                draw: () => {
                  const P = (x, y) => Dw.circle([x, y], 11, { fill: 'coral', stroke: 'coral', soft: false }), N = (x, y) => Dw.circle([x, y], 11, { fill: 'blue', stroke: 'blue', soft: false });
                  const singles = [...Array(12)].map((_, i) => P(250 + (i % 6) * 44, 70 + Math.floor(i / 6) * 50));
                  return [Dw.circle([120, 95], 52, { fill: 'violet', stroke: 'violet', width: 2.5 }), P(108, 83), N(132, 83), N(108, 107), P(132, 107),
                    Dw.label(120, 172, "un helio-4", { size: 14, color: 'violet', weight: 700 }), Dw.label(120, 192, "4 partículas", { size: 13, color: 'ink-2' }),
                    ...singles, Dw.label(360, 172, "12 hidrógeno (protones individuales)", { size: 14, color: 'coral', weight: 700 }), Dw.label(360, 192, "12 partículas", { size: 13, color: 'ink-2' }),
                    Dw.label(560, 40, "protón", { size: 13, color: 'coral', anchor: 'end' }), Dw.label(560, 60, "neutrón", { size: 13, color: 'blue', anchor: 'end' })];
                },
              },
              prompt: r`Comience con 2 neutrones y 14 protones (una proporción de 1: 7). Los 2 neutrones se emparejan con 2 protones para formar un núcleo de helio-4; los 12 protones restantes permanecen como hidrógeno. ¿Qué fracción de la **masa** total es helio? (Trate a los protones y neutrones como iguales en masa).`,
              hint: r`Cuenta las partículas (pesan más o menos lo mismo): el helio tiene 4 de los 16. ¿Qué fracción es esa?`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 1 / 13, tol: 0.001, why: "Esa es la fracción de núcleos que son helio (1 de 13). En masa, el helio-4 cuenta con 4 unidades de 16." }, { v: 0.125, tol: 0.001, why: "El helio incluye los 2 neutrones y los 2 protones: 4 de las 16 partículas." }],
              explain: r`El helio contiene 4 de las 16 partículas: $\frac{4}{16} = 25\%$ en masa. Y eso es lo que miden los astrónomos en las nubes de gas más antiguas: entre un 24% y un 25% de helio. Una predicción del Big Bang confirmada por la observación, junto con las minúsculas cantidades de deuterio y litio también producidas en esos primeros minutos. (Todo lo más pesado se forjó más tarde, en estrellas).`,
            },
            {
              type: 'interactive',
              title: "Sintonizando los neutrones",
              body: r`Si cada neutrón termina en helio, la fracción de masa de helio es $Y = \dfrac{2r}{1 + r}$, donde $r$ es el número de neutrones por protón cuando se forman los núcleos. Las observaciones del gas más antiguo dan $Y \approx 0.245$. Encuentra la relación neutrón-protón que coincida.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.4, ymin: 0, ymax: 0.6, grid: false, height: 280, axes: { xlabel: "neutrones por protón", ylabel: "fracción de masa de helio", xticks: 0.1, yticks: 0.1 },
                params: { r: { min: 0, max: 0.4, step: 0.001, value: 0.2, label: '$n/p$', color: 'coral', format: (v) => (v ? `${v.toFixed(3)} (1 en ${1 / v >= 10 ? Math.round(1 / v) : (1 / v).toFixed(1)})` : '0') } },
                curves: [{ f: (x) => (2 * x) / (1 + x), color: 'violet', width: 3 }, { f: () => 0.245, color: 'teal', dash: true }],
                points: [{ x: (p) => p.r, y: (p) => (2 * p.r) / (1 + p.r), color: 'coral' }],
                readout: (p) => `fracción de masa de helio **${((2 * p.r) / (1 + p.r)).toFixed(3)}**`,
                goal: (p) => Math.abs((2 * p.r) / (1 + p.r) - 0.245) < 0.002,
                hint: "¿Dónde cruza la curva la línea discontinua?",
                solution: { r: 0.14 },
              },
              explain: r`$r \approx 0.14$, aproximadamente 1 neutrón por cada 7 protones: exactamente lo que predice la física del enfriamiento del universo temprano. Si el universo se hubiera expandido un poco más rápido o más lento, o si la diferencia de masa entre neutrones y protones fuera ligeramente diferente, la fracción de helio sería diferente, por lo que este partido pone a prueba la física un segundo después del Big Bang.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué detenerse en el helio?",
              prompt: r`La nucleosíntesis del Big Bang produjo hidrógeno, helio y una pequeña cantidad de litio, pero nada de carbono ni oxígeno. ¿Por qué no?`,
              choices: [
                { t: "No hay núcleos estables con 5 u 8 partículas sobre las que construir, y el universo se enfrió y se redujo en cuestión de minutos.", ok: true },
                { t: "El carbono aún no se había inventado", why: "Las leyes de la física eran las mismas. El problema eran los pasos necesarios para llegar allí." },
                { t: "Hacía demasiado frío para la fusión.", why: "Hacía bastante calor, pero sólo brevemente, y los escalones (masas 5 y 8) se desmoronan instantáneamente." },
              ],
              explain: r`Para superar el helio-4 es necesario agregar una partícula más (masa 5) o fusionar dos helios (masa 8), y ambos se deshacen casi instantáneamente. Las estrellas solucionan esto mucho más tarde fusionando **tres** helios en carbono, lo que requiere altas densidades sostenidas durante millones de años. Cada átomo de carbono de tu cuerpo se formó en una estrella.`,
            },
            {
              type: 'mcq',
              title: "Una escala cósmica",
              prompt: r`La cantidad de **deuterio** sobrante de los primeros minutos se utiliza para medir la densidad de la materia ordinaria. ¿Por qué?`,
              choices: [
                { t: r`La materia más densa quema más completamente el deuterio y lo convierte en helio, por lo que queda menos deuterio.`, ok: true },
                { t: r`El deuterio se produce hoy en las estrellas.`, why: r`Las estrellas destruyen el deuterio; esencialmente todo ello es primordial.` },
                { t: r`El deuterio es el elemento más abundante.`, why: r`El hidrógeno lo es. El deuterio es raro, lo que lo hace sensible.` },
              ],
              explain: r`El deuterio sobrante es muy sensible a la cantidad de protones y neutrones que había alrededor: más materia, más colisiones, menos deuterio sobreviviendo. Las mediciones en nubes de gas distantes concuerdan maravillosamente con la densidad inferida del fondo cósmico de microondas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Neutrones en descomposición",
              prompt: r`Los neutrones libres se desintegran con una vida media de unos 10 minutos. Cuando se formaron los núcleos, había aproximadamente 1 neutrón por cada 7 protones. Si los núcleos se hubieran formado 10 minutos después, la mitad de esos neutrones se habrían desintegrado primero en protones. ¿Cuántos neutrones por protón habrían entonces? (De 8 partículas, 1 neutrón y 7 protones, medio neutrón se convierte en protón. 3 decimales.)`,
              answer: 0.5 / 7.5,
              tol: 0.002,
              wrong: [{ v: 0.5 / 7, tol: 0.002, why: "Cada neutrón en descomposición también agrega un protón: 0,5 neutrones y 7,5 protones." }, { v: 1 / 7, tol: 0.002, why: "Esa es la proporción antes de las desintegraciones." }],
              explain: r`$\frac{0.5}{7.5} \approx 0.067$, dando helio $Y = \frac{2 \times 0.067}{1.067} \approx 12.5\%$ en lugar de 25%. El helio que observamos determina cuándo se formaron los núcleos y, por tanto, con qué rapidez se expandió y enfrió el universo joven.`,
            },
          ],
          recap: [
            "Los núcleos se formaron unos minutos después del Big Bang, con aproximadamente 1 neutrón por 7 protones.",
            "Casi todos los neutrones terminaron en helio-4: alrededor del 25% de la masa.",
            "La fracción de helio observada apoya firmemente el modelo del Big Bang.",
          ],
        },
      ],
    },
    {
      title: "Forma y destino",
      summary: "¿Es el espacio curvo y cómo terminará todo?",
      lessons: [
        {
          id: 'geometry',
          title: "La forma del espacio",
          summary: "Plano, cerrado o abierto",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Los triángulos dicen curvatura",
              body: r`La relatividad general permite que el espacio mismo sea curvo. En un espacio plano, los ángulos de un triángulo suman exactamente 180°. En una superficie curvada positivamente como una esfera, suman **más**; en una superficie en forma de silla de montar (curva negativa), **menos**. Medir un triángulo lo suficientemente grande te indica la forma del espacio en el que vives, sin tener que salir de él.`,
            },
            {
              type: 'interactive',
              title: "Un triángulo sobre una esfera.",
              body: r`Camine desde el Polo Norte hasta el ecuador, gire 90°, camine a lo largo del ecuador, gire y camine de regreso al polo. Cada esquina del ecuador es un ángulo recto. Ensancha el triángulo hasta que sus ángulos sumen **270°**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 400,
                params: { d: { min: 10, max: 180, step: 1, value: 45, label: "ángulo en el polo", color: 'coral', format: (v) => `${v}°` } },
                curves: [{ param: { x: (t) => Math.cos(t), y: (t) => Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'ink', width: 2 }],
                extra: ({ plot, p, s }) => {
                  const D = (p.d * Math.PI) / 180, seg = (f, n = 60) => { let front = '', back = '', prev = null; for (let i = 0; i <= n; i++) { const [x, y, z] = sphereView(f(i / n)); const c = `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; const vis = z >= 0; if (prev === null || prev !== vis) { if (vis) front += `M${c}`; else back += `M${c}`; } else if (vis) front += `L${c}`; else back += `L${c}`; prev = vis; } return [front, back]; };
                  const arcs = [seg((u) => [Math.sin((u * Math.PI) / 2), 0, Math.cos((u * Math.PI) / 2)]), seg((u) => [Math.cos(u * D), Math.sin(u * D), 0]), seg((u) => [Math.cos(D) * Math.sin(((1 - u) * Math.PI) / 2), Math.sin(D) * Math.sin(((1 - u) * Math.PI) / 2), Math.cos(((1 - u) * Math.PI) / 2)])];
                  const eq = seg((u) => [Math.cos(2 * Math.PI * u), Math.sin(2 * Math.PI * u), 0], 120);
                  return [s('path', { d: eq[1], fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }), s('path', { d: eq[0], fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.2 }), ...arcs.flatMap(([f, b]) => [s('path', { d: b, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.6 }), s('path', { d: f, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' })])];
                },
                readout: (p) => `ángulos: ${p.d}° + 90° + 90° = **${p.d + 180}°** · el triángulo cubre ${((p.d / 720) * 100).toFixed(1)}% de la esfera`,
                goal: (p) => p.d === 90,
                hint: "Dos de los ángulos ya miden 90°.",
                solution: { d: 90 },
              },
              explain: r`A 90° en el polo, los ángulos suman 270° y el triángulo cubre exactamente una octava parte de la esfera. El **exceso** sobre 180° es proporcional al área: $\text{exceso (radianes)} = \frac{\text{área}}{R^2}$. Los triángulos pequeños apenas notan la curvatura, razón por la cual la Tierra parece plana de cerca.`,
            },
            {
              type: 'numeric',
              title: "Midiendo la Tierra",
              prompt: r`En una esfera de radio $R$, el exceso de ángulo de un triángulo en radianes es igual a su área dividida por $R^2$. Nuestro triángulo tenía un exceso de 90° ($\frac{\pi}{2}$ radianes). ¿Cuál es su área en la Tierra ($R = 6{,}371$ km), en millones de km²?`,
              hint: r`Área $=$ excedente $\times R^2 = \frac{\pi}{2} \times 6371^2$ km². Dividir por un millón.`,
              unit: "millones de km²",
              answer: (Math.PI / 2) * 6371 ** 2 / 1e6,
              relTol: 0.01,
              wrong: [{ v: 90 * 6371 ** 2 / 1e6, relTol: 0.02, why: "Primero convierta el exceso a radianes: 90° = π/2." }],
              explain: r`$\frac{\pi}{2} \times 6371^2 \approx 64$ millones de km²: una octava parte de la superficie terrestre. Gauss examinó un enorme triángulo de tres picos montañosos en la década de 1820; Cuenta la leyenda que estaba comprobando si el espacio en sí es plano. Dentro de su precisión, los ángulos sumaban 180°.`,
            },
            {
              type: 'mcq',
              title: "Un triángulo a través del universo",
              prompt: r`Los cosmólogos utilizan las ondas del CMB como un triángulo gigante: la física predice su verdadero tamaño y medimos el ángulo que cubren en el cielo. Si el espacio fuera curvado positivamente (como una esfera), ¿cómo se verían los puntos en comparación con el espacio plano?`,
              choices: [
                { t: "Más grande: la curvatura positiva actúa como una lupa en distancias cósmicas", ok: true },
                { t: "Más pequeño", why: "Sería una curvatura negativa (en forma de silla de montar), que separa los caminos de luz." },
                { t: "lo mismo", why: "La curvatura cambia la forma en que los ángulos se relacionan con los tamaños en grandes distancias." },
              ],
              explain: r`En un universo cerrado, los caminos de la luz convergen, por lo que los puntos parecen más grandes (alrededor de 2° o más); en uno abierto, más pequeño. Las observaciones encuentran que el tamaño típico del punto es cercano a 1°, exactamente como lo predice el espacio plano. El espacio se mantiene estable dentro de aproximadamente el 0,4%.`,
            },
            {
              type: 'numeric',
              title: "El triángulo de un topógrafo",
              prompt: r`El triángulo de Gauss formado por tres picos montañosos abarcaba unos 3.000 km² de la superficie de la Tierra. ¿En cuánto exceden los ángulos de ese triángulo, dibujado en el suelo curvo, 180°? Utilice el exceso de $= \frac{\text{área}}{R^2}$ con $R = 6{,}371$ km y proporcionelo en segundos de arco (1 radian = 206,265 ″; 1 decimal).`,
              unit: '″',
              answer: 3000 / 6371 ** 2 * 206265,
              tol: 0.3,
              wrong: [{ v: 3000 / 6371 ** 2, relTol: 0.03, why: "Ese es el exceso en radianes. Multiplica por 206.265 para obtener segundos de arco." }],
              explain: r`$\frac{3000}{6371^2} \approx 7.4 \times 10^{-5}$ rad $\approx 15$″, aproximadamente del ancho de una moneda vista desde 300 m. Los topógrafos de la época de Gauss tuvieron que corregir exactamente esto. Para un triángulo de unos pocos metros de diámetro, el exceso es una cienmillonésima de segundo de arco: la curvatura sólo se muestra a grandes escalas, razón por la cual los cosmólogos utilizan triángulos de miles de millones de años luz de diámetro.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Plano pero finito?",
              prompt: r`Las mediciones muestran que el espacio es plano y de alta precisión. ¿Eso prueba que el universo es infinito?`,
              choices: [
                { t: "No: el espacio plano aún podría envolverse como el mundo del juego Asteroids (un toroide plano), o simplemente ser mucho más grande de lo que podemos ver.", ok: true },
                { t: "Sí: el espacio plano debe durar para siempre", why: "Un cuadrado plano con sus bordes pegados (un toro) es finito pero perfectamente plano en todas partes." },
                { t: "No, porque el espacio plano siempre es finito.", why: "El espacio plano también puede ser infinito; las medidas no pueden decir cuál." },
              ],
              explain: r`La curvatura es geometría local; si el espacio se cierra sobre sí mismo es **topología**. Los astrónomos han buscado patrones repetidos en el CMB que produciría un pequeño universo envuelto, y no encontraron ninguno, por lo que si se envuelve, es más grande que el universo observable. Quizás nunca se sepa si el universo es infinito.`,
            },
          ],
          recap: [
            "La suma de los ángulos de los triángulos revela la curvatura: más de 180° en una esfera, menos en una silla de montar.",
            "Los puntos de CMB de aproximadamente 1° a lo largo del espacio de exhibición se mantienen estables dentro del 0,4%.",
            "El espacio plano aún puede ser finito, si es envolvente.",
          ],
        },
        {
          id: 'fate',
          title: "El destino del universo",
          summary: "Crujir, congelar o algo extraño",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Un tira y afloja cósmico",
              body: r`La gravedad de la materia frena la expansión; la energía oscura lo acelera. Su equilibrio decide el futuro. Si hay suficiente materia y poca energía oscura, la expansión se detiene y se revierte en un **Big Crunch**. Con menos materia, se desacelera pero continúa para siempre. Con la energía oscura, eventualmente se acelera y las galaxias se pierden de vista unas a otras.`,
            },
            {
              type: 'interactive',
              title: "Diseñar un universo",
              body: r`Elige la cantidad de materia ($\Omega_m$) y energía oscura ($\Omega_\Lambda$), medidas como fracciones de la densidad crítica actual. La curva muestra el factor de escala a lo largo del tiempo (el punto es "hoy"). Encuentra un universo que termine en un **Big Crunch**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 3.2, grid: false, height: 300, axes: { xlabel: "tiempo (miles de millones de años)", ylabel: "factor de escala", xticks: 10, yticks: 1 },
                params: { om: { min: 0.1, max: 3, step: 0.05, value: 0.3, label: "importa $\\Omega_m$", color: 'blue', format: (v) => v.toFixed(2) }, ol: { min: 0, max: 1.5, step: 0.05, value: 0.7, label: "energía oscura $\\Omega_\\Lambda$", color: 'violet', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => { const H = history(p.om, p.ol), els = [s('path', { d: historyPath(plot, p.om, p.ol, 50), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 })]; if (H.today) els.push(s('circle', { cx: plot.X(H.today * TH), cy: plot.Y(1), r: 7, class: 'fl-coral' })); return els; },
                readout: (p) => { const H = history(p.om, p.ol); return `edad hoy: ${H.today ? (H.today * TH).toFixed(1) + " mil millones de años" : 'none'} · destino: **${H.crunch ? (H.crunchAt ? `Big Crunch después de ${(H.crunchAt * TH).toFixed(0)} mil millones de años` : "La expansión se revierte: un Big Crunch, eventualmente") : "se expande para siempre"}**`; },
                goal: (p) => history(p.om, p.ol).crunch,
                hint: "Agrega mucha materia y elimina la energía oscura.",
                solution: { om: 3, ol: 0 },
              },
              explain: r`Con mucha materia y nada de energía oscura (digamos $\Omega_m = 3$), la gravedad gana: la expansión se detiene y el universo vuelve a colapsar. Nuestro universo medido ($\Omega_m \approx 0.31$, $\Omega_\Lambda \approx 0.69$) no está ni cerca de eso: se expandirá para siempre, cada vez más rápido. (Una constante cosmológica que sea lo suficientemente grande incluso evita una crisis con mucha materia).`,
            },
            {
              type: 'numeric',
              title: "La época del Hubble",
              prompt: r`La constante de Hubble es de unos 67,7 km/s por megaparsec. Su inversa, $1/H_0$, es una escala de tiempo natural para el universo. Dado que $1/H_0 = \frac{977.8}{H_0}$ mil millones de años cuando $H_0$ está en km/s/Mpc, ¿qué es? (1 decimal).`,
              unit: "mil millones de años",
              answer: 977.8 / 67.7,
              tol: 0.06,
              wrong: [{ v: 13.8, tol: 0.05, why: "Esa es la edad real. La hora del Hubble es 977,8 ÷ 67,7." }],
              explain: r`$\frac{977.8}{67.7} \approx 14.4$ mil millones de años. Sería la era si el universo siempre se hubiera expandido al ritmo actual. La edad verdadera (13.8) es un poco menor, porque la expansión se ha desacelerado y luego se ha acelerado a lo largo de su historia, y los dos efectos casi se cancelan.`,
            },
            {
              type: 'mcq',
              title: "Un cielo más solitario",
              prompt: r`Con una expansión acelerada, las galaxias distantes retroceden cada vez más rápido. ¿Qué verán los astrónomos dentro de unos 100 mil millones de años?`,
              choices: [
                { t: "Sólo su propia galaxia fusionada: todas las demás galaxias habrán desaparecido de la vista.", ok: true },
                { t: "Más galaxias que hoy, a medida que llega luz desde más lejos", why: "La aceleración empuja a las galaxias distantes más allá de un horizonte desde el cual su luz nunca podrá llegar hasta nosotros." },
                { t: "El mismo cielo que hoy", why: "La expansión elimina constantemente de la vista las galaxias distantes." },
              ],
              explain: r`La Vía Láctea y Andrómeda se habrán fusionado, junto con el resto de nuestro Grupo Local, y todo lo demás se habrá desplazado al rojo más allá de la detección. El CMB se estirará hasta alcanzar ondas de radio indetectables. Es posible que los futuros astrónomos nunca sepan que el universo se está expandiendo: vivimos en un momento afortunado.`,
            },
            {
              type: 'numeric',
              title: "Duplicando para siempre",
              prompt: r`Si la energía oscura domina para siempre, el universo acaba expandiéndose exponencialmente con una constante de Hubble de unos 56 km/s/Mpc, lo que supone un tiempo de duplicación de $\frac{\ln 2}{H} \approx$ ¿cuántos miles de millones de años? ($1/H = 17.5$ mil millones de años.)`,
              unit: "mil millones de años",
              answer: 17.5 * Math.log(2),
              tol: 0.1,
              explain: r`$17.5 \times 0.693 \approx 12.1$ mil millones de años. Cada 12 mil millones de años, todas las grandes distancias se duplican y las galaxias distantes se deslizan más allá de nuestro horizonte cósmico una por una.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La ultima luz",
              prompt: r`Las estrellas dejarán de formarse en unos 100 billones de años cuando se acabe el gas. Después de que las últimas enanas rojas se desvanezcan, ¿cuál será una de las últimas cosas en emitir luz?`,
              choices: [
                { t: "Agujeros negros, evaporándose por la radiación de Hawking durante alrededor de $10^{67}$ años o más", ok: true },
                { t: "Nuevas estrellas se forman a partir de materia oscura", why: "La materia oscura no puede enfriarse y colapsar formando estrellas." },
                { t: "El fondo cósmico de microondas vuelve a brillar", why: "Sigue enfriándose y desvaneciéndose a medida que el espacio se expande." },
              ],
              explain: r`Mucho después de las estrellas, los agujeros negros se evaporarán lentamente, los más pequeños primero y los supermasivos al final, después de más de $10^{100}$ años. Entonces, si la energía oscura se mantiene constante, el universo se acerca a la **muerte por calor**: entropía máxima, casi vacío, frío y oscuro, expandiéndose para siempre.`,
            },
          ],
          recap: [
            "La materia desacelera la expansión; la energía oscura lo acelera.",
            "Nuestro universo se expandirá para siempre, cada vez más rápido.",
            "En un futuro lejano, otras galaxias desaparecerán de la vista y las estrellas se apagarán.",
          ],
        },
      ],
    },
  ],
};
