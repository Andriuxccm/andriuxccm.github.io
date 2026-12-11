export const complementoE = {};

function leer(texto){
  return texto.trim().split('\n').filter(Boolean).map(linea=>{
    const [pregunta,solucion]=linea.split(' | ');
    if(!pregunta || !solucion) throw new Error('Falta el enunciado o la solución de práctica.');
    return {pregunta,solucion};
  });
}
function curso(id,verbales,formales=''){
  complementoE[id]={verbales:leer(verbales),formales:leer(formales)};
}

curso('coding--sequence',`
Un ascensor de juguete empieza en la planta 2. Sube tres plantas, baja una y duplica el número de la planta usando un teletransportador. ¿Dónde termina? | Sigue los estados intermedios. Pasas de 2 a 5 y después a 4. El último movimiento duplica 4 y terminas en la planta 8.
Una caja automática cobra 5 € de envío y aplica un descuento del 50 %. Un pedido vale 20 €. ¿Da igual aplicar el descuento antes o después del envío? | Descontar antes deja 10 € y con envío son 15 €. Si se cobra primero el envío, la mitad de 25 € es 12,50 €. La segunda secuencia descuenta también medio envío.
Un robot pinta al avanzar y puede recoger el pincel. Tiene que dejar sin pintar la primera baldosa y pintar la segunda. Empieza antes de las dos y con el pincel levantado. ¿Qué instrucciones enviarías? | Avanza una baldosa con el pincel levantado, baja el pincel y avanza otra. La pintura solo se deposita durante el segundo avance.
Una máquina suma 2, triplica y finalmente quita 4. La pantalla final marca 20. ¿Qué entrada recibió? | Deshaz la última operación sumando 4. Divide 24 entre 3 y resta 2 a 8. La entrada fue 6 y el recorrido 6, 8, 24, 20 lo confirma.
`,`
Con x=7, ejecuta x←x−2 y después x←x². | La primera escritura deja x=5. La segunda usa el valor actualizado y deja x=25.
Para x real, compara la secuencia sumar 1 y elevar al cuadrado con la misma secuencia en orden inverso. ¿Cuándo coinciden? | Dan (x+1)² y x²+1. Su diferencia es 2x, de modo que únicamente coinciden para x=0.
Se pretende intercambiar a y b mediante a←b y b←a. Si parten de 3 y 8, ¿qué ocurre y cómo lo corregirías? | Tras la primera instrucción ambos valen 8. Guarda antes el 3 en una variable auxiliar, copia b a a y por último copia el auxiliar a b.
Con x=3 e y=1 se ejecuta y←x+y, x←y−x. ¿Qué pareja queda? | Primero y=4. Luego x=4−3=1. La pareja final, escrita en el orden (x,y), es (1,4).
¿Equivale restar 2 y doblar a doblar y restar 2? Escribe una única expresión para cada secuencia. | La primera produce 2x−4 y la segunda 2x−2. La primera acaba siempre dos unidades más abajo.
Si una instrucción fija x←0 al final, ¿puedes recuperar x inicial a partir de la única salida? | Para cualquier entrada, la última escritura borra el valor previo y devuelve cero. Dos entradas distintas, por ejemplo 2 y 5, prueban que la recuperación es imposible.
Al ejecutar x←x+1 tres veces desde un entero n, ¿qué valor tiene x justo antes de la tercera instrucción? | En ese punto ya se han ejecutado dos incrementos. El valor es n+2. Solo después de la tercera instrucción será n+3.
¿Qué dos traslaciones x←x+a y x←x+b se pueden intercambiar sin cambiar la salida? | Todas las traslaciones reales de esta forma. En ambos órdenes queda x+a+b por conmutatividad de la suma.
Alguien reduce x←2x; x←x+c; x←x/2 a x←x+c. ¿Para qué constantes c es válida esa simplificación para toda entrada? | La secuencia original devuelve x+c/2. Coincide con x+c para toda entrada si c/2=c, es decir, c=0.
`);
curso('coding--bugs',`
Una máquina de turnos debe imprimir los números del 1 al 5 incluidos y se detiene antes del 5. ¿Cuál es la prueba más corta que detecta el fallo? | Comprueba si, al pedir el último turno disponible, aparece el 5. Los turnos 1 a 4 coinciden en ambas versiones y no distinguen el fallo.
Un termómetro avisa con temperaturas menores de cero. A cero también enciende la alarma. ¿Qué tres temperaturas probarías para distinguir un fallo en el límite de una alarma siempre encendida? | Prueba −1, 0 y 1 °C. El patrón correcto es sí, no, no. Un límite inclusivo da sí, sí, no y una alarma permanente da tres síes.
Un marcador funciona la primera partida pero empieza la segunda con los puntos de la primera. ¿Dónde debería volver a cero? | El reinicio corresponde al comienzo de cada partida. Si lo colocas en cada jugada perderás los puntos anteriores dentro de la misma partida.
Un robot tenía que recorrer cuatro lados. Repite «avanzar y girar» hasta volver a la orientación inicial. Se para antes de empezar. ¿Qué comprobación propones? | La condición ya se cumple en el estado inicial. Ejecuta al menos un tramo antes de comprobar de nuevo la orientación, o cuenta los cuatro tramos.
En una lista de precios positivos, una tienda calcula siempre 0 € como el menor precio. Actualiza el mínimo solo cuando ve algo menor que su mínimo inicial de cero. ¿Cómo lo arreglas también para una lista vacía? | Inicializa con el primer precio cuando exista. Si la lista está vacía devuelve una indicación de que no hay mínimo. Así cero deja de competir con precios reales.
`,`
Un bucle empieza en i=0 y añade 2 hasta que i=5. ¿Termina? | Los valores son pares en todo momento. La igualdad con 5 nunca se cumple. Si el propósito es alcanzar o superar 5, el criterio adecuado debe admitir 6.
Para todo entero x se desea x², pero el programa devuelve 2x. ¿Cuáles son las únicas entradas que ocultan el error? | Resuelve x²=2x. La factorización x(x−2)=0 deja 0 y 2. Cualquier otro entero permite distinguir los programas.
Con índice inicial 0, se lee A[n] en una lista de longitud n. ¿Es correcto para algún n positivo? | El último índice válido es n−1. A[n] queda fuera para todo n positivo.
Un algoritmo inicializa el producto de una lista con 0 y multiplica cada elemento. Describe todas las listas no vacías de enteros para las que su salida es correcta. | El programa siempre devuelve cero. Coincide con el producto verdadero exactamente cuando la lista contiene al menos un cero.
Para elegir el mayor de a y b, un programa devuelve a si a<b y b en cualquier otro caso. ¿Qué función calcula realmente? | Si a es menor devuelve a, y si b es menor devuelve b. En empate ambos valores coinciden. Calcula el mínimo.
Una prueba verifica que ordenar [2,1] da [1,2]. Un algoritmo defectuoso descarta repetidos. Propón una sola entrada que revele la diferencia. | [2,1,2] debe producir [1,2,2]. Si aparece [1,2], el orden es correcto pero se ha perdido una aparición.
`);
curso('coding--turtle',`
Una tortuga mira al norte. Avanza 2 m, gira 90° a su derecha, avanza 3 m y gira 90° a su izquierda. ¿Qué desplazamiento y orientación final obtiene? | Avanzó 2 m al norte y 3 m al este. Los giros se compensan y vuelve a mirar al norte.
Una tortuga dibuja un hexágono regular avanzando 4 cm en cada lado. ¿Qué giro debe realizar tras cada avance y qué longitud dibuja? | Los seis giros exteriores suman una vuelta. Cada giro es de 60°. La longitud total es 6 por 4, es decir, 24 cm.
`,`
Desde (0,0), una tortuga mira hacia x positivo. Repite cuatro veces «avanza a, gira 90° a la izquierda», con a>0. Suma sus vectores. | Los vectores son (a,0), (0,a), (−a,0) y (0,−a). Su suma es (0,0). También la orientación regresa a la inicial.
`);
curso('coding--mazes',`
Un laberinto ofrece dos pasillos que llegan a la salida. Uno mide 3 tramos de 5 m y el otro 5 tramos de 2 m. ¿Coinciden el recorrido con menos tramos y el de menor longitud? | El primero tiene menos tramos pero suma 15 m. El segundo mide 10 m. Para minimizar metros hay que conservar la longitud de cada tramo.
Un robot vuelve repetidamente a la misma sala por la misma puerta y con idéntica memoria. Todos sus movimientos son deterministas. ¿Qué puedes predecir? | Desde un estado completo idéntico tomará las mismas decisiones. Repetirá el ciclo. Para salir necesitaría que cambiase alguna condición o recordar qué rutas ya probó.
`,`
Hay pasillos bidireccionales AB, BC, AD y DC. Enumera los caminos simples de A a C. | Un camino simple no repite salas. Desde A puedes ir a B y después a C, o a D y después a C. Son los dos únicos.
En una cuadrícula sin diagonales se cambia una coordenada en una unidad por movimiento. ¿Puedes ir de (0,0) a (2,2) en cinco movimientos? | En cada movimiento cambia la paridad de la suma de coordenadas. Inicio y destino tienen suma par, por lo que hace falta una cantidad par de movimientos. Cinco no sirve.
En una red con ramas y callejones, ¿en qué momento conviene marcar una sala como descubierta en una búsqueda en anchura? | Márcala al añadirla a la cola. Dos vecinos que lleguen a ella antes de que se procese no la encolarán dos veces.
Un laberinto es un árbol con 9 salas conectadas. ¿Cuántos pasillos puedes cerrar sin aislar ninguna sala si no abres otros? | Ninguno. En un árbol cada arista es la única conexión entre las dos partes que une. Al quitarla la red se desconecta.
Con movimientos de una casilla, una búsqueda explora primero todas las salas a distancia k. Justifica por qué su primera llegada a la meta minimiza pasos. | Cada nueva capa contiene las salas alcanzables en un paso más que la anterior y todavía no descubiertas. Si hubiese una ruta más corta, la meta habría aparecido en una capa anterior.
`);
curso('coding--variables',`
Dos marcadores empiezan en 1 y 4. El árbitro suma 2 al primero y copia su valor al segundo. Si luego aumenta el primero otra vez, ¿cambia el segundo por sí solo si se copian números? | La copia deja ambos en 3 en ese instante. Luego solo cambia el primer marcador. El segundo conserva 3 hasta que reciba otra escritura.
`);
curso('coding--functions',`
Una función de envío cobra 4 € por paquete más 2 € por kilogramo. ¿Cuánto ahorras enviando juntos dos paquetes de 3 y 5 kg si se admite agruparlos? | Por separado pagas 10 € y 14 €. Juntos pagas 4+2·8=20 €. Ahorras una tarifa fija de 4 €.
Una aplicación guarda una hora en minutos desde medianoche. Su función divide por 60 y redondea hacia abajo. Si devuelve 7, ¿puedes recuperar el minuto original? | Todos los minutos enteros de 420 a 479 dan la hora 7. El cociente ha descartado el resto.
Un taller corta una pieza de longitud x a la mitad y después rebaja 1 cm. Otro rebaja 1 cm y después corta a la mitad. Para x=10 cm, ¿entregan el mismo tamaño? | El primer taller entrega 10/2−1=4 cm. El segundo entrega (10−1)/2=4,5 cm. El orden de las funciones cambia el resultado.
Una balanza añade siempre 0,4 kg a la lectura. ¿Qué función programarías para mostrar el valor corregido y cómo la probarías? | Para una lectura r muestra r−0,4 kg. Con un objeto de masa conocida de 2 kg, la lectura 2,4 debe volver a 2.
Un contador devuelve el número de letras distintas de un nombre. Dos nombres obtienen 3. ¿Se deduce que contienen las mismas letras? | No. «Luz» y «Mar» contienen tres letras distintas cada uno y tienen conjuntos diferentes. La salida solo conserva cuántas hay.
`);
curso('ml--knn','',`
En la recta hay ejemplos de clase A en 0 y 3 y de clase B en 2,1. Clasifica 2 por mayoría para k=1 y k=3 usando distancia absoluta. | A 2,1 hay distancia 0,1. Ese vecino es B. Con los tres vecinos hay dos votos A y uno B. La predicción cambia a A.
`);
curso('ml--kmeans',`
Dos colegios, situados en los kilómetros 1 y 5, aportan el mismo número de alumnos. Se busca una parada que minimice la suma de las distancias al cuadrado. ¿Dónde la situarías? | La media es el km 3. La suma (x−1)²+(x−5)² se escribe 2(x−3)²+8 y tiene allí su mínimo.
Un centro de reparto representa las entregas en 0, 2 y 4 km. Llega otra entrega en 18 km. ¿Cuánto se desplaza el centro medio? | La media inicial era 2. La nueva es 24/4=6 km. El punto alejado desplaza el centro 4 km.
Se agrupan temperaturas y distancias usando grados y metros. Se pasa la distancia a kilómetros sin normalizar nada. ¿Por qué podría cambiar qué muestras se agrupan? | En la distancia euclídea, el cuadrado de la coordenada de distancia pasa a pesar un millón de veces menos. Puntos antes lejanos pueden convertirse en vecinos.
Un almacén tiene centros en los kilómetros 2 y 8. Un pedido está en el km 5. ¿Determina por sí sola la regla del centro más cercano dónde asignarlo? | Las dos distancias son 3 km. Se necesita una regla de desempate. El coste inmediato es el mismo con ambas asignaciones.
Una ciudad compara dos particiones de sus barrios. Una tiene más grupos y menor dispersión interna. ¿Basta la dispersión para decidir cuántos centros abrir? | Al dar a cada barrio su propio centro, la dispersión puede bajar hasta cero. Hay que tener en cuenta el coste o una restricción sobre el número de centros.
`);
curso('ml--metrics','',`
Con TP=8, FP=2, FN=4 y TN=6, calcula precisión y sensibilidad para la clase positiva. | Hay diez positivos predichos, de los que ocho son verdaderos. La precisión es 8/10. Hay doce positivos reales y se encuentran ocho. La sensibilidad es 8/12.
Si un clasificador marca todos los ejemplos como positivos en un conjunto con 5 positivos y 95 negativos, ¿qué especificidad obtiene? | Ninguno de los 95 negativos se reconoce como negativo. La especificidad TN/(TN+FP) es 0/95=0.
Para precisión 1 y sensibilidad 1/2, calcula la media armónica F1. | F1=2PR/(P+R). Sustituir P=1 y R=1/2 da 1/(3/2)=2/3.
Si se duplican todas las entradas de una matriz de confusión, ¿cómo cambian la exactitud y el número total de errores? | En la exactitud se duplican numerador y denominador, por lo que su cociente no cambia. Los errores FP+FN se duplican.
`);
curso('ml--bayes',`
Un clasificador recibe 100 fichas azules y 20 rojas. Llevan estrella 10 de las azules y 10 de las rojas. Si solo ves una estrella, ¿qué probabilidad hay de que sea roja? | Entre las 20 estrellas, 10 son rojas. La probabilidad es 1/2. Entre todas las rojas también hay 10 estrellas, pero ese segundo cociente responde a otra pregunta.
Dos carpetas contienen igual cantidad de cartas. La primera tiene un 80 % con sello redondo y la segunda un 20 %. Se escoge una carta al azar y su sello es redondo. ¿De qué carpeta es más probable que proceda? | Imagina 100 por carpeta. Habría 80 sellos redondos en la primera y 20 en la segunda. La probabilidad de la primera entre los redondos es 80/100.
Una fábrica A produce nueve veces más piezas que B. Una marca aparece con el doble de frecuencia en B que en A. Al ver la marca, ¿qué fábrica resulta más probable? | Las oportunidades previas están en razón A:B=9:1. Ver la marca favorece a B por un factor 2 y deja A:B=9:2. A sigue siendo más probable.
Un filtro de correo cuenta dos veces la presencia de una palabra, como dos pistas independientes. ¿Por qué puede exagerar su seguridad? | La segunda detección ya queda determinada por la primera. Multiplicar de nuevo la razón de verosimilitudes equivale a tratar una sola observación como si fueran dos independientes.
Un lector de colores acierta siempre con las fichas verdes y se equivoca con una de cada diez fichas blancas, que etiqueta verde. Hay 10 verdes y 100 blancas. ¿Cuántas etiquetas verdes esperas y qué fracción serán correctas? | Se esperan 10 verdaderas verdes y 10 blancas mal etiquetadas. Entre las 20 etiquetas verdes esperadas, la mitad corresponde a fichas realmente verdes.
`,`
Para eventos A y B con P(B)>0, expresa P(A dado B) solo mediante P(A∩B) y P(B). ¿Qué cambia al invertir el condicionamiento? | P(A dado B)=P(A∩B)/P(B). Al invertirlo, el numerador es el mismo pero el denominador pasa a P(A), que también debe ser positivo.
Las probabilidades previas de A y su complemento son 1/4 y 3/4. Un dato E tiene verosimilitudes 0,6 y 0,2. Calcula la posterior de A. | Las dos masas conjuntas son 0,15 y 0,15. Al normalizar, P(A dado E)=0,15/0,30=1/2.
Las razones previas A:B son 2:3. Dos observaciones condicionalmente independientes en ambas clases tienen razones de verosimilitud 3 y 1/2 a favor de A. ¿Qué razón posterior queda? | Multiplica 2/3 por 3 y por 1/2. La razón final es 1. Ambas clases quedan equiprobables si son las únicas.
`);
curso('ml--pca',`
Un sensor registra parejas (1,1), (2,2) y (3,3). Si solo puedes guardar una coordenada por pareja, ¿qué dirección conserva toda la variación al centrar los datos? | Tras restar la media (2,2), los puntos quedan sobre la recta y=x. La proyección sobre su dirección conserva todas las diferencias. La perpendicular tiene variación cero.
Dos análisis de los mismos datos dan como primera dirección (1,0) y (−1,0). ¿Prueba esto que uno es erróneo? | Ambas direcciones describen la misma recta. Las puntuaciones cambian de signo, pero las proyecciones en el plano y la varianza explicada coinciden.
En una nube, las varianzas principales son 9, 3 y 0. Un informe conserva solo el primer componente y promete retener el 90 %. ¿Lo cumple? | La varianza total es 12. El primero retiene 9/12, es decir, el 75 %. Para superar el 90 % habría que conservar el segundo.
`,`
Sea una covarianza diagonal con entradas 4 y 1. Halla la varianza proyectada sobre el vector unitario (1,1)/√2. | La forma cuadrática uᵀΣu vale 4/2+1/2=5/2. Es menor que 4, la varianza de la primera dirección principal.
`);
curso('ml--recommend',`
Una lectora deja en blanco su puntuación de un libro. Otra le pone cero tras leerlo. ¿Qué error introduce guardar ambos registros como ceros? | El primer dato significa que se desconoce su opinión. El segundo expresa una valoración. Al mezclarlos se inventa una puntuación negativa y puede cambiar tanto la media como las recomendaciones.
Un catálogo recomienda siempre sus tres libros más leídos. ¿Qué ventaja y qué limitación tiene para una persona que acaba de registrarse? | Puede mostrar títulos desde el primer momento, usando la popularidad general. Aún no dispone de preferencias personales para distinguir dos lectores nuevos.
Una película obtiene cinco estrellas de una persona y otra obtiene una media de 4,8 en mil opiniones. ¿La primera cifra prueba que la primera gustará más? | No. Los promedios se basan en números de observaciones muy distintos. Una sola valoración deja mucha incertidumbre sobre otros espectadores.
Dos vecinos de gustos parecidos dan a un juego 4 y 2 puntos. Sus pesos de semejanza son 3 y 1. ¿Qué puntuación da una media ponderada? | Multiplica cada nota por su peso y divide entre la suma de pesos. Queda (3·4+1·2)/4=3,5 puntos.
Una prueba de recomendaciones entrena con datos de diciembre y pide predecir elecciones de noviembre de esas mismas personas. ¿Qué problema tiene la evaluación? | El sistema ha visto decisiones posteriores al momento que pretende simular. Para evaluar una recomendación real, corta el entrenamiento antes de la fecha de predicción.
Dos artículos parecen idénticos porque los dos únicos clientes que valoraron ambos les dieron la misma nota. ¿Qué información adicional comprobarías antes de recomendarlos como equivalentes? | Cuenta el solapamiento y busca valoraciones de más personas. La coincidencia entre solo dos clientes deja abierta la posibilidad de que difieran para otros gustos.
`,`
Con pesos de semejanza 1 y 2 y notas 2 y 5, halla la media ponderada. | La suma ponderada es 1·2+2·5=12 y el total de pesos es 3. La predicción es 4.
Si un predictor usa p=u·v, con u=(1,−2) y v=(3,1), calcula p y el cambio al sustituir v por (3,2). | El primer producto es 3−2=1. El segundo es 3−4=−1. Aumentar en una unidad la segunda componente de v cambia p en −2.
En un modelo de factores, demuestra que transformar u en 2u y v en v/2 conserva las predicciones basadas en u·v. | El producto escalar es lineal en cada argumento. Los factores escalares se multiplican entre sí dando 1. Los factores internos no quedan determinados de forma única por las puntuaciones.
`);
curso('mechanisms--arrows',`
En dos dibujos del mismo paso ácido–base, una flecha nace en un par libre y otra en un signo + aislado. ¿Cuál puede representar el movimiento de dos electrones? | La flecha debe salir de electrones existentes, como un par libre o un enlace. Una carga positiva aislada no es una pareja de electrones.
Una alumna une un par libre de OH⁻ al H de HCl y conserva también el enlace H–Cl. ¿Qué segunda flecha falta? | El hidrógeno no puede mantener dos enlaces ordinarios en este paso. Los electrones de H–Cl deben desplazarse al cloro. Quedan agua y Cl⁻, con la misma carga total inicial.
Un dibujo hace que dos formas de resonancia de un ion tengan los átomos en lugares diferentes. ¿Puede corregirse solo cambiando flechas electrónicas? | En resonancia se conserva el esqueleto nuclear. Hay que volver a situar los átomos en los mismos lugares y cambiar exclusivamente la distribución electrónica.
`,`
Al romper heterolíticamente A–B con la pareja hacia B, ¿qué fragmento recibe los dos electrones del enlace? | La punta señala el destino. B conserva la pareja y A pierde su participación en ese enlace.
Compara dos flechas de media punta con una de punta completa en un esquema electrónico. | Cada media punta representa un electrón. Una punta completa representa un par. Hay que especificar el destino de cada electrón para distinguir una rotura homolítica de una heterolítica.
Si un oxígeno neutro con dos enlaces y dos pares libres forma un enlace más con uno de sus pares, ¿qué carga formal adquiere? | Ahora tiene tres enlaces y un par libre. La cuenta es 6−2−3=+1. El paso redistribuye la carga y conserva la carga total.
Para A:⁻ + H–B → A–H + B:⁻, indica el origen y destino de las dos flechas. | Una va del par de A al H, formando A–H. La otra sale del enlace H–B y termina en B. No se crea una pareja electrónica nueva.
Un mecanismo cerrado empieza con carga neta cero y muestra como únicos productos dos iones de carga −1 y una especie neutra. ¿Qué puedes concluir? | Los productos sumarían −2. Falta alguna especie o hay cargas mal asignadas. Las flechas no pueden cambiar por sí solas la carga total del sistema.
`);
curso('mechanisms--sn2',`
En una simulación SN2 se duplica la concentración del sustrato y se reduce a la mitad la del nucleófilo, a temperatura constante. ¿Qué le pasa a la rapidez inicial? | La ley elemental es v=k[S][Nu]. Los factores de cambio son 2 y 1/2. Su producto es uno, así que la rapidez inicial se conserva.
`,`
Una etapa SN2 ideal ocurre en un centro estereogénico. ¿La inversión geométrica obliga siempre a intercambiar las etiquetas R y S? | El ataque posterior invierte la disposición geométrica. Las etiquetas se asignan con las prioridades de los sustituyentes del producto, que pueden cambiar al sustituir el grupo saliente. Hay que reasignarlas.
`);
curso('mechanisms--sn1',`
En un modelo de sustitución, el paso lento es la ionización del sustrato. Duplicar el nucleófilo no altera la rapidez inicial. ¿Demuestra esa única observación que solo hay un mecanismo posible? | Es compatible con una etapa lenta unimolecular cuya rapidez depende del sustrato. Otra etapa lenta independiente del nucleófilo también podría producir ese dato. Hacen falta otras observaciones para identificar el mecanismo.
`);
curso('mechanisms--elimination',`
Dos modelos sugieren eliminar H y un grupo saliente de carbonos vecinos. En una conformación rígida nunca pueden orientarse de forma antiperiplanar. ¿Qué dificultad tiene la descripción E2 habitual? | En esa vía la rotura de enlaces y la formación del doble enlace se acoplan mejor en la disposición antiperiplanar. Impedir esa geometría desfavorece esa trayectoria concreta.
Al comparar sustitución y eliminación ves que un producto conserva un enlace sencillo C–C y el otro tiene C=C. ¿Qué dato estructural buscarías para distinguirlos? | Busca el doble enlace nuevo y la pérdida de un H vecino junto con el grupo saliente. En sustitución se reemplaza el grupo sin formar necesariamente ese doble enlace.
`,`
En una etapa elemental E2 con v=k[S][B], se triplica [S] y se duplica [B]. Calcula v nueva/v inicial si k es constante. | La razón es 3·2=6. Ambos reactivos intervienen en la ley de esta etapa elemental.
`);
curso('mechanisms--carbonyl',`
En dos dibujos, un nucleófilo ataca al carbono de C=O. Uno mantiene además el enlace doble y dibuja cinco enlaces ordinarios en el carbono. ¿Qué redistribución resuelve el problema? | La pareja del enlace π se desplaza hacia el oxígeno al formarse el nuevo enlace. El carbono pasa a geometría aproximadamente tetraédrica con cuatro enlaces.
Una representación colorea el carbono de un carbonilo como parcialmente positivo. ¿Qué observación sobre el enlace justifica ese color aunque la molécula sea neutra? | El oxígeno atrae con mayor fuerza la densidad electrónica. El enlace queda polarizado hacia él y el carbono queda parcialmente positivo. Las cargas parciales no cambian la carga total.
`,`
Compara la geometría local de un carbono carbonílico sin otros enlaces múltiples con la de su aducto tetraédrico. ¿Cuántas direcciones de enlace σ tiene en cada caso? | Primero hay tres direcciones σ y una contribución π al carbonilo. Tras la adición hay cuatro direcciones σ alrededor del carbono.
`);
curso('mechanisms--synthesis',`
Dos rutas ideales hacia el mismo producto conservan el 80 % en cada una de dos etapas o el 65 % en una sola. Con igual cantidad teórica inicial, ¿cuál entrega más? | Dos etapas al 80 % dan 0,8²=0,64 del máximo. La etapa única al 65 % da 0,65. Hay que multiplicar rendimientos sucesivos.
Una maqueta representa una transformación que cambia un grupo funcional sin cambiar el esqueleto de cuatro carbonos. El producto dibujado tiene cinco. ¿Cuál es la primera comprobación? | Cuenta los átomos de carbono y busca una fuente para el quinto. Si el modelo excluye incorporaciones de carbono, falta un reactivo o sobra un átomo en el dibujo.
Una secuencia exige modificar una sola de dos funciones presentes. Un dibujo transforma las dos. ¿Qué propiedad habría que justificar antes de aceptar la ruta propuesta? | Hace falta selectividad entre las funciones en la etapa relevante. Que la transformación sea posible sobre una función aislada no garantiza que deje intacta a la otra.
Un equipo cambia el orden de dos operaciones en un plan. La segunda operación original necesitaba el grupo que creaba la primera. ¿Qué debe comprobar antes de aceptar el nuevo orden? | Dibuja el estado antes de cada operación. Si el grupo necesario aún no existe, esa operación carece de su sustrato previsto. El mismo inventario de operaciones no asegura el mismo resultado.
`,`
Una ruta tiene rendimientos fraccionarios p y q. Escribe su rendimiento total y evalúalo para p=0,75 y q=0,60. | La segunda etapa conserva la fracción q de lo que ya sobrevivió a la primera. La fracción total pq vale 0,45.
Una ruta de tres etapas retiene 90 %, 80 % y 50 %. ¿Cuál de estas últimas dos mejoras aporta más producto absoluto, subir la segunda a 90 % o la tercera a 60 %? | La base es 0,36. Mejorar la segunda da 0,9·0,9·0,5=0,405. Mejorar la tercera da 0,9·0,8·0,6=0,432. Conviene la segunda propuesta.
En el modelo A→B→C, ¿qué especie se cancela al sumar las ecuaciones y por qué? | B aparece como producto en la primera y reactivo en la segunda en igual cantidad. La suma neta es A→C. La cancelación no implica que B nunca se forme.
Dos ramas fabrican A y B para un ensamblaje A+B→P, en proporción 1:1. Llegan 0,8 mol de A y 0,5 mol de B. ¿Qué máximo de P admite esa etapa? | Cada mol de P exige un mol de cada componente. B limita a 0,5 mol de P. Sobran 0,3 mol de A si la etapa es cuantitativa.
Para n etapas idénticas con rendimiento r, 0<r<1, demuestra que añadir otra etapa del mismo rendimiento disminuye el rendimiento global. | El producto pasa de rⁿ a rⁿ⁺¹. La razón nuevo/anterior es r, menor que uno.
Un balance atribuye a un producto puro más moles de un elemento que los presentes en todos los reactivos de un sistema cerrado. ¿Qué condición formal incumple? | Incumple la conservación del número de átomos de ese elemento en una transformación química. Revisa coeficientes, fórmulas o entradas omitidas.
`);
curso('recursion--hanoi',`
Una torre tiene cuatro discos. Trasladar los tres pequeños requiere siete movimientos. ¿Cuántos movimientos mínimos hacen falta para trasladar los cuatro entre dos postes? | Traslada los tres pequeños al auxiliar, mueve el mayor una vez y lleva los pequeños encima. Son 7+1+7=15 movimientos.
Un registro de la solución mínima de Hanói con cinco discos pierde la fotografía del movimiento central. ¿Qué disco se mueve en ese instante? | Primero se trasladan los cuatro pequeños, lo que ocupa 15 movimientos. En el 16 se mueve el mayor. Los 15 restantes recolocan los pequeños.
Un robot puede ejecutar 100 movimientos. ¿Qué torre más alta puede trasladar siguiendo una solución mínima con tres postes? | Para n discos se necesitan 2ⁿ−1 movimientos. Seis discos requieren 63 y siete requieren 127. El máximo es seis.
Alguien promete trasladar tres discos legalmente entre dos postes de una instalación con tres postes en solo cinco movimientos. ¿Por qué es imposible? | Antes de mover el mayor deben estar juntos los otros dos en el auxiliar, lo que requiere al menos tres movimientos. El mayor requiere uno y recolocar los dos exige otros tres. El mínimo es siete.
`);
curso('recursion--collatz',`
Un simulador sustituye un entero positivo par por su mitad y uno impar mayor que uno por el triple más uno. Partiendo de 6, ¿cuántas actualizaciones necesita hasta llegar a 1 y qué demuestra ese ensayo? | La trayectoria es 6, 3, 10, 5, 16, 8, 4, 2, 1. Son ocho actualizaciones. El ensayo establece el resultado para ese inicio. Una prueba para todos los enteros necesitaría un argumento general.
`);
curso('recursion--steady',`
Cada semana se conserva la mitad del agua de un depósito y se añaden 3 litros. ¿Qué cantidad puede mantenerse igual de una semana a la siguiente? | Si hay x litros y debe seguir habiendo x, entonces x=x/2+3. La solución es 6 litros.
Un marcador se actualiza con x nuevo=(x+10)/2. Si empieza en 2, ¿cuál es su distancia a 10 después de tres actualizaciones? | La distancia inicial es 8. Cada promedio con 10 reduce a la mitad la diferencia. Tras tres pasos queda una distancia de 1.
Un termostato simulado usa x nuevo=12−x. Parte de 5. ¿Converge al único valor fijo? | Los primeros valores son 5, 7 y 5. El fijo sería 6, pero la trayectoria oscila entre dos valores y no se acerca a él.
Una población ficticia obedece x nuevo=2x y x=0 se mantiene fijo. ¿Es estable frente a una perturbación positiva pequeña? | Una perturbación ε pasa a 2ε, 4ε y así sucesivamente. El equilibrio es fijo al empezar exactamente en él, pero las desviaciones crecen.
Dos relojes numéricos usan la misma actualización x nuevo=0,8x+1 y empiezan con una diferencia de 5. ¿Qué diferencia queda tras dos pasos? | El término constante se cancela al restar las actualizaciones. La diferencia se multiplica por 0,8 dos veces. Queda 5·0,64=3,2.
`,`
Para x siguiente=ax+b, a≠1, determina el punto fijo. | Imponer x=ax+b da (1−a)x=b. El único punto fijo es b/(1−a).
Para la misma regla con a=1, clasifica los puntos fijos según b. | La condición x=x+b exige b=0. Si b=0 todos los puntos son fijos. Si b es distinto de cero, ninguno lo es.
`);
curso('recursion--counting',`
Una escalera de tres peldaños admite saltos de uno o dos. ¿Cuántas secuencias llevan exactamente hasta arriba? | Son 1+1+1, 1+2 y 2+1. El orden de los saltos distingue las dos últimas.
Una fila de cinco casillas se cubre con piezas de longitud 1 o 2. Si hay 5 formas de cubrir cuatro y 3 de cubrir tres, ¿cuántas hay para cinco? | Clasifica por la primera pieza. Con una de longitud 1 quedan cuatro casillas, y con una de longitud 2 quedan tres. Son casos disjuntos y suman 8.
Una organización se divide siempre en dos subgrupos hasta profundidad 3. Empieza con un grupo en profundidad cero. ¿Cuántos grupos distintos aparecen contando todos los niveles? | Los niveles tienen 1, 2, 4 y 8 grupos. La suma es 15. Contar solo los ocho finales omitiría los grupos que se subdividieron.
Un algoritmo cuenta las cadenas binarias de tres cifras. Divide por primera cifra y suma los recuentos de los dos casos. ¿Por qué no cuenta ninguna cadena dos veces? | Toda cadena empieza en cero o en uno, nunca en ambos. En cada caso quedan dos cifras libres con cuatro opciones. La suma es 8.
Una receta recursiva cuenta rutas hasta una casilla y declara que hay cero formas de recorrer cero pasos en el origen. ¿Qué falla si el primer paso se construye extendiendo rutas previas? | Hace falta contar la ruta vacía como una forma de estar en el origen. De lo contrario el primer paso extiende cero rutas y todos los recuentos quedan en cero.
Un robot puede moverse solo al este o al norte. Entra en una casilla interior desde su oeste por 7 rutas y desde su sur por 4. ¿Cuántas rutas llegan si ambas entradas siguen abiertas? | Cada ruta tiene una última entrada única. Las dos familias no se solapan y hay 7+4=11 posibilidades.
`);
curso('recursion--dragon',`
En una construcción de la curva del dragón, cada segmento se reemplaza por dos segmentos de longitud 1/√2 veces la anterior. Desde un segmento, ¿cuántos hay tras cinco reemplazos simultáneos? | Cada etapa duplica el número de segmentos. Tras cinco etapas hay 2⁵=32.
En la misma regla, una línea inicial mide 8 cm. ¿Qué longitud total tiene después de dos etapas si se suman los segmentos recorridos? | Cada etapa multiplica la longitud total por 2/√2=√2. Dos etapas multiplican por 2 y dejan 16 cm de recorrido.
Un dibujante reemplaza un segmento por dos perpendiculares iguales cuya suma vectorial debe unir los extremos originales separados 10 cm. ¿Qué longitud tendrá cada tramo? | Los dos tramos son catetos de un triángulo rectángulo isósceles con hipotenusa 10. Si miden a, 2a²=100 y a=5√2 cm.
Dos trazados del dragón son imágenes especulares entre sí. ¿Cambia el número de segmentos o su longitud total en una etapa fija? | La reflexión cambia las orientaciones y conserva las distancias. A cada segmento le corresponde otro igual de largo. El número y la suma se conservan.
Una tableta puede dibujar como máximo 1.000 segmentos. Parte de uno y duplica en cada etapa. ¿Cuál es la última etapa completa que puede dibujar? | 2⁹=512 cabe y 2¹⁰=1.024 supera el límite. La última completa es la novena.
`);
curso('acids--amino',`
En una maqueta de glicina se ven simultáneamente NH₃⁺ y COO⁻. ¿Cómo puede ser neutra la molécula? | Cuenta ambas cargas locales. +1 y −1 suman cero. Esta forma con dos cargas de signo opuesto se llama zwitterion.
Una muestra de glicina está en un medio muy ácido. ¿Qué forma predomina si tanto el grupo amino como el carboxilo están protonados? | Las formas protonadas son NH₃⁺ y COOH. Sus cargas suman +1.
En un modelo de alanina sin cadena lateral ionizable se eleva mucho el pH. ¿Qué carga neta esperas para la forma con ambos grupos desprotonados? | NH₂ es neutro y COO⁻ aporta −1. La carga neta es −1.
Dos moléculas en un campo eléctrico tienen cargas netas de +1 y −1. Ignorando otros efectos, ¿hacia qué electrodo tiende cada una? | El catión se desplaza hacia el electrodo negativo y el anión hacia el positivo. El campo actúa en sentidos opuestos sobre cargas de signo distinto.
Un aminoácido se encuentra en su punto isoeléctrico. ¿Podrías deducir que ninguna de sus moléculas tiene cargas locales? | El punto isoeléctrico fija la carga neta media en cero. Pueden coexistir cargas locales opuestas en una molécula y también distintas formas en la población.
Un modelo de cadena lateral ácida tiene pKa=4. Se observa a pH=5. ¿Cuál es la razón desprotonada/protonada y qué forma predomina? | Una unidad de pH por encima del pKa corresponde a una razón 10:1 en el modelo de equilibrio. Predomina la forma desprotonada.
Una mezcla contiene 30 moléculas con carga +1, 50 neutras y 20 con carga −1. ¿Está en un estado de carga media cero? | Suma las cargas: 30−20=10 unidades para cien moléculas. La media es +0,10, por lo que la distribución aún es positiva.
Una tabla da tres pKa ordenados 2, 4 y 9. Al aumentar el pH, las cargas predominantes cambian +1, 0, −1, −2. ¿Qué dos pKa rodean la forma neutra para estimar el pI? | La forma neutra queda entre las transiciones de pKa 2 y 4. En la aproximación usual, el pI es (2+4)/2=3.
`,`
Para una molécula con dos COO⁻, un NH₃⁺ y sin otras cargas, calcula la carga total. | Dos cargas −1 y una +1 suman −1.
Con pH=pKa, determina la fracción desprotonada en un único equilibrio ideal HA/A⁻. | Las dos concentraciones son iguales. A⁻ representa una de dos partes iguales y su fracción es 1/2.
En el equilibrio ideal HA ⇌ H⁺ + A⁻, el pH supera el pKa en dos unidades. ¿Qué fracción de HA y A⁻ permanece como HA? | La razón A⁻/HA es 100. Por cada 101 unidades totales hay una HA. La fracción protonada es 1/101.
Un aminoácido sin cadena lateral ionizable tiene pKa de 2,3 y 9,7. Estima su pI y explica por qué se promedian precisamente esos valores. | La forma de carga neta cero queda entre esas dos transiciones. En la aproximación de formas vecinas, (2,3+9,7)/2=6,0.
`);
curso('acids--ocean',`
Dos muestras de agua de mar pasan de pH 8,2 a 8,1 en condiciones comparables. ¿Aumenta la actividad de H⁺ y en qué factor? | El pH es el negativo del logaritmo decimal. Una bajada de 0,1 multiplica la actividad por 10^0,1, aproximadamente 1,26.
Un titular afirma que un cambio de pH 8,2 a 8,0 obliga a que el agua pase a ser ácida. ¿Qué parte del titular corregirías? | La caída significa acidificación. A temperatura ambiente y con la convención habitual, el agua puede seguir teniendo pH superior al neutro mientras se acidifica.
Una maqueta del sistema carbonato representa H⁺ + CO₃²⁻ ⇌ HCO₃⁻. Si aumenta H⁺ y las demás condiciones se mantienen inicialmente, ¿qué especie se consume en el reajuste hacia la derecha? | CO₃²⁻ acepta un protón y forma bicarbonato. Se consume parte del carbonato libre.
Un acuario tiene el mismo pH al inicio y al final del día. ¿Bastan esas dos medidas para concluir que el pH se mantuvo constante durante las 24 horas? | No. El pH pudo oscilar y regresar a su valor inicial. Medidas intermedias permitirían detectar una variación diaria.
Dos muestras del mismo volumen, a la misma temperatura y con igual pH, reciben el mismo pequeño aporte de ácido. El pH de una cambia menos. ¿Qué propiedad comparan los cambios? | Comparan la capacidad amortiguadora bajo esas condiciones. Igual pH inicial solo iguala la actividad de H⁺, sin fijar cuánto material amortiguador contiene cada muestra.
En dos estaciones se compara el producto de actividades de calcio y carbonato con la misma constante de solubilidad. En A la razón es 0,8 y en B es 1,3. ¿Cuál está sobresaturada en ese modelo? | La saturación corresponde a una razón igual a 1. B supera ese umbral y A queda por debajo. La comparación describe la tendencia termodinámica, sin fijar la velocidad del cambio.
`,`
Si la actividad de H⁺ se duplica, calcula el cambio de pH. | El cambio es −log₁₀2, aproximadamente −0,301. El resultado depende del cociente de actividades.
Dado pH=8, escribe la actividad adimensional de H⁺ en la convención pH=−log₁₀(a). | Deshaz el logaritmo: a=10⁻⁸.
Comprueba el balance de átomos y carga en CO₂+H₂O+CO₃²⁻→2HCO₃⁻. | A ambos lados hay dos carbonos, seis oxígenos y dos hidrógenos. La carga total es −2 en cada lado.
En Ω=a(Ca²⁺)a(CO₃²⁻)/K, mantén K y calcio constantes. Si Ω pasa de 1,2 a 0,9, ¿en qué proporción cambia el carbonato? | Ω es proporcional a su actividad. La razón nueva/inicial es 0,9/1,2=0,75. La disminución es del 25 %.
`);
curso('curves--catenary',`
Una cadena homogénea perfectamente flexible cuelga entre dos soportes a la misma altura sin otras cargas. ¿Dónde esperas su punto más bajo por simetría? | Al reflejar el sistema en la vertical media, las condiciones se conservan. La catenaria simétrica alcanza su mínimo a mitad de la separación horizontal.
Una cadena se modela por y=3cosh(x/3)−3 en metros. ¿Qué altura alcanza respecto al mínimo en x=3 si cosh(1)≈1,543? | En x=0 la altura es cero. En x=3 se obtiene 3(1,543−1)=1,629 m sobre ese mínimo.
`,`
Para y=a cosh(x/a), a>0, calcula la pendiente en x=0. | La derivada es sinh(x/a) por la regla de la cadena. En el origen sinh(0)=0.
Halla y″(0) para y=a cosh(x/a) y decide cómo cambia al aumentar a. | Derivar dos veces da y″=cosh(x/a)/a. En cero vale 1/a y disminuye cuando a aumenta.
Obtén la longitud de y=a cosh(x/a) desde x=−b hasta x=b, con a,b>0. | En el integrando de longitud aparece √(1+sinh²(x/a))=cosh(x/a). Su integral entre −b y b es 2a sinh(b/a).
`);
curso('curves--soap',`
Una película plana de jabón tiene dos caras expuestas y reduce el área de cada cara en 2 cm². Si la tensión superficial γ es la misma en ambas caras, ¿cuánto disminuye su energía superficial? | Se pierden 4 cm² de superficie total, que son 4·10⁻⁴ m². La energía disminuye en γ por esa área, es decir, 4·10⁻⁴γ julios si γ está en J/m².
`,`
Un rectángulo de área ab representa una película con dos caras. Con γ constante escribe la energía y su derivada respecto a a para b fijo. | La energía es 2γab. Su derivada parcial respecto a a es 2γb.
Una superficie mínima regular tiene curvaturas principales k₁ y k₂ en un punto interior. Si k₁=3 m⁻¹, calcula k₂. | La curvatura media es (k₁+k₂)/2 y debe ser cero. Por tanto k₂=−3 m⁻¹.
¿Basta que la primera variación de área sea cero para garantizar un mínimo global con el mismo borde? | No. La condición identifica una superficie estacionaria. Aún hay que examinar su estabilidad o comparar su área con la de competidoras admisibles.
`);
curso('curves--log-spiral',`
Una espiral decorativa duplica su radio en cada vuelta. Si empieza con 3 cm, ¿cuánto mide tras tres vueltas? | Cada vuelta aplica el mismo factor. El radio es 3·2³=24 cm.
Se recorta una espiral logarítmica y se la gira media vuelta. Su radio se triplica por vuelta completa. ¿Qué factor radial corresponde a media vuelta en el sentido de crecimiento? | El factor por dos medias vueltas es 3. Cada media vuelta multiplica por √3.
En dos fotografías de un surco espiral, radios medidos a intervalos angulares iguales son 2, 4, 8 y 2, 4, 6. ¿Cuál concuerda con crecimiento logarítmico de razón constante? | La primera serie mantiene razón 2. La segunda mantiene diferencia 2 y sus razones cambian. Las lecturas favorecen modelos distintos.
`,`
Para r=a exp(bθ), a>0, halla r(0) y dr/dθ. | Sustituir cero da a. Derivar la exponencial da br, proporcional al radio actual.
Si r(θ+π)=2r(θ) para una espiral logarítmica creciente, halla b. | Al dividir se obtiene exp(bπ)=2. Tomar logaritmos da b=ln(2)/π.
Con b<0, determina el límite de r=a exp(bθ) cuando θ tiende a +∞. ¿Llega al origen en un ángulo finito? | El límite es cero. Para todo ángulo finito la exponencial es positiva, así que el radio solo se aproxima al origen.
Escribe la forma lineal que permite representar una espiral r=a exp(bθ) en ejes θ y ln r. | Al tomar el logaritmo resulta ln r=ln a+bθ. La pendiente es b y la ordenada inicial es ln a.
Calcula la longitud de r=a exp(bθ), b>0, entre θ=0 y θ=T>0. | El elemento de arco es √(r²+(dr/dθ)²)dθ=r√(1+b²)dθ. Integra la exponencial para obtener a√(1+b²)(exp(bT)−1)/b.
`);
curso('numerics--bisection',`
Un sensor con respuesta continua pasa de una lectura negativa a una positiva entre los ajustes 2 y 6. El ajuste 4 da positivo. ¿Qué intervalo conservarías para encerrar un cero? | Conserva [2,4]. Sus extremos mantienen signos opuestos y la continuidad garantiza al menos un cero entre ellos.
Un programa de bisección empieza con amplitud 32 y necesita amplitud final como máximo 0,25. ¿Cuántas mitades hacen falta? | La amplitud tras n pasos es 32/2ⁿ. La condición exige 2ⁿ≥128 y bastan siete pasos.
Un equipo observa signos opuestos en −1 y 1 para f(x)=1/x y busca una raíz por bisección. ¿Qué falla en el diagnóstico? | La función es discontinua en cero y no se anula en ningún punto de su dominio. Los signos opuestos garantizan un cero solo si se cuenta con continuidad en todo el intervalo.
`);
curso('numerics--trapezoid',`
Un caudal sube linealmente de 2 a 6 L/s durante 4 s. ¿Qué volumen entra? | Para una recta, el área del trapecio es exacta. La media de los caudales extremos es 4 L/s y al multiplicar por 4 s entran 16 L.
Un medidor de potencia marca 0, 4 y 4 kW en las horas 0, 1 y 3. Si se interpola linealmente, ¿cuánta energía se consumió? | El primer intervalo aporta (0+4)/2·1=2 kWh. El segundo aporta 4·2=8 kWh. Total, 10 kWh.
Una señal de velocidad varía linealmente de −3 a +3 m/s en dos segundos. El área trapezoidal con signo es cero. ¿Qué distancia recorrió el objeto? | Las áreas negativa y positiva se cancelan en el desplazamiento. Para distancia suma sus magnitudes. Cada triángulo mide 1,5 m y en total son 3 m.
Un tramo tiene función convexa, por ejemplo f(x)=x² entre 0 y 1. ¿El área trapezoidal con solo los extremos queda alta o baja? | La cuerda está por encima de la gráfica convexa. Los extremos dan área 1/2 frente al valor exacto 1/3, por lo que se sobreestima.
Un aparato registra la potencia solo al empezar y terminar una hora. En ambos extremos da cero. ¿Asegura eso un consumo nulo en la hora? | No. Puede haber un pulso positivo entre las dos lecturas. El trapecio estimaría cero. Más muestras o un modelo de la variación permitirían detectar el pico.
Un registro tiene cuatro intervalos iguales de 1 s y valores 1, 3, 5, 3 y 1 m/s. Estima el desplazamiento. | Los promedios por tramo son 2, 4, 4 y 2 m/s. Al sumar las áreas se obtienen 12 m.
Un equipo tiene lecturas en 0, 2 y 5 minutos pero usa la misma anchura 2 en los dos trapecios. ¿Qué parte del cálculo debería cambiar? | Las anchuras son 2 y 3 minutos. Multiplica el promedio del segundo par por 3. La regla compuesta admite tramos desiguales si cada área usa su anchura real.
`);
curso('numerics--floating',`
Una pantalla decimal guarda tres cifras significativas y redondea tras cada operación. ¿Qué ocurre al sumar 0,001 a 100 y después restar 100? | La primera suma exacta es 100,001 pero se almacena como 100. La resta da cero. El incremento se perdió al redondear.
Dos equipos restan medidas cercanas 1,234 y 1,233, cada una con incertidumbre de hasta 0,0005. ¿Por qué la diferencia merece precaución? | La diferencia nominal es 0,001. El error absoluto puede alcanzar 0,001 al sumar las dos cotas. Un error pequeño respecto a cada entrada puede ser grande respecto a su diferencia.
`);
curso('numerics--ode-steps',`
Un depósito satisface y′=−0,1y por hora. Contiene 100 L. ¿Qué valor aproxima un paso de Euler de 2 h desde el inicio? | La pendiente inicial es −10 L/h. Mantenerla durante dos horas da un cambio −20 L y una estimación de 80 L.
Un equipo resuelve y′=y desde y(0)=1 hasta t=1. Compara un paso de Euler de tamaño 1 con dos pasos de tamaño 0,5. | Un paso da 2. Dos pasos dan primero 1,5 y luego 1,5+0,5·1,5=2,25. La segunda actualización usa una pendiente distinta.
Un modelo de decaimiento y′=−2y parte de y=1. Con paso de un segundo, Euler da −1. ¿Es físicamente creíble si y representa una cantidad de material? | La solución exacta e⁻²ᵗ permanece positiva. El valor negativo aparece por elegir un paso demasiado grande. Con h=0,25, el multiplicador de Euler es 0,5 y conserva la positividad.
`,`
Para y′=−ky con k>0, deduce la condición sobre h>0 para que Euler explícito reduzca la magnitud de un dato no nulo en cada paso. | El factor de actualización es 1−kh. Se requiere que su valor absoluto sea menor que uno, lo que equivale a 0<h<2/k.
`);
curso('cosmology--olbers',`
Imagina estrellas idénticas distribuidas uniformemente en un espacio estático y transparente. Una capa lejana de igual espesor tiene cuatro veces más estrellas que otra situada a la mitad de distancia. ¿Cómo se comparan sus aportes de luz si ignoras ocultaciones? | Cada estrella al doble de distancia aporta la cuarta parte. Cuatro veces más estrellas compensan esa pérdida. Capas de igual espesor contribuyen aproximadamente por igual.
Un planetario representa un universo con estrellas que llevan brillando solo un millón de años. ¿Puede llegar ya luz que haya viajado sin atajos durante dos millones de años desde su emisión? | No. El tiempo de viaje superaría el tiempo transcurrido desde que empezaron a emitir. La edad finita del modelo limita qué capas contribuyen.
Alguien explica un cielo oscuro solo con polvo que absorbe para siempre toda la luz. ¿Qué proceso falta en un modelo estacionario de larga duración? | El polvo absorbe energía, se calienta y emite radiación. Un balance estacionario debe incluir esa emisión y su espectro.
Dos exposiciones, una visible y otra en microondas, muestran brillos distintos. ¿Obliga la oscuridad visible a una ausencia de radiación de fondo? | No. La intensidad depende de la longitud de onda observada. Un fondo que emite principalmente fuera de la banda visible puede ser intenso para otro detector.
`);
curso('cosmology--cmb',`
En un modelo de expansión, el factor de escala se duplica mientras viaja una onda del fondo cósmico. ¿Cómo cambia su longitud de onda? | La longitud de onda comóvil permanece fija. La longitud física se multiplica por dos y la frecuencia se reduce a la mitad.
Dos regiones del fondo difieren en una parte en cien mil respecto a 2,7 K. ¿Cuál es la diferencia de temperatura en microkelvin? | Multiplica 2,7 K por 10⁻⁵. Da 0,000027 K, es decir, 27 μK.
`,`
Para radiación térmica que se enfría según T∝1/a, calcula T pasada/T actual si 1+z=1.100. | El cociente de factores de escala a actual/a pasada es 1+z. El cociente de temperaturas vale por tanto 1.100.
`);
curso('cosmology--nucleosynthesis',`
Una maqueta del universo temprano tiene 14 protones y 2 neutrones. Si todos los neutrones se incorporan a helio-4 y los demás protones quedan como hidrógeno, ¿qué fracción de nucleones está en helio? | Un núcleo de helio-4 reúne los dos neutrones y dos protones. Contiene 4 de los 16 nucleones, una cuarta parte.
En dos simulaciones con igual número inicial de protones y neutrones disponibles, una espera más tiempo antes de formar núcleos. Si durante la espera decaen neutrones libres, ¿qué tendencia esperas para el helio? | Quedan menos neutrones disponibles para reunir pares en helio-4. Si todo lo demás se mantiene comparable, disminuye la cantidad posible de helio.
Un gráfico muestra 25 % de helio por masa. ¿Equivale a decir que uno de cada cuatro núcleos es de helio si solo hay hidrógeno-1 y helio-4? | No. Cada núcleo de helio aporta aproximadamente cuatro veces la masa de uno de hidrógeno. Con 100 unidades de masa habría unas 6,25 unidades de recuento de helio y 75 de hidrógeno.
`,`
Comprueba el balance de número másico y carga en p+n→D+γ. | A la izquierda hay dos nucleones y una unidad de carga positiva. El deuterón tiene número másico 2 y carga +1. El fotón no aporta ninguno de los dos.
Calcula la fracción aproximada de masa de helio para una razón inicial neutrones/protones r≤1, si todos los neutrones acaban en helio-4. | Con N neutrones hay N/2 núcleos de helio, que reúnen 2N nucleones. Dividir por N+P da 2r/(1+r), despreciando las pequeñas diferencias de masa.
En ese modelo ideal, observa una fracción másica de helio Y=0,20. Recupera r. | De Y=2r/(1+r) se obtiene r=Y/(2−Y)=0,20/1,80=1/9.
Para 10 núcleos de helio-4 y 90 protones libres, halla por separado la fracción de núcleos y la fracción aproximada de masa en helio. | Por recuento hay 10/100=10 %. Por nucleones, el helio aporta 40 de 130, aproximadamente 30,8 %.
`);
curso('cosmology--geometry',`
En un modelo bidimensional, un triángulo geodésico pequeño tiene ángulos 65°, 70° y 50°. ¿Qué signo sugiere la curvatura media en su interior? | Suman 185°, con exceso respecto de 180°. Para un triángulo simple con lados geodésicos ese exceso corresponde a curvatura gaussiana integrada positiva.
`);
curso('quantumcomp--entangle',`
Dos laboratorios miden siempre en la base 0/1 y observan 00 y 11 con igual frecuencia, sin resultados distintos. ¿Bastan esos registros para distinguir un estado de Bell de una mezcla clásica de 00 y 11? | Ambos modelos producen las mismas estadísticas en esa base. Para distinguirlos hace falta información de otra base, sensible a la coherencia entre las dos amplitudes.
`);
curso('quantumcomp--errors',`
Se codifica un bit clásico en tres copias. Se recibe 101. Si hubo como máximo una inversión, ¿qué bit se envió y qué posición cambió? | La mayoría es 1 y 101 difiere de 111 solo en la segunda posición. Bajo la hipótesis dada, se envió 1 y cambió la segunda copia.
Un registro codificado como 000 llega como 110. ¿Por qué la regla de mayoría falla si se permiten dos inversiones? | La mayoría da 1 aunque se envió 0. La garantía de corrección dependía de que hubiese a lo sumo un error.
Dos equipos miden en un código cuántico los valores lógicos individuales o solo las paridades entre posiciones. ¿Por qué las paridades pueden ser preferibles? | Las paridades permiten localizar ciertas inversiones sin revelar directamente si el estado lógico era 0 o 1. Medir ese valor revelaría información y podría destruir una superposición.
Un código corrige inversiones de bit aisladas. ¿Puede un informe concluir que también corrige cualquier error de fase aislado solo porque ambos afectan a un cúbit? | El tipo de error importa. En el código de repetición de bits, una fase puede modificar una superposición lógica sin cambiar las paridades de bits. Hace falta verificar qué errores distingue el código.
`,`
Para tres inversiones independientes de probabilidad p, calcula la probabilidad de que falle la mayoría. | Falla con exactamente dos o con tres inversiones. La suma es 3p²(1−p)+p³=3p²−2p³.
En la palabra 010 mide paridades s₁=b₁⊕b₂ y s₂=b₂⊕b₃. ¿Cuál es el síndrome y qué posición indica para una sola inversión sobre una repetición? | Ambas paridades valen 1. La posición común a los dos desacuerdos es la central.
`);
curso('quantumcomp--shor',`
Una rueda marca las potencias de 2 módulo 15. Partiendo de 1, se observan 2, 4, 8, 1. ¿Cuál es el periodo y qué significa el regreso a 1? | El primer exponente positivo que devuelve 1 es 4. A partir de ahí el patrón de residuos se repite al seguir multiplicando por 2.
En una demostración educativa de factorización con N=15 se conoce el periodo 4 de 2. ¿Cómo se obtienen factores mediante los números vecinos a 2²? | Como 2²=4, los vecinos son 3 y 5. Los máximos comunes divisores con 15 son 3 y 5. Su producto recupera 15.
En una rueda modular se prueba la base 14 para N=15. Tiene periodo 2. ¿Por qué ese periodo par no proporciona por sí solo dos factores útiles? | 14 es −1 módulo 15. Su potencia a medio periodo sigue siendo −1, de modo que los máximos comunes divisores de 13 y 15 con 15 son 1 y 15.
Una alumna propone usar la base 6 para N=15 y descubre que no son coprimos. ¿Qué información tiene antes de buscar un periodo? | El máximo común divisor es 3. Ya ha encontrado un factor no trivial de 15 mediante el cálculo clásico.
En un experimento de periodos se propone r=3 para la base 2 módulo 15. ¿Cómo descartarlo sin repetir toda la medición? | Calcula 2³=8. Como no es congruente con 1 módulo 15, ese candidato no es un periodo multiplicativo. Un candidato medido se puede verificar clásicamente.
`);
curso('graphs--shortest','',`
En un grafo no dirigido con pesos AB=9, AC=2, CB=3, ¿cuál es la distancia de A a B? | El enlace directo cuesta 9, pero A–C–B cuesta 2+3=5. Con las aristas dadas, el mínimo es 5.
En un grafo con todos los pesos 1, ¿qué mide la distancia mínima y qué búsqueda la recupera por capas? | Mide el número mínimo de aristas. La búsqueda en anchura visita primero todos los vértices a distancia k antes de continuar con k+1.
En un grafo dirigido se tienen S→A=2, S→B=5 y B→A=−6. ¿Qué distancia verdadera tiene A desde S y por qué falla cerrarlo al descubrir coste 2? | La ruta por B cuesta −1. Una arista negativa permite mejorar después una distancia ya considerada definitiva.
Si sumas 1 al peso de cada arista, ¿se conservan siempre los caminos de coste mínimo? Usa una ruta de una arista de peso 5 y otra de tres aristas de coste total 4. | Antes gana la ruta de tres. Después cuestan 6 y 7 respectivamente, así que gana la directa. El incremento depende del número de aristas.
`);
curso('graphs--hamilton','',`
¿Puede un grafo simple con más de dos vértices y uno de grado 1 tener un ciclo hamiltoniano? | No. Un ciclo tendría que entrar y salir por dos aristas distintas del vértice, que dispone solo de una.
En el ciclo A–B–C–D–A, ¿hay camino hamiltoniano entre A y C? | Un camino que visite los cuatro vértices tiene tres aristas. En este ciclo bipartito, A y C están en la misma parte, y tras tres aristas se termina en la parte opuesta. Es imposible.
¿Cuántos ciclos hamiltonianos no orientados tiene K₄ si se identifican recorridos invertidos y cambios del punto inicial? | Fija un vértice inicial y permuta los otros tres, dando 3!=6 recorridos. Cada ciclo aparece en dos sentidos, así que hay 3.
¿Puede un grafo bipartito con partes de tamaños 3 y 4 admitir un ciclo hamiltoniano? Justifícalo. | Un ciclo alterna partes y vuelve a la inicial. Utiliza el mismo número de vértices de ambas. No puede incluir los siete.
`);
curso('graphs--smallworld','',`
En una cadena de 8 vértices la distancia del primero al último es 7. Añade solo una arista entre esos dos extremos. ¿Cuál pasa a ser su distancia y qué ocurre con las demás distancias mínimas? | Entre los extremos pasa a 1. Cualquier ruta previa sigue existiendo, así que ninguna distancia mínima aumenta.
¿Es suficiente observar una distancia media pequeña para concluir que hay a la vez alta agrupación local? Da un ejemplo. | En una estrella, dos hojas cualesquiera distan dos pasos como máximo, pero sus vecinos no forman triángulos. La distancia corta no implica por sí sola alta agrupación.
`);
curso('climate--budget',`
Un planeta absorbe en promedio 240 W/m² y emite 238 W/m². ¿Pierde o acumula energía y a qué ritmo por unidad de área? | El saldo entrante menos saliente es +2 W/m². Acumula 2 J por segundo y metro cuadrado mientras dure el desequilibrio.
Dos superficies reciben la misma luz. Una refleja el 20 % y otra el 40 %. Si llega una potencia de 100 W a cada una y no transmiten luz, ¿cuál absorbe más? | La primera absorbe 80 W y la segunda 60 W. Mayor reflectividad deja menos energía disponible para la absorción.
Un planeta mantiene la misma entrada de energía y reduce su emisión durante una década. ¿Basta la potencia instantánea actual para conocer la energía total acumulada durante esos años? | Hay que conocer cómo cambió el saldo con el tiempo. La energía acumulada es la integral del desequilibrio; un único dato instantáneo no determina toda esa historia.
`,`
Con irradiancia solar S y albedo α, escribe la potencia absorbida por una esfera de radio R iluminada desde una sola dirección. | Intercepta luz con área proyectada πR² y absorbe la fracción 1−α. Resulta (1−α)SπR².
Deduce el flujo solar absorbido medio sobre toda la superficie de esa esfera. | Divide la potencia absorbida entre 4πR². El promedio global es (1−α)S/4.
Usa S=1.360 W/m² y α=0,30 para calcular ese promedio global. | El flujo medio incidente es 340 W/m². Se absorbe el 70 %, lo que da 238 W/m².
Para un emisor ideal de flujo σT⁴, ¿por qué factor cambia el flujo si T aumenta un 10 % en kelvin? | Sustituye 1,1T. El factor es 1,1⁴=1,4641. El aumento es del 46,41 %.
Si un modelo de una sola capa exige σT⁴=F con F positivo, halla la razón de temperaturas cuando F se duplica. | Dividir las ecuaciones da (T₂/T₁)⁴=2. La razón positiva es la raíz cuarta de 2, aproximadamente 1,189.
Un desequilibrio constante de 1 W/m² dura 10⁶ s. ¿Qué energía por unidad de área corresponde? | Un vatio es un julio por segundo. Multiplica 1 por 10⁶ para obtener 10⁶ J/m².
`);
curso('populations--competition',`
Dos especies de plantas usan la misma luz. En un modelo, cada planta B equivale a media planta A en el efecto de sombreado sobre A. Si hay 40 A y 20 B, ¿cuál es la densidad equivalente para A? | A sufre el efecto de 40 plantas propias y de 0,5·20=10 equivalentes externos. El total equivalente es 50 A.
Un modelo predice crecimiento de A cuando A+2B<80. El campo tiene A=30 y B=30. ¿Crece A según el modelo? | Sustituye: 30+2·30=90, mayor que 80. La condición de crecimiento falla y, si la ley logística usa el signo de 1−90/80, A disminuye.
Dos parques observan iguales cantidades de dos plantas hoy. ¿Basta una fotografía para saber si compiten entre sí? | Una abundancia simultánea no determina cómo cambia la tasa de crecimiento de una al variar la otra. Se necesitan más datos o una comparación que separe otros efectos.
En una pradera sin la especie B, A se estabiliza en 60. Al añadir pocas B, su tasa de crecimiento por individuo es positiva. ¿Qué indica eso sobre el estado de A sola? | Las B raras aumentan cerca de ese estado. En el modelo, la población de A sola no es estable frente a esa invasión. El signo inicial todavía no determina el equilibrio final.
Un modelo distingue el efecto de B sobre A del efecto de A sobre B. Alguien propone usar un único coeficiente porque ambas interactúan en la misma parcela. ¿Está justificado? | Las unidades y la intensidad por individuo pueden diferir. Una planta grande puede sombrear mucho a una pequeña sin recibir el mismo efecto. Se necesitan datos para igualar los coeficientes.
`);
curso('populations--metapop',`
Hay 40 lagunas y en 10 hay ranas. El modelo registra solo si cada laguna está ocupada. ¿Qué fracción hay y qué dato sobre la abundancia se pierde? | La fracción ocupada es 10/40=0,25. El registro no distingue una laguna con una rana de otra con cien.
Se pierde la población local de una isla, pero otras siguen ocupadas. ¿Puede aumentar otra vez el número de islas ocupadas sin que aparezcan islas nuevas? | Sí. Individuos procedentes de islas ocupadas pueden recolonizar la vacía. La extinción local y la extinción de toda la red son sucesos distintos.
En el modelo dp/dt=cp(1−p)−ep, c=0,4 y e=0,1. ¿Qué fracción positiva puede mantenerse constante? | Con p>0, la igualdad de ganancias y pérdidas da c(1−p)=e. La fracción de equilibrio es 1−0,1/0,4=0,75.
Un archipiélago tiene todas sus islas ocupadas al comienzo. Según el mismo modelo, ¿puede la colonización aumentar todavía la fracción en ese instante? | Con p=1 el factor de islas vacías 1−p es cero. La colonización no añade ocupación en ese instante. Si e>0 sí hay pérdidas.
`);
curso('trigid--combining',`
Una rueda proyecta sobre una pantalla x=3cos t+4sen t en centímetros. ¿Cuál es la mayor distancia posible de la proyección al origen? | Los coeficientes forman el vector (3,4), de longitud 5. El vector (cos t,sen t) es unitario. Su producto escalar llega a 5 cuando ambos se alinean.
Dos altavoces ideales producen en un punto señales sen t y sen(t+π) de igual amplitud. ¿Qué amplitud tiene la suma y qué cambia si se duplica solo la segunda? | La segunda es −sen t. Al sumar las dos primeras señales se cancelan. Con la segunda duplicada queda −sen t, de amplitud 1.
`);
curso('trigid--products',`
Un mezclador multiplica las señales cos(2π·12t) y cos(2π·10t), con t en segundos. ¿Qué dos frecuencias aparecen en la salida ideal? | El producto de cosenos es la mitad de la suma de los cosenos de la diferencia y de la suma de fases. Aparecen 2 Hz y 22 Hz, cada uno con coeficiente 1/2.
`);
curso('trigid--proofs',`
Una alumna comprueba una identidad trigonométrica en 0°, 30° y 60°. ¿Qué aportan esas pruebas y qué argumento adicional exigirías? | Los tres casos pueden detectar fallos y confirman la igualdad en esos ángulos. Una identidad exige un razonamiento válido para todo ángulo de su dominio, por ejemplo transformar un miembro en el otro con igualdades justificadas.
En dos apuntes se escribe sen²x/(1−cos x)=1+cos x. ¿Por qué hay que revisar x=0 antes de copiar la igualdad como regla para todo x? | El numerador equivale a (1−cos x)(1+cos x). Cancelar el primer factor exige que sea distinto de cero. En x=0 la izquierda no está definida, aunque la derecha valga 2.
`);
curso('trigid--equations',`
Una rueda completa una vuelta cada 12 s. Su altura relativa al centro es sen(2πt/12). ¿Cuándo vale 1/2 en la primera vuelta, contando desde t=0? | Las fases son π/6 y 5π/6. Multiplicar por 12/(2π) da 1 s y 5 s.
Dos sensores dan sen t y cos t. ¿En qué momentos de 0≤t<2π coinciden? | Cos t no puede ser cero en una solución, pues entonces sen t es ±1. Dividir da tan t=1, cuyas soluciones en la vuelta son π/4 y 5π/4.
Un modelo de vibración requiere 2cos t=3. La calculadora no da un ángulo real. ¿Falta buscar otra vuelta? | No. Para todo ángulo real, cos t está entre −1 y 1, por lo que 2cos t no supera 2 en ninguna vuelta.
`);
curso('linalg--span',`
Un robot puede combinar cualquier cantidad real, incluso negativa, de los movimientos (1,0) y (2,0). ¿Puede llegar desde el origen a (3,1)? | Toda combinación mantiene la segunda coordenada en cero. Los movimientos generan la recta horizontal y (3,1) queda fuera.
Dos motores desplazan una plataforma en direcciones (1,1) y (1,−1). ¿Qué ajustes reales permiten un desplazamiento (4,0)? | Si los ajustes son a y b, la salida es (a+b,a−b). La segunda coordenada exige a=b y la primera 2a=4. Ambos ajustes valen 2.
Un mando solo permite cantidades no negativas de (1,0) y (0,1). Un técnico dice que por generar el plano completo puede llegar a (−1,2). ¿Qué condición olvidó? | El espacio generado admite coeficientes reales de ambos signos. Con coeficientes no negativos el mando solo llega al primer cuadrante y sus bordes.
Una cámara conserva las componentes (1,0,0) y (0,1,0). ¿Qué conjunto de direcciones espaciales puede reconstruir sin otro sensor? | Las combinaciones tienen forma (a,b,0). Se obtiene el plano de tercera coordenada cero, sin información sobre desplazamientos perpendiculares.
Un diseño ya dispone de los vectores u y v. Añadir un tercer control que produce 2u−3v, con intensidades reales libres, ¿amplía los desplazamientos posibles? | No. El nuevo desplazamiento ya es combinación de los anteriores. Cualquier uso del control se puede sustituir por los ajustes correspondientes de u y v.
`);
curso('linalg--composition',`
Un programa duplica la coordenada x y otro intercambia x e y. Para el píxel (2,3), ¿coinciden los dos órdenes? | Duplicar x primero da (4,3) y al intercambiar queda (3,4). Hacer primero el intercambio da (3,2) y al duplicar x queda (6,2).
Una imagen se gira 90° alrededor del origen y después se proyecta en el eje x. ¿Qué ocurre con el vector (1,0) si el giro es antihorario? | El giro lo lleva a (0,1). La proyección posterior borra la componente vertical y da (0,0).
`);
curso('linalg--svd',`
Una deformación lineal de una lámina tiene valores singulares 4 y 1/2. Un círculo de radio 3 se transforma en una elipse. ¿Cuánto miden sus semiejes? | Los valores singulares son factores de estiramiento en direcciones principales ortogonales. Multiplicando el radio por cada factor se obtienen 12 y 1,5.
`);
curso('geometry--transformations',`
Una baldosa marcada en (2,3) se refleja en el eje vertical y luego se traslada 5 unidades a la derecha. ¿Dónde termina? | Reflejar en el eje y cambia el signo de x y da (−2,3). La traslación lleva ese punto a (3,3).
Dos mapas del mismo parque tienen factor de escala 3 entre sus longitudes dibujadas. ¿Cómo cambia el área dibujada del mismo estanque? | Cada dimensión lineal se triplica. El área se multiplica por 3²=9.
Una esquina de una mesa se refleja dos veces sobre la misma recta. ¿Qué ocurre con cualquier punto y con la orientación final de un triángulo marcado? | La primera reflexión invierte el lado y la segunda recupera el punto inicial. La composición es la identidad, por lo que se recupera también la orientación.
`);
curso('geometry--coordinates',`
En un plano en metros, una fuente está en (−2,3) y un banco en (4,3). ¿Dónde colocarías una luz en la mitad exacta del segmento? | Promedia las coordenadas por separado. Resulta ((−2+4)/2,(3+3)/2)=(1,3).
Un barco sale del punto (1,−2) km y llega a (4,2) km. ¿Cuál es su distancia en línea recta y bastan esos datos para saber la longitud de su ruta real? | Los cambios son 3 y 4. La distancia directa es √(9+16)=5 km. Una ruta curva podría ser más larga.
Un jardín rectangular tiene vértices (−1,−2), (5,−2) y (−1,1), con lados paralelos a los ejes. ¿Qué vértice falta y qué área tiene? | El cuarto combina x=5 con y=1. Los lados miden 6 y 3 unidades, de modo que el área es 18 unidades cuadradas.
`);
curso('forces--equilibrium','',`
Sobre un punto actúan (3,4) N y (−1,2) N. Halla la tercera fuerza que permite equilibrio. | Las dos primeras suman (2,6) N. La tercera debe ser la opuesta, (−2,−6) N.
Dos fuerzas de 5 N se aplican al mismo punto. ¿Qué ángulo deben formar para equilibrarse sin otras fuerzas? | La suma vectorial debe ser cero. Magnitudes iguales se cancelan si sus direcciones son opuestas, a 180°.
Una fuerza de 12 N actúa perpendicularmente a una barra a 0,30 m del apoyo. ¿Qué fuerza perpendicular en sentido de giro opuesto a 0,20 m compensa su momento? | El momento es 12·0,30=3,6 N·m. La fuerza buscada cumple F·0,20=3,6, luego F=18 N.
Dos fuerzas paralelas opuestas de igual magnitud actúan sobre rectas distintas. ¿Basta que su suma sea cero para el equilibrio de un sólido rígido? | La resultante traslacional es cero, pero forman un par con momento igual a la fuerza por la separación perpendicular. Para equilibrio hay que anular también el momento total.
Un cuerpo puntual está en equilibrio bajo tres fuerzas. Conocidas solo las magnitudes de dos de ellas, 3 y 4 N, ¿qué intervalo de magnitudes puede tener la tercera? | La tercera tiene la magnitud de la suma de las otras dos. Según el ángulo, esa suma varía entre 4−3=1 y 4+3=7 N, inclusive.
`);
curso('equilibrium--ice',`
Para A⇌B, una mezcla empieza con concentraciones 0,80 y 0,20 mol/L. En equilibrio A vale 0,50 mol/L. A volumen fijo, ¿cuánto B hay? | Se consumieron 0,30 mol/L de A. La proporción 1:1 crea lo mismo de B. El valor final es 0,50 mol/L.
En A⇌2B, partiendo solo de A, la concentración de B aumenta 0,40 mol/L. ¿Cuánto A se consumió a volumen constante? | Cada mol consumido de A forma dos de B. El cambio de A es −0,20 mol/L.
Una tabla para A+B⇌C parte de A=0,20 M y B=0,50 M. Una raíz matemática da avance x=0,30 M hacia productos. ¿Es admisible? | Daría A final=0,20−0,30=−0,10 M. Una concentración negativa descarta esa raíz. El avance máximo en ese sentido es 0,20 M.
En una caja cerrada con A⇌B y concentraciones iguales al principio, K=4 para B/A. ¿En qué sentido debe avanzar el sistema ideal? | El cociente inicial es 1. Para acercarse a 4 debe aumentar B respecto de A. Avanza en el sentido de formación de B.
Dos grupos usan cambios −x para A y +x para B en 2A⇌B. ¿Qué comprobación revela el fallo? | La estequiometría exige perder dos unidades de A por cada unidad de B formada. Si B aumenta x, el cambio de A debe ser −2x, suponiendo volumen constante.
`);
curso('operaciones-radicales',`
Dos varillas miden √12 y √27 cm. Al unirlas sin solapar, ¿qué longitud exacta resulta? | Extrae cuadrados perfectos: √12=2√3 y √27=3√3. La suma es 5√3 cm.
Una loseta cuadrada tiene área 18 cm². ¿Cuál es su perímetro exacto? | El lado positivo es √18=3√2 cm. Cuatro lados suman 12√2 cm.
Dos terrenos cuadrados tienen áreas 8 y 2 m². ¿Qué razón guardan sus lados? | Divide las raíces positivas. √8/√2=√4=2. El primero tiene el doble de lado.
Un plano representa una longitud como √(x²) metros y se permite que el parámetro x sea negativo. ¿Qué número escribirías si x=−5? | El área algebraica bajo la raíz es 25 y su raíz principal es 5. En general √(x²) es el valor absoluto de x.
`);
curso('limits--archimedes',`
Una máquina añade tramos de 1/8 m. ¿Cuántos tramos completos necesita como mínimo para superar estrictamente los 10 m? | Ochenta tramos llegan justo a 10. Para superar esa distancia hace falta el siguiente, el número 81.
Una lente resuelve anchuras estrictamente mayores que cero. Una sucesión de marcas mide 1/n cm. ¿Desde qué n son menores que 0,001 cm? | Resuelve 1/n<0,001. Sale n>1.000, de modo que el primer entero válido es 1.001.
Dos mediciones reales a<b están separadas por δ. ¿Cómo elegirías una cuadrícula de paso 1/n menor que esa separación? | Busca un entero n mayor que 1/δ. La propiedad arquimediana garantiza su existencia. Al invertir las cantidades positivas queda 1/n<δ.
Una ficha avanza 0,01 m salvo que se le imponga un número máximo de pasos. ¿Podría rebasar cualquier distancia finita en una cantidad finita de pasos si no hay ese límite? | Para una distancia D basta elegir un entero n>100D. El recorrido 0,01n supera D. El número necesario depende de la distancia.
`);
curso('polinomios-ruffini',`
Una calibración tiene error E(t)=t³−4t+3. ¿Es t−1 un factor y qué significa en t=1? | E(1)=1−4+3=0. Por el teorema del factor, t−1 divide E sin resto. En ese instante el modelo de error da cero.
Un programa divide P(x)=x³+2x+5 entre x−2 y devuelve resto 9. ¿Cómo comprobar el dato sin repetir la división entera? | Evalúa P(2)=8+4+5=17. El teorema del resto obliga a que el resto sea 17. El valor 9 falla la comprobación.
Un taller diseña una pieza con volumen formal V(x)=x³+ax²−4x−4 y quiere que x+1 sea un factor. ¿Qué a necesita? | Impón V(−1)=−1+a+4−4=a−1=0. Por tanto a=1.
`);
curso('flight--terminal','',`
Para una caída con rapidez v hacia abajo y resistencia kv² hacia arriba, halla la rapidez terminal y sus unidades si k se mide en kg/m. | El equilibrio de fuerzas exige kv²=mg. La raíz positiva es √(mg/k). Dentro de la raíz las unidades son m²/s², por lo que resulta m/s.
Dos objetos tienen el mismo coeficiente k de resistencia cuadrática en el mismo campo. Si una masa es cuatro veces la otra, ¿qué razón hay entre sus velocidades terminales en magnitud? | En este modelo v terminal es proporcional a √m. El objeto de masa cuádruple tiene el doble de rapidez terminal.
`);
curso('flight--lift',`
Una maqueta en un túnel de viento mantiene constantes densidad, superficie y coeficiente de sustentación. Si la rapidez aumenta de 10 a 15 m/s, ¿por qué factor cambia la sustentación? | En esas condiciones la sustentación es proporcional a v². El factor es (15/10)²=2,25.
`);
curso('blackholes--curvature','',`
Dos partículas de prueba en caída libre experimentan aceleraciones iguales en el mismo instante. ¿Basta medir la aceleración de una para conocer la curvatura en su entorno? | Una aceleración referida a coordenadas depende del sistema. Para detectar curvatura local se estudian, por ejemplo, aceleraciones relativas de trayectorias libres cercanas, controlando su separación y velocidad relativa inicial.
En el límite newtoniano, la magnitud del gradiente radial del campo GM/r² es 2GM/r³. ¿Por qué factor cambia al duplicar r? | La dependencia es r⁻³. Al duplicar r, el gradiente queda en una octava parte, para la misma masa.
`);
curso('blackholes--orbits',`
Dos agujeros negros ideales sin rotación tienen masas M y 3M. Para cada uno el radio de la órbita circular estable más interna es 6GM/c². ¿Cómo se comparan esos radios en kilómetros y en unidades GM/c² propias? | En kilómetros la longitud escala con la masa, por lo que el segundo radio es triple. Medido cada uno en su propia unidad GM/c², ambos valen 6.
`);
curso('control--balance',`
Un termostato pretende mantener 20 °C. Al medir 22 °C aumenta la calefacción. ¿Qué efecto tiene esa decisión sobre el error si calentar eleva la temperatura? | La desviación inicial es de +2 °C. Aumentar la calefacción la agranda en ese instante. La acción tiene el signo opuesto al de una corrección estabilizadora.
Un robot compensa una inclinación con un retraso largo. Cuando actúa, ya se inclina hacia el otro lado. ¿Por qué una corrección grande puede aumentar la oscilación? | La orden responde al error antiguo. Si la desviación cambió de signo, el empuje puede reforzar la actual. Importan tanto la ganancia como el retraso.
`);
curso('emwaves--arrays',`
Dos antenas idénticas emiten en fase. En cierto punto las distancias difieren exactamente en una longitud de onda. ¿Cómo llegan las fases en un medio uniforme? | Una longitud de onda de camino añade un ciclo completo. Las fases vuelven a coincidir y las amplitudes se refuerzan.
Dos emisores coherentes llegan a un receptor con igual amplitud y una diferencia de camino de media longitud de onda. ¿Qué ocurre si emiten en fase y tienen la misma polarización? | La diferencia de propagación equivale a π radianes. Las amplitudes iguales se cancelan idealmente en ese punto.
`);
curso('algebras-no-asociativas',`
Un programa reordena los paréntesis de (u×v)×w al procesar vectores. Prueba u=v=(1,0,0) y w=(0,1,0). ¿Es una simplificación válida? | El primer producto u×v es cero, así que la expresión original vale cero. En u×(v×w), el producto interior es (0,0,1) y el exterior es (0,−1,0). Los resultados distintos descartan la regla general.
`);
curso('asintotas-continuidad',`
Un sensor sigue y=(t²−1)/(t−1) para t distinto de 1. Se puede fijar una lectura especial en t=1. ¿Cuál haría continua la señal? | Factoriza t²−1=(t−1)(t+1). Fuera del punto la señal vale t+1 y tiende a 2. Definir la lectura especial como 2 elimina el hueco.
`);
curso('electricity--parallel','',`
Dos resistencias ideales positivas iguales de valor R están en paralelo. Se añade una tercera de 2R también en paralelo. Halla la equivalente. | Las conductancias se suman: 1/R+1/R+1/(2R)=5/(2R). Su inversa es 2R/5, menor que la resistencia equivalente inicial R/2.
`);
curso('magnetism--faraday','',`
Una bobina de 50 espiras idénticas ve cambiar el flujo por espira de 0,003 Wb a 0,001 Wb en 0,10 s. ¿Cuál es el valor absoluto de su fem media? | El cambio absoluto por espira es 0,002 Wb. Multiplica por 50 y divide por 0,10 s. Se obtiene 1 V. Su signo depende de la orientación escogida.
`);
