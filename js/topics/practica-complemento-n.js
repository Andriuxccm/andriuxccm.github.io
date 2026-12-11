export const complementoN={};
function tema(id,texto) {
  const grupos={verbales:[],formales:[]};
  for(const linea of texto.trim().split('\n')){
    const [pregunta,solucion]=linea.slice(2).split(' | ');
    if(!pregunta||!solucion)throw Error('Falta la solución en '+id);
    grupos[linea.startsWith('V ')?'verbales':'formales'].push({pregunta,solucion});
  }
  complementoN[id]=grupos;
}

tema('ratios--percent-traps',`
F Si x crece el 25 % hasta y, ¿qué porcentaje de y se pierde al volver a x? Justifica la base de cada porcentaje. | y=1,25x. La pérdida de 0,25x se compara con el valor de partida del regreso, 1,25x. Su cociente es 0,20, es decir, el 20 %.
`);
tema('geometry--angles-lines',`
V Una carpintera prolonga una regla por ambos extremos. Un listón apoyado sobre ella forma un ángulo de 37° con el tramo derecho. ¿Qué abertura forma con el tramo izquierdo por ese mismo lado de la regla? | Los tramos de la regla son semirrectas opuestas. Los ángulos adyacentes completan 180°, así que la abertura pedida es 143°.
V Dos calles rectas paralelas cruzan una avenida. En una esquina, el ángulo agudo de la avenida con la primera calle es de 56°. En la segunda calle se dibuja un paso peatonal perpendicular a esa calle. ¿Qué ángulo agudo forman el paso y la avenida? | La avenida forma también 56° con la dirección de la segunda calle. Hasta su perpendicular hay 90−56=34°.
V Un marco tiene dos varillas rectas que se cruzan. El plano indica 71° para una abertura y 110° para la contigua. Si cada medida debe ser exacta, ¿se puede fabricar el cruce tal como está? | Las aberturas contiguas de dos rectas que se cruzan suman 180°. Aquí suman 181°, así que al menos una medida tiene que cambiar.
F Al cortarse dos rectas distintas aparecen cuatro ángulos. La suma de los dos obtusos es 244°. Determina los cuatro. | Los obtusos, opuestos por el vértice, tienen igual medida: 122° cada uno. Sus adyacentes miden 180−122=58° cada uno.
`);
tema('machines--pulleys',`
F Tres tramos verticales de una misma cuerda ideal sostienen una carga de 900 N en reposo. ¿Cuánto vale la tensión de cada tramo? | La cuerda tiene tensión uniforme T. El equilibrio vertical exige 3T=900 N, por lo que T=300 N.
F Con cuatro tramos sustentadores y longitud de cuerda constante, ¿cuánta cuerda hay que recoger para elevar la carga 0,35 m? | Los cuatro tramos se acortan 0,35 m cada uno, de modo que se recogen 4·0,35=1,40 m.
F Un polipasto eleva 600 N en 0,5 m. Se tira con 200 N a lo largo de 2 m. Halla la eficiencia. | El trabajo útil es 600·0,5=300 J y el de entrada 200·2=400 J. Su cociente da 0,75, un 75 %.
F Una polea móvil ideal mantiene una carga a velocidad constante. Dos ramales simétricos forman 30° con la vertical. Expresa la carga P en función de la tensión T. | Las componentes horizontales se anulan. Cada componente vertical vale T cos 30°, de modo que P=2T cos 30°=√3 T. Contar ramales sin considerar su inclinación daría otro valor.
`);
tema('numbers--modular',`
V En una rueda de 12 casillas numeradas de 0 a 11, una ficha parte de 5 y avanza 4 casillas por turno. ¿Llegará alguna vez a la 2? | Las posiciones sucesivas son 5, 9, 1 y vuelve a 5. Todas dejan resto 1 al dividir por 4, mientras 2 deja resto 2. La casilla 2 queda fuera.
V Una guardia se repite cada seis días y la primera cae en lunes. ¿Qué día de la semana cae la quinta guardia? | Entre la primera y la quinta pasan cuatro intervalos, 24 días. Al quitar tres semanas quedan tres días. Desde lunes se llega a jueves.
`);
tema('coding--counting',`
V Una máquina registra 4, 7, 7, 0 y 10 piezas en cinco turnos. Un contador sube una unidad por cada turno con al menos 7 piezas. ¿Qué valor final muestra si empieza en cero? | Cumplen el umbral el segundo, el tercero y el quinto turno. Son tres incrementos de una unidad: el resultado es 3.
V Una biblioteca anota la lista de préstamos Ana, Luis, Ana, Luz. Necesita tanto el número de préstamos como el de personas distintas. ¿Qué dos cifras entregará? | La lista tiene cuatro entradas. Al conservar una entrada por nombre quedan Ana, Luis y Luz, tres personas.
V Un marcador inicia una vuelta en cero y suma una vuelta cada vez que el corredor vuelve a cruzar la salida, después de completar el circuito. El registro incluye el cruce inicial y seis cruces posteriores. ¿Qué fallo hay en contar las siete marcas como vueltas? | La marca inicial ocurre antes de recorrer ninguna vuelta. Solo los otros seis cruces cierran circuitos: se han completado seis vueltas.
V Se leen los niveles 1, 4, 4, 2 y 5 de un depósito. Por cada subida estricta respecto a la lectura anterior se enciende una luz. ¿Cuántas veces se enciende? | Hay cuatro comparaciones: 1 a 4 sube, 4 a 4 se mantiene, 4 a 2 baja y 2 a 5 sube. La luz se enciende dos veces.
`);
tema('constructions--squares',`
V Una artesana quiere construir un cuadrado partiendo del segmento AB de 6 cm como lado. ¿Dónde sitúa los otros dos vértices usando perpendiculares y un compás? | Levanta una perpendicular en A y otra en B. Sobre ambas, en el mismo semiplano, marca a distancia AB los puntos D y C. Al unirlos se obtiene un rectángulo de lados iguales.
V En un boceto de una ventana cuadrada solo quedan los extremos de una diagonal. ¿Cómo puede una restauradora recuperar el centro? | Construye la mediatriz de la diagonal con arcos de igual radio desde los extremos. El cruce de la mediatriz con la diagonal es su punto medio y también el centro del cuadrado.
V Un patio cuadrado tiene diagonal de 10 m. Un plano dibuja los vértices que faltan a 10 m del centro sobre la perpendicular a esa diagonal. ¿Qué distancia debe marcar realmente? | Las diagonales del cuadrado tienen igual longitud y se bisecan. Cada vértice está a la mitad de una diagonal del centro, es decir, a 5 m.
V Una diseñadora quiere una baldosa cuadrada de área doble que otra de lado s. Le proponen copiar la diagonal de la primera como lado de la nueva. ¿Cumple el encargo? | La diagonal mide s√2 por Pitágoras. Con esa longitud como lado, el área nueva será (s√2)²=2s². La construcción cumple el encargo.
`);
tema('trig--heights',`
F En terreno horizontal, tan α=(H−h)/d con d>0. Despeja d e identifica cuándo los datos α=0 y H=h dejan indeterminada la distancia horizontal. | Para tan α distinta de cero, d=(H−h)/tan α. Si α=0 y H=h, la relación se reduce a 0=0/d, cierta para cualquier d positiva.
`);
tema('navigation--gps',`
F En el plano, un receptor dista 5 unidades de (0,0) y también de (6,0). Obtén todas las posiciones compatibles. | Las ecuaciones son x²+y²=25 y (x−6)²+y²=25. Al restar se obtiene x=3. Entonces y²=16 y las dos posiciones son (3,4) y (3,−4).
`);
tema('voting--irv',`
V Un club admite papeletas con una sola preferencia. En la primera ronda A obtiene 6, B 5 y C 3. Tras eliminar C, dos papeletas suyas pasan a B y la tercera queda agotada. ¿Quién gana entre los votos activos? | Quedan 13 papeletas activas: A tiene 6 y B tiene 7. Siete supera la mitad de trece y gana B.
F En voto alternativo con 25 papeletas activas, ¿cuántas primeras preferencias necesita como mínimo una candidatura para obtener mayoría absoluta? | La mitad es 12,5. El entero menor que la supera es 13.
F Los recuentos iniciales son A=9, B=8 y C=5. De las cinco papeletas de C, x pasan a B y las demás a A. ¿Para qué valores enteros de x gana B sin empate? | La ronda final da B=8+x y A=14−x. Para ganar, 8+x>14−x, luego x>3. Con 0≤x≤5, sirven 4 o 5.
F Una elección tiene 40 papeletas iniciales y en una ronda quedan 34 activas. La regla exige más de la mitad de las activas. ¿Es suficiente obtener 18 en esa ronda? | La mitad de 34 es 17. Dieciocho supera ese umbral aun cuando sea menos que la mitad de las 40 iniciales.
F Hay 6 papeletas A>B>C, 5 B>C>A y 4 C>B>A. Obtén el orden de eliminación y el ganador del voto alternativo. | Los primeros recuentos son 6, 5 y 4. Sale C y sus cuatro papeletas pasan a B. B queda con 9 de 15 y gana frente a A.
F En la primera ronda A=7, B=4 y C=4. Las segundas preferencias de B son A, y las de C son B. ¿Determinan los datos un ganador sin regla de desempate para la eliminación? | Si sale B, A llega a 11 y gana. Si sale C, B llega a 8 frente a 7 de A y gana B. Hace falta la regla para resolver el empate inferior.
`);
tema('resonance--coupled',`
V Dos péndulos idénticos unidos por un resorte se sueltan desde desplazamientos idénticos y con velocidad cero. En el modelo lineal simétrico, ¿qué observarías en la longitud del resorte horizontal si ambas masas siguen desplazándose igual? | La separación entre extremos no cambia cuando ambos recorren la misma distancia en el mismo sentido. Es el modo en fase y el acoplamiento no se estira por el movimiento relativo.
F Dos modos tienen frecuencias 10 Hz y 11 Hz. En una superposición de igual amplitud, ¿cada cuánto se repiten los máximos de la envolvente en magnitud? | La diferencia de frecuencias es 1 Hz. La magnitud de la envolvente alcanza máximos cada 1/1=1 s.
F Los modos de un sistema simétrico son (1,1) y (1,−1). Si parte de (0,a), expresa las amplitudes de ambos modos. | Deben cumplirse A+B=0 y A−B=a. Sumando sale A=a/2 y después B=−a/2.
F Para dos masas iguales m con muelles exteriores k y acoplamiento kᶜ, ω₁²=k/m y ω₂²=(k+2kᶜ)/m. A partir de ω₂²−ω₁²=12 s⁻² y m=0,5 kg, halla kᶜ. | La resta elimina k y da 2kᶜ/m=12. Despejando kᶜ=12·0,5/2=3 N/m.
`);
tema('binary--error-correction',`
V Una pantalla recibe 101 con el acuerdo de que solo se enviaron 000 o 111 y que cambió como máximo un bit. ¿Qué mensaje era? ¿Por qué importa el límite de errores? | 101 está a un cambio de 111 y a dos de 000. Con el límite dado solo cabe 111. Si pudieran cambiar dos bits, 000 también sería compatible.
`);
tema('automata--life',`
V En el juego de la vida de Conway, una célula viva queda sola en un tablero vacío. ¿Qué se verá tras un paso simultáneo? | La célula tiene cero vecinas vivas y muere por aislamiento. Las casillas muertas tienen como máximo una vecina viva y ninguna nace. El tablero queda vacío.
V En una cuadrícula infinita vacía se pinta un bloque de dos por dos células vivas. Con la regla de Conway, ¿cambiará la figura en el siguiente paso? | Cada célula del bloque tiene tres vecinas vivas y sobrevive. Ninguna exterior toca exactamente tres del bloque. Se conserva el cuadrado.
V Dos alumnos actualizan el mismo tablero de Conway. Uno cambia cada casilla inmediatamente y usa su nuevo estado al estudiar la siguiente. ¿Por qué puede obtener otra generación? | La regla cuenta las ocho vecinas en la generación inicial. Al escribir y leer sobre el mismo tablero mezcla dos instantes. Se puede guardar el tablero siguiente por separado y sustituirlo al terminar.
F Define z=1 para célula viva y z=0 para muerta. En función del número n de vecinas vivas, especifica cuándo la regla de Conway produce z′=1. | Si n=3, hay vida siguiente para ambos valores de z. Si n=2, solo sobrevive la que ya estaba viva. Por tanto z′=1 cuando n=3 o cuando n=2 y z=1.
`);
tema('electricity--series',`
V Una guirnalda ideal tiene tres bombillas en serie y un solo camino conductor. Una se abre internamente. ¿Qué corriente pasa ahora por las otras dos? | Al quedar el camino abierto no hay un circuito cerrado. La corriente estacionaria pasa a cero en todas las bombillas.
V Un montaje de laboratorio con una fuente de 9 V tiene resistencias de 1 y 2 kΩ en serie. Un alumno mide 6 V en la de 1 kΩ. ¿Es compatible con el circuito ideal descrito? | La corriente común es 9 V/3 kΩ=3 mA. En 1 kΩ se esperan 3 V y en 2 kΩ se esperan 6 V. La lectura no corresponde a la resistencia indicada.
V Dos sensores resistivos de igual valor están en serie con una fuente ideal fija. Uno duplica su resistencia mientras el otro queda igual. ¿Qué fracción de la tensión de la fuente recibe ahora el sensor que cambió? | Las resistencias son 2R y R. Como la corriente es común, las caídas guardan razón 2 a 1. El sensor cambiado recibe dos tercios de la tensión.
F En una rama en serie, V₁/V₂=5/2 e I=0,1 A. Si V₁+V₂=14 V, determina R₁ y R₂. | Siete partes suman 14 V, así que las caídas son 10 V y 4 V. Al dividir cada caída por 0,1 A salen 100 Ω y 40 Ω.
`);
tema('statistics--spread',`
V Dos termómetros registran 10, 10, 10 °C y 8, 10, 12 °C en tres ocasiones. Sus medias coinciden. ¿Qué medida sencilla de dispersión distingue lo que muestran? | El recorrido es máximo menos mínimo. El primer sensor tiene recorrido cero y el segundo 12−8=4 °C. La media común de 10 °C oculta esa diferencia.
`);
tema('vectors--matrices',`
V Un editor gráfico transforma cada punto (x,y) en (2x,y). ¿Cuáles serán las dimensiones de un rectángulo de 3 por 4 unidades con lados paralelos a los ejes y ancho horizontal 3? | Las distancias horizontales se duplican y las verticales se conservan. El nuevo ancho es 6 y la altura sigue siendo 4.
V Una dibujante refleja un diseño respecto del eje x. Si una flecha representaba un desplazamiento (−2,5), ¿qué desplazamiento representará su reflejo? | La reflexión conserva la componente horizontal y cambia el signo de la vertical. El nuevo desplazamiento es (−2,−5).
V En un juego, pulsar la primera tecla mueve (1,2) y pulsar la segunda mueve (−1,1). Desde el origen se pulsa la primera dos veces y la segunda tres. ¿Dónde termina el personaje? | La posición es 2(1,2)+3(−1,1)=(2,4)+(−3,3)=(−1,7). Los desplazamientos de cada tecla pueden ser columnas de una matriz.
V Un programa borra la altura de cada punto y guarda (x,0). ¿Puede un segundo programa recuperar siempre el punto original sin información adicional? | (2,1) y (2,9) producen el mismo registro (2,0). Al coincidir dos entradas distintas en una salida no existe una inversa que recupere ambas.
`);
tema('graphics--projection',`
F En una cámara ideal u=fx/z, v=fy/z, con f=2 y z>0. ¿Qué proyectan (3,−1,2) y (6,−2,4)? ¿Se puede deducir z solo de esa imagen? | El primero da (3,−1) y el segundo también. Están sobre el mismo rayo desde la cámara, así que una imagen de ese único punto es compatible con varias profundidades.
`);
tema('series--geometric',`
F La suma infinita de una serie geométrica convergente es 12 y el primer término es 9. Encuentra la razón y verifica la condición de convergencia. | Si la razón es r, 9/(1−r)=12. Por tanto 1−r=3/4 y r=1/4. Su valor absoluto es menor que uno.
`);
tema('thermo--temperature',`
V Una estación registra 2 °C al amanecer y 12 °C al mediodía. Un informe dice que la temperatura absoluta se multiplicó por seis. ¿Qué comparación corresponde a los datos? | Convertimos a kelvin: 275,15 K y 285,15 K. El cociente es aproximadamente 1,036. El aumento de 10 °C equivale a 10 K, pero el cociente 12/2 usa el cero de la escala Celsius.
V En un laboratorio se fija un punto de referencia a 293,15 K. Una alarma se dispara si se superan 5 °C por encima del punto. ¿Saltará a 297,15 K? | La diferencia es 297,15−293,15=4 K. Para diferencias, un kelvin equivale a un grado Celsius. Cuatro no supera cinco y la alarma no salta.
F Convierte −12,5 °C a kelvin y 250 K a Celsius usando el desplazamiento exacto de 273,15. | Para convertir a kelvin se suma: −12,5+273,15=260,65 K. Para volver a Celsius se resta: 250−273,15=−23,15 °C.
F Si T₁=280 K y T₂=1,05T₁, encuentra la diferencia en grados Celsius. | T₂=294 K. La diferencia es de 14 K y una variación de un kelvin tiene igual magnitud que una variación de un grado Celsius: son 14 °C.
`);
tema('reactions--catalysts',`
V Dos recipientes parten de la misma mezcla a la misma temperatura. En uno se añade un catalizador. Si ambos llegan al equilibrio y el catalizador no participa en el balance neto, ¿en cuál esperas una proporción distinta de productos? | En esas condiciones la constante de equilibrio es la misma. El recipiente catalizado puede llegar antes, pero la proporción final de equilibrio coincide si los balances de materia también coinciden.
V Una escultura representa el avance de una reacción mediante un valle, una cima y otro valle. Para mostrar una ruta catalizada se baja solo la cima. ¿Qué dos rasgos del dibujo explican el efecto? | Desde el valle inicial el ascenso hasta la cima es menor, así que la barrera baja. La diferencia entre los valles se conserva y con ella el cambio energético global.
V Un cartel afirma que un catalizador «crea energía para la reacción». ¿Qué explicación darías a quien ya conoce una montaña con dos caminos hasta el mismo destino? | Una segunda ruta puede tener un puerto más bajo. Eso reduce la barrera para llegar al destino sin cambiar las alturas de salida y llegada. El catalizador ofrece una ruta alternativa y se regenera en el ciclo.
F En dos perfiles para los mismos estados inicial y final, el máximo baja de 88 a 56 kJ/mol. ¿Cuánto cambia la energía de activación si el estado inicial vale 18 kJ/mol en ambos? | Las barreras son 88−18=70 y 56−18=38 kJ/mol. La disminución es 32 kJ/mol.
`);
tema('imf--dispersion',`
V Una colección de gases nobles incluye helio y xenón. ¿En cuál esperas una nube electrónica más fácil de deformar, y por qué influye eso en las atracciones entre átomos neutros? | El xenón tiene más electrones y una nube más extensa. Las fluctuaciones de carga y los dipolos inducidos pueden generar una atracción de dispersión más intensa.
V Una estudiante descarta que dos moléculas apolares se atraigan porque su dipolo permanente vale cero. ¿Qué puede ocurrir aun en una muestra sin campo eléctrico externo? | La distribución electrónica fluctúa. Un dipolo instantáneo puede inducir otro en una vecina y producir atracción de dispersión incluso entre moléculas apolares.
V En una exposición se comparan dos isómeros apolares de masa similar, uno alargado y otro compacto. ¿Qué rasgo de la forma puede favorecer una atracción intermolecular más intensa al acercarse? | Una forma alargada puede ofrecer mayor zona de contacto próximo entre moléculas. En condiciones comparables esto puede reforzar la contribución de dispersión. La forma por sí sola no fija toda propiedad macroscópica.
F Para el potencial de dispersión ideal U(r)=−C₆/r⁶ con C₆>0, calcula U(2r)/U(r). | La constante y el signo se cancelan. El cociente es r⁶/(2r)⁶=1/64.
F Dos pares a igual distancia tienen C₆,A=2C₆,B en U=−C₆/r⁶. Compara los signos y los módulos de las dos energías. | Ambas energías son negativas. La del par A tiene el doble de módulo y es más negativa a esa distancia.
F En U(r)=−C₆/r⁶, determina las unidades de C₆ si U se expresa en julios y r en metros. | Se despeja C₆=−Ur⁶. El signo no afecta a la dimensión: las unidades son J·m⁶.
`);
tema('electrochem--electrolysis',`
V Un simulador de electrólisis marca 2 A durante 30 s y luego 1 A durante 40 s. ¿Qué carga total registra? | El primer tramo aporta 60 C y el segundo 40 C. La carga total es 100 C.
V Dos equipos comparan un ion monovalente y uno divalente. Con el mismo número de electrones y rendimiento ideal, ¿cuál produce más átomos neutros por reducción? | El monovalente consume un electrón por átomo y el divalente dos. El mismo número de electrones permite formar el doble de átomos del monovalente.
V Un informe sobre una celda electrolítica dice que en el cátodo «se pierden electrones» por ser el terminal negativo. ¿Qué sucede a los iones positivos que allí se reducen? | Los iones reciben electrones en el cátodo y disminuyen su número de oxidación. La oxidación, en la que se ceden electrones, ocurre en el ánodo.
F Si la carga total es 1930 C y F=96500 C/mol, calcula la cantidad de electrones transferida. | n=Q/F=1930/96500=0,020 mol de electrones. La unidad de carga se cancela al dividir.
`);
tema('graphs--handshake',`
F En un grafo finito no dirigido con grados 3, 3, 2, 2 y d, y siete aristas, determina d. | La suma de grados es dos veces el número de aristas: 14. Los cuatro conocidos suman 10, de modo que d=4.
`);
tema('tilings--semiregular',`
V Una ceramista quiere colocar alrededor de un punto dos triángulos equiláteros y dos cuadrados, sin hueco y sin solapar. ¿Qué ángulo queda libre? | Cada triángulo aporta 60° y cada cuadrado 90°. La suma es 120+180=300°, por lo que faltan 60°.
V Para un mosaico se eligen un cuadrado y dos octógonos regulares en cada vértice. ¿Pasan la prueba local de sumar una vuelta completa? | Un cuadrado aporta 90° y un octógono regular 135°. La suma 90+135+135 es 360°, así que encajan angularmente en ese vértice.
V Una artista cuenta seis triángulos equiláteros en cada vértice de su mosaico. Su compañero lo describe como una teselación con varios tipos de polígonos regulares. ¿Qué evidencia falta para esa descripción? | Los seis ángulos de 60° completan una vuelta usando solo triángulos. El patrón descrito es compatible con la teselación regular triangular. Para afirmar que hay varios tipos habría que identificar otro polígono en el patrón.
`);
tema('numerics--montecarlo',`
V Para estimar el área de un lago dentro de un rectángulo de 12 km², una clase muestrea 800 puntos uniformes y encuentra 250 dentro del agua. ¿Qué área estima y por qué podría cambiar al repetir? | La fracción observada es 250/800=0,3125. Por 12 km² da 3,75 km². Otros puntos aleatorios pueden cambiar el recuento aun con el mismo lago.
`);
tema('neural--convolution',`
V Un filtro de audio toma la media de cada par consecutivo de muestras. Para las muestras 2, 6, 4, 8, ¿qué tres valores devuelve con paso uno y sin rellenar bordes? | Las ventanas son (2,6), (6,4) y (4,8). Sus medias son 4, 5 y 6.
V Una cámara usa un filtro con pesos −1 y 1, aplicados de izquierda a derecha sin invertirlos. ¿Qué respuesta da en una franja uniforme de brillo 7? ¿Y al pasar de 3 a 9? | En la franja uniforme da −7+7=0. En el salto da −3+9=6, de modo que el filtro señala el aumento de brillo.
V Una red procesa una fila de 11 píxeles con un filtro de ancho 3, sin relleno y con paso 2. ¿Cuántas posiciones completas puede visitar? | Numerando desde 1, las ventanas empiezan en 1, 3, 5, 7 y 9. La última termina en 11. Hay cinco posiciones completas.
F Para la correlación cruzada válida de x=(1,3,2) con k=(2,−1), paso 1, calcula las dos salidas sin sesgo. | La primera es 2·1−3=−1 y la segunda 2·3−2=4. Se conserva el orden de pesos porque se pide correlación cruzada.
`);
tema('sampling--aliasing',`
F Al muestrear una señal periódica a 40 Hz, identifica la frecuencia entre 0 y 20 Hz que da las mismas muestras de coseno que una señal de 27 Hz de amplitud unitaria y fase cero. | 40−27=13 Hz. Para t=n/40 los argumentos difieren por la simetría cos(2πn−θ)=cos θ. Por eso las dos secuencias de muestras coinciden.
`);
tema('semiconductors--diodes',`
V Un indicador LED se conecta en serie con una resistencia y una pila. Se invierte solo el LED. En el modelo ideal, sin ruptura, ¿seguirá circulando la misma corriente que cuando estaba en directa? | En inversa el diodo ideal abre la rama, así que la corriente se anula. En directa permitía conducir por esa rama.
V En una gráfica corriente-tensión de laboratorio, la corriente de un diodo crece rápidamente al elevar un poco la tensión directa. ¿Por qué una única resistencia constante describe mal toda esa curva? | Una resistencia constante tendría la relación lineal I=V/R, con pendiente fija. En la gráfica del diodo la pendiente cambia con el punto de operación.
V Un detector rectifica una señal alterna con un diodo ideal en serie y una resistencia. Cuando la polaridad del generador invierte el diodo, ¿qué tensión cae en la resistencia durante ese semiperiodo? | Al bloquear el diodo la corriente ideal es cero. Por V=IR también es cero la caída en la resistencia durante ese semiperiodo.
F Para un modelo por tramos I=0 si V≤0,6 V e I=(V−0,6 V)/(20 Ω) si V>0,6 V, halla I a 0,5 y 0,8 V. | En el primer caso se usa la rama bloqueada y se obtiene 0 A. En el segundo, I=(0,8−0,6)/20=0,010 A.
`);
tema('groups--symmetries',`
V Una baldosa cuadrada tiene un único vértice marcado con un punto. ¿Cuántos giros alrededor del centro, contando el de cero grados, dejan la baldosa marcada exactamente igual en una vuelta? | Solo el giro de 0° devuelve el vértice marcado a su posición durante una vuelta si se identifican 360° y 0°. Los otros giros propios del cuadrado trasladan el punto a otro vértice.
V Un rótulo es un triángulo equilátero sin marcas. ¿Cuáles son los giros alrededor de su centro que lo hacen coincidir consigo mismo, contando cada posición una sola vez? | Los giros de 0°, 120° y 240° permutan los vértices y conservan la figura. Cualquier otro ángulo no lleva un vértice hasta otro vértice.
V Un mosaico infinito se repite al desplazarlo 3 cm al este. ¿Qué desplazamiento deshace esa simetría y por qué pertenece también al conjunto de simetrías? | El desplazamiento inverso es de 3 cm al oeste. Como el patrón se repite sin bordes, trasladarlo un periodo en sentido contrario también lo deja igual.
V Un diseñador dice que al añadir una franja de color a un cuadrado se ganarán simetrías que el cuadrado sin colorear no tenía. ¿Puede ser cierto si la simetría debe conservar forma y colores? | Toda simetría del diseño debe conservar el contorno cuadrado. La condición adicional del color solo puede conservar o descartar movimientos del conjunto anterior.
V Una caja rectangular vista desde arriba mide 5 por 8 cm y carece de marcas. ¿La rotación de un cuarto de vuelta y la de media vuelta dejan su huella sobre la mesa ocupando el mismo conjunto de puntos? | Al girar 90° se intercambian ancho y largo, así que cambia la huella. Al girar 180° alrededor del centro cada vértice ocupa el lugar del opuesto y la huella coincide.
V Dos espejos representan reflexiones consecutivas en rectas paralelas separadas 2 cm. ¿Qué distancia mueve en total un punto en la transformación compuesta? | La composición es una traslación perpendicular a los espejos de longitud doble de la separación, 4 cm. Por ejemplo, sobre un eje normal con espejos en 0 y 2, x pasa a −x y después a 4+x.
V En una ficha circular se dibuja una flecha desde el centro al borde. ¿Qué recta de reflexión conserva la ficha con esa única flecha? | El reflejo debe fijar tanto el centro como la punta. La recta que pasa por ambos puntos lo hace, mientras cualquier otro eje movería la punta.
V Un logotipo tiene simetría respecto de una recta horizontal y otra vertical que se cortan en su centro. ¿Qué giro debe ser también una simetría? | Respecto del centro, los reflejos llevan (x,y) primero a (x,−y) y luego a (−x,−y). Juntos forman un giro de 180° y la composición conserva el logotipo.
F Para r giro antihorario de 90°, simplifica r¹⁹ y determina su inverso. | Cuatro giros dan la identidad. El exponente 19 deja resto 3 módulo 4, por lo que r¹⁹=r³. El inverso es r, ya que r³r=r⁴.
F Enumera las simetrías que conservan las dos puntas de un segmento horizontal como conjunto, entre movimientos rígidos del plano. | Pueden fijar las dos puntas o intercambiarlas. Resultan identidad, reflexión en la recta del segmento, reflexión en su mediatriz y giro de 180° alrededor del punto medio.
F Una permutación cíclica lleva 1→2, 2→3 y 3→1. Indica el efecto de aplicarla dos veces y halla su orden. | Dos aplicaciones dan 1→3, 2→1 y 3→2. La tercera aplicación devuelve cada elemento a su origen. El orden es 3.
F ¿Pueden las reflexiones de un triángulo equilátero, tomadas sin ningún giro, formar por sí solas un grupo con la composición? | Componer una reflexión consigo misma produce la identidad, que no es reflexión. Falta el cierre y, además, el conjunto no contiene el elemento identidad.
`);
tema('relativity--speed-limit',`
V Una nave viaja a 0,8c respecto a una estación y emite luz hacia delante. Un pasajero afirma que la estación medirá 1,8c por sumar velocidades. ¿Qué medirá una estación inercial en el vacío? | Para la luz en vacío ambos observadores inerciales miden c. En la composición relativista el cociente es (c+0,8c)/(1+0,8)=c.
`);
tema('periodic--bonds',`
V Una muestra de sal sólida no conduce bien, pero al fundirse puede conducir. ¿Cómo conectas ambas observaciones con el modelo de enlace iónico? | Los iones ya existen en el cristal, pero están ligados a posiciones de la red. En el líquido pueden desplazarse y transportar carga.
F Para los iones X³⁺ e Y²⁻, encuentra la menor proporción entera X:Y que da carga neta cero. | Dos X aportan +6 y tres Y aportan −6. La proporción mínima es 2:3.
F Si χ(A)=0,9, χ(B)=2,4 y χ(C)=3,1, ¿qué enlace entre AB, BC y AC tiene la mayor diferencia de electronegatividad? | Las diferencias absolutas son 1,5, 0,7 y 2,2. AC presenta la mayor, un indicador cualitativo de mayor polaridad del enlace.
F Compara la carga parcial asignada al átomo de flúor al representar el dipolo de HF con la carga formal del ion F⁻. | En HF el flúor atrae densidad electrónica y se representa por δ−, sin asignar una carga entera de −1. En F⁻ la carga neta del ion es −1 en unidades de carga elemental.
F Un modelo describe redes I y II. I tiene núcleos metálicos y electrones deslocalizados. II tiene iones positivos y negativos en posiciones alternas. Clasifica los enlaces dominantes. | En I la deslocalización electrónica corresponde al enlace metálico. En II domina la atracción electrostática entre iones de cargas opuestas, propia del enlace iónico.
`);
