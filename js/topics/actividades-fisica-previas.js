export const actividadesPrevias = {
  "mecanica-analitica": {
    "accion": [
      {
        "type": "numeric",
        "title": "El signo del lagrangiano",
        "prompt": "En cierto instante un oscilador tiene masa de 2 kg, rapidez de 3 m/s, rigidez de 4 N/m y desplazamiento de 2 m. El potencial se toma cero en el equilibrio. ¿Cuánto vale su lagrangiano mecánico en ese instante?",
        "answer": 1.0,
        "unit": "J",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 17.0,
            "tol": 1e-05,
            "why": "Ese es el valor de la energía mecánica total. En el lagrangiano el término potencial entra con signo negativo."
          }
        ],
        "explain": "La energía cinética es 2×3²/2=9 J y el potencial elástico es 4×2²/2=8 J. La diferencia T−V vale 1 J."
      }
    ]
  },
  "campos-electromagneticos": {
    "balance": [
      {
        "type": "numeric",
        "title": "¿Cuánta energía queda en la caja?",
        "prompt": "Por la frontera de una caja entran 12 W de potencia electromagnética y salen 5 W. Dentro, el campo entrega 3 W a unas cargas. ¿A qué ritmo cambia la energía almacenada en el campo? Usa signo positivo si aumenta.",
        "answer": 4.0,
        "unit": "W",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 7.0,
            "tol": 1e-05,
            "why": "Siete vatios es la entrada neta por la frontera. Dentro de la caja el campo también da energía a las cargas."
          }
        ],
        "explain": "El flujo entrante neto vale 12−5=7 W. De esos siete vatios tres pasan a las cargas, de modo que el campo gana 4 J por segundo."
      }
    ]
  },
  "geofisica": {
    "ecos": [
      {
        "type": "numeric",
        "title": "Dos capas en un sondeo",
        "prompt": "Una onda sísmica viaja verticalmente y regresa tras 1,4 s. Atraviesa primero una capa de 300 m a 1500 m/s y luego roca a 2000 m/s hasta la interfaz que refleja la onda. ¿Qué espesor de la segunda capa ha recorrido en la ida?",
        "answer": 1000.0,
        "unit": "m",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 2400.0,
            "tol": 1e-05,
            "why": "Has admitido los 1,4 s enteros para la ida. El tiempo total también cuenta el viaje de vuelta."
          }
        ],
        "explain": "El tiempo de ida es 0,7 s. La capa superior ocupa 300/1500=0,2 s. Quedan 0,5 s en la roca y 2000×0,5=1000 m."
      }
    ]
  },
  "materia-blanda": {
    "superficie": [
      {
        "type": "numeric",
        "title": "Dos gotas y una misma tensión",
        "prompt": "Una gota esférica tiene un exceso de presión interna de 18 Pa respecto al exterior. Otra gota del mismo líquido en el mismo medio tiene el triple de radio. ¿Cuál es su exceso de presión?",
        "answer": 6.0,
        "unit": "Pa",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 54.0,
            "tol": 1e-05,
            "why": "La superficie está menos curvada cuando aumenta el radio. La presión capilar debe disminuir."
          }
        ],
        "explain": "Para una sola interfaz esférica Δp=2γ/R. Con igual tensión superficial γ, triplicar R reduce 18 Pa a la tercera parte."
      }
    ]
  },
  "instrumentacion-metrologia": {
    "incertidumbre": [
      {
        "type": "numeric",
        "title": "Comparar dos alturas",
        "prompt": "Dos sondas independientes miden las alturas de los extremos de una rampa. Sus incertidumbres estándar son 0,3 cm y 0,4 cm. ¿Qué incertidumbre estándar tiene la diferencia de alturas?",
        "answer": 0.5,
        "unit": "cm",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.1,
            "tol": 1e-05,
            "why": "Los valores medidos se restan, pero las varianzas de sus errores independientes se suman."
          }
        ],
        "explain": "Suma 0,3²+0,4²=0,25 cm². Toma la raíz positiva para regresar a centímetros y obtienes 0,5 cm."
      }
    ]
  },
  "fisica-computacional": {
    "convergencia": [
      {
        "type": "numeric",
        "title": "Predecir el siguiente error",
        "prompt": "Al dividir el paso temporal por dos, el error de una simulación baja de 0,32 m a 0,08 m. Si permanece la misma ley de convergencia, ¿qué error esperas al volver a dividir por dos el paso?",
        "answer": 0.02,
        "unit": "m",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.04,
            "tol": 1e-05,
            "why": "Has reducido el error a la mitad. Los datos muestran que dividir el paso por dos divide el error por cuatro."
          }
        ],
        "explain": "Compara 0,32/0,08=4. Aplicar el mismo cociente al siguiente refinamiento da 0,08/4=0,02 m."
      }
    ]
  },
  "sistemas-complejos": {
    "ramificacion": [
      {
        "type": "numeric",
        "title": "El tamaño de una generación",
        "prompt": "Cinco elementos activos generan en promedio 1,4 sucesores cada uno por generación, sin solapes ni agotamiento. ¿Cuántos elementos activos esperas en la segunda generación descendiente? La respuesta es un promedio.",
        "answer": 9.8,
        "unit": "elementos",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 7.0,
            "tol": 1e-05,
            "why": "Siete es lo esperado en la primera generación. Esos siete elementos también producen sucesores."
          }
        ],
        "explain": "La primera generación tiene media 5×1,4=7. La segunda tiene media 7×1,4=9,8. Un promedio puede ser decimal aunque cada ensayo tenga una cantidad entera."
      }
    ]
  },
  "fisica-atomica-molecular": {
    "rotacion": [
      {
        "type": "numeric",
        "title": "Dos niveles de un rotor",
        "prompt": "En una molécula ideal la constante rotacional B vale 0,4 meV. ¿Qué energía absorbe para pasar del nivel rotacional J=2 al nivel J=3?",
        "answer": 2.4,
        "unit": "meV",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 4.8,
            "tol": 1e-05,
            "why": "Ese valor corresponde al estado final medido desde J=0. Resta la energía que ya tenía el rotor."
          }
        ],
        "explain": "Con E=BJ(J+1), los niveles valen 0,4×6=2,4 meV y 0,4×12=4,8 meV. Absorbe la diferencia de 2,4 meV."
      }
    ]
  },
  "materia-condensada": {
    "red": [
      {
        "type": "numeric",
        "title": "Leer un máximo de difracción",
        "prompt": "La primera reflexión de Bragg de unos planos cristalinos aparece cuando el haz forma 30° con los planos. Si la longitud de onda es 0,18 nm, ¿qué separación tienen esos planos?",
        "answer": 0.18,
        "unit": "nm",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.09,
            "tol": 1e-05,
            "why": "Has dividido la longitud de onda por dos, pero la diferencia de caminos también contiene el seno del ángulo con el plano."
          }
        ],
        "explain": "En primer orden 2d sen(30°)=λ. Como el seno vale 0,5, el factor que multiplica a d es uno y d=0,18 nm."
      }
    ]
  },
  "biofisica-medicion": {
    "palanca": [
      {
        "type": "numeric",
        "title": "Equilibrar una maqueta de brazo",
        "prompt": "Una maqueta de antebrazo gira alrededor de una bisagra. Una pesa ejerce 15 N a una distancia perpendicular de 24 cm del eje. Un tirante ejerce el momento opuesto con un brazo perpendicular de 6 cm. Desprecia otros momentos. ¿Qué fuerza necesita el tirante para equilibrar la maqueta?",
        "answer": 60.0,
        "unit": "N",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 3.75,
            "tol": 1e-05,
            "why": "El tirante actúa más cerca del eje. Necesita más fuerza que la pesa para igualar su momento."
          }
        ],
        "explain": "La pesa ejerce un momento de 15×0,24=3,6 N·m. La fuerza del tirante debe producir ese mismo momento. Divide 3,6 por 0,06 y obtienes 60 N."
      }
    ]
  },
  "optica-cuantica": {
    "pares": [
      {
        "type": "numeric",
        "title": "Comparar coincidencias con el azar",
        "prompt": "En 10 000 ventanas iguales hay 200 clics en A, 500 en B y 5 coincidencias. Suponiendo baja ocupación, ¿cuál es la estimación de la correlación normalizada a retardo cero?",
        "answer": 0.5,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.0005,
            "tol": 1e-05,
            "why": "Ese es el porcentaje expresado como fracción de ventanas con coincidencias. Falta comparar con el valor que darían detecciones independientes."
          }
        ],
        "explain": "Si fueran independientes esperarías 10 000×(200/10 000)×(500/10 000)=10 coincidencias. El cociente observado/esperado es 5/10=0,5."
      }
    ]
  },
  "astroparticulas": {
    "espectro": [
      {
        "type": "numeric",
        "title": "¿Cuál es el flujo del intervalo?",
        "prompt": "Un detector registra 90 partículas en el intervalo de 2 a 5 GeV. La exposición efectiva, ya integrada en área, tiempo y ángulo sólido, es 6 m²·s·sr. ¿Cuál es el flujo diferencial medio en el intervalo?",
        "answer": 5.0,
        "unit": "partículas/(m²·s·sr·GeV)",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 15.0,
            "tol": 1e-05,
            "why": "Esa es la tasa por exposición para el intervalo completo. Para compararla por unidad de energía también hay que dividir por su anchura."
          }
        ],
        "explain": "El intervalo abarca 5−2=3 GeV. Al repartir los 90 sucesos entre la exposición 6 y la anchura 3 obtienes 90/(6×3)=5."
      }
    ]
  },
  "relatividad-numerica": {
    "malla": [
      {
        "type": "numeric",
        "title": "Ajustar el reloj de una malla",
        "prompt": "Una señal del modelo viaja a 2 unidades de longitud por unidad de tiempo. Cada celda mide 0,4 unidades de longitud. ¿Qué paso temporal mantiene el número de Courant en 0,5?",
        "answer": 0.1,
        "unit": "unidades de tiempo",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 0.2,
            "tol": 1e-05,
            "why": "En 0,2 unidades de tiempo la señal recorrería una celda entera, con número de Courant uno."
          }
        ],
        "explain": "Para C=0,5 la señal debe recorrer media celda, es decir, 0,2 unidades de longitud. Dividir por la rapidez 2 da 0,1 unidades de tiempo."
      }
    ]
  },
  "fenomenos-criticos": {
    "tamano": [
      {
        "type": "numeric",
        "title": "Cuándo alcanza el borde",
        "prompt": "En un modelo, la longitud de correlación vale 2 nm divididos por el valor absoluto de la temperatura reducida t. Una muestra mide 100 nm de lado. ¿A qué valor de la magnitud de t coinciden esas dos longitudes?",
        "answer": 0.02,
        "unit": "",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 50.0,
            "tol": 1e-05,
            "why": "Has obtenido el cociente entre el tamaño de la muestra y la escala de 2 nm. Como la correlación crece al bajar la magnitud de t, el cociente requerido va al revés."
          }
        ],
        "explain": "Iguala 100 nm a 2 nm divididos por la magnitud de t. Al despejar resulta 2/100=0,02. En ese punto el propio tamaño de la muestra importa."
      }
    ]
  },
  "astronomia-observacional": {
    "fotometria": [
      {
        "type": "numeric",
        "title": "Medir una estrella con fondo",
        "prompt": "La apertura de medida de una estrella abarca 12 píxeles y recoge en total 4600 cuentas. En una región vacía cercana el fondo medio es de 50 cuentas por píxel. ¿Cuál es la señal neta de la estrella?",
        "answer": 4000.0,
        "unit": "cuentas",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 4550.0,
            "tol": 1e-05,
            "why": "Has restado el fondo de un píxel. La apertura contiene doce píxeles de fondo."
          }
        ],
        "explain": "El fondo esperado bajo la estrella aporta 12×50=600 cuentas. Resta esa contribución a 4600 para obtener 4000 cuentas."
      }
    ]
  },
  "fotonica-guiada": {
    "perdidas": [
      {
        "type": "numeric",
        "title": "Pérdida repartida en una guía",
        "prompt": "Una guía tiene atenuación de 2 dB/km y mide 5 km. Entran 6 mW. Si solo actúa la atenuación de la guía, ¿qué potencia llega al final?",
        "answer": 0.6,
        "unit": "mW",
        "tol": 1e-05,
        "wrong": [
          {
            "v": 3.0,
            "tol": 1e-05,
            "why": "Dividir la potencia por dos corresponde aproximadamente a perder 3 dB. Aquí la pérdida acumulada es de 10 dB."
          }
        ],
        "explain": "La pérdida total es 2×5=10 dB, que divide la potencia por diez. Llegan 6/10=0,6 mW."
      }
    ]
  }
};
