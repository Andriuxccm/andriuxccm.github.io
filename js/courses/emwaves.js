import { fix, sig } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const TAU = 2 * Math.PI;

// a band of the spectrum for a given log10(wavelength in metres)
const BANDS = [
  [-Infinity, -11, "rayos gamma", "Emitido por núcleos atómicos y en explosiones cósmicas."],
  [-11, -8, 'X-rays', "pasar a través del tejido blando: imágenes médicas"],
  [-8, -6.4, 'ultraviolet', "causa quemaduras solares; hace que algunos materiales sean fluorescentes"],
  [-6.4, -6.15, "luz visible", "La estrecha banda que nuestros ojos evolucionaron para ver."],
  [-6.15, -3, "infrarrojos", "radiación de calor; controles remotos de televisión; cámaras térmicas"],
  [-3, 0, "microondas", "hornos microondas, Wi-Fi, radar, teléfonos móviles, GPS"],
  [0, Infinity, "ondas de radio", "Radiodifusión FM y AM, radioastronomía."],
];
const band = (lg) => BANDS.find(([a, b]) => lg >= a && lg < b);
const fmtLen = (m) => {
  const units = [[1e3, 'km'], [1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm'], [1e-12, 'pm']];
  // three significant figures throughout: these values span many powers of ten (DESIGN.md, Live numbers)
  for (const [u, n] of units) if (m >= u) return `${sig(m / u, 3)} ${n}`;
  return `${sig(m / 1e-12, 3)} pm`;
};
const fmtFreq = (f) => {
  const units = [[1e18, 'EHz'], [1e15, 'PHz'], [1e12, 'THz'], [1e9, 'GHz'], [1e6, 'MHz'], [1e3, "kilociclos"]];
  for (const [u, n] of units) if (f >= u) return `${sig(f / u, 3)} ${n}`;
  return `${sig(f, 3)} Hz`;
};

// phased array: 8 antennas half a wavelength apart, phase step phi (degrees) between neighbours
const arrayGain = (thDeg, phiDeg, N = 8) => { const psi = Math.PI * Math.sin((thDeg * Math.PI) / 180) + (phiDeg * Math.PI) / 180; let re = 0, im = 0; for (let n = 0; n < N; n++) { re += Math.cos(n * psi); im += Math.sin(n * psi); } return Math.hypot(re, im) / N; };
const beamDir = (phiDeg) => { let best = 0, bg = -1; for (let t = -90; t <= 90; t += 0.25) { const g = arrayGain(t, phiDeg); if (g > bg) { bg = g; best = t; } } return best; };

// phase difference between the two components: held at 0°, 45°, 90°, … 315°, sliding between
const polPhi = (t) => { const k = Math.floor(t / 5), u = Math.min(1, Math.max(0, ((t % 5) - 3.6) / 1.4)); return (Math.PI / 4) * (k + u * u * (3 - 2 * u)); };

export default {
  id: 'emwaves',
  subject: 'physics',
  title: "Ondas electromagnéticas",
  level: "Avanzado",
  cover: 'emwaves',
  tagline: "Luz, radio y rayos X: un tipo de onda en un amplio espectro y cómo enviamos señales con ella.",
  description: r`En 1865, James Clerk Maxwell descubrió que la luz es una onda de campos eléctricos y magnéticos. Explore cómo viajan estas ondas, recorra el espectro desde la radio hasta los rayos gamma, juegue con polarizadores, mida la velocidad de la luz con un horno de microondas, vea por qué la luz misma puede empujar, transmitir un mensaje en una onda de radio y dirigir rayos con conjuntos en fase.`,
  prereq: "Magnetismo e inducción",
  chapters: [
    {
      title: "Olas de campos",
      summary: "La gran unificación de Maxwell.",
      lessons: [
        {
          id: 'maxwell',
          title: "La luz es una ola de campos",
          summary: "Eléctrico y magnético, juntos",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Una ola autosostenida",
              body: r`Dos descubrimientos del electromagnetismo:
- Un **campo magnético cambiante** crea un campo eléctrico (ley de Faraday: así funcionan los generadores).
- Un **campo eléctrico cambiante** crea un campo magnético (adición de Maxwell).

Póngalos juntos: un campo E cambiante genera un campo B cambiante, el cual genera un campo E cambiante, y así sucesivamente. El patrón puede **viajar por sí solo**, incluso a través del espacio vacío. Maxwell calculó su velocidad a partir de dos constantes medidas en laboratorios eléctricos y obtuvo la velocidad de la luz.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una onda electromagnética",
              body: r`El $\blue{\text{campo eléctrico}}$ oscila hacia arriba y hacia abajo. El $\coral{\text{campo magnético}}$ oscila en dirección perpendicular y horizontal (dibujado en perspectiva). La onda viaja hacia la derecha.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 12.5, ymin: -2.6, ymax: 2.6, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  t: { min: 0, max: 1e9, step: 0.001, value: 0, slider: false },
                  lam: { min: 2, max: 6, step: 0.5, value: 4, label: "longitud de onda", color: 'violet', format: (v) => fix(v, 1) },
                },
                extra: ({ plot, p, s }) => {
                  const k = TAU / p.lam, w = TAU * 0.4;
                  const E = (x) => 1.6 * Math.sin(k * x - w * p.t);
                  const els = [s('line', { x1: plot.X(0), x2: plot.X(12), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2, 'marker-end': 'url(#arrowhead)' })];
                  let dE = '', dB = '';
                  for (let i = 0; i <= 240; i++) {
                    const x = (12 * i) / 240;
                    const e = E(x), b = 0.9 * E(x);
                    dE += `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(e).toFixed(1)}`;
                    dB += `${i ? 'L' : 'M'}${plot.X(x - 0.55 * b).toFixed(1)} ${plot.Y(-0.5 * b).toFixed(1)}`;
                  }
                  for (let x = 0.25; x < 12; x += 0.5) {
                    const e = E(x), b = 0.9 * e;
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(e), stroke: 'var(--blue)', 'stroke-width': 1.5, opacity: 0.45 }));
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(x - 0.55 * b), y2: plot.Y(-0.5 * b), stroke: 'var(--coral)', 'stroke-width': 1.5, opacity: 0.45 }));
                  }
                  els.push(s('path', { d: dB, fill: 'none', class: 'st-coral', 'stroke-width': 3 }), s('path', { d: dE, fill: 'none', class: 'st-blue', 'stroke-width': 3.5 }));
                  return els;
                },
                readout: () => r`$\blue{E}$ y $\coral{B}$ suben y bajan **juntos**, en ángulo recto entre sí y con la dirección de viaje.`,
              },
              after: r`Las ondas electromagnéticas son **transversales**: ambos campos se mueven en la dirección de viaje, nunca a lo largo de ella. Todos ellos, radio, luz y rayos X, viajan a través del vacío a la misma velocidad, $c$.`,
            },
            {
              type: 'numeric',
              title: "La parte magnética",
              prompt: r`En una onda electromagnética la intensidad del campo magnético es $B = \frac{E}{c}$. Una señal de radio fuerte cerca de un transmisor tiene $E = 300$ V/m. ¿Qué es $B$, en microtesla? ($c = 3 \times 10^8$ m/s.)`,
              hint: r`Tesla $B = \frac{300}{3 \times 10^8}$. Un microtesla es $10^{-6}$ T.`,
              unit: 'µT',
              answer: 1,
              wrong: [{ v: 9e10, why: "Divide por c, no multipliques." }, { v: 1e-6, why: "Eso es en tesla. Convertir a microtesla." }],
              explain: r`$B = \frac{300}{3 \times 10^8} = 10^{-6}$ T $= 1$ µT, aproximadamente 50 veces más débil que el campo magnético de la Tierra. La parte magnética de la luz es pequeña en estas unidades, pero transporta exactamente la mitad de la energía de la onda.`,
            },
            {
              type: 'mcq',
              title: "Sacudir una carga",
              prompt: "¿Qué necesita hacer una partícula cargada para enviar una onda electromagnética?",
              choices: [
                { t: "Acelerar: acelerar, desacelerar o cambiar de dirección", ok: true },
                { t: "Simplemente muévete a una velocidad constante", why: "Una carga que se mueve constantemente lleva consigo su campo pero no irradia. Tiene que acelerar." },
                { t: "Siéntate quieto", why: "Una carga en reposo tiene un campo eléctrico estacionario, sin ondas." },
              ],
              explain: r`Sólo se irradian cargas **acelerantes**. Los electrones que chapotean de un lado a otro en una antena generan ondas de radio; los electrones que chocan contra un objetivo metálico en un tubo de rayos X producen rayos X; Los electrones que giran alrededor de un sincrotrón producen rayos de luz brillantes. Cada onda electromagnética comenzaba con la sacudida de una carga.`,
            },
            {
              type: 'mcq',
              title: "No se necesita medio",
              prompt: r`El sonido necesita aire para viajar. ¿Qué necesita la luz?`,
              choices: [
                { t: r`Nada: las ondas electromagnéticas viajan a través del espacio vacío, cada campo regenera al otro`, ok: true },
                { t: r`Un espacio de relleno de "éter" invisible`, why: r`Los físicos del siglo XIX así lo creían, pero el experimento de Michelson-Morley no encontró señales de ello.` },
                { t: r`Aire, como sonido`, why: r`La luz atraviesa el vacío entre el Sol y la Tierra.` },
              ],
              explain: r`Un campo eléctrico cambiante crea un campo magnético y viceversa, por lo que la onda se transporta. Por eso podemos ver estrellas en el espacio vacío y por eso finalmente se abandonó el "éter luminífero".`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El cálculo de Maxwell",
              prompt: r`La teoría de Maxwell predice una velocidad $c = \dfrac{1}{\sqrt{\mu_0 \varepsilon_0}}$. Con $\mu_0 = 1.257 \times 10^{-6}$ y $\varepsilon_0 = 8.854 \times 10^{-12}$ (unidades SI), ¿qué es $c$? Dáselo en unidades de $10^8$ m/s.`,
              unit: r`$\times 10^8$ m/s`,
              answer: 1 / Math.sqrt(1.257e-6 * 8.854e-12) / 1e8,
              tol: 0.01,
              wrong: [{ v: 0.334, tol: 0.01, why: r`Necesitas el **recíproco**: $c = 1/\sqrt{\mu_0\varepsilon_0}$.` }, { v: 9, tol: 0.1, why: r`No olvides la raíz cuadrada: $c^2 = 1/(\mu_0\varepsilon_0) \approx 9 \times 10^{16}$.` }],
              explain: r`$\mu_0\varepsilon_0 \approx 1.113 \times 10^{-17}$, entonces $c = 1/\sqrt{1.113 \times 10^{-17}} \approx 3.00 \times 10^8$ m/s. Maxwell escribió que "difícilmente podemos evitar la inferencia de que la luz consiste en ondulaciones transversales del mismo medio que es la causa de los fenómenos eléctricos y magnéticos". Heinrich Hertz lo confirmó en 1887 generando ondas de radio en su laboratorio.`,
            },
          ],
          recap: [
            "Los campos eléctricos y magnéticos cambiantes se crean entre sí y viajan como una onda.",
            "Las ondas EM son transversales: E y B son perpendiculares entre sí y a la dirección de viaje.",
            r`Todas las ondas EM se mueven a $c = 1/\sqrt{\mu_0\varepsilon_0} \approx 3.00 \times 10^8$ m/s en el vacío.`,
          ],
        },
        {
          id: 'spectrum',
          title: "El espectro",
          summary: "De la radio a los rayos gamma",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una ola, muchos nombres",
              body: r`La luz, la radio y los rayos X sólo se diferencian en la longitud de onda. Deslícese por el espectro (cada tic es un factor de 10 en longitud de onda).`,
              widget: {
                kind: 'graph', xmin: -13.5, xmax: 3.5, ymin: -1.4, ymax: 1.5, grid: false, axes: false, height: 200,
                params: { lg: { min: -13, max: 3, step: 0.25, value: -6.25, label: "longitud de onda", color: 'violet', format: (v) => fmtLen(10 ** v) } },
                extra: ({ plot, p, s }) => {
                  const cols = ['violet', 'blue', 'violet', 'amber', 'coral', 'teal', 'blue'];
                  const els = [];
                  BANDS.forEach(([a, b], i) => {
                    const x0 = Math.max(a, -13), x1 = Math.min(b, 3);
                    els.push(s('rect', { x: plot.X(x0), y: plot.Y(0.35), width: plot.X(x1) - plot.X(x0), height: plot.Y(-0.35) - plot.Y(0.35), class: `fl-${cols[i]}`, opacity: 0.18 + 0.1 * (i % 2), stroke: 'var(--card)', 'stroke-width': 1 }));
                  });
                  // a rainbow for the visible band
                  const vis = ['#7b3fd6', '#2f6bff', '#18a058', '#f2c200', '#ff7a1a', '#e5322d'];
                  vis.forEach((c, i) => {
                    const x0 = -6.4 + (0.25 * i) / 6;
                    els.push(s('rect', { x: plot.X(x0), y: plot.Y(0.35), width: plot.X(x0 + 0.25 / 6) - plot.X(x0) + 0.5, height: plot.Y(-0.35) - plot.Y(0.35), fill: c }));
                  });
                  for (let e = -13; e <= 3; e++) els.push(s('line', { x1: plot.X(e), x2: plot.X(e), y1: plot.Y(-0.35), y2: plot.Y(-0.55), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(s('text', { x: plot.X(-13), y: plot.Y(-0.95), class: 'lbl', text: "← corto, mucha energía" }));
                  els.push(s('text', { x: plot.X(3), y: plot.Y(-0.95), 'text-anchor': 'end', class: 'lbl', text: "largo, poca energía →" }));
                  els.push(s('path', { d: `M${plot.X(p.lg)} ${plot.Y(0.45)} l-9 -14 h18 Z`, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => {
                  const [, , name, use] = band(p.lg);
                  const lam = 10 ** p.lg;
                  return r`**${name}**: $\lambda = $ ${fmtLen(lam)}, $f = $ ${fmtFreq(3e8 / lam)}. ${use[0].toUpperCase() + use.slice(1)}.`;
                },
              },
              after: r`La luz visible, desde aproximadamente 400 nm (violeta) hasta 700 nm (roja), es una pequeña porción del espectro completo. Para cada onda, $c = f\lambda$: una longitud de onda más corta significa una frecuencia más alta.`,
            },
            {
              type: 'numeric',
              title: "Una estación de FM",
              prompt: r`Una estación de radio FM transmite a 100 MHz. ¿Cuál es su longitud de onda?`,
              hint: r`Longitud de onda $= \frac{c}{f} = \frac{3 \times 10^8}{100 \times 10^6}$ metros.`,
              unit: 'm',
              answer: 3,
              wrong: [{ v: 3e16, why: r`$\lambda = c / f$: divide, no multipliques.` }, { v: 0.33, tol: 0.01, why: r`Ese es $f / c$ (con las unidades mezcladas). Utilice $\lambda = \frac{3 \times 10^8}{1 \times 10^8}$.` }, { v: 3000000, why: "Mega significa 10⁶, por lo que 100 MHz = 10⁸ Hz." }],
              explain: r`$\lambda = \dfrac{c}{f} = \dfrac{3 \times 10^8}{10^8} = 3$ m.`,
            },
            {
              type: 'explain',
              title: "Fotones",
              body: r`La luz también viene en paquetes de energía llamados **fotones** (ver el curso de Física Cuántica). Cada fotón lleva energía.
$$E = hf, \qquad h = 6.63 \times 10^{-34}\ \text{J·s}$$
Entonces las ondas de alta frecuencia tienen fotones de alta energía. Un solo fotón ultravioleta o de rayos X transporta suficiente energía para romper enlaces químicos, incluso en el ADN. Los fotones de radio transportan miles de millones de veces menos.`,
            },
            {
              type: 'numeric',
              title: "Longitud de onda wifi",
              prompt: r`El Wi-Fi suele utilizar ondas de radio a 2,4 GHz. ¿Cuál es su longitud de onda, en centímetros? ($c = 3 \times 10^8$ m/s.)`,
              hint: r`$\lambda = \frac{c}{f} = \frac{3 \times 10^8}{2.4 \times 10^9}$m. Luego convierte a centímetros.`,
              unit: 'cm',
              answer: 12.5,
              tol: 0.05,
              wrong: [{ v: 0.125, tol: 0.001, why: r`Eso está en metros. Convertir a centímetros.` }],
              explain: r`$\lambda = \frac{3 \times 10^8}{2.4 \times 10^9} = 0.125$ m $= 12.5$ cm. Los hornos microondas utilizan casi la misma frecuencia (2,45 GHz), por lo que un microondas en funcionamiento puede interferir con la conexión Wi-Fi.`,
            },
            {
              type: 'numeric',
              title: "Un fotón de rayos X",
              prompt: r`La energía de un fotón es $E = \frac{1240\ \text{eV·nm}}{\lambda}$. ¿Cuál es la energía de un fotón de rayos X con una longitud de onda de 0,1 nm, en keV?`,
              unit: 'keV',
              answer: 12.4,
              tol: 0.05,
              explain: r`$\frac{1240}{0.1} = 12{,}400$ eV $= 12.4$ keV, miles de veces los 2-3 eV de un fotón visible, suficiente para arrancar electrones de los átomos. Por eso los rayos X son ionizantes y la luz visible no.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Cuáles pueden dañar las células?",
              prompt: r`¿Por qué la luz ultravioleta puede causar quemaduras solares, mientras que ni siquiera una lámpara roja muy brillante puede causar quemaduras solares?`,
              choices: [
                { t: "Cada fotón ultravioleta tiene suficiente energía para romper los enlaces moleculares; Los fotones rojos no, no importa cuántos lleguen.", ok: true },
                { t: "La luz ultravioleta es más brillante", why: "Ni siquiera una luz roja muy brillante arde de esta manera. Se trata de la energía de cada fotón, no del total." },
                { t: "Los rayos UV viajan más rápido", why: "Todas las ondas EM viajan a la misma velocidad, c." },
              ],
              explain: r`El daño ocurre un fotón a la vez. Un fotón ultravioleta (alrededor de 300 nm) transporta aproximadamente 4 eV, suficiente para romper los enlaces del ADN. Un fotón rojo (700 nm) transporta alrededor de 1,8 eV, lo cual no es suficiente, por muchos que lleguen. Esta es la misma física que el efecto fotoeléctrico.`,
            },
          ],
          recap: [
            "La radio, las microondas, los infrarrojos, los visibles, los rayos UV, los rayos X y los rayos gamma son todas ondas EM.",
            r`$c = f\lambda$. La luz visible se extiende entre 400 y 700 nm.`,
            r`Energía del fotón $E = hf$: los fotones de alta frecuencia pueden romper los enlaces químicos.`,
          ],
        },
      ],
    },
    {
      title: "Trabajar con ondas",
      summary: "Polarización, antenas y presión.",
      lessons: [
        {
          id: 'polarisation',
          title: "Polarización",
          summary: "Filtros, gafas de sol y una paradoja",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "¿En qué dirección se mueve?",
              body: r`La dirección en la que oscila el campo eléctrico de una onda es su **polarización**. La luz ordinaria (del Sol o de una bombilla) es una mezcla de todas las direcciones: **no polarizada**.

Un **polarizador** solo deja pasar la componente del campo a lo largo de su eje. La luz no polarizada pierde **la mitad** de su intensidad al pasar. La luz que ya está polarizada en un ángulo $\theta$ con respecto al eje del polarizador se reduce mediante la **ley de Malus**:
$$I = I_0 \cos^2\theta$$`,
            },
            { /*anim:emwaves*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos movimientos, un patrón",
              body: r`Mira hacia abajo un rayo de luz que viene hacia ti. Su campo eléctrico es la suma de un {coral:movimiento horizontal} y un {blue:movimiento vertical} del mismo tamaño y frecuencia. La {tinta:flecha negra} es el campo total; su punta deja un rastro que se desvanece. Observa lo que sucede cuando el movimiento vertical se desliza detrás del horizontal.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.6, ymax: 1.6, grid: false, axes: false, maxWidth: 340,
                animate: { param: 't', speed: 1, max: 40, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const ph = polPhi(p.t), w = 2 * Math.PI * 0.8 * p.t, els = [], E = (wt) => [Math.cos(wt), Math.cos(wt - ph)];
                  els.push(s('line', { x1: plot.X(-1.5), x2: plot.X(1.5), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.5), y2: plot.Y(1.5), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  const trail = [];
                  for (let i = 0; i <= 90; i++) { const [x, y] = E((2 * Math.PI * i) / 90); trail.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`); }
                  els.push(s('path', { d: trail.join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  for (let k = 1; k <= 14; k++) { const [x, y] = E(w - 0.12 * k); els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 4 - 0.2 * k, class: 'fl-ink', opacity: 0.55 * (1 - k / 15) })); }
                  const [x, y] = E(w);
                  const arrow = (x0, y0, x1, y1, col, wd) => { const X0 = plot.X(x0), Y0 = plot.Y(y0), X1 = plot.X(x1), Y1 = plot.Y(y1), L = Math.hypot(X1 - X0, Y1 - Y0); if (L < 3) return null; const a = Math.atan2(Y1 - Y0, X1 - X0), h = Math.min(11, L / 2); return s('path', { d: `M${X0} ${Y0}L${X1} ${Y1}M${X1 - h * Math.cos(a - 0.45)} ${Y1 - h * Math.sin(a - 0.45)}L${X1} ${Y1}L${X1 - h * Math.cos(a + 0.45)} ${Y1 - h * Math.sin(a + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': wd, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
                  for (const el of [arrow(0, 0, x, 0, 'coral', 3), arrow(0, 0, 0, y, 'blue', 3), arrow(0, 0, x, y, 'ink', 4)]) if (el) els.push(el);
                  return els;
                },
                readout: (p) => { const deg = (polPhi(p.t) * 180) / Math.PI, d = Math.round(deg), name = Math.abs(deg - d) > 0.5 ? "cambiando" : d % 180 === 0 ? `**lineal**, a lo largo de la diagonal ${d === 0 ? "subiendo" : "cayendo"}` : d === 90 ? "**circular**, girando en sentido antihorario" : d === 270 ? "**circular**, girando en el sentido de las agujas del reloj" : "**elíptica**"; return `meneo vertical ${fix(deg, 0)}° detrás · ${name}`; },
              },
              after: r`En paso (o exactamente opuesto), los dos movimientos se suman a un único movimiento en línea recta: polarización **lineal**, en ángulo. Con un cuarto de ciclo de diferencia, el campo nunca se contrae: simplemente gira y gira, polarización **circular**. Cualquier valor intermedio da una **elipse**. Entonces cada polarización es una mezcla de dos lineales. Así se fabrican los filtros circulares de las gafas de cine 3D: un polarizador lineal, más una capa transparente que retrasa uno de los dos movimientos un cuarto de ciclo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos polarizadores",
              body: r`La luz no polarizada pasa a través de un polarizador vertical y luego de un segundo polarizador en el ángulo $\theta$. Gira el segundo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 0, ymax: 0.55, grid: 15, gridY: 0.1, height: 300, axes: { xlabel: "θ (grados)", ylabel: 'I / I₀' },
                params: { th: { min: 0, max: 90, step: 5, value: 30, label: "ángulo θ", color: 'violet', format: (v) => `${v}°` } },
                curves: [{ f: (x) => 0.5 * Math.cos((x * Math.PI) / 180) ** 2, color: 'violet' }],
                points: [{ x: (p) => p.th, y: (p) => 0.5 * Math.cos((p.th * Math.PI) / 180) ** 2, color: 'coral' }],
                readout: (p) => r`después de ambos polarizadores: $I = \tfrac12 I_0 \cos^2 ${p.th}° = ${(0.5 * Math.cos((p.th * Math.PI) / 180) ** 2).toFixed(3)}\,I_0$`,
              },
              after: r`A 0° pasa toda la luz del primer polarizador (la mitad de la original). A 90°, los polarizadores se **cruzan** y no pasa nada.`,
            },
            {
              type: 'numeric',
              title: "La paradoja de los tres polarizadores",
              widget: {
                kind: 'figure', h: 220, label: "Luz no polarizada que pasa por tres polarizadores seguidos, a 0°, 45° y 90°", maxWidth: 540,
                draw: () => {
                  const P = [[170, 0], [300, 45], [430, 90]], I = ['1', '½', '?', '?'];
                  const filt = ([x, a]) => { const r = 48, d = [Math.sin(a * Math.PI / 180), -Math.cos(a * Math.PI / 180)];
                    return [Dw.circle([x, 100], r, { fill: 'violet', stroke: 'ink-2', width: 2.5 }), Dw.seg([x - d[0] * (r - 6), 100 - d[1] * (r - 6)], [x + d[0] * (r - 6), 100 + d[1] * (r - 6)], { color: 'ink', width: 4 }), Dw.label(x, 170, a + '°', { size: 15, weight: 700 })]; };
                  return [Dw.box(30, 94, 540, 12, 'amber', { rx: 6, soft: true }), Dw.pointer(540, 100, 585, 100, 'amber', 4),
                    ...P.flatMap(filt), ...[[75, 0], [235, 1], [365, 2], [500, 3]].map(([x, k]) => Dw.label(x, 50, I[k], { size: 18, weight: 700, color: k > 1 ? 'coral' : null })),
                    Dw.label(75, 140, "no polarizado", { size: 13, color: 'ink-2' }), Dw.label(300, 204, "barra negra: la dirección que deja pasar cada polarizador", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`Dos polarizadores cruzados (0° y 90°) bloquean toda la luz. Ahora desliza un **tercer** polarizador a 45° **entre** ellos. ¿Qué fracción de la luz original no polarizada pasa?`,
              hint: r`El primer polarizador deja pasar la mitad de la luz no polarizada. Después de eso, cada polarizador en el ángulo $\theta$ con respecto al movimiento de la luz pasa por $\cos^2\theta$ y $\cos^2 45° = \frac12$.`,
              answer: 0.125,
              tol: 0.002,
              wrong: [{ v: 0, why: "Sorprendentemente, añadir un filtro deja pasar la luz. Aplique la ley de Malus en cada paso." }, { v: 0.25, why: r`No olvides que el primer polarizador reduce a la mitad la luz no polarizada: $\frac12 \times \cos^2 45° \times \cos^2 45°$.` }, { v: 0.5, why: r`Cada paso de 45° pasa sólo por $\cos^2 45° = \frac12$.` }],
              explain: r`Primer polarizador: $\tfrac12$. A través del filtro de 45°: $\times \cos^2 45° = \tfrac12$. A través del filtro de 90° (a 45° de distancia): $\times \tfrac12$ nuevamente. Total: $\tfrac18$ del original. Agregar un filtro deja pasar **más** luz, porque cada polarizador no solo bloquea: **reorienta** la polarización a lo largo de su propio eje.`,
            },
            {
              type: 'numeric',
              title: "Treinta grados",
              prompt: r`La luz no polarizada pasa a través de un polarizador vertical y luego de un segundo polarizador en $30°$. ¿Qué porcentaje de la intensidad original pasa? (Utilice $I = \frac12 I_0 \cos^2\theta$.)`,
              unit: '%',
              answer: 50 * Math.cos(Math.PI / 6) ** 2,
              tol: 0.1,
              wrong: [{ v: 75, why: r`No olvide que el primer polarizador reduce a la mitad la luz no polarizada.` }],
              explain: r`$\frac12 \times \cos^2 30° = \frac12 \times \frac34 = \frac38 = 37.5\%$. Los fotógrafos giran un filtro polarizador para controlar los reflejos y oscurecer los cielos exactamente de esta manera.`,
            },
            {
              type: 'numeric',
              title: "Treinta grados de diferencia",
              prompt: r`La luz polarizada pasa por un polarizador girado $30°$ desde su polarización. Según la ley de Malus, ¿qué porcentaje logra pasar?`,
              unit: '%',
              answer: 75,
              tol: 0.5,
              explain: r`$\cos^2 30° = \frac34 = 75\%$. En $45°$ sería el 50% y en $90°$ nada.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Gafas de sol polarizadas",
              prompt: r`El resplandor reflejado en un lago o en una carretera mojada está en gran medida polarizado **horizontalmente**. ¿Hacia dónde debe apuntar el eje de las gafas de sol polarizadas?`,
              cols: 2,
              choices: [
                { t: "verticales", ok: true },
                { t: "Horizontales", why: "Eso dejaría pasar el resplandor. Bloquea la polarización horizontal transmitiendo vertical." },
                { t: "A 45°", why: "Eso sólo reduciría el resplandor a la mitad. Vertical lo bloquea mejor." },
              ],
              explain: r`Un eje vertical bloquea el deslumbramiento polarizado horizontalmente ($\cos^2 90° = 0$) y deja pasar la mitad de la luz normal no polarizada. Incline la cabeza mientras usa gafas de sol polarizadas y el resplandor volverá. Las pantallas LCD también emiten luz polarizada, razón por la cual algunas se oscurecen cuando se ven a través de lentes polarizadas en el ángulo incorrecto.`,
            },
          ],
          recap: [
            "La polarización es la dirección en la que oscila el campo eléctrico.",
            r`Luz no polarizada: un polarizador pasa la mitad. Luz polarizada: $I = I_0\cos^2\theta$.`,
            "Un polarizador central a 45° deja pasar 1/8 por dos polarizadores cruzados.",
          ],
        },
        {
          id: 'microwaves',
          title: "Antenas y Microondas",
          summary: "Medir c en tu cocina",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Antenas",
              body: r`Una antena es un conductor en el que los electrones son empujados hacia adelante y hacia atrás a la frecuencia de la onda. Funciona mejor cuando su longitud coincide con la longitud de onda: un diseño común es un **dipolo de media onda**, con una longitud total $\lambda/2$.

Por eso las antenas se redujeron a medida que aumentaron las frecuencias: las torres de radio AM tienen decenas de metros de altura o más, mientras que las antenas de gigahercios de un teléfono caben dentro de su carcasa.`,
            },
            {
              type: 'numeric',
              title: "Una antena wifi",
              prompt: r`El Wi-Fi rápido también utiliza una banda de 5 GHz. ¿Cuánto mide una antena dipolo de media onda, en centímetros?`,
              hint: r`Longitud de onda $= \frac{3 \times 10^8}{5 \times 10^9}$ m $= 6$ cm. Un dipolo de media onda es la mitad de eso.`,
              unit: 'cm',
              answer: 3,
              tol: 0.05,
              wrong: [{ v: 6, tol: 0.05, why: r`Esa es la longitud de onda completa. Un dipolo de media onda es $\lambda/2$.` }, { v: 1.5, tol: 0.05, why: r`Ese es $\lambda/4$. La pregunta pide media longitud de onda.` }],
              explain: r`$\lambda = \dfrac{3 \times 10^8}{5 \times 10^9} = 0.06$ m $= 6$ cm, por lo que un dipolo de media onda mide aproximadamente **3 cm**: lo suficientemente pequeño como para ocultar varios dentro de un enrutador, uno para cada banda y flujo.`,
            },
            {
              type: 'explain',
              title: "El chocolate y la velocidad de la luz",
              body: r`Un horno microondas llena su caja con **ondas estacionarias** a 2,45 GHz. En los antinodos, el campo es fuerte y los alimentos se calientan rápidamente. En los nudos apenas calienta. Los puntos calientes adyacentes están separados por **media longitud de onda**.

Saque el plato giratorio, coloque una barra de chocolate y encienda el horno durante unos 20 segundos. Aparecen manchas derretidas en los antinodos. ¡Mide su espacio y podrá calcular la velocidad de la luz!`,
            },
            {
              type: 'numeric',
              title: "Física de la cocina",
              prompt: r`Los puntos derretidos del chocolate están separados por 6,1 cm y la etiqueta del horno dice 2450 MHz. ¿Qué valor de $c$ da esto? Responda en unidades de $10^8$ m/s.`,
              hint: r`Los puntos calientes vecinos están separados por media longitud de onda, por lo que $\lambda = 2 \times 6.1$ cm. Luego $c = f\lambda$ con $f = 2.45 \times 10^9$ Hz y $\lambda$ en metros.`,
              unit: r`$\times 10^8$ m/s`,
              answer: 2 * 0.061 * 2.45e9 / 1e8,
              tol: 0.02,
              wrong: [{ v: 1.49, tol: 0.02, why: r`Los puntos están separados **media** longitud de onda: $\lambda = 2 \times 6.1$ cm.` }, { v: 29890, tol: 60, why: "Primero convierta a unidades SI: 12,2 cm = 0,122 m y 2450 MHz = 2,45 × 10⁹ Hz." }],
              explain: r`$\lambda = 2 \times 6.1 = 12.2$ cm $= 0.122$ m. Entonces $c = f\lambda = 2.45 \times 10^9 \times 0.122 \approx 2.99 \times 10^8$ m/s. ¡Nada mal para una cocina!`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Ondas estacionarias en el horno",
              body: r`Las microondas rebotan entre las paredes metálicas del horno y forman una **onda estacionaria**: algunos puntos oscilan fuertemente, otros no oscilan en absoluto. Pase por un ciclo y observe dónde se derretiría una barra de chocolate (abajo).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: -1.9, ymax: 1.3, grid: false, axes: false, maxWidth: 560, height: 260,
                params: { t: { min: 0, max: 1, step: 0.02, value: 0.1, label: "tiempo (fracción de un ciclo)", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => Math.abs(Math.sin(2 * Math.PI * x)), color: 'muted', dash: true }, { f: (x) => -Math.abs(Math.sin(2 * Math.PI * x)), color: 'muted', dash: true }, { f: (x, p) => Math.sin(2 * Math.PI * x) * Math.cos(2 * Math.PI * p.t), color: 'violet', width: 3 }],
                extra: ({ plot, s }) => { const out = [s('rect', { x: plot.X(0), y: plot.Y(-1.4), width: plot.X(3) - plot.X(0), height: plot.Y(-1.8) - plot.Y(-1.4), rx: 4, class: 'fl-amber-soft', stroke: 'var(--amber)' })]; for (let k = 0; k < 6; k++) out.push(s('ellipse', { cx: plot.X(0.25 + 0.5 * k), cy: plot.Y(-1.6), rx: 14, ry: 7, class: 'fl-coral' })); for (let k = 0; k <= 6; k++) out.push(s('line', { x1: plot.X(0.5 * k), x2: plot.X(0.5 * k), y1: plot.Y(-1.25), y2: plot.Y(1.25), stroke: 'var(--line-2)', 'stroke-dasharray': '2 4' })); return out; },
                readout: () => "el campo nunca se mueve en los nodos (líneas de puntos); Los puntos de fusión se encuentran a medio camino entre ellos, **a media longitud de onda de distancia**",
              },
              after: r`Los nodos permanecen quietos y los antinodos oscilan con mayor fuerza, por lo que el calentamiento es más intenso cada media longitud de onda. Por eso los hornos tienen platos giratorios, y quitar el plato giratorio y medir los puntos derretidos permite calcular la longitud de onda.`,
            },
            {
              type: 'mcq',
              title: "Un mito común",
              prompt: r`¿Es 2,45 GHz una "frecuencia de resonancia" especial de las moléculas de agua?`,
              choices: [
                { t: "No: el agua absorbe una amplia gama de frecuencias de microondas y 2,45 GHz es un compromiso práctico", ok: true },
                { t: "Sí: el agua absorbe sólo exactamente a 2,45 GHz", why: "El agua líquida absorbe microondas en un rango muy amplio. No se trata de ninguna resonancia aguda." },
              ],
              explain: r`Las moléculas de agua son **polares**: el campo oscilante las sigue retorciendo y empujan a sus vecinas, convirtiendo la energía de la onda en calor. Eso funciona en una amplia gama de frecuencias. 2,45 GHz es una banda asignada internacionalmente, elegida como compensación: las frecuencias más bajas penetran más profundamente en los alimentos pero se calientan más lentamente. (El agua absorbe con mayor fuerza a frecuencias mucho más altas, pero entonces las ondas no penetrarían mucho).`,
            },
          ],
          recap: [
            "Una antena dipolo de media onda tiene aproximadamente λ/2 de largo.",
            "Los hornos microondas producen ondas estacionarias. Los puntos calientes están separados por λ/2.",
            "Las microondas calientan los alimentos girando las moléculas polares de agua, no mediante una resonancia aguda.",
          ],
        },
        {
          id: 'pressure',
          title: "Empujes ligeros",
          summary: "Presión de radiación y velas solares.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Momento sin masa",
              body: r`Las ondas electromagnéticas transportan **impulso** además de energía. Un haz de intensidad $I$ (W/m²) que se absorbe completamente empuja una superficie con presión
$$P = \frac{I}{c}$$
Un espejo perfecto recibe **el doble** de empuje, $2I/c$, porque la luz rebota (al igual que una pelota que rebota en una pared le da el doble de impulso que una pelota que se pega).`,
            },
            {
              type: 'numeric',
              title: "El empujón de la luz del sol",
              prompt: r`Cerca de la Tierra, la luz solar tiene una intensidad de 1.361 W/m². ¿Qué presión ejerce sobre un espejo perfecto orientado hacia el Sol? Respuesta en micropascales (μPa).`,
              hint: r`Un espejo hace rebotar la luz, por lo que recibe el doble de impulso: $P = \frac{2I}{c}$.`,
              unit: 'µPa',
              answer: (2 * 1361) / 3e8 * 1e6,
              tol: 0.1,
              wrong: [{ v: 4.54, tol: 0.05, why: "Eso es para una superficie absorbente. Un espejo recibe el doble de empuje." }, { v: 0.0091, tol: 0.001, why: r`Convertir a micropascales: multiplicar pascales por $10^6$.` }],
              explain: r`$P = \dfrac{2I}{c} = \dfrac{2 \times 1361}{3 \times 10^8} \approx 9.1 \times 10^{-6}$ Pa $= 9.1$ µPa: aproximadamente una diez milmillonésima parte de la presión atmosférica. Diminuto, pero nunca se detiene y en el espacio no hay fricción.`,
            },
            {
              type: 'numeric',
              title: "El empujón de un fotón",
              prompt: r`Un fotón de longitud de onda $\lambda$ lleva impulso $p = \frac{h}{\lambda}$, con $h = 6.63 \times 10^{-34}$ J·s. ¿Cuál es el momento de un fotón verde ($\lambda = 500$ nm), en unidades de $10^{-27}$ kg·m/s? (2 decimales.)`,
              unit: r`$\times 10^{-27}$ kg·m/s`,
              answer: 6.63e-34 / 500e-9 / 1e-27,
              tol: 0.01,
              wrong: [{ v: 6.63e-34 * 500e-9 / 1e-27, tol: 1e-9, why: r`Dividir por la longitud de onda: $\frac{6.63 \times 10^{-34}}{5 \times 10^{-7}}$.` }],
              explain: r`$p = \frac{6.63 \times 10^{-34}}{5 \times 10^{-7}} \approx 1.33 \times 10^{-27}$ kg·m/s. Inimaginablemente pequeño, pero un rayo de sol genera alrededor de $10^{21}$ fotones por metro cuadrado por segundo, y esos se suman al impulso que calculaste.`,
            },
            {
              type: 'mcq',
              title: "Pinzas ópticas",
              prompt: r`Arthur Ashkin ganó una parte del Premio Nobel de Física de 2018 por sus "pinzas ópticas". ¿Qué hacen?`,
              choices: [
                { t: "Utiliza el empujar y tirar de un rayo láser fuertemente enfocado para sostener y mover objetos pequeños como células y ADN.", ok: true },
                { t: "Cortar materiales con láser", why: "El corte por láser utiliza calor. Las pinzas ópticas utilizan el impulso de la luz para atrapar partículas suavemente." },
                { t: "Doblar la luz alrededor de los objetos para ocultarlos.", why: "Eso es camuflaje de invisibilidad. Las pinzas atrapan objetos con el impulso de la luz." },
              ],
              explain: r`Una perla transparente dobla un rayo láser enfocado y, según la tercera ley de Newton, el cambio de impulso del haz empuja la perla hacia el foco, donde la luz es más brillante. Los biólogos utilizan pinzas ópticas para agarrar células individuales, estirar moléculas de ADN y medir las fuerzas de piconewton de los motores moleculares.`,
            },
            {
              type: 'interactive',
              title: "Dimensionar una vela solar",
              body: r`La luz del sol cerca de la Tierra empuja un espejo perfecto con aproximadamente $9.1 \times 10^{-6}$ N por metro cuadrado. Una nave espacial de 10 kg (vela incluida) necesita una aceleración de **1 mm/s²**. Encuentra el lado de la vela cuadrada.`,
              widget: {
                kind: 'graph', equal: true, xmin: -35, xmax: 35, ymin: -35, ymax: 35, grid: false, axes: false, maxWidth: 320,
                params: { L: { min: 5, max: 60, step: 0.1, value: 15, label: "lado de vela", color: 'amber', format: (v) => `${v.toFixed(1)} m` } },
                extra: ({ plot, p, s }) => { const h = p.L / 2; return [s('rect', { x: plot.X(-h), y: plot.Y(h), width: plot.X(h) - plot.X(-h), height: plot.Y(-h) - plot.Y(h), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 }), s('line', { x1: plot.X(-h), y1: plot.Y(h), x2: plot.X(h), y2: plot.Y(-h), stroke: 'var(--amber)' }), s('line', { x1: plot.X(-h), y1: plot.Y(-h), x2: plot.X(h), y2: plot.Y(h), stroke: 'var(--amber)' }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-ink' }), s('rect', { x: plot.X(-33), y: plot.Y(-31), width: plot.X(-31) - plot.X(-33), height: plot.Y(-33) - plot.Y(-31), class: 'fl-coral' }), s('text', { x: plot.X(-29.5), y: plot.Y(-33), class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: "2 millones de personas" })]; },
                readout: (p) => { const a = (9.07e-6 * p.L * p.L) / 10; return `área ${(p.L * p.L).toFixed(0)} m² · aceleración **${(a * 1000).toFixed(3)} mm/s²** · después de un año: ${((a * 3.156e7) / 1000).toFixed(1)} km/s`; },
                goal: (p) => Math.abs((9.07e-6 * p.L * p.L) / 10 - 1e-3) < 2e-5,
                hint: "Área = m a / (fuerza por m²) = 10 × 0,001 / 9,1×10⁻⁶ m².",
                solution: { L: 33.2 },
              },
              explain: r`Necesitas unos 1.100 m², un cuadrado **33 m** de lado, por sólo 10 kg. El empuje es pequeño, pero nunca se detiene: después de un año, la nave ha ganado más de 30 km/s sin combustible. La IKAROS de Japón (2010) fue la primera vela que voló entre planetas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Navegando bajo la luz del sol",
              prompt: r`La sonda japonesa IKAROS (2010) desplegó una vela reflectante de 14 m × 14 m. ¿Aproximadamente qué fuerza le dio la luz solar cerca de la distancia de la Tierra al Sol?`,
              choices: [
                { t: "Aproximadamente 2 milinewtons: el peso de una quinta parte de un gramo", ok: true },
                { t: "alrededor de 2 newtons", why: r`Fuerza = presión × área $= 9.1 \times 10^{-6} \times 196 \approx 1.8 \times 10^{-3}$ N. Eso es mil veces menos que 2 N.` },
                { t: "Exactamente cero: la luz no tiene masa", why: "La luz no tiene masa pero sí tiene impulso, por lo que puede empujar." },
              ],
              explain: r`$F = PA \approx 9.1 \times 10^{-6}\ \text{Pa} \times 196\ \text{m}^2 \approx 1.8$ mN. Débil, pero aplicado continuamente durante meses sin combustible, cambió considerablemente la órbita de IKAROS. Fue la primera nave espacial en demostrar la navegación solar entre planetas. La presión de la radiación también ayuda a alejar las colas de los cometas del Sol.`,
            },
          ],
          recap: [
            r`La luz lleva impulso: presión $I/c$ cuando se absorbe, $2I/c$ cuando se refleja.`,
            "La luz del sol cerca de la Tierra empuja un espejo con aproximadamente 9 µPa.",
            "Las velas solares aprovechan este pequeño pero interminable empujón.",
          ],
        },
      ],
    },
    {
      title: "Envío de señales",
      summary: "Modulación y haces orientables.",
      lessons: [
        {
          id: 'radio',
          title: "Radio AM y FM",
          summary: "Llevar un mensaje en un transportista",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Montar en un transportista",
              body: r`Cada onda electromagnética viaja a $c = 3 \times 10^8$ m/s, por lo que su longitud de onda es
$$\lambda = \frac{c}{f}$$
Las bajas frecuencias significan ondas muy largas. Y una antena sólo envía o recibe bien si tiene una longitud de una fracción considerable de una longitud de onda.

La radio soluciona esto con un **portador**: cada estación emite su propia onda de alta frecuencia e imprime el sonido en ella. Cambiar una onda para transmitir un mensaje se llama **modulación**:

- **AM** (modulación de amplitud): la **fuerza** de la portadora sube y baja con el sonido.
- **FM** (modulación de frecuencia): la fuerza de la portadora permanece fija y su **frecuencia** oscila hacia arriba y hacia abajo con el sonido.

Una portadora modulada ya no es una frecuencia única: se extiende en una banda estrecha a ambos lados. Cada estación necesita su propio espacio, su **ancho de banda**, para que las estaciones vecinas no se superpongan.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no enviar sonido directamente?",
              prompt: r`Las ondas sonoras tienen frecuencias de aproximadamente 20 Hz a 20 kHz. ¿Por qué las estaciones de radio no transmiten simplemente ondas electromagnéticas en esas frecuencias?`,
              choices: [
                { t: "Frecuencias tan bajas necesitan antenas gigantes y todas las estaciones chocarían en la misma banda.", ok: true },
                { t: "Las ondas electromagnéticas no pueden tener frecuencias tan bajas", why: "Pueden, pero una onda de 1 kHz tiene una longitud de onda de 300 km, por lo que las antenas serían absurdamente grandes." },
                { t: "Las bajas frecuencias viajan más rápido que la luz", why: "Todas las ondas electromagnéticas viajan a la velocidad de la luz." },
              ],
              hint: r`Una antena funciona bien sólo cuando tiene una longitud de una fracción considerable de una longitud de onda. ¿Cuánto mide una onda electromagnética de 1 kHz? Utilice $\lambda = \frac{c}{f}$ con $c = 3 \times 10^8$ m/s.`,
              explain: r`Una onda electromagnética de 1 kHz tiene 300 km de longitud y las antenas deben tener una fracción decente de una longitud de onda. Y si cada estación usara la banda de audio, todas se superpondrían. Entonces, cada estación utiliza una **onda portadora** de alta frecuencia propia y le imprime el sonido: **modulación**.`,
            },
            {
              type: 'interactive',
              title: "Modular la portadora",
              body: r`La curva gris es el mensaje (un tono). En **AM** (modulación de amplitud), la fuerza de la portadora sigue al mensaje; en **FM** (modulación de frecuencia) lo hace su frecuencia. Prueba ambos. Luego, en el modo AM, establezca la **profundidad de modulación** lo más alta posible **sin** que la envolvente se doble (sobremodulación).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2, ymin: -2.7, ymax: 2.7, grid: false, height: 260, axes: false,
                params: {
                  mode: { min: 0, max: 1, step: 1, value: 0, label: "modo", color: 'blue', format: (v) => (v ? 'FM' : 'AM') },
                  m: { min: 0, max: 1.5, step: 0.05, value: 0.5, label: "profundidad de modulación", color: 'coral', format: (v) => `${Math.round(v * 100)}%` },
                },
                curves: [
                  { f: (t) => 2.2 + 0.35 * Math.sin(2 * Math.PI * t), color: 'muted', width: 2 },
                  { f: (t, p) => (p.mode ? Math.cos(2 * Math.PI * 12 * t + (p.m * 3 / (2 * Math.PI)) * 2 * Math.PI * -Math.cos(2 * Math.PI * t)) : (1 + p.m * Math.sin(2 * Math.PI * t)) * Math.cos(2 * Math.PI * 12 * t)), color: 'violet', width: 1.8, n: 1200 },
                  { f: (t, p) => (p.mode ? NaN : Math.abs(1 + p.m * Math.sin(2 * Math.PI * t))), color: 'coral', dash: true },
                ],
                readout: (p) => (p.mode ? "FM: la fuerza permanece constante; las olas se agrupan y se extienden con el mensaje." : p.m > 1 ? "**Sobremodulación**: el sobre se pliega y el mensaje se distorsiona." : `AM a ${Math.round(p.m * 100)}% de profundidad: el sobre (discontinuo) rastrea el mensaje.`),
                goal: (p) => p.mode === 0 && p.m >= 0.9 && p.m <= 1,
                hint: "La sobremodulación comienza cuando 1 + m·sin cae por debajo de cero.",
                solution: { mode: 0, m: 1 },
              },
              explain: r`En AM la envolvente es $1 + m\sin(\ldots)$; por encima de $m = 100\%$ caería por debajo de cero y se doblaría, por lo que un simple receptor que rastreara el sobre escucharía un mensaje distorsionado. Las emisoras se mantienen justo por debajo del 100% para hacer el mayor ruido posible. En FM, el mensaje se esconde en el **sincronismo** de las ondas.`,
            },
            {
              type: 'numeric',
              title: "Sintonizando",
              prompt: r`Una estación de AM transmite en 909 kHz. ¿Cuál es la longitud de onda de su portadora, en metros? ($c = 3 \times 10^8$ m/s; metro más cercano.)`,
              hint: r`$\lambda = \frac{c}{f} = \frac{3 \times 10^8}{909 \times 10^3}$ m.`,
              unit: 'm',
              answer: 3e8 / 909e3,
              tol: 1,
              wrong: [{ v: 3e8 / 909, tol: 10, why: "Convertir kHz a Hz: 909 kHz = 909.000 Hz." }],
              explain: r`$\lambda = \frac{3 \times 10^8}{9.09 \times 10^5} \approx 330$ m, más largo que un estadio de fútbol. Los transmisores de AM utilizan mástiles altos y las señales de onda media se curvan alrededor de las colinas y, por la noche, rebotan en la atmósfera superior para viajar cientos de kilómetros.`,
            },
            {
              type: 'mcq',
              title: "Por qué FM suena más limpio",
              prompt: "La radio FM se ve mucho menos afectada por el crujido de las tormentas y la maquinaria eléctrica que la AM. ¿Por qué?",
              choices: [
                { t: "El ruido cambia principalmente la intensidad de una señal, y un receptor de FM ignora la intensidad: solo lee la frecuencia.", ok: true },
                { t: "Los transmisores de FM son más potentes", why: "El poder no es la razón. El ruido eléctrico añade ráfagas de amplitud, que la FM ignora." },
                { t: "FM utiliza frecuencias más bajas", why: "La radiodifusión FM en realidad utiliza frecuencias más altas (alrededor de 100 MHz) que la AM (alrededor de 1 MHz)." },
              ],
              hint: "Los rayos y las chispas de los motores añaden picos repentinos a la intensidad de una señal (su amplitud). AM lleva el mensaje con fuerza; FM lo lleva en la frecuencia. ¿Quién escucharía los picos?",
              explain: r`Los motores de relámpagos y chispas añaden picos de amplitud. Un receptor de AM, que escucha la amplitud, las oye como un crujido; un receptor de FM recorta la señal a una intensidad constante y decodifica sólo el tiempo, por lo que los picos desaparecen. Edwin Armstrong inventó la FM de banda ancha en la década de 1930 exactamente por esta razón.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas estaciones?",
              prompt: r`Las estaciones de AM necesitan una ranura de aproximadamente 9 kHz de ancho de banda cada una (para audio de hasta 4,5 kHz). ¿Aproximadamente cuántas estaciones caben en la banda de radiodifusión de onda media, que tiene aproximadamente 1.071 kHz de ancho?`,
              unit: "estaciones",
              answer: 119,
              tol: 1,
              wrong: [{ v: 1071, why: "Ese es el ancho de la banda en kHz. Divide por 9 kHz por estación." }],
              explain: r`Ranuras $\frac{1071}{9} \approx 119$, una por canal de 9 kHz (en Europa los canales se sitúan en 531, 540, 549,… kHz). Las ranuras estrechas son la razón por la que AM suena amortiguado: sólo hay espacio para audio de hasta aproximadamente 4,5 kHz. Las estaciones de FM obtienen aproximadamente 200 kHz cada una, espacio para estéreo de alta fidelidad, que necesita la banda VHF mucho más amplia.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Escuchar el ancho de banda",
              prompt: r`¿Qué frecuencias contiene una señal AM que transporta un tono de 3 kHz en una portadora de 909 kHz?`,
              choices: [
                { t: "906, 909 y 912 kHz: la portadora más dos bandas laterales", ok: true },
                { t: "Sólo 909 kHz", why: "Multiplicar la portadora por una amplitud cambiante crea nuevas frecuencias en cada lado." },
                { t: "909 kHz y 3 kHz", why: "El tono de 3 kHz en sí no se transmite; aparece como bandas laterales de 3 kHz a cada lado de la portadora." },
              ],
              explain: r`Desde $\cos A\cos B = \frac12[\cos(A - B) + \cos(A + B)]$, multiplicar la portadora por $1 + m\cos(2\pi \cdot 3\text{ kilociclos} \cdot t)$ crea **bandas laterales** en $909 \pm 3$ kHz. El audio de hasta 4,5 kHz distribuye la señal en $\pm 4.5$ kHz: de ahí proviene el ancho del canal de 9 kHz. El análisis de Fourier le indica exactamente cuánto espectro necesita cualquier señal.`,
            },
          ],
          recap: [
            "Los mensajes viajan sobre una portadora de alta frecuencia: modulación.",
            "AM varía la fuerza (mantener la profundidad ≤ 100%); FM varía la frecuencia y resiste el ruido.",
            "La modulación crea bandas laterales, que establecen cuánto ancho de banda necesita una estación.",
          ],
        },
        {
          id: 'arrays',
          title: "Vigas de dirección",
          summary: "Matrices en fase, radar y 5G",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Dos antenas",
              prompt: r`Dos antenas separadas por media longitud de onda envían ondas idénticas, al mismo tiempo. ¿En qué dirección se acumulan las ondas con mayor fuerza?`,
              choices: [
                { t: "De frente, en ángulo recto con la línea que los une, donde los dos caminos son iguales.", ok: true },
                { t: "A lo largo de la línea que los une", why: "A lo largo de esa línea, las trayectorias difieren en media longitud de onda, por lo que las ondas se cancelan." },
                { t: "Igualmente en todas direcciones", why: "Dos fuentes interfieren: algunas direcciones se suman, otras se anulan." },
              ],
              hint: "Las olas se suman cuando llegan al paso. En dirección perpendicular a la línea que une las antenas, ambas ondas recorren la misma distancia. A lo largo de esa línea, a una onda le queda media longitud de onda más. ¿Qué dirección produce ondas en el paso?",
              explain: r`En línea recta, las ondas viajan distancias iguales y llegan al mismo ritmo: interferencia constructiva. A lo largo de la línea que une las antenas, a una onda le queda media longitud de onda más y anula a la otra. La interferencia determina el destino de la energía, como en el experimento de la doble rendija.`,
            },
            {
              type: 'explain',
              title: "Retraso para gobernar",
              body: r`Ahora dé a cada antena un inicio ligeramente **más tarde** que su vecina. Las ondas de toda la fila ahora se alinean en dirección inclinada: la viga oscila hacia un lado, sin partes móviles.

Esta es una **matriz en fases**. Con antenas $N$ espaciadas media longitud de onda, un paso de fase de $\varphi$ entre vecinas dirige el haz al ángulo $\theta$ donde
$$\pi \sin\theta = -\varphi.$$
Más antenas generan un haz más estrecho y potente.`,
            },
            {
              type: 'interactive',
              title: "Apunta el rayo",
              body: r`Ocho antenas se encuentran en fila a lo largo de la parte inferior. La forma violeta muestra con qué fuerza se transmiten en cada dirección (hacia arriba es $0°$). Ajusta el paso de fase entre vecinos para dirigir la luz principal a **30°** hacia la derecha.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 1.15, ymin: -0.15, ymax: 1.15, grid: false, axes: false, maxWidth: 480,
                params: { phi: { min: -180, max: 180, step: 5, value: 0, label: "paso de fase", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const pts = [];
                  for (let t = -90; t <= 90; t += 0.5) { const g = arrayGain(t, p.phi), a = (t * Math.PI) / 180; pts.push([g * Math.sin(a), g * Math.cos(a)]); }
                  const els = [0.5, 1].map((rr) => s('path', { d: `M${plot.X(-rr)} ${plot.Y(0)} A${plot.X(rr) - plot.X(0)} ${plot.X(rr) - plot.X(0)} 0 0 1 ${plot.X(rr)} ${plot.Y(0)}`, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1 }));
                  for (const deg of [-60, -30, 0, 30, 60]) { const a = (deg * Math.PI) / 180; els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(Math.sin(a)), y2: plot.Y(Math.cos(a)), stroke: 'var(--line-2)', 'stroke-width': 1 })); els.push(s('text', { x: plot.X(1.08 * Math.sin(a)), y: plot.Y(1.08 * Math.cos(a)) + 4, class: 'tick', 'text-anchor': 'middle', text: `${deg}°` })); }
                  els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)}` + pts.map(([x, y]) => `L${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 2 }));
                  for (let n = 0; n < 8; n++) els.push(s('rect', { x: plot.X(-0.35 + n * 0.1) - 3, y: plot.Y(0) + 2, width: 6, height: 10, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => `Luz principal en **${beamDir(p.phi).toFixed(1)}°**`,
                goal: (p) => Math.abs(beamDir(p.phi) - 30) < 2,
                hint: r`Necesitas $\pi \sin 30° = -\varphi$, con $\varphi$ en radianes.`,
                solution: { phi: -90 },
              },
              explain: r`$\sin 30° = \frac12$, entonces $\varphi = -\frac{\pi}{2} = -90°$: cada antena retrasa a su vecina un cuarto de ciclo. La electrónica puede cambiar las fases en microsegundos, por lo que una matriz en fase puede recorrer el cielo con su haz miles de veces por segundo.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan estrecho?",
              body: r`El ancho del haz de un conjunto en fase es aproximadamente $\frac{\lambda}{L}$ radianes, donde $L$ es la longitud del conjunto.`,
              prompt: r`Una estación base 5G transmite a 28 GHz (longitud de onda de aproximadamente 1,07 cm) desde una matriz de 16 cm de largo. ¿Aproximadamente qué ancho tiene su haz, en grados? (Grado más cercano).`,
              hint: r`$\frac{\lambda}{L} = \frac{1.07}{16}$ radianes. Multiplica por $\frac{180}{\pi}$ para obtener grados.`,
              unit: '°',
              answer: (1.07 / 16) * (180 / Math.PI),
              tol: 0.6,
              wrong: [{ v: 1.07 / 16, tol: 0.01, why: "Eso está en radianes. Multiplica por 180/π." }],
              explain: r`$\frac{1.07}{16} \approx 0.067$ rad $\approx 4°$: un haz de lápiz estrecho que la estación base apunta a cada teléfono por turno. Las señales 5G de alta frecuencia se bloquean fácilmente con las paredes e incluso con las manos, por lo que los haces orientables y precisos ayudan a compensarlo.`,
            },
            {
              type: 'mcq',
              title: "Radar sin platos",
              prompt: r`Muchos buques de guerra y radares de tráfico aéreo modernos tienen paneles planos en lugar de platos giratorios. ¿Qué ventaja les aportan los Phased Arrays?`,
              choices: [
                { t: "El rayo salta entre objetivos en microsegundos, rastreando muchos objetos a la vez sin partes móviles.", ok: true },
                { t: "Los paneles planos hacen que el radar sea invisible", why: "Todavía transmiten señales poderosas. La ventaja es la agilidad electrónica." },
                { t: "Usan frecuencias mucho más bajas.", why: "Las frecuencias son similares. El haz simplemente se dirige electrónicamente." },
              ],
              explain: r`Un plato giratorio mira en cada dirección una vez por turno. Una matriz en fase puede apuntar a cualquier lugar al instante, volver a visitar objetivos que se mueven rápidamente con más frecuencia e incluso formar varios haces a la vez. La misma tecnología se encuentra en las terminales de Internet por satélite, que rastrean los satélites que corren por el cielo sin moverse.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Lóbulos de rejilla",
              prompt: r`¿Qué sale mal si las antenas en un conjunto en fase están espaciadas a una longitud de onda completa, en lugar de media longitud de onda?`,
              choices: [
                { t: "Aparecen rayos de fuerza extra (lóbulos de rejilla) en otras direcciones, desperdiciando energía y causando confusión.", ok: true },
                { t: "El haz se hace más ancho", why: "Una matriz más larga en realidad hace que el haz principal sea más estrecho, pero también crea haces extrafuertes." },
                { t: "Nada cambia", why: "Con un espaciado amplio, las ondas también se suman en pasos en otras direcciones, generando haces adicionales." },
              ],
              explain: r`Con una separación de una longitud de onda, hay direcciones en las que las trayectorias vecinas difieren exactamente en una longitud de onda completa, por lo que todas las ondas también se suman en paso allí: haces adicionales tan fuertes como el principal. El espaciado de media longitud de onda (o menos) garantiza un único haz principal. Es la misma matemática que los órdenes brillantes de una rejilla de difracción, y un primo del aliasing en el muestreo.`,
            },
          ],
          recap: [
            "Las antenas seguidas interfieren: sus ondas se suman en algunas direcciones y se cancelan en otras.",
            r`Un paso de fase $\varphi$ entre vecinos dirige el haz a $\pi\sin\theta = -\varphi$ (espaciado de media onda).`,
            "Los sistemas en fase alimentan radares modernos, 5G e Internet satelital; el espaciado amplio forma lóbulos reticulares.",
          ],
        },
      ],
    },
  ],
};
