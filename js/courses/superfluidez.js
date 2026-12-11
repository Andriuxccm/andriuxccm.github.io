import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuras} from '../topics/figuras-modelos-fisicos.js';

const course = cursoRama({
  "id": "superfluidez",
  "title": "Superfluidez y circulación cuántica",
  "cover": "fluids",
  "tagline": "De dos corrientes opuestas a las vueltas enteras de la fase.",
  "description": "Sigue el reparto de masa en helio superfluido y aprende qué se puede inferir de un flujo persistente, una onda de temperatura o un vórtice.",
  "lessons": [
    {
      "id": "componentes",
      "actividades": actividadesFisicas["superfluidez"]["componentes"],
      "title": "Masa que se reparte",
      "idea": "Por debajo de su transición, el helio-4 líquido se describe con una densidad superfluida ρs y otra normal ρn. La densidad total ρ es su suma. La fracción superfluida es ρs/ρ.",
      "pregunta": "En el modelo de dos fluidos, ¿hacen falta dos especies químicas distintas?",
      "opciones": [
        "No. Son dos componentes de respuesta del mismo líquido.",
        "Sí, cada componente debe ser otro elemento."
      ],
      "diagnostico": "El modelo describe el mismo helio a una temperatura dada.",
      "pasos": [
        "Si ρ=140 y ρn=35 kg/m³, resta y obtén ρs=105 kg/m³.",
        "Divide por la densidad total: 105/140=0,75. La fracción depende de la temperatura."
      ],
      calculo: {"answer": 60, "unit": "kg/m³"},
      "practica": "Para una fracción superfluida de 0,6 y densidad total 150 kg/m³, ¿cuál es ρn?",
      "respuesta": "60 kg/m³.",
      "solucion": "El 40 % corresponde a la componente normal.",
      "reto": "Se mide densidad total constante mientras cambia la fracción normal. ¿Indica eso que se ha creado o perdido helio en el volumen fijo?",
      "modelo": "No. El reparto entre las componentes puede cambiar sin variación de masa total.",
      "widget": figuras['superfluidez']
    },
    {
      "id": "contraflujo",
      "actividades": actividadesFisicas["superfluidez"]["contraflujo"],
      "title": "Flujo neto, dos velocidades",
      "idea": "En una dimensión j=ρn vn+ρs vs. j es masa por área y tiempo. Las velocidades vn y vs llevan signo. La componente normal puede transportar entropía en el modelo de dos fluidos.",
      "pregunta": "Si la corriente total de masa es cero, ¿deben estar inmóviles ambas componentes?",
      "opciones": [
        "No, sus corrientes pueden compensarse.",
        "Sí, únicamente hay cero con ambas quietas."
      ],
      "diagnostico": "Importa la suma con signos y densidades.",
      "pasos": [
        "Con ρn=30, ρs=90 kg/m³ y vn=0,3 m/s, la corriente normal es 9 kg/(m²·s).",
        "Para j=0, la superfluida debe aportar −9. Por tanto vs=−0,1 m/s."
      ],
      "practica": "Con igual densidad en ambas componentes y j=0, ¿qué relación hay entre sus velocidades?",
      "respuesta": "Son opuestas e iguales en magnitud.",
      "solucion": "La condición se reduce a vn+vs=0.",
      "reto": "Un canal tiene ρn=20 y ρs=80 kg/m³, y ambas componentes avanzan a 0,05 m/s. Se informa corriente total cero por estar en el régimen superfluido. ¿Es correcto?",
      "modelo": "No. Con velocidades del mismo signo las corrientes se suman y j=(20+80)·0,05=5 kg/(m²·s)."
    },
    {
      "id": "ondas",
      "actividades": actividadesFisicas["superfluidez"]["ondas"],
      "title": "Una onda de temperatura",
      "idea": "En la descripción idealizada, el primer sonido es principalmente una onda de presión o densidad con movimiento conjunto. En el segundo sonido predomina la oscilación de temperatura y entropía asociada a movimiento relativo entre componentes.",
      "pregunta": "¿Una perturbación puede viajar aunque una porción concreta de líquido no recorra todo el recipiente?",
      "opciones": [
        "Sí.",
        "No, la perturbación debe ser la misma materia en movimiento."
      ],
      "diagnostico": "Una onda transmite cambios locales coordinados.",
      "pasos": [
        "Imagina una señal térmica entre dos sensores separados 0,20 m. Si los máximos equivalentes llegan con 0,010 s de diferencia, la rapidez inferida es 20 m/s.",
        "Conviene identificar el mismo pulso y descontar retrasos instrumentales. Una propagación de temperatura con rapidez definida se contrasta con un simple ensanchamiento difusivo."
      ],
      calculo: {"answer": 20, "unit": "m/s"},
      "practica": "Dos sensores a 0,30 m registran el mismo pulso con retraso 0,015 s. ¿Qué rapidez indican?",
      "respuesta": "20 m/s.",
      "solucion": "Distancia dividida por retraso.",
      "reto": "Un máximo térmico llega a un sensor tras 4 ms de un disparo eléctrico. No se conoce el retraso del calentador. ¿Basta para medir la rapidez absoluta del pulso?",
      "modelo": "No. Un retraso de emisión desconocido se mezcla con el tiempo de vuelo. Dos sensores sincronizados a distancias conocidas permiten usar diferencias de llegada."
    },
    {
      "id": "fase",
      "title": "Un número entero de vueltas",
      "idea": "La velocidad superfluida local se relaciona con el gradiente de la fase φ por vs=(ℏ/m)∇φ. m es la masa de una partícula condensada para el modelo escalar de helio-4. La circulación es la integral de velocidad tangencial a lo largo de un camino cerrado.",
      "pregunta": "¿Puede un campo de fase continua y de amplitud no nula volver al mismo punto con cambio neto de fase π alrededor de un contorno cerrado en un superfluido escalar simple?",
      "opciones": [
        "No, debe ser un múltiplo de 2π.",
        "Sí, cualquier fase final describe el mismo campo."
      ],
      "diagnostico": "Una fase y su inicial coinciden físicamente módulo vueltas completas.",
      "pasos": [
        "Al recorrer el lazo, el salto neto de fase es 2πn con n entero. La circulación resulta Γ=n h/m. El cuanto se llama κ=h/m.",
        "Para una órbita circular de radio r con velocidad tangencial uniforme, Γ=2πr v. A n fijo, duplicar el radio reduce v a la mitad."
      ],
      "practica": "Si el sentido del recorrido de integración se invierte, ¿qué pasa con Γ?",
      "respuesta": "Cambia de signo.",
      "solucion": "La tangente orientada del camino se invierte.",
      "reto": "Un lazo rodea tres vórtices de circulación +κ y uno de −κ. Otro lazo excluye uno positivo y el negativo. ¿Qué circulaciones netas dan?",
      "modelo": "El primero encierra (3−1)κ=2κ. El segundo encierra dos positivos y ningún negativo, así que también da 2κ. Compartir resultado no implica igual distribución."
    },
    {
      "id": "umbral",
      "title": "Cuándo se pueden crear excitaciones",
      "idea": "El criterio energético de Landau compara ε(p), la energía de una excitación de momento p, con v·p. En un medio ideal el umbral cinemático es vc=min ε(p)/p para p positivo. En un recipiente real pueden intervenir antes otros procesos.",
      "pregunta": "¿El movimiento persistente implica que cualquier rapidez impuesta será estable?",
      "opciones": [
        "No.",
        "Sí, «superfluido» elimina todos los mecanismos de disipación."
      ],
      "diagnostico": "Las excitaciones y los vórtices pueden limitar el flujo.",
      "pasos": [
        "Si dos posibles ramas ofrecen mínimos de 50 y 25 m/s para ese cociente, la primera excitación energéticamente permitida en ese modelo aparece a 25 m/s.",
        "Un flujo que pierde estabilidad antes del valor ideal no refuta por sí solo esa comparación energética. Hay que examinar paredes, nucleación de vórtices y la definición de estabilidad usada."
      ],
      "practica": "¿Qué unidades tiene ε/p?",
      "respuesta": "Metros por segundo.",
      "solucion": "(kg·m²/s²)/(kg·m/s)=m/s.",
      "reto": "Dos recipientes idénticos en temperatura pero de distinta rugosidad muestran velocidades observadas de inicio de disipación diferentes. ¿Puede concluirse que el espectro intrínseco de excitaciones del líquido es distinto?",
      "modelo": "No. Las paredes pueden modificar el inicio de vórtices. Haría falta una medición independiente del espectro para atribuir el cambio al líquido."
    }
  ],
  "subject": "physics"
});

course.examen.push({
  "leccion": "contraflujo",
  "pregunta": "En un canal la masa total por segundo que cruza la sección es cero. La componente normal de densidad 40 kg/m³ se mueve hacia la derecha a 0,6 m/s. La densidad superfluida es 80 kg/m³. Tomando la derecha como positiva, ¿cuál es la velocidad superfluida?",
  "respuesta": -0.3,
  "unidad": "m/s",
  "solucion": "La corriente normal es 40×0,6=24 kg/(m²·s). La superfluida debe valer −24, de modo que su velocidad es −24/80=−0,3 m/s.",
  "variante": "Cálculo",
  "tol": 1e-06
});

export default course;
