import { fix, sig } from '../lib/svg.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
const D = Math.PI / 180;

// Simulations are run once per setting and cached; curves read them by interpolation.
const cache = new Map();
function memo(key, fn) {
  if (!cache.has(key)) { if (cache.size > 400) cache.clear(); cache.set(key, fn()); }
  return cache.get(key);
}
// sample a recorded series [{t, ...}] at time t
function at(series, t, k) {
  const dt = series.dt, i = Math.min(series.v.length - 1, Math.max(0, Math.floor(t / dt)));
  const j = Math.min(series.v.length - 1, i + 1), f = Math.min(1, Math.max(0, t / dt - i));
  return series.v[i][k] * (1 - f) + series.v[j][k] * f;
}

// ---------- a heated room: C dT/dt = P − k (T − Tout), time in minutes ----------
const ROOM = { C: 5, k: 0.1 };
function room({ P = 1.5, Tout = 5, T0 = 10, mode = 'fixed', set = 20, band = 0.5, Pon = 3, Kp = 0, tEnd = 240, change = null }) {
  return memo(`room|${P}|${Tout}|${T0}|${mode}|${set}|${band}|${Pon}|${Kp}|${tEnd}|${change}`, () => {
    const dt = 0.05, v = [];
    let T = T0, on = mode === 'thermostat' ? T0 < set : false, switches = on ? 1 : 0, warm = false, lo = 99, hi = -99;
    for (let t = 0; t <= tEnd + 1e-9; t += dt) {
      const out = change && t >= change[0] ? change[1] : Tout;
      let power = P;
      if (mode === 'thermostat') {
        if (on && T > set + band) on = false;
        else if (!on && T < set - band) { on = true; switches++; }
        power = on ? Pon : 0;
      } else if (mode === 'prop') power = Math.max(0, Kp * (set - T));
      if (T >= set) warm = true;
      if (warm) { lo = Math.min(lo, T); hi = Math.max(hi, T); }
      v.push({ T, on: on ? 1 : 0, P: power });
      T += (dt * (power - ROOM.k * (T - out))) / ROOM.C;
    }
    return { dt, v, switches, lo, hi };
  });
}

// ---------- cruise control on a 5% hill (starts at t = 0); speeds in m/s, shown in km/h ----------
function cruise(Kp, Ki = 0, T = 90) {
  return memo(`cruise|${Kp}|${Ki}`, () => {
    const m = 1000, b = 50, Fh = 490, vs = 25, u0 = 1250, dt = 0.02, v = [];
    let sp = 25, I = 0, dip = 0, over = 0;
    for (let t = 0; t <= T + 1e-9; t += dt) {
      v.push({ v: sp * 3.6 });
      const e = vs - sp;
      I += e * dt;
      const u = u0 + Kp * e + Ki * I;
      sp += (dt * (u - b * sp - Fh)) / m;
      dip = Math.max(dip, (vs - sp) * 3.6);
      over = Math.max(over, (sp - vs) * 3.6);
    }
    return { dt, v, dip, over, errAt: (t) => 90 - at({ dt, v }, t, 'v') };
  });
}

// ---------- a lag with a dead time (the shower): x' = −x + u(t − d), u = K (1 − x) ----------
function delayed(K, d) {
  return memo(`delay|${K}|${d}`, () => {
    const dt = 0.01, n = 3000, lag = Math.round(d / dt), x = new Float64Array(n + 1), u = new Float64Array(n + 1), v = [];
    for (let i = 0; i <= n; i++) {
      v.push({ x: x[i] });
      if (i === n) break;
      u[i] = K * (1 - x[i]);
      x[i + 1] = x[i] + dt * (-x[i] + (i - lag >= 0 ? u[i - lag] : 0));
    }
    const ss = K / (1 + K), pk = [];
    for (let i = 1; i < n; i++) if (x[i] > x[i - 1] && x[i] >= x[i + 1]) pk.push(x[i] - ss);
    const ratio = pk.length > 3 ? pk[3] / pk[2] : 0;
    return { dt, v, ratio, ss };
  });
}

// ---------- a hovering drone: z'' = Kp (10 − z) − Kd z' ----------
function drone(Kp, Kd) {
  return memo(`drone|${Kp}|${Kd}`, () => {
    const dt = 0.005, v = [];
    let z = 0, w = 0, peak = 0, t95 = null;
    for (let t = 0; t <= 10 + 1e-9; t += dt) {
      v.push({ z });
      peak = Math.max(peak, z);
      if (t95 == null && z >= 9.5) t95 = t;
      const a = Kp * (10 - z) - Kd * w;
      w += a * dt;
      z += w * dt;
    }
    return { dt, v, over: Math.max(0, peak - 10), t95 };
  });
}

// ---------- balancing a stick: θ'' = (g − Kp) θ / L − Kd θ' / L, L = 1 m, start at 10° ----------
function stick(Kp, Kd) {
  return memo(`stick|${Kp}|${Kd}`, () => {
    const dt = 0.002, v = [];
    let th = 10 * D, w = 0, maxAbs = 0;
    for (let t = 0; t <= 5 + 1e-9; t += dt) {
      v.push({ th: th / D });
      maxAbs = Math.max(maxAbs, Math.abs(th / D));
      const a = (9.8 - Kp) * th - Kd * w;
      w += a * dt;
      th += w * dt;
      if (Math.abs(th) > Math.PI / 2) th = Math.sign(th) * Math.PI / 2;
    }
    return { dt, v, maxAbs, end: Math.abs(v[Math.round(3 / dt)].th) };
  });
}
// a small cart-and-stick picture drawn inside a plot (centre bottom at px, py)
function stickPic(s, px, py, deg, cls = 'st-violet') {
  const L = 48, a = deg * D;
  return [
    s('rect', { x: px - 26, y: py - 14, width: 52, height: 18, rx: 5, class: 'fl-ink', opacity: 0.8 }),
    s('circle', { cx: px - 14, cy: py + 6, r: 5, class: 'fl-ink' }),
    s('circle', { cx: px + 14, cy: py + 6, r: 5, class: 'fl-ink' }),
    s('line', { x1: px, y1: py - 14, x2: px + L * Math.sin(a), y2: py - 14 - L * Math.cos(a), class: cls, 'stroke-width': 6, 'stroke-linecap': 'round' }),
    s('circle', { cx: px + L * Math.sin(a), cy: py - 14 - L * Math.cos(a), r: 7, class: 'fl-violet' }),
  ];
}

// a steam engine with a flyball governor: when it speeds up, the balls swing out and close the steam valve
const GOV = (() => {
  const dt = 0.01, T = 16, out = [];
  let w = 1 + 0.1 / 3; // steady speed for the light load
  const load = (t) => (t < 4 ? 0.6 : t < 10 ? 0.9 : 0.6);
  for (let i = 0; i <= T / dt; i++) {
    const t = i * dt, valve = Math.max(0, Math.min(1, 0.5 - 3 * (w - 1)));
    out.push({ t, w, valve, load: load(t) });
    w += ((1.5 * valve - load(t)) / 1.5) * dt;
  }
  return { dt, out };
})();

