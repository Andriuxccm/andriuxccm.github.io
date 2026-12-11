export const complementoG = {};
function ejercicios(texto) {
  return texto.trim().split('\n').filter(Boolean).map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    return {pregunta, solucion};
  });
}
function curso(id, relatos, calculos) {
  complementoG[id] = {verbales: ejercicios(relatos), formales: ejercicios(calculos)};
}

curso('mechanisms--arrows', `
Una alumna dibuja una flecha curva desde un signo positivo hasta el par libre de otra especie. Si su intención es representar una donación electrónica, ¿dónde deberían estar la cola y la punta? | La cola debe partir del par disponible y la punta dirigirse al centro que lo recibe. La flecha sigue electrones.
En una animación desaparece un enlace A–B y sus dos electrones quedan en B. ¿Qué flecha corresponde a ese reparto? | Una flecha de punta completa desde el enlace hacia B. Representa la ruptura heterolítica de ese enlace.
Un cartel usa dos medias flechas desde un enlace, una hacia cada átomo. ¿Qué diferencia hay respecto de una flecha de punta completa hacia un solo átomo? | Las medias flechas reparten un electrón a cada átomo. La punta completa llevaría el par entero a uno de ellos. `, `
Cuenta cuántos electrones representan tres flechas de punta completa que mueven tres pares distintos en un esquema. | Cada flecha representa dos electrones, por lo que se siguen seis electrones.
Un átomo dona un par libre a un centro vecino y no pierde ningún enlace. ¿Cómo cambia su carga formal si los demás electrones asignados se mantienen? | Antes se le asignaban los dos electrones del par y después solo uno del nuevo enlace. Su carga formal aumenta en una unidad.
¿Puede una secuencia válida de flechas electrónicas cambiar la carga total de un conjunto cerrado sin intercambio de especies ni electrones? | No. Redistribuye los electrones existentes. La suma de las cargas antes y después debe coincidir. `);

curso('mechanisms--nucleophiles', `
En un modelo de bolas, un átomo aporta el par que forma un enlace y otro proporciona un orbital accesible. ¿Qué papel cumple cada uno en ese paso? | El donante del par actúa como nucleófilo y el aceptor como electrófilo.
Un expositor identifica nucleófilo con «ion negativo». Una molécula de agua neutra dona un par desde el oxígeno en un dibujo. ¿Cómo se resuelve la aparente contradicción? | La clasificación depende de la donación del par en el paso considerado. Una molécula neutra también puede tener pares disponibles.
Una estudiante observa un enlace C–O polarizado hacia O. Si solo considera esa polarización, ¿en qué extremo espera menor densidad electrónica? | En el carbono. La diferencia de electronegatividad desplaza densidad hacia el oxígeno.
En un dibujo de un alqueno no aparece carga negativa formal, pero el enlace π dona densidad a un centro deficiente. ¿De dónde procede el par? | Del enlace π. No hace falta que el donante lleve carga formal negativa.
Dos tarjetas dicen «nucleofilia» y «basicidad». Un mismo par libre puede unirse a un carbono o captar un protón. ¿Qué diferencia señala la segunda tarjeta? | La basicidad se refiere a aceptar un protón y a un equilibrio ácido-base. La nucleofilia describe la tendencia a donar un par a un electrófilo en un proceso, con una dimensión cinética.
Una animación cambia el disolvente y dos donantes intercambian su orden de rapidez. ¿Demuestra eso que la etiqueta nucleófilo carezca de sentido? | No. La solvatación y la accesibilidad modifican la rapidez. Ambos pueden seguir actuando como donantes de un par.
En una maqueta, dos especies negativas se acercan a un centro con igual carga parcial positiva. Una tiene el par disponible más oculto. ¿Basta la carga para asegurar igual facilidad de contacto? | No. La geometría y el impedimento estérico también influyen en la aproximación. `, ``);

curso('mechanisms--sn2', `
Un gráfico muestra que duplicar la concentración de sustrato con nucleófilo fijo duplica la velocidad inicial. ¿Demuestra ese único dato que la reacción sea SN2? | No. También sería compatible con otros procesos de primer orden en sustrato. Para apoyar la ley bimolecular importa además la dependencia del nucleófilo.
Dos animaciones de sustitución difieren en que una muestra entrada y salida en el mismo paso y la otra guarda una especie intermedia. ¿Cuál corresponde al modelo SN2 elemental? | La que presenta un solo paso concertado. Hay un estado de transición, pero no un intermedio separado.
Un modelo estereoquímico muestra un centro tetraédrico y la entrada del donante por la cara opuesta al grupo saliente. ¿Qué cambio espacial espera la clase? | Inversión de la geometría local en el carbono sustituido. Asignar las letras R/S exige comprobar además las prioridades en el producto.
En un ejercicio se reduce a la mitad la concentración del nucleófilo y se duplica la del sustrato, sin alterar k. ¿Qué predice v=k[Nu][S]? | El factor neto es (1/2)×2=1. La velocidad inicial se conserva.
Una maqueta sitúa alrededor de un carbono varios grupos voluminosos que bloquean la cara opuesta al enlace saliente. ¿Qué parte del modelo SN2 dificulta esa disposición? | La aproximación posterior necesaria para el solapamiento y la sustitución concertada.
Un monitor registra cuatro veces la velocidad inicial del ensayo de referencia, manteniendo el sustrato y k. ¿Qué cambio de concentración de nucleófilo sería compatible con una SN2 ideal? | Tendría que cuadruplicarse, ya que el modelo es de primer orden en ese factor. `, `
Si v está en mol·L⁻¹·s⁻¹ y v=k[Nu][S], calcula las unidades de k. | Deben ser L·mol⁻¹·s⁻¹ para cancelar una potencia de concentración.
Para una SN2 ideal, encuentra el factor de velocidad al triplicar ambas concentraciones. | 3×3=9.
Con [Nu] prácticamente constante e igual a N, expresa la constante observada de pseudo primer orden. | v=kN[S], por lo que kobs=kN y sus unidades son tiempo⁻¹.
En un perfil elemental SN2, ¿cuántos máximos de energía de transición e intermediarios mínimos entre reactivos y productos representa el modelo de un paso? | Un máximo y ningún mínimo intermedio. Los mínimos de reactivos y productos son los extremos. `);

curso('mechanisms--sn1', `
Una animación muestra primero la salida del grupo saliente y solo después la llegada del nucleófilo a una especie intermedia. ¿Qué rasgo la distingue de la sustitución concertada? | Presenta ionización y captura separadas por un intermedio. En el modelo SN1 la ionización lenta controla la velocidad.
Un ensayo de libro mantiene el sustrato fijo y multiplica por dos el nucleófilo. La velocidad inicial apenas cambia. ¿Con qué paso lento es coherente? | Con un paso lento que solo implica al sustrato, como la ionización del modelo SN1. Por sí sola la observación no prueba todo el mecanismo.
En una maqueta se puede abordar un carbocatión plano desde dos caras. ¿Por qué caben productos con orientaciones distintas y por qué no basta el dibujo para prometer proporciones exactamente iguales? | La geometría admite ambas aproximaciones. El entorno y los pares iónicos pueden favorecer una cara. `, `
Para una SN1 ideal con v=k[S], ¿qué dimensiones tiene k y cómo se altera v al pasar [S] a 0,7[S]? | k tiene dimensión tiempo⁻¹. La velocidad se multiplica por 0,7.
Un modelo de dos pasos tiene dos máximos separados por un mínimo. ¿Qué diferencia conceptual hay entre ese mínimo y un estado de transición? | El mínimo intermedio representa una especie con vida finita. Cada máximo corresponde al paso entre configuraciones y no a un intermedio estable. `);

curso('mechanisms--elimination', `
En un dibujo, un sustrato pierde un hidrógeno y un grupo saliente de carbonos vecinos. ¿Qué nuevo enlace explica la conservación de valencias en una eliminación sencilla? | Se forma un enlace π entre los dos carbonos, que pasan de enlace simple a doble.
Una secuencia marca a la vez la retirada de un protón, la formación del doble enlace y la salida de un grupo. ¿Cuántas etapas elementales representa el modelo E2? | Una sola etapa concertada; las tres transformaciones de enlaces ocurren en el mismo paso.
Una molécula dibujada no presenta hidrógenos en ninguno de los carbonos vecinos al que lleva el grupo saliente. ¿Puede seguir la eliminación β habitual que exige uno de esos hidrógenos? | No, porque falta el hidrógeno β que debe retirarse.
Un equipo cambia la orientación de dos enlaces en un modelo tridimensional rígido. ¿Por qué importa la orientación antiperiplanar en el esquema E2 habitual? | Facilita el alineamiento de los orbitales del enlace C–H y del enlace que se rompe con los orbitales que formarán el doble enlace.
Dos dibujos terminan perdiendo un grupo saliente: en uno lo sustituye otro grupo y en el otro aparece un doble enlace. ¿Qué producto señala eliminación? | El que presenta el nuevo doble enlace tras la pérdida de grupos vecinos. El reemplazo directo corresponde a una sustitución. `, `
En v=k[S][B] para una E2 ideal, calcula el factor al duplicar [S] y reducir [B] a una cuarta parte. | 2×1/4=1/2.
En dos carbonos unidos originalmente por un enlace simple se forma un doble enlace. ¿Cuántos enlaces σ y π hay entre ellos después? | Un enlace σ y uno π.
Un carbono α tiene dos carbonos β no equivalentes con hidrógenos. ¿Por qué el dibujo de conectividad puede admitir más de un alqueno constitucional? | Tomar el hidrógeno de uno u otro β coloca el doble enlace en posiciones distintas si no están relacionadas por simetría. `);

