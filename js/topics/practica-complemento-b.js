// Las concentraciones y respuestas de farmacología pertenecen a modelos de aula.
export const complementoB = {};
function ejercicios(texto) {
  return texto.trim().split('\n').filter(Boolean).map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    return {pregunta, solucion};
  });
}
function curso(id, relatos, calculos) {
  complementoB[id] = {verbales: ejercicios(relatos), formales: ejercicios(calculos)};
}

curso('drugs--binding', `
Dos piezas de una maqueta encajan geométricamente igual. Una orienta dos cargas del mismo signo frente a frente y la otra coloca cargas opuestas. ¿Qué distingue el modelo electrostático en esos contactos? | A igual distancia y entorno, las cargas opuestas se atraen y las iguales se repelen. El encaje geométrico por sí solo no describe toda la interacción.
En una animación, una molécula encaja en un bolsillo, pero antes de unirse debe perder interacciones favorables con el agua. ¿Por qué contar únicamente los contactos finales puede exagerar la unión? | Hay que comparar estados completos antes y después. Perder interacciones con el disolvente cuesta energía libre y puede compensar parte de las interacciones nuevas. `, `
La contribución de contactos en un modelo vale −8 unidades y la reorganización suma +3. ¿Cuál es el cambio neto? | −8+3=−5 unidades para la suma de esos términos.
En una unión reversible 1:1, R+L⇌RL, se tienen 7 sitios libres y 3 ocupados. Calcula la fracción de sitios ocupados. | Hay 10 sitios y 3 están ocupados. La fracción es 0,3.
Un modelo exige un donante y un aceptor para formar un puente de hidrógeno entre dos grupos. ¿Basta con enfrentar dos grupos que solo puedan actuar como aceptores? | No. Falta un donante para ese contacto del modelo.
Dos configuraciones compatibles tienen energías libres de unión −12 y −9 kJ/mol bajo la misma referencia. ¿Qué diferencia favorece a la primera? | La primera está 3 kJ/mol por debajo de la segunda: −12−(−9)=−3 kJ/mol.
En un modelo de un solo sitio, ¿cuántas moléculas de ligando requieren 60 receptores ocupados si cada complejo contiene una sola? ¿Implica eso que solo haya 60 ligandos en la muestra? | Los complejos contienen 60 ligandos en total. También puede haber ligandos libres. `);

curso('drugs--affinity', `
En un simulador de unión simple, el ligando A tiene Kd=2 unidades y B tiene Kd=8. A igual concentración libre de 2, ¿cuál ocupa más receptores? | Con θ=L/(L+Kd), A ocupa 2/4=0,5 y B ocupa 2/10=0,2.
Una gráfica de equilibrio alcanza la mitad de ocupación a una concentración libre de 6 unidades. ¿Qué parámetro se lee directamente en ese punto? | En el modelo de un único tipo de sitio independiente, Kd=6 unidades de concentración.
Una exposición muestra dos tubos con igual concentración total de ligando pero distinta concentración libre. ¿Qué valor debe introducirse en θ=L/(L+Kd)? | La concentración libre en equilibrio. Parte del ligando total puede encontrarse unido.
Un modelo presenta 200 sitios idénticos y predice θ=0,75. ¿Cuál es el número medio de sitios ocupados y qué significa «medio»? | 200×0,75=150. Es el promedio esperado para el conjunto; pueden existir fluctuaciones.
Una unión alcanza el equilibrio más deprisa que otra. Un estudiante concluye que necesariamente tiene menor Kd. ¿Es suficiente esa observación? | No. La afinidad de equilibrio depende del cociente entre las constantes de salida y entrada en el modelo simple. La rapidez por sí sola no determina ese cociente. `, `
Para L=3Kd calcula θ=L/(L+Kd). | θ=3/(3+1)=3/4.
Despeja L/Kd a partir de θ=L/(L+Kd), para 0<θ<1. | θKd=L(1−θ), por lo que L/Kd=θ/(1−θ).
A una concentración libre de 12 se observa θ=0,8. Calcula Kd en las mismas unidades. | Kd=L(1−θ)/θ=12×0,2/0,8=3.
La concentración aumenta de Kd a 2Kd. ¿Se duplica la ocupación? | Pasa de 1/2 a 2/3. El aumento relativo es (2/3)/(1/2)=4/3 y no un factor dos.
Si kon=4 unidades de concentración⁻¹·s⁻¹ y koff=0,2 s⁻¹, halla Kd=koff/kon. | 0,2/4=0,05 unidades de concentración. Los factores de tiempo se cancelan.
Para Kd positivo, muestra que θ aumenta al aumentar L y permanece por debajo de uno para cualquier L finito no negativo. | La derivada es Kd/(L+Kd)²>0 y el denominador L+Kd siempre supera al numerador L. `);

curso('drugs--dose', `
En una simulación sin respuesta basal, A llega a 80 unidades y B a 50. Ambas curvas llegan a su propia mitad con la misma concentración. ¿Qué propiedad distingue a A? | Mayor eficacia máxima en ese modelo. La concentración de semirrespuesta es idéntica.
Un equipo dibuja concentraciones 1, 10 y 100 a distancias horizontales iguales. ¿Qué escala utiliza y por qué las diferencias absolutas no son iguales? | Una escala logarítmica. Cada paso multiplica por diez, aunque las diferencias sean 9 y 90.
Una curva parte de 10 unidades basales y se estabiliza en 70. ¿Qué lectura representa la mitad del incremento sobre la basal? | El incremento máximo es 60. Su mitad es 30 y la lectura total correspondiente es 40.
En una pantalla, una curva alcanza media respuesta a 2 unidades y otra a 8, con el mismo máximo. ¿Qué relación de concentraciones se observa para ese objetivo? | La segunda requiere cuatro veces la concentración de la primera para alcanzar su semirrespuesta.
Una exposición compara dos curvas solo a una concentración baja y una da mayor señal. ¿Basta esa observación para establecer sus dos máximos? | No. Curvas con distintos máximos y distintas posiciones pueden cruzar esa zona. Hay que observar su aproximación a la meseta.
Un registro de aula tiene respuesta 24 sobre un máximo de 60 con basal cero. ¿Qué porcentaje del máximo representa? | 24/60=0,40, el 40 %.
Una preparación ficticia muestra igual ocupación de receptores con dos ligandos pero distinta respuesta final. ¿Se contradicen las observaciones? | No. La ocupación describe unión y la respuesta incluye la activación del sistema; los ligandos pueden tener eficacias distintas. `, `
En el modelo E=100C/(4+C), calcula E cuando C=4. | E=400/8=50 unidades.
Para E=Emax·C/(EC₅₀+C), encuentra C cuando E=Emax/4. | 1/4=C/(EC₅₀+C) lleva a EC₅₀=3C. Así C=EC₅₀/3.
Una curva ideal de Hill tiene E/Emax=C²/(K²+C²). Calcula la fracción de respuesta a C=2K. | 4/(1+4)=4/5.
Dos curvas con coeficiente de Hill positivo usan K en Cⁿ/(Kⁿ+Cⁿ). Demuestra que K localiza la semirrespuesta para cualquier n. | Al sustituir C=K, el numerador es Kⁿ y el denominador 2Kⁿ. El cociente es 1/2.
En una gráfica de log₁₀C, la semirrespuesta pasa de abscisa −7 a −6 usando la misma unidad de concentración. ¿Qué factor cambia en EC₅₀? | Aumenta por 10, porque 10⁻⁶/10⁻⁷=10.
En datos simulados, un umbral mediano de un efecto no deseado es 30 y el de respuesta estudiada es 5, en la misma escala. Calcula el cociente de índices y explica qué no resume. | El cociente es 30/5=6. Dos puntos medianos no describen la dispersión de las distribuciones ni su solapamiento.
Compara E(C) y E(2C) para E(C)=C/(K+C), K,C>0. ¿Puede E(2C) ser exactamente el doble? | E(2C)/E(C)=2(K+C)/(K+2C), estrictamente menor que 2 y mayor que 1. La saturación reduce el aumento relativo. `);

curso('drugs--lipinski', `
Una ficha docente usa estas banderas: masa mayor que 500, logP mayor que 5, más de 5 donantes o más de 10 aceptores. Para una molécula ficticia de masa 480, logP 5,4, 3 donantes y 8 aceptores, ¿cuántas se activan? | Una. Solo logP supera su umbral en la regla indicada.
Una investigadora descarta cualquier compuesto con una bandera de Lipinski alegando que jamás podría absorberse por vía oral. ¿Qué confunde? | Convierte una regularidad empírica en una prohibición universal. Las banderas orientan sobre propiedades y no determinan por sí solas el comportamiento.
En una maqueta, dos compuestos tienen igual masa y logP, pero distintos números de donantes de puentes de hidrógeno. ¿Son indistinguibles para la regla de cuatro criterios? | No necesariamente. El conteo de donantes es un criterio independiente que podría situarlos a lados distintos de su umbral.
Una hoja registra logP=2 para una especie neutra. ¿Qué reparto de concentraciones entre fase orgánica y agua representa si logP=log₁₀(Corg/Cagua)? | Corg/Cagua=100. Se compara la especie neutra en equilibrio bajo la definición dada.
Un panel compara el logP de la especie neutra con el reparto total medido a dos pH en un compuesto ionizable. ¿Por qué podrían no coincidir? | El reparto total incluye las formas presentes a ese pH. La proporción neutra e ionizada puede cambiar, mientras el logP descrito corresponde a la especie neutra.
Una base ficticia B y su forma protonada BH⁺ se encuentran en cantidades iguales en una disolución. ¿Qué fracción de ese par es neutra? | La mitad. Se cuenta B/(B+BH⁺)=1/2, sin inferir por ello una velocidad de absorción. `, `
Para un ácido monoprótico ideal, [A⁻]/[HA]=10^(pH−pKa). Halla la fracción neutra HA si pH=pKa+1. | La razón es 10 y la fracción HA es 1/(1+10)=1/11.
Dos moléculas neutras tienen logP de 1 y 3. Compara los coeficientes P de reparto. | La diferencia de dos unidades logarítmicas equivale a P₂/P₁=10²=100.
La regla docente marca más de 10 aceptores. Un modelo pasa de 9 a 11 aceptores sin cambiar los otros tres indicadores. ¿Cuántas banderas nuevas aparecen? | Una. Cruza el límite de aceptores y los otros indicadores permanecen iguales.
Para B+H⁺⇌BH⁺, se sabe que hay tres formas protonadas por cada forma neutra en promedio. Expresa la fracción protonada y la neutra. | Del total de cuatro partes, 3/4 son BH⁺ y 1/4 es B. `);

