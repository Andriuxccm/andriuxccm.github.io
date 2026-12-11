import { fix } from '../lib/svg.js';

const r = String.raw;
const TAU = 2 * Math.PI;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f1 = (v) => fix(v, 1);
const f2 = (v) => fix(v, 2);

// ── widgets ──────────────────────────────────────────────

// Longitudinal wave: rows of air "molecules" that only jiggle back and forth.
const airWave = {
  kind: 'graph', xmin: 0, xmax: 12, ymin: -2.6, ymax: 2.7, grid: false, axes: false, height: 330,
  animate: { param: 't', speed: 1, autoplay: true },
  params: { t: { min: 0, max: 1e9, step: 0.001, value: 0, slider: false } },
  curves: [{ f: (x, p) => -1.55 - 0.75 * Math.cos((TAU / 4) * x - TAU * 0.5 * p.t), color: 'coral' }],
  extra: ({ plot, p, s }) => {
    const els = [];
    const k = TAU / 4, w = TAU * 0.5, A = 0.32;
    for (let row = 0; row < 6; row++) {
      const y = 0.25 + row * 0.42;
      for (let i = 0; i <= 48; i++) {
        const x0 = i * 0.25 + (row % 2 ? 0.125 : 0);
        const x = x0 + A * Math.sin(k * x0 - w * p.t);
        const tagged = row === 3 && i === 20;
        els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: tagged ? 7 : 4, class: tagged ? 'fl-coral' : 'fl-blue', opacity: tagged ? 1 : 0.75 }));
      }
    }
    els.push(s('text', { x: plot.X(0.15), y: plot.Y(-0.45), class: 'lbl', text: "presión de aire" }));
    els.push(s('line', { x1: plot.X(0), x2: plot.X(12), y1: plot.Y(-1.55), y2: plot.Y(-1.55), class: 'st-muted', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }));
    return els;
  },
  ready: true,
};

// Doppler: wavefronts from a moving source. M = source speed / sound speed.
const DOP = { c: 1.4, T: 0.36, x0: -4, tmax: 5 };
const doppler = {
  kind: 'graph', equal: true, xmin: -6.5, xmax: 6.5, ymin: -3.2, ymax: 3.2, grid: false, axes: false, maxWidth: 640,
  animate: { param: 't', speed: 1, max: DOP.tmax, autoplay: true },
  params: {
    t: { min: 0, max: DOP.tmax, step: 0.001, value: 0, slider: false },
    M: { min: 0, max: 1.4, step: 0.1, value: 0.5, label: r`$v_s / v$`, color: 'coral', format: (v) => v.toFixed(1) },
  },
  extra: ({ plot, p, s }) => {
    const els = [];
    const px = (u) => plot.X(u) - plot.X(0);
    const xs = (t) => DOP.x0 + p.M * DOP.c * t;
    for (let k = 0; k * DOP.T <= p.t; k++) {
      const tk = k * DOP.T;
      const R = DOP.c * (p.t - tk);
      els.push(s('circle', { cx: plot.X(xs(tk)), cy: plot.Y(0), r: px(R), fill: 'none', class: 'st-blue', 'stroke-width': 2, opacity: Math.max(0.2, 1 - R / 9) }));
    }
    els.push(s('circle', { cx: plot.X(xs(p.t)), cy: plot.Y(0), r: 10, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 3 }));
    for (const [x, t] of [[-6, "detrás"], [6, "adelante"]]) {
      els.push(s('circle', { cx: plot.X(x), cy: plot.Y(-2.6), r: 8, class: 'fl-ink' }));
      els.push(s('text', { x: plot.X(x), y: plot.Y(-2.6) - 16, 'text-anchor': 'middle', class: 'lbl', text: t }));
    }
    return els;
  },
  readout: (p) => {
    if (p.M === 0) return r`Fuente en reposo: todos escuchan la verdadera frecuencia $f$.`;
    if (p.M >= 1) return r`¡Más rápido que el sonido! Los frentes de onda se acumulan formando un **cono de choque**: un boom sónico.`;
    return r`delante: $\dfrac{f}{1 - ${f1(p.M)}} = ${f2(1 / (1 - p.M))}f$ $\quad$ detrás: $\dfrac{f}{1 + ${f1(p.M)}} = ${f2(1 / (1 + p.M))}f$`;
  },
};

// Standing waves in a pipe: open–open or closed–open. Shows how far the air moves.
const pipe = {
  kind: 'graph', xmin: -0.8, xmax: 10.8, ymin: -2.2, ymax: 2.2, grid: false, axes: false, height: 280,
  animate: { param: 't', speed: 1, autoplay: true },
  params: {
    t: { min: 0, max: 1e9, step: 0.001, value: 0, slider: false },
    m: { min: 1, max: 4, step: 1, value: 1, label: "modo", color: 'blue', format: (v) => `${v}` },
    closed: { min: 0, max: 1, step: 1, value: 0, label: "extremo izquierdo", color: 'coral', format: (v) => (v ? "cerrado" : 'open') },
  },
  extra: ({ plot, p, s }) => {
    const L = 10;
    const n = p.closed ? 2 * p.m - 1 : p.m;
    const env = (x) => (p.closed ? Math.sin((n * Math.PI * x) / (2 * L)) : Math.cos((n * Math.PI * x) / L));
    const osc = Math.cos(TAU * 0.6 * p.t);
    const els = [];
    els.push(s('rect', { x: plot.X(0), y: plot.Y(1.5), width: plot.X(L) - plot.X(0), height: plot.Y(-1.5) - plot.Y(1.5), class: 'fl-surface', stroke: 'var(--ink)', 'stroke-width': 3 }));
    if (p.closed) els.push(s('rect', { x: plot.X(0) - 10, y: plot.Y(1.5), width: 10, height: plot.Y(-1.5) - plot.Y(1.5), class: 'fl-ink' }));
    // air columns: vertical "slices" of air that slide back and forth
    for (let i = 0; i <= 40; i++) {
      const x0 = (i / 40) * L;
      const x = x0 + 0.22 * env(x0) * osc;
      els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(1.3), y2: plot.Y(-1.3), class: 'st-blue', 'stroke-width': 2, opacity: 0.6 }));
    }
    // envelope
    for (const sgn of [1, -1]) {
      let d = '';
      for (let i = 0; i <= 120; i++) {
        const x = (i / 120) * L;
        d += `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(sgn * 1.15 * Math.abs(env(x))).toFixed(1)}`;
      }
      els.push(s('path', { d, fill: 'none', class: 'st-coral', 'stroke-width': 3 }));
    }
    els.push(s('text', { x: plot.X(L / 2), y: plot.Y(-1.9), 'text-anchor': 'middle', class: 'lbl', text: "contorno del coral: qué tan lejos se mueve el aire (ancho = mucho, comprimido = nada)" }));
    return els;
  },
  readout: (p) => {
    const n = p.closed ? 2 * p.m - 1 : p.m;
    return p.closed ? r`cerrado-abierto: $f = ${n}\cdot\dfrac{v}{4L}$ (armónico ${n})` : r`abierto-abierto: $f = ${n}\cdot\dfrac{v}{2L}$ (armónico ${n})`;
  },
};

