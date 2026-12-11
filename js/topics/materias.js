// Cada curso independiente tiene una materia principal. Los temas desglosados
// conservan la materia de su itinerario de origen.
import { conceptos } from './conceptos.js';
const groups = {
  'Aritmética y medida': 'instrumentacion-metrologia ratios powers numbers units contfrac antes-de-contar aritmetica-primaria decimal-medida unidad-fracciones aritmetica-divisibilidad manos-y-numeros recta-decenas calculo-agrupado medidas-cotidianas fracciones-representaciones decimales-calculo porcentajes-proporciones historias-suma-resta historias-multiplicativas enteros-intervalos errores-medicion porcentajes-modelos',
  'Geometría': 'geometria-simplectica dimension-fractal geometria-convexa-discreta geometry circles constructions origami perspective conics maps navigation solids tilings fractals graphics curves formas-de-la-recta distancia-paralelas recta-circunferencia dos-circunferencias tangentes-circunferencia circunferencia-tres-puntos dibujar-y-orientarse angulos-y-poligonos transformaciones-cuadricula areas-y-solidos geometria-razonamiento geometria-espacio volumenes-secciones proyecciones-simetrias grado-afin grado-diferencial geometria-riemanniana geometria-algebraica',
  'Álgebra y ecuaciones': 'algebra-universal algebra-multilineal anillos-asociativos algebras-no-asociativas algebra-homologica grupos-lie teoria-galois algebra equations quadratics inequalities complex linalg groups vectors racionalizacion ecuaciones-radicales ecuaciones-bicuadradas fracciones-algebraicas polinomios-ruffini cuadraticas-inversas matrices-parametros algebra-conmutativa representaciones sistemas-metodos sistemas-inecuaciones sistemas-no-lineales complejos-polares operaciones-radicales exponenciales-ecuaciones grado-lineal grado-ortonormal grado-estructuras',
  'Funciones y trigonometría': 'functions trig trigid polar graphsread powerlaws trigonometria-ambigua trigonometria-terreno eleccion-modelos progresiones-inversas',
  'Cálculo y análisis': 'teoria-potencial varias-variables-complejas funciones-especiales teoria-ergodica ecuaciones-diferencias-funcionales sumabilidad armonico-euclideo armonico-abstracto transformadas-integrales ecuaciones-integrales analisis-global limits derivatives integrals series multivariable vectorcalc taylor fourier analisis-medida complejo-holomorfas analisis-uniforme operadores variaciones distribuciones-generalizadas asintotas-continuidad derivacion-teoremas tecnicas-integracion grado-analisis-real grado-series grado-multidimensional grado-campos grado-laurent grado-fubini grado-funcional',
  'Probabilidad y estadística': 'probability geoprob statistics distributions randomwalks markov inference datos-primaria azar-primaria estadistica-agrupada probabilidad-aproximaciones estadistica-bidimensional intervalos-muestra muestreo-azar grado-probabilidad grado-estimacion grado-estocasticos',
  'Combinatoria, grafos y teoría de números': 'numeros-p-adicos counting graphs primes numeros-algebraicos combinatoria-avanzada grado-combinatoria grado-grafos grado-aritmetica',
  'Lógica, fundamentos y topología': 'teoria-modelos homotopia historia-matematica orden-reticulos teoria-k complejos-celulares teoria-nudos logic puzzles infinity topology puente-universidad puente-demostraciones topologia-algebraica topologia-diferencial categorias grado-logica grado-topologia',
  'Informática y ciencia de datos': 'bases-datos-relacionales coding binary digital algorithms crypto nim automata recursion computability ml neural sampling aprendizaje-estadistico computacion-cientifica logica-computabilidad informacion-codigos criptografia-matematica patrones-y-algoritmos grado-algoritmos grado-modelos-datos',
  'Modelización y métodos numéricos': 'procesos-biologicos sistemas-complejos fisica-computacional numerics diffeq populations epidemics control optimization edp-contornos control-optimo optimizacion-discreta tfg-modelizacion didactica-matematica optimos-regiones planificacion-redes grado-edo grado-dinamica grado-edp-debiles grado-aproximacion grado-optimizacion grado-defensa',
  'Economía, decisiones y juegos': 'decisions games matching voting finanzas-cuotas decisiones-modelos actuarial teoria-juegos financiera-valoracion modelos-sociales repartos-elecciones',
  'Mecánica y fluidos': 'mecanica-analitica materia-blanda biofisica-medicion motion forces machines energy materials sports bodyphysics circular momentum rockets fluids flight viscous rotation gyroscopes',
  'Ondas, sonido y óptica': 'optica-cuantica fotonica-guiada waves oceanwaves sound resonance light waveoptics skyoptics lasers',
  'Electricidad y magnetismo': 'campos-electromagneticos plasmas electrostatics electricity rc magnetism grid emwaves semiconductors',
  'Termodinámica y física moderna': 'fisica-atomica-molecular materia-condensada fenomenos-criticos campos-cuanticos superconductividad relatividad-general estados-cuanticos thermo heat statmech relativity spacetime quantum quantumcomp nuclear particles',
  'Astronomía y ciencias de la Tierra': 'ciclo-rocas geofisica astroparticulas astronomia-observacional relatividad-numerica earthquakes telescopes gravity tides planets weather climate astronomy exoplanets blackholes cosmology',
  'Química y bioquímica': 'reactions bonding shapes imf thermochem equilibrium acids electrochem organic colour biochem periodic chirality mechanisms spectroscopy drugs',
  'Biología celular y molecular': 'celula-humana membranas-transporte',
  'Embriología humana': 'embriologia-humana',
  'Virología e inmunología': 'virus-e-inmunidad',
  'Ingeniería estructural': 'equilibrio-viga',
  'Anatomía y fisiología humanas': 'circulacion-cardiopulmonar'
};
export const materias = Object.keys(groups);
const byCourse = new Map(Object.entries(groups).flatMap(([name, ids]) => ids.split(' ').map(id => [id, name])));
export const materia = course => conceptos[course.sourceId || course.id]?.materia || byCourse.get(course.sourceId || course.id);
export const claveMateria = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
export const archivoPortada = course => '/img/portadas/uhd/' + encodeURIComponent(course.id) + '.svg';
