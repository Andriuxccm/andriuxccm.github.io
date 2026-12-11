export const complementoK = {};

function fichas(texto) {
  return texto.trim().split('\n').filter(Boolean).map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    if (!pregunta || !solucion) throw new Error('Ejercicio incompleto: ' + linea);
    return { pregunta, solucion };
  });
}
function tema(id, relatos, simbolos = '') {
  complementoK[id] = { verbales: fichas(relatos), formales: fichas(simbolos) };
}

tema('historia-matematica','',`
Una tabla de duplicaciones para multiplicar por 17 contiene las filas 1→17, 2→34, 4→68, 8→136 y 16→272. Selecciona las filas que calculan 17×21 y justifica la selección con la distributiva. | 21 se descompone como 16+4+1. Por tanto 17×21=17×16+17×4+17×1=272+68+17=357. No hacen falta las filas 2 ni 8.
`);
tema('powers--scientific', `
Un laboratorio compara dos longitudes, 8,4×10⁻⁷ m y 1,2×10⁻⁶ m. Un estudiante elige la primera porque 8,4 es el coeficiente mayor. ¿Qué conversión permite decidir? | Escribe la segunda como 12×10⁻⁷ m. Ahora los exponentes coinciden y 12 supera a 8,4. La segunda longitud es mayor.
El radio de una partícula anotado en un informe es 0,000072 mm. Una revista lo exige en metros y notación científica normalizada. ¿Qué cifra remitirías? | Son 7,2×10⁻⁵ mm. Como cada milímetro mide 10⁻³ m, el radio es 7,2×10⁻⁸ m.
`);
tema('geometry--transformations', `
Un diseñador refleja el punto (2,1) respecto del eje vertical y luego lo traslada tres unidades a la derecha. Otro diseñador invierte el orden. ¿Coinciden los logotipos en ese punto? | Reflejar primero produce (−2,1), que se traslada a (1,1). Trasladar primero produce (5,1), que se refleja en (−5,1). Las dos composiciones dan posiciones distintas.
`);
tema('machines--gears','',`
Dos ruedas dentadas externas engranan sin deslizamiento. Una tiene 18 dientes y la otra 54. Si la primera completa nueve vueltas positivas, expresa las vueltas de la segunda con signo. | Pasan 9×18=162 dientes por el contacto. La otra rueda da 162/54=3 vueltas en sentido opuesto, es decir, −3.
En un tren de tres engranajes externos A–B–C, con 12, 20 y 36 dientes, deduce ωC/ωA. | Los cocientes sucesivos son −12/20 y −20/36. Su producto es +1/3. El engranaje central cambia dos veces el sentido sin alterar la razón impuesta por las ruedas extremas.
En un tren compuesto A de 24 dientes impulsa B de 12. B comparte eje rígido con C de 10, y C impulsa D de 40. Halla la razón de magnitudes entre ωD y ωA. | La primera pareja duplica la rapidez angular. B y C comparten rapidez, y la segunda pareja la multiplica por 10/40. El producto es 2×1/4=1/2.
`);
tema('logic--sets', `
Un museo tiene 60 visitantes. De ellos, 28 piden audioguía, 24 visitan el taller y 12 hacen ambas cosas. ¿Cuántos no hacen ninguna? | La unión incluye 28+24−12=40 personas. Al restar de 60 se obtienen 20 que no participan en ninguna actividad.
`, `
En un universo U, expresa con una igualdad de conjuntos «pertenecer a A pero no a B». | La diferencia A∖B es la intersección A∩Bᶜ, con el complemento tomado en U.
Si A={1,2,4} y B={2,3,4}, calcula los elementos que están exactamente en uno de los dos. | Los compartidos son 2 y 4 y se excluyen. La diferencia simétrica es {1,3}.
Se sabe que A⊆B y que x∉B. ¿Se deduce x∉A? Justifica con la definición de inclusión. | Sí. Si x perteneciera a A, por inclusión tendría que pertenecer a B. Esto contradice el dato.
`);
tema('puzzles--patterns', `
Un escaparate muestra mosaicos numerados 1, 2, 4 y 8. Su diseñador podría duplicar siempre o repetir cíclicamente los cuatro tamaños. ¿Qué tamaño esperaría cada regla en el quinto y qué demuestra la discrepancia? | La duplicación predice 16 y la repetición predice 1. Los primeros cuatro datos concuerdan con ambas. Sin la regla de construcción, el siguiente valor no queda fijado.
Una máquina muestra n² para las entradas 1, 2 y 3. Otra usa n²+(n−1)(n−2)(n−3). ¿Qué primera entrada entera positiva permite distinguir los programas? | El producto añadido vale cero en las tres primeras entradas. En 4 vale 3×2×1=6 y las salidas son 16 y 22. La entrada 4 distingue las reglas.
En una feria, la sucesión 2,4,6 aparece en tres tarjetas. Quien dirige el juego anuncia además que es una progresión aritmética. ¿Qué aporta esa condición al pronóstico de la cuarta tarjeta? | Una progresión aritmética mantiene la misma diferencia, aquí 2. La condición obliga a obtener 8. Los tres valores solos permitirían otras continuaciones.
`);
tema('perspective--vanishing','',`
En la cámara u=fX/Z, v=fY/Z, una familia de rectas tiene dirección (2,−1,0) y profundidad constante positiva en cada recta. ¿Tiene un punto de fuga finito? | Como la componente Z de la dirección es cero, al recorrer cualquier recta la profundidad no aumenta. Sus proyecciones son paralelas a (2,−1) en el plano y no convergen en un punto finito.
`);
tema('polar--spirograph', `
Un espirógrafo tiene un aro fijo de 96 dientes y una rueda interior de 36. Un punto del disco está separado de su centro. ¿Tras cuántas vueltas del centro alrededor del aro vuelven a coincidir las orientaciones iniciales? | La razón de dientes 96/36 se reduce a 8/3. La rotación propia relativa a la dirección fija tiene magnitud (96−36)/36=5/3 vueltas por circuito. El primer entero de circuitos que la hace entera es tres.
Una artista coloca el lápiz exactamente en el centro de la rueda móvil de un espirógrafo interior. ¿Seguirá trazando pétalos si los radios son R y r con R>r? | El lápiz ya no registra la rotación de un punto excéntrico. Traza el círculo que recorre el centro móvil, de radio R−r.
Dos kits tienen aros y ruedas con 48 y 18 dientes en uno, y 80 y 30 en el otro. Ambos usan dientes compatibles dentro de su kit. ¿Requieren distinto número de circuitos para cerrar el dibujo de un lápiz excéntrico? | Las dos razones se reducen a 8/3. El periodo de cierre en vueltas del centro es tres en ambos. Las dimensiones del dibujo pueden diferir.
`, `
En una hipotrocoide no degenerada, R/r=p/q con p y q coprimos. ¿Por qué q circuitos completos del centro bastan para restablecer las dos fases? | Por circuito, la fase orbital avanza una vuelta y la fase de giro de la rueda tiene magnitud (R−r)/r=(p−q)/q vueltas. En q circuitos ambas son enteras. Como p−q y q son coprimos, ninguna cantidad entera positiva menor restablece ambas.
`);
tema('geoprob--montecarlo', `
Un simulador sortea puntos uniformes en el cuadrado [0,1]×[0,1]. De 5000, hay 3920 con x²+y²≤1. ¿Qué valor de π estima y qué significa la desigualdad? | Selecciona el cuarto de disco de radio uno, cuya área es π/4. La proporción 3920/5000 estima esa área. Multiplicar por cuatro da 3,136.
Un programa sortea dardos en un cuadrado, pero concentra más puntos cerca del centro del círculo inscrito. ¿Esperarías corregir ese diseño simplemente aumentando el número de puntos? | La frecuencia converge a la probabilidad según esa distribución sesgada, no a la fracción de área uniforme. Más puntos reducen la fluctuación sin eliminar ese sesgo.
Dos estudiantes simulan de forma independiente el mismo experimento uniforme. Uno anota 79 aciertos de 100 y otro 700 de 900. ¿Cuál es la estimación conjunta correcta de π para un disco inscrito en el cuadrado? | Se combinan los recuentos: 779 aciertos en 1000. Cuatro veces esa fracción da 3,116. Promediar las dos estimaciones sin pesos daría a cada lote la misma influencia pese a sus tamaños.
`);
tema('voting--gerrymander','',`
Hay tres distritos de diez votantes. El partido A obtiene 6, 6 y 3 votos con un escaño por distrito y mayoría simple frente a B. Calcula sus fracciones de votos y escaños. | A suma 15 de 30 votos, una mitad. Gana los dos primeros distritos y obtiene 2/3 de los escaños.
Con 15 votantes de A y 15 de B, construye dos repartos de votos de A en tres distritos de diez que, sin empates, den a A uno y dos escaños. | Los repartos (9,3,3) y (7,7,1) suman 15 y respetan el tamaño diez. En el primero solo 9 supera cinco y en el segundo lo hacen ambos 7. Esta construcción aritmética no impone restricciones geográficas.
`);
tema('earthquakes--locating','',`
En un medio homogéneo ideal, las ondas P y S viajan a 6 y 4 km/s. En una estación sus llegadas difieren 5 s. Calcula la distancia al foco y explica la ambigüedad con una sola estación. | Δt=d(1/4−1/6)=d/12. Así d=60 km. La estación fija una distancia y no una dirección. En el plano ideal de localización, los puntos a esa distancia forman un círculo.
`);
tema('crypto--vigenere', `
Un juego cifra solo las letras y avanza la clave solo al cifrar una letra. Usa alfabeto A=0,…,Z=25 sin Ñ y clave repetida BC, que añade 1 y 2. ¿Cómo queda la nota «A A A» conservando los espacios? | Los tres caracteres alfabéticos reciben +1, +2 y +1. Queda «B C B». Los espacios se copian sin consumir clave.
`);
tema('automata--traffic','',`
En la regla 184 sobre un anillo de seis celdas, 1 representa un coche que intenta avanzar una casilla a la derecha si estaba vacía. Actualiza simultáneamente 101100, numerando las celdas de izquierda a derecha. | Los coches empiezan en 1, 3 y 4. El de 1 avanza a 2, el de 3 queda bloqueado por 4 y el de 4 avanza a 5. Se obtiene 011010.
En un anillo cerrado de tráfico binario con actualización síncrona y sin entradas ni salidas, demuestra que el número de unos es invariante. | Cada coche o conserva su celda o abandona una y ocupa una celda vacía distinta. No se crean ni se solapan coches. El número total permanece fijo.
Un anillo tiene densidad ρ=3/4. Usando el flujo estacionario ideal J=min(ρ,1−ρ), calcula J y la velocidad media en celdas por paso. | J=min(3/4,1/4)=1/4. Al dividir por la densidad de coches, vmedia=J/ρ=1/3 de celda por paso.
`);
tema('electricity--parallel', `
Dos ramas de una maqueta están conectadas en paralelo a una fuente ideal de 12 V. La primera tiene 6 Ω y la segunda 12 Ω. Se abre un interruptor solo en la segunda rama. ¿Qué lee un amperímetro en la primera antes y después? | La primera conserva 12 V en sus extremos en ambos estados, así que lee 12/6=2 A antes y después. Cambia la corriente total de la fuente, de 3 A a 2 A.
`, `
Dos resistencias positivas en paralelo tienen resistencia equivalente 4 Ω y una de ellas mide 12 Ω. Determina la otra. | 1/R=1/4−1/12=1/6. La resistencia desconocida es 6 Ω.
Tres ramas en paralelo tienen conductancias 0,10, 0,25 y 0,15 S. ¿Cuál es su resistencia equivalente? | Las conductancias se suman y dan 0,50 S. Su recíproco es 2 Ω.
A tensión V fija se comparan las potencias en dos ramas resistivas de valores R y 4R. Halla P(R)/P(4R). | Cada rama tiene potencia V²/Rrama. Dividir V²/R por V²/(4R) da 4.
`);
tema('powerlaws--tails','',`
Para x≥1, una distribución cumple P(X>x)=x⁻². Calcula P(X>12 dado X>3) y compárala con P(X>4). | Como X>12 implica X>3, el cociente es 12⁻²/3⁻²=1/16. También P(X>4)=1/16. En esta ley, multiplicar el umbral por cuatro da ese factor de cola condicional.
`);
tema('vectors--combinations', `
Un brazo robótico dispone de dos movimientos básicos u=(2,0) y v=(1,3) en centímetros. ¿Qué destino alcanza desde el origen al ejecutar tres veces u y dos veces v? | 3u=(6,0) y 2v=(2,6). La combinación da (8,6) cm.
Dos mandos de un dibujo solo producen desplazamientos (1,2) y (−2,−4). Aunque admitan factores reales, ¿podrían mover el puntero desde el origen a (0,1)? | El segundo vector es −2 veces el primero. Todas las combinaciones permanecen sobre y=2x y (0,1) queda fuera.
Una aplicación de mapas interpola desde A=(2,4) hasta B=(10,0). ¿Qué coordenadas da al recorrer un cuarto del segmento? | El desplazamiento completo es B−A=(8,−4). Un cuarto es (2,−1). Sumado a A da (4,3), equivalente a (3/4)A+(1/4)B.
Una paleta mezcla dos colores linealmente con coeficientes no negativos cuya suma es uno. Un alumno propone −0,2 del primero y 1,2 del segundo. ¿Corresponde a una mezcla interna entre las dos muestras? | Los coeficientes suman uno, pero el primero es negativo. Para dos colores distintos, esa combinación extrapola más allá del segundo en vez de situarse en el segmento de mezclas.
`);
tema('planets--resonance','',`
Dos lunas en órbitas ideales tienen periodos 8 y 12 días. Encuentra el menor tiempo positivo en el que cada una completa un número entero de vueltas y da ambos números. | El mínimo común múltiplo de 8 y 12 es 24 días. La primera completa tres vueltas y la segunda dos. La conmensurabilidad por sí sola no prueba un acoplamiento dinámico.
En dos órbitas prógradas coplanarias con periodos 5 y 10 días, ¿cada cuánto vuelve a alinearse la pareja del mismo lado en un modelo de velocidades angulares constantes? | La frecuencia relativa es 1/5−1/10=1/10 de vuelta por día. La alineación se repite a los 10 días.
`);
tema('series--fibonacci', `
Una artista construye cuadrados de lados 2 y 3 cm y continúa cada lado con la suma de los dos anteriores. ¿Cuál es el área del tercer cuadrado que añade después de los dos iniciales? | Añade lados 5, 8 y 13 cm. El tercero de los nuevos tiene área 13²=169 cm².
Un archivo de la sucesión de Fibonacci conserva dos términos consecutivos 34 y 55, en ese orden. ¿Cómo recuperarías el término justo anterior y el inmediatamente posterior? | La regla da 55=34+anterior, así que el anterior es 21. El siguiente es 34+55=89.
Un panel muestra 1,1,2,3,5,8 y declara que los cocientes de términos consecutivos ya son exactamente φ. ¿Cómo rebatirlo con una sola lectura? | Por ejemplo 8/5=1,6 es racional y difiere de φ=(1+√5)/2≈1,618. Los cocientes se aproximan a φ sin igualarlo en una etapa finita.
Una escalera de cinco peldaños admite movimientos de uno o dos. Si el orden de los pasos distingue recorridos, ¿cuántas maneras hay de subirla? | Para llegar a n se llega desde n−1 o n−2. Con una manera de alcanzar 0 y una de alcanzar 1, las cuentas para 2, 3, 4 y 5 son 2, 3, 5 y 8. Hay ocho recorridos.
`);
tema('reactions--balancing', `
Un museo representa la formación de agua con piezas H₂ y O₂. Quiere colocar exactamente seis piezas de agua como productos. ¿Qué cantidades de piezas iniciales equilibran el modelo? | Seis H₂O contienen doce H y seis O. Se necesitan seis H₂ y tres O₂. La proporción se reduce a 2:1:2.
Una alumna cambia H₂O por H₂O₂ para que le cuadren los oxígenos al formar agua. ¿Qué corrección debe hacer sin cambiar el producto? | Los subíndices definen qué sustancia aparece. Debe conservar H₂O y ajustar solo coeficientes: 2H₂+O₂→2H₂O.
Una tarjeta de oxidación del magnesio muestra Mg+O₂→MgO. ¿Qué piezas añadirías a la maqueta para conservar todos los átomos? | Cada O₂ aporta dos O y forma dos MgO. Se necesitan dos Mg en los reactivos. Queda 2Mg+O₂→2MgO.
Un balance de aula para la descomposición de bicarbonato sódico propone NaHCO₃→Na₂CO₃+CO₂+H₂O. ¿Cuántas unidades del reactivo se precisan para una de cada producto? | Los productos reúnen Na₂H₂C₂O₆, el contenido de dos NaHCO₃. El coeficiente del reactivo es 2.
Una lámina muestra 4Al+3O₂→2Al₂O₃. Al acompañarla con cantidades en moles, una guía anuncia que 6 mol de O₂ consumen 4 mol de Al si todo reacciona en proporción. ¿Qué cantidad pondrías? | Los coeficientes fijan 4 mol de Al por cada 3 mol de O₂. Para 6 mol de O₂ se requieren 8 mol de Al y se forman 4 mol de óxido.
`);
tema('bonding--formal','',`
En un contribuyente de resonancia de CO₃²⁻, un oxígeno forma un enlace simple con carbono y tiene tres pares libres. Calcula su carga formal. | Al O se le asignan seis electrones no enlazantes y uno del enlace. Respecto a sus seis electrones de valencia, 6−6−1=−1.
Compara las cargas formales de O con dos enlaces simples y dos pares libres, y de O con tres enlaces simples y un par libre. | El primero da 6−4−2=0. El segundo da 6−2−3=+1. Se resta la mitad de los electrones compartidos, no su total.
`);
tema('imf--vapour','',`
Para un líquido puro y ΔHvap positiva aproximadamente constante, usa ln(P₂/P₁)=−(ΔHvap/R)(1/T₂−1/T₁). Si T₂>T₁>0, determina el signo del logaritmo y compara P₂ y P₁. | La diferencia de inversas es negativa. El factor que la multiplica también es negativo, por lo que ln(P₂/P₁)>0. La presión de vapor P₂ es mayor.
`);
tema('electrochem--batteries', `
Dos baterías ideales indican 2 Ah. Una trabaja a 3 V y otra a 6 V aproximadamente constantes. ¿Puede una guía decir que almacenan la misma energía porque coinciden los amperios-hora? | El Ah mide carga. La energía aproximada es V×Ah: 6 Wh y 12 Wh. La segunda entrega el doble de energía en ese modelo.
Una pantalla registra una batería ideal de 1,2 Ah que alimenta una corriente constante de 0,30 A. ¿Qué tiempo de servicio supone ese dato y qué supuesto haces? | El tiempo es 1,2/0,30=4 h. Supone que toda la capacidad nominal está disponible a esa corriente hasta el límite de descarga.
Una pila tiene fem de 1,5 V y resistencia interna de 0,4 Ω. Al alimentar una lámpara salen 0,5 A. ¿Por qué un voltímetro en bornes registra menos de 1,5 V? | La caída interna durante la descarga es Ir=0,5×0,4=0,2 V. La tensión en bornes es 1,3 V bajo esa carga.
`, `
Convierte una capacidad de 0,75 Ah a culombios. | Un amperio es un culombio por segundo. Multiplica 0,75 por 3600 y obtén 2700 C.
Dos celdas idénticas ideales de 1,2 V y 3 Ah se conectan en serie con polaridades aditivas. Da tensión y capacidad del conjunto. | Las tensiones suman 2,4 V. Por ambas celdas pasa la misma carga y la capacidad del conjunto sigue siendo 3 Ah.
`);
tema('contfrac--roots', `
Una calculadora propone 7/5 y 10/7 para aproximar √2. ¿Qué fracción queda por debajo y cuál por encima sin convertirlas a decimales? | Como son positivas, compara cuadrados. 7²=49 es menor que 2×5²=50. En cambio 10²=100 supera 2×7²=98. Las fracciones encierran la raíz.
Un mosaico cuadrado usa enteros positivos p y q para aproximar la diagonal √2 por p/q. El diseñador prueba p=17, q=12. ¿Qué residuo de Pell obtiene y de qué lado queda la aproximación? | p²−2q²=289−288=1. Al ser positivo, (17/12)² supera 2 y por tanto 17/12 supera ligeramente √2.
Un programa guarda √3 mediante [1;1,2,1,2,…]. Para comprobar el truncamiento [1;1,2], ¿qué fracción y qué error de signo esperas? | Calcula de dentro afuera: 1+1/(1+1/2)=1+2/3=5/3. Su cuadrado es 25/9, menor que 3, así que aproxima por debajo.
`);
tema('tilings--anyquad', `
Un taller fabrica una sola baldosa cuadrilateral convexa irregular. Alguien objeta que ninguno de sus ángulos divide 360°. ¿Impide eso que copie la baldosa para cubrir el plano? | No hace falta reunir únicamente ángulos del mismo tipo. En la teselación por giros de media vuelta alrededor de puntos medios pueden juntarse los cuatro ángulos del cuadrilátero, que suman 360°.
Una baldosa cuadrilateral tiene un lado con extremos A y B. ¿Qué movimiento rígido coloca una copia al otro lado de ese lado haciendo coincidir ambos extremos en orden inverso? | Un giro de 180° alrededor del punto medio de AB intercambia A y B. Para un cuadrilátero convexo la copia queda del otro lado de la recta del borde.
Una fábrica cambia los ángulos de su baldosa rectangular a 72°, 103°, 94° y 91°, manteniendo un cuadrilátero simple convexo. ¿Qué comprobación angular permite emplear una esquina de cada tipo en un vértice del mosaico? | Los cuatro ángulos suman 360°. Una esquina de cada clase completa una vuelta. Las medias vueltas de copias congruentes permiten además emparejar los lados correspondientes.
`);
tema('multivariable--double', `
Una placa rectangular ocupa 0≤x≤2 y 0≤y≤1 en metros. Su densidad superficial es ρ=1+x kg/m², donde x se mide numéricamente en metros. ¿Qué masa calcula una integral doble? | Integra primero en y sobre una anchura 1 y luego en x: ∫₀²(1+x)dx=2+2=4. La masa es 4 kg.
Un depósito recoge lluvia sobre la región triangular x≥0, y≥0, x+y≤2, con x e y en metros. Si la altura caída es uniforme de 0,01 m, ¿qué volumen llega al depósito ideal? | El triángulo tiene área 2×2/2=2 m². Integrar 0,01 sobre esa región da 0,020 m³, o 20 L.
Un mapa de temperatura cubre el rectángulo 0≤x≤3, 0≤y≤2 en metros. Si la integral doble de T es 126 °C·m², ¿qué temperatura media pondrías en la leyenda? | El promedio espacial divide la integral por el área, 6 m². La temperatura media es 126/6=21 °C.
Una topógrafa integra una densidad f(x,y) sobre 0≤x≤1 y 0≤y≤x. Quiere recorrer el mismo terreno por franjas horizontales. ¿Qué límites debe usar? | Para y entre 0 y 1, x va desde la diagonal x=y hasta x=1. El nuevo orden es ∫₀¹∫ᵧ¹ f(x,y) dx dy y cubre el mismo triángulo.
`);
tema('curves--cycloid','',`
Una cicloide tiene x=r(t−sen t), y=r(1−cos t) con r>0. Calcula el desplazamiento horizontal y vertical entre t=0 y t=2π. | En ambos extremos y=0. La abscisa pasa de 0 a 2πr. El desplazamiento es (2πr,0), distinto de la longitud del arco recorrido.
`);
tema('sampling--moire', `
Una cámara muestrea un patrón unidimensional sinusoidal de 0,85 ciclos por píxel. ¿Qué frecuencia baja puede aparecer como banda falsa en la imagen? | Al muestrear en posiciones enteras, la frecuencia se pliega sobre 1−0,85=0,15 ciclos por píxel para una señal real. Es alias espacial.
Una imprenta superpone dos tramas paralelas de 99 y 100 líneas por centímetro. Bajo el modelo de batido de dos frecuencias espaciales, ¿qué separación tendrán las bandas lentas? | La diferencia es 1 ciclo por centímetro. Su periodo espacial es 1 cm, mucho mayor que el paso de cada trama.
`, `
Muestra que para n entero las señales cos(2π·0,8n) y cos(2π·0,2n) dan los mismos valores. | La primera fase es 2πn−2π·0,2n. El coseno es periódico de periodo 2π y par, así que coincide con el de la segunda fase.
Una rejilla muestrea cada 0,25 mm. Calcula su frecuencia de muestreo espacial y el límite de Nyquist. | Hay 1/0,25=4 muestras/mm. La mitad de esa frecuencia es 2 ciclos/mm; para reconstrucción sin ambigüedad se exige contenido por debajo del límite.
Dos ondas espaciales paralelas tienen periodos 2 mm y 2,5 mm. Calcula la frecuencia de batido y su periodo. | Las frecuencias son 0,5 y 0,4 ciclos/mm. La diferencia es 0,1 ciclos/mm y su periodo es 10 mm.
`);
tema('rotation--center-mass','',`
En una barra de masa despreciable hay dos masas, 3 kg en x=−2 m y 1 kg en x=4 m. ¿Respecto a qué posición es cero el primer momento total de masa? | El centro de masa es [3(−2)+1(4)]/4=−0,5 m. Respecto a ese punto los momentos de masa son 3(−1,5) y 1(4,5), que se cancelan.
`);
tema('primes--gaps', `
Un calendario coloca marcas en enteros primos. Entre las marcas de 23 y 29, ¿cuál es la brecha y cuántos enteros compuestos hay estrictamente entre ellas? | La brecha es la diferencia 29−23=6. Los enteros 24,25,26,27 y 28 son cinco compuestos. El número de enteros interiores es uno menos que la brecha.
Un expositor promete que después de cualquier primo habrá otro a distancia como máximo 4. ¿Qué par pequeño de primos consecutivos permite refutarlo? | 89 y 97 son primos, y entre ellos los pares son compuestos, 91=7×13, 93=3×31 y 95=5×19. Su brecha es 8 y refuta la cota 4.
Un club comprueba por ordenador una lista enorme de parejas p,p+2 ambas primas y anuncia que ha probado que hay infinitos primos gemelos. ¿Qué paso lógico falta? | Una lista finita solo proporciona una cota inferior al número de parejas. Haría falta un argumento que garantice otra pareja más allá de cualquier límite fijado.
`);
tema('blackholes--black-holes','',`
Para un agujero negro de Schwarzschild, compara el área del horizonte de masas M y 3M, usando rₛ=2GM/c² y A=4πrₛ². | El radio es proporcional a M, por lo que al triplicarla se triplica el radio. El área es proporcional a M² y la del segundo horizonte es nueve veces la del primero.
`);
tema('spectroscopy--mass', `
Un espectrómetro detecta un ion de masa aproximada 120 u con carga +2 y otro de 60 u con carga +1. ¿Basta la posición nominal del pico para distinguirlos? | Los dos dan m/z=60 al expresar la masa en u y la carga en unidades elementales. Esa posición sola no distingue las dos combinaciones.
En una muestra se observan dos picos de un ion molecular M y M+2 de intensidades casi iguales. Si el resto de la molécula apenas aporta señales M+2, ¿cuál es más compatible: un solo átomo de Br o de Cl? | Un Br presenta dos isótopos abundantes separados por dos unidades y con abundancias parecidas. Un Cl suele dar aproximadamente 3:1. El par casi igual favorece Br bajo las hipótesis dadas.
Un espectro normalizado asigna intensidad 100 al pico de m/z 43 e intensidad 35 al ion molecular intacto. ¿Debe tomarse 43 como masa molecular por ser el pico más intenso? | El pico base es la referencia de intensidad y puede corresponder a un fragmento. Para estimar la masa hay que identificar la especie molecular y su carga.
`, `
Dos picos isotópicos consecutivos de un mismo ion difieren en 0,5 unidades de m/z. Si sus masas difieren aproximadamente 1 u y sus cargas son iguales, determina la magnitud de z. | La separación en m/z es Δm/|z|. De 0,5≈1/|z| resulta |z|=2.
`);
