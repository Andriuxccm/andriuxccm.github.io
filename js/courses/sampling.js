import { fix } from '../lib/svg.js';
const r = String.raw;
const FS = 10; // sample rate (Hz) in the aliasing demo
const alias = (f) => Math.abs(f - FS * Math.round(f / FS));
const quant = (v, bits) => {
  const L = 2 ** bits; // levels spread over [-1, 1]
  const step = 2 / (L - 1);
  return -1 + Math.round((v + 1) / step) * step;
};

const sinc = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
// a band-limited test signal (frequencies below 2 Hz), sampled at 4.5 Hz for the reconstruction demo
const band = (t) => 0.6 * Math.sin(2 * Math.PI * 0.7 * t) + 0.4 * Math.cos(2 * Math.PI * 1.6 * t + 0.5);
const RS = 4.5;
// moving-average filter on a noisy sine (seeded noise)
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const NS = 200;
const CLEAN = Array.from({ length: NS }, (_, i) => Math.sin((2 * Math.PI * 2 * i) / NS));
const NOISY = (() => { const R = rng(5); return CLEAN.map((c) => c + (R() - 0.5) * 1.2); })();
const smooth = (w) => { const h = (w - 1) / 2; return NOISY.map((_, i) => { const a = Math.max(0, i - h), b = Math.min(NS, i + h + 1); let s = 0; for (let j = a; j < b; j++) s += NOISY[j]; return s / (b - a); }); };
const maErr = (w) => Math.sqrt(smooth(w).reduce((s, v, i) => s + (v - CLEAN[i]) ** 2, 0) / NS);
const BEST_W = (() => { let best = 1; for (let w = 1; w <= 61; w += 2) if (maErr(w) < maErr(best)) best = w; return best; })();
// DFT demo: a 64-sample signal hiding two tones (5 and 12 cycles)
const N64 = 64;
const HID = Array.from({ length: N64 }, (_, n) => Math.sin((2 * Math.PI * 5 * n) / N64) + 0.5 * Math.sin((2 * Math.PI * 12 * n) / N64 + 1));
const dftMag = (k) => { let re = 0, im = 0; HID.forEach((x, n) => { re += x * Math.cos((2 * Math.PI * k * n) / N64); im -= x * Math.sin((2 * Math.PI * k * n) / N64); }); return (2 * Math.hypot(re, im)) / N64; };

// wheel speed ramps up; the film (24 frames/s, 8 identical spokes) shows each spoke's smallest move, f - 3·round(f/3) rev/s
const wagonF = (t) => 0.3 * Math.min(t, 12.5);
const wagonSeen = (f) => f - 3 * Math.round(f / 3);
const wagonAngle = (t) => { let a = 0; for (let s = 0.01; s < t; s += 0.02) a += 2 * Math.PI * wagonSeen(wagonF(s)) * 0.02; return a; };

