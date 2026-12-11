export const casosCiencias = {
  "units/uncertainty": {
    "pasos": [
      {
        "pregunta": "Una báscula marca 101, 101 y 101 g para una pesa patrón de 100 g. ¿Qué observas al repetir?",
        "solucion": "Las lecturas se agrupan sin dispersión visible a esta resolución."
      },
      {
        "pregunta": "¿Qué revela la pesa patrón?",
        "solucion": "Las medidas quedan sistemáticamente un gramo por encima de la referencia. Repetir y promediar conserva ese sesgo."
      }
    ],
    "examen": [
      {
        "pregunta": "Un reloj adelanta 3 segundos cada hora. Tras cuatro horas marca 12:00:12 y estaba sincronizado al empezar. ¿Qué hora indicaría la referencia?",
        "solucion": "12:00:00. El adelanto acumulado es 4 × 3 = 12 segundos.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una regla da siempre 8,2 cm para la misma pieza. ¿Puedes afirmar que la pieza mide exactamente eso?",
        "solucion": "Las repeticiones respaldan la precisión. Para comprobar la exactitud hace falta una referencia independiente.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "motion/velocity": {
    "pasos": [
      {
        "pregunta": "Un carrito va de la marca 1 a la 7 y regresa a la 3, en seis segundos. ¿Qué longitud ha recorrido en metros?",
        "solucion": "Recorre 6 m de ida y 4 m de vuelta, en total 10 m."
      },
      {
        "pregunta": "¿Por qué salen dos promedios?",
        "solucion": "La rapidez media es 10/6 m/s. La velocidad media usa el desplazamiento de +2 m y vale +2/6 m/s."
      }
    ],
    "examen": [
      {
        "pregunta": "Una corredora da una vuelta de 400 m en 80 s. ¿Qué dirían un cuentakilómetros y un sensor de desplazamiento sobre sus promedios?",
        "solucion": "Rapidez media 5 m/s. Vuelve al mismo punto y su velocidad media es cero.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos ciclistas terminan a 3 km del inicio al cabo de 10 minutos. ¿Tenían necesariamente la misma rapidez media?",
        "solucion": "Pudieron recorrer distancias distintas por diferentes caminos. El desplazamiento final por sí solo no da la distancia recorrida.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "forces/equilibrium": {
    "pasos": [
      {
        "pregunta": "Un carrito recibe empujes horizontales de 6 N hacia la derecha y 2 N hacia la izquierda. ¿Se compensan?",
        "solucion": "Quedan 4 N hacia la derecha."
      },
      {
        "pregunta": "Si sigue recto con rapidez constante, ¿falta una fuerza?",
        "solucion": "La aceleración es cero. Hace falta otro efecto de 4 N hacia la izquierda para que la resultante sea nula."
      }
    ],
    "examen": [
      {
        "pregunta": "Una caja se desliza sobre una mesa a velocidad constante mientras tiras de ella con 9 N hacia la derecha. Solo hay otra fuerza horizontal. ¿Cuál es?",
        "solucion": "Es de 9 N a la izquierda. La velocidad constante exige resultante horizontal nula.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un objeto tiene resultante nula. ¿Puedes saber si está en reposo a partir de ese dato?",
        "solucion": "También puede moverse a velocidad constante. Faltan su velocidad inicial o mediciones de posición.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "machines/levers": {
    "pasos": [
      {
        "pregunta": "Una barra se apoya en el centro. A 20 cm cuelgan 6 N. ¿Qué efecto produce esa carga alrededor del apoyo?",
        "solucion": "El momento vale 6 × 0,20 = 1,2 N·m."
      },
      {
        "pregunta": "¿Dónde colgarías 3 N al otro lado?",
        "solucion": "A 0,40 m, pues así obtienes 1,2 N·m en el sentido opuesto."
      }
    ],
    "examen": [
      {
        "pregunta": "Un móvil decorativo tiene dos pesos, 4 N y 10 N. El primero cuelga a 30 cm del apoyo. ¿Dónde cuelga el otro si la barra horizontal de masa despreciable está equilibrada?",
        "solucion": "A 12 cm en el lado contrario. Los momentos son 4 × 30 y 10 × 12 N·cm.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos pesos iguales cuelgan de una barra horizontal de masa despreciable. ¿Basta para predecir que permanecerá horizontal?",
        "solucion": "Faltan las distancias al apoyo. Dos pesos iguales a brazos distintos producen momentos distintos.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "energy/conservation": {
    "pasos": [
      {
        "pregunta": "Una bola de 2 kg desciende 3 m sin rozamiento. Toma g=10 m/s². ¿Qué energía pierde en altura?",
        "solucion": "Pierde 2 × 10 × 3 = 60 J de energía potencial gravitatoria."
      },
      {
        "pregunta": "Si ya tenía 4 J de energía cinética, ¿con cuánta llega?",
        "solucion": "La energía transferida se añade a los 4 J iniciales. Llega con 64 J."
      }
    ],
    "examen": [
      {
        "pregunta": "Una bola parte del reposo y pierde 45 J de energía potencial. Llega con 32 J de energía cinética. ¿Cuánta energía se ha transferido a otras formas?",
        "solucion": "13 J. Compara los 45 J liberados con los 32 J de movimiento final.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos bolas idénticas descienden por rampas hasta la misma altura final. ¿Se deduce la misma rapidez de llegada?",
        "solucion": "Solo si también coinciden la energía inicial y las pérdidas. Distintas alturas de salida o distinto rozamiento cambian el resultado.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "materials/stress": {
    "pasos": [
      {
        "pregunta": "Dos soportes reciben la misma fuerza. Uno tiene el doble de sección. ¿Cómo cambia la carga por unidad de área?",
        "solucion": "La misma fuerza se reparte sobre el doble de superficie. La tensión media se reduce a la mitad."
      },
      {
        "pregunta": "¿Qué unidades comparas?",
        "solucion": "Divide fuerza en N por sección en m². El cociente se mide en pascales."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos muestras llevan 90 N sobre 3 mm² y 120 N sobre 6 mm². ¿Cuál soporta mayor tensión media?",
        "solucion": "La primera, 30 N/mm² frente a 20 N/mm².",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Sabes que dos probetas soportan la misma tensión media. ¿Podrías deducir que romperán a la vez?",
        "solucion": "Necesitas conocer el material, los defectos y cómo varía la carga. Una tensión igual no fija el umbral de rotura.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "sports/bounce": {
    "pasos": [
      {
        "pregunta": "Una pelota cae desde 1 m y rebota hasta 0,64 m. ¿Qué fracción de la energía gravitatoria inicial recupera en altura?",
        "solucion": "A igual masa y gravedad, la energía es proporcional a la altura. Recupera el 64 %."
      },
      {
        "pregunta": "¿Qué fracción de la rapidez recupera?",
        "solucion": "Las energías cinéticas son proporcionales a los cuadrados de las rapideces. La razón de rapideces es √0,64=0,8, despreciando el aire."
      }
    ],
    "examen": [
      {
        "pregunta": "Una pelota recupera tres cuartos de la rapidez tras chocar con el suelo. Cae de 1,6 m. ¿Hasta dónde rebota sin pérdidas por el aire?",
        "solucion": "Hasta 1,6 × (3/4)² = 0,9 m.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos pelotas rebotan hasta la misma altura. ¿Han perdido la misma energía en el choque?",
        "solucion": "La altura final no fija las masas ni las energías iniciales. Por tanto no determina las pérdidas.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "bodyphysics/flow": {
    "pasos": [
      {
        "pregunta": "En un modelo de conductos sin fugas entran 12 mL cada segundo. Dos ramas iguales se reparten el flujo. ¿Cuánto pasa por cada una si el reparto es simétrico?",
        "solucion": "6 mL/s por cada rama."
      },
      {
        "pregunta": "¿Qué magnitud se conserva si las ramas dejan de ser iguales?",
        "solucion": "En régimen estacionario se conserva la suma de los caudales, no la igualdad entre ellos."
      }
    ],
    "examen": [
      {
        "pregunta": "Un circuito de tubos recibe 18 mL/s. Una rama lleva 7 mL/s. ¿Qué volumen pasa por la otra en cuatro segundos sin fugas ni acumulación?",
        "solucion": "La otra lleva 11 mL/s y pasan 44 mL.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "En dos tubos se observa la misma rapidez media del líquido. ¿Es igual su caudal?",
        "solucion": "Hace falta comparar las áreas de sección: caudal es área por rapidez media.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "navigation/reckoning": {
    "pasos": [
      {
        "pregunta": "Un barco avanza 4 km hacia el este y 3 hacia el norte. ¿Qué representa cada tramo en un plano?",
        "solucion": "Son componentes perpendiculares del desplazamiento, tomando este y norte como sentidos positivos."
      },
      {
        "pregunta": "¿Coincide la distancia navegada con la separación respecto a la salida?",
        "solucion": "Recorre 7 km, pero queda a √(4²+3²)=5 km del inicio."
      }
    ],
    "examen": [
      {
        "pregunta": "Una caminante parte del refugio, avanza 6 km al norte y 8 al oeste. ¿Qué distancia tendría un regreso directo por terreno llano?",
        "solucion": "10 km, la hipotenusa del triángulo de catetos 6 y 8.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un barco termina a 10 millas del puerto después de recorrer 14. ¿Conoces su rumbo final?",
        "solucion": "No. Muchas rutas y direcciones de llegada comparten longitud y distancia al puerto.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "waves/interference": {
    "pasos": [
      {
        "pregunta": "Dos pulsos de una cuerda llegan al mismo punto con desplazamientos +3 y −1 cm. ¿Dónde queda la cuerda en ese instante?",
        "solucion": "A +2 cm del equilibrio si la respuesta es lineal."
      },
      {
        "pregunta": "¿Qué ocurriría con pulsos +3 y −3 cm?",
        "solucion": "La suma instantánea sería cero. Eso no implica que los pulsos desaparezcan al cruzarse."
      }
    ],
    "examen": [
      {
        "pregunta": "En una cuerda lineal se mide −2 cm mientras uno de dos pulsos aporta +4 cm. ¿Qué aporta el otro?",
        "solucion": "−6 cm, porque +4−6=−2.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una marca de una cuerda está sobre el equilibrio en una foto. ¿Demuestra que allí nunca hay onda?",
        "solucion": "Puede estar atravesando el equilibrio o dos contribuciones pueden cancelarse en ese instante.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "oceanwaves/speed": {
    "pasos": [
      {
        "pregunta": "En agua somera la rapidez vale aproximadamente √(g h). Si la profundidad se cuadruplica, ¿qué factor cambia?",
        "solucion": "La rapidez se duplica."
      },
      {
        "pregunta": "Con la misma frecuencia, ¿qué le ocurre a la longitud de onda?",
        "solucion": "También se duplica, pues una cresta avanza el doble en cada periodo."
      }
    ],
    "examen": [
      {
        "pregunta": "Una ola larga pasa de agua de 16 m a 4 m de profundidad. A la entrada las crestas están separadas 120 m. ¿A qué distancia estarán después en este modelo?",
        "solucion": "A 60 m. La rapidez se reduce a la mitad y el periodo se conserva.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Solo conoces el tiempo entre dos crestas. ¿Puedes conocer la profundidad en el modelo de agua somera?",
        "solucion": "Falta la longitud de onda o la rapidez de propagación.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "sound/decibels": {
    "pasos": [
      {
        "pregunta": "Dos fuentes de ruido independientes producen igual intensidad en un micrófono. ¿Qué se duplica al encender ambas?",
        "solucion": "Las intensidades se suman en ese punto."
      },
      {
        "pregunta": "¿Cómo se expresa ese cambio en decibelios?",
        "solucion": "El incremento es 10 log₁₀(2), aproximadamente 3 dB."
      }
    ],
    "examen": [
      {
        "pregunta": "Cuatro fuentes de ruido independientes producen por separado 60 dB en el mismo sitio. ¿Cuánto se mide allí con las cuatro?",
        "solucion": "Unas 66 dB. La intensidad se multiplica por cuatro y el incremento es 10 log₁₀(4) ≈ 6 dB.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos altavoces emiten un mismo tono de forma coherente. ¿Basta con sus niveles individuales para conocer el nivel conjunto en un punto?",
        "solucion": "Falta la diferencia de fase allí. Las ondas pueden reforzarse o cancelarse.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "resonance/natural": {
    "pasos": [
      {
        "pregunta": "Un columpio libre completa seis oscilaciones en 12 s. ¿Cuál es su periodo?",
        "solucion": "Dos segundos por oscilación."
      },
      {
        "pregunta": "¿Por qué importa ese tiempo al empujarlo?",
        "solucion": "Empujar en fase, una vez por periodo, puede aportar energía de forma repetida. El amortiguamiento limita la amplitud."
      }
    ],
    "examen": [
      {
        "pregunta": "Un péndulo realiza ocho ciclos en 20 s. Dos mecanismos dan impulsos cada 2,5 s o cada 3,0 s. ¿Cuál se sincroniza una vez por ciclo?",
        "solucion": "El primero: 20/8=2,5 s. Importa también que el impulso ayude al movimiento.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos osciladores tienen igual periodo. ¿Alcanzan la misma amplitud bajo el mismo estímulo periódico?",
        "solucion": "No basta el periodo. Influyen el amortiguamiento y el acoplamiento al estímulo.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "earthquakes/locating": {
    "pasos": [
      {
        "pregunta": "Las primeras ondas viajan a 6 km/s y las segundas a 3 km/s en un terreno ideal. Para 30 km, ¿cuándo llega cada una?",
        "solucion": "A los 5 s y a los 10 s."
      },
      {
        "pregunta": "¿Qué revela una sola diferencia de tiempos?",
        "solucion": "La distancia en el modelo. En un mapa una sola estación todavía admite posiciones en un círculo."
      }
    ],
    "examen": [
      {
        "pregunta": "Con velocidades de 8 y 4 km/s se observan llegadas separadas por 6 s. ¿A qué distancia se produjo el evento en este modelo?",
        "solucion": "El retraso es d/4−d/8=d/8. Por tanto d=48 km.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos estaciones dibujan círculos que se cortan en dos puntos. ¿Han localizado ya un único epicentro?",
        "solucion": "Hay dos candidatos en ese modelo. Una tercera observación independiente puede distinguirlos.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "electrostatics/coulomb": {
    "pasos": [
      {
        "pregunta": "Dos cargas puntuales fijas están separadas 2 cm. Duplicas solo la distancia. ¿Qué cambio esperas en la fuerza?",
        "solucion": "La magnitud pasa a un cuarto por la dependencia inversa con el cuadrado de la distancia."
      },
      {
        "pregunta": "Si también se duplica una carga, ¿cuál es el factor total?",
        "solucion": "El factor es 2/4=1/2. La dirección depende del signo de ambas cargas."
      }
    ],
    "examen": [
      {
        "pregunta": "En un montaje con cargas puntuales la separación se triplica y ambas cargas se duplican. ¿Qué fracción de la fuerza original queda?",
        "solucion": "4/9, por el producto de las cargas y el cuadrado de la separación.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Se mide la magnitud de la fuerza entre dos cargas. ¿Indica por sí sola si la interacción es atractiva?",
        "solucion": "No. Cambiar el signo de una carga invierte el sentido sin cambiar la magnitud.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "electricity/parallel": {
    "pasos": [
      {
        "pregunta": "Dos resistores de 6 Ω y 3 Ω están en paralelo entre los mismos bornes a 6 V. ¿Qué comparten?",
        "solucion": "La tensión es la misma, 6 V, en cada rama."
      },
      {
        "pregunta": "¿Cuánto sale de la fuente?",
        "solucion": "Las corrientes son 1 A y 2 A. En el nodo se suman y salen 3 A."
      }
    ],
    "examen": [
      {
        "pregunta": "Un resistor de 12 Ω conduce 0,5 A. En paralelo hay otra rama de 4 Ω. ¿Qué corriente suministra la fuente ideal?",
        "solucion": "La tensión común es 6 V. La segunda rama lleva 1,5 A y el total es 2 A.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos resistores tienen la misma caída de tensión. ¿Es eso suficiente para concluir que están en paralelo?",
        "solucion": "No. Dos resistores iguales en serie también pueden tener caídas iguales. Hay que conocer las conexiones.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "rc/discharging": {
    "pasos": [
      {
        "pregunta": "Un condensador baja de 8 V a 4 V en 2 s al descargarse por un resistor fijo. ¿Qué se conserva en intervalos iguales?",
        "solucion": "En la descarga exponencial se conserva el factor de reducción, aquí 1/2 cada 2 s."
      },
      {
        "pregunta": "¿Cuándo llegará a 1 V?",
        "solucion": "Las lecturas sucesivas son 8, 4, 2 y 1 V. Transcurren 6 s."
      }
    ],
    "examen": [
      {
        "pregunta": "Un circuito pasa de 9 V a 3 V en 4 s al descargarse exponencialmente. ¿Qué tensión tendrá a los 8 s desde el inicio?",
        "solucion": "1 V, tras dos reducciones por un factor de tres.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una sola lectura de 3 V durante una descarga permite identificar su constante de tiempo. ¿Es suficiente esa información?",
        "solucion": "Faltan una referencia temporal y otra tensión conocida. Muchas descargas pasan por 3 V.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "control/onoff": {
    "pasos": [
      {
        "pregunta": "Un termostato enciende al bajar de 18 °C y apaga al subir de 20 °C. Calentaba al alcanzar 19 °C. ¿Sigue encendido?",
        "solucion": "Sí. Todavía no ha cruzado el umbral de apagado."
      },
      {
        "pregunta": "Si llegó a esos mismos 19 °C enfriándose desde 21 °C, ¿qué cambia?",
        "solucion": "Estaba apagado y aún no alcanzó el umbral de encendido. El estado depende de la historia."
      }
    ],
    "examen": [
      {
        "pregunta": "Un depósito activa una bomba por debajo de 30 L y la detiene por encima de 50 L. Tras llenarse hasta 55 L, baja a 40 L. ¿Está funcionando?",
        "solucion": "Está detenida. No se ha cruzado el umbral inferior desde el último apagado.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "La pantalla solo muestra 40 L. ¿Puedes reconstruir el estado de la bomba con esos dos umbrales?",
        "solucion": "No. A 40 L podría estar llenando desde menos de 30 L o vaciándose desde más de 50 L.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "circular/uniform": {
    "pasos": [
      {
        "pregunta": "Un punto gira con rapidez constante en una circunferencia. ¿Qué cambia en un cuarto de vuelta?",
        "solucion": "La dirección de la velocidad cambia aunque su módulo siga igual."
      },
      {
        "pregunta": "¿Hacia dónde apunta la aceleración?",
        "solucion": "Hacia el centro. Su magnitud es v²/r."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos puntos llevan la misma rapidez en circunferencias de 2 y 6 m de radio. ¿Dónde es mayor la aceleración y por cuánto?",
        "solucion": "En la de 2 m, tres veces mayor.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un objeto tiene rapidez constante. ¿Puedes concluir que su aceleración es cero?",
        "solucion": "No. Si describe una curva cambia su velocidad vectorial.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "gravity/newton-gravity": {
    "pasos": [
      {
        "pregunta": "Una sonda pasa del radio orbital r a 2r alrededor del mismo astro. ¿Dónde mides r?",
        "solucion": "Desde el centro del astro, no desde su superficie."
      },
      {
        "pregunta": "¿Qué ocurre con la aceleración gravitatoria?",
        "solucion": "Cae a una cuarta parte en el modelo esférico."
      }
    ],
    "examen": [
      {
        "pregunta": "Un planeta esférico tiene el doble de masa y el doble de radio que otro. ¿Cómo se comparan las aceleraciones gravitatorias de sus superficies?",
        "solucion": "La primera es la mitad: factor 2/2².",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos planetas tienen la misma gravedad superficial. ¿Han de tener la misma masa?",
        "solucion": "No. Un planeta con radio doble y masa cuádruple mantiene la misma gravedad superficial.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "tides/springneap": {
    "pasos": [
      {
        "pregunta": "Una contribución de marea tiene amplitud 1 m y otra 0,4 m. ¿Qué amplitud modelas si se refuerzan?",
        "solucion": "1,4 m."
      },
      {
        "pregunta": "Si se oponen, ¿qué distancia hay entre pleamar y bajamar en ese modelo sinusoidal?",
        "solucion": "La amplitud queda en 0,6 m y el recorrido completo es 1,2 m."
      }
    ],
    "examen": [
      {
        "pregunta": "En un modelo de dos componentes se miden amplitudes máxima 2,0 m y mínima 0,8 m. ¿Qué amplitudes tienen los dos componentes?",
        "solucion": "A+B=2,0 y A−B=0,8, suponiendo A mayor. Resultan 1,4 y 0,6 m.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "¿Basta conocer la fase lunar para fijar la altura exacta de la pleamar en un puerto?",
        "solucion": "No. También influyen la respuesta local de la costa y la cuenca, entre otros factores.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "planets/resonance": {
    "pasos": [
      {
        "pregunta": "Un planeta interior completa tres órbitas mientras el exterior completa dos. ¿Cuál tiene mayor periodo?",
        "solucion": "El exterior: emplea más tiempo por órbita."
      },
      {
        "pregunta": "Si el periodo interior es 4 años, ¿cuál es el exterior?",
        "solucion": "Las tres órbitas interiores duran 12 años. Dos exteriores duran lo mismo, así que cada una tarda 6 años."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos lunas completan cinco y tres vueltas en el mismo tiempo. La que tarda más necesita 20 días por vuelta. ¿Cuánto tarda la otra?",
        "solucion": "Las tres vueltas lentas suman 60 días. Cada vuelta rápida dura 12 días.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos periodos medidos están cerca de la razón 2:1. ¿Eso demuestra por sí solo que hay resonancia dinámica?",
        "solucion": "Una coincidencia aproximada no basta. Haría falta evidencia de la relación sostenida entre las fases orbitales.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "momentum/sticky": {
    "pasos": [
      {
        "pregunta": "Dos carritos idénticos llevan velocidades +4 y −2 m/s y quedan unidos. ¿Cuál es el signo del momento total?",
        "solucion": "Positivo. En unidades de la masa de un carrito, el momento vale 4−2=2."
      },
      {
        "pregunta": "¿Con qué velocidad se mueve la pareja si no hay impulso externo?",
        "solucion": "La masa se duplica. La velocidad final es +1 m/s."
      }
    ],
    "examen": [
      {
        "pregunta": "Un carrito de 1 kg a 5 m/s se pega a otro de 3 kg parado. ¿Qué rapidez tiene la pareja en una pista sin rozamiento?",
        "solucion": "5/4=1,25 m/s.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Tras un choque dos carritos acaban juntos y en reposo. ¿Estaban ambos parados justo antes?",
        "solucion": "Pudieron tener momentos opuestos de igual magnitud. La velocidad final no distingue los casos.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "rockets/orbital": {
    "pasos": [
      {
        "pregunta": "Un satélite ideal en órbita circular se aleja del mismo planeta. ¿Qué fuerzas modelas durante la órbita libre?",
        "solucion": "La gravedad apunta al centro y proporciona la aceleración centrípeta."
      },
      {
        "pregunta": "¿Cómo cambia la rapidez al duplicar el radio orbital?",
        "solucion": "De v²=GM/r se deduce que la rapidez se divide entre √2."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos satélites en órbitas circulares alrededor del mismo astro tienen radios r y 4r. ¿Cómo se comparan sus periodos?",
        "solucion": "El más lejano recorre cuatro veces más distancia por órbita a la mitad de rapidez. Su periodo es ocho veces mayor.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Solo sabes la distancia de un satélite al centro del planeta en este instante. ¿Basta para hallar su rapidez orbital?",
        "solucion": "Solo bajo supuestos adicionales como órbita circular y masa del planeta conocida. Una órbita elíptica permite otras rapideces.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "light/reflection": {
    "pasos": [
      {
        "pregunta": "Un rayo forma 20° con un espejo plano. ¿Con qué dirección se mide la incidencia?",
        "solucion": "Con la normal, perpendicular al espejo. El ángulo de incidencia es 70°."
      },
      {
        "pregunta": "¿Qué ángulo forma el rayo reflejado con la superficie?",
        "solucion": "También 20°, porque la reflexión conserva el ángulo con la normal."
      }
    ],
    "examen": [
      {
        "pregunta": "Un rayo reflejado forma 35° con la normal de un espejo. ¿Qué ángulo formaba el incidente con la superficie?",
        "solucion": "55°, el complementario de 35°.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos rayos salen de la misma zona de un espejo con ángulos distintos. ¿Obliga eso a que el espejo sea curvo?",
        "solucion": "No. Incidencias distintas en un espejo plano también producen direcciones distintas.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "waveoptics/young": {
    "pasos": [
      {
        "pregunta": "En el experimento de dos rendijas estrechas las franjas se separan λL/d a pequeños ángulos. ¿Qué significa L?",
        "solucion": "La distancia de las rendijas a la pantalla."
      },
      {
        "pregunta": "¿Qué ocurre si acercas entre sí las rendijas sin mover la pantalla?",
        "solucion": "Al reducir d aumenta la separación de franjas."
      }
    ],
    "examen": [
      {
        "pregunta": "Las franjas distaban 2 mm. Se duplica la distancia a la pantalla y se triplica la separación de rendijas. ¿Cuánto distan ahora?",
        "solucion": "2 × 2/3 = 4/3 mm aproximadamente.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Se ven franjas más separadas en una segunda foto. ¿Se deduce que la luz tiene mayor longitud de onda?",
        "solucion": "No sin saber si cambiaron la pantalla o la separación de rendijas.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "skyoptics/rainbow": {
    "pasos": [
      {
        "pregunta": "El centro de un arco iris primario está en la dirección opuesta al Sol. Si el Sol sube, ¿qué hace esa dirección?",
        "solucion": "Baja respecto al horizonte."
      },
      {
        "pregunta": "Con radio angular de unos 42°, ¿a qué altura queda la parte superior si el Sol está a 10°?",
        "solucion": "El punto antisolar está a −10°. La parte superior está aproximadamente a 32°."
      }
    ],
    "examen": [
      {
        "pregunta": "Con el Sol a 30°, ¿a qué altura se esperaría el punto más alto del arco primario desde suelo llano?",
        "solucion": "A unos 12° sobre el horizonte.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos observadores separados ven un arco. ¿Tiene que llegarles la luz desde exactamente las mismas gotas?",
        "solucion": "No. Cada observador ve las gotas que envían luz hacia su posición con el ángulo adecuado.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "telescopes/resolution": {
    "pasos": [
      {
        "pregunta": "Con igual longitud de onda, duplicar la apertura de un telescopio reduce a la mitad el ángulo mínimo ideal. ¿Qué significa un ángulo mínimo menor?",
        "solucion": "Se pueden distinguir pares de fuentes más próximos angularmente."
      },
      {
        "pregunta": "¿Aumentar solo el tamaño de la imagen consigue siempre lo mismo?",
        "solucion": "No. Ampliar dos fuentes ya confundidas no repone información angular perdida."
      }
    ],
    "examen": [
      {
        "pregunta": "Un telescopio ideal distingue 0,8 segundos de arco. Otro tiene apertura cuatro veces mayor y observa a longitud de onda doble. ¿Cuál es su límite?",
        "solucion": "0,4 segundos de arco, por el factor 2/4.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un telescopio en tierra rinde peor que el límite de difracción. ¿Prueba eso que la apertura real es menor?",
        "solucion": "No. También pueden limitar la atmósfera, el enfoque o el muestreo.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "fluids/archimedes": {
    "pasos": [
      {
        "pregunta": "Un bloque flota en agua en reposo. ¿Qué fuerzas verticales se compensan?",
        "solucion": "El empuje iguala al peso del bloque."
      },
      {
        "pregunta": "¿Qué masa de agua desplaza si el bloque pesa 2 kg de masa?",
        "solucion": "Desplaza 2 kg de agua. Es la igualdad de pesos en el mismo campo gravitatorio."
      }
    ],
    "examen": [
      {
        "pregunta": "Un flotador de masa 3 kg sostiene otra carga de 2 kg y sigue flotando. En agua de densidad 1 kg/L, ¿qué volumen desplaza?",
        "solucion": "5 L. El agua desalojada tiene la misma masa que el conjunto.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos objetos flotan con el mismo volumen sumergido en el mismo líquido. ¿Deben tener el mismo volumen total?",
        "solucion": "Tienen el mismo empuje y, en equilibrio, el mismo peso. El volumen que queda fuera puede diferir.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "flight/gliding": {
    "pasos": [
      {
        "pregunta": "Un planeador pierde 100 m de altura mientras avanza 1,5 km en aire en calma. ¿Cuál es su relación de planeo?",
        "solucion": "1500/100=15 unidades horizontales por cada unidad vertical."
      },
      {
        "pregunta": "¿Cómo cambia el alcance si parte de 200 m bajo las mismas condiciones?",
        "solucion": "Podría avanzar 3000 m manteniendo esa relación."
      }
    ],
    "examen": [
      {
        "pregunta": "En aire en calma un planeador recorre 4,8 km mientras desciende 240 m. A igual régimen, ¿qué altura pierde al avanzar 1 km?",
        "solucion": "La razón es 20 a 1. Pierde 50 m.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos vuelos tienen la misma relación de planeo respecto del aire. ¿Recorrerán igual distancia sobre el suelo desde la misma altura?",
        "solucion": "El viento puede cambiar la distancia sobre el suelo.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "viscous/pipes": {
    "pasos": [
      {
        "pregunta": "Para un flujo laminar ideal en un tubo, el caudal es proporcional a la cuarta potencia del radio. ¿Qué debe mantenerse fijo para comparar radios?",
        "solucion": "El salto de presión, la viscosidad y la longitud, además del régimen de flujo."
      },
      {
        "pregunta": "¿Qué factor produce duplicar el radio?",
        "solucion": "2⁴=16."
      }
    ],
    "examen": [
      {
        "pregunta": "En dos tubos ideales de igual longitud e igual líquido, el mayor tiene radio triple. Bajo el mismo salto de presión, ¿qué razón de caudales predice el modelo laminar?",
        "solucion": "81 a 1.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Con los dos tubos anteriores se mide igual caudal. ¿Es incompatible con el modelo si no conoces las presiones?",
        "solucion": "No. Distintos saltos de presión pueden compensar los radios.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "thermo/heat": {
    "pasos": [
      {
        "pregunta": "Un cuerpo absorbe 120 J y su temperatura sube 3 K sin cambio de fase. ¿Qué describe el cociente entre ambos datos?",
        "solucion": "La capacidad calorífica del cuerpo, 40 J/K."
      },
      {
        "pregunta": "¿Puedes obtener su calor específico?",
        "solucion": "Necesitas la masa para convertir la capacidad del cuerpo en capacidad por unidad de masa."
      }
    ],
    "examen": [
      {
        "pregunta": "Un bloque de 2 kg absorbe 600 J y aumenta su temperatura 5 K. ¿Qué energía necesitaría uno de 3 kg del mismo material para subir 2 K?",
        "solucion": "El calor específico vale 600/(2 × 5)=60 J/(kg·K). La nueva energía es 360 J.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una muestra recibe calor sin cambiar de temperatura. ¿Demuestra que el termómetro falla?",
        "solucion": "No. Un cambio de fase puede absorber energía a temperatura constante.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "reactions/moles": {
    "pasos": [
      {
        "pregunta": "Dos muestras puras pesan 18 g cada una. ¿Contienen el mismo número de moléculas?",
        "solucion": "Solo si sus masas molares coinciden. Convertimos gramos a moles antes de comparar."
      },
      {
        "pregunta": "Para masas molares 18 y 36 g/mol, ¿qué cantidades resultan?",
        "solucion": "La primera contiene 1 mol y la segunda medio mol. La primera tiene el doble de moléculas."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos recipientes contienen 12 g de una sustancia de 24 g/mol y 15 g de otra de 30 g/mol. ¿Cuál contiene más moléculas?",
        "solucion": "Ambas tienen 0,5 mol y por tanto igual número de moléculas.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos muestras tienen masas iguales y se sabe que ambas son moleculares. ¿Basta para comparar cuántas moléculas tienen?",
        "solucion": "Falta la masa molar o la identidad de cada sustancia.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "bonding/formal": {
    "pasos": [
      {
        "pregunta": "Un átomo de oxígeno con seis electrones de valencia tiene dos pares libres y dos enlaces sencillos. ¿Cuántos electrones se le asignan formalmente?",
        "solucion": "Cuatro de los pares libres más uno de cada enlace: seis."
      },
      {
        "pregunta": "¿Qué carga formal resulta?",
        "solucion": "Seis de valencia menos seis asignados da cero."
      }
    ],
    "examen": [
      {
        "pregunta": "Un nitrógeno con cinco electrones de valencia forma cuatro enlaces sencillos y no tiene pares libres. ¿Cuál es su carga formal?",
        "solucion": "Se le asignan cuatro electrones. La carga formal es +1.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "En una molécula neutra un átomo tiene carga formal −1. ¿Pueden ser cero todas las demás cargas formales?",
        "solucion": "No. Las demás cargas deben sumar +1 para que el total sea cero.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "shapes/polar-molecules": {
    "pasos": [
      {
        "pregunta": "Dos enlaces polares iguales apuntan en sentidos opuestos en una molécula lineal simétrica. ¿Qué ocurre al sumar sus dipolos?",
        "solucion": "Los dos vectores se cancelan."
      },
      {
        "pregunta": "¿Qué cambia si forman un ángulo de 90°?",
        "solucion": "Ya no se cancelan. La suma apunta por la bisectriz."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos dipolos de enlace iguales de magnitud 2 forman 90°. ¿Qué magnitud tiene su suma vectorial?",
        "solucion": "√(2²+2²)=2√2, en la misma unidad de dipolo.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Conoces las polaridades de los enlaces pero no su disposición espacial. ¿Puedes asegurar que toda la molécula es polar?",
        "solucion": "No. Hay que sumar los vectores en su geometría real.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "imf/dispersion": {
    "pasos": [
      {
        "pregunta": "Dos sustancias apolares tienen distinto tamaño de nube electrónica. ¿Qué puede originar una atracción entre ellas?",
        "solucion": "Las fluctuaciones de carga crean dipolos instantáneos e inducidos."
      },
      {
        "pregunta": "Para dos sustancias comparables en forma, ¿qué efecto suele tener una nube más polarizable?",
        "solucion": "Suele aumentar la atracción de dispersión. Se necesita más energía para separar las partículas."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos isómeros apolares tienen igual masa. Uno es más alargado y el otro compacto. ¿Por qué podría diferir su temperatura de ebullición?",
        "solucion": "La forma cambia el contacto intermolecular y las fuerzas de dispersión, incluso si la masa coincide.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una sustancia hierve a temperatura superior a otra. ¿Demuestra eso que contiene enlaces de hidrógeno entre sus moléculas?",
        "solucion": "No. Hay otras interacciones y diferencias de forma o tamaño. Hay que conocer la estructura y comparar a igual presión.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "thermochem/calorimetry": {
    "pasos": [
      {
        "pregunta": "Una muestra calienta agua y el recipiente. ¿Qué debe incluir el balance ideal si no escapa calor?",
        "solucion": "La energía cedida por la muestra es la absorbida por agua y recipiente."
      },
      {
        "pregunta": "Si el agua recibe 300 J y el recipiente 20 J, ¿cuál es el cambio de la muestra?",
        "solucion": "−320 J. El signo negativo indica cesión de energía."
      }
    ],
    "examen": [
      {
        "pregunta": "El agua y el recipiente tienen capacidades de 80 y 10 J/K. Ambos suben 4 K. ¿Cuánta energía ha cedido una muestra en un sistema aislado?",
        "solucion": "360 J: la capacidad total es 90 J/K y el aumento es 4 K.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Solo se mide el aumento de temperatura del agua en un recipiente metálico. ¿Se conoce exactamente el calor total transferido?",
        "solucion": "Faltan las capacidades y, si son apreciables, las pérdidas al exterior.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "equilibrium/q": {
    "pasos": [
      {
        "pregunta": "Para A ⇌ B se miden actividades relativas 2 y 6. ¿Qué informa el cociente B/A?",
        "solucion": "El cociente actual vale 3. Describe la composición medida."
      },
      {
        "pregunta": "Si la constante a esa temperatura vale 5, ¿hacia qué lado evoluciona al principio?",
        "solucion": "Al ser Q menor que K, hay avance neto hacia B hasta alcanzar equilibrio."
      }
    ],
    "examen": [
      {
        "pregunta": "Para X ⇌ Y, K=2. En un instante las actividades son 3 para X y 9 para Y. ¿Cuál es el sentido neto inicial?",
        "solucion": "Q=9/3=3, mayor que 2. Predomina la conversión de Y en X.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "En el equilibrio las concentraciones son constantes en el tiempo. ¿Obliga eso a que las transformaciones microscópicas se detengan?",
        "solucion": "No. En equilibrio dinámico los dos sentidos tienen la misma velocidad.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "acids/bronsted": {
    "pasos": [
      {
        "pregunta": "En una transferencia simple un ion HCO₃⁻ pasa a CO₃²⁻. ¿Qué ha perdido?",
        "solucion": "Un protón, H⁺. La carga se hace una unidad más negativa."
      },
      {
        "pregunta": "¿Cómo se clasifica su papel en esa transferencia?",
        "solucion": "Ha actuado como ácido de Brønsted. El carbonato es su base conjugada."
      }
    ],
    "examen": [
      {
        "pregunta": "En otra reacción HCO₃⁻ se convierte en H₂CO₃. ¿Qué papel cumple esta vez?",
        "solucion": "Acepta un protón y actúa como base.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una sustancia puede donar y aceptar protones. ¿Puedes determinar su papel sin saber con qué reacciona?",
        "solucion": "No. El papel depende de la transferencia concreta y de la otra especie.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "electrochem/redox": {
    "pasos": [
      {
        "pregunta": "Un ion de hierro pasa de Fe²⁺ a Fe³⁺. ¿Qué partícula cambia?",
        "solucion": "Pierde un electrón; el número de protones permanece fijo."
      },
      {
        "pregunta": "¿Qué balance debe cumplir la reacción completa?",
        "solucion": "Otra especie debe recibir los electrones cedidos. El balance conserva carga y átomos."
      }
    ],
    "examen": [
      {
        "pregunta": "Tres iones Fe³⁺ se convierten en tres Fe²⁺. ¿Cuántos electrones se transfieren y en qué sentido?",
        "solucion": "Cada ion recibe uno. Los tres iones reciben tres electrones en total.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un esquema muestra dos especies que pierden electrones y ninguna otra transformación. ¿Puede ser una reacción redox completa en un sistema cerrado?",
        "solucion": "Falta una reducción que reciba los electrones. El esquema está incompleto.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "organic/isomers": {
    "pasos": [
      {
        "pregunta": "Dos dibujos tienen tres carbonos, ocho hidrógenos y un oxígeno. ¿Qué sabes antes de examinar los enlaces?",
        "solucion": "Tienen igual fórmula molecular."
      },
      {
        "pregunta": "¿Qué distinguiría dos isómeros constitucionales de dos dibujos del mismo compuesto?",
        "solucion": "La conectividad. Girar el papel o cambiar la orientación del dibujo conserva quién está unido a quién."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos representaciones de una cadena lineal de tres carbonos colocan un OH en el extremo izquierdo y en el derecho respectivamente. Todos los demás enlaces coinciden. ¿Son dos sustancias diferentes?",
        "solucion": "No. Invertir el sentido de numeración intercambia los extremos de la misma cadena.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un análisis da la fórmula C₃H₈O. ¿Permite afirmar que el grupo OH está en el carbono central?",
        "solucion": "No. También puede estar en un extremo, y la fórmula por sí sola ni siquiera fija la función alcohol.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "colour/absorb": {
    "pasos": [
      {
        "pregunta": "Una superficie iluminada con luz blanca absorbe sobre todo el rojo. ¿Qué luz puede llegar al observador?",
        "solucion": "La parte reflejada, con menos componente roja que la incidente."
      },
      {
        "pregunta": "¿Qué ocurre al iluminarla con luz exclusivamente roja si absorbe casi todo ese rojo?",
        "solucion": "Se verá oscura. No hay otras longitudes de onda incidentes que pueda reflejar."
      }
    ],
    "examen": [
      {
        "pregunta": "Un filtro ideal solo deja pasar verde. Se ilumina con una mezcla de rojo y azul sin componente verde. ¿Qué se observa detrás?",
        "solucion": "Idealmente oscuridad, pues el espectro de entrada no incluye la banda transmitida.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un objeto se ve oscuro bajo una lámpara roja. ¿Puedes deducir su color bajo luz blanca?",
        "solucion": "No. Falta saber qué hace con las restantes longitudes de onda.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "biochem/building-blocks": {
    "pasos": [
      {
        "pregunta": "Un collar de diez cuentas representa una cadena lineal de diez unidades. ¿Cuántas uniones conectan todas sus vecinas?",
        "solucion": "Nueve. La primera unidad no necesita un enlace con una anterior."
      },
      {
        "pregunta": "¿Qué cambia si unes los dos extremos?",
        "solucion": "Aparece una unión más y se forma un ciclo con diez enlaces."
      }
    ],
    "examen": [
      {
        "pregunta": "En un esquema hay dos cadenas lineales separadas, cada una de seis unidades. Se conectan por los extremos sin cerrar un anillo. ¿Cuántas uniones tiene la nueva cadena?",
        "solucion": "Once. Cada cadena tenía cinco y se crea una unión adicional.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos cadenas lineales tienen el mismo número de unidades de cada clase. ¿Tiene que coincidir el orden?",
        "solucion": "No. Una misma composición admite secuencias diferentes.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "heat/conduction": {
    "pasos": [
      {
        "pregunta": "Dos paredes del mismo material y área separan temperaturas iguales a ambos lados en dos experimentos. Una es el doble de gruesa. ¿Qué cambia en régimen estacionario?",
        "solucion": "Con el mismo salto térmico, la pared doble transmite la mitad de potencia."
      },
      {
        "pregunta": "¿Qué ocurre si a la vez se duplica su área?",
        "solucion": "El aumento de área compensa el del espesor. La potencia vuelve al valor inicial."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos paneles del mismo material tienen iguales diferencias de temperatura. El segundo tiene triple área y doble espesor. ¿Qué fracción de la potencia del primero transmite?",
        "solucion": "Tres medios. En conducción plana estacionaria la potencia es proporcional al área y al inverso del espesor.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una pared transmite menos calor por segundo que otra. ¿Demuestra eso que su material conduce peor?",
        "solucion": "No. Pueden diferir el área, el espesor o la diferencia de temperatura.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "weather/forecasting": {
    "pasos": [
      {
        "pregunta": "Cuatro simulaciones pronostican 10, 11, 12 y 11 mm de lluvia. ¿Qué información conservas además del promedio?",
        "solucion": "La dispersión. Las predicciones ocupan el intervalo de 10 a 12 mm."
      },
      {
        "pregunta": "¿Un conjunto muy agrupado garantiza exactitud?",
        "solucion": "Puede compartir un sesgo de modelo o de condiciones iniciales. Hace falta compararlo con observaciones."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos conjuntos tienen media 10 mm. A contiene 9, 10 y 11; B contiene 2, 10 y 18. ¿Qué diferencia importa al planificar un umbral de 15 mm?",
        "solucion": "B incluye un resultado por encima del umbral y tiene mayor dispersión. La media sola oculta esa diferencia.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Las veinte simulaciones coinciden en una temperatura. ¿Puedes asignar por ello probabilidad cero a cualquier otra temperatura?",
        "solucion": "No. El conjunto puede omitir fuentes de incertidumbre o compartir un error sistemático.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "climate/balance": {
    "pasos": [
      {
        "pregunta": "Un planeta absorbe en promedio 240 W/m² y emite 238 W/m². ¿Cuál es el balance?",
        "solucion": "Entran 2 W/m² netos en promedio."
      },
      {
        "pregunta": "¿Es una potencia o una energía acumulada?",
        "solucion": "Es potencia por área. Para obtener energía por área en un intervalo se multiplica por el tiempo."
      }
    ],
    "examen": [
      {
        "pregunta": "Una superficie ideal gana 3 W/m² netos durante 10 minutos. ¿Qué energía neta por metro cuadrado recibe?",
        "solucion": "3 × 600 = 1800 J/m².",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos planetas tienen el mismo flujo entrante. ¿Tienen necesariamente el mismo balance radiativo?",
        "solucion": "No. Importan la fracción reflejada y la energía emitida.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "astronomy/distances": {
    "pasos": [
      {
        "pregunta": "Una estrella tiene paralaje anual de 0,5 segundos de arco. ¿Qué representa ese ángulo?",
        "solucion": "El desplazamiento angular de semiamplitud asociado a una base de una unidad astronómica."
      },
      {
        "pregunta": "¿Qué distancia resulta en pársecs?",
        "solucion": "La distancia en pársecs es el inverso de la paralaje en segundos de arco. Sale 2 pc."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos estrellas tienen paralajes de 0,2 y 0,05 segundos de arco. ¿Cuál está más lejos y por qué factor?",
        "solucion": "La segunda: 20 pc frente a 5 pc, cuatro veces más lejos.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una estrella parece cuatro veces más débil que otra. ¿Podrías determinar sus distancias con esos únicos datos?",
        "solucion": "No. Las luminosidades intrínsecas también pueden ser distintas.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "exoplanets/transits": {
    "pasos": [
      {
        "pregunta": "Una estrella uniforme pierde un 1 % de brillo en un tránsito completo de un planeta oscuro. ¿Qué compara esa fracción?",
        "solucion": "Las áreas de los discos proyectados en el modelo ideal."
      },
      {
        "pregunta": "¿Qué fracción del radio estelar tiene el planeta?",
        "solucion": "√0,01=0,1. El radio es una décima del estelar."
      }
    ],
    "examen": [
      {
        "pregunta": "Un tránsito ideal atenúa el flujo un 0,25 %. La estrella tiene radio doble del Sol. ¿Cuál es el radio planetario en radios solares?",
        "solucion": "√0,0025 × 2 = 0,1 radios solares.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos tránsitos tienen la misma profundidad. ¿Implica eso dos planetas de igual tamaño?",
        "solucion": "Solo si los radios de las estrellas coinciden y son aplicables los mismos supuestos geométricos.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "magnetism/faraday": {
    "pasos": [
      {
        "pregunta": "Una espira recibe flujo magnético constante aunque el campo sea intenso. ¿Se induce tensión por ese flujo?",
        "solucion": "No en una espira fija con flujo constante. Importa su variación temporal."
      },
      {
        "pregunta": "¿Qué cambia al invertir el sentido de la variación?",
        "solucion": "Se invierte la polaridad inducida para la misma orientación de la espira."
      }
    ],
    "examen": [
      {
        "pregunta": "Diez espiras idénticas ven caer el flujo por espira de 0,03 Wb a 0,01 Wb en 0,1 s. ¿Qué magnitud tiene la tensión media inducida?",
        "solucion": "Diez por 0,02/0,1 = 2 V.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un imán permanece quieto junto a una espira rígida e inmóvil. ¿Su presencia basta para mantener una tensión inducida constante?",
        "solucion": "No. Hace falta que cambie el flujo enlazado.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "grid/transmission": {
    "pasos": [
      {
        "pregunta": "Una línea idealizada transmite igual potencia a tensión doble. ¿Qué ocurre con la corriente?",
        "solucion": "Se reduce a la mitad para el mismo factor de potencia."
      },
      {
        "pregunta": "¿Y las pérdidas resistivas si la resistencia de la línea sigue igual?",
        "solucion": "Bajan a un cuarto porque la potencia disipada es I²R."
      }
    ],
    "examen": [
      {
        "pregunta": "Una línea disipaba 90 W. A igual potencia entregada y resistencia, se triplica la tensión en el modelo ideal. ¿Qué disipación esperas?",
        "solucion": "10 W. La corriente cae a un tercio y las pérdidas a una novena parte.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Sabes solo que una línea tiene mayor tensión que otra. ¿Puedes afirmar que disipa menos potencia?",
        "solucion": "No. Faltan la potencia transmitida, la resistencia y las condiciones eléctricas.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "emwaves/spectrum": {
    "pasos": [
      {
        "pregunta": "Una onda electromagnética en el vacío duplica su frecuencia. ¿Qué magnitud permanece constante?",
        "solucion": "Su rapidez de propagación, c."
      },
      {
        "pregunta": "¿Cómo se ajusta la distancia entre crestas?",
        "solucion": "Se reduce a la mitad porque c es igual a frecuencia por longitud de onda."
      }
    ],
    "examen": [
      {
        "pregunta": "Una señal de 100 MHz tiene longitud de onda de 3 m en el vacío. ¿Qué longitud tiene una de 150 MHz?",
        "solucion": "2 m. El producto frecuencia por longitud se mantiene.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos ondas tienen la misma frecuencia en medios distintos. ¿Tienen necesariamente igual longitud de onda?",
        "solucion": "No. La rapidez de propagación puede cambiar con el medio.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "semiconductors/leds": {
    "pasos": [
      {
        "pregunta": "Un LED emite fotones de energía mayor que otro. ¿Qué magnitud óptica será mayor para esos fotones?",
        "solucion": "Su frecuencia, porque cada fotón tiene energía hν."
      },
      {
        "pregunta": "¿Qué cambia en la longitud de onda en el vacío?",
        "solucion": "Es menor, ya que λ=c/ν."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos fotones tienen longitudes de onda de 450 y 600 nm. ¿Cuál transporta más energía y por qué factor?",
        "solucion": "El de 450 nm transporta 600/450=4/3 veces la energía del otro.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un LED parece más brillante que otro. ¿Significa que cada fotón es más energético?",
        "solucion": "No. Influyen el número de fotones, la dirección y la sensibilidad del ojo.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "rotation/inertia": {
    "pasos": [
      {
        "pregunta": "Dos masas puntuales iguales giran a igual distancia del eje. ¿Qué ocurre con la inercia si ambas distancias se duplican?",
        "solucion": "Se multiplica por cuatro porque cada contribución es mr²."
      },
      {
        "pregunta": "Si no hay momento externo, ¿qué pasa con la velocidad angular tras esa redistribución?",
        "solucion": "Se divide entre cuatro para conservar Iω."
      }
    ],
    "examen": [
      {
        "pregunta": "Una patinadora reduce su momento de inercia de 6 a 4 kg·m² y giraba a 2 rad/s. ¿Cuál es su nueva rapidez angular con momento externo despreciable?",
        "solucion": "3 rad/s, pues 6 × 2 = 4 × 3.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos ruedas tienen la misma masa y el mismo radio exterior. ¿Es suficiente para asegurar igual inercia?",
        "solucion": "No. Importa cómo se distribuye la masa respecto al eje.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "gyroscopes/vector": {
    "pasos": [
      {
        "pregunta": "Un volante gira alrededor de un eje fijo. Un momento externo perpendicular actúa brevemente. ¿Qué cambia en su momento angular?",
        "solucion": "La variación instantánea apunta en la dirección del momento externo."
      },
      {
        "pregunta": "¿Qué ocurre en primera aproximación con su módulo?",
        "solucion": "Una variación perpendicular cambia sobre todo la dirección y no el módulo a primer orden."
      }
    ],
    "examen": [
      {
        "pregunta": "Un volante tiene momento angular horizontal hacia el este. Un impulso angular pequeño apunta al norte. ¿Hacia dónde gira el vector resultante?",
        "solucion": "Se inclina desde el este hacia el norte, por suma vectorial.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un volante mantiene constante el módulo de su momento angular. ¿Puedes deducir que el momento externo es cero?",
        "solucion": "No. Un momento perpendicular puede cambiar su dirección manteniendo el módulo.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "statmech/microstates": {
    "pasos": [
      {
        "pregunta": "Dos monedas distinguibles y equilibradas se lanzan. ¿Cuántos resultados microscópicos hay?",
        "solucion": "Cuatro ordenados: CC, CX, XC y XX, usando C para cara y X para cruz."
      },
      {
        "pregunta": "¿Por qué una cara es más frecuente que dos caras?",
        "solucion": "Hay dos resultados con una cara y solo uno con dos. Los cuatro tienen igual probabilidad."
      }
    ],
    "examen": [
      {
        "pregunta": "Se lanzan tres monedas equilibradas e independientes. ¿Qué es más probable, dos caras o tres y en qué proporción?",
        "solucion": "Hay tres disposiciones con dos caras y una con tres. La primera es tres veces más probable.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una macroconfiguración tiene más microestados que otra. ¿Basta siempre contarlos para comparar probabilidades?",
        "solucion": "Solo si los microestados son equiprobables. En otro caso hay que sumar sus probabilidades.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "relativity/time-dilation": {
    "pasos": [
      {
        "pregunta": "Un reloj pasa entre dos sucesos que ocurren en su propia trayectoria. ¿Qué tiempo mide?",
        "solucion": "El tiempo propio de ese reloj."
      },
      {
        "pregunta": "Si otro sistema inercial mide un intervalo doble, ¿cuál es el factor de dilatación?",
        "solucion": "El cociente entre tiempo coordenado y propio es 2 para ese movimiento uniforme."
      }
    ],
    "examen": [
      {
        "pregunta": "En un experimento ideal el factor de dilatación es 1,25. El reloj viajero registra 8 μs entre dos sucesos suyos. ¿Qué mide el laboratorio?",
        "solucion": "10 μs.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos relojes marcan horas distintas al reunirse. ¿Puede deducirse su velocidad relativa con una sola lectura sin saber cómo se sincronizaron?",
        "solucion": "No. Faltan el estado inicial y la historia de ambos relojes.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "spacetime/interval": {
    "pasos": [
      {
        "pregunta": "Entre dos eventos transcurren 5 años y hay 3 años luz de separación en un marco inercial. ¿Qué unidades convienen?",
        "solucion": "Usa años y años luz con c=1 año luz por año para comparar cΔt y Δx."
      },
      {
        "pregunta": "¿Qué tipo de intervalo resulta?",
        "solucion": "Su cuadrado es 5²−3²=16 años luz cuadrados. Es temporal."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos sucesos distan 6 años luz y transcurren 4 años en un marco. ¿Puede una señal luminosa o más lenta unirlos?",
        "solucion": "No. Necesitaría recorrer 6 años luz en solo 4 años. El intervalo es espacial.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos sucesos ocurren en el mismo sitio en un marco inercial en instantes distintos. ¿Pueden ser simultáneos en otro marco inercial?",
        "solucion": "No. Su separación es temporal y el orden temporal se conserva.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "blackholes/black-holes": {
    "pasos": [
      {
        "pregunta": "Para un agujero negro sin carga ni giro el radio característico es 2GM/c². ¿Qué cantidades son constantes en una comparación de masas?",
        "solucion": "G y c; el radio crece proporcionalmente a la masa."
      },
      {
        "pregunta": "¿Cómo cambia el área del horizonte al duplicar la masa?",
        "solucion": "Como el área es 4πr², se multiplica por cuatro."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos agujeros negros ideales sin giro tienen masas en razón 3:1. ¿En qué razón están sus áreas de horizonte?",
        "solucion": "En razón 9:1.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "¿La misma fórmula de horizonte describe sin más un agujero negro que gira rápidamente?",
        "solucion": "El giro modifica la geometría. Hacen falta el momento angular y el modelo correspondiente.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "cosmology/redshift": {
    "pasos": [
      {
        "pregunta": "Una línea emitida a 500 nm se recibe a 600 nm. ¿Qué longitud usarías como referencia del cambio relativo?",
        "solucion": "La emitida. La diferencia es 100 nm respecto a 500."
      },
      {
        "pregunta": "¿Cuál es el corrimiento z?",
        "solucion": "100/500=0,2. La longitud observada equivale a 1,2 veces la emitida."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos líneas de una misma galaxia se emitieron a 400 y 600 nm. La primera se ve a 500 nm. ¿Dónde debería aparecer la segunda si comparten corrimiento?",
        "solucion": "A 750 nm. Ambas se multiplican por 500/400=1,25.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Ves una línea aislada a 700 nm sin identificarla. ¿Basta para calcular el corrimiento al rojo?",
        "solucion": "Falta su longitud de onda en reposo. Distintas identificaciones darían valores diferentes.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "quantum/photons": {
    "pasos": [
      {
        "pregunta": "Dos haces monocromáticos tienen igual potencia. Uno tiene el doble de frecuencia. ¿Cuál tiene fotones más energéticos?",
        "solucion": "El de frecuencia doble, porque E=hν."
      },
      {
        "pregunta": "¿Cuál emite más fotones por segundo?",
        "solucion": "El de menor frecuencia emite el doble para entregar la misma energía por segundo."
      }
    ],
    "examen": [
      {
        "pregunta": "Un detector ideal recibe un haz de frecuencia triple pero de igual potencia que antes. ¿Cómo cambia la tasa de fotones?",
        "solucion": "Se reduce a un tercio.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Un detector cuenta más fotones en el segundo haz. ¿Prueba eso que recibe mayor potencia?",
        "solucion": "No. También hay que conocer la energía por fotón y la eficiencia de detección.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "periodic/shells": {
    "pasos": [
      {
        "pregunta": "Un átomo neutro tiene Z=12. ¿Cuántos protones y electrones contiene?",
        "solucion": "Doce de cada uno. El número atómico fija los protones y la neutralidad iguala electrones y protones."
      },
      {
        "pregunta": "Si pierde dos electrones, ¿cambia de elemento?",
        "solucion": "No. Queda con diez electrones y carga +2, pero conserva doce protones."
      }
    ],
    "examen": [
      {
        "pregunta": "Un ion contiene 18 electrones y tiene carga −1 en unidades elementales. ¿Cuál es su número atómico?",
        "solucion": "17. Tiene un electrón más que protones.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos especies poseen diez electrones. ¿Están obligadas a ser el mismo elemento?",
        "solucion": "No. Por ejemplo, un átomo neutro de diez protones y un ion de once protones y carga +1 tienen diez electrones.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "chirality/hands": {
    "pasos": [
      {
        "pregunta": "Marca con un punto el pulgar de dos guantes, uno derecho y uno izquierdo. ¿Qué relación hay entre ellos?",
        "solucion": "Son imágenes especulares."
      },
      {
        "pregunta": "¿Por qué girar uno no sirve para hacerlo coincidir con el otro?",
        "solucion": "Una rotación conserva la orientación espacial. Los guantes presentan lateralidad opuesta."
      }
    ],
    "examen": [
      {
        "pregunta": "Un objeto puede superponerse exactamente a su imagen en un espejo mediante giros y desplazamientos. ¿Cómo lo clasificarías?",
        "solucion": "Es aquiral. Su imagen especular es superponible.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos modelos moleculares tienen la misma fórmula. ¿Puedes decidir solo con esa información si son enantiómeros?",
        "solucion": "No. Se necesita la conectividad y la disposición tridimensional de los grupos.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "mechanisms/arrows": {
    "pasos": [
      {
        "pregunta": "Una flecha curva de dos puntas en notación de Lewis sale de un par libre. ¿Qué representa su origen?",
        "solucion": "Los dos electrones que se redistribuyen."
      },
      {
        "pregunta": "Si termina entre dos átomos, ¿qué debes reflejar en el dibujo final?",
        "solucion": "El nuevo par enlazante y las cargas formales coherentes. El total de electrones debe conservarse."
      }
    ],
    "examen": [
      {
        "pregunta": "En un esquema una flecha de par sale de un enlace y termina sobre uno de sus dos átomos. ¿Qué cambio representa?",
        "solucion": "Los dos electrones del enlace quedan asignados a ese átomo y pasan a representarse como un par libre.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos dibujos tienen distinta carga total y no muestran otras especies ni intercambio de electrones. ¿Puede explicarlos una mera redistribución interna de pares?",
        "solucion": "No. Redistribuir pares no cambia la carga total del sistema representado.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "spectroscopy/beer": {
    "pasos": [
      {
        "pregunta": "Una disolución diluida tiene absorbancia 0,30 en una cubeta de 1 cm. ¿Qué ocurre al duplicar solo el recorrido óptico ideal?",
        "solucion": "La absorbancia se duplica hasta 0,60 si la ley de Beer–Lambert es aplicable."
      },
      {
        "pregunta": "¿Cómo mantendrías la lectura inicial si el recorrido se duplica?",
        "solucion": "Reduciendo a la mitad la concentración, con la misma sustancia y longitud de onda."
      }
    ],
    "examen": [
      {
        "pregunta": "Una muestra tiene A=0,80 en 2 cm. Se diluye hasta la mitad de concentración y se mide en 1 cm. ¿Cuál será su absorbancia ideal?",
        "solucion": "0,20, porque concentración y recorrido aportan cada uno un factor 1/2.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos muestras dan A=0,30. ¿Implica la misma concentración?",
        "solucion": "Solo con el mismo coeficiente de absorción y el mismo recorrido, dentro del régimen lineal.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "drugs/binding": {
    "pasos": [
      {
        "pregunta": "En un modelo de fichas, 12 de 20 lugares de unión están ocupados. ¿Qué mide la fracción 12/20?",
        "solucion": "La fracción de lugares ocupados, 0,60."
      },
      {
        "pregunta": "¿Qué no indica por sí sola esa fracción?",
        "solucion": "Ni la rapidez de intercambio ni la respuesta del sistema. Es una foto de ocupación."
      }
    ],
    "examen": [
      {
        "pregunta": "Dos modelos tienen 15 de 30 y 24 de 60 lugares ocupados. ¿Cuál tiene mayor fracción ocupada?",
        "solucion": "El primero: 50 % frente a 40 %, aunque el segundo tiene más lugares ocupados en términos absolutos.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Se cuentan diez lugares ocupados sin saber cuántos hay en total. ¿Podrías calcular su porcentaje?",
        "solucion": "No. Diez de diez equivale al 100 % y diez de cien al 10 %.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "quantumcomp/qubit": {
    "pasos": [
      {
        "pregunta": "Un cúbit ideal se prepara con amplitudes reales 3/5 y 4/5 en la base de lectura. ¿Qué representan sus cuadrados?",
        "solucion": "Las probabilidades de los dos resultados, 9/25 y 16/25."
      },
      {
        "pregunta": "¿Cómo se comprueba la normalización?",
        "solucion": "Las probabilidades deben sumar uno: 9/25+16/25=1."
      }
    ],
    "examen": [
      {
        "pregunta": "Un estado tiene probabilidad 0,36 de dar cero en una medición ideal de dos resultados. ¿Cuál es el módulo de la amplitud del resultado uno?",
        "solucion": "La probabilidad restante es 0,64 y su raíz es 0,8.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Dos preparaciones dan mitad ceros y mitad unos en una base. ¿Basta para afirmar que representan exactamente el mismo estado?",
        "solucion": "No. Por ejemplo, fases relativas distintas pueden conservar esas probabilidades y cambiar mediciones en otra base.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "lasers/interferometry": {
    "pasos": [
      {
        "pregunta": "Un espejo se desplaza 1 μm en un brazo de ida y vuelta. ¿Cuánto cambia la longitud óptica en aire aproximado?",
        "solucion": "2 μm, porque cambia la ida y también el regreso."
      },
      {
        "pregunta": "Si la longitud de onda es 0,5 μm, ¿cuántas franjas completas pasan?",
        "solucion": "Cuatro, una por cada longitud de onda de cambio en el camino óptico."
      }
    ],
    "examen": [
      {
        "pregunta": "Se cuentan seis franjas al mover un espejo en un interferómetro de ida y vuelta con luz de 600 nm. ¿Cuánto se desplazó el espejo?",
        "solucion": "6 × 600/2 = 1800 nm.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una lectura de intensidad se repite al final de un desplazamiento. ¿Basta para fijar el desplazamiento del espejo?",
        "solucion": "No. La intensidad es periódica y pueden haber pasado varios números de franjas.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "nuclear/half-life": {
    "pasos": [
      {
        "pregunta": "Una muestra ideal conserva un cuarto de los núcleos iniciales. ¿Cuántas semividas han pasado en el modelo medio?",
        "solucion": "Dos: una mitad y después la mitad de esa mitad."
      },
      {
        "pregunta": "¿Se puede decir cuándo se desintegrará un núcleo concreto?",
        "solucion": "No. El modelo da una probabilidad y describe estadísticamente conjuntos."
      }
    ],
    "examen": [
      {
        "pregunta": "En 18 días una actividad, corregida por el fondo, cae de 160 a 20 cuentas por minuto para un solo isótopo. ¿Cuál es su semivida estimada?",
        "solucion": "Son tres reducciones a la mitad: 160, 80, 40 y 20. Cada una dura 6 días.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Mides 25 cuentas por minuto una sola vez. ¿Permite eso determinar la semivida de una fuente desconocida?",
        "solucion": "No. Hacen falta medidas comparables a distintos tiempos y considerar el fondo.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  },
  "particles/antimatter": {
    "pasos": [
      {
        "pregunta": "Una partícula tiene carga −e. ¿Qué carga tiene su antipartícula?",
        "solucion": "+e, la carga opuesta."
      },
      {
        "pregunta": "Si ambas tienen el mismo módulo de carga, ¿cómo es la carga total de la pareja?",
        "solucion": "Cero. Sus masas en reposo son iguales y sus cargas se cancelan."
      }
    ],
    "examen": [
      {
        "pregunta": "Una pareja partícula–antipartícula de cargas +e y −e desaparece. ¿Puede el único producto tener carga +e en un sistema aislado?",
        "solucion": "No. Se incumpliría la conservación de la carga total inicial, que era cero.",
        "variante": "Aplicación en otro caso"
      },
      {
        "pregunta": "Una partícula carece de carga eléctrica. ¿Basta para afirmar que es su propia antipartícula?",
        "solucion": "No. Otros números cuánticos pueden distinguirla, como ocurre con el neutrón y el antineutrón.",
        "variante": "Hipótesis e interpretación"
      }
    ]
  }
};
