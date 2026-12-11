import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;

// SIR model, integrated with small Euler steps; returns samples every day
const sirCache = new Map();
function sir(R0, days = 160, gamma = 0.1) {
  const key = `${R0}|${days}`;
  if (sirCache.has(key)) return sirCache.get(key);
  const beta = R0 * gamma, dt = 0.05;
  let S = 0.999, I = 0.001, Rr = 0;
  const out = [[S, I, Rr]];
  for (let d = 0; d < days; d++) {
    for (let k = 0; k < 1 / dt; k++) {
      const inf = beta * S * I * dt, rec = gamma * I * dt;
      S -= inf;
      I += inf - rec;
      Rr += rec;
    }
    out.push([S, I, Rr]);
  }
  sirCache.set(key, out);
  return out;
}
const pct = (v) => `${Math.round(v * 100)}%`;
const peakOf = (R0) => Math.max(...sir(R0, 1500).map((d) => d[1]));
// SIS model (no immunity): logistic solution, gamma = 0.1, 0.1% infected at the start
const sis = (R0, t) => {
  const Is = 1 - 1 / R0, r0 = 0.1 * (R0 - 1);
  return Is / (1 + (Is / 0.001 - 1) * Math.exp(-r0 * t));
};
// branching process: probability one case's chain of infection dies out (Poisson offspring)
const extinction = (R) => {
  if (R <= 1) return 1;
  let q = 0;
  for (let i = 0; i < 3000; i++) q = Math.exp(R * (q - 1));
  return q;
};

// five outbreaks, each starting from one case, with R = 1.5 (random number of new cases per case)
const BRANCH = (() => {
  const mul = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pois = (u) => { const L = Math.exp(-1.5); let k = 0, q = 1; do { k++; q *= u(); } while (q > L); return k - 1; };
  return [8, 2, 10, 4, 11].map((seed) => {
    const u = mul(seed * 977), gens = [[{ parent: -1 }]];
    for (let g = 0; g < 6; g++) {
      const next = [];
      gens[g].slice(0, 30).forEach((_, i) => { const n = pois(u); for (let k = 0; k < n; k++) next.push({ parent: i }); });
      if (!next.length) break;
      gens.push(next);
    }
    return gens;
  });
})();

// two towns of 150 people in 10 × 10 boxes. Anyone within 0.2 of a sick person catches it; the sick recover after 4 time units.
// In the first town everyone wanders; in the second, three people in four stay put.
let TOWNS = null;
const townRun = () => {
  if (TOWNS) return TOWNS;
  const make = (seed, still) => {
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const P = Array.from({ length: 150 }, (_, i) => { const a = 2 * Math.PI * rnd(), moving = i === 0 || rnd() >= still; return { x: 0.3 + 9.4 * rnd(), y: 0.3 + 9.4 * rnd(), vx: moving ? 1.2 * Math.cos(a) : 0, vy: moving ? 1.2 * Math.sin(a) : 0, st: i === 0 ? 1 : 0, sick: 0 }; });
    const frames = [];
    for (let f = 0; f <= 600; f++) {
      if (f % 2 === 0) frames.push({ pos: P.map((q) => [q.x, q.y, q.st]), counts: [0, 1, 2].map((s) => P.filter((q) => q.st === s).length) });
      const dt = 0.05;
      for (const q of P) {
        q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.x < 0.2 || q.x > 9.8) q.vx = -q.vx;
        if (q.y < 0.2 || q.y > 9.8) q.vy = -q.vy;
        if (q.st === 1 && (q.sick += dt) > 4) q.st = 2;
      }
      const sick = P.filter((q) => q.st === 1);
      for (const q of P) if (q.st === 0 && sick.some((r) => Math.hypot(r.x - q.x, r.y - q.y) < 0.2)) { q.st = 1; q.sick = 0; }
    }
    return frames;
  };
  return (TOWNS = [make(7, 0), make(7, 0.75)]);
};
const townFrame = (t) => Math.min(300, Math.floor(t * 10));

