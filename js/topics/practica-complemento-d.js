// Cada línea reúne una tarea y su solución. La marca + abre los ejercicios formales.
export const complementoD = {};
let curso, grupo;
function agregar(texto) {
  for (const linea of texto.trim().split('\n')) {
    if (linea.startsWith('@')) {
      curso = {verbales:[], formales:[]};
      complementoD[linea.slice(1)] = curso;
      grupo = curso.verbales;
    } else if (linea === '+') {
      grupo = curso.formales;
    } else {
      const [pregunta,solucion] = linea.split(' | ');
      grupo.push({pregunta,solucion});
    }
  }
}

agregar(`
@spectroscopy--beer
Un colorímetro da A=0,30 para un patrón de 4 mmol/L. Con el mismo blanco y cubeta, ¿qué concentración corresponde a A=0,45 en el tramo lineal? | La absorbancia aumenta por un factor 0,45/0,30=1,5. La concentración es 6 mmol/L.
Una cubeta de 1 cm da una absorbancia de 0,24. Se trasvasa la misma disolución a una cubeta de 1,5 cm. ¿Qué lectura predices? | A es proporcional a la longitud recorrida en la muestra. La predicción es 0,24·1,5=0,36.
Un líquido deja pasar el 25 % de la intensidad del haz. ¿Qué absorbancia anotará el técnico? | La transmitancia es 0,25 y A=−log₁₀(0,25)≈0,602.
Para medir un zumo se diluye un volumen hasta cinco volúmenes totales. La disolución diluida contiene 0,8 mmol/L de colorante. ¿Cuál era su concentración en el zumo? | Se conserva la cantidad de colorante. La concentración inicial era 5·0,8=4 mmol/L.
La recta de calibración de un sensor es A=0,08c+0,04, con c en mg/L. Una muestra da 0,60. ¿Qué error en concentración produciría ignorar el intercepto? | La concentración corregida es (0,60−0,04)/0,08=7 mg/L. Ignorar el intercepto daría 7,5 mg/L, una sobreestimación de 0,5 mg/L.
+
Determina A para ε=250 L/(mol·cm), b=2 cm y c=0,001 mol/L. | A=εbc=250·2·0,001=0,50. La absorbancia es adimensional.
Despeja ε en A=εbc y evalúa para A=0,72, b=1,5 cm y c=0,004 mol/L. | ε=A/(bc)=0,72/0,006=120 L/(mol·cm).
Convierte A=2 en porcentaje de transmitancia. | T=10⁻²=0,01. El porcentaje es 1 %.
Si b pasa a 3b y c a c/2, calcula A nueva dividida por A original para ε constante. | La razón es (3b)(c/2)/(bc)=3/2.
Dos absorbentes independientes contribuyen con ε₁c₁=0,3 cm⁻¹ y ε₂c₂=0,2 cm⁻¹. Calcula la absorbancia total en una celda de 2 cm. | Suma las contribuciones antes de multiplicar por el recorrido. A=2(0,3+0,2)=1.
@spectroscopy--mass
En un espectro aparece un ion molecular de carga +1 con m/z 72. ¿Qué masa nominal tiene el ion? | Con una sola carga elemental, el valor de m/z coincide numéricamente con la masa nominal en unidades de masa atómica. Vale 72 u.
Un ion precursor de carga +1 a m/z 88 produce un fragmento también de carga +1 a 70. ¿Qué masa nominal se perdió? | Ambas cargas valen uno, así que la pérdida neutra es 88−70=18 u.
Una señal muestra picos isotópicos consecutivos separados por 0,5 unidades de m/z. Si sus masas difieren en 1 u, ¿qué carga tienen los iones en valor absoluto? | La separación es 1/|z|. De 0,5=1/|z| resulta |z|=2.
+
Halla m/z de un ion de masa 150 u y carga +3. | Divide por el número de cargas. El valor de m/z es 50.
Calcula la masa nominal de C₄H₈O₂ usando C=12, H=1 y O=16. | M=4·12+8+2·16=88 u.
Una mezcla de dos isótopos tiene masas 20 y 22 u con abundancias 75 % y 25 %. Halla la masa media. | La media ponderada es 0,75·20+0,25·22=20,5 u.
@spectroscopy--nmr-env
Se registra RMN de protón de etano a temperatura ambiente. ¿Cuántas señales esperas de sus seis hidrógenos? | Ambos metilos son equivalentes por simetría y sus H se promedian por rotación. Se espera un solo entorno.
Una muestra de propano puro contiene dos metilos terminales y un grupo metileno. ¿Qué áreas relativas predices para las señales de los metilos y del metileno? | Los metilos equivalentes aportan 6 H y el metileno 2 H. Las áreas son 6:2, o 3:1.
Un espectro de dimetiléter muestra una sola señal. ¿Es compatible con que haya dos átomos de carbono en la molécula? | Sí. CH₃–O–CH₃ tiene dos metilos equivalentes, que dan una señal con integración de seis H.
Un laboratorio compara propanona y propanal en medio aquiral. ¿Cuál tiene menos entornos de hidrógeno y por qué? | La propanona tiene dos metilos equivalentes y un solo entorno. El propanal tiene metilo, metileno y protón aldehídico, tres entornos.
@spectroscopy--nmr-shift
Un espectro contiene tres integrales de 12, 8 y 4 unidades. Hay seis H en la molécula. ¿Cuántos corresponden a cada señal? | Las áreas suman 24. Cada H representa 4 unidades. Corresponden 3, 2 y 1 H.
Un protón aparece a 400 Hz de la referencia en un aparato de 200 MHz. ¿Qué desplazamiento se publicará en ppm? | δ=400/200=2 ppm.
Dos instrumentos de 300 y 600 MHz observan la misma muestra. Una señal está a 3 ppm. ¿Qué separación respecto a la referencia tendrán en Hz? | Multiplica los ppm por la frecuencia nominal en MHz. Resultan 900 y 1800 Hz.
Dos metilos se distinguen en RMN. Uno está unido directamente a oxígeno y el otro a un carbono saturado, en entornos por lo demás comparables. ¿Cuál suele aparecer a más ppm? | El oxígeno retira densidad electrónica y desapantalla los H del metilo vecino. Su señal suele quedar a mayor desplazamiento.
Una persona asigna dos señales a 2 H y 3 H porque sus máximos miden 2 y 3 cm. ¿Qué dato del registro necesita revisar? | Se deben comparar las áreas integradas de las señales completas. Anchuras o multiplicidades diferentes cambian la altura sin cambiar el número de H.
@spectroscopy--nmr-split
Un CH₃ tiene como únicos vecinos acoplados dos protones equivalentes. En primer orden, ¿qué dibujo verá el estudiante? | La regla n+1 da tres líneas. Sus intensidades ideales siguen 1:2:1.
Un metileno del grupo etilo solo se acopla a los tres protones equivalentes del metilo vecino. ¿Cuántas líneas se observan y con qué proporción? | Aparece un cuarteto, con cuatro líneas en proporción 1:3:3:1.
Una muestra contiene una señal que integra 1 H y forma un septeto. ¿Cuántos vecinos equivalentes sugiere el patrón de primer orden? | Siete líneas implican n+1=7 y por tanto seis vecinos equivalentes. Dos metilos equivalentes junto a un CH son compatibles.
Una técnica observa un doblete que integra 6 H y un septeto que integra 1 H con idéntico J. ¿Qué fragmento alquílico sugiere el par? | Un grupo isopropilo, (CH₃)₂CH–. El CH divide a los metilos en doblete y sus seis H dividen al CH en septeto.
Tres líneas de un triplete se encuentran a 120, 127 y 134 Hz. ¿Qué constante de acoplamiento se anota? | J es la distancia entre líneas contiguas. Ambos intervalos miden 7 Hz.
Un metilo unido a un carbonilo no tiene hidrógenos en el carbono vecino. Si no se resuelven acoplamientos de largo alcance, ¿qué multiplicidad tendrá? | Con n=0 vecinos que lo dividan aparece un singlete.
Un protón se acopla a dos vecinos no equivalentes con constantes distintas y bien resueltas. ¿Por qué podría verse un doblete de dobletes? | Cada vecino de espín 1/2 divide la señal en dos. Al ser distintos los dos J, las líneas interiores no tienen por qué coincidir, dejando cuatro líneas.
@spectroscopy--solve
Una muestra C₃H₆O muestra una banda de C=O y una sola señal de protón que integra seis H. Compara propanal con propanona. | La propanona tiene un carbonilo y dos metilos equivalentes. El propanal daría varios entornos, incluido un H aldehídico. La propanona concuerda con los datos.
Una muestra C₂H₆O muestra una banda O–H y dos grupos de H unidos a carbono en proporción 3:2. ¿Se trata de etanol o dimetiléter? | El etanol contiene CH₃, CH₂ y OH. El éter carece de OH y sus dos metilos son equivalentes.
Una muestra C₄H₁₀ contiene dos señales de ¹H con integrales 9:1. ¿Cuál de los dos isómeros de cadena encaja? | El 2-metilpropano tiene tres metilos equivalentes y un CH central. El butano lineal daría 6:4 para metilos y metilenos.
+
Calcula el índice de insaturación de C₅H₁₀O. | El oxígeno no modifica el recuento. (2·5+2−10)/2=1.
Obtén el índice de insaturación de C₄H₇Cl. | Cuenta el halógeno como un H. (2·4+2−7−1)/2=1.
Determina el número de hidrógenos de un hidrocarburo C₆ con índice de insaturación 2. | De (14−H)/2=2 se obtiene H=10.
Compara el índice de insaturación de C₄H₆ con una estructura que contiene únicamente un doble enlace y ninguna otra insaturación. | El índice es (10−6)/2=2. Un solo doble enlace explica una unidad y falta otra.
Normaliza integrales 15:10:5 para una fórmula que contiene 12 H observables. | La relación mínima es 3:2:1. Multiplica por dos para obtener 6:4:2.
¿Cuántos entornos de ¹H presenta CH₃COOCH₃ si se distinguen desplazamientos químicamente distintos? | Hay dos metilos en posiciones químicas diferentes. Cada señal integra tres H.
¿Es compatible un único entorno de ¹H con CH₃CH₂CH₂CH₃ en medio aquiral? | Los dos extremos forman un entorno de seis H y los metilenos otro de cuatro H. Se esperan dos entornos.
Propón un isómero acíclico de fórmula C₄H₈O con carbonilo y protón aldehídico. | El butanal, CH₃CH₂CH₂CHO, cumple las tres condiciones. El carbono del aldehído lleva un H.
Distingue mediante RMN de protón los dos ésteres CH₃COOCH₃ y HCOOCH₂CH₃ sin usar valores tabulados de desplazamiento. | El primero da dos singletes de tres H. El segundo tiene un H formiato y presenta el triplete y el cuarteto del grupo etilo en el modelo usual de primer orden.
`);