curso('mechanisms--addition', `
En una maqueta de un alqueno, cada uno de los dos carbonos del doble enlace acaba unido a un átomo nuevo. ¿Qué parte del enlace C=C desaparece al formarse el producto de adición simple? | Desaparece su componente π. El enlace σ entre los carbonos se conserva.
Un etiquetado de colores distingue los extremos de un reactivo XY. Si el alqueno es asimétrico, ¿qué diferencia representan los dos dibujos que intercambian X e Y entre los extremos? | Pueden representar regioisómeros, productos con distinta conectividad de X e Y respecto al esqueleto.
Un cartel presenta eteno y un reactivo XY. ¿Da dos conectividades distintas poner X a la izquierda o a la derecha del eteno? | No. En el eteno los dos carbonos son equivalentes por simetría. Intercambiarlos solo cambia el dibujo.
Una secuencia didáctica propone un carbocatión entre dos etapas de adición. ¿Qué dato del perfil energético respaldaría la presencia de ese intermedio? | Un mínimo local entre los dos máximos de transición, correspondiente a la especie intermedia.
Una alumna dice que toda adición a un doble enlace da exactamente el mismo resultado estereoquímico. ¿Qué información adicional habría que conocer? | El mecanismo y la geometría del sustrato. Adiciones por la misma cara o por caras opuestas pueden dar estereoquímicas distintas.
Un modelo representa adición a un alqueno sin romper el esqueleto de carbonos. ¿Se reduce el número de carbonos del sustrato al consumirse el enlace π? | No. Cambia el orden del enlace. Si el reactivo añadido no contiene carbono, el número de carbonos queda igual. `, `
Al convertir un C=C en C–C por adición, ¿cómo varía el grado de insaturación de la molécula si no cambian anillos ni otros enlaces múltiples? | Disminuye en una unidad.
Para un alqueno acíclico con un solo doble enlace de fórmula C₄H₈, completa la fórmula tras adición neta de H₂. | Se añaden dos hidrógenos y queda C₄H₁₀.
Un compuesto simétrico X–Y con X=Y se añade al doble enlace de un alqueno asimétrico. ¿Tiene sentido distinguir la colocación de X frente a Y como problema de regioselectividad en este caso? | No para esas dos etiquetas: son idénticas. Aun así pueden existir cuestiones estereoquímicas.
En un modelo de adición 1:1, inicialmente hay 7 mmol de alqueno y 4 mmol del otro reactivo. ¿Cuál es la cantidad máxima de producto si solo existe esa reacción? | El reactivo de 4 mmol limita. Como la relación es 1:1, se forman a lo sumo 4 mmol.
Dos rutas de una adición ideal producen A y B con fracciones 0,75 y 0,25. ¿Qué relación molar A:B se predice? | 0,75/0,25=3, es decir, 3:1.
En una adición sin, ¿qué relación tienen las caras por las que se incorporan los dos grupos nuevos? | Se incorporan por la misma cara del sistema π, definida respecto de la geometría inicial.
Una ecuación de adición consume una molécula de un alqueno y una de XY y da un solo producto, sin subproductos. ¿Qué prueba elemental debe superar su fórmula? | Debe contener la suma de átomos de ambos reactivos y conservar la carga total de la ecuación. `);

curso('mechanisms--carbonyl', `
Una ilustración marca oxígeno δ− y carbono δ+ en un grupo C=O. ¿Qué centro reconoce un donante de electrones en la adición nucleófila elemental? | El carbono electrofílico. La polarización sitúa menor densidad electrónica en ese extremo.
En una secuencia se dibuja un nuevo enlace al carbono carbonílico pero se deja intacto el doble enlace C=O en un carbono que ya tenía cuatro enlaces contados por orden. ¿Qué flecha falta? | La que mueve el par π del C=O hacia el oxígeno. Evita asignar cinco enlaces al carbono en el producto de adición.
Una maqueta comienza con un carbonilo aproximadamente plano y termina con un centro tetraédrico. ¿Qué cambio de coordinación expresa? | Se ha creado un nuevo enlace σ al carbono y el C=O pasa a simple en el aducto tetraédrico. `, `
En C=O cuenta los enlaces σ y π. ¿Cuántos quedan entre C y O después de una adición simple al carbonilo? | Antes hay uno σ y uno π. Después queda uno σ.
En el modelo, Nu⁻ se suma a un carbonilo neutro sin intercambio de protones. ¿Cuál debe ser la carga total del aducto? | −1 por conservación de carga. En el esquema usual queda un oxígeno alcóxido.
Al protonar un alcóxido R–O⁻ con un donante H–A neutro, completa las cargas en R–OH y A. | R–OH es neutro y A⁻ lleva la carga −1 original.
Una adición a un carbonilo plano crea un carbono con cuatro sustituyentes diferentes. En un entorno aquiral, ¿qué relación pueden guardar los productos de aproximaciones por caras enantiotópicas? | Pueden ser enantiómeros. La conclusión presupone que los dos caminos son imágenes especulares y que no existe otro elemento quiral que rompa la equivalencia. `);

curso('mechanisms--synthesis', `
Una ruta ficticia de dos transformaciones conserva el 80 % del material en la primera y el 75 % del que llega a la segunda. Si se empieza con 100 unidades equivalentes, ¿cuántas se recuperan como producto final? | 100×0,80×0,75=60 unidades, suponiendo una estequiometría 1:1 en ambas.
Dos equipos dibujan rutas al mismo producto. Una tiene dos pasos del 70 % y la otra tres del 85 %, todos 1:1. ¿Cuál tiene mejor rendimiento global ideal? | La primera da 0,7²=49 % y la segunda 0,85³≈61,4 %. Tener menos pasos no garantiza mayor rendimiento.
Un mapa retrosintético escribe Objetivo ⇐ Intermedio ⇐ Origen. ¿En qué orden se comprobarían las transformaciones si se recorrieran en sentido directo? | Primero Origen→Intermedio y después Intermedio→Objetivo. Cada flecha retrosintética plantea una desconexión que debe corresponder a una transformación directa viable. `, `
En una secuencia 1:1 con rendimiento total 0,36 y primer paso de rendimiento 0,60, deduce el del segundo. | r₂=0,36/0,60=0,60.
Una ruta incorpora una transformación adicional que recupera el 90 % del material. Con los otros rendimientos fijos, ¿cómo cambia el rendimiento total anterior Y? | Pasa a 0,9Y; pierde el 10 % del rendimiento anterior en términos relativos.
Un esquema propone pasar de una molécula con tres carbonos a otra con cuatro y solo muestra cambios en enlaces C–H y O–H, sin otra fuente de carbono. ¿Supera el balance atómico? | No. El carbono adicional debe provenir de una especie incluida en el balance. Reorganizar solo esos enlaces no lo crea. `);

curso('equilibrium--dynamic', `
Una animación de A⇌B muestra 20 transformaciones hacia delante y 20 hacia atrás por segundo. ¿Qué cambio neto de B se espera en un segundo si cada evento convierte una molécula? | Cero en promedio. Se forman y se consumen 20 moléculas de B, aunque continúa el intercambio.
En un recipiente cerrado las concentraciones de A y B se mantienen en 2 y 5 unidades. Una alumna afirma que no hay equilibrio porque las cantidades no son iguales. ¿Qué condición importa realmente? | La igualdad de las velocidades directa e inversa. Las concentraciones de equilibrio pueden ser diferentes.
En una simulación se marcan algunas moléculas de A sin alterar su química. Después aparecen marcas en B mientras permanecen estables las concentraciones totales. ¿Qué aspecto del equilibrio ilustra? | Hay conversiones microscópicas continuas pese a la constancia de las cantidades macroscópicas. `, `
Para A⇌B elemental con v₊=k₊[A] y v₋=k₋[B], despeja [B]/[A] en equilibrio. | Igualar las velocidades da [B]/[A]=k₊/k₋.
Si v₊=8 y v₋=5 en las mismas unidades para A⇌B, ¿qué velocidad neta de formación tiene B en ese instante? | v₊−v₋=3 unidades por tiempo.
Una mezcla 1:1 de A⇌B conserva 12 unidades de concentración total y en equilibrio B/A=3. Calcula ambas concentraciones. | Escribe B=3A y A+B=12. Sale A=3 y B=9.
Se multiplican k₊ y k₋ por el mismo factor positivo. En este modelo, ¿qué sucede con k₊/k₋? | Se conserva. Pueden cambiar las velocidades de aproximación al equilibrio sin cambiar esa razón. `);

curso('equilibrium--k', `
Un simulador muestra A+B⇌C en equilibrio con actividades aA=0,5, aB=0,25 y aC=0,10. ¿Qué K debe mostrar? | K=0,10/(0,5×0,25)=0,8.
Dos carteles describen la misma reacción en sentidos opuestos y uno da K=25. ¿Qué valor corresponde al otro a igual temperatura? | El recíproco: 1/25=0,04.
Una alumna dobla todos los coeficientes de una reacción y mantiene K=3 en su hoja. ¿Qué valor debería escribir al duplicar la ecuación tal como está formulada? | K nueva=K²=9. Las actividades aparecen elevadas al doble de sus exponentes.
En una disolución en equilibrio con un sólido puro se añade un poco más del mismo sólido sin cambiar el resto. ¿Por qué no se añade su masa como factor en K? | La actividad de una fase sólida pura se toma igual a uno con el estado estándar correspondiente. Importa que esa fase permanezca presente.
Una reacción de un libro tiene K mucho mayor que uno. Una lectora concluye que llegará rápidamente al equilibrio. ¿Qué no permite inferir K? | No permite inferir la rapidez. K compara actividades en equilibrio, mientras la cinética depende de las barreras y vías de reacción. `, ``);

curso('equilibrium--q', `
En un panel de A⇌B se leen actividades aA=0,4 y aB=0,8. Si K=5, ¿qué dirección inicial neta se espera? | Q=0,8/0,4=2<K. La mezcla tiende a formar B hasta aproximarse al equilibrio. `, `
Para 2A⇌B, calcula Q con actividades aA=0,2 y aB=0,12. | Q=aB/aA²=0,12/0,04=3.
Una mezcla tiene Q=K>0. Sin cambiar actividades, se reescribe la ecuación en sentido inverso. ¿Sigue cumpliéndose la igualdad? | Sí. Q′=1/Q y K′=1/K, de modo que siguen coincidiendo. `);