curso('drugs--pk', `
Un depósito virtual de trazador contiene 80 unidades y se vacía por eliminación de primer orden con semivida de dos horas, sin entradas. ¿Cuánto queda a las seis horas? | Tres semividas dejan 80/8=10 unidades.
En un simulador, la concentración cae de 16 a 8 y de 8 a 4 en intervalos iguales. ¿Qué distingue esa pauta de una eliminación de cantidad fija por intervalo? | Se mantiene la fracción eliminada, la mitad. Las cantidades perdidas son distintas, primero 8 y luego 4.
Dos registros de trazador empiezan con valores distintos y tienen la misma semivida en un modelo lineal sin entradas. ¿Cuándo alcanzan el 25 % de su valor inicial? | Los dos tras dos semividas. Se trata de una fracción relativa, independiente del valor inicial.
Una simulación recibe trazador a flujo constante hasta que la cantidad media se estabiliza. ¿Qué debe ocurrir con los flujos de entrada y salida en el equilibrio? | Deben ser iguales. La cantidad almacenada deja de cambiar aunque el trazador siga entrando y saliendo. `, `
Para C(t)=C₀e^(−kt), deduce la semivida. | Si C/C₀=1/2, entonces −kt=ln(1/2). Se obtiene t=ln2/k.
Tras dos intervalos de igual duración queda el 36 % del valor inicial. Si se conserva la misma fracción en cada intervalo, ¿cuál es? | f²=0,36 y f≥0, así que f=0,6.
Una concentración ideal cae de 12 a 3 en 8 unidades de tiempo. Calcula la semivida. | La razón es 1/4, equivalente a dos semividas. Cada semivida dura 4 unidades de tiempo.
El modelo dA/dt=u−kA tiene u y k positivos. Despeja la cantidad de equilibrio y comprueba la estabilidad del signo alrededor de ella. | A*=u/k. Por encima, dA/dt<0; por debajo, dA/dt>0. El cambio apunta hacia el equilibrio.
Un trazador ficticio sigue C=C₀·2^(−t/T). Compara el tiempo para pasar del 100 % al 50 % con el tiempo para pasar del 50 % al 25 %. | Ambos tramos reducen C por un factor dos y duran T. No se pierde la misma cantidad absoluta. `);

curso('drugs--inhibitors', `
En una simulación de inhibición competitiva ideal aumenta el sustrato hasta valores muy grandes. ¿Qué propiedad del límite de velocidad distingue este modelo? | A concentración de inhibidor fija, la velocidad se aproxima al mismo Vmax que sin inhibidor, aunque haga falta más sustrato.
Una animación muestra una enzima ocupada transitoriamente por una molécula. Otra animación la muestra inactivada incluso después de retirar la molécula libre. ¿Por qué no se interpretan igual los dos dibujos? | La primera unión puede ser reversible. Una modificación irreversible mantiene inactivas las moléculas afectadas aun sin inhibidor libre. `, `
En Km,ap=Km(1+I/Ki), toma Km=3 e I=2Ki. Calcula Km,ap. | El factor es 1+2=3, por lo que Km,ap=9 en las mismas unidades de concentración.
Si Km,ap/Km=1,5 en el modelo competitivo, despeja I/Ki. | Al restar uno queda I/Ki=0,5.
Una preparación ideal conserva la mitad de su enzima activa y cada molécula activa mantiene el mismo recambio máximo. ¿Cómo cambia Vmax total? | Vmax es proporcional a la cantidad de enzima activa. Disminuye a la mitad.
En v=Vmax S/(Km,ap+S), ¿qué valor de S da v=Vmax/2? | Al igualar y simplificar se obtiene S=Km,ap. `);

curso('drugs--discovery', `
Un ejercicio de cribado ficticio parte de 500 objetos y marca 20 en una primera prueba. Cinco repiten el resultado al confirmarlo. ¿Qué fracción de los marcados se confirma? | 5/20=25 %. El denominador son los 20 marcados en la primera prueba.
Dos ensayos de una biblioteca de moléculas ficticias dan resultados distintos. Uno tenía señal incluso en los controles sin molécula. ¿Qué pregunta debe resolverse antes de interpretar el hallazgo? | Si existe señal de fondo o un artefacto de medida. Hay que comparar el resultado con los controles correspondientes.
Una candidata ficticia muestra unión en un modelo aislado y un estudiante la declara medicamento eficaz. ¿Qué inferencia queda sin demostrar? | La unión aislada no establece por sí sola respuesta funcional, seguridad ni eficacia en una población. Esas preguntas requieren evidencias distintas.
En una colección, A y B difieren a la vez en tres rasgos y B da mayor señal. ¿Permite ese par identificar qué rasgo causó la diferencia? | No. Los tres cambios están confundidos. Comparaciones controladas que separen los rasgos serían más informativas.
Un diagrama de investigación presenta una fase de confirmación, otra de caracterización y una tercera de evaluación clínica. ¿Por qué un resultado positivo en la primera no equivale a haber superado las otras? | Cada fase aborda preguntas y criterios distintos. Confirmar una señal no responde por adelantado a las preguntas posteriores. `, `
Un proceso abstracto conserva 1/5 de los elementos en la primera etapa y 1/4 de los que llegan a la segunda. ¿Qué fracción inicial supera ambas? | (1/5)(1/4)=1/20.
De 40 indicios positivos confirmados por una prueba de referencia, 30 dieron positivos en una prueba inicial. Calcula la sensibilidad observada de la prueba inicial en ese conjunto. | Hay 30 positivos detectados de 40 positivos reales según la referencia. La sensibilidad es 75 %.
Una prueba clasifica 60 elementos como positivos y la referencia confirma 45 de ellos. ¿Qué proporción de las clasificaciones positivas fue correcta? | 45/60=0,75, el valor predictivo positivo observado.
En un esquema con tres etapas, las probabilidades condicionales de avanzar son 1/2, 1/2 y 1/2. Entre 80 elementos, ¿cuántos finales se esperan bajo ese modelo? | Se espera que pase la fracción (1/2)³=1/8, es decir, 10 elementos. Es una esperanza, no un recuento garantizado.
Una medida de señal se duplica tanto en la muestra como en el control de fondo. ¿Se duplica necesariamente la razón muestra/control? | No. Para control distinto de cero, (2M)/(2C)=M/C. La razón permanece igual. `);

curso('imf--dissolving', `
Una gota de aceite agitada con agua forma gotitas visibles y luego dos capas. ¿Qué observación impide llamar automáticamente disolución molecular a la mezcla recién agitada? | Las gotas corresponden a una fase dispersa. La separación posterior en capas concuerda con una mezcla heterogénea, aunque temporalmente se vea uniforme a simple vista.
Dos recipientes de agua a igual temperatura reciben cantidades distintas del mismo soluto. Uno conserva sólido al llegar al equilibrio. ¿Qué indica si queda disolvente líquido? | La fase líquida está saturada respecto a ese sólido en esas condiciones. Agregar más soluto no aumenta necesariamente su concentración disuelta.
Un taller compara un líquido polar y otro apolar para disolver una sustancia muy apolar. ¿Qué predicción razonable ofrece la regla de afinidad y por qué no es una certeza? | Como primera aproximación se esperaría mayor afinidad con el líquido apolar. La solubilidad real depende del balance energético y entrópico completo.
Un sobre contiene 8 g de soluto y la solubilidad es 5 g por 100 g de agua a la temperatura del ensayo. Se añaden los 8 g a 100 g de agua. ¿Qué masa máxima queda disuelta en equilibrio? | Como máximo 5 g. Si no hay otras fases o reacciones, quedan unos 3 g de sólido.
Una maqueta representa una molécula de jabón con cabeza polar y cola apolar. ¿Qué orientación es coherente en la superficie de una gota de aceite rodeada de agua? | Las colas se orientan preferentemente hacia el aceite y las cabezas polares hacia el agua, lo que favorece el contacto de cada región con su entorno.
Un estudiante observa que triturar un sólido hace que desaparezca antes en agua. ¿Demuestra esa observación que cambió su solubilidad de equilibrio? | No. Una superficie mayor puede acelerar la disolución. Para comparar la solubilidad habría que medir el estado final a igual temperatura. `, `
Una disolución contiene 6 g de soluto y 54 g de disolvente. Calcula la fracción másica. | La masa total es 60 g y la fracción de soluto es 6/60=0,10.
La solubilidad vale 12 g por 100 g de agua. ¿Cuánto soluto admite como máximo una muestra de 250 g de agua a la misma temperatura? | 12×2,5=30 g si se mantiene el equilibrio indicado.
Una fase acuosa y otra orgánica tienen concentraciones de equilibrio 2 y 6 unidades para un soluto. Calcula K=Corg/Caq y distingue ese cociente del de las cantidades totales. | K=6/2=3. El reparto de cantidades depende también de los volúmenes respectivos.
En dos fases de igual volumen, sin reacción, Corg=3Caq. ¿Qué fracción de soluto se encuentra en la fase orgánica? | Las cantidades guardan proporción 3:1. En la fase orgánica queda 3/4 del total.
Una disolución de 20 g al 10 % en masa recibe 5 g de agua y no pierde soluto. Halla la nueva fracción másica de soluto. | Hay 2 g de soluto en 25 g de mezcla: 2/25=0,08.
Para disolución en unas condiciones, ΔG=ΔH−TΔS. Si ΔH>0 y ΔS>0, ¿qué condición hace ΔG<0? | TΔS debe superar ΔH. A parámetros constantes se requiere T>ΔH/ΔS, usando unidades compatibles.
En dos sólidos con igual composición química cambian las estructuras cristalinas. ¿Basta la polaridad molecular para garantizar a ambos la misma solubilidad? | No. El coste de separar las unidades del sólido depende también de la estructura de la red. `);

