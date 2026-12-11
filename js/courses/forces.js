import { fix } from '../lib/svg.js';
import { label, box, seg, dot, pointer, poly, ground, circle, angle, curve } from '../lib/draw.js';

// a person on bathroom scales inside a lift; N and a in newtons and m/s² (a > 0 is up)
const liftFig = ({ N, a, note }) => {
  const cx = 230, foot = 230, els = [
    box(130, 30, 200, 230, 'surface-2', { rx: 6, stroke: 'ink-3' }), seg([230, 0], [230, 30], { width: 3 }),
    box(195, foot, 70, 12, 'ink-3', { rx: 3 }), label(230, 280, "escala", { size: 13, color: 'ink-2' }),
    circle([cx, 82], 17, { fill: 'amber', stroke: 'ink', width: 2.5 }), box(cx - 20, 101, 40, 70, 'amber', { soft: true, stroke: 'ink', rx: 10 }),
    seg([cx - 10, 171], [cx - 12, foot], { width: 6 }), seg([cx + 10, 171], [cx + 12, foot], { width: 6 }),
    pointer(cx - 46, 150, cx - 46, 150 + 98, 'violet', 4), label(cx - 56, 214, "mg de peso", { size: 14, anchor: 'end', color: 'violet' }),
  ];
  if (N) els.push(pointer(cx + 46, 214, cx + 46, 214 - N / 5, 'teal', 4), label(cx + 56, 214 - N / 10 + 5, `N = ${N} N`, { size: 14, anchor: 'start', color: 'teal' }));
  if (a) els.push(pointer(400, a > 0 ? 190 : 110, 400, a > 0 ? 110 : 190, 'amber', 5), label(412, 155, `a = ${Math.abs(a)} m/s² ${a > 0 ? "arriba" : "abajo"}`, { size: 14, anchor: 'start' }));
  else els.push(label(412, 155, "no acelerar", { size: 14, anchor: 'start', color: 'ink-2' }));
  if (note) els.push(label(300, 24, note, { size: 15 }));
  return els;
};

const r = String.raw;
const G = 9.8;
const f2 = (v) => (Math.round(v * 100) / 100).toString();
const rad = (d) => (d * Math.PI) / 180;

