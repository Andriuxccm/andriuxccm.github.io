// Cada bloque contiene un caso compartido y tareas independientes sobre ese caso.
// V indica un problema con enunciado y F un desarrollo formal.
export const complementoM = {};
function caso(id, datos, tareas) {
  const banco = complementoM[id] ??= {verbales:[], formales:[]};
  for (const linea of tareas.trim().split('\n')) {
    const [clase, pregunta, solucion] = linea.split(' | ');
    banco[clase==='V'?'verbales':'formales'].push({pregunta:datos+' '+pregunta,solucion});
  }
}
caso('ratios--interest','Una cuenta de aula crece con capitalización anual al 8 % y sin aportaciones.',`
F | Si alcanza 2916 € tras dos años, reconstruye el saldo inicial y los intereses del segundo año. | El saldo inicial es 2916/1,08²=2500 €. Al iniciar el segundo año había 2700 €, de los que el 8 % son 216 €.
`);
caso('algebra--order','Una librería vende cuadernos a 4 € y cobra 3 € por envío.',`
V | Marta recibe dos envíos, cada uno con cinco cuadernos. Dani recibe los diez cuadernos en un solo envío. Escribe una cuenta para cada compra y explica la diferencia. | Marta paga 2×(5×4+3)=46 €. Dani paga 10×4+3=43 €. Los paréntesis indican que Marta paga el envío dos veces.
V | Un recibo por cuatro cuadernos en un solo envío dice «4×4+3÷2»: solo se rebaja el envío a la mitad. ¿Cómo cambiaría el precio si la rebaja se aplicara a toda la compra? | El primer precio es 16+1,50=17,50 €. Rebajar la compra entera da (4×4+3)/2=9,50 €. Los paréntesis cambian qué cantidad se divide.
`);
caso('forces--pulleys','Una cuerda ideal pasa por una polea fija ideal. De sus extremos cuelgan masas de 6 kg y 4 kg. Usa g=10 m/s².',`
V | Una estudiante dice que el lado de 4 kg quedará en reposo porque la polea soporta la carga. Predice qué pasa al soltar ambas masas. | El peso de 60 N supera al de 40 N y ambos extremos de una cuerda tensa deben moverse la misma distancia. Baja la masa de 6 kg y sube la de 4 kg.
F | Escribe una ecuación por masa y elimina la tensión para hallar la aceleración. | Con sentido positivo hacia el movimiento, 60−T=6a y T−40=4a. Al sumar queda 20=10a, luego a=2 m/s².
F | Un sensor en el eje sostiene la polea, con las dos ramas verticales. ¿Qué fuerza ascendente marca mientras las masas aceleran libremente? Desprecia el peso de la polea. | La aceleración es (60−40)/(6+4)=2 m/s² y la tensión es 40+4×2=48 N. Dos ramas tiran hacia abajo de la polea, así que el eje soporta 96 N.
F | Sustituye la masa de 4 kg por una masa m menor que 6 kg. ¿Qué valor de m haría que la de 6 kg bajara a 5 m/s²? | Al sumar las ecuaciones resulta 10(6−m)=5(6+m). Entonces 60−10m=30+5m, de donde m=2 kg.
`);
caso('numbers--primes','Se preparan cajas rectangulares de fichas, sin huecos ni sobrantes.',`
V | Hay 91 fichas. ¿Es cierto que solo caben en una fila? Encuentra todas las formas, considerando iguales las que se obtienen al girar la caja. | 91=7×13. Los únicos tamaños son 1×91 y 7×13, porque 7 y 13 son primos distintos.
V | Se quieren entre 40 y 45 fichas, ambos extremos incluidos, y que solo sea posible formar una fila. ¿Qué cantidades sirven? | Sirven 41 y 43. Ninguna tiene divisor primo menor o igual que su raíz cuadrada (basta probar 2, 3 y 5). Los otros números del intervalo son compuestos.
V | Se reparten 72 fichas en bolsitas de igual tamaño. Cada bolsita debe tener un número primo de fichas. ¿Cuántas bolsitas se pueden usar? | Como 72=2³×3², solo pueden ponerse 2 o 3 fichas por bolsita. Se obtienen respectivamente 36 o 24 bolsitas.
`);
caso('coding--variables','Un programa usa asignaciones en orden. Cada asignación copia el valor de su derecha en la variable de la izquierda.',`
V | La pantalla muestra puntos=7. Después ejecuta copia=puntos, puntos=puntos+5 y puntos=copia. ¿Qué muestra al final y cuándo se perdió el aumento? | Tras la copia, ambas variables valen 7. El aumento lleva puntos a 12. La última asignación lo sobrescribe con el 7 guardado.
V | Se intenta intercambiar rojo=4 y azul=9 ejecutando rojo=azul y luego azul=rojo. ¿Qué observarías y cómo guardarías los valores en orden inverso? | Los dos terminan en 9, porque el 4 se perdió en la primera asignación. Con auxiliar=rojo, rojo=azul, azul=auxiliar quedan rojo=9 y azul=4.
`);
caso('inequalities--cauchy','Un equipo reparte un esfuerzo entre dos canales y representa el reparto mediante el vector real (x,y).',`
V | Si x²+y²≤25 y la señal que recibe un sensor es 3x+4y, ¿puede marcar 26? ¿Qué reparto da la máxima señal? | Por Cauchy–Schwarz, 3x+4y≤√(3²+4²)√(x²+y²)≤25. Al tomar (3,4) se alcanza 25. Una lectura de 26 contradice el modelo.
V | Un sensor suma x+y y registra 10. ¿Cuál es el menor esfuerzo cuadrático x²+y² capaz de producir esa lectura? | 100=(x+y)²≤2(x²+y²), por lo que hacen falta al menos 50 unidades. El reparto x=y=5 alcanza el mínimo.
`);
caso('trig--law-of-sines','En un triángulo, el lado a=6 está frente al ángulo A=30° y el lado b=6√3 está frente a B.',`
F | Determina todos los valores de B y comprueba cuáles dejan un tercer ángulo positivo. | Por la ley de los senos, sen B=b sen A/a=√3/2. En (0°,180°) sirven B=60° y B=120°. El tercer ángulo vale respectivamente 90° o 30°, por lo que existen ambos triángulos.
`);
caso('navigation--fixes','Un mapa plano usa kilómetros como unidades. Dos observaciones simultáneas sitúan un barco en las rectas y=x−1 e y=5−x.',`
F | Determina la posición y calcula el ángulo con el que se cortan las dos líneas de posición. | Igualar x−1=5−x da x=3 e y=2. Las direcciones (1,1) y (1,−1) tienen producto escalar cero. El cruce es perpendicular.
`);
caso('voting--methods','Las 15 papeletas ordenan tres opciones. Seis indican A>B>C, cinco B>C>A y cuatro C>B>A.',`
V | Una comisión usa únicamente las primeras preferencias. ¿Quién gana y cuántos votantes preferirían B a ese ganador? | A tiene 6 primeros puestos, B tiene 5 y C tiene 4. Gana A. Los nueve votantes de los otros dos grupos sitúan a B por delante de A.
V | Si se celebra una segunda vuelta entre los dos más votados y todos conservan sus preferencias, ¿puede cambiar el ganador? | Pasan A y B. Los cuatro votantes que encabezaban con C prefieren a B frente a A. B vence por 9 a 6.
V | En vez de ordenar, cada votante aprueba sus dos primeras opciones. ¿Qué candidatura obtiene la aprobación más amplia? | B figura entre los dos primeros puestos en las 15 papeletas. A obtiene 6 aprobaciones y C obtiene 9.
F | Con puntos de Borda (2,1,0), calcula el total por candidatura y usa la suma global para verificar el cálculo. | A suma 12 puntos, B suma 6+10+4=20 y C suma 5+8=13. Los totales suman 45, los 3 puntos que distribuye cada una de las 15 papeletas.
F | Construye las tres comparaciones por parejas. ¿Existe una opción que derrote a cada rival? | B vence a A por 9 a 6 y a C por 11 a 4. C vence a A por 9 a 6. B es ganador de Condorcet.
`);
caso('sound--speed-of-sound','En un conducto homogéneo, una señal sonora viaja a velocidad constante.',`
F | Dos micrófonos separados 34 m registran el mismo pulso con 0,10 s de diferencia. El pulso viaja a lo largo del conducto y pasa por ambos. ¿Qué longitud de onda corresponde a un tono de 850 Hz? | La velocidad medida es 34/0,10=340 m/s. La longitud de onda es v/f=340/850=0,40 m.
F | Un sensor lee ecos a 0,18 s y 0,26 s después de emitir un pulso hacia dos reflectores fijos en el mismo lado. Si v=350 m/s, ¿qué distancia separa los reflectores? | La diferencia de tiempos corresponde a una ida y una vuelta entre sus posiciones. La separación es 350×(0,26−0,18)/2=14 m.
`);
caso('counting--combinations','Un comité de tres se elige entre siete personas distintas. Dos son hermanas.',`
F | Cuenta los comités que incluyen exactamente a una hermana y comprueba el total contando también los otros dos casos. | Hay 2×C(5,2)=20 comités con una hermana. Hay C(5,3)=10 sin hermanas y C(5,1)=5 con ambas. En total dan 35=C(7,3).
`);
caso('nim--wythoff','Desde (11,15) se puede reducir una coordenada, o ambas en el mismo número positivo. Las posiciones perdedoras son (⌊kφ⌋,⌊kφ²⌋) y sus reflejos, con φ=(1+√5)/2.',`
F | Encuentra un movimiento diagonal hacia una posición perdedora. Explica por qué el índice k se puede deducir sin probar todos los pares. | La diferencia es 4 y una diagonal la conserva. Como φ²=φ+1, la diferencia del par indexado por k es k. Para k=4 se obtiene (6,10), alcanzable restando 5 a ambas coordenadas.
`);

