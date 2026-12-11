// Cada enunciado de examen incluye sus propios datos. La variante sirve al docente.
function curso(titulo, pasos, casos) {
  return {
    lecciones: [{titulo, pasos: pasos.map(([pregunta, solucion]) => ({pregunta, solucion}))}],
    examen: casos.map(([variante, pregunta, solucion]) => ({variante, pregunta, solucion}))
  };
}

export const primaria = {
  'antes-de-contar': curso('Preparar una merienda para los muñecos', [
    ['Sienta tres muñecos en una fila. Tienes dos vasos. ¿Cómo averiguas quién se queda sin beber?', 'Pon un vaso delante de cada uno, sin darle dos a nadie. Queda un muñeco sin vaso. Necesitas uno más.'],
    ['Ahora hay tres vasos. Separa los muñecos sin mover los vasos. ¿Harán falta más vasos?', 'Acerca cada vaso al muñeco al que pertenecía. Siguen siendo tres parejas. Alargar la fila no cambia cuántos muñecos hay.'],
    ['Tapa un vaso de los tres. ¿Qué puedes decir antes de levantar el pañuelo?', 'Ves dos. Para volver a las tres parejas falta uno. Al levantar el pañuelo puedes comprobarlo.']
  ], [
    ['Criterio doble','Tienes un botón azul redondo, uno azul cuadrado y uno rojo redondo. ¿Cuál es azul y tiene esquinas?','El azul cuadrado cumple las dos pistas. El rojo falla en el color y el azul redondo en las esquinas.'],
    ['Cardinalidad','Hay cuatro cucharas juntas y cuatro platos separados. ¿Hay para todos los platos? Enséñalo.','Coloca una cuchara en cada plato. Quedan cuatro parejas y no sobra nada.'],
    ['Ordinal y cero','Desde la puerta se ven, en este orden, un oso, un pato y un gato. ¿Quién está segundo? Si salen todos, ¿cuántos quedan?','El pato va después del oso, así que está segundo. Cuando salen los tres quedan cero.'],
    ['Parte oculta','Había cinco piedras. Ves dos fuera de una caja y las demás están dentro. ¿Cuántas hay en la caja?','Desde dos cuenta tres más hasta cinco. Hay tres dentro.'],
    ['Patrón','Se oye palma, palma, golpe; palma, palma, golpe. Continúa con tres sonidos siguiendo esa regla.','Palma, palma, golpe. El bloque que vuelve a empezar tiene tres sonidos.'],
    ['Medición','Lía cubre una cinta con cuatro bloques iguales dejando huecos. ¿Cómo averiguar cuántos bloques ocupa de verdad?','Empieza en el extremo, junta los bloques sin huecos ni solapamientos y observa dónde acaba la cinta. Los cuatro iniciales no bastan para saber la medida.']
  ]),
  'aritmetica-primaria': curso('El puesto de fruta', [
    ['Al abrir hay bolsas iguales. Se venden 4 naranjas y quedan 14. ¿Cuántas había justo antes?', 'Devuelve mentalmente las cuatro vendidas a las catorce que ves. Había 18.'],
    ['Al abrir, cada bolsa tenía 3 naranjas. ¿Las 18 indican cuántas bolsas había?', 'Forma grupos de tres hasta gastar 18. Hay seis grupos. Comprueba que 6 grupos de 3 dan 18.'],
    ['Si quedaran 14 naranjas para cinco personas, ¿qué diferencia haría poder cortarlas?', 'Enteras, cada persona recibe 2 y sobran 4. Si se pueden cortar, reparte también las cuatro restantes en quintos. Cada persona recibe 2 y 4/5.']
  ], [
    ['Inicio','Tras regalar 7 cromos y ganar 3, Leo tiene 12. ¿Cuántos tenía al principio?','Antes de ganar tres tenía nueve. Antes de regalar siete tenía dieciséis. Comprueba 16−7+3=12.'],
    ['Igualación','Eva tiene 18 bolas y Noa 10. Eva le pasa algunas a Noa hasta que tienen igual cantidad. ¿Cuántas pasa?','Hay 28 en total. A cada una le corresponden 14. Eva entrega cuatro.'],
    ['Capacidad','Viajan 29 niños en coches con cuatro plazas para niños cada uno. ¿Cuántos coches hacen falta como mínimo?','Siete coches llevan 28 niños. Hace falta un octavo para el último.'],
    ['Combinaciones','Hay tres camisetas y cuatro pantalones distintos. ¿Cuántos conjuntos con una prenda de cada clase se pueden hacer?','Con cada camiseta se pueden elegir cuatro pantalones. Tres grupos de cuatro dan doce conjuntos.'],
    ['Dato ausente','Quedan 7 huevos después de hacer dos tortillas. ¿Cuántos huevos había antes?','Falta saber cuántos huevos se usaron. Con cuatro usados habría once al principio; con seis, trece.']
  ]),
  'decimal-medida': curso('De un borde a una superficie y a un bloque', [
    ['Un cuadrado tiene 1 dm de lado. Marca centímetros en un borde. ¿Cuántos intervalos aparecen?', 'Un decímetro mide 10 centímetros. Dibuja diez intervalos de 1 cm.'],
    ['Traza una cuadrícula con esas marcas en los cuatro bordes. ¿Cuántas casillas de 1 cm² hay?', 'En una fila caben diez. Hay otras nueve filas iguales: 10 × 10 = 100. Por eso 1 dm² equivale a 100 cm².'],
    ['Un cubo tiene 1 dm de arista. ¿Bastan cien cubitos de 1 cm de arista para llenarlo?', 'Cien cubitos cubren la base con una capa. Para llegar arriba hacen falta diez capas. El total es 1.000 cm³.']
  ], [
    ['Cero interior','¿Qué es mayor, 2,08 m o 2,8 m? ¿En cuánto se diferencian?','2,8 m son 280 cm y 2,08 m son 208 cm. La segunda longitud escrita, 2,8 m, es 72 cm mayor.'],
    ['Dinero','Un billete cuesta 3,70 € y un zumo 0,85 €. Pagas con 5 €. ¿Cuánto te devuelven?','Juntos cuestan 4,55 €. Desde 4,55 hasta 5 faltan 0,45 €.'],
    ['Superficie','Una tabla ocupa 350 cm². ¿Qué número escribirías si la etiqueta pide dm²?','Cada dm² contiene cien cm². La etiqueta debe indicar 3,5 dm².'],
    ['Volumen inverso','Un recipiente tiene capacidad de 2,4 dm³. ¿Cuántos cubitos completos de volumen 1 cm³ equivalen a esa capacidad?','Cada dm³ equivale a mil cm³. La capacidad equivale a 2.400 cubitos.'],
    ['Duración','Ana sale a las 9:48 y llega a las 10:17. ¿Cuántos minutos tarda?','Hay doce minutos hasta las diez y diecisiete más hasta las 10:17. Tarda 29 minutos.']
  ]),
  'unidad-fracciones': curso('Encontrar la tira entera', [
    ['Tres cuartos de una tira miden 12 cm. Dibuja tres cajas iguales que juntas midan 12 cm. ¿Cuánto mide cada caja?', 'Cada caja representa un cuarto. Reparte los doce centímetros en tres grupos iguales. Cada cuarto mide 4 cm.'],
    ['¿Cuánto mide la tira completa?', 'Cuatro cajas iguales forman el entero. Cuatro veces 4 cm son 16 cm.'],
    ['De esa tira cortas medio entero y luego un cuarto del entero original. ¿Cuánto queda?', 'La mitad son dos cuartos. Se han usado tres de los cuatro cuartos. Queda un cuarto, es decir, 4 cm.']
  ], [
    ['Entero desconocido','Cinco sextos de un depósito son 30 L. ¿Cuál es su capacidad?','Un sexto son 30÷5=6 L. Seis sextos son 36 L.'],
    ['Suma de medidas','Un camino mide 2/3 km hasta la fuente y 1/4 km desde allí al mirador. ¿Cuánto se recorre en total?','En doceavos de kilómetro, los tramos son 8/12 y 3/12. Juntos miden 11/12 km.'],
    ['Cuántos grupos','Hay 1 litro y medio de zumo. ¿Cuántos vasos de 1/4 L puedes llenar?','Un litro tiene cuatro cuartos y medio litro dos. Se llenan seis vasos.'],
    ['Cambio de unidad de referencia','Dos pizzas tienen distinto tamaño. Luis come la mitad de una y Nora la mitad de la otra. ¿Comieron igual cantidad?','Si las pizzas tienen distinto tamaño, sus mitades también. Comer la misma fracción solo garantiza igual cantidad si el entero tiene el mismo tamaño.'],
    ['Parte de resto','Queda 3/4 de una barra. Comes la mitad de lo que queda. ¿Qué parte de la barra original queda ahora?','Se conserva la otra mitad de esos tres cuartos. Al partir cada cuarto en dos se conservan tres octavos.']
  ]),
  'aritmetica-divisibilidad': curso('Dos usos de los factores primos', [
    ['Prueba a dividir 36 entre 2 y sigue hasta obtener solo números primos. ¿Qué obtienes?', '36=2×18=2×2×9=2×2×3×3. Un primo tiene exactamente dos divisores positivos, uno y él mismo.'],
    ['Dispones de 36 piezas rojas y 24 azules. ¿Qué factores permiten dividir ambas colecciones en grupos iguales?', '24=2×2×2×3. Las dos listas comparten 2, 2 y 3. Su producto es 12. Puedes hacer doce grupos idénticos de tres rojas y dos azules sin sobrantes.'],
    ['En otra máquina una luz se enciende cada 36 s y otra cada 24 s. Se encienden juntas ahora. ¿Es 12 s la próxima coincidencia?', 'A los doce segundos ninguna ha completado su periodo. El primer tiempo que contiene todos los factores de ambos periodos es 2×2×2×3×3=72 s. Son dos periodos de 36 y tres de 24.']
  ], [
    ['Grupos máximos','Hay 30 lápices y 42 gomas. ¿Cuál es el mayor número de estuches idénticos que se puede llenar sin que sobre nada?','30=2×3×5 y 42=2×3×7. Comparten 2×3. En seis estuches caben cinco lápices y siete gomas por estuche.'],
    ['Primer encuentro','Dos campanas suenan juntas a las 10:00. Una suena cada 8 minutos y la otra cada 12. ¿Cuándo vuelven a coincidir por primera vez?','Los tiempos de la primera son 8, 16 y 24 minutos. Los de la segunda, 12 y 24. Coinciden a las 10:24.'],
    ['Factores','Se afirma que 45=3×15 es una descomposición completa en primos. ¿Aceptarías esa respuesta?','Queda por descomponer 15=3×5. La lista completa es 3×3×5.'],
    ['Desfase','Una luz parpadea en los segundos 0, 4, 8 y así sucesivamente. Otra empieza en el segundo 1 y parpadea cada 6 segundos. ¿Llegan a coincidir?','La primera siempre parpadea en un segundo par. La segunda empieza en uno impar y sumar seis mantiene esa paridad. Nunca coinciden.'],
    ['Varios tamaños','Se empaquetan 24 manzanas y 18 peras en bolsas iguales sin que sobre fruta. ¿Podrían prepararse tres bolsas? ¿Y cuatro?','Tres bolsas sí, con ocho manzanas y seis peras cada una. Cuatro bolsas no, porque 18 peras enteras no se reparten por igual entre cuatro.']
  ]),
  'manos-y-numeros': curso('Inventar un mensaje con movimientos', [
    ['Da una palmada y dos pasos, y vuelve a hacerlo igual. ¿Qué parte podrías enseñar a otra persona para que siga?', 'Enséñale solo palma, paso, paso. Esa es la parte que se repite.'],
    ['Coloca tres objetos en el suelo en ese mismo orden, usando un botón para una palma y una piedra para un paso. ¿Cómo alargarías el mensaje?', 'Pon botón, piedra, piedra. Después añade otro botón y otras dos piedras en el mismo orden. Puedes leerlo de izquierda a derecha.'],
    ['Inventa ahora un mensaje diferente y comprueba si otra persona lo puede continuar.', 'Por ejemplo, giro, giro, palma; giro, giro, palma. Pídele que haga los tres movimientos siguientes. Si repite el bloque completo, ha entendido tu regla.']
  ], [
    ['Reconocer sin volver a contar','En una mano ves dos dedos levantados y en la otra, dos. ¿Cuántos ves en total?','Dos y dos hacen cuatro. Puedes comprobarlo tocando cada dedo una sola vez.'],
    ['Entrega exacta','Hay siete botones en un cuenco. Pon exactamente cinco en una fila. ¿Cuántos quedan en el cuenco?','Saca uno por cada palabra hasta decir cinco. Quedan dos. Cinco fuera y dos dentro vuelven a formar siete.'],
    ['Comparación','Una cinta pequeña empieza más cerca de la pared que otra. ¿Cómo comprobarías cuál es más larga?','Coloca un extremo de cada cinta en el mismo lugar y estíralas sin tirar de ellas. Compara los otros extremos.'],
    ['Orientación','Un juguete mira a la puerta. Avanza una baldosa hacia ella y vuelve una baldosa hacia atrás sin girar. ¿Dónde termina?','Vuelve a su baldosa inicial. El segundo movimiento deshace el primero.'],
    ['Duración','Dos canciones empiezan a la vez. La de Luna acaba cuando la de Sol sigue sonando. ¿Cuál dura más?','La de Sol. Como empezaron al mismo tiempo, terminar después indica mayor duración.'],
    ['Regla inventada','Inventa una fila que se repita usando dos clases de objetos. Pon al menos dos repeticiones y explica a otra persona cómo seguir.','Una posibilidad es piedra, hoja, hoja, piedra, hoja, hoja. A continuación van piedra, hoja, hoja. Otras reglas también sirven si se mantienen.']
  ]),
  'recta-decenas': curso('Leer y construir un número al cruzar el cien', [
    ['Tienes nueve paquetes de diez palitos y nueve palitos sueltos. Añade uno. ¿Qué harías con los sueltos?', 'Nueve más uno forman diez. Átalos como una decena más. Ahora tienes diez paquetes de diez.'],
    ['Junta las diez decenas en una caja de cien. ¿Cómo escribirías cuántos palitos hay?', 'Una centena, cero decenas sueltas y cero unidades sueltas se escribe 100. Se lee cien.'],
    ['Añade siete sueltos a la caja cerrada. ¿Cómo se escribe y se lee el nuevo total?', 'Hay una centena, cero decenas y siete unidades: 107, ciento siete. El cero guarda el lugar de las decenas.']
  ], [
    ['Dictado','Escribe con cifras «doscientos cuatro» y «doscientos cuarenta». ¿Cuál va antes en la recta?','204 y 240. Tienen dos centenas, pero 204 tiene cero decenas y 240 tiene cuatro. Va antes 204.'],
    ['Agrupaciones distintas','¿Representan el mismo número doce decenas y cuatro unidades que una centena, dos decenas y cuatro unidades?','Sí. Diez de las doce decenas forman una centena y quedan dos decenas. En ambos casos hay 124.'],
    ['Igualdad','La tarjeta dice 8+7=□+6. ¿Qué número la hace verdadera?','El lado izquierdo vale 15. En el derecho falta 9 porque 9+6=15.'],
    ['Escala','Una recta tiene seis marcas igualmente separadas. La primera indica 20 y la sexta, 45. ¿Qué indica la tercera?','Hay cinco intervalos para avanzar 25, así que cada salto vale 5. La tercera marca está dos saltos después de 20 y vale 30.'],
    ['Cantidad inicial','Un equipo gana siete puntos y llega a dieciséis. ¿Cuántos puntos tenía antes?','Tenía nueve. Si a esos nueve se les suman siete, se recupera el total de dieciséis.']
  ]),
  'calculo-agrupado': curso('Mostrar todos los canjes de una resta', [
    ['Representa 503 como centenas, decenas y unidades. Para quitar 28, ¿puedes quitar ocho unidades de tres?', 'Hay 5 centenas, 0 decenas y 3 unidades. Faltan unidades y tampoco hay una decena suelta. Abre una centena: quedan 4 centenas, 10 decenas y 3 unidades.'],
    ['¿Cómo consigues ahora las unidades que necesitas sin cambiar el valor total?', 'Abre una de las diez decenas. Tienes 4 centenas, 9 decenas y 13 unidades. Comprueba 400+90+13=503.'],
    ['Quita las dos decenas y las ocho unidades. ¿Qué queda? ¿Cómo lo compruebas?', 'Quedan 4 centenas, 7 decenas y 5 unidades, es decir, 475. Al devolver 28 resulta 503.']
  ], [
    ['Restas con ceros','Una colección de 602 sellos pierde 47. ¿Cuántos quedan?','Reagrupa como 5 centenas, 9 decenas y 12 unidades. Quita 4 decenas y 7 unidades. Quedan 555.'],
    ['Suma con dos canjes','Dos cajas guardan 278 y 156 cartas. ¿Cuántas hay en total?','8+6=14. Deja 4 unidades y pasa una decena. 7+5+1=13 decenas. Deja 3 decenas y pasa una centena. En total, 434.'],
    ['Filas y columnas','Una grada tiene 16 filas con 24 asientos por fila. ¿Cuántos asientos hay?','Diez filas contienen 240 asientos y otras seis contienen 144. En total hay 384.'],
    ['División y resto','Se reparten por igual 157 canicas enteras en 6 cajas, dejando aparte las que sobren. ¿Cuántas entran en cada caja y cuántas sobran?','Entran 26 en cada una y sobra una. Se comprueba que 6×26+1=157 y que el resto es menor que seis.'],
    ['Orden de operaciones','Calcula 3+4×5 y (3+4)×5. ¿Por qué difieren?','En la primera cuenta se calculan cuatro grupos de cinco y se añaden tres: 23. En la segunda hay siete grupos de cinco: 35.'],
    ['Paridad','Un número entero de parejas recibe cada una dos fichas, y se añade otra ficha al montón. ¿Puede haber 22 fichas en total?','Las parejas dan un total par. Añadir una ficha deja un total impar. Por tanto, 22 no es posible.']
  ]),
  'medidas-cotidianas': curso('Medir desde una marca distinta de cero', [
    ['Un lápiz empieza en la marca 4 cm de la regla y termina en la marca 11 cm. Antes de calcular, ¿qué tramo pertenece al lápiz?', 'Solo el tramo comprendido entre 4 y 11. Los primeros cuatro centímetros de la regla están fuera del lápiz.'],
    ['Cuenta los intervalos desde 4 hasta 11. ¿Cuánto mide?', 'De 4 a 5 hay un intervalo. Continúa hasta 11 y obtienes siete intervalos de un centímetro. Mide 7 cm.'],
    ['Otra regla solo tiene marcas cada centímetro. Un extremo cae entre dos marcas. ¿Podrías afirmar que has medido exactamente un milímetro?', 'Puedes estimar entre las marcas, pero la regla por sí sola no distingue milímetros con esa exactitud. Para leerlos directamente, busca una regla dividida en milímetros.']
  ], [
    ['Longitud inversa','Una cinta de 9 cm empieza en la marca 6 cm de una regla. ¿En qué marca acaba?','Termina en 15 cm porque el intervalo de 6 a 15 mide nueve centímetros.'],
    ['Instrumento','¿Cómo compararías la cantidad de agua que cabe en dos jarras de formas distintas?','Llena cada jarra y mide su contenido con el mismo recipiente graduado. Comparar solo las alturas puede engañar si tienen anchuras diferentes.'],
    ['Lectura de escala','Entre las marcas de 200 mL y 300 mL hay cinco espacios iguales. ¿Qué lectura corresponde a la segunda marca después de 200?','Cada espacio vale (300−200)÷5=20 mL. Dos espacios llevan a 240 mL.'],
    ['Reloj','Un autobús sale a las 16:52 y el viaje dura 35 minutos. ¿A qué hora llega?','Tras ocho minutos son las 17:00. Quedan 27 minutos. Llega a las 17:27.'],
    ['Calendario','En un mes de treinta días, el día 28 es lunes. ¿Qué día de la semana será el día 2 del mes siguiente?','El 29 será martes, el 30 miércoles, el 1 jueves y el 2 viernes.'],
    ['Cambio','Cuatro cuadernos cuestan 1,25 € cada uno. Pagas con 10 €. ¿Cuánto te devuelven?','Dos cuadernos cuestan 2,50 € y cuatro cuestan 5 €. Deben devolverte 5 €.']
  ]),
  'dibujar-y-orientarse': curso('Explicar una ruta desde dos puntos de vista', [
    ['En una cuadrícula, la flecha que apunta arriba indica norte. Señala primero el este y el oeste.', 'Con el norte arriba, el este queda a la derecha y el oeste a la izquierda. Son direcciones del plano.'],
    ['Desde la plaza, la fuente está dos casillas al este y una al norte. ¿Qué instrucciones llevan a la fuente?', 'Avanza dos casillas hacia la derecha del plano y una hacia arriba. Llegas a la casilla de la fuente.'],
    ['Sin girar el plano, da las instrucciones para volver siguiendo tus huellas.', 'Invierte el orden y el sentido de los movimientos: primero una casilla al sur y después dos al oeste.']
  ], [
    ['Recorrido','Desde el árbol te mueves tres cuadrados al norte y dos al oeste. ¿Dónde queda el árbol desde tu punto final?','Dos cuadrados al este y tres al sur. Al volver se compensan ambos desplazamientos.'],
    ['Puntos y líneas','Para unir A con B, Paula dibuja el tramo recto entre ambos y se detiene en B. Ivo continúa para siempre desde A más allá de B. ¿Qué ha dibujado cada uno?','Paula dibuja un segmento, con dos extremos. Ivo dibuja una semirrecta con origen en A.'],
    ['Cierre','Una cuerda dibuja tres lados de un cuadrado y los extremos quedan separados. ¿Encierra ya una región por sí sola?','No. Se puede salir por el lado que falta sin cruzar la cuerda. Hay que unir los extremos para cerrar el borde.'],
    ['Cuerpo y cara','Una caja cúbica deja una marca en papel al apoyar una cara con pintura. ¿Qué figura tiene la marca y qué forma tiene la caja?','La marca es un cuadrado plano y la caja es un cubo con seis caras cuadradas.'],
    ['Direcciones','En papel cuadriculado trazas una vertical y dos horizontales distintas. ¿Qué pares forman ángulos rectos y qué par no se cruza?','La vertical forma un ángulo recto con cada horizontal. Las dos horizontales son paralelas.']
  ]),
  'angulos-y-poligonos': curso('Construir y comprobar un ángulo de 125°', [
    ['Traza una semirrecta desde el punto O hacia la derecha. Coloca el transportador. ¿Qué dos cosas deben coincidir?', 'Pon el centro del transportador sobre O. Alinea su línea de base con la semirrecta. Busca el cero del lado hacia el que apunta.'],
    ['Siguiendo la escala desde ese cero, ¿en qué lado de la marca de 90° debe caer la marca de 125°?', '125 supera 90. Sigue la numeración más allá del ángulo recto hasta 125 y marca allí un punto.'],
    ['Retira el transportador. ¿Cómo completas la construcción y detectas si usaste la escala equivocada?', 'Dibuja la semirrecta desde O hasta la marca. La abertura debe ser mayor que un ángulo recto. Si dibujaste 55°, elegiste el cero del otro lado.']
  ], [
    ['Construcción','Con regla y transportador dibuja un ángulo de 40°. Explica cómo comprobarías tu dibujo.','Traza una semirrecta, centra el transportador en su origen, usa la escala cuyo cero está en esa semirrecta, marca 40 y une con el origen. La abertura debe ser menor que 90°.'],
    ['Clasificación doble','Un triángulo tiene ángulos de 40°, 40° y 100°. ¿Cómo lo clasificarías por ángulos y por lados?','Es obtusángulo porque un ángulo supera 90°. Los dos ángulos iguales tienen lados opuestos iguales, de modo que también es isósceles.'],
    ['Categorías inclusivas','Un alumno dice que un cuadrado no puede ser un rectángulo. ¿Qué propiedades comprobarías?','Un rectángulo es un cuadrilátero con cuatro ángulos rectos. El cuadrado los tiene; que sus cuatro lados sean también iguales no cambia eso.'],
    ['Lado ausente','Un jardín rectangular tiene 38 m de perímetro y un lado de 7 m. ¿Cuánto mide el otro lado?','Los dos lados de 7 m gastan 14 m. Quedan 24 m para dos lados iguales. Cada uno mide 12 m.'],
    ['Datos incompatibles','Se proponen tres listones de 2 cm, 3 cm y 6 cm para cerrar un triángulo sin cortar ninguno. ¿Es posible?','No. Los dos listones pequeños suman 5 cm y no alcanzan los extremos del de 6 cm.']
  ]),
  'transformaciones-cuadricula': curso('Reconocer un movimiento por lo que conserva', [
    ['Dibuja una flecha desde (1,1) hasta (3,1). Sube ambos extremos dos casillas. ¿Ha girado la flecha?', 'Queda desde (1,3) hasta (3,3). Cada punto hizo el mismo desplazamiento. La longitud y la dirección se han conservado.'],
    ['Vuelve al dibujo original. Deja fijo (1,1) y gira un cuarto de vuelta hacia la izquierda. ¿Dónde termina la punta?', 'La flecha apuntaba al este y ahora apunta al norte. Avanza dos unidades desde (1,1), así que termina en (1,3).'],
    ['Refleja la flecha original en la recta vertical x=1. ¿Dónde queda la punta?', 'La punta estaba dos unidades a la derecha del espejo. Su reflejo está dos a la izquierda, en (−1,1). El extremo sobre el espejo permanece fijo.']
  ], [
    ['Reflexión con eje desplazado','La recta x=3 actúa como espejo. ¿Dónde aparece el punto (5,4)?','El punto está dos unidades a la derecha del eje. Su imagen está dos a la izquierda, en (1,4).'],
    ['Traslación inversa','Una figura se mueve dos casillas a la izquierda y tres arriba. Un vértice termina en (4,7). ¿Dónde empezó?','Deshaz el movimiento con dos casillas a la derecha y tres abajo desde el final. Empezó en (6,4).'],
    ['Giro con centro','Un radio va de (2,2) a (2,5). Gira un cuarto de vuelta en sentido horario alrededor de (2,2). ¿Dónde queda su extremo libre?','Apuntaba arriba y al girar apunta a la derecha. Conserva longitud tres. Acaba en (5,2).'],
    ['Teselación','¿Puedes cubrir una cuadrícula de 3 por 3 casillas únicamente con fichas que ocupan dos casillas enteras cada una, sin huecos ni solapamientos?','Cada ficha cubre dos casillas. Cualquier número de fichas cubre una cantidad par. Las nueve casillas forman una cantidad impar.'],
    ['Explicación geométrica','Dos puntos están a una casilla de una recta, uno a cada lado. ¿Son necesariamente reflejos entre sí?','No. Además de tener la misma distancia, deben estar en la misma perpendicular al espejo. Podrían estar a alturas distintas.']
  ]),
  'areas-y-solidos': curso('Construir la misma caja con cuadrados y cubos', [
    ['Dibuja una base rectangular de 4 cm por 3 cm en una cuadrícula. ¿Cuántas caras de cubitos de 1 cm caben sobre ella?', 'En cada fila caben cuatro y hay tres filas. La base cubre 12 cm².'],
    ['Coloca dos capas de cubitos sobre esa base. ¿Cuántos cubitos hay y en qué unidad expresas el volumen?', 'Cada capa contiene doce cubitos. Dos capas contienen veinticuatro. Cada uno ocupa 1 cm³, así que el volumen es 24 cm³.'],
    ['Imagina que pintas por fuera la caja cerrada de 4 por 3 por 2 cm. ¿Qué partes tienes que sumar?', 'Hay dos caras de 4×3, dos de 4×2 y dos de 3×2. La superficie es 2×12+2×8+2×6=52 cm². Cada sumando cuenta cuadrados exteriores.']
  ], [
    ['Perímetro y área','Dos patios rectangulares miden 2 por 8 m y 4 por 4 m. ¿Necesitan la misma cantidad de césped? ¿Y de valla?','Ambos ocupan 16 m². Sus perímetros son 20 m y 16 m, por lo que necesitan distinta longitud de valla.'],
    ['Hueco','Un suelo de 6 por 5 m tiene un hueco rectangular de 2 por 1,5 m. ¿Cuántos metros cuadrados quedan para cubrir?','El rectángulo exterior ocupa 30 m². El hueco ocupa 3 m². Quedan 27 m².'],
    ['Altura desconocida','Un banderín triangular tiene 36 cm² de área y una base de 9 cm. ¿A qué distancia perpendicular está el vértice opuesto de la recta de la base?','Dos banderines iguales forman un paralelogramo de área 72 cm². La altura es 72÷9=8 cm.'],
    ['Círculo y borde','Una rueda de radio 5 cm da una vuelta completa sin resbalar. ¿Cuánto avanza? ¿Cuánta superficie tiene una de sus caras circulares? Se admite una respuesta exacta en función de π o una aproximación decimal.','El diámetro es 10 cm. El avance es el borde completo: π×10≈31,4 cm. La cara ocupa π×5²≈78,5 cm².'],
    ['Desarrollo','Una caja cerrada tiene dos bases triangulares iguales y tres caras laterales rectangulares. ¿Qué sólido obtienes y qué piezas debe contener su desarrollo?','Un prisma triangular. El desarrollo necesita dos triángulos iguales y tres rectángulos unidos de forma que sus bordes encajen al plegar.'],
    ['Capacidad inversa','Una caja rectangular sin paredes gruesas contiene 120 cubitos de 1 cm³. Por capa caben 5 filas de 4 cubitos. ¿Qué altura interior tiene si está llena?','Cada capa contiene 20 cubitos y mide 1 cm de alto. Hay 120÷20=6 capas. La altura es 6 cm.']
  ]),
  'fracciones-representaciones': curso('Pasar de fichas a la recta', [
    ['Dibuja doce fichas iguales y marca ocho. ¿Qué fracción de la colección está marcada?', 'Cuenta sobre el mismo conjunto: ocho marcadas de doce dan 8/12.'],
    ['Reúne las fichas en tres grupos iguales de cuatro, con las ocho marcadas en dos grupos. ¿Qué nombre más sencillo tiene esa parte?', 'Son dos grupos marcados de tres. Dividir numerador y denominador de 8/12 por cuatro da 2/3.'],
    ['Sitúa la parte marcada sobre una recta de 0 a 1. ¿Dónde pondrías el punto?', 'Divide el tramo unidad en tres partes iguales y recorre dos desde el cero. Si lo dividieras en doce partes y recorrieras ocho, acabarías en el mismo sitio.']
  ], [
    ['Colección','En un coro de 24 personas hay 9 que llevan gafas. ¿Qué fracción del coro lleva gafas? Escríbela con los números enteros más pequeños posibles.','9/24 se simplifica dividiendo ambos números entre 3. La fracción es 3/8.'],
    ['Comparación','Entre 5/8 y 2/3 de una misma unidad, ¿cuál cae más a la derecha en la recta?','Con denominador 24 corresponden a 15/24 y 16/24. Por tanto 2/3 cae más a la derecha.'],
    ['Razón y fracción','En una cesta la relación entre naranjas y peras es 2 a 3. Si no hay otras frutas, ¿qué parte del total son naranjas?','De cada cinco partes, dos son naranjas y tres peras. Las naranjas son 2/5 del total.'],
    ['Operador inverso','Cinco séptimos de una bolsa son 20 fichas. ¿Cuántas contiene la bolsa completa?','Un séptimo son cuatro fichas. Siete séptimos suman 28.'],
    ['Fracción de fracción','Se planta 3/5 de un huerto. En 2/3 de la parte plantada hay lechugas. ¿Qué fracción de todo el huerto tiene lechugas?','Cada tercio de los tres quintos corresponde a un quinto del huerto. Dos de esos tercios son 2/5.']
  ]),
  'decimales-calculo': curso('Qué mide un cociente cuando el divisor es decimal', [
    ['Tienes una cinta de 2,4 m y cortas trozos de 0,3 m. ¿Qué está contando el resultado?', 'Cuenta cuántos trozos de esa longitud caben en la cinta. El resultado es una cantidad de trozos, no una longitud.'],
    ['Escribe ambas medidas en decímetros. ¿Cambió el número de trozos?', 'La cinta mide 24 dm y cada trozo 3 dm. Cambia la unidad de las dos medidas a la vez. Caben ocho trozos.'],
    ['¿Cómo comprobarías sin repetir la división que ocho es correcto?', 'Ocho trozos de 0,3 m miden 2,4 m en total. Si solo hubieras multiplicado el divisor por diez, esta comprobación fallaría.']
  ], [
    ['Alineación','Una pieza pesa 2,05 kg y otra 0,8 kg. ¿Cuánto más pesa la primera?','Escribe 0,8 como 0,80. La diferencia es 2,05−0,80=1,25 kg.'],
    ['Producto','Un tejido cuesta 3,60 € por metro. ¿Cuánto cuestan 2,5 m?','Dos metros cuestan 7,20 € y medio metro 1,80 €. En total, 9 €.'],
    ['Divisor menor que uno','Un depósito guarda 3,6 L. ¿Cuántas botellas de 0,45 L puedes llenar?','En centilitros son 360 y 45. Como 45×8=360, se llenan ocho botellas.'],
    ['Escala posicional','Al multiplicar un número por 100 se obtiene 4,7. ¿Cuál era el número?','Hay que deshacer el aumento repartiendo entre cien. Era 0,047 y 0,047×100=4,7.'],
    ['Redondeo','Una balanza muestra 2,4 kg después de redondear a la décima más próxima. ¿Podría la lectura sin redondear haber sido 2,36 kg? ¿Y 2,47 kg?','2,36 se acerca más a 2,4 que a 2,3, por tanto sí. 2,47 se acerca más a 2,5 y no habría dado esa lectura.']
  ]),
  'porcentajes-proporciones': curso('Comparar ofertas cuando cambia el precio de referencia', [
    ['Una mochila cuesta 80 €. Le quitan el 25 %. ¿De qué cantidad necesitas encontrar una cuarta parte?', 'El 25 % equivale a un cuarto. El precio que hay al empezar son 80 €, así que el descuento es 20 € y se pagan 60 €.'],
    ['Ahora le añaden un 25 % al precio de 60 €. ¿Vuelve a 80 €?', 'Esta vez la cuarta parte se calcula sobre 60 €, es decir, 15 €. El nuevo precio es 75 €.'],
    ['Solo conoces el cartel «60 € después de un descuento del 25 %». ¿Cómo reconstruyes el precio anterior?', 'Lo que queda representa tres cuartos. Un cuarto vale 60÷3=20 €. Los cuatro cuartos valían 80 €.']
  ], [
    ['Porcentaje directo','En una biblioteca se han devuelto 18 de 24 libros prestados hoy. ¿Qué porcentaje se ha devuelto?','18/24=3/4, es decir, 75 de cada 100. Se ha devuelto el 75 %.'],
    ['Precio anterior','Un jersey cuesta 42 € tras un descuento del 30 %. ¿Cuánto costaba antes?','42 € son el 70 % del precio inicial. El 10 % son 6 € y el 100 % son 60 €.'],
    ['Variaciones sucesivas','Un artículo de 50 € sube un 20 % y después baja un 20 %. ¿Cuál es el precio final?','Sube a 60 €. El descuento se calcula sobre 60 y vale 12 €. Termina en 48 €.'],
    ['Tarifa fija','Un trayecto de taxi cuesta 3 € por subir más 2 € por kilómetro. Si 2 km cuestan 7 €, ¿cuestan 4 km el doble?','Cuatro kilómetros cuestan 3+2×4=11 €, no 14 €. La cuota inicial solo se paga una vez.'],
    ['Escala','En un plano a escala 1:250 una pared mide 3,2 cm. ¿Cuánto mide en la realidad, en metros?','Cada centímetro equivale a 250 cm reales. 3,2×250=800 cm, es decir, 8 m.']
  ]),
  'patrones-y-algoritmos': curso('Probar unas instrucciones antes de confiar en ellas', [
    ['Quieres contar solo las fichas rojas de una fila. ¿Qué número escribirás antes de mirar ninguna?', 'Escribe cero porque aún no has encontrado ninguna roja. Ese número será tu contador.'],
    ['La fila es azul, roja, roja, azul. Recorre las cuatro fichas una vez. ¿Cómo cambia tu contador?', 'En azul se queda en cero. En la primera roja sube a uno. En la segunda roja sube a dos. En la última azul se queda en dos.'],
    ['Un compañero empieza siempre en uno. ¿Qué fila corta serviría para ver el error?', 'Prueba con la fila vacía o con una sola ficha azul. El resultado correcto es cero. Si empieza en uno, obtiene una roja que no existe.']
  ], [
    ['Patrón periódico','La pulsera repite azul, roja, roja, blanca desde su primera cuenta. ¿De qué color es la cuenta 19?','Cuatro bloques cubren dieciséis cuentas. La 19 es la tercera del bloque siguiente, roja.'],
    ['Crecimiento','Una figura tiene 4 baldosas en el primer dibujo y cada nuevo dibujo añade exactamente tres. ¿Cuántas hay en el sexto?','Del primer dibujo al sexto se hacen cinco cambios. Se llega a 4+5×3=19.'],
    ['Operación oculta','Una máquina triplica un número y luego resta 4. La pantalla muestra 17. ¿Qué número entró?','Antes de restar cuatro había 21. Si el triple era 21, entró 7.'],
    ['Coordenadas y signo','Un robot empieza en (−2,1), avanza tres casillas al este y dos al sur. ¿Dónde termina?', 'La primera coordenada aumenta de −2 a 1 y la segunda baja de 1 a −1. Termina en (1,−1).'],
    ['Potencia','Al principio hay una tarjeta. En cada ronda se sustituye cada tarjeta por tres. ¿Cuántas hay tras cuatro rondas?', 'Las cantidades sucesivas son 3, 9, 27 y 81. El resultado es 3 elevado a 4.'],
    ['Depuración','Un robot debe avanzar exactamente una casilla por cada ficha de una caja. Avanza una casilla antes de abrirla y luego otra por cada ficha. ¿Qué falla y cómo lo comprobarías?', 'Con la caja vacía ya avanza una casilla. Elimina el avance inicial. Prueba después con cero fichas y con dos: debe avanzar cero y dos casillas respectivamente.']
  ]),
  'datos-primaria': curso('Construir y revisar un gráfico con datos recogidos', [
    ['Pregunta a cinco personas cuántos días fueron andando a clase la semana pasada. ¿Cómo guardarías las respuestas sin contar dos veces a nadie?', 'Anota una fila por persona y especifica el periodo y la unidad, días. Si haces la actividad a solas puedes practicar con 0, 2, 2, 3 y 3 días.'],
    ['Con los datos 0, 2, 2, 3 y 3, dibuja un gráfico donde se vea cuántas personas dieron cada respuesta.', 'En el eje horizontal pon 0, 1, 2 y 3 días. En el vertical pon personas, con saltos iguales de una persona. Las alturas son 1, 0, 2 y 2. Suman cinco.'],
    ['¿Hay una única respuesta más frecuente? ¿Y una única media?', 'Dos y tres días empatan con dos personas cada uno. Para la media suma todos los valores, 10, y divide por las cinco personas. La media es 2 días.']
  ], [
    ['Encuesta sesgada','Quieres conocer el juego favorito de toda la clase. Preguntas solo al equipo de ajedrez. ¿Qué problema tiene la encuesta?','Puede representar en exceso a quienes prefieren ajedrez. Preguntar a todos o seleccionar alumnos de toda la clase permitiría responder mejor.'],
    ['Pictograma','En un pictograma cada estrella completa representa 4 votos y media estrella representa 2. Hay tres estrellas y media junto al color verde. ¿Cuántos votos obtuvo?','Tres estrellas aportan 12 y la media estrella 2. En total, 14 votos.'],
    ['Gráfico propio','Las ventas de cuadernos fueron 6 el lunes, 2 el martes y 4 el miércoles. Dibuja un gráfico de barras con una escala que permita leer los tres valores.', 'Una escala posible lleva 0, 2, 4 y 6 en el eje vertical. Coloca los días en el horizontal y dibuja barras de tres, uno y dos intervalos respectivamente.'],
    ['Extremo','En una calle se registran esperas de 2, 3, 3, 4 y 28 minutos. ¿Qué número usarías para describir la espera habitual y por qué?', 'Una elección razonable es la mediana, 3 minutos. La media es 40÷5=8 y el valor de 28 la aleja de cuatro de las cinco observaciones.'],
    ['Comparar distribuciones','Las puntuaciones del equipo A son 4, 5 y 6. Las del B son 1, 5 y 9. ¿Qué semejanza y qué diferencia muestran?', 'Ambos promedian 5. El recorrido del A es 6−4=2 y el del B es 9−1=8, así que las puntuaciones de B están más separadas.'],
    ['Dato insuficiente','Sabes que tres niños leyeron una media de cuatro libros. ¿Cuántos leyó el que más leyó?', 'El total es doce, pero 4,4,4 y 2,4,6 suman doce y tienen máximos distintos. Falta saber cómo se repartieron los libros.']
  ]),
  'azar-primaria': curso('Comprobar si un juego da las mismas oportunidades', [
    ['Lanzas dos monedas equilibradas e independientes. Una es grande y la otra pequeña. ¿Cómo anotarías un resultado sin olvidar qué hizo cada una?', 'Anota primero la grande y luego la pequeña. Cara y cruz es distinto de cruz y cara porque se intercambian las monedas.'],
    ['Escribe todos los resultados y marca los que tienen exactamente una cara.', 'Los resultados son cara-cara, cara-cruz, cruz-cara y cruz-cruz. Exactamente una cara aparece en los dos del centro.'],
    ['Gana Ana si hay exactamente una cara y gana Luis en cualquier otro caso. ¿Son iguales sus oportunidades?', 'Cada uno gana con dos de los cuatro resultados equiprobables. Su probabilidad de ganar es 1/2 por partida. Eso no obliga a obtener el mismo número de victorias en cuatro partidas.']
  ], [
    ['Posible y seguro','Una bolsa contiene únicamente bolas verdes y amarillas, al menos una de cada. Al sacar una, ¿qué puedes asegurar sobre su color?', 'Seguro que será verde o amarilla. Cada color por separado es posible. Una bola azul es imposible.'],
    ['Equiprobabilidad','Se gira una ruleta con tres zonas: la roja ocupa media vuelta y las otras dos, un cuarto cada una. Si todas las direcciones son igual de probables, ¿es razonable asignar 1/3 a cada color?', 'No. Importa cuánto ocupa cada zona. La roja tiene probabilidad 1/2 y las otras dos 1/4 cada una.'],
    ['Sin reposición','Hay dos bolas rojas y una azul. Sacas dos seguidas sin devolver la primera. Si la primera fue azul, ¿qué puede pasar en la segunda extracción?', 'Solo quedan dos rojas. Sacar roja ahora es seguro y sacar azul es imposible.'],
    ['Frecuencia','En 40 lanzamientos de una moneda salieron 24 caras. ¿Qué fracción de esos lanzamientos fueron caras? ¿Está decidido el siguiente resultado?', '24/40=3/5. Esa es la frecuencia observada. El registro no determina qué ocurrirá después.'],
    ['Justicia del juego','Con un dado equilibrado de seis caras, Irene gana con 1, 2 o 3. Leo gana con 4 o 5. Si sale 6 se repite hasta que alguien gane. ¿Tienen las mismas oportunidades?', 'No. El seis no da ventaja a nadie. Entre los cinco resultados que deciden, tres favorecen a Irene y dos a Leo.']
  ]),
  'historias-suma-resta': curso('Escribir la historia hacia delante y reconstruirla', [
    ['Al abrir una caja había una cantidad desconocida de lápices. Pusiste cinco y después sacaste dos. Quedan once. ¿Cuál fue el último cambio?', 'El último cambio fue sacar dos. Para volver al instante anterior, devuelve esos dos mentalmente: había trece.'],
    ['¿Cuál fue el primer cambio y cuántos había antes de él?', 'Al principio se pusieron cinco. Quita esos cinco a los trece que había justo después. Al abrir la caja había ocho.'],
    ['Cambia el inicio por ocho y cuenta la historia hacia delante. ¿Coincide el final?', 'Ocho más cinco son trece y al sacar dos quedan once. La respuesta reconstruye los datos en su orden original.']
  ], [
    ['Parte perdida','En una cesta hay 27 frutas. Dieciséis son peras y las restantes son manzanas. ¿Cuántas manzanas hay?', 'Faltan once para llegar de dieciséis a veintisiete. Hay once manzanas.'],
    ['Comparación inversa','Lola tiene 14 puntos, que son 6 menos que los de Eva. ¿Cuántos tiene Eva?', 'La puntuación de Eva es la mayor. Supera los 14 por seis y vale 20.'],
    ['Cambios sucesivos','El lunes llegaron 9 paquetes al almacén; el martes salieron 13. El miércoles quedan 22. ¿Cuántos había antes del lunes?', 'Antes de la salida había 35. Antes de la llegada había 35−9=26 paquetes.'],
    ['Dato sobrante','Una excursión de 35 niños empieza a las diez. En la primera parada bajan ocho y suben tres. ¿Cuántos niños continúan?', 'Continúan 35−8+3=30. La hora de salida no interviene en la cantidad de niños.'],
    ['Dato necesario','Dos cajones guardan juntos 20 cubos. ¿Cuántos hay en el cajón de arriba?', 'El total admite varios repartos. Podrían ser 8 y 12 o 9 y 11. Hace falta otro dato sobre uno de los cajones o su relación.']
  ]),
  'historias-multiplicativas': curso('Una misma división puede pedir decisiones distintas', [
    ['Hay 17 botellas y en cada caja caben 5. ¿Cuántas cajas puedes llenar completamente?', 'Tres cajas llenas guardan quince botellas. Quedan dos fuera. Una cuarta caja no quedaría llena.'],
    ['¿Cuántas cajas hacen falta para transportar todas las botellas, aunque la última no vaya llena?', 'Las tres llenas dejan dos fuera. Necesitas una caja más. Son cuatro cajas para transportar las diecisiete.'],
    ['Ahora hay 17 L de agua para cinco recipientes iguales. Se puede repartir el agua sin perder nada. ¿Qué cantidad recibe cada uno?', 'Cada uno recibe 3 L y sobran 2 L. Divide esos dos litros en cinco partes: cada una es 0,4 L. Cada recipiente recibe 3,4 L.']
  ], [
    ['Veces frente a diferencia','La caja azul contiene 6 piezas y la roja contiene cuatro veces las de la azul. ¿Cuántas piezas más hay en la roja?', 'La roja tiene 4×6=24. Comparada con las seis azules, hay 18 piezas más.'],
    ['Repartir objetos enteros','Se reparten por igual 38 cuentas enteras entre 6 pulseras. ¿Cuántas se pueden poner en cada una como máximo y cuántas sobran?', 'Se pueden poner seis por pulsera. Se usan 36 cuentas y sobran dos.'],
    ['Comprar suficiente','Para un mural necesitas 31 azulejos y solo se venden en paquetes cerrados de 8. ¿Cuántos paquetes debes comprar y cuántos azulejos sobrarán?', 'Tres paquetes solo dan 24. Cuatro dan 32. Compra cuatro paquetes y sobrará un azulejo.'],
    ['Precio unitario','Una bolsa de 750 g cuesta 3 € y otra de 1 kg cuesta 3,80 €. ¿Cuál sale mejor por la misma cantidad?', 'Tres euros por 0,75 kg equivalen a 4 €/kg. La bolsa de 1 kg cuesta 3,80 €/kg y es más barata por kilogramo.'],
    ['Reconstruir disposición','Hay 36 macetas formando un rectángulo con más de una fila y más de una columna. ¿Basta para saber cuántas filas tiene?', 'No. Por ejemplo, cuatro filas de nueve y seis filas de seis contienen 36. Falta una condición sobre las dimensiones.']
  ])
};

