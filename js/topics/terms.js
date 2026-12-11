import { vocabulario } from './relatividad-general.js';
// Vocabulario y notación de cada tema.
export const terms = {
 'relatividad-general':vocabulario,
 "ratios": {
  "fractions": [
   "Fracción a/b",
   "a cuenta las partes tomadas y b las partes iguales que forman la unidad; b no puede ser cero."
  ],
  "ratios": [
   "Razón a:b",
   "compara a unidades de una cantidad con b de otra; el total es a + b si forman una mezcla."
  ],
  "proportional": [
   "y = kx",
   "x es la cantidad de entrada, y la de salida y k el valor por unidad; el cociente y/x es constante donde x no vale cero."
  ],
  "inverse": [
   "xy = k",
   "x e y son las dos magnitudes y k su producto constante; duplicar una obliga a dividir la otra entre dos."
  ],
  "scale": [
   "Escala 1:n",
   "una unidad en el plano equivale a n unidades reales de la misma clase."
  ],
  "percent": [
   "p % de T",
   "p es el porcentaje y T el total de referencia. Multiplica T por p/100."
  ],
  "percent-change": [
   "Variación relativa",
   "divide la diferencia entre valor final e inicial por el inicial, siempre que sea distinto de cero."
  ],
  "interest": [
   "Saldo compuesto",
   "el saldo inicial se multiplica por 1 + r en cada periodo; r es la tasa escrita como decimal."
  ],
  "percent-traps": [
   "Punto porcentual",
   "diferencia directa entre dos porcentajes, distinta de su variación relativa."
  ]
 },
 "powers": {
  "exponent-rules": [
   "Potencia",
   "la base es el factor y el exponente natural indica cuántas veces aparece en el producto."
  ],
  "doubling": [
   "Duplicación",
   "cada paso multiplica la cantidad anterior por dos; el número de pasos actúa como exponente."
  ],
  "roots": [
   "Raíz cuadrada principal",
   "número no negativo cuyo cuadrado reproduce el argumento."
  ],
  "estimate-roots": [
   "Acotar",
   "encontrar un límite inferior y otro superior entre los que necesariamente está el valor buscado."
  ],
  "scientific": [
   "Notación científica",
   "a × 10ⁿ usa un coeficiente de magnitud entre uno incluido y diez excluido para números no nulos, y un exponente entero n."
  ],
  "powers-of-ten": [
   "Orden de magnitud",
   "escala aproximada expresada mediante una potencia de diez."
  ],
  "fermi": [
   "Estimación de Fermi",
   "aproximación obtenida descomponiendo un problema en cantidades estimables."
  ]
 },
 "units": {
  "si": [
   "Unidad",
   "patrón con el que se compara una magnitud, como el metro para una longitud."
  ],
  "conversions": [
   "Factor de conversión",
   "cociente de dos expresiones equivalentes de una medida, como 1000 m / 1 km."
  ],
  "dimensions": [
   "Dimensión",
   "clase física de una magnitud; por ejemplo una velocidad combina longitud dividida entre tiempo."
  ],
  "temperature": [
   "Temperatura absoluta",
   "escala en kelvin cuyo origen es el cero absoluto; kelvin y grado Celsius tienen intervalos del mismo tamaño."
  ],
  "square-cube": [
   "Factor de escala k",
   "al multiplicar todas las longitudes por k, áreas y volúmenes cambian por k² y k³."
  ],
  "sigfigs": [
   "Cifras significativas",
   "dígitos de una medida que expresan la precisión comunicada."
  ],
  "uncertainty": [
   "Incertidumbre",
   "cuantifica la duda asociada al valor medido y lleva unidades compatibles con la magnitud."
  ]
 },
 "algebra": {
  "order": [
   "Prioridad",
   "regla para decidir qué operaciones agrupar primero, respetando los paréntesis."
  ],
  "letters": [
   "Variable",
   "símbolo que representa un valor que puede cambiar o que todavía desconoces."
  ],
  "terms": [
   "Coeficiente",
   "factor que multiplica la parte literal de un término, como el 3 de 3x."
  ],
  "distributive": [
   "Distributiva",
   "a(b + c) = ab + ac; el factor exterior multiplica a cada sumando."
  ],
  "brackets": [
   "Producto de binomios",
   "cada término del primer paréntesis multiplica por cada término del segundo."
  ],
  "patterns": [
   "Término general",
   "expresión que da el valor a partir de la posición, como 3n + 1 para la figura n."
  ],
  "tricks": [
   "Expresión equivalente",
   "da el mismo resultado para todas las entradas permitidas."
  ],
  "identities": [
   "Identidad",
   "igualdad válida para todos los valores de su dominio."
  ]
 },
 "equations": {
  "balance-scales": [
   "Miembros",
   "los dos lados de una igualdad; una transformación equivalente conserva sus soluciones."
  ],
  "undoing": [
   "Operación inversa",
   "deshace el efecto de otra, respetando su dominio."
  ],
  "writing-equations": [
   "Incógnita",
   "cantidad que pide el problema y que se representa mediante una letra."
  ],
  "formulas": [
   "Despejar",
   "aislar una variable aplicando operaciones válidas a ambos lados."
  ],
  "strange-solutions": [
   "Contradicción",
   "igualdad imposible, como 0 = 5, que revela falta de soluciones tras pasos equivalentes."
  ],
  "two-scales": [
   "Sistema",
   "varias ecuaciones que deben cumplirse simultáneamente."
  ],
  "lines-cross": [
   "Intersección",
   "punto cuyas coordenadas satisfacen las dos ecuaciones a la vez."
  ],
  "inequalities": [
   "Inecuación",
   "comparación con signo de orden; al multiplicar o dividir por un negativo se invierte el sentido."
  ]
 },
 "motion": {
  "position": [
   "Desplazamiento",
   "posición final menos posición inicial, con el signo del eje escogido."
  ],
  "velocity": [
   "Velocidad media",
   "desplazamiento dividido entre tiempo transcurrido; incluye dirección."
  ],
  "acceleration": [
   "Aceleración media",
   "cambio de velocidad dividido entre duración; en SI se mide en m/s²."
  ],
  "kinematics-equations": [
   "Aceleración constante",
   "la velocidad cambia lo mismo en intervalos de tiempo iguales."
  ],
  "free-fall": [
   "g",
   "magnitud de la aceleración gravitatoria local; su componente es negativa si el eje positivo apunta arriba."
  ],
  "projectiles": [
   "Trayectoria",
   "conjunto de posiciones del móvil; en el tiro ideal se combinan movimiento horizontal uniforme y caída vertical."
  ],
  "stopping": [
   "Distancia de parada",
   "suma de la distancia de reacción y la recorrida mientras se frena."
  ],
  "relative": [
   "Marco de referencia",
   "sistema respecto al cual se dan posiciones y velocidades."
  ]
 },
 "geometry": {
  "angles-lines": [
   "Ángulos suplementarios",
   "sus medidas suman 180 grados."
  ],
  "triangle-sum": [
   "Ángulo interior",
   "el que forman dos lados dentro del triángulo; los tres suman 180 grados en el plano."
  ],
  "area-rearranging": [
   "Altura",
   "distancia perpendicular entre una base y la recta paralela que contiene el vértice o lado opuesto."
  ],
  "pythagoras": [
   "Hipotenusa",
   "lado opuesto al ángulo recto; su cuadrado es la suma de los cuadrados de los catetos."
  ],
  "circles": [
   "π",
   "razón constante entre la longitud de una circunferencia y su diámetro."
  ],
  "scaling": [
   "Semejanza",
   "conserva ángulos y multiplica todas las longitudes por un mismo factor."
  ],
  "transformations": [
   "Isometría",
   "transformación que conserva distancias, como giro, reflexión o traslación."
  ],
  "congruence": [
   "Congruencia",
   "coincidencia de forma y tamaño, aunque cambie la posición u orientación."
  ],
  "coordinates": [
   "Par ordenado (x, y)",
   "primero se sitúa la coordenada horizontal x y después la vertical y."
  ]
 },
 "forces": {
  "inertia": [
   "Inercia",
   "tendencia a conservar la velocidad mientras la fuerza neta sea cero."
  ],
  "f-ma": [
   "F = ma",
   "F es la fuerza neta en newtons, m la masa en kg y a la aceleración en m/s²."
  ],
  "action-reaction": [
   "Par de interacción",
   "dos fuerzas iguales y opuestas, una sobre cada cuerpo."
  ],
  "weight-normal": [
   "Normal",
   "fuerza de contacto perpendicular a la superficie; su magnitud depende de las demás fuerzas y la aceleración."
  ],
  "friction": [
   "Rozamiento estático",
   "fuerza tangencial que impide el deslizamiento relativo hasta un máximo."
  ],
  "inclines": [
   "Componente",
   "proyección de un vector sobre un eje, por ejemplo paralelo a una rampa."
  ],
  "springs": [
   "F = −kx",
   "x es el desplazamiento desde el equilibrio y k la rigidez en N/m; el signo indica restauración."
  ],
  "pulleys": [
   "Tensión",
   "fuerza transmitida a lo largo de una cuerda tensa."
  ],
  "equilibrium": [
   "Equilibrio estático",
   "exige fuerza neta y momento neto nulos."
  ]
 },
 "machines": {
  "levers": [
   "Brazo de palanca",
   "distancia perpendicular entre el eje y la línea de acción de la fuerza."
  ],
  "pulleys": [
   "Ventaja mecánica",
   "cociente entre fuerza útil de salida y fuerza de entrada."
  ],
  "ramps": [
   "Trabajo ideal",
   "fuerza paralela al movimiento por distancia; una máquina ideal intercambia fuerza por recorrido."
  ],
  "gears": [
   "Relación de transmisión",
   "relaciona los giros mediante los números de dientes de las ruedas."
  ],
  "efficiency": [
   "Rendimiento",
   "energía útil dividida entre energía suministrada; es un cociente sin unidad."
  ],
  "wheel-axle": [
   "Momento",
   "producto de fuerza y brazo perpendicular, medido en N·m."
  ],
  "compound": [
   "Etapas en serie",
   "la salida de una alimenta la siguiente; sus factores se multiplican."
  ]
 },
 "numbers": {
  "primes": [
   "Primo",
   "entero mayor que uno con exactamente dos divisores positivos."
  ],
  "sieve": [
   "Criba",
   "procedimiento que elimina múltiplos para conservar los primos."
  ],
  "divisibility": [
   "Divisor",
   "un entero divide a otro si el cociente es entero y no queda resto."
  ],
  "gcd": [
   "Máximo común divisor",
   "mayor entero positivo que divide a todas las cantidades dadas."
  ],
  "coins": [
   "Combinación no negativa",
   "suma de denominaciones usando cantidades enteras de monedas mayores o iguales a cero."
  ],
  "modular": [
   "Congruencia módulo m",
   "dos enteros difieren en un múltiplo de m."
  ],
  "fermat": [
   "Coprimos",
   "enteros cuyo máximo común divisor es uno."
  ],
  "checkdigits": [
   "Dígito de control",
   "valor calculado a partir del resto del código para detectar ciertos errores."
  ],
  "codes": [
   "Sustitución",
   "correspondencia que cambia símbolos del mensaje según una regla."
  ]
 },
 "logic": {
  "truth": [
   "Negación",
   "cambia verdadero por falso y falso por verdadero."
  ],
  "if-then": [
   "Implicación",
   "«si A, entonces B» solo falla cuando A es verdadera y B falsa."
  ],
  "knights-knaves": [
   "Hipótesis",
   "suposición provisional cuyas consecuencias se contrastan con todas las reglas."
  ],
  "sets": [
   "Intersección",
   "conjunto de elementos que pertenecen simultáneamente a ambos conjuntos."
  ],
  "fallacies": [
   "Falacia",
   "razonamiento que parece justificar una conclusión pero no la establece."
  ],
  "contradiction": [
   "Reducción al absurdo",
   "se supone lo contrario de la tesis y se deriva una contradicción."
  ],
  "induction": [
   "Inducción",
   "prueba con caso base y paso que transmite la propiedad al siguiente caso."
  ],
  "pigeonhole": [
   "Principio del palomar",
   "más objetos que cajas obligan a que alguna caja reciba al menos dos."
  ]
 },
 "coding": {
  "sequence": [
   "Secuencia",
   "instrucciones ejecutadas en el orden indicado."
  ],
  "bugs": [
   "Traza",
   "registro de estados que permite localizar el primer desacuerdo con lo previsto."
  ],
  "loops": [
   "Bucle",
   "repite un bloque durante cierto número de veces o mientras se cumpla una condición."
  ],
  "turtle": [
   "Giro exterior",
   "cambio de orientación al pasar de un lado al siguiente de un polígono."
  ],
  "conditions": [
   "Condición",
   "expresión que decide qué rama del programa se ejecuta."
  ],
  "mazes": [
   "Estado visitado",
   "situación ya explorada, útil para evitar ciclos inútiles."
  ],
  "variables": [
   "Asignación",
   "guarda un valor calculado en una variable."
  ],
  "counting": [
   "Contador",
   "variable que acumula cuántas veces ocurre un evento."
  ],
  "functions": [
   "Parámetro",
   "nombre local que recibe el argumento de una función."
  ]
 },
 "puzzles": {
  "backwards": [
   "Razonar hacia atrás",
   "reconstruir un estado anterior a partir del final y las operaciones permitidas."
  ],
  "invariants": [
   "Invariante",
   "propiedad que ningún movimiento permitido cambia."
  ],
  "patterns": [
   "Contraejemplo",
   "caso que refuta una afirmación universal."
  ],
  "pictures": [
   "Representación",
   "dibujo o tabla que conserva las restricciones relevantes del problema."
  ],
  "crossings": [
   "Estado legal",
   "situación intermedia que cumple todas las reglas, no solo el objetivo final."
  ],
  "weighing": [
   "Pesada ternaria",
   "una comparación en balanza tiene tres desenlaces posibles."
  ],
  "josephus": [
   "Recorrido circular",
   "después del último participante vuelve el primero que siga en juego."
  ]
 },
 "graphsread": {
  "axes": [
   "Escala del eje",
   "regla que traduce distancia en el dibujo a cambio de la magnitud representada."
  ],
  "area": [
   "Área visual",
   "superficie de un icono; si escalas su ancho y alto, ambos factores multiplican su tamaño aparente."
  ],
  "log": [
   "Eje logarítmico",
   "intervalos iguales representan factores multiplicativos iguales."
  ],
  "risk": [
   "Riesgo absoluto",
   "fracción de personas de la población de referencia en las que ocurre un evento."
  ],
  "scatter": [
   "Dispersión",
   "nube de pares de medidas; cada punto corresponde a un caso."
  ],
  "rates": [
   "Tasa",
   "recuento dividido por una medida de exposición, población o tiempo."
  ],
  "choosing": [
   "Serie temporal",
   "observaciones ordenadas por tiempo, con unidades y separación temporal identificables."
  ]
 },
 "functions": {
  "input-output": [
   "Función",
   "a cada entrada del dominio le corresponde una sola salida."
  ],
  "lines": [
   "Pendiente",
   "cambio vertical dividido entre cambio horizontal no nulo."
  ],
  "transformations": [
   "Traslación vertical",
   "sumar una constante a todas las salidas desplaza la gráfica arriba o abajo."
  ],
  "composition": [
   "Composición",
   "la salida de la función interior se convierte en entrada de la exterior."
  ],
  "piecewise": [
   "Función por tramos",
   "la regla depende del intervalo al que pertenece la entrada."
  ],
  "parabolas": [
   "Vértice",
   "punto donde una parábola de eje vertical cambia entre aumentar y disminuir."
  ],
  "exponential": [
   "Factor de crecimiento",
   "cociente entre cantidades en periodos sucesivos del mismo tamaño."
  ]
 },
 "optimization": {
  "feasible": [
   "Región factible",
   "conjunto que satisface a la vez todas las restricciones."
  ],
  "corners": [
   "Función objetivo",
   "asigna el valor que se quiere maximizar o minimizar a cada plan."
  ],
  "diet": [
   "Restricción nutricional",
   "cota inferior o superior de la suma de nutrientes aportados."
  ],
  "shadow": [
   "Precio sombra",
   "cambio marginal del valor óptimo al relajar una restricción dentro del rango aplicable."
  ],
  "simplex": [
   "Pivote",
   "cambio de base que lleva a otra solución básica durante el símplex."
  ],
  "knapsack": [
   "Problema de mochila",
   "elegir objetos dentro de una capacidad total para maximizar valor."
  ],
  "assignment": [
   "Asignación uno a uno",
   "cada recurso y cada tarea se emparejan una vez según las reglas."
  ]
 },
 "quadratics": {
  "factoring": [
   "Factorizar",
   "expresar un polinomio como producto de factores."
  ],
  "completing-square": [
   "Cuadrado completo",
   "expresión de la forma (x + h)² que permite leer un desplazamiento."
  ],
  "formula": [
   "Discriminante b² − 4ac",
   "para ax² + bx + c = 0 con a distinto de cero, su signo clasifica las raíces reales."
  ],
  "polynomials": [
   "Raíz de un polinomio",
   "entrada para la que la salida vale cero."
  ],
  "vieta": [
   "Fórmulas de Vieta",
   "para una cuadrática, la suma de raíces es −b/a y el producto c/a."
  ],
  "applications": [
   "Dominio del modelo",
   "valores que tienen sentido en la situación, aunque la ecuación admita otros."
  ],
  "differences": [
   "Segunda diferencia",
   "diferencia entre dos primeras diferencias consecutivas de valores igualmente espaciados."
  ]
 },
 "inequalities": {
  "squares": [
   "Cota inferior",
   "valor que la expresión nunca rebasa hacia abajo."
  ],
  "amgm": [
   "AM-GM",
   "para dos números no negativos, su media aritmética es al menos la raíz de su producto."
  ],
  "means": [
   "Media armónica",
   "inversa de la media de los inversos para datos positivos."
  ],
  "triangle": [
   "Desigualdad triangular",
   "la longitud de un lado es menor que la suma de los otros dos en un triángulo no degenerado."
  ],
  "cauchy": [
   "Cauchy–Schwarz",
   "el valor absoluto del producto escalar no supera el producto de las normas."
  ],
  "rearrange": [
   "Reordenamiento",
   "cambiar las parejas de dos listas manteniendo los valores individuales."
  ],
  "bernoulli": [
   "Desigualdad de Bernoulli",
   "compara una potencia de 1 + x con una expresión lineal bajo sus hipótesis."
  ]
 },
 "circles": {
  "inscribed": [
   "Ángulo inscrito",
   "su vértice está en la circunferencia y mide la mitad del arco interceptado, expresado angularmente."
  ],
  "thales": [
   "Diámetro",
   "cuerda que pasa por el centro; abarca una semicircunferencia."
  ],
  "cyclic": [
   "Cuadrilátero cíclico",
   "sus cuatro vértices pertenecen a una misma circunferencia."
  ],
  "tangents": [
   "Tangente",
   "recta perpendicular al radio en el punto de contacto."
  ],
  "arcs": [
   "Sector",
   "parte del disco limitada por dos radios y su arco."
  ],
  "power": [
   "Potencia de un punto",
   "relación entre productos de segmentos de secantes desde el mismo punto."
  ],
  "nine-point": [
   "Pie de una altura",
   "punto donde la perpendicular desde un vértice corta la recta del lado opuesto."
  ]
 },
 "constructions": {
  "tools": [
   "Construcción clásica",
   "secuencia exacta de rectas, circunferencias e intersecciones usando regla sin marcas y compás."
  ],
  "bisect": [
   "Mediatriz",
   "perpendicular a un segmento por su punto medio."
  ],
  "perp": [
   "Perpendiculares",
   "rectas que se cortan formando un ángulo de 90 grados."
  ],
  "tangent": [
   "Punto de tangencia",
   "único punto común de una recta tangente y la circunferencia."
  ],
  "hexagon": [
   "Ángulo central",
   "tiene vértice en el centro y divide la vuelta en sectores."
  ],
  "squares": [
   "Bisecar",
   "dividir un segmento o ángulo en dos partes iguales."
  ],
  "gauss": [
   "Polígono regular construible",
   "todos sus vértices pueden obtenerse exactamente por las operaciones clásicas."
  ],
  "numbers": [
   "Longitud construible",
   "puede obtenerse exactamente a partir de la unidad con regla y compás."
  ],
  "impossible": [
   "Trisección",
   "dividir un ángulo en tres ángulos iguales."
  ]
 },
 "origami": {
  "doubling": [
   "Pliegue por la mitad",
   "cada capa se superpone con otra; el número ideal de capas se duplica."
  ],
  "flat": [
   "Pliegue plano",
   "patrón que puede cerrarse hasta dejar las caras en un mismo plano por capas."
  ],
  "triangle-fold": [
   "Equilátero",
   "triángulo con tres lados iguales y tres ángulos de 60 grados."
  ],
  "haga": [
   "Teorema de Haga",
   "relaciona longitudes obtenidas al llevar una esquina del cuadrado a su borde opuesto."
  ],
  "trisect": [
   "Incidencia",
   "condición geométrica como hacer que un punto quede sobre una recta."
  ],
  "engineering": [
   "Patrón de Miura",
   "teselado plegable de paralelogramos con movimientos coordinados."
  ],
  "parabola-fold": [
   "Envolvente",
   "curva a la que una familia de rectas resulta tangente."
  ]
 },
 "perspective": {
  "pinhole": [
   "Cámara estenopeica",
   "forma una imagen por los rayos que pasan por una abertura pequeña."
  ],
  "vanishing": [
   "Punto de fuga",
   "imagen proyectiva de una dirección de rectas paralelas."
  ],
  "crossratio": [
   "Razón doble",
   "cociente de razones de distancias dirigidas entre cuatro puntos alineados, conservado por transformaciones proyectivas."
  ],
  "infinity": [
   "Punto en el infinito",
   "representa en geometría proyectiva una dirección común."
  ],
  "shadows": [
   "Triángulos semejantes",
   "tienen los mismos ángulos y sus lados correspondientes son proporcionales."
  ],
  "anamorphosis": [
   "Anamorfosis",
   "dibujo deformado que se reconstruye desde un punto de vista o mediante un sistema óptico concreto."
  ],
  "stereo": [
   "Disparidad",
   "diferencia de posición aparente entre las imágenes de los dos ojos o cámaras."
  ]
 },
 "conics": {
  "slicing": [
   "Sección cónica",
   "curva que resulta de cortar un cono con un plano."
  ],
  "ellipse": [
   "Focos de una elipse",
   "puntos para los que la suma de distancias desde la curva es constante."
  ],
  "parabola": [
   "Directriz",
   "recta fija usada con el foco para definir una cónica por distancias."
  ],
  "eccentricity": [
   "Excentricidad",
   "razón de distancia al foco a distancia a la directriz en la definición foco-directriz."
  ],
  "hyperbola": [
   "Asíntota",
   "recta a la que una rama de la hipérbola se acerca al alejarse."
  ],
  "recognise": [
   "Forma canónica",
   "ecuación en ejes y origen que facilitan identificar la curva."
  ],
  "tilted": [
   "Rotación de ejes",
   "cambio de coordenadas que conserva distancias y puede eliminar el término mixto."
  ]
 },
 "energy": {
  "work": [
   "Trabajo",
   "energía transferida por una fuerza a través de un desplazamiento; se mide en julios."
  ],
  "kinetic": [
   "Energía cinética",
   "un medio de la masa por la rapidez al cuadrado."
  ],
  "potential": [
   "Energía potencial gravitatoria",
   "cerca de la superficie su cambio es masa por gravedad por cambio de altura."
  ],
  "conservation": [
   "Energía mecánica",
   "suma de cinética y potencial del modelo."
  ],
  "friction-heat": [
   "Energía interna",
   "energía microscópica que puede aumentar por disipación."
  ],
  "power": [
   "Potencia media",
   "energía transferida dividida entre el tiempo; un vatio es un julio por segundo."
  ],
  "elastic": [
   "Rigidez k",
   "constante que relaciona fuerza y deformación elástica; la energía del muelle ideal es kx²/2."
  ],
  "body": [
   "Rendimiento metabólico mecánico",
   "trabajo útil comparado con la energía metabólica consumida."
  ]
 },
 "materials": {
  "stress": [
   "Esfuerzo normal medio",
   "fuerza perpendicular dividida por área, medido en pascales."
  ],
  "breaking": [
   "Resistencia última",
   "esfuerzo máximo alcanzado por el material en un ensayo apropiado."
  ],
  "beams": [
   "Flexión",
   "deformación por curvatura que estira unas fibras y comprime otras."
  ],
  "buckling": [
   "Pandeo",
   "pérdida de estabilidad lateral de un elemento comprimido."
  ],
  "arches": [
   "Empuje del arco",
   "reacción que transmite a sus apoyos, incluida una componente horizontal."
  ],
  "cracks": [
   "Concentración de tensiones",
   "aumento local del esfuerzo cerca de una discontinuidad."
  ],
  "trusses": [
   "Cercha",
   "estructura triangulada cuyo modelo ideal usa barras que transmiten esfuerzo axial."
  ]
 },
 "sports": {
  "throwing": [
   "Alcance",
   "distancia horizontal desde lanzamiento hasta llegada según las condiciones dadas."
  ],
  "spin": [
   "Efecto Magnus",
   "fuerza transversal asociada al giro de un cuerpo en un fluido."
  ],
  "bounce": [
   "Restitución",
   "compara velocidades relativas de separación y aproximación a lo largo de la normal del choque."
  ],
  "sprint": [
   "Rapidez media",
   "distancia total dividida por duración."
  ],
  "highjump": [
   "Centro de masas",
   "posición media ponderada por las masas de las partes del cuerpo."
  ],
  "impacts": [
   "Impulso",
   "integral de la fuerza en el tiempo, igual al cambio de cantidad de movimiento."
  ],
  "cycling": [
   "Arrastre",
   "fuerza aerodinámica opuesta al movimiento relativo respecto al aire."
  ]
 },
 "bodyphysics": {
  "metabolism": [
   "Metabolismo",
   "conjunto de procesos químicos que transforman energía y materia en el organismo."
  ],
  "heart": [
   "Gasto cardíaco",
   "volumen de sangre por unidad de tiempo; frecuencia por volumen sistólico."
  ],
  "flow": [
   "Caudal",
   "volumen que atraviesa una sección por tiempo."
  ],
  "nerves": [
   "Latencia",
   "tiempo entre estímulo y respuesta, que puede incluir conducción y procesamiento."
  ],
  "scaling": [
   "Relación superficie/volumen",
   "área externa dividida entre volumen, importante para el intercambio térmico."
  ],
  "levers": [
   "Momento muscular",
   "fuerza del músculo por su brazo perpendicular respecto a la articulación."
  ],
  "walking": [
   "Periodo de paso",
   "tiempo característico de repetición del movimiento al caminar."
  ],
  "eye": [
   "Acomodación",
   "cambio de potencia óptica del ojo para enfocar a distintas distancias."
  ]
 },
 "trig": {
  "soh-cah-toa": [
   "Seno de un ángulo agudo",
   "cateto opuesto dividido por hipotenusa en el triángulo rectángulo."
  ],
  "special-angles": [
   "Ángulo notable",
   "ángulo cuyas razones trigonométricas se obtienen exactamente con construcciones sencillas."
  ],
  "unit-circle": [
   "Círculo unidad",
   "radio uno; la coordenada horizontal es coseno y la vertical seno."
  ],
  "radians": [
   "Radián",
   "ángulo central cuyo arco mide lo mismo que el radio."
  ],
  "sine-waves": [
   "Periodo",
   "separación horizontal entre dos repeticiones completas de la señal."
  ],
  "law-of-cosines": [
   "Ley de cosenos",
   "relaciona dos lados y su ángulo comprendido con el cuadrado del lado opuesto."
  ],
  "law-of-sines": [
   "Ley de senos",
   "los cocientes entre cada lado y el seno de su ángulo opuesto son iguales."
  ],
  "area-sine": [
   "Área triangular",
   "media base por altura; con dos lados se usa la mitad de su producto por el seno comprendido."
  ],
  "heights": [
   "Ángulo de elevación",
   "medido desde la horizontal del observador hacia arriba."
  ],
  "bearings": [
   "Rumbo",
   "dirección angular respecto al norte, en la convención aquí medida en sentido horario."
  ]
 },
 "trigid": {
  "pythagorean": [
   "Identidad pitagórica",
   "seno al cuadrado más coseno al cuadrado del mismo ángulo vale uno."
  ],
  "addition": [
   "Fórmula de suma",
   "expresa la razón trigonométrica de dos ángulos sumados mediante las razones de cada ángulo."
  ],
  "double": [
   "Ángulo doble",
   "argumento que equivale a sumar un mismo ángulo consigo mismo."
  ],
  "tangent": [
   "Tangente",
   "seno dividido por coseno cuando este no es cero."
  ],
  "combining": [
   "Fase",
   "desplazamiento angular que sitúa una oscilación dentro de su ciclo."
  ],
  "products": [
   "Producto a suma",
   "transformación que separa frecuencias de suma y diferencia."
  ],
  "proofs": [
   "Dominio común",
   "valores donde ambos miembros de una identidad están definidos."
  ],
  "equations": [
   "Solución general",
   "todas las familias periódicas de ángulos que satisfacen la igualdad."
  ]
 },
 "polar": {
  "parametric": [
   "Parámetro",
   "variable que determina simultáneamente posición horizontal y vertical."
  ],
  "lissajous": [
   "Figura de Lissajous",
   "trayectoria construida con dos oscilaciones perpendiculares."
  ],
  "spirograph": [
   "Ruleta",
   "trayectoria de un punto ligado a una curva que rueda sobre otra."
  ],
  "coords": [
   "Coordenadas polares",
   "radio dirigido y ángulo respecto a un eje de referencia."
  ],
  "polargraphs": [
   "Radio negativo",
   "localiza el punto en dirección opuesta a la indicada por el ángulo."
  ],
  "roses": [
   "Pétalo polar",
   "tramo que sale del origen y regresa a él en una curva de rosa."
  ],
  "spirals": [
   "Paso radial",
   "distancia entre vueltas consecutivas medida sobre la misma dirección."
  ],
  "patterns": [
   "Simetría polar",
   "transformación de ángulo y radio que conserva el conjunto de puntos."
  ]
 },
 "maps": {
  "eratosthenes": [
   "Ángulo central terrestre",
   "fracción de vuelta correspondiente al arco entre dos posiciones sobre un círculo máximo."
  ],
  "latlon": [
   "Latitud",
   "distancia angular al ecuador; longitud: desplazamiento angular respecto al meridiano de referencia."
  ],
  "greatcircles": [
   "Círculo máximo",
   "intersección de la esfera con un plano que pasa por su centro."
  ],
  "routes": [
   "Loxodromia",
   "ruta que mantiene rumbo constante respecto a los meridianos."
  ],
  "triangles": [
   "Exceso esférico",
   "cantidad en que la suma de los ángulos de un triángulo esférico supera 180 grados."
  ],
  "mercator": [
   "Proyección conforme",
   "conserva ángulos locales bajo sus condiciones regulares."
  ],
  "projections": [
   "Proyección equivalente",
   "representa áreas en proporción constante a las reales."
  ]
 },
 "navigation": {
  "latitude": [
   "Altura celeste",
   "ángulo entre el horizonte y el astro."
  ],
  "longitude": [
   "Tiempo solar local",
   "referencia horaria vinculada al paso del Sol por el meridiano del lugar."
  ],
  "reckoning": [
   "Navegación por estima",
   "actualizar posición usando rumbo, rapidez y tiempo desde una posición conocida."
  ],
  "fixes": [
   "Línea de posición",
   "conjunto de lugares compatibles con una observación."
  ],
  "inertial": [
   "Deriva inercial",
   "error acumulado al integrar mediciones de aceleración o rotación."
  ],
  "gps": [
   "Pseudodistancia",
   "distancia inferida del tiempo de señal que incluye desfase de relojes y otros errores."
  ],
  "twelfths": [
   "Rango de marea",
   "diferencia vertical entre pleamar y bajamar."
  ]
 },
 "probability": {
  "counting": [
   "Espacio muestral",
   "conjunto de resultados posibles, que no siempre son equiprobables."
  ],
  "large-numbers": [
   "Frecuencia relativa",
   "número de apariciones dividido entre número de ensayos."
  ],
  "and-or-not": [
   "Unión",
   "suceso en que ocurre al menos uno de los sucesos considerados."
  ],
  "trees": [
   "Probabilidad condicional",
   "probabilidad calculada entre los casos que cumplen la condición dada."
  ],
  "expected-value": [
   "Esperanza",
   "suma de cada valor multiplicado por su probabilidad en el caso discreto."
  ],
  "monty-hall": [
   "Protocolo del presentador",
   "regla que decide qué puerta abre tras tu elección."
  ],
  "bayes": [
   "Tasa base",
   "frecuencia previa de la condición antes de observar la prueba."
  ],
  "birthday": [
   "Complemento",
   "suceso de que no ocurra aquello cuya probabilidad se busca."
  ],
  "streaks": [
   "Racha",
   "secuencia de resultados consecutivos con una propiedad común."
  ]
 },
 "geoprob": {
  "montecarlo": [
   "Muestreo uniforme",
   "regiones de igual área tienen igual probabilidad."
  ],
  "buffon": [
   "Orientación aleatoria",
   "ángulo de la aguja distribuido según el mecanismo especificado."
  ],
  "stick": [
   "Desigualdad triangular",
   "cada pieza debe ser menor que la suma de las otras dos."
  ],
  "bertrand": [
   "Mecanismo aleatorio",
   "procedimiento concreto que define qué resultados y probabilidades se comparan."
  ],
  "meeting": [
   "Región favorable",
   "puntos del diagrama de llegadas que permiten encontrarse."
  ],
  "waiting": [
   "Sesgo por longitud",
   "intervalos más largos son más fáciles de interceptar en un instante aleatorio."
  ],
  "acute": [
   "Triángulo acutángulo",
   "sus tres ángulos son menores de 90 grados."
  ]
 },
 "decisions": {
  "ev": [
   "Ganancia neta",
   "premio recibido menos coste pagado."
  ],
  "petersburg": [
   "Esperanza infinita",
   "las contribuciones de los posibles pagos no suman una cantidad finita."
  ],
  "utility": [
   "Utilidad",
   "valor subjetivo asignado a cada resultado según preferencias."
  ],
  "kelly": [
   "Crecimiento logarítmico",
   "criterio que compara efectos multiplicativos repetidos sobre el capital."
  ],
  "stopping": [
   "Regla de parada",
   "decide con la información disponible si aceptar o seguir."
  ],
  "information": [
   "Valor de la información",
   "mejora esperada de la decisión que permite la observación."
  ],
  "bandits": [
   "Exploración",
   "elegir para aprender sobre recompensas inciertas."
  ]
 },
 "games": {
  "dilemma": [
   "Estrategia dominante",
   "conviene al jugador frente a cada elección rival."
  ],
  "nash": [
   "Mejor respuesta",
   "acción que maximiza el pago dada la elección ajena."
  ],
  "mixed": [
   "Estrategia mixta",
   "asigna probabilidades a varias acciones."
  ],
  "repeated": [
   "Juego repetido",
   "los participantes vuelven a interactuar y pueden condicionar decisiones a lo ocurrido."
  ],
  "sequential": [
   "Inducción hacia atrás",
   "resolver desde los últimos nodos hasta el primero."
  ],
  "auctions": [
   "Maldición del ganador",
   "ganar una subasta de valor común puede indicar una estimación excesivamente optimista."
  ],
  "hawkdove": [
   "Pago dependiente de la frecuencia",
   "el valor de una estrategia cambia con la proporción de rivales que usa cada alternativa."
  ]
 },
 "matching": {
  "stable": [
   "Par bloqueante",
   "dos participantes que se preferirían mutuamente a sus asignaciones presentes."
  ],
  "galeshapley": [
   "Propuesta diferida",
   "una aceptación se mantiene provisional mientras llegan nuevas ofertas."
  ],
  "vickrey": [
   "Segundo precio",
   "el ganador paga la segunda oferta según las reglas del modelo."
  ],
  "cake": [
   "División sin envidia",
   "nadie prefiere la porción ajena a la propia."
  ],
  "rent": [
   "Valoración neta",
   "valor que alguien asigna a una habitación menos su precio."
  ],
  "kidneys": [
   "Compatibilidad dirigida",
   "una donación compatible en un sentido no implica la compatibilidad inversa."
  ],
  "assignment": [
   "Coste total",
   "suma de costes de los pares elegidos bajo las restricciones de asignación."
  ]
 },
 "voting": {
  "methods": [
   "Pluralidad",
   "gana la opción con más votos aunque no alcance la mitad."
  ],
  "paradoxes": [
   "Ciclo de Condorcet",
   "victorias por pares forman un circuito sin ganador absoluto."
  ],
  "irv": [
   "Voto alternativo",
   "transfiere papeletas según preferencias al eliminar candidaturas."
  ],
  "gerrymander": [
   "Distrito",
   "circunscripción que asigna representación a sus votantes."
  ],
  "apportionment": [
   "Cuota proporcional",
   "parte ideal de escaños antes de imponer valores enteros."
  ],
  "power": [
   "Votante decisivo",
   "cambiar su voto cambia el resultado en una coalición concreta."
  ],
  "jury": [
   "Independencia de juicios",
   "conocer un error no determina los de los demás bajo el modelo."
  ]
 },
 "epidemics": {
  "r-number": [
   "Número reproductivo",
   "promedio de casos secundarios asociados a un caso en condiciones determinadas."
  ],
  "threshold": [
   "Umbral epidémico",
   "separa crecimiento y descenso esperados en un modelo dado."
  ],
  "sir": [
   "S, I y R",
   "susceptibles, infecciosos y retirados de la transmisión en el modelo básico."
  ],
  "flatten": [
   "Pico",
   "mayor número simultáneo o mayor incidencia por periodo, según el eje representado."
  ],
  "endemic": [
   "Endemia",
   "persistencia habitual de una infección en una población o región."
  ],
  "chance": [
   "Extinción estocástica",
   "final de una cadena por variabilidad aleatoria."
  ],
  "base-rates": [
   "Denominador",
   "población de referencia necesaria para interpretar una tasa de hospitalización."
  ]
 },
 "waves": {
  "shm": [
   "Oscilación armónica",
   "aceleración proporcional al desplazamiento y dirigida hacia el equilibrio."
  ],
  "pendulum": [
   "Longitud del péndulo",
   "distancia desde el punto de suspensión al centro de la masa idealizada."
  ],
  "traveling-waves": [
   "v = fλ",
   "v es rapidez de propagación, f frecuencia por segundo y λ longitud de onda."
  ],
  "interference": [
   "Superposición",
   "suma de desplazamientos de ondas en un medio lineal."
  ],
  "standing-waves": [
   "Antinodo",
   "posición de amplitud máxima en una onda estacionaria."
  ],
  "doppler": [
   "Frecuencia recibida",
   "número de crestas que alcanzan al observador por segundo."
  ],
  "damping": [
   "Amortiguamiento",
   "pérdida de energía mecánica que reduce la oscilación libre."
  ],
  "reflection": [
   "Impedancia de onda",
   "relación entre las variables de la onda que ayuda a predecir transmisión y reflexión."
  ],
  "coupled": [
   "Modo normal",
   "patrón colectivo que oscila con una frecuencia propia."
  ]
 },
 "oceanwaves": {
  "orbits": [
   "Órbita de partícula",
   "movimiento local del agua durante el paso de la perturbación."
  ],
  "speed": [
   "Agua somera",
   "profundidad pequeña frente a la longitud de onda."
  ],
  "shoaling": [
   "Asomeramiento",
   "cambio de una ola al entrar en aguas menos profundas."
  ],
  "refraction": [
   "Refracción",
   "cambio de dirección asociado al cambio de rapidez de propagación."
  ],
  "swell": [
   "Velocidad de grupo",
   "rapidez de avance de una envolvente de ondas cercanas."
  ],
  "power": [
   "Flujo de energía",
   "energía que atraviesa una sección por tiempo."
  ],
  "seiches": [
   "Seiche",
   "oscilación estacionaria del agua de una cuenca."
  ]
 },
 "sound": {
  "pressure-waves": [
   "Compresión",
   "región donde aumenta la presión respecto al equilibrio."
  ],
  "speed-of-sound": [
   "Eco",
   "reflexión distinguible del sonido original tras un recorrido de ida y vuelta."
  ],
  "decibels": [
   "Decibelio",
   "unidad logarítmica; para intensidades el nivel usa diez veces el logaritmo decimal de su razón."
  ],
  "doppler": [
   "Movimiento radial",
   "componente de acercamiento o alejamiento a lo largo de la línea de visión."
  ],
  "pipes": [
   "Fundamental",
   "modo de menor frecuencia permitido por las condiciones del tubo."
  ],
  "harmony": [
   "Octava",
   "intervalo entre frecuencias en razón dos a uno."
  ],
  "rooms": [
   "Reverberación",
   "persistencia del sonido por reflexiones sucesivas."
  ],
  "ears": [
   "Diferencia interaural",
   "diferencia de tiempo o nivel recibida por ambos oídos."
  ]
 },
 "resonance": {
  "natural": [
   "Frecuencia natural",
   "frecuencia de oscilación libre de un sistema."
  ],
  "driven": [
   "Excitación",
   "fuerza o señal externa que impulsa al oscilador."
  ],
  "bridges": [
   "Resonancia estructural",
   "respuesta elevada cuando la excitación se aproxima a una frecuencia propia."
  ],
  "tuning": [
   "Sintonía",
   "ajuste de la frecuencia de respuesta máxima para seleccionar una señal."
  ],
  "tmd": [
   "Amortiguador de masa sintonizada",
   "oscilador auxiliar ajustado para reducir vibración de una estructura."
  ],
  "atoms": [
   "Transición",
   "cambio entre estados de energía permitidos."
  ],
  "coupled": [
   "Batido",
   "variación de amplitud por superposición de frecuencias próximas."
  ]
 },
 "earthquakes": {
  "waves": [
   "Onda P",
   "onda sísmica de compresión; la onda S deforma transversalmente el material."
  ],
  "locating": [
   "Epicentro",
   "punto de la superficie sobre el foco sísmico."
  ],
  "magnitude": [
   "Magnitud",
   "medida logarítmica del tamaño del sismo; no equivale a intensidad local del daño."
  ],
  "interior": [
   "Zona de sombra",
   "región con ausencia o debilidad de determinadas llegadas sísmicas."
  ],
  "rebound": [
   "Rebote elástico",
   "relajación brusca de deformación acumulada en una falla."
  ],
  "buildings": [
   "Periodo propio",
   "tiempo de un ciclo natural de vibración de la estructura."
  ],
  "recurrence": [
   "Intervalo de recurrencia",
   "separación temporal entre eventos definidos por un criterio comparable."
  ]
 },
 "counting": {
  "multiply": [
   "Principio multiplicativo",
   "para elecciones sucesivas cuenta las continuaciones posibles de cada etapa."
  ],
  "permutations": [
   "Permutación",
   "ordenación de objetos distinguibles."
  ],
  "combinations": [
   "Combinación",
   "selección en que no importa el orden."
  ],
  "pascal": [
   "Coeficiente binomial",
   "número de formas de elegir k elementos de n sin repetición ni orden."
  ],
  "stars-bars": [
   "Barras",
   "separadores que asignan fichas idénticas a cajas ordenadas."
  ],
  "inclusion": [
   "Inclusión-exclusión",
   "corrige solapamientos al contar una unión."
  ],
  "pigeonhole": [
   "Casilla",
   "categoría a la que se asigna cada objeto del argumento de conteo."
  ]
 },
 "binary": {
  "counting": [
   "Bit posicional",
   "su contribución es cero o una potencia de dos según su lugar."
  ],
  "bytes": [
   "Byte",
   "grupo de ocho bits."
  ],
  "hex": [
   "Hexadecimal",
   "base dieciséis que usa dígitos de cero a nueve y letras A a F."
  ],
  "information": [
   "Bit de información",
   "unidad correspondiente a distinguir dos alternativas equiprobables."
  ],
  "error-correction": [
   "Distancia de Hamming",
   "número de posiciones en que difieren dos cadenas de igual longitud."
  ],
  "negative": [
   "Complemento a dos",
   "representación con signo para una anchura fija de bits."
  ],
  "compression": [
   "Compresión sin pérdida",
   "permite reconstruir exactamente el mensaje original."
  ]
 },
 "digital": {
  "gates": [
   "Tabla de verdad",
   "lista todas las combinaciones de entrada y sus salidas."
  ],
  "nand": [
   "NAND",
   "negación de AND; solo da cero cuando todas sus entradas valen uno."
  ],
  "adders": [
   "Acarreo",
   "unidad que se transfiere a la posición binaria siguiente."
  ],
  "memory": [
   "Estado",
   "información almacenada que puede influir en la próxima salida."
  ],
  "design": [
   "Especificación",
   "comportamiento que el circuito debe cumplir para cada caso."
  ],
  "select": [
   "Multiplexor",
   "circuito que selecciona una entrada mediante señales de control."
  ],
  "seven-segment": [
   "Segmento",
   "una de las barras luminosas que se combinan para mostrar cifras."
  ]
 },
 "algorithms": {
  "searching": [
   "Búsqueda binaria",
   "descarta la mitad de un intervalo ordenado tras una comparación central."
  ],
  "sorting": [
   "Ordenación estable",
   "conserva el orden previo entre claves iguales."
  ],
  "big-o": [
   "Complejidad asintótica",
   "crecimiento del coste con el tamaño de entrada."
  ],
  "hard-problems": [
   "Certificado",
   "información candidata cuya validez puede comprobarse para una instancia."
  ],
  "paths": [
   "Peso de arista",
   "coste de atravesarla, sumado para valorar un camino."
  ],
  "dp": [
   "Subproblema",
   "parte del problema cuya solución se combina con otras."
  ],
  "hashing": [
   "Función hash",
   "asigna una clave a un valor usado para organizar búsquedas."
  ]
 },
 "crypto": {
  "frequency": [
   "Frecuencia de símbolo",
   "proporción de posiciones ocupadas por ese símbolo."
  ],
  "vigenere": [
   "Periodo de clave",
   "número de posiciones antes de que se repita la pauta de desplazamientos."
  ],
  "otp": [
   "Clave de un solo uso",
   "material secreto independiente utilizado una sola vez."
  ],
  "diffiehellman": [
   "Acuerdo de clave",
   "protocolo para establecer un secreto compartido."
  ],
  "hashes": [
   "Resumen criptográfico",
   "salida de longitud fijada que representa un mensaje para comprobar integridad, entre otros usos."
  ],
  "rsa": [
   "Clave pública",
   "parte que puede distribuirse en un sistema asimétrico."
  ],
  "signatures": [
   "Firma digital",
   "valor verificable que vincula los datos firmados con una clave."
  ]
 },
 "nim": {
  "positions": [
   "Posición perdedora",
   "con juego óptimo, quien tiene el turno no puede forzar victoria."
  ],
  "nim": [
   "Suma Nim",
   "combinación bit a bit sin acarreo de los tamaños de los montones."
  ],
  "stealing": [
   "Robo de estrategia",
   "argumento lógico que usa una hipotética estrategia rival para llegar a contradicción."
  ],
  "grundy": [
   "Mex",
   "mínimo entero no negativo que no aparece en un conjunto."
  ],
  "minimax": [
   "Minimax",
   "alterna maximización y minimización según a quién corresponde mover."
  ],
  "wythoff": [
   "Jugada diagonal",
   "reducción simultánea e igual de dos montones en Wythoff."
  ],
  "fibonacci-nim": [
   "Límite de retirada",
   "máximo legal que se actualiza según la jugada anterior."
  ]
 },
 "automata": {
  "elementary": [
   "Vecindad",
   "conjunto de celdas que consulta la regla local."
  ],
  "rule30": [
   "Regla 30",
   "regla binaria determinista definida por las ocho vecindades de tres celdas."
  ],
  "life": [
   "Generación",
   "actualización simultánea de todas las celdas desde el estado previo."
  ],
  "traffic": [
   "Congestión",
   "patrón colectivo de densidad y velocidades en el tráfico."
  ],
  "ant": [
   "Configuración",
   "incluye tablero, posición y orientación del agente."
  ],
  "sandpile": [
   "Avalancha",
   "cadena de redistribuciones provocada por una perturbación inicial."
  ],
  "schelling": [
   "Umbral de tolerancia",
   "condición local que decide si un agente permanece o busca otra posición."
  ]
 },
 "electrostatics": {
  "charge": [
   "Carga eléctrica",
   "magnitud con signo que se conserva en un sistema aislado."
  ],
  "coulomb": [
   "Ley de Coulomb",
   "la magnitud de la fuerza entre cargas puntuales es proporcional al producto de magnitudes e inversa al cuadrado de la distancia."
  ],
  "fields": [
   "Campo E",
   "fuerza eléctrica por unidad de carga positiva de prueba; se mide en N/C."
  ],
  "voltage": [
   "Potencial",
   "energía potencial eléctrica por unidad de carga, medida en voltios."
  ],
  "superposition": [
   "Superposición",
   "el campo total es la suma vectorial de campos individuales."
  ],
  "millikan": [
   "Carga elemental",
   "magnitud de la carga del protón, igual en magnitud a la del electrón."
  ],
  "points": [
   "Conductor en equilibrio",
   "sus cargas libres se han redistribuido sin corriente neta interna sostenida."
  ]
 },
 "electricity": {
  "current": [
   "I = ΔQ/Δt",
   "I es intensidad media, ΔQ carga transferida en culombios y Δt duración en segundos."
  ],
  "ohms-law": [
   "V = IR",
   "V es diferencia de potencial en voltios, I corriente en amperios y R resistencia en ohmios."
  ],
  "series": [
   "Serie",
   "componentes atravesados por una misma corriente sin ramificación intermedia."
  ],
  "parallel": [
   "Paralelo",
   "ramas conectadas entre el mismo par de nodos."
  ],
  "electric-power": [
   "P = VI",
   "P es potencia en vatios; multiplica voltios por amperios con la convención de signos elegida."
  ],
  "battery": [
   "Resistencia interna",
   "caída de tensión modelada dentro de una fuente real al circular corriente."
  ],
  "kirchhoff": [
   "Nodo",
   "conjunto de puntos conectados idealmente a un mismo potencial."
  ]
 },
 "rc": {
  "charging": [
   "τ = RC",
   "tau es la constante de tiempo en segundos; R se mide en ohmios y C en faradios."
  ],
  "discharging": [
   "Descarga exponencial",
   "en intervalos iguales se conserva la misma fracción de la tensión."
  ],
  "filters": [
   "Frecuencia de corte",
   "referencia que separa regiones de respuesta diferente en un filtro."
  ],
  "uses": [
   "Capacitancia",
   "carga almacenada por unidad de diferencia de potencial."
  ],
  "energy": [
   "Energía del condensador",
   "un medio de la capacitancia por la tensión al cuadrado."
  ],
  "build": [
   "Dieléctrico",
   "material aislante entre conductores que afecta la capacitancia."
  ],
  "timer": [
   "Umbral",
   "tensión de referencia cuyo cruce provoca un cambio de estado."
  ]
 },
 "control": {
  "loops": [
   "Lazo cerrado",
   "utiliza la salida medida para corregir la acción de control."
  ],
  "onoff": [
   "Histéresis",
   "el cambio de estado usa umbrales distintos al subir y al bajar."
  ],
  "proportional": [
   "Error",
   "referencia deseada menos salida medida según la convención del controlador."
  ],
  "gain": [
   "Ganancia",
   "factor que relaciona un cambio de señal con el cambio de respuesta."
  ],
  "integral": [
   "Acción integral",
   "usa la acumulación temporal del error."
  ],
  "derivative": [
   "Acción derivativa",
   "responde a la rapidez de cambio del error o de la medida según implementación."
  ],
  "balance": [
   "Sobreimpulso",
   "la salida supera transitoriamente el objetivo."
  ],
  "nature": [
   "Realimentación negativa",
   "la respuesta tiende a reducir la desviación que la originó."
  ]
 },
 "statistics": {
  "averages": [
   "Mediana",
   "valor central de los datos ordenados, o media de los dos centrales en el convenio usual para cantidad par."
  ],
  "spread": [
   "Desviación estándar",
   "mide dispersión a partir de las diferencias cuadráticas respecto a la media."
  ],
  "normal": [
   "Distribución normal",
   "familia continua determinada por media y desviación estándar."
  ],
  "sampling": [
   "Muestra",
   "subconjunto observado de la población objetivo."
  ],
  "correlation": [
   "Correlación lineal",
   "asociación lineal normalizada entre dos variables."
  ],
  "simpson": [
   "Confusión por agrupación",
   "mezclar grupos de composición distinta puede invertir una comparación."
  ],
  "zscores": [
   "z = (x − μ)/σ",
   "x es la observación, μ la media y σ la desviación estándar positiva."
  ],
  "bias": [
   "Sesgo de selección",
   "el procedimiento de inclusión favorece ciertos casos respecto a la población objetivo."
  ]
 },
 "powerlaws": {
  "benford": [
   "Ley de Benford",
   "patrón logarítmico de primeras cifras en ciertos conjuntos de datos."
  ],
  "zipf": [
   "Rango",
   "posición tras ordenar los elementos por frecuencia."
  ],
  "loglog": [
   "Exponente",
   "en una potencia indica cómo escala la salida ante un factor de cambio de la entrada."
  ],
  "tails": [
   "Cola",
   "región de una distribución correspondiente a valores extremos."
  ],
  "averages": [
   "Valor típico",
   "resumen que debe elegirse atendiendo a asimetría y variabilidad."
  ],
  "richer": [
   "Acoplamiento preferencial",
   "la probabilidad de adquirir conexiones aumenta con las ya existentes."
  ],
  "omori": [
   "Ley de Omori",
   "describe el descenso temporal de la tasa de réplicas tras un sismo."
  ]
 },
 "vectors": {
  "arrows": [
   "Vector",
   "magnitud con dirección y sentido representable por componentes."
  ],
  "adding": [
   "Resultante",
   "vector suma de los desplazamientos o fuerzas considerados."
  ],
  "dot-product": [
   "Producto escalar",
   "suma de productos de componentes correspondientes; produce un número."
  ],
  "matrices": [
   "Transformación lineal",
   "respeta sumas y multiplicación de vectores por escalares."
  ],
  "cross": [
   "Producto vectorial",
   "en tres dimensiones da un vector perpendicular con orientación dependiente del orden."
  ],
  "lines": [
   "Vector director",
   "fija la dirección de una recta paramétrica."
  ],
  "combinations": [
   "Combinación lineal",
   "suma de vectores multiplicados por coeficientes escalares."
  ]
 },
 "graphics": {
  "pixels": [
   "Píxel",
   "elemento discreto de una imagen digital."
  ],
  "colour": [
   "RGB",
   "modelo aditivo con canales rojo, verde y azul."
  ],
  "lerp": [
   "Interpolación lineal",
   "mezcla (1 − t)A + tB; t entre cero y uno recorre el segmento de A a B."
  ],
  "bezier": [
   "Punto de control",
   "parámetro geométrico que guía la forma de una curva."
  ],
  "splines": [
   "Spline",
   "curva construida uniendo tramos con condiciones de continuidad."
  ],
  "transforms": [
   "Transformación afín",
   "combina una transformación lineal y una traslación."
  ],
  "projection": [
   "Proyección",
   "correspondencia que lleva puntos tridimensionales a una imagen bidimensional."
  ],
  "shading": [
   "Normal superficial",
   "dirección perpendicular a una superficie, utilizada en la iluminación."
  ]
 },
 "circular": {
  "uniform": [
   "Aceleración centrípeta",
   "cambio de velocidad dirigido al centro cuya magnitud es rapidez al cuadrado dividida por radio."
  ],
  "periods": [
   "ω",
   "velocidad angular en radianes por segundo; una vuelta completa equivale a 2π radianes."
  ],
  "curves": [
   "Radio de curvatura",
   "radio local que describe cuánto se dobla la trayectoria."
  ],
  "loops": [
   "Fuerza radial neta",
   "suma de las componentes de las fuerzas hacia el centro según el signo elegido."
  ],
  "artificial-gravity": [
   "Gravedad aparente",
   "sensación de apoyo en un marco acelerado, como una estación giratoria."
  ],
  "centrifuge": [
   "a = ω²r",
   "a es aceleración centrípeta, ω velocidad angular y r distancia al eje."
  ],
  "conical": [
   "Péndulo cónico",
   "la masa describe un círculo horizontal mientras la cuerda barre un cono."
  ]
 },
 "gravity": {
  "newton-gravity": [
   "Gravitación universal",
   "fuerza proporcional al producto de masas e inversa al cuadrado de la distancia entre centros para el modelo puntual."
  ],
  "other-worlds": [
   "Peso",
   "fuerza gravitatoria sobre una masa en un lugar concreto."
  ],
  "cannonball": [
   "Órbita",
   "trayectoria dominada por la gravedad que puede mantenerse en caída libre."
  ],
  "kepler": [
   "Semieje mayor",
   "mitad del eje más largo de una elipse."
  ],
  "escape": [
   "Velocidad de escape",
   "rapidez mínima ideal para no quedar ligado gravitatoriamente sin impulso posterior."
  ],
  "satellites": [
   "Radio orbital",
   "distancia desde el centro del cuerpo principal, distinta de la altura sobre su superficie."
  ],
  "weighing": [
   "Parámetro gravitatorio",
   "producto de la constante gravitatoria por la masa central."
  ]
 },
 "tides": {
  "tidalforce": [
   "Gradiente gravitatorio",
   "variación del campo entre puntos cercanos."
  ],
  "springneap": [
   "Marea viva",
   "mayor rango típico cuando se refuerzan las contribuciones solar y lunar."
  ],
  "locking": [
   "Rotación síncrona",
   "periodo de giro igual al orbital."
  ],
  "coriolis": [
   "Coriolis",
   "término aparente ligado al movimiento relativo en un marco rotatorio."
  ],
  "foucault": [
   "Precesión aparente",
   "giro observado del plano de oscilación respecto al suelo."
  ],
  "bays": [
   "Resonancia de cuenca",
   "amplificación si el forzamiento se acerca a un modo del agua confinada."
  ],
  "predicting": [
   "Componente armónica",
   "contribución periódica con amplitud, frecuencia y fase definidas."
  ]
 },
 "planets": {
  "round": [
   "Autogravedad",
   "atracción gravitatoria entre las partes de un mismo cuerpo."
  ],
  "roche": [
   "Límite de Roche",
   "escala a la que mareas del cuerpo mayor pueden superar la cohesión gravitatoria del menor."
  ],
  "resonance": [
   "Resonancia orbital",
   "periodos ligados aproximadamente por una razón de enteros pequeños."
  ],
  "impacts": [
   "Cráter",
   "depresión generada por el impacto y la respuesta del material."
  ],
  "atmospheres": [
   "Escape atmosférico",
   "pérdida de partículas de la atmósfera al espacio."
  ],
  "lagrange": [
   "Punto de Lagrange",
   "posición de equilibrio relativo en el modelo restringido de dos cuerpos principales."
  ],
  "hill": [
   "Esfera de Hill",
   "estimación del dominio gravitatorio de un cuerpo frente a perturbaciones de otro mayor."
  ]
 },
 "momentum": {
  "impulse": [
   "Impulso J",
   "cambio de cantidad de movimiento; para fuerza constante vale fuerza por tiempo."
  ],
  "conservation-momentum": [
   "Cantidad de movimiento p",
   "masa por velocidad, con dirección."
  ],
  "sticky": [
   "Choque perfectamente inelástico",
   "los cuerpos quedan unidos tras el impacto."
  ],
  "bouncy": [
   "Choque elástico",
   "conserva la energía cinética total además de la cantidad de movimiento del sistema aislado."
  ],
  "glancing": [
   "Componente",
   "proyección de la cantidad de movimiento en un eje elegido."
  ],
  "com": [
   "Centro de masas",
   "posición cuyo movimiento responde a la fuerza externa neta del sistema."
  ],
  "stacked": [
   "Transferencia de energía",
   "cambio de energía entre cuerpos durante una interacción sin crear energía total."
  ]
 },
 "rockets": {
  "thrust": [
   "Empuje",
   "fuerza de reacción asociada a transferir cantidad de movimiento."
  ],
  "rocket-equation": [
   "Razón de masas",
   "masa inicial dividida por masa final del intervalo considerado."
  ],
  "staging": [
   "Etapa",
   "parte del vehículo espacial destinada a una fase de la misión."
  ],
  "orbital": [
   "Velocidad transversal",
   "componente de velocidad perpendicular a la dirección radial."
  ],
  "gravity-assist": [
   "Asistencia gravitatoria",
   "intercambio de cantidad de movimiento con un cuerpo planetario durante un sobrevuelo."
  ],
  "engines": [
   "Impulso específico",
   "medida de empuje por peso de propelente consumido por unidad de tiempo bajo la convención usual."
  ],
  "reentry": [
   "Reentrada",
   "paso desde la trayectoria espacial a regiones atmosféricas donde domina la interacción aerodinámica."
  ]
 },
 "series": {
  "arithmetic": [
   "Diferencia común",
   "cantidad fija que se suma en una sucesión aritmética."
  ],
  "geometric": [
   "Razón geométrica",
   "cociente constante entre términos sucesivos cuando está definido."
  ],
  "zeno": [
   "Suma parcial",
   "suma de los primeros términos de una serie."
  ],
  "harmonic": [
   "Serie armónica",
   "suma de los recíprocos de los enteros positivos."
  ],
  "fibonacci": [
   "Recurrencia de Fibonacci",
   "cada término tras los iniciales suma los dos anteriores."
  ],
  "number-e": [
   "Capitalización continua",
   "límite ideal de periodos de capitalización cada vez más cortos."
  ],
  "loans": [
   "Amortización",
   "reducción del principal de una deuda."
  ],
  "pi": [
   "Error de truncamiento",
   "diferencia entre la suma completa y la aproximación con términos finitos."
  ]
 },
 "recursion": {
  "hanoi": [
   "Caso base",
   "instancia de la solución recursiva que se resuelve directamente."
  ],
  "recurrences": [
   "Recurrencia",
   "relación entre términos de índices diferentes."
  ],
  "binet": [
   "Fórmula de Binet",
   "expresión cerrada para Fibonacci mediante raíces de su ecuación característica."
  ],
  "collatz": [
   "Conjetura de Collatz",
   "afirma que la iteración usual desde todo entero positivo llega a uno."
  ],
  "steady": [
   "Punto fijo",
   "valor que la función devuelve sin cambio."
  ],
  "counting": [
   "Descomposición disjunta",
   "separación de posibilidades en casos sin solapamiento."
  ],
  "dragon": [
   "Regla de sustitución",
   "reemplaza cada pieza por un patrón prescrito en cada iteración."
  ]
 },
 "light": {
  "reflection": [
   "Normal óptica",
   "perpendicular a la superficie desde la que se miden los ángulos."
  ],
  "refraction": [
   "Índice de refracción n",
   "cociente entre la rapidez de la luz en vacío y en el medio considerado."
  ],
  "tir": [
   "Ángulo crítico",
   "incidencia desde el medio de mayor índice para la que el rayo transmitido es rasante."
  ],
  "lenses": [
   "Distancia focal",
   "distancia desde el plano principal de la lente delgada hasta el foco."
  ],
  "color": [
   "Espectro",
   "distribución de la luz según longitud de onda o frecuencia."
  ],
  "mirrors": [
   "Imagen virtual",
   "punto del que parecen proceder los rayos sin converger físicamente allí."
  ],
  "polarisation": [
   "Polarización lineal",
   "oscilación del campo eléctrico en una dirección fija."
  ]
 },
 "waveoptics": {
  "young": [
   "Diferencia de camino",
   "diferencia entre los recorridos ópticos de las dos ondas."
  ],
  "grating": [
   "Orden de difracción",
   "entero que identifica un máximo de la red."
  ],
  "films": [
   "Película delgada",
   "capa cuyas reflexiones pueden interferir según espesor, índice y fase."
  ],
  "interferometers": [
   "Interferómetro",
   "dispositivo que recombina ondas para detectar diferencias de fase."
  ],
  "singleslit": [
   "Difracción",
   "extensión angular de una onda al atravesar una abertura o bordear un obstáculo."
  ],
  "xray": [
   "Planos cristalinos",
   "familias de planos de la red cuya separación interviene en la difracción."
  ],
  "newton-rings": [
   "Anillos de Newton",
   "franjas circulares de interferencia asociadas a una película de espesor variable."
  ]
 },
 "skyoptics": {
  "rainbow": [
   "Dispersión cromática",
   "dependencia del índice de refracción con la longitud de onda."
  ],
  "double": [
   "Arco secundario",
   "arcoíris producido por una reflexión interna adicional en las gotas."
  ],
  "halos": [
   "Halo",
   "figura angular de luz asociada, entre otros mecanismos, a la refracción por cristales de hielo."
  ],
  "mirages": [
   "Gradiente de índice",
   "cambio espacial del índice de refracción que curva trayectorias luminosas."
  ],
  "bluesky": [
   "Dispersión de Rayleigh",
   "dispersión por partículas pequeñas que favorece longitudes de onda cortas."
  ],
  "coronas": [
   "Corona óptica",
   "anillos próximos a una fuente luminosa debidos a difracción en partículas pequeñas."
  ],
  "polarised-sky": [
   "Luz parcialmente polarizada",
   "mezcla con una orientación del campo eléctrico más frecuente que otras."
  ]
 },
 "telescopes": {
  "angular": [
   "Tamaño angular",
   "ángulo que abarca un objeto visto desde el observador."
  ],
  "telescope": [
   "Apertura",
   "diámetro útil por el que el instrumento recoge luz."
  ],
  "resolution": [
   "Resolución angular",
   "separación mínima que permite distinguir dos fuentes según un criterio dado."
  ],
  "microscopes": [
   "Apertura numérica",
   "índice del medio por seno del semiángulo del cono de luz recogido."
  ],
  "interferometry": [
   "Base interferométrica",
   "separación entre elementos que combinan sus señales."
  ],
  "seeing": [
   "Seeing",
   "degradación de imagen producida por turbulencia atmosférica."
  ],
  "cameras": [
   "Exposición",
   "cantidad de luz recibida por el sensor durante la captura."
  ]
 },
 "fluids": {
  "pressure": [
   "p = F/A",
   "presión media p es fuerza normal F dividida por área A; el pascal es N/m²."
  ],
  "depth": [
   "Presión hidrostática",
   "incremento de presión en reposo igual a densidad por gravedad por profundidad para densidad constante."
  ],
  "archimedes": [
   "Empuje de Arquímedes",
   "fuerza ascendente igual al peso del fluido desplazado en el caso usual."
  ],
  "bernoulli": [
   "Línea de corriente",
   "curva tangente al campo de velocidad del fluido."
  ],
  "hydraulics": [
   "Principio de Pascal",
   "un incremento de presión aplicado a un fluido confinado se transmite a través de él en equilibrio."
  ],
  "torricelli": [
   "Altura de carga",
   "diferencia vertical que aporta energía gravitatoria por unidad de peso."
  ],
  "siphons": [
   "Sifón",
   "conducto lleno que permite flujo entre niveles diferentes pasando por una cota superior."
  ]
 },
 "flight": {
  "drag": [
   "Resistencia aerodinámica",
   "fuerza opuesta al movimiento respecto al aire."
  ],
  "terminal": [
   "Rapidez terminal",
   "rapidez a la que las fuerzas se equilibran durante la caída estable."
  ],
  "lift": [
   "Sustentación",
   "componente aerodinámica perpendicular a la corriente relativa."
  ],
  "gliding": [
   "Relación de planeo",
   "distancia horizontal ganada por pérdida vertical en condiciones dadas."
  ],
  "flaps": [
   "Flap",
   "superficie móvil del ala que modifica su perfil y características aerodinámicas."
  ],
  "hover": [
   "Vuelo estacionario",
   "mantenimiento de la posición, con fuerzas medias compensadas."
  ],
  "propulsion": [
   "Propulsión",
   "generación de empuje mediante transferencia de cantidad de movimiento."
  ]
 },
 "viscous": {
  "viscosity": [
   "Viscosidad dinámica",
   "relaciona esfuerzo cortante y gradiente de velocidad en un fluido newtoniano."
  ],
  "pipes": [
   "Ley de Poiseuille",
   "en un tubo circular y régimen laminar ideal el caudal depende de la cuarta potencia del radio."
  ],
  "reynolds": [
   "Reynolds",
   "cociente adimensional entre escalas de inercia y viscosidad."
  ],
  "lowre": [
   "Flujo reptante",
   "régimen donde los efectos viscosos dominan a los inerciales."
  ],
  "stokes": [
   "Arrastre de Stokes",
   "fuerza viscosa proporcional al radio y la rapidez de una esfera a Reynolds pequeño."
  ],
  "strange": [
   "Fluido no newtoniano",
   "su esfuerzo cortante no es simplemente proporcional a la tasa de deformación con viscosidad constante."
  ],
  "lubrication": [
   "Lubricación",
   "separación y transmisión de esfuerzos mediante una película fluida fina."
  ]
 },
 "thermo": {
  "temperature": [
   "Temperatura",
   "magnitud que determina el sentido de transferencia espontánea de calor por diferencia térmica."
  ],
  "heat": [
   "Calor",
   "energía transferida debido a una diferencia de temperatura."
  ],
  "gas-law": [
   "PV = nRT",
   "P es presión absoluta, V volumen, n moles, R constante de los gases y T temperatura en kelvin."
  ],
  "phases": [
   "Calor latente",
   "energía por unidad de masa asociada a un cambio de fase bajo condiciones dadas."
  ],
  "engines": [
   "Rendimiento térmico",
   "trabajo neto útil dividido por calor recibido del foco caliente."
  ],
  "entropy": [
   "Entropía",
   "función de estado que permite cuantificar dispersión de energía y multiplicidad de estados."
  ],
  "heatpumps": [
   "COP",
   "calor útil transferido dividido por trabajo suministrado a la bomba o refrigerador."
  ],
  "adiabatic": [
   "Adiabático",
   "proceso sin transferencia de calor a través de la frontera del sistema."
  ]
 },
 "reactions": {
  "balancing": [
   "Coeficiente estequiométrico",
   "número que multiplica una fórmula y expresa proporción de entidades o moles."
  ],
  "moles": [
   "Mol",
   "unidad de cantidad de sustancia que cuenta un número fijo de entidades especificadas."
  ],
  "recipes": [
   "Reactivo limitante",
   "se agota primero para la proporción estequiométrica de la reacción."
  ],
  "rates": [
   "Rapidez de reacción",
   "cambio de composición por tiempo con los factores estequiométricos adecuados."
  ],
  "heat": [
   "Exotérmico",
   "proceso que cede calor al entorno en las condiciones consideradas."
  ],
  "catalysts": [
   "Catalizador",
   "participa en una ruta que acelera el proceso y se regenera en el balance neto."
  ],
  "equilibrium": [
   "Equilibrio dinámico",
   "los flujos directo e inverso se compensan sin detener la actividad microscópica."
  ],
  "ph": [
   "pH",
   "logaritmo decimal negativo de la actividad del ion hidrógeno."
  ]
 },
 "bonding": {
  "valence": [
   "Electrones de valencia",
   "electrones externos relevantes para los enlaces y la reactividad."
  ],
  "ionic": [
   "Red iónica",
   "conjunto de iones de cargas opuestas estabilizado por interacciones electrostáticas."
  ],
  "covalent": [
   "Par enlazante",
   "dos electrones compartidos en la representación de un enlace covalente."
  ],
  "multiple": [
   "Orden de enlace",
   "medida del carácter simple, doble o múltiple de la unión."
  ],
  "lewis": [
   "Estructura de Lewis",
   "representación de conectividad y electrones de valencia mediante enlaces y pares libres."
  ],
  "formal": [
   "Carga formal",
   "contabilidad que atribuye al átomo sus electrones no enlazantes y la mitad de los compartidos."
  ],
  "resonance": [
   "Resonancia",
   "descripción mediante varias estructuras electrónicas con igual disposición de núcleos."
  ],
  "exceptions": [
   "Octeto",
   "pauta de ocho electrones alrededor de ciertos átomos en representaciones de Lewis."
  ],
  "metallic": [
   "Enlace metálico",
   "unión colectiva con estados electrónicos extendidos sobre la estructura."
  ]
 },
 "shapes": {
  "domains": [
   "Dominio electrónico",
   "región de enlace o par libre alrededor de un átomo central."
  ],
  "lone": [
   "Par libre",
   "par de electrones de valencia no representado como enlace."
  ],
  "bigger": [
   "Posición ecuatorial",
   "una de las tres direcciones del plano central en una bipirámide trigonal."
  ],
  "polar-bonds": [
   "Electronegatividad",
   "tendencia de un átomo enlazado a atraer densidad electrónica."
  ],
  "polar-molecules": [
   "Dipolo molecular",
   "resultado vectorial de la distribución de carga de toda la molécula."
  ],
  "hybrid": [
   "Hibridación",
   "combinación de orbitales atómicos en un modelo de enlaces dirigidos."
  ],
  "sigma-pi": [
   "Enlace sigma",
   "solapamiento a lo largo del eje internuclear; en pi hay solapamiento lateral."
  ],
  "mo": [
   "Orbital antienlazante",
   "estado cuya ocupación reduce la estabilización del enlace en el modelo molecular."
  ]
 },
 "imf": {
  "forces": [
   "Intermolecular",
   "entre moléculas, a diferencia de un enlace dentro de una molécula."
  ],
  "dispersion": [
   "Polarizabilidad",
   "facilidad con que se deforma la distribución electrónica."
  ],
  "hbonds": [
   "Puente de hidrógeno",
   "interacción direccional entre un grupo donante apropiado y un aceptor."
  ],
  "phases": [
   "Diagrama de fases",
   "mapa de las fases estables en función de presión y temperatura."
  ],
  "vapour": [
   "Presión de vapor",
   "presión de la fase vapor en equilibrio con la fase condensada."
  ],
  "dissolving": [
   "Solvatación",
   "interacción de partículas del soluto con moléculas del disolvente."
  ],
  "colligative": [
   "Propiedad coligativa",
   "depende principalmente del número efectivo de partículas disueltas en el modelo diluido."
  ],
  "chromatography": [
   "Fase móvil",
   "fluido que transporta los componentes por una fase estacionaria."
  ],
  "distillation": [
   "Volatilidad",
   "tendencia de un componente a pasar a vapor bajo condiciones fijadas."
  ]
 },
 "thermochem": {
  "enthalpy": [
   "Entalpía H",
   "función de estado U + pV, con U energía interna, p presión y V volumen."
  ],
  "calorimetry": [
   "Capacidad calorífica",
   "calor necesario por incremento de temperatura bajo condiciones dadas."
  ],
  "bonds": [
   "Entalpía de enlace",
   "energía asociada a romper un mol de enlaces según el proceso de referencia."
  ],
  "hess": [
   "Ley de Hess",
   "la entalpía total depende de los estados extremos y se suma entre etapas."
  ],
  "formation": [
   "Entalpía estándar de formación",
   "cambio para formar un mol de sustancia a partir de sus elementos de referencia."
  ],
  "entropy": [
   "Microestado",
   "configuración microscópica compatible con un estado macroscópico."
  ],
  "gibbs": [
   "ΔG = ΔH − TΔS",
   "a temperatura fija, cambio de Gibbs, cambio de entalpía, temperatura absoluta y cambio de entropía."
  ],
  "coupling": [
   "Acoplamiento",
   "vinculación física de procesos cuyos balances energéticos se combinan."
  ]
 },
 "equilibrium": {
  "dynamic": [
   "Velocidad inversa",
   "rapidez con que los productos de la reacción escrita regeneran reactivos."
  ],
  "k": [
   "Constante K",
   "razón de actividades con potencias estequiométricas evaluada en equilibrio."
  ],
  "q": [
   "Cociente Q",
   "expresión con la misma forma que K, evaluada con la composición presente."
  ],
  "ice": [
   "Tabla inicial-cambio-equilibrio",
   "organiza cantidades y cambios mediante la estequiometría."
  ],
  "lechatelier": [
   "Perturbación",
   "cambio de composición, presión o temperatura que modifica las condiciones de equilibrio."
  ],
  "haber": [
   "Compromiso cinético-termodinámico",
   "distinguir rapidez de producción y composición de equilibrio."
  ],
  "solubility": [
   "Producto de solubilidad",
   "constante del equilibrio de disolución de un sólido poco soluble."
  ],
  "precipitation": [
   "Sobresaturación",
   "estado con producto iónico mayor que el de equilibrio para la fase considerada."
  ]
 },
 "acids": {
  "bronsted": [
   "Ácido de Brønsted",
   "donante de protones; una base los acepta."
  ],
  "strength": [
   "Ka",
   "constante del equilibrio de disociación ácida en el medio dado."
  ],
  "weak-ph": [
   "Ácido débil",
   "solo se ioniza parcialmente bajo las condiciones consideradas."
  ],
  "buffers": [
   "Tampón",
   "mezcla que atenúa cambios de pH frente a adiciones limitadas de ácido o base."
  ],
  "capacity": [
   "Capacidad tampón",
   "cantidad de ácido o base que puede admitir para un cambio de pH dado."
  ],
  "titration": [
   "Equivalencia",
   "punto de una valoración donde coinciden las cantidades en proporción estequiométrica."
  ],
  "indicators": [
   "Indicador",
   "especie cuyas formas protonadas y desprotonadas pueden mostrar colores distintos."
  ],
  "amino": [
   "Zwitterión",
   "especie con cargas locales opuestas y carga neta cero."
  ],
  "ocean": [
   "Sistema carbonato",
   "conjunto de equilibrios entre dióxido de carbono disuelto, bicarbonato y carbonato."
  ]
 },
 "electrochem": {
  "redox": [
   "Redox",
   "proceso con oxidación y reducción acopladas por transferencia electrónica."
  ],
  "activity": [
   "Serie de actividad",
   "orden comparativo de tendencias de reacción en condiciones especificadas."
  ],
  "cells": [
   "Ánodo",
   "electrodo donde ocurre oxidación; el cátodo es donde ocurre reducción."
  ],
  "potentials": [
   "Potencial estándar",
   "potencial respecto a una referencia bajo condiciones estándar de actividad."
  ],
  "nernst": [
   "Ecuación de Nernst",
   "relaciona el potencial con temperatura y cociente de reacción."
  ],
  "electrolysis": [
   "Electrólisis",
   "transformación química impulsada por una fuente eléctrica externa."
  ],
  "batteries": [
   "Capacidad eléctrica de una batería",
   "carga que puede entregar en condiciones especificadas."
  ],
  "corrosion": [
   "Corrosión",
   "deterioro de un material por interacción química o electroquímica con el entorno."
  ],
  "fuelcells": [
   "Pila de combustible",
   "celda que transforma energía química de reactivos suministrados en energía eléctrica."
  ]
 },
 "organic": {
  "carbon": [
   "Esqueleto carbonado",
   "red de carbonos que organiza la estructura de una molécula orgánica."
  ],
  "skeletal": [
   "Fórmula esquelética",
   "muestra enlaces como líneas y omite muchos símbolos de carbono e hidrógeno."
  ],
  "isomers": [
   "Isómeros",
   "compuestos con igual fórmula molecular pero distinta estructura."
  ],
  "naming": [
   "Sustituyente",
   "grupo unido al esqueleto principal de la estructura nombrada."
  ],
  "functional": [
   "Grupo funcional",
   "conjunto de átomos con pautas características de interacción o reactividad."
  ],
  "unsaturation": [
   "Índice de insaturación",
   "recuento formal de anillos y equivalentes de enlaces múltiples."
  ],
  "benzene": [
   "Aromaticidad",
   "estabilización asociada bajo ciertas condiciones a electrones deslocalizados en un ciclo."
  ],
  "making": [
   "Conectividad",
   "especifica qué átomos están enlazados entre sí."
  ]
 },
 "colour": {
  "absorb": [
   "Absorción selectiva",
   "unas longitudes de onda son retiradas del haz con más intensidad que otras."
  ],
  "flames": [
   "Línea de emisión",
   "luz de energía característica emitida en una transición."
  ],
  "conjugation": [
   "Conjugación",
   "sistema de orbitales vecinos que permite deslocalización electrónica."
  ],
  "metals": [
   "Ligando",
   "especie o grupo coordinado a un centro metálico."
  ],
  "pigments": [
   "Mezcla sustractiva",
   "el color depende de qué componentes de la luz sobreviven a la absorción."
  ],
  "glow": [
   "Luminiscencia",
   "emisión de luz desde un estado excitado que no se explica solo por temperatura."
  ],
  "uv": [
   "Ultravioleta",
   "radiación de longitud de onda inferior a la visible violeta."
  ]
 },
 "biochem": {
  "building-blocks": [
   "Monómero",
   "unidad molecular que puede formar parte de un polímero."
  ],
  "amino": [
   "Cadena lateral",
   "parte variable que distingue los aminoácidos habituales."
  ],
  "folding": [
   "Plegamiento",
   "adquisición de una disposición tridimensional de la cadena proteica."
  ],
  "enzymes": [
   "Energía de activación",
   "barrera que condiciona la rapidez de una transformación."
  ],
  "dna": [
   "Antiparalelas",
   "las dos hebras del ADN tienen direcciones químicas opuestas."
  ],
  "membranes": [
   "Bicapa",
   "dos capas de lípidos con colas apolares orientadas hacia el interior."
  ],
  "energy": [
   "ATP",
   "molécula cuya transformación se acopla a numerosas tareas energéticas celulares."
  ]
 },
 "heat": {
  "three-ways": [
   "Conducción",
   "transferencia térmica a través de un medio sin transporte macroscópico de materia."
  ],
  "conduction": [
   "Conductividad térmica",
   "propiedad que relaciona flujo de calor y gradiente de temperatura."
  ],
  "insulation": [
   "Resistencia térmica",
   "diferencia de temperatura por unidad de potencia térmica transmitida."
  ],
  "convection-radiation": [
   "Convección",
   "transporte de energía asociado al movimiento de un fluido."
  ],
  "glow": [
   "Radiación térmica",
   "emisión electromagnética ligada a la temperatura del cuerpo."
  ],
  "expansion": [
   "Coeficiente de dilatación",
   "cambio fraccional de una dimensión por incremento de temperatura en un intervalo apropiado."
  ],
  "cooling": [
   "Ley de enfriamiento de Newton",
   "la tasa térmica es proporcional a la diferencia con el ambiente en el modelo simple."
  ]
 },
 "weather": {
  "pressure": [
   "Presión atmosférica",
   "fuerza normal por área ejercida por el aire."
  ],
  "lapse": [
   "Gradiente térmico vertical",
   "cambio de temperatura con la altura."
  ],
  "clouds": [
   "Punto de rocío",
   "temperatura a la que se alcanza saturación al enfriar el aire bajo condiciones especificadas."
  ],
  "wind": [
   "Isobara",
   "línea que une puntos de igual presión."
  ],
  "storms": [
   "Inestabilidad",
   "tendencia de una parcela desplazada a seguir alejándose de su posición inicial."
  ],
  "hurricanes": [
   "Calor latente",
   "energía asociada a transiciones como evaporación y condensación."
  ],
  "forecasting": [
   "Conjunto de predicciones",
   "simulaciones con diferencias iniciales o de modelo que exploran resultados posibles."
  ]
 },
 "climate": {
  "kwh": [
   "Kilovatio-hora",
   "energía equivalente a un kilovatio sostenido durante una hora."
  ],
  "density": [
   "Densidad energética",
   "energía por masa o por volumen; hay que especificar el denominador."
  ],
  "renewables": [
   "Factor de capacidad",
   "producción real dividida por la que se obtendría a potencia nominal durante el mismo periodo."
  ],
  "balance": [
   "Balance energético",
   "energía entrante menos saliente durante el intervalo elegido."
  ],
  "greenhouse": [
   "Efecto invernadero",
   "influencia de la absorción y emisión atmosférica de radiación infrarroja sobre la temperatura."
  ],
  "sensitivity": [
   "Sensibilidad climática",
   "respuesta de temperatura a un forzamiento especificado y en una escala temporal definida."
  ],
  "budget": [
   "Presupuesto de carbono",
   "emisiones acumuladas compatibles con un objetivo bajo hipótesis y probabilidades dadas."
  ]
 },
 "graphs": {
  "konigsberg": [
   "Camino euleriano",
   "recorre cada arista exactamente una vez."
  ],
  "handshake": [
   "Grado",
   "número de incidencias de aristas en un vértice, contando un lazo dos veces."
  ],
  "shortest": [
   "Camino mínimo",
   "recorrido de coste total mínimo entre los extremos."
  ],
  "coloring": [
   "Coloración propia",
   "vértices adyacentes reciben colores diferentes."
  ],
  "trees": [
   "Árbol",
   "grafo conexo sin ciclos."
  ],
  "hamilton": [
   "Ciclo hamiltoniano",
   "visita cada vértice una vez y regresa al inicio."
  ],
  "planar": [
   "Grafo plano dibujado",
   "representación sin cruces de aristas fuera de los vértices comunes."
  ],
  "smallworld": [
   "Mundo pequeño",
   "red con distancias típicas cortas y, a menudo, agrupamiento local elevado."
  ]
 },
 "contfrac": {
  "squares": [
   "Fracción continua",
   "representación mediante enteros y recíprocos anidados."
  ],
  "best": [
   "Convergente",
   "aproximación obtenida truncando una fracción continua."
  ],
  "calendars": [
   "Aproximación racional",
   "cociente de enteros usado para representar una razón real."
  ],
  "golden": [
   "Razón áurea",
   "solución positiva de x² = x + 1."
  ],
  "roots": [
   "Ecuación de Pell",
   "ecuación entera de la forma x² − Dy² = 1 con D positivo no cuadrado."
  ],
  "farey": [
   "Mediante",
   "fracción (a + c)/(b + d) formada a partir de a/b y c/d."
  ],
  "machines": [
   "Algoritmo de Euclides",
   "repite divisiones con resto para hallar el máximo común divisor."
  ]
 },
 "solids": {
  "platonic": [
   "Poliedro regular convexo",
   "caras regulares congruentes con idéntica configuración en cada vértice."
  ],
  "euler-formula": [
   "Característica de Euler",
   "V − E + F; V cuenta vértices, E aristas y F caras."
  ],
  "volume": [
   "Volumen",
   "medida tridimensional expresada en unidades cúbicas."
  ],
  "slices": [
   "Sección transversal",
   "figura plana resultante de cortar un sólido con un plano."
  ],
  "nets": [
   "Desarrollo plano",
   "disposición de caras que se obtiene al desplegar la superficie."
  ],
  "packing": [
   "Fracción de empaquetamiento",
   "volumen ocupado por las partículas dividido por volumen total."
  ],
  "fourth-dimension": [
   "Hipercubo",
   "generalización del cuadrado y el cubo a un número arbitrario de dimensiones."
  ]
 },
 "tilings": {
  "regular": [
   "Teselación",
   "recubrimiento del plano sin huecos ni solapamientos interiores."
  ],
  "semiregular": [
   "Configuración de vértice",
   "orden cíclico de los polígonos que llegan al vértice."
  ],
  "symmetry": [
   "Simetría",
   "transformación que deja el patrón completo inalterado."
  ],
  "aperiodic": [
   "Aperiódico",
   "carece de traslaciones no nulas que reproduzcan el patrón entero."
  ],
  "anyquad": [
   "Congruencia",
   "misma forma y tamaño, aunque cambie la posición."
  ],
  "escher": [
   "Baldosas complementarias",
   "sus bordes coinciden tras las transformaciones permitidas."
  ],
  "dominoes": [
   "Invariante de color",
   "cantidad asociada a una coloración que toda colocación válida debe respetar."
  ]
 },
 "fractals": {
  "self-similar": [
   "Autosimilitud",
   "semejanza de estructura entre el conjunto y partes observadas a otra escala."
  ],
  "dimension": [
   "Dimensión de semejanza",
   "exponente d que para N copias de escala r cumple Nrᵈ = 1 bajo las condiciones apropiadas."
  ],
  "logistic": [
   "Mapa logístico",
   "iteración x siguiente = rx(1 − x), con estado x y parámetro r."
  ],
  "butterfly": [
   "Caos determinista",
   "dinámica con fuerte sensibilidad a las condiciones iniciales pese a reglas fijas."
  ],
  "mandelbrot": [
   "Órbita",
   "sucesión de valores obtenidos al repetir una función desde un inicio."
  ],
  "doubling": [
   "Bifurcación",
   "cambio cualitativo de la dinámica al variar un parámetro."
  ],
  "chaosgame": [
   "Atractor",
   "conjunto hacia el que se aproxima la dinámica para determinadas condiciones iniciales."
  ],
  "julia": [
   "Conjunto de Julia",
   "frontera dinámica asociada a iterar una función compleja con parámetro fijo."
  ]
 },
 "astronomy": {
  "scale": [
   "Año luz",
   "distancia recorrida por la luz en vacío durante un año."
  ],
  "moon-seasons": [
   "Fase lunar",
   "fracción visible desde la Tierra de la mitad iluminada de la Luna."
  ],
  "starlight": [
   "Luminosidad",
   "potencia total emitida; el flujo observado también depende de la distancia."
  ],
  "star-lives": [
   "Secuencia principal",
   "etapa de fusión central de hidrógeno y región correspondiente del diagrama estelar."
  ],
  "distances": [
   "Paralaje",
   "desplazamiento angular aparente debido al cambio de punto de observación."
  ],
  "hr": [
   "Diagrama H–R",
   "compara luminosidad y temperatura superficial o clase espectral de estrellas."
  ],
  "expansion": [
   "Expansión cósmica",
   "crecimiento del factor de escala que relaciona distancias cosmológicas comóviles."
  ]
 },
 "exoplanets": {
  "transits": [
   "Profundidad de tránsito",
   "fracción de luz estelar que bloquea el planeta durante el tránsito."
  ],
  "wobble": [
   "Velocidad radial",
   "componente de velocidad a lo largo de la línea que une fuente y observador."
  ],
  "habitable": [
   "Zona habitable",
   "intervalo donde ciertos modelos permiten agua líquida superficial con atmósfera apropiada."
  ],
  "drake": [
   "Ecuación de Drake",
   "producto de factores que organiza una estimación de civilizaciones comunicantes."
  ],
  "density": [
   "Densidad media",
   "masa total dividida por volumen total."
  ],
  "microlensing": [
   "Microlente",
   "amplificación transitoria de una fuente de fondo por la gravedad de un objeto interpuesto."
  ],
  "direct-imaging": [
   "Contraste",
   "razón de brillos que condiciona distinguir un planeta junto a su estrella."
  ]
 },
 "limits": {
  "approaching": [
   "Límite",
   "valor al que se aproxima la función al acercarse la entrada según las condiciones dadas."
  ],
  "famous-limits": [
   "Indeterminación 0/0",
   "la sustitución directa no fija el límite del cociente."
  ],
  "continuity": [
   "Continuidad",
   "el límite en el punto coincide con el valor de la función."
  ],
  "epsilon-delta": [
   "Épsilon y delta",
   "tolerancias positivas de salida y de entrada, respectivamente."
  ],
  "sequences": [
   "Convergencia",
   "los términos acaban dentro de cualquier tolerancia positiva del límite."
  ],
  "archimedes": [
   "Teorema del encaje",
   "si dos cotas convergen al mismo valor, lo que queda entre ellas también."
  ],
  "infinity-limits": [
   "Asíntota horizontal",
   "recta y = L si la función se aproxima a L hacia uno de los infinitos."
  ]
 },
 "derivatives": {
  "instantaneous": [
   "Tasa instantánea",
   "límite de tasas medias al reducir el intervalo temporal."
  ],
  "derivative": [
   "Derivada",
   "límite del cociente entre cambio de salida y cambio de entrada cuando este último tiende a cero."
  ],
  "power-rule": [
   "Regla de la potencia",
   "la derivada de xⁿ es nx elevado a n − 1 en su dominio de aplicación."
  ],
  "reading-graphs": [
   "Concavidad",
   "describe cómo varía la pendiente a lo largo de la gráfica."
  ],
  "optimization": [
   "Punto crítico",
   "punto interior del dominio donde la derivada vale cero o no existe."
  ],
  "motion-calculus": [
   "Aceleración",
   "derivada de la velocidad respecto al tiempo."
  ],
  "trig-exp": [
   "Función exponencial natural",
   "función de base e que coincide con su derivada."
  ],
  "chain": [
   "Regla de la cadena",
   "multiplica la derivada exterior evaluada en la función interior por la derivada interior."
  ]
 },
 "integrals": {
  "riemann": [
   "Suma de Riemann",
   "suma de valores de la función por anchuras de subintervalos."
  ],
  "definite-integral": [
   "Integral definida",
   "acumulación con signo entre dos límites."
  ],
  "antiderivatives": [
   "Antiderivada",
   "función cuya derivada es la función dada."
  ],
  "ftc": [
   "Teorema fundamental",
   "conecta derivación e integración y permite evaluar acumulaciones mediante antiderivadas."
  ],
  "integral-applications": [
   "Integrando",
   "función que se acumula respecto a la variable indicada."
  ],
  "volumes": [
   "Arandela",
   "sección circular con hueco cuyo área resta disco interior al exterior."
  ],
  "improper": [
   "Integral impropia",
   "integral definida mediante un límite por intervalo infinito o singularidad."
  ]
 },
 "numerics": {
  "bisection": [
   "Intervalo de encierro",
   "intervalo que mantiene una raíz entre sus extremos bajo las hipótesis del método."
  ],
  "newton": [
   "Iteración de Newton",
   "aproxima la raíz con el corte de la tangente local y el eje horizontal."
  ],
  "trapezoid": [
   "Regla del trapecio",
   "área aproximada por ancho multiplicado por el promedio de alturas extremas."
  ],
  "floating": [
   "Redondeo",
   "sustitución de un valor por otro representable con precisión finita."
  ],
  "montecarlo": [
   "Error estándar",
   "escala de variación del estimador entre muestras."
  ],
  "interpolation": [
   "Interpolación",
   "aproximación entre valores conocidos de la variable de entrada."
  ],
  "ode-steps": [
   "Paso temporal",
   "incremento de tiempo utilizado para actualizar el estado numérico."
  ]
 },
 "diffeq": {
  "slope-fields": [
   "Campo de pendientes",
   "asigna a cada punto la pendiente indicada por una ecuación diferencial."
  ],
  "exponential": [
   "Tasa proporcional",
   "la derivada es una constante por el estado actual."
  ],
  "cooling": [
   "Temperatura ambiente",
   "referencia hacia la que evoluciona la temperatura en el modelo simple de Newton."
  ],
  "logistic": [
   "Capacidad de carga",
   "nivel de equilibrio positivo del modelo logístico."
  ],
  "euler": [
   "Método de Euler",
   "nuevo estado igual al anterior más pendiente local por tamaño de paso."
  ],
  "oscillators": [
   "Oscilador",
   "sistema cuyo movimiento puede alternar alrededor de un equilibrio."
  ],
  "phase": [
   "Plano de fase",
   "espacio de variables de estado como posición y velocidad."
  ],
  "mixing": [
   "Balance de materia",
   "acumulación igual a entradas menos salidas más producción neta, si existe."
  ]
 },
 "populations": {
  "lotka": [
   "Lotka–Volterra",
   "modelo acoplado donde las tasas de presas y depredadores dependen de sus interacciones."
  ],
  "fishing": [
   "Extracción",
   "retirada de individuos por unidad de tiempo según la regla del modelo."
  ],
  "msy": [
   "Rendimiento sostenible",
   "extracción mantenible en el tiempo bajo los supuestos de renovación."
  ],
  "competition": [
   "Competencia",
   "efecto negativo de compartir recursos limitantes sobre el crecimiento de otra población."
  ],
  "leslie": [
   "Matriz de Leslie",
   "operador que proyecta clases de edad usando fecundidad y supervivencia."
  ],
  "allee": [
   "Efecto Allee",
   "menor crecimiento por individuo a densidades bajas en determinadas poblaciones."
  ],
  "metapop": [
   "Metapoblación",
   "conjunto de poblaciones locales vinculadas por dispersión."
  ]
 },
 "multivariable": {
  "contours": [
   "Curva de nivel",
   "conjunto de puntos con igual valor de una función de dos variables."
  ],
  "partials": [
   "Derivada parcial",
   "tasa de cambio en una variable manteniendo las otras fijas."
  ],
  "gradient": [
   "Gradiente",
   "vector de derivadas parciales que determina el mayor ascenso local en coordenadas cartesianas."
  ],
  "descent": [
   "Descenso de gradiente",
   "actualización que avanza en la dirección opuesta al gradiente."
  ],
  "lagrange": [
   "Multiplicador de Lagrange",
   "factor que relaciona gradientes en un extremo restringido regular."
  ],
  "double": [
   "Integral doble",
   "acumulación de una función sobre una región bidimensional."
  ],
  "second-derivative": [
   "Hessiana",
   "matriz de segundas derivadas parciales usada para estudiar curvatura local."
  ]
 },
 "vectorcalc": {
  "fields": [
   "Campo vectorial",
   "asigna un vector a cada punto del dominio."
  ],
  "flowlines": [
   "Línea de flujo",
   "curva tangente al campo en cada punto."
  ],
  "work": [
   "Integral de línea de trabajo",
   "suma productos escalares de fuerza por desplazamientos a lo largo de una curva."
  ],
  "potential": [
   "Potencial",
   "función escalar cuyos cambios determinan la integral de un campo conservativo, con su convención de signo."
  ],
  "flux": [
   "Flujo",
   "integral de la componente normal del campo sobre una superficie orientada."
  ],
  "divergence": [
   "Divergencia",
   "tasa local neta de salida por unidad de volumen."
  ],
  "curl": [
   "Rotacional",
   "vector que mide circulación local por unidad de área orientada."
  ],
  "theorems": [
   "Circulación",
   "integral de la componente tangencial de un campo a lo largo de un contorno orientado."
  ]
 },
 "ml": {
  "knn": [
   "Vecino",
   "ejemplo próximo según la métrica elegida en el espacio de características."
  ],
  "trees": [
   "Hoja",
   "nodo terminal de un árbol donde se emite la predicción."
  ],
  "kmeans": [
   "Centroide",
   "media de las coordenadas de los puntos asignados al grupo."
  ],
  "metrics": [
   "Sensibilidad",
   "verdaderos positivos divididos entre todos los positivos reales."
  ],
  "testing": [
   "Conjunto de prueba",
   "datos reservados para evaluar el modelo final."
  ],
  "bayes": [
   "Verosimilitud",
   "probabilidad o densidad de los datos bajo una hipótesis determinada."
  ],
  "pca": [
   "Componente principal",
   "dirección ortogonal elegida por la varianza de las proyecciones."
  ],
  "recommend": [
   "Filtrado colaborativo",
   "predicción basada en patrones compartidos de interacción entre usuarios y artículos."
  ]
 },
 "neural": {
  "neuron": [
   "Peso",
   "coeficiente que multiplica una entrada antes de combinarla con otras."
  ],
  "perceptron": [
   "Perceptrón",
   "unidad que decide a partir de una combinación lineal y un umbral."
  ],
  "layers": [
   "Capa",
   "conjunto de transformaciones que toma como entradas las salidas de la etapa anterior."
  ],
  "descent": [
   "Tasa de aprendizaje",
   "factor que escala el paso de actualización del parámetro."
  ],
  "backprop": [
   "Retropropagación",
   "cálculo eficiente de derivadas por la regla de la cadena a través de la red."
  ],
  "overfitting": [
   "Sobreajuste",
   "adaptación al entrenamiento que perjudica la generalización."
  ],
  "relu": [
   "ReLU",
   "función que devuelve el máximo entre cero y su entrada."
  ],
  "convolution": [
   "Filtro convolucional",
   "conjunto de pesos reutilizado en posiciones vecinas de una señal."
  ]
 },
 "curves": {
  "brachistochrone": [
   "Braquistócrona",
   "trayectoria de descenso de tiempo mínimo bajo el modelo gravitatorio ideal."
  ],
  "cycloid": [
   "Cicloide",
   "trayectoria de un punto de la circunferencia de una rueda que rueda sin deslizar."
  ],
  "catenary": [
   "Catenaria",
   "forma de una cadena uniforme flexible suspendida por sus extremos bajo su propio peso."
  ],
  "soap": [
   "Superficie mínima",
   "superficie estacionaria para el área con condiciones de borde apropiadas."
  ],
  "width": [
   "Anchura",
   "distancia entre rectas de apoyo paralelas en una dirección dada."
  ],
  "isoperimetric": [
   "Problema isoperimétrico",
   "optimizar área con perímetro fijado."
  ],
  "log-spiral": [
   "Espiral equiangular",
   "espiral cuya tangente forma ángulo constante con el radio."
  ]
 },
 "taylor": {
  "linear": [
   "Aproximación lineal",
   "valor en el centro más pendiente local por desplazamiento."
  ],
  "matching": [
   "Polinomio de Taylor",
   "polinomio cuyas derivadas coinciden con las de la función en el centro hasta el orden elegido."
  ],
  "famous": [
   "Serie de Maclaurin",
   "serie de Taylor con centro en cero."
  ],
  "convergence": [
   "Radio de convergencia",
   "distancia desde el centro dentro de la cual converge una serie de potencias."
  ],
  "payoffs": [
   "Resto",
   "diferencia entre la función y su polinomio aproximante."
  ],
  "centres": [
   "Centro de desarrollo",
   "valor alrededor del cual se expresan las potencias del desplazamiento."
  ],
  "physics": [
   "Pequeño parámetro",
   "cantidad adimensional cuya magnitud permite ordenar y truncar términos."
  ]
 },
 "fourier": {
  "mixing": [
   "Componente sinusoidal",
   "oscilación especificada por frecuencia, amplitud y fase."
  ],
  "square-wave": [
   "Armónico",
   "componente cuya frecuencia es múltiplo entero de la fundamental."
  ],
  "timbre": [
   "Timbre",
   "cualidad sonora vinculada al espectro y su evolución temporal."
  ],
  "coefficients": [
   "Coeficiente de Fourier",
   "peso de una componente de la base elegida."
  ],
  "applications": [
   "Filtro",
   "operación que modifica componentes de una señal según su frecuencia."
  ],
  "epicycles": [
   "Epiciclo",
   "círculo cuyo centro se desplaza sobre otro movimiento circular."
  ],
  "smoothness": [
   "Suavidad",
   "regularidad de una función y sus derivadas; influye en el decaimiento espectral."
  ]
 },
 "sampling": {
  "samples": [
   "Frecuencia de muestreo",
   "número de muestras por segundo, en hercios."
  ],
  "aliasing": [
   "Aliasing",
   "señales distintas se vuelven indistinguibles tras el muestreo."
  ],
  "nyquist": [
   "Frecuencia de Nyquist",
   "mitad de la frecuencia de muestreo."
  ],
  "bits": [
   "Cuantización",
   "asignación de amplitudes a un conjunto finito de niveles."
  ],
  "filters": [
   "Filtro antialias",
   "limita la banda antes del muestreo para reducir ambigüedades."
  ],
  "dft": [
   "DFT",
   "transformada discreta de Fourier de un bloque finito de muestras."
  ],
  "moire": [
   "Muaré",
   "patrón de baja frecuencia aparente provocado por superposición o muestreo de tramas."
  ]
 },
 "magnetism": {
  "magnets": [
   "Campo magnético B",
   "magnitud vectorial medida en teslas que interviene en la fuerza sobre cargas móviles."
  ],
  "currents-fields": [
   "Regla de la mano derecha",
   "convención que vincula corriente con sentido del campo alrededor de un hilo."
  ],
  "magnetic-force": [
   "Fuerza magnética",
   "sobre una carga q con velocidad v depende de q y del producto vectorial de v con B."
  ],
  "faraday": [
   "Flujo magnético",
   "integral de la componente normal del campo sobre una superficie orientada."
  ],
  "generators": [
   "Generador",
   "transforma trabajo mecánico en energía eléctrica mediante inducción."
  ],
  "steering": [
   "Radio de giro",
   "radio de la órbita transversal de una partícula cargada en un campo uniforme."
  ],
  "materials": [
   "Dominio magnético",
   "región donde muchos momentos magnéticos tienen una orientación colectiva."
  ]
 },
 "grid": {
  "transmission": [
   "Pérdida resistiva",
   "potencia disipada por una resistencia R al circular corriente I, igual a I²R."
  ],
  "ac": [
   "Valor eficaz",
   "raíz del promedio del cuadrado de la señal en el intervalo apropiado."
  ],
  "balance": [
   "Balance de potencia",
   "igualdad instantánea entre aportes, demanda, pérdidas y cambios de almacenamiento."
  ],
  "safety": [
   "Sobrecorriente",
   "corriente por encima del límite previsto para un elemento o circuito."
  ],
  "threephase": [
   "Fase eléctrica",
   "posición angular dentro del ciclo de una señal periódica."
  ],
  "frequency": [
   "Frecuencia de red",
   "número de ciclos de la tensión alterna por segundo."
  ],
  "ev-charging": [
   "Potencia de carga",
   "energía transferida por unidad de tiempo durante la recarga."
  ]
 },
 "emwaves": {
  "maxwell": [
   "Onda electromagnética",
   "propagación acoplada de campos eléctrico y magnético variables."
  ],
  "spectrum": [
   "c = λf",
   "en vacío c es rapidez de la luz, λ longitud de onda y f frecuencia."
  ],
  "polarisation": [
   "Polarización",
   "describe cómo varía la dirección del campo eléctrico de la onda."
  ],
  "microwaves": [
   "Onda estacionaria",
   "superposición que produce posiciones de amplitud característica fijas."
  ],
  "pressure": [
   "Presión de radiación",
   "fuerza normal por área debida a transferencia de momento de la luz."
  ],
  "radio": [
   "Modulación",
   "variación controlada de una portadora para transportar información."
  ],
  "arrays": [
   "Interferencia de antenas",
   "combinación de contribuciones con fases relativas dependientes de dirección y alimentación."
  ]
 },
 "semiconductors": {
  "bands": [
   "Banda prohibida",
   "intervalo energético sin estados electrónicos permitidos en el modelo de bandas."
  ],
  "doping": [
   "Dopaje",
   "incorporación de impurezas que modifica la concentración de portadores."
  ],
  "diodes": [
   "Polarización directa",
   "tensión aplicada en el sentido que favorece la conducción en la unión."
  ],
  "leds": [
   "Recombinación radiativa",
   "transición de un electrón con un hueco que emite un fotón."
  ],
  "transistors": [
   "Transistor",
   "dispositivo semiconductor que usa una señal de control para regular corriente."
  ],
  "solar": [
   "Par electrón-hueco",
   "portadores resultantes de excitar un electrón dejando un estado vacío."
  ],
  "moore": [
   "Ley de Moore",
   "observación histórica sobre el crecimiento de la integración de transistores."
  ]
 },
 "rotation": {
  "torque": [
   "Momento de fuerza",
   "efecto giratorio medido por el producto vectorial de posición relativa por fuerza."
  ],
  "center-mass": [
   "Centro de masas",
   "promedio de posiciones ponderado por la masa de cada parte."
  ],
  "inertia": [
   "Inercia rotacional",
   "suma o integral de masa por distancia al eje al cuadrado."
  ],
  "angular-momentum": [
   "Momento angular",
   "magnitud vectorial que se conserva cuando el momento externo neto es nulo."
  ],
  "flywheels": [
   "Energía rotacional",
   "para un eje fijo vale un medio de la inercia por la velocidad angular al cuadrado."
  ],
  "rolling": [
   "Rodadura sin deslizamiento",
   "el punto de contacto tiene velocidad relativa nula respecto a la superficie."
  ],
  "ladder": [
   "Equilibrio estático",
   "requiere sumas nulas de fuerzas y momentos."
  ]
 },
 "gyroscopes": {
  "vector": [
   "Eje de giro",
   "dirección instantánea de rotación; el momento angular no siempre es paralelo a él en cualquier cuerpo."
  ],
  "precession": [
   "Precesión",
   "cambio de orientación del eje o del momento angular alrededor de otra dirección."
  ],
  "earth": [
   "Precesión terrestre",
   "variación lenta de la orientación del eje de rotación."
  ],
  "stability": [
   "Eje principal",
   "dirección para la que momento angular y velocidad angular son paralelos en rotación pura."
  ],
  "bikes": [
   "Estabilidad dinámica",
   "comportamiento de pequeñas perturbaciones durante el movimiento."
  ],
  "gyrotech": [
   "Rueda de reacción",
   "dispositivo interno que intercambia momento angular con un vehículo espacial."
  ],
  "spin-limit": [
   "Límite de giro",
   "umbral en que fuerzas restauradoras o resistencia material ya no sostienen la rotación."
  ]
 },
 "complex": {
  "imaginary": [
   "Unidad imaginaria i",
   "número cuyo cuadrado es −1."
  ],
  "complex-plane": [
   "Módulo",
   "distancia desde el origen al punto que representa el número complejo."
  ],
  "rotation": [
   "Argumento",
   "ángulo que forma el número con el eje real positivo, definido salvo vueltas completas."
  ],
  "euler": [
   "Fórmula de Euler",
   "e elevado a iθ equivale a cos θ + i sen θ para θ real."
  ],
  "roots-unity": [
   "Raíz n-ésima de la unidad",
   "complejo cuya potencia n vale uno."
  ],
  "winding": [
   "Índice de una curva",
   "número orientado de vueltas alrededor de un punto que la curva no toca."
  ],
  "maps": [
   "Mapa complejo",
   "función que transforma puntos del plano complejo en otros puntos."
  ]
 },
 "linalg": {
  "span": [
   "Espacio generado",
   "conjunto de todas las combinaciones lineales de los vectores dados."
  ],
  "composition": [
   "Composición matricial",
   "producto que representa aplicar dos transformaciones en un orden concreto."
  ],
  "inverses": [
   "Matriz inversa",
   "transformación que deshace la original en ambos sentidos."
  ],
  "eigen": [
   "Autovalor λ",
   "factor de escala de un autovector no nulo v bajo A, expresado Av = λv."
  ],
  "applications": [
   "Modo dominante",
   "componente asociada a un autovalor de gran magnitud en iteraciones de una matriz."
  ],
  "leastsquares": [
   "Residuo",
   "diferencia entre una observación y el valor que predice el ajuste."
  ],
  "svd": [
   "Valor singular",
   "factor de escala no negativo de una dirección principal de una transformación."
  ]
 },
 "groups": {
  "symmetries": [
   "Simetría",
   "transformación invertible que deja el objeto completo invariante."
  ],
  "combining": [
   "Composición",
   "aplicar una transformación después de otra."
  ],
  "what-is-a-group": [
   "Elemento identidad",
   "elemento que combinado con cualquiera lo deja sin cambio."
  ],
  "lagrange": [
   "Orden de un grupo finito",
   "número de sus elementos."
  ],
  "nature": [
   "Invariancia",
   "conservación de una propiedad bajo una familia de transformaciones."
  ],
  "cyclic": [
   "Grupo cíclico",
   "todos sus elementos se obtienen repitiendo un generador y su inverso."
  ],
  "burnside": [
   "Órbita",
   "elementos que se obtienen entre sí por las simetrías consideradas."
  ]
 },
 "primes": {
  "counting": [
   "Función contadora de primos",
   "número de primos menores o iguales a una cota dada."
  ],
  "gaps": [
   "Brecha prima",
   "diferencia entre dos primos consecutivos."
  ],
  "goldbach": [
   "Conjetura",
   "afirmación propuesta que todavía requiere demostración general."
  ],
  "riemann": [
   "Cero no trivial",
   "valor donde se anula la función zeta dentro de la franja crítica."
  ],
  "spiral": [
   "Espiral de Ulam",
   "disposición en espiral de enteros usada para visualizar posiciones de primos."
  ],
  "squares": [
   "Suma de dos cuadrados",
   "representación de un entero como a² + b² con a y b enteros."
  ],
  "testing": [
   "Prueba de primalidad",
   "procedimiento para determinar o evaluar si un entero mayor que uno es primo."
  ]
 },
 "topology": {
  "rubber": [
   "Homeomorfismo",
   "correspondencia continua con inversa continua entre espacios."
  ],
  "mobius": [
   "Banda de Möbius",
   "superficie no orientable que se obtiene al unir una tira con media torsión."
  ],
  "euler-char": [
   "Característica de Euler",
   "número topológico calculable para una descomposición adecuada mediante vértices menos aristas más caras."
  ],
  "knots": [
   "Equivalencia de nudos",
   "deformación continua en el espacio sin cortar ni atravesar la cuerda."
  ],
  "hairy-ball": [
   "Campo tangente",
   "asigna a cada punto de la superficie un vector en su plano tangente."
  ],
  "gluing": [
   "Identificación",
   "construcción que trata puntos de bordes especificados como un mismo punto."
  ],
  "fixedpoint": [
   "Punto fijo",
   "punto que una función transforma en sí mismo."
  ]
 },
 "computability": {
  "machines": [
   "Máquina de Turing",
   "modelo con cinta, cabezal, estado y reglas locales de transición."
  ],
  "programming": [
   "Configuración",
   "estado, posición del cabezal y contenido relevante de la cinta."
  ],
  "universal": [
   "Universalidad",
   "capacidad de simular cualquier máquina del modelo mediante descripciones codificadas."
  ],
  "halting": [
   "Decidible",
   "existe un algoritmo que siempre termina con la respuesta correcta para toda entrada válida."
  ],
  "beaver": [
   "Castor atareado",
   "máximo de una medida de actividad entre máquinas de tamaño dado que se detienen."
  ],
  "automata": [
   "Autómata finito",
   "máquina con conjunto finito de estados sin memoria auxiliar ilimitada."
  ],
  "dominoes": [
   "Teselación del plano",
   "cobertura infinita mediante piezas permitidas que cumplen reglas de compatibilidad."
  ]
 },
 "distributions": {
  "random-variables": [
   "Variable aleatoria",
   "asigna un número a cada resultado del experimento."
  ],
  "binomial": [
   "Binomial",
   "distribución del número de éxitos en n ensayos independientes de igual probabilidad p."
  ],
  "poisson": [
   "Tasa Poisson",
   "número esperado de sucesos por unidad de intervalo en un proceso homogéneo."
  ],
  "waiting": [
   "Falta de memoria",
   "la espera restante condicionada a seguir esperando mantiene su distribución."
  ],
  "large-numbers": [
   "Media muestral",
   "suma de observaciones dividida por su número."
  ],
  "coupons": [
   "Coleccionista de cupones",
   "modelo de extracciones repetidas hasta obtener todos los tipos."
  ],
  "records": [
   "Récord",
   "observación que supera a todas las anteriores según el criterio fijado."
  ]
 },
 "randomwalks": {
  "walk": [
   "Caminata aleatoria",
   "posición que cambia por pasos determinados mediante reglas probabilísticas."
  ],
  "ruin": [
   "Barrera absorbente",
   "posición que termina el recorrido o retiene al proceso."
  ],
  "brownian": [
   "Movimiento browniano",
   "modelo continuo de fluctuaciones aleatorias con incrementos característicos."
  ],
  "polya": [
   "Recurrencia",
   "retorno al estado de partida con probabilidad uno."
  ],
  "leads": [
   "Tiempo de ocupación",
   "tiempo o fracción de pasos pasados en una región."
  ],
  "harmonic": [
   "Función armónica discreta",
   "su valor interior coincide con un promedio ponderado de sus vecinos."
  ],
  "shuffling": [
   "Mezcla",
   "acercamiento de la distribución de posiciones u órdenes a la distribución objetivo."
  ]
 },
 "markov": {
  "states": [
   "Estado de Markov",
   "resumen de la información necesaria para distribuir el paso siguiente."
  ],
  "matrices": [
   "Matriz de transición",
   "probabilidades de pasar de cada estado a cada destino en un paso."
  ],
  "longrun": [
   "Distribución estacionaria",
   "distribución que queda igual tras aplicar la transición."
  ],
  "settle": [
   "Periodicidad",
   "restricción de los tiempos de retorno a patrones de múltiplos."
  ],
  "absorbing": [
   "Tiempo de absorción",
   "número de pasos hasta alcanzar por primera vez un estado absorbente."
  ],
  "patterns": [
   "Prefijo relevante",
   "parte inicial del patrón objetivo que coincide con el final observado."
  ],
  "pagerank": [
   "PageRank",
   "distribución estacionaria de un modelo de navegación con enlaces y saltos."
  ],
  "text": [
   "Orden del modelo",
   "cantidad de contexto previo que condiciona la próxima predicción."
  ]
 },
 "inference": {
  "hypothesis": [
   "Hipótesis nula",
   "modelo de referencia bajo el que se calcula la distribución de la prueba."
  ],
  "multiple": [
   "Error de tipo I",
   "rechazar una hipótesis nula que es verdadera."
  ],
  "regression": [
   "Regresión a la media",
   "al seleccionar observaciones extremas con ruido, una segunda medición suele ser menos extrema en promedio."
  ],
  "ab-testing": [
   "Asignación aleatoria",
   "reparto de casos por azar entre condiciones del experimento."
  ],
  "confidence": [
   "Intervalo de confianza",
   "intervalo producido por un procedimiento con cobertura frecuentista especificada."
  ],
  "bayesian": [
   "Posterior",
   "distribución actualizada al combinar previa y verosimilitud."
  ],
  "bootstrap": [
   "Bootstrap",
   "aproximación de variabilidad mediante remuestras de los datos observados."
  ]
 },
 "statmech": {
  "microstates": [
   "Macroestado",
   "descripción agregada que admite múltiples configuraciones microscópicas."
  ],
  "boltzmann": [
   "Factor de Boltzmann",
   "peso relativo proporcional a exp(−E/kT), con energía E, constante de Boltzmann k y temperatura absoluta T."
  ],
  "speeds": [
   "Distribución de rapidez",
   "especifica qué fracción de moléculas se encuentra en cada intervalo de rapidez."
  ],
  "equipartition": [
   "Equipartición",
   "reparto medio de energía entre grados cuadráticos clásicos bajo equilibrio térmico."
  ],
  "einstein": [
   "Multiplicidad",
   "número de microestados compatibles con la descripción macroscópica."
  ],
  "ising": [
   "Espín de Ising",
   "variable de dos estados que interactúa con sus vecinas en el modelo."
  ],
  "landauer": [
   "Borrado lógico",
   "operación que lleva estados de información distintos a un mismo resultado estándar."
  ]
 },
 "relativity": {
  "speed-limit": [
   "Marco inercial",
   "sistema de referencia en el que un cuerpo libre mantiene velocidad constante."
  ],
  "time-dilation": [
   "Tiempo propio",
   "tiempo medido por un reloj que recorre la trayectoria entre los dos sucesos."
  ],
  "length-contraction": [
   "Longitud propia",
   "longitud medida en el marco de reposo del objeto."
  ],
  "simultaneity": [
   "Simultaneidad",
   "igualdad de tiempos de dos sucesos según los relojes sincronizados de un marco."
  ],
  "emc2": [
   "E₀ = mc²",
   "E₀ es energía de reposo, m masa y c rapidez de la luz en vacío."
  ],
  "doppler": [
   "Corrimiento Doppler",
   "cambio de frecuencia recibida asociado al movimiento relativo."
  ],
  "momentum": [
   "Factor de Lorentz",
   "factor relativista que crece al acercarse la rapidez a c."
  ]
 },
 "spacetime": {
  "diagrams": [
   "Línea de universo",
   "sucesión de sucesos que representa la historia de un objeto."
  ],
  "interval": [
   "Intervalo",
   "combinación invariante de separación espacial y temporal entre dos sucesos."
  ],
  "cones": [
   "Cono de luz",
   "conjunto de direcciones nulas y frontera de la región causal."
  ],
  "velocities": [
   "Composición relativista",
   "regla para transformar velocidades entre marcos sin alterar la invariancia de c."
  ],
  "twins": [
   "Trayectoria temporal",
   "recorrido de un objeto material a lo largo del cual se acumula tiempo propio."
  ],
  "rocket": [
   "Aceleración propia",
   "aceleración que registra un acelerómetro que acompaña al viajero."
  ],
  "ladder": [
   "Contracción longitudinal",
   "diferencia entre longitud en movimiento y longitud propia medida con simultaneidad en cada marco."
  ]
 },
 "blackholes": {
  "equivalence": [
   "Equivalencia local",
   "relación entre efectos de aceleración y gravedad en una región suficientemente pequeña."
  ],
  "time": [
   "Dilatación gravitatoria",
   "diferencia de ritmo entre relojes asociada a su situación gravitatoria."
  ],
  "curvature": [
   "Desviación geodésica",
   "aceleración relativa de trayectorias libres cercanas debida a la curvatura."
  ],
  "black-holes": [
   "Horizonte de sucesos",
   "frontera causal del conjunto de sucesos que pueden comunicarse con el exterior lejano."
  ],
  "waves": [
   "Onda gravitacional",
   "perturbación propagante de la geometría espaciotemporal."
  ],
  "orbits": [
   "Órbita estable",
   "pequeñas perturbaciones no conducen a alejarse indefinidamente de la trayectoria de referencia."
  ],
  "hawking": [
   "Radiación de Hawking",
   "emisión térmica predicha para un agujero negro por teoría cuántica en espacio-tiempo curvo."
  ]
 },
 "cosmology": {
  "olbers": [
   "Paradoja de Olbers",
   "conflicto entre cielo nocturno oscuro y ciertos modelos eternos, estáticos y llenos de estrellas."
  ],
  "redshift": [
   "Corrimiento z",
   "razón entre longitud de onda observada y emitida menos uno."
  ],
  "cmb": [
   "Fondo cósmico de microondas",
   "radiación relicta observada desde todas direcciones."
  ],
  "darkmatter": [
   "Materia oscura",
   "componente inferida por sus efectos gravitatorios y no identificada por emisión luminosa ordinaria."
  ],
  "darkenergy": [
   "Energía oscura",
   "denominación del componente que en el modelo cosmológico explica la expansión acelerada."
  ],
  "nucleosynthesis": [
   "Nucleosíntesis primordial",
   "formación temprana de núcleos ligeros en el universo caliente."
  ],
  "geometry": [
   "Curvatura espacial",
   "propiedad geométrica que relaciona distancias, ángulos y áreas a gran escala."
  ],
  "fate": [
   "Factor de escala",
   "magnitud que describe el tamaño relativo de separaciones comóviles en el modelo cosmológico."
  ]
 },
 "infinity": {
  "hilbert": [
   "Bijección",
   "emparejamiento uno a uno que cubre ambos conjuntos."
  ],
  "countable": [
   "Numerable",
   "conjunto finito o que puede enumerarse por los naturales según la convención habitual."
  ],
  "diagonal": [
   "Diagonalización",
   "construir un objeto diferente del elemento n en su posición n para cada n."
  ],
  "paradoxes": [
   "Convergencia absoluta",
   "convergencia de la serie de valores absolutos."
  ],
  "square": [
   "Cardinalidad",
   "tamaño de un conjunto según la existencia de biyecciones."
  ],
  "cantorset": [
   "Conjunto de Cantor",
   "intersección de las etapas que retiran repetidamente los tercios centrales abiertos."
  ],
  "cover-rationals": [
   "Recubrimiento",
   "familia de conjuntos cuya unión contiene todos los puntos del conjunto objetivo."
  ]
 },
 "quantum": {
  "photons": [
   "E = hf",
   "energía E de un fotón, frecuencia f y constante de Planck h."
  ],
  "energy-levels": [
   "Nivel de energía",
   "uno de los valores permitidos de energía para el sistema."
  ],
  "duality": [
   "Dualidad",
   "los resultados cuánticos requieren considerar interferencia y detecciones localizadas según el montaje."
  ],
  "uncertainty": [
   "Dispersión cuántica",
   "desviación estándar de los resultados de una medida en un estado preparado."
  ],
  "box": [
   "Caja de potencial",
   "región que confina la partícula e impone condiciones de frontera a su función de onda."
  ],
  "atomsize": [
   "Confinamiento",
   "restricción espacial de un estado que altera la energía cinética típica."
  ],
  "spin": [
   "Espín",
   "momento angular intrínseco con proyecciones cuantizadas."
  ]
 },
 "periodic": {
  "mendeleev": [
   "Periodicidad química",
   "repetición de tendencias al ordenar elementos por número atómico."
  ],
  "shells": [
   "Subcapa",
   "conjunto de orbitales con los mismos números cuánticos principal y angular."
  ],
  "filling": [
   "Principio de Pauli",
   "dos electrones de un átomo no pueden compartir todos sus números cuánticos."
  ],
  "trends": [
   "Energía de ionización",
   "energía para retirar un electrón de una especie gaseosa de referencia."
  ],
  "bonds": [
   "Electronegatividad",
   "tendencia relativa de un átomo a atraer densidad electrónica en un enlace."
  ],
  "heavy": [
   "Efecto relativista",
   "corrección importante en la estructura electrónica de ciertos elementos pesados."
  ],
  "crystals": [
   "Red cristalina",
   "estructura con orden espacial característico en las posiciones de sus componentes."
  ]
 },
 "chirality": {
  "hands": [
   "Enantiómeros",
   "dos formas que son imágenes especulares no superponibles."
  ],
  "centres": [
   "Estereocentro",
   "posición donde intercambiar grupos produce un estereoisómero."
  ],
  "cip": [
   "Prioridad CIP",
   "orden de grupos determinado por reglas de número atómico y desempates sucesivos."
  ],
  "rs": [
   "R/S",
   "descriptor de configuración absoluta asignado tras ordenar prioridades y orientar la menor."
  ],
  "two": [
   "Forma meso",
   "molécula con elementos estereogénicos pero aquiral por su simetría global."
  ],
  "cistrans": [
   "E/Z",
   "descriptor que compara los grupos de mayor prioridad a ambos lados de un doble enlace."
  ],
  "light": [
   "Rotación óptica",
   "giro del plano de polarización al atravesar un medio ópticamente activo."
  ],
  "medicines": [
   "Reconocimiento quiral",
   "interacción diferente de dos enantiómeros con un entorno quiral."
  ]
 },
 "mechanisms": {
  "arrows": [
   "Flecha curva",
   "representa desplazamiento electrónico desde el origen hacia el destino en un esquema."
  ],
  "nucleophiles": [
   "Electrófilo",
   "aceptor de un par electrónico; el nucleófilo es el donante."
  ],
  "sn2": [
   "Concertado",
   "cambios de enlace asociados a un mismo paso elemental sin intermedio separado."
  ],
  "sn1": [
   "Carbocatión",
   "especie con carga positiva formal en un átomo de carbono."
  ],
  "elimination": [
   "Eliminación",
   "cambio en que se pierden grupos y puede formarse una unión múltiple."
  ],
  "addition": [
   "Adición",
   "incorporación de grupos a los átomos de un enlace múltiple, reduciendo su multiplicidad."
  ],
  "carbonyl": [
   "Carbonilo",
   "grupo con un carbono unido por enlace doble a oxígeno."
  ],
  "synthesis": [
   "Retrosíntesis",
   "razonamiento conceptual hacia posibles precursores a partir de una estructura objetivo."
  ]
 },
 "spectroscopy": {
  "light": [
   "Transición espectroscópica",
   "cambio entre estados cuya diferencia de energía coincide con la radiación intercambiada."
  ],
  "beer": [
   "A = εlc",
   "absorbancia A, absortividad molar ε, longitud de recorrido l y concentración c en unidades coherentes."
  ],
  "ir": [
   "Banda infrarroja",
   "intervalo de absorción correspondiente a vibraciones moleculares activas."
  ],
  "mass": [
   "m/z",
   "relación entre masa de un ion y su número de cargas."
  ],
  "nmr-env": [
   "Entorno químico",
   "condiciones electrónicas locales que distinguen o hacen equivalentes núcleos."
  ],
  "nmr-shift": [
   "Integración RMN",
   "área de señal que, bajo condiciones apropiadas, refleja número relativo de núcleos."
  ],
  "nmr-split": [
   "Multiplete",
   "grupo de líneas por acoplamiento entre espines."
  ],
  "solve": [
   "Restricción estructural",
   "condición que debe cumplir una propuesta para concordar con un dato experimental."
  ]
 },
 "drugs": {
  "binding": [
   "Unión reversible",
   "asociación de moléculas que puede deshacerse en equilibrio."
  ],
  "affinity": [
   "Constante de disociación",
   "mide el equilibrio entre complejo unido y componentes libres en el modelo especificado."
  ],
  "dose": [
   "Potencia",
   "concentración o dosis necesaria para un efecto definido; eficacia se refiere al efecto alcanzable."
  ],
  "lipinski": [
   "Regla de cinco",
   "heurística sobre propiedades moleculares asociadas a absorción oral en ciertos compuestos."
  ],
  "pk": [
   "Exposición",
   "contacto con una concentración a lo largo del tiempo, resumible mediante el área bajo la curva."
  ],
  "inhibitors": [
   "Inhibición",
   "disminución de actividad enzimática bajo las condiciones de la medición."
  ],
  "discovery": [
   "Validación",
   "obtener evidencia independiente de que un resultado inicial refleja el efecto propuesto."
  ]
 },
 "quantumcomp": {
  "qubit": [
   "Cúbit",
   "sistema de dos niveles cuyo estado determina probabilidades al medir en una base elegida."
  ],
  "gates": [
   "Puerta cuántica",
   "transformación unitaria en el modelo ideal de circuito."
  ],
  "entangle": [
   "Entrelazamiento",
   "correlación cuántica de un estado conjunto que no se describe como mezcla de estados producto."
  ],
  "algorithms": [
   "Interferencia",
   "combinación de amplitudes que puede reforzar o suprimir resultados."
  ],
  "bb84": [
   "Base de medida",
   "conjunto de estados de referencia cuya elección determina los posibles resultados proyectados."
  ],
  "errors": [
   "Síndrome de error",
   "información de comprobación que ayuda a diagnosticar perturbaciones sin leer el valor lógico."
  ],
  "shor": [
   "Periodo modular",
   "entero positivo que hace repetirse una potencia en aritmética modular."
  ]
 },
 "lasers": {
  "levels": [
   "Inversión de población",
   "distribución de estados que permite ganancia neta por emisión estimulada en una transición apropiada."
  ],
  "stimulated": [
   "Emisión estimulada",
   "emisión inducida por el campo incidente hacia el modo correspondiente."
  ],
  "beams": [
   "Coherencia",
   "estabilidad de las relaciones de fase entre puntos o tiempos de un campo."
  ],
  "applications": [
   "Interferometría",
   "medición mediante cambios en el patrón de superposición de ondas."
  ],
  "modes": [
   "Modo de cavidad",
   "patrón de campo compatible con las condiciones de contorno y fase."
  ],
  "interferometry": [
   "Camino óptico",
   "recorrido ponderado por el índice de refracción del medio."
  ],
  "focusing": [
   "Apertura efectiva",
   "extensión del campo que contribuye a formar el foco, relevante para la difracción."
  ]
 },
 "nuclear": {
  "nucleus": [
   "Isótopos",
   "núcleos del mismo elemento con igual número de protones y diferente número de neutrones."
  ],
  "radiation": [
   "Emisión gamma",
   "pérdida de energía nuclear mediante un fotón sin cambio de número másico ni atómico."
  ],
  "half-life": [
   "Semivida",
   "intervalo en que el número medio de núcleos sin desintegrar se reduce a la mitad."
  ],
  "binding": [
   "Defecto de masa",
   "diferencia entre masas de componentes libres y sistema ligado, relacionada con la energía de enlace."
  ],
  "fission-fusion": [
   "Fusión",
   "unión de núcleos ligeros; fisión: división de un núcleo en fragmentos."
  ],
  "safety": [
   "Actividad",
   "desintegraciones por segundo, medida en becquereles; dosis absorbida: energía por masa, medida en grays."
  ],
  "reactor": [
   "Ciclo térmico",
   "proceso que permite convertir parte del calor recibido en trabajo mecánico."
  ]
 },
 "particles": {
  "quarks": [
   "Quark de valencia",
   "constituyente que determina números cuánticos netos del hadrón en el modelo de quarks."
  ],
  "standard-model": [
   "Leptón",
   "familia que incluye electrones y neutrinos y no participa en la interacción fuerte."
  ],
  "four-forces": [
   "Interacción fundamental",
   "mecanismo básico de interacción como gravitación, electromagnetismo, fuerte o débil."
  ],
  "antimatter": [
   "Antipartícula",
   "tiene la misma masa y números cuánticos aditivos opuestos cuando corresponda."
  ],
  "colliders": [
   "Centro de masas",
   "marco donde la cantidad de movimiento total del sistema es cero."
  ],
  "higgs": [
   "Bosón de Higgs",
   "excitación del campo de Higgs en el modelo estándar."
  ],
  "tracks": [
   "Traza",
   "reconstrucción del paso de una partícula a partir de señales depositadas en el detector."
  ]
 }
};