curso('equilibrium--lechatelier', `
Una pantalla muestra A(g)⇌2B(g) en equilibrio. Se reduce el volumen a temperatura constante. ¿Qué lado favorece inicialmente el cambio en el modelo ideal? | El lado de menos moles de gas, A. Las presiones aumentan y Q=pB²/pA aumenta respecto de K.
En un modelo se retira parte del producto de una mezcla en equilibrio sin cambiar temperatura ni volumen. ¿Qué respuesta neta puede restaurar el equilibrio? | Una evolución hacia productos repone parte de lo retirado; no implica recuperar exactamente todas las concentraciones anteriores.
Un museo compara la adición de un catalizador con un cambio de temperatura en un equilibrio. ¿Cuál modifica el valor termodinámico de K? | El cambio de temperatura puede modificar K. Un catalizador modifica la vía cinética sin alterar el equilibrio termodinámico.
Un equilibrio gaseoso ideal A⇌B tiene igual número de moles gaseosos a ambos lados. ¿Por qué una compresión uniforme a temperatura fija no desplaza en este modelo el cociente de reacción? | Las presiones parciales de A y B se multiplican por el mismo factor y Q=pB/pA no cambia.
En un recipiente rígido se añade gas inerte a temperatura fija sin variar las cantidades de reactivos y productos gaseosos ideales. ¿Cambia Q basado en sus presiones parciales? | No. Para cada especie pi=niRT/V permanece igual, aunque suba la presión total. `, `
Para una reacción directa exotérmica, ¿en qué sentido cambia K al aumentar la temperatura según van ’t Hoff? | La derivada d ln K/dT=ΔH°/(RT²) es negativa si ΔH°<0. K disminuye en ese intervalo.
Para A(g)+B(g)⇌C(g), todas las presiones parciales se multiplican por f>1 al comprimir a temperatura fija. Determina Qnuevo/Qanterior. | El numerador se multiplica por f y el denominador por f². La razón de cocientes es 1/f. `);

curso('equilibrium--haber', `
En una maqueta de N₂+3H₂⇌2NH₃ se consumen 2 unidades molares de nitrógeno. ¿Qué cantidades de hidrógeno y amoníaco corresponden al balance? | Se consumen 6 unidades molares de H₂ y se forman 4 de NH₃.
Una clase observa que la síntesis de amoníaco es exotérmica. Al aumentar la temperatura, ¿por qué la mezcla podría alcanzar antes un equilibrio menos favorable al producto? | Las velocidades pueden aumentar mientras K de la reacción exotérmica disminuye. Velocidad de aproximación y composición final son aspectos diferentes.
Un cartel afirma que un catalizador cambia el número de moles de amoníaco en el equilibrio final aun manteniendo iguales las condiciones iniciales, la temperatura y el volumen. ¿Es correcto? | No en el modelo termodinámico. El catalizador acelera la aproximación al mismo equilibrio.
Un diagrama de la reacción N₂+3H₂⇌2NH₃ parte de 1 mol de N₂ y 2 mol de H₂. Si se pregunta solo por el máximo estequiométrico, ¿qué reactivo limita y cuánto NH₃ correspondería? | Limita H₂. Dos moles de H₂ pueden formar 4/3 mol de NH₃. La conversión de equilibrio puede ser menor.
Dos fichas comparan el equilibrio escrito para formar 2 moles de NH₃ y para formar 1 mol. ¿Por qué no se puede copiar el mismo valor numérico de K? | La segunda ecuación divide los coeficientes por dos. Su constante es la raíz cuadrada de la constante de la primera a la misma temperatura. `, `
Escribe Q de N₂+3H₂⇌2NH₃ utilizando actividades adimensionales. | Q=aNH₃²/(aN₂·aH₂³).
Al aumentar el avance de esa reacción en ξ moles, calcula el cambio total de moles de gas en el modelo de tres especies. | Se consumen 4ξ y se forman 2ξ. El cambio total es −2ξ.
Para Q=aNH₃²/(aN₂·aH₂³), si solo se duplica la actividad de NH₃, ¿qué ocurre con Q instantáneamente? | El cuadrado del numerador se multiplica por 4. Q también se cuadruplica. `);

curso('equilibrium--solubility', `
Una sal ideal AB(s)⇌A⁺+B⁻ se disuelve en agua pura con solubilidad molar s. ¿Qué relación usa una estudiante para pasar de s a Ksp en la aproximación de concentración? | Las concentraciones de ambos iones son s. Por tanto Ksp≈s² si se emplean concentraciones normalizadas con la unidad estándar.
En una animación se añade B⁻ a una disolución saturada de AB en contacto con sólido. ¿Por qué disminuye la cantidad de AB que puede disolverse adicionalmente? | El ion común eleva el producto de actividades a composición inicialmente fija y favorece la fase sólida hasta restablecer el equilibrio.
Una muestra saturada contiene sólido visible. Otro recipiente tiene la misma solución tras retirar cuidadosamente el sólido, sin evaporación. ¿Cambia instantáneamente la concentración por retirar la fase sólida? | No. Retirar el sólido en esas condiciones no retira selectivamente los iones disueltos ni modifica al instante la composición líquida.
Una sal AB₂ libera un ion A y dos iones B por unidad. Si su solubilidad en agua pura es 0,003 mol/L y no hay otras fuentes de iones, ¿qué concentración de B se espera? | 2×0,003=0,006 mol/L según la estequiometría. `, ``);

curso('equilibrium--precipitation', `
En un modelo de precipitación 1:1, el producto iónico es 8×10⁻⁷ y Ksp=2×10⁻⁷. ¿Qué tendencia termodinámica existe? | Qsp>Ksp indica sobresaturación. La precipitación puede reducir el producto iónico, aunque su inicio pueda tener una barrera cinética.
Se mezclan volúmenes iguales de dos disoluciones, una con A y otra con B. Un alumno calcula Qsp usando las concentraciones antes de mezclar. ¿Qué corrección falta bajo volúmenes aditivos? | Cada concentración inicial se divide por dos al mezclar. Para una sal 1:1 el producto inmediato es un cuarto del que obtendría al multiplicar las concentraciones originales.
Una suspensión deja de producir más precipitado visible. ¿Demuestra eso que no queden iones disueltos? | No. En el equilibrio suele quedar una concentración finita de iones compatible con Ksp. La visibilidad tampoco detecta cantidades pequeñas. `, `
Para AB 1:1 en aproximación ideal, Ksp=6×10⁻⁹ y [A]=3×10⁻³ en las unidades estándar. ¿Qué [B] alcanza justo la saturación? | [B]=Ksp/[A]=2×10⁻⁶ en las unidades de concentración adoptadas. `);

curso('electrostatics--charge', `
Dos esferas conductoras idénticas y aisladas tienen cargas +8 y −2 nC. Se tocan y vuelven a separarse simétricamente, lejos de otros objetos. ¿Qué carga final tiene cada una? | La carga total es +6 nC. Por simetría se reparte por igual y deja +3 nC en cada esfera. `, `
Un cuerpo pierde tres electrones desde un estado neutro. Escribe su carga en unidades e>0. | Cada electrón perdido elimina −e del cuerpo. La carga final es +3e.
Dos cargas puntuales q y −q tienen carga neta cero. ¿Implica eso que el campo sea cero en todos los puntos? | No. Sus campos se suman vectorialmente y dependen de la posición, aunque la carga total sea nula.
Según F=k|q₁q₂|/r², calcula el factor al duplicar una sola carga y triplicar la distancia. | La magnitud cambia por 2/9.
Usa e≈1,6×10⁻¹⁹ C. ¿Cuántas cargas elementales en magnitud corresponden a 4,8×10⁻¹⁹ C? | El cociente es 4,8/1,6=3. `);

curso('electrostatics--fields', `
Una animación representa un campo eléctrico hacia el este. ¿Hacia dónde acelera inicialmente una pequeña carga negativa libre que empieza en reposo si solo actúa la fuerza eléctrica? | Hacia el oeste, ya que F=qE cambia de sentido si q es negativa.
En un punto, una carga de prueba positiva de 2 nC experimenta 6 µN al norte. ¿Qué campo se infiere? | E=F/q=6×10⁻⁶/(2×10⁻⁹)=3000 N/C al norte.
Un alumno hace cruzarse dos líneas de campo en una zona donde el campo es distinto de cero. ¿Por qué es incompatible con el dibujo habitual? | En el cruce se asignarían dos direcciones diferentes al mismo vector local. La tangente a una línea debe seguir la dirección única del campo.
Un mapa de campo uniforme se dibuja con líneas paralelas igualmente espaciadas. Si se usa otra escala y se dibuja el doble de líneas en toda la figura, ¿se duplica necesariamente el campo físico? | No. La densidad visual solo comunica intensidad respecto de una convención común. Cambiar el dibujo completo no modifica el fenómeno. `, ``);

curso('electrostatics--superposition', `
Dos fuentes producen en un sensor campos de 4 N/C al este y 3 N/C al norte. ¿Qué magnitud tiene el campo resultante? | Las componentes son perpendiculares, por lo que la magnitud es √(4²+3²)=5 N/C.
Un sensor queda a igual distancia entre dos cargas positivas iguales. ¿Qué indicación ideal da exactamente en el punto medio? | Cero: los campos tienen igual magnitud y sentidos opuestos en ese punto.
Otro sensor queda entre dos cargas opuestas de igual magnitud. ¿Se cancelan sus campos en el punto medio? | No. Los dos apuntan desde la positiva hacia la negativa y sus magnitudes se suman.
Se apaga una fuente en una simulación. El campo medido antes era (6,2) y el de las fuentes restantes (1,5), en N/C. ¿Qué campo aportaba la fuente apagada? | Resta vectorialmente: (6,2)−(1,5)=(5,−3) N/C. `, `
Suma E₁=(2,−1), E₂=(−3,4) y E₃=(1,−2) en las mismas unidades. | Las componentes dan (0,1).
En un eje, un campo vale +8 y otro −5. ¿Cuál es la diferencia entre sumar magnitudes y hallar la magnitud de la suma? | Las magnitudes suman 13. El campo neto es +3 y su magnitud es 3.
Dos cargas positivas q y 4q se separan por 3d. ¿A qué distancia de q, entre ellas, se anula el campo? | Si esa distancia es x, q/x²=4q/(3d−x)². Dentro del segmento 3d−x=2x, de donde x=d.
Si se invierte el signo de todas las cargas fuente y se conservan sus posiciones, ¿cómo cambian el campo neto y su magnitud? | Cada contribución cambia de signo. El campo vectorial neto se invierte y su magnitud permanece igual. `);

