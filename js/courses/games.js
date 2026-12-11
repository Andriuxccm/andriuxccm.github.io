import { fix } from '../lib/svg.js';

const r = String.raw;

const PD_TABLE = `| | **Se quedan en silencio** | **Ellos confiesan** |
|---|---|---|
| **Quédate en silencio** | 1 año cada uno | tu 10, ellos 0 |
| **Confiesas** | tu 0, ellos 10 | 5 años cada uno |`;

// ultimatum game: responder accepts an offer x (of £10) with probability min(1, x/4)
const keep = (x) => (10 - x) * Math.min(1, x / 4);
// first-price auction: your value £80, rival's bid uniform on £0–100
const auctionProfit = (b) => (80 - b) * (b / 100);

// Nowak & May's spatial prisoner's dilemma (1992): everyone plays their 8 neighbours and themselves,
// then copies the best scorer nearby. Temptation b = 1.85; one defector starts in the middle.
const PD_N = 69, PD_B = 1.85;
// computed on first use (and the drawing of each round is kept too)
let PD_CACHE = null;
const PD_DRAW = new Map();
const pdGens = () => PD_CACHE || (PD_CACHE = (() => {
  const N = PD_N, gens = [];
  let g = new Uint8Array(N * N); // 1 = defector
  g[((N - 1) / 2) * N + (N - 1) / 2] = 1;
  gens.push(g);
  for (let step = 0; step < 90; step++) {
    const score = new Float64Array(N * N);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      let sc = 0;
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= N || b >= N || g[a * N + b]) continue; // only cooperating partners pay out
        sc += g[i * N + j] ? PD_B : 1;
      }
      score[i * N + j] = sc;
    }
    const next = new Uint8Array(N * N);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      let best = score[i * N + j], st = g[i * N + j];
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= N || b >= N) continue;
        if (score[a * N + b] > best) { best = score[a * N + b]; st = g[a * N + b]; }
      }
      next[i * N + j] = st;
    }
    gens.push(next);
    g = next;
  }
  return gens;
})());

