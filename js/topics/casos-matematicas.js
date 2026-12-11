export const casosMatematicas = {
  "ratios/fractions": {
    "pregunta": "Una jarra contenía 3/4 L. Tras servir dos tercios de lo que había y añadir un cuarto de litro, ¿cuánto contiene?",
    "solucion": "Se sirven 1/2 L y quedan 1/4 L. Añadir 1/4 L deja 1/2 L. La fracción servida tomaba como unidad el líquido inicial.",
    "variante": "Problema de transferencia"
  },
  "powers/roots": {
    "pregunta": "Dos cuadrados tienen áreas de 18 y 8 cm². Se propone que el lado del primero supera al otro en √10 cm. ¿Qué distancia los separa en longitud?",
    "solucion": "Sus lados son 3√2 y 2√2 cm. La diferencia es √2 cm. La raíz de una diferencia de áreas no da la diferencia de longitudes.",
    "variante": "Problema de transferencia"
  },
  "algebra/distributive": {
    "pregunta": "En un patio hay n filas con 7 sillas cada una. Se quitan dos sillas de cada fila y se añade otra fila completa de siete. ¿Cuándo quedan tantas como al principio?",
    "solucion": "Antes había 7n y después 5n+7. Haría falta n=3,5. No hay un número entero de filas con esa propiedad.",
    "variante": "Problema de transferencia"
  },
  "equations/writing-equations": {
    "pregunta": "Una exposición vendió 18 entradas. Las de adulto costaban 8 € y las infantiles 5 €. Recaudó 120 €. ¿Es posible y cuántas eran de adulto?",
    "solucion": "Si todas fueran infantiles se recaudarían 90 €. Faltan 30 €. Cada cambio a adulto aporta 3 €, así que había 10 de adulto y 8 infantiles. La comprobación da 80+40=120.",
    "variante": "Problema de transferencia"
  },
  "geometry/triangle-sum": {
    "pregunta": "En un triángulo un ángulo exterior mide 110° y uno de los dos interiores alejados mide el triple del otro. ¿Cuánto miden los tres interiores?",
    "solucion": "El interior adyacente mide 70°. Los otros suman 110° y guardan razón 3:1. Son 82,5° y 27,5°.",
    "variante": "Problema de transferencia"
  },
  "numbers/divisibility": {
    "pregunta": "Una caja se puede distribuir en bolsas llenas de 6 o de 10 fichas y en ambos casos sobra una ficha. Hay entre 40 y 80. ¿Cuántas hay?",
    "solucion": "Al retirar la ficha que sobra queda un múltiplo común de 6 y 10. Los múltiplos de 30 próximos son 30 y 60; solo 61 cumple el intervalo.",
    "variante": "Problema de transferencia"
  },
  "logic/if-then": {
    "pregunta": "Una norma dice «si una tarjeta tiene vocal por un lado, tiene número par por el otro». Ves las caras A, K, 4 y 7. ¿Qué tarjetas hay que girar para buscar una infracción?",
    "solucion": "A podría ocultar un impar y 7 podría ocultar una vocal. Gira A y 7. La norma permite una consonante con cualquier número y no exige vocal detrás de todo par.",
    "variante": "Problema de transferencia"
  },
  "coding/loops": {
    "pregunta": "Un contador empieza en 2. Mientras sea menor que 15, se duplica y se anota el nuevo valor. ¿Qué queda anotado y por qué termina?",
    "solucion": "4, 8 y 16. La condición se comprueba antes de duplicar; 8 todavía es menor que 15 y la siguiente comprobación con 16 ya falla.",
    "variante": "Problema de transferencia"
  },
  "puzzles/invariants": {
    "pregunta": "Hay once fichas mostrando rojo. Cada jugada obliga a dar la vuelta a exactamente dos fichas, cuyas caras son roja y blanca. ¿Puedes conseguir que todas muestren blanco?",
    "solucion": "El número de rojas cambia en −2, 0 o +2. Empieza impar y siempre queda impar. Cero es par, así que es imposible.",
    "variante": "Problema de transferencia"
  },
  "graphsread/axes": {
    "pregunta": "Una gráfica de barras muestra dos alturas 2 y 4 sobre una línea horizontal que marca 98. Las magnitudes reales son 100 y 102. ¿Qué afirmación cuantitativa respalda la gráfica?",
    "solucion": "La segunda magnitud supera a la primera en 2 unidades, un 2 %. La longitud visible de la barra sí se duplica, pero esa longitud está medida desde 98.",
    "variante": "Problema de transferencia"
  },
  "functions/logarithms": {
    "pregunta": "Un cultivo de cristales parte de 12 g y crece un 25 % por ciclo. Solo se pesa al final de ciclos completos. ¿En cuál llega por primera vez a 30 g?",
    "solucion": "Se exige 1,25ⁿ ≥ 2,5. El umbral real es ln(2,5)/ln(1,25) ≈ 4,11. El primer entero que sirve es 5: tras cuatro ciclos hay unos 29,30 g y tras cinco unos 36,62 g.",
    "variante": "Problema de transferencia"
  },
  "optimization/corners": {
    "pregunta": "Un taller puede producir x e y enteros no negativos con x+y≤5 y 2x+y≤8. Obtiene 3 € por x y 2 € por y. ¿Qué combinación le conviene?",
    "solucion": "Los vértices son (0,0), (4,0), (3,2) y (0,5). Los ingresos son 0, 12, 13 y 10. El máximo, 13 €, se logra en (3,2), que también es entero.",
    "variante": "Problema de transferencia"
  },
  "quadratics/factoring": {
    "pregunta": "Un jardín rectangular tiene 32 m de perímetro y 55 m² de área. ¿Qué dimensiones admite?",
    "solucion": "Los lados suman 16 y multiplican 55. La ecuación x(16−x)=55 da x=5 u 11. Ambos valores describen el mismo jardín con los lados intercambiados.",
    "variante": "Problema de transferencia"
  },
  "inequalities/amgm": {
    "pregunta": "Dos números positivos suman 10. Se pide que su producto alcance 26. ¿Qué le dirías a quien sigue probando parejas?",
    "solucion": "Con números x y 10−x el producto es 25−(x−5)². Su máximo es 25, así que la búsqueda no puede dar 26.",
    "variante": "Problema de transferencia"
  },
  "circles/thales": {
    "pregunta": "Dos puntos A y B distan 10 cm. ¿Dónde puede colocarse C para que el triángulo ACB sea rectángulo en C y AC mida 6 cm?",
    "solucion": "C debe pertenecer a la circunferencia de diámetro AB y a la de centro A y radio 6. Hay dos posiciones simétricas respecto a AB. En ambas BC=8 cm.",
    "variante": "Problema de transferencia"
  },
  "constructions/bisect": {
    "pregunta": "Dos estaciones distan 8 km. Se busca un punto a 5 km de cada una. ¿Hay un solo lugar y a qué distancia de la recta entre estaciones está?",
    "solucion": "Hay dos lugares simétricos en la mediatriz. El punto medio dista 4 km de cada estación. La distancia perpendicular es √(25−16)=3 km.",
    "variante": "Problema de transferencia"
  },
  "origami/doubling": {
    "pregunta": "Un modelo ideal parte de una hoja de 0,12 mm de grosor. Tras cierto número de dobleces su grosor supera 7 mm por primera vez. ¿Cuándo ocurre?",
    "solucion": "Después de cinco dobleces hay 0,12×32=3,84 mm; después de seis hay 7,68 mm. Por primera vez ocurre con seis, suponiendo que cada doblez duplica todas las capas.",
    "variante": "Problema de transferencia"
  },
  "perspective/pinhole": {
    "pregunta": "Dos objetos de la misma altura están a 2 y 6 m de un orificio. Sus imágenes se proyectan sobre la misma pantalla. ¿Qué razón guardan sus alturas proyectadas?",
    "solucion": "Por triángulos semejantes, la altura proyectada es inversamente proporcional a la distancia del objeto al orificio. El cercano da una imagen tres veces más alta.",
    "variante": "Problema de transferencia"
  },
  "conics/ellipse": {
    "pregunta": "Dos focos distan 8 unidades. Una cuerda tensa obliga a que las distancias desde un punto a ambos focos sumen 10. ¿A qué altura sobre el punto medio corta la curva la mediatriz?",
    "solucion": "En la mediatriz las dos distancias son iguales, así que cada una mide 5. Con semidistancia focal 4 la altura es √(25−16)=3. También hay un cruce simétrico debajo.",
    "variante": "Problema de transferencia"
  },
  "trig/soh-cah-toa": {
    "pregunta": "Desde el extremo de una sombra de 12 m el extremo superior de un poste vertical forma 30° con el suelo horizontal. El ojo está a nivel del suelo. ¿Puede el poste medir 12 m?",
    "solucion": "No. Su altura es 12 tan 30° = 4√3 m, unos 6,93 m. Una altura igual a la sombra daría 45°.",
    "variante": "Problema de transferencia"
  },
  "trigid/pythagorean": {
    "pregunta": "Se conoce sen θ=3/5 y que θ está entre 90° y 180°. ¿Qué valor tiene la proyección horizontal del punto correspondiente en el círculo unidad?",
    "solucion": "La proyección es cos θ. Su cuadrado es 1−9/25=16/25 y es negativa en el segundo cuadrante. Vale −4/5.",
    "variante": "Problema de transferencia"
  },
  "polar/parametric": {
    "pregunta": "Un punto pasa por (t²,t) para −2≤t≤2. Otro pasa por (t²,−t) en el mismo intervalo. ¿Dibujan la misma curva y la recorren igual?",
    "solucion": "Ambos dibujan x=y² entre y=−2 e y=2. El primero aumenta y mientras el segundo la disminuye. Mismo conjunto de puntos y orientaciones contrarias.",
    "variante": "Problema de transferencia"
  },
  "maps/greatcircles": {
    "pregunta": "Dos aviones siguen el ecuador de una Tierra esférica de radio R entre longitudes 170° E y 170° O. ¿Qué longitud tiene el arco ecuatorial más corto?",
    "solucion": "El ángulo menor es 20°, no 340°. Es 1/18 de la vuelta y el arco mide πR/9.",
    "variante": "Problema de transferencia"
  },
  "probability/trees": {
    "pregunta": "En una urna hay dos bolas azules y una roja. Se extraen dos sin devolver la primera. Sabiendo que salió al menos una azul, ¿cuál es la probabilidad de dos azules?",
    "solucion": "Siempre sale al menos una azul, porque solo hay una roja. La condición no descarta resultados. La probabilidad de dos azules es (2/3)(1/2)=1/3.",
    "variante": "Problema de transferencia"
  },
  "geoprob/montecarlo": {
    "pregunta": "Un programa eligió puntos uniformemente en un cuadrado de lado 4 centrado en el origen. De 4000 puntos, 800 cayeron en una región. ¿Qué área se estima y puede saberse exactamente con esa muestra?",
    "solucion": "La fracción es 0,2 y el área del cuadrado es 16. El área estimada es 3,2 unidades cuadradas. La muestra finita está sujeta a variación aleatoria.",
    "variante": "Problema de transferencia"
  },
  "decisions/ev": {
    "pregunta": "Dos juegos cuestan lo mismo. A paga siempre 4 fichas. B paga 25 fichas con probabilidad 1/5 y cero si no. ¿Qué puede concluirse sobre el pago medio y el riesgo?",
    "solucion": "A tiene media 4 y B media 5. B ofrece mayor media y puede no pagar nada. Elegir entre ellos requiere saber cómo se valora ese riesgo.",
    "variante": "Problema de transferencia"
  },
  "games/nash": {
    "pregunta": "Dos personas eligen simultáneamente rojo o azul. Si coinciden, cada una gana 1; si difieren, cada una gana 0. ¿Qué parejas de decisiones puras son estables frente a un cambio unilateral?",
    "solucion": "Rojo-rojo y azul-azul. Cambiar solo reduce el pago de 1 a 0. Cuando difieren, cualquiera puede mejorar copiando la elección contraria.",
    "variante": "Problema de transferencia"
  },
  "matching/stable": {
    "pregunta": "Ana prefiere X a Y y Bea prefiere Y a X. X prefiere Ana a Bea e Y prefiere Bea a Ana. ¿Es estable asignar Ana a Y y Bea a X?",
    "solucion": "No. Ana y X se prefieren mutuamente frente a sus asignaciones, por lo que bloquean el reparto. Bea e Y también forman un par bloqueante.",
    "variante": "Problema de transferencia"
  },
  "voting/methods": {
    "pregunta": "Cinco papeletas ordenan A>B>C, cuatro B>C>A y tres C>B>A. ¿Coinciden el ganador por primeras preferencias y el ganador del duelo entre A y B?",
    "solucion": "A lidera primeras preferencias con cinco. En el duelo, B reúne las cuatro que lo ponen primero y las tres C>B>A. Gana B por 7 a 5.",
    "variante": "Problema de transferencia"
  },
  "epidemics/flatten": {
    "pregunta": "Dos curvas de demanda de un servicio tienen igual área semanal. Una supera el aforo el martes y la otra se mantiene debajo toda la semana. ¿Qué diferencia relevante oculta el total?",
    "solucion": "El área informa del volumen total. Para saber si la capacidad basta importa el máximo simultáneo y el tiempo durante el que se supera. A igual área pueden corresponder picos diferentes.",
    "variante": "Problema de transferencia"
  },
  "counting/combinations": {
    "pregunta": "Una clase elige tres delegados entre seis personas y luego nombra a una de esas tres portavoz. ¿Cuántos resultados distintos hay?",
    "solucion": "Hay 20 grupos de tres y tres portavoces posibles por grupo. En total 60 resultados. Equivale a elegir primero al portavoz de seis maneras y luego dos del resto de diez maneras.",
    "variante": "Problema de transferencia"
  },
  "binary/bytes": {
    "pregunta": "Un cartel debe mostrar uno de 130 símbolos distintos con códigos binarios de longitud fija. ¿Sirven siete bits por símbolo?",
    "solucion": "Siete bits dan 128 patrones, dos menos de los necesarios. Ocho dan 256 y son la longitud mínima fija.",
    "variante": "Problema de transferencia"
  },
  "digital/gates": {
    "pregunta": "Una lámpara se enciende exactamente cuando uno solo de dos interruptores está activo. Al cambiar ambos a la vez, ¿puede pasar de encendida a apagada?",
    "solucion": "No. Una pareja distinta pasa a la otra pareja distinta (01 a 10), o una igual a otra igual (00 a 11). La condición de desigualdad se conserva.",
    "variante": "Problema de transferencia"
  },
  "algorithms/searching": {
    "pregunta": "Un archivo contiene cien fichas ordenadas por fecha, pero se busca por apellido. ¿Se puede descartar media lista comparando el apellido buscado con el de la ficha central?",
    "solucion": "No. El orden de los apellidos no está garantizado. Esa comparación no indica en qué mitad estaría. Haría falta ordenar o indexar por apellido.",
    "variante": "Problema de transferencia"
  },
  "crypto/otp": {
    "pregunta": "Dos dados transparentes representan sumas módulo 6. Fijas un valor m y sumas un número uniforme elegido entre 0 y 5. ¿Cambia la distribución del residuo si m pasa de 1 a 4?",
    "solucion": "No. Para cualquier m fijo la suma módulo 6 permuta los seis valores equiprobables. Cada residuo sigue teniendo probabilidad 1/6.",
    "variante": "Problema de transferencia"
  },
  "nim/positions": {
    "pregunta": "Un montón contiene siete fichas. Se quitan una o dos por turno y gana quien retire la última. ¿Qué primer movimiento garantiza victoria con juego perfecto?",
    "solucion": "Quitar una y dejar seis. Para cada jugada del rival, quita lo necesario para que ambas sumen tres. Así se deja tres y luego cero.",
    "variante": "Problema de transferencia"
  },
  "automata/elementary": {
    "pregunta": "Una fila circular de cuatro casillas copia en cada instante el estado que tenía la vecina izquierda. Empieza 1000. ¿Qué patrón hay después de seis pasos?",
    "solucion": "La marca avanza una posición por paso y vuelve al inicio tras cuatro. Seis equivale a dos, así que queda 0010 contando de izquierda a derecha.",
    "variante": "Problema de transferencia"
  },
  "statistics/averages": {
    "pregunta": "Una tienda registra ventas 2, 3, 3 y 12. Divide la mayor en dos facturas de 6 sin cambiar el importe total. ¿Qué ocurre con la media y la mediana por factura?",
    "solucion": "Antes la media era 5 y la mediana 3. Ahora los datos son 2,3,3,6,6; la media baja a 4 y la mediana sigue siendo 3.",
    "variante": "Problema de transferencia"
  },
  "powerlaws/loglog": {
    "pregunta": "Al duplicar x, y pasa de 3 a 24 en un experimento. Si se supone una única ley y=kxᵖ, ¿qué p encaja? ¿Demuestra esa pareja de mediciones la ley para todo x?",
    "solucion": "El cociente 8 exige 2ᵖ=8, luego p=3. Otras funciones no potenciales pueden pasar por los dos puntos.",
    "variante": "Problema de transferencia"
  },
  "vectors/dot-product": {
    "pregunta": "Dos vectores no nulos tienen la misma longitud. ¿Están siempre perpendiculares su suma y su diferencia?",
    "solucion": "El producto escalar de (u+v) con (u−v) vale ‖u‖²−‖v‖²=0. Si u=v o u=−v aparece el vector cero y no hay un ángulo geométrico definido, aunque el producto siga siendo cero.",
    "variante": "Problema de transferencia"
  },
  "graphics/lerp": {
    "pregunta": "Una animación recorre el segmento de (−2,1) a (6,5) a rapidez constante en cuatro segundos. ¿Dónde está a los tres segundos?",
    "solucion": "Ha recorrido 3/4 del desplazamiento (8,4). Suma (6,3) al punto inicial y obtienes (4,4).",
    "variante": "Problema de transferencia"
  },
  "series/arithmetic": {
    "pregunta": "Se numeran los asientos de una fila con enteros consecutivos. Los de los extremos tienen números 14 y 35. ¿Cuál es la suma de todos los números?",
    "solucion": "Hay 22 enteros. Cada pareja de extremos suma 49 y hay once parejas. La suma es 539.",
    "variante": "Problema de transferencia"
  },
  "recursion/recurrences": {
    "pregunta": "Una sucesión cumple aₙ₊₁=2aₙ+1 y a₃=15. ¿Qué a₁ encaja y cómo se comprueba?",
    "solucion": "Retrocede con (aₙ₊₁−1)/2. Obtienes a₂=7 y a₁=3. Al avanzar, 2×3+1=7 y 2×7+1=15.",
    "variante": "Problema de transferencia"
  },
  "graphs/handshake": {
    "pregunta": "Un club tiene siete miembros. Cada uno afirma haber estrechado la mano de exactamente tres compañeros una sola vez. ¿Podrían ser ciertas todas las afirmaciones?",
    "solucion": "La suma de grados sería 21, impar. Cada apretón se cuenta dos veces, así que una suma real debe ser par.",
    "variante": "Problema de transferencia"
  },
  "contfrac/best": {
    "pregunta": "Un engranaje permite razones 7/5 y 10/7. Se busca 1,42 exactamente. ¿Cuál se acerca más y qué error absoluto queda?",
    "solucion": "7/5=1,4, con error 0,02. 10/7 difiere de 71/50 en 3/350, unos 0,00857. La segunda es mejor.",
    "variante": "Problema de transferencia"
  },
  "solids/euler-formula": {
    "pregunta": "Un poliedro convexo tiene doce vértices y veinte caras triangulares. ¿Cuántas aristas exigen los datos y son compatibles entre sí?",
    "solucion": "Cada arista pertenece a dos caras, así que E=20×3/2=30. Además 12−30+20=2; los dos recuentos son compatibles.",
    "variante": "Problema de transferencia"
  },
  "tilings/regular": {
    "pregunta": "Alrededor de un punto se quiere disponer exactamente un cuadrado, un hexágono regular y dos triángulos equiláteros. ¿Queda un hueco?",
    "solucion": "Los ángulos suman 90+120+60+60=330°. Queda un hueco de 30°. Esa configuración no cubre el entorno del punto.",
    "variante": "Problema de transferencia"
  },
  "fractals/dimension": {
    "pregunta": "Una figura ideal consta de nueve copias semejantes a escala 1/4, sin solapamientos relevantes. ¿Su dimensión de semejanza es mayor que uno y menor que dos?",
    "solucion": "Exige 4ᴰ=9. Como 4<9<16, se cumple 1<D<2. D=ln 9/ln 4.",
    "variante": "Problema de transferencia"
  },
  "limits/continuity": {
    "pregunta": "Una función vale (x²−1)/(x−1) para x distinto de 1 y vale k en 1. ¿Hay algún k que permita dibujarla sin salto ni agujero en ese punto?",
    "solucion": "Para x≠1 el cociente es x+1, cuyo límite en 1 es 2. Solo k=2 hace coincidir el valor con el límite.",
    "variante": "Problema de transferencia"
  },
  "derivatives/instantaneous": {
    "pregunta": "Un móvil sigue s(t)=t²−4t en metros. Su posición a los 0 y 4 s coincide. ¿Hubo algún instante en ese intervalo en que estuvo momentáneamente parado?",
    "solucion": "La velocidad es 2t−4. Se anula a los 2 s. Volver a la posición inicial no significa que estuviera parado durante todo el intervalo.",
    "variante": "Problema de transferencia"
  },
  "integrals/definite-integral": {
    "pregunta": "Una corriente eléctrica vale +3 A durante dos segundos y −2 A durante tres segundos. ¿Qué carga neta cruzó una sección y cuánto suman las magnitudes de las cargas desplazadas?",
    "solucion": "La contribución inicial es +6 C y la segunda −6 C. La carga neta es 0 C, mientras las magnitudes suman 12 C.",
    "variante": "Problema de transferencia"
  },
  "numerics/bisection": {
    "pregunta": "Dos mediciones fiables de una función continua dan valores negativos en ambos extremos de un intervalo. ¿Permite eso certificar que no tiene ceros interiores?",
    "solucion": "No. Por ejemplo 1−x² es negativa en −2 y 2, pero se anula en −1 y 1. La ausencia de cambio de signo no descarta raíces.",
    "variante": "Problema de transferencia"
  },
  "diffeq/exponential": {
    "pregunta": "Dos cantidades positivas satisfacen y′=ky con el mismo k constante. Al inicio una vale el triple de la otra. ¿Puede igualarlas la evolución en un instante finito?",
    "solucion": "Ambas se multiplican por el mismo factor exp(kt). El cociente permanece igual a tres.",
    "variante": "Problema de transferencia"
  },
  "populations/msy": {
    "pregunta": "Para una población ideal la ganancia anual antes de extracción es G(N)=N(1−N/100), en las mismas unidades. ¿Puede compensarse indefinidamente una extracción anual de 30 dentro del modelo?",
    "solucion": "La ganancia máxima es 25 cuando N=50, ya que G(N)=25−(N−50)²/100. Una extracción de 30 supera toda ganancia posible.",
    "variante": "Problema de transferencia"
  },
  "multivariable/partials": {
    "pregunta": "En z=x²y se mide la rapidez de cambio al mover solo x cerca de (2,3). ¿Sería igual al mover solo y?",
    "solucion": "La derivada según x es 2xy=12 y según y es x²=4. Las dos mediciones responden a desplazamientos diferentes.",
    "variante": "Problema de transferencia"
  },
  "vectorcalc/work": {
    "pregunta": "Una fuerza constante (2,−1) mueve un objeto desde (0,0) hasta (3,2) por un camino quebrado. ¿Qué trabajo realiza con fuerza en newtons y distancias en metros?",
    "solucion": "Para una fuerza constante basta su producto escalar con el desplazamiento total. W=2×3−1×2=4 J, independiente de los tramos.",
    "variante": "Problema de transferencia"
  },
  "ml/metrics": {
    "pregunta": "Un conjunto contiene 95 casos negativos y cinco positivos. Un clasificador anuncia siempre negativo. ¿Qué diría una exactitud del 95 % y qué ocultaría?",
    "solucion": "Acierta 95 de 100. No detecta ninguno de los cinco positivos: su sensibilidad es cero. El desequilibrio explica la alta exactitud.",
    "variante": "Problema de transferencia"
  },
  "neural/neuron": {
    "pregunta": "Una unidad devuelve 1 si 2x−y>0 y devuelve 0 en cualquier otro caso. En ambas entradas x=1. En la primera y=2 y en la segunda y=1,9. ¿Coinciden las salidas?",
    "solucion": "No. Para x=1,y=2 el valor es cero y la desigualdad estricta falla. Con y=1,9 es 0,1 y la salida es 1.",
    "variante": "Problema de transferencia"
  },
  "curves/catenary": {
    "pregunta": "Un cable ideal cuelga entre apoyos a igual altura sin cargas puntuales. ¿Basta la simetría respecto al centro para afirmar que su perfil es una parábola?",
    "solucion": "No. Muchas curvas son simétricas. Un cable homogéneo bajo su propio peso adopta una catenaria. La ley de cargas determina la ecuación.",
    "variante": "Problema de transferencia"
  },
  "taylor/linear": {
    "pregunta": "Se propone aproximar √4,1 mediante la tangente de √x en x=4. ¿Qué valor se obtiene y queda por encima o por debajo de la raíz exacta?",
    "solucion": "La pendiente en 4 es 1/4. Resulta 2+0,1/4=2,025. Al cuadrarlo se obtiene 4,100625, así que la aproximación está por encima.",
    "variante": "Problema de transferencia"
  },
  "fourier/mixing": {
    "pregunta": "Una señal es sen(2πt)+0,5 sen(6πt), con t en segundos. ¿Se repite cada segundo? ¿Basta medio segundo?",
    "solucion": "Ambos términos vuelven a su fase al cabo de 1 s. Tras 0,5 s los dos invierten signo. La señal en general no se repite a ese plazo.",
    "variante": "Problema de transferencia"
  },
  "sampling/aliasing": {
    "pregunta": "Un sensor toma una muestra por segundo de cos(2πft). Compara las secuencias para f=0,2 Hz y f=1,2 Hz. ¿Puede distinguirlas el registro ideal?",
    "solucion": "En cada entero n los argumentos difieren en 2πn. Los cosenos coinciden en todas las muestras. Sin información adicional no puede distinguirlas.",
    "variante": "Problema de transferencia"
  },
  "complex/rotation": {
    "pregunta": "Un punto complejo inicialmente en 2+i acaba en −1+2i tras multiplicarlo por una constante de módulo uno. ¿Qué constante es?",
    "solucion": "Multiplicar por i transforma a+bi en −b+ai. Da −1+2i, así que se trata de i, un giro de 90°.",
    "variante": "Problema de transferencia"
  },
  "linalg/inverses": {
    "pregunta": "Una transformación lineal envía (1,0) y (0,1) al mismo vector no nulo. ¿Puedes recuperar un único punto de partida a partir de cada imagen?",
    "solucion": "No. La diferencia (1,−1) se envía al vector cero. Dos entradas que difieran en ese vector tienen la misma imagen.",
    "variante": "Problema de transferencia"
  },
  "groups/combining": {
    "pregunta": "En el plano primero reflejas un punto en el eje x y después giras 90° en sentido antihorario. ¿Da igual invertir el orden?",
    "solucion": "Prueba con (1,0). En el orden descrito acaba en (0,1); al girar primero y reflejar después acaba en (0,−1). Las composiciones son distintas.",
    "variante": "Problema de transferencia"
  },
  "primes/gaps": {
    "pregunta": "¿Pueden existir cuatro enteros consecutivos mayores que uno todos compuestos? Presenta un bloque que lo decida.",
    "solucion": "Sí. 24, 25, 26 y 27 son compuestos: divisibles por 2, 5, 2 y 3 respectivamente.",
    "variante": "Problema de transferencia"
  },
  "topology/mobius": {
    "pregunta": "Una hormiga sigue la línea central de una banda de Möbius ideal. Lleva una flecha transversal que transporta sin saltos. ¿Cuántas vueltas hacen falta para volver al punto inicial con la flecha en la orientación inicial?",
    "solucion": "Tras una vuelta regresa al punto pero la orientación transversal se invierte. Tras dos se recupera.",
    "variante": "Problema de transferencia"
  },
  "computability/machines": {
    "pregunta": "Un programa devuelve «sí» si encuentra una coincidencia en una enumeración infinita y sigue buscando en otro caso. ¿Ha decidido la pertenencia para todas las entradas?",
    "solucion": "Reconoce los casos en que aparece una coincidencia. Para decidir debería además detenerse y contestar en los casos negativos.",
    "variante": "Problema de transferencia"
  },
  "distributions/binomial": {
    "pregunta": "Una moneda equilibrada se lanza cuatro veces de forma independiente. ¿Es más probable obtener dos caras que obtener cero o cuatro caras conjuntamente?",
    "solucion": "Dos caras tienen 6 de los 16 patrones. Cero o cuatro tienen dos patrones en total. El primer suceso es tres veces más probable.",
    "variante": "Problema de transferencia"
  },
  "randomwalks/walk": {
    "pregunta": "Un paseo parte de cero y cada paso desplaza exactamente una unidad a derecha o izquierda. ¿Puede estar de nuevo en el origen después de cinco pasos?",
    "solucion": "No. La posición cambia de paridad con cada paso. Tras cinco pasos debe ser impar.",
    "variante": "Problema de transferencia"
  },
  "markov/states": {
    "pregunta": "Dos estados tienen estas reglas: desde A se pasa a B con probabilidad 1 y desde B se elige A o B por mitades. Partiendo de A, ¿dónde puedes estar tras dos pasos y con qué probabilidades?",
    "solucion": "Tras el primero estás en B con seguridad. Desde B el segundo paso deja A o B con probabilidad 1/2 cada uno.",
    "variante": "Problema de transferencia"
  },
  "inference/multiple": {
    "pregunta": "Se realizan tres pruebas independientes sobre tres hipótesis nulas verdaderas, cada una con tasa de falso positivo 0,05. ¿Cuál es la probabilidad de observar al menos uno?",
    "solucion": "La probabilidad de ninguno es 0,95³. El complemento es 1−0,95³=0,142625, aproximadamente 14,3 %.",
    "variante": "Problema de transferencia"
  },
  "infinity/countable": {
    "pregunta": "En una fila infinita de tarjetas están 0,1,2,… y en otra 0,2,4,…. ¿Se pueden emparejar sin que sobre ninguna pese a faltar impares en la segunda?",
    "solucion": "Sí. Empareja n con 2n. Cada tarjeta par tiene exactamente una preimagen y se usa cada tarjeta de la primera fila.",
    "variante": "Problema de transferencia"
  }
};
