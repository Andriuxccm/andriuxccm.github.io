import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "instrumentacion-metrologia",
  "title": "Instrumentación y metrología",
  "cover": "units",
  "subject": "physics",
  "tagline": "De traducir un voltaje a distinguir una señal de una deriva.",
  "description": "Calibra una sonda con patrones, combina incertidumbres y averigua qué puede ocultar un instrumento que responde despacio.",
  "lessons": [
    {
      "id": "calibracion",
      widget: {kind:'graph',xmin:-1,xmax:22,ymin:0,ymax:4,grid:5,gridY:1,axes:{xlabel:'T (°C)',ylabel:'U (V)'},points:[{x:()=>0,y:()=>1,color:'coral'},{x:()=>20,y:()=>3,color:'coral'}],label:'Dos patrones de calibración situados en (0 °C, 1 V) y (20 °C, 3 V).'},
      "title": "Construir la escala de una sonda",
      "idea": "La sensibilidad S es el cambio de indicación por unidad de la magnitud medida. El desplazamiento b es la indicación cuando esa magnitud vale cero. En el modelo lineal U=b+ST, U es voltaje y T temperatura.",
      "pregunta": "Una sonda lineal da 1 V a 0 °C y 3 V a 20 °C. Al marcar 2 V, ¿qué temperatura inferirías?",
      "opciones": [
        "10 °C.",
        "20 °C."
      ],
      "diagnostico": "La lectura de cero grados ya aporta 1 V. Solo la diferencia de voltaje mide el aumento de temperatura.",
      "pasos": [
        "Resta las dos indicaciones de los patrones: 3−1=2 V. Divide entre el intervalo térmico de 20 °C: S=0,1 V/°C.",
        "Para una lectura de 2,4 V, quita primero b=1 V y divide el resto por S. Obtienes 14 °C."
      ],
      calculo: {"answer": 1.7, "unit": "V"},
      "practica": "Con la misma sonda, ¿qué indicación corresponde a 7 °C?",
      "respuesta": "1,7 V.",
      "solucion": "Ahora conviertes en sentido directo: 1+0,1 × 7=1,7.",
      "reto": "Una sonda de presión lineal marca 0,7 V a 10 kPa y 2,3 V a 50 kPa. ¿Qué presión representa 1,5 V y qué te faltaría para defender una lectura a 200 kPa?",
      "modelo": "La pendiente vale 1,6/40=0,04 V/kPa. Los 0,8 V por encima del primer patrón añaden 20 kPa: son 30 kPa. Fuera del intervalo calibrado habría que comprobar linealidad y ausencia de saturación."
    },
    {
      "id": "repeticion",
      "title": "Separar dispersión y desviación",
      "idea": "La repetibilidad describe la dispersión en condiciones iguales. Un sesgo desplaza la media respecto de una referencia. La incertidumbre del patrón también cuenta al interpretar la diferencia.",
      "pregunta": "Una balanza da siempre 51,0 g para un patrón de 50,0 g. ¿Muchas repeticiones eliminan ese gramo de diferencia?",
      "opciones": [
        "No, persiste en la media.",
        "Sí, la media de muchas lecturas siempre es exacta."
      ],
      "diagnostico": "El promedio solo reduce la variación aleatoria bajo hipótesis como independencia. Un desplazamiento común sigue ahí.",
      "pasos": [
        "Para 50,8, 51,0 y 51,2 g la media es 51,0 g. La dispersión es visible aunque la diferencia media con 50,0 g sea mayor.",
        "Si el sesgo aditivo de +1,0 g se ha confirmado en el rango, una lectura de 62,3 g se corrige a 61,3 g. Comprobar un segundo patrón distingue un desplazamiento de un cambio de sensibilidad."
      ],
      "practica": "La balanza coincide con un patrón de 10 g y marca 102 g con uno de 100 g. ¿Explica ambos datos un desplazamiento constante?",
      "respuesta": "No.",
      "solucion": "Las diferencias son 0 y +2 g. Un único valor aditivo no las reconcilia.",
      "reto": "Dos laboratorios miden cien veces la longitud de la misma pieza con una regla mal graduada que comparten. Las medias de ambos coinciden. ¿Qué han demostrado y qué prueba falta?",
      "modelo": "Han mostrado concordancia en esas condiciones. Comparten la misma posible desviación y necesitan comparar con una referencia independiente de incertidumbre conocida."
    },
    {
      "id": "incertidumbre",
      "actividades": actividadesPrevias["instrumentacion-metrologia"]["incertidumbre"],
      "title": "Qué incertidumbres se suman",
      "idea": "La incertidumbre estándar u expresa dispersión en las unidades de la magnitud. Para una diferencia de dos errores independientes, u²=u₁²+u₂². Una correlación cambia esa cuenta.",
      "pregunta": "Restas dos posiciones medidas con la misma regla. Si el cero tiene exactamente el mismo desplazamiento en ambas medidas, ¿sobrevive ese desplazamiento en la diferencia?",
      "opciones": [
        "No, se cancela.",
        "Sí, hay que contarlo dos veces."
      ],
      "diagnostico": "Al restar (b+x₂)−(b+x₁), el término común b desaparece.",
      "pasos": [
        "Mides dos posiciones con incertidumbres aleatorias independientes de 3 y 4 mm. Las varianzas aportan 9 y 16 mm².",
        "Suma y toma la raíz: u=5 mm. La incertidumbre estándar no equivale por sí sola a una cota garantizada."
      ],
      "practica": "Dos distancias independientes de incertidumbre estándar 2 mm se suman. ¿Cuánto vale la incertidumbre estándar de la suma?",
      "respuesta": "Aproximadamente 2,83 mm.",
      "solucion": "La raíz de 4+4 es √8 mm.",
      "reto": "Una cinta indica longitudes un 1 % mayores que las verdaderas. Lees con ella dos posiciones cuyas distancias verdaderas al origen son 1 m y 4 m y restas las lecturas. ¿Desaparece aquí el error igual que una desviación del cero?",
      "modelo": "No. Una escala multiplica ambas longitudes por 1,01 y multiplica también la diferencia. En una diferencia verdadera de 3 m queda un error de 0,03 m."
    },
    {
      "id": "respuesta",
      "title": "Una sonda con memoria",
      "idea": "Un sensor de primer orden llega gradualmente al nuevo valor. En un salto de entrada, su error respecto al valor final disminuye como exp(−t/τ), donde τ es la constante de tiempo.",
      "pregunta": "Al pasar una sonda lenta de agua fría a caliente, ¿su primera lectura representa ya el baño caliente?",
      "opciones": [
        "No, conserva parte de la indicación anterior.",
        "Sí, porque ya está sumergida."
      ],
      "diagnostico": "El equilibrio de la sonda requiere intercambio de energía durante un intervalo.",
      "pasos": [
        "En un salto de 10 a 30 °C, la diferencia inicial es 20 °C. Tras un tiempo τ quedan unos 7,36 °C de diferencia.",
        "El sensor marca 30−7,36≈22,64 °C. Después de 3τ queda alrededor del 5 % de la diferencia inicial."
      ],
      calculo: {"answer": 5, "unit": "unidades", "tol": 0.2},
      "practica": "Una sonda con τ=4 s observa un salto de 100 unidades. ¿Qué error queda tras 12 s aproximadamente?",
      "respuesta": "5 unidades.",
      "solucion": "Han transcurrido tres constantes de tiempo: 100 exp(−3)≈4,98.",
      "reto": "Un pulso térmico dura 0,1 s y se registra con una sonda de τ=2 s. La subida observada parece diminuta. ¿Demuestra eso que la temperatura real apenas cambió?",
      "modelo": "No. En 0,1 s el sensor llega solo a 1−exp(−0,05)≈4,88 % de un salto constante. Se necesita caracterizar la respuesta temporal o medir con un sensor más rápido."
    },
    {
      "id": "diseno",
      "title": "Diseñar una comprobación independiente",
      "idea": "Un residuo es la indicación observada menos la que predice el modelo. Un patrón independiente comprueba la calibración en un punto que no se utilizó para ajustarla. Las incertidumbres determinan cuánto importa la discrepancia.",
      "pregunta": "Dos patrones bastan para ajustar exactamente una recta. ¿Qué aporta un tercer patrón intermedio?",
      "opciones": [
        "Permite detectar una desviación de la linealidad entre los extremos.",
        "Nada, porque toda calibración con dos puntos es exacta."
      ],
      "diagnostico": "Una recta pasa por dos puntos incluso si la respuesta real es curva entre ellos.",
      "pasos": [
        "Una sonda da 0 V a 0 °C y 4 V a 40 °C. La recta predice 2 V a 20 °C. Si allí mides 2,12 V, el residuo es +0,12 V.",
        "En esta escala de 0,10 V/°C, el residuo equivale a +1,2 °C. Antes de hablar de curvatura, repite el ensayo, controla las temperaturas y estima la incertidumbre del residuo."
      ],
      "practica": "¿Cómo comprobarías si ese residuo depende de que la sonda se esté calentando o enfriando?",
      "respuesta": "Mide a la misma temperatura durante recorridos ascendentes y descendentes.",
      "solucion": "Espera el equilibrio y repite en ambos sentidos. Una diferencia reproducible sugiere histéresis; sin espera, un retraso temporal puede imitarla.",
      "reto": "Un sensor pasa un ensayo a 0 y 100 unidades, pero en uso da errores cerca de 50. Diseña una prueba que permita distinguir una curvatura estable de una deriva durante el día.",
      "modelo": "Mide varios patrones intermedios y repite un mismo patrón de referencia a intervalos. Alterna o aleatoriza el orden y mantén condiciones comparables. Los residuos ligados al valor indican curvatura; una variación del mismo patrón con la hora apunta a deriva. Compara los efectos con la incertidumbre."
    }
  ]
});
