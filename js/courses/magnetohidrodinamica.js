import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraFisicaEspecializada} from '../topics/figura-fisica-especializada.js';

export default cursoRama({
  "id": "magnetohidrodinamica",
  "title": "Magnetohidrodinámica",
  "subject": "physics",
  "cover": "magnetism",
  "tagline": "Por qué un fluido conductor puede arrastrar un campo magnético y transmitir ondas a lo largo de él.",
  "description": "Compara una nube de plasma con una porción de fluido, calcula la competencia entre transporte y difusión y termina distinguiendo una perturbación de Alfvén de una simple estructura que pasa por un detector.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "continuo",
      "actividades": actividadesFisicas["magnetohidrodinamica"]["continuo"],
      "title": "De partículas a un fluido conductor",
      "idea": "La magnetohidrodinámica o MHD describe el movimiento colectivo de un medio conductor con densidad de masa ρ, velocidad de fluido u y campo magnético B. El promedio debe abarcar muchas partículas y seguir resolviendo la estructura que interesa.",
      "pregunta": "Una caja imaginaria contiene un millón de iones y casi el mismo número de electrones. ¿Puede ser casi neutra y transportar corriente?",
      "opciones": [
        "Sí, si las dos poblaciones tienen distintas velocidades medias.",
        "No, porque la corriente exige carga neta."
      ],
      "diagnostico": "La carga total cuenta cuántas cargas hay; la corriente cuenta con qué velocidad se desplaza cada signo.",
      "pasos": [
        "En un plasma de iones de carga +e y electrones de carga −e, ambos de densidad numérica n, la densidad de corriente es J=en(vᵢ−vₑ). Las v son velocidades medias. Si ambos tipos avanzan juntos, sus corrientes se cancelan.",
        "Si en=0,08 C/m³ y los iones avanzan 4 m/s más que los electrones hacia el este, J vale 0,32 A/m² hacia el este. La diferencia de velocidades puede existir aunque la densidad de carga neta sea cero."
      ],
      "practica": "Si inviertes la diferencia de velocidades y doblas n, ¿cómo cambia J?",
      "respuesta": "Invierte su sentido y duplica su magnitud.",
      "solucion": "La diferencia entra con signo y la densidad multiplica linealmente.",
      "reto": "Un equipo mide carga neta casi nula y velocidad media de masa hacia el norte. ¿Puede deducir de esos dos datos la dirección de la corriente?",
      "modelo": "No. La velocidad de masa pondera más las partículas pesadas. Falta conocer el movimiento relativo de las cargas positivas y negativas, que podría darse en distintas direcciones.",
      "widget": figuraFisicaEspecializada("magnetohidrodinamica")
    },
    {
      "id": "induccion",
      "actividades": actividadesFisicas["magnetohidrodinamica"]["induccion"],
      "title": "Dos relojes para el campo",
      "idea": "Para un fluido con difusividad magnética uniforme ηₘ, el tiempo de arrastre sobre una longitud L es L/U, con U la rapidez característica. El tiempo de difusión es L²/ηₘ. El número de Reynolds magnético Rₘ es el cociente segundo/primero, es decir, UL/ηₘ.",
      "pregunta": "Una mancha de campo magnético se transporta con un líquido y también se difumina. Si el transporte tarda un segundo y la difusión cien, ¿qué efecto domina durante el primer segundo?",
      "opciones": [
        "El transporte.",
        "La difusión."
      ],
      "diagnostico": "El proceso de menor tiempo característico actúa apreciablemente antes.",
      "pasos": [
        "Con U=2 m/s, L=3 m y ηₘ=0,06 m²/s salen 1,5 s de arrastre y 150 s de difusión. Su cociente vale 100.",
        "Un Rₘ grande permite aproximar el campo como arrastrado por el fluido en esa escala y durante ese movimiento. A menor escala podría fallar esa aproximación."
      ],
      "practica": "Al pasar de L=3 m a L=0,03 m manteniendo U y ηₘ del ejemplo, ¿qué Rₘ obtienes y qué cambia?",
      "respuesta": "Rₘ=1.",
      "solucion": "Los tiempos son ahora comparables. No basta despreciar la difusión.",
      "reto": "Un vórtice necesita 5 s para recorrer su propio diámetro y el campo tarda 0,25 s en difundirse esa distancia. ¿Se conservaría aproximadamente el dibujo del campo en una fotografía tomada tras una vuelta del fluido?",
      "modelo": "Es poco probable bajo esas escalas. El cociente es 0,25/5=0,05, de modo que el campo se difunde bastante antes del tiempo de transporte."
    },
    {
      "id": "flujo",
      "actividades": actividadesFisicas["magnetohidrodinamica"]["flujo"],
      "title": "Seguir una superficie móvil",
      "idea": "El flujo magnético es la integral del componente normal de B sobre un área. Para B uniforme y perpendicular se reduce a Φ=BA. En MHD ideal se conserva Φ a través de una superficie cuyo borde acompaña al fluido.",
      "pregunta": "Un aro material de fluido conductor se estrecha. En el límite ideal, ¿tiene que mantenerse constante el campo en cada punto?",
      "opciones": [
        "No, lo conservado es el flujo a través del aro móvil.",
        "Sí, cada partícula lleva consigo un valor fijo de B."
      ],
      "diagnostico": "Un mismo flujo puede repartirse sobre áreas diferentes.",
      "pasos": [
        "Una sección material de 12 m² atraviesa un campo uniforme normal de 2 mT. El flujo vale 24 mWb. Si la sección disminuye a 8 m² y conserva las mismas condiciones geométricas, B sube a 3 mT.",
        "La superficie debe moverse con el fluido. En un detector fijo, o si hay difusión apreciable, no se puede imponer esa misma conservación."
      ],
      "practica": "El área móvil duplica su valor; el campo sigue normal y uniforme. ¿Qué ocurre con su magnitud en el límite ideal?",
      "respuesta": "Se reduce a la mitad.",
      "solucion": "El producto BA permanece constante.",
      "reto": "Un observador ve que el área de un parche móvil se duplica y que su flujo se conserva. Afirma que la magnitud de B debe haberse reducido a la mitad. ¿Qué geometría falta conocer?",
      "modelo": "El flujo determina el campo normal medio, que sí se reduce a la mitad. Si el campo cambia de inclinación o deja de ser uniforme, su magnitud local no queda fijada."
    },
    {
      "id": "presion",
      "title": "Quién soporta la presión",
      "idea": "La presión magnética B²/(2μ₀), con μ₀ la permeabilidad del vacío, tiene unidades de pascal. En una frontera plana estática con campos tangentes rectos y sin otras fuerzas, la presión térmica más la magnética debe coincidir a ambos lados.",
      "pregunta": "Compara dos regiones con igual presión térmica y campos uniformes B y 2B. ¿En cuál es mayor la densidad de energía magnética?",
      "opciones": [
        "En la segunda, por un factor cuatro.",
        "En la segunda, por un factor dos."
      ],
      "diagnostico": "La densidad de energía es cuadrática en B.",
      "pasos": [
        "Supón que el lado izquierdo tiene 7 Pa térmicos y 2 Pa magnéticos. La suma vale 9 Pa. En el lado derecho el campo aporta 5 Pa.",
        "Para el equilibrio hacen falta 4 Pa térmicos a la derecha. Si las líneas son curvas también interviene la tensión magnética; no basta con tratar el campo como una presión escalar en todos los casos."
      ],
      calculo: {"answer": 3},
      "practica": "En una región p térmica=6 Pa y p magnética=2 Pa, ¿cuál es β, la razón térmica/magnética?",
      "respuesta": "3.",
      "solucion": "Divide presiones en las mismas unidades. Un valor mayor que uno indica mayor presión térmica en esa región.",
      "reto": "A un lado de una frontera recta hay 6 Pa térmicos y 3 Pa magnéticos. En el otro lado se duplica la magnitud del campo respecto al primero. ¿Puede equilibrarse solo ajustando allí una presión térmica no negativa?",
      "modelo": "No bajo las hipótesis indicadas. La presión magnética sería ya de 12 Pa, mayor que los 9 Pa totales del primer lado."
    },
    {
      "id": "alfven",
      "title": "Una perturbación que viaja por el campo",
      "idea": "Una onda de Alfvén de pequeña amplitud transmite una perturbación transversal a lo largo de un campo. En un plasma uniforme ideal su rapidez respecto al fluido es vₐ=B/√(μ₀ρ). Se distingue de la rapidez con que el propio plasma pasa por una sonda.",
      "pregunta": "Dos regiones tienen igual campo y densidades de masa ρ y 4ρ. ¿En cuál viaja más deprisa una onda de Alfvén ideal paralela al campo?",
      "opciones": [
        "En la menos densa.",
        "En la más densa."
      ],
      "diagnostico": "El campo proporciona la fuerza restauradora y una mayor densidad aporta más inercia.",
      "pasos": [
        "Si el campo se mantiene y ρ se cuadruplica, la raíz del denominador se duplica. Una onda de 80 km/s en la primera región tendría 40 km/s en la segunda.",
        "Cuando plasma y onda avanzan por la misma línea a velocidades no relativistas respecto a los marcos indicados, se suman sus velocidades con signo. Un detector fijo puede medir 140 km/s aunque la onda solo avance a 40 km/s respecto a un flujo de 100 km/s."
      ],
      "practica": "La onda de 40 km/s viaja contra un flujo de 100 km/s. ¿En qué sentido y con qué rapidez la ve un detector fijo?",
      "respuesta": "En el sentido del flujo, a 60 km/s.",
      "solucion": "Tomando el flujo como positivo, 100−40=60.",
      "reto": "Una sonda registra pasar un frente a 110 km/s hacia el este. El plasma circula a 90 km/s al este. ¿Basta la velocidad para identificar una onda de Alfvén?",
      "modelo": "La rapidez relativa es 20 km/s al este. Hacen falta además la dirección y magnitud del campo, la densidad y la polarización de la perturbación para contrastar la interpretación."
    }
  ]
});