agregar(`
@logic--truth
Para abrir una sala se exige tarjeta y código. Bea tiene tarjeta pero olvidó el código. ¿Se abre la sala con esa regla? | La conjunción exige dos condiciones verdaderas. Al faltar el código, la condición de apertura es falsa.
Una promoción acepta a quien sea estudiante o tenga abono anual, con «o» inclusivo. Ana cumple ambas condiciones. ¿Obtiene la promoción? | Sí. Una disyunción inclusiva es verdadera si al menos una condición se cumple, también cuando se cumplen ambas.
La pantalla anuncia «No están cerradas las dos ventanas». ¿Obliga eso a que ambas estén abiertas, suponiendo solo dos estados posibles? | Basta con que una esté abierta. La negación de una conjunción es la disyunción de las condiciones negadas.
Un archivo pasa un filtro si está firmado y además es PDF o imagen. Es una imagen sin firma. ¿Pasa? | La regla es firma ∧ (PDF ∨ imagen). El paréntesis es verdadero, pero la falta de firma hace falso el conjunto.
+
Evalúa (P∨Q)∧¬Q con P verdadero y Q falso. | P∨Q es verdadero y ¬Q también. El resultado es verdadero.
Simplifica ¬(P∨¬Q) por las leyes de De Morgan. | Resulta ¬P∧¬¬Q, que equivale a ¬P∧Q.
¿Cuántas de las cuatro asignaciones de P y Q hacen verdadera P∧¬Q? | Solo la asignación P verdadera y Q falsa. Por tanto hay una.
@logic--if-then
Una regla dice que todo envío urgente lleva etiqueta roja. Encuentras un envío sin etiqueta roja. ¿Qué puedes concluir si la regla se cumple? | Por contraposición, ese envío no es urgente. La regla no permite deducir que todo envío con etiqueta roja sea urgente.
+
Indica el único caso en que P⇒Q es falso y evalúa entonces Q⇒P. | El caso es P verdadera y Q falsa. En él Q⇒P es verdadero porque su antecedente es falso.
@logic--knights-knaves
En una isla cada persona siempre dice la verdad o siempre miente. Alba dice «Bea y yo mentimos siempre». ¿Qué tipo es cada una? | Si Alba dijera la verdad, afirmaría su propia falsedad. Por tanto miente. Para que la conjunción sea falsa, Bea debe ser veraz.
En la misma clase de isla, Carmen dice de Diego «Somos de distinto tipo» y Diego dice «Carmen dice la verdad». ¿Pueden ser coherentes esos testimonios? | La frase de Diego obliga a que ambos tengan igual tipo. Si ambos mienten, «somos distintos» es falso y «Carmen dice la verdad» también. Es coherente solo con dos mentirosos.
Eva, que siempre dice la verdad o siempre miente, dice «Si yo digo la verdad, Félix también». ¿Puede Eva ser mentirosa? | Si mintiera, el antecedente sería falso y la implicación verdadera, una contradicción. Eva es veraz y Félix también debe serlo.
+
Para variables booleanas A y B, resuelve A↔¬B y B↔¬A simultáneamente. | Las dos restricciones equivalen a que las variables difieran. Hay dos soluciones, (V,F) y (F,V).
Resuelve A↔(A∧B) junto con B↔¬A. | Si A es verdadera, la primera equivalencia exige B verdadera y la segunda la hace falsa. Si A es falsa, B es verdadera y ambas equivalencias se cumplen.
@logic--fallacies
Un alumno dice «Si un número es múltiplo de seis es par. Este número es par, luego es múltiplo de seis». ¿Cómo se refuta el paso? | Es la afirmación del consecuente. El número 8 es par y no es múltiplo de seis.
«Si llueve, cierran la pista. Hoy no llueve, por tanto la pista está abierta». ¿Qué situación es compatible con la regla y refuta la conclusión? | Puede estar cerrada por mantenimiento en un día seco. Negar el antecedente no permite negar el consecuente.
+
Determina si P⇒Q, ¬Q ⊢ ¬P es válido. | Es modus tollens. Con Q falsa, P verdadera haría falsa la primera premisa, luego P debe ser falsa.
Da una valoración que refute P∨Q, P ⊢ ¬Q. | Toma P y Q verdaderas. Las dos premisas son verdaderas y ¬Q es falsa.
¿Es válido P⇒Q, Q⇒R ⊢ P⇒R? | Sí. Si P es verdadera, se siguen Q y R. Si P es falsa, la implicación final es verdadera igualmente.
@logic--contradiction
Una agrupación sostiene que existe un entero positivo menor que todos los demás y mayor que 1. Refútalo por contradicción. | Si n fuera ese entero, n−1 seguiría siendo positivo y sería menor que n. Contradice la minimalidad.
Una caja contiene solo fichas rojas o azules, 11 en total. Demuestra que algún color aparece al menos seis veces. | Si ambos colores aparecieran como máximo cinco veces, habría como máximo diez fichas. Esto contradice el total.
Se afirma que dos enteros consecutivos son ambos pares. ¿Qué contradicción se obtiene al restarlos? | Su diferencia sería par por ser diferencia de pares. Sin embargo, la diferencia de dos consecutivos es 1, que es impar.
Una agenda tiene nueve reuniones repartidas entre cuatro días. Se asegura que en ningún día habrá más de dos. ¿Puede cumplirse? | De ser así, el total no superaría 4·2=8. Como hay nueve, algún día tendrá al menos tres.
Un tablero de ajedrez pierde dos esquinas opuestas. ¿Por qué sería contradictorio afirmar que lo cubren fichas de dominó de dos casillas contiguas? | Las esquinas opuestas tienen igual color. Quedan 30 casillas de ese color y 32 del otro. Cada dominó cubre una de cada color, por lo que un recubrimiento exigiría cantidades iguales.
Un grupo de 11 personas asegura que cada una estrechó exactamente tres manos dentro del grupo, sin contar dos veces a la misma pareja. ¿Qué contradicción aparece? | Habría 33 participaciones en apretones, pero cada apretón aporta dos participaciones y el total debe ser par.
@logic--induction
Una escalera de bloques tiene n filas con 1, 2, …, n bloques. Si hay n(n+1)/2 en las primeras n filas, demuestra la fórmula para la siguiente escalera. | Al añadir n+1 se obtiene n(n+1)/2+(n+1)=(n+1)(n+2)/2. El caso inicial n=1 tiene un bloque.
Se construye una torre con 3 piezas iniciales y en cada fase se agregan 4. Demuestra que en la fase n≥1 usa 4n−1 piezas. | En la fase 1 hay 3=4·1−1. Si en la fase k hay 4k−1, en la siguiente hay 4k−1+4=4(k+1)−1.
@logic--pigeonhole
Una caja contiene calcetines de cuatro colores. ¿Cuántos hay que sacar a ciegas para asegurar tres del mismo color, si hay suficientes de todos? | Ocho pueden ser dos de cada color. El noveno obliga a que algún color aparezca al menos tres veces. El mínimo es nueve.
@matching--stable
Ana está asignada a X y Bea a Y. Ana prefiere Y y Y prefiere a Ana antes que a Bea. ¿Es estable la asignación? | Ana e Y se prefieren mutuamente frente a su pareja actual, luego forman una pareja bloqueante y la asignación es inestable.
Dos residentes están en su hospital favorito. Cada hospital tiene una sola plaza. ¿Puede bloquear la asignación una pareja no emparejada si todas las preferencias son estrictas? | No. Para bloquear haría falta un residente que prefiriese cambiar. Cada uno ya cuenta con su primera opción.
@matching--galeshapley
Clara y Dani proponen al centro X. X prefiere a Dani y Clara tiene a Y como segunda opción. ¿Qué sucede en el algoritmo de aceptación diferida? | X retiene provisionalmente a Dani. Clara recibe un rechazo y propone a Y, la siguiente opción que aún no ha intentado.
Una residencia retiene provisionalmente a Irene y recibe una solicitud de Luz, a quien prefiere. Hay una plaza. ¿Qué personas deben volver a proponer? | La residencia retiene a Luz y rechaza a Irene. Solo Irene debe continuar con su siguiente opción disponible en ese momento.
Dos alumnos proponen a centros distintos que los retienen. Son los únicos alumnos y cada centro tiene una plaza. ¿Cuántas rondas se necesitan? | Basta una ronda. Los dos están retenidos y no queda ningún proponente libre.
En una admisión con cuatro proponentes, un estudiante quiere repetir una propuesta tras un rechazo. Explica por qué el algoritmo omite esa repetición. | La opción que un centro retiene solo mejora en su lista de preferencias. Tras rechazar al estudiante, no llegará a preferirlo a la opción retenida.
+
A y B ordenan X antes que Y. X prefiere A a B e Y prefiere B a A. Ejecuta las propuestas de A y B. | Ambos proponen a X. X retiene A y B pasa a Y. La pareja final es A–X, B–Y tras tres propuestas.
Para n=3 con listas completas, ¿cuántas parejas proponente–receptor distintas podrían como máximo considerarse por simple recuento? | Hay 3·3=9 pares. Es una cota por el tamaño de las listas, no una afirmación de que el algoritmo necesite las nueve propuestas.
Si los tres proponentes tienen primeras elecciones distintas entre tres receptores, determina el número de propuestas. | Cada receptor recibe una sola propuesta y la retiene. Se hacen tres.
Un proponente prefiere X a su pareja final Y. Explica qué tuvo que ocurrir con X antes de que propusiera a Y en listas completas estrictas. | Propuso antes a X y fue rechazado, inmediatamente o más tarde. Al finalizar, X retiene a alguien a quien prefiere a ese proponente.
@matching--kidneys
Tres parejas forman un ciclo de compatibilidad A→B→C→A en un esquema de intercambio. ¿Por qué puede completarse el intercambio sin un donante externo en este modelo? | Cada pareja aporta una donación que recibe la siguiente y obtiene una de la anterior. Todos los vértices tienen una entrada y una salida dentro del ciclo.
+
Enumera los arcos que requiere el ciclo dirigido (1,3,2). | Son 1→3, 3→2 y 2→1. El último cierra el intercambio.
En un grafo con A→B y B→C como únicos arcos, ¿existe ciclo dirigido? | No. C no tiene salida y no hay camino de vuelta hacia A ni hacia B.
Un grafo admite ciclos disjuntos de longitudes 2 y 3. ¿Cuántos vértices cubre su unión? | Al ser disjuntos, sus tamaños se suman. Cubren cinco vértices.
Los únicos ciclos admisibles son (A,B,C) y (B,D). ¿Cuál cubre más vértices si se exige disjunción? | Comparten B y no pueden escogerse juntos. El primero cubre tres vértices frente a dos.
Una cadena de intercambio empieza en un donante altruista D y sigue D→A→B→C. ¿Cuántos arcos y cuántos receptores aparecen? | Hay tres arcos. Los receptores son A, B y C, tres en total.
Si solo se permiten ciclos de longitud dos, ¿basta contar los arcos de un grafo para saber cuántas parejas pueden intercambiar? | No. Se necesitan arcos recíprocos y ciclos disjuntos. A→B y B→A forman un ciclo, mientras que A→B y B→C tienen el mismo número de arcos y ninguno.
@matching--assignment
Para dos tareas, Ana tarda 2 y 7 horas respectivamente y Bea tarda 6 y 3. Reparte una tarea a cada una minimizando la suma de horas. | Asignar la primera a Ana y la segunda a Bea suma 5 h. El reparto inverso suma 13 h.
Dos furgonetas A y B tienen costes de ruta de (4,5) y (5,20) euros hacia dos destinos. ¿Conviene asignar primero la ruta más barata de toda la tabla? | Elegir el 4 obliga a elegir el 20, total 24. Cruzar las asignaciones cuesta 5+5=10 €, que es mejor.
Un teatro asigna tres artistas a tres papeles. Cada artista tiene un papel favorito distinto de los demás y ese papel da puntuación 10, mayor que sus demás puntuaciones. ¿Cuál es la máxima suma posible? | Asignar a cada uno su favorito es factible y alcanza 30. Ninguna asignación puede superar tres puntuaciones de 10.
Un taller añade 12 € de desplazamiento a toda posible tarea de una misma técnica. Cada técnica tiene que realizar exactamente una tarea. ¿Cambia el reparto óptimo? | Todo reparto factible paga ese suplemento exactamente una vez. Todos los costes totales suben 12 € y los repartos óptimos se conservan.
Hay tres mensajeros para dos encargos. Se desea minimizar coste permitiendo exactamente un mensajero libre sin coste. ¿Cómo convertirlo en asignación cuadrada? | Añade un tercer encargo ficticio con coste cero para todos los mensajeros. Quien reciba ese encargo queda libre.
+
Minimiza el coste asignando columnas distintas en las filas (8,2) y (4,7). | La diagonal cuesta 15 y la asignación cruzada cuesta 6. El mínimo es 6.
¿Cuántas asignaciones biyectivas hay entre cuatro personas y cuatro tareas distintas? | Se elige sucesivamente entre 4, 3, 2 y 1 tareas. Hay 4!=24.
Formula la restricción por columna para variables binarias xᵢⱼ si cada tarea j se realiza exactamente una vez. | Para cada j, la suma de xᵢⱼ sobre todas las personas i debe valer 1.
Las filas de una matriz de costes tienen mínimos 2, 1 y 4 en diferentes columnas. Determina el óptimo. | Cualquier asignación cuesta al menos 2+1+4=7. Como se pueden seleccionar los tres mínimos en columnas distintas, esa cota se alcanza.
`);