export default {
  id: 'games',
  subject: 'math',
  title: "Teoría de juegos",
  level: "Intermedio",
  cover: 'games',
  tagline: "Dilemas, equilibrios, estrategias mixtas, inducción hacia atrás y subastas: las matemáticas de la estrategia.",
  description: r`¿Cómo debes actuar cuando el resultado depende de lo que hagan otros? Analice el dilema del prisionero, encuentre equilibrios de Nash, aprenda por qué la aleatorización puede ser óptima, descubra cómo puede evolucionar la cooperación entre jugadores interesados, resuelva juegos pensando hacia atrás y aprenda a pujar en subastas.`,
  prereq: "Probabilidad",
  chapters: [
    {
      title: "Pensamiento Estratégico",
      summary: "Pagos, dominancia y equilibrio.",
      lessons: [
        {
          id: 'dilemma',
          title: "El dilema del prisionero",
          summary: "Cuando el interés propio resulta contraproducente",
          icon: 'question',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Dos sospechosos",
              body: r`Dos sospechosos son interrogados en habitaciones separadas y no pueden comunicarse. Cada uno puede permanecer en silencio o confesar (traicionando al otro). Las penas de prisión son:

${PD_TABLE}`,
              prompt: "Pensando sólo en tu propia frase, ¿qué debes hacer?",
              choices: [
                { t: "Confiesa: es mejor para ti hagan lo que hagan", ok: true },
                { t: "Quédense en silencio: ambos recibirán solo 1 año", why: "Eso es lo mejor para ustedes dos juntos. Pero si se quedan callados, lo harías aún mejor confesando (0 años), y si confiesan, confesar reduce tu sentencia de 10 a 5." },
                { t: "Depende de lo que hagan", why: "Comprueba ambos casos: hagan lo que hagan, confesar te da una sentencia más corta." },
              ],
              hint: "Toma las dos opciones posibles de su pareja una a la vez. Si permanecen en silencio, ¿qué opción te da menos años? Si confiesan, ¿cuál te da menos? ¿Es la misma respuesta ambas veces?",
              explain: r`Si se quedan en silencio, confesar te da 0 años en lugar de 1. Si confiesan, te da 5 en lugar de 10. De cualquier manera, confesar es mejor para ti: es una **estrategia dominante**. Pero si ambos razonan de esta manera, cada uno recibirá 5 años, mucho peor que el año que recibirían si ambos permanecieran en silencio.`,
            },
            {
              type: 'explain',
              title: "El dilema",
              body: r`Las elecciones individualmente racionales conducen a un mal resultado colectivo. Ése es el **dilema del prisionero**, formalizado alrededor de 1950 en la RAND Corporation.

La misma estructura aparece en todas partes: carreras armamentistas, sobrepesca, guerras de precios, dopaje en el deporte y cambio climático. Cada parte gana al desertar, haga lo que hagan los demás, pero todos salen peor cuando todos desertan.`,
            },
            {
              type: 'mcq',
              title: "Encuentra el dilema",
              prompt: "¿Qué situación tiene la estructura de un dilema del prisionero?",
              choices: [
                { t: "Dos flotas pesqueras ganan cada una al capturar más, pero si ambas pescan en exceso, las poblaciones de peces colapsan", ok: true },
                { t: "Dos amigos deciden qué película ver juntos", why: "Ése es un problema de coordinación: ambos quieren acabar juntos. No hay tentación de traicionar." },
                { t: "un juego de ajedrez", why: "El ajedrez es de suma cero: la ganancia de un jugador es exactamente la pérdida del otro, por lo que no hay ningún beneficio compartido al cooperar." },
              ],
              explain: r`A cada flota le va mejor individualmente mediante la sobrepesca, haga lo que haga la otra. Pero si ambos pescan en exceso, ambos pierden su sustento. Ésa es la clásica "tragedia de los comunes", un dilema del prisionero en el que intervienen muchos actores.`,
            },
            {
              type: 'numeric',
              title: "Montar gratis",
              prompt: r`Cuatro jugadores tienen £10 cada uno. Cualquier dinero puesto en un bote compartido se duplica y se divide en partes iguales entre los cuatro. Si los otros tres ponen todo su dinero y tú te quedas con el tuyo, ¿cuánto te quedarás?`,
              unit: '£',
              answer: 25,
              wrong: [{ v: 20, why: "Eso es lo que todos obtienen si los cuatro contribuyen. También te quedas con tus propias £10." }, { v: 15, why: r`El bote es $3 \times 10 \times 2 = £60$, dividido en cuatro partes: £15 cada uno, **más** los £10 que conservaste.` }],
              explain: r`El bote es $£30 \times 2 = £60$, dando £15 cada uno, más los £10 que te quedas: **£25**, más de los £20 que obtendrías al contribuir. Cada £1 que inviertas te devuelve sólo 50 peniques. Este **juego de bienes públicos** es un dilema del prisionero para muchos jugadores: en los experimentos, las contribuciones comienzan alrededor de la mitad y disminuyen a lo largo de rondas repetidas, a menos que los jugadores puedan castigar a los aprovechados.`,
            },
            {
              type: 'interactive',
              title: "Multa a los desertores",
              body: r`En el siguiente dilema del prisionero (su recompensa primero), desertar siempre es mejor para usted. Supongamos que se cobra una multa $f$ a cualquiera que deserte. Encuentra la multa **más pequeña** (en medios pasos) que hace que cooperar **estrictamente** sea mejor para ti, haga lo que haga el otro jugador.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: false, maxWidth: 440, height: 300,
                params: { f: { min: 0, max: 4, step: 0.5, value: 0, label: "multa por desertar", color: 'coral', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => { const pay = (me, them) => (me === 'C' ? (them === 'C' ? 3 : 0) : (them === 'C' ? 5 : 1) - p.f), out = []; const T = (x, y, t, sz, c) => s('text', { x: plot.X(x), y: plot.Y(y) + sz / 3, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(${sz}px * var(--fs, 1)), var(--fmin, 0px))`, fill: c || 'var(--ink-2)', text: t }); out.push(T(5.5, 6.5, "ellos cooperan", 14), T(8.5, 6.5, "ellos desertan", 14), T(1.6, 4.5, "tu cooperas", 14), T(1.6, 2, "tu desertas", 14)); for (const [r, me] of [[0, 'C'], [1, 'D']]) for (const [c, them] of [[0, 'C'], [1, 'D']]) { const best = pay(me, them) > pay(me === 'C' ? 'D' : 'C', them); out.push(s('rect', { x: plot.X(4 + 3 * c), y: plot.Y(5.8 - 2.5 * r), width: plot.X(3) - plot.X(0), height: plot.Y(0) - plot.Y(2.5), class: best ? 'fl-teal-soft' : 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 }), T(5.5 + 3 * c, 4.55 - 2.5 * r, fix(pay(me, them), 1), 26, best ? 'var(--teal)' : 'var(--ink-2)')); } return out; },
                readout: (p) => { const a = 3 > 5 - p.f, b = 0 > 1 - p.f; return `si cooperan: ${a ? "**cooperar**" : 3 === 5 - p.f ? "una corbata" : "defecto"} es mejor · si desertan: ${b ? "**cooperar**" : 0 === 1 - p.f ? "una corbata" : "defecto"} es mejor`; },
                goal: (p) => p.f === 2.5,
                hint: "Desertar contra un cooperador paga 5 − f, que debe ser inferior a 3.",
                solution: { f: 2.5 },
              },
              explain: r`En $f = 2.5$: contra un cooperador obtienes 3 contra 2,5, contra un desertor 0 contra -1,5. Ahora domina la cooperación y el dilema desaparece. Los contratos, las leyes y las reputaciones funcionan así de bien: cambian las recompensas para que los intereses individuales y grupales se alineen.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cambiando el juego",
              prompt: "¿Qué cambio podría hacer que permanecer en silencio sea la opción racional?",
              choices: [
                { t: "Un código de pandillas que castiga severamente a los confesores y hace que confesar sea costoso", ok: true },
                { t: "Dejarles pensar más en ello", why: "La lógica no cambia con más pensamiento. La confesión sigue siendo dominante." },
                { t: "Hacer todas las oraciones el doble de largas", why: "Duplicar cada frase mantiene la misma estructura: confesar sigue siendo dominante." },
              ],
              explain: r`Cambia los pagos y cambiará la elección racional. Los contratos, las leyes, las reputaciones y los castigos funcionan remodelando las recompensas para que la cooperación se vuelva individualmente racional.`,
            },
          ],
          recap: [
            "Una estrategia dominante es mejor sin importar lo que hagan los demás.",
            "El dilema del prisionero: todos los que desertan son individualmente racionales pero colectivamente malos.",
            "Cambiar los beneficios (leyes, contratos, reputación) puede hacer que la cooperación sea racional.",
          ],
        },
        {
          id: 'nash',
          title: "Equilibrio de Nash",
          summary: "Nadie quiere cambiar",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿De qué lado del camino?",
              body: r`Dos conductores se acercan en una carretera. Cada uno elige mantenerse a la izquierda o a la derecha. Si eligen el mismo lado, pasan con seguridad. Si eligen lo contrario, fracasan.`,
              prompt: "¿Qué resultados son estables, de modo que ninguno de los conductores querría cambiar su elección por sí solo?",
              choices: [
                { t: "Tanto a la izquierda como a la derecha", ok: true },
                { t: "Solo ambos correctos", why: "Ambas izquierdas son igual de estables. Por eso los diferentes países conducen por lados diferentes." },
                { t: "Ninguno", why: "Si ambos se mantienen a la derecha, ninguno quiere cambiar (el cambio provoca un bloqueo). Lo mismo ocurre con ambos izquierdos." },
              ],
              hint: "Repase los cuatro resultados. Para cada uno, pregunte: ¿alguno de los conductores, cambiando sólo su propia elección, terminaría en mejor situación? Si no, ese resultado es estable.",
              explain: r`Tanto "izquierda-izquierda" como "derecha-derecha" son estables: ninguno de los conductores gana con el cambio solo. Estos son **equilibrios de Nash**. Los juegos pueden tener varios, y cuál elija una sociedad puede depender de la historia y las convenciones.`,
            },
            {
              type: 'explain',
              title: "Equilibrio de nash",
              body: r`Un **equilibrio de Nash** es una elección de estrategias, una por jugador, de modo que **ningún jugador puede hacerlo mejor cambiando sólo su propia estrategia**.

John Nash demostró en 1950 que todo juego finito tiene al menos un equilibrio (posiblemente involucrando estrategias aleatorias). Por este trabajo compartió el Premio Nobel de Economía de 1994.

En el dilema del prisionero, "ambos confiesan" es el único equilibrio de Nash, aunque es peor para ambos jugadores que "ambos permanecen en silencio".`,
            },
            {
              type: 'mcq',
              title: "Encuentra el equilibrio",
              body: r`Dos cafeterías eligen sus precios. Cada celda muestra (beneficio del Café A, beneficio del Café B):

| | **B: alto** | **B: bajo** |
|---|---|---|
| **R: alto** | 10, 10 | 2, 14 |
| **R: bajo** | 14, 2 | 5, 5 |`,
              prompt: "¿Qué es el equilibrio de Nash?",
              choices: [
                { t: "Ambos precios bajos (5, 5)", ok: true },
                { t: "Ambos precios altos (10, 10)", why: "Si B tiene precios altos, A gana más cambiando a precios bajos (14 > 10). Entonces no es estable." },
                { t: "A alto, B bajo", why: "Entonces A cambiaría a bajo (5 > 2)." },
              ],
              explain: r`Comprueba cada celda para ver si hay un cambio unilateral rentable. Sólo (bajo, bajo) no tiene ninguno: si cualquiera de los cafés subiera su precio por sí solo, su beneficio bajaría de 5 a 2. Es una guerra de precios, un dilema del prisionero en los negocios. Los cárteles intentan (a menudo ilegalmente) escapar de él fijando precios elevados.`,
            },
            {
              type: 'numeric',
              title: "Centavos a juego",
              body: r`Dos jugadores muestran cada uno una moneda, cara o cruz. Si coinciden, el jugador 1 gana £1 del jugador 2; si difieren, el jugador 2 gana £1.`,
              prompt: "¿Cuántos equilibrios de Nash con elecciones simples y no aleatorias tiene este juego?",
              answer: 0,
              wrong: [{ v: 1, why: "Comprueba cada uno de los cuatro resultados: en cada uno, el jugador perdedor gana al cambiar." }, { v: 2, why: "En (cara, cara), el jugador 2 cambiaría a cruz. Cada resultado tiene alguien que quiere cambiar." }],
              explain: r`Ninguno: en todos los resultados el perdedor quiere cambiar y el ciclo nunca se estabiliza. El teorema de Nash garantiza un equilibrio sólo una vez que se permite la **aleatorización**: aquí, cada uno juega cara y cruz la mitad del tiempo. Esa es la siguiente lección.`,
            },
            {
              type: 'interactive',
              title: "El tiro penal",
              body: r`Un pateador es más fuerte hacia la izquierda. Oportunidades de puntuación: patada a la izquierda vs portero zambulléndose hacia la izquierda 60%, izquierda vs zambullida hacia la derecha 95%, derecha vs zambullida hacia la izquierda 90%, derecha vs zambullida hacia la derecha 40%. El portero se lanza hacia la izquierda con probabilidad $q$. Encuentra el $q$ que deja al pateador **sin** mejor opción, por lo que también podrían mezclarse.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0.3, ymax: 1, grid: false, height: 280, axes: { xlabel: "posibilidad de que el portero se lance hacia la izquierda, q", ylabel: "oportunidad de anotar del pateador", xticks: 0.2, yticks: 0.1, yAt: 0 },
                params: { q: { min: 0, max: 1, step: 0.01, value: 0.3, label: 'q', color: 'ink', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => 0.6 * x + 0.95 * (1 - x), color: 'coral', width: 3 }, { f: (x) => 0.9 * x + 0.4 * (1 - x), color: 'blue', width: 3 }],
                points: [{ x: (p) => p.q, y: (p) => 0.6 * p.q + 0.95 * (1 - p.q), color: 'coral' }, { x: (p) => p.q, y: (p) => 0.9 * p.q + 0.4 * (1 - p.q), color: 'blue' }],
                readout: (p) => { const L = 0.6 * p.q + 0.95 * (1 - p.q), R = 0.9 * p.q + 0.4 * (1 - p.q); return `patada izquierda (coral): **${(100 * L).toFixed(1)}%** · patada derecha (azul): **${(100 * R).toFixed(1)}%** · mejor pateador: ${Math.abs(L - R) < 0.005 ? "ya sea" : L > R ? 'left' : 'right'}`; },
                goal: (p) => Math.abs(p.q - 0.647) < 0.01,
                hint: "Las líneas se cruzan donde 0,95 − 0,35q = 0,4 + 0,5q.",
                solution: { q: 0.65 },
              },
              explain: r`En $q = 0.55/0.85 \approx 0.65$ las dos líneas se cruzan: el pateador anota alrededor del 72% en ambos sentidos. Si el portero se lanzara hacia la izquierda con más frecuencia, el pateador siempre iría hacia la derecha y viceversa. La sorpresa: el portero debería lanzarse hacia el lado **fuerte** del pateador la mayor parte del tiempo. Los estudios sobre tiros penales reales encuentran que los jugadores se mezclan cerca de estas tasas de equilibrio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Caza del ciervo",
              body: r`Dos cazadores pueden cazar un ciervo juntos (una gran recompensa, pero sólo si **ambos** se comprometen) o cazar liebres solos (una pequeña recompensa garantizada).

