import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';
import {fotonica_guiada as grafica} from '../topics/figuras-especialidades.js';

export default cursoRama({
  "id": "fotonica-guiada",
  "title": "Fotónica guiada y fibras ópticas",
  "subject": "physics",
  "cover": "waveoptics",
  "tagline": "Cómo una guía confina la luz y por qué un pulso llega más débil o más ancho.",
  "description": "Sigue un rayo en el núcleo de una fibra y llega a interpretar modos, potencia recibida y dispersión de pulsos.",
  "lessons": [
    {
      "id": "confinamiento",
      "title": "Cuándo vuelve la luz al núcleo",
      "idea": "El índice n refleja la rapidez de fase de la luz en un medio. En una frontera plana, n₁ sen θ₁=n₂ sen θ₂. Los ángulos se miden respecto de la perpendicular. Para n₁>n₂, el ángulo crítico satisface sen θc=n₂/n₁.",
      "pregunta": "La luz va de un material de índice 1,50 a otro de índice 1,40. Por encima del ángulo crítico respecto de la normal, ¿sale un rayo propagante al segundo medio?",
      "opciones": [
        "No, en la interfaz ideal hay reflexión interna total.",
        "Sí, cualquier ángulo transmite un rayo propagante."
      ],
      "diagnostico": "La ley de Snell exigiría un seno mayor que uno para ese rayo transmitido.",
      "pasos": [
        "Con n₁=1,50 y n₂=1,40 resulta θc≈69°. Un rayo interno a 75° con la normal está por encima del umbral.",
        "A 60° no alcanza el umbral. Hay transmisión parcial en el modelo de frontera ideal.",
        "El campo penetra una corta distancia en el segundo medio incluso en reflexión interna total. Ese campo evanescente decrece al alejarse de la frontera."
      ],
      "practica": "¿Existe el mismo ángulo crítico si los rayos inciden desde n=1,40 hacia n=1,50?",
      "respuesta": "No.",
      "solucion": "El cociente requerido sería 1,50/1,40>1, imposible para un seno.",
      "reto": "Un informe describe un rayo a 20° con la superficie núcleo-revestimiento, desde n=1,50 hacia 1,40. ¿Queda por encima del umbral crítico?",
      "modelo": "Forma 70° con la normal. El umbral es aproximadamente 69°, así que queda ligeramente por encima. Confundir superficie y normal invertiría la conclusión.",
      widget: grafica
    },
    {
      "id": "modos",
      "title": "Qué perfiles de luz caben",
      "idea": "Un modo es un patrón transversal que se propaga con una constante de fase definida. En una fibra circular ideal de salto de índice y guiado débil se emplea V=(2πa/λ)NA, con radio a, longitud de onda en vacío λ y apertura numérica NA=√(n₁²−n₂²).",
      "pregunta": "Una guía más ancha con los mismos materiales y longitud de onda, ¿suele poder sostener más perfiles transversales de propagación?",
      "opciones": [
        "Sí.",
        "No, el número lo fija únicamente el índice del núcleo."
      ],
      "diagnostico": "El confinamiento depende también del tamaño comparado con la longitud de onda.",
      "pasos": [
        "Con a=4 µm, λ=1,5 µm y NA=0,12, V≈2,01. El primer modo transversal superior aparece hacia V=2,405 en este modelo.",
        "Al duplicar a y mantener lo demás fijo, V≈4,02. Ya puede propagarse más de un modo espacial.",
        "Poder propagarse no significa estar excitado: también importa cómo entra la luz. El criterio se refiere a modos espaciales y no separa las polarizaciones fundamentales."
      ],
      calculo: {"answer": 1.5},
      "practica": "Con V=3 a una determinada λ, ¿a qué valor pasa V al duplicar λ si los índices se mantienen?",
      "respuesta": "1,5.",
      "solucion": "La longitud de onda está en el denominador.",
      "reto": "Una fibra circular ideal de índice escalonado y guiado débil tiene frecuencia normalizada V=2 a λ=1,55 µm. A λ=1,00 µm se mantiene aproximadamente la misma apertura numérica. ¿Conserva el régimen de un solo modo espacial?",
      "modelo": "V≈2 × 1,55=3,10, por encima de 2,405. Puede guiar modos superiores a esa longitud de onda."
    },
    {
      "id": "perdidas",
      "actividades": actividadesPrevias["fotonica-guiada"]["perdidas"],
      "title": "Cuánta potencia llega",
      "idea": "La atenuación α en dB por kilómetro permite sumar pérdidas en un enlace. Para pérdida total A en dB, P_salida=P_entrada × 10^(−A/10). La potencia es energía transmitida por unidad de tiempo.",
      "pregunta": "Se concatenan dos tramos que dejan pasar cada uno la mitad de la potencia. ¿Qué fracción llega al final?",
      "opciones": [
        "Una cuarta parte.",
        "Cero."
      ],
      "diagnostico": "El segundo tramo recibe solo la mitad de la potencia inicial.",
      "pasos": [
        "En 20 km con α=0,2 dB/km hay 4 dB de pérdida de fibra. Añade 1 dB por conexiones: A=5 dB.",
        "Para 2 mW de entrada salen 2 × 10^(−0,5)≈0,63 mW. Convertir dB a un factor lineal evita restar directamente decibelios a milivatios.",
        "Conectar más tramos ideales suma sus dB, siempre que se contabilicen también conectores y empalmes reales."
      ],
      calculo: {"answer": 0.8, "unit": "mW"},
      "practica": "Un enlace recibe 8 mW y pierde 10 dB. ¿Cuánto entrega?",
      "respuesta": "0,8 mW.",
      "solucion": "Una pérdida de 10 dB divide la potencia entre diez.",
      "reto": "Un transmisor entrega 10 mW y el receptor necesita al menos 1 mW. Se reservan 2 dB para conexiones y la fibra pierde 0,4 dB/km. ¿Qué longitud máxima permite este balance ideal?",
      "modelo": "La pérdida admisible es 10 dB. Restan 8 dB de fibra. A 0,4 dB/km corresponden 20 km, justo en el límite y sin margen adicional."
    },
    {
      "id": "dispersion",
      "title": "Llegar más ancho aunque llegue suficiente luz",
      "idea": "La velocidad de grupo describe el desplazamiento de la envolvente del pulso. Si el parámetro D expresa el cambio del retardo de grupo por kilómetro y por nm, la extensión de retardos entre dos longitudes separadas por Δλ es aproximadamente abs(D)LΔλ.",
      "pregunta": "Si los colores de un pulso viajan a distintas velocidades de grupo, ¿basta con amplificarlo para recuperar su anchura temporal inicial?",
      "opciones": [
        "No.",
        "Sí, cualquier ensanchamiento se debe a que se pierde potencia."
      ],
      "diagnostico": "Un amplificador ideal de ganancia uniforme escala amplitudes y no iguala tiempos de llegada.",
      "pasos": [
        "Con D=17 ps/(nm·km), L=20 km y extremos separados 0,5 nm, la diferencia de llegadas vale 170 ps.",
        "Es una estimación lineal de la diferencia entre esos extremos. La anchura final del pulso completo también depende de su forma, su anchura inicial y su fase espectral.",
        "Si varios modos espaciales viajan a distinto ritmo, aparece además dispersión modal. Reducir el ancho espectral y eliminar modos superiores actúan sobre causas distintas."
      ],
      "practica": "Con D constante, ¿puedes duplicar L y mantener la misma diferencia de retardos entre los extremos espectrales?",
      "respuesta": "Sí, reduciendo Δλ a la mitad.",
      "solucion": "El producto LΔλ se conserva.",
      "reto": "Los extremos espectrales de un pulso se separan 240 ps tras 30 km. Si el coeficiente de dispersión cromática D=16 ps/(nm·km) es uniforme y el retardo inicial entre los extremos era cero, ¿qué separación en longitud de onda encaja y qué dato faltaría para conocer la potencia final?",
      "modelo": "Δλ≈240/(16 × 30)=0,5 nm. La dispersión no fija la potencia; se necesitan la potencia de entrada y las pérdidas del enlace."
    },
    {
      "id": "anillo",
      "title": "Proyecto: medir la vuelta de la luz en un anillo",
      "idea": "Un resonador en anillo refuerza las frecuencias cuya fase se reproduce tras una vuelta. La separación local entre resonancias en frecuencia se llama intervalo espectral libre. Si el índice de grupo n_g cambia poco entre dos resonancias, Δf≈c/(n_g L), con c rapidez de la luz y L longitud de una vuelta.",
      "pregunta": "En un anillo óptico ideal duplicas la longitud del recorrido sin cambiar su índice de grupo. ¿Las resonancias consecutivas quedan más juntas o más separadas en frecuencia?",
      "opciones": [
        "Más juntas.",
        "Más separadas."
      ],
      "diagnostico": "La luz tarda más en dar la vuelta y las frecuencias compatibles quedan más próximas.",
      "pasos": [
        "Para L=1 mm, n_g=1,5 y c≈3 × 10⁸ m/s, el tiempo de vuelta es n_gL/c≈5 ps.",
        "El inverso de 5 ps da 200 GHz. Es la distancia en frecuencia entre picos, que no debe confundirse con el ancho de cada pico.",
        "La calidad espectral se expresa mediante Q=f₀/δf, con f₀ frecuencia central y δf ancho de un pico a media altura. Picos separados por 200 GHz pueden tener un ancho muchísimo menor."
      ],
      calculo: {"answer": 100, "unit": "000"},
      "practica": "Un pico de frecuencia central 200 THz tiene ancho de 2 GHz. ¿Cuál es su Q?",
      "respuesta": "100 000.",
      "solucion": "200 THz son 200 000 GHz. Al dividir entre 2 GHz queda 100 000, sin unidades.",
      "reto": "Un anillo presenta picos separados 100 GHz cerca de 200 THz. Cada pico mide 5 GHz a media altura. ¿Qué tiempo de vuelta y qué factor de calidad son compatibles con la medida?",
      "modelo": "El tiempo de vuelta es 1/(100 GHz)=10 ps. El factor Q de cada pico es 200 000 GHz/5 GHz=40 000. Separación entre picos y anchura de un pico miden propiedades diferentes."
    }
  ]
});
