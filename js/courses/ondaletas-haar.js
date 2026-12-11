import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "ondaletas-haar",
  "title": "Ondaletas y análisis multirresolución",
  "cover": "fourier",
  "subject": "math",
  "tagline": "Qué cambia en una señal, en qué zona y a qué escala.",
  "description": "Analiza una sucesión corta a mano, recupérala a partir de sus coeficientes e investiga qué se pierde al comprimir una imagen o mover una frontera.",
  capitulos:{
        "primero": "Separar tendencia y detalle",
        "segundo": "Recortar y reconstruir una señal",
        "corte": 3
      },
  "lessons": [
    {
      "id": "pareja",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Usa m=(a+b)/2 y d=(a−b)/2. Si m=7 y d=−2, ¿cuánto vale la segunda muestra, b?",
        "answer": 9.0,
        "wrong": [
          {
            "v": 5.0,
            "why": "La primera muestra es m+d. Para recuperar la segunda se resta el detalle."
          }
        ],
        "explain": "Resta las expresiones: m−d=(a+b−a+b)/2=b. Por tanto b=7−(−2)=9."
      }],
      widget: {kind:'figure',w:320,h:180,label:'Dos barras de alturas ocho y dos a ambos lados de la media cinco.',draw:({s})=>[
 ...[[55,8,'blue'],[120,2,'coral']].map(([x,n,c])=>s('rect',{x,y:145-14*n,width:45,height:14*n,fill:'var(--'+c+')'})),s('line',{x1:35,y1:75,x2:272,y2:75,stroke:'var(--teal)','stroke-width':3}),
 ...[[77,166,'8'],[142,166,'2'],[221,65,'media 5']].map(([x,y,text])=>s('text',{x,y,text,'text-anchor':'middle',fill:'var(--ink)'}))]},
      "title": "Guardar el centro y el contraste",
      "idea": "Una pareja (x,y) puede guardarse como media m=(x+y)/2 y semidiferencia d=(x−y)/2. m resume la escala gruesa; d conserva el detalle y su signo.",
      "pregunta": "De dos lecturas solo guardas su media. ¿Podrás reconstruirlas siempre?",
      "opciones": [
        "No.",
        "Sí, basta con conocer que eran dos."
      ],
      "diagnostico": "Las parejas (1,5) y (2,4) tienen la misma media.",
      "pasos": [
        "Para (8,2) se obtiene m=5 y d=3. Si intercambias los datos la media no cambia y el detalle pasa a −3.",
        "La reconstrucción es x=m+d e y=m−d. En este curso se indica cuándo se usa esta convención y cuándo la ortonormal."
      ],
      "practica": "Si m=6 y d=−2, ¿qué datos había?",
      "respuesta": "4 y 8, en ese orden.",
      "solucion": "Suma y resta la semidiferencia.",
      "reto": "Dos sensores tienen media 10 y contrastes de igual magnitud, pero uno registra una subida y el otro una bajada. ¿Cómo pueden distinguirse esos pares en el registro?",
      "modelo": "El signo de d es negativo para una subida y positivo para una bajada. Descartar el signo elimina el orden temporal."
    },
    {
      "id": "niveles",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Una señal tiene 32 valores. En una pirámide de Haar aplicas tres rondas únicamente al bloque de promedios. ¿Cuántos promedios quedan?",
        "answer": 4.0,
        "wrong": [
          {
            "v": 8.0,
            "why": "Ocho quedarían tras la segunda ronda. Todavía se divide ese bloque una vez más."
          }
        ],
        "explain": "El número de promedios pasa de 32 a 16, luego a 8 y finalmente a 4."
      }],
      "title": "Volver a resumir las medias",
      "idea": "La transformada discreta de Haar repite la operación sobre las medias de parejas contiguas. Los detalles de cada nivel identifican una escala y una posición.",
      "pregunta": "Una señal es (2,2,6,6). ¿Se ven los cambios al comparar solo las parejas (2,2) y (6,6) por separado?",
      "opciones": [
        "No, los dos detalles locales valen cero.",
        "Sí, porque la señal cambia en el centro."
      ],
      "diagnostico": "El cambio está entre parejas, no dentro de una de ellas.",
      "pasos": [
        "Al primer nivel las medias son 2 y 6, y los detalles 0 y 0. Al segundo nivel la media total es 4 y el detalle grueso es −2.",
        "Desde 4 y −2 recuperas las dos medias, 2 y 6. Con detalles locales cero recuperas los cuatro datos iniciales."
      ],
      "practica": "Para (1,3,5,7), ¿cuáles son la media total y el detalle grueso?",
      "respuesta": "4 y −2.",
      "solucion": "Las medias parciales son 2 y 6 y los detalles finos son −1 y −1.",
      "reto": "Un paquete contiene media total 10, detalle grueso 3 y detalles finos −1 y 2, con semidiferencia izquierda menos derecha. ¿Qué cuatro lecturas contenía?",
      "modelo": "Las medias parciales son 13 y 7. Reconstruir cada pareja da (12,14,9,5)."
    },
    {
      "id": "energia",
      "title": "Elegir una normalización",
      "idea": "En la versión ortonormal, a=(x+y)/√2 y b=(x−y)/√2. Son las proyecciones sobre dos direcciones perpendiculares de longitud 1. Entonces x²+y²=a²+b².",
      "pregunta": "La pareja (1,1) tiene energía cuadrática 2. ¿Tienen sus coeficientes media 1 y semidiferencia 0 la misma suma de cuadrados?",
      "opciones": [
        "No, dan 1.",
        "Sí, toda transformación invertible conserva la energía."
      ],
      "diagnostico": "Invertibilidad y conservación de la suma de cuadrados son propiedades diferentes.",
      "pasos": [
        "Para x=3 e y=1, a=4/√2 y b=2/√2. Sus cuadrados son 8 y 2. El total 10 coincide con 9+1.",
        "En varias etapas, aplica la misma normalización a las aproximaciones. Puedes sumar la energía de las bandas de detalle y la de la última aproximación."
      ],
      calculo: {"answer": 12},
      "practica": "Una señal de energía 20 tiene coeficientes de detalle ortonormales con energías 3 y 5. ¿Cuánta queda en las aproximaciones conservadas?",
      "respuesta": "12.",
      "solucion": "La descomposición conserva la energía total.",
      "reto": "En una base de Haar ortonormal se ponen a cero dos coeficientes de magnitudes 3 y 4. ¿Qué norma euclídea tiene el error de reconstrucción si el resto se guarda exactamente?",
      "modelo": "Su energía es 3²+4²=25. La norma es √25=5. La conclusión usa la ortonormalidad."
    },
    {
      "id": "umbral",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "En una transformada ortonormal eliminas exactamente dos coeficientes, de valores −3 y 4. ¿Cuál es la norma del error de reconstrucción?",
        "answer": 5.0,
        "wrong": [
          {
            "v": 25.0,
            "why": "25 representa la energía del error. La norma es la raíz de la energía."
          }
        ],
        "explain": "Quitar esos coeficientes pierde 9+16=25 unidades de energía. En una base ortonormal la norma del error es √25=5."
      }],
      "title": "Comprimir y revisar el daño",
      "idea": "Aplicar un umbral significa descartar coeficientes de magnitud pequeña. Un descarte local altera solo las muestras de la zona que abarca ese coeficiente. La escala decide el tamaño de la zona.",
      "pregunta": "Si quitas un detalle d de una pareja en la convención de la semidiferencia, ¿cambia la media de la pareja?",
      "opciones": [
        "No.",
        "Sí, pierde d unidades."
      ],
      "diagnostico": "El detalle aparece con signos opuestos en los dos datos.",
      "pasos": [
        "En (9,11), m=10 y d=−1. Si pones d=0 reconstruyes (10,10). Los errores individuales son +1 y −1.",
        "La media sigue siendo 10. En cambio, descartar un detalle grueso puede cambiar las medias de dos bloques completos en sentidos opuestos."
      ],
      "practica": "¿Qué propiedad se conserva si solo eliminas semidiferencias y mantienes la media final en una transformada completa de longitud potencia de dos?",
      "respuesta": "La media global.",
      "solucion": "Cada modificación de detalle suma y resta cantidades iguales en bloques del mismo tamaño.",
      "reto": "Un archivo comprimido conserva la media de temperatura diaria. ¿Es suficiente para garantizar que se conserva un pico breve importante?",
      "modelo": "No. Un pico breve se refleja en detalles locales. Al descartarlos puede bajar el máximo aunque la media permanezca intacta."
    },
    {
      "id": "fronteras",
      "title": "Mover un borde y cambiar sus coeficientes",
      "idea": "En el análisis por parejas, la ubicación de las fronteras entre bloques importa. Para comparar transformadas hay que indicar también cómo se trata el extremo de la señal.",
      "pregunta": "Si desplazas una señal una sola muestra, ¿quedan siempre idénticas las magnitudes de sus detalles Haar por parejas fijas?",
      "opciones": [
        "No.",
        "Sí, porque las alturas de la señal no cambian."
      ],
      "diagnostico": "Las parejas quedan ancladas a posiciones y el borde puede pasar al interior de una pareja.",
      "pasos": [
        "Con (0,0,4,4) los detalles finos son 0 y 0. Desplaza circularmente una muestra para obtener (4,0,0,4). Los detalles son 2 y −2.",
        "La energía original sigue igual tras la permutación. Lo que cambia es su distribución entre escalas."
      ],
      "practica": "Si faltara la última muestra de una señal impar, ¿hay una sola regla obligatoria para completar la pareja?",
      "respuesta": "No.",
      "solucion": "Se puede extender reflejando, periódicamente o de otras formas. El tratamiento de borde altera los coeficientes cercanos.",
      "reto": "Dos equipos obtienen detalles diferentes para el último tramo de la misma señal de longitud impar, pero coinciden en el interior. ¿Qué comprobarías antes de atribuirlo a un fallo físico del sensor?",
      "modelo": "La regla de extensión del extremo, la alineación de las parejas y la normalización utilizada. Diferencias de procesamiento pueden producir esa discrepancia."
    }
  ]
});
