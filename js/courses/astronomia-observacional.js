import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';
import {astronomia_observacional as grafica} from '../topics/figuras-especialidades.js';

export default cursoRama({
  "id": "astronomia-observacional",
  "title": "Astronomía observacional",
  "subject": "physics",
  "cover": "telescopes",
  "tagline": "Del desplazamiento aparente de una estrella a medir brillo y tamaño en una imagen.",
  "description": "Compara dos posiciones, calibra el brillo contra una estrella conocida y decide si tus datos bastan para resolver una fuente.",
  "lessons": [
    {
      "id": "paralaje",
      "title": "Una estrella contra el fondo",
      "idea": "El paralaje p es el ángulo asociado a la distancia media Tierra–Sol vista desde la estrella. Un segundo de arco es 1/3600 de grado. La distancia en pársecs satisface d=1/p cuando p está en segundos de arco y es medible con precisión.",
      "pregunta": "Una estrella cercana parece oscilar al observarla desde dos posiciones opuestas de la órbita terrestre. Si la oscilación completa sobre el eje de máxima amplitud mide 0,4 segundos de arco, ¿cuál es su paralaje anual?",
      "opciones": [
        "0,2 segundos de arco.",
        "0,4 segundos de arco."
      ],
      "diagnostico": "La separación de los extremos es el doble del semieje que se llama paralaje.",
      "pasos": [
        "Marca ambas posiciones respecto de las estrellas lejanas. Si se observa a lo largo del eje mayor y en extremos opuestos, toma la mitad de la separación.",
        "Con p=0,2″, la distancia es 5 pc. Para milisegundos de arco (mas), primero divide por 1000 para obtener segundos de arco.",
        "El movimiento propio desplaza también la posición con el tiempo. Varias épocas permiten separar la señal anual del desplazamiento sostenido."
      ],
      calculo: {"answer": 40, "unit": "pc"},
      "practica": "Una estrella tiene p=25 mas con incertidumbre despreciable. ¿Qué distancia resulta?",
      "respuesta": "40 pc.",
      "solucion": "25 mas son 0,025″ y 1/0,025=40.",
      "reto": "El recorrido aparente anual de una estrella dibuja una elipse paraláctica. De extremo a extremo de su eje mayor se miden 50 milisegundos de arco (mas), tras corregir el movimiento propio. Una ficha dice que la estrella está a 20 pc. ¿Encajan ambas afirmaciones?",
      "modelo": "La semiamplitud es 25 mas=0,025″ y la distancia es 40 pc. Los 20 pc resultarían de confundir el desplazamiento total con el paralaje.",
      widget: grafica
    },
    {
      "id": "fotometria",
      "actividades": actividadesPrevias["astronomia-observacional"]["fotometria"],
      "title": "Medir un brillo con fondo",
      "idea": "La fotometría de apertura suma la señal en una región que contiene la estrella. Si la apertura abarca n píxeles y el fondo medio es b cuentas por píxel, la señal neta es C_neta=C_bruta−nb.",
      "pregunta": "Dos estrellas producen los mismos recuentos en una imagen. Una se proyecta sobre un fondo mucho más brillante. ¿Basta la suma bruta para afirmar que emiten el mismo flujo aparente?",
      "opciones": [
        "No.",
        "Sí, los recuentos totales ya lo dicen."
      ],
      "diagnostico": "La suma bruta incluye el cielo y otras contribuciones.",
      "pasos": [
        "En una apertura de 20 píxeles hay 5000 cuentas, con fondo de 50 por píxel. La estrella aporta aproximadamente 4000.",
        "Una referencia medida de la misma manera aporta 2000 en la misma exposición. Si el detector es lineal y se captura la misma fracción de luz, la primera tiene el doble de flujo.",
        "La diferencia de magnitudes es m₁−m₂=−2,5 log₁₀(F₁/F₂). La fuente de mayor flujo tiene menor magnitud."
      ],
      calculo: {"answer": -5, "unit": "magnitudes"},
      "practica": "Dos fuentes tienen flujos en razón 100 a 1. ¿Qué diferencia de magnitud hay para la brillante menos la débil?",
      "respuesta": "−5 magnitudes.",
      "solucion": "log₁₀(100)=2 y −2,5 × 2=−5.",
      "reto": "Una fuente da 3300 cuentas en 10 segundos con 30 píxeles de apertura y fondo 10 por píxel. Una referencia aporta 6000 cuentas netas en 40 segundos. ¿Cuál tiene mayor flujo aparente en la misma banda, con igual transmisión y la misma fracción de luz recogida en un detector lineal?",
      "modelo": "La primera aporta (3300−300)/10=300 cuentas/s. La segunda 6000/40=150 cuentas/s. La primera tiene doble flujo si se captura la misma fracción de luz."
    },
    {
      "id": "resolucion",
      "title": "Separar dos puntos de luz",
      "idea": "La función de dispersión puntual describe cómo aparece una fuente puntual. En una apertura circular ideal sin turbulencia el criterio de Rayleigh da θ≈1,22λ/D en radianes. λ es la longitud de onda y D el diámetro.",
      "pregunta": "Dos estrellas están a 0,3″. La imagen de una sola estrella se extiende alrededor de 2″ por la atmósfera. ¿Basta con usar píxeles más pequeños para asegurar que verás dos picos?",
      "opciones": [
        "No.",
        "Sí, cualquier par queda separado si caben muchos píxeles."
      ],
      "diagnostico": "Los píxeles pueden muestrear muy bien una imagen que ya llega borrosa.",
      "pasos": [
        "Para λ=500 nm y D=0,5 m resulta θ≈1,22 × 10⁻⁶ rad. Multiplicando por 206 265 son unos 0,25″.",
        "Si el emborronamiento atmosférico es de unos 2″, la imagen real puede ser mucho más ancha que ese límite instrumental.",
        "Aumentar el diámetro ayuda al límite de difracción, pero la atmósfera, el seguimiento y el muestreo también cuentan."
      ],
      "practica": "A igual diámetro, ¿cómo cambia el ángulo ideal si se duplica λ?",
      "respuesta": "Se duplica.",
      "solucion": "θ es proporcional a λ. El límite angular empeora.",
      "reto": "Dos observatorios usan telescopios de 1 y 2 m a la misma λ. Ambos miden perfiles de estrella de 3″ pese a que sus límites ideales son menores que 1″. ¿La observación contradice la difracción?",
      "modelo": "No. El de 2 m tiene un límite ideal más fino, pero perfiles mucho más anchos en ambos pueden venir de atmósfera o seguimiento. Se puede contrastar con observaciones bajo otras condiciones."
    },
    {
      "id": "incertidumbre",
      "title": "Cuánta exposición conviene",
      "idea": "Para cuentas de Poisson independientes, la varianza se aproxima al recuento esperado. Con fuente S y fondo B dentro de la apertura, si se conoce bien el nivel medio del fondo y se omiten otros ruidos, S/R≈S/√(S+B).",
      "pregunta": "Una estrella débil se observa cuatro veces más tiempo. En el régimen dominado por ruido de conteo con flujo estable, ¿cuánto se multiplica aproximadamente la relación señal/ruido?",
      "opciones": [
        "Por dos.",
        "Por cuatro."
      ],
      "diagnostico": "El ruido de conteo crece como la raíz del recuento mientras la señal crece de forma lineal.",
      "pasos": [
        "Con S=100, B=300 resulta 100/20=5. Restar el fondo medio elimina su sesgo, pero no la fluctuación de los fotones que llegaron.",
        "En cuatro exposiciones equivalentes, los totales son S=400 y B=1200. La relación pasa a 400/40=10.",
        "La aproximación cambia si domina el ruido de lectura, hay saturación o el fondo varía de forma sistemática. Más tiempo no corrige cualquier error."
      ],
      "practica": "Para pasar de S/R=5 a 15 dentro del mismo régimen, ¿qué factor de tiempo necesitas?",
      "respuesta": "Nueve.",
      "solucion": "Triplicar S/R exige multiplicar el tiempo por tres al cuadrado.",
      "reto": "Para una medición se duplica el tiempo de exposición pero la estrella satura el detector a mitad de la toma. ¿Es defendible predecir la mejora ideal de √2?",
      "modelo": "No para esa medición. La respuesta deja de ser lineal y se pierde información. Exposiciones individuales no saturadas y una calibración adecuada permitirían comprobar cuánto se gana al combinarlas."
    },
    {
      "id": "transito",
      "title": "Proyecto: una estrella que pierde brillo periódicamente",
      "idea": "Para un tránsito completo de un planeta opaco pequeño frente a una estrella uniforme, la profundidad δ=(F_fuera−F_dentro)/F_fuera≈(Rp/R⋆)². Rp y R⋆ son radios. La aproximación ignora el oscurecimiento hacia el borde, el tránsito rasante y la luz de otras estrellas.",
      "pregunta": "Una estrella se atenúa un 1 % durante cada tránsito de un planeta. En el modelo de disco uniforme sin contaminación, ¿cubre el planeta un 1 % o un 10 % del área luminosa proyectada?",
      "opciones": [
        "Un 1 % del área.",
        "Un 10 % del área."
      ],
      "diagnostico": "El 10 % se refiere a la razón de radios en este ejemplo. La pérdida de luz mide área bloqueada.",
      "pasos": [
        "Con F_fuera=10 000 y F_dentro=9900 cuentas netas por segundo, δ=100/10 000=0,01. El cociente Rp/R⋆ es la raíz cuadrada, 0,10.",
        "Si hay luz constante de una vecina, contribuye al denominador pero no a la pérdida de la estrella transitada. El tránsito observado parece menos profundo.",
        "Por ejemplo, de 1000 cuentas/s fuera del tránsito, 200 provienen de la vecina. Una caída de 16 corresponde a 16/800=0,02 del brillo de la estrella transitada. Corregir el fondo del cielo no elimina necesariamente a la vecina."
      ],
      "practica": "Una curva limpia cae de 4000 a 3964 cuentas/s. ¿Qué fracción de radio estelar sugiere el modelo uniforme?",
      "respuesta": "Aproximadamente 0,095.",
      "solucion": "La profundidad es 36/4000=0,009 y su raíz es aproximadamente 0,0949.",
      "reto": "Un par estelar no resuelto aporta 5000 cuentas/s cada estrella. Cuando el disco de un planeta opaco queda entero delante de una de ellas, el total cae de 10 000 a 9950. Una ficha estima Rp/R⋆≈0,071. ¿Qué razón de radios corresponde al modelo de estrella uniforme con la compañera constante?",
      "modelo": "La pérdida es 50 cuentas/s de las 5000 de la estrella transitada. La profundidad corregida vale 0,01 y el cociente de radios es 0,10. La ficha ha dividido entre la luz de las dos estrellas juntas."
    }
  ]
});
