const r = String.raw;
const PHI = (1 + Math.sqrt(5)) / 2;

// greedy squares in an a × b rectangle (a, b integers)
const squares = (a, b) => {
  const out = [], terms = [];
  let x = 0, y = 0, w = a, h = b;
  while (w > 0 && h > 0) {
    if (w >= h) {
      const k = Math.floor(w / h);
      terms.push(k);
      for (let i = 0; i < k; i++) out.push([x + i * h, y, h]);
      x += k * h; w -= k * h;
    } else {
      const k = Math.floor(h / w);
      terms.push(k);
      for (let i = 0; i < k; i++) out.push([x, y + i * w, w]);
      y += k * w; h -= k * w;
    }
  }
  return { out, terms };
};
const cfString = (t) => (t.length === 1 ? `[${t[0]}]` : `[${t[0]}; ${t.slice(1).join(', ')}]`);

const NUMS = [
  ['π', Math.PI, [3, 7, 15, 1, 292, 1]],
  ['√2', Math.SQRT2, [1, 2, 2, 2, 2, 2]],
  ['φ', PHI, [1, 1, 1, 1, 1, 1]],
  ["días en un año − 365", 0.24219, [0, 4, 7, 1, 3, 24]],
];
const convergent = (terms, n) => {
  let h1 = 1, h0 = 0, k1 = 0, k0 = 1;
  for (const a of terms.slice(0, n)) {
    [h0, h1] = [h1, a * h1 + h0];
    [k0, k1] = [k1, a * k1 + k0];
  }
  return [h1, k1];
};

const GOLDEN = 360 / (PHI * PHI);
const sci = (e) => {
  if (e >= 0.001) return e.toFixed(4);
  const [m, ex] = e.toExponential(1).split('e');
  return `${m} \\times 10^{${Number(ex)}}`;
};