export default {
  id: 'sampling',
  subject: 'math',
  title: "Muestreo y señales digitales",
  level: "Avanzado",
  cover: 'sampling',
  tagline: "Cómo el sonido suave se convierte en números, por qué las ruedas giran hacia atrás en las películas, los filtros, la FFT y cómo los MP3 encogen la música.",
  description: r`Cada fotografía, canción y llamada telefónica digital comienza como una señal suave y continua que debe convertirse en números. Aprenda cómo funciona el muestreo, por qué el muestreo demasiado lento crea frecuencias fantasmas, el teorema que dice qué tan rápido es lo suficientemente rápido, cómo los bits, la cuantificación y la compresión dan forma a lo que escucha, cómo los filtros limpian las señales ruidosas y cómo la FFT encuentra frecuencias ocultas.`,
  prereq: "Series de Fourier",
  chapters: [
    {
      title: "Muestreo",
      summary: "Instantáneas de una señal.",
      lessons: [
        {
          id: 'samples',
          title: "Instantáneas de sonido",
          summary: "Convertir olas en números",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Medición en instantes regulares",
              body: r`Un micrófono convierte el sonido en un voltaje que varía suavemente en el tiempo. Para almacenarlo digitalmente, un **convertidor analógico a digital** mide el voltaje en instantes regulares: estas mediciones son **muestras**. El número de muestras por segundo es la **frecuencia de muestreo**.

Un CD de música utiliza 44.100 muestras por segundo para cada uno de sus dos canales estéreo. La reproducción invierte el proceso, reconstruyendo una señal suave a partir de las muestras.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos números?",
              prompt: r`¿Cuántas muestras se almacenan para una canción estéreo de 3 minutos en un CD? Da la respuesta en millones (1 decimal).`,
              hint: r`Un CD almacena 44.100 muestras por segundo en cada uno de los 2 canales. Una canción de 3 minutos dura 180 s: $180 \times 44{,}100 \times 2$.`,
              unit: "millones",
              answer: (44100 * 180 * 2) / 1e6,
              tol: 0.06,
              wrong: [{ v: (44100 * 180) / 1e6, tol: 0.06, why: "Estéreo significa dos canales, cada uno con sus propias muestras." }, { v: (44100 * 3 * 2) / 1e6, tol: 0.01, why: "Convierte 3 minutos a 180 segundos." }],
              explain: r`$44{,}100 \times 180 \times 2 \approx 15.9$ millones de muestras. Cada uno es un número de 16 bits, por lo que la canción ocupa unos 32 megabytes sin comprimir.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Más o menos instantáneas",
              body: r`Aquí se muestrea una onda de 1 Hz a diferentes velocidades. Líneas rectas unen los puntos (una reconstrucción burda). Cambia la frecuencia de muestreo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2, ymin: -1.3, ymax: 1.3, grid: false, height: 260, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "segundos", xticks: 0.5, yticks: 1 },
                params: { fs: { min: 1, max: 40, step: 1, value: 6, label: "frecuencia de muestreo", color: 'violet', format: (v) => `${v} por segundo` } },
                curves: [{ f: (t) => Math.sin(2 * Math.PI * t), color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => {
                  const pts = Array.from({ length: 2 * p.fs + 1 }, (_, n) => [n / p.fs, Math.sin((2 * Math.PI * n) / p.fs)]);
                  return [s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }), ...pts.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 4.5, class: 'fl-ink' }))];
                },
                readout: (p) => `Muestras ${p.fs} por segundo · Muestras ${(p.fs).toFixed(0)} por ciclo de la onda`,
              },
              after: r`Con muchas muestras por ciclo, incluso unir los puntos con líneas rectas parece una ola. Con muy pocos, los puntos parecen describir algo completamente distinto, como verás en la siguiente lección. Los convertidores reales no unen los puntos con líneas rectas: utilizan una receta más inteligente que, sorprendentemente, puede reconstruir la onda exactamente.`,
            },
            {
              type: 'numeric',
              title: "La nota más alta",
              prompt: r`Una señal muestreada puede capturar fielmente frecuencias sólo hasta **la mitad** de su frecuencia de muestreo (la regla de Nyquist, que se explica en lecciones posteriores). El audio profesional se muestrea 48.000 veces por segundo. ¿Cuál es la frecuencia más alta que puede capturar, en kHz?`,
              unit: "kilociclos",
              answer: 24,
              wrong: [{ v: 48, why: r`Necesita al menos dos muestras por ciclo: la mitad de la frecuencia de muestreo.` }],
              explain: r`La mitad de la frecuencia de muestreo: **24 kHz**, con seguridad por encima del límite de aproximadamente 20 kHz del oído humano. Los 44,1 kHz del audio del CD dan 22,05 kHz.`,
            },
            {
              type: 'numeric',
              title: "Una hora de música",
              prompt: r`El audio CD almacena 44.100 muestras por segundo en cada uno de los 2 canales, a 2 bytes por muestra. ¿Cuántos megabytes (millones de bytes) ocupa una hora? (Número entero más cercano).`,
              unit: 'MB',
              answer: 44100 * 2 * 2 * 3600 / 1e6,
              tol: 1,
              wrong: [{ v: 317.52, tol: 1, why: "Recuerda ambos canales: multiplica por 2 para estéreo." }, { v: 10.584, tol: 0.1, why: "Eso es un minuto. Una hora es 60 veces más." }],
              explain: r`$44{,}100 \times 2 \times 2 \times 3600 \approx 635$MB. Un CD tiene alrededor de 700 MB, por lo que los discos alcanzan entre 74 y 80 minutos de música.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Entre muestras",
              prompt: r`A 44.100 muestras por segundo, ¿cuánto tiempo pasa entre una muestra y la siguiente, en microsegundos (millonésimas de segundo)? (1 decimal).`,
              unit: 'μs',
              answer: 1e6 / 44100,
              tol: 0.06,
              wrong: [{ v: 44.1, tol: 0.1, why: "Esa es la velocidad en miles por segundo. La diferencia es de 1 ÷ 44.100 segundos." }],
              explain: r`$\frac{1}{44{,}100}$ s $\approx 22.7$ μs. En ese tiempo el sonido viaja menos de 8 mm. Un tono de 20 kHz (el más alto que puedes escuchar) completa un ciclo en 50 μs, por lo que obtiene poco más de dos muestras por ciclo.`,
            },
          ],
          recap: [
            "El audio digital mide una señal en instantes regulares (muestras).",
            "Los CD utilizan 44.100 muestras por segundo por canal.",
            "La reproducción reconstruye una señal suave a partir de las muestras.",
          ],
        },
        {
          id: 'aliasing',
          title: "Solapamiento espectral",
          summary: "Frecuencias fantasma",
          icon: 'eye',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Olas disfrazadas",
              prompt: r`Se muestrea una onda 10 veces por segundo (los puntos). La curva discontinua es la onda de **frecuencia más baja** que pasa por los mismos puntos: lo que escucharías en la reproducción. Encuentra una frecuencia **por encima de 5 Hz** cuyas muestras sean idénticas a las de una onda de 2 Hz.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: -1.3, ymax: 1.3, grid: 0.1, gridY: 0.5, height: 280, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: 's', xfmt: (v) => v.toFixed(1), yfmt: () => '' },
                params: { f: { min: 1, max: 20, step: 1, value: 3, label: "frecuencia verdadera", color: 'violet', format: (v) => `${v} Hz` } },
                curves: [
                  { f: (t, p) => Math.cos(2 * Math.PI * p.f * t), color: 'violet', width: 2.5 },
                  { f: (t, p) => Math.cos(2 * Math.PI * alias(p.f) * t), color: 'coral', width: 3, dash: true },
                ],
                extra: ({ plot, p, s }) => Array.from({ length: FS + 1 }, (_, n) => s('circle', { cx: plot.X(n / FS), cy: plot.Y(Math.cos(2 * Math.PI * p.f * (n / FS))), r: 7, class: 'fl-ink' })),
                readout: (p) => (alias(p.f) === p.f ? `${p.f} Hz se captura fielmente: las muestras muestran una onda ${p.f} Hz.` : `Las muestras de ${p.f} Hz se ven exactamente como **${alias(p.f)} Hz**: ¡un alias!`),
                goal: (p) => p.f > 5 && alias(p.f) === 2,
                hint: "Las frecuencias que difieren de 2 Hz en un múltiplo de la frecuencia de muestreo (10 Hz) dan las mismas muestras.",
                solution: { f: 8 },
              },
              explain: r`8 Hz (y 12 Hz y 18 Hz) dan exactamente las mismas muestras que 2 Hz. Una vez muestreadas, no hay forma de distinguirlas: la frecuencia alta se hace pasar por una baja. Esto es **aliasing**. Las frecuencias superiores a la mitad de la frecuencia de muestreo (aquí 5 Hz) se pliegan al rango inferior.`,
            },
            {
              type: 'mcq',
              title: "Ruedas hacia atrás",
              prompt: r`En las películas (24 cuadros por segundo), las ruedas de radios de un automóvil a veces parecen girar lentamente hacia atrás a pesar de que el automóvil avanza a toda velocidad. ¿Por qué?`,
              choices: [
                { t: "Entre fotogramas, cada radio se mueve casi hasta donde estaba el siguiente radio, por lo que las muestras parecen una lenta rotación hacia atrás.", ok: true },
                { t: "La cámara corre hacia atrás entre fotogramas.", why: "La cámara simplemente toma 24 instantáneas por segundo. El movimiento de la rueda entre instantáneas es lo que nos engaña." },
                { t: "La rueda gira muy brevemente hacia atrás.", why: "No es así. Es una ilusión creada por el muestreo: aliasing en el tiempo." },
              ],
              explain: r`Si un radio avanza un poco menos que el espacio entre los radios durante cada cuadro, el radio más cercano en el siguiente cuadro aparece ligeramente **detrás**: el ojo ve un movimiento lento hacia atrás. Este "efecto de rueda de carro" es un alias: la cámara toma muestras demasiado lentas para detectar la verdadera rotación de la rueda.`,
            },
            { /*anim:sampling*/
              type: 'explain',
              kicker: "Explora",
              title: "Filmando una rueca",
              body: r`Una rueda con 8 radios idénticos acelera y una cámara la filma a 24 fotogramas por segundo. A la izquierda hay cuatro fotogramas seguidos, con un radio marcado en secreto en {coral:coral}. A la derecha está la rueda tal como se ve en la película, donde no se pueden distinguir los radios.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 12.4, ymin: 0.2, ymax: 5.3, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 15, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const f = wagonF(p.t), els = [];
                  const wheel = (cx, cy, r, ang, mark) => {
                    const out = [s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: plot.X(r) - plot.X(0), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2.5 })];
                    for (let k = 0; k < 8; k++) { const a = ang + (k * Math.PI) / 4; out.push(s('line', { x1: plot.X(cx), y1: plot.Y(cy), x2: plot.X(cx + r * Math.cos(a)), y2: plot.Y(cy + r * Math.sin(a)), stroke: mark && k === 0 ? 'var(--coral)' : 'var(--ink-2)', 'stroke-width': mark && k === 0 ? 3.5 : 2 })); }
                    return out;
                  };
                  // four consecutive frames: the wheel turns 360f/24 degrees between them (clockwise, so the angle falls)
                  for (let j = 0; j < 4; j++) {
                    const cx = 1.0 + 1.75 * j;
                    els.push(...wheel(cx, 3.1, 0.75, Math.PI / 2 - (2 * Math.PI * f * j) / 24, true));
                    els.push(s('text', { x: plot.X(cx), y: plot.Y(1.95), 'text-anchor': 'middle', class: 'tick', text: `marco ${j + 1}` }));
                  }
                  els.push(...wheel(10.0, 2.75, 2.1, Math.PI / 2 - wagonAngle(p.t), false));
                  els.push(s('text', { x: plot.X(10.0), y: plot.Y(0.35), 'text-anchor': 'middle', class: 'tick', text: "en la película" }));
                  return els;
                },
                readout: (p) => { const f = wagonF(p.t), fa = wagonSeen(f); return `rueda: ${fix(f, 2)} gira/s · un radio se mueve ${fix(15 * f, 1)}° por cuadro (los radios están separados 45°) · la película muestra ${Math.abs(fa) < 0.005 ? "esta parado" : `${fix(Math.abs(fa), 2)} vueltas/s ${fa < 0 ? "**hacia atrás**" : "adelante"}`}`; },
              },
              after: r`Entre fotogramas, el radio coral se mueve $15°$ por cada vuelta por segundo. Nuestros ojos hacen coincidir cada radio con el radio **más cercano** en el siguiente cuadro. Una vez que el movimiento pasa $22.5°$, la mitad del espacio entre los radios, el más cercano queda detrás y la rueda parece girar hacia atrás. A exactamente 3 vueltas por segundo, cada radio aterriza donde estaba el siguiente y la rueda se congela. Es un alias: una rotación rápida, muestreada demasiado lentamente, haciéndose pasar por lenta.`,
            },
            {
              type: 'numeric',
              title: "Respaldo plegable",
              prompt: r`Se muestrea una onda de 9 Hz 10 veces por segundo. ¿Qué frecuencia parece tener?`,
              hint: r`Muestreada 10 veces por segundo, una onda de 9 Hz produce exactamente los mismos puntos que una onda de $10 - 9$ Hz.`,
              unit: 'Hz',
              answer: 1,
              wrong: [{ v: 9, why: "Por encima de la frecuencia de Nyquist (5 Hz), las frecuencias se pliegan hacia atrás: 10 − 9." }, { v: 19, why: "Los alias se pliegan en el rango de 0 a 5 Hz." }],
              explain: r`$|9 - 10| = 1$ Hz. Cada muestra capta la onda de 9 Hz ligeramente por detrás de donde estaba un ciclo antes, lo que parece una onda lenta de 1 Hz.`,
            },
            {
              type: 'mcq',
              title: "Un rotor congelado",
              prompt: r`El rotor de un helicóptero tiene 5 palas y gira 6 veces por segundo. Filmado a 30 cuadros por segundo, ¿qué muestra el video?`,
              hint: r`Entre cuadros ($\frac{1}{30}$ s) el rotor gira $\frac{6}{30} = \frac15$ de una vuelta. Con 5 aspas, ¿a qué distancia están las aspas vecinas?`,
              choices: [
                { t: r`El rotor parece congelado`, ok: true },
                { t: r`El rotor parece girar lentamente hacia adelante.`, why: r`Una cuchilla pasa por el mismo punto exactamente 5 × 6 = 30 veces por segundo: una vez por cuadro.` },
                { t: r`una mancha`, why: r`Cada cuadro atrapa una cuchilla exactamente en el mismo lugar, por lo que la imagen parece estática.` },
              ],
              explain: r`Las hojas pasan por cualquier posición determinada $5 \times 6 = 30$ veces por segundo, coincidiendo con la velocidad de fotogramas, por lo que cada fotograma muestra la misma imagen: el aliasing hace que el movimiento desaparezca. Un poco más rápido y el rotor parece avanzar lentamente; un poco más lento y se arrastra hacia atrás.`,
            },
            {
              type: 'mcq',
              title: "Filtrar primero",
              prompt: r`Antes del muestreo, el equipo de audio pasa la señal a través de un **filtro antialiasing**. ¿Qué hace?`,
              choices: [
                { t: r`Elimina las frecuencias superiores a la mitad de la frecuencia de muestreo, para que no puedan volver a aparecer como tonos falsos.`, ok: true },
                { t: r`Aumenta los graves`, why: r`Es un filtro de paso bajo con corte en la frecuencia de Nyquist, no un ecualizador.` },
                { t: r`Elimina el ruido después del muestreo.`, why: r`Actúa antes del muestreo; una vez que se ha producido el alias, no se puede deshacer.` },
              ],
              explain: r`Después del muestreo, un alias es indistinguible de un tono real en la misma frecuencia, por lo que la única cura es la prevención: filtrar todo lo que la frecuencia de muestreo no puede representar antes de convertirlo a digital.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Arrastrándose hacia atrás",
              prompt: r`Una rueda con 12 radios idénticos gira a 1,9 revoluciones por segundo, filmada a 24 fotogramas por segundo. Parece girar lentamente **hacia atrás**. ¿Cuántas revoluciones por segundo parece girar? (Indique la velocidad hacia atrás como un número positivo, 2 decimales).`,
              hint: r`Por cuadro la rueda gira $\frac{1.9}{24}$ de vuelta, un poco menos que el $\frac{1}{12}$ de vuelta entre radios. Cada cuadro parece retroceder $\frac{1}{12} - \frac{1.9}{24}$ de un giro; multiplíquelo por 24 fotogramas por segundo.`,
              unit: 'rev/s',
              answer: 0.1,
              tol: 0.005,
              wrong: [{ v: 1.9, tol: 0.01, why: "Esa es la verdadera velocidad. La película sólo ve dónde está el radio más cercano en cada cuadro." }],
              explain: r`En cada cuadro, la rueda gira $\frac{1.9}{24}$ de vuelta, justo antes del espacio entre radios $\frac{1}{12} = \frac{2}{24}$. Entonces, cada radio detiene $\frac{0.1}{24}$ en un giro antes de donde estaba su vecino, lo que parece un paso atrás. Más de 24 fotogramas: $0.1$ rev/s hacia atrás. Exactamente a 2 rev/s la rueda parecería congelada.`,
            },
          ],
          recap: [
            "Diferentes frecuencias pueden producir muestras idénticas.",
            "Las frecuencias superiores a la mitad de la frecuencia de muestreo se pliegan hacia las más bajas: aliasing.",
            "El efecto de la rueda de carreta tiene un alias en el cine.",
          ],
        },
      ],
    },
    {
      title: "Digitalizarse",
      summary: "El teorema de muestreo, bits y compresión.",
      lessons: [
        {
          id: 'nyquist',
          title: "El teorema del muestreo",
          summary: "¿Qué tan rápido es lo suficientemente rápido?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "El doble de la frecuencia más alta",
              body: r`El **teorema de muestreo de Nyquist-Shannon** (Harry Nyquist, 1928; Claude Shannon, 1949) dice: si una señal no contiene frecuencias por encima de $f_{\max}$, entonces muestrearla en **más de** $2 f_{\max}$ la captura perfectamente. La señal suave original se puede reconstruir exactamente a partir de las muestras.

La mitad de la frecuencia de muestreo se denomina **frecuencia de Nyquist**. Antes del muestreo, un **filtro antialiasing** electrónico elimina todo lo que esté encima, para que nada pueda colarse como un alias.`,
            },
            {
              type: 'numeric',
              title: "¿Por qué 44.100?",
              prompt: r`La audición humana se extiende hasta unos 20.000 Hz. ¿Cuál es la frecuencia de muestreo mínima que requiere el teorema para capturar todo el sonido audible?`,
              unit: 'Hz',
              answer: 40000,
              wrong: [{ v: 20000, why: "Necesitas más del doble de la frecuencia más alta." }, { v: 10000, why: "La frecuencia de muestreo debe ser al menos el doble de la frecuencia más alta, no la mitad." }],
              explain: r`Un poco más de $2 \times 20{,}000 = 40{,}000$ Hz. Los CD utilizan 44.100 Hz, lo que deja espacio para que un práctico filtro antialiasing se reduzca entre 20 kHz y la frecuencia Nyquist de 22,05 kHz.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Reconstrucción perfecta",
              body: r`¿Cómo pueden las muestras reconstruir una onda suave **exactamente**? Reemplace cada muestra por un pulso "sinc", $\frac{\sin(\pi x)}{\pi x}$, centrado en ella y escalado a su altura, luego súmelos todos. La señal aquí (negra) contiene frecuencias sólo de hasta 1,6 Hz, muestreadas 4,5 veces por segundo. Añade más pulsos de sincronización.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: -1.3, ymax: 1.3, grid: false, height: 280, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "segundos", xticks: 1, yticks: 1 },
                params: { m: { min: 1, max: 27, step: 1, value: 3, label: "legumbres utilizadas", color: 'teal' } },
                curves: [
                  { f: (t) => band(t), color: 'ink', width: 2, dash: true },
                  { f: (t, p) => { let s = 0; const c = Math.round(3 * RS); for (let j = 0; j < p.m; j++) { const n = c + (j % 2 ? -1 : 1) * Math.ceil(j / 2); if (n < 0 || n > 6 * RS) continue; s += band(n / RS) * sinc(RS * t - n); } return s; }, color: 'teal', width: 3, n: 500 },
                ],
                extra: ({ plot, s }) => Array.from({ length: Math.floor(6 * RS) + 1 }, (_, n) => s('circle', { cx: plot.X(n / RS), cy: plot.Y(band(n / RS)), r: 4, class: 'fl-ink' })),
                readout: (p) => `${p.m} sinc pulse${p.m > 1 ? 's' : ''}, centrado en las muestras más cercanas al medio`,
              },
              after: r`Cada pulso sinc es 1 en su propia muestra y 0 en todas las demás muestras, por lo que la suma pasa por todos los puntos y entre ellos se curva exactamente de la manera correcta. Shannon demostró que para una señal sin frecuencias superiores a la mitad de la frecuencia de muestreo, la suma de todos los pulsos es igual a la señal original **exactamente**. El audio digital no es una escalera: si se reproduce correctamente, es fluido.`,
            },
            {
              type: 'numeric',
              title: "Grabando murciélagos",
              prompt: r`Algunos murciélagos cantan a una frecuencia de hasta 110 kHz, muy por encima del oído humano. ¿Cuál es la frecuencia de muestreo mínima necesaria para grabar este tipo de llamadas sin alias, en kHz?`,
              unit: "kilociclos",
              answer: 220,
              wrong: [{ v: 110, why: "Necesitas más del doble de la frecuencia más alta." }, { v: 44.1, tol: 0.1, why: "Una tasa de CD convertiría las llamadas de los murciélagos en alias audibles." }],
              explain: r`Más de $2 \times 110 = 220$ kHz. Los investigadores de murciélagos utilizan grabadoras que toman muestras de 250 a 500 kHz y luego ralentizan la grabación en un factor de 10 o más para que los humanos puedan escuchar las llamadas.`,
            },
            {
              type: 'numeric',
              title: "Un fantasma ultrasónico",
              prompt: r`Un tono ultrasónico de 30 kHz (demasiado alto para escucharlo) llega al muestreo de una grabadora a 44,1 kHz, sin filtro antialiasing. ¿A qué frecuencia aparece en la grabación, en kHz?`,
              hint: r`Un tono por encima de la mitad de la frecuencia de muestreo se repliega a (frecuencia de muestreo - su frecuencia): $44.1 - 30$ kHz.`,
              unit: "kilociclos",
              answer: 14.1,
              tol: 0.05,
              wrong: [{ v: 30, why: "Está por encima de la frecuencia de Nyquist (22,05 kHz), por lo que no se puede grabar como sí mismo. Se pliega hacia atrás." }],
              explain: r`Vuelve a $44.1 - 30 = 14.1$ kHz: un silbido claramente audible que nunca estuvo allí. Por eso el filtro debe venir **antes** del muestreo: después, el tono falso es indistinguible del real.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Voces telefónicas",
              prompt: r`Las líneas telefónicas digitales tradicionales muestrean voces 8.000 veces por segundo. ¿Cuál es la frecuencia más alta que pueden transportar?`,
              unit: 'Hz',
              answer: 4000,
              wrong: [{ v: 16000, why: "La frecuencia más alta es la mitad de la frecuencia de muestreo, no el doble." }, { v: 8000, why: "Esa es la frecuencia de muestreo. La frecuencia de Nyquist es la mitad." }],
              explain: r`$8000 / 2 = 4000$ Hz (en la práctica, aproximadamente 3,4 kHz después del filtrado). Suficiente para entender el habla, pero corta las frecuencias altas que distinguen la "s" de la "f", razón por la cual la gente deletrea los nombres por teléfono con "S de Sierra".`,
            },
          ],
          recap: [
            r`El muestreo por encima de $2 f_{\max}$ captura perfectamente una señal de banda limitada.`,
            "La mitad de la frecuencia de muestreo es la frecuencia de Nyquist.",
            "Los filtros antialiasing eliminan las frecuencias superiores antes del muestreo.",
          ],
        },
        {
          id: 'bits',
          title: "Bits y compresión",
          summary: "Cuantización y MP3",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Redondeando a niveles",
              body: r`Cada muestra también debe almacenarse con un número limitado de bits, por lo que su valor se redondea a uno de los niveles $2^n$. Esto es **cuantización**. Cambia el número de bits.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: -1.25, ymax: 1.25, grid: false, height: 260, axes: { xfmt: () => '', yfmt: () => '' },
                params: { b: { min: 1, max: 6, step: 1, value: 2, label: "bits por muestra", color: 'teal', format: (v) => `${v} (niveles ${2 ** v})` } },
                curves: [
                  { f: (t) => Math.sin(2 * Math.PI * t), color: 'ink', width: 2, dash: true },
                  { f: (t, p) => quant(Math.sin(2 * Math.PI * Math.floor(t * 48) / 48), p.b), color: 'teal', width: 3 },
                ],
                readout: (p) => r`mayor error de redondeo: $\pm${(1 / (2 ** p.b - 1)).toFixed(3)}$ (de un giro completo de $\pm 1$)`,
              },
              after: r`Con pocos fragmentos, la escalera es tosca y los errores de redondeo suenan como un silbido. Cada bit extra duplica el número de niveles y reduce a la mitad el error. Los CD utilizan 16 bits: niveles $2^{16} = 65{,}536$, suficientes para llevar el ruido muy por debajo de la música.`,
            },
            {
              type: 'numeric',
              title: "Velocidad de bits del CD",
              prompt: r`Un CD almacena 44.100 muestras por segundo, de 16 bits cada una, en 2 canales. ¿Cuál es la velocidad de datos en kilobits por segundo (1 kbit = 1000 bits)? (Número entero más cercano).`,
              unit: 'kbit/s',
              answer: (44100 * 16 * 2) / 1000,
              tol: 1,
              wrong: [{ v: (44100 * 16) / 1000, tol: 1, why: "No olvides los dos canales estéreo." }, { v: (44100 * 2) / 1000, tol: 1, why: "Cada muestra es de 16 bits." }],
              explain: r`$44{,}100 \times 16 \times 2 = 1{,}411{,}200$ bits/s $\approx 1411$ kbit/s.`,
            },
            {
              type: 'numeric',
              title: "Rango dinámico",
              prompt: r`Cada bit extra reduce a la mitad el ruido de redondeo, lo que añade unos 6 decibeles de **rango dinámico** (el intervalo desde el sonido más bajo hasta el más fuerte). ¿Aproximadamente cuántos decibeles produce el audio de 16 bits?`,
              unit: 'dB',
              answer: 96,
              tol: 1,
              wrong: [{ v: 16, why: "Cada bit vale unos 6 dB: 16 × 6." }, { v: 65536, why: "Ese es el número de niveles. Los decibelios son logarítmicos: alrededor de 6 dB por bit." }],
              explain: r`$16 \times 6 \approx 96$ dB, aproximadamente el rango desde un dormitorio tranquilo hasta un concierto de rock ruidoso. Los estudios graban a 24 bits (aproximadamente 144 dB), dejando margen para que nada se corte durante la mezcla.`,
            },
            {
              type: 'numeric',
              title: "audio de 24 bits",
              prompt: r`Cada bit adicional duplica el número de niveles, añadiendo aproximadamente 6,02 dB de rango dinámico. ¿Cuál es el rango dinámico del audio de 24 bits, en dB? (DB más cercano.)`,
              unit: 'dB',
              answer: 6.02 * 24,
              tol: 0.6,
              explain: r`$6.02 \times 24 \approx 144$ dB, más que el rango desde el sonido más bajo que se puede escuchar hasta el umbral del dolor (alrededor de 120 a 130 dB). Por eso se utilizan 24 bits para grabar y mezclar, mientras que 16 bits (96 dB) son suficientes para escuchar.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto se encoge el MP3?",
              prompt: r`El audio del CD funciona a aproximadamente 1.411 kbit/s. Un MP3 típico funciona a 128 kbit/s. ¿En qué factor aproximadamente está comprimido? (Número entero más cercano).`,
              answer: 1411 / 128,
              tol: 0.6,
              explain: r`$\frac{1411}{128} \approx 11$. El codificador elimina sonidos enmascarados por otros más fuertes en frecuencias cercanas, que la mayoría de los oyentes no pueden escuchar de todos modos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cómo se encogen los MP3",
              prompt: r`Un MP3 de 128 kbit/s es aproximadamente 11 veces más pequeño que un CD de audio, pero la mayoría de los oyentes encuentran que suena similar. ¿Qué desecha principalmente?`,
              choices: [
                { t: "Sonidos que el oído no puede percibir, como frecuencias silenciosas enmascaradas por otras cercanas más fuertes.", ok: true },
                { t: "Cada otra muestra", why: "Eso reduciría a la mitad la frecuencia de Nyquist y crearía un alias de sonidos altos. MP3 es mucho más inteligente." },
                { t: "Nada: la compresión no tiene pérdidas.", why: "El MP3 tiene pérdidas: la información descartada no se puede recuperar. Los formatos sin pérdida (como FLAC) solo reducen el audio aproximadamente 2 veces." },
              ],
              explain: r`MP3 utiliza un modelo de audición humana (**psicoacústica**): divide el sonido en bandas de frecuencia con una transformada tipo Fourier, luego gasta bits sólo donde el oído lo nota. Un tono alto oculta tonos más bajos en frecuencias cercanas y ese detalle oculto se descarta. JPEG hace lo mismo con las imágenes, descartando detalles finos que el ojo apenas ve.`,
            },
          ],
          recap: [
            r`La cuantificación redondea las muestras a niveles $2^n$; cada bit adicional reduce a la mitad el error.`,
            "Audio CD: 44,1 kHz × 16 bits × 2 canales ≈ 1411 kbit/s.",
            "La compresión con pérdida (MP3, JPEG) descarta lo que nuestros sentidos apenas notan.",
          ],
        },
      ],
    },
    {
      title: "Procesamiento de señales",
      summary: "Filtros y búsqueda de frecuencias con el DFT.",
      lessons: [
        {
          id: 'filters',
          title: "Filtros digitales",
          summary: "Suavizando el ruido",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Un promedio de vecinos",
              prompt: r`Un sensor da las lecturas 10, 14, 9, 13, 12. Reemplace la lectura del medio por el promedio de las tres lecturas centradas en ella (14, 9, 13). ¿Cuál es el nuevo valor?`,
              answer: 12,
              wrong: [{ v: 11.6, tol: 0.01, why: "Eso promedia los cinco. Utilice sólo los tres del medio: 14, 9 y 13." }, { v: 9, why: "Esa es la lectura original. Promedio con sus dos vecinos." }],
              explain: r`$\frac{14 + 9 + 13}{3} = 12$. Hacer esto en cada punto es una **media móvil**, el filtro digital más simple: la fluctuación aleatoria tiende a cancelarse, mientras que la lenta tendencia subyacente sobrevive.`,
            },
            {
              type: 'interactive',
              title: "Sintoniza el filtro",
              body: r`Los puntos son medidas ruidosas de una onda suave (discontinua). La curva de coral es un promedio móvil sobre una ventana de muestras vecinas $w$. Busca la ventana que muestra el error **más pequeño**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: NS, ymin: -2, ymax: 2, grid: false, height: 280, axes: { xlabel: "muestra", xticks: 50, yticks: 1 },
                params: { w: { min: 1, max: 61, step: 2, value: 3, label: "ventana w", color: 'coral' } },
                curves: [{ f: (i) => Math.sin((2 * Math.PI * 2 * i) / NS), color: 'ink', dash: true }],
                extra: ({ plot, p, s }) => {
                  const sm = smooth(p.w);
                  let d = '';
                  NOISY.forEach((v, i) => { d += `M${plot.X(i).toFixed(1)} ${plot.Y(v).toFixed(1)}h0`; });
                  return [s('path', { d, stroke: 'var(--ink-3)', 'stroke-width': 4, 'stroke-linecap': 'round' }), s('path', { d: sm.map((v, i) => `${i ? 'L' : 'M'}${plot.X(i).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 })];
                },
                readout: (p) => `Ventana ${p.w} · Error RMS de la onda verdadera: **${maErr(p.w).toFixed(4)}**`,
                goal: (p) => maErr(p.w) <= maErr(BEST_W) * 1.02,
                hint: "Una ventana demasiado pequeña deja ruido; una ventana demasiado grande aplana la propia ola. Busca el término medio.",
                solution: { w: BEST_W },
              },
              explain: r`Las ventanas pequeñas dejan la mayor parte del ruido; enormes ventanales atraviesan movimientos completos de la ola y aplanan sus picos. La mejor ventana, aquí alrededor de las muestras de ${BEST_W}, equilibra los dos errores. Esta **compensación entre ruido y distorsión** está en el centro de cada diseño de filtro.`,
            },
            {
              type: 'explain',
              title: "Filtros y frecuencias",
              body: r`Una media móvil permite cambios lentos y suprime los rápidos: es un **filtro de paso bajo**. En términos de Fourier, multiplica cada frecuencia por una cantidad diferente, cercana a 1 para las frecuencias bajas y mucho menor para las altas.

Los filtros se pueden diseñar para mantener cualquier banda que desee: los filtros **de paso alto** eliminan el ruido, los filtros **de paso de banda** aíslan una estación de radio y los filtros de **muesca** eliminan el zumbido de 50 o 60 Hz de la red eléctrica. Todos ellos son simplemente sumas ponderadas de muestras vecinas, calculadas millones de veces por segundo en teléfonos, audífonos y equipos de alta fidelidad.`,
            },
            {
              type: 'mcq',
              title: "Ecos y reverberación",
              prompt: r`Un efecto de sonido añade a cada muestra una copia de la muestra de 0,3 segundos antes, a la mitad del volumen. ¿Cómo suena?`,
              choices: [
                { t: "un eco", ok: true },
                { t: "El mismo sonido, más fuerte", why: "La copia tiene un retraso de 0,3 s, tiempo suficiente para escucharse por separado." },
                { t: "El sonido se reproduce al revés.", why: "Agregar copias retrasadas no invierte el tiempo; agrega una repetición." },
              ],
              explain: r`Agregar una copia retrasada y más silenciosa es un eco. Añade miles de retrasos cortos y que se desvanecen y obtendrá la reverberación de una sala de conciertos. Las sumas ponderadas de muestras pasadas como esta se denominan **convolución**, la misma operación que los filtros de imágenes del curso Redes neuronales.`,
            },
            {
              type: 'mcq',
              title: "Diferencias, no promedios",
              prompt: r`Un filtro genera la diferencia de muestras vecinas, $y_n = x_n - x_{n-1}$. ¿Qué tipo de filtro es?`,
              choices: [
                { t: r`Paso alto: elimina los cambios lentos y mantiene los rápidos`, ok: true },
                { t: r`Paso bajo: suaviza la señal`, why: r`El promedio suaviza; la diferenciación hace lo contrario.` },
                { t: r`no cambia nada`, why: r`Una señal constante produce una salida cero, mientras que una que alterna rápidamente se duplica.` },
              ],
              explain: r`Una entrada constante (frecuencia cero) da 0, mientras que una entrada que alterna $+1, -1$ da $\pm 2$. El promedio de vecinos es de paso bajo; la diferenciación es de paso alto. La detección de bordes en imágenes utiliza la misma idea en dos dimensiones.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Promediando una frecuencia",
              prompt: r`Se aplica una media móvil de 4 muestras consecutivas a una señal que alterna $+1, 0, -1, 0, +1, 0, -1, 0, \ldots$ (una onda que se repite cada 4 muestras). ¿Cuál es la salida?`,
              answer: 0,
              wrong: [{ v: 0.25, tol: 0.01, why: r`Cualesquiera 4 muestras consecutivas contienen un $+1$, un $-1$ y dos ceros.` }, { v: 1, why: "Suman 4 muestras consecutivas: se cancelan." }],
              explain: r`Cada ventana de 4 muestras contiene un ciclo completo ($+1, 0, -1, 0$ en algún orden), que suma 0. Un promedio móvil sobre las muestras $w$ elimina por completo cualquier onda que se repita exactamente cada muestra $w$ (o una fracción completa de $w$). Los ingenieros utilizan esto para cancelar interferencias conocidas, como el zumbido de la red eléctrica.`,
            },
          ],
          recap: [
            "Una media móvil es un simple filtro de paso bajo: mantiene tendencias lentas y suprime la fluctuación rápida.",
            "La elección de la ventana cambia el ruido por la distorsión.",
            "Los filtros son sumas ponderadas de muestras (convolución): ecos, reverberación, eliminación de zumbidos.",
          ],
        },
        {
          id: 'dft',
          title: "La DFT y la FFT",
          summary: "Encontrar las frecuencias en una lista de números.",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Notas ocultas",
              prompt: r`Tienes 64 números muestreados de un sonido. ¿Cómo podrías saber qué tonos puros contiene?`,
              choices: [
                { t: "Compárelo con ondas de prueba de cada frecuencia: una coincidencia grande significa que el tono está presente", ok: true },
                { t: "Busca el número más grande en la lista.", why: "La muestra más grande le informa sobre el volumen en un instante, no sobre frecuencias." },
                { t: "No se puede hacer a partir de muestras.", why: "Puede: esto es exactamente lo que hace la transformada discreta de Fourier." },
              ],
              explain: r`Multiplica las muestras por una onda de prueba de frecuencia $k$ y suma los productos. Si la señal contiene esa frecuencia, los productos en su mayoría coinciden en signo y la suma es grande; en caso contrario cancelan. Hacer esto para cada $k$ es la **transformada de Fourier discreta** (DFT).`,
            },
            {
              type: 'interactive',
              title: "Sonda de tonos",
              body: r`La señal (negra) esconde dos tonos, uno fuerte y otro bajo, entre frecuencias de 1 a 31 ciclos por 64 muestras. La onda violeta es tu sonda. Escanee la frecuencia de la sonda y observe la fuerza del partido. Encuentra el tono oculto **más silencioso**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 63, ymin: -2, ymax: 2, grid: false, height: 260, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "muestra", xticks: 16, yticks: 1 },
                params: { k: { min: 1, max: 31, step: 1, value: 2, label: "frecuencia de la sonda", color: 'violet', format: (v) => `Ciclos ${v}` } },
                curves: [{ f: (x, p) => Math.sin((2 * Math.PI * p.k * x) / N64), color: 'violet', width: 1.5, n: 600 }],
                extra: ({ plot, s }) => [s('path', { d: HID.map((v, i) => `${i ? 'L' : 'M'}${plot.X(i).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }), ...HID.map((v, i) => s('circle', { cx: plot.X(i), cy: plot.Y(v), r: 2.5, class: 'fl-ink' }))],
                readout: (p) => { const m = dftMag(p.k); return `Fuerza de coincidencia en ciclos ${p.k}: **${m.toFixed(3)}** ${'█'.repeat(Math.round(m * 20))}`; },
                goal: (p) => p.k === 12,
                hint: "Un tono da una fuerza de aproximadamente 1; busque otro, aproximadamente la mitad de fuerte.",
                solution: { k: 12 },
              },
              explain: r`La señal es $\sin$ a 5 ciclos (fuerza 1) más una onda de media fuerza a 12 ciclos. Cada dos frecuencias de sonda dan cero: durante un número entero de ciclos, las ondas no coincidentes se cancelan exactamente. La lista de intensidades de coincidencia para cada frecuencia es el **espectro** de la señal.`,
            },
            {
              type: 'explain',
              title: "La transformada discreta de Fourier",
              body: r`Para $N$ muestras $x_0, \ldots, x_{N-1}$, la DFT da, para cada frecuencia $k$,
$$X_k = \sum_{n=0}^{N-1} x_n\, e^{-2\pi i k n / N}.$$
El exponencial complejo incluye una sonda de coseno y una sonda de seno en una, por lo que $|X_k|$ mide la fuerza de la frecuencia $k$ cualquiera que sea su fase. Hecho ingenuamente, cada $X_k$ necesita multiplicaciones de $N$, por lo que todos los $N$ toman aproximadamente $N^2$.`,
            },
            {
              type: 'numeric',
              title: "¿Demasiado lento?",
              prompt: r`Una DFT ingenua de muestras $N$ toma aproximadamente operaciones $N^2$. Para un segundo de CD de audio ($N = 44{,}100$), ¿cuántas operaciones son, en miles de millones? (1 decimal).`,
              hint: r`$N^2 = 44{,}100^2$. Divide por $10^9$ para obtener miles de millones.`,
              unit: "mil millones",
              answer: (44100 * 44100) / 1e9,
              tol: 0.06,
              wrong: [{ v: 0.0441, tol: 0.001, why: r`Cuadrado: $44{,}100^2 \approx 1.9 \times 10^9$.` }],
              explain: r`$44{,}100^2 \approx 1.94 \times 10^9$: alrededor de 2 mil millones de operaciones por segundo de sonido, y eso es para un canal. El procesamiento de audio en tiempo real sería inútil en las primeras computadoras.`,
            },
            {
              type: 'explain',
              title: "La transformada rápida de Fourier",
              body: r`En 1965, James Cooley y John Tukey publicaron la **Transformada Rápida de Fourier**: divide las muestras en mitades pares e impares, toma el DFT de cada mitad y combínalas. Repetir la división hasta el final reduce el trabajo de $N^2$ a aproximadamente $N \log_2 N$. (Gauss había encontrado el mismo truco alrededor de 1805 mientras calculaba las órbitas de los asteroides, pero nunca lo publicó).

A menudo se considera que el FFT es el algoritmo más importante del siglo XX: se ejecuta dentro de cada teléfono, enrutador Wi-Fi, escáner de resonancia magnética y aplicación de música.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuánto más rápido?",
              prompt: r`Para las muestras de $N = 1{,}048{,}576 = 2^{20}$, aproximadamente ¿cuántas veces más rápida es la FFT (operaciones $N \log_2 N$) que la ingenua DFT ($N^2$)?`,
              unit: '×',
              answer: 2 ** 20 / 20,
              relTol: 0.02,
              wrong: [{ v: 20, why: r`Ese es $\log_2 N$. La relación es $\frac{N^2}{N \log_2 N} = \frac{N}{\log_2 N}$.` }, { v: 2 ** 20, relTol: 0.02, why: r`Divide también por $\log_2 N = 20$.` }],
              hint: r`$\frac{N^2}{N \log_2 N} = \frac{N}{20}$.`,
              explain: r`$\frac{N}{\log_2 N} = \frac{1{,}048{,}576}{20} \approx 52{,}000$ veces más rápido: un trabajo que le tomaría a un DFT ingenuo 14 horas le toma a la FFT aproximadamente un segundo. Los algoritmos inteligentes pueden ser más importantes que el hardware más rápido.`,
            },
          ],
          recap: [
            "El DFT mide cada frecuencia comparando la señal con ondas de prueba.",
            "Las frecuencias no coincidentes se cancelan; la lista de fortalezas es el espectro.",
            r`La FFT corta el trabajo de $N^2$ a $N\log_2 N$ dividiéndolo en mitades.`,
          ],
        },
        {
          id: 'moire',
          title: "Patrones de muaré",
          summary: "Alias que puedes ver",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Rayas fantasmales",
              body: r`Si fotografía una camisa de finas rayas o una pared de ladrillos desde lejos, pueden aparecer extrañas bandas onduladas que en realidad no existen. Estos **patrones muaré** son alias en el espacio: los píxeles de la cámara toman muestras del patrón y rayas más finas que los píxeles se disfrazan de rayas anchas y lentas.

Al igual que con el sonido, un patrón con $f$ ciclos por píxel, muestreado una vez por píxel, tiene el mismo aspecto que uno con $|f - k|$ ciclos por píxel para cualquier número entero $k$. Sólo las frecuencias hasta $\frac12$ ciclo por píxel (el límite de Nyquist) se transmiten fielmente.`,
            },
            {
              type: 'numeric',
              title: "Una fina reja",
              prompt: r`Una rejilla tiene 100 líneas por cm y el sensor de la cámara la muestrea a 95 píxeles por cm. ¿Cuántas líneas (falsas) por cm aparecen en la imagen?`,
              hint: r`El patrón falso tiene la diferencia de las dos frecuencias: $100 - 95$ líneas por cm.`,
              unit: "líneas/cm",
              answer: 5,
              explain: r`$100 - 95 = 5$ líneas por cm: bandas anchas en lugar de rejilla fina. Es la versión espacial de ritmos entre dos frecuencias cercanas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Engañando a los píxeles",
              prompt: r`Arriba: rayas finas con ciclos $f$ por píxel. Abajo: lo que registra una fila de píxeles (cada píxel muestra el patrón en su centro). Encuentra una frecuencia de franja entre 0,5 y 1,5 que los píxeles registren como un patrón lento de solo **0,1 ciclos por píxel**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 3, grid: false, axes: false, maxWidth: 620, height: 200,
                params: { f: { min: 0.5, max: 1.5, step: 0.01, value: 0.7, label: "frecuencia de raya", color: 'coral', format: (v) => `${v.toFixed(2)} ciclos/píxel` } },
                extra: ({ plot, p, s }) => { const out = []; for (let i = 0; i < 800; i++) { const x = i * 0.05, v = 0.5 + 0.5 * Math.cos(2 * Math.PI * p.f * x); out.push(s('rect', { x: plot.X(x), y: plot.Y(2.9), width: plot.X(0.051) - plot.X(0), height: plot.Y(0) - plot.Y(1.1), fill: 'var(--ink)', opacity: v.toFixed(2) })); } for (let k = 0; k < 40; k++) { const v = 0.5 + 0.5 * Math.cos(2 * Math.PI * p.f * (k + 0.5)); out.push(s('rect', { x: plot.X(k) + 0.5, y: plot.Y(1.3), width: plot.X(1) - plot.X(0) - 1, height: plot.Y(0) - plot.Y(1.1), fill: 'var(--ink)', opacity: v.toFixed(2) })); } return out; },
                readout: (p) => { const a = Math.abs(p.f - Math.round(p.f)); return `patrón verdadero ${p.f.toFixed(2)} ciclos/píxel · registro de píxeles **${a.toFixed(2)} ciclos/píxel**${p.f > 0.5 ? " (alias!)" : ''}`; },
                goal: (p) => Math.abs(p.f - 0.9) < 0.005 || Math.abs(p.f - 1.1) < 0.005,
                hint: r`La frecuencia registrada es la distancia desde $f$ al número entero más cercano.`,
                solution: { f: 0.9 },
              },
              explain: r`Tanto $f = 0.9$ como $f = 1.1$ tienen un alias de 0,1: los píxeles registran una onda perezosa con un período de 10 píxeles, aunque las rayas reales son más finas que los píxeles. Las cámaras agregan un **filtro antialiasing** óptico que desenfoca la imagen muy ligeramente, eliminando detalles más finos de los que los píxeles pueden manejar.`,
            },
            {
              type: 'mcq',
              title: "Código de vestimenta",
              prompt: r`¿Por qué a menudo se les pide a los presentadores de televisión que no vistan ropa de finas rayas o cuadros?`,
              choices: [
                { t: "El fino patrón puede superponerse a los píxeles de la cámara formando brillantes bandas de muaré.", ok: true },
                { t: "Las rayas hacen que la imagen sea demasiado brillante.", why: "El brillo no es el problema. Los patrones finos y regulares interfieren con la cuadrícula de píxeles." },
                { t: "Los colores se fusionan entre sí.", why: "El problema es un patrón regular cerca del espaciado de píxeles: aliasing." },
              ],
              explain: r`A medida que el presentador se mueve, la frecuencia de las bandas en el sensor cambia y las bandas falsas se arrastran y brillan. Precisamente por esta razón los emisores evitan los patrones finos y regulares.`,
            },
            {
              type: 'numeric',
              title: "Poder resolutivo",
              prompt: r`El sensor de una cámara tiene 4.000 píxeles de ancho. ¿Cuál es el mayor número de pares (ciclos) de franjas claras y oscuras a lo largo de la imagen que puede grabar sin alias?`,
              answer: 2000,
              explain: r`El límite de Nyquist es medio ciclo por píxel: ciclos $\frac{4000}{2} = 2000$. Los patrones más finos se convierten en otros falsos y más toscos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos pantallas",
              prompt: r`Se colocan una encima de otra dos persianas con 50 y 52 hilos por cm. ¿A qué distancia (en cm) están las bandas anchas de muaré que ves?`,
              hint: r`Las bandas se repiten en la diferencia de las dos frecuencias, $52 - 50 = 2$ por cm. El espaciado es 1 ÷ eso.`,
              unit: 'cm',
              answer: 0.5,
              tol: 0.01,
              explain: r`Las bandas se repiten a la diferencia de frecuencia, $52 - 50 = 2$ por cm, por lo que están separadas 0,5 cm. Pequeñas diferencias en el espaciado crean bandas grandes y fáciles de ver, razón por la cual se utilizan patrones muaré para detectar pequeñas deformaciones en los materiales.`,
            },
          ],
          recap: [
            "Los patrones muaré son alias espaciales: detalles finos disfrazados de bandas toscas.",
            "Un patrón de f ciclos por píxel parece |f − k|; sólo f ≤ ½ es fiel.",
            "Las rejillas superpuestas forman bandas en la diferencia de frecuencia.",
          ],
        },
      ],
    },
  ],
};
