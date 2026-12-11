// Actividades independientes con los datos necesarios para comprobar cada solución.
export const complementoA = {};
function ejercicios(texto) {
  return texto.trim().split('\n').filter(Boolean).map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    return {pregunta, solucion};
  });
}
function curso(id, relatos, calculos) {
  complementoA[id] = {verbales: ejercicios(relatos), formales: ejercicios(calculos)};
}

curso('colour--absorb', `
Una camiseta ideal devuelve luz roja y absorbe la verde y la azul. En un escenario solo se encienden focos verdes y azules. ¿Qué aspecto tendrá? | Quedará oscura. Ninguno de los dos focos aporta el rojo que puede devolver la tela.
Una postal blanca y otra cian parecen iguales bajo una lámpara azul. ¿Qué segunda iluminación separaría las dos en el modelo RGB ideal? | Una lámpara roja. El papel blanco devuelve ese rojo y el cian lo absorbe.
Una placa opaca recibe 80 unidades de luz verde y devuelve 12. Despreciando otras pérdidas, ¿qué porcentaje absorbió? | Absorbió 68 de 80 unidades. El cociente 68/80 da 0,85, es decir, el 85 %.
Un museo ilumina una pintura con dos lámparas que parecen igualmente blancas al ojo. Una muestra cambia de color. ¿Cómo puede ocurrir? | Dos distribuciones espectrales diferentes pueden producir la misma sensación de blanco. Al reflejar selectivamente ciertas bandas, la pintura puede dar estímulos distintos bajo las dos lámparas. `, `
Un objeto opaco tiene reflectancias RGB (1, 0,5, 0). Si la luz incidente es (4, 8, 6), calcula la luz reflejada. | Multiplica componente a componente. Se obtiene (4, 4, 0).
Para una banda se cumple R+A+T=1. Si R=0,30 y A=0,45, calcula T y decide si la muestra es opaca. | T=1−0,30−0,45=0,25. Transmite la cuarta parte de la luz de esa banda.
Un espectro pierde sobre todo luz entre 600 y 650 nm. ¿Se está retirando el extremo rojo o el violeta del visible? | El rojo. Las longitudes de onda del rojo son mayores que las del violeta.
Un fotón tiene energía E≈1240/λ en eV si λ se mide en nm. Ordena por energía los fotones de 400, 500 y 620 nm. | En orden creciente van 620, 500 y 400 nm, con aproximadamente 2,00, 2,48 y 3,10 eV.
Dos bandas tienen energías E y 1,5E. Calcula la razón entre la longitud de onda de la segunda y la primera. | Como λ=hc/E, la razón es 1/1,5=2/3.
Una muestra opaca parece negra bajo iluminación monocromática azul. ¿Se deduce que absorbe todo el visible? Da un contraejemplo ideal. | Solo sabemos que devuelve muy poco azul. Una muestra que refleje todo el rojo y absorba todo el azul también aparecería negra en esas condiciones. `);

curso('colour--flames', `
Un espectroscopio escolar registra líneas a 510 y 610 nm. Un catálogo imaginario da esas dos líneas para X y una sola a 540 nm para Y. ¿Con qué ficha concuerda el registro? | Con X: coinciden las dos posiciones. La coincidencia vale frente a las alternativas dadas y dentro de la precisión del instrumento.
En una exhibición astronómica se muestran dos fuentes amarillas. Una tiene una línea estrecha y la otra un continuo. ¿Basta mirar el color a simple vista para distinguir los espectros? | No. Hay que separar las longitudes de onda. Un color percibido puede corresponder tanto a una línea como a una mezcla de bandas.
En la imagen de un espectro aparecen dos máximos separados por 0,6 nm. La resolución del equipo es de 1 nm. ¿Es razonable afirmar que se han identificado dos líneas separadas con ese equipo? | La separación es menor que la resolución. Un máximo ensanchado podría contener ambas líneas sin que el equipo las distinga.
Dos registros de la misma fuente dan picos en las mismas posiciones. La segunda exposición dura el triple y está lejos de saturarse. Si el primer pico sumó 90 cuentas, ¿cuántas se esperan ahora? | Aproximadamente 270 si el detector es lineal y la fuente se mantiene. Cambia la cantidad registrada, no la longitud de onda de la línea.
Una visitante observa una raya brillante y pregunta por qué no aparece en todo el arcoíris. ¿Cómo lo explica el modelo de niveles de energía? | Un salto entre dos niveles concretos libera una energía definida. El fotón correspondiente tiene una frecuencia concreta, por lo que aparece una línea. `, `
Un estado de 4,8 eV decae a otro de 2,7 eV. Calcula la energía y la longitud de onda aproximada del fotón con hc=1240 eV·nm. | La diferencia es 2,1 eV. La longitud de onda es 1240/2,1≈590 nm.
Un fotón emitido lleva 2,4 eV y el nivel final tiene 1,2 eV. Recupera el nivel inicial. | Emisión significa pérdida de energía. El nivel inicial era 1,2+2,4=3,6 eV.
Dos líneas tienen longitudes de onda de 450 y 600 nm. ¿En qué proporción están sus energías E₄₅₀/E₆₀₀? | E varía como 1/λ, por lo que la proporción es 600/450=4/3.
En tres niveles con energías 0, 1 y 3 eV, enumera las diferencias de energía positivas entre pares. | Son 1, 2 y 3 eV. Que las diferencias existan no garantiza la misma intensidad ni que todas las transiciones estén permitidas.
Un átomo libera primero 1 eV y después 2 eV en dos fotones. ¿Coincide la longitud de onda de alguno con la de un único fotón de 3 eV? | No. Las energías individuales son 1 y 2, de modo que sus longitudes son hc/1 y hc/2. Un fotón de la transición directa tendría hc/3.
Un espectro de referencia contiene {480, 530} nm y otro {530, 610} nm. ¿Qué línea sería exclusiva del segundo entre estas opciones? | 610 nm. La de 530 nm es compartida y no distingue por sí sola las dos referencias.
Una línea esperada a 590,0 nm se mide a 590,3 ±0,4 nm. ¿Es compatible con la referencia dentro del margen indicado? | El intervalo es [589,9, 590,7] nm e incluye 590,0 nm.
Paquetes de luz de igual energía total están formados por fotones de 400 o de 600 nm. ¿Qué paquete contiene más fotones y en qué proporción? | Cada fotón de 600 nm tiene 2/3 de la energía del de 400 nm. El paquete de 600 nm contiene 3/2 veces tantos fotones. `);

curso('colour--conjugation', `
Un catálogo de tintes registra máximos de absorción de 430 y 520 nm. ¿Cuál corresponde al salto de menor energía? | El de 520 nm, porque un fotón de longitud de onda mayor transporta menos energía.
En una maqueta de un sistema π, una interrupción divide la zona conjugada en dos partes. En el modelo de caja, ¿hacia qué lado del espectro podría desplazarse la absorción al acortarse la longitud efectiva? | Con la misma transición del modelo, el salto aumenta y la absorción se desplaza a longitudes de onda más cortas.
Dos tintes parecen del mismo color a una ilustradora. ¿Puede concluir que sus cadenas conjugadas tienen igual longitud? | No. El color percibido combina varias bandas y depende de la iluminación. Son posibles espectros y estructuras distintos.
En una simulación, el tamaño de la caja pasa de L a 1,2L para la misma transición. Si la banda inicial estaba en 400 nm y λ es proporcional a L², ¿dónde queda la nueva? | El factor es 1,2²=1,44. La banda queda en 576 nm dentro de ese modelo.
Un registro anota 480 nm para un colorante y 500 nm tras cambiar el disolvente, sin modificar la molécula. ¿Demuestra el desplazamiento que se ha alargado la cadena? | No. El entorno también puede cambiar las energías de los estados. El desplazamiento por sí solo no identifica un cambio estructural.
Una exhibición describe un tinte que absorbe fuertemente el azul pero transmite parte del rojo y verde. ¿Qué ve quien mira la luz blanca transmitida, en un modelo RGB ideal de bandas iguales restantes? | Verá amarillo, la combinación de rojo y verde. La banda absorbida no es la que llega al ojo. `, `
En una caja unidimensional se cumple Eₙ=Kn²/L². Calcula E₃−E₂. | La diferencia es K(9−4)/L²=5K/L².
Con el mismo K y L, compara las energías de las transiciones 1→2 y 2→3. | Son 3K/L² y 5K/L². La segunda exige 5/3 de la energía de la primera.
Para una misma transición de caja, ¿por qué factor cambia L si λ pasa de 400 a 625 nm? | Como λ es proporcional a L², el factor de longitud es √(625/400)=1,25.
Una banda de 500 nm pasa a una energía de transición un 25 % mayor. Calcula la nueva longitud de onda. | La longitud de onda se divide por 1,25 y resulta 400 nm.
Una molécula tiene varios dobles enlaces, pero entre dos de ellos hay un tramo que impide el solapamiento continuo de orbitales p. ¿Basta sumar todos los dobles enlaces para fijar la longitud conjugada? | No. La longitud efectiva depende del tramo continuo de orbitales que se solapan. Una interrupción impide tratar toda la cadena como una sola caja. `);

