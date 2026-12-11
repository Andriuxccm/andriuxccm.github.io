export const complementoJ={};
function serie(texto){
  return texto.trim().split('\n').filter(Boolean).map(linea=>{
    const [pregunta,solucion]=linea.split(' | ');
    if(!pregunta||!solucion)throw Error('Ejercicio incompleto.');
    return {pregunta,solucion};
  });
}
function curso(id,verbales,formales=''){
  complementoJ[id]={verbales:serie(verbales),formales:serie(formales)};
}

curso('shapes--domains',`
Una maqueta muestra el carbono del CO₂ con dos dobles enlaces y ningún par libre. ¿Cuántas direcciones de repulsión usas al predecir su geometría? | Cada enlace múltiple cuenta como una región electrónica. Hay dos regiones alrededor del carbono. En el modelo ideal se separan 180°.
Un grupo cuenta cuatro regiones alrededor de un carbono enlazado a dos H por enlaces sencillos y a O por un doble enlace. ¿Qué corregirías? | Las tres uniones apuntan hacia tres vecinos. El enlace doble no añade una cuarta dirección. Hay tres regiones, con disposición aproximadamente trigonal plana.
Una maqueta de amoníaco tiene tres varillas N–H. Alguien predice 120° porque ve solo tres varillas. ¿Qué dato molecular falta en su conteo? | El nitrógeno posee un par libre. Son cuatro regiones electrónicas, de las que tres terminan en átomos. La geometría molecular es piramidal.
Una molécula central sin pares libres tiene cinco vecinos. ¿Pueden los cinco ocupar direcciones idénticamente separadas en una bipirámide trigonal ideal? | No. Hay dos posiciones axiales y tres ecuatoriales. Entre ecuatoriales hay 120°, entre axial y ecuatorial 90°, y entre axiales 180°.
En una maqueta octaédrica se quitan las dos varillas opuestas del eje vertical y se sustituyen por pares libres. ¿Qué dibujan los cuatro átomos visibles? | Las seis regiones electrónicas conservan el esquema octaédrico. Los cuatro átomos restantes ocupan un plano y forman un cuadrado ideal.
Una imagen plana muestra tres átomos enlazados al centro. ¿Puedes deducir siempre la geometría electrónica solo contando esos átomos? | No. Con cero pares libres, tres regiones dan trigonal plana. Con un par libre y tres enlaces hay cuatro regiones y geometría molecular piramidal. Se necesita el recuento electrónico.
`,`
Para AX₂E₂, determina regiones enlazantes, regiones no enlazantes y geometría molecular idealizada. | Hay dos regiones de enlace y dos pares libres. Las cuatro regiones se distribuyen aproximadamente como un tetraedro. Los tres núcleos describen una forma angular.
Para AX₃ con tres enlaces sencillos sin pares libres, da el ángulo ideal y la suma de los tres ángulos alrededor de A. | La disposición trigonal plana da tres ángulos de 120°. Rodean una vuelta completa de 360°.
Clasifica AX₂, AX₃ y AX₄ sin pares libres según el número de vecinos a 180° de un vecino dado en el modelo ideal. | En AX₂ lineal hay uno opuesto. En AX₃ trigonal plana y AX₄ tetraédrica ningún vecino está a 180° del elegido.
Un centro con dos enlaces sencillos, un enlace triple y un par libre, ¿cuántas regiones electrónicas y direcciones hacia núcleos presenta? | Hay tres regiones de enlace y una no enlazante, cuatro en total. Tres direcciones conducen a núcleos vecinos.
`);
curso('shapes--lone',`
Se comparan CH₄ y NH₃ en una maqueta que representa también los pares libres. ¿Por qué una es tetraédrica y la otra se llama piramidal aunque ambas tengan cuatro regiones? | En CH₄ los cuatro vértices corresponden a átomos. En NH₃ uno lo ocupa un par libre y los otros tres forman la base de la pirámide de núcleos.
En el modelo de H₂O alguien cuenta dos pares libres como dos átomos invisibles al nombrar la forma. ¿Cómo nombrarías por separado las dos disposiciones? | Los cuatro dominios se disponen aproximadamente de forma tetraédrica. Al describir solo los núcleos, H–O–H es angular.
Una bipirámide trigonal recibe un par libre. ¿Qué posición tiene menos interacciones a 90° con otras regiones? | Una ecuatorial tiene dos vecinas axiales a 90°. Una axial tiene tres ecuatoriales a 90°. El modelo favorece ocupar una ecuatorial con el par libre.
Si se oculta en una maqueta la región sin átomo de AX₄E, un alumno la llama tetraedro regular. ¿Qué evidencia angular permitiría cuestionarlo? | Son cinco regiones electrónicas. Al retirar una ecuatorial quedan dos enlaces axiales opuestos y dos ecuatoriales. La pareja a 180° es incompatible con un tetraedro regular.
`,`
Para AX₃E₂ con cinco regiones, sitúa los dos pares libres en posiciones ecuatoriales y describe la forma molecular. | Quedan dos X axiales opuestos y un X ecuatorial. Los núcleos forman una T.
En un modelo octaédrico AX₅E, ¿cuántos pares de ligandos visibles están enfrentados a 180°? | En un octaedro completo hay tres pares opuestos. El par libre ocupa un sitio y elimina una pareja de ligandos. Quedan dos.
Compara el número de pares libres centrales de CH₄, NH₃ y H₂O en sus estructuras de Lewis habituales. | Al completar el octeto central se obtienen respectivamente cero, uno y dos. Los tres centros conservan cuatro regiones electrónicas.
`);
curso('shapes--bigger',`
Un modelo PF₅ ideal sitúa tres F en el ecuador y dos en los polos. ¿Cuántas parejas axial–ecuatorial forman ángulos de 90°? | Cada uno de los dos F axiales queda a 90° de tres ecuatoriales. Son seis parejas distintas.
En SF₆ ideal, un átomo de F tiene un vecino opuesto. ¿Cuántos de los otros F quedan a 90° vistos desde el azufre? | Hay cinco F distintos del elegido. Uno queda enfrente y los otros cuatro ocupan las direcciones perpendiculares.
Dos dibujos de una bipirámide trigonal colocan una marca en un sitio axial y en otro ecuatorial. ¿Puede una rotación rígida de la figura ideal intercambiar ambos sitios sin mover la figura como conjunto? | No. El axial tiene un sitio a 180° y tres a 90°. El ecuatorial no tiene sitio a 180°. Las rotaciones conservan ángulos.
Una maqueta AX₄E₂ con seis dominios muestra cuatro enlaces en un cuadrado. ¿Qué disposición de los dos pares libres explica que los enlaces sean coplanares? | Los pares libres ocupan dos sitios opuestos del octaedro. Los otros cuatro sitios forman el cuadrado en el plano perpendicular a ese eje.
`,`
Cuenta todas las parejas a 90° y a 180° en un octaedro de seis vecinos idénticos. | Hay 6·5/2=15 parejas. Tres son opuestas y forman 180°. Las doce restantes forman 90°.
Para siete átomos, uno central y seis periféricos, ¿basta contar los átomos para demostrar que la geometría es octaédrica perfecta? | El recuento da la coordinación seis. El modelo ideal ofrece una hipótesis, pero las longitudes y ángulos reales o la presencia de restricciones pueden alterar la geometría. Hacen falta datos estructurales.
`);
curso('shapes--polar-bonds',`
Dos átomos iguales forman una molécula diatómica aislada. ¿En qué dirección señalaría el dipolo permanente de enlace si ambos atraen por igual los electrones? | Ninguna dirección es preferente. La distribución es simétrica bajo el intercambio de los átomos y el dipolo permanente es cero.
`,`
Un enlace tiene cargas parciales ±q separadas por longitud d. Si q se duplica y d pasa a la mitad, ¿cómo cambia la magnitud qd? | Los factores 2 y 1/2 se compensan. La magnitud del dipolo se conserva en ese modelo.
`);
curso('shapes--polar-molecules',`
Un modelo de CO₂ lineal tiene dos enlaces polares idénticos. Otro de H₂O tiene dos enlaces equivalentes pero angulares. ¿Qué detalle decide si sus dipolos se cancelan? | Hay que sumar vectores. Dos iguales y opuestos se cancelan en CO₂. Si forman un ángulo distinto de 180°, la suma de dos iguales no es cero.
`,`
Suma dos dipolos (2,0) y (−2,0), en las mismas unidades. | La suma por componentes es (0,0). Tener dos enlaces polares no obliga a obtener un dipolo molecular.
Dos dipolos perpendiculares tienen magnitud μ. Determina la magnitud de su suma. | El cuadrado de la magnitud resultante es μ²+μ². La magnitud es √2 μ.
Para dos dipolos iguales con ángulo θ entre ellos, expresa la magnitud de su resultante cuando 0≤θ≤π. | El producto escalar da 2μ²(1+cos θ) para el cuadrado de la magnitud. La raíz positiva equivale a 2μ cos(θ/2).
Tres dipolos idénticos están en un plano a direcciones 0°, 120° y 240°. Calcula la suma. | Las dos componentes verticales no nulas se cancelan. La horizontal es μ−μ/2−μ/2=0.
En la terna anterior, duplica únicamente el dipolo de 0°. ¿Cuál es la resultante? | La terna original ya suma cero. El cambio añade un vector μ en la dirección 0°. Esa es la nueva resultante.
`);
curso('shapes--hybrid',`
Una maqueta de eteno muestra cada carbono unido a dos H y al otro C, con entorno plano. ¿Qué hibridación local usa el modelo habitual? | Hay tres direcciones σ en el plano. Se describen como sp². El orbital p restante participa en el enlace π entre carbonos.
Un estudiante asigna al carbono de metano una etiqueta sp³ por contar cuatro hidrógenos. ¿Qué aspecto del modelo describe la etiqueta? | Describe cuatro direcciones orbitales híbridas que pueden formar cuatro enlaces σ en disposición aproximadamente tetraédrica. La etiqueta pertenece al modelo de orbitales localizados.
En un dibujo de etino, los núcleos están alineados. ¿Qué orbitales quedan disponibles en cada carbono tras combinar un s y un p? | Se forman dos híbridos sp y quedan dos orbitales p sin hibridar. Estos permiten describir las dos contribuciones π del triple enlace.
Un átomo central tiene tres enlaces σ y un par libre. ¿Por qué contar únicamente enlaces conduciría a una asignación escolar equivocada? | El par libre ocupa también una región. Se cuentan cuatro regiones y el modelo localizado habitual es sp³, aunque solo tres híbridos enlacen con átomos.
En un informe aparecen valores sp² diferentes para dos carbonos del mismo anillo. ¿Basta la misma etiqueta para afirmar que sus entornos y sus señales espectrales son idénticos? | No. La etiqueta solo describe parte de la geometría orbital local. Los sustituyentes y la simetría pueden distinguir los dos entornos.
`);
curso('shapes--sigma-pi',`
En una cadena C=C–C se cuentan solo las uniones entre carbonos. ¿Cuántos enlaces σ y π se describen? | Cada unión entre dos carbonos aporta un σ. El doble añade un π. En total hay dos σ y un π entre los carbonos.
En una maqueta de eteno alguien intenta girar libremente un extremo del doble enlace sin modificar el enlace π. ¿Qué solapamiento cambia al girar? | El π requiere solapamiento lateral de orbitales p paralelos. La rotación los desalinea y reduce el solapamiento.
Compara N₂ y O₂ en el modelo localizado habitual de triple y doble enlace. ¿Qué parte del conteo σ permanece igual? | Cada pareja de núcleos tiene un solo σ a lo largo de su eje. N₂ añade dos π y O₂ uno en ese conteo.
Una molécula neutra de etino es H–C≡C–H. ¿Cuántos enlaces σ hay en toda ella y por qué uno solo pertenece a la unión C≡C? | Hay dos σ C–H y un σ C–C. Los otros dos componentes del triple enlace son π. Total, tres σ.
`);
curso('shapes--mo',`
Un diagrama de orbitales moleculares muestra dos electrones enlazantes y ninguno antienlazante. Se añade uno a un orbital antienlazante. ¿Cuál es el nuevo orden de enlace ideal? | Antes era (2−0)/2=1. Después es (2−1)/2=0,5. El electrón añadido reduce la estabilización neta en este recuento.
Un imán atrae una muestra molecular aunque el dibujo de Lewis empareja todos sus electrones. ¿Qué dato adicional buscarías en un diagrama de orbitales moleculares? | Comprueba si hay orbitales ocupados por un único electrón. Los electrones desapareados permiten explicar paramagnetismo que un dibujo de enlaces localizados puede ocultar.
Dos moléculas ficticias tienen seis electrones enlazantes y dos antienlazantes, o bien ocho y cuatro, respectivamente. ¿Basta el orden de enlace para distinguirlas? | En ambos casos la diferencia es cuatro y el orden es dos. El mismo valor no identifica por sí solo ni la distribución orbital completa ni la molécula.
`,`
Con 4 electrones enlazantes y 2 antienlazantes, calcula el orden de enlace. | La mitad de la diferencia es (4−2)/2=1.
¿Qué cambio en el orden de enlace produce retirar un solo electrón antienlazante con las demás ocupaciones fijas? | La diferencia enlazantes menos antienlazantes aumenta en uno. El orden aumenta en 1/2.
Coloca dos electrones en dos orbitales degenerados vacíos según la regla de Hund antes de emparejar. ¿Cuántos quedan desapareados? | Se ocupa primero cada orbital por separado, con espines paralelos en este modelo. Quedan dos desapareados.
Si el orden es 3/2 y hay dos electrones antienlazantes, recupera el número de enlazantes. | De (N−2)/2=3/2 se obtiene N−2=3 y N=5.
¿Cambiará el orden de enlace al transferir un electrón de un orbital enlazante a uno antienlazante? | Baja uno el recuento enlazante y sube uno el antienlazante. La diferencia disminuye en dos y el orden de enlace baja en una unidad.
`);
curso('electrochem--redox',`
Una ficha de inventario representa un átomo que pasa de carga cero a +2. ¿Cuántos electrones ha cedido en ese balance? | Un electrón tiene carga negativa. Perder dos deja carga +2. Es una oxidación.
En una reacción formal A+2B⁺→A²⁺+2B, ¿qué especie se reduce? | Cada B⁺ gana un electrón y pasa a B. Entre ambos aceptan los dos electrones que pierde A.
Una alumna identifica oxidación exclusivamente con incorporar oxígeno. ¿Qué contraejemplo ofrece Zn→Zn²⁺+2e⁻? | El zinc pierde electrones y aumenta su número de oxidación sin que aparezca oxígeno en la semirreacción.
Se combinan una semirreacción que libera tres electrones y otra que acepta dos. ¿Qué números mínimos de copias permiten cancelar los electrones? | El mínimo común múltiplo es seis. Multiplica la primera por dos y la segunda por tres.
En un balance, un elemento presente como sustancia simple termina en un compuesto con número de oxidación −1. ¿Actúa como donante o receptor formal? | Pasa de 0 a −1. Recibe electrones en el recuento formal y se reduce.
Un informe declara que una especie se oxida sin que ningún otro componente ni circuito reciba electrones, en un sistema cerrado sin carga acumulada. ¿Qué debes revisar? | Las pérdidas y ganancias deben compensarse. Busca otra semirreacción o un flujo electrónico omitido. El balance neto no puede perder carga.
`);
curso('electrochem--activity',`
Una tabla ideal ordena la tendencia a oxidarse como A>B>C. ¿Cuál de los tres metales cede electrones con mayor facilidad en las condiciones tabuladas? | A encabeza la serie de oxidación. La elección depende del sentido con que se ordenó la tabla.
Un metal X desplaza a Y de una disolución de Y²⁺ en condiciones comparables. ¿Qué cambios esperarías en X y en Y²⁺ en el modelo redox? | X pierde electrones y se oxida. Y²⁺ los acepta y se reduce a Y. Comprueba además los coeficientes con las cargas de los iones de X.
Un metal aparece como muy activo en una tabla pero una película adherente impide observar un cambio rápido. ¿Qué dos preguntas se estaban confundiendo? | La tabla orienta sobre la tendencia termodinámica bajo ciertas condiciones. Una película puede frenar la velocidad de la transformación.
Un laboratorio compara dos parejas X²⁺/X y Y²⁺/Y con potenciales de reducción estándar −0,40 y +0,30 V. ¿Qué ion tiene mayor tendencia relativa a captar electrones? | El potencial más positivo favorece la reducción en esa comparación. Y²⁺ es el aceptor relativo más favorable.
Un alumno multiplica por dos el potencial tabulado al duplicar toda una semirreacción. ¿Es correcto? | El potencial es intensivo. Al duplicar el avance se duplican tanto la energía libre como la carga transferida y su cociente no cambia.
Al utilizar la serie de actividad, una predicción hecha para condiciones estándar falla a concentraciones muy diferentes. ¿Qué dato faltaba considerar? | La tendencia depende también del cociente de reacción, que modifica el potencial respecto al estándar. Compara los potenciales bajo las condiciones reales.
`,`
Para E° de reducción A⁺/A=+0,5 V y B⁺/B=−0,1 V, calcula E° para A⁺+B→A+B⁺. | Se resta la reducción del par oxidado de la reducción del cátodo. E°=0,5−(−0,1)=0,6 V.
Invierte la reacción anterior sin alterar las condiciones. ¿Qué ocurre con E°? | La fuerza impulsora cambia de sentido. El potencial para la reacción inversa es −0,6 V.
Un par M³⁺/M se reduce mientras N pasa a N²⁺. Balancea electrones y coeficientes de M³⁺ y N. | Cada M³⁺ consume tres electrones y cada N cede dos. Se necesitan dos M³⁺ y tres N para intercambiar seis electrones.
Si dos pares tienen el mismo potencial estándar de reducción, ¿cuál es E° al combinarlos bajo condiciones estándar? | La diferencia es cero. Ese dato no fija el potencial a concentraciones distintas de las estándar.
Con E° positivo y n>0, ¿qué signo tiene ΔG° en el sentido de reacción elegido? | ΔG°=−nFE°. Como F y n son positivos, el signo es negativo.
`);
curso('electrochem--cells',`
En una pila ideal el electrodo A libera electrones al circuito exterior. ¿Es el ánodo o el cátodo y qué proceso ocurre allí? | Es el ánodo porque en él ocurre la oxidación. Los electrones van hacia el electrodo donde se produce la reducción.
Se abre el circuito exterior de una pila. El voltímetro ideal marca una diferencia de potencial. ¿Obliga esa lectura a que circule una corriente apreciable? | No. Un voltímetro ideal mide con resistencia infinita. Puede haber tensión en circuito abierto sin corriente sostenida.
Una pila pierde contacto iónico entre sus compartimentos, aunque sigue unido el cable. ¿Por qué no puede sostener la corriente inicial? | Se acumularía carga en cada compartimento. El transporte de iones mantiene la electroneutralidad y completa el circuito interno.
`,`
Una pila presenta potenciales de reducción +0,70 V en el cátodo y −0,20 V en el ánodo. Calcula la fem ideal. | La diferencia es 0,70−(−0,20)=0,90 V.
Para una reacción que intercambia dos moles de electrones por mol de avance, escribe la carga que pasa al avanzar 0,25 mol. | Se transfieren 2·0,25=0,50 mol de electrones. La carga en magnitud es 0,50F culombios.
Identifica los signos de ánodo y cátodo en una pila galvánica en descarga. | El ánodo suministra electrones al circuito y es el polo negativo. El cátodo los recibe y es el polo positivo.
La corriente constante es 0,20 A durante 50 s. ¿Qué carga cruza el cable? | Un amperio es un culombio por segundo. Q=It=10 C.
Una pila reversible suministra idealmente 1,2 J de energía eléctrica por cada culombio. ¿Qué diferencia de potencial corresponde? | La energía por unidad de carga se mide en voltios. El valor es 1,2 V.
En una reacción, M se oxida a M²⁺ y dos X⁺ se reducen. Escribe la ecuación neta y comprueba la carga. | M+2X⁺→M²⁺+2X. La carga es +2 en ambos lados y se conservan ambos elementos.
En una pila con reacción espontánea de fem E positiva, multiplica la reacción global por tres. ¿Qué pasa con E y con la carga por avance escrito? | La tensión E no cambia. El número de electrones por reacción escrita se triplica, así que también se triplica la carga por mol de ese avance.
`);
curso('electrochem--potentials',`
Un electrodo tiene un potencial de reducción de +0,30 V respecto a una referencia y otro +0,80 V respecto a la misma. ¿Qué mide la diferencia y qué cancela usar la misma referencia? | La diferencia es 0,50 V entre los pares en esas condiciones. El valor arbitrario asignado a la referencia desaparece al restar.
Dos mezclas iguales a la misma temperatura tienen cocientes de reacción diferentes para el sentido escrito: Q=1 y Q=10. Con el mismo E° y n, ¿cuál tiene menor E según Nernst? | E=E°−(RT/nF)ln Q. El logaritmo es cero para Q=1 y positivo para Q=10. La segunda mezcla tiene menor potencial.
`,`
Con T>0, n>0 y Q>0, determina E−E° cuando Q=1. | ln(1)=0. El término de corrección desaparece y E−E°=0.
Para dos condiciones con Q₂/Q₁=100, escribe E₂−E₁ a temperatura constante. | Al restar Nernst se cancelan los potenciales estándar y queda −(RT/nF)ln(100).
En equilibrio E=0 y Q=K. Despeja ln K en función de E°. | Sustituye en 0=E°−(RT/nF)ln K. Se obtiene ln K=nFE°/(RT).
`);
curso('electrochem--electrolysis',`
Una celda ideal deposita un metal desde M²⁺ con eficiencia de corriente del 100 %. Pasan dos moles de electrones. ¿Cuánto metal se deposita en moles? | Cada ion necesita dos electrones. Dos moles de electrones permiten depositar un mol de metal.
Dos ensayos entregan la misma carga para el mismo ion pero uno dedica un 20 % de la corriente a otra transformación. ¿Qué masa deposita respecto al ensayo ideal? | Solo el 80 % de la carga se emplea en depositar metal. A igual especie y valencia se obtiene el 80 % de la masa ideal.
`,`
Deduce m=MQ/(zF) para un ion de masa molar M que necesita z electrones. | Q/F son los moles de electrones. Divide por z para obtener moles de metal y multiplica por M para convertirlos en masa. Supone eficiencia total.
`);
curso('electrochem--batteries','',`
Una batería ideal de capacidad 2 Ah mantiene 3 V constantes durante la descarga. Calcula por separado carga y energía. | Dos amperios hora equivalen a 7.200 C. La energía es VQ=21.600 J, o 6 Wh. Capacidad en Ah y energía en Wh miden cosas diferentes.
`);
curso('electrochem--fuelcells',`
Una pila didáctica ideal marca 0,8 V y suministra 0,25 A. ¿Qué potencia entrega al circuito? | Multiplica la energía por carga por la carga por segundo. P=VI=0,20 W.
Una maqueta muestra solo un cable entre las dos semirreacciones de una pila de combustible. ¿Qué otra vía de transporte debe representar? | Hace falta una vía iónica interna que permita cerrar el circuito y mantener el balance de carga entre compartimentos.
Un generador entrega energía mientras recibe reactivos de depósitos externos. ¿Por qué su tiempo de funcionamiento no se deduce únicamente de la masa de los electrodos? | Los reactivos consumidos proceden de los depósitos. La duración depende de sus cantidades, del consumo y de las condiciones de operación.
Dos sistemas reciben igual energía química y entregan respectivamente 40 y 55 J eléctricos de cada 100 J recibidos. ¿Cuál convierte mayor fracción y por cuánto? | Las eficiencias son 40 % y 55 %. El segundo supera al primero en 15 puntos porcentuales.
Una celda entrega la misma tensión durante dos ensayos pero el segundo dura el doble a igual corriente. ¿Cambia la energía y qué pasa con la potencia? | VI permanece igual, por lo que la potencia no cambia. Al duplicarse el tiempo se duplica la energía entregada.
`,`
Balancea el recuento de átomos en 2H₂+O₂→2H₂O. | A ambos lados hay cuatro átomos de H y dos de O. La ecuación conserva los dos elementos.
Para esa reacción global, ¿cuántos electrones se intercambian formalmente por dos moles de H₂? | Cada H pasa de número de oxidación 0 a +1. Cuatro moles de átomos de hidrógeno ceden cuatro moles de electrones.
Si la carga ideal entregada es 3F y se transfieren dos moles de electrones por mol de H₂ consumido, calcula los moles de H₂. | La carga corresponde a tres moles de electrones. Divide por dos y resultan 1,5 moles de H₂ en el modelo.
Una celda entrega trabajo eléctrico reversible máximo −ΔG. ¿Qué signo de ΔG permite entregar trabajo positivo en el sentido indicado? | Se necesita ΔG<0. El signo negativo convierte la disminución de energía libre en un máximo de trabajo positivo entregado.
`);
curso('graphs--konigsberg','',`
¿Tiene un ciclo euleriano el grafo conectado con grados 2, 2, 2, 2? | Sí. Todos los vértices tienen grado par. Al entrar en un vértice se puede emparejar la llegada con una salida.
Un multigrafo no dirigido conexo tiene exactamente dos vértices impares, P y Q. Si hay un recorrido que usa cada arista una vez, ¿dónde debe comenzar y terminar? | Los vértices interiores usan sus aristas por parejas. Los únicos extremos posibles son P y Q en uno u otro orden. Bajo la conectividad dada ese recorrido existe.
La sucesión de grados de un supuesto grafo no dirigido es 2, 3, 4, 4. ¿Qué comprobación lo descarta? | La suma es 13. Cada arista aporta dos extremos al recuento, por lo que la suma de grados debe ser par.
Dos triángulos disjuntos tienen todos sus grados pares. ¿Se pueden recorrer todas sus aristas en un único paseo cerrado? | No. Los componentes con aristas no están conectados. La paridad por sí sola no permite atravesar el espacio entre componentes.
Un grafo conexo tiene cuatro vértices impares. Añades una arista entre dos de ellos. ¿Cómo cambia la posibilidad de un recorrido euleriano abierto? | Ambos extremos pasan a ser pares y quedan dos impares. La conectividad se conserva, así que ahora hay un recorrido abierto entre los otros dos.
En un multigrafo se añade un lazo a un vértice par. ¿Pasa a ser impar? | Un lazo incide dos veces en el mismo vértice. El grado aumenta en dos y conserva la paridad.
En una red dirigida, ¿qué igualdad de grados es necesaria en cada vértice para un circuito que use cada arco una vez? ¿Basta sin asegurar conexión alguna? | Cada entrada necesita una salida, luego los grados de entrada y salida deben coincidir. Dos ciclos dirigidos disjuntos muestran que la igualdad sola no basta.
`);
curso('graphs--shortest',`
Un tren lento directo tarda 25 minutos. La alternativa tarda 8 minutos en el primer tramo y 10 en el segundo, con una espera de 12. ¿Qué ruta minimiza tiempo total y qué coste faltaría si solo se registran tramos? | La alternativa tarda 8+12+10=30 minutos. El directo tarda 25. Faltaría representar la espera del transbordo.
`,`
En una cadena A–B–C de pesos positivos a y b, se añade A–C de peso c. Da la distancia entre A y C para cualquier c positivo. | Las dos rutas simples cuestan a+b y c. La distancia es el mínimo de ambas. Cuando coinciden hay dos caminos mínimos.
Si se multiplican todos los pesos no negativos de un grafo por el mismo k>0, demuestra que se conserva el conjunto de caminos mínimos. | La longitud de cualquier camino pasa a ser k veces su longitud previa. La multiplicación por un positivo conserva desigualdades e igualdades entre todas las rutas.
`);
curso('graphs--coloring',`
Cuatro asignaturas tienen exámenes incompatibles por parejas. ¿Cuántas franjas hacen falta si una franja es un color? | Cada asignatura necesita un color distinto de las otras tres, pues forma con ellas un grafo completo de cuatro vértices. Cuatro franjas bastan y son necesarias.
Cinco casas forman una calle circular. Solo casas vecinas deben tener colores distintos. ¿Puede el ayuntamiento usar dos pinturas? | Alternar colores en un ciclo de longitud impar deja iguales la primera y la última, que son vecinas. Un tercer color en la quinta casa permite completar el reparto.
Dos grupos de puestos solo tienen incompatibilidades entre grupos. ¿Cuántas franjas garantizan un horario si hay al menos una incompatibilidad? | Asigna una franja a cada grupo. Dentro de un grupo ningún par choca. Una franja sería insuficiente por la incompatibilidad existente, de modo que el mínimo es dos.
Un mapa de cuatro comarcas tiene un punto donde se tocan las cuatro, pero se consideran vecinas solo si comparten un tramo de frontera. ¿Ese punto obliga por sí solo a usar cuatro colores? | No. Un punto compartido no añade por sí solo las seis aristas de incompatibilidad por tramos. Hay que determinar qué parejas comparten longitud positiva.
Dos horarios sin incompatibilidades mutuas requieren, por separado, tres y cinco turnos. ¿Cuántos turnos se necesitan al organizarlos juntos? | Los mismos turnos pueden reutilizarse en ambos horarios. Cinco son necesarios para el segundo y alcanzan también para el primero.
Una empresa colorea un triángulo con tres frecuencias. Se añade una antena que interfiere con las tres anteriores. ¿Puede reutilizar una de esas tres frecuencias? | La nueva antena es vecina de las tres que ya usan colores distintos. Necesita una cuarta. El grafo pasa a ser K₄.
`,`
Calcula el número cromático del camino de cuatro vértices. | Una arista exige al menos dos colores. Alternar A,B,A,B da una coloración válida con dos.
Calcula el número cromático de un conjunto no vacío de vértices sin aristas. | Un mismo color sirve para todos y, al haber vértices, hace falta al menos uno.
Encuentra una cota inferior para χ(G) si G contiene K₅ como subgrafo. | Los cinco vértices del subgrafo son vecinos por parejas y necesitan cinco colores distintos. Por tanto χ(G)≥5.
Un grafo tiene una coloración con cuatro colores. ¿Qué desigualdad permite afirmar esto y qué falta para demostrar igualdad? | Permite afirmar χ(G)≤4. Para la igualdad hay que demostrar además que ninguna coloración con tres colores es posible.
¿Puede aumentar χ al borrar una arista de un grafo? | No. Toda coloración válida antes sigue siendo válida después. Puede mantenerse o disminuir.
Demuestra que un árbol con al menos una arista es bipartito utilizando la distancia desde una raíz. | Colorea según la paridad de la distancia a la raíz. En un árbol cada arista une un padre con un hijo, cuyas distancias difieren en uno. Sus colores son distintos.
Dos grafos disjuntos G y H se unen añadiendo todas las aristas entre sus vértices. Determina el número cromático de la unión así conectada. | Ningún color usado en G puede usarse en H porque todas las parejas entre ambos son vecinas. Hacen falta χ(G)+χ(H), y dos paletas disjuntas alcanzan esa cota.
`);
curso('graphs--trees','',`
Un grafo simple conexo tiene n vértices y n aristas. ¿Cuántas aristas hay que retirar como mínimo para obtener un árbol generador? | Un árbol generador tiene n−1 aristas y existe por conectividad. Basta retirar una arista de un ciclo, que conserva la conectividad. No puede bastar retirar cero.
`);
curso('graphs--hamilton',`
Un museo tiene una sala central y cuatro laterales, cada una conectada solo con la central. ¿Puedes visitar las cinco una sola vez en un recorrido abierto? | Un camino simple puede usar como máximo dos salas laterales, una al principio y otra al final, porque solo puede pasar por el centro una vez. No podrás incluir las cuatro.
Un repartidor recorre un anillo de seis barrios y regresa al inicial. ¿Podría su ruta ser a la vez euleriana y hamiltoniana en el grafo formado solo por ese anillo? | Sí. Una vuelta pasa por cada vértice una vez antes del regreso y utiliza cada arista una vez. Las dos propiedades coinciden en este ejemplo.
Un edificio tiene dos alas con salas y una única puerta entre ellas. ¿Puede un circuito visitar todas las salas una sola vez y regresar sin repetir esa puerta? | Para entrar a la otra ala y volver harían falta dos pasos entre las alas. La única puerta es un puente. Un ciclo hamiltoniano no puede contenerlo.
`,`
Enumera un ciclo hamiltoniano de K₃,₃ con clases A,B,C y x,y,z. | A–x–B–y–C–z–A alterna clases. Cada par consecutivo es una arista y antes del regreso aparecen los seis vértices una sola vez.
Si un grafo hamiltoniano pierde una arista que no pertenece a un ciclo hamiltoniano conocido, ¿se conserva necesariamente algún ciclo hamiltoniano? | Sí. El ciclo conocido no usaba esa arista y permanece entero.
Un grafo conexo tiene un vértice de corte. Al quitarlo quedan dos componentes no vacíos. Demuestra que no puede contener un ciclo hamiltoniano. | Al quitar un vértice de un ciclo hamiltoniano quedaría un camino que conecta todos los otros vértices. Dos componentes separados hacen imposible ese camino.
`);
curso('digital--gates',`
Una lámpara debe encenderse cuando tanto la puerta como la ventana están cerradas y permanecer apagada en los demás casos. Usas 1 para cerrado. ¿Qué salida esperas para (1,0) y qué puerta representa la regla? | Falta una de las dos condiciones. La salida es 0 y la puerta es AND.
Dos pulsadores encienden un aviso si al menos uno está activo. Al pulsar ambos el aviso se apaga. ¿Concuerda el circuito con el encargo? | La regla pedida es OR y daría 1 en (1,1). Apagarse en ese caso es compatible con XOR, que distingue una sola entrada activa.
Una luz debe encenderse cuando las posiciones de dos interruptores sean distintas. Si se invierten ambos a la vez, ¿qué pasa con la luz? | La condición de igualdad o diferencia se conserva al invertir los dos bits. La salida XOR no cambia.
En un control se considera 1 igual a alarma. El sensor produce 1 cuando todo está bien. ¿Qué función de un bit adapta ambas convenciones? | Se necesita NOT. Convierte el 1 de estado correcto en alarma 0 y el fallo 0 en alarma 1.
`,`
Evalúa (A OR B) AND NOT A en A=0, B=1. | A OR B da 1 y NOT A también da 1. La conjunción final vale 1.
Para las entradas 00, 01, 10, 11, escribe la salida de XOR en ese orden. | XOR vale 1 exactamente cuando los bits difieren. La secuencia es 0,1,1,0.
Simplifica A AND (A OR B) considerando los dos posibles valores de A. | Si A=0 la conjunción es cero y si A=1 el segundo factor es uno. El resultado coincide siempre con A.
¿Son equivalentes NOT(A AND B) y NOT A AND NOT B? Da una entrada que decida la cuestión. | Con A=1 y B=0, la primera expresión vale 1 y la segunda 0. No son equivalentes.
Determina cuántas funciones diferentes existen de dos bits de entrada a un bit de salida. | La tabla tiene cuatro filas y en cada una se puede elegir 0 o 1 independientemente. Hay 2⁴=16 funciones.
Con A XOR B=1 y A AND B=0, ¿se determina un único par ordenado (A,B)? | No. Tanto (0,1) como (1,0) cumplen las condiciones. Saber cuál entrada vale 1 requiere otro dato.
`);
curso('digital--nand',`
Un kit solo incluye puertas NAND. ¿Cómo conectarías un interruptor a ambas entradas para que una luz muestre el valor contrario? | Une ambas entradas a A. La salida es NOT(A AND A), igual a NOT A.
Una alarma debe permanecer apagada solo cuando dos sensores están activos. ¿Basta una NAND estándar al interpretar 1 como alarma encendida? | Sí. NAND da cero únicamente con dos unos. En los otros tres estados la alarma vale uno.
Una técnica invierte con NAND una señal y después la vuelve a invertir del mismo modo. ¿Cómo puede comprobar con un interruptor si el conjunto funciona? | Prueba los dos valores. La salida de dos inversiones debe coincidir con la entrada en ambos, cero con cero y uno con uno.
Dos pulsadores deben encender una luz solo al pulsar ambos, pero solo hay puertas NAND. ¿Cuántas puertas bastan y cómo se enlazan? | Una primera NAND entrega la negación de AND. Una segunda con sus entradas unidas a esa salida vuelve a negarla y recupera AND.
Un diseño debe realizar OR con NAND sin contactos normalmente cerrados. ¿Qué cambios hacen falta antes de la última NAND? | Invierte A y B con dos NAND individuales de entradas unidas. La NAND final calcula NOT(NOT A AND NOT B), equivalente a OR.
`,`
Escribe la tabla de NAND para 00,01,10,11. | La conjunción vale 0,0,0,1. Al negarla resulta 1,1,1,0.
Sea U=NAND(A,B). Expresa NAND(U,U) en función de A y B. | Une dos veces U y obtienes NOT U. Como U=NOT(A AND B), la doble negación da A AND B.
Simplifica NAND(A,1) y NAND(A,0). | A AND 1=A y A AND 0=0. Al negar se obtiene NOT A y 1, respectivamente.
¿Puede una sola NAND conectada solo a copias de una entrada A producir una salida constante? | Con ambas entradas iguales, la salida es NOT A. Toma ambos valores al cambiar A. Haría falta otra conexión o una constante.
Define U=NAND(A,B), V=NAND(A,U), W=NAND(B,U). Determina NAND(V,W) cuando las entradas son iguales y cuando difieren. | Para 00 y 11, V y W valen ambos 1, así que la salida es 0. Para 01 o 10 exactamente uno de V,W vale 0 y la salida es 1. La red implementa XOR.
`);
curso('digital--memory',`
Un pulsador manda encender una luz que debe seguir encendida al soltarlo. ¿Qué propiedad falta a una función pura de la posición actual del pulsador? | Con el pulsador suelto hay que distinguir si se pulsó antes. Hace falta un estado almacenado que dependa de la historia.
Un registro D captura solo en el flanco ascendente. D vale 1 justo antes del flanco y después pasa a 0 lejos de él. Si se cumplen los tiempos requeridos, ¿qué conserva Q hasta el próximo flanco? | En el flanco capturó 1. Un cambio posterior en D no modifica Q antes del siguiente flanco activo.
Dos registros en serie se disparan en el mismo flanco. Al principio Q₁=0 y entra D₁=1. ¿Qué recibe el segundo en ese primer flanco ideal? | Captura el valor previo de Q₁, que era cero. El uno aparece en Q₁ tras el flanco y puede pasar al segundo en el siguiente.
`,`
¿Cuántos estados distintos puede distinguir un registro de cinco bits? | Cada posición admite dos valores independientes. Hay 2⁵=32 estados.
Un contador binario de tres bits parte de 110 y suma uno en cada flanco, con desbordamiento modular. ¿Qué muestra tras dos flancos? | 110 pasa a 111 y después a 000. La cuenta se realiza módulo 8.
Un biestable con regla Q siguiente=Q XOR T empieza en Q=1 y recibe T=1,0,1 en tres flancos. Calcula la secuencia de Q. | T=1 invierte el estado y T=0 lo conserva. Tras los flancos se obtiene 0,0,1.
`);
curso('constructions--tools',`
Una regla sin marcas une dos puntos dados sobre papel. Un compañero dice que también puede leer la longitud en centímetros con ella. ¿Qué operación permite realmente el instrumento ideal? | Permite trazar la recta por los dos puntos o prolongarla. La lectura directa en centímetros necesitaría una escala o una unidad construida por separado.
Para copiar una distancia desde un punto nuevo, una alumna dibuja una circunferencia de radio dado y elige «el» punto en ella. ¿Qué dato puede faltar si necesita un único punto? | La circunferencia impone distancia, pero contiene muchos puntos. Una semirrecta de dirección dada selecciona una de sus intersecciones si parte del centro.
`,`
Dos rectas distintas del plano euclídeo tienen ecuaciones y=2x+1 e y=2x−3. ¿Puede una construcción obtener un nuevo punto finito por intersección de ambas? | Tienen la misma pendiente y distintas ordenadas. Son paralelas y no tienen intersección finita.
Dos circunferencias tienen radios 2 y 3 y sus centros distan 6. ¿Cuántos puntos de corte ofrece esa operación? | La suma de radios es 5, menor que la distancia entre centros. Las circunferencias quedan separadas y no ofrecen puntos.
Dos circunferencias iguales de radio r>0 tienen centros a distancia 2r. ¿Qué punto común producen? | La distancia es la suma de radios y tocan exteriormente. El único punto común es el punto medio de los centros.
¿Basta construir dos puntos distintos equidistantes de A y B para trazar su mediatriz cuando A≠B? | Sí. Todos los puntos equidistantes forman una recta, la mediatriz. Dos puntos distintos de ella la determinan.
`);
curso('constructions--bisect',`
Quieres partir un ángulo de un marco en dos ángulos iguales sin transportador. Marcas puntos a igual distancia del vértice sobre sus lados y trazas arcos de igual radio desde esas marcas. ¿Por qué unir el vértice con una intersección interior de los arcos da la bisectriz? | Los triángulos comparten la unión al vértice y tienen iguales las otras dos parejas de lados. La congruencia por tres lados iguala los dos ángulos en el vértice. Escoge una intersección interior distinta del vértice.
`);
curso('constructions--perp',`
En una calle recta marcas dos puntos equidistantes de una farola situada en la calle. Desde ambas marcas trazas arcos iguales que se cortan fuera de ella. ¿Qué recta obtienes al unir la farola y ese cruce? | Ambos puntos de la nueva recta equidistan de las dos marcas. Determinan su mediatriz, que corta perpendicularmente la calle en la farola.
Una antena exterior a una carretera recta es centro de una circunferencia que corta la carretera en A y B. ¿Qué punto del segmento AB es el pie de la perpendicular desde la antena? | El punto medio. El centro equidista de A y B y pertenece a su mediatriz. La mediatriz pasa por el punto medio y es perpendicular a la carretera.
Un carpintero dibuja dos arcos de igual radio desde A y B para levantar su mediatriz. El radio es menor que media separación AB. ¿Por qué falla la construcción? | La suma de radios queda por debajo de AB. Los arcos no se cruzan. Para obtener dos intersecciones distintas necesita un radio mayor que AB/2.
`);
curso('constructions--tangent',`
En un plano hay un jardín circular de centro O y un punto exterior P. Dibujas la circunferencia de diámetro OP y se corta con el jardín en T. ¿Por qué PT roza el borde en T? | El ángulo OTP es recto por estar inscrito en una semicircunferencia. PT es perpendicular al radio OT en su extremo y por eso es tangente.
`,`
Una circunferencia tiene radio 5 y OP=13 con P exterior. Halla la longitud de un segmento tangente desde P. | Radio y tangente son perpendiculares. En el triángulo rectángulo, PT²=13²−5²=144. La longitud positiva es 12.
`);
curso('constructions--gauss',`
Un club quiere dibujar polígonos regulares exactos con regla sin marcas y compás. ¿Cómo encaja un polígono de 15 lados en el criterio 2ᵏ por producto de primos de Fermat distintos? | 15=3·5. Ambos son primos de Fermat y no se repiten. El criterio permite la construcción.
Un plano exige un nonágono regular exacto. ¿Por qué la divisibilidad por 3 no basta para construirlo del mismo modo que un triángulo? | 9=3² repite el factor impar 3. El criterio de constructibilidad solo admite primos de Fermat impares distintos.
Un diseñador ya construyó un pentágono regular inscrito. ¿Qué debe hacer para obtener diez vértices equiespaciados en la misma circunferencia? | Biseca cada ángulo central entre dos vértices vecinos. Sus intersecciones intermedias con la circunferencia dividen cada arco en dos.
Una imprenta compara un polígono de 16 lados con otro de 18. ¿Cuáles son construibles exactamente con los útiles ideales? | 16 es una potencia de dos. En cambio 18=2·3² repite un primo impar. Solo el de 16 cumple el criterio.
Una moneda heptagonal parece tener sus siete lados iguales a simple vista. ¿Prueba su existencia que el heptágono regular es construible con regla y compás? | No. Una fabricación aproximada u otros instrumentos no demuestran una construcción exacta con esos útiles. El factor 7 no es un primo de Fermat.
`);
curso('constructions--numbers',`
En papel cuadriculado tienes un segmento de longitud 1. ¿Cómo obtendrías uno de longitud √5 sin medir decimales? | Construye un triángulo rectángulo con catetos 1 y 2. Pitágoras da hipotenusa √(1²+2²)=√5. El segmento de longitud 2 se consigue transportando dos veces la unidad.
Un compañero sostiene que ninguna longitud irracional puede construirse. ¿Qué dibujo pequeño lo refuta? | Un cuadrado de lado unidad tiene diagonal √2 por Pitágoras. Es irracional y se obtiene uniendo dos vértices opuestos.
`);
curso('constructions--impossible',`
Una maqueta pide duplicar exactamente el volumen de un cubo de arista 1. ¿Por qué no basta construir una diagonal de longitud √2? | El cubo de √2 es 2√2. La arista buscada debe ser ∛2. Su polinomio mínimo tiene grado 3, que no es potencia de dos, y por ello esa longitud no es construible con regla y compás.
Un alumno triseca un ángulo de 90° dibujando uno de 30°. ¿Resuelve ese éxito el problema clásico de trisecar cualquier ángulo con regla y compás? | Solo resuelve un caso particular. Un procedimiento general tendría que funcionar también para 60°, cuya trisección exacta requeriría construir 20°, imposible con esos útiles.
`);
curso('computability--machines',`
Una máquina de cinta tiene un estado que se repite, pero su cabezal ocupa una casilla diferente. ¿Puedes asegurar que desde ahí se repetirá todo el cómputo? | El estado interno por sí solo no describe la configuración. También importan la posición y el contenido de la cinta. Repetir la configuración completa sí fuerza la repetición en una máquina determinista.
Una máquina nunca escribe pero puede avanzar una casilla por paso. En una cinta con tres unos seguidos de blanco busca el primer blanco desde el primer uno. ¿Qué información usa para detenerse? | Lee cada símbolo y avanza mientras sea uno. Tras tres avances ve el blanco. Su decisión depende del símbolo leído y del estado en ese paso.
Dos simuladores usan nombres de estado diferentes y realizan exactamente los mismos cambios de símbolo y desplazamientos tras renombrarlos. ¿Tiene que cambiar la función que calculan? | No. Una correspondencia uno a uno entre estados, incluidos inicial y finales, preserva todas las transiciones observables y, por tanto, el resultado.
`);
curso('computability--programming',`
Un programa de dibujo calcula 7+5 dando un paso horizontal por cada unidad del segundo sumando, desde la posición 7. ¿Qué debe conservar para saber cuándo detenerse? | Puede guardar un contador de pasos pendientes inicializado a 5 y reducirlo en cada avance. Al llegar a cero, la posición es 12.
Una máquina imprime 0 y termina para cualquier entrada. ¿Qué función calcula y por qué el hecho de terminar no garantiza resolver cualquier encargo? | Calcula la función constante cero. Terminar garantiza una salida, pero hay que comprobar además que coincida con la función pedida.
Un robot mueve una ficha a la derecha hasta encontrar una marca. La pista puede ser infinita y carecer de marca. ¿Para qué entradas queda garantizada la terminación? | Hay garantía si existe una marca a distancia finita en la dirección explorada. Sin ella podría avanzar para siempre.
Una biblioteca guarda números naturales en notación unaria. ¿Cómo se distingue el número 3 de tres registros que contienen el número 1? | Hace falta una convención de límites entre registros. Por ejemplo, usar un separador distinto de la marca unaria. Sin delimitación, la cadena de tres marcas es ambigua.
Un simulador ejecuta primero P y después Q sobre la salida de P. Si P no termina con cierta entrada, ¿qué ocurre con la composición para esa entrada? | La ejecución no alcanza la llamada a Q. La composición queda indefinida allí en este modelo secuencial.
Un programa correcto para entradas no vacías falla solo en la lista vacía. ¿Qué diferencia hay entre restringir su especificación y arreglar el programa? | Restringirla excluye la lista vacía de los casos prometidos. Arreglarlo exige definir el resultado esperado para esa lista y modificar la ejecución para obtenerlo.
`,`
Si P calcula f(n)=2n y Q calcula g(n)=n+1, compara P seguido de Q con Q seguido de P. | Primero P y luego Q produce 2n+1. El orden contrario da 2(n+1)=2n+2.
Una búsqueda sobre enteros no negativos prueba sucesivamente 0,1,2,… y termina al encontrar uno con propiedad decidible R. ¿Qué condición garantiza que acabe? | Debe existir algún entero finito que cumpla R. Cada prueba individual termina, pero si ninguno cumple, la búsqueda completa no termina.
`);
curso('computability--universal',`
Una máquina universal recibe una descripción de otra máquina y sus datos. ¿Simularla garantiza que devolverá una respuesta cuando la máquina descrita entra en un bucle? | Una simulación fiel reproduce también los pasos que nunca terminan. Poder simular un programa no equivale a decidir de antemano si acabará.
`,`
Distingue las dos entradas conceptuales de U(código,x). ¿Qué representa U(código,código)? | La primera entrada especifica el programa y la segunda su dato. La segunda expresión representa simular ese programa tomando su propia descripción como dato, si la codificación es válida.
`);
curso('computability--dominoes',`
Una caja tiene fichas con una palabra arriba y otra abajo. Solo hay una ficha con «a» arriba y «aa» abajo. ¿Puedes igualar las dos filas repitiéndola un número positivo de veces? | Tras n repeticiones las longitudes son n y 2n. Para n>0 difieren. La secuencia vacía no cuenta en el problema de correspondencia.
Una ficha tiene «ab» arriba y «ab» abajo. Un compañero propone buscar secuencias de diez fichas para saber si hay solución. ¿Qué test inmediato basta aquí? | Esa ficha ya iguala las palabras con una secuencia no vacía de longitud uno.
Hay dos fichas, 1=(a,ab) y 2=(ba,a), escritas como (arriba, abajo). ¿La secuencia 1,2 resuelve el rompecabezas? | La fila superior es a seguida de ba, es decir, aba. La inferior es ab seguida de a, también aba.
En una prueba parcial, la fila superior empieza «ab» y la inferior empieza «ac». ¿Se puede reparar esa segunda letra añadiendo más fichas al final? | No. Concatenar solo prolonga las palabras. Las segundas letras ya difieren y permanecerán en esa posición.
Una biblioteca enumera todas las secuencias de fichas por longitud y verifica cada una. ¿Qué garantiza si existe solución y qué sucede si no la hay? | Una solución finita acabará apareciendo y podrá verificarse. En una instancia sin solución, la enumeración no certificará por sí sola el fracaso y puede seguir indefinidamente.
Todas las fichas de una caja tienen la palabra superior estrictamente más larga que la inferior. ¿Necesitas probar combinaciones para descartar soluciones? | Cada ficha aumenta la diferencia de longitudes en una cantidad positiva. Toda secuencia no vacía deja arriba una palabra más larga.
`);
curso('spectroscopy--light','',`
Dos fotones viajan en el vacío con frecuencias f y 3f. Compara energías y longitudes de onda. | E=hf y λ=c/f. El segundo fotón tiene triple energía y un tercio de la longitud de onda.
`);
curso('spectroscopy--ir',`
Dos muestras muestran una banda en la misma posición infrarroja. ¿Basta esa coincidencia para afirmar que son la misma sustancia? | Distintas moléculas pueden compartir modos de vibración o grupos funcionales con bandas cercanas. Hacen falta otras bandas o información independiente.
Un muelle más rígido representa un enlace con la misma masa reducida que otro. ¿Hacia dónde se desplaza su frecuencia vibracional en el modelo armónico? | La frecuencia es proporcional a √k para masa fija. Al crecer la rigidez, sube la frecuencia y también el número de onda.
Se sustituye un átomo por un isótopo más pesado sin alterar apreciablemente la constante del enlace. ¿Qué cambio se espera en la banda asociada al estiramiento si aumenta la masa reducida? | La frecuencia es inversamente proporcional a la raíz de la masa reducida. Aumentarla desplaza el modo a menor frecuencia.
`,`
Convierte una longitud de onda de 10 μm en número de onda en cm⁻¹. | Diez micrómetros son 0,001 cm. Su inversa es 1.000 cm⁻¹.
Con masas iguales m y m, calcula la masa reducida μ=m₁m₂/(m₁+m₂). | Al sustituir queda m²/(2m)=m/2.
Si la constante de fuerza de un oscilador se multiplica por cuatro y μ se mantiene fija, ¿qué pasa con ν? | El factor es √4=2. La frecuencia se duplica.
Para ν=(1/2π)√(k/μ), despeja k y comprueba su dependencia de ν. | Multiplica por 2π y eleva al cuadrado. Queda k=4π²μν², proporcional al cuadrado de la frecuencia para masa constante.
¿Es toda vibración molecular activa en el espectro infrarrojo dipolar? Expresa el criterio. | Debe cambiar el momento dipolar al variar la coordenada normal. Un modo que no lo cambia puede ser inactivo en esa aproximación.
Compara dos bandas, 1.500 y 3.000 cm⁻¹. ¿Qué razón hay entre sus energías cuánticas? | E=hc por el número de onda en unidades coherentes. La banda de 3.000 corresponde al doble de energía.
`);
curso('spectroscopy--nmr-env',`
En etano libre en disolución y con rotación rápida, ¿cuántos entornos usuales de protones esperas por simetría? | Los dos metilos son equivalentes y la rotación intercambia los protones dentro de cada metilo. En esas condiciones se espera un entorno de los seis protones.
Dos frascos dan una sola señal de protón cada uno. ¿Se deduce que contienen la misma molécula? | No. Muchas estructuras distintas tienen un único entorno de protones. Posición de la señal, composición y otras medidas aportan información adicional.
Una molécula simétrica tiene dos grupos metilo intercambiables por simetría en un medio aquiral. ¿Cuántas señales distintas deben atribuirse solo a esos dos grupos equivalentes? | Con equivalencia química en esas condiciones, una sola señal corresponde a los seis protones de ambos grupos.
Un alumno agrupa protones porque ambos son de «un CH₃», pero uno está junto a O y el otro a un grupo distinto. ¿Qué debe comprobar antes de reunirlos? | Verifica si una simetría o un intercambio rápido relaciona realmente las posiciones. El nombre CH₃ por sí solo no iguala sus entornos electrónicos.
`);
curso('spectroscopy--nmr-shift',`
Una señal está a 2 ppm en dos espectrómetros de protones de 300 y 600 MHz con la misma referencia. ¿Qué separación en Hz respecto a la referencia tiene en cada uno? | Una ppm equivale a 300 Hz en el primero y a 600 Hz en el segundo. La separación es 600 Hz y 1.200 Hz respectivamente.
`,`
Una señal está 900 Hz por encima de la referencia en un aparato de 300 MHz. Calcula δ en ppm. | Divide 900 Hz por 300 MHz usando que 1 ppm equivale a 300 Hz. Da 3 ppm.
Dos señales difieren 0,4 ppm en un aparato de 500 MHz. ¿Cuántos Hz las separan? | Cada ppm corresponde a 500 Hz. El intervalo vale 0,4·500=200 Hz.
Para idéntica referencia y frecuencia de observación, compara δ si la diferencia de frecuencia de una señal pasa de 100 a 150 Hz. | δ es proporcional al desplazamiento en Hz en ese aparato. Se multiplica por 1,5. El signo se conserva cuando ambas diferencias tienen el mismo signo.
`);
curso('distributions--random-variables',`
En una feria, X es el número de caras en dos monedas justas independientes. ¿Qué valor de X puede salir de dos maneras diferentes? | X=1 ocurre con cara–cruz y cruz–cara. Los valores 0 y 2 corresponden cada uno a un solo resultado elemental.
En un juego se gana 4 € con probabilidad 1/4 y se pierden 2 € en caso contrario. ¿Cuál es la ganancia esperada por partida? | La media ponderada es 4·(1/4)−2·(3/4)=−0,50 €. Es una media de largo plazo y no una ganancia realizable en una partida.
Una variable cuenta personas y tiene esperanza 2,7. ¿Revela ese decimal un error en la tabla de probabilidades? | No necesariamente. La variable toma enteros en cada observación, pero su media ponderada puede ser fraccionaria.
La altura de una persona se anota al centímetro más cercano. ¿Cómo distinguirías la altura modelada como continua del valor que almacena la tabla? | La magnitud física puede modelarse en un continuo. El registro redondeado cae en una cuadrícula discreta de centímetros.
`);
curso('distributions--binomial',`
Una caja tiene seis fichas, tres verdes y tres azules. Se extraen dos sin devolver la primera. ¿Es exactamente binomial el número de verdes? | La probabilidad del segundo color cambia con el primero. Las extracciones no son independientes y el modelo exacto es hipergeométrico.
Un detector acierta con probabilidad 0,8 en cada prueba independiente. En cinco pruebas, ¿cuántos aciertos se esperan y se garantiza que ocurran exactamente esos? | La esperanza es 5·0,8=4. Se trata de un promedio bajo el modelo. El resultado de un bloque de cinco puede ser otro entero entre 0 y 5.
`,`
Para X binomial con n=4 y p=1/2, calcula P(X=2). | Hay seis elecciones de dos éxitos y cada patrón tiene probabilidad 1/16. La probabilidad es 6/16=3/8.
Para n ensayos independientes de éxito p, expresa P(X≥1) sin sumar todos los posibles éxitos. | El único caso excluido es que fallen todos, de probabilidad (1−p)ⁿ. El resultado es 1−(1−p)ⁿ.
Una binomial tiene n=12 y media 3. Recupera p y calcula su varianza. | La media np=3 fija p=1/4. La varianza np(1−p)=3·3/4=9/4.
`);
curso('distributions--poisson',`
Llegan de media dos mensajes por minuto a tasa constante según un proceso de Poisson. ¿Qué media corresponde a una ventana de 90 segundos? | Noventa segundos son 1,5 minutos. Multiplicar la tasa por la duración da un parámetro de 3 mensajes.
Un observatorio cuenta de media cuatro destellos por hora en un proceso de Poisson homogéneo. ¿Cuál es la probabilidad de una hora sin destellos? | Para λ=4, P(X=0)=e⁻⁴·4⁰/0!=e⁻⁴, aproximadamente 0,0183.
Dos contadores independientes reciben de media 2 y 5 eventos diarios, ambos de Poisson. ¿Qué modelo describe el total de ambos por día? | La suma independiente es Poisson con parámetro 2+5=7. Si compartieran los mismos eventos, la independencia fallaría.
Un registro de llegadas muestra rachas largas en las que cada evento desencadena otro casi de inmediato. ¿Qué supuesto de un proceso de Poisson homogéneo conviene cuestionar? | La independencia de los incrementos y la tasa condicional constante. Un evento que hace más probable al siguiente introduce dependencia temporal.
`,`
Para X de Poisson y λ>0, calcula P(X=2)/P(X=1) en función de λ. | Al dividir e⁻λ λ²/2 entre e⁻λ λ queda λ/2.
`);
curso('distributions--large-numbers',`
Una moneda justa ha dado cinco caras seguidas. Al invocar la ley de los grandes números, un comentarista anuncia que la próxima tirada tiene que ser cruz. ¿Qué corregirías? | Si las tiradas son independientes, la próxima sigue teniendo probabilidad 1/2 de ser cruz. La ley describe el promedio al crecer el número de pruebas.
Dos encuestas se amplían entrevistando a muchas más personas del mismo grupo sesgado. ¿Garantiza un tamaño enorme que se estime bien la media de toda la ciudad? | Una muestra grande puede estabilizarse alrededor de la media del grupo realmente muestreado. Si ese grupo no representa a la ciudad, el sesgo puede persistir.
`);
curso('oceanwaves--orbits',`
Una boya en agua profunda sube y baja al pasar una ola de pequeña amplitud. ¿Se desplaza una longitud de onda hacia delante con cada cresta en la aproximación lineal? | No. Las partículas describen trayectorias aproximadamente circulares en ese modelo. La cresta avanza mientras el movimiento local es oscilatorio.
Bajo una ola ideal de agua profunda, dos medidores están a distinta profundidad. La amplitud decae como e⁻ᵏᵈ. ¿Qué registra el medidor bajado una profundidad adicional de 1/k? | El factor adicional es e⁻¹, unas 0,368 veces la amplitud anterior. Se compara amplitud de movimiento, no velocidad de la cresta.
`);
curso('oceanwaves--refraction','',`
Para una onda de agua que cruza una frontera recta entre dos profundidades, toma sin θ₁/c₁=sin θ₂/c₂ con ángulos respecto a la normal. Si c₂=c₁/2 y θ₁=30°, halla sin θ₂. | Despeja sin θ₂=(c₂/c₁)sin θ₁. Queda 1/2 por 1/2, es decir, 1/4. La dirección se acerca a la normal.
`);
curso('oceanwaves--seiches',`
Un lago rectangular de 2 km tiene ondas largas que viajan a 4 m/s y extremos cerrados. ¿Qué periodo aproximado tiene su oscilación longitudinal fundamental? | La fundamental ocupa media longitud de onda en el lago. Su periodo es 2L/c=4.000/4=1.000 s, unos 16 min 40 s.
Dos lagos ideales de igual longitud tienen profundidades h y 4h. Para ondas largas c=√(gh). ¿En cuál es menor el periodo fundamental? | El lago profundo tiene el doble de celeridad. Con igual longitud y condiciones de borde, su periodo es la mitad.
En el modo longitudinal fundamental de un lago cerrado, el nivel sube en una orilla al mismo tiempo que baja en la opuesta. ¿Qué observarías en el punto medio ideal? | El punto medio es un nodo de elevación para ese modo. Allí la variación de nivel es pequeña aunque el agua pueda tener movimiento horizontal.
Un registro de nivel tiene un pico cada 12 minutos y otro cada 6 en un lago ideal cerrado. ¿Son compatibles con la fundamental y su segundo armónico? | Sí. El segundo modo tiene el doble de frecuencia y la mitad de periodo. Los periodos son compatibles, aunque por sí solos no identifican el origen.
`,`
Para longitud L y velocidad c en una cuenca ideal cerrada en ambos extremos, expresa f₁. | La longitud de onda fundamental es 2L, de modo que f₁=c/(2L).
Si fₙ=nc/(2L), halla la razón T₃/T₁. | El periodo es el inverso de la frecuencia. La tercera frecuencia es triple y el periodo es un tercio.
De T=2L/√(gh), despeja la profundidad uniforme h. | Primero √(gh)=2L/T. Al elevar al cuadrado y dividir por g se obtiene h=4L²/(gT²).
Una cuenca ideal tiene un extremo cerrado y otro abierto con nodo de elevación. ¿Qué fracción de longitud de onda cabe en su modo más bajo? | Entre un antinodo de elevación en el extremo cerrado y un nodo en el abierto hay un cuarto de longitud de onda. L=λ/4 en ese modelo.
Comprueba las dimensiones de 2L/√(gh) con g en m/s² y h en m. | gh se mide en m²/s² y su raíz en m/s. Dividir una longitud por esa velocidad da segundos.
Si L se triplica y h se multiplica por nueve, compara el periodo fundamental con el anterior. | La celeridad se triplica porque depende de √h. El cociente L/c queda igual y el periodo se conserva.
`);
curso('fluids--bernoulli',`
En una tubería horizontal ideal, el agua aumenta su rapidez de 2 a 4 m/s. Con densidad 1.000 kg/m³, ¿cuánto baja la presión estática según Bernoulli? | El aumento de presión dinámica es ρ(4²−2²)/2=6.000 Pa. A igual altura y sin pérdidas, la presión estática baja esa cantidad.
Una tubería real de sección constante pierde presión entre dos puntos de igual altura aun con la misma rapidez. ¿Qué hipótesis de la fórmula ideal puede fallar? | La viscosidad y las pérdidas por rozamiento convierten energía mecánica en interna. La versión sin pérdidas no recoge esa caída de presión.
`,`
Para un fluido ideal estacionario e incompresible, escribe Bernoulli entre dos puntos de una misma línea de corriente. | p₁+ρv₁²/2+ρgz₁=p₂+ρv₂²/2+ρgz₂, si no hay aportes externos ni pérdidas mecánicas entre ellos.
Por una misma línea de corriente de agua ideal circula un flujo estacionario sin pérdidas ni bombas. Si v₁=v₂ y z₂−z₁=3 m, calcula p₁−p₂ con ρ=1.000 kg/m³ y g=10 m/s². | Se cancelan las presiones dinámicas y queda ρg·3=30.000 Pa con ρ=1.000 kg/m³.
Un tubo de corriente reduce a la mitad su área con caudal constante de un líquido incompresible. ¿Por qué factor cambia la presión dinámica ρv²/2? | La continuidad Av constante duplica v. El término cuadrático se multiplica por cuatro.
Comprueba que ρgz tiene las mismas unidades que la presión. | (kg/m³)(m/s²)(m)=kg/(m·s²)=N/m², que es un pascal.
En un punto de estancamiento ideal a la misma altura que la corriente entrante de rapidez v, calcula la diferencia p estancamiento−p corriente. | La velocidad final es cero. El término dinámico se convierte en estático, dando una diferencia ρv²/2.
`);
curso('fluids--siphons','',`
Un sifón ideal descarga a la atmósfera desde un depósito grande abierto. La salida está H por debajo de la superficie y se desprecia el rozamiento. Deduce la rapidez. | Aplica Bernoulli entre la superficie casi en reposo y la salida. Se cancelan las presiones atmosféricas y queda v²/2=gH. La rapidez es √(2gH).
Un sifón ideal lleva un líquido de densidad ρ desde un depósito grande abierto a presión atmosférica. El líquido está casi en reposo en la superficie. La cresta queda a una altura h sobre ella y el líquido pasa por la cresta con rapidez v. Calcula su presión absoluta despreciando pérdidas. | Bernoulli da p cresta=p atm−ρgh−ρv²/2. Usa presión absoluta si se va a comparar con la presión de vapor.
Si los extremos descargan y toman líquido en dos depósitos abiertos con superficies a igual altura, ¿qué diferencia de carga gravitatoria hay entre superficies? | La diferencia de altura y la diferencia de presión atmosférica son ambas cero. No hay un desnivel que sostenga por sí solo flujo permanente con pérdidas.
Un tubo de área uniforme A lleva caudal Q. Expresa el tiempo necesario para transportar un volumen V con Q constante. ¿Entra por separado la altura de la cresta? | El tiempo es V/Q. Si Q ya está fijado, la altura no entra por separado en esta cuenta, aunque puede afectar a si el sifón funciona.
Si p atm=100 kPa, p vapor=3 kPa, ρ=1.000 kg/m³, g=10 m/s² y desprecias el término de velocidad, halla la altura límite ideal antes de llegar a la presión de vapor. | Iguala ρgh a 97.000 Pa. Resulta h=9,7 m. Una velocidad no nula y las pérdidas reducen el margen disponible.
Un sifón ideal cumple v=√(2gH). Si se cuadruplica H manteniendo las otras condiciones y el área, compara velocidades y caudales. | La raíz cuadrada del factor cuatro es dos. La velocidad se duplica y, como Q=Av y A se conserva, el caudal también.
`);
curso('groups--combining',`
Un mosaico se desplaza primero 3 cm al este y luego 2 cm al norte. ¿Cambia el punto final al intercambiar solo esas dos traslaciones? | La suma de los vectores de traslación es (3,2) cm en ambos órdenes. Las traslaciones del plano conmutan.
En un tablero, una pieza en (1,0) se gira 90° antihorarios alrededor del origen y luego se refleja en el eje x. ¿Qué da invertir el orden? | Girar y reflejar da (0,−1). Reflejar primero deja (1,0) intacto y girar después da (0,1). Estas dos simetrías no conmutan.
`);
curso('groups--what-is-a-group',`
Una colección de instrucciones contiene giros de un cuadrado de 0°, 90°, 180° y 270° alrededor de su centro. ¿Qué instrucción deshace 90° antihorarios dentro de la colección? | El giro de 270° antihorarios. La composición es una vuelta completa, equivalente al giro identidad.
Una biblioteca solo permite avanzar una casilla o quedarse quieto en una recta infinita. ¿Esas dos acciones forman un grupo por composición? | No hay cierre, porque dos avances dan un avance de dos casillas que no está en la lista. Además, el avance no tiene allí una acción inversa.
Un reloj de doce horas permite sumar cualquier número de horas módulo doce. ¿Cómo desharías sumar cinco? | Suma siete horas. Cinco más siete es doce, congruente con cero. El cero es la identidad aditiva.
Dos operarios aplican tres simetrías en el mismo orden y solo cambian la agrupación de los cálculos. ¿Qué propiedad garantiza la misma transformación? | La asociatividad de la composición. Cambiar paréntesis conserva la función resultante. Cambiar el orden de las simetrías es una cuestión diferente.
`);
curso('groups--lagrange',`
Un rompecabezas tiene un grupo de simetrías de orden 18. ¿Puede un subgrupo contener exactamente cuatro simetrías? | No. Las clases laterales de un subgrupo finito tienen todas su tamaño y particionan el grupo. Cuatro no divide 18.
Un grupo de 24 movimientos tiene una familia cerrada de 6 movimientos que forma un subgrupo. ¿Cuántas clases laterales tiene? | Cada clase contiene 6 movimientos y las clases no se solapan. El índice es 24/6=4.
`,`
En un grupo finito de orden 15, demuestra que ningún elemento puede tener orden 4. | El subgrupo cíclico generado por ese elemento tendría cuatro elementos. Por Lagrange su orden tendría que dividir 15 y no lo hace.
`);
curso('groups--cyclic',`
En un reloj de doce horas empiezas en 0 y avanzas siempre de 8 en 8. ¿Cuántas posiciones distintas visitas antes de regresar? | La sucesión módulo 12 es 0,8,4,0. Visitas tres posiciones. También se obtiene 12/mcd(12,8)=3.
Un mando gira una rueda de ocho posiciones por saltos de tres hacia delante. ¿Puedes alcanzar todas las posiciones? | Sí. Tres y ocho son coprimos. La suma repetida de tres módulo ocho recorre las ocho clases antes de volver a cero.
Dos personas generan simetrías de un pentágono usando solo el giro mínimo o solo una reflexión. ¿Producen el mismo subgrupo? | El giro de 72° genera cinco rotaciones. Una reflexión repetida solo produce identidad y ella misma. Los órdenes de los subgrupos son distintos.
`);
curso('thermo--temperature','',`
Convierte una diferencia de temperatura de 18 °F en kelvin. ¿Hay que sumar 273,15 en esta operación? | Un intervalo de un grado Celsius equivale a 1,8 grados Fahrenheit. 18/1,8=10 °C de diferencia, equivalentes a 10 K. Los desplazamientos de origen se cancelan en diferencias.
A y B están en equilibrio térmico con C por separado bajo las mismas condiciones. ¿Qué permite concluir el principio cero sobre A y B? | Tienen la misma temperatura. Si se ponen en contacto térmico bajo esas condiciones no hay flujo neto de calor causado por una diferencia de temperatura.
`);
curso('thermo--gas-law',`
Un globo ideal contiene gas a 300 K y mantiene prácticamente la misma presión externa al calentarse hasta 330 K, sin perder gas. ¿Qué incremento porcentual de volumen predice el modelo? | A presión y cantidad constantes, V es proporcional a T absoluta. El cociente es 330/300=1,10. El incremento de volumen es 10 %.
`,`
Para gas ideal a cantidad y temperatura constantes, si V final=3V inicial, calcula p final/p inicial. | pV permanece constante. Triplicar el volumen deja la presión en un tercio.
De pV=nRT despeja la cantidad de sustancia y explica qué presión debe usarse. | n=pV/(RT). La presión y la temperatura deben ser absolutas y las unidades compatibles con R.
Compara dos estados ideales con igual n, p₂/p₁=2 y V₂/V₁=3/4. Calcula T₂/T₁. | Al dividir las ecuaciones se obtiene T₂/T₁=(p₂V₂)/(p₁V₁)=2·3/4=3/2.
`);
curso('thermo--entropy',`
Dos focos ideales están a 400 y 300 K. Se transfieren 120 J del caliente al frío. ¿Cuál es el cambio de entropía total de los focos? | El caliente pierde 120/400=0,30 J/K y el frío gana 120/300=0,40 J/K. El total aumenta 0,10 J/K.
Un recipiente aislado experimenta un proceso irreversible. Alguien dice que, como no entra calor, la entropía se conserva. ¿Qué falta? | Además del intercambio por la frontera puede haber producción interna de entropía. En un sistema aislado, un proceso irreversible puede aumentar la entropía aunque Q=0.
`,`
Para expansión isotérmica reversible de n moles de gas ideal, ΔS=nR ln(V₂/V₁). ¿Qué ocurre si a continuación se vuelve reversiblemente al volumen inicial a la misma T? | La segunda variación es nR ln(V₁/V₂), opuesta a la primera. El cambio total es cero porque el sistema vuelve al mismo estado.
`);
curso('series--geometric',`
Una lámpara emite un destello de 16 J y luego cada destello tiene la mitad de la energía del anterior. ¿Qué energía suman los tres primeros y cuál sería la suma ideal ilimitada? | Los tres primeros son 16, 8 y 4, que suman 28 J. La serie geométrica completa da 16/(1−1/2)=32 J.
Una beca paga 100 € el primer mes y aumenta un 10 % cada mes. ¿Se puede usar 100/(1−1,1) como suma ilimitada de pagos? | La razón es mayor que uno, así que los pagos ni siquiera tienden a cero. La fórmula de suma infinita exige razón de magnitud menor que uno.
`,`
Para la serie 1−1/3+1/9−1/27+…, calcula la suma y justifica que converge. | La razón es −1/3, de valor absoluto menor que 1. La suma es 1/(1+1/3)=3/4.
`);
curso('series--zeno',`
Una persona recorre cada vez la mitad de lo que le falta de un camino de 12 m. ¿Cuánto le falta tras cuatro tramos? | La distancia pendiente se multiplica por 1/2 en cada paso. Queda 12/16=0,75 m.
Un reloj marca intervalos de 1, 1/2, 1/4,… segundos. ¿Puede haber infinitas marcas en un tiempo total finito en ese modelo? | Sí. Los tiempos parciales son 1, 1,5, 1,75,… y tienden a 2 s. Tener infinitos sumandos no obliga a que la suma diverja.
Otro reloj espera exactamente un segundo entre marcas. ¿Sirve el mismo argumento de los intervalos decrecientes para afirmar que todas caben en dos segundos? | No. Tras n intervalos han pasado n segundos. Las duraciones no disminuyen y sus sumas parciales crecen sin límite.
Una pantalla dibuja siempre la mitad de la distancia restante desde 0 hasta 1. ¿Cuál es la primera etapa en que supera 0,99? | La posición tras n etapas es 1−2⁻ⁿ. Se requiere 2ⁿ>100. Con 6 se obtiene 64 y con 7 se obtiene 128. La primera es la séptima.
Una alumna observa que ninguna suma finita de 1/2+1/4+… llega exactamente a 1. ¿Qué significa entonces que la suma infinita valga 1? | Significa que los restos 2⁻ⁿ pueden hacerse menores que cualquier tolerancia positiva. La igualdad se refiere al límite de las sumas parciales.
`);
curso('primes--goldbach',`
Un club de matemáticas busca dos primos que sumen 42. Encuentra dos descomposiciones diferentes y comprueba la suma. | Sirven 5+37 y 11+31. Los cuatro sumandos son primos y las dos parejas suman 42.
Un programa comprueba la conjetura fuerte de Goldbach para todos los pares desde 4 hasta un límite grande. ¿Qué afirmación puede publicar a partir de ese cálculo? | Puede certificar los enteros pares del intervalo comprobado si el algoritmo y la ejecución son correctos. Ese intervalo finito no demuestra la afirmación para todos los pares.
Al buscar parejas de primos para el número par 50, ¿hace falta probar candidatos para el menor primo mayores que 25? | No. En una pareja que suma 50, al menos uno de los sumandos es como máximo 25. Probar ese lado evita duplicar el orden de las parejas.
`);
curso('primes--spiral',`
Se colorean en una espiral de enteros los términos de la secuencia 1,4,9,16,25. ¿Por qué una alineación de esas marcas no sería automáticamente una alineación de primos? | Son cuadrados perfectos. Desde 4, cada uno tiene un divisor distinto de 1 y de sí mismo. La alineación geométrica no demuestra primalidad.
Una diagonal de una espiral produce n²+n+41. Da primos para varios enteros pequeños n. ¿Qué prueba rápida muestra que no siempre da un primo? | Sustituye n=40. Se obtiene 40·41+41=41², compuesto. Una racha de resultados primos no es una demostración universal.
`);
curso('primes--squares',`
Una máquina intenta descomponer un número como diferencia de cuadrados. Para 45 elige 7²−2². ¿Qué factorización recupera? | Usa a²−b²=(a−b)(a+b). Aquí resulta (7−2)(7+2)=5·9=45.
En un tablero se afirma que todo primo impar deja resto 1 al elevarlo al cuadrado y dividir por 8. ¿Cómo compruebas el patrón para cualquier impar? | Escribe el impar como 2k+1. Su cuadrado es 4k(k+1)+1. Entre k y k+1 uno es par, de modo que el primer término es múltiplo de 8.
`);
curso('skyoptics--rainbow','',`
Un arco primario aparece a unos 42° del punto antisolar. Si el Sol está 20° sobre un horizonte plano, ¿a qué altura aproximada está la parte superior del arco? | El punto antisolar está 20° bajo el horizonte. La parte superior queda a unos −20°+42°=22° de altura.
`);
curso('skyoptics--mirages','',`
Cuando un rayo cruza hacia un medio de menor índice, pasando de n₁ a n₂ con n₁>n₂, ¿cuál es la condición para reflexión interna total en una interfaz abrupta? | El ángulo de incidencia respecto de la normal debe superar θc, donde sin θc=n₂/n₁. En el ángulo crítico el rayo refractado sería rasante.
En capas de aire horizontales, n sin θ permanece constante para un rayo con θ respecto de la normal vertical. Si disminuye n mientras el rayo sigue propagándose, ¿qué pasa con θ agudo? | Sin θ debe aumentar para conservar el producto. Mientras haya solución transmitida, θ aumenta y el rayo se hace más horizontal.
¿Obliga una imagen aparente de cielo en una carretera caliente a que exista allí una superficie de agua que refleje la luz? | No. Un gradiente del índice de refracción puede curvar la trayectoria de luz del cielo. El ojo la prolonga aproximadamente en línea recta y asigna una procedencia aparente baja.
`);
curso('skyoptics--bluesky','',`
En la aproximación de Rayleigh, la intensidad dispersada varía como λ⁻⁴ para iguales condiciones. Compara 450 y 600 nm. | La razón I₄₅₀/I₆₀₀=(600/450)⁴=(4/3)⁴=256/81, unas 3,16 veces.
Si se duplica λ, ¿qué factor predice Rayleigh y qué condición de tamaño debe cumplirse para aplicar esta dependencia? | El factor es 1/16. Los dispersores deben ser pequeños frente a la longitud de onda; partículas de tamaño comparable requieren otro modelo.
`);
curso('powers--exponent-rules',`
Una pantalla tiene 2⁵ filas y 2⁷ columnas. ¿Cuántos píxeles tiene expresados como una única potencia? | El total es el producto de ambas cantidades. Al multiplicar potencias de base 2 se suman los exponentes: 2¹²=4.096.
Se guardan 3⁸ archivos en 3³ carpetas por igual. ¿Qué potencia de tres representa el número de archivos por carpeta? | Divide potencias de la misma base restando exponentes. Quedan 3⁵=243 archivos por carpeta.
Una caja contiene 2⁴ estuches y cada estuche contiene 2⁴ fichas. Un alumno escribe 2⁸ y otro 2¹⁶. ¿Quién acierta y por qué? | Se multiplican dos factores iguales 2⁴. El producto es 2⁴⁺⁴=2⁸. Multiplicar los dos exponentes correspondería a otra estructura.
Una lente reduce cada longitud por un factor 10⁻². Un tramo de 10³ mm, ¿cuánto mide en la imagen? | Multiplica 10³ por 10⁻². La suma de exponentes es 1 y se obtienen 10 mm.
Un programa afirma que 2³+2³=2⁶. ¿Cómo comprobar la operación con un recuento de fichas? | Cada grupo tiene ocho fichas y la suma da 16=2⁴. La regla de sumar exponentes corresponde al producto de potencias, no a sumar dos grupos.
`);
curso('decisions--kelly',`
En un simulador de fichas, ganar duplica la parte apostada en total y perder consume esa parte. Con probabilidad de ganar 0,6 y apuesta fraccionaria f, ¿cuáles son los dos factores posibles del saldo? | La apuesta gana una ganancia neta igual a la parte arriesgada o la pierde. Los factores del saldo total son 1+f y 1−f.
En un juego matemático de pago neto 1 a 1 y probabilidad p=0,55, ¿qué fracción da la fórmula de Kelly ideal f=2p−1? | Sustituir da 1,10−1=0,10. Es la solución del modelo de maximizar el crecimiento logarítmico con esas probabilidades supuestas.
Una ficha virtual de saldo gana 50 % y luego pierde 50 % del nuevo saldo. ¿Queda como al inicio? | Los factores se multiplican: 1,5·0,5=0,75. Termina con tres cuartas partes. La media aritmética cero de ambos porcentajes no describe el saldo final.
En un simulador de pago neto 1 a 1 con p=0,4 no se permiten apuestas negativas. La expresión 2p−1 da −0,2. ¿Qué hay que hacer con la restricción f≥0? | El máximo sin restricción cae fuera del intervalo. En el modelo logarítmico cóncavo, el máximo permitido es su frontera f=0.
Un modelo virtual recomienda f=1 aunque la probabilidad de perder toda la fracción sea positiva. ¿Qué dificultad aparece en el criterio logarítmico? | Perder con f=1 deja saldo cero. Su logaritmo tiende a menos infinito. Una pérdida total con probabilidad positiva impide crecimiento logarítmico esperado finito.
`);
curso('grid--balance','',`
Una red ideal tiene demanda 48 MW, generación 52 MW y exportación 3 MW, sin pérdidas. ¿Qué potencia de carga de almacenamiento equilibraría el balance? | Queda 52−48−3=1 MW excedente. Cargar a 1 MW equilibra las potencias instantáneas.
`);
curso('grid--threephase',`
Tres señales sinusoidales de igual amplitud están separadas por un tercio de ciclo. A 50 Hz, ¿cuánto tiempo separa sus picos consecutivos de fase? | El periodo es 1/50 s=20 ms. Un tercio del periodo son unos 6,67 ms.
`);
curso('grid--frequency',`
Un sistema síncrono aislado pierde generación de repente mientras la demanda se mantiene. Antes de que actúe el control, ¿qué tendencia tiene la frecuencia? | El déficit extrae energía cinética del conjunto de máquinas giratorias. Estas tienden a desacelerarse y la frecuencia baja.
Una pantalla indica 49,8 Hz frente a una referencia de 50 Hz. Calcula la desviación con signo (medición menos referencia), su valor absoluto y la desviación relativa con signo en porcentaje. | Medición menos referencia da 49,8 − 50 = −0,2 Hz. Su valor absoluto es 0,2 Hz. La desviación relativa con signo es (−0,2/50) × 100 % = −0,4 %.
`,`
En un modelo lineal local Δf=KΔP con K positivo dado en Hz/MW, despeja el desequilibrio y comprueba unidades. | Divide por K: ΔP=Δf/K. Al dividir Hz entre Hz/MW se obtienen MW. El signo sigue la convención adoptada para ΔP.
`);
curso('electricity--series',`
Dos resistencias ideales de 3 Ω y 6 Ω están en serie con una fuente de 9 V. ¿En cuál cae más tensión y por qué? | La resistencia total es 9 Ω y la corriente común vale 1 A. Las caídas son 3 V y 6 V. La mayor resistencia tiene mayor caída.
`,`
Demuestra R equivalente=R₁+R₂ para dos resistencias óhmicas en serie. | Pasa la misma corriente I por ambas. Las caídas suman IR₁+IR₂=I(R₁+R₂), igual a I por la resistencia equivalente.
Dos resistencias positivas en serie tienen total 15 Ω y sus caídas están en razón 2:3. Halla sus valores en ese orden. | La misma corriente hace que la razón de caídas sea la de resistencias. Cinco partes suman 15 Ω, cada parte vale 3 Ω. Los valores son 6 y 9 Ω.
`);
curso('exoplanets--microlensing',`
Una estrella de fondo se hace temporalmente más brillante cuando un objeto pasa casi por delante. Si la causa es microlente gravitatoria, ¿tiene que emitir luz visible el objeto que sirve de lente? | No. Su masa curva las trayectorias de la luz de fondo. La amplificación puede delatar una lente incluso si su propia luz es débil.
Dos observatorios ven un mismo evento de microlente desde posiciones distintas y registran diferencias temporales o de amplificación. ¿Qué información geométrica adicional puede aportar la comparación? | La perspectiva distinta introduce paralaje de microlente. Con otras medidas puede ayudar a restringir la geometría y reducir degeneraciones de distancia, masa y velocidad.
En la curva suave de una microlente estelar aparece una desviación breve. ¿Basta la desviación por sí sola para anunciar la masa exacta de un planeta? | Puede ser compatible con una lente acompañante. Cuantificar masa requiere modelar la curva y considerar otros parámetros o explicaciones. Una desviación sola no fija una masa absoluta.
`);
curso('blackholes--waves','',`
Una deformación gravitacional ideal tiene amplitud h=2·10⁻²¹. Si ΔL/L=h en la orientación dada y L=4 km, estima ΔL. | Convierte 4 km a 4.000 m y multiplica por h. El cambio es 8·10⁻¹⁸ m en este modelo de respuesta.
Para una señal lejana cuya amplitud varía como 1/r, compara la amplitud medida a r y a 3r para la misma fuente y orientación. | A la distancia triple queda un tercio de la amplitud. Comparar amplitudes reales exige tener en cuenta también la orientación y la respuesta del detector.
`);
curso('linalg--svd',`
Un equipo comprime una matriz con valores singulares 5 y 2 guardando solo el mayor. ¿Qué fracción de la norma de Frobenius al cuadrado conserva? | La norma de Frobenius al cuadrado suma los cuadrados de los valores singulares. Conserva 25 de 25+4=29, es decir, 25/29, aproximadamente 86,2 %.
`);

