import { fix, sig as sigFigs } from '../lib/svg.js';

const r = String.raw;
const RS_SUN = 2.95; // km
// two significant figures, never stripped (1.0, 2.5, 16, 1,200): these span many powers of ten
const sig = (n) => sigFigs(n, 2, true);
const fmtLen = (km) => (km < 1e-3 ? `${sig(km * 1e6)} mm` : km < 1 ? `${sig(km * 1000)} m` : km < 1e6 ? `${sig(km)} km` : km < 1e9 ? `${sig(km / 1e6)} millones de kilómetros` : `${sig(km / 1.496e8)} AU`);
const fmtMass = (lg) => (lg < -2 ? `${sig(10 ** (lg + 6))} millonésimas de sol` : lg < 6 ? `${sig(10 ** lg)} Sol${sig(10 ** lg) === '1.0' ? '' : 's'}` : `${sig(10 ** (lg - 6))} millones de soles`);
const EXAMPLES = [[-5.52, "tierra", "tierra"], [0, "el sol", "sol"], [1, "Un típico agujero negro estelar", "agujero negro estelar"], [6.63, "Sagitario A*, en el centro de nuestra galaxia", "Sr. A*"], [9.81, 'M87*, the first black hole ever imaged', 'M87*']];

const G = 6.674e-11, C = 2.998e8, MSUN = 1.989e30;
// tidal stretch (m/s²) across a 2 m body at the event horizon of a black hole of mass M (kg)
const tidalAtHorizon = (M) => C ** 6 / (2 * G * G * M * M);
// Hawking temperature (K) and rough evaporation time (years) for mass M (kg)
const hawkingT = (M) => (6.17e-8 * MSUN) / M;
const hawkingLife = (M) => 2.1e67 * (M / MSUN) ** 3;
// Schwarzschild effective potential for a massive particle, r in units of GM/c², L in units of GM/c
const Veff = (r, L) => (1 - 2 / r) * (1 + (L * L) / (r * r));
const circR = (L) => { const d = L ** 4 - 12 * L * L; return d < 0 ? null : [(L * L - Math.sqrt(d)) / 2, (L * L + Math.sqrt(d)) / 2]; };
// point-mass lens: image positions and magnifications for a source at offset u (Einstein radii)
const lensImages = (u) => { const q = Math.sqrt(u * u + 4), mu = u > 1e-6 ? (u * u + 2) / (2 * u * q) : Infinity; return [[(u + q) / 2, mu + 0.5], [(u - q) / 2, mu - 0.5]]; };
// inspiral: gravitational-wave frequency τ seconds before merger, for chirp mass Mc (in Suns)
const chirpF = (tau, Mc) => (Math.pow(5 / tau, 3 / 8) * Math.pow(Mc * 4.925e-6, -5 / 8)) / (8 * Math.PI);
const chirpPhase = (tau, Mc) => -2 * Math.pow(tau / (5 * Mc * 4.925e-6), 5 / 8);
const sup = (n) => String(n).replace(/-/g, '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const sci = (x) => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10^{${e}}`; };

// light rays past a black hole (units GM/c² = 1, so r_s = 2): u'' + u = 3u² with u = 1/r, integrated in the angle φ
const BH_B = [2.5, 4, 4.8, 5.1, 5.18, 5.21, 5.3, 5.7, 6.8, 8.5];
let BH_RAYS = null;
const bhRays = () => {
  if (BH_RAYS) return BH_RAYS;
  BH_RAYS = BH_B.map((b) => {
    const x0 = -16, r0 = Math.hypot(x0, b);
    let phi = Math.atan2(b, x0), u = 1 / r0, du = Math.cos(phi) / b;
    const h = -0.002, f = (uu) => 3 * uu * uu - uu, pts = [[x0, b]], len = [0];
    for (let k = 0; k < 40000; k++) {
      // RK4 on (u, u')
      const k1u = du, k1v = f(u), k2u = du + (h / 2) * k1v, k2v = f(u + (h / 2) * k1u), k3u = du + (h / 2) * k2v, k3v = f(u + (h / 2) * k2u), k4u = du + h * k3v, k4v = f(u + h * k3u);
      u += (h / 6) * (k1u + 2 * k2u + 2 * k3u + k4u); du += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v); phi += h;
      if (u <= 0) break;
      const r = 1 / u, x = r * Math.cos(phi), y = r * Math.sin(phi), [px, py] = pts[pts.length - 1];
      pts.push([x, y]); len.push(len[len.length - 1] + Math.hypot(x - px, y - py));
      if (r < 2 || r > 18) break;
    }
    return { b, pts, len, captured: 1 / u < 2.05 };
  });
  return BH_RAYS;
};