// draw the greedy squares of an a × b rectangle
const sqExtra = ({ plot, p, s }) => {
  const { out } = squares(p.a, p.b);
  const cols = ['blue', 'coral', 'teal', 'amber', 'violet', 'pink'];
  let lastSize = null, ci = -1;
  return out.map(([x, y, sz]) => {
    if (sz !== lastSize) { ci++; lastSize = sz; }
    return s('rect', { x: plot.X(x), y: plot.Y(y + sz), width: plot.X(x + sz) - plot.X(x), height: plot.Y(y) - plot.Y(y + sz), class: `fl-${cols[ci % cols.length]}-soft`, stroke: `var(--${cols[ci % cols.length]})`, 'stroke-width': 2 });
  });
};
// best approximation to π with denominator exactly q
const piBest = (q) => { const p = Math.round(Math.PI * q); return { p, q, err: Math.abs(Math.PI - p / q) }; };
const piRecords = (Q) => {
  const rec = [];
  let best = Infinity;
  for (let q = 1; q <= Q; q++) { const b = piBest(q); if (b.err < best) { best = b.err; rec.push(b); } }
  return rec;
};
// continued fraction of √n and the smallest solution of x² − n y² = 1
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function sqrtCF(n) {
  const a0 = Math.floor(Math.sqrt(n));
  if (a0 * a0 === n) return null;
  let m = 0, d = 1, a = a0;
  const per = [];
  do { m = d * a - m; d = (n - m * m) / d; a = Math.floor((a0 + m) / d); per.push(a); } while (a !== 2 * a0);
  let h0 = 1n, h1 = BigInt(a0), k0 = 0n, k1 = 1n;
  const N = BigInt(n);
  for (let i = 0; h1 * h1 - N * k1 * k1 !== 1n; i++) {
    const t = BigInt(per[i % per.length]);
    [h0, h1] = [h1, t * h1 + h0];
    [k0, k1] = [k1, t * k1 + k0];
  }
  return { a0, per, x: h1, y: k1 };
}
const FIFTH = 1200 * Math.log2(1.5);
const fifthIn = (n) => { const m = Math.round((n * FIFTH) / 1200); return { m, err: Math.abs((1200 * m) / n - FIFTH) }; };
const SATURN = 77708431 / 2640858;
// a ladder of n sections of 1-ohm resistors: [numerator, denominator] of its resistance
const ladder = (n) => { let a = 2, b = 1; for (let i = 1; i < n; i++) [a, b] = [2 * a + b, a + b]; return [a, b]; };
function zigzag(x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const pts = [[x1, y1], [x1 + ux * L * 0.25, y1 + uy * L * 0.25]];
  for (let i = 0; i < 6; i++) {
    const t = 0.25 + (0.5 * (i + 0.5)) / 6, sgn = i % 2 ? -1 : 1;
    pts.push([x1 + ux * L * t - uy * 7 * sgn, y1 + uy * L * t + ux * 7 * sgn]);
  }
  pts.push([x1 + ux * L * 0.75, y1 + uy * L * 0.75], [x2, y2]);
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

const phiTot = (n) => { let c = 0; for (let k = 1; k <= n; k++) if (gcd(k, n) === 1) c++; return c; };
const fareySize = (N) => { let c = 1; for (let k = 1; k <= N; k++) c += phiTot(k); return c; };

// Klein's picture of √2: the lattice points closest to the line y = √2·x, below and above it
const KLEIN_HULL = (N, above) => {
  // anchored on the axes: below the line at (1, 0), above it at (0, 1)
  const pts = [above ? [0, 1] : [1, 0]];
  for (let q = 1; q <= N; q++) pts.push([q, above ? Math.ceil(Math.SQRT2 * q) : Math.floor(Math.SQRT2 * q)]);
  // the side of the hull facing the line: an upper hull below it, a lower hull above it
  const hull = [];
  for (const P of pts) {
    while (hull.length >= 2) {
      const [a, b] = [hull[hull.length - 2], hull[hull.length - 1]], cr = (b[0] - a[0]) * (P[1] - a[1]) - (b[1] - a[1]) * (P[0] - a[0]);
      if (above ? cr <= 0 : cr >= 0) hull.pop(); else break;
    }
    hull.push(P);
  }
  return hull;
};
// the taut strings, found from a much bigger grid so that their far ends don't drag them out of shape near the start
const KLEIN_STRINGS = [false, true].map((above) => KLEIN_HULL(400, above));

export default {
  id: 'contfrac',
  subject: 'math',
  title: "Fracciones continuas",
  level: "Intermedio",
  cover: 'contfrac',
  tagline: "El secreto detrás del 355/113, los años bisiestos, las escalas musicales, los girasoles, los engranajes y los eclipses.",
  description: r`Cada número se puede escribir como una fracción continua: un número entero más uno sobre un número entero más uno sobre... Estas expansiones dan las mejores aproximaciones fraccionarias posibles, lo que explica las antiguas aproximaciones de π, las reglas para los años bisiestos, por qué la música usa 12 notas, por qué los girasoles usan el ángulo áureo, cómo resolver la ecuación de Pell, cómo Huygens eligió sus engranajes y cuándo se repiten los eclipses.`,
  prereq: "Teoría de números",
  chapters: [
    {
      title: "Construyendo fracciones continuas",
      summary: "Cuadrados y aproximaciones.",
      lessons: [
        {
          id: 'squares',
          title: "Cuadrados en rectángulos",
          summary: "El algoritmo de Euclides, dibujado",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Para empezar",
              title: "Uno más, uno más...",
              body: r`Escribe $\frac{43}{30}$ como una parte completa más un resto, luego voltea el resto y repite:
$$\frac{43}{30} = 1 + \frac{13}{30} = 1 + \cfrac{1}{\frac{30}{13}} = 1 + \cfrac{1}{2 + \cfrac{1}{3 + \cfrac{1}{4}}}$$
Abreviamos esta **fracción continua** como $[1; 2, 3, 4]$. Los pasos son exactamente el algoritmo de Euclides: dividir, conservar el resto, intercambiar, repetir.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cortar cuadrados",
              body: r`Aquí hay una imagen del mismo proceso: de un rectángulo, corte tantos cuadrados más grandes como pueda, luego repita con la tira sobrante. El número de cuadrados de cada tamaño son los términos de fracción continua. Cambia el rectángulo.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 61, ymin: -1, ymax: 43, grid: false, axes: false, equal: true, maxWidth: 560,
                params: {
                  a: { min: 1, max: 60, step: 1, value: 43, label: "ancho", color: 'blue' },
                  b: { min: 1, max: 42, step: 1, value: 30, label: "altura", color: 'coral' },
                },
                extra: sqExtra,
                readout: (p) => r`$\frac{${p.a}}{${p.b}} = ${cfString(squares(p.a, p.b).terms)}$`,
              },
              after: r`Para un número racional, el proceso siempre termina, porque los cuadrados eventualmente forman mosaicos exactos en el rectángulo. Para un número irracional, esto continúa para siempre.`,
            },
            {
              type: 'numeric',
              title: "Contar los cuadrados",
              prompt: r`Un rectángulo $43 \times 30$ se corta en cuadrados como se indica arriba, con la fracción continua $[1; 2, 3, 4]$. ¿Cuántos cuadrados hay en total?`,
              unit: "cuadrados",
              answer: 10,
              wrong: [{ v: 4, why: "Ese es el número de cuadrados de diferentes tamaños. Suma las cuentas: 1 + 2 + 3 + 4." }],
              explain: r`Cuadrados $1 + 2 + 3 + 4 = 10$: un $30 \times 30$, dos $13 \times 13$, tres $4 \times 4$ y cuatro $1 \times 1$.`,
            },
            {
              type: 'numeric',
              title: "Ahora tú",
              prompt: r`Ejecute el mismo proceso en $\frac{157}{68}$. Da $[2; 3, \,?\,, 5]$. ¿Cuál es el término que falta?`,
              answer: 4,
              wrong: [{ v: 21, why: r`21 es el primer resto: $157 = 2 \times 68 + 21$. Luego divide 68 entre 21, luego 21 entre el nuevo resto.` }, { v: 5, why: "Ese es el último trimestre. Encuentra el anterior." }],
              hint: r`$157 = 2 \times 68 + 21$, luego $68 = 3 \times 21 + 5$, luego divide 21 entre 5.`,
              explain: r`$157 = 2 \times 68 + 21$, $\;68 = 3 \times 21 + 5$, $\;21 = 4 \times 5 + 1$, $\;5 = 5 \times 1$. Los cocientes $2, 3, 4, 5$ son los términos: $\frac{157}{68} = [2; 3, 4, 5]$.`,
            },
            {
              type: 'numeric',
              title: "Volver a una fracción",
              prompt: r`¿Qué número es $[2; 1, 3] = 2 + \cfrac{1}{1 + \cfrac{1}{3}}$? Da un decimal.`,
              answer: 2.75,
              tol: 0.001,
              wrong: [{ v: 2.25, why: r`Trabaja de abajo hacia arriba: $1 + \frac13 = \frac43$, y su recíproco es $\frac34$, no $\frac14$.` }, { v: 6, why: "Los términos no se agregan. Trabaja desde la fracción más interna hacia afuera." }],
              hint: "Comience desde abajo: 1 + 1/3 = 4/3. Dale la vuelta y suma 2.",
              explain: r`De adentro hacia afuera: $1 + \frac13 = \frac43$, volteado es $\frac34$, por lo que el valor es $2 + \frac34 = \frac{11}{4} = 2.75$.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Una fracción continua de unos",
              body: r`Encuentra un rectángulo que proporcione **seis o más** términos en los que cada término sea 1 excepto el último (que entonces siempre será 2), de modo que los cuadrados giren en espiral hacia adentro, uno a la vez.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 61, ymin: -1, ymax: 43, grid: false, axes: false, equal: true, maxWidth: 560,
                params: {
                  a: { min: 1, max: 60, step: 1, value: 40, label: "ancho", color: 'blue' },
                  b: { min: 1, max: 42, step: 1, value: 25, label: "altura", color: 'coral' },
                },
                extra: sqExtra,
                readout: (p) => r`$\frac{${p.a}}{${p.b}} = ${cfString(squares(p.a, p.b).terms)}$`,
                goal: (p) => { const t = squares(p.a, p.b).terms; return t.length >= 6 && t.slice(0, -1).every((v) => v === 1) && t[t.length - 1] === 2; },
                hint: "El lado de cada cuadrado debe ser la suma de los dos siguientes. Trabajar hacia atrás desde dos cuadrados de 1 × 1: 1, 1, 2, 3, 5,…",
                solution: { a: 34, b: 21 },
              },
              explain: r`Los **números de Fibonacci** consecutivos funcionan: $21 \times 13$, $34 \times 21$ o $55 \times 34$. El lado de cada cuadrado es la suma de los dos siguientes, que es simplemente la regla de Fibonacci $F_{n+1} = F_n + F_{n-1}$. A medida que los rectángulos crecen, su forma se acerca a la proporción áurea $[1; 1, 1, 1, \dots]$, que volverá a encontrar en una lección posterior.`,
            },
          ],
          recap: [
            "Una fracción continua divide repetidamente partes enteras y voltea el resto.",
            "Sus términos provienen del algoritmo de Euclides, o de cortar cuadrados de un rectángulo.",
            "Los números racionales dan fracciones continuas finitas; numeros irracionales infinitos.",
          ],
        },
        {
          id: 'best',
          title: "Mejores aproximaciones",
          summary: "¿Por qué 355/113 es tan bueno?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Convergentes",
              body: r`Corta una fracción continua después de algunos términos y obtendrás una fracción llamada **convergente**. Los convergentes son las mejores aproximaciones posibles: ninguna fracción con un denominador menor se acerca más. Cada barra muestra un convergente; cuanto más larga es la barra, menor es su error (en escala logarítmica). Elige un número y el número de términos.`,
              widget: {
                kind: 'graph', xmin: 0.4, xmax: 5.6, ymin: -10, ymax: 0.3, grid: false, axes: false, height: 260,
                params: {
                  which: { min: 0, max: 3, step: 1, value: 0, label: "numero", color: 'violet', format: (v) => NUMS[v][0] },
                  n: { min: 1, max: 5, step: 1, value: 2, label: "términos", color: 'teal' },
                },
                extra: ({ plot, p, s }) => {
                  const [, x, terms] = NUMS[p.which], els = [];
                  els.push(s('line', { x1: plot.X(0.4), x2: plot.X(5.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  for (let k = 1; k <= 5; k++) {
                    const [h, q] = convergent(terms, k), err = Math.abs(x - h / q);
                    const lg = Math.max(-9, Math.log10(Math.max(err, 1e-12)));
                    const on = k <= p.n;
                    els.push(s('rect', { x: plot.X(k - 0.3), y: plot.Y(0), width: plot.X(k + 0.3) - plot.X(k - 0.3), height: plot.Y(lg) - plot.Y(0), rx: 3, class: on ? 'fl-violet' : 'fl-surface', stroke: on ? 'none' : 'var(--line-2)' }));
                    els.push(s('text', { x: plot.X(k), y: plot.Y(lg) + 16, class: 'tick', 'text-anchor': 'middle', text: `${h}/${q}` }));
                  }
                  return els;
                },
                readout: (p) => {
                  const [name, x, terms] = NUMS[p.which];
                  const [h, q] = convergent(terms, p.n);
                  return r`${name} $\approx \frac{${h}}{${q}} = ${(h / q).toFixed(8)}$, error $${sci(Math.abs(x - h / q))}$`;
                },
              },
              after: r`Para $\pi = [3; 7, 15, 1, 292, \dots]$ los convergentes son $3, \frac{22}{7}, \frac{333}{106}, \frac{355}{113}, \dots$. La aproximación $\frac{355}{113}$, encontrada por el astrónomo chino Zu Chongzhi en el siglo V, es correcta hasta con 6 decimales.`,
            },
            { /*anim:contfrac*/
              type: 'explain',
              kicker: "Explora",
              title: "Una cuerda tensa",
              body: r`La imagen de Felix Klein de los convergentes. Dibuja la línea $y = \sqrt2\,x$ a través de una cuadrícula de puntos (cada punto $(q, p)$ representa la fracción $\frac pq$). Imagina clavijas en todos los puntos y una cuerda a cada lado de la línea, anclada cerca de la esquina y tensada hacia el infinito. Observa dónde se doblan las cuerdas a medida que se extienden a lo largo de la cuadrícula.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 31, ymin: -1.5, ymax: 44, grid: false, axes: false, height: 360,
                animate: { param: 't', speed: 2.2, max: 34, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const N = Math.max(1, Math.min(30, p.t)), els = [];
                  let dots = '';
                  for (let q = 0; q <= 30; q++) for (let pp = 0; pp <= 43; pp++) dots += `M${plot.X(q).toFixed(1)} ${plot.Y(pp).toFixed(1)}h0.1`;
                  els.push(s('path', { d: dots, stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0.4 }));
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(30.5), y2: plot.Y(30.5 * Math.SQRT2), stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                  for (const [above, col] of [[false, 'blue'], [true, 'coral']]) {
                    // the string's corners so far, then on along its next stretch to the edge of what is drawn
                    const S = KLEIN_STRINGS[above ? 1 : 0], H = S.filter(([q]) => q <= N), [q0, p0] = H[H.length - 1], [q1, p1] = S[H.length];
                    H.push([N, p0 + ((p1 - p0) * (N - q0)) / (q1 - q0)]);
                    els.push(s('path', { d: H.map(([q, pp], i) => `${i ? 'L' : 'M'}${plot.X(q).toFixed(1)} ${plot.Y(pp).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                    H.slice(1, -1).forEach(([q, pp]) => {
                      if (!['1/1', '3/2', '7/5', '17/12', '41/29'].includes(`${pp}/${q}`)) return;
                      els.push(s('circle', { cx: plot.X(q), cy: plot.Y(pp), r: 5, class: `fl-${col}` }));
                      els.push(s('text', { x: plot.X(q) + (above ? -8 : 8), y: plot.Y(pp) + (above ? -6 : 16), 'text-anchor': above ? 'end' : 'start', class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${col})`, text: `${pp}/${q}` }));
                    });
                  }
                  return els;
                },
                readout: (p) => `cuerdas estiradas hasta el denominador ${Math.max(1, Math.min(30, Math.floor(p.t)))} · se doblan solo en los convergentes de $\\sqrt2$: $\\tfrac11, \\tfrac32, \\tfrac75, \\tfrac{17}{12}, \\tfrac{41}{29}, \\ldots$`,
              },
              after: r`Las esquinas de la cadena {blue:inferior} son $\frac11, \frac75, \frac{41}{29}, \dots$ (justo debajo de $\sqrt2$) y las esquinas de la cadena {coral:superior} son $\frac32, \frac{17}{12}, \dots$ (justo arriba). Juntos son exactamente los convergentes del $\sqrt2 = [1; 2, 2, 2, \dots]$. Por eso los convergentes son las mejores aproximaciones: una fracción más cercana a la línea, con un denominador más pequeño, sería una clavija que atraviesa la cuerda tensa.`,
            },
            {
              type: 'interactive',
              title: "Batidores de récords",
              body: r`Para cada denominador $q$, toma la fracción más cercana a $\pi$ con ese denominador. Los puntos muestran cuántos dígitos decimales acierta cada uno (su precisión, $-\log_{10}$ del error), y se etiquetan los **registros**, fracciones más cercanas que todo lo anterior. Aumente el denominador más grande permitido hasta que alguna fracción esté dentro de **una millonésima** de $\pi$.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 124, ymin: -0.4, ymax: 8, grid: false, height: 300,
                axes: { xlabel: "denominador q", ylabel: "dígitos correctos", xticks: 20, yticks: 1 },
                params: { Q: { min: 1, max: 120, step: 1, value: 10, label: "mayor denominador", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  const rec = new Set(piRecords(p.Q).map((b) => b.q));
                  for (let q = 1; q <= p.Q; q++) {
                    const y = Math.min(7.5, -Math.log10(piBest(q).err));
                    els.push(s('circle', { cx: plot.X(q), cy: plot.Y(y), r: rec.has(q) ? 5 : 2.5, class: rec.has(q) ? 'fl-violet' : 'fl-muted' }));
                  }
                  for (const b of piRecords(p.Q)) if ([1, 7, 106, 113].includes(b.q)) els.push(s('text', { x: plot.X(b.q) + (b.q > 100 ? -8 : 8), y: plot.Y(Math.min(7.5, -Math.log10(b.err))) - 8, class: 'tick', 'text-anchor': b.q > 100 ? 'end' : 'start', text: `${b.p}/${b.q}` }));
                  return els;
                },
                readout: (p) => { const rec = piRecords(p.Q), b = rec[rec.length - 1]; return r`Mejor con $q \le ${p.Q}$: $\frac{${b.p}}{${b.q}}$, error $${sci(b.err)}$`; },
                goal: (p) => piRecords(p.Q).slice(-1)[0].err < 1e-6,
                solution: { Q: 113 },
              },
              explain: r`Nada supera a $\frac{22}{7}$ hasta $q = 57$, y luego algunas fracciones avanzan por pequeños márgenes, hasta que $\frac{355}{113}$ de repente reduce el error unas 300 veces en comparación con $\frac{333}{106}$, a $2.7 \times 10^{-7}$. Cada convergente establece un récord. (Algunas fracciones "intermedias" como $\frac{179}{57}$ también se cuelan como registros; si el error se mide como $|q\pi - p|$, los registros son exactamente los convergentes).`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan bueno es 22/7?",
              prompt: r`¿En cuánto supera $\frac{22}{7}$ a $\pi$? (Dé 3 cifras significativas.)`,
              answer: 22 / 7 - Math.PI,
              relTol: 0.01,
              wrong: [{ v: 0.00143, tol: 0.00002, why: r`$\frac{22}{7} = 3.142857\ldots$ y $\pi = 3.141593\ldots$` }],
              explain: r`$\frac{22}{7} - \pi = 3.142857 - 3.141593 \approx 0.00126$. Se trata de $\frac{1}{15 \times 7^2}$, de acuerdo con la regla de que el error es aproximadamente $\frac{1}{a_{n+1}q^2}$, donde el siguiente término es $a_{n+1} = 15$.`,
            },
            {
              type: 'mcq',
              title: "El gran salto",
              prompt: r`¿Por qué $\frac{355}{113}$ es una aproximación tan inusualmente buena para su tamaño?`,
              choices: [
                { t: "El siguiente término en la fracción continua de π es 292, por lo que el siguiente convergente necesita un denominador mucho mayor", ok: true },
                { t: "113 es primo", why: "La primalidad no tiene nada que ver con eso. Lo que importa es el tamaño del siguiente término de fracción continua." },
                { t: "π es un número racional cercano a 355/113", why: "π es irracional. 355/113 es sólo una muy buena aproximación." },
              ],
              explain: r`Un término grande significa que el resto en esa etapa es pequeño, por lo que detenerse justo antes de perder muy poco. El error de un convergente es aproximadamente $\frac{1}{a_{n+1} q^2}$: con $a_{n+1} = 292$, el error es solo sobre $3 \times 10^{-7}$. La siguiente fracción mejor, $\frac{103993}{33102}$, necesita un denominador casi 300 veces mayor.`,
            },
            {
              type: 'mcq',
              title: "Cerrar llamada",
              prompt: r`¿Cuál está más cerca de $\sqrt2 = 1.41421\ldots$?`,
              cols: 2,
              choices: [
                { t: r`$\frac75$`, ok: true },
                { t: r`$\frac{10}{7}$`, why: r`$\frac{10}{7} = 1.42857$, un error de $0.0144$, mientras que $\frac75 = 1.4$ está desactivado por $0.0142$.` },
              ],
              explain: r`$\frac75 = 1.4$ está apagado por $0.0142$; $\frac{10}{7} = 1.4286$ está apagado por $0.0144$. El $\frac75$ convergente gana a pesar de su denominador más pequeño, exactamente como promete la propiedad de mejor aproximación.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Próximo convergente",
              prompt: r`Los convergentes de $\sqrt2 = [1; 2, 2, 2, \dots]$ siguen la regla: cada nuevo numerador es $2\times$ el numerador anterior más el anterior (lo mismo para los denominadores). A partir de $\frac11, \frac32, \frac75, \frac{17}{12}$, ¿cuál es el siguiente numerador?`,
              answer: 41,
              wrong: [{ v: 34, why: "Utiliza 2 × 17 + 7 (los dos numeradores anteriores)." }],
              explain: r`$2 \times 17 + 7 = 41$ y $2 \times 12 + 5 = 29$: $\frac{41}{29} \approx 1.41379$. Luego $\frac{99}{70} \approx 1.414286$: los antiguos matemáticos indios y griegos usaban fracciones de esta misma secuencia.`,
            },
          ],
          recap: [
            "Truncar una fracción continua da convergentes, las mejores aproximaciones racionales.",
            "Los términos grandes hacen que el convergente anterior sea excepcionalmente preciso (355/113 para π).",
            "Los convergentes obedecen a una recurrencia simple.",
          ],
        },
      ],
    },
    {
      title: "Fracciones continuas en el trabajo",
      summary: "Calendarios, música y girasoles.",
      lessons: [
        {
          id: 'calendars',
          title: "Calendarios y música",
          summary: "Años bisiestos y 12 notas.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Adaptar días a años",
              body: r`Un año tiene aproximadamente 365,24219 días. La parte fraccionaria $0.24219 = [0; 4, 7, 1, 3, \dots]$ tiene convergentes
$$\tfrac14, \quad \tfrac{7}{29}, \quad \tfrac{8}{33}, \quad \tfrac{31}{128}, \dots$$
$\frac14$ es el calendario juliano: un día bisiesto cada 4 años. $\frac{8}{33}$, 8 días bisiestos cada 33 años, se utilizó en un calendario persa diseñado con la ayuda de Omar Khayyam en el siglo XI y es incluso más preciso que nuestra regla gregoriana ($\frac{97}{400}$).`,
            },
            {
              type: 'numeric',
              title: "Deriva del calendario juliano",
              prompt: r`El año del calendario juliano es de 365,25 días, mientras que el año verdadero es de 365,24219 días. ¿Aproximadamente cuántos años tarda el calendario en avanzar un día completo? (Número entero más cercano).`,
              unit: "años",
              answer: Math.round(1 / (365.25 - 365.24219)),
              tol: 1,
              wrong: [{ v: 4, why: "Ese es el ciclo del año bisiesto. La deriva es de 0,00781 días por año, así que divida 1 por eso." }],
              explain: r`$\frac{1}{0.00781} \approx 128$ años por día. En 1582, el calendario se había desviado unos 10 días, por lo que el Papa Gregorio XIII redujo 10 días e introdujo la regla gregoriana: omitir los años bisiestos en los años del siglo no divisibles por 400.`,
            },
            {
              type: 'numeric',
              title: "La solución gregoriana",
              prompt: r`El calendario gregoriano tiene 97 años bisiestos cada 400 años, por lo que su año promedio es de $365 + \frac{97}{400} = 365.2425$ días. ¿Aproximadamente cuántos años se necesitan para desviar un día completo del año verdadero de 365,24219 días?`,
              unit: "años",
              answer: 1 / 0.00031,
              relTol: 0.06,
              wrong: [{ v: 128, relTol: 0.05, why: "Ese es el calendario juliano. Aquí el error es de sólo 0,00031 días por año." }],
              explain: r`El error es $365.2425 - 365.24219 = 0.00031$ días por año, por lo que un día completo demora aproximadamente $\frac{1}{0.00031} \approx 3200$ años. Lo suficientemente bueno por unos cuantos milenios. (La verdadera duración del año también cambia lentamente, por lo que una mayor precisión no tendría sentido).`,
            },
            {
              type: 'mcq',
              title: "Regla más precisa",
              prompt: r`¿Qué regla de los años bisiestos tiene el año promedio más cercano a 365,24219 días?`,
              cols: 2,
              choices: [
                { t: r`$\frac{31}{128}$`, ok: true },
                { t: r`$\frac{97}{400}$ (gregoriano)`, why: r`$\frac{97}{400} = 0.2425$, un error de $0.00031$. Un convergente con un denominador más pequeño funciona mejor.` },
                { t: r`$\frac{8}{33}$`, why: r`$\frac{8}{33} = 0.24242$, un error de $0.00023$: bueno, pero no el mejor aquí.` },
                { t: r`$\frac14$ (Julián)`, why: r`$\frac14$ está superado por $0.0078$, el peor de ellos.` },
              ],
              explain: r`$\frac{31}{128} = 0.2421875$, dentro de $0.000003$ de $0.24219$: un convergente supera a $\frac{97}{400}$ a pesar del denominador más pequeño. Significaría "un año bisiesto cada 4 años, excepto saltar uno cada 128 años". El gobierno gregoriano ganó porque los siglos son fáciles de recordar.`,
            },
            {
              type: 'numeric',
              title: "¿Por qué 12 notas?",
              prompt: r`Una quinta justa tiene una relación de frecuencia $\frac32$. Queremos que $n$ tenga pasos iguales por octava, de modo que un número entero de pasos $m$ forme una quinta: $\frac{m}{n} \approx \log_2 1.5 = [0; 1, 1, 2, 2, 3, \dots]$. Sus convergentes son $1, \frac12, \frac35, \frac{7}{12}, \dots$. En la escala de 12 notas, ¿cuántos pasos forman una quinta perfecta?`,
              unit: "pasos",
              answer: 7,
              wrong: [{ v: 5, why: "Esa es una cuarta perfecta. El convergente es 7/12." }],
              explain: r`$\frac{7}{12}$: 7 semitonos (C a G) forman una quinta, con $2^{7/12} \approx 1.4983$, muy cerca de 1,5. Los siguientes convergentes, $\frac{24}{41}$ y $\frac{31}{53}$, explican por qué los teóricos de la música han experimentado con escalas de 41 y 53 notas.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Mejores escalas",
              body: r`Divide la octava en pasos iguales $n$. La esfera muestra los pasos como tics y la verdadera quinta justa (701,96 centavos, donde 1200 centavos forman una octava) como la línea ámbar. Encuentra el $n$ más pequeño **mayor que 12** cuyo paso más cercano esté dentro de **1 centavo** de una quinta verdadera.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 400,
                params: { n: { min: 5, max: 60, step: 1, value: 12, label: "notas por octava", color: 'blue' } },
                extra: ({ plot, p, s }) => {
                  const pt = (c, r) => { const a = Math.PI / 2 - (2 * Math.PI * c) / 1200; return [plot.X(r * Math.cos(a)), plot.Y(r * Math.sin(a))]; };
                  const { m } = fifthIn(p.n), els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 })];
                  for (let k = 0; k < p.n; k++) {
                    const [x1, y1] = pt((1200 * k) / p.n, 0.82), [x2, y2] = pt((1200 * k) / p.n, 1.0);
                    els.push(s('line', { x1, y1, x2, y2, stroke: k === m ? 'var(--blue)' : 'var(--ink-3)', 'stroke-width': k === m ? 7 : 2.5 }));
                  }
                  const [fx1, fy1] = pt(FIFTH, 0.6), [fx2, fy2] = pt(FIFTH, 1.15);
                  els.push(s('line', { x1: fx1, y1: fy1, x2: fx2, y2: fy2, stroke: 'var(--amber)', 'stroke-width': 3 }));
                  const [tx, ty] = pt(0, 1.18);
                  els.push(s('text', { x: tx, y: ty, class: 'tick', 'text-anchor': 'middle', text: "inicio de octava" }));
                  return els;
                },
                readout: (p) => { const { m, err } = fifthIn(p.n); return `Mejor quinto: **${m}** de ${p.n} pasos, con un descuento de **${err.toFixed(2)}** centavos`; },
                goal: (p) => p.n > 12 && fifthIn(p.n).err < 1,
                hint: r`Prueba los siguientes convergentes de $\log_2 1.5$ después de $\frac{7}{12}$: $\frac{24}{41}$ y $\frac{31}{53}$.`,
                solution: { n: 41 },
              },
              explain: r`Con 12 notas, la quinta pierde 1,96 centavos; con 41 notas, 24 pasos están por sólo 0,48 centavos, y 53 notas funcionan aún mejor (0,07 centavos). Estos son los denominadores de los próximos convergentes. En el medio, 29 billetes se sitúan a 1,49 céntimos, pero nada llega a 1 céntimo hasta el 41.`,
            },
          ],
          recap: [
            "Las reglas de los años bisiestos se aproximan a 0,24219 con convergentes como 1/4 y 8/33.",
            "El calendario juliano se desplaza un día cada 128 años.",
            "La escala de 12 notas proviene del convergente 7/12 de log₂(3/2).",
          ],
        },
        {
          id: 'golden',
          title: "El número más irracional",
          summary: "φ y girasoles",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Una fracción continua de unos",
              body: r`La proporción áurea $\varphi = \frac{1 + \sqrt5}{2}$ tiene la fracción continua más simple de todas: $[1; 1, 1, 1, \dots]$. Sus convergentes son razones de los números de Fibonacci, $\frac21, \frac32, \frac53, \frac85, \dots$.

Dado que todos sus términos son lo más pequeños posible, cada convergente es sólo una mejora modesta con respecto al anterior: $\varphi$ es el número más difícil de aproximar por fracciones. En este sentido preciso, es el número **más irracional**.`,
            },
            {
              type: 'numeric',
              title: "Autosimilar",
              prompt: r`$x = [2; 2, 2, 2, \dots]$ satisface $x = 2 + \frac1x$, porque la cola después del primer término es nuevamente $x$. ¿Qué es $x$? (3 decimales).`,
              answer: 1 + Math.SQRT2,
              tol: 0.002,
              wrong: [{ v: Math.SQRT2, tol: 0.002, why: r`Ese es $[1; 2, 2, \dots]$. Éste comienza con 2.` }, { v: 2.5, tol: 0.01, why: r`Eso es $2 + \frac12$, solo los dos primeros términos. Resuelve $x^2 = 2x + 1$.` }],
              hint: r`Multiplicar por $x$: $x^2 - 2x - 1 = 0$. Toma la raíz positiva.`,
              explain: r`$x^2 - 2x - 1 = 0$ da $x = 1 + \sqrt2 \approx 2.414$. El mismo truco en $\varphi = 1 + \frac{1}{\varphi}$ se aplica a $\varphi^2 = \varphi + 1$, por lo que $\varphi = \frac{1 + \sqrt5}{2}$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Semillas de embalaje",
              prompt: r`Un girasol añade semillas una a la vez, cada una girada en un ángulo fijo con respecto a la anterior y un poco más hacia afuera. Encuentra el ángulo de giro que empaquete las semillas de manera uniforme, sin espacios ni radios rectos. (Pista: es $360°$ dividido por $\varphi^2$).`,
              widget: {
                kind: 'graph', xmin: -1.1, xmax: 1.1, ymin: -1.1, ymax: 1.1, grid: false, axes: false, equal: true, maxWidth: 400,
                params: { ang: { min: 130, max: 145, step: 0.1, value: 135, label: "ángulo de giro", color: 'amber', format: (v) => `${v.toFixed(1)}°` } },
                extra: ({ plot, p, s }) => {
                  let d = '';
                  for (let i = 1; i <= 400; i++) {
                    const rr = Math.sqrt(i / 400), a = (i * p.ang * Math.PI) / 180;
                    d += `M${plot.X(rr * Math.cos(a)).toFixed(1)} ${plot.Y(rr * Math.sin(a)).toFixed(1)}h0`;
                  }
                  return [s('path', { d, stroke: 'var(--amber)', 'stroke-width': 9, 'stroke-linecap': 'round' })];
                },
                readout: (p) => (Math.abs(p.ang - GOLDEN) < 0.06 ? `${p.ang.toFixed(1)}°: el ángulo áureo. Las semillas se empaquetan uniformemente.` : `${p.ang.toFixed(1)}°: ${Math.abs(p.ang - GOLDEN) < 1 ? "Ya casi llegamos, pero persisten espirales de brechas" : "las semillas se alinean en los radios, dejando espacios"}`),
                goal: (p) => Math.abs(p.ang - GOLDEN) < 0.06,
                hint: r`$\frac{360°}{\varphi^2} = \frac{360°}{2.618} \approx 137.5°$.`,
                solution: { ang: 137.5 },
              },
              explain: r`El **ángulo dorado**, sobre $137.5°$. Si el ángulo fuera una simple fracción de una vuelta completa, como $\frac{3}{8}$ o $360°$, las semillas se alinearían en 8 radios con espacios entre ellos. Debido a que $\varphi$ se aproxima tan mal mediante fracciones, el ángulo áureo nunca se alinea, esparciendo las semillas de manera uniforme. Las espirales visibles vienen en números de Fibonacci (a menudo 34 y 55, o 55 y 89), los denominadores de los convergentes de $\varphi$.`,
            },
            {
              type: 'numeric',
              title: "Radios",
              prompt: r`En un ángulo de giro de exactamente $135°$, que es $\frac38$ de una vuelta completa, las semillas se alinean en radios rectos. ¿Cuántos radios?`,
              unit: "radios",
              answer: 8,
              wrong: [{ v: 3, why: r`Después de 8 semillas, el patrón ha girado exactamente $3 \times 360°$, por lo que la semilla 9 aterriza en línea con la semilla 1. Cuenta las distintas direcciones.` }],
              explain: r`Todas las semillas $1, 9, 17, \dots$ apuntan en la misma dirección, desde $8 \times 135° = 3 \times 360°$. Entonces hay 8 direcciones, 8 radios, con espacios entre ellos. Cualquier ángulo racional $\frac{p}{q}$ de una vuelta da radios $q$; Los ángulos irracionales evitan esto y el ángulo áureo lo evita mejor.`,
            },
            {
              type: 'explain',
              title: "Teorema de hurwitz",
              body: r`¿Qué tan cerca pueden llegar las fracciones de un número irracional $x$? En 1891 Adolf Hurwitz demostró que infinitas fracciones satisfacen
$$\left| x - \frac{p}{q} \right| < \frac{1}{\sqrt5\, q^2},$$
y que $\sqrt5$ no puede ser reemplazado por nada más grande. El número que detiene cualquier mejora es $\varphi$ (y los números cuyas fracciones continuas terminan en 1). Cualquier otro irracional permite mejores aproximaciones. Ése es el significado preciso de "muy irracional".`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Diez unos",
              prompt: r`$[1] = 1$, $[1; 1] = 2$, $[1; 1, 1] = \frac32$, $[1; 1, 1, 1] = \frac53$. ¿Cuál es el numerador de $[1; 1, 1, \dots, 1]$ con **diez** unos (en términos más bajos)?`,
              answer: 89,
              wrong: [{ v: 55, why: "Ese es el denominador. El valor es una proporción de números de Fibonacci consecutivos." }, { v: 144, why: "Uno demasiado avanzado: con 4 unos obtienes 5/3, así que con 10 unos…" }],
              hint: "Con k unos obtienes F(k+1)/F(k): 1/1, 2/1, 3/2, 5/3, 8/5,…",
              explain: r`Con los $k$ el valor es $\frac{F_{k+1}}{F_k}$, por lo que diez unos dan $\frac{89}{55} = 1.61818\ldots$, ya dentro de $0.00004$ de $\varphi$. Cada nuevo término solo invierte la fracción y suma 1, lo que convierte $\frac{F_{k+1}}{F_k}$ en $\frac{F_{k+2}}{F_{k+1}}$.`,
            },
          ],
          recap: [
            r`$\varphi = [1; 1, 1, \dots]$, con convergentes del ratio de Fibonacci.`,
            "Los términos totalmente pequeños hacen de φ el número más difícil de aproximar: el “más irracional”.",
            "El ángulo dorado (≈137,5°) empaqueta las semillas de girasol de manera uniforme.",
          ],
        },
      ],
    },
    {
      title: "Patrones más profundos",
      summary: "Raíces cuadradas, fracciones de Farey, engranajes y eclipses.",
      lessons: [
        {
          id: 'roots',
          title: "Raíces cuadradas y Pell",
          summary: "Patrones que se repiten para siempre",
          icon: 'sigma',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Pelar √2",
              body: r`$\sqrt2 = 1.414\ldots$, por lo que toda su parte es 1 y el resto es $\sqrt2 - 1$. El siguiente paso de una fracción continua invierte el resto.`,
              prompt: r`¿Qué es $\dfrac{1}{\sqrt2 - 1}$?`,
              choices: [
                { t: r`$\sqrt2 + 1$`, ok: true },
                { t: r`$\sqrt2 - 1$`, why: r`Multiplica arriba y abajo por $\sqrt2 + 1$: la parte inferior se convierte en $(\sqrt2-1)(\sqrt2+1) = 2 - 1 = 1$.` },
                { t: r`$\frac{1}{\sqrt2} + 1$`, why: r`Los recíprocos no se dividen así en una resta. Multiplica arriba y abajo por $\sqrt2 + 1$.` },
                { t: r`$2\sqrt2$`, why: r`$2\sqrt2 \approx 2.83$, pero $\frac{1}{0.414} \approx 2.414$.` },
              ],
              hint: r`Deshágase de la raíz en la parte inferior: multiplique arriba y abajo por $\sqrt2 + 1$. La parte inferior se convierte en $(\sqrt2 - 1)(\sqrt2 + 1) = 2 - 1 = 1$.`,
              explain: r`$\dfrac{1}{\sqrt2 - 1} = \dfrac{\sqrt2 + 1}{(\sqrt2 - 1)(\sqrt2 + 1)} = \sqrt2 + 1 = 2.414\ldots$ Su parte entera es 2 y su resto es $\sqrt2 - 1$ **otra vez**. Entonces el proceso se repite para siempre: $\sqrt2 = [1; 2, 2, 2, \dots]$.`,
            },
            {
              type: 'explain',
              title: "Patrones periódicos",
              body: r`Cada raíz cuadrada de un número entero (que no es un cuadrado perfecto) tiene una fracción continua que eventualmente se repite:
$$\sqrt3 = [1;\, \overline{1, 2}\,], \qquad \sqrt7 = [2;\, \overline{1, 1, 1, 4}\,], \qquad \sqrt{13} = [3;\, \overline{1, 1, 1, 1, 6}\,].$$
El bloque repetido siempre termina en el doble del primer término y el resto del bloque se lee igual al revés.

::: key
**Teorema de Lagrange** (1770): una fracción continua finalmente se repite exactamente cuando el número resuelve una ecuación cuadrática con coeficientes de números enteros.
:::

Compara decimales, que se repiten exactamente para las fracciones. Las fracciones continuas alcanzan un nivel más.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el patrón",
              prompt: r`$\sqrt5 = 2.236\ldots = [2; \overline{a}\,]$ repite un solo término. ¿Qué es $a$?`,
              answer: 4,
              wrong: [{ v: 2, why: "El bloque repetido termina en el doble del primer término." }, { v: 1, why: r`$\frac{1}{\sqrt5 - 2} = \sqrt5 + 2 = 4.236\ldots$` }],
              hint: r`Voltear el resto: $\frac{1}{\sqrt5 - 2}$. Multiplica arriba y abajo por $\sqrt5 + 2$.`,
              explain: r`$\frac{1}{\sqrt5 - 2} = \sqrt5 + 2 = 4.236\ldots$, cuyo resto vuelve a ser $\sqrt5 - 2$. Entonces $\sqrt5 = [2; 4, 4, 4, \dots]$, y el término repetido es $2 \times 2 = 4$, como promete la regla.`,
            },
            {
              type: 'explain',
              title: "La ecuación de Pell.",
              body: r`Mira los convergentes de $\sqrt2$: $\frac11, \frac32, \frac75, \frac{17}{12}, \frac{41}{29}, \dots$ y calcule $x^2 - 2y^2$:
$$3^2 - 2\cdot 2^2 = 1, \quad 7^2 - 2 \cdot 5^2 = -1, \quad 17^2 - 2\cdot 12^2 = 1, \quad \ldots$$
Debido a que los convergentes están tan cerca de $\sqrt2$, $x^2 - 2y^2$ sigue siendo pequeño y, como es un número entero, debe ser $\pm 1$.

La ecuación $x^2 - n y^2 = 1$ se llama **ecuación de Pell**. Sus soluciones de números enteros siempre acechan entre los convergentes de $\sqrt n$. Los matemáticos indios, Brahmagupta en el siglo VII y Bhāskara II en el XII, tenían métodos para resolverlo siglos antes que Europa.`,
            },
            {
              type: 'interactive',
              kicker: "Explora",
              title: "Buscando soluciones",
              body: r`Elige $n$ para ver la fracción continua de $\sqrt n$ y la solución más pequeña de $x^2 - n y^2 = 1$ (con $y \ge 1$). Algunas son pequeñas, otras son enormes. Encuentra el $n$ hasta 30 cuyo $x$ más pequeño sea mayor que **1000**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 11, grid: false, axes: false, height: 230,
                params: { n: { min: 2, max: 30, step: 1, value: 7, label: 'n', color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const d = sqrtCF(p.n);
                  if (!d) return [s('text', { x: plot.X(6), y: plot.Y(5.5), class: 'lbl', 'text-anchor': 'middle', text: `${p.n} es un cuadrado perfecto: √${p.n} = ${Math.sqrt(p.n)} exactamente` })];
                  const terms = [d.a0, ...d.per, ...d.per, ...d.per].slice(0, 11);
                  return terms.flatMap((t, i) => {
                    const h = Math.min(10, t), rep = i > 0, col = rep ? (((i - 1) % d.per.length) === d.per.length - 1 ? 'fl-coral' : 'fl-teal') : 'fl-muted';
                    return [
                      s('rect', { x: plot.X(i + 0.6), y: plot.Y(h), width: plot.X(1.4) - plot.X(0.6), height: plot.Y(0) - plot.Y(h), rx: 3, class: col }),
                      s('text', { x: plot.X(i + 1), y: plot.Y(h) - 6, class: 'tick', 'text-anchor': 'middle', text: String(t) }),
                    ];
                  });
                },
                readout: (p) => {
                  const d = sqrtCF(p.n);
                  if (!d) return "Elige un número que no sea un cuadrado perfecto.";
                  return r`$\sqrt{${p.n}} = [${d.a0};\, \overline{${d.per.join(', ')}}\,]$ · solución más pequeña $x = ${d.x}$, $y = ${d.y}$`;
                },
                goal: (p) => { const d = sqrtCF(p.n); return !!d && d.x > 1000n; },
                solution: { n: 29 },
              },
              hint: "Los bloques largos y repetidos tienden a dar grandes soluciones. Prueba los números cuyos bloques parecen más irregulares.",
              explain: r`$n = 29$: la solución más pequeña es $9801^2 - 29 \times 1820^2 = 1$. (Su vecino $n = 13$ da $649^2 - 13 \times 180^2 = 1$.) En 1657, Fermat desafió a los matemáticos a resolver $x^2 - 61y^2 = 1$; la solución más pequeña es $x = 1{,}766{,}319{,}049$, $y = 226{,}153{,}980$ y Bhāskara II ya la había encontrado en 1150.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La siguiente solución",
              prompt: r`Las soluciones de $x^2 - 2y^2 = 1$ se pueden multiplicar: si $(x + y\sqrt2)$ proviene de una solución, también lo hacen sus poderes. De $3 + 2\sqrt2$ y $17 + 12\sqrt2$, ¿qué es $x$ en la siguiente solución, $(17 + 12\sqrt2)(3 + 2\sqrt2)$?`,
              answer: 99,
              wrong: [{ v: 51, why: r`No olvide el término $12\sqrt2 \times 2\sqrt2 = 48$.` }, { v: 41, why: r`$41^2 - 2 \times 29^2 = -1$, no $+1$. Multiplica los corchetes.` }, { v: 70, why: "Ese es tu. La pregunta pide x." }],
              hint: r`$(17 + 12\sqrt2)(3 + 2\sqrt2) = 51 + 34\sqrt2 + 36\sqrt2 + 24 \times 2$.`,
              explain: r`$51 + 48 = 99$ y $34 + 36 = 70$, dando $99 + 70\sqrt2$. Verificar: $99^2 - 2 \times 70^2 = 9801 - 9800 = 1$. Y $\frac{99}{70} = 1.4142857$, un convergente de $\sqrt2$ con una precisión de 5 dígitos. La ecuación de Pell tiene infinitas soluciones, todas potencias del más pequeño.`,
            },
          ],
          recap: [
            r`Las raíces cuadradas tienen fracciones continuas repetidas, como $\sqrt2 = [1; 2, 2, 2, \dots]$.`,
            "Lagrange: eventualmente periódica ⇔ raíz de una cuadrática con coeficientes de números enteros.",
            "Los convergentes de √n resuelven la ecuación de Pell x² − ny² = ±1.",
            "Todas las soluciones de x² − ny² = 1 son potencias del más pequeño.",
          ],
        },
        {
          id: 'farey',
          title: "Fracciones de Farey",
          summary: "Vecinos, mediantes y círculos de besos",
          icon: 'grip',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Aprieta uno en",
              prompt: r`¿Qué fracción con el **menor denominador posible** se encuentra estrictamente entre $\frac13$ y $\frac12$? Ingrese su denominador.`,
              answer: 5,
              wrong: [{ v: 6, why: r`$\frac26 = \frac13$ y $\frac36 = \frac12$ se ubican en los extremos, no entre ellos. Prueba con denominadores más pequeños.` }, { v: 4, why: r`Las monedas de veinticinco centavos saltan de $\frac14$ (demasiado pequeño) directamente a $\frac24 = \frac12$.` }, { v: 12, why: r`$\frac{5}{12}$ funciona, pero un denominador más pequeño también.` }],
              hint: r`$\frac13 \approx 0.333$ y $\frac12 = 0.5$. Prueba cada denominador por turno: ¿hay una fracción con los 2 inferiores entre ellos? ¿Con los 3 últimos? 4? 5?`,
              explain: r`$\frac25 = 0.4$. Ninguna fracción con denominador 2, 3 o 4 cabe entre $0.333\ldots$ y $0.5$. Observa que $\frac25 = \frac{1 + 1}{3 + 2}$: agregue las partes superiores y agregue las partes inferiores. Esta forma "incorrecta" de sumar fracciones resulta ser exactamente la correcta aquí.`,
            },
            {
              type: 'explain',
              title: "Sucesiones de Farey y mediantes",
              body: r`Enumera todas las fracciones entre 0 y 1 con denominador como máximo 5, en orden. Esta es la **secuencia de Farey** $F_5$:
$$\tfrac01,\ \tfrac15,\ \tfrac14,\ \tfrac13,\ \tfrac25,\ \tfrac12,\ \tfrac35,\ \tfrac23,\ \tfrac34,\ \tfrac45,\ \tfrac11$$

::: key
Los vecinos $\frac ab < \frac cd$ en una secuencia de Farey siempre satisfacen $bc - ad = 1$, y la primera fracción que aparece entre ellos, a medida que crecen los denominadores, es su **mediante** $\dfrac{a + c}{b + d}$.
:::

Verificar: $\frac13$ y $\frac25$ dan $3 \times 2 - 1 \times 5 = 1$. A partir de $\frac01$ y $\frac11$ e insertando mediantes para siempre se produce cada fracción exactamente una vez, en términos más bajos (el **árbol de Stern-Brocot**).`,
            },
            {
              type: 'numeric',
              title: "Cuéntalos",
              prompt: r`¿Cuántas fracciones hay en la secuencia de Farey $F_6$ (incluidas $\frac01$ y $\frac11$)?`,
              answer: 13,
              wrong: [{ v: 11, why: r`Ese es $F_5$. Suma los nuevos sextos en términos más bajos.` }, { v: 16, why: r`$\frac26$, $\frac36$ y $\frac46$ se simplifican a fracciones que ya están en la lista. Sólo $\frac16$ y $\frac56$ son nuevos.` }],
              explain: r`$F_5$ tiene 11 fracciones. Los nuevos en términos más bajos son $\frac16$ y $\frac56$, por lo que $F_6$ tiene 13. En general, pasar de $F_{n-1}$ a $F_n$ suma fracciones $\varphi(n)$, el número de números enteros por debajo de $n$ que no comparten ningún factor con él.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Círculos de Ford",
              body: r`Sobre cada fracción $\frac pq$ (en términos más bajos), dibuja un círculo apoyado en la recta numérica con radio $\frac{1}{2q^2}$. Levante el denominador más grande y observe.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.06, xmax: 1.06, ymin: -0.1, ymax: 0.56, grid: false, axes: false, maxWidth: 600,
                params: { N: { min: 1, max: 12, step: 1, value: 5, label: "mayor denominador", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const cols = ['blue', 'coral', 'teal', 'amber', 'violet', 'pink'];
                  const els = [s('line', { x1: plot.X(-0.06), x2: plot.X(1.06), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  for (let q = 1; q <= p.N; q++) for (let k = 0; k <= q; k++) {
                    if (gcd(k, q) !== 1) continue;
                    const r0 = 1 / (2 * q * q), c = cols[(q - 1) % cols.length];
                    els.push(s('circle', { cx: plot.X(k / q), cy: plot.Y(r0), r: plot.X(r0) - plot.X(0), class: `fl-${c}-soft`, stroke: `var(--${c})`, 'stroke-width': 1.5 }));
                    if (q <= 5) els.push(s('text', { x: plot.X(k / q), y: plot.Y(-0.06), class: 'tick', 'text-anchor': 'middle', text: `${k}/${q}` }));
                  }
                  return els;
                },
                readout: (p) => `$F_{${p.N}}$ tiene fracciones **${fareySize(p.N)}**. Los círculos nunca se superponen; Los vecinos siempre se tocan.`,
              },
              after: r`Dos círculos de Ford se tocan exactamente cuando sus fracciones son vecinas de Farey ($bc - ad = 1$), y el círculo más grande que encaja en el espacio entre dos círculos en contacto se encuentra sobre su mediante. Las fracciones que se aproximan a $x$ tienen círculos grandes cerca de $x$, por lo que caminar hasta $x$ a través de los círculos traza sus convergentes.`,
            },
            {
              type: 'mcq',
              title: "En la brecha",
              prompt: r`El Ford da vueltas sobre el $\frac38$ y el $\frac25$. ¿El círculo de qué fracción es el más grande que cabe en el espacio entre ellos?`,
              cols: 2,
              choices: [
                { t: r`$\frac{5}{13}$`, ok: true },
                { t: r`$\frac{1}{2}$`, why: r`$\frac12$ no está entre $\frac38 = 0.375$ y $\frac25 = 0.4$.` },
                { t: r`$\frac{7}{18}$`, why: r`$\frac{7}{18}$ está en el hueco, pero no es el mediante, y su círculo es más pequeño que el de $\frac{5}{13}$.` },
                { t: r`$\frac{31}{80}$`, why: r`Ese es el promedio de las dos fracciones. Su denominador es grande, por lo que su círculo es pequeño.` },
              ],
              explain: r`El mediante: $\frac{3 + 2}{8 + 5} = \frac{5}{13}$. Comprueba que son vecinos: $8 \times 2 - 3 \times 5 = 1$. La fracción con el denominador más pequeño en el espacio tiene el círculo más grande, y ese es siempre el mediante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Promedio de bateo",
              body: r`Una estadística de cricket o béisbol se muestra como decimal y el valor verdadero es alguna fracción $\frac{\text{aciertos}}{\text{intentos}}$.`,
              prompt: r`La tasa de éxito de un jugador está estrictamente entre $0.31$ y $0.32$. ¿Cuál es el menor número de intentos que podrían haber hecho?`,
              answer: 16,
              wrong: [{ v: 3, why: r`$\frac13 = 0.333$ está por encima de $0.32$.` }, { v: 13, why: r`$\frac{4}{13} = 0.3077$ está justo debajo de $0.31$.` }, { v: 19, why: r`$\frac{6}{19} = 0.3158$ funciona, pero un denominador más pequeño también.` }, { v: 100, why: "La tasa podría ser una fracción con un denominador mucho menor que 100." }],
              hint: r`Comience desde vecinos alrededor del intervalo, como $\frac{3}{10} < \frac13$, y tome mediantes, manteniendo el lado que contenga el intervalo.`,
              explain: r`Toma mediantes hacia el intervalo: $\frac{3}{10}, \frac13 \to \frac{4}{13} = 0.3077$ (demasiado pequeño); $\frac{4}{13}, \frac13 \to \frac{5}{16} = 0.3125$. Está dentro, por lo que la respuesta es 16 intentos (5 aciertos). La búsqueda de mediantes, en realidad un paseo por el árbol de Stern-Brocot, siempre encuentra la fracción con el denominador más pequeño en un intervalo, y es el mismo cálculo que encontrar una fracción continua.`,
            },
          ],
          recap: [
            "La secuencia de Farey Fₙ enumera todas las fracciones en [0, 1] con denominador ≤ n.",
            "Los vecinos a/b < c/d satisfacen bc − ad = 1; la primera fracción entre ellas es la mediante (a+c)/(b+d).",
            "Los círculos de Ford de fracciones vecinas se tocan y nunca se superponen.",
            "Los mediantes encuentran la fracción más simple en cualquier intervalo.",
          ],
        },
        {
          id: 'machines',
          title: "Engranajes, escaleras y eclipses",
          summary: "Fracciones continuas en máquinas y cielos.",
          icon: 'clock',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "El planetario de Huygens",
              body: r`En 1680, Christiaan Huygens diseñó un planetario mecánico para la Academia Francesa. Según sus cifras, el puntero de la Tierra gira $29.42545\ldots$ veces por cada giro de Saturno. Un par de engranajes debe producir esto: un engranaje pequeño en el eje de la Tierra impulsa un engranaje grande en el eje de Saturno, y la relación de sus dientes determina la relación de velocidad. Los dientes vienen en números enteros y un engranaje pequeño no puede tener demasiados. Encuentra un par, con **como máximo 20 dientes** en el engranaje pequeño, dentro de $0.004$ de la relación real.`,
              widget: {
                kind: 'graph', xmin: 29.355, xmax: 29.495, ymin: -1, ymax: 1, grid: false, axes: false, height: 180,
                params: {
                  q: { min: 5, max: 20, step: 1, value: 10, label: "dientes de engranaje pequeños", color: 'blue' },
                  p: { min: 100, max: 600, step: 1, value: 300, label: "dientes de engranaje grandes", color: 'coral' },
                },
                extra: ({ plot, p, s }) => {
                  const v = p.p / p.q, x = Math.max(29.362, Math.min(29.488, v));
                  const ticks = [29.36, 29.38, 29.4, 29.42, 29.44, 29.46, 29.48].flatMap((t) => [
                    s('line', { x1: plot.X(t), x2: plot.X(t), y1: plot.Y(-0.25), y2: plot.Y(-0.1), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    s('text', { x: plot.X(t), y: plot.Y(-0.25) + 16, class: 'tick', 'text-anchor': 'middle', text: t.toFixed(2) }),
                  ]);
                  return [
                    s('line', { x1: plot.X(29.355), x2: plot.X(29.495), y1: plot.Y(-0.1), y2: plot.Y(-0.1), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }),
                    ...ticks,
                    s('line', { x1: plot.X(SATURN), x2: plot.X(SATURN), y1: plot.Y(-0.8), y2: plot.Y(0.8), stroke: 'var(--amber)', 'stroke-width': 3 }),
                    s('text', { x: plot.X(SATURN), y: plot.Y(0.85), class: 'tick', 'text-anchor': 'middle', text: "objetivo" }),
                    s('circle', { cx: plot.X(x), cy: plot.Y(0.25), r: 8, class: x === v ? 'fl-blue' : 'fl-muted' }),
                    x !== v ? s('text', { x: plot.X(x), y: plot.Y(0.6), class: 'tick', 'text-anchor': v < 29.36 ? 'start' : 'end', text: v < 29.36 ? "← fuera de la escala" : "fuera de escala →" }) : null,
                  ];
                },
                readout: (p) => r`$\frac{${p.p}}{${p.q}} = ${(p.p / p.q).toFixed(5)}$, error $${Math.abs(p.p / p.q - SATURN).toFixed(5)}$`,
                goal: (p) => Math.abs(p.p / p.q - SATURN) < 0.004,
                hint: "Para cada engranaje pequeño, el mejor engranaje grande tiene aproximadamente 29,43 veces más dientes. Prueba cada marcha pequeña del 5 al 20.",
                solution: { q: 7, p: 206 },
              },
              explain: r`$\frac{206}{7} = 29.42857$, con error $0.0031$. Huygens usó exactamente estos engranajes: 7 dientes que impulsan 206. Su relación exacta $\frac{77708431}{2640858}$ tiene la fracción continua $[29; 2, 2, 1, 5, 1, 4, \dots]$, con convergentes $29, \frac{59}{2}, \frac{147}{5}, \frac{206}{7}, \frac{1177}{40}, \dots$, por lo que $\frac{206}{7}$ es convergente, y ningún engranaje pequeño con 25 dientes o menos funciona mejor. Huygens describió el uso de fracciones continuas exactamente para este propósito.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una escalera de resistencias",
              body: r`Construye una escalera con resistencias $1\,\Omega$ idénticas: cada sección agrega una resistencia a lo largo de la parte superior y un peldaño hasta el riel inferior. Añade secciones y observe la resistencia total entre los dos terminales de la izquierda.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9.6, ymin: 0, ymax: 3, grid: false, axes: false, height: 230,
                params: { n: { min: 1, max: 6, step: 1, value: 1, label: "secciones", color: 'amber' } },
                extra: ({ plot, p, s }) => {
                  const T = plot.Y(2.4), B = plot.Y(0.6), els = [];
                  const X = (k) => plot.X(0.6 + 1.4 * k);
                  for (let k = 0; k < p.n; k++) {
                    els.push(s('polyline', { points: zigzag(X(k), T, X(k + 1), T), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                    els.push(s('polyline', { points: zigzag(X(k + 1), T, X(k + 1), B), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                  }
                  els.push(s('line', { x1: plot.X(0.3), x2: X(0), y1: T, y2: T, stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  els.push(s('line', { x1: plot.X(0.3), x2: X(p.n), y1: B, y2: B, stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  for (const y of [T, B]) els.push(s('circle', { cx: plot.X(0.3), cy: y, r: 6, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  return els;
                },
                readout: (p) => { const [a, b] = ladder(p.n); return r`$R = ${b === 1 ? a : `\frac{${a}}{${b}}`}\,\Omega = ${(a / b).toFixed(5)}\,\Omega$`; },
              },
              after: r`Las resistencias son $2, \frac53, \frac{13}{8}, \frac{34}{21}, \frac{89}{55}, \frac{233}{144}$: ratios de números de Fibonacci nuevamente. Cada nueva sección pone una resistencia en serie ($+1$) con otra en paralelo, y dos resistencias $1$ y $R$ en paralelo dan $\frac{1}{1 + 1/R}$. Entonces la escalera calcula una fracción continua: $R = 1 + \cfrac{1}{1 + \cfrac{1}{1 + \cdots}}$.`,
            },
            {
              type: 'numeric',
              title: "Una escalera sin fin",
              prompt: r`Si la escalera continuara para siempre, agregar una sección más en la parte delantera no la cambiaría, así que $R = 1 + \dfrac{R}{1 + R}$. ¿Qué es $R$, en ohmios? (3 decimales).`,
              unit: 'Ω',
              answer: (1 + Math.sqrt(5)) / 2,
              tol: 0.002,
              wrong: [{ v: 2, why: "Esa es una sola sección. Más tramos bajan un poco la resistencia." }, { v: 0.618, tol: 0.002, why: "Eso es 1/φ. El total debe ser mayor que la resistencia de 1 Ω en el frente, que está en serie con todo lo demás." }],
              hint: r`Multiplica ambos lados por $1 + R$: $R + R^2 = 1 + 2R$.`,
              explain: r`$R^2 - R - 1 = 0$, entonces $R = \frac{1 + \sqrt5}{2} = \varphi \approx 1.618\,\Omega$. Una escalera infinita de resistencias idénticas tiene la proporción áurea como resistencia. Las redes de escaleras como este modelan las líneas de transmisión y las fibras nerviosas de su cuerpo.`,
            },
            {
              type: 'explain',
              title: "Temporadas de eclipses",
              body: r`Un eclipse solar necesita una Luna nueva (que regresa cada **mes sinódico**, 29,530589 días) mientras la Luna cruza el plano de la órbita de la Tierra (lo que hace cada **mes dracónico**, 27,212221 días). Los eclipses se repiten cuando un número entero de cada uno cabe casi exactamente en el mismo tiempo, por lo que necesitamos fracciones cercanas a
$$\frac{29.530589}{27.212221} = 1.0851958\ldots = [1; 11, 1, 2, 1, 4, \dots].$$
Sus convergentes son $1, \frac{12}{11}, \frac{13}{12}, \frac{38}{35}, \frac{51}{47}, \dots$: los meses dracónicos $12$ están cerca de los meses sinódicos $11$, y así sucesivamente.`,
            },
            {
              type: 'numeric',
              title: "Dieciocho años",
              prompt: r`Los astrónomos babilónicos notaron que los eclipses se repiten después de 223 meses sinódicos. ¿Cuántos años son eso? (Utilice 29,530589 días por mes y 365,25 días por año).`,
              unit: "años",
              answer: (223 * 29.530589) / 365.25,
              tol: 0.02,
              wrong: [{ v: 223 / 12, tol: 0.05, why: "Un año es un poco más de 12 meses sinódicos (aproximadamente 12,37)." }],
              explain: r`$223 \times 29.530589 = 6585.32$ días, unos 18 años y 11 días. Este es el ciclo **saros**. Debido al tercio restante del día, cada repetición ocurre aproximadamente 8 horas más tarde, por lo que se ve aproximadamente a un tercio de la distancia alrededor del mundo hacia el oeste.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encuentra los saros",
              prompt: r`El término después de $\ldots, 2, 1$ en $[1; 11, 1, 2, 1, 4, \dots]$ es 4. Usando los convergentes $\frac{38}{35}$ y $\frac{51}{47}$, ¿cuál es el numerador del siguiente convergente (el número de meses dracónicos)?`,
              answer: 242,
              wrong: [{ v: 89, why: r`Eso usa un término de 1. El término es 4: $4 \times 51 + 38$.` }, { v: 223, why: "Ese es el denominador (meses sinódicos). El numerador cuenta los meses dracónicos." }, { v: 204, why: r`No olvides agregar el numerador antes: $4 \times 51 + 38$.` }],
              hint: r`Nuevo numerador $= 4 \times 51 + 38$; nuevo denominador $= 4 \times 47 + 35$.`,
              explain: r`$4 \times 51 + 38 = 242$ y $4 \times 47 + 35 = 223$: 242 meses dracónicos (días $6585.36$) coinciden con 223 meses sinódicos (días $6585.32$) en una hora. Ese convergente es el saros. El término grande 4 es la razón por la que funciona tan bien, al igual que el 292 en la expansión del $\pi$ hace que el $\frac{355}{113}$ sea tan bueno.`,
            },
          ],
          recap: [
            "Los trenes de engranajes necesitan relaciones de dientes de números enteros: los convergentes dan las mejores (Huygens 206/7).",
            "Una escalera de resistencias calcula una fracción continua; la escalera infinita da φ ohmios.",
            "Los eclipses se repiten cuando se alinean números enteros de dos tipos de meses: nuevamente convergentes.",
            "El saros, 223 sinódicos = 242 meses dracónicos ≈ 18 años 11 días, es convergente.",
          ],
        },
      ],
    },
  ],
};
