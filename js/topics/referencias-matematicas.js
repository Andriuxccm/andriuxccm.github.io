// Cada clave identifica un curso original. El título delimita el tema concreto de la lectura.
export const referenciasMatematicas = {};

function lectura(cursos, title, url) {
  for (const id of cursos.split(' ')) referenciasMatematicas[id] = { title, url };
}
function openstax(cursos, libro, pagina, titulo) {
  lectura(cursos, 'OpenStax · ' + titulo, 'https://openstax.org/books/' + encodeURIComponent(libro) + '/pages/' + pagina);
}
function primaria(cursos, parte, titulo) {
  lectura(cursos, 'Universidad de Hawái · ' + titulo + ' (en inglés)', 'https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/part/' + parte + '/');
}

primaria('recta-decenas', 'place-value', 'Valor posicional y agrupaciones');
primaria('aritmetica-primaria calculo-agrupado historias-suma-resta historias-multiplicativas', 'number-and-operations', 'Representaciones de las cuatro operaciones');
primaria('unidad-fracciones fracciones-representaciones', 'fractions', 'Unidades fraccionarias, representaciones y operaciones');
primaria('decimales-calculo decimal-medida', 'place-value-and-decimals', 'Valor posicional de los decimales');
primaria('patrones-y-algoritmos puzzles', 'patterns-and-algebraic-thinking', 'Patrones y razonamiento algebraico');
primaria('angulos-y-poligonos transformaciones-cuadricula dibujar-y-orientarse geometria-razonamiento', 'geometry', 'Figuras, polígonos y simetrías');
primaria('didactica-matematica', 'problem-solving', 'Resolución de problemas en la formación docente');
openstax('medidas-cotidianas', 'prealgebra-2e', '7-5-systems-of-measurement', 'Sistemas de medida y conversión de unidades (en inglés)');
openstax('aritmetica-divisibilidad', 'prealgebra-2e', '2-4-find-multiples-and-factors', 'Múltiplos, divisores y factorización (en inglés)');
openstax('enteros-intervalos', 'prealgebra-2e', '3-1-introduction-to-integers', 'Enteros y recta numérica (en inglés)');
openstax('ratios porcentajes-proporciones porcentajes-modelos', 'prealgebra-2e', 'index', 'Índice de preálgebra, razones, proporciones y porcentajes (en inglés)');
openstax('algebra equations', 'algebra-and-trigonometry-2e', '2-2-linear-equations-in-one-variable', 'Ecuaciones lineales en una incógnita (en inglés)');
openstax('racionalizacion operaciones-radicales powers', 'algebra-and-trigonometry-2e', '1-3-radicals-and-rational-exponents', 'Radicales y exponentes racionales (en inglés)');
openstax('fracciones-algebraicas', 'algebra-and-trigonometry-2e', '1-6-rational-expressions', 'Expresiones racionales (en inglés)');
openstax('ecuaciones-radicales ecuaciones-bicuadradas', 'algebra-and-trigonometry-2e', '2-6-other-types-of-equations', 'Ecuaciones radicales y ecuaciones de forma cuadrática (en inglés)');
openstax('inequalities', 'algebra-and-trigonometry-2e', '2-7-linear-inequalities-and-absolute-value-inequalities', 'Inecuaciones lineales y con valor absoluto (en inglés)');
openstax('finanzas-cuotas', 'contemporary-mathematics', '6-8-the-basics-of-loans', 'Intereses y cuotas de préstamos (en inglés)');
openstax('voting repartos-elecciones', 'contemporary-mathematics', '11-key-concepts', 'Métodos de votación y reparto de escaños (en inglés)');

const pre = 'precálculo-2ed';
openstax('functions', pre, '1-introduccion', 'Precálculo, funciones');
openstax('cuadraticas-inversas quadratics', pre, '3-2-funciones-cuadraticas', 'Funciones cuadráticas y sus gráficas');
openstax('polinomios-ruffini', pre, '3-5-dividir-polinomios', 'División de polinomios y división sintética');
openstax('exponenciales-ecuaciones', pre, '4-6-ecuaciones-exponenciales-y-logaritmicas', 'Ecuaciones exponenciales y logarítmicas');
openstax('trig trigonometria-terreno', pre, '5-introduccion', 'Funciones trigonométricas y triángulos rectángulos');
openstax('trigid', pre, '7-introduccion', 'Identidades y ecuaciones trigonométricas');
openstax('trigonometria-ambigua', pre, '8-1-triangulos-no-rectangulos-ley-de-senos', 'Ley de los senos y caso ambiguo');
openstax('complex complejos-polares', pre, '8-5-forma-polar-de-los-numeros-complejos', 'Forma polar de los números complejos');
openstax('sistemas-metodos sistemas-inecuaciones sistemas-no-lineales', pre, '9-introduccion', 'Sistemas de ecuaciones e inecuaciones');
openstax('conics', pre, '10-introduccion', 'Geometría analítica de las cónicas');
openstax('progresiones-inversas', pre, '11-introduccion', 'Sucesiones aritméticas y geométricas');
lectura('circles tangentes-circunferencia recta-circunferencia dos-circunferencias', 'Proyecto Descartes · Circunferencia, círculo y posiciones relativas', 'https://proyectodescartes.org/EDAD/materiales_didacticos/EDAD_1eso_circunferencia_circulo-JS/1quincena10.pdf');
lectura('formas-de-la-recta distancia-paralelas', 'Proyecto Descartes · Coordenadas, rectas y geometría analítica de 4.º de ESO', 'https://proyectodescartes.org/EDAD/materiales_didacticos/EDAD_4eso_geometria_analitica-JS-LOMCE/impresos/quincena8.pdf');

