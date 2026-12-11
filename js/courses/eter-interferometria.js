import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraModelosFisicos} from '../topics/figura-modelos-fisicos.js';

export default cursoRama({
  "id": "eter-interferometria",
  "title": "Éter estacionario e interferometría",
  "subject": "physics",
  "cover": "light",
  "tagline": "Predecir un corrimiento de franjas, buscarlo al girar y poner una cota a un resultado nulo.",
  "description": "Dos caminos ópticos casi iguales convierten una diferencia de tiempo diminuta en un cambio de brillo. Examina la predicción clásica de un éter estacionario y por qué las mediciones restringen ese modelo. Los números de práctica son ejemplos actuales.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "reunir",
      "actividades": actividadesFisicas["eter-interferometria"]["reunir"],
      "title": "Seguir la fase de dos haces",
      "idea": "La fase indica el punto del ciclo de una onda. Si cambia la diferencia de caminos ópticos en Δs, el cambio de fase relativo es 2πΔs/λ. Aquí λ es la longitud de onda en vacío y se cuenta el camino óptico completo. En una imagen con franjas, un ciclo equivale al paso de una franja por una referencia.",
      "pregunta": "En un interferómetro ideal dos haces coherentes parten del mismo divisor, se reflejan y se reúnen. Si una sola trayectoria óptica aumenta una longitud de onda completa, ¿cómo queda la fase relativa final?",
      "opciones": [
        "Vuelve al mismo valor módulo una vuelta.",
        "Queda invertida."
      ],
      "diagnostico": "Una longitud de onda equivale a una oscilación completa; media longitud de onda equivale a media vuelta.",
      "pasos": [
        "Con λ=600 nm, un aumento de la diferencia óptica de 150 nm cambia la fase en un cuarto de ciclo, π/2 radianes. Una diferencia inicial desconocida no impide calcular ese cambio.",
        "Un espejo de retorno que avanza 150 nm alargando un brazo en vacío añade 150 nm a la ida y otros 150 nm a la vuelta. Eso corresponde a medio ciclo con la misma luz."
      ],
      calculo: {"answer": 250, "unit": "nm"},
      "practica": "¿Qué desplazamiento de un solo espejo alarga en una franja el recorrido completo si λ=500 nm?",
      "respuesta": "250 nm.",
      "solucion": "La diferencia ida-vuelta aumenta el doble del desplazamiento mecánico.",
      "reto": "En luz de 640 nm se desplaza un espejo 80 nm en vacío y se afirma que la fase relativa cambia un octavo de ciclo. ¿Es correcta la afirmación para una ida y vuelta?",
      "modelo": "No. El cambio óptico es 160 nm, un cuarto de 640 nm. El octavo se obtiene al contar solo uno de los trayectos.",
      "widget": figuraModelosFisicos("eter-interferometria")
    },
    {
      "id": "paralelo",
      "actividades": actividadesFisicas["eter-interferometria"]["paralelo"],
      "title": "Ida y vuelta con un viento hipotético",
      "idea": "Este cálculo prueba un modelo histórico con espacio y tiempo galileanos y brazos rígidos sin contracción. Esas hipótesis no describen la propagación actual de la luz en el vacío. En el brazo paralelo el tiempo de ida es L/(c−v) y el de vuelta L/(c+v).",
      "pregunta": "En el modelo clásico, un aparato de longitud L se mueve con rapidez v por un éter inmóvil donde la luz viaja a c. ¿Se compensan exactamente un tramo con rapidez de alcance c−v y otro con c+v?",
      "opciones": [
        "No: el tramo lento añade más tiempo del que ahorra el rápido.",
        "Sí: las velocidades promedian c."
      ],
      "diagnostico": "Para distancias iguales se suman los tiempos, que son inversos de las velocidades.",
      "pasos": [
        "Al sumar resulta t∥=(2L/c)/(1−β²), con β=v/c. Para ver el efecto a simple vista en una simulación, elige β=0,6. Entonces el denominador vale 0,64.",
        "El tiempo es 1,5625 veces el del aparato en reposo en el modelo. Invertir el sentido de v intercambia ida y vuelta, así que el total depende de v²."
      ],
      "practica": "¿Cuánto da t∥ dividido por 2L/c si β=0,2?",
      "respuesta": "Aproximadamente 1,0417.",
      "solucion": "El denominador es 0,96. Toma su inverso.",
      "reto": "Un programa basado en éter clásico predice que al invertir el movimiento del aparato cambia el signo de la corrección del tiempo total en el brazo paralelo. ¿Es consistente con la cinemática que declara?",
      "modelo": "No. Los dos tiempos intercambian su lugar al invertir v. La suma permanece igual y su primera corrección para v pequeña es de segundo orden en v/c."
    },
    {
      "id": "transversal",
      "title": "El trayecto oblicuo en el marco hipotético",
      "idea": "En el marco supuesto del éter, para llegar al espejo transversal la componente horizontal de la velocidad de la luz debe ser v. Si su módulo es c, la componente perpendicular es √(c²−v²).",
      "pregunta": "En el dibujo del modelo clásico, durante un trayecto al espejo transversal el aparato avanza lateralmente. ¿La luz recorre una línea vertical en el marco del éter?",
      "opciones": [
        "No: debe alcanzar un espejo que se desplaza.",
        "Sí: el brazo siempre es perpendicular al avance."
      ],
      "diagnostico": "La dirección del brazo y la dirección que une emisión con recepción en otro marco no tienen por qué coincidir.",
      "pasos": [
        "Cada tramo tarda L/√(c²−v²). Para ida y vuelta resulta t⊥=(2L/c)/√(1−β²). Con β=0,6, el factor transversal vale 1/0,8=1,25.",
        "Para brazos iguales, el factor paralelo en ese ejemplo era 1,5625. Su diferencia con 1,25 es 0,3125 en unidades de 2L/c. El cálculo deriva una diferencia comprobable dentro del modelo."
      ],
      "practica": "En el límite v=0, ¿qué diferencia predice el modelo entre los tiempos de dos brazos iguales en vacío?",
      "respuesta": "Ninguna.",
      "solucion": "En ambos casos queda 2L/c.",
      "reto": "Con β tal que 1−β²=0,81, un aparato de brazos iguales en ese modelo tiene dos tiempos normalizados de 1/0,81 y 1/0,9. ¿Cuál corresponde al transversal y cuál es mayor?",
      "modelo": "El transversal es 1/0,9 porque su componente efectiva contiene una raíz. El paralelo, 1/0,81, es mayor. No se necesitan las longitudes para comparar los cocientes."
    },
    {
      "id": "giro",
      "actividades": actividadesFisicas["eter-interferometria"]["giro"],
      "title": "Buscar una señal diferencial",
      "idea": "Para β pequeña y un brazo inicialmente paralelo al viento, t∥−t⊥≈(L/c)β². Al girar 90° se invierte el signo. La magnitud del cambio expresada en franjas es aproximadamente ΔN=2Lβ²/λ para un recorrido de ida de longitud L en cada brazo ideal.",
      "pregunta": "Un aparato de brazos iguales gira 90° en el plano que contiene el supuesto viento de éter, pasando de un brazo alineado a ese mismo brazo transversal. ¿Qué ocurre con la diferencia de tiempos ideal entre brazos identificados?",
      "opciones": [
        "Cambia de signo.",
        "Se conserva con idéntico signo."
      ],
      "diagnostico": "Al intercambiar las orientaciones se intercambian los dos tiempos.",
      "pasos": [
        "Con L=5 m, λ=500 nm y β=10⁻⁴, el cambio previsto es 2×5×10⁻⁸/(5×10⁻⁷)=0,20 franjas. No hay que volver a duplicar el camino: esta fórmula ya incluye ida, vuelta y giro.",
        "Una diferencia de longitud constante entre brazos puede fijar la franja inicial sin imitar por sí sola el cambio periódico con la orientación. Dilataciones o inclinaciones que dependan del giro sí requieren control."
      ],
      "practica": "En el mismo modelo se mantiene v, se duplica L y se reduce λ a la mitad. ¿Por qué factor cambia la señal en franjas?",
      "respuesta": "Cuatro.",
      "solucion": "Cada modificación introduce un factor dos.",
      "reto": "Se calcula una señal de 0,12 franjas para 4 m y una longitud de onda dada. En otro aparato de 6 m la longitud de onda es tres cuartas partes de la anterior, con igual orientación y velocidad. ¿Cuál es la predicción?",
      "modelo": "0,24 franjas. El cambio relativo es (6/4)/(3/4)=2. Es la predicción del modelo ensayado, no una señal cuya existencia esté garantizada."
    },
    {
      "id": "limites",
      "title": "Una cota experimental",
      "idea": "El resultado de Michelson y Morley de 1887 fue mucho menor que el esperado para el modelo estacionario simple. Un resultado nulo restringe la señal buscada con su sensibilidad y sus supuestos. En relatividad especial, para el aparato en reposo con brazos iguales en vacío, los tiempos de ida y vuelta son iguales.",
      "pregunta": "Al girar, el cambio de franjas es menor que el ruido instrumental. ¿Significa esto que el valor físico se midió exactamente igual a cero?",
      "opciones": [
        "No: se establece un límite dependiente de la sensibilidad.",
        "Sí: no ver desplazamiento equivale a demostrar que es exactamente cero."
      ],
      "diagnostico": "Un valor pequeño también podría pasar inadvertido.",
      "pasos": [
        "Supón que el modelo clásico predice 0,20 franjas para una velocidad proyectada de referencia y el experimento limita el cambio a 0,05 en la misma geometría. La señal permitida es como máximo un cuarto de la prevista.",
        "Como la señal en el modelo escala con v², la rapidez proyectada compatible sería como máximo la mitad de la de referencia. Se presupone que los errores sistemáticos y la orientación están controlados."
      ],
      "practica": "Si la cota en franjas mejora por un factor 100 con todo lo demás igual, ¿en qué factor mejora la cota sobre rapidez proyectada bajo ese modelo?",
      "respuesta": "Diez.",
      "solucion": "La rapidez acotada escala como la raíz cuadrada del desplazamiento límite.",
      "reto": "Un equipo reproduce un resultado nulo una sola vez con dos brazos horizontales y anuncia que ha excluido cualquier teoría imaginable de medio luminoso. ¿Qué conclusión sí justifican sus datos?",
      "modelo": "Pueden excluir o acotar los modelos que predigan en esa orientación y precisión un corrimiento mayor que el observado. Una única medición no prueba una afirmación acerca de todos los modelos ni de todas las orientaciones posibles."
    }
  ]
});
