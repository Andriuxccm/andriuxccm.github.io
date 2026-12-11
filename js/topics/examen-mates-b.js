// Casos independientes para 24 familias matemáticas.
export const matesB = {
  "decisions/ev": {
    "pregunta": "Un puesto de feria ofrece un premio de 14 fichas con probabilidad 1/5 y ninguno en los demás casos. Cada intento cuesta 3 fichas. ¿Qué cambio medio por intento predice el juego?",
    "solucion": "El premio medio es 14/5=2,8 fichas. Al descontar las tres pagadas queda −0,2 fichas por intento, aunque un intento concreto tenga otro resultado.",
    "variante": "Ganancia neta"
  },
  "decisions/petersburg": {
    "pregunta": "Lanzas una moneda equilibrada hasta la primera cara o hasta completar tres lanzamientos. Cobras 2, 4 u 8 puntos si la primera cara llega en el primero, segundo o tercero; sin caras cobras cero. ¿Cuál es la puntuación media?",
    "solucion": "Las probabilidades respectivas son 1/2, 1/4 y 1/8. Cada premio aporta un punto a la media. El último resultado aporta cero, de modo que la media es 3.",
    "variante": "Juego truncado"
  },
  "decisions/utility": {
    "pregunta": "En un juego de aula, la satisfacción por acabar con x fichas es √x. Puedes acabar con nueve fichas seguras o con cuatro o dieciséis por igual. ¿Qué alternativas son equivalentes para esta satisfacción?",
    "solucion": "La opción segura da satisfacción 3. La arriesgada da 2 o 4, cuya media es 3. Las satisfacciones esperadas coinciden aunque la segunda opción dé más fichas en promedio.",
    "variante": "Preferencia no lineal"
  },
  "decisions/kelly": {
    "pregunta": "En una simulación se arriesga una fracción fija del marcador en cada ronda y se gana o pierde esa cantidad. Tras una victoria y una derrota, ¿qué porcentaje del marcador inicial conserva quien arriesgó la mitad cada vez?",
    "solucion": "Los factores consecutivos son 1,5 y 0,5 en cualquier orden. El producto es 0,75, así que conserva el 75 %. Una ganancia y una pérdida porcentualmente iguales no se cancelan.",
    "variante": "Resultado multiplicativo"
  },
  "decisions/stopping": {
    "pregunta": "Ves una tarjeta con un número del 1 al 6 obtenido con dado equilibrado. Puedes quedártela o cambiarla por un segundo lanzamiento obligatorio. Si quieres maximizar la media, ¿qué números aceptarías en la primera tarjeta?",
    "solucion": "El nuevo lanzamiento vale en promedio 3,5. Acepta 4, 5 y 6. Para 1, 2 o 3 es mayor la media de cambiar.",
    "variante": "Umbral con horizonte corto"
  },
  "decisions/information": {
    "pregunta": "En un juego hay dos sobres. Al azar, uno contiene 8 puntos y el otro cero. Sin pista eliges uno. Una pista infalible cuesta 3 puntos. ¿Mejora la media comprarla?",
    "solucion": "Sin pista esperas 4. Con la pista eliges siempre 8 y pagas 3, así que esperas 5. La mejora neta es un punto.",
    "variante": "Información con coste"
  },
  "decisions/bandits": {
    "pregunta": "En la última ronda de un juego, la máquina A da 4 puntos seguros y B da 9 o 0 con probabilidades iguales. ¿Qué máquina maximiza la media y qué papel tiene averiguar más sobre B para rondas futuras?",
    "solucion": "B tiene media 4,5 y A tiene 4. Conviene B si solo importa la media. Como no quedan rondas, aprender sobre B no añade valor futuro.",
    "variante": "Valor de aprender"
  },
  "games/dilemma": {
    "pregunta": "Dos jugadores eligen colaborar o desistir. Si colaboran ganan 3 cada uno; si ambos desisten, 1 cada uno; si solo uno desiste, gana 5 y el otro 0. ¿Qué elegiría cada uno si solo mejora su pago de esta ronda?",
    "solucion": "Si el otro colabora, desistir da 5 frente a 3. Si desiste, desistir da 1 frente a 0. Ambos eligen desistir y reciben menos que en la colaboración conjunta.",
    "variante": "Incentivos individuales"
  },
  "games/nash": {
    "pregunta": "Dos músicos prefieren coincidir en la sala A o en la B: cada uno obtiene 2 si coinciden y 0 si no. ¿Cuántos resultados con elecciones fijas resisten que un solo músico cambie de sala por su cuenta?",
    "solucion": "Dos, A-A y B-B. En cualquiera de los dos, quien cambia solo baja de 2 a 0. Cuando no coinciden, cualquiera puede mejorar cambiando de sala.",
    "variante": "Desviación unilateral"
  },
  "games/mixed": {
    "pregunta": "En un juego, mostrar azul da 6 puntos ante cara y 0 ante cruz; mostrar verde da 0 ante cara y 3 ante cruz. ¿Con qué probabilidad de cara darían la misma media los dos colores?",
    "solucion": "Si la probabilidad es p, sus medias son 6p y 3(1−p). Se igualan cuando 9p=3, es decir, p=1/3.",
    "variante": "Indiferencia"
  },
  "games/repeated": {
    "pregunta": "Un acuerdo de dos rondas da 4 puntos en cada una. Desviarse en la primera da 6, pero entonces en la segunda solo se reciben 1. ¿Compensa desviarse si ambas rondas importan igual?",
    "solucion": "Mantener el acuerdo aporta 8 en total. Desviarse aporta 7. Los dos puntos extra inmediatos no cubren la pérdida posterior.",
    "variante": "Saldo futuro"
  },
  "games/sequential": {
    "pregunta": "Ana puede parar y ganar 3 puntos o ceder el turno. Si cede, Luis elige entre resultados (Ana 5, Luis 1) y (Ana 2, Luis 4). Si ambos prefieren más puntos propios, ¿qué hará Ana?",
    "solucion": "Luis escogería el segundo resultado y ganaría 4. Ana anticipa que al ceder obtendría 2. Parar le da 3, así que para.",
    "variante": "Respuesta anticipada"
  },
  "games/auctions": {
    "pregunta": "En una subasta de primer precio, valoras una pieza en 14 puntos y otra persona ofrece 10. Solo se admiten enteros y un empate favorece a la otra persona. ¿Qué oferta ganadora maximiza tu excedente si conoces esa oferta?",
    "solucion": "La más baja que gana es 11. Pagarías 11 y el excedente sería 14−11=3. Subir más reduce el excedente sin cambiar el ganador.",
    "variante": "Coste de ganar"
  },
  "games/hawkdove": {
    "pregunta": "En un juego, ser firme frente a alguien flexible da 4 puntos y frente a alguien firme da −2. Ser flexible da 2 frente a flexible y 0 frente a firme. Si la mitad de los rivales es firme, ¿qué actitud da más en promedio?",
    "solucion": "Ser firme da (4−2)/2=1. Ser flexible da (2+0)/2=1. Con esa proporción están empatadas.",
    "variante": "Comparar respuestas"
  },
  "matching/stable": {
    "pregunta": "Ana prefiere X a Y y Bea prefiere Y a X. X prefiere Ana a Bea e Y prefiere Bea a Ana. Si Ana queda con Y y Bea con X, ¿durará la asignación frente a acuerdos entre dos partes?",
    "solucion": "No. Ana y X prefieren emparejarse entre sí antes que conservar sus parejas actuales. También Bea e Y forman una pareja bloqueante.",
    "variante": "Pareja bloqueante"
  },
  "matching/galeshapley": {
    "pregunta": "Dos estudiantes A y B solicitan primero X y después Y. X prefiere B a A. Cada plaza admite a una persona e Y acepta a cualquiera. ¿Qué ocurre si X mantiene provisionalmente su propuesta favorita?",
    "solucion": "X conserva a B y rechaza a A. A solicita Y y queda allí. B queda en X. Una propuesta provisional no obliga a aceptar definitivamente al primer solicitante.",
    "variante": "Oferta en espera"
  },
  "matching/vickrey": {
    "pregunta": "Tres ofertas distintas son 13, 9 y 4 en una subasta donde gana la mayor y se paga la segunda. Si la oferta de 13 pasa a 11, ¿qué cambia en el resultado?",
    "solucion": "Sigue siendo la mayor y la segunda sigue valiendo 9. Gana la misma persona y paga igualmente 9.",
    "variante": "Umbral de pago"
  },
  "matching/cake": {
    "pregunta": "Iris corta una tarta en dos trozos que valora por igual. Dani elige el de las fresas porque para él vale el 70 % del total. ¿Qué parte del valor propio garantiza el reparto a cada uno?",
    "solucion": "Iris se queda con uno de sus dos trozos de valor 50 %. Dani obtiene su preferido, que valora en 70 %. Los porcentajes se refieren a valoraciones diferentes.",
    "variante": "Valoraciones subjetivas"
  },
  "matching/rent": {
    "pregunta": "Dos habitaciones cuestan juntas 100 fichas. Vera valora la grande en 80 y la pequeña en 50. Joel las valora en 65 y 55. Si cuestan 60 y 40, ¿puede asignarse una a cada uno sin envidia?",
    "solucion": "Vera obtiene excedentes de 20 y 10, por lo que prefiere la grande. Joel obtiene 5 y 15 y prefiere la pequeña. Esa asignación satisface a ambos.",
    "variante": "Ausencia de envidia"
  },
  "matching/kidneys": {
    "pregunta": "En un juego de intercambio de tarjetas, A puede dar a B, B a C y C a A. Nadie puede intercambiar directamente en ambos sentidos con una sola persona. ¿Pueden recibir todos una tarjeta aceptable?",
    "solucion": "Sí. Al ejecutar A→B→C→A cada participante entrega una tarjeta y recibe otra aceptable. Un ciclo de tres basta aunque no haya ninguna pareja recíproca.",
    "variante": "Ciclo en un grafo"
  },
  "matching/assignment": {
    "pregunta": "Dos personas deben realizar una tarea cada una. A tarda 2 h en X y 3 h en Y. B tarda 2 h en X y 8 h en Y. ¿Cuál asignación minimiza la suma de horas?",
    "solucion": "Asignar A a X y B a Y cuesta 10 horas. Asignar A a Y y B a X cuesta 5. La conveniencia de reservar X para B se ve comparando las dos asignaciones completas.",
    "variante": "Coste total"
  },
  "voting/methods": {
    "pregunta": "Votan nueve personas: cuatro ordenan A>B>C, tres B>C>A y dos C>B>A. ¿Coinciden el ganador por primeras preferencias y el ganador del duelo entre A y B?",
    "solucion": "Por primeras preferencias gana A con cuatro. En el duelo, cinco prefieren B a A y cuatro lo contrario, así que gana B.",
    "variante": "Segundas preferencias"
  },
  "voting/paradoxes": {
    "pregunta": "Tres votantes ordenan respectivamente A>B>C, B>C>A y C>A>B. ¿Puede una lista única reproducir todos los duelos de mayoría?",
    "solucion": "A vence a B por dos a uno, B vence a C y C vence a A. Es un ciclo, incompatible con una lista lineal que respete los tres duelos.",
    "variante": "Preferencia colectiva"
  },
  "voting/irv": {
    "pregunta": "En una elección hay 6 votos A>B>C, 5 B>C>A y 3 C>B>A. Se elimina el último y cada papeleta pasa a su siguiente opción disponible. ¿Quién queda elegido?",
    "solucion": "C queda último con 3. Sus votos pasan a B, que suma 8 frente a 6 de A. Gana B.",
    "variante": "Transferencia decisiva"
  },
  "voting/gerrymander": {
    "pregunta": "En tres distritos de diez votantes, un partido obtiene 6, 6 y 3 votos. En otro reparto de esos mismos quince votos obtiene 9, 3 y 3. Cada distrito concede un escaño por mayoría. ¿Cambia su representación?",
    "solucion": "En el primer reparto gana dos distritos. En el segundo gana uno. El total de votos es igual, pero el reparto territorial afecta a los escaños.",
    "variante": "Mismo total, escaños distintos"
  },
  "voting/apportionment": {
    "pregunta": "Hay cinco puestos y tres listas con cuotas 2,4, 1,8 y 0,8. Se asigna primero la parte entera y luego los mayores restos. ¿Necesitas desempatar para completar este reparto?",
    "solucion": "Las partes enteras dan 2, 1 y 0, y quedan dos puestos. Los dos restos de 0,8 se llevan uno cada uno. Aunque empatan, hay dos puestos para ambos. Resultado 2,2,1.",
    "variante": "Restos de cuotas"
  },
  "voting/power": {
    "pregunta": "Un comité tiene votos de pesos 4, 2 y 1, y exige 5 para aprobar. ¿Puede aprobar algo sin el de peso 4? ¿Puede ese miembro aprobar solo?",
    "solucion": "Sin él se reúnen como máximo 3, insuficientes. Solo reúne 4, también insuficientes. Tiene poder de veto pero necesita algún aliado para aprobar.",
    "variante": "Veto"
  },
  "voting/jury": {
    "pregunta": "Tres jueces aciertan individualmente con probabilidad 0,8, pero todos copian siempre la misma respuesta. ¿Mejora la precisión usar la mayoría de los tres en vez de una sola respuesta?",
    "solucion": "No. Como los tres resultados son idénticos, la mayoría es exactamente esa misma respuesta y conserva probabilidad 0,8. Falta independencia.",
    "variante": "Dependencia"
  },
  "epidemics/r-number": {
    "pregunta": "Un juego de mensajes registra 18 tarjetas en una ronda y 27 en la siguiente. ¿Cuántas tarjetas nuevas por anterior representa esa pareja de rondas? ¿Determina las rondas futuras?",
    "solucion": "El cociente es 27/18=1,5. Son dos recuentos concretos. Para extrapolar haría falta justificar que la razón se mantiene.",
    "variante": "Razón entre generaciones"
  },
  "epidemics/threshold": {
    "pregunta": "Dos sucesiones positivas siguen respectivamente u siguiente=0,98u y v siguiente=1,02v. Empiezan iguales. ¿Cuál crece y por qué cambia el sentido justo en el valor 1?",
    "solucion": "Una multiplicación por menos de uno reduce una cantidad positiva y por más de uno la amplía. La primera decrece y la segunda crece. Con factor uno quedaría constante.",
    "variante": "Frontera de crecimiento"
  },
  "epidemics/sir": {
    "pregunta": "En un modelo de fichas de colores hay 24 blancas, 6 azules y 10 grises. En un turno 3 blancas pasan a azules y 2 azules a grises. ¿Cómo queda el recuento y qué cantidad se conserva?",
    "solucion": "Quedan 21 blancas, 7 azules y 12 grises. La suma sigue siendo 40 porque cada cambio solo mueve una ficha de grupo.",
    "variante": "Conservación de un total"
  },
  "epidemics/flatten": {
    "pregunta": "Dos series diarias inventadas de visitas a un museo son (2,8,2) y (4,4,4). ¿Qué diferencia importa si la sala admite seis personas cada día y qué cantidad coincide?",
    "solucion": "Ambas suman doce visitas. La primera tiene un máximo de ocho y excede la capacidad en el segundo día; la segunda nunca supera cuatro.",
    "variante": "Pico frente a suma"
  },
  "epidemics/endemic": {
    "pregunta": "En un archivo entran cinco carpetas nuevas por día y salen cinco. ¿Significa que no ocurre nada porque el número total permanezca constante?",
    "solucion": "No. El saldo es cero pero hay renovación de las carpetas. Un recuento estable puede esconder flujos de entrada y salida positivos.",
    "variante": "Equilibrio de flujos"
  },
  "epidemics/chance": {
    "pregunta": "Cuatro emisores de pegatinas distribuyen (2,2,2,2) unidades en una fiesta y otros cuatro distribuyen (0,0,0,8). ¿Qué información perderías si comparas solo las medias?",
    "solucion": "Las dos medias valen 2. En la primera lista todos actúan igual. En la segunda toda la cantidad se concentra en una persona y hay mucho mayor dispersión.",
    "variante": "Igual media, dispersión distinta"
  },
  "epidemics/base-rates": {
    "pregunta": "En un club hay 90 socios del turno A y 10 del B. Nueve del A y dos del B devuelven un libro tarde. ¿Qué turno reúne más retrasos y cuál tiene mayor proporción de retrasos?",
    "solucion": "A reúne más, nueve frente a dos. Las proporciones son 9/90=10 % y 2/10=20 %. B tiene mayor proporción aunque menos casos.",
    "variante": "Denominadores"
  },
  "counting/multiply": {
    "pregunta": "Una tarjeta lleva una letra A, B o C y después un dígito 1 o 2, pero la combinación C2 está reservada. ¿Cuántas tarjetas quedan disponibles?",
    "solucion": "Sin la reserva hay 3×2=6 parejas. Quitar C2 deja cinco.",
    "variante": "Restricción entre etapas"
  },
  "counting/permutations": {
    "pregunta": "¿Cuántas palabras distintas, tengan o no significado, usan exactamente las cuatro letras de LALA?",
    "solucion": "Elige las dos posiciones de las aes entre cuatro: hay seis parejas posibles. Las otras dos posiciones llevan ele. Son seis palabras distintas.",
    "variante": "Repetición de símbolos"
  },
  "counting/combinations": {
    "pregunta": "De cinco personas se eligen tres para un equipo y, entre ellas, una como portavoz. ¿Cuántos resultados diferentes existen?",
    "solucion": "Hay diez equipos de tres y tres portavoces posibles para cada equipo. En total, 30 resultados.",
    "variante": "Papel especial"
  },
  "counting/pascal": {
    "pregunta": "Una fila del triángulo de Pascal es 1,4,6,4,1. En la fila siguiente, ¿cuántas formas representa el número que corresponde a elegir dos objetos entre cinco?",
    "solucion": "Los vecinos de la fila anterior son 4 y 6. Al añadir un quinto objeto se distingue escogerlo o no. Hay 4+6=10 elecciones.",
    "variante": "Reconstruir una fila"
  },
  "counting/stars-bars": {
    "pregunta": "Repartes siete botones idénticos entre tres cajas rotuladas y cada caja debe recibir al menos uno. ¿Cuántos repartos hay?",
    "solucion": "Reserva tres botones, uno por caja. Distribuye los cuatro restantes sin mínimos. Las dos separaciones de una fila de cuatro botones y dos separadores se pueden situar de 15 maneras.",
    "variante": "Mínimo por caja"
  },
  "counting/inclusion": {
    "pregunta": "En 25 tarjetas, 14 llevan estrella, 12 llevan luna y 5 llevan ambas. ¿Cuántas no llevan ninguna de esas dos marcas?",
    "solucion": "Con alguna marca hay 14+12−5=21. Las otras 4 no llevan ninguna.",
    "variante": "Tres grupos"
  },
  "counting/pigeonhole": {
    "pregunta": "Hay cuatro colores disponibles. ¿Cuántas cuentas debes tomar sin mirar para garantizar al menos tres de un mismo color, suponiendo existencias suficientes?",
    "solucion": "Podrías tomar dos por color, ocho en total, sin reunir tres. La novena fuerza un tercer ejemplar de algún color.",
    "variante": "Garantía mínima"
  },
  "binary/counting": {
    "pregunta": "Un contador binario de cuatro bits está en 0111. ¿Qué mostrará tras dos incrementos de una unidad?",
    "solucion": "0111 vale 7. El primer incremento propaga el acarreo y da 1000. El segundo da 1001, que representa 9.",
    "variante": "Acarreo"
  },
  "binary/bytes": {
    "pregunta": "Un archivo contiene doce caracteres, cada uno guardado en dos bytes, sin cabecera. ¿Son suficientes 180 bits para guardarlo entero?",
    "solucion": "Necesita 12×2=24 bytes, equivalentes a 192 bits. Faltan 12 bits.",
    "variante": "Texto de ancho fijo"
  },
  "binary/hex": {
    "pregunta": "Una pantalla usa el formato hexadecimal RRGGBB. ¿Qué canal cambia al pasar de 203040 a 20304F y en cuánto cambia su valor decimal?",
    "solucion": "Solo cambia el último par, azul. Pasa de 0x40=64 a 0x4F=79, un aumento de 15.",
    "variante": "Canales de color"
  },
  "binary/information": {
    "pregunta": "Una fuente elige con igual probabilidad uno de ocho símbolos. ¿Cuántas preguntas binarias bien elegidas bastan para identificar cualquier símbolo y por qué no bastan dos?",
    "solucion": "Tres respuestas binarias distinguen 2³=8 resultados. Con dos solo se distinguen cuatro. Se necesitan tres bits en el esquema equilibrado.",
    "variante": "Símbolos equiprobables"
  },
  "binary/error-correction": {
    "pregunta": "Solo se admiten las palabras 0000 y 1111. Llega 0011. ¿Permite ese mensaje escoger inequívocamente la palabra enviada si pudieron cambiar dos bits?",
    "solucion": "No. 0011 está a dos cambios de ambas palabras. Las dos explicaciones son compatibles.",
    "variante": "Distancia y corrección"
  },
  "binary/negative": {
    "pregunta": "En complemento a dos con cuatro bits, ¿qué entero representa 1001 y puede cambiarse su signo sin salir del rango?",
    "solucion": "El bit inicial aporta −8 y el final +1, así que representa −7. Su opuesto +7 cabe y se escribe 0111.",
    "variante": "Límite de representación"
  },
  "binary/compression": {
    "pregunta": "Se propone codificar tres letras con 0, 01 y 1. ¿Puede descodificarse siempre sin separadores?",
    "solucion": "No. La secuencia 01 podría ser una sola letra con código 01 o dos letras con códigos 0 y 1. La propuesta permite ambigüedad.",
    "variante": "Prefijos"
  },
  "digital/gates": {
    "pregunta": "Una luz se enciende si se pulsa A o B, pero debe apagarse siempre que se pulse C. ¿Se enciende con A=0, B=1 y C=1? ¿Y con C=0?",
    "solucion": "A o B vale 1 en ambos casos. Con C=1 actúa el bloqueo y la salida es 0. Con C=0 se enciende. La condición es (A o B) y no C.",
    "variante": "Condición combinada"
  },
  "digital/nand": {
    "pregunta": "Una puerta NAND recibe la misma señal x en sus dos entradas. ¿Qué función obtiene y qué pasa al conectar así dos puertas en cadena?",
    "solucion": "La NAND niega x y x, que vale x. La primera produce no x. La segunda vuelve a negar y recupera x.",
    "variante": "Una sola entrada repetida"
  },
  "digital/adders": {
    "pregunta": "Un sumador completo recibe A=1, B=1 y acarreo de entrada 1. ¿Qué bit escribe en esa columna y qué acarreo envía?",
    "solucion": "Suman tres unidades, 11 en binario. Escribe 1 y envía acarreo 1 a la siguiente columna.",
    "variante": "Entrada de acarreo"
  },
  "digital/memory": {
    "pregunta": "Una caja con entrada de botón apagada puede mostrar 0 o 1 según la última pulsación. ¿Se puede describir su salida solo con la tabla de verdad de la entrada actual?",
    "solucion": "No. Una misma entrada actual admite dos salidas. Se necesita una variable de estado que registre qué pulsación ocurrió antes.",
    "variante": "Reconocer estado"
  },
  "digital/design": {
    "pregunta": "Un piloto debe encenderse cuando exactamente uno de dos pulsadores está activo. Alguien propone usar OR. ¿Qué prueba aislada revela el error?",
    "solucion": "Activa ambos a la vez. OR da 1, pero la regla exige 0. Con un solo pulsador activo ambos circuitos darían el mismo resultado.",
    "variante": "Diferencia entre reglas"
  },
  "digital/select": {
    "pregunta": "Un selector de dos entradas entrega D0 si S=0 y D1 si S=1. Con D0=D1=1, ¿permite observar la salida averiguar el valor de S?",
    "solucion": "No. Ambas entradas contienen 1, por lo que tanto S=0 como S=1 dan la misma salida.",
    "variante": "Dato frente a selector"
  },
  "digital/seven-segment": {
    "pregunta": "Un visor ideal dibuja el 8 con los siete segmentos y el 0 con todos salvo la barra central. Si únicamente esa barra nunca se enciende, ¿se pueden distinguir un 8 original y un 0 mirando el visor?",
    "solucion": "No. Al solicitar 8 faltará su barra central y se verá como 0. Al solicitar 0 esa barra ya debía estar apagada.",
    "variante": "Segmento defectuoso"
  },
  "algorithms/searching": {
    "pregunta": "En una lista de biblioteca sin ordenar, mirar la ficha central revela un número menor que el buscado. ¿Autoriza eso a descartar toda la mitad izquierda?",
    "solucion": "No. Una ficha de cualquier valor podría estar a la izquierda porque la lista no está ordenada. La comparación central solo permite ese descarte cuando se conoce el orden.",
    "variante": "Requisito de orden"
  },
  "algorithms/sorting": {
    "pregunta": "Tres tarjetas llegan como A:2, B:1 y C:2. Tras ordenarlas por número quedan B,C,A. ¿Es correcto el orden numérico y qué propiedad adicional se perdió?",
    "solucion": "Los números quedan 1,2,2, así que están ordenados. Se perdió el orden relativo A antes de C dentro del empate, por lo que este resultado no es estable.",
    "variante": "Orden estable"
  },
  "algorithms/big-o": {
    "pregunta": "Un procedimiento realiza exactamente 5n operaciones y otro n². Para entradas de tamaño 3 y de tamaño 10, ¿cuál hace menos operaciones?",
    "solucion": "Con 3 hacen 15 y 9, así que gana el segundo. Con 10 hacen 50 y 100, así que gana el primero. El orden de crecimiento describe lo que ocurre al aumentar n.",
    "variante": "Comparación a escala"
  },
  "algorithms/hard-problems": {
    "pregunta": "Una tarea pide encontrar un recorrido que visite una vez cada ciudad y cueste como máximo 50. Te entregan un recorrido concreto y la tabla de costes. ¿Tienes que enumerar todos los recorridos para verificar esa propuesta?",
    "solucion": "No. Comprueba ciudades, repeticiones, conexiones y suma de costes de ese recorrido. Verificar una respuesta dada puede ser mucho más sencillo que encontrarla.",
    "variante": "Verificar una propuesta"
  },
  "algorithms/paths": {
    "pregunta": "Las rutas disponibles tienen costes A→B=7, A→C=2, C→B=1 y B→D=4; no hay otras conexiones. ¿Cuál es la forma menos costosa de ir de A a D?",
    "solucion": "A→B→D cuesta 11. A→C→B→D cuesta 2+1+4=7. El segundo recorrido, aunque tenga más tramos, cuesta menos.",
    "variante": "Camino de coste mínimo"
  },
  "algorithms/dp": {
    "pregunta": "Una escalera de cuatro peldaños admite saltos de uno o dos. ¿Cuántas secuencias distintas llevan del suelo al cuarto peldaño?",
    "solucion": "Para llegar al cuarto se viene del tercero o del segundo. Hasta el segundo hay dos secuencias y hasta el tercero tres, así que hay cinco en total. El cálculo del segundo puede reutilizarse.",
    "variante": "Subproblemas compartidos"
  },
  "algorithms/hashing": {
    "pregunta": "Un archivador asigna cada libro numerado al cajón del resto de dividir su número por cinco. ¿En qué cajón están los libros 12 y 17 y basta el cajón para distinguirlos?",
    "solucion": "Ambos dejan resto 2. El cajón localiza su grupo, pero hace falta comparar el número completo para distinguir los libros.",
    "variante": "Colisiones inocuas"
  },
  "crypto/frequency": {
    "pregunta": "Dos grupos eligen al azar diez letras de un mismo texto largo. Una muestra tiene cuatro aes y la otra solo una. ¿Demuestra esa diferencia que el texto de origen era distinto?",
    "solucion": "No. Muestras cortas del mismo texto pueden presentar frecuencias relativas diferentes. Harían falta más datos y un modelo de muestreo para sostener esa conclusión.",
    "variante": "Frecuencias de muestras breves"
  },
  "crypto/vigenere": {
    "pregunta": "Un juego numera cinco colores del 0 al 4. A entradas (4,1,3) les suma, en orden, los desplazamientos repetidos (2,1), volviendo a cero después del 4. ¿Qué colores resultan?",
    "solucion": "Los desplazamientos son 2,1,2. Los totales son 6,2,5. Al tomar restos módulo cinco quedan 1,2,0.",
    "variante": "Aritmética periódica"
  },
  "crypto/otp": {
    "pregunta": "En un juego matemático, una ficha con 0 o 1 se combina mediante XOR con un bit equilibrado e independiente. Si la ficha elegida es 1, ¿con qué probabilidad el resultado es 0?",
    "solucion": "El resultado es 0 justamente cuando el otro bit es 1, con probabilidad 1/2. Si la ficha fuese 0 también habría probabilidad 1/2 de obtener 0.",
    "variante": "Distribución de un bit"
  },
  "crypto/diffiehellman": {
    "pregunta": "En una pizarra dos alumnos calculan (2³)² y (2²)³ y luego conservan solo el resto al dividir entre 7. ¿Por qué coinciden sus resultados?",
    "solucion": "Las dos potencias son 2⁶=64. Ambas dejan resto 1 al dividir entre siete. El producto de los exponentes es igual en ambos órdenes.",
    "variante": "Conmutación de exponentes"
  },
  "crypto/hashes": {
    "pregunta": "Una colección contiene 33 objetos y usa etiquetas de exactamente cinco bits. ¿Puede garantizarse una etiqueta distinta para cada objeto?",
    "solucion": "Cinco bits solo producen 32 cadenas diferentes. Con 33 objetos al menos una etiqueta se repite aunque el reparto sea el mejor posible.",
    "variante": "Límite de etiquetas"
  },
  "crypto/rsa": {
    "pregunta": "En un reloj de doce posiciones, Marta multiplica cada número por cinco y conserva el resto. Si repite el mismo paso, ¿recupera siempre el número inicial?",
    "solucion": "Dos pasos multiplican por 25. Como 25 deja resto 1 al dividir entre 12, 25x y x ocupan la misma posición para todo x.",
    "variante": "Inversos modulares"
  },
  "crypto/signatures": {
    "pregunta": "En un modelo de firmas digitales, la verificación correcta vincula un mensaje a una clave pública. ¿Demuestra por sí sola el nombre civil de quien controla la clave?",
    "solucion": "No. Esa comprobación vincula firma, mensaje y clave. Para atribuirla a una persona concreta hace falta además una asociación fiable entre esa persona y la clave.",
    "variante": "Sentido de una comprobación"
  },
  "nim/positions": {
    "pregunta": "En un juego se pueden quitar 1 o 3 fichas de un montón y gana quien retira la última. Con cuatro fichas y juego perfecto, ¿le conviene empezar al primer jugador?",
    "solucion": "Desde cuatro solo puede dejar tres o una. En ambos casos el rival puede vaciar la mesa con una sola jugada. Cuatro es una posición perdedora.",
    "variante": "Jugadas disponibles"
  },
  "nim/nim": {
    "pregunta": "En Nim normal hay montones de tamaños 1, 4 y 6. ¿Se puede dejar una posición de suma binaria sin acarreo igual a cero reduciendo solo el montón de seis?",
    "solucion": "Sí. Los montones de 1 y 4 dan XOR 5. Reduce 6 a 5 y queda 1 XOR 4 XOR 5=0. Basta retirar una ficha.",
    "variante": "Comprobación de una jugada"
  },
  "nim/stealing": {
    "pregunta": "En un juego de colocar piezas se pretende que el primero haga una jugada extra y después copie una estrategia ganadora del segundo. Si tener una pieza extra puede ser perjudicial, ¿sigue siendo válido ese argumento?",
    "solucion": "No sin otra justificación. La jugada adicional podría estorbar las respuestas que la estrategia copiada necesitaría. La propiedad de que una pieza extra no perjudique era esencial.",
    "variante": "Hipótesis del argumento"
  },
  "nim/grundy": {
    "pregunta": "Desde una posición imparcial se puede pasar a posiciones de valores de Grundy 0, 2, 2 y 3. ¿Qué valor corresponde a la posición inicial?",
    "solucion": "El menor entero no negativo que falta entre los sucesores es 1. Los valores repetidos no cambian ese cálculo.",
    "variante": "Valor que falta"
  },
  "nim/minimax": {
    "pregunta": "En la raíz eliges la rama A o B para maximizar tu pago. En A el rival puede dejarte 7 o 1 y en B puede dejarte 4 o 3. ¿Qué rama escogerías ante un rival que minimiza tu pago?",
    "solucion": "En A te dejará 1 y en B, 3. Conviene B porque garantiza 3, aunque el mejor resultado imaginable de A sea mayor.",
    "variante": "Elegir bajo oposición"
  },
  "nim/wythoff": {
    "pregunta": "En un tablero de Wythoff, un movimiento reduce una coordenada positiva o reduce ambas en la misma cantidad. Desde (5,8), ¿son legales (2,5) y (2,4) como destinos de una sola jugada?",
    "solucion": "A (2,5) se restan tres en ambas coordenadas y es legal. Para (2,4) habría que restar tres y cuatro simultáneamente, lo que no está permitido.",
    "variante": "Movimiento diagonal válido"
  },
  "nim/fibonacci-nim": {
    "pregunta": "En una variante, después de que alguien quite k fichas la siguiente persona puede quitar entre 1 y 2k. Quedan siete tras una retirada de tres. ¿Puede ganarse retirando todas ahora?",
    "solucion": "No. El límite es seis. Sí se podrían retirar, por ejemplo, seis dejando una, pero eso permitiría que el rival tomara la última.",
    "variante": "Restricción del turno siguiente"
  },
  "automata/elementary": {
    "pregunta": "Una regla binaria en una fila usa únicamente el estado de la celda y de su vecina izquierda para decidir el siguiente bit. ¿Cuántas tablas de reglas distintas hay?",
    "solucion": "Hay cuatro pares de entrada. Se elige 0 o 1 por separado para cada par y resultan 2⁴=16 tablas.",
    "variante": "Número de reglas"
  },
  "automata/rule30": {
    "pregunta": "En una fila binaria infinita que se actualiza simultáneamente según la regla 30, cada celda usa su posición y las dos vecinas. ¿Puede un solo paso transmitir un cambio inicial a una celda situada tres posiciones más lejos?",
    "solucion": "No. Una actualización solo consulta distancia uno. La región que podría cambiar crece como máximo una posición por paso, con independencia del dibujo resultante.",
    "variante": "Dependencia local"
  },
  "automata/life": {
    "pregunta": "En el juego de la vida una celda muerta tiene tres vecinas vivas ahora. Una de esas vecinas morirá en la siguiente actualización. ¿Nace la celda muerta en esa misma actualización?",
    "solucion": "Sí. El número de vecinas se cuenta en el estado actual. La muerte simultánea de otra celda solo influye en el recuento del turno posterior.",
    "variante": "Actualización simultánea"
  },
  "automata/traffic": {
    "pregunta": "En un circuito cerrado de diez casillas, cada coche se mueve como máximo a la casilla siguiente libre y nunca se crea ni sale ninguno. ¿Puede una simulación pasar de seis coches a cinco tras un turno correcto?",
    "solucion": "No. Cada coche conserva una única posición y ninguno cruza una salida. Una caída del recuento señalaría una actualización incorrecta.",
    "variante": "Conservación"
  },
  "automata/ant": {
    "pregunta": "Una hormiga de cuadrícula gira, cambia el color de la casilla que ocupaba y avanza una casilla. ¿Qué posición tenía justo antes del último avance si ahora está en (2,3) mirando al norte?",
    "solucion": "Llegó desde una casilla al sur, (2,2). El giro ocurrió antes del avance y la orientación final informa de la dirección de ese avance.",
    "variante": "Deshacer el último paso"
  },
  "automata/sandpile": {
    "pregunta": "Una casilla interior con cuatro granos reparte uno a cada uno de sus cuatro vecinos. Una casilla de esquina hace lo mismo, pero dos destinos quedan fuera del tablero. ¿Conservan ambos movimientos el total dentro del tablero?",
    "solucion": "El interior redistribuye los cuatro sin pérdida. En la esquina solo dos llegan a casillas del tablero y otros dos salen, por lo que el total interior disminuye dos.",
    "variante": "Pérdida en el borde"
  },
  "automata/schelling": {
    "pregunta": "Dos simulaciones de vecindarios usan las mismas reglas locales y distintos repartos iniciales. Acaban con agrupaciones diferentes. ¿Demuestra eso que las reglas cambiaron?",
    "solucion": "No. El estado inicial y, si procede, el orden de las mudanzas también influyen. Los resultados del modelo no bastan para identificar una causa única en un barrio real.",
    "variante": "Interpretación limitada"
  },
  "statistics/averages": {
    "pregunta": "Las cinco notas de una clase tienen media 6 y mediana 7. Al añadir dos puntos a todas sin límite máximo, ¿cómo cambian ambas medidas?",
    "solucion": "Cada observación aumenta dos y el orden no cambia. La media sube a 8 y la mediana a 9.",
    "variante": "Transformación de observaciones"
  },
  "statistics/spread": {
    "pregunta": "Las series (1,5,9) y (4,5,6) tienen la misma media. ¿En cuál es mayor la suma de las distancias absolutas a la media?",
    "solucion": "En la primera suma 4+0+4=8. En la segunda, 1+0+1=2. La primera está más dispersa según esa medida.",
    "variante": "Comparar dispersión"
  },
  "statistics/normal": {
    "pregunta": "En una distribución normal de media 40, el 16 % de los valores supera 46. ¿Qué fracción queda por debajo de 34 y por qué?",
    "solucion": "34 y 46 están a igual distancia de la media. La simetría de la normal iguala las dos colas, de modo que queda el 16 %.",
    "variante": "Simetría"
  },
  "statistics/sampling": {
    "pregunta": "Para muestras aleatorias similares, un margen de error se aproxima por una constante dividida por √n. Si quieres pasar de 6 a 2 puntos porcentuales, ¿qué factor de tamaño muestral hace falta?",
    "solucion": "El margen debe dividirse entre tres. La raíz de n debe multiplicarse por tres y por tanto n por nueve.",
    "variante": "Tamaño necesario"
  },
  "statistics/correlation": {
    "pregunta": "Un registro de doce meses muestra que ventas de helado y horas diarias de luz aumentan juntas. ¿Justifica gastar más en helados para alargar los días?",
    "solucion": "No. La estación puede influir en ambas series. La asociación observada no establece que intervenir sobre ventas altere la luz diaria.",
    "variante": "Variable común"
  },
  "statistics/simpson": {
    "pregunta": "A aprueba 9/10 pruebas fáciles y 2/10 difíciles. B aprueba 80/100 fáciles y 1/10 difíciles. ¿Quién tiene mejor proporción en cada nivel y quién en el total?",
    "solucion": "A supera a B en ambos niveles: 90 % frente a 80 % y 20 % frente a 10 %. Globalmente A tiene 11/20=55 % y B 81/110≈73,6 %. B hizo mayor proporción de las pruebas fáciles.",
    "variante": "Mezcla desigual"
  },
  "statistics/zscores": {
    "pregunta": "En un concurso se obtienen 76 puntos con media 70 y desviación típica 3. En otro se obtienen 88 con media 80 y desviación 8. ¿Qué resultado está más por encima de su media en desviaciones típicas?",
    "solucion": "El primero está (76−70)/3=2 desviaciones por encima. El segundo está (88−80)/8=1. Destaca relativamente más el primero.",
    "variante": "Comparación relativa"
  },
  "statistics/bias": {
    "pregunta": "Una encuesta por correo recibe respuesta de 8.000 de 100.000 invitados. ¿El gran número de respuestas garantiza que los resultados representan a todos?",
    "solucion": "No. Quienes responden podrían diferir sistemáticamente de los demás. Más respuestas reducen parte del azar, pero no corrigen por sí mismas el sesgo de participación.",
    "variante": "Respuesta voluntaria"
  },
  "powerlaws/benford": {
    "pregunta": "Una lista contiene únicamente dorsales consecutivos del 400 al 499. ¿Es un buen ejemplo para esperar las frecuencias iniciales de la ley de Benford?",
    "solucion": "No. Todos los dorsales empiezan por cuatro porque el rango fue fijado por construcción. No es una colección de magnitudes repartidas a través de varias escalas.",
    "variante": "Límites de aplicación"
  },
  "powerlaws/zipf": {
    "pregunta": "Un modelo exacto predice que la frecuencia de una palabra es inversamente proporcional a su rango. Si la de rango seis aparece 40 veces, ¿qué predice para la de rango quince?",
    "solucion": "El producto rango por frecuencia es constante e igual a 6×40=240. Para el rango quince se esperan 16 apariciones.",
    "variante": "Reconstruir una frecuencia"
  },
  "powerlaws/loglog": {
    "pregunta": "Una magnitud positiva se multiplica por nueve cada vez que su entrada se triplica, y se sabe que sigue una potencia. ¿Qué pendiente aparecería en un gráfico log-log con la misma base en ambos ejes?",
    "solucion": "Si y=Cxᵃ, triplicar x multiplica y por 3ᵃ. Como ese factor es 9, a=2. La pendiente log-log es dos.",
    "variante": "Leer un exponente"
  },
  "powerlaws/tails": {
    "pregunta": "En un modelo la probabilidad de superar un umbral x vale 1/x² para x≥1. ¿Cuántas veces más probable es superar 5 que superar 10?",
    "solucion": "Son 1/25 y 1/100 respectivamente. Superar cinco es cuatro veces más probable.",
    "variante": "Comparar probabilidades"
  },
  "powerlaws/averages": {
    "pregunta": "Cuatro obras cuestan 10, 10, 10 y 10 fichas. Se añade una quinta de 1.010. ¿Qué ocurre con la media y la mediana?",
    "solucion": "El total pasa a 1.050 y la media a 210. La mediana de la lista ordenada sigue siendo 10. Una sola observación extrema separa las dos medidas.",
    "variante": "Observación extrema"
  },
  "powerlaws/richer": {
    "pregunta": "Una red de juego da una nueva ficha a uno de dos nodos con probabilidad proporcional a su número actual. Tienen 2 y 6 fichas. ¿Qué ganancia media recibe cada uno en el siguiente turno?",
    "solucion": "El primero gana una ficha con probabilidad 2/8, media 0,25. El segundo con probabilidad 6/8, media 0,75. La regla favorece en términos absolutos al que ya tiene más.",
    "variante": "Asignación proporcional"
  },
  "powerlaws/omori": {
    "pregunta": "Un modelo de réplicas usa tasa r(t)=12/(t+1) por día. ¿Es la tasa del día 2 exactamente el doble de la del día 4?",
    "solucion": "r(2)=4 y r(4)=12/5=2,4. La razón es 5/3 y no dos. El desplazamiento de una unidad en el denominador importa.",
    "variante": "Tiempo desplazado"
  },
  "vectors/arrows": {
    "pregunta": "Una flecha va de (−2,1) a (1,5) y otra de (4,−1) a (7,3). ¿Representan el mismo vector libre?",
    "solucion": "Ambas avanzan tres unidades en x y cuatro en y. Sí, aunque comiencen en distintos puntos.",
    "variante": "Igualdad por desplazamiento"
  },
  "vectors/adding": {
    "pregunta": "Una ruta avanza con desplazamientos (2,−1) y (−4,5). ¿Qué desplazamiento debe seguir para regresar al inicio?",
    "solucion": "La suma de los dos primeros es (−2,4). Hay que añadir (2,−4) para obtener el vector cero.",
    "variante": "Recorrido cerrado"
  },
  "vectors/dot-product": {
    "pregunta": "Los vectores no nulos u=(2,−1) y v=(−1,3) parten del mismo punto. ¿El ángulo menor entre ellos es agudo, recto u obtuso?",
    "solucion": "Su producto escalar es −2−3=−5. El coseno del ángulo es negativo porque las longitudes son positivas. El ángulo es obtuso.",
    "variante": "Ángulo sin dibujo"
  },
  "vectors/matrices": {
    "pregunta": "Una transformación lineal envía (1,0) a (2,1) y (0,1) a (−1,3). ¿A dónde envía (2,−1)?",
    "solucion": "El vector es dos veces el primer vector base menos el segundo. La imagen es 2(2,1)−(−1,3)=(5,−1).",
    "variante": "Reconstruir una matriz"
  },
  "vectors/cross": {
    "pregunta": "Una barra va del origen al punto (0,2,0) m. Allí se aplica una fuerza (3,0,0) N. ¿Qué momento produce respecto al origen?",
    "solucion": "El producto posición por fuerza da (0,0,−6) N·m. La tendencia de giro apunta hacia el eje z negativo según la regla de la mano derecha.",
    "variante": "Dirección y momento"
  },
  "vectors/lines": {
    "pregunta": "Una recta tiene puntos (t,0,0) y otra (0,s,2) para parámetros reales. En una vista desde arriba se cruzan. ¿Se cortan realmente y qué distancia mínima las separa?",
    "solucion": "La primera siempre tiene z=0 y la segunda z=2. La menor separación es 2 cuando t=s=0, con iguales coordenadas horizontales. No se cortan en tres dimensiones.",
    "variante": "Cruce aparente"
  },
  "vectors/combinations": {
    "pregunta": "Solo puedes sumar múltiplos reales de (2,4) y (−1,−2). ¿Puedes obtener (3,5)?",
    "solucion": "Ambos vectores tienen segunda coordenada igual al doble de la primera, propiedad que conserva cualquier combinación. (3,5) no la cumple.",
    "variante": "Dependencia"
  },
  "graphics/pixels": {
    "pregunta": "Una imagen de 4 columnas y 3 filas se numera desde (0,0). ¿Es válido el píxel (4,2) y cuántos píxeles tiene la imagen?",
    "solucion": "Las columnas van de 0 a 3 y las filas de 0 a 2. (4,2) queda fuera. Hay 4×3=12 píxeles.",
    "variante": "Píxeles y coordenadas"
  },
  "graphics/colour": {
    "pregunta": "En un modelo RGB lineal, un píxel alterna por igual entre (1,0,0) y (0,0,1). ¿Qué color promedio por canales se obtiene?",
    "solucion": "Cada canal se promedia por separado. Resulta (0,5; 0; 0,5), una mezcla de rojo y azul sin verde. Los decimales expresan intensidades normalizadas.",
    "variante": "Mezcla de canales"
  },
  "graphics/lerp": {
    "pregunta": "Un punto se mueve linealmente desde x=−2 hasta x=10 a medida que t va de cero a uno. ¿Qué t corresponde a x=7?",
    "solucion": "Ha recorrido 9 de un total de 12 unidades. t=9/12=0,75.",
    "variante": "Parámetro inverso"
  },
  "graphics/bezier": {
    "pregunta": "Una curva de Bézier cuadrática tiene controles (0,0), (0,4) y (4,4). ¿En qué punto está a mitad del parámetro?",
    "solucion": "Los puntos medios de los pares consecutivos son (0,2) y (2,4). El punto medio de estos últimos es (1,3), el punto buscado.",
    "variante": "Punto de una curva"
  },
  "graphics/splines": {
    "pregunta": "Dos curvas se juntan en P. La primera llega con vector tangente (2,0) y la segunda sale con (1,0). ¿Hay esquina? ¿Son iguales las derivadas con estos parámetros?",
    "solucion": "Las tangentes señalan en la misma dirección, así que hay continuidad de dirección sin esquina. Sus módulos son distintos, por lo que las derivadas parametrizadas no coinciden.",
    "variante": "Continuidad de dirección"
  },
  "graphics/transforms": {
    "pregunta": "Partes de (1,0). Comparas girar 90° antihorarios alrededor del origen y desplazar dos unidades a la derecha con hacer esas operaciones en orden inverso. ¿Dónde termina cada recorrido?",
    "solucion": "Girar primero da (0,1) y desplazar después da (2,1). Desplazar primero da (3,0) y girar después da (0,3). El orden importa.",
    "variante": "Orden de operaciones"
  },
  "graphics/projection": {
    "pregunta": "Una cámara ideal en el origen proyecta al plano z=1 mediante (x/z,y/z). ¿Puedes distinguir las posiciones (2,4,2) y (3,6,3) por sus coordenadas de imagen?",
    "solucion": "Ambas se proyectan a (1,2). Están en el mismo rayo visual y la posición bidimensional sola no determina la profundidad.",
    "variante": "Profundidad desconocida"
  },
  "graphics/shading": {
    "pregunta": "Un modelo asigna brillo máximo entre cero y el producto escalar de la normal unitaria y la dirección unitaria hacia la luz, es decir, toma el mayor de ambos valores. ¿Qué brillo reciben normales frontal, lateral y opuesta?",
    "solucion": "Frontal da producto 1; lateral, 0; opuesta, −1. Al truncar los negativos a cero quedan 1, 0 y 0 respectivamente.",
    "variante": "Cara iluminada"
  },
  "series/arithmetic": {
    "pregunta": "En una sucesión aritmética el segundo término es 7 y el quinto 19. ¿Cuál es el primer término y cuál la diferencia?",
    "solucion": "Entre segundo y quinto hay tres saltos que suman doce. La diferencia es cuatro. El primer término es 7−4=3.",
    "variante": "Reconstrucción"
  },
  "series/geometric": {
    "pregunta": "Una sucesión geométrica real empieza en 4 y su tercer término es 36. ¿Determinan esos datos de manera única el segundo término?",
    "solucion": "La razón satisface 4r²=36, de modo que r puede ser 3 o −3. El segundo término puede ser 12 o −12.",
    "variante": "Signos alternos"
  },
  "series/zeno": {
    "pregunta": "Una tira mide un metro. Con cada corte conservas la mitad del trozo que seguías teniendo. ¿Después de cuántos cortes será por primera vez menor que 1/10 m?",
    "solucion": "Con tres queda 1/8 m, todavía mayor. Con cuatro queda 1/16 m, menor que 1/10. Hacen falta cuatro cortes.",
    "variante": "Resto tras varios pasos"
  },
  "series/harmonic": {
    "pregunta": "En la suma 1/5+1/6+1/7+1/8, ¿por qué se puede garantizar al menos 1/2 sin sumar las cuatro fracciones exactamente?",
    "solucion": "Cada sumando es al menos 1/8 y hay cuatro. Su suma es al menos 4/8=1/2. En realidad es mayor porque tres sumandos superan 1/8.",
    "variante": "Bloque inferior"
  },
  "series/fibonacci": {
    "pregunta": "Una sucesión empieza por 2,3 y cada término posterior suma los dos anteriores. ¿Qué términos siguen y demuestra ese pequeño registro que la razón entre consecutivos ya es constante?",
    "solucion": "Siguen 5,8,13. Las razones 5/3, 8/5 y 13/8 no son iguales. Que se aproximen a un valor no las hace constantes.",
    "variante": "Crecimiento recurrente"
  },
  "series/number-e": {
    "pregunta": "Una simulación reparte un crecimiento anual del 100 % en cuatro incrementos iguales aplicados al saldo actualizado. Partiendo de 16 fichas, ¿llega exactamente a 32?",
    "solucion": "Cada incremento multiplica por 1,25. El saldo es 16×1,25⁴≈39,06. Supera 32 porque los incrementos posteriores afectan también a lo ya acumulado.",
    "variante": "Capitalización de fichas"
  },
  "series/loans": {
    "pregunta": "Una deuda ficticia empieza en 100 fichas. Se añade un 10 % y después se pagan 20 al final de cada periodo. ¿Qué saldo queda tras dos periodos?",
    "solucion": "Tras el primero queda 100×1,1−20=90. Tras el segundo, 90×1,1−20=79 fichas. El interés del segundo periodo se calcula sobre el saldo pendiente.",
    "variante": "Orden temporal"
  },
  "series/pi": {
    "pregunta": "Se aproxima π/4 con la serie alternada 1−1/3+1/5−1/7+… ¿Es 1−1/3 una cota por arriba o por abajo, y qué tamaño máximo tiene su error para π/4?",
    "solucion": "El siguiente término es positivo y las magnitudes decrecen a cero. La suma de los dos primeros queda por debajo de π/4 y su error no supera 1/5.",
    "variante": "Cota de aproximación"
  },
  "recursion/hanoi": {
    "pregunta": "En el traslado mínimo de cuatro discos con tres postes, ya has movido la torre superior de tres y acabas de mover el disco mayor al destino. ¿Cuántos movimientos mínimos faltan?",
    "solucion": "Falta colocar los tres discos sobre el mayor. Una torre de tres necesita 2³−1=7 movimientos. El disco mayor ya no necesita moverse.",
    "variante": "Movimientos restantes"
  },
  "recursion/recurrences": {
    "pregunta": "Una máquina usa T(1)=2 pasos y al pasar de n a 2n usa T(2n)=2T(n)+1. ¿Cuánto da para n=8?",
    "solucion": "Se calcula desde el caso inicial. T(2)=5, T(4)=11 y T(8)=23. El paso adicional se paga en cada nivel.",
    "variante": "Desplegar una recurrencia"
  },
  "recursion/binet": {
    "pregunta": "La fórmula exacta de Fibonacci es Fₙ=(φⁿ−ψⁿ)/√5, con φ=(1+√5)/2 y ψ=(1−√5)/2. Al omitir ψⁿ, ¿queda una identidad exacta para n=0?",
    "solucion": "No. Ambas potencias de exponente cero valen 1 y se cancelan, de modo que F₀=0. Si omites la segunda obtienes 1/√5.",
    "variante": "Necesidad de dos términos"
  },
  "recursion/collatz": {
    "pregunta": "Aplicando a un entero par la mitad y a uno impar 3n+1, se observa 5→16→8→4→2→1. ¿Qué demuestra esto sobre iniciar en 5 y sobre iniciar en cualquier entero positivo?",
    "solucion": "Para 5 demuestra directamente llegada a 1. También cubre cualquier inicio que alcance 5. Una cadena finita no prueba que todos los enteros positivos lleguen allí.",
    "variante": "Prueba finita frente a universal"
  },
  "recursion/steady": {
    "pregunta": "Un proceso actualiza x mediante (x+6)/2. Empieza en 2. ¿Alcanza exactamente el valor fijo tras el primer paso y qué ocurre con la distancia a ese valor en cada paso?",
    "solucion": "El valor fijo satisface x=(x+6)/2 y es 6. El primer valor nuevo es 4. La distancia a seis se reduce a la mitad cada vez y se acerca sin alcanzarlo en pasos finitos desde 2.",
    "variante": "Punto fijo y aproximación"
  },
  "recursion/counting": {
    "pregunta": "¿Cuántas cadenas de cuatro ceros y unos no contienen dos unos consecutivos?",
    "solucion": "Para longitud n se puede acabar en 0 tras cualquier cadena válida de n−1, o en 01 tras una válida de n−2. Con 1 cadena vacía y 2 de longitud uno, salen 3, 5 y 8 para longitudes 2, 3 y 4.",
    "variante": "Sin pares adyacentes"
  },
  "recursion/dragon": {
    "pregunta": "Un trazado empieza con un segmento. En cada iteración sustituye cada segmento por dos más cortos formando un ángulo recto. ¿Cuántos segmentos habrá tras cinco sustituciones completas?",
    "solucion": "El recuento se duplica en cada iteración, al margen de la orientación. Partiendo de uno se llega a 2⁵=32.",
    "variante": "Número de segmentos"
  },
  "graphs/konigsberg": {
    "pregunta": "Un grafo conexo tiene vértices A,B,C,D de grados 3,2,2,1 respectivamente. ¿Por qué un recorrido que use cada arista exactamente una vez debe empezar y acabar en ciertos vértices?",
    "solucion": "Cada vértice intermedio empareja entradas con salidas. Solo A y D tienen grado impar, por lo que deben ser los dos extremos. La conexidad permite tal recorrido.",
    "variante": "Camino abierto"
  },
  "graphs/handshake": {
    "pregunta": "En una reunión de cinco personas se registra que los números de saludos dados y recibidos por persona en apretones mutuos fueron 1,1,2,2 y 3. ¿Puede ser exacta la lista?",
    "solucion": "La suma es nueve. Cada apretón se cuenta dos veces, así que la suma de los grados debe ser par. La lista es imposible.",
    "variante": "Lista imposible"
  },
  "graphs/shortest": {
    "pregunta": "Un mapa contiene una ruta directa de A a D de longitud 10 y otra A-B-C-D cuyos tramos miden 2, 2 y 3. Son las únicas rutas. ¿Cuál es más corta y cuál usa menos aristas?",
    "solucion": "El recorrido por B y C mide 7 y es más corto en longitud. El directo usa una sola arista frente a tres. Menos aristas no garantiza menor distancia ponderada.",
    "variante": "Pesos frente a aristas"
  },
  "graphs/coloring": {
    "pregunta": "Cinco sillas se disponen en círculo y cada silla debe tener un color distinto del de sus dos vecinas. ¿Bastan dos colores? ¿Bastan tres?",
    "solucion": "Con dos, al alternar las cinco, la última y la primera coinciden. Tres bastan, por ejemplo rojo-azul-rojo-azul-verde.",
    "variante": "Ciclo impar"
  },
  "graphs/trees": {
    "pregunta": "Una red conexa sin ciclos tiene siete vértices. Se añade una arista entre dos vértices antes no adyacentes. ¿Cuántos ciclos simples se crean?",
    "solucion": "Antes había un único camino entre esos vértices. La nueva arista lo cierra formando un ciclo. Cualquier ciclo nuevo debería usarla, de modo que se crea exactamente uno.",
    "variante": "Arista adicional"
  },
  "graphs/hamilton": {
    "pregunta": "Un grafo estrella tiene centro y cuatro hojas, cada una unida solo al centro. ¿Existe un recorrido que visite cada vértice una sola vez, sin exigir volver al inicio?",
    "solucion": "No. Una hoja solo puede ser extremo de tal camino porque tiene un único vecino. Habría cuatro extremos necesarios y un camino solo tiene dos.",
    "variante": "Distinguir dos requisitos"
  },
  "graphs/planar": {
    "pregunta": "Un dibujo plano y conexo sin cruces tiene ocho vértices y doce aristas. ¿Cuántas regiones acotadas quedan?",
    "solucion": "Euler da V−E+F=2 incluyendo la exterior, así que F=6. Al retirar la exterior quedan cinco regiones acotadas.",
    "variante": "Cara exterior"
  },
  "graphs/smallworld": {
    "pregunta": "Una red en anillo conecta diez puntos numerados de 0 a 9 con sus vecinos consecutivos, incluido 9 con 0. Se añade el enlace 0–5. ¿Cómo cambia la distancia entre 1 y 6?",
    "solucion": "Antes eran cinco pasos en cualquier sentido mínimo. Ahora se puede ir 1–0–5–6 en tres. Dos pasos no bastan porque 1 y 6 no tienen vecino común.",
    "variante": "Atajo local frente a global"
  },
  "contfrac/squares": {
    "pregunta": "Un rectángulo de 26 por 10 se cubre cortando siempre el mayor cuadrado posible del rectángulo restante, hasta agotarlo. ¿Qué lado tienen los cuadrados más pequeños?",
    "solucion": "26 deja resto 6 al dividir entre 10; 10 deja 4 al dividir entre 6; 6 deja 2 al dividir entre 4; 4 es múltiplo de 2. Los cuadrados finales tienen lado 2.",
    "variante": "Última baldosa"
  },
  "contfrac/best": {
    "pregunta": "Para aproximar 1,414 se proponen 7/5 y 17/12. ¿Cuál está más cerca de ese valor decimal concreto?",
    "solucion": "7/5=1,4, a distancia 0,014. 17/12≈1,41667, a distancia aproximada 0,00267. La segunda es mejor para ese objetivo.",
    "variante": "Comparación de errores"
  },
  "contfrac/calendars": {
    "pregunta": "Un planeta imaginario tarda exactamente 100,3 días en completar un año. Su calendario alterna en cada ciclo de cuatro años tres años de 100 días y uno de 101. ¿Qué desfase acumula tras 20 años?",
    "solucion": "Cada ciclo contiene 401 días frente a los 401,2 reales. Faltan 0,2 por ciclo. En cinco ciclos el calendario suma un día menos que las vueltas reales.",
    "variante": "Deriva acumulada"
  },
  "contfrac/golden": {
    "pregunta": "Una fracción continua infinita de unos tiene un valor positivo x que satisface x=1+1/x. ¿Cuál de las dos raíces puede representar ese valor?",
    "solucion": "La ecuación da x²−x−1=0. La raíz (1−√5)/2 es negativa. Solo (1+√5)/2 puede ser el valor positivo.",
    "variante": "Ecuación de autosemejanza"
  },
  "contfrac/roots": {
    "pregunta": "Alguien propone (x,y)=(17,12) para x²−2y²=1. ¿Funciona y qué dice eso sobre la posición de 17/12 respecto a √2?",
    "solucion": "289−288=1, así que funciona. Como 17² supera a 2×12², el número positivo 17/12 es mayor que √2.",
    "variante": "Verificar una solución"
  },
  "contfrac/farey": {
    "pregunta": "Entre 2/5 y 3/7 se propone 5/12. ¿Está realmente entre ellas y cómo se ve sin redondear?",
    "solucion": "Compara productos cruzados positivos: 2×12=24<25=5×5 y 5×7=35<36=3×12. Por tanto 2/5<5/12<3/7.",
    "variante": "Fracción intermedia"
  },
  "contfrac/machines": {
    "pregunta": "Dos mecanismos completan una vuelta cada 7 y 11 pulsos enteros de un reloj. Si arrancan alineados, ¿tras cuántos pulsos habrán completado ambos un número entero de vueltas por primera vez?",
    "solucion": "Buscamos el primer múltiplo común de 7 y 11. Como son coprimos, es 77 pulsos, con once vueltas del primero y siete del segundo.",
    "variante": "Vuelta conjunta"
  },
  "solids/platonic": {
    "pregunta": "Un poliedro convexo tiene doce caras pentagonales y en cada vértice se juntan tres caras. ¿Cuántas aristas y vértices tiene?",
    "solucion": "Las caras cuentan 12×5=60 incidencias con aristas, dos por arista. Hay 30 aristas. Las 60 esquinas de cara se agrupan de tres en tres, así que hay 20 vértices.",
    "variante": "Datos de caras y vértices"
  },
  "solids/euler-formula": {
    "pregunta": "Un poliedro convexo tiene 14 vértices y 24 aristas. Una maqueta cuenta 11 caras. ¿Es compatible ese recuento?",
    "solucion": "Euler exige 14−24+F=2. Por tanto F=12. Falta contar una cara si los primeros datos son correctos.",
    "variante": "Reconstruir caras"
  },
  "solids/volume": {
    "pregunta": "Un cono y un cilindro tienen la misma base circular. El cono tiene el triple de altura del cilindro. ¿Cuál contiene mayor volumen?",
    "solucion": "El cilindro contiene área de base por su altura. El cono contiene un tercio del área de base por su altura triple. Sus volúmenes coinciden.",
    "variante": "Misma base y altura"
  },
  "solids/slices": {
    "pregunta": "Una esfera tiene radio 5 cm. Un plano a 3 cm del centro la corta. ¿Qué radio tiene el círculo de intersección?",
    "solucion": "El radio de la sección, la distancia 3 al plano y el radio 5 de la esfera forman un triángulo rectángulo. El radio de la sección es √(25−9)=4 cm.",
    "variante": "Corte desplazado"
  },
  "solids/nets": {
    "pregunta": "Dos caras cuadradas contiguas de lado 4 cm se despliegan formando un rectángulo de 8 por 4. Una hormiga va por esas dos caras entre dos esquinas que son opuestas en ese rectángulo. ¿Qué distancia mínima recorre?",
    "solucion": "Desplegar conserva las longitudes sobre las caras. En el rectángulo la diagonal mide √(8²+4²)=4√5 cm y cruza el borde común, por lo que corresponde a un recorrido permitido.",
    "variante": "Recorrido sobre dos caras"
  },
  "solids/packing": {
    "pregunta": "Una esfera de radio r queda inscrita en un cubo. ¿Qué fracción del volumen del cubo queda vacía?",
    "solucion": "El cubo tiene lado 2r y volumen 8r³. La esfera ocupa 4πr³/3, la fracción π/6 del cubo. Queda vacía la fracción 1−π/6.",
    "variante": "Fracción ocupada"
  },
  "solids/fourth-dimension": {
    "pregunta": "Un hipercubo de cuatro dimensiones tiene todas las coordenadas de sus vértices iguales a 0 o 1. ¿Cuántos vértices hay y cuántos son vecinos de (0,0,0,0) por una arista?",
    "solucion": "Cuatro elecciones binarias independientes dan 16 vértices. Para ser vecino por arista debe cambiar una sola coordenada. Hay cuatro vecinos.",
    "variante": "Cambio de dimensión"
  },
  "tilings/regular": {
    "pregunta": "Un mosaico regular pretende reunir varios octógonos regulares, y solo octógonos, alrededor de cada vértice. ¿Pueden cerrar exactamente una vuelta sin hueco?",
    "solucion": "Cada ángulo interior mide 135°. Dos suman 270° y tres 405°. Ninguna cantidad entera de octógonos llena exactamente 360° en ese vértice.",
    "variante": "Ángulo que falta"
  },
  "tilings/semiregular": {
    "pregunta": "En un vértice se propone la sucesión triángulo equilátero, cuadrado, hexágono regular y cuadrado, todos con igual lado. ¿La suma de los ángulos permite cerrar ese vértice?",
    "solucion": "Los ángulos son 60°, 90°, 120° y 90°. Suman 360°. La prueba muestra que encajan localmente en ángulo; comprobar una pavimentación completa exige además compatibilidad alrededor.",
    "variante": "Condición local"
  },
  "tilings/symmetry": {
    "pregunta": "En una fila infinita de flechas horizontales idénticas que apuntan todas a la derecha, el espaciado es d. ¿Qué hacen al patrón una traslación de d y un reflejo en un eje vertical que pasa por una flecha?",
    "solucion": "La traslación lleva cada flecha a la posición de otra con idéntica orientación. El reflejo invierte su sentido. Solo la traslación de las dos operaciones conserva ese patrón.",
    "variante": "Traslación o reflexión"
  },
  "tilings/aperiodic": {
    "pregunta": "En un mosaico aparece varias veces una misma agrupación de cinco piezas. ¿Implica eso que hay un desplazamiento no nulo que deja fijo todo el mosaico infinito?",
    "solucion": "No. Repetir fragmentos localmente no exige que una única traslación haga coincidir todas las piezas del plano. La periodicidad es una propiedad global.",
    "variante": "Repetición local"
  },
  "tilings/anyquad": {
    "pregunta": "Un cuadrilátero convexo tiene ángulos 70°, 85°, 95° y 110°. En un mosaico por copias se hacen concurrir uno de cada tipo en un punto. ¿Queda un hueco angular?",
    "solucion": "Suman 70+85+95+110=360°. El ajuste angular es exacto. Los giros de media vuelta alrededor de puntos medios de lados permiten emparejar bordes correspondientes.",
    "variante": "Ángulos de las copias"
  },
  "tilings/escher": {
    "pregunta": "Una tesela nace de un cuadrado. Se quita un saliente curvo de su borde izquierdo. Para obtener un patrón por traslaciones horizontales del lado original, ¿qué borde debe recibir esa pieza y con qué orientación?",
    "solucion": "Traslada la pieza al borde derecho sin girarla. El contorno de una copia coincidirá con el hueco de la siguiente al desplazarlas un ancho del cuadrado.",
    "variante": "Conservar el encaje"
  },
  "tilings/dominoes": {
    "pregunta": "A un tablero ajedrezado de 4 por 4 se le quitan las casillas (1,1) y (3,3), numerando filas y columnas desde 1. ¿Pueden cubrirlo siete dominós de dos casillas adyacentes?",
    "solucion": "Las dos casillas retiradas tienen el mismo color. Quedan seis casillas de ese color y ocho del otro. Cada dominó cubre una de cada color, por lo que es imposible.",
    "variante": "Coloración del tablero"
  },
  "fractals/self-similar": {
    "pregunta": "Una figura se reemplaza en cada paso por tres copias sin solapamiento, cada una de la mitad de sus longitudes. ¿Qué fracción de su área inicial queda tras dos pasos?",
    "solucion": "Una copia tiene un cuarto del área. Cada paso conserva tres cuartos. Tras dos queda (3/4)²=9/16.",
    "variante": "Área que permanece"
  },
  "fractals/dimension": {
    "pregunta": "Un conjunto autosimilar ideal consta de ocho copias separadas a escala lineal 1/4. ¿Qué dimensión de semejanza resulta?",
    "solucion": "La dimensión D satisface 8(1/4)ᴰ=1, es decir, 4ᴰ=8. Como 4=2² y 8=2³, D=3/2.",
    "variante": "Escala propia"
  },
  "fractals/logistic": {
    "pregunta": "Un mapa actualiza x a 3x(1−x) en [0,1]. ¿Qué valor inicial positivo queda sin cambiar después de un paso?",
    "solucion": "Pedimos x=3x(1−x). Como x es positivo se puede dividir por x y queda 1=3−3x. El valor es 2/3.",
    "variante": "Punto fijo no nulo"
  },
  "fractals/butterfly": {
    "pregunta": "Dos simulaciones empiezan separadas por 0,001 y, durante los primeros pasos, esa diferencia se duplica aproximadamente en cada paso. ¿Tras cuántos pasos supera 0,03 si se mantiene esa pauta?",
    "solucion": "Las diferencias previstas tras cuatro y cinco pasos son 0,016 y 0,032. Por primera vez supera 0,03 en el quinto. No se debe prolongar indefinidamente una pauta local sin comprobarla.",
    "variante": "Horizonte de una estimación"
  },
  "fractals/mandelbrot": {
    "pregunta": "En la iteración compleja z siguiente=z²+c desde z=0 se elige c=−1. ¿La órbita escapa o permanece acotada?",
    "solucion": "La primera actualización da −1, la segunda da (−1)²−1=0 y después se repiten ambos valores. Esta órbita permanece acotada.",
    "variante": "Órbita acotada"
  },
  "fractals/doubling": {
    "pregunta": "Una simulación estabilizada registra repetidamente 0,2; 0,8; 0,4; 0,9; 0,2; 0,8; 0,4; 0,9. Si la pauta es exacta e indefinida, ¿cuál es su periodo mínimo?",
    "solucion": "El bloque de cuatro se repite. No es periodo uno ni dos, pues 0,2 y 0,4 son distintos, ni tres, porque 0,2 y 0,9 difieren. El periodo mínimo es cuatro.",
    "variante": "Identificar un ciclo"
  },
  "fractals/chaosgame": {
    "pregunta": "En un juego se reemplaza el punto actual por el punto medio entre él y el vértice elegido. Desde (2,4) se llega a (4,3). ¿Qué vértice se eligió?",
    "solucion": "El cambio fue (+2,−1), la mitad del desplazamiento hasta el vértice. Al sumar el desplazamiento completo (+4,−2) a (2,4) se obtiene (6,2).",
    "variante": "Reconstruir un paso"
  },
  "fractals/julia": {
    "pregunta": "En la familia z siguiente=z²+c se fija c=0. ¿Qué ocurre con puntos iniciales de módulos 1/2, 1 y 2, y qué frontera los separa?",
    "solucion": "Cada paso eleva el módulo al cuadrado. Desde 1/2 tiende a cero; desde 1 permanece en 1; desde 2 crece sin límite. La circunferencia de radio uno es la frontera del conjunto lleno y es el conjunto de Julia.",
    "variante": "Plano de puntos iniciales"
  },
  "limits/approaching": {
    "pregunta": "Una función vale x+1 para x distinto de 2 y vale 100 en x=2. ¿Qué predice su límite al acercarse a 2 y qué devuelve exactamente en 2?",
    "solucion": "Para puntos cercanos distintos de 2 los valores se acercan a 3. El límite es 3 y el valor en el punto es 100. Son preguntas diferentes.",
    "variante": "Límite y valor"
  },
  "limits/famous-limits": {
    "pregunta": "Con los ángulos en radianes, ¿cuál es el límite de sen(5x)/(2x) cuando x tiende a cero?",
    "solucion": "Se puede escribir (5/2)×sen(5x)/(5x). El cociente final tiende a uno, así que el límite es 5/2.",
    "variante": "Cambio de escala"
  },
  "limits/continuity": {
    "pregunta": "Una función vale 3x−2 para x<1 y k+x para x≥1. ¿Qué k permite pasar por x=1 sin salto?",
    "solucion": "Por la izquierda se alcanza 1. A la derecha y en el propio punto el valor es k+1. Se requiere k+1=1, por tanto k=0.",
    "variante": "Unión de tramos"
  },
  "limits/epsilon-delta": {
    "pregunta": "Quieres que el valor de f(x)=4x+1 esté a menos de 0,2 de 9. ¿Qué distancia estricta de x a 2 basta, y por qué?",
    "solucion": "La diferencia de salida es el valor absoluto de 4x−8, cuatro veces la distancia de x a 2. Pedir que esta última sea menor que 0,05 garantiza el objetivo.",
    "variante": "Elegir un entorno"
  },
  "limits/sequences": {
    "pregunta": "Para aₙ=2+3/n con n entero positivo, ¿desde qué índice están todos los términos a distancia estrictamente menor que 0,1 de 2?",
    "solucion": "La distancia es 3/n. Para que sea menor que 0,1 hace falta n>30. El primer índice es 31 y para los siguientes la distancia disminuye.",
    "variante": "Primer índice que cumple"
  },
  "limits/archimedes": {
    "pregunta": "Dos polígonos dan cotas 3,10<π<3,18. Un refinamiento garantiza 3,13<π<3,15. ¿Qué error máximo garantiza el nuevo intervalo si se usa su punto medio?",
    "solucion": "El punto medio nuevo es 3,14 y el semiancho es 0,01. El error absoluto es menor que 0,01. El error real puede ser mucho menor que esa cota.",
    "variante": "Mejorar cotas"
  },
  "limits/infinity-limits": {
    "pregunta": "¿A qué valor se acerca (7x²−1)/(2x²+5x) cuando x crece sin límite?",
    "solucion": "Divide ambos miembros del cociente por x² para obtener (7−1/x²)/(2+5/x). Los términos con 1/x o 1/x² tienden a cero y queda 7/2.",
    "variante": "Grados y coeficientes"
  }
};
