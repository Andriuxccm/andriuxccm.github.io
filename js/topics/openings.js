import { aperturas } from './relatividad-general.js';
// Casos de entrada escritos para cada tema, identificados por su curso y lección de origen.
export const openings = {
 'relatividad-general':aperturas,
 "ratios": {
  "fractions": [
   "Dos pizzas iguales: comes media de una y dos cuartos de otra. ¿Has comido más de la segunda?",
   "No. Divide cada mitad en dos trozos iguales: ambos platos ocupan dos de cuatro partes. Si cambias el tamaño de una pizza, la comparación de cantidades cambia."
  ],
  "ratios": [
   "Una mezcla lleva dos vasos de agua por uno de zumo. ¿Es zumo la mitad de la mezcla?",
   "No. Cuenta los tres vasos del total. Uno de tres es zumo; uno de dos compara el zumo únicamente con el agua."
  ],
  "proportional": [
   "Tres entradas cuestan 18 €. ¿Podemos asegurar que seis cuestan 36 €?",
   "Solo si el precio por entrada permanece fijo. Divide 18 entre 3 y multiplica por 6. Un descuento por grupo rompería esa proporcionalidad."
  ],
  "inverse": [
   "Dos grifos idénticos llenan juntos un depósito vacío en seis horas. ¿Cuánto tarda uno?",
   "Doce horas. Un solo grifo entrega la mitad de agua por hora: necesita el doble de tiempo para llenar el mismo depósito."
  ],
  "scale": [
   "En un plano a escala 1:200 una mesa mide 1 cm. ¿Cuánto mide en realidad?",
   "200 cm, es decir, 2 m. Convierte la longitud del plano a la misma unidad antes de aplicar el factor."
  ],
  "percent": [
   "En un grupo de 20 personas, cinco llevan gafas. ¿Qué representa el 100 %?",
   "Las 20 personas. Cinco de veinte equivalen a una cuarta parte; al expresar esa fracción sobre cien obtienes el 25 %."
  ],
  "percent-change": [
   "Una mochila baja de 80 € a 60 €. ¿Qué cantidad sirve de referencia para calcular la rebaja?",
   "Los 80 € iniciales. La diferencia es 20 € y 20 dividido entre 80 da un descuento del 25 %."
  ],
  "interest": [
   "Dos cuentas parten de 100 € al 10 % anual. Una reinvierte los intereses y la otra los retira. ¿Cuándo empiezan a diferir los intereses anuales?",
   "El segundo año. El primero ambas generan 10 €. Después una calcula el 10 % sobre 110 € y la otra sobre 100 €."
  ],
  "percent-traps": [
   "Una aprobación pasa del 40 % al 50 %. ¿Ha aumentado un 10 % respecto a su valor inicial?",
   "Ha ganado 10 puntos porcentuales. El aumento relativo es 10 dividido entre 40: un 25 %."
  ]
 },
 "powers": {
  "exponent-rules": [
   "Multiplicas dos grupos de tres doses: ¿cuántos factores 2 aparecen en total?",
   "Seis. Escribe ambos productos seguidos. Al multiplicar potencias de igual base sumas los exponentes."
  ],
  "doubling": [
   "Una hoja se duplica cinco veces. ¿Tienes diez hojas?",
   "Tienes 32. Empieza con una y recorre cinco saltos: 2, 4, 8, 16, 32. Cada salto multiplica el grupo entero."
  ],
  "roots": [
   "Un cuadrado tiene 49 baldosas iguales dispuestas en filas completas. ¿Cuántas hay en cada lado?",
   "Siete. Buscas el número que multiplicado por sí mismo da 49; la longitud se toma positiva."
  ],
  "estimate-roots": [
   "Sin calculadora, ¿entre qué enteros queda la raíz cuadrada de 50?",
   "Entre 7 y 8: sus cuadrados son 49 y 64. Como 50 está muy cerca de 49, la raíz estará cerca de 7."
  ],
  "scientific": [
   "Una medida vale 0,00042 m. ¿El exponente de diez será positivo o negativo?",
   "Negativo. Parte de 4,2 y desplaza la coma cuatro lugares a la izquierda: 4,2 por diez elevado a menos cuatro."
  ],
  "powers-of-ten": [
   "Pasas de un millón a mil millones. ¿Cuántos saltos de factor diez das?",
   "Tres: diez millones, cien millones y mil millones. Compara los exponentes 6 y 9."
  ],
  "fermi": [
   "Quieres estimar las sillas de un cine cerrado. ¿Qué dos recuentos aproximados te servirían?",
   "Estima filas y plazas por fila y multiplícalas. Si las salas difieren, calcula cada tipo por separado y declara tu supuesto."
  ]
 },
 "units": {
  "si": [
   "Una persona anota «el pasillo mide 12». ¿Qué falta para interpretar la medida?",
   "La unidad. Doce metros y doce centímetros describen longitudes muy distintas. Una medida combina un valor con una unidad."
  ],
  "conversions": [
   "Un tramo mide 1,4 km. Al expresarlo en metros, ¿cambia la distancia?",
   "No. Cada kilómetro contiene mil metros; el mismo tramo recibe el valor numérico 1400."
  ],
  "dimensions": [
   "¿Podrías sumar directamente 8 metros y 3 segundos para obtener una velocidad?",
   "No. Para una rapidez necesitas longitud dividida entre tiempo. Las unidades permiten descartar una operación incluso antes de calcular."
  ],
  "temperature": [
   "Hoy la temperatura pasa de 10 °C a 20 °C. ¿Se duplica la temperatura absoluta?",
   "No. La escala Celsius tiene un cero desplazado. Un cambio de 10 °C son 10 K, pero las razones de temperaturas absolutas requieren kelvin."
  ],
  "square-cube": [
   "Duplicas todas las aristas de una caja. ¿Necesitas el doble de cartón para su superficie?",
   "Necesitas cuatro veces la superficie. Cada cara duplica dos longitudes; el volumen, en cambio, multiplica tres factores y crece ocho veces."
  ],
  "sigfigs": [
   "Una regla solo distingue milímetros. ¿Puedes justificar seis decimales en centímetros?",
   "No a partir de esa lectura. Las cifras comunicadas deben reflejar la resolución y la incertidumbre de la medición."
  ],
  "uncertainty": [
   "Dos mediciones dan 10,0 ± 0,2 cm y 10,1 ± 0,2 cm. ¿Demuestran un cambio real?",
   "Sus intervalos se solapan. La diferencia observada puede ser compatible con la incertidumbre; hace falta más información para afirmar un cambio."
  ]
 },
 "algebra": {
  "order": [
   "En 3 + 2 × 5, ¿qué harías primero y qué cambiarían unos paréntesis?",
   "Multiplica 2 por 5 y suma 3: sale 13. Si agrupas 3 + 2 primero, obtienes 25. Los paréntesis cambian la operación agrupada."
  ],
  "letters": [
   "Una entrada cuesta p euros. ¿Qué significa 3p y qué dato necesitas para dar un precio numérico?",
   "Es el coste de tres entradas al mismo precio unitario. Necesitas el valor de p; la expresión ya describe la relación sin ese valor."
  ],
  "terms": [
   "Tienes tres bolsas iguales y dos fichas sueltas. ¿Puedes escribir que son cinco bolsas?",
   "No. Si cada bolsa contiene x fichas, el total es 3x + 2. Solo se reúnen directamente términos con la misma parte literal."
  ],
  "distributive": [
   "Hay cuatro cajas con una manzana roja y dos verdes cada una. ¿Cómo puedes contar por colores?",
   "Distribuye el factor cuatro entre ambos sumandos: cuatro rojas y ocho verdes. El total coincide con cuatro grupos de tres."
  ],
  "brackets": [
   "Un rectángulo mide (x + 2) de ancho y (x + 3) de alto. Si dibujas una línea en cada lado donde termina x, ¿qué áreas aparecen?",
   "Quedan cuatro rectángulos: x², 3x, 2x y 6. Al sumarlos obtienes x² + 5x + 6. Cada término de un paréntesis se ha multiplicado por cada término del otro."
  ],
  "patterns": [
   "Una fila de cuadrados contiguos usa 4, 7 y 10 palitos. ¿Qué explica que el siguiente aumento sea de tres?",
   "Cada cuadrado nuevo comparte un lado con el anterior. El dibujo justifica la regla; los tres primeros números por sí solos permiten otras continuaciones."
  ],
  "tricks": [
   "Piensa un número, duplícalo, suma seis, divide entre dos y resta el inicial. ¿Por qué siempre sale tres?",
   "Llama x al inicial. Tras dividir tienes x + 3. Restar x cancela la parte que dependía de la elección."
  ],
  "identities": [
   "¿Basta comprobar con x = 1 que dos expresiones son idénticas?",
   "No. Por ejemplo, x y x al cuadrado coinciden en 1 y difieren en 2. Una identidad exige igualdad en todo su dominio."
  ]
 },
 "equations": {
  "balance-scales": [
   "Una balanza está equilibrada y quitas dos pesas solo del lado izquierdo. ¿Qué operación conserva la igualdad?",
   "Quita el mismo peso de ambos lados. Esa es la razón para aplicar la misma operación a ambos miembros de una ecuación."
  ],
  "undoing": [
   "Una máquina multiplica por tres y luego suma dos. Sale 17. ¿Qué deshaces primero?",
   "Resta dos antes de dividir por tres. Queda 15 y la entrada era 5. Pásala por la máquina para comprobarlo."
  ],
  "writing-equations": [
   "Un viaje cobra 4 € de salida y 2 € por kilómetro. Pagas 18 €. ¿Qué representa la incógnita?",
   "Los kilómetros. Escribe 4 + 2x = 18, resta cuatro y divide por dos. Siete kilómetros reproducen la factura."
  ],
  "formulas": [
   "El área de un rectángulo es 24 y la altura es 4. ¿Cómo recuperas la base?",
   "Divide área entre altura: 6. Para despejar en general necesitas una altura distinta de cero."
  ],
  "strange-solutions": [
   "Al simplificar una ecuación queda 0 = 0. ¿Significa que la única solución es cero?",
   "No. Si las operaciones fueron equivalentes, todos los valores permitidos satisfacen la igualdad. Una contradicción como 0 = 3 indicaría ausencia de soluciones."
  ],
  "two-scales": [
   "Dos bolsas y una ficha pesan 11 unidades; una bolsa y una ficha pesan 6. ¿Qué descubres al comparar?",
   "Restar las dos igualdades elimina la ficha y deja una bolsa de peso 5. Sustituye para hallar que la ficha pesa 1."
  ],
  "lines-cross": [
   "Dos tarifas se cruzan en el punto (5, 12) de una gráfica con kilómetros y euros. ¿Qué significa?",
   "A los cinco kilómetros ambas cuestan doce euros. Fuera del cruce debes comparar las alturas correspondientes al mismo kilometraje."
  ],
  "inequalities": [
   "¿Al multiplicar ambos lados de 2 < 5 por menos tres queda el mismo sentido?",
   "No. Los resultados son menos seis y menos quince; menos seis es mayor. La multiplicación negativa invierte el orden."
  ]
 },
 "motion": {
  "position": [
   "Una persona termina a tres metros del origen tras caminar diez metros. ¿Cuál es su posición final?",
   "La coordenada depende del lado: puede ser +3 o −3 m en una recta orientada. La distancia recorrida no fija por sí sola el signo."
  ],
  "velocity": [
   "Caminas diez metros hacia el este y vuelves en diez segundos al inicio. ¿Tu velocidad media es cero?",
   "Sí, porque el desplazamiento total es cero. La rapidez media usa los veinte metros recorridos y vale 2 m/s."
  ],
  "acceleration": [
   "Un ciclista pasa de 2 a 8 m/s en tres segundos. ¿Qué mide la aceleración media?",
   "El cambio de velocidad por unidad de tiempo: 6 dividido entre 3 da 2 m/s². No es la velocidad final."
  ],
  "kinematics-equations": [
   "Un carrito parte del reposo con aceleración constante de 2 m/s². ¿Recorre dos metros durante cada segundo?",
   "No. Su rapidez crece. En los primeros dos segundos su velocidad media es 2 m/s y recorre cuatro metros."
  ],
  "free-fall": [
   "Dos bolas de masa distinta se sueltan juntas en vacío. ¿Cuál llega antes desde la misma altura?",
   "Llegan juntas si tienen la misma velocidad inicial y el mismo campo gravitatorio. La masa no cambia esa aceleración."
  ],
  "projectiles": [
   "Una pelota sale horizontalmente de una mesa. ¿Qué dato determina el tiempo de caída si ignoramos el aire?",
   "La altura, junto con la gravedad y velocidad vertical inicial nula. La velocidad horizontal determina cuánto avanza durante ese tiempo."
  ],
  "stopping": [
   "Duplicas la velocidad de un vehículo con el mismo tiempo de reacción. ¿Qué parte de la distancia de parada se duplica?",
   "La recorrida durante la reacción. Con desaceleración de frenado constante, la distancia de frenado crece con el cuadrado de la velocidad."
  ],
  "relative": [
   "En un tren que avanza a 20 m/s caminas a 1 m/s hacia atrás. ¿A qué velocidad avanzas respecto al suelo?",
   "A 19 m/s hacia delante. Declara el sentido positivo y suma las velocidades con sus signos."
  ]
 },
 "geometry": {
  "angles-lines": [
   "Dos rectas se cruzan. Si un ángulo mide 35 grados, ¿qué mide el opuesto por el vértice?",
   "35 grados. Ambos completan 180 grados con el mismo ángulo adyacente."
  ],
  "triangle-sum": [
   "Un triángulo plano tiene dos ángulos de 40 y 65 grados. ¿Qué mide el tercero?",
   "75 grados. Resta ambos de 180 y comprueba la suma. No hace falta conocer los lados."
  ],
  "area-rearranging": [
   "Cortas un paralelogramo y trasladas un triángulo para formar un rectángulo. ¿Qué altura usas para el área?",
   "La perpendicular a la base. El corte conserva el área; el lado inclinado no mide esa separación."
  ],
  "pythagoras": [
   "Una escalera de 5 m apoya su pie a 3 m de una pared vertical. ¿A qué altura llega?",
   "La escalera es la hipotenusa. Restar 9 de 25 da 16; la altura positiva es 4 m."
  ],
  "circles": [
   "Dos ruedas tienen radios en razón dos a uno. ¿En qué razón están sus circunferencias y sus áreas?",
   "Las circunferencias están en razón dos a uno y las áreas cuatro a uno. El radio aparece al cuadrado solo en el área."
  ],
  "scaling": [
   "Una copia de un plano triplica todas las longitudes. ¿Cómo cambia la superficie de una habitación dibujada?",
   "Se multiplica por nueve. Una dimensión horizontal y otra vertical aportan cada una un factor tres."
  ],
  "transformations": [
   "Una flecha se refleja en un espejo. ¿Qué se conserva y qué puede cambiar?",
   "Se conservan distancias y ángulos; se invierte la orientación. Compruébalo marcando tres puntos ordenados en la flecha."
  ],
  "congruence": [
   "Dos triángulos tienen los mismos tres ángulos. ¿Tienen necesariamente iguales todos los lados?",
   "No. Pueden ser copias a escalas distintas. Los ángulos determinan semejanza, no congruencia."
  ],
  "coordinates": [
   "Desde (−2, 3) avanzas cuatro unidades a la derecha y una abajo. ¿Dónde terminas?",
   "En (2, 2). La primera coordenada aumenta cuatro y la segunda disminuye uno."
  ]
 },
 "forces": {
  "inertia": [
   "Un disco se desliza sin rozamiento. ¿Qué fuerza necesita para mantener su velocidad?",
   "Ninguna fuerza neta. Cambiar la velocidad requiere fuerza; mantenerla, no."
  ],
  "f-ma": [
   "Empujas dos carros con igual fuerza neta. Uno tiene el doble de masa. ¿Cuál acelera más?",
   "El ligero. Divide la fuerza neta entre la masa: duplicar la masa reduce la aceleración a la mitad."
  ],
  "action-reaction": [
   "Una mano empuja una pared. ¿Se cancelan ambas fuerzas en el diagrama de la mano?",
   "No. Una actúa sobre la pared y la otra sobre la mano. Dibuja un diagrama por cuerpo."
  ],
  "weight-normal": [
   "Un ascensor acelera hacia arriba. ¿Qué marca una báscula respecto al peso habitual?",
   "Una fuerza normal mayor. La diferencia entre normal y peso produce la aceleración ascendente."
  ],
  "friction": [
   "Una caja no se mueve al empujarla suavemente. ¿El rozamiento estático alcanza ya su máximo?",
   "No necesariamente. Se ajusta al empuje hasta alcanzar su límite."
  ],
  "inclines": [
   "Una caja descansa en una rampa. ¿Qué componente del peso tiende a hacerla bajar?",
   "La paralela a la superficie. La componente perpendicular modifica la fuerza normal."
  ],
  "springs": [
   "Estiras un muelle ideal el doble dentro de su rango elástico. ¿Qué cambia?",
   "La fuerza restauradora se duplica y apunta hacia el equilibrio."
  ],
  "pulleys": [
   "Dos tramos verticales de una cuerda ideal sostienen una carga. ¿Qué sumas para hallar el soporte total?",
   "Las dos tensiones ascendentes. Cuenta tramos unidos a la carga, no poleas dibujadas."
  ],
  "equilibrium": [
   "Una barra tiene fuerza neta nula. ¿Puede empezar a girar?",
   "Sí. Dos fuerzas opuestas con líneas de acción distintas forman un par. Comprueba también el momento neto."
  ]
 },
 "machines": {
  "levers": [
   "¿Dónde colocarías la mano para abrir una puerta con menos fuerza?",
   "Lejos de la bisagra, empujando perpendicularmente. Aumenta el brazo de palanca."
  ],
  "pulleys": [
   "Una polea fija ideal cambia la dirección del tirón. ¿Reduce siempre a la mitad la fuerza?",
   "No. Cuenta los tramos que sostienen la carga móvil: una polea fija por sí sola no duplica el soporte."
  ],
  "ramps": [
   "Dos rampas ideales alcanzan la misma altura. ¿Qué gana la más larga?",
   "Requiere menos fuerza paralela, a cambio de más distancia. El trabajo contra la gravedad permanece igual."
  ],
  "gears": [
   "Un engranaje de diez dientes mueve otro de treinta. ¿Cuántas vueltas da el grande por vuelta del pequeño?",
   "Un tercio. El mismo número de dientes pasa por el contacto y el sentido se invierte."
  ],
  "efficiency": [
   "Una máquina recibe 100 J y entrega 75 J útiles. ¿Dónde están los otros 25 J?",
   "Se han transferido a otras formas, como calor. El rendimiento útil es del 75 %."
  ],
  "wheel-axle": [
   "¿Por qué una manivela larga facilita girar un eje estrecho?",
   "La fuerza de la mano actúa a mayor distancia del eje y produce más momento."
  ],
  "compound": [
   "Dos etapas ideales multiplican la fuerza por dos y por tres. ¿La ventaja total es cinco?",
   "Es seis: la salida de una alimenta la otra. Multiplica los factores sucesivos."
  ]
 },
 "numbers": {
  "primes": [
   "¿El número uno es primo?",
   "No. Un primo tiene exactamente dos divisores positivos distintos; el uno solo tiene uno."
  ],
  "sieve": [
   "Al cribar hasta 30, ¿por qué puedes empezar a tachar los múltiplos de cinco en 25?",
   "Los anteriores ya tienen un factor menor que cinco y quedaron tachados."
  ],
  "divisibility": [
   "¿Es 123 divisible por tres sin hacer la división larga?",
   "Sí. Sus cifras suman seis, múltiplo de tres. Comprueba dividiendo: 41."
  ],
  "gcd": [
   "Tienes 18 fichas rojas y 24 azules. ¿Cuántos lotes idénticos como máximo puedes formar sin sobrantes?",
   "Seis: el máximo común divisor divide ambas cantidades. Cada lote lleva tres rojas y cuatro azules."
  ],
  "coins": [
   "Con monedas de 4 y 6 unidades, ¿puedes pagar exactamente 7?",
   "No. Cualquier suma de esas monedas es par. El máximo común divisor limita los totales posibles."
  ],
  "modular": [
   "Son las diez en un reloj de doce horas. ¿Qué marca cinco horas después?",
   "Tres. Quince y tres dejan el mismo resto al dividir entre doce."
  ],
  "fermat": [
   "¿Puedes aplicar el pequeño teorema de Fermat con cualquier módulo compuesto?",
   "No como regla general. La hipótesis exige un módulo primo; la forma con exponente p−1 exige además una base no divisible por p."
  ],
  "checkdigits": [
   "Si un dígito de control coincide, ¿garantiza que el código se copió bien?",
   "No. Algunos errores comparten el mismo control. Detectar ciertos cambios no equivale a detectar todos."
  ],
  "codes": [
   "Dos palabras válidas de un código difieren en tres posiciones. ¿Por qué ayuda esa separación?",
   "Una alteración de un símbolo queda más cerca de la palabra original que de la otra. La distancia mínima determina la corrección garantizada."
  ]
 },
 "logic": {
  "truth": [
   "Una frase y su negación: ¿pueden ser ambas verdaderas en lógica clásica?",
   "No. Asigna un valor a la frase y el opuesto a su negación."
  ],
  "if-then": [
   "Si llueve, la calle se moja. La calle está mojada. ¿Prueba que llovió?",
   "No. Un aspersor también podría mojarla. La implicación no garantiza su recíproca."
  ],
  "knights-knaves": [
   "En una isla cada persona siempre dice la verdad o siempre miente. A dice: «B y yo siempre mentimos». ¿Qué puedes deducir?",
   "Si A dijera la verdad, su afirmación lo convertiría en mentiroso. Por tanto A miente. Para que sea falso que ambos mienten, B tiene que decir la verdad."
  ],
  "sets": [
   "Un alumno estudia música y dibujo. ¿Cuántas veces lo cuentas al sumar ambos grupos?",
   "Dos. Para contar la unión una sola vez, resta la intersección."
  ],
  "fallacies": [
   "Después de cambiar el bolígrafo mejoras la nota. ¿Demuestra causalidad?",
   "No. La sucesión temporal admite otras explicaciones, como haber practicado más."
  ],
  "contradiction": [
   "Para demostrar que algo es imposible, ¿qué haces con la hipótesis contraria?",
   "La supones cierta y deduces una contradicción mediante pasos válidos."
  ],
  "induction": [
   "Compruebas una fórmula para el primer entero. ¿Basta para probarla para todos?",
   "Falta demostrar el paso de un entero cualquiera al siguiente; hacen falta base y paso inductivo."
  ],
  "pigeonhole": [
   "Repartes trece cartas entre doce sobres. ¿Puedes garantizar un sobre con dos cartas?",
   "Sí. Si cada sobre contuviera como máximo una, solo cabrían doce."
  ]
 },
 "coding": {
  "sequence": [
   "Un robot gira y después avanza. ¿Obtendría el mismo recorrido si intercambias las órdenes?",
   "No necesariamente. La dirección del movimiento depende de la orientación en ese instante."
  ],
  "bugs": [
   "Un robot falla en su cuarto movimiento. ¿Dónde conviene comparar traza y dibujo?",
   "En el primer estado que difiere del previsto. El error visible al final puede originarse antes."
  ],
  "loops": [
   "Un bucle repite «avanza dos pasos» tres veces. ¿Cuántos pasos recorre?",
   "Seis. Distingue el número de repeticiones del avance en cada una."
  ],
  "turtle": [
   "Una tortuga dibuja un cuadrado. ¿Qué giro exterior necesita en cada esquina?",
   "Noventa grados. Cuatro giros iguales completan una vuelta."
  ],
  "conditions": [
   "Si el camino está libre avanza; si no, gira. ¿Qué se evalúa antes de actuar?",
   "El estado del camino en ese momento. Tras moverse, vuelve a comprobarlo."
  ],
  "mazes": [
   "Dos movimientos dan al mismo cruce. ¿Por qué guardar los lugares visitados?",
   "Permite reconocer bucles y explorar caminos nuevos sin repetir indefinidamente."
  ],
  "variables": [
   "Una variable vale 4 y recibe su valor más 3. ¿Qué contiene después?",
   "Siete. Primero lee el valor anterior y calcula; después guarda el resultado."
  ],
  "counting": [
   "Un contador empieza en cero y aumenta solo al ver rojo. Pasan rojo, azul, rojo. ¿Qué queda?",
   "Dos. No confundas elementos recorridos con elementos que cumplen la condición."
  ],
  "functions": [
   "Una función recibe cinco y devuelve su doble. ¿Necesita conocer el nombre de la variable que llamó a la función?",
   "No. El parámetro recibe el valor; la regla devuelve diez."
  ]
 },
 "puzzles": {
  "backwards": [
   "Una máquina suma tres y duplica. Sale catorce. ¿Cómo recuperas la entrada?",
   "Divide por dos y resta tres: cuatro. Invierte tanto las operaciones como su orden."
  ],
  "invariants": [
   "En cada movimiento cambias dos caras de monedas. ¿Qué propiedad puede impedir una meta?",
   "La paridad del número de caras se conserva. Compara la paridad inicial y final."
  ],
  "patterns": [
   "¿Determinan 2, 4 y 8 un único cuarto término?",
   "No. Duplicar sugiere 16, pero otras reglas coinciden en los tres primeros términos."
  ],
  "pictures": [
   "¿Por qué dibujar una tabla en un acertijo de parejas?",
   "Cada fila y columna representa una opción. Marcar incompatibilidades hace visibles las posibilidades restantes."
  ],
  "crossings": [
   "En un problema de cruces, ¿basta registrar quién está a cada lado?",
   "Incluye también en qué orilla está la barca: dos repartos iguales pueden permitir movimientos distintos."
  ],
  "weighing": [
   "Una balanza puede inclinarse a cada lado o equilibrarse. ¿Cuántos resultados distintos ofrece una pesada?",
   "Tres. Usa esos tres resultados para dividir las hipótesis, no para contar simplemente los objetos."
  ],
  "josephus": [
   "Al eliminar a cada segunda persona en un círculo, ¿por qué importa dónde reanudas la cuenta?",
   "Después de cada eliminación cambia el siguiente participante. Marca el puntero además de los supervivientes."
  ]
 },
 "graphsread": {
  "axes": [
   "Una gráfica arranca el eje vertical en 95. ¿Qué compruebas antes de comparar alturas?",
   "Lee marcas y unidades. Diferencias pequeñas pueden ocupar casi toda la altura visible."
  ],
  "area": [
   "Un pictograma usa cuadrados para comparar dos poblaciones. Si se duplica el lado del segundo cuadrado, ¿cuántas veces mayor parece su superficie?",
   "En su interior caben dos filas de dos cuadrados originales. La superficie se multiplica por cuatro. Para representar el doble de población mediante el área, duplicar el lado exageraría el cambio."
  ],
  "log": [
   "En un eje aparecen 1, 10 y 100 a distancias iguales. ¿Qué representa un paso?",
   "Multiplicar por diez. Un eje logarítmico mantiene iguales las razones, no las diferencias."
  ],
  "risk": [
   "Un riesgo baja de dos casos por mil a uno por mil. ¿Cuáles son las dos reducciones?",
   "Un caso por mil en términos absolutos y la mitad en términos relativos."
  ],
  "scatter": [
   "Una nube de puntos asciende. ¿Puedes concluir que una variable causa la otra?",
   "Solo observas asociación. Un tercer factor o la selección de casos puede explicarla."
  ],
  "rates": [
   "Dos ciudades tienen igual número de accidentes y poblaciones distintas. ¿Qué comparación falta?",
   "Calcula tasas usando denominadores comparables y el mismo periodo."
  ],
  "choosing": [
   "Quieres comparar alturas de cinco personas. ¿Qué representación facilita la comparación?",
   "Barras con una escala común permiten comparar magnitudes; un gráfico circular presupone partes de un total."
  ]
 },
 "functions": {
  "input-output": [
   "Una máquina asigna dos salidas distintas a la misma entrada sin otra condición. ¿Define una función?",
   "No. Fijada la entrada, una función asigna una sola salida."
  ],
  "lines": [
   "Una recta sube seis al avanzar tres. ¿Qué significa su pendiente?",
   "Sube dos unidades por cada unidad horizontal. Divide el cambio vertical entre el horizontal."
  ],
  "transformations": [
   "La gráfica de f sube tres unidades entera. ¿Qué cambia en la expresión?",
   "La salida: sumas tres a f(x). Los valores de entrada permanecen iguales."
  ],
  "composition": [
   "Una máquina suma uno y otra duplica. ¿Importa el orden con entrada tres?",
   "Sí: sumar y duplicar da ocho; duplicar y sumar da siete."
  ],
  "piecewise": [
   "Una tarifa cambia a partir de diez minutos. ¿Cómo decides qué expresión usar justo en diez?",
   "Comprueba qué intervalo incluye la frontera. El valor depende de esa condición explícita."
  ],
  "parabolas": [
   "Una parábola abre hacia abajo. ¿Qué punto buscarías para hallar su valor máximo?",
   "El vértice, si pertenece al dominio. En un dominio restringido revisa también los extremos."
  ],
  "exponential": [
   "Un saldo crece 10 % por periodo. ¿Añades siempre la misma cantidad?",
   "No: multiplicas el saldo actual por 1,10. El aumento absoluto depende del saldo."
  ]
 },
 "optimization": {
  "feasible": [
   "Un plan cumple dos restricciones y viola una tercera. ¿Es factible?",
   "No. Debe pertenecer a la intersección de todas las restricciones."
  ],
  "corners": [
   "Una función lineal alcanza el mismo máximo en los extremos de una arista factible. ¿Qué ocurre entre ellos?",
   "Toda la arista alcanza ese valor por linealidad."
  ],
  "diet": [
   "Dos menús cuestan igual, pero uno no alcanza la proteína mínima. ¿Compiten como soluciones?",
   "Primero descarta el que no cumple las restricciones; después compara costes."
  ],
  "shadow": [
   "Un recurso adicional no mejora el óptimo actual. ¿Qué sugiere su precio sombra local?",
   "Que el valor marginal de esa unidad es cero en el intervalo considerado."
  ],
  "simplex": [
   "En un polígono factible, ¿qué compara el método símplex al pasar a un vértice vecino?",
   "El cambio en el objetivo manteniendo la factibilidad. No cualquier salto geométrico es válido."
  ],
  "knapsack": [
   "Una mochila admite objetos enteros. ¿Está garantizado elegir siempre el mayor valor por kilo?",
   "No. Un objeto puede bloquear una combinación más valiosa; la regla voraz sí tiene otra justificación en el caso fraccionario."
  ],
  "assignment": [
   "Dos personas prefieren la misma tarea. ¿Basta asignar a cada una su opción más barata?",
   "No. Cada tarea tiene una única asignación: compara el coste conjunto de las alternativas válidas."
  ]
 },
 "quadratics": {
  "factoring": [
   "Un rectángulo tiene lados x + 2 y x + 3. ¿De dónde sale el término 5x de su área?",
   "De dos rectángulos auxiliares de áreas 2x y 3x. Al sumar aparece x² + 5x + 6."
  ],
  "completing-square": [
   "Para completar el cuadrado en x² + 6x, ¿qué esquina falta?",
   "Un cuadrado de lado tres y área nueve. Añadir y restar nueve conserva la expresión."
  ],
  "formula": [
   "Dos raíces reales coinciden. ¿Qué ocurre con el discriminante?",
   "Vale cero: el término que distingue ambas ramas desaparece."
  ],
  "polynomials": [
   "Si un polinomio se anula en 2, ¿qué factor conoces?",
   "x − 2. Al dividir por ese factor el resto coincide con el valor en 2, que es cero."
  ],
  "vieta": [
   "Dos raíces suman cinco y su producto es seis. ¿Qué cuadrática mónica las tiene?",
   "x² − 5x + 6. Al desarrollar los dos factores, la suma entra con signo negativo."
  ],
  "applications": [
   "El modelo de una altura da tiempos −1 y 4 segundos. ¿Aceptas ambos automáticamente?",
   "Revisa el dominio temporal. Si el experimento empieza en cero, solo cuatro segundos es admisible."
  ],
  "differences": [
   "Una secuencia da 1, 4, 9, 16. ¿Qué observas en sus diferencias?",
   "Las primeras son 3, 5 y 7; las segundas son constantes. Es compatible con un modelo cuadrático."
  ]
 },
 "inequalities": {
  "squares": [
   "¿Por qué un cuadrado real permite demostrar una cota?",
   "Nunca es negativo. Expande un cuadrado apropiado y reorganiza los términos."
  ],
  "amgm": [
   "Dos lados positivos suman diez. ¿Qué rectángulo maximiza su producto?",
   "El cuadrado de lado cinco. Con suma fija, igualar los factores maximiza el producto."
  ],
  "means": [
   "Recorres distancias iguales a dos velocidades distintas. ¿Qué media da la rapidez total?",
   "La armónica: suma tiempos y divide distancia total entre tiempo total."
  ],
  "triangle": [
   "¿Pueden 2, 3 y 6 ser lados de un triángulo?",
   "No. Los dos menores suman cinco y no alcanzan al tercero."
  ],
  "cauchy": [
   "¿Cuándo alcanza el producto escalar su máximo para dos vectores de longitudes fijas?",
   "Cuando apuntan en la misma dirección. La desigualdad de Cauchy acota su magnitud."
  ],
  "rearrange": [
   "Debes emparejar dos listas positivas para maximizar la suma de productos. ¿Qué orden eliges?",
   "Empareja grandes con grandes y pequeños con pequeños. Intercambiar una pareja discordante mejora o conserva la suma."
  ],
  "bernoulli": [
   "Un interés del 5 % se capitaliza dos periodos. ¿Por qué supera el 10 % total?",
   "El segundo incremento también afecta al primero. El término cuadrático positivo explica la desigualdad."
  ]
 },
 "circles": {
  "inscribed": [
   "Dos puntos de una circunferencia ven la misma cuerda desde el mismo arco. ¿Qué comparas?",
   "Los ángulos inscritos que abarcan el mismo arco opuesto son iguales."
  ],
  "thales": [
   "Un triángulo inscrito tiene un diámetro como lado. ¿Qué ángulo queda enfrente?",
   "Un ángulo recto: el arco interceptado es una semicircunferencia."
  ],
  "cyclic": [
   "Un cuadrilátero cíclico tiene un ángulo de 110 grados. ¿Qué mide el opuesto?",
   "70 grados porque los ángulos opuestos suman 180."
  ],
  "tangents": [
   "¿En qué dirección dibujas la tangente en un punto de la circunferencia?",
   "Perpendicular al radio que llega al punto de contacto."
  ],
  "arcs": [
   "Un arco abarca un cuarto de vuelta. ¿Qué fracción de la longitud total ocupa?",
   "Un cuarto. El ángulo central determina la misma fracción de circunferencia."
  ],
  "power": [
   "Dos cuerdas se cruzan dentro del círculo. ¿Qué magnitud comparas en ambas?",
   "El producto de los dos segmentos de cada cuerda es el mismo."
  ],
  "nine-point": [
   "¿Qué tres puntos fáciles de localizar pertenecen al círculo de nueve puntos?",
   "Los puntos medios de los tres lados. Añade después los pies de las alturas."
  ]
 },
 "constructions": {
  "tools": [
   "¿Para qué sirve el compás si la regla no tiene marcas?",
   "Para trasladar una distancia y trazar circunferencias. Sus intersecciones localizan puntos exactos."
  ],
  "bisect": [
   "Dos arcos iguales desde los extremos de un segmento se cortan arriba y abajo. ¿Qué determina su recta?",
   "La mediatriz. Cada intersección está a igual distancia de ambos extremos."
  ],
  "perp": [
   "¿Por qué dos puntos equidistantes de los extremos de un segmento permiten construir una perpendicular?",
   "Ambos pertenecen a su mediatriz. La recta por ellos es perpendicular al segmento."
  ],
  "tangent": [
   "Desde un punto exterior trazas la circunferencia con diámetro hasta el centro. ¿Por qué aparece una tangente?",
   "En la intersección, el ángulo inscrito que abarca el diámetro es recto: el radio y la tangente quedan perpendiculares."
  ],
  "hexagon": [
   "¿Qué longitud transportas con el compás para inscribir un hexágono regular?",
   "El radio. Las seis cuerdas así obtenidas forman seis triángulos equiláteros."
  ],
  "squares": [
   "Conoces la diagonal de un cuadrado. ¿Dónde está su centro?",
   "En el punto medio. Los otros vértices están sobre la mediatriz a la misma distancia del centro."
  ],
  "gauss": [
   "¿Que un polígono sea regular garantiza que sea construible con regla y compás?",
   "No. Depende de su número de lados; el 17 es un caso construible destacado."
  ],
  "numbers": [
   "¿Puedes construir la raíz cuadrada de una longitud positiva con una unidad dada?",
   "Sí. Una media geométrica construida usando una semicircunferencia produce esa longitud."
  ],
  "impossible": [
   "¿Una aproximación excelente demuestra la trisección exacta de cualquier ángulo con regla y compás?",
   "No. Exactitud y aproximación son propiedades distintas; existen ángulos cuya trisección clásica es imposible."
  ]
 },
 "origami": {
  "doubling": [
   "Una hoja se dobla por la mitad y después otra vez por la mitad. ¿Cuántas capas hay ahora?",
   "El primer doblez superpone dos capas. El segundo dobla esas dos juntas, así que quedan cuatro."
  ],
  "flat": [
   "Cuatro sectores se reúnen en un vértice de un plegado plano. ¿Qué suma compruebas?",
   "Los ángulos alternos deben sumar 180 grados."
  ],
  "triangle-fold": [
   "Al plegar un vértice sobre otro, ¿qué caracteriza el pliegue?",
   "Sus puntos equidistan de ambos vértices: es la mediatriz."
  ],
  "haga": [
   "Una esquina cae sobre el punto medio del borde opuesto. ¿Cómo averiguas las proporciones?",
   "Marca los segmentos iguales conservados por el pliegue y compara los triángulos semejantes."
  ],
  "trisect": [
   "¿Por qué una construcción mediante pliegues puede trisecar ciertos ángulos difíciles con compás?",
   "Un solo pliegue puede imponer simultáneamente dos condiciones de incidencia."
  ],
  "engineering": [
   "Una lámina debe desplegarse sin estirarse. ¿Qué cambia en un patrón de Miura?",
   "Los ángulos entre paneles; cada panel conserva sus longitudes."
  ],
  "parabola-fold": [
   "Pliegas un punto sobre distintas posiciones de una recta. ¿Qué curva envuelven los pliegues?",
   "Una parábola con ese punto como foco y la recta como directriz."
  ]
 },
 "perspective": {
  "pinhole": [
   "Un objeto se aleja al doble de distancia de un pequeño orificio. ¿Qué pasa con su imagen si mantienes la pantalla fija?",
   "La altura se reduce a la mitad por semejanza de triángulos."
  ],
  "vanishing": [
   "Los raíles paralelos parecen juntarse. ¿Se acercan físicamente?",
   "No. Sus imágenes convergen hacia el punto de fuga de esa dirección."
  ],
  "crossratio": [
   "Cuatro marcas alineadas se fotografían oblicuamente. ¿Qué relación proyectiva sobrevive?",
   "La razón doble; las distancias ordinarias pueden cambiar."
  ],
  "infinity": [
   "¿Comparten punto de fuga todas las rectas paralelas de una misma dirección?",
   "Sí en el plano proyectivo. Otras direcciones tienen otros puntos de fuga."
  ],
  "shadows": [
   "Un poste y una persona proyectan sombras al mismo tiempo en suelo horizontal. ¿Cómo comparas alturas?",
   "Usa triángulos semejantes: la razón altura/sombra coincide."
  ],
  "anamorphosis": [
   "Una imagen deformada parece correcta desde un lugar. ¿Qué determina ese lugar?",
   "La proyección se diseñó para que los rayos desde ese observador reconstruyan la figura."
  ],
  "stereo": [
   "Al alternar los ojos, un dedo cercano parece moverse más que el fondo. ¿Qué indica?",
   "Mayor disparidad entre vistas, que aporta información de profundidad."
  ]
 },
 "conics": {
  "slicing": [
   "Un plano perpendicular al eje corta una sola hoja del cono. ¿Qué obtienes?",
   "Una circunferencia. Inclinar o desplazar el plano cambia la sección."
  ],
  "ellipse": [
   "Tensas un hilo sujeto a dos focos. ¿Qué permanece fijo al dibujar?",
   "La suma de distancias a ambos focos, propiedad de la elipse."
  ],
  "parabola": [
   "Un punto equidista de un foco y una directriz. ¿Qué curva describe?",
   "Una parábola. La distancia a la recta se mide perpendicularmente."
  ],
  "eccentricity": [
   "¿Qué distingue una excentricidad 0,7 de una 1,3?",
   "La primera corresponde a elipse; la segunda a hipérbola. El umbral uno da parábola."
  ],
  "hyperbola": [
   "¿Qué permanece constante en cada rama de una hipérbola respecto a los focos?",
   "El valor absoluto de la diferencia de distancias."
  ],
  "recognise": [
   "En x² − y² = 1 los cuadrados tienen signos opuestos. ¿Qué esperas?",
   "Una hipérbola, con ramas separadas."
  ],
  "tilted": [
   "Una cónica tiene término xy. ¿Qué cambio puede simplificarlo?",
   "Rotar los ejes para alinearlos con sus direcciones principales."
  ]
 },
 "energy": {
  "work": [
   "Sostienes una caja inmóvil. ¿Haces trabajo mecánico sobre ella con esa fuerza?",
   "No hay desplazamiento. El cansancio fisiológico es otra cuestión."
  ],
  "kinetic": [
   "Duplicas la rapidez del mismo patinador. ¿Cuánto cambia su energía cinética?",
   "Se cuadruplica: aparece el cuadrado de la rapidez."
  ],
  "potential": [
   "Subes la misma caja al mismo estante por dos caminos. ¿Cambia su energía potencial gravitatoria final?",
   "El cambio depende de la altura ganada, no del camino."
  ],
  "conservation": [
   "Un péndulo ideal alcanza su punto más bajo. ¿Qué forma de energía es máxima allí?",
   "La cinética: la pérdida de potencial se transforma en movimiento."
  ],
  "friction-heat": [
   "Una caja se detiene por rozamiento. ¿Desaparece la energía inicial?",
   "Aumenta la energía interna de las superficies y del entorno."
  ],
  "power": [
   "Dos personas suben la misma carga a la misma altura en tiempos distintos. ¿Quién desarrolla mayor potencia media?",
   "Quien tarda menos: divide el mismo trabajo entre menos tiempo."
  ],
  "elastic": [
   "Comprimes un muelle ideal el doble. ¿Se duplica la energía almacenada?",
   "Se cuadruplica. La fuerza crece durante la compresión y el área correspondiente es triangular."
  ],
  "body": [
   "¿Por qué subir escaleras exige más energía metabólica que el aumento de energía potencial?",
   "El organismo también transfiere calor; su eficiencia mecánica es inferior al cien por cien."
  ]
 },
 "materials": {
  "stress": [
   "Una cuerda igual de gruesa soporta el doble de fuerza. ¿Qué ocurre con la tensión mecánica media?",
   "Se duplica: es fuerza dividida entre área transversal."
  ],
  "breaking": [
   "Dos muestras del mismo material tienen secciones distintas. ¿Cuál soporta mayor fuerza antes de romperse bajo igual tensión límite?",
   "La de mayor sección. Distingue fuerza de rotura y tensión del material."
  ],
  "beams": [
   "Una viga se curva hacia abajo. ¿Qué sucede en sus fibras superiores e inferiores en el centro de un vano simplemente apoyado?",
   "Las superiores se comprimen y las inferiores se estiran."
  ],
  "buckling": [
   "¿Por qué una regla larga comprimida puede doblarse antes de aplastarse?",
   "Puede perder estabilidad por pandeo, aunque el material aún resista compresión."
  ],
  "arches": [
   "Un arco de piezas empuja sus apoyos lateralmente. ¿Qué deben aportar los apoyos?",
   "Una reacción que equilibre ese empuje, además de la componente vertical."
  ],
  "cracks": [
   "¿Por qué una grieta aguda preocupa más que una marca redondeada comparable?",
   "La punta concentra la tensión y facilita el avance de la grieta."
  ],
  "trusses": [
   "En una cercha ideal articulada, ¿qué esfuerzo domina en cada barra?",
   "Tracción o compresión axial si las cargas actúan en los nudos."
  ]
 },
 "sports": {
  "throwing": [
   "Dos lanzamientos simétricos a igual altura y rapidez: ¿qué comparten sin aire a ángulos complementarios?",
   "El alcance, aunque altura máxima y tiempo de vuelo pueden diferir."
  ],
  "spin": [
   "Una pelota que gira curva su trayectoria. ¿Qué observación distingue ese efecto de la gravedad?",
   "Al invertir el giro se invierte la desviación lateral asociada al efecto Magnus."
  ],
  "bounce": [
   "Una pelota rebota a menor altura. ¿Qué ha perdido respecto al movimiento vertical inicial?",
   "Energía mecánica, transferida a deformaciones, sonido y calor."
  ],
  "sprint": [
   "Un velocista alcanza su mayor rapidez al final. ¿Equivale a su rapidez media?",
   "No. Divide distancia total entre tiempo total, incluyendo la aceleración inicial."
  ],
  "highjump": [
   "¿Puede una persona pasar por encima de un listón mientras su centro de masas pasa por debajo?",
   "Sí. Al arquear el cuerpo, distintas partes cruzan el listón en momentos diferentes."
  ],
  "impacts": [
   "Al atrapar una pelota, retrasas las manos. ¿Por qué baja la fuerza media?",
   "Alargas la duración del mismo cambio de cantidad de movimiento."
  ],
  "cycling": [
   "¿Por qué una postura aerodinámica importa más a alta velocidad?",
   "La resistencia del aire crece con la rapidez y exige cada vez más potencia."
  ]
 },
 "bodyphysics": {
  "metabolism": [
   "Dos días tienen el mismo tiempo de ejercicio. ¿Garantiza eso idéntico gasto energético?",
   "No. Importan la intensidad, la duración y el metabolismo durante el resto del día."
  ],
  "heart": [
   "Un corazón late más deprisa pero expulsa menos sangre por latido. ¿Qué calculas para comparar caudales?",
   "Frecuencia por volumen de cada latido."
  ],
  "flow": [
   "El mismo flujo atraviesa una sección total mayor. ¿Qué pasa con la velocidad media?",
   "Disminuye si se conserva el caudal: área por velocidad permanece constante."
  ],
  "nerves": [
   "Un estímulo recorre un nervio más largo a igual velocidad. ¿Cómo cambia la demora?",
   "Aumenta en proporción a la distancia recorrida."
  ],
  "scaling": [
   "Dos animales geométricamente semejantes difieren en longitud por factor dos. ¿Cómo comparas superficie y masa?",
   "La superficie escala por cuatro y, a igual densidad, la masa por ocho."
  ],
  "levers": [
   "Una carga pequeña en la mano puede exigir mucha fuerza muscular. ¿Por qué?",
   "El músculo puede actuar con un brazo de palanca mucho menor que la carga."
  ],
  "walking": [
   "Dos péndulos modelo tienen piernas de distinta longitud. ¿Cuál tiene oscilación natural más lenta?",
   "El más largo. El periodo crece con la raíz de la longitud."
  ],
  "eye": [
   "Para enfocar un objeto cercano, ¿qué debe cambiar si la retina permanece fija?",
   "La potencia óptica del ojo, ajustada por el cristalino."
  ]
 },
 "trig": {
  "soh-cah-toa": [
   "En un triángulo rectángulo cambias el ángulo de referencia. ¿Qué lado conserva su nombre?",
   "La hipotenusa. Opuesto y adyacente dependen del ángulo elegido."
  ],
  "special-angles": [
   "Cortas un triángulo equilátero por la altura. ¿Qué relación permite hallar el seno de 30 grados?",
   "El cateto opuesto mide media hipotenusa, así que el seno vale un medio."
  ],
  "unit-circle": [
   "Un punto del círculo unidad está a 90 grados. ¿Qué coordenadas da?",
   "Cero horizontal y uno vertical: coseno cero y seno uno."
  ],
  "radians": [
   "Un arco mide lo mismo que el radio. ¿Qué ángulo central tiene?",
   "Un radián: divide longitud del arco entre radio."
  ],
  "sine-waves": [
   "Una onda seno duplica su frecuencia. ¿Qué pasa con su periodo?",
   "Se reduce a la mitad; la amplitud no se deduce de ese cambio."
  ],
  "law-of-cosines": [
   "Conoces dos lados y el ángulo comprendido. ¿Qué ley calcula el tercero?",
   "La de cosenos; el término cruzado corrige la suma de cuadrados."
  ],
  "law-of-sines": [
   "Conoces dos lados y un ángulo no comprendido. ¿Por qué pueden aparecer dos triángulos?",
   "Ángulos suplementarios tienen igual seno. Comprueba qué candidatos cumplen la suma angular."
  ],
  "area-sine": [
   "Con dos lados fijos, ¿cuándo es máxima el área del triángulo?",
   "Cuando forman 90 grados: el seno del ángulo comprendido vale uno."
  ],
  "heights": [
   "Mides desde los ojos un ángulo de elevación a una torre. ¿Qué sumas después de usar la tangente?",
   "La altura de los ojos sobre el nivel de referencia."
  ],
  "bearings": [
   "Un rumbo se mide desde el norte en sentido horario. ¿Qué dirección son 90 grados?",
   "Este. Fija primero el eje de referencia y el sentido de giro."
  ]
 },
 "trigid": {
  "pythagorean": [
   "Si el seno vale tres quintos, ¿queda determinado el signo del coseno?",
   "No. La identidad da magnitud cuatro quintos; el cuadrante fija el signo."
  ],
  "addition": [
   "¿Es el seno de una suma igual a la suma de senos?",
   "No. Con dos ángulos de 90 grados, el primero vale cero y la suma dos."
  ],
  "double": [
   "¿Por qué seno de un ángulo doble requiere seno y coseno del ángulo original?",
   "Aplica la fórmula de suma con dos ángulos iguales: los dos productos coinciden."
  ],
  "tangent": [
   "¿Se puede usar la tangente en cualquier ángulo?",
   "No cuando el coseno es cero, porque la tangente es su cociente con el seno en el numerador."
  ],
  "combining": [
   "¿Dos sinusoides de igual frecuencia pueden cancelarse?",
   "Sí, si tienen igual amplitud y fases opuestas. Suma las contribuciones punto a punto."
  ],
  "products": [
   "¿Qué frecuencias aparecen al multiplicar dos cosenos?",
   "La suma y la diferencia de sus frecuencias, según la fórmula producto a suma."
  ],
  "proofs": [
   "Al demostrar una identidad, ¿puedes dividir por un seno que quizá sea cero?",
   "Solo tras excluir ese caso y comprobarlo por separado."
  ],
  "equations": [
   "Resolver seno de x igual a un medio: ¿basta dar 30 grados?",
   "No. También 150 grados y las vueltas completas de ambas familias."
  ]
 },
 "polar": {
  "parametric": [
   "Dos trayectorias recorren la misma circunferencia. ¿Tienen necesariamente la misma rapidez?",
   "No. Una parametrización también determina cómo avanza el punto en el tiempo."
  ],
  "lissajous": [
   "Un dibujo de Lissajous se cierra. ¿Qué sugiere de sus dos frecuencias?",
   "Que su razón es racional cuando ambas oscilaciones ideales mantienen frecuencias fijas."
  ],
  "spirograph": [
   "Una rueda pequeña gira dentro de otra. ¿Qué cambia si desplazas el lápiz respecto al centro móvil?",
   "La forma trazada, incluso con los mismos radios de las ruedas."
  ],
  "coords": [
   "¿Qué punto describen radio dos y ángulo 90 grados?",
   "El situado dos unidades sobre el origen. Primero gira y luego avanza radialmente."
  ],
  "polargraphs": [
   "Si el radio polar sale negativo, ¿dónde dibujas el punto?",
   "En la dirección opuesta al ángulo dado, a distancia igual al valor absoluto."
  ],
  "roses": [
   "¿Por qué una rosa polar puede volver repetidamente al origen?",
   "Cada cero del radio lleva al origen aunque el ángulo sea distinto."
  ],
  "spirals": [
   "En una espiral de Arquímedes, ¿qué ocurre tras cada vuelta completa?",
   "El radio aumenta una cantidad fija, no un porcentaje fijo."
  ],
  "patterns": [
   "Un trazado parece simétrico. ¿Cómo lo compruebas mediante su ecuación polar?",
   "Sustituye el ángulo transformado y verifica si se obtiene el mismo conjunto de puntos."
  ]
 },
 "maps": {
  "eratosthenes": [
   "Dos ciudades miden sombras al mismo tiempo. ¿Qué supuesto permite inferir la circunferencia terrestre?",
   "Rayos solares casi paralelos y geometría conocida de las ciudades relacionan diferencia angular y distancia de arco."
  ],
  "latlon": [
   "¿Un grado de longitud representa igual distancia en el ecuador y cerca del polo?",
   "No. Los paralelos se acortan hacia los polos."
  ],
  "greatcircles": [
   "¿Cuál es el camino superficial más corto entre puntos no antipodales de una esfera?",
   "El arco menor del círculo máximo que pasa por ambos."
  ],
  "routes": [
   "Una ruta recta en Mercator, ¿es siempre la más corta?",
   "Conserva el rumbo, pero en general difiere de una geodésica."
  ],
  "triangles": [
   "¿Puede un triángulo esférico tener tres ángulos rectos?",
   "Sí: usa el polo y dos puntos del ecuador separados por 90 grados."
  ],
  "mercator": [
   "¿Por qué Groenlandia parece desproporcionada en Mercator?",
   "La escala crece hacia los polos. La proyección conserva ángulos locales, no áreas."
  ],
  "projections": [
   "¿Puede un mapamundi plano conservar simultáneamente todas las distancias y áreas de la esfera?",
   "No. Escoge la proyección según la tarea y su distorsión admisible."
  ]
 },
 "navigation": {
  "latitude": [
   "En el hemisferio norte, ¿qué indica aproximadamente la altura de la Estrella Polar?",
   "La latitud, medida angularmente sobre el horizonte."
  ],
  "longitude": [
   "Una hora de diferencia solar local corresponde aproximadamente a qué longitud?",
   "Quince grados: la Tierra gira 360 grados en unas 24 horas."
  ],
  "reckoning": [
   "Caminas tres kilómetros al este y cuatro al norte. ¿Cuál es la distancia recta al inicio?",
   "Cinco kilómetros en el modelo plano. Suma vectores, no longitudes de trayecto."
  ],
  "fixes": [
   "Una sola dirección hacia un faro, ¿determina tu posición?",
   "Solo una línea de posición. Una segunda observación independiente permite localizar el cruce."
  ],
  "inertial": [
   "Un sensor introduce un pequeño sesgo constante de aceleración. ¿Por qué crece el error de posición?",
   "La integración acumula primero error de velocidad y después error de posición."
  ],
  "gps": [
   "¿Por qué un receptor GPS suele necesitar una cuarta señal además de tres coordenadas?",
   "Su reloj tiene un desfase desconocido que también debe estimarse."
  ],
  "twelfths": [
   "¿La regla de los doceavos describe exactamente cualquier marea?",
   "No. Aproxima la variación durante un ciclo regular; las condiciones locales pueden modificarla."
  ]
 },
 "probability": {
  "counting": [
   "Dos monedas justas: ¿es igualmente probable obtener cero, una o dos caras?",
   "No. Una cara aparece en dos de los cuatro resultados ordenados."
  ],
  "large-numbers": [
   "Tras diez caras seguidas, ¿la ley de los grandes números obliga a que salga cruz?",
   "No. Describe frecuencias a largo plazo; el siguiente lanzamiento independiente sigue siendo equiprobable."
  ],
  "and-or-not": [
   "Dos sucesos se solapan. ¿Cómo evitas contar dos veces su unión?",
   "Suma sus probabilidades y resta la intersección."
  ],
  "trees": [
   "Sacas dos cartas sin reposición. ¿Por qué cambia la segunda rama del árbol?",
   "La primera extracción modifica la composición de la baraja."
  ],
  "expected-value": [
   "Un premio de 100 € llega con probabilidad 0,1. ¿Cobrarás normalmente 10 €?",
   "No. Diez euros es el valor esperado, no un resultado necesario."
  ],
  "monty-hall": [
   "El presentador conoce la puerta premiada y siempre revela una cabra. ¿Conviene cambiar?",
   "Sí bajo esas reglas: cambiar conserva la probabilidad dos tercios de que la primera elección fuese incorrecta."
  ],
  "bayes": [
   "Una prueba positiva de una condición rara, ¿basta para concluir que es muy probable tenerla?",
   "Necesitas la frecuencia inicial y las tasas de positivos verdaderos y falsos."
  ],
  "birthday": [
   "En un grupo de veinte, ¿cuántas parejas comparan cumpleaños?",
   "190: cada persona se empareja con diecinueve y cada pareja se contó dos veces."
  ],
  "streaks": [
   "Una racha parece extraordinaria después de verla. ¿Qué comparación sería justa?",
   "Incluye todas las oportunidades de observar alguna racha, no solo el tramo elegido después."
  ]
 },
 "geoprob": {
  "montecarlo": [
   "Lanzas puntos uniformemente en un cuadrado. ¿Qué estima la proporción dentro del círculo inscrito?",
   "La razón entre áreas; multiplicarla por cuatro estima pi."
  ],
  "buffon": [
   "Una aguja corta una línea del suelo. ¿De qué dos variables depende el cruce?",
   "De la distancia del centro a la línea y de la orientación de la aguja."
  ],
  "stick": [
   "Rompes un palo en tres. ¿Cuál es la condición para formar triángulo?",
   "Ningún trozo puede alcanzar la mitad de la longitud total."
  ],
  "bertrand": [
   "¿Qué falta en «elige al azar una cuerda del círculo»?",
   "El procedimiento de muestreo. Distintos mecanismos dan distintas distribuciones."
  ],
  "meeting": [
   "Dos personas llegan independientemente durante una hora. ¿Cómo representas que esperan diez minutos?",
   "En un cuadrado de horas de llegada, toma la franja donde la diferencia absoluta no supera diez minutos."
  ],
  "waiting": [
   "¿Un pasajero aleatorio suele ver intervalos largos o cortos entre autobuses irregulares?",
   "Es más probable llegar dentro de un intervalo largo por ocupar mayor parte del tiempo."
  ],
  "acute": [
   "Para saber si tres puntos forman un triángulo agudo, ¿basta comprobar un ángulo?",
   "Comprueba el mayor: si es agudo, los otros también."
  ]
 },
 "decisions": {
  "ev": [
   "Una apuesta tiene premio alto pero infrecuente. ¿Cómo comparas su ganancia media?",
   "Pondera cada ganancia neta por su probabilidad y suma."
  ],
  "petersburg": [
   "El juego de San Petersburgo tiene esperanza monetaria infinita. ¿Obliga eso a pagar cualquier precio?",
   "No. Riqueza finita, utilidad y límites reales modifican la decisión."
  ],
  "utility": [
   "¿Valen psicológicamente igual cien euros adicionales para cualquier patrimonio?",
   "No necesariamente. Una utilidad cóncava modela utilidad marginal decreciente."
  ],
  "kelly": [
   "¿Por qué apostar toda la banca puede ser mala estrategia con ventaja positiva?",
   "Una pérdida puede arruinarla. Kelly optimiza crecimiento logarítmico bajo sus supuestos."
  ],
  "stopping": [
   "¿Para qué sirve la primera fase de observación en un problema de selección secuencial?",
   "Establece una referencia para juzgar opciones posteriores sin poder recuperar las descartadas."
  ],
  "information": [
   "¿Cuánto pagarías como máximo por información perfecta según valor esperado?",
   "La mejora esperada de la mejor decisión con información frente a la mejor sin ella."
  ],
  "bandits": [
   "Una opción conocida paga bien. ¿Por qué probar otra?",
   "Explorar puede revelar una opción superior; el coste es renunciar temporalmente a la ganancia conocida."
  ]
 },
 "games": {
  "dilemma": [
   "Dos decisiones individualmente convenientes producen un resultado colectivo peor. ¿Es contradicción?",
   "No. El incentivo unilateral y el bienestar conjunto son criterios distintos."
  ],
  "nash": [
   "¿Cómo compruebas un equilibrio de Nash en una tabla?",
   "Mantén fija la estrategia ajena y verifica que nadie mejora cambiando solo su decisión."
  ],
  "mixed": [
   "En una mezcla interior, ¿por qué el rival debe ser indiferente entre las acciones que usa?",
   "Si una paga más, elegiría esa con mayor probabilidad en lugar de mezclar ambas."
  ],
  "repeated": [
   "¿Puede cambiar la cooperación si el juego se repite?",
   "Sí. Las recompensas futuras y la respuesta a decisiones pasadas alteran los incentivos."
  ],
  "sequential": [
   "¿Por dónde empiezas a resolver un árbol de decisiones estratégicas finito?",
   "Por los últimos nodos: anticipa las respuestas y retrocede."
  ],
  "auctions": [
   "Ganar una subasta de valor común, ¿puede ser una mala noticia?",
   "Puede indicar que tu estimación era la más optimista. Considera el sesgo de ganar."
  ],
  "hawkdove": [
   "Si casi todos compiten agresivamente, ¿cómo puede cambiar el atractivo de evitar conflictos?",
   "El beneficio esperado depende de la frecuencia de encuentros y del coste de luchar."
  ]
 },
 "matching": {
  "stable": [
   "Dos personas se prefieren mutuamente a sus asignaciones. ¿Qué revela?",
   "Una pareja bloqueante; la asignación no es estable."
  ],
  "galeshapley": [
   "¿Puede una aceptación provisional cambiar en Gale–Shapley?",
   "Sí. El receptor conserva la propuesta preferida recibida hasta entonces."
  ],
  "vickrey": [
   "En una subasta de segundo precio, ¿qué paga el ganador?",
   "La segunda oferta más alta. Con valores privados, la oferta propia determina si gana, no el precio cuando gana."
  ],
  "cake": [
   "Una persona corta un pastel y otra elige. ¿Cuál es el incentivo del cortador?",
   "Dividir en dos porciones que valore por igual para poder aceptar cualquiera."
  ],
  "rent": [
   "Dos habitaciones tienen tamaños distintos. ¿Basta repartir la renta por mitades para evitar envidia?",
   "No. Compara la valoración de cada combinación habitación-precio."
  ],
  "kidneys": [
   "Dos parejas incompatibles por separado pueden formar un intercambio. ¿Qué representa un ciclo en el grafo?",
   "Compatibilidades cruzadas que permiten asignaciones simultáneas."
  ],
  "assignment": [
   "El menor coste de cada fila cae en la misma columna. ¿Puedes elegirlos todos?",
   "No. Cada columna solo se usa una vez; minimiza el coste del emparejamiento completo."
  ]
 },
 "voting": {
  "methods": [
   "La opción más votada obtiene 40 %. ¿Tiene mayoría absoluta?",
   "No. Puede ganar por pluralidad sin superar la mitad."
  ],
  "paradoxes": [
   "Una mayoría prefiere A a B y B a C. ¿Debe preferir A a C?",
   "No. Las comparaciones colectivas pueden formar un ciclo aunque cada votante sea coherente."
  ],
  "irv": [
   "Al eliminar al último candidato, ¿adónde van sus votos en voto alternativo?",
   "A la siguiente preferencia aún disponible de cada papeleta."
  ],
  "gerrymander": [
   "Dos mapas tienen iguales votos totales y distintos escaños. ¿Cómo es posible?",
   "Las fronteras cambian qué mayorías se forman en cada distrito."
  ],
  "apportionment": [
   "¿Por qué redondear cada cuota de escaños por separado puede fallar?",
   "La suma de los redondeos puede diferir del total que debe repartirse."
  ],
  "power": [
   "¿Un participante con el doble de votos tiene siempre el doble de poder?",
   "No. Importa en cuántas coaliciones su voto cambia el resultado."
  ],
  "jury": [
   "¿Añadir jurados mejora siempre la decisión mayoritaria?",
   "Depende, entre otras condiciones, de la calidad e independencia de sus juicios."
  ]
 },
 "epidemics": {
  "r-number": [
   "Dos brotes tienen igual promedio de contagios secundarios. ¿Eso fija cada cadena individual?",
   "No. Un promedio permite cadenas de tamaños distintos."
  ],
  "threshold": [
   "Un valor reproductivo efectivo menor que uno, ¿implica cero casos mañana?",
   "No. Indica descenso medio por generaciones bajo las condiciones actuales."
  ],
  "sir": [
   "En un modelo SIR, ¿puede una persona recuperada seguir contándose como infecciosa?",
   "No simultáneamente en ese modelo. Los compartimentos son mutuamente excluyentes."
  ],
  "flatten": [
   "Dos curvas tienen áreas semejantes y máximos distintos. ¿Qué diferencia importa para los servicios asistenciales?",
   "La carga simultánea máxima. Igual total no significa igual demanda en el mismo día."
  ],
  "endemic": [
   "¿Una enfermedad endémica mantiene exactamente el mismo número de casos cada día?",
   "No. Puede persistir con oscilaciones y reposición de personas susceptibles."
  ],
  "chance": [
   "¿Puede terminar pronto una cadena incluso si el promedio reproductivo supera uno?",
   "Sí. La variabilidad individual permite la extinción temprana por azar."
  ],
  "base-rates": [
   "Dos grupos tienen diferente frecuencia previa de una enfermedad. ¿Implica lo mismo un resultado positivo?",
   "No necesariamente. Cambia la proporción de positivos verdaderos entre todos los positivos."
  ]
 },
 "waves": {
  "shm": [
   "Una masa pasa por el equilibrio de un movimiento armónico. ¿En qué se distinguen velocidad y aceleración allí?",
   "La rapidez es máxima y la aceleración restauradora es cero."
  ],
  "pendulum": [
   "Al cuadruplicar la longitud de un péndulo ideal de pequeña amplitud, ¿cómo cambia el periodo?",
   "Se duplica porque depende de la raíz de la longitud."
  ],
  "traveling-waves": [
   "Una cresta recorre dos metros en medio segundo. ¿Qué rapidez tiene?",
   "Cuatro metros por segundo. Distingue movimiento de la cresta y oscilación del medio."
  ],
  "interference": [
   "Dos pulsos iguales y opuestos se superponen. ¿Desaparecen para siempre?",
   "No. La cancelación instantánea de desplazamientos no elimina la propagación posterior."
  ],
  "standing-waves": [
   "Un punto nunca se mueve en una onda estacionaria ideal. ¿Cómo se llama?",
   "Nodo. Entre nodos aparecen antinodos de amplitud máxima."
  ],
  "doppler": [
   "Una fuente se acerca a un observador quieto. ¿Cómo llegan las crestas?",
   "Más juntas en el tiempo: la frecuencia recibida aumenta."
  ],
  "damping": [
   "Un oscilador pierde amplitud ciclo tras ciclo. ¿Qué ocurre con la energía mecánica?",
   "Se transfiere al entorno mediante amortiguamiento."
  ],
  "reflection": [
   "Un pulso se refleja en un extremo fijo de una cuerda. ¿Cómo vuelve?",
   "Invertido, para que el desplazamiento del extremo siga siendo cero."
  ],
  "coupled": [
   "Dos péndulos acoplados intercambian amplitud. ¿Se pierde toda la energía del primero cuando parece detenerse?",
   "Puede haber pasado al segundo; observa el sistema completo."
  ]
 },
 "oceanwaves": {
  "orbits": [
   "Una boya oscila mientras pasa una ola. ¿Viaja necesariamente con la cresta?",
   "No. En el modelo lineal las partículas describen órbitas; la perturbación se propaga."
  ],
  "speed": [
   "En agua poco profunda, ¿qué controla principalmente la rapidez de una ola larga?",
   "La profundidad y la gravedad: mayor profundidad implica mayor rapidez."
  ],
  "shoaling": [
   "Una ola entra en aguas menos profundas sin cambiar su frecuencia. ¿Qué ocurre con la longitud de onda?",
   "Disminuye al bajar la rapidez."
  ],
  "refraction": [
   "Un frente llega oblicuamente a una zona somera. ¿Por qué gira?",
   "La parte que entra primero se ralentiza antes."
  ],
  "swell": [
   "¿Por qué pueden llegar a la costa primero componentes largas de un mar de fondo?",
   "En aguas profundas se propagan con distinta velocidad de grupo según su periodo."
  ],
  "power": [
   "A igual periodo, una ola duplica la altura. ¿Cómo escala aproximadamente su energía por superficie?",
   "Con el cuadrado de la altura: aproximadamente cuatro veces."
  ],
  "seiches": [
   "Un puerto oscila después de una perturbación. ¿Qué distingue una seiche?",
   "Es una oscilación estacionaria del agua confinada, con modos determinados por la cuenca."
  ]
 },
 "sound": {
  "pressure-waves": [
   "Al pasar un sonido, ¿viajan moléculas de aire desde el altavoz hasta tu oído?",
   "Las moléculas oscilan localmente; se propagan variaciones de presión."
  ],
  "speed-of-sound": [
   "Un eco vuelve en dos segundos. ¿Multiplicas la rapidez por dos para obtener la distancia a la pared?",
   "Ese producto es ida y vuelta. Divide el recorrido total entre dos."
  ],
  "decibels": [
   "Una intensidad sonora se multiplica por diez. ¿Cuánto sube el nivel de intensidad?",
   "Diez decibelios. El nivel depende del logaritmo de la razón de intensidades."
  ],
  "doppler": [
   "Una sirena conserva su frecuencia emitida al pasar junto a ti. ¿Por qué cambia lo que oyes?",
   "El movimiento modifica el intervalo entre llegadas de frentes de onda."
  ],
  "pipes": [
   "Un tubo ideal cerrado en un extremo tiene su modo fundamental. ¿Qué fracción de longitud de onda cabe?",
   "Un cuarto: hay nodo de desplazamiento en el extremo cerrado y antinodo en el abierto."
  ],
  "harmony": [
   "Dos notas tienen frecuencias en razón dos a uno. ¿Qué intervalo forman?",
   "Una octava. Sus ciclos vuelven a coincidir periódicamente."
  ],
  "rooms": [
   "Una sala vacía reverbera más al retirar cortinas. ¿Qué cambió?",
   "La absorción: queda más energía reflejada durante más tiempo."
  ],
  "ears": [
   "Una palmada suena a tu izquierda. ¿A qué oído llega primero y cómo te ayuda esa diferencia?",
   "El sonido recorre menos distancia hasta el oído izquierdo. El cerebro compara los tiempos de llegada a los dos oídos para estimar la dirección."
  ]
 },
 "resonance": {
  "natural": [
   "Das un impulso breve a un columpio. ¿Qué frecuencia observas después?",
   "Su frecuencia natural, determinada por el sistema."
  ],
  "driven": [
   "Empujas periódicamente un oscilador. ¿Basta con empujar fuerte para maximizar la respuesta?",
   "También importan la frecuencia del empuje, la fase y el amortiguamiento."
  ],
  "bridges": [
   "¿Por qué un puente responde más a ciertas frecuencias de paso?",
   "La excitación puede coincidir con uno de sus modos propios."
  ],
  "tuning": [
   "Una antena recibe dos emisoras a la vez. Al girar el dial, ¿qué debe cambiar en el receptor para que destaque una de ellas?",
   "El circuito tiene una frecuencia propia. Al ajustarla a la frecuencia de una de las emisoras, su respuesta a esa señal aumenta por resonancia."
  ],
  "tmd": [
   "Una masa auxiliar oscila en un edificio. ¿Para qué se ajusta su frecuencia?",
   "Para reducir la respuesta del modo del edificio, transfiriendo y disipando energía."
  ],
  "atoms": [
   "¿Por qué un átomo absorbe unas frecuencias más que otras?",
   "Las energías de los fotones deben corresponder a transiciones permitidas."
  ],
  "coupled": [
   "Dos masas acopladas pueden moverse juntas o en oposición. ¿Qué representan esos patrones?",
   "Modos normales con frecuencias características."
  ]
 },
 "earthquakes": {
  "waves": [
   "Una estación registra primero ondas P. ¿Qué indica respecto a las S?",
   "En ese recorrido las P viajan más deprisa. La diferencia de llegadas aporta distancia."
  ],
  "locating": [
   "¿Una sola distancia epicentral sitúa un terremoto en un punto único?",
   "No. Define un círculo de posiciones posibles; combina varias estaciones."
  ],
  "magnitude": [
   "Un incremento de una unidad de magnitud local, ¿equivale a sumar una unidad de amplitud?",
   "Corresponde aproximadamente a multiplicar por diez la amplitud corregida."
  ],
  "interior": [
   "¿Por qué la ausencia de ondas S directas informa sobre el núcleo externo?",
   "Las ondas de corte no se propagan como tales en un líquido."
  ],
  "rebound": [
   "Una falla se mueve bruscamente tras deformarse lentamente. ¿Qué se libera?",
   "Energía elástica acumulada; parte se transmite como ondas sísmicas."
  ],
  "buildings": [
   "Dos edificios cercanos responden de modo distinto al mismo temblor. ¿Qué compararías?",
   "Sus periodos propios, amortiguamiento y el contenido de frecuencias del movimiento."
  ],
  "recurrence": [
   "Un periodo medio de recurrencia de cien años, ¿fija la fecha del siguiente sismo?",
   "No. Es una descripción estadística, no un calendario."
  ]
 },
 "counting": {
  "multiply": [
   "Hay tres camisetas y dos pantalones. ¿Cuántos conjuntos si cualquier combinación vale?",
   "Seis: por cada camiseta hay dos elecciones independientes de pantalón."
  ],
  "permutations": [
   "Ordenas cuatro libros distintos. ¿Por qué el segundo lugar tiene tres opciones?",
   "El primero ya consumió un libro. Multiplica 4 por 3 por 2 por 1."
  ],
  "combinations": [
   "Al elegir dos personas de cinco, ¿cuentan Ana–Luis y Luis–Ana por separado?",
   "No para un equipo. Divide el recuento ordenado entre dos."
  ],
  "pascal": [
   "¿Por qué un número interior del triángulo de Pascal suma los dos superiores?",
   "Separa las selecciones según incluyan o no un elemento distinguido."
  ],
  "stars-bars": [
   "Repartes tres fichas idénticas entre dos cajas distinguibles. ¿Cuántos repartos hay?",
   "Cuatro. La primera caja puede recibir cero, una, dos o tres."
  ],
  "inclusion": [
   "¿Cuántos enteros de 1 a 10 son múltiplos de dos o tres?",
   "Siete: cinco más tres menos uno, porque seis pertenece a ambos grupos."
  ],
  "pigeonhole": [
   "Once calcetines repartidos entre diez cajones. ¿Qué afirmación es segura?",
   "Algún cajón contiene al menos dos, aunque no sabes cuál."
  ]
 },
 "binary": {
  "counting": [
   "¿Por qué después de 11 binario viene 100?",
   "Cada columna admite solo cero o uno; dos acarreos abren una nueva posición."
  ],
  "bytes": [
   "Un byte tiene ocho bits. ¿Puede representar 256 valores distintos?",
   "Sí, desde cero hasta 255 si se interpreta sin signo."
  ],
  "hex": [
   "¿Por qué un dígito hexadecimal equivale a cuatro bits?",
   "Dieciséis símbolos coinciden con las dieciséis combinaciones de cuatro bits."
  ],
  "information": [
   "¿Cuánta información aporta una de ocho opciones equiprobables?",
   "Tres bits: tres decisiones binarias bastan para distinguirlas."
  ],
  "error-correction": [
   "Un bit de paridad detecta una inversión. ¿Detecta siempre dos inversiones?",
   "No. Dos cambios pueden restaurar la paridad inicial."
  ],
  "negative": [
   "¿Qué representa 1111 en complemento a dos de cuatro bits?",
   "Menos uno. El mismo patrón sin signo representaría quince."
  ],
  "compression": [
   "¿Se pueden acortar sin pérdida todos los mensajes de una longitud fija?",
   "No. Hay menos cadenas más cortas que mensajes posibles."
  ]
 },
 "digital": {
  "gates": [
   "Una puerta AND recibe uno y cero. ¿Cuál es la salida?",
   "Cero: ambas entradas deben valer uno."
  ],
  "nand": [
   "Unes entre sí las entradas de una NAND. ¿Qué operación obtienes?",
   "La negación de esa entrada."
  ],
  "adders": [
   "Al sumar dos bits iguales a uno, ¿qué sale?",
   "Bit de suma cero y acarreo uno: el resultado binario es 10."
  ],
  "memory": [
   "¿Por qué un circuito de memoria puede conservar información después de quitar la señal de escritura?",
   "La realimentación mantiene uno de sus estados estables."
  ],
  "design": [
   "Una alarma depende de dos condiciones. ¿Cómo verificas el diseño lógico completo?",
   "Enumera las combinaciones de entradas y compara cada salida con la especificación."
  ],
  "select": [
   "¿Qué decide una línea de selección en un multiplexor?",
   "Cuál de varias entradas llega a la salida."
  ],
  "seven-segment": [
   "¿Por qué basta una tabla para verificar un visualizador de siete segmentos?",
   "Cada dígito de entrada determina qué segmentos deben encenderse."
  ]
 },
 "algorithms": {
  "searching": [
   "Buscas un nombre en una lista ordenada. ¿Por qué puedes descartar media lista?",
   "La comparación central y el orden garantizan en qué mitad podría estar."
  ],
  "sorting": [
   "¿Cómo compruebas que una ordenación es correcta?",
   "Verifica el orden y que se conserva cada elemento con su multiplicidad."
  ],
  "big-o": [
   "Si duplicas n y el trabajo se cuadruplica, ¿qué crecimiento sugiere?",
   "Cuadrático, aunque una sola medición no demuestra el comportamiento asintótico."
  ],
  "hard-problems": [
   "¿Verificar rápidamente una solución implica saber encontrarla rápidamente?",
   "No. Verificar una candidata y buscarla son tareas distintas."
  ],
  "paths": [
   "¿Basta contar aristas para hallar el trayecto más barato?",
   "Solo si los costes por arista son iguales. Con pesos distintos suma los costes."
  ],
  "dp": [
   "¿Por qué guardar soluciones de subproblemas repetidos?",
   "Evita recalcularlas; la programación dinámica reutiliza resultados compatibles."
  ],
  "hashing": [
   "Dos claves ocupan la misma posición de una tabla hash. ¿Son iguales?",
   "No necesariamente. La tabla necesita resolver colisiones y comparar las claves."
  ]
 },
 "crypto": {
  "frequency": [
   "En un texto corto, ¿tiene que ser la letra más frecuente la habitual del idioma?",
   "No. Las frecuencias son regularidades estadísticas, no certezas en una muestra pequeña."
  ],
  "vigenere": [
   "En un ejemplo alfabético con desplazamientos periódicos, ¿por qué una letra puede verse de dos maneras?",
   "Depende de la posición dentro del periodo."
  ],
  "otp": [
   "¿Qué condición distingue un cuaderno de un solo uso ideal?",
   "Clave aleatoria independiente, tan larga como el mensaje, usada una sola vez."
  ],
  "diffiehellman": [
   "¿Qué idea matemática permite a dos participantes acordar un valor común en Diffie–Hellman?",
   "Aplicar sus exponentes en distinto orden lleva al mismo producto de exponentes."
  ],
  "hashes": [
   "¿Que dos documentos tengan distinto resumen criptográfico permite afirmar que difieren?",
   "Sí para una misma función determinista. La igualdad de resúmenes no es una prueba matemática absoluta de identidad."
  ],
  "rsa": [
   "¿Son intercambiables conceptualmente clave pública y clave privada para la confidencialidad?",
   "No. Se comparte la pública del destinatario; el secreto de descifrado se protege."
  ],
  "signatures": [
   "Una firma válida, ¿mantiene secreto el documento?",
   "No. Sirve para comprobar integridad y autenticidad bajo la clave correspondiente."
  ]
 },
 "nim": {
  "positions": [
   "Una posición solo permite pasar a posiciones ganadoras para el rival. ¿Cómo se clasifica?",
   "Perdedora para quien mueve, bajo juego óptimo."
  ],
  "nim": [
   "Dos montones iguales en Nim normal. ¿Por qué puede responder el segundo jugador por simetría?",
   "Imita la reducción en el otro montón y restablece la igualdad."
  ],
  "stealing": [
   "¿Un argumento de robo de estrategia proporciona siempre una estrategia explícita?",
   "No. Puede descartar que el segundo tenga una ganadora sin construir los movimientos del primero."
  ],
  "grundy": [
   "Una posición tiene sucesores de valores Grundy cero y dos. ¿Cuál es su valor?",
   "Uno: el menor entero no negativo que falta."
  ],
  "minimax": [
   "¿Por qué en minimax no eliges la respuesta más favorable del adversario?",
   "Supones que escogerá la que minimiza tu resultado."
  ],
  "wythoff": [
   "¿Qué movimiento adicional distingue el juego de Wythoff de Nim con dos montones?",
   "Se puede quitar la misma cantidad positiva de ambos montones a la vez."
  ],
  "fibonacci-nim": [
   "¿Por qué dos posiciones con el mismo montón pueden diferir en Nim de Fibonacci?",
   "La retirada previa limita cuánto puede tomar el siguiente jugador."
  ]
 },
 "automata": {
  "elementary": [
   "Una fila evoluciona con una regla local. ¿Lees vecinos antes o después de actualizar esa fila?",
   "En la versión síncrona todos usan el estado anterior."
  ],
  "rule30": [
   "¿Un dibujo irregular de la regla 30 demuestra que usa azar?",
   "No. Una regla determinista puede producir patrones difíciles de anticipar."
  ],
  "life": [
   "Una célula viva tiene un solo vecino en el Juego de la Vida. ¿Sobrevive?",
   "No. La supervivencia requiere dos o tres vecinos vivos."
  ],
  "traffic": [
   "En un modelo simple de tráfico, ¿puede retroceder un atasco mientras los coches avanzan?",
   "Sí. El patrón de frenado puede desplazarse en sentido contrario a los vehículos."
  ],
  "ant": [
   "La hormiga vuelve a la misma casilla. ¿Se repite necesariamente el futuro?",
   "No. También cuentan la orientación y los colores de la cuadrícula."
  ],
  "sandpile": [
   "Una sola adición desencadena muchos derrumbes. ¿Qué explica la cascada?",
   "Cada redistribución puede llevar a vecinos hasta su umbral."
  ],
  "schelling": [
   "¿Puede emerger segregación colectiva aunque nadie exija vecinos exclusivamente iguales?",
   "Sí. Muchas decisiones locales moderadas pueden reforzarse al cambiar la composición vecinal."
  ]
 },
 "electrostatics": {
  "charge": [
   "Frotas dos objetos neutros y quedan cargados. ¿Se creó carga neta?",
   "Se transfirieron cargas; en el sistema aislado la carga total se conserva."
  ],
  "coulomb": [
   "Duplicas la separación de dos cargas puntuales. ¿Qué ocurre con la fuerza?",
   "Su magnitud se divide entre cuatro manteniendo ambas cargas."
  ],
  "fields": [
   "¿El campo en un punto depende de la pequeña carga de prueba?",
   "El campo externo no. La fuerza sobre la prueba sí depende de su carga."
  ],
  "voltage": [
   "Dos puntos tienen igual potencial. ¿Qué trabajo eléctrico neto implica mover una carga entre ellos en electrostática?",
   "Cero: importa la diferencia de potencial."
  ],
  "superposition": [
   "Dos campos iguales y opuestos coinciden en un punto. ¿Cómo se combinan?",
   "Vectorialmente: se anulan allí, sin que desaparezcan las fuentes."
  ],
  "millikan": [
   "Muchas gotas muestran cargas que son múltiplos de una misma cantidad. ¿Qué sugiere?",
   "La cuantización de la carga eléctrica."
  ],
  "points": [
   "¿Por qué una punta conductora presenta un campo superficial intenso?",
   "La geometría puede concentrar carga superficial en regiones de gran curvatura."
  ]
 },
 "electricity": {
  "current": [
   "Pasan seis culombios en dos segundos. ¿Qué intensidad media circula?",
   "Tres amperios. Un amperio equivale a un culombio por segundo."
  ],
  "ohms-law": [
   "Duplicas la tensión sobre un resistor óhmico a temperatura fija. ¿Qué pasa con la corriente?",
   "Se duplica porque la resistencia se mantiene constante."
  ],
  "series": [
   "Dos resistencias en serie, ¿comparten necesariamente la misma caída de tensión?",
   "Comparten corriente. Las caídas dependen de sus resistencias."
  ],
  "parallel": [
   "Dos ramas conectadas a los mismos dos nodos. ¿Qué comparten?",
   "La diferencia de potencial. Las corrientes pueden diferir."
  ],
  "electric-power": [
   "Un dispositivo recibe 12 V y consume 2 A. ¿Qué potencia recibe?",
   "24 W: multiplica la tensión por la corriente."
  ],
  "battery": [
   "¿Por qué la tensión terminal puede bajar al conectar una carga?",
   "La corriente produce caída de tensión en la resistencia interna de la fuente."
  ],
  "kirchhoff": [
   "En un nodo entran 3 A y salen 1 A por una rama. ¿Qué sale por la otra en régimen estacionario?",
   "2 A, por conservación de carga."
  ]
 },
 "rc": {
  "charging": [
   "Después de una constante de tiempo, ¿está completamente cargado un condensador ideal en un circuito RC?",
   "No. Desde cero alcanza aproximadamente el 63 % del valor final."
  ],
  "discharging": [
   "En una descarga ideal, ¿se pierde igual tensión en cada segundo?",
   "No. En iguales intervalos se pierde la misma fracción de la tensión restante."
  ],
  "filters": [
   "Un filtro RC atenúa más las oscilaciones rápidas al medir sobre el condensador. ¿Qué tipo es?",
   "Paso bajo. Compara la salida a frecuencias bajas y altas."
  ],
  "uses": [
   "¿Por qué un condensador puede suavizar una variación breve de tensión?",
   "Cambiar su tensión requiere transferir carga; la respuesta depende de la ruta disponible."
  ],
  "energy": [
   "Duplicas la tensión con la misma capacitancia. ¿Cómo cambia la energía almacenada?",
   "Se cuadruplica porque depende del cuadrado de la tensión."
  ],
  "build": [
   "Dos placas paralelas almacenan carga. Si duplicas el área enfrentada sin cambiar su separación, ¿qué pasa con la carga que admiten a la misma tensión?",
   "La nueva mitad ofrece otra zona igual de almacenamiento. A la misma tensión cabe el doble de carga, por lo que la capacidad se duplica."
  ],
  "timer": [
   "Un temporizador dispara al cruzar un umbral de tensión. ¿El tiempo de disparo es siempre RC?",
   "No. También depende de las tensiones inicial, final y umbral."
  ]
 },
 "control": {
  "loops": [
   "¿Dónde está la realimentación en un termostato?",
   "La temperatura medida vuelve al controlador y se compara con la deseada."
  ],
  "onoff": [
   "¿Por qué usar dos umbrales en un controlador de encendido y apagado?",
   "La histéresis evita conmutar continuamente cerca de un único valor."
  ],
  "proportional": [
   "El error se reduce a la mitad con control puramente proporcional. ¿Qué sucede con la corrección?",
   "También se reduce a la mitad si la ganancia permanece fija."
  ],
  "gain": [
   "¿Aumentar mucho la ganancia garantiza mejor control?",
   "No. Los retardos pueden generar oscilaciones o inestabilidad."
  ],
  "integral": [
   "¿Qué acumula la parte integral cuando persiste un error pequeño?",
   "El error a lo largo del tiempo; su acción puede corregir una desviación sostenida."
  ],
  "derivative": [
   "Dos errores tienen igual valor actual pero crecen a ritmos distintos. ¿Qué término los distingue?",
   "El derivativo, sensible a la tasa de cambio."
  ],
  "balance": [
   "¿Por qué equilibrar una vara exige responder a su movimiento además de su inclinación?",
   "Una corrección tardía puede sobrepasar el equilibrio; importa la velocidad de caída."
  ],
  "nature": [
   "La temperatura corporal sube y aumenta la pérdida de calor. ¿Qué tipo de realimentación es?",
   "Negativa: la respuesta contrarresta la desviación inicial."
  ]
 },
 "statistics": {
  "averages": [
   "Los valores son 2, 3 y 100. ¿Qué centro resiste mejor el valor extremo?",
   "La mediana, 3. La media se desplaza mucho hacia 100."
  ],
  "spread": [
   "Dos clases tienen media 7. ¿Significa que sus notas están igual de agrupadas?",
   "No. Compara dispersión, por ejemplo mediante desviación estándar."
  ],
  "normal": [
   "¿Una distribución con forma de campana es automáticamente normal?",
   "No. La normal es un modelo concreto; examina simetría, colas y adecuación."
  ],
  "sampling": [
   "Una encuesta enorme recoge solo voluntarios. ¿Garantiza representatividad?",
   "No. Aumentar el tamaño no corrige necesariamente el sesgo de selección."
  ],
  "correlation": [
   "Una correlación cercana a cero, ¿descarta cualquier relación?",
   "No. Puede existir una relación no lineal fuerte."
  ],
  "simpson": [
   "Un tratamiento parece mejor en dos subgrupos y peor al agruparlos. ¿Qué revisarías?",
   "Los pesos distintos de los subgrupos pueden invertir la comparación agregada."
  ],
  "zscores": [
   "Una nota está dos desviaciones por encima de la media. ¿Cuál es su puntuación z?",
   "Dos. Resta la media y divide por la desviación."
  ],
  "bias": [
   "Repites una medición sesgada mil veces. ¿Qué error disminuye y cuál puede persistir?",
   "El promedio reduce ruido aleatorio; el sesgo sistemático puede permanecer."
  ]
 },
 "powerlaws": {
  "benford": [
   "¿Debe aparecer el uno como primera cifra con frecuencia 1/9 en cualquier conjunto numérico?",
   "No. Algunos conjuntos que abarcan escalas siguen aproximadamente Benford; identificadores asignados pueden no hacerlo."
  ],
  "zipf": [
   "La segunda palabra más frecuente aparece aproximadamente la mitad que la primera. ¿Qué relación sugiere?",
   "Una ley de Zipf, que relaciona frecuencia y rango."
  ],
  "loglog": [
   "Una recta aparece en ejes logarítmicos para ambas variables. ¿Qué representa su pendiente?",
   "El exponente de una relación de potencia si ese modelo es adecuado."
  ],
  "tails": [
   "Dos distribuciones coinciden cerca de su centro. ¿Dónde buscarías diferencias en sucesos extremos?",
   "En las colas; la frecuencia de valores grandes puede ser muy distinta."
  ],
  "averages": [
   "¿Por qué una media puede cambiar mucho al añadir un solo valor de cola pesada?",
   "Un extremo puede aportar una fracción importante de la suma total."
  ],
  "richer": [
   "¿Cómo puede surgir una red con pocos nodos muy conectados?",
   "Si nuevas conexiones favorecen nodos ya populares, las diferencias se amplifican."
  ],
  "omori": [
   "¿Una ley de Omori predice el minuto de cada réplica?",
   "No. Describe aproximadamente cómo disminuye la tasa de réplicas con el tiempo."
  ]
 },
 "vectors": {
  "arrows": [
   "Dos flechas iguales se trasladan sin girarlas. ¿Representan el mismo vector libre?",
   "Sí. Conservan dirección, sentido y magnitud."
  ],
  "adding": [
   "Caminas tres pasos al este y cuatro al norte. ¿Cómo sumas los desplazamientos?",
   "Une cola con punta. La resultante va del origen al final y mide cinco."
  ],
  "dot-product": [
   "Dos vectores no nulos perpendiculares, ¿qué producto escalar tienen?",
   "Cero porque la proyección de uno sobre el otro se anula."
  ],
  "matrices": [
   "¿Cómo averiguas dónde lleva una matriz a un cuadrado unidad?",
   "Transforma los vectores básicos y combina las imágenes para reconstruir los vértices."
  ],
  "cross": [
   "¿Qué dirección tiene el producto vectorial de dos vectores no paralelos?",
   "Perpendicular a ambos; el orden determina el sentido por la regla de la mano derecha."
  ],
  "lines": [
   "¿Qué datos determinan una recta en forma vectorial?",
   "Un punto y un vector director no nulo; el parámetro recorre posiciones."
  ],
  "combinations": [
   "¿Dos vectores paralelos generan todo el plano mediante combinaciones lineales?",
   "No. Sus combinaciones permanecen sobre una recta."
  ]
 },
 "graphics": {
  "pixels": [
   "Una diagonal parece escalonada al ampliarla. ¿Qué revela?",
   "Una cuadrícula discreta de píxeles aproxima la línea continua."
  ],
  "colour": [
   "Mezclas luz roja y verde intensas en una pantalla. ¿Qué percibes típicamente?",
   "Amarillo por mezcla aditiva; mezclar pigmentos sigue otro mecanismo."
  ],
  "lerp": [
   "Entre 10 y 30, ¿qué valor da interpolar linealmente a un cuarto del recorrido?",
   "15. Suma a 10 un cuarto de la diferencia de veinte."
  ],
  "bezier": [
   "¿Tiene que pasar una curva Bézier por todos sus puntos de control?",
   "Normalmente solo por los extremos. Los interiores guían la forma."
  ],
  "splines": [
   "Dos tramos de spline se unen en un punto. ¿Eso garantiza una unión suave?",
   "Garantiza continuidad de posición; compara también las tangentes."
  ],
  "transforms": [
   "¿Trasladar y después rotar equivale siempre a rotar y después trasladar?",
   "No. El orden de composición puede cambiar el centro y el resultado."
  ],
  "projection": [
   "¿Por qué un objeto lejano parece menor en perspectiva?",
   "La proyección divide por la profundidad en el modelo de cámara."
  ],
  "shading": [
   "Dos caras de un cubo reciben luz de distinta intensidad. ¿Qué compararías?",
   "Los ángulos entre la dirección de la luz y las normales de las caras."
  ]
 },
 "circular": {
  "uniform": [
   "Un objeto gira a rapidez constante. ¿Tiene aceleración?",
   "Sí: cambia la dirección de la velocidad y la aceleración apunta hacia el centro."
  ],
  "periods": [
   "Una rueda da cinco vueltas por segundo. ¿Cuál es su periodo?",
   "Un quinto de segundo por vuelta."
  ],
  "curves": [
   "Una curva tiene la mitad de radio a igual rapidez. ¿Qué cambia en la aceleración centrípeta?",
   "Se duplica porque se divide la rapidez al cuadrado entre el radio."
  ],
  "loops": [
   "En la cima de un rizo, ¿hacia dónde apunta la aceleración centrípeta?",
   "Hacia el centro, que allí queda abajo. Suma fuerzas en esa dirección."
  ],
  "artificial-gravity": [
   "En una estación giratoria, ¿qué proporciona la aceleración hacia el eje?",
   "La fuerza de contacto del suelo sobre la persona."
  ],
  "centrifuge": [
   "Dos muestras giran con igual velocidad angular a distintos radios. ¿Cuál exige mayor aceleración centrípeta?",
   "La más alejada: la aceleración es proporcional al radio para velocidad angular fija."
  ],
  "conical": [
   "En un péndulo cónico, ¿qué componente de la tensión equilibra el peso?",
   "La vertical. La componente horizontal proporciona aceleración centrípeta."
  ]
 },
 "gravity": {
  "newton-gravity": [
   "Duplicas la distancia entre centros de dos masas. ¿Qué pasa con su atracción?",
   "Se divide entre cuatro si las masas permanecen constantes."
  ],
  "other-worlds": [
   "Un planeta tiene igual masa que la Tierra y doble radio. ¿Cómo cambia la gravedad superficial?",
   "Vale la cuarta parte al evaluar la ley inversa del cuadrado en la superficie."
  ],
  "cannonball": [
   "¿Por qué un objeto en órbita puede estar cayendo continuamente?",
   "Su movimiento transversal permite que la superficie se curve debajo de su trayectoria."
  ],
  "kepler": [
   "Dos planetas orbitan la misma estrella. ¿Cuál tarda más si uno tiene mayor semieje mayor?",
   "El de mayor semieje. El cuadrado del periodo escala con el cubo del semieje."
  ],
  "escape": [
   "¿Depende la rapidez ideal de escape de la masa del objeto pequeño?",
   "No. Masa inercial y gravitatoria se cancelan en el balance de energía."
  ],
  "satellites": [
   "¿Un satélite más lejano necesita mayor rapidez para una órbita circular alrededor de la misma masa?",
   "No. En una órbita circular más grande la rapidez es menor."
  ],
  "weighing": [
   "Conoces radio y gravedad superficial de un astro esférico. ¿Qué propiedad puedes inferir?",
   "Su masa, despejándola de la relación entre gravedad, masa y radio."
  ]
 },
 "tides": {
  "tidalforce": [
   "¿Por qué importa la diferencia de gravedad entre dos lados de la Tierra para las mareas?",
   "Las aceleraciones desiguales deforman el sistema; una aceleración uniforme no lo estiraría."
  ],
  "springneap": [
   "¿Cuándo suelen reforzarse las contribuciones de Luna y Sol a la marea?",
   "Cerca de luna nueva y llena, cuando sus direcciones se alinean."
  ],
  "locking": [
   "Ver siempre la misma cara lunar, ¿significa que la Luna no gira?",
   "Gira una vez sobre su eje por cada órbita."
  ],
  "coriolis": [
   "Una trayectoria parece desviarse en una plataforma giratoria. ¿Qué marco introduce Coriolis?",
   "El marco que gira; el término depende del movimiento relativo dentro de él."
  ],
  "foucault": [
   "¿Qué evidencia proporciona un péndulo de Foucault?",
   "El plano de oscilación cambia respecto al suelo de modo relacionado con la rotación terrestre y la latitud."
  ],
  "bays": [
   "¿Por qué dos bahías vecinas pueden tener amplitudes de marea distintas?",
   "La geometría y los periodos propios pueden amplificar o amortiguar la respuesta local."
  ],
  "predicting": [
   "¿Basta la fase lunar para conocer la hora exacta de pleamar en un puerto?",
   "No. Las componentes astronómicas y las condiciones locales determinan la predicción."
  ]
 },
 "planets": {
  "round": [
   "¿Por qué los cuerpos grandes tienden a ser redondeados?",
   "La autogravedad puede superar la resistencia del material y suavizar grandes irregularidades."
  ],
  "roche": [
   "¿Qué compara el límite de Roche?",
   "El efecto de marea de un cuerpo mayor con la capacidad de un satélite para mantenerse unido."
  ],
  "resonance": [
   "Dos lunas completan dos y una órbitas en el mismo tiempo. ¿Qué relación tienen sus periodos?",
   "Una resonancia aproximada 2:1; la más rápida tiene la mitad del periodo."
  ],
  "impacts": [
   "¿Por qué el tamaño de un cráter no identifica por sí solo la masa del impactor?",
   "También influyen velocidad, ángulo y material del terreno."
  ],
  "atmospheres": [
   "¿Por qué una atmósfera caliente con gases ligeros se retiene peor?",
   "Sus moléculas suelen moverse más deprisa respecto a la rapidez de escape."
  ],
  "lagrange": [
   "¿Un punto de Lagrange es un lugar sin gravedad?",
   "No. En el marco giratorio se equilibran los efectos que permiten acompañar la órbita."
  ],
  "hill": [
   "¿Qué estima la esfera de Hill de un planeta?",
   "La región donde puede retener satélites frente a las perturbaciones de la estrella."
  ]
 },
 "momentum": {
  "impulse": [
   "La fuerza actúa la mitad de tiempo, con el doble de valor constante. ¿Qué cambia en el impulso?",
   "Permanece igual: fuerza por duración."
  ],
  "conservation-momentum": [
   "Dos patinadores se empujan desde reposo. ¿Quién adquiere mayor cantidad de movimiento en magnitud?",
   "Ambos adquieren magnitudes iguales y sentidos opuestos en el sistema aislado."
  ],
  "sticky": [
   "Dos carros se pegan al chocar. ¿Qué se conserva en un sistema aislado?",
   "La cantidad de movimiento total; la energía cinética puede disminuir."
  ],
  "bouncy": [
   "Dos bolas idénticas chocan frontalmente de forma elástica, una inicialmente quieta. ¿Qué ocurre idealmente?",
   "Intercambian velocidades."
  ],
  "glancing": [
   "En un choque oblicuo, ¿por qué escribes dos ecuaciones de cantidad de movimiento?",
   "Se conservan por separado las componentes horizontales y verticales si faltan impulsos externos."
  ],
  "com": [
   "Una persona camina dentro de una barca libre. ¿Qué hace el centro de masas conjunto horizontalmente?",
   "Mantiene su movimiento si el impulso externo horizontal es despreciable."
  ],
  "stacked": [
   "Una pelota ligera sobre otra pesada puede rebotar muy alto. ¿De dónde procede su energía extra?",
   "De la transferencia de energía y cantidad de movimiento durante la secuencia de choques."
  ]
 },
 "rockets": {
  "thrust": [
   "¿Por qué una nave puede cambiar de movimiento en el vacío?",
   "Al expulsar masa cambia la cantidad de movimiento del resto del sistema; no necesita empujar el aire."
  ],
  "rocket-equation": [
   "¿El mismo porcentaje de masa expulsada y la misma velocidad relativa producen igual cambio ideal de velocidad?",
   "Sí en el modelo ideal sin fuerzas externas; importa la razón de masas."
  ],
  "staging": [
   "¿Qué ventaja conceptual tiene dejar atrás una etapa vacía en una misión espacial?",
   "La nave deja de acelerar estructura que ya no necesita."
  ],
  "orbital": [
   "¿Llegar a gran altura basta para permanecer en órbita?",
   "No. También hace falta suficiente velocidad transversal compatible con esa órbita."
  ],
  "gravity-assist": [
   "En una asistencia gravitatoria, ¿respecto a qué cuerpo puede cambiar la rapidez de la sonda?",
   "Respecto al Sol, al intercambiar cantidad de movimiento con un planeta que también se desplaza."
  ],
  "engines": [
   "¿Empuje y eficiencia de utilización del propelente son la misma medida?",
   "No. Uno mide fuerza; la otra compara el efecto obtenido con el propelente consumido."
  ],
  "reentry": [
   "¿Por qué una cápsula orbital debe disipar tanta energía durante el regreso?",
   "Lleva gran energía cinética orbital. El calentamiento se relaciona con el flujo de aire comprimido y disipativo."
  ]
 },
 "series": {
  "arithmetic": [
   "Una sucesión aumenta siempre en tres. ¿Qué distingue su regla de una geométrica?",
   "Mantiene constante la diferencia entre términos, no la razón."
  ],
  "geometric": [
   "Una suma infinita empieza en uno y cada término es la mitad del anterior. ¿Puede ser finita?",
   "Sí. Las sumas parciales se acercan a dos."
  ],
  "zeno": [
   "Recorres media distancia restante cada vez. ¿Por qué infinitas etapas no implican distancia infinita?",
   "Las longitudes disminuyen geométricamente y su suma converge."
  ],
  "harmonic": [
   "Los términos 1/n tienden a cero. ¿Garantiza eso convergencia de la serie?",
   "No. Agrupar términos en bloques muestra que la suma armónica crece sin límite."
  ],
  "fibonacci": [
   "¿Qué dos datos necesitas para continuar una sucesión de Fibonacci?",
   "Los dos términos anteriores, porque el siguiente es su suma."
  ],
  "number-e": [
   "¿Por qué aparece e en el interés compuesto continuo?",
   "Es el límite del factor de crecimiento al capitalizar cada vez más frecuentemente a tasa fija."
  ],
  "loans": [
   "Una cuota mensual fija, ¿reduce siempre el capital por el importe completo?",
   "Primero cubre los intereses del periodo; el resto amortiza capital."
  ],
  "pi": [
   "Una serie aproxima pi. ¿Basta añadir un término para conocer cuántas cifras son fiables?",
   "Necesitas una cota del error restante o una justificación equivalente."
  ]
 },
 "recursion": {
  "hanoi": [
   "Para mover una torre de cuatro discos, ¿qué subproblema aparece dos veces?",
   "Mover tres discos: antes y después de desplazar el mayor."
  ],
  "recurrences": [
   "Una regla recursiva sin caso inicial, ¿determina una sucesión única?",
   "No. La misma relación admite soluciones distintas según los valores iniciales."
  ],
  "binet": [
   "¿Por qué una fórmula cerrada para Fibonacci puede usar raíces irracionales y producir enteros?",
   "Las contribuciones conjugadas se combinan según la recurrencia y los valores iniciales enteros."
  ],
  "collatz": [
   "Probar Collatz para un millón de enteros, ¿demuestra la conjetura?",
   "No. Una verificación finita deja infinitos casos posibles."
  ],
  "steady": [
   "Un valor queda fijo al aplicar una regla. ¿Toda iteración cercana converge a él?",
   "No. La estabilidad depende de cómo cambian las perturbaciones cercanas."
  ],
  "counting": [
   "Al contar caminos hasta un nodo, ¿cómo usas recursión?",
   "Suma los caminos hasta sus predecesores válidos, con un caso inicial definido."
  ],
  "dragon": [
   "¿Qué distingue una curva dragón de una línea simplemente alargada?",
   "Cada iteración sustituye segmentos mediante giros según una regla recursiva."
  ]
 },
 "light": {
  "reflection": [
   "Un rayo forma 30 grados con un espejo. ¿Qué ángulo de incidencia tiene?",
   "60 grados. Los ángulos de incidencia y reflexión se miden desde la normal."
  ],
  "refraction": [
   "Un rayo entra oblicuamente en un medio de mayor índice. ¿Hacia dónde gira?",
   "Hacia la normal. La frecuencia se conserva y disminuye la longitud de onda."
  ],
  "tir": [
   "¿Puede haber reflexión interna total al pasar de aire a vidrio ordinario?",
   "No en esa dirección. Se necesita pasar de mayor a menor índice y superar el ángulo crítico."
  ],
  "lenses": [
   "Una lente convergente recibe rayos paralelos a su eje. ¿Dónde se reúnen idealmente?",
   "En el foco del lado de salida, según el modelo de lente delgada."
  ],
  "color": [
   "Una camiseta roja bajo luz sin componente roja puede parecer oscura. ¿Por qué?",
   "Solo puede reflejar parte de la luz que recibe."
  ],
  "mirrors": [
   "Un haz de rayos paralelos al eje llega cerca del centro de un espejo cóncavo. ¿Hacia dónde viajan los rayos reflejados?",
   "La superficie tiene distinta inclinación en cada punto. Al reflejarse, los rayos cercanos al eje convergen aproximadamente en un punto llamado foco."
  ],
  "polarisation": [
   "Cruzas dos polarizadores ideales a 90 grados. ¿Qué pasa con la luz transmitida?",
   "La componente seleccionada por el primero queda bloqueada por el segundo."
  ]
 },
 "waveoptics": {
  "young": [
   "Dos rendijas iluminadas coherentemente crean franjas. ¿Qué determina una franja brillante?",
   "La diferencia de caminos debe corresponder a interferencia constructiva, considerando las fases iniciales."
  ],
  "grating": [
   "A igual longitud de onda, ¿cómo separa colores una red de difracción?",
   "Las distintas longitudes de onda tienen máximos a distintos ángulos en un orden dado."
  ],
  "films": [
   "Una película de jabón cambia de color al variar el espesor. ¿Qué cambia?",
   "La diferencia de fase de las reflexiones en ambas superficies."
  ],
  "interferometers": [
   "¿Por qué una pequeña variación de longitud puede desplazar las franjas de un interferómetro?",
   "Cambia la fase relativa de los dos haces recombinados."
  ],
  "singleslit": [
   "Estrechas una rendija. ¿El máximo central de difracción se hace más estrecho?",
   "Se ensancha; la extensión angular aumenta al disminuir la apertura."
  ],
  "xray": [
   "¿Por qué los rayos X revelan separaciones atómicas en un cristal?",
   "Sus longitudes de onda son comparables con las separaciones entre planos cristalinos."
  ],
  "newton-rings": [
   "¿Qué hace circulares los anillos de Newton en la geometría habitual?",
   "Los puntos de igual espesor de la película de aire forman círculos."
  ]
 },
 "skyoptics": {
  "rainbow": [
   "¿Por qué un arcoíris primario se observa con el Sol a la espalda?",
   "Las gotas devuelven hacia el observador luz refractada y reflejada internamente en direcciones particulares."
  ],
  "double": [
   "¿Qué diferencia óptica invierte los colores del arco secundario?",
   "Una segunda reflexión interna dentro de la gota cambia el patrón angular."
  ],
  "halos": [
   "Un halo aparece alrededor del Sol con nubes altas. ¿Qué partículas suelen intervenir?",
   "Cristales de hielo que refractan luz en direcciones preferentes."
  ],
  "mirages": [
   "¿Por qué parece haber agua sobre una carretera caliente?",
   "El gradiente térmico cambia el índice del aire y curva rayos del cielo hacia el observador."
  ],
  "bluesky": [
   "¿Por qué el cielo despejado suele verse azul lejos del Sol?",
   "Las moléculas dispersan más intensamente las longitudes de onda cortas."
  ],
  "coronas": [
   "Una corona pequeña rodea la Luna entre nubes finas. ¿Qué mecanismo puede producirla?",
   "Difracción en gotas pequeñas; el tamaño angular depende del tamaño de las gotas."
  ],
  "polarised-sky": [
   "Al girar un filtro polarizador cambia el brillo del cielo. ¿Qué revela?",
   "La luz dispersada está parcialmente polarizada y depende de la dirección de observación."
  ]
 },
 "telescopes": {
  "angular": [
   "Dos objetos de distinto tamaño parecen igual de grandes. ¿Qué magnitud coincidirá?",
   "Su tamaño angular; compara tamaño físico dividido por distancia para ángulos pequeños."
  ],
  "telescope": [
   "¿Qué ventaja aporta un objetivo de mayor diámetro además del aumento posible?",
   "Recoge más luz y mejora el límite de resolución por difracción."
  ],
  "resolution": [
   "¿Aumentar una imagen borrosa separa dos estrellas no resueltas?",
   "No crea información angular ausente. La apertura, longitud de onda y condiciones limitan la resolución."
  ],
  "microscopes": [
   "¿Por qué importa la apertura numérica de un microscopio?",
   "Determina el intervalo angular de luz recogida y condiciona el detalle resoluble."
  ],
  "interferometry": [
   "Dos telescopios separados combinan sus señales. ¿Qué aporta una base más larga?",
   "Mayor resolución angular en la dirección correspondiente a la base."
  ],
  "seeing": [
   "Una estrella parece temblar en una noche turbulenta. ¿Qué limita la imagen?",
   "Las variaciones atmosféricas del índice de refracción distorsionan el frente de onda."
  ],
  "cameras": [
   "Con igual escena y tiempo de exposición, ¿qué suele ocurrir al abrir el diafragma?",
   "Llega más luz; también cambia la profundidad de campo."
  ]
 },
 "fluids": {
  "pressure": [
   "Una misma fuerza se reparte sobre la mitad de área. ¿Qué pasa con la presión media?",
   "Se duplica: divide fuerza perpendicular entre superficie."
  ],
  "depth": [
   "Dos recipientes de forma distinta contienen la misma agua abierta al aire. ¿Qué presión hay a igual profundidad?",
   "La misma en equilibrio si comparten presión superficial y gravedad."
  ],
  "archimedes": [
   "Un objeto flota en reposo. ¿Cuánto pesa el líquido desplazado?",
   "Lo mismo que el objeto: el empuje equilibra su peso."
  ],
  "bernoulli": [
   "En un tubo horizontal ideal, el flujo se acelera. ¿Qué predice Bernoulli sobre la presión estática?",
   "Disminuye si se cumplen flujo estacionario, incompresibilidad y pérdidas despreciables."
  ],
  "hydraulics": [
   "Un pistón de salida tiene diez veces el área. ¿Obtienes diez veces el trabajo?",
   "No. Idealmente multiplica la fuerza, pero recorre una décima parte de la distancia."
  ],
  "torricelli": [
   "Dos agujeros de un depósito abierto tienen diferente profundidad. ¿Cuál da mayor rapidez ideal de salida?",
   "El más profundo, por la mayor diferencia de altura respecto a la superficie."
  ],
  "siphons": [
   "Un sifón lleno une un depósito con una salida más baja. ¿Qué mantiene el flujo idealmente?",
   "La diferencia de altura entre superficie y salida, con una columna continua de líquido."
  ]
 },
 "flight": {
  "drag": [
   "Un ciclista duplica la rapidez respecto al aire. ¿Se duplica necesariamente la resistencia?",
   "En el régimen cuadrático puede cuadruplicarse. Comprueba el modelo de arrastre."
  ],
  "terminal": [
   "Un objeto alcanza velocidad terminal. ¿Desaparece la gravedad?",
   "No. El arrastre y otras fuerzas equilibran el peso; la aceleración se anula."
  ],
  "lift": [
   "Un ala desvía aire hacia abajo. ¿Qué intercambio ayuda a explicar la sustentación?",
   "El cambio de cantidad de movimiento del aire corresponde a una fuerza sobre el ala."
  ],
  "gliding": [
   "Un planeador pierde un metro de altura por cada veinte horizontales en aire quieto. ¿Qué representa veinte?",
   "Su relación de planeo bajo esas condiciones."
  ],
  "flaps": [
   "¿Por qué desplegar flaps permite volar más lentamente durante una aproximación?",
   "Pueden aumentar la sustentación disponible a baja rapidez, generalmente con más resistencia."
  ],
  "hover": [
   "Un helicóptero permanece a altura constante en aire quieto. ¿Qué iguala en promedio el empuje vertical?",
   "El peso, si no hay otra fuerza vertical apreciable."
  ],
  "propulsion": [
   "¿Cómo puede una hélice impulsar una aeronave?",
   "Acelera aire hacia atrás y recibe una fuerza hacia delante."
  ]
 },
 "viscous": {
  "viscosity": [
   "Dos capas de líquido se deslizan a distintas velocidades. ¿Qué representa la viscosidad?",
   "La resistencia interna al movimiento relativo entre capas."
  ],
  "pipes": [
   "A igual caída de presión, duplicas el radio de un tubo en flujo de Poiseuille. ¿Cómo cambia el caudal?",
   "Se multiplica por dieciséis por su dependencia con la cuarta potencia del radio."
  ],
  "reynolds": [
   "¿Qué compara el número de Reynolds?",
   "Efectos inerciales y viscosos usando escalas de velocidad y longitud."
  ],
  "lowre": [
   "¿Por qué un movimiento de ida y vuelta idéntico es poco eficaz para nadar a Reynolds muy bajo?",
   "Al invertirse el movimiento, el flujo idealmente reversible deshace el avance."
  ],
  "stokes": [
   "Una esfera diminuta cae lentamente y a rapidez constante. ¿Qué fuerzas deben equilibrarse?",
   "Peso, empuje y arrastre viscoso; la fuerza neta es cero."
  ],
  "strange": [
   "Una mezcla se vuelve más resistente al removerla deprisa. ¿Es newtoniana con viscosidad fija?",
   "No bajo esa observación: su respuesta depende de la tasa de deformación."
  ],
  "lubrication": [
   "¿Cómo reduce el desgaste una película lubricante entre superficies?",
   "Puede separar las superficies y transmitir carga mediante presión en la película."
  ]
 },
 "thermo": {
  "temperature": [
   "Dos objetos están a la misma temperatura. ¿Tienen necesariamente igual energía interna?",
   "No. Importan la cantidad de materia y su naturaleza."
  ],
  "heat": [
   "¿Qué dirección tiene la transferencia espontánea neta de calor entre dos cuerpos en contacto?",
   "Del de mayor temperatura al de menor temperatura hasta el equilibrio."
  ],
  "gas-law": [
   "Duplicas la temperatura absoluta de un gas ideal a volumen y cantidad fijos. ¿Qué pasa con la presión?",
   "Se duplica. Usa temperatura en kelvin."
  ],
  "phases": [
   "El hielo puro se funde a presión constante. ¿Por qué puede absorber calor sin calentarse?",
   "La energía se emplea en el cambio de fase."
  ],
  "engines": [
   "¿Puede un motor térmico cíclico convertir íntegramente en trabajo el calor tomado de un único foco?",
   "No. El segundo principio exige otras consecuencias, como ceder calor a un foco frío."
  ],
  "entropy": [
   "¿Una disminución local de entropía contradice el segundo principio?",
   "No si la entropía total del sistema y su entorno no disminuye."
  ],
  "heatpumps": [
   "Una bomba de calor entrega más calor que el trabajo eléctrico recibido. ¿Crea energía?",
   "No. También transporta calor desde el foco frío."
  ],
  "adiabatic": [
   "Un gas se comprime adiabáticamente. ¿Significa que su temperatura permanece constante?",
   "No. Adiabático significa sin intercambio de calor; el trabajo puede aumentar la temperatura."
  ]
 },
 "reactions": {
  "balancing": [
   "Al equilibrar una ecuación química, ¿cambias subíndices o coeficientes?",
   "Los coeficientes. Cambiar subíndices modificaría las sustancias."
  ],
  "moles": [
   "¿Un mol de agua y uno de hierro pesan lo mismo?",
   "No. Contienen el mismo número de entidades especificadas, pero sus masas molares difieren."
  ],
  "recipes": [
   "Una receta pide dos piezas A por una B. Tienes cinco A y diez B. ¿Qué limita el total?",
   "A permite solo dos unidades completas. Compara cantidades según la proporción requerida."
  ],
  "rates": [
   "Una concentración baja seis unidades en tres segundos. ¿Qué calculas como rapidez media de desaparición?",
   "Dos unidades de concentración por segundo, tomando la disminución en valor positivo."
  ],
  "heat": [
   "Una reacción calienta el entorno a presión constante. ¿Qué signo espera el sistema para su cambio de entalpía?",
   "Negativo: cede calor al entorno."
  ],
  "catalysts": [
   "¿Un catalizador cambia la composición de equilibrio a temperatura fija?",
   "No. Facilita llegar al equilibrio al modificar las velocidades."
  ],
  "equilibrium": [
   "En equilibrio químico, ¿dejan de ocurrir reacciones microscópicas?",
   "No. Las velocidades directa e inversa coinciden."
  ],
  "ph": [
   "Si el pH disminuye en una unidad, ¿cómo cambia la actividad del ion hidrógeno?",
   "Se multiplica por diez por la definición logarítmica."
  ]
 },
 "bonding": {
  "valence": [
   "¿Por qué se comparan los electrones de valencia al estudiar enlaces?",
   "Son los electrones externos más directamente implicados en la interacción química."
  ],
  "ionic": [
   "¿Un cristal iónico consiste siempre en parejas aisladas de iones?",
   "No. En una red cada ion interactúa con varios vecinos."
  ],
  "covalent": [
   "¿Qué caracteriza un enlace covalente en un dibujo de Lewis?",
   "Un par electrónico compartido entre dos átomos."
  ],
  "multiple": [
   "¿Un doble enlace comparte dos electrones o dos pares?",
   "Dos pares, cuatro electrones en esa representación."
  ],
  "lewis": [
   "¿Qué compruebas tras dibujar una estructura de Lewis?",
   "El total de electrones de valencia y su distribución, teniendo en cuenta la carga."
  ],
  "formal": [
   "¿La carga formal es idéntica a la carga física parcial?",
   "No. Es una contabilidad que reparte por igual los electrones de enlace."
  ],
  "resonance": [
   "¿Las formas resonantes son moléculas distintas que se alternan?",
   "No. Son representaciones de una misma estructura electrónica deslocalizada."
  ],
  "exceptions": [
   "¿El octeto se cumple sin excepción?",
   "No. Hay especies con electrones impares o con octetos incompletos y otros casos que requieren modelos apropiados."
  ],
  "metallic": [
   "¿Por qué un metal puede conducir aunque sus átomos formen una red sólida?",
   "Hay estados electrónicos extendidos que permiten transportar carga."
  ]
 },
 "shapes": {
  "domains": [
   "¿Un doble enlace cuenta como dos dominios al predecir la geometría electrónica básica?",
   "Cuenta como una región de densidad electrónica alrededor del átomo central."
  ],
  "lone": [
   "Una molécula tiene cuatro dominios, uno de ellos un par libre. ¿Qué forma molecular típica resulta?",
   "Trigonal piramidal. La geometría electrónica y la disposición de los núcleos no son iguales."
  ],
  "bigger": [
   "Cinco dominios electrónicos se reparten idealmente de qué manera?",
   "En una bipirámide trigonal con posiciones axiales y ecuatoriales."
  ],
  "polar-bonds": [
   "¿Qué hace polar un enlace entre dos átomos?",
   "Una distribución desigual de densidad electrónica, relacionada con sus electronegatividades."
  ],
  "polar-molecules": [
   "¿Una molécula con enlaces polares tiene necesariamente dipolo neto?",
   "No. La simetría puede cancelar los dipolos de enlace."
  ],
  "hybrid": [
   "¿Qué modelo relaciona cuatro direcciones tetraédricas equivalentes con orbitales híbridos?",
   "La hibridación sp³ en el modelo de enlace de valencia."
  ],
  "sigma-pi": [
   "¿Por qué un doble enlace restringe la rotación?",
   "Girar rompe el solapamiento lateral necesario para su componente pi."
  ],
  "mo": [
   "Dos electrones ocupan un orbital antienlazante. ¿Aumenta el orden de enlace?",
   "Lo reduce respecto a ocupar orbitales enlazantes."
  ]
 },
 "imf": {
  "forces": [
   "Al hervir agua, ¿se rompen principalmente los enlaces covalentes O–H?",
   "No. Se separan moléculas al superar interacciones intermoleculares."
  ],
  "dispersion": [
   "¿Por qué se atraen incluso átomos neutros sin dipolo permanente?",
   "Las fluctuaciones electrónicas originan fuerzas de dispersión."
  ],
  "hbonds": [
   "¿Todo compuesto con hidrógeno forma puentes de hidrógeno fuertes entre sus moléculas?",
   "No. Importan el enlace del hidrógeno y la presencia de aceptores apropiados."
  ],
  "phases": [
   "¿Qué cambia al cruzar una línea de coexistencia en un diagrama de fases?",
   "La fase estable puede cambiar según presión y temperatura."
  ],
  "vapour": [
   "Un líquido volátil en un recipiente cerrado alcanza presión constante. ¿Ha cesado la evaporación?",
   "No. En equilibrio compensan evaporación y condensación."
  ],
  "dissolving": [
   "¿Por qué la polaridad importa al disolver una sustancia?",
   "Las nuevas interacciones soluto-disolvente deben competir con las que se rompen."
  ],
  "colligative": [
   "Dos disoluciones ideales tienen igual cantidad efectiva de partículas disueltas. ¿Qué efectos pueden parecerse?",
   "Propiedades coligativas como el descenso relativo de la presión de vapor bajo condiciones comparables."
  ],
  "chromatography": [
   "Una mancha avanza menos en una cromatografía. ¿Qué puede significar?",
   "Mayor retención relativa por la fase estacionaria bajo esas condiciones."
  ],
  "distillation": [
   "¿Qué propiedad aprovecha principalmente una destilación?",
   "Las diferencias de volatilidad entre componentes de la mezcla."
  ]
 },
 "thermochem": {
  "enthalpy": [
   "¿El calor a presión constante puede relacionarse con una función de estado?",
   "Sí, con el cambio de entalpía si el trabajo relevante es de expansión."
  ],
  "calorimetry": [
   "En un calorímetro ideal, el agua gana calor. ¿Cómo infieres el calor de la muestra?",
   "Por balance de energía, con signo opuesto e incluyendo el calorímetro cuando corresponda."
  ],
  "bonds": [
   "¿Romper un enlace químico libera energía por sí solo?",
   "Requiere energía. La formación de nuevos enlaces puede compensarla."
  ],
  "hess": [
   "Dos rutas químicas tienen los mismos estados inicial y final. ¿Qué predice la ley de Hess?",
   "El mismo cambio total de entalpía."
  ],
  "formation": [
   "¿Qué significa formar una sustancia desde los elementos en sus estados estándar?",
   "Es la referencia para su entalpía estándar de formación por mol de producto."
  ],
  "entropy": [
   "Un gas se expande a más volumen disponible. ¿Qué suele pasar con sus microestados accesibles?",
   "Aumentan y con ellos la entropía en la expansión ideal correspondiente."
  ],
  "gibbs": [
   "¿Un cambio de Gibbs negativo significa que el proceso será rápido?",
   "No. Indica favorabilidad termodinámica bajo las condiciones especificadas; la cinética es otra cuestión."
  ],
  "coupling": [
   "¿Cómo puede avanzar un proceso con cambio de Gibbs positivo?",
   "Al acoplarse físicamente a otro suficientemente favorable para que la suma sea negativa."
  ]
 },
 "equilibrium": {
  "dynamic": [
   "La concentración en un recipiente deja de cambiar. ¿Basta para probar equilibrio dinámico?",
   "No por sí sola. En equilibrio deben compensarse las velocidades directa e inversa."
  ],
  "k": [
   "¿Un valor grande de K significa que no queda reactivo en absoluto?",
   "No. Favorece productos en equilibrio según la expresión y condiciones dadas."
  ],
  "q": [
   "El cociente Q es menor que K. ¿En qué sentido hay tendencia neta inicial?",
   "Hacia productos hasta acercar Q a K."
  ],
  "ice": [
   "¿Qué representan las tres filas de una tabla de equilibrio?",
   "Cantidad inicial, cambio estequiométrico y cantidad final de equilibrio."
  ],
  "lechatelier": [
   "Añades reactivo a un sistema en equilibrio. ¿Cambia K automáticamente?",
   "A temperatura fija, no. Cambia Q y el sistema puede reajustar su composición."
  ],
  "haber": [
   "¿Por qué el equilibrio y la velocidad pueden favorecer decisiones distintas en un proceso industrial?",
   "La condición que favorece el rendimiento de equilibrio puede hacer más lento alcanzarlo."
  ],
  "solubility": [
   "¿Un sólido puro aparece como concentración variable en la expresión usual del producto de solubilidad?",
   "No. Su actividad se toma constante en esa formulación."
  ],
  "precipitation": [
   "El producto iónico supera el producto de solubilidad. ¿Qué predice la comparación?",
   "La precipitación es termodinámicamente favorable; el tiempo observado depende de la cinética."
  ]
 },
 "acids": {
  "bronsted": [
   "¿Qué ha cambiado entre un ácido y su base conjugada?",
   "Un protón. El ácido lo dona y deja la base conjugada."
  ],
  "strength": [
   "¿Un ácido fuerte significa necesariamente una disolución concentrada?",
   "No. Fuerza describe el equilibrio de ionización; concentración expresa cantidad por volumen."
  ],
  "weak-ph": [
   "¿Puedes identificar directamente concentración de ácido débil con concentración de protones?",
   "No. Necesitas el equilibrio de disociación y la concentración inicial."
  ],
  "buffers": [
   "¿Por qué un tampón contiene un ácido débil y su base conjugada?",
   "Uno responde a base añadida y la otra a ácido añadido, dentro de su capacidad."
  ],
  "capacity": [
   "Dos tampones tienen igual pH y distinta concentración total. ¿Resisten igual una adición de ácido?",
   "No necesariamente. El más concentrado suele disponer de mayor capacidad."
  ],
  "titration": [
   "¿Coinciden siempre punto de equivalencia y pH siete?",
   "No. Equivalencia expresa proporción estequiométrica; el pH depende de las especies restantes."
  ],
  "indicators": [
   "¿Qué buscas al elegir un indicador para una valoración?",
   "Que su intervalo de viraje caiga en la zona de cambio brusco de pH."
  ],
  "amino": [
   "¿Puede un aminoácido tener grupos con cargas opuestas y carga neta cero?",
   "Sí. Una forma zwitteriónica combina ambas cargas."
  ],
  "ocean": [
   "¿Que el océano se acidifique significa necesariamente que su pH ya sea inferior a siete?",
   "No. Significa que el pH disminuye respecto al valor anterior."
  ]
 },
 "electrochem": {
  "redox": [
   "¿Quién se oxida al transferirse un electrón?",
   "La especie que lo pierde. La reducción corresponde a ganarlo."
  ],
  "activity": [
   "¿La tendencia termodinámica de un metal a oxidarse fija por sí sola su velocidad de corrosión?",
   "No. También influyen barreras cinéticas y capas superficiales."
  ],
  "cells": [
   "¿Dónde ocurre la reducción en una celda electroquímica?",
   "En el cátodo, tanto en celdas galvánicas como electrolíticas."
  ],
  "potentials": [
   "Para hallar el potencial estándar de una pila, ¿sumas dos potenciales tabulados de reducción?",
   "Resta el del ánodo al del cátodo usando ambos como potenciales de reducción."
  ],
  "nernst": [
   "¿Por qué una pila puede cambiar de voltaje aunque los materiales de electrodo sean los mismos?",
   "Las actividades de las especies intervienen en el potencial según Nernst."
  ],
  "electrolysis": [
   "¿Qué diferencia energética caracteriza la electrólisis?",
   "Una fuente externa impulsa una transformación no espontánea en esas condiciones."
  ],
  "batteries": [
   "Dos baterías indican igual tensión nominal. ¿Guardan necesariamente igual energía?",
   "No. También importa la carga que pueden entregar y cómo varía la tensión."
  ],
  "corrosion": [
   "¿Por qué la corrosión puede tener zonas anódicas y catódicas separadas?",
   "La oxidación y reducción se conectan por transporte electrónico e iónico."
  ],
  "fuelcells": [
   "¿En qué se distingue una pila de combustible de una batería cerrada típica?",
   "Los reactivos se suministran desde fuera mientras funciona."
  ]
 },
 "organic": {
  "carbon": [
   "¿Por qué el carbono forma esqueletos diversos?",
   "Puede establecer cuatro enlaces y enlazarse consigo mismo en cadenas, anillos y ramificaciones."
  ],
  "skeletal": [
   "En una fórmula esquelética sin etiquetas, ¿qué suele representar un vértice?",
   "Un carbono. Se infieren hidrógenos respetando su valencia."
  ],
  "isomers": [
   "Dos compuestos tienen igual fórmula molecular. ¿Deben tener igual conectividad?",
   "No. Los isómeros constitucionales comparten fórmula y difieren en conexiones."
  ],
  "naming": [
   "¿Qué decides antes de numerar sustituyentes en un nombre sistemático?",
   "La estructura principal y el grupo funcional prioritario cuando corresponde."
  ],
  "functional": [
   "Dos moléculas de tamaños distintos comparten un grupo alcohol. ¿Qué comportamiento pueden compartir?",
   "Interacciones y propiedades asociadas al grupo hidroxilo, aunque el resto del esqueleto también influye."
  ],
  "unsaturation": [
   "¿Qué puede representar una unidad de insaturación?",
   "Un anillo o un doble enlace; un triple aporta dos."
  ],
  "benzene": [
   "¿Por qué los enlaces del benceno no se describen bien como tres simples y tres dobles fijos?",
   "La deslocalización electrónica hace equivalentes las seis posiciones de enlace."
  ],
  "making": [
   "¿Un dibujo de producto demuestra que una transformación orgánica es viable?",
   "No. Deben respetarse conectividad, conservación y condiciones químicas; un esquema solo plantea una hipótesis."
  ]
 },
 "colour": {
  "absorb": [
   "Una sustancia absorbe principalmente azul. ¿La luz transmitida tendrá más o menos azul?",
   "Menos. El color percibido depende de las longitudes que llegan al observador."
  ],
  "flames": [
   "¿Por qué distintos elementos pueden dar líneas de emisión distintas?",
   "Tienen separaciones diferentes entre niveles energéticos permitidos."
  ],
  "conjugation": [
   "¿Qué suele ocurrir al extender un sistema conjugado?",
   "Puede disminuir la separación energética de ciertas transiciones y desplazar la absorción."
  ],
  "metals": [
   "Dos complejos del mismo metal muestran colores distintos. ¿Qué puede cambiar?",
   "Los ligandos y su entorno modifican la estructura energética y las transiciones."
  ],
  "pigments": [
   "¿Mezclar pintura azul y amarilla equivale a sumar luces azul y amarilla?",
   "No. Los pigmentos eliminan partes del espectro por absorción."
  ],
  "glow": [
   "Una muestra sigue brillando después de apagar la fuente. ¿Qué comparas con fluorescencia instantánea?",
   "La duración de la emisión puede revelar estados excitados de vida más larga."
  ],
  "uv": [
   "¿Por qué una molécula aparentemente incolora puede absorber radiación?",
   "Su banda de absorción puede estar fuera del visible, por ejemplo en ultravioleta."
  ]
 },
 "biochem": {
  "building-blocks": [
   "¿Qué distingue un polímero de una simple mezcla de monómeros?",
   "Los monómeros del polímero están unidos en una estructura molecular."
  ],
  "amino": [
   "¿Qué parte cambia entre los aminoácidos habituales de las proteínas?",
   "La cadena lateral, que influye en carga, polaridad e interacciones."
  ],
  "folding": [
   "Dos regiones alejadas en la secuencia aparecen juntas en una proteína. ¿Cómo es posible?",
   "El plegamiento aproxima residuos distantes en la cadena lineal."
  ],
  "enzymes": [
   "¿Una enzima cambia la diferencia de energía libre entre reactivos y productos?",
   "No. Reduce la barrera cinética de una ruta y facilita alcanzar el equilibrio."
  ],
  "dna": [
   "¿Por qué las dos hebras del ADN se describen como complementarias?",
   "Las bases se aparean de forma específica, con las hebras orientadas en sentidos opuestos."
  ],
  "membranes": [
   "¿Por qué una bicapa presenta interior hidrófobo?",
   "Las colas apolares se orientan lejos del agua y las cabezas polares hacia ella."
  ],
  "energy": [
   "¿La célula obtiene trabajo útil simplemente rompiendo un enlace aislado?",
   "El balance energético depende de toda la reacción y de su acoplamiento con el proceso celular."
  ]
 },
 "heat": {
  "three-ways": [
   "El Sol calienta la Tierra a través del vacío. ¿Qué mecanismo lo permite?",
   "Radiación. Conducción y convección requieren materia."
  ],
  "conduction": [
   "Dos barras del mismo material tienen igual diferencia de temperatura. ¿Conduce más calor la más corta a igual sección?",
   "Sí en régimen estacionario: el gradiente de temperatura es mayor."
  ],
  "insulation": [
   "¿Por qué una capa de aire atrapado puede aislar?",
   "El aire conduce poco y, si el espacio limita su movimiento, también se reduce la convección."
  ],
  "convection-radiation": [
   "Junto a un radiador asciende aire caliente. ¿Cómo distingues esto del calor que sientes a distancia?",
   "El aire en movimiento transporta energía por convección; también puede llegarte radiación."
  ],
  "glow": [
   "Un objeto incandescente se vuelve más caliente. ¿Cómo cambia la longitud de onda de máxima emisión térmica?",
   "Se desplaza hacia valores menores."
  ],
  "expansion": [
   "¿Por qué se dejan juntas en un puente?",
   "Para permitir cambios de longitud con la temperatura sin generar grandes tensiones."
  ],
  "cooling": [
   "Dos tazas iguales están a distintas temperaturas sobre la misma mesa. ¿Cuál se enfría inicialmente más rápido en el modelo de Newton?",
   "La que presenta mayor diferencia con el ambiente."
  ]
 },
 "weather": {
  "pressure": [
   "¿Por qué disminuye la presión atmosférica al ascender?",
   "Queda menos peso de aire sobre la superficie considerada."
  ],
  "lapse": [
   "Una porción de aire asciende y se expande sin intercambiar calor. ¿Qué suele pasar con su temperatura?",
   "Desciende al realizar trabajo de expansión."
  ],
  "clouds": [
   "Una nube visible, ¿está formada principalmente por vapor invisible?",
   "Lo visible son pequeñas gotas líquidas o cristales de hielo que dispersan luz."
  ],
  "wind": [
   "¿Qué inicia el movimiento del aire entre regiones de diferente presión?",
   "La fuerza asociada al gradiente de presión; rotación y rozamiento modifican la dirección."
  ],
  "storms": [
   "¿Qué indica que una burbuja ascendente permanece más cálida que su entorno?",
   "Puede seguir ascendiendo por flotabilidad si no intervienen otros efectos dominantes."
  ],
  "hurricanes": [
   "¿Por qué el agua cálida puede alimentar un ciclón tropical?",
   "Aporta humedad y energía; la condensación libera calor en la atmósfera."
  ],
  "forecasting": [
   "¿Por qué dos predicciones con condiciones iniciales casi iguales divergen con el tiempo?",
   "La dinámica atmosférica puede amplificar diferencias. Un conjunto de predicciones muestra incertidumbre."
  ]
 },
 "climate": {
  "kwh": [
   "Un aparato de 2 kW funciona tres horas. ¿Qué energía consume?",
   "6 kWh. La potencia es una tasa y el tiempo la convierte en energía."
  ],
  "density": [
   "¿La fuente con más energía por kilogramo proporciona también más potencia por metro cuadrado?",
   "No necesariamente. Son cocientes con dimensiones y significados distintos."
  ],
  "renewables": [
   "Una instalación renovable de 1 MW nominal, ¿entrega 1 MWh cada hora del año?",
   "No. La disponibilidad del recurso y el factor de capacidad afectan la producción."
  ],
  "balance": [
   "Un planeta absorbe más energía de la que emite. ¿Qué indica el balance?",
   "Acumula energía hasta que cambien las condiciones o se alcance otro equilibrio."
  ],
  "greenhouse": [
   "¿Por qué importan los gases que absorben infrarrojo aunque dejen pasar mucha luz visible?",
   "Intervienen en la salida de radiación térmica y en el balance energético."
  ],
  "sensitivity": [
   "¿La respuesta climática es solo el calentamiento directo por un forzamiento?",
   "No. Las realimentaciones modifican el cambio final de temperatura."
  ],
  "budget": [
   "Si el presupuesto restante de carbono es fijo, ¿qué efecto tiene emitir más este año?",
   "Reduce la cantidad disponible para los años siguientes bajo ese presupuesto."
  ]
 },
 "graphs": {
  "konigsberg": [
   "¿Puedes recorrer cada puente exactamente una vez si hay cuatro vértices impares en un grafo conexo?",
   "No. Un recorrido euleriano abierto admite exactamente dos vértices impares."
  ],
  "handshake": [
   "En una fiesta se dan nueve apretones de manos. ¿Cuánto suman los recuentos individuales?",
   "Dieciocho: cada apretón se cuenta en dos personas."
  ],
  "shortest": [
   "Dos rutas tienen igual número de aristas. ¿Son igual de cortas?",
   "Solo si sus pesos totales coinciden; distingue grafo ponderado y no ponderado."
  ],
  "coloring": [
   "¿Por qué un triángulo requiere tres colores para sus vértices?",
   "Cada vértice es vecino de los otros dos."
  ],
  "trees": [
   "Un árbol conexo tiene diez vértices. ¿Cuántas aristas tiene?",
   "Nueve. Añadir una arista extra introduciría un ciclo."
  ],
  "hamilton": [
   "¿Un ciclo hamiltoniano visita cada arista o cada vértice?",
   "Cada vértice una vez antes de volver al inicial."
  ],
  "planar": [
   "Dos aristas se cruzan en un dibujo. ¿Demuestra que el grafo no sea plano?",
   "No. Puede existir otra representación sin cruces."
  ],
  "smallworld": [
   "¿Cómo pueden unos pocos enlaces lejanos acortar muchos recorridos?",
   "Conectan regiones antes separadas por numerosos pasos locales."
  ]
 },
 "contfrac": {
  "squares": [
   "¿Qué ocurre en el algoritmo de fracción continua para un racional exacto?",
   "Termina al obtener un resto fraccionario cero."
  ],
  "best": [
   "¿Por qué interesan los convergentes al limitar el denominador?",
   "Dan aproximaciones especialmente buenas en relación con su tamaño."
  ],
  "calendars": [
   "¿Por qué añadir años bisiestos aproxima la duración real del año?",
   "Una fracción de día acumulada se compensa mediante una regla racional de calendario."
  ],
  "golden": [
   "¿Qué número positivo satisface x = 1 + 1/x?",
   "La razón áurea. Multiplica por x y elige la raíz positiva."
  ],
  "roots": [
   "¿Qué sugiere una fracción continua periódica infinita?",
   "Un irracional cuadrático, a diferencia de una expansión finita racional."
  ],
  "farey": [
   "Entre a/b y c/d aparece el mediante. ¿Cómo se construye?",
   "Suma numeradores y suma denominadores; no es la suma ordinaria de fracciones."
  ],
  "machines": [
   "¿Por qué el algoritmo de Euclides se relaciona con fracciones continuas?",
   "Sus cocientes sucesivos son los términos de la expansión del cociente inicial."
  ]
 },
 "solids": {
  "platonic": [
   "¿Puede haber seis triángulos equiláteros en cada vértice de un sólido platónico convexo?",
   "No. Sus ángulos ya suman una vuelta plana y no forman esquina convexa."
  ],
  "euler-formula": [
   "Para un cubo, ¿qué vale vértices menos aristas más caras?",
   "8 − 12 + 6 = 2, característica de Euler de su superficie."
  ],
  "volume": [
   "Dos pirámides tienen igual área de base y altura perpendicular. ¿Importa la inclinación para el volumen?",
   "No. Ambas tienen volumen base por altura dividido entre tres."
  ],
  "slices": [
   "Dos sólidos tienen igual área de sección a cada altura. ¿Qué concluye Cavalieri?",
   "Tienen igual volumen si se comparan sobre el mismo intervalo de alturas."
  ],
  "nets": [
   "¿Toda disposición plana de seis cuadrados unidos pliega en cubo?",
   "No. Algunas caras se solaparían; sigue las adyacencias al plegar."
  ],
  "packing": [
   "¿Por qué una caja de esferas iguales conserva huecos aunque estén ajustadas?",
   "Las esferas no teselan el espacio. La fracción ocupada depende del empaquetamiento."
  ],
  "fourth-dimension": [
   "¿Cómo obtienes un hipercubo por analogía con pasar de cuadrado a cubo?",
   "Traslada un cubo en una cuarta dirección y conecta vértices correspondientes."
  ]
 },
 "tilings": {
  "regular": [
   "¿Cuántos hexágonos regulares encajan alrededor de un vértice plano?",
   "Tres, pues cada ángulo interior mide 120 grados."
  ],
  "semiregular": [
   "¿Qué debe repetirse en cada vértice de un teselado semirregular?",
   "La misma disposición cíclica de polígonos regulares."
  ],
  "symmetry": [
   "¿Una rotación que conserva el dibujo debe fijar cada baldosa individual?",
   "No. Puede permutar baldosas y conservar el patrón completo."
  ],
  "aperiodic": [
   "¿Un patrón aperiódico carece de toda estructura?",
   "No. Puede seguir reglas precisas sin simetría de traslación no nula."
  ],
  "anyquad": [
   "¿Por qué cualquier cuadrilátero simple puede teselar el plano?",
   "Copias giradas media vuelta pueden emparejar lados y continuar el patrón."
  ],
  "escher": [
   "Recortas una pieza de un borde y la pegas en el opuesto. ¿Por qué sigue encajando el mosaico?",
   "Los bordes correspondientes conservan formas complementarias."
  ],
  "dominoes": [
   "Quitas dos esquinas opuestas de un tablero de ocho por ocho. ¿Puedes cubrirlo con dominós?",
   "No. Las esquinas tienen igual color y cada dominó cubre uno de cada color."
  ]
 },
 "fractals": {
  "self-similar": [
   "Al ampliar una parte, aparece una copia reducida del conjunto. ¿Qué propiedad observas?",
   "Autosimilitud, exacta o aproximada según el objeto."
  ],
  "dimension": [
   "Un fractal tiene cuatro copias a escala un tercio con separación adecuada. ¿Cómo obtienes su dimensión de semejanza?",
   "Resuelve cuatro por un tercio elevado a la dimensión igual a uno."
  ],
  "logistic": [
   "Una regla logística determinista produce valores irregulares. ¿Necesita ruido externo?",
   "No. Para ciertos parámetros la propia iteración es caótica."
  ],
  "butterfly": [
   "¿Sensibilidad a condiciones iniciales significa que cualquier predicción inmediata sea imposible?",
   "No. El error pequeño puede crecer y limitar el horizonte de predicción."
  ],
  "mandelbrot": [
   "Al probar un parámetro de Mandelbrot, ¿qué órbita se sigue?",
   "La de cero bajo la iteración cuadrática correspondiente al parámetro."
  ],
  "doubling": [
   "¿Qué cambia durante una duplicación de periodo?",
   "La órbita estable vuelve al mismo estado después del doble de iteraciones."
  ],
  "chaosgame": [
   "Eliges vértices al azar y avanzas media distancia hacia ellos. ¿Por qué aparece estructura?",
   "Las contracciones repetidas concentran los puntos en un atractor."
  ],
  "julia": [
   "¿Qué fijas al dibujar un conjunto de Julia cuadrático y qué varías?",
   "Fijas el parámetro y pruebas distintos puntos iniciales."
  ]
 },
 "astronomy": {
  "scale": [
   "Un año luz, ¿mide duración o distancia?",
   "Distancia: la recorrida por la luz en un año."
  ],
  "moon-seasons": [
   "¿La fase de la Luna es normalmente la sombra de la Tierra?",
   "No. Vemos distinta fracción de su mitad iluminada; la sombra terrestre interviene en eclipses lunares."
  ],
  "starlight": [
   "Dos estrellas parecen igual de brillantes. ¿Tienen necesariamente igual luminosidad?",
   "No. La distancia y la atenuación pueden compensar luminosidades distintas."
  ],
  "star-lives": [
   "¿Qué propiedad inicial determina en gran medida la evolución de una estrella aislada?",
   "La masa inicial influye en temperatura interna, consumo de combustible y desenlace."
  ],
  "distances": [
   "¿Por qué una estrella cercana cambia ligeramente de posición aparente durante el año?",
   "La línea de visión cambia al orbitar la Tierra: es paralaje."
  ],
  "hr": [
   "Dos estrellas tienen igual temperatura superficial y distinta luminosidad. ¿Cuál tiene mayor radio?",
   "La más luminosa, al emitir más superficie a igual temperatura."
  ],
  "expansion": [
   "¿Qué relación aproxima la expansión a distancias cosmológicas relativamente pequeñas?",
   "La velocidad de recesión crece aproximadamente en proporción a la distancia."
  ]
 },
 "exoplanets": {
  "transits": [
   "Una estrella baja de brillo un uno por ciento durante un tránsito ideal. ¿El planeta tiene un uno por ciento de su radio?",
   "Aproximadamente un diez por ciento: el oscurecimiento compara áreas."
  ],
  "wobble": [
   "¿Por qué oscila la velocidad radial de una estrella con planeta?",
   "Ambos orbitan su centro de masas y cambia la componente de velocidad hacia el observador."
  ],
  "habitable": [
   "¿Estar en zona habitable demuestra que hay agua líquida?",
   "No. También importan atmósfera, presión y propiedades del planeta."
  ],
  "drake": [
   "¿La ecuación de Drake da una cifra precisa con independencia de sus factores?",
   "No. Organiza hipótesis cuyas incertidumbres se propagan al resultado."
  ],
  "density": [
   "Dos planetas tienen igual masa y radios diferentes. ¿Cuál tiene mayor densidad media?",
   "El de menor radio porque ocupa menos volumen."
  ],
  "microlensing": [
   "¿Qué mide una observación de microlente gravitacional?",
   "Un cambio de brillo por curvatura de la luz de una fuente de fondo."
  ],
  "direct-imaging": [
   "¿Por qué cuesta fotografiar directamente un planeta cercano a su estrella en el cielo?",
   "El fuerte contraste y la pequeña separación angular dificultan distinguirlos."
  ]
 },
 "limits": {
  "approaching": [
   "Una función se acerca a tres por ambos lados pero vale siete en el punto. ¿Cuál es el límite?",
   "Tres. El comportamiento cercano puede diferir del valor puntual."
  ],
  "famous-limits": [
   "¿Por qué se especifican radianes en el límite de seno de x dividido por x?",
   "La escala angular determina el factor; en radianes el límite es uno."
  ],
  "continuity": [
   "¿Qué tres comprobaciones haces para continuidad en un punto?",
   "Existe el valor, existe el límite y ambos coinciden."
  ],
  "epsilon-delta": [
   "¿Quién elige primero la tolerancia en una demostración épsilon-delta?",
   "Se da cualquier tolerancia de salida positiva; debes hallar una tolerancia de entrada que funcione."
  ],
  "sequences": [
   "Una sucesión alterna entre uno y menos uno. ¿Converge por estar acotada?",
   "No. Sus dos subsucesiones constantes se acercan a valores distintos."
  ],
  "archimedes": [
   "¿Cómo acotan polígonos interiores y exteriores el perímetro circular?",
   "Ofrecen cotas que se aproximan al aumentar el número de lados."
  ],
  "infinity-limits": [
   "Una función tiene asíntota horizontal. ¿Está prohibido que la cruce?",
   "No. La asíntota describe el comportamiento al infinito."
  ]
 },
 "derivatives": {
  "instantaneous": [
   "¿Cómo pasas de rapidez media en un intervalo a rapidez instantánea?",
   "Acorta el intervalo y estudia el límite del cociente de cambios."
  ],
  "derivative": [
   "¿Qué representa geométricamente una derivada en un punto suave?",
   "La pendiente de la tangente local a la gráfica."
  ],
  "power-rule": [
   "La posición es t³. ¿Qué derivada queda?",
   "Tres por t²: baja el exponente como factor y réstale uno."
  ],
  "reading-graphs": [
   "Una curva desciende pero se aplana. ¿Qué ocurre con su derivada negativa?",
   "Se acerca a cero si la pendiente pierde magnitud."
  ],
  "optimization": [
   "¿Todo punto con derivada cero es un máximo o mínimo?",
   "No. Examina el cambio de signo y compara extremos del dominio."
  ],
  "motion-calculus": [
   "Si conoces la posición en función del tiempo, ¿cómo obtienes aceleración?",
   "Deriva para obtener velocidad y vuelve a derivar."
  ],
  "trig-exp": [
   "¿Qué distingue a la función exponencial de base e al derivar?",
   "Su derivada es ella misma; otras bases añaden un factor logarítmico."
  ],
  "chain": [
   "Una función exterior actúa sobre una interior que también cambia. ¿Qué tasas multiplicas?",
   "La derivada exterior evaluada en la interior y la derivada de la interior."
  ]
 },
 "integrals": {
  "riemann": [
   "¿De qué depende la suma de Riemann además de las alturas?",
   "De la anchura de cada intervalo: suma altura por anchura."
  ],
  "definite-integral": [
   "Una gráfica pasa bajo el eje horizontal. ¿Su integral cuenta esa zona como área positiva?",
   "Su aporte es negativo. Para área geométrica hay que tratar los signos."
  ],
  "antiderivatives": [
   "¿Por qué aparece una constante al buscar antiderivadas?",
   "Funciones que difieren en una constante tienen la misma derivada."
  ],
  "ftc": [
   "¿Qué conecta la acumulación de una tasa continua con la tasa original?",
   "La derivada de la integral acumulada recupera el integrando."
  ],
  "integral-applications": [
   "Un caudal varía en litros por minuto. ¿Qué unidad obtienes al integrarlo respecto a minutos?",
   "Litros: el resultado es volumen acumulado."
  ],
  "volumes": [
   "Al girar una región con hueco, ¿basta usar el área del disco exterior?",
   "No. Resta el disco interior antes de sumar los volúmenes de las arandelas."
  ],
  "improper": [
   "Una integral llega hasta infinito. ¿Cómo se define?",
   "Como límite de integrales sobre intervalos finitos si el límite existe."
  ]
 },
 "numerics": {
  "bisection": [
   "Una función continua cambia de signo entre dos extremos. ¿Qué conserva la bisección?",
   "Un intervalo con cambio de signo y al menos una raíz."
  ],
  "newton": [
   "¿Por qué Newton puede fallar si la pendiente local es casi cero?",
   "La intersección de la tangente con el eje puede quedar muy lejos."
  ],
  "trapezoid": [
   "¿Qué sustituye la regla del trapecio en cada intervalo?",
   "La curva por el segmento entre sus extremos para aproximar el área."
  ],
  "floating": [
   "¿Por qué una computadora puede no representar exactamente 0,1 en binario finito?",
   "Su expansión binaria es periódica y debe redondearse."
  ],
  "montecarlo": [
   "Cuadruplicas muestras independientes en Montecarlo. ¿Cómo cambia típicamente el error estándar?",
   "Se reduce aproximadamente a la mitad, no a la cuarta parte."
  ],
  "interpolation": [
   "¿Interpolar por más puntos garantiza mejor comportamiento entre ellos?",
   "No. Un polinomio de grado alto puede oscilar."
  ],
  "ode-steps": [
   "Euler usa la pendiente al inicio de cada paso. ¿Qué se pierde con pasos muy grandes?",
   "La pendiente puede cambiar mucho dentro del paso y producir error o inestabilidad."
  ]
 },
 "diffeq": {
  "slope-fields": [
   "Una flecha de un campo de pendientes sube en un punto. ¿Qué indica?",
   "La solución que pasa por allí tiene pendiente local positiva."
  ],
  "exponential": [
   "Si la tasa de crecimiento es proporcional a la cantidad actual, ¿qué forma de solución esperas?",
   "Exponencial, con el signo de la constante determinando crecimiento o decaimiento."
  ],
  "cooling": [
   "Una bebida alcanza la temperatura ambiente en el modelo ideal de Newton. ¿Qué predice para su tasa de cambio allí?",
   "Cero: desaparece la diferencia que impulsa el intercambio neto."
  ],
  "logistic": [
   "¿Qué ocurre con el crecimiento logístico al acercarse a la capacidad de carga?",
   "La tasa neta disminuye hasta cero en ese equilibrio."
  ],
  "euler": [
   "¿Cuál es la diferencia entre dar un paso de Euler y resolver exactamente?",
   "Euler prolonga localmente la pendiente actual durante un intervalo finito."
  ],
  "oscillators": [
   "Una ecuación dice que la aceleración es opuesta y proporcional a la posición. ¿Qué movimiento ideal describe?",
   "Oscilación armónica alrededor del equilibrio."
  ],
  "phase": [
   "¿Qué representa un punto en el plano de fase de un oscilador?",
   "Un estado completo de posición y velocidad, no un lugar espacial bidimensional."
  ],
  "mixing": [
   "Un tanque recibe y pierde solución. ¿Cómo planteas el cambio de soluto?",
   "Tasa de entrada de soluto menos tasa de salida, considerando concentración y caudal."
  ]
 },
 "populations": {
  "lotka": [
   "¿Por qué el máximo de depredadores puede seguir al máximo de presas?",
   "La abundancia de presas mejora transitoriamente el crecimiento de los depredadores."
  ],
  "fishing": [
   "¿Una captura fija puede ser sostenible con cualquier población inicial?",
   "No. Debe compararse con la reposición natural y con la abundancia disponible."
  ],
  "msy": [
   "En el modelo logístico simple, ¿dónde es máxima la producción natural total?",
   "A la mitad de la capacidad de carga; fuera del modelo esa regla puede fallar."
  ],
  "competition": [
   "¿Dos especies que compiten deben excluirse siempre?",
   "No. Los efectos de competencia intraespecífica e interespecífica determinan los equilibrios."
  ],
  "leslie": [
   "Dos poblaciones con igual total y distintas edades, ¿proyectan igual crecimiento?",
   "No. Una matriz de Leslie usa supervivencia y fecundidad por edad."
  ],
  "allee": [
   "¿Por qué crecer una población muy pequeña puede ser difícil incluso con recursos disponibles?",
   "Un efecto Allee reduce el crecimiento por individuo a baja densidad."
  ],
  "metapop": [
   "¿Puede persistir una metapoblación aunque se extinga alguna población local?",
   "Sí. La recolonización puede compensar extinciones locales."
  ]
 },
 "multivariable": {
  "contours": [
   "Caminas siguiendo una curva de nivel en un mapa. ¿Qué magnitud permanece constante?",
   "La altura representada por esa curva."
  ],
  "partials": [
   "¿Qué se mantiene fijo al calcular la derivada parcial respecto a x?",
   "Las otras variables independientes."
  ],
  "gradient": [
   "¿Hacia dónde apunta el gradiente de altura en un punto con gradiente no nulo?",
   "Hacia el ascenso local más pronunciado, perpendicular a la curva de nivel."
  ],
  "descent": [
   "¿Un paso muy largo en dirección de descenso garantiza bajar el valor final?",
   "No. La dirección es local y puede sobrepasar el mínimo."
  ],
  "lagrange": [
   "En una curva de restricción suave, ¿cómo se relacionan los gradientes en un extremo regular?",
   "Son paralelos: la variación tangencial del objetivo se anula."
  ],
  "double": [
   "¿Qué representa el elemento de área en una integral doble?",
   "La pequeña superficie cuyo peso multiplica el valor local de la función."
  ],
  "second-derivative": [
   "Un punto estacionario sube en una dirección y baja en otra. ¿Cómo se clasifica?",
   "Punto de silla; no es un extremo local."
  ]
 },
 "vectorcalc": {
  "fields": [
   "En un campo de vectores, ¿una flecha representa por sí sola una trayectoria?",
   "No. Indica el vector local en esa posición."
  ],
  "flowlines": [
   "¿Qué caracteriza una línea de flujo instantánea?",
   "Su tangente en cada punto es paralela al campo de velocidad allí."
  ],
  "work": [
   "¿Por qué importa el producto escalar al calcular trabajo a lo largo de una curva?",
   "Solo la componente de fuerza tangente al desplazamiento aporta trabajo."
  ],
  "potential": [
   "En un campo conservativo, ¿qué trabajo realiza una vuelta cerrada?",
   "Cero, porque los extremos coinciden y existe un potencial apropiado."
  ],
  "flux": [
   "¿Qué componente del campo contribuye al flujo a través de una superficie?",
   "La componente normal, con signo según la orientación elegida."
  ],
  "divergence": [
   "Una región diminuta tiene más flujo saliente que entrante. ¿Qué signo sugiere para la divergencia media?",
   "Positivo, al dividir el flujo neto por el volumen."
  ],
  "curl": [
   "¿Qué detectaría una pequeña rueda de paletas en un campo con rotacional no nulo?",
   "Una tendencia local a girar alrededor de un eje."
  ],
  "theorems": [
   "Una rueda diminuta gira en muchos puntos de una región plana. Si sumas la circulación de celdas contiguas, ¿qué ocurre con los bordes interiores?",
   "Cada borde interior se recorre en dos sentidos contrarios. Sus aportaciones se cancelan y queda el recorrido exterior, la idea geométrica del teorema de Green."
  ]
 },
 "ml": {
  "knn": [
   "Un ejemplo tiene dos vecinos azules y uno rojo. ¿Qué predice k vecinos con k igual a tres y voto simple?",
   "Azul. Escalas y métrica determinan antes quién cuenta como vecino."
  ],
  "trees": [
   "Una hoja de árbol contiene ejemplos de una sola clase. ¿Qué significa?",
   "Es pura en los datos observados; eso no garantiza acertar con casos nuevos."
  ],
  "kmeans": [
   "Después de asignar puntos a centros, ¿cómo actualiza k-medias cada centro?",
   "Con la media de los puntos asignados usando el modelo euclídeo habitual."
  ],
  "metrics": [
   "Una clase aparece en el 99 % de los casos. ¿Basta la exactitud para evaluar el clasificador?",
   "No. Un predictor constante logra 99 % y puede fallar toda la clase minoritaria."
  ],
  "testing": [
   "¿Por qué separar entrenamiento y prueba antes de ajustar el modelo?",
   "La evaluación debe usar datos que no influyeron en las decisiones de ajuste."
  ],
  "bayes": [
   "¿Qué añade la evidencia a una clasificación bayesiana?",
   "Actualiza las probabilidades previas según la verosimilitud de observarla bajo cada clase."
  ],
  "pca": [
   "¿Qué maximiza la primera componente principal en datos centrados?",
   "La varianza de las proyecciones sobre una dirección unitaria."
  ],
  "recommend": [
   "Dos usuarios nunca han puntuado el mismo artículo. ¿Qué dificultad aparece para recomendar por semejanza directa?",
   "Falta evidencia compartida para comparar sus preferencias."
  ]
 },
 "neural": {
  "neuron": [
   "Un cambio en una entrada tiene peso cero. ¿Afecta directamente a la suma de esa neurona?",
   "No. El producto de ese peso por la entrada es cero."
  ],
  "perceptron": [
   "¿Por qué un perceptrón lineal no separa XOR en sus dos entradas originales?",
   "Ninguna recta separa los dos pares de clases."
  ],
  "layers": [
   "Apilas capas lineales sin activaciones no lineales. ¿Obtienes una frontera más compleja?",
   "Su composición sigue siendo lineal o afín."
  ],
  "descent": [
   "¿Qué indica un gradiente de pérdida respecto a un peso?",
   "La tasa local de cambio de la pérdida al modificar ese peso."
  ],
  "backprop": [
   "¿Por qué se aplica la regla de la cadena en retropropagación?",
   "La salida depende de composiciones sucesivas de operaciones y parámetros."
  ],
  "overfitting": [
   "El error de entrenamiento baja y el de validación sube. ¿Qué sugiere?",
   "Sobreajuste: se aprenden detalles que no generalizan."
  ],
  "relu": [
   "¿Qué devuelve ReLU para una entrada negativa?",
   "Cero. Para una positiva devuelve la propia entrada."
  ],
  "convolution": [
   "¿Por qué reutilizar el mismo filtro en distintas zonas de una imagen?",
   "Permite detectar un patrón local en distintas posiciones compartiendo parámetros."
  ]
 },
 "curves": {
  "brachistochrone": [
   "¿Es siempre la recta el descenso sin rozamiento más rápido entre dos puntos?",
   "No. Una curva que gana rapidez antes puede invertir menos tiempo; la braquistócrona ideal es un arco de cicloide."
  ],
  "cycloid": [
   "¿Qué curva dibuja un punto del borde de una rueda que rueda sin deslizar sobre una recta?",
   "Una cicloide. Combina traslación del centro y rotación alrededor de él."
  ],
  "catenary": [
   "¿Un cable uniforme colgante bajo su propio peso dibuja exactamente una parábola?",
   "No. En el modelo ideal dibuja una catenaria."
  ],
  "soap": [
   "Un aro se sumerge en jabón. ¿Qué intenta minimizar la película bajo las condiciones apropiadas?",
   "Su energía superficial, relacionada con el área para tensión superficial constante."
  ],
  "width": [
   "¿La circunferencia es la única curva cerrada de anchura constante?",
   "No. Un triángulo de Reuleaux es otro ejemplo."
  ],
  "isoperimetric": [
   "Con cuerda de longitud fija, ¿qué figura plana simple encierra mayor área?",
   "El círculo, según la desigualdad isoperimétrica."
  ],
  "log-spiral": [
   "¿Qué distingue una espiral logarítmica al ampliar su dibujo desde el centro?",
   "La ampliación equivale a una rotación; el radio crece por un factor fijo por vuelta."
  ]
 },
 "taylor": {
  "linear": [
   "Una tangente coincide con la función en valor y pendiente. ¿Dónde esperas buena aproximación?",
   "Cerca del punto de tangencia, según la curvatura."
  ],
  "matching": [
   "¿Qué añade el término cuadrático de Taylor a una aproximación lineal?",
   "Ajusta la segunda derivada en el centro, incorporando curvatura."
  ],
  "famous": [
   "¿Por qué la expansión de seno alrededor de cero solo contiene potencias impares?",
   "La función es impar y las derivadas pares correspondientes se anulan allí."
  ],
  "convergence": [
   "¿Una serie de Taylor representa su función para todo valor de x?",
   "No. Comprueba convergencia y que la suma coincida con la función."
  ],
  "payoffs": [
   "¿Por qué sustituir una función por unos pocos términos puede ser útil?",
   "Simplifica el cálculo cuando puedes acotar el error de truncamiento."
  ],
  "centres": [
   "Aproximas una función cerca de diez. ¿Conviene siempre desarrollar alrededor de cero?",
   "Un centro cercano al punto de interés puede requerir menos términos."
  ],
  "physics": [
   "Para oscilaciones pequeñas se reemplaza seno de un ángulo por el ángulo. ¿Qué condición importa?",
   "Ángulo pequeño medido en radianes y error aceptable para el problema."
  ]
 },
 "fourier": {
  "mixing": [
   "Sumas dos tonos puros distintos. ¿Qué componentes esperas en un análisis lineal?",
   "Ambas frecuencias originales con sus amplitudes y fases."
  ],
  "square-wave": [
   "¿Qué armónicos aparecen en una onda cuadrada simétrica ideal de media cero?",
   "Armónicos impares de la fundamental."
  ],
  "timbre": [
   "Dos instrumentos tocan la misma nota. ¿Por qué suenan distintos?",
   "Difieren sus armónicos, amplitudes y evolución temporal."
  ],
  "coefficients": [
   "¿Qué mide un coeficiente de Fourier?",
   "La contribución de una función base determinada a la señal."
  ],
  "applications": [
   "¿Por qué un filtro puede suavizar una señal irregular?",
   "Atenúa componentes de frecuencia elegidas; también puede eliminar detalles útiles."
  ],
  "epicycles": [
   "¿Cómo representan los epiciclos una suma de Fourier?",
   "Cada vector gira a una frecuencia y su extremo contribuye a la posición final."
  ],
  "smoothness": [
   "¿Qué relación esperas entre suavidad y amplitud de armónicos altos?",
   "En general, mayor suavidad permite un decaimiento más rápido de los coeficientes."
  ]
 },
 "sampling": {
  "samples": [
   "A cien muestras por segundo, ¿cuántas se obtienen en dos segundos completos?",
   "Doscientas para un registro de esa duración a frecuencia constante."
  ],
  "aliasing": [
   "Una rueda parece retroceder en vídeo. ¿Tiene que haber cambiado de sentido?",
   "No. El muestreo temporal puede hacer indistinguibles movimientos diferentes."
  ],
  "nyquist": [
   "¿Qué condición ideal de muestreo se usa para reconstruir una señal limitada en banda?",
   "Una frecuencia de muestreo superior al doble de su máxima frecuencia, con los supuestos adecuados."
  ],
  "bits": [
   "Duplicar los bits por muestra, ¿duplica el número de niveles?",
   "No. Los niveles crecen como dos elevado al número de bits."
  ],
  "filters": [
   "¿Por qué se filtran frecuencias altas antes de muestrear?",
   "Para reducir componentes que se plegarían dentro de la banda observada."
  ],
  "dft": [
   "¿Qué entrega la transformada discreta de Fourier de un bloque de muestras?",
   "Coeficientes complejos para frecuencias discretas de ese bloque."
  ],
  "moire": [
   "Dos rejillas similares forman franjas mucho mayores. ¿Qué determina su espaciado?",
   "La diferencia de frecuencias espaciales y la orientación relativa."
  ]
 },
 "magnetism": {
  "magnets": [
   "Rompes un imán en dos. ¿Obtienes un polo norte aislado?",
   "Cada fragmento conserva polos norte y sur."
  ],
  "currents-fields": [
   "¿Cómo cambia el campo alrededor de un hilo al invertir la corriente?",
   "Invierte su sentido de circulación alrededor del conductor."
  ],
  "magnetic-force": [
   "Una carga se mueve paralela a un campo magnético uniforme. ¿Qué fuerza magnética recibe?",
   "Cero: solo contribuye la componente de velocidad perpendicular."
  ],
  "faraday": [
   "¿Un flujo magnético constante induce por sí mismo una fuerza electromotriz en un circuito fijo?",
   "No. La inducción depende del cambio temporal del flujo enlazado."
  ],
  "generators": [
   "Una espira gira en un campo uniforme. ¿Cómo puede producir tensión alterna?",
   "Cambia periódicamente la orientación de su área respecto al campo."
  ],
  "steering": [
   "¿El campo magnético por sí solo cambia la rapidez de una carga puntual?",
   "No en el modelo magnético ideal: la fuerza es perpendicular a la velocidad."
  ],
  "materials": [
   "¿Por qué un material ferromagnético puede quedar imantado?",
   "Parte de sus dominios conserva una orientación preferente tras retirar el campo."
  ]
 },
 "grid": {
  "transmission": [
   "Para entregar igual potencia, ¿por qué transportar energía a mayor tensión reduce pérdidas resistivas?",
   "Se requiere menos corriente y el calentamiento de la línea depende de su cuadrado."
  ],
  "ac": [
   "¿Qué expresa una tensión alterna eficaz?",
   "La tensión continua que produciría igual potencia media en una resistencia dada."
  ],
  "balance": [
   "La demanda eléctrica aumenta de golpe. ¿Qué debe ocurrir para conservar el balance?",
   "Aumentar aporte o descarga de almacenamiento, o reducir otra demanda."
  ],
  "safety": [
   "¿Por qué un interruptor automático no sustituye todas las protecciones eléctricas?",
   "Las protecciones responden a riesgos distintos, como sobrecorriente y fugas. Su función depende del diseño certificado."
  ],
  "threephase": [
   "En un sistema trifásico equilibrado, ¿qué separación angular hay entre fases?",
   "120 grados, un tercio de ciclo."
  ],
  "frequency": [
   "En una red síncrona, ¿qué puede indicar una caída inicial de frecuencia?",
   "Que la potencia demandada supera momentáneamente al aporte mecánico y se extrae energía cinética."
  ],
  "ev-charging": [
   "Dos cargadores entregan la misma energía en tiempos distintos. ¿Qué magnitud cambia?",
   "La potencia media: energía dividida entre tiempo."
  ]
 },
 "emwaves": {
  "maxwell": [
   "¿Qué permite que una onda electromagnética se propague en vacío?",
   "Campos eléctricos y magnéticos variables acoplados según las ecuaciones de Maxwell."
  ],
  "spectrum": [
   "Una onda electromagnética en vacío duplica su frecuencia. ¿Qué cambia en su longitud de onda?",
   "Se reduce a la mitad manteniéndose la rapidez de la luz."
  ],
  "polarisation": [
   "¿Qué dirección describe la polarización lineal de una onda electromagnética?",
   "La dirección de oscilación del campo eléctrico."
  ],
  "microwaves": [
   "¿Por qué puede haber zonas de distinta intensidad dentro de una cavidad de microondas?",
   "La superposición de ondas reflejadas produce máximos y mínimos."
  ],
  "pressure": [
   "¿La luz puede ejercer presión aunque no tenga masa en reposo?",
   "Sí. Transporta cantidad de movimiento que puede transferir a la superficie."
  ],
  "radio": [
   "¿Frecuencia portadora y contenido de un mensaje de radio son lo mismo?",
   "No. La información modifica una propiedad de la portadora mediante modulación."
  ],
  "arrays": [
   "Dos emisores coherentes llegan en oposición de fase a un punto. ¿Qué ocurre si tienen igual amplitud?",
   "Las contribuciones se cancelan idealmente en ese punto."
  ]
 },
 "semiconductors": {
  "bands": [
   "¿Por qué importa el hueco energético entre bandas?",
   "Determina la energía necesaria para acceder a estados que permiten conducción."
  ],
  "doping": [
   "Un semiconductor tipo n, ¿tiene que tener carga neta negativa?",
   "No. Tiene electrones como portadores mayoritarios y puede ser globalmente neutro."
  ],
  "diodes": [
   "¿Qué asimetría básica presenta un diodo idealizado?",
   "Conduce mucho más fácilmente en un sentido de polarización que en el contrario."
  ],
  "leds": [
   "¿De qué depende el color característico de un LED?",
   "De la energía típica liberada al recombinarse portadores, relacionada con la banda prohibida."
  ],
  "transistors": [
   "¿Cómo puede un transistor funcionar como interruptor?",
   "Una señal de control modifica la conducción entre sus terminales principales."
  ],
  "solar": [
   "¿Qué separa las cargas fotogeneradas en una célula solar de unión?",
   "El campo interno de la unión ayuda a recogerlas en contactos distintos."
  ],
  "moore": [
   "¿La ley de Moore es una identidad física que garantiza duplicaciones futuras?",
   "No. Describe una tendencia histórica tecnológica."
  ]
 },
 "rotation": {
  "torque": [
   "Empujas directamente hacia el eje de una puerta. ¿Produces mucho momento respecto a ese eje?",
   "No. La línea de acción pasa por el eje y el brazo perpendicular es cero."
  ],
  "center-mass": [
   "Dos masas iguales se unen por una barra ligera. ¿Dónde está el centro de masas?",
   "En el punto medio. Si una aumenta, el centro se acerca a ella."
  ],
  "inertia": [
   "Dos ruedas tienen igual masa y radio. ¿Importa dónde se distribuye la masa?",
   "Sí. La masa más alejada del eje aporta más momento de inercia."
  ],
  "angular-momentum": [
   "Una patinadora recoge los brazos sin momento externo apreciable. ¿Por qué aumenta su giro?",
   "Disminuye el momento de inercia y se conserva el momento angular."
  ],
  "flywheels": [
   "¿Dos volantes que giran igual de rápido almacenan igual energía?",
   "Solo si también tienen igual momento de inercia."
  ],
  "rolling": [
   "Una rueda rueda sin deslizar. ¿Qué velocidad instantánea tiene el punto de contacto respecto al suelo?",
   "Cero: la traslación y la rotación se cancelan allí."
  ],
  "ladder": [
   "Una escalera en reposo tiene fuerzas equilibradas. ¿Qué otra condición debe satisfacer?",
   "Momento neto cero respecto a cualquier punto."
  ]
 },
 "gyroscopes": {
  "vector": [
   "¿Por qué el momento angular requiere dirección además de magnitud?",
   "El eje y el sentido de giro importan; se representa con un vector."
  ],
  "precession": [
   "Un momento externo perpendicular al momento angular, ¿qué cambia principalmente?",
   "Su dirección, produciendo precesión en el régimen correspondiente."
  ],
  "earth": [
   "¿Por qué el eje terrestre cambia de dirección lentamente?",
   "Los momentos gravitatorios sobre el abultamiento ecuatorial contribuyen a la precesión."
  ],
  "stability": [
   "Un objeto rígido con tres inercias principales distintas gira libremente. ¿Qué eje presenta inestabilidad?",
   "El de momento de inercia intermedio."
  ],
  "bikes": [
   "¿Basta el efecto giroscópico para explicar por sí solo la estabilidad de cualquier bicicleta?",
   "No. Geometría, dirección, velocidad y control también intervienen."
  ],
  "gyrotech": [
   "Una rueda de reacción acelera dentro de un satélite aislado. ¿Qué hace el cuerpo del satélite?",
   "Adquiere cambio de momento angular opuesto para conservar el total."
  ],
  "spin-limit": [
   "Imagina un pequeño cuerpo celeste de material suelto. Si gira cada vez más deprisa, ¿en qué zona será más fácil que se desprenda material?",
   "En el ecuador los puntos describen el círculo mayor. Allí se necesita más aceleración hacia el eje y la gravedad puede resultar insuficiente para mantener el material en la superficie."
  ]
 },
 "complex": {
  "imaginary": [
   "¿Cuánto vale i al cuadrado y para qué se introduce i?",
   "Vale menos uno. Permite extender los números para resolver ecuaciones sin solución real."
  ],
  "complex-plane": [
   "¿Dónde situarías 3 − 2i en el plano complejo?",
   "Tres unidades a la derecha y dos abajo."
  ],
  "rotation": [
   "Multiplicas un número complejo por i. ¿Qué transformación geométrica ocurre?",
   "Un giro de 90 grados antihorario alrededor del origen."
  ],
  "euler": [
   "¿Qué punto del círculo unidad corresponde a la exponencial imaginaria con ángulo pi?",
   "Menos uno: coseno de pi es menos uno y seno es cero."
  ],
  "roots-unity": [
   "¿Cómo se distribuyen las raíces n-ésimas de la unidad?",
   "En puntos equiespaciados del círculo unidad."
  ],
  "winding": [
   "Una curva cerrada rodea dos veces el origen en sentido positivo. ¿Cuál es su índice respecto al origen?",
   "Dos, siempre que no atraviese el origen."
  ],
  "maps": [
   "¿Qué hace la transformación z al cuadrado con módulo y argumento?",
   "Eleva el módulo al cuadrado y duplica el argumento módulo una vuelta."
  ]
 },
 "linalg": {
  "span": [
   "Dos vectores no paralelos en el plano. ¿Qué genera su combinación lineal?",
   "Todo el plano, con coeficientes reales."
  ],
  "composition": [
   "Aplicas primero B y después A a un vector columna. ¿Qué matriz representa el conjunto?",
   "AB. La matriz más próxima al vector actúa primero."
  ],
  "inverses": [
   "Una matriz aplasta el plano sobre una recta. ¿Tiene inversa sobre todo el plano?",
   "No. Puntos distintos comparten imagen y se pierde información."
  ],
  "eigen": [
   "¿Qué propiedad define a un autovector no nulo?",
   "La transformación lo multiplica por un escalar, que puede incluso ser cero."
  ],
  "applications": [
   "Al aplicar repetidamente una matriz, ¿qué modo puede dominar?",
   "Un autovalor de mayor magnitud, si se cumplen las condiciones espectrales y la componente inicial no es nula."
  ],
  "leastsquares": [
   "Una recta no pasa por todos los puntos medidos. ¿Qué minimiza el ajuste ordinario de mínimos cuadrados?",
   "La suma de cuadrados de los residuos verticales bajo el modelo usual."
  ],
  "svd": [
   "¿Qué revela una descomposición en valores singulares sobre una transformación lineal?",
   "Direcciones ortogonales relevantes y factores de estiramiento entre ellas."
  ]
 },
 "groups": {
  "symmetries": [
   "Girar un cuadrado 90 grados, ¿conserva su forma aunque mueva los vértices?",
   "Sí. Una simetría conserva la figura como conjunto."
  ],
  "combining": [
   "Reflejar y luego girar, ¿equivale siempre a hacerlo al revés?",
   "No. La composición de simetrías puede no conmutar."
  ],
  "what-is-a-group": [
   "Además del cierre, ¿qué necesita una operación para formar un grupo?",
   "Asociatividad, identidad y un inverso para cada elemento."
  ],
  "lagrange": [
   "¿Puede un subgrupo de un grupo finito de doce elementos tener cinco elementos?",
   "No. Su orden debe dividir doce según el teorema de Lagrange."
  ],
  "nature": [
   "¿Una simetría aproximada de una flor es una simetría matemática exacta?",
   "Solo en el modelo idealizado. Compara qué transformaciones conservan la figura elegida."
  ],
  "cyclic": [
   "Los giros por múltiplos de 90 grados de un cuadrado forman qué tipo de grupo?",
   "Cíclico: basta repetir un giro de cuarto de vuelta."
  ],
  "burnside": [
   "Para contar coloraciones salvo simetría, ¿qué promedia el lema de Burnside?",
   "El número de coloraciones fijadas por cada simetría."
  ]
 },
 "primes": {
  "counting": [
   "¿Los primos dejan de aparecer después de cierto número?",
   "No. Hay infinitos aunque su densidad promedio disminuya."
  ],
  "gaps": [
   "¿Puede haber largas rachas de enteros compuestos consecutivos?",
   "Sí. Las expresiones factorial más 2 hasta factorial más n dan ejemplos apropiados."
  ],
  "goldbach": [
   "Verificar muchos pares como suma de dos primos, ¿demuestra Goldbach para todos?",
   "No. Una comprobación finita no constituye una prueba general."
  ],
  "riemann": [
   "¿Está demostrada la hipótesis de Riemann?",
   "Sigue siendo una conjetura sobre los ceros no triviales de la función zeta, vinculada a la distribución de primos."
  ],
  "spiral": [
   "Un patrón diagonal aparece en una espiral de enteros al marcar primos. ¿Prueba una fórmula que genere solo primos?",
   "No. Es una regularidad visual que requiere análisis adicional."
  ],
  "squares": [
   "Cinco es primo y se puede escribir como 1² + 2². ¿Puedes escribir el primo 7 como suma de dos cuadrados de enteros?",
   "Los cuadrados que caben son 0, 1 y 4. Ningún par suma 7. Ser primo, por sí solo, no garantiza esta representación."
  ],
  "testing": [
   "Si 91 no es divisible por dos, tres ni cinco, ¿es primo?",
   "No. Siete por trece es 91. Debes cubrir todos los divisores primos necesarios."
  ]
 },
 "topology": {
  "rubber": [
   "Estiras una circunferencia sin cortar ni pegar. ¿Qué cambia y qué conserva la topología?",
   "Puede cambiar la longitud; se conserva el tipo topológico bajo deformación apropiada."
  ],
  "mobius": [
   "Recorres una banda de Möbius sin cruzar un borde. ¿Puedes llegar al otro lado aparente?",
   "Sí. La banda es unilateral y tiene un único borde."
  ],
  "euler-char": [
   "¿Tiene un toro la misma característica de Euler que una esfera?",
   "No. El toro tiene cero y la esfera dos."
  ],
  "knots": [
   "¿Dos dibujos de nudos con diferente número visible de cruces representan necesariamente nudos distintos?",
   "No. Una deformación permitida puede cambiar el número del dibujo."
  ],
  "hairy-ball": [
   "¿Puede un campo tangente continuo sobre una esfera tener dirección no nula en todos sus puntos?",
   "No. El teorema de la bola peluda exige un cero."
  ],
  "gluing": [
   "Pegas lados opuestos de un rectángulo. ¿Importa la orientación del pegado?",
   "Sí. Distintas identificaciones producen superficies distintas."
  ],
  "fixedpoint": [
   "Una función continua lleva un disco cerrado dentro de sí mismo. ¿Qué garantiza Brouwer?",
   "Existe al menos un punto fijo; no afirma dónde está ni que sea único."
  ]
 },
 "computability": {
  "machines": [
   "¿Qué información determina el próximo paso de una máquina de Turing determinista?",
   "El estado actual y el símbolo leído, conforme a su tabla de transición."
  ],
  "programming": [
   "Dos ejecuciones tienen igual cinta pero distinto estado interno. ¿Deben hacer lo mismo después?",
   "No. El estado también forma parte de la configuración."
  ],
  "universal": [
   "¿Qué distingue una máquina universal?",
   "Puede simular otras máquinas a partir de una descripción codificada y su entrada."
  ],
  "halting": [
   "¿Existe un procedimiento que decida correctamente la parada de todo programa con toda entrada?",
   "No. La imposibilidad es general; casos particulares sí pueden resolverse."
  ],
  "beaver": [
   "¿Por qué la función del castor atareado se define solo entre máquinas que paran?",
   "Se compara un máximo finito de actividad entre candidatas que terminan."
  ],
  "automata": [
   "Un autómata finito, ¿puede almacenar un contador arbitrariamente grande con exactitud ilimitada?",
   "No. Tiene un número fijo de estados y carece de memoria auxiliar ilimitada."
  ],
  "dominoes": [
   "¿Probar muchos parches finitos demuestra que cualquier juego de teselas recubre el plano?",
   "No. El problema general de decidir teselación infinita es indecidible."
  ]
 },
 "distributions": {
  "random-variables": [
   "Una variable aleatoria asigna ganancias a resultados de un dado. ¿Es lo mismo que el dado?",
   "No. Es una función numérica definida sobre sus posibles resultados."
  ],
  "binomial": [
   "¿Puedes usar binomial si la probabilidad de éxito cambia en cada intento?",
   "La binomial ordinaria exige un número fijo de ensayos independientes con igual probabilidad."
  ],
  "poisson": [
   "¿Qué cuenta una variable de Poisson en su uso típico?",
   "Llegadas en un intervalo bajo un modelo con tasa adecuada y sucesos independientes."
  ],
  "waiting": [
   "¿Qué significa falta de memoria de una espera exponencial?",
   "Condicionada a haber esperado ya, la espera restante mantiene la misma distribución."
  ],
  "large-numbers": [
   "Al repetir ensayos, ¿la media muestral se acerca normalmente a qué cantidad?",
   "A la esperanza bajo las hipótesis de la ley de los grandes números."
  ],
  "coupons": [
   "¿Por qué cuesta cada vez más encontrar un cupón nuevo al completar una colección uniforme?",
   "Disminuye la proporción de tipos aún ausentes."
  ],
  "records": [
   "En observaciones continuas independientes e idénticamente distribuidas, ¿qué probabilidad tiene la observación n de ser récord?",
   "Uno entre n, por simetría de las posiciones del máximo."
  ]
 },
 "randomwalks": {
  "walk": [
   "Tras dos pasos de una caminata simétrica de longitud uno, ¿puedes estar a distancia uno del origen?",
   "No. Las posiciones posibles son −2, 0 y 2."
  ],
  "ruin": [
   "En una caminata justa con barreras cero y diez, empiezas en cinco. ¿Cuál es la probabilidad de llegar primero a diez?",
   "Un medio por simetría."
  ],
  "brownian": [
   "¿Por qué una partícula en movimiento browniano toma una trayectoria irregular?",
   "Numerosas interacciones microscópicas producen desplazamientos fluctuantes."
  ],
  "polya": [
   "¿Una caminata simétrica simple vuelve casi seguramente al origen en cualquier dimensión?",
   "En una y dos dimensiones sí; en tres o más la probabilidad de retorno es menor que uno."
  ],
  "leads": [
   "En un juego justo largo, ¿debe alternarse con frecuencia quién va ganando?",
   "No. Pueden darse largos periodos con el mismo líder."
  ],
  "harmonic": [
   "¿Por qué la probabilidad de salida por una frontera cumple una propiedad de promedio interior?",
   "Condiciona al primer paso hacia cada vecino y promedia sus probabilidades."
  ],
  "shuffling": [
   "¿Una permutación que parece desordenada demuestra mezcla uniforme?",
   "No. La uniformidad se refiere a probabilidades de todas las permutaciones posibles."
  ]
 },
 "markov": {
  "states": [
   "¿Qué información del pasado necesitas en una cadena de Markov de primer orden dado el estado actual?",
   "Para la próxima transición basta el estado actual bajo el modelo."
  ],
  "matrices": [
   "¿Por qué las probabilidades de salida de un estado deben sumar uno?",
   "Representan todas las alternativas posibles para el paso siguiente."
  ],
  "longrun": [
   "Una distribución estacionaria, ¿obliga a cada individuo a quedarse en su sitio?",
   "No. El reparto global se conserva aunque haya movimientos entre estados."
  ],
  "settle": [
   "Una cadena alterna exactamente entre dos estados. ¿Converge desde cualquier inicio a su distribución estacionaria?",
   "No. La periodicidad puede impedir convergencia aun existiendo una distribución estacionaria."
  ],
  "absorbing": [
   "¿Qué caracteriza un estado absorbente?",
   "Una vez alcanzado, la probabilidad de permanecer en él es uno."
  ],
  "patterns": [
   "Para esperar un patrón de caras y cruces, ¿qué debes incluir en el estado?",
   "La parte del patrón ya completada que sigue siendo relevante para el próximo lanzamiento."
  ],
  "pagerank": [
   "¿Qué papel desempeña el salto aleatorio en PageRank?",
   "Permite abandonar regiones cerradas y favorece una distribución de visita estable."
  ],
  "text": [
   "Un modelo de texto usa solo la última palabra. ¿Qué limitación tiene?",
   "Puede reproducir transiciones locales, pero pierde dependencias más largas."
  ]
 },
 "inference": {
  "hypothesis": [
   "¿Es un valor p la probabilidad de que la hipótesis nula sea cierta?",
   "No. Bajo el modelo nulo mide la probabilidad de un resultado al menos tan extremo según la prueba."
  ],
  "multiple": [
   "Haces muchas pruebas independientes al 5 % con todas las hipótesis nulas verdaderas. ¿Qué riesgo aumenta?",
   "La probabilidad de al menos un falso positivo en el conjunto."
  ],
  "regression": [
   "Un deportista bate su récord en un día excepcional. Si su nivel se mantiene, ¿esperarías otro récord en su siguiente intento?",
   "El récord pudo combinar habilidad y una fluctuación favorable. Lo habitual es que la siguiente marca quede más cerca de su media, aunque su habilidad siga igual."
  ],
  "ab-testing": [
   "¿Por qué asignar al azar las versiones A y B?",
   "Para que las diferencias previas no determinen sistemáticamente qué versión recibe cada grupo."
  ],
  "confidence": [
   "¿Qué significa cobertura del 95 % en un intervalo frecuentista?",
   "A largo plazo, el procedimiento cubre el parámetro en aproximadamente el 95 % de repeticiones bajo sus supuestos."
  ],
  "bayesian": [
   "Dos personas parten de distribuciones previas distintas y observan iguales datos. ¿Obtienen necesariamente la misma posterior?",
   "No. Ambas combinan su previa con la verosimilitud de los datos."
  ],
  "bootstrap": [
   "¿Por qué se remuestrea con reemplazo en el bootstrap ordinario?",
   "Permite construir muestras de igual tamaño con variación en las observaciones incluidas."
  ]
 },
 "statmech": {
  "microstates": [
   "Dos monedas tienen exactamente una cara. ¿Cuántos microestados ordenados realizan ese macroestado?",
   "Dos: cara-cruz y cruz-cara."
  ],
  "boltzmann": [
   "A igual degeneración y temperatura positiva, ¿qué estado tiene mayor peso de Boltzmann?",
   "El de menor energía; el peso disminuye exponencialmente con la energía."
  ],
  "speeds": [
   "¿Todas las moléculas de un gas a igual temperatura se mueven a la misma rapidez?",
   "No. Hay una distribución de velocidades."
  ],
  "equipartition": [
   "¿Qué aporta cada grado de libertad cuadrático clásico activo a la energía media?",
   "La mitad de la constante de Boltzmann por la temperatura, bajo las hipótesis de equipartición."
  ],
  "einstein": [
   "Dos sólidos de Einstein intercambian cuantos de energía. ¿Qué reparto es más probable?",
   "El que admite mayor multiplicidad conjunta, no necesariamente igual energía si difieren sus tamaños."
  ],
  "ising": [
   "En el modelo de Ising ferromagnético, ¿qué compite con la tendencia a alinear vecinos?",
   "La agitación térmica favorece configuraciones desordenadas."
  ],
  "landauer": [
   "¿Qué operación lógica irreversible ilustra el principio de Landauer?",
   "Borrar un bit desconocido a un estado estándar exige un coste térmico mínimo bajo las condiciones ideales del principio."
  ]
 },
 "relativity": {
  "speed-limit": [
   "Una nave lanza luz hacia delante. ¿Un observador inercial suma la rapidez de la nave a c?",
   "No. En vacío mide c; las velocidades se relacionan relativistamente."
  ],
  "time-dilation": [
   "Dos sucesos ocurren en el mismo reloj. ¿Qué intervalo mide ese reloj?",
   "El tiempo propio entre esos sucesos."
  ],
  "length-contraction": [
   "Para medir la longitud de una barra en movimiento, ¿cuándo registras sus extremos en tu marco?",
   "Simultáneamente en ese marco; la simultaneidad forma parte de la medida."
  ],
  "simultaneity": [
   "Dos destellos simultáneos en un tren, ¿son simultáneos para cualquier observador?",
   "No necesariamente si ocurren en lugares distintos."
  ],
  "emc2": [
   "¿Un objeto en reposo carece de energía total?",
   "No. Su energía de reposo equivale a su masa por c al cuadrado."
  ],
  "doppler": [
   "Una fuente luminosa se aleja radialmente. ¿Qué corrimiento observa quien recibe la luz?",
   "Hacia el rojo: menor frecuencia recibida."
  ],
  "momentum": [
   "¿Por qué no basta usar masa por velocidad a rapideces próximas a c?",
   "La cantidad de movimiento relativista incluye el factor de Lorentz."
  ]
 },
 "spacetime": {
  "diagrams": [
   "¿Qué representa una línea vertical en un diagrama con tiempo vertical y posición horizontal?",
   "Un objeto que permanece en una posición de ese marco."
  ],
  "interval": [
   "Dos observadores discrepan sobre tiempo y distancia entre sucesos. ¿Qué combinación concuerda?",
   "El intervalo espaciotemporal, aplicando la misma convención de signos."
  ],
  "cones": [
   "Un suceso está fuera del cono de luz futuro de otro. ¿Puede el primero afectarlo desde el vértice por una señal causal?",
   "No. Una señal que no supere c solo alcanza el interior o el borde del cono futuro."
  ],
  "velocities": [
   "¿Por qué dos velocidades sublumínicas en el mismo sentido no se suman sin corrección?",
   "La composición relativista conserva el límite c."
  ],
  "twins": [
   "Dos gemelos se reúnen tras viajes distintos. ¿Cómo comparas lo que envejecieron?",
   "Calcula el tiempo propio acumulado a lo largo de cada trayectoria."
  ],
  "rocket": [
   "Un viajero acelera a ritmo propio constante. ¿La velocidad medida desde la Tierra aumenta linealmente para siempre?",
   "No. Se aproxima a c mientras cambian los tiempos y distancias medidos."
  ],
  "ladder": [
   "¿Puede una escalera caber simultáneamente entre dos puertas en un marco y no en otro?",
   "Sí. Los cierres simultáneos en el marco del cobertizo no son simultáneos en el de la escalera."
  ]
 },
 "blackholes": {
  "equivalence": [
   "En una cabina pequeña sin ventanas sientes peso. ¿Puedes distinguir localmente gravedad uniforme y aceleración solo con esa observación?",
   "No. El principio de equivalencia es local; efectos de marea pueden distinguir situaciones extendidas."
  ],
  "time": [
   "Dos relojes estacionarios a distintas alturas en un campo gravitatorio. ¿Cuál avanza más despacio en el caso terrestre ideal?",
   "El situado más abajo respecto al más alto."
  ],
  "curvature": [
   "Dos objetos cercanos caen libremente y sus trayectorias convergen. ¿Qué revela la aceleración relativa?",
   "Efectos de marea asociados con la curvatura espaciotemporal."
  ],
  "black-holes": [
   "¿El horizonte de sucesos es una superficie material sólida?",
   "No. Es una frontera causal desde la que no puede enviarse una señal hacia el infinito exterior."
  ],
  "waves": [
   "¿Qué distorsión busca un interferómetro al detectar ondas gravitacionales?",
   "Cambios relativos muy pequeños en las longitudes de sus brazos."
  ],
  "orbits": [
   "¿Todas las órbitas circulares alrededor de un agujero negro son estables?",
   "No. Hay límites de estabilidad que dependen de la geometría y del tipo de trayectoria."
  ],
  "hawking": [
   "¿Qué relación ideal predice Hawking entre masa y temperatura de un agujero negro no rotante?",
   "Cuanto menor es la masa, mayor es la temperatura."
  ]
 },
 "cosmology": {
  "olbers": [
   "¿Por qué un universo eterno, estático y uniformemente poblado de estrellas plantearía un problema para el cielo oscuro?",
   "Muchas líneas de visión terminarían en superficies estelares. La edad finita y la expansión cambian ese razonamiento."
  ],
  "redshift": [
   "La longitud de onda observada duplica la emitida. ¿Cuánto vale el corrimiento z?",
   "Uno: divide la observada entre la emitida y resta uno."
  ],
  "cmb": [
   "¿Qué observamos en el fondo cósmico de microondas?",
   "Radiación relicta de una época temprana en la que el universo se volvió transparente."
  ],
  "darkmatter": [
   "¿Por qué se infiere materia oscura a partir de movimientos y lentes gravitacionales?",
   "La materia luminosa medida no explica por sí sola el efecto gravitatorio observado dentro del modelo."
  ],
  "darkenergy": [
   "¿La energía oscura es simplemente materia oscura con otro nombre?",
   "No. Se introduce para describir la expansión acelerada; la materia oscura contribuye a la atracción y a la estructura."
  ],
  "nucleosynthesis": [
   "¿Qué informa la abundancia primordial de hidrógeno y helio?",
   "Permite contrastar la física y densidad de materia ordinaria del universo temprano."
  ],
  "geometry": [
   "¿Cómo ayudan tamaños aparentes conocidos a estudiar la geometría cósmica?",
   "Compara la escala angular observada con la que predicen modelos de distancia y curvatura."
  ],
  "fate": [
   "¿Basta conocer la expansión actual para deducir sin hipótesis todo el futuro del universo?",
   "No. También importa cómo evolucionen los componentes que determinan la expansión."
  ]
 },
 "infinity": {
  "hilbert": [
   "Un hotel numerado por los enteros positivos está lleno. ¿Cómo admite un huésped adicional?",
   "Traslada al huésped de la habitación n a la n + 1 y libera la primera."
  ],
  "countable": [
   "¿Por qué los enteros pares son tan numerosos como los naturales en sentido cardinal?",
   "La regla n ↦ 2n empareja los dos conjuntos sin omisiones ni repeticiones."
  ],
  "diagonal": [
   "¿Qué garantiza el argumento diagonal aplicado a una supuesta lista de secuencias binarias infinitas?",
   "Construye una secuencia que difiere de cada fila al menos en una posición."
  ],
  "paradoxes": [
   "¿Puedes reordenar una serie condicionalmente convergente como si fuera una suma finita?",
   "No en general. El orden puede cambiar su suma o su convergencia."
  ],
  "square": [
   "¿Más dimensiones implican siempre mayor cardinalidad?",
   "No. Un segmento y un cuadrado tienen igual cardinalidad aunque difieren geométricamente."
  ],
  "cantorset": [
   "Al retirar los tercios centrales, ¿queda vacío el conjunto de Cantor?",
   "No. Quedan infinitos puntos, de hecho un conjunto no numerable, aunque su longitud total sea cero."
  ],
  "cover-rationals": [
   "¿Cómo se cubren todos los racionales de un intervalo con longitud total tan pequeña como se quiera?",
   "Enuméralos y asigna intervalos de longitudes que formen una serie con suma menor que la cota elegida."
  ]
 },
 "quantum": {
  "photons": [
   "Aumentas la intensidad de luz monocromática manteniendo la frecuencia. ¿Aumenta la energía de cada fotón?",
   "No. Cada fotón mantiene energía proporcional a la frecuencia; aumenta el flujo de fotones."
  ],
  "energy-levels": [
   "¿Qué dice una línea de emisión sobre los niveles de energía?",
   "La energía del fotón coincide con la diferencia entre dos niveles de la transición."
  ],
  "duality": [
   "¿Un patrón de interferencia exige que cada detección individual esté repartida por toda la pantalla?",
   "No. Impactos localizados pueden acumular una distribución interferente."
  ],
  "uncertainty": [
   "¿La incertidumbre posición-momento se limita al mal funcionamiento de un instrumento?",
   "No. Existe un límite intrínseco en las dispersiones del estado."
  ],
  "box": [
   "Una partícula confinada en una caja más estrecha. ¿Cómo cambian las energías del modelo ideal?",
   "Aumentan y se separan más al reducirse la longitud."
  ],
  "atomsize": [
   "¿Por qué no se predice un electrón inmóvil localizado exactamente en el núcleo en un modelo cuántico elemental?",
   "Confinarlo mucho aumenta la dispersión de momento y el coste cinético."
  ],
  "spin": [
   "Mides el espín de una partícula de espín un medio a lo largo de un eje. ¿Qué resultados proyectados son posibles?",
   "Dos, más o menos media unidad de la constante de Planck reducida."
  ]
 },
 "periodic": {
  "mendeleev": [
   "¿Por qué dejar espacios en una tabla periódica temprana podía ser una predicción científica?",
   "Las tendencias permitían anticipar propiedades de elementos aún no observados."
  ],
  "shells": [
   "¿Qué cambia al pasar a un nuevo periodo de la tabla en un esquema elemental?",
   "Empieza a poblarse una nueva capa principal según la estructura electrónica pertinente."
  ],
  "filling": [
   "¿Puedes poner tres electrones en el mismo orbital espacial?",
   "No. Admite dos con espines opuestos por exclusión de Pauli."
  ],
  "trends": [
   "¿Por qué suele disminuir el radio atómico al avanzar en un periodo?",
   "Aumenta la atracción nuclear efectiva sobre los electrones de valencia, con excepciones y matices."
  ],
  "bonds": [
   "¿Qué sugiere una diferencia grande de electronegatividad entre átomos enlazados?",
   "Mayor polarización o carácter iónico, sin que un umbral universal determine por sí solo el enlace."
  ],
  "heavy": [
   "¿Por qué elementos muy pesados pueden apartarse de extrapolaciones sencillas de su grupo?",
   "Efectos relativistas y la estructura electrónica alteran energías orbitales."
  ],
  "crystals": [
   "¿Importa cómo se ordenan los átomos de un sólido además de su identidad?",
   "Sí. Distintas redes pueden producir propiedades muy diferentes."
  ]
 },
 "chirality": {
  "hands": [
   "¿Por qué una mano izquierda y una derecha ilustran quiralidad?",
   "Son imágenes especulares que no se superponen por rotaciones o traslaciones."
  ],
  "centres": [
   "Un carbono tetraédrico tiene dos sustituyentes idénticos. ¿Es por sí solo un centro estereogénico de cuatro grupos distintos?",
   "No. Intercambiar esos dos grupos no crea una configuración distinguible."
  ],
  "cip": [
   "Dos sustituyentes empiezan por carbono. ¿Cómo resuelves el empate de prioridad CIP?",
   "Compara las listas ordenadas de átomos enlazados y avanza hasta la primera diferencia."
  ],
  "rs": [
   "Con el grupo de menor prioridad apuntando hacia ti, observas giro horario 1–2–3. ¿Asignas R directamente?",
   "No. Invierte la lectura porque el grupo menor no apunta hacia atrás."
  ],
  "two": [
   "¿Dos centros estereogénicos garantizan cuatro estereoisómeros distintos?",
   "No. La simetría interna puede producir una forma meso."
  ],
  "cistrans": [
   "¿Por qué hay isomería geométrica en ciertos dobles enlaces?",
   "La rotación está restringida y cada extremo debe tener sustituyentes distinguibles."
  ],
  "light": [
   "Una mezcla equimolar de enantiómeros, ¿qué rotación óptica neta presenta en condiciones aquirales?",
   "Cero: las contribuciones iguales y opuestas se cancelan."
  ],
  "medicines": [
   "¿Por qué dos enantiómeros pueden comportarse de forma distinta ante un receptor?",
   "El receptor también es quiral y las interacciones espaciales pueden diferir."
  ]
 },
 "mechanisms": {
  "arrows": [
   "¿De dónde debe partir una flecha curva que representa un par electrónico?",
   "De una región con electrones, como un enlace o un par libre; la punta indica su nuevo destino."
  ],
  "nucleophiles": [
   "¿Qué distingue conceptualmente un nucleófilo de un electrófilo?",
   "El primero dona un par electrónico y el segundo lo acepta."
  ],
  "sn2": [
   "¿Qué rasgo caracteriza el modelo de sustitución SN2?",
   "La formación y rotura de enlaces ocurren de modo concertado; la geometría del centro puede invertirse."
  ],
  "sn1": [
   "¿Por qué una sustitución SN1 puede perder información estereoquímica?",
   "El modelo incluye un intermedio aproximadamente plano accesible desde caras distintas."
  ],
  "elimination": [
   "¿Qué cambio de conectividad distingue una eliminación de una sustitución?",
   "Una eliminación suele formar un enlace múltiple al perder grupos; una sustitución intercambia un grupo por otro."
  ],
  "addition": [
   "En una adición a un doble enlace, ¿qué cambio general reconoces en el esquema?",
   "Se consume la componente pi y se forman nuevas uniones con los átomos del doble enlace."
  ],
  "carbonyl": [
   "¿Por qué el carbono de un carbonilo tiene carácter electrofílico?",
   "El oxígeno atrae densidad electrónica y polariza el enlace."
  ],
  "synthesis": [
   "Al comparar dos esquemas de transformación, ¿qué conviene seguir antes de juzgar su lógica?",
   "Las identidades de los átomos, sus enlaces y las cargas; deben ser coherentes a lo largo del esquema."
  ]
 },
 "spectroscopy": {
  "light": [
   "¿Qué relaciona la energía de un fotón con el tipo de transición que puede revelar?",
   "Su frecuencia: distintas regiones del espectro acceden a rangos energéticos diferentes."
  ],
  "beer": [
   "Una muestra diluida duplica su concentración con igual recorrido óptico. ¿Cómo cambia la absorbancia ideal?",
   "Se duplica en el régimen lineal de Beer–Lambert."
  ],
  "ir": [
   "¿Qué tipo de movimiento molecular informa principalmente el infrarrojo?",
   "Vibraciones que producen un cambio de momento dipolar."
  ],
  "mass": [
   "¿Qué representa el eje m/z de un espectro de masas?",
   "Masa dividida por número de cargas del ion; no siempre coincide con la masa molecular."
  ],
  "nmr-env": [
   "¿Dos protones equivalentes químicamente deben dar dos señales separadas en el espectro simple de RMN?",
   "No. Comparten entorno y pueden contribuir a una misma señal."
  ],
  "nmr-shift": [
   "¿Qué expresa el desplazamiento químico en ppm?",
   "La posición de resonancia relativa a una referencia, normalizada por la frecuencia del instrumento."
  ],
  "nmr-split": [
   "En el modelo sencillo, ¿qué patrón producen dos vecinos equivalentes de espín un medio?",
   "Un triplete con intensidades aproximadas 1:2:1, bajo los supuestos de primer orden."
  ],
  "solve": [
   "Dos estructuras encajan con una sola banda infrarroja. ¿Cómo discriminas?",
   "Combina datos independientes de masa, entornos de RMN y otras señales; comprueba el conjunto completo."
  ]
 },
 "drugs": {
  "binding": [
   "¿Que una molécula se una a una proteína demuestra que la activa?",
   "No. La unión y el efecto funcional son propiedades diferentes."
  ],
  "affinity": [
   "Dos ligandos tienen constantes de disociación distintas bajo iguales condiciones. ¿Cuál tiene mayor afinidad?",
   "El de menor constante de disociación."
  ],
  "dose": [
   "Dos curvas dosis-respuesta alcanzan el mismo máximo pero a concentraciones distintas. ¿Qué difiere?",
   "La potencia puede diferir aunque coincida el efecto máximo observado."
  ],
  "lipinski": [
   "¿Cumplir la regla de cinco garantiza que un compuesto sea un medicamento eficaz?",
   "No. Es una orientación sobre ciertas propiedades fisicoquímicas, no una prueba de eficacia."
  ],
  "pk": [
   "¿Qué diferencia hay entre concentración máxima y área bajo una curva concentración-tiempo?",
   "La primera es un pico; la segunda resume exposición a lo largo del intervalo."
  ],
  "inhibitors": [
   "¿Reducir la velocidad de una reacción en un ensayo basta para identificar el tipo de inhibición?",
   "No. Necesitas comparar patrones de respuesta y descartar explicaciones alternativas."
  ],
  "discovery": [
   "¿Una señal prometedora en un ensayo inicial demuestra utilidad clínica?",
   "No. Hace falta evidencia posterior de selectividad, exposición, seguridad y eficacia."
  ]
 },
 "quantumcomp": {
  "qubit": [
   "¿Un cúbit en superposición devuelve ambos valores al medirlo en la base computacional?",
   "Una medición devuelve un resultado según las probabilidades del estado."
  ],
  "gates": [
   "Aplicas dos veces la puerta X al mismo cúbit. ¿Qué transformación neta obtienes?",
   "La identidad: el segundo intercambio deshace el primero."
  ],
  "entangle": [
   "¿Las correlaciones de un par entrelazado permiten enviar un mensaje elegido instantáneamente?",
   "No. Los resultados locales no permiten controlar una señal a distancia."
  ],
  "algorithms": [
   "¿Por qué una superposición por sí sola no entrega todas las respuestas de un cálculo?",
   "La medición no lee todas las amplitudes; el algoritmo debe usar interferencia para favorecer resultados útiles."
  ],
  "bb84": [
   "En BB84 se eligen bases diferentes para preparar y medir. ¿Se conservan esos bits para la clave cribada habitual?",
   "No. Se retienen los casos de bases compatibles después de compararlas públicamente."
  ],
  "errors": [
   "¿Por qué la corrección cuántica no consiste en copiar un estado desconocido arbitrario?",
   "El teorema de no clonación lo impide; se codifica información en estados conjuntos."
  ],
  "shor": [
   "¿Qué subproblema matemático relaciona Shor con la factorización?",
   "La búsqueda de un periodo, que permite recuperar factores bajo condiciones adecuadas."
  ]
 },
 "lasers": {
  "levels": [
   "¿Qué significa inversión de población en una transición láser?",
   "Hay más población efectiva en el nivel superior que en el inferior de esa transición, considerando las degeneraciones pertinentes."
  ],
  "stimulated": [
   "¿Qué distingue emisión estimulada de espontánea?",
   "El campo incidente induce emisión en un modo relacionado con él; la espontánea no requiere ese estímulo."
  ],
  "beams": [
   "¿Un haz láser real permanece del mismo diámetro a cualquier distancia?",
   "No. Incluso un haz ideal limitado por difracción presenta divergencia."
  ],
  "applications": [
   "¿Por qué la coherencia es útil para medir desplazamientos con luz?",
   "Permite comparar fases mediante interferencia y observar cambios de camino óptico."
  ],
  "modes": [
   "¿Qué selecciona los modos longitudinales de una cavidad óptica ideal?",
   "Las condiciones de fase para reproducir el campo tras una vuelta completa."
  ],
  "interferometry": [
   "Dos brazos de un interferómetro tienen igual longitud geométrica. ¿Tienen siempre igual camino óptico?",
   "No. También interviene el índice de refracción de cada medio."
  ],
  "focusing": [
   "¿Puede una lente ideal concentrar un haz de apertura finita en un punto matemático?",
   "No. La difracción impone un tamaño de foco dependiente de apertura y longitud de onda."
  ]
 },
 "nuclear": {
  "nucleus": [
   "¿Dos núcleos del mismo elemento tienen necesariamente igual masa?",
   "No. Sus isótopos comparten número de protones y difieren en neutrones."
  ],
  "radiation": [
   "¿Una emisión gamma cambia por sí sola el número de protones del núcleo?",
   "No. El núcleo pierde energía de excitación sin cambiar sus números de protones y neutrones."
  ],
  "half-life": [
   "Después de dos semividas, ¿qué fracción media de una muestra radiactiva inicial queda sin desintegrarse?",
   "Una cuarta parte. Cada semivida reduce a la mitad la cantidad restante."
  ],
  "binding": [
   "¿Por qué la masa de un núcleo ligado difiere de la suma de las masas de sus componentes libres?",
   "La diferencia de energía de enlace corresponde a una diferencia de masa."
  ],
  "fission-fusion": [
   "¿Qué diferencia conceptual hay entre fisión y fusión?",
   "La fisión divide un núcleo; la fusión combina núcleos ligeros. La energía depende del cambio de enlace total."
  ],
  "safety": [
   "¿Actividad en becquereles y dosis absorbida en grays miden lo mismo?",
   "No. Una cuenta desintegraciones por segundo; la otra mide energía absorbida por masa."
  ],
  "reactor": [
   "En una central nuclear, ¿la turbina convierte directamente cambios nucleares en electricidad?",
   "No. El calor alimenta un ciclo térmico, la turbina entrega trabajo mecánico y el generador lo convierte en electricidad."
  ]
 },
 "particles": {
  "quarks": [
   "¿Un protón y un neutrón tienen idéntico contenido de quarks de valencia?",
   "No. El protón contiene dos up y un down; el neutrón un up y dos down."
  ],
  "standard-model": [
   "¿Todos los integrantes del modelo estándar son constituyentes de átomos ordinarios estables?",
   "No. Incluye también partículas mediadoras y partículas de vida breve."
  ],
  "four-forces": [
   "¿Cuál de las cuatro interacciones fundamentales no incorpora el modelo estándar de partículas?",
   "La gravedad."
  ],
  "antimatter": [
   "¿Una antipartícula tiene masa de signo contrario?",
   "No. Tiene igual masa y números cuánticos pertinentes opuestos, como la carga eléctrica cuando corresponde."
  ],
  "colliders": [
   "¿Por qué interesa la energía en el centro de masas al estudiar colisiones?",
   "Es la energía disponible en ese marco para los estados finales compatibles con las leyes de conservación."
  ],
  "higgs": [
   "¿El mecanismo de Higgs explica por sí solo casi toda la masa de un protón?",
   "No. Gran parte procede de la dinámica de la interacción fuerte de sus constituyentes."
  ],
  "tracks": [
   "Dos trazas se curvan en sentidos opuestos bajo el mismo campo y dirección inicial. ¿Qué propiedad comparas?",
   "El signo de la carga. La magnitud de la curvatura también depende del momento y del campo."
  ]
 }
};