curso('imf--distillation', `
En un diagrama de equilibrio, un líquido tiene fracción molar 0,35 de A y su vapor 0,55. ¿Qué composición tendrá el líquido recogido si se condensa íntegramente esa pequeña muestra de vapor? | 0,55 de A, suponiendo que no se pierde materia ni ocurre otra separación. La muestra condensada está enriquecida en A.
Una alumna identifica el componente más volátil con el que aparece en mayor proporción en el recipiente inicial. ¿Qué comparación debería hacer para juzgar la volatilidad relativa? | Comparar su proporción en el vapor con su proporción en el líquido en equilibrio. La abundancia inicial por sí sola no determina la volatilidad.
En una maqueta de columna, el vapor y el líquido de una composición concreta tienen la misma proporción de A. ¿Qué pasa con el enriquecimiento al repetir esa etapa en esas condiciones? | No cambia la composición en ese punto. Es el comportamiento característico de un azeótropo para una mezcla binaria a la presión considerada.
Una bandeja ideal contiene 10 mol de una mezcla al 40 % molar de A. Se retiran 2 mol de vapor con 70 % de A. ¿Qué fracción de A queda entre los 8 mol restantes? | Al principio había 4 mol de A. Salen 1,4, quedan 2,6. La fracción es 2,6/8=0,325.
Un termómetro del laboratorio indica la temperatura de ebullición pero se desconoce la presión del ensayo. ¿Por qué es arriesgado identificar el líquido solo con ese número? | La temperatura de ebullición depende de la presión y distintas sustancias o mezclas pueden dar lecturas similares.
Un museo compara evaporación y ebullición. ¿Por qué una muestra de agua puede perder masa antes de que aparezcan burbujas en su interior? | La evaporación ocurre en la superficie incluso por debajo de la temperatura de ebullición.
Dos mezclas ideales presentan diferencias muy pequeñas o muy grandes entre la composición del vapor y del líquido. En igualdad de lo demás, ¿cuál se separa menos en una etapa? | La de diferencias pequeñas. Condensar ese vapor cambia poco la composición respecto del líquido de partida. `, `
Con presiones de vapor puras 80 y 20 kPa y fracción líquida xA=0,5, usa la ley de Raoult ideal para calcular la presión total. | pA=40 y pB=10 kPa. La presión total es 50 kPa.
Si pA=30 kPa y la presión total vale 50 kPa, calcula yA en un vapor ideal. | yA=pA/P=30/50=0,60.
Para una mezcla binaria ideal con volatilidad relativa α, y=αx/[1+(α−1)x]. Calcula y con α=2 y x=0,25. | El numerador es 0,50 y el denominador 1,25. Sale y=0,40.
Sustituye α=1 en y=αx/[1+(α−1)x]. ¿Qué predice para cualquier x? | y=x. El modelo no separa los componentes por vaporización en equilibrio cuando tienen igual volatilidad.
Un balance de mezcla da F=D+B y Fz=DxD+BxB. Con F=10, D=4, z=0,5 y xD=0,8, calcula xB. | B=6. Quedan 5−3,2=1,8 unidades de A, así que xB=1,8/6=0,30.
La línea y=x se cruza con la curva de equilibrio en un punto interior de un diagrama binario. ¿Qué condición cumple la composición en ese punto? | Ambas fases tienen la misma fracción molar del componente. La composición interior es azeotrópica en esas condiciones.
Decide si una composición líquida xA=0,30 y una de vapor yA=0,60 son suficientes para determinar cuántos moles de vapor hay. | No. Las fracciones fijan proporciones dentro de cada fase. Hace falta un balance adicional de materia, como cantidad total y composición global. `);

curso('gravity--cannonball', `
En una animación de un mundo esférico sin atmósfera, una cápsula en órbita circular apaga sus motores. ¿Por qué no sigue una recta en el sistema centrado en el planeta? | Continúa sometida a gravedad. Su velocidad es tangente y la aceleración apunta hacia el centro, de modo que cambia la dirección del movimiento.
Dos pequeñas lunas de masas distintas recorren órbitas circulares del mismo radio alrededor de un planeta mucho más masivo. ¿Cuál necesita más rapidez orbital? | Las dos tienen la misma rapidez en este modelo. La masa de la luna se cancela al igualar gravedad y aceleración centrípeta.
Una pantalla dibuja una cápsula al doble de distancia del centro de un planeta que otra. ¿Qué fracción de la aceleración gravitatoria de la cápsula interior experimenta la exterior? | Un cuarto. La aceleración gravitatoria GM/r² varía con el inverso del cuadrado del radio.
En una maqueta se dice que los ocupantes de una cápsula en órbita flotan porque «allí no llega la gravedad». ¿Qué observación del propio movimiento contradice esa explicación? | La órbita se curva. Cápsula y ocupantes aceleran juntos en caída libre y por eso no se apoyan de manera sostenida contra el suelo del vehículo. `, `
Iguala v²/r y GM/r² para una órbita circular y despeja v. | Multiplicar por r deja v²=GM/r. La rapidez es √(GM/r).
Para un planeta de radio R y gravedad superficial g, expresa la rapidez circular ideal al radio R empleando g y R. | De g=GM/R² se obtiene GM=gR². Al sustituir en v²=GM/R queda v=√(gR).
Al pasar de una órbita circular de radio r a otra de radio 4r alrededor del mismo cuerpo, compara las energías cinéticas por unidad de masa. | v²/2=GM/(2r). La energía cinética específica en la segunda es un cuarto de la primera. `);

curso('gravity--kepler', `
Un observatorio sigue dos planetas alrededor de la misma estrella. Uno tiene semieje mayor cuatro veces superior al del otro. ¿Qué relación de períodos espera el modelo kepleriano? | T∝a^(3/2), por lo que T₂/T₁=4^(3/2)=8.
En una órbita elíptica una sonda barre la misma área en dos intervalos de igual duración, uno cerca y otro lejos de la estrella. ¿Dónde tiene mayor rapidez al comparar los ápsides? | Cerca de la estrella. En ambos ápsides la velocidad es perpendicular al radio y la velocidad areolar es rv/2; un radio menor exige mayor rapidez.
Una lámina dibuja el Sol en el centro geométrico de una elipse visiblemente alargada. ¿Cómo corregirías el dibujo conforme a la primera ley? | Sitúa el Sol en uno de los focos. El centro y los focos coinciden en el caso circular. `, `
Con T²/a³ constante, un período aumenta por un factor 27. ¿Por qué factor crece a? | a∝T^(2/3). El factor es 27^(2/3)=9.
Un planeta tiene radios de periastro y apoastro 2 y 8 unidades. Calcula su semieje mayor. | Los dos radios extremos suman el eje mayor. a=(2+8)/2=5.
En una órbita kepleriana se barren 12 unidades de área en 3 días. ¿Cuántas se barren en los 5 días siguientes? | La velocidad areolar es constante e igual a 4 unidades de área por día. Se barren 20. `);

curso('gravity--escape', `
En un planetario se comparan dos mundos esféricos con la misma masa y radios R y 4R. Desde la superficie del mayor, ¿cómo es la rapidez de escape respecto del menor? | Es la mitad porque vesc=√(2GM/R) y la masa es la misma.
Una animación muestra un objeto con rapidez de escape exacta y sin rozamiento ni más propulsión. ¿Tiene que llegar al infinito con rapidez distinta de cero? | No. En el modelo de dos cuerpos, la energía total específica es cero. La rapidez tiende a cero al aumentar la distancia sin límite.
Una estudiante compara la rapidez de escape de dos objetos de masas distintas desde el mismo lugar, despreciando sus efectos en el campo. ¿Influye su masa en ese umbral? | No. Tanto la energía cinética como la potencial gravitatoria son proporcionales a su masa y ese factor se cancela. `, `
Demuestra que vesc/vcirc=√2 al comparar en el mismo radio de un campo newtoniano. | Divide √(2GM/r) entre √(GM/r). Todos los demás factores se cancelan.
Para v=vesc/2 en un radio r, calcula la energía mecánica específica ε=v²/2−GM/r. | v²=GM/(2r), por lo que ε=GM/(4r)−GM/r=−3GM/(4r).
En un mundo con masa y radio ambos multiplicados por tres, ¿qué pasa con la rapidez de escape superficial? | Se mantiene porque el cociente M/R no cambia.
En ε=v²/2−GM/r, ¿qué condición energética corresponde a una trayectoria capaz de alcanzar distancias arbitrarias en el modelo ideal sin colisión? | Se requiere ε≥0. En el infinito el potencial tiende a cero y la energía cinética específica no puede ser negativa. `);

