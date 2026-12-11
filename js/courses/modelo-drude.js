import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraModelosFisicos} from '../topics/figura-modelos-fisicos.js';

export default cursoRama({
  "id": "modelo-drude",
  "title": "Modelo de Drude del transporte eléctrico",
  "subject": "physics",
  "cover": "semiconductors",
  "tagline": "Cómo un electrón acelera entre colisiones, qué miden una conductividad y un voltaje Hall y cuándo falla el modelo.",
  "description": "Descubre qué hipótesis permiten pasar del movimiento microscópico a una corriente en un metal. Examina medidas continuas, transitorias, magnéticas y alternas para separar parámetros que una sola resistencia deja juntos.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "deriva",
      "actividades": actividadesFisicas["modelo-drude"]["deriva"],
      "title": "Movimiento aleatorio y velocidad media",
      "idea": "El modelo clásico de Drude representa portadores móviles con carga q, masa m y densidad numérica n. Sus velocidades microscópicas pueden apuntar en muchas direcciones. La deriva v es su media orientada. La corriente por área se escribe J=nqv.",
      "pregunta": "En el dibujo los portadores negativos se desplazan, en promedio, hacia la izquierda. ¿En qué dirección apunta su corriente convencional?",
      "opciones": [
        "Hacia la derecha.",
        "Hacia la izquierda."
      ],
      "diagnostico": "La carga transportada tiene signo negativo.",
      "pasos": [
        "Supón n=2×10²⁸ m⁻³, q=−1,6×10⁻¹⁹ C y v=−10⁻⁴ m/s en el eje x. Los dos signos negativos se cancelan. J=3,2×10⁵ A/m².",
        "Por una sección perpendicular de 2 mm² con densidad uniforme pasan I=JA=0,64 A. Una deriva lenta puede producir corriente apreciable porque hay muchos portadores."
      ],
      "practica": "Con n y v fijos, ¿cómo cambia I si la sección se reduce a una cuarta parte?",
      "respuesta": "Se reduce a una cuarta parte.",
      "solucion": "Conservar la deriva conserva J. Aquí no se está imponiendo una corriente externa constante.",
      "reto": "Un cable de 1 mm² y otro de 4 mm² conducen la misma corriente con un único tipo de portador y densidades iguales. ¿Qué razón guardan los módulos de sus velocidades medias?",
      "modelo": "La deriva en el delgado es cuatro veces mayor. En I=n·abs(q)·abs(v)·A, la misma corriente exige que abs(v) compense el cambio de área.",
      "widget": figuraModelosFisicos("modelo-drude")
    },
    {
      "id": "colisiones",
      "actividades": actividadesFisicas["modelo-drude"]["colisiones"],
      "title": "Acelerar y perder momento medio",
      "idea": "La ecuación de Drude es m dv/dt=qE−mv/τ. E es el campo y τ el tiempo de relajación del momento. El término −mv/τ reduce el movimiento medio dirigido. No significa que todos los electrones choquen exactamente cada τ.",
      "pregunta": "Si un campo eléctrico constante acelera electrones, ¿por qué puede estabilizarse la corriente?",
      "opciones": [
        "Las colisiones relajan el momento medio.",
        "Se agota el campo cuando se alcanza una velocidad determinada."
      ],
      "diagnostico": "El modelo permite un campo no nulo en estado estacionario.",
      "pasos": [
        "Una vez estabilizada la deriva, dv/dt=0, por lo que v=qEτ/m. Sustituye en J=nqv para obtener σ=nq²τ/m y J=σE. La conductividad σ es positiva también para q negativo.",
        "Si al calentar una muestra τ pasa de 8 a 4 fs sin otros cambios, σ se reduce a la mitad. La resistividad ρ=1/σ se duplica; la resistencia de una pieza además depende de su geometría."
      ],
      "practica": "Dos muestras tienen iguales n, q y τ. En el modelo una tiene el doble de masa efectiva. ¿Cómo cambia su σ?",
      "respuesta": "Es la mitad.",
      "solucion": "Un portador más inercial adquiere menos deriva en el mismo tiempo de relajación.",
      "reto": "Una conductividad cae por un factor dos. ¿Puedes asegurar que la frecuencia de colisión ha aumentado al doble?",
      "modelo": "Solo si n y m y el modelo de un portador permanecen válidos. Una menor densidad o una mayor masa efectiva también reducirían la conductividad."
    },
    {
      "id": "pulso",
      "actividades": actividadesFisicas["modelo-drude"]["pulso"],
      "title": "Desconectar el campo",
      "idea": "Con E=0, la ecuación se reduce a dv/dt=−v/τ. Su solución es v(t)=v₀exp(−t/τ). La corriente sigue la misma ley si n es constante.",
      "pregunta": "Un electrón medio tenía deriva antes de apagar el campo. En Drude, ¿la deriva cae instantáneamente a cero?",
      "opciones": [
        "No, decae durante un tiempo característico τ.",
        "Sí, porque ya no hay aceleración eléctrica."
      ],
      "diagnostico": "Tras desconectar sigue existiendo movimiento medio y la relajación lo reduce.",
      "pasos": [
        "Al cabo de un τ queda cerca del 37 % de la corriente inicial. Después de dos τ queda aproximadamente el 14 %. La constante τ no es el tiempo hasta que desaparece el último portador en movimiento.",
        "Si la corriente baja de 100 a 25 unidades en 20 fs, dos semividas ocupan esos 20 fs. La semivida es 10 fs y τ=10/ln 2≈14,4 fs."
      ],
      calculo: {"answer": 10, "unit": "unidades"},
      "practica": "Una corriente cae de 80 a 40 unidades en 12 fs. En ese mismo régimen, ¿qué esperas a los 36 fs?",
      "respuesta": "10 unidades.",
      "solucion": "Han transcurrido tres semividas desde las 80 iniciales. La serie de valores es 80, 40, 20 y 10.",
      "reto": "Tras desconectar, una señal baja de 100 a 50 en 5 fs y de 50 a 25 en otros 20 fs, con errores despreciables. ¿Describe todo el registro un solo τ constante sin fondo?",
      "modelo": "No. Una exponencial simple necesita el mismo tiempo para cada reducción a la mitad. Habría que investigar un fondo, varios canales o una relajación dependiente del estado."
    },
    {
      "id": "hall",
      "title": "Qué signo deja una desviación lateral",
      "idea": "En una lámina homogénea con Jₓ longitudinal, campo Bz perpendicular y lados abiertos, el campo transversal compensa la desviación magnética. Con ejes dextrógiros se define Rₕ=Eᵧ/(Jₓ Bz). El modelo de un portador da Rₕ=1/(nq).",
      "pregunta": "Una corriente longitudinal en un campo magnético desarrolla un campo transversal. ¿Podría su signo ayudar a distinguir portadores positivos de negativos?",
      "opciones": [
        "Sí, si se fijan las orientaciones y el modelo es de un solo tipo de portador.",
        "No, porque la conductividad es siempre positiva."
      ],
      "diagnostico": "Aunque σ dependa de q², la respuesta Hall puede depender del signo de q.",
      "pasos": [
        "Con Rₕ=−1,25×10⁻⁹ m³/C y abs(q)=1,6×10⁻¹⁹ C, el signo indica portadores negativos dentro del modelo. La densidad es 1/(abs(Rₕ)abs(q))=5×10²⁷ m⁻³.",
        "Invertir B sin cambiar J invierte el campo Hall. Una tensión par en B podría ser un desplazamiento instrumental; comparar ambos signos ayuda a aislarla."
      ],
      "practica": "Si n se duplica y el portador es el mismo, ¿qué ocurre con Rₕ?",
      "respuesta": "Conserva el signo y su magnitud se divide entre dos.",
      "solucion": "El coeficiente es inversamente proporcional a n.",
      "reto": "Un material con transporte en varias bandas presenta coeficiente Hall positivo. ¿Basta para afirmar que no interviene ningún electrón con contribución negativa?",
      "modelo": "No. La relación 1/(nq) exige un solo tipo de portador. En un material multibanda contribuciones de signos y movilidades diferentes pueden dar un resultado neto positivo."
    },
    {
      "id": "frecuencia",
      "title": "Cuándo deja de seguir el campo",
      "idea": "A frecuencia angular ω, la parte disipativa de la conductividad de Drude vale Re σ(ω)=σ₀/[1+(ωτ)²]. σ₀ es la conductividad continua. La parte disipativa mide lo que absorbe potencia en promedio; no es el módulo total de la conductividad compleja.",
      "pregunta": "Si el campo cambia de sentido mucho más deprisa que la relajación del momento, ¿la corriente permanece en fase con el campo?",
      "opciones": [
        "No, la inercia produce desfase.",
        "Sí, toda respuesta lineal está en fase."
      ],
      "diagnostico": "Linealidad permite una respuesta proporcional en amplitud con un desfase.",
      "pasos": [
        "Para ωτ=1, Re σ cae a σ₀/2. Si el campo eléctrico eficaz mantiene igual amplitud, la potencia disipada media por volumen se reduce a la mitad frente al valor cuasiestático.",
        "Para ωτ=3 queda σ₀/10. Las desviaciones sistemáticas, como picos por transiciones entre bandas, requieren más física que una sola población libre con τ constante."
      ],
      calculo: {"answer": 0.2, "display": "1/5", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "¿Cuánto vale Re σ/σ₀ cuando ωτ=2?",
      "respuesta": "1/5.",
      "solucion": "Primero eleva 2 al cuadrado y luego suma la unidad del denominador.",
      "reto": "Dos muestras tienen la misma σ₀. A la misma frecuencia angular, la parte disipativa es σ₀/2 en A y σ₀/5 en B. Con un τ de Drude por muestra, ¿qué razón τB/τA resulta?",
      "modelo": "En A, ωτA=1, y en B, ωτB=2. Al estar fijada ω resulta τB/τA=2. El dato continuo por sí solo no habría permitido esa distinción."
    }
  ]
});