agregar(`
@topology--rubber
Una goma elástica cerrada dibuja una figura triangular sobre la mesa. ¿Puede convertirse en una circunferencia sin abrirla ni hacer que se atraviese? | Sí. Se pueden redondear las esquinas y estirar los lados de forma continua. En ambos casos se trata de un solo lazo simple.
+
¿Son homeomorfos un segmento cerrado y una circunferencia? Usa el efecto de quitar un punto. | Un punto interior puede desconectar el segmento al retirarlo. Quitar cualquier punto de la circunferencia deja un espacio conexo.
Da una biyección continua con inversa continua entre los intervalos [0,1] y [2,5]. | f(x)=2+3x tiene inversa (y−2)/3. Ambas son continuas y llevan los extremos a los extremos.
¿Puede una deformación homeomorfa convertir dos discos separados en un único disco? | No. El número de componentes conexas se conserva. Los espacios tienen dos y una componente respectivamente.
¿Son homeomorfos el disco cerrado y su frontera circular? Razona retirando dos puntos distintos. | La circunferencia sin dos puntos consta de dos arcos disjuntos. El disco sigue siendo conexo por caminos al quitar dos puntos. La propiedad distingue los espacios.
@topology--mobius
Se pegan los extremos de una tira de papel tras darle media vuelta. Si un rotulador recorre una vez todo el borde, ¿cuántas componentes de borde ha visitado? | Una. La media vuelta conecta los dos lados largos de la tira en una única curva cerrada.
Una hormiga sigue la línea central de una banda de Möbius con una flecha transversal dibujada en el lomo. ¿Qué ocurre con la flecha tras una vuelta respecto a la orientación local inicial? | Se invierte. Una segunda vuelta devuelve la orientación transversal inicial.
Una costurera cierra dos cintas, una con dos medias vueltas y otra con tres. ¿Cuál es no orientable? | Cada media vuelta invierte la orientación transversal. Dos inversiones se cancelan y tres dejan una inversión. La segunda cinta es no orientable.
Al cortar una banda de Möbius a lo largo de toda su línea central, ¿cuántas piezas resultan? | Resulta una sola banda más larga con dos componentes de borde. La identificación intercambia las dos mitades de la tira, que quedan enlazadas extremo con extremo en una pieza.
+
En el rectángulo [0,1]×[−1,1], identifica (0,y) con (1,−y). ¿Qué punto de la otra arista corresponde al par (0; 0,4)? | La abscisa pasa a 1 y la ordenada cambia de signo. El par resultante es (1; −0,4).
Para la misma identificación (0,y)∼(1,−y), ¿cuántas componentes forman las aristas horizontales en el cociente? | La arista superior enlaza con la inferior por ambos extremos. Juntas forman una sola componente.
Calcula χ de la banda de Möbius usando que se retrae por deformación sobre una circunferencia. | La característica de Euler se conserva por equivalencia homotópica. La circunferencia tiene una celda de dimensión 0 y una de dimensión 1, por lo que χ=0.
¿Cuántas vueltas por el centro hacen falta para que una orientación transversal marcada vuelva por primera vez a su valor inicial? | Cada vuelta multiplica el signo por −1. La primera potencia positiva de −1 que vale 1 es la segunda.
Compara el número de componentes del borde de la banda de Möbius y del cilindro compacto. | La banda tiene una y el cilindro dos. Un homeomorfismo de superficies con borde conservaría ese número.
Define una retracción de la banda de Möbius a su línea central en las coordenadas del rectángulo. | Envía la clase de (x,y) a la de (x,0). Es compatible con la identificación porque 0 y −0 coinciden. La homotopía (x,(1−t)y) realiza la retracción por deformación.
@topology--euler-char
Un balón poliédrico sin agujeros tiene 20 vértices y 30 aristas. ¿Cuántas caras debe contar un inspector? | En la esfera V−E+F=2. Se obtiene F=2−20+30=12.
Un dibujante divide una cara cuadrilateral de un poliedro en dos triángulos trazando una diagonal sin añadir vértices. ¿Qué pasa con χ? | Hay una nueva arista y una nueva cara. En V−E+F sus aportes son −1 y +1, así que χ se conserva.
Una malla representa una superficie orientable, conexa, cerrada, con χ=−2. ¿Cuántas asas refleja? | La fórmula χ=2−2g da −2=2−2g y por tanto g=2.
@topology--knots
Una cuerda cerrada forma un lazo sin nudo. Su sombra en la mesa muestra un cruce en forma de pequeño rizo. ¿Prueba el cruce que está anudada? | No. Un rizo aislado puede eliminarse mediante el primer movimiento de Reidemeister. Un dibujo puede tener más cruces que el mínimo del tipo de nudo.
Dos diagramas de un cordón tienen invariantes distintos calculados con la misma convención. ¿Podrían representar el mismo nudo? | No. Un invariante toma el mismo valor en diagramas equivalentes. La diferencia basta para distinguirlos.
Dos alumnos calculan el mismo invariante para dos nudos. ¿Demuestra esa coincidencia que son equivalentes? | Solo si se sabe que el invariante es completo en ese conjunto. Un invariante ordinario puede asignar el mismo valor a clases distintas.
En una proyección dos tramos se cruzan y el dibujo no indica cuál pasa por encima. ¿Qué detalle debe añadir el ilustrador para especificar el diagrama? | Debe marcar el cruce superior e inferior. Cambiar esa información puede alterar el nudo representado.
+
Un diagrama admite un movimiento de Reidemeister II que elimina un par de cruces. ¿Cómo cambian el número de cruces de ese dibujo y el tipo de nudo? | El dibujo pierde dos cruces y el tipo de nudo se conserva.
Un diagrama tiene cinco cruces. ¿Qué desigualdad satisface el número mínimo de cruces c del nudo representado? | Se cumple 0≤c≤5. El diagrama proporciona una cota superior y puede no ser mínimo.
@polar--lissajous
Dos osciladores de un trazador generan x=sin t e y=sin t. ¿Qué parte del plano recorre el lápiz? | Como x=y, recorre el segmento de la recta y=x entre (−1,−1) y (1,1), en ambos sentidos.
Una pantalla ordena x=cos t e y=sin t a dos espejos de igual amplitud. ¿Qué forma dibuja? | La identidad x²+y²=1 muestra que se dibuja la circunferencia unidad.
En un osciloscopio las frecuencias horizontal y vertical están en razón 5:3. Si la vertical es 180 Hz, ¿cuánto vale la horizontal? | Multiplica 180 por 5/3. La horizontal es de 300 Hz.
La señal de un trazador es x=2 cos t, y=3 sin t. ¿Cuáles son las anchuras horizontal y vertical del dibujo completo? | La abscisa va de −2 a 2 y la ordenada de −3 a 3. Las anchuras son 4 y 6 unidades.
Un puntero combina x=sin(4t) e y=sin(6t), con t en segundos. ¿Tras cuánto tiempo se repiten por primera vez simultáneamente ambas fases? | Los periodos son π/2 y π/3. Su menor múltiplo común positivo es π s. Las fases avanzan entonces 4π y 6π.
Dos motores ideales oscilan con razón de frecuencias √2. ¿Puede repetirse exactamente la pareja de fases tras un tiempo positivo? | Para repetirse, cada motor tendría que completar un número entero de ciclos. El cociente entre ambos recuentos sería racional, contrario a √2.
@polar--spirograph
Un disco de radio 3 cm rueda sin deslizar por el interior de un aro de radio 15 cm. Un lápiz en su circunferencia traza una hipocicloide. ¿Cuántas cúspides habrá? | Como R/r=15/3=5 es entero, la curva tiene cinco cúspides.
Con un aro de radio 8 cm y una rueda interior de 4 cm, un lápiz colocado en el borde de la rueda recorre una figura degenerada. ¿Cuál es? | Para R=2r, la hipocicloide se reduce a un segmento recto, un diámetro del aro.
+
En una hipotrocoide con R=10 y r=4, ¿cuántas vueltas del centro móvil alrededor del origen hacen falta para que se repitan ambas fases? | La razón (R−r)/r=3/2. Al cabo de dos vueltas del centro, la fase relativa ha completado tres vueltas enteras. Dos es el mínimo.
En la parametrización x=(R−r)cos t+d cos((R−r)t/r), y=(R−r)sin t−d sin((R−r)t/r), calcula el punto inicial. | En t=0 ambos cosenos valen uno y ambos senos cero. El punto es (R−r+d,0).
@polar--roses
Una programadora dibuja r=3 cos(4θ). ¿Cuántos pétalos de longitud 3 debe ver? | El índice 4 es par, así que aparecen 2·4=8 pétalos. La longitud máxima de cada uno es 3.
Un bordado sigue r=2 sin(5θ). ¿Cuántos pétalos tiene y cuánto mide cada uno desde el origen a la punta? | El índice 5 es impar. Hay cinco pétalos y el máximo de |r| es 2.
En una roseta r=4 cos(3θ), el lápiz parte de θ=0. ¿Dónde empieza respecto al centro? | cos(0)=1, por lo que r=4 y el lápiz parte a cuatro unidades sobre el eje horizontal positivo.
Una diseñadora reemplaza r=cos(2θ) por r=sin(2θ). ¿Qué giro convierte la primera figura en la segunda? | Se usa sin(2θ)=cos(2θ−π/2)=cos(2(θ−π/4)). El dibujo gira π/4, es decir, 45°.
@polar--spirals
Una guía sigue r=2+0,5θ cm, con θ en radianes. ¿Cuánto aumenta el radio al completar una vuelta? | En una vuelta θ crece 2π, luego el radio aumenta 0,5·2π=π cm.
Una espiral impresa sigue r=3θ mm. ¿A qué ángulo llega por primera vez a un radio de 18 mm al salir de θ=0? | Resuelve 3θ=18. El ángulo es 6 rad.
La espiral de un logotipo duplica su radio en cada vuelta. Si empieza con radio de 2 cm, ¿cuál será tras tres vueltas? | Cada vuelta multiplica por dos. Tras tres vueltas el radio es 2·2³=16 cm.
Una impresora traza r=1+θ/π, en centímetros. ¿En qué radios corta el semieje horizontal positivo al inicio y tras dos vueltas completas? | Sobre ese semieje los ángulos son 0, 2π y 4π. Los radios sucesivos son 1, 3 y 5 cm.
Dos trazados aumentan su radio. En el primero la distancia radial entre vueltas se mantiene constante y en el segundo cada vuelta multiplica por 1,3 el radio. ¿Qué tipo de espiral representa cada uno? | El primer comportamiento corresponde a una espiral de Arquímedes y el segundo a una espiral logarítmica si la ley de crecimiento es uniforme con el ángulo.
+
Para r=a+bθ halla dr/dθ y el paso radial por vuelta. | La derivada es b y el paso con signo es r(θ+2π)−r(θ)=2πb.
En r=Aeᵏᶿ con A>0, determina k para que el radio se triplique por vuelta. | La razón por vuelta es e^(2πk)=3. Tomar logaritmos da k=ln(3)/(2π).
@sound--doppler
+
En aire en reposo a 340 m/s, una fuente fija emite 400 Hz. Calcula la frecuencia para un observador que se acerca a 17 m/s. | La frecuencia es 400(340+17)/340=420 Hz.
Una fuente de 450 Hz se aleja a 34 m/s de un observador fijo. Con sonido a 340 m/s, calcula la frecuencia percibida. | La longitud de onda aumenta. f′=450·340/(340+34)=4500/11≈409,1 Hz.
@sound--pipes
Un tubo ideal abierto por ambos extremos mide 0,85 m. Con sonido a 340 m/s, ¿cuál es su nota fundamental? | En el modo fundamental L=λ/2, por lo que f=340/(2·0,85)=200 Hz.
Se tapa un extremo de un tubo ideal sin cambiar su longitud. ¿Cómo cambia la frecuencia fundamental? | La condición pasa de λ=2L a λ=4L. Con la misma rapidez, la frecuencia se reduce a la mitad.
+
Un tubo ideal cerrado por un extremo tiene fundamental de 130 Hz. Halla las dos resonancias siguientes. | Aparecen múltiplos impares de la fundamental. Las siguientes son 390 y 650 Hz.
Calcula L en un tubo abierto por ambos extremos cuya tercera resonancia es de 600 Hz si v=336 m/s. | f₃=3v/(2L), luego L=3·336/(2·600)=0,84 m.
@sound--harmony
Una nota de 330 Hz se eleva una octava. ¿Qué frecuencia debe producir el sintetizador? | Una octava multiplica la frecuencia por dos. La nueva nota es de 660 Hz.
Un músico construye una quinta justa sobre 240 Hz con razón 3:2. ¿Qué frecuencia necesita? | Multiplica 240 por 3/2. Resultan 360 Hz.
Un afinador detecta tonos de 440 y 443 Hz. ¿Cuántos batidos por segundo predice? | La frecuencia de batido es la diferencia absoluta. Se oirán tres por segundo.
Un teclado temperado divide la octava en 12 intervalos iguales de razón r. ¿Qué razón debe usar entre dos teclas sucesivas? | Tras 12 pasos debe cumplirse r¹²=2. La razón positiva es 2^(1/12).
Una cuerda tiene fundamental de 196 Hz y otra de 294 Hz. ¿Cuál es su primera frecuencia armónica común? | 196·3=588 y 294·2=588. Como su razón es 2:3 en términos mínimos, 588 Hz es la primera coincidencia.
@sound--ears
Un chasquido llega al oído izquierdo antes que al derecho en un espacio sin ecos. ¿Qué lado sugiere la diferencia temporal? | Si la cabeza está centrada y los oídos son simétricos, la fuente está hacia la izquierda. La señal recorre menos distancia hasta ese oído.
Un sonido lateral agudo llega más débil al oído lejano. ¿Qué papel tiene el tamaño de su longitud de onda? | Las longitudes de onda pequeñas frente al tamaño de la cabeza se difractan menos alrededor de ella. La sombra acústica produce una diferencia de nivel.
+
Con v=340 m/s y una diferencia de camino de 0,102 m, calcula el retraso entre oídos. | Δt=0,102/340=0,0003 s=0,30 ms.
Si la separación entre receptores es d, ¿qué cota tiene el valor absoluto de la diferencia de caminos a una fuente puntual? | Por la desigualdad triangular inversa, |r₁−r₂|≤d. Así |Δt|≤d/v.
Una señal de 1000 Hz sufre una demora de 0,25 ms. ¿Qué fracción de ciclo y qué fase corresponden a esa demora? | El periodo es 1 ms. La demora es un cuarto de ciclo, equivalente a π/2 rad de diferencia de fase en magnitud.
En un modelo de onda plana, Δt=(d/v)sin θ. Calcula θ entre −90° y 90° si Δt=d/(2v). | Se cumple sin θ=1/2. En el intervalo indicado, θ=30°.
`);

