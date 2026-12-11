import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const EI_DOWEL = 10e9 * (Math.PI * 0.006 ** 4) / 64; // wooden dowel, 6 mm diameter
const pcr = (L) => (Math.PI ** 2 * EI_DOWEL) / L ** 2;

export default {
  id: 'materials',
  subject: 'physics',
  title: "Resistencia de materiales",
  level: "Intermedio",
  cover: 'materials',
  tagline: "Por qué los puentes se mantienen en pie, las reglas se doblan, las columnas se pandean y los arcos duran milenios.",
  description: r`Toda estructura es una negociación entre fuerzas y materiales. Aprenda cómo los ingenieros miden la tensión y el estiramiento, por qué el acero se dobla pero el vidrio se rompe, por qué las vigas altas son mucho más rígidas que las planas, cómo las columnas se pandean repentinamente y cómo los arcos soportan cargas enormes utilizando únicamente la compresión.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Estirar y romper",
      summary: "Tensión mecánica, deformación y resistencia.",
      lessons: [
        {
          id: 'stress',
          title: "Tensión mecánica y deformación",
          summary: "Módulo de Young",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Comparaciones justas",
              body: r`Una cuerda gruesa sostiene más que un hilo fino del mismo material, entonces "¿qué tan fuerte es?" necesita cuidados. Los ingenieros utilizan dos proporciones:

- **Tensión mecánica o esfuerzo** $\sigma = \dfrac{F}{A}$: fuerza por unidad de sección transversal, medida en pascales (N/m²).
- **Deformación unitaria** $\varepsilon = \dfrac{\Delta L}{L}$: cambio de longitud dividido por la longitud inicial (sin unidades).

Para cargas pequeñas, la tensión es proporcional a la deformación (ley de Hooke) y la relación es el **módulo de Young** del material, su rigidez:
$$E = \frac{\sigma}{\varepsilon}$$
Acero: unos 200 GPa. Hueso: unos 18 GPa. Madera (a lo largo de la fibra): unos 10 GPa. Caucho: alrededor de 0,01 GPa.`,
            },
            {
              type: 'numeric',
              title: "La tensión en un alambre.",
              prompt: r`Un alambre de acero con sección transversal $1\text{ mm}^2$ ($10^{-6}$ m²) sostiene una masa de 10 kg. ¿Cuál es la tensión en el cable, en megapascales? ($g = 9.8$ m/s².)`,
              unit: 'MPa',
              answer: 98,
              tol: 0.5,
              wrong: [{ v: 10, why: "Utiliza el peso en newtons: 10 kg × 9,8 m/s² = 98 N." }, { v: 98e6, relTol: 0.01, why: "Eso está en pascales. Un megapascales es un millón de pascales." }],
              explain: r`$\sigma = \frac{98 \text{ N}}{10^{-6} \text{ m}^2} = 9.8 \times 10^7$ Pa $= 98$ MPa. Un área pequeña concentra incluso una fuerza modesta en una tensión grande.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto se estira?",
              prompt: r`El alambre tiene 2 m de largo y el módulo de Young del acero es 200 GPa. ¿Cuánto se estira el alambre, en milímetros? (2 decimales.)`,
              unit: 'mm',
              answer: (98e6 / 200e9) * 2 * 1000,
              tol: 0.01,
              wrong: [{ v: 0.49, tol: 0.01, why: r`Eso es por 1 m. Tense $= 4.9 \times 10^{-4}$ y el cable tendrá 2 m de largo.` }],
              explain: r`Tense $= \frac{98 \times 10^6}{200 \times 10^9} = 4.9 \times 10^{-4}$, por lo que $\Delta L = 4.9 \times 10^{-4} \times 2 \text{ m} \approx 0.98$ mm. El acero es tan rígido que una carga de 10 kg apenas lo estira, que es justo lo que se busca en un cable de puente.`,
            },
            {
              type: 'mcq',
              title: "El doble de grueso",
              prompt: r`La tensión de rotura de una cuerda está determinada por su material. Si lo reemplaza con una cuerda del mismo material pero **el doble de diámetro**, ¿cuánta carga más puede soportar?`,
              choices: [
                { t: r`4 veces más`, ok: true },
                { t: r`2 veces mas`, why: r`La capacidad de carga depende del área de la sección transversal, que crece con el diámetro **al cuadrado**.` },
                { t: r`8 veces más`, why: r`El volumen crece como el cubo, pero la fuerza depende del área de la sección transversal: $2^2 = 4$.` },
              ],
              explain: r`Carga de rotura = tensión de rotura × área y área $\propto d^2$, por lo que duplicar el diámetro cuadriplica la carga. Además, cuadriplica el peso por metro, por lo que cuerdas y cables muy largos acaban por no poder sostenerse por sí solos.`,
            },
            {
              type: 'interactive',
              title: "Lo suficientemente grueso",
              body: r`Un alambre de acero debe soportar 1.000 N sin que su tensión supere los 100 MPa ($10^8$ N/m²). Encuentra el diámetro más pequeño que funcione.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 8, ymin: 0, ymax: 500, grid: false, height: 260, axes: { xlabel: "diámetro (mm)", ylabel: "tensión (MPa)", xticks: 1, yticks: 100, xAt: 1 },
                params: { d: { min: 1, max: 8, step: 0.01, value: 2.5, label: "diámetro", color: 'coral', format: (v) => `${v.toFixed(2)} mm` } },
                curves: [{ f: (x) => 1000 / (Math.PI * (x / 2000) ** 2) / 1e6, color: 'violet', width: 3 }, { f: () => 100, color: 'teal', dash: true }],
                points: [{ x: (p) => p.d, y: (p) => Math.min(500, 1000 / (Math.PI * (p.d / 2000) ** 2) / 1e6), color: 'coral' }],
                readout: (p) => `área ${(Math.PI * (p.d / 2) ** 2).toFixed(2)} mm² · tensión **${(1000 / (Math.PI * (p.d / 2000) ** 2) / 1e6).toFixed(1)} MPa**`,
                goal: (p) => { const st = 1000 / (Math.PI * (p.d / 2000) ** 2) / 1e6; return st <= 100 && st > 98; },
                hint: "Necesita un área de 1000 / 10⁸ = 10⁻⁵ m² = 10 mm².",
                solution: { d: 3.57 },
              },
              explain: r`Un área de 10 mm² necesita un diámetro de aproximadamente **3,6 mm**. La tensión cae con el cuadrado del diámetro, por lo que un alambre ligeramente más grueso soporta mucho más: hasta 5 mm, la tensión se reduce a la mitad.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Margen de seguridad en un hueso",
              prompt: r`De pie sobre una pierna, el fémur de una persona de 70 kg (una sección transversal de unos 3 cm² de hueso sólido) soporta aproximadamente su peso, 690 N. El hueso puede soportar una compresión de unos 130 MPa. ¿Cuál es el factor de seguridad (tensión de rotura ÷ tensión real)? (Número entero más cercano).`,
              answer: Math.round(130e6 / (690 / 3e-4)),
              tol: 1,
              wrong: [{ v: 2.3, tol: 0.1, why: "Esa es la tensión real en MPa. Divide la tensión de rotura (130 MPa) por ella." }],
              explain: r`Tensión $= \frac{690}{3 \times 10^{-4}} \approx 2.3$ MPa, por lo que el factor de seguridad es $\frac{130}{2.3} \approx 57$. Correr y saltar multiplican varias veces la carga, por eso los huesos se construyen con un margen tan generoso.`,
            },
          ],
          recap: [
            r`Tensión $\sigma = F/A$; deformación unitaria $\varepsilon = \Delta L/L$.`,
            r`El módulo de Young $E = \sigma/\varepsilon$ mide la rigidez.`,
            "El acero (200 GPa) es aproximadamente 10 veces más rígido que el hueso y 20 veces más rígido que la madera.",
          ],
        },
        {
          id: 'breaking',
          title: "Doblar o romper",
          summary: "Elástico, plástico y quebradizo.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "La curva tensión-deformación",
              body: r`Extraiga una muestra hasta que se rompa y represente la tensión frente a la deformación.`,
              widget: {
                kind: 'figure', w: 600, h: 290, maxWidth: 560, label: "Curvas esquemáticas de tensión-deformación para acero dulce y vidrio.",
                draw: ({ s, arrow }) => {
                  const X = (e) => 70 + e * 500, Y = (v) => 250 - v * 200;
                  return [
                    arrow(X(0), Y(0), X(1.03), Y(0), { color: 'var(--ink)', width: 2 }),
                    arrow(X(0), Y(0), X(0), Y(1.08), { color: 'var(--ink)', width: 2 }),
                    s('text', { x: X(1), y: Y(0) + 24, class: 'lbl', 'text-anchor': 'end', text: "deformación" }),
                    s('text', { x: X(0) + 10, y: Y(1.06), class: 'lbl', text: "tensión" }),
                    s('path', { d: `M${X(0)} ${Y(0)} L${X(0.06)} ${Y(0.6)} L${X(0.16)} ${Y(0.6)} C${X(0.4)} ${Y(0.85)} ${X(0.6)} ${Y(0.95)} ${X(0.75)} ${Y(0.92)} L${X(0.85)} ${Y(0.8)}`, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 4, 'stroke-linejoin': 'round' }),
                    s('path', { d: `M${X(0)} ${Y(0)} L${X(0.035)} ${Y(0.42)}`, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }),
                    s('text', { x: X(0.035) + 8, y: Y(0.42) + 4, class: 'lbl', style: 'fill: var(--coral)', text: "vidrio: broches ✗" }),
                    s('circle', { cx: X(0.06), cy: Y(0.6), r: 5, class: 'fl-ink' }),
                    s('text', { x: X(0.06) - 8, y: Y(0.6) - 12, class: 'tick', 'text-anchor': 'middle', text: "punto de rendimiento" }),
                    s('circle', { cx: X(0.75), cy: Y(0.92), r: 5, class: 'fl-ink' }),
                    s('text', { x: X(0.75), y: Y(0.92) - 14, class: 'tick', 'text-anchor': 'middle', text: "fuerza máxima" }),
                    s('text', { x: X(0.85) + 8, y: Y(0.8) + 4, class: 'lbl', style: 'fill: var(--blue)', text: "acero: rotura" }),
                    s('text', { x: X(0.4), y: Y(0.5), class: 'tick', 'text-anchor': 'middle', text: "plástico: estiramiento permanente" }),
                    s('text', { x: X(0.1), y: Y(0.15), class: 'tick', text: "← elástico" }),
                  ];
                },
              },
              after: r`(Esquema: no a escala). En la región **elástica**, el material regresa cuando se descarga. Pasado el **límite elástico**, el acero se deforma **plásticamente**: permanece doblado. Sigue haciéndose más fuerte a medida que se estira, hasta alcanzar su **fuerza máxima**, luego se estrecha y se rompe. El vidrio no tiene región plástica: es **frágil** y se rompe sin previo aviso.`,
            },
            {
              type: 'numeric',
              title: "Carga segura",
              prompt: r`El acero dulce cede a unos 250 MPa. ¿Cuál es la masa más grande que puede contener un alambre de acero de sección transversal $1\text{ mm}^2$ antes de ceder? (Kg más cercano, $g = 9.8$ m/s².)`,
              unit: 'kg',
              answer: Math.round(250 / 9.8),
              tol: 0.6,
              wrong: [{ v: 250, why: r`250 MPa en $10^{-6}$ m² es una fuerza de 250 N. Divide por $g$ para obtener la masa.` }],
              explain: r`$F = 250 \times 10^6 \times 10^{-6} = 250$ N, una masa de aproximadamente **26 kg**. Luego, los ingenieros dividen por un **factor de seguridad** (a menudo de 1,5 a 4) para tener en cuenta fallas, desgaste y cargas inesperadas.`,
            },
            {
              type: 'mcq',
              title: "Acero en hormigón",
              prompt: r`El hormigón puede soportar una tensión de compresión de 30 MPa o más, pero se agrieta bajo una tensión de tracción de sólo unos 3 MPa. ¿Por qué los ingenieros incorporan barras de acero ("barras de refuerzo") en vigas de hormigón?`,
              choices: [
                { t: "El acero soporta la tensión (estiramiento) que agrietaría el hormigón.", ok: true },
                { t: "Para hacer el concreto más pesado.", why: "El peso no es el objetivo. El acero es fuerte en tensión, exactamente donde el hormigón es débil." },
                { t: "El acero es más fuerte en compresión, por lo que soporta la compresión.", why: "El hormigón soporta bien la compresión por sí solo. El acero está ahí para tensar." },
              ],
              explain: r`Una viga cargada se aprieta en la parte superior y se estira por debajo (más sobre esto a continuación). Las barras de acero cerca del fondo soportan la tensión y el hormigón soporta la compresión. **El hormigón armado**, desarrollado en el siglo XIX, es ahora el material de construcción más utilizado en la Tierra.`,
            },
            {
              type: 'mcq',
              title: "¿Resistente o tenaz?",
              prompt: r`El vidrio puede ser más fuerte que el acero dulce bajo pura tensión, pero una regla de acero sobrevive a una caída que rompe una de vidrio. ¿Por qué?`,
              choices: [
                { t: "El acero es tenaz: absorbe mucha energía deformándose plásticamente antes de romperse", ok: true },
                { t: "El acero siempre es más fuerte.", why: "Una fibra de vidrio sin defectos puede resistir una tensión de tracción muy alta. La diferencia es la tenacidad, la energía por unidad de volumen que puede absorber hasta la fractura." },
                { t: "El vidrio es más ligero", why: "El peso no es el problema. Los materiales frágiles no pueden absorber la energía del impacto." },
              ],
              explain: r`La **tensión de rotura** indica cuánta fuerza por unidad de área soporta la probeta cuando se rompe. La **tenacidad** mide cuánta energía por unidad de volumen absorbe hasta romperse. En la gráfica se representa con el área bajo la curva. El acero dúctil puede deformarse mucho antes de romperse. El vidrio admite poca deformación plástica.`,
            },
            {
              type: 'numeric',
              title: "Tensión en una varilla",
              prompt: r`Una barra de acero con una sección transversal de 1 cm² soporta una fuerza de tracción de 10 kN. ¿Cuál es la tensión en él, en megapascales?`,
              unit: 'MPa',
              answer: 100,
              explain: r`$\frac{10{,}000\ \text{N}}{10^{-4}\ \text{m}^2} = 10^8$ Pa $= 100$ MPa, muy por debajo de los 250 MPa aproximadamente a los que el acero ordinario comienza a ceder.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Seda versus acero",
              prompt: r`La seda de dragalina tipo araña tiene una tensión de rotura de aproximadamente 1,0 GPa y una densidad de 1.300 kg/m³; un alambre de acero de alta resistencia de aproximadamente 2,0 GPa y 7.850 kg/m³. ¿En qué factor la seda es más fuerte **para su peso**? (1 decimal).`,
              unit: '×',
              answer: (1.0 / 1300) / (2.0 / 7850),
              tol: 0.06,
              wrong: [{ v: 0.5, tol: 0.01, why: r`Eso se compara solo con la fuerza. Primero divide cada fuerza por su densidad.` }],
              explain: r`$\frac{1.0/1300}{2.0/7850} \approx 3.0$: por kilogramo, la seda es aproximadamente tres veces más fuerte que este acero, y también es mucho más resistente, absorbiendo una enorme energía a medida que se estira. Por eso es un santo grial para los científicos de materiales.`,
            },
          ],
          recap: [
            "La deformación elástica regresa; la deformación plástica es permanente.",
            "Los materiales dúctiles como el acero ceden y se estiran antes de romperse; los materiales frágiles como el vidrio se rompen con poca deformación plástica.",
            "El hormigón es fuerte en compresión pero débil en tensión, por lo que se refuerza con acero.",
          ],
        },
      ],
    },
    {
      title: "Estructuras",
      summary: "Vigas, columnas y arcos.",
      lessons: [
        {
          id: 'beams',
          title: "Vigas",
          summary: "Por qué la altura es más importante",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Apretado y estirado",
              body: r`Cuando una viga se dobla bajo una carga, su superficie superior se **comprime** y su superficie inferior se **estira**. En algún punto intermedio se encuentra el **eje neutral**, que ni se estira ni se contrae.

Cuanto más se aleja el material del eje neutro, más resiste la flexión. Para una viga rectangular de ancho $b$ y altura $h$, la rigidez es proporcional a
$$b\,h^3$$
Duplicar el ancho duplica la rigidez, pero duplicar la altura la multiplica por **ocho**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una tabla cargada",
              body: r`Una tabla sobresale de una pared con un peso en el extremo. Cambia su altura (manteniendo su ancho fijo).`,
              widget: {
                kind: 'graph', xmin: -0.6, xmax: 6.4, ymin: -3.4, ymax: 1.6, grid: false, axes: false, height: 260,
                params: { h: { min: 1, max: 4, step: 0.5, value: 1, label: "altura del tablón", color: 'teal', format: (v) => `${fix(v, 1)} cm` } },
                extra: ({ plot, p, s, arrow }) => {
                  const Lb = 5.5, tip = 2.6 / p.h ** 3; // tip deflection ∝ 1/h³
                  const y = (x) => -tip * (x * x * (3 * Lb - x)) / (2 * Lb ** 3);
                  const th = 0.12 * p.h;
                  let top = '', bot = '';
                  for (let i = 0; i <= 40; i++) {
                    const x = (Lb * i) / 40;
                    top += `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y(x) + th / 2).toFixed(1)}`;
                    bot = `L${plot.X(x).toFixed(1)} ${plot.Y(y(x) - th / 2).toFixed(1)}` + bot;
                  }
                  const tx = plot.X(Lb), ty = plot.Y(y(Lb) - th / 2);
                  return [
                    s('rect', { x: plot.X(-0.6), y: plot.Y(1.6), width: plot.X(0) - plot.X(-0.6), height: plot.Y(-3.4) - plot.Y(1.6), class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('line', { x1: plot.X(0), x2: plot.X(Lb), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('path', { d: top + bot.replace(/^L/, 'L') + ' Z', class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2.5 }),
                    arrow(tx, ty + 4, tx, ty + 44, { color: 'var(--coral)', width: 3.5 }),
                    s('text', { x: tx - 10, y: ty + 40, class: 'lbl', 'text-anchor': 'end', text: "cargar" }),
                  ];
                },
                readout: (p) => r`rigidez $\propto h^3 = ${fix(p.h ** 3, 3)}$ $\;\Rightarrow\;$ la punta se hunde ${p.h === 1 ? "lo mas" : `$\\frac{1}{${fix(p.h ** 3, 3)}}$ tanto como la tabla de 1 cm.`}`,
              },
              after: r`Es por eso que las vigas del piso se instalan de borde, altas y estrechas, nunca planas. También es la idea detrás de la **viga I**: la mayor parte del acero se coloca en las alas superior e inferior, lejos del eje neutro, conectadas por una delgada red.`,
            },
            {
              type: 'numeric',
              title: "¿Plano o al borde?",
              prompt: r`Una regla tiene 30 mm de ancho y 3 mm de espesor. ¿Cuántas veces más rígido es cuando se dobla "en el borde" (alto 30 mm, ancho 3 mm) que cuando se dobla plano (alto 3 mm, ancho 30 mm)?`,
              unit: '×',
              answer: 100,
              wrong: [{ v: 10, why: r`La rigidez es como $b h^3$: compare $3 \times 30^3$ con $30 \times 3^3$.` }, { v: 1000, why: r`No olvides que el ancho también cambia: $\frac{3 \times 30^3}{30 \times 3^3} = 100$.` }],
              explain: r`$\frac{3 \times 30^3}{30 \times 3^3} = \frac{81{,}000}{810} = 100$. Pruébelo: una regla se flexiona fácilmente cuando está plana pero es casi rígida en el borde.`,
            },
            {
              type: 'mcq',
              title: "Donde perforar",
              prompt: r`Un electricista necesita perforar un agujero a través de una viga de madera del piso (una viga en el borde). ¿Dónde el agujero lo debilita menos?`,
              choices: [
                { t: r`Por la mitad de su profundidad, cerca del eje neutro.`, ok: true },
                { t: r`Cerca del borde superior o inferior`, why: r`Ahí es donde las tensiones son mayores: la parte superior se aprieta y la parte inferior se estira.` },
                { t: r`No hace ninguna diferencia`, why: r`La tensión de flexión varía desde cero en el medio hasta un máximo en los bordes.` },
              ],
              explain: r`Al doblarse, la capa intermedia (el **eje neutro**) no se estira ni se aprieta, por lo que quitar el material allí requiere poca fuerza. Es también por eso que las vigas en I pueden tener un alma central delgada: las alas en la parte superior e inferior hacen la mayor parte del trabajo.`,
            },
            {
              type: 'numeric',
              title: "Un lapso más largo",
              prompt: r`Para una viga que lleva una carga en su centro, el pandeo crece como el **cubo** del tramo. Si se duplica la longitud de un estante, ¿en qué factor aumenta su hundimiento?`,
              answer: 8,
              explain: r`$2^3 = 8$. Por eso los estantes largos necesitan soportes adicionales y los tramos de puentes son tan exigentes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué vigas I?",
              prompt: r`Una viga en I y una viga rectangular sólida usan la misma cantidad de acero y tienen la misma altura. ¿Cuál es más rígido al doblarse?`,
              choices: [
                { t: "La viga en I: su material se encuentra lejos del eje neutro, donde resiste más la flexión", ok: true },
                { t: "La viga maciza: no tiene huecos", why: "El material cerca del medio apenas ayuda a doblarse. Moverlo a las bridas ayuda mucho." },
                { t: "Son igualmente rígidos", why: "Mismo material, diferente disposición: la distancia desde el eje neutro importa." },
              ],
              explain: r`La rigidez a la flexión depende de qué tan lejos está el material del eje neutro (aproximadamente como la distancia al cuadrado). La viga en I mueve el material hacia las alas, lo que proporciona mucha más rigidez por kilogramo. Los huesos, las plumas de aves y los tallos de las plantas utilizan trucos similares.`,
            },
          ],
          recap: [
            "Una viga flexible se comprime por un lado y se estira por el otro.",
            r`Rigidez de una viga rectangular $\propto b h^3$.`,
            "Las vigas en I colocan el material lejos del eje neutro para lograr la máxima rigidez por kilogramo.",
          ],
        },
        {
          id: 'buckling',
          title: "Columnas y pandeo",
          summary: "Fallo lateral repentino",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Fallando de lado",
              body: r`Pulsa hacia abajo una hebra de espagueti seco. No se aplasta; De repente se inclina hacia un lado y se rompe. Eso es **pandeo**, y en columnas largas y delgadas ocurre con cargas muy por debajo de lo que el material podría soportar en compresión pura.

En 1744, Leonhard Euler encontró la carga crítica para una columna delgada con extremos articulados:
$$P_{\text{cr}} = \frac{\pi^2 E I}{L^2}$$
donde $L$ es la longitud y $I$ mide cómo la sección transversal resiste la flexión (como $bh^3$ para vigas).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuánto tiempo puede ser?",
              prompt: r`Como columna se utiliza una clavija de madera de 6 mm de ancho. Encuentra la clavija **más larga** que pueda soportar una carga de 100 N (aproximadamente 10 kg) sin pandearse.`,
              widget: {
                kind: 'graph', xmin: 0.1, xmax: 0.6, ymin: 0, ymax: 400, grid: 0.1, gridY: 100, height: 300, padL: 54,
                axes: { xlabel: "longitud (m)", ylabel: "carga de pandeo (N)", xAt: 0.1, xfmt: (v) => v.toFixed(1) },
                params: { L: { min: 0.1, max: 0.6, step: 0.01, value: 0.4, slider: false } },
                curves: [{ f: (L) => pcr(L), color: 'violet', width: 3 }, { f: () => 100, color: 'coral', dash: true }],
                points: [{ x: (p) => p.L, y: (p) => Math.min(400, pcr(p.L)), drag: { x: 'L' }, color: 'teal' }],
                readout: (p) => {
                  const P = pcr(p.L);
                  return r`$L = ${p.L.toFixed(2)}$ m: $\;P_{\text{cr}} = ${P.toFixed(0)}$ N ${P >= 100 ? "✓ sostiene la carga" : "✗ hebillas"}`;
                },
                goal: (p) => pcr(p.L) >= 100 && pcr(p.L + 0.01) < 100,
                hint: r`Arrastra a lo largo de la curva hasta donde cruza la línea discontinua de 100 N, manteniéndose en el lado seguro.`,
                solution: { L: 0.25 },
              },
              explain: r`Aproximadamente **25 cm**. Porque $P_{\text{cr}} \propto \frac{1}{L^2}$, un pasador dos veces más largo se pandea con un cuarto de la carga: 50 cm soportan sólo unos 25 N. Por eso los postes de los andamios se arriostran a intervalos: al reducir a la mitad la longitud libre se cuadriplica la carga que pueden soportar.`,
            },
            {
              type: 'numeric',
              title: "Columnas más gruesas",
              prompt: r`Para una columna redonda, $I \propto d^4$. Si se duplica el diámetro de una columna, ¿en qué factor aumenta su carga de pandeo?`,
              unit: '×',
              answer: 16,
              wrong: [{ v: 4, why: r`Eso es lo que crece el **área**. El pandeo depende de $I \propto d^4$: $2^4$.` }, { v: 2, why: r`$P_{\text{cr}} \propto I \propto d^4$, entonces el factor es $2^4$.` }],
              explain: r`$2^4 = 16$, mientras que la columna sólo utiliza 4 veces más material. Mejor aún, un **tubo hueco** coloca su material lejos del centro, lo que da un $I$ grande con poco peso. Los cuadros de bicicletas, el bambú y los huesos de pájaros utilizan este truco.`,
            },
            {
              type: 'mcq',
              title: "Tubos de paredes delgadas",
              prompt: r`Los cuadros de bicicletas, postes de andamios y tallos de plantas suelen ser tubos huecos en lugar de varillas sólidas de la misma masa. ¿Por qué?`,
              choices: [
                { t: r`Extender el material lejos del centro hace que el tubo sea mucho más rígido contra la flexión y el pandeo.`, ok: true },
                { t: r`Los tubos huecos son más baratos de fabricar.`, why: r`A veces, pero la razón estructural es que el material alejado del eje resiste mejor la flexión.` },
                { t: r`El aire interior los hace más fuertes.`, why: r`El aire no hace nada. El beneficio proviene del lugar donde se asienta el material.` },
              ],
              explain: r`La rigidez a la flexión crece con la cuarta potencia del radio, por lo que un tubo más ancho y de paredes más delgadas de la misma masa es mucho más rígido. Sin embargo, si es demasiado delgada, la pared misma se arruga localmente, por lo que los diseños equilibran los dos modos de falla.`,
            },
            {
              type: 'numeric',
              title: "La mitad de la longitud",
              prompt: r`La carga de pandeo de Euler es proporcional a $\frac{1}{L^2}$. Si una columna se corta a la mitad de su longitud, ¿en qué factor aumenta la carga que puede soportar antes de pandearse?`,
              answer: 4,
              explain: r`$\frac{1}{(1/2)^2} = 4$. Arriostrar una columna larga en su centro tiene el mismo efecto, razón por la cual las estructuras altas tienen arriostramientos transversales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Bambú",
              prompt: r`Los tallos de bambú son tubos huecos con "nudos" sólidos de vez en cuando. ¿Qué hacen los nodos?`,
              choices: [
                { t: "Evitan que la delgada pared del tubo colapse localmente y rompen el vástago en secciones más cortas y rígidas.", ok: true },
                { t: "almacenan agua", why: "Mecánicamente, actúan como anillos de refuerzo, evitando el pandeo local de la pared delgada." },
                { t: "Nada estructural", why: "Los ingenieros los copian: los anillos de refuerzo en los tubos evitan el pandeo local." },
              ],
              explain: r`Un tubo hueco proporciona un gran $I$ para poco material, pero una pared muy delgada puede arrugarse localmente. Los nodos actúan como anillos dentro de los fuselajes de los aviones y las latas de bebidas, manteniendo el tubo redondo. La naturaleza encontró la columna óptima mucho antes que los ingenieros.`,
            },
          ],
          recap: [
            "Las columnas delgadas fallan al pandearse lateralmente, muy por debajo de su resistencia al aplastamiento.",
            r`Euler: $P_{\text{cr}} = \pi^2 EI/L^2$, por lo que duplicar la longitud equivale a un cuarto de la carga.`,
            "Las secciones transversales más gruesas o huecas resisten mucho mejor el pandeo.",
          ],
        },
        {
          id: 'arches',
          title: "Arcos y cúpulas",
          summary: "Edificio con compresión",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Stone odia que la estiren",
              body: r`La piedra, el ladrillo y el hormigón no reforzado son fuertes en compresión pero débiles en tensión. Una viga de piedra que atravesara un amplio espacio se rompería en su parte inferior estirada. Un **arco** resuelve esto: su forma permite que cada bloque empuje contra sus vecinos, por lo que toda la estructura está **comprimida**.

En 1675, Robert Hooke resumió la forma ideal: *como cuelga la línea flexible, así pero invertido se mantendrá el arco rígido*. Una cadena colgante está puramente en tensión; Dale la vuelta a su forma y obtendrás un arco puramente comprimido.`,
            },
            {
              type: 'mcq',
              title: "La piedra angular",
              prompt: r`Mientras se construye un arco de piedra, se sostiene sobre un marco de madera temporal. ¿Cuándo se puede quitar el marco?`,
              choices: [
                { t: "Una vez que la piedra angular en la parte superior esté en su lugar, bloquee los bloques para que se presionen entre sí.", ok: true },
                { t: "Tan pronto como se construya la primera mitad del arco", why: "Un medio arco no tiene nada contra qué empujar. Se caería." },
                { t: "Nunca: los arcos siempre necesitan soporte interno", why: "Una vez completo, un arco se sostiene por compresión. Muchos arcos romanos han permanecido en pie durante 2.000 años." },
              ],
              explain: r`Hasta que se cierra el arco, los bloques no tienen nada en qué apoyarse. Una vez colocada la piedra angular, cada bloque se aprieta entre sus vecinos y el arco empuja hacia afuera y hacia abajo sobre sus soportes (que deben ser lo suficientemente fuertes para resistir ese empuje hacia afuera).`,
            },
            {
              type: 'mcq',
              title: "Los modelos al revés de Gaudí",
              prompt: r`Para diseñar las columnas curvas y las bóvedas de la Sagrada Familia, Antoni Gaudí colgó cuerdas cargadas con pequeñas bolsas de perdigones y las fotografió, luego les dio la vuelta a las fotografías. ¿Por qué funciona esto?`,
              choices: [
                { t: "Las cuerdas colgantes se asientan en pura tensión bajo sus cargas; invertidas, las mismas formas soportan esas cargas en pura compresión", ok: true },
                { t: "Las cuerdas son tan fuertes como la piedra.", why: "Los materiales difieren, pero lo que importa es el patrón de fuerza: el volteo convierte la tensión en compresión." },
                { t: "Fue sólo por efecto artístico.", why: "Es ingeniería genuina. El modelo colgante invertido da formas que no necesitan tensión alguna." },
              ],
              explain: r`La gravedad encuentra la forma automáticamente: una cuerda colgante toma la forma donde cada parte está en pura tensión. Invierta todas las fuerzas y obtendrá una estructura en pura compresión, perfecta para mampostería. Los ingenieros modernos utilizan la búsqueda de formas por computadora basándose en la misma idea. Y el Panteón de Roma, construido alrededor del año 125 d.C., todavía tiene la cúpula de hormigón no reforzado más grande del mundo.`,
            },
            {
              type: 'mcq',
              title: "Arbotantes",
              prompt: r`Las catedrales góticas tienen paredes altas y delgadas y enormes ventanales, sostenidos por arcos externos llamados arbotantes. ¿A qué resisten los contrafuertes?`,
              choices: [
                { t: "El empuje hacia afuera de las bóvedas de piedra separando los muros", ok: true },
                { t: "El peso del techo presionando hacia abajo.", why: "Las paredes soportan bien las cargas verticales. El peligro es el empuje lateral de las bóvedas." },
                { t: "Solo viento", why: "El viento importa, pero la tarea principal es contrarrestar el empuje hacia afuera de las bóvedas." },
              ],
              explain: r`Un arco o bóveda empuja tanto hacia afuera como hacia abajo. Los contrafuertes llevan ese empuje hacia el suelo exterior, dejando que las paredes se vuelvan delgadas y llenas de vidrio. Notre-Dame de París fue una de las primeras catedrales en utilizarlos, a finales del siglo XII.`,
            },
            {
              type: 'interactive',
              title: "Ascenso versus empuje",
              body: r`Un arco parabólico tiene una luz de 20 m y soporta 10 kN por metro. Su empuje exterior es $H = \frac{wL^2}{8h}$. Haga que el arco sea lo suficientemente alto como para que el empuje no supere los **50 kN**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -12, xmax: 12, ymin: -1, ymax: 13, grid: false, axes: false, maxWidth: 460,
                params: { h: { min: 2, max: 12, step: 0.5, value: 4, label: "subir", color: 'violet', format: (v) => `${fix(v, 1)} m` } },
                curves: [{ f: (x, p) => (Math.abs(x) <= 10 ? p.h * (1 - (x / 10) ** 2) : NaN), color: 'violet', width: 5 }],
                extra: ({ plot, p, s, arrow }) => { const H = (10 * 400) / (8 * p.h), L = Math.min(6, H / 20); return [s('line', { x1: plot.X(-12), x2: plot.X(12), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 }), arrow(plot.X(-10), plot.Y(0.3), plot.X(-10 - L), plot.Y(0.3), { color: 'var(--coral)', width: 4 }), arrow(plot.X(10), plot.Y(0.3), plot.X(10 + L), plot.Y(0.3), { color: 'var(--coral)', width: 4 })]; },
                readout: (p) => `elevación ${fix(p.h, 1)} m: empuje hacia afuera **${((10 * 400) / (8 * p.h)).toFixed(0)} kN** en cada apoyo`,
                goal: (p) => (10 * 400) / (8 * p.h) <= 50 + 1e-9 && p.h <= 10,
                hint: '$H = \\frac{4000}{8h} \\le 50$.',
                solution: { h: 10 },
              },
              explain: r`Un aumento de **10 m** reduce el empuje a 50 kN; un arco plano de 2 m empujaría hacia afuera con 250 kN. Los altos arcos romanos necesitaban pocos contrafuertes; Los puentes medievales poco profundos y las bóvedas góticas planas necesitaban enormes estribos y arbotantes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El empujón lateral",
              prompt: r`Un arco empuja hacia afuera sobre sus soportes. Para un arco parabólico de luz $L$ y elevación $h$ que soporta una carga uniforme $w$ por metro, el empuje horizontal es $H = \frac{wL^2}{8h}$. Con $w = 10$ kN/m, $L = 20$ m y $h = 5$ m, ¿qué es $H$?`,
              unit: 'kN',
              answer: 100,
              wrong: [{ v: 400, why: r`Divide por $8h = 40$, no por 10.` }],
              explain: r`$\frac{10 \times 20^2}{8 \times 5} = 100$ kN. Un arco más plano ($h$ más pequeño) empuja hacia afuera con mucha más fuerza, razón por la cual las catedrales góticas necesitaban arbotantes y por qué un puente poco profundo necesita contrafuertes masivos.`,
            },
          ],
          recap: [
            "La mampostería es fuerte en compresión y débil en tensión.",
            "Los arcos mantienen cada parte comprimida; la forma ideal es una cadena colgante invertida.",
            "Un arco se sostiene por sí solo una vez que la piedra angular lo bloquea.",
          ],
        },
      ],
    },
    {
      title: "Fracaso y marcos",
      summary: "Grietas y por qué mandan los triángulos.",
      lessons: [
        {
          id: 'cracks',
          title: "Grietas y concentración de tensiones",
          summary: "¿Por qué se rompen las esquinas afiladas?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Concentración de tensiones",
              body: r`Si se tira de una placa con un agujero, la tensión cerca del borde del agujero es mucho mayor que la media: el "flujo" de fuerza tiene que apretarse alrededor de ella. Para un agujero elíptico de longitud $2a$ con radio de punta $\rho$, Charles Inglis descubrió en 1913 que la tensión máxima se multiplica por
$$K = 1 + 2\sqrt{\frac{a}{\rho}}$$
Cuanto más afilada sea la punta (pequeña $\rho$), mayor será la concentración. Una grieta es el agujero más agudo posible.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Embotar la grieta",
              prompt: r`Una grieta de 20 mm de largo (media longitud $a = 10$ mm) tiene una punta muy afilada. Los ingenieros detienen el crecimiento de grietas perforando un agujero en la punta, redondeándola. Elige el radio de la punta que reduzca el factor de concentración de tensión a **3**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 25, grid: 2, gridY: 5, height: 260, padL: 48, axes: { xlabel: "radio de punta ρ (mm)", ylabel: 'K' },
                params: { rho: { min: 0.1, max: 12, step: 0.1, value: 0.2, slider: false } },
                curves: [{ f: (x) => 1 + 2 * Math.sqrt(10 / x), from: () => 0.15, color: 'violet', width: 3 }, { f: () => 3, color: 'teal', dash: true, width: 2 }],
                points: [{ x: (p) => p.rho, y: (p) => Math.min(25, 1 + 2 * Math.sqrt(10 / p.rho)), drag: { x: 'rho' }, color: 'coral' }],
                readout: (p) => r`$K = 1 + 2\sqrt{10/${p.rho.toFixed(1)}} = ${(1 + 2 * Math.sqrt(10 / p.rho)).toFixed(2)}$`,
                goal: (p) => Math.abs(1 + 2 * Math.sqrt(10 / p.rho) - 3) < 0.02,
                hint: r`$K = 3$ necesita $\sqrt{a/\rho} = 1$.`,
                solution: { rho: 10 },
              },
              explain: r`$K = 3$ cuando $\rho = a = 10$ mm: un agujero circular. Una grieta fuerte podría tener un $K$ de 20 o más; redondearlo reduce la tensión máxima en un factor de 7. Se perforan agujeros para "tapar grietas" en los revestimientos de los aviones, en las vigas de los puentes e incluso en los parabrisas agrietados.`,
            },
            {
              type: 'mcq',
              title: "Ventanas cuadradas",
              prompt: r`En 1954, dos aviones De Havilland Comet se rompieron en pleno vuelo. Los investigadores atribuyeron las fallas a la fatiga del metal cerca de las esquinas de los recortes cuadrados en el fuselaje. ¿Qué cambió en los aviones de pasajeros posteriores?`,
              choices: [
                { t: "Las ventanas tienen esquinas redondeadas, lo que reduce la concentración de tensiones", ok: true },
                { t: "Windows se eliminó por completo", why: "Los pasajeros todavía tienen ventanas; sus esquinas se redondearon." },
                { t: "Vidrio más grueso", why: "El problema era el metal alrededor de la abertura, donde la tensión se concentraba en las esquinas afiladas." },
              ],
              explain: r`Las esquinas concentraban las tensiones. Con los ciclos de presurización, las grietas crecieron por fatiga en esas zonas. Redondear las esquinas reduce esa concentración.`,
            },
            {
              type: 'numeric',
              title: "Una punta afilada",
              prompt: r`Un agujero elíptico multiplica la tensión en su punta por aproximadamente $1 + \frac{2a}{b}$, donde $a$ es su mitad de longitud y $b$ su mitad de ancho. Para una grieta de 10 mm de largo ($a = 5$ mm) y sólo 0,1 mm de ancho ($b = 0.05$ mm), ¿cuál es el factor?`,
              unit: '×',
              answer: 1 + 2 * 5 / 0.05,
              wrong: [{ v: 101, why: r`Comprueba la mitad del ancho: $b = 0.05$ mm, entonces $2a/b = 200$.` }],
              explain: r`$1 + \frac{2 \times 5}{0.05} = 201$: la punta siente 200 veces la tensión promedio. Es por eso que los ingenieros perforan un pequeño agujero redondo al final de una grieta para mitigarla, y por eso el vidrio se rompe tan fácilmente una vez rayado.`,
            },
            {
              type: 'mcq',
              title: "Deteniendo una grieta",
              prompt: r`A veces, los ingenieros detienen una grieta creciente en una placa de metal perforando un pequeño agujero en su punta. ¿Por qué funciona eso?`,
              choices: [
                { t: r`Reemplaza la punta afilada por una redondeada, lo que reduce en gran medida la concentración de tensión.`, ok: true },
                { t: r`Elimina el metal agrietado.`, why: r`Sólo se elimina una pequeña parte; la clave es la punta más redonda.` },
                { t: r`Deja entrar aire para enfriar el metal.`, why: r`La temperatura no es el punto; la curvatura de la punta es.` },
              ],
              explain: r`La concentración de tensiones crece como $\sqrt{a/\rho}$, donde $\rho$ es el radio de la punta. Un agujero perforado hace que $\rho$ sea cientos de veces más grande. El mismo principio explica por qué las ventanas de los aviones tienen esquinas redondeadas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un crujido agudo",
              prompt: r`Una grieta con una longitud media de 4 mm tiene un radio en la punta de 0,01 mm. ¿Cuál es su factor de concentración de tensiones? (Número entero más cercano).`,
              answer: Math.round(1 + 2 * Math.sqrt(4 / 0.01)),
              tol: 0.6,
              wrong: [{ v: 40, why: r`$K = 1 + 2\sqrt{400} = 1 + 40$.` }, { v: 401, why: "Saca la raíz cuadrada de a/ρ antes de multiplicar por 2." }],
              explain: r`$K = 1 + 2\sqrt{\frac{4}{0.01}} = 1 + 2 \times 20 = 41$. Una carga modesta se vuelve 41 veces mayor en la punta: así se forman pequeñas grietas y por qué el vidrio se raya antes de romperse.`,
            },
          ],
          recap: [
            "Los agujeros y grietas concentran la tensión en sus bordes.",
            r`Español: $K = 1 + 2\sqrt{a/\rho}$: las puntas afiladas son peligrosas.`,
            "Redondear las esquinas y perforar orificios para tapar grietas reduce la tensión máxima.",
          ],
        },
        {
          id: 'trusses',
          title: "Triángulos y armaduras",
          summary: "El único polígono rígido.",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Los cuadrados se tambalean, los triángulos no.",
              body: r`Une cuatro barras con bisagras formando un cuadrado y empuja una esquina: se colapsa formando un rombo. Un triángulo de tres barras articuladas no puede cambiar de forma en absoluto, porque las longitudes de tres lados fijan un triángulo por completo (congruencia SSS).

Por eso los puentes, las grúas, los techos y los marcos de las bicicletas se construyen a partir de triángulos: **vigas**. Cada barra se tira o empuja a lo largo de su longitud, sin doblarse, por lo que los miembros delgados pueden soportar grandes cargas.`,
            },
            { /*anim:materials*/
              type: 'explain',
              kicker: "Explora",
              title: "Empuja en la esquina",
              body: r`Tres marcos hechos de barras rígidas unidas por **bisagras** (pasadores que permiten que las barras giren libremente). El mismo empuje lateral mueve la esquina superior de cada uno.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.4, xmax: 11.4, ymin: -0.9, ymax: 3.6, grid: false, axes: false,
                animate: { param: 't', speed: 1.4, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const pw = (1 - Math.cos(p.t)) / 2, sh = 0.9 * pw, els = [];
                  const X = ([x, y]) => [plot.X(x), plot.Y(y)];
                  const bar = (a, b, col = 'ink') => { const [x1, y1] = X(a), [x2, y2] = X(b); return s('line', { x1, y1, x2, y2, stroke: `var(--${col})`, 'stroke-width': 5, 'stroke-linecap': 'round' }); };
                  const pin = (a) => { const [x, y] = X(a); return s('circle', { cx: x, cy: y, r: 6, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2.5 }); };
                  const ground = (x0, x1) => s('line', { x1: plot.X(x0), x2: plot.X(x1), y1: plot.Y(-0.12), y2: plot.Y(-0.12), stroke: 'var(--axis)', 'stroke-width': 2 });
                  const push = (pt) => { const [x, y] = X(pt); return s('path', { d: `M${x - 46} ${y}h30m0 -7l12 7l-12 7z`, fill: 'var(--coral)', stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-linejoin': 'round', opacity: 0.25 + 0.75 * pw }); };
                  const lab = (x, text) => s('text', { x: plot.X(x), y: plot.Y(-0.62), 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--ink-2)', text });
                  // 1. a square: the top slides sideways, the bars keep their lengths
                  const ang = Math.asin(Math.max(-0.95, Math.min(0.95, sh / 2.6))), A = [0.6, 0], B = [3.2, 0], C = [3.2 + 2.6 * Math.sin(ang), 2.6 * Math.cos(ang)], D = [0.6 + 2.6 * Math.sin(ang), 2.6 * Math.cos(ang)];
                  els.push(ground(0, 3.8), bar(A, B), bar(B, C), bar(C, D), bar(D, A), pin(A), pin(B), pin(C), pin(D), push(D), lab(1.9, "cuadrado: se tambalea"));
                  // 2. a triangle: rigid
                  const E = [4.5, 0], F = [7.1, 0], G = [5.8, 2.6 * Math.cos(0)];
                  els.push(ground(4.0, 7.6), bar(E, F), bar(F, G), bar(G, E), pin(E), pin(F), pin(G), push(G), lab(5.8, "triangulo: rígido"));
                  // 3. a square with one diagonal: two triangles, rigid
                  const H = [8.4, 0], I = [11, 0], J = [11, 2.6], K = [8.4, 2.6];
                  els.push(ground(7.9, 11.4), bar(H, I), bar(I, J), bar(J, K), bar(K, H), bar(H, J, 'teal'), pin(H), pin(I), pin(J), pin(K), push(K), lab(9.7, "arriostrado: rígido"));
                  return els;
                },
              },
              after: r`Cuatro barras con bisagras pueden cambiar de forma sin que ninguna barra cambie de longitud: el cuadrado se colapsa formando un paralelogramo. Tres barras no pueden: las longitudes de tres lados fijan completamente los ángulos de un triángulo (esa es la regla SSS de la geometría). Añade una diagonal y el cuadrado se convertirá en dos triángulos y quedará fijo. Puentes, grúas, vigas de techo y cuadros de bicicletas se construyen a partir de triángulos exactamente por esta razón.`,
            },
            {
              type: 'mcq',
              title: "Apuntalando una puerta",
              prompt: r`Una puerta de madera rectangular se hunde con el tiempo. ¿Cuál es la mejor solución?`,
              choices: [
                { t: "Añade un tirante diagonal, dividiendo el rectángulo en dos triángulos.", ok: true },
                { t: "Utiliza barras horizontales más gruesas", why: "Las barras más gruesas ayudan un poco, pero un rectángulo con uniones en forma de bisagra aún puede cortarse. Una diagonal lo hace rígido." },
                { t: "Agrega otra barra vertical en el medio.", why: "Esto forma dos rectángulos más pequeños, que aún pueden cortarse." },
              ],
              explain: r`Una diagonal convierte el rectángulo en dos triángulos. Colóquelo desde la parte inferior del lado de las bisagras hasta la parte superior del lado del pestillo y se aprieta (en compresión) cuando la puerta intenta hundirse.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas barras?",
              prompt: r`Una estructura plana con juntas $j$ necesita al menos barras $2j - 3$ para ser rígida. ¿Cuántas barras necesita una armadura rígida con 6 uniones?`,
              unit: "barras",
              answer: 9,
              wrong: [{ v: 12, why: r`$2 \times 6 - 3 = 9$.` }, { v: 6, why: "Muy pocos: un anillo de barras de 6 lados se tambalearía libremente." }],
              explain: r`$2 \times 6 - 3 = 9$. Cada articulación tiene 2 formas de moverse (en el plano), y todo el marco puede deslizarse o girar como una unidad de 3 maneras, por lo que se necesitan barras $2j - 3$ para bloquearlo. Una cadena de triángulos cumple exactamente con esta cuenta.`,
            },
            {
              type: 'numeric',
              title: "Fuerzas en las barras",
              widget: {
                kind: 'figure', h: 270, label: "Dos barras a 60° se encuentran en una unión superior, con un peso de 1000 N colgando de ellas.", maxWidth: 440,
                draw: () => {
                  const g = 240, A = [190, g], B = [410, g], T = [300, g - 110 * Math.tan(Math.PI / 3)];
                  return [...Dw.ground(120, 480, g + 8), Dw.seg(A, T, { color: 'blue', width: 8 }), Dw.seg(B, T, { color: 'blue', width: 8 }), ...Dw.point(T, '', { r: 7 }),
                    ...Dw.angle(A, B, T, { r: 34, text: '60°', color: 'amber', lr: 54 }), ...Dw.angle(B, T, A, { r: 34, text: '60°', color: 'amber', lr: 54 }),
                    Dw.seg(T, [300, 140], { width: 2 }), Dw.box(278, 140, 44, 34, 'ink-3', { rx: 4 }), Dw.label(332, 166, '1,000 N', { size: 14, anchor: 'start' }),
                    Dw.label(214, 120, 'F', { size: 17, color: 'blue', italic: true }), Dw.label(386, 120, 'F', { size: 17, color: 'blue', italic: true })];
                },
              },
              prompt: r`Un peso de 1000 N cuelga de la unión superior de dos barras, cada una de las cuales tiene una pendiente pronunciada en $60°$ por encima de la horizontal. Cada barra empuja a lo largo de su longitud con una fuerza $F$ tal que $2F\sin 60° = 1000$ N. ¿Qué es $F$? (Newton más cercano).`,
              unit: 'N',
              answer: 1000 / (2 * Math.sin(Math.PI / 3)),
              tol: 1,
              wrong: [{ v: 500, why: r`Eso sería correcto para barras verticales. Estos se inclinan, por lo que solo $\sin 60° \approx 0.866$ de cada empujón es hacia arriba: $F = \frac{1000}{2 \times 0.866}$.` }],
              explain: r`$F = \frac{1000}{2 \times 0.866} \approx 577$ N, sólo un poco más de la mitad del peso, porque las barras empinadas apuntan casi hacia arriba. Aplánelos y la fuerza aumentará rápidamente, como lo muestra el siguiente paso: es por eso que las armaduras del techo no se hacen demasiado planas.`,
            },
            {
              type: 'interactive',
              title: "Más empinado es más fácil",
              body: r`Una carga de 1000 N cuelga del vértice de dos barras que tienen una pendiente en el ángulo $\theta$. Cada barra lleva $F = \frac{W}{2\sin\theta}$. Encuentra el ángulo en el que cada barra soporta exactamente la carga misma, 1000 N.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.5, xmax: 4.5, ymin: -0.5, ymax: 4, grid: false, axes: false, maxWidth: 420,
                params: { th: { min: 10, max: 80, step: 1, value: 45, label: "ángulo de barra", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => { const t = (p.th * Math.PI) / 180, L = 3.5, top = [0, L * Math.sin(t)], F = 1000 / (2 * Math.sin(t)); const col = F > 1500 ? 'var(--coral)' : 'var(--teal)'; return [s('line', { x1: plot.X(-L * Math.cos(t)), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(top[1]), stroke: col, 'stroke-width': 6 }), s('line', { x1: plot.X(L * Math.cos(t)), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(top[1]), stroke: col, 'stroke-width': 6 }), s('line', { x1: plot.X(-4.5), x2: plot.X(4.5), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 }), s('rect', { x: plot.X(-0.3), y: plot.Y(top[1] - 0.15), width: plot.X(0.6) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), class: 'fl-ink' })]; },
                readout: (p) => `fuerza en cada barra: **${(1000 / (2 * Math.sin((p.th * Math.PI) / 180))).toFixed(0)} N**`,
                goal: (p) => p.th === 30,
                hint: "Necesitas $2\\sin\\theta = 1$.",
                solution: { th: 30 },
              },
              explain: r`En $30°$, $\sin\theta = \frac12$ y cada barra soporta 1.000 N. En $10°$ la fuerza aumenta a casi 2.900 N: las armaduras poco profundas multiplican las fuerzas, razón por la cual los tendederos se comban y por qué una cuerda tensa no se puede tirar perfectamente recta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Tirado o empujado?",
              prompt: r`Una armadura de puente simple se hunde ligeramente bajo una carga en el medio. ¿Qué miembros están en tensión?`,
              choices: [
                { t: "La cuerda inferior (las barras horizontales inferiores)", ok: true },
                { t: "El acorde superior", why: "Como una viga, la parte superior se aprieta (compresión) y la parte inferior se estira (tensión)." },
                { t: "Todos ellos por igual", why: "Diferentes miembros llevan diferentes fuerzas; la cuerda inferior se estira a medida que la armadura se hunde." },
              ],
              explain: r`Una armadura se comporta como una viga de gran altura: la cuerda superior se comprime y la cuerda inferior se estira. Es por eso que los cordones inferiores pueden ser barras de acero delgadas o incluso cables, mientras que los cordones superiores son más gruesos para resistir el pandeo.`,
            },
          ],
          recap: [
            "Los triángulos son los únicos polígonos rígidos con esquinas articuladas.",
            r`Una armadura plana rígida necesita al menos barras $2j - 3$.`,
            "En una armadura cargada, los miembros superiores se comprimen y los inferiores se estiran.",
          ],
        },
      ],
    },
  ],
};
