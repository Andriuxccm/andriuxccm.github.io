import { fix } from '../lib/svg.js';
const r = String.raw;
const tau = (p) => p.R * p.C * 1e-3; // kΩ × μF → seconds
const fmtHz = (f) => (f >= 1000 ? `${(f / 1000).toFixed(1)} kHz` : `${f.toFixed(0)} Hz`);

const hpCut = (CuF) => 1 / (2 * Math.PI * 10000 * CuF * 1e-6); // R = 10 kΩ
const EPS0 = 8.85e-12;
const DIEL = [["aire", 1], ["papel", 3.7], ["vidrio", 7]];

const rcRipple = (C) => { const R = 100, dt = 2e-5; let v = 1, t = 0, lo = 1, hi = 0; while (t < 0.06) { const sv = Math.abs(Math.sin(2 * Math.PI * 50 * t)); v = sv > v ? sv : v * Math.exp(-dt / (R * C)); if (t > 0.03) { lo = Math.min(lo, v); hi = Math.max(hi, v); } t += dt; } return hi - lo; };
// a sine whose frequency sweeps from 0.13 to 10 times the cutoff, fed through an RC low-pass filter (RC = 1 s)
const CHIRP = (() => {
  const T = 40, f0 = 0.02, f1 = 1.6, dt = 0.004, n = Math.round(T / dt), r = f1 / f0;
  const vin = new Float64Array(n + 1), vout = new Float64Array(n + 1), freq = (t) => f0 * r ** (t / T);
  let v = 0;
  for (let i = 0; i <= n; i++) {
    const t = i * dt, ph = ((2 * Math.PI * f0 * T) / Math.log(r)) * (r ** (t / T) - 1);
    vin[i] = Math.sin(ph);
    if (i) v += ((vin[i - 1] + vin[i]) / 2 - v) * dt; // dv/dt = (v_in − v)/RC
    vout[i] = v;
  }
  return { T, dt, vin, vout, freq };
})();

