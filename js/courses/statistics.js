import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f1 = (v) => fix(v, 1);
const f2 = (v) => fix(v, 2);
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const median = (a) => { const b = [...a].sort((x, y) => x - y); const m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };

// deterministic pseudo-random normals for the correlation demo
function seeded(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const rng = seeded(12345);
const PAIRS = Array.from({ length: 60 }, () => {
  const u1 = rng(), u2 = rng(), u3 = rng(), u4 = rng();
  return [Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2), Math.sqrt(-2 * Math.log(u3)) * Math.cos(2 * Math.PI * u4)];
});

// distribution of the sum of k dice
function diceDist(k) {
  let d = [1];
  for (let i = 0; i < k; i++) {
    const nd = new Array(d.length + 6).fill(0);
    d.forEach((p, s) => { for (let f = 1; f <= 6; f++) nd[s + f] += p / 6; });
    d = nd;
  }
  return d;
}
const D5 = diceDist(5).slice(5);

const dotParams = (vals) => Object.fromEntries(vals.map((v, i) => [`x${i}`, { min: 0, max: 100, step: 1, value: v, slider: false }]));
const dotVals = (p, n) => Array.from({ length: n }, (_, i) => p[`x${i}`]);

// standard normal CDF via an erf approximation (Abramowitz–Stegun 7.1.26)
const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
const pdf = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);

// a bomber seen from above; hits land anywhere, but hits on the engines or cockpit bring the plane down
const PLANE_ENG = [[-3.1, 0.35], [-1.7, 0.45], [1.7, 0.45], [3.1, 0.35]];
const inPlane = (x, y) => (x * x) / 0.42 ** 2 + (y * y) / 4.2 ** 2 <= 1 || (Math.abs(x) <= 4.6 && y >= -0.5 + 0.15 * Math.abs(x) && y <= 0.9 - 0.12 * Math.abs(x)) || (Math.abs(x) <= 1.6 && y >= -3.9 && y <= -3.2);
const lethal = (x, y) => PLANE_ENG.some(([ex, ey]) => (x - ex) ** 2 + (y - ey) ** 2 <= 0.34 ** 2) || (x * x + (y - 3.3) ** 2 <= 0.42 ** 2);
const PLANE_HITS = (() => {
  let a = 424242;
  const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 70 }, () => {
    const hits = [];
    while (hits.length < 4) { const x = -4.6 + 9.2 * rnd(), y = -4.2 + 8.4 * rnd(); if (inPlane(x, y)) hits.push([x, y]); }
    return { hits, lost: hits.some(([x, y]) => lethal(x, y)) };
  });
})();