curso('electrostatics--millikan', `
En un esquema una gota inmóvil soporta peso hacia abajo y fuerza eléctrica hacia arriba, con campo uniforme dirigido hacia abajo. ¿Qué signo debe tener la carga de la gota? | Negativo. Para que qE apunte al lado opuesto al campo, q debe ser negativa.
Una tabla ideal de medidas informa cargas de magnitud 3,2; 4,8 y 8,0 en unidades de 10⁻¹⁹ C. Comprueba si son compatibles con e=1,6×10⁻¹⁹ C. | Al dividir por 1,6 se obtienen 2, 3 y 5. Son múltiplos enteros de esa unidad.
Una animación aumenta el campo ascendente sobre una gota positiva que estaba en equilibrio y conserva su masa y carga. ¿Qué dirección adquiere la fuerza neta inicial? | Hacia arriba, porque la fuerza eléctrica supera el peso previo en el modelo sin otras fuerzas.
En un modelo sin empuje del aire, una gota con peso 6,4×10⁻¹⁵ N está suspendida en un campo de 10⁴ N/C. ¿Qué magnitud de carga infiere el balance? | |q|=mg/E=6,4×10⁻¹⁹ C, unas cuatro cargas elementales en magnitud. `, ``);

curso('electrostatics--points', `
Un museo presenta dos esferas conductoras aisladas y lejanas, cargadas al mismo potencial respecto del infinito, con radios distintos. ¿Cuál tiene mayor campo justo fuera de la superficie? | La pequeña, ya que E=|V|/R para una esfera aislada.
En una superficie conductora en equilibrio, una lectora dibuja el campo con componente tangencial. ¿Qué pasaría con las cargas libres si esa componente existiera? | Se moverían a lo largo de la superficie. En equilibrio electrostático ideal la componente tangencial debe ser nula.
Una bolita conductora de radio R mantiene la misma carga y se sustituye en un modelo por otra de radio 2R con esa carga. ¿Cómo cambia la magnitud del campo superficial? | E=k|Q|/R², de modo que queda en un cuarto.
En dos partes de un mismo conductor se mide el mismo potencial. ¿Es necesario que el campo inmediatamente exterior tenga la misma magnitud en ambas? | No. El potencial es constante sobre la superficie, pero su variación en la dirección normal puede diferir según la geometría y la distribución de carga. `, `
Una esfera aislada tiene |V|=120 V y R=0,04 m. Calcula E=|V|/R en su superficie. | E=120/0,04=3000 V/m.
A igual potencial, dos esferas aisladas tienen radios R y 3R. Calcula Q₂/Q₁ usando V=kQ/R para V distinto de cero. | Q es proporcional a R, de modo que Q₂/Q₁=3.
Si dos puntos de una superficie conductora tienen el mismo potencial, ¿qué trabajo realiza el campo electrostático al mover una carga q de uno a otro? | W=q(Vinicio−Vfin)=0. No depende del camino.
¿Qué unidad tiene el cociente V/R cuando V es potencial y R longitud? ¿Con qué unidad de fuerza por carga coincide? | Voltio por metro. Como 1 V=1 J/C, V/m=J/(C·m)=N/C. `);

curso('complex--imaginary', `
Una calculadora simbólica devuelve i como solución de z²=−1. ¿Falta alguna solución compleja? | También −i, pues (−i)²=−1. Un polinomio cuadrático no puede tener más de dos raíces distintas.
Un registro de señal suma 3+2i y −1+5i. ¿Qué par de componentes guarda después de la suma? | Las partes reales suman 2 y las imaginarias 7. El registro queda 2+7i.
Un estudiante simplifica (2+i)(2−i) y obtiene un resultado real. ¿Por qué se cancelan los términos imaginarios? | Son conjugados. El producto es 4−i²=5 y los términos lineales +2i y −2i se anulan.
Una pantalla multiplica repetidamente una señal por i. Si empieza en 1, ¿qué muestra tras siete multiplicaciones? | Las potencias repiten un ciclo de cuatro. i⁷=i³=−i.
Un programa compara 1/(1+i) con (1−i)/2. ¿Son dos resultados diferentes? | No. Al multiplicar numerador y denominador de la primera expresión por 1−i se obtiene la segunda.
Una ficha imprime «parte imaginaria de 4−3i: −3i». ¿Cómo debe escribirse la componente numérica? | La parte imaginaria es el número real −3. El término imaginario completo es −3i. `, ``);

curso('complex--complex-plane', `
Un mapa complejo muestra el punto −4+3i. ¿A qué distancia queda del origen y en qué cuadrante está? | El módulo es √(16+9)=5. Parte real negativa e imaginaria positiva: segundo cuadrante.
Una cámara refleja la posición 2−5i respecto del eje real. ¿Qué número corresponde a la imagen? | El conjugado 2+5i, porque permanece la coordenada horizontal y se invierte la vertical.
Un robot va de z₁=1+2i a z₂=4−2i. Escribe su desplazamiento y la distancia recorrida si sigue una recta. | z₂−z₁=3−4i. Su módulo es 5 unidades. `, ``);

curso('complex--euler', `
Un oscilador se representa por 2e^(iπ/3). ¿Qué coordenadas muestra su punto en el plano complejo? | 2(cos π/3+i sen π/3)=1+i√3.
Una animación recorre e^(it) a medida que t crece de 0 a 2π. ¿Qué longitud tiene el recorrido y cuánto vale el desplazamiento final? | Es una vuelta a la circunferencia de radio uno: longitud 2π. Vuelve al inicio y el desplazamiento es cero.
Dos señales fasoriales tienen la misma amplitud y fases 0 y π. ¿Qué ocurre si se suman como números complejos? | Son opuestas porque e^(iπ)=−1. Con amplitud igual se cancelan.
Una interfaz muestra fases de −π/4 y 7π/4 para una misma amplitud positiva. ¿Representan el mismo fasor? | Sí. Los ángulos difieren en 2π y la exponencial compleja tiene ese período. `, ``);

curso('complex--roots-unity', `
Un diseñador sitúa cuatro luces en las raíces cuartas de la unidad. ¿Qué luz corresponde a la que está justo enfrente de i? | −i. Las cuatro son 1,i,−1,−i en la circunferencia unitaria.
Un reloj de seis posiciones usa una raíz sexta primitiva ω para avanzar una marca. Si se comienza en 1, ¿en qué número complejo se llega tras tres pasos? | Para ω=e^(2πi/6), tras tres pasos se llega a ω³=e^(iπ)=−1.
Una animación usa el multiplicador −1 como supuesta raíz primitiva de orden 6. ¿Cuántas posiciones visita realmente desde 1? | Dos: 1 y −1. Aunque (−1)⁶=1, su orden mínimo es 2.
Una rueda dibuja las tres raíces cúbicas de la unidad como vectores. ¿Dónde termina la suma de las tres flechas colocadas extremo con origen? | En el punto de partida. Están separadas por 120° y 1+ω+ω²=0.
Se giran simultáneamente las cinco raíces quintas multiplicándolas por una raíz quinta primitiva. ¿Qué cambia en el conjunto de marcas sin etiquetas? | El giro de 72° permuta las cinco raíces. El conjunto ocupa las mismas posiciones.
Un programa afirma que z=2e^(2πi/7) es raíz séptima de la unidad por tener el argumento adecuado. ¿Qué comprobación rápida lo descarta? | Su módulo es 2. El módulo de z⁷ es 2⁷, distinto de 1. `, ``);

curso('complex--winding', `
En una animación, z recorre una vez el círculo unidad en sentido antihorario y la pantalla muestra w=z³. ¿Cuántas vueltas da w alrededor del origen? | El argumento de z se incrementa en 2π y el de w en 6π. Da tres vueltas antihorarias.
Un tablero registra el contorno w=2+e^(it), con 0≤t≤2π. Un compañero dice que cualquier círculo recorrido una vez tiene índice uno respecto del origen. ¿Qué indica este ejemplo? | El círculo tiene centro 2 y radio 1, así que no rodea el origen. Su índice respecto del origen es cero. `, ``);

curso('complex--maps', `
Un mapa aplica w=z² al punto z=1+i. ¿Qué punto aparece y cómo cambian su módulo y argumento? | (1+i)²=2i. El módulo √2 pasa a 2 y el argumento π/4 pasa a π/2.
Una pantalla aplica w=1/z a una marca de módulo 4 y argumento π/6. ¿Qué nuevo módulo y argumento muestra? | El módulo pasa a 1/4 y el argumento a −π/6, módulo 2π.
Un trazador dibuja z y −z con colores distintos y aplica z↦z². ¿Por qué pueden confundirse después las dos marcas? | (−z)²=z². Para cualquier z distinto de cero, dos entradas distintas tienen la misma imagen. `, ``);

curso('contfrac--squares', `
Un mosaico rectangular de 17 por 5 unidades se cubre retirando en cada paso todos los cuadrados máximos del lado menor. ¿Cuántos cuadrados de lado 5 caben al comienzo y qué rectángulo queda? | Caben tres, que usan 15 unidades de longitud. Queda un rectángulo de 2 por 5.
En un panel se muestran divisiones 19=2×7+5, 7=1×5+2, 5=2×2+1 y 2=2×1. ¿Qué fracción continua simple obtiene la visitante para 19/7? | Los cocientes sucesivos son 2,1,2,2. Por tanto 19/7=[2;1,2,2].
Una calculadora muestra [1;2,3]. ¿Qué fracción representa al remontar los pasos desde el final? | 2+1/3=7/3 y 1+1/(7/3)=10/7.
Un cuaderno inicia la expansión de 26/9. Después de quitar la parte entera, ¿qué número debe invertir para continuar? | Queda 26/9−2=8/9. Su inverso es 9/8.
Una artesana termina el algoritmo de cuadrados de un rectángulo de lados enteros cuando el resto es cero. ¿Qué representa el último lado de cuadrado encontrado? | El máximo común divisor de las longitudes originales, por la invariancia del mcd en cada división euclídea.
Una estudiante observa que escalar un rectángulo de 7×5 a 14×10 no modifica la lista de números de cuadrados por etapa. ¿Por qué? | Las proporciones y los cocientes enteros se conservan al multiplicar todos los lados y restos por dos. `, ``);