| | **Otro: ciervo** | **Otro: liebre** |
|---|---|---|
| **Tú: ciervo** | 4, 4 | 0, 2 |
| **Tú: liebre** | 2, 0 | 2, 2 |`,
              prompt: "¿Cuántos equilibrios de Nash (con elecciones simples y no aleatorias) tiene este juego?",
              cols: 2,
              choices: [
                { t: '2', ok: true },
                { t: '1', why: r`Tanto "ciervo, ciervo" como "liebre, liebre" son estables. Verificar: de (liebre, liebre), cambiar a ciervo solo da 0 <2.` },
                { t: '0', why: "Cheque (ciervo, ciervo): cambiar a liebre da 2 <4, por lo que nadie quiere cambiar." },
              ],
              explain: r`(Venado, venado) es estable porque cambiar te lleva de 4 a 2. (Liebre, liebre) es estable porque cambiar te lleva de 2 a 0. La confianza decide cuál sucede: la caza del ciervo modela cualquier situación en la que la cooperación vale la pena sólo si todos se comprometen.`,
            },
          ],
          recap: [
            "Equilibrio de Nash: nadie puede ganar cambiando sólo su propia estrategia.",
            "Los juegos pueden tener un equilibrio o varios. Los equilibrios no tienen por qué ser buenos para todos.",
            "Comprueba cada resultado para ver si hay un cambio unilateral rentable.",
          ],
        },
      ],
    },
    {
      title: "Estrategia avanzada",
      summary: "Juegos aleatorios y repetidos.",
      lessons: [
        {
          id: 'mixed',
          title: "Estrategias mixtas",
          summary: "Por qué la aleatoriedad puede ser inteligente",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Piedra, papel, tijera",
              prompt: "¿Cuál es la mejor estrategia en piedra, papel y tijera contra un oponente inteligente?",
              choices: [
                { t: "Elige cada opción al azar, 1/3 de las veces cada una", ok: true },
                { t: "Siempre toca rock", why: "Un oponente inteligente se dará cuenta y jugará papel en todo momento." },
                { t: "Ciclo de piedra, papel y tijera en orden.", why: "Se puede explotar cualquier patrón predecible." },
              ],
              explain: r`Se puede explotar cualquier patrón. La aleatorización te vuelve igualmente impredecible: haga lo que haga tu oponente, ganas, pierdes y empatas un tercio de las veces cada vez. Ése es un equilibrio de Nash de **estrategia mixta**.`,
            },
            {
              type: 'explain',
              title: "Haz que tu oponente sea indiferente",
              body: r`En un equilibrio mixto, realizas una aleatorización para que tu oponente **no tenga motivos para preferir** ninguna de sus opciones. Si prefirieran uno, serías explotable.