curso('gravity--satellites', `
Un satélite completa dos vueltas en 6 horas. Suponiendo órbita circular uniforme, ¿qué ángulo recorre en 45 minutos? | Cada vuelta dura 3 horas. Los 45 minutos son un cuarto del período y corresponden a 90°.
Una maqueta presenta una órbita circular de período igual al de rotación planetaria, pero inclinada respecto al ecuador. ¿Se ve el satélite siempre en el mismo punto del cielo desde una estación fija? | No en general. Para ser estacionario sobre un punto del ecuador también se requiere órbita ecuatorial, circular y en el sentido de rotación. `, `
Para una órbita circular, combina v=2πr/T con v²=GM/r y despeja T². | 4π²r²/T²=GM/r implica T²=4π²r³/(GM).
En torno al mismo planeta, un satélite circular tiene un período ocho veces mayor. Calcula el cociente de radios y el de rapideces, exterior respecto de interior. | De T∝r^(3/2) resulta r₂/r₁=4. De v∝1/√r resulta v₂/v₁=1/2. `);

curso('thermochem--calorimetry', `
En un calorímetro ideal, 100 g de agua aumentan su temperatura 3 °C. Con c=4,18 J/(g·°C), ¿qué energía gana el agua? | q=100×4,18×3=1254 J. El signo es positivo para el agua.
Una muestra caliente se enfría y cede 900 J a un sistema aislado formado por el agua y el recipiente. El agua gana 720 J. ¿Cuánto gana el recipiente? | Por conservación de energía, el recipiente gana los 180 J restantes. `, `
Un cuerpo recibe 600 J y su temperatura sube 4 K sin cambio de fase. Halla su capacidad calorífica. | C=q/ΔT=150 J/K.
Para m=50 g, c=0,8 J/(g·K) y ΔT=−6 K, calcula q. | q=50×0,8×(−6)=−240 J. El cuerpo cede calor.
Si el mismo calor calienta dos masas del mismo material en condiciones idénticas y una tiene el triple de masa, compara los aumentos de temperatura. | ΔT=q/(mc). La masa triple experimenta un tercio del incremento de la otra.
Un calorímetro absorbe 2,4 kJ al avanzar 0,020 mol de reacción a presión constante sin otras pérdidas. ¿Cuál es la entalpía molar de reacción inferida? | La reacción cede 2,4 kJ. ΔH≈−2,4/0,020=−120 kJ por mol de reacción tal como se ha escrito. `);

curso('thermochem--formation', `
Una tarjeta enumera ΔHf°(A)=−40 y ΔHf°(B)=−90 kJ/mol para dos formas ficticias de la misma composición. ¿Qué entalpía estándar corresponde a A→B? | Se toma formación del producto menos la del reactivo: −90−(−40)=−50 kJ/mol.
En un cartel, el elemento X está en su estado estándar de referencia y X* es otro alótropo. ¿Deben tener ambos entalpía estándar de formación nula? | Solo el estado de referencia tiene cero por convenio. El otro alótropo puede tener una entalpía de formación distinta.
Un balance escrito para A→2B usa ΔHf°(A)=−100 y ΔHf°(B)=−70 kJ/mol. ¿Por qué sería incorrecto restar −70 y −100 una sola vez? | Se forman dos moles de B por mol de reacción. El balance es 2(−70)−(−100)=−40 kJ por mol de reacción. `, ``);

curso('thermochem--gibbs', `
Un modelo de transformación a presión y temperatura constantes tiene ΔH=12 kJ/mol y ΔS=50 J/(mol·K). A 300 K, ¿qué signo tiene ΔG y qué no dice sobre la rapidez? | TΔS=15 kJ/mol. ΔG=12−15=−3 kJ/mol, favorable termodinámicamente en esas condiciones. La velocidad depende además de las barreras cinéticas. `, ``);

curso('thermochem--coupling', `
Dos pasos de un ciclo didáctico tienen ΔG=+9 y −15 kJ/mol y ocurren una vez cada uno en una transformación acoplada. ¿Cuál es el balance? | +9−15=−6 kJ por mol de transformación global.
Una estudiante suma en el papel una reacción favorable que ocurre en un recipiente y otra desfavorable que no interactúa con la primera. ¿Basta la suma para que avance la segunda? | No. La suma formal permite calcular una energía global, pero hace falta un mecanismo físico o químico que vincule ambos procesos.
Un modelo molecular representa A→B con ΔG=+4 y B→C con ΔG=−10 kJ/mol. ¿Qué especie deja de figurar en la reacción neta y qué ΔG queda? | B se produce y luego se consume. Queda A→C, con ΔG=−6 kJ/mol.
Un proceso de transporte ideal exige 11 kJ por mol de ciclos y cada evento auxiliar aporta 4 kJ por mol de eventos. ¿Qué número entero mínimo haría negativo el balance por ciclo? | Tres eventos aportan 12 kJ; con dos solo serían 8. El balance con tres es 11−12=−1 kJ/mol de ciclos.
En un simulador, el paso que impulsaba una transformación pasa de −18 a −7 kJ/mol por cambios de condiciones. El paso acoplado requiere +10. ¿Sigue favorecida la dirección global? | Antes el total era −8 y ahora es +3 kJ/mol. Bajo las nuevas condiciones la dirección escrita ya no tiene ΔG negativo.
Una máquina ideal acopla un paso químico favorable de −14 kJ por ciclo molar a una tarea reversible que requiere +14. ¿Qué margen termodinámico neto queda? | El total es cero. No hay margen de energía libre para sostener un avance neto disipativo en esa dirección.
Un diagrama cancela una molécula intermedia aunque interviene con coeficiente dos en un paso y uno en el otro. ¿Qué revisarías en el balance? | Solo se puede cancelar la cantidad producida y consumida por igual. Deben ajustarse los coeficientes o conservarse la cantidad neta en la ecuación global. `, `
Una reacción se escribe al revés. Si su ΔG en el sentido original es −8 kJ/mol, halla el valor en el inverso a iguales estados. | Cambia el signo y pasa a +8 kJ/mol.
Si multiplicas por tres todos los coeficientes estequiométricos de un proceso con ΔG=−5 kJ por mol de reacción escrita, ¿cuál es el valor para la nueva reacción? | −15 kJ por mol de la nueva reacción, que representa el triple de transformación.
Para ΔGtotal=a−nb con a,b positivos, despeja la condición sobre el entero n que asegura un balance estrictamente negativo. | Se necesita n>a/b. El menor entero válido es la parte entera de a/b más uno.
Un ciclo retorna exactamente al estado inicial tras tres etapas con cambios ΔG de −3, +8 y x. Determina x. | La energía libre es función de estado. El balance del ciclo es cero, así que −3+8+x=0 y x=−5.
Dos pasos tienen constantes de equilibrio K₁=4 y K₂=0,5. Si sus reacciones se suman, calcula Kglobal. | Las ΔG° se suman y Kglobal=K₁K₂=2. `);

curso('markov--matrices', `
Una biblioteca modela días tranquilos T y concurridos C. Desde T pasa a C con probabilidad 0,3 y desde C permanece en C con 0,6. Si hoy ambos estados son igual de probables, ¿qué probabilidad asigna a C mañana? | 0,5×0,3+0,5×0,6=0,45.
Una pantalla usa vectores fila. La fila del estado A es (0,2; 0,5; 0,3) para destinos A,B,C. Si 100 fichas empiezan en A, ¿qué reparto esperado habrá después de un paso? | Se esperan 20 en A, 50 en B y 30 en C. La suma sigue siendo 100. `, ``);

curso('markov--settle', `
Un semáforo de juguete alterna sin excepción entre dos colores. Empieza en rojo. ¿Se estabiliza su distribución a un solo instante tras muchos pasos? | No. Sigue alternando entre rojo seguro y el otro color seguro. Su promedio temporal sí puede asignar la mitad a cada color.
Dos salas cerradas contienen fichas que se mueven dentro de su sala pero nunca pasan de una a otra. ¿Puede el movimiento interno borrar la información del número inicial de fichas de cada sala? | No. Las masas totales de las dos clases cerradas se conservan.
Un juego elige al inicio izquierda o derecha al azar con probabilidades iguales y desde entonces alterna de lado. ¿Puede la distribución permanecer fija aunque cada ficha cambie de lado? | Sí. La distribución (1/2,1/2) es estacionaria: las dos mitades simplemente intercambian lados. `, ``);