const segundosRecorridos = {
  'antes-de-contar': ['Ordenar y dejar una señal para recordar', [
    ['Pon juntas tres cintas de longitudes distintas. ¿Qué extremos vas a colocar en la misma línea?', 'Alinea uno de los extremos de cada cinta. Así todas arrancan del mismo sitio.'],
    ['Sin mover esos extremos, ¿cuál llega más lejos? ¿Cómo harías una escalera de cintas?', 'La que llega más lejos es la más larga. Coloca primero la más corta, luego la intermedia y finalmente la más larga.'],
    ['Tapa las cintas. ¿Qué dibujo ayudaría mañana a reconstruir la escalera?', 'Dibuja tres rayas que comiencen juntas y terminen a distancias crecientes. Puedes marcar cada raya con el color de su cinta.']
  ]],
  'aritmetica-primaria': ['Las dos preguntas de un reparto', [
    ['Dibuja doce puntos. Son galletas para tres amigos. Reparte una por turno hasta terminar. ¿Qué significa el cuatro que obtienes?', 'Es el número de galletas de cada amigo. Sabías cuántos amigos había.'],
    ['Vuelve a las doce galletas. Ahora das tres a cada amigo hasta acabarlas. ¿Qué significa el cuatro esta vez?', 'Es el número de amigos que reciben galletas. Conoces las tres galletas por persona y buscas cuántas personas pueden recibirlas.'],
    ['¿Qué palabra escribirías junto al resultado en cada caso?', 'En el primero escribiría cuatro galletas por amigo. En el segundo, cuatro amigos. La cuenta 12÷3 coincide, pero la unidad de la respuesta es distinta.']
  ]],
  'decimal-medida': ['El reloj no usa cien minutos por hora', [
    ['Un partido comienza a las 10:45. ¿Cuánto falta hasta las once?', 'Una hora tiene 60 minutos. De 45 a 60 faltan quince minutos.'],
    ['El partido termina a las 11:20. ¿Cuánto ha durado?', 'Desde las once hasta las 11:20 hay otros veinte minutos. En total dura 15+20=35 minutos.'],
    ['Un cartel anuncia una actividad de 1,5 horas. ¿Será una hora y cinco minutos o una hora y cincuenta?', 'Ninguna de las dos. Son una hora y media hora. La mitad de 60 minutos es 30. Dura 1 hora y 30 minutos.']
  ]],
  'unidad-fracciones': ['Medir con un trozo que no cabe un número entero de veces', [
    ['Tienes tres cuartos de metro de cuerda. Cada trozo deseado mide medio metro. Expresa ambas longitudes en cuartos.', 'Hay tres trozos de un cuarto de metro disponibles. El medio metro ocupa dos de esos cuartos.'],
    ['¿Cuántos trozos completos de medio metro se pueden cortar y qué sobra?', 'Un trozo completo usa dos cuartos. Sobra un cuarto de metro.'],
    ['Si la pregunta fuera cuántos medios metros mide la cuerda, contando también parte de un medio metro, ¿cómo responderías?', 'El cuarto que sobra mide la mitad de un medio metro. La cuerda mide un medio metro y medio más de esa unidad: equivale a 1,5 trozos de medio metro.']
  ]],
  'aritmetica-divisibilidad': ['Buscar todas las parejas sin repetirlas', [
    ['Quieres colocar 18 fichas en un rectángulo. Empieza con una fila. ¿Cuántas fichas por fila?', 'Una fila de 18 funciona. Girar el rectángulo da 18 filas de una, con las mismas dos dimensiones.'],
    ['Prueba con dos, tres y cuatro filas. ¿Qué recuentos funcionan sin sobrantes?', 'Dos filas de nueve y tres de seis funcionan. Cuatro filas de cuatro usan dieciséis y dejan dos fichas, así que cuatro no divide a 18.'],
    ['¿Cómo sabes si has encontrado todas las parejas de dimensiones?', 'Tras cuatro, dos factores que sean ambos al menos cinco ya darían un producto de 25 o más. Cualquier pareja que produzca 18 debe incluir un número menor que cinco, y ya los probaste.']
  ]],
  'manos-y-numeros': ['Guiar a otra persona sin señalar', [
    ['En una cuadrícula, pon una ficha mirando hacia arriba. Hay una estrella una casilla arriba y una a la derecha. ¿Qué primera orden darías?', 'Puedes decir «avanza una casilla». La ficha queda directamente a la izquierda de la estrella.'],
    ['¿Basta con decir «gira a tu derecha» para que la ficha esté sobre la estrella?', 'Girar cambia hacia dónde mira, sin moverla de casilla. Después del giro, di «avanza una casilla».'],
    ['Vuelve al inicio y prueba con otra persona. Si se mueve dos casillas al oír «avanza», ¿qué cambiarías?', 'Aclara la distancia en cada orden. Di «avanza una casilla, gira un cuarto de vuelta a tu derecha y avanza una casilla».']
  ]],
  'recta-decenas': ['Conservar una igualdad al cambiar un sumando', [
    ['Construye 9+4 con fichas de dos colores. Pasa una ficha del grupo de cuatro al grupo de nueve. ¿Cuántas hay en cada grupo?', 'Quedan diez en el primero y tres en el segundo. No has añadido ni retirado fichas.'],
    ['¿Qué dos sumas puedes escribir a ambos lados de un signo igual?', '9+4=10+3. Las dos expresiones nombran las mismas trece fichas.'],
    ['Si en 8+6 pasas dos fichas del segundo grupo al primero, ¿qué igualdad obtienes?', 'Quedan diez y cuatro. La igualdad es 8+6=10+4. Completar la decena facilita contar el total, catorce.']
  ]],
  'calculo-agrupado': ['Por qué se desplaza la segunda fila al multiplicar', [
    ['Una bandeja tiene 23 huecos y hay 14 bandejas. ¿Cómo separarías catorce bandejas en dos lotes fáciles?', 'Haz un lote de diez bandejas y otro de cuatro. Entre ambos lotes siguen estando las catorce.'],
    ['¿Cuántos huecos aporta cada lote?', 'Cuatro bandejas aportan 4×23=92 huecos. Diez bandejas aportan 10×23=230, es decir, 23 decenas.'],
    ['Al escribir 23×14, alguien suma 92+23. ¿Por qué cambia el resultado?', 'El 1 de 14 representa una decena de bandejas. Debe sumar 92+230=322. El cero en la columna de unidades de 230 registra ese valor posicional.']
  ]],
  'medidas-cotidianas': ['Conservar el valor al dar cambio', [
    ['Una compra cuesta 6,65 € y pagas con 10 €. ¿Cuánto falta para llegar al siguiente euro entero?', 'Desde 6,65 hasta 7 faltan 0,35 €. Puedes usar 20, 10 y 5 céntimos.'],
    ['¿Cuánto falta desde 7 hasta 10 y qué recibes en total?', 'Faltan tres euros más. Te devuelven 3,35 € en total.'],
    ['¿Tiene que usar la tienda las mismas monedas que elegiste?', 'Puede usar otras monedas si suman 3,35 €. Por ejemplo, 2 € y 1 € más 20, 10 y 5 céntimos. Comprueba que 6,65+3,35=10.']
  ]],
  'dibujar-y-orientarse': ['Elegir entre línea, semirrecta y segmento', [
    ['Marca un punto para tu casa y otro para el colegio. Dibuja el camino recto que empieza y termina en esas marcas. ¿Dónde acaba?', 'Tiene dos extremos fijos. La parte recta entre los dos puntos es un segmento.'],
    ['Prolonga el camino desde la casa hacia el colegio y más allá, sin límite. ¿Quedan dos extremos?', 'Solo queda el origen en la casa. El dibujo representa una semirrecta; una flecha indica el sentido en que continúa.'],
    ['Ahora prolonga el dibujo también por detrás de la casa. ¿Qué elemento representa?', 'Una recta que continúa en ambos sentidos. El papel acaba, pero las flechas indican que la recta matemática sigue.']
  ]],
  'angulos-y-poligonos': ['Clasificar una misma figura de dos maneras', [
    ['Dibuja un cuadrado y un rectángulo alargado. ¿Qué tienen en común sus esquinas?', 'Ambos tienen cuatro esquinas de 90°. Puedes comparar cada esquina con la de una hoja rectangular.'],
    ['Compara los lados con una tira de papel. ¿Qué condición adicional cumple el cuadrado?', 'Sus cuatro lados tienen la misma longitud. En un rectángulo alargado los lados opuestos son iguales, pero los contiguos pueden tener longitudes distintas.'],
    ['Un alumno afirma que todos los rectángulos son cuadrados. ¿Qué dibujo usarías para decidir?', 'El rectángulo alargado cumple la definición de rectángulo y falla la de cuadrado. Basta ese dibujo para refutar la afirmación universal.']
  ]],
  'transformaciones-cuadricula': ['Cubrir, contar y detectar una imposibilidad', [
    ['Dibuja un tablero de dos filas y tres columnas. ¿Cuántas fichas rectangulares de dos casillas exigiría cubrirlo?', 'Hay seis casillas y cada ficha tapa dos. Harían falta tres fichas.'],
    ['¿Cómo demuestras que de verdad se puede, además de tener la cantidad adecuada?', 'Coloca una ficha vertical en cada una de las tres columnas. No quedan huecos ni solapamientos.'],
    ['Quita una casilla de una esquina. ¿Podrías cubrir las cinco restantes usando solo estas fichas?', 'Cada ficha cubre dos casillas enteras. Dos fichas cubren cuatro y tres cubrirían seis. Ninguna cantidad cubre exactamente cinco.']
  ]],
  'areas-y-solidos': ['Medir π y distinguir radio de diámetro', [
    ['Rodea una tapa circular con un hilo y córtalo justo al completar el borde. ¿Qué dos longitudes podrías comparar?', 'Mide el hilo estirado para obtener la longitud de la circunferencia. Mide también el diámetro, de borde a borde pasando por el centro. Usa la misma unidad.'],
    ['Una tapa da aproximadamente 31,4 cm de hilo y 10 cm de diámetro. ¿Cuántos diámetros caben en el hilo?', 'Divide 31,4 entre 10. Obtienes aproximadamente 3,14. Para círculos ideales la razón entre el borde y el diámetro es constante y se llama π.'],
    ['Si solo te dan un radio de 4 cm, ¿cómo llegas a la longitud del borde?', 'El radio llega del centro al borde. Dos radios alineados forman el diámetro de 8 cm. Multiplica 8 por π y obtienes aproximadamente 25,12 cm.']
  ]],
  'fracciones-representaciones': ['Interpretar una razón sin confundir el entero', [
    ['Hay dos cuentas negras por cada tres blancas. Coloca un grupo completo. ¿Cuántas cuentas forman ese grupo?', 'Pon dos negras y tres blancas. El grupo completo tiene cinco cuentas.'],
    ['¿Qué fracción de todas las cuentas de ese grupo son negras y qué comparación representa dos a tres?', 'Dos quintos de todas son negras. En cambio, la razón dos a tres compara negras con blancas, sin incluir las negras en la segunda cantidad.'],
    ['Si hay 20 cuentas en total y se conserva la razón, ¿cuántas negras hay?', 'En 20 caben cuatro grupos de cinco. Cada grupo aporta dos negras, para un total de ocho. Comprueba que quedan doce blancas y 8:12 equivale a 2:3.']
  ]],
  'decimales-calculo': ['Acotar lo que significa una lectura redondeada', [
    ['Una etiqueta da una longitud de 3,2 m redondeada a la décima más cercana. Sitúa 3,1, 3,2 y 3,3 en la recta. ¿Qué distancia separa las marcas?', 'Una décima de metro, es decir, 10 cm. La mitad de esa distancia son 5 cm o 0,05 m.'],
    ['¿Qué valores están justo a medio camino a ambos lados de 3,2?', 'Entre 3,1 y 3,2 está 3,15. Entre 3,2 y 3,3 está 3,25.'],
    ['Para valores positivos, usa la regla de subir cuando la cifra siguiente es 5. ¿Cuáles de 3,15 y 3,25 se mostrarían como 3,2?', '3,15 sube a 3,2. En cambio, 3,25 sube a 3,3. Con esta regla el intervalo que se muestra como 3,2 comienza en 3,15 incluido y llega hasta 3,25 excluido.']
  ]],
  'porcentajes-proporciones': ['Distinguir una proporción de una cuota inicial', [
    ['Un club cobra 5 € de alta y 2 € por sesión. ¿Cuánto se paga si se hacen cero, una y dos sesiones?', 'Los importes son 5 €, 7 € y 9 €. La cuota de alta sigue ahí incluso sin sesiones.'],
    ['¿Duplicar el número de sesiones de una a dos duplica el importe total?', 'No. Dos veces siete serían catorce y el recibo es nueve. Lo que se duplica es el coste de las sesiones, de dos a cuatro euros.'],
    ['Otro club cobra 4 € por sesión sin alta. ¿Cuál cuesta menos para dos sesiones? ¿Y para tres?', 'Para dos sesiones cuestan 9 y 8 €, así que conviene el segundo. Para tres cuestan 11 y 12 €, así que conviene el primero.']
  ]],
  'patrones-y-algoritmos': ['Reconstruir una entrada deshaciendo las instrucciones', [
    ['Una máquina suma tres y después duplica. Si entra cuatro, ¿qué recorrido sigue?', 'Primero obtiene siete y después catorce. Dibuja las flechas 4 → 7 → 14.'],
    ['Si la salida es dieciocho, ¿qué pasó justo antes de aparecer ese número?', 'Lo último fue duplicar. Para retroceder divide dieciocho entre dos. El valor intermedio era nueve.'],
    ['¿Cómo recuperas la entrada y verificas el orden de las operaciones?', 'Antes se sumó tres. Resta tres a nueve y recuperas seis. Hacia delante, seis más tres es nueve y el doble es dieciocho.']
  ]],
  'datos-primaria': ['Comparar grupos de tamaños distintos', [
    ['En una clase de diez alumnos, seis llegan andando. En otra de veinte, ocho llegan andando. ¿En cuál llega más gente andando?', 'En la segunda llegan ocho personas frente a seis. Aquí la pregunta pide una cantidad de personas.'],
    ['¿En cuál es más habitual ir andando en proporción a su clase?', 'En la primera son 6 de 10. En la segunda son 8 de 20, equivalentes a 4 de 10. En proporción es más habitual en la primera.'],
    ['¿Qué gráfico harías si te piden comparar esas proporciones?', 'Dibuja dos barras completas del mismo largo para las clases. Pinta seis décimos en una y cuatro décimos en la otra. Anota también que representan grupos de 10 y 20 personas.']
  ]],
  'azar-primaria': ['Qué cambia cuando una bola vuelve a la bolsa', [
    ['Una bolsa tiene una bola verde y dos rosas. Antes de sacar, ¿qué color es más probable si las bolas se mezclan bien y son idénticas al tacto?', 'El rosa aparece en dos de las tres posibilidades y el verde en una. Es más probable el rosa.'],
    ['Sacas la verde y la dejas fuera. ¿Qué probabilidad tiene que la siguiente también sea verde?', 'Quedan solo dos rosas. La probabilidad de sacar verde ahora es cero.'],
    ['Si devolvieras la verde y volvieras a mezclar, ¿cómo cambiaría esa respuesta?', 'La bolsa volvería a tener una verde entre tres. La probabilidad de verde sería otra vez 1/3.']
  ]],
  'historias-suma-resta': ['La referencia puede ser la cantidad pequeña o la grande', [
    ['Clara tiene nueve sellos. Tiene cuatro menos que Hugo. ¿Quién tiene más?', 'Hugo tiene más. Dibuja primero la barra de Clara, de nueve, y prolonga cuatro casillas para representar a Hugo.'],
    ['¿Cuántos sellos tiene Hugo y cómo compruebas el significado de «menos que»?', 'Hugo tiene trece. Comprueba comparando a Clara con Hugo: trece menos cuatro vuelve a nueve.'],
    ['Cambia el enunciado a «Clara tiene cuatro más que Hugo» y conserva los nueve de Clara. ¿Qué respuesta cambia?', 'Ahora Hugo tiene la cantidad pequeña: nueve menos cuatro, cinco. En ambos casos aparecen nueve y cuatro, pero cambia a quién pertenece la barra larga.']
  ]],
  'historias-multiplicativas': ['Comparar precios con una cantidad común', [
    ['Una bolsa de arroz de 500 g cuesta 1,80 € y otra de 750 g cuesta 2,55 €. ¿Se puede elegir la más barata por kilogramo mirando solo el precio de la etiqueta?', 'No. Las bolsas contienen cantidades diferentes. Busca una cantidad que puedas formar exactamente con ambos tamaños.'],
    ['¿Qué precio tendrían 1.500 g comprados en cada formato?', 'En el pequeño necesitas tres bolsas: 3×1,80=5,40 €. En el grande necesitas dos: 2×2,55=5,10 €.'],
    ['Si basta con llevar 500 g hoy y el resto se perdería, ¿qué compra requiere menos dinero en caja?', 'Una pequeña cuesta 1,80 € y una grande 2,55 €. Para gastar menos hoy conviene la pequeña, aunque la grande tiene menor precio por kilogramo. La decisión depende de lo que se pregunta.']
  ]]
};

for (const [id, [titulo, pasos]] of Object.entries(segundosRecorridos)) {
  primaria[id].lecciones.push({titulo, pasos: pasos.map(([pregunta, solucion]) => ({pregunta, solucion}))});
}