curso('colour--metals', `
Una colección compara dos complejos del mismo metal. A absorbe a 450 nm y B a 600 nm. ¿Cuál presenta el mayor desdoblamiento si cada banda corresponde a una transición d–d? | A. Su fotón absorbido tiene mayor energía y, en este modelo, esa energía coincide con el salto.
En una vitrina, un cristal deja pasar rojo y verde mientras atenúa fuertemente el azul. ¿Por qué su color transmitido no coincide con la banda de absorción? | Lo que vemos son las bandas que llegan al ojo. En este modelo de tres bandas, rojo y verde suman amarillo.
Una estudiante compara dos muestras de un mismo complejo bajo recorridos ópticos distintos. El máximo está en el mismo sitio, pero una banda se ve más intensa. ¿Prueba eso que aumentó el desdoblamiento? | No. La posición del máximo informa sobre la energía. La intensidad también depende del recorrido óptico y de la concentración.
Una leyenda dice que todo compuesto de un ion d¹⁰ debe ser incoloro. En una galería se muestra un compuesto d¹⁰ coloreado por transferencia de carga. ¿Qué parte del argumento falla? | Una capa d llena impide las transiciones d–d ordinarias, pero puede haber absorciones de otro tipo, como la transferencia de carga.
En un modelo, cambiar un ligando desplaza una banda a frecuencias menores sin cambiar la identidad del metal. ¿Qué ocurrió con el salto energético asignado a esa banda? | Disminuyó, ya que Δ=hν. El signo del desplazamiento se deduce de la frecuencia, sin conocer el brillo de la muestra. `, `
Si un desdoblamiento vale 2,50 eV, calcula la longitud de onda asociada con hc=1240 eV·nm. | λ=1240/2,50=496 nm.
Dos campos producen desdoblamientos Δ y 2Δ. Escribe la razón de frecuencias y de longitudes de onda del segundo respecto del primero. | ν₂/ν₁=2 por E=hν y λ₂/λ₁=1/2 por λ=c/ν. `);

curso('colour--pigments', `
Un ilustrador superpone filtros ideales amarillo y magenta bajo luz blanca. ¿Qué banda RGB sobrevive? | El amarillo deja pasar rojo y verde. El magenta deja pasar rojo y azul. Solo el rojo atraviesa ambos.
Una imprenta ve casi negro donde se superponen cian, magenta y amarillo, pero queda un leve tinte. ¿Qué supuesto ideal explica la diferencia? | En el modelo ideal cada banda la bloquea por completo al menos una capa. Las tintas reales reflejan o transmiten parte de esas bandas y pueden dispersar luz.
Una lámina deja pasar el 70 % del verde y una segunda, el 40 % de lo que recibe. De 200 unidades verdes, ¿cuántas pasan por las dos en el modelo sin reflejos? | Tras la primera quedan 140 y tras la segunda 56. Las fracciones se multiplican.
En una pantalla, rojo y verde hacen amarillo; al mezclar pinturas roja y verde no aparece el mismo amarillo brillante. ¿Qué operación cambia? | La pantalla suma luz emitida. En las pinturas se atenúan selectivamente bandas de la luz incidente y también puede haber dispersión.
Dos filtros sobre una cartulina se contemplan con una lámpara que solo da luz roja. El primero bloquea todo el rojo. ¿Puede el segundo, si es pasivo y no fluorescente, restaurar la luminosidad roja? | No. Tras el primero no llega rojo al segundo. Una transmisión posterior solo conserva o reduce la luz recibida. `, `
Multiplica las transmisiones RGB (0,2; 1; 0,8) y (1; 0,5; 0,25) componente a componente. | El conjunto transmite (0,2; 0,5; 0,2).
Cada capa transmite 0,8 en una banda. ¿Qué fracción atraviesa tres capas independientes? | 0,8³=0,512, un 51,2 %.
El par de capas transmite 0,24 en rojo y la primera transmite 0,60. Halla la transmisión roja de la segunda. | 0,60T=0,24 lleva a T=0,40.
Demuestra que cambiar el orden de dos filtros ideales de transmisión escalar por banda conserva la luz final, si se ignoran reflejos. | En cada banda la salida es I₀T₁T₂. La multiplicación escalar conmuta, por lo que también vale I₀T₂T₁.
Un filtro tiene transmisiones (1, 0, 1). ¿Qué banda queda completamente suprimida y qué información sobre la luz inicial se pierde? | Se suprime el verde. La salida verde siempre es cero y no permite reconstruir la intensidad verde inicial.
En una banda, A transmite 0,9 y B transmite 0,6. ¿Es posible que juntos transmitan más que B sin emisión ni reflejos en el modelo multiplicativo? | No. El producto es 0,54, menor que 0,6. Multiplicar por una fracción entre cero y uno no aumenta la transmisión.
Una mezcla ideal conserva por igual las tres bandas con transmisión 0,25. ¿Qué cambia en una luz blanca equilibrada? | Cada intensidad se divide por cuatro. La luz sigue siendo neutra en este modelo, aunque más débil. `);

curso('colour--glow', `
Una pantalla fluorescente emite a 510 nm al iluminarla a 410 nm. ¿Ha ganado o perdido energía el fotón al comparar emisión y absorción? | El emitido lleva menos energía porque su longitud de onda es mayor. Parte de la excitación puede disiparse antes de la emisión.
Al apagar una lámpara, una tarjeta pierde su brillo casi al instante y otra sigue emitiendo durante minutos. ¿Qué observación permite distinguirlas? | La duración de la emisión tras retirar la excitación. Un decaimiento lento indica un proceso persistente, diferente de una fluorescencia rápida.
Un detector registra 600 fotones emitidos por cada 1000 absorbidos. ¿Qué rendimiento cuántico indica el recuento si ya se corrigieron las pérdidas del detector? | Φ=600/1000=0,60. Es un cociente de números de fotones.
Una exposición compara dos objetos luminosos: uno necesita iluminación continua y el otro emite por una reacción interna. ¿Qué suministra la excitación en cada uno? | En el primero se absorbe luz. En el segundo, parte de la energía química crea estados excitados que emiten al relajarse.
Una cámara detecta el doble de brillo en una disolución tras cambiar la intensidad de la lámpara. ¿Basta para afirmar que se duplicó el rendimiento cuántico? | No. Si se duplicó el número de fotones absorbidos, la emisión puede duplicarse con el mismo rendimiento. Hace falta comparar emitidos y absorbidos. `, `
Un sistema absorbe fotones de 3,2 eV y emite fotones de 2,5 eV. ¿Qué diferencia energética queda por evento de emisión en este modelo? | 3,2−2,5=0,7 eV, disponible para otras formas de relajación.
La longitud de onda de excitación es 380 nm y la de emisión, 475 nm. Calcula Eemitida/Eabsorbida. | La energía es inversa a λ. El cociente es 380/475=0,8.
Si el rendimiento cuántico es 0,7 y cada fotón emitido lleva el 80 % de la energía de uno absorbido, ¿qué fracción de la energía absorbida sale como luz en esta banda? | 0,7×0,8=0,56. Intervienen tanto el número de fotones como la energía por fotón.
Una intensidad se reduce a la mitad cada 3 ms después de un pulso. ¿Qué fracción queda a los 9 ms? | Han pasado tres tiempos de semirreducción. Queda (1/2)³=1/8.
Un espectro se desplaza uniformemente de 440 a 480 nm. ¿Es correcto llamar a los 40 nm perdidos «energía disipada»? | No. Es una diferencia de longitud de onda. La diferencia de energía por fotón se calcula como hc(1/440−1/480) con longitudes en unidades compatibles.
Dos emisiones tienen igual potencia; sus fotones son de 2 y 3 eV, respectivamente. ¿Cuál emisión produce más fotones por segundo? | La de 2 eV. A igual energía emitida por segundo, el flujo de fotones es inverso a la energía individual y resulta 3/2 veces mayor. `);

curso('colour--uv', `
En un ensayo óptico de una película, un sensor registra 120 unidades de luz UV antes de la muestra y 18 después. ¿Cuál es la transmisión medida? | T=18/120=0,15, un 15 %. El resto pudo absorberse o reflejarse.
Dos películas de exhibición atenúan por igual a 310 nm pero de forma muy distinta a 365 nm. ¿Qué medición impide considerarlas equivalentes en todo el UV? | La de 365 nm. Igualar la transmisión en una longitud de onda no fija el comportamiento en otras bandas.
En una exposición sobre filtros se afirma que cualquier lámina transparente a la vista transmite también todo el UV. ¿Qué observación serviría de contraejemplo? | Una lámina que deje pasar intensamente la luz visible y dé una lectura UV menor que la de referencia. Se trata de bandas distintas.
Un laboratorio compara capas de igual grosor pero una lámpara pierde potencia entre dos ensayos. ¿Qué registro adicional permite comparar las transmisiones? | Mide también la intensidad incidente en cada ensayo. El cociente salida/entrada corrige el cambio de potencia si se mantienen espectro y geometría.
En una maqueta, dos capas uniformes independientes transmiten cada una el 30 % de una banda UV. ¿Qué fracción llega al detector tras las dos? | 0,30×0,30=0,09, el 9 %, bajo el supuesto de capas independientes sin reflexiones múltiples. `, `
Compara la energía por fotón de 300 nm con la de 375 nm. Da el cociente E₃₀₀/E₃₇₅. | 375/300=1,25. El fotón de menor longitud de onda tiene mayor energía.
En una banda, T=0,08 y R=0,12. Si solo hay transmisión, reflexión y absorción, calcula A. | A=1−0,08−0,12=0,80.
Una muestra transmite 4 unidades de cada 100. Calcula su absorbancia decimal definida por D=−log₁₀T. | T=0,04 y D≈1,398. El logaritmo usa la fracción, no el número 4.
Si las absorbancias de dos filtros independientes valen 0,4 y 0,6 en la misma banda, calcula la transmisión conjunta. | Las absorbancias se suman. D=1, por lo que T=10⁻¹=0,1.
La fuente reparte la mitad de su energía en cada una de dos bandas UV y el filtro transmite 0,2 y 0,6 respectivamente. Halla la transmisión energética total. | Es 0,5×0,2+0,5×0,6=0,4. Se pondera cada transmisión por la energía incidente en su banda.
Utiliza E≈1240/λ en eV con λ en nm. Un umbral de excitación vale 4,0 eV. ¿Qué longitud de onda corresponde exactamente al umbral? | λ=1240/4,0=310 nm. Los fotones de mayor longitud tienen menos energía.
Un medidor ve variar la intensidad de 50 a 20 unidades al introducir una pantalla. Otro solo anota que la diferencia fue 30. ¿Determina esa diferencia por sí sola la transmisión? | No. El primer registro da T=20/50=0,40. Una caída de 100 a 70 también es 30 pero da T=0,70.
Un filtro transmite 0,10 a 320 nm y 0,50 a 380 nm. ¿Se deduce la transmisión a 350 nm sin hipótesis adicionales? | No. Entre los extremos puede existir un máximo o un mínimo. Interpolar linealmente exige un modelo adicional. `);