const est = 'introducción-estadística';
openstax('muestreo-azar', est, '1-introduccion', 'Muestreo y recogida de datos');
openstax('datos-primaria statistics estadistica-agrupada graphsread', est, '2-introduccion', 'Gráficas, posición y dispersión de los datos');
openstax('probability azar-primaria', est, '3-introduccion', 'Probabilidad, sucesos y tablas de contingencia');
openstax('distributions', est, '4-introduccion', 'Variables aleatorias discretas');
openstax('probabilidad-aproximaciones', est, '7-introduccion', 'Teorema central del límite y aproximación normal');
openstax('inference intervalos-muestra grado-estimacion', est, '8-introduccion', 'Intervalos de confianza');
openstax('estadistica-bidimensional grado-modelos-datos', est, '12-introduccion', 'Correlación y regresión lineal');

const c1 = 'cálculo-volumen-1', c2 = 'cálculo-volumen-2', c3 = 'cálculo-volumen-3';
openstax('limits asintotas-continuidad', c1, '2-introduccion', 'Límites y continuidad');
openstax('derivatives', c1, '3-1-definir-la-derivada', 'La derivada como límite y tasa de cambio');
openstax('derivacion-teoremas optimization', c1, '4-introduccion', 'Teoremas y aplicaciones de las derivadas');
openstax('integrals', c1, '5-introduccion', 'Integral definida y teorema fundamental');
openstax('volumenes-secciones', c1, '6-introduccion', 'Volúmenes por secciones y sólidos de revolución');
openstax('tecnicas-integracion', c2, '3-introduccion', 'Técnicas de integración');
openstax('diffeq', c2, '4-introduccion', 'Introducción a las ecuaciones diferenciales');
openstax('series grado-series', c2, '5-introduccion', 'Sucesiones, series y convergencia');
openstax('taylor', c2, '6-introduccion', 'Series de potencias, de Taylor y de Maclaurin');
openstax('polar curves', c3, '1-introduccion', 'Curvas paramétricas y coordenadas polares');
openstax('vectors geometria-espacio', c3, '2-introduccion', 'Vectores, rectas y planos en el espacio');
openstax('multivariable grado-multidimensional', c3, '4-introduccion', 'Derivadas parciales y diferenciación en varias variables');
openstax('grado-fubini', c3, '5-introduccion', 'Integrales iteradas y múltiples');
openstax('vectorcalc grado-campos', c3, '6-introduccion', 'Integrales de línea, flujo y teoremas del cálculo vectorial');

