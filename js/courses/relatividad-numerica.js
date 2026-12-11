import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';
import {relatividad_numerica as grafica} from '../topics/figuras-especialidades.js';

export default cursoRama({
  "id": "relatividad-numerica",
  "title": "Relatividad numérica",
  "subject": "physics",
  "cover": "spacetime",
  "tagline": "De una señal muestreada a comprobar la fiabilidad de una simulación del espacio-tiempo.",
  "description": "Trabaja primero con una onda sencilla y luego aplica las mismas preguntas de estabilidad, convergencia y observación a la evolución gravitatoria.",
  "lessons": [
    {
      "id": "cortes",
      "title": "Un espacio-tiempo en rebanadas",
      "idea": "Una evolución 3+1 describe el espacio-tiempo mediante superficies espaciales sucesivas. La métrica espacial mide distancias dentro de un corte y la curvatura extrínseca describe cómo está situado ese corte en el espacio-tiempo.",
      "pregunta": "Dos mapas dan distintas coordenadas al mismo cruce de caminos. ¿Basta la diferencia numérica para concluir que hay dos cruces físicos?",
      "opciones": [
        "No.",
        "Sí, cada par de coordenadas fija un suceso físico distinto en todos los mapas."
      ],
      "diagnostico": "Hace falta identificar el sistema de coordenadas antes de comparar los valores.",
      "pasos": [
        "El lapso α indica el tiempo propio transcurrido entre cortes para el observador normal: dτ=α dt. Aquí dt es un intervalo infinitesimal del tiempo de coordenadas.",
        "Si α permanece en 0,5 durante dt=4 unidades temporales, ese observador normal acumula 2 unidades de tiempo propio.",
        "El desplazamiento, o shift, cambia cómo se asignan las etiquetas espaciales entre cortes. La misma geometría admite distintas elecciones de lapso y desplazamiento."
      ],
      calculo: {"answer": 6, "unit": "unidades"},
      "practica": "Para α=0,75 constante y dt=8, ¿cuánto tiempo propio transcurre para el observador normal?",
      "respuesta": "6 unidades.",
      "solucion": "Multiplica 0,75 × 8.",
      "reto": "En dos regiones los lapsos constantes valen 0,4 y 0,8. Entre los mismos cortes pasan 5 unidades de coordenadas. ¿Qué marcan los relojes de los observadores normales y qué conclusión permite eso?",
      "modelo": "Marcan 2 y 4 unidades de tiempo propio a lo largo de los respectivos tramos. Esa comparación usa la foliación dada; por sí sola no determina la curvatura del espacio-tiempo.",
      widget: grafica
    },
    {
      "id": "malla",
      "actividades": actividadesPrevias["relatividad-numerica"]["malla"],
      "title": "Cuánto puede avanzar una señal",
      "idea": "En el modelo de advección con rapidez a, el número de Courant es C=abs(a)Δt/Δx. Compara la distancia que viaja la señal durante un paso con el tamaño de celda. La condición concreta depende del esquema.",
      "pregunta": "En una malla unidimensional, una onda viaja dos celdas por paso y la actualización explícita solo consulta las celdas adyacentes. ¿Puede ese esquema seguir en general su dominio físico de influencia?",
      "opciones": [
        "No.",
        "Sí, porque los valores se actualizan con frecuencia."
      ],
      "diagnostico": "Durante el paso llegan datos físicos desde más lejos de lo que alcanza ese esquema.",
      "pasos": [
        "Con a=2, Δx=0,1 y Δt=0,04 resulta C=0,8. Para el esquema explícito de advección de primer orden a contracorriente, C≤1 satisface su límite de estabilidad.",
        "Si reduces Δx a la mitad con el mismo Δt, C se duplica. Debes revisar también el paso temporal.",
        "En relatividad numérica las velocidades características dependen de la formulación y de las coordenadas. El ejemplo de onda enseña a comparar escalas, no un límite idéntico para toda simulación."
      ],
      calculo: {"answer": 0.04},
      "practica": "En el esquema descrito, con a=3 y Δx=0,12, ¿cuál es el mayor Δt que cumple C≤1?",
      "respuesta": "0,04.",
      "solucion": "Se requiere Δt≤Δx/abs(a)=0,12/3.",
      "reto": "Un programa para una onda de transporte unidimensional a velocidad constante usa un número de Courant de 0,9. La nueva malla tiene un cuarto de la separación espacial anterior y el nuevo paso temporal es la mitad. ¿Qué pasa con el criterio de estabilidad del esquema a contracorriente?",
      "modelo": "El nuevo C es 0,9 × 4/2=1,8. Supera 1. Para conservar el valor original habría que dividir el paso temporal entre cuatro."
    },
    {
      "id": "restricciones",
      "title": "¿Las ecuaciones auxiliares siguen cumpliéndose?",
      "idea": "Además de evolucionar los campos, los datos relativistas deben satisfacer restricciones hamiltonianas y de momento. Un residuo es el valor obtenido al evaluar una relación cuyo resultado exacto debería ser cero.",
      "pregunta": "Una simulación produce una animación suave, pero el residuo de una restricción aumenta mucho. ¿Es suficiente el buen aspecto de la animación para confiar en ella?",
      "opciones": [
        "No.",
        "Sí, si no hay saltos visibles."
      ],
      "diagnostico": "Una curva suave también puede resolver mal las ecuaciones.",
      "pasos": [
        "Elige una norma del residuo y mantén la misma definición en las distintas mallas. Compara al mismo instante físico y en la misma región.",
        "Si al dividir por dos el paso espacial el residuo pasa de 0,08 a 0,02 y luego a 0,005, cae por un factor cuatro. Es compatible con error de segundo orden.",
        "La convergencia del residuo es un control necesario. Puede quedar otro error que lo respete, como imponer datos iniciales distintos del problema buscado."
      ],
      "practica": "Un residuo pasa de 0,12 a 0,06 y 0,03 al duplicar sucesivamente la resolución. ¿Qué orden observado sugiere?",
      "respuesta": "Primer orden.",
      "solucion": "Cada entrada se divide entre dos, como el paso espacial.",
      "reto": "El residuo se reduce por cuatro al refinar, pero dos simulaciones arrancaron con masas iniciales físicas distintas. ¿Demuestra esa reducción que representan la misma fuente?",
      "modelo": "No. Ambas pueden satisfacer las restricciones y representar fuentes diferentes. Hay que contrastar parámetros físicos, condiciones iniciales y observables además del residuo."
    },
    {
      "id": "ondas",
      "title": "Comparar una señal entre mallas",
      "idea": "Si una magnitud medida en el mismo evento verifica Q(h)≈Q₀+A hᵖ, h es el tamaño de malla y p el orden. Para tres pasos h, h/2 y h/4, la razón de diferencias se acerca a 2ᵖ.",
      "pregunta": "Tres mallas dan un máximo de onda de 1,16, 1,04 y 1,01. ¿Es correcto llamar a 1,01 el valor exacto solo por usar la malla más fina?",
      "opciones": [
        "No, todavía puede quedar error de discretización.",
        "Sí, cualquier tercera malla es exacta."
      ],
      "diagnostico": "Refinar aporta evidencia de convergencia, no una prueba automática de exactitud.",
      "pasos": [
        "Las diferencias 0,12 y 0,03 dan razón 4. Eso sugiere p=2 en ese intervalo.",
        "Con esa hipótesis, el error de la más fina se estima en 0,03/(4−1)=0,01. Restándolo se obtiene Q₀≈1,00.",
        "La extracción de radiación a distancia finita, la elección de coordenadas y una frontera demasiado cercana introducen errores diferentes. Deben variarse por separado."
      ],
      calculo: {"answer": 2},
      "practica": "Tres mallas dan 2,08, 2,04 y 2,02. ¿Qué límite sugiere el modelo dominante?",
      "respuesta": "2,00.",
      "solucion": "Las diferencias se reducen por un factor dos. A primer orden queda un error fino estimado de 0,02.",
      "reto": "Dos equipos obtienen amplitudes cercanas tras refinar la malla, pero uno extrae la señal mucho más cerca de la fuente. ¿Qué ensayo adicional permitiría evaluar esa discrepancia?",
      "modelo": "Extraer la señal a varias distancias comparables, alinear el tiempo retardado y estudiar la dependencia con la distancia además del refinamiento. Refinar la malla por sí solo puede converger a amplitudes de radio finito diferentes."
    },
    {
      "id": "extraccion",
      "title": "Proyecto: separar el error de malla del error de extracción",
      "idea": "Una onda esférica lejana decae aproximadamente como 1/r. Para comparar amplitudes se estudia una cantidad reescalada, por ejemplo Q(r)=r h(r), donde h es la deformación. Ya alineados los tiempos de llegada, un modelo sencillo es Q(r)≈Q∞+a/r. Q∞ es el valor extrapolado y a es un coeficiente de corrección.",
      "pregunta": "En una simulación se duplica la resolución y la forma de onda apenas cambia a radio fijo. ¿Está demostrado con eso que la señal es la de un observador muy lejano?",
      "opciones": [
        "No, el radio de extracción aún podría introducir un sesgo.",
        "Sí, todo error proviene de la malla."
      ],
      "diagnostico": "Resolver mejor la misma ubicación no cambia la ubicación desde la que se mide.",
      "pasos": [
        "A iguales tiempos retardados, dos radios r y 2r dan valores 1,08 y 1,04. La corrección del segundo es la mitad de la del primero.",
        "La diferencia 0,04 estima la corrección restante en 2r. Al restarla se obtiene 1,00. Una tercera medida a 4r debería acercarse a 1,02 si el término dominante es realmente a/r.",
        "Repite el análisis a varias resoluciones. Un desacuerdo con el tercer radio podría provenir de términos en 1/r², de la malla o de una alineación temporal incorrecta. La hipótesis se puede poner a prueba."
      ],
      calculo: {"answer": 0.99},
      "practica": "Los valores a r y 2r son 0,96 y 0,98. ¿Qué valor predice el modelo para 4r?",
      "respuesta": "0,99.",
      "solucion": "La mitad de la diferencia inicial (0,01) se suma a 0,98. Ambos valores se acercarían a 1,00 desde abajo.",
      "reto": "Tres radios sucesivamente duplicados producen 2,12, 2,06 y 2,09 para la amplitud reescalada en el mismo instante retardado. ¿Son compatibles exactamente con un único término corrector proporcional a 1/r?",
      "modelo": "No. Los dos primeros implican límite 2,00, y por tanto 2,03 en el tercer radio. El dato 2,09 incluso invierte el sentido de la tendencia. Comprueba otros errores antes de atribuir la discrepancia a la fuente."
    }
  ]
});