curso('markov--absorbing', `
En un juego se sale del tablero con probabilidad 0,25 en cada turno mientras se permanezca dentro y no se regresa. ¿Cuántos turnos se esperan hasta salir? | La espera geométrica de parámetro 0,25 tiene media 1/0,25=4 turnos, contando el de salida.
Una ruta empieza en A, pasa obligatoriamente a B y desde B acaba en meta al paso siguiente con probabilidad 1/2 o regresa a B. ¿Qué espera total predice? | Desde B se necesitan 2 pasos en promedio. Desde A hay un paso adicional, así que se esperan 3. `, `
Un estado tiene Pii=1 en una matriz estocástica por filas. ¿Qué valores tienen las demás entradas de su fila? | Todas son cero, dada la no negatividad y que la fila suma uno. El estado es absorbente.
Con probabilidad de absorción por paso p=0,2 constante, calcula la probabilidad de seguir sin absorber tras tres pasos. | Se necesitan tres permanencias: 0,8³=0,512.
Un estado transitorio lleva en un paso a dos estados absorbentes con probabilidades 0,3 y 0,7. ¿Qué distribución hay dos pasos después si se empezó en el transitorio? | Las masas siguen en esos estados con probabilidades 0,3 y 0,7. Permanecen tras la absorción.
Una ecuación de primer paso da t=1+0,6t. ¿Qué t la resuelve y qué representa el 1? | t=1/0,4=2,5. El 1 cuenta el paso que se da sea cual sea el destino.
Una cadena tiene un estado absorbente pero también un ciclo cerrado disjunto. ¿Implica la existencia del absorbente que toda trayectoria llegue a él? | No. Un inicio en el ciclo cerrado no puede salir de él. `);

curso('markov--pagerank', `
En una maqueta web, la página A enlaza por igual a B y C. Si en un paso siguen enlaces 40 visitantes situados en A, ¿cuántos se esperan en cada destino por esta contribución? | Veinte en B y veinte en C. Es una expectativa del modelo de elección uniforme.
Un sitio no tiene enlaces de salida. ¿Qué problema crea para el paseo aleatorio si solo se permite seguir enlaces y cómo lo resuelve un salto uniforme? | No se puede formar una distribución de salidas siguiendo enlaces. Repartir la posición siguiente uniformemente proporciona una fila válida.
Tres páginas se enlazan formando un ciclo dirigido y no reciben visitas externas. Un visitante empieza seguro en la primera. ¿Da el recorrido periódico una distribución instantánea convergente? | No. La masa rota entre páginas. El promedio temporal de un recorrido largo sí reparte aproximadamente un tercio por página.
Un buscador simulado usa probabilidad 0,85 de seguir enlaces y 0,15 de saltar de forma uniforme entre cinco páginas. ¿Cuánta probabilidad directa aporta la teleportación a una página dada en cada paso? | 0,15/5=0,03, además de lo que pueda aportar seguir enlaces.
Dos enlaces apuntan a la misma página. Uno proviene de una página muy visitada con muchas salidas y otro de una menos visitada con una sola salida. ¿Basta contar enlaces para comparar sus aportaciones? | No. La masa que aporta una página se reparte entre sus salidas y depende también de su propia probabilidad de visita. `, `
Un paso actualizado es p′=αpP+(1−α)u, con p y u distribuciones fila, P estocástica y 0≤α≤1. Demuestra que p′ suma uno. | Tanto pP como u suman uno. Al ponderarlas se obtiene α+(1−α)=1 y las entradas son no negativas. `);

curso('counting--permutations', `
Una exposición ordena cinco láminas distintas en una fila con la portada obligatoriamente primera. ¿De cuántas maneras se pueden colocar las otras? | Quedan cuatro posiciones para cuatro láminas distintas: 4!=24.
Una biblioteca alinea tres etiquetas A, A y B. ¿Cuántas palabras visualmente distintas puede formar si las A son indistinguibles? | AAB, ABA y BAA. Son 3!/2!=3. `, `
Calcula el número de listas ordenadas de longitud tres sin repetición tomadas de seis símbolos. | 6×5×4=120.
Para n≥1, demuestra n!=n(n−1)! contando el primer puesto de una fila. | Hay n opciones para el primero. Para cada elección se pueden ordenar los n−1 restantes de (n−1)! maneras. `);

curso('counting--pascal', `
Una ruta sobre una cuadrícula requiere tres pasos al este y dos al norte en cualquier orden. ¿Cuántos caminos mínimos hay? | Se eligen las dos posiciones de los pasos al norte entre cinco. C(5,2)=10.
En una fila del triángulo de Pascal aparecen juntos 10 y 15. ¿Qué número se escribe entre ambos en la fila de abajo? | Su suma, 25. Los caminos hacia esa casilla llegan por una de las dos superiores.
Una clase forma comisiones de tres personas entre seis. Separa las comisiones que incluyen a Ana de las que no. ¿Qué identidad se obtiene? | Con Ana se eligen dos entre cinco: 10. Sin Ana, tres entre cinco: 10. En total C(6,3)=C(5,2)+C(5,3)=20.
Una organizadora considera todos los subconjuntos posibles de cuatro voluntarios, incluido el vacío. ¿Qué suma de la fila de Pascal los cuenta? | 1+4+6+4+1=16. Cada término cuenta un tamaño distinto de grupo.
Un impresor desarrolla (x+y)⁵. ¿Cuántas elecciones de factores producen el término x³y²? | Hay que escoger dos de los cinco factores para tomar y. El coeficiente es C(5,2)=10. `, ``);

curso('counting--inclusion', `
En una feria hay 24 personas en el taller de dibujo, 17 en el de música y 8 en ambos. ¿Cuántas participan al menos en uno? | 24+17−8=33. Los ocho participantes comunes se habían contado dos veces.
Un fichero contiene 50 registros, 28 con correo y 35 con teléfono. Todos tienen al menos uno de los dos. ¿Cuántos tienen ambos? | 28+35−50=13.
Una encuesta a 80 personas encuentra 31 que leen A, 29 que leen B y 10 que leen ambas. ¿Cuántas no leen ninguna? | La unión tiene 31+29−10=50. Quedan 80−50=30.
Un almacén tiene tres etiquetas A,B,C con recuentos 8, 7 y 6. Las intersecciones por pares, incluyendo la triple, miden 3, 2 y 2; la triple mide 1. ¿Cuántos objetos tienen alguna etiqueta? | 8+7+6−3−2−2+1=15.
Una persona contó los números del 1 al 30 divisibles por 2 o por 5 y obtuvo 21 sumando 15 y 6. ¿Qué corrección falta? | Los múltiplos de 10 aparecen dos veces: 10, 20 y 30. El recuento correcto es 21−3=18. `, `
Para dos conjuntos finitos, deduce |A∩B| de |A|, |B| y |A∪B|. | Al despejar en |A∪B|=|A|+|B|−|A∩B| resulta |A∩B|=|A|+|B|−|A∪B|.
En la fórmula de inclusión-exclusión de tres conjuntos, ¿con qué multiplicidad final se cuenta un elemento de los tres? | Aparece tres veces al sumar tamaños, se resta tres veces por los pares y se añade una vez por la triple. El total es uno. `);

curso('statistics--correlation', `
Un sensor de temperatura guarda Celsius y otro guarda exactamente Fahrenheit para cada misma lectura. Si las temperaturas varían, ¿qué correlación lineal se espera aunque sus medias difieran? | +1. Fahrenheit es una transformación afín de pendiente positiva de Celsius. `, `
Si Y=5−2X y X tiene varianza positiva y finita, halla corr(X,Y). | La covarianza es −2Var(X) y la desviación de Y es dos veces la de X. El cociente normalizado es −1. `);

curso('statistics--simpson', `
Una academia A aprueba 9/10 en nivel inicial y 30/60 en avanzado. B aprueba 48/60 en inicial y 4/10 en avanzado. ¿Quién tiene mayor tasa por nivel y quién en conjunto? | A supera a B en ambos niveles: 90 % frente a 80 % y 50 % frente a 40 %. En conjunto A da 39/70 y B 52/70. B inscribió más estudiantes en el nivel con tasas altas.
Dos talleres presentan tasas del 80 % y el 40 % para casos fáciles y difíciles. ¿Qué tasa conjunta obtendría un taller que reciba tres casos fáciles por cada difícil? | (3×0,80+0,40)/4=0,70. La mezcla de dificultad fija los pesos.
Una inspectora compara dos centros tras asignar el mismo peso a dos categorías en ambos. En las dos categorías A tiene una tasa mayor. ¿Puede B ganar en esa comparación estandarizada? | No. Las dos diferencias favorables a A mantienen su signo al ponderarse con pesos positivos comunes.
Un periódico publica dos tasas por categoría, pero omite el número de observaciones en cada categoría. ¿Qué información falta para reconstruir la tasa global real? | Los denominadores o sus proporciones. La tasa total pondera cada categoría por su tamaño.
En un estudio, el orden entre dos programas cambia al agrupar edades. Una lectora afirma que el orden por edades es necesariamente causal. ¿Se sigue eso del cambio? | No. La inversión revela influencia de la composición. La interpretación causal requiere además conocer el diseño del estudio y posibles variables de confusión. `, `
Un total combina tasas 0,2 y 0,8 con pesos w y 1−w. Si la tasa total es 0,35, calcula w. | 0,2w+0,8(1−w)=0,35 da 0,6w=0,45 y w=0,75.
Demuestra que la media ponderada de dos tasas con pesos no negativos que suman uno queda entre ambas. | Para a≤b se escribe wa+(1−w)b=a+(1−w)(b−a), con 0≤1−w≤1. El incremento desde a está entre 0 y b−a.
A y B comparten las mismas tasas 0,9 y 0,3 en dos estratos, pero A pone 1/4 de su peso en el primero y B pone 3/4. Calcula la diferencia de sus tasas globales. | A=0,225+0,225=0,45 y B=0,675+0,075=0,75. La diferencia B−A es 0,30.
Si se duplican todos los éxitos y todos los totales de todos los estratos por igual, ¿cambia alguna tasa, incluida la global? | No. Cada cociente queda multiplicado por 2/2. Tampoco cambian los pesos relativos.
Con dos estratos de igual tamaño dentro de cada grupo, ¿puede una ventaja estricta de A en ambos convertirse en desventaja global? | No. En ambos grupos se usa el promedio simple de las dos tasas. La suma de dos ventajas positivas sigue siendo positiva. `);