curso('contfrac--best', `
Una regla de taller aproxima una longitud de 1,4142 unidades por 7/5 o 17/12. ¿Cuál de las dos deja menor error absoluto? | 7/5=1,4, con error 0,0142. 17/12≈1,41667, con error aproximado 0,00247. Es mejor la segunda entre esas opciones.
Una diseñadora trunca [3;7,16] a [3;7]. ¿Qué valor usa y cuál es su denominador? | 3+1/7=22/7, de denominador 7.
Un contador debe representar 2,718 con un denominador igual a 7. ¿Qué numerador entero minimiza el error bajo esa restricción? | 2,718×7=19,026. El entero más próximo es 19, así que se usa 19/7.
Un afinador compara dos aproximaciones 5/3 y 8/5. ¿Qué distancia exacta separa a las dos fracciones? | |5/3−8/5|=|25−24|/15=1/15.
Un plano exige que el denominador no supere 10. Dos convergentes candidatos tienen denominadores 7 y 22. ¿Qué candidato queda descartado aunque sea más preciso? | El de denominador 22 excede la capacidad del plano. El límite de complejidad es parte del problema de aproximación.
Una tabla aplica la recurrencia de convergentes pₙ=aₙpₙ₋₁+pₙ₋₂ y lo mismo para q. Los dos convergentes previos son 3/2 y 7/5 en ese orden y aₙ=2. ¿Qué fracción sigue? | (2×7+3)/(2×5+2)=17/12.
En un expositor figuran los convergentes 3/1 y 22/7. ¿Qué indica que sus productos cruzados difieran en uno? | 22×1−3×7=1. Las fracciones están separadas por 1/(1×7)=1/7 y cada una está reducida.
Una pauta de 99 pasos usa una razón aproximada 10/7 en vez de 1,43 unidades por paso. ¿Qué error acumulado absoluto predice si todos los pasos son iguales? | La diferencia por paso es 1,43−10/7=1/700. En 99 pasos se acumula 99/700≈0,1414 unidades. `, ``);

curso('contfrac--machines', `
Una rueda motriz de 12 dientes mueve una de 30. Si la primera da cinco vueltas, ¿cuántas da la segunda en magnitud? | Cinco vueltas arrastran 60 dientes. La rueda de 30 da 60/30=2 vueltas en sentido opuesto si engranan externamente.
Un museo necesita una salida con 7 vueltas por cada 5 de entrada. ¿Dan esa relación en magnitud una rueda motriz de 28 dientes y una conducida de 20? | Sí. La velocidad de salida sobre la de entrada es 28/20=7/5.
Dos etapas independientes de un tren compuesto multiplican las velocidades por 3/2 y 4/5. ¿Cuántas vueltas de salida corresponden a diez de entrada? | La razón total es (3/2)(4/5)=6/5. Diez vueltas producen 12.
Un constructor inserta una rueda intermedia entre dos engranajes externos para cambiar el sentido final. ¿Por qué no modifica la magnitud de la razón ideal si solo actúa como rueda loca? | Si sus dientes son Z, la razón total multiplica Zentrada/Z por Z/Zsalida. Z se cancela y hay dos inversiones de sentido.
Un planetario quiere razón de velocidad 1,4. Tiene ruedas motrices de 20 o 21 dientes y una conducida de 15. ¿Qué pareja produce la razón exacta? | 21/15=1,4. Con 20/15 se obtendría 4/3.
Una rueda de calendario produce 355 vueltas de salida por cada 113 de entrada. La razón deseada es π. ¿Cómo calcularías la deriva acumulada tras N vueltas de entrada? | La salida real es N·355/113 y la ideal Nπ. La diferencia firmada es N(355/113−π) vueltas. `, ``);

curso('lasers--stimulated', `
En un diagrama, un átomo excitado emite al llegar radiación resonante y termina en un nivel de menor energía. ¿Qué suministra la energía del fotón adicional? | La diferencia de energía entre los estados del átomo. La radiación incidente estimula la transición.
Un modelo ideal de emisión estimulada empieza con un fotón en un modo y un átomo excitado. Si ocurre un único evento y no hay pérdidas, ¿cuántos fotones quedan en ese modo? | Dos. El original permanece y se añade el emitido en el mismo modo.
En una exposición se comparan dos medios con igual número total de átomos en dos niveles de igual degeneración. ¿Qué desigualdad de poblaciones caracteriza una inversión? | Debe haber más átomos en el nivel superior que en el inferior para esa transición.
Una animación apaga el aporte de energía que mantenía la inversión y continúa emitiendo durante un breve intervalo. ¿Por qué el medio puede perder después su capacidad de amplificar? | Las transiciones consumen la población excitada. Sin reposición, puede dejar de superar a la población inferior.
Dos fuentes tienen el mismo color aparente. Una muestra alta coherencia y otra emisión desordenada. ¿Basta el color para atribuir ambas a emisión estimulada? | No. El color informa de la banda espectral percibida; no determina por sí solo la coherencia ni el mecanismo de emisión. `, `
Los niveles de una transición están a 3,5 y 1,0 eV. Calcula la energía y λ con hc=1240 eV·nm. | ΔE=2,5 eV y λ=1240/2,5=496 nm.
En un modelo de dos niveles de igual degeneración hay 60 estados ocupados arriba y 40 abajo. Si ocurren diez transiciones estimuladas descendentes sin bombeo ni otros procesos, ¿qué ocurre con la inversión? | Quedan 50 arriba y 50 abajo. La diferencia de poblaciones pasa de 20 a cero.
Si n fotones estimulan m transiciones descendentes en el mismo modo sin absorción ni pérdidas, ¿qué número final de fotones hay? | n+m. Cada transición aporta un fotón adicional.
Una vuelta por una cavidad multiplica la intensidad por G debido al medio y luego por una fracción L debida a pérdidas. ¿Qué desigualdad da crecimiento neto en ese modelo? | Después de una vuelta queda GL veces la intensidad previa. Crece si GL>1 y se conserva si GL=1. `);

curso('lasers--applications', `
Un panel de telemetría registra que un pulso tarda 2,4 s en ir a un reflector y volver. Tomando c=300 000 km/s, ¿qué distancia de ida se infiere? | ct/2=300 000×2,4/2=360 000 km, despreciando correcciones de propagación.
Un escáner de museo recibe dos ecos separados por 10 ns de tiempo de ida y vuelta. Con c=3×10⁸ m/s, ¿qué diferencia de distancias representa? | cΔt/2=(3×10⁸)(10⁻⁸)/2=1,5 m.
Un espectrómetro utiliza luz de banda estrecha para comparar dos líneas próximas. ¿Por qué resulta relevante la anchura espectral de la fuente y no solo su brillo? | Una fuente con bandas demasiado anchas puede mezclar las respuestas de las dos líneas. Más brillo no sustituye la resolución espectral. `, ``);

curso('lasers--interferometry', ``, `
En un interferómetro de ida y vuelta, un espejo se desplaza 150 nm y la luz tiene λ=600 nm. ¿Qué fracción de franja corresponde al cambio? | La diferencia de camino cambia 300 nm, media longitud de onda. Se desplaza media franja.
Un cambio de diferencia de camino de 1,8 µm produce tres franjas completas. Determina λ. | λ=1,8/3=0,6 µm.
Con igual diferencia de camino Δ, se pasa de longitud de onda λ a λ/2. ¿Cómo cambia la diferencia de fase 2πΔ/λ? | Se duplica antes de reducirla módulo 2π. `);

curso('lasers--focusing', `
En una demostración virtual, dos lentes trabajan a igual longitud de onda y tienen aperturas numéricas 0,25 y 0,50. Si el radio de enfoque ideal es proporcional a 1/NA, ¿cómo se comparan los radios? | La apertura 0,50 da la mitad del radio del enfoque de 0,25.
Una cámara microscópica cambia de iluminación de 600 a 450 nm conservando la apertura numérica. ¿Qué proporción de tamaño de mancha predice el límite de difracción? | El tamaño es proporcional a λ. El cociente nuevo/inicial es 450/600=0,75.
Un estudiante afirma que una lente ideal puede concentrar luz en un punto de radio exactamente cero. ¿Qué propiedad ondulatoria falta en su dibujo de rayos? | La difracción por una apertura finita produce una mancha de tamaño no nulo para una longitud de onda no nula. `, `
Si el radio ideal de una mancha se reduce a dos tercios, calcula el factor por el que cambia su área aproximada πr². | El área se multiplica por (2/3)²=4/9. `);

curso('origami--doubling', `
Una hoja ideal de 0,08 mm duplica su espesor en cada pliegue. ¿Cuál es el primer número de pliegues que llevaría el espesor por encima de 1 cm en el modelo? | Tras seis pliegues mide 0,08×64=5,12 mm y tras siete 10,24 mm. El primero que supera 10 mm es el séptimo. `, ``);

curso('origami--flat', `
Una artista dibuja seis semirrectas de pliegue en un único vértice interior plano. Si cuatro son montañas, ¿cuántas deben ser valles y qué condición de Maekawa cumplen? | Las otras dos son valles y M−V=4−2=2, una de las posibilidades admitidas. La cuenta sola no comprueba los ángulos.
En una maqueta, los cuatro sectores alrededor de un vértice miden en orden 70°, 80°, 110° y 100°. ¿Supera la prueba angular de Kawasaki? | Sí: 70°+110°=180° y 80°+100°=180°. Esto comprueba la condición angular local. `, ``);

curso('origami--triangle-fold', `
Una niña hace coincidir dos esquinas A y B de una hoja. ¿Cómo puede comprobar con una regla que un punto P de la marca del pliegue pertenece a la mediatriz de AB? | Mide PA y PB. La reflexión del pliegue intercambia A y B y fija P, así que las distancias son iguales.
Un taller produce un triángulo equilátero de lado 4 cm mediante pliegues. ¿Qué altura debe medir para verificar su geometría? | La altura divide la base en dos partes de 2 cm. Por Pitágoras vale √(4²−2²)=2√3 cm.
Una marca forma un ángulo de 30° con el pliegue. La artesana observa la imagen especular de esa semirrecta con el mismo origen en el pliegue. ¿Cuál es el menor ángulo entre original e imagen? | La línea del pliegue biseca el ángulo y cada parte mide 30°. El ángulo menor es 60°.
Un pliegue transforma un triángulo de cartulina en su imagen. Una estudiante predice que el área cambia porque el triángulo ha quedado invertido. ¿Qué conserva la reflexión? | Conserva longitudes, ángulos y área geométrica. Puede invertir la orientación, que es distinta de la magnitud del área. `, ``);

curso('origami--haga', `
En una plantilla de Haga, la posición de llegada t se mide como fracción de lado y el cruce está a altura h=t/(2−t). ¿Dónde debe posar la esquina una alumna para obtener h=1/5? | 5t=2−t da t=1/3 del lado. Al sustituir, (1/3)/(5/3)=1/5. `, ``);

