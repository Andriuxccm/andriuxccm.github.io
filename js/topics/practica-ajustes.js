// Variantes formales que completan los bancos del tema cuando dos fuentes
// proponían el mismo ejercicio. Cada línea conserva su solución verificable.
export const ajustes = {};
function formales(id, pares) {
  ajustes[id] = {verbales: [], formales: pares.map(([pregunta,solucion])=>({pregunta,solucion}))};
}
formales('finanzas-cuotas', [
  ['Para un saldo de 800 €, un interés del 1 % mensual sobre el saldo y una cuota de 108 € al final de mes, calcula los dos primeros saldos después del pago.','El primer interés es 8 €, y 808−108=700 €. El segundo interés es 7 €, y 707−108=599 €. El interés cambia porque cambia el saldo pendiente.']
]);
formales('ratios--percent-traps', [
  ['Determina r si (1+r)(1−r)=0,96 y 0≤r≤1. Interpreta r como porcentaje.','El producto es 1−r². Por tanto r²=0,04 y la condición de signo selecciona r=0,2. Una subida y una bajada del 20 % dejan el 96 % del valor inicial.']
]);
formales('geometry--angles-lines', [
  ['Dos ángulos adyacentes forman un ángulo llano. Sus medidas son 2x+8° y 3x−3°, con x medido en grados. Determina ambas medidas.','Suman 180°. Entonces 5x+5=180 y x=35. Los ángulos miden 78° y 102°.'],
  ['Una transversal corta dos rectas. Dos ángulos interiores del mismo lado miden 68° y 112°. Decide si puedes concluir que las rectas son paralelas en el plano euclídeo.','68+112=180. El adyacente del segundo mide 68°, igual al primero. Se obtiene un par de ángulos alternos internos iguales, lo que garantiza el paralelismo.']
]);
formales('geometry--transformations', [
  ['Aplica primero (x,y)↦(−x,y) y después (u,v)↦(u+3,v−2) al punto (4,1).','La reflexión da (−4,1). La traslación lleva ese punto a (−1,−1).'],
  ['¿Conmutan una traslación de vector (1,0) y una rotación de 90° antihoraria alrededor del origen? Usa el origen como prueba.','Trasladar primero lleva (0,0) a (1,0), que al girar da (0,1). Girar primero deja fijo el origen y trasladarlo da (1,0). Un punto con resultados distintos basta.']
]);
formales('machines--ramps', [
  ['En un plano inclinado ideal, sin rozamiento y a velocidad constante, expresa F/P en función de la altura h y la longitud L si F es paralela al plano y P es el peso.','La entrada de trabajo F·L coincide con la ganancia de energía P·h. Dividiendo por P·L se obtiene F/P=h/L. Es una razón sin unidades.']
]);
formales('puzzles--backwards', [
  ['Una transformación sobre enteros multiplica por 3 y luego resta 5. ¿Cuáles de 13, 14 y 16 pueden ser resultados?','La entrada debe ser (salida+5)/3 y debe ser entera. Se obtiene 6, 19/3 y 7 respectivamente. Las salidas posibles son 13 y 16.']
]);
formales('graphsread--area', [
  ['En una gráfica v(t), la velocidad pasa linealmente de −4 a +2 m/s entre t=0 y t=6 s. Hallar el desplazamiento y la distancia recorrida.','Cruza cero en t=4. Las áreas triangulares tienen tamaños 4·4/2=8 m y 2·2/2=2 m. El desplazamiento es −8+2=−6 m y la distancia es 8+2=10 m.']
]);
formales('constructions--gauss', [
  ['Según el criterio de Gauss–Wantzel, n debe ser una potencia de 2 por un producto de primos de Fermat distintos. Clasifica los polígonos regulares de 20 y 45 lados usando los primos de Fermat 3 y 5.','20=2²·5 cumple el criterio y se puede construir con regla sin marcas y compás. En 45=3²·5, el primo impar 3 se repite, de modo que el polígono regular de 45 lados incumple el criterio.']
]);
formales('polar--spirograph', [
  ['En la parametrización x(t)=3 cos t+cos(3t), y(t)=3 sen t−sen(3t), ¿qué simetría relaciona los puntos de parámetros t y −t?','Los cosenos conservan su valor y los senos cambian de signo. Por tanto x(−t)=x(t) e y(−t)=−y(t). Los puntos se reflejan en el eje horizontal.']
]);
formales('probability--bayes', [
  ['Si P(A)=1/4, P(B|A)=3/5 y P(B|no A)=1/5, determina P(A|B).','La probabilidad de A y B es (1/4)(3/5)=3/20. Su complemento dentro de B pesa (3/4)(1/5)=3/20. Dividiendo 3/20 entre el total 6/20 queda 1/2.']
]);
formales('decisions--information', [
  ['Los estados E₁ y E₂ tienen igual probabilidad. Los pagos de A son (8,0) y los de B son (3,5). Calcula el valor esperado de conocer el estado antes de elegir.','Sin información ambas acciones valen 4 en media. Con información se escoge A en E₁ y B en E₂, para una media de (8+5)/2=6,5. El valor de la información es 2,5 unidades de pago.']
]);
formales('decisions--bandits', [
  ['Dos brazos tienen medias conocidas 0,7 y 0,4. Una política hace 12 tiradas del primero y 8 del segundo. Calcula el arrepentimiento esperado frente a 20 tiradas del mejor brazo.','Solo cuentan las 8 elecciones del segundo brazo. Cada una pierde 0,7−0,4=0,3 en esperanza. El arrepentimiento esperado es 2,4.'],
  ['Un brazo ha devuelto, en orden, 1, 0, 0 y 1. Calcula la media empírica y su nuevo valor si la siguiente recompensa es 1.','Los cuatro datos suman 2, de modo que la media es 2/4=0,5. Tras la nueva tirada hay tres éxitos en cinco intentos y la media sube a 0,6.']
]);
formales('resonance--coupled', [
  ['En dos osciladores iguales, escribe (4,2) como suma de A(1,1) y B(1,−1).','Al comparar las componentes se obtiene A+B=4 y A−B=2. La suma da 2A=6. Por tanto A=3 y B=1. Hay aportes del modo en fase y del modo en oposición.'],
  ['Para x₁(t)=cos(2t)+cos(4t) y x₂(t)=cos(2t)−cos(4t), aísla las dos frecuencias mediante suma y resta.','La semisuma (x₁+x₂)/2 es cos(2t), y la semidiferencia (x₁−x₂)/2 es cos(4t). Las frecuencias angulares son 2 y 4 rad/s si t está en segundos.']
]);
formales('binary--error-correction', [
  ['Un código binario tiene palabras válidas 00000 y 11111. Determina la distancia mínima y cuántos errores de bit puede corregir con certeza.','Difieren en cinco posiciones. Con hasta dos errores la palabra recibida está más cerca de la original que de la otra. Con tres puede estar más cerca de la incorrecta. Corrige hasta dos errores.'],
  ['Añade un único bit de paridad par a 10110. ¿Detectará este sistema un cambio en dos posiciones distintas de la palabra transmitida?','Hay tres unos, así que se añade un 1 para tener cuatro. Al alterar dos posiciones la paridad sigue siendo par. Tal par de cambios pasa inadvertido.']
]);
formales('binary--negative', [
  ['Interpreta 1001 tanto en binario sin signo como en complemento a dos de cuatro bits.','Sin signo los pesos son 8,4,2,1 y el valor es 9. En complemento a dos el primer peso es −8. El valor es −8+1=−7.']
]);
formales('digital--memory', [
  ['Una memoria dispone de 9 bits de dirección y guarda 4 bits por dirección. ¿Cuántas posiciones y cuántos bytes de datos contiene?','Hay 2⁹=512 direcciones. Con 4 bits por posición hay 2048 bits. Ocho bits forman un byte, de modo que son 256 bytes.']
]);
formales('crypto--vigenere', [
  ['Para el modelo aritmético de Vigenère con A=0,…,Z=25, calcula (23+5) mod 26 y recupera el sumando original restando la clave.','23+5=28 deja resto 2. Al restar la clave da −3, congruente con 23 módulo 26. La vuelta al inicio del alfabeto conserva la inversión.'],
  ['Si se repite una clave de longitud cuatro, ¿qué posiciones del 1 al 12 comparten el desplazamiento de la posición 3?','Los índices difieren en múltiplos de 4. Dentro del intervalo son 3, 7 y 11. Pueden tener letras distintas aunque se use el mismo desplazamiento.']
]);
formales('automata--ant', [
  ['Una hormiga mira al norte en (0,0). En blanco gira a la derecha y en negro a la izquierda, invierte el color y avanza una casilla. Todo es blanco salvo (1,0). Si el este aumenta x y el norte aumenta y, calcula su posición tras dos pasos.','Primero gira al este, oscurece (0,0) y llega a (1,0). Allí gira desde el este hacia el norte, blanquea la casilla y termina en (1,1).'],
  ['En un tablero infinito, tras n pasos unitarios de la hormiga desde (0,0), ¿puede acabar con x+y de paridad opuesta a n?','Cada paso cambia una coordenada en +1 o −1. En ambos casos cambia la paridad de la suma. Partiendo de cero, su paridad tras n pasos coincide siempre con la de n.']
]);
formales('electricity--series', [
  ['R₁=4 Ω y R₂=8 Ω están en serie con una fuente ideal de 18 V. Calcula ambas caídas de tensión.','La resistencia total es 12 Ω y la corriente 1,5 A. Las caídas son 6 V y 12 V. Suman los 18 V de la fuente.'],
  ['Dos resistencias en serie disipan potencias en razón P₁/P₂=3. Si R₂=7 Ω, determina R₁.','La corriente es común. En P=I²R el factor I² se cancela al dividir. Por tanto R₁/R₂=3 y R₁=21 Ω.'],
  ['Tres resistencias positivas en serie tienen R total=32 Ω, R₁=6 Ω y R₂=2R₃. Encuentra las dos desconocidas.','Quedan 32−6=26 Ω. Puesto que R₂+R₃=3R₃, resultan R₃=26/3 Ω y R₂=52/3 Ω.']
]);
formales('electricity--parallel', [
  ['R₁=12 Ω y R₂=4 Ω se conectan en paralelo entre los mismos dos puntos. Calcula I₂/I₁ para una tensión común distinta de cero.','En cada rama I=V/R. Al dividir, la tensión se cancela y queda R₁/R₂=3. La rama de menor resistencia conduce el triple.'],
  ['Una resistencia de 9 Ω en paralelo con una desconocida da 6 Ω en total. Determina la desconocida.','1/R=1/6−1/9=1/18. Así R=18 Ω. El equivalente de 6 Ω es menor que cualquiera de las dos ramas, como corresponde al paralelo.']
]);
formales('control--loops', [
  ['En lazo cerrado, y=2u y u=3(r−y). Halla y/r para una referencia no nula.','Sustituye u para obtener y=6r−6y. Reúne términos: 7y=6r, de modo que y/r=6/7.'],
  ['Define e=r−y. Para r=8, las salidas sucesivas son 5, 9 y 8. Calcula el error con signo en cada muestra.','Los errores son 8−5=3, 8−9=−1 y 8−8=0. El signo negativo de la segunda muestra indica que la salida superó la referencia.']
]);
formales('control--gain', [
  ['En un modelo discreto eₙ₊₁=(1−K)eₙ con e₀ distinto de cero, determina qué ganancias reales reducen la magnitud del error en cada paso mientras sea distinto de cero.','El factor de magnitud es |1−K|. Exigir que sea menor que 1 equivale a −1<1−K<1, es decir, 0<K<2. Para K=1 el error se anula en un paso.']
]);
formales('graphics--splines', [
  ['Una curva de Bézier cuadrática tiene puntos de control P₀=(0,0), P₁=(2,4), P₂=(4,0). Halla su punto en t=1/2 por interpolación sucesiva.','Los puntos medios de los pares consecutivos son (1,2) y (3,2). El punto medio de estos dos es (2,2), que sí pertenece a la curva.']
]);
formales('momentum--bouncy', [
  ['Dos cuerpos se acercan con velocidad relativa de magnitud 8 m/s y tras el choque se separan a 6 m/s en la misma recta. Determina el coeficiente de restitución.','La restitución compara la rapidez relativa de separación con la de acercamiento sobre la línea del choque. El cociente 6/8=0,75 es adimensional.']
]);
formales('viscous--pipes', [
  ['En flujo laminar de Poiseuille, Q es proporcional a r⁴/L. Si se reduce el radio a la mitad y la longitud a la cuarta parte, calcula Q nuevo/Q inicial a igual viscosidad y caída de presión.','El factor por radio es 1/16 y el de la longitud es 4. Su producto es 1/4.'],
  ['Si Q=πr⁴Δp/(8ηL) para un tubo rígido, ¿qué pasa con Δp al duplicar η y triplicar L a caudal Q y radio constantes?','Al despejar, Δp=8ηLQ/(πr⁴). Los otros factores son constantes. Duplicar η y triplicar L multiplica la caída de presión por 6.']
]);
formales('thermo--temperature', [
  ['Si T₁=−40 °C y T₂=20 °C, calcula T₂−T₁ en kelvin y el cociente de las temperaturas absolutas T₂/T₁.','La diferencia es de 60 K. Las temperaturas absolutas son 233,15 K y 293,15 K, así que su cociente es 293,15/233,15≈1,257. El desplazamiento del cero sí importa en un cociente.']
]);
formales('reactions--catalysts', [
  ['Un esquema energético sitúa reactivos en 15, productos en −5 y el máximo de la ruta catalizada en 45 kJ/mol. Calcula las barreras directa e inversa.','Desde los reactivos se asciende 45−15=30 kJ/mol. Desde los productos, 45−(−5)=50 kJ/mol. La diferencia entre ambas barreras refleja los 20 kJ/mol de diferencia entre estados.'],
  ['Una propuesta baja a la mitad la barrera directa y deja fijos los niveles de reactivos y productos. ¿Puede permanecer idéntica la barrera inversa si ambas rutas comparten un único máximo?','La barrera directa disminuye al bajar el máximo. La inversa se mide desde el producto hasta ese mismo máximo y disminuye en la misma cantidad.']
]);
formales('shapes--polar-bonds', [
  ['Dos dipolos de enlace idénticos de módulo μ forman 120°. Calcula el módulo de su suma vectorial.','La ley del coseno para la suma da μ²+μ²+2μ² cos 120°=μ². La raíz positiva es μ.'],
  ['Representa cuatro dipolos de igual módulo mediante los vectores (1,0), (0,1), (−1,0), (0,−1). ¿Cuál es la suma? ¿Qué cambia al retirar el tercero?','Por pares opuestos la suma es (0,0). Si se elimina (−1,0), queda (1,0). Una geometría simétrica solo cancela los dipolos si están presentes los aportes que se compensan.'],
  ['En el modelo de electronegatividad χ, A vale 2,1, B vale 3,3 y C vale 2,7. Ordena AB, AC y BC por diferencia absoluta de electronegatividad.','Las diferencias son 1,2, 0,6 y 0,6. Así AC y BC empatan por debajo de AB. Esto compara enlaces individuales.']
]);
formales('electrochem--electrolysis', [
  ['La semirreacción ideal es M³⁺+3e⁻→M. ¿Cuántos moles de electrones corresponden a 0,040 mol de M?','La proporción es de tres electrones por ion. Multiplica 3·0,040=0,120 mol de electrones.'],
  ['Con Q=It, ¿cómo debe cambiar t si la corriente se divide por cuatro y se quiere mantener la misma carga?','Con Q constante, t=Q/I. Sustituir I por I/4 hace que el tiempo se multiplique por cuatro.']
]);
formales('electrochem--batteries', [
  ['Una pila ideal usa dos pares con potenciales estándar de reducción +0,45 V y −0,20 V. Según el sentido espontáneo estándar, calcula su tensión.','El par de mayor potencial se reduce en el cátodo. E°=0,45−(−0,20)=0,65 V.'],
  ['Dos celdas idénticas ideales de 1,2 V y capacidad 2 Ah se conectan en serie con polaridades aditivas. ¿Qué tensión y capacidad se obtienen?','Las tensiones se suman y dan 2,4 V. Por ambas celdas circula la misma carga, de modo que la capacidad sigue siendo 2 Ah.']
]);
formales('biochem--dna', [
  ['En una doble hélice de ADN con apareamiento canónico, el 18 % del total de nucleótidos es guanina. Halla las fracciones de citosina, adenina y timina.','La citosina también representa el 18 %. Queda el 64 % para adenina y timina en cantidades iguales: 32 % de cada una.']
]);
formales('biochem--energy', [
  ['Dos procesos acoplados tienen ΔG₁=+13 y ΔG₂=−9 kJ/mol por avance. Si un avance del primero se acopla a dos del segundo, calcula ΔG neta.','La suma ponderada es 13+2(−9)=−5 kJ/mol por ciclo definido. El signo indica favorabilidad termodinámica en ese sentido bajo esas condiciones.'],
  ['En ΔG=ΔH−TΔS, usa ΔH=12 kJ/mol y ΔS=0,040 kJ/(mol·K). ¿A qué temperatura cambia de signo ΔG si estos valores permanecen constantes?','Se anula cuando T=12/0,040=300 K. Por debajo predomina el término positivo y por encima el negativo.']
]);
formales('heat--insulation', [
  ['Una pared plana consta de dos capas de igual área con resistencias térmicas de 0,4 y 0,6 K/W. Para una diferencia total de 15 K, calcula la potencia y la caída de temperatura en cada capa en régimen estacionario unidimensional.','Las resistencias en serie suman 1 K/W. La potencia es 15 W a través de ambas capas. Las caídas son 15·0,4=6 K y 15·0,6=9 K.']
]);
formales('solids--fourth-dimension', [
  ['¿Cuántas aristas tiene un hipercubo de dimensión cuatro? Cuenta incidencias entre vértices y aristas.','Tiene 2⁴=16 vértices y cuatro aristas incidentes en cada uno. Al contar extremos se obtiene 64. Cada arista une dos extremos, así que hay 32 aristas.'],
  ['Los vértices del hipercubo unidad tienen coordenadas en {0,1}⁴. ¿Qué distancia separa (0,1,0,1) y (1,1,1,0)?','Difieren en tres posiciones. La suma de los cuadrados de las diferencias es 1+0+1+1=3. La distancia euclídea es √3.']
]);
formales('sampling--aliasing', [
  ['Para fₛ=12 Hz compara las muestras cos(2π·5n/12) y cos(2π·7n/12) con n entero.','7=12−5, así que el segundo argumento es 2πn−2π·5n/12. Por periodicidad y paridad del coseno, ambas secuencias son idénticas. Las muestras solas no distinguen las dos frecuencias.']
]);
formales('semiconductors--diodes', [
  ['En el modelo de diodo con caída directa fija de 0,7 V, una fuente ideal de 3,7 V, un diodo en conducción y R=150 Ω están en serie. Calcula I.','La resistencia recibe 3,7−0,7=3,0 V. La ley de Ohm da I=3,0/150=0,020 A o 20 mA.']
]);
formales('groups--symmetries', [
  ['En un cuadrado, sea r el giro de 90° y s la reflexión en el eje horizontal. Identifica srs, con composición de derecha a izquierda.','Reflejar cambia el sentido del giro y la segunda reflexión devuelve la orientación original de los ejes. Resulta un giro de −90°, es decir, r⁻¹=r³.']
]);
formales('computability--programming', [
  ['Para n natural positivo, un procedimiento sustituye n por la parte entera de n/2 mientras n>1. Justifica por qué siempre termina.','Si n>1, el nuevo entero es al menos 1 y es estrictamente menor que n. Los naturales positivos no admiten una sucesión infinita estrictamente decreciente. Debe alcanzarse 1.']
]);
formales('computability--beaver', [
  ['Sea B(n) el máximo número de pasos que da antes de parar una máquina de n estados, en un modelo fijo sobre cinta en blanco. ¿Por qué un algoritmo que dé tal máximo permitiría decidir la parada en esa cinta?','Cuenta los estados n de la máquina y simúlala hasta B(n) pasos inclusive. Si entonces no ha parado tampoco puede hacerlo más tarde, por definición de máximo. Así decidirías la parada para cualquier máquina de ese modelo sobre cinta en blanco.']
]);
formales('markov--states', [
  ['Una cadena con estados A y B cumple P(A→B)=0,3 y P(B→A)=0. ¿Qué estado es absorbente y cuánto vale P(A→A)?','Desde B no hay salida hacia A, por lo que P(B→B)=1 y B es absorbente. Desde A las probabilidades suman uno, así que P(A→A)=0,7.']
]);
formales('markov--matrices', [
  ['Con distribución fila (0,2; 0,8) y filas de transición (0,5; 0,5) y (0,25; 0,75), calcula la distribución tras un paso.','El peso del primer estado es 0,2·0,5+0,8·0,25=0,3. El segundo es 0,2·0,5+0,8·0,75=0,7. Suman uno.']
]);
formales('periodic--trends', [
  ['Entre Na, Mg y Al, ordena los radios atómicos de mayor a menor según la tendencia general del tercer periodo. Explica qué factor cambia mientras se conserva la capa principal exterior.','El orden es Na>Mg>Al. Aumenta la carga nuclear efectiva sobre los electrones de la misma capa exterior, que se contrae.'],
  ['Los iones F⁻, Na⁺ y Mg²⁺ tienen diez electrones cada uno. Ordénalos por radio creciente.','La carga nuclear es 9, 11 y 12, respectivamente. Con igual número de electrones, el núcleo de mayor carga atrae más la nube. El orden creciente es Mg²⁺, Na⁺, F⁻.']
]);
formales('spectroscopy--mass', [
  ['Dos picos de 35 u y 37 u tienen intensidades relativas 3 y 1. Calcula la masa media isotópica suponiendo igual respuesta del detector.','Los pesos normalizados son 3/4 y 1/4. La media es (3·35+37)/4=35,5 u.']
]);
formales('spectroscopy--nmr-split', [
  ['En el modelo de primer orden, un protón está acoplado a tres protones vecinos equivalentes de espín 1/2 con la misma constante J. Calcula el número de líneas y sus intensidades relativas.','La regla n+1 da cuatro líneas. Las configuraciones de los tres vecinos tienen multiplicidades binomiales 1,3,3,1. Es un cuarteto con esas intensidades ideales.']
]);