curso('statistics--bias', `
Una biblioteca encuesta solo a quienes entran el lunes por la mañana y quiere hablar por todos los vecinos del barrio. ¿Qué problema puede persistir aunque reúna miles de respuestas? | El marco excluye a quienes no visitan la biblioteca en esa franja. Un gran tamaño no corrige por sí mismo el sesgo de cobertura.
En una encuesta por invitación aleatoria responden sobre todo quienes están muy satisfechos. ¿Por qué la selección aleatoria inicial no garantiza una estimación final sin sesgo? | La probabilidad de responder puede depender de la satisfacción. La muestra efectivamente observada deja de representar la distribución inicial. `, `
Un estimador tiene esperanza 12 para un parámetro verdadero de 10. Calcula su sesgo y explica si eso fija su varianza. | Sesgo=12−10=2. La diferencia de medias no informa sobre la dispersión de los resultados. `);

curso('trig--heights', `
Desde una ventana a 1,5 m sobre suelo llano se observa la copa de un árbol con elevación de 45°. La separación horizontal es 12 m. ¿Qué altura tiene el árbol? | La copa está 12 tan 45°=12 m sobre la ventana. La altura total es 13,5 m. `, `
En un triángulo rectángulo se mide una distancia horizontal d y una elevación α. Expresa el desnivel positivo. | Por definición, tan α=desnivel/d. Así, desnivel=d tan α.
Un desnivel mide 5 m y el ángulo de elevación tiene tan α=0,25. Halla la distancia horizontal. | d=5/0,25=20 m.
Se observa un punto 3 m por debajo con distancia horizontal 4 m. ¿Cuál es la longitud de la visual y qué razón da el seno del ángulo de depresión? | La visual mide 5 m por Pitágoras y el seno es 3/5.
Si la distancia horizontal se duplica manteniendo fijo el desnivel, ¿qué pasa con la tangente del ángulo de elevación? | Es desnivel/distancia, así que se reduce a la mitad. El ángulo no tiene por qué reducirse a la mitad.
Dos observadores alineados con el pie de una torre, a igual altura, ven su extremo con ángulos de 45° y 30°. ¿Cuál está más cerca y en qué razón están sus distancias d₃₀/d₄₅? | El de 45° está más cerca. Para el mismo desnivel h, d₃₀=h√3 y d₄₅=h, con razón √3. `);

curso('trig--bearings', ``, `
Un rumbo se mide desde el norte y en sentido horario. ¿Qué rumbo corresponde al oeste y cuál al suroeste? | Oeste son 270° y suroeste 225°.
Para distancia d y rumbo β medido desde el norte, expresa las componentes este y norte. | Este=d sen β y norte=d cos β, porque el ángulo se mide desde el eje norte.
Un desplazamiento de 10 unidades con rumbo 150° tiene ¿qué componentes este y norte? | Este=10 sen 150°=5 y norte=10 cos 150°=−5√3≈−8,66.
En un mapa plano, ¿qué rumbo de regreso corresponde a un desplazamiento con rumbo 325°? | Se suman 180° y se reduce módulo 360°. Resultan 145°.
Dos tramos de igual longitud d tienen rumbos 60° y 300°. Calcula la resultante. | Las componentes este se cancelan y las norte suman 2d cos 60°=d. La resultante apunta al norte y mide d.
Las componentes de un desplazamiento son este −3 y norte +3. Determina el cuadrante y el rumbo. | Apunta al noroeste con componentes de igual magnitud. El rumbo es 315°.
Dos rumbos son 355° y 8°. ¿Qué giro horario mínimo lleva del primero al segundo? | Se avanzan 5° hasta el norte y otros 8°: en total 13°. `);

curso('nim--stealing', `
En un juego de tablero finito sin empates, un profesor demuestra que el segundo jugador no puede tener estrategia ganadora. ¿Qué información adicional sobre la primera jugada ha obtenido? | En juego perfecto y determinista con información completa, el primero debe tener alguna estrategia ganadora. La demostración por sí sola puede no identificar cuál jugada inicia esa estrategia.
Una alumna propone usar robo de estrategia en un juego donde colocar una pieza propia adicional puede bloquear una victoria propia. ¿Qué premisa del argumento habitual debe revisar? | Necesita justificar que la jugada adicional es inocua. Si puede perjudicar, simular el papel del segundo tras una jugada extra deja de ser un argumento válido.
Una exposición de Hex distingue «hay estrategia ganadora para el primero» de «esta casilla concreta gana». ¿Por qué una demostración de la primera frase no certifica automáticamente la segunda? | La existencia cuantifica sobre alguna jugada y continuación favorables. Para la casilla concreta hace falta demostrar que todas las respuestas rivales admiten una continuación ganadora. `, `
¿Puede un juego permitir tablas y carecer de estrategia ganadora para ambos jugadores? ¿Qué paso del argumento sin empates dejaría entonces de valer? | Sí. Con tablas, excluir una victoria forzada del segundo no obliga a que el primero pueda forzar una victoria.
La negación de «toda primera jugada pierde contra alguna respuesta» se escribe ¿con qué orden de cuantificadores sobre jugada y respuesta? | «Existe una primera jugada para la que ninguna respuesta produce esa derrota». Se invierten los cuantificadores y se niega el predicado.
¿Qué contradicción surgiría si en un juego sin azar ni tablas ambos jugadores tuvieran una estrategia que garantizara ganar frente a cualquier rival? | Al enfrentar las dos estrategias cada una exigiría un ganador distinto para la misma partida determinada. No pueden ser simultáneamente ganadoras.
Distingue probar que una posición es ganadora de enumerar todas las jugadas ganadoras de esa posición. | Para la primera afirmación basta establecer que existe una continuación inicial que fuerza la victoria. La segunda debe clasificar cada jugada legal y justificar también las que se descartan. `);

curso('nim--grundy', ``, `
Una posición de un juego imparcial normal permite ir a posiciones de Grundy 0, 1 y 3. Halla su número de Grundy y el de su suma con otra posición cuyo valor es 2. | El menor entero no negativo ausente, mex{0,1,3}, es 2. La suma disyuntiva vale 2 XOR 2=0, una posición perdedora con juego perfecto. `);

curso('nim--fibonacci-nim', `
En una partida se acaba de retirar un grupo de tres fichas y quedan ocho. Si se permite retirar como máximo el doble de la jugada anterior, ¿puede el siguiente jugador terminar de inmediato? | No. Puede retirar entre una y seis; ocho excede el máximo. `, `
Escribe 12 como suma de números de Fibonacci no consecutivos tomando la lista 1,2,3,5,8,13,… | 12=8+3+1. Los índices elegidos no son consecutivos y el término más pequeño es 1.
En la apertura estándar de Fibonacci Nim está prohibido retirar toda la pila. Para 11 fichas, usa la regla de retirar el término menor de Zeckendorf cuando la pila no es un número de Fibonacci. | 11=8+3, con términos no consecutivos. La regla propone retirar 3 y dejar 8. `);

curso('spacetime--interval', `
En unidades con c=1, dos destellos están separados por Δt=5 y Δx=3, sin otras separaciones espaciales. ¿Qué tiempo propio mide un reloj inercial que viaje entre ambos eventos? | Con la convención s²=Δt²−Δx² se obtiene 25−9=16. El tiempo propio es √16=4 unidades.
Dos observadores asignan coordenadas distintas a los mismos chasquidos. Uno obtiene s²=−9 con la convención tiempo al cuadrado menos espacio al cuadrado. ¿Qué signo obtendrá el otro en un sistema inercial? | También negativo y con idéntico valor si conserva las unidades. La separación es espacial y el intervalo es invariante. `, `
Con c=1 y solo un eje espacial, clasifica Δt=4, Δx=−4. | s²=16−16=0. Es una separación nula o de tipo luz.
Para un intervalo temporal, demuestra que |Δx/Δt|<c en una dimensión. | c²Δt²−Δx²>0 implica |Δx|<c|Δt|. Dividir por |Δt| da la desigualdad.
Dos eventos son simultáneos en un marco y están a distancia 7 unidades. Con c=1 y s²=Δt²−Δx², ¿qué valor tiene s²? | Δt=0, así que s²=−49 en unidades de longitud al cuadrado. `);

curso('spacetime--cones', ``, `
En unidades c=1, una señal parte del origen. ¿Pueden alcanzarse causalmente los eventos (t,x)=(3,2) y (2,3)? | Para el primero |x|≤t y t>0, por lo que está dentro del cono futuro. El segundo queda fuera, ya que exigiría rapidez 3/2.
En un diagrama con ct vertical y x horizontal a la misma escala, escribe las dos rectas que limitan el cono de luz desde el origen. | ct=x y ct=−x. Sobre ellas se cumple c²t²−x²=0.
¿Puede una transformación de Lorentz entre marcos inerciales que conserve la orientación temporal convertir un evento del interior del cono futuro en otro fuera del cono? | No. Conserva el signo del intervalo y la orientación futura para una separación temporal. `);