curso('origami--engineering', `
Un diseñador modela un panel Miura con caras rígidas y pliegues articulados. Si observa que una cara se arquea al abrir la maqueta, ¿qué supuesto ha fallado? | La cara ya no se comporta como un panel rígido. El modelo ideal concentra la deformación en los pliegues.
Un dispositivo plegable tiene un grado de libertad ideal. ¿Implica eso que todos los ángulos de las bisagras tengan que ser iguales durante el despliegue? | No. Un solo parámetro puede fijarlos mediante relaciones distintas. Los ángulos pueden cambiar de forma coordinada sin ser idénticos. `, `
Un panel rígido rectangular de lados 3 y 4 cm cambia de orientación al plegarse. ¿Qué longitud conserva la diagonal? | √(3²+4²)=5 cm. La orientación no cambia las distancias internas de una cara rígida.
Una cara de área A se inclina un ángulo θ respecto del plano de proyección. Para 0≤θ≤90°, ¿qué área proyectada tiene y qué pasa a 60°? | La proyección ortogonal vale A cos θ. A 60° queda A/2 y el área real sigue siendo A.
Un despliegue ideal tiene ángulos α y β ligados por β=2α en un cierto intervalo. ¿Cuántos parámetros independientes representan esos dos ángulos en ese intervalo? | Uno. Elegir α fija β; no se pueden elegir ambos independientemente. `);

curso('origami--parabola-fold', `
En una hoja se marca un foco F y una recta d. Una persona pliega F sobre un punto Q de d. ¿Por qué todo punto P de la marca queda igual de lejos de F y de Q? | La marca es la mediatriz de FQ. La reflexión del pliegue intercambia F con Q y conserva las distancias desde sus puntos fijos.
Una plantilla usa foco (0,2) y directriz y=−2. ¿Dónde está el vértice de la parábola que se forma como envolvente de las marcas? | En (0,0), punto medio entre el foco y su proyección sobre la directriz. Sus dos distancias son 2.
Una artista traza varias marcas tangentes obtenidas al llevar un foco a sucesivos puntos de la directriz. ¿Es cada marca un arco de la parábola? | No. Cada marca es una recta tangente. La parábola es la curva envolvente del conjunto de marcas. `, ``);

curso('resonance--natural', ``, `
Para un oscilador sin rozamiento con k=36 N/m y m=4 kg, calcula la frecuencia angular natural. | ω₀=√(k/m)=√9=3 rad/s.
Si se cuadruplica la rigidez y se duplica la masa, halla el factor de cambio del período natural. | T∝√(m/k). El factor es √(2/4)=1/√2.
Una oscilación natural completa 12 ciclos en 8 s. Expresa frecuencia y período. | f=12/8=1,5 Hz y T=1/f=2/3 s. `);

curso('resonance--driven', `
En una demostración virtual, un columpio recibe pequeños empujes periódicos en fase con su velocidad. ¿Por qué puede crecer su amplitud aunque cada empuje sea pequeño? | La fuerza realiza trabajo positivo repetidamente cuando va en el mismo sentido que la velocidad. Cerca de la resonancia, la energía aportada se acumula hasta que las pérdidas la compensan. `, ``);

curso('resonance--bridges', `
En una maqueta didáctica la carga oscilante tiene frecuencia 1 Hz y se observan dos modos propios, a 1 y 3 Hz. ¿Cuál está más próximo a resonancia y qué dato adicional importa para la respuesta? | El modo de 1 Hz coincide en frecuencia. También importan el amortiguamiento y cuánto excita espacialmente la carga a ese modo. `, `
Un modo propio de período 2,5 s recibe una carga repetida cada 2,5 s. Calcula la frecuencia de cada uno. | Ambas frecuencias valen 1/2,5=0,4 Hz.
Una respuesta sinusoidal ideal x=A cos(ωt) pasa de A a A/3 gracias a mayor amortiguamiento. ¿Por qué factor cambia su desplazamiento de pico a pico? | De 2A pasa a 2A/3. El factor es 1/3. `);

curso('resonance--tmd', `
Una torre de maqueta lleva una segunda masa móvil en vez de una masa idéntica fijada rígidamente. ¿Qué posibilidad dinámica aporta la masa móvil? | Puede oscilar respecto de la estructura e intercambiar energía con el modo principal. Con amortiguamiento también puede disiparla.
Un dispositivo auxiliar fue ajustado para una frecuencia concreta y luego cambia significativamente la rigidez de la estructura principal. ¿Por qué se vuelve a revisar la sintonización? | La frecuencia propia principal puede haberse desplazado. Un auxiliar con frecuencia fija podría dejar de actuar eficazmente en la nueva zona de resonancia.
En un gráfico, al añadir un amortiguador sintonizado el máximo único se transforma en dos picos menores. ¿Qué medida compararías si interesa el peor desplazamiento dentro de una banda? | El mayor de los picos en la banda antes y después. Evaluar solo una frecuencia podría ocultar el máximo restante. `, `
La frecuencia angular del auxiliar es √(kₐ/mₐ). Si mₐ=2 kg y se desea ωₐ=4 rad/s en el modelo, calcula kₐ. | kₐ=mₐωₐ²=2×16=32 N/m.
Un modelo usa masa primaria 120 kg y auxiliar 6 kg. Calcula la razón de masas auxiliar/primaria. | 6/120=0,05, es decir, 5 %.
Manteniendo la frecuencia natural del auxiliar, se duplica su masa. ¿Qué cambio de rigidez exige el modelo lineal? | kₐ/mₐ debe permanecer igual, así que kₐ también se duplica.
Dos configuraciones dan pares de picos (4,8) y (6,6) mm en la misma banda. Si se minimiza el máximo, ¿cuál se elige? | Los máximos son 8 y 6 mm. Se elige (6,6) según ese criterio. `);

curso('resonance--coupled', ``, `
Dos modos lineales tienen frecuencias 5,0 y 5,4 Hz y se superponen con amplitudes iguales. ¿Qué frecuencia de batido de la amplitud percibida aparece? | La diferencia absoluta es 0,4 Hz. Los máximos de la envolvente en magnitud se repiten cada 2,5 s. `);

curso('vectorcalc--flowlines', `
Un mapa de corriente estacionaria da F=(1,2) en todo el plano. Un corcho parte del origen y sigue exactamente el campo. ¿Qué recta recorre? | Con x′=1 e y′=2, x=t e y=2t. La trayectoria está sobre y=2x.
En un modelo de giro F=(−y,x), una boya arranca en (3,0). ¿Qué distancia al origen conserva y por qué? | Conserva el radio 3. La derivada de x²+y² es 2x(−y)+2yx=0.
Una simulación presenta F=(x,0). Dos fichas comienzan en (1,1) y (−1,1). ¿Convergen hacia el eje vertical al avanzar el tiempo? | No. y permanece en 1 y x(t)=x₀eᵗ. Sus distancias al eje vertical aumentan.
Una visitante observa dos curvas de flujo que se cruzan en un punto regular de un campo suave estacionario. ¿Es compatible con trayectorias distintas del mismo sistema autónomo? | No bajo unicidad local. La trayectoria que pasa por ese punto queda determinada, aunque pueda dibujarse el mismo recorrido con distinto origen temporal. `, ``);

curso('vectorcalc--work', `
Un carro de exposición se desplaza (3,4) m bajo una fuerza constante (2,−1) N. ¿Qué trabajo realiza esa fuerza? | F·Δr=2×3+(−1)×4=2 J.
Una guía empuja radialmente hacia el centro mientras un objeto recorre un arco circular de radio fijo. ¿Qué trabajo hace una fuerza siempre radial en ese trayecto? | Cero. Cada desplazamiento tangente es perpendicular a la fuerza, así que F·dr=0 a lo largo del arco. `, ``);

curso('vectorcalc--flux', `
Una corriente uniforme de rapidez 2 m/s cruza perpendicularmente una red de área 3 m². ¿Qué caudal atraviesa la red orientada en el sentido de la corriente? | El flujo es vA=6 m³/s.
Un sensor plano se orienta paralelo a una corriente uniforme. Su normal forma 90° con la velocidad. ¿Qué flujo normal mide? | Cero, porque v·n=v cos 90°=0, aunque haya movimiento tangencial.
Una caja cerrada registra 5 L/s saliendo por una cara y 7 L/s entrando por otra. No hay flujo en las demás. ¿Cuál es el flujo neto orientado hacia fuera? | 5−7=−2 L/s. El signo negativo indica una entrada neta de 2 L/s. `, ``);

curso('vectorcalc--theorems', `
Un mapa plano tiene F=(−y,x) en un disco de radio 2. Usa Green para hallar la circulación antihoraria en su borde. | El rotacional escalar vale 2 y el área 4π. La circulación es 8π.
En una caja de volumen 3, un campo suave tiene divergencia constante −2. ¿Qué flujo neto hacia fuera predice el teorema de la divergencia? | La integral de volumen vale −2×3=−6. El signo indica flujo neto hacia dentro.
Una superficie y otra distinta comparten la misma curva de borde con orientaciones compatibles. ¿Cómo relaciona Stokes sus integrales de rotacional para un campo suave definido en ambas? | Ambas coinciden con la circulación del mismo campo sobre el mismo borde orientado. Por tanto tienen igual valor.
Un topógrafo integra un gradiente ∇f a lo largo de una senda desde A hasta B. Si f(A)=7 y f(B)=11, ¿qué resultado espera incluso al cambiar la senda dentro del dominio? | Por el teorema fundamental de integrales de línea, la integral es f(B)−f(A)=4.
Una estudiante intenta aplicar Green sobre un disco aunque su campo tenga una singularidad en el centro. ¿Qué hipótesis debe revisar y qué parte del borde aparece si excluye un disco pequeño? | Debe comprobar la regularidad en toda la región de integración. Al quitar el centro mediante un agujero, aparece un borde interior orientado en sentido horario para la orientación positiva del dominio. `, ``);