export default {
  id: 'control',
  subject: 'physics',
  title: "Realimentación y control",
  level: "Intermedio",
  cover: 'control',
  tagline: "Termostatos, control de crucero, duchas oscilantes, drones flotantes y palancas de equilibrio.",
  description: r`Mide, compara, corrige, repite: realimentación es cómo los termostatos mantienen la temperatura, los autos mantienen la velocidad, los drones flotan y tu cuerpo permanece a 37 °C. Simule calentadores y automóviles, descubra por qué demasiada corrección hace que las cosas oscilen y ajuste los tres ingredientes del controlador PID que controla gran parte del mundo moderno.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Cerrando el círculo",
      summary: "Medir y corregir.",
      lessons: [
        {
          id: 'loops',
          title: "Bucles abiertos y cerrados",
          summary: "¿Por qué medir?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de control",
              body: r`Una tostadora funciona durante un tiempo fijo, ya sea que el pan sea grueso o fino, fresco o congelado. Eso es control de **bucle abierto**: la acción se decide de antemano y nada verifica el resultado.

Un termostato es diferente. **Mide** la temperatura, **la compara** con la temperatura que usted solicitó (el **punto de ajuste**) y cambia la calefacción para **corregir** la diferencia (el **error**). Luego vuelve a medir. La información fluye en círculo: un **bucle cerrado** o control **realimentación**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un calentador sin termostato",
              body: r`Una habitación pierde calor hacia el exterior, más rápido cuanto más cálido hace el interior. Un calentador da una potencia fija $P$, sin que nada controle el resultado. Cambia la potencia y el clima.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 240, ymin: -10, ymax: 35, grid: false, height: 300, axes: { xlabel: "tiempo (minutos)", ylabel: "habitación (°C)", xticks: 60, yticks: 10, yAt: -10 },
                params: {
                  P: { min: 0, max: 3, step: 0.1, value: 1, label: "calentador", color: 'coral', format: (v) => `${fix(v, 1)} kW` },
                  out: { min: -10, max: 15, step: 1, value: 5, label: "afuera", color: 'blue', format: (v) => `${v} °C` },
                },
                curves: [{ f: () => 20, color: 'muted', dash: true }, { f: (x, p) => at(room({ P: p.P, Tout: p.out }), x, 'T'), color: 'coral', width: 3 }],
                readout: (p) => `la habitación se establece en **${fix(p.out + p.P / ROOM.k, 1)} °C**`,
              },
              after: r`La habitación se calienta hasta que pierde calor exactamente tan rápido como lo suministra el calentador: $P = k(T - T_{\text{salida}})$, por lo que se establece en $T = T_{\text{salida}} + \frac{P}{k}$, aquí con $k = 0.1$ kW por °C. Observa que la línea discontinua, 20 °C, no influye: el calentador no tiene idea de qué temperatura desea.`,
            },
            {
              type: 'interactive',
              title: "Configurarlo a mano",
              prompt: r`Afuera hace 5 °C. Elige la potencia del calentador para que la habitación se establezca a **20 °C**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 240, ymin: 0, ymax: 30, grid: false, height: 280, axes: { xlabel: "tiempo (minutos)", ylabel: "habitación (°C)", xticks: 60, yticks: 10 },
                params: { P: { min: 0, max: 3, step: 0.1, value: 0.8, label: "calentador", color: 'coral', format: (v) => `${fix(v, 1)} kW` } },
                curves: [{ f: () => 20, color: 'muted', dash: true }, { f: (x, p) => at(room({ P: p.P }), x, 'T'), color: 'coral', width: 3 }],
                readout: (p) => `se estabiliza en **${fix(5 + p.P / ROOM.k, 1)} °C**`,
                goal: (p) => Math.abs(p.P - 1.5) < 1e-9,
                solution: { P: 1.5 },
                hint: r`A 20 °C la habitación pierde $0.1 \times (20 - 5)$ kW.`,
              },
              explain: r`A 20 °C la habitación pierde $0.1 \times 15 = 1.5$ kW, por lo que el calefactor debe suministrar exactamente 1,5 kW. El control de bucle abierto puede funcionar, pero sólo si conoce perfectamente el sistema y nada cambia.`,
            },
            {
              type: 'numeric',
              title: "Una noche fria",
              prompt: r`El calentador se deja a 1,5 kW, pero durante la noche la temperatura exterior baja de 5 °C a $-5$ °C. ¿A qué temperatura se asienta la habitación?`,
              unit: '°C',
              answer: 10,
              wrong: [{ v: 20, why: "Nada ajusta la calefacción: sigue dando 1,5 kW, lo que ahora mantiene la habitación a sólo 15 grados por encima del frío exterior." }, { v: 5, why: r`La habitación se sitúa $\frac{P}{k} = 15$ grados por encima de la temperatura exterior.` }],
              explain: r`$T = -5 + \frac{1.5}{0.1} = 10$ °C. El calentador de circuito abierto no puede notar que la habitación se enfría. Una **perturbación** (el clima) arruinó el resultado, y esa es la razón principal para cerrar el ciclo.`,
            },
            {
              type: 'multi',
              title: "Encuentra el realimentación",
              prompt: "¿Cuál de estos utiliza realimentación (control de bucle cerrado)?",
              choices: [
                { t: "El control de crucero de un automóvil mantiene 100 km/h subiendo y bajando colinas", ok: true },
                { t: "Un microondas funcionando durante 2 minutos.", why: "No mide la comida; simplemente se ejecuta durante el tiempo que establezcas." },
                { t: "La válvula de flotador de una cisterna de inodoro", ok: true },
                { t: "Manejas una bicicleta para mantenerte en un camino.", ok: true },
                { t: "Una lavadora siguiendo su programa fijo", why: "La mayoría de los pasos se ejecutan con temporizadores. (Algunas máquinas más nuevas miden la carga o el nivel del agua)." },
              ],
              explain: r`El control de crucero mide la velocidad, el flotador mide el nivel del agua y tú observas el camino: cada uno compara una medición con un objetivo y corrige. realimentación es tan natural para los seres vivos que rara vez notamos que lo estamos haciendo.`,
            },
            { /*anim:control*/
              type: 'explain',
              kicker: "Explora",
              title: "El gobernador de Watt",
              body: r`Uno de los primeros controladores realimentación: el regulador flyball de James Watt (1788). Dos bolas pesadas giran con el motor. Cuanto más rápido giran, más lejos salen volando y el varillaje cierra la válvula de vapor. Observa lo que sucede cuando el molino de repente pide más trabajo a los 4 s y menos a los 10 s.`,
              widget: {
                kind: 'graph', xmin: -4.2, xmax: 16.3, ymin: -0.5, ymax: 5.3, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 1.2, max: 17, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(GOV.out.length - 1, Math.floor(Math.min(16, p.t) / GOV.dt)), st = GOV.out[k], els = [];
                  // the governor: spindle, arms at an angle that grows with speed
                  const th = (40 + 400 * (st.w - 1)) * (Math.PI / 180), top = [-2, 4.6], L = 2.2, spin = Math.cos(st.t * 9);
                  els.push(s('line', { x1: plot.X(-2), y1: plot.Y(0.8), x2: plot.X(-2), y2: plot.Y(4.9), stroke: 'var(--ink)', 'stroke-width': 4 }));
                  for (const side of [-1, 1]) {
                    const bx = top[0] + side * L * Math.sin(th) * spin, by = top[1] - L * Math.cos(th);
                    els.push(s('line', { x1: plot.X(top[0]), y1: plot.Y(top[1]), x2: plot.X(bx), y2: plot.Y(by), stroke: 'var(--ink-2)', 'stroke-width': 3 }));
                    els.push(s('circle', { cx: plot.X(bx), cy: plot.Y(by), r: 13, class: 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                  }
                  els.push(s('rect', { x: plot.X(-3.6), y: plot.Y(0.75), width: plot.X(3.2) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), rx: 4, class: 'fl-surface', stroke: 'var(--ink-3)' }));
                  els.push(s('rect', { x: plot.X(-3.6), y: plot.Y(0.75), width: (plot.X(3.2) - plot.X(0)) * st.valve, height: plot.Y(0) - plot.Y(0.5), rx: 4, class: 'fl-teal' }));
                  els.push(s('text', { x: plot.X(-2), y: plot.Y(-0.25) + 4, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "válvula de vapor" }));
                  // chart: speed (and load) against time
                  const X = (t) => plot.X(0.8 + (t / 16) * 15.2), Y = (v) => plot.Y(2.6 + (v - 1) * 25);
                  els.push(s('line', { x1: X(0), x2: X(16), y1: Y(1), y2: Y(1), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 5' }));
                  els.push(s('text', { x: X(16), y: Y(1) - 6, 'text-anchor': 'end', class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-3)', text: "velocidad objetivo" }));
                  const pts = GOV.out.filter((o, i) => o.t <= st.t && i % 4 === 0);
                  els.push(s('path', { d: pts.map((o, i) => `${i ? 'L' : 'M'}${X(o.t).toFixed(1)} ${Y(o.w).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }));
                  els.push(s('path', { d: pts.map((o, i) => `${i ? 'L' : 'M'}${X(o.t).toFixed(1)} ${(plot.Y(0.6) - o.load * 60).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 }));
                  els.push(s('text', { x: X(0.2), y: plot.Y(0.6) - 0.6 * 60 - 8, class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--coral)', text: "cargar" }));
                  return els;
                },
                readout: (p) => { const k = Math.min(GOV.out.length - 1, Math.floor(Math.min(16, p.t) / GOV.dt)), st = GOV.out[k]; return `velocidad del motor ${fix(100 * st.w, 1)}% del objetivo · válvula ${fix(100 * st.valve, 0)}% abierta · carga ${st.load === 0.9 ? "pesado" : 'light'}`; },
              },
              after: r`Cuando la carga salta, el motor reduce la velocidad, las bolas caen, la válvula se abre más y la velocidad se recupera: no se necesita ninguna persona. Pero mire de cerca: la velocidad se estabiliza **ligeramente** por debajo del objetivo bajo la carga pesada y ligeramente por encima bajo la ligera. La válvula solo puede permanecer más abierta si las bolas permanecen más bajas, lo que requiere una velocidad más baja. Ese pequeño error permanente es típico del control puramente proporcional.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El precio de realimentación",
              prompt: "realimentación soluciona el problema de las noches frías. ¿Qué necesita que no necesite el control de bucle abierto?",
              choices: [
                { t: "Un sensor para medir el resultado y una regla para convertir el error en acción", ok: true },
                { t: "Un calentador más potente", why: "La potencia necesaria es la misma. Lo nuevo es medir y reaccionar." },
                { t: "Un modelo exacto de la habitación y del clima.", why: "¡Eso es lo que necesita el control de bucle abierto! realimentación funciona incluso cuando el modelo es aproximado, porque sigue corrigiendo." },
              ],
              explain: r`Un controlador realimentación necesita un **sensor** y una **ley de control**: qué hacer ante un error determinado. Elegir bien esa ley es todo el arte de la ingeniería de control, y el resto de este curso explora las opciones principales: activa-desactivada, proporcional, integral y derivada.`,
            },
          ],
          recap: [
            "El circuito abierto actúa a ciegas; El circuito cerrado mide, compara y corrige.",
            "Error = punto de ajuste − medición.",
            "realimentación hace frente a perturbaciones que el control de bucle abierto no puede detectar.",
          ],
        },
        {
          id: 'onoff',
          title: "Activado o desactivado",
          summary: "El termostato",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cambiar el punto de ajuste",
              body: r`El realimentación más simple es **encendido-apagado**: calentador encendido si hace demasiado frío, apagado si hace demasiado calor. Para evitar que se encienda y apague cada segundo, un termostato utiliza una **banda** (histéresis): se enciende por debajo de $20 - b$ y se apaga por encima de $20 + b$. Cambia la banda.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 120, ymin: 15, ymax: 24, grid: false, height: 300, axes: { xlabel: "tiempo (minutos)", ylabel: "habitación (°C)", xticks: 30, yticks: 1, yAt: 15 },
                params: { b: { min: 0.1, max: 2, step: 0.1, value: 0.5, label: "banda $b$", color: 'violet', format: (v) => `± ${fix(v, 1)} °C` } },
                under: ({ plot, p, s }) => {
                  const rm = room({ mode: 'thermostat', band: p.b, T0: 17, tEnd: 120 }), els = [];
                  let start = null;
                  rm.v.forEach((q, i) => {
                    const t = i * rm.dt;
                    if (q.on && start == null) start = t;
                    if ((!q.on || i === rm.v.length - 1) && start != null) { els.push(s('rect', { x: plot.X(start), y: plot.Y(24), width: plot.X(t) - plot.X(start), height: plot.Y(15) - plot.Y(24), class: 'fl-coral', opacity: 0.12 })); start = null; }
                  });
                  return els;
                },
                curves: [{ f: (x, p) => 20 + p.b, color: 'muted', dash: true }, { f: (x, p) => 20 - p.b, color: 'muted', dash: true }, { f: (x, p) => at(room({ mode: 'thermostat', band: p.b, T0: 17, tEnd: 120 }), x, 'T'), color: 'coral', width: 3, n: 600 }],
                readout: (p) => { const rm = room({ mode: 'thermostat', band: p.b, T0: 17, tEnd: 120 }); return `calentador encendido **${rm.switches}** veces en 2 horas (sombreado) · la habitación oscila entre ${fix(rm.lo, 1)} y ${fix(rm.hi, 1)} °C`; },
              },
              after: r`Una banda estrecha mantiene la temperatura firmemente pero cambia muy a menudo, lo que desgasta las calderas y los relés. Una banda ancha rara vez cambia pero deja que la temperatura varíe. Cada controlador de encendido y apagado intercambia precisión con desgaste.`,
            },
            {
              type: 'interactive',
              title: "Comodidad con menos desgaste",
              prompt: r`Mantenga la habitación entre **19 °C y 21 °C** una vez que se haya calentado, mientras enciende la calefacción **el menor número de veces posible**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 120, ymin: 15, ymax: 24, grid: false, height: 280, axes: { xlabel: "tiempo (minutos)", ylabel: "habitación (°C)", xticks: 30, yticks: 1, yAt: 15 },
                params: { b: { min: 0.1, max: 2, step: 0.1, value: 0.3, label: "banda $b$", color: 'violet', format: (v) => `± ${fix(v, 1)} °C` } },
                under: ({ plot, s }) => [s('rect', { x: plot.X(0), y: plot.Y(21), width: plot.X(120) - plot.X(0), height: plot.Y(19) - plot.Y(21), class: 'fl-green', opacity: 0.1 })],
                curves: [{ f: (x, p) => at(room({ mode: 'thermostat', band: p.b, T0: 17, tEnd: 120 }), x, 'T'), color: 'coral', width: 3, n: 600 }],
                readout: (p) => { const rm = room({ mode: 'thermostat', band: p.b, T0: 17, tEnd: 120 }); return `encendido **${rm.switches}** veces · rango ${fix(rm.lo, 1)}–${fix(rm.hi, 1)} °C`; },
                goal: (p) => {
                  const rm = room({ mode: 'thermostat', band: p.b, T0: 17, tEnd: 120 });
                  if (rm.lo < 19 - 0.05 || rm.hi > 21 + 0.05) return { ok: false, msg: "La temperatura abandona el agradable rango de 19 a 21 °C." };
                  return Math.abs(p.b - 1) < 1e-9 ? true : { ok: false, msg: "Cómodo, pero el calentador podría cambiar con menos frecuencia. Ampliar la banda tanto como lo permita la comodidad." };
                },
                solution: { b: 1 },
              },
              explain: r`Una banda de $\pm 1$ °C utiliza todo el rango de confort, por lo que el calentador conmuta lo menos posible. Cada ciclo dura más cuando la banda es más ancha: aquí unos 13 minutos por grado de banda.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto tiempo por ciclo?",
              prompt: r`Con el calentador encendido, una habitación se calienta a 0,3 °C por minuto; cuando está apagado, se enfría a 0,3 °C por minuto. Con una banda de $\pm 1.5$ °C, ¿cuánto dura un ciclo completo de encendido y apagado?`,
              unit: "minutos",
              answer: 20,
              wrong: [{ v: 10, why: "Esa es sólo la mitad de la calefacción. La mitad de enfriamiento vuelve a tardar el mismo tiempo." }, { v: 5, why: "La temperatura recorre la banda completa, 3 °C, en cada sentido." }],
              explain: r`La temperatura sube hasta los 3 °C (10 minutos) y baja (otros 10): un ciclo de 20 minutos. Duplicar la banda duplica el tiempo del ciclo y reduce a la mitad el número de encendidos.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no una banda de cero?",
              prompt: "Un termostato sin banda enciende el calentador a 19,99 °C y lo apaga a 20,01 °C. ¿Qué sale mal?",
              choices: [
                { t: "Se enciende y apaga con mucha frecuencia, especialmente si hay algún ruido en el sensor.", ok: true },
                { t: "La habitación se sobrecalienta", why: "Se apaga casi inmediatamente por encima de los 20 °C, por lo que no se puede sobrecalentar." },
                { t: "El calentador nunca enciende", why: "Se enciende cuando la habitación está ligeramente fría." },
              ],
              explain: r`Sin banda, pequeñas oscilaciones en la lectura hacen que el interruptor **parlotee**, encendiéndose y apagándose muchas veces por minuto. La banda (histéresis) significa "no cambie de opinión hasta que el error sea claramente al revés". El mismo truco aparece en la electrónica digital, en los disparadores Schmitt que limpian señales ruidosas.`,
            },
            {
              type: 'mcq',
              title: "Subiéndolo al máximo",
              prompt: "Una casa fría: alguien ajusta el termostato a 30 °C, con la esperanza de calentar la habitación a 20 °C más rápido y planea volver a bajarlo más tarde. ¿Ayuda?",
              choices: [
                { t: "No: un calentador de encendido y apagado está completamente encendido hasta que alcanza el punto de ajuste en cualquier sentido", ok: true },
                { t: "Sí: un ajuste más alto hace que el calentador trabaje más", why: "Un calentador de encendido y apagado tiene un solo nivel de potencia: encendido. El ajuste sólo decide cuando se apaga." },
              ],
              explain: r`Por debajo del punto de ajuste, el calentador simplemente se enciende, a plena potencia, ya sea que el punto de ajuste sea 20 o 30 °C. Una configuración más alta sólo hace que se sobrepase más tarde (si olvida volver a girarla). Los controladores proporcionales, a continuación, se comportan de manera diferente: cuanto mayor es el error, más presionan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Calentando",
              prompt: r`Una habitación a 12 oC tiene un termostato de 20 oC con una banda de $\pm 0.5$. El calentador lo calienta en 0,4 oC por minuto. ¿Cuanto tiempo hasta que el calentador se acuelva primero **off**?`,
              unit: "minutos",
              answer: 21.25,
              tol: 0.05,
              wrong: [{ v: 20, why: "Se apaga en la parte superior de la banda, 20,5 °C, no a 20 °C." }, { v: 18.75, tol: 0.05, why: "Esa es la parte inferior de la banda. Permanece encendido hasta que la habitación supera los 20,5 °C." }],
              explain: r`El calentador permanece encendido hasta que la habitación pasa $20 + 0.5 = 20.5$ °C: un aumento de $8.5$ °C a 0,4 °C por minuto, $21.25$ minutos. (Las habitaciones reales se calientan más lentamente a medida que se acercan al equilibrio de pérdida de calor exterior, pero la idea es la misma).`,
            },
          ],
          recap: [
            "El control de encendido y apagado enciende o apaga completamente alrededor del punto de ajuste.",
            "Una banda (histéresis) evita las vibraciones.",
            "Banda más amplia: menos cambios, mayores oscilaciones.",
          ],
        },
      ],
    },
    {
      title: "Control proporcional",
      summary: "Esforzarse más por cometer errores mayores.",
      lessons: [
        {
          id: 'proportional',
          title: "Control proporcional",
          summary: "Control de crucero en una colina",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Cuanto mayor es el error, más fuerte es el empujón",
              body: r`En lugar de estar completamente encendido o apagado, un controlador **proporcional** establece su esfuerzo en proporción al error:
$$u = K_p \times \text{error}$$
La constante $K_p$ es la **ganancia**. Pequeño error, corrección suave; Gran error, gran corrección. El control de crucero del coche funciona así: cuanto más por debajo de la velocidad establecida, más aceleración.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Arriba de la colina",
              body: r`Un automóvil circula a 90 km/h en una superficie plana con el acelerador suficiente para mantener esa velocidad. En el tiempo 0 alcanza una pendiente ascendente del 5%. El controlador añade fuerza adicional al motor $K_p \times$ (error de velocidad). Cambia la ganancia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 80, ymax: 92, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "velocidad (km/h)", xticks: 10, yticks: 2, yAt: 80 },
                params: { K: { min: 0, max: 3000, step: 50, value: 200, label: '$K_p$', color: 'violet', format: (v) => `${v} N por m/s` } },
                curves: [{ f: () => 90, color: 'muted', dash: true }, { f: (x, p) => at(cruise(p.K), x, 'v'), color: 'blue', width: 3 }],
                readout: (p) => `velocidad constante en la colina: **${fix(90 - (490 / (p.K + 50)) * 3.6, 1)} km/h** (error ${fix((490 / (p.K + 50)) * 3.6, 1)} km/h)`,
              },
              after: r`Sin control ($K_p = 0$), el automóvil reduce la velocidad hasta que la resistencia equilibra la colina. Con un controlador proporcional se acerca a los 90 km/h, pero **nunca lo alcanza**. Se necesita algún error para que el controlador pueda empujar: la fuerza adicional necesaria para subir la colina es el error $K_p \times$, por lo que el error no puede ser cero. Este resto es el **error de estado estacionario**.`,
            },
            {
              type: 'interactive',
              title: "Dentro de 2 km/h",
              prompt: r`Elige una ganancia que mantenga el automóvil dentro de **2 km/h** de 90 km/h en la colina una vez que se haya asentado.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 80, ymax: 92, grid: false, height: 280, axes: { xlabel: "tiempo(s)", ylabel: "velocidad (km/h)", xticks: 10, yticks: 2, yAt: 80 },
                params: { K: { min: 0, max: 3000, step: 50, value: 200, label: '$K_p$', color: 'violet', format: (v) => `${v} N por m/s` } },
                under: ({ plot, s }) => [s('rect', { x: plot.X(0), y: plot.Y(92), width: plot.X(60) - plot.X(0), height: plot.Y(88) - plot.Y(92), class: 'fl-green', opacity: 0.1 })],
                curves: [{ f: (x, p) => at(cruise(p.K), x, 'v'), color: 'blue', width: 3 }],
                readout: (p) => `error constante: **${fix((490 / (p.K + 50)) * 3.6, 2)} km/h**`,
                goal: (p) => (490 / (p.K + 50)) * 3.6 <= 2,
                solution: { K: 850 },
                hint: r`El error constante es $\frac{490}{K_p + 50}$ m/s (la fuerza de la colina dividida por la ganancia más el factor de resistencia). 2 km/h son 0,56 m/s.`,
              },
              explain: r`El error se reduce a medida que crece la ganancia: $\frac{490}{K_p + 50}$ m/s. Cualquier ganancia a partir de 850 aproximadamente lo mantiene por debajo de los 2 km/h. Una ganancia mayor significa un error menor, pero como verá a continuación, una ganancia demasiado alta puede traer sus propios problemas.`,
            },
            {
              type: 'numeric',
              title: "Un calentador proporcional",
              prompt: r`La potencia de un calentador es $P = K(20 - T)$ kW, con $K = 0.9$ kW por °C. La habitación pierde $0.1(T - 5)$ kW hacia el exterior. ¿A qué temperatura se asienta la habitación? (Donde el calentamiento es igual a la pérdida).`,
              unit: '°C',
              answer: 18.5,
              tol: 0.01,
              wrong: [{ v: 20, why: "A exactamente 20 °C el calentador no daría energía alguna, por lo que la habitación se enfriaría. Se asienta un poco más abajo." }, { v: 5, why: "Esa es la temperatura exterior. El calentador mantiene la habitación muy por encima." }],
              hint: r`Resuelve $0.9(20 - T) = 0.1(T - 5)$.`,
              explain: r`$18 - 0.9T = 0.1T - 0.5$ da $T = 18.5$ °C: un error en estado estacionario de 1,5 °C. Aumente $K$ diez veces y el error se reducirá aproximadamente diez veces, pero nunca a cero.`,
            },
            {
              type: 'mcq',
              title: "Ganancia versus error",
              prompt: "¿Qué sucede con el error de estado estacionario de un controlador proporcional a medida que aumenta la ganancia?",
              choices: [
                { t: "Se hace más pequeño pero nunca llega a cero.", ok: true },
                { t: "Desaparece por completo una vez que la ganancia es lo suficientemente grande.", why: "El controlador necesita un error distinto de cero para realizar cualquier esfuerzo, por lo que siempre queda algún error." },
                { t: "Crece porque el controlador reacciona de forma exagerada.", why: "Una reacción excesiva provoca sobreimpulso y oscilación, pero el error constante se reduce a medida que aumenta la ganancia." },
              ],
              explain: r`El error es aproximadamente (el esfuerzo necesario) ÷ (ganancia). Duplicar la ganancia la reduce a la mitad. Para deshacerse de él por completo, el controlador necesita una manera de seguir presionando incluso con error cero: ese es el trabajo del término **integral**, dos lecciones más adelante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una carga más pesada",
              prompt: r`En una cuesta más pronunciada, el coche necesita 980 N adicionales (el doble). Con $K_p = 930$ N por m/s y un factor de resistencia de 50, ¿cuál es el error de velocidad constante en km/h? (1 decimal).`,
              unit: "kilómetros por hora",
              answer: (980 / 980) * 3.6,
              tol: 0.06,
              wrong: [{ v: 1, why: "Ese es el error en m/s. Multiplica por 3,6 para km/h." }, { v: 1.8, tol: 0.06, why: "La fuerza de la colina se duplicó, por lo que el error también se duplica (para la misma ganancia)." }],
              explain: r`Error $= \frac{980}{930 + 50} = 1$ m/s $= 3.6$ km/h. El doble de perturbación, el doble de error: el control proporcional reduce las perturbaciones en un factor fijo pero no puede cancelarlas.`,
            },
          ],
          recap: [
            "Control proporcional: esfuerzo = ganancia × error.",
            "Deja un error en estado estacionario ≈ esfuerzo necesario ÷ ganancia.",
            "Mayor ganancia, menor error, pero nunca cero.",
          ],
        },
        {
          id: 'gain',
          title: "Demasiada ganancia",
          summary: "Retrasos y oscilación",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "El problema de la ducha",
              body: r`En una ducha desconocida, el agua está fría, por lo que abres el grifo hacia la caliente. Durante unos segundos no pasa nada (el agua caliente todavía está en la tubería), así que la giras más. De repente está hirviendo; lo giras con fuerza hacia el frío... y el ciclo se repite.

El problema es el **retraso**: las correcciones surten efecto solo después de un tiempo. Reaccionar fuertemente a un error que ya has corregido (pero que aún no puedes sentir) te hace **exceder**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Ganancia y retraso",
              body: r`Un sistema responde con un retraso y un **tiempo muerto** $d$ antes de que llegue cualquier corrección. Un controlador proporcional empuja con ganancia $K$ hacia un objetivo de 1. Aumenta la ganancia y el retardo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: -0.5, ymax: 2, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "salida", xticks: 5, yticks: 0.5, yAt: -0.5 },
                params: {
                  K: { min: 0.5, max: 3, step: 0.05, value: 1.5, label: "ganar $K$", color: 'violet', format: (v) => fix(v, 2) },
                  d: { min: 0, max: 2, step: 0.1, value: 1, label: "tiempo muerto $d$", color: 'amber', format: (v) => `${fix(v, 1)} s` },
                },
                curves: [{ f: () => 1, color: 'muted', dash: true }, { f: (x, p) => at(delayed(p.K, p.d), x, 'x'), color: 'blue', width: 3, n: 500 }],
                readout: (p) => { const q = delayed(p.K, p.d).ratio; return q === 0 ? "sin oscilación" : q < 0.97 ? `la oscilación desaparece (cada oscilación ${fix(q, 2)}× la última)` : q <= 1.03 ? "La oscilación continúa: **el borde de la estabilidad**" : `oscilación **crece** (cada oscilación ${fix(q, 2)}× la última)`; },
              },
              after: r`Sin tiempo muerto, aumentar la ganancia sólo acelera las cosas. Con un retraso, una ganancia alta hace que la salida se sobrepase, oscile y, por encima de una ganancia crítica, oscile más violentamente cada vez: el bucle es **inestable**. Cuanto mayor sea el retraso, menor será la ganancia que podrá utilizar de forma segura.`,
            },
            {
              type: 'interactive',
              title: "El borde de la estabilidad",
              prompt: r`Con un tiempo muerto de 1 s, encuentre la **ganancia crítica**: la ganancia en la que la oscilación no crece ni desaparece.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: -0.5, ymax: 2, grid: false, height: 280, axes: { xlabel: "tiempo(s)", ylabel: "salida", xticks: 5, yticks: 0.5, yAt: -0.5 },
                params: { K: { min: 0.5, max: 3, step: 0.05, value: 1, label: "ganar $K$", color: 'violet', format: (v) => fix(v, 2) } },
                curves: [{ f: () => 1, color: 'muted', dash: true }, { f: (x, p) => at(delayed(p.K, 1), x, 'x'), color: 'blue', width: 3, n: 500 }],
                readout: (p) => { const q = delayed(p.K, 1).ratio; return `cada swing es **${fix(q, 2)}×** el anterior`; },
                goal: (p) => Math.abs(delayed(p.K, 1).ratio - 1) < 0.03,
                solution: { K: 2.25 },
                hint: "Por debajo de la ganancia crítica, las oscilaciones se reducen; por encima de él, crecen. Busca la ganancia donde se mantienen del mismo tamaño.",
              },
              explain: r`Acerca de $K = 2.25$. Los ingenieros miden esta **ganancia máxima** (y el período de oscilación constante) en sistemas reales, luego ajustan la ganancia de trabajo a una fracción segura de ella, a menudo alrededor de la mitad. Esta receta, de John Ziegler y Nathaniel Nichols en 1942, todavía se utiliza para sintonizar controladores en las fábricas.`,
            },
            {
              type: 'mcq',
              title: "Domar la ducha",
              prompt: "¿Cuál es la mejor estrategia en una ducha con mucho retraso?",
              choices: [
                { t: "Haz pequeños ajustes y espera a que cada uno haga efecto", ok: true },
                { t: "Gira el grifo rápidamente y más lejos para evitar el retraso.", why: "Las correcciones más grandes y más rápidas son exactamente lo que hace que un bucle retardado se sobrepase." },
                { t: "Sigue girando el grifo hasta que cambie la temperatura.", why: "Cuando cambia, ya has girado demasiado: el clásico exceso." },
              ],
              explain: r`Una ganancia más baja (pequeños ajustes) y paciencia (esperar aproximadamente un tiempo de retardo) mantienen estable un bucle retardado. Los bancos centrales enfrentan el mismo problema: los cambios en las tasas de interés tardan un año o más en afectar la inflación, por lo que actúan en pequeños pasos.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto hay de retraso?",
              prompt: r`El agua caliente viaja desde la caldera hasta el cabezal de la ducha a través de 6 m de tubería a 1,5 m/s. ¿Cuánto dura el tiempo muerto entre abrir el grifo y sentir el cambio?`,
              unit: 's',
              answer: 4,
              wrong: [{ v: 9, why: "Tiempo = distancia ÷ velocidad, no distancia × velocidad." }, { v: 0.25, why: "Eso es velocidad ÷ distancia. Divide la distancia por la velocidad." }],
              explain: r`$6 \div 1.5 = 4$ s. Cualquier corrección que haga ahora llega 4 segundos después. Un bucle con este retraso necesita un control suave y paciente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Sensores más rápidos",
              prompt: "Una fábrica sustituye un sensor de temperatura lento (que tarda 30 s en responder) por uno rápido (1 s). ¿Cómo cambia esto el diseño del controlador?",
              choices: [
                { t: "Una ganancia mayor se vuelve segura, brindando un control más rápido y preciso", ok: true },
                { t: "Nada: la velocidad del sensor no afecta la estabilidad", why: "Un sensor lento añade retraso al bucle y el retraso es lo que limita la ganancia." },
                { t: "La ganancia debe reducirse para evitar una reacción excesiva a las lecturas más rápidas.", why: "Las lecturas más rápidas significan que el controlador ve sus correcciones antes, lo que permite una acción más fuerte, no más débil." },
              ],
              explain: r`Cada retraso en el circuito, ya sea en el proceso, en el actuador o en el sensor, reduce la ganancia crítica. Eliminar el retardo suele ser la mejor manera de mejorar un sistema de control: permite aumentar la ganancia sin oscilación.`,
            },
          ],
          recap: [
            "Los retrasos hacen que realimentación se sobrepase y oscile.",
            "Por encima de la ganancia crítica, las oscilaciones crecen: el bucle es inestable.",
            "Los retrasos más prolongados obligan a un control más suave.",
          ],
        },
      ],
    },
    {
      title: 'PID',
      summary: "Integral, derivada y balance.",
      lessons: [
        {
          id: 'integral',
          title: "Acción integral",
          summary: "Eliminando el error sobrante",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Recordando el pasado",
              body: r`El control proporcional dejó el auto demasiado lento en la colina para siempre. Un término **integral** soluciona este problema sumando el error a lo largo del tiempo:
$$u = K_p\, e + K_i \int e\, dt$$
Mientras persista algún error, la integral sigue creciendo, presionando cada vez más. Sólo deja de cambiar cuando el error es exactamente cero. Entonces, en estado estacionario, el término integral proporciona el esfuerzo adicional y el error desaparece.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Volver a 90",
              body: r`El mismo coche y colina, con $K_p = 200$. Añade acción integral.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 80, ymax: 92, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "velocidad (km/h)", xticks: 15, yticks: 2, yAt: 80 },
                params: { Ki: { min: 0, max: 300, step: 10, value: 10, label: '$K_i$', color: 'teal' } },
                curves: [{ f: () => 90, color: 'muted', dash: true }, { f: (x) => at(cruise(200, 0), x, 'v'), color: 'muted', width: 2 }, { f: (x, p) => at(cruise(200, p.Ki), x, 'v'), color: 'blue', width: 3 }],
                readout: (p) => { const c = cruise(200, p.Ki); return `caída más grande ${fix(c.dip, 1)} km/h · sobrepaso ${fix(c.over, 2)} km/h · error después de 60 s: ${fix(Math.abs(c.errAt(60)), 2)} km/h`; },
              },
              after: r`La curva gris es solo control proporcional, estancada 7 km/h por debajo. Con un poco de acción integral, la velocidad vuelve a exactamente 90. Si es demasiado, la velocidad se sobrepasa: la integral ha acumulado tanto empuje que lleva al automóvil más allá del punto de ajuste antes de que se desenrolle.`,
            },
            {
              type: 'interactive',
              title: "Rápido pero sin excesos",
              prompt: r`Elige $K_i$ para que el error sea inferior a **0,1 km/h** después de 60 s, mientras que la velocidad nunca supere los 90 km/h en más de **0,1 km/h**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 80, ymax: 92, grid: false, height: 280, axes: { xlabel: "tiempo(s)", ylabel: "velocidad (km/h)", xticks: 15, yticks: 2, yAt: 80 },
                params: { Ki: { min: 0, max: 300, step: 10, value: 100, label: '$K_i$', color: 'teal' } },
                curves: [{ f: () => 90, color: 'muted', dash: true }, { f: (x, p) => at(cruise(200, p.Ki), x, 'v'), color: 'blue', width: 3 }],
                readout: (p) => { const c = cruise(200, p.Ki); return `sobrepaso **${fix(c.over, 2)}** km/h · error después de 60 s **${fix(Math.abs(c.errAt(60)), 2)}** km/h`; },
                goal: (p) => { const c = cruise(200, p.Ki); return c.over <= 0.1 && Math.abs(c.errAt(60)) < 0.1; },
                solution: { Ki: 20 },
                hint: "Muy poca acción integral es lenta; demasiados excesos. Prueba con valores entre 10 y 40.",
              },
              explain: r`$K_i = 20$ recupera la velocidad en aproximadamente un minuto sin excederse. La acción integral intercambia velocidad contra exceso, de la misma manera que la ganancia proporcional intercambia precisión contra oscilación.`,
            },
            {
              type: 'numeric',
              title: "Sumando el error",
              prompt: r`Un error de 2 unidades dura 5 segundos (y antes de eso es cero). Con $K_i = 3$, ¿cuánto esfuerzo aporta el término integral después de esos 5 segundos?`,
              answer: 30,
              wrong: [{ v: 6, why: "Ese es el error Kᵢ ×. La integral primero suma el error en el tiempo: 2 × 5." }, { v: 10, why: "Esa es la integral del error. Multiplicar por Kᵢ = 3." }],
              explain: r`$\int e\,dt = 2 \times 5 = 10$ (el área bajo el error) y $K_i \times 10 = 30$. Incluso si el error cayera a cero, el término integral **seguiría** aportando 30: recuerda.`,
            },
            {
              type: 'mcq',
              title: "Cuerda integral",
              prompt: "Un coche con control de crucero sube una colina muy larga y empinada a toda velocidad, incapaz de alcanzar la velocidad establecida durante un minuto. En la cima, el camino se nivela. ¿Qué puede salir mal?",
              choices: [
                { t: "La integral ha adquirido un valor enorme, por lo que el automóvil acelera mucho más allá del punto de ajuste antes de desenrollarse.", ok: true },
                { t: "La integral se pone a cero en la parte superior.", why: "Nada lo resetea: retiene todo lo que ha acumulado." },
                { t: "El coche deja de acelerar en la cima.", why: "Todo lo contrario: la integral almacenada sigue exigiendo esfuerzo." },
              ],
              explain: r`Mientras el motor estaba al máximo, el error seguía siendo grande y la integral seguía creciendo ("liquidando"). Una vez que el automóvil puede responder, todo ese empuje almacenado lo envía mucho más allá del punto de ajuste. Los controladores reales utilizan **anti-windup**: dejan de integrarse mientras el actuador está en su límite.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Lo que sostiene la integral",
              prompt: r`En estado estacionario en la colina, el automóvil mantiene exactamente 90 km/h, por lo que el error y el término proporcional son cero. La colina necesita 490 N adicionales. Si $K_i = 20$, ¿cuál es el valor de la integral $\int e\,dt$ (en m/s × s)?`,
              unit: 'm',
              answer: 24.5,
              tol: 0.01,
              wrong: [{ v: 490, why: "Ésa es la fuerza que debe proporcionar el término integral. Divide por Kᵢ para obtener la integral misma." }, { v: 9800, why: "Divide la fuerza por Kᵢ, no multipliques." }],
              explain: r`$K_i \int e\,dt = 490$ N, entonces $\int e\,dt = \frac{490}{20} = 24.5$ m. (El error en m/s por segundos es metros: es literalmente cuánto se ha "retrasado" el automóvil con respecto a un automóvil que conduce exactamente a 90 km/h). La integral almacena exactamente el esfuerzo necesario para cancelar la perturbación.`,
            },
          ],
          recap: [
            "El término integral suma el error a lo largo del tiempo y elimina el error en estado estacionario.",
            "Demasiada acción integral provoca un exceso.",
            "Cuerda: la integral puede crecer demasiado mientras el actuador está al máximo.",
          ],
        },
        {
          id: 'derivative',
          title: "Acción derivativa y control PID",
          summary: "Amortiguando un drone en vuelo estacionario",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un dron que rebota",
              body: r`Un dron flota a nivel del suelo y se le ordena que suba hasta 10 m. Su controlador establece la aceleración ascendente en $K_p(10 - z)$ (después de cancelar la gravedad), con $K_p = 4$. Añade acción **derivada**, que se opone a la velocidad vertical: $-K_d\,\dot z$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 20, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "altura (m)", xticks: 2, yticks: 5 },
                params: { Kd: { min: 0, max: 8, step: 0.5, value: 0, label: '$K_d$', color: 'pink', format: (v) => fix(v, 1) } },
                curves: [{ f: () => 10, color: 'muted', dash: true }, { f: (x, p) => at(drone(4, p.Kd), x, 'z'), color: 'blue', width: 3 }],
                readout: (p) => { const q = drone(4, p.Kd); return `sobrepaso **${fix(q.over, 2)} m** · alcanza 9,5 m después de ${q.t95 == null ? "nunca" : fix(q.t95, 2) + ' s'}`; },
              },
              after: r`Solo con control proporcional ($K_d = 0$), el dron rebota hacia arriba y hacia abajo sin parar: cuando alcanza los 10 m se mueve rápido y nada lo frena. El término derivado actúa como un amortiguador: frena en proporción a la velocidad, **anticipando** el exceso antes de que ocurra.`,
            },
            {
              type: 'interactive',
              title: "Amortiguación crítica",
              prompt: r`Encuentra la ganancia derivada que lleva el dron hasta 10 m **lo más rápido posible sin sobrepasarse**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 14, grid: false, height: 280, axes: { xlabel: "tiempo(s)", ylabel: "altura (m)", xticks: 2, yticks: 2 },
                params: { Kd: { min: 0, max: 8, step: 0.5, value: 1, label: '$K_d$', color: 'pink', format: (v) => fix(v, 1) } },
                curves: [{ f: () => 10, color: 'muted', dash: true }, { f: (x, p) => at(drone(4, p.Kd), x, 'z'), color: 'blue', width: 3 }],
                readout: (p) => { const q = drone(4, p.Kd); return `sobrepaso **${fix(q.over, 3)} m** · alcanza 9,5 m después de ${q.t95 == null ? "más de 10 s" : fix(q.t95, 2) + ' s'}`; },
                goal: (p) => { const q = drone(4, p.Kd); if (q.over > 1e-3) return { ok: false, msg: "Aún supera los 10 m: añadir más amortiguación." }; return Math.abs(p.Kd - 4) < 1e-9 ? true : { ok: false, msg: "No se sobrepasa, pero sube más lentamente de lo que podría. Utilice menos amortiguación." }; },
                solution: { Kd: 4 },
                hint: r`Para $\ddot z = K_p(10 - z) - K_d\dot z$, el límite entre rebotar y arrastrarse es $K_d = 2\sqrt{K_p}$.`,
              },
              explain: r`$K_d = 2\sqrt{K_p} = 2\sqrt4 = 4$: **amortiguación crítica**, la respuesta más rápida sin sobrepasos. Menos rebotes de amortiguación (subamortiguados); más deslizamientos de amortiguación (sobreamortiguados). Las suspensiones de automóviles, los cierrapuertas y las agujas de medición están diseñados cerca de este punto óptimo.`,
            },
            {
              type: 'numeric',
              title: "Un controlador más rígido",
              prompt: r`Si la ganancia proporcional del dron se eleva a $K_p = 9$, ¿qué ganancia derivada proporciona una amortiguación crítica?`,
              answer: 6,
              wrong: [{ v: 18, why: r`La amortiguación crítica es $2\sqrt{K_p}$, no $2K_p$.` }, { v: 3, why: r`Ese es $\sqrt{K_p}$. Duplícalo.` }],
              explain: r`$K_d = 2\sqrt9 = 6$. Un $K_p$ más alto hace que el dron responda más rápido y luego también necesita más amortiguación, creciendo como la raíz cuadrada de $K_p$, para evitar rebotes.`,
            },
            {
              type: 'explain',
              title: 'PID',
              body: r`Junte los tres y obtendrá el **controlador PID**, el caballo de batalla de la ingeniería:
$$u = K_p\,e + K_i \int e\,dt + K_d \frac{de}{dt}$$
- **P** reacciona al error actual.
- **Yo** recuerdo el pasado, eliminando el error de estado estable.
- **D** anticipa el futuro, amortiguando el exceso.

Los bucles PID funcionan en termostatos, control de crucero, drones, cabezales de discos duros, plantas químicas y centrales eléctricas: probablemente miles de millones de ellos, en su mayoría sintonizados ajustando sólo estos tres números.`,
            },
            {
              type: 'mcq',
              title: "Un sensor ruidoso",
              prompt: "La lectura de un sensor de temperatura oscila aleatoriamente ±0,1 °C cada fracción de segundo. ¿Qué término PID está más afectado por este ruido?",
              choices: [
                { t: "El término derivado", ok: true },
                { t: "El término integral", why: "Sumar el ruido a lo largo del tiempo lo promedia en su mayor parte. La integral es la menos sensible a la fluctuación." },
                { t: "El término proporcional", why: "P transmite la fluctuación en su propio tamaño, pero D la amplifica." },
              ],
              explain: r`La acción derivativa responde a la rapidez con la que cambia la lectura y la fluctuación aleatoria cambia muy rápidamente, por lo que el término D convierte pequeños ruidos en correcciones grandes y entrecortadas. Los ingenieros filtran (suavizan) la señal antes de diferenciarla, o usan poca o ninguna D en sistemas ruidosos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuánto rebote?",
              prompt: r`La **relación de amortiguación** es $\zeta = \frac{K_d}{2\sqrt{K_p}}$ ($\zeta = 1$ es amortiguación crítica). Para $\zeta < 1$, el exceso como porcentaje del paso es $100\,e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$. ¿Cuál es el exceso para $K_p = 16$, $K_d = 4$? (Porcentaje entero más cercano).`,
              unit: '%',
              answer: 100 * Math.exp((-Math.PI * 0.5) / Math.sqrt(0.75)),
              tol: 0.6,
              wrong: [{ v: 50, why: r`$\zeta = 0.5$ es la relación de amortiguación, no el exceso. Ponlo en la fórmula.` }, { v: 0, why: r`$\zeta = \frac{4}{2 \times 4} = 0.5 < 1$, por lo que está subamortiguado: se sobrepasa.` }],
              explain: r`$\zeta = \frac{4}{2 \times 4} = 0.5$, por lo que el sobrepaso es $100\,e^{-\pi(0.5)/\sqrt{0.75}} = 100\,e^{-1.81} \approx 16\%$: subiendo a 10 m, el dron se elevaría a unos 11,6 m. Muchos diseños apuntan a $\zeta \approx 0.7$, aproximadamente un 5% de exceso, como un buen compromiso entre velocidad y suavidad.`,
            },
          ],
          recap: [
            "La acción derivada se opone al movimiento, amortiguando el exceso.",
            "Amortiguación crítica (K_d = 2√K_p aquí): más rápida sin sobrepasar.",
            "PID = presente (P) + pasado (I) + futuro (D).",
          ],
        },
        {
          id: 'balance',
          title: "Acto de equilibrio",
          summary: "Mantener un palo en posición vertical",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Inestable por sí solo",
              body: r`Equilibra una escoba en posición vertical sobre tu palma. Si se deja solo, cae: cuanto más se inclina, más rápido se inclina. Es un sistema **inestable** y solo realimentación puede sostenerlo. Miras la parte superior y mueves la mano debajo.

Para un palo de longitud $L$ inclinado en un pequeño ángulo $\theta$, la gravedad hace que la inclinación crezca ($\ddot\theta \approx \frac{g}{L}\theta$), mientras que acelerar la mano en $a$ la empuja hacia atrás ($-\frac{a}{L}$). Un controlador PD mueve la mano con $a = K_p\theta + K_d\dot\theta$.`,
            },
            {
              type: 'interactive',
              title: "Sigue así",
              prompt: r`El palo de 1 m comienza inclinado $10°$. Elige las ganancias para que nunca se incline más de **12°** y esté vertical dentro de **0,5°** después de 3 segundos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5, ymin: -20, ymax: 20, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "inclinación (°)", xticks: 1, yticks: 5, xticksBelow: true, xlabelBelow: 'edge' },
                params: {
                  Kp: { min: 0, max: 40, step: 1, value: 8, label: '$K_p$', color: 'violet' },
                  Kd: { min: 0, max: 12, step: 0.5, value: 0, label: '$K_d$', color: 'pink', format: (v) => fix(v, 1) },
                },
                under: ({ plot, s }) => [s('rect', { x: plot.X(0), y: plot.Y(12), width: plot.X(5) - plot.X(0), height: plot.Y(-12) - plot.Y(12), class: 'fl-green', opacity: 0.08 })],
                curves: [{ f: (x, p) => at(stick(p.Kp, p.Kd), x, 'th'), color: 'blue', width: 3, n: 500 }],
                extra: ({ plot, p, s }) => stickPic(s, plot.X(3.9), plot.Y(-17), at(stick(p.Kp, p.Kd), 3, 'th')),
                readout: (p) => { const q = stick(p.Kp, p.Kd); return q.maxAbs >= 89 ? "el palo **se cae**" : `inclinación máxima ${fix(q.maxAbs, 1)}° · inclinación después de 3 s: ${fix(q.end, 2)}° (en la foto)`; },
                goal: (p) => { const q = stick(p.Kp, p.Kd); return q.maxAbs <= 12 && q.end < 0.5; },
                solution: { Kp: 20, Kd: 6 },
                hint: r`$K_p$ debe vencer la gravedad ($K_p > g \approx 9.8$) y $K_d$ amortigua la oscilación.`,
              },
              explain: r`Con $K_p < 9.8$ la mano no puede vencer la gravedad y el palo cae sea lo que sea $K_d$. Con suficiente $K_p$ pero sin $K_d$, se tambalea hacia adelante y hacia atrás para siempre. Algo así como $K_p = 20$, $K_d = 6$ lo capta sin problemas. Los segways, los robots que se autoequilibran y los cohetes al aterrizar resuelven este problema muchas veces por segundo.`,
            },
            {
              type: 'numeric',
              title: "El empujón mínimo",
              prompt: r`Para que el palo sea estable, la ganancia proporcional debe exceder $g$ (la mano debe empujar con más fuerza que las puntas de gravedad). En la Luna ($g = 1.6$ m/s²), ¿cuál es el mínimo $K_p$?`,
              answer: 1.6,
              tol: 0.01,
              wrong: [{ v: 9.8, why: "Eso es para la Tierra. La gravedad de la Luna inclina la palanca mucho más suavemente." }],
              explain: r`$K_p > 1.6$. Una gravedad más débil significa una caída más lenta y un equilibrio más suave: en la Luna, un palo se inclina aproximadamente $\sqrt{9.8 / 1.6} \approx 2.5$ veces más lentamente que en la Tierra, lo que te da mucho más tiempo para reaccionar.`,
            },
            {
              type: 'numeric',
              title: "¿Escoba o lápiz?",
              prompt: r`La caída de un palo se acelera con la escala de tiempo $\sqrt{L/g}$: un palo más corto cae más rápido. ¿Cuántas veces más larga es esa escala de tiempo para una escoba de 1,5 m que para un lápiz de 15 cm? (1 decimal).`,
              answer: Math.sqrt(10),
              tol: 0.06,
              wrong: [{ v: 10, why: r`Se pega diez veces más, pero el tiempo es la **raíz cuadrada** de la longitud.` }, { v: 0.3, tol: 0.05, why: "La escoba es la más lenta: su escala de tiempo es más larga, no más corta." }],
              explain: r`$\sqrt{1.5/0.15} = \sqrt{10} \approx 3.2$. Tienes aproximadamente tres veces más tiempo para reaccionar ante una escoba que ante un lápiz, razón por la cual es casi imposible equilibrar un lápiz con la punta de un dedo, mientras que una escoba es fácil.`,
            },
            {
              type: 'mcq',
              title: "Cohetes en la cola",
              prompt: "¿Por qué un cohete necesita dirección activa sólo para volar hacia arriba?",
              choices: [
                { t: "Su empuje empuja desde abajo, como una mano bajo un palo en equilibrio: cualquier inclinación aumenta a menos que se corrija.", ok: true },
                { t: "Debido a la rotación de la Tierra", why: "La rotación afecta un poco la trayectoria, pero el principal problema es el equilibrio." },
                { t: "Porque el motor no es lo suficientemente potente.", why: "La potencia no es el problema: incluso un motor potente vuelca el cohete si el empuje no se mantiene alineado." },
              ],
              explain: r`Un cohete impulsado desde su cola es un péndulo invertido. Su sistema de control hace girar (cardanes) el motor muchas veces por segundo para mantener el empuje por debajo del centro de masa. Los propulsores reutilizables que aterrizan en posición vertical realizan exactamente este acto de equilibrio en el descenso.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué pasa si la mano es lenta?",
              prompt: "Intentas equilibrar un palo mientras el alcohol retrasa tus reacciones. ¿Qué palo se vuelve imposible primero?",
              choices: [
                { t: "El corto, porque cae en una escala de tiempo más corta que tu retraso.", ok: true },
                { t: "El largo, porque pesa más.", why: "La masa no entra en la escala de tiempo descendente √(L/g); la longitud sí." },
                { t: "Ambos por igual", why: "La escala de tiempo √(L/g) es más corta para el palo corto, por lo que un retraso fijo es más importante para él." },
              ],
              explain: r`El equilibrio falla cuando el retraso de tu reacción se vuelve comparable al tiempo de caída del palo $\sqrt{L/g}$, exactamente como la lluvia retrasada que se vuelve inestable. El retraso más un sistema inestable es la combinación más difícil de controlar, razón por la cual los aviones de vuelo por cable necesitan computadoras muy rápidas.`,
            },
          ],
          recap: [
            "Un péndulo invertido es inestable: la inclinación aumenta a menos que se corrija.",
            "El control PD lo estabiliza si K_p vence a la gravedad; K_d amortigua el bamboleo.",
            "Los palos más cortos caen más rápido (escala de tiempo √(L/g)), por lo que los retrasos son más importantes.",
          ],
        },
        {
          id: 'nature',
          title: "Realimentación en todas partes",
          summary: "Cuerpos, micrófonos y ganancia de bucle.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "El realimentación negativo te mantiene vivo",
              body: r`Tu cuerpo está lleno de bucles realimentación. Demasiado calor: sudas y los vasos sanguíneos de tu piel se ensanchan para liberar calor. Demasiado frío: te estremeces. Nivel de azúcar en sangre demasiado alto: el páncreas libera insulina, lo que la hace bajar; demasiado bajo: glucagón, que lo eleva.

Estos son bucles **realimentación** negativos: la respuesta **se opone** al cambio, empujando el cuerpo hacia su punto de ajuste. Los biólogos llaman al resultado **homeostasis**. Todos los controladores de este curso hasta ahora utilizaron realimentación negativo.`,
            },
            {
              type: 'interactive',
              title: "Ganancia de bucle",
              prompt: r`Una señal recorre un bucle (por ejemplo, de un altavoz a un micrófono y vuelve a salir). Cada viaje lo multiplica por la **ganancia del bucle** $g$. Configura $g$ para que un susurro **ni crezca ni se apague**.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 20.5, ymin: 0, ymax: 4, grid: false, height: 280, axes: { xlabel: "viajes alrededor del circuito", ylabel: "sonoridad", xticks: 5, yticks: 1, xAt: -0.5 },
                params: { g: { min: 0.5, max: 1.5, step: 0.05, value: 0.8, label: "ganancia de bucle $g$", color: 'coral', format: (v) => fix(v, 2) } },
                extra: ({ plot, p, s }) => Array.from({ length: 21 }, (_, n) => { const v = Math.min(4, p.g ** n); return [s('line', { x1: plot.X(n), x2: plot.X(n), y1: plot.Y(0), y2: plot.Y(v), stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' }), s('circle', { cx: plot.X(n), cy: plot.Y(v), r: 4, class: 'fl-coral' })]; }),
                readout: (p) => `después de 20 viajes: **${sig(p.g ** 20, 3, true)}** veces el inicio`,
                goal: (p) => Math.abs(p.g - 1) < 1e-9,
                solution: { g: 1 },
              },
              explain: r`En $g = 1$ cada viaje devuelve exactamente lo que entró. Por debajo de 1, el sonido se apaga; por encima de 1, crece cada vez, que es el **aullido** ensordecedor de un micrófono sostenido cerca de su propio altavoz. Los ingenieros de sonido reducen la ganancia o alejan los micrófonos de los altavoces para mantener la ganancia del bucle por debajo de 1.`,
            },
            {
              type: 'numeric',
              title: "Justo encima de uno",
              prompt: r`Con una ganancia de bucle de 1,1, ¿en qué factor ha aumentado el sonido después de 20 vueltas alrededor del bucle? (1 decimal).`,
              answer: 1.1 ** 20,
              tol: 0.06,
              wrong: [{ v: 3, why: "Eso suma el 10% veinte veces. Las ganancias se multiplican: 1,1 × 1,1 ×… veinte veces." }, { v: 22, why: r`Ese es $1.1 \times 20$. Los compuestos de ganancia: $1.1^{20}$.` }],
              explain: r`$1.1^{20} \approx 6.7$. Un bucle de sonido gira cientos de veces por segundo, por lo que incluso un poco más de 1, un susurro se convierte en un aullido casi instantáneamente.`,
            },
            {
              type: 'multi',
              title: "Realimentación positivo",
              prompt: "En realimentación **positivo**, la respuesta refuerza el cambio. ¿Cuáles de estos son realimentación positivos?",
              choices: [
                { t: "Un micrófono aullando cerca de su altavoz.", ok: true },
                { t: "El derretimiento del hielo marino deja al descubierto agua oscura, que absorbe más luz solar y derrite más hielo", ok: true },
                { t: "Temblando cuando tienes frio", why: "Los escalofríos calientan, oponiéndose al descenso de la temperatura: negativo realimentación." },
                { t: "Una corrida bancaria: los clientes preocupados retiran dinero, lo que preocupa aún más a otros", ok: true },
                { t: "Un termostato que apaga la calefacción cuando la habitación está caliente.", why: "Que se opone al aumento de temperatura: negativo realimentación." },
              ],
              explain: r`realimentación positivo se amplifica: aullidos, hielo derretido, pánicos, avalanchas. No siempre es malo: la coagulación sanguínea y las contracciones del parto utilizan realimentación positivo para impulsar un proceso rápidamente hasta su finalización. Pero necesita un límite, o se escapará.`,
            },
            {
              type: 'mcq',
              title: "Un error de cableado",
              prompt: "Un electricista alambre un termostato hacia atrás: gira el calentador **en** cuando la habitación es demasiado **calenario**. ¿Qué pasa?",
              choices: [
                { t: "La habitación se calienta hasta que el calentador no puede calentarse más (o la habitación se enfría a la temperatura exterior): se escapa", ok: true },
                { t: "La sala mantiene el punto de ajuste de todos modos, sólo que con menos precisión.", why: "La corrección ahora avanza en la dirección equivocada, por lo que cualquier error crece en lugar de reducirse." },
                { t: "El calentador se enciende y apaga rápidamente.", why: "Una vez que la habitación está caliente, el calentador permanece encendido y la calienta, por lo que nunca se apaga." },
              ],
              explain: r`Invertir el signo de un bucle realimentación convierte el realimentación negativo en positivo: el controlador ahora **amplifica** los errores. Un poquito demasiado caliente, la calefacción encendida, más caliente aún... Lo primero que comprueban los ingenieros de control es conseguir la señal correcta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Reduciendo el error",
              prompt: r`Un bucle realimentación negativo corrige el 30% del error restante cada minuto (por lo que queda el 70%). ¿Después de cuántos minutos completos el error está por debajo del **10%** de donde comenzó?`,
              unit: "minutos",
              answer: 7,
              wrong: [{ v: 3, why: r`Compuesto de correcciones: después de 3 minutos, permanece $0.7^3 \approx 34\%$.` }, { v: 6, why: r`$0.7^6 \approx 0.118$: todavía poco por encima del 10%.` }],
              explain: r`$0.7^6 \approx 0.118$ y $0.7^7 \approx 0.082$, después de **7** minutos. realimentación negativo con una fracción constante de corrección hace que el error decaiga exponencialmente, las mismas matemáticas que la desintegración radiactiva y el enfriamiento de la habitación al comienzo del curso.`,
            },
          ],
          recap: [
            "El realimentación negativo se opone al cambio y mantiene los sistemas cerca de un punto de ajuste.",
            "La ganancia del bucle por encima de 1 hace que las señales crezcan: aullidos y fugas.",
            "El realimentación positivo amplifica, a veces de forma útil, pero necesita límites.",
          ],
        },
      ],
    },
  ],
};