curso('spacetime--velocities', `
Una nave se mueve a 0,5c y lanza una sonda hacia delante a 0,5c respecto de ella. ¿Qué rapidez se obtiene en el marco original en movimiento colineal? | (0,5c+0,5c)/(1+0,5×0,5)=0,8c.
Una fuente de luz se aleja a 0,3c en una animación. ¿Qué rapidez asigna un observador inercial al pulso emitido hacia delante en vacío? | (c+0,3c)/(1+0,3)=c. La rapidez de la luz permanece invariante. `, ``);

curso('groups--combining', `
Un diseñador refleja una flecha que apunta al este respecto del eje horizontal y después la gira 90° en sentido antihorario. ¿Dónde apunta y qué pasa si invierte las operaciones? | En el primer orden, la reflexión la deja al este y el giro la lleva al norte. En el inverso, el giro la lleva al norte y la reflexión al sur. Las composiciones son distintas. `, ``);

curso('groups--nature', `
Una simulación de un sistema aislado utiliza las mismas leyes tras desplazar todo el experimento un metro en cualquier dirección. ¿Qué conservación se asocia a esa simetría espacial continua en la mecánica de Noether? | La conservación del momento lineal total, bajo las hipótesis del teorema.
Una bailarina gira sobre una plataforma con par externo despreciable y recoge los brazos. ¿Qué cantidad conservada vincula esta experiencia con la simetría de rotación? | El momento angular. Al disminuir el momento de inercia puede aumentar la rapidez angular para mantenerlo.
Un mosaico repite un motivo con un desplazamiento horizontal de dos baldosas. ¿Es esa observación una simetría continua bajo cualquier desplazamiento? | No. Garantiza una traslación discreta y sus repeticiones; no garantiza desplazamientos arbitrarios.
En un sistema cuya acción no cambia al trasladar el origen del tiempo, ¿qué cantidad conservada esperaría una estudiante dentro del marco habitual de Noether? | La energía. La simetría relevante es continua y se refiere a las leyes, no a que una trayectoria permanezca inmóvil.
Un cristal ideal admite una rotación que conserva el conjunto de sus sitios. ¿Debe volver cada sitio individual al mismo punto para que la rotación sea simetría? | No. La operación puede permutar sitios equivalentes, siempre que conserve la estructura completa. `, `
Una estructura es invariante bajo una rotación R y bajo otra S alrededor del mismo origen. Justifica por qué también es invariante bajo la composición SR. | Si R lleva la estructura a sí misma y después S vuelve a llevarla a sí misma, su composición también la conserva. `);

curso('groups--burnside', `
Un artesano colorea de rojo o azul los dos extremos de una ficha que se puede girar media vuelta. ¿Cuántos diseños distintos hay si el giro identifica los extremos? | La identidad fija cuatro coloraciones y el intercambio fija dos, las de extremos iguales. El promedio (4+2)/2=3 da los diseños.
Una exposición cuenta collares triangulares con tres cuentas, cada una blanca o negra, identificando solo giros. ¿Cuántos tipos hay? | La identidad fija 8 coloraciones. Cada uno de los dos giros no triviales fija las 2 uniformes. Burnside da (8+2+2)/3=4. `, ``);

curso('telescopes--seeing', `
En dos noches con el mismo telescopio se registran imágenes estelares de anchura aparente 0,7 y 1,4 segundos de arco. Si domina la turbulencia atmosférica, ¿en qué noche se separan mejor dos estrellas próximas? | En la de 0,7 segundos de arco. Una imagen puntual menos ensanchada permite distinguir separaciones angulares menores en condiciones comparables.
Una cámara suma muchas exposiciones largas bajo la misma turbulencia. ¿Por qué puede mejorar la relación señal/ruido sin desaparecer automáticamente el ensanchamiento atmosférico? | Apilar reduce parte del ruido aleatorio. Si cada imagen larga ya está ensanchada, la media conserva ese perfil salvo correcciones adicionales.
Una astrónoma observa estrellas cerca del cenit y otras muy bajas sobre el horizonte. ¿Por qué las segundas atraviesan generalmente más aire? | La dirección oblicua recorre una trayectoria atmosférica más larga. Esto puede agravar la extinción y la distorsión si las demás condiciones son comparables. `, `
Dos anchuras gaussianas independientes se combinan como w²=w₁²+w₂². Si w₁=0,6 y w₂=0,8 segundos de arco, halla w. | w=√(0,36+0,64)=1 segundo de arco.
Un perfil estelar de anchura 1,2 segundos de arco se registra a 0,3 segundos de arco por píxel. ¿Cuántos píxeles cubre su anchura? | 1,2/0,3=4 píxeles.
La aproximación ε≈0,98λ/r₀ relaciona el seeing con el parámetro de Fried a una longitud de onda fija. Si r₀ se duplica, ¿qué sucede con ε? | Se reduce a la mitad al mantener λ.
Compara el límite angular de difracción 1,22λ/D de dos telescopios de diámetros D y 2D con igual λ. ¿Garantiza esa razón la misma mejora real con seeing dominante? | El límite ideal se reduce a la mitad en el segundo. La atmósfera puede dominar la anchura observada e impedir esa mejora.
Si la masa de aire se aproxima por 1/cos z para distancias cenitales moderadas, calcula el cociente entre la masa de aire a z=60° y al cenit. | Es (1/cos 60°)/(1/cos 0°)=2. `);

curso('inequalities--means', `
Una ciclista recorre la misma distancia de ida y vuelta a 12 y 24 km/h. ¿Qué media da su rapidez global? | La armónica: 2/(1/12+1/24)=16 km/h. Los tiempos de cada tramo son diferentes.
Un rectángulo tiene lados positivos y perímetro 20 m. ¿Cómo usa un jardinero la media geométrica para acotar su área? | Los lados a,b cumplen a+b=10. Por AM≥GM, √(ab)≤5, así que el área no supera 25 m². El cuadrado la alcanza. `, `
Demuestra (a+b)/2≥√(ab) para a,b≥0 y señala cuándo hay igualdad. | (√a−√b)²≥0 equivale a a+b≥2√(ab). Hay igualdad cuando a=b. `);

curso('inequalities--triangle', `
Un taller dispone de tres varillas de longitudes 4, 6 y 10 cm. ¿Forman un triángulo no degenerado? | No. Las dos menores suman exactamente 10, por lo que solo se alinean en el caso límite.
Dos calles rectas recorridas consecutivamente miden 3 y 8 km. ¿Entre qué valores puede estar la distancia en línea recta del comienzo al final? | Entre |8−3|=5 y 8+3=11 km inclusive, según el ángulo entre los desplazamientos.
En un mapa plano un camino de A a B mide 7 km y otro de B a C mide 9 km. Un anuncio dice que A y C están a 18 km en línea recta. ¿Es compatible? | No. El recorrido a través de B mide 16 km y la distancia recta no puede superarlo.
Una parcela triangular tiene dos lados de 5 y 7 m y un tercer lado entero positivo. ¿Qué longitudes enteras permiten un triángulo no degenerado? | El tercer lado x debe cumplir 2<x<12. Son posibles 3, 4, …, 11 m. `, ``);

curso('particles--higgs', `
En una exposición sobre el bosón de Higgs se muestra un máximo de sucesos sobre un fondo suave en una distribución de masa invariante. ¿Por qué conviene comparar varios canales de desintegración? | Un mismo estado puede producir distintos conjuntos de partículas observables. Señales compatibles en masa en varios canales y controles de los fondos aportan comprobaciones independientes de la interpretación. `, ``);

curso('particles--tracks', `
Una cámara de un detector muestra dos trazas que entran con la misma dirección y se curvan en sentidos opuestos bajo el mismo campo magnético uniforme, sin inversión de la perspectiva. ¿Qué propiedad distingue el signo de su curvatura? | Para las componentes perpendiculares al campo, la fuerza magnética invierte su sentido al invertir el signo de la carga. Las dos trazas corresponden a signos opuestos bajo las hipótesis dadas. `, `
Para una partícula con una unidad de carga, p⊥≈0,3Br en GeV/c, B en T y r en m. Calcula p⊥ si B=2 y r=1,5. | 0,3×2×1,5=0,9 GeV/c.
Dos trazas de igual magnitud de carga en el mismo campo tienen radios r y 3r. Compara los momentos transversales. | El momento transversal es proporcional al radio. La segunda tiene el triple.
Si el campo se duplica y se conserva el momento transversal y la carga, ¿cómo varía el radio? | r es inversamente proporcional a B, por lo que se reduce a la mitad.
Una partícula cargada se mueve exactamente paralela a un campo magnético uniforme. ¿Qué curvatura causa la fuerza magnética? | qv×B=0 al ser paralelos. La trayectoria no se curva por esa fuerza.
En una hélice en un campo uniforme, ¿basta el radio proyectado sobre el plano perpendicular para hallar el módulo total del momento? | No. El radio da p⊥. También hace falta la componente paralela, que puede inferirse con información sobre el paso de la hélice. `);

curso('voting--power', ``, `
En un voto ponderado con pesos (3,1,1) se exige una cuota de 3. ¿Qué votantes pueden cambiar por sí solos una coalición ganadora en perdedora al retirarse? | Solo el votante de peso 3. Toda coalición que lo contiene gana y las otras dos personas juntas solo suman 2. Retirar a una persona de peso 1 nunca es decisivo. `);