curso('viscous--viscosity', `
Dos placas de un reómetro encierran un líquido newtoniano. La superior avanza al doble de rapidez manteniendo la separación y el perfil lineal. ¿Qué pasa con el esfuerzo cortante? | τ=μΔu/h. El gradiente de velocidad y el esfuerzo se duplican mientras μ no cambie.
Una ficha dice que dos fluidos tienen igual viscosidad dinámica y densidades diferentes. ¿Tendrán necesariamente la misma viscosidad cinemática? | No. La viscosidad cinemática es ν=μ/ρ y disminuye si aumenta la densidad a μ fija. `, `
Con μ=0,2 Pa·s y gradiente de velocidad 5 s⁻¹, calcula τ. | τ=μ du/dy=1 Pa.
Un líquido tiene μ=0,004 Pa·s y ρ=800 kg/m³. Calcula ν. | ν=0,004/800=5×10⁻⁶ m²/s.
Una placa de área 0,03 m² soporta esfuerzo uniforme de 4 Pa. ¿Qué fuerza tangencial corresponde? | F=τA=0,12 N.
A igual diferencia de velocidad entre placas, se triplica la separación h. ¿En qué factor cambia el gradiente de velocidad lineal? | Δu/h se divide por tres.
Expresa una viscosidad de 12 mPa·s en Pa·s. | El prefijo mili equivale a 10⁻³. Son 0,012 Pa·s.
Un conjunto de medidas da τ=1, 2 y 4 Pa a gradientes 2, 4 y 8 s⁻¹. ¿Es compatible con una sola viscosidad newtoniana? | Sí. Todos los cocientes τ/(du/dy) valen 0,5 Pa·s en el intervalo medido. `);

curso('viscous--reynolds', `
Un canal ideal transporta el mismo líquido con igual escala de longitud, pero la rapidez pasa de 0,5 a 1,5 m/s. ¿Cómo cambia Reynolds? | Re=ρvL/μ es proporcional a v en esas condiciones. Su valor se triplica.
Una maqueta a mitad de escala usa el mismo líquido que el sistema grande. ¿Qué rapidez necesita para conservar Re si las propiedades son iguales? | La rapidez debe duplicarse para compensar L/2.
En una exposición se afirma que un mismo valor de Reynolds da idéntico flujo en dos geometrías arbitrarias. ¿Qué requisito adicional suele hacer falta para comparar modelos? | Entre otras cosas, semejanza geométrica y condiciones de contorno comparables. Igualar Re solo iguala una razón de efectos. `, `
Con ρ=1000 kg/m³, v=0,02 m/s, L=0,01 m y μ=0,001 Pa·s, halla el número de Reynolds. | Re=1000×0,02×0,01/0,001=200. Es adimensional. `);

curso('viscous--strange', ``, `
Un fluido presenta esfuerzo τ=Kγ̇ⁿ para γ̇>0 con n=0,5. Si la tasa de cizalla se cuadruplica, ¿qué ocurre con la viscosidad aparente τ/γ̇? | μap=Kγ̇⁻⁰·⁵, por lo que se multiplica por 4⁻⁰·⁵=1/2. Es adelgazamiento por cizalla en ese modelo. `);

curso('multivariable--gradient', `
Una cartografía térmica usa T(x,y)=20+x²+3y. ¿Qué dirección de crecimiento local máximo da el gradiente en (1,0)? | ∇T=(2x,3). En ese punto es (2,3) y su dirección unitaria es (2,3)/√13.
Una excursionista sigue exactamente una curva de nivel de una altura diferenciable. ¿Qué producto escalar debe anularse cuando la curva tiene tangente no nula? | ∇h·t=0, pues la derivada de la altura a lo largo de la curva es cero.
Un sensor en una superficie registra gradiente (3,4) grados por metro. Si se mueve un pequeño tramo hacia el este, cuyo vector unitario es (1,0), ¿qué tasa inicial mide? | La derivada direccional es (3,4)·(1,0)=3 grados por metro. `, ``);

curso('multivariable--descent', `
Un programa minimiza f(x,y)=x²+y² desde (2,−1) con un paso de descenso de tamaño 0,25. ¿A dónde llega tras una iteración? | ∇f=(2x,2y)=(4,−2). Restar 0,25∇f da (1,−0,5).
Una animación de f(x)=x² parte de 1 y usa tamaño de paso η=1. ¿Por qué no se aproxima al mínimo con la regla x←x−ηf′(x)? | La actualización es x←−x. Alterna entre 1 y −1 y f permanece en 1.
Un planificador encuentra gradiente cero en una silla de montar. ¿Debe anunciar que ha hallado el mínimo global? | No. Un gradiente nulo es condición de punto estacionario. Por ejemplo, x²−y² tiene gradiente cero en el origen y desciende a lo largo del eje y. `, ``);

curso('multivariable--second-derivative', `
Una superficie de maqueta tiene altura f=x²+4y². ¿Cómo clasificarías el origen y qué papel tiene la Hessiana? | El gradiente es cero y la Hessiana diag(2,8) es positiva definida. El origen es mínimo estricto, también global al ser suma de cuadrados.
Una pantalla dibuja f=−x²−y². Desde el centro, todos los pequeños desplazamientos no nulos reducen la altura. ¿Qué tipo de punto es? | Un máximo estricto en el origen. Su Hessiana es negativa definida.
Un diseñador modela una silla con f=x²−4y². ¿Por qué el origen no puede clasificarse mirando solo la sección y=0? | Sobre y=0 la función crece desde el origen, pero sobre x=0 decrece. Es un punto de silla.
Un algoritmo informa que el determinante de la Hessiana es cero en un punto crítico. ¿Basta para decidir que el punto es una silla? | No. Por ejemplo x⁴+y⁴ tiene mínimo estricto en el origen con Hessiana cero. La prueba cuadrática queda inconclusa.
Una superficie cuadrática f=x²+2xy+3y² tiene punto crítico en el origen. ¿Cómo comprueba una investigadora si todas las direcciones cercanas suben? | Completa el cuadrado: f=(x+y)²+2y². Es positiva para todo punto no nulo, luego el origen es un mínimo estricto. `, ``);

curso('gyroscopes--vector', `
Una rueda gira en sentido antihorario vista desde la persona que mira su cara frontal, alrededor de un eje principal perpendicular. ¿Hacia dónde apunta el momento angular? | Por la regla de la mano derecha apunta hacia la persona que la observa.
Dos discos coaxiales poseen momentos angulares +5 y −3 kg·m²/s respecto del mismo eje. ¿Qué marca mostraría un indicador del momento total? | La suma vectorial sobre el eje es +2 kg·m²/s. Los sentidos opuestos se compensan parcialmente. `, ``);

curso('gyroscopes--precession', `
Un giroscopio ideal de precesión lenta conserva la geometría y el par gravitatorio mientras se duplica su momento angular de giro. ¿Cómo cambia la rapidez de precesión en la aproximación Ω=τ/L para par perpendicular? | Se reduce a la mitad. El mismo cambio vectorial por unidad de tiempo desvía más despacio un momento angular mayor.
Una animación muestra un par paralelo a L en lugar de perpendicular. ¿Qué efecto inmediato tiene sobre el momento angular? | Aumenta su módulo si apunta en el mismo sentido. No cambia instantáneamente la dirección, a diferencia del par transversal.
En una maqueta, el centro de masa pasa a estar directamente bajo el apoyo de un rotor. ¿Qué par gravitatorio respecto del apoyo resulta en esa configuración? | Cero, porque el brazo vectorial y la fuerza son colineales. La gravedad no produce el par de precesión en esa posición. `, `
Un rotor tiene |L|=12 kg·m²/s y un par perpendicular constante de 0,6 N·m en el instante considerado. Calcula la rapidez angular de cambio de la dirección de L. | |dL/dt|/|L|=0,6/12=0,05 rad/s. `);

curso('gyroscopes--stability', `
Una animación de un libro rígido con tres momentos principales distintos compara giros libres cerca de cada eje principal. ¿En qué eje se amplifican pequeñas perturbaciones según el teorema del eje intermedio? | Cerca del eje con momento principal intermedio. Los giros alrededor del máximo y del mínimo son estables frente a perturbaciones pequeñas en el modelo ideal.
Una patinadora gira con poco par externo y recoge los brazos, reduciendo su momento de inercia a 60 % del valor inicial. ¿Qué factor adquiere la rapidez angular? | Al conservar Iω, la nueva rapidez es ω/0,60=5ω/3. Esto trata la magnitud del giro, no garantiza por sí solo estabilidad en cualquier eje. `, `
Un cuerpo rígido libre tiene momentos principales 2, 5 y 8 en unidades comunes. Identifica los ejes estable e inestable para giros próximos a los ejes principales. | Son estables los giros alrededor de los ejes de 2 y 8. El de 5 es el eje intermedio e inestable. `);

curso('gyroscopes--gyrotech', ``, `
Una nave y su rueda de reacción parten con momento angular total cero y no existe par externo. La rueda adquiere +3 unidades de momento angular en un marco inercial. ¿Qué momento debe adquirir el resto de la nave? | −3 unidades para conservar la suma total cero. Las velocidades angulares dependen de los respectivos momentos de inercia. `);

curso('limits--sequences', `
Un simulador aproxima 5 mediante aₙ=5+1/n. ¿Desde qué primer índice natural queda el error estrictamente por debajo de 0,02? | Se exige 1/n<1/50, por lo que n>50. El primer índice es 51.
Un registro alterna 1 y −1 para siempre. ¿Basta que sus valores nunca salgan del intervalo [−1,1] para afirmar que convergen? | No. La subsecuencia par y la impar tienen límites distintos. La acotación sola no da convergencia.
Una pantalla dibuja aₙ=(−1)ⁿ/n. Alguien dice que alternar signos impide tener límite. ¿Qué cota permite comprobar la afirmación? | |aₙ|=1/n tiende a cero. Aunque alternen los signos, la sucesión converge a cero. `, ``);

curso('limits--infinity-limits', `
Un sensor ideal sigue f(t)=3+2/(t+1) para t≥0. ¿Qué nivel de fondo predice al esperar indefinidamente y desde qué lado se aproxima? | El segundo término es positivo y tiende a cero. El nivel es 3 y se aproxima desde arriba.
Una razón de costes medios tiene forma (4n+7)/(2n+1). ¿Qué valor proyecta el modelo para lotes muy grandes? | Divide por n: (4+7/n)/(2+1/n) tiende a 2.
Un modelo propone h(x)=x²/(x+1) para x positivo. Una estudiante busca una asíntota horizontal. ¿Qué muestra la división polinómica? | h=x−1+1/(x+1). Crece sin cota y tiene la asíntota oblicua y=x−1.
Una lectura ideal oscila como f(t)=sen t para t creciente. Aunque nunca supere 1 en magnitud, ¿qué impide fijar un único valor asintótico? | Hay tiempos arbitrariamente grandes con valores 1 y −1. Ninguna franja estrecha alrededor de un solo número contiene todas las lecturas tardías.
Un trazador dibuja g(x)=2+sen(x)/x para x>0. ¿Puede cortar la recta y=2 infinitas veces y tenerla a la vez como asíntota? | Sí. La corta en los múltiplos positivos de π y |g(x)−2|≤1/x tiende a cero. `, ``);