agregar(`
@powerlaws--zipf
+
Con f(r)=C/r y f(3)=120, calcula C y la frecuencia del rango 9. | C=3·120=360. Por tanto f(9)=360/9=40.
@powerlaws--loglog
En un gráfico log-log de consumo frente a tamaño, multiplicar el tamaño por diez multiplica el consumo por cien en todo el rango medido. ¿Qué pendiente tiene la recta del modelo? | La pendiente es log(100)/log(10)=2. El modelo en ese rango es proporcional al cuadrado del tamaño.
@powerlaws--averages
Cuatro artículos reciben 2, 2, 3 y 93 visitas. ¿Representa mejor la media o la mediana al artículo situado en el centro de la distribución? | La media es 25 y la mediana es (2+3)/2=2,5. La mediana describe el centro por posición sin quedar desplazada por las 93 visitas.
Un canal añade a su muestra una publicación muy compartida, con cien veces más visitas que las demás. ¿Puede aumentar la media aunque no cambie ninguna publicación anterior? | Sí. Para n impresiones previas de media m y un dato z, la nueva media es m+(z−m)/(n+1). Aumenta cuando z>m.
Dos barrios tienen cinco ventas cada uno. Sus precios medios coinciden. ¿Basta para concluir que las dos ventas medianas tuvieron igual precio? | No. En miles de euros, (100,100,100,100,600) y (200,200,200,200,200) tienen media 200 pero medianas 100 y 200.
Un registro de reclamaciones tiene cola muy pesada y una aseguradora solo informa de la mediana por siniestro. ¿Permite ese dato obtener el desembolso total de 1000 siniestros? | No. El total depende de todos los importes, especialmente de los extremos. Para un registro completo es 1000 veces la media, no 1000 veces la mediana.
+
Una variable continua no negativa satisface P(X>x)=1/x para x≥1. ¿Converge la contribución de la cola a su esperanza? | La integral desde 1 hasta infinito de 1/x diverge. La esperanza es infinita.
Para P(X>x)=x⁻² con x≥1, decide si convergen la media y el segundo momento. | La integral de x⁻² converge. Para el segundo momento la integral de cola es 2∫x·x⁻² dx, que diverge. Hay media finita y segundo momento infinito.
@powerlaws--richer
En un modelo de enlaces preferenciales dos páginas tienen grados 2 y 6. Si solo se puede enlazar a ellas, ¿qué probabilidad tiene la primera? | Normaliza los grados. La primera recibe 2/(2+6)=1/4.
Tres cuentas tienen 1, 3 y 6 seguidores. Si una nueva suscripción se reparte en proporción a los recuentos, ¿qué cuenta es más probable y con qué probabilidad? | La tercera tiene 6 de las 10 unidades de peso. Su probabilidad es 0,6.
Una red elige la página siguiente con peso igual al grado. Una página acaba de crearse con grado cero. ¿Qué efecto produce añadir una unidad de atractivo a todas las páginas? | La página nueva pasa de peso cero a peso uno y puede recibir el primer enlace. Los demás pesos también aumentan en uno antes de normalizar.
Dos autores tenían el mismo número de citas. Uno recibe una cita nueva. En un modelo de preferencia proporcional, ¿es seguro que también obtendrá la siguiente? | Aumenta su probabilidad porque crece su peso. Mientras el otro siga teniendo peso positivo, la próxima cita puede ir a cualquiera.
+
Normaliza los pesos (2,3,5) y calcula la probabilidad de seleccionar uno de los dos primeros nodos. | Las probabilidades son 0,2, 0,3 y 0,5. La unión de las dos primeras vale 0,5.
Con k=(0,2,4) y atractivo inicial a=2, calcula P(i) proporcional a kᵢ+a. | Los pesos son 2, 4 y 6. Dividiendo entre 12 se obtiene (1/6,1/3,1/2).
Si un nodo de grado k se elige con probabilidad k/S y recibe exactamente una unidad cuando es elegido, halla su incremento esperado en un paso. | El incremento vale 1 con probabilidad k/S y 0 en los demás casos. Su esperanza es k/S.
@powerlaws--omori
Un catálogo usa λ(t)=60/(t+1) réplicas por día, con t en días. ¿Cuánto tarda la tasa en reducirse a la mitad de la tasa observada el día 2? | En t=2 la tasa es 20. Para alcanzar 10 se necesita t+1=6, es decir, t=5. Transcurren tres días.
@organic--skeletal
+
Una cadena esquelética abierta con cinco segmentos consecutivos sin ramificar y sin heteroátomos tiene solo enlaces simples. Determina su fórmula. | Hay seis carbonos, uno en cada extremo y cuatro vértices interiores. El alcano es C₆H₁₄.
Un anillo hexagonal contiene únicamente enlaces simples y seis vértices de carbono. ¿Cuántos hidrógenos implícitos tiene? | Cada carbono forma dos enlaces con carbonos y conserva dos H. Hay doce, fórmula C₆H₁₂.
¿Cuántos H lleva un vértice de carbono neutro con un enlace doble y un enlace simple a otros carbonos? | Los órdenes de enlace suman tres. Para completar valencia cuatro lleva un H.
Un carbono neutro de una fórmula esquelética recibe cuatro enlaces simples a cuatro carbonos. ¿Cuántos H se omiten en ese vértice? | Los cuatro enlaces completan su valencia. No lleva H.
Escribe la fórmula molecular de una cadena abierta de cuatro carbonos con un enlace triple y sin otras insaturaciones. | El alcano tendría diez H. El triple enlace reduce el total en cuatro, luego la fórmula es C₄H₆.
Cuenta los carbonos de un esqueleto con cadena principal de cinco carbonos y dos ramificaciones metilo. | Las dos ramas añaden un carbono cada una. En total son siete.
@organic--naming
+
Nombra CH₃CH₂CH₂CH₂CH₃. | La cadena abierta saturada tiene cinco carbonos y ninguna ramificación. Es pentano.
Nombra CH₃CH(CH₃)CH₂CH₃. | La cadena más larga tiene cuatro carbonos. Numerar desde el extremo más próximo al sustituyente sitúa el metilo en C2. Es 2-metilbutano.
Nombra CH₂=CHCH₂CH₃ indicando el localizador del doble enlace. | La cadena tiene cuatro carbonos y el doble enlace empieza en C1. Es but-1-eno.
Escribe la fórmula semidesarrollada de 3-metilpentano. | Sitúa un metilo en C3 de una cadena de cinco. Queda CH₃CH₂CH(CH₃)CH₂CH₃.
Nombra CH₃CH(OH)CH₂CH₃. | Se numera desde el extremo que acerca el OH a C1. La cadena de cuatro carbonos con OH en C2 es butan-2-ol.
@organic--benzene
Un alumno dibuja el benceno con tres enlaces cortos y tres largos alternos. ¿Qué indica la observación de seis longitudes iguales? | La estructura real presenta electrones π deslocalizados por el anillo. Los dibujos alternantes son contribuyentes de resonancia.
En una maqueta de benceno cada uno de los seis carbonos aporta un electrón π. ¿Satisface el recuento 4n+2? | Los seis electrones dan 4·1+2=6. El anillo plano y conjugado cumple el recuento aromático con n=1.
Una muestra de benceno pierde un H y gana un grupo metilo por sustitución. ¿Cuántos H siguen unidos directamente al anillo en el producto? | De C₆H₆ se pasa al fragmento C₆H₅ unido a CH₃. Quedan cinco H aromáticos.
Un ilustrador presenta dos fórmulas de Kekulé como si fueran dos compuestos de benceno que se separan físicamente. ¿Qué explica la resonancia? | Son dos representaciones límite de una sola estructura electrónica deslocalizada. Las dos fórmulas por separado no describen dos muestras separables.
@distributions--waiting
En una parada, el modelo de espera es exponencial con tasa 3 por hora. ¿Cuál es la espera media? | Para una exponencial, la media es 1/λ=1/3 h=20 min.
Un equipo recibe avisos según un proceso de Poisson de tasa 2 por hora. ¿Qué probabilidad hay de esperar más de media hora al siguiente? | La supervivencia es e^(−λt). Para t=0,5 h vale e⁻¹≈0,368.
Una lámpara tiene vida exponencial y ya ha funcionado 200 horas. ¿Cambia por ello su probabilidad de durar otras 100 horas respecto a una nueva del mismo modelo? | La distribución exponencial carece de memoria. P(T>300 dado T>200)=P(T>100).
Dos colas independientes generan llegadas de Poisson a tasas de 2 y 4 por hora. ¿Cuál es la espera media hasta la primera llegada por cualquiera de las dos? | Las tasas se suman porque las esperas son independientes. La primera llegada tiene tasa 6/h y media 10 min.
+
Para T exponencial con λ=0,5 min⁻¹, calcula P(T≤2 min). | Es 1−e^(−0,5·2)=1−e⁻¹≈0,632.
Halla la mediana de una exponencial de tasa λ>0. | Se exige e^(−λm)=1/2. Resulta m=ln(2)/λ.
En ensayos de Bernoulli independientes con p=1/4, calcula la probabilidad de obtener el primer éxito en el tercer ensayo. | La secuencia debe ser fallo, fallo, éxito. Su probabilidad es (3/4)²(1/4)=9/64.
Un tiempo exponencial tiene P(T>4)=1/4. Determina P(T>8). | Por la forma exponencial, P(T>8)=P(T>4)²=1/16.
@distributions--records
Cinco atletas compiten en orden aleatorio con resultados independientes de igual distribución continua. ¿Qué probabilidad tiene el quinto de superar a los anteriores? | Cada posición tiene la misma probabilidad de contener el máximo. La del quinto es 1/5.
En un registro de temperaturas diarias idealizadas como independientes e idénticamente distribuidas sin empates, ¿cuántos máximos históricos se esperan en tres días contando el primero? | Suma las probabilidades de récord de cada día. Son 1, 1/2 y 1/3, total 11/6.
Una investigadora aplica la probabilidad de récord 1/n a una serie con fuerte tendencia ascendente. ¿Qué supuesto debe revisar? | Las observaciones dejan de tener la misma distribución a lo largo del tiempo. La posición del máximo ya no es equiprobable.
Cuatro lanzamientos alcanzan, por orden, 5, 3, 7 y 7 m. Si el primer resultado cuenta y un récord exige superar estrictamente todos los anteriores, ¿cuántos récords hay? | Los lanzamientos primero y tercero son récords. El cuarto empata el máximo y no lo supera. Hay dos.
@tides--tidalforce
Un satélite conserva su masa y pasa a estar tres veces más lejos de un planeta. En la aproximación de marea, ¿qué fracción de su efecto diferencial se conserva? | El efecto es proporcional a 1/r³. Triplicar la distancia lo reduce a 1/27.
Un planeta tiene dos lunas a igual distancia. Una luna tiene cuatro veces más masa que la otra. ¿Cuál produce mayor amplitud de aceleración de marea en el modelo lineal? | A igual distancia, la amplitud es proporcional a la masa. La más masiva produce cuatro veces la aceleración diferencial.
Un viajero pregunta por qué hay un abultamiento también en la cara opuesta a la Luna. ¿Cómo se explica en el marco que cae con la Tierra? | La Luna atrae menos a la cara lejana que al centro terrestre. Al restar la aceleración del centro, la aceleración diferencial de la cara lejana apunta hacia fuera.
Una sonda se aproxima a una luna hasta la mitad de la distancia inicial. Compara los factores de aumento del campo gravitatorio y de su gradiente. | El campo varía como 1/r² y aumenta por cuatro. El gradiente de marea varía como 1/r³ y aumenta por ocho.
Una luna B tiene ocho veces la masa de A y está al doble de distancia del mismo planeta. ¿Cuál de las dos produce mayor efecto de marea en la aproximación de cuerpo pequeño? | La razón es 8/2³=1. Las dos producen igual amplitud de aceleración diferencial en el planeta.
+
En Δg≈2GMR/r³, ¿qué unidades tiene Δg si se usan unidades SI? | GM tiene unidades m³/s². Al multiplicar por R/r³ se obtiene m/s².
Calcula la razón de efectos de marea de masas M y 3M, situadas a r y 2r respectivamente, dividiendo el segundo por el primero. | La razón es 3/2³=3/8.
¿Cuál es la derivada de la magnitud g(r)=GM/r² y qué indica su signo? | g′(r)=−2GM/r³. El signo negativo indica que el campo disminuye al aumentar la distancia.
En el modelo lineal, ¿qué ocurre con Δg al duplicar el tamaño radial R de la región sin cambiar M ni r, siempre que R siga siendo mucho menor que r? | Como Δg es proporcional a R, se duplica.
@tides--coriolis
Una boya libre se mueve hacia el norte en el hemisferio norte. En el marco que gira con la Tierra, ¿hacia qué lado la desvía la aceleración horizontal de Coriolis? | Hacia la derecha del movimiento, que en este caso es el este. La desviación se invierte al cambiar de hemisferio.
@viscous--lowre
Una microalga idealizada abre y cierra una bisagra siguiendo exactamente el mismo recorrido geométrico al revés. En un fluido newtoniano a Reynolds muy bajo y sin otras asimetrías, ¿consigue avance neto por ciclo? | En el régimen de Stokes el movimiento es reversible. La segunda mitad deshace el desplazamiento de la primera y el avance neto es cero.
@viscous--lubrication
Un patín se desliza sobre una película de aceite a velocidad constante. Si el espesor se reduce a la mitad y el resto permanece fijo, ¿qué cambia en la fuerza viscosa de Couette? | La fuerza cumple F=μAv/h. Al dividir h por dos se duplica la fuerza.
Un cojinete mantiene la misma área, película y velocidad pero el aceite se calienta y su viscosidad se reduce un 20 %. ¿Qué cambio predice el modelo de cizalla para la potencia disipada? | P=μAv²/h es proporcional a μ. Con viscosidad 0,8 veces la original, la potencia se reduce un 20 %.
+
Calcula τ=μv/h para μ=0,1 Pa·s, v=0,5 m/s y h=0,001 m. | τ=0,1·0,5/0,001=50 Pa.
A partir de τ=60 Pa y A=0,02 m², calcula la fuerza tangencial. | F=τA=1,2 N.
Una placa se mueve a 3 m/s contra una fuerza viscosa de 4 N. Calcula la potencia necesaria para mantener el movimiento. | La potencia es Fv=12 W.
Despeja el espesor en F=μAv/h y evalúa para μ=0,05 Pa·s, A=0,02 m², v=1 m/s, F=2 N. | h=μAv/F=0,0005 m, equivalente a 0,5 mm.
Calcula P₂/P₁ si v₂=3v₁ y h₂=2h₁, con viscosidad y área constantes. | Como P varía con v²/h, la razón es 9/2.
En una película plana, la velocidad varía linealmente de 0 a 0,8 m/s entre placas separadas 0,2 mm. Determina el gradiente de velocidad. | Divide 0,8 m/s entre 0,0002 m. El gradiente es 4000 s⁻¹.
`);