curso('voting--jury', `
Un jurado de tres personas decide por mayoría. Cada una acierta independientemente con probabilidad 0,7. ¿Cuál es la probabilidad de una mayoría correcta? | Se necesitan dos o tres aciertos. La probabilidad es 3×0,7²×0,3+0,7³=0,784.
Cinco personas copian la respuesta de una sola, cuya probabilidad de acierto es 0,65. ¿Qué probabilidad de acierto tiene la mayoría? | 0,65. La copia perfecta elimina la ganancia que podría aportar la diversidad de opiniones independientes.
Una organización añade votantes que reciben exactamente la misma fuente equivocada de información. ¿Por qué no puede invocar directamente la mejora por tamaño del jurado de Condorcet? | Sus errores pueden estar correlacionados. El argumento clásico requiere condiciones como independencia y una probabilidad individual de acierto superior a 1/2. `, `
En tres votos independientes con acierto 1/2, calcula la probabilidad de mayoría correcta. | [C(3,2)+C(3,3)]/2³=(3+1)/8=1/2. `);

curso('vectorcalc--fields', `
Un mapa de corrientes idealiza la velocidad como F(x,y)=(−y,x). En el punto (2,0), ¿hacia dónde apunta la flecha? ¿Cómo es respecto al radio que parte del origen? | F(2,0)=(0,2), vertical hacia arriba. Su producto escalar con el radio (2,0) es cero: es tangente al círculo centrado en el origen. `, ``);

curso('vectorcalc--curl', `
Un mapa de viento usa F(x,y)=(−y,x). ¿Qué rotacional escalar local predice y en qué sentido tendería a girar una pequeña rueda ideal? | ∂Q/∂x−∂P/∂y=1−(−1)=2. El signo positivo corresponde al sentido antihorario.
Una corriente plana se describe mediante F=(y,0). Aunque sus líneas son rectas, ¿indica el rotacional un giro local? | Sí. ∂Q/∂x−∂P/∂y=0−1=−1. La cizalla hace que una rueda infinitesimal tienda a girar en sentido horario.
Un estanque ideal tiene corriente uniforme F=(3,2) en toda su superficie. Un estudiante espera que cualquier rueda gire por la sola rapidez del agua. ¿Qué predice el rotacional? | Las derivadas espaciales son cero y el rotacional es cero. La corriente uniforme puede transportar la rueda sin inducir giro local.
En un modelo de fluido, el campo tiene rotacional escalar constante 4 en un rectángulo de área 3. ¿Qué circulación antihoraria espera una investigadora si puede aplicar Green? | La circulación es la integral del rotacional sobre el rectángulo, igual a 4×3=12. `, ``);

curso('fluids--torricelli', `
En un depósito ideal, la superficie del agua está inicialmente 0,8 m por encima de un pequeño orificio. Más tarde la altura se reduce a 0,2 m. ¿Cómo cambia la rapidez de salida prevista por Torricelli? | La altura queda en un cuarto. Como v=√(2gh), la rapidez queda en la mitad. `, `
Con g=10 m/s² y h=1,25 m, calcula v=√(2gh). | 2gh=25 m²/s², así que v=5 m/s.
Un orificio de área 2 cm² tiene rapidez media de salida 3 m/s. Calcula el caudal en litros por segundo. | 2 cm²=0,0002 m². Q=0,0006 m³/s=0,6 L/s.
En un depósito con sección horizontal constante A y orificio ideal de área a, escribe la ecuación para dh/dt. | El volumen es Ah y disminuye con caudal a√(2gh). Por tanto A dh/dt=−a√(2gh). `);

curso('gyroscopes--earth', `
En una maqueta del movimiento del eje terrestre se adopta un período de precesión de 26 000 años. ¿Qué ángulo de fase recorre en 6500 años en la aproximación uniforme? | Un cuarto de vuelta, es decir, 90° de fase alrededor del cono.
Un museo distingue la rotación diaria de la Tierra del lento cambio de la dirección de su eje. ¿Cuál de los dos fenómenos explica que el polo celeste apunte cerca de estrellas diferentes a lo largo de milenios? | La precesión cambia lentamente la dirección del eje respecto al fondo estelar. La rotación diaria hace girar la Tierra alrededor de ese eje.
Una simulación aplica un par casi perpendicular al momento angular de una Tierra idealizada. ¿Qué cambia principalmente en el vector de momento angular? | Cambia su dirección. Un par perpendicular no cambia su módulo al primer orden porque su proyección sobre el propio vector es cero. `, `
Usa un período uniforme de 26 000 años. Expresa 360°/26 000 años en segundos de arco por año. | 360×3600/26 000≈49,85 segundos de arco por año de fase. `);

curso('maps--triangles', `
Un globo marca el polo norte y dos puntos del ecuador separados 90° de longitud. ¿Qué ángulos forman los meridianos y el arco ecuatorial mínimo del triángulo? | Los meridianos cortan el ecuador perpendicularmente y entre sí forman 90° en el polo. Los tres ángulos valen 90°.
Un cartógrafo mide ángulos 80°, 70° y 60° en un triángulo de círculos máximos sobre una esfera. ¿Qué exceso esférico obtiene en radianes? | La suma es 210° y el exceso sobre 180° es 30°=π/6.
Dos globos de radios R y 2R llevan un triángulo esférico con iguales ángulos. ¿En qué proporción están sus áreas? | El exceso angular E es el mismo y el área es ER². El triángulo del globo mayor tiene cuatro veces el área. `, ``);

curso('astronomy--scale', ``, `
Una señal luminosa recorre 4,2 años luz en vacío. ¿Cuánto tarda en el marco donde los extremos están fijos y qué distancia recorre un mensaje de ida y vuelta? | La ida tarda 4,2 años. El trayecto de ida y vuelta suma 8,4 años luz.
Toma 1 año luz≈9,5×10¹² km. Convierte 0,02 años luz a kilómetros en notación científica. | 0,02×9,5×10¹²=1,9×10¹¹ km. `);

curso('astronomy--moon-seasons', ``, `
En un dibujo ideal, Sol, Tierra y Luna forman aproximadamente un ángulo recto en la Tierra. ¿Qué fracción aproximada del disco lunar iluminado se ve y por qué no basta esto para distinguir creciente y menguante? | Se ve aproximadamente la mitad del disco iluminada. Para elegir el cuarto creciente o menguante hace falta el sentido de la posición orbital, o saber cómo cambia la fase con el tiempo. `);

curso('curvas-elipticas', `
Una exposición dibuja la curva real y²=x³−x. Marca P=(0,0). ¿Qué ocurre si se suma P consigo mismo usando la ley de grupo con punto O en el infinito? | El inverso de (x,y) es (x,−y), y para y=0 coincide con P. Así P+P=O.
Una hoja de cálculo sugiere que (2,3) está en y²=x³+x+1. ¿Qué verificación harías antes de usarlo en una suma de puntos? | Sustituye: 3²=9 y 2³+2+1=11. El punto no pertenece a la curva y no se puede usar como elemento de su grupo. `, ``);

curso('grado-series', `
Un programa aproxima la serie alternada 1−1/2+1/3−1/4+… hasta el término 1/100 inclusive con su signo. ¿Qué garantía de error absoluto da el criterio alternado? | Los módulos decrecen a cero. El error no supera 1/101, el módulo del primer término omitido.
En dos simulaciones se añade una serie de incrementos. Una es absolutamente convergente y la otra solo condicionalmente convergente. Si se reordena arbitrariamente el registro, ¿en cuál se garantiza conservar la suma? | En la absolutamente convergente, todo reordenamiento conserva la suma. En la condicional esa garantía falla. `, ``);

curso('tilings--escher', `
Un diseñador recorta una muesca en el borde izquierdo de una baldosa cuadrada y traslada exactamente la pieza recortada al borde derecho. ¿Por qué encajan las copias a lo largo de una fila? | El perfil de un lado es la traslación exacta del perfil opuesto. Al repetir el desplazamiento del ancho de la baldosa coinciden entrantes y salientes.
Una plantilla se modifica para encajar mediante traslación vertical, pero se altera solo el borde superior y se deja el inferior recto. ¿Qué condición geométrica falta comprobar? | Los bordes opuestos que se enfrentan deben corresponder por la traslación. Un saliente superior requiere el entrante correspondiente en la copia superior. `, ``);

curso('ecuaciones-diofanticas', `
Una taquilla vende únicamente entradas de 6 y 10 unidades monetarias. ¿Puede recaudar exactamente 43 con cantidades enteras no negativas de esas entradas? | No. Toda combinación 6x+10y es múltiplo de mcd(6,10)=2 y 43 es impar. `, ``);

curso('complejo-holomorfas', `
Un programa integra f(z)=1/z en sentido antihorario sobre el círculo |z|=2. ¿Qué valor exacto debe usar para validar la aproximación? | El único polo interior es z=0, simple y de residuo 1. Por el teorema de los residuos, la integral vale 2πi. `, ``);

curso('units--dimensions', `
En una ficha aparece T=C√(L/g) para el período de un péndulo, con C desconocida. ¿Puede el análisis dimensional verificar la potencia de L/g y obtener también C? | L/g tiene dimensión de tiempo al cuadrado y su raíz tiene dimensión de tiempo. El análisis dimensional no fija el valor de la constante adimensional C. `, ``);

curso('planets--lagrange', ``, `
Para masas m≪M y separación R, una aproximación de la distancia de L1 al cuerpo menor es d≈R(m/3M)^(1/3). Si m se multiplica por ocho con M y R fijos, ¿cómo cambia d en esa aproximación? | La distancia se multiplica por 8^(1/3)=2, siempre que siga siendo aplicable la aproximación m≪M. `);