export default {
  id: 'forces',
  subject: 'physics',
  title: "Fuerzas y leyes de Newton",
  level: "Básico",
  cover: 'forces',
  tagline: "Por qué las cosas arrancan, se detienen y giran: empujones, tirones, fricción, rampas, resortes y poleas.",
  description: r`Empuja bloques, inclina rampas y sube en ascensores para descubrir las tres leyes de Newton. Aprenda a dibujar diagramas de cuerpo libre, predecir aceleraciones con $F = ma$, controlar la fricción, medir resortes, conectar objetos con cuerdas y poleas y equilibrar fuerzas como un ingeniero.`,
  prereq: "Movimiento",
  chapters: [
    {
      title: "Las tres leyes de Newton",
      summary: "Inercia, F = ma y acción-reacción.",
      lessons: [
        {
          id: 'inertia',
          title: "Inercia",
          summary: "El movimiento no necesita un empujón",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              title: "Empuja y luego suelta",
              body: r`Este bloque se asienta sobre hielo sin fricción. Pulsa **Reproducir**: una presión de 10 N actúa durante **solo 1 segundo** y luego se detiene. Mira el gráfico de velocidad después de que finalice el empujón.`,
              widget: {
                kind: 'forces', m: 2, F: 10, muS: 0, muK: 0, pushTime: 1, T: 4, show: ['applied'], scale: 6, vgraph: { ymin: 0, ymax: 8, step: 2 },
                readout: ({ v, t }) => (t <= 1 ? r`Empujando… $\;v = ${fix(v, 2)}$ m/s` : r`No hay fuerza ahora. $\;v = ${fix(v, 2)}$m/s`),
                ready: true,
              },
              after: r`Durante el empujón, la velocidad aumenta. Después del empujón, se queda en 5 m/s. El bloque no necesita fuerza para **seguir** moviéndose, sólo para **cambiar** la forma en que se mueve.`,
            },
            {
              type: 'mcq',
              title: "La pista interminable",
              body: r`Imagina un disco de hockey deslizándose sobre hielo perfectamente liso y sin fricción que dura una eternidad. Tampoco hay aire.`,
              prompt: "¿Qué pasa con el disco?",
              choices: [
                { t: "Sigue deslizándose a la misma velocidad en línea recta.", ok: true },
                { t: "Se desacelera lentamente y se detiene.", why: "En hielo real, la fricción y el aire lo ralentizan. Quítelos y no quedará nada que pueda cambiar su movimiento." },
                { t: "se acelera", why: "Nada lo empuja hacia adelante, por lo que no puede ganar velocidad." },
                { t: "Se curva hacia un lado", why: "Nada lo empuja hacia los lados, por lo que su dirección no puede cambiar." },
              ],
              explain: r`Sin fricción ni aire, nada actúa sobre el disco para cambiar su movimiento. De modo que mantiene la misma velocidad y dirección para siempre.`,
            },
            { /*anim:forces*/
              type: 'explain',
              kicker: "Explora",
              title: "Las rampas de Galileo",
              body: r`Galileo encontró la inercia con un experimento mental. Una pelota rueda por una rampa lisa y sube por otra. Sin fricción, siempre vuelve a subir a la **altura desde la que empezó**. Haga la segunda rampa cada vez menos profunda. (Las alturas están estiradas para que sean más fáciles de ver).`,
              widget: {
                kind: 'graph', xmin: -2.3, xmax: 15.3, ymin: -0.25, ymax: 1.55, grid: false, axes: false, height: 250,
                animate: { param: 't', speed: 1, max: 16, autoplay: true },
                params: { b: { min: 0, max: 4, step: 1, value: 0, label: "segunda rampa", color: 'blue', format: (v) => ["empinado (30°)", "suave (15°)", "más suave (8°)", "muy gentil (4°)", "plano"][v] } },
                extra: ({ plot, p, s }) => {
                  const g = 9.8, H = 1, al = Math.PI / 6, be = ([30, 15, 8, 4, 0][p.b] * Math.PI) / 180, v = Math.sqrt(2 * g * H);
                  const t1 = Math.sqrt((2 * H) / Math.sin(al) / (g * Math.sin(al)));
                  const t2 = be > 0 ? v / (g * Math.sin(be)) : Infinity;
                  const T = 2 * (t1 + t2);
                  const tm = be > 0 ? p.t % T : p.t % 5.5;
                  // position along the track: s < 0 on the left ramp, s > 0 on the right
                  let pos;
                  if (tm < t1) pos = -(H / Math.sin(al)) + 0.5 * g * Math.sin(al) * tm * tm;
                  else if (tm < t1 + t2) { const u = tm - t1; pos = v * u - 0.5 * g * Math.sin(be) * u * u; }
                  else if (tm < t1 + 2 * t2) { const u = tm - t1 - t2; pos = (be > 0 ? H / Math.sin(be) : 0) - 0.5 * g * Math.sin(be) * u * u; }
                  else { const u = tm - t1 - 2 * t2; pos = -v * u + 0.5 * g * Math.sin(al) * u * u; }
                  const xy = pos < 0 ? [pos * Math.cos(al), -pos * Math.sin(al)] : [pos * Math.cos(be), pos * Math.sin(be)];
                  const L2 = be > 0 ? Math.min(16, 1.25 / Math.sin(be)) : 16;
                  const els = [];
                  els.push(s('line', { x1: plot.X(-2.3), x2: plot.X(15.3), y1: plot.Y(H), y2: plot.Y(H), stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }));
                  els.push(s('text', { x: plot.X(-0.2), y: plot.Y(H) - 8, class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--amber);font-weight:700', text: "altura inicial" }));
                  const track = `M${plot.X(-1.25 * Math.cos(al) / Math.sin(al))} ${plot.Y(1.25)} L${plot.X(0)} ${plot.Y(0)} L${plot.X(L2 * Math.cos(be))} ${plot.Y(L2 * Math.sin(be))}`;
                  els.push(s('path', { d: track, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  // the ball sits on the track; drawn in pixels so it stays round
                  const bx = plot.X(xy[0]), by = plot.Y(xy[1]), ang = Math.atan2(plot.Y(0) - plot.Y(pos < 0 ? Math.sin(al) : Math.sin(be)), Math.abs(plot.X(pos < 0 ? Math.cos(al) : Math.cos(be)) - plot.X(0)));
                  const sx = pos < 0 ? Math.sin(ang) : -Math.sin(ang), rr = 10;
                  els.push(s('circle', { cx: bx + rr * sx, cy: by - rr * Math.cos(ang), r: rr, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => (p.b < 4 ? `comienza 1 m hacia arriba: rueda ${fix(1 / Math.sin(([30, 15, 8, 4][p.b] * Math.PI) / 180), 1)} m por la segunda rampa antes de volver a esa altura` : "**plano**: nunca vuelve a su altura inicial, por lo que **nunca se detiene**"),
              },
              after: r`Cuanto menos profunda sea la segunda rampa, más lejos deberá rodar la pelota para volver a subir. Hazlo perfectamente plano y nada lo frenará: seguirá rodando para siempre. Galileo concluyó que el movimiento no necesita un empujón para continuar; sólo los **cambios** en movimiento necesitan una causa. Newton convirtió eso en su primera ley.`,
            },
            {
              type: 'explain',
              title: "La primera ley de Newton",
              body: r`::: key
Un objeto mantiene su velocidad (permaneciendo en reposo o moviéndose a velocidad constante en línea recta) a menos que un **fuerza neta** actúe sobre él.
:::

Esta tendencia a seguir haciendo lo que está haciendo se llama **inercia**.

Durante unos 2000 años, la gente siguió la idea de Aristóteles de que las cosas en movimiento necesitan un empujón constante. Eso coincide con la vida cotidiana, porque las cosas *si* se ralentizan. La idea de Galileo fue que la fricción es una fuerza invisible que detiene. Elimine la fricción y el movimiento simplemente continuará.`,
            },
            {
              type: 'mcq',
              title: "Motores apagados",
              body: r`Una nave espacial alejada de cualquier estrella o planeta navega a 1000 m/s. La tripulación apaga los motores.`,
              prompt: "¿Qué pasa después?",
              choices: [
                { t: "Sigue moviéndose a 1000 m/s", ok: true },
                { t: "Se desacelera gradualmente hasta detenerse.", why: "En el espacio vacío no hay fricción ni aire que lo frene." },
                { t: "Se detiene inmediatamente", why: "Apagar los motores elimina la fuerza que cambia su velocidad. No elimina la velocidad en sí." },
              ],
              explain: r`Sin fuerza neta, la velocidad no cambia. Las sondas Voyager, lanzadas en 1977, todavía están saliendo del sistema solar, décadas después de que se quemaran sus cohetes de lanzamiento.`,
            },
            {
              type: 'mcq',
              title: "Parada repentina",
              prompt: "¿Por qué los pasajeros se tambalean hacia adelante cuando un autobús frena repentinamente?",
              choices: [
                { t: "Sus cuerpos siguen avanzando mientras el autobús frena", ok: true },
                { t: "Una fuerza hacia adelante los empuja", why: "Nada te empuja hacia adelante. Tu cuerpo sigue adelante mientras el autobús (y el suelo bajo tus pies) reduce la velocidad." },
                { t: "El autobús los empuja hacia adelante.", why: "El autobús frena debajo de ti. No te está atrayendo." },
              ],
              explain: r`Tu cuerpo tiene inercia: sigue moviéndose a la vieja velocidad del autobús. El autobús se ralentiza debajo de ti, tan relativo al autobús que avanzas. Un cinturón de seguridad suministra la fuerza que **te ralentiza **también.`,
            },
            {
              type: 'multi',
              title: "¿Equilibrado o no?",
              prompt: "¿En qué situaciones el **fuerza neta** es cero? Selecciona todo lo que corresponda.",
              choices: [
                { t: "Un libro apoyado sobre una mesa.", ok: true },
                { t: "Un automóvil circula a una velocidad constante de 100 km/h en una carretera recta.", ok: true },
                { t: "Un paracaidista que cae a una velocidad constante (terminal).", ok: true },
                { t: "Una pelota en la cima de su vuelo.", why: "La gravedad todavía actúa sobre él y nada la equilibra. Por eso vuelve a bajar." },
                { t: "Un auto toma una curva con rapidez constante.", why: "Su dirección está cambiando, por lo que su velocidad está cambiando. Eso necesita un fuerza neta, apuntando hacia el centro de la curva." },
              ],
              explain: r`Cero fuerza neta significa **velocidad constante**: misma velocidad **y** misma dirección. El libro, el coche de crucero y el paracaidista a velocidad terminal califican, porque sus fuerzas se equilibran. La bola en la parte superior todavía acelera hacia abajo y el auto que toma la curva está cambiando de dirección.`,
            },
          ],
          recap: [
            "La velocidad de un objeto cambia sólo cuando un fuerza neta actúa sobre él (la primera ley).",
            "Moverse a velocidad constante no necesita fuerza neta. La fricción es lo que normalmente detiene las cosas.",
            "Cero fuerza neta significa velocidad constante Y dirección constante.",
          ],
        },
        {
          id: 'f-ma',
          title: "Segunda ley de Newton",
          summary: "Fuerza, masa y aceleración.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Empuja más fuerte, empuja más fuerte",
              body: r`Una fuerza constante empuja un bloque sobre hielo sin fricción. Prueba diferentes fuerzas y masas y observe qué tan rápido crece la velocidad.`,
              widget: {
                kind: 'forces', muS: 0, muK: 0, T: 3, show: ['applied'], scale: 5, vgraph: { ymin: 0, ymax: 15, step: 3 },
                params: {
                  F: { min: 0, max: 20, step: 1, value: 8, label: '$F$', color: 'blue', format: (v) => `${v} N` },
                  m: { min: 1, max: 8, step: 1, value: 2, label: '$m$', color: 'coral', format: (v) => `${v} kg` },
                },
              },
            },
            {
              type: 'mcq',
              title: "Haz una predicción",
              prompt: "Si duplicas la fuerza sobre el mismo bloque, ¿qué sucede con su aceleración?",
              cols: 2,
              choices: [
                { t: "se duplica", ok: true },
                { t: "se reduce a la mitad", why: "Más fuerza significa más aceleración, no menos." },
                { t: "sigue igual", why: "Pruébelo en la simulación: una fuerza mayor hace que el gráfico de velocidad sea más pronunciado." },
                { t: "Se cuadriplica", why: "La aceleración crece en proporción a la fuerza: el doble de fuerza da el doble de aceleración." },
              ],
              explain: r`La aceleración es proporcional a la fuerza: $a \propto F$. Y para una fuerza fija, duplicar la masa **reduce a la mitad** la aceleración: $a \propto 1/m$.`,
            },
            {
              type: 'explain',
              title: "Segunda ley de Newton",
              body: r`Pon ambos juntos:
$$F_\text{neta} = m\,a$$

La fuerza **neta** (todas las fuerzas sumadas, con dirección) es igual a la masa multiplicada por la aceleración.

La unidad de fuerza es el **newton**: 1 N es la fuerza que le da a 1 kg una aceleración de 1 m/s². Entonces $1\text{ N} = 1\text{ kg}\cdot\text{m/s}^2$. Una manzana pesa alrededor de 1 N.`,
            },
            {
              type: 'numeric',
              title: "Coche",
              prompt: "Un automóvil de 1200 kg acelera a 2,5 m/s². ¿Qué fuerza neta actúa sobre él?",
              unit: 'N',
              answer: 3000,
              wrong: [
                { v: 480, why: r`Ese es $m / a$. Utilice $F = m \times a$.` },
                { v: 1202.5, why: "Multiplica la masa por la aceleración. No los agregues." },
              ],
              explain: r`$F = ma = 1200 \times 2.5 = 3000$ N.`,
            },
            {
              type: 'interactive',
              title: "Alcanza la velocidad objetivo",
              body: r`El bloque tiene una masa de 3 kg y se asienta sobre hielo sin fricción. Elige una fuerza que alcance exactamente **6 m/s** después de 3 segundos. Luego presione **Reproducir**.`,
              widget: {
                kind: 'forces', m: 3, muS: 0, muK: 0, T: 3, show: ['applied'], scale: 6, vgraph: { ymin: 0, ymax: 12, step: 2 },
                params: { F: { min: 0, max: 12, step: 1, value: 3, label: '$F$', color: 'blue', format: (v) => `${v} N` } },
                needRun: true,
                goal: (p, st) => (p.F === 6 ? true : { ok: false, msg: `Con ${p.F} N el bloque alcanzó ${f2((p.F / 3) * 3)} m/s.` }),
                solution: { F: 6 },
              },
              explain: r`Para alcanzar 6 m/s en 3 s necesitas $a = 6/3 = 2$ m/s². Entonces $F = ma = 3 \times 2 = 6$ N.`,
            },
            {
              type: 'numeric',
              title: "Tira y afloja",
              body: r`Un bloque de 2 kg sobre hielo sin fricción se tira 10 N hacia la derecha y 4 N hacia la izquierda.`,
              prompt: "¿Cuál es el tamaño de su aceleración?",
              unit: 'm/s²',
              answer: 3,
              wrong: [
                { v: 7, why: r`Las fuerzas apuntan en direcciones opuestas, por lo que se cancelan parcialmente: $10 - 4$, no $10 + 4$.` },
                { v: 5, why: "Eso ignora el tirón 4 N hacia la izquierda. Utilice la fuerza *neta*." },
                { v: 6, why: r`El fuerza neta es 6 N. Divide por la masa para obtener la aceleración.` },
              ],
              explain: r`fuerza neta: $10 - 4 = 6$ N a la derecha. Entonces $a = F_\text{neta}/m = 6/2 = 3$ m/s², a la derecha.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rebozar",
              body: r`Una pelota de béisbol de 0,15 kg pasa del reposo a 40 m/s en 0,005 s cuando abandona el bate.`,
              prompt: "¿Qué fuerza promedio ejerce el bate?",
              unit: 'N',
              answer: 1200,
              wrong: [
                { v: 6, why: r`Ese es $m \times v$. Primero necesitas la aceleración: $a = \Delta v / \Delta t$.` },
                { v: 8000, why: "Esa es la aceleración, en m/s². Ahora multiplica por la masa." },
              ],
              explain: r`$a = \frac{\Delta v}{\Delta t} = \frac{40}{0.005} = 8000$ m/s². Luego $F = ma = 0.15 \times 8000 = 1200$ N. Eso es más que el peso de una persona de 120 kg, pero sólo dura unas milésimas de segundo.`,
            },
          ],
          recap: [
            r`$F_\text{neta} = ma$: la aceleración es proporcional al fuerza neta e inversamente proporcional a la masa.`,
            r`1 N = 1 kg·m/s².`,
            "Suma fuerzas con sus direcciones antes de usar F = ma.",
          ],
        },
        {
          id: 'action-reaction',
          title: "Acción y reacción",
          summary: "Las fuerzas vienen en pares",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "La tercera ley de Newton",
              body: r`::: key
Si el objeto A empuja al objeto B, entonces B empuja a A con una fuerza del **mismo tamaño** en la **dirección opuesta**.
:::

Las dos fuerzas en un par:
- son siempre del mismo tipo (contacto con contacto, gravedad con gravedad),
- actúa sobre objetos **diferentes**, para que nunca se cancelen entre sí.

Empujas una pared y la pared te empuja a ti. Caminas empujando el suelo hacia atrás y el suelo te empuja hacia adelante.`,
            },
            {
              type: 'mcq',
              title: "Salpicar",
              body: r`Un camión de mudanzas atropella a un mosquito.`,
              prompt: "¿Cuál siente la mayor fuerza durante la colisión?",
              choices: [
                { t: "Sienten fuerzas del mismo tamaño.", ok: true },
                { t: "el mosquito", why: "El mosquito sale peor parado, pero eso se debe a su pequeña masa, no a una fuerza mayor." },
                { t: "el camion", why: "El camión es más grande, pero eso no significa que ejerza una fuerza mayor. Las fuerzas son un par emparejado." },
              ],
              explain: r`El camión empuja al mosquito y el mosquito empuja al camión hacia atrás **con la misma fuerza**. Pero $a = F/m$: la misma fuerza sobre una masa diminuta produce una enorme aceleración (splat), mientras que el cambio de velocidad del camión es demasiado pequeño para notarlo.`,
            },
            {
              type: 'mcq',
              title: "Encontrar el socio",
              body: r`Una manzana se encuentra sobre una mesa. Una fuerza sobre ella es: **La gravedad de la Tierra tira la manzana hacia abajo.**`,
              prompt: "¿Cuál es el socio de la tercera ley de esa fuerza?",
              choices: [
                { t: "La gravedad de la manzana levanta la Tierra", ok: true },
                { t: "La mesa empuja la manzana hacia arriba.", why: "Esa fuerza es real y tiene el mismo tamaño aquí, pero actúa sobre el mismo objeto (la manzana) y es una fuerza de contacto, no de gravedad. No es el socio." },
                { t: "La manzana empuja hacia abajo sobre la mesa.", why: "Ese es el compañero del empuje hacia arriba de la mesa, una fuerza de contacto. La compañera de la gravedad tiene que ser la gravedad." },
              ],
              explain: r`Los pares de la tercera ley intercambian los roles de los dos objetos: "La Tierra atrae a la manzana" se empareja con "La manzana atrae a la Tierra", con el mismo tamaño y el mismo tipo de fuerza. La aceleración de la Tierra debido a esa atracción es inimaginablemente pequeña debido a que la masa de la Tierra es muy grande.`,
            },
            {
              type: 'mcq',
              title: "El caballo y el carro.",
              body: r`Un caballo tira de un carro. Según la tercera ley, el carro tira del caballo con la misma fuerza.`,
              prompt: "Entonces, ¿cómo podrán empezar a moverse?",
              choices: [
                { t: "Las dos fuerzas actúan sobre objetos diferentes y el suelo empuja al caballo hacia adelante con más fuerza que el carro lo empuja hacia atrás.", ok: true },
                { t: "El caballo tira un poco más fuerte de lo que tira el carro hacia atrás.", why: "El par de la tercera ley siempre es exactamente igual, incluso cuando las cosas se aceleran." },
                { t: "Las fuerzas se cancelan, por lo que no pueden moverse. Los carros realmente se mueven debido al impulso.", why: "Las fuerzas de la tercera ley actúan sobre objetos diferentes, por lo que no pueden anularse entre sí." },
              ],
              explain: r`Para saber si el **caballo** acelera, solo suma las fuerzas **sobre el caballo**. El carro lo tira hacia atrás, pero el suelo lo empuja hacia adelante (el caballo empuja el suelo hacia atrás con sus cascos). Si el empuje del suelo es mayor, el caballo acelera.

El par "caballo tira del carro / carro tira del caballo" nunca se cancela, porque las dos fuerzas actúan sobre cosas diferentes.`,
            },
            {
              type: 'mcq',
              title: "Cohetes en el espacio",
              prompt: "¿Cómo puede un cohete acelerar en el espacio vacío, donde no hay nada contra qué empujarse?",
              choices: [
                { t: "Empuja los gases de escape calientes hacia atrás y el gas empuja el cohete hacia adelante.", ok: true },
                { t: "No puede, los cohetes sólo funcionan dentro de una atmósfera.", why: "Los cohetes funcionan en el vacío. De hecho, funcionan un poco mejor allí, sin aire en el camino." },
                { t: "El escape empuja contra el aire detrás de él.", why: "No hay aire en el espacio. El cohete empuja su propio escape." },
              ],
              explain: r`El cohete lanza masa (el escape) hacia atrás a gran velocidad. Según la tercera ley, el escape empuja el cohete hacia adelante. Es la misma razón por la que un patinador rueda hacia atrás después de lanzar una pelota pesada hacia adelante.`,
            },
            {
              type: 'numeric',
              title: "Patinadores",
              body: r`Alice (50 kg) y Bob (75 kg) están parados sobre hielo sin fricción. Alice empuja a Bob con una fuerza de 150 N.`,
              prompt: "¿Cuál es el tamaño de la aceleración de Alice?",
              unit: 'm/s²',
              answer: 3,
              wrong: [
                { v: 2, why: "Esa es la aceleración de Bob. Alice siente los mismos 150 N, pero tiene una masa diferente." },
                { v: 0, why: "Bob empuja a Alice con 150 N, por lo que ella también acelera." },
                { v: 1.2, why: r`Así es $150 / 125$, como si los dos patinadores fueran un solo objeto. Cada patinador se mueve por separado.` },
              ],
              explain: r`Bob empuja a Alice hacia atrás con 150 N (tercera ley). Entonces $a_\text{Alicia} = 150/50 = 3$ m/s², mientras que $a_\text{Bob} = 150/75 = 2$ m/s². Misma fuerza, diferentes masas, diferentes aceleraciones, en direcciones opuestas.`,
            },
            {
              type: 'interactive',
              title: "Separar",
              body: r`Dos patinadores se empujan. Las fuerzas son iguales y opuestas, por lo que cada una gana el mismo impulso. Establezca la masa del segundo patinador de modo que el patinador de 50 kg se mueva **tres veces más rápido**.`,
              widget: {
                kind: 'graph', xmin: -10, xmax: 10, ymin: -1, ymax: 2, grid: false, axes: false, height: 160,
                params: { m: { min: 25, max: 200, step: 5, value: 80, label: "masa del segundo patinador", color: 'coral', format: (v) => `${v} kg` } },
                extra: ({ plot, p, s, arrow }) => { const v1 = 300 / 50, v2 = 300 / p.m; return [s('circle', { cx: plot.X(-1), cy: plot.Y(0.6), r: 14, class: 'fl-blue' }), s('circle', { cx: plot.X(1), cy: plot.Y(0.6), r: 10 + p.m / 12, class: 'fl-coral' }), arrow(plot.X(-1.5), plot.Y(0.6), plot.X(-1.5 - v1), plot.Y(0.6), { color: 'var(--blue)', width: 4 }), arrow(plot.X(1.5 + p.m / 80), plot.Y(0.6), plot.X(1.5 + p.m / 80 + v2), plot.Y(0.6), { color: 'var(--coral)', width: 4 }), s('text', { x: plot.X(-1), y: plot.Y(-0.4), 'text-anchor': 'middle', class: 'tick', text: '50 kg' })]; },
                readout: (p) => `velocidades: patinador de 50 kg **${(300 / 50).toFixed(2)} m/s**, patinador de ${p.m} kg **${(300 / p.m).toFixed(2)} m/s** (mismo empuje, impulso 300 kg·m/s en cada sentido)`,
                goal: (p) => p.m === 150,
                hint: "Momento igual significa que la velocidad es inversamente proporcional a la masa.",
                solution: { m: 150 },
              },
              explain: r`Con 150 kg, el equilibrio Momenta $50 \times 6 = 150 \times 2$: el patinador más ligero se mueve 3 veces más rápido. Las fuerzas sobre los dos son iguales, pero la misma fuerza le da a un cuerpo más liviano una mayor aceleración.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una pareja tentadora",
              body: r`Un libro descansa sobre una mesa. Su peso (20 N, abajo) y el fuerza normal de la mesa (20 N, arriba) son iguales y opuestos.`,
              prompt: "¿Son un par de tercera ley?",
              choices: [
                { t: "No: ambos actúan sobre el libro y son iguales porque el libro no se acelera.", ok: true },
                { t: "Sí: son iguales y opuestos.", why: "Ser iguales y opuestos no es suficiente. Un par de la tercera ley actúa sobre dos objetos *diferentes*, y ambos actúan sobre el libro." },
                { t: "Sí, pero sólo mientras el libro está en reposo.", why: "Nunca son un par de tercera ley. Simplemente se equilibran cuando el libro no se acelera." },
              ],
              explain: r`Ambas fuerzas actúan sobre el **mismo** objeto, por lo que no son un par de la tercera ley. Son iguales sólo porque la aceleración del libro es cero (primera ley). En un ascensor que acelera *no* serían iguales.

Los verdaderos socios son: la Tierra tira del libro ↔ el libro tira de la Tierra y la mesa empuja el libro hacia arriba ↔ el libro empuja la mesa hacia abajo.`,
            },
          ],
          recap: [
            "Las fuerzas vienen en pares: A sobre B y B sobre A, con el mismo tamaño y direcciones opuestas.",
            "Las dos fuerzas de un par actúan sobre objetos diferentes, por lo que nunca se cancelan entre sí.",
            "Para predecir el movimiento de un objeto, sume sólo las fuerzas que actúan sobre ese objeto.",
          ],
        },
      ],
    },
    {
      title: "Fuerzas en acción",
      summary: "Peso, fricción y rampas.",
      lessons: [
        {
          id: 'weight-normal',
          title: "Peso y fuerza normal",
          summary: "Diagramas de cuerpo libre y ascensores.",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "La masa y el peso son diferentes.",
              body: r`- **Masa** (kg) mide cuánta materia tiene algo y qué tan difícil es acelerarlo. Es lo mismo en todas partes.
- **Peso** (N) es la fuerza de gravedad sobre él: $W = mg$. Depende de dónde estés.

En la Luna, $g \approx 1.6$ m/s², por lo que la misma persona de 60 kg pesa sólo unos 96 N, pero es igualmente difícil empujarla hacia los lados.`,
            },
            {
              type: 'numeric',
              title: "Masa versus peso",
              prompt: r`Una persona tiene una masa de 60 kg. ¿Cuál es su peso en la Tierra? (Utilice $g = 9.8$ m/s².)`,
              unit: 'N',
              answer: 588,
              tol: 0.5,
              wrong: [
                { v: 60, why: "Esa es la masa, en kg. El peso es una fuerza, medida en newtons." },
                { v: 6.12, tol: 0.05, why: r`Multiplica por $g$, no divida: $W = mg$.` },
              ],
              explain: r`$W = mg = 60 \times 9.8 = 588$ N.`,
            },
            {
              type: 'explain',
              title: "Diagramas de cuerpo libre",
              body: r`Un **diagrama de cuerpo libre** muestra **todas** las fuerzas sobre **un** objeto, dibujadas como flechas desde el objeto.

Para una caja que descansa sobre el piso hay dos fuerzas: su {violet:peso} tirando hacia abajo y la {teal:fuerza normal} desde el piso empujando hacia arriba. "Normal" significa perpendicular: las superficies se separan de sí mismas.`,
              widget: { kind: 'forces', m: 5, F: 0, show: ['weight', 'normal'], scale: 1.6, height: 330, T: 1, ready: true, readout: () => r`En reposo: $N = W = mg = 49$ N, entonces $F_\text{neta} = 0$` },
              after: r`La caja no acelera, por lo que las fuerzas se equilibran: $N = W$. Pero $N$ no *siempre* es igual a $W$. Mira lo que sucede en un ascensor.`,
            },
            {
              type: 'mcq',
              title: "Ascensor subiendo",
              body: r`Estás parado en una báscula de baño en un ascensor. La escala muestra el fuerza normal con el que te empuja. El ascensor comienza a moverse **hacia arriba**, acelerando.`,
              prompt: "Mientras acelera, la báscula dice...",
              choices: [
                { t: "Más que tu peso", ok: true },
                { t: "Menos que tu peso", why: "Estás acelerando hacia arriba, por lo que la fuerza ascendente sobre ti tiene que ganar." },
                { t: "exactamente tu peso", why: "Eso significaría cero fuerza neta, pero estás acelerando." },
              ],
              explain: r`Aceleras hacia arriba, por lo que el fuerza neta que tienes encima apunta hacia arriba. El empuje de la báscula debe ser mayor que la atracción de la gravedad: $N - mg = ma$, entonces $N = m(g + a)$. Te sientes más pesado.`,
            },
            {
              type: 'explain',
              title: "Pesarse en un ascensor",
              body: r`¿Por qué la báscula marca más cuando el ascensor acelera? Utilice la segunda ley de Newton con **usted**. Haga clic en **Siguiente paso**.`,
              widget: {
                kind: 'walk', label: "Fuerzas sobre una persona en un ascensor",
                draw: ({ k }) => liftFig([{}, { N: 490 }, { N: 490, a: 1 }, { N: 540, a: 1 }, { N: 440, a: -1 }][k]),
                steps: [
                  r`Una persona de 50 kg está parada sobre una báscula en un ascensor. Dos fuerzas actúan sobre ellos: su **peso** $mg$ tirando hacia abajo y el **empuje** de la báscula $N$ hacia arriba. La lectura de la báscula es $N$.`,
                  r`**Levantarse quieto**, o moverse a una velocidad constante: sin aceleración, por lo que las fuerzas se equilibran. $N = mg = 50 \times 9.8 = 490$ N.`,
                  r`**Ascensor acelerando, subiendo**, a $a = 1$ m/s². La persona también acelera, por lo que el fuerza neta debe apuntar **hacia arriba**: $N$ tiene que vencer el peso. Segunda ley de Newton: $N - mg = ma$.`,
                  r`Mueve $mg$ al otro lado: $N = mg + ma = m(g + a) = 50 \times (9.8 + 1) = 540$ N. La báscula indica **más** y te sientes más pesado.`,
                  r`**Acelerando hacia abajo** a 1 m/s²: ahora el fuerza neta apunta hacia abajo, $mg - N = ma$, por lo que $N = m(g - a) = 50 \times 8.8 = 440$ N. Te sientes más ligero.`,
                ],
              },
            },
            {
              type: 'numeric',
              title: "¿Cuánto más pesado?",
              prompt: "Una persona de 60 kg está en un ascensor que acelera hacia arriba a 2 m/s². ¿Qué lee la báscula?",
              hint: r`Como el tutorial: $N = m(g + a)$.`,
              unit: 'N',
              answer: 708,
              tol: 0.5,
              wrong: [
                { v: 588, tol: 0.5, why: "Ese es el peso de la persona. La báscula tiene que presionar más que eso para acelerarlos hacia arriba." },
                { v: 468, tol: 0.5, why: r`Eso sería para acelerar **hacia abajo**. Hacia arriba necesita $N = m(g + a)$.` },
                { v: 120, why: r`Ese es solo el $ma$, el fuerza neta. La báscula también tiene que anular la gravedad.` },
              ],
              explain: r`$N = m(g + a) = 60 \times (9.8 + 2) = 60 \times 11.8 = 708$ N.`,
            },
            {
              type: 'numeric',
              title: "Bajando",
              prompt: "Ahora el ascensor acelera **hacia abajo** a 2 m/s². ¿Qué lee la báscula?",
              unit: 'N',
              answer: 468,
              tol: 0.5,
              wrong: [
                { v: 708, tol: 0.5, why: r`Acelerar hacia abajo significa que la báscula empuja *menos*: $N = m(g - a)$.` },
                { v: 588, tol: 0.5, why: "Esto sería cierto si el ascensor se moviera a velocidad constante." },
              ],
              explain: r`$N = m(g - a) = 60 \times 7.8 = 468$ N. Te sientes más ligero, que es esa sensación de estómago caído al inicio de un descenso.`,
            },
            {
              type: 'mcq',
              title: "¡Quebrar!",
              prompt: "Si el cable del ascensor se rompiera y todo cayera libremente, ¿qué marcaría la báscula?",
              cols: 2,
              choices: [
                { t: "Cero", ok: true },
                { t: "Tu peso normal", why: r`Tanto tú como la báscula caéis con aceleración $g$, por lo que no es necesario que la báscula te empuje en absoluto.` },
                { t: "Duplica tu peso", why: "La caída libre hace que la báscula indique menos, no más." },
              ],
              explain: r`Pon $a = g$ en $N = m(g - a)$: $N = 0$. Flotarías en relación con el ascensor: **aparente ingravidez**.

Precisamente por eso los astronautas flotan en la Estación Espacial. La gravedad allí sigue siendo aproximadamente un 90% tan fuerte como en la Tierra, pero la estación y todos sus habitantes están en continua caída libre alrededor de la Tierra.`,
            },
          ],
          recap: [
            "Peso W = mg es una fuerza (en newtons). La masa (en kg) es la misma en todas partes.",
            "Un diagrama de cuerpo libre muestra todas las fuerzas sobre un objeto.",
            r`El fuerza normal se ajusta solo: $N = m(g + a)$ al acelerar hacia arriba. En caída libre, $N = 0$.`,
          ],
        },
        {
          id: 'friction',
          title: "Fricción",
          summary: "Estático versus cinético",
          icon: 'hand',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "Ponlo en movimiento",
              body: r`Una caja de 5 kg descansa sobre un suelo rugoso. Encuentra el empujón **más pequeño** que lo haga deslizarse, dentro de 1 N. Ajusta la fuerza y ​​presione **Reproducir** para probar.`,
              widget: {
                kind: 'forces', m: 5, muS: 0.5, muK: 0.3, T: 2.5, show: ['applied', 'friction'], scale: 3,
                params: { F: { min: 0, max: 40, step: 0.5, value: 10, label: '$F$', color: 'blue', format: (v) => `${fix(v, 1)} N` } },
                readout: ({ F, fr, v }) => r`empuje $= ${fix(F, 1)}$ N, $\;$ fricción $= ${fix(Math.abs(fr), 1)}$ N, $\;v = ${fix(v, 2)}$ m/s`,
                needRun: true,
                goal: (p, st) => {
                  if (!st.moved) return { ok: false, msg: `En ${p.F} N la caja no se movió. Empuja más fuerte.` };
                  if (p.F > 25.5) return { ok: false, msg: `¡Se movió! Pero, ¿podría hacerlo también un empujón más pequeño (por debajo de ${p.F} N)?` };
                  return true;
                },
                solution: { F: 25 },
              },
              explain: r`La caja comienza a deslizarse justo por encima de **24,5 N**. Debajo de eso, la fricción coincidía exactamente con tu empuje y nada se movía. ¿De dónde viene el 24,5 N? Sigue leyendo.`,
            },
            {
              type: 'explain',
              title: "La fricción estática se mantiene",
              body: r`Mientras la caja está quieta, la **fricción estática** empuja hacia atrás exactamente con la misma fuerza que tú, pero solo hasta un límite:
$$f_\text{s} \le \mu_\text{s} N$$
Aquí $\mu_\text{s}$ (el *coeficiente de fricción estática*) es un número que depende de las dos superficies. Para esta caja, $\mu_\text{s} = 0.5$ y $N = mg = 49$ N, por lo que el límite es $0.5 \times 49 = 24.5$ N.

Una vez que se desliza, la **fricción cinética** toma el control. Tiene un tamaño fijo, $f_\text{k} = \mu_\text{k} N$, que suele ser menor que el límite estático.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 30, grid: 5, gridY: 5, height: 300, axes: { xlabel: "empujar F (N)", ylabel: "fricción (norte)" },
                curves: [
                  { f: (x) => x, color: 'amber', to: () => 24.5 },
                  { f: () => 14.7, color: 'amber', from: () => 24.5 },
                  { f: (x) => x, color: 'muted', dash: true, width: 1.5 },
                ],
                extra: ({ plot, s }) => [
                  s('line', { x1: plot.X(24.5), x2: plot.X(24.5), y1: plot.Y(24.5), y2: plot.Y(14.7), stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '3 4' }),
                  s('text', { x: plot.X(8), y: plot.Y(18), class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "estático: coincide con empujar" }),
                  s('text', { x: plot.X(26), y: plot.Y(11), class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "cinética: μk·N = 14,7 N" }),
                ],
              },
            },
            {
              type: 'numeric',
              title: "Un empujón suave",
              prompt: "Empujas la misma caja con 10 N y no se mueve. ¿Qué tan grande es la fuerza de fricción?",
              unit: 'N',
              answer: 10,
              wrong: [
                { v: 24.5, tol: 0.05, why: "Esa es la fricción estática *máxima*. La fricción sólo empuja hacia atrás con la fuerza necesaria." },
                { v: 14.7, tol: 0.05, why: "Esa es la fricción cinética, que sólo se aplica una vez que la caja se está deslizando." },
                { v: 0, why: "Si no hubiera fricción, su empujón de 10 N aceleraría la caja." },
              ],
              explain: r`La caja no está acelerando, por lo que el fuerza neta es cero: la fricción debe ser exactamente 10 N, opuesta a tu empuje. La fricción estática es tan fuerte como debe ser.`,
            },
            {
              type: 'numeric',
              title: "Fricción deslizante",
              prompt: r`Una vez que la caja se desliza, ¿qué magnitud tiene la fuerza de fricción? ($\mu_\text{k} = 0.3$)`,
              unit: 'N',
              answer: 14.7,
              tol: 0.05,
              wrong: [
                { v: 1.5, tol: 0.05, why: r`Utiliza el fuerza normal, $N = mg = 49$ N, no la masa.` },
                { v: 24.5, tol: 0.05, why: r`Ese es el límite estático, usando $\mu_\text{s}$. El deslizamiento utiliza $\mu_\text{k} = 0.3$.` },
              ],
              explain: r`$f_\text{k} = \mu_\text{k} N = 0.3 \times 49 = 14.7$ N.`,
            },
            {
              type: 'numeric',
              title: "Sigue empujando",
              prompt: "Mientras se desliza, empujas con 30 N. ¿Cuál es la aceleración de la caja?",
              unit: 'm/s²',
              answer: 3.06,
              tol: 0.02,
              wrong: [
                { v: 6, why: "No olvides la fricción. Utilice el fuerza neta." },
                { v: 1.1, tol: 0.02, why: r`Utiliza la fricción cinética (14,7 N) ahora que se desliza, no el límite estático.` },
              ],
              explain: r`fuerza neta: $30 - 14.7 = 15.3$ N. Entonces $a = 15.3 / 5 = 3.06$ m/s².`,
            },
            {
              type: 'mcq',
              title: "El sofá pesado",
              prompt: "¿Por qué es más difícil mover un sofá pesado que mantenerlo en movimiento?",
              choices: [
                { t: "El límite de fricción estática es mayor que la fricción cinética.", ok: true },
                { t: "El sofá se vuelve más ligero cuando se mueve", why: "Su masa y peso no cambian." },
                { t: "La fricción desaparece una vez que se mueve.", why: "La fricción cinética todavía existe. Es simplemente más pequeño que el límite estático." },
              ],
              explain: r`Para comenzar, debes vencer a $\mu_\text{s} N$. Para que siga funcionando a una velocidad constante, sólo necesitas hacer coincidir $\mu_\text{k} N$, que suele ser más pequeño. Por eso se "libera" con una sacudida.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Frenos antibloqueo",
              prompt: "¿Por qué los frenos antibloqueo (ABS) suelen ayudar a que un automóvil se detenga en una distancia más corta?",
              choices: [
                { t: "Mantienen los neumáticos en movimiento, por lo que el agarre es una fricción estática, que puede ser mayor que la fricción de derrape.", ok: true },
                { t: "Hacen el coche más ligero", why: "Los sistemas de frenos no cambian la masa del coche." },
                { t: "Eliminan la fricción para que el coche se deslice.", why: "La fricción es lo que detiene el coche. Quitarlo sería un desastre." },
              ],
              explain: r`La zona de contacto de un neumático en marcha no se desliza contra la carretera, por lo que puede utilizar fricción estática hasta $\mu_\text{s}N$. Un neumático bloqueado y que patina sólo obtiene fricción cinética $\mu_\text{k}N$, que suele ser menor. El ABS también te permite mantener la dirección, porque los neumáticos en movimiento aún pueden agarrarse hacia los lados.`,
            },
          ],
          recap: [
            r`La fricción estática coincide con el empuje, hasta $\mu_\text{s} N$. La fricción cinética durante el deslizamiento es $\mu_\text{k} N$.`,
            r`Generalmente $\mu_\text{k} < \mu_\text{s}$: poner algo en movimiento es más difícil que mantenerlo en movimiento.`,
            "La fricción siempre se opone al deslizamiento o al intento de deslizamiento.",
          ],
        },
        {
          id: 'inclines',
          title: "Rampas",
          summary: "Dividiendo la gravedad en partes",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Inclinar la rampa",
              body: r`Un bloque se asienta sobre una rampa sin fricción. Cambia el ángulo y presiona **Reproducir**. La flecha {pink:pink} es la parte de la gravedad que apunta **a lo largo** de la pendiente.`,
              widget: {
                kind: 'forces', mode: 'incline', m: 2, muS: 0, muK: 0, T: 3, show: ['weight', 'normal', 'gpar'], scale: 5,
                params: { angle: { min: 5, max: 50, step: 1, value: 20, label: r`$\theta$`, color: 'violet', format: (v) => `${v}°` } },
                readout: ({ gpar, N, a }) => r`$W_\parallel = ${fix(gpar, 2)}$ N $\quad N = ${fix(N, 2)}$ N $\quad a = ${fix(a, 2)}$ m/s²`,
              },
              after: "Cuanto más empinada es la rampa, más grande es el componente rosa y más pequeño es el fuerza normal.",
            },
            {
              type: 'explain',
              title: "Componentes de la gravedad",
              body: r`En una rampa inclinada en el ángulo $\theta$, dividir el peso $mg$ en dos partes perpendiculares:

- **Por la pendiente:** $mg\sin\theta$. Esto empuja el bloque hacia abajo por la rampa.
- **En la pendiente:** $mg\cos\theta$. La rampa empuja hacia atrás con un fuerza normal, $N = mg\cos\theta$ igual.

Sin fricción, el bloque acelera a
$$a = \frac{mg\sin\theta}{m} = g\sin\theta$$
¡La masa se anula!`,
              widget: {
                kind: 'figure', w: 600, h: 300, label: "Peso dividido en componentes en una pendiente",
                draw: ({ s, arrow }) => {
                  const th = (30 * Math.PI) / 180;
                  const x0 = 60, y0 = 270, L = 480;
                  const els = [s('path', { d: `M${x0} ${y0} L${x0 + L} ${y0} L${x0} ${y0 - L * Math.tan(th) * 0.55} Z`, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  // surface goes from (x0, top) down to the right
                  const topY = y0 - L * Math.tan(th) * 0.55;
                  const ang = Math.atan2(y0 - topY, L);
                  const bx = x0 + 200, by = topY + 200 * Math.tan(ang);
                  const deg = (ang * 180) / Math.PI;
                  els.push(s('g', { transform: `translate(${bx},${by}) rotate(${deg})` }, s('rect', { x: -40, y: -56, width: 80, height: 56, rx: 8, class: 'fl-coral' })));
                  const cx = bx + Math.sin(ang) * 28, cy = by - Math.cos(ang) * 28;
                  const Wl = 110;
                  els.push(arrow(cx, cy, cx, cy + Wl, { color: 'var(--violet)', width: 4.5 }));
                  const par = Wl * Math.sin(ang), perp = Wl * Math.cos(ang);
                  els.push(arrow(cx, cy, cx + par * Math.cos(ang), cy + par * Math.sin(ang), { color: 'var(--pink)', width: 4.5 }));
                  els.push(arrow(cx, cy, cx - perp * Math.sin(ang), cy + perp * Math.cos(ang), { color: 'var(--blue)', width: 4.5 }));
                  els.push(s('line', { x1: cx + par * Math.cos(ang), y1: cy + par * Math.sin(ang), x2: cx, y2: cy + Wl, stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4', 'stroke-width': 1.5 }));
                  els.push(s('line', { x1: cx - perp * Math.sin(ang), y1: cy + perp * Math.cos(ang), x2: cx, y2: cy + Wl, stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4', 'stroke-width': 1.5 }));
                  els.push(s('text', { x: cx + 10, y: cy + Wl - 4, class: 'lbl fl-violet', text: 'mg' }));
                  els.push(s('text', { x: cx + par * Math.cos(ang) + 8, y: cy + par * Math.sin(ang) - 4, class: 'lbl', style: 'fill:var(--pink)', text: "mg sen θ" }));
                  els.push(s('text', { x: cx - perp * Math.sin(ang) - 8, y: cy + perp * Math.cos(ang) + 18, 'text-anchor': 'end', class: 'lbl fl-blue', text: 'mg cos θ' }));
                  els.push(s('text', { x: x0 + L - 70, y: y0 - 10, class: 'lbl', text: 'θ' }));
                  return els;
                },
              },
            },
            {
              type: 'numeric',
              title: "Deslizándose hacia abajo",
              prompt: "Un bloque se desliza por una rampa de 30° sin fricción. ¿Cuál es su aceleración?",
              unit: 'm/s²',
              answer: 4.9,
              tol: 0.02,
              wrong: [
                { v: 8.49, tol: 0.02, why: r`Ese es $g\cos 30°$. La parte de la pendiente utiliza $\sin$.` },
                { v: 9.8, tol: 0.02, why: "Eso es caída libre. La rampa retiene el bloque, por lo que sólo una parte de la gravedad actúa a lo largo de la pendiente." },
              ],
              explain: r`$a = g\sin 30° = 9.8 \times 0.5 = 4.9$ m/s², exactamente la mitad de la caída libre.`,
            },
            {
              type: 'interactive',
              title: "En el borde",
              body: r`Ahora la rampa tiene fricción ($\mu_\text{s} = 0.4$). Encuentra el ángulo entero **más pronunciado** en el que el bloque aún permanece en su sitio. Presiona **Reproducir** para probar cada ángulo.`,
              widget: {
                kind: 'forces', mode: 'incline', m: 2, muS: 0.4, muK: 0.3, T: 2, show: ['weight', 'normal', 'friction', 'gpar'], scale: 5,
                params: { angle: { min: 5, max: 40, step: 1, value: 12, label: r`$\theta$`, color: 'violet', format: (v) => `${v}°` } },
                readout: ({ gpar, fr, N, muS }) => r`$W_\parallel = ${fix(gpar, 2)}$ N, $\;$ límite de fricción $\mu_\text{s}N = ${fix(muS * N, 2)}$ N`,
                needRun: true,
                goal: (p, st) => {
                  if (st.moved) return { ok: false, msg: `En ${p.angle}° se deslizó. Pruebe con una pendiente un poco más suave.` };
                  if (p.angle < 21) return { ok: false, msg: `En ${p.angle}° se mantiene. ¿Puede aguantar en una pendiente más pronunciada?` };
                  return true;
                },
                solution: { angle: 21 },
                validate() {
                  const holds = (deg) => Math.tan((deg * Math.PI) / 180) <= 0.4;
                  return holds(21) && !holds(22) ? null : "ángulo de umbral incorrecto";
                },
              },
              explain: r`El bloque permanece puesto mientras $mg\sin\theta \le \mu_\text{s}\, mg\cos\theta$, que significa $\tan\theta \le \mu_\text{s} = 0.4$. Desde $\tan 21° \approx 0.384$ y $\tan 22° \approx 0.404$, se mantiene en 21° y se desliza en 22°.`,
            },
            {
              type: 'mcq',
              title: "¿Bloque más pesado?",
              prompt: "Se reemplaza el bloque por uno dos veces más pesado, hecho del mismo material. ¿En qué ángulo comienza a deslizarse?",
              choices: [
                { t: "el mismo angulo", ok: true },
                { t: "Un ángulo más pequeño", why: r`Más peso significa más tracción cuesta abajo, pero también un fuerza normal más grande y, por tanto, más fricción. Crecen juntos.` },
                { t: "Un ángulo más grande", why: r`La fricción adicional se equilibra exactamente con el tirón adicional cuesta abajo.` },
              ],
              explain: r`Tanto $mg\sin\theta$ como $\mu_\text{s} mg\cos\theta$ se duplican, por lo que $m$ se cancela de la condición de deslizamiento $\tan\theta = \mu_\text{s}$. De hecho, esta es una forma sencilla de **medir** $\mu_\text{s}$: inclina una superficie hasta que el objeto se deslice, luego toma la tangente del ángulo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Diapositiva áspera",
              body: r`Una caja de 10 kg se desliza por una rampa de 30° con $\mu_\text{k} = 0.2$.`,
              prompt: "¿Cuál es su aceleración?",
              unit: 'm/s²',
              answer: 3.2,
              tol: 0.03,
              wrong: [
                { v: 4.9, tol: 0.03, why: "Eso ignora la fricción. La fricción actúa cuesta arriba mientras la caja se desliza hacia abajo." },
                { v: 2.94, tol: 0.03, why: r`La fricción usa el fuerza normal, $mg\cos\theta$, no el $mg$ de peso completo.` },
                { v: 6.6, tol: 0.03, why: "La fricción se opone al deslizamiento, así que réstala del empuje pendiente abajo. No lo agregues." },
              ],
              hint: r`A lo largo de la pendiente: $mg\sin\theta$ abajo, $\mu_\text{k}\, mg\cos\theta$ arriba.`,
              explain: r`$$a = g(\sin\theta - \mu_\text{k}\cos\theta) = 9.8\,(0.5 - 0.2 \times 0.866) = 9.8 \times 0.327 \approx 3.20\text{ m/s}^2$$
La masa se anula nuevamente: una caja de 1 kg o una de 100 kg acelerarían al mismo ritmo.`,
            },
          ],
          recap: [
            r`En rampa: $mg\sin\theta$ tira por la pendiente y $N = mg\cos\theta$.`,
            r`Sin fricción: $a = g\sin\theta$. Con fricción: $a = g(\sin\theta - \mu_\text{k}\cos\theta)$.`,
            r`Un objeto comienza a deslizarse cuando $\tan\theta > \mu_\text{s}$, cualquiera que sea su masa.`,
          ],
        },
      ],
    },
    {
      title: "Muelles, cuerdas y equilibrio.",
      summary: "Fuerzas elásticas, tensión y equilibrio.",
      lessons: [
        {
          id: 'springs',
          title: "Ley de Springs y Hooke",
          summary: "El estiramiento es proporcional a la fuerza.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Ley de hooke",
              body: r`Cuelga un peso sobre un resorte y se estira. En 1676, Robert Hooke descubrió que, siempre que no se estire demasiado, la extensión $x$ es proporcional a la fuerza $F$:
$$F = kx$$
La **constante del resorte** $k$ (en N/m) mide la rigidez: el resorte de suspensión de un automóvil rígido podría tener $k$ alrededor de $30{,}000$ N/m, un valor muy por debajo de 1 N/m. Las básculas de resorte y las suspensiones de automóviles se basan en esta simple ley.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Medir la rigidez",
              prompt: r`Un estudiante cuelga diferentes pesos de un resorte y mide la extensión (los puntos). Ajusta $k$ hasta que la línea $F = kx$ se ajuste a los datos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.45, ymin: 0, ymax: 11, grid: 0.05, gridY: 2, height: 280, padL: 48, axes: { xlabel: "extensión (m)", ylabel: "fuerza (norte)", xfmt: (v) => v.toFixed(2) },
                params: { k: { min: 5, max: 50, step: 1, value: 15, label: 'k', color: 'violet', format: (v) => `${v} N/m` } },
                curves: [{ f: (x, p) => p.k * x, color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [[0.08, 2], [0.16, 4], [0.24, 6], [0.32, 8], [0.4, 10]].map(([x, f]) => s('circle', { cx: plot.X(x), cy: plot.Y(f), r: 6, class: 'fl-coral' })),
                readout: (p) => r`$F = ${p.k}x$`,
                goal: (p) => p.k === 25,
                hint: "Tomemos un dato: ¿qué fuerza produce 0,08 m de estiramiento? Dividir fuerza por extensión.",
                solution: { k: 25 },
              },
              explain: r`$k = \frac{F}{x} = \frac{2\ \text{N}}{0.08\ \text{m}} = 25$ N/m. La pendiente de una gráfica de fuerza-extensión es la constante del resorte.`,
            },
            {
              type: 'numeric',
              title: "¿Hasta dónde?",
              prompt: r`Un resorte con $k = 200$ N/m soporta un peso de 5 N. ¿Cuánto se extiende, en centímetros?`,
              unit: 'cm',
              answer: 2.5,
              tol: 0.01,
              wrong: [{ v: 1000, why: r`La extensión es $x = \frac{F}{k}$, no $F \times k$.` }, { v: 0.025, tol: 0.001, why: "Eso está en metros. Convertir a centímetros." }],
              explain: r`$x = \frac{F}{k} = \frac{5}{200} = 0.025$ m $= 2.5$ cm.`,
            },
            {
              type: 'mcq',
              title: "Dos manantiales",
              prompt: r`Dos resortes idénticos cuelgan **uno al lado del otro**, compartiendo una carga. En comparación con un resorte, ¿qué rigidez tiene el par?`,
              choices: [
                { t: "Dos veces más rígido: cada resorte soporta la mitad de la carga, por lo que se estira la mitad", ok: true },
                { t: "La mitad de rígido", why: "Esto es para resortes unidos de extremo a extremo (en serie), donde cada uno siente la carga completa." },
                { t: "La misma rigidez", why: "Cada resorte ahora soporta sólo la mitad del peso, por lo que el estiramiento se reduce a la mitad." },
              ],
              hint: "Uno al lado del otro, cada resorte soporta sólo la mitad de la carga. La mitad de la fuerza significa la mitad del estiramiento. ¿Un resorte que se estira menos es más rígido o más blando?",
              explain: r`Lado a lado (en paralelo), la carga se comparte: $k_{\text{par}} = 2k$. De extremo a extremo (en serie), cada resorte siente la carga completa y se estira completamente, por lo que el estiramiento total se duplica: $k_{\text{par}} = \frac{k}{2}$.`,
            },
            {
              type: 'numeric',
              title: "Energía en un manantial",
              prompt: r`Un resorte con rigidez de 200 N/m se estira 10 cm. ¿Cuánta energía almacena, $\frac12 kx^2$, en julios?`,
              unit: 'J',
              answer: 1,
              tol: 0.001,
              explain: r`$\frac12 \times 200 \times 0.1^2 = 1$ J. Duplicar el estiramiento cuadruplica la energía, razón por la cual los resortes (y los arcos) demasiado estirados retroceden con tanta fuerza.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Demasiado lejos",
              prompt: r`Un estudiante sigue agregando pesas a un resorte de acero. Finalmente, después de quitarlos, el resorte permanece más tiempo del que comenzó. ¿Qué pasó?`,
              choices: [
                { t: "Pasó su límite elástico y se deformó permanentemente.", ok: true },
                { t: "Su constante elástica aumentó", why: "Pasado el límite elástico, la ley de Hooke deja de aplicarse y el metal se deforma plásticamente." },
                { t: "Nada: los resortes siempre vuelven a su longitud original.", why: "Sólo dentro del límite elástico. Los resortes demasiado estirados se deforman permanentemente." },
              ],
              explain: r`La ley de Hooke sólo se cumple hasta el **límite elástico**. Más allá, el material se deforma permanentemente (plásticamente), como un slinky estirado. Los ingenieros diseñan resortes para mantenerse dentro del límite.`,
            },
          ],
          recap: [
            r`Ley de Hooke: $F = kx$, válida hasta el límite elástico.`,
            "La pendiente de una gráfica de fuerza-extensión es la constante del resorte.",
            "Los resortes uno al lado del otro son más rígidos (2k); punta a punta, más suave (k/2).",
          ],
        },
        {
          id: 'pulleys',
          title: "Tensión y poleas",
          summary: "Objetos conectados",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Tirar de las cuerdas",
              body: r`Una cuerda tensa tira de cualquier cosa a la que esté unida con una fuerza llamada **tensión**. Una cuerda liviana sobre una polea lisa tiene la misma tensión a lo largo de ella: la polea simplemente cambia la dirección del tirón.

En una **máquina Atwood**, dos masas cuelgan de cada extremo de una cuerda sobre una polea. Si uno es más pesado, ambos aceleran juntos, el pesado hacia abajo y el ligero hacia arriba.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Maquina atwood",
              prompt: r`La masa izquierda es de 5 kg. Elige la masa adecuada para que el sistema acelere exactamente **un tercio de $g$**.`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -6, ymax: 1.5, grid: false, axes: false, height: 300, maxWidth: 420, equal: true,
                params: { m: { min: 0.5, max: 10, step: 0.5, value: 4, label: "masa correcta", color: 'teal', format: (v) => `${fix(v, 1)} kg` } },
                extra: ({ plot, p, s }) => {
                  const a = ((5 - p.m) / (5 + p.m)) * G, sz = (m) => 0.35 + 0.12 * Math.sqrt(m);
                  const yl = -3 - a * 0.15, yr = -3 + a * 0.15, u = plot.X(1) - plot.X(0);
                  return [
                    s('line', { x1: plot.X(-2), x2: plot.X(2), y1: plot.Y(1.3), y2: plot.Y(1.3), stroke: 'var(--ink)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(1.3), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: u, class: 'fl-surface', stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(-1), x2: plot.X(-1), y1: plot.Y(0), y2: plot.Y(yl), stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('line', { x1: plot.X(1), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(yr), stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('rect', { x: plot.X(-1 - sz(5)), y: plot.Y(yl), width: 2 * sz(5) * u, height: 2 * sz(5) * u, rx: 6, class: 'fl-coral' }),
                    s('rect', { x: plot.X(1 - sz(p.m)), y: plot.Y(yr), width: 2 * sz(p.m) * u, height: 2 * sz(p.m) * u, rx: 6, class: 'fl-teal' }),
                    s('text', { x: plot.X(-1), y: plot.Y(yl - sz(5)) + 5, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--card)', text: '5 kg' }),
                    s('text', { x: plot.X(1), y: plot.Y(yr - sz(p.m)) + 5, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--card)', text: `${fix(p.m, 1)} kg` }),
                  ];
                },
                readout: (p) => {
                  const a = ((5 - p.m) / (5 + p.m)) * G;
                  return r`$a = \dfrac{(5 - ${fix(p.m, 1)})\,g}{5 + ${fix(p.m, 1)}} = ${fix(a, 2)}$ m/s² ${Math.abs(a) < 1e-9 ? "(equilibrado)" : a > 0 ? "(el lado izquierdo cae)" : "(el lado derecho cae)"}`;
                },
                goal: (p) => p.m === 2.5,
                hint: r`Necesitas $\frac{5 - m}{5 + m} = \frac13$.`,
                solution: { m: 2.5 },
              },
              explain: r`El fuerza neta es la diferencia de pesos, $(m_1 - m_2)g$, pero tiene que acelerar **ambas** masas: $a = \frac{(m_1 - m_2)g}{m_1 + m_2}$. Con 5 kg y 2,5 kg: $a = \frac{2.5}{7.5}g = \frac{g}{3} \approx 3.27$ m/s². George Atwood utilizó este dispositivo en 1784 para "reducir la velocidad" de la gravedad lo suficiente como para medirla.`,
            },
            {
              type: 'numeric',
              title: "La tension",
              prompt: r`En esa máquina (5 kg y 2,5 kg, $a = g/3$), ¿cuál es la tensión en la cuerda? Utilice $T = m_2(g + a)$ para la masa ascendente de 2,5 kg, con $g = 9.8$ m/s². (1 decimal).`,
              unit: 'N',
              answer: 2.5 * (G + G / 3),
              tol: 0.1,
              wrong: [{ v: 2.5 * G, tol: 0.1, why: "Ese es el peso de la masa pequeña. La cuerda también debe acelerarla hacia arriba, para que la tensión sea mayor." }, { v: 5 * G, tol: 0.1, why: "Ese es el peso de la gran masa. Está acelerando hacia abajo, por lo que la tensión es menor que su peso." }],
              explain: r`$T = 2.5 \times (9.8 + 3.27) \approx 32.7$ N. Verificar desde el otro lado: $T = 5 \times (9.8 - 3.27) \approx 32.7$ N ✓. La tensión se encuentra entre los dos pesos (24,5 N y 49 N).`,
            },
            {
              type: 'mcq',
              title: "Tirando de un tren",
              prompt: r`Una locomotora arrastra tres vagones idénticos y acelera. ¿Dónde es mayor la tensión en los acoplamientos?`,
              choices: [
                { t: "Entre la locomotora y el primer vagón", ok: true },
                { t: "Entre los dos últimos vagones", why: "Ese acoplamiento sólo tiene que acelerar un vagón. El primer acoplamiento acelera a los tres." },
                { t: "es lo mismo en todas partes", why: "Cada acoplamiento acelera sólo los vagones que van detrás de él." },
              ],
              explain: r`Cada acoplamiento arrastra todo lo que hay detrás: el primer acoplamiento acelera 3 vagones, el segundo 2, el último 1. Por tanto, las tensiones están en la relación $3 : 2 : 1$. Por eso, el primer acoplamiento de un tren de mercancías largo es el que tiene más probabilidades de romperse.`,
            },
            {
              type: 'numeric',
              title: "En un ascensor",
              prompt: r`Una persona de 70 kg está parada en un ascensor que acelera hacia arriba a 2 m/s². ¿Con qué fuerza empuja el piso hacia arriba ($m(g + a)$, $g = 9.8$ m/s²), en newtons?`,
              unit: 'N',
              answer: 70 * 11.8,
              tol: 0.5,
              explain: r`$70 \times 11.8 = 826$ N, más que su peso de 686 N, por lo que se sienten más pesados. Una báscula de baño en el ascensor marcaría unos 84 kg.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Empujando dos cajas",
              widget: {
                kind: 'figure', h: 190, label: "Un empujón de 30 N sobre una caja de 2 kg que empuja una caja de 4 kg", maxWidth: 520,
                draw: () => [...ground(40, 560, 150), pointer(70, 115, 170, 115, 'coral', 5), label(120, 100, '30 N', { size: 16, color: 'coral' }),
                  box(178, 80, 80, 70, 'blue', { soft: true, stroke: 'ink' }), label(218, 122, '2 kg', { size: 16, halo: false }),
                  box(258, 50, 130, 100, 'teal', { soft: true, stroke: 'ink' }), label(323, 107, '4 kg', { size: 16, halo: false }),
                  label(258, 36, "¿empujar entre las cajas = ?", { size: 14 })],
              },
              prompt: r`Empujas una caja de 2 kg con 30 N, y ésta empuja una caja de 4 kg frente a ella sobre un piso sin fricción. ¿Qué fuerza ejerce la caja de 2 kg sobre la caja de 4 kg?`,
              hint: "Ambas cajas se mueven juntas. Encuentra su aceleración compartida de los 6 kg totales, luego pregunte qué fuerza necesita solo la caja de 4 kg.",
              unit: 'N',
              answer: 20,
              wrong: [{ v: 30, why: "Parte de sus 30 N se destina a acelerar la propia caja de 2 kg." }, { v: 10, why: "Ese es el fuerza neta en la caja de 2 kg. La caja de 4 kg necesita 4 × 5 = 20 N." }],
              explain: r`Juntos: $a = \frac{30}{6} = 5$ m/s². La caja de 4 kg necesita $4 \times 5 = 20$ N, suministrado por la fuerza de contacto. La caja de 2 kg obtiene $30 - 20 = 10$ N neto, lo que también la acelera a $5$ m/s² ✓.`,
            },
          ],
          recap: [
            "Una cuerda ligera sobre una polea lisa tiene la misma tensión en todas partes.",
            r`Máquina Atwood: $a = \frac{(m_1 - m_2)g}{m_1 + m_2}$.`,
            "Trate los objetos conectados como un sistema para la aceleración, luego aísle uno para encontrar fuerzas internas.",
          ],
        },
        {
          id: 'equilibrium',
          title: "Equilibrio de fuerzas",
          summary: "Sumar fuerzas como flechas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Las fuerzas se suman como flechas.",
              body: r`Las fuerzas tienen dirección, por lo que se suman como **vectores**: coloque las flechas de la cabeza a la cola. Una fuerza de 3 N hacia el este y una fuerza de 4 N hacia el norte se suman a una fuerza de 5 N que apunta entre ellas (por Pitágoras).

Un objeto está en **equilibrio** cuando todas sus fuerzas suman cero: permanece en reposo o sigue moviéndose de manera constante. Cada puente, estantería y lámpara colgante supone un problema a la hora de equilibrar las fuerzas.`,
            },
            {
              type: 'numeric',
              title: "Dos remolcadores",
              prompt: r`Dos remolcadores tiran de un barco: uno con 12 kN hacia el este y el otro con 5 kN hacia el norte. ¿Cuál es el tamaño del tirón combinado?`,
              unit: 'kN',
              answer: 13,
              wrong: [{ v: 17, why: "Las fuerzas forman ángulos rectos, así que súmalas como flechas (Pitágoras), no como números simples." }, { v: 7, why: "No se oponen entre sí; están en ángulos rectos." }],
              explain: r`$\sqrt{12^2 + 5^2} = 13$ kN, apuntando aproximadamente a $23°$ al norte del este. Para mantener el barco quieto, una tercera fuerza de 13 kN tendría que apuntar en dirección opuesta.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Colgar un cuadro",
              prompt: r`Un cuadro de 20 N cuelga de un alambre sobre un clavo, con ambas mitades del alambre formando un ángulo $\theta$ por encima de la horizontal. Encuentra el ángulo en el que la tensión en cada mitad **es igual al peso de la imagen**.`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -2.8, ymax: 0.5, grid: false, axes: false, equal: true, maxWidth: 460,
                params: { th: { min: 5, max: 85, step: 1, value: 60, label: "ángulo del alambre", color: 'blue', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const a = rad(p.th), half = 1.6, dy = -half * Math.tan(a), yb = Math.max(-2.2, dy);
                  const hx = Math.abs(yb / Math.tan(a));
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(-hx), y2: plot.Y(yb), stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(hx), y2: plot.Y(yb), stroke: 'var(--blue)', 'stroke-width': 3 }),
                    s('rect', { x: plot.X(-hx - 0.2), y: plot.Y(yb), width: plot.X(hx + 0.2) - plot.X(-hx - 0.2), height: plot.Y(yb - 0.5) - plot.Y(yb), rx: 4, class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 3 }),
                  ];
                },
                readout: (p) => r`cada mitad: $T = \dfrac{20}{2\sin ${p.th}°} = ${(20 / (2 * Math.sin(rad(p.th)))).toFixed(1)}$ N`,
                goal: (p) => p.th === 30,
                hint: r`Cada mitad soporta la mitad del peso verticalmente: $2T\sin\theta = 20$. Quieres $T = 20$.`,
                solution: { th: 30 },
              },
              explain: r`Las partes verticales de las dos tensiones sostienen el peso: $2T\sin\theta = W$. Para $T = W$, $\sin\theta = \frac12$, entonces $\theta = 30°$. ¡Más superficial que eso, cada mitad del cable tira más fuerte de lo que pesa toda la imagen!`,
            },
            {
              type: 'mcq',
              title: "¿Una cuerda perfectamente recta?",
              prompt: r`¿Por qué no puedes tirar de una cuerda pesada (o de un tendedero) con tanta fuerza que quede perfectamente recta y horizontal?`,
              choices: [
                { t: "Su peso necesita una fuerza hacia arriba, y la tensión de una cuerda horizontal no tiene parte vertical, por lo que la tensión tendría que ser infinita.", ok: true },
                { t: "Las cuerdas son demasiado elásticas.", why: "Incluso una cuerda que no se pudiera estirar se hundiría. La cuestión es el equilibrio de fuerzas verticales." },
                { t: "Puedes, con suficiente esfuerzo.", why: r`Como el ángulo de hundimiento $\theta \to 0$, $T = \frac{W}{2\sin\theta} \to \infty$.` },
              ],
              explain: r`La tensión $T = \frac{W}{2\sin\theta}$ crece sin límite a medida que el ángulo se reduce. Cada cable pesado se hunde un poco; Las líneas eléctricas se cuelgan deliberadamente para mantener las tensiones manejables.`,
            },
            {
              type: 'numeric',
              title: "Sosteniendo una caja en una pendiente",
              prompt: r`Una caja de 10 kg descansa sobre una rampa suave inclinada $30°$. ¿Qué fuerza se necesita a lo largo de la pendiente para mantenerla en su lugar ($mg\sin\theta$), en newtons?`,
              unit: 'N',
              answer: 10 * 9.8 * 0.5,
              tol: 0.1,
              explain: r`$10 \times 9.8 \times \sin 30° = 49$ N a lo largo de la pendiente, la mitad de su peso. El otro componente de la gravedad, $mg\cos 30° \approx 85$ N, presiona directamente contra la rampa y se equilibra con el fuerza normal de la rampa. (Los dos componentes se combinan como vectores, no por simple suma, para formar el peso completo de 98 N.)`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un semáforo",
              widget: {
                kind: 'figure', h: 220, label: "Un semáforo que cuelga del centro de un cable, cada mitad a 10° con respecto a la horizontal.",
                draw: () => {
                  const L = [50, 60], R = [550, 60], M = [300, 60 + 250 * Math.tan((10 * Math.PI) / 180)];
                  return [box(36, 40, 14, 170, 'ink-3', { rx: 2 }), box(550, 40, 14, 170, 'ink-3', { rx: 2 }), seg(L, M, { width: 3 }), seg(M, R, { width: 3 }),
                    seg([M[0] - 150, M[1]], [M[0] + 150, M[1]], { color: 'ink-3', width: 1.5, dash: '5 5' }),
                    ...angle(M, [M[0] - 150, M[1]], L, { r: 70, text: '10°', color: 'amber', lr: 92 }), ...angle(M, [M[0] + 150, M[1]], R, { r: 70, text: '10°', color: 'amber', lr: 92 }),
                    box(M[0] - 16, M[1] + 4, 32, 70, 'night', { rx: 6 }), dot(M[0], M[1] + 20, 'coral', 8), dot(M[0], M[1] + 39, 'amber', 8), dot(M[0], M[1] + 58, 'teal', 8),
                    pointer(M[0] + 40, M[1] + 30, M[0] + 40, M[1] + 100, 'violet', 4), label(M[0] + 50, M[1] + 80, '300 N', { size: 15, anchor: 'start', color: 'violet' })];
                },
              },
              prompt: r`Un semáforo de 300 N cuelga del centro de un cable, cada mitad formando $10°$ con la horizontal. ¿Cuál es la tensión en el cable? (Newton más cercano).`,
              hint: r`Cada mitad del cable se tira hacia arriba con $T \sin 10°$. Juntos sostienen la luz: $2T\sin 10° = 300$.`,
              unit: 'N',
              answer: Math.round(300 / (2 * Math.sin(rad(10)))),
              tol: 2,
              wrong: [{ v: 150, why: r`Sólo la parte vertical, $T\sin 10°$, soporta la luz: $2T\sin 10° = 300$.` }, { v: 152, tol: 1, why: r`Eso usa $\cos 10°$. El componente vertical es $T\sin\theta$.` }],
              explain: r`$T = \frac{300}{2\sin 10°} = \frac{300}{0.347} \approx 864$ N: casi tres veces el peso de la luz. Los ángulos poco profundos significan grandes tensiones.`,
            },
          ],
          recap: [
            "Las fuerzas se suman como vectores; en equilibrio suman cero.",
            r`Dos soportes simétricos en ángulo $\theta$: $T = \frac{W}{2\sin\theta}$.`,
            "Los ángulos poco profundos generan tensiones mucho mayores que el peso.",
          ],
        },
      ],
    },
  ],
};