agregar(`
@exoplanets--habitable
Una estrella emite cuatro veces la luminosidad solar. ¿A qué distancia recibiría un planeta el mismo flujo que la Tierra del Sol, ignorando la atmósfera? | Para mantener L/d² constante, la distancia crece con √L. Se necesitan 2 unidades astronómicas.
Un planeta recibe un flujo compatible con una zona habitable estimada. ¿Basta para concluir que hay agua líquida en su superficie? | El flujo establece una condición energética. También influyen la presión, la composición atmosférica y el albedo. La posición por sí sola no determina el estado del agua.
+
Con luminosidad L=0,36 L☉, halla en ua la distancia de flujo igual al terrestre. | d=√0,36=0,6 ua.
Calcula el flujo relativo al terrestre para L=2 L☉ y d=2 ua. | S/S⊕=(L/L☉)/(d/ua)²=2/4=0,5.
Un borde de la zona habitable se define por un flujo fijo. ¿Por qué factor cambia su distancia si la luminosidad pasa de L a 1,44L? | d es proporcional a √L, por lo que la distancia se multiplica por √1,44=1,2.
@exoplanets--drake
Un modelo calcula que se forman 0,02 civilizaciones detectables por año y que duran de media 500 años en fase detectable. En equilibrio estadístico, ¿cuántas se esperan simultáneamente? | Multiplica la tasa por la duración. Resultan 0,02·500=10 civilizaciones como valor esperado, no como recuento garantizado.
@exoplanets--direct-imaging
+
Para una separación proyectada de 3 ua a 15 pc, calcula la separación angular en segundos de arco. | A 1 pc, 1 ua subtiende 1 segundo de arco. La separación es 3/15=0,2 segundos de arco.
Un planeta tiene flujo relativo Fₚ/F★=10⁻⁷. ¿Cuántas veces es más brillante la estrella? | La razón inversa F★/Fₚ es 10⁷.
Para una resolución ideal θ≈1,22λ/D, calcula θ₂/θ₁ al duplicar el diámetro y reducir λ a la mitad. | El cociente es (1/2)/2=1/4. El ángulo mínimo ideal se reduce a una cuarta parte.
@numbers--checkdigits
Un código usa un dígito final c para que la suma de sus cifras sea múltiplo de diez. Las cifras de datos suman 37. ¿Qué valor debe llevar c? | Se necesita 37+c≡0 módulo 10. El siguiente múltiplo es 40 y el dígito es 3.
+
En un control con pesos alternos 1 y 3 módulo diez se intercambian dígitos vecinos 2 y 7. ¿Detectará el control el cambio? | El cambio de suma ponderada es ±(3−1)(7−2)=±10. El residuo no varía, así que este intercambio pasa inadvertido.
@numbers--codes
En una actividad se cifra C con un desplazamiento de cuatro letras hacia delante en el alfabeto A–Z. ¿Qué letra se escribe? | D, E, F y G son los cuatro pasos. Se escribe G.
Una tarjeta usa el alfabeto A–Z en círculo. Al avanzar cinco letras desde X, ¿dónde termina? | Sigue Y, Z, A, B y C. Termina en C.
Una clase recibe la palabra KROD, obtenida con un desplazamiento César de +3 en A–Z. ¿Cuál era el mensaje inicial? | Retrocede tres lugares desde cada letra. K→H, R→O, O→L y D→A. El mensaje es HOLA.
En un juego se aplican dos desplazamientos César, +9 y +21, en un alfabeto de 26 letras. ¿Qué movimiento único produce el mismo resultado? | La composición suma 30 posiciones. Como 30≡4 módulo 26, equivale a +4.
Un alumno propone cifrar cada índice x de A–Z por 2x módulo 26, con A=0. ¿Qué ocurre con A y N y qué problema causa? | Sus índices son 0 y 13. Ambos dan 0 módulo 26. Al compartir salida no se puede recuperar de forma única la letra original.
Una ficha de clase usa y=5x+1 módulo 26 sobre índices 0 a 25. Si se observa y=11, ¿qué índice se escribió? | 5x≡10. Como 5·21≡1 módulo 26, x≡21·10≡2. La comprobación es 5·2+1=11.
@contfrac--calendars
Un calendario idealizado tiene años de 365,24 días. Si añade seis días cada 25 años a años base de 365 días, ¿qué duración media logra? | Los extras aportan 6/25=0,24 días por año. La duración media resulta 365,24 días.
Una escala de 19 pasos iguales por octava representa la quinta por 11 pasos. Si log₂(3/2)≈0,58496, ¿queda esa aproximación por encima o por debajo de la quinta justa? | 11/19≈0,57895, menor que 0,58496. Como 2 elevado a x es creciente, el intervalo queda ligeramente por debajo de 3/2.
@contfrac--golden
Un diseño rectangular de proporción φ conserva su forma al quitarle un cuadrado de lado igual al corto y girar el resto. Si el lado corto vale 1, ¿qué ecuación cumple el largo? | El largo es φ>1 y el resto mide 1 por φ−1. La semejanza exige φ=1/(φ−1), es decir, φ²=φ+1.
Un taller aproxima φ por 13/8 y 21/13. Con φ≈1,618034, ¿qué plantilla es más cercana? | 13/8=1,625, con error aproximado 0,00697. 21/13≈1,61538, con error 0,00265. La segunda es más próxima.
Una sucesión de plantillas usa parejas de Fibonacci (5,8), (8,13), (13,21). ¿Con qué pareja se fabricaría la siguiente y qué cociente se usa para estimar φ? | Cada medida nueva es la suma de las dos anteriores. Sigue (21,34) y el cociente largo/corto es 34/21.
Una artesana trunca la fracción continua [1;1,1,1] de φ. ¿Qué proporción obtiene? | Desde el fondo, 1+1/1=2, luego 1+1/2=3/2 y 1+1/(3/2)=5/3. La proporción truncada es 5/3.
@contfrac--farey
Un engranaje requiere una razón entre 1/3 y 1/2. Un diseñador suma numeradores y denominadores de estos vecinos de Farey. ¿Qué razón obtiene y cuántos dientes necesitaría el denominador? | El mediante es (1+1)/(3+2)=2/5, estrictamente entre ambos. El denominador requiere cinco dientes en esa representación.
Una escala graduada muestra fracciones reducidas de denominador como máximo 5. ¿Puede insertar una marca estrictamente entre 2/5 y 1/2? | Son vecinos porque 1·5−2·2=1. Una fracción interior requiere denominador al menos 5+2=7. No puede insertarse con el límite fijado.
@equations--inequalities
Un autobús admite 48 pasajeros y ya hay 17 a bordo. ¿Cuántos pueden subir sin superar la capacidad? | Si suben n personas, 17+n≤48. Así 0≤n≤31 con n entero y pueden subir como máximo 31.
Un museo cobra 5 € de entrada y 2 € por actividad. Con 16 € disponibles, ¿cuántas actividades completas puede hacer una visitante? | 5+2n≤16 da n≤5,5. El máximo entero no negativo es cinco.
Una cámara funciona solo por encima de −4 °C. La sala está a 7 °C y se enfría a 2 °C por hora. ¿Durante cuánto tiempo mantiene temperatura admisible? | 7−2t>−4 equivale a −2t>−11. Al dividir por un negativo se invierte el signo. Para t≥0 se obtiene 0≤t<5,5 h.
Una caja debe contener entre 18 y 24 kg, extremos incluidos. Su tara es 4 kg y se usan piezas de 3 kg. ¿Cuántas piezas enteras sirven? | 18≤4+3n≤24 implica 14/3≤n≤20/3. Los valores enteros son 5 y 6.
Un alquiler A cobra 8 € fijos y 3 € por hora, y B cobra 20 € fijos y 1 € por hora. ¿Cuándo es A estrictamente más barato? | 8+3h<20+h da 2h<12. Para duraciones no negativas, A es más barato con 0≤h<6 h.
Un ascensor limita la carga a 450 kg. Entre cajas hay ya 96 kg y cada saco pesa 18 kg. ¿Cabe un pedido de veinte sacos? | 96+18n≤450 da n≤354/18≈19,67. Caben como máximo 19 sacos. Veinte pesarían 456 kg contando las cajas.
@resonance--tuning
Un receptor sintoniza una emisora con un condensador variable. Al cuadruplicar C sin cambiar L, ¿hacia qué frecuencia se desplaza la resonancia? | f₀=1/(2π√LC). La raíz del producto se duplica y la frecuencia baja a la mitad.
Una radio sintonizada a 900 kHz tiene ancho de banda de 9 kHz. ¿Qué factor de calidad caracteriza la sintonía? | Q=f₀/Δf=900/9=100.
Un filtro muy estrecho mejora la separación entre emisoras pero recorta parte de las bandas laterales del audio. ¿Qué efecto puede tener en la escucha? | Si esas bandas llevan componentes del mensaje, atenuarlas reduce la fidelidad aunque se mantenga la portadora.
+
Con L=1 mH y C=1 µF, calcula f₀ en un circuito LC ideal. | LC=10⁻⁹ s². f₀=1/(2π√10⁻⁹)≈5033 Hz.
Despeja C en la ecuación de resonancia f₀=1/(2π√LC). | Eleva al cuadrado y despeja. Se obtiene C=1/(4π²Lf₀²).
Una resonancia de 3 MHz tiene Q=150. Halla la anchura de banda. | Δf=f₀/Q=3 000 000/150=20 000 Hz, o 20 kHz.
@infinity--diagonal
Un editor afirma haber listado todas las secuencias infinitas de ceros y unos. ¿Cómo construyes una secuencia que falte? | Para cada n cambia el bit n de la fila n. La nueva secuencia difiere de la fila n en su posición n. Por tanto falta en toda la lista.
Una alumna cambia el primer bit de cada fila al construir su diagonal. ¿Por qué no garantiza así una secuencia diferente de todas? | Hay que fijar un bit distinto de la nueva secuencia para cada fila. Reutilizar siempre la primera posición no asegura una discrepancia independiente con cada fila.
Un profesor pide evitar la ambigüedad 0,4999…=0,5000… en una demostración diagonal con decimales. ¿Qué dos dígitos alternativos puede usar? | Puede elegir siempre 1 o 2, tomando en cada posición uno distinto del dígito diagonal. El nuevo decimal no termina en una cola de nueves ni de ceros.
Un catálogo intenta emparejar cada número natural n con un subconjunto Aₙ de los naturales. Define B como los n que no pertenecen a Aₙ. ¿Qué impide que B sea una de las entradas? | Si B=Aₖ, entonces k pertenece a B exactamente cuando k no pertenece a Aₖ=B. La contradicción demuestra que B falta en el catálogo.
@infinity--cantorset
Una impresora repite la eliminación del tercio central a partir de una barra de 81 cm. Tras tres etapas, ¿cuántos segmentos conserva y cuánto miden en total? | Cada etapa duplica el número y conserva 2/3 de la longitud. Quedan 2³=8 segmentos con longitud total 81(2/3)³=24 cm.
@bonding--exceptions
Un dibujo de BF₃ muestra al boro con tres enlaces simples y sin pares solitarios. ¿Cuántos electrones cuenta a su alrededor y qué excepción representa? | Tres enlaces aportan seis electrones al entorno del boro. Es una estructura de Lewis con octeto incompleto.
Al hacer la estructura de Lewis de NO se cuentan 11 electrones de valencia. ¿Por qué no es posible distribuirlos todos en pares? | Once es impar. Queda al menos un electrón desapareado y la molécula es un radical.
En una estructura de Lewis convencional de SF₆ se dibujan seis enlaces simples alrededor del azufre. ¿Cuál es el recuento de electrones enlazantes alrededor del átomo central? | Se cuentan seis pares enlazantes, es decir, doce electrones. Es un caso hipervalente en esa representación.
+
Clasifica BeCl₂ lineal con dos enlaces simples y sin pares solitarios en Be según su recuento electrónico central. | Los dos enlaces dan cuatro electrones alrededor de Be. La estructura representa un centro con octeto incompleto.
`);