caso('automata--sandpile','En una cuadrícula, una casilla con al menos cuatro granos puede enviar uno en cada una de las cuatro direcciones. Los granos que salen por el borde desaparecen.',`
V | En un tablero de 3×3 todas las casillas están vacías salvo el centro, que contiene tres granos. Se añaden dos más al centro. ¿Dónde quedarían los cinco granos una vez estabilizado el tablero? | El centro pasa a cinco y se derrumba una vez. Conserva uno y cada uno de sus cuatro vecinos recibe uno. Ninguna casilla queda con cuatro.
V | En un tablero de 2×2 se colocan cuatro granos en una esquina y ninguno en las demás casillas. ¿Cuántos quedarían dentro después de la avalancha? | La esquina reparte un grano a cada una de sus dos vecinas y dos granos salen del tablero. Quedan dos granos dentro.
V | En un tablero de 3×3 se coloca un grano en cada casilla salvo el centro. ¿Cuántos granos hay que añadir al centro vacío para producir el primer derrumbe? ¿Se propaga? | Hacen falta cuatro. Cada vecino pasa de uno a dos y el centro queda vacío. Se produce un solo derrumbe.
F | En un tablero de 3×3 solo el centro contiene granos, inicialmente ocho. Calcula el número de derrumbes y el total final en los cuatro vecinos. | El centro se derrumba dos veces y queda a cero. Cada vecino recibe dos, así que los cuatro suman ocho y ninguno vuelve a derrumbarse.
F | Considera dos casillas interiores contiguas con cuatro granos en cada una y todos los demás sitios vacíos. Calcula sus alturas tras derrumbar cada una exactamente una vez, en cualquiera de los dos órdenes. | Cada casilla pierde cuatro y recibe uno de la otra. Al final las dos tienen 4−4+1=1. Las adiciones de grano de los dos derrumbes se suman, independientemente de su orden.
F | En un tablero de 3×3 hay inicialmente tres granos en cada sitio. Añade uno al centro y permite solo el primer derrumbe. ¿Qué casillas son inestables en ese instante? | El centro pasa de cuatro a cero. Los cuatro centros de borde pasan de tres a cuatro y son inestables. Las cuatro esquinas conservan tres.
F | Una avalancha produce dos derrumbes en esquinas, tres en centros de borde y cinco en sitios interiores de un tablero de al menos 3×3. ¿Cuánto cambia la masa total durante esos derrumbes? | Cada esquina pierde dos granos hacia fuera, cada sitio de borde no esquinero pierde uno y cada interior conserva el total. La masa disminuye en 2×2+3×1=7 granos.
`);
caso('control--gain','Un regulador discreto usa la consigna r y actualiza la salida mediante y nueva = y + K(r−y).',`
V | Un depósito empieza al 30 % y la consigna es el 50 %. Con K=0,5, ¿qué niveles predice para las dos actualizaciones siguientes? | Primero añade la mitad de 20 puntos y alcanza el 40 %. Después añade la mitad de 10 puntos y alcanza el 45 %.
V | La lectura de un simulador pasa de 40 a 55 cuando la consigna es 50. ¿Qué ganancia usó? Predice si la lectura siguiente queda por encima o por debajo de la consigna. | El salto fue 15 con un error inicial de 10, por tanto K=1,5. El error siguiente es −5 y la salida posterior es 55−7,5=47,5, por debajo de 50.
V | Otro simulador alterna entre 18 y 22 con consigna 20. Si solo puedes cambiar la ganancia, ¿qué valor distinto de cero llevaría la salida justo a 20 en una actualización? | K=1 aplica el error completo. Desde 18 suma 2 y desde 22 resta 2. La oscilación observada inicialmente corresponde a K=2.
F | Define e=r−y para una consigna constante. Deduce los valores reales de K que hacen que todo error inicial tienda a cero. | El error siguiente es r−y−K(r−y)=(1−K)e. Tras n pasos vale (1−K)ⁿe₀. Converge a cero para todo e₀ exactamente si |1−K|<1, es decir, 0<K<2.
`);
caso('vectors--adding','Dos desplazamientos planos son u=(−4,7) y v=(t,−2).',`
F | El desplazamiento total debe ser perpendicular a (2,1). Determina t y comprueba el resultado. | La suma es (t−4,5). Su producto escalar con (2,1) es 2(t−4)+5. Al igualarlo a cero sale t=3/2. En efecto, 2×(−5/2)+5=0.
`);
caso('graphics--transforms','Un editor de dibujo trabaja en un plano de coordenadas con el origen en el centro.',`
V | Un icono tiene dos anclajes en (1,2) y (4,2). Tras ajustar su posición, el primero queda en (−1,5). Si solo se aplicó una traslación, ¿dónde debe estar el segundo? | El desplazamiento aplicado fue (−2,3). Sumado al segundo anclaje da (2,5).
V | Una flecha apunta de (1,0) a (3,1). El diseñador la gira 90° en sentido antihorario alrededor del origen. ¿En qué puntos deberán aparecer la cola y la punta? | El giro lleva (x,y) a (−y,x). La cola queda en (0,1) y la punta en (−1,3).
V | Una diseñadora quiere obtener una copia de (2,1) ampliada al doble en torno al origen y desplazada una unidad a la derecha. ¿Es indiferente aplicar el desplazamiento antes o después de ampliar? | Si amplía primero obtiene (4,2) y luego (5,2). Si traslada primero llega a (3,1) y al ampliar obtiene (6,2). El orden cambia la posición final.
`);
caso('rockets--gravity-assist','En un modelo de sobrevuelo, todas las velocidades se expresan en km/s. El planeta se mueve respecto al Sol con V=(12,0). La sonda conserva su rapidez respecto al planeta antes y después del encuentro.',`
F | La velocidad relativa entrante es u=(0,5) y la saliente es u′=(5,0). Calcula el cambio de rapidez de la sonda respecto al Sol. | Las velocidades heliocéntricas son (12,5) y (17,0). Sus módulos son 13 y 17 km/s, por lo que la rapidez aumenta en 4 km/s.
F | Construye un giro de 180° de una velocidad relativa de módulo 5 que conserve también la rapidez heliocéntrica. | Toma u=(0,5) y u′=(0,−5). Respecto al Sol, (12,5) y (12,−5) tienen ambos módulo 13 km/s aunque cambia su dirección.
F | Desarrolla la diferencia de energía cinética específica heliocéntrica, [|V+u′|²−|V+u|²]/2. ¿Qué componente del giro decide su signo? | Los términos |V|² se cancelan y también |u′|²−|u|² porque las dos velocidades relativas tienen igual módulo. Queda V·(u′−u)=12(u′ₓ−uₓ), en km²/s². El signo coincide con el del cambio de la componente paralela al movimiento del planeta.
`);
caso('viscous--pipes','Un fluido newtoniano circula en régimen laminar estacionario por tubos cilíndricos. Usa Q=πΔp r⁴/(8ηL).',`
V | Dos tubos del mismo material tienen igual longitud y llevan el mismo fluido entre las mismas presiones. Uno tiene diámetro 3 mm y el otro 6 mm. Un sensor marca 5 mL/s en el estrecho. ¿Qué lectura predice el modelo en el ancho? | Doblar el diámetro duplica el radio. El caudal se multiplica por 2⁴=16, y el sensor marcaría 80 mL/s si se mantiene el régimen laminar.
F | Expresa la resistencia hidráulica R=Δp/Q. Al unir en serie dos tubos idénticos, ¿qué valor toma la resistencia total en función de R? | R=8ηL/(πr⁴). En serie pasa el mismo caudal y se suman las dos caídas de presión: Δp total=QR+QR. La resistencia total es 2R.
F | Mantén fijos L y η. Si el radio disminuye al 80 % del original, ¿por qué factor debe aumentar Δp para conservar Q? | El radio aporta un factor (4/5)⁴=256/625. Para compensarlo, la presión debe multiplicarse por 625/256, aproximadamente 2,44.
F | Dos tubos iguales de resistencia R conectan en paralelo los mismos depósitos. Deduce su resistencia equivalente. | Cada rama conduce Δp/R. El caudal conjunto es 2Δp/R, de modo que R equivalente=Δp/Q total=R/2.
`);
caso('reactions--rates','Una transformación ideal sigue 2A → B. El volumen permanece constante y no hay procesos simultáneos.',`
V | En una gráfica, A baja de 0,80 a 0,56 mol/L en 30 s. ¿Qué aumento de B debería aparecer en el mismo intervalo? | Desaparecen 0,24 mol/L de A. Por cada dos unidades consumidas se forma una de B, así que B aumenta 0,12 mol/L.
F | Si la concentración de B crece inicialmente a 0,006 mol/(L·s), calcula d[A]/dt y la velocidad de reacción normalizada. | d[A]/dt=−2 d[B]/dt=−0,012 mol/(L·s). La velocidad normalizada es −(1/2)d[A]/dt=d[B]/dt=0,006 mol/(L·s).
F | En intervalos consecutivos de 10 s, A pasa de 1,00 a 0,80 y luego a 0,68 mol/L. Compara las velocidades normalizadas medias. | En el primero vale (1,00−0,80)/(2×10)=0,010 mol/(L·s). En el segundo vale (0,80−0,68)/(2×10)=0,006 mol/(L·s). La segunda es el 60 % de la primera.
`);
caso('shapes--polar-bonds','Unas tarjetas usan electronegatividades redondeadas: H=2,2, C=2,5, N=3,0 y F=4,0. La flecha de polaridad apunta hacia el átomo más electronegativo.',`
V | En una tarjeta de H–N aparece Hδ−–Nδ+. Corrige las dos etiquetas e indica el sentido de la flecha. | N atrae más el par compartido. H queda δ+ y N queda δ−. La flecha apunta de H hacia N.
V | Se quieren dos modelos, uno de enlace homonuclear y otro de enlace polar. Solo se dispone de H y F. Propón un ejemplo para cada uno. | H–H (o F–F) tiene diferencia cero. H–F tiene diferencia 1,8 y se polariza hacia F.
V | Un dibujo sitúa dos enlaces idénticos y opuestos, cada uno con el extremo negativo orientado hacia fuera. ¿Puede ser nula la polaridad molecular aun con ambos enlaces polares? | Sí. Los dos dipolos de enlace tienen el mismo módulo y sentidos opuestos, por lo que su suma vectorial es cero.
V | Un estudiante ordena H–C y C–F solo por la posición del átomo C en el papel. ¿Cuál de los dos enlaces será más polar según las tarjetas? | H–C tiene diferencia 0,3 y C–F tiene 1,5. El segundo es más polar según este criterio, con independencia de cómo se gire el dibujo.
F | Ordena por diferencia de electronegatividad los enlaces H–N, N–F y C–F. ¿Hay empates? | Las diferencias respectivas son 0,8, 1,0 y 1,5. El orden creciente es H–N, N–F, C–F, sin empates.
`);