El deporte profesional lo demuestra. Los futbolistas que lanzan tiros penales y los porteros que los enfrentan eligen izquierda y derecha en proporciones cercanas a lo que predice la teoría de juegos, como han descubierto estudios de miles de penales.`,
            },
            {
              type: 'numeric',
              title: "Tiros de penalti",
              body: r`Un delantero anota el 90% de las veces si el portero se lanza en dirección equivocada. Si el portero acierta, el delantero anota el 30% de las veces al patear a la izquierda y el 60% al patear a la derecha (el delantero es más fuerte por la derecha).`,
              prompt: r`Si el portero se lanza hacia la izquierda con probabilidad $q$, el delantero anota $0.3q + 0.9(1 - q)$ pateando hacia la izquierda y $0.9q + 0.6(1 - q)$ pateando hacia la derecha. ¿Qué valor de $q$ hace que el delantero sea indiferente entre los dos? (Dé un decimal).`,
              answer: 1 / 3,
              tol: 0.005,
              wrong: [{ v: 0.5, why: r`Ajusta las dos expresiones iguales: $0.3q + 0.9 - 0.9q = 0.9q + 0.6 - 0.6q$.` }],
              explain: r`$0.9 - 0.6q = 0.6 + 0.3q$, entonces $0.3 = 0.9q$ y $q = \tfrac13$. El portero debe lanzarse hacia la izquierda sólo un tercio del tiempo, protegiendo más a menudo el lado derecho más fuerte del delantero. Entonces el delantero anota el 70% en ambos sentidos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ver el equilibrio",
              prompt: r`Las dos líneas muestran la frecuencia con la que el delantero marca al patear a la izquierda o a la derecha, dependiendo de la frecuencia con la que $q$ se sumerja el guardatinas a la izquierda. Arrastra al mejor $q$ del guarda del guarda: el que deja al delantero el **menos** para ganar de cualquiera de las dos opciones.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0.2, ymax: 1, grid: 0.1, gridY: 0.1, height: 270, padL: 48, axes: { xlabel: "El portero se lanza hacia la izquierda (q)", ylabel: "puntuaciones del delantero", yAt: 0.2, xfmt: (v) => v.toFixed(1), yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { q: { min: 0, max: 1, step: 0.01, value: 0.8, slider: false } },
                curves: [{ f: (q) => 0.9 - 0.6 * q, color: 'blue', width: 3 }, { f: (q) => 0.6 + 0.3 * q, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.q, y: (p) => Math.max(0.9 - 0.6 * p.q, 0.6 + 0.3 * p.q), drag: { x: 'q' }, color: 'violet' }],
                extra: ({ plot, s }) => [
                  s('text', { x: plot.X(0.62), y: plot.Y(0.9 - 0.6 * 0.62) + 22, class: 'lbl fl-blue', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "patada a la izquierda" }),
                  s('text', { x: plot.X(0.62), y: plot.Y(0.6 + 0.3 * 0.62) - 12, class: 'lbl fl-coral', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: "patada derecha" }),
                ],
                readout: (p) => r`$q = ${p.q.toFixed(2)}$: la izquierda puntúa $${Math.round((0.9 - 0.6 * p.q) * 100)}\%$, la derecha puntúa $${Math.round((0.6 + 0.3 * p.q) * 100)}\%$; el delantero elige el mejor: $${Math.round(Math.max(0.9 - 0.6 * p.q, 0.6 + 0.3 * p.q) * 100)}\%$`,
                goal: (p) => Math.abs(p.q - 1 / 3) < 0.006,
                hint: "El delantero siempre elige la línea superior. Haga la línea superior lo más baja posible.",
                solution: { q: 0.33 },
              },
              explain: r`El delantero elige la línea más alta, por lo que el portero quiere el **punto más bajo del sobre superior**: donde se cruzan las líneas, en $q = \frac13$. Allí, el delantero anota el 70% haga lo que haga. Si se lanza hacia la izquierda con más frecuencia, el delantero patea hacia la derecha; con menos frecuencia y patean hacia la izquierda.`,
            },
            {
              type: 'numeric',
              title: "La parte del rock",
              prompt: r`En el equilibrio mixto piedra-papel-tijera, ¿con qué probabilidad cada jugador elige piedra? (3 decimales).`,
              answer: 1 / 3,
              tol: 0.001,
              explain: r`$\frac13$ cada uno. Se puede explotar cualquier sesgo: si tu oponente juega piedra el 40% del tiempo, siempre, en promedio, gana jugando papel.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Suma cero",
              prompt: "En un juego de suma cero (la ganancia de un jugador es exactamente la pérdida del otro), ¿qué garantiza un equilibrio de estrategias mixtas?",
              choices: [
                { t: "Cada jugador puede obtener un cierto pago promedio (el “valor” del juego), haga lo que haga el oponente.", ok: true },
                { t: "ambos jugadores ganan", why: "En un juego de suma cero, ambos no pueden ganar. Las ganancias y pérdidas se cancelan." },
                { t: "El juego siempre termina en empate.", why: "El equilibrio fija la recompensa esperada, no el resultado de cada juego." },
              ],
              explain: r`El **teorema minimax** de John von Neumann (1928) dice que en los juegos de suma cero de dos jugadores, las estrategias mixtas permiten a cada jugador garantizar el valor del juego. Ninguno de los jugadores puede ser explotado y ninguno puede explotar a un oponente perfecto.`,
            },
          ],
          recap: [
            "Las estrategias mixtas se aleatorizan para seguir siendo impredecibles.",
            "En un equilibrio mixto, cada jugador hace que el otro sea indiferente entre sus opciones.",
            "En los juegos de suma cero, minimax permite que cada lado garantice el valor del juego.",
          ],
        },
        {
          id: 'repeated',
          title: "Cooperación",
          summary: "Juegos repetidos y ojo por ojo",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Juegalo de nuevo",
              body: r`Ahora juega el dilema del prisionero **10 veces** contra el mismo oponente. Puntos (cuanto más alto, mejor): ambos cooperan, 3 cada uno. Desertas mientras ellos cooperan, 5 para ti y 0 para ellos. Ambos defectuosos, 1 cada uno.

Prueba diferentes oponentes. Juega al menos un juego completo.`,
              widget: { kind: 'ipd', rounds: 10 },
              gate: true,
              after: r`Contra **Ojo por ojo** (que copia tu movimiento anterior), la cooperación constante gana 30 puntos. Defectar obtiene un rápido 5, pero luego serás castigado cada vez que sigas desertando.`,
            },
            {
              type: 'explain',
              title: "Los torneos de Axelrod",
              body: r`Alrededor de 1980, el politólogo Robert Axelrod invitó a expertos a presentar estrategias para un torneo repetido del dilema del prisionero. El ganador fue la entrada más simple: **Tit for Tat**, presentada por Anatol Rapoport. Primero coopera, luego copia lo que hizo el oponente la última vez.

Las estrategias exitosas compartían cuatro rasgos: eran **amables** (nunca eran los primeros en desertar), **represalias** (castigaban la deserción), **perdonaban** (volvían a cooperar) y **claras** (fáciles de leer para los demás).`,
            },
            { /*anim:games*/
              type: 'explain',
              kicker: "Explora",
              title: "Cooperación en red",
              body: r`En 1992, Martin Nowak y Robert May colocaron a los jugadores en una parrilla. En cada ronda, todos juegan el dilema del prisionero con sus ocho vecinos y luego copian al vecino que obtuvo mejor puntuación. Sin memoria, sin estrategia: sólo imitación. Comience con un mar de cooperadores y **un** desertor en el medio.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 69, ymin: 0, ymax: 69, grid: false, axes: false, maxWidth: 420, pad: 4,
                animate: { param: 't', speed: 4, max: 91, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(90, Math.floor(p.t)), g = pdGens()[k], prev = pdGens()[Math.max(0, k - 1)], N = PD_N;
                  // blue: stayed a cooperator, coral: stayed a defector, amber: just defected, green: just started cooperating
                  const w = plot.X(1) - plot.X(0), key = `${k}:${w.toFixed(3)}`;
                  let paths = PD_DRAW.get(key);
                  if (!paths) {
                    paths = { blue: '', coral: '', amber: '', green: '' };
                    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
                      const a = prev[i * N + j], b = g[i * N + j], col = a ? (b ? 'coral' : 'green') : b ? 'amber' : 'blue';
                      paths[col] += `M${plot.X(j).toFixed(2)} ${plot.Y(i + 1).toFixed(2)}h${w.toFixed(2)}v${w.toFixed(2)}h${(-w).toFixed(2)}z`;
                    }
                    PD_DRAW.set(key, paths);
                  }
                  return Object.entries(paths).map(([col, d]) => s('path', { d, class: `fl-${col}`, opacity: col === 'blue' ? 0.35 : 0.9 }));
                },
                readout: (p) => { const k = Math.min(90, Math.floor(p.t)), g = pdGens()[k]; let d = 0; for (const v of g) d += v; return `redondo ${k} · {blue:cooperadores} ${(100 - (100 * d) / g.length).toFixed(0)}% · {coral:defectores} ${((100 * d) / g.length).toFixed(0)}%`; },
              },
              after: r`El desertor solitario crece hasta convertirse en un patrón perfectamente simétrico y en constante cambio, un "caleidoscopio evolutivo". Los desertores invaden, pero los grupos de cooperadores se protegen entre sí: dentro de un grupo, la mayoría de los cooperadores se encuentran con otros cooperadores y obtienen buenos resultados. Ninguna de las partes gana nunca por completo y la cooperación sobrevive sin memoria ni previsión, simplemente porque los vecinos interactúan con los vecinos.`,
            },
            {
              type: 'mcq',
              title: "Por qué ayuda la repetición",
              prompt: "¿Por qué la cooperación puede volverse racional en un juego repetido, cuando no es en una sola ronda?",
              choices: [
                { t: "Las rondas futuras crean una amenaza de represalias, por lo que desertar ahora te cuesta más adelante", ok: true },
                { t: "Los jugadores se hacen amigos.", why: "No se necesita amistad. La \"sombra del futuro\" cambia los incentivos, incluso para los jugadores puramente egoístas." },
                { t: "Los pagos cambian en cada ronda.", why: "Los pagos son los mismos en cada ronda. La diferencia es que las acciones de hoy afectan las respuestas del mañana." },
              ],
              explain: r`Cuando os volváis a encontrar, la traición de hoy invita al castigo de mañana. Esta "sombra del futuro" puede hacer de la cooperación una opción interesada, lo que ayuda a explicar la cooperación entre animales, empresas y naciones.`,
            },
            {
              type: 'mcq',
              title: "Movimientos ruidosos",
              prompt: r`En la vida real, los movimientos a veces se malinterpretan: una cooperación se confunde con una deserción. ¿Qué sucede cuando dos jugadores de ojo por ojo se enfrentan a errores ocasionales?`,
              choices: [
                { t: "Un error desencadena un eco interminable de represalias alternas; una estrategia más indulgente funciona mejor", ok: true },
                { t: "Nada: ojo por ojo se corrige inmediatamente", why: "Cada jugador copia el último movimiento del otro, por lo que una única deserción falsa rebota de un lado a otro." },
                { t: "Ambos pasan a cooperar para siempre.", why: "El ojo por ojo no tiene manera de romper el ciclo de represalias por sí solo." },
              ],
              explain: r`Después de una deserción por error, A castiga a B, luego B castiga a A, y así sucesivamente: una disputa. **Generoso ojo por ojo**, que perdona aproximadamente una de cada diez deserciones, se recupera de los errores y supera al simple ojo por ojo cuando hay ruido, un caso matemático a favor del perdón.`,
            },
            {
              type: 'numeric',
              title: "La paciencia paga",
              prompt: r`En un repetido dilema del prisionero con pagos $T = 5$ (tentación), $R = 3$ (cooperación mutua) y $P = 1$ (deserción mutua), la cooperación respaldada por la amenaza de deserción permanente es estable si el peso que $\delta$ otorga al futuro es al menos $\frac{T - R}{T - P}$. ¿Cuál es ese umbral?`,
              answer: 0.5,
              tol: 0.001,
              explain: r`$\frac{5 - 3}{5 - 1} = 0.5$. Los jugadores que valoran la próxima ronda al menos la mitad que ésta pueden mantener la cooperación: la "sombra del futuro".`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Última ronda",
              prompt: "Contra ojo por ojo durante exactamente 10 rondas, la mejor puntuación proviene de cooperar en las rondas 1 a 9 y desertar en la ronda 10. ¿Cuál es ese total?",
              answer: 32,
              wrong: [{ v: 30, why: "Eso es cooperar en cada ronda. Defectar en la última ronda añade 2 más, porque ojo por ojo no puede castigarte después." }, { v: 50, why: "Si desertas en cada ronda, Tit for Tat deserta desde la ronda 2 en adelante. Obtendrías 5 + 9 × 1 = 14." }],
              explain: r`Rondas 1 a 9: 3 puntos cada una = 27. Ronda 10: desertas mientras Tit for Tat coopera, ganando 5. Total: 32. La última ronda no tiene futuro, por lo que no hay castigo. (Hacer retroceder esta lógica desde la última ronda es un famoso acertijo en la teoría de juegos, llamado inducción hacia atrás).`,
            },
          ],
          recap: [
            "El juego repetido puede hacer que la cooperación sea racional: la sombra del futuro.",
            "ojo por ojo: amable, vengativo, indulgente y claro. Ganó los torneos de Axelrod.",
            "Con una ronda final conocida, vuelve el incentivo a desertar al final.",
          ],
        },
      ],
    },
    {
      title: "Juegos en la práctica",
      summary: "Movimientos en secuencia y subastas.",
      lessons: [
        {
          id: 'sequential',
          title: "Inducción hacia atrás",
          summary: "Piensa desde el final",
          icon: 'left',
          steps: [
            {
              type: 'explain',
              title: "Juegos por turnos",
              body: r`En muchos juegos, los jugadores se mueven **por turnos** y ven movimientos anteriores: ajedrez, negociaciones, una empresa que decide si ingresa a un mercado.

Para resolverlos, comience por el **final**: averigüe qué hará el último jugador en cada punto posible, luego qué hará el jugador anterior sabiendo eso, y así sucesivamente hasta el principio. Esto es **inducción hacia atrás**.`,
            },
            {
              type: 'mcq',
              title: "Una amenaza vacía",
              body: r`Un recién llegado está decidiendo si abrir una tienda al lado de una ya establecida. La tienda establecida amenaza con una guerra de precios si lo hace. Después de la entrada, una guerra de precios le da a la tienda establecida una ganancia de £1 millón; compartir el mercado pacíficamente le da 3 millones de libras esterlinas.`,
              prompt: "¿Debería el recién llegado creer la amenaza?",
              choices: [
                { t: "No: una vez que el recién llegado haya entrado, iniciar una guerra de precios le costaría a la tienda establecida £ 2 millones, por lo que no continuará.", ok: true },
                { t: "Sí: las amenazas siempre deben tomarse en serio", why: "Mira el último movimiento: después de la entrada, la tienda establecida prefiere £ 3 millones a £ 1 millón." },
                { t: "Sólo si el recién llegado es pequeño.", why: "La elección de la tienda establecida después de la entrada depende sólo de sus propios beneficios: 3 millones de libras superan a 1 millón de libras." },
              ],
              explain: r`La inducción retrospectiva muestra que la amenaza no es **creíble**. Las empresas reales intentan hacer creíbles las amenazas comprometiéndose por adelantado, por ejemplo creando capacidad adicional que les haga más barata una guerra de precios.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El juego del ultimátum",
              prompt: r`Divides £10 con un extraño: le ofreces $x$ y él acepta (a ambos se les paga) o lo rechaza (ambos no reciben nada). En los experimentos, la gente suele rechazar ofertas tacañas. Supongamos que se acepta una oferta de $x$ con probabilidad $\min\left(1, \frac{x}{4}\right)$. Arrastra para encontrar la oferta que maximice lo que espera conservar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 8, grid: 1, gridY: 1, height: 260, axes: { xlabel: "tu oferta x (£)", ylabel: "cantidad esperada retenida (£)" },
                params: { x: { min: 0, max: 10, step: 0.5, value: 1, slider: false } },
                curves: [{ f: (x) => keep(x), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.x, y: (p) => keep(p.x), drag: { x: 'x' }, color: 'coral' }],
                readout: (p) => r`oferta £${fix(p.x, 2)}: aceptada con probabilidad $${Math.min(1, p.x / 4).toFixed(2)}$; esperas mantener $£${keep(p.x).toFixed(2)}$`,
                goal: (p) => Math.abs(p.x - 4) < 1e-9,
                hint: "Por debajo de £4, cada libra extra ofrecida aumenta mucho las posibilidades de aceptación. Por encima de £4, se acepta de todos modos.",
                solution: { x: 4 },
              },
              explain: r`Oferta **£4** y quédate £6 seguro. Las ofertas más bajas corren el riesgo de ser rechazadas; Las ofertas más altas regalan dinero innecesariamente. Un respondedor perfectamente "racional" aceptaría cualquier oferta positiva (algo es mejor que nada), por lo que la inducción hacia atrás predice ofertas pequeñas, pero la gente real rechaza las divisiones injustas, y los proponentes reales suelen ofrecer entre un 40% y un 50%.`,
            },
            {
              type: 'numeric',
              title: "El ciempiés",
              body: r`Dos jugadores se turnan. Hay un bote que comienza en £2. En tu turno, puedes **tomar** la parte más grande (el bote se divide £k+1 para ti y £k−1 para el otro, donde el bote es de 2k) o **pasar**, lo que suma £2 al bote. El juego se detiene después de 100 pases como máximo.`,
              prompt: r`La inducción hacia atrás dice que el primer jugador debe tomar inmediatamente. Si ambos pasaran hasta el final, el bote final sería £2 + 100 × £2. ¿Qué tamaño tiene ese bote, en libras?`,
              unit: '£',
              answer: 202,
              wrong: [{ v: 200, why: "No olvides las £2 iniciales." }],
              explain: r`£ 202, frente al bote de £ 2 que la inducción hacia atrás dice que se dividirá de una vez. En cada paso, el que mueve gana al tomar justo antes que el otro, lo que se desenreda hasta el principio. En los experimentos, la mayoría de las personas pasan por un tiempo, ganando mucho más que la predicción "racional": una famosa tensión entre lógica y confianza.`,
            },
            {
              type: 'numeric',
              title: "Los árboles de caza crecen rápido",
              prompt: r`En un juego donde cada jugador tiene 30 movimientos posibles por turno, ¿cuántas secuencias diferentes de 4 movimientos (2 por cada jugador) hay?`,
              answer: 810000,
              explain: r`$30^4 = 810{,}000$. El ajedrez tiene un promedio de aproximadamente 35 movimientos por posición, por lo que mirar hacia adelante 10 movimientos significa aproximadamente $10^{15}$ posiciones: la inducción hacia atrás en el árbol completo es inútil, por lo que los programas buscan inteligentemente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Piratas",
              prompt: r`Tres piratas (clasificados A, B, C) se reparten 100 monedas de oro. A propone una división; si al menos la mitad de los piratas (incluido A) votan sí, se acepta; de lo contrario, A es arrojado por la borda y B le propone matrimonio a C. Los piratas son codiciosos y lógicos, y votan no si son indiferentes. ¿Qué debería proponer A?`,
              choices: [
                { t: 'A 99, B 0, C 1', ok: true },
                { t: 'A 34, B 33, C 33', why: "Demasiado generoso: A sólo necesita un voto más y C se puede comprar a bajo precio." },
                { t: 'A 100, B 0, C 0', why: "Entonces B y C votan no (C obtiene 0 en cualquier sentido y vota no si es indiferente)." },
              ],
              explain: r`Trabaja al revés. Si A no está, B propone "B 100, C 0" y aprueba con el propio voto de B (la mitad de dos). Así que C no obtiene nada a menos que A ofrezca algo: 1 moneda compra el voto de C y A se queda con 99. La inducción hacia atrás puede dar resultados tremendamente desiguales.`,
            },
          ],
          recap: [
            "Resuelve juegos secuenciales hacia atrás desde el final.",
            "Las amenazas que no se cumplirían no son creíbles.",
            "Las personas reales a menudo se apartan de la inducción hacia atrás (ultimátum, ciempiés).",
          ],
        },
        {
          id: 'auctions',
          title: "Subastas",
          summary: "Cómo pujar y qué ganan los vendedores",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Ofertas selladas",
              body: r`En una subasta de **puja en sobre cerrado**, todos escriben una oferta en secreto y gana la oferta más alta. Dos reglas comunes:
- **Primer precio:** el ganador paga su propia puja.
- **Segundo precio** (Vickrey): el ganador paga la **segunda oferta más alta**.

Las subastas de anuncios en línea, las ventas de espectro de radio y las subastas de arte utilizan variaciones de estas reglas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Sombrea tu oferta",
              prompt: r`En una subasta de primer precio, una pintura vale £80 para usted. Es igualmente probable que la oferta de su único rival esté entre £0 y £100. Su beneficio esperado es $(80 - b) \times P(\text{victoria})$. Arrastra hasta la oferta $b$ que la maximiza.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 80, ymin: 0, ymax: 20, grid: 10, gridY: 5, height: 260, axes: { xlabel: "su oferta b (£)", ylabel: "beneficio esperado (£)" },
                params: { b: { min: 0, max: 80, step: 1, value: 70, slider: false } },
                curves: [{ f: (b) => auctionProfit(b), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.b, y: (p) => auctionProfit(p.b), drag: { x: 'b' }, color: 'coral' }],
                readout: (p) => r`Oferta £${p.b}: gane con probabilidad $${(p.b / 100).toFixed(2)}$, obtenga ganancias si gana £${80 - p.b}, esperado $£${auctionProfit(p.b).toFixed(2)}$`,
                goal: (p) => p.b === 40,
                hint: "Ofertar más gana más a menudo pero gana menos cada vez. Lo mejor está a mitad de camino.",
                solution: { b: 40 },
              },
              explain: r`$(80 - b)\frac{b}{100}$ es una parábola que alcanza su punto máximo en $b = 40$: oferte **la mitad** de su valor. En las subastas de primer precio, ofertar su valor real garantiza cero ganancias, por lo que todos "sombrean" sus ofertas por debajo de lo que el artículo vale para ellos.`,
            },
            {
              type: 'numeric',
              title: "Segundo precio",
              prompt: r`En una subasta de segundo precio, usted ofrece £80 (su valor real) y las otras ofertas son £60 y £45. ¿Qué pagas?`,
              unit: '£',
              answer: 60,
              wrong: [{ v: 80, why: "Ganas, pero pagas la segunda oferta más alta." }],
              explain: r`Usted gana y paga £60, la segunda oferta más alta, para obtener una ganancia de £20.`,
            },
            {
              type: 'mcq',
              title: "La honestidad paga",
              prompt: r`¿Por qué ofertar exactamente su valor real es la mejor estrategia en una subasta de segundo precio, hagan lo que hagan los demás?`,
              choices: [
                { t: "Su oferta sólo decide **si** gana, no lo que paga; ofertar su valor significa que gana exactamente cuando el precio está por debajo de su valor", ok: true },
                { t: "Porque el subastador puede ver tu valor.", why: "Las ofertas están selladas y los valores son privados. La regla misma hace que la honestidad sea óptima." },
                { t: "No lo es: deberías pujar por debajo de tu valor", why: "El sombreado solo corre el riesgo de perder subastas que habría ganado a un precio inferior a su valor, sin reducir lo que paga." },
              ],
              explain: r`Haga una oferta más alta que su valor y podría ganar a un precio superior (una pérdida). Haga una oferta más baja y podría perder una subasta que habría ganado de manera rentable. Las ofertas veraces son una **estrategia dominante**: la visión de William Vickrey, reconocida con el Premio Nobel de 1996.`,
            },
            {
              type: 'mcq',
              title: "La maldición del ganador",
              prompt: r`Varias compañías petroleras pujan por derechos de perforación. Cada uno tiene una estimación de cuánto petróleo hay; las estimaciones son correctas en promedio. Gana la empresa con la estimación más alta. ¿Qué suele pasar?`,
              choices: [
                { t: "El ganador suele sobreestimar, por lo que a menudo paga de más.", ok: true },
                { t: "El ganador obtiene una ganga", why: "Ganar significa que su estimación fue la más optimista, que suele ser demasiado alta." },
                { t: "Nada especial: las estimaciones son correctas en promedio", why: "Correcto en promedio para todos los postores, pero la estimación **más alta** está sesgada hacia arriba." },
              ],
              explain: r`Esta es la **maldición del ganador**, descrita por primera vez por ingenieros petroleros en 1971: ganar te dice que todos los demás valoraban menos el artículo. Los postores inteligentes ajustan sus ofertas a la baja para tenerlo en cuenta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Equivalencia de ingresos",
              prompt: r`Dos postores tienen valores igualmente probables entre £0 y £100 y pujan con sinceridad en una subasta de segundo precio. El vendedor gana el menor de los dos valores, que promedia $\frac13$ del rango. ¿Cuáles son los ingresos esperados del vendedor, en libras? (1 decimal).`,
              unit: '£',
              answer: 100 / 3,
              tol: 0.05,
              wrong: [{ v: 50, why: r`Ese es el promedio de un valor. El **inferior** de dos promedios $\frac13$ del rango.` }, { v: 66.7, tol: 0.1, why: r`Ese es el valor promedio **más alto**. El vendedor recibe la segunda oferta más alta.` }],
              explain: r`£ 33,3. Sorprendentemente, una subasta de primer precio genera los mismos ingresos esperados: allí, cada postor ofrece la mitad de su valor, y el valor más alto promedia £66,7, por lo que la oferta ganadora promedia £33,3. Este **teorema de equivalencia de ingresos** dice que muchos formatos de subasta ganan lo mismo en promedio.`,
            },
          ],
          recap: [
            "Primer precio: sombree su oferta (con un rival uniforme, ofrezca la mitad de su valor).",
            "Segundo precio: ofrecer su verdadero valor es una estrategia dominante.",
            "Los ganadores tienden a sobreestimar (la maldición del ganador); Muchos formatos ganan lo mismo en promedio.",
          ],
        },
        {
          id: 'hawkdove',
          title: "Halcones y palomas",
          summary: "Estrategias evolutivamente estables",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "¿Pelear o compartir?",
              body: r`Los animales a menudo compiten por un recurso que vale $V$ (comida, territorio, pareja). En el modelo de John Maynard Smith, cada animal desempeña una de dos estrategias:
- un **halcón** siempre lucha y sigue luchando hasta que resulta herido o el otro se retira;
- una **paloma** se muestra pero se retira si es atacada y comparte si la otra también es una paloma.

Dos halcones pelean: cada uno gana la mitad de las veces pero corre el riesgo de sufrir una lesión que le cuesta $C$, por lo que, en promedio, cada uno obtiene $\frac{V - C}{2}$. Un halcón que se encuentra con una paloma se lo lleva todo ($V$, la paloma obtiene 0). Dos palomas comparten ($\frac{V}{2}$ cada una).`,
            },
            {
              type: 'numeric',
              title: "Una pelea costosa",
              prompt: r`El recurso vale $V = 2$ y una lesión cuesta $C = 6$. ¿Cuál es el beneficio promedio de un halcón cuando se encuentra con otro halcón?`,
              answer: -2,
              explain: r`$\frac{V - C}{2} = \frac{2 - 6}{2} = -2$. Cuando las peleas cuestan más que el premio, dos halcones pierden en promedio.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La mezcla estable",
              prompt: r`En una población con una fracción $p$ de halcones, cada animal se enfrenta a oponentes aleatorios. Compara los pagos promedio de halcones y palomas (con $V = 2$, $C = 6$) y encuentre la combinación donde **ninguno de los dos lo hace mejor**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: -2.2, ymax: 2.2, grid: false, height: 290, axes: { xlabel: "fracción de halcones p", ylabel: "pago promedio", xticks: 0.2, yticks: 1, yAt: -2.2 },
                params: { p: { min: 0, max: 1, step: 0.001, value: 0.8, label: "halcones", color: 'ink', format: (v) => `${(v * 100).toFixed(1)}%` } },
                curves: [{ f: () => 0, color: 'muted', width: 1.5, dash: true }, { f: (x) => (x * (2 - 6)) / 2 + (1 - x) * 2, color: 'coral', width: 3 }, { f: (x) => (1 - x) * 1, color: 'blue', width: 3 }],
                points: [{ x: (p) => p.p, y: (p) => (p.p * (2 - 6)) / 2 + (1 - p.p) * 2, color: 'coral' }, { x: (p) => p.p, y: (p) => 1 - p.p, color: 'blue' }],
                readout: (p) => { const H = -2 * p.p + 2 * (1 - p.p), D = 1 - p.p; return `halcón (coral) **${H.toFixed(2)}** · paloma (azul) **${D.toFixed(2)}** · ${Math.abs(H - D) < 0.01 ? "equilibrado" : H > D ? "a los halcones les va mejor, por eso se propagan" : "a las palomas les va mejor, por eso se propagan"}`; },
                goal: (p) => Math.abs(p.p - 1 / 3) < 0.005,
                hint: r`Ajusta $p\frac{V - C}{2} + (1 - p)V = (1 - p)\frac{V}{2}$.`,
                solution: { p: 0.333 },
              },
              explain: r`Las líneas se cruzan en $p = \frac{V}{C} = \frac13$. Con más halcones que eso, a las palomas les va mejor y a los halcones declinan; con menos, a los halcones les va mejor y aumentan. Entonces la población se establece en un tercio de halcones: una **estrategia evolutivamente estable** (ESS).`,
            },
            {
              type: 'mcq',
              title: "Autocorregible",
              prompt: r`Aparecen algunos halcones adicionales (por ejemplo, por mutación) en una población que se encuentra en la mezcla estable. ¿Qué ocurre?`,
              choices: [
                { t: "A los halcones ahora les va un poco peor que a las palomas, por lo que su participación vuelve a bajar", ok: true },
                { t: "Los halcones toman el relevo, porque ganan peleas", why: "Más halcones significan peleas entre halcones más costosas, lo que arrastra su recompensa promedio por debajo de la de las palomas." },
                { t: "Nada: cualquier mezcla es estable", why: "Sólo p = V/C es estable; lejos de eso, una estrategia funciona mejor." },
              ],
              explain: r`Una ESS resiste la invasión: cualquier pequeño cambio hace que a los recién llegados les vaya peor. La naturaleza no necesita ningún animal para calcular esto; la selección natural hace la aritmética.`,
            },
            {
              type: 'mcq',
              title: "Peleas baratas",
              prompt: r`Supongamos que las lesiones son leves, por lo que el costo es **menor** que el premio ($C < V$). ¿Cómo termina la población?`,
              choices: [
                { t: "Todos los halcones", ok: true },
                { t: "todas las palomas", why: r`Incluso contra los halcones, un halcón obtiene $\frac{V - C}{2} > 0$, que supera el 0 de una paloma.` },
                { t: "Sigue siendo una mezcla con p = V/C", why: r`$\frac{V}{C}$ es más de 1 aquí: no hay ningún punto de equilibrio mixto.` },
              ],
              explain: r`Si $C < V$, a los halcones les va mejor contra todos, por lo que la lucha toma el control. Las exhibiciones y retiros rituales evolucionan sólo cuando las peleas son costosas, razón por la cual tantas competencias con animales son en su mayoría engañosas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cornamenta",
              prompt: r`Para los ciervos que compiten por pareja, supongamos que el premio vale $V = 10$ y una lesión grave cuesta $C = 25$. ¿Qué porcentaje de la población juega al halcón en la combinación estable?`,
              unit: '%',
              answer: 40,
              tol: 0.5,
              explain: r`$p = \frac{V}{C} = \frac{10}{25} = 0.4$: **40%** halcones. Si las lesiones se volvieran más graves (digamos $C = 50$), los halcones caerían al 20%.`,
            },
          ],
          recap: [
            "Pagos halcón-paloma: (V − C)/2, V, 0 y V/2.",
            "Cuando C > V la mezcla estable tiene una fracción V/C de halcones.",
            "Una EEE no puede ser invadida: a los desviados les va peor.",
          ],
        },
      ],
    },
  ],
};
