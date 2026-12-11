import { fix, sig } from '../lib/svg.js';

const r = String.raw;
const f2 = (v) => (Math.round(v * 100) / 100).toString();

const PREFIXES = {
  '-9': ['nano', 'n', "1 nm: aproximadamente la mitad del ancho de una molécula de ADN"],
  '-6': ["micrófono", 'µ', "1 µm: aproximadamente el tamaño de una pequeña bacteria"],
  '-3': ["mili", 'm', "1 mm: el grosor de una tarjeta de crédito (aproximadamente)"],
  0: ['', '', "1 m: aproximadamente una zancada larga"],
  3: ["kilos", 'k', "1 km: una caminata de 12 minutos"],
  6: ['mega', 'M', "1 mm = 1.000 km: aproximadamente la longitud de Gran Bretaña"],
  9: ['giga', 'G', "1 Gm = 1 millón de kilómetros: aproximadamente 2,6 × la distancia a la Luna"],
};

export default {
  id: 'units',
  subject: 'physics',
  title: "Unidades y cambios de escala",
  level: "Básico",
  cover: 'units',
  tagline: "Unidades SI, conversiones, dimensiones, temperatura, escalado y medición honesta.",
  description: r`Cada medida es un número **y** una unidad. Aprenda el sistema SI y sus prefijos, convierta unidades sin errores, verifique fórmulas usando solo dimensiones, convierta entre escalas de temperatura, descubra por qué los gigantes no pueden existir y vea cómo los científicos informan mediciones honestamente con cifras significativas e incertidumbres.`,
  prereq: "Potencias y raíces",
  chapters: [
    {
      title: "Unidades",
      summary: "Números con significado.",
      lessons: [
        {
          id: 'si',
          title: "El sistema SI",
          summary: "Unidades base y prefijos",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Siete unidades básicas",
              body: r`La ciencia utiliza el **Sistema Internacional de Unidades (SI)**. Cada unidad se construye a partir de siete unidades básicas:

| Cantidad | Unidad | Símbolo |
|---|---|---|
| longitud | metro | m |
| masa | kilogramo | kg |
| tiempo | segundo | s |
| corriente eléctrica | amperio | A |
| temperatura | kelvin | K |
| cantidad de sustancia | mol | mol |
| intensidad luminosa | candela | cd |

Desde 2019, los siete se definen fijando valores exactos de las constantes de la naturaleza. El metro, por ejemplo, es la distancia que recorre la luz en $\tfrac{1}{299\,792\,458}$ de segundo. Otras unidades son combinaciones: un newton es $\text{kg·m/s}^2$ y un julio es $\text{N·m}$.`,
            },
            {
              type: 'mcq',
              title: "Una costosa confusión",
              prompt: r`En 1999, el Mars Climate Orbiter de la NASA voló demasiado cerca de Marte y se perdió. ¿Qué lo causó?`,
              choices: [
                { t: "El software de un equipo utilizó unidades habituales de EE. UU. y otro equipo esperaba métricas.", ok: true },
                { t: "Un impacto de meteorito", why: "Nada lo golpeó. La causa fue un error de contabilidad en la Tierra." },
                { t: "El motor se quedó sin combustible.", why: "El motor funcionó según lo ordenado. Los propios comandos se basaban en números equivocados." },
              ],
              explain: r`Una pieza de software terrestre informó del impulso del propulsor en **libras-segundos**, mientras que el software de navegación esperaba **newton-segundos**: un factor de aproximadamente 4,45. Los pequeños errores se acumularon a lo largo de meses y la sonda llegó a la atmósfera. Un número sin una unidad clara es un accidente a punto de suceder.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Prefijos",
              body: r`Cada prefijo representa una potencia de diez. En esta escala los saltos son de mil en mil. También existen saltos más pequeños, como centi (una centésima) y deci (una décima). Deslízate a lo largo de la escala.`,
              widget: {
                kind: 'graph', xmin: -10.5, xmax: 10.5, ymin: -1.4, ymax: 1.4, grid: false, axes: false, height: 200,
                params: { e: { min: -9, max: 9, step: 3, value: 0, label: "poder de diez", color: 'violet', format: (v) => `10${String(v).replace(/./g, (c) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)])}` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(-10), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 })];
                  for (let e = -9; e <= 9; e += 3) {
                    const [name, sym] = PREFIXES[e];
                    const on = e === p.e;
                    els.push(s('line', { x1: plot.X(e), x2: plot.X(e), y1: plot.Y(0.25), y2: plot.Y(-0.25), stroke: 'var(--ink)', 'stroke-width': 3 }));
                    els.push(s('text', { x: plot.X(e), y: plot.Y(-0.75), 'text-anchor': 'middle', class: 'lbl', text: e === 0 ? 'm' : `${sym}m` }));
                    els.push(s('text', { x: plot.X(e), y: plot.Y(0.6), 'text-anchor': 'middle', class: 'lbl', opacity: on ? 1 : 0.55, text: name || "(ninguno)" }));
                    if (on) els.push(s('circle', { cx: plot.X(e), cy: plot.Y(0), r: 11, class: 'fl-violet', stroke: 'var(--card)', 'stroke-width': 3 }));
                  }
                  return els;
                },
                readout: (p) => r`$10^{${p.e}}$ m. ${PREFIXES[p.e][2]}`,
              },
              after: r`Cada paso en la escala es un factor de 1.000. Aprenda esto y podrá leer cualquier medida, desde un virus hasta un sistema solar.`,
            },
            {
              type: 'numeric',
              title: "Leer un prefijo",
              prompt: r`El reloj de un chip de computadora funciona a 3 GHz (gigahercios). ¿Cuántos ticks son por segundo?`,
              answer: 3e9,
              tol: 1,
              wrong: [{ v: 3e6, why: "Mega es un millón. Giga son mil millones." }, { v: 3000, why: "Un kilo es mil. Giga son mil millones." }],
              explain: r`Giga significa $10^9$, por lo que 3 GHz es $3 \times 10^9$: tres **mil millones** de ticks por segundo. (Puede escribir números grandes como 3000000000, 3e9 o 3×10^9).`,
            },
            {
              type: 'numeric',
              title: "Pequeñas masas",
              prompt: r`Una tableta de paracetamol contiene 500 mg del fármaco. ¿Qué es eso en kilogramos?`,
              unit: 'kg',
              answer: 5e-4,
              relTol: 0.001,
              wrong: [{ v: 0.5, why: "500 mg son 0,5 g. Un kilogramo es otras 1000 veces más grande." }, { v: 5e-3, relTol: 0.001, why: "Consulta las potencias: 500 mg = 0,5 g = 0,0005 kg." }],
              explain: r`$500\ \text{mg} = 500 \times 10^{-3}\ \text{g} = 0.5\ \text{g} = 5 \times 10^{-4}\ \text{kg}$. El kilogramo es la única unidad básica con un prefijo incorporado en su nombre, una peculiaridad histórica.`,
            },
            {
              type: 'mcq',
              title: "Unidades de construcción",
              prompt: r`Un vatio es un julio por segundo y un julio es un newton-metro. ¿Qué combinación de unidades base es un vatio?`,
              cols: 2,
              choices: [
                { t: r`$\text{kg·m}^2/\text{s}^3$`, ok: true },
                { t: r`$\text{kg·m/s}^2$`, why: "Eso es un newton. Multiplica por metros (para un julio), luego divide por segundos." },
                { t: r`$\text{kg·m}^2/\text{s}^2$`, why: "Eso es un julio. Un vatio es un julio por segundo." },
                { t: r`$\text{kg/s}$`, why: r`Constrúyalo: $\text{N} = \text{kg·m/s}^2$, $\text{J} = \text{N·m}$, $\text{W} = \text{J/s}$.` },
              ],
              explain: r`$\text{N} = \text{kg·m/s}^2$, entonces $\text{J} = \text{kg·m}^2/\text{s}^2$ y $\text{W} = \text{J/s} = \text{kg·m}^2/\text{s}^3$. Cada unidad SI se descompone en unidades básicas como esta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pequeños tiempos",
              prompt: r`La luz viaja unos 30 cm en un nanosegundo. ¿Cuántos nanosegundos se necesitan para cruzar una habitación de 6 m?`,
              unit: 'ns',
              answer: 20,
              wrong: [{ v: 0.2, why: r`6 m son 600 cm y $600 / 30 = 20$.` }, { v: 2, why: r`Convierta con cuidado: 6 m = 600 cm, no 60 cm.` }],
              explain: r`6 m = 600 cm, y $600 \div 30 = 20$ ns. La luz se mueve alrededor de un pie por nanosegundo, razón por la cual los diseñadores de chips se preocupan por la longitud de los cables.`,
            },
          ],
          recap: [
            "El SI tiene siete unidades básicas: m, kg, s, A, K, mol, cd.",
            "Cualquier otra unidad es una combinación de ellas, como N = kg·m/s².",
            "Prefijos: n (10⁻⁹), µ (10⁻⁶), m (10⁻³), k (10³), M (10⁶), G (10⁹).",
          ],
        },
        {
          id: 'conversions',
          title: "Conversión de unidades",
          summary: "Multiplicando por uno",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Multiplicar por uno",
              body: r`Desde $1\ \text{km} = 1000\ \text{m}$, la fracción $\dfrac{1000\ \text{m}}{1\ \text{km}}$ es exactamente igual a **1**. Multiplicar por él cambia las unidades, no la cantidad. Trate las unidades como álgebra y cancélelas:
$$72\ \frac{\text{km}}{\text{h}} \times \frac{1000\ \text{m}}{1\ \text{km}} \times \frac{1\ \text{h}}{3600\ \text{s}} = 20\ \frac{\text{m}}{\text{s}}$$
Organice cada factor de modo que la unidad que **no** desea se cancele.`,
            },
            {
              type: 'numeric',
              title: "Velocidad de la carretera",
              prompt: r`Convertir 108 km/h a m/s.`,
              unit: 'm/s',
              answer: 30,
              wrong: [{ v: 388800, why: r`Multiplicaste por 3600 en lugar de dividir. 1 hora son 3600 segundos, por lo que por hora → por segundo significa dividir.` }, { v: 1.8, why: r`$108 / 60 = 1.8$ son kilómetros por minuto. Convierta km a m también.` }],
              explain: r`$108 \times \dfrac{1000}{3600} = 108 \div 3.6 = 30$ m/s. Atajo: km/h ÷ 3,6 = m/s.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dos velocímetros",
              prompt: r`Un guepardo puede correr a unos 25 m/s. Ajusta el velocímetro del coche (en km/h) a la misma velocidad.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 130, ymin: -1, ymax: 1.4, grid: false, axes: false, height: 160,
                params: { v: { min: 0, max: 130, step: 1, value: 50, label: "velocidad", color: 'coral', format: (v) => `${v} kilómetros por hora` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(0), x2: plot.X(130), y1: plot.Y(0.6), y2: plot.Y(0.6), stroke: 'var(--ink)', 'stroke-width': 2.5 }), s('line', { x1: plot.X(0), x2: plot.X(130), y1: plot.Y(-0.2), y2: plot.Y(-0.2), stroke: 'var(--ink)', 'stroke-width': 2.5 })];
                  for (let k = 0; k <= 130; k += 10) {
                    els.push(s('line', { x1: plot.X(k), x2: plot.X(k), y1: plot.Y(0.6), y2: plot.Y(0.75), stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                    if (k % 20 === 0) els.push(s('text', { x: plot.X(k), y: plot.Y(0.85), class: 'tick', 'text-anchor': 'middle', text: String(k) }));
                  }
                  for (let m = 0; m <= 36; m += 5) {
                    els.push(s('line', { x1: plot.X(m * 3.6), x2: plot.X(m * 3.6), y1: plot.Y(-0.2), y2: plot.Y(-0.35), stroke: 'var(--ink)', 'stroke-width': 1.5 }));
                    els.push(s('text', { x: plot.X(m * 3.6), y: plot.Y(-0.62), class: 'tick', 'text-anchor': 'middle', text: String(m) }));
                  }
                  els.push(s('text', { x: plot.X(131), y: plot.Y(0.62), class: 'tick', text: "km/h" }), s('text', { x: plot.X(131), y: plot.Y(-0.18), class: 'tick', text: 'm/s' }));
                  els.push(s('line', { x1: plot.X(p.v), x2: plot.X(p.v), y1: plot.Y(1.1), y2: plot.Y(-0.5), stroke: 'var(--coral)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => r`$${p.v}\ \text{km/h} = \dfrac{${p.v} \times 1000\ \text{m}}{3600\ \text{s}} = ${(p.v / 3.6).toFixed(2)}\ \text{m/s}$`,
                goal: (p) => p.v === 90,
                hint: "Pasando de m/s a km/h, multiplica por 3,6.",
                solution: { v: 90 },
              },
              explain: r`$25 \times 3.6 = 90$ km/h, velocidad en autopista, alcanzada desde parado en unos tres segundos. Las dos escalas son simplemente la misma línea etiquetada en diferentes unidades.`,
            },
            {
              type: 'numeric',
              title: "Segundos en un día",
              prompt: r`¿Cuántos segundos hay en un día?`,
              unit: 's',
              answer: 86400,
              wrong: [{ v: 1440, why: "Esa es la cantidad de minutos. Multiplica por 60 nuevamente." }, { v: 3600, why: "Eso es una hora." }],
              explain: r`$24 \times 60 \times 60 = 86{,}400$ s. Un año es aproximadamente $3.16 \times 10^7$, un número útil para recordar: aproximadamente $\pi \times 10^7$.`,
            },
            {
              type: 'mcq',
              title: "Unidades al cuadrado",
              prompt: r`¿Cuántos centímetros cuadrados hay en un metro cuadrado?`,
              cols: 2,
              choices: [
                { t: '10,000', ok: true },
                { t: '100', why: r`Eso es por longitud: $1\ \text{m} = 100\ \text{cm}$. Un área mide 100 cm **por** 100 cm.` },
                { t: '1,000', why: "Eso es cuántos litros hay en un metro cúbico. Para el área, eleva al cuadrado el factor 100." },
                { t: '1,000,000', why: r`Eso son centímetros cúbicos en un metro cúbico: $100^3$.` },
              ],
              explain: r`Un cuadrado de 1 m × 1 m mide 100 cm × 100 cm $= 10{,}000\ \text{cm}^2$. Cuando la unidad se eleva al cuadrado, **eleva al cuadrado** el factor de conversión también. Para el volumen, cúbralo: $1\ \text{m}^3 = 10^6\ \text{cm}^3 = 1000$ litros.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Llenar una piscina",
              prompt: r`Una piscina tiene 10 m de largo, 5 m de ancho y 2 m de profundidad. Una manguera suministra 20 litros por minuto. ¿Cuántas **horas** se necesitan para llenarlo? (1 m³ = 1000 L.)`,
              unit: 'h',
              answer: 83.33,
              tol: 0.1,
              wrong: [{ v: 5000, why: "Ese es el tiempo en minutos. Dividir por 60." }, { v: 0.083, tol: 0.002, why: r`La piscina tiene capacidad para $100\ \text{m}^3 = 100{,}000$ L, no para 100 L.` }],
              explain: r`Volumen $= 10 \times 5 \times 2 = 100\ \text{m}^3 = 100{,}000$ L. Tiempo $= 100{,}000 \div 20 = 5000$ min $= 5000 \div 60 \approx 83.3$ horas, unos tres días y medio.`,
            },
          ],
          recap: [
            "Convertir significa multiplicar por fracciones iguales a 1.",
            "Organice los factores de modo que las unidades no deseadas se cancelen.",
            "Unidades al cuadrado: eleva al cuadrado el factor. Unidades al cubo: al cubo.",
          ],
        },
        {
          id: 'dimensions',
          title: "Análisis dimensional",
          summary: "Comprobando la física solo con unidades.",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Dimensiones",
              body: r`Cada cantidad física se construye a partir de **dimensiones**: longitud $[L]$, masa $[M]$, tiempo $[T]$, etc. La velocidad es $[L][T]^{-1}$. La fuerza ($F = ma$) es $[M][L][T]^{-2}$.

::: key
**Regla:** ambos lados de una ecuación y cada término sumado deben tener las **mismas dimensiones**. No puedes agregar una duración a un tiempo.
:::`,
            },
            {
              type: 'mcq',
              title: "Encuentra la fórmula imposible",
              prompt: r`Un estudiante escribe una fórmula para la distancia $d$ que recorre un objeto que cae en el tiempo $t$. ¿Cuál **debe** estar equivocado? ($g$ es una aceleración, en m/s².)`,
              choices: [
                { t: r`$d = g t$`, ok: true },
                { t: r`$d = \tfrac12 g t^2$`, why: r`Unidades: $\frac{\text{m}}{\text{s}^2} \times \text{s}^2 = \text{m}$ ✓. Esta es la fórmula correcta.` },
                { t: r`$d = 5 g t^2$`, why: r`Las unidades funcionan ($\text{m}$), por lo que el análisis dimensional no lo puede descartar. El número 5 está mal, pero las unidades no pueden captarlo.` },
              ],
              explain: r`$g t$ tiene unidades $\frac{\text{m}}{\text{s}^2} \times \text{s} = \frac{\text{m}}{\text{s}}$: una **velocidad**, no una distancia. Tenga en cuenta lo que el análisis dimensional no puede detectar: números puros como $\tfrac12$ o 5.`,
            },
            {
              type: 'explain',
              title: "Derivando una fórmula",
              body: r`El análisis dimensional puede incluso **predecir** fórmulas. ¿De qué podría depender el período $T$ de un péndulo? Su longitud $L$ $[L]$, la masa de la masa $m$ $[M]$ y su gravedad $g$ $[L][T]^{-2}$.

Prueba $T = L^a\, m^b\, g^c$. Dimensiones coincidentes:
- Masa: nada más tiene $[M]$, entonces $b = 0$. **¡La masa no puede importar!**
- Hora: $[T]^1 = [T]^{-2c}$, entonces $c = -\tfrac12$.
- Longitud: $0 = a + c$, entonces $a = \tfrac12$.

Entonces $T \propto \sqrt{L/g}$. La fórmula completa es $T = 2\pi\sqrt{L/g}$: sólo el $2\pi$ necesitaba física real.`,
            },
            {
              type: 'numeric',
              title: "Dimensiones de la energía",
              prompt: r`La energía cinética es $\tfrac12 mv^2$. Sus dimensiones son $[M][L]^a[T]^b$. ¿Qué es $b$?`,
              lhs: r`$b =$`,
              answer: -2,
              wrong: [{ v: 2, why: r`$v^2$ tiene dimensiones $[L]^2[T]^{-2}$: el tiempo aparece con una potencia negativa.` }, { v: -1, why: r`La velocidad es $[L][T]^{-1}$ y está **al cuadrado**.` }],
              explain: r`$mv^2$: $[M] \times ([L][T]^{-1})^2 = [M][L]^2[T]^{-2}$, entonces $b = -2$ (y $a = 2$). Cualquier fórmula de energía, como $mgh$ o $\tfrac12 kx^2$, debe tener las mismas dimensiones.`,
            },
            {
              type: 'mcq',
              title: "Qué unidades no pueden decirte",
              prompt: r`Una fórmula pasa la verificación de dimensiones. ¿Qué prueba eso?`,
              choices: [
                { t: "Sólo que podría ser cierto: números como 2π y la elección entre términos similares no están verificados", ok: true },
                { t: "que es correcto", why: r`$d = 5gt^2$ pasa la verificación pero está equivocado. El análisis dimensional sólo puede descartar fórmulas.` },
                { t: "Nada en absoluto", why: "Esto demuestra algo útil: una fórmula fallida es definitivamente incorrecta. Uno que pasa es simplemente posible." },
              ],
              explain: r`El análisis dimensional es una comprobación **necesaria**, no suficiente. Es una forma rápida de detectar errores (como un cuadrado faltante) en cálculos largos, razón por la cual los físicos verifican las unidades en cada línea.`,
            },
            {
              type: 'interactive',
              title: "Encuentra la fórmula del péndulo",
              body: r`El periodo de un péndulo $T$ podría depender de su longitud $L$ (metros) y de $g$ (m/s²). Prueba $T = L^a g^b$. Elige las potencias para que el resultado tenga unidades de **segundos**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 60,
                params: { a: { min: -1, max: 1, step: 0.5, value: 1, label: "poder de l", color: 'blue', format: (v) => v.toFixed(1) }, b: { min: -1, max: 1, step: 0.5, value: 1, label: "poder de g", color: 'coral', format: (v) => v.toFixed(1) } },
                readout: (p) => { const m = p.a + p.b, sec = -2 * p.b, part = (u, k) => (Math.abs(k) < 1e-9 ? '' : `\\mathrm{${u}}^{${fix(k, 1)}}`); const units = `${part('m', m)}\\,${part('s', sec)}`.trim() || '1'; return `$L^{${fix(p.a, 1)}} g^{${fix(p.b, 1)}}$ tiene unidades $${units}$ ` + (Math.abs(m) < 1e-9 && Math.abs(sec - 1) < 1e-9 ? "✓ segundos!" : ''); },
                goal: (p) => Math.abs(p.a - 0.5) < 1e-9 && Math.abs(p.b + 0.5) < 1e-9,
                hint: r`$L^a g^b$ tiene unidades $\text{m}^{a+b}\,\text{s}^{-2b}$. Necesitas $a + b = 0$ y $-2b = 1$.`,
                solution: { a: 0.5, b: -0.5 },
              },
              explain: r`$a = \frac12$, $b = -\frac12$: $T \propto \sqrt{L/g}$. El análisis dimensional por sí solo da la forma de la respuesta; un cálculo completo proporciona el número que falta, $2\pi$. La masa de la pesa no puede aparecer: ninguna otra cantidad podría anular sus kilogramos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ondas en una cuerda",
              prompt: r`La velocidad $v$ de una onda en una cuerda depende de la tensión $F$ (en N = kg·m/s²) y de la masa por unidad de longitud $\mu$ (en kg/m). ¿Qué fórmula tiene las dimensiones correctas?`,
              cols: 2,
              choices: [
                { t: r`$v = \sqrt{F/\mu}$`, ok: true },
                { t: r`$v = F/\mu$`, why: r`$\frac{\text{kg·m/s}^2}{\text{kg/m}} = \frac{\text{m}^2}{\text{s}^2}$. Esa es una velocidad **al cuadrado**.` },
                { t: r`$v = \sqrt{F\mu}$`, why: r`$F\mu$ tiene unidades $\text{kg}^2/\text{s}^2$, por lo que su raíz no es una velocidad.` },
                { t: r`$v = \mu/F$`, why: r`Eso tiene unidades $\text{s}^2/\text{m}^2$: uno sobre una velocidad al cuadrado.` },
              ],
              explain: r`$\dfrac{F}{\mu}$ tiene unidades $\dfrac{\text{kg·m/s}^2}{\text{kg/m}} = \dfrac{\text{m}^2}{\text{s}^2}$, por lo que $\sqrt{F/\mu}$ está en m/s ✓. Apriete la cuerda de una guitarra y sus ondas viajarán más rápido, dando una nota más alta.`,
            },
          ],
          recap: [
            "Ambos lados de una ecuación deben tener las mismas dimensiones.",
            "Las unidades pueden exponer fórmulas incorrectas, pero no factores numéricos incorrectos.",
            "La coincidencia de dimensiones puede predecir cómo una cantidad depende de otras.",
          ],
        },
        {
          id: 'temperature',
          title: "Escalas de temperatura",
          summary: "Celsius, Fahrenheit y Kelvin",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Tres escalas",
              body: r`Las escalas de temperatura están definidas por puntos de referencia:

- **Celsius**: el agua se congela a 0 °C y hierve a 100 °C (al nivel del mar).
- **Fahrenheit**: el agua se congela a 32 °F y hierve a 212 °F, por lo que 180 grados Fahrenheit abarcan lo que hacen 100 grados Celsius.
- **Kelvin**: la escala SI. Utiliza pasos del tamaño de Celsius pero comienza en el **cero absoluto**, la temperatura más fría posible: $0\ \text{K} = -273.15$ °C.

Conversión: $F = \tfrac95 C + 32$ y $K = C + 273.15$.`,
            },
            {
              type: 'numeric',
              title: "Temperatura corporal",
              prompt: r`La temperatura corporal normal es de unos 37 °C. ¿Qué es eso en °F? (1 decimal).`,
              unit: '°F',
              answer: 98.6,
              tol: 0.06,
              wrong: [{ v: 66.6, tol: 0.06, why: r`No olvides agregar 32: $\tfrac95 \times 37 + 32$.` }, { v: 34.6, tol: 0.1, why: "Primero multiplica por 9/5 y luego suma 32." }],
              explain: r`$\tfrac95 \times 37 + 32 = 66.6 + 32 = 98.6$ °F.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Donde las escalas están de acuerdo",
              prompt: r`La línea violeta convierte Celsius a Fahrenheit; la línea discontinua es donde ambos números son iguales. Arrastra a lo largo de la línea violeta para encontrar la temperatura en la que °C y °F son iguales.`,
              widget: {
                kind: 'graph', xmin: -60, xmax: 50, ymin: -80, ymax: 130, grid: 10, gridY: 20, height: 300, padL: 48, axes: { xlabel: '°C', ylabel: '°F', xAt: -60, yAt: -80 },
                params: { c: { min: -60, max: 50, step: 1, value: 20, slider: false } },
                curves: [{ f: (c) => 1.8 * c + 32, color: 'violet', width: 3 }, { f: (c) => c, color: 'ink', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.c, y: (p) => 1.8 * p.c + 32, drag: { x: 'c' }, color: 'coral' }],
                readout: (p) => r`$${p.c}$ °C $= ${(1.8 * p.c + 32).toFixed(1)}$ °F`,
                goal: (p) => p.c === -40,
                hint: r`Resuelve $\tfrac95 C + 32 = C$.`,
                solution: { c: -40 },
              },
              explain: r`$\tfrac95 C + 32 = C$ da $\tfrac45 C = -32$, por lo que $C = -40$: $-40$ °C es exactamente $-40$ °F. Si alguien cita "menos cuarenta", no es necesario preguntar qué escala.`,
            },
            {
              type: 'mcq',
              title: "¿Dos veces más caliente?",
              prompt: r`¿Un día con 20 °C es el doble de caluroso que un día con 10 °C?`,
              choices: [
                { t: "No: en Kelvin hace 293 K frente a 283 K, sólo alrededor de un 3,5% más caliente.", ok: true },
                { t: "Sí: 20 es el doble de 10", why: "El cero de la escala Celsius es arbitrario (agua helada). Las proporciones sólo tienen sentido en una escala absoluta." },
                { t: "Depende de la humedad", why: "La humedad cambia la sensación de calor, pero la cuestión de la física tiene que ver con las proporciones de temperatura." },
              ],
              explain: r`Las proporciones de temperaturas sólo significan algo en la escala **kelvin**, que comienza en el cero verdadero: la energía promedio de las moléculas es proporcional a la temperatura kelvin. Es por eso que las leyes de los gases y las fórmulas físicas siempre usan kelvin.`,
            },
            {
              type: 'numeric',
              title: "Temperatura ambiente en kelvin",
              prompt: r`¿Cuánto son 20 °C en kelvin? (2 decimales.)`,
              unit: 'K',
              answer: 293.15,
              tol: 0.006,
              wrong: [{ v: -253.15, tol: 0.01, why: "Suma 273,15 a la temperatura Celsius, no restes." }],
              explain: r`$20 + 273.15 = 293.15$ K. Nota: decimos "kelvin", no "grados kelvin", y el símbolo es K sin signo de grado.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un cambio de temperatura",
              prompt: r`La temperatura aumenta 10 grados centígrados. ¿En cuántos grados Fahrenheit aumentó?`,
              unit: 'F°',
              answer: 18,
              wrong: [{ v: 50, why: "Eso convierte la temperatura en 10 °C. Un **cambio** no incluye el desplazamiento de +32." }],
              explain: r`Los cambios sólo utilizan el factor de escala: $10 \times \tfrac95 = 18$ F°. El $+32$ desplaza el punto cero, que se cancela cuando se restan dos temperaturas. Asimismo, un cambio de 10 °C es un cambio de exactamente 10 K.`,
            },
          ],
          recap: [
            r`$F = \tfrac95 C + 32$; $K = C + 273.15$; −40 °C = −40 °F.`,
            "Para decir que una temperatura absoluta es el doble de otra, compara sus valores en kelvin. El cero de esa escala es el cero absoluto.",
            "Los cambios de temperatura utilizan sólo el factor de escala, no la compensación.",
          ],
        },
      ],
    },
    {
      title: "Escalado y medición",
      summary: "El tamaño importa y también la precisión.",
      lessons: [
        {
          id: 'square-cube',
          title: "La ley del cuadrado-cubo",
          summary: "Por qué los gigantes no pueden existir",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Las áreas van por detrás de los volúmenes",
              body: r`Escala cualquier forma en un factor $k$. Cada área crece como $\blue{k^2}$, pero cada volumen, y por tanto el **peso**, crece como $\coral{k^3}$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5.2, ymin: 0, ymax: 64, grid: 1, gridY: 8, height: 340, axes: { xlabel: "factor de escala k", ylabel: '×' },
                params: { k: { min: 1, max: 4, step: 0.5, value: 2, label: '$k$', color: 'violet', format: (v) => `${fix(v, 1)}×` } },
                curves: [{ f: (x) => x * x, color: 'blue' }, { f: (x) => x ** 3, color: 'coral' }],
                points: [{ x: (p) => p.k, y: (p) => p.k * p.k, color: 'blue' }, { x: (p) => p.k, y: (p) => p.k ** 3, color: 'coral' }],
                readout: (p) => r`$k = ${fix(p.k, 1)}$: área $\blue{\times ${fix(p.k ** 2, 2)}}$, peso $\coral{\times ${fix(p.k ** 3, 2)}}$, peso por unidad de área $\times ${fix(p.k, 1)}$`,
              },
              after: r`La resistencia de un hueso o de una viga depende de su **área de sección transversal** ($k^2$), pero la carga que soporta es el peso ($k^3$). Entonces el estrés crece como $k^3 / k^2 = k$. Si amplías algo, se vuelve relativamente **más débil**.`,
            },
            {
              type: 'numeric',
              title: "Duplicar el cubo",
              prompt: r`Los lados de un cubo se duplican. ¿En qué factor crece su **volumen**?`,
              unit: '×',
              answer: 8,
              wrong: [{ v: 2, why: "Cada una de las tres dimensiones se duplica." }, { v: 4, why: r`Ese es el factor para el **área** de cada cara ($2^2$). El volumen tiene tres dimensiones: $2^3$.` }],
              explain: r`$2 \times 2 \times 2 = 8$. El área de cada cara crece $2^2 = 4$.`,
            },
            {
              type: 'numeric',
              title: "Un verdadero gigante",
              prompt: r`Un gigante tiene la misma forma que una persona pero 10 veces más alto. En comparación con una persona, ¿cuántas veces mayor es la tensión (peso por unidad de área) sobre los huesos de sus piernas?`,
              unit: '×',
              answer: 10,
              wrong: [{ v: 1000, why: r`Ese es el peso. El área ósea también crece, en $10^2 = 100$.` }, { v: 100, why: r`Esa es la sección transversal del hueso. Estrés = peso ÷ área = $1000 / 100$.` }, { v: 1, why: "El peso crece más rápido que la superficie ósea, por lo que el estrés no es el mismo." }],
              explain: r`El peso crece en $10^3 = 1000$ y la sección transversal del hueso en $10^2 = 100$, por lo que la tensión crece en **10×**. Los huesos de las piernas humanas no pueden soportar eso: el gigante se rompería el fémur al dar un paso. Los animales realmente grandes, como los elefantes, tienen proporcionalmente patas mucho más gruesas.`,
            },
            { /*anim:units*/
              type: 'explain',
              kicker: "Explora",
              title: "Los huesos de Galileo",
              body: r`En 1638 Galileo dibujó dos huesos: uno pequeño y otro de un animal tres veces más grande, que debía ser mucho más grueso. Aquí un animal crece del tamaño de un ratón al tamaño de un elefante. Siempre **dibujado en el mismo tamaño**, para que puedas comparar su forma. Sus patas mantienen igual la tensión en el hueso.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 6.6, ymin: -0.4, ymax: 3.9, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 0.5, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = 30 ** ((1 - Math.cos(p.t)) / 2), w = 0.32 * Math.sqrt(k);
                  const R = (x0, y0, x1, y1, o) => s('rect', { x: plot.X(x0), y: plot.Y(y1), width: plot.X(x1) - plot.X(x0), height: plot.Y(y0) - plot.Y(y1), rx: 4, ...o });
                  const els = [s('line', { x1: plot.X(-0.5), x2: plot.X(6.5), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.6 })];
                  // body and head
                  els.push(R(0.6, 1.6, 4.6, 2.9, { class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(5.25), cy: plot.Y(3.05), r: plot.X(0.62) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }));
                  // legs: thickness grows like the square root of the size, so stress stays fixed
                  for (const cx of [1.25, 3.95]) {
                    els.splice(1, 0, R(cx - w / 2, 0, cx + w / 2, 1.7, { class: 'fl-coral', opacity: 0.85 }));
                    els.push(R(cx - 0.16, 0, cx + 0.16, 1.58, { fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  }
                  els.push(s('text', { x: plot.X(3), y: plot.Y(3.45), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: `tamaño real ×${fix(k, 1)}` }));
                  return els;
                },
                readout: (p) => { const k = 30 ** ((1 - Math.cos(p.t)) / 2); return r`tamaño $\times$${fix(k, 1)}: peso $\times$${sig(k ** 3, 3, true)}, por lo que cada pata necesita ${sig(k ** 3, 3, true)}× la sección transversal y debe tener **${fix(Math.sqrt(k), 2)}×** el mismo grosor que su longitud`; },
              },
              after: r`Escala un animal en $k$ y su peso crece en $k^3$. Para mantener la misma tensión, la sección transversal de cada hueso también debe crecer $k^3$, por lo que su grosor crece $k^{3/2}$, más rápido que su longitud $k$. En relación con su longitud, el hueso se vuelve $\sqrt{k}$ veces más robusto. Los contornos discontinuos muestran las proporciones del ratón: un elefante con la constitución de un ratón se rompería las patas. Los animales reales también hacen un poco de trampa al pararse sobre patas más rectas, pero la tendencia del ratón larguirucho al elefante con patas de columna es exactamente la de Galileo.`,
            },
            {
              type: 'mcq',
              title: "Pequeño y frío",
              prompt: r`Los animales pierden calor a través de la piel (área) y generan calor en todo el cuerpo (volumen). ¿Cuál de estos animales debe comer más alimento **para su peso corporal**?`,
              cols: 3,
              choices: [
                { t: "una musaraña", ok: true },
                { t: "un humano", why: "Los animales más pequeños tienen más piel por kilogramo, por lo que pierden calor más rápido para su tamaño." },
                { t: "un elefante", why: "Los elefantes tienen la menor cantidad de piel por kilogramo, por lo que su problema es deshacerse del calor (de ahí las enormes orejas)." },
              ],
              explain: r`El área de superficie por unidad de volumen escala como $k^2/k^3 = 1/k$, por lo que los animales pequeños tienen mucha más piel por kilogramo. Una musaraña pierde calor tan rápido que debe consumir aproximadamente su propio peso corporal en alimentos todos los días. Los elefantes tienen el problema opuesto y utilizan sus grandes orejas como radiadores.`,
            },
            {
              type: 'numeric',
              title: "Superficie por volumen",
              prompt: r`Un cubo tiene lado $s$: área de superficie $6s^2$, volumen $s^3$, por lo que superficie ÷ volumen $= \frac{6}{s}$. Para un terrón de azúcar de 1 cm, son 6 por cm. Si el cubo se muele en cubos de 0,01 cm de lado, ¿cuál es la nueva relación superficie ÷ volumen (por cm)?`,
              unit: "por cm",
              answer: 600,
              wrong: [{ v: 6, why: "La relación es 6/s: las piezas más pequeñas tienen más superficie para su volumen." }, { v: 60, why: r`$\frac{6}{0.01} = 600$.` }],
              explain: r`$\frac{6}{0.01} = 600$: cien veces más superficie para el mismo azúcar. Por eso el azúcar en polvo se disuelve mucho más rápido que los cubos y el polvo de harina puede explotar mientras que un saco de harina apenas se quema.`,
            },
            {
              type: 'mcq',
              title: "Ratones cayendo",
              prompt: r`El biólogo J. B. S. Haldane escribió que un ratón que se deja caer en el profundo pozo de una mina puede alejarse, mientras que un caballo moriría. ¿Por qué?`,
              choices: [
                { t: "La resistencia del aire depende del área (k²) pero el peso del volumen (k³), por lo que los animales pequeños caen lentamente", ok: true },
                { t: "Los ratones están hechos de un material más resistente.", why: "No es el material. Las cosas pequeñas tienen mucha más resistencia al aire por unidad de peso." },
                { t: "La gravedad atrae menos a los animales pequeños", why: "La gravedad le da a todo la misma aceleración. Lo que cambia es la relación resistencia-peso." },
              ],
              explain: r`Arrastra básculas con área ($k^2$), peso con volumen ($k^3$), así que arrastre básculas por unidad de peso como $1/k$. Un ratón alcanza una suave velocidad terminal; un caballo no frena lo suficiente. Los insectos pueden caer ilesos desde cualquier altura.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Barco modelo",
              prompt: r`Un modelo de barco a escala 1:100 tiene una masa de 5 kg. Suponiendo que esté hecho de los mismos materiales, ¿cuál es aproximadamente la masa real del barco, en toneladas? (1 tonelada = 1000 kg)`,
              unit: 't',
              answer: 5000,
              wrong: [{ v: 0.5, why: "La masa escala con el volumen: multiplica por 100³, no por 100." }, { v: 50, why: r`Eso es $\times 100^2$, un factor de área. Escalas de masa como volumen: $100^3 = 10^6$.` }],
              explain: r`Escalas de masa como volumen: $100^3 = 1{,}000{,}000$. Entonces $5\ \text{kg} \times 10^6 = 5 \times 10^6\ \text{kg} = 5000$ toneladas.`,
            },
          ],
          recap: [
            r`Escalar longitudes por $k$: áreas escalar por $k^2$, volúmenes y masas por $k^3$.`,
            r`El estrés (peso por área) crece como $k$, por lo que las cosas grandes son relativamente más débiles.`,
            r`La relación superficie-volumen escala como $1/k$, por lo que los animales pequeños pierden calor rápidamente.`,
          ],
        },
        {
          id: 'sigfigs',
          title: "Cifras significativas",
          summary: "No reclames más de lo que sabes",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Dígitos que significan algo",
              body: r`Una calculadora informa felizmente $8.0\ \text{m} \div 3.0\ \text{s} = 2.6666667$ m/s, pero las entradas solo se conocían con 2 dígitos. Los dígitos adicionales son ficción.

**Cifras significativas** son los dígitos que contienen información real:
- Los dígitos distintos de cero siempre cuentan: $4.56$ tiene 3.
- Los ceros entre ellos cuentan: $4.06$ tiene 3.
- Los ceros a la izquierda no cuentan (solo colocan el punto decimal): $0.0045$ tiene 2.
- Los ceros finales después de un punto decimal cuentan: $4.50$ tiene 3, afirmando que tiene una precisión de centésimas.`,
            },
            {
              type: 'mcq',
              title: "Cuéntalos",
              prompt: r`¿Cuántas cifras significativas tiene $0.00450$?`,
              cols: 4,
              choices: [
                { t: '3', ok: true },
                { t: '6', why: "Los ceros a la izquierda sólo colocan el punto decimal; no cuentan." },
                { t: '2', why: "El cero final viene después del punto decimal y después del 5, por lo que cuenta: dice que la medida es precisa para ese dígito." },
                { t: '5', why: "Los ceros a la izquierda nunca cuentan." },
              ],
              explain: r`$4.50 \times 10^{-3}$: los dígitos 4, 5 y el 0 final son significativos. La notación científica hace que esto sea inequívoco.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Leer la regla",
              prompt: r`La punta del lápiz se encuentra exactamente a medio camino entre dos marcas milimétricas. Anota su longitud con la precisión que permita la regla (estimando el medio milímetro).`,
              widget: {
                kind: 'graph', xmin: 2.8, xmax: 5.2, ymin: -1, ymax: 1.6, grid: false, axes: false, height: 200,
                params: { L: { min: 4, max: 5, step: 0.05, value: 4.5, label: "duración grabada", color: 'teal', format: (v) => `${v.toFixed(2)} cm` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('rect', { x: plot.X(2.8), y: plot.Y(0), width: plot.X(5.2) - plot.X(2.8), height: plot.Y(-0.9) - plot.Y(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 })];
                  for (let i = 28; i <= 52; i++) {
                    const x = i / 10, len = i % 10 === 0 ? 0.55 : i % 5 === 0 ? 0.4 : 0.25;
                    els.push(s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(0), y2: plot.Y(-len), stroke: 'var(--ink)', 'stroke-width': i % 10 ? 1 : 2 }));
                    if (i % 10 === 0) els.push(s('text', { x: plot.X(x), y: plot.Y(-0.8), class: 'tick', 'text-anchor': 'middle', text: String(i / 10) }));
                  }
                  els.push(s('path', { d: `M${plot.X(2.8)} ${plot.Y(0.9)} L${plot.X(4.1)} ${plot.Y(0.9)} L${plot.X(4.35)} ${plot.Y(0.55)} L${plot.X(4.1)} ${plot.Y(0.2)} L${plot.X(2.8)} ${plot.Y(0.2)} Z`, class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 2 }));
                  els.push(s('line', { x1: plot.X(p.L), x2: plot.X(p.L), y1: plot.Y(1.3), y2: plot.Y(-0.1), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
                  return els;
                },
                readout: (p) => `grabas **${p.L.toFixed(2)} cm**`,
                goal: (p) => Math.abs(p.L - 4.35) < 1e-6,
                hint: "Encuentra la marca del último milímetro antes de la punta y luego agrega medio milímetro (0,05 cm).",
                solution: { L: 4.35 },
              },
              explain: r`4,35 cm: tres cifras significativas. El último dígito es una estimación (en realidad podría ser 4,34 o 4,36), por lo que un informe justo es $4.35 \pm 0.05$ cm. Escribir 4,3500 cm exigiría una precisión que la regla no puede dar.`,
            },
            {
              type: 'explain',
              title: "Reglas para los cálculos.",
              body: r`- **Multiplicar o dividir:** dar la respuesta a la **menor** cifra significativa entre las entradas. $8.0 \div 3.0 = 2.7$ (2 pies cuadrados).
- **Suma o resta:** da la respuesta a la **menor cantidad de decimales**. $12.1 + 0.37 = 12.5$.

Éstas son reglas generales. El análisis de incertidumbre adecuado (próxima lección) es más exacto, pero las cifras significativas le ayudarán a ser honesto rápidamente.`,
            },
            {
              type: 'numeric',
              title: "Área de una tarjeta",
              prompt: r`Una tarjeta mide 3,2 cm por 4,17 cm. ¿A cuántas cifras significativas se debe expresar su área, $13.344\ \text{cm}^2$ en una calculadora? Dale el área correctamente redondeada.`,
              unit: r`$\text{cm}^2$`,
              answer: 13,
              wrong: [{ v: 13.3, tol: 0.01, why: "3.2 tiene sólo 2 cifras significativas, por lo que el producto también debería tenerlas." }, { v: 13.344, tol: 0.001, why: "Esto supone mucha más precisión de la que permiten los 3,2 cm." }],
              explain: r`3.2 tiene 2 pies cuadrados, por lo que el área es $13\ \text{cm}^2$. Una cadena es tan fuerte como su eslabón más débil.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El número de Avogadro",
              prompt: r`El número de Avogadro suele citarse como $6.022 \times 10^{23}$. ¿Cuántas cifras significativas es eso?`,
              answer: 4,
              wrong: [{ v: 24, why: "La potencia de diez sólo fija el tamaño; cuenta los dígitos en 6.022." }, { v: 3, why: "El cero entre 6 y 2 cuenta." }],
              explain: r`6, 0, 2, 2: cuatro cifras significativas. (Desde 2019 su valor se define exactamente como $6.022\,140\,76 \times 10^{23}$, parte de la redefinición de las unidades SI).`,
            },
          ],
          recap: [
            "Las cifras significativas son los dígitos que contienen información real; Los ceros a la izquierda no cuentan.",
            "Multiplicar/dividir: conservar la menor cantidad de cifras significativas. Sumar/restar: la menor cantidad de decimales.",
            "El último dígito registrado suele ser una estimación.",
          ],
        },
        {
          id: 'uncertainty',
          title: "Medición e incertidumbre",
          summary: "¿Qué tan seguro estás?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Exactitud y precisión",
              body: r`Ninguna medida es perfecta. Dos palabras describen aspectos diferentes de una medición:

- **Precisión:** las lecturas repetidas concuerdan entre sí y quedan agrupadas.
- **Exactitud:** las lecturas quedan cerca del valor de referencia.

Piensa en lanzar dardos. Los dardos en un grupo apretado lejos de la diana son precisos pero no exactos. Los dardos esparcidos alrededor de la diana pueden tener una media cercana al centro aunque haya mucha dispersión.

Una herramienta de medición que es precisa pero no exacta generalmente tiene un **error sistemático**: se equivoca en la misma cantidad cada vez, como una báscula que no se puso a cero. La dispersión aleatoria, el problema opuesto, hace que las lecturas no coincidan entre sí.`,
            },
            {
              type: 'mcq',
              title: "Exactitud versus precisión",
              prompt: r`Una báscula marca 51,2 kg, 51,3 kg y 51,2 kg para un objeto de masa conocida, 50,0 kg. ¿Cómo lo describirías?`,
              choices: [
                { t: "Preciso pero no exacto", ok: true },
                { t: "Exacto pero poco preciso", why: "Las lecturas concuerdan mucho entre sí (precisas), pero todas se desvían del valor real." },
                { t: "Exacto y preciso", why: "Las lecturas son consistentemente 1,2 kg demasiado altas, por lo que la báscula tiene poca exactitud." },
              ],
              explain: r`**Precisión** significa que las lecturas repetidas coinciden entre sí. **Exactitud** significa cercanía al valor de referencia. Esta báscula tiene un **error sistemático** de aproximadamente +1,2 kg: tal vez necesite recalibrarse. Por el contrario, la dispersión aleatoria se puede reducir promediando muchas lecturas.`,
            },
            {
              type: 'explain',
              title: "Incertidumbre en la escritura",
              body: r`Una medición se informa como **valor ± incertidumbre**: $12.3 \pm 0.1$ cm significa "probablemente entre 12,2 y 12,4 cm".

Dos reglas simples para combinar incertidumbres (en el peor de los casos):
- **Suma o resta:** suma las incertidumbres **absolutas**.
- **Multiplicar o dividir:** sumar las incertidumbres **porcentuales**.

La **incertidumbre porcentual** es la incertidumbre como porcentaje del valor: $\pm 0.5$ en un valor de 20 es $\frac{0.5}{20} = 2.5\%$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Promediando la dispersión",
              body: r`Cada lectura del tiempo de un cronómetro tiene una dispersión aleatoria de aproximadamente ±0,2 s. Toma el promedio de las lecturas de $n$: ¿cuánto se dispersa el promedio? Cambiar $n$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 0.25, grid: 10, gridY: 0.05, height: 260, padL: 52, axes: { xlabel: "número de lecturas sustantivo, masculino—", ylabel: "dispersión de medias", yfmt: (v) => v.toFixed(2) },
                params: { n: { min: 1, max: 50, step: 1, value: 4, label: "lecturas promediadas", color: 'teal' } },
                curves: [{ f: (x) => 0.2 / Math.sqrt(x), from: () => 1, color: 'teal', width: 3 }],
                points: [{ x: (p) => p.n, y: (p) => 0.2 / Math.sqrt(p.n), color: 'coral' }],
                readout: (p) => r`dispersión del $= \dfrac{0.2}{\sqrt{${p.n}}} = ${(0.2 / Math.sqrt(p.n)).toFixed(3)}$ promedio`,
              },
              after: r`Los errores aleatorios se cancelan parcialmente cuando se promedian: la dispersión de la media se reduce como $\frac{1}{\sqrt n}$. Cuatro lecturas lo reducen a la mitad; cien lecturas lo multiplican por diez. Pero el promedio **no sirve** para corregir un error sistemático, como un cronómetro que siempre comienza tarde.`,
            },
            {
              type: 'numeric',
              title: "Agregar longitudes",
              prompt: r`Dos varillas miden $5.0 \pm 0.1$ cm y $3.0 \pm 0.2$ cm. Colocados de punta a punta, ¿cuál es la incertidumbre en la longitud total?`,
              lhs: r`$8.0 \pm$`,
              unit: 'cm',
              answer: 0.3,
              wrong: [{ v: 0.1, why: "Al sumar cantidades, agregue sus incertidumbres." }, { v: 0.15, why: "No los promedies: agrégalos." }],
              explain: r`Las incertidumbres se suman: $8.0 \pm 0.3$ cm. En el peor de los casos, ambas barras están en el extremo largo (5,1 + 3,2 = 8,3) o ambas en el extremo corto (4,9 + 2,8 = 7,7).`,
            },
            {
              type: 'numeric',
              title: "Incertidumbre porcentual",
              prompt: r`Un corredor cubre $100.0 \pm 0.5$ m en $12.5 \pm 0.1$ s. ¿Cuál es el porcentaje de incertidumbre en su velocidad promedio? (1 decimal).`,
              unit: '%',
              answer: 0.5 + 0.8,
              tol: 0.06,
              wrong: [{ v: 0.6, tol: 0.06, why: "Velocidad = distancia ÷ tiempo: suma las incertidumbres porcentuales (0,5% y 0,8%), no sumas las absolutas." }, { v: 0.8, tol: 0.06, why: "Incluya también el 0,5% de la distancia." }],
              explain: r`Distancia: $\frac{0.5}{100} = 0.5\%$. Hora: $\frac{0.1}{12.5} = 0.8\%$. Dividir significa sumar porcentajes: $1.3\%$. Entonces la velocidad es $8.0 \pm 0.1$ m/s. Observa que domina el tiempo: para mejorar, utilice un cronómetro mejor.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Área de un cuadrado",
              prompt: r`El lado de un cuadrado se mide como $10.0 \pm 0.1$ cm (1% de incertidumbre). Su área es $100\ \text{cm}^2$. ¿Cuál es la incertidumbre en la zona?`,
              lhs: r`$100 \pm$`,
              unit: r`$\text{cm}^2$`,
              answer: 2,
              wrong: [{ v: 1, why: r`Área = lado × lado, por lo que el porcentaje de incertidumbre se duplica: 1% + 1% = 2%.` }, { v: 0.01, why: r`La respuesta está en cm², no en fracción: 2% de 100 cm².` }, { v: 0.2, why: r`Multiplicar significa sumar **porcentajes**: el 2% de 100 es 2.` }],
              explain: r`Área $= s \times s$, por lo que las incertidumbres porcentuales suman: $1\% + 1\% = 2\%$. Y el 2% de $100\ \text{cm}^2$ es $2\ \text{cm}^2$. Consultar: $10.1^2 = 102.01$ y $9.9^2 = 98.01$ ✓.`,
            },
          ],
          recap: [
            "Precisión: las lecturas concuerdan entre sí. Precisión: las lecturas se acercan a la verdad.",
            "Sumar o restar: sumar incertidumbres absolutas.",
            "Multiplicar o dividir: sumar incertidumbres porcentuales.",
          ],
        },
      ],
    },
  ],
};