curso('materials--beams', `
Una regla rectangular se apoya en los extremos y se carga suavemente en el centro. La giras para que su dimensión mayor quede vertical. ¿Por qué cambia su flexión? | El segundo momento de área rectangular vale bh³/12 respecto al eje horizontal. La altura pesa al cubo, por lo que se gana rigidez al colocar vertical la dimensión mayor.
Dos probetas de igual longitud, material y apoyo tienen distinto grosor. A la misma carga y dentro del régimen lineal, A se curva el doble que B. ¿Qué relación hay entre sus rigideces a flexión? | Para el mismo montaje la flecha es inversa a EI. Por tanto B tiene el doble de rigidez a flexión que A. `, `
Para una sección rectangular I=bh³/12. ¿Cómo cambia I si la altura se duplica y la base permanece igual? | Se multiplica por 2³=8.
Mantén el área A=bh fija y duplica la altura. ¿En qué factor cambia I? | La base se reduce a la mitad. El factor total es (1/2)×2³=4.
En una viga simplemente apoyada de luz L con carga puntual central P, el momento central es PL/4. Calcula el momento para 80 N y 2 m. | 80×2/4=40 N·m.
La tensión de flexión tiene magnitud |σ|=|My|/I. Compara los puntos y=h/2 e y=−h/4 para el mismo M e I. | El primero tiene doble magnitud de tensión y está en el lado de signo contrario respecto al eje neutro.
Con E constante y sección fija, la flecha central bajo carga puntual central satisface δ=PL³/(48EI). Si L crece un 10 %, ¿por qué factor varía δ a P fijo? | Varía por 1,1³=1,331. Es un aumento del 33,1 % dentro de las hipótesis del modelo.
Una sección rectangular de base 2 cm y altura 6 cm gira 90°. Calcula I antes y después respecto al eje horizontal central. | Antes I=2×6³/12=36 cm⁴. Después I=6×2³/12=4 cm⁴. La relación es nueve. `);

curso('materials--buckling', `
En una maqueta, dos varillas de igual sección y material tienen extremos articulados y longitudes L y 1,5L. ¿Cuál alcanza antes su carga crítica en el modelo de Euler? | La larga: su carga crítica es 1/1,5²=4/9 de la corta, con los demás parámetros idénticos.
En un ensayo con una columna esbelta se observa una desviación lateral creciente mucho antes de aplastar el material. ¿Qué distingue este fenómeno del agotamiento por compresión uniforme? | El pandeo es pérdida de estabilidad de la forma recta. Depende de la longitud efectiva y de la rigidez a flexión, incluso si la tensión del material aún es relativamente baja. `, `
En Pcr=π²EI/Lef² se duplica E y se triplica Lef, manteniendo I. Calcula Pcr nueva/Pcr inicial. | El factor es 2/3²=2/9. `);

curso('materials--arches', `
En un museo se muestra una cadena colgada junto a su forma invertida. Bajo el sistema correspondiente de cargas, ¿por qué interesa la segunda forma como modelo de arco? | La cadena equilibra las cargas trabajando a tracción. Al invertir la forma y corresponder las cargas, el modelo funicular puede equilibrarlas principalmente a compresión.
Un arco de maqueta simétrico recibe un peso central de 40 N, además de su peso despreciable. ¿Qué componente vertical debe aportar cada apoyo? | Por simetría son iguales. Deben sumar 40 N, por lo que cada una vale 20 N. Esto no determina por sí solo el empuje horizontal.
Una persona afirma que un arco ideal de bloques se sostiene incluso si sus apoyos pueden separarse sin resistencia. ¿Qué fuerza está omitiendo? | El arco suele empujar lateralmente los apoyos. El equilibrio requiere una reacción horizontal o un tirante que compense ese empuje. `, `
Dos reacciones tienen componentes horizontales +H y −H y componentes verticales V cada una. Un único peso W actúa verticalmente. ¿Qué fija el equilibrio de fuerzas? | Horizontalmente H−H=0 para cualquier H. Verticalmente 2V−W=0 exige V=W/2. Faltan geometría y otras condiciones para obtener H. `);

curso('materials--cracks', `
Dos probetas ideales contienen entallas de igual profundidad; una punta es más redondeada. A igual tensión nominal, ¿en cuál predice el modelo elíptico menor tensión máxima? | En la más redondeada. Aumentar el radio de punta ρ reduce el término 2√(a/ρ) del factor de concentración.
Una galga lejos de una entalla marca 12 MPa y el factor teórico local es 2,5. ¿Qué tensión máxima predice la aproximación elástica? | 2,5×12=30 MPa. La lectura lejana representa la tensión nominal.
En una serie de muestras se multiplican por el mismo factor tanto la profundidad de la entalla como su radio de punta. ¿Cambiará el factor ideal aunque cambie la escala? | No en el modelo K=1+2√(a/ρ): la razón a/ρ sigue igual. Otras escalas materiales pueden afectar una muestra real. `, `
Para una entalla ideal K=1+2√(a/ρ). Si a/ρ=9, calcula K. | √9=3, por lo que K=1+6=7.
En el mismo modelo, una medida da K=5. Despeja ρ/a. | (K−1)/2=2=√(a/ρ). Así a/ρ=4 y ρ/a=1/4. `);

curso('materials--trusses', `
Una maqueta rectangular tiene esquinas articuladas y barras de longitud fija. Al empujarla se convierte en un paralelogramo. ¿Qué cambia al añadir una diagonal rígida? | La diagonal forma dos triángulos, cuyos lados fijan los ángulos. El mecanismo de deformación observado desaparece para una configuración no degenerada.
En una armadura plana ideal con cinco nudos y tres reacciones de apoyo independientes, se cuentan siete barras. ¿El recuento prueba por sí solo que la maqueta sea estable? | Cumple 7+3=2×5, el recuento de incógnitas y ecuaciones. Una disposición degenerada o mal conectada aún puede presentar mecanismos. `, `
En un modelo plano articulado isostático con tres reacciones independientes se espera m=2j−3. Calcula m para j=8. | m=16−3=13 barras.
Un triángulo no degenerado adquiere un nudo nuevo unido mediante dos barras no colineales a dos de sus nudos. Comprueba cómo cambian m y 2j−3. | m aumenta en dos y j en uno. Por eso 2(j+1)−3=(2j−3)+2. Se conserva la igualdad de recuento.
En un nudo sin carga ni apoyo confluyen exactamente dos barras no colineales. ¿Qué fuerzas axiales son compatibles con equilibrio? | Las dos tienen fuerza axial cero en ese estado de carga. Dos vectores no colineales solo suman cero si ambos son nulos. `);

curso('electrochem--cells', `
Un panel educativo muestra dos semipilas con potenciales estándar de reducción +0,34 V y −0,76 V. ¿Qué tensión ideal indica el voltímetro en circuito abierto en condiciones estándar si se conecta el borne positivo al cátodo? | Se reduce la semipila de +0,34 V. La tensión estándar es 0,34−(−0,76)=1,10 V.
En el dibujo de una pila, un alumno lleva los electrones por el puente salino para cerrar el circuito. ¿Cómo corregirías las flechas? | Los electrones pasan por el conductor externo del ánodo al cátodo. Los iones se mueven por el puente para compensar los cambios locales de carga. `, ``);

curso('electrochem--nernst', `
Una pantalla muestra una pila ideal a 25 °C cuya reacción transfiere dos electrones. Si el cociente de reacción Q se multiplica por diez, ¿cómo cambia E según Nernst? Usa 0,0592 V como coeficiente decimal. | ΔE=−(0,0592/2)log₁₀10=−0,0296 V.
Un laboratorio simula dos electrodos idénticos en disoluciones con la misma actividad iónica. ¿Qué voltaje ideal de concentración queda? | Cero. Las contribuciones de los dos electrodos coinciden y su diferencia de potencial es nula.
Una pila simulada marca 0,40 V cuando Q=1 a 25 °C. Una estudiante toma ese valor por E°. ¿Bajo qué interpretación se justifica? | Si Q es el cociente de actividades de la reacción escrita, log Q=0. La ecuación de Nernst da E=E° a esa temperatura.
Un cuaderno invierte la orientación de una reacción y mantiene los mismos estados químicos. ¿Cómo cambian simultáneamente Q y el potencial asociado? | El nuevo cociente es 1/Q. E° invierte su signo y el logaritmo también, por lo que E de la reacción inversa es −E.
Dos ensayos a 25 °C con n=1 tienen E₁−E₂=0,0592 V para la misma reacción. ¿Cuál de los dos tiene Q mayor y en qué factor? | E disminuye al aumentar Q. E₁−E₂=0,0592 log₁₀(Q₂/Q₁), luego Q₂/Q₁=10. `, `
Para n=2 y E°=0,1776 V a 25 °C, halla K si E=0 en equilibrio y E=E°−(0,0592/n)log₁₀Q. | log₁₀K=nE°/0,0592=6. Por tanto K=10⁶, usando actividades adimensionales. `);