// Two tones played together: simple ratios make short repeating patterns.
const INTERVALS = [
  ["al unísono", 1, 1], ["Octava", 2, 1], ["quinto perfecto", 3, 2], ["cuarto perfecto", 4, 3], ["Tercera mayor", 5, 4], ["tritono", 45, 32],
];
const intervals = {
  kind: 'graph', xmin: 0, xmax: 4, ymin: -2.3, ymax: 2.3, grid: false, axes: false, height: 260,
  params: { i: { min: 0, max: 5, step: 1, value: 2, label: "intervalo", color: 'violet', format: (v) => INTERVALS[v][0] } },
  curves: [{ f: (x, p) => Math.sin(TAU * x) + Math.sin((TAU * INTERVALS[p.i][1] * x) / INTERVALS[p.i][2]), color: 'violet' }],
  extra: ({ plot, p, s }) => {
    const q = INTERVALS[p.i][2];
    const els = [];
    for (let k = q; k < 4 + 1e-9; k += q) els.push(s('line', { x1: plot.X(k), x2: plot.X(k), y1: plot.Y(2.2), y2: plot.Y(-2.2), class: 'st-muted', 'stroke-width': 2, 'stroke-dasharray': '6 6' }));
    return els;
  },
  readout: (p) => {
    const [name, a, b] = INTERVALS[p.i];
    return b <= 4
      ? r`${name}: relación $${a}:${b}$. La onda combinada se repite cada ${b === 1 ? "ciclo" : `Ciclos ${b}`} de la nota más baja.`
      : r`${name}: relación $${a}:${b}$. Se necesitan ciclos ${b} para repetirse, por lo que suena tenso.`;
  },
  ready: true,
};

// Sabine reverberation: hall volume 20,000 m³, hard surfaces 400 m² sabins, panels absorb 80%
const rt60 = (S) => (0.161 * 20000) / (400 + 0.8 * S);
// interaural time difference (ms) for a source at angle th (degrees from straight ahead), ears 0.2 m apart
const itd = (th) => ((0.2 * Math.sin((th * Math.PI) / 180)) / 343) * 1000;

