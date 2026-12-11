import { quiralidad } from '../topics/figuras-quimica-relatividad.js';
import { fix } from '../lib/svg.js';
import { r, FS, view, pick } from './_chem.js';

// ---------- a carbon with four groups, built with a chosen handedness ----------
// groups: four [element, label] pairs in priority order (1 highest). 'R' or 'S' sets the arrangement.
const T = Math.acos(-1 / 3);
const DIRS = [[0, 1, 0], [Math.sin(T), Math.cos(T), 0], [Math.sin(T) * Math.cos(2.0944), Math.cos(T), Math.sin(T) * Math.sin(2.0944)], [Math.sin(T) * Math.cos(4.1888), Math.cos(T), Math.sin(T) * Math.sin(4.1888)]];
function centre(groups, config, { length = 1.3, mirror = false } = {}) {
  // lowest priority up; with a,b,c in slots 1,2,3 the centre is S, so R swaps the last two
  const slot = config === 'S' ? [1, 2, 3, 0] : [1, 3, 2, 0];
  const atoms = [['C', 0, 0, 0]];
  groups.forEach(([el, label], k) => {
    const d = DIRS[slot[k]];
    atoms.push([el, d[0] * length, d[1] * length, (mirror ? -1 : 1) * d[2] * length, label ? { label } : undefined].filter((x) => x !== undefined));
  });
  return { atoms, bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] };
}
const HALO = [['Br'], ['Cl'], ['F'], ['H']];
const BCF = centre(HALO, 'R');
const BCF_MIRROR = centre(HALO, 'R', { mirror: true });
// CH2BrCl: Br and Cl in the z = 0 plane, the hydrogens either side of it, so reflecting z gives the same molecule
const ch2 = (sign) => ({ atoms: [['C', 0, 0, 0], ['Br', 0, 1.3, 0], ['Cl', 1.3 * DIRS[1][0], 1.3 * DIRS[1][1], 0], ['H', 1.3 * DIRS[2][0], 1.3 * DIRS[2][1], sign * 1.3 * DIRS[2][2]], ['H', 1.3 * DIRS[3][0], 1.3 * DIRS[3][1], sign * 1.3 * DIRS[3][2]]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] });
const CH2 = ch2(1);
const CH2_MIRROR = ch2(-1);
// alanine as groups: NH2 > COOH > CH3 > H
const ALA = [['N', 'NH₂'], ['C', 'COOH'], ['C', 'CH₃'], ['H']];

// a molecule to turn so it lines up with a fixed ghost on the left
const GHOST_TURN = [20, 35];
const matchWidget = (ghost, mover, o = {}) => ({ kind: 'mol3d', mode: 'match', h: 300, scale: 70, match: { ...ghost, turn: GHOST_TURN, label: o.label || "objetivo" }, ...mover, turn: o.turn || [70, 160], ...o });

// polarimeter: light through an analyser at angle a, sample turns the plane by rot
const bright = (a, rot) => Math.cos(((a - rot) * Math.PI) / 180) ** 2;

// ---------- retinal: light twists the C11=C12 bond, turning the bent 11-cis form into straight all-trans ----------
const RET_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// the all-trans chain: C6 (on the ring), C7 … C15, then the nitrogen that links it to the protein
const RET_CHAIN = Array.from({ length: 11 }, (_, i) => [2.25 + i * 0.56, 3.05 + (i % 2 ? 0.32 : 0)]);
const RET_DOUBLE = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]]; // C7=C8, C9=C10, C11=C12, C13=C14, C15=N
const RET_METHYL = [3, 7]; // methyl groups on C9 and C13
// turn a point of the tail by angle a about the C11=C12 axis (a = 0: trans, π: cis); returns [x, y, depth]
const retRot = ([x, y], a) => {
  const [ax, ay] = RET_CHAIN[5], [bx, by] = RET_CHAIN[6], L = Math.hypot(bx - ax, by - ay), ex = (bx - ax) / L, ey = (by - ay) / L;
  const along = (x - ax) * ex + (y - ay) * ey, d = (x - ax) * -ey + (y - ay) * ex;
  return [ax + along * ex - ey * d * Math.cos(a), ay + along * ey + ex * d * Math.cos(a), d * Math.sin(a)];
};
const retPos = (i, a) => (i <= 6 ? [...RET_CHAIN[i], 0] : retRot(RET_CHAIN[i], a));
const retAngle = (t) => Math.PI * (1 - RET_SM((t - 1.3) / 0.9));

// ---------- polarised light through a sugar solution: the plane of vibration turns steadily along the tube ----------
const ROT_X0 = 3.0, ROT_X1 = 7.2, ROT_DEG = 33;
const rotPhi = (x) => ((ROT_DEG * Math.min(1, Math.max(0, (x - ROT_X0) / (ROT_X1 - ROT_X0)))) * Math.PI) / 180;