curso('electrochem--corrosion', `
En un diagrama de una superficie de hierro, una zona pierde átomos en forma de Fe²⁺. ¿Es esa zona el ánodo o el cátodo del proceso de corrosión? | Es el ánodo. La semirreacción Fe→Fe²⁺+2e⁻ es una oxidación.
En una maqueta de protección catódica se interrumpe el contacto eléctrico entre el hierro y una pieza de sacrificio. ¿Por qué deja de funcionar el mecanismo previsto aun si ambos siguen mojados? | Se interrumpe el camino electrónico entre los metales. La pieza de sacrificio no puede suministrar electrones al hierro por ese circuito.
Un informe da igual masa de hierro perdida en dos láminas de áreas expuestas diferentes. ¿Qué medida compararías para estudiar la pérdida superficial media? | La pérdida de masa por unidad de área durante un mismo tiempo. Si se busca espesor medio perdido, se divide además por la densidad.
Una pieza de sacrificio registra una pérdida uniforme de 12 g en 30 días. En el mismo régimen, ¿qué pérdida media diaria indica la medida? | 12/30=0,4 g al día. Es una tasa promedio del periodo medido.
Dos muestras con igual pérdida de masa presentan, una, adelgazamiento uniforme y, la otra, cavidades profundas. ¿Basta la masa perdida para conocer la profundidad máxima? | No. La masa informa del volumen total perdido a densidad conocida, pero no de cómo se distribuye sobre la superficie.
Una chapa tiene un recubrimiento continuo que aísla el metal del agua. Otra recibe protección mediante un ánodo de sacrificio conectado. ¿En qué se diferencian los principios? | El recubrimiento actúa como barrera. El ánodo se oxida preferentemente y mantiene al metal protegido en condiciones más catódicas. `, `
Completa el número de electrones en Fe→Fe²⁺+ne⁻. | Con n=2, la carga total de la derecha es +2−2=0, igual a la del metal neutro.
Cuatro moles de electrones salen exclusivamente de Fe→Fe²⁺+2e⁻. ¿Cuántos moles de hierro se oxidan? | Cada mol de Fe aporta dos moles de electrones. Se oxidan 4/2=2 mol de Fe.
Una corriente de corrosión ideal constante vale 5 mA durante 200 s. Calcula la carga transferida. | Q=It=0,005×200=1 C.
Dos muestras del mismo metal pierden el mismo volumen. Las áreas expuestas son A y 3A. Compara los espesores medios perdidos si la pérdida se reparte uniformemente. | El espesor es volumen/área. El de la segunda es un tercio del de la primera.
Una semirreacción catódica consume cuatro electrones por evento y una anódica libera dos. ¿Cuántos eventos anódicos compensan tres catódicos? | Se consumen 3×4=12 electrones. Hacen falta 12/2=6 eventos anódicos.
Una lámina pasa de 52,4 a 51,8 g tras retirar los productos de corrosión, sin retirar metal sano. Calcula la pérdida porcentual sobre la masa inicial. | Se pierden 0,6 g. La fracción es 0,6/52,4≈0,01145, cerca del 1,15 %.
Explica por qué el signo de una semirreacción no basta para deducir una velocidad de corrosión. | La tendencia termodinámica y el potencial indican direcciones favorables bajo unas condiciones. La rapidez depende además de cinética, transporte y estado de la superficie. `);

curso('electrochem--fuelcells', `
Una pila de combustible entrega 120 J eléctricos por cada 200 J de energía química de entrada, referida a la misma base térmica. ¿Cuál es la eficiencia observada? | 120/200=0,60, el 60 %. El cociente utiliza energía útil y entrada para el mismo intervalo. `, `
En la reacción global 2H₂+O₂→2H₂O de una pila ideal, cada H₂ cede dos electrones. ¿Cuántos moles de electrones pasan por el circuito por mol de O₂ consumido? | Cada mol de O₂ reacciona con dos moles de H₂. Pasan cuatro moles de electrones. `);

curso('digital--gates', ``, `
Compara las expresiones NO(A O B) y (NO A) Y (NO B) evaluando (A,B) en el orden 00, 01, 10, 11. | Las dos producen 1, 0, 0, 0. Solo son verdaderas cuando ambas entradas son falsas. `);

curso('digital--adders', `
En un marcador de un bit se suman dos impulsos con valor 1. ¿Qué indican el bit de suma y el de acarreo de un medio sumador? | 1+1=10₂: suma 0 y acarreo 1.
Una etapa de una calculadora recibe A=1, B=0 y un acarreo entrante de 1. ¿Qué dos bits entrega? | El total es dos. Emite suma 0 y acarreo 1.
Un contador de tres bits marca 111. Se incrementa en una unidad sin añadir otra casilla. ¿Qué muestran las casillas y qué ocurre con el acarreo final? | La suma completa es 1000₂. Las tres casillas muestran 000 y sale un acarreo 1.
Una calculadora binaria suma 0101 y 0011. ¿En qué columnas se produce acarreo, contando desde la derecha? | En las tres primeras. Los totales son 2, 2 y 2 al incluir los acarreos entrantes, y la cuarta recibe 1. El resultado es 1000.
En un modelo de acarreo en cascada, cada etapa tarda 2 ns en pasar el acarreo a la siguiente. ¿Cuánto tarda en atravesar seis etapas si se propaga por todas? | Seis retardos sucesivos dan 12 ns según este modelo. `, `
Si S es el bit de suma y C el acarreo de salida de un sumador completo, demuestra A+B+Cin=S+2C para entradas binarias. | El total puede ser 0, 1, 2 o 3. S es su resto al dividir entre dos y C su cociente entero, lo que da la identidad en los cuatro casos. `);

curso('digital--memory', ``, `
Un biestable D copia D en cada flanco ascendente y conserva Q entre flancos. Parte de Q=0. Los valores muestreados son 1, 1 y 0. ¿Qué secuencia de Q se observa justo después de los tres flancos? | 1, 1, 0. Los cambios de D entre flancos no alteran Q en el modelo ideal. `);

curso('digital--select', `
Un panel escoge uno de ocho sensores mediante líneas binarias de selección. ¿Cuántas líneas hacen falta como mínimo? | Tres. Con dos solo se distinguen cuatro índices y con tres se distinguen ocho.
Un selector usa el orden de índices 00, 01, 10, 11 para cuatro entradas (0, 1, 1, 0). Si la selección cambia de 01 a 10, ¿cambia la salida? | No. Aunque se seleccionan entradas distintas, las dos contienen 1.
Un ascensor compara los números binarios sin signo 0111 y 1000 para decidir cuál piso tiene el número mayor. ¿Qué bit basta en este par? | El bit más significativo es 0 frente a 1. Por eso 1000 es mayor con independencia de los demás bits.
Un lector compara dos códigos de cuatro bits mediante cuatro XNOR. Tres indican igualdad y uno diferencia. ¿Qué debe entregar la puerta que decide si los códigos coinciden por completo? | Debe entregar 0. Se aplica una AND a las cuatro igualdades y basta una discrepancia para romper la igualdad total. `, `
Expresa la salida de un multiplexor 2:1 con datos a,b y selector s, donde s=0 elige a. | La salida es (NO s Y a) O (s Y b). En cada valor de s solo uno de los dos términos puede pasar.
Un multiplexor con tres bits de selección dispone de seis entradas válidas, indexadas de 0 a 5. ¿Cuántos códigos quedan sin entrada válida? | Ocho códigos posibles menos seis válidos dejan dos: 110 y 111.
Para palabras binarias sin signo de igual longitud, demuestra que el primer bit distinto desde la izquierda determina el orden. | El bit de peso 2ᵏ supera la suma máxima de todos los pesos posteriores, 2ᵏ−1. Ninguna combinación de bits menores puede invertir la diferencia. `);

curso('digital--seven-segment', `
Un reloj forma el 8 encendiendo sus siete segmentos. Para mostrar un 0 apaga solo la barra central. Si al pedir un 8 siempre se ve 0, ¿qué avería es compatible con esa observación? | Que la barra central no se encienda. También podría fallar su señal de control, así que la observación no identifica por sí sola el componente averiado.
Una cartelera usa dos dígitos de siete segmentos sin punto decimal. Para mostrar 11 se encienden dos segmentos por dígito. ¿Cuántos segmentos del conjunto permanecen apagados? | Hay 14 en total y cuatro encendidos. Quedan diez apagados. `, `
Un patrón de siete segmentos independientes es una palabra de siete bits. ¿Cuántos patrones posibles hay, incluido el vacío? | Hay 2⁷=128 patrones.
Dos patrones son 1111111 y 1111110 en el mismo orden de segmentos. Calcula su distancia de Hamming. | Solo difieren en el último bit. La distancia es 1.
Un dígito BCD recibe 4 bits. ¿Cuántas entradas no representan cifras decimales de 0 a 9? | Hay 16 combinaciones y diez cifras válidas. Sobran seis combinaciones.
Si se invierte la polaridad de los siete controles de activo en alto a activo en bajo, ¿qué patrón sustituye a 1011000 para encender exactamente los mismos segmentos? | Se complementa cada bit en su misma posición. El patrón nuevo es 0100111. `);

curso('computability--machines', `
Un museo presenta un lector que repite la regla «si ves un 1, avanza; si ves blanco, detente». La cinta empieza con tres unos seguidos de un blanco y el cabezal está en el primero. ¿Dónde termina? | Avanza tres casillas, una por cada 1. Se detiene en el blanco a la derecha del bloque.
Un autómata solo tiene en cuenta su estado actual y el símbolo que lee. Dos visitas al mismo símbolo producen acciones diferentes. ¿Es incompatible con el determinismo? | No necesariamente. Si los estados internos son distintos, las reglas aplicables pueden ser diferentes. El determinismo exige igual acción para el mismo par estado–símbolo. `, ``);

curso('computability--programming', `
Un juguete de cinta tiene un estado que reemplaza cada 0 por 1 y avanza a la derecha. Se detiene al leer el primer 1, sin cambiarlo. Empieza en el primer símbolo de 0010. ¿Qué cinta deja? | Convierte los dos primeros ceros y se detiene en el tercer símbolo, que ya era 1. El segmento queda 1110. `, ``);