export default {
  id: 'sound',
  subject: 'physics',
  title: "Sonido y audición",
  level: "Intermedio",
  cover: 'sound',
  tagline: "Ondas de presión, decibelios, efecto Doppler, música, salas de conciertos y cómo tus oídos localizan los sonidos.",
  description: r`El sonido es una onda de presión que atraviesa el aire. Descubra qué tan rápido viaja, por qué el volumen se mide en decibelios, por qué una sirena que pasa baja de tono, cómo las flautas y los clarinetes eligen sus notas, por qué algunos pares de notas suenan bien juntas, cómo se afinan las salas de conciertos y cómo dos oídos le dicen de dónde proviene un sonido.`,
  prereq: "Ondas y oscilaciones",
  chapters: [
    {
      title: "¿Qué es el sonido?",
      summary: "Un apretón viajero.",
      lessons: [
        {
          id: 'pressure-waves',
          title: "Ondas de presión",
          summary: "Compresiones, rarefacciones y tono.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Aprieta en el aire",
              body: r`Un cono de altavoz empuja y tira del aire que tiene delante. Observa las moléculas (azul). Las regiones abarrotadas son **compresiones**, donde la presión es un poco más alta. Las regiones dispersas son **rarezas**, donde es un poco más bajo.`,
              widget: airWave,
              after: r`Sigue la molécula de coral. Solo se mueve hacia adelante y hacia atrás alrededor de un punto, pero el **patrón** de apretones se desplaza hacia la derecha. La curva de coral muestra la presión.`,
            },
            {
              type: 'mcq',
              title: "¿Qué tipo de ola?",
              prompt: r`En una onda sonora en el aire, ¿en qué dirección se mueven las moléculas?`,
              choices: [
                { t: "De ida y vuelta, a lo largo de la dirección en la que viaja la onda.", ok: true },
                { t: "Arriba y abajo, en la dirección en que viaja la onda.", why: "Esa es una onda transversal, como una onda en una cuerda. El sonido en el aire empuja en la dirección del viaje." },
                { t: "Junto con la ola, desde la fuente hasta el oído", why: "Las moléculas permanecen más o menos donde están. Sólo viaja el patrón de presión." },
              ],
              explain: r`El sonido en el aire es una onda **longitudinal**: las moléculas oscilan en la dirección en que viaja la onda. Una onda en una cuerda es **transversa**: la cuerda se mueve en ángulo recto con respecto a la onda.`,
            },
            {
              type: 'mcq',
              title: "En el espacio",
              prompt: r`Un astronauta en una caminata espacial deja caer una llave sobre un panel metálico a 2 m de distancia. ¿Qué oye un segundo astronauta que flota cerca?`,
              choices: [
                { t: "Nada: el sonido necesita algo por lo que viajar", ok: true },
                { t: "Un leve sonido metálico", why: "Entre los astronautas casi no hay aire: no hay nada que apretar, por lo que no se transmite ningún sonido." },
                { t: "Un ruido metálico fuerte, porque nada lo absorbe.", why: "En primer lugar, no hay nada para llevarlo. El sonido es una onda en un material." },
              ],
              explain: r`El sonido es una onda de presión **en un material**: gas, líquido o sólido. El espacio está casi vacío, por lo que el sonido no puede atravesarlo. (Si el astronauta tocara el panel, sentiría el sonido metálico a través del metal y su traje).`,
            },
            {
              type: 'explain',
              title: "Tono y frecuencia",
              body: r`La cantidad de compresiones que llegan cada segundo es la **frecuencia** $f$, medida en hercios (Hz). Escuchamos la frecuencia como **tono**: una frecuencia más alta significa una nota más alta.

Los jóvenes oyen aproximadamente entre **20 Hz** y **20 000 Hz**, y el tope del rango disminuye con la edad. Como para cualquier onda, velocidad = frecuencia × longitud de onda:
$$v = f\lambda$$`,
            },
            {
              type: 'numeric',
              title: "Del susurro al concierto de rock",
              prompt: r`Un susurro equivale a unos 30 dB y un concierto de rock a unos 110 dB. Cada 10 dB es un factor de 10 en intensidad. El concierto es $10^{n}$ veces más intenso: ¿qué es $n$?`,
              answer: 8,
              explain: r`$\frac{110 - 30}{10} = 8$, es decir, cien millones de veces la intensidad. Nuestros oídos manejan este enorme rango respondiendo de forma aproximadamente logarítmica, razón por la cual los decibelios funcionan tan bien.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Longitud de onda",
              prompt: r`El sonido viaja a unos 343 m/s en el aire. ¿Cuál es la longitud de onda del sonido más bajo que los humanos pueden oír (20 Hz)?`,
              lhs: r`$\lambda =$`,
              unit: 'm',
              answer: 17.15,
              tol: 0.2,
              wrong: [{ v: 6860, why: r`$\lambda = v / f$: divide, no multipliques.` }, { v: 0.058, tol: 0.002, why: r`Ese es $f / v$. La longitud de onda es $v / f$.` }],
              explain: r`$\lambda = \dfrac{v}{f} = \dfrac{343}{20} \approx 17$ m: ¡más largo que un autobús! A 20.000 Hz mide sólo unos 1,7 cm. Ese enorme rango es la razón por la que los sonidos graves se desvían tan fácilmente alrededor de los edificios y por la que se necesita un altavoz grande para impulsar ondas largas.`,
            },
          ],
          recap: [
            "El sonido es una onda de presión longitudinal: compresiones y rarefacciones.",
            "Las moléculas se mueven en su lugar. El patrón viaja.",
            r`La frecuencia se escucha como tono. Los humanos escuchan entre 20 Hz y 20 kHz y $v = f\lambda$.`,
          ],
        },
        {
          id: 'speed-of-sound',
          title: "La velocidad del sonido",
          summary: "Truenos, ecos y sonar",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Haz una predicción",
              title: "¿Aire, agua o acero?",
              prompt: r`¿En qué material el sonido viaja más rápido?`,
              cols: 3,
              choices: [
                { t: "Acero", ok: true },
                { t: "agua", why: "El agua transporta el sonido a unos 1.500 m/s, pero el acero es mucho más rápido." },
                { t: "aire", why: "El aire es el más lento de los tres: unos 343 m/s." },
              ],
              hint: "El sonido viaja por cada partícula empujando a sus vecinas. Cuanto más rígidamente estén unidas las partículas entre sí, más rápido se transmitirá el empuje. ¿Qué material es el más rígido?",
              explain: r`Aproximadamente: **aire** 343 m/s, **agua** 1.500 m/s, **acero** 5.900 m/s. La velocidad depende de cuán **rígido** es el material (cuán fuerte empuja hacia atrás cuando se aprieta) en comparación con cuán **denso** es. El acero es denso, pero enormemente rígido.`,
            },
            {
              type: 'explain',
              title: "El aire caliente es más rápido.",
              body: r`En un gas, el sonido se transmite mediante moléculas que chocan entre sí, por lo que las moléculas más rápidas lo transportan más rápido. En aire cerca de la temperatura ambiente:
$$v \approx 331 + 0.6\,T \ \text{m/s}$$
donde $T$ es la temperatura en °C. A 20 °C eso da 343 m/s.`,
            },
            {
              type: 'numeric',
              title: "Un dia caluroso",
              prompt: r`¿Aproximadamente a qué velocidad viaja el sonido en el aire a 35 °C?`,
              lhs: r`$v \approx$`,
              unit: 'm/s',
              answer: 352,
              tol: 0.6,
              wrong: [{ v: 343, why: "Eso es a 20 °C. El aire más caliente es más rápido." }, { v: 366, why: r`Es $0.6 \times 35$, no $35$, agregado a 331.` }],
              explain: r`$331 + 0.6 \times 35 = 331 + 21 = 352$ m/s.`,
            },
            {
              type: 'numeric',
              title: "Cuenta el trueno",
              prompt: r`Ves un relámpago y escuchas el trueno 6 segundos después. ¿A qué distancia aproximadamente estuvo la huelga? (La luz llega casi instantáneamente. Utilice 343 m/s.)`,
              unit: 'km',
              answer: 2.058,
              tol: 0.1,
              wrong: [{ v: 1.03, tol: 0.05, why: "No lo reduzcas a la mitad: aquí el sonido solo viaja en una dirección, desde el rayo hasta ti." }, { v: 57, tol: 2, why: r`Distancia = velocidad × tiempo: $343 \times 6$ m, luego convertir a km.` }],
              explain: r`$343 \times 6 \approx 2{,}060$ m, unos **2 km**. Esa es la regla útil: **cuenta los segundos y divídelos por 3** para obtener kilómetros (o divide por 5 para millas).`,
            },
            {
              type: 'interactive',
              title: "Eco desde un acantilado",
              body: r`Aplaudes una vez frente a un acantilado. El rastro muestra el sonido en tu oído: el aplauso, luego su eco después de viajar hasta el acantilado y regresar a 343 m/s. Mueve el acantilado hasta que el eco llegue exactamente **0,5 s** después del aplauso.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: -1.2, ymax: 1.2, grid: false, height: 220, axes: { xlabel: "tiempo(s)", xticks: 0.1, yticks: 10 },
                params: { D: { min: 20, max: 170, step: 0.25, value: 50, label: "distancia al acantilado", color: 'teal', format: (v) => `${v.toFixed(2)} m` } },
                curves: [{ f: (t, p) => { const e = (2 * p.D) / 343, g = (u, a) => a * Math.exp(-((u / 0.006) ** 2)) * Math.cos(u * 900); return g(t - 0.02, 1) + g(t - 0.02 - e, 0.45); }, color: 'violet', width: 2, n: 900 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(0.52), x2: plot.X(0.52), y1: plot.Y(-1.1), y2: plot.Y(1.1), stroke: 'var(--teal)', 'stroke-dasharray': '4 4' })],
                readout: (p) => `ida y vuelta ${(2 * p.D).toFixed(1)} m · eco después de **${((2 * p.D) / 343).toFixed(3)} s**`,
                goal: (p) => Math.abs((2 * p.D) / 343 - 0.5) < 0.0015,
                hint: "En 0,5 s el sonido viaja 343 × 0,5 m, que es de ida y vuelta.",
                solution: { D: 85.75 },
              },
              explain: r`El sonido cubre $343 \times 0.5 = 171.5$ m, ida y vuelta, por lo que el acantilado está a unos **86 m** de distancia. Los murciélagos y el sonar utilizan la misma idea con retrasos mucho más cortos; Los ecos que llegan en aproximadamente 0,1 s se fusionan con el sonido original, por lo que sólo se escucha un eco distinto en las paredes a más de 17 m de distancia.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Soñar",
              prompt: r`Un barco envía un pulso de sonido directamente hacia abajo. El eco del fondo del mar regresa 2,0 s después. El sonido viaja a 1.500 m/s en el agua de mar. ¿Qué profundidad tiene el agua?`,
              unit: 'm',
              answer: 1500,
              tol: 5,
              wrong: [{ v: 3000, why: "El pulso viaja hacia abajo **y** atrás. La profundidad es la mitad de la distancia total." }, { v: 750, why: r`La distancia total es $1500 \times 2 = 3000$ m, por lo que la profundidad es la mitad.` }],
              explain: r`El eco viaja $1500 \times 2.0 = 3000$ m en total, hacia abajo y hacia atrás, por lo que la profundidad es **1.500 m**. Los murciélagos y los delfines utilizan el mismo truco, llamado **ecolocalización**.`,
            },
          ],
          recap: [
            "El sonido viaja a unos 343 m/s en el aire, 1.500 m/s en el agua y 5.900 m/s en el acero.",
            r`En el aire, $v \approx 331 + 0.6\,T$ m/s (T en °C).`,
            "Para un eco, el sonido hace un viaje de ida y vuelta, así que reduce a la mitad la distancia total.",
          ],
        },
      ],
    },
    {
      title: "Volumen y movimiento",
      summary: "Decibeles y Doppler.",
      lessons: [
        {
          id: 'decibels',
          title: "Decibeles",
          summary: "¿Por qué el volumen es logarítmico?",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Intensidad",
              body: r`**Intensidad** $I$ es la potencia sonora que atraviesa cada metro cuadrado, en W/m². Un sonido se propaga sobre una esfera y el área de la esfera crece como $4\pi d^2$. Entonces:
$$I = \frac{P}{4\pi d^2}$$
Duplica tu distancia y la intensidad cae a **un cuarto**: una **ley del cuadrado inverso**.`,
            },
            {
              type: 'explain',
              title: "Una gama enorme",
              body: r`Tus oídos manejan un rango asombroso: el sonido más fuerte que puedes soportar es más de **un billón** ($10^{12}$) de veces más intenso que el más débil que puedes escuchar. Para controlar ese rango, utilizamos una escala logarítmica, el **decibelio** (dB):
$$L = 10 \log_{10}\!\left(\frac{I}{I_0}\right), \qquad I_0 = 10^{-12}\ \text{W/m}^2$$

| sonido | Nivel |
|---|---|
| Umbral de audiencia | 0dB |
| biblioteca tranquila | 30dB |
| conversación normal | 60dB |
| Tráfico intenso | 80dB |
| concierto de rock | 110dB |
| Umbral de dolor | alrededor de 130 dB |

::: key
Cada **+10 dB** significa **10×** la intensidad. La exposición prolongada por encima de aproximadamente 85 dB puede dañar permanentemente su audición.
:::`,
            },
            {
              type: 'numeric',
              title: "Compara dos sonidos",
              prompt: r`¿Cuántas veces más intenso es un sonido de 90 dB que uno de 60 dB?`,
              unit: '×',
              answer: 1000,
              wrong: [{ v: 30, why: r`Los decibeles son logarítmicos: cada +10 dB multiplica la intensidad por 10.` }, { v: 1.5, why: r`No es la relación $90/60$. Cada paso de 10 dB es un factor de 10.` }, { v: 3, why: r`Tres pasos de 10 dB son $10 \times 10 \times 10$, no 3.` }],
              explain: r`La diferencia es de 30 dB, que son tres pasos de 10 dB, por lo que $10 \times 10 \times 10 = 1000\times$ es la intensidad.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Alejándose",
              body: r`Un altavoz produce 100 dB a 1 m. Arrastra el punto para alejarte de él.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 16.5, ymin: 70, ymax: 104, grid: 2, gridY: 5, height: 320, axes: { xlabel: "distancia (m)", ylabel: 'dB' },
                params: { d: { min: 1, max: 16, step: 0.5, value: 2, slider: false } },
                curves: [{ f: (x) => 100 - 20 * Math.log10(x), from: () => 1, color: 'blue' }],
                points: [{ x: (p) => p.d, y: (p) => 100 - 20 * Math.log10(p.d), drag: { x: 'd' }, color: 'coral' }],
                extra: ({ plot, s }) => [1, 2, 4, 8, 16].map((d) => s('circle', { cx: plot.X(d), cy: plot.Y(100 - 20 * Math.log10(d)), r: 4, class: 'fl-ink' })),
                readout: (p) => r`en ${f1(p.d)} m: $I$ es $\tfrac{1}{${f2(p.d * p.d)}}$ de su valor a 1 m, $L = ${f1(100 - 20 * Math.log10(p.d))}$ dB`,
              },
              after: r`Mira los puntos negros a 1, 2, 4, 8 y 16 m. Cada vez que **duplica** la distancia, el nivel cae aproximadamente **6 dB** (un cuarto de la intensidad). Caminar de 1 ma 16 m sólo te llevará de 100 dB a 76 dB.`,
            },
            {
              type: 'mcq',
              title: "Añadir un segundo altavoz",
              prompt: r`En tu posición, cada altavoz por separado produce 80 dB. Los dos reproducen ruidos independientes cuyas intensidades se suman. ¿Qué nivel medirás si funcionan a la vez?`,
              cols: 2,
              choices: [
                { t: "Alrededor de 83 dB", ok: true },
                { t: "160dB", why: "Los decibeles no suman. Las intensidades sí lo hacen, y duplicar la intensidad añade sólo unos 3 dB." },
                { t: "90dB", why: "+10 dB necesita 10 veces la intensidad, por lo que necesitarías diez altavoces." },
                { t: "80dB", why: "La intensidad realmente se duplica, por lo que el nivel sube un poco." },
              ],
              explain: r`Al sumar dos intensidades iguales de fuentes no correlacionadas se obtiene el doble de intensidad y $10\log_{10} 2 \approx 3$ dB. Entonces el nivel pasa a ser **83 dB**. Los oídos también son logarítmicos: para sonar aproximadamente *el doble de fuerte*, necesitas alrededor de +10 dB, ¡para lo cual se necesitan diez parlantes!`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "De la fórmula",
              prompt: r`Un sonido tiene intensidad $10^{-5}$ W/m². ¿Cuál es su nivel en decibeles?`,
              unit: 'dB',
              answer: 70,
              wrong: [{ v: -50, why: r`Divide primero por $I_0 = 10^{-12}$: $\frac{10^{-5}}{10^{-12}} = 10^{7}$.` }, { v: 7, why: r`$\log_{10}(10^7) = 7$, pero no olvides multiplicar por 10.` }, { v: 17, why: r`$10^{-5} / 10^{-12} = 10^{-5 - (-12)} = 10^{7}$.` }],
              explain: r`$\dfrac{I}{I_0} = \dfrac{10^{-5}}{10^{-12}} = 10^{7}$. Entonces $L = 10 \times \log_{10}(10^7) = 10 \times 7 = 70$ dB: una aspiradora ruidosa.`,
            },
          ],
          recap: [
            r`La intensidad cae como $1/d^2$: duplica la distancia y el nivel cae alrededor de 6 dB.`,
            r`$L = 10\log_{10}(I/I_0)$. Cada +10 dB es 10 veces la intensidad y +3 dB es el doble.`,
            "Por encima de unos 85 dB, una exposición prolongada puede dañar la audición.",
          ],
        },
        {
          id: 'doppler',
          title: "El efecto Doppler",
          summary: "¿Por qué las sirenas cambian de tono?",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Haz una predicción",
              title: "Una sirena que pasa",
              prompt: r`Una ambulancia pasa corriendo a tu lado. ¿Cómo suena el tono de su sirena cuando se acerca y luego se aleja?`,
              choices: [
                { t: "Más alto al acercarse, más bajo al alejarse", ok: true },
                { t: "Baja al acercarte, sube al alejarte", why: "Es al revés: las olas se acumulan delante de la ambulancia." },
                { t: "Lo mismo en todas partes; solo cambia el volumen", why: "El tono realmente cambia. Probablemente hayas escuchado el clásico \"neee-yowww\"." },
              ],
              explain: r`Este es el **efecto Doppler**. Veamos por qué sucede.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Olas agrupadas",
              body: r`La fuente de coral envía un frente de onda a intervalos regulares. Cada uno se propaga a la velocidad del sonido desde el punto **donde fue emitido**. Ajusta la velocidad de la fuente.`,
              widget: doppler,
              after: r`Delante de la fuente, los frentes de onda están comprimidos: longitud de onda más corta, frecuencia más alta. Detrás, están separados. Empuje la velocidad más allá de 1,0 y la fuente superará sus propias ondas: se acumulan en un **cono de choque**, que se escucha como un **estruendo sónico**.`,
            },
            {
              type: 'explain',
              title: "La formula",
              body: r`Para una fuente que se mueve a una velocidad $v_s$ (con el aire y el oyente quietos), la frecuencia que se escucha es
$$f' = f\,\frac{v}{v \mp v_s}$$
Utiliza **menos** cuando la fuente se acerque (un denominador más pequeño da un tono más alto) y **más** cuando se aleje. Aquí $v$ es la velocidad del sonido.`,
            },
            {
              type: 'numeric',
              title: "Acercándose",
              prompt: r`Una sirena emite 600 Hz y se mueve hacia usted a 40 m/s. Considera que la velocidad del sonido es 340 m/s. ¿Qué frecuencia escuchas?`,
              unit: 'Hz',
              answer: 680,
              tol: 1,
              wrong: [{ v: 640, why: "No puedes simplemente agregar la velocidad a la frecuencia. Usa la fórmula." }, { v: 536.8, tol: 1, why: "Esa es la frecuencia en retroceso. Acercarse significa menos: 340 − 40." }, { v: 670.6, tol: 1, why: r`Ése es $600 \times \frac{380}{340}$, la fórmula para un **oyente** en movimiento. Para una fuente en movimiento, utilice $\frac{v}{v - v_s}$.` }],
              explain: r`$f' = 600 \times \dfrac{340}{340 - 40} = 600 \times \dfrac{340}{300} = 680$ Hz.`,
            },
            {
              type: 'numeric',
              title: "Retrocediendo",
              prompt: r`Una vez que ha pasado, todavía moviéndose a 40 m/s, ¿qué frecuencia escuchas?`,
              unit: 'Hz',
              answer: 536.8,
              tol: 1,
              wrong: [{ v: 520, why: r`No restes 80 Hz. Utilice $f' = f\frac{v}{v + v_s}$.` }, { v: 680, why: "Eso es mientras se acerca. Alejarse utiliza más: 340 + 40." }],
              explain: r`$f' = 600 \times \dfrac{340}{380} \approx 537$ Hz. El tono baja de 680 Hz a 537 Hz a medida que pasa: ¡unos cuatro semitonos!`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Más allá del sonido",
              prompt: r`Los astrónomos ven que la luz de una galaxia distante se ha desplazado hacia el **rojo** (longitudes de onda más largas). ¿Qué les dice eso?`,
              choices: [
                { t: "La galaxia se aleja de nosotros", ok: true },
                { t: "La galaxia se acerca a nosotros", why: "Las fuentes que se acercan se desplazan hacia longitudes de onda más cortas, hacia el azul." },
                { t: "La galaxia es muy caliente.", why: "La temperatura cambia el color de una estrella, pero un cambio de líneas espectrales conocidas es un efecto Doppler." },
              ],
              explain: r`El efecto Doppler también funciona con la luz. Una fuente que se aleja extiende sus ondas, desplazando líneas espectrales conocidas hacia el rojo: un **corrimiento al rojo**. Edwin Hubble utilizó corrimientos al rojo para mostrar que las galaxias distantes se están alejando de nosotros, la primera evidencia de que el universo se está expandiendo. (Los radares de la policía utilizan la misma idea con las ondas de radio).`,
            },
          ],
          recap: [
            "Una fuente en movimiento aprieta sus ondas hacia adelante y las estira hacia atrás.",
            r`$f' = f\,\dfrac{v}{v \mp v_s}$: menos al acercarse, más al alejarse.`,
            "Más rápido que el sonido significa un cono de choque (estruendo sónico). La luz muestra el mismo efecto que el corrimiento al rojo y al azul.",
          ],
        },
      ],
    },
    {
      title: "La física de la música",
      summary: "Tuberías y armonía.",
      lessons: [
        {
          id: 'pipes',
          title: "Pipas e instrumentos de viento",
          summary: "Tuberías abiertas y cerradas.",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Ondas estacionarias en el aire",
              body: r`Una flauta o un tubo de órgano es una columna de aire. El sonido rebota hacia adelante y hacia atrás en su interior, y solo encajan ciertas longitudes de onda, formando **ondas estacionarias**, como en la cuerda de una guitarra. Las reglas al final:

- En un extremo **abierto**, el aire puede moverse libremente: movimiento máximo (un **antinodo**).
- En un extremo **cerrado**, la pared detiene el aire: no hay movimiento (un **nodo**).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Modos de una tubería",
              body: r`Las líneas azules son trozos de aire que se deslizan hacia adelante y hacia atrás. Prueba ambos tipos de finales y recorra los modos.`,
              widget: pipe,
              after: r`**Abierto-abierto**: la fundamental se ajusta a media longitud de onda, $L = \lambda/2$, por lo que se permite $f_1 = \dfrac{v}{2L}$, y **cada** múltiplo de $1, 2, 3, \dots$ de $f_1$.
**Cerrado-abierto**: la fundamental se ajusta solo a un cuarto de longitud de onda, $L = \lambda/4$, por lo que $f_1 = \dfrac{v}{4L}$, y solo se permiten múltiplos **impares** de $1, 3, 5, \dots$.`,
            },
            {
              type: 'numeric',
              title: "Una tubería abierta",
              prompt: r`Un tubo de órgano abierto en ambos extremos tiene 0,50 m de largo. Toma $v = 340$ m/s. ¿Cuál es su frecuencia fundamental?`,
              unit: 'Hz',
              answer: 340,
              tol: 1,
              wrong: [{ v: 170, why: r`Esa es la fórmula de tubo cerrado $v/4L$. Para una tubería abierta, $f_1 = v/2L$.` }, { v: 680, why: r`$f_1 = \frac{v}{2L} = \frac{340}{1.0}$.` }],
              explain: r`$f_1 = \dfrac{v}{2L} = \dfrac{340}{2 \times 0.50} = 340$ Hz.`,
            },
            {
              type: 'numeric',
              title: "Cerrar un extremo",
              prompt: r`Ahora se cierra el mismo tubo de 0,50 m por un extremo. ¿Cuál es su fundamental ahora?`,
              unit: 'Hz',
              answer: 170,
              tol: 1,
              wrong: [{ v: 340, why: "Cerrar un extremo cambia el ajuste: ahora un cuarto de longitud de onda abarca la tubería." }, { v: 680, why: r`La longitud de onda obtiene **longer** ($4L$ en lugar de $2L$), por lo que la frecuencia va **down**.` }],
              explain: r`$f_1 = \dfrac{v}{4L} = \dfrac{340}{2.0} = 170$ Hz: una octava más baja. Cerrar un extremo duplica la longitud de onda fundamental.`,
            },
            {
              type: 'numeric',
              title: "Una flauta para C medio",
              prompt: r`Una flauta se comporta como un tubo abierto en ambos extremos, con $f = \frac{v}{2L}$ fundamental. ¿Cuánto tiempo debe durar para tocar el Do central (262 Hz), con $v = 343$ m/s? (Centímetros, 1 decimal.)`,
              unit: 'cm',
              answer: 343 / (2 * 262) * 100,
              tol: 0.2,
              explain: r`$L = \frac{343}{2 \times 262} \approx 65.5$ cm, cerca de la longitud de sonido de una flauta de concierto real. Abrir agujeros acorta el tubo efectivo y aumenta el tono.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La siguiente nota",
              prompt: r`Un tubo cerrado por un extremo tiene una fundamental de 100 Hz. ¿Cuál es la siguiente frecuencia en la que resuena?`,
              cols: 2,
              choices: [
                { t: "300Hz", ok: true },
                { t: "200Hz", why: "Una tubería cerrada-abierta sólo permite armónicos impares, por lo que faltan 2 × 100 Hz." },
                { t: "150Hz", why: "Los armónicos son múltiplos enteros de la fundamental." },
                { t: "400Hz", why: "Sólo múltiplos impares: 1×, 3×, 5×…" },
              ],
              explain: r`Sólo encajan los armónicos impares: 100, **300**, 500 Hz... Un clarinete se comporta aproximadamente como un tubo cerrado-abierto. Por eso, cuando un intérprete **sobresopla**, un clarinete salta una duodécima parte (3 veces la frecuencia), mientras que una flauta salta una octava (2 veces).`,
            },
          ],
          recap: [
            "Extremo abierto: el aire se mueve más (un antinodo). Extremo cerrado: el aire está quieto (un nodo).",
            r`Abierto–abierto: $f_n = n\dfrac{v}{2L}$, todos los armónicos.`,
            r`Cerrado-abierto: $f_n = n\dfrac{v}{4L}$, solo $n$ impar.`,
          ],
        },
        {
          id: 'harmony',
          title: "Armonía y escalas",
          summary: "Ratios, octavas y doce semitonos",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "La octava",
              body: r`Toca dos notas donde una tenga **exactamente el doble** de la frecuencia de la otra. Se combinan tan bien que suenan como "la misma nota, más aguda". Esa es una **octava**. El concierto A es 440 Hz; la A de arriba es de 880 Hz y la A de abajo es de 220 Hz.

Otras proporciones simples también suenan agradables (**consonante**): la **quinta perfecta** es $3:2$ y la **cuarta perfecta** es $4:3$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Ver consonancia",
              body: r`Este gráfico suma una nota baja y una nota más alta juntas. El eje horizontal cuenta los ciclos de la nota más baja.`,
              widget: intervals,
              after: r`Las proporciones simples forman una onda combinada que se repite rápidamente: las líneas discontinuas marcan cada repetición. Una relación como $45:32$ se repite solo después de 32 ciclos, y nuestros oídos lo perciben como tensión.`,
            },
            {
              type: 'numeric',
              title: "Una quinta perfecta",
              prompt: r`¿Qué frecuencia es una quinta justa ($3:2$) por encima de A = 440 Hz?`,
              unit: 'Hz',
              answer: 660,
              tol: 1,
              wrong: [{ v: 293.3, tol: 1, why: r`Eso es un quinto **abajo** ($440 \times \frac{2}{3}$). Arriba significa multiplicar por $\frac{3}{2}$.` }, { v: 1320, why: r`Ese es $3 \times 440$. Una proporción de $3:2$ significa multiplicar por $\frac32$.` }],
              explain: r`$440 \times \dfrac{3}{2} = 660$ Hz (la nota E).`,
            },
            {
              type: 'explain',
              title: "Temperamento igual",
              body: r`Un piano divide cada octava en **12 pasos iguales** (semitonos). "Igual" significa que cada paso multiplica la frecuencia por el mismo factor $s$. Doce pasos deben formar una octava:
$$s^{12} = 2 \quad\Rightarrow\quad s = \sqrt[12]{2} \approx 1.0595$$
Así, cada semitono eleva el tono aproximadamente un 6%.`,
            },
            {
              type: 'numeric',
              title: "Siete semitonos",
              prompt: r`Una quinta en un piano son 7 semitonos. ¿Cuál es su relación de frecuencia $2^{7/12}$? (3 decimales).`,
              answer: 1.498,
              tol: 0.0015,
              wrong: [{ v: 1.5, tol: 0.0004, why: "¡Cerrar! Pero el temperamento igualitario no es exactamente 3/2. Calcula 2^(7/12)." }, { v: 1.167, tol: 0.002, why: r`Ese es $\frac{7}{12} \times 2$. Necesitas $2$ elevado a la potencia $\frac{7}{12}$.` }],
              explain: r`$2^{7/12} \approx 1.4983$. Eso es sólo el 0,1% del $1.5$ puro: lo suficientemente cerca como para que casi nadie se dé cuenta. Este compromiso permite que un piano toque todas las teclas igualmente bien.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué no utilizar quintas puras?",
              prompt: r`Apila 12 quintas puras ($\times \tfrac32$ cada una) y deberías llegar a un C, 7 octavas arriba ($\times 2^7 = 128$). ¿Qué sucede realmente?`,
              choices: [
                { t: r`Te pasas ligeramente: $(3/2)^{12} \approx 129.7$`, ok: true },
                { t: r`Aterriza exactamente en 128`, why: r`$(3/2)^{12} = 3^{12}/2^{12} = 531441/4096 \approx 129.75$. Una potencia de 3 nunca puede igualar a una potencia de 2.` },
                { t: r`Te quedas corto: $(3/2)^{12} \approx 120$`, why: r`Calcúlelo: $1.5^{12} \approx 129.75$, que es un poco **más** que 128.` },
              ],
              explain: r`$(3/2)^{12} \approx 129.75$, aproximadamente un 1,4% por encima de 128. Esta brecha es la **coma pitagórica**. Debido a que $3^{12}$ es impar y $2^{19}$ es par, las quintas puras **nunca** pueden cerrar el círculo exactamente. El temperamento igual reduce cada quinta parte un poquito para repartir la brecha.`,
            },
          ],
          recap: [
            "Octava = 2:1, quinta = 3:2, cuarta = 4:3. Las proporciones simples suenan en consonante.",
            r`Temperamento igual: cada semitono multiplica la frecuencia por $\sqrt[12]{2} \approx 1.0595$.`,
            "Doce quintas puras sobrepasan las siete octavas (la coma pitagórica), por lo que la afinación es siempre un compromiso.",
          ],
        },
      ],
    },
    {
      title: "Habitaciones y oídos",
      summary: "Acústica y cómo localizamos los sonidos.",
      lessons: [
        {
          id: 'rooms',
          title: "Habitaciones y ecos",
          summary: "Salas de reverberación y conciertos.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "¿Eco o reverberación?",
              body: r`Grita a un acantilado y escuchas un **eco** distintivo: un reflejo que llega mucho después del original. En una habitación, el sonido se refleja en todas las superficies muchas veces y los reflejos se desdibujan formando una cola que se desvanece: **reverberación**.

Nuestros oídos fusionan reflejos que llegan aproximadamente a 0,1 s del sonido original. Los posteriores se escuchan como ecos separados.`,
            },
            { /*anim:sound*/
              type: 'explain',
              kicker: "Explora",
              title: "Un aplauso en una habitación",
              body: r`Un aplauso envía sonido en todas direcciones. Siga 90 fragmentos rebotando alrededor de una sala de 20 m × 12 m (visto desde arriba, ralentizado unas 25 veces). Cada vez que un bit golpea una pared, ésta absorbe el 15% de su energía, por lo que se desvanece.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 20.5, ymin: -0.5, ymax: 12.5, grid: false, axes: false,
                animate: { param: 't', speed: 1, max: 14, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const W = 20, H = 12, x0 = 5, y0 = 7, d = 14 * Math.min(p.t, 13), els = [];
                  // unfold the reflections: position along a wall pair is a triangle wave
                  const fold = (u, L) => { const m = ((u % (2 * L)) + 2 * L) % (2 * L); return m <= L ? m : 2 * L - m; };
                  const hits = (u, L) => Math.abs(Math.floor(u / L));
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(H), width: plot.X(W) - plot.X(0), height: plot.Y(0) - plot.Y(H), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 4 }));
                  for (let k = 0; k < 90; k++) {
                    const a = (2 * Math.PI * k) / 90 + 0.013, ux = x0 + d * Math.cos(a), uy = y0 + d * Math.sin(a);
                    const n = hits(ux, W) + hits(uy, H), e = 0.85 ** n;
                    els.push(s('circle', { cx: plot.X(fold(ux, W)), cy: plot.Y(fold(uy, H)), r: 3 + 3 * e, class: 'fl-coral', opacity: (0.15 + 0.85 * e).toFixed(2) }));
                  }
                  els.push(s('circle', { cx: plot.X(x0), cy: plot.Y(y0), r: 6, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => { const d = 14 * Math.min(p.t, 13), e = (() => { let tot = 0; for (let k = 0; k < 90; k++) { const a = (2 * Math.PI * k) / 90 + 0.013, n = Math.abs(Math.floor((5 + d * Math.cos(a)) / 20)) + Math.abs(Math.floor((7 + d * Math.sin(a)) / 12)); tot += 0.85 ** n; } return tot / 90; })(); return `${fix((1000 * d) / 343, 0)} ms después del aplauso · energía restante ${fix(100 * e, 1)}% (${fix(10 * Math.log10(e), 1)} dB)`; },
              },
              after: r`Al principio, el sonido llega como unos pocos reflejos claros, luego los fragmentos se dispersan en un lavado denso y uniforme que llena toda la habitación: **reverberación**. Cada rebote elimina la misma fracción de energía, por lo que el nivel de sonido cae la misma cantidad de decibeles en cada período de tiempo. El tiempo de reverberación $T_{60}$ es el tiempo que tarda en caer 60 dB: las habitaciones grandes (espacios largos entre rebotes) y las paredes duras (poco absorbida por rebote) suenan más tiempo.`,
            },
            {
              type: 'numeric',
              title: "Gritando en un acantilado",
              prompt: r`Te paras a 170 m de un acantilado y aplaudes. ¿Cuánto falta para que escuches el eco? (Velocidad del sonido 343 m/s; 2 decimales.)`,
              unit: 's',
              answer: 340 / 343,
              tol: 0.01,
              wrong: [{ v: 170 / 343, tol: 0.01, why: "El sonido tiene que ir hasta el acantilado **y volver**: 340 m." }],
              explain: r`$\frac{2 \times 170}{343} \approx 0.99$ s. Murciélagos y delfines utilizan la misma idea, con ultrasonido, para "ver" en la oscuridad: la ecolocalización.`,
            },
            {
              type: 'numeric',
              title: "Un eco distinto",
              prompt: r`Para escuchar un eco separado, éste debe llegar al menos 0,1 s después del original. ¿Cuál es la distancia mínima a la pared reflectante? (Metro más cercano.)`,
              unit: 'm',
              answer: 17,
              tol: 0.6,
              wrong: [{ v: 34, why: "En 0,1 s, el sonido viaja 34 m, pero eso es ida y vuelta." }],
              explain: r`$343 \times 0.1 = 34.3$ m ida y vuelta, por lo que la pared debe estar a unos **17 m** de distancia. En las habitaciones normales, los reflejos se mezclan con la reverberación.`,
            },
            {
              type: 'explain',
              title: "La fórmula de Sabine",
              body: r`En 1895, se le pidió al joven físico Wallace Sabine que arreglara la terrible acústica de una sala de conferencias de Harvard. Usando un cronómetro y cojines de asiento prestados, descubrió que el **tiempo de reverberación** (el tiempo que tarda un sonido en desvanecerse en 60 dB) es
$$T_{60} \approx \frac{0.161\,V}{A}$$
donde $V$ es el volumen de la habitación en m³ y $A$ es su **absorción** total: el área de cada superficie multiplicada por su coeficiente de absorción (0 para un reflector perfecto, 1 para una ventana abierta), sumados.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Diseñar una sala de conciertos.",
              prompt: r`Una nueva nave tiene un volumen de 20.000 m³. Sus superficies duras proporcionan 400 m² de absorción. Añade paneles fonoabsorbentes (coeficiente de absorción 0,8) hasta que el tiempo de reverberación sea de **2,0 segundos**, ideal para música orquestal.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3000, ymin: 0, ymax: 9, grid: 500, gridY: 1, height: 260, axes: { xlabel: "área de paneles (m²)", ylabel: "tiempo de reverberación (s)" },
                params: { S: { min: 0, max: 3000, step: 10, value: 200, slider: false } },
                curves: [{ f: (S) => rt60(S), color: 'violet', width: 3 }, { f: () => 2, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.S, y: (p) => rt60(p.S), drag: { x: 'S' }, color: 'coral' }],
                readout: (p) => r`${p.S} m² de paneles: $A = ${400 + 0.8 * p.S}$, $\;T_{60} = ${rt60(p.S).toFixed(2)}$ s`,
                goal: (p) => Math.abs(rt60(p.S) - 2) < 0.02,
                hint: r`Necesitas $A = \frac{0.161 \times 20000}{2} = 1610$ m².`,
                solution: { S: 1510 },
              },
              explain: r`$A = 1610$ m², es decir $0.8\,S = 1210$ y $S \approx 1510$ m² de paneles. El habla necesita un tiempo más corto (alrededor de 1 s) para que las palabras no se confundan; La música de órgano en una catedral se puede disfrutar durante 5 segundos o más.`,
            },
            {
              type: 'mcq',
              title: "Un salón vacío",
              prompt: r`Los músicos suelen encontrar que una sala de conciertos suena mucho más "boom" en un ensayo vacío que en la actuación nocturna. ¿Por qué?`,
              choices: [
                { t: "Los cuerpos y la ropa del público absorben mucho sonido, por lo que una sala llena tiene un tiempo de reverberación más corto.", ok: true },
                { t: "El sonido viaja más rápido en una sala vacía", why: "La velocidad del sonido apenas cambia. La absorción sí." },
                { t: "Los músicos tocan más fuerte en el ensayo.", why: "El tiempo de reverberación no depende del volumen: lo establece el volumen y la absorción." },
              ],
              explain: r`Cada persona absorbe aproximadamente medio metro cuadrado de sonido. Las buenas salas utilizan asientos tapizados que absorben tanto vacío como ocupado, por lo que los ensayos suenan como actuaciones.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Duplicando",
              prompt: r`Una habitación tiene un tiempo de reverberación de 1,2 s. Un arquitecto duplica su volumen (haciéndolo dos veces más alto) pero mantiene la misma absorción total. ¿Cuál es el nuevo tiempo de reverberación?`,
              unit: 's',
              answer: 2.4,
              wrong: [{ v: 0.6, why: r`$T_{60} \propto V$: más volumen significa una reverberación más larga.` }, { v: 1.2, why: "El volumen se ha duplicado, por lo que la hora cambia." }],
              explain: r`$T_{60} \propto \frac{V}{A}$, por lo que duplicar $V$ lo duplica a 2,4 s. (En realidad, el área adicional de la pared añadiría un poco de absorción.) Las grandes catedrales suenan durante tanto tiempo porque su volumen es enorme en comparación con sus superficies absorbentes.`,
            },
          ],
          recap: [
            "Las reflexiones en 0,1 s se mezclan con la reverberación; los posteriores son ecos.",
            r`Sabina: $T_{60} \approx 0.161\,V/A$.`,
            "Las salas de conciertos equilibran el volumen y la absorción para obtener unos 2 s.",
          ],
        },
        {
          id: 'ears',
          title: "Escuchar con dos oídos",
          summary: "¿Cómo sabes dónde está un sonido?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Dentro del oído",
              body: r`Los jóvenes oyen entre 20 Hz y 20.000 Hz aproximadamente. Dentro del oído interno, la **cóclea** con forma de caracol sostiene una membrana que vibra con más fuerza en diferentes lugares para diferentes frecuencias: notas altas cerca de su entrada, notas bajas en el otro extremo. Alrededor de 3.500 filas de células ciliadas a lo largo de él actúan como las teclas de un piano al revés, convirtiendo cada frecuencia en señales nerviosas.`,
            },
            {
              type: 'mcq',
              title: "Perdiendo las notas altas",
              prompt: r`Con la edad, casi todo el mundo pierde primero la audición en las frecuencias altas. ¿Qué explicación se ajusta al diseño de la cóclea?`,
              choices: [
                { t: "Las altas frecuencias se detectan cerca de la entrada de la cóclea, por donde pasa cada sonido y las células ciliadas son las que más se desgastan.", ok: true },
                { t: "Los sonidos de alta frecuencia son más silenciosos.", why: "Muchos son perfectamente ruidosos. El problema son las células ciliadas que los detectan." },
                { t: "El tímpano se vuelve más delgado", why: "La causa principal es el daño a las células ciliadas de la cóclea, que no vuelven a crecer." },
              ],
              explain: r`Cada onda de sonido pasa por la base de la cóclea, por lo que esas células ciliadas están expuestas a la mayor vibración durante toda la vida. Algunas tiendas han utilizado tonos agudos de "mosquito", alrededor de 17 kHz, que los adolescentes pueden oír pero la mayoría de los adultos no.`,
            },
            {
              type: 'explain',
              title: "Sincronización entre los oídos",
              body: r`Tus orejas están a unos 20 cm de distancia. Un sonido proveniente de su izquierda llega a su oído izquierdo un poco antes que a su oído derecho. Para una fuente en el ángulo $\theta$ desde el frente, la ruta adicional es aproximadamente $d\sin\theta$, por lo que la **diferencia de tiempo interaural** es
$$\Delta t \approx \frac{d \sin\theta}{v}$$
Su cerebro detecta diferencias tan pequeñas como 10 microsegundos, lo que le permite localizar un sonido con una precisión de uno o dos grados.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Dónde está?",
              prompt: r`Un sonido llega a tu oído derecho **0,3 milisegundos** antes que al izquierdo. Gira la fuente hasta que produzca ese retraso.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -1.6, ymax: 3, grid: false, axes: false, maxWidth: 420,
                params: { th: { min: 0, max: 90, step: 1, value: 60, label: "ángulo a la derecha", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s, arrow }) => {
                  const a = (p.th * Math.PI) / 180, R = plot.X(1) - plot.X(0);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('path', { d: `M${plot.X(-0.25)} ${plot.Y(0.95)} L${plot.X(0)} ${plot.Y(1.3)} L${plot.X(0.25)} ${plot.Y(0.95)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('ellipse', { cx: plot.X(-1.05), cy: plot.Y(0), rx: 8, ry: 16, class: 'fl-blue' }),
                    s('ellipse', { cx: plot.X(1.05), cy: plot.Y(0), rx: 8, ry: 16, class: 'fl-coral' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(2.8), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }),
                    arrow(plot.X(2.7 * Math.sin(a)), plot.Y(2.7 * Math.cos(a)), plot.X(1.3 * Math.sin(a)), plot.Y(1.3 * Math.cos(a)), { color: 'var(--violet)', width: 4, head: 13 }),
                    s('circle', { cx: plot.X(2.8 * Math.sin(a)), cy: plot.Y(2.8 * Math.cos(a)), r: 9, class: 'fl-violet' }),
                    s('text', { x: plot.X(0), y: plot.Y(0) + 5, 'text-anchor': 'middle', class: 'lbl', text: "tu" }),
                  ];
                },
                readout: (p) => r`fuente en ${p.th}°: el oído derecho avanza en $${itd(p.th).toFixed(3)}$ ms`,
                goal: (p) => Math.abs(itd(p.th) - 0.3) < 0.006,
                hint: r`Resuelve $\sin\theta = \frac{0.3 \times 10^{-3} \times 343}{0.2}$.`,
                solution: { th: 31 },
              },
              explain: r`$\sin\theta = \frac{0.0003 \times 343}{0.2} \approx 0.51$, entonces $\theta \approx 31°$ a la derecha. Su cerebro hace este cálculo continuamente, utilizando neuronas dedicadas en el tronco del encéfalo que comparan los tiempos de llegada.`,
            },
            {
              type: 'numeric',
              title: "El mayor retraso",
              prompt: r`¿Cuál es la mayor diferencia de tiempo interaural posible para un sonido directamente en un lado? Dáselo en microsegundos. (10 μs más cercano).`,
              unit: 'μs',
              answer: 580,
              tol: 10,
              wrong: [{ v: 0.58, tol: 0.01, why: "Eso es en milisegundos. Convertir a microsegundos." }],
              explain: r`$\frac{0.2}{343} \approx 0.00058$ s $\approx 580$ μs. Cada dirección está codificada como un retraso entre 0 y aproximadamente 0,6 ms.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde está el subwoofer?",
              prompt: r`Los sistemas de cine en casa tienen cinco o más altavoces pequeños colocados cuidadosamente alrededor de la habitación, pero un subwoofer de graves que puede ir a casi cualquier lugar. ¿Por qué?`,
              choices: [
                { t: "El sonido de baja frecuencia tiene longitudes de onda mucho más largas que la cabeza, por lo que tus oídos reciben pocas señales sobre su dirección.", ok: true },
                { t: "Los graves viajan más rápido que los agudos", why: "Todas las frecuencias viajan a la misma velocidad en el aire." },
                { t: "Los subwoofers son más ruidosos", why: "El volumen no ayuda a la localización. La longitud de onda larga es el problema." },
              ],
              explain: r`Las longitudes de onda de los graves tienen varios metros de largo, por lo que el sonido se curva alrededor de la cabeza y llega a ambos oídos casi por igual, con sólo pequeñas diferencias de fase. Para las frecuencias altas, su cabeza proyecta una "sombra de sonido", lo que también genera una diferencia de volumen.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Delante o detrás?",
              prompt: r`Un sonido de 30° a tu derecha delante y uno de 30° a tu derecha **detrás** de ti (a 150° desde el frente) producen exactamente la misma diferencia horaria. ¿Cómo los distingues?`,
              choices: [
                { t: "Los pliegues del filtro del oído externo suenan de manera diferente desde adelante y hacia atrás, y girar la cabeza cambia los retrasos.", ok: true },
                { t: "No se puede: el cerebro siempre adivina \"de frente\"", why: "A veces nos confundimos, pero los movimientos del oído externo y de la cabeza suelen resolverlo." },
                { t: "Los sonidos de atrás siempre son más silenciosos.", why: "No es confiable: las señales clave son la forma de la oreja y el movimiento de la cabeza." },
              ],
              explain: r`$\sin 30° = \sin 150°$, por lo que el tiempo por sí solo no puede distinguirlos: el **cono de confusión**. Las crestas del oído externo (el pabellón auricular) suenan de manera diferente según la dirección, y un pequeño giro de la cabeza cambia los dos retrasos de manera opuesta. El audio 3D de los auriculares imita estas señales del pabellón auricular.`,
            },
          ],
          recap: [
            "La cóclea asigna la frecuencia a la posición; Las altas frecuencias se desgastan primero.",
            r`Diferencia de tiempo interaural $\Delta t \approx d\sin\theta / v$, hasta aproximadamente 0,6 ms.`,
            "El bajo es difícil de localizar; los movimientos del oído externo y de la cabeza se resuelven de adelante hacia atrás.",
          ],
        },
      ],
    },
  ],
};
