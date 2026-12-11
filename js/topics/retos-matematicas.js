export const retos = {
  "statistics--averages": [
    "Un grupo de 4 personas tarda de media 12 minutos y otro de 6 tarda 7. ¿Cuál es la media de las diez personas?",
    "Convierte las medias en totales: 4·12=48 y 6·7=42. Reparte los 90 minutos entre diez personas. La media conjunta es 9 minutos."
  ],
  "statistics--spread": [
    "Dos sensores dan 4, 6, 8 y 14, 16, 18. ¿Cambian media y desviación típica del mismo modo?",
    "El segundo sensor suma 10 a cada medida. Su media sube de 6 a 16. Las desviaciones respecto a la media siguen siendo −2, 0, 2, por lo que su desviación típica no cambia."
  ],
  "statistics--normal": [
    "Una variable es normal con media 50 y desviación típica 4. ¿Qué proporción aproximada cae entre 46 y 58?",
    "Estandariza: los extremos quedan a −1 y +2 desviaciones. Al 68 % central añade la mitad de la diferencia entre 95 % y 68 %. Aproximadamente 81,5 %."
  ],
  "statistics--sampling": [
    "Dos sondeos usan el mismo método aleatorio y tamaños 250 y 1000. ¿Qué ocurre con el margen aproximado y qué pasa si ambos excluyen un barrio?",
    "Con condiciones comparables el margen aleatorio varía como 1/√n. Cuadruplicar n lo reduce a la mitad. La exclusión sistemática del barrio puede sesgar ambos resultados."
  ],
  "statistics--correlation": [
    "En tres puntos con x=−1, 0, 1 e y=x², ¿un coeficiente de correlación lineal cero significa ausencia de relación?",
    "Las alturas son 1, 0, 1. Los productos de las desviaciones de x e y se cancelan por simetría. La correlación lineal es cero aunque x determina y por completo."
  ],
  "statistics--simpson": [
    "Una escuela aprueba 9/10 en el grupo básico y 40/100 en el avanzado. Otra aprueba 80/100 y 3/10. ¿Cuál gana por grupo y en conjunto?",
    "La primera gana en ambos grupos: 90 % frente a 80 % y 40 % frente a 30 %. Al juntar, obtiene 49/110 frente a 83/110. La segunda tiene más alumnado en el grupo con mayor porcentaje de aprobados."
  ],
  "statistics--zscores": [
    "En dos pruebas, 72 está 12 puntos sobre la media y 85 está 15 sobre la suya. Las desviaciones son 4 y 10. ¿Cuál queda más lejos en unidades típicas?",
    "Calcula z con la distancia a la media dividida por la desviación. Salen 3 y 1,5. El 72 está más lejos respecto de su grupo. Interpretar un percentil exacto exige conocer la distribución."
  ],
  "statistics--bias": [
    "Un cuestionario por internet recibe 10 000 respuestas. ¿Qué dato pedirías antes de generalizar al municipio?",
    "Pregunta cómo se eligieron las personas y quién podía responder. Miles de voluntarios pueden diferir del resto. Para estimar una proporción municipal necesitas una selección o ponderación justificadas."
  ],
  "powerlaws--benford": [
    "Los códigos de una empresa van de 8000 a 8999. ¿Es razonable investigar un fraude porque ningún código tiene 1 como primer dígito?",
    "El primer dígito está fijado por diseño. Las condiciones para usar Benford como referencia fallan. Haría falta modelar cómo se asignan esos códigos antes de interpretar una anomalía."
  ],
  "powerlaws--zipf": [
    "Según un modelo exacto de Zipf, una palabra de rango 5 aparece 240 veces. ¿Qué frecuencia predice para el rango 8?",
    "La frecuencia es C/r. Recupera la constante: C=5·240=1200. Divide por 8: 150 apariciones. En un texto real es una predicción aproximada."
  ],
  "powerlaws--loglog": [
    "Una gráfica doblemente logarítmica es recta. Al cuadruplicar x, y se duplica. ¿Qué exponente sugiere?",
    "Escribe y=Cxᵃ. El cociente entre salidas elimina C y da 4ᵃ=2. Por tanto a=1/2. Un solo par de puntos no confirma por sí solo el modelo."
  ],
  "powerlaws--tails": [
    "Una aseguradora observa un único año sin pagos grandes. ¿Prueba eso que la distribución de pérdidas tiene cola ligera?",
    "No. Una muestra breve puede no contener un suceso raro incluso si su magnitud es decisiva. Compara periodos, frecuencia y tamaño de los extremos y explicita la incertidumbre."
  ],
  "powerlaws--averages": [
    "Los importes son 1, 1, 1, 1 y 96. Un comercio pregunta por el gasto de un cliente típico y por los ingresos por visita. ¿Usarías el mismo resumen?",
    "Ordenados, el dato central es 1. La media es 100/5=20. La mediana describe el centro por orden; el ingreso medio por visita cuenta todos los euros."
  ],
  "powerlaws--richer": [
    "Una urna contiene 2 fichas rojas y 3 azules. Sacas una, la devuelves y añades otra de su color. ¿Qué probabilidad tiene que las dos primeras extracciones sean rojas?",
    "La primera es roja con probabilidad 2/5. Condicionada a ese resultado hay 3 rojas entre 6. Multiplica: 2/5·3/6=1/5. Las extracciones ya no son independientes."
  ],
  "powerlaws--omori": [
    "Si una tasa sigue λ(t)=12/t para t positivo, ¿qué esperas entre los días 2 y 4 comparado con los días 4 y 8?",
    "Integra la tasa en cada intervalo. En ambos sale 12·ln(2), porque el cociente entre extremos es 2. La igualdad es de recuentos esperados, no de recuentos observados obligatorios."
  ],
  "vectors--arrows": [
    "Un mensajero se desplaza de (−2,5) a (4,−3). ¿Cuál fue el desplazamiento y podrías saber la distancia realmente recorrida?",
    "Resta final menos inicial: (6,−8). Su módulo es 10. Esa es la distancia en línea recta; una trayectoria con rodeo puede ser más larga. Sin la ruta solo conoces el desplazamiento."
  ],
  "vectors--adding": [
    "Dos desplazamientos suman (7,−2). Uno es (−3,5). ¿Cuál falta y cómo comprobarlo?",
    "Resta por componentes: (7−(−3),−2−5)=(10,−7). Súmalo al conocido para recuperar (7,−2)."
  ],
  "vectors--dot-product": [
    "Busca todos los vectores (a,2) perpendiculares a (4,−6).",
    "Iguala el producto escalar a cero: 4a−12=0. Sale a=3. Ambos vectores son no nulos, así que el producto nulo caracteriza un ángulo recto."
  ],
  "vectors--matrices": [
    "Una transformación lineal envía (1,0) a (2,1) y (0,1) a (−1,3). ¿Adónde va (3,−2)?",
    "Descompón en 3(1,0)−2(0,1). Combina las imágenes: (6,3)−(−2,6)=(8,−3). El procedimiento depende de que la transformación sea lineal."
  ],
  "vectors--cross": [
    "Un paralelogramo tiene lados u=(2,0,0) y v=(1,3,0). Si reemplazas v por v+4u, ¿cambia el área?",
    "El producto vectorial u×(v+4u)=u×v porque u×u=0. Su módulo sigue siendo 6. En el dibujo solo has deslizado un lado paralelamente a la base."
  ],
  "vectors--lines": [
    "Dos móviles pasan por el origen: A(t)=(t,0) y B(t)=(0,t−2). ¿Chocan?",
    "Las trayectorias se cortan en (0,0), pero A pasa allí en t=0 y B en t=2. Ningún instante satisface simultáneamente ambas coordenadas. Cruce geométrico y encuentro temporal son preguntas distintas."
  ],
  "vectors--combinations": [
    "Quieres formar (5,1) con u=(1,1) y v=(2,0). ¿Qué coeficientes necesitas?",
    "Escribe au+bv=(a+2b,a). La segunda coordenada exige a=1 y la primera da b=2. Comprueba: (1,1)+(4,0)=(5,1)."
  ],
  "graphics--pixels": [
    "Una imagen cuadrada se amplía de 200 a 600 píxeles por lado. ¿Cuántas veces más muestras almacena y cuánta información original añade interpolarla?",
    "El lado se triplica y el número de píxeles se multiplica por nueve. Interpolar estima valores intermedios; sin mediciones nuevas no recupera detalles que no se capturaron."
  ],
  "graphics--colour": [
    "En un canal de intensidad lineal, un fondo vale 100 y una capa opaca al 25 % vale 20. ¿Qué intensidad se ve?",
    "Pondera la capa por su opacidad y el fondo por lo que transmite: 0,25·20+0,75·100=80. El modelo supone intensidades lineales en la misma escala."
  ],
  "graphics--lerp": [
    "Un marcador va de 12 a −4 en línea recta. ¿En qué fracción del recorrido pasa por 2?",
    "Plantea 12+t(−4−12)=2. Obtienes t=10/16=5/8. Está entre cero y uno, así que es interpolación y no extrapolación."
  ],
  "graphics--bezier": [
    "Una Bézier cuadrática tiene alturas de control 0, 8 y 0. ¿Cuál es su altura en t=1/2? ¿Alcanza allí el punto de control central?",
    "Promedia las alturas vecinas: 4 y 4. El segundo promedio da 4. El punto de control tira de la curva y no tiene por qué pertenecer a ella."
  ],
  "graphics--splines": [
    "Dos segmentos de Bézier se unen en el mismo punto con tangentes paralelas del mismo sentido, pero la segunda tiene doble módulo. ¿Qué continuidad puedes asegurar?",
    "Coinciden en posición y dirección geométrica. Con esa parametrización no coinciden las derivadas, por lo que no hay continuidad C¹ en la unión. Igualar los módulos lo resolvería si las direcciones ya coinciden."
  ],
  "graphics--transforms": [
    "En el plano, suma (2,0) a (1,0) y gira 90° en sentido antihorario alrededor del origen. ¿Qué cambia al invertir el orden?",
    "Traslada y gira: (3,0) pasa a (0,3). Gira y traslada: (0,1) pasa a (2,1). El orden importa y el centro de giro debe especificarse."
  ],
  "graphics--projection": [
    "Dos señales idénticas ocupan 30 y 15 píxeles de alto en una cámara ideal. Están de frente. Si la primera está a 8 m, ¿a cuánto está la otra?",
    "Para igual tamaño real y focal, la altura proyectada es inversamente proporcional a la distancia. La mitad de píxeles indica el doble de distancia: 16 m. Sin saber que miden lo mismo la conclusión fallaría."
  ],
  "graphics--shading": [
    "Una superficie difusa tiene normal unitaria (0,1). ¿Por qué no puedes usar directamente (3,4) como dirección de luz en la ley del coseno?",
    "Normaliza la luz dividiendo por 5: (3/5,4/5). El producto escalar con la normal vale 4/5. El 4 sin normalizar no es un coseno ni una fracción de brillo."
  ],
  "series--arithmetic": [
    "En una sucesión aritmética el cuarto término es 14 y el décimo, 38. ¿Cuál es el primero?",
    "Entre las posiciones 4 y 10 hay seis saltos. La diferencia es (38−14)/6=4. Retrocede tres saltos desde 14: a₁=2."
  ],
  "series--geometric": [
    "Una sucesión geométrica real tiene a₁=2 y a₃=18. ¿Queda determinado a₂?",
    "La razón r cumple 2r²=18, así que r puede ser 3 o −3. El segundo término es 6 o −6. Hace falta conocer el signo de la razón para elegir."
  ],
  "series--zeno": [
    "Recorres primero 6 metros y luego un tercio de lo recorrido en el tramo que lo precede. ¿Llegas a 10 metros sumando infinitos tramos?",
    "La razón es 1/3 y su módulo es menor que uno. La suma límite es 6/(1−1/3)=9 metros. Nunca llegas a 10, ni siquiera en el límite."
  ],
  "series--harmonic": [
    "Un compañero afirma que si los términos positivos se acercan a cero, la suma converge. ¿Cómo lo refutarías sin sumar millones de términos?",
    "Usa 1/n. En cada bloque desde n=2ᵏ hasta 2ᵏ⁺¹−1 hay 2ᵏ términos mayores que 1/2ᵏ⁺¹. Cada bloque suma al menos medio y hay infinitos bloques."
  ],
  "series--fibonacci": [
    "Una sucesión sigue Fₙ₊₂=Fₙ₊₁+Fₙ. Solo sabes que F₅=8. ¿Puedes conocer F₆?",
    "No. Con valores iniciales (1,2) aparecen 1,2,3,5,8,13; con (4,0) aparecen 4,0,4,4,8,12. El mismo quinto término admite dos sextos términos."
  ],
  "series--number-e": [
    "A una tasa nominal anual de 1, una unidad se capitaliza n veces por año. ¿Por qué el límite es e y no 2?",
    "Cada periodo multiplica por 1+1/n. Al cabo de un año el factor es (1+1/n)ⁿ. Para n=1 es 2; al aumentar n se capitalizan intereses de periodos anteriores y el límite es e."
  ],
  "series--loans": [
    "Una deuda de 800 crece un 2 % por periodo y se abonan 10 al final del primero. ¿Baja la deuda? ¿Qué pago la dejaría igual?",
    "El interés del periodo es 16 y el saldo antes del pago, 816. Después de pagar 10 quedan 806. Un pago de 16 dejaría el saldo en 800."
  ],
  "series--pi": [
    "En la serie alternada π/4=1−1/3+1/5−…, ¿qué garantiza sobre π detenerse tras el término −1/7?",
    "El siguiente término tiene tamaño 1/9. El error de la suma para π/4 es como máximo 1/9; para π es como máximo 4/9. El término siguiente es positivo, así que la aproximación truncada queda por debajo."
  ],
  "recursion--hanoi": [
    "Tras trasladar 31 veces como mínimo los discos de Hanói con tres postes, ¿cuántos discos había si se siguió la estrategia óptima?",
    "Resuelve 2ⁿ−1=31. Entonces 2ⁿ=32 y n=5. Sin la hipótesis de optimalidad, un número de movimientos podría incluir pasos innecesarios."
  ],
  "recursion--recurrences": [
    "Una regla es aₙ₊₁=2aₙ+3 con a₀=1. ¿Cómo convertirla en una progresión geométrica?",
    "Busca bₙ=aₙ+c. Para que bₙ₊₁=2bₙ debe cumplirse 3+c=2c. Así c=3, b₀=4 y aₙ=4·2ⁿ−3."
  ],
  "recursion--binet": [
    "¿Basta comprobar que rⁿ cumple la recurrencia de Fibonacci para afirmar que rⁿ son sus números?",
    "No. La recurrencia acepta distintas condiciones iniciales. Por ejemplo para r=φ se cumple r²=r+1, pero r⁰=1 difiere de F₀=0 en la convención usual. Hay que combinar soluciones y ajustar ambos valores iniciales."
  ],
  "recursion--collatz": [
    "¿Basta verificar que la iteración de Collatz llega a 1 desde 7 para saber que también llega desde 14? ¿Y desde todos los impares?",
    "Desde 14 el primer paso es 7 y se une a la trayectoria conocida. Eso prueba el caso 14. No establece que todos los impares enlacen con ella."
  ],
  "recursion--steady": [
    "Una cuenta sigue aₙ₊₁=0,75aₙ+12. Si empieza en 60, ¿hacia dónde y de qué manera se acerca?",
    "El equilibrio L cumple L=0,75L+12, luego L=48. La diferencia respecto a 48 se multiplica por 0,75 en cada paso. Parte por encima y se acerca sin cruzarlo."
  ],
  "recursion--counting": [
    "Para cubrir un pasillo 2×n con dominós 1×2, ¿por qué aparece el caso n=0 al calcular el de n=2?",
    "El extremo puede llevar una ficha vertical y dejar longitud n−1, o dos horizontales y dejar n−2. El pasillo vacío tiene una colocación, la vacía. Así para n=2 salen una más una."
  ],
  "recursion--dragon": [
    "Una tira genera 2ⁿ tramos tras n dobleces. Al desplegarla observas 63 cambios de dirección entre tramos consecutivos. ¿Qué n encaja si cada unión cambia la dirección?",
    "Hay un cambio menos que tramos: 64 tramos. Resuelve 2ⁿ=64 y obtienes 6. La conclusión usa la hipótesis de un cambio por unión."
  ],
  "graphs--konigsberg": [
    "Un grafo conexo tiene vértices impares A y B. Añades un camino nuevo de A a B pasando por un vértice nuevo C. ¿Se puede recorrer ahora cada arista una vez y volver al inicio?",
    "A y B ganan un grado cada uno y pasan a ser pares. C tiene grado 2. El grafo sigue conexo y todos los grados son pares, por lo que existe un circuito euleriano."
  ],
  "graphs--handshake": [
    "Una lista de grados de cinco personas es 4, 3, 2, 2, 2. ¿Puede describir amistades mutuas?",
    "La suma es 13. Cada amistad aportaría dos al total, una por extremo. El total debe ser par, así que los datos son imposibles. Una suma par por sí sola tampoco demuestra realizabilidad."
  ],
  "graphs--shortest": [
    "Una red tiene caminos A–B–D de pesos 2 y 8, y A–C–D de pesos 4 y 3. ¿Qué tramo mínimo adicional en C–D hace que ambos empaten?",
    "Los costes son 10 y 7. Para empatar basta añadir 3 al tramo C–D, que pasa de 3 a 6. El primer paso más barato desde A no determina el camino más barato."
  ],
  "graphs--coloring": [
    "Cuatro pruebas forman conflictos en ciclo A–B–C–D–A. ¿Bastan dos franjas? ¿Qué cambia al añadir un conflicto A–C?",
    "Alterna las franjas 1,2,1,2. Al añadir A–C aparece el triángulo A–B–C, que requiere tres colores. La asignación A=1, B=2, C=3, D=2 prueba que tres bastan."
  ],
  "graphs--trees": [
    "Una red conexa con 12 estaciones tiene 12 enlaces sin bucles. ¿Puedes quitar un enlace y conservar la conexión? ¿Cualquiera?",
    "Un árbol generador usa 11 enlaces. El enlace sobrante crea un ciclo. Puedes quitar un enlace de ese ciclo, pero si hay un puente y lo quitas desconectas la red."
  ],
  "graphs--hamilton": [
    "Dos triángulos están unidos por una única arista. ¿Hay un ciclo que visite todos los vértices exactamente una vez?",
    "Para visitar ambos triángulos y regresar habría que cruzar el único enlace dos veces. Un ciclo hamiltoniano no puede hacerlo. Sí puede existir un camino abierto que visite los seis vértices."
  ],
  "graphs--planar": [
    "Un grafo plano conexo con 8 vértices y 12 aristas pierde una arista que separa dos caras distintas. ¿Qué ocurre con las caras?",
    "Inicialmente V−E+F=2 da F=6, incluyendo la exterior. Al quitar esa arista se fusionan dos caras y queda F=5. La conexión se conserva y 8−11+5=2."
  ],
  "graphs--smallworld": [
    "Diez personas forman un ciclo, numeradas de 0 a 9. Añades la amistad 0–5. ¿Todos los pares mejoran estrictamente su distancia?",
    "Ninguna distancia aumenta porque siguen disponibles los caminos antiguos. La de 0 a 5 baja de cinco a uno. La de 1 a 2 ya era uno y no cambia."
  ],
  "contfrac--squares": [
    "Un rectángulo de lados 17 y 5 se cubre extrayendo sucesivos cuadrados máximos. ¿Qué divisiones explican su fracción continua?",
    "17=3·5+2, luego 5=2·2+1 y 2=2·1. Los cocientes dan [3;2,2]. Reconstruye desde el final: 3+1/(2+1/2)=17/5."
  ],
  "contfrac--best": [
    "Tienes que aproximar √2 con 7/5 o 10/7. ¿Cómo eliges la más cercana sin fiarte de una cifra truncada?",
    "7/5=1,4 queda por debajo y 10/7 por encima porque sus cuadrados son 1,96 y 100/49. El punto medio de ambas fracciones es 99/70, cuyo cuadrado es 9801/4900, mayor que 2. Por tanto √2 queda por debajo del punto medio y 7/5 está más cerca."
  ],
  "contfrac--calendars": [
    "Un calendario inventado tiene años de 365 días y el año astronómico dura 365,24. ¿Qué error acumularías en 25 años insertando 6 días extra?",
    "La duración real acumulada por encima de 365·25 es 25·0,24=6 días. Añadir seis elimina el error total del ciclo en este modelo. La colocación de los días importa para el error durante el ciclo."
  ],
  "contfrac--golden": [
    "Una cantidad positiva satisface x=1+1/x. ¿Por qué una calculadora puede dar dos raíces y la fracción continua solo una?",
    "Multiplica por x: x²−x−1=0. Las raíces son (1±√5)/2. La fracción continua con entradas positivas es positiva, así que solo admite la raíz con signo más."
  ],
  "contfrac--roots": [
    "Si (3,2) satisface x²−2y²=1, ¿cómo obtienes otra solución positiva mediante (3+2√2)²?",
    "Desarrolla: 9+12√2+8=17+12√2. La norma se multiplica y sigue siendo 1. Comprueba 17²−2·12²=289−288=1."
  ],
  "contfrac--farey": [
    "Dos corredores han acertado 1 de 2 y 3 de 5 intentos. ¿Qué fracción da su tasa conjunta? ¿Es el promedio simple de ambas tasas?",
    "En conjunto son (1+3)/(2+5)=4/7. El promedio simple sería (1/2+3/5)/2=11/20. La tasa conjunta pondera los grupos por intentos; es la mediante de las fracciones."
  ],
  "contfrac--machines": [
    "Un engranaje da 29 vueltas mientras otro da 12. Si buscas una razón aproximada con denominador 5, ¿qué numerador minimiza el error?",
    "Multiplica 29/12 por 5: 145/12≈12,08. El entero más próximo es 12. Compara 12/5 y 29/12: difieren en 1/60. El resultado depende del límite impuesto al mecanismo."
  ],
  "solids--platonic": [
    "Un poliedro regular convexo tiene tres caras pentagonales en cada vértice. Si hay 12 caras, ¿cuántas aristas y vértices tiene?",
    "Las caras cuentan 12·5=60 incidencias con aristas, dos por arista: E=30. También hay 60 incidencias con vértices, tres por vértice: V=20. Verifica 20−30+12=2."
  ],
  "solids--euler-formula": [
    "Al añadir una diagonal en una cara cuadrada de un cubo sin cambiar su superficie, ¿cómo cambian V, E y F?",
    "No aparece ningún vértice. La diagonal añade una arista y convierte una cara en dos, es decir, añade una cara. V−E+F no cambia."
  ],
  "solids--volume": [
    "Un cono recto y un cilindro tienen igual base circular. El cono tiene doble altura. ¿Qué fracción del volumen del cilindro ocupa?",
    "Usa Vcono=A·2h/3 y Vcil=A·h. Divide y cancela el área y la altura. La razón es 2/3."
  ],
  "solids--slices": [
    "Si un plano corta un cubo sin pasar por aristas ni vértices, ¿puede su sección plana tener ocho lados?",
    "Cada lado de la sección pertenece a una cara distinta, pues la intersección del plano con una cara convexa es como máximo un segmento. El cubo tiene seis caras. Ocho lados son imposibles."
  ],
  "solids--nets": [
    "Una hormiga camina entre vértices opuestos de una caja 1×2×3 sobre la superficie. ¿Cuál de los tres despliegues rectangulares da la menor distancia?",
    "Compara los cuadrados de las distancias: (1+2)²+3²=18, (1+3)²+2²=20 y (2+3)²+1²=26. La menor longitud es √18. No emplees la diagonal espacial."
  ],
  "solids--packing": [
    "En una red cúbica simple de esferas de radio r que se tocan, ¿qué fracción de una celda queda vacía?",
    "La celda tiene lado 2r y contiene una esfera equivalente al reunir sus ocho octavos. Fracción ocupada: (4πr³/3)/(8r³)=π/6. La vacía es 1−π/6."
  ],
  "solids--fourth-dimension": [
    "¿Cuántas aristas incidentes tiene cada vértice de un hipercubo de dimensión 5 y cuántas aristas hay en total?",
    "Un vértice es una cadena de cinco bits; cambiar uno da cinco vecinos. Hay 2⁵=32 vértices. Como cada arista tiene dos extremos, E=32·5/2=80."
  ],
  "tilings--regular": [
    "Seis polígonos regulares idénticos se reúnen sin hueco en un vértice. ¿Qué polígono puede ser?",
    "Cada ángulo debe medir 360°/6=60°. En un polígono regular convexo el ángulo interior es 180°−360°/n. Igualarlo a 60° da n=3: un triángulo equilátero."
  ],
  "tilings--semiregular": [
    "En un vértice ya hay un cuadrado y un hexágono regular. ¿Qué ángulo queda para un solo polígono y cuál podría ser?",
    "Quedan 360°−90°−120°=150°. Resuelve 180°−360°/n=150° y obtienes n=12. Eso comprueba la compatibilidad local; por sí solo no construye una teselación global."
  ],
  "tilings--symmetry": [
    "Una cenefa tiene simetría por deslizamiento: refleja en el eje y traslada 3 cm a lo largo de él. ¿Qué hace aplicar dos veces el mismo movimiento?",
    "Las dos reflexiones se cancelan. La traslación paralela al eje mantiene su sentido en ambas aplicaciones. El resultado es una traslación de 6 cm."
  ],
  "tilings--aperiodic": [
    "Un alumno ve mil baldosas sin detectar repetición y afirma que el mosaico es aperiódico. ¿Qué le falta demostrar?",
    "Un fragmento finito sin repetición visible no excluye periodos más grandes. Para afirmar que esa teselación del plano es aperiódica debe excluir cualquier traslación no nula que la conserve. Para un conjunto aperiódico de piezas la condición afecta a todas sus teselaciones."
  ],
  "tilings--anyquad": [
    "Recorta un cuadrilátero irregular y gira una copia 180° alrededor del punto medio de uno de sus lados. ¿Por qué coincide el lado compartido?",
    "La media vuelta intercambia sus extremos y lleva el lado sobre sí mismo. La copia queda al otro lado. Repetir la construcción alrededor de otros lados permite emparejar bordes y las cuatro esquinas suman 360°."
  ],
  "tilings--escher": [
    "En un motivo por traslación se corta una pieza de área 3 del borde izquierdo de un rectángulo de área 20 y se pega en el derecho. ¿Cuál es el área del motivo y qué condición falta para teselar?",
    "Si se pega sin solaparse con el resto, el área vuelve a 20. Para encajar por traslación la pieza debe desplazarse exactamente por el vector entre lados correspondientes; conservar el área no basta para encajar."
  ],
  "tilings--dominoes": [
    "Un tablero 4×4 pierde dos casillas contiguas de una esquina de la misma fila. ¿Puede cubrirse el resto con dominós? ¿Basta contar colores?",
    "Se elimina una casilla de cada color. Esa cuenta elimina una obstrucción pero no construye el recubrimiento. Coloca un dominó horizontal en las dos casillas restantes de esa fila y otros en parejas horizontales en las demás filas."
  ],
  "fractals--self-similar": [
    "Cada tramo se sustituye por cinco tramos de longitud un cuarto. ¿Cómo cambia la longitud tras tres iteraciones?",
    "En un paso la longitud total se multiplica por 5/4. Tras tres pasos es (5/4)³ veces la inicial, aunque cada tramo mida solo 1/64 del original."
  ],
  "fractals--dimension": [
    "Un objeto autosimilar ideal consta de ocho copias de escala 1/4 con la condición de separación habitual. ¿Qué dimensión de similitud predice?",
    "Resuelve 8(1/4)ᴰ=1. Como 8=2³ y 4=2², sale D=3/2. Sin una hipótesis de separación, el solapamiento puede invalidar su identificación con la dimensión del conjunto."
  ],
  "fractals--logistic": [
    "Con la regla xₙ₊₁=rxₙ(1−xₙ), ¿puede conocerse r si solo observas que x₀=x₁=0?",
    "No. El producto rx₀(1−x₀) vale cero para cualquier r. En cambio, si conoces un paso con x₀ distinto de 0 y 1 puedes despejar r=x₁/[x₀(1−x₀)]."
  ],
  "fractals--butterfly": [
    "Dos estimaciones iniciales difieren en 0,001 y el error se duplica en cada paso. ¿Cuándo alcanzaría 0,032? ¿Es una predicción exacta en cualquier sistema caótico?",
    "Cinco duplicaciones dan 0,001·2⁵=0,032. Es exacto para ese modelo. En un sistema no lineal la tasa de separación puede cambiar y la aproximación deja de valer para errores grandes."
  ],
  "fractals--mandelbrot": [
    "Para z₀=0 y zₙ₊₁=zₙ²+c, compara c=−1 y c=1 sin usar la imagen del conjunto.",
    "Para −1 la órbita alterna 0 y −1 y queda acotada. Para 1 empieza 0,1,2,5 y después crece sin cota. Solo el primer parámetro pertenece al conjunto de Mandelbrot."
  ],
  "fractals--doubling": [
    "Un observador registra 0,2; 0,8; 0,2; 0,8 en una órbita. ¿Le basta para probar que el periodo mínimo es dos?",
    "Con valores exactos y una regla determinista autónoma, volver al mismo estado tras dos pasos garantiza repetir el futuro; los dos estados distintos descartan periodo uno. Con mediciones redondeadas necesitas más información."
  ],
  "fractals--chaosgame": [
    "En el juego del caos del triángulo se elige un vértice y se avanza a mitad de camino. Si eliges siempre el mismo vértice, ¿qué queda del patrón?",
    "La distancia a ese vértice se divide entre dos en cada paso. La órbita converge a él y no recorre el fractal. La regla de contracción sola no obliga a explorar todas las ramas."
  ],
  "fractals--julia": [
    "Para c=0, iteras z↦z². ¿Qué ocurre si el punto inicial tiene módulo 1/2, 1 o 2?",
    "Tras n pasos el módulo es el inicial elevado a 2ⁿ. Dentro del círculo unidad tiende a 0; sobre él permanece 1; fuera crece sin límite. La frontera es el círculo unidad."
  ],
  "fourier--mixing": [
    "Una señal suma dos senos no nulos de 6 y 9 Hz. ¿Cuál es el periodo fundamental de la suma?",
    "Cada término debe completar un número entero de ciclos. En 1/3 de segundo hacen 2 y 3 ciclos. El máximo común divisor es 3 Hz; el periodo fundamental es 1/3 s."
  ],
  "fourier--square-wave": [
    "Una onda cuadrada periódica vale 1 durante la mitad del periodo y −1 durante la otra mitad. Si añades 3 a toda la señal, ¿qué coeficientes cambian?",
    "El promedio pasa de 0 a 3. Al sumar una constante solo cambia el término constante, porque todos los senos y cosenos de frecuencia no nula tienen promedio cero en un periodo completo."
  ],
  "fourier--timbre": [
    "Dos instrumentos tienen parciales de frecuencias 200, 400 y 600 Hz. ¿Basta esa lista para afirmar que suenan igual?",
    "No. Pueden diferir las amplitudes relativas, las fases y la evolución temporal, como el ataque. Un instrumento con el segundo parcial mucho más fuerte puede tener un timbre distinto aunque compartan frecuencias."
  ],
  "fourier--coefficients": [
    "Si f(t)=2+3cos(t)−4sen(t), calcula el promedio de f(t)sen(t) en un periodo y recupera el coeficiente seno.",
    "Los promedios de sen(t) y de cos(t)sen(t) son cero. El de sen²(t) es 1/2. Queda −2; con la convención f=a₀/2+Σ(aₖcos kt+bₖsen kt), multiplica por dos para obtener b₁=−4."
  ],
  "fourier--applications": [
    "Dos modos de temperatura decaen como exp(−k²t) para k=1 y k=3. Si sus amplitudes iniciales son iguales, ¿cuál queda en mayor proporción al cabo de t=1?",
    "Las proporciones son exp(−1) y exp(−9). Al dividir la segunda entre la primera obtienes exp(−8). El modo de mayor frecuencia se atenúa más deprisa."
  ],
  "fourier--epicycles": [
    "Suma dos flechas complejas que giran en sentidos opuestos: exp(it)+exp(−it). ¿Qué trayectoria sigue la punta?",
    "Escribe las partes real e imaginaria. Los senos se cancelan y los cosenos se suman, dando 2cos(t) real. La punta recorre de ida y vuelta el segmento entre −2 y 2."
  ],
  "fourier--smoothness": [
    "Dos señales tienen amplitudes que decaen respectivamente como 1/n y 1/n². A igualdad de escala, ¿cuál conserva más energía en armónicos altos?",
    "La energía de cada modo es proporcional al cuadrado de su amplitud. Comparas 1/n² y 1/n⁴. Para n grande la primera deja más energía en la cola y suele exigir más términos para el mismo error cuadrático."
  ],
  "sampling--samples": [
    "Un sensor toma 80 muestras por segundo en el intervalo desde t=0 incluido hasta t=2 excluido. ¿Cuántas recoge y qué cambia al incluir el instante final?",
    "Los índices van de 0 a 159. Son 160 muestras. Si también recoges la de t=2 aparece el índice 160: hay 161 muestras para 160 intervalos."
  ],
  "sampling--aliasing": [
    "A 100 muestras por segundo, ¿por qué cos(2π·90t) y cos(2π·10t) pueden producir las mismas muestras?",
    "En t=n/100, el ángulo de la primera es 2πn−2π·10n/100. El coseno no distingue esa resta de vueltas completas del ángulo de la segunda. Sin más hipótesis no identificas la señal."
  ],
  "sampling--nyquist": [
    "¿Garantizan 20 muestras por segundo recuperar cualquier seno de 10 Hz con fase desconocida?",
    "No. Por ejemplo sen(2π·10t) se anula en todos los instantes t=n/20. Para una garantía sin ambigüedad en la frecuencia límite usa una banda estrictamente inferior a la mitad de la tasa o una tasa mayor."
  ],
  "sampling--bits": [
    "Una grabación mono sin comprimir registra 8000 muestras/s y 8 bits por muestra. ¿Cuánto ocupan 30 s sin cabeceras?",
    "Hay 240 000 muestras. A ocho bits cada una resultan 1 920 000 bits, es decir, 240 000 bytes. Añadir un segundo canal idénticamente codificado duplica el tamaño."
  ],
  "sampling--filters": [
    "Un sensor entrega la media de cada pareja de muestras consecutivas. Su señal alterna entre 1 y −1. ¿Qué ocurre si a todas las muestras les sumas 3?",
    "Las parejas alternantes promedian 0. Al sumar 3 cada pareja 4 y 2 promedia 3. El filtro conserva el nivel constante y cancela esa alternancia, salvo el tratamiento del borde."
  ],
  "sampling--dft": [
    "Tomas N=50 muestras a 200 Hz. ¿Qué separación hay entre frecuencias de la DFT y qué cambiaría al tomar 100 a la misma tasa?",
    "El intervalo observado es N/200 segundos en la convención de ventana periódica. La separación es 200/N: 4 Hz o 2 Hz. Tomar más tiempo afina la rejilla sin elevar la frecuencia de Nyquist."
  ],
  "sampling--moire": [
    "Dos rejillas paralelas tienen 10 y 11 rayas por centímetro. ¿Qué distancia separa sus coincidencias si parten alineadas?",
    "La fase relativa gana una vuelta por centímetro, la diferencia de frecuencias espaciales. La envolvente se repite cada centímetro aunque las rayas individuales estén mucho más juntas."
  ],
  "complex--imaginary": [
    "¿Puede ser real y negativo el cuadrado de un complejo con partes real e imaginaria ambas no nulas?",
    "Desarrolla (a+bi)²=a²−b²+2abi. Para que sea real necesitas 2ab=0. Si ambas partes son no nulas, la parte imaginaria no desaparece. Los imaginarios puros no nulos sí dan un cuadrado negativo."
  ],
  "complex--complex-plane": [
    "Los puntos z=1+2i y w=5−2i son extremos de un segmento. ¿Cuál es su punto medio y cuánto dista de cada extremo?",
    "La media (z+w)/2=3. La diferencia hasta z es 2−2i y su módulo es √8. Hasta w resulta el mismo módulo. La media compleja promedia ambas coordenadas."
  ],
  "complex--rotation": [
    "Al multiplicar por −1+i, ¿hay solo un giro? ¿Cómo revertir toda la transformación?",
    "El módulo del factor es √2 y su argumento es 135°. Se gira y se amplía. Para invertir multiplica por 1/(−1+i)=(−1−i)/2, que deshace escala y ángulo."
  ],
  "complex--euler": [
    "¿Por qué exp(iπ/3) y exp(i·7π/3) dan el mismo punto? ¿Ocurre lo mismo con sus exponentes como números?",
    "Los ángulos difieren en 2π. Euler da el mismo coseno y seno, así que las exponenciales coinciden. Los exponentes siguen siendo distintos. Recuperar un ángulo exige escoger una rama."
  ],
  "complex--roots-unity": [
    "¿Cuántos complejos satisfacen a la vez z⁶=1 y z⁹=1?",
    "Como z es no nulo, divide z⁹ por z⁶ y obtén z³=1. A la inversa, toda raíz cúbica satisface ambas ecuaciones. Hay tres, igualmente espaciadas."
  ],
  "complex--winding": [
    "La imagen de una curva cerrada por un polinomio pasa exactamente por cero. ¿Puedes usar sin ajustes el número de vueltas alrededor de cero para contar raíces interiores?",
    "No. Hay una raíz sobre la curva y el índice alrededor de un punto de la propia trayectoria no está definido. Debes elegir otro contorno sin ceros y decidir qué región quieres contar."
  ],
  "complex--maps": [
    "Bajo z↦1/z, ¿adónde van los puntos de módulo 2 y qué ocurre con sus argumentos?",
    "Escribe z=2exp(iθ). Su inverso es (1/2)exp(−iθ). La circunferencia de radio dos pasa a radio medio y los argumentos cambian de signo. El origen no pertenece al dominio."
  ],
  "linalg--span": [
    "¿Forman base del plano (1,2), (2,4) y (0,1)? ¿Generan el plano?",
    "El segundo es el doble del primero, así que el conjunto es dependiente y no es una base. El primero y el tercero sí son independientes y sus combinaciones alcanzan cualquier punto. Por tanto los tres generan el plano."
  ],
  "linalg--composition": [
    "A refleja respecto del eje x y B proyecta sobre el eje y. ¿Conmutan estas dos transformaciones aunque no conmute todo par de matrices?",
    "Para (x,y), B tras A da (0,−y). A tras B produce también (0,−y). Como ocurre para todo vector, conmutan. Un ejemplo donde el orden importa no impide que algunos pares conmuten."
  ],
  "linalg--inverses": [
    "Una matriz 2×2 tiene dos filas iguales. ¿Puede el sistema Ax=b tener exactamente una solución para algún b?",
    "El rango es a lo sumo uno. Si b exige valores diferentes para las mismas filas, hay contradicción. Si es compatible, al menos una variable queda libre. Nunca hay solución única."
  ],
  "linalg--eigen": [
    "La matriz identidad deja todos los vectores donde estaban. ¿Cuántos autovalores distintos y cuántas direcciones propias tiene en el plano?",
    "Para cada vector no nulo v se cumple Iv=v. El único autovalor es 1, pero toda dirección es propia. El vector cero satisface la igualdad sin contar como autovector."
  ],
  "linalg--applications": [
    "Una matriz de transición intercambia dos poblaciones cada año, sin pérdida. ¿Tener un estado estacionario garantiza que se alcance desde cualquier inicio?",
    "El reparto mitad y mitad es estacionario. Desde (1,0) se alterna con (0,1) indefinidamente. Una dirección propia de autovalor 1 da un estado fijo, no la convergencia de todos los estados."
  ],
  "linalg--leastsquares": [
    "Deseas ajustar una sola constante a los valores 0, 0 y 9. ¿Qué cambia al minimizar errores absolutos en vez de cuadrados?",
    "Para cuadrados el mínimo se alcanza en la media, 3. Para errores absolutos se alcanza en la mediana, 0. Comprueba los objetivos: 0 da menor suma absoluta, mientras que 3 da menor suma cuadrática."
  ],
  "linalg--svd": [
    "Una matriz diagonal tiene entradas 5, 2 y 0. Si solo conservas un valor singular, ¿cuál es el error de Frobenius de la aproximación truncada?",
    "Conserva el 5. La diferencia es diagonal con 0,2,0. Su norma de Frobenius es la raíz de la suma de cuadrados, es decir, 2. El rango original es dos."
  ],
  "groups--symmetries": [
    "Un cuadrado tiene una esquina marcada. ¿Qué simetrías del cuadrado siguen conservando la figura marcada?",
    "El vértice marcado debe quedar fijo. Sirven la identidad y la reflexión por la diagonal que pasa por él. Las demás simetrías lo envían a otra esquina. Quedan dos."
  ],
  "groups--combining": [
    "Si ejecutas primero A y luego B, ¿en qué orden aplicas sus inversas para volver? Pruébalo con sumar 2 y después multiplicar por 3.",
    "Con entrada x terminas en 3(x+2). Divide primero por 3 y resta luego 2. En general se deshace antes la última operación. Cambiar el orden daría (3x+6−2)/3, que no es x."
  ],
  "groups--what-is-a-group": [
    "Los enteros no negativos con suma poseen identidad y operación asociativa. ¿Qué axioma falta para ser grupo?",
    "Para 1 haría falta un entero no negativo que sumado dé cero. Su inverso aditivo sería −1, fuera del conjunto. Comprobar la operación exige comprobar también dónde vive el inverso."
  ],
  "groups--lagrange": [
    "Un grupo tiene 15 elementos. ¿Puede tener un elemento de orden 4? ¿Dice Lagrange que necesariamente haya uno de orden 15?",
    "El subgrupo generado por un elemento de orden 4 tendría tamaño 4, que no divide 15. Es imposible. Lagrange por sí solo da una condición necesaria y no demuestra existencia para cada divisor."
  ],
  "groups--nature": [
    "Una foto de una flor parece simétrica al girarla 72°. Si un pétalo está dañado, ¿la rotación sigue siendo simetría exacta del objeto fotografiado?",
    "No si la marca cambia de lugar. Puede seguir siendo una buena simetría aproximada del modelo de flor ideal. Hay que declarar si se modelan las marcas y qué precisión se exige."
  ],
  "groups--cyclic": [
    "En el reloj de 18 posiciones avanzas siempre 6. ¿Qué posiciones alcanzas desde 1 y por qué no pasas por 2?",
    "Las posiciones son 1,7,13 y de nuevo 1. Los desplazamientos forman el subgrupo de múltiplos de 6 módulo 18. Todos tus estados son congruentes con 1 módulo 6."
  ],
  "groups--burnside": [
    "Pintas cada extremo de una varilla de rojo o azul y puedes darle media vuelta. ¿Cuántas coloraciones distintas hay según Burnside?",
    "La identidad fija las cuatro asignaciones. Intercambiar extremos solo fija las dos monocromas. Promedia (4+2)/2=3. Equivalen a rojo-rojo, azul-azul y una de cada color."
  ],
  "primes--counting": [
    "¿Por qué un modelo que aproxima la densidad de primos por 1/ln x no sirve para decidir si un entero concreto es primo?",
    "La densidad estima frecuencia en un rango grande; no comprueba divisibilidad de un número. Por ejemplo 100 y 101 dan casi la misma predicción de densidad y solo 101 es primo. Para decidirlo prueba divisores primos hasta √101."
  ],
  "primes--gaps": [
    "¿Por qué los cinco enteros 6!+2 hasta 6!+6 son compuestos? ¿Demuestra eso que no hay más primos después?",
    "Para cada k entre 2 y 6, k divide a 6! y a 6!+k. El número es mayor que k y tiene un divisor propio. Solo describes ese bloque finito; no impides primos posteriores."
  ],
  "primes--goldbach": [
    "Un programa encuentra dos primos que suman cada número par de 4 a un millón. ¿Qué prueba exactamente?",
    "Para ese intervalo, si el programa y sus verificaciones son correctos, exhibe un testigo para cada caso. Un par mayor queda fuera. Para la afirmación universal hace falta un argumento que alcance todos los pares permitidos."
  ],
  "primes--riemann": [
    "En la identidad de Euler para ζ(s), ¿por qué aparece una contribución de 1/36 cuando s=2?",
    "El término buscado corresponde al entero 6: 1/6². Factoriza 6=2·3. Elige 1/2² en el factor del primo 2 y 1/3² en el de 3, y unos en el resto. La factorización única da una sola contribución."
  ],
  "primes--spiral": [
    "Un polinomio con coeficientes enteros da un primo p al evaluarlo en a. ¿Qué puedes decir del valor en a+p?",
    "Como a+p es congruente con a módulo p, el valor vuelve a ser múltiplo de p. Si su valor absoluto supera p es compuesto en valor absoluto. La regularidad en una diagonal no garantiza primos para siempre."
  ],
  "primes--squares": [
    "Si un entero deja resto 3 módulo 4, ¿puede ser suma de dos cuadrados? ¿Basta dejar resto 1 para garantizarlo para cualquier entero?",
    "Los cuadrados dejan resto 0 o 1, así que sus sumas no dan 3. El resto 1 solo no basta para enteros compuestos: 21 no es suma de dos cuadrados, como compruebas con 0,1,4,9,16. Para primos hay un teorema más fuerte."
  ],
  "primes--testing": [
    "Para probar por división que 221 es primo o compuesto, ¿hasta dónde hace falta llegar?",
    "√221 está entre 14 y 15. Prueba los primos hasta 13. Como 221=13·17 es compuesto. Más allá de la raíz, cualquier divisor tendría pareja menor ya examinada."
  ],
  "topology--rubber": [
    "¿Son homeomorfos un segmento cerrado y una circunferencia? Intenta distinguirlos sin medir longitudes.",
    "Quita un punto interior al segmento. El resto queda desconectado. En la circunferencia quitar cualquier punto deja un arco conectado. Un homeomorfismo conservaría esa propiedad al retirar puntos correspondientes, así que no existe."
  ],
  "topology--mobius": [
    "Una tira se cierra tras darle dos medias vueltas. ¿Cuántas componentes tiene su borde y cómo lo comprobarías sin cortarla?",
    "Dos medias vueltas son una vuelta completa: el borde superior vuelve al superior y el inferior al inferior. Hay dos componentes. Seguir uno de los bordes con un lápiz permite comprobar que no recorre el otro."
  ],
  "topology--euler-char": [
    "Una superficie cerrada orientable conexa de género g tiene χ=2−2g. Si una triangulación tiene 10 vértices, 36 aristas y 24 caras, ¿qué género resulta?",
    "Calcula χ=10−36+24=−2. Resuelve 2−2g=−2, así que g=2. Sin las hipótesis de orientabilidad, conexión y ausencia de borde no podrías usar esa fórmula tal cual."
  ],
  "topology--knots": [
    "Dos diagramas de nudo tienen el mismo número de tricoloraciones. ¿Basta para concluir que representan el mismo nudo?",
    "Un invariante igual es compatible con equivalencia, pero no la prueba si el invariante no es completo. Valores diferentes sí descartan equivalencia. Haría falta una transformación válida o información adicional."
  ],
  "topology--hairy-ball": [
    "Un campo tangente continuo sobre una esfera tiene tres ceros aislados con índices +1,+1 y −1. ¿Pueden ser sus únicos ceros?",
    "La suma sería 1. Para la esfera la suma total debe ser su característica de Euler, 2. Falta índice neto +1; podría venir de uno o más ceros adicionales."
  ],
  "topology--gluing": [
    "Identificas los bordes izquierdo y derecho de un rectángulo sin giro. ¿Has construido ya un toro?",
    "No. Obtienes un cilindro con dos círculos de borde. Si además identificas esos dos bordes compatibles sin torsión, entonces sí obtienes un toro. Saber solo una pareja de identificaciones no determina la superficie cerrada."
  ],
  "topology--fixedpoint": [
    "¿Toda aplicación continua del intervalo abierto (0,1) en sí mismo tiene un punto fijo?",
    "Prueba f(x)=x/2. Siempre queda dentro de (0,1), pero f(x)=x exige x=0, excluido. Para el intervalo cerrado las hipótesis sí garantizan un punto fijo."
  ],
  "computability--machines": [
    "Una máquina lee una tira finita de marcas y se detiene al encontrar un blanco. ¿Por qué puedes demostrar que termina sin ejecutar todos los tamaños?",
    "Cuenta cuántas marcas quedan hasta el primer blanco. Si el cabezal siempre avanza una posición, ese entero no negativo baja en cada paso. Tras finitos avances llega al blanco. La prueba depende de la regla y del tipo de entrada."
  ],
  "computability--programming": [
    "Una máquina incrementa en uno una cantidad unaria añadiendo una marca al final. ¿Por qué la entrada vacía es un caso de prueba necesario?",
    "La entrada vacía representa cero. La máquina empieza ya frente al blanco y debe escribir la primera marca. Un programa que supusiera siempre una marca inicial podría fallar solo en ese borde."
  ],
  "computability--universal": [
    "Un simulador tarda cien pasos en imitar cada paso de otra máquina. ¿Puede calcular más funciones solo por cambiar esa velocidad?",
    "El coste temporal cambia, pero cada simulación finita sigue produciendo el mismo resultado. La universalidad trata de qué cálculos puede simular con codificaciones apropiadas; la eficiencia es otra pregunta."
  ],
  "computability--halting": [
    "Un detector sabe decidir si terminan todos los programas que solo ejecutan bucles con un número fijo de repeticiones y cuerpo finito. ¿Refuta eso el problema de la parada?",
    "No. Para ese lenguaje restringido se puede probar la terminación por estructura. La imposibilidad general se refiere a un decisor correcto para todo programa y entrada de un modelo universal."
  ],
  "computability--beaver": [
    "Si conocieras una cota computable válida para el tiempo de todas las máquinas que se detienen con n estados sobre cinta vacía, ¿qué podrías decidir para ese modelo y ese n?",
    "Simularías cada máquina hasta la cota. Si todavía no hubiera parado, no pararía en esa entrada. Si esa cota estuviera disponible computablemente para todo n, contradiría la indecidibilidad del problema general correspondiente."
  ],
  "computability--automata": [
    "Un autómata lee dígitos decimales y recuerda solo el resto al dividir por 3. Si estaba en resto 2 y lee 5, ¿a qué estado pasa?",
    "Si el valor previo era N, el siguiente es 10N+5. Su resto es (10·2+5) módulo 3, es decir, 1. La transición no necesita recordar los dígitos anteriores."
  ],
  "computability--dominoes": [
    "¿Probar todas las colocaciones de fichas de Wang en un tablero fijo de 3×3 contradice la indecidibilidad del embaldosado del plano?",
    "Un tablero fijo y un conjunto finito de piezas dan un número finito de posibilidades que se pueden enumerar. El problema indecidible pregunta por cubrir el plano infinito para cualquier conjunto finito de fichas. Un parche que encaja no certifica que pueda extenderse."
  ],
  "distributions--random-variables": [
    "Una lotería asigna X=−1 o X=3 con probabilidades iguales. Para Y=2X+5, ¿cómo cambian la media y la varianza?",
    "X tiene media 1 y varianza 4. La media de Y es 2·1+5=7. Las desviaciones se duplican y sus cuadrados se multiplican por cuatro, por lo que la varianza de Y es 16."
  ],
  "distributions--binomial": [
    "Extraes dos bolas sin reemplazo de una urna de tres rojas y una azul. ¿Es binomial el número de rojas? ¿Qué probabilidad hay de que ambas sean rojas?",
    "La segunda probabilidad cambia después de la primera extracción; no hay ensayos independientes de probabilidad fija. Calcula 3/4·2/3=1/2. Usar (3/4)² daría otro valor."
  ],
  "distributions--poisson": [
    "Un modelo de Poisson da una media de 3 llamadas por hora. En media hora, ¿cuál es la probabilidad de ninguna si la tasa es constante?",
    "La media del intervalo es λ=1,5, no 3. Para un recuento de Poisson, P(X=0)=exp(−λ). Aquí es exp(−1,5). La tasa por sí sola no prueba que el proceso sea Poisson."
  ],
  "distributions--waiting": [
    "Una máquina pasa una prueba independiente con probabilidad 1/4 por intento. Ya ha fallado cuatro veces. ¿Cuál es la probabilidad de que pase en los próximos dos?",
    "Los fallos previos no cambian la probabilidad por intento. La de al menos un éxito es 1−(3/4)²=7/16. Si los intentos no fueran independientes, el cálculo podría fallar."
  ],
  "distributions--large-numbers": [
    "Al cuadruplicar el número de lanzamientos de una moneda equilibrada, ¿las fluctuaciones típicas del número de caras y de la proporción se reducen ambas?",
    "La desviación típica del recuento es √(n/4) y se duplica. La de la proporción es 1/(2√n) y se reduce a la mitad. Ambas afirmaciones son compatibles porque la proporción divide por n."
  ],
  "distributions--coupons": [
    "En una colección equiprobable de 8 tipos ya tienes 6 distintos. ¿Cuánto esperas para conseguir los dos que faltan?",
    "Con dos ausentes, la probabilidad de un tipo nuevo es 2/8, así que esperas 4 compras. Luego queda uno con probabilidad 1/8 y esperas 8 más. Total esperado 12, sin garantizar que basten doce."
  ],
  "distributions--records": [
    "Bajo observaciones independientes de la misma distribución continua, ¿cuál es la probabilidad de que el quinto dato sea el máximo de los cinco? ¿Qué cambia con empates?",
    "Por simetría cada posición tiene probabilidad 1/5 de contener el máximo único. Con empates positivos, el máximo puede no ser único y la regla de récord estricto necesita tratar esa situación."
  ],
  "randomwalks--walk": [
    "En tres pasos independientes de ±1 partiendo de cero, ¿puedes terminar en cero? ¿Cuál es la probabilidad de terminar en 1?",
    "Una suma de tres impares es impar y no puede valer cero. Para terminar en 1 necesitas dos pasos positivos y uno negativo. Hay tres órdenes de ocho equiprobables: 3/8."
  ],
  "randomwalks--ruin": [
    "Un juego justo mueve el saldo ±1 y termina al llegar a 0 o 8. Si comienzas en 6, ¿puedes concluir que alcanzarás 8 con certeza?",
    "La probabilidad de alcanzar 8 es 6/8=3/4 bajo el paseo justo con esas barreras. También hay caminos que pierden seis veces seguidas. Una probabilidad grande no es una garantía."
  ],
  "randomwalks--brownian": [
    "En difusión unidimensional con desplazamiento cuadrático medio 2Dt, ¿cuánto tarda en triplicarse la distancia cuadrática media típica √(2Dt) si D es fijo?",
    "Triplica la raíz, no su argumento: √(2Dt₂)=3√(2Dt₁). Al cuadrar sale t₂=9t₁. Un recorrido particular puede apartarse mucho de esa escala."
  ],
  "randomwalks--polya": [
    "Un paseo vuelve al origen casi seguramente en una red cuadrada infinita. ¿Significa que existe un plazo fijo que garantiza la vuelta?",
    "No. Para cualquier plazo finito hay probabilidad positiva de caminar en la misma dirección durante todos esos pasos. La recurrencia afirma retorno eventual con probabilidad uno y no impone un máximo determinista."
  ],
  "randomwalks--leads": [
    "Una moneda justa da más caras que cruces durante gran parte de un registro. ¿Equivale a haber medido la proporción final de caras?",
    "No. El tiempo en ventaja depende del orden de los lanzamientos. Por ejemplo C,C,X,X y X,X,C,C dan dos caras y dos cruces, pero sus ventajas intermedias son distintas."
  ],
  "randomwalks--harmonic": [
    "Una barra discretizada tiene extremos a 10° y 40° y dos nodos interiores igualmente espaciados. En equilibrio cada nodo es la media de sus vecinos. ¿Qué temperaturas tiene?",
    "Llama a y b a las temperaturas. 2a=10+b y 2b=a+40. Sustituye b=2a−10, resuelve a=20 y luego b=30. Comprueba los dos promedios."
  ],
  "randomwalks--shuffling": [
    "Tres cartas están en orden ABC. En cada paso eliges con igual probabilidad intercambiar las dos primeras o las dos últimas. ¿Puedes volver a ABC tras tres pasos?",
    "Cada intercambio invierte la paridad de la permutación. Tras un número impar de pasos la paridad difiere de la inicial. No puede volver. Eso detecta periodicidad aunque el mecanismo tenga azar."
  ],
  "markov--states": [
    "En un juego, la siguiente jugada depende de las dos últimas caras de una moneda, no solo de la última. ¿Cómo convertirlo en un modelo de Markov?",
    "Usa como estado el par de resultados más recientes. Al llegar uno nuevo, elimina el más antiguo. La distribución del próximo paso queda fijada por el nuevo estado según la regla del juego."
  ],
  "markov--matrices": [
    "Una cadena usa vectores fila. Desde A va a B con probabilidad 0,3 y desde B regresa a A con 0,2. Si comienzas seguro en A, ¿qué probabilidad de B tienes tras dos pasos?",
    "Hay dos caminos: A→A→B aporta 0,7·0,3 y A→B→B aporta 0,3·0,8. Suma 0,45. Coincide con la entrada A,B de la matriz al cuadrado."
  ],
  "markov--longrun": [
    "En una cadena de dos estados el reparto estacionario tiene 3/4 en A y 1/4 en B. Cada paso sale de A hacia B un 10 % de quienes están en A. ¿Qué fracción debe salir de B hacia A?",
    "Iguala flujos estacionarios: (3/4)·0,10=(1/4)·p. Al dividir sale p=0,30. Comprueba que queda entre cero y uno."
  ],
  "markov--settle": [
    "Una cadena alterna A y B con probabilidad uno. Si empiezas con media probabilidad en cada uno, ¿cambia la distribución? ¿Y una trayectoria?",
    "La distribución permanece (1/2,1/2), pero cada trayectoria cambia de estado en cada paso. Desde A con certeza, la distribución periódica no converge. Estacionariedad y ausencia de movimiento son afirmaciones distintas."
  ],
  "markov--absorbing": [
    "Desde S, cada turno acaba con probabilidad 1/4 y con 3/4 vuelves a S. ¿Cuánto esperas hasta acabar? ¿Y si la terminación cuesta además dos turnos fijos después del éxito?",
    "Escribe E=1+(3/4)E y obtén E=4 turnos hasta el éxito. Los dos turnos posteriores se añaden una sola vez: 6. No cambian la probabilidad por intento."
  ],
  "markov--patterns": [
    "Esperas el patrón cara-cruz en una moneda equilibrada. Acaba de salir cara y ahora sale otra cara. ¿Reinicias completamente?",
    "No. La segunda cara ya puede ser el principio del patrón. Sigues en el estado «última cara». Desde ese estado esperas en promedio dos lanzamientos hasta la primera cruz. Perder ese prefijo provoca una sobreestimación."
  ],
  "markov--pagerank": [
    "Una página tiene un único enlace de entrada desde una página muy popular que reparte sus visitas entre cien destinos. ¿Recibe todo el peso de esa página?",
    "No. En el modelo de navegación uniforme por enlaces recibe una centésima de la parte transmitida por esa fuente. Hay que sumar las contribuciones de otras fuentes y, según el modelo, la teleportación."
  ],
  "markov--text": [
    "Una cadena de palabras de primer orden genera «la mesa» y «la luna». ¿Puedes multiplicar siempre P(la) por P(luna) para hallar la frecuencia del par?",
    "No. La probabilidad conjunta es P(la)·P(luna dado la). El segundo factor depende de la transición aprendida. Solo con independencia coincidiría con P(luna)."
  ],
  "inference--hypothesis": [
    "Un contraste produce p=0,03. ¿Qué tendrías que saber antes de convertirlo en probabilidad de que la hipótesis nula sea cierta?",
    "El valor p es una probabilidad de resultados al menos tan extremos bajo la hipótesis y el procedimiento fijado. Para una probabilidad posterior de la hipótesis harían falta un modelo alternativo, verosimilitudes y probabilidades previas."
  ],
  "inference--multiple": [
    "Haces cuatro contrastes independientes con nulas verdaderas, cada uno a nivel 0,05. ¿Qué probabilidad hay de al menos un falso positivo?",
    "La probabilidad de ninguno es 0,95⁴. El complemento es aproximadamente 0,1855. La suma 4·0,05=0,20 es una cota superior y no el valor exacto."
  ],
  "inference--regression": [
    "Seleccionas estudiantes por obtener su peor resultado del año. En la siguiente prueba muchos mejoran. ¿Puedes atribuirlo a una charla que todos recibieron?",
    "La selección por un extremo favorece que el error o la suerte fueran excepcionalmente desfavorables. Una nueva medición puede acercarse al nivel habitual. Haría falta una comparación adecuada para distinguir un efecto de la charla."
  ],
  "inference--ab-testing": [
    "En una prueba A/B se asigna A solo a móviles y B solo a ordenadores. B obtiene más conversiones. ¿Qué pregunta no puedes responder todavía?",
    "No puedes separar el efecto de la versión y el del dispositivo porque cambian a la vez. Distribuye ambas versiones al azar dentro de cada tipo de dispositivo o usa otro diseño identificable."
  ],
  "inference--confidence": [
    "Un intervalo de confianza de una media va de 10 a 14. ¿Implica que el 95 % de las observaciones individuales cae ahí?",
    "No. El intervalo cuantifica incertidumbre en la media usando un procedimiento con cierta cobertura repetida. La dispersión de valores individuales es otra cantidad; para una observación nueva se necesita un intervalo predictivo adecuado."
  ],
  "inference--bayesian": [
    "Dos modelos dan probabilidades 0,8 y 0,2 al mismo resultado observado. Partían con probabilidades 1/5 y 4/5. ¿Cómo quedan tras observarlo?",
    "Multiplica cada previa por la verosimilitud: 0,16 y 0,16. Normaliza dividiendo por 0,32: quedan a la par. El dato favorece al primer modelo por cuatro pero compensaba unas odds previas de uno contra cuatro."
  ],
  "inference--bootstrap": [
    "Tienes temperaturas horarias durante una semana. ¿Qué podría fallar al remuestrear horas individuales con reemplazo para estimar la incertidumbre de la media?",
    "Horas vecinas suelen parecerse. Reordenarlas como si fueran independientes destruye la dependencia y puede subestimar la incertidumbre. Valora bloques temporales o un modelo de dependencia y justifica su escala."
  ],
  "infinity--hilbert": [
    "Un hotel con habitaciones 1,2,3,… está lleno y llegan dos autobuses, cada uno con pasajeros numerados desde 1. ¿Cómo los alojas sin colisiones?",
    "Envía al huésped n a 3n. Al pasajero n del primero asígnale 3n−2 y al del segundo 3n−1. Las tres clases de resto son disjuntas y cubren todas las habitaciones."
  ],
  "infinity--countable": [
    "Una lista recorre todas las parejas (p,q) de enteros positivos por diagonales. ¿Ya tiene cada racional positivo exactamente una vez?",
    "Cada racional aparece, pero 1/2 y 2/4 se repiten. Conserva solo pares coprimos. Cada racional positivo tiene una fracción irreducible única con denominador positivo, de modo que así sí lo enumeras sin duplicados."
  ],
  "infinity--diagonal": [
    "Si modificas el dígito n del decimal número n, ¿cómo evitas que dos escrituras del mismo real arruinen el argumento?",
    "Elige para el real construido solo dígitos 1 o 2, distintos del dígito diagonal. Su expansión no termina en una cola de nueves ni de ceros, por lo que no tiene la ambigüedad 0,4999…=0,5000…. Difiere de cada fila al menos en un lugar."
  ],
  "infinity--paradoxes": [
    "Las sumas parciales de 1−1+1−1+… oscilan. ¿Qué resultado da promediar las primeras 2m sumas parciales? ¿Es eso convergencia ordinaria?",
    "Entre esas 2m sumas parciales hay m unos y m ceros. Su media es 1/2. La sucesión de sumas parciales no converge; el promedio corresponde a otro método de sumación."
  ],
  "infinity--square": [
    "Si hay una biyección entre un intervalo y un cuadrado, ¿preserva necesariamente distancias o áreas?",
    "Una biyección solo garantiza correspondencia uno a uno y sobreyectividad. No impone continuidad, isometría ni preservación de medida. Por ejemplo una curva continua que llena un cuadrado tampoco es por eso una biyección."
  ],
  "infinity--cantorset": [
    "En la construcción de Cantor, ¿se elimina 1/3? ¿Cómo puede representarse con solo ceros y doses en base tres?",
    "Se retiran los tercios centrales abiertos y sus extremos quedan. Aunque 1/3=0,1 en base tres, también es 0,0222… en esa base: la cola geométrica suma 1/3. Por eso pertenece al conjunto."
  ],
  "infinity--cover-rationals": [
    "Enumera los racionales q₁,q₂,… de [0,1]. ¿Cómo cubrirlos con intervalos cuya suma de longitudes sea menor que 0,01?",
    "Centra en qₙ un intervalo de longitud 0,005/2ⁿ⁻¹ para n desde 1. La suma sería exactamente 0,01. Para lograr estrictamente menos, usa 0,004/2ⁿ⁻¹: la suma es 0,008. Cada racional queda cubierto aunque los intervalos se solapen."
  ],
  "ratios--fractions": [
    "Queda la mitad de una tarta. Se sirve a tres personas un tercio de lo que queda a cada una. ¿Qué fracción de la tarta original recibe cada persona?",
    "La unidad del reparto es la media tarta. Divídela en tres trozos iguales: cada uno mide (1/2)÷3=1/6 de la tarta entera. Tres sextos reconstruyen la mitad."
  ],
  "ratios--ratios": [
    "Una receta mezcla 4 partes de agua con 1 de concentrado. Tienes 9 vasos de agua y mucho concentrado. ¿Cuánto concentrado necesitas para usar toda el agua?",
    "Una parte de concentrado acompaña a cuatro vasos de agua; divide 9 entre 4. Necesitas 2,25 vasos. Comprueba 9:2,25=4:1."
  ],
  "ratios--proportional": [
    "Un aparcamiento cobra 6 € por 2 h y 9 € por 3 h. ¿Prueban esos dos datos que 5 h cuestan 15 €?",
    "Ambas observaciones tienen tasa 3 €/h, pero podrían aplicar una tarifa plana a partir de cuatro horas. Si se garantiza el mismo precio unitario para todas las duraciones, sí costaría 15 €."
  ],
  "ratios--inverse": [
    "Un trayecto de distancia fija lleva 30 min. Si la velocidad aumenta un 50 %, ¿baja el tiempo también un 50 %?",
    "La velocidad se multiplica por 1,5. Divide el tiempo entre 1,5: se tarda 20 min. El ahorro es 10/30, un tercio del tiempo inicial."
  ],
  "ratios--scale": [
    "Dos planos del mismo parque usan escalas 1:400 y 1:1000. Un sendero ocupa 5 cm en el segundo. ¿Cuánto ocupa en el primero?",
    "Reconstruye 5·1000=5000 cm reales. Divide por 400 para pasar al primer plano: 12,5 cm. En ambas representaciones son 50 m reales."
  ],
  "ratios--percent": [
    "Doce respuestas correctas representan el 40 % de un cuestionario. ¿Cuántas preguntas había?",
    "El 10 % son 12÷4=3 preguntas. Diez grupos de 3 forman 30. Comprueba que 12/30=0,4."
  ],
  "ratios--percent-change": [
    "Un comercio baja de 80 € a 60 €. ¿Qué porcentaje debe subir desde 60 para volver a 80?",
    "Faltan 20 €. La base de la subida es 60, así que 20/60=1/3: un 33⅓ %. La bajada original era 20/80=25 %."
  ],
  "ratios--interest": [
    "Sin ingresos ni retiradas, un saldo pasa de 400 a 484 en dos años con capitalización anual y tipo constante no negativo. ¿Cuánto vale el tipo?",
    "El factor total es 484/400=1,21. El anual es su raíz cuadrada, 1,1. El tipo es 10 %: 400→440→484."
  ],
  "ratios--percent-traps": [
    "Un grupo acierta 8 de 10 ejercicios y otro 45 de 90. ¿Es correcto promediar 80 % y 50 % para dar la tasa conjunta?",
    "Suma aciertos y oportunidades: 53 de 100, es decir, 53 %. El promedio simple 65 % daría el mismo peso a grupos de distinto tamaño."
  ],
  "powers--exponent-rules": [
    "Una alumna afirma que x³/x⁵=x⁻² para todo x. ¿Qué condición necesita y por qué?",
    "Exige x distinto de cero, pues el cociente inicial no admite denominador cero. Para esos valores cancela tres factores y obtén 1/x²=x⁻²."
  ],
  "powers--doubling": [
    "El grosor de una lámina pasa de 1 a 64 unidades en seis duplicaciones. Si parte de 3 y acaba en 96, ¿hubo más duplicaciones?",
    "Compara factores, no diferencias. En el segundo paso 96/3=32=2⁵. Hubo cinco duplicaciones, una menos, aunque el valor final es mayor."
  ],
  "powers--roots": [
    "¿Es siempre correcto escribir √(t²)=t para números reales? Comprueba t=−7 y formula la regla general.",
    "Con −7, el cuadrado es 49 y su raíz principal es 7. El resultado es el valor absoluto de t: t si es no negativo y −t si es negativo."
  ],
  "powers--estimate-roots": [
    "Sin calculadora, decide si √30 queda más cerca de 5 o de 6. ¿Basta con comparar 30−25 y 36−30?",
    "El punto medio de 5 y 6 es 5,5. Su cuadrado es 30,25. Como 30 es menor, √30 queda a la izquierda de 5,5 y está más cerca de 5. Comparar diferencias entre cuadrados no es una regla general."
  ],
  "powers--scientific": [
    "Una foto tiene 2,5·10⁶ píxeles y cada píxel ocupa 4 bytes. ¿Qué tamaño ocupa en notación científica sin compresión?",
    "Multiplica 2,5 por 4 para obtener 10. Normaliza 10·10⁶ como 1·10⁷ bytes. Comprueba que sea mayor que 2,5 millones."
  ],
  "powers--powers-of-ten": [
    "Una imagen pasa de mostrar 4 cm de campo a 0,04 mm. ¿Cuántos factores de diez separan esas longitudes?",
    "Lleva todo a milímetros: 4 cm son 40 mm. El cociente 40/0,04=1000=10³. Son tres factores de diez."
  ],
  "powers--fermi": [
    "Quieres estimar las páginas impresas por una escuela con 20 clases. Si cada clase imprime entre 30 y 70 por semana durante 35 semanas, ¿qué intervalo obtienes?",
    "Multiplica extremos positivos: 20·30·35=21 000 y 20·70·35=49 000. Estimación central con 50: 35 000. Preguntaría por el consumo semanal, el supuesto más incierto dado."
  ],
  "algebra--order": [
    "¿Qué valor tiene 18÷(3·2)+2²? ¿Qué cambiaría si quitaras solo el paréntesis?",
    "Con paréntesis calcula 3·2=6 y 2²=4; queda 3+4=7. Sin paréntesis, división y multiplicación se hacen de izquierda a derecha: 18÷3·2+4=16."
  ],
  "algebra--letters": [
    "Una entrada cuesta p euros y hay un único gasto de gestión de 2 €. Para n entradas, ¿por qué np+2 y n(p+2) no suelen coincidir?",
    "En np+2 se cobra gestión una vez. Al desarrollar n(p+2) se añade 2n. Para tres entradas a 5 € salen 17 € y 21 €, respectivamente."
  ],
  "algebra--terms": [
    "¿Se pueden reducir 3a+2b−a+b a 5ab? Comprueba con a=2 y b=3.",
    "Agrupa solo términos con igual parte literal: (3−1)a+(2+1)b=2a+3b. Para los valores dados resulta 13, mientras que 5ab=30."
  ],
  "algebra--distributive": [
    "Una imprenta calcula 997·12 como 1000·12−3. ¿Qué corrección necesita?",
    "997=1000−3. El 12 multiplica a las dos partes, así que resta 3·12=36. El producto es 11 964."
  ],
  "algebra--brackets": [
    "Encuentra los números que faltan para que (x+2)(x+k)=x²+7x+b para todo x.",
    "Al desarrollar, el coeficiente de x es k+2 y la constante es 2k. Igualar k+2=7 da k=5 y b=10. Comprueba expandiendo."
  ],
  "algebra--patterns": [
    "Una tira de n cuadrados contiguos usa 3n+1 palillos. Si alguien entrega 36 palillos, ¿puedes construir así una tira sin sobrantes?",
    "Impón 3n+1=36. Sale n=35/3, que no es entero. Once cuadrados usan 34 palillos y doce usan 37; la cantidad no encaja."
  ],
  "algebra--tricks": [
    "Piensa un número, multiplícalo por 4, suma 12, divide entre 4 y resta el inicial. ¿Podrías cambiar solo el 12 para que siempre salga 8?",
    "Llama x al inicial y c al sumando. (4x+c)/4−x=c/4. Para que eso sea 8 elige c=32. Funciona incluso con x negativo."
  ],
  "algebra--identities": [
    "¿Es (x−3)²=x²−9 una identidad? Si no lo es, ¿para qué x sí se cumple?",
    "Expande x²−6x+9=x²−9. Cancela x² y resuelve −6x=−18, de donde x=3. Comprueba 0=0. Una igualdad en ese valor no la convierte en identidad."
  ],
  "equations--balance-scales": [
    "Dos cajas iguales y cinco fichas equilibran una caja y once fichas. Sin abrir las cajas, ¿qué carga tiene una?",
    "Retira una caja de cada lado: queda una caja y cinco frente a once. Retira cinco por lado: una caja equivale a seis fichas. Comprueba 2·6+5=6+11."
  ],
  "equations--undoing": [
    "Una máquina resta 4 al número de entrada y después divide el resultado entre −3. Sale 5. ¿Cuál era la entrada?",
    "Deshaz la última operación multiplicando por −3: antes de dividir había −15. Deshaz la resta sumando 4: entró −11. Comprueba (−11−4)/(−3)=5."
  ],
  "equations--writing-equations": [
    "Una caja grande contiene cinco lápices más que el doble de una pequeña. Entre ambas hay 26. ¿Qué expresión representa cada caja?",
    "Si x es la pequeña, la grande contiene 2x+5. Plantea x+(2x+5)=26. Queda 3x=21: hay 7 y 19. Verifica suma y relación."
  ],
  "equations--formulas": [
    "Un depósito cumple V=A·h con área de base A. ¿Puedes despejar h si V=0 y también A=0 en el modelo algebraico?",
    "Para A distinto de cero, h=V/A. Si A=0 y V=0 queda 0=0 y cualquier h satisface la ecuación. En un depósito físico ordinario el área de base debe ser positiva."
  ],
  "equations--strange-solutions": [
    "Encuentra un valor de k que dé infinitas soluciones y otro que dé ninguna para 4(x+1)=4x+k.",
    "Desarrolla 4x+4=4x+k y cancela 4x. Si k=4 queda una verdad para todo x. Con k=5 queda 4=5, falso para cualquier x."
  ],
  "equations--two-scales": [
    "Dos cuadernos y un lápiz cuestan 7 €. Un cuaderno y dos lápices, 5 €. ¿Cuánto cuesta cada objeto?",
    "Duplica la segunda cuenta: 2c+4l=10. Resta la primera: 3l=3, así que l=1. Luego c+2=5 da c=3. Comprueba ambas compras."
  ],
  "equations--lines-cross": [
    "Dos depósitos contienen 12 y 27 litros. El primero gana 5 litros por minuto y el segundo 2. ¿Cuándo tienen igual cantidad y cuánta?",
    "La diferencia de 15 litros se cierra a 3 litros por minuto: tardan 5 minutos. Sustituye: 12+25=27+10=37 litros."
  ],
  "equations--inequalities": [
    "Una cámara frigorífica está a 8 °C y baja 1,5 °C por hora. ¿Tras cuántas horas enteras habrá bajado estrictamente de 2 °C?",
    "Resuelve 8−1,5h<2. Divide −1,5h<−6 entre un negativo: h>4. A las cuatro horas está exactamente a 2 °C; la primera hora entera válida es la quinta."
  ],
  "geometry--angles-lines": [
    "Dos rectas paralelas están cortadas por una transversal. Uno de los ángulos agudos mide 38°. ¿Cuánto suman un agudo y un obtuso en los cruces?",
    "Los agudos correspondientes u opuestos tienen 38°. Cada obtuso adyacente completa media vuelta y mide 142°. La suma pedida es 180°. Sin paralelismo, no podríamos trasladar el valor de un cruce al otro."
  ],
  "geometry--triangle-sum": [
    "En un triángulo isósceles, uno de los ángulos mide 40° sin indicarse cuál. ¿Son únicos los otros dos?",
    "Si 40° es el vértice entre los lados iguales, quedan dos de 70°. Si es un ángulo de la base, hay otro de 40° y el tercero es 100°. Ambas ternas suman 180°."
  ],
  "geometry--area-rearranging": [
    "Un trapecio tiene área 36 cm², altura 4 cm y una base de 7 cm. ¿Cuánto mide la otra base?",
    "Dos copias forman un paralelogramo con base igual a la suma de las bases y área 72 cm². Divide entre 4: la suma de bases es 18 cm. La desconocida mide 11 cm."
  ],
  "geometry--pythagoras": [
    "Una pantalla rectangular tiene 15 cm de diagonal y 9 cm de alto. ¿Cabe horizontalmente en un hueco de 11,5 cm?",
    "La diagonal es la hipotenusa. La anchura al cuadrado es 15²−9²=144, por lo que mide 12 cm. Sin girarla no cabe, aunque la altura quepa."
  ],
  "geometry--circles": [
    "Se corta un disco de cartón circular de radio 5 cm y se le quita un agujero central de radio 3 cm. ¿Qué área queda y cuánto mide el borde total?",
    "El área es π(25−9)=16π cm². Hay dos bordes: sus longitudes se suman, 10π+6π=16π cm. Los números coinciden aquí, pero las magnitudes y unidades son distintas."
  ],
  "geometry--scaling": [
    "Se hace una maqueta a escala 1:4. La superficie de una pared en la maqueta es 3 cm². ¿Qué superficie real representa?",
    "Cada longitud real es cuatro veces la correspondiente en la maqueta. La superficie se multiplica por 4²=16. Son 48 cm², no 12 cm²."
  ],
  "geometry--transformations": [
    "Refleja (1,2) primero sobre el eje x y después sobre el eje y. ¿Qué movimiento único produce el mismo resultado para todo punto?",
    "Las reflexiones envían (x,y) a (x,−y) y luego a (−x,−y). Eso es un giro de 180° respecto del origen. En el ejemplo resulta (−1,−2)."
  ],
  "geometry--congruence": [
    "Dos triángulos tienen lados proporcionales 3,4,5 y 6,8,10. ¿Puedes afirmar que son congruentes? ¿Y qué razón guardan sus áreas?",
    "Las tres longitudes del segundo duplican las correspondientes del primero: hay semejanza. No hay congruencia porque sus tamaños difieren. El área se multiplica por 2²=4."
  ],
  "geometry--coordinates": [
    "El punto medio de A=(−3,5) y B es M=(1,2). Encuentra B sin medir la gráfica.",
    "De A a M avanzas (4,−3). Repite ese desplazamiento desde M para llegar a B=(5,−1). Comprueba promediando −3 con 5 y 5 con −1."
  ],
  "numbers--primes": [
    "Un rectángulo de fichas tiene 45 fichas. Sin girar las parejas de lados como formas nuevas, ¿cuántas dimensiones enteras posibles hay?",
    "45=3²·5. Las parejas son 1×45, 3×15 y 5×9. Hay seis divisores y se agrupan en tres parejas distintas."
  ],
  "numbers--sieve": [
    "Para cribar los números hasta 80, ¿puedes parar tras eliminar múltiplos de 7? Explica sin enumerar todos los números.",
    "Si n≤80 es compuesto, algún factor primo es como máximo √80, menor que 9. Solo hacen falta 2, 3, 5 y 7. El 1 debe excluirse aparte porque no es primo."
  ],
  "numbers--divisibility": [
    "Busca todas las cifras que pueden sustituir el hueco en 4□2 para que el número sea divisible por 3 y por 4 a la vez.",
    "Para 3, la suma 6+d debe ser múltiplo de 3: d puede ser 0,3,6,9. Para 4, revisa las dos últimas cifras: 02,32,62,92. Sirven 32 y 92, así que d=3 o 9."
  ],
  "numbers--gcd": [
    "Tienes un suelo de 126 cm por 90 cm. ¿Cuál es la mayor baldosa cuadrada entera que lo recubre sin cortar y cuántas baldosas hacen falta?",
    "Euclides: 126−90=36, 90=2·36+18 y 36=2·18. El MCD es 18 cm y se usan 7 por 5, o sea, 35 baldosas."
  ],
  "numbers--coins": [
    "Hay fichas de 6 y 9. Un amigo busca «el mayor importe entero imposible» con cantidades enteras no negativas de cada ficha. ¿Existe?",
    "Todo importe representable es múltiplo de 3. Para cualquier límite puedes tomar un número mayor de resto 1 módulo 3, que no puede formarse. No hay mayor imposible."
  ],
  "numbers--modular": [
    "Un juego empieza en 1 sobre un reloj de doce posiciones numeradas del 0 al 11 y solo avanza cuatro. ¿Puede llegar al 7?",
    "Visita 1,5,9 y regresa a 1. Todos tienen resto 1 al dividir por 4, mientras 7 deja resto 3. No importa cuántas vueltas dé."
  ],
  "numbers--fermat": [
    "¿Puedes reducir el exponente 48 módulo 6 para calcular 7⁴⁸ módulo 7 mediante el pequeño teorema de Fermat?",
    "No en esa forma: exige que la base no sea múltiplo de 7. Aquí 7⁴⁸ es múltiplo de 7 y su resto es 0. Reducirlo a 7⁰ daría 1 erróneamente."
  ],
  "numbers--checkdigits": [
    "Un código de tres cifras exige que la suma de sus cifras sea múltiplo de 10. Si 376 es inválido y solo puedes cambiar la última cifra, ¿cuál eliges? ¿Detecta esta regla cambiar el orden de las dos primeras?",
    "Las dos primeras suman 10, por lo que el último dígito debe ser 0. Permutar las dos primeras deja la suma igual y el control no lo detecta."
  ],
  "numbers--codes": [
    "En un alfabeto de 26 letras numeradas 0 a 25, una regla suma k módulo 26 y otra resta k. ¿En qué orden se pueden componer para recuperar el símbolo inicial?",
    "En cualquier orden. (x+k)−k y (x−k)+k son congruentes con x módulo 26. Comprueba con 25 y k=3 usando la vuelta posterior al 25."
  ],
  "logic--truth": [
    "Una tarjeta exige «tener reserva y llegar a tiempo». ¿Cuál es la negación exacta de cumplir la entrada?",
    "Sea R tener reserva y T llegar a tiempo. Negar R y T significa no R o no T, incluida la posibilidad de que fallen ambas. Con reserva pero tarde ya se incumple."
  ],
  "logic--if-then": [
    "Una norma dice «si una caja es frágil, lleva etiqueta». Encuentras una caja sin etiqueta. ¿Qué puedes concluir si la norma se cumple? ¿Y si tiene etiqueta?",
    "Sin etiqueta no puede ser frágil, por contraposición. Con etiqueta no basta para decidir: la norma permite etiquetar también otras cajas."
  ],
  "logic--knights-knaves": [
    "Dos isleños siempre veraces o siempre mentirosos hablan. A dice «B es veraz». B dice «A y yo somos de tipos distintos». ¿Existe una asignación compatible?",
    "Si A es veraz, B también; entonces la frase de B es falsa. Si A miente, B es mentiroso; ambos del mismo tipo, así que B efectivamente miente. La segunda asignación es consistente."
  ],
  "logic--sets": [
    "En una clase de 30, 18 estudian música, 15 teatro y 4 ninguna de las dos. ¿Cuántas estudian ambas?",
    "La unión contiene 30−4=26. Sumar 18+15 cuenta dos veces la intersección. Por eso ambas son 33−26=7. Verifica 11 solo música, 8 solo teatro, 7 ambas y 4 ninguna."
  ],
  "logic--fallacies": [
    "Se afirma «desde que pusieron más bancos en la plaza, hay más visitantes; por tanto los bancos causaron todo el aumento». Da una explicación alternativa que encaje con los mismos datos.",
    "Por ejemplo, empezó el verano y se amplió la programación cultural a la vez. La coincidencia temporal permite ambas explicaciones. Comparar plazas o periodos similares sería evidencia adicional."
  ],
  "logic--contradiction": [
    "Demuestra por contradicción que no hay un menor racional estrictamente positivo.",
    "Supón que r>0 es ese menor racional. r/2 es racional, positivo y menor que r. Contradice la minimalidad supuesta. No basta exhibir muchos racionales pequeños sin contradecir un candidato arbitrario."
  ],
  "logic--induction": [
    "Una prueba intenta demostrar 2ⁿ>n+1 para todo entero n≥1. El paso inductivo parece funcionar. ¿Qué impide la conclusión y cómo arreglas el enunciado?",
    "Para n=1 resulta 2>2, falso. Empieza en n=2, donde 4>3. Si 2ⁿ>n+1, entonces 2ⁿ⁺¹>2n+2≥n+2 para n≥2. Queda establecido para n≥2."
  ],
  "logic--pigeonhole": [
    "Nueve enteros están escritos en una hoja. ¿Puedes asegurar que dos dejan el mismo resto al dividir por 8? ¿Bastarían ocho?",
    "Hay ocho restos posibles, de 0 a 7. Con nueve enteros dos comparten casilla. Con ocho no es seguro: 0,1,2,3,4,5,6,7 ocupan restos distintos."
  ],
  "coding--sequence": [
    "Un robot empieza mirando al sur. Da dos pasos, gira a su izquierda y da uno. Si este es x positivo y norte es y positivo, ¿qué desplazamiento total realiza?",
    "Dos pasos al sur cambian y en −2. Desde el sur, su izquierda apunta al este, por lo que x aumenta 1. El desplazamiento es (1,−2)."
  ],
  "coding--bugs": [
    "Un robot debe recoger una ficha situada en la tercera casilla de delante. Su programa es «avanza, avanza, recoge, avanza». ¿Dónde está el primer desacuerdo con el objetivo?",
    "Tras dos avances está en la segunda casilla y la orden de recoger llega demasiado pronto. Mueve «recoge» después del tercer avance y vuelve a trazar la posición tras cada orden."
  ],
  "coding--loops": [
    "Cada vuelta de un bucle exterior repite tres veces «avanza dos pasos» y luego retrocede uno. Si hace cuatro vueltas en línea recta, ¿cuántos pasos netos avanza?",
    "Una vuelta aporta 3·2−1=5 pasos netos. Cuatro vueltas aportan 20. La distancia total recorrida sería 4·(6+1)=28, que responde a otra pregunta."
  ],
  "coding--turtle": [
    "Una tortuga hace 12 lados iguales girando 30° tras cada uno. Si pasa a 18 lados iguales para otro polígono regular, ¿cuánto debe girar en cada vértice?",
    "La suma de los giros exteriores de una vuelta simple es 360°. Para 18 lados, divide 360 entre 18 y obtén 20°. El ángulo interior sería 160°."
  ],
  "coding--conditions": [
    "Un robot ejecuta «mientras haya una ficha delante, avanza una casilla». La primera casilla está vacía y la segunda tiene ficha. ¿Dónde termina?",
    "Prueba la condición antes del primer avance. La casilla inmediata está vacía, así que no entra en el bucle y termina en la salida. Mirar dos casillas sería otro sensor."
  ],
  "coding--mazes": [
    "¿Basta con que un robot siga siempre una pared para afirmar que visitará cada casilla libre de cualquier laberinto?",
    "No. Una pared aislada en forma de isla puede mantenerlo dando vueltas mientras hay pasillos alejados. Para afirmar cobertura hace falta información sobre la estructura del laberinto o memoria de lo visitado."
  ],
  "coding--variables": [
    "Empieza con a=4 y b=9. Ejecuta a=b y después b=a. ¿Por qué no se han intercambiado los números y qué secuencia sí funciona?",
    "La primera asignación sobrescribe el 4: ambas valen 9. Guarda t=a, luego a=b y por último b=t. Quedan a=9, b=4. Las órdenes usan los valores actuales."
  ],
  "coding--counting": [
    "Un programa quiere contar cuántos múltiplos de tres hay entre 1 y 10, ambos incluidos. Suma el valor de cada múltiplo encontrado y devuelve 18. ¿Qué debe cambiar?",
    "Ha sumado 3+6+9. Si quiere contar ocurrencias, al encontrar cada múltiplo debe añadir 1 al contador. Tras los tres encuentros obtiene 3."
  ],
  "coding--functions": [
    "Una función F dibuja un segmento y gira 90°. Otra función G llama dos veces a F. ¿Qué ocurre si llamas dos veces a G con una tortuga que mantiene su orientación entre llamadas?",
    "Se ejecuta F cuatro veces. Con segmentos de igual longitud, los cuatro lados y los giros de 90° cierran un cuadrado y restauran la orientación inicial. Si se reiniciara la posición en cada llamada, cambiaría el resultado."
  ],
  "puzzles--backwards": [
    "Tres niños, por turno, sacan la mitad de los caramelos de una caja y dejan el resto. Al final quedan cuatro. ¿Cuántos había inicialmente?",
    "Al retroceder un turno, duplica lo que quedó: 4→8→16→32. Comprueba hacia delante: cada reparto es entero y los tres dejan 4."
  ],
  "puzzles--invariants": [
    "Hay siete discos, todos con la cara blanca arriba. En cada jugada giras exactamente dos. ¿Puedes acabar con los siete negros?",
    "El número de caras negras cambia en +2, 0 o −2. Empieza par y siempre seguirá par. Siete es impar, por lo que la meta es imposible."
  ],
  "puzzles--patterns": [
    "Una secuencia comienza 2,4,8. Propón dos reglas que den cuartos términos diferentes y una condición que fije uno de ellos.",
    "Duplicar cada término da 16. Añadir diferencias que aumentan de dos en dos (2,4,6…) da 14. Si se especifica razón constante 2, la primera regla queda fijada."
  ],
  "puzzles--pictures": [
    "Una ciclista hace media distancia a 12 km/h y la otra media a 24 km/h. Dibuja dos tramos de 12 km. ¿Cuál es la velocidad media total?",
    "El primer tramo tarda una hora y el segundo media. En total recorre 24 km en 1,5 horas, así que la media es 16 km/h. Los tramos tardan distinto tiempo."
  ],
  "puzzles--crossings": [
    "Dos personas tardan 2 y 5 minutos en cruzar con una linterna y como máximo pueden cruzar dos juntas al ritmo de la más lenta. Si deben acabar ambas al otro lado, ¿hace falta un regreso?",
    "No. Pueden cruzar juntas en 5 minutos y han terminado. Un regreso solo es necesario si quedan personas que necesitan la linterna en la orilla inicial."
  ],
  "puzzles--weighing": [
    "Una de diez monedas es más ligera y las otras nueve pesan igual. ¿Bastan dos pesadas en una balanza de dos platillos para identificarla siempre?",
    "Cada pesada tiene como máximo tres resultados. Dos pesadas distinguen a lo sumo 3²=9 secuencias, menos que las diez posibilidades. La cuenta prueba imposibilidad, sin necesidad de diseñar una estrategia."
  ],
  "puzzles--josephus": [
    "En una ronda de ocho, se elimina a cada segunda persona. Al empezar se cuenta a la persona 3 como primera y se elimina a la 4 como segunda. ¿Quién sobrevive?",
    "La primera vuelta elimina 4,6,8,2. Quedan 3,5,7,1; después salen 5 y 1, y por último 7. Sobrevive la 3. Fijar dónde empieza la cuenta evita desplazar la respuesta."
  ],
  "graphsread--axes": [
    "Dos barras representan 98 y 100 unidades con un eje que empieza en 96. ¿Por qué la segunda barra parece duplicar a la primera y cuál es el cambio real?",
    "Las longitudes dibujadas sobre la base son 2 y 4. La razón de las cantidades es 100/98≈1,0204, un aumento de aproximadamente 2,04 %. Hay que explicitar la base de la longitud."
  ],
  "graphsread--area": [
    "Un pictograma representa cantidades con cuadrados: para representar tres veces más unidades, el diseñador triplica el lado. ¿Qué factor de área dibuja y qué lado debería usar?",
    "Triplicar el lado multiplica el área por 9. Para que el área se triplique, el lado debe multiplicarse por √3. Comprueba elevando ese factor al cuadrado."
  ],
  "graphsread--log": [
    "En un eje logarítmico hay marcas a la misma distancia en 2, 20 y 200. ¿Qué valor cae justo a mitad de camino entre 2 y 20?",
    "Los dos medios pasos deben multiplicar por el mismo factor k. Como k²=10, la marca es 2√10≈6,32. No es el promedio aritmético 11."
  ],
  "graphsread--risk": [
    "En dos periodos iguales, los fallos de una máquina pasan de 4 por 1000 usos a 3 por 1000. ¿Qué significan la reducción absoluta y la relativa?",
    "La diferencia es 1 fallo por 1000 usos, o 0,1 puntos porcentuales. La reducción relativa usa el valor inicial: (4−3)/4=25 %. Son dos descripciones del mismo cambio."
  ],
  "graphsread--scatter": [
    "Una nube tiene tendencia ascendente salvo un punto alejado en el extremo derecho. ¿Por qué calcularías el ajuste con y sin ese punto antes de concluir?",
    "Un punto lejano en x puede cambiar mucho la pendiente. Contrasta los ajustes, revisa si es un error de registro o un caso real y comunica la sensibilidad. Estar lejos no justifica borrarlo automáticamente."
  ],
  "graphsread--rates": [
    "Ciudad A registra 60 averías en 30 000 viajes y B registra 35 en 10 000. ¿Dónde es mayor la tasa por mil viajes?",
    "A tiene 60/30 000·1000=2 por mil. B tiene 35/10 000·1000=3,5 por mil. A tiene más averías totales mientras B tiene mayor tasa."
  ],
  "graphsread--choosing": [
    "Quieres comparar cómo se distribuyen las duraciones de viajes de dos líneas de autobús. Solo te ofrecen la media de cada línea. ¿Qué gráfico y datos pedirías?",
    "Solicita duraciones individuales o frecuencias por los mismos intervalos. Dos histogramas con ejes y clases comunes permiten comparar forma y dispersión; si los tamaños difieren, usa proporciones. Las medias solas no bastan para construirlos."
  ],
  "functions--input-output": [
    "Una tabla asigna a 0 el valor 3, a 1 el valor 3 y a 2 el valor 7. ¿Puede ser una función aunque dos entradas den 3? ¿Tiene inversa como función en esos valores?",
    "Sí, cada entrada tiene una única salida. Una inversa que enviara 3 a una única entrada sería ambigua entre 0 y 1. Para invertirla habría que restringir el dominio."
  ],
  "functions--lines": [
    "Una línea pasa por (−2,5) y (2,−3). ¿Cómo hallar la altura que tendría en x=0 sin dibujar a ojo?",
    "La pendiente es (−3−5)/(2−(−2))=−8/4=−2. Al ir de −2 a 0 avanza dos en x y baja cuatro en y. Se llega a (0,1); la ecuación es y=−2x+1."
  ],
  "functions--transformations": [
    "La gráfica de f tiene máximo en (2,5). ¿Dónde queda ese punto en g(x)=−f(x+3)+1 y qué tipo de extremo es?",
    "Para que x+3 valga 2 toma x=−1. La altura pasa de 5 a −5+1=−4. La reflexión vertical convierte el máximo en mínimo del mismo tipo local o global."
  ],
  "functions--composition": [
    "Una tienda ofrece primero una rebaja de 5 € y después un descuento del 20 %. Otra invierte el orden. Para 50 €, ¿dan el mismo precio?",
    "En la primera: (50−5)·0,8=36 €. En la segunda: 50·0,8−5=35 €. Las funciones se componen en distinto orden y la reducción fija queda o no afectada por el porcentaje."
  ],
  "functions--piecewise": [
    "Un envío cuesta 4 € hasta 2 kg incluidos y 4 € más 1,5 € por kg que exceda de 2 a partir de ahí, admitiendo fracciones de kg. ¿Cuánto cuesta uno de 2 kg y otro de 2,4 kg?",
    "El primero pertenece al tramo de 4 €. Para el segundo aplica 4+1,5·(2,4−2)=4,60 €. Se cobra solo el exceso; las reglas coinciden en el umbral si evalúas su límite."
  ],
  "functions--parabolas": [
    "Una parábola tiene raíces 1 y 5 y pasa por (0,10). ¿Puedes obtener su ecuación y la altura del vértice?",
    "Escribe y=a(x−1)(x−5). Sustituye (0,10): 10=5a y a=2. El eje está a mitad de las raíces, x=3. La altura allí es 2·2·(−2)=−8."
  ],
  "functions--exponential": [
    "Un cultivo ficticio de cristales se multiplica por tres cada dos horas. A las 8:00 tiene 12 unidades. ¿Cuántas esperas a las 14:00 con el mismo modelo?",
    "Hay seis horas, o tres periodos completos. Multiplica 12·3³=324. El factor 3 corresponde a dos horas, no a una."
  ],
  "functions--logarithms": [
    "Un sensor registra que un proceso pasa de 7 a 56 en 12 minutos y que se duplica a intervalos iguales. ¿Cuánto tardaría, con ese ritmo, en pasar de 3 a 24?",
    "Ambos cocientes valen 8=2³. Tres duplicaciones duran doce minutos, por lo que una dura cuatro. Tres desde 3 también duran doce minutos. El logaritmo en base 2 cuenta las duplicaciones."
  ],
  "optimization--feasible": [
    "Una caja admite como máximo cinco piezas y al menos dos deben ser azules. Representa las cantidades azul a y roja r. ¿Es factible a=2,5, r=1?",
    "Como cantidades reales cumple a+r≤5, a≥2 y r≥0. Como son piezas indivisibles, a debe ser entero: ese punto no es un plan realizable. Un ejemplo admisible es (3,1)."
  ],
  "optimization--corners": [
    "Maximiza x+y en x≥0, y≥0, x+y≤4. Dos vértices alcanzan 4. ¿Son las únicas soluciones?",
    "No. Todo el segmento x+y=4 con x e y no negativos es factible y alcanza 4. La recta objetivo coincide allí con el borde; por ejemplo (1,3) también es óptimo."
  ],
  "optimization--diet": [
    "Se requieren al menos 6 unidades de nutriente. Una porción A aporta 2 y cuesta 3 €, una B aporta 3 y cuesta 6 €. Permitiendo porciones reales no negativas y sin otros requisitos, ¿cuál minimiza el coste?",
    "A cuesta 1,50 € por unidad, B cuesta 2 €. Usar tres porciones A alcanza seis unidades por 9 €. Cualquier mezcla cuesta al menos 6·1,50 y solo A alcanza esa cota."
  ],
  "optimization--shadow": [
    "En un modelo de producción, una hora extra mejora el objetivo en 8 € mientras se mantenga la base óptima. Un proveedor vende esa hora por 6 €. ¿Qué beneficio neto aporta y puedes multiplicarlo por cien sin más?",
    "Para esa hora, 8−6=2 € netos. Para cien horas pueden cambiar las restricciones activas y el precio sombra dejar de ser 8. Habría que volver a resolver o conocer el intervalo válido."
  ],
  "optimization--simplex": [
    "En un polígono convexo factible, dos vértices adyacentes tienen el mismo valor de la función objetivo lineal. ¿Qué puedes concluir sobre su arista y sobre el óptimo global?",
    "Cada punto intermedio es una combinación convexa de los vértices y tiene ese mismo valor. Eso solo no prueba que sea el máximo: otra esquina podría mejorar el objetivo."
  ],
  "optimization--knapsack": [
    "Una mochila admite masa 5. Los artículos indivisibles pesan 4, 3 y 2 y valen 7, 5 y 3. ¿Por qué elegir primero el de mayor valor por kilo falla?",
    "Los cocientes son 1,75, aproximadamente 1,67 y 1,5. Elegir el de peso 4 deja una unidad inútil y valor 7. Los de pesos 3 y 2 caben juntos y dan 8; las demás combinaciones no lo superan."
  ],
  "optimization--assignment": [
    "Ana tarda 2 h en A y 3 en B. Luis tarda 3 h en A y 10 en B. Cada persona hace una tarea distinta. ¿Qué reparto minimiza la suma de las horas?",
    "Compara las dos biyecciones: Ana-A y Luis-B suman 12. Ana-B y Luis-A suman 6. El mínimo es la segunda aunque Ana sea la más rápida en A."
  ],
  "quadratics--factoring": [
    "Un huerto rectangular tiene lados x y x+4 metros y ocupa 45 m². ¿Cuánto mide cada lado?",
    "El área exige x(x+4)=45. Pasa 45 al primer miembro y busca dos números de producto −45 y suma 4. Son 9 y −5, así que (x+9)(x−5)=0. Descarta −9 como longitud. Los lados son 5 y 9 m."
  ],
  "quadratics--completing-square": [
    "La altura de una pelota en un modelo vale 12t−3t² metros. ¿Cuándo alcanza el punto más alto y a qué altura?",
    "Saca −3 como factor y completa el cuadrado: −3(t²−4t)=−3[(t−2)²−4]=12−3(t−2)². El cuadrado vale cero cuando t=2 segundos. La altura máxima es 12 m."
  ],
  "quadratics--formula": [
    "¿Para qué valor de k tiene la ecuación 2x²−8x+k=0 exactamente una solución real y cuál es?",
    "Una raíz doble exige discriminante cero. Calcula (−8)²−4·2·k=64−8k. Al igualarlo a cero sale k=8. La raíz es −(−8)/(2·2)=2."
  ],
  "quadratics--polynomials": [
    "Sin dividir término a término, averigua qué número debe valer b para que x−2 divida x³+bx−10 exactamente.",
    "El resto al dividir por x−2 es el valor en 2. Sustituye: 8+2b−10=0 da b=1. Comprueba que 8+2−10=0."
  ],
  "quadratics--vieta": [
    "Dos raíces de x²−7x+9=0 se llaman r y s. ¿Cuánto vale 1/r+1/s sin calcular ninguna raíz?",
    "Vieta da r+s=7 y rs=9. Como el producto no es cero, ambas fracciones existen. Al poner denominador común queda (r+s)/(rs)=7/9."
  ],
  "quadratics--applications": [
    "Un teatro vende 60 entradas a 12 €. Por cada euro que rebaja vende 4 entradas más. ¿Qué rebaja entera entre 0 y 12 maximiza los ingresos?",
    "Llama d a la rebaja. El ingreso es (12−d)(60+4d)=720−12d−4d². Para cualquier d positivo se restan cantidades positivas. El máximo es 720 € con d=0."
  ],
  "quadratics--differences": [
    "Un mosaico tiene 3, 8, 15 y 24 piezas en sus cuatro primeras figuras. Si la segunda diferencia se mantiene, ¿cuántas tendrá la sexta?",
    "Las diferencias son 5, 7 y 9. Aumentan de dos en dos, así que siguen 11 y 13. La quinta figura tiene 35 piezas y la sexta 48. La condición sobre la segunda diferencia justifica la predicción."
  ],
  "inequalities--squares": [
    "Dos bolsas contienen en total 14 kg. ¿Qué reparto minimiza la suma de los cuadrados de sus masas?",
    "Con masas x y 14−x, la suma es 2(x−7)²+98. El término cuadrado alcanza cero cuando x=7. El mínimo es 98 kg² con 7 kg en cada bolsa."
  ],
  "inequalities--amgm": [
    "Un cartel rectangular tiene 36 dm². ¿Cuál es el menor perímetro posible, y cuándo se consigue?",
    "Si los lados positivos son a y b, ab=36. La media aritmética (a+b)/2 es al menos la geométrica √36=6. Entonces el perímetro 2(a+b) es al menos 24 dm. El cuadrado de lado 6 alcanza esa cota."
  ],
  "inequalities--means": [
    "Recorres media hora a 12 km/h y otra media hora a 24 km/h. Si en cambio hicieras dos tramos de 12 km a esas velocidades, ¿cambiaría tu media?",
    "Con tiempos iguales recorres 6+12=18 km en una hora. Con distancias iguales tardas 1+0,5=1,5 horas y recorres 24 km: 24/1,5=16 km/h. La media depende de qué se mantiene igual."
  ],
  "inequalities--triangle": [
    "Dos caminos desde un cruce hasta dos refugios miden 3 y 8 km en línea recta. ¿Podrían los refugios estar a 4 km entre sí? ¿Y a 7?",
    "La distancia directa está entre la diferencia 8−3=5 y la suma 8+3=11. Cuatro es imposible. Siete está estrictamente entre los límites y permite un triángulo. Los extremos corresponden a puntos alineados."
  ],
  "inequalities--cauchy": [
    "Un vector (x,y) tiene longitud 2. ¿Cuál es el mayor valor de 5x+12y y dónde se alcanza?",
    "El vector (5,12) mide 13. Cauchy–Schwarz da 5x+12y≤2·13=26. Para alcanzar el máximo toma la misma dirección: (x,y)=(10/13,24/13)."
  ],
  "inequalities--rearrange": [
    "Tres tareas duran 2, 5 y 8 horas. Cada una se paga a una de las tarifas de 4, 6 y 9 € por hora, cada tarifa una vez. ¿Cómo minimizas el coste?",
    "Asigna 8 h a 4 €, 5 h a 6 € y 2 h a 9 €. Cuesta 32+30+18=80 €. Intercambiar 4 y 9 entre las tareas extremas añadiría (8−2)(9−4)=30 €. El mismo argumento elimina cada pareja ordenada en el mismo sentido."
  ],
  "inequalities--bernoulli": [
    "Una batería conserva el 98 % de su carga por ciclo. Tras seis ciclos, ¿puedes garantizar que conserva al menos el 88 % sin calcular seis potencias?",
    "La fracción restante es (1−0,02)⁶. Bernoulli con x=−0,02 da (1+x)⁶≥1+6x=0,88. El 88 % es una cota inferior."
  ],
  "circles--inscribed": [
    "Un arco menor AB mide 110°. Un punto P está sobre el arco mayor AB y Q sobre el menor. ¿Cuánto miden APB y AQB?",
    "Cada ángulo inscrito intercepta el arco que no contiene a su vértice. P intercepta 110°, así que APB=55°. Q intercepta 360°−110°=250°, así que AQB=125°."
  ],
  "circles--thales": [
    "AB mide 10 cm y es un diámetro. Para un punto P de la circunferencia distinto de A y B, AP mide 8 cm. ¿Cuánto mide PB?",
    "El ángulo APB es recto por Tales. AB es la hipotenusa. Pitágoras da PB²=10²−8²=36, de modo que PB=6 cm."
  ],
  "circles--cyclic": [
    "Un cuadrilátero convexo tiene ángulos consecutivos de 80°, 95°, 100° y 85°. ¿Qué decisión puedes tomar sobre una circunferencia por sus cuatro vértices?",
    "Los ángulos opuestos primero y tercero suman 80°+100°=180°. Por el recíproco del criterio de los opuestos suplementarios, los cuatro vértices son concíclicos. La otra pareja suma también 180°."
  ],
  "circles--tangents": [
    "Dos tangentes desde P tocan una circunferencia en A y B. El recorrido P–A–B–P mide 29 cm y AB mide 9 cm. ¿Cuánto vale PA?",
    "Las tangentes desde P tienen igual longitud. Si PA=PB=t, el perímetro es 2t+9=29. Por tanto t=10 cm."
  ],
  "circles--arcs": [
    "Un limpiaparabrisas barre 90° entre dos radios de 20 y 50 cm. ¿Qué superficie limpia en ese barrido?",
    "Es una cuarta parte de una corona circular. Resta las áreas de los dos sectores: (π/4)(50²−20²)=525π cm². Restar los radios antes de elevar al cuadrado cambiaría el área."
  ],
  "circles--power": [
    "Desde P salen dos secantes. En la primera, desde P hasta la entrada hay 3 cm y dentro del círculo hay 9 cm. En la segunda hay 4 cm hasta entrar. ¿Cuánto mide su tramo interior?",
    "La potencia es exterior por longitud total: 3·(3+9)=36. En la segunda, 4·(4+x)=36. La longitud total es 9 y el tramo interior x=5 cm."
  ],
  "circles--nine-point": [
    "En un triángulo, el circuncentro O y el ortocentro H distan 12 cm. El circunradio mide 10 cm. ¿Pasa O por la circunferencia de los nueve puntos?",
    "Su centro N es el punto medio de OH, por lo que NO=6 cm. Su radio es la mitad de 10, es decir, 5 cm. Como 6 es mayor que 5, O queda fuera."
  ],
  "constructions--tools": [
    "Dado un segmento AB de 5 cm, dibujas dos circunferencias, una con centro en cada extremo y ambas de radio AB. ¿Cuántos terceros vértices equiláteros obtienes y cómo sabes que sirven?",
    "Las circunferencias se cortan en dos puntos, a lados distintos de AB. Cada uno dista 5 cm de A y de B, así que los tres lados miden 5 cm. Los dos triángulos son reflejos respecto de AB."
  ],
  "constructions--bisect": [
    "Buscas un punto de un camino recto que diste lo mismo de dos casas A y B. ¿Qué debes construir y cuándo tendrías infinitas opciones?",
    "Traza la mediatriz de AB con arcos iguales desde A y B. Sus puntos están a igual distancia de las casas. Si corta al camino una vez, hay una opción. Si coincide con él, sirven todos sus puntos; si es paralela y distinta, ninguno."
  ],
  "constructions--perp": [
    "Un punto P está fuera de una recta r. ¿Cómo construyes con regla y compás el punto de r más cercano a P?",
    "Dibuja una circunferencia de centro P suficientemente grande para cortar r en A y B. Construye la mediatriz de AB. P pertenece a ella porque PA=PB. Su cruce con r es el pie buscado. Cualquier otro punto de r da una hipotenusa más larga."
  ],
  "constructions--tangent": [
    "Una circunferencia tiene centro O y radio 5 cm. ¿Qué construcción da los puntos de tangencia desde P si OP=13 cm, y cuánto mide cada segmento tangente?",
    "Dibuja la circunferencia de diámetro OP. En cada cruce T con la primera, OTP es recto por Tales: OT es perpendicular a PT. Pitágoras da PT=√(13²−5²)=12 cm. Hay dos cruces porque P es exterior."
  ],
  "constructions--hexagon": [
    "Inscribes un hexágono regular en una circunferencia de radio 4 cm. ¿Cuánto mide la diagonal que salta exactamente un vértice?",
    "Dos lados consecutivos abarcan 120° en el centro. La perpendicular desde el centro a la diagonal divide ese ángulo en dos de 60°. Media diagonal mide 4 sen 60°=2√3 cm, así que la diagonal mide 4√3 cm."
  ],
  "constructions--squares": [
    "Ya tienes un cuadrado inscrito. ¿Qué pasa con el perímetro inscrito si añades los puntos medios de sus cuatro arcos para construir un octágono?",
    "Cada lado AB se reemplaza por AC y CB, donde C es el punto medio del arco. Como A,C,B no están alineados, AC+CB supera a AB. El perímetro inscrito aumenta y sigue por debajo de la longitud de la circunferencia."
  ],
  "constructions--gauss": [
    "¿Qué polígonos regulares de 34 y 68 lados puedes construir si ya sabes construir el de 17?",
    "Ambos. Biseca cada ángulo central del de 17 lados para obtener 34 vértices equiespaciados. Repite para obtener 68. Multiplicar por dos conserva la posibilidad de construcción."
  ],
  "constructions--numbers": [
    "En una recta marcas A,B,C en ese orden, con AB=2 y BC=8. Sobre AC como diámetro dibujas un semicírculo. La perpendicular por B corta el arco en D. ¿Cuánto mide BD?",
    "ADC es rectángulo y BD es la altura a la hipotenusa. Los dos triángulos pequeños son semejantes, así que AB/BD=BD/BC. Resulta BD²=2·8=16 y BD=4 unidades."
  ],
  "constructions--impossible": [
    "¿Que no se pueda trisecar cualquier ángulo con regla sin marcas y compás implica que tampoco se puedan trisecar 90°?",
    "Un ángulo de 90° sí admite trisección. Construye un equilátero para obtener 60° y biseca ese ángulo para lograr 30°. Coloca rayos a 30° y 60° dentro del ángulo recto. El resultado imposible es un método que funcione para todos los ángulos."
  ],
  "origami--doubling": [
    "En un modelo ideal, una hoja mide 0,08 mm de grosor. ¿Cuántos dobleces hacen que la pila supere 1 cm por primera vez?",
    "Convierte 1 cm en 10 mm. Tras seis dobleces sería 0,08·64=5,12 mm. Tras siete, 0,08·128=10,24 mm. La primera vez es la séptima, bajo el supuesto de duplicación perfecta."
  ],
  "origami--flat": [
    "En un vértice interior concurren seis pliegues de una hoja que queda plana. Si cuatro son de montaña, ¿qué dice Maekawa? ¿Basta con contar para asegurar que la hoja se aplana?",
    "Los otros dos son de valle. La diferencia es 4−2=2, así que pasa la prueba de Maekawa. También importa la geometría: en un vértice plano los ángulos alternos deben sumar 180° según Kawasaki."
  ],
  "origami--triangle-fold": [
    "Has doblado un triángulo equilátero de lado 8 cm. ¿A qué distancia de la base cae su punta y qué superficie encierra?",
    "La altura por la punta divide la base en dos tramos de 4. Pitágoras da h²=8²−4²=48, así que h=4√3 cm. El área es 8h/2=16√3 cm²."
  ],
  "origami--haga": [
    "En un cuadrado de lado 8 cm llevas la esquina inferior izquierda al punto medio del borde superior. ¿A qué altura corta el pliegue el borde izquierdo?",
    "Sea h esa altura desde abajo. El punto del pliegue está a igual distancia de la esquina y de su imagen. Esas distancias son h y √(4²+(8−h)²). Al cuadrar, h²=16+64−16h+h²; queda h=5 cm. El tramo superior mide 3 cm."
  ],
  "origami--trisect": [
    "Un cubo tiene arista 3 cm. Para duplicar su volumen con una construcción de origami, ¿debe medir 6 cm la nueva arista? ¿Qué longitud buscas?",
    "El volumen inicial es 27 cm³ y el objetivo es 54 cm³. La arista x cumple x³=54, de modo que x=3∛2 cm. Una arista de 6 daría 216 cm³. La raíz cúbica explica la relación con construcciones cúbicas por plegado."
  ],
  "origami--engineering": [
    "Un panel Miura ocupa 18 dm² desplegado de frente al sol. Al inclinar el panel plano 60° respecto de esa posición, ¿qué área proyecta perpendicularmente a los rayos?",
    "La proyección reduce una dimensión por el factor cos 60°=1/2 y conserva la perpendicular a la inclinación. El área aparente es 18/2=9 dm². El material sigue midiendo 18 dm²."
  ],
  "origami--parabola-fold": [
    "Un foco está en (0,4) y la directriz es y=0. Llevas el foco al punto (0,0) al doblar. ¿Dónde toca la parábola ese pliegue?",
    "El pliegue es la mediatriz entre (0,4) y (0,0), es decir, y=2. En (0,2) las distancias al foco y a la directriz valen 2. Para otro punto (x,2) la distancia al foco es √(x²+4)>2. El único contacto es el vértice (0,2)."
  ],
  "perspective--pinhole": [
    "Una cámara estenopeica da una imagen de 4 cm para un objeto a 2 m. Alejas el mismo objeto hasta 3 m sin mover la pantalla. ¿Qué altura tendrá la imagen?",
    "Por semejanza, altura de imagen por distancia al objeto permanece constante al fijar la cámara y el objeto. Así, 4·2=h·3 y h=8/3 cm. El aumento de distancia encoge la imagen."
  ],
  "perspective--vanishing": [
    "En una foto horizontal, una avenida recta se aleja de la cámara y contiene farolas verticales idénticas. ¿Deben fugar al mismo punto sus bordillos y sus postes?",
    "Los bordillos paralelos comparten una dirección que se aleja y fugan a un punto del horizonte. Los postes tienen otra dirección. Con cámara nivelada y plano de imagen vertical, los postes son paralelos al plano de imagen y sus imágenes quedan paralelas."
  ],
  "perspective--crossratio": [
    "Cuatro marcas alineadas están en 0, 1, 2 y 4. Las marcas se llaman A, B, C y D en ese orden. ¿Podrían verse, tras una perspectiva, en 0, 1, 2 y 3 en ese orden?",
    "Para la primera fila, (2/1)/(4/3)=3/2. Para la segunda, (2/1)/(3/2)=4/3. Al ser distintas las razones dobles, una proyección perspectívica no lleva esas cuatro marcas a esas cuatro posiciones en ese orden."
  ],
  "perspective--infinity": [
    "En coordenadas homogéneas, los puntos (1,2,0) y (2,4,0) ¿representan dos direcciones diferentes? ¿Qué indica el último cero?",
    "El segundo triple es el primero multiplicado por 2. Coordenadas homogéneas proporcionales por un factor no nulo representan el mismo punto. La coordenada final cero lo sitúa en la recta del infinito: ambas escrituras dan la misma dirección."
  ],
  "perspective--shadows": [
    "Dos postes verticales de 2 y 5 m proyectan sombras sobre el mismo suelo horizontal bajo un mismo sol. La del primero mide 3 m. ¿Cuánto mide la del segundo y qué hipótesis usas?",
    "Los rayos solares se consideran paralelos. Los triángulos formados por poste, sombra y rayo tienen los mismos ángulos. La razón sombra/altura es 3/2; la otra sombra mide 5·3/2=7,5 m. Una lámpara cercana puede dar otra razón."
  ],
  "perspective--anamorphosis": [
    "Para un observador fijo, un modelo de proyección acorta las longitudes en la dirección de la carretera por un factor 1/5 y deja iguales las transversales. ¿De qué tamaño pintarías un círculo aparente de 2 m de diámetro?",
    "La anchura pintada puede ser 2 m. La longitud pintada debe ser 2/(1/5)=10 m para que se vea de 2 m. En este modelo se pinta una elipse de ejes completos 10 y 2 m, alargada en el sentido de la carretera."
  ],
  "perspective--stereo": [
    "Una cámara estéreo tiene focal de 600 píxeles y separación entre cámaras de 0,10 m. Un punto da 20 píxeles de disparidad. Si se midieran 19 en cambio, ¿qué profundidad resultaría?",
    "Con Z=fb/d, los 20 píxeles dan 600·0,10/20=3 m. Con 19, Z=60/19≈3,16 m. Una disparidad más pequeña hace parecer el objeto más lejano. Los píxeles se cancelan y queda la unidad de la separación."
  ],
  "conics--slicing": [
    "Un plano perpendicular al eje corta las dos hojas de un cono doble justo en su vértice. ¿Qué figura comparte con el cono?",
    "Solo el vértice. A esa altura el radio del corte es cero."
  ],
  "conics--ellipse": [
    "En una elipse, un punto dista 2 y 8 de los focos. ¿Cuánto mide el eje mayor?",
    "La suma de distancias es constante e igual a 2a. El eje mayor mide 10."
  ],
  "conics--parabola": [
    "Una parábola tiene foco (3,1) y directriz x=−1. ¿Dónde está el vértice?",
    "El eje es horizontal, y=1. A medio camino entre x=3 y x=−1 se obtiene (1,1)."
  ],
  "conics--eccentricity": [
    "Un punto de una cónica dista 6 del foco y 4 de la directriz. ¿Qué tipo de cónica es?",
    "El cociente 6/4=1,5 supera 1. Es una hipérbola."
  ],
  "conics--hyperbola": [
    "Dos estaciones distan 9 km. ¿Puede una hipérbola de focos esas estaciones tener diferencia de distancias 11 km?",
    "No. La desigualdad triangular limita esa diferencia a la distancia entre focos, 9 km."
  ],
  "conics--recognise": [
    "¿Representa x²+4y²+4=0 una elipse real?",
    "No hay puntos reales. El lado izquierdo siempre vale al menos 4."
  ],
  "conics--tilted": [
    "El criterio B²−4AC da cero en y²=0. ¿Qué dibujarías?",
    "Una sola recta, y=0, contada dos veces. El criterio por sí solo permite casos degenerados."
  ],
  "trig--soh-cah-toa": [
    "Una cuerda tensa de 13 m toca el suelo a 5 m del pie de un mástil vertical. ¿Cuál es el seno del ángulo con el suelo?",
    "La altura es √(13²−5²)=12 m. El seno es opuesto entre hipotenusa, 12/13."
  ],
  "trig--special-angles": [
    "Dos postes de 2 m forman con el suelo ángulos de 30° y 60°. ¿Qué diferencia hay entre las alturas de sus puntas?",
    "Las alturas son 2·sen30°=1 y 2·sen60°=√3. La diferencia es √3−1 m."
  ],
  "trig--unit-circle": [
    "El punto del círculo unidad tiene x=−0,6 e y negativa. ¿Qué seno representa?",
    "y²=1−0,36=0,64. En la mitad inferior y=−0,8, que es el seno."
  ],
  "trig--radians": [
    "Una rueda de radio 0,4 m rueda 3 m sin resbalar. ¿Cuántos radianes gira?",
    "La longitud recorrida es rθ. Por tanto θ=3/0,4=7,5 rad."
  ],
  "trig--sine-waves": [
    "Una boya alcanza máximos a los 2 y 8 segundos, sin otros máximos entre ellos. ¿Cuál es su frecuencia?",
    "Entre máximos consecutivos pasan 6 s. Hace 1/6 de ciclo por segundo, así que f=1/6 Hz."
  ],
  "trig--law-of-cosines": [
    "Un marco triangular tiene lados 4, 5 y 8. ¿Es obtuso su mayor ángulo?",
    "8²=64 supera 4²+5²=41. En la ley de los cosenos eso exige un coseno negativo y un ángulo obtuso."
  ],
  "trig--law-of-sines": [
    "En un triángulo, al ángulo A=30° se opone a=3. Si b=7, ¿puede existir?",
    "La ley de los senos exigiría sen B=7·sen30°/3=7/6. Es imposible."
  ],
  "trig--area-sine": [
    "¿Basta saber que dos lados miden 6 y 10 para asegurar que el área es 30?",
    "El área vale 30·sen C, donde C es el ángulo comprendido. Solo alcanza 30 cuando C=90°."
  ],
  "trig--heights": [
    "Una persona mide un ángulo de elevación de 45° desde sus ojos a 1,6 m del suelo. Está a 12 m horizontales de la torre. ¿Qué altura obtiene?",
    "Sobre el nivel de los ojos hay 12·tan45°=12 m. Al añadir 1,6 m resulta 13,6 m."
  ],
  "trig--bearings": [
    "Caminas 3 km al oeste y 3 al norte. ¿Qué rumbo medido desde el norte en sentido horario lleva del origen al final?",
    "Los desplazamientos son iguales. La dirección está 45° al oeste del norte, es decir, 360°−45°=315°."
  ],
  "trigid--pythagorean": [
    "Si cos t=−12/13 y t está en el tercer cuadrante, ¿cuál es sen t?",
    "sen²t=1−144/169=25/169. En el tercer cuadrante el seno es negativo: −5/13."
  ],
  "trigid--addition": [
    "Calcula sen(45°−30°) exactamente.",
    "La fórmula de diferencia da (√2/2)(√3/2)−(√2/2)(1/2)=(√6−√2)/4."
  ],
  "trigid--double": [
    "Si cos u=−1/2 y 0<u<π, ¿cuál es cos(u/2)?",
    "u/2 está en el primer cuadrante. La raíz positiva de (1+cos u)/2 da 1/2."
  ],
  "trigid--tangent": [
    "Las pendientes de dos rectas son 2 y −1/2. ¿Cómo hallas el ángulo sin dividir entre cero?",
    "Su producto es −1. Sus vectores (1,2) y (1,−1/2) tienen producto escalar cero. Forman 90°."
  ],
  "trigid--combining": [
    "¿Puede 5 sen t+12 cos t alcanzar 14?",
    "Su amplitud es √(5²+12²)=13. Como el valor máximo es 13, no alcanza 14."
  ],
  "trigid--products": [
    "Reescribe 2 cos(4t) cos(t) como suma de dos oscilaciones.",
    "La fórmula 2 cos A cos B=cos(A+B)+cos(A−B) da cos(5t)+cos(3t)."
  ],
  "trigid--proofs": [
    "¿Es (1−cos²x)/sen x=sen x una identidad para todo x real?",
    "El numerador es sen²x y se puede simplificar si sen x≠0. La expresión original no existe en múltiplos de π."
  ],
  "trigid--equations": [
    "Resuelve 2 sen²x=sen x en [0,2π).",
    "Factoriza sen x(2 sen x−1)=0. Se obtienen 0, π, π/6 y 5π/6. Dividir por sen x perdería dos soluciones."
  ],
  "polar--parametric": [
    "Una curva sigue x=t², y=t, para −2≤t≤2. ¿En qué orden pasa por (1,1) y (1,−1)?",
    "El parámetro vale y. Pasa primero por (1,−1) al valer t=−1 y después por (1,1) al valer t=1."
  ],
  "polar--lissajous": [
    "En x=cos(2t), y=sen(3t), ¿cuántas oscilaciones completas hace cada coordenada entre 0 y 2π?",
    "x completa dos ciclos e y tres. El cociente de frecuencias es 2:3."
  ],
  "polar--spirograph": [
    "Un engranaje de 8 dientes rueda por dentro de un aro de 20. ¿Cuántas vueltas al aro hacen falta para repetir la orientación en el punto inicial?",
    "En cada vuelta la orientación cambia (20−8)/8=3/2 vueltas en valor absoluto. Tras dos vueltas al aro el giro es entero."
  ],
  "polar--coords": [
    "Un radar da (−4,30°) en coordenadas polares. Expresa el mismo punto con radio positivo.",
    "Invierte el sentido sumando 180°. Las coordenadas son (4,210°)."
  ],
  "polar--polargraphs": [
    "Para r=2+2 cos θ, ¿dónde corta la curva el eje vertical?",
    "Con θ=π/2 y 3π/2 se obtiene r=2, luego (0,2) y (0,−2). En θ=π también pasa por el origen."
  ],
  "polar--roses": [
    "¿Tiene r=3 sen(5θ) diez pétalos?",
    "Tiene cinco. Al sumar π al ángulo cambia el signo del radio y se vuelve al mismo punto."
  ],
  "polar--spirals": [
    "En r=2θ, con θ en radianes, ¿cuánto separa dos vueltas consecutivas sobre el mismo rayo?",
    "El ángulo aumenta 2π y el radio crece 2·2π=4π unidades."
  ],
  "polar--patterns": [
    "Para un micrófono con amplitud relativa (1+cos θ)/2, ¿qué fracción de la potencia frontal recoge a 90°?",
    "La amplitud relativa es 1/2. La potencia relativa es su cuadrado, 1/4."
  ],
  "maps--eratosthenes": [
    "Dos puntos del mismo meridiano distan 700 km y abarcan 7°. ¿Qué circunferencia de la esfera estimas?",
    "7° son 7/360 de la vuelta. La circunferencia estimada es 700·360/7=36 000 km."
  ],
  "maps--latlon": [
    "¿Qué fracción de la longitud del ecuador mide el paralelo de latitud 60° en una esfera?",
    "Su radio es R cos60°=R/2. Su circunferencia también es la mitad."
  ],
  "maps--greatcircles": [
    "¿Determinan dos puntos antípodas una única ruta mínima sobre una esfera?",
    "No. Cualquier semicircunferencia máxima que los una mide πR. Hay infinitas."
  ],
  "maps--routes": [
    "Dos puertos ecuatoriales están a 170° E y 170° O. ¿Qué arco mínimo los separa?",
    "La diferencia de longitudes escrita es 340°. El arco menor cruza el antimeridiano y abarca 20°, es decir, πR/9."
  ],
  "maps--triangles": [
    "Un triángulo esférico en una esfera de radio 3 tiene ángulos de 90°, 90° y 60°. ¿Qué área ocupa?",
    "El exceso es 240°−180°=60°=π/3. El área es R² por el exceso en radianes, 3π."
  ],
  "maps--mercator": [
    "La escala lineal local de Mercator es 3 en cierta latitud. ¿Por qué factor exagera el área de un parche pequeño?",
    "Las dos dimensiones locales se multiplican por 3. El área se multiplica aproximadamente por 9."
  ],
  "maps--projections": [
    "Hay que colorear países según cuántos km² de bosque conservan. ¿Por qué elegir una proyección equivalente?",
    "Conserva las proporciones de área. Una misma extensión de bosque ocupa la misma superficie en el mapa a la escala elegida."
  ],
  "probability--counting": [
    "Se lanzan dos dados justos. ¿Cuántos resultados ordenados dan una diferencia absoluta de cuatro?",
    "Sirven (1,5), (5,1), (2,6) y (6,2). Son 4 de 36, con probabilidad 1/9."
  ],
  "probability--large-numbers": [
    "Alguien ha sacado cara 70 veces en 100 tiradas de una moneda justa. ¿Cuántas caras se esperan en las siguientes 100 tiradas independientes?",
    "Se esperan 100·1/2=50. El recuento anterior no modifica las probabilidades siguientes."
  ],
  "probability--and-or-not": [
    "Una ruleta tiene diez sectores iguales numerados del 1 al 10. ¿Cuánto vale P(par o múltiplo de 3)?",
    "Hay cinco pares, tres múltiplos de 3 y el 6 aparece en ambos grupos. La unión contiene siete números y su probabilidad es 7/10."
  ],
  "probability--trees": [
    "Una caja tiene 4 bolas verdes y 2 blancas. Sacas dos sin devolver. Si la primera es blanca, ¿cuál es la probabilidad de sacar verde a continuación?",
    "Quedan 4 verdes entre 5 bolas. La probabilidad condicional es 4/5."
  ],
  "probability--expected-value": [
    "Una caja sorpresa da 8 puntos con probabilidad 1/4 y quita 1 en otro caso. ¿Cuál es la ganancia media por caja?",
    "8·1/4−1·3/4=5/4 puntos. Ese promedio puede no ser un resultado individual."
  ],
  "probability--monty-hall": [
    "Un presentador conoce el premio entre cinco puertas. Tras tu elección siempre abre tres vacías. ¿Con qué probabilidad ganas cambiando a la última cerrada?",
    "Tu primera puerta tenía probabilidad 1/5. Siempre que fallaste al principio, las aperturas dejan el premio en la otra puerta. Cambiar gana con 4/5."
  ],
  "probability--bayes": [
    "De 200 piezas, 20 son defectuosas. Un control marca 18 defectuosas y 12 buenas. Entre las marcadas, ¿qué fracción es defectuosa?",
    "Hay 30 marcadas y 18 de ellas son defectuosas. La fracción es 18/30=60 %."
  ],
  "probability--birthday": [
    "En un calendario imaginario con diez días equiprobables, ¿qué probabilidad hay de que tres personas independientes compartan algún cumpleaños?",
    "La probabilidad de que los tres sean distintos es 1·9/10·8/10=0,72. El complemento es 0,28."
  ],
  "probability--streaks": [
    "En cuatro lanzamientos justos, ¿cuál es la probabilidad de alguna racha de tres caras consecutivas?",
    "Sirven CCCC, CCCX y XCCC, con X=cruz. Son tres secuencias de dieciséis: 3/16."
  ],
  "geoprob--montecarlo": [
    "Una figura está dentro de un rectángulo de área 30. Caen dentro de la figura 240 de 400 puntos uniformes. ¿Qué área estimas?",
    "La fracción observada es 0,6. Multiplicada por 30 da 18 unidades cuadradas."
  ],
  "geoprob--buffon": [
    "Unas líneas paralelas distan 4 cm. Para una aguja de 2 cm con posición y orientación uniformes, ¿cuántos cruces esperarías en 1000 lanzamientos?",
    "Como la longitud no supera la separación, p=2L/(πd)=1/π. La esperanza es 1000/π, unos 318."
  ],
  "geoprob--stick": [
    "Un palo de 1 m se corta a 0,2 m y 0,7 m del mismo extremo. ¿Forman triángulo los trozos?",
    "Miden 0,2, 0,5 y 0,3 m. Los dos pequeños suman justo 0,5. Solo forman una figura degenerada."
  ],
  "geoprob--bertrand": [
    "Una persona elige cuerdas por extremos uniformes en el borde y otra elige uniformemente su punto medio en el disco. ¿Qué deben acordar para comparar resultados?",
    "Han de acordar el procedimiento de muestreo. Ambos producen cuerdas, pero conceden pesos distintos a las distancias del centro."
  ],
  "geoprob--meeting": [
    "Dos amigos llegan independientemente entre las 12 y las 13. Ambos esperan 30 min. ¿Con qué probabilidad se ven?",
    "En el cuadrado 60×60 quedan fuera dos triángulos de catetos 30. La probabilidad es 1−900/3600=3/4."
  ],
  "geoprob--waiting": [
    "Un autobús alterna intervalos de 5 y 15 minutos. Si llegas en un instante uniforme, ¿con qué probabilidad caes en el intervalo largo?",
    "En cada ciclo de 20 minutos, 15 pertenecen al intervalo largo. La probabilidad es 15/20=3/4."
  ],
  "geoprob--acute": [
    "Tres puntos en una circunferencia dejan arcos de 100°, 100° y 160°. ¿El triángulo es acutángulo?",
    "Cada ángulo inscrito mide la mitad del arco opuesto. Los ángulos son 50°, 50° y 80°, todos menores que 90°."
  ],
  "decisions--ev": [
    "Una feria cobra 6 fichas por un sobre. Dentro hay 10 fichas con probabilidad 1/2 o 4 con probabilidad 1/2. ¿Cuál es la ganancia neta esperada?",
    "El contenido medio es 7. Restando la entrada se gana 1 ficha por sobre en promedio."
  ],
  "decisions--petersburg": [
    "Se paga 2ⁿ si la primera cara sale en la tirada n≤4 y cero si no sale cara en las cuatro. ¿Cuál es el premio medio?",
    "Para cada n=1,2,3,4, la probabilidad es 2⁻ⁿ. Cada término aporta 1 y la suma vale 4."
  ],
  "decisions--utility": [
    "Con utilidad u(x)=√x se sortea recibir 0 o 100 fichas, equiprobables. ¿Qué suma segura tiene la misma utilidad?",
    "La utilidad esperada es (0+10)/2=5. La suma segura satisface √x=5, luego x=25 fichas."
  ],
  "decisions--kelly": [
    "En un simulador, una moneda justa duplica lo apostado si aciertas y lo pierde si fallas. ¿Qué fracción de Kelly maximiza el crecimiento a largo plazo?",
    "Con pago neto uno a uno y p=q=1/2, f=p−q=0. Una participación positiva introduce variación sin ventaja."
  ],
  "decisions--stopping": [
    "Tres cuadros llegan en orden aleatorio. Descartas el primero y aceptas el siguiente que lo supere, o el último si ninguno lo supera. ¿Cuándo eliges el mejor?",
    "Si el mejor llega segundo, siempre aciertas (1/3). Si llega tercero, aciertas cuando el primero supera al segundo (1/6). Total 1/2."
  ],
  "decisions--information": [
    "Una fábrica elige producir un lote para un día de feria. Ganaría 10 con sol y perdería 6 con lluvia, equiprobables. ¿Cuánto vale saber el tiempo perfectamente?",
    "Sin previsión conviene producir, con esperanza 2. Con previsión solo produce con sol y obtiene 5 de media. La información vale 3."
  ],
  "decisions--bandits": [
    "Queda un único turno. Una caja paga con probabilidad conocida 0,6 y otra tiene probabilidad media estimada 0,5. Ambas dan un punto si pagan. ¿Cuál eliges para maximizar el premio esperado?",
    "La primera ofrece 0,6 puntos esperados frente a 0,5. No quedan turnos en los que aprovechar información adicional."
  ],
  "games--dilemma": [
    "Cooperar ambos da 3 puntos a cada uno. Desviarse solo da 5, y si ambos se desvían reciben 1. Quien coopera solo recibe 0. ¿Qué multa al que se desvía hace mejor cooperar si el otro coopera?",
    "Cooperar da 3 y desviarse da 5−m. Se exige 3>5−m, es decir, m>2; con multa 2 hay empate."
  ],
  "games--nash": [
    "Dos jugadores ganan 1 si eligen el mismo color y 0 si difieren. Solo hay rojo y azul. ¿Qué pares son equilibrios puros?",
    "Rojo-rojo y azul-azul. En cada pareja coincidente desviarse reduce el pago a cero; con colores distintos alguien puede mejorar."
  ],
  "games--mixed": [
    "Un jugador quiere acertar cara o cruz de una ficha elegida por su rival. ¿Qué mezcla le garantiza un acierto medio de 1/2 independientemente del rival?",
    "Elegir cara y cruz equiprobablemente. Ante cualquier elección rival, exactamente una de las dos predicciones acierta."
  ],
  "games--repeated": [
    "Dos jugadores cooperan si ambos lo hicieron antes. Una señal falsa anuncia una desviación. ¿Qué riesgo tiene castigar para siempre?",
    "Una sola señal equivocada puede iniciar castigo permanente aunque nadie quisiera desviarse. Debe distinguirse acción real y observación."
  ],
  "games--sequential": [
    "En un árbol, la opción A acaba en (3,1). B permite al segundo jugador elegir (5,0) o (2,4). ¿Qué elige el primero si ambos maximizan su propio pago?",
    "El segundo preferiría (2,4), pues 4>0. El primero anticipa 2 con B y prefiere A, que da 3."
  ],
  "games--auctions": [
    "Valoras una pieza en 50 fichas y pujas 45. Tu rival puja 32. ¿Qué diferencia de beneficio hay entre primer y segundo precio?",
    "Con primer precio ganas 50−45=5. Con segundo precio ganas 50−32=18. La diferencia es 13 fichas."
  ],
  "games--hawkdove": [
    "Dos halcones se disputan un recurso de valor 8 con igual probabilidad de ganar. El perdedor paga un coste de 12. ¿Qué pago medio obtiene cada uno?",
    "La mitad de las veces recibe 8 y la otra mitad −12. El promedio es −2."
  ],
  "matching--stable": [
    "Ana prefiere X a Y, pero está con Y. X prefiere a su pareja actual frente a Ana. ¿Forman Ana y X una pareja bloqueante?",
    "No. Para bloquear, ambos tendrían que preferirse mutuamente a sus parejas actuales."
  ],
  "matching--galeshapley": [
    "X guarda provisionalmente la solicitud de Bea. Llega Ana y X prefiere a Ana. ¿Quién vuelve a proponer?",
    "X conserva a Ana y rechaza a Bea. Bea propone a su siguiente opción pendiente."
  ],
  "matching--vickrey": [
    "Tres pujas selladas valen 17, 26 y 31. El ganador valora el objeto en 38. ¿Qué excedente obtiene en una subasta de segundo precio sin reserva?",
    "Gana quien pujó 31 y paga 26. Su excedente es 38−26=12."
  ],
  "matching--cake": [
    "Ana divide una tarta en dos trozos que valora al 50 %. Luis valora esos trozos al 20 % y al 80 %. Luis elige primero. ¿Siente envidia alguno?",
    "Luis escoge el de 80 %. Ana valora ambas porciones igual. Ninguno preferiría la porción ajena."
  ],
  "matching--rent": [
    "Dos habitaciones cuestan juntas 800. Eva valora la grande 100 más que la pequeña y Leo solo 40 más. Si la grande cuesta 430, ¿quién debe ocuparla para que ninguno envidie al otro?",
    "La pequeña cuesta 370 y el sobreprecio es 60. Eva prefiere pagar esos 60 por una mejora que valora en 100; Leo prefiere ahorrarlos."
  ],
  "matching--kidneys": [
    "En un grafo de intercambio hay flechas A→B, B→C y C→A. No hay otras. ¿Puede cerrarse un intercambio entre solo dos vértices?",
    "No hay dos flechas recíprocas. El ciclo disponible necesita los tres vértices y vuelve al origen al tercer paso."
  ],
  "matching--assignment": [
    "Dos tareas X e Y cuestan a Ana 1 y 2 horas, y a Luis 2 y 10. ¿Cómo minimizas el total si hacen una cada uno?",
    "Ana en X y Luis en Y suman 11. Ana en Y y Luis en X suman 4. La segunda asignación es óptima."
  ],
  "voting--methods": [
    "En una votación, 4 personas ordenan A>B>C, 3 ordenan B>C>A y 2 ordenan C>B>A. ¿Coinciden pluralidad y Borda con puntos 2,1,0?",
    "Pluralidad elige A con 4 primeras preferencias. Borda da A=8, B=12 y C=7; elige B."
  ],
  "voting--paradoxes": [
    "Tres votantes ordenan A>B>C, B>C>A y C>A>B. ¿Quién derrota a todos en comparaciones por parejas?",
    "A vence a B, B vence a C y C vence a A, cada vez por 2 a 1. No hay ganador de Condorcet."
  ],
  "voting--irv": [
    "Hay 5 papeletas A>C>B, 4 B>C>A y 3 C>B>A. Con eliminación instantánea, ¿quién gana?",
    "C sale primero. Sus 3 papeletas pasan a B, que suma 7 frente a 5 y gana."
  ],
  "voting--gerrymander": [
    "Tres distritos iguales votan A frente a B con resultados 51–49, 51–49 y 0–100. ¿Qué proporción de escaños y votos tiene A?",
    "A gana dos de tres escaños. Reúne 102 de 300 votos, un 34 %."
  ],
  "voting--apportionment": [
    "Reparte 5 asientos por restos mayores con cuotas 2,45, 1,35 y 1,20.",
    "Se asignan inicialmente 2,1,1. El asiento pendiente va al mayor resto, 0,45. El reparto final es 3,1,1."
  ],
  "voting--power": [
    "Tres socios tienen pesos 4, 3 y 1, con cuota 5. ¿Puede el socio de peso 1 cambiar el resultado?",
    "Sí, si se suma al socio de peso 4: pasan de 4 a 5. Por eso tiene poder decisivo en esa coalición."
  ],
  "voting--jury": [
    "Tres jueces aciertan cada uno con probabilidad 0,8, pero siempre copian al mismo juez. ¿Qué precisión tiene la mayoría?",
    "Acertarán o fallarán juntos. La mayoría tiene precisión 0,8. La mejora por agregación requería independencia."
  ],
  "epidemics--r-number": [
    "En una secuencia abstracta, cada fila contiene en promedio 1,5 veces tantas fichas como la fila que la precede. Si la primera tiene 8, ¿qué tamaño esperado tiene la tercera?",
    "Hay dos transiciones. Se calcula 8·1,5²=18 fichas esperadas."
  ],
  "epidemics--threshold": [
    "Una sucesión cumple aₙ₊₁=q·aₙ y empieza en un número positivo. Si q=1, ¿qué sucede?",
    "Cada término es igual al anterior. Es el caso frontera entre crecimiento y descenso para q positivo."
  ],
  "epidemics--sir": [
    "Tres cajas contienen en total 80 fichas. Se mueven 5 de A a B y 3 de B a C. ¿Cuánto varía B y cuánto varía el total?",
    "B gana 5−3=2 fichas. Ninguna entra ni sale del conjunto y el total sigue en 80."
  ],
  "epidemics--flatten": [
    "Dos secuencias semanales de encargos son (0,8,0) y (2,4,2). ¿Cuál necesita menor capacidad máxima para servir cada semana?",
    "Ambas suman ocho encargos. Los máximos son 8 y 4; la segunda requiere capacidad semanal de 4."
  ],
  "epidemics--endemic": [
    "Una caja recibe cuatro fichas y entrega cuatro cada turno. ¿Cómo puede permanecer constante su contenido aunque haya movimiento?",
    "El cambio neto por turno es 4−4=0. El equilibrio de cantidades admite flujos en ambos sentidos."
  ],
  "epidemics--chance": [
    "Dos reglas dan fichas extra. A siempre da una. B da cero o dos con igual probabilidad. ¿Basta la media para saber en cuál puede salir cero?",
    "Ambas medias valen 1. Con A la probabilidad de cero es 0 y con B es 1/2. Se necesita la distribución."
  ],
  "epidemics--base-rates": [
    "Dos modelos de lápiz llegan en lotes de 900 y 100. Se rompen 18 y 5, respectivamente. ¿Cuál tiene mayor proporción de roturas?",
    "El primero tiene 18/900=2 %; el segundo, 5/100=5 %. Hay que dividir por el tamaño de cada grupo."
  ],
  "counting--multiply": [
    "Un taller ofrece 3 cuadernos y 4 lápices. Solo con el cuaderno rojo se prohíbe un modelo de lápiz. ¿Cuántas parejas se pueden elegir?",
    "Hay 3·4=12 parejas antes de la restricción. Se descarta una y quedan 11."
  ],
  "counting--permutations": [
    "¿Cuántas ordenaciones distintas admite la palabra NANA?",
    "Las cuatro posiciones admiten 4! órdenes etiquetados. Dividir por 2! para cada letra repetida da 6."
  ],
  "counting--combinations": [
    "Se forma un comité de tres entre ocho personas y una persona concreta debe pertenecer. ¿Cuántos comités posibles hay?",
    "Ya hay una plaza ocupada. Se eligen dos entre siete sin orden: 7·6/2=21."
  ],
  "counting--pascal": [
    "En (x+y)⁶, ¿qué coeficiente lleva x⁴y²?",
    "Se eligen dos de los seis factores para aportar y y el resto aportan x. Hay C(6,2)=15."
  ],
  "counting--stars-bars": [
    "Reparte 7 fichas idénticas entre 3 cajas distintas, con al menos una en cada caja. ¿Cuántos repartos hay?",
    "Coloca una en cada caja. Para las 4 restantes hay C(4+3−1,3−1)=C(6,2)=15 repartos."
  ],
  "counting--inclusion": [
    "De 50 alumnos, 28 tocan piano, 22 guitarra y 8 ambos. ¿Cuántos no tocan ninguno?",
    "La unión contiene 28+22−8=42. Quedan 50−42=8."
  ],
  "counting--pigeonhole": [
    "¿Cuántos libros bastan para asegurar cuatro del mismo idioma si solo hay cinco idiomas?",
    "Con tres de cada idioma caben 15 sin alcanzar cuatro. Con 16 se fuerza una repetición cuádruple."
  ],
  "binary--counting": [
    "¿Cómo se escribe uno menos que 100000₂ en binario?",
    "100000₂ vale 32. Restar uno deja 31=16+8+4+2+1, es decir, 11111₂."
  ],
  "binary--bytes": [
    "¿Cuántos bytes ocupan 96 símbolos si cada símbolo se almacena en exactamente 2 bytes?",
    "Se multiplican 96 por 2, lo que da 192 bytes. El tamaño por símbolo forma parte del enunciado."
  ],
  "binary--hex": [
    "Un color tiene componentes hexadecimales 10, 20 y 40. ¿Qué componente tiene mayor intensidad y cuánto vale en decimal?",
    "La azul: 40₁₆=4·16+0=64. Las otras valen 16 y 32."
  ],
  "binary--information": [
    "Un símbolo aparece con probabilidad 1/8. ¿Cuánta información aporta verlo según −log₂p?",
    "Como 1/8=2⁻³, −log₂(1/8)=3 bits. Es la sorpresa de ese símbolo."
  ],
  "binary--error-correction": [
    "Un bloque con paridad par sufre exactamente dos cambios de bit. ¿Los detectará siempre el control de paridad?",
    "No. Dos cambios conservan la paridad del número de unos, de modo que el bloque sigue cumpliendo el control."
  ],
  "binary--negative": [
    "En complemento a dos de cinco bits, ¿qué entero representa 10001?",
    "El bit alto pesa −16 y el último pesa 1. El número vale −15."
  ],
  "binary--compression": [
    "¿Sirve {0,01,11} como código sin prefijo?",
    "No: 0 es prefijo de 01. Un lector no puede dar por terminada una palabra al ver el primer 0."
  ],
  "digital--gates": [
    "Un piloto se enciende si A está activo y B está apagado. ¿Qué salida da para (A,B)=(1,1) y (1,0)?",
    "La expresión es A Y NO B. Da 0 en el primer caso y 1 en el segundo."
  ],
  "digital--nand": [
    "¿Qué salida da NAND(A,NAND(A,A)) para cualquier bit A?",
    "NAND(A,A)=NO A. La salida es NO(A Y NO A), siempre 1."
  ],
  "digital--adders": [
    "Un sumador completo recibe 1, 0 y acarreo de entrada 1. ¿Qué emite?",
    "La suma entera es 2, que en binario es 10. Sale bit de suma 0 y acarreo 1."
  ],
  "digital--memory": [
    "Un registro de ocho bits guarda 10110001. La entrada cambia pero la señal de escritura queda desactivada. ¿Qué aparece en la salida del registro?",
    "Conserva 10110001 mientras no se escriba un nuevo valor. Guardar un estado distingue el registro de un circuito puramente combinacional."
  ],
  "digital--design": [
    "Un aviso se activa exactamente cuando dos sensores binarios difieren. ¿Qué filas de su tabla dan 1 y qué puerta lo hace?",
    "Las filas 01 y 10 dan 1. Es la función O exclusiva, XOR."
  ],
  "digital--select": [
    "Un multiplexor de cuatro entradas tiene los selectores 00 para I0, 01 para I1, 10 para I2 y 11 para I3. Las entradas son 1,0,1,0. ¿Qué sale con selector 11?",
    "11 selecciona la cuarta entrada, I3. Su valor es 0."
  ],
  "digital--seven-segment": [
    "En una pantalla de siete segmentos el 8 enciende todas las barras. Si falla solo la central, ¿a qué cifra se parecerá?",
    "Quedan las barras superior, inferior y cuatro laterales, que forman el 0."
  ],
  "algorithms--searching": [
    "Hay 31 tarjetas ordenadas distintas y se busca una que está presente comparando con la del centro. ¿Cuántas comparaciones bastan en el peor caso?",
    "Los tamaños máximos restantes son 15, 7, 3 y 1. Como máximo se comparan cinco centros."
  ],
  "algorithms--sorting": [
    "Fusiona las listas ya ordenadas [2,8,9] y [1,3,7]. ¿Qué comparación permite añadir el 7?",
    "Tras añadir 1,2 y 3, los primeros pendientes son 8 y 7. Se añade 7 y se copia el resto 8,9."
  ],
  "algorithms--big-o": [
    "Dos rutinas tardan exactamente n² y 100n operaciones. ¿Cuál es más rápida para n=50 y para n=200?",
    "Con 50, 2500<5000 y gana la cuadrática. Con 200, 40000>20000 y gana la lineal."
  ],
  "algorithms--hard-problems": [
    "Una persona entrega un itinerario que dice pasar por cada ciudad una sola vez y costar menos de 500. ¿Cómo comprobarías esa propuesta?",
    "Comprueba apariciones, enlaces y coste total. Verificar ese itinerario específico no exige probar todos los itinerarios posibles."
  ],
  "algorithms--paths": [
    "Hay trayectos A–B de 5, A–C de 2, C–B de 1 y B–D de 2. ¿Cuánto mejora la ruta A–D si permites pasar por C?",
    "Sin C, A–B–D cuesta 7. A–C–B–D cuesta 2+1+2=5. La mejora es 2."
  ],
  "algorithms--dp": [
    "Con saltos de 1 o 3 casillas, ¿cuántas secuencias llevan exactamente de 0 a 5?",
    "Sea F(0)=1 y F(n)=0 para n<0. El último salto da F(n)=F(n−1)+F(n−3). Los valores de 1 a 5 son 1,1,2,3,4."
  ],
  "algorithms--hashing": [
    "Una tabla asigna cada entero al cajón de su resto al dividir entre 5. ¿Pueden 12 y 27 guardarse en el mismo cajón?",
    "Ambos dejan resto 2. Hay colisión y el cajón necesita un mecanismo como una lista para distinguir las dos claves."
  ],
  "crypto--frequency": [
    "La letra M aparece diez veces en un texto de 40 letras. Si a cada letra le corresponde un símbolo distinto y a M le corresponde △, ¿qué frecuencia tiene △?",
    "Aparecerá diez veces entre cuarenta, un 25 %. Renombrar las categorías conserva sus recuentos."
  ],
  "crypto--vigenere": [
    "Un patrón de colores A,B,C,D se repite desde la posición 1. ¿Qué color corresponde a la posición 23?",
    "Restando uno y dividiendo entre cuatro queda resto 2. Se usa el tercer color, C."
  ],
  "crypto--otp": [
    "Una tira de seis bits contiene seis elecciones independientes y equiprobables. ¿Cuántas tiras diferentes hay y qué probabilidad tiene cada una?",
    "En cada posición hay dos opciones. Hay 2⁶=64 tiras y cada una tiene probabilidad 1/64."
  ],
  "crypto--diffiehellman": [
    "En aritmética modular, ¿por qué (gᵃ)ᵇ y (gᵇ)ᵃ dan el mismo resto para enteros positivos?",
    "Ambas potencias son g elevado a ab porque ab=ba. Números iguales tienen el mismo resto respecto del mismo módulo."
  ],
  "crypto--hashes": [
    "Una función asigna cualquier ficha a una etiqueta de tres bits. Si se etiquetan nueve fichas distintas, ¿pueden tener todas etiqueta diferente?",
    "Solo existen ocho etiquetas de tres bits. Por el principio del palomar, dos fichas comparten etiqueta."
  ],
  "crypto--rsa": [
    "Una clase tiene un par de claves complementarias para ilustrar el envío privado a Eva. ¿Quién necesita conocer la parte pública y quién custodia la privada?",
    "Cualquier remitente puede usar la parte pública de Eva. Eva custodia la parte privada correspondiente para leer los envíos dirigidos a ella."
  ],
  "crypto--signatures": [
    "Un museo verifica una firma de un documento con una clave pública ya vinculada al archivo histórico. ¿Qué pasa si se edita una palabra y se comprueba la firma antigua?",
    "La verificación debería fallar para el documento alterado. La firma vincula esos datos concretos con la clave firmante."
  ],
  "nim--positions": [
    "Puedes quitar 1, 2 o 3 fichas y gana quien retira la última. Con 14 fichas, ¿qué dejas a tu rival?",
    "Retira 2 y deja 12. Después completa a 4 cada pareja de jugadas, de modo que acabas retirando la última ficha."
  ],
  "nim--nim": [
    "Tres montones de Nim normal tienen 1, 4 y 7 fichas. ¿Qué movimiento deja suma nim nula?",
    "1 XOR 4=5, así que reduce 7 a 5. Entonces 1 XOR 4 XOR 5=0."
  ],
  "nim--stealing": [
    "Un argumento demuestra que el primer jugador puede ganar, pero no identifica su primera jugada. ¿Permite eso elegir una casilla ganadora concreta?",
    "No. Una prueba de existencia por robo de estrategia puede garantizar alguna jugada ganadora sin construirla explícitamente."
  ],
  "nim--grundy": [
    "Desde una posición se puede mover a opciones de valores de Grundy 0, 2 y 3. ¿Cuál es su valor?",
    "Es el entero no negativo más pequeño ausente, llamado mex. Falta 1, luego su valor es 1."
  ],
  "nim--minimax": [
    "En un árbol de suma cero, Max elige entre dos ramas. Min puede dejar los pagos 2 u 8 en la primera, y 4 o 5 en la segunda. ¿Qué garantiza Max?",
    "Min escoge los mínimos, 2 y 4 respectivamente. Max elige la segunda rama y garantiza 4."
  ],
  "nim--wythoff": [
    "En Wythoff puedes quitar cualquier cantidad de un montón o la misma cantidad de ambos. Desde (4,5), ¿puedes dejar (1,2) en un movimiento?",
    "Sí: resta 3 de ambos. Se mantienen cantidades no negativas y la resta es igual."
  ],
  "nim--fibonacci-nim": [
    "En Nim Fibonacci se empieza con 18 piedras, sin poder tomarlas todas. Según la estrategia del sumando más pequeño de Zeckendorf, ¿cuántas tomas?",
    "18=13+5 es la suma de Fibonacci no consecutivos. El sumando menor es 5, que es una apertura legal."
  ],
  "automata--elementary": [
    "Una regla binaria en una línea mira solo la casilla y la de su izquierda. ¿Cuántas reglas distintas se pueden construir?",
    "Hay cuatro pares de entrada. Se elige una de dos salidas para cada par, de modo que hay 2⁴=16 reglas."
  ],
  "automata--rule30": [
    "Dos simulaciones de la regla 30 parten del mismo estado y usan la misma frontera. ¿Pueden producir filas diferentes tras veinte pasos?",
    "No. Cada fila queda determinada por la anterior. La apariencia irregular puede surgir de una regla determinista."
  ],
  "automata--life": [
    "Un tablero de Vida tiene un bloque aislado de 2×2 células vivas. ¿Qué ocurre tras una generación?",
    "Cada célula viva tiene tres vecinas vivas y sobrevive. Ninguna vacía tiene tres vecinas vivas, por lo que el bloque permanece."
  ],
  "automata--traffic": [
    "En una carretera circular de seis casillas, hay coches en las posiciones 1 y 2 y el resto está libre. Todos intentan avanzar simultáneamente una casilla. ¿Dónde quedan?",
    "El de 1 ve ocupada la 2 al inicio y se queda. El de 2 entra en la 3. Terminan en 1 y 3."
  ],
  "automata--ant": [
    "La hormiga de Langton está orientada al oeste en una casilla blanca. En blanco gira a la derecha, cambia el color y avanza. ¿Cómo queda tras un paso?",
    "Gira hacia el norte, deja negra la casilla de partida y avanza una casilla al norte."
  ],
  "automata--sandpile": [
    "Un sitio interior de una cuadrícula tiene 7 granos. Al llegar a cuatro, entrega uno a cada uno de sus cuatro vecinos. ¿Cuántos quedan allí tras un solo derrumbe?",
    "Entrega cuatro, así que quedan tres. El total de granos se conserva en ese movimiento interior."
  ],
  "automata--schelling": [
    "En el modelo de Schelling una ficha pide que al menos la mitad de sus vecinos ocupados sean de su color. Tiene dos iguales, uno distinto y cinco huecos. ¿Se mueve por insatisfacción?",
    "Hay tres vecinos ocupados y dos son iguales. Como 2/3 supera 1/2, queda satisfecha y no necesita moverse."
  ],
  "limits--approaching": [
    "Podemos medir g(x)=(x²−9)/(x−3) cerca de 3, pero el sensor no devuelve lectura en 3. ¿Qué valor asignarías para que la lectura fuese continua?",
    "Para x≠3 cancela x−3 y queda x+3. Las lecturas de ambos lados se acercan a 6. Define g(3)=6 sin dividir por cero."
  ],
  "limits--famous-limits": [
    "Un programa usa grados: muestra sen(x grados)/x al acercar x a cero. ¿Qué límite esperas?",
    "Convierte a radianes t=πx/180. El cociente se vuelve (sen t/t)·π/180 y tiende a π/180."
  ],
  "limits--continuity": [
    "Una curva continua toma 2 en los dos extremos de [0,1]. ¿Está garantizado que corta el eje en el interior?",
    "No. La función constante 2 nunca lo corta. La curva 2−8x(1−x) también vale 2 en ambos extremos y sí llega a cero en 1/2."
  ],
  "limits--epsilon-delta": [
    "Para f(x)=5−2x cerca de x=1 te dan δ=0,03. ¿Qué tolerancia de salida garantiza esa banda de entrada?",
    "El límite es 3. La diferencia de salida es 2 veces la de entrada, por lo que 0<abs(x−1)<0,03 implica abs(f(x)−3)<0,06. Esa es la mínima tolerancia uniforme para toda la banda."
  ],
  "limits--sequences": [
    "Una sucesión primero toma un millón de valores cualesquiera y después vale 3+1/n. ¿Puede el tramo inicial cambiar su límite?",
    "No. Para una tolerancia ε elige un índice mayor que un millón y mayor que 1/ε. Desde ese índice todos los términos difieren de 3 en menos de ε."
  ],
  "limits--archimedes": [
    "Solo sabes que una aproximación está entre 3,141 y 3,143. ¿Qué número darías para minimizar el peor error absoluto con esa información?",
    "El punto medio 3,142 deja a lo sumo 0,001 a cada lado. Si eliges otro valor, uno de los extremos quedará más lejos."
  ],
  "limits--infinity-limits": [
    "Una función racional tiene f(x)=(ax²+1)/(2x²−3) y límite 5 cuando x tiende a infinito. ¿Qué vale a?",
    "Divide numerador y denominador por x². El cociente tiende a a/2. Al imponer a/2=5 obtienes a=10."
  ],
  "derivatives--instantaneous": [
    "Una posición se mide como s(t)=4t−t². ¿Hay un instante en el que el móvil esté quieto y la posición siga siendo positiva?",
    "El cociente entre t y t+h es 4−2t−h. Al llevar h a cero sale 4−2t. Se anula en t=2 y allí s(2)=4."
  ],
  "derivatives--derivative": [
    "Define f(x)=x² para x≤1 y f(x)=2x−1 para x>1. ¿Hay derivada en 1 a pesar de que cambie la fórmula?",
    "Los dos valores límite coinciden en 1. Para h<0 el cociente incremental es 2+h y para h>0 es 2. Ambos tienden a 2."
  ],
  "derivatives--power-rule": [
    "La curva f(x)=ax³−x tiene pendiente 11 en x=2. ¿Qué coeficiente se usó?",
    "Deriva para obtener f′(x)=3ax²−1. En x=2 resulta 12a−1=11. Sale a=1; sustituir comprueba la pendiente."
  ],
  "derivatives--reading-graphs": [
    "Una curva tiene f′(x)=3x². El detector marca un punto crítico en cero. ¿Debe anunciar un extremo?",
    "No. A ambos lados la pendiente es positiva; no cambia de creciente a decreciente. f(x)=x³ es un ejemplo concreto."
  ],
  "derivatives--optimization": [
    "Un cartel rectangular tiene perímetro 20 m y el ancho debe estar entre 2 y 4 m. ¿Qué dimensiones dan más área?",
    "Si el ancho es x, el largo es 10−x y A=10x−x². La derivada 10−2x es positiva en [2,4]. El máximo se alcanza en 4 y 6 m, sin usar el punto crítico exterior x=5."
  ],
  "derivatives--motion-calculus": [
    "Dos móviles tienen la misma aceleración para todo instante. ¿Deben tener la misma velocidad y posición?",
    "La diferencia de velocidades tiene derivada cero, así que es constante, no necesariamente cero. Aun si coinciden las velocidades puede haber una separación inicial constante. Se necesitan dos datos iniciales."
  ],
  "derivatives--trig-exp": [
    "En una onda y=3sen(2t), con t en segundos y la fase en radianes, ¿cuál es la pendiente en t=0?",
    "La amplitud multiplica por 3 y la derivada de la fase por 2. y′=6cos(2t), así que y′(0)=6 unidades de altura por segundo."
  ],
  "derivatives--chain": [
    "Un disco crece con radio r(t)=1+t² centímetros. ¿A qué ritmo cambia el área en t=2 s?",
    "A=πr². Por la cadena A′=2πr r′. En t=2, r=5 y r′=4, por lo que el área aumenta a 40π cm²/s."
  ],
  "integrals--riemann": [
    "Una tasa creciente en [0,3] se mide en t=0,1,3 y da 2,4,7. Sin suponer que es lineal, ¿qué cotas obtienes para la acumulación?",
    "Las anchuras son 1 y 2. La suma izquierda da 1·2+2·4=10 y la derecha da 1·4+2·7=18. La integral queda entre ambas."
  ],
  "integrals--definite-integral": [
    "Una cinta transportadora avanza a 3 m/s durante 2 s y retrocede a 1 m/s durante 4 s. ¿Qué lecturas dan un medidor de desplazamiento y otro de distancia?",
    "Los desplazamientos son 6 y −4 m. La suma con signo da 2 m y la suma de magnitudes da 10 m."
  ],
  "integrals--antiderivatives": [
    "Si f′(x)=1/x para x distinto de cero, ¿el dato f(1)=0 determina f(−1)?",
    "No. En x>0 se fija f(x)=ln x. En x<0 puedes elegir ln(−x)+C con otra constante porque los dos intervalos están separados. f(−1)=C queda libre."
  ],
  "integrals--ftc": [
    "Se define A(x) como la integral de cos(t) desde 0 hasta x². ¿Qué vale A′(x)?",
    "Al derivar la integral respecto a su extremo se obtiene cos(x²). El extremo cambia a razón 2x, de modo que A′(x)=2x cos(x²). Comprueba con la primitiva sen(x²)."
  ],
  "integrals--integral-applications": [
    "En una habitación, la temperatura es 18 grados la primera hora y 24 grados las tres siguientes. ¿Por qué 21 no es la temperatura media temporal?",
    "Las duraciones no son iguales. Integra los valores: 18·1+24·3=90 grados·hora. Divide entre 4 h y obtén 22,5 grados."
  ],
  "integrals--volumes": [
    "Un sólido de longitud 3 m tiene secciones cuadradas perpendiculares al eje x de lado x+1 m, con x de 0 a 3. ¿Cuál es su volumen?",
    "El área de sección es (x+1)². Integra de 0 a 3. Con primitiva (x+1)³/3 obtienes (64−1)/3=21 m³."
  ],
  "integrals--improper": [
    "¿Cuándo converge la integral de x^(−p) tanto de 0 a 1 como de 1 a infinito con el mismo p real?",
    "En 0 converge si p<1. En infinito converge si p>1. Para p=1 aparece el logaritmo y ambas divergen. Ningún p cumple ambas condiciones."
  ],
  "numerics--bisection": [
    "Partes de un intervalo de anchura 3 con una raíz garantizada y usas el punto medio como estimación. ¿Cuántas bisecciones aseguran error a lo sumo 0,01?",
    "Tras n pasos la anchura es 3/2ⁿ. El error del punto medio está acotado por la mitad. Exige 3/2ⁿ⁺¹≤0,01. Con siete pasos aún supera 0,01 y con ocho no."
  ],
  "numerics--newton": [
    "Para f(x)=x²−4 partes de x₀=0. ¿Qué impide la primera actualización y qué harías si sabes que la raíz positiva está en [1,3]?",
    "f′(0)=0 hace imposible dividir en la fórmula de Newton. Puedes empezar por el punto medio del intervalo, que aquí da 2 exactamente, o usar bisección manteniendo la raíz acotada."
  ],
  "numerics--trapezoid": [
    "Solo conoces f(0)=1, f(1)=3 y f(3)=2. ¿Qué integral estima la regla del trapecio por tramos?",
    "Multiplica cada media de alturas por su anchura. De 0 a 1 aporta 2 y de 1 a 3 aporta 5. Total 7. Sin información entre nodos el resultado es una estimación."
  ],
  "numerics--floating": [
    "Una pantalla conserva tres cifras significativas y muestra 1,23 para dos cantidades. ¿Puedes afirmar que su diferencia exacta es cero?",
    "No. Por ejemplo 1,231 y 1,234 redondean ambas a 1,23. Su diferencia exacta tiene magnitud 0,003 aunque el cálculo con las pantallas dé cero."
  ],
  "numerics--montecarlo": [
    "Un muestreo uniforme independiente estimó un área con un error estándar de 0,08. Con el mismo método y variabilidad, ¿por qué factor debe crecer la muestra para bajar a 0,02?",
    "El error estándar cae como 1/√n. Reducirlo a la cuarta parte exige multiplicar n por 16. Esto afecta a la variabilidad, no corrige un sesgo."
  ],
  "numerics--interpolation": [
    "Un sensor marca 1 en x=0 y 3 en x=2. ¿Se deduce que en x=1 marca 2?",
    "La interpolación lineal sí da 2. Pero 1+x+x(x−2) pasa por los dos datos y en x=1 da 1. Los datos no fijan el valor sin una hipótesis sobre el modelo."
  ],
  "numerics--ode-steps": [
    "Tu método aproxima y(1) por 1,24 con un paso y por 1,21 al reducirlo a la mitad. ¿Puedes asegurar que el error exacto es 0,03?",
    "No: 0,03 es la diferencia entre estimaciones. Para convertirla en cota hace falta una estimación de error o hipótesis verificadas sobre el orden y el régimen asintótico."
  ],
  "diffeq--slope-fields": [
    "Un campo asigna y′=x−y. En (2,2) el segmento es horizontal. ¿Se sigue que la solución y=2 es constante?",
    "No. En (3,2) la pendiente vale 1. Una solución constante tendría pendiente cero para todo x de su intervalo. Una tangente horizontal solo es una propiedad local."
  ],
  "diffeq--exponential": [
    "Una cantidad cumple y′=ky. Mide 12 al principio y 18 una hora después. ¿Cuál es la predicción a las dos horas sin calcular k en decimal?",
    "En intervalos iguales se repite el factor 18/12=1,5. Multiplica 18 por 1,5 para obtener 27. Se presupone k constante y el mismo modelo durante ambas horas."
  ],
  "diffeq--cooling": [
    "Un termómetro marca 50 °C y diez minutos después 40 °C en una sala a 20 °C. Según Newton, ¿qué marcaría a los veinte minutos?",
    "El exceso sobre el ambiente baja de 30 a 20, factor 2/3. Tras diez minutos más será 20·2/3=13⅓; la lectura será 33⅓ °C."
  ],
  "diffeq--logistic": [
    "Con P′=rP(1−P/K), ¿tienen igual tasa absoluta los estados K/4 y 3K/4?",
    "Sustituye ambos: rK·(1/4)(3/4)=3rK/16 en los dos. La tasa por individuo sí cambia porque divide la misma tasa total por poblaciones distintas."
  ],
  "diffeq--euler": [
    "Un paso de Euler con h=0,2 lleva y de 1 a 1,3. ¿Qué pendiente se usó y qué no puedes deducir de ese dato?",
    "La pendiente usada al inicio es (1,3−1)/0,2=1,5. No conoces la pendiente al final ni la solución exacta allí sin información adicional sobre la ecuación."
  ],
  "diffeq--oscillators": [
    "Un muelle sin rozamiento duplica simultáneamente masa y rigidez. ¿Qué pasa con el periodo?",
    "En T=2π√(m/k) el cociente no cambia. El periodo se mantiene si sigue valiendo el modelo lineal. La rigidez por sí sola no determina la frecuencia."
  ],
  "diffeq--phase": [
    "Dos estados de un péndulo tienen igual ángulo pero velocidades opuestas. ¿Ocupan el mismo punto en un retrato de fase?",
    "No salvo velocidad cero: las coordenadas son (ángulo, velocidad), así que quedan a lados opuestos del eje de velocidad cero. La posición sola no predice el siguiente movimiento."
  ],
  "diffeq--mixing": [
    "Un tanque empieza con 100 L. Entran 3 L/min con 2 g/L y salen 2 L/min bien mezclados. Si S son los gramos de sal, ¿qué ecuación planteas?",
    "El volumen tras t minutos es 100+t. La entrada de sal es 6 g/min y la salida es 2S/(100+t) g/min. Así S′=6−2S/(100+t), mientras se mantengan los caudales y haya espacio."
  ],
  "populations--lotka": [
    "En el sistema x′=x(3−y), y′=y(x−2), ¿en qué punto con ambas coordenadas positivas se anulan las velocidades?",
    "Para x>0, la primera ecuación exige y=3. Para y>0, la segunda exige x=2. El punto es (2,3)."
  ],
  "populations--fishing": [
    "Dos cantidades positivas satisfacen x′/x=3−y−h e y′/y=x−2−h. Con h=0,5, ¿cuál es el equilibrio interior?",
    "Ambas tasas han de ser cero. De la primera sale y=2,5 y de la segunda x=2,5. El orden de las coordenadas es (x,y)."
  ],
  "populations--msy": [
    "Una parábola R(x)=x(8−x) expresa el crecimiento por periodo. ¿Qué dos valores de x dan R=12?",
    "x²−8x+12=(x−2)(x−6)=0. Los niveles son 2 y 6, simétricos respecto de 4, donde la parábola alcanza 16."
  ],
  "populations--competition": [
    "Dos rectas de crecimiento nulo son x+y=6 y 2x+y=9. ¿Puede (2,4) ser un equilibrio de coexistencia?",
    "Cumple la primera, pero 2·2+4=8. Restar las ecuaciones da x=3 y entonces y=3. Hacen falta ambas condiciones."
  ],
  "populations--leslie": [
    "Un vector columna (4,6) cuenta dos clases. La matriz de transición tiene filas (0,2) y (0,5; 0), donde 0,5 es un medio. ¿Qué total predice un paso?",
    "La primera clase pasa a 0·4+2·6=12 y la segunda a 0,5·4+0·6=2. El total previsto es 14."
  ],
  "populations--allee": [
    "La velocidad de un estado es v(x)=x(x−2)(5−x). ¿Hacia qué lado se mueve desde x=1 y desde x=3?",
    "v(1)=−4, así que x disminuye. v(3)=6, así que aumenta. El cambio de signo a ambos lados de 2 identifica un umbral inestable."
  ],
  "populations--metapop": [
    "En p′=0,8p(1−p)−0,2p, ¿qué fracción de lugares ocupados permanece constante si ya hay ocupación?",
    "Sacar factor p da p[0,8(1−p)−0,2]=0. Para p>0, 1−p=0,25 y p=0,75."
  ],
  "multivariable--contours": [
    "En el mapa de alturas z=4x²+y², ¿qué puntos del eje horizontal están en la curva de nivel 16?",
    "Sobre ese eje y=0. Queda 4x²=16, que da x=−2 y x=2. Los puntos son (−2,0) y (2,0)."
  ],
  "multivariable--partials": [
    "El coste es C(q,t)=q²t+3t. Si la cantidad q permanece en 2, ¿cuánto cambia C al pasar t de 5 a 6?",
    "Al fijar q=2 queda C=7t. El incremento vale 7; en este caso coincide con la derivada parcial respecto a t porque C es lineal en t."
  ],
  "multivariable--gradient": [
    "Una rampa tiene altura z=3x+4y. Si caminas una unidad horizontal en la dirección (−4/5,3/5), ¿cuánto cambia la altura?",
    "El incremento es 3(−4/5)+4(3/5)=0. Caminas por una curva de nivel, perpendicular al gradiente (3,4)."
  ],
  "multivariable--descent": [
    "Para f(x)=x² partes de x=3 y aplicas x_nuevo=x−a·2x. ¿Qué a te lleva al mínimo en un solo paso?",
    "Impones 3−6a=0 y obtienes a=1/2. En esta parábola el mismo valor funciona desde cualquier x."
  ],
  "multivariable--lagrange": [
    "Un rectángulo de lados positivos cumple x+2y=12. ¿Qué dimensiones dan el área máxima?",
    "Sustituye x=12−2y en A=xy. La derivada de 12y−2y² se anula en y=3; x=6. La parábola abre hacia abajo y los extremos degenerados dan área cero."
  ],
  "multivariable--double": [
    "Una placa ocupa 0≤x≤2 y 0≤y≤1 con densidad ρ=2x en kg/m² para coordenadas en metros. ¿Dónde está la mitad de la masa, a la izquierda de qué x?",
    "La masa a la izquierda de x=a es ∫₀ᵃ2x dx=a² kg. La total es 4 kg. Resolver a²=2 con a positivo da √2 m."
  ],
  "multivariable--second-derivative": [
    "En f(x,y)=x⁴+y⁴ la Hessiana en el origen es cero. ¿Hay un mínimo allí?",
    "Sí. Ambas cuartas potencias son no negativas y la suma solo vale cero en el origen. El criterio de la Hessiana queda inconcluso y la expresión resuelve el caso."
  ],
  "vectorcalc--fields": [
    "Un sensor mide F(x,y)=(−y,x). En el punto (0,3), ¿hacia dónde apunta la flecha y cuánto mide?",
    "F(0,3)=(−3,0). Apunta a la izquierda y su longitud es 3."
  ],
  "vectorcalc--flowlines": [
    "Un móvil sigue x′=−y, y′=x. Si parte de (2,0), ¿puede pasar por (0,3)?",
    "La derivada de x²+y² es 2x(−y)+2yx=0, así que permanece en el círculo de radio 2. (0,3) tiene radio 3."
  ],
  "vectorcalc--work": [
    "Una fuerza constante (2,−1) N desplaza un carro desde (1,1) hasta (4,5) m. ¿Cuánto trabajo hace?",
    "El desplazamiento es (3,4) m. El producto escalar da 2·3−1·4=2 J. Con fuerza constante solo interviene el desplazamiento total."
  ],
  "vectorcalc--potential": [
    "En un dominio plano F=(2x+y,x). Si F=∇φ y φ(0,0)=5, ¿cuál es φ?",
    "Integrar 2x+y respecto de x da x²+xy+g(y). Su derivada respecto a y es x+g′(y), por lo que g′=0. El dato inicial fija g=5."
  ],
  "vectorcalc--flux": [
    "El campo F=(1,2) atraviesa una pared vertical de longitud 3. ¿Cuál es el flujo si la normal apunta hacia la izquierda?",
    "La normal unitaria es (−1,0). El producto escalar es −1 en toda la pared; multiplicar por 3 da −3. El signo indica sentido opuesto a la normal."
  ],
  "vectorcalc--divergence": [
    "Para F=(x²,−2xy), ¿hay una fuente local neta en (3,1)?",
    "La divergencia es ∂(x²)/∂x+∂(−2xy)/∂y=2x−2x=0, también en (3,1). El campo allí sí tiene una flecha distinta de cero."
  ],
  "vectorcalc--curl": [
    "Un campo en el plano es F=(−2y,3x). ¿Qué signo tiene su rotacional con la orientación positiva antihoraria?",
    "La componente perpendicular es ∂(3x)/∂x−∂(−2y)/∂y=3−(−2)=5. El signo positivo corresponde al giro local antihorario."
  ],
  "vectorcalc--theorems": [
    "Una frontera simple encierra 6 m² y se recorre en sentido horario. Dentro, ∂Q/∂x−∂P/∂y=2 y las derivadas son continuas. ¿Cuánto vale la circulación?",
    "En sentido antihorario, Green daría la integral de 2 sobre el interior, o sea 12. Invertir el recorrido cambia el signo; resulta −12."
  ],
  "ml--knn": [
    "Los tres vecinos más próximos de una muestra tienen etiquetas A, B y B, a distancias 1, 2 y 3. ¿Cambiará la predicción al pasar de voto simple a pesos 1/distancia?",
    "Sí. Por mayoría gana B con dos votos. Con pesos, A suma 1 y B suma 1/2+1/3=5/6. Entonces gana A."
  ],
  "ml--trees": [
    "Una hoja tiene 3 ejemplos rojos y 1 azul. Otra contiene solo azules. ¿Qué hoja es más impura según Gini?",
    "La primera tiene 1−(3/4)²−(1/4)²=3/8. La segunda tiene 1−1²=0. La primera mezcla ambas etiquetas."
  ],
  "ml--kmeans": [
    "Tras asignar observaciones a un grupo, su centro de tres puntos es 6. Se añade el punto 10. ¿Dónde quedará el centro al actualizarlo?",
    "Las tres posiciones sumaban 18. Ahora la suma es 28 y hay cuatro puntos. Su media es 7."
  ],
  "ml--metrics": [
    "Un sistema recupera 6 de 10 documentos relevantes y devuelve 8 documentos en total. ¿Qué porcentaje de lo devuelto es relevante y qué porcentaje de lo relevante se recupera?",
    "La precisión es 6/8=75 %. La exhaustividad es 6/10=60 %. Los numeradores coinciden y los denominadores responden a preguntas distintas."
  ],
  "ml--testing": [
    "Cada paciente aporta cuatro filas casi idénticas. ¿Cómo repartirías los datos para estimar la predicción en pacientes nuevos?",
    "Asigna pacientes completos a entrenamiento o prueba. Si se reparten filas del mismo paciente entre ambos conjuntos, la prueba puede premiar reconocer al paciente."
  ],
  "ml--bayes": [
    "La clase A tiene probabilidad previa 1/4. Un símbolo aparece en 3/5 de A y en 1/5 de su complementaria. Tras verlo, ¿cuál es la probabilidad de A?",
    "Los pesos conjuntos son (1/4)(3/5)=3/20 y (3/4)(1/5)=3/20. Al normalizar, A queda en (3/20)/(6/20)=1/2."
  ],
  "ml--pca": [
    "Una nube de puntos tiene varianzas principales 9, 3 y 0. ¿Cuántas componentes necesitas para conservar al menos el 80 % de la variación?",
    "La varianza total es 12. Una componente retiene 9/12=75 %; dos retienen 12/12=100 %. Hacen falta dos."
  ],
  "ml--recommend": [
    "Dos perfiles centrados son u=(1,−1) y v=(−2,2). ¿Los juzga similares el coseno?",
    "Su producto es −4 y el producto de sus normas vale √2·√8=4. El coseno vale −1; sus preferencias relativas son opuestas."
  ],
  "neural--neuron": [
    "Una neurona calcula max(0,2x−3). ¿Qué entradas reales producen salida cero?",
    "La salida es cero cuando 2x−3≤0, es decir x≤1,5. El punto frontera también produce cero."
  ],
  "neural--perceptron": [
    "Un clasificador asigna 1 cuando 2x+y−3≥0. ¿En qué puntos del eje y cambia la decisión?",
    "En ese eje x=0 y la condición se reduce a y≥3. Por debajo de 3 devuelve 0 y desde 3 devuelve 1."
  ],
  "neural--layers": [
    "Una capa produce h₁=max(0,x), h₂=max(0,−x). ¿Qué cantidad devuelve una segunda capa que suma ambas?",
    "Si x≥0, la suma es x+0. Si x<0, es 0−x. En ambos casos devuelve el valor absoluto de x."
  ],
  "neural--descent": [
    "Dos ejemplos de un lote dan gradientes 4 y −2 para un peso w=3. Si la pérdida es la media y el paso es 0,1, ¿cuál es el nuevo peso?",
    "La derivada de la media es (4−2)/2=1. La actualización resta 0,1·1 a 3: queda 2,9."
  ],
  "neural--backprop": [
    "Un mismo peso w alimenta dos ramas a=2w y b=3w, y la salida es a+b. ¿Qué derivada vuelve hasta w?",
    "Cada ruta aporta su derivada: 1·2 por a y 1·3 por b. Como se suman los caminos, el resultado es 5."
  ],
  "neural--overfitting": [
    "La pérdida de validación por época es 0,8; 0,5; 0,4; 0,6. Si conservas el mejor modelo observado, ¿qué versión guardarás?",
    "La tercera época, que alcanza 0,4. Restauras los pesos de esa época; detenerse en la cuarta por sí solo devolvería otros pesos."
  ],
  "neural--relu": [
    "Con r(t)=max(0,t), ¿cuánto vale r(x)−r(x−2) para cualquier x mayor o igual que 2?",
    "Ambos argumentos son no negativos, por lo que queda x−(x−2)=2. La salida se mantiene plana aunque cada término crezca."
  ],
  "neural--convolution": [
    "Un filtro de dos pesos (1,−1) se desliza sobre (2,5,4) sin relleno, sin invertir los pesos y con paso 1. ¿Qué dos salidas produce?",
    "La primera ventana da 2−5=−3 y la segunda 5−4=1. El convenio de no invertir los pesos es el habitual en muchas capas convolucionales."
  ],
  "curves--brachistochrone": [
    "Dos rampas sin rozamiento salen del reposo y terminan 2 m por debajo. Si sus tiempos de bajada difieren, ¿también difieren sus velocidades finales?",
    "No. Al conservar energía, ½mv²=mg·2, así que ambas llegan con rapidez √(4g). El tiempo depende de cómo evoluciona la rapidez a lo largo del camino."
  ],
  "curves--cycloid": [
    "Una rueda de radio 3 cm rueda sin deslizar una vuelta sobre una recta. ¿Qué distancia horizontal separa dos cúspides consecutivas de la cicloide de un punto de su borde?",
    "Las cúspides ocurren al volver el punto al suelo. Entre ambas el centro avanza una circunferencia de la rueda, 2π·3=6π cm."
  ],
  "curves--catenary": [
    "Se modela un cable por y=2 cosh(x/2)−2. ¿A qué altura queda su punto más bajo y cómo puedes saberlo sin dibujar?",
    "Para todo real u, cosh(u)≥1 con igualdad solo en u=0. Por tanto y≥0, con mínimo y=0 en x=0."
  ],
  "curves--soap": [
    "Tres películas tiran de un nudo con igual tensión. Dos fuerzas forman 60°. ¿Puede la tercera equilibrarlas por sí sola?",
    "Si cada fuerza tiene módulo T, la suma de las dos primeras mide √(T²+T²+2T² cos 60°)=√3 T. Una tercera de módulo T no basta. A 120° la resultante sí mediría T."
  ],
  "curves--width": [
    "Una moneda convexa de anchura constante tiene perímetro 7π cm. ¿Qué separación entre dos reglas paralelas que la ajustan predice el teorema de Barbier?",
    "Para una figura convexa de anchura constante w, P=πw. Despejar da w=7 cm en cualquier orientación."
  ],
  "curves--isoperimetric": [
    "Una valla de 20 m rodea por completo una parcela plana. ¿Podría la parcela tener 33 m²?",
    "La desigualdad isoperimétrica da A≤P²/(4π)=100/π≈31,83 m². Ni siquiera el círculo de ese perímetro alcanza 33 m²."
  ],
  "curves--log-spiral": [
    "En una espiral logarítmica el radio se duplica cada media vuelta. Si empieza en 3 cm, ¿cuál es tras una vuelta y media?",
    "Una vuelta y media contiene tres medias vueltas. El radio es 3·2³=24 cm. El factor se aplica al radio actualizado cada vez."
  ],
  "taylor--linear": [
    "La tangente a una curva en x=2 es y=7−3(x−2). ¿Qué dos datos de la función recuperas exactamente?",
    "El valor en el centro es f(2)=7 y la pendiente es f′(2)=−3. Para otros x, la recta proporciona una aproximación local."
  ],
  "taylor--matching": [
    "Un polinomio de Taylor empieza como 4+2(x−1)−3(x−1)². ¿Qué valor tiene la segunda derivada en 1?",
    "El coeficiente cuadrático es f″(1)/2!. Por tanto f″(1)=−6. También se obtiene derivando dos veces el polinomio."
  ],
  "taylor--famous": [
    "Al sustituir x por 2x en la serie de Maclaurin de eˣ, ¿cuál es el coeficiente de x³?",
    "El término original de grado tres es x³/3!. Tras sustituir queda (2x)³/6=4x³/3. El coeficiente es 4/3."
  ],
  "taylor--convergence": [
    "La serie ∑ desde n=1 de (x−2)ⁿ/n converge cuando la distancia a 2 es menor que 1. ¿Qué ocurre en x=1 y en x=3?",
    "En x=1 resulta la serie armónica alternada, que converge. En x=3 resulta la armónica positiva, que diverge. El radio por sí solo deja abiertos los extremos."
  ],
  "taylor--payoffs": [
    "Usa sin x=x−x³/6+O(x⁵) cerca de cero, en radianes. ¿A qué tiende (x−sin x)/x³?",
    "El numerador es x³/6+O(x⁵). Al dividir entre x³ queda 1/6+O(x²), cuyo límite es 1/6."
  ],
  "taylor--centres": [
    "Quieres aproximar √26 mediante una recta tangente de √x con valores fáciles. ¿Qué centro escogerías y qué estimación sale?",
    "Elige 25, próximo a 26 y cuadrado perfecto. La derivada allí es 1/(2·5)=0,1. La tangente da 5+0,1(26−25)=5,1."
  ],
  "taylor--physics": [
    "En un resorte idealizado U(x)=4x²+0,2x⁴, ¿qué proporción del término cuadrático representa la corrección cuártica cuando x=1 y cuando x=2?",
    "Para x distinto de cero, la razón es 0,2x⁴/(4x²)=0,05x². Vale 5 % en 1 y 20 % en 2. Alejarse del centro puede volver relevante el término descartado."
  ]
};
