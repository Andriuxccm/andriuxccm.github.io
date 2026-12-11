import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuras} from '../topics/figuras-modelos-fisicos.js';

const course = cursoRama({
  "id": "dinamica-radiativa",
  "title": "Transporte de radiación",
  "cover": "light",
  "tagline": "De una sombra a la luz que emerge de una estrella.",
  "description": "Sigue un haz en una frecuencia fija. Distingue lo que sale del rayo de lo que entra por emisión y averigua qué puede revelar un espectro sobre capas ocultas.",
  "lessons": [
    {
      "id": "haz",
      "title": "Medir la misma dirección",
      "idea": "La intensidad específica Iν describe energía por tiempo, área proyectada, frecuencia y ángulo sólido, en una dirección. El ángulo sólido mide cuánto cielo ocupa una región; su unidad es el estereorradián.",
      "pregunta": "¿Describe igual una imagen resuelta que la potencia total de toda una estrella?",
      "opciones": [
        "No. Una imagen distingue direcciones.",
        "Sí, ambas suman toda la luz."
      ],
      "diagnostico": "Una suma puede ocultar un borde brillante o una mancha oscura.",
      "pasos": [
        "Para un detector perpendicular al rayo, una pequeña región uniforme con Iν=4 unidades que ocupa 0,1 sr aporta 0,4 unidades de flujo espectral.",
        "La misma región con igual brillo y doble ángulo sólido aporta el doble. Para regiones oblicuas también interviene el coseno del ángulo con la normal al detector."
      ],
      "practica": "Dos parches igualmente brillantes y cercanos a la normal cubren 2 y 5 unidades de ángulo sólido. ¿Cuál aporta más flujo?",
      "respuesta": "El segundo aporta 2,5 veces más.",
      "solucion": "El brillo por unidad de ángulo sólido es el mismo.",
      "reto": "Dos fuentes pequeñas dan el mismo flujo en una banda pero una ocupa cuatro veces más cielo. Suponiendo brillo uniforme y observación perpendicular, ¿qué diferencia hay entre sus intensidades medias?",
      "modelo": "La fuente extensa tiene un cuarto de la intensidad específica media si la banda es la misma. El flujo idéntico no fija el brillo superficial.",
      "widget": figuras['dinamica-radiativa']
    },
    {
      "id": "atenuacion",
      "actividades": actividadesFisicas["dinamica-radiativa"]["atenuacion"],
      "title": "Supervivencia a través de capas",
      "idea": "En un medio puramente absorbente dI/ds=−αI. La distancia es s y α es absorción por unidad de longitud. La profundidad óptica τ=∫α ds no tiene unidades. La transmisión vale exp(−τ).",
      "pregunta": "Cada capa idéntica deja pasar la mitad de la luz que le llega. ¿Qué fracción atraviesa dos capas sin emisión?",
      "opciones": [
        "Un cuarto.",
        "Cero."
      ],
      "diagnostico": "La segunda retira la mitad de lo que quedaba, no la mitad del haz inicial.",
      "pasos": [
        "Si una capa transmite 1/2, su τ es ln 2. Dos capas suman 2 ln 2 en profundidad óptica.",
        "Al aplicar la exponencial, las transmisiones se multiplican: exp(−2 ln 2)=1/4."
      ],
      calculo: {"answer": 0.4},
      "practica": "Un filtro transmite 0,8 y otro 0,5 de lo incidente por separado. ¿Qué fracción pasa por ambos sin reflejos ni emisión?",
      "respuesta": "0,4.",
      "solucion": "El segundo actúa sobre el 80 % superviviente.",
      "reto": "En un medio uniforme sin emisión llegan 81 unidades, tras 2 cm quedan 27. ¿Cuánto quedará tras otros 4 cm?",
      "modelo": "Cada tramo de 2 cm transmite un tercio. Después de dos tramos más quedan 27/9=3 unidades."
    },
    {
      "id": "fuente",
      "actividades": actividadesFisicas["dinamica-radiativa"]["fuente"],
      "title": "Cuando una nube también brilla",
      "idea": "La ecuación en una frecuencia es dI/ds=−αI+j. j es emisión hacia el haz por unidad de longitud en unidades de intensidad. Para α positivo se llama función fuente a S=j/α. Si I=S, pérdida y aporte locales se equilibran.",
      "pregunta": "Una nube emisora delante de un cielo negro, ¿puede dejar una imagen brillante?",
      "opciones": [
        "Sí.",
        "No, toda nube solo quita luz."
      ],
      "diagnostico": "En el trayecto se pueden generar fotones además de absorberse.",
      "pasos": [
        "Para una capa homogénea con transmisión T, la salida es I₀T+S(1−T). El primer sumando conserva fondo y el segundo reúne emisión de la capa.",
        "Con fondo 10, S=4 y T=1/2, salen 5+2=7. Si el fondo fuera cero saldrían 2."
      ],
      "practica": "¿Cómo cambia la salida si T se aproxima a cero con S fija?",
      "respuesta": "Se aproxima a S.",
      "solucion": "La capa gruesa oculta el fondo y domina su propia emisión.",
      "reto": "Una placa homogénea con transmisión 1/4 arroja intensidad 9 ante fondo 12. ¿Qué intensidad dejaría ante fondo negro?",
      "modelo": "Del fondo llegan 3. La placa aportaba 6 y seguirá aportando 6 si su estado no cambia. Su función fuente era 8."
    },
    {
      "id": "capas",
      "actividades": actividadesFisicas["dinamica-radiativa"]["capas"],
      "title": "Cambiar el orden",
      "idea": "Trata la intensidad que sale de cada capa como entrada de la siguiente. Esto conserva la información sobre dónde se originó cada contribución.",
      "pregunta": "Dos capas tienen igual transmisión y distintas funciones fuente. ¿Importa cuál queda delante?",
      "opciones": [
        "Sí, la de delante puede atenuar la emisión de la otra.",
        "No, las transmisiones siempre conmutan."
      ],
      "diagnostico": "Las transmisiones del fondo conmutan, pero la emisión nace en lugares distintos.",
      "pasos": [
        "Con fondo cero y T=1/2 para ambas, una capa trasera de S=8 deja salir 4. Una delantera de S=2 deja 2+1=3.",
        "Al invertirlas, la trasera deja 1 y la delantera deja 0,5+4=4,5."
      ],
      "practica": "¿En qué caso especial da igual el orden aun con emisión?",
      "respuesta": "Si ambas tienen la misma S.",
      "solucion": "El resultado es I₀T₁T₂+S(1−T₁T₂), simétrico respecto de las capas.",
      "reto": "Ante fondo negro, dos capas de transmisión 0,5 y fuentes 0 y 10 producen una salida de 2,5. ¿Cuál está delante?",
      "modelo": "La de fuente cero. La de fuente 10 emite 5 y la de delante transmite la mitad. En orden inverso saldrían 5."
    },
    {
      "id": "espectro",
      "title": "Distinguir una línea y una sombra",
      "idea": "Compara la frecuencia de la línea con el continuo próximo. Si el fondo es más brillante que S y aumenta la opacidad en la línea, su intensidad se acerca más a S y aparece una depresión.",
      "pregunta": "Una disminución del brillo en una sola frecuencia, ¿demuestra por sí sola que conocemos la temperatura y el espesor de la nube?",
      "opciones": [
        "No.",
        "Sí, la profundidad observada basta."
      ],
      "diagnostico": "Hay dos incógnitas incluso en el modelo de una sola capa.",
      "pasos": [
        "Para fondo 20 y línea de intensidad 10, una capa fría de S=0 requeriría T=0,5.",
        "Una capa de S=5 requeriría T=1/3 y produce el mismo resultado. Una medición independiente de S o de T puede separar las posibilidades."
      ],
      "practica": "Ante fondo I₀ idéntico a S, ¿se detecta siempre la capa por contraste?",
      "respuesta": "No.",
      "solucion": "La salida I₀T+S(1−T) vale I₀ para cualquier transmisión.",
      "reto": "Una nube estable se observa ante dos fondos de intensidades 2 y 10. Las intensidades de salida son 5 y 7. ¿Qué transmisión y función fuente admite una capa homogénea?",
      "modelo": "La diferencia de salidas es 2 frente a una diferencia de fondos 8, así que T=1/4. Del primer fondo llegan 0,5 y la emisión aporta 4,5. Como 1−T=0,75, resulta S=6."
    }
  ],
  "subject": "physics"
});

course.examen.push({
  "leccion": "fuente",
  "pregunta": "El fondo tiene intensidad 8. Una capa homogénea tiene función fuente 12 y transmite una cuarta parte de la luz del fondo. ¿Qué intensidad registras delante de ella?",
  "respuesta": 11,
  "unidad": "",
  "solucion": "Llegan 8/4=2 del fondo y 12×(1−1/4)=9 de la capa. Juntas aportan 11.",
  "variante": "Cálculo",
  "tol": 1e-06
});

export default course;