export default {
  id: 'rc',
  subject: 'physics',
  title: "Condensadores y circuitos RC",
  level: "Intermedio",
  cover: 'rc',
  tagline: "Constantes de tiempo, carga exponencial y filtros dentro de cada altavoz y teléfono.",
  description: r`Junte una resistencia y un condensador y obtendrá un circuito con sensación de tiempo. Observa cómo los capacitores se cargan y descargan exponencialmente, encuentre la constante de tiempo que los gobierna, vea cómo los circuitos RC filtran las frecuencias altas y bajas, conozca los capacitores en funcionamiento en chips de memoria, pantallas táctiles y fuentes de alimentación, y descubra cuánta energía almacenan y cómo están construidos.`,
  prereq: "Electricidad y circuitos",
  chapters: [
    {
      title: "Carga y descarga",
      summary: "La constante de tiempo.",
      lessons: [
        {
          id: 'charging',
          title: "Cargando",
          summary: "La constante de tiempo RC",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Llenar un condensador",
              body: r`Conecte un condensador vacío $C$ a una batería $V_0$ a través de una resistencia $R$. Al principio, el condensador no ofrece oposición, por lo que la corriente fluye libremente. A medida que se acumula la carga, el voltaje del condensador retrocede, la corriente se reduce y la carga se ralentiza. El voltaje del capacitor sigue
$$V(t) = V_0\left(1 - e^{-t/RC}\right)$$
El producto $\tau = RC$ es la **constante de tiempo** (ohmios × faradios = segundos). Después de una constante de tiempo, el condensador alcanza $1 - e^{-1} \approx 63\%$ del voltaje de la batería.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Establecer el tiempo",
              prompt: r`Elige una resistencia y un condensador para que el condensador alcance el 63 % de la carga completa exactamente en **2 segundos** (donde se cruzan las líneas discontinuas).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1.1, grid: 1, gridY: 0.25, height: 280, axes: { xlabel: "tiempo(s)", ylabel: 'V / V₀' },
                params: {
                  R: { min: 10, max: 100, step: 10, value: 10, label: "resistencia", color: 'amber', format: (v) => `${v} kΩ` },
                  C: { min: 10, max: 100, step: 10, value: 10, label: "capacitancia", color: 'blue', format: (v) => `${v} μF` },
                },
                curves: [
                  { f: (t, p) => 1 - Math.exp(-t / tau(p)), color: 'violet', width: 3 },
                  { f: () => 1 - Math.exp(-1), color: 'ink', dash: true, width: 1.5 },
                ],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(2), x2: plot.X(2), y1: plot.Y(0), y2: plot.Y(1.1), stroke: 'var(--ink)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' })],
                readout: (p) => r`$\tau = RC = ${p.R}\text{ k}\Omega \times ${p.C}\ \mu\text{F} = ${tau(p).toFixed(2)}$ s`,
                goal: (p) => Math.abs(tau(p) - 2) < 1e-9,
                hint: r`Necesitas $R \times C = 2$. Con R en kΩ y C en μF, eso significa $R \times C = 2000$.`,
                solution: { R: 40, C: 50 },
              },
              explain: r`Cualquier par con $RC = 2$ funciona: 40 kΩ × 50 μF, 20 kΩ × 100 μF, etc. Las resistencias más grandes reducen la corriente; Los condensadores más grandes necesitan más carga. De cualquier manera, el tiempo se alarga. Así se construyen temporizadores simples (luces parpadeantes, retrasos).`,
            },
            {
              type: 'numeric',
              title: "Casi lleno",
              prompt: r`¿Qué porcentaje de voltaje total alcanza un capacitor de carga después de **5** constantes de tiempo? (1 decimal).`,
              unit: '%',
              answer: (1 - Math.exp(-5)) * 100,
              tol: 0.06,
              wrong: [{ v: 100, why: r`Se acerca mucho, pero nunca llega a ese punto: $1 - e^{-5}$.` }, { v: 63.2, tol: 0.1, why: "Eso es después de una constante de tiempo." }],
              explain: r`$1 - e^{-5} \approx 99.3\%$. En teoría, un condensador nunca termina de cargarse; en la práctica, los ingenieros lo consideran lleno después de aproximadamente 5 constantes de tiempo.`,
            },
            {
              type: 'numeric',
              title: "El primer instante",
              prompt: r`Una batería de 12 V carga un condensador vacío a través de una resistencia de 4 kΩ. ¿Qué corriente fluye en el primer instante, en miliamperios?`,
              unit: 'mA',
              answer: 3,
              wrong: [{ v: 0, why: "Al principio, el condensador vacío no tiene voltaje para rechazar, por lo que los 12 V completos impulsan la corriente a través de la resistencia." }, { v: 0.003, tol: 0.0002, why: "Eso está en amperios. Convertir a miliamperios." }],
              explain: r`$I = \frac{12}{4000} = 3$ mA. Luego, la corriente decae exponencialmente con la misma constante de tiempo, $I = I_0 e^{-t/RC}$, a medida que aumenta el voltaje del capacitor.`,
            },
            {
              type: 'numeric',
              title: "Después de una constante de tiempo",
              prompt: r`Un condensador se carga de 0 a 9 V a través de una resistencia. ¿Cuál es su voltaje después de una constante de tiempo? (2 decimales.)`,
              unit: 'V',
              answer: 9 * (1 - Math.exp(-1)),
              tol: 0.01,
              explain: r`$9(1 - e^{-1}) \approx 5.69$ V: 63% del camino. Después de cinco constantes de tiempo, tiene más del 99 % de carga.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Listo para flashear",
              prompt: r`El flash de una cámara carga su condensador a través de una resistencia con $RC = 1.5$ s y está listo una vez que el voltaje alcanza el **90%** del total. ¿Cuánto tiempo lleva eso, en segundos? (1 decimal).`,
              hint: r`Resuelva $1 - e^{-t/RC} = 0.9$: eso significa $e^{-t/RC} = 0.1$. Toma el tronco natural de ambos lados, entonces $t = RC \ln 10$.`,
              unit: 's',
              answer: 1.5 * Math.log(10),
              tol: 0.06,
              wrong: [{ v: 1.5, why: "Después de una constante de tiempo, el capacitor está cargado solo en un 63%." }, { v: 7.5, tol: 0.06, why: "Cinco constantes de tiempo lo llevan a más del 99%. Sólo necesitas el 90%." }],
              explain: r`Configura $1 - e^{-t/RC} = 0.9$, por lo que $e^{-t/RC} = 0.1$ y $t = RC \ln 10 \approx 1.5 \times 2.30 \approx 3.5$ s. Cada vez la constante cierra el 63% de la brecha restante (63%, 86%, 95%,…), por lo que el 90% llega un poco después de dos de ellas.`,
            },
          ],
          recap: [
            r`Un condensador de carga sigue a $V = V_0(1 - e^{-t/RC})$.`,
            r`La constante de tiempo $\tau = RC$; después de $1\tau$ es del 63%, después de $5\tau$ más del 99%.`,
            "Un R o C más grande significa una carga más lenta.",
          ],
        },
        {
          id: 'discharging',
          title: "Dejar ir",
          summary: "Descarga exponencial",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Decaimiento exponencial",
              body: r`Desconecta la batería y deja que el condensador se vacíe a través de la resistencia. La corriente es mayor al principio y se reduce a medida que cae el voltaje:
$$V(t) = V_0\, e^{-t/RC}$$
Después de cada constante de tiempo, el voltaje cae a $e^{-1} \approx 37\%$ de lo que era. Las mismas matemáticas describen la desintegración radiactiva y el enfriamiento del café: la tasa de cambio es proporcional a la cantidad que queda.`,
            },
            {
              type: 'numeric',
              title: "Vida media",
              prompt: r`Un capacitor de 1000 μF se descarga a través de una resistencia de 10 kΩ. ¿Cuánto tiempo tarda el voltaje en caer a **la mitad**? (En segundos, 1 decimal).`,
              hint: r`Primero la constante de tiempo, $\tau = RC$. Luego resuelva $e^{-t/\tau} = \frac12$ tomando registros: $t = \tau \ln 2$.`,
              unit: 's',
              answer: 10 * Math.LN2,
              tol: 0.06,
              wrong: [{ v: 10, tol: 0.05, why: r`Esa es la constante de tiempo, después de la cual queda el 37%. La mitad permanece en $\tau \ln 2$.` }, { v: 5, tol: 0.05, why: r`No es lineal: resuelve $e^{-t/\tau} = \frac12$, dando $t = \tau\ln 2$.` }],
              explain: r`$\tau = 10^4 \times 10^{-3} = 10$ s. Configurar $e^{-t/10} = \frac12$ da $t = 10 \ln 2 \approx 6.9$ s. Después de eso, cada 6,9 s, el voltaje vuelve a reducirse a la mitad.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Medir la constante de tiempo",
              prompt: r`Esta es una curva de descarga medida. Encuentra la constante de tiempo arrastrando hasta el momento en que el voltaje ha caído al **37%** de su valor inicial.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 1.1, grid: 1, gridY: 0.1, height: 260, axes: { xlabel: "tiempo(s)", ylabel: 'V / V₀' },
                params: { t: { min: 0, max: 12, step: 0.05, value: 6, slider: false } },
                curves: [{ f: (t) => Math.exp(-t / 3), color: 'violet', width: 3 }, { f: () => Math.exp(-1), color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.t, y: (p) => Math.exp(-p.t / 3), drag: { x: 't' }, color: 'teal' }],
                readout: (p) => r`$t = ${p.t.toFixed(2)}$ s: $V/V_0 = ${Math.exp(-p.t / 3).toFixed(3)}$`,
                goal: (p) => Math.abs(p.t - 3) < 0.05,
                hint: r`37% es $e^{-1} \approx 0.368$: ¿dónde cruza la curva la línea discontinua?`,
                solution: { t: 3 },
              },
              explain: r`Alcanza el 37% en $t = 3$ s, por lo que $\tau = RC = 3$ s. Si conoce $R$, esto mide $C$, que es la cantidad de multímetros que miden la capacitancia.`,
            },
            {
              type: 'numeric',
              title: "Queda energía",
              prompt: r`La energía almacenada de un condensador es $\tfrac12 CV^2$. Cuando su voltaje ha caído a la mitad, ¿qué fracción de su energía queda?`,
              answer: 0.25,
              wrong: [{ v: 0.5, why: "La energía se expresa como V²: (½)² = ¼." }],
              explain: r`$\left(\frac12\right)^2 = \frac14$. La energía se drena dos veces más rápido que el voltaje: decae con la constante de tiempo $\frac{RC}{2}$.`,
            },
            {
              type: 'numeric',
              title: "La primera prisa",
              prompt: r`Un capacitor cargado a 9 V comienza a descargarse a través de una resistencia de 1 kΩ. ¿Cuál es la corriente en el primer instante, en miliamperios?`,
              unit: 'mA',
              answer: 9,
              explain: r`Al principio, los 9 V completos están a través de la resistencia: $I = \frac{9}{1000} = 9$ mA. Luego, la corriente decae con la misma constante de tiempo que el voltaje.`,
            },
            {
              type: 'mcq',
              title: "Memoria perdida",
              prompt: r`La memoria principal de su computadora (DRAM) almacena cada bit como carga en un pequeño capacitor, que se escapa lentamente. ¿Qué hace la computadora al respecto?`,
              choices: [
                { t: "Lee y reescribe cada bit muchas veces por segundo y, por lo general, actualiza toda la memoria cada 64 milisegundos.", ok: true },
                { t: "Nada: la carga nunca se escapa lo suficientemente rápido como para importar", why: "Los condensadores son tan pequeños que la carga se escapa en una fracción de segundo. Sin actualización, los datos desaparecerían." },
                { t: "Almacena cada bit en miles de condensadores.", why: "Eso desperdiciaría espacio. En cambio, cada bit se actualiza periódicamente." },
              ],
              explain: r`Esa es la "dinámica" de la RAM dinámica: actualización constante. También es la razón por la que la memoria pierde su contenido cuando se corta la energía, a diferencia de la memoria flash, que atrapa la carga detrás de una capa aislante durante años.`,
            },
          ],
          recap: [
            r`Un condensador de descarga sigue a $V = V_0 e^{-t/RC}$.`,
            r`Reduce a la mitad cada $\tau \ln 2 \approx 0.69\,\tau$.`,
            "La DRAM debe actualizar constantemente sus condensadores con fugas.",
          ],
        },
      ],
    },
    {
      title: "Condensadores y frecuencia",
      summary: "Filtros y usos cotidianos.",
      lessons: [
        {
          id: 'filters',
          title: "Filtros",
          summary: "Pasando mínimos, bloqueando máximos",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Condensadores y CA",
              body: r`Un capacitor bloquea la corriente constante (CC) una vez que está cargado, pero la corriente alterna continúa cargándola y descargándola, por lo que la CA pasa. Cuanto más rápida es la alternancia, más fácilmente pasa. La oposición del capacitor a la CA, su **reactancia**, es
$$X_C = \frac{1}{2\pi f C}$$
grande en bajas frecuencias, pequeño en altas frecuencias.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un filtro de paso bajo",
              body: r`Una resistencia seguida de un condensador a tierra forma un **filtro de paso bajo**: las frecuencias altas se escapan a través del condensador, las frecuencias bajas pasan. La **frecuencia de corte** $f_c = \frac{1}{2\pi RC}$ marca el cambio. Cambia el condensador (con $R = 1$ kΩ).`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 5, ymin: 0, ymax: 1.1, grid: 1, gridY: 0.25, height: 280, padL: 48,
                axes: { xlabel: "frecuencia", ylabel: "salida", xfmt: (v) => ['', '10 Hz', '100 Hz', '1 kHz', '10 kHz', '100 kHz'][Math.round(v)] ?? '' },
                params: { C: { min: 0.01, max: 1, step: 0.01, value: 0.1, label: "capacitancia", color: 'blue', format: (v) => `${v.toFixed(2)} μF` } },
                curves: [{ f: (lg, p) => 1 / Math.sqrt(1 + (10 ** lg * 2 * Math.PI * 1000 * p.C * 1e-6) ** 2), color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const fc = 1 / (2 * Math.PI * 1000 * p.C * 1e-6), x = Math.log10(fc);
                  return x > 1 && x < 5 ? [s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0), y2: plot.Y(Math.SQRT1_2), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }), s('circle', { cx: plot.X(x), cy: plot.Y(Math.SQRT1_2), r: 6, class: 'fl-coral' })] : [];
                },
                readout: (p) => `frecuencia de corte **${fmtHz(1 / (2 * Math.PI * 1000 * p.C * 1e-6))}**`,
              },
              after: r`Por debajo del límite, las señales pasan casi sin cambios; por encima de él, están cada vez más reprimidos. Cambia la resistencia y el condensador y obtendrá un filtro **de paso alto**. Los parlantes usan estos pares (crossovers) para enviar los graves al woofer grande y los agudos al tweeter pequeño.`,
            },
            { /*anim:rc*/
              type: 'explain',
              kicker: "Explora",
              title: "Barriendo la cancha",
              body: r`Alimente el filtro con un tono {blue: que se desliza de bajo a alto} (un "chirrido") y observe la salida {coral:}. La frecuencia de corte aquí es $f_c = \frac{1}{2\pi RC}$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: -1.3, ymax: 1.3, grid: false, height: 260, axes: { xlabel: "tiempo", xticks: 0, yticks: 0 },
                animate: { param: 't', speed: 3.2, max: 44, autoplay: true },
                curves: [
                  { f: (x, p) => (x <= p.t ? CHIRP.vin[Math.round(x / CHIRP.dt)] : NaN), color: 'blue', width: 1.5, n: 2400 },
                  { f: (x, p) => (x <= p.t ? CHIRP.vout[Math.round(x / CHIRP.dt)] : NaN), color: 'coral', width: 2.5, n: 2400 },
                ],
                readout: (p) => { const t = Math.min(40, p.t), f = CHIRP.freq(t) * 2 * Math.PI; return `frecuencia de entrada: ${fix(f, 2)} × corte · amplitud de salida ≈ ${fix(100 / Math.sqrt(1 + f * f), 0)}% de la entrada`; },
              },
              after: r`Muy por debajo del límite, la salida sigue la entrada casi a la perfección. A medida que el tono sube más allá de $f_c$, el capacitor no puede cargarse y descargarse lo suficientemente rápido para mantener el ritmo: la salida se contrae y se retrasa aún más. En 10 veces el límite sólo pasa alrededor de una décima parte. Eso es exactamente lo que hace un control de tono cuando bajas los agudos.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el límite",
              prompt: r`¿Cuál es la frecuencia de corte de un filtro de paso bajo con $R = 1$ kΩ y $C = 0.1\ \mu$F? (Número entero más cercano de hercios).`,
              unit: 'Hz',
              answer: Math.round(1 / (2 * Math.PI * 1000 * 1e-7)),
              tol: 2,
              wrong: [{ v: 10000, tol: 10, why: r`Ese es $\frac{1}{RC}$. Divide también por $2\pi$.` }],
              explain: r`$f_c = \frac{1}{2\pi \times 1000 \times 10^{-7}} \approx 1592$ Hz. Los agudos por encima de esto se suavizan, que es como funciona un control de tono simple.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Bloquear el estruendo",
              prompt: r`Un filtro **de paso alto** (primero un condensador y luego una resistencia de 10 kΩ) puede eliminar el ruido de baja frecuencia de la señal de un micrófono. Elige $C$ para que el límite sea **100 Hz**.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 5, ymin: 0, ymax: 1.1, grid: 1, gridY: 0.25, height: 260, padL: 48,
                axes: { xlabel: "frecuencia", ylabel: "salida", xfmt: (v) => ['', '10 Hz', '100 Hz', '1 kHz', '10 kHz', '100 kHz'][Math.round(v)] ?? '' },
                params: { C: { min: 0.01, max: 1, step: 0.001, value: 0.5, label: "capacitancia", color: 'blue', format: (v) => `${v.toFixed(3)} μF` } },
                curves: [{ f: (lg, p) => { const x = 10 ** lg / hpCut(p.C); return x / Math.sqrt(1 + x * x); }, color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(2), x2: plot.X(2), y1: plot.Y(0), y2: plot.Y(1.05), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' })],
                readout: (p) => `frecuencia de corte **${fmtHz(hpCut(p.C))}**`,
                goal: (p) => Math.abs(hpCut(p.C) - 100) < 2,
                hint: r`$C = \frac{1}{2\pi R f_c} = \frac{1}{2\pi \times 10^4 \times 100}$.`,
                solution: { C: 0.159 },
              },
              explain: r`$C = \frac{1}{2\pi \times 10{,}000 \times 100} \approx 0.16\ \mu$F. Las frecuencias bajas (viento, ruido de manejo, zumbido de red a 50 Hz) ahora se reducen, mientras que las voces, en su mayoría por encima de 100 Hz, pasan.`,
            },
            {
              type: 'numeric',
              title: "Diez veces el límite",
              prompt: r`Muy por encima de su límite, un filtro de paso bajo RC simple pasa una amplitud aproximadamente en proporción a $\frac{f_c}{f}$. A diez veces la frecuencia de corte, ¿cuántos decibeles son ($20\log_{10}$ de la relación de amplitud)?`,
              unit: 'dB',
              answer: -20,
              explain: r`$20\log_{10}(0.1) = -20$ dB: el filtro "se apaga" a 20 dB por década. Los filtros más empinados encadenan varias etapas RC.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En el corte",
              prompt: r`En la frecuencia de corte, la amplitud de salida de un filtro RC es $\frac{1}{\sqrt2}$ de la entrada. Como decimal, ¿qué fracción de la **potencia** de entrada pasa? (La potencia es la amplitud al cuadrado).`,
              answer: 0.5,
              wrong: [{ v: 0.707, tol: 0.01, why: "Esa es la amplitud. Cuadrelo para obtener poder." }],
              explain: r`$\left(\frac{1}{\sqrt2}\right)^2 = \frac12$: la mitad de potencia. Es por eso que el corte también se llama punto de **media potencia** o "−3 dB" ($10\log_{10}\frac12 \approx -3$).`,
            },
          ],
          recap: [
            r`Reactancia del condensador $X_C = 1/(2\pi f C)$: alta para bajas frecuencias.`,
            r`Un filtro de paso bajo RC tiene un corte $f_c = 1/(2\pi RC)$.`,
            "Los filtros dividen el sonido entre los altavoces y dan forma al tono.",
          ],
        },
        {
          id: 'uses',
          title: "Condensadores en funcionamiento",
          summary: "Suavizar, detectar y almacenar",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "¿Qué puede hacer un condensador?",
              body: r`Un condensador son dos conductores muy juntos, separados por un aislante. Cuatro hechos explican casi todos los usos:

- **Almacena carga**: $Q = CV$. Como un pequeño tanque de agua, puede llenarse mientras el suministro es alto y devolver la carga cuando el suministro baja.
- **Almacena energía**: $E = \tfrac12 CV^2$, y puede liberar esa energía muy rápidamente. (La siguiente lección muestra de dónde viene el $\tfrac12$).
- **Se necesita tiempo para llenar y vaciar**: a través de una resistencia $R$, el voltaje cambia en una escala de tiempo de $RC$, la **constante de tiempo**. Mientras se carga, el voltaje alcanza $1 - e^{-t/RC}$ de su valor final después del tiempo $t$.
- **Su capacitancia depende de su entorno.** Acerque otro conductor, incluso un dedo, y la capacitancia cambia, lo que la electrónica puede medir.`,
            },
            {
              type: 'mcq',
              title: "Suavizado",
              prompt: r`Un cargador de teléfono convierte la red eléctrica de CA en CC. Después de rectificar, el voltaje todavía tiene aumentos de 100 o 120 veces por segundo. ¿Por qué se agrega un condensador grande?`,
              choices: [
                { t: "Se carga en cada pico y suministra corriente en el medio, suavizando las caídas.", ok: true },
                { t: "Aumenta el voltaje", why: "No aumenta el voltaje. Actúa como un reservorio a corto plazo entre picos." },
                { t: "Convierte CA a CC por sí solo.", why: "Los diodos hacen la rectificación. El condensador suaviza lo que queda." },
              ],
              hint: "Un condensador cargado es una pequeña reserva de carga. El voltaje alcanza un máximo de 100 o 120 veces por segundo y cae en el medio. ¿Qué podría hacer la tienda durante las caídas?",
              explain: r`El condensador actúa como una torre de agua: se llena en cada pico y drena un poco entre ellos. Cuanto más grande se compara $RC$ con la brecha entre picos, más pequeña es la "ondulación" sobrante.`,
            },
            {
              type: 'mcq',
              title: "Pantallas táctiles",
              prompt: r`¿Cómo detecta tu dedo la pantalla táctil de tu teléfono?`,
              choices: [
                { t: "Tu dedo cambia la capacitancia de una rejilla de electrodos transparentes que mide el teléfono", ok: true },
                { t: "Detecta la presión de tu dedo.", why: "Así funcionaban las antiguas pantallas resistivas. Las pantallas modernas responden incluso a un toque ligero como una pluma, porque detectan capacitancia." },
                { t: "Detecta el calor de tu dedo", why: "El calor no está involucrado. Por eso un dedo enguantado no funciona, pero sí un lápiz conductor especial." },
              ],
              hint: "Tu cuerpo conduce electricidad, un poco como una placa de metal. Un condensador son dos conductores muy juntos. ¿Qué cambiaría al acercar otro conductor (tu dedo) a uno de ellos?",
              explain: r`Una fina rejilla de electrodos transparentes forma muchos condensadores diminutos. Su cuerpo es un conductor, por lo que un dedo cercano altera el campo eléctrico y la capacitancia medida en ese punto. El teléfono escanea la cuadrícula muchas veces por segundo para localizar varios dedos. Esta es también la razón por la que las pantallas táctiles no responden a los guantes comunes.`,
            },
            {
              type: 'numeric',
              title: "Desfibrilador",
              prompt: r`Un desfibrilador almacena 200 J en un condensador cargado a 2000 V. ¿Cuál es su capacitancia, en microfaradios? ($E = \tfrac12 CV^2$.)`,
              unit: 'μF',
              answer: 100,
              wrong: [{ v: 50, why: r`$C = \frac{2E}{V^2} = \frac{400}{4 \times 10^6}$.` }, { v: 0.0001, tol: 0.00001, why: "Eso está en faradios. Convertir a microfaradios." }],
              explain: r`$C = \frac{2 \times 200}{2000^2} = 10^{-4}$ F $= 100\ \mu$F. Un condensador puede descargar su energía a través del pecho del paciente en unos pocos milisegundos, mucho más rápido que lo que podría hacerlo una batería.`,
            },
            {
              type: 'numeric',
              title: "Supercondensador",
              prompt: r`Un supercondensador con capacidad nominal de 3000 F y 2,7 V almacena energía $\tfrac12 CV^2$. ¿Cuántos kilojulios son eso? (1 decimal).`,
              unit: 'kJ',
              answer: (0.5 * 3000 * 2.7 ** 2) / 1000,
              tol: 0.06,
              wrong: [{ v: (3000 * 2.7 ** 2) / 1000, tol: 0.06, why: r`No te olvides del $\tfrac12$.` }, { v: (0.5 * 3000 * 2.7) / 1000, tol: 0.06, why: r`Cuadre el voltaje: $V^2 = 2.7^2$.` }],
              explain: r`$\tfrac12 \times 3000 \times 2.7^2 \approx 10{,}900$ J $\approx 10.9$ kJ, aproximadamente lo que cabe en una sola batería AA, en una lata mucho más grande y pesada. Los supercondensadores almacenan menos energía que las baterías, pero pueden entregarla extremadamente rápido y sobrevivir a millones de ciclos, por lo que se utilizan para capturar energía de frenado en autobuses y tranvías.`,
            },
            {
              type: 'interactive',
              title: "Suavizando la onda",
              body: r`Un rectificador convierte la red eléctrica en jorobas (gris) que alcanzan un máximo de 100 veces por segundo. Un condensador con una carga de 100 Ω se carga en cada pico y se descarga lentamente entre ellos (violeta). Encuentra el capacitor **más pequeño**, en pasos de 100 µF, que mantenga la ondulación dentro del **5%** del pico.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.04, ymin: 0, ymax: 1.1, grid: false, height: 260, axes: { xlabel: "tiempo(s)", ylabel: "voltaje (fracción del pico)", xticks: 0.01, yticks: 0.25 },
                params: { C: { min: 100, max: 4000, step: 100, value: 500, label: "condensador", color: 'violet', format: (v) => `${v} µF` } },
                curves: [{ f: (t) => Math.abs(Math.sin(2 * Math.PI * 50 * t)), color: 'muted', dash: true, n: 400 }],
                extra: ({ plot, p, s }) => { const C = p.C * 1e-6, dt = 2e-5; let v = 0, d = ''; for (let t = 0; t <= 0.04; t += dt) { const sv = Math.abs(Math.sin(2 * Math.PI * 50 * t)); v = sv > v ? sv : v * Math.exp(-dt / (100 * C)); d += (d ? 'L' : 'M') + plot.X(t).toFixed(1) + ' ' + plot.Y(v).toFixed(1); } return [s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 })]; },
                readout: (p) => `ondulación **${(100 * rcRipple(p.C * 1e-6)).toFixed(1)}%** del pico · constante de tiempo RC = ${(100 * p.C * 1e-6 * 1000).toFixed(0)} ms`,
                goal: (p) => rcRipple(p.C * 1e-6) <= 0.05 && rcRipple((p.C - 100) * 1e-6) > 0.05,
                hint: "La ondulación es aproximadamente el intervalo (10 ms) dividido por la constante de tiempo RC.",
                solution: { C: 1800 },
              },
              explain: r`Aproximadamente **1800 µF**: la constante de tiempo $RC = 0.18$ s es aproximadamente 18 veces el intervalo de 10 ms, por lo que el voltaje cae sólo aproximadamente un 5 % antes de que el siguiente pico lo complete. Las cargas más grandes ($R$ más pequeñas) necesitan condensadores más grandes, razón por la cual las fuentes de alimentación contienen esas latas cilíndricas grandes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres constantes de tiempo",
              prompt: r`Un capacitor que se carga a través de una resistencia alcanza $1 - e^{-t/RC}$ de su voltaje final. Después de tres constantes de tiempo ($t = 3RC$), ¿qué porcentaje es ese? (1 decimal).`,
              unit: '%',
              answer: 100 * (1 - Math.exp(-3)),
              tol: 0.06,
              explain: r`$1 - e^{-3} \approx 0.950$: **95,0%**. Los ingenieros tratan 5 constantes de tiempo (99,3%) como "completamente cargadas". Con $R = 10$ kΩ y $C = 100\ \mu$F, $RC = 1$ s.`,
            },
          ],
          recap: [
            "Los condensadores suavizan la CC rectificada almacenando carga entre picos.",
            "Las pantallas táctiles detectan el cambio de capacitancia causado por un dedo.",
            "Los supercondensadores entregan energía rápidamente y duran millones de ciclos.",
          ],
        },
      ],
    },
    {
      title: "Dentro del condensador",
      summary: "Energía almacenada y cómo se construyen los condensadores.",
      lessons: [
        {
          id: 'energy',
          title: "Energía en condensadores",
          summary: "El área debajo de la línea.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Cargar cuesta cada vez más",
              body: r`La carga de un capacitor es proporcional a su voltaje, $Q = CV$. Agregar cada bit adicional de carga significa empujarlo contra el voltaje que ya existe, por lo que las cargas posteriores cuestan más energía que las anteriores.