curso('computability--halting', `
Una simulación no ha terminado tras mil pasos. ¿Qué información faltaría para convertir el corte de tiempo en una prueba de que jamás termina? | Haría falta una razón matemática adicional, por ejemplo una configuración completa repetida en una máquina determinista o una cota demostrada para esa clase de programas. El tiempo agotado por sí solo no basta.
Un curso solo permite programas que recorren una lista finita con un bucle de longitud fijada por el tamaño de la lista, y cuyo cuerpo siempre acaba. ¿Puede garantizarse terminación en esa clase? | Sí. Hay un número finito de iteraciones y cada una acaba. La indecidibilidad general no impide resolver un subconjunto restringido.
Una estudiante registra dos momentos de una máquina determinista con idéntico estado, idéntica cinta completa e idéntica posición del cabezal, sin que se haya detenido entre ellos. ¿Qué puede concluir? | Al repetirse la configuración completa, vuelve a repetirse el mismo tramo de ejecución. La trayectoria seguirá en ese ciclo.
Un verificador responde «termina» en cuanto ve terminar el programa probado y sigue simulando en caso contrario. ¿Es un decisor del problema de la detención? | Reconoce los casos que terminan. Para ser decisor tendría que acabar también con una respuesta correcta en cada caso que no termina. `, ``);

curso('computability--beaver', `
En un concurso se premia al programa que deja más unos al detenerse sobre una cinta inicialmente en blanco. Una máquina deja 12 unos pero nunca se detiene. ¿Entra ese resultado en el récord? | No. La competición definida exige detenerse. Una configuración intermedia de una máquina que sigue ejecutándose no cuenta como resultado final.
Una participante exhibe una máquina admisible que se detiene con 9 unos. ¿Qué tipo de cota aporta sobre el máximo de su categoría? | Una cota inferior de 9. Para fijar el máximo falta demostrar que ninguna máquina admisible que termine logra más.
Dos categorías usan como máximo n y como máximo n+1 estados, con las demás reglas idénticas. ¿Puede ser menor el récord en la segunda? | No. Todas las máquinas admitidas en la primera también son participantes válidas en la segunda.
En una edición se premian pasos antes de detenerse y en otra se premian unos finales. Una máquina tarda más que otra y deja menos unos. ¿Es contradictorio? | No. Son dos objetivos distintos. Dar muchos pasos puede incluir lecturas y borrados que no aumentan el número final de unos.
Un club examina todas las tablas de transición de una categoría finita. Algunas simulaciones siguen activas cuando acaba la reunión. ¿Ha bastado la enumeración para certificar el récord? | No. Enumerar una lista finita de máquinas no decide automáticamente cuáles de las ejecuciones restantes terminarán ni qué resultado tendrán. `, ``);

curso('computability--automata', `
Un lector de billetes debe recordar si ha visto un número par o impar de marcas rojas. Las marcas azules no cuentan. ¿Qué hace con una marca de cada color desde el estado par? | La roja cambia a impar. La azul conserva el estado. El orden de esas dos marcas no cambia el resultado.
Una cerradura didáctica acepta las cadenas binarias que terminan en 1. ¿Necesita recordar todos los dígitos de una cadena larga? | Basta mantener si el último dígito leído es 1. Un nuevo símbolo reemplaza ese dato y se rechaza la cadena vacía.
Un clasificador cíclico de tres estados avanza con cada ficha y empieza en 0. Un lote tiene ocho fichas. ¿Qué estado anuncia al terminar? | Recorre 0,1,2 y vuelve a 0 por cada tres fichas. Como 8 deja resto 2, termina en el estado 2. `, `
Un DFA tiene una transición por cada combinación de su estado y el símbolo. ¿Cuántas entradas de tabla necesita con cinco estados y un alfabeto de tres símbolos? | Hay 5×3=15 pares estado–símbolo.
Prueba que reconocer la paridad del número de unos requiere al menos dos estados en un autómata que acepte exactamente las cadenas con paridad par. | La cadena vacía se acepta y la cadena 1 se rechaza. Si ambas dejaran el mismo estado, tendrían la misma decisión final. Dos estados, par e impar, además bastan. `);

curso('algorithms--sorting', `
Un archivo ordena por apellido y quiere mantener el orden de llegada de quienes tengan el mismo apellido. ¿Qué propiedad debe tener el método de ordenación? | Estabilidad: cuando las claves empatan, debe conservarse el orden relativo previo de los registros.
Una bibliotecaria combina dos listas ya ordenadas, [2,6,9] y [1,5,8], tomando siempre la menor cabecera. ¿Qué lista resulta y cuántas comparaciones entre cabeceras realiza? | Obtiene [1,2,5,6,8,9]. Compara 2/1, 2/5, 6/5, 6/8 y 9/8. La última entrada se copia sin otra comparación.
Un encargado dispone las tarjetas [4,1,3,2] y hace una pasada de burbuja de izquierda a derecha, intercambiando vecinos si están invertidos. ¿Qué queda? | Los intercambios dejan sucesivamente [1,4,3,2], [1,3,4,2] y [1,3,2,4]. El máximo ya ha llegado al extremo derecho.
Una tienda añade la tarjeta 5 a un fichero ya ordenado [1,3,6,8]. En una inserción desde el final, ¿qué tarjetas se desplazan a la derecha? | Se desplazan 8 y 6. El 5 se sitúa después de 3 y antes de 6.
Tres cajas tienen pesos distintos. Una balanza de comparación solo dice cuál de dos pesa más. ¿Bastan dos pesadas en el peor caso para ordenar las tres? | Hay 3!=6 órdenes posibles y dos comparaciones binarias distinguen como máximo cuatro resultados diferentes. Hace falta una tercera en algún caso.
En un catálogo se ordenan primero las fichas por nombre y después se hace una ordenación estable por año. ¿Qué orden queda dentro de un mismo año? | El orden por nombre de la primera pasada, porque la segunda conserva la posición relativa de las fichas con el mismo año. `, ``);

curso('algorithms--paths', `
Un plano da tiempos A–B=3, B–D=8, A–C=5 y C–D=4 minutos, con solo esas calles bidireccionales. ¿Qué ruta es más rápida de A a D? | Por C son 5+4=9 minutos y por B son 3+8=11. La conexión con el primer tramo más corto no gana en total.
Un repartidor puede llegar en 7 minutos a Q y hay un trayecto Q→R de 2 minutos. La mejor marca conocida para R era 12. ¿Cómo se actualiza al explorar Q? | La ruta por Q cuesta 9, menor que 12. La nueva marca para R es 9 y su predecesor conocido pasa a ser Q.
Una red contiene un enlace directo A→D de coste 9 y otro recorrido A→B→D de costes 4 y 5. ¿Determina el coste mínimo cuál ruta debe imprimirse? | No. Ambas suman 9 y, si son las únicas opciones, ambas son óptimas. Para imprimir solo una se necesita una regla de desempate. `, `
Una etiqueta d(v)=8 y un arco v→w de peso 3 alcanzan un nodo con etiqueta d(w)=10. Aplica la relajación. | min(10,8+3)=10. El arco no ofrece una mejora.
En una ruta de pesos no negativos reemplazas un tramo de coste 7 por otro entre los mismos extremos de coste 4. ¿Cómo cambia la longitud del recorrido concatenado? | Se reduce en 3, porque el resto de los tramos conserva su peso.
En un grafo sin aristas negativas, ¿por qué se puede quitar un ciclo de un recorrido sin aumentar su coste? | El ciclo empieza y termina en el mismo nodo y su peso es una suma no negativa. Suprimirlo conserva los extremos y resta ese peso.
Una distancia mínima entre A y C vale 8 y existe B→C de coste 3. Si A→B es alcanzable, ¿qué cota inferior tienes para la distancia mínima A→B? | La desigualdad triangular da 8≤d(A,B)+3. Por tanto d(A,B)≥5.
En un grafo dirigido solo hay A→B con coste 4 y B→C con coste 1. ¿Cuál es la distancia de C a A? | No hay recorrido dirigido desde C hacia A. Se representa por infinito, aunque de A a C sí haya una ruta de coste 5.
Hay arcos S→A de 2, S→B de 5 y B→A de −4. ¿Por qué sería incorrecto declarar definitiva la distancia a A al ver primero la etiqueta 2? | La ruta S→B→A suma 1. El ejemplo muestra por qué la justificación de Dijkstra exige pesos no negativos. `);

curso('crypto--otp', `
En un juego de transparencias binarias se combinan el mensaje 1010 y la clave 0110 con XOR. ¿Qué recibe el compañero y cómo recupera el mensaje? | Recibe 1100. Al aplicar XOR otra vez con 0110 recupera 1010 porque cada bit de la clave se cancela consigo mismo.
Un taller quiere aplicar el modelo de libreta de un solo uso a un mensaje de cinco bits con clave uniforme independiente. ¿Cuántas claves posibles de la longitud requerida hay? | Hay 2⁵=32 claves equiprobables. Hace falta una clave de cinco bits para ese mensaje.
Una tarjeta didáctica muestra cifrado 0 para un mensaje de un bit con clave uniforme e independiente. Si ambos mensajes eran igual de probables, ¿ha pasado a ser más probable alguno? | No. Cero puede proceder de mensaje 0 con clave 0 o de mensaje 1 con clave 1. Ambos generan ese cifrado con probabilidad 1/2. `, `
Para palabras binarias de igual longitud prueba que (m XOR k) XOR k=m. | En cada posición, sumar el bit k dos veces módulo dos añade 0. El resultado coincide bit a bit con m. `);

curso('crypto--diffiehellman', `
Dos estudiantes ilustran Diffie–Hellman módulo 11 con base 2. Ana elige el exponente 3 y Bruno el 4. ¿Qué valores públicos escriben en la pizarra? | Ana escribe 2³ mod 11=8. Bruno escribe 2⁴ mod 11=5. Son valores de juguete para practicar aritmética modular.
En una maqueta de intercambio modular un alumno calcula (gᵃ)ᵇ y otro (gᵇ)ᵃ, ambos módulo p. ¿Por qué coinciden sus resultados sin que intercambien los exponentes? | Ambos términos son g elevado a ab módulo p, dado que ab=ba. Las potencias públicas permiten formar las dos expresiones. `, ``);