export default {
  id: 'blackholes',
  subject: 'physics',
  title: "Relatividad general y agujeros negros",
  level: "Avanzado",
  cover: 'blackholes',
  tagline: "La gravedad como espacio-tiempo curvo: GPS, luz curvada, agujeros negros, sus órbitas y su brillo.",
  description: r`La relatividad general de Einstein dice que la gravedad no es una fuerza en absoluto: es la curvatura del espacio y el tiempo. Descubra por qué los relojes marcan más rápido en las montañas, por qué el GPS necesita relatividad, cómo la luz se curva alrededor del Sol, qué forma un agujero negro, cómo escuchamos las ondas del espacio-tiempo, por qué nada puede orbitar demasiado cerca de un agujero negro y cómo los agujeros negros se evaporan lentamente.`,
  prereq: "Relatividad especial",
  chapters: [
    {
      title: "La gravedad es geometría",
      summary: "De los ascensores al espacio-tiempo curvo.",
      lessons: [
        {
          id: 'equivalence',
          title: "El principio de equivalencia",
          summary: "El pensamiento más feliz de Einstein",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Una habitación sin ventanas",
              body: r`En 1907, Einstein tuvo lo que llamó "el pensamiento más feliz de mi vida": una persona que cae libremente no siente su propio peso.

Imagina que estás en una habitación sin ventanas. Si te sientes presionado contra el suelo, no puedes saber si la habitación está **descansando sobre la Tierra** o **acelerando hacia arriba** a $9.8$ m/s² en el espacio profundo: cada experimento da el mismo resultado. Este es el **principio de equivalencia**: la gravedad y la aceleración son localmente indistinguibles.`,
            },
            {
              type: 'mcq',
              title: "Luz en un cohete",
              prompt: r`Un cohete acelera hacia arriba. Un rayo de luz entra por una ventana de un lado y cruza hasta la pared del fondo. Visto por alguien que está dentro, ¿qué camino sigue la luz?`,
              choices: [
                { t: "Se curva hacia abajo, porque el piso acelera hacia él mientras cruza", ok: true },
                { t: "Una línea horizontal perfectamente recta", why: "Mientras la luz cruza, el cohete acelera, por lo que dentro del cohete la luz incide más abajo que por donde entró, a lo largo de una curva." },
                { t: "Se curva hacia arriba", why: "El cohete se eleva bajo el rayo, por lo que el rayo parece caer, no subir." },
              ],
              explain: r`Dentro del cohete en aceleración, la luz se inclina hacia abajo. Según el principio de equivalencia, **la gravedad también debe desviar la luz**. Einstein predijo que la luz de las estrellas que pasaba por el Sol debería curvarse, y las expediciones de eclipses solares de 1919 dirigidas por Arthur Eddington lo midieron, lo que hizo que Einstein se hiciera mundialmente famoso de la noche a la mañana.`,
            },
            {
              type: 'mcq',
              title: "Astronautas ingrávidos",
              prompt: r`La gravedad en la altura de la Estación Espacial Internacional es aproximadamente un 90% más fuerte que en la superficie de la Tierra. ¿Por qué flotan los astronautas?`,
              choices: [
                { t: "Ellos y la estación caen juntos libremente alrededor de la Tierra.", ok: true },
                { t: "No hay gravedad en el espacio.", why: "A 400 km de altura, la gravedad sigue siendo aproximadamente un 90% más fuerte. Es lo que mantiene la estación en órbita." },
                { t: "La estación los protege de la gravedad.", why: "Nada puede proteger la gravedad. Flotan porque todo cae junto." },
              ],
              explain: r`La estación está en **caída libre**: cae hacia la Tierra constantemente pero se mueve hacia los lados lo suficientemente rápido como para seguir esquivandola. Todo el interior cae al mismo ritmo, por lo que nada presiona a nada y los astronautas se sienten ingrávidos. Según el principio de equivalencia, un marco en caída libre es localmente como un espacio vacío sin gravedad.`,
            },
            {
              type: 'numeric',
              title: "Luz subiendo una torre",
              prompt: r`Según el principio de equivalencia, la luz que sube una altura $h$ pierde una fracción $gh/c^2$ de su frecuencia. En 1959, Pound y Rebka enviaron rayos gamma a una torre de 22,5 m en Harvard. ¿Qué cambio fraccionario necesitaban detectar? (Dé la respuesta en unidades de $10^{-15}$; $g = 9.8$ m/s², $c = 3 \times 10^8$ m/s.)`,
              unit: r`$\times 10^{-15}$`,
              answer: (9.8 * 22.5) / 9e16 / 1e-15,
              tol: 0.03,
              wrong: [{ v: (9.8 * 22.5) / 3e8 / 1e-15, relTol: 0.01, why: r`Divide por $c^2$, no por $c$.` }],
              explain: r`$\frac{9.8 \times 22.5}{9 \times 10^{16}} \approx 2.5 \times 10^{-15}$. Lo midieron con una precisión del 10%, la primera prueba de laboratorio del efecto de la gravedad sobre la luz (y así sucesivamente). Los mejores relojes atómicos actuales ven el efecto a una altura de un solo centímetro.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Luz en una habitación que se acelera",
              body: r`Un rayo atraviesa una habitación de 3 m que acelera hacia arriba. Visto desde el interior, el suelo se eleva mientras la luz está en vuelo, por lo que el haz parece curvarse **hacia abajo**, exactamente como lo haría la gravedad. La luz real es tan rápida que la curvatura es pequeña, así que aquí puedes fingir que es más lenta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: -1.6, ymax: 0.2, grid: false, axes: { xlabel: "al otro lado de la habitación (m)", ylabel: "gota (m)", xticks: 0.5, yticks: 0.5 }, height: 260,
                params: { v: { min: 2, max: 30, step: 0.5, value: 6, label: "pretender la velocidad de la luz", color: 'amber', format: (v) => `${fix(v, 1)} m/s` }, a: { min: 0, max: 20, step: 0.5, value: 9.8, label: "aceleración", color: 'blue', format: (v) => `${fix(v, 1)} m/s²` } },
                curves: [{ f: (x, p) => -0.5 * p.a * (x / p.v) ** 2, color: 'amber', width: 3 }, { f: () => 0, color: 'muted', dash: true }],
                readout: (p) => `caer a través de la habitación **${(0.5 * p.a * (3 / p.v) ** 2).toFixed(3)} m** · para luz real con esta aceleración: ${(0.5 * p.a * (3 / 3e8) ** 2).toExponential(1)} m`,
              },
              after: r`Dentro de una habitación cerrada, nada puede distinguir la aceleración de la gravedad, por lo que la luz también debe caer en un campo gravitacional. Para una luz real que cruza 3 m en la gravedad de la Tierra, la caída es de aproximadamente $5 \times 10^{-16}$ m, una millonésima parte de un átomo. Cerca del Sol, en distancias mucho mayores, la curvatura es lo suficientemente grande como para medirla, como hizo Eddington en 1919.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Donde el principio se rompe",
              prompt: r`El principio de equivalencia dice que la gravedad es indistinguible de la aceleración **localmente**. En una sala de caída muy alta cerca de la Tierra, ¿cómo podrías detectar la gravedad?`,
              choices: [
                { t: "Los objetos en la parte superior e inferior se separan, y los objetos en los dos lados se juntan, porque la gravedad varía con la posición.", ok: true },
                { t: "No podrías, por muy grande que sea la habitación.", why: "En una habitación lo suficientemente grande, las diferencias de gravedad de un lugar a otro se vuelven mensurables." },
                { t: "Todo caería más rápido", why: "Todo cae junto. Lo que delata la gravedad son las pequeñas diferencias en la habitación." },
              ],
              explain: r`El fondo de la habitación está más cerca de la Tierra y es atraído con más fuerza, por lo que las cosas allí avanzan; las cosas en los dos lados caen hacia el centro de la Tierra, por lo que convergen. Estos **efectos de marea** no pueden eliminarse mediante ninguna elección de marco y, en la relatividad general, **son** la curvatura del espacio-tiempo.`,
            },
          ],
          recap: [
            "La gravedad y la aceleración son localmente indistinguibles: el principio de equivalencia.",
            "Así, la gravedad desvía la luz, confirmado en 1919.",
            "Los observadores que caen libremente se sienten ingrávidos.",
          ],
        },
        {
          id: 'time',
          title: "Gravedad y tiempo",
          summary: "Por qué el GPS necesita Einstein",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Los relojes corren más lento abajo",
              body: r`La relatividad general predice que los relojes funcionan **más lento** en las profundidades de un campo gravitacional. Un reloj en el suelo marca un poco más lento que uno en un estante alto. El efecto es pequeño en la Tierra, aproximadamente una parte de $10^{16}$ por metro de altura, pero los relojes atómicos modernos pueden detectar una diferencia de altura de sólo unos pocos centímetros.`,
            },
            {
              type: 'numeric',
              title: "Un reloj en el Everest",
              prompt: r`Los relojes más arriba ganan una fracción $gh/c^2$. ¿Cuántos microsegundos por año ganaría un reloj en la cima del Monte Everest (8.848 m) respecto a uno al nivel del mar? (Un año es $3.16 \times 10^7$ s.)`,
              unit: 'µs',
              answer: ((9.8 * 8848) / 9e16) * 3.16e7 * 1e6,
              relTol: 0.03,
              wrong: [{ v: ((9.8 * 8848) / 9e16) * 3.16e7, relTol: 0.03, why: "Eso es en segundos. Convertir a microsegundos." }],
              hint: r`$\frac{9.8 \times 8848}{9 \times 10^{16}} \approx 9.6 \times 10^{-13}$; multiplicar por los segundos en un año.`,
              explain: r`Aproximadamente **30 microsegundos** al año. Los escaladores del Everest realmente envejecen más rápido que las personas al nivel del mar, aproximadamente un segundo cada 30.000 años.`,
            },
            {
              type: 'numeric',
              title: "Satélites GPS",
              prompt: r`Los relojes de los satélites GPS funcionan **rápido** unos 45 microsegundos por día debido a la gravedad más débil allí arriba, y **lento** unos 7 microsegundos por día debido a su velocidad orbital (relatividad especial). ¿Cuál es el efecto neto, en microsegundos por día?`,
              unit: "µs/día",
              answer: 38,
              wrong: [{ v: 52, why: "Los dos efectos actúan en direcciones opuestas: réstalos." }, { v: -38, why: "La gravedad gana, por lo que los relojes de los satélites funcionan rápido en general: +38." }],
              explain: r`$45 - 7 = 38$ µs por día en ayunas. Los relojes de los satélites se ajustan deliberadamente un poco más lento antes del lanzamiento para compensar.`,
            },
            {
              type: 'numeric',
              title: "Perderse",
              prompt: r`El GPS calcula distancias a partir de los tiempos de viaje de la señal a la velocidad de la luz ($3 \times 10^8$ m/s). Si no se corrigiera el error de 38 µs/día, ¿aproximadamente hasta qué punto se desplazarían las posiciones cada día, en kilómetros?`,
              hint: r`Distancia = velocidad × error de tiempo: $3 \times 10^8$ m/s $\times\ 38 \times 10^{-6}$ s. Luego convierta a km.`,
              unit: 'km',
              answer: 38e-6 * 3e8 / 1000,
              tol: 0.5,
              wrong: [{ v: 11400, tol: 100, why: "Eso está en metros. Convertir a kilómetros." }, { v: 0.0114, tol: 0.001, why: r`Comprueba la conversión: $38 \times 10^{-6}$ s $\times 3 \times 10^8$ m/s $= 11{,}400$ m.` }],
              explain: r`$38 \times 10^{-6}\ \text{s} \times 3 \times 10^8\ \text{m/s} \approx 11{,}400$ m, unos **11 km por día**. Sin la relatividad general, la navegación por satélite sería inútil en cuestión de horas.`,
            },
            {
              type: 'interactive',
              title: "Cerca de un agujero negro",
              body: r`Cerca de un agujero negro el efecto se vuelve enorme. Un reloj que se mueve a una distancia $r$ funciona a $\sqrt{1 - r_s/r}$ veces la velocidad de un reloj distante. Encuentra el radio donde el reloj flotante funciona a **media** velocidad.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 6, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "distancia (radios de Schwarzschild)", ylabel: "velocidad de reloj", xticks: 1, yticks: 0.25, xAt: 1 },
                params: { r: { min: 1.01, max: 6, step: 0.01, value: 3, label: "distancia", color: 'coral', format: (v) => `${v.toFixed(2)} $r_s$` } },
                curves: [{ f: (x) => (x > 1 ? Math.sqrt(1 - 1 / x) : 0), color: 'violet', width: 3, n: 300 }, { f: () => 0.5, color: 'teal', dash: true }],
                points: [{ x: (p) => p.r, y: (p) => Math.sqrt(1 - 1 / p.r), color: 'coral' }],
                readout: (p) => { const k = Math.sqrt(1 - 1 / p.r); return `frecuencia de reloj **${k.toFixed(3)}**: una hora allí = ${(60 / k).toFixed(0)} minutos lejos`; },
                goal: (p) => Math.abs(Math.sqrt(1 - 1 / p.r) - 0.5) < 0.004,
                hint: r`Resuelve $\sqrt{1 - r_s/r} = \frac12$.`,
                solution: { r: 1.33 },
              },
              explain: r`$1 - \frac{r_s}{r} = \frac14$ da $r = \frac43 r_s$. Más cerca aún, la velocidad cae hacia cero en el horizonte: para un observador distante, un reloj bajado hacia el horizonte parece congelarse y su luz se desvanece y se vuelve roja.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Los dos efectos juntos",
              prompt: r`Los relojes GPS ganan 45 µs/día debido a una gravedad más débil y pierden 7 µs/día debido a su velocidad. Un reloj de la Estación Espacial Internacional, mucho más bajo y más rápido, gana unos 3 µs/día debido a la gravedad, pero pierde unos 28 µs/día debido a la velocidad. ¿Cuál es su cambio neto por día? (Utilice un número negativo para lento).`,
              unit: "µs/día",
              answer: -25,
              wrong: [{ v: 25, why: "Esta vez gana la velocidad: 3 − 28 es negativo." }, { v: 31, why: "Los efectos se oponen entre sí. Sustraer." }],
              explain: r`$3 - 28 = -25$ µs por día: los relojes de la ISS funcionan **lentamente**, porque en órbita baja el efecto de velocidad supera al efecto de gravedad. Después de seis meses a bordo, un astronauta ha envejecido unos 5 milisegundos menos que las personas en tierra. El crossover se encuentra a una altitud de unos 3.000 km; Los satélites GPS a 20.000 km están muy por encima.`,
            },
          ],
          recap: [
            "Los relojes corren más lento debido a la gravedad.",
            "Los relojes GPS funcionan a una velocidad neta de 38 µs por día.",
            "Si no se corrige, se producirían errores de unos 11 km por día.",
          ],
        },
        {
          id: 'curvature',
          title: "Espacio-tiempo curvo",
          summary: "La materia le dice al espacio cómo curvarse",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Caminos más rectos",
              body: r`En la relatividad general (1915), la masa y la energía **curvan el espacio-tiempo**, y los objetos sin fuerzas sobre ellos siguen los **caminos más rectos posibles** a través de ese espacio-tiempo curvo. Como lo resumió el físico John Wheeler: la materia le dice al espacio-tiempo cómo curvarse, y el espacio-tiempo le dice a la materia cómo moverse.

Los planetas que orbitan alrededor del Sol no son atraídos por una fuerza. Se mueven tan rectos como pueden a través del espacio-tiempo curvado por la masa del Sol.`,
            },
            {
              type: 'numeric',
              title: "Doblando la luz de las estrellas",
              prompt: r`La relatividad general predice que la luz que roza el Sol se curva en un ángulo $\frac{4GM}{c^2R} = \frac{2r_s}{R}$ radianes. Con $r_s = 2.95$ km y el radio del Sol $R = 696{,}000$ km, ¿cuál es el ángulo en segundos de arco? (1 radianes = 206,265 segundos de arco; 2 decimales).`,
              hint: r`Ángulo $= \frac{2 \times 2.95}{696{,}000}$ radianes (ambos en km). Multiplica por 206.265 para obtener segundos de arco.`,
              unit: '″',
              answer: ((2 * 2.953) / 696000) * 206265,
              tol: 0.02,
              wrong: [{ v: ((2.953) / 696000) * 206265, tol: 0.02, why: "Ésa es la mitad de la respuesta, el valor que da el razonamiento newtoniano. Utilice 2r_s/R." }],
              explain: r`$\frac{2 \times 2.95}{696{,}000} \approx 8.5 \times 10^{-6}$ rad $\approx 1.75''$. La teoría de Newton, que trata la luz como partículas, predice la mitad de eso. Las fotografías del eclipse de 1919 de Eddington favorecieron el valor de Einstein, y las mediciones de radio modernas lo confirman en un 0,01%.`,
            },
            {
              type: 'mcq',
              title: "El rompecabezas de Mercurio",
              prompt: r`La órbita elíptica de Mercurio gira lentamente (precesos). La gravedad de Newton, incluida la atracción de los otros planetas, explicaba casi 43 segundos de arco por siglo. ¿A qué se debió el resto?`,
              choices: [
                { t: "La relatividad general predijo exactamente los 43 segundos de arco que faltaban", ok: true },
                { t: "Un planeta por descubrir llamado Vulcano", why: "Los astrónomos buscaron a Vulcano durante décadas, pero no existe." },
                { t: "Error de medición", why: "La anomalía se midió con precisión y era muy real." },
              ],
              explain: r`En 1915, Einstein calculó la órbita de Mercurio con la relatividad general y encontró exactamente los 43 segundos de arco por siglo que faltaban. Escribió que estuvo fuera de sí de emoción durante días. Fue el primer triunfo de la teoría.`,
            },
            {
              type: 'mcq',
              title: "Lentes gravitacionales",
              prompt: r`Los astrónomos a veces ven la misma galaxia distante dos, tres o cuatro veces, o formando un anillo alrededor de una galaxia más cercana. ¿Qué causa esto?`,
              choices: [
                { t: "La masa de la galaxia más cercana desvía la luz de la más alejada a lo largo de varios caminos, como una lente.", ok: true },
                { t: "Reflejos del polvo interestelar", why: "El polvo absorbe y dispersa la luz, pero no puede generar varias imágenes nítidas." },
                { t: "Varias galaxias idénticas se alinean", why: "Las imágenes tienen espectros idénticos: son la misma galaxia, vista a lo largo de diferentes trayectorias inclinadas." },
              ],
              explain: r`Esto es **lente gravitacional**. Una galaxia masiva curva el espacio-tiempo con tanta fuerza que la luz de una galaxia detrás de ella nos llega a través de varias rutas. Una alineación perfecta da como resultado un **anillo de Einstein**. Las lentes son ahora una herramienta clave para mapear la **materia oscura**, que desvía la luz aunque no se pueda ver.`,
            },
            {
              type: 'interactive',
              title: "Hacer un anillo de einstein",
              body: r`Una galaxia distante (el símbolo de la estrella, discontinua) se encuentra detrás de una galaxia lente masiva (punto negro). La gravedad transforma su luz en imágenes (arcos de coral), las estira y las ilumina. El círculo discontinuo es el **radio de Einstein**. Mueve la fuente para crear un anillo perfecto.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.6, xmax: 2.6, ymin: -1.8, ymax: 1.8, grid: false, axes: false, maxWidth: 480,
                params: { u: { min: 0, max: 2, step: 0.01, value: 0.6, label: "compensación de fuente", color: 'violet', format: (v) => `${v.toFixed(2)} Radios de Einstein` } },
                curves: [{ param: { x: (t) => Math.cos(t), y: (t) => Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 9, class: 'fl-ink' })]; for (const [th, mu] of lensImages(p.u)) { const R = Math.abs(th), half = Math.min(Math.PI, 0.32 * mu), c0 = th >= 0 ? 0 : Math.PI; if (half >= Math.PI - 1e-9) els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(R) - plot.X(0), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 7 })); else { const a0 = c0 - half, a1 = c0 + half, P = (a) => `${plot.X(R * Math.cos(a)).toFixed(1)} ${plot.Y(R * Math.sin(a)).toFixed(1)}`; els.push(s('path', { d: `M${P(a0)}A${plot.X(R) - plot.X(0)} ${plot.X(R) - plot.X(0)} 0 0 0 ${P(a1)}`, fill: 'none', stroke: 'var(--coral)', 'stroke-width': Math.max(3, Math.min(9, 3 + 2 * mu)), 'stroke-linecap': 'round' })); } } els.push(s('text', { x: plot.X(p.u), y: plot.Y(0) + 6, 'text-anchor': 'middle', style: 'font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--violet)', opacity: 0.7, text: '✶' })); return els; },
                readout: (p) => { if (p.u < 0.005) return "Alineación perfecta: un **anillo de Einstein** ✓"; const [[a, m1], [b, m2]] = lensImages(p.u); return `dos imágenes, en ${a.toFixed(2)} y ${b.toFixed(2)} Radios de Einstein · brillo total ×${(m1 + m2).toFixed(2)}`; },
                goal: (p) => p.u < 0.005,
                hint: "Alinee la fuente exactamente detrás de la lente.",
                solution: { u: 0 },
              },
              explain: r`Con una alineación perfecta, la luz se desvía igualmente en todas direcciones alrededor de la lente, formando un anillo en el radio de Einstein. Ligeramente descentrada, se obtienen dos imágenes, una fuera y otra dentro del anillo, y la fuente parece más brillante de lo que sería sin la lente. La lente de estrellas individuales, **microlente**, se utiliza incluso para encontrar exoplanetas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una lupa cósmica",
              prompt: r`El Telescopio Espacial James Webb ha fotografiado galaxias de menos de mil millones de años después del Big Bang, magnificadas por cúmulos de galaxias en primer plano. ¿Por qué los astrónomos aman estos cúmulos?`,
              choices: [
                { t: "Las lentes magnifican e iluminan galaxias demasiado débiles para verlas de otra manera, y las distorsiones revelan la masa (mayormente oscura) del cúmulo.", ok: true },
                { t: "Los cúmulos bloquean la luz de galaxias más cercanas", why: "La lente consiste en desviar la luz, no bloquearla." },
                { t: "Hacen que las galaxias distantes parezcan más cercanas en el tiempo", why: "La luz todavía se fue hace mucho tiempo. Las lentes cambian el brillo y la forma, no la edad de la luz." },
              ],
              explain: r`Un cúmulo masivo actúa como un telescopio natural, magnificando las galaxias de fondo en factores de 10 o más. Y dado que la cantidad de curvatura depende de la masa total, los mapas de lentes muestran que los cúmulos contienen varias veces más masa que todas sus estrellas y gas visibles: evidencia de materia oscura.`,
            },
          ],
          recap: [
            "La masa curva el espacio-tiempo. Los objetos libres siguen los caminos más rectos a través de él.",
            "GR explicó las 43 pulgadas adicionales de Mercurio por siglo de precesión.",
            "Los objetos masivos actúan como lentes gravitacionales.",
          ],
        },
      ],
    },
    {
      title: "Gravedad extrema",
      summary: "Agujeros negros y ondas gravitacionales.",
      lessons: [
        {
          id: 'black-holes',
          title: "Agujeros negros",
          summary: "El radio de Schwarzschild",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "No hay escapatoria",
              body: r`Si se comprime una masa $M$ hasta convertirla en una bola lo suficientemente pequeña, su velocidad de escape excede la velocidad de la luz: nada, ni siquiera la luz, puede salir. El límite sin retorno es el **horizonte de sucesos**, en el **radio de Schwarzschild**:
