import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraFisicaEspecializada} from '../topics/figura-fisica-especializada.js';

export default cursoRama({
  "id": "acustica-arquitectonica",
  "title": "Acústica arquitectónica",
  "subject": "physics",
  "cover": "waves",
  "tagline": "Cómo se distinguen un eco, una cola reverberante y un modo propio de la sala.",
  "description": "Reconstruye la respuesta de una sala a una palmada, compara superficies absorbentes y detecta cuándo los promedios ocultan diferencias de asiento o de frecuencia.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "llegadas",
      "actividades": actividadesFisicas["acustica-arquitectonica"]["llegadas"],
      "title": "Un sonido llega varias veces",
      "idea": "El sonido se propaga a unos 340 m/s en aire en este ejemplo. La llegada directa recorre la distancia fuente-oyente. Una reflexión especular cumple igual ángulo respecto a la normal al incidir y salir; reflejar la fuente al otro lado de la pared ayuda a medir la trayectoria.",
      "pregunta": "En la figura, fuente y oyente están a tres metros de una pared plana. ¿Llega antes el sonido directo o el reflejado?",
      "opciones": [
        "El directo.",
        "El reflejado."
      ],
      "diagnostico": "La trayectoria directa tiene menor longitud en este medio uniforme.",
      "pasos": [
        "Con fuente y oyente a igual distancia de la pared y separados 8 m entre sí, el trayecto directo mide 8 m. La fuente imagen y el oyente se separan 8 m en paralelo a la pared y 6 m en perpendicular. La diagonal mide 10 m.",
        "La diferencia es 2 m. El retardo respecto a la llegada directa es 2/340 s≈5,9 ms. Un retardo medible no garantiza que el oyente perciba un eco separado: influyen el nivel, el contenido y la duración del sonido."
      ],
      calculo: {"answer": 50, "unit": "ms"},
      "practica": "Si el camino reflejado supera al directo en 17 m, ¿qué diferencia temporal habrá?",
      "respuesta": "50 ms.",
      "solucion": "17/340=0,05 s.",
      "reto": "Una grabación muestra dos pulsos separados 20 ms en una sala. ¿Determina eso que la pared está a 3,4 m del micrófono?",
      "modelo": "Determina una diferencia de caminos de unos 6,8 m a 340 m/s si se trata de la misma emisión. La mitad solo da distancia a una pared para determinadas geometrías, como fuente y receptor coincidentes frente a una sola superficie plana.",
      "widget": figuraFisicaEspecializada("acustica-arquitectonica")
    },
    {
      "id": "absorcion",
      "actividades": actividadesFisicas["acustica-arquitectonica"]["absorcion"],
      "title": "Contar metros cuadrados absorbentes",
      "idea": "Para una superficie de área S y coeficiente α, el área equivalente es αS. En un balance difuso se suman los productos de todas las superficies en la banda estudiada. Las ocupaciones y el mobiliario también pueden aportar absorción.",
      "pregunta": "Diez metros cuadrados de panel con coeficiente de absorción 0,7 reciben sonido en una banda. ¿Qué área equivalente de absorción aportan?",
      "opciones": [
        "7 m².",
        "10,7 m²."
      ],
      "diagnostico": "El coeficiente es la fracción de energía incidente absorbida en las condiciones de la medida.",
      "pasos": [
        "Una pared de 40 m² con α=0,10 aporta 4 m². Sustituye 10 m² de esa pared por un material con α=0,60. Quedan 30×0,10+10×0,60=9 m².",
        "El aumento es 5 m². Se resta la contribución que ya tenía el área sustituida. Los coeficientes pueden cambiar mucho entre graves y agudos."
      ],
      calculo: {"answer": 6, "unit": "m²"},
      "practica": "Cubres 20 m² de material con α=0,2 mediante un revestimiento cuyo coeficiente efectivo final es 0,5. ¿Cuánto aumenta la absorción equivalente?",
      "respuesta": "6 m².",
      "solucion": "La diferencia de coeficientes 0,3 multiplica 20 m².",
      "reto": "Una sala añade paneles que dispersan las reflexiones en muchas direcciones con absorción casi nula. ¿Equivale a haber añadido ese mismo número de metros cuadrados de absorción?",
      "modelo": "No. La dispersión redistribuye la energía reflejada. El área absorbente adicional depende de cuánta energía se pierde en cada superficie."
    },
    {
      "id": "reverberacion",
      "title": "Cuánto tarda en apagarse una sala",
      "idea": "RT60 es el tiempo para una caída de 60 dB. En el modelo de Sabine, T≈0,161V/A en segundos cuando V es el volumen en m³ y A el área absorbente equivalente en m². Se supone campo aproximadamente difuso y absorción media moderada.",
      "pregunta": "Se interrumpe una fuente y la energía sonora media va cayendo. ¿Es el tiempo de reverberación el instante en que desaparece el último sonido?",
      "opciones": [
        "No; se define mediante una caída convencional de nivel.",
        "Sí, es el tiempo hasta energía exactamente cero."
      ],
      "diagnostico": "Una cola exponencial ideal se aproxima a cero sin alcanzarlo en un tiempo finito.",
      "pasos": [
        "Para V=300 m³ y A=60 m², T≈0,805 s. Duplicar el área absorbente en la misma banda llevaría el cálculo a unos 0,403 s.",
        "En una medida con decaimiento recto en decibelios, una caída de 30 dB en 0,4 s extrapola a 60 dB en 0,8 s. Si el tramo llega al ruido de fondo, ese final no representa bien la pendiente."
      ],
      "practica": "Una sala difusa de 500 m³ necesita un tiempo próximo a 1 s. ¿Qué área equivalente exige el modelo?",
      "respuesta": "Unos 80,5 m².",
      "solucion": "Despeja A=0,161V/T y comprueba la banda de frecuencia objetivo.",
      "reto": "Dos técnicos registran caídas de 20 dB en 0,30 s y luego de otros 20 dB en 0,60 s en el mismo asiento. ¿Está justificado describir toda la cola con una única pendiente exacta?",
      "modelo": "No. Las dos pendientes difieren por un factor dos. Conviene revisar la curva, el ruido y posibles espacios acoplados antes de extrapolar un único tiempo."
    },
    {
      "id": "modos",
      "actividades": actividadesFisicas["acustica-arquitectonica"]["modos"],
      "title": "Un grave que cambia al mover la cabeza",
      "idea": "Una onda estacionaria resulta de la superposición de ondas que avanzan en sentidos opuestos. En una dimensión con paredes rígidas separadas L, los modos axiales tienen frecuencias fₙ=nc/(2L), con n entero positivo y c rapidez del sonido.",
      "pregunta": "Entre dos paredes rígidas paralelas, una onda puede formar un patrón estacionario. ¿Tendrá siempre igual presión acústica en todos los puntos?",
      "opciones": [
        "No; hay zonas de presión alta y baja.",
        "Sí; la frecuencia es la misma en toda la sala."
      ],
      "diagnostico": "Una frecuencia común no impone amplitud uniforme.",
      "pasos": [
        "Con L=5 m y c=340 m/s, el modo más bajo tiene f₁=34 Hz y el segundo 68 Hz. Las paredes rígidas son antinodos de presión en este modelo.",
        "Al mover la fuente o el micrófono cambian la excitación o la lectura de un modo. Un pico débil en un asiento puede ser intenso en otro, incluso sin cambiar la sala."
      ],
      calculo: {"answer": 42.5, "unit": "Hz"},
      "practica": "Para otra pareja de paredes separadas 4 m, ¿cuál es la primera frecuencia axial si c=340 m/s?",
      "respuesta": "42,5 Hz.",
      "solucion": "Cabe media longitud de onda entre las paredes, así que λ=8 m.",
      "reto": "Una sala de dimensiones 5 × 2,5 m en planta presenta un pico en 68 Hz. ¿Identifica esa frecuencia por sí sola una única dirección modal?",
      "modelo": "No. Con c=340 m/s encaja con el segundo modo axial de los 5 m y con el primero de los 2,5 m. Harían falta medidas espaciales u otra evidencia."
    },
    {
      "id": "claridad",
      "title": "Comparar dos asientos",
      "idea": "En el índice C₅₀ se compara energía temprana Eₜ durante los primeros 50 ms desde la llegada directa con energía posterior Eₚ. C₅₀=10 log₁₀(Eₜ/Eₚ), en dB. Un valor mayor indica mayor proporción temprana y puede favorecer la claridad del habla.",
      "pregunta": "Dos asientos tienen igual energía sonora total tras una palmada. ¿Escucharán la misma proporción de sonido temprano?",
      "opciones": [
        "No necesariamente.",
        "Sí, la energía total la determina."
      ],
      "diagnostico": "La energía total no conserva cuándo llegó cada contribución.",
      "pasos": [
        "En un asiento, Eₜ=8 y Eₚ=2 en iguales unidades. La razón es 4 y C₅₀≈6 dB. Otro asiento con 5 y 5 tiene 0 dB pese a la misma energía total.",
        "Aumentar la ganancia de toda la grabación por igual no cambia el cociente, si el ruido de fondo es despreciable y se evita saturar el detector."
      ],
      "practica": "Con Eₜ=2 y Eₚ=4, ¿es C₅₀ positivo o negativo?",
      "respuesta": "Negativo, aproximadamente −3 dB.",
      "solucion": "La razón es 0,5 y su logaritmo es negativo.",
      "reto": "Una sala presenta igual RT60 antes y después de mover un reflector. Aun así mejora la inteligibilidad en la última fila. ¿Es físicamente posible?",
      "modelo": "Sí. El reflector puede aumentar la energía temprana útil en esa fila sin alterar de forma apreciable la pendiente de decaimiento tardío. También se deben controlar el ruido y el nivel directo al comparar."
    },
    {
      "id": "contrastar-mediciones",
      "title": "Tiempo de reverberación a partir de una grabación",
      "idea": "Una grabación muestra el nivel de sonido en decibelios. Si la energía sonora decae exponencialmente, el nivel cae en línea recta al representarlo frente al tiempo. El tiempo de reverberación T₆₀ es el tiempo que tardaría en caer 60 dB a ese ritmo.",
      "pregunta": "En una sala vacía el nivel baja regularmente de 65 dB a 45 dB en 0,40 s. Luego la curva se aplana en 40 dB, el nivel del ruido exterior. ¿Qué tramo usarías para estimar la caída del sonido de la sala?",
      "opciones": [
        "El tramo recto entre 65 y 45 dB, comprobando que el ruido apenas influye.",
        "El tramo plano de 40 dB, porque dura más."
      ],
      "diagnostico": "En el tramo plano domina el ruido de fondo. Cuanto más se alarga, menos representa al sonido inicial.",
      "pasos": [
        "Marca dos niveles del tramo recto. Para apreciar el efecto de la lectura del reloj, supón que el intervalo de caída de 20 dB está entre 0,38 s y 0,42 s.",
        "Sesenta decibelios equivalen a tres de esas caídas. Multiplica los dos extremos por tres. Obtienes un intervalo estimado de 1,14 s a 1,26 s.",
        "Ese intervalo solo refleja el error temporal considerado. Si cambia la pendiente entre tramos o entre bandas de frecuencia, extrapolar puede dar otro resultado aunque el reloj sea exacto."
      ],
      "actividades": [
        {
          "type": "numeric",
          "title": "Contrasta el cálculo",
          "prompt": "En otra banda, una caída de 30 dB ocupa 0,45 s. Si continúa con igual pendiente, ¿cuántos segundos corresponden a 60 dB?",
          "answer": 0.9,
          "wrong": [
            {
              "v": 0.45,
              "why": "Ese valor cubre solo la mitad de la caída pedida."
            }
          ],
          "explain": "60/30=2. Duplica 0,45 s para obtener 0,90 s."
        }
      ],
      "practica": "Dos medidas en el mismo asiento dan tiempos de caída de 20 dB de 0,39 y 0,41 s. ¿Bastan para afirmar que todas las frecuencias y todos los asientos tienen el mismo T₆₀?",
      "respuesta": "No. Se ha repetido un único punto de medida.",
      "solucion": "Repetir allí ayuda a estimar la variación local. Para comparar la sala hay que repetir en varias bandas y posiciones con el mismo procedimiento.",
      "reto": "En una grabación el nivel cae de 70 a 50 dB en 0,30 s y de 50 a 40 dB en 0,30 s más. A partir de ahí el ruido impide leerlo. ¿Qué tiempos de caída de 60 dB sugiere cada tramo? ¿Puedes defender un único valor?",
      "modelo": "El primer tramo sugiere 0,90 s y el segundo 1,80 s. Las pendientes difieren. Faltan pruebas para extender cualquiera de ellas a toda la caída. Conviene describir los dos tramos y comprobar cuánto afecta el ruido al segundo."
    }
  ]
});