curso('spacetime--diagrams', `
En un diagrama con x horizontal y ct vertical, una estación permanece en x=3. ¿Cómo se dibuja su línea de universo? | Como una recta vertical que pasa por x=3. El tiempo cambia y la posición permanece constante.
Una cápsula se desplaza a 0,5c y parte del origen. En ejes x y ct con la misma escala, ¿qué coordenada horizontal le corresponde a ct=8? | x=(v/c)ct=0,5×8=4 unidades de longitud.
Dos destellos se sitúan en (x,ct)=(−2,5) y (3,5) en el marco de una estación. ¿Qué rasgo de la representación indica simultaneidad en ese marco? | Tienen la misma coordenada vertical ct y se unen por una línea horizontal. Su separación espacial es 5.
Una pantalla muestra dos líneas de universo que se cruzan en el plano x,ct de un movimiento unidimensional. ¿Qué significa físicamente el cruce? | Los dos objetos están en el mismo lugar al mismo tiempo en ese evento.
Un pulso de luz se refleja en un espejo inmóvil situado en x=3. Sale del origen a ct=0. ¿En qué ct vuelve al origen en un gráfico con la misma unidad en ambos ejes? | Tarda 3 unidades de ct en llegar y otras 3 en volver. Regresa a ct=6. `, `
Una recta de universo une (x,ct)=(1,2) con (4,8). Halla v/c. | v/c=Δx/Δ(ct)=3/6=1/2.
En ejes con ct vertical y x horizontal, una recta tiene pendiente Δ(ct)/Δx=4 para x creciente. ¿Cómo se relaciona con la fracción de velocidad de la luz? | La pendiente es c/v. Aquí v/c=1/4. `);

curso('semiconductors--bands', `
Una vitrina compara dos materiales ideales con bandas prohibidas de 1,0 y 3,0 eV. Un fotón de 2,0 eV incide sobre cada uno. ¿En cuál tiene energía suficiente para una transición entre los bordes de banda? | En el primero supera 1,0 eV. En el segundo queda por debajo de 3,0 eV. Tener energía suficiente es solo la condición energética del modelo. `, `
Toma hc=1240 eV·nm y Eg=2 eV. ¿Cuál es la longitud de onda umbral asociada a la banda prohibida? | λ=1240/2=620 nm. Longitudes mayores corresponden a fotones de energía inferior. `);

curso('semiconductors--doping', `
Una maqueta del silicio muestra una impureza con un electrón de valencia adicional respecto de los cuatro del silicio. ¿Qué clase de dopante y portador mayoritario representa? | Un donante en el modelo de material tipo n. Al ionizarse aporta un electrón móvil.
Una estudiante describe un material tipo p como una pieza con carga macroscópica positiva por el solo hecho de contener huecos. ¿Qué compensa esos portadores en el material neutro? | Entre otras cargas, los aceptores ionizados de signo negativo. El tipo p indica qué portadores móviles predominan, no una carga neta macroscópica obligatoria. `, ``);

curso('semiconductors--solar', `
Una pequeña célula fotovoltaica recibe 0,8 W de luz y entrega 0,12 W eléctricos en su punto de operación. ¿Qué eficiencia presenta en ese ensayo? | η=Psalida/Pentrada=0,12/0,8=0,15, es decir, 15 %. `, ``);

curso('semiconductors--moore', `
Un archivo histórico registra 6 millones de transistores en un chip y 48 millones nueve años después. Si durante ese tramo se ajusta un modelo de duplicación regular, ¿cuánto dura una duplicación? | El cociente 48/6=8 corresponde a tres duplicaciones. Nueve años entre tres dan 3 años por duplicación en ese intervalo. `, ``);

curso('polar--coords', `
Un radar sitúa una baliza a r=10 km y θ=30° medido desde el este hacia el norte. ¿Qué coordenadas cartesianas le asigna? | x=10 cos 30°=5√3 km e y=10 sen 30°=5 km.
Una herramienta acepta radios negativos. Una marca entra como (−2,0°). ¿Qué par con radio positivo señala el mismo punto? | (2,180°), porque el signo negativo invierte la dirección.
Un mapa polar imprime θ=20° y θ=380° con el mismo radio positivo. ¿Aparecen dos sitios distintos? | No. La diferencia es una vuelta completa y se conservan seno y coseno. `, ``);

curso('polar--polargraphs', `
Un sensor gira y su alcance se describe con r(θ)=2+cos θ metros. ¿A qué puntos del eje horizontal llega para θ=0 y θ=π? | A θ=0, r=3 y el punto es (3,0). A θ=π, r=1 y el punto es (−1,0). `, ``);

curso('polar--patterns', `
Una ficha de micrófono usa la respuesta polar normalizada r(θ)=(1+cos θ)/2. ¿Qué sensibilidades relativas predice al frente, de lado y detrás? | A 0° vale 1; a 90°, 1/2; a 180°, 0. Es el patrón cardioide ideal indicado. `, ``);

curso('astronomy--starlight', ``, `
En el modelo de cuerpo negro λmáxT=b. Dos estrellas tienen máximos en 400 y 600 nm. Calcula T₄₀₀/T₆₀₀. | La temperatura es inversamente proporcional a λmáx. La razón es 600/400=1,5. `);

curso('astronomy--distances', `
Una ficha estelar da paralaje anual de 0,025 segundos de arco. ¿Qué distancia estima un estudiante con d(pc)=1/p? | 1/0,025=40 pársecs.
Una observación registra paralaje de 50 milisegundos de arco. Otra registra 25. ¿Cuál estrella está más lejos y en qué factor dentro del modelo geométrico? | Las distancias son 1/0,050=20 pc y 1/0,025=40 pc. La segunda está al doble de distancia. `, ``);

curso('astronomy--hr', `
Dos estrellas idealizadas tienen igual temperatura efectiva y una posee radio tres veces mayor. ¿Qué diferencia de luminosidad muestra su posición vertical en un diagrama H–R? | A igual T, L∝R². La de radio triple posee nueve veces la luminosidad de la otra.
Una estrella es más fría que otra pero igual de luminosa. ¿Qué propiedad debe compensar la menor temperatura según L=4πR²σT⁴? | Debe tener mayor radio. Para L fija se requiere R∝1/T². `, ``);

curso('geometry--angles-lines', `
Dos calles rectas se cruzan. En el plano municipal un sector del cruce mide 73°. ¿Cuánto suman los dos sectores adyacentes a él? | Cada sector adyacente mide 180°−73°=107°. Los dos suman 214°. `, `
Dos ángulos suplementarios difieren en 32°. Halla las dos medidas. | Si el menor es x, 2x+32=180 da x=74°. El mayor es 106°.
Tres ángulos consecutivos sobre una recta miden x, 2x y 3x. ¿Qué porcentaje del ángulo llano ocupa el mayor? | 6x=180° y el mayor vale 90°, el 50 % del llano.
Dos rectas distintas se cortan y dos ángulos adyacentes son iguales. Demuestra que son perpendiculares. | Los ángulos iguales suman 180°, por lo que cada uno mide 90°. Ese ángulo recto define la perpendicularidad. `);

curso('graphics--transforms', `
Un editor gira 90° antihorarios el punto (5,2) alrededor del pivote (3,2). ¿Dónde coloca el punto? | Resta el pivote: (2,0). El giro lo lleva a (0,2). Suma de nuevo (3,2) y obtienes (3,4). `, ``);

curso('graphics--projection', `
Una cámara de juguete usa x′=fx/z. Dos marcas tienen igual x positivo, pero una está al doble de profundidad. ¿Cómo se comparan sus posiciones proyectadas? | A igual f y x, la marca al doble de z aparece con la mitad de x′, más cerca del eje óptico. `, `
Con f=2 y (x,y,z)=(3,−1,4), calcula la proyección (fx/z,fy/z). | Se obtiene (1,5; −0,5).
¿Pueden los puntos (1,2,3) y (2,4,6) proyectarse en el mismo píxel bajo el mismo modelo sin redondeo? | Sí. Comparten x/z=1/3 e y/z=2/3 y están en el mismo rayo desde el centro de proyección. `);

curso('sports--bounce', `
Una pelota cae desde 1,6 m y rebota hasta 0,9 m. Despreciando el aire y suponiendo suelo inmóvil, ¿qué coeficiente de restitución vertical indican las alturas? | e=√(0,9/1,6)=√0,5625=0,75. `, `
Con e=0,8 constante, ¿qué fracción de la altura inicial alcanza la pelota tras dos rebotes verticales? | Cada rebote multiplica la altura por e². Tras dos, la fracción es e⁴=0,4096. `);

curso('telescopes--interferometry', `
Un observatorio separa dos antenas para duplicar su línea de base proyectada, manteniendo la longitud de onda. ¿Qué ocurre con la escala angular λ/B del interferómetro? | Se divide por dos. Una mayor base proyectada permite distinguir estructura a menor escala angular en la dirección muestreada.
Dos radiotelescopios tienen la misma base máxima entre antenas pero distinta superficie colectora total. ¿La misma resolución angular aproximada implica que detecten fuentes débiles con la misma facilidad? | No. La base máxima orienta la resolución, pero la sensibilidad también depende del área colectora, el ruido y el tiempo de integración. `, ``);

curso('planets--hill', ``, `
La aproximación rH=a(m/3M)^(1/3) da una escala de influencia de m. Si a se reduce a la mitad y m se multiplica por ocho con M fija, ¿cómo cambia rH? | El factor por la distancia es 1/2 y el de la masa es 8^(1/3)=2. El producto es uno y la escala se conserva en la aproximación. `);

curso('relativity--emc2', `
Una caja cerrada en reposo absorbe energía térmica neta de 900 J sin cambio de movimiento global. Con c≈3×10⁸ m/s, ¿qué incremento de masa en reposo predice ΔE=Δmc²? | Δm=900/(9×10¹⁶)=1,0×10⁻¹⁴ kg. Es un cambio muy pequeño para una energía térmica ordinaria. `, ``);