$$r_s = \frac{2GM}{c^2}$$
Para el Sol, $r_s \approx 3$ km. El Sol tiene unos 700.000 kilómetros de radio, por lo que no está ni cerca de ser un agujero negro. Pero el núcleo en colapso de una estrella masiva puede comprimirse hasta ese punto.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Qué tan grande sería el horizonte?",
              body: r`El radio de Schwarzschild es proporcional a la masa. Deslízate a través de masas desde planetas hasta gigantes en los centros de las galaxias.`,
              widget: {
                kind: 'graph', xmin: -6.5, xmax: 10.5, ymin: -1.2, ymax: 1.4, grid: false, axes: false, height: 180,
                params: { lg: { min: -6, max: 10, step: 0.01, value: 0, slider: true, label: "masa", color: 'violet', format: (v) => fmtMass(v) } },
                extra: ({ plot, p, s }) => {
                  const els = [s('line', { x1: plot.X(-6), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 })];
                  EXAMPLES.forEach(([lg, , short], i) => {
                    els.push(s('circle', { cx: plot.X(lg), cy: plot.Y(0), r: 6, class: 'fl-ink' }));
                    els.push(s('text', { x: plot.X(lg), y: plot.Y(i === 2 ? 0.5 : -0.62), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: short }));
                  });
                  els.push(s('circle', { cx: plot.X(p.lg), cy: plot.Y(0), r: 11, class: 'fl-violet', stroke: 'var(--card)', 'stroke-width': 3 }));
                  return els;
                },
                readout: (p) => {
                  const near = EXAMPLES.find(([lg]) => Math.abs(lg - p.lg) < 0.15);
                  return `Radio de Schwarzschild: **${fmtLen(RS_SUN * 10 ** p.lg)}**${near ? ` (${near[1]})` : ''}`;
                },
                ready: true,
              },
              after: r`La Tierra tendría que ser aplastada hasta alcanzar aproximadamente el tamaño de una **canica** (aproximadamente 9 mm de radio). Sagitario A*, en el centro de nuestra galaxia, tiene alrededor de 4 millones de masas solares y un horizonte de aproximadamente 12 millones de kilómetros. En 2019, el Event Horizon Telescope publicó la primera imagen de la sombra de un agujero negro, M87*, y en 2022 una imagen de Sagitario A*.`,
            },
            {
              type: 'numeric',
              title: "Ampliando",
              prompt: r`El radio de Schwarzschild del Sol es de unos 3 km. ¿Cuánto vale para un agujero negro de 10 masas solares?`,
              unit: 'km',
              answer: 30,
              wrong: [{ v: 300, why: r`$r_s$ es proporcional a $M$, no a $M^2$.` }, { v: 9.5, tol: 0.5, why: r`$r_s$ es proporcional a $M$, no a $\sqrt{M}$.` }],
              explain: r`$r_s \propto M$, por lo que 10 masas solares dan unos 30 km: la materia de una estrella entera escondida dentro de una bola del tamaño de una ciudad.`,
            },
            {
              type: 'mcq',
              title: "¿Se caería la Tierra?",
              prompt: r`Si el Sol fuera repentinamente reemplazado por un agujero negro de exactamente la misma masa, ¿qué pasaría con la órbita de la Tierra?`,
              choices: [
                { t: "Nada: la órbita seguiría igual (aunque se volvería muy oscuro y frío)", ok: true },
                { t: "La Tierra sería absorbida", why: "Lejos del horizonte, la gravedad de un agujero negro es idéntica a la de cualquier objeto de la misma masa." },
                { t: "La tierra volaría", why: "La masa y, por tanto, la gravedad a la distancia de la Tierra no cambian." },
              ],
              explain: r`Fuera del objeto original, la gravedad depende únicamente de la masa y la distancia. Un agujero negro de una masa solar atrae a la Tierra exactamente como lo hace el Sol. Los agujeros negros son sólo "aspiradoras cósmicas" de cerca, dentro de unas pocas veces $r_s$.`,
            },
            {
              type: 'interactive',
              title: "Espaguetificación",
              body: r`Al caer con los pies por delante en un agujero negro, sus pies sufren un tirón más fuerte que su cabeza. El gráfico muestra este **tramo de marea** a lo largo de un cuerpo de 2 m en el horizonte de sucesos, para diferentes masas (ambos ejes logarítmicos). Encuentra el agujero negro más pequeño que puedas cruzar en el horizonte sin sentir más de unos **10 g** de estiramiento.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -4, ymax: 9, grid: false, height: 300, axes: { xlabel: "masa (soles)", ylabel: "estiramiento (g)", xticks: 2, yticks: 2, yAt: -4, xfmt: (v) => `10${sup(v)}`, yfmt: (v) => `10${sup(v)}` },
                params: { lg: { min: 0, max: 10, step: 0.01, value: 1, label: "masa", color: 'violet', format: (v) => `${fmtMass(v)}` } },
                curves: [{ f: (x) => Math.log10(tidalAtHorizon(MSUN * 10 ** x) / 9.81), color: 'violet', width: 3 }, { f: () => 1, color: 'teal', dash: true }],
                points: [{ x: (p) => p.lg, y: (p) => Math.log10(tidalAtHorizon(MSUN * 10 ** p.lg) / 9.81), color: 'coral' }],
                readout: (p) => { const g = tidalAtHorizon(MSUN * 10 ** p.lg) / 9.81; return `tramo en el horizonte: **${sigFigs(g, 3, true)} g**`; },
                goal: (p) => { const g = tidalAtHorizon(MSUN * 10 ** p.lg) / 9.81; return g <= 10 && g >= 8; },
                hint: "El tramo cae como 1/M². Busca dónde la curva cruza la línea discontinua.",
                solution: { lg: 4.17 },
              },
              explain: r`Aproximadamente **14.000 masas solares**. Un agujero negro de 10 masas solares te extiende 20 millones de g incluso antes de llegar al horizonte, pero uno supermasivo como Sagitario A* (4 millones de soles) es suave en el horizonte: aproximadamente $10^{-4}$ g. Sus mareas sólo se vuelven mortales en el interior, donde nadie de fuera podrá verlas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un gigante sorprendentemente delgado",
              prompt: r`La "densidad promedio" de un agujero negro (masa dividida por el volumen dentro de su horizonte) cae como $1/M^2$. Un agujero negro de 10 masas solares tiene una densidad media de aproximadamente $2 \times 10^{17}$ kg/m³, como un núcleo atómico. ¿Cuánto vale M87*, con alrededor de 6.500 millones de masas solares? (En kg/m³; 1 cifra significativa.)`,
              unit: 'kg/m³',
              answer: 2e17 / (6.5e8) ** 2,
              relTol: 0.15,
              wrong: [{ v: 2e17 / 6.5e8, relTol: 0.15, why: r`Se escala como $1/M^2$: divide por $(6.5 \times 10^8)^2$.` }],
              hint: r`M87* es $6.5 \times 10^8$ veces más masivo, así que divídelo por $(6.5 \times 10^8)^2 \approx 4 \times 10^{17}$.`,
              explain: r`$\frac{2 \times 10^{17}}{4.2 \times 10^{17}} \approx 0.5$ kg/m³: aproximadamente **la mitad de la densidad del aire**. Los agujeros negros no son necesariamente densos: uno lo suficientemente grande podría formarse a partir de materia no más densa que el aire, si hubiera suficiente cantidad.`,
            },
          ],
          recap: [
            r`Radio de Schwarzschild $r_s = 2GM/c^2$: unos 3 km por masa solar.`,
            "Dentro del horizonte de sucesos, nada puede escapar.",
            "A lo lejos, la gravedad de un agujero negro es la misma que la de cualquier masa igual.",
          ],
        },
        {
          id: 'waves',
          title: "Ondas gravitacionales",
          summary: "Ondas en el espacio-tiempo",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Escuchar el espacio-tiempo",
              body: r`Las masas en aceleración envían ondas en el espacio-tiempo: **ondas gravitacionales**, que viajan a la velocidad de la luz. Cuando una onda pasa, estira el espacio en una dirección y lo aprieta en la perpendicular.

El 14 de septiembre de 2015, los detectores LIGO registraron ondas procedentes de dos agujeros negros, de unas 36 y 29 veces la masa del Sol, que giraban en espiral y se fusionaban a unos 1.300 millones de años luz de distancia. En una fracción de segundo, la fusión irradió alrededor de 3 masas solares de energía ($E = mc^2$) en forma de ondas gravitacionales.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El chirrido",
              body: r`A medida que dos objetos compactos giran juntos, la frecuencia y la fuerza de la onda aumentan cada vez más rápido: un **chirrido**. Aquí está la señal en el último medio segundo antes de la fusión. Compara las estrellas de neutrones (con una masa de alrededor de 1,2 soles) con los agujeros negros pesados ​​(alrededor de 30).`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 0, ymin: -1.15, ymax: 1.15, grid: false, height: 240, axes: { xlabel: "tiempo antes de la fusión (es)", xticks: 0.1, yticks: 5, xfmt: (v) => v.toFixed(1), yAt: -1.15 },
                params: { Mc: { min: 1.2, max: 30, step: 0.1, value: 30, label: "masa de chirrido", color: 'violet', format: (v) => `${v.toFixed(1)} Soles` } },
                curves: [{ f: (t, p) => { const tau = -t; if (tau < 1e-4) return NaN; const f = chirpF(tau, p.Mc); if (f > 2000 / p.Mc) return NaN; return Math.pow(f / (2000 / p.Mc), 2 / 3) * Math.cos(chirpPhase(tau, p.Mc)); }, color: 'violet', width: 1.5, n: 3000 }],
                readout: (p) => `0,1 s antes de la fusión: **${Math.round(chirpF(0.1, p.Mc))} Hz** · 0,01 s antes: **${Math.round(chirpF(0.01, p.Mc))} Hz**`,
              },
              after: r`Los agujeros negros pesados se fusionan a bajas frecuencias, por lo que LIGO capta sólo los últimos ciclos; un par de estrellas de neutrones recorre la banda de LIGO durante más de un minuto, miles de ciclos, antes de colisionar. (Las huellas están escaladas para ajustarse: la fuerza real de la onda crece a medida que se acelera). Convertidas en sonido, las señales realmente suenan como el chirrido de un pájaro.`,
            },
            {
              type: 'numeric',
              title: "Un pequeño bamboleo",
              prompt: r`La onda estiró el espacio en una fracción de aproximadamente $10^{-21}$. Los brazos de LIGO tienen 4 km de largo. ¿Cuánto cambió la longitud de un brazo, en metros?`,
              unit: 'm',
              answer: 4e-18,
              tol: 1e-19,
              wrong: [{ v: 4e-24, tol: 1e-25, why: "Convierta 4 km a 4000 m antes de multiplicar." }, { v: 4e-21, tol: 1e-22, why: r`El brazo tiene 4.000 m de longitud: $4000 \times 10^{-21}$.` }],
              explain: r`$4000\ \text{m} \times 10^{-21} = 4 \times 10^{-18}$ m: aproximadamente una milésima parte del ancho de un protón. Medir eso requirió láseres que rebotaban cientos de veces, espejos aislados de las vibraciones y un vacío ultra alto. El descubrimiento ganó el Premio Nobel de Física 2017.`,
            },
            {
              type: 'numeric',
              title: "Tres soles de energía",
              prompt: r`En la fusión de 2015, aproximadamente 3 masas solares ($3 \times 2.0 \times 10^{30}$ kg) se convirtieron en ondas gravitacionales. ¿Cuánta energía es eso, en unidades de $10^{47}$ J? ($c = 3 \times 10^8$ m/s.)`,
              hint: r`$E = mc^2 = 6.0 \times 10^{30} \times (3 \times 10^8)^2$ J.`,
              unit: r`$\times 10^{47}$ J`,
              answer: (3 * 2e30 * 9e16) / 1e47,
              tol: 0.05,
              wrong: [{ v: (3 * 2e30 * 3e8) / 1e47, relTol: 0.02, why: r`Utiliza $E = mc^2$: eleve al cuadrado la velocidad de la luz.` }],
              explain: r`$E = 6 \times 10^{30} \times 9 \times 10^{16} \approx 5.4 \times 10^{47}$ J, lanzado en aproximadamente una quinta de segundo. En su punto máximo, la fusión fue más poderosa que todas las estrellas del universo observable juntas, pero apenas movió los espejos de LIGO.`,
            },
            {
              type: 'numeric',
              title: "El doble de la órbita",
              prompt: r`Dos agujeros negros en órbita emiten ondas gravitacionales al **dos veces** su frecuencia orbital. Si se orbitan entre sí 50 veces por segundo, ¿qué frecuencia escuchan los detectores?`,
              unit: 'Hz',
              answer: 100,
              explain: r`100 Hz. El patrón de onda se repite cada media órbita, ya que el sistema tiene el mismo aspecto después de media vuelta. A medida que se acercan en espiral, la frecuencia aumenta: el "chirrido".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dos detectores",
              prompt: r`LIGO tiene detectores en el estado de Washington y Luisiana, a unos 3.000 kilómetros de distancia. ¿Por qué es tan importante tener (al menos) dos detectores?`,
              choices: [
                { t: "Debe aparecer una señal real en ambos, en unos 10 ms (el tiempo de viaje de la luz entre ellos)", ok: true },
                { t: "Un detector sirvió de respaldo en caso de avería.", why: "Ambos corren juntos. La coincidencia es el punto." },
                { t: "Cada detector sólo funciona para la mitad del cielo.", why: "Cada detector es sensible a la mayor parte del cielo. Se necesitan dos para descartar perturbaciones locales y localizar las fuentes." },
              ],
              explain: r`Camiones, terremotos e incluso olas del mar sacuden cada detector. Una onda gravitacional real golpea ambos sitios casi simultáneamente, con un intervalo de como máximo de 10 milisegundos. Las señales coincidentes descartan el ruido local y la diferencia horaria (con más detectores, como Virgo en Italia) muestra de qué parte del cielo provino la onda.`,
            },
          ],
          recap: [
            "Las masas en aceleración emiten ondas gravitacionales a la velocidad de la luz.",
            "LIGO los detectó por primera vez en 2015, a partir de la fusión de agujeros negros.",
            "Su efecto es increíblemente pequeño: alrededor de una milésima parte del ancho de un protón en 4 km.",
          ],
        },
      ],
    },
    {
      title: "De cerca",
      summary: "Órbitas en el borde y agujeros negros que brillan.",
      lessons: [
        {
          id: 'orbits',
          title: "Órbitas cercanas a un agujero negro",
          summary: "La órbita estable más interna",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "No del todo Newton",
              body: r`Lejos de ser un agujero negro, las órbitas son elipses newtonianas. De cerca, la relatividad general añade una atracción adicional que crece abruptamente cerca del agujero. Los físicos imaginan las órbitas utilizando un **potencial efectivo**: un paisaje cuyos valles son órbitas circulares estables y cuyas cimas son inestables. Una partícula con momento angular $L$ rueda en este paisaje; un valle más profundo lo sostiene, pero si el valle desaparece, se hunde.`,
            },
            {
              type: 'interactive',
              title: "La última órbita estable",
              body: r`La curva es el potencial efectivo para una partícula con momento angular $L$ (en unidades de $GM/c$; distancia en unidades de $GM/c^2$, por lo que el horizonte está en 2). El punto verde marca una órbita circular estable (un valle), el punto de coral una inestable (una cima de una colina). Baje $L$ para encontrar el $L$ **más pequeño** que todavía tiene una órbita estable.`,
              widget: {
                kind: 'graph', xmin: 2, xmax: 30, ymin: 0.8, ymax: 1.05, grid: false, height: 300, padL: 52, axes: { xlabel: "distancia (GM/c²)", ylabel: "potencial efectivo", xticks: 4, yticks: 0.05, yfmt: (v) => v.toFixed(2), xAt: 2 },
                params: { L: { min: 3, max: 5, step: 0.01, value: 4.2, label: '$L$', color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (r, p) => Veff(r, p.L), color: 'violet', width: 3, n: 400 }],
                extra: ({ plot, p, s }) => { const c = circR(p.L); if (!c) return []; return [s('circle', { cx: plot.X(c[1]), cy: plot.Y(Veff(c[1], p.L)), r: 8, class: 'fl-green' }), c[0] > 2 ? s('circle', { cx: plot.X(c[0]), cy: plot.Y(Math.min(1.05, Veff(c[0], p.L))), r: 8, class: 'fl-coral' }) : null]; },
                readout: (p) => { const c = circR(p.L); return c ? `órbita estable en **${c[1].toFixed(2)}** GM/c² · inestable en ${c[0].toFixed(2)}` : "**sin órbitas circulares**: cualquier cosa con este pequeño momento angular gira en espiral"; },
                goal: (p) => { const c = circR(p.L); return c !== null && p.L <= 3.475; },
                hint: "A medida que L desciende, el valle y la cima de la colina se acercan el uno al otro. Encuentra dónde están a punto de fusionarse.",
                solution: { L: 3.47 },
              },
              explain: r`En $L = \sqrt{12} \approx 3.46$, el valle y la cima de la colina se fusionan en $r = 6\,GM/c^2 = 3r_s$: la **órbita circular estable más interna** (CIUO). En su interior, ninguna órbita circular es estable; El gas de un disco de acreción que pasa por la CIUO se hunde en el agujero al cabo de unas pocas órbitas. En la gravedad de Newton, existen órbitas circulares estables en cada radio.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan cerca?",
              prompt: r`La CIUO está en $3r_s$. Para un agujero negro de 10 masas solares ($r_s \approx 30$ km), ¿cuál es su radio? (10 km más cercanos)`,
              unit: 'km',
              answer: 88.6,
              tol: 5,
              wrong: [{ v: 30, why: "Ese es el horizonte. La CIUO está tres veces más lejos." }, { v: 60, tol: 1, why: r`Es $3r_s$, no $2r_s$.` }],
              explain: r`Unos **90 kilómetros**. El gas que orbita allí completa cientos de órbitas por segundo, y los telescopios de rayos X ven el parpadeo de esos discos internos, en tan solo milisegundos.`,
            },
            {
              type: 'mcq',
              title: "Luz en órbita",
              prompt: r`En $1.5\,r_s$ hay una **esfera de fotones**, donde la luz misma puede viajar en círculo. ¿Qué verías si flotaras allí y miraras hacia adelante a lo largo de la órbita?`,
              choices: [
                { t: "La parte posterior de tu propia cabeza, de la luz que recorrió todo el camino.", ok: true },
                { t: "oscuridad total", why: "La luz puede orbitar en la esfera de fotones: algo de luz procedente de ti regresa." },
                { t: "la singularidad", why: "La singularidad está oculta dentro del horizonte en $r_s$. La luz en $1.5 r_s$ todavía está afuera." },
              ],
              explain: r`La luz emitida lateralmente en la esfera de fotones rodea el agujero y regresa, por lo que (en principio) te verías desde atrás. Las órbitas de las esferas de fotones son inestables, como si estuvieran en equilibrio en la cima de una colina, y el anillo brillante en las imágenes del Telescopio Horizonte de Sucesos es luz rozando justo fuera de esta esfera.`,
            },
            { /*anim:blackholes*/
              type: 'explain',
              kicker: "Explora",
              title: "Luz rozando un agujero negro",
              body: r`Diez rayos de luz entran por la izquierda, con el objetivo de pasar el agujero negro a diferentes distancias $b$ (en unidades de $GM/c^2$, por lo que el horizonte está en 2 y la esfera de fotones {violet:} en 3). Los caminos se elaboran a partir de la relatividad general.`,
              widget: {
                kind: 'graph', equal: true, xmin: -12, xmax: 12, ymin: -8.5, ymax: 9.5, grid: false, axes: false, maxWidth: 520, clipExtra: true,
                animate: { param: 't', speed: 1, max: 14, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const L = 6 * p.t, els = [], R = (q) => plot.X(q) - plot.X(0);
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R(3), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
                  for (const ray of bhRays()) {
                    let n = 0;
                    while (n < ray.len.length - 1 && ray.len[n + 1] <= L) n++;
                    const d = ray.pts.slice(0, n + 1).filter((_, i) => i % 3 === 0 || i === n).map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('');
                    els.push(s('path', { d, fill: 'none', stroke: ray.captured ? 'var(--coral)' : 'var(--amber)', 'stroke-width': 2, opacity: 0.9 }));
                    const [hx, hy] = ray.pts[n];
                    if (n < ray.len.length - 1) els.push(s('circle', { cx: plot.X(hx), cy: plot.Y(hy), r: 3.5, class: ray.captured ? 'fl-coral' : 'fl-amber' }));
                  }
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R(2), class: 'fl-ink' }));
                  return els;
                },
                readout: () => `los rayos apuntados más cerca que $b = 3\\sqrt3 \\approx 5.20$ caen ({coral:coral}); los más lejanos se escapan, doblados ({amber:amber})`,
              },
              after: r`Lejos del agujero, la luz apenas se desvía. Más cerca, la curvatura crece rápidamente, y un rayo dirigido justo afuera de $b = 3\sqrt3 \approx 5.2$ gira alrededor de la esfera de fotones, a veces dando vueltas, antes de escapar en una dirección completamente diferente. Justo dentro de ese valor entra en espiral. Así, un agujero negro parece más grande que su horizonte: su "sombra" oscura tiene un radio $3\sqrt3 \approx 5.2$, aproximadamente 2,6 veces el del horizonte. Esa sombra, rodeada de luz, es lo que fotografió el Telescopio Event Horizon en 2019.`,
            },
            {
              type: 'numeric',
              title: "Cientos de vueltas por segundo",
              prompt: r`El gas en la CIUO de un agujero negro de 10 masas solares orbita en un radio $r \approx 8.9 \times 10^4$ m. Usando la ley de Kepler, $f = \frac{1}{2\pi}\sqrt{\frac{GM}{r^3}}$ con $GM = 1.33 \times 10^{21}$ m³/s², ¿cuántas órbitas por segundo son? (10 más cercano.)`,
              unit: "órbitas/s",
              answer: Math.sqrt(1.33e21 / 8.9e4 ** 3) / (2 * Math.PI),
              tol: 6,
              wrong: [{ v: Math.sqrt(1.33e21 / 8.9e4 ** 3), relTol: 0.03, why: r`Esa es la velocidad angular en radianes por segundo. Divide por $2\pi$ para órbitas completas.` }],
              explain: r`$\sqrt{GM/r^3} \approx 1370$ rad/s, por lo que $f \approx 220$ orbita por segundo. (Para órbitas circulares alrededor de un agujero que no gira, la fórmula de Kepler resulta ser exacta en el tiempo del observador distante.) Los telescopios de rayos X ven el parpadeo a cientos de hercios de dichos discos: la firma del gas girando justo fuera del punto de no retorno.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El motor más eficiente",
              prompt: r`El gas que desciende en espiral hacia la CIUO irradia una fracción $1 - \sqrt{8/9}$ de su energía de masa en reposo antes de sumergirse. La fusión nuclear en las estrellas libera alrededor del 0,7%. ¿Cuántas veces más eficiente es la acreción en un agujero negro (que no gira)? (1 decimal).`,
              unit: '×',
              answer: (1 - Math.sqrt(8 / 9)) / 0.007,
              tol: 0.1,
              wrong: [{ v: 1 - Math.sqrt(8 / 9), tol: 0.002, why: "Esa es la eficiencia en sí (alrededor del 5,7%). Divide por el 0,7% de la fusión." }],
              hint: r`$\sqrt{8/9} \approx 0.9428$, por lo que la eficiencia es aproximadamente del 5,7%.`,
              explain: r`$\frac{5.7\%}{0.7\%} \approx 8.2$. (Para los agujeros negros que giran rápidamente, puede exceder el 30%). Es por eso que los **cuásares**, el gas que cae en los agujeros negros supermasivos, pueden eclipsar a galaxias enteras de un billón de estrellas de una región más pequeña que el Sistema Solar.`,
            },
          ],
          recap: [
            "Cerca de un agujero negro, GR añade una atracción adicional que elimina las órbitas estables cercanas.",
            r`Órbita circular estable más interna: $3r_s$; esfera de fotones: $1.5r_s$.`,
            "La acreción convierte alrededor del 6% (o más) de la masa en reposo en radiación: mucho más que la fusión.",
          ],
        },
        {
          id: 'hawking',
          title: "Radiación de Hawking",
          summary: "Los agujeros negros no son del todo negros",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Un horizonte resplandeciente",
              body: r`En 1974, Stephen Hawking combinó la relatividad general con la mecánica cuántica y descubrió que los agujeros negros deberían brillar débilmente, como un objeto caliente, con la temperatura.
$$T = \frac{\hbar c^3}{8\pi G M k_B} \approx 6.2 \times 10^{-8}\,\text{K} \times \frac{M_\odot}{M}$$
Los agujeros negros más pequeños son **más calientes**. A medida que irradian, pierden masa, se calientan aún más e irradian más rápido: eventualmente se **evaporan** por completo, con una vida útil que crece como $M^3$.`,
            },
            {
              type: 'interactive',
              title: "Más caliente que el cielo",
              body: r`El universo está bañado por el fondo cósmico de microondas a 2,7 K. Un agujero negro más frío absorbe más radiación de la que emite y crece. Encuentra la masa a la cual la temperatura de un agujero negro es igual a 2,7 K (el control deslizante es logarítmico, en kilogramos).`,
              widget: {
                kind: 'graph', xmin: 10, xmax: 32, ymin: -9, ymax: 14, grid: false, height: 300, axes: { xlabel: "masa (kg, escala logarítmica)", ylabel: "temperatura (K, escala logarítmica)", xticks: 4, yticks: 4, xfmt: (v) => `10${sup(v)}`, yfmt: (v) => `10${sup(v)}` },
                params: { lg: { min: 10, max: 32, step: 0.01, value: 30.3, label: "masa", color: 'violet', format: (v) => `$${sci(10 ** v)}$ kilos` } },
                curves: [{ f: (x) => Math.log10(hawkingT(10 ** x)), color: 'violet', width: 3 }, { f: () => Math.log10(2.725), color: 'teal', dash: true }],
                points: [{ x: (p) => p.lg, y: (p) => Math.log10(hawkingT(10 ** p.lg)), color: 'coral' }],
                readout: (p) => { const M = 10 ** p.lg, T = hawkingT(M); return `temperatura $${sci(T)}$ K · ${T > 2.725 ? "**encogiéndose**: más caliente que el cielo" : "**creciendo**: más frío que el cielo"} · vida útil aproximadamente $${sci(hawkingLife(M))}$ años`; },
                goal: (p) => Math.abs(Math.log10(hawkingT(10 ** p.lg) / 2.725)) < 0.02,
                hint: "La temperatura es inversamente proporcional a la masa. La línea discontinua es 2,7 K.",
                solution: { lg: 22.65 },
              },
              explain: r`Aproximadamente $4.5 \times 10^{22}$ kg, aproximadamente **la mitad de la masa de la Luna**, comprimidos en un agujero negro de una décima de milímetro de diámetro. Cada agujero negro formado por el colapso de una estrella es mucho más pesado, más frío que el cielo y está en crecimiento. Sólo pequeños agujeros negros, si es que existen, podrían estar evaporándose hoy.`,
            },
            {
              type: 'numeric',
              title: "Un agujero negro estelar",
              prompt: r`¿Cuál es la temperatura de Hawking de un agujero negro de 10 masas solares, en unidades de $10^{-9}$ K?`,
              hint: r`De la primera diapositiva de esta lección: $T \approx 6.2 \times 10^{-8}\,\text{K} \times \frac{M_\odot}{M}$. Más pesado significa más frío: aquí $\frac{M_\odot}{M} = \frac{1}{10}$.`,
              unit: r`$\times 10^{-9}$ K`,
              answer: 6.17,
              tol: 0.25,
              wrong: [{ v: 617, tol: 5, why: "Los agujeros negros más grandes son más fríos: divide por 10, no multipliques." }, { v: 61.7, tol: 0.5, why: r`$6.2 \times 10^{-8}$ K dividido por 10 es $6.2 \times 10^{-9}$ K.` }],
              explain: r`$\frac{6.2 \times 10^{-8}}{10} \approx 6.2 \times 10^{-9}$ K: seis milmillonésimas de grado sobre el cero absoluto, irremediablemente indetectable contra el cielo de 2,7 K. Nunca se ha observado la radiación de Hawking, aunque análogos en los fluidos y la luz han reproducido sus características clave.`,
            },
            {
              type: 'numeric',
              title: "El doble de masa",
              prompt: r`El tiempo de evaporación crece como $M^3$. ¿Cuántas veces más tarda en evaporarse un agujero negro del doble de masa?`,
              unit: '×',
              answer: 8,
              wrong: [{ v: 2, why: "Escala como el cubo de la masa." }, { v: 4, why: "No el cuadrado: el cubo. 2³." }],
              explain: r`$2^3 = 8$ veces más. Un agujero negro de masa solar tardaría aproximadamente $10^{67}$ años, mucho más que la edad actual del universo ($1.4 \times 10^{10}$ años). Los agujeros negros son lo último que brillará en el futuro lejano.`,
            },
            {
              type: 'mcq',
              title: "La paradoja de la información.",
              prompt: r`Si los agujeros negros se evaporan completamente por la radiación de Hawking, que parece ser perfectamente térmica (aleatoria), ¿qué enigma surge?`,
              choices: [
                { t: r`La información sobre lo que cayó parece destruida, algo que la mecánica cuántica prohíbe`, ok: true },
                { t: r`La energía no se conservaría.`, why: r`La energía radiada representa la masa; la energía no es el problema.` },
                { t: r`El agujero negro crecería para siempre`, why: r`La radiación de Hawking hace que los agujeros negros se encojan.` },
              ],
              explain: r`La mecánica cuántica dice que la información puede mezclarse pero nunca perderse. Muchos físicos ahora piensan que la radiación transporta la información en secreto, pero exactamente cómo es una de las preguntas abiertas más profundas en la física.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Agujeros negros primordiales",
              prompt: r`Si se formaran pequeños agujeros negros en el caliente universo temprano, los que terminan su evaporación **ahora** habrían comenzado con aproximadamente $10^{11}$ a $10^{12}$ kg, la masa de una montaña. ¿Cómo sería el final de sus vidas?`,
              choices: [
                { t: "Un último estallido de rayos gamma, a medida que el agujero que se encoge se calienta cada vez más", ok: true },
                { t: "Un silencioso desvanecimiento a la nada", why: "Todo lo contrario: a medida que se encoge se calienta, por lo que los últimos momentos son los más brillantes." },
                { t: "Un colapso en un agujero negro más grande", why: "Los agujeros de evaporación pierden masa. No se fusionan ni crecen a medida que se evaporan." },
              ],
              explain: r`La temperatura aumenta sin límite a medida que la masa se reduce, por lo que en el último segundo se libera una ráfaga de rayos gamma de alta energía. Los telescopios de rayos gamma han buscado este tipo de explosiones y no han encontrado ninguna, lo que limita la cantidad de agujeros negros primordiales que puede haber. Aún se desconoce si existen o no.`,
            },
          ],
          recap: [
            r`Temperatura de Hawking: $T \approx 6 \times 10^{-8}\,\text{K} \times M_\odot / M$.`,
            "Los agujeros negros más pequeños tienen mayor temperatura de Hawking. Los de masa estelar están hoy más fríos que el fondo cósmico de microondas, así que absorben de ese fondo más energía de la que emiten por radiación de Hawking.",
            r`El tiempo de evaporación crece como $M^3$.`,
          ],
        },
      ],
    },
  ],
};