export default {
  id: 'statistics',
  subject: 'math',
  title: "Estadística",
  level: "Intermedio",
  cover: 'statistics',
  tagline: "Promedios, diferenciales, curvas de campana, percentiles, correlación y sesgo: dar sentido a los datos.",
  description: r`Los datos están en todas partes, al igual que las cifras engañosas. Aprenda en qué "promedio" confiar, mida la dispersión, vea cómo emergen las curvas de campana de la aleatoriedad, comprenda los márgenes de error, evite las trampas clásicas de la correlación y la paradoja de Simpson, coloque valores con puntuaciones z y diagramas de caja, y detecte muestras sesgadas.`,
  prereq: "Probabilidad",
  chapters: [
    {
      title: "Describir datos",
      summary: "Centros y diferenciales.",
      lessons: [
        {
          id: 'averages',
          title: "¿Qué promedio?",
          summary: "Media, mediana y valores atípicos",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Arrastra los datos",
              body: r`Arrastra los puntos. Mira el {blue:mean} y el {coral:median}. Intenta arrastrar un punto hacia la derecha.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 105, ymin: -0.5, ymax: 2, grid: false, height: 200, axes: { xticks: 10, yticks: 100 },
                params: dotParams([22, 35, 41, 47, 52, 60, 68]),
                points: Array.from({ length: 7 }, (_, i) => ({ x: (p) => p[`x${i}`], y: () => 0.6, drag: { x: `x${i}` }, color: 'ink', r: 9 })),
                extra: ({ plot, p, s }) => {
                  const v = dotVals(p, 7), m = mean(v), md = median(v);
                  return [
                    s('line', { x1: plot.X(m), x2: plot.X(m), y1: plot.Y(1.7), y2: plot.Y(-0.1), stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(md), x2: plot.X(md), y1: plot.Y(1.7), y2: plot.Y(-0.1), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
                    s('text', { x: plot.X(m), y: plot.Y(1.8), 'text-anchor': 'middle', class: 'lbl fl-blue', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "media" }),
                    s('text', { x: plot.X(md), y: plot.Y(1.35), 'text-anchor': 'middle', class: 'lbl fl-coral', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "mediana" }),
                  ];
                },
                readout: (p) => { const v = dotVals(p, 7); return r`media $= ${f1(mean(v))}$, $\quad$ mediana $= ${f1(median(v))}$`; },
              },
              after: r`Un punto extremo arrastra al media mucho, pero el mediana solo se mueve si el punto cruza el medio. Utilice el mediana para datos sesgados, como ingresos o precios de la vivienda.`,
            },
            {
              type: 'mcq',
              title: "Salario promedio",
              body: r`Una pequeña empresa tiene 9 empleados que ganan \$40.000 cada uno y un director ejecutivo que gana \$1.000.000.`,
              prompt: "¿Qué número describe mejor un salario típico en esta empresa?",
              choices: [
                { t: r`El mediana: \$40.000`, ok: true },
                { t: r`El media: \$136.000`, why: "El media asciende gracias a un salario enorme. Nueve de cada diez personas ganan mucho menos." },
                { t: "Lo describen igual de bien", why: "Un valor extremo (un valor atípico) aleja al media de lo que es típico." },
              ],
              explain: r`El **media** es $\frac{9 \times 40{,}000 + 1{,}000{,}000}{10} = \$136{,}000$, pero nadie excepto el CEO gana ni cerca de eso. El **mediana** (el valor medio cuando se ordena) es \$40,000. Las medianas resisten los valores atípicos.`,
            },
            {
              type: 'numeric',
              title: "Encuentra la mediana",
              prompt: r`¿Qué es el mediana del $7, 2, 9, 4, 12, 5$?`,
              answer: 6,
              wrong: [{ v: 4, why: r`Ordenar primero: $2, 4, 5, 7, 9, 12$. Con un conteo par, promedie los dos del medio.` }, { v: 6.5, why: r`Ese es el media. El mediana está en el medio de la lista ordenada: $\frac{5 + 7}{2}$.` }],
              explain: r`Ordenado: $2, 4, 5, 7, 9, 12$. Con un número par de valores, el mediana es la media de los dos del medio: $\frac{5 + 7}{2} = 6$.`,
            },
            {
              type: 'numeric',
              title: "El número que falta",
              prompt: r`Cinco números tienen un media de 8. Cuatro de ellos son 6, 7, 9 y 10. ¿Cuál es el quinto?`,
              answer: 8,
              wrong: [{ v: 9, why: r`El total debe ser $5 \times 8 = 40$; los cuatro números conocidos ya suman 32.` }],
              explain: r`Los cinco números deben sumar $5 \times 8 = 40$. Los cuatro conocidos suman 32, por lo que el quinto es 8. Pensar en **totales** es la forma más rápida de resolver los problemas de media.`,
            },
            {
              type: 'numeric',
              title: "La moda",
              prompt: r`El **moda** es el valor más común. ¿Qué es el moda del $2, 3, 3, 5, 7, 7, 7, 9$?`,
              answer: 7,
              explain: r`El 7 aparece tres veces, más que cualquier otro valor. El moda es el único promedio que funciona para categorías, como la talla de zapato más popular o el color favorito.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Elevar el promedio",
              prompt: "Los puntajes de sus primeros cuatro exámenes promedian 80. ¿Qué necesita en el quinto examen para elevar su promedio a 84?",
              answer: 100,
              wrong: [{ v: 84, why: r`Necesitas un total de $5 \times 84 = 420$ y hasta ahora tienes $4 \times 80 = 320$.` }, { v: 88, why: r`El total debe ser 420. Su total actual es 320.` }],
              explain: r`Necesitas un total de $5 \times 84 = 420$. Tienes $4 \times 80 = 320$, entonces necesitas $420 - 320 = 100$. Las medias se refieren a totales.`,
            },
          ],
          recap: [
            "media = total ÷ recuento. mediana = el valor medio cuando se ordena.",
            "Los valores atípicos arrastran al media pero apenas mueven al mediana.",
            "Para datos sesgados (ingresos, precios de la vivienda), el mediana suele ser el resumen más honesto.",
          ],
        },
        {
          id: 'spread',
          title: "Dispersión",
          summary: "Desviación estándar",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Mismo promedio, historia diferente",
              body: r`Dos ciudades tienen una media de 15 °C al año. La ciudad A oscila entre 12 °C y 18 °C. La ciudad B oscila entre −10 °C y 40 °C.`,
              prompt: "¿Qué no te dice el promedio?",
              cols: 2,
              choices: [
                { t: "¿Qué tan dispersos están los valores?", ok: true },
                { t: "La temperatura típica", why: "Ambos tienen el mismo valor típico (promedio). Se diferencian en cuánto varían." },
              ],
              explain: r`Un centro (media o mediana) es sólo la mitad de la imagen. También necesita una medida de **difusión**: qué tan lejos suelen estar los valores del centro.`,
            },
            {
              type: 'explain',
              title: "Desviación estándar",
              body: r`La **desviación estándar** $\sigma$ mide la distancia típica desde el media:
1. Encuentra la distancia de cada valor desde el media.
2. Cuadra las distancias (esto elimina los signos) y promedialas. Esa es la **variación**.
3. Saca la raíz cuadrada para volver a las unidades originales.
$$\sigma = \sqrt{\frac{1}{n}\sum (x_i - \bar x)^2}$$
Arrastra los puntos y mira $\sigma$.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 105, ymin: -0.5, ymax: 2, grid: false, height: 200, axes: { xticks: 10, yticks: 100 },
                params: dotParams([40, 45, 50, 50, 55, 60]),
                points: Array.from({ length: 6 }, (_, i) => ({ x: (p) => p[`x${i}`], y: () => 0.6, drag: { x: `x${i}` }, color: 'ink', r: 9 })),
                extra: ({ plot, p, s }) => {
                  const v = dotVals(p, 6), m = mean(v), sg = sd(v);
                  return [
                    s('rect', { x: plot.X(m - sg), y: plot.Y(1.6), width: plot.X(m + sg) - plot.X(m - sg), height: plot.Y(0) - plot.Y(1.6), class: 'fl-violet', opacity: 0.15 }),
                    s('line', { x1: plot.X(m), x2: plot.X(m), y1: plot.Y(1.7), y2: plot.Y(-0.1), stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('text', { x: plot.X(m), y: plot.Y(1.8), 'text-anchor': 'middle', class: 'lbl fl-violet', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "media ± σ" }),
                  ];
                },
                readout: (p) => { const v = dotVals(p, 6); return r`media $= ${f1(mean(v))}$, $\quad \sigma = ${f1(sd(v))}$`; },
              },
            },
            {
              type: 'numeric',
              title: "Calcular σ",
              prompt: r`¿Cuál es la desviación estándar de $2, 4, 4, 4, 5, 5, 7, 9$? (Su media es 5.)`,
              answer: 2,
              wrong: [{ v: 4, why: r`Esa es la variación. Saca la raíz cuadrada.` }, { v: 1.5, why: r`Distancias al cuadrado: $9, 1, 1, 1, 0, 0, 4, 16$, con un total de 32. Promedio: 4. Raíz cuadrada: 2.` }],
              explain: r`Distancias desde 5: $-3, -1, -1, -1, 0, 0, 2, 4$. Al cuadrado: $9, 1, 1, 1, 0, 0, 4, 16$, con un total de 32. Varianza $= 32/8 = 4$, entonces $\sigma = 2$.`,
            },
            {
              type: 'numeric',
              title: "Escalando los datos",
              prompt: r`Un conjunto de datos tiene una desviación estándar de 2. Cada valor se multiplica por 3. ¿Cuál es la nueva desviación estándar?`,
              answer: 6,
              wrong: [{ v: 18, why: r`Multiplicar por 3 triplica cada distancia desde el media, por lo que σ se triplica (es la varianza que se multiplica por nueve).` }, { v: 2, why: r`Multiplicar (a diferencia de sumar una constante) cambia la dispersión.` }],
              explain: r`Multiplicar cada valor por 3 extiende todas las distancias desde el media por 3, por lo que $\sigma$ se convierte en $3 \times 2 = 6$ (y la varianza se convierte en $9 \times 4 = 36$). La conversión de unidades, como metros a centímetros, escala $\sigma$ de la misma manera.`,
            },
            {
              type: 'numeric',
              title: "Una puntuación z",
              prompt: r`Una prueba tiene media 70 y desviación estándar 10. ¿Cuántas desviaciones estándar por encima de media es una puntuación de 85?`,
              answer: 1.5,
              tol: 0.001,
              explain: r`$\frac{85 - 70}{10} = 1.5$. Medir en desviaciones estándar (una **puntuación z**) le permite comparar resultados de pruebas con diferentes escalas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Agregar una constante",
              prompt: "Cada estudiante obtiene 5 puntos extra en un examen. ¿Qué pasa con el media y la desviación estándar?",
              choices: [
                { t: "El media sube 5. σ se mantiene igual", ok: true },
                { t: "Ambos suben 5", why: "Cambiar cada valor en la misma cantidad no cambia su distribución." },
                { t: "Ninguno cambia", why: "El media sube con cada puntuación." },
              ],
              explain: r`Agregar una constante desliza todo el conjunto de datos sin cambiar los espacios entre valores. El media se mueve, el diferencial no. (Multiplicar cada valor por 2 duplicaría ambos).`,
            },
          ],
          recap: [
            "La extensión importa tanto como el centro.",
            r`Desviación estándar $\sigma$ = raíz cuadrada de la distancia al cuadrado promedio desde media.`,
            "Cambiar todos los valores mueve el media pero no σ. Escalar todos los valores escala ambos.",
          ],
        },
      ],
    },
    {
      title: "Distribuciones y muestras",
      summary: "Curvas de campana y márgenes de error.",
      lessons: [
        {
          id: 'normal',
          title: "La curva de campana",
          summary: "Distribuciones normales",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Sumar dados",
              body: r`Tira **cinco** dados y agrégalos. Haga esto muchas veces y observe la forma de los resultados.`,
              widget: {
                kind: 'sampler', outcomes: D5.map((_, i) => String(i + 5)), probs: D5,
                trial: () => { let t = 0; for (let i = 0; i < 5; i++) t += Math.floor(Math.random() * 6); return t; },
                batches: [1, 10, 100, 1000], oneLabel: "Rollo 5", color: 'violet', ymax: 0.12, height: 220,
              },
              after: r`Aparece una curva **en forma de campana**, aunque cada dado es completamente plano (todas las caras tienen la misma probabilidad). La suma de muchos efectos aleatorios tiende a producir esta **distribución normal**. Ése es el **teorema del límite central**, y es la razón por la que las curvas de campana están en todas partes: alturas, errores de medición, puntuaciones de exámenes.`,
            },
            {
              type: 'explain',
              title: "La regla 68–95–99,7",
              body: r`Para una distribución normal con media $\mu$ y desviación estándar $\sigma$:
- alrededor del **68%** de los valores se encuentran dentro del $1\sigma$ del media,
- aproximadamente **95%** dentro de $2\sigma$,
- aproximadamente **99,7%** dentro de $3\sigma$.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 4, ymin: 0, ymax: 0.45, grid: 1, gridY: 0.1, height: 260, axes: { xlabel: "σ de media", ylabel: '', yticks: 10 },
                params: { k: { min: 1, max: 3, step: 1, value: 2, label: "dentro", color: 'violet', format: (v) => `${v}σ` } },
                curves: [{ f: (x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), color: 'violet' }],
                extra: ({ plot, p, s }) => {
                  const pts = [];
                  for (let i = 0; i <= 80; i++) { const x = -p.k + (2 * p.k * i) / 80; pts.push([x, Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)]); }
                  return [s('path', { d: `M${plot.X(-p.k)} ${plot.Y(0)} ` + pts.map(([x, y]) => `L${plot.X(x)} ${plot.Y(y)}`).join(' ') + ` L${plot.X(p.k)} ${plot.Y(0)} Z`, class: 'fl-violet', opacity: 0.25 })];
                },
                readout: (p) => r`dentro de $${p.k}\sigma$: aproximadamente $${{ 1: '68.3', 2: '95.4', 3: '99.7' }[p.k]}\%$`,
              },
            },
            {
              type: 'numeric',
              title: "Alturas",
              prompt: "Las alturas de los adultos en una población son aproximadamente normales, con media 170 cm y σ = 7 cm. ¿Aproximadamente qué porcentaje de adultos miden entre 163 cm y 177 cm?",
              unit: '%',
              answer: 68,
              tol: 1,
              wrong: [{ v: 95, why: r`163 a 177 es $170 \pm 7$: solo un $\sigma$ a cada lado.` }, { v: 50, why: r`Ese rango es $\pm 1\sigma$, que tiene alrededor del 68%.` }],
              explain: r`$163$ a $177$ es $170 \pm 7 = \mu \pm 1\sigma$, es decir, alrededor del 68%.`,
            },
            {
              type: 'numeric',
              title: "Puntajes muy altos",
              prompt: r`Las puntuaciones de CI están diseñadas para seguir una distribución normal con media 100 y desviación estándar 15. Utilizando la regla 68–95–99,7, ¿qué porcentaje aproximado de personas obtienen una puntuación **por encima de 130**?`,
              unit: '%',
              answer: 2.5,
              tol: 0.1,
              wrong: [{ v: 5, why: r`Son ambas colas juntas. Sólo la mitad de ellos superan los 130.` }, { v: 16, why: r`Esa es la fracción por encima de 1σ (115).` }],
              explain: r`130 está 2 desviaciones estándar por encima del media. Alrededor del 95% de las personas se encuentran dentro de 2σ, por lo que el 5% se encuentra fuera, dividido en partes iguales: aproximadamente **2,5%** por encima de 130 (y 2,5% por debajo de 70).`,
            },
            {
              type: 'numeric',
              title: "Una desviación estándar hacia arriba",
              prompt: r`Las puntuaciones de CI están diseñadas para tener media 100 y una desviación estándar de 15. ¿Aproximadamente el 16% de las personas obtienen una puntuación por encima de qué valor?`,
              answer: 115,
              explain: r`El 68% se encuentra dentro de una desviación estándar, por lo que el 16% se encuentra por encima de $100 + 15 = 115$ (y el 16% por debajo de 85). Alrededor del 2,5% obtiene una puntuación superior a 130.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una gama desequilibrada",
              widget: {
                kind: 'figure', h: 248, label: "Curva normal de alturas, con 156 cm y 177 cm marcados", maxWidth: 500,
                draw: () => {
                  const X = (h) => 300 + (h - 170) * 16, Y = (h) => 190 - 150 * Math.exp(-0.5 * ((h - 170) / 7) ** 2);
                  const pts = [...Array(121)].map((_, i) => { const h = 140 + i / 2; return [X(h), Y(h)]; }), band = pts.filter(([x]) => x >= X(156) && x <= X(177));
                  return [Dw.poly([[X(156), 190], ...band, [X(177), 190]], { fill: 'teal', stroke: null }), Dw.curve(pts, { color: 'ink', width: 2.5 }), Dw.seg([60, 190], [540, 190], { width: 2 }),
                    ...[156, 163, 170, 177, 184].map((h) => [Dw.seg([X(h), 190], [X(h), 196], { width: 2 }), Dw.label(X(h), 214, String(h), { size: 12, color: [156, 177].includes(h) ? 'teal' : 'ink-2' })]).flat(),
                    Dw.label(X(156), 232, 'μ − 2σ', { size: 12, color: 'ink-2', weight: 600 }), Dw.label(X(170), 232, 'μ', { size: 12, color: 'ink-2', weight: 600 }), Dw.label(X(177), 232, 'μ + σ', { size: 12, color: 'ink-2', weight: 600 }),
                    Dw.label(X(168), 150, '?', { size: 20, color: 'teal' })];
                },
              },
              prompt: "Volver a la altura adulta (media 170 cm, σ = 7 cm). ¿Aproximadamente qué porcentaje de adultos miden entre 156 cm y 177 cm?",
              hint: "Divide el rango en el media. Desde μ − 2σ hasta μ es la mitad del 95%; desde μ hasta μ + σ es la mitad del 68%.",
              unit: '%',
              answer: 81.5,
              tol: 0.6,
              wrong: [{ v: 68, why: r`156 es $2\sigma$ debajo del media, no $1\sigma$: divida el rango en el media y haga cada lado por separado.` }, { v: 95, why: r`177 es sólo $1\sigma$ por encima del media.` }],
              explain: r`$156 = \mu - 2\sigma$ y $177 = \mu + 1\sigma$. Por simetría, la mitad del 95% se encuentra entre $\mu - 2\sigma$ y $\mu$: 47,5%. La mitad del 68% se encuentra entre $\mu$ y $\mu + \sigma$: 34%. En conjunto, alrededor del **81,5%**. Dividir en el media de esta manera maneja cualquier rango creado a partir de números enteros de $\sigma$.`,
            },
          ],
          recap: [
            "Las sumas de muchos efectos aleatorios tienden a formar una curva de campana (el teorema del límite central).",
            "68–95–99,7: la proporción de valores dentro de 1, 2 y 3 desviaciones estándar del media.",
            "Utiliza la simetría para preguntas unilaterales: divida la parte exterior entre las dos colas.",
          ],
        },
        {
          id: 'sampling',
          title: "Encuestas y márgenes de error",
          summary: "¿Qué tan grande es la muestra?",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Margen de error",
              body: r`Para una encuesta de personas aleatorias $n$, el **margen de error** del 95% sobre un porcentaje es aproximadamente
$$\pm \frac{1}{\sqrt{n}}$$
(como fracción). Debido a la raíz cuadrada, para reducir a la mitad el margen de error se necesita **cuatro veces** la muestra.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4000, ymin: 0, ymax: 0.12, grid: 500, gridY: 0.02, height: 260, axes: { xlabel: "tamaño de muestra sustantivo, masculino—", ylabel: "margen", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { n: { min: 100, max: 4000, step: 100, value: 1000, label: '$n$', color: 'teal', format: (v) => `${v}` } },
                curves: [{ f: (x) => 1 / Math.sqrt(x), color: 'teal', from: () => 70 }],
                points: [{ x: (p) => p.n, y: (p) => 1 / Math.sqrt(p.n), color: 'teal' }],
                readout: (p) => r`$n = ${p.n}$: margen de error puntos $\approx \pm ${f1(100 / Math.sqrt(p.n))}$`,
              },
            },
            {
              type: 'mcq',
              title: "Preguntando algunos",
              prompt: "Una encuesta pregunta a 1.000 votantes elegidos al azar entre 50 millones. ¿Puede eso decirnos algo fiable sobre los 50 millones?",
              choices: [
                { t: "Sí, dentro de unos pocos puntos porcentuales, si la muestra es verdaderamente aleatoria", ok: true },
                { t: "No: 1000 es una pequeña fracción de 50 millones", why: "Sorprendentemente, el tamaño de la población apenas importa. Lo que cuenta es el tamaño de la muestra y si es aleatoria." },
                { t: "Sólo si le preguntan al menos a 1 millón de personas", why: "Un 1000 aleatorio ya tiene una precisión de aproximadamente ±3 puntos." },
              ],
              explain: r`Una muestra aleatoria de 1.000 determina el porcentaje real dentro de unos ±3 puntos, el 95% de las veces, ya sea que la población sea de 50.000 o 50 millones. Como probar una sopa: una cucharada te dice toda la olla, **si está bien revuelta**.`,
            },
            {
              type: 'numeric',
              title: "Muestra de 400",
              prompt: "¿Cuál es aproximadamente el margen de error (en puntos porcentuales) para una muestra aleatoria de 400 personas?",
              unit: "puntos",
              answer: 5,
              tol: 0.2,
              wrong: [{ v: 2.5, why: r`$\frac{1}{\sqrt{400}} = \frac{1}{20} = 5\%$.` }, { v: 0.25, why: "Eso usa 1/400. El margen es 1/√400 = 1/20." }],
              explain: r`$\frac{1}{\sqrt{400}} = \frac{1}{20} = 0.05$, aproximadamente ±5 puntos porcentuales.`,
            },
            {
              type: 'numeric',
              title: "Una encuesta más grande",
              prompt: r`Para una encuesta de personas $n$, el margen de error del 95% es aproximadamente $\frac{1}{\sqrt n}$. ¿Cuánto es para una encuesta de 1.600 personas, en puntos porcentuales?`,
              unit: '%',
              answer: 2.5,
              tol: 0.05,
              wrong: [{ v: 1.25, tol: 0.01, why: r`$\sqrt{1600} = 40$, entonces $\frac{1}{40} = 0.025 = 2.5\%$.` }],
              explain: r`$\frac{1}{\sqrt{1600}} = \frac{1}{40} = 2.5\%$. Cuadruplicar la muestra de 400 a 1.600 sólo reduce a la mitad el margen de error, del 5% al ​​2,5%: la precisión es cara.`,
            },
            {
              type: 'numeric',
              title: "Más o menos uno por ciento",
              prompt: r`El margen de error de una encuesta es aproximadamente $\frac{1}{\sqrt n}$. ¿Aproximadamente cuántas personas deben ser encuestadas para un margen de ±1%?`,
              answer: 10000,
              explain: r`$\frac{1}{\sqrt n} = 0.01$ da $n = 10{,}000$. Para reducir a la mitad el margen de error siempre se necesita cuatro veces la muestra, razón por la cual la mayoría de las encuestas se conforman con alrededor de ±3% (alrededor de 1.000 personas).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El famoso fracaso",
              body: r`En 1936, el *Literary Digest* encuestó a 2,4 millones de lectores, propietarios de automóviles y usuarios de teléfonos, y predijo una victoria aplastante para Alf Landon. Una encuesta mucho más pequeña y cuidadosa realizada por George Gallup predijo correctamente que Franklin Roosevelt ganaría.`,
              prompt: "¿Por qué fracasó la gigantesca encuesta?",
              choices: [
                { t: "Su muestra estaba sesgada: en 1936, los propietarios de automóviles y teléfonos eran más ricos que los votantes promedio", ok: true },
                { t: "no era lo suficientemente grande", why: "2,4 millones es enorme. El tamaño no puede arreglar una muestra sesgada." },
                { t: "El muestreo aleatorio no funciona para las elecciones", why: "Las muestras aleatorias funcionan bien. Éste no fue aleatorio." },
              ],
              explain: r`Una muestra grande **sesgada** es peor que una pequeña aleatoria. La fórmula del margen de error sólo cubre el azar, no el sesgo sistemático. Roosevelt ganó de manera aplastante y Gallup se hizo famosa.`,
            },
          ],
          recap: [
            "Una muestra aleatoria puede describir una población enorme. El tamaño de la población apenas importa.",
            r`El margen de error es aproximadamente $\pm 1/\sqrt{n}$. Para reducirlo a la mitad, cuadriplica la muestra.`,
            "El sesgo supera al tamaño: una muestra grande no aleatoria puede estar muy equivocada.",
          ],
        },
      ],
    },
    {
      title: "Relaciones",
      summary: "Correlación, causalidad y paradojas.",
      lessons: [
        {
          id: 'correlation',
          title: "Correlación",
          summary: "No causalidad",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Diagramas de dispersión",
              body: r`Cada punto es una persona, con dos medidas. El **coeficiente de correlación** $r$, entre $-1$ y $1$, mide qué tan cerca los puntos siguen una línea recta. Deslízalo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.2, xmax: 3.2, ymin: -3.2, ymax: 3.2, grid: 1, axes: false, maxWidth: 440,
                params: { rr: { min: -1, max: 1, step: 0.1, value: 0.7, label: '$r$', color: 'blue', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => PAIRS.map(([a, b]) => {
                  const y = p.rr * a + Math.sqrt(Math.max(0, 1 - p.rr * p.rr)) * b;
                  return s('circle', { cx: plot.X(Math.max(-3, Math.min(3, a))), cy: plot.Y(Math.max(-3, Math.min(3, y))), r: 5, class: 'fl-blue', opacity: 0.7 });
                }),
                readout: (p) => (Math.abs(p.rr) < 0.15 ? r`$r \approx 0$: sin relación lineal` : p.rr > 0 ? r`$r = ${p.rr.toFixed(1)}$: a medida que uno sube, el otro tiende a subir` : r`$r = ${p.rr.toFixed(1)}$: cuando uno sube, el otro tiende a bajar`),
              },
            },
            {
              type: 'mcq',
              title: "Helado y ahogamiento",
              body: r`En muchos lugares, las ventas de helado y las muertes por ahogamiento están correlacionadas positivamente: los meses con más ventas de helado tienen más ahogamientos.`,
              prompt: "¿Cuál es la mejor explicación?",
              choices: [
                { t: "Un tercer factor, el clima cálido, impulsa a ambos", ok: true },
                { t: "Comer helado hace que la gente se ahogue", why: "No existe ningún mecanismo plausible. Busca algo que cause ambas cosas." },
                { t: "Los ahogamientos hacen que la gente compre helado", why: "La dirección no tiene sentido. Un tercer factor oculto está en juego." },
              ],
              explain: r`El clima cálido trae consigo más helado **y** más natación. Esa es una **variable de confusión**. La correlación te dice que dos cosas van juntas. No te dice por qué.`,
            },
            {
              type: 'mcq',
              title: "Que medidas",
              prompt: r`Los puntos de datos se encuentran exactamente en la curva $y = x^2$, para $x$ de $-3$ a $3$. ¿Cuál es su coeficiente de correlación $r$?`,
              choices: [
                { t: "Acerca de 0", ok: true },
                { t: "Cerca de 1", why: r`$r$ mide relaciones **en línea recta**. Aquí $y$ se eleva por ambos lados, por lo que una línea recta encaja terriblemente.` },
                { t: "Cerca de −1", why: "La mitad izquierda baja y la mitad derecha sube. En general, no hay una tendencia lineal." },
              ],
              explain: r`La relación es perfecta, aún $r \approx 0$, porque $r$ solo detecta patrones **lineales**. Traza siempre tus datos antes de confiar en un único número de resumen.`,
            },
            {
              type: 'mcq',
              title: "Una correlación negativa",
              prompt: r`En muchos automóviles, el tamaño del motor y el consumo de combustible (km por litro) tienen una correlación de $r = -0.8$. ¿Qué significa ese media?`,
              choices: [
                { t: r`Los motores más grandes tienden bastante a recorrer menos kilómetros por litro`, ok: true },
                { t: r`Los motores más grandes siempre recorren exactamente 0,8 km menos por litro`, why: r`$r$ mide qué tan estrechamente se agrupan los puntos alrededor de una línea, no la pendiente de la línea.` },
                { t: r`Casi no hay relación`, why: r`$|r| = 0.8$ es una relación sólida. El signo menos indica su dirección.` },
              ],
              explain: r`El signo da la dirección (negativo: uno sube mientras el otro baja) y el tamaño, entre 0 y 1, da la fuerza del patrón **lineal**. $r$ no dice nada sobre la pendiente ni nada sobre la causa.`,
            },
            {
              type: 'numeric',
              title: "Varianza explicada",
              prompt: r`Dos variables tienen correlación $r = 0.7$. La fracción de la variación de uno que se "explica" por una relación rectilínea con el otro es $r^2$. ¿Qué porcentaje es ese?`,
              unit: '%',
              answer: 49,
              tol: 0.5,
              explain: r`$0.7^2 = 0.49$: 49%. Una correlación que suena fuerte todavía deja la mitad de la variación sin explicar, y $r = 0.3$ explica sólo el 9%.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cómo mostrar la causalidad",
              prompt: "¿Cuál es la forma más fiable de demostrar que un nuevo medicamento realmente provoca la recuperación?",
              choices: [
                { t: "Un ensayo controlado aleatorio: asignar aleatoriamente a los pacientes para que reciban el medicamento o un placebo", ok: true },
                { t: "Descubrir que las personas que lo toman se recuperan con más frecuencia", why: "Las personas que deciden tomarlo pueden diferir en otros aspectos, como ser más saludables o más ricos." },
                { t: "Pregúntele a los médicos si funciona.", why: "La opinión de los expertos es útil, pero no sustituye a la evidencia controlada." },
              ],
              explain: r`La asignación aleatoria equilibra todos los demás factores (conocidos **y** desconocidos) entre los dos grupos. Por lo tanto, cualquier diferencia en los resultados puede atribuirse al medicamento. Por eso los ensayos aleatorios son el estándar de oro.`,
            },
          ],
          recap: [
            r`La correlación $r$ (de $-1$ a $1$) mide qué tan bien los datos se ajustan a una línea recta.`,
            "La correlación no es causalidad: tenga cuidado con las variables de confusión.",
            "Los experimentos aleatorios pueden establecer la causalidad.",
          ],
        },
        {
          id: 'simpson',
          title: "La paradoja de Simpson",
          summary: "Cuando los totales mienten",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              kicker: "Un verdadero estudio",
              title: "Cálculos renales",
              body: r`Un estudio médico de 1986 comparó dos tratamientos para los cálculos renales:

| | Tratamiento A | Tratamiento B |
|---|---|---|
| piedras pequeñas | 81 / 87 (93%) | 234 / 270 (87%) |
| piedras grandes | 192 / 263 (73%) | 55 / 80 (69%) |
| **Todos los pacientes** | 273 / 350 (78%) | 289 / 350 (83%) |

Mira atentamente cada fila.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál es mejor?",
              prompt: "El tratamiento A es mejor para cálculos pequeños Y mejor para cálculos grandes. Pero B luce mejor en general. ¿Qué tratamiento es realmente mejor?",
              choices: [
                { t: "Tratamiento A", ok: true },
                { t: "Tratamiento B: las cifras generales lo dicen", why: "La comparación general es engañosa, porque los dos tratamientos se administraron a combinaciones de pacientes muy diferentes." },
                { t: "son lo mismo", why: "A gana en ambos grupos." },
              ],
              explain: r`A es mejor para cada tipo de paciente. Los números generales cambian porque A recibió principalmente cálculos **grandes**, los casos más difíciles (263 de sus 350 pacientes), mientras que B recibió principalmente cálculos pequeños **fáciles** (270 de 350). Agrupar a todos juntos oculta eso.`,
            },
            {
              type: 'explain',
              title: "La paradoja de Simpson",
              body: r`Una tendencia que aparece en cada grupo puede **revertir** cuando los grupos se combinan, si los grupos tienen tamaños y tasas de referencia muy diferentes. Esto se llama **la paradoja de Simpson**.

La cura es preguntar: *¿qué más difiere entre los grupos que se comparan?* En este caso, el tamaño del cálculo afectó tanto a la elección del tratamiento como a las posibilidades de éxito: una variable de confusión, nuevamente.`,
            },
            {
              type: 'mcq',
              title: 'Berkeley, 1973',
              prompt: r`En 1973, UC Berkeley admitió un porcentaje menor de mujeres solicitantes que de hombres en general, pero dentro de la mayoría de los departamentos individuales, las mujeres fueron admitidas en una tasa igual o mayor. ¿Cómo pueden ser ambas cosas ciertas?`,
              choices: [
                { t: r`Las mujeres postularon más a departamentos competitivos con bajas tasas de admisión para todos`, ok: true },
                { t: r`Las cifras deben contener algún error.`, why: r`Ambas tienen razón: es un ejemplo clásico de la paradoja de Simpson.` },
                { t: r`Los departamentos favorecían a los hombres mientras que la universidad favorecía a las mujeres.`, why: r`Dentro de los departamentos las tasas para las mujeres fueron similares o superiores. La brecha general provino del lugar donde la gente presentó su solicitud.` },
              ],
              explain: r`Las tarifas generales combinan departamentos con tasas de aceptación muy diferentes. Debido a que las mujeres postularon más a departamentos a los que era difícil ingresar para todos, su tasa general fue más baja a pesar de que ningún departamento las admitió con una tasa más baja. La variable que está al acecho es **departamento**.`,
            },
            {
              type: 'interactive',
              title: "Haz que suceda la reversión",
              body: r`El tratamiento A tiene éxito el 93% de las veces en los cálculos renales pequeños y el 73% en los grandes; tratamiento B 87% y 69%. A es mejor para **ambos** tipos. Los pacientes de B son 25% casos de cálculos grandes. Aumente la proporción de casos difíciles (piedras grandes) dados A y encuentre la proporción **más pequeña** en la que la tasa de éxito general de A cae por debajo de la de B.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0.6, ymax: 1, grid: false, axes: { ylabel: "tasa de éxito general", yticks: 0.1, xticks: 20, yfmt: (v) => `${Math.round(v * 100)}%` }, maxWidth: 440, height: 280,
                params: { sA: { min: 0, max: 1, step: 0.01, value: 0.3, label: "Una porción de piedras grandes", color: 'coral', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => { const A = 0.93 * (1 - p.sA) + 0.73 * p.sA, B = 0.87 * 0.75 + 0.69 * 0.25; return [[A, 2, 'coral', 'A'], [B, 6, 'blue', 'B']].flatMap(([v, x, c, t]) => [s('rect', { x: plot.X(x), y: plot.Y(v), width: plot.X(2) - plot.X(0), height: plot.Y(0.6) - plot.Y(v), rx: 4, class: `fl-${c}` }), s('text', { x: plot.X(x + 1), y: plot.Y(v) - 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: `${t}: ${(100 * v).toFixed(1)}%` })]); },
                readout: (p) => { const A = 0.93 * (1 - p.sA) + 0.73 * p.sA, B = 0.825; return `A general **${(100 * A).toFixed(1)}%** · B general **${(100 * B).toFixed(1)}%** · ${A < B ? "¡B luce mejor, aunque A gana en cada grupo!" : "se ve mejor"}`; },
                goal: (p) => Math.abs(p.sA - 0.53) < 0.001,
                hint: "Resuelve 0,93 − 0,20 s = 0,825.",
                solution: { sA: 0.53 },
              },
              explain: r`Una vez que más del 53% de los pacientes de A tienen cálculos grandes, la tasa general de A cae por debajo del 82,5% de B, aunque A es mejor en ambos grupos. Las cifras generales reflejan principalmente **quién** recibió cada tratamiento, no qué tan bueno es. Compara cosas similares antes de sacar conclusiones.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Promedios de bateo",
              body: r`Dos jugadores de béisbol en dos temporadas:
- **Año 1:** Derek batea 12 de 48 (.250), David batea 104 de 411 (.253).
- **Año 2:** Derek batea 183 de 582 (.314), David batea 45 de 140 (.321).

David tiene el mejor promedio en **ambos** años.`,
              prompt: "¿Cuál es el promedio de bateo de Derek en ambos años combinados? (Dé un decimal como 0,250).",
              answer: 195 / 630,
              tol: 0.002,
              wrong: [{ v: 149 / 551, tol: 0.002, why: "Ese es el promedio combinado de David. Derek acertó 12 + 183 de 48 + 582." }, { v: 0.282, tol: 0.002, why: "No promedies los dos porcentajes. Combina los hits y los turnos al bate." }],
              explain: r`Derek: $\frac{12 + 183}{48 + 582} = \frac{195}{630} \approx 0.310$. David: $\frac{104 + 45}{411 + 140} = \frac{149}{551} \approx 0.270$. David gana todos los años, pero Derek gana en general: la paradoja de Simpson. Derek tuvo la mayoría de sus turnos al bate en su año fuerte. (Este patrón realmente sucedió con Derek Jeter y David Justice en 1995-1996).`,
            },
          ],
          recap: [
            "Una tendencia en cada grupo puede revertirse en los datos combinados: la paradoja de Simpson.",
            "Ocurre cuando el tamaño de los grupos y las tasas iniciales difieren, generalmente debido a un factor de confusión.",
            "Pregunte siempre qué más difiere entre los grupos que está comparando.",
          ],
        },
      ],
    },
    {
      title: "Posiciones y trampas",
      summary: "Dónde está un valor y dónde las muestras inducen a error.",
      lessons: [
        {
          id: 'zscores',
          title: "Percentiles y puntuaciones z",
          summary: "¿Qué tan inusual es un valor?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Unidades estándar",
              body: r`Para comparar valores de diferentes escalas, mida cuántas desviaciones estándar tiene cada una de su media: su **puntuación z**,
$$z = \frac{x - \mu}{\sigma}$$
Una puntuación z de 2 significa "dos desviaciones estándar por encima del promedio", independientemente de las unidades. Para datos distribuidos normalmente, una puntuación z indica el **percentil**: el porcentaje de valores por debajo de él.`,
            },
            {
              type: 'numeric',
              title: "Una puntuación de coeficiente intelectual",
              prompt: r`Las pruebas de coeficiente intelectual están escaladas para tener media 100 y una desviación estándar de 15. ¿Cuál es la puntuación z de un coeficiente intelectual de 130?`,
              answer: 2,
              wrong: [{ v: 30, why: "Esa es la diferencia con el media. Dividir por la desviación estándar." }, { v: 8.67, tol: 0.05, why: r`$z = \frac{130 - 100}{15}$.` }],
              explain: r`$z = \frac{130 - 100}{15} = 2$: dos desviaciones estándar por encima del promedio, que según la regla 68–95–99,7 es aproximadamente el 2,5% superior.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El diez por ciento superior",
              prompt: r`Arrastra el punto a lo largo del eje hasta la puntuación z que tiene **90%** del área a su izquierda (el percentil 90).`,
              widget: {
                kind: 'graph', xmin: -3.5, xmax: 3.5, ymin: 0, ymax: 0.45, grid: 0.5, gridY: 0.1, height: 260, axes: { xlabel: 'z', ylabel: '', yfmt: () => '' },
                params: { z: { min: -3, max: 3, step: 0.01, value: 0.5, slider: false } },
                curves: [{ f: (z) => pdf(z), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.z, y: () => 0, drag: { x: 'z' }, color: 'coral', r: 8 }],
                extra: ({ plot, p, s }) => {
                  const pts = [`M${plot.X(-3.5)} ${plot.Y(0)}`];
                  for (let z = -3.5; z <= p.z; z += 0.05) pts.push(`L${plot.X(z)} ${plot.Y(pdf(z))}`);
                  pts.push(`L${plot.X(p.z)} ${plot.Y(pdf(p.z))} L${plot.X(p.z)} ${plot.Y(0)} Z`);
                  return [s('path', { d: pts.join(' '), class: 'fl-violet', opacity: 0.25 })];
                },
                readout: (p) => r`$z = ${p.z.toFixed(2)}$: $${(100 * Phi(p.z)).toFixed(1)}\%$ de valores se encuentran debajo`,
                goal: (p) => Math.abs(Phi(p.z) - 0.9) < 0.003,
                hint: "El área de sombra debe ser del 90%. Está un poco más de una desviación estándar por encima del media.",
                solution: { z: 1.28 },
              },
              explain: r`$z \approx 1.28$. Entonces, el 10% superior de cualquier distribución normal comienza aproximadamente 1,28 desviaciones estándar por encima del media. Los estadísticos alguna vez leyeron esos valores en tablas impresas; ahora el software lo hace.`,
            },
            {
              type: 'numeric',
              title: "Un límite de coeficiente intelectual",
              prompt: r`¿Qué puntuación de coeficiente intelectual marca el 10% superior? (media 100, SD 15, $z = 1.28$; número entero más cercano).`,
              answer: 119,
              tol: 0.6,
              wrong: [{ v: 90, why: "El 10% superior está por encima del media." }, { v: 128, why: r`$100 + 1.28 \times 15$, no $100 + 28$.` }],
              explain: r`$x = \mu + z\sigma = 100 + 1.28 \times 15 \approx 119$.`,
            },
            {
              type: 'explain',
              title: "Diagramas de caja",
              body: r`Cuando los datos no son normales, los cuartiles los describen sin asumir una forma:
- $Q_1$ (percentil 25), mediana (50) y $Q_3$ (75) dividen los datos en cuatro grupos iguales.
- El **rango intercuartil** $\text{IQR} = Q_3 - Q_1$ cubre la mitad media.
- Una regla común marca valores superiores a $1.5 \times \text{IQR}$ más allá de los cuartiles como posibles **valores atípicos**.

Un **diagrama de caja** dibuja el cuadro de $Q_1$ a $Q_3$, una línea en mediana, y se extiende hasta los valores no atípicos más lejanos.`,
            },
            {
              type: 'numeric',
              title: "¿Un caso atípico?",
              prompt: r`Los tiempos de viaje tienen $Q_1 = 20$ minutos y $Q_3 = 30$ minutos. ¿A partir de qué hora un viaje diario al trabajo se consideraría atípico?`,
              unit: "mín.",
              answer: 45,
              wrong: [{ v: 35, why: r`El IQR es 10, por lo que la valla es $Q_3 + 1.5 \times 10$.` }, { v: 40, why: r`$1.5 \times \text{IQR}$, no $1 \times$.` }],
              explain: r`RIQ $= 30 - 20 = 10$; valla superior $= 30 + 15 = 45$ minutos. Un viaje de 60 minutos se mostraría como un punto separado más allá del bigote.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Quién lo hizo mejor?",
              prompt: r`Asha obtuvo 80 en una prueba con media 70 y SD 5. Ben obtuvo 90 en una prueba diferente con media 80 y SD 10. En comparación con sus compañeros de clase, ¿a quién le fue mejor?`,
              choices: [
                { t: "Asha: su puntuación z es 2, la de Ben es 1", ok: true },
                { t: "Ben: obtuvo una puntuación más alta", why: "Las puntuaciones brutas de diferentes pruebas no se pueden comparar directamente." },
                { t: "Lo hicieron igual de bien: ambos están 10 por encima del media", why: "Los 10 puntos de Asha son dos desviaciones estándar; El de Ben es sólo uno." },
              ],
              explain: r`Asha: $\frac{80 - 70}{5} = 2$; Ben: $\frac{90 - 80}{10} = 1$. Asha está alrededor del percentil 98 de su clase, Ben alrededor del 84. Las puntuaciones z ponen diferentes escalas sobre una base común.`,
            },
          ],
          recap: [
            r`Puntuación z: $z = (x - \mu)/\sigma$, el número de desviaciones estándar del media.`,
            "Para datos normales, z determina el percentil (z = 1,28 es el 90).",
            "Los cuartiles, el IQR y la regla de 1,5 × IQR describen cualquier dato y señalan los valores atípicos.",
          ],
        },
        {
          id: 'bias',
          title: "Muestras sesgadas",
          summary: "Cuando los datos que ves no son toda la historia",
          icon: 'question',
          steps: [
            { /*anim:statistics*/
              type: 'explain',
              kicker: "Explora",
              title: "Agujeros en los datos",
              body: r`Los aviones salen volando y cada uno es alcanzado en 4 lugares aleatorios. Un impacto en un motor {amber:} o en la cabina derriba el avión; en cualquier otro lugar cojea a casa. Los analistas sólo ven agujeros en los aviones que regresan.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -4.6, ymax: 4.6, grid: false, axes: false, maxWidth: 400,
                animate: { param: 't', speed: 3, max: 76, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = Math.min(70, Math.floor(p.t)), els = [];
                  const poly = (pts, o) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', ...o });
                  els.push(poly([[-4.6, 0.9 - 0.12 * 4.6], [0, 0.9], [4.6, 0.9 - 0.12 * 4.6], [4.6, -0.5 + 0.15 * 4.6], [0, -0.5], [-4.6, -0.5 + 0.15 * 4.6]], { class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(poly([[-1.6, -3.2], [1.6, -3.2], [1.6, -3.9], [-1.6, -3.9]], { class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(0.42) - plot.X(0), ry: plot.Y(0) - plot.Y(4.2), class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  PLANE_ENG.forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: plot.X(0.34) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 1.5 })));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(3.3), r: plot.X(0.42) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 1.5 }));
                  PLANE_HITS.slice(0, n).forEach((pl) => { if (!pl.lost) pl.hits.forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 3.5, class: 'fl-coral' }))); });
                  return els;
                },
                readout: (p) => { const n = Math.min(70, Math.floor(p.t)), back = PLANE_HITS.slice(0, n).filter((pl) => !pl.lost).length; return `aviones enviados: ${n} · regresó: ${back} · agujeros registrados: ${4 * back}`; },
              },
              after: r`Los aviones que regresan están plagados de agujeros en las alas, la carrocería y la cola, y casi ninguno en los motores o la cabina. Es tentador agregar armadura donde están los agujeros. El estadístico Abraham Wald señaló lo contrario: los aviones **fueron** impactados en los motores con la misma frecuencia, pero esos aviones nunca volvieron a ser contados. Los agujeros que faltan marcan exactamente dónde se necesita la armadura. Eso es **sesgo de supervivencia**: estudiar sólo a los supervivientes.`,
            },
            {
              type: 'mcq',
              title: "Los aviones que regresan",
              prompt: r`En la Segunda Guerra Mundial, los analistas estudiaron a los bombarderos que regresaban de misiones y marcaron dónde habían sido alcanzados por las balas. La mayoría de los agujeros estaban en las alas y el fuselaje, pocos en los motores. ¿A dónde debería ir la armadura extra?`,
              choices: [
                { t: "Sobre los motores: los aviones impactados allí en su mayoría no volvieron a ser contabilizados", ok: true },
                { t: "En las alas y el fuselaje, donde están los agujeros.", why: "Esos aviones sobrevivieron a sus ataques. Los datos que faltan provienen de aviones que no regresaron." },
                { t: "uniformemente en todas partes", why: "El patrón de agujeros es informativo, pero no de forma obvia." },
              ],
              explain: r`El estadístico Abraham Wald señaló que la muestra sólo contenía **supervivientes**. Los agujeros en los aviones que regresan muestran dónde un avión puede ser impactado y aún así volar a casa. Esto es **sesgo de supervivencia**: sacar conclusiones de los ejemplos que pasaron por un filtro.`,
            },
            {
              type: 'mcq',
              title: "Edificios antiguos",
              prompt: r`"Los edificios construidos hace 200 años fueron construidos para durar; los modernos no". ¿Cuál es el defecto?`,
              choices: [
                { t: "Sesgo de supervivencia: los edificios antiguos mal construidos ya se han caído o han sido demolidos", ok: true },
                { t: "no hay ningún defecto", why: "Sólo vemos los edificios antiguos que sobrevivieron; el resto se ha ido." },
                { t: "Los edificios modernos son más antiguos.", why: "La cuestión es qué edificios antiguos quedan por ver." },
              ],
              explain: r`La misma trampa atrapa "la música era mejor en mi época" (las canciones olvidables se olvidan) y las historias de desertores universitarios que se convirtieron en multimillonarios (no sabemos de muchos que no lo hicieron).`,
            },
            {
              type: 'explain',
              title: "Tipos de prejuicios",
              body: r`Una muestra puede inducir a error de varias maneras, por muy grande que sea:
- **Sesgo de selección:** algunos grupos tienen más probabilidades de ser incluidos (una encuesta en línea llega solo a los usuarios de Internet que deciden responder).
- **Sesgo de no respuesta:** las personas que no responden difieren de las que sí lo hacen.
- **Sesgo de respuesta:** las preguntas están redactadas de manera que las respuestas se dirigen en una dirección o las personas dan la respuesta que consideran socialmente aceptable.

Una muestra enorme y sesgada no es mejor que una pequeña y puede ser peor porque parece convincente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Reponderar la encuesta",
              prompt: r`Una encuesta telefónica llegó principalmente a personas mayores: el 70% de los encuestados tenían más de 60 años, pero sólo el 40% de los votantes lo tienen. El apoyo a una política es del 30% entre los mayores de 60 años y del 70% entre los menores de 60 años. Establezca el peso del grupo de mayores de 60 años para que la estimación coincida con la población real.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.1, gridY: 0.1, height: 250, axes: { xlabel: "Proporción de personas mayores de 60 años contabilizadas en la estimación.", ylabel: "apoyo estimado", xfmt: (v) => `${Math.round(v * 100)}%`, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { w: { min: 0, max: 1, step: 0.05, value: 0.7, slider: false } },
                curves: [{ f: (w) => 0.3 * w + 0.7 * (1 - w), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.w, y: (p) => 0.3 * p.w + 0.7 * (1 - p.w), drag: { x: 'w' }, color: 'coral' }],
                readout: (p) => r`contando a los mayores de 60 años como $${Math.round(p.w * 100)}\%$: soporte estimado $${Math.round(100 * (0.3 * p.w + 0.7 * (1 - p.w)))}\%$ ${Math.abs(p.w - 0.7) < 1e-6 ? "(la encuesta cruda y no ponderada)" : ''}`,
                goal: (p) => Math.abs(p.w - 0.4) < 1e-6,
                hint: "Emparejar la población: ¿qué proporción de votantes tiene más de 60 años?",
                solution: { w: 0.4 },
              },
              explain: r`Ponderar a los mayores de 60 años en su verdadera participación del 40% le da apoyo a $0.4 \times 30\% + 0.6 \times 70\% = 54\%$, en comparación con el 42% en la encuesta sin procesar: la diferencia entre "minoría" y "mayoría". Los encuestadores rutinariamente ponderan por edad, sexo, región y educación, aunque la ponderación no puede solucionar diferencias que desconocen.`,
            },
            {
              type: 'numeric',
              title: "Una encuesta voluntaria",
              prompt: r`Una revista pide a los lectores que envíen por correo si están contentos con su matrimonio. 10.000 responden y el 70% dice que no está contento. Ignorando el sesgo, ¿cuál es el margen de error para una muestra de este tamaño? ($\approx \frac{1}{\sqrt n}$, en porcentaje, 1 decimal.)`,
              unit: '%',
              answer: 1,
              tol: 0.05,
              wrong: [{ v: 0.01, tol: 0.001, why: "Exprésalo como porcentaje." }],
              explain: r`$\frac{1}{\sqrt{10{,}000}} = 1\%$. Impresionantemente pequeño, pero sin sentido aquí: las personas con sentimientos fuertes tienen muchas más probabilidades de escribir. El margen de error estadístico dice **nada** sobre el sesgo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¡Aleatorizar!",
              prompt: r`¿Cuál es la mejor protección contra el sesgo de selección al elegir a quién encuestar?`,
              choices: [
                { t: "Elige personas al azar, de modo que cada miembro de la población tenga una probabilidad conocida de ser elegido.", ok: true },
                { t: "Encuesta a tantas personas como sea posible", why: "Una muestra enorme y sesgada sigue estando sesgada (recuerde la encuesta del Literary Digest de 1936)." },
                { t: "Deja que la gente se ofrezca como voluntaria", why: "Los voluntarios son exactamente el grupo autoseleccionado que causa prejuicios." },
              ],
              explain: r`El muestreo aleatorio hace que la muestra sea representativa **en promedio**, incluso en formas que nadie pensó en verificar. Los ensayos controlados aleatorios aplican la misma idea a los experimentos: la asignación aleatoria equilibra las diferencias ocultas entre los grupos.`,
            },
          ],
          recap: [
            "Sesgo de supervivencia: sacar conclusiones sólo de los ejemplos que pasaron por un filtro.",
            "Los sesgos de selección, falta de respuesta y respuesta no se solucionan con muestras más grandes.",
            "El muestreo aleatorio y una ponderación cuidadosa son las principales defensas.",
          ],
        },
      ],
    },
  ],
};