curso('crypto--rsa', `
Una exposición usa RSA de juguete con módulo 33 y exponente público 3. ¿Qué valor asigna al mensaje numérico 4? | 4³=64 y el resto de dividir por 33 es 31. El valor mostrado es 31.
En una ficha aparecen p=5 y q=11. ¿Cuántos residuos de 0 a 54 son coprimos con el producto pq? | Como son primos distintos, φ(55)=(5−1)(11−1)=40.
Una alumna dispone de φ(n)=40 y quiere elegir entre los exponentes públicos 6 y 7 en el modelo elemental. ¿Cuál admite inverso módulo 40? | El 7, porque mcd(7,40)=1. El 6 comparte el factor 2 con 40.
En un juego se proponen e=3 y d=7 cuando φ(n)=20. ¿Satisfacen la condición elemental para el par de exponentes? | Sí. ed=21 y 21 deja resto 1 al dividir por 20. `, ``);

curso('crypto--signatures', `
Una editorial publica un documento firmado. Una lectora posee la clave pública auténtica de la editorial. ¿Qué dos elementos además de esa clave necesita para comprobar la firma? | El documento exacto y la firma que lo acompaña. El verificador comprueba la correspondencia según el esquema.
Un museo verifica una firma válida en un catálogo histórico y afirma que todas sus afirmaciones son verdaderas. ¿Se sigue esa conclusión de la firma? | No. La firma vincula los datos con una clave, bajo los supuestos del sistema. La verdad del contenido se evalúa por separado.
Un archivo desea que cualquiera compruebe el origen de un boletín público y que cualquiera pueda leerlo. ¿Qué objetivo cubre firmarlo y cuál no exige el encargo? | La firma aporta verificación de autoría asociada a la clave y de integridad. El boletín público no necesita confidencialidad. `, `
En un esquema con verificación V(pk,m,s), la propiedad de corrección exige V(pk,m,Firmar(sk,m))=verdadero para claves emparejadas. ¿Asegura esta igualdad por sí sola que las firmas sean infalsificables? | No. Un verificador que aceptara cualquier firma también cumpliría esa igualdad para las firmas honestas. La seguridad exige condiciones adicionales. `);

curso('optimization--simplex', `
Un taller fabrica x e y artículos con x+y≤6, x≤4, x,y≥0. Gana 3x+2y. ¿Qué vértice da el máximo? | Los vértices son (0,0), (4,0), (4,2) y (0,6), con valores 0,12,16,12. Gana (4,2).
Una cooperativa aprovecha 8 horas de un recurso que tenía 10 disponibles. ¿Qué representa la variable de holgura en esa restricción? | Las 2 horas sin utilizar. Al escribir consumo+s=10 con s≥0 se obtiene s=2.
En una planificación, la función objetivo es x+y y el único límite además de no negatividad es x+y≤9. ¿Puede un método de vértices devolver una solución óptima aunque haya muchas? | Sí. Tanto (9,0) como (0,9) son vértices óptimos y todos los puntos del segmento entre ellos también alcanzan 9.
Una tabla de un modelo permite aumentar producción y beneficio sin que se agote ningún recurso en esa dirección. ¿Qué estado del modelo debe investigarse? | Si la dirección es factible para cualquier aumento y mejora indefinidamente el objetivo, el problema es no acotado. Puede faltar una restricción en la formulación. `, `
Introduce una holgura en 3x+2y≤12. ¿Qué valor toma en (2,1)? | 3x+2y+s=12 con s≥0. En (2,1), s=12−8=4.
En una iteración, dos restricciones limitan el aumento t≥0 mediante 2t≤8 y 3t≤9. ¿Qué restricción se vuelve activa primero? | Los máximos son 4 y 3. La segunda se activa en t=3.
Una arista factible se parametriza como (x,y)=(1+t,4−2t), 0≤t≤2. Para Z=5x+2y, ¿conviene aumentar t? | Z=5+5t+8−4t=13+t. Mejora al aumentar t y llega a 15 en t=2. `);

curso('optimization--assignment', `
Dos personas deben cubrir dos tareas, una cada una. Ana tarda 2 y 5 horas respectivamente; Luis, 3 y 8. ¿Qué reparto minimiza la suma? | Ana en la segunda y Luis en la primera suman 5+3=8 horas. El reparto inverso suma 2+8=10.
En una matriz de costes de asignación, todos los valores de la fila de un técnico bajan en 4. Si cada técnico recibe exactamente una tarea, ¿cambia el reparto óptimo? | Todos los repartos bajan su coste total en 4. Se conserva el conjunto de repartos óptimos.
Tres voluntarios deben cubrir tres puestos distintos. Alicia solo puede cubrir recepción y Bruno también solo puede cubrir recepción. Carla puede cubrir cualquiera. ¿Existe una asignación completa? | No. Los dos primeros compiten por un único puesto, así que no pueden recibir uno distinto cada uno. `, `
¿Cuántas matrices de permutación 3×3 tienen exactamente un 1 por fila y por columna? | Hay tres opciones para la primera fila, dos para la segunda y una para la tercera: 3!=6. `);

curso('puzzles--backwards', ``, `
Una máquina suma 7 y después duplica. Si la salida es 34, reconstruye la entrada y compruébala. | Primero divide 34 por 2 para obtener 17 y después resta 7. La entrada es 10 y (10+7)×2=34.
Una regla eleva un entero al cuadrado y resta 1. La salida es 24. ¿Puede el razonamiento inverso identificar un único entero? | El cuadrado era 25. Tanto 5 como −5 lo producen. Haría falta una condición de signo.
Después de retirar la mitad de una colección y regalar tres objetos quedan nueve. Escribe la cadena inversa y explica por qué el orden importa. | Antes de regalar había 9+3=12 y al inicio 24. Cada paso deshace la última operación pendiente. Duplicar 9 antes de sumar 3 no invierte el proceso. `);

curso('puzzles--crossings', `
Una barca lleva como máximo a dos personas y siempre necesita a alguien a bordo. Tres personas pueden remar. ¿Cuál es el mínimo de cruces para pasarlas a la otra orilla? | Van dos, vuelve una y pasan las dos restantes. Un solo viaje no alcanza y hace falta al menos un retorno, así que tres cruces es el mínimo.
Una pastora transporta un lobo, una cabra y una col; puede llevar solo un pasajero u objeto por viaje. Sin ella no pueden quedar juntos lobo y cabra ni cabra y col. ¿Por qué debe empezar por la cabra? | Si lleva el lobo, deja juntos cabra y col. Si lleva la col, deja lobo y cabra. Llevar la cabra deja juntos lobo y col, una pareja permitida.
Dos niños pueden cruzar juntos en una barca. Un adulto solo puede viajar solo; no caben adulto y niño juntos. ¿Cómo pasa un adulto conservando al final a ambos niños y la barca en la orilla inicial? | Cruzan los dos niños, vuelve uno, cruza el adulto y vuelve el niño que había quedado en la otra orilla. El adulto queda al otro lado tras cuatro viajes.
En un puente nocturno deben cruzar dos personas con una lámpara. Caminan en 3 y 7 minutos y pueden cruzar juntas al ritmo más lento. Si nadie más queda atrás, ¿qué cuesta terminar? | Un viaje conjunto tarda 7 minutos. La lámpara puede quedarse al otro lado, por lo que no se paga retorno. `, `
Representa una situación mediante las orillas de la persona, el lobo, la cabra y la col. Antes de excluir incompatibilidades, ¿cuántas cuádruplas binarias hay? | Cada uno tiene dos posiciones posibles. Hay 2⁴=16 configuraciones.
En un acertijo de barca, cada cruce cambia de orilla la embarcación. Si empieza a la izquierda y termina a la derecha, demuestra que el número de cruces es impar. | Cada pareja de cruces devuelve la barca a su orilla anterior. Llegar a la opuesta requiere una pareja de viajes repetida cierto número de veces más un cruce.
Un grafo finito representa configuraciones legales y cada arista corresponde a un cruce de igual coste. ¿Qué certifica que un recorrido encontrado por búsqueda en anchura sea mínimo? | Las capas se exploran por número creciente de aristas desde el origen. La primera capa que alcanza la meta determina el mínimo número de cruces. `);

curso('semiconductors--transistors', `
En un inversor CMOS ideal, la entrada cambia de nivel bajo a alto. ¿Qué sucede con la conexión de salida hacia alimentación y masa? | El pMOS superior deja de conducir y el nMOS inferior conduce. La salida pasa a nivel bajo.
Dos interruptores controlados se ponen en serie entre una salida y masa. ¿Cuándo existe camino a masa si cada interruptor conduce cuando su señal vale 1? | Solo cuando ambas señales son 1. Un solo interruptor abierto rompe el camino en serie.
Un dibujo trata el transistor como interruptor ideal para construir lógica. ¿Qué efecto real se pierde si se supone que cambia de estado instantáneamente? | Se pierde el retardo asociado, entre otras cosas, a cargar y descargar capacitancias. Cambiar una entrada no actualiza inmediatamente todos los nodos reales. `, `
En el modelo de canal n de enriquecimiento, la condición idealizada es VGS>Vth para conducir. Con Vth=1 V, VG=2,5 V y VS=2 V, ¿se cumple? | VGS=2,5−2=0,5 V, menor que 1 V. No se cumple el umbral del modelo.
Una red descarga una salida si A O B es 1 y, en los demás casos, la salida está conectada a nivel alto. ¿Qué función lógica implementa? | La salida solo vale 1 si A=B=0. Implementa NOR, es decir, NO(A O B). `);