curso('matching--cake',`
Ana corta una tarta de fruta en dos trozos del mismo peso. Todas las fresas quedan en uno. ¿Puede usar la balanza para garantizar que las dos porciones tienen el mismo valor para su hermano? | La balanza solo mide masa. Si su hermano aprecia especialmente las fresas, puede preferir ese trozo. Para valorar las porciones hace falta conocer sus preferencias.
Leo atribuye 7 puntos a la porción izquierda y 13 a la derecha. Si puede elegir, ¿qué porcentaje del valor que él atribuye a toda la tarta recibe? | Elige la derecha. Sobre sus 20 puntos totales recibe 13, es decir, el 65 %. Cada porcentaje se calcula con la valoración de quien elige.
Una panadera divide un pastel en dos partes que para ella valen 9 puntos cada una. Su amiga les da 4 y 12 puntos respectivamente. La amiga elige primero. ¿Cuál recibe cada una y quién preferiría intercambiar? | La amiga elige la segunda, que valora en 12. La panadera recibe la primera y la valora tanto como la segunda. Ninguna prefiere intercambiar.
Un bizcocho mide 24 cm. Inés valora cada centímetro de los primeros 8 al triple que cada centímetro de los 16 restantes. ¿A qué distancia del extremo inicial debería cortar para dar a los dos trozos el mismo valor según su criterio? | El total es 3 × 8 + 16 = 40 unidades de valor. La mitad, 20, se alcanza aún en la zona de triple valor. Debe cortar a 20/3 cm, unos 6,67 cm del extremo inicial.
Dos personas se reparten una bandeja. Sara se queda con una porción que ella valora en 55 puntos de 100. Tomás recibe otra que él valora en 40 de sus propios 100. ¿Puede el promedio de sus porcentajes decir si ambas recibieron al menos la mitad? | Hay que comprobar persona por persona. Sara supera el 50 % y Tomás queda por debajo. Un promedio no garantiza la mitad a cada una porque usa valoraciones individuales.
Un obrador ofrece dos tareas a la persona que corta. Puede separar trozos que para ella valen 50 y 50 puntos, o trozos que valen 35 y 65. Si desconoce qué elegirá la otra persona, ¿qué opción le garantiza más puntos? | Con el primer corte recibe siempre 50. Con el segundo podría quedarse con el trozo de 35. El mínimo garantizado es mayor con la partición 50 y 50.
Elena distribuye tres porciones idénticas según su gusto. Marco y Julia prefieren la porción cubierta de cerezas a cualquiera de las otras dos. Si Marco elige primero y Julia después, ¿qué parte del procedimiento permite que Julia sienta envidia? | Marco puede llevarse la porción preferida por ambos. Aunque Julia escoja la mejor de las dos restantes, puede seguir prefiriendo la que recibió Marco. La igualdad que estableció Elena se refiere únicamente a su propia valoración.
Tres vecinas usan una marca móvil para repartir un pastel alargado. Cuando la primera se lleva su trozo, Clara valora ese trozo en el 20 % del pastel. Cuando la segunda se lleva el suyo, Clara lo valora en el 30 % del total inicial. ¿Qué proporción recibe Clara según su medida y supera su cuota de un tercio? | Las partes no se solapan y el reparto agota el pastel. Clara valora lo que queda en el 100 − 20 − 30 = 50 % del total inicial, por encima de un tercio.
Una cereza indivisible concentra todo el valor que dos personas atribuyen a una tarta. El resto les resulta indiferente. ¿Puede garantizarse a cada una la mitad de su propio valor repartiendo únicamente trozos y dejando intacta la cereza? | Una sola persona recibe la cereza y la otra obtiene valor cero. Dividir la masa de manera más fina no resuelve el problema. La garantía de un corte exacto requiere poder dividir también el valor.
Una cortadora mide una de sus porciones como el 50 % del valor total, con un error máximo de dos puntos porcentuales. La otra persona elige primero. ¿Qué porcentaje mínimo puede garantizarse la cortadora y por qué? | El valor real de la primera porción está entre 48 % y 52 %. La complementaria también cae en ese intervalo. Cualquiera que le quede vale al menos el 48 % según su medida.
`,`
Para una valoración aditiva V de una unidad dividida en L y R, V(L)=3/8 y V(L∪R)=1. Calcula V(R) y el valor que obtiene quien elige su parte preferida. | Por aditividad, V(R)=1−3/8=5/8. Como supera a 3/8, la elección preferida vale 5/8.
Para p en [0,1], escribe m(p)=min(p,1−p) como función a trozos y encuentra su máximo. | Si p≤1/2, m(p)=p y crece. Si p≥1/2, m(p)=1−p y decrece. El máximo es 1/2 en p=1/2.
Sean V₁ y V₂ aditivas y normalizadas. Se asigna L a 1 y su complemento R a 2. Formula la condición necesaria y suficiente para que nadie prefiera cambiar y reescríbela usando solo V₁(L) y V₂(L). | Se necesita V₁(L)≥V₁(R) y V₂(R)≥V₂(L). Al usar Vᵢ(R)=1−Vᵢ(L) queda V₁(L)≥1/2 y V₂(L)≤1/2. Las igualdades admiten indiferencia.
Una densidad de valor es 2 en [0,1/4] y 1 en (1/4,1]. Halla la abscisa c para la que los intervalos [0,c] y [c,1] tienen igual valor. | El valor total es 2·1/4+3/4=5/4 y su mitad es 5/8. Hasta 1/4 se acumula 1/2. Faltan 1/8 a densidad 1. Por tanto c=1/4+1/8=3/8.
Si F(c)=c³ es el valor acumulado en [0,c] para 0≤c≤1, calcula el corte que iguala el valor de ambas partes. Determina cuál es más larga. | Se exige c³=1−c³, de donde c=∛(1/2)≈0,794. Como c>1/2, [0,c] es la parte más larga pese a tener el mismo valor.
Dos valoraciones de [0,1] tienen funciones acumuladas F(c)=c y G(c)=c². ¿Hay un solo corte c que divida las dos valoraciones exactamente por la mitad? | Para F se necesita c=1/2. Allí G(c)=1/4. Para dividir G por la mitad se necesita c=1/√2. Las soluciones son diferentes y no hay corte común.
En una partición en tres piezas, la fila de valoraciones de la persona 1 es (0,35; 0,45; 0,20). Recibe la primera. Formula y evalúa por separado la desigualdad de proporcionalidad y las dos desigualdades de ausencia de envidia para esa persona. | La proporcionalidad se cumple porque 0,35≥1/3. Para que no sienta envidia debe cumplirse a la vez 0,35≥0,45 y 0,35≥0,20. Falla la primera, por lo que prefiere la segunda pieza.
Para dos valoraciones normalizadas con V₁(L)=a y V₂(L)=b, supón a>b. La pieza L y su complemento R se asignan enteras a personas distintas. ¿Qué asignación maximiza la suma de las dos valoraciones recibidas? | Asignar L a 1 da a+1−b. Asignarla a 2 da b+1−a. La primera suma supera a la segunda en 2(a−b)>0.
Sea n≥2 y sea V una valoración aditiva normalizada. Se han retirado n−1 porciones disjuntas, cada una de valor a lo sumo 1/n según V. Prueba que lo restante vale al menos 1/n y caracteriza la igualdad. | Las porciones retiradas suman a lo sumo (n−1)/n. El valor restante es al menos 1−(n−1)/n=1/n. Hay igualdad exactamente cuando todas las porciones retiradas valen 1/n.
Sean V₁,…,Vₙ valoraciones aditivas normalizadas y P₁,…,Pₙ una partición completa. Demuestra que la ausencia de envidia, Vᵢ(Pᵢ)≥Vᵢ(Pⱼ) para todos i,j, implica proporcionalidad para cada i. | Fija i y suma las n desigualdades sobre j. El lado izquierdo da nVᵢ(Pᵢ) y la suma del derecho es 1 por aditividad. Dividiendo por n se obtiene Vᵢ(Pᵢ)≥1/n.
`);
