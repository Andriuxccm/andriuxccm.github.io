import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';
import {astroparticulas as grafica} from '../topics/figuras-especialidades.js';

export default cursoRama({
  "id": "astroparticulas",
  "title": "Astropartículas y mensajeros del universo",
  "subject": "physics",
  "cover": "particles",
  "tagline": "Qué enseñan la dirección, la energía y el tiempo de llegada de una señal cósmica.",
  "description": "Compara luz, partículas cargadas y neutrinos. Pasa de una observación aislada a juzgar si dos señales podrían compartir origen.",
  "lessons": [
    {
      "id": "mensajeros",
      "title": "¿De qué dirección venía?",
      "idea": "Un mensajero es una señal natural que lleva información de su fuente. Los rayos cósmicos cargados se desvían en campos magnéticos. Los fotones son neutros y los neutrinos también; sus trayectorias no sufren esa desviación magnética ordinaria.",
      "pregunta": "Una partícula cargada atraviesa una región con campo magnético transversal. ¿Su dirección al llegar señala necesariamente hacia la fuente?",
      "opciones": [
        "No, puede desviarse.",
        "Sí, siempre conserva su rumbo."
      ],
      "diagnostico": "La fuerza magnética puede cambiar la dirección aunque no cambie la rapidez.",
      "pasos": [
        "Dibuja una fuente y una trayectoria curva que llega hasta aquí. La tangente final apunta en dirección distinta de la línea que une fuente y observador.",
        "En un campo uniforme, para movimiento perpendicular al campo, r=p/(abs(q)B). r es radio de giro, p momento, q carga y B intensidad de campo.",
        "Para igual momento y campo, el doble de carga da la mitad de radio: una curva más cerrada. La expresión supone que no cambia apreciablemente la energía en el tramo."
      ],
      "practica": "Dos partículas del mismo tipo tienen momentos p y 3p en el mismo campo transversal. ¿Cuál se desvía menos en un tramo corto de igual longitud?",
      "respuesta": "La de 3p.",
      "solucion": "Tiene radio triple, luego durante el mismo recorrido corto gira un ángulo tres veces menor.",
      "reto": "Un núcleo de carga +2e y un protón +e tienen el mismo radio de giro en igual campo transversal. ¿Qué puedes inferir de sus momentos?",
      "modelo": "El cociente p/abs(q) es igual. El núcleo tiene el doble de momento que el protón. Un radio aislado no fija la energía sin conocer la masa y el régimen.",
      widget: grafica
    },
    {
      "id": "espectro",
      "actividades": actividadesPrevias["astroparticulas"]["espectro"],
      "title": "Leer cuántos llegan en cada intervalo",
      "idea": "El flujo diferencial expresa cuántas partículas se reciben por área, tiempo, ángulo sólido y energía. Para comparar intervalos, divide el recuento por la exposición efectiva y por la anchura del intervalo.",
      "pregunta": "Dos intervalos de energía de anchuras distintas contienen el mismo número de sucesos. Con igual exposición, ¿tienen igual recuento por unidad de energía?",
      "opciones": [
        "No necesariamente.",
        "Sí, porque coinciden los totales."
      ],
      "diagnostico": "El mismo recuento repartido en un intervalo más ancho da menor densidad.",
      "pasos": [
        "Si se cuentan 60 sucesos entre 1 y 2 unidades de energía y 60 entre 2 y 4, las anchuras son 1 y 2.",
        "Con idéntica exposición salen 60 y 30 por unidad de energía antes de dividir por esa exposición.",
        "Si la aceptación del observatorio cambia con la energía, corrige cada intervalo con su exposición efectiva; contar sin ese dato puede sesgar la comparación."
      ],
      calculo: {"answer": 6},
      "practica": "Un intervalo de anchura 3 aporta 90 sucesos con exposición 5 en las unidades convenidas. ¿Cuál es la estimación diferencial media?",
      "respuesta": "6.",
      "solucion": "Divide 90 entre 3 × 5.",
      "reto": "Una publicación muestra el doble de sucesos en una banda que en otra. La primera banda es cuatro veces más ancha y ambas tienen la misma exposición efectiva, ya corregida por eficiencia y aceptación. Los sucesos ya están corregidos por fondo. ¿Qué razón guardan los flujos diferenciales medios?",
      "modelo": "El primero dividido por el segundo es 2/4=1/2. Un recuento total mayor ha acompañado a un flujo diferencial medio menor."
    },
    {
      "id": "fondo",
      "title": "Una coincidencia en el cielo",
      "idea": "Para una región fijada antes de observar y un fondo uniforme, el número esperado es λ=Nf, donde N es el total medio y f la fracción de cielo. Con fondo de Poisson, la probabilidad de uno o más sucesos es 1−exp(−λ).",
      "pregunta": "Una región ocupa una centésima del cielo accesible. Si 100 sucesos de fondo independientes son uniformes allí, ¿cuántos caen en esa región en promedio?",
      "opciones": [
        "Uno.",
        "Todos, porque hubo una alerta."
      ],
      "diagnostico": "Elegir la región de antemano permite calcular la fracción esperada del fondo.",
      "pasos": [
        "Si λ=1, la probabilidad de al menos uno es cerca de 0,63. Observar uno sería corriente incluso si la fuente no emitiera ninguno.",
        "Para λ=0,01, la probabilidad baja a alrededor de 0,01. Una ventana espacial y temporal pequeña puede reducir coincidencias accidentales.",
        "Explorar muchos lugares y muchos intervalos después de ver los datos multiplica las oportunidades de encontrar una falsa alarma. Ese número de búsquedas debe figurar en la interpretación."
      ],
      "practica": "Si λ=0,2 para una ventana prefijada, ¿la probabilidad de uno o más es exactamente 0,2?",
      "respuesta": "No, es aproximadamente 0,181.",
      "solucion": "1−exp(−0,2)≈1−0,819.",
      "reto": "El fondo accidental en cada dirección sigue una distribución de Poisson de media 0,02 sucesos. Un equipo exploró 100 direcciones independientes con idéntico criterio. Encuentra una coincidencia. ¿Sería raro hallar alguna en el conjunto?",
      "modelo": "El total esperado es 2. Con fondos de Poisson independientes, la probabilidad de alguna en el conjunto es 1−exp(−2)≈0,865. El criterio local por sí solo exageraría la sorpresa."
    },
    {
      "id": "tiempo",
      "title": "Dos señales y un reloj",
      "idea": "La diferencia de llegada suma dos términos: el desfase de emisión y la diferencia de tiempo de propagación. Un análisis multimensajero combina tiempo, dirección y modelos físicos de la fuente.",
      "pregunta": "Un fotón y un neutrino llegan con segundos de diferencia desde la misma región. ¿Demuestra el retraso que viajaron a velocidades distintas?",
      "opciones": [
        "No; podrían haberse emitido en instantes diferentes.",
        "Sí, el retraso observado solo puede deberse al viaje."
      ],
      "diagnostico": "Una hora de llegada incluye el instante de salida.",
      "pasos": [
        "Supón que B llega 8 s después de A. Si B se emitió 3 s después, su tiempo de vuelo superó en 5 s al de A.",
        "Si también pudiera emitirse 8 s después, los datos serían compatibles con tiempos de vuelo iguales.",
        "Comprueba las incertidumbres de los relojes, la localización y la emisión antes de convertir una diferencia en una propiedad de la partícula."
      ],
      "practica": "Si el retraso de llegada es 5 s y el de emisión está entre 1 y 4 s, ¿entre qué valores está el desfase de vuelo?",
      "respuesta": "Entre 1 y 4 s.",
      "solucion": "Resta el intervalo de emisión a 5: mínimo 5−4 y máximo 5−1.",
      "reto": "De dos señales de la misma fuente, la segunda llega 10 s después de la primera. Un modelo permite que la segunda se emita de 0 a 15 s después de la primera. ¿Puedes determinar cuál tuvo el viaje más largo?",
      "modelo": "La diferencia de tiempos de viaje de la segunda menos la primera puede ir de −5 a +10 s. Los datos no fijan su signo; incluso viajes iguales encajan."
    },
    {
      "id": "sabores",
      "title": "Proyecto: una mezcla de neutrinos en tránsito",
      "idea": "En un modelo de dos sabores, P(e→x)=A sen²φ. A=sen²(2θ) fija la amplitud de oscilación mediante el ángulo de mezcla θ. La fase φ depende de la diferencia de masas al cuadrado y del cociente entre distancia y energía. En este modelo ideal P(e→e)=1−P(e→x).",
      "pregunta": "Una fuente produce solo neutrinos electrónicos. ¿Encontrar otro sabor en el observatorio refuta necesariamente el modelo de la fuente?",
      "opciones": [
        "No, los neutrinos pueden cambiar de sabor durante la propagación.",
        "Sí, el sabor observado siempre coincide con el emitido."
      ],
      "diagnostico": "El sabor describe cómo interacciona para ser identificado. Un estado de sabor es una combinación de estados de masa.",
      "pasos": [
        "Si A=0,8 y φ=π/2, la probabilidad de cambio es 0,8. Entre 100 neutrinos iniciales se esperan unos 80 del otro sabor bajo detección perfecta.",
        "Una muestra que promedia uniformemente muchas oscilaciones tiene promedio de sen²φ igual a 1/2. Con la misma A, su fracción de cambio media sería 0,4.",
        "Si el observatorio detecta el otro sabor con menor probabilidad, el porcentaje de clics por sabor queda sesgado. Multiplica los números de llegada por sus eficiencias antes de compararlos con recuentos."
      ],
      "practica": "Se esperan 60 llegadas de sabor e y 40 de sabor x. Con eficiencias respectivas de 0,50 y 0,25, ¿cuántas señales de cada tipo se esperan?",
      "respuesta": "30 y 10.",
      "solucion": "Los recuentos observados esperados son 60 × 0,50 y 40 × 0,25. Su proporción difiere de la proporción de las llegadas.",
      "reto": "Un modelo predice igual número de llegadas de neutrinos de dos sabores, etiquetados e y x. El fondo es despreciable y se detectan 40 de sabor e y 20 de sabor x. Las eficiencias son 80 % y 40 % respectivamente. ¿Qué comparación puedes hacer sin confundir llegadas y detecciones?",
      "modelo": "Tras corregir las eficiencias se estiman 40/0,8=50 llegadas e y 20/0,4=50 llegadas x. Los recuentos son compatibles con la proporción predicha. La incertidumbre de conteo impide tratar la igualdad como una prueba exacta del modelo."
    }
  ]
});