curso('semiconductors--moore', `
Una exposición supone una duplicación ideal del número de transistores cada dos años. Parte de 20 millones. ¿Qué predeciría seis años después? | Tres duplicaciones dan 20×2³=160 millones. Es una extrapolación del supuesto.
Dos generaciones de chips duplican los transistores pero también duplican el área del chip. ¿Qué ha pasado con la densidad media? | Se conserva: tanto el número de transistores como el área se duplican, así que su cociente no cambia. `, `
Para N(t)=N₀·2^(t/T), despeja el tiempo necesario para alcanzar 5N₀. | 2^(t/T)=5 implica t=T log₂5≈2,322T.
Si N pasa de 4 a 32 millones en 9 años bajo crecimiento exponencial constante, estima el tiempo de duplicación. | El factor es 8=2³. Tres duplicaciones en 9 años dan 3 años por duplicación.
Un modelo predice N(t+T)=2N(t). ¿Implica también que la frecuencia de reloj se duplique cada T? | No. La ecuación solo se refiere a N. La frecuencia depende de otras limitaciones y no es una variable de esa relación. `);

curso('grid--safety', `
En un simulador, por el conductor de ida circulan 2,000 A y por el de retorno 1,985 A. ¿Qué desequilibrio muestra el instrumento? | La diferencia es 0,015 A, es decir, 15 mA. El simulador indica que parte de la corriente sigue otro camino.
En un diagrama escolar, un dispositivo compara la corriente que entra y sale y otro vigila una corriente excesiva. ¿Están buscando necesariamente la misma anomalía? | No. Un desequilibrio indica corriente por una vía distinta del retorno medido. Una sobrecorriente puede circular enteramente por el camino previsto y aun así ser excesiva.
Un fusible aparece abierto en el esquema de un circuito en serie que alimenta una lámpara. ¿Qué predice el modelo ideal sobre la lámpara? | La trayectoria queda interrumpida y la corriente cae a cero, por lo que la lámpara se apaga. `, ``);

curso('grid--ev-charging', `
Una estación entrega 7 kW constantes durante 3 horas. Si el 90 % de la energía entregada queda en la batería, ¿cuántos kWh se almacenan? | La estación entrega 21 kWh y se almacenan 0,9×21=18,9 kWh.
Una flota reparte 18 kW a partes iguales entre tres coches que admiten esa potencia, sin pérdidas. ¿Cuánto tarda cada uno en recibir 12 kWh? | Cada coche recibe 6 kW. El tiempo es 12/6=2 horas. `, `
Una batería utilizable de 60 kWh pasa del 25 % al 70 %. Halla el incremento de energía. | El aumento es 0,45×60=27 kWh.
Se cargan 8 kWh a 4 kW y luego 8 kWh a 2 kW. Calcula la potencia media sobre todo el tiempo. | Los tramos tardan 2 y 4 horas. La media temporal es 16/6≈2,67 kW.
Para almacenar E con potencia de entrada P y eficiencia constante η, despeja t y especifica unidades compatibles. | E=ηPt da t=E/(ηP). Si E está en kWh y P en kW, t sale en horas.
La potencia máxima escrita en el cargador es 50 kW. ¿Es E/50 una cota inferior o superior del tiempo de recibir E kWh si solo sabes que la potencia nunca supera ese máximo? | Inferior. La energía recibida es la integral de la potencia y no puede superar 50t, de donde t≥E/50. `);

curso('games--mixed', `
En un juego de adivinar cara o cruz, quien acierta gana 1 y quien falla pierde 1. Si una persona elige cara con probabilidad 0,7, ¿qué ganancia esperada ofrece adivinar siempre cara? | 0,7×1+0,3×(−1)=0,4 por ronda.
Un equipo reparte sus jugadas entre izquierda y derecha. Frente a un tipo de defensa obtiene ganancia esperada 4p al ir a izquierda con probabilidad p y frente al otro obtiene 2(1−p). ¿Qué mezcla iguala las dos garantías? | Resuelve 4p=2−2p. Sale p=1/3 y ambos pagos esperados valen 4/3.
Una jugadora anuncia que alternará A,B,A,B con seguridad. Otra lanza una moneda nueva en cada ronda para elegir A o B. ¿Qué diferencia importa si el rival observa el historial? | La secuencia alternada es predecible a partir de su patrón. La mezcla independiente conserva la misma incertidumbre condicional en cada ronda. `, `
Una mezcla usa A con probabilidad 1/4 y B con 3/4. Sus pagos contra una respuesta fija son −2 y 6. Halla la esperanza. | (1/4)(−2)+(3/4)6=−0,5+4,5=4. `);

curso('games--repeated', `
Dos comercios simulan una relación repetida. Colaborar hoy rinde 3, romper el acuerdo rinde 5 hoy y provoca una pérdida futura descontada de 3 respecto de seguir colaborando. ¿Compensa la desviación en este cálculo? | La ganancia inmediata adicional es 2 y el coste futuro es 3. La desviación reduce el valor en 1.
En un torneo, la estrategia «copia la jugada anterior del rival» empieza cooperando. El rival juega C, D, C en las tres primeras rondas. ¿Qué juega la estrategia en las cuatro primeras? | C, C, D, C. La primera jugada es fija y las demás reproducen la acción rival con una ronda de retraso. `, `
Una cooperación paga 2 por ronda indefinidamente con descuento δ=0,5. Calcula el valor presente comenzando hoy. | 2+1+0,5+…=2/(1−0,5)=4.
Un beneficio adicional presente de 1 se compara con una pérdida de 2 exactamente una ronda después. ¿Para qué δ en [0,1] pesa al menos tanto la pérdida descontada? | 2δ≥1 equivale a δ≥1/2. `);

curso('nuclear--nucleus', `
Una cartela del museo marca carbono-13 y da Z=6. ¿Cuántos protones y neutrones contiene su núcleo? | Contiene 6 protones y 13−6=7 neutrones.
Dos fichas describen núcleos con 8 protones cada uno y 8 o 10 neutrones. ¿Pertenecen al mismo elemento? | Sí. Z=8 identifica al oxígeno. Sus números másicos son 16 y 18, de modo que son isótopos distintos.
Una ilustración muestra un átomo neutro que pierde un electrón mientras su núcleo permanece intacto. ¿Cambia el elemento o solo su carga? | Cambia la carga neta a +1 en unidades elementales. El elemento queda determinado por los protones del núcleo, que permanecen iguales. `, ``);

curso('nuclear--radiation', `
Una exposición muestra la emisión alfa de un núcleo con A=210 y Z=84. ¿Qué números corresponden al núcleo hijo? | La partícula alfa lleva A=4 y Z=2. El hijo tiene A=206 y Z=82.
Una ficha de desintegración beta menos parte de carbono-14 con Z=6. ¿Qué ocurre con la composición nuclear? | Un neutrón se convierte en protón con emisión de un electrón y un antineutrino. El número másico queda en 14 y Z pasa a 7.
Un panel muestra que un núcleo emite un fotón gamma sin cambiar ni Z ni A. ¿Qué cambia en el núcleo? | Pasa a un estado nuclear de menor energía. El fotón transporta energía y momento.
Un detector de demostración registra 260 cuentas durante un intervalo. Sin muestra, en otro intervalo igual registra 40. ¿Qué cuenta neta se estima si el fondo se mantiene? | Se estima 260−40=220 cuentas atribuibles a la muestra. Es una corrección estadística por fondo. `, ``);

curso('nuclear--half-life', ``, `
Una muestra grande conserva en promedio el 12,5 % de los núcleos iniciales tras 18 horas. En el modelo exponencial, calcula la semivida. | 0,125=1/8=(1/2)³. Han transcurrido tres semividas, así que cada una dura 6 horas. `);

curso('probability--monty-hall', `
En un concurso con cuatro puertas, eliges una. El presentador conoce el premio y siempre abre dos puertas perdedoras que no elegiste, dejando otra cerrada. ¿Qué probabilidad de ganar tiene cambiar siempre a la restante? | Ganas exactamente cuando tu primera elección era incorrecta, lo que ocurre con probabilidad 3/4.
En el concurso clásico de tres puertas se preparan 300 rondas independientes con premio uniformemente repartido y presentador informado que siempre ofrece el cambio. ¿Cuántas victorias se esperan para quien cambia siempre? | El cambio gana con probabilidad 2/3 por partida. Se esperan 300×2/3=200 victorias, aunque el total observado fluctúa. `, `
En el juego clásico, una participante cambia con probabilidad p independientemente de las puertas y del presentador. Expresa su probabilidad de ganar. | Permanecer gana con 1/3 y cambiar con 2/3. El total es (1−p)/3+2p/3=(1+p)/3.
Elige la puerta 1. Un presentador desinformado abre al azar una de las otras dos y la que abre resulta vacía. Calcula la probabilidad condicional de que el premio esté en la puerta 1. | Si el premio está en 1 siempre abre una vacía. Si no, abre una vacía con probabilidad 1/2. Por Bayes, (1/3)/[(1/3)+(2/3)(1/2)]=1/2. El protocolo es distinto del de Monty informado. `);

curso('probability--streaks', `
Una moneda justa e independiente da cinco caras seguidas. Una espectadora apuesta a cruz porque «ya toca». ¿Qué probabilidad de victoria tiene su apuesta a la siguiente tirada? | 1/2. Las cinco tiradas anteriores no alteran la distribución de la siguiente bajo independencia. `, `
En cuatro lanzamientos justos, ¿cuál es la probabilidad de cuatro resultados idénticos? | De las 16 secuencias equiprobables sirven CCCC y XXXX, así que la probabilidad es 2/16=1/8. `);