agregar(`
@bases-groebner
Un programa de álgebra ordena lexicográficamente con x antes que y. Al recibir 3xy²+7y⁵+x², ¿qué término elige para empezar la división? | Compara primero los exponentes de x, que son 1, 0 y 2. El término líder es x² aunque 7y⁵ tenga mayor grado total.
Un sistema de diseño impone x=y+1. Para simplificar el coste polinómico x²−2xy+y², el programa reduce módulo x−y−1 con x antes que y. ¿Qué resto constante encuentra? | El coste es (x−y)². La relación sustituye x por y+1, así que el resto es 1. La diferencia entre el coste y 1 es múltiplo de x−y−1.
Una calculadora registra las restricciones x−y²=0 e y²−3=0 sobre los racionales como coeficientes. ¿Pertenece x−3 al ideal generado, incluso sin resolver el sistema? | Sí. Sumar los dos generadores da (x−y²)+(y²−3)=x−3. Esta combinación certifica pertenencia sin calcular las raíces.
@orden-reticulos
Los permisos de una aplicación se ordenan por inclusión. Un rol autoriza lectura y edición, y otro lectura y publicación. ¿Cuál es su ínfimo entre todos los conjuntos de permisos? | La intersección es el mayor conjunto contenido en ambos. El ínfimo autoriza solamente lectura.
Un taller ordena los divisores positivos de 24 por divisibilidad. Para dos engranajes etiquetados con 6 y 8, ¿qué etiquetas son su ínfimo y su supremo? | El máximo común divisor es 2, el ínfimo. El mínimo común múltiplo es 24, el supremo, y ambas etiquetas son divisores de 24.
Una biblioteca dibuja el diagrama de Hasse de todos los subconjuntos de tres categorías. ¿Debe trazar una arista directa del conjunto vacío al conjunto con dos categorías? | No. Hay subconjuntos unitarios estrictamente intermedios. El diagrama representa relaciones de cobertura y esa inclusión no es de cobertura.
@series--fibonacci
Una espiral de cuadrados usa dos lados consecutivos de 21 y 34 cm. ¿Qué lado tendrá el siguiente cuadrado si se usa la regla de Fibonacci, y qué cociente se acerca a φ? | El siguiente lado es 21+34=55 cm. El cociente nuevo es 55/34≈1,61765.
@series--number-e
Un programa aproxima e con la suma de 1/k! desde k=0 hasta k=4. ¿Qué valor devuelve y por qué queda por debajo de e? | La suma es 1+1+1/2+1/6+1/24=65/24≈2,70833. Todos los términos omitidos son positivos.
@series--pi
Una aplicación aproxima π mediante 4(1−1/3+1/5−1/7+⋯). Si se detiene justo después de −1/7, ¿cuál es una cota sencilla para el error absoluto? | En una serie alternante con términos decrecientes que tienden a cero, el error no supera el primer término omitido. Aquí la cota es 4/9.
@rotation--center-mass
Una barra de masa despreciable sostiene 2 kg en x=0 y 3 kg en x=5 m. ¿Dónde se debe apoyar para equilibrarla en gravedad uniforme? | El apoyo debe situarse en el centro de masa x=(2·0+3·5)/(2+3)=3 m. Los momentos tienen magnitudes iguales, 2·3=3·2.
+
Halla el centro de masa de dos partículas iguales en (−2,1) y (4,5). | Para masas iguales se promedian las coordenadas. El centro es (1,3).
Dos masas m y 2m están respectivamente en x=a y x=b. ¿Cuánto cambia su centro de masa si solo la segunda avanza una distancia d? | El centro inicial es (a+2b)/3 y el final es (a+2b+2d)/3. Avanza 2d/3.
@ratios--percent
Una chaqueta de 80 € recibe un descuento del 15 %. ¿Cuánto cuestan la rebaja y el precio final? | La rebaja es 0,15·80=12 €. Se pagan 80−12=68 €.
Una tienda sube un precio un 20 % y después lo baja un 20 %. Si al principio costaba 50 €, ¿qué variación total sufre? | 50·1,20·0,80=48 €. El descenso total es 2 €, un 4 % del precio inicial.
@diffeq--phase
Una simulación sigue x′=−2x, y′=−y. Desde un punto del primer cuadrante, ¿hacia dónde apunta el campo y qué tipo de equilibrio hay en el origen? | Ambas componentes de la velocidad son negativas y las coordenadas decaen exponencialmente hacia cero. Los autovalores −2 y −1 dan un nodo estable.
Un simulador programa x′=y, y′=−x y parte de (2,0). ¿En qué sentido gira y qué curva recorre? | Al inicio la velocidad es (0,−2), hacia abajo. La derivada de x²+y² es 2xy−2yx=0, por lo que recorre la circunferencia de radio 2 en sentido horario.
@algebra-universal
Un reloj guarda enteros solo por su resto al dividir entre seis. ¿Puede sumar dos lecturas usando representantes cualesquiera sin que cambie el resto final? ¿Qué propiedad ilustra? | Cambiar a por a+6k y b por b+6l cambia la suma en 6(k+l). El resto se conserva. La equivalencia módulo seis es compatible con la suma y define una congruencia de esa estructura.
@computacion-cientifica
Una simulación calcula 1,32, 1,08 y 1,02 al refinar sucesivamente el paso a la mitad. Si domina un error Chᵖ, estima el orden sin conocer el valor exacto. | Las diferencias entre aproximaciones son 0,24 y 0,06. Su cociente 4 aproxima 2ᵖ, por lo que p≈2. La estimación depende de haber alcanzado el régimen de convergencia.
@sports--spin
Una pelota avanza hacia la derecha y gira de modo que, vista de lado, su superficie superior se mueve hacia la izquierda respecto a su centro. En el modelo usual del efecto Magnus, ¿hacia dónde se curva frente al caso sin giro? | Ese movimiento en la parte superior corresponde a giro antihorario en la vista indicada, o retroceso de la superficie superior. El producto del vector de giro por la velocidad apunta hacia arriba. La fuerza de Magnus añade una componente ascendente.
@neural--convolution
Un detector de bordes desliza el filtro [−1,0,1] sobre tres niveles consecutivos [2,5,9]. Si el programa usa la convención de correlación cruzada habitual en redes, ¿qué respuesta produce y qué indica su signo? | El producto escalar es −2+0+9=7. El signo positivo indica que el valor del extremo derecho supera al del izquierdo en esa ventana.
`);