export default {
  id: 'chirality',
  subject: 'physics',
  title: "Estereoquímica",
  level: "Avanzado",
  cover: 'chirality',
  tagline: "Moléculas diestras y zurdas: estereocentros, R y S, cis y trans, y fármacos de imagen especular.",
  description: r`Algunas moléculas vienen en versiones para diestros y zurdos que son imágenes especulares pero que no se pueden superponer, como un par de manos. Gire moléculas 3D con el dedo para tratar de hacerlas coincidir, encuentre los estereocentros que causan la lateralidad, clasifique los grupos según las reglas de Cahn-Ingold-Prelog y nombre cada centro R o S. Luego encuentre moléculas con dos centros, isómeros cis-trans (uno de ellos es como ve), la forma en que las moléculas quirales tuercen la luz y por qué las dos manos de un medicamento pueden actuar de manera completamente diferente en el cuerpo.`,
  prereq: "Química orgánica, y Geometría molecular",
  chapters: [
    {
      title: "Lateralidad",
      summary: "Imágenes reflejadas que no coinciden.",
      lessons: [
        {
          id: 'hands',
          title: "Imágenes espejo",
          summary: "Moléculas con mano izquierda y derecha.",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Tus dos manos",
              body: r`Tu mano izquierda es la imagen especular de tu derecha, pero no puedes colocar una exactamente encima de la otra: un guante izquierdo no se ajusta a una mano derecha. Objetos como este son **quirales** (del griego mano). Una taza, una cuchara o una pelota son **achiral**: su imagen especular es el mismo objeto.

Las moléculas también pueden ser quirales. En las siguientes pantallas intentarás girar una molécula hasta que coincida con su imagen especular. Arrastra para girarlo; la lectura cuenta cuántos átomos se alinean con el objetivo descolorido.`,
            },
            {
              type: 'interactive',
              title: "Una molécula que coincide",
              prompt: r`A la izquierda está $\mathrm{CH_2BrCl}$; a la derecha, su imagen especular, vuelta. Gire el de la derecha hasta que cada átomo se alinee con el objetivo.`,
              widget: matchWidget(CH2, CH2_MIRROR, { solution: { turn: GHOST_TURN }, label: 'CH₂BrCl', hint: "Primero coloque el bromo y el cloro; los dos hidrógenos pueden intercambiarse." }),
              explain: r`Encaja: con dos hidrógenos idénticos, la imagen especular es simplemente la molécula original invertida. $\mathrm{CH_2BrCl}$ tiene un **plano especular** a través de C, Br y Cl, y cualquier molécula con un plano especular es aquiral.`,
            },
            {
              type: 'explain',
              title: "Ahora uno que no lo hará",
              body: r`Reemplace un hidrógeno con flúor: $\mathrm{CHBrClF}$, con cuatro grupos **diferentes** en el carbono. Intenta combinarlo con su imagen reflejada.`,
              widget: matchWidget(BCF, BCF_MIRROR, { label: 'CHBrClF' }),
              after: r`Se gire como se mire, como mucho se alinean tres átomos (el carbono y dos grupos); los otros dos siempre se intercambian. Las dos formas son moléculas diferentes, llamadas **enantiómeros**.`,
            },
            {
              type: 'mcq',
              title: "La prueba",
              prompt: "¿Cuál es una señal confiable de que una molécula es aquiral?",
              choices: [
                { t: "Tiene un plano especular: una mitad se refleja sobre la otra.", ok: true },
                { t: "Contiene un átomo de carbono.", why: "La mayoría de los compuestos de carbono son aquirales (metano, etanol, benceno...)." },
                { t: "Es plano cuando se dibuja en papel.", why: "Los dibujos son planos; la molécula real es 3D." },
              ],
              explain: r`Una molécula con un plano especular interno es idéntica a su imagen especular, por lo que no puede ser quiral. (Estrictamente, cualquier simetría "inadecuada" descarta la quiralidad, pero un plano especular es, con diferencia, el más común).`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "¿Quiral o no?",
              prompt: "¿Cuáles de estos objetos cotidianos son quirales?",
              choices: [
                { t: "un tornillo", ok: true },
                { t: "un guante", ok: true },
                { t: "Una escalera de caracol", ok: true },
                { t: "Una taza de café (simple)", why: "Un plano que pasa por el asa refleja la taza sobre sí misma." },
                { t: "un futbol", why: "Una esfera tiene infinitos planos especulares." },
              ],
              explain: r`Las hélices (tornillos, escaleras, ADN) giran en un sentido y su imagen especular lo hace en el otro. Los guantes y los zapatos vienen en pares por la misma razón.`,
            },
          ],
          recap: [
            "Quiral: no superponible a su imagen especular. Las dos formas son enantiómeros.",
            "Un plano especular hace que una molécula sea aquiral.",
          ],
        },
        {
          id: 'centres',
          title: "Estereocentros",
          summary: "Cuatro grupos diferentes",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Cuatro vecinos diferentes",
              body: r`La causa más común de quiralidad es un carbono que porta **cuatro grupos diferentes**: un **estereocentro** (o centro quiral). Al intercambiar dos de sus grupos, la molécula se convierte en su imagen especular.

Para detectar uno, verifique cada carbono: ¿tiene cuatro enlaces simples con cuatro grupos que son todos diferentes, contando el grupo completo (un $\mathrm{CH_2CH_3}$ es diferente de un $\mathrm{CH_3}$)?`,
            },
            {
              type: 'interactive',
              title: 'Butan-2-ol',
              prompt: r`Toca el estereocentro en butan-2-ol.`,
              widget: pick({ smiles: 'CC(O)CC', style: 'skeletal', bond: 72, h: 220, pick: (i, a) => a.el === 'C', answer: [1], extraMsg: "Ese carbono tiene dos o tres hidrógenos idénticos." }),
              explain: r`Carbon 2 lleva H, OH, $\mathrm{CH_3}$ y $\mathrm{CH_2CH_3}$: cuatro grupos diferentes. Los otros carbonos tienen dos o tres hidrógenos, por lo que no pueden ser estereocentros.`,
            },
            {
              type: 'interactive',
              title: "Ibuprofeno",
              prompt: r`El ibuprofeno tiene un estereocentro. Tócalo.`,
              widget: pick({ smiles: 'CC(C)CC1=CC=C(C=C1)C(C)C(=O)O', style: 'skeletal', bond: 46, h: 240, pick: (i, a) => a.el === 'C', answer: [10], extraMsg: "Ese carbono tiene dos grupos idénticos (o está en un anillo plano con un doble enlace)." }),
              explain: r`El carbono entre el anillo y el grupo COOH: lleva H, $\mathrm{CH_3}$, COOH y el anillo. El punto de ramificación de la izquierda tiene dos grupos $\mathrm{CH_3}$ idénticos y los carbonos del anillo con dobles enlaces tienen sólo tres vecinos.`,
            },
            {
              type: 'interactive',
              title: "Mentol",
              prompt: r`El mentol (el refrescante sabor de la menta) tiene tres estereocentros, todos en su anillo. Toca los tres.`,
              widget: pick({ smiles: 'CC(C)C1CCC(C)CC1O', style: 'skeletal', bond: 56, h: 260, pick: (i, a) => a.el === 'C', answer: [3, 6, 9], extraMsg: "Ese carbono tiene dos grupos idénticos (dos H o dos CH₃).", missMsg: "Algunos estereocentros aún no están marcados: observe cada carbono del anillo que lleva un sustituyente." }),
              explain: r`Los tres carbonos del anillo llevan el grupo isopropilo, el grupo metilo y el OH. En cada uno de ellos, las dos formas de rodear el anillo son diferentes, por lo que los cuatro grupos son todos distintos. Tres centros permiten los estereoisómeros $2^3 = 8$, pero sólo uno, (-)-mentol, tiene un fuerte efecto refrescante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Azúcar",
              prompt: r`La glucosa de cadena abierta es $\mathrm{HOCH_2{-}CH(OH){-}CH(OH){-}CH(OH){-}CH(OH){-}CHO}$. ¿Cuántos estereocentros tiene?`,
              hint: r`Mira los cuatro carbonos del medio, cada uno escrito CH(OH). Cada uno lleva H, OH y dos cadenas diferentes. Los dos carbonos finales no.`,
              answer: 4,
              wrong: [{ v: 6, why: r`Los carbonos terminales no pueden ser estereocentros: uno tiene dos H, el otro es un C=O.` }, { v: 5, why: r`El carbono $\mathrm{CH_2OH}$ tiene dos hidrógenos.` }],
              explain: r`Los cuatro carbonos CH(OH) en el medio. Con las posibles disposiciones de $2^4 = 16$, la glucosa tiene 15 hermanos estereoisómeros, incluidas la galactosa y la manosa, que saben y se comportan de manera diferente.`,
            },
          ],
          recap: [
            "Un carbono con cuatro grupos diferentes es un estereocentro.",
            "CH₂, CH₃, C=O y los carbonos de anillos planos con dobles enlaces nunca son estereocentros.",
          ],
        },
      ],
    },
    {
      title: "Nombrar manos",
      summary: "Prioridades, R y S.",
      lessons: [
        {
          id: 'cip',
          title: "Prioridad de los sustituyentes",
          summary: "Las reglas de Cahn-Ingold-Prelog",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "¿Quién viene primero?",
              body: r`Para nombrar un estereocentro, primero clasificamos sus cuatro grupos (Cahn, Ingold y Prelog, 1956):
1. Mira el átomo directamente unido: un **número atómico** más alto gana (Br > Cl > S > F > O > N > C > H).
2. Si están empatados, compare los conjuntos de átomos que están un enlace más alejado, el más alto primero, hasta que haya una diferencia.
3. Un doble enlace cuenta como dos enlaces simples para ese átomo (C=O cuenta como C unido a O, O).`,
            },
            {
              type: 'interactive',
              title: "Clasificar por número atómico",
              prompt: r`Toca los cuatro grupos de este carbono en orden de prioridad, el más alto primero.`,
              widget: { kind: 'mol3d', mode: 'pick', h: 280, scale: 80, ...BCF, pick: { ordered: true, answer: [1, 2, 3, 4] }, hint: "Ordenar por número atómico: Br (35), Cl (17), F (9), H (1)." },
              explain: r`Bromo (35), cloro (17), flúor (9), hidrógeno (1). El hidrógeno siempre es el último cuando está presente.`,
            },
            {
              type: 'order',
              title: "Grupos comunes",
              prompt: r`Ordene estos grupos por prioridad CIP, el más alto primero.`,
              items: [r`$-\mathrm{OH}$`, r`$-\mathrm{NH_2}$`, r`$-\mathrm{COOH}$`, r`$-\mathrm{CH_3}$`, r`$-\mathrm{H}$`],
              explain: r`O (8) vence a N (7) vence a C (6). Tanto COOH como $\mathrm{CH_3}$ comienzan con carbono, así que mire más lejos: el carbono de COOH transporta (O, O, O) (el doble enlace cuenta dos veces), el de $\mathrm{CH_3}$ transporta (H, H, H). O vence a H, por lo que COOH se ubica por encima de $\mathrm{CH_3}$.`,
            },
            {
              type: 'interactive',
              title: "Alanina",
              prompt: r`La alanina, un aminoácido, tiene $\mathrm{NH_2}$, COOH, $\mathrm{CH_3}$ y H en su estereocentro. Tócalos en orden de prioridad.`,
              widget: { kind: 'mol3d', mode: 'pick', h: 280, scale: 80, ...centre(ALA, 'S'), pick: { ordered: true, answer: [1, 2, 3, 4] }, hint: "Nitrógeno primero; luego decida entre los dos grupos de carbono según lo que está unido a ellos." },
              explain: r`$\mathrm{NH_2}$ (N), luego COOH (C que lleva O, O, O), luego $\mathrm{CH_3}$ (C que lleva H, H, H), luego H.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una llamada más cercana",
              prompt: r`¿Cuál ocupa un lugar más alto: $-\mathrm{CH_2OH}$ o $-\mathrm{CH(CH_3)_2}$ (isopropilo)?`,
              choices: [
                { t: r`$-\mathrm{CH_2OH}$`, ok: true },
                { t: r`$-\mathrm{CH(CH_3)_2}$`, why: "Compara los conjuntos unidos al primer carbono, el más alto primero: (O, H, H) versus (C, C, H). La primera diferencia decide: O vence a C." },
              ],
              explain: r`Ambos comienzan con C. Siguientes conjuntos: $\mathrm{CH_2OH}$ tiene (O, H, H), isopropilo (C, C, H). Compara primero el átomo más alto: O vence a C, por lo que gana $\mathrm{CH_2OH}$, aunque el isopropilo tiene más carbonos. Es el primer punto de diferencia lo que cuenta, no el total.`,
            },
          ],
          recap: [
            "Clasificar por número atómico del átomo adjunto; romper lazos un vínculo más lejos.",
            "Los dobles enlaces cuentan su átomo dos veces; La primera diferencia gana.",
          ],
        },
        {
          id: 'rs',
          title: "¿R o S?",
          summary: "En sentido horario o antihorario",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Regla del volante",
              body: r`Con prioridades conocidas:
1. Gire la molécula de modo que el grupo **de menor prioridad** (generalmente H) apunte **en dirección opuesta** a usted, detrás del carbono.
2. Traza 1 → 2 → 3 alrededor de los otros tres grupos.
3. **En el sentido de las agujas del reloj** es **R** (latín *rectus*, derecha); **en el sentido contrario a las agujas del reloj** es **S** (*siniestro*, izquierda).

Es como sostener un volante con la columna (la H) apuntando en dirección opuesta a usted.`,
            },
            {
              type: 'interactive',
              title: "Apunta la H hacia afuera",
              prompt: r`Gira este $\mathrm{CHBrClF}$ hasta que el hidrógeno apunte directamente hacia ti, escondido detrás del carbón.`,
              widget: { kind: 'mol3d', mode: 'point', h: 300, scale: 85, ...BCF, point: 4, pointName: 'hydrogen', turn: [20, 30], solution: { turn: [-90, 0] } },
              explain: r`Ahora el bromo, el cloro y el flúor se abren en abanico hacia ti como los radios de un volante, y puedes leer su orden.`,
            },
            {
              type: 'mcq',
              title: "Léelo",
              prompt: r`Con H apuntando hacia afuera, vaya Br (1) → Cl (2) → F (3). ¿Este centro es R o S? (Gírelo nuevamente si es necesario).`,
              widget: { kind: 'mol3d', mode: 'point', h: 280, scale: 85, ...BCF, point: 4, pointName: 'hydrogen', turn: [-90, 0] },
              choices: [
                { t: "R: en el sentido de las agujas del reloj", ok: true },
                { t: "S: en sentido antihorario", why: "Mira nuevamente con el H directamente detrás del carbono: Br → Cl → F gira en el sentido de las agujas del reloj." },
              ],
              explain: r`En el sentido de las agujas del reloj: se trata del (R)-bromoclorofluorometano. Su imagen especular, con dos grupos cualesquiera intercambiados, es el enantiómero (S).`,
            },
            {
              type: 'mcq',
              title: "Alanina en tu cuerpo",
              prompt: r`Esta es la alanina que se encuentra en las proteínas. Prioridades: $\mathrm{NH_2}$ > COOH > $\mathrm{CH_3}$ > H. Aleja H y decide: ¿R o S?`,
              widget: { kind: 'mol3d', mode: 'point', h: 280, scale: 85, ...centre(ALA, 'S'), point: 4, pointName: 'hydrogen', turn: [10, 60] },
              choices: [
                { t: 'S', ok: true },
                { t: 'R', why: r`Con H apuntando hacia afuera, $\mathrm{NH_2}$ → COOH → $\mathrm{CH_3}$ corre en sentido antihorario.` },
              ],
              explain: r`(S)-alanina. Casi todos los aminoácidos de los seres vivos tienen la misma lateralidad (llamada L; en términos de R/S, es S para todos ellos excepto la cisteína, y la glicina no tiene ningún estereocentro). Por qué la vida eligió una mano sigue siendo una pregunta abierta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "H hacia ti",
              prompt: "En un dibujo, el hidrógeno apunta hacia ti y 1 → 2 → 3 corre en el sentido de las agujas del reloj. ¿Cuál es la configuración?",
              choices: [
                { t: "S: visto desde el lado equivocado, la respuesta cambia", ok: true },
                { t: 'R', why: "En el sentido de las agujas del reloj significa R solo cuando la prioridad más baja apunta hacia afuera. Visto de frente, la dirección es inversa." },
              ],
              explain: r`Mirar desde el lado opuesto se invierte en sentido horario y antihorario, así que lee la respuesta e intercámbiala. Un atajo útil cuando no puedes girar un dibujo.`,
            },
          ],
          recap: [
            "Lejos de la prioridad más baja; traza 1→2→3: en el sentido de las agujas del reloj R, en el sentido contrario a las agujas del reloj S.",
            "Si la prioridad más baja apunta hacia usted, intercambie su respuesta.",
          ],
        },
        {
          id: 'two',
          title: "Dos estereocentros",
          summary: "Enantiómeros y diastereómeros.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Más centros, más isómeros",
              body: r`Cada estereocentro puede ser R o S, por lo que una molécula con centros $n$ tiene hasta estereoisómeros $2^n$. Con dos centros: RR, SS, RS y SR.
- RR y SS son imágenes especulares entre sí: **enantiómeros**.
- RR y RS son estereoisómeros pero **no** imágenes especulares: **diastereómeros**.

Los enantiómeros tienen propiedades físicas idénticas (excepto cómo distorsionan la luz y cómo interactúan con otras cosas quirales). Los diastereómeros se diferencian en todo: punto de fusión, solubilidad, sabor.`,
            },
            {
              type: 'numeric',
              title: "Tres centros",
              prompt: r`¿Cuál es el número máximo de estereoisómeros de una molécula con tres estereocentros?`,
              answer: 8,
              wrong: [{ v: 6, why: "Cada centro duplica la cuenta: 2×2×2." }],
              explain: r`$2^3 = 8$: cuatro pares de enantiómeros. El colesterol, con 8 centros, podría tener en principio 256 formas; la naturaleza hace solo uno.`,
            },
            {
              type: 'mcq',
              title: "Nombra la relación",
              prompt: "(2R,3R)- y (2R,3S)-2,3-dibromopentano son:",
              choices: [
                { t: "diastereómeros", ok: true },
                { t: "Enantiómeros", why: "Las imágenes especulares tienen todos los centros invertidos: (2R,3R) ↔ (2S,3S)." },
                { t: "la misma molecula", why: "Un centro es diferente, por lo que son estereoisómeros diferentes." },
              ],
              explain: r`Sólo un centro difiere, por lo que no son imágenes especulares: los diastereómeros. El enantiómero de (2R,3R) es (2S,3S).`,
            },
            {
              type: 'explain',
              title: "Meso: un espejo escondido",
              body: r`El ácido tartárico (de las uvas) tiene dos estereocentros que llevan los mismos cuatro grupos. Su forma RS tiene un **plano de espejo** interno entre los dos centros: una mitad se refleja sobre la otra. Por tanto, es aquiral y RS y SR son la misma molécula. Esto se llama compuesto **meso**.

Entonces el ácido tartárico tiene sólo **tres** estereoisómeros, no cuatro: RR, SS y meso. Louis Pasteur descubrió la destreza molecular en 1848 clasificando cristales de sales de tartrato a mano, con una lupa.`,
              widget: view('OC(=O)C(O)C(O)C(=O)O', { h: 200, style: 'skeletal', bond: 60 }),
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Separándolos",
              prompt: "Una mezcla contiene dos diastereómeros. ¿Se pueden separar mediante destilación o cristalización ordinaria?",
              choices: [
                { t: "Sí: los diastereómeros tienen diferentes propiedades físicas.", ok: true },
                { t: "No: los estereoisómeros siempre tienen propiedades idénticas", why: "Sólo los enantiómeros tienen propiedades idénticas (no quirales)." },
              ],
              explain: r`Los diastereómeros hierven y cristalizan de manera diferente, por lo que los métodos comunes funcionan. Los enantiómeros necesitan un ayudante quiral: el truco clásico es hacerlos reaccionar con un único enantiómero de otra cosa, lo que convierte el par en diastereómeros separables.`,
            },
          ],
          recap: [
            "Hasta 2ⁿ estereoisómeros para n centros.",
            "Enantiómeros: todos los centros invertidos (imágenes especulares). Diastereómeros: algunos invertidos.",
            "Los compuestos meso tienen estereocentros pero un plano especular: aquiral.",
          ],
        },
      ],
    },
    {
      title: "Manualidad en el trabajo",
      summary: "Dobles enlaces, luz y drogas.",
      lessons: [
        {
          id: 'cistrans',
          title: "Cis y trans",
          summary: "Bloqueado por un doble vínculo",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Sin girar",
              body: r`Un doble enlace C=C no puede girar (su enlace π se rompería; consulte Formas moleculares). Entonces, cuando cada carbono del doble enlace lleva dos grupos diferentes, hay dos disposiciones: **cis** (grupos similares en el mismo lado) y **trans** (lados opuestos). Son diastereómeros.`,
              widget: view(null, { atoms: [['C', 110, 105], ['C', 190, 105], ['C', 60, 45], ['C', 240, 45], ['C', 410, 105], ['C', 490, 105], ['C', 360, 45], ['C', 540, 165]], bonds: [[0, 1, 2], [0, 2, 1], [1, 3, 1], [4, 5, 2], [4, 6, 1], [5, 7, 1]], h: 200, style: 'skeletal', extra: ({ s }) => [s('text', { x: 150, y: 185, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: 'cis-but-2-ene' }), s('text', { x: 450, y: 185, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: 'trans-but-2-ene' })] }),
            },
            {
              type: 'multi',
              title: "¿Cuál puede ser cis o trans?",
              prompt: "¿Cuáles de estos alquenos tienen formas cis y trans?",
              choices: [
                { t: r`$\mathrm{CH_3CH{=}CHCH_3}$ (pero-2-ene)`, ok: true },
                { t: r`$\mathrm{ClCH{=}CHCl}$`, ok: true },
                { t: r`$\mathrm{CH_2{=}CHCH_3}$ (propeno)`, why: "Un carbono del doble enlace lleva dos átomos de H idénticos." },
                { t: r`$\mathrm{(CH_3)_2C{=}CH_2}$`, why: "Ambos carbonos llevan un par de grupos idénticos." },
              ],
              explain: r`Cada carbono del C=C debe llevar dos grupos **diferentes**. Si cualquiera de los extremos tiene dos grupos idénticos, voltear no hace ninguna diferencia.`,
            },
            {
              type: 'mcq',
              title: "Grasas",
              prompt: "Las “grasas trans” están relacionadas con enfermedades cardíacas. Los aceites vegetales naturales tienen en su mayoría dobles enlaces cis. ¿Por qué la forma importa físicamente?",
              choices: [
                { t: "Los enlaces cis retuercen la cadena, por lo que las moléculas se compactan libremente y permanecen líquidas; Las cadenas trans son rectas y se empaquetan como grasas saturadas.", ok: true },
                { t: "Las grasas trans contienen más calorías", why: "Las calorías son aproximadamente las mismas; la forma cambia la forma en que se empaquetan las cadenas." },
                { t: "Las grasas cis no son grasas", why: "Ambas son grasas; sus formas difieren." },
              ],
              explain: r`Un doble enlace cis forma una curva de 30° en la cadena de ácidos grasos, por lo que las cadenas no pueden alinearse perfectamente: los aceites permanecen líquidos. La hidrogenación parcial, utilizada para endurecer la margarina, convirtió algunos enlaces cis en trans, dando cadenas rectas que se compactan como mantequilla pero se comportan mal en el cuerpo.`,
            },
            {
              type: 'explain',
              title: "Ver es un cambio cis-trans",
              body: r`En el ojo, la molécula **retinal** se encuentra en una proteína con un doble enlace en forma cis. Cuando un fotón lo golpea, ese enlace π se rompe brevemente y la molécula se transforma en trans en unos 200 femtosegundos. El cambio de forma desencadena la señal nerviosa: cada imagen que ves comienza con millones de cambios de cis a trans.`,
            },
            { /*chemanim:chirality.cistrans*/
              type: 'explain',
              kicker: "Explora",
              title: "El cambio más rápido de tu cuerpo",
              body: r`La retina se asienta en su proteína con un nudo: el doble enlace entre los carbonos 11 y 12 es **cis**. Cuando se absorbe un fotón, ese enlace π pierde brevemente su agarre, la cola de la molécula oscila alrededor del eje C11-C12 y la cadena se endereza.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0.6, ymax: 5.4, grid: false, axes: false, height: 260,
                animate: { param: 't', speed: 0.7, max: 3.6, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], a = retAngle(p.t);
                  // depth is shown by sliding a little down and right
                  const P = (i) => { const [x, y, z] = retPos(i, a); return [X(x + 0.18 * z), Y(y - 0.3 * z)]; };
                  // the β-ionone ring, attached at C6
                  const [r6x, r6y] = RET_CHAIN[0], ring = [0, 1, 2, 3, 4, 5].map((k) => [r6x - 0.56 + 0.56 * Math.cos((k * Math.PI) / 3), r6y + 0.56 * Math.sin((k * Math.PI) / 3)]);
                  out.push(s('path', { d: ring.map(([x, y], k) => `${k ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('') + 'Z', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  const bond = (i, j, dbl) => {
                    const [x1, y1] = P(i), [x2, y2] = P(j);
                    out.push(s('line', { x1, y1, x2, y2, stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
                    if (dbl) {
                      const L = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / L) * 5, ny = ((x2 - x1) / L) * 5;
                      out.push(s('line', { x1: x1 + nx + (x2 - x1) * 0.15, y1: y1 + ny + (y2 - y1) * 0.15, x2: x2 + nx - (x2 - x1) * 0.15, y2: y2 + ny - (y2 - y1) * 0.15, stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                    }
                  };
                  for (let i = 0; i < 10; i++) {
                    const twisting = i === 5;
                    bond(i, i + 1, RET_DOUBLE.some(([u, v]) => u === i && v === i + 1) && !(twisting && a > 0.25 && a < Math.PI - 0.25));
                  }
                  // methyls: a short stub pointing away from the chain
                  for (const m of RET_METHYL) {
                    const [x, y, z] = retPos(m, a), up = RET_CHAIN[m][1] > 3.1 ? 1 : -1;
                    const stub = [RET_CHAIN[m][0], RET_CHAIN[m][1] + 0.55 * up], [x2, y2, z2] = m > 6 ? retRot(stub, a) : [...stub, 0];
                    out.push(s('line', { x1: X(x + 0.18 * z), y1: Y(y - 0.3 * z), x2: X(x2 + 0.18 * z2), y2: Y(y2 - 0.3 * z2), stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  }
                  // highlight the bond that turns, and the protein end
                  const [h1x, h1y] = P(5), [h2x, h2y] = P(6);
                  out.push(s('line', { x1: h1x, y1: h1y, x2: h2x, y2: h2y, stroke: 'var(--coral)', 'stroke-width': 7, opacity: 0.35, 'stroke-linecap': 'round' }));
                  const [nx, ny] = P(10);
                  out.push(s('text', { x: nx + 6, y: ny + 5, class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: 'N–protein' }));
                  out.push(s('text', { x: (h1x + h2x) / 2, y: Math.min(h1y, h2y) - 12, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--coral);${FS(11)}`, text: 'C11=C12' }));
                  // the incoming photon
                  if (p.t < 1.4) {
                    const x0 = 0.4 + 2.8 * Math.min(1, p.t / 1.3);
                    let d = '';
                    for (let k = 0; k <= 22; k++) d += `${k ? 'L' : 'M'}${X(x0 + k * 0.05).toFixed(1)} ${Y(4.7 - k * 0.03 + 0.13 * Math.sin(k * 1.1)).toFixed(1)}`;
                    out.push(s('path', { d, fill: 'none', stroke: 'var(--success)', 'stroke-width': 3 }));
                  }
                  return out;
                },
                readout: (p) => (retAngle(p.t) > Math.PI - 0.05 ? "11-cis-retinal: doblado en C11=C12." : retAngle(p.t) > 0.05 ? "El enlace C11=C12 se retuerce: la cola gira..." : "Totalmente transretiniano: recto. Unos 200 femtosegundos después del fotón."),
              },
              after: r`La retina enderezada ya no cabe en su bolsillo, por lo que la proteína (rodopsina) cambia de forma y ese cambio activa la señal nerviosa. Es una de las reacciones químicas más rápidas que se conocen, finaliza en unos 200 femtosegundos y funciona con un solo fotón. Luego, las enzimas convierten el retiniano todo trans nuevamente en 11-cis para que el interruptor pueda usarse nuevamente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "E y Z",
              prompt: r`Para los alquenos abarrotados, los químicos usan **Z** (grupos de mayor prioridad en el mismo lado, del alemán *zusammen*) y **E** (opuesto, *entgegen*). En $\mathrm{BrClC{=}CHF}$, Br y F están del mismo lado. ¿Cuál es?`,
              choices: [
                { t: 'Z', ok: true },
                { t: 'E', why: "En el carbono de la izquierda, el Br supera al Cl; a la derecha, F supera a H. Esos dos están en el mismo lado." },
              ],
              explain: r`En cada carbono, elija el grupo de mayor prioridad (reglas CIP): Br en uno, F en el otro. Mismo lado: **Z**. E/Z funciona incluso cuando "cis" y "trans" serían ambiguos.`,
            },
          ],
          recap: [
            "C rígido = C más dos grupos diferentes en cada carbono → isómeros cis/trans (E/Z).",
            "Propiedades de cambios de forma: aceites versus grasas trans; El giro de la retina te permite ver.",
          ],
        },
        {
          id: 'light',
          title: "Rotación de la luz polarizada",
          summary: "Actividad óptica",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Un polarimetro",
              body: r`Haga brillar luz polarizada (vibrando en un plano) a través de una solución de una sustancia quiral y el plano gira. Un enantiómero lo gira en el sentido de las agujas del reloj un cierto ángulo (etiquetado +), el otro lo gira en el sentido contrario a las agujas del reloj exactamente el mismo ángulo (-). Eso es **actividad óptica**, medida con un **polarímetro**: un polarizador, el tubo de muestra y un analizador que se gira hasta que la luz vuelve a ser más brillante.`,
            },
            { /*chemanim:chirality.light*/
              type: 'explain',
              kicker: "Explora",
              title: "Luz con un toque",
              body: r`Un polarizador deja pasar luz cuyo campo eléctrico vibra en un plano (en este caso, recto hacia arriba y hacia abajo). Dentro del tubo de solución de azúcar, observa ese avión: no salta, gira un poco más con cada milímetro que recorre la luz.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], yc = 3.6, A = 1.15;
                  // oblique 3D: depth (z) is drawn up and to the right
                  const proj = (x, ey, ez) => [X(x + 0.8 * ez), Y(yc + ey + 0.25 * ez)];
                  // the tube
                  out.push(s('rect', { x: X(ROT_X0), y: Y(yc + 1.45), width: X(ROT_X1) - X(ROT_X0), height: Y(yc - 1.45) - Y(yc + 1.45), rx: 14, fill: 'var(--amber)', opacity: 0.14, stroke: 'var(--amber)', 'stroke-opacity': 0.6, 'stroke-width': 2 }));
                  out.push(s('text', { x: X((ROT_X0 + ROT_X1) / 2), y: Y(yc - 1.45) + 16, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "solución de azúcar" }));
                  // polariser before the tube
                  const [p1x, p1y] = proj(1.6, 1.4, 0), [p2x, p2y] = proj(1.6, -1.4, 0);
                  out.push(s('line', { x1: p1x, y1: p1y, x2: p2x, y2: p2y, stroke: 'var(--ink-2)', 'stroke-width': 6, opacity: 0.5 }));
                  out.push(s('text', { x: X(1.6), y: Y(yc - 1.45) + 16, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "polarizador" }));
                  // the beam axis and the travelling wave
                  const [a1x, a1y] = proj(0.4, 0, 0), [a2x, a2y] = proj(9.6, 0, 0);
                  out.push(s('line', { x1: a1x, y1: a1y, x2: a2x, y2: a2y, stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));
                  let d = '';
                  for (let x = 1.6; x <= 9.0; x += 0.04) {
                    const e = A * Math.cos(3.4 * x - 4 * p.t), ph = rotPhi(x), [px, py] = proj(x, e * Math.cos(ph), e * Math.sin(ph));
                    d += `${d ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`;
                  }
                  // field arrows at regular spots show the plane of vibration
                  for (let x = 1.8; x <= 9.0; x += 0.25) {
                    const e = A * Math.cos(3.4 * x - 4 * p.t), ph = rotPhi(x), [qx, qy] = proj(x, e * Math.cos(ph), e * Math.sin(ph)), [ox, oy] = proj(x, 0, 0);
                    out.push(s('line', { x1: ox, y1: oy, x2: qx, y2: qy, stroke: 'var(--violet)', 'stroke-width': 1.6, 'stroke-opacity': 0.8 }));
                  }
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }));
                  // end-on views: before and after the tube
                  for (const [cx, ph, txt] of [[1.6, 0, "antes"], [8.6, (ROT_DEG * Math.PI) / 180, `después: ${ROT_DEG}°`]]) {
                    const cy = 0.75, R = 0.48;
                    out.push(s('circle', { cx: X(cx), cy: Y(cy), r: X(R) - X(0), fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                    out.push(s('line', { x1: X(cx), x2: X(cx), y1: Y(cy - R), y2: Y(cy + R), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }));
                    out.push(s('line', { x1: X(cx - R * 0.9 * Math.sin(ph)), y1: Y(cy - R * 0.9 * Math.cos(ph)), x2: X(cx + R * 0.9 * Math.sin(ph)), y2: Y(cy + R * 0.9 * Math.cos(ph)), stroke: 'var(--violet)', 'stroke-width': 3 }));
                    out.push(s('text', { x: X(cx + (cx < 5 ? 0.7 : -0.7)), y: Y(cy) + 4, 'text-anchor': cx < 5 ? 'start' : 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: txt }));
                  }
                  return out;
                },
                readout: () => "Mirando hacia el haz, el avión termina girado 33° en el sentido de las agujas del reloj.",
              },
              after: r`La rotación se acumula a lo largo de todo el recorrido: al duplicar la longitud del tubo, o la concentración, el ángulo se duplica. Debajo, la luz puede considerarse como dos ondas circulares, una girando hacia la izquierda y otra hacia la derecha; en un líquido quiral viajan a velocidades ligeramente diferentes y su suma es un plano que gira lentamente. Un líquido no quiral trata a ambos por igual, por lo que nada cambia.`,
            },
            {
              type: 'interactive',
              title: "Medir una rotación",
              prompt: r`Hay una solución de azúcar en el tubo. Gire el analizador para encontrar el ángulo donde la luz es más brillante.`,
              widget: {
                kind: 'graph', xmin: -90, xmax: 90, ymin: 0, ymax: 1.1, height: 300, grid: false,
                axes: { xticks: 30, yticks: 0.5, xlabel: "ángulo del analizador (°)", ylabel: "brillo", yAt: 0, xAt: -90 },
                params: { a: { min: -90, max: 90, step: 1, value: -40, label: "analizador", format: (v) => `${v}°` } },
                under: ({ plot, p, s }) => [s('circle', { cx: plot.X(60), cy: plot.Y(0.8), r: 34, fill: 'var(--amber)', 'fill-opacity': bright(p.a, 33), stroke: 'var(--ink-3)', 'stroke-width': 2 })],
                points: [{ x: (p) => p.a, y: (p) => bright(p.a, 33), color: 'violet' }],
                readout: (p) => `analizador a ${p.a}° · brillo ${fix(bright(p.a, 33) * 100, 0)}%`,
                goal: (p) => (Math.abs(p.a - 33) <= 1 ? true : { ok: false, msg: "Aún no es el punto más brillante." }),
                solution: { a: 33 },
              },
              explain: r`Más brillante a +33°: la muestra giró el plano de polarización 33° en el sentido de las agujas del reloj, por lo que es **dextrógira** (+). El tamaño de la rotación depende de la concentración, la longitud del tubo y la sustancia.`,
            },
            {
              type: 'mcq',
              title: "Una mezcla 50:50",
              prompt: "¿Qué rotación produce una mezcla 50:50 de dos enantiómeros (una mezcla racémica)?",
              choices: [
                { t: "Ninguno: las rotaciones iguales y opuestas se cancelan", ok: true },
                { t: "El doble de rotación de cualquiera de ellos.", why: "Los dos giran en direcciones opuestas." },
                { t: "La mitad de la rotación de la forma +", why: "La forma − cancela exactamente la forma +." },
              ],
              explain: r`Las mezclas racémicas son ópticamente inactivas. La mayoría de las reacciones que forman un estereocentro a partir de materiales de partida aquirales dan mezclas racémicas, a menos que esté involucrado un catalizador o una enzima quiral.`,
            },
            {
              type: 'numeric',
              title: "Exceso enantiomérico",
              prompt: r`Un enantiómero puro gira la luz +40°. Una muestra de la misma concentración se gira +30°. ¿Cuál es su **exceso enantiomérico** (el % de la forma extra + sobre la forma −)?`,
              hint: r`La muestra rota $\frac{30}{40}$ tanto como el enantiómero puro. Esa fracción, en porcentaje, es el exceso.`,
              unit: '%',
              answer: 75,
              tol: 0.5,
              explain: r`$30 / 40 = 75\%$ e.e. Eso significa el 87,5% de la forma + y el 12,5% de la forma -: el 12,5% de cada uno se cancela, dejando el 75% neto.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "R no es +",
              prompt: "¿Saber que una molécula es (R) te indica que hace girar la luz en el sentido de las agujas del reloj (+)?",
              choices: [
                { t: "No: R/S es una regla de nomenclatura; se debe medir el sentido de giro", ok: true },
                { t: "Sí: R siempre significa rotación en el sentido de las agujas del reloj", why: "R/S proviene de una convención de dibujo; La rotación óptica es una medida física. No están vinculados por ninguna regla simple." },
              ],
              explain: r`El (R)-gliceraldehído resulta ser (+), pero el ácido (R)-láctico es (-). R y S etiquetan la disposición 3D; + y − informan lo que hace la luz.`,
            },
          ],
          recap: [
            "Los enantiómeros giran la luz polarizada en ángulos iguales y opuestos.",
            "Las mezclas racémicas no rotan la luz; e.e. = observado ÷ rotación pura.",
            "R/S y +/− son independientes.",
          ],
        },
        {
          id: 'medicines',
          title: "Medicamentos de imagen especular",
          summary: "Cuando la otra mano importa",
          icon: 'flag',
          steps: [
            {
              type: 'explain',
              title: "Cuerpos quirales",
              widget: quiralidad,
              body: r`Su cuerpo está construido a partir de moléculas quirales: proteínas de L-aminoácidos, ADN que se retuerce hacia la derecha. Los receptores y las enzimas son como guantes, y la molécula de un fármaco es la mano: un enantiómero puede encajar perfectamente mientras que su imagen especular no encaja bien, o hacer algo completamente distinto.`,
            },
            {
              type: 'mcq',
              title: "¿Menta o alcaravea?",
              prompt: "(R)-carvona huele a menta verde; (S)-carvona huele a semillas de alcaravea. ¿Qué te dice eso sobre los receptores del olfato?",
              choices: [
                { t: "Son quirales, por lo que los dos enantiómeros se ajustan a ellos de manera diferente.", ok: true },
                { t: "Los dos carvones tienen fórmulas diferentes", why: "Los enantiómeros tienen exactamente la misma fórmula y conectividad." },
                { t: "Uno de ellos es impuro.", why: "Las muestras puras de cada una huelen diferente." },
              ],
              explain: r`Un detector aquiral no podía distinguir los enantiómeros. Tu nariz puede hacerlo, porque sus receptores son proteínas, compuestas de aminoácidos quirales.`,
            },
            {
              type: 'explain',
              title: "Talidomida",
              body: r`A finales de la década de 1950, la talidomida se vendía como sedante y, para las náuseas matutinas, en forma de mezcla racémica. Causó graves defectos de nacimiento en más de diez mil niños. Un enantiómero es el sedante; el otro está relacionado con el daño. Peor aún, el cuerpo interconvierte los dos, por lo que ni siquiera un enantiómero puro habría sido seguro.

El desastre transformó la regulación de los medicamentos: hoy en día, los reguladores esperan que ambos enantiómeros de un fármaco quiral se estudien por separado.`,
            },
            {
              type: 'mcq',
              title: "Ibuprofeno",
              prompt: "El ibuprofeno se vende como una mezcla racémica, aunque sólo el (S)-ibuprofeno alivia el dolor. ¿Por qué es eso aceptable?",
              choices: [
                { t: "El cuerpo convierte lentamente gran parte de la forma (R) en la forma (S), y (R) es inofensiva.", ok: true },
                { t: "Ambas formas son igualmente efectivas.", why: "Sólo (S) bloquea bien la enzima objetivo." },
                { t: "Los enantiómeros siempre tienen los mismos efectos.", why: "A menudo no es así: la carvona y la talidomida muestran la diferencia." },
              ],
              explain: r`Una enzima del cuerpo convierte el (R)-ibuprofeno en (S). Algunos países venden (S)-ibuprofeno (dexibuprofeno) puro, que funciona en dosis más bajas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dosis desperdiciada",
              prompt: r`Un fármaco racémico contiene 400 mg por tableta. Si solo la forma (S) está activa y ninguna se convierte, ¿cuántos mg de fármaco activo hay en cada tableta?`,
              unit: 'mg',
              answer: 200,
              tol: 0.5,
              explain: r`Racémico = 50:50, por lo que 200 mg son activos y 200 mg son "lastre isomérico". La fabricación de fármacos de un solo enantiómero ("interruptores quirales") es una parte importante de la química farmacéutica moderna; El Premio Nobel de 2001 fue para los químicos que inventaron catalizadores que fabrican una mano de forma selectiva.`,
            },
          ],
          recap: [
            "Los receptores y las enzimas son quirales: los enantiómeros pueden actuar de manera diferente.",
            "La talidomida condujo a pruebas separadas de enantiómeros.",
            "Las drogas racémicas se llevan el 50% de cada mano.",
          ],
        },
      ],
    },
  ],
};
