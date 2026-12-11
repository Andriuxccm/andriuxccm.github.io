// Casos independientes para las primeras 35 familias de ciencias.
export const cienciaA = {
  "units/si": {
    "pregunta": "Un inventario anota 2 kg de arroz, 4 cd de intensidad luminosa y 7 mol de sustancia. ¿Se pueden sumar los tres números para indicar una medida total?",
    "solucion": "No. kg mide masa, cd intensidad luminosa y mol cantidad de sustancia. Una suma de medidas necesita magnitudes compatibles.",
    "variante": "Símbolos y magnitudes"
  },
  "units/conversions": {
    "pregunta": "Por un grifo pasan 450 mL en 15 segundos. ¿Qué lectura mostraría un contador en litros por minuto si el ritmo continuase?",
    "solucion": "En un minuto caben cuatro intervalos de 15 segundos. Pasarían 1.800 mL, que son 1,8 L. La lectura sería 1,8 L/min.",
    "variante": "Lecturas de un caudal"
  },
  "units/dimensions": {
    "pregunta": "Una máquina multiplica una aceleración en m/s² por una cantidad desconocida y obtiene m²/s². ¿Qué unidades debe tener esa cantidad?",
    "solucion": "Al dividir m²/s² entre m/s² queda m. Se requiere una longitud, aunque las unidades no determinan de qué longitud se trata.",
    "variante": "Reconstrucción de unidades"
  },
  "units/temperature": {
    "pregunta": "Dos cámaras están inicialmente a la misma temperatura. La primera sube 12 °C y la segunda sube 15 K. ¿Cuál acaba más caliente y por cuánto?",
    "solucion": "Un cambio de un kelvin tiene el mismo tamaño que uno de un grado Celsius. La segunda sube tres grados más y queda 3 K por encima.",
    "variante": "Diferencias en escalas"
  },
  "units/square-cube": {
    "pregunta": "Una réplica maciza tiene la misma forma y densidad que el original. Su masa es ocho veces mayor. ¿Qué factor esperarías en la superficie exterior?",
    "solucion": "El volumen y la masa aumentan con el cubo de la escala. Para multiplicar por ocho, las longitudes se duplican. La superficie se multiplica por cuatro.",
    "variante": "Límite de una semejanza"
  },
  "units/sigfigs": {
    "pregunta": "Un tablero mide 2,1 m por 1,234 m. Una calculadora etiqueta el área como 2,5914 m². ¿Qué resultado comunicarías siguiendo la regla de cifras significativas?",
    "solucion": "La longitud 2,1 solo tiene dos cifras significativas. Conserva el valor completo durante el producto y redondea al final a 2,6 m².",
    "variante": "Cifras justificadas"
  },
  "units/uncertainty": {
    "pregunta": "Dos equipos dan como intervalos posibles para la misma longitud de una varilla de 14,6 a 15,0 cm y de 14,9 a 15,3 cm. ¿Obligan estas lecturas a concluir que midieron varillas distintas?",
    "solucion": "No. Todo valor entre 14,9 y 15,0 cm es compatible con los dos intervalos. Eso tampoco prueba por sí solo que las varillas fueran la misma.",
    "variante": "Intervalos compatibles"
  },
  "motion/position": {
    "pregunta": "En una pista, una cámara fija marca tu posición como −8 m. Otro observador utiliza el mismo sentido positivo y coloca su cero 5 m a la izquierda del de la cámara. ¿Qué posición te asigna?",
    "solucion": "Su cero está en −5 m en la escala inicial. Desde allí estás tres metros a su izquierda, así que te asigna −3 m.",
    "variante": "Origen móvil"
  },
  "motion/velocity": {
    "pregunta": "Un robot avanza 14 m al este y vuelve 8 m al oeste en 11 s en total. ¿Qué mostrarían su rapidez media y su velocidad media hacia el este?",
    "solucion": "Recorre 22 m en total y solo se desplaza 6 m al este. La rapidez media es 2 m/s y la velocidad media es 6/11 m/s al este.",
    "variante": "Ida y vuelta desigual"
  },
  "motion/acceleration": {
    "pregunta": "Un ascensor baja a 3 m/s y dos segundos después sigue bajando a 1 m/s. ¿En qué sentido apunta su aceleración media?",
    "solucion": "Toma hacia arriba como positivo. La velocidad cambia de −3 a −1 m/s, un aumento de 2 m/s en 2 s. La aceleración media es de 1 m/s² hacia arriba.",
    "variante": "Signo del cambio"
  },
  "motion/kinematics-equations": {
    "pregunta": "Un carrito pasa de 1 a 7 m/s en 3 s con aceleración constante y sin cambiar de sentido. ¿Cabe todo ese tramo en una mesa de 10 m?",
    "solucion": "La velocidad media bajo aceleración constante es (1+7)/2=4 m/s. En 3 s recorre 12 m. Una mesa de 10 m no basta.",
    "variante": "Datos de dos instantes"
  },
  "motion/free-fall": {
    "pregunta": "Una cámara registra una bolita que baja a 2 m/s. Tras 0,4 s de caída libre, ¿cuánto más abajo aparece? Usa g=10 m/s² y desprecia el aire.",
    "solucion": "La rapidez final es 6 m/s. Como cambia de modo uniforme, la rapidez media es 4 m/s. Baja 1,6 m.",
    "variante": "Movimiento entre dos fotografías"
  },
  "motion/projectiles": {
    "pregunta": "Desde la misma plataforma horizontal se dejan salir dos chorros de una fuente de forma horizontal, uno al doble de rapidez que el otro. Ambos llegan al mismo nivel inferior. Sin aire, ¿cuál llega antes y cuál más lejos?",
    "solucion": "Ambos empiezan sin velocidad vertical y caen la misma altura con la misma aceleración. Llegan a la vez. Durante ese tiempo el más rápido recorre el doble de distancia horizontal.",
    "variante": "Independencia de componentes"
  },
  "motion/stopping": {
    "pregunta": "A cierta rapidez, un carrito recorre 3 m antes de empezar a frenar y luego 4 m hasta pararse. Si duplica su rapidez con el mismo tiempo de respuesta y la misma desaceleración de frenado, ¿qué espacio necesita?",
    "solucion": "El tramo previo se duplica a 6 m. La distancia de frenado, proporcional al cuadrado de la rapidez, pasa a 16 m. Necesita 22 m en total.",
    "variante": "Cambio de condiciones"
  },
  "motion/relative": {
    "pregunta": "Dos cintas transportadoras avanzan al este a 0,8 y 1,3 m/s. Una caja permanece en reposo sobre cada cinta. Desde la caja más rápida, ¿qué hace la otra en cuatro segundos?",
    "solucion": "Su velocidad relativa es 0,8−1,3=−0,5 m/s. En cuatro segundos parece desplazarse 2 m hacia el oeste.",
    "variante": "Lectura desde otro móvil"
  },
  "forces/inertia": {
    "pregunta": "Un disco ya se desliza sobre una mesa de aire horizontal. Dos ventiladores opuestos ejercen empujes iguales. ¿Se detendrá si se mantiene esa situación y el rozamiento es despreciable?",
    "solucion": "Los empujes se cancelan. La aceleración es cero y conserva la velocidad que tenía, incluido su sentido.",
    "variante": "Movimiento con fuerza neta nula"
  },
  "forces/f-ma": {
    "pregunta": "Un carrito de 3 kg acelera horizontalmente a 2 m/s² mientras un motor tira con 9 N hacia delante. ¿Qué fuerza horizontal total ejercen las demás interacciones?",
    "solucion": "Se requieren 6 N netos hacia delante. Para pasar de los 9 N del motor a 6 N netos, las demás interacciones suman 3 N hacia atrás.",
    "variante": "Fuerza desconocida"
  },
  "forces/action-reaction": {
    "pregunta": "Una lámpara cuelga en reposo. El cable tira de la lámpara hacia arriba. ¿Qué fuerza forma con esa tracción el par de acción y reacción?",
    "solucion": "La lámpara tira del cable hacia abajo con igual magnitud. El peso actúa sobre la lámpara y equilibra la tracción en reposo, pero pertenece a la interacción con la Tierra.",
    "variante": "Identificación de cuerpos"
  },
  "forces/weight-normal": {
    "pregunta": "Una caja de 6 kg descansa sobre una báscula dentro de un ascensor que acelera hacia arriba a 1 m/s². Con g=10 m/s², ¿qué fuerza marca la báscula?",
    "solucion": "El peso es 60 N y la fuerza neta necesaria es 6 N hacia arriba. La báscula ejerce y mide una normal de 66 N.",
    "variante": "Báscula en movimiento"
  },
  "forces/friction": {
    "pregunta": "Un libro está en una mesa horizontal. El rozamiento estático puede llegar a 8 N. Empujas con 3 N y el libro queda quieto. ¿Qué rozamiento actúa realmente?",
    "solucion": "Debe compensar el empuje sin aceleración. Actúan 3 N en sentido opuesto. Los 8 N son el máximo disponible.",
    "variante": "Rozamiento antes del deslizamiento"
  },
  "forces/inclines": {
    "pregunta": "Dos rampas sin rozamiento llevan la misma caja al mismo estante, una es el doble de larga. Si sube a velocidad constante, ¿en cuál se necesita menos fuerza paralela y cuánto trabajo se hace?",
    "solucion": "El aumento de energía potencial es igual. La rampa doble de larga necesita la mitad de fuerza paralela para aportar el mismo trabajo.",
    "variante": "Trabajo en dos rampas"
  },
  "forces/springs": {
    "pregunta": "Con cargas de 2 N y 5 N un mismo muelle mide 14 y 20 cm. Está en su régimen lineal. ¿Cuánto mediría sin carga?",
    "solucion": "Los 3 N adicionales alargan 6 cm, de modo que cada newton añade 2 cm. Con 2 N tiene 4 cm de alargamiento. La longitud natural es 10 cm.",
    "variante": "Longitud natural desconocida"
  },
  "forces/pulleys": {
    "pregunta": "Una plataforma cuelga de tres tramos verticales de una misma cuerda ideal. El conjunto en reposo pesa 90 N. ¿Hacia dónde y con qué fuerza tira cada tramo de la plataforma?",
    "solucion": "Los tres tramos sostienen hacia arriba y tienen la misma tensión. Al sumar 90 N, cada uno tira con 30 N.",
    "variante": "Tramos de cuerda"
  },
  "forces/equilibrium": {
    "pregunta": "Dos fuerzas perpendiculares de 3 y 4 N actúan sobre un aro, una al este y otra al norte. ¿Bastaría añadir una fuerza de 7 N al suroeste para equilibrarlo?",
    "solucion": "No. La resultante de las dos primeras mide 5 N. La tercera debe tener componentes 3 N al oeste y 4 N al sur. Una de 7 N no cumple esa condición.",
    "variante": "Posibilidad de equilibrio"
  },
  "machines/levers": {
    "pregunta": "Un peso de 24 N se coloca a 15 cm de un apoyo. En el otro lado se dispone de 9 N. Si ambas fuerzas son verticales y la barra es horizontal, ¿a qué distancia se equilibran?",
    "solucion": "El momento del peso es 24×15=360 N·cm. Se necesitan 360÷9=40 cm al otro lado.",
    "variante": "Brazo desconocido"
  },
  "machines/pulleys": {
    "pregunta": "En un sistema ideal sube una caja de 120 N al tirar con 30 N de una cuerda. ¿Cuánta cuerda hay que recoger para elevar la caja 25 cm?",
    "solucion": "Subirla requiere 120×0,25=30 J. Tirando con 30 N hay que recorrer 1 m.",
    "variante": "Coste en recorrido"
  },
  "machines/ramps": {
    "pregunta": "Un carro sube 0,4 m de altura por una rampa ideal de 2 m. Su peso es 50 N. ¿Qué fuerza paralela mantiene una subida uniforme?",
    "solucion": "El aumento de energía potencial es 50×0,4=20 J. Repartido a lo largo de 2 m equivale a una fuerza de 10 N.",
    "variante": "Ventaja y trabajo"
  },
  "machines/gears": {
    "pregunta": "Tres ruedas dentadas externas engranan en cadena. La primera tiene 12 dientes, la central 18 y la última 36. La primera da seis vueltas en sentido horario. ¿Qué hace la última?",
    "solucion": "Circulan 72 dientes por cada engrane. La última completa 72/36=2 vueltas. Hay dos inversiones de sentido y gira también en sentido horario.",
    "variante": "Rueda intermedia"
  },
  "machines/efficiency": {
    "pregunta": "Una máquina consume 360 J por ciclo y el entorno recibe 90 J de calor. Si no acumula energía y ese calor es la única pérdida, ¿qué rendimiento útil tiene?",
    "solucion": "Quedan 270 J útiles. El cociente 270/360 es 0,75, un 75 %.",
    "variante": "Pérdidas"
  },
  "machines/wheel-axle": {
    "pregunta": "Una manivela ideal de radio 20 cm mueve un tambor de radio 5 cm. Al dar una vuelta, ¿cuántas veces más lejos viaja tu mano que la cuerda y qué implica para la fuerza?",
    "solucion": "Las circunferencias son proporcionales a sus radios. La mano viaja cuatro veces más lejos que la cuerda. En equilibrio ideal puede ejercer una fuerza cuatro veces menor que la tensión.",
    "variante": "Distancia frente a fuerza"
  },
  "machines/compound": {
    "pregunta": "Una pequeña maqueta combina una palanca con ventaja 3 y una polea con ventaja 2, sin pérdidas. ¿Puede elevar 48 N con una fuerza de 8 N y qué ocurre con el recorrido?",
    "solucion": "La primera etapa convierte 8 N en 24 y la segunda en 48. A cambio, el extremo de entrada debe recorrer seis veces la distancia de la carga.",
    "variante": "Composición de etapas"
  },
  "energy/work": {
    "pregunta": "Una bandeja avanza 2 m horizontalmente a altura constante. La mano ejerce sobre ella una fuerza vertical de 12 N. ¿Qué trabajo realiza esa fuerza durante el avance?",
    "solucion": "El desplazamiento no tiene componente vertical. Fuerza y desplazamiento son perpendiculares, por lo que esa fuerza hace cero julios de trabajo.",
    "variante": "Trabajo de una fuerza lateral"
  },
  "energy/kinetic": {
    "pregunta": "Un carrito de 1 kg marcha a 6 m/s. Otro de 4 kg tiene la misma energía cinética. ¿A qué rapidez va?",
    "solucion": "El primero tiene 18 J. En el segundo, 18=(4/2)v², así que v²=9 y la rapidez es 3 m/s.",
    "variante": "Misma energía con distinta masa"
  },
  "energy/potential": {
    "pregunta": "Una caja de 2 kg se eleva de un estante a 1,2 m a otro a 1,8 m. Una persona mide las alturas desde el suelo y otra desde la mesa. Con g=10 m/s², ¿discrepan en el cambio de energía?",
    "solucion": "Las alturas absolutas pueden diferir, pero ambas personas miden una subida de 0,6 m. El aumento es 2×10×0,6=12 J.",
    "variante": "Nivel de referencia"
  },
  "energy/conservation": {
    "pregunta": "Un patinador parte en reposo desde 2,5 m sobre el fondo de una pista sin rozamiento. ¿Puede llegar a un punto de 3 m en el lado contrario sin impulsarse?",
    "solucion": "No. En su punto más alto opuesto agotaría su energía cinética al recuperar 2,5 m. Alcanzar 3 m exigiría energía adicional.",
    "variante": "Altura no alcanzable"
  },
  "energy/friction-heat": {
    "pregunta": "Un trineo pierde 42 J de energía potencial y gana 30 J de cinética. ¿Qué cambio falta en el balance si el único efecto adicional es el roce?",
    "solucion": "Quedan 12 J transferidos a energía térmica del trineo y la superficie. La suma de la ganancia cinética y térmica recupera los 42 J.",
    "variante": "Destino de la energía"
  },
  "energy/power": {
    "pregunta": "Una grúa entrega 9 kJ en 15 s y otra 15 kJ en 30 s. ¿Cuál desarrolla más potencia media?",
    "solucion": "La primera entrega 600 J cada segundo y la segunda 500. Aunque entrega menos energía por operación, la primera tiene mayor potencia media.",
    "variante": "Comparación de máquinas"
  },
  "energy/elastic": {
    "pregunta": "Un muelle ideal de constante 200 N/m pasa de estar comprimido 0,20 m a 0,10 m. ¿Cuánta energía elástica pierde?",
    "solucion": "Su energía baja de ½×200×0,20²=4 J a ½×200×0,10²=1 J. Libera 3 J.",
    "variante": "Energía que se devuelve"
  },
  "energy/body": {
    "pregunta": "Una persona en una bicicleta fija transforma 500 J de energía química en 100 J de trabajo sobre los pedales y calor. Si su energía almacenada no varía de otra forma, ¿cuánto calor se produce?",
    "solucion": "La diferencia de 400 J acaba como calor. El trabajo representa una quinta parte de la energía química usada.",
    "variante": "Balance durante una actividad"
  },
  "materials/stress": {
    "pregunta": "Dos probetas rectas de igual material y longitud soportan la misma tracción. Una tiene sección 2 cm² y la otra 5 cm². ¿Cuál tiene mayor tensión mecánica y en qué proporción?",
    "solucion": "La tensión es fuerza por unidad de área. La de 2 cm² soporta 5/2=2,5 veces la tensión de la otra.",
    "variante": "Misma carga, sección distinta"
  },
  "materials/breaking": {
    "pregunta": "Al retirar una pesa, una tira pasa de 11,0 a 10,2 cm. Antes de cargarla medía 10,0 cm. ¿Qué parte del alargamiento máximo fue permanente?",
    "solucion": "Se alargó 1,0 cm en total. Al descargar recuperó 0,8 cm y quedan 0,2 cm permanentes, el 20 % del alargamiento máximo.",
    "variante": "Deformación residual"
  },
  "materials/beams": {
    "pregunta": "Una regla rectangular se apoya en sus extremos. Con la misma carga central, ¿se curva igual apoyada plana que de canto?",
    "solucion": "De canto, más material está lejos del eje neutro de flexión. Eso aumenta la rigidez frente a esa carga y suele reducir la flecha.",
    "variante": "Distribución del material"
  },
  "materials/buckling": {
    "pregunta": "Dos columnas idénticas se ensayan con igual material, sección y longitud. Una se sujeta rígidamente en ambos extremos y la otra se articula en ambos. ¿Tiene sentido atribuir cualquier diferencia de pandeo al material?",
    "solucion": "No. Los apoyos alteran la longitud efectiva de pandeo. En el modelo ideal, la columna empotrada en ambos extremos soporta más carga antes de pandear, aun con el mismo material.",
    "variante": "Condiciones de los extremos"
  },
  "materials/arches": {
    "pregunta": "En una maqueta de arco de bloques sin adhesivo, los apoyos se separan lateralmente al cargar la parte superior. ¿Qué función mecánica faltaba?",
    "solucion": "El arco transmite empujes laterales a los apoyos. Necesita que estos los resistan o un tirante que limite la separación, además del apoyo vertical.",
    "variante": "Equilibrio de un arco"
  },
  "materials/cracks": {
    "pregunta": "Dos tiras de papel iguales tienen la misma pequeña abertura lateral. En una termina en punta y en otra termina en un borde redondeado. En un ensayo de tracción, ¿dónde se concentra más la tensión?",
    "solucion": "En el extremo agudo. Un radio de curvatura menor concentra la tensión, de modo que la carga nominal media puede ocultar un máximo local importante.",
    "variante": "Comparación de probetas"
  },
  "materials/trusses": {
    "pregunta": "Cuatro varillas se unen con pasadores formando un cuadrado. Sin estirarlas puedes inclinarlo hasta formar un rombo. ¿Qué cambia al fijar una diagonal rígida?",
    "solucion": "La diagonal fija una distancia adicional y divide la figura en dos triángulos. En el modelo plano ya no puede deformarse como antes sin cambiar la longitud de una varilla.",
    "variante": "Estabilidad geométrica"
  },
  "sports/throwing": {
    "pregunta": "En un simulador sin aire salen dos gotas a igual rapidez desde el nivel al que vuelven, una a 30° y otra a 60°. ¿Qué observación permitiría distinguirlas si dan el mismo alcance?",
    "solucion": "La que sale a 60° tiene mayor componente vertical de velocidad. Sube más y permanece más tiempo en el aire, aunque ambas acaben a igual distancia horizontal.",
    "variante": "Supuestos del modelo"
  },
  "sports/spin": {
    "pregunta": "Una pelota con giro lateral se curva a la izquierda durante su vuelo. En el mismo aire y con igual velocidad inicial, inviertes solo el sentido de giro. ¿Qué cambio lateral se espera?",
    "solucion": "La fuerza de Magnus cambia de sentido al invertirse el giro. La desviación debida a este efecto pasa hacia la derecha.",
    "variante": "Sentido del efecto"
  },
  "sports/bounce": {
    "pregunta": "Una pelota soltada desde 1,6 m rebota hasta 0,9 m. Despreciando el aire, ¿qué fracción de la energía mecánica inicial conserva justo después del choque?",
    "solucion": "En cada altura máxima la energía es mgh. El cociente 0,9/1,6=0,5625 indica que conserva aproximadamente el 56 %.",
    "variante": "Pérdida al rebotar"
  },
  "sports/sprint": {
    "pregunta": "Una corredora cubre los primeros 20 m en 4 s y los 40 m siguientes en otros 5 s. ¿Su rapidez media en los 60 m supera 7 m/s?",
    "solucion": "El tiempo completo es 9 s. La rapidez media es 60/9≈6,67 m/s, menor que 7. No basta promediar sin ponderar las dos rapideces.",
    "variante": "Tiempo de un recorrido"
  },
  "sports/highjump": {
    "pregunta": "En una fotografía de salto de altura, parte del cuerpo queda a cada lado del listón. ¿Es suficiente ver que el cuerpo lo supera para concluir que su centro de masa estuvo por encima del listón?",
    "solucion": "No. El centro de masa depende de la distribución conjunta de todas las partes. Una postura arqueada permite que pase por debajo mientras las partes del cuerpo van franqueando el listón.",
    "variante": "Centro de masa"
  },
  "sports/impacts": {
    "pregunta": "Para detener la misma pelota de la misma manera, una colchoneta tarda 12 ms y otra 36 ms. ¿Dónde es menor la fuerza neta media sobre la pelota?",
    "solucion": "El cambio de cantidad de movimiento es igual. La colchoneta que tarda tres veces más ejerce un tercio de la fuerza neta media.",
    "variante": "Tiempo y fuerza media"
  },
  "sports/cycling": {
    "pregunta": "En un modelo de ciclismo la resistencia del aire es proporcional al cuadrado de la rapidez relativa y no hay viento. ¿Cómo cambia la potencia para vencerla al pasar de 6 a 9 m/s?",
    "solucion": "La rapidez crece por un factor 1,5. La fuerza se multiplica por 1,5² y la potencia, fuerza por rapidez, por 1,5³=3,375.",
    "variante": "Cambio relativo"
  },
  "bodyphysics/metabolism": {
    "pregunta": "Dos objetos calientes de igual material y temperatura tienen formas parecidas, pero uno es mucho más pequeño. Expuestos al mismo aire, ¿qué comparación ayuda a prever cuál se enfría antes?",
    "solucion": "Para igual material, la energía térmica disponible por grado depende del volumen y el intercambio con el aire de la superficie. El pequeño tiene mayor superficie por volumen y suele cambiar de temperatura antes.",
    "variante": "Intercambio de calor"
  },
  "bodyphysics/heart": {
    "pregunta": "En un modelo de bomba circulatoria pasan 3,6 L por minuto con 60 impulsos por minuto. ¿Cuánto volumen desplaza en promedio cada impulso?",
    "solucion": "Divide el volumen por el número de impulsos en ese minuto: 3,6/60=0,060 L, es decir, 60 mL por impulso.",
    "variante": "Volumen por latido"
  },
  "bodyphysics/flow": {
    "pregunta": "En una maqueta de vasos, un caudal de 12 mL/s se reparte en tres tubos de igual resistencia que tienen las mismas presiones de entrada y salida. ¿Qué caudal atraviesa cada tubo?",
    "solucion": "El caudal total se conserva. Como las tres ramas son equivalentes, cada una recibe la tercera parte: 4 mL/s.",
    "variante": "Ramificación"
  },
  "bodyphysics/nerves": {
    "pregunta": "En un modelo de nervio, separar dos sensores 0,40 m retrasa la señal 8 ms de uno a otro. ¿Qué rapidez de propagación corresponde?",
    "solucion": "Ocho milisegundos son 0,008 s. La rapidez es 0,40/0,008=50 m/s. Esta medida solo describe la propagación entre sensores.",
    "variante": "Retardo medido"
  },
  "bodyphysics/scaling": {
    "pregunta": "Dos animales geométricamente semejantes tienen la misma densidad. Uno mide el triple de largo. ¿Cómo cambia su superficie exterior por kilogramo?",
    "solucion": "Su superficie se multiplica por nueve y su masa por veintisiete. La superficie por kilogramo del grande es un tercio de la del pequeño.",
    "variante": "Superficie por masa"
  },
  "bodyphysics/levers": {
    "pregunta": "En una maqueta de antebrazo horizontal, un peso de 5 N está a 24 cm del codo y el cable que simula el músculo tira perpendicularmente a 3 cm. Sin peso propio, ¿qué tensión lo mantiene quieto?",
    "solucion": "El peso produce 5×24=120 N·cm. El cable debe producir lo mismo: 120/3=40 N.",
    "variante": "Ventaja del brazo"
  },
  "bodyphysics/walking": {
    "pregunta": "Dos caminantes dan 90 pasos por minuto. El primero avanza 0,6 m en cada paso y el segundo 0,75 m. ¿Cuánto más avanza el segundo en dos minutos?",
    "solucion": "En dos minutos ambos dan 180 pasos. La diferencia es 0,15 m por paso. El segundo gana 27 m.",
    "variante": "Comparar zancadas"
  },
  "bodyphysics/eye": {
    "pregunta": "Una cámara de enfoque fijo forma una imagen nítida de un árbol lejano. El sensor permanece fijo al apuntar a un objeto muy cercano. ¿Cómo imita el ojo una corrección sin mover la retina?",
    "solucion": "Para formar en la misma superficie la imagen de un objeto más cercano se necesita más potencia convergente. El cristalino cambia su curvatura durante la acomodación.",
    "variante": "Enfoque"
  },
  "navigation/latitude": {
    "pregunta": "Desde dos puntos del hemisferio norte se observa la Polar aproximadamente a 35° y 48° sobre el horizonte. ¿Qué lugar está más al norte y en cuánto difieren aproximadamente sus latitudes?",
    "solucion": "La altura de la Polar aproxima la latitud norte. El segundo punto está más al norte y la diferencia es de unos 13°.",
    "variante": "Estimación astronómica"
  },
  "navigation/longitude": {
    "pregunta": "En una maqueta terrestre sin husos horarios, es mediodía solar local cuando en Greenwich son las 10:00 solares. ¿En qué lado de Greenwich está el lugar y a qué longitud aproximada?",
    "solucion": "Allí el mediodía llega dos horas antes. Está al este. El giro de 360° en 24 h equivale a 15° por hora, así que está a unos 30° E.",
    "variante": "Hora local"
  },
  "navigation/reckoning": {
    "pregunta": "Una maqueta de barco indica 4 km hacia el norte respecto del agua. Durante el trayecto la corriente lo desplaza 3 km al este respecto de tierra. ¿A qué distancia recta del comienzo aparece?",
    "solucion": "Los dos desplazamientos son perpendiculares. La distancia al punto inicial es √(4²+3²)=5 km, hacia el nordeste.",
    "variante": "Deriva desconocida"
  },
  "navigation/fixes": {
    "pregunta": "Un punto del mapa está exactamente a 5 km de una estación y a 5 km de otra situada 6 km al este de la primera. ¿Bastan esas distancias para escoger un único punto?",
    "solucion": "Los dos círculos se cortan en dos puntos. Están a 3 km horizontales de cada estación y a 4 km al norte o al sur de la línea que las une. Falta distinguir los lados.",
    "variante": "Ambigüedad geométrica"
  },
  "navigation/inertial": {
    "pregunta": "Un sensor inmóvil informa por error de una aceleración horizontal constante de 0,02 m/s². Un programa que parte del reposo confía en él durante 10 s. ¿Qué desplazamiento falso obtiene?",
    "solucion": "Integra una aceleración inexistente. Obtiene una velocidad final de 0,2 m/s y una velocidad media de 0,1 m/s en esos diez segundos. El desplazamiento aparente es 1 m.",
    "variante": "Error acumulado"
  },
  "navigation/gps": {
    "pregunta": "Todas las señales de posición llegan a un receptor con el mismo error temporal de 2 microsegundos en su reloj. Si las ondas viajan a 300 m por microsegundo, ¿qué magnitud de error común aparece en las distancias aparentes?",
    "solucion": "El error de distancia es la rapidez por el error de tiempo: 300×2=600 m. Por eso el receptor estima también el desfase de su reloj.",
    "variante": "Sesgo del reloj"
  },
  "navigation/twelfths": {
    "pregunta": "Durante seis horas de subida el nivel total previsto cambia 2,4 m. En un ejercicio se asignan a las seis horas las fracciones 1, 2, 3, 3, 2 y 1 duodécimos. ¿Cuánto cambia en conjunto en las horas segunda y tercera?",
    "solucion": "Corresponden a 2+3=5 duodécimos. Cada duodécimo vale 0,2 m, así que el aumento previsto es 1,0 m. Es una aproximación del modelo.",
    "variante": "Uso de una aproximación"
  },
  "waves/shm": {
    "pregunta": "Una masa unida a un muelle horizontal ideal atraviesa el punto medio con rapidez máxima. ¿Dónde estará su energía cinética al llegar a uno de los extremos de la oscilación?",
    "solucion": "En el extremo la masa se detiene un instante y la energía cinética es cero. En el modelo sin pérdidas, la energía está entonces almacenada en el muelle.",
    "variante": "Posición y energía"
  },
  "waves/pendulum": {
    "pregunta": "Dos péndulos pequeños tienen longitudes 25 y 100 cm en el mismo lugar. Oscilan con ángulos pequeños. Cuando el largo hace tres oscilaciones completas, ¿cuántas hace el corto?",
    "solucion": "El periodo crece con la raíz de la longitud. El largo tarda dos veces más por ciclo, así que el corto realiza seis ciclos.",
    "variante": "Periodo y longitud"
  },
  "waves/traveling-waves": {
    "pregunta": "Por delante de una boya pasan cinco crestas consecutivas desde el segundo 0 hasta el 8. Entre crestas adyacentes hay 3 m. ¿Qué rapidez tiene la onda?",
    "solucion": "Entre cinco crestas hay cuatro periodos, cada uno de 2 s. Una cresta avanza una longitud de onda de 3 m por periodo. La rapidez es 1,5 m/s.",
    "variante": "Datos espaciales y temporales"
  },
  "waves/interference": {
    "pregunta": "Dos pulsos de cuerda coinciden en un punto. Uno desplazaría ese punto 4 cm hacia arriba y el otro 6 cm hacia abajo. En el régimen lineal, ¿qué se observa allí en ese instante?",
    "solucion": "Los desplazamientos tienen signos opuestos. La suma es −2 cm, es decir, dos centímetros hacia abajo. Los pulsos pueden seguir viajando después.",
    "variante": "Suma de desplazamientos"
  },
  "waves/standing-waves": {
    "pregunta": "Una cuerda fija en ambos extremos muestra tres vientres entre ellos. La longitud total es 0,90 m. ¿Qué longitud de onda corresponde?",
    "solucion": "Cada vientre ocupa media longitud de onda. Tres medias ondas caben en 0,90 m, así que la onda completa mide 0,60 m.",
    "variante": "Identificación de modo"
  },
  "waves/doppler": {
    "pregunta": "Un observador quieto oye que la frecuencia de una sirena móvil aumenta. ¿Demuestra eso por sí solo que el vehículo se acerca más deprisa que antes?",
    "solucion": "No. La sirena también podría haber elevado su frecuencia emitida. Haría falta conocer esa frecuencia y controlar el movimiento del aire para atribuir todo el cambio al movimiento.",
    "variante": "Datos insuficientes"
  },
  "waves/damping": {
    "pregunta": "Un oscilador débilmente amortiguado tiene amplitudes máximas sucesivas de 8 y 6 mm en el mismo lado del equilibrio. ¿Qué fracción de la energía inicial queda en el segundo máximo?",
    "solucion": "En los máximos la energía elástica es proporcional al cuadrado de la amplitud. Queda (6/8)²=9/16, algo más de la mitad.",
    "variante": "Pérdida de energía"
  },
  "waves/reflection": {
    "pregunta": "Un pulso hacia arriba llega al extremo móvil de una cuerda, unido a un aro ideal que puede deslizar libremente en vertical. ¿Vuelve como cresta o como valle?",
    "solucion": "En un extremo libre el desplazamiento puede mantenerse y el pulso se refleja sin inversión. Vuelve como cresta.",
    "variante": "Condición de borde"
  },
  "waves/coupled": {
    "pregunta": "Dos péndulos iguales están unidos débilmente. Se suelta solo uno desde un pequeño ángulo. Más tarde el primero casi se detiene y el segundo oscila mucho. ¿Se ha perdido casi toda la energía inicial?",
    "solucion": "No necesariamente. El acoplamiento puede transferir la energía al otro péndulo y luego devolverla. Habría que observar ambos para medir pérdidas.",
    "variante": "Transferencia de energía"
  },
  "oceanwaves/orbits": {
    "pregunta": "Una boya pequeña sube y baja mientras varias crestas avanzan hacia la orilla. ¿Es obligatorio que la boya recorra una longitud de onda por cresta?",
    "solucion": "No. Las partículas oscilan alrededor de posiciones próximas y la forma de la onda propaga energía. Puede existir una deriva, pero no equivale por regla general al avance de cada cresta.",
    "variante": "Partícula y cresta"
  },
  "oceanwaves/speed": {
    "pregunta": "En dos canales donde las ondas se comportan como ondas de agua poco profunda, las profundidades son 1 m y 4 m. ¿En cuál viaja más rápido una perturbación larga y por qué factor?",
    "solucion": "En este régimen la rapidez es proporcional a √h. El canal de 4 m da el doble de rapidez que el de 1 m.",
    "variante": "Dos zonas someras"
  },
  "oceanwaves/shoaling": {
    "pregunta": "Una cámara ve pasar crestas cada 7 s en aguas más profundas. En una zona somera estacionaria de la misma trayectoria, las crestas quedan más juntas. ¿Significa esto que el periodo también ha disminuido?",
    "solucion": "La frecuencia impuesta se conserva en un medio estacionario. Disminuyen la rapidez y la longitud de onda; el intervalo temporal sigue siendo de 7 s en el modelo.",
    "variante": "Periodo al acercarse a costa"
  },
  "oceanwaves/refraction": {
    "pregunta": "Un frente recto entra oblicuamente en aguas someras. Un extremo de la cresta llega primero a la zona lenta. ¿Qué le ocurre al frente?",
    "solucion": "Ese extremo se retrasa mientras el resto sigue avanzando más deprisa. El frente gira y la dirección de propagación se desvía hacia la normal a las líneas de igual profundidad.",
    "variante": "Orientación de las crestas"
  },
  "oceanwaves/swell": {
    "pregunta": "Un temporal lejano emite al mismo tiempo dos trenes de olas de agua profunda. Los periodos son 8 s y 14 s. ¿Qué grupo se espera que llegue primero a igual distancia?",
    "solucion": "En agua profunda la velocidad de grupo de estas olas aumenta con el periodo. El grupo de 14 s transporta antes su energía hasta la costa.",
    "variante": "Llegadas separadas"
  },
  "oceanwaves/power": {
    "pregunta": "Dos oleajes regulares en agua profunda tienen el mismo periodo. El segundo tiene un 50 % más de altura. ¿Qué factor se espera en la potencia por metro de cresta?",
    "solucion": "Con el periodo fijo, la potencia es proporcional al cuadrado de la altura. La razón es 1,5²=2,25.",
    "variante": "Comparación de energía"
  },
  "oceanwaves/seiches": {
    "pregunta": "En un tanque rectangular cerrado, el nivel sube en un extremo mientras baja en el otro y luego ocurre lo contrario. La marca del centro casi no cambia. ¿Qué patrón describe esta observación?",
    "solucion": "Es compatible con el modo fundamental de una oscilación estacionaria del agua. Hay extremos de amplitud en las paredes y un nodo de elevación aproximadamente en el centro.",
    "variante": "Oscilación de una cuenca"
  },
  "sound/pressure-waves": {
    "pregunta": "Un micrófono registra oscilaciones de presión sin viento apreciable entre él y el altavoz. ¿Hace falta que el aire junto al altavoz termine viajando hasta el micrófono?",
    "solucion": "No. Pequeñas compresiones y expansiones se transmiten entre regiones vecinas. El aire puede oscilar localmente mientras el sonido atraviesa la distancia.",
    "variante": "Presión y transporte"
  },
  "sound/speed-of-sound": {
    "pregunta": "En una sala vacía llega el eco de una palmada 0,12 s después. Si el sonido viaja a 340 m/s y la pared es el único reflector, ¿a qué distancia está?",
    "solucion": "El recorrido completo es 340×0,12=40,8 m. Como incluye ida y vuelta, la pared está a 20,4 m.",
    "variante": "Eco y distancia"
  },
  "sound/decibels": {
    "pregunta": "Cuatro ventiladores independientes, observados desde un punto fijo, producen 50 dB cada uno por separado. Sus intensidades se suman. ¿Se superan 60 dB cuando funcionan los cuatro?",
    "solucion": "Cuadruplicar la intensidad añade 10 log₁₀4≈6 dB. El nivel es de unos 56 dB y queda por debajo de 60.",
    "variante": "Ruido de varias fuentes"
  },
  "sound/doppler": {
    "pregunta": "Dos observadores quietos están a ambos lados de un tren que mantiene su rapidez y un tono constante. Uno queda delante y el otro detrás. ¿Oyen el mismo tono mientras el tren se dirige hacia el primero?",
    "solucion": "No. Delante las crestas llegan más juntas y la frecuencia percibida es mayor. Detrás llegan más separadas y la frecuencia es menor que la emitida.",
    "variante": "Cambio al pasar"
  },
  "sound/pipes": {
    "pregunta": "Un tubo ideal presenta resonancias a 150, 450 y 750 Hz, sin resonancia a 300 Hz. ¿Qué extremos serían compatibles con esa serie?",
    "solucion": "La serie contiene los múltiplos impares del fundamental. Es compatible con un tubo abierto en un extremo y cerrado en el otro.",
    "variante": "Identificar un tubo"
  },
  "sound/harmony": {
    "pregunta": "Dos instrumentos tocan 240 y 360 Hz. ¿Qué relación hay entre sus frecuencias y cuál es su primer armónico común si ambos contienen todos los armónicos?",
    "solucion": "La razón es 3:2. Tres veces 240 y dos veces 360 dan 720 Hz, el primer múltiplo común positivo.",
    "variante": "Intervalo entre notas"
  },
  "sound/rooms": {
    "pregunta": "Una sala tiene numerosos ecos débiles que persisten después de parar un altavoz. Tras colocar cortinas gruesas, ¿qué cambio esperarías en la cola del sonido?",
    "solucion": "Las cortinas absorben parte de la energía en cada reflexión, sobre todo en ciertas frecuencias. La cola suele atenuarse más deprisa y el tiempo de reverberación disminuye.",
    "variante": "Reverberación"
  },
  "sound/ears": {
    "pregunta": "Un chasquido llega a los dos oídos prácticamente a la vez. ¿Basta ese dato temporal para decidir si vino de delante o de detrás?",
    "solucion": "No. Puntos delante y detrás, en el plano medio de la cabeza, pueden estar a igual distancia de ambos oídos. Hacen falta otras pistas, como el espectro modificado por las orejas o movimientos de cabeza.",
    "variante": "Ambigüedad en la dirección"
  },
  "resonance/natural": {
    "pregunta": "Una barrita vibra libremente 12 veces en 3 s después de soltarla. ¿Qué frecuencia de pequeñas sacudidas periódicas se acerca más a su frecuencia propia, 0,25 Hz o 4 Hz?",
    "solucion": "Completa cuatro ciclos por segundo. La frecuencia propia observada es 4 Hz; 0,25 es el periodo en segundos.",
    "variante": "Periodo propio"
  },
  "resonance/driven": {
    "pregunta": "Dos sistemas con el mismo resorte y masa se excitan con una fuerza periódica de igual amplitud. Uno tiene amortiguamiento mayor. ¿En cuál esperas un pico más bajo y ancho cerca de la resonancia?",
    "solucion": "En el de mayor amortiguamiento. Disipa más energía durante cada ciclo y responde menos intensamente a una frecuencia muy precisa.",
    "variante": "Ancho de una resonancia"
  },
  "resonance/bridges": {
    "pregunta": "Una pasarela de juguete oscila con pequeños empujes repetidos. En un ensayo llegan todos con la misma fase de su balanceo y en otro llegan a destiempo. ¿De qué ensayo esperas mayor crecimiento sostenido?",
    "solucion": "Con fase favorable, los empujes añaden energía de manera repetida. A destiempo pueden añadirla en unos ciclos y retirarla en otros.",
    "variante": "Sincronización en una maqueta"
  },
  "resonance/tuning": {
    "pregunta": "Un receptor ideal está ajustado a 100 MHz y su respuesta muy estrecha disminuye al alejarse de esa frecuencia. Dos emisoras de igual potencia recibida emiten a 100 y 103 MHz. ¿Cuál domina a la salida?",
    "solucion": "La de 100 MHz coincide con la resonancia del receptor. La de 103 MHz puede estar presente en la antena, pero el filtro la atenúa más.",
    "variante": "Competencia de emisoras"
  },
  "resonance/tmd": {
    "pregunta": "En una maqueta de edificio hay una masa adicional que puede moverse respecto de la estructura. Si se inmoviliza esa masa con cinta, ¿seguirá funcionando igual la reducción de oscilaciones para la que fue ajustada?",
    "solucion": "No. El dispositivo debe moverse respecto de la estructura para intercambiar energía y, si tiene amortiguador, disiparla. Al bloquearlo pasa a formar parte de la masa fija.",
    "variante": "Masa acoplada"
  },
  "resonance/atoms": {
    "pregunta": "Un modelo atómico tiene dos niveles separados por una energía E. Llegan fotones con energía E y otros con 0,8E. En un modelo de transición estrecha y de un solo fotón, ¿qué grupo puede excitar esa transición?",
    "solucion": "Los fotones de energía E coinciden con la separación. Los de 0,8E no aportan por sí solos la energía necesaria para ese salto.",
    "variante": "Selección de fotones"
  },
  "resonance/coupled": {
    "pregunta": "Dos modos próximos tienen frecuencias de 5,0 y 5,2 Hz. Si ambos contribuyen al movimiento de un péndulo, ¿cada cuánto reaparecen los máximos de su envolvente?",
    "solucion": "Las fases se separan a razón de 0,2 ciclos por segundo. Vuelven a alinearse después de 1/0,2=5 s.",
    "variante": "Batidos"
  },
  "earthquakes/waves": {
    "pregunta": "Dos estaciones en el mismo medio detectan la misma sacudida. En A la onda S llega 4 s después de P y en B llega 9 s después de P. ¿Cuál está más lejos de la fuente?",
    "solucion": "La onda P es más rápida. A medida que crece el recorrido, aumenta la separación entre llegadas. B está más lejos bajo las hipótesis dadas.",
    "variante": "Comparar estaciones"
  },
  "earthquakes/locating": {
    "pregunta": "En un mapa plano, dos estaciones calculan únicamente sus distancias al epicentro. Sus dos círculos se cortan en dos puntos. ¿Escoger el más cercano a la primera estación resuelve la duda?",
    "solucion": "No. Ambos puntos están sobre el mismo círculo de esa estación y a igual distancia de ella. Una tercera observación independiente puede distinguirlos.",
    "variante": "Datos de dos estaciones"
  },
  "earthquakes/magnitude": {
    "pregunta": "Dos terremotos difieren en una unidad de magnitud. En un modelo esa diferencia equivale a diez veces la amplitud registrada y unas 32 veces la energía. ¿Pueden usarse indistintamente los dos factores?",
    "solucion": "No. Diez compara amplitudes ajustadas y 32 compara energías liberadas. El factor depende de la magnitud física que se pida.",
    "variante": "Dos escalas distintas"
  },
  "earthquakes/interior": {
    "pregunta": "En una maqueta se sustituye una capa sólida por líquido. ¿Qué clase de onda mecánica de volumen deja de propagarse por esa capa, una compresional o una de cizalla?",
    "solucion": "En un líquido ordinario no hay rigidez estática para sostener la cizalla. Puede transmitir ondas de presión, pero no una onda S de volumen como un sólido.",
    "variante": "Ondas en líquidos"
  },
  "earthquakes/rebound": {
    "pregunta": "Dos bloques unidos por una banda elástica quedan trabados mientras se estira la banda. Luego uno se desliza de golpe. ¿En qué momento se almacenó la energía del movimiento?",
    "solucion": "Durante la deformación lenta previa. Al vencer el bloqueo puede liberarse parte de la energía elástica como movimiento, vibración y calor.",
    "variante": "Energía acumulada"
  },
  "earthquakes/buildings": {
    "pregunta": "Dos edificios de maqueta tienen periodos propios de 0,5 s y 2 s. Se les aplica la misma vibración periódica de 0,5 Hz. ¿Cuál está más próximo a resonar?",
    "solucion": "La excitación completa un ciclo cada 2 s. Coincide con el periodo del segundo edificio. La amplitud real depende también del amortiguamiento.",
    "variante": "Duración propia"
  },
  "earthquakes/recurrence": {
    "pregunta": "Un modelo ideal asigna probabilidad 0,2 de un suceso en cada década, independiente de las demás. Tras dos décadas sin él, ¿cuál es la probabilidad en la década siguiente y por qué?",
    "solucion": "Sigue siendo 0,2 por la independencia declarada. Las décadas previas no hacen que el suceso quede pendiente de pago. Los modelos reales pueden tener otras dependencias.",
    "variante": "Probabilidad frente a calendario"
  },
  "electrostatics/charge": {
    "pregunta": "Dos esferas inicialmente neutras quedan aisladas del exterior. Tras frotarlas entre sí, una presenta +3 nC. ¿Qué carga total tiene la otra si no escapó carga?",
    "solucion": "El total inicial era cero y se conserva. La otra debe tener −3 nC.",
    "variante": "Balance de carga"
  },
  "electrostatics/coulomb": {
    "pregunta": "Dos cargas puntuales se repelen. Duplicas una carga y también duplicas la distancia, sin cambiar el medio. ¿Qué fracción de la fuerza inicial queda?",
    "solucion": "El producto de cargas se duplica y el cuadrado de la distancia se cuadruplica. La fuerza queda en la mitad.",
    "variante": "Cambio simultáneo"
  },
  "electrostatics/fields": {
    "pregunta": "En un punto, una carga positiva pequeña sentiría una fuerza hacia el este. ¿Hacia dónde apunta el campo allí y qué le pasaría a una carga negativa?",
    "solucion": "El campo se define usando una carga positiva, así que apunta al este. La fuerza sobre una carga negativa apunta en sentido opuesto, al oeste.",
    "variante": "Carga de prueba negativa"
  },
  "electrostatics/voltage": {
    "pregunta": "Una pequeña carga positiva de 2 mC pasa por una diferencia de potencial de 3 V hacia el potencial más alto. ¿Cuánto cambia su energía potencial eléctrica?",
    "solucion": "Aumenta en qΔV=0,002×3=0,006 J, es decir, 6 mJ.",
    "variante": "Carga y energía"
  },
  "electrostatics/superposition": {
    "pregunta": "Dos cargas puntuales iguales y positivas se sitúan a iguales distancias de un punto entre ellas. Retiras una. ¿Cómo cambia el campo en ese punto?",
    "solucion": "Antes los campos tenían igual magnitud y sentidos contrarios, por lo que se cancelaban. Ahora queda el campo de la carga que permanece y apunta alejándose de ella.",
    "variante": "Campo en un punto medio"
  },
  "electrostatics/millikan": {
    "pregunta": "Un instrumento ideal observa cargas de magnitud 2e, 3e y 5e en distintas gotas. ¿Se puede afirmar que cada gota observada tenía un único electrón de exceso?",
    "solucion": "No. Las magnitudes corresponden a distintos múltiplos de la carga elemental. Además, la magnitud sola no indica el signo ni si faltan o sobran electrones.",
    "variante": "Cargas discretas"
  },
  "electrostatics/points": {
    "pregunta": "Dos regiones de un mismo conductor aislado y cargado presentan una punta muy curva y una superficie suavemente redondeada. ¿Dónde puede ser mayor el campo inmediatamente fuera del conductor en este modelo?",
    "solucion": "Las zonas de radio de curvatura pequeño tienden a concentrar más carga superficial y un campo local más intenso. El potencial sigue siendo común a todo el conductor en equilibrio.",
    "variante": "Curvatura"
  },
  "electricity/current": {
    "pregunta": "Una corriente constante de 12 mA atraviesa un sensor durante 25 s. ¿Qué carga neta registra?",
    "solucion": "12 mA son 0,012 C/s. En 25 s pasan 0,30 C.",
    "variante": "Carga acumulada"
  },
  "electricity/ohms-law": {
    "pregunta": "Un componente recibe 1 V y conduce 0,10 A. Con 2 V conduce 0,15 A a la misma temperatura. ¿Describen ambos puntos una única resistencia óhmica constante?",
    "solucion": "El primer cociente V/I da 10 Ω y el segundo unos 13,3 Ω. No coinciden, así que esos datos no responden a un único valor constante.",
    "variante": "Comprobar el modelo"
  },
  "electricity/series": {
    "pregunta": "Dos resistencias de 2 y 4 Ω están en serie con una pila ideal de 3 V. ¿Qué tensión aparece en la menor?",
    "solucion": "La resistencia total es 6 Ω y circulan 0,5 A. En la de 2 Ω caen 1 V y en la de 4 Ω los otros 2 V.",
    "variante": "Caídas de potencial"
  },
  "electricity/parallel": {
    "pregunta": "Dos lámparas ideales están en paralelo sobre una fuente de tensión constante. Se desconecta una rama. ¿Qué pasa con la tensión de la otra y con la corriente total de la fuente?",
    "solucion": "La otra lámpara sigue conectada a los mismos dos bornes y mantiene su tensión. La fuente deja de alimentar la rama desconectada y su corriente total disminuye.",
    "variante": "Rama desconectada"
  },
  "electricity/electric-power": {
    "pregunta": "Una bombilla de 6 W se enciende 10 minutos y otra de 10 W se enciende 6 minutos. ¿Cuál consume más energía?",
    "solucion": "La primera consume 60 W·min y la segunda también. Son 3.600 J cada una.",
    "variante": "Tiempo de uso"
  },
  "electricity/battery": {
    "pregunta": "Una pila da 3,0 V en circuito abierto y 2,7 V cuando suministra 0,30 A. En el modelo de fuente ideal con resistencia interna constante, ¿cuál es esa resistencia?",
    "solucion": "La caída interna es 0,3 V. Al dividir por 0,30 A se obtiene 1 Ω.",
    "variante": "Tensión en carga"
  },
  "electricity/kirchhoff": {
    "pregunta": "Llegan 15 mA a un nudo de circuito y también entran otros 3 mA por otro cable. Si salen 7 mA por una rama y no se acumula carga, ¿qué corriente lleva la última rama?",
    "solucion": "Entran 18 mA. Después de los 7 mA conocidos quedan 11 mA que tienen que salir por la rama restante.",
    "variante": "Corriente faltante"
  },
  "rc/charging": {
    "pregunta": "Un condensador inicialmente descargado se conecta por una resistencia a una fuente ideal de 4 V. Tras un tiempo marca 3 V. ¿Qué tensión queda entonces sobre la resistencia?",
    "solucion": "Las tensiones en la malla suman los 4 V de la fuente. En la resistencia queda 1 V, con la polaridad que impulsa la carga.",
    "variante": "Tensión límite"
  },
  "rc/discharging": {
    "pregunta": "Un condensador en descarga baja de 8 V a 4 V en 3 s a través de una resistencia fija. ¿Cuánto tardará en bajar de 4 a 2 V en el mismo circuito ideal?",
    "solucion": "La caída es exponencial. Una misma reducción a la mitad tarda siempre el mismo tiempo, otros 3 s.",
    "variante": "Tiempo entre lecturas"
  },
  "rc/filters": {
    "pregunta": "En un filtro RC en serie se toma la salida en el condensador. Al ritmo A el condensador sigue casi toda la tensión de entrada; al ritmo B la salida queda muy reducida. ¿Cuál ritmo es más rápido?",
    "solucion": "Es B. Las variaciones rápidas apenas dejan tiempo para cargar y descargar el condensador. Esta salida corresponde a un filtro pasabajos.",
    "variante": "Señales rápidas y lentas"
  },
  "rc/uses": {
    "pregunta": "Un circuito requiere brevemente corriente cuando una fuente deja de suministrarla. Dos condensadores están cargados inicialmente al mismo voltaje. ¿Cuál mantiene mejor la tensión bajo la misma corriente constante, uno de 100 µF u otro de 300 µF?",
    "solucion": "Con la misma carga extraída, la caída es ΔQ/C. El de 300 µF cae a un tercio del ritmo del pequeño.",
    "variante": "Mantener tensión"
  },
  "rc/energy": {
    "pregunta": "Dos condensadores ideales de 2 y 6 µF están cargados a 5 V cada uno. ¿Cuál guarda más energía y en qué proporción?",
    "solucion": "A tensión fija la energía ½CV² es proporcional a C. El de 6 µF guarda tres veces más.",
    "variante": "Misma tensión"
  },
  "rc/build": {
    "pregunta": "La superficie enfrentada de un condensador plano se duplica a la vez que se duplica la separación entre sus placas. El material entre placas no cambia. ¿Qué cabe esperar de su capacidad ideal?",
    "solucion": "Es proporcional a superficie/separación. Los dos factores se cancelan y la capacidad se conserva si se desprecian los efectos de borde.",
    "variante": "Geometría de placas"
  },
  "rc/timer": {
    "pregunta": "En una simulación, dos temporizadores con los mismos umbrales relativos dejan cargar el mismo condensador por resistencias de 10 y 30 kΩ. ¿Qué intervalo resulta mayor y por qué factor?",
    "solucion": "El tiempo hasta la misma fracción de carga es proporcional a RC. Triplicar la resistencia triplica ese intervalo.",
    "variante": "Comparar retardos"
  },
  "control/loops": {
    "pregunta": "Un invernadero abre una ventana todos los días a una hora fija. Otro la abre según un sensor de temperatura interior. ¿Cuál puede reaccionar al paso inesperado de una nube?",
    "solucion": "El segundo usa la temperatura observada para decidir y puede reaccionar a la desviación. El primero sigue el horario aunque cambien las condiciones.",
    "variante": "Identificar el lazo"
  },
  "control/onoff": {
    "pregunta": "Una simulación enciende su calentador al bajar de 18 °C y lo apaga al subir de 20 °C. Al leer 19 °C, ¿puedes saber si está encendido?",
    "solucion": "No. Dentro de la banda mantiene el estado anterior. Podría estar calentando tras una bajada o apagado tras una subida.",
    "variante": "Banda de decisión"
  },
  "control/proportional": {
    "pregunta": "Un calentador entrega una potencia proporcional al error de temperatura y entrega cero si el error vale cero. Si la habitación pierde continuamente calor a la temperatura deseada, ¿puede sostener exactamente esa temperatura en equilibrio sin otra aportación?",
    "solucion": "No bajo esas hipótesis. Hace falta potencia para compensar la pérdida y ese controlador solo la entrega con un error distinto de cero.",
    "variante": "Error estacionario"
  },
  "control/gain": {
    "pregunta": "Un robot corrige su posición una vez por segundo. Tras pasar la marca a la derecha, recibe todavía la orden anterior de avanzar a la derecha. ¿Qué combinación puede aumentar las oscilaciones?",
    "solucion": "Un retardo apreciable junto con correcciones intensas puede impulsar el sistema en el sentido equivocado tras cada cruce y aumentar el sobrepaso.",
    "variante": "Exceso de corrección"
  },
  "control/integral": {
    "pregunta": "Un regulador observa durante tres segundos errores constantes de +2, +2 y −1 unidades, uno en cada segundo. ¿Qué saldo lleva su acción acumuladora si partió de cero?",
    "solucion": "La integral discreta suma error por duración: 2+2−1=3 unidades·segundo. El último error negativo reduce lo acumulado sin cancelarlo por completo.",
    "variante": "Errores acumulados"
  },
  "control/derivative": {
    "pregunta": "Dos carros están a igual distancia de una marca. Uno se acerca deprisa y el otro se aleja. ¿Qué dato adicional permite distinguir ambas situaciones a un controlador?",
    "solucion": "La rapidez con que cambia el error, con su signo. La parte derivativa responde a esa tendencia aunque los errores instantáneos sean iguales.",
    "variante": "Mismo error, distinta tendencia"
  },
  "control/balance": {
    "pregunta": "Un péndulo de maqueta se sostiene invertido mediante un carrito móvil. El sensor avisa de una ligera inclinación hacia la derecha. ¿Por qué la posición del carrito importa además del ángulo?",
    "solucion": "El apoyo móvil puede colocarse bajo la masa y modificar su aceleración. El ángulo solo no informa de si el carrito y el péndulo ya se mueven para compensar o para agravar la inclinación.",
    "variante": "Perturbación"
  },
  "control/nature": {
    "pregunta": "En un modelo de población, aumentar el número de individuos reduce el alimento por individuo y a continuación baja la tasa de crecimiento. ¿El cambio tiende a reforzar o contrarrestar el aumento inicial?",
    "solucion": "Tiende a contrarrestarlo. El camino de vuelta actúa en sentido opuesto al cambio inicial, un ejemplo de realimentación negativa.",
    "variante": "Signo de la realimentación"
  },
  "circular/uniform": {
    "pregunta": "Un punto del borde de un plato gira con rapidez constante. Al cabo de media vuelta, ¿qué ha cambiado de su velocidad y qué ha pasado con su energía cinética?",
    "solucion": "La dirección de la velocidad se ha invertido, aunque su módulo es el mismo. Al conservar la rapidez, conserva su energía cinética.",
    "variante": "Aceleración sin cambio de rapidez"
  },
  "circular/periods": {
    "pregunta": "Una marca en una rueda vuelve por cuarta vez a su posición inicial 1,6 s después de arrancar la observación, contando solo regresos completos. ¿Cuánto dura una vuelta?",
    "solucion": "Ha hecho cuatro vueltas en 1,6 s, así que cada vuelta dura 0,4 s y la frecuencia es 2,5 Hz.",
    "variante": "Lectura de vídeo"
  },
  "circular/curves": {
    "pregunta": "Dos trenes de juguete toman curvas con igual rapidez. La curva A tiene radio 0,4 m y la B, 0,8 m. ¿Qué tren necesita mayor aceleración hacia el centro?",
    "solucion": "La aceleración vale v²/r. En A el radio es la mitad y se requiere el doble de aceleración centrípeta.",
    "variante": "Comparación de radios"
  },
  "circular/loops": {
    "pregunta": "Una cuenta recorre una pista circular vertical por dentro. En el punto inferior, ¿puede la fuerza normal ser igual al peso si la cuenta está en movimiento y solo actúan esas dos fuerzas?",
    "solucion": "No. La aceleración apunta hacia el centro, que está arriba. La normal debe superar al peso en mv²/r.",
    "variante": "Fuerza en el fondo"
  },
  "circular/artificial-gravity": {
    "pregunta": "Dos astronautas giran con la misma velocidad angular en una maqueta de estación. Uno se encuentra a 3 m del eje y otro a 6 m. ¿Cuál necesita más aceleración centrípeta?",
    "solucion": "La aceleración es ω²r. A seis metros se necesita el doble. Cerca del eje el efecto de gravedad artificial es menor.",
    "variante": "Movimiento hacia el eje"
  },
  "circular/centrifuge": {
    "pregunta": "Un tubo en una centrífuga de demostración se aleja al doble de radio y el giro baja a la mitad de velocidad angular. ¿Cómo cambia la aceleración del tubo?",
    "solucion": "Como a=ω²r, el cuarto debido a la velocidad angular se multiplica por dos debido al radio. La aceleración queda en la mitad.",
    "variante": "Cambio de velocidad angular"
  },
  "circular/conical": {
    "pregunta": "Una pequeña masa gira horizontalmente suspendida de una cuerda inclinada. Su altura permanece constante. ¿Qué explica que el peso quede compensado y aun así cambie la dirección del movimiento?",
    "solucion": "La componente vertical de la tensión equilibra el peso. La componente horizontal de la misma tensión apunta al eje y proporciona aceleración centrípeta.",
    "variante": "Dirección de la tensión"
  },
  "gravity/newton-gravity": {
    "pregunta": "En una simulación se triplica la masa que atrae a una pequeña sonda y se duplica la distancia a su centro. ¿Qué ocurre con la aceleración gravitatoria de la sonda?",
    "solucion": "La aceleración es proporcional a M/r². El factor conjunto es 3/4, así que disminuye a tres cuartos de su valor inicial.",
    "variante": "Dos cambios simultáneos"
  },
  "gravity/other-worlds": {
    "pregunta": "Un planeta esférico tiene el doble de radio que otro y cuatro veces su masa. Sin rotación, ¿en cuál pesaría más la misma mochila en la superficie?",
    "solucion": "M/R² tiene el mismo valor en ambos: 4/2²=1. La mochila tendría el mismo peso superficial y la misma masa.",
    "variante": "Comparar superficies planetarias"
  },
  "gravity/cannonball": {
    "pregunta": "Una estación en órbita circular conserva casi la misma distancia al centro terrestre mientras sus ocupantes flotan. ¿Se deduce que la gravedad allí es cero?",
    "solucion": "No. La gravedad curva continuamente la trayectoria de estación y ocupantes. Caen juntos y por eso no se apoyan unos contra otros como en el suelo.",
    "variante": "Caída orbital conceptual"
  },
  "gravity/kepler": {
    "pregunta": "Dos lunas pequeñas describen órbitas aproximadamente circulares del mismo planeta. La órbita exterior tiene radio cuatro veces mayor. ¿Qué relación hay entre sus periodos?",
    "solucion": "Para el mismo cuerpo central, T² es proporcional a r³. El periodo exterior es 4 elevado a 3/2, es decir, ocho veces el interior.",
    "variante": "Dos lunas"
  },
  "gravity/escape": {
    "pregunta": "Dos astros tienen igual masa pero radios distintos. Desde la superficie del más pequeño, ¿es mayor o menor la rapidez ideal de escape si no hay atmósfera?",
    "solucion": "Es mayor. La energía gravitatoria por unidad de masa que hay que superar crece con M/R, y la rapidez de escape con la raíz de esa cantidad.",
    "variante": "Comparación ideal"
  },
  "gravity/satellites": {
    "pregunta": "Dos satélites están en órbitas circulares del mismo planeta. El exterior recorre un círculo mayor. ¿Es razonable concluir que por eso va más deprisa?",
    "solucion": "No. La velocidad circular disminuye como 1/√r. El satélite exterior recorre más distancia a menor rapidez y tarda más en completar una vuelta.",
    "variante": "Rapidez frente a periodo"
  },
  "gravity/weighing": {
    "pregunta": "Dos planetas tienen sendas lunas a igual radio orbital alrededor de cada planeta. Una tarda dos días y la otra cuatro. Si las masas de las lunas son despreciables, ¿qué planeta tiene más masa?",
    "solucion": "A igual radio, la masa central es proporcional a 1/T². El planeta de la luna de dos días tiene cuatro veces la masa del otro.",
    "variante": "Masa deducida"
  },
  "tides/tidalforce": {
    "pregunta": "Un modelo aplica exactamente la misma aceleración gravitatoria externa a todos los puntos de un planeta. ¿Puede esa aceleración uniforme explicar por sí sola el estiramiento de marea?",
    "solucion": "No. Acelera el conjunto sin producir una diferencia entre sus partes. El estiramiento depende del cambio de la gravedad a través del cuerpo.",
    "variante": "Fuerza uniforme frente a diferencial"
  },
  "tides/springneap": {
    "pregunta": "Un observador atribuye las mareas vivas exclusivamente al mes de abril. ¿Qué comparación entre dos fechas del mismo mes comprobaría mejor la explicación astronómica ideal?",
    "solucion": "Comparar la amplitud cerca de luna nueva o llena con la de un cuarto lunar. La alineación solar y lunar suma efectos en las primeras fases y los contrarresta parcialmente en los cuartos.",
    "variante": "Fases lunares"
  },
  "tides/locking": {
    "pregunta": "Una luna muestra siempre la misma cara a su planeta. Un marcador en esa cara vuelve al mismo punto de la órbita tras 9 días. ¿Cuántas vueltas ha dado la luna sobre su eje respecto a estrellas lejanas?",
    "solucion": "Una vuelta en nueve días. Si no girara respecto de las estrellas, el planeta iría viendo caras diferentes durante la órbita.",
    "variante": "Rotación síncrona"
  },
  "tides/coriolis": {
    "pregunta": "En el modelo de Tierra giratoria, dos corrientes empiezan a moverse hacia el norte a latitudes opuestas de igual magnitud. ¿Qué diferencia hay en su desviación lateral aparente?",
    "solucion": "En el hemisferio norte se desvían a la derecha del movimiento, hacia el este en este caso. En el sur se desvían a la izquierda, hacia el oeste.",
    "variante": "Cambiar de hemisferio"
  },
  "tides/foucault": {
    "pregunta": "Dos péndulos de Foucault idénticos oscilan, uno cerca del polo y otro cerca del ecuador. ¿Dónde gira más deprisa el plano respecto del suelo?",
    "solucion": "La tasa observada es proporcional al seno de la latitud. Cerca del polo su magnitud es máxima y cerca del ecuador se aproxima a cero.",
    "variante": "Lugar de observación"
  },
  "tides/bays": {
    "pregunta": "Dos bahías reciben un forzamiento de marea parecido. Una tiene periodo propio próximo al del forzamiento. ¿Tienen necesariamente la misma amplitud de marea?",
    "solucion": "No. La bahía próxima a resonancia puede amplificar más el movimiento; la geometría y las pérdidas también intervienen.",
    "variante": "Amplitud local"
  },
  "tides/predicting": {
    "pregunta": "En un modelo local, a la misma hora la contribución lunar al nivel es +0,8 m y la solar −0,3 m, ambas respecto al nivel medio. ¿Qué nivel combinado predice el modelo lineal?",
    "solucion": "Las contribuciones tienen sentidos opuestos. El nivel combinado es 0,8−0,3=0,5 m sobre el nivel medio.",
    "variante": "Suma de componentes"
  },
  "planets/round": {
    "pregunta": "Dos mundos rocosos tienen material parecido. Uno es pequeño e irregular y otro grande y casi redondo. ¿Por qué la diferencia de tamaño puede importar aun sin agua ni atmósfera?",
    "solucion": "La gravedad propia del grande ejerce mayores esfuerzos hacia una forma de equilibrio. En el pequeño la resistencia del material puede sostener irregularidades relativamente grandes.",
    "variante": "Forma y tamaño"
  },
  "planets/roche": {
    "pregunta": "Dos pequeños cuerpos pasan a la misma distancia de un planeta, uno es un agregado suelto y el otro tiene gran cohesión interna. ¿Basta la distancia para asegurar que ambos se fragmentan igual?",
    "solucion": "No. Compiten los esfuerzos de marea con la gravedad propia y la resistencia interna. Un agregado suelto y uno cohesionado pueden responder de forma distinta.",
    "variante": "Cohesión interna"
  },
  "planets/resonance": {
    "pregunta": "Dos lunas vuelven a una referencia fija cada 3 y 5 días, con periodos constantes. Si las dos pasan por esa referencia hoy, ¿cuándo vuelven ambas a ella el mismo día por primera vez?",
    "solucion": "El primer múltiplo común de 3 y 5 es 15. La primera habrá completado cinco vueltas y la segunda tres.",
    "variante": "Periodo de repetición"
  },
  "planets/impacts": {
    "pregunta": "Dos superficies expuestas al mismo ambiente de impactos tienen densidades de cráteres muy distintas. ¿Qué alternativa a una edad diferente podría explicar la superficie con menos cráteres visibles?",
    "solucion": "La erosión o la renovación de la superficie puede borrar cráteres existentes. Para inferir edad hay que considerar la tasa de formación y la de desaparición.",
    "variante": "Registro geológico"
  },
  "planets/atmospheres": {
    "pregunta": "Dos planetas tienen igual gravedad de escape y atmósferas inicialmente iguales. Uno permanece mucho más caliente. ¿Dónde escapan con mayor facilidad las moléculas ligeras por mecanismos térmicos?",
    "solucion": "En el más caliente la distribución de velocidades se desplaza hacia valores mayores. Una fracción mayor de moléculas alcanza velocidades suficientes para escapar.",
    "variante": "Retención comparada"
  },
  "planets/lagrange": {
    "pregunta": "En un modelo con dos cuerpos en órbita circular, una sonda mantiene constantes sus distancias a ambos cerca de un punto de Lagrange ideal. ¿Está quieta respecto de las estrellas?",
    "solucion": "No necesariamente. Puede quedar en reposo en el marco que gira con los dos cuerpos y recorrer una órbita junto a ellos respecto de las estrellas.",
    "variante": "Equilibrio en distinto marco"
  },
  "planets/hill": {
    "pregunta": "Dos planetas de igual masa orbitan la misma estrella en trayectorias circulares, uno mucho más lejos. ¿Cuál tiene en general una región de Hill más extensa?",
    "solucion": "Para masas iguales, el radio de Hill es proporcional a la distancia orbital. El planeta más lejano tiene una región más extensa donde su gravedad puede dominar frente a las mareas estelares.",
    "variante": "Influencia de la estrella"
  },
  "momentum/impulse": {
    "pregunta": "Un carro recibe 4 N hacia el este durante 2 s y luego 3 N hacia el oeste durante 3 s. ¿Cuál es el cambio neto de su cantidad de movimiento?",
    "solucion": "Los impulsos son 8 N·s al este y 9 N·s al oeste. Queda 1 N·s al oeste, equivalente a 1 kg·m/s al oeste.",
    "variante": "Fuerzas de sentidos opuestos"
  },
  "momentum/conservation-momentum": {
    "pregunta": "Dos patinadores inicialmente quietos se empujan entre sí. Uno de 40 kg sale a 0,6 m/s al este. El otro tiene una masa de 60 kg. ¿Cómo se mueve el segundo sin impulso externo horizontal?",
    "solucion": "El primero lleva 24 kg·m/s al este. El segundo debe llevar 24 kg·m/s al oeste. Con 60 kg le corresponden 0,4 m/s al oeste.",
    "variante": "Sistema aislado"
  },
  "momentum/sticky": {
    "pregunta": "Dos carritos se unen. Uno de 2 kg iba a 3 m/s al este y otro de 1 kg a 3 m/s al oeste. Sin impulso externo, ¿qué movimiento queda?",
    "solucion": "La cantidad de movimiento neta inicial es 6−3=3 kg·m/s al este. La masa conjunta es 3 kg, por lo que siguen a 1 m/s al este.",
    "variante": "Choque en sentidos opuestos"
  },
  "momentum/bouncy": {
    "pregunta": "Dos carritos de igual masa chocan frontalmente de forma perfectamente elástica en una dimensión. Uno llega a 2 m/s y otro estaba quieto. ¿Es compatible que queden unidos moviéndose a 1 m/s?",
    "solucion": "Conservarían la cantidad de movimiento, pero la energía cinética final sería solo la mitad de la inicial. Quedar unidos no es compatible con un choque perfectamente elástico en este caso.",
    "variante": "Dos conservaciones"
  },
  "momentum/glancing": {
    "pregunta": "En una mesa de aire, la cantidad de movimiento total inicial apunta solo al norte. Tras un choque, una ficha lleva una componente de 3 kg·m/s al este. ¿Qué componente horizontal debe llevar el resto?",
    "solucion": "La componente este-oeste total inicial era cero. El resto debe sumar 3 kg·m/s al oeste para conservarla.",
    "variante": "Componentes"
  },
  "momentum/com": {
    "pregunta": "Dos piezas de 1 y 3 kg están en los extremos de una barra ligera de 80 cm. ¿A qué distancia de la pieza ligera queda el centro de masa?",
    "solucion": "Toma x=0 en la ligera y x=80 cm en la pesada. La media ponderada es (1×0+3×80)/4=60 cm, más cerca de la masa grande.",
    "variante": "Centro de masa desplazado"
  },
  "momentum/stacked": {
    "pregunta": "En una demostración ideal de dos pelotas apiladas, la pequeña rebota más alto que la altura de suelta. ¿Prueba eso que se creó energía?",
    "solucion": "No. La grande puede transferirle energía al chocar durante el rebote. Conviene contabilizar la energía de las dos pelotas y la interacción con el suelo.",
    "variante": "Energía entre objetos"
  },
  "rockets/thrust": {
    "pregunta": "Una maqueta representa una nave espacial soltando un pequeño paquete hacia atrás cuando el sistema estaba en reposo. ¿Puede el resto de la nave avanzar aunque no haya aire?",
    "solucion": "Sí. El paquete adquiere cantidad de movimiento hacia atrás. La nave adquiere la opuesta hacia delante para conservar el total del sistema.",
    "variante": "Acción en el vacío"
  },
  "rockets/rocket-equation": {
    "pregunta": "En un simulador ideal del vuelo espacial, se duplica la razón entre masa inicial y masa final, manteniendo igual la velocidad de escape del gas. ¿Se duplica necesariamente el cambio de velocidad disponible?",
    "solucion": "No. El cambio ideal depende del logaritmo de la razón de masas. Duplicar esa razón añade una cantidad fija proporcional a ln 2, en vez de duplicar necesariamente el resultado.",
    "variante": "Naturaleza de la relación"
  },
  "rockets/staging": {
    "pregunta": "En dos animaciones de viaje espacial ideal, tras agotar una etapa una nave conserva el depósito vacío y la otra lo separa sin impulso. En el instante de separarlo, ¿aparece obligatoriamente un salto de velocidad?",
    "solucion": "No. Separar una masa sin velocidad relativa no produce por sí mismo un salto de velocidad. La diferencia es que la nave conserva menos masa inactiva para el movimiento posterior.",
    "variante": "Masa inactiva"
  },
  "rockets/orbital": {
    "pregunta": "Dos cápsulas están un instante a la misma altura de un planeta. Una está casi inmóvil respecto de su centro y la otra se mueve lateralmente con la rapidez de una órbita circular. ¿Tendrán la misma trayectoria?",
    "solucion": "No. Tienen aproximadamente la misma aceleración gravitatoria inicial, pero distintas velocidades. La primera caerá casi radialmente y la segunda seguirá una trayectoria circular en el modelo ideal.",
    "variante": "Órbita frente a altura"
  },
  "rockets/gravity-assist": {
    "pregunta": "En una animación ideal, una sonda entra y sale lejos de un planeta con igual rapidez respecto a él, pero cambia de dirección. ¿Podría cambiar su rapidez respecto al Sol?",
    "solucion": "Sí. Al sumar la velocidad orbital del planeta, importarían las direcciones de entrada y salida. Dos velocidades de igual módulo en el marco planetario pueden tener módulos distintos en el solar.",
    "variante": "Marco de referencia"
  },
  "rockets/engines": {
    "pregunta": "Dos modelos de propulsión espacial dan el mismo impulso total a sendas masas de prueba constantes. Uno lo reparte en diez veces más tiempo. ¿Cuál ejerce mayor fuerza media?",
    "solucion": "La fuerza media es impulso dividido por tiempo. El que tarda menos ejerce diez veces la fuerza media, aunque aporte el mismo cambio total de cantidad de movimiento.",
    "variante": "Impulso y duración"
  },
  "rockets/reentry": {
    "pregunta": "Una cápsula de demostración orbital pierde mucha rapidez al atravesar una atmósfera. ¿Adónde va la energía mecánica que deja de tener aunque no se accione ningún freno de contacto con el suelo?",
    "solucion": "La interacción con el gas transfiere energía al aire y a la cápsula, entre otros efectos por compresión y calentamiento. La disminución de energía mecánica es compatible con conservación de la energía total.",
    "variante": "Energía del regreso"
  },
  "light/reflection": {
    "pregunta": "Un rayo forma 20° con la superficie de un espejo plano. ¿Qué ángulo forma el rayo reflejado con la normal?",
    "solucion": "La normal es perpendicular al espejo. El ángulo de incidencia respecto de la normal es 90−20=70°. El reflejado forma también 70° con ella.",
    "variante": "Referencia del ángulo"
  },
  "light/refraction": {
    "pregunta": "Un haz entra del aire en un vidrio estacionario donde viaja más despacio. ¿Puede conservar a la vez su frecuencia y su longitud de onda?",
    "solucion": "No. La frecuencia se mantiene por la continuidad temporal de la onda. Como v=fλ y la rapidez disminuye, la longitud de onda también disminuye.",
    "variante": "Frecuencia al cruzar"
  },
  "light/tir": {
    "pregunta": "En una cubeta, un rayo viaja del aire al agua, cuyo índice es mayor. ¿Puede producirse reflexión interna total en esa entrada aumentando el ángulo?",
    "solucion": "No. La reflexión interna total exige que el rayo pase de un medio de mayor índice a otro de menor índice y que supere el ángulo crítico.",
    "variante": "Dirección de paso"
  },
  "light/lenses": {
    "pregunta": "Con una lupa convergente acercas un objeto hasta situarlo entre la lente y su foco. ¿Puedes encontrar su imagen nítida colocando una pantalla detrás de la lente?",
    "solucion": "En esa posición los rayos emergen divergentes. Su prolongación forma una imagen virtual al lado del objeto, que no puede proyectarse en esa pantalla.",
    "variante": "Imagen sobre una pantalla"
  },
  "light/color": {
    "pregunta": "Bajo luz blanca una cartulina ideal refleja solo verde y absorbe rojo y azul. ¿Qué aspecto tendrá bajo una lámpara que emite exclusivamente luz roja?",
    "solucion": "Se verá oscura en ese modelo. No llega luz verde que pueda reflejar y absorbe la luz roja incidente.",
    "variante": "Color de iluminación"
  },
  "light/mirrors": {
    "pregunta": "Una niña se acerca 30 cm a un espejo plano fijo. ¿Cuánto disminuye la separación entre ella y su imagen?",
    "solucion": "La imagen virtual se acerca también 30 cm al espejo desde detrás. La separación total disminuye 60 cm.",
    "variante": "Distancia aparente"
  },
  "light/polarisation": {
    "pregunta": "Una onda de luz está polarizada verticalmente. Pasa por dos filtros ideales, ambos con eje horizontal. ¿Saldrá luz del segundo por estar alineado con el primero?",
    "solucion": "No. El primer filtro bloquea toda la componente vertical incidente. El segundo no puede recuperar intensidad que ya se perdió.",
    "variante": "Luz tras dos filtros"
  },
  "waveoptics/young": {
    "pregunta": "En una doble rendija, se aleja la pantalla al doble sin cambiar luz ni rendijas. Para ángulos pequeños, ¿cómo varía la distancia entre franjas contiguas en la pantalla?",
    "solucion": "Los ángulos de las franjas se mantienen. A doble distancia, una misma separación angular produce aproximadamente el doble de separación lineal.",
    "variante": "Separación de franjas"
  },
  "waveoptics/grating": {
    "pregunta": "Una rejilla tiene separación entre ranuras de 1.200 nm. Con luz de 500 nm, ¿es posible un máximo de tercer orden en incidencia normal?",
    "solucion": "La condición requiere sen θ=3×500/1.200=1,25. Ningún ángulo tiene ese seno. Ese orden no aparece.",
    "variante": "Orden inexistente"
  },
  "waveoptics/films": {
    "pregunta": "Una película delgada muestra colores distintos cuando se observa inclinada, aunque la ilumine la misma luz blanca. ¿Es necesario suponer que la fuente cambió de color?",
    "solucion": "No. El ángulo altera la diferencia de trayecto y de fase entre los reflejos de las dos superficies. Cambian las longitudes de onda que se refuerzan.",
    "variante": "Color según el ángulo"
  },
  "waveoptics/interferometers": {
    "pregunta": "En un interferómetro de Michelson, un espejo se desplaza 150 nm a lo largo del haz. La luz tiene longitud de onda 600 nm. ¿Qué fracción de un periodo cambia la fase relativa?",
    "solucion": "La ida y la vuelta añaden 300 nm de camino óptico en aire. Eso equivale a media longitud de onda y cambia la fase en medio ciclo.",
    "variante": "Ida y vuelta"
  },
  "waveoptics/singleslit": {
    "pregunta": "Se cambia una sola rendija por otra de la mitad de anchura usando igual luz y distancia a pantalla. ¿Se hace más estrecho o más ancho el máximo central?",
    "solucion": "Se hace más ancho. El primer mínimo cumple aproximadamente θ≈λ/a para ángulos pequeños. Al partir a por dos los primeros mínimos se separan aproximadamente el doble.",
    "variante": "Ancho frente a patrón"
  },
  "waveoptics/xray": {
    "pregunta": "En un patrón ideal de Bragg se usa la misma longitud de onda y el mismo orden. Un cristal presenta mayor separación entre planos que otro. ¿Se necesita un ángulo de Bragg mayor o menor?",
    "solucion": "En 2d sen θ=nλ, aumentar d exige disminuir sen θ. En el rango físico de 0° a 90° se necesita un ángulo menor.",
    "variante": "Espaciado cristalino"
  },
  "waveoptics/newton-rings": {
    "pregunta": "En un montaje ideal de anillos de Newton, los cuadrados de los radios de anillos oscuros consecutivos aumentan en cantidades iguales. ¿Implica eso que los propios radios aumentan en cantidades iguales?",
    "solucion": "No. Por ejemplo, si los cuadrados fueran 1, 2 y 3 en unidades dadas, los radios serían 1, √2 y √3. Las separaciones radiales van disminuyendo.",
    "variante": "Separación de anillos"
  },
  "skyoptics/rainbow": {
    "pregunta": "Dos personas separadas ven un arco iris al mismo tiempo con el Sol a sus espaldas. ¿Tiene que llegarles la luz desde las mismas gotas concretas?",
    "solucion": "No. La luz llega desde gotas situadas en direcciones adecuadas respecto al punto antisolar de cada observador. Al desplazarse el observador cambian las gotas que contribuyen.",
    "variante": "Posición del observador"
  },
  "skyoptics/double": {
    "pregunta": "Una foto muestra un arco ancho y tenue por fuera del arco principal. ¿Qué rasgo de los colores ayudaría a identificarlo como secundario?",
    "solucion": "El orden cromático se invierte respecto al principal. La reflexión interna adicional en las gotas cambia la geometría y deja el rojo hacia el lado interior del secundario.",
    "variante": "Orden de los colores"
  },
  "skyoptics/halos": {
    "pregunta": "Se observa un anillo alrededor del Sol con nubes altas y frías, sin arco en la zona opuesta del cielo. ¿Qué explicación geométrica resulta compatible?",
    "solucion": "Un halo solar puede originarse en la refracción por cristales de hielo. El arco iris ordinario de lluvia se organiza alrededor de la dirección antisolar, no alrededor del Sol.",
    "variante": "Identificación por ubicación"
  },
  "skyoptics/mirages": {
    "pregunta": "Sobre una carretera caliente se ve una zona azulada que desaparece al acercarse. ¿Por qué puede parecer agua aunque el suelo esté seco?",
    "solucion": "Las capas de aire a distinta temperatura tienen índices diferentes y curvan los rayos. Puede llegar al ojo luz del cielo desde una dirección cercana al suelo.",
    "variante": "Imagen del cielo"
  },
  "skyoptics/bluesky": {
    "pregunta": "Desde el mismo lugar se observa el Sol más rojizo cerca del horizonte que a gran altura. ¿Qué cambio en el recorrido de la luz puede explicarlo?",
    "solucion": "Al llegar de cerca del horizonte, la luz solar atraviesa más atmósfera. La dispersión aparta una mayor proporción de las longitudes de onda cortas del haz directo.",
    "variante": "Dos trayectorias"
  },
  "skyoptics/coronas": {
    "pregunta": "En una simulación se forma una corona alrededor de una fuente mediante gotas casi iguales. Se reduce el diámetro de todas a la mitad con la misma luz. ¿Qué cambia en la escala angular del dibujo?",
    "solucion": "La escala angular de difracción es aproximadamente proporcional a λ/diámetro. Con gotas de la mitad de diámetro, el dibujo se ensancha aproximadamente al doble.",
    "variante": "Tamaño de gotas"
  },
  "skyoptics/polarised-sky": {
    "pregunta": "Un filtro polarizador se gira observando una zona de cielo despejado. El brillo cambia mucho. ¿Indica eso que toda la luz de esa zona está necesariamente polarizada en una sola dirección?",
    "solucion": "No. Una mezcla de luz parcialmente polarizada y no polarizada también varía al girar el filtro. Una intensidad mínima distinta de cero es compatible con esa mezcla.",
    "variante": "Orientación del filtro"
  },
  "telescopes/angular": {
    "pregunta": "Un disco de 2 cm de diámetro está a 2 m y otro de 5 cm a 5 m. Vistos de frente, ¿cuál abarca mayor ángulo aproximadamente?",
    "solucion": "Las razones diámetro/distancia coinciden: 0,02/2=0,05/5=0,01. Sus tamaños angulares son aproximadamente iguales.",
    "variante": "Tamaño contra distancia"
  },
  "telescopes/telescope": {
    "pregunta": "Un telescopio de objetivo de 600 mm usa primero un ocular de 20 mm y luego uno de 10 mm. ¿Cuándo se ve más grande el objeto y cuánto aumenta el diámetro del objetivo?",
    "solucion": "Los aumentos pasan de 600/20=30 a 600/10=60. Con el segundo se ve mayor. El diámetro físico del objetivo no cambia.",
    "variante": "Cambio de ocular"
  },
  "telescopes/resolution": {
    "pregunta": "Dos telescopios ideales limitados por difracción tienen el mismo diámetro. Uno observa a 500 nm y otro a 1.000 nm. ¿Cuál distingue separaciones angulares menores?",
    "solucion": "La separación angular mínima es proporcional a λ/D. A 500 nm el límite es la mitad del correspondiente a 1.000 nm.",
    "variante": "Abertura y longitud de onda"
  },
  "telescopes/microscopes": {
    "pregunta": "Un microscopio proyecta dos puntos tan próximos que ya se funden en una sola mancha. Solo se amplía digitalmente la fotografía. ¿Se recupera por ello la separación real entre ambos?",
    "solucion": "No. Se agranda la mancha que ya está registrada. Para recuperar detalle hace falta información espacial que las condiciones de iluminación, la óptica y el registro hayan conservado.",
    "variante": "Aumento vacío"
  },
  "telescopes/interferometry": {
    "pregunta": "Dos pequeños telescopios separados funcionan como interferómetro. Si se aumenta su separación sin cambiar sus espejos, ¿crecen por el mismo factor la resolución angular y la luz recogida?",
    "solucion": "La mayor línea de base permite resolver escalas más finas en la dirección correspondiente. El área física colectora sigue siendo la suma de las áreas de los espejos.",
    "variante": "Resolución y luz recogida"
  },
  "telescopes/seeing": {
    "pregunta": "Un telescopio grande en tierra muestra una estrella borrosa y cambiante. Una toma corta varía mucho de la siguiente. ¿Basta esa observación para concluir que la estrella cambia de tamaño en cada toma?",
    "solucion": "No. La turbulencia atmosférica altera el frente de onda y puede hacer que la imagen tiemble o se ensanche aunque la fuente permanezca estable.",
    "variante": "Turbulencia"
  },
  "telescopes/cameras": {
    "pregunta": "Dos ajustes de una cámara mantienen la misma distancia focal y exposición temporal. Uno usa f/4 y otro f/8. Para una escena extensa, ¿cuál da más luz por unidad de superficie del sensor?",
    "solucion": "f/4 tiene el doble de diámetro de abertura que f/8 para esa focal. El área es cuatro veces mayor y en el modelo ideal llega unas cuatro veces más luz por unidad de superficie.",
    "variante": "Luz por superficie"
  },
  "fluids/pressure": {
    "pregunta": "Una caja de 60 N se apoya primero sobre una cara de 0,02 m² y después sobre otra de 0,03 m². ¿En qué posición ejerce menor presión media?",
    "solucion": "La presión es fuerza dividida por área. En la cara de 0,03 m² vale 2.000 Pa frente a 3.000 Pa en la otra.",
    "variante": "Área de apoyo"
  },
  "fluids/depth": {
    "pregunta": "Dos recipientes de distinta forma contienen la misma agua abierta a la atmósfera. Dos sensores están a 25 cm bajo sus respectivas superficies. ¿Cuál mide mayor presión estática?",
    "solucion": "Ambos miden la misma si la densidad y g son iguales. La presión adicional es ρgh y depende de la profundidad, no del ancho del recipiente.",
    "variante": "Forma del recipiente"
  },
  "fluids/archimedes": {
    "pregunta": "Un barquito añade una carga de 50 g y sigue flotando en agua de densidad 1 g/mL. ¿Cuánto volumen adicional de agua desplaza?",
    "solucion": "En equilibrio el peso adicional debe igualar el peso del agua adicional desplazada. Hace falta desplazar otros 50 g de agua, que ocupan 50 mL.",
    "variante": "Carga en un barco de juguete"
  },
  "fluids/bernoulli": {
    "pregunta": "En un conducto horizontal ideal y estacionario de líquido incompresible, el área se reduce a la mitad. ¿Qué sucede con la rapidez y con la presión estática?",
    "solucion": "La continuidad duplica la rapidez. Sin bomba ni pérdidas entre esas secciones, el aumento de energía cinética por volumen corresponde a menor presión estática.",
    "variante": "Hipótesis de un modelo"
  },
  "fluids/hydraulics": {
    "pregunta": "En una prensa hidráulica ideal, el émbolo grande tiene diez veces el área del pequeño. El pequeño baja 5 cm. ¿Cuánto sube el grande si el líquido es incompresible?",
    "solucion": "El volumen desplazado se conserva. El émbolo de área diez veces mayor necesita recorrer solo 0,5 cm.",
    "variante": "Recorrido de émbolos"
  },
  "fluids/torricelli": {
    "pregunta": "En un depósito abierto ideal hay un orificio pequeño lateral. La altura de la superficie sobre el orificio disminuye de 80 a 20 cm. ¿Cómo cambia la rapidez de salida?",
    "solucion": "La rapidez es proporcional a la raíz cuadrada de esa altura. Al caer la altura a un cuarto, la rapidez de salida se reduce a la mitad.",
    "variante": "Nivel descendente"
  },
  "fluids/siphons": {
    "pregunta": "Una manguera llena de agua conecta dos recipientes abiertos con las superficies a la misma altura, en reposo y sin bomba. ¿Basta que el tubo forme un arco alto para mantener flujo neto continuo?",
    "solucion": "No. Las superficies tienen igual presión y altura, de modo que no hay diferencia de carga para sostener un caudal contra las pérdidas.",
    "variante": "Igualdad de niveles"
  },
  "flight/drag": {
    "pregunta": "Una maqueta vuela horizontalmente a 12 m/s respecto del suelo con viento de cola de 4 m/s. Otra vuela también a 12 m/s respecto del suelo en aire quieto. Si todo lo demás coincide, ¿cuál encuentra mayor resistencia?",
    "solucion": "La primera se mueve a 8 m/s respecto del aire y la segunda a 12. La segunda encuentra mayor resistencia porque la rapidez relevante es la relativa al aire.",
    "variante": "Velocidad respecto del aire"
  },
  "flight/terminal": {
    "pregunta": "Un objeto cae con rapidez terminal. Se abre una superficie ligera que aumenta su resistencia sin cambiar apreciablemente su peso. ¿Cuál es la aceleración justo después y qué pasará después?",
    "solucion": "Al principio la rapidez apenas cambia, pero aumenta la resistencia hacia arriba y supera al peso. El objeto frena hasta aproximarse a una rapidez terminal menor.",
    "variante": "Nueva área"
  },
  "flight/lift": {
    "pregunta": "Una maqueta de ala en túnel de viento aumenta su ángulo de ataque poco a poco. Pasado cierto punto la sustentación cae aun con la misma rapidez. ¿Demuestra eso que la balanza falla?",
    "solucion": "No. A ángulos elevados puede separarse el flujo y aparecer pérdida aerodinámica. La sustentación no crece indefinidamente con el ángulo de ataque.",
    "variante": "Lectura de sustentación"
  },
  "flight/gliding": {
    "pregunta": "Un planeador pierde 60 m de altura mientras avanza 900 m horizontalmente en aire quieto. Si mantiene ese régimen y dispone de 120 m de altura, ¿qué alcance horizontal representa el modelo?",
    "solucion": "La razón horizontal/vertical es 900/60=15. Desde 120 m produciría unos 1.800 m de avance ideal bajo las mismas condiciones.",
    "variante": "Pendiente de planeo"
  },
  "flight/flaps": {
    "pregunta": "El peso y el área alar de una maqueta son fijos. Un ajuste aumenta el coeficiente máximo de sustentación. ¿Qué permite eso respecto a la rapidez mínima para sostener ese peso?",
    "solucion": "Con mayor coeficiente máximo puede obtener la misma sustentación a menor rapidez del aire. Esto no implica que disminuya la resistencia.",
    "variante": "Velocidad necesaria"
  },
  "flight/hover": {
    "pregunta": "Una maqueta flotante con ventilador vertical mantiene altura constante mientras su masa aumenta ligeramente. Si el empuje no cambia, ¿qué ocurrirá inicialmente?",
    "solucion": "Antes el empuje equilibraba el peso. Al aumentar el peso queda una fuerza neta hacia abajo y la maqueta comienza a descender.",
    "variante": "Balance vertical"
  },
  "flight/propulsion": {
    "pregunta": "Dos ventiladores ideales aumentan por segundo la misma cantidad total de movimiento del aire. Uno mueve el doble de masa de aire por segundo desde el reposo. ¿Qué incremento de rapidez por kilogramo necesita?",
    "solucion": "El empuje depende del caudal másico por el cambio de velocidad. Con el doble de caudal necesita la mitad del incremento de rapidez para la misma cantidad de movimiento por segundo.",
    "variante": "Cantidad de aire"
  },
  "viscous/viscosity": {
    "pregunta": "En un modelo newtoniano dos líquidos tienen el mismo gradiente de velocidad entre placas. La viscosidad del segundo es triple. ¿En cuál hace falta mayor esfuerzo cortante para mantener ese gradiente?",
    "solucion": "El esfuerzo cortante es la viscosidad por el gradiente de velocidad. El segundo requiere tres veces más esfuerzo.",
    "variante": "Esfuerzo entre capas"
  },
  "viscous/pipes": {
    "pregunta": "Dos tubos horizontales de igual longitud llevan el mismo líquido newtoniano en régimen laminar con igual diferencia de presión. El radio de uno es 1,5 veces el del otro. ¿Se limita el aumento de caudal al factor 1,5?",
    "solucion": "No. Según Poiseuille, el caudal crece como la cuarta potencia del radio. El factor es 1,5⁴≈5,06.",
    "variante": "Radio y caudal"
  },
  "viscous/reynolds": {
    "pregunta": "Dos flujos tienen igual densidad, longitud característica y rapidez. La viscosidad dinámica del segundo es el doble. ¿Cuál tiene mayor número de Reynolds?",
    "solucion": "Re es proporcional a ρvL/μ. El segundo tiene la mitad del valor del primero. Ello expresa mayor importancia relativa de la viscosidad.",
    "variante": "Cambio de fluido"
  },
  "viscous/lowre": {
    "pregunta": "Una maqueta microscópica abre y cierra una única bisagra recorriendo exactamente el mismo movimiento en sentido inverso. En un fluido newtoniano y al límite de Reynolds muy bajo, ¿obtiene desplazamiento neto por ciclo en un entorno uniforme?",
    "solucion": "No en ese modelo ideal. La reversibilidad del flujo hace que la segunda mitad deshaga la primera. Un movimiento no recíproco puede evitar esa limitación.",
    "variante": "Movimiento reversible"
  },
  "viscous/stokes": {
    "pregunta": "Dos pequeñas esferas del mismo material caen en el mismo líquido en régimen de Stokes. La segunda tiene el doble de radio. ¿Qué rapidez terminal se espera en comparación con la primera?",
    "solucion": "El peso efectivo crece con r³ y el arrastre de Stokes con r por v. Al equilibrarlos, la rapidez terminal escala con r². Se espera cuatro veces la rapidez.",
    "variante": "Sedimentación"
  },
  "viscous/strange": {
    "pregunta": "Un material ofrece mucha resistencia cuando se agita deprisa y fluye con más facilidad al moverlo lentamente, a temperatura constante. ¿Encaja con un único valor de viscosidad independiente de la tasa de deformación?",
    "solucion": "No si la viscosidad aparente cambia sistemáticamente con el ritmo. Ese comportamiento es compatible con espesamiento por cizalla y exige caracterizar el material a distintas tasas.",
    "variante": "Depende del ritmo"
  },
  "viscous/lubrication": {
    "pregunta": "Una delgada capa líquida mantiene separadas dos superficies sólidas en movimiento. ¿Implica eso que se elimina toda la fuerza de rozamiento?",
    "solucion": "Se reduce el contacto directo entre asperezas, pero el líquido resiste el movimiento relativo por cizalla viscosa. Puede seguir disipándose energía.",
    "variante": "Película y fricción"
  },
  "thermo/temperature": {
    "pregunta": "Una taza y un cubo llenos de agua tienen ambos 30 °C. Al ponerlos en contacto térmico en un sistema aislado, ¿fluye calor neto de uno a otro por tener distinta masa?",
    "solucion": "No por esa diferencia de masa. A igual temperatura inicial y sin otros cambios están en equilibrio térmico, aunque el cubo contenga más agua y mayor energía interna total.",
    "variante": "Calor frente a temperatura"
  },
  "thermo/heat": {
    "pregunta": "Se mezclan 100 g de agua a 20 °C y 300 g a 40 °C sin pérdidas ni cambios de fase. ¿Qué temperatura final corresponde?",
    "solucion": "El calor específico es igual para ambas porciones. La media ponderada es (100×20+300×40)/400=35 °C, más próxima a la porción mayor.",
    "variante": "Mezcla ideal"
  },
  "thermo/gas-law": {
    "pregunta": "Un gas ideal a presión constante pasa de 27 °C a 57 °C con igual cantidad de gas. ¿Se duplica aproximadamente su volumen?",
    "solucion": "Hay que comparar temperaturas absolutas: unos 300 K y 330 K. El volumen crece en un factor cercano a 1,10, aproximadamente un 10 %.",
    "variante": "Celsius y volumen"
  },
  "thermo/phases": {
    "pregunta": "Un trozo de hielo puro a 0 °C recibe energía y parte se funde a presión atmosférica. El termómetro sigue en 0 °C. ¿Indica eso que no recibió energía?",
    "solucion": "No. Mientras coexisten las fases en equilibrio, la energía puede emplearse como calor latente de fusión. Aumenta la fracción líquida sin subir la temperatura.",
    "variante": "Temperatura constante"
  },
  "thermo/engines": {
    "pregunta": "En un ciclo, una máquina térmica recibe 800 J del foco caliente y entrega 520 J al frío. ¿Puede entregar 350 J netos de trabajo en ese mismo ciclo si no hay otros intercambios?",
    "solucion": "No. Al volver al estado inicial, el trabajo neto disponible es 800−520=280 J. Para entregar 350 J tendría que haber otro aporte.",
    "variante": "Balance energético"
  },
  "thermo/entropy": {
    "pregunta": "Cuatro monedas distinguibles y equilibradas se lanzan una vez. ¿Es más frecuente obtener exactamente dos caras que cuatro caras aunque cada secuencia concreta sea igual de probable?",
    "solucion": "Sí. Hay seis maneras de escoger cuáles dos muestran cara y solo una con cuatro caras. El estado descrito solo por el número de caras agrupa cantidades distintas de configuraciones.",
    "variante": "Contar configuraciones"
  },
  "thermo/heatpumps": {
    "pregunta": "Una bomba de calor idealizada entrega 9 kJ a una habitación y consume 3 kJ eléctricos durante ese intervalo. ¿Qué energía procede del exterior?",
    "solucion": "El balance requiere 9−3=6 kJ absorbidos del exterior. El cociente entre calor entregado y trabajo es 3.",
    "variante": "Energía entregada"
  },
  "thermo/adiabatic": {
    "pregunta": "Se comprime deprisa un gas ideal en un recipiente aislado. ¿Puede calentarse aunque no le entre calor?",
    "solucion": "Sí. El exterior realiza trabajo sobre el gas. Al aumentar su energía interna sin intercambio de calor, aumenta su temperatura.",
    "variante": "Trabajo y temperatura"
  },
  "reactions/balancing": {
    "pregunta": "Un dibujo presenta dos moléculas H₂ y una O₂ antes de una reacción y una sola molécula H₂O después, sin otros productos. ¿Qué tendría que cambiar en el dibujo?",
    "solucion": "Antes hay cuatro átomos H y dos O. Una H₂O solo contiene dos H y un O. Deben dibujarse dos moléculas H₂O para conservar todos los átomos.",
    "variante": "Recuento de átomos"
  },
  "reactions/moles": {
    "pregunta": "Un material A tiene masa molar 20 g/mol y otro B 40 g/mol. ¿Qué muestras contienen igual número de entidades, 5 g de A y 10 g de B o masas iguales de ambos?",
    "solucion": "5 g de A y 10 g de B equivalen ambos a 0,25 mol. A igual masa, A tendría el doble de entidades que B.",
    "variante": "Masa y número de entidades"
  },
  "reactions/recipes": {
    "pregunta": "En un juego de fichas se forman paquetes AB₂. Con seis fichas A y nueve B, ¿cuántos paquetes completos se forman y qué queda?",
    "solucion": "Cada paquete usa dos B. Nueve B permiten cuatro paquetes completos, que consumen cuatro A y ocho B. Sobran dos A y una B.",
    "variante": "Reactivo sobrante"
  },
  "reactions/rates": {
    "pregunta": "En una simulación, la cantidad de producto pasa de 0 a 12 mmol en dos minutos y de 12 a 18 mmol en los dos minutos siguientes. ¿Es constante la rapidez media en esos intervalos?",
    "solucion": "En el primero se forman 6 mmol/min y en el segundo 3 mmol/min. La cantidad de producto sigue aumentando, pero la rapidez media se reduce a la mitad.",
    "variante": "Comparación de pendientes"
  },
  "reactions/heat": {
    "pregunta": "En una simulación térmicamente aislada del exterior, el sistema químico pierde 150 J durante un proceso y el agua que lo rodea solo intercambia energía con él. ¿Qué signo y cantidad corresponden al agua?",
    "solucion": "El agua gana 150 J. Las transferencias que cruzan el límite entre ambos tienen igual magnitud y signos opuestos.",
    "variante": "Signo del intercambio"
  },
  "reactions/catalysts": {
    "pregunta": "Dos recipientes idénticos empiezan en el mismo estado y llegan al mismo equilibrio. Uno contiene un catalizador que acelera ambos sentidos. ¿Qué diferencia esperarías al observarlos antes de llegar al equilibrio?",
    "solucion": "El catalizado puede acercarse al equilibrio antes. El catalizador cambia la vía y las velocidades, pero no desplaza por sí mismo la composición de equilibrio.",
    "variante": "Equilibrio y rapidez"
  },
  "reactions/equilibrium": {
    "pregunta": "En una simulación reversible, se forman ocho unidades de B por segundo y se consumen también ocho por segundo. ¿Significa la cantidad constante de B que se detuvo el intercambio?",
    "solucion": "No. La variación neta es cero porque las dos velocidades coinciden. Continúan ocurriendo conversiones en los dos sentidos.",
    "variante": "Equilibrio dinámico"
  },
  "reactions/ph": {
    "pregunta": "Dos disoluciones ideales tienen pH 4 y pH 6. ¿Cuál tiene mayor concentración de iones hidronio y por qué factor?",
    "solucion": "La de pH 4 tiene aproximadamente 10⁻⁴ frente a 10⁻⁶ mol/L. El cociente es 100. Dos unidades de pH representan dos factores de diez.",
    "variante": "Comparación logarítmica"
  },
  "bonding/valence": {
    "pregunta": "En un modelo de capas, un átomo neutro tiene distribuidos sus electrones como 2,8,2. ¿Cuántos electrones de valencia tiene y qué cambio sencillo lo deja con una capa exterior completa?",
    "solucion": "Tiene dos electrones en la última capa. Al perder esos dos, la capa externa que queda contiene ocho y se forma un ion de carga +2 en ese modelo.",
    "variante": "Electrones externos"
  },
  "bonding/ionic": {
    "pregunta": "Un cristal contiene iones de cargas +3 y −2. ¿Bastan un ion de cada clase para una unidad globalmente neutra? Si no, ¿cuál es la menor proporción entera?",
    "solucion": "Uno de cada deja carga +1. Dos iones +3 aportan +6 y tres iones −2 aportan −6. La proporción mínima es 2:3.",
    "variante": "Neutralidad global"
  },
  "bonding/covalent": {
    "pregunta": "Dos átomos de hidrógeno aportan un electrón cada uno al formar H₂. ¿Se convierten por eso en un ion positivo y uno negativo en el modelo covalente simétrico?",
    "solucion": "No. El enlace contiene un par compartido y los dos núcleos iguales lo atraen de forma equivalente. La molécula es neutra.",
    "variante": "Par compartido"
  },
  "bonding/multiple": {
    "pregunta": "Un esquema de N₂ muestra tres líneas entre los átomos. ¿Cuántos electrones de enlace representa y cuántos pares no compartidos quedan en total si hay diez electrones de valencia?",
    "solucion": "Tres líneas representan tres pares, seis electrones de enlace. Quedan cuatro electrones, dos pares no compartidos, uno por átomo en el esquema de Lewis.",
    "variante": "Contar pares"
  },
  "bonding/lewis": {
    "pregunta": "Una propuesta para H₂O dibuja dos enlaces simples y un solo par libre en el oxígeno. ¿Cuántos electrones de valencia faltan en el dibujo de la molécula neutra?",
    "solucion": "El total disponible es 6+1+1=8. Los dos enlaces representan cuatro electrones y el par libre otros dos. Faltan dos, que forman el segundo par libre del oxígeno.",
    "variante": "Comprobar el inventario"
  },
  "bonding/formal": {
    "pregunta": "Un nitrógeno con cinco electrones de valencia aparece con cuatro enlaces simples y ningún par libre. ¿Qué carga formal le corresponde?",
    "solucion": "En la cuenta formal se le asigna un electrón por cada enlace simple, cuatro en total. Cinco menos cuatro da +1.",
    "variante": "Carga asignada"
  },
  "bonding/resonance": {
    "pregunta": "Dos dibujos válidos de un mismo ion conservan las posiciones de los núcleos y cambian solo la colocación de un enlace múltiple y de la carga. ¿Muestran necesariamente que los átomos saltan de un lugar a otro?",
    "solucion": "No. Son formas de resonancia de la misma disposición nuclear. La distribución electrónica real puede estar deslocalizada y no requiere que los núcleos cambien de sitio.",
    "variante": "Interpretar dos dibujos"
  },
  "bonding/exceptions": {
    "pregunta": "Una especie neutra tiene once electrones de valencia en total. ¿Puede representarse usando únicamente pares completos de electrones, sin ningún electrón desapareado?",
    "solucion": "No. Cada par añade dos al recuento y una suma de pares siempre es par. Un total impar obliga a dejar al menos un electrón desapareado.",
    "variante": "Electrones impares"
  },
  "bonding/metallic": {
    "pregunta": "En el modelo metálico, capas de átomos pueden deslizarse sin que el sólido pierda inmediatamente toda su cohesión. ¿Qué papel cumple la distribución electrónica?",
    "solucion": "Los electrones deslocalizados pueden seguir uniendo el conjunto de núcleos iónicos al cambiar sus vecinos. Esa cohesión menos direccional ayuda a explicar la maleabilidad.",
    "variante": "Cambios de forma"
  },
  "shapes/domains": {
    "pregunta": "El carbono central de CO₂ presenta dos enlaces dobles y ningún par libre. ¿Cuántas regiones de densidad de enlace orientan su geometría y qué forma se espera?",
    "solucion": "Cada enlace doble cuenta como una sola dirección o región. Dos regiones se separan al máximo a 180°, dando una geometría lineal.",
    "variante": "Doble enlace como región"
  },
  "shapes/lone": {
    "pregunta": "Una especie tiene cuatro regiones electrónicas alrededor del átomo central, dos de enlace y dos pares libres. ¿Debes dibujar cuatro átomos vecinos para indicar la forma de la molécula?",
    "solucion": "No. Las cuatro regiones se distribuyen aproximadamente como un tetraedro, pero solo dos contienen vecinos. La forma que trazan los núcleos es angular.",
    "variante": "Forma electrónica y molecular"
  },
  "shapes/bigger": {
    "pregunta": "Cinco regiones de enlace se disponen en una bipirámide trigonal ideal. ¿Son intercambiables todos los lugares si se comparan los ángulos con las demás regiones?",
    "solucion": "No. Las dos posiciones axiales están a 180° entre sí y a 90° de las tres ecuatoriales. Entre posiciones ecuatoriales los ángulos son de 120°.",
    "variante": "Posiciones distintas"
  },
  "shapes/polar-bonds": {
    "pregunta": "En una molécula diatómica neutra, el átomo B atrae el par de enlace más intensamente que A. ¿En qué extremo esperas mayor densidad electrónica y qué clase de carga aparece?",
    "solucion": "La densidad se desplaza hacia B. B adquiere carga parcial negativa y A parcial positiva. Son cargas parciales, no necesariamente iones enteros.",
    "variante": "Electronegatividad"
  },
  "shapes/polar-molecules": {
    "pregunta": "Dos enlaces polares idénticos apuntan desde un átomo central hacia átomos iguales situados a 180°. ¿Implica la polaridad de los enlaces un dipolo molecular neto?",
    "solucion": "No en esta geometría simétrica. Los dos dipolos tienen igual magnitud y sentidos opuestos y su suma vectorial se anula.",
    "variante": "Simetría"
  },
  "shapes/hybrid": {
    "pregunta": "Un átomo central de carbono con tres regiones de enlace aproximadamente coplanares conserva un orbital p para un enlace π. ¿Qué modelo local de hibridación es compatible?",
    "solucion": "El modelo sp² combina un orbital s y dos p para tres direcciones coplanares. Queda un orbital p perpendicular al plano que puede formar el enlace π.",
    "variante": "Modelo de orbitales"
  },
  "shapes/sigma-pi": {
    "pregunta": "En H₂C=CH₂ hay cuatro enlaces C–H simples y un enlace C=C. ¿Cuántos enlaces sigma y pi hay en total?",
    "solucion": "Cada C–H aporta un sigma. El doble C=C aporta un sigma y un pi. Hay cinco sigma y un pi.",
    "variante": "Inventario de enlaces"
  },
  "shapes/mo": {
    "pregunta": "En un diagrama simplificado hay ocho electrones en orbitales enlazantes y cuatro en antienlazantes. Si se retira uno de un orbital antienlazante, ¿cómo cambia el orden de enlace?",
    "solucion": "Antes vale (8−4)/2=2. Al quedar tres antienlazantes pasa a (8−3)/2=2,5. En este modelo retirar ese electrón refuerza el enlace.",
    "variante": "Orden de enlace"
  }
};
