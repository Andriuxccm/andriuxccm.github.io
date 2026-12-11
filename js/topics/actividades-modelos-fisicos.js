export const actividadesFisicas = {
  "magnetohidrodinamica": {
    "continuo": [
      {
        "type": "numeric",
        "title": "Corriente de dos especies",
        "prompt": "Los iones y electrones tienen igual densidad numérica. El producto en vale 0,06 C/m³. Hacia el este los iones avanzan a 9 m/s y los electrones a 4 m/s. ¿Qué densidad de corriente obtienes hacia el este?",
        "answer": 0.3,
        "unit": "A/m²",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.78,
            "tol": 1e-05,
            "why": "Has sumado las velocidades. El signo de la carga electrónica hace que su movimiento reste."
          }
        ],
        "explain": "La velocidad relativa es 9−4=5 m/s. Multiplica 0,06 por 5 y obtienes 0,30 A/m²."
      }
    ],
    "induccion": [
      {
        "type": "numeric",
        "title": "Dos escalas de tiempo",
        "prompt": "La velocidad de un fluido es 6 m/s, la longitud característica es 4 m y la difusividad magnética es 3 m²/s. ¿Cuánto vale el número de Reynolds magnético?",
        "answer": 8.0,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.125,
            "tol": 1e-05,
            "why": "Has invertido el cociente. El número compara el tiempo de difusión con el de arrastre."
          }
        ],
        "explain": "Para el transporte el tiempo es 4/6 s. Para la difusión es 16/3 s. El segundo dividido entre el primero da 8."
      }
    ],
    "flujo": [
      {
        "type": "numeric",
        "title": "Un tubo se estrecha",
        "prompt": "Un campo uniforme perpendicular a una sección de 8 cm² vale 3 mT. Si se conserva el flujo y la sección pasa a 2 cm², ¿qué magnitud alcanza el campo?",
        "answer": 12.0,
        "unit": "mT",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.75,
            "tol": 1e-05,
            "why": "Cuando se estrecha el tubo, el campo debe aumentar para conservar el mismo flujo."
          }
        ],
        "explain": "La sección se divide entre cuatro. En esa sección más pequeña el campo se multiplica por cuatro, hasta 12 mT."
      }
    ]
  },
  "optica-no-lineal": {
    "respuesta": [
      {
        "type": "numeric",
        "title": "Cuadrado del campo",
        "prompt": "Se duplica la amplitud del campo eléctrico. ¿Por qué factor crece la magnitud del término de polarización que es proporcional al cuadrado del campo?",
        "answer": 4.0,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.0,
            "tol": 1e-05,
            "why": "El factor dos se aplica a cada una de las dos copias del campo en el producto."
          }
        ],
        "explain": "Sustituye E por 2E en E². Queda 4E²."
      }
    ],
    "energia": [
      {
        "type": "numeric",
        "title": "Dos colores entran",
        "prompt": "En una mezcla por suma de frecuencias, entran ondas de 200 THz y 320 THz. ¿Qué frecuencia debe tener la nueva onda por conservación de la energía?",
        "answer": 520.0,
        "unit": "THz",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 120.0,
            "tol": 1e-05,
            "why": "La resta daría la frecuencia de otro proceso. Aquí contribuye la energía de ambos fotones iniciales."
          }
        ],
        "explain": "Cada fotón aporta h por su frecuencia. Al cancelar h en el balance se obtiene 200+320=520 THz."
      }
    ],
    "kerr": [
      {
        "type": "numeric",
        "title": "Cambio de índice",
        "prompt": "Un medio tiene índice lineal 1,50 y coeficiente Kerr n₂=2×10⁻¹⁸ m²/W. A una intensidad de 3×10¹² W/m², ¿cuántas millonésimas aumenta el índice?",
        "answer": 6.0,
        "unit": "millonésimas",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 1.5,
            "tol": 1e-05,
            "why": "Se pregunta por el incremento del índice, que depende de la intensidad, no por el índice lineal."
          }
        ],
        "explain": "El producto n₂I es 6×10⁻⁶. Eso equivale a seis millonésimas."
      }
    ]
  },
  "acustica-arquitectonica": {
    "llegadas": [
      {
        "type": "numeric",
        "title": "Dos caminos al oído",
        "prompt": "El sonido se propaga a 340 m/s. El camino directo mide 4 m y el reflejado 10,8 m. ¿Cuántos milisegundos después llega el reflejado?",
        "answer": 20.0,
        "unit": "ms",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.02,
            "tol": 1e-05,
            "why": "Tu resultado está en segundos. Un segundo contiene mil milisegundos."
          }
        ],
        "explain": "El exceso de recorrido es 6,8 m. Dividir por 340 da 0,020 s, o 20 ms."
      }
    ],
    "absorcion": [
      {
        "type": "numeric",
        "title": "Contar área absorbente",
        "prompt": "Una pared tiene 15 m² con coeficiente de absorción 0,4. Otra tiene 20 m² con coeficiente 0,1. ¿Cuál es el área de absorción equivalente conjunta?",
        "answer": 8.0,
        "unit": "m²",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 35.0,
            "tol": 1e-05,
            "why": "Has sumado las superficies completas. Pondera cada una por la fracción de energía que absorbe."
          }
        ],
        "explain": "La primera contribuye 6 m² y la segunda 2 m². En conjunto suman 8 m²."
      }
    ],
    "modos": [
      {
        "type": "numeric",
        "title": "Un tono en el eje largo",
        "prompt": "Una sala tiene dos paredes rígidas paralelas separadas 5 m. Si el sonido viaja a 340 m/s, ¿cuál es la frecuencia del modo axial fundamental a lo largo de ese eje?",
        "answer": 34.0,
        "unit": "Hz",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 68.0,
            "tol": 1e-05,
            "why": "En el modo fundamental entre paredes rígidas cabe media longitud de onda entre ellas."
          }
        ],
        "explain": "La longitud de onda fundamental es 2×5=10 m. Su frecuencia vale 340/10=34 Hz."
      }
    ]
  },
  "teoria-elasticidad": {
    "traccion": [
      {
        "type": "numeric",
        "title": "Misma fuerza, distinta sección",
        "prompt": "Una probeta soporta tracción uniforme de 180 N sobre una sección de 6 mm². ¿Cuál es la tensión normal en MPa?",
        "answer": 30.0,
        "unit": "MPa",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 1080.0,
            "tol": 1e-05,
            "why": "La tensión es fuerza repartida sobre un área. Divide por esa área."
          }
        ],
        "explain": "Cada milímetro cuadrado soporta 180/6=30 N. Un N/mm² equivale a un MPa."
      }
    ],
    "lateral": [
      {
        "type": "numeric",
        "title": "Estrecharse al estirar",
        "prompt": "En el régimen elástico lineal, un material de razón de Poisson 0,25 se alarga un 0,8 %. Indica con signo el cambio porcentual de anchura.",
        "answer": -0.2,
        "unit": "%",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.2,
            "tol": 1e-05,
            "why": "Al estirar este material de razón de Poisson positiva, la anchura disminuye."
          }
        ],
        "explain": "Multiplica la deformación longitudinal por −0,25. Resulta −0,20 %."
      }
    ],
    "cizalla": [
      {
        "type": "numeric",
        "title": "Desplazar la tapa",
        "prompt": "La cara superior de una pieza de 100 mm de altura se desplaza 0,5 mm horizontalmente. Para esta pequeña deformación, ¿cuál es la deformación angular de ingeniería?",
        "answer": 0.005,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.5,
            "tol": 1e-05,
            "why": "0,5 es el desplazamiento en milímetros. Divídelo por el espesor expresado en las mismas unidades."
          }
        ],
        "explain": "La razón desplazamiento/altura vale 0,5/100=0,005."
      }
    ]
  },
  "dinamica-geofluidos": {
    "rotacion": [
      {
        "type": "numeric",
        "title": "Escala del giro",
        "prompt": "Una corriente avanza a 2 m/s, varía sobre 100 000 m y su parámetro de Coriolis tiene magnitud 0,0001 por segundo. ¿Cuál es su número de Rossby?",
        "answer": 0.2,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 5.0,
            "tol": 1e-05,
            "why": "Has invertido el cociente entre inercia y rotación. La velocidad característica va arriba."
          }
        ],
        "explain": "El producto de la longitud por la frecuencia da 10 m/s. Divide 2 entre 10 para obtener 0,2."
      }
    ],
    "ondas": [
      {
        "type": "numeric",
        "title": "Una onda larga",
        "prompt": "Modela el agua como una capa de 9 m de profundidad con gravedad aproximada de 9 m/s². ¿Con qué rapidez se propaga una onda de gravedad de longitud mucho mayor que esa profundidad?",
        "answer": 9.0,
        "unit": "m/s",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 81.0,
            "tol": 1e-05,
            "why": "El producto de gravedad y profundidad tiene unidades de rapidez al cuadrado. Falta tomar su raíz."
          }
        ],
        "explain": "gH vale 81 m²/s². Su raíz positiva da 9 m/s."
      }
    ],
    "deformacion": [
      {
        "type": "numeric",
        "title": "Distancia característica",
        "prompt": "En una capa de agua, una onda larga avanza a 12 m/s. El valor absoluto del parámetro de Coriolis es 0,00012 por segundo. ¿Cuál es el radio de deformación expresado en kilómetros?",
        "answer": 100.0,
        "unit": "km",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 100000.0,
            "tol": 1e-05,
            "why": "Ese resultado está en metros. Divide por mil para expresarlo en kilómetros."
          }
        ],
        "explain": "La longitud es c dividida por el valor absoluto de f. Son 100 000 m, equivalentes a 100 km."
      }
    ]
  },
  "eter-interferometria": {
    "reunir": [
      {
        "type": "numeric",
        "title": "Contar franjas",
        "prompt": "La diferencia de camino óptico cambia en 1,8 µm para luz de longitud de onda 0,6 µm. ¿Cuántas franjas pasan por el centro?",
        "answer": 3.0,
        "unit": "franjas",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 1.08,
            "tol": 1e-05,
            "why": "La cuenta de franjas es una razón de longitudes, no su producto."
          }
        ],
        "explain": "Cada cambio de una longitud de onda corresponde a una franja. Divide 1,8 por 0,6."
      }
    ],
    "paralelo": [
      {
        "type": "numeric",
        "title": "Dos tiempos de viaje",
        "prompt": "En el modelo clásico del éter de este ejercicio, usa unidades ficticias de m y s. La luz tendría rapidez 5 m/s respecto al medio. Un brazo de 12 m se movería a 1 m/s paralelo a sí mismo. ¿Qué tiempo de ida y vuelta predeciría ese modelo?",
        "answer": 5.0,
        "unit": "s",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 4.8,
            "tol": 1e-05,
            "why": "Usar 24/5 pasa por alto que el modelo histórico asigna distintas velocidades relativas a la ida y a la vuelta."
          }
        ],
        "explain": "La ida duraría 12/(5−1)=3 s y la vuelta 12/(5+1)=2 s. El total que predice ese modelo es 5 s."
      }
    ],
    "giro": [
      {
        "type": "numeric",
        "title": "Una señal cambia de signo",
        "prompt": "En una predicción, la diferencia de camino entre brazos pasa de +90 nm a −90 nm al girar el aparato. Usa luz de 600 nm. ¿Cuál es la magnitud del desplazamiento de franjas?",
        "answer": 0.3,
        "unit": "franjas",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.15,
            "tol": 1e-05,
            "why": "90 nm es la diferencia inicial. El cambio entre ambas orientaciones es el doble."
          }
        ],
        "explain": "Restar los dos valores da −180 nm. Su magnitud, dividida por 600 nm, vale 0,30 franjas."
      }
    ]
  },
  "teoria-calorico": {
    "mezcla": [
      {
        "type": "numeric",
        "title": "Termómetro de una mezcla",
        "prompt": "Se mezclan 200 g de agua a 20 °C con 100 g a 80 °C. Ambos lotes tienen el mismo calor específico. El recipiente no intercambia calor. ¿Cuál es la temperatura final?",
        "answer": 40.0,
        "unit": "°C",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 50.0,
            "tol": 1e-05,
            "why": "La media simple daría el mismo peso a dos masas diferentes."
          }
        ],
        "explain": "El agua fría pesa el doble. La media ponderada es (2×20+1×80)/3=40 °C."
      }
    ],
    "fase": [
      {
        "type": "numeric",
        "title": "Hielo en el punto de fusión",
        "prompt": "Un bloque de hielo a su punto de fusión recibe 167 kJ. Usa calor latente de fusión de 334 kJ/kg. Si sobra hielo al final, ¿cuánta masa se ha fundido?",
        "answer": 0.5,
        "unit": "kg",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.0,
            "tol": 1e-05,
            "why": "La energía suministrada es la mitad de la necesaria para fundir un kilogramo."
          }
        ],
        "explain": "Divide 167 kJ entre 334 kJ/kg para obtener 0,5 kg."
      }
    ],
    "trabajo": [
      {
        "type": "numeric",
        "title": "Agitación y energía interna",
        "prompt": "Un agitador entrega 900 J a un sistema térmicamente aislado de capacidad calorífica total constante 300 J/K. Si toda la energía entregada aumenta su energía interna, ¿cuánto sube la temperatura?",
        "answer": 3.0,
        "unit": "K",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.0,
            "tol": 1e-05,
            "why": "El aislamiento impide intercambiar calor con el exterior, pero el agitador entrega trabajo."
          }
        ],
        "explain": "El aumento de energía interna es 900 J. Cada kelvin requiere 300 J. Por tanto sube 3 K."
      }
    ]
  },
  "modelo-drude": {
    "deriva": [
      {
        "type": "numeric",
        "title": "Área y corriente",
        "prompt": "Una corriente uniforme de magnitud 12 A atraviesa 3 mm² de conductor. ¿Cuál es la magnitud de la densidad de corriente en A/mm²?",
        "answer": 4.0,
        "unit": "A/mm²",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 36.0,
            "tol": 1e-05,
            "why": "Una misma corriente distribuida sobre más área da menor densidad."
          }
        ],
        "explain": "La corriente por unidad de sección es 12/3=4 A/mm²."
      }
    ],
    "colisiones": [
      {
        "type": "numeric",
        "title": "Relajación y conductividad",
        "prompt": "Dos metales obedecen el modelo de Drude con idénticos n, carga y masa efectiva. El tiempo medio entre colisiones del segundo triplica al del primero. ¿Cuál es el cociente de conductividades segundo/primero?",
        "answer": 3.0,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.333,
            "tol": 1e-05,
            "why": "Triplicar el tiempo permite adquirir mayor deriva antes de perder memoria del movimiento."
          }
        ],
        "explain": "La conductividad nq²τ/m es proporcional a τ si los demás factores se mantienen. El cociente vale tres."
      }
    ],
    "pulso": [
      {
        "type": "numeric",
        "title": "Un recuerdo del pulso",
        "prompt": "Al desconectar el campo después de un pulso, una deriva inicial de 8 mm/s ha pasado a 4 mm/s en cierto intervalo. En el modelo de relajación exponencial, ¿qué magnitud tendrá después de otro intervalo idéntico?",
        "answer": 2.0,
        "unit": "mm/s",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.0,
            "tol": 1e-05,
            "why": "En una relajación exponencial se conserva la fracción perdida por intervalo, no la cantidad restada."
          }
        ],
        "explain": "El primer intervalo multiplica por un medio. El segundo vuelve a multiplicar 4 por un medio y deja 2 mm/s."
      }
    ]
  },
  "modelo-debye": {
    "modos": [
      {
        "type": "numeric",
        "title": "Contar grados de libertad",
        "prompt": "Una muestra idealizada de un cristal tridimensional contiene 80 átomos. ¿Cuántos modos vibracionales cuenta el modelo de Debye incluyendo los tres grados por átomo?",
        "answer": 240.0,
        "unit": "modos",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 80.0,
            "tol": 1e-05,
            "why": "Cada átomo tiene tres coordenadas espaciales independientes."
          }
        ],
        "explain": "La cuenta del modelo es 3N. Con N=80 resultan 240 modos."
      }
    ],
    "cubica": [
      {
        "type": "numeric",
        "title": "Duplicar la temperatura",
        "prompt": "En el régimen cúbico de Debye, la capacidad calorífica vibracional de una muestra vale 0,9 mJ/K a 2 K. Si ambas temperaturas pertenecen a ese régimen, ¿cuánto vale a 4 K?",
        "answer": 7.2,
        "unit": "mJ/K",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 1.8,
            "tol": 1e-05,
            "why": "La ley es cúbica. Duplicar la temperatura multiplica por ocho y no por dos."
          }
        ],
        "explain": "La razón 4/2 vale dos. Su cubo es ocho y 0,9×8 da 7,2 mJ/K."
      }
    ],
    "separar": [
      {
        "type": "numeric",
        "title": "Calor electrónico y vibracional",
        "prompt": "En un metal frío, C/T=γ+βT² con γ=3 mJ/K² y β=0,5 mJ/K⁴ para toda la muestra. A 2 K, ¿cuánto vale la capacidad calorífica C?",
        "answer": 10.0,
        "unit": "mJ/K",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 5.0,
            "tol": 1e-05,
            "why": "Has hallado C/T. Multiplica aún por la temperatura."
          }
        ],
        "explain": "Primero 3+0,5×2²=5 mJ/K². Al multiplicar por 2 K obtienes 10 mJ/K."
      }
    ]
  },
  "dinamica-radiativa": {
    "atenuacion": [
      {
        "type": "numeric",
        "title": "Apilar filtros iguales",
        "prompt": "Un filtro sin emisión transmite el 80 % de la intensidad que recibe. ¿Qué porcentaje de la intensidad inicial sale después de tres filtros idénticos?",
        "answer": 51.2,
        "unit": "%",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 40.0,
            "tol": 1e-05,
            "why": "Has restado tres veces el 20 % del haz inicial. Cada filtro absorbe un porcentaje de lo que le llega."
          }
        ],
        "explain": "La fracción que sobrevive es 0,8×0,8×0,8=0,512, es decir, 51,2 %."
      }
    ],
    "fuente": [
      {
        "type": "numeric",
        "title": "Una capa que emite",
        "prompt": "Una capa homogénea con transmisión 0,4 y función fuente 20 recibe desde el fondo intensidad 5. ¿Cuál es la intensidad de salida, en las mismas unidades?",
        "answer": 14.0,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.0,
            "tol": 1e-05,
            "why": "Ese es solo el aporte que sobrevive desde el fondo. La emisión propia también llega al detector."
          }
        ],
        "explain": "Del fondo sobreviven 0,4×5=2 unidades. La capa aporta (1−0,4)×20=12. La suma es 14."
      }
    ],
    "capas": [
      {
        "type": "numeric",
        "title": "Dos capas distintas",
        "prompt": "El fondo es oscuro. Una primera capa con fuente 12 transmite la mitad. Una segunda sin emisión transmite un cuarto de lo que le llega. ¿Qué intensidad emerge detrás de la segunda?",
        "answer": 1.5,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 6.0,
            "tol": 1e-05,
            "why": "Seis es la intensidad que sale de la primera capa. La segunda solo deja pasar un cuarto."
          }
        ],
        "explain": "La primera produce (1−0,5)×12=6. Al llegar al observador solo quedan 6/4=1,5."
      }
    ]
  },
  "optica-anisotropa": {
    "fase": [
      {
        "type": "numeric",
        "title": "Fracción de vuelta",
        "prompt": "Una lámina introduce una diferencia de camino óptico de 125 nm entre sus ejes para luz de 500 nm en el vacío. ¿Cuántos grados de desfase corresponden a esa diferencia?",
        "answer": 90.0,
        "unit": "°",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.25,
            "tol": 1e-05,
            "why": "0,25 es una fracción de vuelta. Para pasar a grados multiplícala por 360."
          }
        ],
        "explain": "125/500 es un cuarto de longitud de onda. Un cuarto de vuelta son 90°."
      }
    ],
    "media": [
      {
        "type": "numeric",
        "title": "Rotar una polarización lineal",
        "prompt": "Entra luz lineal con su polarización a +10° respecto a la horizontal. El eje rápido de una lámina de media onda ideal está a +30°. ¿Con qué ángulo entre 0° y 180° sale la polarización?",
        "answer": 50.0,
        "unit": "°",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 70.0,
            "tol": 1e-05,
            "why": "La polarización de entrada ya está inclinada. Debes reflejar su dirección respecto al eje propio."
          }
        ],
        "explain": "La entrada queda 20° por debajo del eje. La salida queda 20° por encima. Se obtiene 30°+20°=50°."
      }
    ],
    "analizador": [
      {
        "type": "numeric",
        "title": "Segundo filtro",
        "prompt": "Una onda lineal de intensidad 36 W/m² alcanza un analizador ideal cuyo eje forma 60° con su polarización. ¿Qué intensidad sale?",
        "answer": 9.0,
        "unit": "W/m²",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 18.0,
            "tol": 1e-05,
            "why": "Has usado el coseno una vez. La intensidad es proporcional al cuadrado de la amplitud proyectada."
          }
        ],
        "explain": "La proyección de amplitud se multiplica por cos 60°=0,5. La intensidad se multiplica por 0,5², dejando 9 W/m²."
      }
    ]
  },
  "superfluidez": {
    "componentes": [
      {
        "type": "numeric",
        "title": "Masa de la componente superfluida",
        "prompt": "En una muestra de helio-4 la densidad total es 140 kg/m³ y la fracción superfluida a esa temperatura es 0,75. ¿Cuál es la densidad de la componente superfluida?",
        "answer": 105.0,
        "unit": "kg/m³",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 35.0,
            "tol": 1e-05,
            "why": "Has calculado la densidad de la componente normal, que corresponde al cuarto restante."
          }
        ],
        "explain": "Tres cuartas partes de 140 son 105 kg/m³."
      }
    ],
    "contraflujo": [
      {
        "type": "numeric",
        "title": "Balance con dirección",
        "prompt": "Un flujo normal transporta +15 kg/(m²·s). La densidad superfluida es 75 kg/m³. Si el flujo total de masa debe ser cero, ¿cuál es la velocidad de la componente superfluida?",
        "answer": -0.2,
        "unit": "m/s",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.2,
            "tol": 1e-05,
            "why": "La magnitud es correcta. El flujo superfluido debe oponerse al normal para compensarlo."
          }
        ],
        "explain": "La corriente superfluida debe valer −15 kg/(m²·s). Dividirla por 75 kg/m³ da −0,2 m/s."
      }
    ],
    "ondas": [
      {
        "type": "numeric",
        "title": "Relojes para el segundo sonido",
        "prompt": "Un pulso de temperatura recorre 30 cm entre dos sensores en 15 ms. ¿Qué rapidez indica el tiempo de llegada?",
        "answer": 20.0,
        "unit": "m/s",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.0,
            "tol": 1e-05,
            "why": "Comprueba la conversión de centímetros y milisegundos antes de dividir."
          }
        ],
        "explain": "La distancia es 0,30 m y el tiempo 0,015 s. Su cociente da 20 m/s."
      }
    ]
  },
  "fisica-de-polimeros": {
    "contorno": [
      {
        "type": "numeric",
        "title": "Tramos a lo largo de la cadena",
        "prompt": "Una cadena consta de 18 tramos inextensibles de 0,4 nm cada uno. ¿Qué longitud recorrerías al seguirla desde un extremo hasta el otro?",
        "answer": 7.2,
        "unit": "nm",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 18.0,
            "tol": 1e-05,
            "why": "La cantidad de tramos debe multiplicarse por la longitud de cada tramo."
          }
        ],
        "explain": "Sumar dieciocho veces 0,4 nm equivale a calcular 18×0,4=7,2 nm."
      }
    ],
    "azar": [
      {
        "type": "numeric",
        "title": "Comparar dos cadenas ideales",
        "prompt": "La primera cadena ideal tiene 25 segmentos y la segunda 100. Con segmentos de igual largo e independientes, ¿por qué factor es mayor la distancia cuadrática media entre extremos de la segunda? Se pide el promedio de R².",
        "answer": 4.0,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.0,
            "tol": 1e-05,
            "why": "Dos sería el factor de la raíz del promedio. Aquí se pregunta por el propio promedio de R²."
          }
        ],
        "explain": "El promedio de R² es Nb², proporcional al número de segmentos. Al pasar de 25 a 100 crece por un factor cuatro."
      }
    ],
    "elasticidad": [
      {
        "type": "numeric",
        "title": "Rigidez y longitud",
        "prompt": "Dos cadenas ideales a igual temperatura tienen el mismo largo de segmento. La segunda tiene el triple de segmentos. Para darles la misma pequeña extensión, ¿cuál es el cociente aproximado entre la fuerza de la primera y la de la segunda?",
        "answer": 3.0,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.333,
            "tol": 1e-05,
            "why": "Ese es el cociente inverso. La cadena más larga tiene una rigidez menor."
          }
        ],
        "explain": "En el régimen gaussiano F=3kBT R/(Nb²). A extensión R fija, triplicar N divide por tres la fuerza. La primera requiere el triple."
      }
    ]
  },
  "movimiento-browniano-langevin": {
    "ensemble": [
      {
        "type": "numeric",
        "title": "Una media que oculta el movimiento",
        "prompt": "Cuatro partículas parten de cero y terminan en −3, −1, +1 y +3 µm en un eje. ¿Cuál es el promedio de sus desplazamientos al cuadrado?",
        "answer": 5.0,
        "unit": "µm²",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.0,
            "tol": 1e-05,
            "why": "La media de los desplazamientos sí es cero. Aquí primero se eleva cada desplazamiento al cuadrado."
          }
        ],
        "explain": "Los cuatro cuadrados son 9, 1, 1 y 9. Su suma es 20 y su promedio es 5 µm²."
      }
    ],
    "memoria": [
      {
        "type": "numeric",
        "title": "Reloj de la inercia",
        "prompt": "Una partícula tiene masa de 6×10⁻¹⁵ kg y coeficiente de arrastre lineal de 2×10⁻⁹ kg/s. ¿Cuántos microsegundos vale su tiempo de relajación de velocidad?",
        "answer": 3.0,
        "unit": "µs",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 3e-06,
            "tol": 1e-05,
            "why": "Ese tiempo está ya expresado en segundos. Convierte a microsegundos."
          }
        ],
        "explain": "El cociente masa/arrastre da 3×10⁻⁶ s. Un microsegundo equivale a 10⁻⁶ s."
      }
    ],
    "regimenes": [
      {
        "type": "numeric",
        "title": "Distancia cuadrática tras cuatro segundos",
        "prompt": "En una dimensión una partícula sin deriva está en régimen difusivo con D=0,7 µm²/s. ¿Qué desplazamiento cuadrático medio corresponde a 4 s?",
        "answer": 5.6,
        "unit": "µm²",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.8,
            "tol": 1e-05,
            "why": "En un eje la variación por unidad de tiempo es 2D. Falta el factor dos."
          }
        ],
        "explain": "Multiplica 2×0,7×4=5,6 µm². Esta expresión se usa en la etapa difusiva."
      }
    ]
  },
  "medios-porosos": {
    "poros": [
      {
        "type": "numeric",
        "title": "Huecos que transportan agua",
        "prompt": "Una muestra tiene volumen total 500 cm³. El volumen de poros que participan en el transporte es 75 cm³ y otros 25 cm³ están aislados. ¿Qué porcentaje corresponde a la porosidad efectiva?",
        "answer": 15.0,
        "unit": "%",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 20.0,
            "tol": 1e-05,
            "why": "Ese porcentaje incluye los huecos aislados. Solo cuenta los que participan en el transporte."
          }
        ],
        "explain": "Divide el volumen conectado de 75 cm³ por el total de 500 cm³ y multiplica por 100. Resulta 15 %."
      }
    ],
    "carga": [
      {
        "type": "numeric",
        "title": "Altura equivalente",
        "prompt": "Un punto está 3 m sobre el nivel de referencia. La presión relativa del agua allí es 20 000 Pa. Usa densidad 1000 kg/m³ y gravedad 10 m/s². ¿Cuál es la carga hidráulica?",
        "answer": 5.0,
        "unit": "m",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2.0,
            "tol": 1e-05,
            "why": "Dos metros corresponden solo al término de presión. La elevación también contribuye."
          }
        ],
        "explain": "La altura de presión es 20 000/(1000×10)=2 m. Al añadir 3 m de cota se obtiene una carga de 5 m."
      }
    ],
    "capas": [
      {
        "type": "numeric",
        "title": "Dos materiales en serie",
        "prompt": "El agua atraviesa en serie dos capas del mismo espesor y sección, con conductividades de 3 y 6 m/día. ¿Qué conductividad uniforme daría el mismo caudal bajo la misma pérdida de carga total?",
        "answer": 4.0,
        "unit": "m/día",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 4.5,
            "tol": 1e-05,
            "why": "Esa media aritmética describe capas paralelas de igual área bajo igual gradiente. Aquí se suman pérdidas en serie."
          }
        ],
        "explain": "Si cada espesor es L, la resistencia por unidad de sección es L/3+L/6=L/2. Al dividir el espesor total 2L por esa resistencia resulta 4 m/día."
      }
    ]
  }
};
