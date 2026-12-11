export const ciencia2 = {
  "units--temperature": {
    "pregunta": "Dos muestras están a 20 °C y a 40 °C. Un informe afirma que la segunda tiene el doble de temperatura absoluta. ¿Es correcto? ¿Cuál es la diferencia en kelvin?",
    "solucion": "En kelvin están a 293,15 K y 313,15 K. Su cociente es aproximadamente 1,068, lejos de 2. La diferencia es 20 K porque un grado Celsius y un kelvin tienen el mismo tamaño.",
    "variante": "Situación nueva"
  },
  "motion--free-fall": {
    "pregunta": "Una pelota sube verticalmente y pasa por una ventana a 6 m/s. Sin resistencia del aire y con g=10 m/s², ¿cuánto tarda en volver a pasar por la ventana y con qué velocidad?",
    "solucion": "Tarda 0,6 s en perder la rapidez ascendente. La bajada hasta la misma altura dura otros 0,6 s. Vuelve al cabo de 1,2 s con 6 m/s hacia abajo.",
    "variante": "Situación nueva"
  },
  "motion--relative": {
    "pregunta": "Una persona camina hacia el oeste a 2 m/s dentro de un tren que avanza al este a 8 m/s. Otra, en el andén, anda al este a 1 m/s. ¿Con qué velocidad ve moverse a la primera?",
    "solucion": "Respecto al suelo, la primera lleva 8−2=6 m/s hacia el este. Respecto a la segunda lleva 6−1=5 m/s hacia el este.",
    "variante": "Situación nueva"
  },
  "forces--inclines": {
    "pregunta": "Un bloque descansa sobre una tabla inclinada 30°. El coeficiente de rozamiento estático es 0,60. ¿Empezará a bajar por sí solo? Considera sen 30°=0,50 y cos 30°≈0,866.",
    "solucion": "Tirando cuesta abajo actúa 0,50mg. El rozamiento estático puede llegar a 0,60·0,866mg≈0,520mg. Puede equilibrar el peso paralelo, así que el bloque permanece en reposo. El valor real del rozamiento es 0,50mg.",
    "variante": "Situación nueva"
  },
  "machines--ramps": {
    "pregunta": "Un carrito pesa 240 N. Una rampa ideal mide 3 m a lo largo de la pendiente y salva 0,75 m de altura. ¿Qué magnitud debe tener la fuerza aplicada en paralelo a la rampa para subirlo sin cambiar su rapidez?",
    "solucion": "Gana 240·0,75=180 J de energía potencial. Sin pérdidas, la fuerza aporta esa energía durante 3 m. Vale 180/3=60 N.",
    "variante": "Situación nueva",
    "respuesta": 60,
    "unidad": "N"
  },
  "machines--wheel-axle": {
    "pregunta": "Una cuerda sostiene un cubo que tira con 72 N de un eje de radio 4 cm. Una manivela de radio 24 cm gira sin rozamiento. ¿Qué magnitud debe tener la fuerza aplicada perpendicularmente a la manivela en su extremo para mantener quieto el cubo?",
    "solucion": "El cubo ejerce un momento de 72·0,04=2,88 N·m. La mano debe producir el mismo momento en sentido contrario. A 0,24 m necesita 2,88/0,24=12 N.",
    "variante": "Situación nueva",
    "respuesta": 12,
    "unidad": "N"
  },
  "energy--friction-heat": {
    "pregunta": "Un trineo entra en un tramo horizontal con 150 J de energía cinética y sale con 90 J. Durante el trayecto una cuerda le aporta 20 J. Si el único otro intercambio es rozamiento, ¿cuánta energía se transforma en térmica?",
    "solucion": "Había 150 J y entran 20 J, es decir, 170 J disponibles. Quedan 90 J de movimiento. La diferencia de 80 J se convierte en energía térmica del trineo y la pista.",
    "variante": "Situación nueva",
    "respuesta": 80,
    "unidad": "J"
  },
  "materials--buckling": {
    "pregunta": "Dos columnas esbeltas ideales del mismo material y sección tienen extremos articulados y se mantienen en el régimen de pandeo elástico. Una mide 60 cm y otra 90 cm. ¿Qué fracción de la carga crítica de la corta soporta la larga antes de pandear?",
    "solucion": "Con las mismas condiciones de apoyo, rigidez y sección, la carga crítica es inversamente proporcional al cuadrado de la longitud. El cociente es (60/90)²=4/9.",
    "variante": "Situación nueva"
  },
  "materials--trusses": {
    "pregunta": "Un marco rectangular de cuatro varillas rígidas tiene un pasador en cada esquina. Al empujar una esquina cambia de forma sin que cambien las longitudes. ¿Qué única varilla podrías añadir para evitar ese movimiento en el plano?",
    "solucion": "Une dos esquinas opuestas. La diagonal divide el marco en dos triángulos con sus tres lados fijados. Para que el marco cambiara de forma tendría que cambiar la longitud de algún lado.",
    "variante": "Situación nueva"
  },
  "bodyphysics--heart": {
    "pregunta": "En un modelo de bomba circulatoria, el caudal es 80 mL/s y el aumento de presión es 12.000 Pa. ¿Qué potencia transmite al líquido?",
    "solucion": "80 mL/s son 0,000080 m³/s. Cada metro cúbico recibe 12.000 J de trabajo de presión. La potencia hidráulica es 12.000·0,000080=0,96 W.",
    "variante": "Situación nueva",
    "respuesta": 0.96,
    "unidad": "W"
  },
  "bodyphysics--levers": {
    "pregunta": "Un modelo de antebrazo horizontal sostiene una carga de 18 N a 30 cm del codo. Una cuerda vertical sujeta la barra a 3 cm del codo. Si la barra pesa muy poco, ¿qué tensión la mantiene quieta?",
    "solucion": "El momento de la carga es 18·0,30=5,4 N·m. Para equilibrarlo a solo 0,03 m del codo la cuerda necesita 5,4/0,03=180 N.",
    "variante": "Situación nueva"
  },
  "navigation--latitude": {
    "pregunta": "Dos observadores del hemisferio norte ven la estrella polar a 28° y 43° sobre horizontes despejados. Aproxima la Polar al polo celeste. ¿Quién está más al norte y cuánto difieren sus latitudes?",
    "solucion": "La altura angular del polo celeste norte coincide con la latitud norte local. El segundo observador está a unos 43° N y el primero a unos 28° N. La diferencia es 15° de latitud.",
    "variante": "Situación nueva"
  },
  "navigation--gps": {
    "pregunta": "El reloj de un receptor adelanta 3 microsegundos. En una medición de tiempo de vuelo de una señal satelital, ¿en cuánto se equivoca la distancia aparente y en qué sentido? Toma c=300.000 km/s.",
    "solucion": "La recepción parece ocurrir más tarde, por lo que se sobrestima el tiempo de vuelo. El exceso de distancia es 300.000·0,000003=0,9 km, es decir, 900 m.",
    "variante": "Situación nueva"
  },
  "waves--standing-waves": {
    "pregunta": "Una cuerda fija en ambos extremos mide 0,9 m. En un modo estacionario aparecen dos nodos interiores además de los extremos. Si las ondas avanzan a 120 m/s, ¿cuál es la frecuencia de este modo de vibración?",
    "solucion": "Los cuatro nodos delimitan tres medias ondas. Una longitud de onda mide 2·0,9/3=0,6 m. La frecuencia es 120/0,6=200 Hz.",
    "variante": "Situación nueva",
    "respuesta": 200,
    "unidad": "Hz"
  },
  "waves--coupled": {
    "pregunta": "Dos péndulos idénticos cuelgan de un soporte y están unidos por un muelle débil. Se suelta solo uno desde un pequeño ángulo. En cierto instante el primero casi se para y el segundo oscila mucho. ¿Dónde fue la energía si el rozamiento es despreciable?",
    "solucion": "El muelle realiza trabajo sobre ambos péndulos y transmite energía entre ellos. En ese instante gran parte está en el segundo péndulo, y el muelle también puede almacenar energía. La energía mecánica total se conserva y la transferencia puede invertirse.",
    "variante": "Situación nueva"
  },
  "oceanwaves--refraction": {
    "pregunta": "Una cresta llega oblicuamente a una zona poco profunda. Al pasar cambia su rapidez de 6 a 4 m/s y el periodo se mantiene en 2 s. ¿Qué pasa con su longitud de onda y hacia dónde gira la dirección de propagación?",
    "solucion": "La longitud de onda pasa de 6·2=12 m a 4·2=8 m. La parte de la cresta que entra primero se retrasa. La dirección de avance gira hacia la normal a la frontera con la zona menos profunda.",
    "variante": "Situación nueva"
  },
  "sound--doppler": {
    "pregunta": "Un altavoz en un carrito emite 510 Hz y se acerca en línea recta a un oyente quieto a 10 m/s. El sonido viaja a 340 m/s respecto al aire quieto. ¿Qué frecuencia percibe el oyente? Redondea a una décima de hercio.",
    "solucion": "Entre emisiones, la fuente avanza y acorta la separación entre frentes. Delante de ella la longitud de onda es (340−10)/510 m. El oyente recibe 340·510/330≈525,5 Hz.",
    "variante": "Situación nueva",
    "respuesta": 525.4545454545455,
    "unidad": "Hz",
    "tol": 0.05
  },
  "sound--ears": {
    "pregunta": "Un chasquido llega al oído derecho 0,30 milisegundos antes que al izquierdo. Si el sonido viaja a 340 m/s, ¿qué diferencia de recorridos corresponde a ese retraso y qué lado favorece la observación?",
    "solucion": "El trayecto hasta el oído izquierdo es más largo en 340·0,00030=0,102 m, unos 10 cm. En un espacio sin reflexiones y con la cabeza quieta, el adelanto del oído derecho sitúa la fuente hacia ese lado.",
    "variante": "Situación nueva"
  },
  "resonance--tuning": {
    "pregunta": "Un receptor sintoniza 900 kHz con cierta bobina y un condensador variable. Se conserva la bobina y se cuadruplica la capacidad. ¿Qué frecuencia selecciona ahora?",
    "solucion": "La frecuencia de resonancia es inversamente proporcional a la raíz cuadrada de la capacidad. Al cuadruplicarla se reduce a la mitad, hasta 450 kHz.",
    "variante": "Situación nueva",
    "respuesta": 450,
    "unidad": "kHz"
  },
  "resonance--coupled": {
    "pregunta": "Dos modos que contribuyen por igual al movimiento de un péndulo acoplado tienen frecuencias de 1,8 y 2,0 Hz. Parten en fase. ¿Cada cuánto reaparece un máximo de la envolvente de amplitud?",
    "solucion": "Las fases se separan a razón de 0,2 vueltas por segundo. Vuelven a alinearse tras una vuelta relativa completa, al cabo de 1/0,2=5 s. Esa es la separación entre máximos de amplitud.",
    "variante": "Situación nueva"
  },
  "earthquakes--interior": {
    "pregunta": "En un modelo de planeta, las ondas P atraviesan una capa interna y las S directas desaparecen al llegar a ella. ¿Qué estado de esa capa concuerda con ambas observaciones y por qué?",
    "solucion": "Una capa líquida permite compresiones y por ello transmite ondas P. Un líquido carece de rigidez estática al esfuerzo cortante y no transmite ondas S de volumen como un sólido. Ambas observaciones son compatibles con un interior líquido.",
    "variante": "Situación nueva"
  },
  "electrostatics--superposition": {
    "pregunta": "Dos cargas positivas están en una línea. La izquierda vale +4q y la derecha +q. ¿En qué punto entre ellas se anula el campo si las separan 9 cm?",
    "solucion": "Los campos apuntan en sentidos opuestos entre las cargas. Para igualar sus magnitudes, la distancia a +4q debe ser el doble de la distancia a +q. Las dos distancias suman 9 cm, así que el punto está a 6 cm de la izquierda y 3 cm de la derecha.",
    "variante": "Situación nueva"
  },
  "electricity--series": {
    "pregunta": "Una pila ideal de 12 V alimenta en serie dos resistencias de 10 y 30 Ω. ¿Qué marcaría un voltímetro ideal entre los extremos de la de 10 Ω?",
    "solucion": "La corriente del único camino es 12/(10+30)=0,30 A. La caída en la resistencia de 10 Ω es 0,30·10=3 V. Los 9 V restantes caen en la otra.",
    "variante": "Situación nueva"
  },
  "rc--uses": {
    "pregunta": "Una pequeña lámpara consume una corriente aproximadamente constante de 2 mA durante los 5 ms entre dos recargas de un condensador de 50 µF. ¿Cuánto baja la tensión del condensador en ese intervalo?",
    "solucion": "La carga entregada es 0,002·0,005=0,000010 C. El cambio de tensión tiene magnitud ΔQ/C=10 µC/50 µF=0,20 V. La tensión disminuye porque el condensador se descarga.",
    "variante": "Situación nueva",
    "respuesta": 0.2,
    "unidad": "V"
  },
  "rc--timer": {
    "pregunta": "Un temporizador conmuta cuando el condensador alcanza dos tercios de la alimentación y se rearma al bajar de un tercio. Se alimenta con 9 V. Durante la carga pasa de 4 a 5,5 V y luego a 6,1 V. ¿Entre qué dos lecturas del condensador conmuta por primera vez durante esa carga?",
    "solucion": "Los umbrales son 3 y 6 V. Entre 4 y 5,5 V aún está por debajo del superior. Al pasar de 5,5 a 6,1 V cruza los 6 V y conmuta. Bajar a 5,5 V por sí solo no alcanza el umbral de rearme.",
    "variante": "Situación nueva"
  },
  "control--gain": {
    "pregunta": "Un controlador recibe la temperatura con retraso. Cuando ordena calentar más, el aula ya está superando el objetivo. Después ocurre lo contrario y las oscilaciones crecen. ¿Qué cambio probarías y qué observarías para evaluarlo?",
    "solucion": "Reducir la ganancia hace menos intensas las correcciones basadas en un error antiguo. También serviría reducir el retraso real. Tras un mismo cambio de consigna, compara el sobrepaso y si los máximos sucesivos se acercan al valor deseado.",
    "variante": "Situación nueva"
  },
  "control--balance": {
    "pregunta": "Una regla vertical sobre un carrito empieza a caer hacia la derecha. Un motor solo puede acelerar el carrito en horizontal. ¿Hacia qué lado debe comenzar a acelerar para recuperar la vertical?",
    "solucion": "Hacia la derecha, para desplazar el apoyo bajo el centro de masa que cae en esa dirección. Luego necesita moderar la corrección según el ángulo y la velocidad de inclinación para evitar una caída al otro lado.",
    "variante": "Situación nueva"
  },
  "circular--artificial-gravity": {
    "pregunta": "Dos cubiertas de una estación giratoria están a 40 y 90 m del eje y completan una vuelta en el mismo tiempo. Si en la interior se miden 2 m/s² de aceleración centrípeta, ¿cuánto se mide en la exterior?",
    "solucion": "Ambas tienen la misma velocidad angular. La aceleración es proporcional al radio, así que en la exterior vale 2·90/40=4,5 m/s². El suelo suministra esa aceleración a una persona que gira con la estación.",
    "variante": "Situación nueva",
    "respuesta": 4.5,
    "unidad": "m/s²"
  },
  "gravity--kepler": {
    "pregunta": "Dos planetas de masa despreciable orbitan la misma estrella. Uno tiene semieje mayor de 1 unidad y periodo de 2 años. El otro tiene semieje mayor de 4 unidades. ¿Qué periodo tiene?",
    "solucion": "Para la misma estrella, el cubo del semieje mayor es proporcional al cuadrado del periodo. El periodo se multiplica por la raíz cuadrada de 4³, es decir, por 8. El nuevo periodo es 16 años.",
    "variante": "Situación nueva"
  },
  "tides--tidalforce": {
    "pregunta": "Dos lunas idénticas están a distancias d y 2d de sendos planetas idénticos. Los radios planetarios son mucho menores que d. ¿Qué fracción del efecto de marea de la luna cercana produce la lejana?",
    "solucion": "La marea depende de la diferencia de la atracción entre zonas del planeta. En esta aproximación escala como 1/d³. Duplicar la distancia deja (1/2)³=1/8 del efecto.",
    "variante": "Situación nueva"
  },
  "planets--round": {
    "pregunta": "Dos cuerpos rocosos de composición parecida giran despacio. Uno tiene forma irregular y mide unos pocos kilómetros. El otro mide miles y se aproxima a una esfera. ¿Qué equilibrio de fuerzas explica la diferencia?",
    "solucion": "En el pequeño, la resistencia de la roca puede sostener grandes desviaciones de la forma de equilibrio. En el grande, la autogravedad produce esfuerzos mayores y el material puede deformarse a largo plazo hasta acercarse a una superficie de equilibrio casi esférica.",
    "variante": "Situación nueva"
  },
  "momentum--bouncy": {
    "pregunta": "Dos carritos idénticos chocan elásticamente en una pista horizontal. Antes del choque uno viaja hacia el este a 3 m/s y el otro hacia el oeste a 1 m/s. ¿Qué velocidades tendrán después del choque frontal?",
    "solucion": "En un choque elástico frontal de masas iguales que interactúan, intercambian velocidades. El primero sale a 1 m/s hacia el oeste y el segundo a 3 m/s hacia el este. La suma de velocidades y la de sus cuadrados se conservan.",
    "variante": "Situación nueva"
  },
  "momentum--stacked": {
    "pregunta": "En una simulación ideal, una pelota muy pesada acaba de rebotar y sube a 2 m/s cuando choca elásticamente con una muy ligera que aún baja a 2 m/s. ¿Con qué rapidez aproximada sale la pelota ligera, en el marco del suelo?",
    "solucion": "En el marco de la pesada, la ligera llega hacia abajo a 4 m/s. Al rebotar elásticamente sobre una masa mucho mayor, invierte esa velocidad relativa. Al volver al marco del suelo suma 2 m/s hacia arriba y sale a unos 6 m/s.",
    "variante": "Situación nueva"
  },
  "rockets--staging": {
    "pregunta": "Una sonda espacial ya ha agotado por completo un módulo que solo contiene un depósito vacío. En el modelo ideal, la separación no empuja a la sonda. ¿Gana rapidez en el instante de soltarlo? ¿Por qué puede ayudar en maniobras posteriores?",
    "solucion": "Soltarlo sin impulso relativo no produce un salto de velocidad. En una maniobra posterior el mismo empuje actúa sobre menos masa y produce más aceleración. El beneficio surge durante el empuje posterior.",
    "variante": "Situación nueva"
  },
  "rockets--reentry": {
    "pregunta": "Dos cápsulas escolares simuladas de igual masa entran en la atmósfera con velocidades v y 2v. ¿Cuál empieza con más energía cinética y qué relación guardan sus energías?",
    "solucion": "La energía cinética es mv²/2. Al duplicar solo la velocidad se cuadruplica. La cápsula rápida debe perder cuatro veces la energía cinética inicial de la lenta para acabar en reposo en el mismo marco.",
    "variante": "Situación nueva"
  },
  "light--lenses": {
    "pregunta": "Un objeto está a 30 cm de una lente delgada convergente de distancia focal 10 cm. ¿Dónde se forma su imagen y cómo se compara en tamaño y orientación con el objeto?",
    "solucion": "La potencia óptica exige 1/s′=1/10−1/30=1/15 en cm⁻¹. La imagen real se forma a 15 cm del otro lado. El aumento es −15/30=−1/2: invertida y de la mitad del tamaño.",
    "variante": "Situación nueva"
  },
  "light--polarisation": {
    "pregunta": "Una luz no polarizada de intensidad 80 W/m² atraviesa dos láminas polarizadoras lineales ideales. El segundo está a 60° respecto al primero. ¿Qué intensidad sale de ambos?",
    "solucion": "El primero transmite la mitad, 40. Para el segundo la luz ya está polarizada. Transmite la fracción cos²60°=1/4, así que salen 10 en las mismas unidades de intensidad.",
    "variante": "Situación nueva",
    "respuesta": 10,
    "unidad": "W/m²"
  },
  "waveoptics--interferometers": {
    "pregunta": "En un interferómetro de Michelson, al mover un espejo pasan cinco franjas completas por una referencia. La luz tiene longitud de onda 600 nm en aire. ¿Cuánto se desplazó el espejo?",
    "solucion": "Cinco franjas corresponden a un cambio de camino óptico de 5·600=3000 nm. La luz recorre la distancia al espejo de ida y vuelta. El espejo se desplazó 1500 nm, o 1,5 µm.",
    "variante": "Situación nueva",
    "respuesta": 1500,
    "unidad": "nm"
  },
  "waveoptics--newton-rings": {
    "pregunta": "Una lente convexa toca una placa de vidrio. Se observan por reflexión anillos oscuros con luz monocromática. En dos anillos oscuros consecutivos la película de aire difiere en 250 nm de espesor. ¿Qué longitud de onda tiene la luz en aire cerca de incidencia normal?",
    "solucion": "Al aumentar el espesor, el camino de ida y vuelta aumenta el doble. Entre mínimos consecutivos debe cambiar en una longitud de onda. Resulta λ=2·250=500 nm.",
    "variante": "Situación nueva",
    "respuesta": 500,
    "unidad": "nm"
  },
  "telescopes--interferometry": {
    "pregunta": "Dos redes de radiotelescopios observan con la misma longitud de onda. La separación máxima proyectada de una es 300 km y la de otra 900 km. ¿Cuál distingue separaciones angulares menores y en qué proporción ideal?",
    "solucion": "La escala angular resoluble es aproximadamente λ/B, con B la separación proyectada. La red de 900 km puede distinguir detalles de un tercio del ángulo de la de 300 km. La sensibilidad y el muestreo también importan para formar una imagen real.",
    "variante": "Situación nueva"
  },
  "fluids--torricelli": {
    "pregunta": "Dos depósitos abiertos contienen agua y descargan al aire. Un orificio pequeño está 20 cm bajo el nivel libre de uno y otro idéntico está 80 cm bajo el nivel del segundo. En el modelo ideal, ¿cómo se comparan las velocidades de salida?",
    "solucion": "La energía potencial por unidad de masa gd pasa a energía cinética v²/2. Al cuadruplicar la profundidad se duplica la velocidad. El segundo chorro sale al doble de rapidez.",
    "variante": "Situación nueva"
  },
  "flight--terminal": {
    "pregunta": "Dos cápsulas caen verticalmente con el mismo paracaídas abierto y en el mismo aire. Una tiene masa m y la otra 2m. Suponiendo el mismo coeficiente de proporcionalidad entre el arrastre y el cuadrado de la velocidad en ambos casos, ¿cuál tiene mayor rapidez terminal y cuánto mayor?",
    "solucion": "A velocidad terminal el arrastre iguala al peso. Duplicar el peso exige duplicar el arrastre. Como este crece con v², la cápsula más pesada alcanza √2 veces la rapidez de la ligera.",
    "variante": "Situación nueva"
  },
  "flight--hover": {
    "pregunta": "Dos rotores ideales sostienen por separado la misma carga en aire en calma. Uno barre un disco de área A y el otro de área 4A. ¿Cuál necesita menor potencia ideal y en qué proporción?",
    "solucion": "Con el mismo empuje y densidad, la potencia ideal en vuelo estacionario varía como 1/√A. El disco mayor necesita la mitad de potencia. Acelera una mayor cantidad de aire con un cambio menor de velocidad.",
    "variante": "Situación nueva"
  },
  "viscous--reynolds": {
    "pregunta": "Una maqueta sumergida mide la cuarta parte que el original. Se prueba en el mismo fluido a igual temperatura. ¿A qué velocidad debería moverse para igualar el número de Reynolds del original?",
    "solucion": "Densidad y viscosidad son iguales en ambas pruebas. Para conservar Re debe mantenerse el producto velocidad por longitud. Una longitud cuatro veces menor exige una velocidad cuatro veces mayor.",
    "variante": "Situación nueva"
  },
  "viscous--strange": {
    "pregunta": "Para un líquido a temperatura fija, un aparato mide tensiones de cizalla de 3 y 15 Pa a tasas de cizalla de 2 y 5 s⁻¹, respectivamente. ¿Qué sugieren ambas medidas sobre su viscosidad aparente?",
    "solucion": "La viscosidad aparente es tensión dividida por tasa. Los valores son 1,5 y 3 Pa·s. Aumenta al aumentar la tasa en estas dos mediciones, comportamiento compatible con espesamiento por cizalla.",
    "variante": "Situación nueva"
  },
  "thermo--engines": {
    "pregunta": "Un motor completa un ciclo, recibe 900 J de un foco caliente y entrega 630 J a uno frío. ¿Cuánto trabajo neto produce y qué rendimiento tiene?",
    "solucion": "Tras un ciclo la energía interna vuelve al valor inicial. Quedan 900−630=270 J para trabajo neto. El rendimiento es el trabajo dividido por el calor recibido: 270/900=0,30, es decir, 30 %.",
    "variante": "Situación nueva"
  },
  "reactions--recipes": {
    "pregunta": "Un modelo de partículas representa la reacción 2A+B→A₂B. Hay 11 fichas A y 8 fichas B y no entran más. ¿Cuántas moléculas completas se forman como máximo y qué queda?",
    "solucion": "Cada producto necesita dos A, por lo que 11 A permiten solo cinco productos. Estos consumen 10 A y 5 B. Quedan una A y tres B, con las que no puede formarse otro producto.",
    "variante": "Situación nueva"
  },
  "reactions--catalysts": {
    "pregunta": "En un diagrama los reactivos están a 50 kJ/mol, los productos a 20 y el máximo de la ruta habitual a 130. Otra ruta catalizada tiene máximo a 90. ¿Qué magnitudes cambian para la reacción directa?",
    "solucion": "La barrera pasa de 130−50=80 a 90−50=40 kJ/mol. El cambio entre extremos sigue siendo 20−50=−30 kJ/mol. El catalizador cambia la ruta disponible y mantiene la diferencia energética entre reactivos y productos.",
    "variante": "Situación nueva"
  },
  "bonding--valence": {
    "pregunta": "Un átomo neutro tiene electrones por capas repartidos como 2,8,7. ¿Cuántos electrones de valencia tiene y qué carga tendría al completar la última capa recibiendo un electrón?",
    "solucion": "La capa más externa contiene siete electrones. Recibir uno completa ocho y añade una carga elemental negativa sin modificar los protones. El ion tiene carga −1.",
    "variante": "Situación nueva"
  },
  "bonding--lewis": {
    "pregunta": "El ion carbonato CO₃²⁻ contiene un C central unido a tres O. Da una estructura de Lewis que cumpla los octetos y explica por qué no identifica un único oxígeno especial. C aporta 4 electrones de valencia y O aporta 6.",
    "solucion": "Hay 4+18+2=24 electrones. Dibuja un enlace doble y dos simples, completa dos pares libres en el O con doble y tres en cada O con simple. Las cargas formales son −1 en cada O con simple y cero en los otros átomos. Hay tres estructuras equivalentes al cambiar la posición del doble enlace.",
    "variante": "Situación nueva"
  },
  "bonding--metallic": {
    "pregunta": "Un cristal metálico se deforma cuando una capa de átomos se desliza sobre otra y continúa conduciendo corriente. ¿Qué modelo de enlace explica juntas esas observaciones?",
    "solucion": "Los electrones de valencia pueden estar deslocalizados por todo el sólido y transportar carga. La atracción entre esos electrones y los centros positivos persiste tras el deslizamiento: no exige que cada átomo conserve los mismos vecinos en enlaces dirigidos.",
    "variante": "Situación nueva"
  },
  "shapes--bigger": {
    "pregunta": "Un átomo central tiene cuatro enlaces simples y dos pares libres. Los seis dominios adoptan una disposición octaédrica. ¿Dónde quedan los pares libres para separarse lo máximo posible y qué figura forman los cuatro átomos enlazados?",
    "solucion": "Los dos pares libres ocupan posiciones opuestas a 180°. Las otras cuatro posiciones quedan en un mismo plano como vértices de un cuadrado. La geometría molecular es cuadrada plana.",
    "variante": "Situación nueva"
  },
  "shapes--sigma-pi": {
    "pregunta": "En H–C≡C–H, ¿cuántos enlaces sigma y pi hay en total y qué papel desempeña el enlace triple en ese recuento?",
    "solucion": "Cada unión entre dos núcleos contiene un enlace sigma. Hay uno en cada unión C–H y uno en C–C, tres en total. El triple enlace contiene además dos enlaces pi, así que hay dos pi.",
    "variante": "Situación nueva"
  },
  "imf--hbonds": {
    "pregunta": "El etanol CH₃CH₂OH y el éter dimetílico CH₃OCH₃ tienen la misma fórmula molecular. ¿En cuál pueden las moléculas puras formar entre sí puentes de hidrógeno con un grupo O–H donante?",
    "solucion": "Solo el etanol tiene H unido directamente a O. Ese H puede interactuar con un par libre del O de otra molécula de etanol. El éter tiene pares libres que pueden aceptar puentes de otro donante, pero sus H están unidos a carbono.",
    "variante": "Situación nueva"
  },
  "imf--dissolving": {
    "pregunta": "Una sustancia X es prácticamente apolar y otra, Y, es una sal iónica. Dispones de agua y de un líquido apolar. ¿En cuál esperarías mejor solvatación de cada una y qué interacción favorece a la sal?",
    "solucion": "Como predicción cualitativa, X suele mezclarse mejor con el disolvente apolar. El agua puede orientar su extremo parcialmente negativo hacia cationes y el positivo hacia aniones. Esa interacción ion–dipolo favorece a Y, aunque la solubilidad final también depende de su red cristalina.",
    "variante": "Situación nueva"
  },
  "imf--distillation": {
    "pregunta": "Una mezcla líquida tiene 40 % molar de A. El vapor en equilibrio contiene 65 % molar de A. Si recoges y condensas totalmente una pequeña muestra de ese vapor, ¿qué composición esperas y qué componente es más volátil bajo esas condiciones?",
    "solucion": "Condensar toda la muestra conserva su composición de 65 % molar de A. Como el vapor está enriquecido en A respecto al líquido original, A es el componente más volátil a esa composición.",
    "variante": "Situación nueva"
  },
  "thermochem--hess": {
    "pregunta": "Se conocen A→B con ΔH=+18 kJ/mol y C→B con ΔH=−7 kJ/mol. ¿Qué ΔH corresponde a convertir un mol de A en C?",
    "solucion": "El primer paso de A a B aporta +18. Para pasar de B a C invierte la segunda reacción y cambia su signo, de modo que aporta +7. Se cancela B al sumar y queda +25 kJ/mol para A→C.",
    "variante": "Situación nueva"
  },
  "thermochem--gibbs": {
    "pregunta": "A presión constante un proceso tiene ΔH=+24 kJ/mol y ΔS=+80 J/(mol·K). Toma ambos valores como constantes en el intervalo estudiado. ¿A qué lado de 300 K resulta favorable el sentido directo?",
    "solucion": "Expresa ΔS como 0,080 kJ/(mol·K). El cambio de energía libre es 24−0,080T. Se anula a 300 K y resulta negativo por encima. El signo favorable no indica por sí solo cuán rápidamente ocurre.",
    "variante": "Situación nueva"
  },
  "equilibrium--k": {
    "pregunta": "Para A(g)⇌2B(g), una mezcla en equilibrio tiene concentraciones de 0,40 mol/L de A y 0,20 mol/L de B. Otra mezcla tiene 0,40 y 0,10 mol/L a igual temperatura. ¿En qué sentido evolucionará al principio la segunda?",
    "solucion": "Con la misma convención de concentraciones, en equilibrio K=(0,20)²/0,40=0,10. Para la segunda mezcla Q=(0,10)²/0,40=0,025. Al ser Q menor que K, la reacción neta produce B hasta acercarse al equilibrio.",
    "variante": "Situación nueva"
  },
  "equilibrium--haber": {
    "pregunta": "En un modelo cerrado N₂(g)+3H₂(g)⇌2NH₃(g), se comprime la mezcla en equilibrio a temperatura constante. ¿Qué lado resulta favorecido y cambia la constante de equilibrio?",
    "solucion": "El lado de los productos tiene dos moles gaseosos por cada cuatro de reactivos en las proporciones de la reacción. La compresión favorece la formación de amoníaco. La constante solo depende de la temperatura en este modelo, por lo que no cambia.",
    "variante": "Situación nueva"
  },
  "acids--strength": {
    "pregunta": "Dos disoluciones ideales de ácidos monopróticos tienen ambas concentración inicial 0,010 mol/L. El ácido A se ioniza casi por completo y B solo en un 2 %. Desprecia la autoionización del agua. ¿Cuál tiene menor pH y por qué?",
    "solucion": "A produce aproximadamente 0,010 mol/L de H₃O⁺. B produce 0,02·0,010=0,00020 mol/L. La mayor concentración de H₃O⁺ en A da menor pH, aunque el número inicial de moles de ácido por litro era el mismo.",
    "variante": "Situación nueva"
  },
  "acids--capacity": {
    "pregunta": "Un tampón ideal contiene 6 mmol de HA y 2 mmol de A⁻. Se añaden 3 mmol de H⁺. ¿Basta la reserva de base conjugada para absorber esa adición?",
    "solucion": "Cada mmol de A⁻ consume un mmol de H⁺ al formar HA. Los 2 mmol disponibles neutralizan solo 2 de los 3 añadidos. Se agota A⁻ y queda 1 mmol de ácido fuerte en exceso en el balance estequiométrico.",
    "variante": "Situación nueva"
  },
  "acids--amino": {
    "pregunta": "Una molécula tiene un grupo carboxilo con pKa 2 y un grupo amonio con pKa 9 y ningún otro grupo ionizable. A pH 6, ¿qué formas predominan y cuál es su carga neta?",
    "solucion": "El pH está por encima de 2: predomina COO⁻. Está por debajo de 9: predomina NH₃⁺. Las cargas −1 y +1 se compensan. La especie mayoritaria es un ion dipolar de carga neta cero.",
    "variante": "Situación nueva"
  },
  "electrochem--cells": {
    "pregunta": "En una pila espontánea ideal, en un electrodo ocurre Zn→Zn²⁺+2e⁻ y en otro Cu²⁺+2e⁻→Cu. ¿Hacia dónde fluyen los electrones por el hilo y qué electrodo gana metal?",
    "solucion": "El zinc libera electrones al oxidarse en el ánodo. Viajan por el hilo al electrodo de cobre, donde Cu²⁺ los recibe y se deposita como cobre metálico. El electrodo de cobre gana metal.",
    "variante": "Situación nueva"
  },
  "electrochem--electrolysis": {
    "pregunta": "En un modelo ideal de electrólisis, 0,30 mol de electrones llegan al cátodo y el único proceso es M³⁺+3e⁻→M. ¿Cuántos moles de M se depositan y qué aporta la fuente externa?",
    "solucion": "Se necesitan tres moles de electrones por mol de metal. Se depositan 0,30/3=0,10 mol. La fuente aporta energía eléctrica para mantener la reacción en el sentido impuesto.",
    "variante": "Situación nueva"
  },
  "electrochem--fuelcells": {
    "pregunta": "Una pila de combustible entrega 0,70 V durante el paso de 200 C de carga. Para esa misma transformación se podrían obtener reversiblemente 1,20 V. ¿Qué energía eléctrica entrega realmente y qué fracción del máximo representa?",
    "solucion": "La energía entregada es tensión por carga: 0,70·200=140 J. El máximo reversible sería 1,20·200=240 J. La fracción es 140/240≈0,583, es decir, cerca del 58 %.",
    "variante": "Situación nueva"
  },
  "organic--benzene": {
    "pregunta": "Un dibujo del benceno alterna enlaces C–C simples y dobles. Una medición encuentra seis distancias C–C iguales. ¿Cómo concilias el dibujo con el resultado experimental?",
    "solucion": "Los dibujos alternantes son estructuras de resonancia. En la molécula los electrones pi están deslocalizados por el anillo y los seis enlaces son equivalentes, con longitudes intermedias. No hacen falta seis distancias que cambien entre valores simples y dobles.",
    "variante": "Situación nueva"
  },
  "colour--conjugation": {
    "pregunta": "Dos colorantes semejantes difieren sobre todo en que la conjugación de B se extiende por una cadena mayor. Si disminuye la separación energética de su transición principal, ¿se desplaza su absorción hacia longitudes de onda mayores o menores?",
    "solucion": "La energía del fotón es hc/λ. Una separación menor requiere un fotón de menor energía, lo que corresponde a una longitud de onda mayor. Eso describe el desplazamiento de la absorción; el color observado depende de la luz restante.",
    "variante": "Situación nueva"
  },
  "colour--glow": {
    "pregunta": "Un pigmento fluorescente absorbe a 400 nm y emite a 500 nm. Si se emite un fotón por cada fotón absorbido, ¿qué fracción de la energía del fotón original sale como luz fluorescente?",
    "solucion": "La energía es inversamente proporcional a la longitud de onda. La fracción es (1/500)/(1/400)=400/500=0,80. El 20 % restante puede pasar a vibraciones y después al entorno.",
    "variante": "Situación nueva"
  },
  "biochem--folding": {
    "pregunta": "Una proteína soluble en agua tiene un grupo de cadenas laterales apolares ocultas en su interior. Al desplegarse, esas cadenas quedan expuestas. ¿Qué observación física explicaría que varias moléculas desplegadas tiendan a agruparse?",
    "solucion": "Al juntarse las zonas apolares disminuye la superficie apolar expuesta al agua. El efecto hidrófobo puede favorecer esa agregación. Un agregado de proteínas desplegadas no tiene por qué recuperar la forma funcional.",
    "variante": "Situación nueva"
  },
  "biochem--membranes": {
    "pregunta": "Una vesícula de fosfolípidos está en agua y contiene agua en su interior. ¿Hacia dónde miran las cabezas polares y las colas en cada una de las dos capas?",
    "solucion": "Las cabezas exteriores miran al agua de fuera y las interiores al agua de la cavidad. Las colas apolares de ambas capas se enfrentan en el centro de la membrana. Así las dos superficies expuestas al agua son polares.",
    "variante": "Situación nueva"
  },
  "heat--glow": {
    "pregunta": "Dos emisores ideales de cuerpo negro tienen la misma área y están a 600 y 900 K. ¿Cuál emite más potencia total y cuál tiene el máximo de emisión a menor longitud de onda?",
    "solucion": "La potencia por área crece con T⁴, por lo que el de 900 K emite (900/600)⁴=5,0625 veces más. La longitud de onda del máximo decrece como 1/T y en el más caliente vale dos tercios de la del más frío.",
    "variante": "Situación nueva"
  },
  "climate--budget": {
    "pregunta": "En un modelo ilustrativo, cada 1.000 Gt adicionales de CO₂ producen 0,45 °C de calentamiento. Dos planes futuros emiten en total 300 y 500 Gt. ¿Qué diferencia de calentamiento acumulado predice ese modelo?",
    "solucion": "El segundo añade 200 Gt más que el primero. Bajo la relación dada, la diferencia es 200·0,45/1000=0,09 °C. La estimación compara los totales y depende de la relación lineal supuesta.",
    "variante": "Situación nueva"
  },
  "exoplanets--habitable": {
    "pregunta": "Una estrella emite nueve veces la luminosidad del Sol. ¿A qué distancia recibiría un planeta el mismo flujo que recibe la Tierra a 1 unidad astronómica y qué permite concluir ese dato sobre su superficie?",
    "solucion": "El flujo cambia como luminosidad dividida entre distancia al cuadrado. Para compensar el factor 9 hace falta una distancia tres veces mayor, 3 unidades astronómicas. El flujo solo no determina la temperatura superficial: también importan atmósfera y reflectividad.",
    "variante": "Situación nueva"
  },
  "exoplanets--microlensing": {
    "pregunta": "Una estrella de fondo se ilumina temporalmente mientras otra estrella cruza cerca de su línea de visión. Sobre el aumento suave aparece una breve desviación adicional, sin que se detecte luz de un planeta. ¿Cómo puede intervenir un planeta en esta señal?",
    "solucion": "La gravedad de la estrella delantera desvía y concentra la luz de la estrella de fondo. Un planeta junto a la lente puede alterar brevemente esa amplificación. Se comparan modelos de la curva de brillo para distinguirlo de otras causas; no hace falta que el planeta emita luz detectable.",
    "variante": "Situación nueva"
  },
  "magnetism--currents-fields": {
    "pregunta": "Dos hilos rectos largos y paralelos llevan corrientes iguales en sentidos contrarios. Observas el punto justo entre ellos. ¿Se anulan allí sus campos magnéticos o se refuerzan?",
    "solucion": "Al estar a igual distancia los campos tienen igual magnitud. La regla de la mano derecha alrededor de cada hilo da el mismo sentido de campo en el punto intermedio cuando las corrientes son opuestas. Allí se suman.",
    "variante": "Situación nueva"
  },
  "magnetism--steering": {
    "pregunta": "En un campo magnético uniforme, dos partículas con igual masa y carga entran perpendicularmente con velocidades v y 3v. Ignora otras fuerzas. ¿Qué trayectoria tiene mayor radio y cuál tarda más en dar una vuelta en el régimen no relativista?",
    "solucion": "La fuerza magnética da el giro y resulta r=mv/(abs(q)B). La segunda tiene radio triple. El tiempo 2πr/v es igual para ambas porque el recorrido y la rapidez se triplican.",
    "variante": "Situación nueva"
  },
  "grid--balance": {
    "pregunta": "En una red aislada la demanda es de 120 MW y la generación de 110 MW durante 30 segundos. Si una batería cubre por sí sola el déficit, ¿qué potencia y qué energía debe entregar?",
    "solucion": "Debe suministrar 10 MW durante todo el intervalo. La energía es 10 MW·30 s=300 MJ, equivalentes a 0,0833 MWh. Una batería necesita cumplir ambas condiciones, potencia y energía disponible.",
    "variante": "Situación nueva"
  },
  "grid--frequency": {
    "pregunta": "En dos redes aisladas de 50 Hz se pierde la misma fracción de generación. La red A tiene el doble de energía cinética rotatoria por unidad de potencia que B. Antes de que actúen los controles, ¿qué red reduce más deprisa su frecuencia?",
    "solucion": "La energía que falta inicialmente sale de la rotación. Una mayor reserva de energía cinética hace menor el descenso inicial de frecuencia para el mismo déficit relativo. La red B empieza a caer aproximadamente el doble de rápido en este modelo.",
    "variante": "Situación nueva"
  },
  "emwaves--polarisation": {
    "pregunta": "Una onda de radio viaja de oeste a este y su campo eléctrico oscila en vertical. ¿Puede el campo magnético oscilar también en vertical en una onda plana en el vacío?",
    "solucion": "No. El campo magnético es perpendicular tanto al eléctrico como a la propagación. Debe oscilar en dirección horizontal norte–sur, con el sentido instantáneo que haga apuntar el flujo de energía hacia el este.",
    "variante": "Situación nueva"
  },
  "emwaves--radio": {
    "pregunta": "En un registro, la altura de una portadora de radio permanece casi constante y la separación entre sus máximos varía al ritmo de una nota. ¿Qué tipo de modulación es compatible con esa señal y qué magnitud sigue la nota?",
    "solucion": "Una separación variable entre máximos significa que varía el periodo instantáneo y, con él, la frecuencia. Es compatible con FM. En una AM ideal sería la amplitud de la portadora la que seguiría la señal de audio.",
    "variante": "Situación nueva"
  },
  "semiconductors--doping": {
    "pregunta": "Un cristal de silicio incorpora unos pocos átomos sustituyentes con cinco electrones de valencia. El conjunto sigue siendo eléctricamente neutro. ¿Cómo puede aumentar la cantidad de electrones móviles sin violar esa neutralidad?",
    "solucion": "Cuatro electrones del dopante pueden contribuir a los enlaces con los vecinos. El quinto puede liberarse con poca energía. Queda un donante fijo con carga positiva que compensa al electrón móvil. El material es de tipo n.",
    "variante": "Situación nueva"
  },
  "semiconductors--solar": {
    "pregunta": "Una célula solar de área 0,020 m² recibe 800 W/m² y bajo carga entrega 0,50 V a 4,0 A. ¿Qué fracción de la potencia luminosa se convierte en potencia eléctrica útil?",
    "solucion": "La potencia incidente es 800·0,020=16 W. La salida eléctrica es 0,50·4,0=2,0 W. La fracción es 2/16=0,125: un 12,5 % en esas condiciones.",
    "variante": "Situación nueva"
  },
  "rotation--angular-momentum": {
    "pregunta": "Un patinador gira a 1,5 vueltas por segundo. Al acercar los brazos reduce su momento de inercia de 4,0 a 2,5 kg·m². Sin momento externo apreciable, ¿qué frecuencia alcanza y de dónde sale el cambio de energía cinética?",
    "solucion": "El momento angular Iω se conserva. La frecuencia final es 1,5·4,0/2,5=2,4 vueltas por segundo. La energía cinética rotatoria aumenta. El patinador aporta la diferencia al hacer trabajo al recoger los brazos.",
    "variante": "Situación nueva"
  },
  "rotation--ladder": {
    "pregunta": "En un modelo, una escalera uniforme de peso 200 N apoya su extremo superior en una pared lisa. Su base está a 3 m de la pared y el extremo superior a 4 m de altura. ¿Qué fuerza horizontal de rozamiento debe ejercer el suelo para que permanezca inmóvil?",
    "solucion": "El peso actúa a 1,5 m horizontales de la base y produce 300 N·m. La pared empuja horizontalmente a 4 m de altura, así que debe ejercer 75 N. Para que la fuerza horizontal neta sea cero, el suelo ejerce 75 N hacia la pared.",
    "variante": "Situación nueva"
  },
  "gyroscopes--stability": {
    "pregunta": "Un libro rígido tiene tres momentos principales de inercia distintos. En tres ensayos separados, una simulación lo deja girar libremente casi en torno a uno de sus tres ejes principales. ¿En cuál esperas que crezcan pequeñas perturbaciones y qué magnitud permanece constante?",
    "solucion": "El giro alrededor del eje de momento intermedio es inestable. Giros suficientemente próximos a los ejes de momento mayor o menor son estables frente a perturbaciones pequeñas. En los tres casos se conserva el vector momento angular total si no hay momento externo.",
    "variante": "Situación nueva"
  },
  "statmech--boltzmann": {
    "pregunta": "Dos niveles tienen igual degeneración y una separación de energía Δ. A cierta temperatura Δ/(kBT)=ln 4. En equilibrio térmico, ¿qué fracción de las partículas de estos dos niveles ocupa el superior?",
    "solucion": "La razón entre población superior e inferior es exp(−ln 4)=1/4. Hay una partícula en el nivel superior por cada cuatro en el inferior. La fracción respecto del total es 1/5, un 20 %.",
    "variante": "Situación nueva"
  },
  "statmech--einstein": {
    "pregunta": "Dos sólidos pequeños intercambian dos cuantos de energía indistinguibles. A tiene un solo oscilador y B tiene dos distinguibles. Si todos los repartos microscópicos son equiprobables, ¿es igual de probable que A contenga 0, 1 o 2 cuantos?",
    "solucion": "Con 0 cuantos en A, B puede repartir los dos como (0,2), (1,1) o (2,0): tres formas. Con 1 en A quedan dos formas en B; con 2 en A queda una. Las probabilidades respectivas son 3/6, 2/6 y 1/6.",
    "variante": "Situación nueva"
  },
  "relativity--speed-limit": {
    "pregunta": "Una nave viaja a 0,70c respecto a la Tierra. Desde ella se envía un pulso de luz hacia delante en el vacío. ¿Qué rapidez miden la nave y la Tierra para el pulso, cada una con sus propios relojes y reglas?",
    "solucion": "Ambas miden c. La composición relativista da (c+0,70c)/(1+0,70)=c. Sumar las velocidades como en mecánica cotidiana predeciría un resultado incompatible con la invariancia de c.",
    "variante": "Situación nueva"
  },
  "relativity--emc2": {
    "pregunta": "Un sistema en reposo recibe dos pulsos de luz iguales de sentidos opuestos y absorbe en total 9,0·10⁸ J. El sistema permanece en reposo y conserva toda esa energía. Con c=3,0·10⁸ m/s, ¿cuánto aumenta su masa en kilogramos?",
    "solucion": "El incremento es ΔE/c². Al dividir 9,0·10⁸ por 9,0·10¹⁶ resulta 1,0·10⁻⁸ kg, es decir, 10 microgramos. Cuenta la energía interna del sistema completo.",
    "variante": "Situación nueva",
    "respuesta": 1e-08,
    "unidad": "kg"
  },
  "spacetime--cones": {
    "pregunta": "En un mismo marco, una lámpara destella en A y 4 microsegundos después otra destella en B, a 1.500 m. ¿Podría la primera haber provocado la segunda con una señal local que no supere la velocidad de la luz? Toma c=300 m por microsegundo.",
    "solucion": "La luz solo puede recorrer 300·4=1.200 m en ese tiempo. B está fuera del cono de luz futuro de A y la separación es espacial. Una señal emitida en A al destellar no puede causar el segundo destello.",
    "variante": "Situación nueva"
  },
  "spacetime--ladder": {
    "pregunta": "Un garaje tiene puertas en ambos extremos. En el marco del garaje, dos sensores registran cierres instantáneos simultáneos justo cuando una escalera muy rápida cabe entre ambos. ¿Tiene que describir ambos cierres como simultáneos quien viaja con la escalera?",
    "solucion": "No. Son dos sucesos separados espacialmente a lo largo de la dirección del movimiento. El cambio de marco altera su simultaneidad. Comparar las longitudes propias sin especificar cuándo se mide cada extremo conduce a la aparente contradicción.",
    "variante": "Situación nueva"
  },
  "blackholes--curvature": {
    "pregunta": "Dos pequeñas sondas vecinas caen libremente hacia un planeta esférico, una algo más cerca de su centro que la otra. Ambas llevan acelerómetros ideales. ¿Qué pueden indicar estos instrumentos y cómo podría revelarse la curvatura?",
    "solucion": "Cada acelerómetro en caída libre ideal marca aceleración propia cero. Aun así, la sonda interior siente una intensidad gravitatoria mayor en la descripción newtoniana y la separación radial puede crecer. En relatividad la aceleración relativa de trayectorias próximas en caída libre (geodésicas) revela el efecto de marea.",
    "variante": "Situación nueva"
  },
  "blackholes--hawking": {
    "pregunta": "Dos agujeros negros ideales sin carga ni rotación tienen masas M y 5M y están aislados. Según la predicción de Hawking, ¿cuál tiene temperatura mayor y en qué proporción?",
    "solucion": "La temperatura de Hawking de un agujero de Schwarzschild es inversamente proporcional a su masa. El de masa M tiene una temperatura cinco veces mayor que el de masa 5M.",
    "variante": "Situación nueva"
  },
  "cosmology--darkmatter": {
    "pregunta": "En la parte exterior de una galaxia dos estrellas en órbitas casi circulares a radios r y 2r tienen igual rapidez. Bajo una aproximación esférica, ¿qué sugiere eso sobre la masa contenida hasta 2r respecto a la contenida hasta r?",
    "solucion": "El equilibrio circular da M interior=v²r/G. Si v se mantiene al duplicar el radio, la masa interior debe aproximadamente duplicarse. Si apenas aumenta la materia luminosa en esa región, la discrepancia motiva buscar masa adicional.",
    "variante": "Situación nueva"
  },
  "cosmology--geometry": {
    "pregunta": "Tres trayectos geodésicos sobre una superficie forman un triángulo con ángulos de 80°, 70° y 60°. ¿Qué signo tiene el exceso angular y con qué curvatura constante sería compatible?",
    "solucion": "La suma es 210° y el exceso sobre 180° vale +30°. Un triángulo geodésico de lados simples con ese exceso es compatible con curvatura constante positiva, como la de una esfera. Un solo triángulo no fija la topología global.",
    "variante": "Situación nueva"
  },
  "quantum--duality": {
    "pregunta": "Un detector registra electrones de uno en uno detrás de dos rendijas abiertas. Al principio aparecen puntos aislados y tras muchas llegadas se distinguen bandas alternas. ¿Qué dos aspectos del experimento debe explicar un modelo cuántico?",
    "solucion": "Cada detección es localizada y discreta. La distribución acumulada depende de la interferencia de amplitudes de los caminos posibles cuando no se distingue la rendija atravesada. El patrón estadístico no exige partir cada marca en dos.",
    "variante": "Situación nueva"
  },
  "quantum--atomsize": {
    "pregunta": "Un modelo aproximado de un electrón ligado asigna energía E(r)=A/r²−B/r con A y B positivos. ¿La energía favorece que r se acerque indefinidamente a cero? ¿Dónde está el mínimo?",
    "solucion": "Al acercarse a cero domina el término positivo A/r² y la energía sube. La derivada es −2A/r³+B/r² y cambia de negativa a positiva en r=2A/B. El mínimo aparece a un tamaño finito por el coste cinético del confinamiento.",
    "variante": "Situación nueva"
  },
  "periodic--filling": {
    "pregunta": "Un átomo neutro en su estado fundamental tiene 17 electrones. ¿Cuántos hay en el subnivel 3p y cuántos electrones desapareados quedan allí?",
    "solucion": "La configuración es 1s² 2s² 2p⁶ 3s² 3p⁵. Los cinco electrones se distribuyen en los tres orbitales p como 2, 2 y 1 según la regla de Hund. Queda uno desapareado.",
    "variante": "Situación nueva"
  },
  "periodic--heavy": {
    "pregunta": "Un modelo de bandas para el oro predice una transición a 2,4 eV al incluir efectos relativistas y a 3,8 eV al omitirlos. Con hc≈1240 eV·nm, ¿qué predicción permite absorción en el visible, aproximadamente 400–700 nm?",
    "solucion": "La transición a 2,4 eV corresponde a unos 517 nm, dentro del visible. La de 3,8 eV corresponde a unos 326 nm, en el ultravioleta. Cambiar las energías electrónicas puede cambiar qué colores se absorben y cuáles se reflejan.",
    "variante": "Situación nueva"
  },
  "chirality--cip": {
    "pregunta": "En un centro tetraédrico hay −OH, −CH₂OH, −CH₃ y −H. ¿Cuál es su orden de prioridad para asignar la configuración absoluta?",
    "solucion": "Los átomos directamente unidos son O, C, C y H. El oxígeno tiene la prioridad más alta y el H la más baja. Para desempatar los carbonos, −CH₂OH presenta [O,H,H] y −CH₃ presenta [H,H,H]. El orden es −OH, −CH₂OH, −CH₃, −H.",
    "variante": "Situación nueva"
  },
  "chirality--cistrans": {
    "pregunta": "Compara CH₂=CHCl y CHCl=CHCl. ¿Cuál puede tener dos configuraciones geométricas distinguibles alrededor del doble enlace y por qué?",
    "solucion": "En la primera molécula uno de los carbonos lleva dos H idénticos y no define dos configuraciones distintas. En la segunda, cada carbono tiene H y Cl. Los dos Cl pueden quedar del mismo lado o en lados opuestos y la rotación libre está impedida.",
    "variante": "Situación nueva"
  },
  "mechanisms--nucleophiles": {
    "pregunta": "En una representación de Lewis, NH₃ tiene un par libre sobre N y BF₃ presenta un orbital vacío sobre B. Si se forma un enlace coordinado entre ambos, ¿quién aporta el par y dónde termina la flecha curva?",
    "solucion": "El par parte del nitrógeno de NH₃ y se dirige al boro de BF₃. En este paso NH₃ dona densidad electrónica como nucleófilo y BF₃ la acepta como electrófilo. La flecha representa el movimiento de dos electrones.",
    "variante": "Situación nueva"
  },
  "mechanisms--elimination": {
    "pregunta": "En un diagrama mecanístico abstracto, un paso elimina un H de un carbono vecino al que porta el grupo saliente, se forma un doble enlace y el grupo sale en el mismo paso. ¿Predice ese diagrama un intermedio carbocatiónico aislable? ¿Cuántos máximos de energía exige ese paso?",
    "solucion": "Es un paso concertado de eliminación. No contiene un mínimo intermedio que corresponda a un carbocatión entre los cambios de enlaces. La trayectoria ideal del paso tiene un solo estado de transición y por tanto un máximo.",
    "variante": "Situación nueva"
  },
  "spectroscopy--light": {
    "pregunta": "Dos picos de absorción están a 300 y 600 nm. ¿Cuál corresponde al mayor salto energético y cuántos fotones del segundo reúnen esa misma energía?",
    "solucion": "La energía de cada fotón es hc/λ. El de 300 nm tiene el doble de energía que el de 600 nm. Dos fotones de 600 nm suman la energía de uno de 300 nm, aunque esa igualdad no garantiza una transición de dos fotones.",
    "variante": "Situación nueva"
  },
  "spectroscopy--nmr-env": {
    "pregunta": "En un espectro ideal de RMN de protón de propano, CH₃−CH₂−CH₃, ¿cuántos ambientes químicos distintos esperas y qué proporción tienen sus áreas integradas?",
    "solucion": "Los dos extremos CH₃ son equivalentes por simetría y reúnen seis H. El CH₂ central aporta los otros dos en un segundo ambiente en medio aquiral. Esperamos dos señales con áreas 6:2, es decir, 3:1, independientemente de su desdoblamiento.",
    "variante": "Situación nueva"
  },
  "drugs--affinity": {
    "pregunta": "Un sensor molecular tiene un único tipo de sitio independiente. Para dos ligandos se miden Kd de 2 y 8 µM. En ensayos separados se mantiene cada ligando libre a 8 µM y se alcanza el equilibrio. ¿Qué ocupaciones se esperan?",
    "solucion": "En este modelo la fracción ocupada es concentración libre dividida por la suma de esa concentración y Kd. El primer ligando da 8/(8+2)=0,80 y el segundo 8/(8+8)=0,50. A igual concentración, el de menor Kd ocupa más sitios.",
    "variante": "Situación nueva"
  },
  "drugs--pk": {
    "pregunta": "En una simulación de eliminación de primer orden, sin entradas posteriores, quedan 12 unidades de un marcador tras 8 horas, frente a 48 iniciales. ¿Cuál es la semivida del modelo y qué cantidad predice tras 12 horas?",
    "solucion": "Pasar de 48 a 12 requiere dos reducciones a la mitad: 48→24→12. En 8 horas caben dos semividas, por lo que cada una dura 4 horas. Tras 12 horas se completa otra y quedan 6 unidades.",
    "variante": "Situación nueva"
  },
  "quantumcomp--gates": {
    "pregunta": "Un cúbit empieza en el estado 0. Se aplican dos puertas Hadamard consecutivas sin medir entre ellas. ¿Qué resultado tendrá una medición final en la base 0,1? ¿Qué cambiaría si se midiera también entre las dos puertas?",
    "solucion": "Sin medida intermedia H aplicada dos veces es la identidad y sale 0 con certeza. Si se mide tras la primera H, se obtiene 0 o 1 con igual probabilidad y se pierde la coherencia entre las amplitudes. La segunda H deja entonces resultados finales equiprobables.",
    "variante": "Situación nueva"
  },
  "quantumcomp--bb84": {
    "pregunta": "En un ejercicio ideal de BB84 se envían ocho fotones. Las bases de preparación son Z,Z,X,X,Z,X,Z,X y las de medida Z,X,X,Z,Z,Z,X,X. ¿Qué posiciones conservan los participantes antes de comprobar errores?",
    "solucion": "Se conservan únicamente las posiciones con la misma base: 1, 3, 5 y 8. Quedan cuatro posiciones. Las bases anuncian dónde comparar, pero por sí solas no revelan cuáles fueron los valores de los bits.",
    "variante": "Situación nueva"
  },
  "lasers--levels": {
    "pregunta": "Un átomo tiene niveles a 0, 1,4 y 3,0 eV. Un electrón está en el superior y desciende primero al intermedio y luego al inferior. ¿Qué energías llevan los dos fotones y cómo se comparan con un descenso directo?",
    "solucion": "El primer fotón lleva 3,0−1,4=1,6 eV y el segundo 1,4−0=1,4 eV. Suman 3,0 eV, igual que el único fotón del descenso directo. Los espectros de ambas rutas muestran líneas distintas.",
    "variante": "Situación nueva"
  },
  "lasers--applications": {
    "pregunta": "Un pulso de luz tarda 2,56 s en ir desde un observatorio hasta un reflector lunar y volver. Con c=300.000 km/s e ignorando movimientos y retrasos instrumentales, ¿qué distancia de ida se obtiene?",
    "solucion": "El recorrido total es 300.000·2,56=768.000 km. Incluye la ida y la vuelta, así que la distancia al reflector es la mitad: 384.000 km.",
    "variante": "Situación nueva",
    "respuesta": 384000,
    "unidad": "km"
  },
  "nuclear--nucleus": {
    "pregunta": "En la dispersión de Rutherford la mayoría de partículas alfa atraviesa la lámina con poca desviación y unas pocas retroceden. ¿Qué distribución de carga y masa explica conjuntamente las dos observaciones?",
    "solucion": "Un núcleo muy pequeño, masivo y positivo concentra la repulsión intensa. La mayoría de trayectorias pasa lejos de él y se desvía poco. Las escasas que pasan muy cerca pueden desviarse mucho. Una carga positiva suave repartida por todo el átomo difícilmente produciría esos retrocesos.",
    "variante": "Situación nueva"
  },
  "nuclear--fission-fusion": {
    "pregunta": "En una estrella ligera, cuatro protones acaban formando un núcleo de helio a través de varias reacciones. La masa en reposo final de productos materiales es menor que la del sistema inicial. ¿Se trata de fisión o fusión y qué indica la diferencia de masa?",
    "solucion": "Es fusión: núcleos ligeros contribuyen a formar otro más pesado y ligado. La disminución de masa en reposo corresponde a energía disponible como radiación y energía cinética, incluida la transportada por partículas emitidas. La energía total se conserva.",
    "variante": "Situación nueva"
  },
  "particles--quarks": {
    "pregunta": "Un barión contiene dos quarks de carga −1/3 y uno de carga +2/3, en unidades de carga elemental. ¿Qué carga neta tiene y qué cambio de composición lo convertiría en un protón en el modelo de quarks de valencia?",
    "solucion": "La suma es −1/3−1/3+2/3=0: la composición udd corresponde al neutrón. Cambiar un quark d por un u da uud, con carga +2/3+2/3−1/3=+1. Esa comparación describe la composición, no un proceso aislado que viole la conservación de carga.",
    "variante": "Situación nueva"
  },
  "particles--colliders": {
    "pregunta": "Dos partículas de igual masa llegan desde sentidos opuestos con energías totales de 4 GeV por partícula y momentos de igual magnitud. ¿Qué energía total se mide en el centro de masas y por qué coincide aquí con la suma del laboratorio?",
    "solucion": "Los momentos se cancelan en el laboratorio, que coincide con el marco de centro de masas. Las energías se suman y dan 8 GeV. Si una partícula estuviera inicialmente en reposo y la otra llegara sola, el laboratorio tendría momento total distinto de cero.",
    "variante": "Situación nueva"
  },
  "relatividad-general--ascensor": {
    "pregunta": "Una persona en una cabina pequeña suelta una llave junto a una báscula. Tanto la cabina como la llave están en caída libre sin rozamiento y parten con la misma velocidad. ¿Qué marca la báscula bajo sus pies y qué hace la llave respecto de la cabina?",
    "solucion": "La báscula mide la fuerza de apoyo. En caída libre ideal su lectura es cero. Cerca de la persona y durante poco tiempo, la llave queda casi a la misma altura respecto de la cabina. En regiones grandes o tiempos largos podrían apreciarse diferencias debidas a mareas.",
    "variante": "Situación nueva"
  },
  "relatividad-general--relojes": {
    "pregunta": "Dos relojes permanecen estáticos a radios 4rₛ y 9rₛ fuera de una masa esférica sin rotación. Para un reloj estático la razón respecto al tiempo de un observador lejano es √(1−rₛ/r). ¿Qué reloj acumula más tiempo durante un mismo intervalo de tiempo lejano y qué razón guardan sus lecturas?",
    "solucion": "Los factores son √(3/4) y √(8/9). El reloj más alejado, a 9rₛ, acumula más tiempo propio. Su lectura dividida por la del reloj interior vale √[(8/9)/(3/4)]=√(32/27)≈1,089.",
    "variante": "Situación nueva"
  },
  "relatividad-general--campo": {
    "pregunta": "Un modelo del exterior de una estrella esférica fija la densidad local de materia en cero. Un alumno concluye que ninguna luz puede desviarse allí. ¿Basta la ausencia local de materia para decidirlo?",
    "solucion": "No. En vacío, sin constante cosmológica, las ecuaciones imponen tensor de Ricci nulo. Este tensor recoge solo parte de la curvatura, de modo que la curvatura completa puede seguir siendo distinta de cero. La masa de la estrella y las condiciones del problema admiten una geometría exterior curva en la que las trayectorias de luz se desvían.",
    "variante": "Situación nueva"
  }
};