lectura('logic grado-logica puente-demostraciones grado-combinatoria counting combinatoria-avanzada graphs numbers primes grado-aritmetica', 'MIT · Demostraciones, teoría de números, grafos y recuento (en inglés)', 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/');
lectura('linalg grado-lineal grado-ortonormal matrices-parametros', 'MIT · Sistemas lineales, espacios vectoriales y ortogonalidad (en inglés)', 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/');
lectura('algorithms recursion optimizacion-discreta grado-algoritmos grado-grafos planificacion-redes', 'Jeff Erickson · Recursión, programación dinámica y algoritmos de grafos (en inglés)', 'https://jeffe.cs.illinois.edu/teaching/algorithms/');
lectura('geoprob grado-probabilidad markov randomwalks', 'Grinstead y Snell · Índice de probabilidad, cadenas de Markov y paseos aleatorios (en inglés)', 'https://chance.dartmouth.edu/teaching_aids/books_articles/probability_book/pdf.html');
lectura('grado-analisis-real analisis-uniforme grado-topologia', 'Jiří Lebl · Análisis real, convergencia uniforme y espacios métricos (en inglés)', 'https://www.jirka.org/ra/');
lectura('grado-dinamica grado-edo', 'Gerald Teschl · Ecuaciones diferenciales ordinarias y sistemas dinámicos (en inglés)', 'https://radon.mat.univie.ac.at/~gerald/ftp/book-ode/');
lectura('operadores grado-funcional teoria-espectral analisis-medida', 'MIT · Integración de Lebesgue, espacios de Hilbert y operadores compactos (en inglés)', 'https://ocw.mit.edu/courses/18-102-introduction-to-functional-analysis-spring-2021/pages/lecture-notes-and-readings/');
lectura('edp-contornos grado-edp-debiles distribuciones-generalizadas', 'John K. Hunter · Distribuciones, espacios de Sobolev y problemas elípticos (en inglés)', 'https://www.math.ucdavis.edu/~hunter/pdes/pde_notes.pdf');
lectura('teoria-distribuciones-templadas', 'John K. Hunter · Funciones de Schwartz y transformada de Fourier (en inglés)', 'https://www.math.ucdavis.edu/~hunter/pdes/ch5A.pdf');
lectura('grado-laurent', 'ComplexAnalysis.org · Series de Laurent (en inglés)', 'https://complexanalysis.org/web/sec_laurent-series.html');
lectura('grado-optimizacion optimos-regiones', 'Boyd y Vandenberghe · Conjuntos convexos, dualidad y optimización (en inglés)', 'https://web.stanford.edu/~boyd/cvxbook/');
lectura('ml aprendizaje-estadistico', 'James, Witten, Hastie y Tibshirani · Regresión, clasificación y validación (en inglés)', 'https://trevorhastie.github.io/ISLR/book.html');
lectura('contfrac fracciones-continuas-generalizadas', 'NIST · Fracciones continuas, convergentes y recurrencias (en inglés)', 'https://dlmf.nist.gov/1.12');
lectura('curvas-elipticas', 'MIT · Aritmética de curvas elípticas (en inglés)', 'https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/resources/lecture-notes/');
lectura('topologia-algebraica homotopia complejos-celulares', 'Allen Hatcher · Grupo fundamental, homología y homotopía (en inglés)', 'https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html');
lectura('teoria-k', 'Allen Hatcher · Fibrados vectoriales y teoría K topológica (en inglés)', 'https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html');
lectura('categorias', 'The Stacks Project · Categorías y funtores (en inglés)', 'https://stacks.math.columbia.edu/tag/0011');
lectura('algebra-conmutativa', 'The Stacks Project · Anillos, ideales y localización (en inglés)', 'https://stacks.math.columbia.edu/tag/00AO');
lectura('algebra-homologica', 'The Stacks Project · Complejos, sucesiones exactas y álgebra homológica (en inglés)', 'https://stacks.math.columbia.edu/tag/00ZU');
lectura('cohomologia-haces', 'The Stacks Project · Cohomología de haces (en inglés)', 'https://stacks.math.columbia.edu/tag/01DW');
lectura('geometria-esquemas', 'The Stacks Project · Espectros, espacios localmente anillados y esquemas (en inglés)', 'https://stacks.math.columbia.edu/tag/01H8');

openstax('geometry areas-y-solidos solids', 'contemporary-mathematics', '10-key-concepts', 'Ángulos, polígonos, áreas y volúmenes (en inglés)');
lectura('circunferencia-tres-puntos', 'Euclides · Construcción de la circunferencia circunscrita a un triángulo (en inglés)', 'https://mathcs.clarku.edu/~djoyce/elements/bookIV/propIV5.html');
lectura('numerics computacion-cientifica grado-aproximacion', 'Driscoll y Braun · Cálculo numérico, interpolación y aproximación (en inglés)', 'https://fncbook.com/');
lectura('computability logica-computabilidad', 'John Watrous · Máquinas de Turing, decidibilidad y reducciones (en inglés)', 'https://cs.uwaterloo.ca/~watrous/ToC-notes/');
lectura('grado-estocasticos', 'Robert Gallager · Procesos de Poisson, cadenas de Markov y renovación (en inglés)', 'https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/');

function judson(cursos, pagina, titulo) {
  lectura(cursos, 'Thomas W. Judson · ' + titulo, 'https://espanol.libretexts.org/Bookshelves/Matematicas/Algebra_Abstracta_y_Geometrica/%C3%81lgebra_abstracta%3A_teor%C3%ADa_y_aplicaciones_(Judson)/' + encodeURIComponent(pagina));
}
judson('groups grado-estructuras', '03:_Grupos', 'Grupos y subgrupos');
judson('anillos-asociativos', '16:_Anillos', 'Anillos, ideales y homomorfismos');
judson('teoria-galois', '23:_Teoría_de_Galois', 'Grupo de Galois y correspondencia con los cuerpos intermedios');
judson('informacion-codigos', '08:_Teoría_de_Codificación_Algebraica', 'Códigos lineales, detección y corrección de errores');
judson('criptografia-matematica', '07:_Introducción_a_la_Criptografía', 'Criptografía de clave privada y de clave pública');
