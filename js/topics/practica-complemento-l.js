function banco(verbales, formales) {
  function ejercicios(texto) {
    return texto.trim().split('\n').filter(Boolean).map(linea => {
      const [pregunta, solucion] = linea.split(' | ');
      if (!pregunta || !solucion) throw new Error('Falta el enunciado o la solución.');
      return { pregunta, solucion };
    });
  }
  return { verbales: ejercicios(verbales), formales: ejercicios(formales) };
}

export const complementoL = {
  'ratios--percent': banco(`
Una biblioteca presta 42 de sus 240 novelas durante una semana. ¿Qué porcentaje del fondo de novelas salió en préstamo? | De cada 240 novelas salieron 42. Al calcular 100 × 42/240 se obtiene el 17,5 %.
Una tienda dice que ahorras el 20 % del precio marcado. Tras el descuento pagas 68 €. ¿Cuánto marcaba la etiqueta y qué cantidad ahorraste? | Los 68 € representan el 80 % del precio original. La etiqueta marcaba 68/0,8 = 85 € y el ahorro fue de 17 €.
En un coro de 80 integrantes faltó el 15 % al primer ensayo. En un coro de 50 faltó el 20 %. ¿Cuál tuvo más ausencias y por cuántas personas? | En el primero faltaron 0,15 × 80 = 12 personas. En el segundo faltaron 10. El primer coro tuvo dos ausencias más aunque su porcentaje fue menor.
`, ''),
  'units--si': banco(`
En el mismo segundo, un detector registra dos pulsos de luz separados por 800 μs y luego otros dos separados por 0,9 ms. ¿Qué pareja apareció con menos separación y cuál es la diferencia en segundos? | Las separaciones son 0,0008 y 0,0009 s. La primera pareja está más junta por una diferencia de 0,0001 s.
`, `
Expresa (kg·m/s²)/m² utilizando solo unidades básicas del SI e indica qué magnitud puede medirse así. | Al cancelar un factor m queda kg/(m·s²). Es la unidad básica equivalente al pascal y puede medir presión.
Convierte 0,035 mm² en m² y justifica el exponente aplicado al prefijo. | Cada milímetro equivale a 10⁻³ m. Al cuadrar la unidad, el factor es 10⁻⁶. El área equivale a 3,5 × 10⁻⁸ m².
Sea T=k√L, con T medido en s y L en m. Determina la unidad SI de k y la de k². | Al despejar k=T/√L se obtiene s/m¹ᐟ². Elevando al cuadrado resulta s²/m.
`),
  'geometry--congruence': banco(`
Una carpintera guarda dos plantillas triangulares. En una, los lados miden 6, 8 y 10 cm; en la otra, 9, 12 y 15 cm. ¿Puede usar la segunda para trazar una pieza idéntica a la primera sin cambiar la escala? | Todos los lados se han multiplicado por 1,5. Los triángulos son semejantes por sus tres lados proporcionales, pero sus longitudes distintas impiden que sean congruentes.
`, `
Para triángulos ABC y DEF, AB=DE, AC=DF y ∠BAC=∠EDF. Identifica el criterio aplicable y la pareja de lados restantes cuya igualdad se deduce. | El ángulo dado está entre los dos lados conocidos en ambos triángulos. La congruencia por lado–ángulo–lado empareja B con E y C con F. Por tanto BC=EF.
Dos triángulos semejantes no degenerados tienen razón de áreas 49/16 (primero respecto al segundo). Deduce la razón de sus perímetros y si podrían ser congruentes. | El área escala con el cuadrado de la razón de semejanza. La razón de longitudes y perímetros es la raíz positiva 7/4. Como difiere de uno, no son congruentes.
`),
  'machines--compound': banco('', `
Dos etapas ideales en serie multiplican la fuerza por factores a y b. Con pérdidas, cada etapa entrega respectivamente el 80 % y el 75 % de su fuerza ideal para el mismo desplazamiento de salida. Deduce la ventaja efectiva y evalúala para a=5 y b=2. | Se multiplican los factores de transmisión de las dos etapas. La fuerza final es 0,80a × 0,75b veces la de entrada, por lo que la ventaja efectiva es 0,60ab. Para los valores dados es 6.
`),
  'coding--loops': banco(`
Una máquina de bordar dibuja tres estrellas en cada una de cuatro filas. Colocas la instrucción «avanza a la siguiente fila» dentro del bucle de estrellas. ¿Cuántas veces avanza y dónde deberías situarla para avanzar solo después de cada fila? | Dentro del bucle interno se ejecuta 4 × 3 = 12 veces. Debe quedar después de ese bucle, todavía dentro del bucle de las cuatro filas. Así se ejecuta cuatro veces.
Un panel tiene 50 luces numeradas del 1 al 50. Un programa enciende las luces 1, 5, 9 y así sucesivamente mientras el número sea como máximo 50. ¿Cuántas enciende y cuál es la última? | Las posiciones son 1 + 4k. El mayor k entero permitido es 12. Se encienden 13 luces, desde la primera hasta la posición 49.
Un robot compone una escalera de tres filas. Coloca una ficha en la primera, dos en la segunda y tres en la tercera. Alguien calcula nueve fichas multiplicando filas por tres. ¿Por qué falla y cuántas hacen falta? | El bucle interior cambia de longitud en cada fila. Las repeticiones son 1 + 2 + 3 = 6. Nueve supondría tres fichas en todas las filas.
`, `
Sea S=0. Para i=1,…,4 se ejecuta una vez S←S+i² en cada iteración. Escribe los valores consecutivos de S y la expresión que da el valor final. | Después de cada actualización S vale 1, 5, 14 y 30. El término añadido es el cuadrado del índice y el total es 1²+2²+3²+4²=30.
`),
  'puzzles--weighing': banco(`
Tienes diez monedas idénticas a simple vista. Sabes que exactamente una es más ligera. Un amigo promete identificarla siempre con dos pesadas en una balanza de dos platillos. ¿Puede cumplirlo? | Cada pesada admite tres resultados. Con dos hay como máximo nueve secuencias distinguibles. Diez candidatas requieren al menos diez, así que alguna pareja quedaría indistinguible.
`, `
Sean 3k monedas con exactamente una más pesada y todas las demás de igual masa. Diseña una primera pesada que deje exactamente k candidatas con cualquiera de sus tres resultados. | Divide en tres grupos de k y compara dos. Si equilibran, conserva el grupo que quedó fuera. Si no, conserva el platillo que baja. Cada rama contiene k candidatas.
En un árbol de decisión de tres resultados por pesada, una rama termina tras la primera y las otras dos permiten una sola pesada adicional. ¿Cuál es la cota superior del número de hojas? | La rama terminada aporta una hoja. Cada una de las otras dos aporta como máximo tres. El total es como máximo 1+2·3=7.
Para doce monedas y exactamente una anómala que puede ser más pesada o más ligera, cuenta las hipótesis moneda–sentido y compara con 3² y 3³. ¿Qué demuestran esas desigualdades? | Hay 12 × 2 = 24 hipótesis. Dos pesadas ofrecen a lo sumo 9 secuencias, por lo que son insuficientes. Tres ofrecen hasta 27. Esa cota deja abierta la posibilidad de resolverlo con tres, pero por sí sola no proporciona una estrategia de pesadas válidas.
`),
  'conics--ellipse': banco(`
Una jardinera tensa un cordel sujeto por sus extremos a dos estacas. La suma de distancias desde la punta que dibuja el borde hasta las estacas es 14 m. Las estacas están separadas 10 m. ¿A qué distancia del centro queda el extremo más alejado sobre el eje que une las estacas? | El cordel fija 2a=14 m. Sobre ese eje, el extremo está a una distancia a=7 m del centro, 2 m más allá de la estaca próxima. Sus distancias a los focos son 2 y 12 m.
Una pieza elíptica tiene ejes completos de 20 y 16 cm. Dos clavijas colocadas en sus focos sostienen un hilo. ¿Qué separación deben tener las clavijas? | Los semiejes miden 10 y 8 cm. La distancia del centro a cada foco es √(10²−8²)=6 cm. La separación entre clavijas es 12 cm.
`, ''),
  'polar--roses': banco(`
Una pantalla dibuja la rosa polar r=4 cos(3θ), con θ en radianes. En θ=π/3 el programa obtiene un radio negativo y descarta el punto. ¿Qué punto debería pintar, y a qué distancia del origen? | En ese ángulo r=−4. Un radio negativo invierte la dirección: se pinta a distancia 4 en la dirección π/3+π=4π/3. Es una punta de pétalo.
`, ''),
  'decisions--bandits': banco(`
Dos máquinas de un juego virtual tienen tasas de premio fijas pero desconocidas. Tras probar una dos veces obtienes dos premios; la otra ha dado 70 premios en 100 intentos. ¿Permiten estos datos asegurar que conviene elegir siempre la primera? | La primera tiene una tasa observada mayor, pero solo cuenta con dos observaciones. Incluso una máquina mediocre puede dar dos premios seguidos. Probar más veces reduce la incertidumbre a costa de renunciar temporalmente a la otra opción.
En un simulador, una opción conocida da 4 puntos seguros por turno. Otra opción desconocida podría ser mejor y solo se conoce su rendimiento al probarla. Si queda un único turno, ¿puede justificar la prueba el valor de aprender para turnos posteriores? | No quedan decisiones posteriores donde aprovechar lo aprendido. Para el último turno importa la recompensa que se espera ahora según la información disponible.
Un juego virtual tiene diez rondas. Durante tres rondas de exploración se elige una opción con recompensa esperada de 2 puntos en vez de otra, ya conocida, de 5. ¿Cuántos puntos esperados cuesta esa fase frente a escoger la conocida en las tres rondas? | La diferencia inmediata es 5−2=3 puntos por ronda. Las tres rondas cuestan 9 puntos esperados en total. El posible beneficio informativo pertenece a las rondas restantes.
`, `
Con dos alternativas de medias conocidas μ₁>μ₂, define el arrepentimiento esperado frente a escoger siempre la mejor durante T turnos. Si la segunda se elige k veces, exprésalo y evalúalo para μ₁=0,8, μ₂=0,55 y k=12. | El óptimo esperado suma Tμ₁. La política suma (T−k)μ₁+kμ₂. El arrepentimiento es k(μ₁−μ₂), que vale 12·0,25=3 unidades de recompensa.
`),
  'oceanwaves--refraction': banco('', `
Una onda cruza dos regiones a c₁=12 m/s y c₂=8 m/s sin cambiar su frecuencia de 0,25 Hz. Calcula ambas longitudes de onda y el cociente sinθ₂/sinθ₁ para incidencia oblicua, con θ respecto de la normal. | λ=c/f da 48 m y 32 m. La ley de refracción sinθ₁/c₁=sinθ₂/c₂ da un cociente de 8/12=2/3. El ángulo se reduce al entrar en la región más lenta.
`),
  'earthquakes--interior': banco('', `
En un modelo de dos tramos de un rayo sísmico, la longitud total es 100 km. Un tramo mide x km y tiene velocidad 5 km/s. El resto tiene velocidad 10 km/s. Si el tiempo de llegada es 14 s, despeja x. | Sumando tiempos, x/5+(100−x)/10=14. Multiplicar por 10 da 2x+100−x=140, luego x=40 km. Los tiempos parciales son 8 s y 6 s.
`),
  'nim--minimax': banco(`
En un juego de mesa, Eva elige izquierda o derecha. Después Leo decide cuál de dos pagos recibe Eva, intentando darle el menor. A la izquierda puede darle 6 o −2; a la derecha, 1 o 3. ¿Qué rama debería escoger Eva para garantizarse más puntos? | Leo le dejaría −2 en la rama izquierda y 1 en la derecha. Eva compara esos mínimos y elige derecha, con garantía de 1 punto.
Un jugador anuncia que una jugada es óptima porque una partida posible termina con 9 puntos. En esa rama su rival puede escoger entre 9 y −4. La alternativa asegura 2 puntos. ¿Qué tendría que suponer sobre el rival para defender su anuncio? | Con un rival que minimiza su pago, la rama de 9 garantiza −4 y queda por debajo de 2. Para defenderla necesitaría otro modelo del rival, por ejemplo una probabilidad suficientemente alta de que escoja el resultado favorable.
`, ''),
  'automata--ant': banco(`
Una hormiga de Langton empieza mirando al norte en una casilla blanca. En blanco gira a la derecha y en negro a la izquierda; después cambia el color de la casilla de partida y avanza una. ¿Dónde queda tras el primer paso y de qué color deja la casilla inicial? | Gira hacia el este, cambia la casilla inicial a negra y termina en la casilla inmediatamente al este.
En una cuadrícula blanca infinita, una hormiga de Langton parte mirando al norte. En blanco gira a la derecha y en negro a la izquierda, invierte el color bajo sus pies y avanza. ¿En qué estado vuelve por primera vez a la casilla de partida tras cuatro pasos? | Las direcciones de avance son este, sur, oeste y norte. Al regresar mira al norte, pero la casilla de partida es negra. Su siguiente giro será hacia el oeste.
Dos pantallas muestran a la hormiga de Langton en la misma casilla y orientación. Bajo una hormiga la casilla es blanca y bajo la otra es negra. Usan la misma regla de giro opuesto según el color. ¿Bastan posición y orientación para predecir la misma trayectoria? | Ya en el paso siguiente una gira a la derecha y la otra a la izquierda. Para reproducir la trayectoria se necesita también el estado de color de las casillas que visitará.
`, `
Codifica las direcciones como N=0, E=1, S=2 y O=3 módulo 4. La regla gira a la derecha sobre blanco y a la izquierda sobre negro. Escribe la actualización de dirección en ambos casos y evalúala para d=0 sobre negro. | Blanco da d′=(d+1) mod 4 y negro da d′=(d−1) mod 4. Con d=0 sobre negro se obtiene 3, oeste.
Una hormiga invierte exactamente una casilla en cada paso y el tablero empieza blanco. Demuestra que tras n pasos el número de casillas negras tiene la misma paridad que n, aunque vuelva a visitar casillas. | El recuento empieza en cero. Cada inversión aumenta o reduce el número de negras en uno y por ello cambia la paridad. Después de n inversiones la paridad es n módulo 2.
`),
  'control--loops': banco(`
Un invernadero abre una ventana todos los días a mediodía. Otro la abre cuando un sensor mide más de 26 °C y la cierra al bajar de 24 °C. Una nube enfría ambos a la misma hora. ¿Cuál de los dos controles puede reaccionar al enfriamiento, y qué señal utiliza? | El segundo mide la temperatura real y puede cerrar la ventana si cae por debajo del umbral. El primero sigue el horario cualquiera que sea el efecto de la nube. La medición de la salida cierra el lazo en el segundo.
`, ''),
  'powerlaws--omori': banco(`
Un catálogo idealizado da una tasa media de réplicas de 60/(t+2) eventos por día, donde t se mide en días desde el sismo principal. ¿En qué día cae la tasa a la mitad de la inicial? | La tasa inicial es 30 por día. Para llegar a 15 se necesita t+2=4, por lo que t=2 días. Se trata de la tasa esperada en ese instante.
Dos analistas usan la misma ley de Omori, K/(t+c), para la misma secuencia, con c positivo. Uno afirma que si se duplica el tiempo transcurrido, la tasa se reduce siempre exactamente a la mitad. ¿Qué ocurre si pasan de t=c a t=2c? | Las tasas pasan de K/(2c) a K/(3c). La segunda es dos tercios de la primera. El desplazamiento c impide que duplicar t dé exactamente la mitad.
En un modelo de réplicas con tasa K/(t+1) por día, compara el número esperado entre los días 0 y 1 con el esperado entre los días 1 y 3. ¿Por qué pueden coincidir aunque los intervalos duren distinto? | Los números esperados son las integrales de la tasa. El primero vale K ln(2/1) y el segundo K ln(4/2). Ambos dan K ln 2 porque los extremos de t+1 tienen la misma razón.
Para una zona, un pronóstico idealizado indica una tasa media de 0,1 réplicas por hora hacia el final de una secuencia. Una observadora registra una réplica en la hora siguiente. ¿Ese único dato contradice la tasa anunciada? | Una tasa es una media y no obliga a obtener exactamente 0,1 eventos en cada hora. Una hora con una réplica puede darse. Para evaluar el modelo hacen falta recuentos en varios intervalos comparables.
`, ''),
  'graphics--splines': banco(`
Una diseñadora une dos tramos de una curva de Bézier cúbica. El primero termina en (3,2) y el segundo empieza en (3,3). Aunque los tiradores de ambos apunten hacia la derecha, ¿qué corregirías antes de suavizar la unión? | Hay un salto de una unidad vertical. Primero hay que hacer coincidir los dos extremos en el mismo punto. Solo entonces tiene sentido comparar sus tangentes en la unión.
En la unión de dos curvas cúbicas, el extremo común está en (5,4) y el último tirador del primer tramo está en (3,4). ¿Dónde colocarías el primer tirador del segundo tramo para igualar las derivadas si ambos parámetros avanzan de 0 a 1? | El vector que llega es (5,4)−(3,4)=(2,0). Repite ese vector desde la unión y coloca el siguiente tirador en (7,4). Las derivadas de extremo son tres veces esos vectores.
Una animación recorre dos segmentos cúbicos en el mismo tiempo. Sus tiradores de unión siguen la misma dirección y sentido, pero el saliente mide el triple que el entrante. ¿Qué ve quien observa la forma y qué puede notar quien sigue el punto animado con parámetro uniforme? | La tangente conserva la dirección y no aparece una esquina geométrica. El módulo de la derivada saliente es triple, así que el punto cambia bruscamente de rapidez al atravesar la unión.
`, `
Para dos tramos Bézier cúbicos de duración igual con unión J, sean P el control anterior y Q el siguiente. Con P=(−2,1) y J=(1,3), determina Q para continuidad C¹ con la parametrización estándar. | Igualar las derivadas 3(J−P)=3(Q−J) exige Q=2J−P. Resulta Q=(4,5). Los vectores de llegada y salida son ambos (3,2).
`),
  'momentum--sticky': banco('', `
Sin impulso externo, dos masas de 0,4 y 0,6 kg se unen en un choque unidimensional. Sus velocidades iniciales son +3 y −1 m/s. Calcula la velocidad conjunta y el momento total final. | El momento inicial es 0,4·3+0,6·(−1)=+0,6 kg·m/s. La masa conjunta es 1 kg, por lo que la velocidad final es +0,6 m/s y el momento final sigue siendo +0,6 kg·m/s.
Dos masas iguales m chocan y quedan unidas. Si una llega con velocidad u y la otra está en reposo, expresa la fracción de energía cinética inicial que permanece después, sin impulso externo y con u distinto de cero. | Conservar el momento da una velocidad final u/2. La energía final es (2m)(u/2)²/2=mu²/4, frente a mu²/2 inicialmente. Permanece la mitad.
Para masas m₁,m₂>0 y velocidades u₁,u₂, demuestra que el movimiento posterior a una unión sin impulso externo puede quedar en reposo aunque ambas energías cinéticas iniciales sean positivas. Da la relación entre velocidades. | Se necesita m₁u₁+m₂u₂=0. Basta elegir u₁ distinto de cero y u₂=−m₁u₁/m₂. Las velocidades tienen sentidos contrarios, ambas energías iniciales son positivas y la velocidad conjunta final es cero.
`),
  'series--number-e': banco(`
Una cuenta de demostración parte de 100 fichas y ofrece una tasa nominal anual del 100 %. Si el abono se divide en dos periodos iguales y se capitaliza en cada uno, ¿cuántas fichas hay tras un año? ¿Qué límite tendría el saldo al aumentar indefinidamente el número de abonos? | Con dos abonos el factor es (1+1/2)²=2,25 y el saldo es 225 fichas. Para n abonos el saldo es 100(1+1/n)ⁿ, cuyo límite es 100e, unas 271,83 fichas.
Una calculadora aproxima e sumando los términos 1/k! desde k=0 hasta k=3 inclusive. ¿Qué número obtiene y por qué queda por debajo de e? | La suma es 1+1+1/2+1/6=8/3, aproximadamente 2,6667. Todos los términos omitidos son positivos, por lo que la suma parcial es una cota inferior.
Una simulación sigue A(t)=A₀eᵗ, con t en unidades de tiempo del programa. La pantalla marca 7 cuando el reloj señala t=3. ¿Qué debería marcar una unidad de tiempo después sin necesidad de recuperar A₀? | El cociente A(4)/A(3)=e. La siguiente lectura es 7e, aproximadamente 19,03.
En una animación se dibujan dos curvas, una satisface y′=y y la otra y′=2y. Ambas empiezan con y=1. Al cabo de una unidad de tiempo se ven alturas próximas a 2,72 y 7,39. ¿Qué lectura corresponde a cada curva? | Las soluciones son eᵗ y e²ᵗ. Para t=1 la primera da e≈2,72 y la segunda e²≈7,39. Ambas coinciden en t=0, pero sus tasas de crecimiento difieren.
`, ''),
  'reactions--recipes': banco(`
En un taller escolar se usan fichas de dos colores para representar la proporción 2A+B→C. Hay 14 fichas A y 9 fichas B. ¿Cuántas agrupaciones C completas se pueden montar y qué sobra? | Cada grupo requiere dos fichas A y una B. Las A alcanzan para siete grupos, mientras que las B alcanzarían para nueve. Se forman siete grupos y sobran dos B.
`, ''),
  'bonding--resonance': banco(`
Dos dibujos del mismo ion muestran los mismos átomos en las mismas posiciones. Solo cambia qué enlace se dibuja doble y dónde se coloca una carga formal. ¿Por qué tiene sentido compararlos como posibles contribuyentes de resonancia? | Conservan los núcleos, la conectividad y la carga total. La diferencia está en la representación de los electrones. Si ambos respetan las reglas de valencia pueden contribuir a describir una distribución deslocalizada.
Una maqueta muestra en el ozono un enlace corto y otro largo porque copió una sola estructura de Lewis. Las medidas para la molécula libre dan dos longitudes iguales. ¿Cómo relacionas ambas observaciones? | Los dos contribuyentes equivalentes intercambian el enlace simple y el doble. La deslocalización hace equivalentes los dos enlaces reales. Cada uno tiene carácter intermedio en este modelo.
Un grupo dibuja dos supuestos contribuyentes del mismo ion, pero entre dibujos traslada un núcleo de hidrógeno a otro átomo. ¿Podría ese cambio representar solo resonancia? | No. Trasladar un núcleo cambia la conectividad. En la resonancia se conservan las posiciones y conexiones de los átomos y cambia únicamente la asignación electrónica.
`, `
En tres contribuyentes equivalentes de CO₃²⁻, cada enlace C–O aparece como doble una vez y como simple dos veces. Calcula el orden medio formal por enlace y la suma de los tres órdenes. | Para un enlace, (2+1+1)/3=4/3. Al sumar sobre los tres enlaces equivalentes se obtiene 4. Es un promedio formal de los contribuyentes de Lewis.
En un esquema con dos contribuyentes de pesos w y 1−w, un enlace se representa respectivamente con órdenes 2 y 1. Expresa su promedio ponderado y despeja w si ese promedio formal es 1,3. | El promedio es 2w+1(1−w)=1+w. Igualándolo a 1,3 da w=0,3. Es una relación dentro del esquema de ponderación dado.
`),
  'imf--chromatography': banco(`
En una cromatografía escolar con tintas, dos equipos usan la misma placa y el mismo disolvente. El frente recorre 6 cm. Una mancha queda a 1,5 cm de la línea de salida y otra a 4,5 cm. ¿Qué mancha se desplaza más respecto al frente y cuáles son sus valores de Rf? | Los cocientes son 1,5/6=0,25 y 4,5/6=0,75. La segunda mancha avanza más con respecto al frente en esas condiciones.
Una clase observa que dos colorantes alimentarios presentan el mismo Rf en una placa bajo unas condiciones dadas. ¿Basta esa coincidencia para afirmar que son la misma sustancia? | Dos compuestos diferentes pueden recorrer la misma fracción de la distancia del frente. La coincidencia es compatible con identidad, pero distinguirlos exige información independiente.
`, `
Si Rf=dₘ/d𝒻, el frente se desplaza 72 mm y Rf=5/8. Halla la distancia de la mancha a la línea de origen y su separación respecto del frente. | La mancha avanza (5/8)·72=45 mm. La distancia entre mancha y frente es 72−45=27 mm.
Una placa tiene marcas sobre una regla en y₀=1,0 cm (línea de origen), yₘ=3,4 cm (mancha) e y𝒻=7,0 cm (frente). Expresa Rf usando diferencias de coordenadas y evalúalo. | Las dos distancias deben partir de la misma línea. Rf=(yₘ−y₀)/(y𝒻−y₀)=2,4/6,0=0,40. El resultado es adimensional.
`),
  'biochem--dna': banco(`
Una maqueta escolar representa un fragmento de ADN bicatenario de ocho pares de bases. Una persona cuenta ocho piezas por hebra y otra afirma que la maqueta tiene solo ocho bases en total. ¿Qué cuenta cada una? | Hay ocho posiciones emparejadas y cada posición contiene dos bases, una por hebra. En total hay dieciséis bases.
En una muestra ideal de ADN bicatenario emparejado, un informe atribuye 28 % a A y 22 % a T al contar ambas hebras juntas. ¿Qué regla invita a revisar ese informe si los porcentajes se consideran exactos? | Cada A se empareja con una T, por lo que el recuento conjunto debe contener igual número de ambas. Los porcentajes indicados no coinciden bajo los supuestos dados.
Una maqueta de doce pares de bases tiene cuatro pares A–T y ocho G–C. Si cada A–T se representa con dos uniones de hidrógeno y cada G–C con tres, ¿cuántas piezas de unión hacen falta? | Los cuatro pares A–T aportan 8 uniones y los ocho G–C aportan 24. La maqueta necesita 32 piezas de unión en total.
`, `
Para un fragmento de ADN bicatenario con emparejamiento canónico, toma A,T,G,C como recuentos en las dos hebras juntas. Si A+T+G+C=120 y G=24, halla los otros recuentos. | Por complementariedad C=24. Quedan 120−48=72 bases entre A y T. Como A=T, ambas valen 36.
`),
  'solids--platonic': banco(`
Una maqueta convexa se arma únicamente con caras cuadradas y en cada vértice se juntan tres. Si es un sólido platónico, ¿cuántas caras y aristas tendrá y de qué sólido se trata? | Corresponde al cubo. Sus seis caras aportan 24 lados contados por cara. Cada arista pertenece a dos caras, así que hay 12 aristas.
Un taller intenta fabricar un sólido platónico convexo con seis triángulos equiláteros alrededor de cada vértice. ¿Por qué las cartulinas se quedan planas en esa unión? | Cada ángulo interior mide 60°. Seis suman 360°, una vuelta completa en el plano. Un vértice convexo de un poliedro regular necesita una suma menor que 360°.
Un coleccionista encuentra una pieza con 12 caras pentagonales regulares, tres en cada vértice. ¿Cuántas esquinas debe contar si la pieza está completa? | Las caras aportan 12 × 5 = 60 incidencias cara–vértice. Como tres caras concurren en cada vértice, hay 60/3=20 esquinas. Es el dodecaedro regular.
`, `
En un poliedro regular convexo con caras triangulares y cinco caras por vértice, usa 3F=2E, 5V=2E y V−E+F=2 para hallar V, E y F. | Sustituye V=2E/5 y F=2E/3 en la identidad de Euler. Queda E(2/5−1+2/3)=2, es decir, E/15=2. Por tanto E=30, V=12 y F=20.
`),
  'fractals--self-similar': banco('', `
Un conjunto autosimilar consta de cuatro copias a escala lineal 1/3 con interiores disjuntos y satisface la condición de conjunto abierto. Resuelve 4(1/3)ᴰ=1 y compara D con 1 y 2 sin aproximaciones decimales. | De 3ᴰ=4 resulta D=ln 4/ln 3. Como 3¹<4<3², se tiene 1<D<2.
`),
  'vectorcalc--divergence': banco(`
En el dibujo de un flujo plano, las flechas de una pequeña región tienen todas la misma longitud y apuntan al este. ¿Habría acumulación de flujo saliente en el borde de un pequeño cuadrado por el mero hecho de que las flechas sean largas? | Si el campo es constante, por el lado este sale tanto flujo como entra por el oeste. Los lados horizontales no aportan flujo normal y la divergencia es cero, cualquiera que sea la rapidez.
En el mapa de una corriente se usa el campo F(x,y)=(x,−y), con x e y en metros y las componentes en m/s según la escala indicada. Cerca del origen las líneas se abren en horizontal y se comprimen en vertical. ¿Cuál de esos efectos domina la divergencia? | La aportación horizontal es +1 s⁻¹ y la vertical es −1 s⁻¹. Se compensan. Puede haber deformación del flujo con divergencia cero.
Un medidor rodea una celda de 0,5 m² y registra un flujo neto saliente de 0,15 m²/s de un campo de velocidades bidimensional. ¿Qué divergencia media corresponde a la celda? | La forma plana del teorema de la divergencia relaciona flujo exterior y divergencia integrada. Al dividir por el área, 0,15/0,5=0,30 s⁻¹. Es una media sobre la celda.
En una simulación, el fluido gira alrededor del origen con campo F(x,y)=(−2y,2x). Un alumno relaciona el giro visible con una fuente en el centro. ¿Qué dice el cálculo de la divergencia? | La derivada de −2y respecto de x es cero y la de 2x respecto de y también. La divergencia se anula incluso en el origen. El giro visible se describe mediante la rotación del campo.
`, ''),
  'fourier--mixing': banco(`
Un sintetizador suma senos de 220 Hz y 660 Hz, ambos con amplitud distinta de cero. ¿Cuál es la frecuencia fundamental de la mezcla y cuántos ciclos del tono más rápido caben en un periodo de la mezcla? | El tono de 660 Hz es el tercer armónico de 220 Hz. El periodo común mínimo es 1/220 s y durante él el tono rápido completa tres ciclos.
Dos altavoces ideales producen en un mismo punto dos senos de igual frecuencia y amplitud. Al inicio sus fases difieren en media vuelta. Si se suman linealmente, ¿qué señal resultante se obtiene allí? | Media vuelta equivale a π radianes y cambia el signo del seno. En cada instante una contribución cancela exactamente a la otra. La señal ideal resultante en ese punto es cero.
Una grabación ideal contiene sen(2π·100t)+0,25 sen(2π·300t). Un filtro elimina solo el tono de 300 Hz. ¿Qué cambia en la forma de onda y qué pasa con su periodo fundamental? | Desaparece el tercer armónico y queda una sinusoide pura de 100 Hz. Antes y después el periodo fundamental es 1/100 s, pues el término de 100 Hz está presente en las dos señales.
`, ''),
  'magnetism--materials': banco('', `
En un modelo de dominios con momentos de módulo m, N dominios se orientan solo en los sentidos ±x. Una fracción f está en +x. Deriva la componente total del momento y evalúala para f=0,65. | Los dominios positivos suman fNm y los negativos restan (1−f)Nm. La componente es (2f−1)Nm, que para f=0,65 vale +0,30Nm.
Un lazo de histéresis B–H encierra un área cuya magnitud es 75 J/m³. Un material de volumen 4 × 10⁻⁴ m³ recorre 20 ciclos completos iguales. Calcula la energía disipada según este modelo. | El área representa la pérdida por ciclo y unidad de volumen. Cada ciclo disipa 75·4 × 10⁻⁴=0,03 J. Veinte ciclos disipan 0,60 J.
`),
  'linalg--eigen': banco(`
En un editor gráfico, una transformación lineal duplica todas las coordenadas horizontales y conserva las verticales. ¿Cuáles son los factores de cambio de una flecha horizontal no nula y de una flecha vertical no nula? ¿Conservan su dirección? | Una flecha horizontal se multiplica por 2 y una vertical por 1. Ambas mantienen su recta y sentido. Son vectores propios de valores propios 2 y 1, respectivamente.
Una simulación devuelve la flecha (−6,3) al transformar la flecha (2,−1). Una persona cree que el cambio de sentido impide que sea un vector propio. ¿Tiene razón y cuál es el factor? | La imagen es −3 veces el vector inicial. La recta se conserva aunque el sentido se invierte, de modo que (2,−1) sí es un vector propio de valor propio −3.
Una proyección ortogonal sobre el suelo lleva cualquier flecha vertical al vector cero. ¿Puede una flecha vertical no nula ser vector propio de esta proyección? Explica la diferencia entre ella y su imagen. | Sí. Su imagen es cero veces esa flecha y su valor propio es 0. La condición de ser no nulo se aplica al vector propio de partida, no a su imagen.
`, ''),
  'markov--states': banco(`
Una aplicación clasifica cada día como activo o inactivo. Desde activo pasa a inactivo con probabilidad 0,3. Si esos son los únicos estados y hoy está activo, ¿cuál es la probabilidad de que mañana siga activo? | Los dos destinos de la misma fila son excluyentes y agotan las posibilidades. La probabilidad de permanecer activo es 1−0,3=0,7.
Una máquina pasa de reposo a trabajo con probabilidad 0,4 por paso. Desde trabajo sigue trabajando con probabilidad 0,75. Parte en reposo. ¿Qué probabilidad tiene la trayectoria específica reposo–trabajo–trabajo? | Multiplica la probabilidad de cada transición condicionada al estado alcanzado. El resultado es 0,4·0,75=0,30. Solo se está contando esa trayectoria.
Una estación de préstamo clasifica las bicicletas como disponibles u ocupadas. Los datos muestran que la probabilidad de devolver una bicicleta ocupada depende de cuánto tiempo lleva fuera. ¿Qué información añadirías al estado para representar esa dependencia? | Distinguiría, por ejemplo, estados de ocupación reciente y prolongada si esos intervalos explican la probabilidad de devolución. Así la transición puede depender de la categoría actual. Habría que comprobar si esa ampliación recoge toda la dependencia relevante.
Un juego virtual tiene un estado «finalizado» desde el que ya no se sale. Se inicia allí por error y se deja avanzar cinco turnos. ¿Cuál es la probabilidad de seguir finalizado y cómo reconocerías ese estado en la matriz de transición por filas? | Es un estado absorbente. Su fila contiene un 1 en la diagonal y ceros en los otros destinos. Empezando en él, la probabilidad de seguir allí es 1 tras cada turno y también tras cinco.
`, `
Usa distribuciones fila y estados A,B. Las filas de P son (0,8;0,2) y (0,5;0,5). Para π₀=(0,4;0,6), halla π₁=π₀P y comprueba su normalización. | La nueva probabilidad de A es 0,4·0,8+0,6·0,5=0,62. La de B es 0,4·0,2+0,6·0,5=0,38. Ambas suman 1.
`),
  'cosmology--redshift': banco(`
La luz de una galaxia contiene una línea que en el laboratorio está en 500 nm, pero el telescopio la encuentra en 650 nm. Si se atribuye el corrimiento únicamente a la expansión y se normaliza a 1 el factor de escala actual, ¿cuál era el factor cuando se emitió la luz? | La razón de longitudes es 650/500=1,30, así que z=0,30. El factor de escala de emisión era 1/1,30=10/13, aproximadamente 0,769.
`, ''),
  'relatividad-general--mareas': banco('', `
En un marco local en caída libre y en el límite newtoniano, dos sondas separadas radialmente una distancia pequeña ℓ tienen aceleración radial relativa 2GMℓ/r³ que las separa. Para GM=4 × 10¹⁴ m³/s², r=10⁷ m y ℓ=50 m, calcula el módulo de esa aceleración y el factor por el que cambia si se duplica r manteniendo ℓ. | Sustituir da 2·4 × 10¹⁴·50/10²¹=4 × 10⁻⁵ m/s². Al duplicar r, el denominador se multiplica por ocho. La aceleración relativa pasa a 5 × 10⁻⁶ m/s².
`),
};