export default {
  id: 'epidemics',
  subject: 'math',
  title: "Modelos de epidemias",
  level: "Intermedio",
  cover: 'epidemics',
  tagline: "El número R, la inmunidad colectiva, el modelo SIR, las infecciones endémicas y la superpropagación.",
  description: r`Los modelos matemáticos ayudan a los expertos en salud pública a comprender cómo se propagan las infecciones y cómo frenarlas. Aprenda qué significa el número de reproducción R, por qué R = 1 es el punto de inflexión, cómo funciona la inmunidad colectiva, cómo el modelo SIR clásico predice el curso de un brote, por qué algunas enfermedades se vuelven endémicas y por qué el azar y los superpropagadores son tan importantes desde el principio.`,
  prereq: "Funciones y sus gráficas",
  chapters: [
    {
      title: "Difundiendo",
      summary: "Crecimiento y umbrales.",
      lessons: [
        {
          id: 'r-number',
          title: "El número de reproducción",
          summary: "Generaciones de infección",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: 'R',
              body: r`El **número de reproducción básico** $R_0$ es el número promedio de personas a las que una persona infectada les transmite la infección, en una población donde todos son susceptibles. Si $R_0 = 3$, un caso lleva a 3, que lleva a 9, entonces 27...

Cada paso es una **generación** de infección, por lo que el número de casos nuevos crece como una secuencia geométrica: $R_0^n$ después de $n$ generaciones.`,
            },
            {
              type: 'numeric',
              title: "Cinco generaciones",
              prompt: r`Una persona trae una infección con $R_0 = 3$ a una comunidad totalmente susceptible. ¿Cuántos casos **nuevos** hay en la 5.ª generación (sin intervenciones)?`,
              answer: 243,
              wrong: [{ v: 15, why: r`Cada generación se multiplica por 3: $3^5$, no $3 \times 5$.` }, { v: 81, why: r`Esa es la cuarta generación, $3^4$.` }, { v: 364, why: "Ese es el total de las cinco generaciones (más el primer caso). La pregunta se refiere únicamente a la quinta generación." }],
              explain: r`$3^5 = 243$. Y el total hasta ahora es $1 + 3 + 9 + 27 + 81 + 243 = 364$. Esta es la razón por la que la acción temprana es tan importante: cada generación de retraso multiplica el problema.`,
            },
            {
              type: 'mcq',
              title: "Comparando enfermedades",
              prompt: r`El sarampión tiene un $R_0$ de aproximadamente 12 a 18 y la gripe estacional de aproximadamente 1,3. A partir de un caso, ¿aproximadamente cuántos casos hay en la tercera generación para cada uno?`,
              choices: [
                { t: "Sarampión: miles; gripe: alrededor de 2", ok: true },
                { t: "Son similares, porque ambos parten de un caso.", why: r`Las generaciones se multiplican: $15^3 = 3375$, mientras que $1.3^3 \approx 2.2$.` },
                { t: "Sarampión: alrededor de 45; gripe: alrededor de 4", why: "Eso es agregar R tres veces. Cada generación se multiplica." },
              ],
              explain: r`Con $R_0 = 15$, la tercera generación tiene carcasas $15^3 \approx 3{,}400$. Con $R_0 = 1.3$, tiene $1.3^3 \approx 2.2$. Los exponenciales son extremadamente sensibles a la base, por lo que las enfermedades altamente contagiosas necesitan tasas de vacunación muy altas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mil casos",
              prompt: r`A partir de un caso, elija $R$ para que la décima generación tenga aproximadamente **1000** casos nuevos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1500, grid: 1, gridY: 250, height: 260, padL: 52, axes: { xlabel: "generación", ylabel: "nuevos casos" },
                params: { R: { min: 1, max: 2.5, step: 0.05, value: 1.5, label: '$R$', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (n, p) => p.R ** n, color: 'coral', width: 3 }, { f: () => 1000, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: () => 10, y: (p) => Math.min(p.R ** 10, 1500), color: 'coral' }],
                readout: (p) => r`generación 10: nuevos casos $${p.R.toFixed(2)}^{10} \approx ${Math.round(p.R ** 10).toLocaleString('es-ES')}$`,
                goal: (p) => Math.abs(p.R ** 10 - 1000) < 60,
                hint: r`Necesitas $R^{10} \approx 1000$, entonces $R = 1000^{1/10}$.`,
                solution: { R: 2 },
              },
              explain: r`$R = 2$: $2^{10} = 1024$. En $R = 1.5$ son sólo 58 casos; en $R = 2.5$ son casi 10.000. Pequeños cambios en $R$ se combinan para generar enormes diferencias.`,
            },
            {
              type: 'numeric',
              title: "De generaciones a días",
              prompt: r`Si cada generación de infección dura aproximadamente 5 días y $R = 2$, ¿cuántas veces mayor es el número diario de casos nuevos después de 30 días?`,
              unit: '×',
              answer: 64,
              wrong: [{ v: 12, why: r`30 días son 6 generaciones, y cada una **se duplica**: $2^6$.` }, { v: 32, why: "Son 5 generaciones. 30 ÷ 5 = 6." }],
              explain: r`30 días = 6 generaciones, por lo que $2^6 = 64$ multiplica la cantidad de casos: el doble cada 5 días. El **tiempo de duplicación** suele ser más fácil de medir que el propio $R$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿R es fijo?",
              prompt: r`¿Es el número de reproducción una propiedad fija de un virus?`,
              choices: [
                { t: "No: depende de cómo se mezclan, se comportan y se protegen las personas, así como del propio virus.", ok: true },
                { t: "Sí: lo establece la biología del virus.", why: "La biología importa, pero también los contactos: el mismo virus se propaga más rápido en lugares abarrotados y mal ventilados." },
                { t: "Sí, pero sólo para virus respiratorios.", why: "Para cada infección, R depende de los contactos y el comportamiento." },
              ],
              explain: r`$R$ es aproximadamente (contactos por día) × (posibilidad de transmisión por contacto) × (días infecciosos). Cambiar cualquier factor, mediante ventilación, mascarillas, menos contactos o un aislamiento más rápido, cambia $R$. Es por eso que las estimaciones de $R_0$ varían según los lugares y las épocas.`,
            },
          ],
          recap: [
            r`$R_0$: número medio de infectados por un caso en una población totalmente susceptible.`,
            r`Nuevos casos en generación $n$: $R_0^n$.`,
            "Pequeñas diferencias en R generan enormes diferencias a lo largo de generaciones.",
          ],
        },
        {
          id: 'threshold',
          title: "Puntos de inflexión",
          summary: "R = 1 e inmunidad colectiva",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Por encima o por debajo de 1",
              body: r`Si cada caso causa **más** de un caso nuevo ($R > 1$), los casos aumentan. Si **menos** de uno ($R < 1$), el brote se reduce y desaparece. $R = 1$ es el punto de inflexión.

A medida que las personas se vuelven inmunes (mediante recuperación o mediante vacunación), menos contactos provocan infección. Si una fracción $s$ de la población todavía es susceptible, el número de reproducción **efectivo** es
$$R_{\text{ef}} = R_0 \times s$$`,
            },
            {
              type: 'numeric',
              title: "Inmunidad colectiva",
              prompt: r`Para empujar a $R_{\text{ef}}$ por debajo de 1, la fracción susceptible debe caer por debajo de $1/R_0$. Para una enfermedad con $R_0 = 4$, ¿qué porcentaje de personas deben ser inmunes?`,
              unit: '%',
              answer: 75,
              wrong: [{ v: 25, why: r`Esa es la fracción máxima susceptible, $1/R_0$. La fracción inmune es $1 - 1/R_0$.` }, { v: 100, why: "No todo el mundo necesita ser inmune: lo suficiente para que R sea inferior a 1." }],
              explain: r`Fracción inmune $= 1 - \dfrac{1}{R_0} = 1 - \dfrac14 = 75\%$. Luego, cada caso infecta en promedio a menos que otro y los brotes desaparecen. Esto también protege a las personas que no pueden vacunarse: **inmunidad colectiva**.`,
            },
            {
              type: 'mcq',
              title: "Sarampión",
              prompt: r`Utilizando $1 - 1/R_0$ con $R_0 \approx 15$, ¿qué cobertura de vacunación se necesita aproximadamente para prevenir brotes de sarampión?`,
              cols: 2,
              choices: [
                { t: "Alrededor del 93% o más", ok: true },
                { t: "Alrededor del 50%", why: r`Con $R_0 = 15$: $1 - \frac{1}{15} \approx 0.93$.` },
                { t: "Alrededor del 15%", why: r`$1/R_0$ es la fracción a la que se le permite permanecer susceptible. Necesitas inmunidad $1 - 1/R_0$.` },
                { t: '100%', why: "Está cerca, pero el umbral está justo por debajo del 100%." },
              ],
              explain: r`$1 - \tfrac{1}{15} \approx 93\%$, razón por la cual las agencias de salud pública apuntan a una cobertura de vacunación contra el sarampión de alrededor del 95%. Cuando la cobertura cae por debajo de la de una comunidad, los brotes pueden regresar.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Vacunas imperfectas",
              prompt: r`Una enfermedad tiene $R_0 = 4$ y una vacuna que protege al 90% de quienes la contraen. Encuentra la cobertura de vacunación **más pequeña** que hace que $R_{\text{ef}}$ sea inferior a 1.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 4.2, grid: 0.1, gridY: 0.5, height: 260, axes: { xlabel: "fracción vacunada", ylabel: "R efectivo", xfmt: (v) => `${Math.round(v * 100)}%` },
                params: { c: { min: 0, max: 1, step: 0.01, value: 0.5, slider: false } },
                curves: [{ f: (c) => 4 * (1 - 0.9 * c), color: 'coral', width: 3 }, { f: () => 1, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.c, y: (p) => 4 * (1 - 0.9 * p.c), drag: { x: 'c' }, color: 'teal' }],
                readout: (p) => r`cobertura $${Math.round(p.c * 100)}\%$: inmune $${(90 * p.c).toFixed(1)}\%$, $\;R_{\text{ef}} = 4 \times ${(1 - 0.9 * p.c).toFixed(3)} = ${(4 * (1 - 0.9 * p.c)).toFixed(2)}$`,
                goal: (p) => 4 * (1 - 0.9 * p.c) < 1 && 4 * (1 - 0.9 * (p.c - 0.01)) >= 1,
                hint: r`Necesitas $0.9c \ge 0.75$.`,
                solution: { c: 0.84 },
              },
              explain: r`$c \ge \frac{1 - 1/R_0}{\text{eficacia}} = \frac{0.75}{0.9} \approx 83.3\%$, entonces 84% de cobertura. Una vacuna menos eficaz necesita una mayor cobertura para alcanzar el mismo umbral.`,
            },
            {
              type: 'mcq',
              title: "Protegiendo a los vulnerables",
              prompt: r`Algunas personas no pueden vacunarse (recién nacidos, personas con sistemas inmunitarios debilitados). ¿Cómo los protege vacunar a otros?`,
              choices: [
                { t: r`Por encima del umbral de inmunidad colectiva, los brotes desaparecen antes de que puedan afectar a la mayoría de las personas no vacunadas.`, ok: true },
                { t: r`Las personas vacunadas transmiten anticuerpos`, why: r`Los anticuerpos no se transmiten; la protección proviene del bloqueo de cadenas de infección.` },
                { t: r`No es así: sólo la vacunación personal ayuda`, why: r`La inmunidad colectiva protege a las personas que no pudieron vacunarse, al privar al virus de sus huéspedes.` },
              ],
              explain: r`Cuando cada caso infecta a menos de uno en promedio, cualquier chispa se apaga. Los no vacunados están protegidos no por su propia inmunidad, sino porque la enfermedad no puede encontrar un camino hasta ellos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "No es suficiente",
              prompt: r`Con $R_0 = 4$ y una vacuna que tiene solo un 70% de eficacia para detener la transmisión, ¿puede la vacunación por sí sola alcanzar la inmunidad colectiva?`,
              choices: [
                { t: r`No: necesitaría cobertura $\frac{0.75}{0.7} \approx 107\%$, lo cual es imposible`, ok: true },
                { t: "Sí, con una cobertura del 75%.", why: "Sólo el 70% de los vacunados están protegidos, por lo que una cobertura del 75% hace que sólo el 52,5% sea inmune." },
                { t: "Sí, con cobertura del 100%.", why: "Incluso vacunar a todos hace que sólo el 70% sea inmune, menos del 75% necesario." },
              ],
              explain: r`Incluso una cobertura del 100% deja a $R_{\text{ef}} = 4 \times 0.3 = 1.2 > 1$. La vacunación aún frenaría la propagación y protegería a las personas, pero se necesitarían otras medidas para llevar $R$ por debajo de 1.`,
            },
          ],
          recap: [
            r`$R > 1$: crecimiento. $R < 1$: declive.`,
            r`$R_{\text{ef}} = R_0 \times (\text{fracción susceptible})$.`,
            r`Umbral de inmunidad colectiva: $1 - 1/R_0$.`,
          ],
        },
      ],
    },
    {
      title: "El modelo SIR",
      summary: "Todo un brote en tres ecuaciones.",
      lessons: [
        {
          id: 'sir',
          title: "El modelo SIR",
          summary: "Susceptibles, infectados, recuperados",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Tres grupos",
              body: r`En 1927, William Kermack y Anderson McKendrick dividieron una población en tres grupos: **S**usceptibles, **I**nfectados y **R**cubiertos (inmunes). Las personas pasan de S a I cuando están infectadas y de I a R cuando se recuperan:
$$\frac{dS}{dt} = -\beta S I, \qquad \frac{dI}{dt} = \beta S I - \gamma I, \qquad \frac{dR}{dt} = \gamma I$$
$\beta$ mide la facilidad con la que se propaga la infección y $\gamma$ es la tasa de recuperación. Su relación es $R_0 = \beta/\gamma$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Se desarrolla un brote",
              body: r`Este es el modelo SIR para una población donde el 0,1% comienza infectado. Cambiar $R_0$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 160, ymin: 0, ymax: 1, grid: 20, gridY: 0.25, height: 320, axes: { xlabel: "dias", ylabel: "fracción de población" },
                params: { R0: { min: 1.1, max: 5, step: 0.1, value: 2.5, label: '$R_0$', color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [
                  { f: (t, p) => sir(p.R0)[Math.round(t)]?.[0] ?? NaN, color: 'blue' },
                  { f: (t, p) => sir(p.R0)[Math.round(t)]?.[1] ?? NaN, color: 'coral', width: 4 },
                  { f: (t, p) => sir(p.R0)[Math.round(t)]?.[2] ?? NaN, color: 'teal' },
                ],
                readout: (p) => {
                  const data = sir(p.R0, 1500);
                  const peak = Math.max(...data.map((d) => d[1]));
                  const final = data[data.length - 1][2];
                  return r`$\blue{S}$, $\coral{I}$, $\teal{R}$ $\;\cdot\;$ pico de infección: **${pct(peak)}** $\;\cdot\;$ finalmente infectado: **${pct(final)}**`;
                },
              },
              after: r`La curva de infectados sube, alcanza su punto máximo y cae. La epidemia cambia cuando la fracción susceptible cae a $1/R_0$, exactamente donde $R_{\text{ef}} = 1$. Observa también que **se excede**: al final, se han infectado más personas de las que requeriría el umbral de inmunidad colectiva por sí solo, y algunas personas nunca se contagian.`,
            },
            {
              type: 'mcq',
              title: "¿Cuándo alcanza su punto máximo?",
              prompt: r`Con $R_0 = 2.5$, ¿en qué fracción susceptible alcanza su punto máximo el número de personas infectadas?`,
              cols: 2,
              choices: [
                { t: '40%', ok: true },
                { t: '50%', why: r`El pico es donde $R_{\text{ef}} = R_0 \times S = 1$, entonces $S = 1/2.5$.` },
                { t: '60%', why: r`Esa es $1 - 1/R_0$, la fracción inmune en el pico (ignorando a los que todavía están infectados). La fracción susceptible es $1/R_0$.` },
                { t: '0%', why: "El brote desaparece mucho antes de que todos hayan sido infectados." },
              ],
              explain: r`$\dfrac{dI}{dt} = I(\beta S - \gamma)$ es cero cuando $S = \gamma/\beta = 1/R_0 = 0.4$. Antes de eso, cada caso provoca más de un caso nuevo; después, menos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mantenga el pico hacia abajo",
              prompt: r`Los hospitales pueden hacer frente a esta situación si no más del 10% de las personas se infectan a la vez. Encuentra el $R_0$ en el que el pico SIR es exactamente del 10%.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: 0, ymax: 0.4, grid: 50, gridY: 0.1, height: 280, axes: { xlabel: "dias", ylabel: "fracción infectada", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { R0: { min: 1.2, max: 3, step: 0.1, value: 2.5, label: '$R_0$', color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [{ f: (t, p) => sir(p.R0, 300)[Math.round(t)]?.[1] ?? NaN, color: 'coral', width: 3 }, { f: () => 0.1, color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`pico infectado: $${(100 * peakOf(p.R0)).toFixed(1)}\%$`,
                goal: (p) => Math.abs(peakOf(p.R0) - 0.1) < 0.005,
                hint: "Un R₀ más bajo produce un pico más bajo y posterior.",
                solution: { R0: 1.7 },
              },
              explain: r`$R_0 \approx 1.7$. Existe una fórmula clara para el pico (comenzando por casi todos los susceptibles): $I_{\max} = 1 - \frac{1}{R_0} - \frac{\ln R_0}{R_0}$. En $R_0 = 1.7$ eso es alrededor del 10%; en $R_0 = 3$ es del 30%.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan alto el pico?",
              prompt: r`Utiliza la fórmula de pico $I_{\max} = 1 - \frac{1}{R_0} - \frac{\ln R_0}{R_0}$. Para $R_0 = 2.5$, ¿qué porcentaje de la población está infectada al mismo tiempo en el pico? (Porcentaje entero más cercano).`,
              unit: '%',
              answer: 100 * (1 - 1 / 2.5 - Math.log(2.5) / 2.5),
              tol: 0.6,
              wrong: [{ v: 40, why: r`El 40% es la fracción **susceptible** en el pico, $\frac{1}{R_0}$. Ahora resta también el término $\frac{\ln R_0}{R_0}$.` }, { v: 60, why: r`Aún necesitas restar $\frac{\ln 2.5}{2.5} \approx 0.37$.` }],
              explain: r`$1 - 0.4 - \frac{\ln 2.5}{2.5} = 0.6 - \frac{0.916}{2.5} \approx 0.6 - 0.367 = 0.233$: alrededor del **23%** de todos los infectados a la vez. Sin intervención, los servicios de salud enfrentarían a casi una cuarta parte de la población enferma al mismo tiempo, razón por la cual "aplanar la curva" es importante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El tamaño final",
              prompt: r`La fracción $z$ finalmente infectada satisface $z = 1 - e^{-R_0 z}$. Para $R_0 = 2$, ¿qué porcentaje finalmente se infecta? (Prueba $z = 0.8$ y ajuste; porcentaje entero más cercano).`,
              unit: '%',
              answer: 80,
              tol: 0.6,
              wrong: [{ v: 50, why: r`Ese es el umbral de inmunidad colectiva, $1 - 1/R_0$. La epidemia lo supera.` }],
              explain: r`$1 - e^{-1.6} \approx 0.798$, es decir, $z \approx 80\%$, superó con creces el umbral de inmunidad colectiva del 50%. El exceso se produce porque la epidemia sigue siendo grande cuando alcanza el umbral y los infectados siguen infectando a otros a medida que disminuye.`,
            },
          ],
          recap: [
            r`SEÑOR: $S \to I \to R$, con $R_0 = \beta/\gamma$.`,
            r`Las infecciones alcanzan su punto máximo cuando $S = 1/R_0$.`,
            "Los brotes superan el umbral de inmunidad colectiva.",
          ],
        },
        {
          id: 'flatten',
          title: "Aplanando la curva",
          summary: "¿Qué intervenciones hacen?",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Haz una predicción",
              title: "Bajando R",
              prompt: r`Medidas como la ventilación, el lavado de manos o la reducción de contactos reducen el $\beta$ efectivo. En el modelo SIR, ¿qué sucede con el brote?`,
              choices: [
                { t: "El pico es más bajo y tardío, y en total se contagian menos personas", ok: true },
                { t: "Se infectan el mismo número de personas, sólo que más lentamente", why: "Intenta reducir R₀ en el modelo: el total de infectados finalmente también disminuye." },
                { t: "Nada cambia", why: "La transmisión más baja cambia todo en el modelo." },
              ],
              explain: r`Un $R$ más bajo produce un pico más bajo y posterior ("aplanar la curva"), lo que evita que los hospitales se vean abrumados y también reduce el número **total** de infectados porque el exceso es menor. Si $R$ puede reducirse por debajo de 1, el brote se reduce.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Bajo la linea",
              prompt: r`Una infección tiene $R_0 = 3$. Las medidas que reducen la transmisión en una fracción $x$ hacen $R = 3(1 - x)$. Encuentra la reducción **más pequeña** (en pasos de 5%) que mantenga el pico en o por debajo del 10%.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: 0, ymax: 0.35, grid: 50, gridY: 0.05, height: 280, axes: { xlabel: "dias", ylabel: "fracción infectada", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { x: { min: 0, max: 0.6, step: 0.05, value: 0, label: "corte de transmisión", color: 'teal', format: (v) => `${Math.round(v * 100)}%` } },
                curves: [
                  { f: (t) => sir(3, 300)[Math.round(t)]?.[1] ?? NaN, color: 'muted', dash: true, width: 2 },
                  { f: (t, p) => sir(+(3 * (1 - p.x)).toFixed(2), 300)[Math.round(t)]?.[1] ?? NaN, color: 'teal', width: 3.5 },
                  { f: () => 0.1, color: 'coral', dash: true, width: 1.5 },
                ],
                readout: (p) => {
                  const R = +(3 * (1 - p.x)).toFixed(2);
                  return r`$R = ${fix(R, 2)}$: pico $${(100 * peakOf(R)).toFixed(1)}\%$, eventualmente infectado $${(100 * sir(R, 1500)[1500][2]).toFixed(0)}\%$`;
                },
                goal: (p) => peakOf(+(3 * (1 - p.x)).toFixed(2)) <= 0.1 && peakOf(+(3 * (1 - (p.x - 0.05))).toFixed(2)) > 0.1,
                hint: "Necesita R en o por debajo de aproximadamente 1,7.",
                solution: { x: 0.45 },
              },
              explain: r`Un recorte del 45% da $R = 1.65$ y un pico de aproximadamente el 9%. La curva es más plana **y** más tarde, ganando tiempo para tratamientos y vacunas, y el total de infectados cae del 94% a aproximadamente el 67%.`,
            },
            { /*anim2:epidemics*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos pueblos, una infección",
              body: r`Una simulación de juguete. Cada punto es una persona: {blue:healthy}, {coral:sick} o {teal:recovered}. Chocar con una persona enferma lo transmite y el enfermo se recupera al cabo de un tiempo. En el pueblo de la izquierda todo el mundo se mueve; En la ciudad correcta, tres de cada cuatro personas se quedan en casa. A continuación, el número de enfermos a la vez en cada localidad.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 21.3, ymin: -7.6, ymax: 10.3, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 32, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const T = townRun(), k = townFrame(p.t), cols = ['blue', 'coral', 'teal'], els = [];
                  T.forEach((frames, side) => {
                    const x0 = side ? 11 : 0;
                    els.push(s('rect', { x: plot.X(x0), y: plot.Y(10), width: plot.X(10) - plot.X(0), height: plot.Y(0) - plot.Y(10), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                    for (let st = 0; st < 3; st++) {
                      const d = frames[k].pos.filter((q) => q[2] === st).map(([x, y]) => `M${plot.X(x0 + x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`).join('');
                      if (d) els.push(s('path', { d, stroke: `var(--${cols[st]})`, 'stroke-width': 6, 'stroke-linecap': 'round' }));
                    }
                  });
                  // number sick at once, over time (time 0 to 30 across, 0 to 150 people up)
                  const CX = (f) => plot.X(0.5 + (20 * f) / 300), CY = (n) => plot.Y(-7 + (5.5 * n) / 150);
                  els.push(s('line', { x1: CX(0), x2: CX(300), y1: CY(0), y2: CY(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('line', { x1: CX(0), x2: CX(0), y1: CY(0), y2: CY(150), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  T.forEach((frames, side) => {
                    const pts = [];
                    for (let j = 0; j <= k; j++) pts.push(`${j ? 'L' : 'M'}${CX(j).toFixed(1)} ${CY(frames[j].counts[1]).toFixed(1)}`);
                    els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': side ? '6 4' : null }));
                  });
                  els.push(s('text', { x: CX(300), y: CY(0) + 16, 'text-anchor': 'end', class: 'tick', text: "tiempo" }));
                  els.push(s('text', { x: CX(0) + 6, y: CY(150) + 4, class: 'tick', text: "enfermo de inmediato (sólido: ciudad izquierda, discontinuo: ciudad derecha)" }));
                  return els;
                },
                readout: (p) => { const T = townRun(), k = townFrame(p.t), c = T.map((fr) => fr[k].counts); return `ciudad izquierda: ${c[0][1]} enfermo, ${150 - c[0][0]} infectado hasta ahora · ciudad derecha: ${c[1][1]} enfermo, ${150 - c[1][0]} infectado hasta ahora`; },
              },
              after: r`En la ciudad de izquierda la infección explota: la mayoría de la gente la contrae en poco tiempo y una gran parte enferma **de inmediato**, mucho más de lo que cualquier hospital podría tratar. Cuando la mayoría de las personas se quedan quietas, cada persona enferma se encuentra con muchas menos personas, por lo que $R$ cae. En cambio, el brote avanza lentamente, con un pico bajo y plano, y muchas personas nunca lo contraen. Eso es lo que significa "aplanar la curva". (Es un juguete: las personas reales no rebotan como moléculas de gas).`,
            },
            {
              type: 'numeric',
              title: "Camas de hospital",
              prompt: r`En una ciudad de 1.000.000 de habitantes, el pico es de un 9% de infectados de golpe. Si el 3% de las personas infectadas necesitan una cama de hospital, ¿cuántas camas se necesitan en el pico?`,
              unit: "camas",
              answer: 2700,
              wrong: [{ v: 30000, why: "Eso es el 3% de toda la ciudad. Sólo importan los 90.000 infectados actualmente." }, { v: 90000, why: "Ese es el número de infectados. Sólo el 3% de ellos necesita una cama." }],
              explain: r`Camas $1{,}000{,}000 \times 0.09 \times 0.03 = 2{,}700$. Sin intervención ($R = 3$), el pico es de alrededor del 30% de infectados a la vez, lo que necesita alrededor de 9.000 camas: mucho más de lo que tienen la mayoría de las ciudades. Eso es contra lo que protege "aplanar la curva".`,
            },
            {
              type: 'mcq',
              title: "Ganando tiempo",
              prompt: r`Incluso si una intervención sólo retrasara el pico sin reducir el número total de infectados, ¿por qué podría salvar vidas?`,
              choices: [
                { t: "Los hospitales no se verían abrumados y los tratamientos o las vacunas podrían llegar antes de que muchas personas se infecten.", ok: true },
                { t: "No se pudo: sólo importa el número total de contagios", why: "El momento también importa: los hospitales abrumados no pueden tratar a todos y los retrasos dan tiempo para las vacunas." },
                { t: "Las infecciones tardías son siempre más leves", why: "La enfermedad en sí no cambia. Lo que cambia es la atención disponible y la posibilidad de vacunarse primero." },
              ],
              explain: r`Una epidemia extendida permite que todos los pacientes reciban atención, y cada semana de retraso es otra semana para el desarrollo y la producción de vacunas. Durante la COVID-19, las vacunas llegaron aproximadamente un año después de que comenzara el brote.`,
            },
            {
              type: 'numeric',
              title: "El camino lento hacia abajo",
              prompt: r`Un brote ha alcanzado los 6.400 casos por día. Las medidas recortan $R$ de 2 a 0,8, con 5 días entre generaciones. ¿Aproximadamente cuántos casos por día habrá 30 días después? (Número entero más cercano).`,
              answer: 6400 * 0.8 ** 6,
              tol: 1,
              wrong: [{ v: 100, why: r`Eso necesitaría $R = 0.5$. Con $R = 0.8$, cada una de las 6 generaciones es sólo un 20% más pequeña: $6400 \times 0.8^6$.` }],
              explain: r`30 días son 6 generaciones: $6400 \times 0.8^6 \approx 6400 \times 0.26 \approx 1{,}678$ casos al día. En $R = 2$ los casos se multiplican por 64 en un mes, pero en $R = 0.8$ solo se reducen aproximadamente cuatro veces: las epidemias aumentan rápidamente y disminuyen lentamente, razón por la cual actuar temprano es tan importante.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Límites del modelo",
              prompt: r`¿Cuál es una limitación real del modelo SIR básico?`,
              choices: [
                { t: "Se supone que todos se mezclan por igual con todos los demás.", ok: true },
                { t: "No puede producir un pico", why: "Produce un pico: esa es una de sus predicciones clave." },
                { t: "Sólo sirve para enfermedades transmitidas por insectos.", why: "SIR es un modelo general, utilizado a menudo para infecciones de persona a persona." },
              ],
              explain: r`Las poblaciones reales tienen hogares, escuelas, grupos de edad y redes de viajes. La inmunidad también puede desvanecerse y las personas cambian su comportamiento. Los investigadores amplían SIR con más grupos (por ejemplo SEIR añade un escenario "expuesto") y con redes de contacto. Como dijo el estadístico George Box, todos los modelos son incorrectos, pero algunos son útiles.`,
            },
          ],
          recap: [
            "La reducción de la transmisión aplana y retrasa el pico y reduce las infecciones totales.",
            "Basic SIR supone una mezcla uniforme y una inmunidad duradera.",
            "Los modelos más detallados añaden estructura, pero las ideas centrales permanecen.",
          ],
        },
      ],
    },
    {
      title: "Más allá del señor",
      summary: "Enfermedades endémicas y el papel del azar.",
      lessons: [
        {
          id: 'endemic',
          title: "Enfermedades endémicas",
          summary: "Cuando la inmunidad no dura",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "El modelo SIS",
              body: r`Algunas infecciones, como el resfriado común o muchas infecciones bacterianas, dan poca inmunidad duradera: las personas se recuperan y vuelven a ser susceptibles. El modelo **SIS** elimina el grupo R:
$$\frac{dI}{dt} = \beta S I - \gamma I, \qquad S = 1 - I$$
En lugar de desaparecer, la infección puede estabilizarse a un nivel constante: volverse **endémica**.`,
            },
            {
              type: 'numeric',
              title: "El estado estacionario",
              prompt: r`En estado estable, $\frac{dI}{dt} = 0$ con $I > 0$, entonces $\beta S = \gamma$, que significa $S = \frac{1}{R_0}$. Si $R_0 = 2$, ¿qué fracción de personas están infectadas en un momento dado? (Como decimal.)`,
              answer: 0.5,
              wrong: [{ v: 2, why: "Una fracción debe estar entre 0 y 1. I = 1 − S = 1 − 1/R₀." }],
              explain: r`$I^* = 1 - \frac{1}{R_0} = 0.5$: la mitad de la población infectada en cualquier momento. Es el mismo número que el umbral de inmunidad colectiva, ahora como una carga permanente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Establecer el nivel endémico",
              prompt: r`Elige $R_0$ para que la infección se resuelva con el **25 %** de las personas infectadas en cualquier momento.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 400, ymin: 0, ymax: 0.6, grid: 50, gridY: 0.1, height: 270, axes: { xlabel: "dias", ylabel: "fracción infectada", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { R0: { min: 1.05, max: 2.5, step: 0.01, value: 2, label: '$R_0$', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (t, p) => sis(p.R0, t), color: 'coral', width: 3 }, { f: () => 0.25, color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`nivel endémico $1 - \frac{1}{${p.R0.toFixed(2)}} = ${(100 * (1 - 1 / p.R0)).toFixed(1)}\%$`,
                goal: (p) => Math.abs(1 - 1 / p.R0 - 0.25) < 0.005,
                hint: r`Resuelve $1 - \frac{1}{R_0} = 0.25$.`,
                solution: { R0: 1.33 },
              },
              explain: r`$R_0 = \frac43 \approx 1.33$. Observa que la curva tiene forma de S **logística**: al principio crece exponencialmente, luego se estabiliza a medida que las personas susceptibles se vuelven escasas.`,
            },
            {
              type: 'mcq',
              title: "Por qué algunas enfermedades nunca desaparecen",
              prompt: r`¿Qué característica permite que una infección persista indefinidamente en una población, en lugar de desaparecer después de una gran ola?`,
              choices: [
                { t: "Un suministro constante de nuevas personas susceptibles: por inmunidad menguante, nacimientos o falta de inmunidad", ok: true },
                { t: "Un R₀ muy alto", why: "Un R₀ alto por sí solo tiende a provocar una ola enorme que se queda sin personas susceptibles." },
                { t: "Un largo período de incubación", why: "La incubación afecta el momento, no si los susceptibles se reponen." },
              ],
              explain: r`En SIR sin nacimientos, una epidemia siempre se extingue. El sarampión era endémico antes de las vacunas sólo porque cada año nacían nuevos niños susceptibles; en pequeñas islas aisladas, desaparecería entre introducciones. Las ciudades necesitan entre 250.000 y 500.000 personas para combatir el sarampión.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto tiempo estás enfermo?",
              prompt: r`En el modelo SIS, las personas se recuperan a un ritmo de $\gamma$ por día, por lo que una infección dura $\frac1\gamma$ días en promedio. Si $\gamma = 0.2$ por día, ¿cuántos días son?`,
              unit: "dias",
              answer: 5,
              explain: r`$\frac{1}{0.2} = 5$ días. Con tasa de transmisión $\beta$, $R_0 = \frac{\beta}{\gamma}$: una infección más larga da a cada caso más tiempo para propagarse.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Reducir la carga a la mitad",
              prompt: r`Una infección endémica tiene $R_0 = 2$ (50% infectados). Si una mejor higiene reduce la transmisión en un 20%, haciendo $R_0 = 1.6$, ¿cuál será el nuevo nivel endémico? (Porcentaje entero más cercano).`,
              unit: '%',
              answer: Math.round(100 * (1 - 1 / 1.6)),
              tol: 0.6,
              wrong: [{ v: 40, why: r`No es simplemente un 20% más bajo. Utilice $1 - \frac{1}{1.6}$.` }],
              explain: r`$1 - \frac{1}{1.6} = 0.375$, alrededor del 38%. Reducir la transmisión en un 20% elimina una cuarta parte de las infecciones. Empujar $R_0$ por debajo de 1 lo eliminaría por completo.`,
            },
          ],
          recap: [
            "Sin inmunidad duradera (SIS), las infecciones pueden volverse endémicas.",
            r`Nivel endémico $I^* = 1 - 1/R_0$.`,
            "Las enfermedades persisten cuando siguen llegando nuevas personas susceptibles.",
          ],
        },
        {
          id: 'chance',
          title: "Oportunidad y superpropagación",
          summary: "Por qué la mayoría de las chispas se apagan",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Un proceso de ramificación",
              body: r`Al principio de un brote, los números son minúsculos, y **chance** domina. Una persona infectada podría, por suerte, no infectar a nadie, incluso si $R = 2$ en promedio. Si eso sucede, la cadena se detiene.

Tratar cada caso como si infectara de forma independiente a un número aleatorio de otros (con $R$ promedio) se denomina **proceso de ramificación**. La probabilidad $q$ de que una cadena finalmente se extinga satisface una ecuación; para la distribución aleatoria típica es
$$q = e^{R(q - 1)}$$`,
            },
            { /*anim:epidemics*/
              type: 'explain',
              kicker: "Explora",
              title: "Cinco chispas",
              body: r`Cinco personas cada una traen la misma infección a cinco ciudades distintas. Cada caso infecta a un número aleatorio de personas, **1,5 en promedio**. Observa cómo crecen las cadenas de infección, generación tras generación.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5, ymin: -6.6, ymax: 0.5, grid: false, axes: false, height: 340,
                animate: { param: 't', speed: 1.1, max: 8.5, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const G = Math.min(6, Math.floor(p.t)), els = [];
                  BRANCH.forEach((gens, c) => {
                    const xs = gens.map((row) => { const m = Math.min(row.length, 30); return row.slice(0, 30).map((_, i) => c + 0.5 + (m > 1 ? (i / (m - 1) - 0.5) * 0.86 : 0)); });
                    for (let g = 1; g <= Math.min(G, gens.length - 1); g++) gens[g].slice(0, 30).forEach((nd, i) => {
                      els.push(s('line', { x1: plot.X(xs[g - 1][nd.parent]), y1: plot.Y(-(g - 1)), x2: plot.X(xs[g][i]), y2: plot.Y(-g), stroke: 'var(--coral)', 'stroke-width': 1.2, opacity: 0.6 }));
                    });
                    for (let g = 0; g <= Math.min(G, gens.length - 1); g++) xs[g].forEach((x) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(-g), r: 4, class: 'fl-coral' })));
                    if (gens.length - 1 < G) els.push(s('text', { x: plot.X(c + 0.5), y: plot.Y(-gens.length) + 4, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--teal)', text: "se extinguió" }));
                  });
                  return els;
                },
                readout: (p) => { const G = Math.min(6, Math.floor(p.t)), dead = BRANCH.filter((g) => g.length - 1 < G).length; return `generación ${G} · brotes que desaparecieron por casualidad: **${dead} de 5**`; },
              },
              after: r`Aunque cada caso causa 1,5 casos nuevos **en promedio**, dos de las cinco cadenas fracasaron casi a la vez: el primer caso no infectó a nadie, o solo una persona que no infectó a nadie. Para este tipo de propagación, la posibilidad de que un caso importado desaparezca es $q \approx 0.42$, la solución de $q = e^{1.5(q - 1)}$. Por eso los primeros brotes son tan impredecibles y por eso muchas introducciones de una enfermedad nunca despegan.`,
            },
            {
              type: 'mcq',
              title: "Debajo de uno",
              prompt: r`Si $R = 0.9$, ¿cuál es la probabilidad de que una cadena de infección iniciada por un caso finalmente desaparezca?`,
              choices: [
                { t: "100%: con R por debajo de 1, todas las cadenas se extinguen", ok: true },
                { t: '90%', why: "Por debajo de 1, las cadenas se contraen en promedio y la probabilidad de desaparecer es exactamente 1." },
                { t: '10%', why: "Es todo lo contrario: las cadenas casi siempre se esfuman rápidamente." },
              ],
              explain: r`Con $R \le 1$, la extinción es segura (aunque algunas cadenas pueden funcionar primero por un tiempo). El caso interesante es el $R > 1$, donde algunas chispas se apagan y otras se prenden.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Probabilidades pares",
              prompt: r`Encuentra el valor de $R$ en el que un solo caso importado tiene exactamente un **50%** de posibilidades de desaparecer por sí solo.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 4, ymin: 0, ymax: 1, grid: 0.5, gridY: 0.1, height: 260, axes: { xlabel: 'R', ylabel: "P(la cadena se apaga)", xAt: 1, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { R: { min: 1.05, max: 4, step: 0.01, value: 2.5, slider: false } },
                curves: [{ f: (R) => extinction(R), color: 'violet', width: 3 }, { f: () => 0.5, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.R, y: (p) => extinction(p.R), drag: { x: 'R' }, color: 'coral' }],
                readout: (p) => r`$R = ${p.R.toFixed(2)}$: la cadena se extingue con probabilidad $${(100 * extinction(p.R)).toFixed(1)}\%$`,
                goal: (p) => Math.abs(extinction(p.R) - 0.5) < 0.01,
                hint: r`Coloque $q = \frac12$ en $q = e^{R(q - 1)}$ y resuelva para $R$.`,
                solution: { R: 1.39 },
              },
              explain: r`$\frac12 = e^{-R/2}$ da $R = 2\ln 2 \approx 1.39$. Incluso en $R = 2$, alrededor del 20% de las presentaciones fracasan; en $R = 3$, alrededor del 6%. Esta es la razón por la que los controles fronterizos pueden retrasar un brote, pero rara vez prevenirlo: con muchas introducciones, uno eventualmente despega.`,
            },
            {
              type: 'numeric',
              title: "Superesparcidores",
              prompt: r`En algunos brotes, la mayoría de las personas infectadas no infectan a nadie, mientras que unos pocos infectan a muchos. Supongamos que el 80% de los casos infecta a 0 personas y el 20% infecta a 10. ¿Cuál es el $R$ promedio?`,
              answer: 2,
              wrong: [{ v: 10, why: "Sólo el 20% de los casos infectan a 10 personas. Promedio sobre todos." }, { v: 0, why: "La mayoría no infecta a nadie, pero los superpropagadores elevan el promedio." }],
              explain: r`$0.8 \times 0 + 0.2 \times 10 = 2$. El mismo promedio que una enfermedad en la que cada uno infecta exactamente a dos personas, pero el brote se comporta de manera muy diferente: el 80% de las introducciones mueren inmediatamente y la propagación se produce en grupos explosivos.`,
            },
            {
              type: 'mcq',
              title: "Dirigirse a grupos",
              prompt: r`Si la propagación está dominada por eventos de superpropagación, ¿cuál es la forma más eficaz de controlarla?`,
              choices: [
                { t: "Evite grandes reuniones en entornos riesgosos y rastree para encontrar grupos", ok: true },
                { t: "Solo rastrea hacia adelante desde cada caso", why: "El rastreo hacia atrás encuentra el grupo del que proviene un caso, que generalmente tiene más casos sin descubrir." },
                { t: "Nada funciona con superspreading", why: "En realidad, facilita el control en un sentido: centrarse en unos pocos entornos de riesgo elimina la mayor parte de la transmisión." },
              ],
              explain: r`Cuando el 20% de los casos causa el 80% o más de las infecciones, detener los entornos más riesgosos (hacinados, interiores, mal ventilados) reduce drásticamente la transmisión. La estrategia inicial de Japón contra la COVID-19 se centró en encontrar conglomerados mediante el rastreo hacia atrás.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La paradoja de la amistad",
              widget: {
                kind: 'figure', h: 230, label: "Una red en estrella: un hub unido a cuatro personas", maxWidth: 460,
                draw: () => {
                  const H = [300, 115], L = [45, 135, 225, 315].map((a) => Dw.onCircle(H, 95, a));
                  return [...L.map((P) => Dw.seg(H, P, { color: 'ink-3', width: 3 })), Dw.circle(H, 22, { fill: 'coral', stroke: 'coral' }), Dw.label(H[0], H[1] + 6, "centro", { size: 14, halo: false }),
                    ...L.map((P) => Dw.circle(P, 16, { fill: 'blue', stroke: 'blue' })), Dw.label(H[0] + 36, H[1] - 4, "4 amigos", { size: 13, anchor: 'start', color: 'coral' }),
                    ...L.map((P) => Dw.label(P[0] + (P[0] > H[0] ? 24 : -24), P[1] + 5, "1 amigo", { size: 13, anchor: P[0] > H[0] ? 'start' : 'end', color: 'blue' }))];
                },
              },
              prompt: r`En una red en forma de estrella, un centro tiene 4 amigos, y cada uno de esos 4 tiene solo el centro como amigo. Elige un **amigo aleatorio de una persona** aleatoria: enumere los amigos de cada persona y promedie todas las amistades. El amigo de las 4 hojas (el centro) tiene 4 amigos y los 4 amigos del centro tienen 1 cada uno. ¿Cuál es el número promedio de amigos que tiene un "amigo"?`,
              answer: 2.5,
              tol: 0.001,
              wrong: [{ v: 1.6, why: "Ese es el número promedio de amigos que tiene **una persona**: (4 + 1 + 1 + 1 + 1)/5." }],
              explain: r`Hay 8 espacios para "amigos": 4 puntos al centro (4 amigos cada uno) y 4 a las hojas (1 amigo cada uno): $\frac{4 \times 4 + 4 \times 1}{8} = 2.5$, más que los 1,6 amigos que tiene una persona promedio. ¡Tus amigos tienen más amigos que tú, en promedio! Por lo tanto, la vacunación de **amigos** elegidos al azar de personas al azar se dirige a centros bien conectados.`,
            },
          ],
          recap: [
            "Los primeros brotes se deben al azar: muchas introducciones fracasan.",
            r`La probabilidad de extinción resuelve $q = e^{R(q-1)}$; en $R = 2\ln 2$ es 50%.`,
            "La superpropagación hace que la propagación se agrupe; centrarse en entornos y centros de riesgo es eficaz.",
          ],
        },
        {
          id: 'base-rates',
          title: "Vacunado en el hospital",
          summary: "Conteos versus tasas",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Un titular desconcertante",
              body: r`"¡La mitad de los pacientes hospitalizados con esta enfermedad están vacunados!" ¿Eso significa que la vacuna no funciona?

No necesariamente. Si casi todo el mundo está vacunado, incluso una muy buena vacuna deja muchos casos vacunados, simplemente porque hay muchísima gente vacunada. Lo que importa es la **tasa** de cada grupo, no el recuento bruto.`,
            },
            {
              type: 'numeric',
              title: "Un pueblo de 1.000",
              prompt: r`En una ciudad de 1.000 habitantes, el 90% está vacunado. La vacuna reduce el riesgo de enfermedad grave en un 90%. Si el riesgo de una persona no vacunada es del 10%, ¿cuántos casos graves hay en total?`,
              answer: 19,
              hint: r`No vacunados: $100 \times 10\%$. Vacunado: $900 \times 1\%$.`,
              explain: r`No vacunados: casos $100 \times 0.10 = 10$. Vacunados: casos $900 \times 0.01 = 9$. En total 19, de los cuales 9 (47%) están vacunados, aunque cada persona vacunada era 10 veces más segura.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cobertura creciente",
              prompt: r`Con una vacuna con una eficacia del 90%, la proporción de casos graves que se vacunan es $\frac{c(1 - e)}{c(1 - e) + (1 - c)}$, donde $c$ es la fracción vacunada y $e = 0.9$. Encuentra la cobertura en la que **la mitad** de los pacientes están vacunados.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "fracción de personas vacunadas", ylabel: "fracción de pacientes vacunados", xticks: 0.2, yticks: 0.2 },
                params: { c: { min: 0, max: 1, step: 0.001, value: 0.5, label: "cobertura", color: 'teal', format: (v) => `${(100 * v).toFixed(1)}%` } },
                curves: [{ f: (x) => (x * 0.1) / (x * 0.1 + 1 - x), color: 'violet', width: 3 }, { f: () => 0.5, color: 'muted', dash: true }],
                points: [{ x: (p) => p.c, y: (p) => (p.c * 0.1) / (p.c * 0.1 + 1 - p.c), color: 'coral' }],
                readout: (p) => { const sh = (p.c * 0.1) / (p.c * 0.1 + 1 - p.c || 1); return `${(100 * p.c).toFixed(1)}% vacunados → **${(100 * sh).toFixed(1)}%** de pacientes vacunados · cada persona vacunada sigue siendo 10 veces más segura`; },
                goal: (p) => Math.abs(p.c - 1 / 1.1) < 0.003,
                hint: r`La mitad de los pacientes están vacunados cuando $0.1c = 1 - c$.`,
                solution: { c: 0.909 },
              },
              explain: r`En la cobertura $c = \frac{1}{1.1} \approx 91\%$, los pacientes vacunados y no vacunados son iguales en número. Más allá de eso, la mayoría de los pacientes están vacunados, pero la vacuna está funcionando exactamente tan bien como antes: quedan muy pocas personas no vacunadas que enferman.`,
            },
            {
              type: 'mcq',
              title: "La comparación correcta",
              prompt: r`¿Qué estadística realmente indica qué tan bien funciona la vacuna?`,
              choices: [
                { t: "Casos graves por cada 100.000 vacunados, en comparación con cada 100.000 no vacunados", ok: true },
                { t: "La fracción de pacientes que están vacunados.", why: "Eso depende en gran medida de cuántas personas estén vacunadas en primer lugar." },
                { t: "El número total de pacientes vacunados.", why: "Un recuento bruto no dice nada sin conocer el tamaño de cada grupo." },
              ],
              explain: r`La comparación de tasas dentro de cada grupo elimina el efecto del tamaño del grupo. Ignorar el tamaño de los grupos es la **falacia de la tasa base**, y está detrás de muchos titulares engañosos, desde medicina hasta estadísticas sobre criminalidad.`,
            },
            {
              type: 'numeric',
              title: "Leer las tarifas",
              prompt: r`Los datos muestran 20 casos graves por cada 100.000 personas vacunadas y 200 por cada 100.000 no vacunados. ¿En qué porcentaje la vacunación reduce el riesgo?`,
              unit: '%',
              answer: 90,
              tol: 0.5,
              explain: r`El índice de riesgo es $\frac{20}{200} = 0.1$, por lo que el riesgo se reduce en un **90 %**. Eso es lo que significa "90% de eficacia".`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Calcula la eficacia",
              prompt: r`En un país donde el 95% de la gente está vacunada, el 60% de los casos graves lo están. ¿Qué tan efectiva es la vacuna contra enfermedades graves? (Porcentaje, 1 decimal).`,
              unit: '%',
              answer: (1 - (0.6 * 0.05) / (0.95 * 0.4)) * 100,
              tol: 0.15,
              hint: r`Compara casos por persona: vacunados $\frac{0.6}{0.95}$, no vacunados $\frac{0.4}{0.05}$.`,
              explain: r`Tasa entre vacunados $\propto \frac{0.6}{0.95} = 0.632$; entre $\propto \frac{0.4}{0.05} = 8$ no vacunados. Ratio de riesgo $\frac{0.632}{8} = 0.079$, por lo que eficacia $\approx$ **92,1%**. La mayoría de los pacientes vacunados son perfectamente compatibles con una vacuna excelente.`,
            },
          ],
          recap: [
            "Cuando la cobertura es alta, muchos casos pueden vacunarse incluso con una buena vacuna.",
            "Comparar tasas dentro de grupos, no recuentos brutos: la falacia de la tasa base.",
            "Con una eficacia del 90%, la mitad de los pacientes se vacunan con una cobertura de aproximadamente el 91%.",
          ],
        },
      ],
    },
  ],
};