En una gráfica de voltaje contra carga, la energía almacenada es el **área debajo de la línea**: un triángulo con área
$$E = \tfrac12 QV = \tfrac12 CV^2$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Almacenar medio julio",
              prompt: r`Un capacitor de 100 μF se carga al voltaje que usted elija. El triángulo sombreado es la energía almacenada. Cárguelo para que almacene exactamente **0,5 J**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 22, ymin: 0, ymax: 220, grid: 2, gridY: 20, height: 260, padL: 48, axes: { xlabel: "carga (mC)", ylabel: "tensión (V)" },
                params: { V: { min: 0, max: 200, step: 5, value: 50, label: "voltaje", color: 'violet', format: (v) => `${v} V` } },
                curves: [{ f: (q) => q * 10, color: 'ink', width: 2 }],
                extra: ({ plot, p, s }) => {
                  const Q = p.V / 10; // mC, since C = 0.1 mF
                  return [s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(Q)} ${plot.Y(0)} L${plot.X(Q)} ${plot.Y(p.V)} Z`, class: 'fl-amber', opacity: 0.55 })];
                },
                readout: (p) => r`$Q = CV = ${(p.V / 10).toFixed(1)}$ mC, $\;E = \tfrac12 CV^2 = ${(0.5e-4 * p.V * p.V).toFixed(3)}$ J`,
                goal: (p) => Math.abs(0.5e-4 * p.V * p.V - 0.5) < 1e-9,
                hint: r`Resuelve $\tfrac12 \times 10^{-4} \times V^2 = 0.5$.`,
                solution: { V: 100 },
              },
              explain: r`$V^2 = 10^4$, entonces $V = 100$ V. Duplicar el voltaje cuadriplicaría la energía: el triángulo se duplica tanto en ancho como en alto.`,
            },
            {
              type: 'numeric',
              title: "¿A dónde fue?",
              prompt: r`Una batería de voltaje $V$ mueve la carga $Q = CV$ a un capacitor, realizando el trabajo $QV = CV^2$. Pero el condensador acaba almacenando sólo $\tfrac12 CV^2$. ¿Qué fracción de la energía de la batería se convirtió en calor en la resistencia?`,
              answer: 0.5,
              wrong: [{ v: 0, why: "La batería suministra CV², pero sólo se almacena ½CV²." }],
              explain: r`¡Exactamente **la mitad**, sea cual sea la resistencia! Una resistencia más grande proporciona una corriente menor durante más tiempo; el calor total sale igual. (La carga gradual, aumentando el voltaje lentamente, puede evitar la mayor parte de esta pérdida).`,
            },
            {
              type: 'mcq',
              title: "¿Condensador o batería?",
              prompt: r`¿Por qué los coches eléctricos no utilizan condensadores en lugar de baterías?`,
              choices: [
                { t: "Los condensadores almacenan mucha menos energía por kilogramo, aunque pueden cargarse y descargarse mucho más rápido", ok: true },
                { t: "Los condensadores no pueden almacenar energía durante más de un segundo.", why: "Los buenos condensadores mantienen la carga durante horas o más; el problema es la poca energía que contienen." },
                { t: "Los condensadores solo funcionan con CA.", why: "Los condensadores almacenan perfectamente la carga de CC." },
              ],
              explain: r`Una batería de iones de litio almacena aproximadamente 100 veces más energía por kilogramo que un supercondensador. Pero los condensadores se cargan en segundos y sobreviven millones de ciclos, por lo que complementan a las baterías y manejan ráfagas rápidas de energía.`,
            },
            {
              type: 'numeric',
              title: "Un supercondensador",
              prompt: r`¿Cuánta energía almacena un capacitor de 1 F a 5 V ($E = \frac12 CV^2$), en julios?`,
              unit: 'J',
              answer: 12.5,
              tol: 0.01,
              explain: r`$\frac12 \times 1 \times 25 = 12.5$ J, suficiente para mantener un pequeño reloj funcionando durante días, pero la batería de un teléfono almacena miles de veces más.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cargo compartido",
              prompt: r`Un condensador cargado se conecta a uno vacío idéntico. La carga se reparte equitativamente, por lo que cada una termina con la mitad del voltaje original. ¿Qué fracción de la energía original almacenada queda en el par?`,
              answer: 0.5,
              wrong: [{ v: 1, why: r`Cada condensador tiene $\tfrac12 C\left(\frac V2\right)^2 = \frac18 CV^2$; juntos, $\frac14 CV^2$.` }, { v: 0.25, why: "Eso es para un condensador. Hay dos." }],
              explain: r`Dos condensadores en la tienda $V/2$ $2 \times \tfrac12 C\frac{V^2}{4} = \tfrac14 CV^2$: **la mitad** del $\tfrac12 CV^2$ original. La carga se conserva, pero la energía no: el resto se convierte en calor y radiación en los cables de conexión, por finos o gruesos que sean.`,
            },
          ],
          recap: [
            r`Energía almacenada $E = \tfrac12 CV^2$: el área bajo la línea tensión-carga.`,
            "La carga con una batería desperdicia la mitad de energía en forma de calor.",
            "Los condensadores retienen mucha menos energía que las baterías, pero la entregan rápidamente.",
          ],
        },
        {
          id: 'build',
          title: "Condensadores de construcción",
          summary: "Placas, huecos y combinaciones.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Dos platos",
              body: r`El condensador más simple son dos placas metálicas de área $A$, separadas por un espacio $d$ lleno de un aislante. Su capacitancia es
$$C = \frac{\varepsilon_0 \varepsilon_r A}{d}$$
donde $\varepsilon_0 = 8.85 \times 10^{-12}$ F/m y $\varepsilon_r$ es la **constante dieléctrica** del aislante (1 para aire, aproximadamente 3,7 para papel, aproximadamente 7 para vidrio). Placas más grandes, un espacio más delgado o un mejor dieléctrico aumentan $C$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Placas y huecos",
              body: r`Cambia el área de la placa, el espacio y el material entre las placas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 220,
                params: {
                  A: { min: 10, max: 200, step: 10, value: 100, label: "zona", color: 'blue', format: (v) => `${v} cm²` },
                  d: { min: 0.1, max: 2, step: 0.1, value: 1, label: "brecha", color: 'coral', format: (v) => `${v.toFixed(1)} mm` },
                  k: { min: 0, max: 2, step: 1, value: 0, label: "materiales", color: 'teal', format: (v) => DIEL[v][0] },
                },
                extra: ({ plot, p, s }) => {
                  const w = 1 + (p.A / 200) * 7, gap = 0.4 + p.d * 1.5, x0 = 5 - w / 2;
                  return [
                    s('rect', { x: plot.X(x0), y: plot.Y(3 + gap / 2), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(gap), class: ['fl-surface', 'fl-amber-soft', 'fl-teal-soft'][p.k] }),
                    s('rect', { x: plot.X(x0), y: plot.Y(3 + gap / 2 + 0.25), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(0.25), class: 'fl-coral' }),
                    s('rect', { x: plot.X(x0), y: plot.Y(3 - gap / 2), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(0.25), class: 'fl-blue' }),
                  ];
                },
                readout: (p) => {
                  const C = (EPS0 * DIEL[p.k][1] * p.A * 1e-4) / (p.d * 1e-3);
                  return r`$C = \dfrac{\varepsilon_0 \times ${DIEL[p.k][1].toFixed(1)} \times ${p.A}\text{ cm}^2}{${p.d.toFixed(1)}\text{ mm}} = ${(C * 1e12).toFixed(0)}$ pF`;
                },
              },
              after: r`Incluso las placas grandes dan sólo cientos de picofaradios. Los prácticos condensadores enrollan largas tiras de papel de aluminio con una fina película aislante entre ellas, creando áreas enormes y espacios diminutos en una lata pequeña.`,
            },
            {
              type: 'numeric',
              title: "Reducir a la mitad la brecha",
              prompt: r`Las placas de un condensador se empujan a la mitad de su separación original. ¿En qué factor cambia su capacitancia?`,
              unit: '×',
              answer: 2,
              wrong: [{ v: 0.5, why: r`$C \propto \frac{1}{d}$: una separación más pequeña significa **más** capacitancia.` }, { v: 4, why: "La brecha aparece a la primera potencia, no al cuadrado." }],
              explain: r`$C \propto \frac1d$, por lo que dividir a la mitad $d$ duplica $C$. Algunos teclados y micrófonos funcionan de esta manera: al presionar una tecla o una onda de sonido se mueve una placa, cambiando la capacitancia.`,
            },
            {
              type: 'explain',
              title: "Combinando condensadores",
              body: r`Los condensadores combinan la forma **opuesta** a las resistencias:
- En **paralelo**, las placas se unen efectivamente en placas más grandes: $C = C_1 + C_2$.
- En **serie**, las brechas efectivamente se suman: $\frac1C = \frac{1}{C_1} + \frac{1}{C_2}$.`,
            },
            {
              type: 'numeric',
              title: "En serie",
              prompt: r`¿Cuál es la capacitancia total de un capacitor de 6 μF y uno de 3 μF conectados en serie?`,
              unit: 'μF',
              answer: 2,
              wrong: [{ v: 9, why: "Esa es la combinación paralela. En serie, suma los recíprocos." }, { v: 4.5, why: r`$\frac{1}{C} = \frac16 + \frac13 = \frac12$.` }],
              explain: r`$\frac1C = \frac16 + \frac13 = \frac12$, entonces $C = 2\ \mu$F: más pequeño que cualquiera de los dos, así como las resistencias en serie dan más que cualquiera de los dos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un condensador de papel",
              prompt: r`Dos tiras de papel de aluminio, cada una de 2 m de largo y 5 cm de ancho, están separadas por papel de 0,05 mm de espesor ($\varepsilon_r = 3.7$). ¿Cuál es la capacitancia, en nanofaradios? (Número entero más cercano).`,
              unit: "nf",
              answer: Math.round((EPS0 * 3.7 * 2 * 0.05) / 0.05e-3 * 1e9),
              tol: 1,
              wrong: [{ v: Math.round((EPS0 * 2 * 0.05) / 0.05e-3 * 1e9), tol: 1, why: "Incluya la constante dieléctrica del papel, 3.7." }],
              hint: r`$A = 2 \times 0.05 = 0.1$ m², $d = 5 \times 10^{-5}$ m.`,
              explain: r`$C = \frac{8.85 \times 10^{-12} \times 3.7 \times 0.1}{5 \times 10^{-5}} \approx 65$ nF. Enrollada en forma de cilindro, esta tira cabe en la palma de la mano: así se fabricaron los primeros condensadores de radio.`,
            },
          ],
          recap: [
            r`Placas paralelas: $C = \varepsilon_0\varepsilon_r A / d$.`,
            "Un área más grande, un espacio más pequeño o una capacitancia de aumento dieléctrico.",
            r`Paralelo: $C_1 + C_2$. Serie: $1/C = 1/C_1 + 1/C_2$.`,
          ],
        },
        {
          id: 'timer',
          title: "El temporizador 555",
          summary: "Un condensador que parpadea",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Carga entre dos umbrales",
              body: r`El chip temporizador 555 (1971) es uno de los circuitos integrados más fabricados jamás. En su modo **astable** se enciende y apaga eternamente, mediante un condensador $C$ y dos resistencias $R_1$ y $R_2$:
- el condensador se carga a través de $R_1 + R_2$ hasta alcanzar $\frac23$ de la tensión de alimentación;
- el chip luego lo descarga solo a través de $R_2$ hasta que cae a $\frac13$;
- y repite.

Cada etapa tiene una duración de constantes de tiempo $\ln 2 \approx 0.693$, por lo que la frecuencia es
$$f = \frac{1}{0.693\,(R_1 + 2R_2)\,C} \approx \frac{1.44}{(R_1 + 2R_2)\,C}.$$`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan rápido hace tictac?",
              prompt: r`Con $R_1 = 1$ kΩ, $R_2 = 10$ kΩ y $C = 10$ µF, ¿cuál es la frecuencia en hercios? (2 decimales.)`,
              unit: 'Hz',
              answer: 1.44 / (21000 * 10e-6),
              tol: 0.03,
              explain: r`$f = \frac{1.44}{(1000 + 20{,}000) \times 10^{-5}} = \frac{1.44}{0.21} \approx 6.86$ Hz: unos siete parpadeos por segundo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Parpadea una vez por segundo",
              prompt: r`Con $C = 100$ µF y $R_1 = 1$ kΩ, elija $R_2$ para que el LED parpadee exactamente a **1 Hz**. La curva muestra el voltaje del capacitor (como fracción del suministro) rebotando entre $\frac13$ y $\frac23$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "tiempo(s)", ylabel: "tensión del condensador ÷ suministro", xticks: 0.5, yticks: 1 / 3, yfmt: (v) => ['0', '⅓', '⅔', '1'][Math.round(v * 3)] },
                params: { R2: { min: 1, max: 20, step: 0.05, value: 4, label: 'R₂', color: 'violet', format: (v) => `${v.toFixed(2)} kΩ` } },
                curves: [{ f: (t, p) => { const C = 100e-6, tc = (1000 + p.R2 * 1000) * C, td = p.R2 * 1000 * C, Tc = 0.6931 * tc, Td = 0.6931 * td, ph = t % (Tc + Td); return ph < Tc ? 1 - (2 / 3) * Math.exp(-ph / tc) : (2 / 3) * Math.exp(-(ph - Tc) / td); }, color: 'violet', width: 2.5, n: 900 }, { f: () => 2 / 3, color: 'muted', dash: true }, { f: () => 1 / 3, color: 'muted', dash: true }],
                readout: (p) => { const f = 1.44 / ((1000 + 2000 * p.R2) * 100e-6); return `frecuencia **${f.toFixed(3)} Hz** · activado para ${(0.693 * (1000 + 1000 * p.R2) * 100).toFixed(0)} ms, desactivado para ${(0.693 * 1000 * p.R2 * 100).toFixed(0)} ms`; },
                goal: (p) => Math.abs(1.44 / ((1000 + 2000 * p.R2) * 100e-6) - 1) < 0.01,
                hint: r`Resuelve $1000 + 2R_2 = \frac{1.44}{100 \times 10^{-6}} = 14{,}400$.`,
                solution: { R2: 6.7 },
              },
              explain: r`$R_2 = \frac{14{,}400 - 1000}{2} = 6.7$ kΩ. Cambia $C$ a 10 µF y las mismas resistencias parpadearán 10 veces más rápido. Esa simple escala convirtió al 555 en la forma predeterminada de fabricar luces intermitentes, zumbadores y generadores de impulsos.`,
            },
            {
              type: 'mcq',
              title: "¿De dónde viene ln 2?",
              prompt: r`Mientras se carga, el capacitor se dirige exponencialmente hacia el voltaje de suministro total, comenzando desde $\frac13$. ¿Por qué se necesitan exactamente constantes de tiempo $\ln 2$ para llegar a $\frac23$?`,
              choices: [
                { t: r`La brecha restante hasta el voltaje total se reduce a la mitad, de $\frac23$ a $\frac13$, y la reducción a la mitad requiere constantes de tiempo $\ln 2$`, ok: true },
                { t: r`Porque $\frac23$ es el doble de $\frac13$`, why: r`Cerca, pero lo que importa es la brecha con el voltaje objetivo, que se reduce a la mitad de $\frac23$ a $\frac13$.` },
                { t: "Es una propiedad de los transistores del chip.", why: "Proviene puramente de la carga exponencial entre los dos umbrales." },
              ],
              explain: r`La carga exponencial reduce la brecha con el objetivo en un factor $e$ cada vez constante, por lo que reducirla a la mitad requiere constantes de tiempo $\ln 2 \approx 0.693$. La descarga de $\frac23$ a $\frac13$ también se reduce a la mitad.`,
            },
            {
              type: 'numeric',
              title: "¿Por cuánto tiempo?",
              prompt: r`La salida está "encendida" mientras se carga el condensador. Para la luz intermitente de 1 Hz ($R_1 = 1$ kΩ, $R_2 = 6.7$ kΩ), la fracción de tiempo que está encendida (el **ciclo de trabajo**) es $\frac{R_1 + R_2}{R_1 + 2R_2}$. ¿Qué porcentaje es ese? (Número entero más cercano).`,
              unit: '%',
              answer: (7.7 / 14.4) * 100,
              tol: 0.6,
              explain: r`$\frac{7.7}{14.4} \approx 53\%$. La ruta de carga incluye $R_1$, por lo que "encendido" siempre dura un poco más que "apagado"; un pequeño $R_1$ mantiene el ciclo de trabajo cerca del 50%.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un pulso rápido",
              prompt: r`Con $R_1 = R_2 = 10$ kΩ y $C = 1$ µF, ¿cuánto tiempo (en milisegundos) dura cada etapa de carga? (1 decimal).`,
              unit: 'ms',
              answer: 0.6931 * 20000 * 1e-6 * 1000,
              tol: 0.1,
              explain: r`$0.693 \times (10 + 10)\ \text{k}\Omega \times 1\ \mu\text{F} = 0.693 \times 0.02 = 0.0139$ s, aproximadamente **13,9 ms**. La descarga tarda la mitad (6,9 ms), por lo que la frecuencia es de unos 48 Hz.`,
            },
          ],
          recap: [
            "El 555 carga un condensador entre ⅓ y ⅔ del voltaje de suministro.",
            "Cada etapa dura ln 2 ≈ 0,693 constantes de tiempo.",
            "Frecuencia astable f ≈ 1,44 / ((R₁ + 2R₂)C).",
          ],
        },
      ],
    },
  ],
};