curso('navigation--latitude', `
Una navegante en el hemisferio norte observa la estrella polar a 37° sobre un horizonte ideal. En la aproximación de que coincide con el polo celeste, ¿qué latitud estima? | Aproximadamente 37° N, porque la altura del polo sobre el horizonte coincide con la latitud.
Una viajera mide alturas de la Polar de 42° y 46° en dos puertos. En el modelo ideal, ¿qué cambio de latitud indica y revela también el cambio de longitud? | Indica un desplazamiento de 4° de latitud hacia el norte. Las alturas por sí solas no fijan la diferencia de longitud. `, `
En el ecuador, ¿qué altura ideal alcanza el polo celeste norte? ¿Y en el polo norte geográfico? | 0° en el ecuador y 90° en el polo norte.
Al mediodía local de un equinoccio, el Sol culmina a 58° en un punto conocido del hemisferio sur. Despreciando refracción, halla la latitud. | La distancia cenital es 90°−58°=32°. En el equinoccio coincide con el valor absoluto de la latitud. El lugar está a 32° S.
En el modelo h=90°−|φ−δ| se miden h=80° y declinación solar δ=15°. ¿Qué latitudes son compatibles sin conocer el lado del cenit? | |φ−15°|=10° da φ=5° o 25°, ambas al norte. `);

curso('weather--forecasting', ``, `
Un modelo ideal de error duplica la diferencia inicial cada dos días. Si parte de 0,5 unidades, ¿cuánto predice al cabo de seis días? | Tres duplicaciones producen 0,5×2³=4 unidades.
Se desea no superar un error de 8 unidades durante cuatro duplicaciones. ¿Qué cota debe cumplir el error inicial? | E₀×16≤8 da E₀≤0,5 unidades.
Con tiempo de duplicación T, ¿cuánto horizonte adicional al mismo umbral aporta reducir el error inicial a un octavo? | El pronóstico admite tres duplicaciones adicionales porque 8=2³. Se ganan 3T.
Una predicción de conjunto tiene resultados 11, 13, 14 y 18 °C. Calcula la media y el rango entre miembros. | La media es 56/4=14 °C y el rango 18−11=7 °C. Este rango del conjunto no es por sí solo un intervalo calibrado.
Un pronóstico asigna 30 % de probabilidad de lluvia a cada uno de 100 días comparables. Si está bien calibrado, ¿qué frecuencia aproximada se esperaría y qué no se deduce para un día individual? | Se esperaría lluvia en unos 30 de los 100 días. El 30 % no identifica de antemano cuáles serán esos días. `);

curso('automata--schelling', `
En una maqueta de vecindad, una ficha tiene ocho vecinos ocupados y tres son de su tipo. Se queda si al menos un tercio es de su tipo. ¿La movería la regla? | No. 3/8=0,375 es mayor que 1/3.
Una simulación no cuenta los huecos al calcular la proporción. Una pieza tiene alrededor dos fichas de su tipo, una del otro y cinco huecos. ¿Qué fracción debe comparar con el umbral? | 2/3: hay tres vecinos ocupados, no ocho.
Dos barrios simulados acaban con agrupaciones parecidas. ¿Permite ese dibujo reconstruir de forma única las preferencias de sus habitantes reales? | No. En el modelo influyen la disposición inicial, las vacantes y las reglas de movimiento. Un aspecto final parecido no identifica una causa única y menos aún preferencias reales. `, `
Con n>0 vecinos ocupados y umbral τ, ¿cuál es el menor número entero de vecinos del mismo tipo que permite quedarse si se exige k/n≥τ? | Se necesita k≥nτ. El mínimo entero es el techo de nτ. `);

curso('derivatives--chain', `
Una lámina cuadrada tiene lado s(t)=2+t centímetros, con t en segundos. ¿A qué velocidad crece su área cuando t=3? | A=s², así que A′=2ss′. En t=3, s=5 y s′=1. El área crece a 10 cm²/s.
Un taller vende q(t)=20+t artículos al día a precio p(t)=5−0,1t euros por artículo. Calcula la variación instantánea de su ingreso diario R=pq en t=0. | R′=p′q+pq′=(−0,1)20+5×1=3. El ingreso diario aumenta a razón de 3 euros por día de ventas y por día transcurrido en ese instante.
Un sensor transforma temperatura mediante V(T)=0,02T² y registra T′=3 °C/s cuando T=10 °C. ¿Cuál es la pendiente temporal de su señal en las unidades del sensor? | dV/dt=0,04T·T′=0,04×10×3=1,2 unidades de señal por segundo.
Un disco crece de radio a razón de 0,5 cm/s. ¿Cómo se comparan las velocidades de crecimiento del área cuando el radio es 2 cm y cuando es 6 cm? | A′=2πr r′=πr. En esos instantes son 2π y 6π cm²/s. La segunda es triple. `, ``);

curso('muestreo-azar', ``, `
Una urna contiene tres fichas claras y dos oscuras. Se extraen dos sin reposición. Calcula P(segunda clara dado que la primera fue clara) y compárala con P(primera clara). | La condicional es 2/4=1/2 y la inicial 3/5. La extracción cambia la composición y las dos indicadoras no son independientes.
Un estrato representa el 75 % de la población y otro el 25 %. Sus medias muestrales son 8 y 20. Calcula la media ponderada por tamaños de población. | 0,75×8+0,25×20=11. Dar el mismo peso a ambos estratos produciría otra estimación.
En un muestreo aleatorio simple sin reemplazo de n individuos en una población de N, ¿qué probabilidad de inclusión tiene cada individuo? | Por simetría es n/N: la suma de las N probabilidades de inclusión es n, el tamaño fijo de la muestra. `);

curso('thermo--entropy', ``, `
En el modelo S=k ln Ω, ¿qué cambio de entropía corresponde a triplicar el número de microestados accesibles equiprobables? | ΔS=k[ln(3Ω)−ln Ω]=k ln 3.
Dos sistemas independientes tienen 4 y 5 microestados equiprobables. Demuestra que la entropía del conjunto es la suma. | El conjunto tiene 4×5=20 microestados. k ln 20=k ln 4+k ln 5.
Un subsistema pierde 2 J/K de entropía y su entorno gana 3 J/K. Si el conjunto está aislado, ¿qué indica el balance respecto a la segunda ley? | ΔStotal=−2+3=1 J/K. El aumento es compatible con la segunda ley, aunque el subsistema pierda entropía. `);

curso('cuaterniones', `
Un programa de animación representa una orientación con el cuaternión unitario q y otra clave de la misma escena con −q. ¿Hacen girar un vector de forma distinta al usar v↦qvq⁻¹? | No. Los dos signos negativos se cancelan en (−q)v(−q)⁻¹. Ambos representan la misma rotación.
Un equipo combina rotaciones con cuaterniones y cambia el orden de los factores pensando que es indiferente. Usa i y j para explicar por qué esa propiedad no puede suponerse en el álgebra. | ij=k y ji=−k, así que el producto de cuaterniones no conmuta. En este par concreto k y −k representan la misma rotación; para ver el efecto en orientaciones, giros de un cuarto de vuelta sobre ejes x e y sí dan rotaciones compuestas distintas al invertir el orden. `, ``);

curso('repartos-elecciones', ``, `
Se reparten cinco plazas por mayores restos entre grupos con pesos 5, 3 y 2. Calcula las cuotas y el reparto. | Las cuotas son 2,5; 1,5 y 1. Las partes enteras dan 2, 1 y 1. La última plaza requiere desempatar entre los dos grupos con resto 0,5.
En una votación con 9 personas, A recibe 4 primeras preferencias, B recibe 3 y C recibe 2. ¿Ha ganado A por pluralidad y por mayoría absoluta? | A tiene más primeras preferencias que cada rival y gana por pluralidad. Mayoría absoluta requiere al menos 5 de 9, que A no alcanza. `);

curso('circular--conical', ``, `
En un péndulo cónico ideal Tcos θ=mg y Tsen θ=mv²/r. Elimina la tensión T y despeja v. | Dividir la segunda igualdad por la primera da tan θ=v²/(rg). La rapidez es v=√(rg tan θ).
Un péndulo cónico mantiene la misma altura vertical Lcos θ. Si se duplica la masa, ¿cambia su período 2π√(Lcos θ/g)? | No. La expresión depende de la altura y de g, y la masa se cancela en el balance de fuerzas. `);

curso('inference--ab-testing', `
En una prueba aleatoria, 120 de 1000 visitantes de A y 150 de 1000 de B completan un formulario. Calcula la diferencia en puntos porcentuales y el cambio relativo respecto de A. | Las tasas son 12 % y 15 %. B supera a A en 3 puntos porcentuales y el cambio relativo es 3/12=25 %. La incertidumbre del muestreo requiere un cálculo adicional. `, ``);

curso('inference--confidence', `
Una encuesta con una muestra cuatro veces mayor empleará el mismo procedimiento y se espera una variabilidad similar. ¿Qué pasará aproximadamente con el margen de un intervalo normal al mantener la confianza? | El error estándar es proporcional a 1/√n. Al cuadruplicar n, el margen se reduce a la mitad, bajo los mismos supuestos de muestreo. `, ``);

curso('grado-afin', `
En un mapa, un puente divide el segmento dirigido entre A y B a un tercio del trayecto desde A. El mapa se transforma mediante una aplicación afín invertible. ¿Dónde quedará la imagen del puente respecto de A′ y B′? | El puente se representa como (2/3)A+(1/3)B. Una transformación afín conserva la combinación porque los coeficientes suman uno. Queda a un tercio de A′ hacia B′. `, ``);

curso('rc--filters', `
En una maqueta de audio se duplica la capacitancia de un filtro RC pasabajos y se mantiene la resistencia. Si antes el corte era 2 kHz, ¿qué predice el modelo ideal? | El corte fc=1/(2πRC) se divide por dos. Pasa a 1 kHz. `, ``);

curso('complex--rotation', `
Una ilustración sitúa un punto en z=3−2i. El editor lo gira 90° en sentido antihorario alrededor del origen y después duplica su distancia al origen. ¿En qué coordenadas queda? | Multiplicar por 2i da 2i(3−2i)=4+6i. El punto final está en (4,6). `, ``);