caso('thermochem--bonds','En un modelo de entalpías medias, romper un mol de enlaces X–X requiere 200 kJ, romper Y–Y requiere 300 kJ y romper X–Y requiere 280 kJ.',`
V | Se propone que X₂ + Y₂ → 2XY absorbe calor porque primero hay que separar los reactivos. ¿Qué predice el balance completo del modelo? | Romper los enlaces iniciales requiere 500 kJ por mol de reacción. Formar los dos X–Y libera 560 kJ. El balance es −60 kJ por mol de reacción, es decir, se libera calor.
V | Un diagrama lleva de 4XY a 2X₂ + 2Y₂ en fase gaseosa. ¿Qué cambio de entalpía aproximado debe escribirse junto a la flecha para esas cantidades en moles? | Se rompen cuatro moles de X–Y, coste 1120 kJ. La formación de dos moles de X–X y dos de Y–Y libera 1000 kJ. El balance es +120 kJ.
V | Al añadir un enlace Z–Z idéntico a cada lado de un dibujo de reacción, un estudiante suma su entalpía solo a la columna de enlaces rotos. ¿Cómo afecta ese error al balance? | Si se contabiliza a ambos lados, el coste de romper Z–Z se cancela con lo que libera su formación. El cálculo del estudiante queda demasiado alto en la entalpía de ese enlace por cada mol añadido ficticiamente.
F | Reemplaza el valor de X–Y por una incógnita D. ¿Para qué valores queda X₂ + Y₂ → 2XY endotérmica en el modelo? | ΔH≈200+300−2D. Para que sea positiva debe cumplirse D<250 kJ/mol. La frontera D=250 kJ/mol da balance cero.
`);
caso('biochem--energy','Un modelo de contabilidad energética celular asigna 30 kJ al coste de sintetizar un mol de ATP y permite contabilizar por separado energía capturada y disipada.',`
V | La degradación de un mol de sustrato libera 900 kJ y se forman 12 moles de ATP. ¿Qué parte del presupuesto queda fuera del ATP? | La síntesis captura 12×30=360 kJ. Quedan 540 kJ, el 60 % del total, fuera del ATP.
V | Una célula mantiene constante su cantidad de ATP durante un intervalo aunque consume 8 unidades de ATP. ¿Contradice esto que esté realizando trabajo? | No. Puede consumir 8 y volver a sintetizar 8 en ese intervalo. La cantidad almacenada permanece igual aunque exista recambio.
F | Si se aprovecha exactamente el 40 % de la energía liberada, despeja la energía que debería liberar un mol de sustrato para que se formen 16 moles de ATP. | La síntesis cuesta 16×30=480 kJ. De 0,40E=480 kJ resulta E=1200 kJ por mol de sustrato.
F | Una ruta genera 14 unidades de ATP tras haber consumido 3 al inicio. Otra genera 12 y consume 1. Compara producción bruta y rendimiento neto. | Las producciones brutas son 14 y 12. Los rendimientos netos son 14−3=11 y 12−1=11. La primera produce más ATP bruto y ambas dejan el mismo saldo.
`);
caso('solids--fourth-dimension','Un teseracto de lado uno tiene por vértices las 4-tuplas con componentes 0 o 1. Dos vértices están unidos por una arista cuando difieren en una sola componente.',`
V | Para dibujarlo, una alumna hace una copia del cubo con cuarta coordenada 0 y otra con cuarta coordenada 1. ¿Cuántas aristas necesita para unir una copia con la otra? | Cada uno de los ocho vértices de la primera copia se conecta con su correspondiente de la segunda. Necesita ocho aristas.
V | Una ficha sale de (0,0,0,0) y quiere llegar a (1,0,1,1) recorriendo aristas. ¿Cuál es la menor cantidad de movimientos y por qué? | Hay tres componentes diferentes y cada movimiento cambia una. Bastan tres movimientos cambiando la primera, la tercera y la cuarta.
V | Se proyecta el teseracto olvidando la cuarta coordenada. ¿Por qué un dibujo de la proyección puede mostrar solo ocho posiciones de vértice, aunque en cuatro dimensiones haya más vértices? | Cada punto (x,y,z,0) se proyecta en el mismo sitio que (x,y,z,1). Los 16 vértices se agrupan en ocho pares.
V | Una sección exige que la cuarta coordenada sea 1/2 y permite que las otras tres varíen continuamente entre 0 y 1. ¿Qué figura tendría esa sección y cuánto mide su lado? | Las tres coordenadas libres describen un cubo ordinario de lado uno. La sección tiene ocho vértices propios aunque no contenga vértices originales del teseracto.
V | Un guía quiere colorear por separado todas las celdas cúbicas de la frontera. ¿Cuántos colores distintos necesitaría para asignar uno exclusivo a cada celda? | Una celda se obtiene fijando una de las cuatro coordenadas en 0 o en 1. Hay 4×2=8 celdas, luego harían falta ocho colores.
F | Cuenta todas las caras cuadradas fijando coordenadas y contrasta el cálculo con el recuento por incidencias entre celdas cúbicas y caras. | Se eligen dos coordenadas libres de cuatro, de 6 maneras. Para las otras dos hay 4 elecciones binarias, en total 24 cuadrados. Las 8 celdas tienen 6 caras cada una y cada cuadrado es compartido por 2 celdas: 8×6/2=24.
`);
caso('exoplanets--drake','En un modelo abreviado de Drake, N=R f L, donde R es la tasa anual de formación de candidatos, f la fracción que llega a emitir una señal detectable y L la duración media de esa fase en años.',`
V | Un observatorio supone que cada año se forman 20 candidatos, uno de cada cien llega a emitir y las emisiones duran 50 años en promedio. ¿Cuántas fuentes activas espera en régimen estacionario? | Cada año comienzan a emitir 20×0,01=0,2 fuentes en promedio. Durante 50 años se acumula un número esperado de 10 fuentes activas.
V | Dos informes usan la misma R. Uno adopta f=0,10 y L=100 años; el otro f=0,01 y L=1000 años. ¿Distinguiría ambos informes una sola estimación de N sin datos adicionales? | Ambos tienen fL=10 años y predicen el mismo N. Para diferenciarlos haría falta información independiente sobre la duración o la fracción.
V | Un cartel dice «el modelo predice N=0,4, por lo que existe un 40 % de probabilidad de que haya exactamente una fuente». ¿Se puede deducir esa probabilidad solo a partir de N? | N representa una esperanza. Puede ser 0,4 con una fuente el 40 % del tiempo, o con dos fuentes el 20 % del tiempo y cero el resto. Hace falta un modelo probabilístico adicional.
F | Mantén R fija. Si f se sitúa entre 0,02 y 0,06 y L entre 40 y 100 años, permitiendo cualquier combinación, ¿qué cotas obtiene N para R=5 al año? | Los factores son positivos. Los extremos se alcanzan multiplicando los límites correspondientes: 5×0,02×40=4 y 5×0,06×100=30. El intervalo es [4,30].
`);
caso('neural--perceptron','Un clasificador calcula s=2x+y−5 y activa una señal cuando s≥0.',`
V | Dos lecturas son (1,2) y (2,1). ¿Por qué solo una activa la señal aunque sus coordenadas sumen lo mismo? | Las puntuaciones son −1 y 0. Solo (2,1) alcanza el umbral. La primera coordenada tiene peso doble.
V | Un técnico mantiene x=1 y solo puede aumentar y a partir de 0 en unidades enteras. ¿Qué valor de y activará la señal por primera vez y qué representa en el dibujo? | La puntuación vale y−3. El primer entero que alcanza el umbral es 3. El punto (1,3) está en la recta frontera del clasificador.
`);
caso('fourier--timbre','Dos tonos periódicos de la misma frecuencia fundamental f se describen por componentes sinusoidales de frecuencias f, 2f, 3f y 4f.',`
F | El primero tiene amplitudes (4,2,0,1) y el segundo (8,4,0,2), con fases idénticas. ¿Cambian las proporciones armónicas al normalizar por la fundamental? | Ambos dan (1,1/2,0,1/4) al normalizar. El segundo multiplica la forma de onda por dos y conserva la composición armónica relativa.
F | Dos registros con f=180 Hz presentan líneas en 180, 360 y 540 Hz. Un filtro ideal elimina solo 360 Hz. ¿Qué orden armónico desaparece y cuál sigue fijando el periodo fundamental? | Se elimina el segundo armónico porque 360=2f. Permanece la línea de 180 Hz y la otra es su tercer armónico. El periodo fundamental sigue siendo 1/180 s.
`);
caso('grid--ac','Una fuente senoidal ideal alimenta únicamente una resistencia de 20 Ω.',`
V | El voltímetro indica 10 V eficaces. Un alumno calcula potencia media cero porque la tensión cambia de signo. ¿Qué valor indicaría un vatímetro ideal? | La potencia media es V eficaz²/R=100/20=5 W. Corriente y tensión cambian de signo a la vez y su producto es no negativo.
F | Si v(t)=40 sen(100πt) V, determina la frecuencia y el valor eficaz de la corriente. | Al comparar 100π con 2πf sale f=50 Hz. La corriente pico es 40/20=2 A, y la eficaz es 2/√2=√2 A.
F | Con tensión pico de 20 V, ¿qué fracción de la potencia instantánea máxima se alcanza cuando la tensión instantánea vale −10 V? | En la resistencia p=v²/R. La razón de potencias es (−10)²/20²=1/4. El signo instantáneo de la tensión desaparece al elevarla al cuadrado.
`);
caso('linalg--applications','Un modelo discreto actualiza dos poblaciones mediante la matriz A con filas (0,8; 0,2) y (0,2; 0,8), aplicada a vectores columna.',`
V | Una reserva parte de 60 individuos en cada zona. ¿Qué predice el modelo tras diez actualizaciones y qué dirección propia explica la respuesta? | A(1,1)=(1,1). El estado (60,60) es múltiplo de ese vector propio de valor propio 1, por lo que permanece igual en las diez actualizaciones.
V | Una reserva parte de 80 y 20 individuos. ¿En cuántas actualizaciones la diferencia de poblaciones queda por primera vez por debajo de 30? | La diferencia inicial es 60. Al restar las ecuaciones se ve que se multiplica por 0,6 en cada paso: pasa a 36 y después a 21,6 en el modelo. Cruza el umbral en dos actualizaciones.
`);
caso('inference--bootstrap','Una muestra consta de dos medidas, 2 y 6. Para cada réplica bootstrap se extraen dos medidas con reemplazo y con la misma probabilidad para cada medida.',`
V | Una hoja de cálculo descarta la réplica (6,6) alegando que solo había un 6 en la muestra original. ¿Qué cambiaría en la estimación de la dispersión de la media si se prohibiera cualquier repetición? | (6,6) es válida con reemplazo. Sin repeticiones, cada réplica contendría 2 y 6 y su media sería siempre 4. La dispersión calculada sería cero.
F | Escribe la distribución bootstrap exacta de la media y calcula su varianza, dando a cada réplica ordenada su probabilidad. | Las cuatro réplicas equiprobables producen medias 2, 4, 4 y 6. Sus probabilidades son 1/4, 1/2 y 1/4 para 2, 4 y 6. La esperanza es 4 y la varianza es (4+0+0+4)/4=2.
`);
caso('periodic--trends','La primera energía de ionización mide la energía necesaria para quitar un electrón a un átomo gaseoso neutro. Las sucesivas ionizaciones parten de los iones resultantes.',`
V | Un atlas da 500 y 740 kJ/mol para dos átomos. Si se comparan muestras gaseosas de un mol, ¿cuál requiere menos energía para producir los primeros cationes y cuánta menos? | La de 500 kJ/mol requiere 740−500=240 kJ menos por mol para arrancar un electrón de cada átomo.
V | Dos elementos del mismo grupo aportan un electrón de valencia. El átomo de uno tiene una capa interna más que el otro. ¿Por qué es razonable esperar que el más grande pierda con más facilidad el electrón exterior? | Suele situarse a mayor distancia del núcleo y las capas internas apantallan parte de su atracción. En el mismo grupo, la primera energía de ionización generalmente disminuye al descender.
V | Una ficha anónima da energías sucesivas de 600, 1100 y 4800 kJ/mol para un elemento representativo. ¿Qué sugiere el salto y por qué? | El salto grande ocurre al intentar retirar el tercer electrón. Sugiere que se han quitado dos electrones de valencia y el siguiente pertenece a una capa interna más fuertemente ligada.
F | Para X(g), las dos primeras energías de ionización son 550 y 1250 kJ/mol. Escribe el proceso global con cargas y calcula la energía para formar 0,20 mol de X²⁺(g). | X(g) → X²⁺(g) + 2e⁻. Por mol se necesitan 550+1250=1800 kJ. Para 0,20 mol se requieren 360 kJ.
`);
caso('relatividad-general--relojes','En el exterior de una masa esférica sin rotación, un reloj estático a radio r cumple dτ/dt=√(1−rₛ/r), con t normalizado en el infinito y r>rₛ.',`
F | Un reloj estático A está en r=2rₛ y otro B en r=8rₛ. Calcula la razón entre los tiempos propios de A y B para el mismo intervalo de t. | La razón es √(1/2)/√(7/8)=2/√7, menor que 1. A acumula menos tiempo propio que B.
F | Una estación estática acumula 4 s por cada 5 s del tiempo t. Despeja r en unidades de rₛ y comprueba que es una posición exterior. | (4/5)²=1−rₛ/r. Por tanto rₛ/r=9/25 y r=(25/9)rₛ. Ese radio es mayor que rₛ.
`);

