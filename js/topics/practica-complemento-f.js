export const complementoF = {};

function fichas(texto) {
  return texto.trim().split('\n').filter(Boolean).map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    if (!pregunta || !solucion) throw new Error('Ejercicio incompleto: ' + linea);
    return { pregunta, solucion };
  });
}
function tema(id, relatos, simbolos = '') {
  complementoF[id] = { verbales: fichas(relatos), formales: fichas(simbolos) };
}

tema('organic--carbon', `
Una maqueta muestra un carbono unido por enlace doble a O y por dos enlaces simples a H. ¿Le sobra algún conector si cada conector representa un par compartido? | Usa dos conectores para el doble y uno para cada H. La suma es cuatro y se han ocupado todos.
Una alumna une dos carbonos con una varilla y rellena las valencias libres con H. ¿Cuántas bolitas de H necesita y cuáles se perderían al poner una segunda varilla entre los carbonos? | Cada carbono admite tres H al principio. Al duplicar el enlace queda sitio para dos H en cada carbono. Se pasa de seis a cuatro H.
En una caja hay una maqueta de carbono rodeado de cuatro vecinos idénticos. Un cartel llama a su forma cuadrada plana. ¿Qué disposición describe mejor un carbono tetraédrico? | Los cuatro enlaces apuntan hacia los vértices de un tetraedro. Los ángulos ideales son unos 109,5°, distintos de los 90° de un cuadrado.
En una cadena de tres carbonos unidos solo por enlaces simples, ¿cuál lleva menos hidrógenos al completar las cuatro valencias? | El central ya se enlaza a dos carbonos y admite dos H. Cada extremo se enlaza a un solo carbono y admite tres H.
Una ilustradora dibuja un carbono neutro con un enlace triple a N y tres enlaces simples a H. ¿Qué corrección conserva el triple enlace y respeta la tetravalencia? | El enlace triple consume tres unidades de orden de enlace. Solo cabe un enlace simple a H. Sobran dos H del dibujo.
Un modelo tiene un carbono central enlazado a cuatro grupos CH₃. ¿Podría portar además un H sin romper ningún enlace en el modelo ordinario de carbono neutro? | Ya tiene cuatro enlaces simples C–C. Otro H elevaría a cinco la suma de órdenes de enlace. No cabe en ese modelo.
`, `
En H₂C=CH₂, suma los órdenes de enlace alrededor del carbono izquierdo. | Dos enlaces C–H de orden 1 y un doble de orden 2 suman 4.
Completa el número de H en H–C≡C–H contando primero los enlaces C–C. | Cada carbono emplea tres valencias en el enlace triple. Queda una para H en cada extremo, dos H en total.
Calcula la fórmula de una cadena saturada abierta con seis carbonos y sin ramificar. | Los dos extremos aportan 2×3 H y los cuatro interiores 4×2 H. Resulta C₆H₁₄.
Cuenta los enlaces C–H en (CH₃)₂CH–CH₃. | Hay tres grupos CH₃ y un CH central. La suma es 9+1=10 enlaces C–H.
Un átomo de carbono neutro con cuatro enlaces simples, sin pares libres, ¿qué carga formal tiene? | Al carbono se le asigna la mitad de ocho electrones compartidos, cuatro. Frente a sus cuatro de valencia, la carga formal es cero.
Si dos carbonos comparten un enlace doble, ¿cuántos pares de electrones comparten entre sí? | El orden de enlace dos corresponde a dos pares compartidos, cuatro electrones en total.
Para n carbonos en un alcano abierto conectado, justifica H=2n+2 contando valencias. | El esqueleto tiene n−1 enlaces C–C. De las 4n valencias consumen 2(n−1), dejando 2n+2 para H.
`);
tema('organic--skeletal', `
Un boceto muestra una V de dos segmentos simples, sin etiquetas. ¿Cuántos carbonos se encargan para construirla? | Cada extremo libre y el vértice central representan carbono. Se necesitan tres.
En un dibujo aparece una línea que termina en la etiqueta OH. ¿Representa ese extremo un carbono adicional? | El extremo rotulado es el oxígeno indicado. La regla de carbono implícito se aplica a extremos sin símbolo de átomo.
Un logotipo hexagonal sin etiquetas representa un anillo con seis enlaces simples. ¿Cuántos H habría que mostrar en el modelo completo? | Cada vértice es un carbono con dos vecinos. Le quedan dos enlaces a H y el total es doce.
Una ilustradora borra los H unidos a carbonos al pasar del modelo de propan-2-ol al dibujo esquelético. ¿Cómo conservará la ubicación del alcohol? | Dibujará los tres carbonos mediante dos segmentos y unirá OH al vértice central. La posición del heteroátomo distingue este alcohol del terminal.
`, `
Convierte CH₃–CH₂–CH₂–CH₂–CH₃ en una línea esquelética abierta. ¿Cuántos segmentos C–C tendrá? | Cinco carbonos consecutivos necesitan cuatro segmentos, que forman tres vértices interiores y dos extremos.
En una Y de tres segmentos simples se unen tres extremos al mismo vértice. Deduce su fórmula como hidrocarburo saturado. | El vértice lleva un H y los tres extremos aportan nueve. La fórmula es C₄H₁₀.
En un pentágono con un solo lado doble y sin sustituyentes, calcula los H implícitos. | Los dos carbonos del doble enlace llevan un H cada uno. Los otros tres llevan dos. Se obtiene C₅H₈.
`);
tema('organic--isomers', `
Una colección guarda dos modelos con fórmula C₄H₁₀, uno lineal y otro con un carbono unido a tres carbonos. ¿Bastaría girarlos para superponer sus conectividades? | El máximo número de vecinos carbonados es dos en la cadena y tres en la ramificada. Una rotación conserva esa propiedad. Son isómeros constitucionales.
Dos botellas contienen propan-1-ol y propan-2-ol. Una balanza molecular ideal les asigna la misma masa. ¿Qué rasgo distingue sus estructuras? | Ambos tienen C₃H₈O. El OH se une a un carbono terminal en el primero y al central en el segundo.
En un catálogo se presentan C₂H₆ y C₂H₄ como isómeros por tener dos carbonos. ¿Aceptarías la ficha? | También debe coincidir el número de hidrógenos. Sus fórmulas moleculares difieren y por tanto no son isómeros.
Una maqueta gira libremente alrededor del enlace central de una cadena de butano. ¿Ha aparecido un nuevo isómero constitucional? | No cambia qué átomo enlaza con cuál. Cambia la conformación espacial de la misma conectividad.
Dos modelos de 1,2-dicloroeteno sitúan los Cl al mismo lado o a lados opuestos del doble enlace. ¿Qué dato permite diferenciarlos si comparten fórmula y conexiones? | La disposición alrededor del doble enlace distingue los isómeros geométricos. Intercambiarlos requeriría romper la restricción de rotación del enlace π.
Un museo compara etanol y dimetiléter mediante dibujos de sus enlaces. ¿Qué enlace buscarías para reconocer la muestra de etanol? | El etanol presenta O–H, mientras que en el éter el oxígeno enlaza con dos carbonos. La fórmula C₂H₆O es compartida.
`, `
¿Son isómeros CH₃CH₂CH₂Cl y ClCH₂CH₂CH₃? | Son la misma conectividad escrita en sentidos opuestos. El Cl está en un extremo en ambos casos.
Clasifica CH₃CH₂CHO y CH₃COCH₃ por fórmula y función. | Ambas fórmulas son C₃H₆O. Una estructura contiene aldehído y la otra cetona. Son isómeros constitucionales de función.
¿Cuántas posiciones distintas puede ocupar un único Cl en n-butano, identificando los extremos equivalentes? | C1 equivale a C4 y C2 a C3. Quedan dos posiciones constitucionalmente distintas.
¿Hay isomería E/Z en CH₂=CHCl? | El carbono CH₂ del doble enlace lleva dos sustituyentes idénticos. Falta una de las condiciones para distinguir E de Z.
Propón dos conectividades de fórmula C₃H₆, una abierta y otra cíclica. | Propeno contiene una cadena de tres carbonos con un doble enlace. Ciclopropano contiene tres carbonos en un anillo de enlaces simples.
Dos especies poseen idéntica composición porcentual, con fórmulas CH₂O y C₂H₄O₂. ¿Son isómeras? | Sus fórmulas empíricas coinciden, pero sus fórmulas moleculares difieren. Para isomería debe coincidir la fórmula molecular.
`);
tema('organic--naming', `
Una tienda recibe una etiqueta «3-metilbutano» para CH₃CH₂CH(CH₃)CH₃. ¿Qué número escribirías? | Al contar desde el extremo más cercano a la rama, el metilo cae en 2. El nombre es 2-metilbutano.
Un dibujante llama pentano a un esqueleto con cinco carbonos en total, uno central unido a cuatro metilos. ¿Cómo se llama? | La cadena más larga tiene tres carbonos. Los dos metilos restantes cuelgan de C2. Es 2,2-dimetilpropano.
En una caja dice «but-1-eno». ¿Dónde colocarías la segunda varilla que marca el doble enlace? | La cadena principal tiene cuatro carbonos y el localizador 1 señala el enlace entre C1 y C2.
Dos etiquetas dicen 1-cloropropano y 2-cloropropano. ¿Qué detalle del modelo evita confundir las dos cajas? | En el primero el Cl se une a un extremo de la cadena. En el segundo se une al carbono central.
Se enumera una cadena de cinco carbonos con OH a una posición de un extremo y a tres del otro, es decir, en C2 o C4. ¿Qué nombre conserva el menor localizador? | Se elige el extremo que sitúa OH en C2. El alcohol se llama pentan-2-ol.
`, `
Nombra CH₃CH₂CH₂CH₂OH como alcohol de cuatro carbonos. | La cadena es butano y el OH terminal ocupa C1. El nombre es butan-1-ol.
Escribe la fórmula semidesarrollada de 2,2-dimetilbutano e identifica el carbono sin hidrógenos. | Queda CH₃C(CH₃)₂CH₂CH₃. El segundo carbono enlaza con cuatro carbonos y carece de H.
Nombra CH₃C≡CCH₃ indicando posición y tipo de enlace. | La cadena tiene cuatro carbonos y el triple enlace empieza en C2 desde ambos extremos. Es but-2-ino.
¿Cuántos carbonos totales especifica 2,3-dimetilbutano? | La cadena de butano aporta cuatro y los dos metilos aportan uno cada uno. Hay seis carbonos.
`);
tema('organic--functional', `
Una etiqueta identifica CH₃COOH como alcohol porque muestra OH. ¿Qué más debe revisar quien clasifica la muestra? | El OH está unido directamente al carbono de un carbonilo. Juntos constituyen el grupo carboxilo de un ácido carboxílico.
Un catálogo compara propanal y propanona. ¿Qué átomo unido al carbono carbonílico permite reconocer el aldehído? | El carbono del aldehído tiene un H unido directamente. En la cetona enlaza con dos carbonos.
En una maqueta el oxígeno une dos cadenas mediante enlaces simples y carece de H. Ninguna cadena tiene carbonilo. ¿Qué familia anotarías? | La conexión C–O–C sin carbonilo contiguo corresponde a un éter.
Un alumno clasifica CH₃CONH₂ y CH₃CH₂NH₂ como aminas idénticas. ¿En qué dibujo cambiarías la etiqueta? | CH₃CONH₂ tiene el N unido directamente al carbono carbonílico y es una amida. El segundo compuesto es una amina.
Una botella de glicerol lleva la fórmula HOCH₂–CH(OH)–CH₂OH. ¿Qué justifica llamarlo triol? | Cada uno de sus tres carbonos lleva un grupo hidroxilo alcohólico. La cuenta de funciones alcohol es tres.
Una tarjeta dice «éster» y dibuja CH₃COOCH₃. ¿Qué dos detalles del entorno del carbono central verificarías? | Está unido por enlace doble a un oxígeno y por enlace simple a otro oxígeno que continúa hacia un carbono. Es el grupo –C(=O)–O– de un éster.
Un modelo presenta HOCH₂COOH. ¿Por qué una lista de grupos funcionales debe contener dos nombres? | El OH del CH₂ es un alcohol y el COOH es un carboxilo. Los dos grupos están en carbonos distintos.
`, `
Identifica el grupo funcional de CH₃CH₂C≡N. | El triple enlace entre carbono y nitrógeno forma un nitrilo.
Clasifica CH₃CH₂CHO sin contar el CHO como un alcohol. | El grupo terminal –C(=O)H es un aldehído. El O forma un enlace doble y no lleva un H.
Para R–C(=O)–O–R′ con R y R′ alquilos, cuenta oxígenos y nombra la función. | Hay un oxígeno carbonílico y otro unido por enlace simple. La función es éster.
¿Contiene el etanodiol HOCH₂CH₂OH un carbonilo? | Ninguno. Los dos oxígenos forman enlaces simples C–O y O–H.
Distingue R–OH de R–SH si R es un alquilo. | El primer grupo es alcohol con oxígeno. El segundo es tiol con azufre.
En H₂N–CH₂–COOH, enumera las funciones de la forma neutra dibujada. | El grupo H₂N es amino y COOH es carboxilo. El CH₂ queda entre ambos.
¿Cuántos grupos carbonilo hay en CH₃COCH₂COCH₃ y de qué tipo son? | Hay dos C=O internos, cada uno entre dos carbonos. Ambos son cetónicos.
`);
tema('organic--unsaturation', `
Una etiqueta de hidrocarburo indica C₆H₁₀. ¿Puede corresponder a una cadena abierta con un único doble enlace y todo lo demás saturado? | El alcano abierto sería C₆H₁₄. Faltan cuatro H, equivalentes a dos insaturaciones. Un solo doble enlace abierto explicaría solo dos H menos.
Un museo tiene hexeno y ciclohexano. ¿Bastaría la fórmula C₆H₁₂ para asignar sus dos etiquetas? | Ambos pierden dos H respecto a C₆H₁₄. Un anillo y un doble enlace aportan una insaturación cada uno, así que hace falta información estructural.
En un dibujo aparecen una cadena abierta y un único triple enlace. ¿Cuántas parejas de H habría que añadir para saturar ese enlace sin cambiar el esqueleto? | El triple enlace aporta dos órdenes adicionales. Su paso a simple añade dos H en cada uno de los dos carbonos, cuatro H en total.
`);
tema('organic--benzene', `
Una maqueta de benceno alterna enlaces dibujados cortos y largos. ¿Qué observación estructural debería explicar el guía al presentar esa convención? | Los seis enlaces C–C del benceno son equivalentes. Las estructuras alternantes representan contribuciones de resonancia al sistema π deslocalizado.
Una ilustración muestra las dos estructuras de Kekulé separadas por un reloj. ¿Debe interpretarse que cada enlace cambia periódicamente entre dos longitudes? | No son dos moléculas que alternen en el tiempo. Son representaciones de una misma distribución electrónica deslocalizada.
Dos sustituyentes de un anillo bencénico se hallan en vértices opuestos. ¿Qué nombre de posición debe usar el catálogo? | Numera uno como 1. El opuesto queda en 4. La relación 1,4 se denomina para.
`, `
Cuenta los electrones π del sistema conjugado del benceno a partir de sus seis carbonos sp². | Cada carbono aporta un electrón en un orbital p. Son seis electrones π en el sistema del anillo.
Deduce la insaturación de C₆H₆ usando el alcano abierto como referencia. | La referencia C₆H₁₄ contiene ocho H más. Dividiendo por dos hay cuatro insaturaciones, una por el anillo y tres equivalentes a enlaces dobles.
Compara las parejas de posiciones 1,2 y 1,3 del benceno disustituido. | 1,2 corresponde a vecinos y se denomina orto. En 1,3 se interpone un carbono por el camino más corto y se denomina meta.
`);
tema('organic--making', `
Un taller de maquetas convierte eteno en etano añadiendo H sin cambiar los carbonos. ¿Qué debe cambiar en las varillas del enlace central? | El enlace doble se convierte en simple. Cada carbono recibe un H y la fórmula pasa de C₂H₄ a C₂H₆.
En un mapa simplificado, ácido etanoico y etanol se unen para formar un éster y una molécula pequeña. ¿Cuál es la molécula pequeña según el balance de átomos? | Los reactivos reúnen C₄H₁₀O₃. El etanoato de etilo tiene C₄H₈O₂, por lo que queda H₂O.
Una fábrica modela la unión de moléculas de eteno en una cadena de polietileno. ¿Debe descontar agua por cada monómero incorporado? | Es polimerización por adición. Se abre la parte π del doble enlace y se forman conexiones entre unidades. No se pierde agua por unidad de eteno.
Una hoja de ruta conserva tres carbonos en cada transformación. ¿Puede producir un compuesto de cuatro carbonos a partir de una sola molécula de propanol sin otra fuente de carbono? | No. El balance de carbono deja tres átomos disponibles. Agregar uno exige una fuente adicional y una transformación que lo incorpore.
Una maqueta compara CH₃CH₂OH y CH₃CHO. ¿Qué cambio en H y en el enlace al O representa la oxidación del alcohol al aldehído? | Se pierden dos H en el balance de la molécula y el enlace C–O pasa de simple a doble. Los dos carbonos permanecen.
Un puzle exige distinguir adición de sustitución. En la primera tarjeta R–Br pasa a R–OH y en la segunda un alqueno incorpora H₂. ¿Cuál conserva el esqueleto sustituyendo un grupo saliente? | La primera cambia Br por OH en el mismo sitio. La segunda añade dos H a los carbonos del enlace doble.
`, `
Completa por balance C₃H₆ + H₂ → X para la adición a propeno. | Se conservan tres carbonos y se suman dos H. X es propano, C₃H₈.
Calcula la fórmula de tres unidades repetitivas –CH₂–CH₂– sin incluir grupos terminales. | Cada unidad aporta C₂H₄. Tres aportan C₆H₁₂ al interior de la cadena.
En RCOOR′ + H₂O → RCOOH + R′OH, identifica qué operación invierte la esterificación formal. | El enlace del éster se escinde al incorporar los componentes del agua. Se recuperan ácido y alcohol por hidrólisis.
Clasifica el cambio de CH₃COCH₃ a CH₃CH(OH)CH₃ por balance de hidrógeno. | Se añaden dos H a la cetona y se obtiene un alcohol secundario. Corresponde a una reducción.
Para una transformación con 0,40 mol teóricos de producto y 0,30 mol aislados, calcula el rendimiento porcentual. | Divide 0,30 entre 0,40 y multiplica por cien. El rendimiento es del 75 %.
`);
tema('biochem--amino', `
Un juego de piezas usa el mismo conector amino y carboxilo para todos los aminoácidos. ¿Qué pieza conviene cambiar para representar alanina en vez de glicina? | Cambia la cadena lateral del carbono α. En glicina es H y en alanina es CH₃.
Una ficha muestra ⁺H₃N–CH₂–COO⁻. ¿Cómo explicarías a un visitante que carga neta cero es compatible con atraer localmente cargas de ambos signos? | La carga positiva del amonio y la negativa del carboxilato se compensan en la suma. En zonas distintas de la molécula siguen existiendo centros cargados.
Una alumna une cinco aminoácidos en una sola cadena lineal. ¿Cuántas uniones peptídicas debe señalar en el dibujo? | Entre cada par de vecinos se forma una unión. Cinco residuos en línea dejan cuatro enlaces peptídicos.
Una exposición compara dos cadenas de cinco residuos, con la misma composición pero orden opuesto. ¿Basta la composición para identificar su estructura primaria? | La estructura primaria incluye la secuencia desde el extremo amino al carboxilo. Igual composición admite órdenes distintos.
Un modelo del carbono α de glicina lleva dos H. ¿Por qué la regla de los cuatro grupos distintos no permite reconocer allí un centro quiral? | Dos de sus cuatro sustituyentes son iguales. Intercambiarlos no crea una configuración distinguible.
`, `
Indica el grupo que aporta el carbonilo y el que aporta N al enlace peptídico ordinario. | El grupo carboxilo de un aminoácido aporta C=O y el amino de otro aporta N. Quedan conectados como –C(=O)–NH–.
Un péptido lineal sin ramificaciones tiene siete enlaces peptídicos. ¿Cuántos residuos contiene? | Para n residuos hay n−1 uniones. Al resolver n−1=7 se obtienen ocho residuos.
Calcula la carga neta de una forma con NH₃⁺, un COO⁻ y una cadena lateral con un COO⁻ adicional. | Suma +1−1−1. La carga total es −1.
Si solo se permiten alanina y glicina, ¿cuántas secuencias de tres residuos hay contando desde N hacia C? | Cada posición admite dos opciones de manera independiente. Hay 2³=8 secuencias.
`);
tema('biochem--folding', `
Una proteína pierde su forma tridimensional al calentarla pero el análisis confirma que la cadena peptídica sigue entera. ¿Qué nivel de estructura se conserva? | El orden de los residuos permanece y por tanto se conserva la estructura primaria. Las interacciones que sostenían el plegamiento pueden haberse alterado.
Un modelo de proteína soluble tiene numerosas cadenas laterales apolares en el interior. ¿Qué relación tiene esto con el agua circundante? | Al agrupar superficies apolares en el interior se reduce su contacto con el agua. El efecto hidrófobo puede favorecer ese plegamiento.
En una maqueta se atraen dos cadenas laterales, una positiva y otra negativa. Si la negativa se vuelve neutra, ¿qué contribución cambia directamente? | Disminuye la atracción electrostática entre las dos cargas. Esto por sí solo no determina la estabilidad de toda la proteína.
Una cinta plegada en hélice muestra enlaces de hidrógeno entre grupos del esqueleto peptídico. ¿Sería correcto describirlos como enlaces que cambian el orden de los residuos? | Estabilizan la conformación local sin modificar la secuencia. La hélice es estructura secundaria.
Un museo representa dos subunidades proteicas que se separan manteniendo cada una su plegamiento. ¿Qué organización ilustra la separación? | Cambia la estructura cuaternaria, que describe la asociación de subunidades. El plegamiento interno de cada subunidad puede conservarse.
Dos proteínas de igual longitud tardan tiempos diferentes en adoptar sus conformaciones. ¿Basta la longitud para concluir cuál es más estable en equilibrio? | El tiempo de plegamiento describe cinética. La estabilidad depende de la diferencia de energía libre entre estados bajo las mismas condiciones.
Un dibujo de una lámina β muestra dos tramos de una misma cadena próximos en el espacio aunque alejados en la secuencia. ¿Es una contradicción? | La cadena puede doblarse y aproximar residuos lejanos en estructura primaria. Los enlaces de hidrógeno entre tramos pueden estabilizar la lámina.
`, `
En un modelo de dos estados con ΔG=Gplegado−Gdesplegado, ¿qué signo favorece el plegado en equilibrio? | Un ΔG negativo sitúa al estado plegado a menor energía libre en las condiciones dadas.
Con 80 moléculas plegadas y 20 desplegadas en un modelo de dos estados, calcula fracción plegada y razón plegadas/desplegadas. | Hay cien moléculas. La fracción es 80/100=0,8 y la razón es 80/20=4.
Clasifica un puente disulfuro entre dos cisteínas de una misma cadena como enlace covalente o interacción electrostática. | Es un enlace covalente S–S entre cadenas laterales. Puede restringir las conformaciones accesibles.
En ΔG=ΔH−TΔS, toma ΔH=−20 kJ/mol, ΔS=−0,05 kJ/(mol·K) y T=300 K. Calcula ΔG del plegamiento. | TΔS vale −15 kJ/mol. Se obtiene −20−(−15)=−5 kJ/mol.
Dos configuraciones tienen G₁=−3 y G₂=−8 kJ/mol bajo el mismo convenio. ¿Cuánto cambia G al pasar de 1 a 2? | G₂−G₁=−8−(−3)=−5 kJ/mol. La segunda tiene energía libre menor.
Identifica el nivel descrito por «orden de aminoácidos», «hélice α» y «forma global de una cadena». | Corresponden, respectivamente, a estructura primaria, secundaria y terciaria.
`);
tema('biochem--enzymes', `
En una demostración se duplica la concentración de sustrato cuando casi todos los centros activos están ocupados. ¿Esperarías duplicar la velocidad inicial? | En saturación queda poca capacidad libre. Con la misma concentración de enzima la velocidad se aproxima a su máximo y aumenta poco.
Una gráfica alcanza la mitad de la velocidad máxima a 3 mmol/L de sustrato. Según Michaelis–Menten simple, ¿qué representa esa concentración? | En v=Vmax·S/(Km+S), v=Vmax/2 cuando S=Km. El Km del modelo es 3 mmol/L.
Dos curvas de energía conectan los mismos reactivos y productos. La ruta catalizada tiene un pico más bajo. ¿Qué cambia en el equilibrio? | La barrera menor acelera la aproximación al equilibrio. La diferencia de energía libre de los estados extremos y la constante de equilibrio permanecen iguales.
`, `
Para v=Vmax·S/(Km+S), calcula v/Vmax si S=3Km y Km>0. | Sustituye y simplifica 3Km/(4Km)=3/4.
Despeja S en v=Vmax·S/(Km+S), para 0<v<Vmax. | Multiplica por Km+S y reúne los términos con S. Resulta S=vKm/(Vmax−v).
Con kcat=12 s⁻¹ y concentración total de enzima 0,25 µmol/L, calcula Vmax en saturación. | Vmax=kcat·Etotal=12×0,25=3 µmol/(L·s).
Si S es mucho menor que Km, obtén la aproximación lineal de Michaelis–Menten. | En el denominador Km+S≈Km. Entonces v≈(Vmax/Km)S, proporcional a S.
`);
tema('biochem--membranes', `
Una maqueta muestra cabezas polares y colas apolares de fosfolípidos en una bicapa rodeada de agua por ambos lados. ¿Hacia dónde deben mirar las cabezas? | Hacia el agua tanto en el exterior como en el interior. Las colas se agrupan entre las dos capas.
Una esfera lipídica cerrada está formada por una bicapa y rodeada de agua. ¿Qué medio puede encerrar sin dejar expuestas sus colas? | Un compartimento acuoso. Las cabezas de la hoja interior contactan con esa agua y las colas permanecen en la zona central de la bicapa.
Dos bicapas tienen colas de igual longitud, pero una contiene más dobles enlaces cis. A igual temperatura, ¿cuál tenderá a empaquetarse peor? | Los dobles enlaces cis introducen curvaturas que dificultan el empaquetamiento estrecho. En condiciones comparables suele aumentar la fluidez.
`, `
Una bicapa plana tiene 40 nm² por hoja y cada lípido ocupa 0,5 nm². Sin proteínas ni bordes, estima el total de lípidos. | Hay 40/0,5=80 por hoja. Dos hojas contienen unos 160 lípidos.
¿Qué aporta el carácter anfipático de un fosfolípido en agua? | Su cabeza tiene afinidad por el medio polar y sus colas son hidrófobas. Esta diferencia favorece agregados con colas protegidas del agua.
Compara un triacilglicérido y un glicerofosfolípido típico por número de cadenas acilo y grupo polar. | El primero tiene tres cadenas acilo esterificadas al glicerol. El segundo suele tener dos y un grupo polar con fosfato.
`);
tema('rc--charging', `
Un registrador conecta un condensador inicialmente descargado a una fuente de 8 V mediante una resistencia. Al cabo de una constante de tiempo, ¿qué voltaje debería aproximar la pantalla? | V=8(1−e⁻¹)≈8×0,632=5,06 V. Aún se encuentra por debajo del valor final.
Dos montajes cargan el mismo condensador con la misma fuente, uno mediante 2 kΩ y otro mediante 6 kΩ. ¿Cuál alcanza antes la mitad del voltaje final? | El tiempo para alcanzar la mitad del voltaje es RC·ln 2. El segundo tiene una resistencia triple y requiere tres veces más tiempo. El de 2 kΩ llega antes.
`, `
Despeja el tiempo en V=Vs(1−exp(−t/τ)) para 0<V<Vs. | Reúne exp(−t/τ)=1−V/Vs. Tomar el logaritmo da t=−τ ln(1−V/Vs).
Un circuito tiene R=12 kΩ y C=5 µF. Calcula τ en segundos. | RC=12 000×0,000005=0,060 s.
Para un condensador descargado, halla dV/dt en t=0 si V(t)=Vs(1−e^(−t/RC)). | La derivada es Vs·e^(−t/RC)/(RC). Su valor inicial es Vs/(RC).
`);
tema('rc--discharging','',`
Una descarga cumple V=V₀e^(−t/τ). ¿En qué instante queda el 10 % del voltaje inicial? | Igualar e^(−t/τ)=0,1 da t=τ ln 10, aproximadamente 2,303τ.
En un RC ideal, ¿qué fracción de energía queda cuando el voltaje cae a la mitad? | La energía es CV²/2 y C permanece fijo. Al sustituir V/2 queda una cuarta parte.
`);
tema('rc--filters', `
Un sensor lento arrastra ruido de frecuencia mucho más alta. Se coloca un filtro RC en serie y se toma la salida en el condensador. ¿Qué componente debería atenuarse más? | Es un paso bajo. A alta frecuencia el módulo de la impedancia capacitiva es pequeño y cae menos tensión en el condensador. El ruido se atenúa más.
Una mesa de audio toma la salida de un RC serie en la resistencia. ¿Qué pasa con una señal continua tras el transitorio? | El condensador ideal termina bloqueando la corriente continua. La tensión en la resistencia tiende a cero, comportamiento de paso alto.
Un filtro tiene frecuencia de corte de 200 Hz. Sin cambiar C se duplica R. ¿Cuál será el nuevo corte? | El corte es 1/(2πRC). Duplicar R lo divide entre dos y queda en 100 Hz.
Un técnico mide una ganancia de amplitud 0,707 en el corte de un RC y dice que equivale al 70,7 % de potencia con igual impedancia de referencia. ¿Qué corregirías? | La razón de potencias es el cuadrado de la razón de amplitudes. 0,707²≈0,50, aproximadamente la mitad.
`);
tema('rc--uses', `
Una memoria fotográfica usa un condensador de 20 µF cargado a 5 V como reserva de energía. ¿Qué energía ideal hay disponible antes de cualquier pérdida? | U=CV²/2=0,5×20×10⁻⁶×25=2,5×10⁻⁴ J, es decir, 0,25 mJ.
`);
tema('rc--build', `
Dos placas paralelas tienen la misma separación y el mismo dieléctrico. Se duplica el área solapada. ¿Cómo cambia la capacidad si se ignoran los bordes? | C=εA/d. Se duplica el área en el numerador y por tanto se duplica C.
Un condensador vacío se desconecta de la fuente y se separan sus placas al doble. ¿Qué indica ahora el voltímetro ideal? | La carga queda fija y la capacidad se reduce a la mitad. Como V=Q/C, el voltaje se duplica.
Un condensador permanece conectado a una fuente ideal mientras se introduce un dieléctrico que llena el hueco y triplica C. ¿Qué entrega la fuente? | Mantiene V constante. La carga final CV es triple y la fuente aporta dos veces la carga inicial.
Una alumna dispone de dos condensadores de 4 µF y quiere 8 µF. ¿Cómo debería conectarlos? | En paralelo los dos tienen el mismo voltaje y sus cargas se suman. Las capacidades suman 8 µF.
Un prototipo conecta en serie 3 µF y 6 µF, inicialmente descargados. ¿Cuál soporta el mayor voltaje al cargar la serie? | La magnitud de la carga es la misma. V=Q/C da al de 3 µF el doble de tensión que al de 6 µF.
`, `
Para placas ideales con ε=2ε₀, área A y separación 3d, expresa C respecto a C₀=ε₀A/d. | C=2ε₀A/(3d)=(2/3)C₀.
Calcula la capacidad equivalente de 6 µF y 12 µF en serie. | 1/Ceq=1/6+1/12=1/4 en µF⁻¹. La capacidad es 4 µF.
Un condensador almacena 9 µC a 3 V. Calcula su capacidad. | C=Q/V=9/3=3 µF.
A carga Q fija, expresa la energía cuando la capacidad pasa de C a 4C. | U=Q²/(2C). Al cuadruplicar C queda U/4.
`);
tema('rc--timer', `
Un temporizador 555 ideal en modo monoestable deja cargar C desde cero hasta dos tercios de la alimentación. ¿Por qué aumentar C alarga el pulso? | El umbral es la misma fracción del voltaje final. El tiempo es RC·ln 3, proporcional a C.
Un taller usa la aproximación T=1,1RC con R=10 kΩ y C=10 µF. ¿Cuánto dura el destello? | El producto RC es 0,10 s. El pulso dura aproximadamente 0,11 s.
Un destello dura 0,22 s y se desea 0,44 s con el mismo condensador, en un 555 monoestable ideal. ¿Qué cambio harías en R? | La duración es proporcional a R. Duplicar la resistencia duplica el pulso.
Dos temporizadores ideales tienen iguales R y C. Uno se alimenta a 6 V y otro a 9 V. Ambos cargan desde cero hasta dos tercios de su propia alimentación. ¿Difieren las duraciones? | Aunque los umbrales absolutos difieren, la fracción de carga es la misma. El tiempo RC·ln 3 coincide.
Un oscilador 555 astable ideal carga entre un tercio y dos tercios de Vs. Durante la carga hacia Vs, ¿qué ocurre con la diferencia entre Vs y el voltaje de C? | Pasa de dos tercios de Vs a un tercio. Se reduce a la mitad y la etapa tarda RdeCarga·C·ln 2.
Un reloj de demostración descarga C hacia cero desde dos tercios hasta un tercio de Vs a través de 20 kΩ. Con C=1 µF, ¿cuánto dura esa fase? | El voltaje cae a la mitad. La duración es RC·ln 2=0,020×0,693≈0,0139 s.
`);
tema('statmech--speeds', `
Un gas ideal se calienta de 100 K a 400 K sin cambiar sus moléculas. ¿Se cuadruplica su rapidez cuadrática media? | La rapidez eficaz escala con √T. Al cuadruplicar T solo se duplica.
Dos gases ideales comparten temperatura. Una molécula del primero tiene cuatro veces la masa de una del segundo. ¿Cuál tendrá mayor rapidez eficaz? | La rapidez eficaz escala como 1/√m. Las moléculas ligeras tienen una rapidez eficaz doble.
`, `
Calcula la rapidez eficaz de tres partículas con rapideces 1, 2 y 2 m/s. | La media de los cuadrados es (1+4+4)/3=3. La raíz da √3 m/s.
Un gas isotrópico tiene ⟨v²⟩=900 m²/s². Halla ⟨vₓ²⟩. | Las tres componentes contribuyen por igual. Cada media cuadrática es 900/3=300 m²/s².
Un gas se mueve sin flujo macroscópico en equilibrio. ¿Exige ⟨v⃗⟩=0 que ⟨v²⟩=0? | Las velocidades opuestas se cancelan al promediar vectores. Sus cuadrados son positivos y no se cancelan.
`);
tema('statmech--equipartition', `
Un simulador clásico activa tres términos cinéticos cuadráticos independientes por átomo. A temperatura T, ¿qué energía cinética media debería asignar a 200 átomos? | Cada término aporta kBT/2 en equilibrio. Hay 600 términos y la energía media total es 300kBT.
Una simulación clásica añade un modo vibracional armónico activo. ¿Por qué su contribución media es kBT en vez de kBT/2? | Hay un término cinético y otro potencial cuadrático. Cada uno aporta kBT/2 en el régimen clásico.
`);
tema('statmech--ising', `
Una fila de tres espines libres en los extremos muestra +,+,−. Con interacción ferromagnética solo entre vecinos, ¿qué enlace presenta una pared de dominio? | La pared separa vecinos opuestos. Solo aparece entre el segundo y el tercer espín.
Un tablero tiene 70 espines arriba y 30 abajo. Una observadora confunde el porcentaje de espines arriba con la magnetización normalizada. ¿Qué valor corresponde? | Cada arriba aporta +1 y cada abajo −1. La magnetización por sitio es (70−30)/100=0,4.
En un imán ideal sin campo externo se invierten todos los espines a la vez. ¿Cómo cambian las energías de los pares vecinos en el modelo de Ising? | Cada producto sᵢsⱼ conserva su signo al invertir ambos factores. La energía de interacción permanece igual.
Dos fotos muestran la misma cantidad de espines arriba y abajo. Una los agrupa en dos dominios y otra alterna en damero. ¿Basta la magnetización para conocer su energía ferromagnética? | Ambas tienen magnetización cero. El damero tiene muchos más pares opuestos, con mayor energía si J>0.
Un tablero pequeño fluctúa entre magnetizaciones +m y −m a baja temperatura. ¿Por qué un promedio firmado cercano a cero puede ocultar orden? | Los estados opuestos se compensan en el promedio. La magnitud absoluta o las correlaciones entre vecinos permiten observar el alineamiento.
`, `
En un par con E=−Js₁s₂ y J>0, calcula la diferencia Eopuesto−Eparalelo. | Las energías son +J y −J. La diferencia es 2J.
Cuatro espines de valor ±1 tienen suma 2. ¿Cuántos apuntan arriba? | Si n están arriba, n−(4−n)=2. Resulta n=3.
Un espín +1 rodeado por cuatro vecinos +1 invierte su signo. Sin campo, ¿cuánto cambia la energía para J>0? | Cada uno de cuatro enlaces pasa de −J a +J. El aumento es 4×2J=8J.
`);
tema('statmech--landauer', `
Un registro de ocho bits independientes y equiprobables se reinicia a cero de forma irreversible en contacto con un baño a T. ¿Qué calor mínimo conjunto predice el límite ideal? | El mínimo por bit es kBT ln 2. Ocho bits exigen al menos 8kBT ln 2 en el baño.
Un dispositivo intercambia las posiciones de dos bits sin borrar información. ¿Se aplica automáticamente un coste mínimo de borrado por cada bit intercambiado? | El intercambio es lógicamente reversible. El límite de borrado no obliga a disipar dos veces kBT ln 2 por esa operación, aunque un dispositivo real puede disipar energía.
Dos laboratorios borran un bit aleatorio ideal a 300 K y 150 K. ¿Cómo se comparan los límites termodinámicos? | El mínimo kBT ln 2 es proporcional a la temperatura absoluta. A 150 K vale la mitad.
`, `
Para kB=1,38×10⁻²³ J/K, T=300 K y ln 2≈0,693, estima kBT ln 2. | El producto es aproximadamente 2,87×10⁻²¹ J por bit equiprobable borrado.
Un registro equiprobable tiene cuatro estados. ¿Cuánto disminuye su entropía informacional al restablecerlo a uno conocido? | Pasa de log₂4=2 bits a cero. La disminución es dos bits.
¿Qué propiedad lógica diferencia b↦1−b de b↦0 sobre los bits posibles? | La primera aplicación es biyectiva y la salida identifica la entrada. La segunda reúne 0 y 1 en una sola salida y pierde esa distinción.
Si la energía mínima disponible es 12kBT ln 2, ¿cuántos bits equiprobables independientes se podrán borrar como máximo en el límite ideal? | Cada borrado requiere al menos kBT ln 2. Dividir la energía por ese mínimo da doce.
`);
tema('trigid--addition', `
Un robot gira 45° y luego 30° en el mismo sentido. Para obtener su proyección horizontal unitaria, ¿cómo combinarías los cosenos y senos conocidos? | Para 75°, cos(45°+30°)=cos45°cos30°−sen45°sen30°=(√6−√2)/4.
Un brazo orientado 60° retrocede 45°. ¿Cuál es la componente vertical de su dirección unitaria? | La nueva dirección forma 15°. Su seno es sen60°cos45°−cos60°sen45°=(√6−√2)/4.
Una rueda parte de un ángulo θ con cos θ=0,8 y sen θ=0,6. Gira otros 90° en sentido positivo. ¿Qué coordenadas muestra ahora el marcador unitario? | La rotación envía (x,y) a (−y,x). Las nuevas coordenadas son (−0,6, 0,8).
`);
tema('trigid--double', `
Un sensor conoce sen θ=3/5 y cos θ=4/5. La polea de salida gira el doble del ángulo. ¿Qué seno debe marcar? | Sen 2θ=2 sen θ cos θ=24/25.
Una cámara mira en una dirección con cos θ=−0,6. ¿Cuánto vale cos 2θ sin saber el signo de su componente vertical? | La expresión 2cos²θ−1 solo usa el cuadrado del coseno. Da 0,72−1=−0,28.
Se divide en dos una apertura de 120°. ¿Qué signo se escoge al calcular el seno de la mitad mediante raíz cuadrada? | El medio ángulo es 60°, en el primer cuadrante. La raíz es positiva y vale √((1−cos120°)/2)=√3/2.
Un disco gira de un punto con θ=300° a una marca de ángulo θ/2 medida desde cero. ¿Es positiva la componente horizontal en la nueva marca? | θ/2=150°, en el segundo cuadrante. El coseno vale −√((1+cos300°)/2)=−√3/2.
`);
tema('trigid--tangent', `
Una rampa y una plataforma forman ángulos de 45° y 30° con la misma horizontal. ¿Se obtiene la pendiente de su diferencia restando las pendientes? | La pendiente relativa angular es tan15°=(1−1/√3)/(1+1/√3)=2−√3. Restar las tangentes omite el denominador.
Un eje apunta en un ángulo con pendiente 1/2 y gira otros 45° en el mismo sentido. ¿Cuál es la nueva pendiente? | La fórmula de suma da (1/2+1)/(1−1/2)=3.
Dos tramos de una pista tienen pendientes 2 y −1/2. ¿Cómo detectarías que sus direcciones son perpendiculares? | Sus pendientes son recíprocas opuestas y su producto es −1. Los vectores (1,2) y (1,−1/2) tienen producto escalar cero.
Un dibujante suma dos giros de 45° y obtiene una pendiente infinita en su calculadora. ¿Cómo describirías la dirección sin usar infinito como número? | El giro total es 90°. La dirección es vertical y su pendiente no está definida porque el cambio horizontal es cero.
`);
tema('trigid--combining', `
Dos componentes coherentes de un desplazamiento dan 5 cos t + 12 sen t en milímetros. ¿Qué desplazamiento máximo permite esta combinación? | La amplitud es √(5²+12²)=13 mm. Se alcanza cuando (cos t,sen t) apunta en la dirección (5,12).
Un sensor registra 2 cos t − 2 sen t. ¿En qué fase del ciclo se alcanza el máximo si el origen t=0 se conserva? | La señal es 2√2 cos(t+π/4). Alcanza el máximo cuando t+π/4 es múltiplo de 2π, por ejemplo t=7π/4.
`);
tema('trigid--proofs', `
Un programa cambia (1−cos²x)/sen x por sen x en todo ángulo. En una tabla que incluye x=π, ¿qué celda merece una advertencia? | La primera fórmula divide por cero en π, mientras la segunda da cero. La simplificación conserva los valores donde la primera está definida.
Un instrumento calcula cos x·tan x para representar sen x. ¿Puede usar la expresión original al apuntar exactamente a 90°? | Tan x exige cos x distinto de cero. A 90° el seno sí existe y vale 1, pero la primera expresión carece de valor.
Un editor observa que sen(2x)=2sen x se cumple en 0° y 180°. ¿Qué ángulo de prueba bastaría para retirar ese rótulo de identidad? | En x=90°, el lado izquierdo es sen180°=0 y el derecho vale 2. Un solo contraejemplo refuta la igualdad global.
Una calculadora propone √(1−sen²x)=cos x para todos los ángulos. ¿Qué lectura tendría al girar hasta 180°? | La raíz principal es 1 y cos180°=−1. La forma correcta para todos los ángulos es el valor absoluto del coseno.
Una clase obtiene sen x=cos x y eleva al cuadrado para resolverla. ¿Debería aceptar automáticamente x=135°? | En 135° los cuadrados coinciden, pero seno y coseno tienen signos opuestos. Elevar al cuadrado añadió candidatos y hay que comprobarlos en la ecuación original.
Al justificar una fórmula, una alumna divide sen²x=sen x por sen x y retiene solo sen x=1. ¿Qué soluciones se perdieron? | Factoriza sen x(sen x−1)=0. También sirven los ángulos con sen x=0, como 0 y π, precisamente aquellos en los que la división no está permitida.
`);
tema('numbers--primes', `
Un club tiene 37 fichas y quiere repartirlas en varias filas iguales con al menos dos fichas por fila. ¿Puede usar todas con más de una fila? | Para 37 basta comprobar los primos hasta √37, es decir, 2, 3 y 5. Ninguno divide 37. Sus únicas disposiciones rectangulares enteras tienen un lado de longitud uno.
Una fábrica marca todos los números impares como primos. ¿Qué etiqueta incorrecta encontrarías entre 20 y 30 sin probar todas las divisiones? | Por ejemplo 25 es impar pero igual a 5×5. También 21=3×7 y 27=3³ son compuestos.
`);
tema('numbers--sieve', `
Una clase hace una criba hasta 60. Al llegar al primo 7, ¿cuál es el primer múltiplo nuevo que necesita tachar? | Empieza en 7²=49. Los múltiplos menores de 7 ya tienen un factor primo menor y fueron tachados.
Un cartel de criba deja el 1 sin tachar y lo proclama primo. ¿Cómo corregirías la preparación? | Se aparta el 1 antes de empezar. Tiene un solo divisor positivo, mientras un primo tiene exactamente dos.
Un equipo criba del 2 al 120. ¿Necesita una pasada separada para el primo 11? | No: 11²=121 supera 120. Todo compuesto hasta 120 tiene un factor primo menor que 11.
Al cribar solo el intervalo de 40 a 55, se han eliminado los múltiplos de 2 y 3. ¿Qué múltiplos de 5 faltan por tachar? | De 40, 45, 50 y 55, los tres primeros ya están tachados. Falta 55=5×11.
La hoja de una alumna deja 77 como primo después de cribar hasta 80. ¿Qué pasada revisas? | 77=7×11. En la pasada de 7, que empieza en 49, también se tachan 56, 63, 70 y 77.
`);
tema('numbers--divisibility', `
Un almacén tiene 7344 tornillos. ¿Puede preparar cajas de nueve sin sobrantes? | Las cifras suman 18, múltiplo de nueve. El total es divisible por nueve.
Un lote termina en 316 y se envasa de cuatro en cuatro. ¿Necesitas conocer las cifras iniciales para decidir si sobra algo? | Basta examinar las dos últimas cifras. Como 16 es divisible por cuatro, el número entero también lo es.
Un billete numerado 5832 entra en un sorteo reservado a múltiplos de seis. ¿Cumple el criterio? | Es par y sus cifras suman 18, múltiplo de tres. Como 2 y 3 son coprimos, el número es divisible por seis.
Una etiqueta de inventario tiene la forma 45□. ¿Qué cifras finales hacen que el código sea múltiplo de cinco sin ser par? | Un múltiplo de cinco acaba en cero o cinco. La condición de impar descarta cero y deja cinco.
Un código de tres cifras 7d2 debe ser múltiplo de once. ¿Qué cifra falta? | La suma alterna es 7−d+2=9−d. Para d entre 0 y 9 el único múltiplo de once posible es cero. Así d=9.
Un colegio puede distribuir 120 tarjetas de ocho en ocho. ¿Puede inferir solo de la divisibilidad por ocho que cualquier lote así divisible se reparte también de seis en seis? | No. Por ejemplo 16 es divisible por ocho y no por seis. Para seis hace falta además divisibilidad por tres.
Tres amigos leen una cifra final 0 y concluyen que un lote es divisible por 2, 5 y 20. ¿Cuál de esos divisores necesita otra comprobación? | Acabar en cero garantiza los factores 2 y 5. Para 20 se necesita además otro factor 2. Por ejemplo 30 no es múltiplo de 20.
`, `
Justifica el criterio de divisibilidad por 3 usando 10≡1 módulo 3. | Cada potencia decimal es congruente con 1. Un número y la suma de sus cifras dejan el mismo resto al dividir por tres.
¿Equivale ser divisible por 4 y por 6 a ser divisible por 24? | El mínimo común múltiplo de 4 y 6 es 12. El 12 cumple ambas condiciones y no es divisible por 24.
`);
tema('numbers--fermat', `
Un contador circular de siete posiciones suma potencias de tres módulo siete. ¿Cómo simplificarías la lectura de 3¹⁰⁰ sin generar los cien productos? | Como 7 es primo y 3 es coprimo con 7, 3⁶≡1. El resto de 100 entre 6 es 4, así que basta 3⁴=81≡4.
Una prueba escolar aplica a^(p−1)≡1 para toda base, incluso a=5 y p=5. ¿Qué condición olvidó? | La base debe ser coprima con p. Aquí 5⁴ es múltiplo de 5 y su resto es cero.
`);
tema('rockets--thrust', `
Una sonda en el vacío mantiene constante su masa aproximadamente durante un breve pulso. Recibe 0,4 N durante 5 s. ¿Qué cambio de cantidad de movimiento registra? | El impulso es fuerza por tiempo. Se obtienen 2 N·s, equivalentes a 2 kg·m/s, en el sentido del empuje.
En un dibujo de una nave, los gases salen hacia la izquierda y el rótulo sitúa también el empuje hacia la izquierda. ¿Qué flecha corregirías? | Los gases adquieren cantidad de movimiento hacia la izquierda respecto a la nave. La fuerza de reacción sobre ella apunta hacia la derecha.
`, `
Una nave de masa instantánea 200 kg recibe un empuje neto de 3 N en el espacio. ¿Cuál es la aceleración instantánea? | Por F=ma, a=3/200=0,015 m/s².
Si el empuje constante cambia de sentido a mitad de dos intervalos de igual duración, calcula el impulso total. | El primero aporta FΔt y el segundo −FΔt. El impulso neto es cero, aunque haya habido desplazamiento.
`);
tema('rockets--orbital', `
Dos observatorios imaginarios describen órbitas circulares alrededor del mismo planeta. El segundo está a cuatro veces el radio orbital del primero, medido desde el centro. ¿Cuál es la razón de sus velocidades? | La velocidad circular es √(GM/r). Cuadruplicar r reduce la velocidad a la mitad.
Una fotografía muestra un satélite en órbita circular y el pie de foto dice que allí no hay gravedad porque flota. ¿Qué proporciona la aceleración centrípeta? | La gravedad curva la trayectoria. El satélite y los objetos de su interior caen juntos, lo que explica la ingravidez aparente.
`, `
Usando v=√(GM/r), deduce T para una órbita circular. | La longitud de la órbita es 2πr. Dividir por v da T=2π√(r³/GM).
`);
tema('rockets--engines', `
En un planetario se comparan dos sondas con el mismo pequeño empuje continuo. Una tiene la mitad de masa. En un instante dado, ¿cuál obtiene más aceleración? | Por a=F/m, la de menor masa obtiene el doble de aceleración para el mismo empuje.
Una exposición muestra una vela solar y un propulsor que expulsa materia. ¿Cuál puede intercambiar cantidad de movimiento con luz incidente sin gastar una reserva de masa de reacción? | La vela recibe impulso al absorber o reflejar radiación. El otro sistema transfiere momento al material expulsado.
Una sonda recibe 0,02 N durante 1000 s y otra 2 N durante 10 s. ¿Qué comparación puedes hacer sin conocer sus masas? | Ambas reciben 20 N·s de impulso si las fuerzas mantienen el sentido. Para comparar cambios de velocidad hacen falta las masas.
`);
tema('rockets--reentry', `
Una cápsula de retorno pierde rapidez al atravesar la atmósfera. Alguien afirma que toda la energía cinética perdida queda almacenada solo en su escudo. ¿Qué intercambio omite? | La cápsula también transfiere energía al aire y a la estela. Un balance debe incluir el gas calentado y los demás intercambios de energía.
`, `
Una cápsula con masa m reduce su rapidez de v a v/2. ¿Qué fracción de su energía cinética inicial pierde? | La final es un cuarto de la inicial por la dependencia cuadrática. Pierde tres cuartos.
Para D=ρCᴅAv²/2, comprueba las unidades si Cᴅ es adimensional. | (kg/m³)·m²·(m²/s²)=kg·m/s², unidades de fuerza.
Con los demás parámetros fijos, ¿cómo cambia la potencia disipada Dv si se duplica v y D es proporcional a v²? | La potencia escala como v³. Duplicar la rapidez la multiplica por ocho.
Expresa el trabajo de una fuerza de arrastre constante de módulo D durante una distancia s recorrida en sentido opuesto a la fuerza. | El producto escalar da W=−Ds. El signo negativo indica una reducción de energía mecánica por ese trabajo.
Un balance asigna 12 MJ al gas y 3 MJ a la cápsula. Si son los únicos destinos de la pérdida de energía, ¿qué porcentaje recibe la cápsula? | El total es 15 MJ y 3/15=0,20. La cápsula recibe el 20 %.
`);
tema('geoprob--buffon', `
Una exposición repite la aguja de Buffon con separación d entre rayas y longitud d/3. Para posiciones y orientaciones uniformes, ¿qué proporción de cruces predice P=2L/(πd)? | Sustituye L=d/3. Queda 2/(3π), aproximadamente 0,212.
Un alumno deja caer siempre la aguja paralela a las líneas y usa la fórmula usual para estimar π. ¿Qué condición del experimento ha roto? | La orientación debe ser uniforme. Una aguja paralela no cruza una raya salvo coincidencias exactas de probabilidad cero en el modelo continuo.
`);
tema('geoprob--stick', `
Se corta una varilla de 30 cm en trozos de 5, 11 y 14 cm. ¿Cierra un triángulo sin doblar los trozos? | El mayor mide 14 cm, menos que los otros dos juntos, 16 cm. Sí se forma un triángulo no degenerado.
En una demostración se obtienen tres trozos de una barra de 12 cm y uno mide exactamente 6. ¿Por qué eso impide un triángulo de área positiva? | Los otros dos suman también 6 cm. Solo pueden igualar el lado largo quedando alineados.
Dos marcas uniformes independientes dividen una cinta de longitud 1. Salen en 0,2 y 0,65. ¿Qué decisión tomarías al probar un triángulo? | Los trozos miden 0,2, 0,45 y 0,35. Todos son menores que 1/2 y cierran un triángulo.
Una compañera corta siempre primero por la mitad y después corta una de las mitades al azar. ¿Sigue aplicándose la probabilidad 1/4 del modelo con dos marcas independientes uniformes? | Siempre queda una pieza de media longitud. Las otras dos juntas la igualan y la probabilidad de triángulo no degenerado es cero para este procedimiento.
`);
tema('geoprob--bertrand', `
Un taller promete una cuerda circular «elegida al azar» y ofrece elegir dos extremos uniformes o tomar un punto medio uniforme en el disco. ¿Qué debe especificar antes de anunciar probabilidades? | Debe fijar el mecanismo aleatorio. Esas dos reglas dan distribuciones distintas de la distancia de la cuerda al centro.
Un diseño genera una cuerda trazando la perpendicular al radio en un punto medio uniforme en área dentro del disco. ¿Qué probabilidad hay de que el punto medio quede a menos de R/3 del centro? | El disco interior tiene área π(R/3)². Dividir por πR² da 1/9.
Otro diseño elige directamente la distancia al centro de manera uniforme entre 0 y R. ¿Con qué frecuencia queda por debajo de R/3? | La probabilidad es la longitud del subintervalo dividida por R, es decir, 1/3. Este muestreo es uniforme en radio, no en área.
Una cuerda de un círculo de radio 5 cm tiene su punto medio a 3 cm del centro. ¿Qué longitud usarías para clasificarla, sin importar cómo se sorteó? | La perpendicular del centro biseca la cuerda. Su semilongitud es √(25−9)=4 cm y la longitud es 8 cm.
`);
tema('geoprob--meeting','',`
Sean X e Y llegadas independientes uniformes en [0,T]. Si ambos esperan w entre 0 y T, expresa la probabilidad de no encontrarse. | No se encuentran cuando la diferencia absoluta supera w. Las dos regiones triangulares tienen área total (T−w)². La probabilidad es (1−w/T)².
Para T=30 min y w=10 min, calcula la probabilidad de encuentro en el modelo de espera simétrica uniforme. | El complemento es (20/30)²=4/9. La probabilidad de encuentro es 5/9.
¿Qué espera común w garantiza probabilidad de encuentro 3/4 si las dos llegadas son uniformes independientes en [0,T]? | Exige (1−w/T)²=1/4 con 0≤w≤T. Resulta w=T/2.
Si dos llegadas uniformes independientes son continuas y nadie espera, ¿cuál es la probabilidad de coincidencia exacta? | X=Y corresponde a la diagonal del cuadrado. Tiene área cero y por tanto probabilidad cero.
`);
tema('crypto--frequency', `
Un juego cifra un poema sustituyendo cada letra siempre por otra distinta según una permutación fija. ¿Cómo cambia la lista de frecuencias si se ordena de mayor a menor sin etiquetas? | Los recuentos se trasladan a las letras sustitutas. La lista ordenada de cantidades permanece igual.
En una nota cifrada de cinco letras, Z aparece dos veces. ¿Basta para decidir que Z representa la letra más frecuente del idioma? | Una muestra de cinco letras puede apartarse mucho de las frecuencias del idioma. La evidencia es insuficiente para fijar esa equivalencia.
Dos textos de igual longitud, uno sobre jazz y otro sobre viajes, presentan distribuciones distintas antes de cifrarse. ¿Qué enseña esto sobre el uso de frecuencias de referencia? | El vocabulario y el tema influyen en las frecuencias observadas. Una referencia sirve como pista estadística y no como tabla exacta.
En un mensaje de clase con sustitución monoalfabética, dos letras distintas del original se convierten en el mismo símbolo. ¿Qué propiedad se ha perdido? | La sustitución ya no es biyectiva. Las frecuencias de ambas letras se suman y el símbolo no permite distinguir sus orígenes.
`, `
Un texto tiene frecuencias 12, 8 y 5. Calcula la frecuencia relativa del símbolo más usado. | Hay 25 apariciones. La mayor fracción es 12/25=0,48.
Una permutación cambia A→C, B→A y C→B. Para recuentos originales A:4, B:2, C:7, da el recuento final de A, B y C. | A recibe los 2 de B, B los 7 de C y C los 4 de A. El vector es (2,7,4).
Dos símbolos tienen igual recuento en un texto. ¿Su orden en un ranking de frecuencias es determinado por esos datos? | Empatan. Intercambiarlos conserva todos los recuentos y hace falta información adicional para ordenarlos.
¿Se preserva el número de símbolos distintos usados bajo una sustitución biyectiva? | Sí. Símbolos diferentes mantienen imágenes distintas y ningún símbolo nuevo aparece sin una preimagen usada.
Calcula las frecuencias de bigramas solapados de ABABA. | Hay cuatro ventanas: AB, BA, AB, BA. Cada bigrama aparece dos veces y ocupa la mitad de las ventanas.
`);
tema('crypto--vigenere', `
Un juego usa A=0,…,Z=25 sin Ñ y una clave repetida BC, que añade 1 y 2 alternadamente. ¿Cómo se cifran las tres letras AAA? | Los desplazamientos sucesivos son 1, 2 y 1. El resultado es BCB.
Una alumna usa una clave de longitud cuatro desde el primer carácter y escribe ocho letras sin espacios. ¿Qué posiciones comparten el desplazamiento de la segunda letra? | Los desplazamientos se repiten cada cuatro posiciones. La segunda y la sexta usan el mismo carácter de clave.
`, `
Para un alfabeto de tamaño 26, expresa la inversa de c≡p+k módulo 26. | Se resta la clave: p≡c−k módulo 26. Elegir el representante entre 0 y 25 recupera la letra.
En A=0,…,Z=25, cifra Y con desplazamiento 5 y comprueba la vuelta al inicio del alfabeto. | Y tiene índice 24. Sumar 5 da 29, congruente con 3, que corresponde a D.
`);
tema('markov--matrices', `
Cada día, una bicicleta de alquiler en el norte sigue allí con probabilidad 0,7 o pasa al sur con 0,3. Si 40 empiezan en el norte, ¿cuántas se espera que lleguen al sur desde ese grupo? | Cada una aporta 0,3 al recuento esperado de cambios. El total esperado es 40×0,3=12.
Un pronóstico de dos estados anota probabilidades 0,65 y 0,45 como salidas mutuamente excluyentes y exhaustivas desde el mismo estado. ¿Aceptarías esa fila? | Suman 1,10. Una fila de transición por estado de origen debe sumar uno.
En un museo, el 80 % de quienes están en A pasa a B y el 10 % de quienes están en B vuelve a A. Si hay 50 personas en cada sala, ¿cuántas se esperan en A un paso después? | De A quedan 10 y de B llegan 5. En total se esperan 15 en A.
Una ficha alterna siempre entre rojo y azul. Hoy está en rojo. ¿Qué predice la matriz tras dos pasos? | El primer paso lleva a azul y el segundo devuelve a rojo. La matriz de dos pasos es la identidad.
Un juego marca «fin» como estado absorbente. ¿Qué debería mostrar la fila correspondiente en una matriz por filas aunque el jugador siga observando varios turnos? | Probabilidad uno de permanecer en fin y cero de ir a cualquier otro estado. Una vez alcanzado, todos los pasos posteriores conservan ese estado.
`, `
Con distribución fila (0,2; 0,8) y matriz de filas (0,6; 0,4), (0,3; 0,7), calcula la distribución sucesora. | La primera componente es 0,2×0,6+0,8×0,3=0,36. La segunda es 0,64.
Si P es estocástica por filas, ¿qué vector columna permanece fijo al multiplicar P por él? | La columna de unos. Cada componente del producto es la suma de una fila, que vale uno.
`);
tema('markov--longrun', `
Una red de dos paradas devuelve al centro el 40 % de quienes están fuera y envía fuera el 10 % de quienes están en el centro por paso. ¿Qué fracción estacionaria queda en el centro? | Si c es la fracción central, los flujos estacionarios satisfacen 0,1c=0,4(1−c). Resulta c=0,8.
`);
tema('markov--text', `
Una máquina aprende de la secuencia ABAAC y predice el símbolo siguiente usando solo el actual. ¿Qué salidas observó después de A? | Las tres A con sucesor preceden a B, A y C. Cada salida se observó una vez.
Dos frases terminan en la palabra «banco», una menciona dinero y otra un río. ¿Por qué un modelo que solo conserva la última palabra no distinguirá esos contextos? | En ambos casos su estado es la misma palabra. Para asignar distribuciones distintas tendría que conservar más contexto o información adicional.
`, `
Después de X se observaron tres Y y una Z. Sin suavizado, calcula P(Y dado X). | Divide tres transiciones a Y entre cuatro salidas registradas de X. Resulta 3/4.
Para P(B dado A)=1/2 y P(C dado B)=1/3 en una cadena de orden uno, calcula P(B luego C dado A). | Multiplica las probabilidades de los dos pasos: 1/2×1/3=1/6.
¿Cuántos estados de pares ordenados puede usar como máximo un modelo de orden dos con un alfabeto de tres letras? | Cada posición admite tres letras. Hay 3²=9 pares posibles, aunque algunos no aparezcan en los datos.
`);
tema('machines--wheel-axle', `
Un torno tiene manivela de 30 cm y tambor de 5 cm de radio. Sin pérdidas, ¿qué fuerza tangencial eleva lentamente una carga de 120 N? | Igualar los pares da F×30=120×5. Se requieren 20 N.
Una operaria duplica el radio de una manivela pero mantiene el mismo tambor. ¿Cómo cambian la fuerza requerida y la distancia recorrida por su mano por vuelta? | Para el mismo par necesita la mitad de fuerza. La mano describe una circunferencia de radio doble y recorre el doble por vuelta.
Una rueda ideal permite elevar 100 N aplicando 25 N. ¿Debe recorrer la mano menos distancia que la carga? | Conservando el trabajo, 25dmano=100dcarga. La mano recorre cuatro veces la distancia de la carga.
`, `
Expresa la ventaja mecánica ideal de una rueda de radio R que impulsa un eje de radio r, con fuerzas tangenciales. | Del equilibrio Fentrada R=Fsalida r se obtiene Fsalida/Fentrada=R/r.
Con R=0,24 m y F tangencial=15 N, calcula el par en el eje. | El producto RF da 3,6 N·m.
Un tambor de radio 0,08 m da tres vueltas completas. ¿Qué longitud de cuerda recoge sin deslizamiento? | Cada vuelta recoge 2πr. En tres se recogen 0,48π m, aproximadamente 1,51 m.
Deduce la razón de velocidades tangenciales entre rueda y eje rígidos. | Ambos comparten velocidad angular ω. Por v=ωr la razón vrueda/veje es R/r.
Una máquina recibe 30 J y entrega 24 J de trabajo útil. Halla la eficiencia. | La fracción útil es 24/30=0,80, equivalente al 80 %.
Calcula la fuerza de carga máxima ideal si se aplican 6 N a 0,4 m y el tambor mide 0,1 m de radio en equilibrio. | El par motriz es 2,4 N·m. Dividir por 0,1 m da 24 N.
Una fuerza de 12 N apunta radialmente hacia el centro de una rueda de 0,3 m. ¿Produce el mismo par que una fuerza tangencial de 12 N? | El par radial es cero al pasar su línea de acción por el centro. El tangencial vale 0,3×12=3,6 N·m.
`);
tema('coding--conditions', `
Una barrera abre si hay billete válido y el andén está habilitado. Una persona tiene billete y el andén está cerrado. ¿Qué salida obtienes? | La conjunción exige ambas condiciones verdaderas. Al fallar la segunda, la barrera sigue cerrada.
Una biblioteca presta hasta tres libros incluidos. ¿Qué prueba en el límite distingue «n≤3» de «n<3»? | Solicitar exactamente tres. El primer predicado lo admite y el segundo lo rechaza.
Una alarma se activa si llueve o se detecta viento fuerte. Se dan ambas condiciones. ¿Cuántas veces entra un único bloque «si lluvia O viento» al evaluarlo una vez? | El predicado es verdadero. Se ejecuta una sola vez el bloque asociado a esa evaluación.
Una tarifa ofrece entrada gratis a menores de 6 años y descuento a menores de 16. Si las condiciones se encadenan, ¿qué grupo se debe probar primero para reconocer a los de 4 años como gratuitos? | Prueba primero edad<6. Si se prueba antes edad<16, los menores de seis caerán en el descuento y no llegarán al caso gratis.
Un ascensor bloquea «si la puerta está abierta o hay sobrecarga». ¿Qué dos comprobaciones exige permitir la marcha? | Deben fallar ambas causas de bloqueo. Se exige puerta cerrada y ausencia de sobrecarga.
`, `
Evalúa (x>2) Y (x≤5) para x=2, x=5 y x=6. | Los resultados son falso, verdadero y falso. El extremo inferior está excluido y el superior incluido.
Niega el predicado «a≥0 y b≥0» sin negar toda la frase externamente. | Por De Morgan resulta «a<0 o b<0». Basta un valor negativo para incumplir el original.
Un programa devuelve 1 si x<0, 2 si no y x=0, y 3 en el resto. ¿Qué conjunto da salida 3 para x real? | Los negativos salen en la primera rama y cero en la segunda. Quedan exactamente los positivos.
`);
tema('maps--triangles', `
Una exploradora parte del polo norte, baja por un meridiano al ecuador, recorre un cuarto de ecuador y vuelve por otro meridiano. ¿Qué suma angular obtiene en el triángulo esférico? | Los dos meridianos cortan el ecuador a 90° y están separados 90° en el polo. La suma es 270°.
`);
tema('maps--mercator', `
Dos islas pequeñas de igual superficie real están a 0° y 60° de latitud. En Mercator esférica la escala lineal es 1/cos φ. ¿Cuál ocupa más área en el papel? | A 60° la escala lineal es 2 frente a 1 en el ecuador. El factor de área es el cuadrado y la isla aparece aproximadamente cuatro veces mayor.
Un navegante dibuja una recta oblicua en Mercator y afirma que es automáticamente la ruta más corta entre sus extremos. ¿Qué conserva esa recta? | Representa una loxodromia de rumbo constante. En general la ruta más corta sigue un arco de círculo máximo y aparece curva.
Un editor quiere imprimir los dos polos en un único rectángulo de Mercator con escala ecuatorial fija. ¿Por qué tendrá que recortar la latitud? | La escala lineal crece como 1/cos φ y la coordenada vertical diverge al aproximarse a ±90°. Los polos no caben a altura finita.
Dos pueblos se hallan a la misma latitud, uno al este y otro al oeste, a 30° N. ¿Difieren sus escalas locales solo por la longitud en Mercator esférica? | La escala depende de la latitud. A igual φ comparten el factor 1/cos30° aunque cambie la longitud.
`, `
Calcula el factor lineal de Mercator esférica a 45°. | Es 1/cos45°=√2.
Si la longitud de un segmento infinitesimal aumenta por un factor 3 en cualquier dirección local, ¿cuál es el factor local de área? | Dos dimensiones aportan un factor cada una. El factor de área es 9.
Para y=R ln tan(π/4+φ/2), halla y en el ecuador. | En φ=0 la tangente de π/4 es 1 y ln 1=0. El ecuador queda en y=0.
`);
tema('quantumcomp--gates', `
Un simulador prepara |0⟩ y aplica dos veces una puerta X ideal. ¿Qué observarías al medir en la base computacional? | La primera X intercambia |0⟩ con |1⟩ y la segunda deshace el intercambio. Se mide 0 con probabilidad uno.
Una estudiante aplica dos puertas Hadamard consecutivas a |0⟩ sin medir entre ellas. ¿Por qué el segundo resultado no sigue siendo un sorteo equiprobable? | H actúa sobre amplitudes coherentes. La segunda H hace interferir las dos ramas, dando H²|0⟩=|0⟩.
Un dispositivo aplica Z a |1⟩ y mide el bit en la base computacional. ¿Informa un cambio de 1 a 0? | Z|1⟩=−|1⟩. Solo cambia una fase global para este estado, por lo que la medida sigue dando 1.
`);
tema('quantumcomp--entangle', `
Dos laboratorios comparten el estado (|01⟩+|10⟩)/√2 y miden ambos en la base computacional. Si uno anota 1, ¿qué debe anotar el otro y podía predecir su propio bit antes de medir? | Los únicos pares son 01 y 10. Dado el 1, el otro bit es 0. Cada laboratorio por separado obtiene 0 o 1 con probabilidad 1/2.
`);
tema('quantumcomp--algorithms', `
En una demostración ideal de búsqueda con N elementos sin estructura, el número de consultas de Grover escala como √N. Si el catálogo pasa de 100 a 10 000 elementos, ¿por qué factor crece ese coste asintótico? | N se multiplica por 100 y su raíz por 10. La comparación se refiere al número de consultas del algoritmo bajo ese modelo.
Una simulación produce el candidato 7 como salida de un algoritmo cuántico probabilístico para un acertijo. Existe una regla clásica barata para verificar candidatos. ¿Qué paso harías antes de darlo por resuelto? | Comprobaría 7 con la regla del problema. Medir una salida no garantiza que sea correcta en cada ejecución de un algoritmo probabilístico.
`);
tema('quantumcomp--bb84', `
En una demostración ideal de BB84 se eligen bases al azar de modo independiente y equiprobable. De 200 señales detectadas, ¿cuántas se espera conservar tras comparar las bases? | Coinciden con probabilidad 1/2. Se esperan unas cien señales, con variación entre repeticiones.
Dos alumnos anuncian públicamente las bases usadas en una transmisión BB84 ideal. ¿Han publicado con ello los bits de todas las posiciones con bases coincidentes? | La base indica qué par de estados se usó, no cuál fue el resultado dentro del par. Los bits se mantienen separados del anuncio de bases.
`);
tema('reactions--catalysts','',`
Dos rutas tienen las mismas energías inicial y final y barreras de 85 y 55 kJ/mol. ¿Cuánto reduce la barrera la segunda ruta? | La diferencia es 30 kJ/mol. La diferencia energética entre reactivos y productos sigue siendo la misma.
Si un catalizador acelera la aproximación al equilibrio a temperatura fija, ¿debe cambiar K? | K depende del cambio de energía libre estándar de la reacción. El catalizador modifica la ruta y la velocidad, sin alterar ese cambio ni K.
`);
tema('reactions--equilibrium', `
Un indicador de laboratorio muestra que las concentraciones de A y B dejan de cambiar, aunque se intercambian etiquetas entre ambas especies. ¿Es compatible con equilibrio dinámico? | Sí. Las reacciones directa e inversa pueden continuar a igual velocidad, manteniendo constantes las concentraciones macroscópicas.
En A ⇌ B, el cociente Q=[B]/[A] vale 0,3 y K vale 2 a la temperatura de trabajo. ¿Hacia qué lado debe avanzar netamente? | Q es menor que K. Se consume A y se forma B hasta elevar Q a su valor de equilibrio.
Una clase multiplica ambas concentraciones de A ⇌ B por tres y mantiene la temperatura. Si antes estaba en equilibrio ideal, ¿cambia Q? | Numerador y denominador reciben el mismo factor. Q=[B]/[A] conserva su valor y coincide con K.
Dos recipientes idénticos alcanzan el mismo equilibrio a la misma temperatura, uno con catalizador y otro sin él. ¿Qué diferencia esperarías al observar cómo se acercan? | La mezcla catalizada puede llegar antes al estado de equilibrio. La constante y la composición final de equilibrio para las mismas cantidades iniciales no dependen del catalizador.
`);
tema('forces--inertia', `
Un disco se desliza sobre una superficie horizontal ideal sin rozamiento y pierde contacto con la mano. ¿Qué fuerza horizontal necesita para seguir a rapidez constante en línea recta? | Ninguna fuerza horizontal neta. Con fuerza neta cero conserva su velocidad en un marco inercial.
`, `
Un cuerpo de masa constante tiene v⃗=(3,−1) m/s constante en un marco inercial. Calcula su aceleración y su fuerza neta. | La derivada de una velocidad constante es cero. Tanto a⃗ como la fuerza neta ma⃗ son nulas.
Una partícula recibe (2,1) N y (−2,−1) N como únicas fuerzas. ¿Qué puedes concluir sobre su velocidad inicial? | La suma nula solo determina que la velocidad permanece constante. Su valor inicial puede ser cualquiera.
¿Equivale rapidez constante a inercia sin fuerza neta en todo movimiento? | No. En un movimiento circular de rapidez constante cambia la dirección de la velocidad y se necesita aceleración centrípeta.
`);
tema('forces--inclines','',`
Un bloque en un plano de 30° sin rozamiento tiene peso de 50 N. Halla la componente paralela dirigida cuesta abajo. | La proyección paralela es P sen30°=50×0,5=25 N.
`);
tema('momentum--bouncy', `
Dos carros de igual masa chocan frontalmente en una vía ideal de forma perfectamente elástica. Uno se mueve a 3 m/s y otro está quieto. ¿Cómo se repartirán las velocidades en el choque no trivial? | Para masas iguales en una dimensión se intercambian las velocidades. El primero se detiene y el segundo sale a 3 m/s.
Una pelota vuelve desde una pared con la mitad de su rapidez inicial y en sentido contrario. ¿Se conserva su propia energía cinética? | La energía final de la pelota es un cuarto de la inicial. El rebote por sí solo no garantiza que el choque sea elástico.
`, `
En una colisión unidimensional con e=1, compara la rapidez relativa de separación y la de aproximación. | Por definición e es el cociente de ambas. Si vale uno, sus magnitudes son iguales.
Una bola de 0,2 kg cambia de +4 a −4 m/s. Calcula el impulso sobre ella. | Δp=m(vf−vi)=0,2×(−8)=−1,6 N·s.
Dos masas iguales m tienen velocidades iniciales +u y −u. ¿Qué valen el momento total y la energía cinética total? | Los momentos se cancelan. Las energías suman 2×mu²/2=mu².
`);
tema('emwaves--maxwell', `
Una sonda detecta una onda plana electromagnética en el vacío con el campo eléctrico a lo largo de x y el magnético a lo largo de y, ambos positivos en cierto instante. ¿En qué sentido fluye la energía? | La dirección del vector de Poynting es E⃗×B⃗. La regla de la mano derecha da el sentido positivo de z.
`);
tema('emwaves--microwaves', `
Un medidor recibe una onda de 3 GHz en aire. Si la rapidez se aproxima a 3×10⁸ m/s, ¿qué longitud de onda corresponde a la señal? | λ=c/f=3×10⁸/(3×10⁹)=0,10 m, diez centímetros.
`, `
Dos ondas en el mismo medio tienen frecuencias f y 3f con igual rapidez de propagación. ¿Qué razón guardan sus longitudes de onda? | λ=v/f. La segunda longitud es un tercio de la primera.
`);
tema('emwaves--pressure', `
Un espejo ideal y una placa negra ideal reciben perpendicularmente igual intensidad luminosa en vacío. ¿Cuál experimenta mayor presión? | La placa absorbe el momento incidente. La reflexión invierte la componente normal del momento y duplica la transferencia. La presión del espejo es el doble.
Una vela reflectante recibe un haz perpendicular de potencia total P. Si se reparte sobre el doble de área manteniendo P y la reflexión ideal, ¿qué cambia en presión y fuerza total? | La intensidad y la presión se reducen a la mitad. Al multiplicar por el doble de área, la fuerza total 2P/c permanece igual.
`);
tema('statistics--sampling','',`
Para muestreo independiente y la misma proporción poblacional, ¿por qué factor cambia el error estándar al pasar de n=225 a n=900? | El error estándar es proporcional a 1/√n. Cuadruplicar n lo divide entre dos.
`);
tema('statistics--correlation', `
Un observatorio cambia de grados Celsius a Fahrenheit en su columna de temperatura y mantiene intacta la de humedad. Si ambas variables tienen variación, ¿cambia la correlación de Pearson? | La transformación F=1,8C+32 multiplica por un factor positivo y añade una constante. Las puntuaciones estandarizadas y por tanto la correlación permanecen iguales.
`);
tema('statistics--zscores', `
Una atleta logra 12 s en una prueba con media de grupo 14 s y desviación típica 1 s. Otra consigue 21 s con media 24 s y desviación 2 s. Si un tiempo menor es mejor, ¿cuál destaca más respecto a su grupo? | Sus puntuaciones z son −2 y −1,5. El primer tiempo queda más desviaciones por debajo de su media y destaca más en ese sentido.
`);
tema('fourier--mixing', `
Un sintetizador suma sen(2π·100t) y sen(2π·300t), con t en segundos. ¿Puede repetirse la señal completa cada 0,01 s aunque los dos tonos tengan periodos distintos? | Sí. En 0,01 s el primero completa un ciclo y el segundo tres. Ambos recuperan su fase y la suma se repite.
`);
tema('fourier--smoothness', `
Dos señales periódicas de un editor de audio tienen, respectivamente, un salto brusco y una transición suave. ¿Por qué cortar los armónicos altos altera especialmente el salto? | Representar cambios abruptos requiere contribuciones de frecuencias altas. Al truncarlas se suaviza el borde y pueden aparecer oscilaciones cerca de la discontinuidad.
Un estudiante duplica los términos de Fourier para aproximar una onda cuadrada. Observa que el sobreimpulso cerca del salto se vuelve más estrecho. ¿Debe también desaparecer su altura relativa máxima? | En el fenómeno de Gibbs la zona afectada se estrecha. La altura relativa del sobreimpulso junto al salto tiende a un valor no nulo.
`);
tema('perspective--vanishing','',`
En la proyección (u,v)=(fX/Z,fY/Z), estudia (X,Y,Z)=(1+2t,3+t,4+t) cuando t→∞ y f>0. | Divide numeradores y denominador por t. Se obtiene el punto de fuga (2f,f), determinado por la dirección.
`);
tema('matching--cake', `
Dos amigas se reparten una tarta mediante «una corta, la otra elige». Ana corta dos partes que para ella valen exactamente la mitad. Beatriz prefiere claramente una. ¿Por qué ambas pueden recibir al menos la mitad según su propia valoración? | Beatriz elige la parte que valora más, al menos la mitad de su total. A Ana le queda cualquiera de dos partes que ella misma valoró por igual.
`);
tema('randomwalks--leads', `
En un paseo de cuatro lanzamientos justos, caras suma 1 y cruces resta 1. La secuencia cara, cruz, cara, cruz termina en empate. ¿Cuántas veces fue positivo el marcador justo después de un lanzamiento? | Los marcadores son 1, 0, 1, 0. Fue positivo dos veces. El empate final no indica cuánto tiempo llevó ventaja.
`);
