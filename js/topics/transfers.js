import { transferencias } from './relatividad-general.js';
// Retos de transferencia escritos para cada tema.
export const transfers = {
 'relatividad-general':transferencias,
 "ratios": {
  "fractions": [
   "Tres octavos de 24 fichas, ¿cuántas son?",
   "Divide 24 en ocho grupos de tres y toma tres grupos: nueve fichas."
  ],
  "ratios": [
   "Hay 15 vasos en una mezcla 2:3 de zumo y agua. ¿Cuántos son de agua?",
   "Quince dividido entre cinco partes da tres vasos por parte. Agua: nueve."
  ],
  "proportional": [
   "Dos facturas distintas tienen el mismo coste por unidad. ¿Bastan para demostrar proporcionalidad en cualquier compra?",
   "No. Una tarifa por tramos puede coincidir en esos puntos y cambiar después."
  ],
  "inverse": [
   "Seis personas tardan cuatro horas. Una se marcha antes de empezar. ¿Cuánto tardan cinco al mismo ritmo?",
   "Hay 24 horas-persona; divide entre cinco: 4,8 horas."
  ],
  "scale": [
   "Una pared real de 6 m mide 3 cm en el dibujo. ¿Cuál es la escala?",
   "Pasa a 600 cm. Tres frente a 600 equivale a 1:200."
  ],
  "percent": [
   "Una clase tiene 12 alumnos que representan el 40 %. ¿Cuántos hay en total?",
   "Divide 12 entre 0,40: treinta. Comprueba que cuatro décimas de treinta son doce."
  ],
  "percent-change": [
   "Tras subir un 25 %, un precio queda en 100 €. ¿Cuánto costaba?",
   "Divide por 1,25: 80 €. Restar el 25 % de 100 usaría la base equivocada."
  ],
  "interest": [
   "¿Basta conocer saldo inicial y final para inferir la tasa anual compuesta?",
   "Necesitas también el número de años y saber si hubo aportaciones o retiradas."
  ],
  "percent-traps": [
   "Subes un precio 20 % y luego lo bajas 20 %. ¿Regresas al inicio?",
   "Con 100 pasas a 120 y luego a 96. La segunda base es mayor."
  ]
 },
 "powers": {
  "exponent-rules": [
   "¿Por qué dividir 2⁶ entre 2² deja 2⁴?",
   "Cancela dos factores de dos del numerador con los dos del denominador."
  ],
  "doubling": [
   "Un contador llega a 64 después de cuatro duplicaciones. ¿Dónde empezó?",
   "Retrocede cuatro veces dividiendo por dos: 32, 16, 8, 4."
  ],
  "roots": [
   "¿Qué diferencia hay entre la raíz cuadrada principal de 36 y las soluciones de x² = 36?",
   "La raíz principal es 6. La ecuación admite 6 y −6."
  ],
  "estimate-roots": [
   "¿La raíz cuadrada de 90 queda más cerca de 9 o de 10?",
   "El punto medio 9,5 tiene cuadrado 90,25. La raíz queda apenas por debajo de 9,5, más cerca de 9."
  ],
  "scientific": [
   "¿Cómo escribes 32 por diez elevado a cinco en notación científica normalizada?",
   "3,2 por diez elevado a seis. Al dividir el coeficiente por diez, aumenta el exponente en uno."
  ],
  "powers-of-ten": [
   "¿Cuántas veces es mayor diez elevado a siete que diez elevado a menos dos?",
   "Divide las potencias: resta los exponentes y obtienes diez elevado a nueve."
  ],
  "fermi": [
   "Si tu estimación de filas y de asientos por fila es el doble de la real, ¿qué factor de error tiene el total?",
   "Cuatro. Los factores de error también se multiplican."
  ]
 },
 "units": {
  "si": [
   "¿Es equivalente escribir m y M en una unidad SI?",
   "No. Las mayúsculas importan: m puede indicar metro o el prefijo mili según su posición, M es el prefijo mega."
  ],
  "conversions": [
   "Un camino tiene 2 m². ¿Son 200 cm²?",
   "No. Cada metro aporta cien centímetros en dos dimensiones: 20 000 cm²."
  ],
  "dimensions": [
   "Una fórmula para distancia da metros por segundo al sustituir unidades. ¿Puede ser correcta tal como está?",
   "No es dimensionalmente consistente. Revisa si falta un tiempo o si confundiste distancia con rapidez."
  ],
  "temperature": [
   "Un termómetro pasa de 273,15 K a 283,15 K. ¿Cuál es el aumento en grados Celsius?",
   "Diez grados Celsius, porque ambas escalas comparten el tamaño del intervalo."
  ],
  "square-cube": [
   "Duplicas solo la altura de una caja. ¿Se multiplica por ocho el volumen?",
   "No. Solo uno de los tres factores se duplica: el volumen se duplica."
  ],
  "sigfigs": [
   "¿Significan lo mismo 2,0 cm y 2,00 cm en un informe de medidas?",
   "Representan la misma longitud nominal, pero expresan distinta precisión."
  ],
  "uncertainty": [
   "Una cinta mide siempre 1 cm de más. ¿Se elimina ese error promediando cien lecturas?",
   "No. Un sesgo sistemático persiste; contrasta la cinta con un patrón."
  ]
 },
 "algebra": {
  "order": [
   "¿Son iguales menos tres al cuadrado y el cuadrado de menos tres cuando el signo queda fuera o dentro del paréntesis?",
   "Con el signo fuera, −(3²) vale −9. Con el signo dentro, (−3)² vale 9."
  ],
  "letters": [
   "Una caja contiene x fichas. ¿Qué diferencia hay entre x + 3 y 3x?",
   "La primera añade tres fichas; la segunda reúne tres cajas iguales."
  ],
  "terms": [
   "¿Puedes reunir 4x y 3x² en 7x²?",
   "No. Tienen partes literales diferentes. Prueba x = 2 para detectar el error."
  ],
  "distributive": [
   "¿De qué manera comprobarías 5(x − 2) = 5x − 10 mediante un dibujo?",
   "Representa cinco grupos de x y quita dos unidades en cada grupo; quitas diez en total."
  ],
  "brackets": [
   "En (x + 2)(x + 4), ¿por qué no basta multiplicar los primeros y los últimos términos?",
   "Cada término multiplica a ambos del otro grupo. Aparecen x², 4x, 2x y 8."
  ],
  "patterns": [
   "¿Qué fórmula da los palitos de n cuadrados contiguos?",
   "El primero usa cuatro; añade tres por cada uno de los otros n − 1. Total: 3n + 1."
  ],
  "tricks": [
   "Cambia el seis del truco inicial por diez. ¿Qué número queda siempre?",
   "Cinco. La constante se divide entre dos antes de cancelar el número original."
  ],
  "identities": [
   "¿Cómo refutas que x² siempre es mayor que x para cualquier número positivo?",
   "Un contraejemplo basta. Con x = 0,5, el cuadrado 0,25 es menor."
  ]
 },
 "equations": {
  "balance-scales": [
   "¿Se conserva la equivalencia al multiplicar ambos miembros de cualquier ecuación por cero?",
   "No. Borras la información y obtienes 0 = 0 incluso para valores que antes no servían."
  ],
  "undoing": [
   "Al deshacer dividir por cuatro y después restar cinco, ¿qué operación va primero?",
   "Suma cinco al resultado y luego multiplica por cuatro."
  ],
  "writing-equations": [
   "Dos entradas y una reserva de 3 € cuestan 17 €. ¿Cuánto vale cada entrada si cuestan igual?",
   "Resta la reserva: 14 €. Divide entre dos: 7 €."
  ],
  "formulas": [
   "Despeja el tiempo en distancia igual a rapidez por tiempo. ¿Qué caso especial debes separar?",
   "Divide distancia por rapidez solo si esta es distinta de cero."
  ],
  "strange-solutions": [
   "Si al simplificar sale 0 = 5, ¿qué solución hay?",
   "Ninguna: la igualdad es imposible independientemente de la incógnita."
  ],
  "two-scales": [
   "Dos bolsas más dos fichas pesan 12; una bolsa más una ficha pesa 6. ¿Se puede hallar cada peso?",
   "No. La primera ecuación repite la segunda por dos. Falta información independiente."
  ],
  "lines-cross": [
   "Dos tarifas tienen la misma pendiente y distintas cuotas iniciales. ¿Cuándo cuestan igual?",
   "Nunca bajo esas reglas: la diferencia entre precios permanece constante."
  ],
  "inequalities": [
   "Resuelve −2x ≤ 6 y prueba el extremo.",
   "Divide por −2 invirtiendo el sentido: x ≥ −3. En −3 ambos miembros valen seis."
  ]
 },
 "motion": {
  "position": [
   "Una persona parte de −4 m y termina en +1 m. ¿Qué desplazamiento tiene?",
   "Final menos inicial: 1 − (−4) = +5 m."
  ],
  "velocity": [
   "Recorres media hora a 4 km/h y otra media a 8 km/h. ¿Qué rapidez media tienes?",
   "Recorres 2 + 4 = 6 km en una hora: 6 km/h."
  ],
  "acceleration": [
   "Un móvil va hacia la izquierda y acelera hacia la derecha. ¿Aumenta su rapidez desde el principio?",
   "No. Al principio disminuye la magnitud de su velocidad hasta detenerse, si la aceleración continúa."
  ],
  "kinematics-equations": [
   "Con aceleración constante, ¿basta conocer las velocidades inicial y final para hallar la distancia?",
   "No en general. Te falta, por ejemplo, la duración o el valor de la aceleración."
  ],
  "free-fall": [
   "Una pelota lanzada hacia arriba llega a su altura máxima. ¿Su aceleración es cero en ese instante?",
   "No. La velocidad vertical se anula momentáneamente; la gravedad sigue actuando."
  ],
  "projectiles": [
   "Dos pelotas salen horizontalmente a distinta rapidez desde la misma mesa. ¿Cuál llega antes al suelo idealmente?",
   "Llegan juntas. Comparten altura, velocidad vertical inicial y aceleración vertical."
  ],
  "stopping": [
   "¿Por qué una velocidad doble puede requerir cuatro veces la distancia de frenado con igual desaceleración?",
   "La energía cinética inicial se cuadruplica y la misma fuerza media necesita cuatro veces el desplazamiento."
  ],
  "relative": [
   "Dos trenes avanzan al este a 80 y 65 km/h. ¿Qué velocidad mide el lento para el rápido?",
   "15 km/h al este. Resta la velocidad del observador."
  ]
 },
 "geometry": {
  "angles-lines": [
   "Dos ángulos adyacentes suman 180 grados y uno duplica al otro. ¿Cuánto valen?",
   "Tres partes suman 180; una parte son 60 grados. Los ángulos son 60 y 120."
  ],
  "triangle-sum": [
   "¿Pueden dos ángulos de un triángulo plano ser obtusos?",
   "No. Juntos superarían 180 grados antes de contar el tercero."
  ],
  "area-rearranging": [
   "Dos triángulos comparten base y su tercer vértice recorre una recta paralela. ¿Cambia el área?",
   "No. La distancia perpendicular a la base permanece constante."
  ],
  "pythagoras": [
   "¿Un triángulo de lados 6, 8 y 10 es rectángulo?",
   "Sí. Los cuadrados de los dos menores suman 36 + 64 = 100, el cuadrado del mayor."
  ],
  "circles": [
   "Un círculo tiene diámetro de diez metros. ¿Qué número se eleva al cuadrado para calcular el área?",
   "El radio, cinco. El área es 25π m²."
  ],
  "scaling": [
   "Una figura tiene área nueve veces mayor que su copia semejante. ¿Cuál es el factor lineal?",
   "Tres: toma la raíz cuadrada del factor de área."
  ],
  "transformations": [
   "Trasladar un triángulo y reflejarlo, ¿puede modificar su área?",
   "No. Ambas operaciones conservan distancias y área."
  ],
  "congruence": [
   "Dos triángulos tienen lados 3, 4, 5 y 6, 8, 10. ¿Cómo los clasificarías?",
   "Son semejantes con factor dos y no son congruentes."
  ],
  "coordinates": [
   "¿Qué punto queda a mitad entre (−4, 2) y (2, 8)?",
   "Promedia cada coordenada: (−1, 5)."
  ]
 },
 "forces": {
  "inertia": [
   "Un viajero ve una mochila quieta sobre el asiento de un tren que frena. ¿Seguirá quieta sin fuerza horizontal?",
   "No respecto al tren. La mochila tenderá a mantener su velocidad respecto al suelo."
  ],
  "f-ma": [
   "Un carro de 2 kg acelera a 3 m/s² mientras hay 2 N de rozamiento opuesto. ¿Qué empuje horizontal necesita?",
   "La fuerza neta debe ser 6 N. Suma el rozamiento: empuje de 8 N."
  ],
  "action-reaction": [
   "¿Por qué una persona y un carro pueden acelerar distinto con fuerzas de interacción iguales?",
   "Sus masas y otras fuerzas externas pueden diferir. Compara los diagramas individuales."
  ],
  "weight-normal": [
   "Una caja está en caída libre. ¿Qué ocurre con peso y apoyo?",
   "Sigue teniendo peso gravitatorio. Sin contacto no recibe fuerza normal."
  ],
  "friction": [
   "Empujas más fuerte y la caja sigue quieta. ¿Qué evidencia da sobre el rozamiento estático?",
   "Ha aumentado para equilibrar el empuje sin superar su máximo."
  ],
  "inclines": [
   "Una rampa sin rozamiento se hace más inclinada. ¿Cómo cambia la aceleración pendiente abajo?",
   "Aumenta porque crece la componente del peso paralela a la rampa."
  ],
  "springs": [
   "Si quitas la fuerza a un muelle que se ha deformado permanentemente, ¿esperas recuperar la longitud inicial?",
   "No necesariamente. Se ha superado el régimen elástico del modelo."
  ],
  "pulleys": [
   "Dos tramos de cuerda se inclinan y sostienen una carga. ¿Basta sumar sus tensiones escalares para equilibrar el peso?",
   "Suma las componentes verticales. Las horizontales deben compensarse aparte."
  ],
  "equilibrium": [
   "Dos fuerzas opuestas colineales de magnitud igual, ¿forman un par que haga girar una barra?",
   "No. Fuerza y momento netos son cero para ese par colineal."
  ]
 },
 "machines": {
  "levers": [
   "A mitad de distancia de la bisagra, ¿qué fuerza perpendicular produce el mismo momento?",
   "El doble, para mantener el producto fuerza por brazo."
  ],
  "pulleys": [
   "Si cuatro tramos ideales sostienen una carga, ¿cuánta cuerda recoges al elevarla un metro?",
   "Cuatro metros: cada tramo se acorta un metro."
  ],
  "ramps": [
   "Un tornillo avanza menos por vuelta. ¿Qué intercambio ideal esperarías?",
   "Menor fuerza tangencial necesaria para igual carga, a cambio de más vueltas."
  ],
  "gears": [
   "Dos ruedas dentadas del mismo tamaño engranan directamente. ¿Qué cambia en la salida?",
   "Mantiene la magnitud de velocidad angular e invierte el sentido."
  ],
  "efficiency": [
   "Un mecanismo de rendimiento 80 % recibe 250 J. ¿Qué energía útil entrega?",
   "200 J. Los 50 J restantes pasan a otras formas."
  ],
  "wheel-axle": [
   "¿Aumentar el radio de la rueda cambia el desplazamiento del borde por vuelta?",
   "Sí. El borde recorre una circunferencia mayor; el eje conserva su propio radio."
  ],
  "compound": [
   "Dos etapas sucesivas tienen rendimiento 80 % cada una. ¿Cuál es el rendimiento total?",
   "0,8 por 0,8 = 0,64: un 64 %."
  ]
 },
 "numbers": {
  "primes": [
   "¿Todo número impar mayor que uno es primo?",
   "No. Nueve tiene el divisor tres."
  ],
  "sieve": [
   "¿Por qué basta cribar con primos hasta la raíz del límite?",
   "Todo compuesto tiene al menos un factor que no supera su raíz cuadrada."
  ],
  "divisibility": [
   "¿Un número terminado en cero siempre es divisible por seis?",
   "No. Ya es par, pero también debe ser divisible por tres; diez es un contraejemplo."
  ],
  "gcd": [
   "¿Cambiar 24 y 18 por 18 y su resto 6 cambia su máximo común divisor?",
   "No. Los divisores comunes se conservan al reemplazar por el resto."
  ],
  "coins": [
   "¿Que un importe sea múltiplo del máximo común divisor garantiza que se pague con monedas no negativas?",
   "No para todos los importes pequeños. Con monedas de cuatro y seis no se paga dos."
  ],
  "modular": [
   "Dos enteros dejan resto tres al dividir por siete. ¿De qué es múltiplo su diferencia?",
   "De siete, porque los restos se cancelan."
  ],
  "fermat": [
   "Para el primo siete, ¿qué resto deja 3⁶?",
   "Uno por el pequeño teorema de Fermat, pues tres no es múltiplo de siete."
  ],
  "checkdigits": [
   "¿Qué debe saber quien comprueba un dígito de control además de los dígitos recibidos?",
   "La regla de ponderación y el módulo correspondientes al código."
  ],
  "codes": [
   "En un código de sustitución biyectivo, ¿por qué puede invertirse la correspondencia?",
   "Cada símbolo de salida corresponde a un único símbolo inicial."
  ]
 },
 "logic": {
  "truth": [
   "¿La negación de «A y B» exige que ambos sean falsos?",
   "No. Basta que al menos uno sea falso."
  ],
  "if-then": [
   "¿Qué enunciado sí es equivalente a «si A, entonces B»?",
   "Su contraposición: si no B, entonces no A."
  ],
  "knights-knaves": [
   "Si un mentiroso dice que dos habitantes son del mismo tipo, ¿qué deduces de esa frase?",
   "Es falsa, por lo que los tipos difieren bajo las reglas del acertijo."
  ],
  "sets": [
   "Si 12 practican deporte, 9 música y 4 ambas, ¿cuántos practican al menos una?",
   "17: suma 12 y 9 y resta cuatro."
  ],
  "fallacies": [
   "Concluir una regla universal a partir de dos casos cómodos, ¿qué falta?",
   "Razón para generalizar y consideración de posibles contraejemplos."
  ],
  "contradiction": [
   "¿Demuestra algo una contradicción derivada de un paso inválido?",
   "No. Revisa que la contradicción provenga de la hipótesis a través de inferencias válidas."
  ],
  "induction": [
   "¿Por qué un paso de n a n + 2 con base n = 1 no prueba todos los naturales?",
   "Solo conecta impares. Falta una base para los pares u otro paso."
  ],
  "pigeonhole": [
   "¿Cuántas personas garantizan dos con el mismo mes de nacimiento?",
   "Trece: doce meses no pueden alojar trece personas sin repetición."
  ]
 },
 "coding": {
  "sequence": [
   "Un robot avanza, gira a la derecha y avanza. ¿Cuál es el dato faltante para saber sus coordenadas finales?",
   "Su posición y orientación iniciales en el tablero."
  ],
  "bugs": [
   "Un programa funciona para tres entradas. ¿Queda demostrado que es correcto?",
   "No. Prueba límites y justifica la regla para todas las entradas permitidas."
  ],
  "loops": [
   "Repites cuatro veces un bloque que avanza y gira 90 grados. ¿Qué traza idealmente?",
   "Un cuadrado si los avances tienen igual longitud."
  ],
  "turtle": [
   "¿Qué giro exterior necesita una tortuga para un hexágono regular?",
   "60 grados: divide una vuelta entre seis."
  ],
  "conditions": [
   "Una condición es falsa y no hay rama alternativa. ¿Qué ocurre?",
   "Se omite el bloque condicionado y se sigue con la siguiente instrucción."
  ],
  "mazes": [
   "¿Un laberinto con ciclos garantiza que seguir siempre el mismo giro encuentre la salida?",
   "No en general. Las garantías dependen de la estructura y de la estrategia."
  ],
  "variables": [
   "Copias el valor numérico de A a B y después cambias A. ¿Cambia necesariamente B?",
   "No con asignación por valor; B conserva el número copiado."
  ],
  "counting": [
   "Un contador aumenta por cada casilla visitada. ¿Cuenta lugares distintos si vuelves sobre tus pasos?",
   "No. Para contar distintos necesitas recordar cuáles ya visitaste."
  ],
  "functions": [
   "¿Qué diferencia hay entre definir una función y llamarla?",
   "La definición establece la regla; la llamada la ejecuta con argumentos."
  ]
 },
 "puzzles": {
  "backwards": [
   "Si una operación fue elevar al cuadrado, ¿puedes siempre reconstruir una única entrada real?",
   "No. Cuatro puede proceder de dos o de menos dos."
  ],
  "invariants": [
   "Si inicio y meta comparten paridad, ¿queda probado que la meta es alcanzable?",
   "No. El invariante descarta algunos casos, pero puede haber otras restricciones."
  ],
  "patterns": [
   "¿Cómo distinguirías dos reglas distintas que explican los mismos tres datos?",
   "Busca una entrada donde predigan salidas distintas y compruébala."
  ],
  "pictures": [
   "Un dibujo omite una conexión permitida. ¿Cómo podría afectar a la solución?",
   "Puede hacer parecer imposible un recorrido válido. Contrasta cada arista con las reglas."
  ],
  "crossings": [
   "¿Por qué descartar un viaje que deja una orilla insegura aunque acerque la barca a la meta?",
   "Un estado intermedio prohibido invalida todo el recorrido."
  ],
  "weighing": [
   "Dos pesadas de balanza ofrecen como máximo cuántas secuencias de resultados?",
   "Nueve: tres resultados en cada una. No significa que todo problema de nueve hipótesis sea resoluble sin diseñarlas bien."
  ],
  "josephus": [
   "¿Cambiar la persona inicial altera necesariamente la pauta relativa del problema circular?",
   "Puede rotar la identidad del superviviente aunque conserve la misma pauta de eliminación."
  ]
 },
 "graphsread": {
  "axes": [
   "Una gráfica duplica un valor de 2 a 4. ¿Qué necesitas para saber si son dos personas o dos millones más?",
   "La unidad y el factor de escala del eje."
  ],
  "area": [
   "Un icono duplica anchura y altura para mostrar el doble de ventas. ¿Qué impresión produce?",
   "Su área se cuadruplica. Para duplicar área, multiplica cada dimensión por la raíz de dos."
  ],
  "log": [
   "¿Cuál es el punto medio entre 10 y 1000 en una escala logarítmica?",
   "100: está a un factor diez de ambos extremos."
  ],
  "risk": [
   "Una reducción relativa del 50 % evita cuántos casos por mil?",
   "Depende del riesgo de partida. Sin ese dato no hay reducción absoluta única."
  ],
  "scatter": [
   "¿Un único punto extremo puede cambiar mucho una recta de ajuste?",
   "Sí. Comprueba el patrón con y sin ese punto y justifica su tratamiento."
  ],
  "rates": [
   "Si aumentan accidentes y población, ¿tiene que aumentar la tasa por persona?",
   "No. Compara los factores de crecimiento del numerador y denominador."
  ],
  "choosing": [
   "Quieres mostrar la evolución de una medida durante doce meses. ¿Qué conserva una gráfica de líneas?",
   "El orden temporal y los cambios entre observaciones."
  ]
 },
 "functions": {
  "input-output": [
   "¿Una función puede dar el mismo resultado para dos entradas?",
   "Sí; el requisito de unicidad se aplica por entrada."
  ],
  "lines": [
   "¿Una recta horizontal tiene pendiente indefinida?",
   "No: cambia cero en vertical por cada avance."
  ],
  "transformations": [
   "¿Qué pasa con el vértice de (x − 2)²?",
   "Se traslada a x = 2, donde el interior se anula."
  ],
  "composition": [
   "¿Qué condición necesita una inversa como función en todo el recorrido?",
   "Cada salida debe proceder de una única entrada del dominio elegido."
  ],
  "piecewise": [
   "¿Cuánto vale el valor absoluto de −3?",
   "Tres: mide distancia a cero."
  ],
  "parabolas": [
   "¿Qué falta para deducir una parábola de su vértice solamente?",
   "Su apertura y escala; varias curvas comparten vértice."
  ],
  "exponential": [
   "¿Iguales aumentos absolutos por periodo indican crecimiento exponencial?",
   "Sugieren crecimiento lineal; compara razones para el exponencial."
  ]
 },
 "optimization": {
  "feasible": [
   "¿Dos planes factibles tienen un punto medio factible con restricciones lineales?",
   "Sí, por convexidad."
  ],
  "corners": [
   "¿Hay siempre un máximo en una región sin acotar?",
   "No; depende de la dirección del objetivo."
  ],
  "diet": [
   "¿Un ingrediente más barato por kilo garantiza el menú más barato?",
   "No: compara nutrientes aportados y restricciones."
  ],
  "shadow": [
   "¿Puedes extrapolar un precio sombra a cien unidades adicionales?",
   "Solo mientras siga siendo válida la estructura óptima local."
  ],
  "simplex": [
   "¿Qué implica una mejora ilimitada por una dirección factible?",
   "No existe máximo finito en ese modelo."
  ],
  "knapsack": [
   "¿Qué cambia si puedes fraccionar los objetos de una mochila?",
   "La selección por valor por unidad de peso puede ser óptima con pesos positivos."
  ],
  "assignment": [
   "¿Puedes intercambiar dos asignaciones sin cambiar la factibilidad?",
   "Sí en una asignación completa si ambas conexiones están permitidas; vuelve a sumar costes."
  ]
 },
 "quadratics": {
  "factoring": [
   "¿Qué raíces lees en (x − 4)(x + 1) = 0?",
   "Cuatro y menos uno: basta que un factor se anule."
  ],
  "completing-square": [
   "¿Qué mínimo tiene (x − 3)² + 2 en los reales?",
   "Dos, alcanzado en x = 3."
  ],
  "formula": [
   "¿Qué indica un discriminante negativo con coeficientes reales?",
   "No hay raíces reales; hay dos complejas conjugadas."
  ],
  "polynomials": [
   "¿Un polinomio de grado tres puede tener cuatro raíces distintas?",
   "No, si no es el polinomio cero."
  ],
  "vieta": [
   "¿Qué producto tienen las raíces de 2x² − 6x + 4?",
   "Dos: término independiente dividido por coeficiente principal."
  ],
  "applications": [
   "¿Un máximo temporal fuera del intervalo observado es el máximo de ese intervalo?",
   "No; compara valores permitidos, incluidos extremos."
  ],
  "differences": [
   "¿Qué datos debes mantener al comparar diferencias finitas?",
   "Espaciado uniforme de las entradas."
  ]
 },
 "inequalities": {
  "squares": [
   "¿Cuándo alcanza cero (a − b)²?",
   "Solo cuando a y b son iguales."
  ],
  "amgm": [
   "Con producto fijo positivo, ¿qué pareja minimiza la suma?",
   "La de factores iguales, por AM-GM."
  ],
  "means": [
   "Dos tramos duran igual tiempo. ¿Usas media armónica para la rapidez media?",
   "No; con tiempos iguales corresponde la media aritmética."
  ],
  "triangle": [
   "¿Cuándo deja de ser un triángulo no degenerado una terna de longitudes?",
   "Cuando el mayor iguala o supera la suma de los otros dos."
  ],
  "cauchy": [
   "¿Qué ocurre en Cauchy con vectores en sentidos opuestos?",
   "Hay igualdad en magnitud; el producto escalar es negativo."
  ],
  "rearrange": [
   "Para minimizar la suma de productos de listas ordenadas, ¿cómo emparejas?",
   "En órdenes opuestos."
  ],
  "bernoulli": [
   "¿Qué cota lineal da Bernoulli para (1 + x)³ con x positivo?",
   "Al menos 1 + 3x."
  ]
 },
 "circles": {
  "inscribed": [
   "¿Dos ángulos que ven la misma cuerda desde lados opuestos tienen que ser iguales?",
   "En general son suplementarios."
  ],
  "thales": [
   "¿Qué curva recorren los vértices que ven un segmento fijo bajo 90 grados?",
   "La circunferencia de diámetro ese segmento, salvo extremos."
  ],
  "cyclic": [
   "¿Dos ángulos opuestos de 90 grados son compatibles con un cuadrilátero cíclico?",
   "Sí, suman 180."
  ],
  "tangents": [
   "Desde un punto exterior trazas dos tangentes. ¿Qué longitudes coinciden?",
   "Los segmentos desde ese punto hasta los contactos."
  ],
  "arcs": [
   "¿Un sector de 60 grados ocupa un sexto del área?",
   "Sí, su fracción angular es 60/360."
  ],
  "power": [
   "Un segmento de cuerda mide 2 y su compañero 6. En la otra cuerda uno mide 3. ¿Y el restante?",
   "Cuatro, porque ambos productos son doce."
  ],
  "nine-point": [
   "¿Cómo localizarías el círculo de nueve puntos sin calcular su centro?",
   "Construye la circunferencia por los tres puntos medios de los lados."
  ]
 },
 "constructions": {
  "tools": [
   "¿Elegir una distancia a ojo constituye una construcción exacta?",
   "No; debe resultar de operaciones justificadas."
  ],
  "bisect": [
   "¿Todo punto de la mediatriz es punto medio?",
   "No. Solo su cruce con el segmento lo es."
  ],
  "perp": [
   "¿Cómo construyes una paralela mediante perpendiculares?",
   "Traza una perpendicular y después otra perpendicular a esta por el punto elegido."
  ],
  "tangent": [
   "¿Cuántas tangentes reales hay desde un punto interior de un círculo?",
   "Ninguna: cualquier recta por él atraviesa la circunferencia."
  ],
  "hexagon": [
   "¿Qué ángulo central tiene un pentágono regular?",
   "72 grados, una quinta parte de vuelta."
  ],
  "squares": [
   "¿Cómo pasas de un cuadrado inscrito a un octágono regular?",
   "Biseca cada ángulo central y usa las nuevas intersecciones con la circunferencia."
  ],
  "gauss": [
   "¿Que 17 sea primo basta por sí solo para el resultado de Gauss?",
   "No; importa su forma especial de primo de Fermat."
  ],
  "numbers": [
   "¿Se conserva la constructibilidad al sumar dos longitudes construibles?",
   "Sí, se transportan sobre una recta con el compás."
  ],
  "impossible": [
   "¿Qué diferencia hay entre duplicar un cuadrado y duplicar un cubo?",
   "Los factores son raíz de dos y raíz cúbica de dos; no tienen la misma constructibilidad clásica."
  ]
 },
 "origami": {
  "doubling": [
   "Doblas una tira ideal cinco veces por la mitad. ¿Cuántas capas hay?",
   "Treinta y dos; cada pliegue duplica las anteriores."
  ],
  "flat": [
   "¿Que los ángulos alternos sumen 180 en un vértice garantiza un patrón global sin choques?",
   "No, quedan otras condiciones de compatibilidad."
  ],
  "triangle-fold": [
   "¿Por qué comprobar tres lados iguales basta para verificar un triángulo equilátero plegado?",
   "Es la definición y determina también los ángulos de 60 grados."
  ],
  "haga": [
   "¿Una distancia medida en la parte plegada cambia al desdoblarla?",
   "No para un pliegue ideal sin estiramiento."
  ],
  "trisect": [
   "¿Trisecar un ángulo de 90 grados prueba un método general?",
   "No: se necesita una construcción válida para cualquier ángulo admisible."
  ],
  "engineering": [
   "¿Una maqueta que se pliega solo una vez demuestra despliegue repetible?",
   "No; comprueba el movimiento completo y las restricciones del material."
  ],
  "parabola-fold": [
   "¿Cada pliegue individual es una parábola?",
   "No; cada uno es recto. La envolvente de la familia es parabólica."
  ]
 },
 "perspective": {
  "pinhole": [
   "Duplicas la distancia entre orificio y pantalla sin mover el objeto. ¿Qué ocurre con la imagen ideal?",
   "Duplica su tamaño por semejanza."
  ],
  "vanishing": [
   "¿Dos familias de calles con rumbos diferentes comparten necesariamente punto de fuga?",
   "No, depende de la dirección tridimensional."
  ],
  "crossratio": [
   "¿Bastan tres puntos para definir la razón doble de cuatro marcas?",
   "Falta la posición de la cuarta marca."
  ],
  "infinity": [
   "¿Qué sucede con el punto de fuga de una dirección paralela al plano de imagen?",
   "Se representa en el infinito en vez de en un punto finito."
  ],
  "shadows": [
   "¿Puedes comparar dos sombras tomadas a distintas horas usando una sola razón?",
   "No sin corregir la diferente altura solar."
  ],
  "anamorphosis": [
   "¿Por qué se deforma la imagen al apartarse del punto previsto?",
   "Cambian las líneas de visión para las que se compensó la distorsión."
  ],
  "stereo": [
   "¿Qué falta para obtener distancia absoluta a partir de disparidad?",
   "La geometría del sistema, incluida la separación entre las cámaras."
  ]
 },
 "conics": {
  "slicing": [
   "¿Qué sección se obtiene si un plano adecuado corta ambas hojas del cono?",
   "Una hipérbola en el caso no degenerado."
  ],
  "ellipse": [
   "¿Qué ocurre al juntar los dos focos de una elipse?",
   "Se obtiene una circunferencia en el caso límite."
  ],
  "parabola": [
   "¿Dónde mides la distancia de un punto a la directriz?",
   "Por la perpendicular, que da la distancia mínima."
  ],
  "eccentricity": [
   "¿Qué excentricidad corresponde a una parábola?",
   "Uno."
  ],
  "hyperbola": [
   "¿Las asíntotas de una hipérbola son sus ramas?",
   "No; las ramas se aproximan a ellas lejos del centro."
  ],
  "recognise": [
   "¿La ecuación x² + y² = −1 dibuja una elipse real?",
   "No tiene puntos reales: los cuadrados no suman un negativo."
  ],
  "tilted": [
   "¿Girar los ejes cambia la curva física dibujada?",
   "No; cambia su descripción en coordenadas."
  ]
 },
 "energy": {
  "work": [
   "Una caja se mueve horizontalmente y su peso es vertical. ¿Qué trabajo hace el peso?",
   "Cero: ambas direcciones son perpendiculares."
  ],
  "kinetic": [
   "Dos objetos tienen igual energía cinética y masas distintas. ¿Cuál es más rápido?",
   "El más ligero."
  ],
  "potential": [
   "¿Cambiar el nivel cero de altura altera la energía liberada en una caída?",
   "No, la diferencia de alturas permanece igual."
  ],
  "conservation": [
   "¿Qué dato adicional hace falta para hallar rapidez desde energía cinética?",
   "La masa."
  ],
  "friction-heat": [
   "Al frenar, ¿qué sistema conviene incluir para seguir toda la energía?",
   "Objeto, superficie y entorno relevante."
  ],
  "power": [
   "Una lámpara de 20 W funciona diez segundos. ¿Qué energía recibe?",
   "200 J."
  ],
  "elastic": [
   "¿Un muelle estirado y otro igual comprimido igual distancia almacenan lo mismo?",
   "Sí en el régimen ideal; el desplazamiento aparece al cuadrado."
  ],
  "body": [
   "¿El gasto metabólico es cero al sostener una postura sin desplazamiento?",
   "No. El cuerpo puede consumir energía sin trabajo mecánico externo sobre la carga."
  ]
 },
 "materials": {
  "stress": [
   "Una probeta duplica su longitud original y su alargamiento absoluto. ¿Cambia la deformación relativa?",
   "No: es el cociente entre alargamiento y longitud inicial."
  ],
  "breaking": [
   "¿Resistencia y rigidez significan lo mismo?",
   "No. Una se refiere al fallo y la otra a la deformación ante carga."
  ],
  "beams": [
   "¿Por qué alejar material del eje neutro puede aumentar la rigidez a flexión?",
   "Aumenta el segundo momento de área de la sección."
  ],
  "buckling": [
   "¿Dos columnas iguales con apoyos distintos tienen necesariamente igual carga crítica?",
   "No. Las condiciones de apoyo afectan su longitud efectiva."
  ],
  "arches": [
   "¿Un arco de fábrica resiste bien cualquier carga lateral?",
   "No. La línea de empujes puede salir del espesor."
  ],
  "cracks": [
   "¿Por qué observar la longitud de una grieta además de la carga?",
   "Ambas influyen en la concentración y propagación."
  ],
  "trusses": [
   "¿Una barra ideal de cercha puede tener esfuerzo nulo bajo una carga concreta?",
   "Sí. El equilibrio de los nudos puede exigirlo."
  ]
 },
 "sports": {
  "throwing": [
   "¿El ángulo óptimo es siempre 45 grados?",
   "Solo en el modelo ideal de igual altura de salida y llegada y sin aire."
  ],
  "spin": [
   "¿Basta saber la rapidez para predecir la desviación por giro?",
   "No. Importan eje y sentido del giro y las condiciones del flujo."
  ],
  "bounce": [
   "¿La altura de rebote es proporcional directamente a la rapidez tras el choque?",
   "No. La altura es proporcional a su cuadrado bajo gravedad ideal."
  ],
  "sprint": [
   "¿Qué mide el área bajo una gráfica de rapidez frente a tiempo?",
   "La distancia recorrida."
  ],
  "highjump": [
   "¿Una mayor velocidad horizontal garantiza por sí sola superar más altura?",
   "No; importa su conversión en movimiento vertical y la técnica."
  ],
  "impacts": [
   "Dos impactos dan igual impulso. ¿Tienen necesariamente igual fuerza máxima?",
   "No. Duración y forma del pulso pueden diferir."
  ],
  "cycling": [
   "¿Igual rapidez respecto al suelo implica igual resistencia con viento?",
   "No. Importa la rapidez respecto al aire."
  ]
 },
 "bodyphysics": {
  "metabolism": [
   "¿Dos personas con igual producción de calor alcanzan siempre igual temperatura?",
   "No; compara pérdidas de calor, masa y condiciones."
  ],
  "heart": [
   "Un corazón bombea 70 ml por latido a 60 latidos por minuto. ¿Qué caudal da?",
   "4200 ml/min, es decir, 4,2 l/min."
  ],
  "flow": [
   "¿Una obstrucción en un tubo puede aumentar su resistencia aun siendo corta?",
   "Sí, el radio influye mucho en modelos de flujo viscoso."
  ],
  "nerves": [
   "¿Todo el tiempo de respuesta sensorial es tiempo de conducción nerviosa?",
   "No; también intervienen detección y procesamiento."
  ],
  "scaling": [
   "¿Por qué un animal pequeño pierde calor relativamente rápido en condiciones comparables?",
   "Tiene más superficie por unidad de volumen."
  ],
  "levers": [
   "¿Acercar una carga al codo reduce el momento que debe equilibrar el músculo?",
   "Sí, disminuye el brazo de la carga."
  ],
  "walking": [
   "¿El modelo de péndulo predice todos los detalles de la carrera?",
   "No; intervienen apoyo, elasticidad y control muscular."
  ],
  "eye": [
   "¿En qué se distingue una retina de una lente?",
   "La lente enfoca y la retina detecta la imagen."
  ]
 },
 "trig": {
  "soh-cah-toa": [
   "¿Puedes usar directamente cateto dividido por hipotenusa en cualquier triángulo oblicuo?",
   "No; primero construye un triángulo rectángulo apropiado."
  ],
  "special-angles": [
   "¿Cuánto vale el coseno de 60 grados?",
   "Un medio por la geometría del triángulo 30–60–90."
  ],
  "unit-circle": [
   "En el tercer cuadrante, ¿qué signo tiene el seno?",
   "Negativo porque la coordenada vertical es negativa."
  ],
  "radians": [
   "¿A cuántos radianes equivale media vuelta?",
   "Pi radianes."
  ],
  "sine-waves": [
   "¿Desplazar una senoide horizontalmente cambia su amplitud?",
   "No. Cambia la fase."
  ],
  "law-of-cosines": [
   "Si el ángulo comprendido es recto, ¿en qué se convierte la ley de cosenos?",
   "En Pitágoras porque el coseno de 90 grados es cero."
  ],
  "law-of-sines": [
   "¿Qué dato impide aplicar directamente una proporción de la ley de senos?",
   "Carecer de una pareja lado–ángulo opuesto conocida para fijar la escala."
  ],
  "area-sine": [
   "Si duplicas un lado manteniendo el otro y el ángulo comprendido, ¿cómo cambia el área?",
   "Se duplica."
  ],
  "heights": [
   "¿Basta un ángulo de elevación para conocer la altura de una torre?",
   "Falta una distancia o referencia de escala."
  ],
  "bearings": [
   "¿Qué rumbo invierte un trayecto al noreste de 45 grados?",
   "225 grados, media vuelta adicional."
  ]
 },
 "trigid": {
  "pythagorean": [
   "Si coseno es cero, ¿qué valores permite la identidad para seno?",
   "Uno o menos uno."
  ],
  "addition": [
   "¿Cómo hallas seno de 75 grados con ángulos conocidos?",
   "Aplica la fórmula de suma a 45 y 30."
  ],
  "double": [
   "¿El seno de 2x es siempre dos veces el seno de x?",
   "No; también multiplica por coseno de x."
  ],
  "tangent": [
   "¿Qué representa la tangente de la inclinación de una recta no vertical?",
   "Su pendiente."
  ],
  "combining": [
   "Sumas dos sinusoidales de igual frecuencia. ¿Puede resultar amplitud cero?",
   "Sí, con amplitudes iguales y oposición de fase."
  ],
  "products": [
   "¿Qué ocurre con la componente de diferencia al multiplicar dos cosenos de igual frecuencia?",
   "Su frecuencia es cero, así que aparece una componente constante."
  ],
  "proofs": [
   "¿Por qué comprobar cinco valores no demuestra una identidad?",
   "Podría fallar en otro punto del dominio."
  ],
  "equations": [
   "¿Qué cambia si solo te piden soluciones entre cero y una vuelta?",
   "Selecciona de las familias periódicas las que pertenecen al intervalo."
  ]
 },
 "polar": {
  "parametric": [
   "¿Qué representa el par de derivadas de las coordenadas respecto al tiempo?",
   "El vector velocidad."
  ],
  "lissajous": [
   "¿Cambiar la fase relativa puede cambiar una figura de Lissajous sin cambiar sus frecuencias?",
   "Sí, altera la relación entre las oscilaciones."
  ],
  "spirograph": [
   "¿Cuándo esperas que se cierre un trazado ideal de ruedas sin deslizamiento?",
   "Cuando los giros relativos vuelven conjuntamente a su fase inicial."
  ],
  "coords": [
   "¿Es única la representación polar con ángulos sin restricción?",
   "No. Añadir vueltas completas conserva el punto."
  ],
  "polargraphs": [
   "¿Qué curva describe radio constante positivo?",
   "Una circunferencia centrada en el origen."
  ],
  "roses": [
   "¿Dos ángulos distintos pueden dibujar el mismo pétalo?",
   "Sí, comprueba los puntos y el signo del radio antes de contarlos."
  ],
  "spirals": [
   "¿Cómo distinguir en un dibujo una espiral de paso radial fijo?",
   "Mide la separación en el mismo rayo tras vueltas sucesivas."
  ],
  "patterns": [
   "¿Un dibujo parecido basta para demostrar simetría polar?",
   "No; verifica que la transformación conserva los puntos de la ecuación."
  ]
 },
 "maps": {
  "eratosthenes": [
   "Si el arco medido representa 1/50 de vuelta, ¿cómo estimas la circunferencia?",
   "Multiplica la distancia del arco por 50."
  ],
  "latlon": [
   "¿Qué coordenada permanece fija al viajar por un meridiano?",
   "La longitud, salvo la ambigüedad en los polos."
  ],
  "greatcircles": [
   "¿Hay una única ruta mínima entre puntos antipodales?",
   "No. Muchos semicírculos máximos los conectan."
  ],
  "routes": [
   "¿Una ruta más corta puede verse curva en un mapamundi?",
   "Sí: la proyección no conserva todas las distancias ni geodésicas."
  ],
  "triangles": [
   "¿Puede superar 180 grados la suma angular esférica?",
   "Sí; el exceso depende del área sobre la esfera."
  ],
  "mercator": [
   "¿Qué línea representa un rumbo constante en Mercator?",
   "Una recta en la proyección."
  ],
  "projections": [
   "¿Qué proyección priorizas para comparar superficies de países?",
   "Una equivalente, que conserve áreas."
  ]
 },
 "navigation": {
  "latitude": [
   "¿Sirve usar sin más la Estrella Polar para estimar la latitud en el hemisferio sur?",
   "No se observa allí como referencia general sobre el horizonte."
  ],
  "longitude": [
   "Si tu mediodía llega dos horas antes que el del meridiano de referencia, ¿hacia dónde estás?",
   "Aproximadamente 30 grados al este."
  ],
  "reckoning": [
   "¿Qué error añade una corriente lateral a una estima basada solo en el rumbo propio?",
   "Desplaza la posición real respecto a la trayectoria calculada."
  ],
  "fixes": [
   "Dos líneas de posición casi paralelas, ¿dan un cruce preciso?",
   "No. Pequeños errores angulares desplazan mucho la intersección."
  ],
  "inertial": [
   "¿Una referencia externa periódica ayuda a un sistema inercial?",
   "Sí, corrige parte de la deriva acumulada."
  ],
  "gps": [
   "¿Un pequeño error temporal importa en una distancia GPS?",
   "Sí: se multiplica por la elevada rapidez de la señal."
  ],
  "twelfths": [
   "¿Puedes trasladar sin ajuste la predicción de un puerto a otro?",
   "No; la respuesta y fase de la marea dependen del lugar."
  ]
 },
 "probability": {
  "counting": [
   "¿Son equiprobables las sumas dos y siete al tirar dos dados justos?",
   "No; siete tiene seis parejas ordenadas y dos solo una."
  ],
  "large-numbers": [
   "¿Una proporción que se acerca a un medio exige que la diferencia absoluta entre caras y cruces disminuya?",
   "No; proporción y diferencia absoluta son distintas."
  ],
  "and-or-not": [
   "¿Cuándo puedes multiplicar directamente probabilidades marginales para la intersección?",
   "Cuando los sucesos son independientes."
  ],
  "trees": [
   "¿Qué representa sumar las probabilidades de hojas compatibles de un árbol?",
   "La probabilidad total del suceso formado por esas rutas excluyentes."
  ],
  "expected-value": [
   "Un juego paga 6 € con probabilidad media y cuesta 4 €. ¿Cuál es la ganancia esperada si la probabilidad es 1/2 y en otro caso paga cero?",
   "Menos un euro: tres esperados menos cuatro."
  ],
  "monty-hall": [
   "¿Importa si el presentador puede revelar el premio por accidente?",
   "Sí. Cambia el protocolo y con él la probabilidad condicional."
  ],
  "bayes": [
   "¿Qué denominador necesitas para la probabilidad de enfermedad dado un positivo?",
   "Todos los positivos, verdaderos y falsos."
  ],
  "birthday": [
   "¿Cómo calculas más fácilmente la probabilidad de alguna coincidencia de cumpleaños?",
   "Resta de uno la probabilidad de que todos sean diferentes bajo el modelo."
  ],
  "streaks": [
   "¿Una racha anterior cambia la probabilidad del siguiente lanzamiento justo independiente?",
   "No. No hay compensación obligatoria."
  ]
 },
 "geoprob": {
  "montecarlo": [
   "¿Por qué sesga la estimación de pi lanzar más puntos cerca del centro?",
   "La fracción de aciertos deja de representar la razón de áreas."
  ],
  "buffon": [
   "¿Basta lanzar agujas siempre paralelas a las líneas?",
   "No. Cambia la distribución angular requerida por el experimento."
  ],
  "stick": [
   "¿Es equivalente elegir dos cortes uniformes y romper después al azar uno de los fragmentos?",
   "No. Los mecanismos generan distribuciones distintas."
  ],
  "bertrand": [
   "¿Cómo resuelves una aparente contradicción entre dos probabilidades de Bertrand?",
   "Especifica qué se elige uniformemente en cada experimento."
  ],
  "meeting": [
   "Si nadie espera y las horas de llegada son continuas e independientes, ¿qué probabilidad tiene coincidir exactamente?",
   "Cero en ese modelo continuo."
  ],
  "waiting": [
   "Con autobuses exactamente cada diez minutos y llegada uniforme, ¿cuál es la espera media?",
   "Cinco minutos."
  ],
  "acute": [
   "Un triángulo tiene lados 3, 4 y 6. ¿Es agudo?",
   "No. El cuadrado de seis supera la suma de los otros cuadrados."
  ]
 },
 "decisions": {
  "ev": [
   "¿Dos juegos con misma esperanza tienen el mismo riesgo?",
   "No. Compara la dispersión y posibles pérdidas."
  ],
  "petersburg": [
   "¿Por qué una mesa con premio máximo cambia la paradoja de San Petersburgo?",
   "Elimina la cola ilimitada de pagos."
  ],
  "utility": [
   "¿Maximizar esperanza de dinero equivale siempre a maximizar utilidad esperada?",
   "Solo bajo condiciones como utilidad lineal."
  ],
  "kelly": [
   "¿Qué ocurre con una fracción de apuesta calculada a partir de probabilidades mal estimadas?",
   "Puede ser excesiva; el criterio depende del modelo."
  ],
  "stopping": [
   "¿Puedes usar sin cambios una regla de parada si puedes recuperar opciones descartadas?",
   "No. Cambia el conjunto de decisiones posibles."
  ],
  "information": [
   "¿Puede carecer de valor una señal informativa?",
   "Sí, si nunca cambia la decisión óptima ni su recompensa esperada."
  ],
  "bandits": [
   "¿Por qué cambia la conveniencia de explorar si solo queda una ronda?",
   "Ya no quedan rondas futuras que aprovechen lo aprendido."
  ]
 },
 "games": {
  "dilemma": [
   "¿Una estrategia dominante tiene que producir el mejor resultado conjunto?",
   "No. Maximiza el interés del jugador frente a cada acción rival."
  ],
  "nash": [
   "¿Puede haber varios equilibrios de Nash?",
   "Sí, si hay varios perfiles sin desviación unilateral beneficiosa."
  ],
  "mixed": [
   "¿En un equilibrio mixto todas las acciones posibles deben tener igual pago?",
   "Solo las usadas con probabilidad positiva deben ser óptimas."
  ],
  "repeated": [
   "¿Una última ronda conocida puede alterar la cooperación previa?",
   "Sí. Las expectativas futuras cambian por inducción hacia atrás bajo los supuestos del juego."
  ],
  "sequential": [
   "¿Es creíble una amenaza que perjudicaría a quien debe ejecutarla llegado el momento?",
   "No en un análisis de decisiones secuenciales racionales sin compromisos adicionales."
  ],
  "auctions": [
   "¿Por qué distinguir valor privado y valor común en subastas?",
   "Ganar aporta información distinta sobre lo que realmente vale el bien."
  ],
  "hawkdove": [
   "¿Qué compara una mezcla estable de estrategias en una población?",
   "Las ganancias esperadas bajo las frecuencias presentes y frente a variaciones."
  ]
 },
 "matching": {
  "stable": [
   "¿Un emparejamiento estable tiene que maximizar la suma de satisfacciones?",
   "No. Estabilidad y suma total son criterios diferentes."
  ],
  "galeshapley": [
   "¿Cambiar el lado que propone puede cambiar una solución estable?",
   "Sí. Puede favorecer al otro lado entre las soluciones estables."
  ],
  "vickrey": [
   "¿El mayor valorante siempre paga su valoración declarada en segundo precio?",
   "No. Paga la segunda oferta según las reglas habituales."
  ],
  "cake": [
   "¿Una división igual en masa garantiza que ambos valoren las porciones por igual?",
   "No; pueden preferir ingredientes diferentes."
  ],
  "rent": [
   "¿Qué significa ausencia de envidia con habitaciones y precios?",
   "Cada persona prefiere su combinación al menos tanto como las demás."
  ],
  "kidneys": [
   "¿Basta que A sea compatible con B para cerrar un intercambio entre dos parejas?",
   "También hace falta la compatibilidad en el sentido restante."
  ],
  "assignment": [
   "¿Cómo compruebas una asignación candidata antes de sumar costes?",
   "Cada persona y cada tarea deben aparecer el número permitido de veces."
  ]
 },
 "voting": {
  "methods": [
   "¿Puede cambiar el ganador con las mismas preferencias y otra regla electoral?",
   "Sí; las reglas agregan los órdenes de forma distinta."
  ],
  "paradoxes": [
   "¿Un ciclo colectivo implica que algún votante individual tenga preferencias cíclicas?",
   "No. Puede surgir al agregar órdenes transitivos."
  ],
  "irv": [
   "Si una papeleta no indica más preferencias disponibles, ¿qué sucede al transferirla?",
   "Depende de la regla; puede quedar agotada."
  ],
  "gerrymander": [
   "¿Un reparto parecido de población entre distritos garantiza resultados proporcionales?",
   "No. La distribución espacial del voto también importa."
  ],
  "apportionment": [
   "¿Por qué diferentes métodos dan asignaciones distintas con las mismas cuotas?",
   "Resuelven de modo diferente los restos y redondeos enteros."
  ],
  "power": [
   "¿Puede un votante pequeño ser decisivo?",
   "Sí, si su apoyo cruza el umbral en coaliciones relevantes."
  ],
  "jury": [
   "¿Qué falla si todos los jurados comparten exactamente el mismo error?",
   "Sus votos no aportan observaciones independientes."
  ]
 },
 "epidemics": {
  "r-number": [
   "¿Un promedio de dos implica que todas las personas originan dos casos?",
   "No. Es compatible con mucha variación individual."
  ],
  "threshold": [
   "¿Qué distingue el valor efectivo del valor inicial idealizado?",
   "El efectivo refleja condiciones actuales, incluida susceptibilidad."
  ],
  "sir": [
   "Si S disminuye, ¿tiene que aumentar I en igual cantidad durante todo el intervalo?",
   "No. Algunas personas también pasan de I a R."
  ],
  "flatten": [
   "¿Un pico menor garantiza menos casos acumulados?",
   "No. Compara el área bajo las curvas."
  ],
  "endemic": [
   "¿Endémico significa inofensivo?",
   "No. Describe persistencia, no gravedad."
  ],
  "chance": [
   "¿Dos brotes con igual media tendrán siempre igual evolución?",
   "No. Influyen azar y heterogeneidad."
  ],
  "base-rates": [
   "Para comparar hospitalización por estado vacunal, ¿basta contar hospitalizados?",
   "Faltan denominadores por grupo y considerar factores como edad."
  ]
 },
 "waves": {
  "shm": [
   "¿Dónde es máxima la fuerza restauradora de un muelle ideal oscilante?",
   "En los extremos, donde el desplazamiento tiene mayor magnitud."
  ],
  "pendulum": [
   "¿Duplicar la masa de una pesa cambia el periodo ideal del péndulo simple?",
   "No para igual longitud y pequeña amplitud."
  ],
  "traveling-waves": [
   "¿Qué pasa con la longitud de onda si se duplica la frecuencia a rapidez fija?",
   "Se reduce a la mitad."
  ],
  "interference": [
   "Dos crestas de amplitud tres coinciden en un medio lineal. ¿Qué desplazamiento instantáneo dan?",
   "Seis, sumando contribuciones."
  ],
  "standing-waves": [
   "¿Qué separación hay entre dos nodos consecutivos?",
   "Media longitud de onda."
  ],
  "doppler": [
   "¿Oyes efecto Doppler si fuente y observador mantienen iguales velocidades respecto al aire y distancia constante?",
   "No hay variación de frecuencia por ese movimiento común."
  ],
  "damping": [
   "¿Una oscilación amortiguada tiene necesariamente menos cruces por cero en cada ciclo?",
   "La amplitud decae; el número de cruces por ciclo no mide esa pérdida."
  ],
  "reflection": [
   "¿Un pulso reflejado en un extremo libre se invierte como en uno fijo?",
   "No en el modelo ideal de cuerda."
  ],
  "coupled": [
   "¿Pueden dos osciladores intercambiar energía sin perderla del conjunto?",
   "Sí, mediante el acoplamiento ideal."
  ]
 },
 "oceanwaves": {
  "orbits": [
   "¿Que avance energía de oleaje implica que la misma masa de agua recorra todo el océano?",
   "No. Distingue transporte de perturbación y de materia."
  ],
  "speed": [
   "¿Qué longitud de referencia distingue agua somera y profunda para una ola?",
   "La longitud de onda respecto a la profundidad."
  ],
  "shoaling": [
   "¿Por qué puede aumentar la altura de una ola al acercarse a una costa?",
   "Al cambiar la velocidad de grupo se redistribuye el flujo energético, antes de pérdidas importantes."
  ],
  "refraction": [
   "¿Qué ocurre si el frente llega perpendicular a una costa con profundidad uniforme lateralmente?",
   "Cambia rapidez, sin giro lateral por refracción."
  ],
  "swell": [
   "¿Velocidad de grupo y de las crestas coinciden siempre?",
   "No en medios dispersivos."
  ],
  "power": [
   "¿Basta la altura para calcular la potencia transportada?",
   "No. También importa la velocidad de transporte de energía."
  ],
  "seiches": [
   "¿Cambiar la profundidad de una cuenca modifica sus periodos de oscilación?",
   "Sí, modifica la rapidez de propagación."
  ]
 },
 "sound": {
  "pressure-waves": [
   "¿El sonido ordinario se propaga en vacío?",
   "No; necesita un medio que transmita la perturbación."
  ],
  "speed-of-sound": [
   "Un eco llega en 0,2 s a 340 m/s. ¿Qué distancia hay al obstáculo?",
   "34 m, la mitad del recorrido total."
  ],
  "decibels": [
   "¿Dos fuentes independientes de igual intensidad duplican el número de decibelios?",
   "No. Duplican intensidad, unos 3 dB más."
  ],
  "doppler": [
   "Una fuente se aleja. ¿Qué cambia en la frecuencia recibida?",
   "Disminuye frente a la emitida en el caso usual."
  ],
  "pipes": [
   "¿Un tubo abierto en ambos extremos comparte el fundamental de uno igual cerrado en un extremo?",
   "No; sus condiciones de contorno difieren."
  ],
  "harmony": [
   "Dos tonos de 440 y 442 Hz suenan juntos. ¿Qué pulsación esperas?",
   "Dos pulsaciones por segundo."
  ],
  "rooms": [
   "¿Qué distingue reverberación de un eco separado?",
   "Muchas reflexiones próximas se solapan y prolongan el sonido."
  ],
  "ears": [
   "¿Qué dos pistas ayudan a localizar un sonido lateral?",
   "Diferencias entre oídos de tiempo de llegada e intensidad."
  ]
 },
 "resonance": {
  "natural": [
   "¿Un impulso mayor cambia necesariamente la frecuencia natural de un oscilador lineal?",
   "No, cambia principalmente su amplitud."
  ],
  "driven": [
   "¿Qué efecto suele tener aumentar el amortiguamiento sobre el pico resonante?",
   "Lo reduce y ensancha."
  ],
  "bridges": [
   "¿Basta conocer la masa de un puente para predecir su frecuencia natural?",
   "No. También importan rigidez, apoyos y modos."
  ],
  "tuning": [
   "¿Cómo selecciona una radio una emisora entre varias?",
   "Ajusta la respuesta resonante a una banda de frecuencias."
  ],
  "tmd": [
   "¿Un amortiguador sintonizado funciona igual para cualquier frecuencia?",
   "No. Su eficacia depende de la sintonización y del amortiguamiento."
  ],
  "atoms": [
   "¿Duplicar la frecuencia de un fotón duplica su energía?",
   "Sí, pero solo habrá absorción resonante para transiciones apropiadas."
  ],
  "coupled": [
   "¿Cómo se reconocen dos modos normales en dos péndulos idénticos?",
   "Observa oscilación en fase y en oposición."
  ]
 },
 "earthquakes": {
  "waves": [
   "¿Una onda S es longitudinal como una P?",
   "No. En la S el desplazamiento es transversal."
  ],
  "locating": [
   "¿Por qué usar varias estaciones para localizar un epicentro?",
   "Sus distancias restringen conjuntamente las posiciones compatibles."
  ],
  "magnitude": [
   "¿Dos unidades más de magnitud local representan veinte veces la amplitud?",
   "Aproximadamente cien veces bajo la comparación corregida."
  ],
  "interior": [
   "¿Toda ausencia de señal en una estación prueba por sí sola una capa líquida?",
   "No. Contrasta muchas trayectorias y la sensibilidad instrumental."
  ],
  "rebound": [
   "¿La energía liberada en un terremoto proviene únicamente del movimiento instantáneo?",
   "Se acumuló deformación elástica antes de la ruptura."
  ],
  "buildings": [
   "¿Un edificio más alto tiene necesariamente mayor daño?",
   "No. Compara respuesta estructural y espectro del suelo."
  ],
  "recurrence": [
   "¿Un pronóstico probabilístico es una predicción exacta de fecha?",
   "No; asigna probabilidad a un intervalo y región."
  ]
 },
 "counting": {
  "multiply": [
   "Hay cuatro entrantes y tres platos, pero una combinación está prohibida. ¿Cuántos menús quedan?",
   "Once: doce combinaciones menos una."
  ],
  "permutations": [
   "¿Cuántas formas de ordenar tres objetos distintos?",
   "Seis, multiplicando 3 por 2 por 1."
  ],
  "combinations": [
   "¿Cuántas parejas distintas hay en seis personas?",
   "Quince: seis por cinco entre dos."
  ],
  "pascal": [
   "¿Por qué los extremos de cada fila de Pascal son uno?",
   "Solo hay una forma de elegir ninguno o todos."
  ],
  "stars-bars": [
   "¿Qué cambia si cada caja debe recibir al menos una ficha?",
   "Reserva una por caja antes de distribuir las restantes."
  ],
  "inclusion": [
   "¿Qué devuelve sumar dos cantidades sin restar la intersección?",
   "Cuenta dos veces los elementos comunes."
  ],
  "pigeonhole": [
   "¿Puedes señalar cuál será el cajón repetido sin más información?",
   "No. El principio garantiza existencia, no identidad."
  ]
 },
 "binary": {
  "counting": [
   "¿Cómo se escribe ocho en binario?",
   "1000, una unidad en la posición de dos al cubo."
  ],
  "bytes": [
   "¿Cuántos patrones añades al pasar de ocho a nueve bits?",
   "Duplicas el total de 256 a 512."
  ],
  "hex": [
   "¿Qué valor decimal tiene FF hexadecimal?",
   "15 por 16 más 15: 255."
  ],
  "information": [
   "¿Un suceso seguro aporta un bit al observarlo?",
   "No. No resuelve incertidumbre en ese modelo."
  ],
  "error-correction": [
   "¿Detectar un error basta para localizarlo?",
   "No siempre. Se necesita redundancia que distinga posiciones."
  ],
  "negative": [
   "¿Cuál es el rango de cuatro bits en complemento a dos?",
   "De −8 a 7."
  ],
  "compression": [
   "¿Por qué una compresión sin pérdida puede alargar algunos mensajes?",
   "Los códigos distinguen todos los originales; ahorrar en unos puede costar en otros."
  ]
 },
 "digital": {
  "gates": [
   "Con OR inclusivo, ¿qué ocurre si ambas entradas son uno?",
   "La salida también es uno."
  ],
  "nand": [
   "¿Cómo formarías AND usando NAND y negación?",
   "Niega la salida de una NAND."
  ],
  "adders": [
   "¿Qué diferencia un sumador completo de un medio sumador?",
   "También incorpora el acarreo entrante."
  ],
  "memory": [
   "¿Un circuito combinacional recuerda la entrada anterior?",
   "No bajo el modelo ideal; requiere estado."
  ],
  "design": [
   "¿Por qué probar solo entradas aleatorias puede omitir un fallo lógico?",
   "Una combinación rara puede no aparecer."
  ],
  "select": [
   "¿Cuántos bits de selección distinguen cuatro entradas?",
   "Dos."
  ],
  "seven-segment": [
   "¿Qué ocurre si un segmento está siempre apagado?",
   "Fallan los dígitos que lo necesitan aunque otros parezcan correctos."
  ]
 },
 "algorithms": {
  "searching": [
   "¿Funciona la búsqueda binaria ordinaria sobre una lista desordenada?",
   "No: la comparación central no descarta limpiamente media lista."
  ],
  "sorting": [
   "¿Qué significa ordenación estable?",
   "Conserva el orden relativo de elementos con claves iguales."
  ],
  "big-o": [
   "¿Un coste O(n) es siempre más rápido en cualquier entrada pequeña que O(n²)?",
   "No; constantes y tamaño importan."
  ],
  "hard-problems": [
   "¿Un método lento en el peor caso tiene que ser lento en todas las entradas?",
   "No. Distingue peor caso y caso particular."
  ],
  "paths": [
   "¿Cuándo basta búsqueda en anchura para minimizar número de pasos?",
   "En grafos con aristas de igual coste."
  ],
  "dp": [
   "¿Qué necesitas además de almacenar subresultados?",
   "Una recurrencia correcta y casos base."
  ],
  "hashing": [
   "¿Por qué comprobar la clave tras encontrar su cubeta?",
   "Varias claves pueden compartir posición."
  ]
 },
 "crypto": {
  "frequency": [
   "¿Iguales frecuencias bastan para identificar con certeza un texto?",
   "No; distintas secuencias comparten recuentos."
  ],
  "vigenere": [
   "¿Cómo cambia el esquema conceptual al usar siempre el mismo desplazamiento?",
   "Se reduce a una sustitución fija por desplazamiento."
  ],
  "otp": [
   "¿Una clave muy larga pero predecible satisface el supuesto ideal?",
   "No: hace falta aleatoriedad independiente."
  ],
  "diffiehellman": [
   "¿Acordar un secreto prueba automáticamente la identidad del interlocutor?",
   "No. Autenticación y acuerdo de clave son propiedades distintas."
  ],
  "hashes": [
   "¿Un resumen permite recuperar de manera única cualquier mensaje?",
   "No. Un espacio de resúmenes finito admite colisiones."
  ],
  "rsa": [
   "¿Publicar una clave pública equivale a revelar el secreto privado?",
   "No bajo los supuestos de seguridad del sistema."
  ],
  "signatures": [
   "¿Qué se verifica además de la firma para atribuir un documento a alguien?",
   "La vinculación fiable entre esa persona y la clave pública."
  ]
 },
 "nim": {
  "positions": [
   "Una posición tiene una jugada a una posición perdedora. ¿Cómo se clasifica?",
   "Ganadora para quien mueve con juego óptimo."
  ],
  "nim": [
   "¿Dos montones de tamaños uno y dos están equilibrados por simetría?",
   "No. Reduce el mayor a uno y deja montones iguales."
  ],
  "stealing": [
   "¿La simetría del tablero por sí sola demuestra que gana el primero?",
   "No; hay que justificar cómo aprovecharla legalmente."
  ],
  "grundy": [
   "¿Cuál es el mex de cero, uno y tres?",
   "Dos, el menor entero ausente."
  ],
  "minimax": [
   "¿Qué valor asignas a un nodo del rival en minimax?",
   "El peor valor para el jugador que maximiza entre las respuestas disponibles."
  ],
  "wythoff": [
   "¿Es válida una retirada diagonal con cantidades distintas en los dos montones?",
   "No en la jugada conjunta de Wythoff."
  ],
  "fibonacci-nim": [
   "¿Por qué registrar solo las fichas restantes puede unir estados diferentes?",
   "El límite de la siguiente jugada depende de la anterior."
  ]
 },
 "automata": {
  "elementary": [
   "¿La misma fila inicial y regla determinista producen dos futuros distintos?",
   "No si coinciden también bordes y actualización."
  ],
  "rule30": [
   "¿Cuántos patrones de vecindad hay para tres celdas binarias?",
   "Ocho, suficientes para especificar una regla elemental."
  ],
  "life": [
   "¿Cuándo nace una célula muerta en la regla clásica?",
   "Con exactamente tres vecinos vivos."
  ],
  "traffic": [
   "¿Qué efecto tiene comparar actualización simultánea y secuencial?",
   "Los huecos disponibles en el mismo paso pueden diferir."
  ],
  "ant": [
   "¿Basta la posición de la hormiga para describir su estado?",
   "No; incluye orientación y tablero."
  ],
  "sandpile": [
   "¿Una distribución de tamaños de avalanchas determina la próxima avalancha?",
   "No. Describe frecuencias, no el siguiente caso."
  ],
  "schelling": [
   "¿Observar un patrón agregado identifica de manera única las preferencias individuales?",
   "No. Modelos diferentes pueden generar patrones parecidos."
  ]
 },
 "electrostatics": {
  "charge": [
   "Un sistema aislado empieza neutro y una pieza termina con carga +q. ¿Qué carga neta tiene el resto?",
   "−q por conservación."
  ],
  "coulomb": [
   "Si ambas cargas se duplican y la distancia también, ¿qué pasa con la fuerza?",
   "El producto y el cuadrado de distancia aumentan ambos por cuatro; no cambia."
  ],
  "fields": [
   "¿Una carga negativa acelera a favor del campo eléctrico?",
   "La fuerza eléctrica apunta en sentido opuesto al campo."
  ],
  "voltage": [
   "¿Dos lugares con igual campo tienen necesariamente igual potencial?",
   "No. Campo y potencial son magnitudes diferentes."
  ],
  "superposition": [
   "¿Cómo sumas potenciales de varias cargas?",
   "Escalarmente con sus signos, a diferencia de los campos vectoriales."
  ],
  "millikan": [
   "¿Una única medición de carga permite asegurar cuál es la unidad elemental?",
   "No. Busca un patrón de múltiplos y su incertidumbre."
  ],
  "points": [
   "¿Un conductor en equilibrio electrostático tiene campo tangencial en su superficie?",
   "No; de haberlo movería las cargas libres."
  ]
 },
 "electricity": {
  "current": [
   "¿Una corriente constante implica que cada carga individual se mueve a la velocidad de propagación de la señal?",
   "No. Deriva y propagación son distintas."
  ],
  "ohms-law": [
   "¿Qué resistencia da 9 V con 3 A en el modelo óhmico?",
   "Tres ohmios."
  ],
  "series": [
   "Tres resistencias iguales en serie reparten 12 V. ¿Cuánto cae en cada una?",
   "Cuatro voltios."
  ],
  "parallel": [
   "¿Añadir una rama resistiva en paralelo aumenta la resistencia equivalente?",
   "La reduce para resistencias positivas."
  ],
  "electric-power": [
   "¿Cuánta energía entrega 24 W durante diez segundos?",
   "240 J."
  ],
  "battery": [
   "¿Qué diferencia hay entre tensión en circuito abierto y bajo carga?",
   "Bajo carga puede haber caída interna."
  ],
  "kirchhoff": [
   "¿Qué balance impones al recorrer una malla ideal en régimen estacionario?",
   "La suma algebraica de diferencias de potencial es cero."
  ]
 },
 "rc": {
  "charging": [
   "¿Un condensador ideal inicialmente descargado puede saltar a otra tensión con corriente finita instantánea?",
   "No. Cambiar carga requiere tiempo."
  ],
  "discharging": [
   "¿Qué fracción queda tras dos constantes de tiempo de descarga ideal?",
   "e elevado a menos dos, aproximadamente 14 %."
  ],
  "filters": [
   "¿Por qué especificar dónde mides la salida de un filtro RC?",
   "Cambiar de componente cambia la respuesta observada."
  ],
  "uses": [
   "¿Un condensador ofrece reserva ilimitada ante una caída de alimentación?",
   "No. Su carga y energía disponibles son finitas."
  ],
  "energy": [
   "¿Qué ocurre con la energía al duplicar C a tensión fija?",
   "Se duplica."
  ],
  "build": [
   "Acercas dos placas paralelas manteniendo área y dieléctrico. ¿Qué cambia?",
   "Aumenta la capacitancia al disminuir la separación."
  ],
  "timer": [
   "¿Qué dato falta para inferir la duración desde R y C solos en un comparador?",
   "El umbral y las condiciones inicial y final de carga."
  ]
 },
 "control": {
  "loops": [
   "¿Un temporizador que riega siempre cinco minutos usa realimentación de humedad?",
   "No, salvo que mida el resultado y ajuste."
  ],
  "onoff": [
   "¿Qué ocurre si el ruido supera una banda de histéresis muy estrecha?",
   "Puede reaparecer conmutación frecuente."
  ],
  "proportional": [
   "¿Un controlador proporcional siempre elimina el error estacionario?",
   "No; algunos sistemas requieren error sostenido para aportar la corrección necesaria."
  ],
  "gain": [
   "¿Qué observarías para detectar un ajuste excesivamente agresivo?",
   "Oscilación, sobreimpulso o crecimiento de las desviaciones."
  ],
  "integral": [
   "¿Por qué preocupa acumular integral con el actuador saturado?",
   "Puede retrasar la recuperación al abandonar la saturación."
  ],
  "derivative": [
   "¿Por qué el ruido de medida afecta especialmente a la acción derivativa?",
   "Las variaciones rápidas producen grandes estimaciones de pendiente."
  ],
  "balance": [
   "¿Una corrección adecuada ahora puede ser perjudicial si llega tarde?",
   "Sí, el sistema puede haber cruzado ya el equilibrio."
  ],
  "nature": [
   "¿Qué distinguiría realimentación positiva en un ejemplo natural?",
   "La respuesta amplifica la desviación inicial."
  ]
 },
 "statistics": {
  "averages": [
   "Añades el mismo número a todos los datos. ¿Qué ocurre con media y mediana?",
   "Ambas aumentan en esa cantidad."
  ],
  "spread": [
   "¿Sumar cinco a cada dato cambia la desviación estándar?",
   "No: las distancias al centro son iguales."
  ],
  "normal": [
   "¿Qué papel juega la desviación estándar en una familia normal?",
   "Controla la anchura, mientras la media fija el centro."
  ],
  "sampling": [
   "¿Duplicar una muestra independiente reduce a la mitad el error estándar?",
   "No; suele dividirlo por la raíz de dos."
  ],
  "correlation": [
   "¿Una recta con pendiente pronunciada garantiza correlación cercana a uno?",
   "No. La dispersión y las escalas también importan."
  ],
  "simpson": [
   "¿Qué comparación elegir al aparecer la paradoja de Simpson?",
   "Examina el contexto y la variable de agrupación antes de interpretar causalmente."
  ],
  "zscores": [
   "Una puntuación z negativa, ¿significa nota imposible?",
   "No. Indica un valor inferior a la media."
  ],
  "bias": [
   "¿Una muestra aleatoria pequeña carece de error?",
   "No. Reduce sesgo de selección, pero conserva variabilidad."
  ]
 },
 "powerlaws": {
  "benford": [
   "¿Esperas Benford en una lista de teléfonos asignados por prefijo?",
   "No como regla: la asignación condiciona las cifras."
  ],
  "zipf": [
   "Si la frecuencia es inversa al rango, ¿qué fracción de la primera tiene el cuarto?",
   "Aproximadamente un cuarto."
  ],
  "loglog": [
   "¿Una recta en gráfico semilogarítmico indica lo mismo que en log-log?",
   "No. La primera puede corresponder a una exponencial."
  ],
  "tails": [
   "¿Por qué la máxima observación puede crecer mucho al ampliar una muestra de cola pesada?",
   "Aumentan oportunidades de observar extremos."
  ],
  "averages": [
   "¿Cuándo informar también la mediana?",
   "Cuando asimetría y extremos hacen que la media describa mal el caso típico."
  ],
  "richer": [
   "¿Una red con nodos populares demuestra un único mecanismo de crecimiento?",
   "No; diferentes procesos pueden producir distribuciones parecidas."
  ],
  "omori": [
   "¿Menor tasa media de réplicas impide una réplica grande tardía?",
   "No. La ley de tasa no excluye ese suceso."
  ]
 },
 "vectors": {
  "arrows": [
   "¿Dos vectores de igual módulo son necesariamente iguales?",
   "No: compara dirección y sentido."
  ],
  "adding": [
   "¿Cuál es la suma de un vector y su opuesto?",
   "El vector cero."
  ],
  "dot-product": [
   "¿Qué signo tiene el producto escalar para un ángulo obtuso?",
   "Negativo."
  ],
  "matrices": [
   "¿Qué representa la primera columna de una matriz cartesiana?",
   "La imagen del primer vector básico."
  ],
  "cross": [
   "¿Qué cambia al invertir el orden en un producto vectorial?",
   "El signo del vector resultante."
  ],
  "lines": [
   "¿Qué caracteriza el segmento más corto desde un punto a una recta?",
   "Es perpendicular a la recta."
  ],
  "combinations": [
   "¿Qué hace falta para generar el espacio tridimensional?",
   "Al menos tres direcciones linealmente independientes."
  ]
 },
 "graphics": {
  "pixels": [
   "¿Duplicar píxeles por lado duplica su número total?",
   "Lo cuadruplica en igual superficie."
  ],
  "colour": [
   "¿Sumar rojo, verde y azul máximos en una pantalla ideal produce negro?",
   "Produce blanco."
  ],
  "lerp": [
   "¿Qué significa un parámetro de interpolación mayor que uno?",
   "Extrapolas más allá del segundo extremo."
  ],
  "bezier": [
   "¿Qué cambia al desplazar un control interior de Bézier?",
   "La forma y tangentes relacionadas, sin mover necesariamente los extremos."
  ],
  "splines": [
   "¿Continuidad de tangente exige siempre igual rapidez de parametrización?",
   "No para suavidad geométrica; distingue dirección y derivada completa."
  ],
  "transforms": [
   "¿Puede representarse una traslación no nula mediante una matriz lineal bidimensional ordinaria?",
   "No fija el origen; usa una transformación afín u homogénea."
  ],
  "projection": [
   "¿Dos puntos de un mismo rayo visual pueden proyectarse en igual píxel?",
   "Sí; se pierde información de profundidad."
  ],
  "shading": [
   "¿Una superficie perpendicular a la luz recibe igual irradiancia que una rasante?",
   "No en el modelo difuso: importa la proyección."
  ]
 },
 "circular": {
  "uniform": [
   "¿Hacia dónde apunta la velocidad instantánea en un círculo?",
   "Tangente a la trayectoria."
  ],
  "periods": [
   "¿Cuántos radianes recorre una vuelta?",
   "Dos pi."
  ],
  "curves": [
   "Si se duplica la rapidez a igual radio, ¿cuánto aumenta la aceleración centrípeta?",
   "Cuatro veces."
  ],
  "loops": [
   "¿Aceleración hacia el centro implica que todas las fuerzas individuales apunten allí?",
   "No. Importa su resultante."
  ],
  "artificial-gravity": [
   "¿Dos personas a distintos radios de una estación rígida sienten igual aceleración centrípeta?",
   "No a igual velocidad angular; crece con el radio."
  ],
  "centrifuge": [
   "¿Qué ocurre al duplicar la velocidad angular a radio fijo?",
   "La aceleración centrípeta se cuadruplica."
  ],
  "conical": [
   "¿Qué sucede con la componente vertical de la aceleración en un péndulo cónico de altura constante?",
   "Es cero."
  ]
 },
 "gravity": {
  "newton-gravity": [
   "¿Todas las órbitas se explican con una fuerza constante como cerca de la superficie?",
   "No. A gran escala cambia con el radio."
  ],
  "other-worlds": [
   "Igual gravedad superficial en dos mundos, ¿implica igual masa?",
   "No; compara masa dividida entre radio al cuadrado."
  ],
  "cannonball": [
   "¿Un astronauta en caída libre está fuera del campo gravitatorio?",
   "No. Su falta de apoyo produce ingravidez aparente."
  ],
  "kepler": [
   "¿La velocidad orbital en una elipse es constante?",
   "No; aumenta cerca del periastro."
  ],
  "escape": [
   "¿Qué ocurre con la rapidez de escape al partir de más lejos para la misma masa central?",
   "Disminuye."
  ],
  "satellites": [
   "¿Conviene confundir altura sobre la superficie y radio orbital?",
   "No; suma el radio del planeta a la altura."
  ],
  "weighing": [
   "¿Qué dato orbital adicional necesitas junto con el periodo para estimar la masa central?",
   "El tamaño de la órbita."
  ]
 },
 "tides": {
  "tidalforce": [
   "¿Un campo intenso pero perfectamente uniforme produciría estiramiento de marea?",
   "No; hace falta variación espacial."
  ],
  "springneap": [
   "¿Qué configuración corresponde aproximadamente a mareas muertas?",
   "Sol y Luna en direcciones cercanas al ángulo recto vistas desde la Tierra."
  ],
  "locking": [
   "¿Un observador lunar vería salir el Sol aun con rotación síncrona respecto a la Tierra?",
   "Sí, la sincronía es con la Tierra."
  ],
  "coriolis": [
   "¿Actúa Coriolis sobre algo inmóvil en el marco giratorio?",
   "Su término de Coriolis es cero si la velocidad relativa es cero."
  ],
  "foucault": [
   "¿La precesión aparente de Foucault es igual en polo y ecuador?",
   "No. Depende de la latitud."
  ],
  "bays": [
   "¿La bahía más estrecha tiene siempre la mayor marea?",
   "No basta anchura; importan geometría y resonancia."
  ],
  "predicting": [
   "¿Un viento fuerte puede alterar el nivel respecto a una tabla astronómica?",
   "Sí, por efectos meteorológicos locales."
  ]
 },
 "planets": {
  "round": [
   "¿Un cuerpo redondeado tiene que ser esfera perfecta?",
   "No. Rotación y distribución de masa pueden deformarlo."
  ],
  "roche": [
   "¿Un límite de Roche es igual para todo satélite alrededor del mismo planeta?",
   "No; influyen densidad y cohesión."
  ],
  "resonance": [
   "¿Qué permite que pequeñas perturbaciones gravitatorias se acumulen en resonancia?",
   "Se repiten con fases relacionadas."
  ],
  "impacts": [
   "¿Dos cráteres iguales implican impactos idénticos?",
   "No; distintos parámetros pueden dar tamaños similares."
  ],
  "atmospheres": [
   "¿Cuál retiene mejor un gas dado a igual temperatura: un mundo con mayor o menor rapidez de escape?",
   "En general el de mayor rapidez de escape."
  ],
  "lagrange": [
   "¿Todos los puntos de Lagrange son estables?",
   "No; estabilidad y existencia son cuestiones distintas."
  ],
  "hill": [
   "¿Qué tiende a hacer una estrella cercana con la región de Hill de un planeta?",
   "Limita más la zona dominada por el planeta."
  ]
 },
 "momentum": {
  "impulse": [
   "¿Qué representa el área bajo fuerza frente a tiempo?",
   "El impulso con su signo."
  ],
  "conservation-momentum": [
   "¿Cantidad de movimiento total cero exige que cada objeto esté quieto?",
   "No: pueden compensarse cantidades opuestas."
  ],
  "sticky": [
   "Dos masas iguales se pegan y una estaba quieta. ¿Cuál es la velocidad final?",
   "La mitad de la velocidad inicial de la que se movía, sin impulso externo."
  ],
  "bouncy": [
   "¿Todo choque que conserva cantidad de movimiento es elástico?",
   "No. Debe conservar también energía cinética."
  ],
  "glancing": [
   "¿Qué haces si dos carros salen en ángulos distintos?",
   "Proyecta sus momentos sobre ejes comunes antes de sumar."
  ],
  "com": [
   "¿Dónde queda el centro de masas si una masa es mucho mayor que la otra?",
   "Más cerca de la pesada."
  ],
  "stacked": [
   "¿Basta altura inicial para predecir un rebote real de bolas apiladas?",
   "No. También importan masas, restitución y geometría."
  ]
 },
 "rockets": {
  "thrust": [
   "¿Puede estar encendido un propulsor y aun así disminuir la rapidez respecto a un planeta?",
   "Sí. La orientación del empuje y otras fuerzas importan."
  ],
  "rocket-equation": [
   "¿Masa final significa solo carga útil en la ecuación ideal?",
   "Incluye toda masa que sigue a bordo al final del intervalo."
  ],
  "staging": [
   "¿Desprender una etapa vacía aporta instantáneamente toda la ventaja de velocidad sin aceleración posterior?",
   "No. Reduce la masa que habrá que acelerar."
  ],
  "orbital": [
   "¿Una órbita circular de mayor radio tiene necesariamente mayor rapidez?",
   "No, su rapidez circular es menor para la misma masa central."
  ],
  "gravity-assist": [
   "¿La energía de una sonda aumenta gratuitamente en cualquier marco al sobrevolar un planeta?",
   "No. Distingue marcos y el intercambio con el planeta."
  ],
  "engines": [
   "¿Una comparación de motores por un único número decide toda misión?",
   "No; importan empuje, masa, duración y requisitos de la misión."
  ],
  "reentry": [
   "¿Toda la energía orbital perdida se almacena como calor en la cápsula?",
   "No. Mucha se transfiere al aire circundante."
  ]
 },
 "series": {
  "arithmetic": [
   "Una sucesión empieza en siete y baja tres por paso. ¿Qué vale el cuarto término?",
   "−2 tras tres descensos."
  ],
  "geometric": [
   "¿Converge la serie geométrica de razón dos y primer término uno?",
   "No, sus términos ni siquiera tienden a cero."
  ],
  "zeno": [
   "¿Una suma de distancias convergente determina automáticamente el tiempo?",
   "No. Necesitas la velocidad a lo largo del trayecto."
  ],
  "harmonic": [
   "¿Qué condición necesaria comparten todas las series convergentes?",
   "Sus términos tienden a cero."
  ],
  "fibonacci": [
   "¿Los cocientes de términos consecutivos de Fibonacci son siempre exactamente áureos?",
   "No; se aproximan al crecer el índice."
  ],
  "number-e": [
   "¿Qué significa fraccionar el interés en n periodos a una tasa anual nominal fija?",
   "Cada periodo usa una fracción de la tasa y se capitaliza n veces."
  ],
  "loans": [
   "¿Qué ocurre si la cuota no cubre los intereses del mes?",
   "El saldo puede crecer según el contrato."
  ],
  "pi": [
   "¿Una serie que converge a pi tiene que converger deprisa?",
   "No. El ritmo importa para la precisión alcanzada."
  ]
 },
 "recursion": {
  "hanoi": [
   "¿Cuántos movimientos mínimos hacen falta para dos discos de Hanói?",
   "Tres: pequeño, grande, pequeño."
  ],
  "recurrences": [
   "¿Qué diferencia una recurrencia de una fórmula explícita?",
   "Usa valores anteriores para obtener el siguiente."
  ],
  "binet": [
   "¿Conviene redondear prematuramente en una fórmula cerrada de Fibonacci?",
   "No. Puedes perder el entero correcto."
  ],
  "collatz": [
   "¿Qué regla se aplica a un entero par en Collatz?",
   "Dividirlo entre dos."
  ],
  "steady": [
   "¿Qué observación sugiere un punto fijo repulsivo?",
   "Las iteraciones cercanas se alejan de él."
  ],
  "counting": [
   "¿Por qué no puedes sumar dos recuentos de casos solapados sin ajuste?",
   "Contarías algunas posibilidades dos veces."
  ],
  "dragon": [
   "¿Añadir una iteración cambia solo el tamaño de la curva dragón?",
   "También añade estructura a menor escala."
  ]
 },
 "light": {
  "reflection": [
   "Gira un espejo plano cinco grados manteniendo fijo el rayo incidente. ¿Cuánto gira el reflejado en el mismo plano?",
   "Diez grados, porque también gira la normal."
  ],
  "refraction": [
   "Un rayo entra perpendicularmente en vidrio. ¿Cambia dirección aunque cambie rapidez?",
   "No se desvía en incidencia normal."
  ],
  "tir": [
   "¿Qué ocurre en el ángulo crítico ideal?",
   "El rayo refractado sale paralelo a la interfaz."
  ],
  "lenses": [
   "¿Una lente convergente siempre da imagen real?",
   "No. Un objeto dentro del foco puede dar imagen virtual."
  ],
  "color": [
   "¿Por qué un objeto blanco cambia de aspecto bajo luz coloreada?",
   "Refleja las componentes que recibe; la iluminación limita el espectro."
  ],
  "mirrors": [
   "Un espejo cóncavo recibe rayos paralelos cercanos al eje. ¿Qué ocurre?",
   "Convergen aproximadamente en su foco."
  ],
  "polarisation": [
   "¿Qué ángulo entre polarizadores ideales permite máxima transmisión de luz ya alineada con el primero?",
   "Ejes paralelos."
  ]
 },
 "waveoptics": {
  "young": [
   "Aumentas la separación de rendijas manteniendo pantalla y longitud de onda. ¿Cómo cambia la separación de franjas?",
   "Disminuye en la aproximación de ángulo pequeño."
  ],
  "grating": [
   "¿Puede existir cualquier orden de difracción para una red y longitud de onda fijas?",
   "No. El seno del ángulo no puede superar uno en magnitud."
  ],
  "films": [
   "¿Basta el camino geométrico para decidir una franja brillante en una película?",
   "Incluye índices y posibles cambios de fase en las reflexiones."
  ],
  "interferometers": [
   "Desplazas un espejo de Michelson cierta distancia. ¿Cuánto cambia la ida y vuelta geométrica?",
   "El doble del desplazamiento a lo largo del haz."
  ],
  "singleslit": [
   "¿La rendija más estrecha permite medir simultáneamente posición transversal más precisa y menor dispersión angular?",
   "No. La difracción suele ensancharse."
  ],
  "xray": [
   "¿Qué sucede con el ángulo de Bragg si varía la separación entre planos?",
   "Debe cambiar para conservar la condición a longitud de onda y orden fijos."
  ],
  "newton-rings": [
   "¿Por qué cambia el espaciado radial de los anillos?",
   "El espesor no crece linealmente con el radio."
  ]
 },
 "skyoptics": {
  "rainbow": [
   "¿Dos observadores separados reciben su arcoíris exactamente de las mismas gotas?",
   "En general no; cambia la dirección geométrica respecto a cada observador."
  ],
  "double": [
   "¿El arco secundario es normalmente más intenso que el primario?",
   "Suele ser más débil por la reflexión adicional."
  ],
  "halos": [
   "¿Un halo de hielo exige gotas líquidas esféricas como un arcoíris?",
   "No; intervienen cristales con geometría distinta."
  ],
  "mirages": [
   "¿Un espejismo exige una superficie auténticamente reflectante?",
   "No. La refracción en aire estratificado puede formar la imagen."
  ],
  "bluesky": [
   "¿Por qué suele enrojecer la luz directa del Sol al atardecer?",
   "Recorre más atmósfera y pierde más luz corta del haz directo."
  ],
  "coronas": [
   "Con gotas más pequeñas, ¿la corona de difracción tiende a ser mayor o menor?",
   "Mayor en extensión angular para igual longitud de onda."
  ],
  "polarised-sky": [
   "¿El cielo tiene siempre la misma polarización en todas direcciones?",
   "No. Cambia con la geometría de dispersión."
  ]
 },
 "telescopes": {
  "angular": [
   "A igual tamaño físico, duplicas la distancia de un objeto pequeño. ¿Cómo cambia su ángulo aparente?",
   "Aproximadamente se reduce a la mitad."
  ],
  "telescope": [
   "Duplicas el diámetro del objetivo. ¿Cuánta luz recoge idealmente?",
   "Cuatro veces, porque el área aumenta por cuatro."
  ],
  "resolution": [
   "¿Qué mejora la resolución de una abertura fija: ondas más largas o más cortas?",
   "Más cortas reducen el ángulo de difracción."
  ],
  "microscopes": [
   "¿Aumentar solo el ocular crea detalle que el objetivo no resolvió?",
   "No. Amplía la imagen existente."
  ],
  "interferometry": [
   "¿Una base interferométrica larga implica la misma área colectora que un espejo lleno de ese diámetro?",
   "No. Resolución y captación de luz son distintas."
  ],
  "seeing": [
   "¿Por qué la óptica adaptativa necesita una referencia de frente de onda?",
   "Para estimar y corregir distorsiones atmosféricas."
  ],
  "cameras": [
   "¿Una exposición más larga siempre da una foto más nítida?",
   "No. Puede aumentar el desenfoque por movimiento."
  ]
 },
 "fluids": {
  "pressure": [
   "¿La presión en un líquido en reposo solo actúa hacia abajo?",
   "No. Localmente actúa normalmente a las superficies en todas las direcciones."
  ],
  "depth": [
   "¿Un buzo a igual profundidad tiene igual presión absoluta en líquidos de distinta densidad?",
   "No en general: el incremento depende de la densidad."
  ],
  "archimedes": [
   "Un bloque flota y añades una pequeña carga. ¿Qué cambia antes de hundirse?",
   "Desplaza más líquido para equilibrar el peso adicional."
  ],
  "bernoulli": [
   "¿Puede aplicarse Bernoulli sin cambios a un tubo con pérdidas grandes?",
   "No. Debes incluir disipación y otros aportes."
  ],
  "hydraulics": [
   "¿Qué volumen sale de un pistón ideal si el otro desplaza 5 cm³ de fluido incompresible?",
   "El mismo volumen salvo fugas o almacenamiento."
  ],
  "torricelli": [
   "¿Torricelli exige conocer el ancho del depósito para la rapidez instantánea ideal de un pequeño orificio?",
   "Principalmente la altura disponible; el ancho importa al evolucionar el nivel."
  ],
  "siphons": [
   "¿Basta que el tubo suba y baje para que un sifón funcione?",
   "No. Se requiere continuidad del líquido y diferencia de nivel adecuada."
  ]
 },
 "flight": {
  "drag": [
   "¿La resistencia aerodinámica siempre apunta contra la velocidad respecto al suelo?",
   "Contra el movimiento relativo al aire."
  ],
  "terminal": [
   "Un objeto cae más lento que su rapidez terminal. ¿La fuerza neta tiene que ser ya cero?",
   "No, puede seguir acelerando."
  ],
  "lift": [
   "¿El aire que pasa por encima de un ala debe reunirse simultáneamente con el que pasó por debajo?",
   "No existe esa regla de igual tiempo."
  ],
  "gliding": [
   "Un planeador pierde 100 m con relación 15:1 en aire quieto. ¿Cuánto avanza?",
   "Aproximadamente 1500 m."
  ],
  "flaps": [
   "¿Más sustentación con flaps significa siempre menos resistencia?",
   "No, suele aumentar la resistencia."
  ],
  "hover": [
   "¿Un helicóptero inmóvil respecto al suelo deja de transferir energía al aire?",
   "No. Mantiene un flujo de aire descendente."
  ],
  "propulsion": [
   "¿Qué fluido utiliza una hélice de avión para generar empuje?",
   "El aire circundante."
  ]
 },
 "viscous": {
  "viscosity": [
   "¿Un fluido más viscoso necesita mayor gradiente de presión para el mismo caudal en un tubo laminar?",
   "Sí, en condiciones comparables."
  ],
  "pipes": [
   "Reducir el radio de un tubo a la mitad, ¿reduce el caudal solo a la mitad?",
   "En Poiseuille cae a una dieciseisava parte."
  ],
  "reynolds": [
   "¿Un mismo fluido tiene un único Reynolds?",
   "No; depende también del tamaño y velocidad característicos."
  ],
  "lowre": [
   "¿Una secuencia no recíproca puede cambiar el resultado a bajo Reynolds?",
   "Sí, rompe la simetría temporal de una simple ida y vuelta."
  ],
  "stokes": [
   "¿En qué régimen se espera arrastre de Stokes proporcional a la rapidez?",
   "Esfera con flujo lento y Reynolds pequeño."
  ],
  "strange": [
   "¿Puede disminuir la viscosidad aparente al agitar más deprisa?",
   "Sí en un fluido pseudoplástico."
  ],
  "lubrication": [
   "¿Una película muy fina implica necesariamente contacto sólido directo?",
   "No; puede separar superficies si es continua y soporta la carga."
  ]
 },
 "thermo": {
  "temperature": [
   "¿Duplicar °C duplica la temperatura absoluta?",
   "No; convierte a kelvin antes de comparar razones."
  ],
  "heat": [
   "Dos masas iguales reciben igual calor. ¿Sube igual su temperatura?",
   "Depende del calor específico y de posibles cambios de fase."
  ],
  "gas-law": [
   "Un gas ideal duplica volumen a temperatura y cantidad constantes. ¿Qué pasa con la presión?",
   "Se reduce a la mitad."
  ],
  "phases": [
   "¿Sigue aumentando la temperatura después de completarse la fusión si aportas calor?",
   "Puede aumentar la del líquido sin otro cambio de fase."
  ],
  "engines": [
   "¿Puede un motor real superar el límite de Carnot entre los mismos focos?",
   "No bajo esos supuestos."
  ],
  "entropy": [
   "¿Una transformación reversible ideal produce entropía total?",
   "No; la producción total es cero."
  ],
  "heatpumps": [
   "¿Qué compara el coeficiente de rendimiento de calefacción?",
   "Calor entregado al foco caliente dividido por el trabajo suministrado."
  ],
  "adiabatic": [
   "¿Una expansión adiabática reversible de gas ideal conserva la temperatura?",
   "No en general; el gas se enfría al realizar trabajo."
  ]
 },
 "reactions": {
  "balancing": [
   "¿Puedes equilibrar una ecuación cambiando H₂O por H₂O₂?",
   "No. Cambiarías la especie química."
  ],
  "moles": [
   "¿Cómo obtienes moles a partir de gramos?",
   "Divide masa por masa molar con unidades compatibles."
  ],
  "recipes": [
   "¿El reactivo de menor masa siempre es el limitante?",
   "No. Compara moles respecto a los coeficientes."
  ],
  "rates": [
   "¿La velocidad media en diez segundos fija la velocidad al quinto segundo?",
   "No. Hace falta la evolución temporal."
  ],
  "heat": [
   "¿Una reacción exotérmica tiene que empezar rápidamente?",
   "No. Puede tener una barrera de activación grande."
  ],
  "catalysts": [
   "¿El catalizador se consume estequiométricamente en la reacción neta ideal?",
   "No. Se regenera en el ciclo catalítico."
  ],
  "equilibrium": [
   "¿Iguales velocidades directa e inversa implican iguales concentraciones?",
   "No. Las concentraciones se relacionan mediante el equilibrio."
  ],
  "ph": [
   "¿Qué indica un pH dos unidades mayor sobre la actividad de protones?",
   "Una actividad cien veces menor."
  ]
 },
 "bonding": {
  "valence": [
   "¿Dos átomos del mismo grupo principal suelen compartir número de electrones de valencia?",
   "Sí, lo que ayuda a explicar semejanzas químicas."
  ],
  "ionic": [
   "¿La fórmula NaCl describe una molécula individual obligatoria en el cristal?",
   "No. Indica proporción de iones."
  ],
  "covalent": [
   "¿Un par no enlazante se dibuja entre dos átomos?",
   "No; se asigna a un átomo en Lewis."
  ],
  "multiple": [
   "¿Cuántos electrones representan tres líneas entre dos átomos?",
   "Seis electrones compartidos."
  ],
  "lewis": [
   "¿Qué haces con un electrón extra al dibujar un anión de carga menos uno?",
   "Añádelo al recuento de valencia."
  ],
  "formal": [
   "¿A qué debe sumar la carga formal de todos los átomos?",
   "A la carga total de la especie."
  ],
  "resonance": [
   "¿Cambiar posiciones de los núcleos produce otra forma resonante?",
   "No. En resonancia cambian asignaciones electrónicas, no la conectividad nuclear."
  ],
  "exceptions": [
   "¿Por qué una especie con número impar de electrones desafía un dibujo con todos emparejados?",
   "Al menos un electrón queda desapareado."
  ],
  "metallic": [
   "¿Por qué deformar un metal puede permitir que capas se deslicen sin romper toda la red?",
   "El enlace metálico es relativamente poco direccional."
  ]
 },
 "shapes": {
  "domains": [
   "¿Tres dominios sin pares libres favorecen geometría plana o tetraédrica?",
   "Trigonal plana en el modelo básico."
  ],
  "lone": [
   "¿Por qué los ángulos pueden disminuir al sustituir enlaces por pares libres?",
   "Cambia la repulsión relativa entre regiones electrónicas."
  ],
  "bigger": [
   "¿Qué geometría electrónica corresponde a seis dominios?",
   "Octaédrica."
  ],
  "polar-bonds": [
   "¿En qué sentido se desplaza la densidad del enlace hacia átomos diferentes?",
   "Hacia el más electronegativo según el modelo simple."
  ],
  "polar-molecules": [
   "¿Por qué CO₂ lineal puede tener dipolo neto nulo?",
   "Sus dos dipolos de enlace iguales se oponen."
  ],
  "hybrid": [
   "¿Qué geometría corresponde típicamente a sp²?",
   "Tres direcciones coplanares aproximadamente a 120 grados."
  ],
  "sigma-pi": [
   "¿Cuántos enlaces sigma y pi representa un enlace triple ordinario?",
   "Uno sigma y dos pi."
  ],
  "mo": [
   "¿Cómo calculas orden de enlace en el modelo de orbitales moleculares?",
   "Mitad de electrones enlazantes menos antienlazantes, es decir, la mitad de su diferencia."
  ]
 },
 "imf": {
  "forces": [
   "¿La licuación requiere que cambie la identidad química de las moléculas?",
   "No. Cambian organización e interacciones."
  ],
  "dispersion": [
   "¿Por qué suele aumentar la dispersión con la polarizabilidad?",
   "Las nubes electrónicas se deforman más fácilmente."
  ],
  "hbonds": [
   "¿Una molécula puede aceptar puentes de hidrógeno sin poder donarlos?",
   "Sí, si dispone de un aceptor apropiado pero carece del hidrógeno donante."
  ],
  "phases": [
   "¿Qué significa un punto triple?",
   "Coexisten tres fases en equilibrio."
  ],
  "vapour": [
   "¿Cuándo hierve un líquido puro?",
   "Cuando su presión de vapor iguala la presión exterior."
  ],
  "dissolving": [
   "¿La semejanza de polaridad es una garantía universal de solubilidad?",
   "No. Es una orientación, también importan energía y entropía."
  ],
  "colligative": [
   "¿Por qué la sal puede bajar el punto de congelación del agua?",
   "Las partículas disueltas modifican el equilibrio de fases."
  ],
  "chromatography": [
   "Dos manchas llegan igual de lejos con un disolvente. ¿Queda probada su identidad?",
   "No. Contrasta con otras condiciones o métodos."
  ],
  "distillation": [
   "¿Es siempre posible separar completamente dos líquidos mediante destilación simple?",
   "No; diferencias pequeñas o azeótropos limitan la separación."
  ]
 },
 "thermochem": {
  "enthalpy": [
   "¿Cambiar la cantidad de sustancia cambia la entalpía total de reacción?",
   "Sí: escala con la cantidad reaccionada."
  ],
  "calorimetry": [
   "¿Ignorar el calor absorbido por el recipiente puede sesgar la estimación?",
   "Sí, parte del intercambio queda sin contabilizar."
  ],
  "bonds": [
   "¿Las energías medias de enlace dan siempre entalpías exactas?",
   "No. Son aproximaciones dependientes del entorno."
  ],
  "hess": [
   "Al invertir una reacción, ¿qué ocurre con su cambio de entalpía?",
   "Cambia de signo."
  ],
  "formation": [
   "¿Qué valor convencional tiene la entalpía estándar de formación de un elemento en su estado de referencia?",
   "Cero."
  ],
  "entropy": [
   "¿Basta observar mayor desorden del sistema para decidir espontaneidad a cualquier condición?",
   "No. Considera sistema y entorno o la función adecuada."
  ],
  "gibbs": [
   "En ΔG = ΔH − TΔS, ¿en qué escala entra T?",
   "Kelvin."
  ],
  "coupling": [
   "¿Basta sumar sobre el papel dos reacciones para que una impulse a otra?",
   "No. Debe existir acoplamiento físico o químico real."
  ]
 },
 "equilibrium": {
  "dynamic": [
   "¿El equilibrio requiere cantidades iguales de reactivos y productos?",
   "No. Requiere velocidades opuestas iguales."
  ],
  "k": [
   "Inviertes la reacción. ¿Qué ocurre con K?",
   "Se convierte en su recíproco."
  ],
  "q": [
   "Si Q = K, ¿hay tendencia neta inicial por composición?",
   "No bajo las condiciones de ese equilibrio."
  ],
  "ice": [
   "¿Puedes aceptar una raíz algebraica que dé concentración negativa?",
   "No. Descártala como físicamente inadmisible."
  ],
  "lechatelier": [
   "¿Un catalizador desplaza el equilibrio al lado de productos?",
   "No; acelera el acercamiento al equilibrio."
  ],
  "haber": [
   "¿Por qué evaluar una reacción industrial por rendimiento sin tiempo es incompleto?",
   "También importa la tasa de producción."
  ],
  "solubility": [
   "¿Dos sales con igual Ksp tienen siempre igual solubilidad molar?",
   "No si su estequiometría de disolución difiere."
  ],
  "precipitation": [
   "¿La precipitación selectiva depende solo de qué Ksp es menor?",
   "No. Calcula productos iónicos con las concentraciones y exponentes correctos."
  ]
 },
 "acids": {
  "bronsted": [
   "Si una molécula acepta un protón, ¿qué papel desempeña en Brønsted–Lowry?",
   "Es una base."
  ],
  "strength": [
   "¿Por qué comparar dos ácidos a igual concentración?",
   "Separa mejor el efecto de su grado de disociación."
  ],
  "weak-ph": [
   "Si diluyes un ácido débil, ¿fracción disociada y concentración de protones tienen que cambiar igual?",
   "No. Son magnitudes distintas."
  ],
  "buffers": [
   "¿Un tampón puede mantener el pH frente a cualquier cantidad de ácido añadido?",
   "No. Sus componentes pueden agotarse."
  ],
  "capacity": [
   "¿Añadir agua manteniendo la razón base/ácido conserva necesariamente la capacidad tampón?",
   "No: la capacidad por volumen disminuye al diluir."
  ],
  "titration": [
   "¿Cómo reconoces la semiequivalencia de una valoración ideal de ácido débil monoprótico?",
   "Hay cantidades iguales de ácido y base conjugada; pH aproximadamente igual a pKa."
  ],
  "indicators": [
   "¿Cambia de color un indicador justo en un único valor exacto?",
   "Suele cambiar a lo largo de un intervalo."
  ],
  "amino": [
   "¿Cambiar el pH altera la carga neta de un aminoácido?",
   "Sí, cambia la protonación de sus grupos."
  ],
  "ocean": [
   "¿Mayor CO₂ disuelto puede cambiar la disponibilidad de carbonato?",
   "Sí. El equilibrio ácido-base redistribuye las especies de carbono."
  ]
 },
 "electrochem": {
  "redox": [
   "¿Quién actúa como oxidante?",
   "La especie que acepta electrones y se reduce."
  ],
  "activity": [
   "¿Qué información aporta una serie de reactividad?",
   "Compara tendencias relativas bajo condiciones definidas."
  ],
  "cells": [
   "¿Por qué cerrar solo el cable no siempre mantiene la corriente de una celda?",
   "También debe haber transporte iónico que sostenga el balance de cargas."
  ],
  "potentials": [
   "¿Multiplicas un potencial estándar al duplicar los coeficientes?",
   "No. El potencial es intensivo."
  ],
  "nernst": [
   "¿Qué ocurre con el potencial neto al alcanzar equilibrio?",
   "Se anula para la reacción global en esas condiciones."
  ],
  "electrolysis": [
   "¿La oxidación sigue ocurriendo en el ánodo en electrólisis?",
   "Sí. La definición de ánodo no cambia."
  ],
  "batteries": [
   "¿Una batería descargada necesariamente perdió todos sus átomos reactivos?",
   "No. Su estado químico y su tensión útil han cambiado."
  ],
  "corrosion": [
   "¿Por qué una barrera intacta puede proteger un metal?",
   "Dificulta el contacto con el medio corrosivo."
  ],
  "fuelcells": [
   "¿Qué se consume al funcionar una pila de combustible?",
   "Los reactivos suministrados; la energía procede de la reacción neta."
  ]
 },
 "organic": {
  "carbon": [
   "¿Dos esqueletos de cuatro carbonos tienen que ser iguales?",
   "No. Pueden diferir por ramificación."
  ],
  "skeletal": [
   "¿Qué suele significar el extremo libre de una línea sin letra en notación esquelética?",
   "Un carbono terminal con hidrógenos implícitos según valencia."
  ],
  "isomers": [
   "¿Cambiar solo la orientación de un dibujo siempre crea un isómero?",
   "No. Comprueba conectividad y disposición tridimensional."
  ],
  "naming": [
   "¿Basta contar todos los carbonos para decidir el nombre principal?",
   "No. Importan la cadena elegida y el grupo prioritario."
  ],
  "functional": [
   "¿Un aldehído y una cetona comparten un carbonilo?",
   "Sí, pero difieren en los sustituyentes unidos al carbono carbonílico."
  ],
  "unsaturation": [
   "¿Puede un anillo explicar una insaturación sin enlace doble?",
   "Sí."
  ],
  "benzene": [
   "¿Girar el dibujo de benceno intercambia enlaces reales de longitud distinta?",
   "No. Los seis se describen como equivalentes."
  ],
  "making": [
   "¿Por qué seguir el esqueleto de carbono en una transformación dibujada?",
   "Ayuda a detectar enlaces formados, rotos o conservados."
  ]
 },
 "colour": {
  "absorb": [
   "¿Una sustancia que absorbe rojo se verá siempre del mismo color bajo toda iluminación?",
   "No. Depende también del espectro incidente."
  ],
  "flames": [
   "¿Una línea más energética tiene longitud de onda mayor o menor?",
   "Menor."
  ],
  "conjugation": [
   "¿Todo aumento de conjugación produce necesariamente un color visible?",
   "No. La absorción aún puede quedar fuera del visible."
  ],
  "metals": [
   "¿Todos los compuestos de un mismo metal tienen igual color?",
   "No; influyen estado de oxidación y entorno."
  ],
  "pigments": [
   "¿Qué sucede si dos filtros dejan pasar bandas que no se solapan?",
   "Apenas se transmite luz en la combinación ideal."
  ],
  "glow": [
   "¿Qué distingue absorción de emisión?",
   "En una se recibe energía; en otra se libera como luz."
  ],
  "uv": [
   "¿Que un material sea transparente al ojo garantiza transparencia al ultravioleta?",
   "No. Son bandas espectrales distintas."
  ]
 },
 "biochem": {
  "building-blocks": [
   "¿Qué distingue aminoácidos y nucleótidos como unidades biológicas?",
   "Forman familias de polímeros diferentes con enlaces y funciones propios."
  ],
  "amino": [
   "¿Una cadena lateral cargada suele interactuar igual con agua que una apolar?",
   "No. Cambian sus interacciones electrostáticas y de solvatación."
  ],
  "folding": [
   "¿Desnaturalizar una proteína exige romper todos sus enlaces peptídicos?",
   "No. Puede perder plegamiento preservando la cadena."
  ],
  "enzymes": [
   "¿Una enzima acerca más deprisa al equilibrio también desde el lado de productos?",
   "Sí. Facilita ambas direcciones sin cambiar el equilibrio."
  ],
  "dna": [
   "¿Qué significa que las hebras sean antiparalelas?",
   "Sus direcciones químicas discurren en sentidos opuestos."
  ],
  "membranes": [
   "¿Por qué una molécula cargada cruza con dificultad el interior lipídico sin ayuda?",
   "El entorno apolar es desfavorable para la carga."
  ],
  "energy": [
   "¿Es el ATP una reserva ilimitada?",
   "No. Se consume y regenera mediante procesos celulares acoplados."
  ]
 },
 "heat": {
  "three-ways": [
   "¿Puede una misma olla transferir calor por varios mecanismos a la vez?",
   "Sí: conducción en el metal, convección en el agua y radiación desde superficies."
  ],
  "conduction": [
   "¿Duplicar el área de una pared duplica la conducción en el modelo estacionario?",
   "Sí si se mantienen material, espesor y diferencia térmica."
  ],
  "insulation": [
   "¿Un aislante crea calor?",
   "No. Reduce la transferencia bajo condiciones comparables."
  ],
  "convection-radiation": [
   "¿Puede haber convección natural en un líquido?",
   "Sí, diferencias de densidad pueden ponerlo en movimiento."
  ],
  "glow": [
   "¿Un cuerpo a temperatura ambiente emite radiación térmica?",
   "Sí, aunque la mayor parte no sea visible."
  ],
  "expansion": [
   "¿Qué pasa con un agujero en una lámina al calentarla uniformemente?",
   "También se dilata en un material homogéneo libre."
  ],
  "cooling": [
   "¿La temperatura cae linealmente en el modelo de Newton?",
   "No. La diferencia respecto al ambiente decae exponencialmente si este permanece constante."
  ]
 },
 "weather": {
  "pressure": [
   "¿Una presión baja en una cumbre significa necesariamente que se avecina una tormenta?",
   "No. Distingue altitud y evolución meteorológica."
  ],
  "lapse": [
   "¿Qué cambia al condensar vapor en aire ascendente?",
   "Se libera calor latente y cambia el ritmo de enfriamiento."
  ],
  "clouds": [
   "¿Qué indica alcanzar el punto de rocío al enfriar aire con su contenido de vapor fijo?",
   "Se alcanza saturación."
  ],
  "wind": [
   "¿Por qué el viento no cruza siempre las isobaras perpendicularmente?",
   "Intervienen Coriolis, rozamiento y aceleración."
  ],
  "storms": [
   "¿Aire húmedo garantiza por sí solo tormenta?",
   "No. También importan inestabilidad y un mecanismo de ascenso."
  ],
  "hurricanes": [
   "¿Todos los océanos cálidos generan huracanes?",
   "No. Son necesarias otras condiciones atmosféricas."
  ],
  "forecasting": [
   "¿Una predicción con dispersión grande entre escenarios da la misma confianza que una con acuerdo estrecho?",
   "No; la dispersión es una señal de incertidumbre."
  ]
 },
 "climate": {
  "kwh": [
   "Una bombilla de 100 W funciona diez horas. ¿Cuánto consume?",
   "Un kWh."
  ],
  "density": [
   "¿Qué unidad usarías para comparar energía almacenada por kilogramo?",
   "Julios por kilogramo o una unidad equivalente."
  ],
  "renewables": [
   "¿Un parque de dos megavatios de potencia nominal da siempre el doble de energía anual que uno de uno?",
   "No sin conocer factores de capacidad."
  ],
  "balance": [
   "¿Equilibrio radiativo implica temperatura idéntica en cada punto del planeta?",
   "No. Se refiere al balance global adecuado."
  ],
  "greenhouse": [
   "¿La absorción de infrarrojo depende de la longitud de onda?",
   "Sí. Los gases tienen bandas de absorción."
  ],
  "sensitivity": [
   "¿Una realimentación positiva significa necesariamente crecimiento ilimitado?",
   "No. Puede amplificar una respuesta manteniendo un equilibrio estable."
  ],
  "budget": [
   "¿Llegar a emisiones netas cero repone automáticamente todo el presupuesto consumido?",
   "No. Dejar de sumar no elimina lo acumulado."
  ]
 },
 "graphs": {
  "konigsberg": [
   "Si todos los vértices de un grafo conexo tienen grado par, ¿cómo puede terminar un recorrido euleriano?",
   "Puede volver al vértice inicial."
  ],
  "handshake": [
   "¿Puede un grafo finito no dirigido tener exactamente tres vértices de grado impar?",
   "No. La suma de grados es par."
  ],
  "shortest": [
   "¿Una ruta con cero ciclos es necesariamente óptima?",
   "No. Compara los costes de los caminos posibles."
  ],
  "coloring": [
   "¿Dos vértices no adyacentes pueden llevar el mismo color?",
   "Sí en coloreo propio."
  ],
  "trees": [
   "Al eliminar una arista de un árbol, ¿sigue conexo?",
   "No. Cada arista une dos partes sin ruta alternativa."
  ],
  "hamilton": [
   "¿Un recorrido euleriano implica un ciclo hamiltoniano?",
   "No. Cubrir aristas y visitar vértices son condiciones distintas."
  ],
  "planar": [
   "¿Qué cuenta como cruce prohibido en un dibujo plano?",
   "Intersecciones entre aristas fuera de los vértices compartidos."
  ],
  "smallworld": [
   "¿Un camino medio corto implica necesariamente que todos tengan muchos vecinos?",
   "No. Bastan ciertos enlaces que conecten regiones."
  ]
 },
 "contfrac": {
  "squares": [
   "Un rectángulo de 7 por 3 se llena con cuadrados máximos sucesivos. ¿Cuál es el primer resto?",
   "Caben dos cuadrados de lado tres y queda una franja de ancho uno."
  ],
  "best": [
   "¿Una aproximación con menor error absoluto es siempre preferible para un engranaje?",
   "Compara también el tamaño del denominador físicamente viable."
  ],
  "calendars": [
   "¿Por qué un calendario necesita correcciones aun usando un ciclo racional?",
   "La duración astronómica no coincide exactamente con la fracción elegida."
  ],
  "golden": [
   "¿Por qué la razón áurea tiene una fracción continua especialmente regular?",
   "Tras cada paso reaparece la misma relación y los términos son unos."
  ],
  "roots": [
   "¿Toda raíz cuadrada de entero positivo produce una expansión periódica infinita?",
   "No. Los cuadrados perfectos dan enteros con expansión finita."
  ],
  "farey": [
   "Entre 1/3 y 1/2, ¿cuál es el mediante?",
   "2/5, que vale 0,4."
  ],
  "machines": [
   "¿Por qué buscar relaciones de engranajes con enteros pequeños?",
   "Aproximan una razón deseada con ruedas realizables."
  ]
 },
 "solids": {
  "platonic": [
   "¿Existe un sólido platónico con caras hexagonales regulares?",
   "No: tres hexágonos ya completan 360 grados sin formar vértice convexo."
  ],
  "euler-formula": [
   "¿Dividir una cara mediante una arista nueva altera V − E + F?",
   "No si añade una arista y una cara sin nuevo vértice."
  ],
  "volume": [
   "Un cilindro y un cono tienen igual base y altura. ¿Qué razón de volúmenes tienen?",
   "Tres a uno."
  ],
  "slices": [
   "¿Cortes iguales en una única altura garantizan volúmenes iguales?",
   "No. Necesitas información sobre todo el intervalo."
  ],
  "nets": [
   "¿Por qué desplegar una caja ayuda a hallar una ruta superficial corta?",
   "Una ruta recta en un desarrollo adecuado corresponde a un recorrido sobre las caras."
  ],
  "packing": [
   "¿Igual fracción ocupada implica igual disposición de esferas?",
   "No. La densidad por sí sola no determina la estructura."
  ],
  "fourth-dimension": [
   "¿Cuántos vértices tiene un hipercubo de dimensión cuatro?",
   "Dieciséis: duplica los ocho del cubo."
  ]
 },
 "tilings": {
  "regular": [
   "¿Pueden cinco triángulos equiláteros llenar exactamente una vuelta?",
   "No. Suman 300 grados y dejan un hueco."
  ],
  "semiregular": [
   "¿Basta sumar 360 grados localmente para probar que cualquier patrón se extiende a todo el plano?",
   "No. Comprueba compatibilidad entre vértices."
  ],
  "symmetry": [
   "¿Una traslación de tamaño arbitrario conserva una cuadrícula?",
   "No; debe corresponder a su periodicidad."
  ],
  "aperiodic": [
   "¿Aperiódico significa aleatorio?",
   "No. Puede haber orden sin repetición por traslación."
  ],
  "anyquad": [
   "¿Una forma de cuadrilátero irregular queda excluida por tener lados desiguales?",
   "No; las copias congruentes permiten emparejar lados correspondientes."
  ],
  "escher": [
   "¿Mover un recorte a un borde incompatible garantiza teselación?",
   "No. Debe respetar la transformación que empareja los bordes."
  ],
  "dominoes": [
   "¿Qué invariante usa la coloración de ajedrez para dominós?",
   "Cada ficha siempre cubre un cuadrado de cada color."
  ]
 },
 "fractals": {
  "self-similar": [
   "¿Una foto con detalle a varias escalas prueba autosimilitud exacta infinita?",
   "No. Las mediciones reales cubren un rango finito."
  ],
  "dimension": [
   "Dos copias de escala un medio forman un segmento. ¿Qué dimensión da la regla de semejanza?",
   "Uno."
  ],
  "logistic": [
   "¿Cambiar solo el parámetro logístico puede transformar un punto estable en oscilación?",
   "Sí, puede ocurrir una bifurcación."
  ],
  "butterfly": [
   "¿Caos implica ausencia de ley?",
   "No; hay ley determinista con sensibilidad a perturbaciones."
  ],
  "mandelbrot": [
   "¿Una órbita que aún no escapó tras cien iteraciones prueba pertenencia a Mandelbrot?",
   "No por sí sola; el criterio finito puede ser insuficiente."
  ],
  "doubling": [
   "Un ciclo de cuatro pasa a ocho. ¿Qué se duplica?",
   "El número de iteraciones del periodo estable."
  ],
  "chaosgame": [
   "¿Elegir siempre el mismo vértice en el juego del caos da el mismo conjunto que alternar aleatoriamente?",
   "No. La órbita converge hacia ese vértice."
  ],
  "julia": [
   "¿Usan todos los conjuntos de Julia la misma geometría?",
   "No. Cambiar el parámetro puede cambiar profundamente el conjunto."
  ]
 },
 "astronomy": {
  "scale": [
   "Una estrella está a seis años luz. ¿La observas como está ahora?",
   "La luz tardó unos seis años en llegar."
  ],
  "moon-seasons": [
   "¿Las estaciones se deben principalmente a la distancia Tierra-Sol?",
   "No. Predomina la inclinación del eje y cambia el ángulo solar y la duración del día."
  ],
  "starlight": [
   "Duplicas la distancia a una estrella sin absorción. ¿Qué flujo recibes?",
   "Una cuarta parte."
  ],
  "star-lives": [
   "¿Una estrella más masiva vive necesariamente más por tener más combustible?",
   "No. Puede consumirlo mucho más deprisa."
  ],
  "distances": [
   "Reducir a la mitad la paralaje anual, ¿qué indica para otra estrella?",
   "El doble de distancia según la relación inversa."
  ],
  "hr": [
   "¿Qué diferencia una gigante roja de una enana roja en el diagrama H–R?",
   "Pueden ser frías, pero la gigante es mucho más luminosa."
  ],
  "expansion": [
   "¿Un corrimiento al rojo basta siempre para interpretar el movimiento puramente como expansión?",
   "No. También pueden contribuir velocidades peculiares."
  ]
 },
 "exoplanets": {
  "transits": [
   "Si el radio planetario duplica a igual estrella, ¿qué pasa con la profundidad ideal del tránsito?",
   "Se cuadruplica."
  ],
  "wobble": [
   "¿Por qué la inclinación importa en velocidad radial?",
   "Solo mides la componente del movimiento en la línea de visión."
  ],
  "habitable": [
   "¿La zona habitable tiene igual distancia para todas las estrellas?",
   "No. Depende de la luminosidad y del modelo climático."
  ],
  "drake": [
   "¿Qué ventaja tiene separar la ecuación de Drake en factores?",
   "Expone qué supuestos dominan la incertidumbre."
  ],
  "density": [
   "Si masa y radio se duplican, ¿qué ocurre con la densidad media?",
   "Pasa a la cuarta parte: masa por dos, volumen por ocho."
  ],
  "microlensing": [
   "¿Una microlente requiere observar directamente la luz del planeta?",
   "No. Se observa su influencia gravitatoria sobre la luz de fondo."
  ],
  "direct-imaging": [
   "¿Qué planeta suele ser más fácil de separar angularmente en imagen directa?",
   "Uno con mayor separación proyectada para igual distancia del sistema."
  ]
 },
 "limits": {
  "approaching": [
   "Si los límites laterales son dos y tres, ¿existe el límite ordinario?",
   "No. Los dos deben coincidir."
  ],
  "famous-limits": [
   "¿Puedes sustituir x = 0 directamente en seno de x dividido por x?",
   "No. El cociente puntual queda indefinido aunque el límite exista."
  ],
  "continuity": [
   "¿Cómo repararías una discontinuidad removible?",
   "Asigna en el punto el valor del límite si este existe."
  ],
  "epsilon-delta": [
   "¿Puede delta depender de épsilon en la definición de límite?",
   "Sí. Se elige para controlar la tolerancia de salida dada."
  ],
  "sequences": [
   "¿Una sucesión monótona creciente siempre tiene límite real finito?",
   "No sin una cota superior."
  ],
  "archimedes": [
   "¿Por qué aumentar lados de polígonos mejora la estimación de pi?",
   "Las cotas interior y exterior se acercan."
  ],
  "infinity-limits": [
   "¿Tener un límite al infinito obliga a alcanzarlo para algún x finito?",
   "No. Puede solo aproximarse."
  ]
 },
 "derivatives": {
  "instantaneous": [
   "¿Basta dividir posición final entre tiempo final para velocidad instantánea?",
   "No. Necesitas el límite local de los incrementos."
  ],
  "derivative": [
   "Una esquina tiene pendientes laterales distintas. ¿Hay derivada allí?",
   "No una derivada ordinaria única."
  ],
  "power-rule": [
   "¿Cuál es la derivada de una constante?",
   "Cero: no cambia con la entrada."
  ],
  "reading-graphs": [
   "Una gráfica sube pero se aplana. ¿Qué signos esperas para pendiente y su cambio?",
   "Pendiente positiva que disminuye."
  ],
  "optimization": [
   "En un intervalo cerrado, ¿basta revisar puntos críticos interiores?",
   "No. Incluye extremos y posibles puntos no derivables."
  ],
  "motion-calculus": [
   "¿Puede haber velocidad cero con aceleración distinta de cero?",
   "Sí, como en la altura máxima de un lanzamiento vertical."
  ],
  "trig-exp": [
   "¿La derivada de seno en grados es simplemente coseno sin factor?",
   "No; la fórmula habitual usa radianes."
  ],
  "chain": [
   "¿Cómo derivas el cuadrado de una función g?",
   "Dos veces g por su derivada, aplicando la regla de la cadena."
  ]
 },
 "integrals": {
  "riemann": [
   "Si duplicas el número de rectángulos sobre el mismo intervalo, ¿qué pasa con su ancho uniforme?",
   "Se reduce a la mitad."
  ],
  "definite-integral": [
   "¿Una integral nula obliga a que la función sea siempre cero?",
   "No. Áreas con signos opuestos pueden cancelarse."
  ],
  "antiderivatives": [
   "¿Son x² y x² + 7 antiderivadas de la misma función?",
   "Sí, ambas derivan en 2x."
  ],
  "ftc": [
   "¿Cómo calculas una integral definida con una antiderivada continua apropiada?",
   "Evalúa en el extremo superior y resta el inferior."
  ],
  "integral-applications": [
   "¿Integrar velocidad con signo da siempre distancia total?",
   "Da desplazamiento; integra la rapidez para distancia total."
  ],
  "volumes": [
   "¿Por qué el radio de un disco se eleva al cuadrado al integrar volumen?",
   "Cada sección aporta área de disco por espesor."
  ],
  "improper": [
   "¿Una función que tiende a cero garantiza integral convergente hasta infinito?",
   "No; 1/x desde uno es un contraejemplo."
  ]
 },
 "numerics": {
  "bisection": [
   "¿Bisección garantiza aislar una raíz de multiplicidad par sin cambio de signo?",
   "No mediante el criterio usual de signos opuestos."
  ],
  "newton": [
   "¿Dos semillas de Newton deben converger a la misma raíz?",
   "No. Depende de la función y del inicio."
  ],
  "trapezoid": [
   "¿Para qué función es exacto un trapecio en todo intervalo?",
   "Para una función lineal o constante."
  ],
  "floating": [
   "¿Por qué restar números redondeados casi iguales puede ser problemático?",
   "Los errores previos pueden dominar la pequeña diferencia."
  ],
  "montecarlo": [
   "¿Cómo distingues error aleatorio de sesgo en una simulación?",
   "Repetir reduce incertidumbre muestral, pero no corrige muestreo incorrecto."
  ],
  "interpolation": [
   "¿Evaluar fuera de los nodos extremos es interpolar?",
   "Es extrapolar y suele exigir más cautela."
  ],
  "ode-steps": [
   "¿Cómo evaluarías el efecto del tamaño de paso numérico?",
   "Repite con pasos menores y compara soluciones y estabilidad."
  ]
 },
 "diffeq": {
  "slope-fields": [
   "¿Una misma ecuación de pendientes determina por sí sola una trayectoria particular?",
   "Falta una condición inicial apropiada."
  ],
  "exponential": [
   "¿Duplicar la cantidad duplica la tasa en crecimiento exponencial a parámetro fijo?",
   "Sí, es su relación definitoria."
  ],
  "cooling": [
   "¿Un objeto inicialmente más frío que el ambiente sigue enfriándose según Newton?",
   "No. Se calienta hacia el ambiente."
  ],
  "logistic": [
   "¿La capacidad de carga es el punto de máxima tasa absoluta logística?",
   "No. La tasa máxima del modelo usual ocurre a la mitad."
  ],
  "euler": [
   "En Euler, ¿qué dato multiplicas por el tamaño de paso?",
   "La derivada evaluada en el estado actual."
  ],
  "oscillators": [
   "¿El amortiguamiento permite oscilaciones eternas de amplitud constante sin aporte externo?",
   "No, disipa energía."
  ],
  "phase": [
   "¿Una órbita cerrada en un plano de fase autónomo puede representar un movimiento periódico?",
   "Sí, si se recorre repetidamente."
  ],
  "mixing": [
   "¿Caudales volumétricos iguales garantizan concentración constante?",
   "No si las concentraciones de entrada y salida difieren."
  ]
 },
 "populations": {
  "lotka": [
   "¿La presa alcanza necesariamente su máximo al mismo tiempo que el depredador?",
   "No. La respuesta suele estar desfasada."
  ],
  "fishing": [
   "¿Reducir ambas especies en la misma proporción deja intacta toda la dinámica de Volterra?",
   "No. Modifica interacciones y tasas netas."
  ],
  "msy": [
   "¿Una cuota igual al máximo teórico es robusta ante errores de medición?",
   "No. Incertidumbre o perturbaciones pueden volverla insostenible."
  ],
  "competition": [
   "¿Coexistencia en un modelo implica iguales abundancias?",
   "No. El equilibrio puede tener cantidades distintas."
  ],
  "leslie": [
   "¿Duplicar todos los grupos de edad duplica la proyección lineal de Leslie?",
   "Sí si se conserva la matriz."
  ],
  "allee": [
   "¿Tener recursos sobrantes basta siempre para recuperarse desde pocos individuos?",
   "No en modelos con umbral Allee."
  ],
  "metapop": [
   "¿Qué efecto puede tener cortar corredores entre parches?",
   "Reduce recolonización y puede aumentar el riesgo de extinción regional."
  ]
 },
 "multivariable": {
  "contours": [
   "Curvas de nivel con igual incremento están muy juntas. ¿Qué indica?",
   "Gran cambio de altura por distancia en la dirección transversal."
  ],
  "partials": [
   "¿Una parcial en x informa automáticamente el cambio cuando también varía y?",
   "No. Combina las contribuciones de ambas variables."
  ],
  "gradient": [
   "¿Qué valor tiene la derivada direccional tangente a una curva de nivel regular?",
   "Cero."
  ],
  "descent": [
   "¿Llegar a gradiente cero garantiza el mínimo global?",
   "No. Puede haber máximos, sillas o mínimos locales."
  ],
  "lagrange": [
   "¿Qué puntos pueden requerir revisión adicional en Lagrange?",
   "Fronteras, esquinas y puntos donde falla la regularidad."
  ],
  "double": [
   "¿Qué obtienes al integrar la función constante uno sobre una región plana?",
   "Su área."
  ],
  "second-derivative": [
   "¿Una prueba de segunda derivada degenerada clasifica siempre el punto?",
   "No. Requiere análisis adicional."
  ]
 },
 "vectorcalc": {
  "fields": [
   "¿Igual longitud de dos flechas del campo indica igual vector?",
   "No si difieren sus direcciones."
  ],
  "flowlines": [
   "¿Línea de flujo y trayectoria de partícula coinciden necesariamente en un campo dependiente del tiempo?",
   "No. Una usa el campo instantáneo."
  ],
  "work": [
   "¿Qué trabajo hace una fuerza siempre perpendicular al desplazamiento?",
   "Cero."
  ],
  "potential": [
   "¿Qué dato basta para la diferencia de potencial en un campo conservativo?",
   "Los extremos con un potencial bien definido."
  ],
  "flux": [
   "Invertir la normal de una superficie, ¿qué cambia en el flujo?",
   "Cambia el signo."
  ],
  "divergence": [
   "¿Divergencia cero significa campo nulo?",
   "No. Puede haber flujo entrante y saliente compensado."
  ],
  "curl": [
   "¿Una corriente uniforme y recta tiene necesariamente rotacional no nulo por estar moviéndose?",
   "No. Movimiento y giro local son distintos."
  ],
  "theorems": [
   "¿Qué compara Stokes entre una superficie y su borde?",
   "Flujo del rotacional y circulación en el borde con orientaciones compatibles."
  ]
 },
 "ml": {
  "knn": [
   "¿Qué ocurre si una característica se mide en miles y otra en centésimas al usar distancia euclídea?",
   "La escala grande puede dominar el vecindario."
  ],
  "trees": [
   "¿Un árbol que memoriza todos los ejemplos es necesariamente el mejor?",
   "No. Comprueba generalización."
  ],
  "kmeans": [
   "¿Por qué dos inicializaciones de k-medias pueden diferir?",
   "El procedimiento puede alcanzar soluciones locales distintas."
  ],
  "metrics": [
   "¿Qué error cuenta la sensibilidad al disminuir?",
   "Los falsos negativos entre los casos positivos."
  ],
  "testing": [
   "¿Puedes elegir hiperparámetros repetidamente según la prueba final y seguir tratándola como independiente?",
   "No. Reserva validación aparte."
  ],
  "bayes": [
   "¿Dos clases con igual verosimilitud tienen siempre igual posterior?",
   "Solo si también coinciden sus probabilidades previas."
  ],
  "pca": [
   "¿Maximizar varianza garantiza la mejor separación de etiquetas?",
   "No. PCA no utiliza etiquetas en su objetivo usual."
  ],
  "recommend": [
   "¿Qué problema presenta un usuario completamente nuevo?",
   "Arranque en frío por falta de historial."
  ]
 },
 "neural": {
  "neuron": [
   "¿Qué papel cumple el sesgo de una neurona?",
   "Desplaza el umbral o la salida previa a la activación."
  ],
  "perceptron": [
   "¿Qué diferencia hay entre el peso y la salida de un perceptrón?",
   "El peso es parámetro; la salida depende de entradas y decisión."
  ],
  "layers": [
   "¿Por qué intercalar no linealidades entre capas?",
   "Permite representar relaciones que una sola transformación afín no expresa."
  ],
  "descent": [
   "¿Qué puede pasar con una tasa de aprendizaje demasiado pequeña?",
   "Avance lento aunque la dirección local sea adecuada."
  ],
  "backprop": [
   "¿Qué señales se combinan para el gradiente de una capa anterior?",
   "La sensibilidad recibida de capas posteriores y su derivada local."
  ],
  "overfitting": [
   "¿Qué comparación aporta el conjunto de validación?",
   "Estima rendimiento en casos no usados para ajustar directamente los pesos."
  ],
  "relu": [
   "¿Es diferenciable ReLU exactamente en cero?",
   "No en sentido ordinario; se usa una convención de subgradiente."
  ],
  "convolution": [
   "¿Cada posición de una convolución necesita aprender un filtro independiente?",
   "No, comparte los pesos del filtro."
  ]
 },
 "curves": {
  "brachistochrone": [
   "¿Cuál llega antes: la pista más corta o la que minimiza tiempo?",
   "Depende de la forma; longitud y tiempo son objetivos distintos."
  ],
  "cycloid": [
   "¿Por qué aparecen cúspides en la cicloide del borde?",
   "El punto toca el suelo con velocidad instantánea nula."
  ],
  "catenary": [
   "¿Qué parámetro distingue catenarias más tensas y más colgantes?",
   "La tensión horizontal relativa al peso por longitud."
  ],
  "soap": [
   "¿Una superficie mínima significa necesariamente que sea un plano?",
   "No; las condiciones de borde determinan la forma."
  ],
  "width": [
   "¿Anchura constante garantiza distancia constante desde un centro?",
   "No. El triángulo de Reuleaux lo ilustra."
  ],
  "isoperimetric": [
   "Dos figuras tienen igual área. ¿Cuál tiene menor perímetro posible?",
   "El círculo para figuras planas simples."
  ],
  "log-spiral": [
   "¿Qué ángulo permanece constante en una espiral logarítmica?",
   "El de la tangente con la dirección radial."
  ]
 },
 "taylor": {
  "linear": [
   "¿La tangente en cero aproxima igual de bien puntos arbitrariamente lejanos?",
   "No; la curvatura acumulada importa."
  ],
  "matching": [
   "¿Dos funciones con igual valor y primeras dos derivadas en un punto son idénticas?",
   "No. Pueden diferir en órdenes superiores."
  ],
  "famous": [
   "¿Cuál es la primera corrección no lineal en el seno cerca de cero?",
   "Un término cúbico negativo."
  ],
  "convergence": [
   "¿Qué debe hacerse en los extremos de un intervalo de convergencia?",
   "Estudiarlos por separado."
  ],
  "payoffs": [
   "¿Cómo decidir cuántos términos conservar?",
   "Compara una estimación del resto con la tolerancia deseada."
  ],
  "centres": [
   "¿Qué variable pequeña aparece al desarrollar alrededor de a?",
   "La diferencia x − a."
  ],
  "physics": [
   "¿Por qué la aproximación de ángulo pequeño pierde precisión al aumentar la amplitud?",
   "Los términos superiores dejan de ser despreciables."
  ]
 },
 "fourier": {
  "mixing": [
   "¿Cambiar la fase de una componente cambia su frecuencia?",
   "No. Cambia su alineación temporal."
  ],
  "square-wave": [
   "¿Una suma finita de senos continuos reproduce exactamente un salto?",
   "No. Puede aproximarlo con oscilaciones cerca de la discontinuidad."
  ],
  "timbre": [
   "¿Igual frecuencia fundamental garantiza igual timbre?",
   "No. Compara el contenido armónico y su evolución."
  ],
  "coefficients": [
   "¿Por qué la ortogonalidad facilita calcular coeficientes?",
   "Permite aislar cada componente mediante una proyección."
  ],
  "applications": [
   "¿Eliminar frecuencias altas siempre mejora la fidelidad?",
   "No. También puede borrar información real."
  ],
  "epicycles": [
   "¿Qué ocurre al retirar un vector giratorio de la suma?",
   "Desaparece su componente armónica del trazado."
  ],
  "smoothness": [
   "¿Qué rasgo requiere normalmente más armónicos: un cambio suave o una esquina?",
   "La esquina suele necesitar más contenido de alta frecuencia."
  ]
 },
 "sampling": {
  "samples": [
   "¿Cuántos segundos contienen 800 muestras adquiridas a 200 por segundo?",
   "Cuatro segundos de registro."
  ],
  "aliasing": [
   "¿Dos señales continuas distintas pueden coincidir en todas las muestras periódicas?",
   "Sí, por aliasing."
  ],
  "nyquist": [
   "¿Qué frecuencia de Nyquist corresponde a 48 kHz de muestreo?",
   "24 kHz."
  ],
  "bits": [
   "¿Añadir bits por muestra eleva la frecuencia máxima representable por sí solo?",
   "No. Mejora resolución de amplitud; la banda depende del muestreo."
  ],
  "filters": [
   "¿Un filtro digital puede recuperar sin información adicional dos señales ya confundidas por aliasing?",
   "No. La ambigüedad se creó antes."
  ],
  "dft": [
   "¿FFT y DFT son dos espectros físicos distintos?",
   "No. FFT es una familia de algoritmos para calcular la DFT."
  ],
  "moire": [
   "¿Puede aparecer muaré al fotografiar una trama?",
   "Sí, la trama y el muestreo espacial pueden interferir visualmente."
  ]
 },
 "magnetism": {
  "magnets": [
   "¿Dónde terminan las líneas del campo magnético de un imán ideal?",
   "Forman lazos cerrados en el modelo clásico."
  ],
  "currents-fields": [
   "¿Qué pasa al alejarse de un hilo recto largo con corriente fija?",
   "La magnitud del campo disminuye."
  ],
  "magnetic-force": [
   "Si inviertes el signo de la carga manteniendo velocidad y campo, ¿cómo cambia la fuerza?",
   "Se invierte."
  ],
  "faraday": [
   "¿Importa el signo de la variación de flujo?",
   "Sí, la ley de Lenz fija la oposición al cambio."
  ],
  "generators": [
   "¿Un transformador ideal funciona de manera continua con corriente primaria constante?",
   "No produce tensión secundaria sostenida sin flujo variable."
  ],
  "steering": [
   "¿Qué cambia el radio de una trayectoria circular magnética a campo fijo?",
   "El momento perpendicular y la magnitud de la carga."
  ],
  "materials": [
   "¿Todo material atraído por un imán conserva una magnetización fuerte al retirarlo?",
   "No. La respuesta depende del material."
  ]
 },
 "grid": {
  "transmission": [
   "Duplicas corriente a resistencia fija. ¿Cuánto aumenta la pérdida por calentamiento?",
   "Cuatro veces."
  ],
  "ac": [
   "¿Pico y valor eficaz coinciden en tensión sinusoidal?",
   "No. El eficaz es el pico dividido entre raíz de dos."
  ],
  "balance": [
   "¿Energía suficiente durante un día garantiza potencia suficiente en la hora punta?",
   "No. Distingue total energético y capacidad instantánea."
  ],
  "safety": [
   "¿Puede inferirse la protección completa de una instalación solo de su tensión nominal?",
   "No. Corrientes, aislamiento y protecciones cumplen funciones diferentes."
  ],
  "threephase": [
   "¿Qué fracción de periodo separa fases consecutivas de un sistema trifásico equilibrado?",
   "Un tercio."
  ],
  "frequency": [
   "¿Restablecer el equilibrio de potencia es relevante para la frecuencia?",
   "Sí. Un desequilibrio sostenido desvía la dinámica."
  ],
  "ev-charging": [
   "Dos coches cargan al mismo tiempo al mismo nivel de potencia. ¿Qué ocurre con la potencia total demandada?",
   "Se suman ambas potencias."
  ]
 },
 "emwaves": {
  "maxwell": [
   "¿Son las ondas electromagnéticas longitudinales en el modelo de onda plana en vacío?",
   "Los campos son transversales a la propagación."
  ],
  "spectrum": [
   "¿Qué tiene más energía por fotón, radio o ultravioleta?",
   "Ultravioleta por su mayor frecuencia."
  ],
  "polarisation": [
   "¿Girar una antena receptora puede cambiar la señal de una onda polarizada?",
   "Sí. Cambia su alineación con el campo eléctrico."
  ],
  "microwaves": [
   "¿Un punto de baja intensidad garantiza ausencia de energía en toda la cavidad?",
   "No. El patrón espacial puede incluir nodos y máximos."
  ],
  "pressure": [
   "¿Qué cambia entre absorber y reflejar luz en incidencia normal ideal?",
   "La reflexión invierte el momento del fotón y puede transferir más impulso."
  ],
  "radio": [
   "¿Qué se modifica principalmente en FM?",
   "La frecuencia instantánea de la portadora."
  ],
  "arrays": [
   "¿Qué permite cambiar fases relativas en una agrupación de emisores?",
   "Modificar las direcciones de interferencia constructiva y el patrón angular."
  ]
 },
 "semiconductors": {
  "bands": [
   "¿Un material con muchos electrones ligados necesariamente conduce bien?",
   "No. Importa qué estados y portadores están disponibles."
  ],
  "doping": [
   "¿Qué portador es mayoritario en tipo p?",
   "Huecos."
  ],
  "diodes": [
   "¿Un diodo real tiene comportamiento de interruptor perfecto?",
   "No. Presenta caída directa, fugas y límites."
  ],
  "leds": [
   "¿Un fotón azul tiene más o menos energía que uno rojo?",
   "Más, por su mayor frecuencia."
  ],
  "transistors": [
   "¿Un transistor amplifica sin aporte energético del circuito?",
   "No. La señal controla energía suministrada por la alimentación."
  ],
  "solar": [
   "¿Qué diferencia un fotón con energía insuficiente de otro que supera la banda prohibida?",
   "El primero no induce esa transición entre bandas ideal."
  ],
  "moore": [
   "¿Duplicar transistores garantiza duplicar rendimiento de una aplicación?",
   "No. También influyen arquitectura, memoria y consumo."
  ]
 },
 "rotation": {
  "torque": [
   "Duplicas brazo y reduces la fuerza perpendicular a la mitad. ¿Qué ocurre con el momento?",
   "Permanece igual."
  ],
  "center-mass": [
   "¿Puede quedar el centro de masas fuera del material del cuerpo?",
   "Sí, por ejemplo en un anillo."
  ],
  "inertia": [
   "¿Alejar una masa puntual al doble de distancia del eje duplica su inercia?",
   "La cuadruplica por el factor radio al cuadrado."
  ],
  "angular-momentum": [
   "¿Conservar momento angular implica conservar energía cinética rotacional por separado?",
   "No. El trabajo interno puede cambiarla."
  ],
  "flywheels": [
   "Duplicas la velocidad angular con la misma inercia. ¿Qué pasa con la energía?",
   "Se cuadruplica."
  ],
  "rolling": [
   "¿Qué relación vincula rapidez del centro y velocidad angular al rodar sin deslizar?",
   "La rapidez es radio por velocidad angular."
  ],
  "ladder": [
   "¿Basta el equilibrio geométrico de momentos para garantizar que una escalera no resbale?",
   "Comprueba también fuerzas y límite de rozamiento."
  ]
 },
 "gyroscopes": {
  "vector": [
   "¿Invertir el giro manteniendo el eje cambia el vector de momento angular?",
   "Invierte su sentido para giro sobre el mismo eje principal."
  ],
  "precession": [
   "¿Un momento paralelo al momento angular cambia principalmente su dirección?",
   "Cambia principalmente su magnitud."
  ],
  "earth": [
   "¿Precesión terrestre y rotación diaria son lo mismo?",
   "No; tienen movimientos y escalas temporales diferentes."
  ],
  "stability": [
   "¿Cómo distingues estabilidad de una orientación de una prueba perfecta sin perturbación?",
   "Introduce una pequeña desviación y observa si crece."
  ],
  "bikes": [
   "¿Mover el manillar modifica la base de apoyo bajo el centro de masas?",
   "Sí; contribuye al equilibrio dinámico."
  ],
  "gyrotech": [
   "¿Un giróscopo mide directamente posición absoluta en cualquier circunstancia?",
   "No. Mide rotación o aporta referencia de orientación según su diseño."
  ],
  "spin-limit": [
   "¿Qué limita el giro de un planeta débilmente cohesionado?",
   "Compara la aceleración requerida en el ecuador con la gravedad disponible."
  ]
 },
 "complex": {
  "imaginary": [
   "¿Cuánto vale i⁴?",
   "Uno: i² vale −1 y su cuadrado es uno."
  ],
  "complex-plane": [
   "¿Cuál es el módulo de 3 − 4i?",
   "Cinco, la distancia al origen."
  ],
  "rotation": [
   "¿Qué hace multiplicar por −1 en el plano complejo?",
   "Un giro de media vuelta."
  ],
  "euler": [
   "¿Qué ocurre al sumar 2π al argumento de la forma exponencial?",
   "Se obtiene el mismo punto."
  ],
  "roots-unity": [
   "¿Cuántas raíces cúbicas distintas tiene uno?",
   "Tres, separadas por un tercio de vuelta."
  ],
  "winding": [
   "¿Se puede definir el número de vueltas de una curva respecto a un punto que atraviesa?",
   "No mediante el índice ordinario; el punto debe quedar fuera de la curva."
  ],
  "maps": [
   "¿Puede z y su opuesto tener la misma imagen bajo el cuadrado?",
   "Sí, ambos cuadrados coinciden."
  ]
 },
 "linalg": {
  "span": [
   "¿Tres vectores en el plano pueden ser linealmente independientes?",
   "No, la dimensión es dos."
  ],
  "composition": [
   "¿En general AB y BA representan la misma transformación?",
   "No. Cambiar orden cambia la composición."
  ],
  "inverses": [
   "¿Qué indica determinante cero para una matriz cuadrada?",
   "No es invertible."
  ],
  "eigen": [
   "Un vector nulo cumple formalmente Av = λv. ¿Se acepta como autovector?",
   "No. La definición exige vector no nulo."
  ],
  "applications": [
   "¿Qué ocurre si el estado inicial carece de componente en el modo dominante?",
   "Ese modo no domina esa evolución por sí solo."
  ],
  "leastsquares": [
   "¿Minimizar residuos verticales equivale siempre a minimizar distancias perpendiculares?",
   "No. Son criterios de ajuste distintos."
  ],
  "svd": [
   "¿Qué se pierde al descartar valores singulares pequeños?",
   "Parte de la información, a cambio de una aproximación de rango menor."
  ]
 },
 "groups": {
  "symmetries": [
   "¿Cuántos giros distintos conservan un cuadrado incluyendo la identidad?",
   "Cuatro."
  ],
  "combining": [
   "¿Qué operación deshace una simetría?",
   "Su inversa dentro del grupo."
  ],
  "what-is-a-group": [
   "¿Es necesario que todo grupo sea conmutativo?",
   "No. La conmutatividad es una propiedad adicional."
  ],
  "lagrange": [
   "Si el orden de un subgrupo divide al del grupo, ¿se prueba que existe para todo divisor?",
   "No. El teorema da una condición necesaria."
  ],
  "nature": [
   "¿Cómo decidirías si una transformación preserva un patrón con colores?",
   "Debe conservar geometría y colores bajo la equivalencia elegida."
  ],
  "cyclic": [
   "¿Qué elemento genera todas las horas módulo doce por sumas repetidas?",
   "Por ejemplo uno; en general un número coprimo con doce."
  ],
  "burnside": [
   "¿Por qué no basta dividir siempre todas las coloraciones entre el número de simetrías?",
   "Algunas tienen simetrías propias y órbitas menores."
  ]
 },
 "primes": {
  "counting": [
   "¿Los primos tienen separación promedio constante al avanzar?",
   "En general se vuelven menos densos."
  ],
  "gaps": [
   "¿Hay prueba de infinitos pares de primos gemelos?",
   "No se conoce una prueba general."
  ],
  "goldbach": [
   "¿El número dos contradice la conjetura fuerte de Goldbach?",
   "No. La formulación usual trata pares mayores que dos."
  ],
  "riemann": [
   "¿Verificar muchos ceros en la recta crítica demuestra que todos están allí?",
   "No. Falta un argumento para todos los ceros no triviales."
  ],
  "spiral": [
   "¿Una diagonal de la espiral de Ulam puede contener también compuestos?",
   "Sí. Un patrón no garantiza primalidad."
  ],
  "squares": [
   "¿Se puede escribir 13 como suma de dos cuadrados enteros?",
   "Sí: 4 + 9. En cambio 3 no es suma de dos cuadrados, por los restos módulo cuatro."
  ],
  "testing": [
   "¿Por qué probar hasta la raíz cuadrada basta en división de prueba?",
   "En todo producto compuesto alguno de los dos factores no supera la raíz."
  ]
 },
 "topology": {
  "rubber": [
   "¿Una taza con asa y una esfera sin agujeros son topológicamente equivalentes como superficies cerradas idealizadas?",
   "No: difieren en género."
  ],
  "mobius": [
   "¿Qué sucede al cortar longitudinalmente por el centro de una banda de Möbius?",
   "En el caso estándar queda una sola banda más larga."
  ],
  "euler-char": [
   "¿Qué cambia en la característica de Euler al añadir un asa a una superficie orientable cerrada?",
   "Disminuye en dos."
  ],
  "knots": [
   "¿Cortar una cuerda y volverla a pegar es una equivalencia de nudos permitida?",
   "No. Permitirlo destruiría la distinción entre nudos."
  ],
  "hairy-ball": [
   "¿Un campo tangente con una discontinuidad contradice el teorema de la bola peluda?",
   "No. Se requiere continuidad."
  ],
  "gluing": [
   "¿Qué superficie resulta de identificar ambos pares de lados opuestos de un rectángulo sin torsión?",
   "Un toro."
  ],
  "fixedpoint": [
   "¿El teorema de punto fijo afirma que todo punto permanece fijo?",
   "No. Garantiza al menos uno bajo sus hipótesis."
  ]
 },
 "computability": {
  "machines": [
   "¿Una cinta inicialmente vacía impide ejecutar una máquina de Turing?",
   "No. La máquina puede tener transiciones para el símbolo blanco."
  ],
  "programming": [
   "¿Dos reglas distintas para idéntico estado y símbolo siguen siendo deterministas?",
   "No si ambas son aplicables sin criterio adicional."
  ],
  "universal": [
   "¿Universal significa que termina con cualquier entrada?",
   "No. Puede simular programas que no terminan."
  ],
  "halting": [
   "¿Detectar un bucle en un caso particular contradice la indecidibilidad de la parada?",
   "No. El resultado prohíbe un decisor correcto para todos los casos."
  ],
  "beaver": [
   "¿Un límite observado en una búsqueda finita prueba el valor del castor atareado?",
   "No sin descartar rigurosamente competidores posteriores."
  ],
  "automata": [
   "¿Qué hace un autómata finito con una entrada más larga que su número de estados?",
   "Puede repetir estados; eso limita la memoria que distingue."
  ],
  "dominoes": [
   "¿Que el problema general de teselado sea indecidible impide resolver un conjunto concreto?",
   "No. Hay instancias que admiten argumentos directos."
  ]
 },
 "distributions": {
  "random-variables": [
   "¿Pueden dos resultados elementales tener igual valor de la variable aleatoria?",
   "Sí; suma sus probabilidades para la probabilidad de ese valor."
  ],
  "binomial": [
   "¿Qué media tiene una binomial de diez ensayos con probabilidad 0,3?",
   "Tres éxitos."
  ],
  "poisson": [
   "¿Qué media esperas en dos horas si la tasa Poisson constante es cuatro por hora?",
   "Ocho llegadas."
  ],
  "waiting": [
   "¿Cuál es la unidad del parámetro tasa de una espera exponencial?",
   "Inverso de tiempo."
  ],
  "large-numbers": [
   "¿Duplicar el número de observaciones garantiza una media más cercana en esa realización concreta?",
   "No. La garantía es de convergencia bajo hipótesis, no de mejora monótona."
  ],
  "coupons": [
   "¿Por qué el último cupón puede tardar mucho?",
   "En cada intento queda solo un tipo nuevo entre todos los posibles."
  ],
  "records": [
   "¿Qué supuesto permite ignorar empates al contar récords?",
   "Una distribución continua del modelo."
  ]
 },
 "randomwalks": {
  "walk": [
   "Tras tres pasos unitarios desde cero, ¿puedes estar en cero?",
   "No por paridad."
  ],
  "ruin": [
   "Si empiezas en nueve entre barreras cero y diez con pasos justos, ¿qué salida esperas más?",
   "La superior; su probabilidad es 9/10."
  ],
  "brownian": [
   "¿Un paseo aleatorio de media cero tiene desplazamiento siempre cero?",
   "No. Es la media sobre realizaciones."
  ],
  "polya": [
   "¿Retorno casi seguro en dos dimensiones implica retorno en un número pequeño y fijo de pasos?",
   "No."
  ],
  "leads": [
   "¿Estar por delante en la mitad exacta del tiempo es obligatorio en un paseo justo?",
   "No. Justicia no fija las fracciones de una trayectoria."
  ],
  "harmonic": [
   "¿Qué fijan las condiciones de frontera en la solución armónica?",
   "Los valores terminales que se promedian al recorrer el interior."
  ],
  "shuffling": [
   "¿Una sola mezcla de dos mitades alcanza todas las permutaciones de una baraja?",
   "En general no. El mecanismo restringe los órdenes posibles."
  ]
 },
 "markov": {
  "states": [
   "¿Puedes ampliar el estado para modelar dependencia de los dos pasos anteriores?",
   "Sí, guarda la pareja pertinente como nuevo estado."
  ],
  "matrices": [
   "Al aplicar dos transiciones, ¿qué matriz usas bajo una convención consistente?",
   "El cuadrado de la matriz de transición."
  ],
  "longrun": [
   "¿Una distribución estacionaria es siempre única?",
   "No. Clases cerradas diferentes pueden originar varias."
  ],
  "settle": [
   "¿Qué ayuda a evitar oscilaciones persistentes en una cadena finita irreducible?",
   "La aperiodicidad."
  ],
  "absorbing": [
   "¿Basta que exista un estado absorbente para que todos los estados terminen en él?",
   "No. Comprueba accesibilidad y otras clases cerradas."
  ],
  "patterns": [
   "¿Por qué dos patrones de igual longitud pueden tener tiempos de espera distintos?",
   "La superposición de prefijos y sufijos cambia el progreso tras un fallo."
  ],
  "pagerank": [
   "¿Una página con muchos enlaces entrantes tiene necesariamente máximo PageRank?",
   "También importan la importancia y enlaces salientes de quienes la enlazan."
  ],
  "text": [
   "¿Una cadena de orden mayor siempre mejora con muy pocos datos?",
   "No. Puede haber pocas observaciones por contexto."
  ]
 },
 "inference": {
  "hypothesis": [
   "¿Un resultado significativo garantiza un efecto grande?",
   "No. Magnitud, incertidumbre y tamaño muestral son diferentes."
  ],
  "multiple": [
   "Con veinte pruebas independientes al 5 %, ¿es seguro hallar un falso positivo?",
   "No. Aumenta la probabilidad, pero no llega a uno."
  ],
  "regression": [
   "Eliges alumnos por su peor examen y repiten sin intervención. ¿Por qué pueden mejorar de media?",
   "La selección extrema incorpora ruido; aparece regresión a la media."
  ],
  "ab-testing": [
   "¿Cambiar simultáneamente diseño y población entre A y B permite aislar el diseño?",
   "No. Hay confusión entre cambios."
  ],
  "confidence": [
   "¿Un intervalo estrecho corrige una muestra sesgada?",
   "No. Precisión y sesgo son diferentes."
  ],
  "bayesian": [
   "¿Qué ocurre con las odds previas al incorporar evidencia?",
   "Se multiplican por la razón de verosimilitudes."
  ],
  "bootstrap": [
   "¿Un bootstrap ordinario corrige una mala selección de la muestra original?",
   "No. Remuestrea lo observado y hereda sus limitaciones."
  ]
 },
 "statmech": {
  "microstates": [
   "Cuatro monedas dan cuatro caras. ¿Cuántos arreglos ordenados hay con ese resultado?",
   "Solo uno, frente a muchos arreglos mixtos."
  ],
  "boltzmann": [
   "Al aumentar la temperatura, ¿cómo cambia la penalización relativa de energías altas?",
   "Disminuye."
  ],
  "speeds": [
   "¿Rapidez media y velocidad vectorial media son iguales en un gas en reposo global?",
   "No. La segunda puede ser cero y la primera positiva."
  ],
  "equipartition": [
   "¿Se aplica siempre la equipartición clásica a todos los modos a baja temperatura?",
   "No. Efectos cuánticos pueden congelar modos."
  ],
  "einstein": [
   "¿Por qué la transferencia espontánea de calor suele ir del caliente al frío?",
   "Aumenta la multiplicidad conjunta en la dirección típica."
  ],
  "ising": [
   "¿Temperatura alta favorece alineación ferromagnética perfecta?",
   "No. La agitación térmica favorece desorden."
  ],
  "landauer": [
   "¿El límite de Landauer predice el consumo exacto de un ordenador real?",
   "No. Es una cota ideal para una operación específica."
  ]
 },
 "relativity": {
  "speed-limit": [
   "¿Dos observadores inerciales que miden c tienen que coincidir en intervalos de tiempo particulares?",
   "No; las transformaciones relativistas relacionan sus medidas."
  ],
  "time-dilation": [
   "¿Cómo identificas el reloj que mide tiempo propio entre dos sucesos?",
   "Debe estar presente en ambos."
  ],
  "length-contraction": [
   "¿Se contrae la dimensión perpendicular al movimiento en la contracción de Lorentz?",
   "No en la transformación estándar."
  ],
  "simultaneity": [
   "¿Sucesos causalmente conectados pueden invertir su orden entre marcos inerciales?",
   "No para separación temporal o lumínica con orientación temporal preservada."
  ],
  "emc2": [
   "¿Un sistema ligado puede tener menor masa que sus partes libres?",
   "Sí, por la energía liberada en su formación."
  ],
  "doppler": [
   "¿La frecuencia luminosa observada depende solo de la frecuencia emitida?",
   "No. También del movimiento relativo y, en otros contextos, la gravedad."
  ],
  "momentum": [
   "¿Una partícula masiva puede alcanzar c con energía finita?",
   "No en relatividad especial."
  ]
 },
 "spacetime": {
  "diagrams": [
   "¿Qué representa la pendiente de un rayo de luz al usar ct y x con la misma escala?",
   "Tiene magnitud uno."
  ],
  "interval": [
   "¿Qué distingue un intervalo temporal de uno espacial?",
   "Si existe un marco donde los sucesos comparten lugar o comparten tiempo, respectivamente."
  ],
  "cones": [
   "¿Puede una señal luminosa llegar a un punto del borde del cono futuro?",
   "Sí, en la trayectoria nula correspondiente."
  ],
  "velocities": [
   "Una nave avanza a 0,8c y emite luz delante. ¿Qué mide la Tierra para la luz?",
   "c."
  ],
  "twins": [
   "¿La aceleración es suficiente por sí sola para calcular cuánto envejece cada gemelo?",
   "No. Integra el tiempo propio de cada trayectoria."
  ],
  "rocket": [
   "¿Tiempo de la tripulación y del observador terrestre son intercambiables en un viaje relativista?",
   "No; identifica qué reloj mide cada duración."
  ],
  "ladder": [
   "¿Qué mediciones hacen falta para decir que una barra cabe en un instante?",
   "Las posiciones simultáneas de ambos extremos en el mismo marco."
  ]
 },
 "blackholes": {
  "equivalence": [
   "¿Detectar mareas dentro de una cabina pequeña contradice el principio de equivalencia local?",
   "No. Revela variación del campo a través de una región finita."
  ],
  "time": [
   "¿La comparación de relojes depende solo de su altura si también se mueven distinto?",
   "No; intervienen efectos gravitatorios y cinemáticos."
  ],
  "curvature": [
   "¿Por qué un objeto en caída libre local puede no sentir peso?",
   "No hay apoyo que le imponga aceleración propia."
  ],
  "black-holes": [
   "¿Cruzaría un observador en caída un horizonte grande en tiempo propio finito?",
   "Sí en el modelo clásico apropiado."
  ],
  "waves": [
   "¿Una onda gravitacional es una onda sonora en el vacío?",
   "No. Es una perturbación de la geometría espaciotemporal."
  ],
  "orbits": [
   "¿La precesión orbital relativista implica que toda órbita elíptica cierre tras una vuelta?",
   "Al contrario, el periastro puede avanzar."
  ],
  "hawking": [
   "¿Qué agujero negro ideal emite a menor temperatura: uno más o menos masivo?",
   "El más masivo."
  ]
 },
 "cosmology": {
  "olbers": [
   "¿El polvo que absorbe luz resuelve sin más la paradoja del cielo oscuro en un universo eterno estático?",
   "No. El polvo también se calienta y emite."
  ],
  "redshift": [
   "Si z = 2, ¿por qué factor cambió la longitud de onda?",
   "Por tres: el factor es 1 + z."
  ],
  "cmb": [
   "¿Por qué pequeñas variaciones del fondo cósmico son informativas?",
   "Registran fluctuaciones tempranas relacionadas con la formación de estructura."
  ],
  "darkmatter": [
   "¿Una sola curva de rotación demuestra la identidad microscópica de la materia oscura?",
   "No. Informa sobre gravitación; la identidad exige más evidencia."
  ],
  "darkenergy": [
   "¿Una expansión acelerada significa que los átomos se expanden con el universo?",
   "No. Los sistemas ligados no siguen simplemente la expansión global."
  ],
  "nucleosynthesis": [
   "¿Se formó la mayor parte del hierro ordinario durante la nucleosíntesis primordial?",
   "No; los elementos pesados requieren procesos estelares y otros eventos."
  ],
  "geometry": [
   "¿Geometría plana significa necesariamente extensión espacial finita?",
   "No. Geometría local y topología global son diferentes."
  ],
  "fate": [
   "¿Qué observaciones ayudan a distinguir historias futuras de expansión?",
   "Cómo evoluciona la tasa de expansión y la composición efectiva con el tiempo."
  ]
 },
 "infinity": {
  "hilbert": [
   "Si llegan infinitos huéspedes al hotel lleno, ¿qué asignación deja infinitas plazas libres?",
   "Mueve a los antiguos de n a 2n y usa las impares."
  ],
  "countable": [
   "¿Los racionales son numerables pese a ser densos?",
   "Sí. Se pueden enumerar, eliminando repeticiones."
  ],
  "diagonal": [
   "¿Por qué la secuencia diagonal modificada no puede ser la fila cien?",
   "Difiere de ella en la posición cien."
  ],
  "paradoxes": [
   "¿Una suma absolutamente convergente depende del orden?",
   "No para reordenaciones de series reales o complejas."
  ],
  "square": [
   "¿Una biyección entre segmento y cuadrado preserva necesariamente distancias?",
   "No. Cardinalidad y geometría miden cosas diferentes."
  ],
  "cantorset": [
   "¿Medida cero equivale a conjunto numerable?",
   "No. El conjunto de Cantor es un contraejemplo."
  ],
  "cover-rationals": [
   "¿Cubrir un conjunto denso con longitud total pequeña es contradictorio?",
   "No. Densidad y medida describen propiedades distintas."
  ]
 },
 "quantum": {
  "photons": [
   "Duplicar la frecuencia de un fotón, ¿qué efecto tiene sobre su energía?",
   "La duplica."
  ],
  "energy-levels": [
   "¿Dos transiciones diferentes podrían dar igual frecuencia?",
   "Sí si sus diferencias de energía coinciden."
  ],
  "duality": [
   "¿Cambiar el montaje para registrar el camino puede alterar la interferencia?",
   "Sí, al cambiar la coherencia de las alternativas."
  ],
  "uncertainty": [
   "¿La incertidumbre obliga a la partícula a tener posición y momento simultáneamente bien definidos pero desconocidos?",
   "No es lo que afirma la relación de dispersiones."
  ],
  "box": [
   "¿Qué ocurre con la energía fundamental al duplicar el ancho de una caja ideal?",
   "Se reduce a la cuarta parte."
  ],
  "atomsize": [
   "¿Por qué no se minimiza la energía atómica reduciendo el tamaño indefinidamente?",
   "El coste cinético de confinamiento compite con la atracción."
  ],
  "spin": [
   "Tras preparar espín arriba en un eje, ¿otra medición inmediata en el mismo eje repite el resultado idealmente?",
   "Sí si no hay evolución o perturbación intermedia."
  ]
 },
 "periodic": {
  "mendeleev": [
   "¿La tabla moderna ordena principalmente por masa o número atómico?",
   "Por número atómico."
  ],
  "shells": [
   "¿Una capa principal puede contener varias subcapas?",
   "Sí, con distintos tipos de orbital."
  ],
  "filling": [
   "¿Por qué dos electrones en igual orbital deben diferir en espín?",
   "Por el principio de exclusión."
  ],
  "trends": [
   "¿Qué mide la primera energía de ionización?",
   "La energía necesaria para quitar un electrón a un átomo gaseoso neutro en el estado de referencia."
  ],
  "bonds": [
   "¿Electronegatividad y energía de ionización son sinónimos?",
   "No. Una se refiere a atraer densidad en un enlace y la otra a retirar un electrón."
  ],
  "heavy": [
   "¿Por qué el color del oro requiere considerar su estructura electrónica?",
   "Sus transiciones absorben selectivamente parte del visible."
  ],
  "crystals": [
   "¿Diamante y grafito tienen distintas propiedades por tener elementos distintos?",
   "No. Ambos son carbono con estructuras y enlaces diferentes."
  ]
 },
 "chirality": {
  "hands": [
   "¿Rotar una mano izquierda basta para superponerla a la derecha sin deformarla?",
   "No, son imágenes especulares no superponibles."
  ],
  "centres": [
   "¿La ausencia de un carbono tetraédrico con cuatro grupos garantiza aquiralidad?",
   "No. Hay otras formas de quiralidad."
  ],
  "cip": [
   "¿Qué prioridad tiene bromo frente a cloro cuando son los átomos directamente unidos?",
   "Bromo por mayor número atómico."
  ],
  "rs": [
   "¿La etiqueta R determina el sentido de rotación óptica?",
   "No. Configuración y rotación experimental son propiedades distintas."
  ],
  "two": [
   "Dos estructuras con dos centros difieren solo en uno. ¿Son siempre enantiómeros?",
   "En el caso ordinario son diastereómeros, no imágenes especulares completas."
  ],
  "cistrans": [
   "¿Si un carbono del doble enlace tiene dos sustituyentes idénticos admite E/Z?",
   "No para ese doble enlace."
  ],
  "light": [
   "¿Una rotación neta cero prueba mezcla racémica?",
   "No. También puede tratarse de una sustancia aquiral."
  ],
  "medicines": [
   "¿Una diferencia de unión entre enantiómeros basta para concluir una diferencia clínica concreta?",
   "No, exige evidencia adicional."
  ]
 },
 "mechanisms": {
  "arrows": [
   "¿Una flecha electrónica empieza en una carga positiva sin electrones disponibles?",
   "No. Rastrea electrones desde un enlace o un par disponible."
  ],
  "nucleophiles": [
   "¿Toda especie nucleófila debe tener carga negativa?",
   "No. También una especie neutra puede donar un par."
  ],
  "sn2": [
   "¿La inversión geométrica garantiza que cambie siempre la etiqueta R por S?",
   "No necesariamente; las prioridades del producto pueden cambiar."
  ],
  "sn1": [
   "¿La representación de un intermedio y un estado de transición es intercambiable?",
   "No. El primero corresponde a un mínimo local y el segundo a una barrera."
  ],
  "elimination": [
   "¿Cómo distingues sustitución y eliminación al comparar fórmulas estructurales?",
   "Sigue las conexiones y comprueba si aparece un enlace múltiple."
  ],
  "addition": [
   "¿Una adición conserva normalmente la componente pi del enlace que reacciona?",
   "Se consume al formarse nuevas conexiones."
  ],
  "carbonyl": [
   "¿Qué extremo del carbonilo suele tener densidad electrónica parcial mayor?",
   "El oxígeno, por polarización del enlace."
  ],
  "synthesis": [
   "¿Que dos moléculas compartan fórmula permite inferir una única ruta entre ellas?",
   "No. La fórmula por sí sola no determina conectividad ni viabilidad."
  ]
 },
 "spectroscopy": {
  "light": [
   "Si duplicas la longitud de onda, ¿cómo cambia la energía por fotón?",
   "Se reduce a la mitad."
  ],
  "beer": [
   "Dos cubetas con igual muestra tienen distinto recorrido. ¿Darán igual absorbancia?",
   "No; en el régimen ideal es proporcional al recorrido."
  ],
  "ir": [
   "¿Toda vibración es necesariamente intensa en infrarrojo?",
   "No. Importa el cambio de dipolo durante la vibración."
  ],
  "mass": [
   "¿Dos picos con igual masa nominal identifican sin duda la misma estructura?",
   "No. Necesitas más información."
  ],
  "nmr-env": [
   "¿Por qué la simetría puede reducir el número de señales de RMN?",
   "Hace equivalentes entornos de distintos núcleos."
  ],
  "nmr-shift": [
   "¿Qué información aporta el área integrada de señales de protones en condiciones cuantitativas?",
   "Proporciones relativas de protones que contribuyen."
  ],
  "nmr-split": [
   "¿Siempre puedes aplicar n + 1 a cualquier espectro complejo?",
   "No. Requiere vecinos equivalentes y condiciones de primer orden."
  ],
  "solve": [
   "Una propuesta encaja con RMN pero contradice la fórmula molecular. ¿La aceptarías?",
   "No. Debe ser compatible con todas las restricciones fiables."
  ]
 },
 "drugs": {
  "binding": [
   "¿Un receptor ocupado está necesariamente produciendo su respuesta máxima?",
   "No. Depende de la eficacia y del sistema."
  ],
  "affinity": [
   "¿Mayor afinidad garantiza mayor eficacia?",
   "No. Unión y activación se distinguen."
  ],
  "dose": [
   "¿Comparar una dosis aislada revela por sí sola potencia y máximo efecto?",
   "No. Necesitas una curva adecuada."
  ],
  "lipinski": [
   "¿Una excepción a la regla de cinco convierte automáticamente un compuesto en inútil?",
   "No. Es un criterio orientativo."
  ],
  "pk": [
   "¿Vida media y duración del efecto tienen que coincidir?",
   "No. Concentración y respuesta pueden evolucionar de manera distinta."
  ],
  "inhibitors": [
   "¿Un resultado de inhibición in vitro basta para predecir efecto en un organismo?",
   "No. Influyen exposición y contexto biológico."
  ],
  "discovery": [
   "¿Por qué repetir un resultado inicial con otra técnica?",
   "Ayuda a detectar artefactos específicos del primer ensayo."
  ]
 },
 "quantumcomp": {
  "qubit": [
   "Dos estados dan las mismas probabilidades en una base. ¿Son necesariamente idénticos?",
   "No. La fase relativa puede distinguirse en otra base."
  ],
  "gates": [
   "¿Aplicar dos veces Hadamard ideal devuelve el estado inicial?",
   "Sí, su cuadrado es la identidad."
  ],
  "entangle": [
   "¿Una correlación clásica perfecta demuestra entrelazamiento?",
   "No. Hace falta evidencia que descarte la explicación clásica adecuada."
  ],
  "algorithms": [
   "¿Una ventaja cuántica para un problema prueba ventaja para todos?",
   "No. Depende del algoritmo y del problema."
  ],
  "bb84": [
   "¿Por qué comprobar una muestra de errores en distribución cuántica de claves?",
   "Estima perturbaciones del canal bajo el protocolo."
  ],
  "errors": [
   "¿Medir un síndrome necesita revelar directamente el valor lógico protegido?",
   "No. Se extrae información del error compatible con preservar el estado lógico."
  ],
  "shor": [
   "¿La transformada cuántica de Fourier entrega automáticamente toda la tabla de amplitudes?",
   "No. La medición da muestras que el algoritmo debe interpretar."
  ]
 },
 "lasers": {
  "levels": [
   "¿Basta tener átomos excitados para obtener ganancia neta?",
   "No. Compara poblaciones relevantes y pérdidas."
  ],
  "stimulated": [
   "¿Por qué la emisión estimulada puede amplificar el campo incidente?",
   "Añade radiación al mismo modo."
  ],
  "beams": [
   "¿Coherencia y potencia luminosa son la misma propiedad?",
   "No. Coherencia describe relaciones de fase."
  ],
  "applications": [
   "¿Una medición interferométrica determina automáticamente la distancia absoluta sin ambigüedad?",
   "No siempre. Una fase se repite por ciclos."
  ],
  "modes": [
   "¿Cambiar la longitud de la cavidad cambia sus frecuencias resonantes?",
   "Sí, cambia la condición de fase de la vuelta."
  ],
  "interferometry": [
   "¿Una franja oscura significa que ambas fuentes estén apagadas?",
   "No. Puede ser interferencia destructiva local."
  ],
  "focusing": [
   "¿Qué ocurre con el foco limitado por difracción al aumentar apertura efectiva a igual longitud de onda?",
   "En el modelo ideal puede reducirse el tamaño del foco."
  ]
 },
 "nuclear": {
  "nucleus": [
   "¿Dos átomos con igual número másico deben ser del mismo elemento?",
   "No. El elemento lo determina el número de protones."
  ],
  "radiation": [
   "¿Qué conserva la contabilidad en una ecuación nuclear elemental?",
   "Comprueba carga y número de nucleones según el proceso."
  ],
  "half-life": [
   "Si queda un octavo medio de la muestra original, ¿cuántas semividas han transcurrido?",
   "Tres, bajo decaimiento simple sin aportes."
  ],
  "binding": [
   "¿Una mayor energía de enlace por nucleón indica en general mayor ligadura media?",
   "Sí. Compara por nucleón, no solo el total."
  ],
  "fission-fusion": [
   "¿Toda combinación de núcleos libera energía?",
   "No. Compara las energías o masas de los estados inicial y final."
  ],
  "safety": [
   "¿Dos fuentes con igual actividad producen necesariamente igual dosis a una persona?",
   "No. Influyen radiación, geometría, exposición y absorción."
  ],
  "reactor": [
   "¿Qué transformación realiza el generador de una central?",
   "De energía mecánica a eléctrica mediante inducción."
  ]
 },
 "particles": {
  "quarks": [
   "¿Cuál es la carga neta de dos quarks up y uno down?",
   "Uno en unidades de carga elemental: 2/3 + 2/3 − 1/3."
  ],
  "standard-model": [
   "¿Un neutrino es un quark?",
   "No. Pertenece a la familia de leptones."
  ],
  "four-forces": [
   "¿Todos los fermiones elementales experimentan la interacción fuerte?",
   "No; los leptones no tienen carga de color."
  ],
  "antimatter": [
   "¿Aniquilación significa que desaparece la energía del sistema?",
   "No. Se conserva y pasa a otras partículas o radiación."
  ],
  "colliders": [
   "¿Por qué hay que comprobar leyes de conservación además de energía disponible?",
   "Un estado final energéticamente posible puede estar prohibido por otros números cuánticos."
  ],
  "higgs": [
   "¿Ver un pico aislado basta para establecer una partícula nueva?",
   "No. Hay que contrastar fondo, incertidumbre y consistencia de las señales."
  ],
  "tracks": [
   "¿Una partícula neutra deja obligatoriamente una traza curva en un detector magnético?",
   "No. Puede inferirse por interacciones o productos secundarios."
  ]
 }
};
