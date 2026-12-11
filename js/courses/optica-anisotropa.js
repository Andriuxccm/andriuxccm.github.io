import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuras} from '../topics/figuras-modelos-fisicos.js';

const course = cursoRama({
  "id": "optica-anisotropa",
  "title": "Óptica anisótropa y birrefringencia",
  "cover": "waveoptics",
  "tagline": "Una misma lámina puede retrasar de forma distinta dos polarizaciones.",
  "description": "Descompón el campo eléctrico en dos ejes y sigue sus fases hasta la salida. Estudia cómo distinguir cambios de orientación, elipticidad e intensidad.",
  "lessons": [
    {
      "id": "ejes",
      "title": "Los ejes propios del cristal",
      "idea": "La polarización indica cómo oscila el campo eléctrico. Para la propagación considerada, los dos ejes propios lineales son direcciones que atraviesan la lámina sin mezclarse. Cada modo tiene un índice de refracción n y velocidad de fase c/n.",
      "pregunta": "Una onda entra polarizada exactamente sobre un eje propio de una lámina ideal. ¿Se reparte por igual entre los dos ejes?",
      "opciones": [
        "No, solo tiene componente sobre uno.",
        "Sí, cualquier lámina divide en dos partes iguales."
      ],
      "diagnostico": "La descomposición depende de la dirección del campo incidente.",
      "pasos": [
        "Si los índices son 1,50 y 1,60, el primer eje es el rápido porque su velocidad de fase es mayor.",
        "Una entrada a 45° tiene componentes iguales sobre ejes perpendiculares. En ausencia de absorción y reflejos, cada una lleva la mitad de la intensidad en el modelo de lámina ideal."
      ],
      "practica": "¿Qué ocurre con la polarización lineal incidente sobre el eje lento?",
      "respuesta": "Sigue lineal sobre ese eje.",
      "solucion": "Puede cambiar su fase absoluta sin aparecer una segunda componente.",
      "reto": "Dos haces lineales idénticos entran por separado sobre cada eje propio. A la salida ambos conservan su dirección inicial. ¿Demuestra esa prueba que el cristal es isótropo?",
      "modelo": "No. Los ejes propios conservan precisamente esas polarizaciones. Una superposición de ambos ejes permite comparar las fases acumuladas.",
      "widget": figuras['optica-anisotropa']
    },
    {
      "id": "fase",
      "actividades": actividadesFisicas["optica-anisotropa"]["fase"],
      "title": "Cuánto retrasa cada eje",
      "idea": "La diferencia de camino óptico es Δn·d, con Δn=n lento−n rápido y d el espesor. La diferencia de fase δ=2πΔn d/λ₀ se expresa en radianes. λ₀ es la longitud de onda en vacío.",
      "pregunta": "Si aumenta el espesor de una lámina uniforme sin cambiar material ni longitud de onda, ¿crece su retardo de fase sin reducirlo módulo una vuelta?",
      "opciones": [
        "Sí, proporcionalmente al espesor.",
        "No, el retardo depende solo del material."
      ],
      "diagnostico": "Los dos modos acumulan diferencia a medida que recorren distancia.",
      "pasos": [
        "Para λ₀=600 nm, Δn=0,01 y d=15 µm, el camino diferencial es 0,15 µm, es decir, 150 nm.",
        "El cociente 150/600 vale 1/4: el desfase equivale a un cuarto de vuelta o π/2."
      ],
      calculo: {"answer": 12.5, "unit": "µm"},
      "practica": "¿Qué espesor mínimo da media vuelta si λ₀=500 nm y Δn=0,02?",
      "respuesta": "12,5 µm.",
      "solucion": "La diferencia buscada es 250 nm. Dividir por 0,02 da 12 500 nm.",
      "reto": "Una lámina de 50 µm tiene índices 1,500 y 1,506 a 600 nm. ¿Qué desfase produce?",
      "modelo": "La diferencia de camino es 0,006·50 µm=0,30 µm. Es media longitud de onda en vacío, por tanto δ=π."
    },
    {
      "id": "cuarto",
      "title": "Hacer girar la punta del campo",
      "idea": "Con igual amplitud y desfase de un cuarto de período, las coordenadas del campo son proporcionales a cos ωt y sen ωt. Su suma de cuadrados es constante: aparece polarización circular.",
      "pregunta": "Dos oscilaciones perpendiculares de igual amplitud y en fase describen ¿una recta o una circunferencia?",
      "opciones": [
        "Una recta.",
        "Una circunferencia."
      ],
      "diagnostico": "Las dos componentes llegan juntas a su máximo.",
      "pasos": [
        "Mira cuatro instantes separados por un cuarto de período: el extremo pasa por derecha, arriba, izquierda y abajo para ese convenio de signo.",
        "Si las amplitudes son distintas pero el desfase sigue siendo π/2, el recorrido es una elipse. Por eso se orienta a 45° una entrada lineal para obtener amplitudes iguales."
      ],
      "practica": "Una entrada se orienta a 30° del eje rápido. ¿Una lámina de cuarto de onda da salida circular?",
      "respuesta": "No, en general da elíptica.",
      "solucion": "Las proyecciones proporcionales a cos 30° y sen 30° son distintas.",
      "reto": "Una persona gira una lámina de cuarto de onda hasta alinear un eje con el campo lineal incidente. Predice que el haz saldrá circular. ¿Qué observará idealmente?",
      "modelo": "Seguirá lineal porque solo se excita un modo. Sin otra componente no se manifiesta un retardo relativo en la trayectoria del campo."
    },
    {
      "id": "media",
      "actividades": actividadesFisicas["optica-anisotropa"]["media"],
      "title": "Rotar una polarización lineal",
      "idea": "Una lámina de media onda introduce δ=π. En los ejes de la lámina transforma una dirección (cos θ, sen θ) en (cos θ,−sen θ), salvo una fase global. Geométricamente refleja la dirección de polarización respecto del eje rápido.",
      "pregunta": "Si una lámina cambia el signo relativo de una de dos componentes lineales, ¿se pierde necesariamente intensidad?",
      "opciones": [
        "No, cambiar un signo conserva la amplitud cuadrática.",
        "Sí, una componente se hace negativa y deja de aportar."
      ],
      "diagnostico": "La intensidad depende de cuadrados, no del signo aislado.",
      "pasos": [
        "Si el campo inicial está a 30° respecto del eje rápido, sale a −30° respecto de él. El ángulo de rotación respecto al laboratorio es −60° en ese caso.",
        "En coordenadas del laboratorio, con eje rápido a α y dirección de entrada β, la salida está a 2α−β módulo 180°."
      ],
      "practica": "Entrada a 10° y eje rápido a 35°. ¿Qué dirección lineal sale?",
      "respuesta": "60°.",
      "solucion": "2·35°−10°=60°.",
      "reto": "Una entrada horizontal debe salir a 70° en una lámina ideal de media onda. Da una orientación adecuada del eje rápido y explica si determina una polarización distinta añadirle 90°.",
      "modelo": "Un eje a 35° sirve. Sumándole 90° la dirección calculada aumenta 180°, la misma recta de polarización."
    },
    {
      "id": "analizador",
      "actividades": actividadesFisicas["optica-anisotropa"]["analizador"],
      "title": "Medir sin conocer el orden del retardo",
      "idea": "Entre polarizadores cruzados, una lámina ideal cuyos ejes están a 45° de la entrada deja una fracción sin²(δ/2) de la intensidad ya polarizada. Solo se mide una proyección al cuadrado.",
      "pregunta": "Dos láminas dan la misma polarización de salida a una longitud de onda. ¿Tienen forzosamente el mismo espesor?",
      "opciones": [
        "No.",
        "Sí, la salida revela el espesor sin ambigüedad."
      ],
      "diagnostico": "Una vuelta completa de fase relativa reproduce el mismo estado.",
      "pasos": [
        "Para δ=π, toda la intensidad pasa el segundo polarizador. Para δ=2π se recupera la dirección inicial y el segundo la bloquea.",
        "Un mismo resultado corresponde a varios valores de δ. Medir a otras longitudes de onda y conocer la dispersión de Δn ayuda a identificar el espesor."
      ],
      "practica": "¿Qué fracción pasa si δ=π/2 y los ejes están a 45°?",
      "respuesta": "La mitad.",
      "solucion": "sin²(π/4)=1/2.",
      "reto": "En la misma geometría se mide transmisión perfecta a 500 nm y también a otra longitud de onda. ¿Por qué una medición aislada a 500 nm no distingue media onda de tres medias ondas?",
      "modelo": "En ambos casos δ es un múltiplo impar de π y sin²(δ/2)=1. La segunda longitud de onda aporta una restricción adicional si se conoce Δn allí."
    },
    {
      "id": "contrastar-mediciones",
      "title": "Distinguir retardos separados por una vuelta",
      "idea": "Un medidor de fase puede devolver solo la fracción de vuelta sobrante. Una lectura de 0,25 vueltas puede proceder de 0,25, 1,25 o más vueltas completas de retraso acumulado.",
      "pregunta": "Un medidor muestra un cuarto de vuelta. ¿Puedes deducir un único espesor si conoces la longitud de onda y la diferencia de índices?",
      "opciones": [
        "Todavía hace falta saber cuántas vueltas enteras se acumularon.",
        "Sí, siempre corresponde al espesor más pequeño posible."
      ],
      "diagnostico": "Una vuelta completa reproduce la misma fase relativa a la salida.",
      "pasos": [
        "Con incidencia normal, el número total de vueltas es N=d·Δn/λ. d es el espesor, Δn la diferencia positiva de índices y λ la longitud de onda en el vacío. Usa las mismas unidades para d y λ.",
        "Para λ=600 nm y Δn=0,010, una vuelta completa requiere 600/0,010=60 000 nm=60 µm. Una lectura de 0,25 equivale a posibles espesores de 15, 75, 135 µm y así sucesivamente.",
        "Una medida independiente sitúa el espesor entre 70 y 80 µm. Solo el candidato de 75 µm cabe en ese intervalo. Si el intervalo fuera de 10 a 80 µm, quedarían dos posibilidades."
      ],
      "actividades": [
        {
          "type": "numeric",
          "title": "Contrasta el cálculo",
          "prompt": "Con λ=500 nm y Δn=0,020 una vuelta equivale a 25 µm. La lectura es media vuelta y el espesor está entre 30 y 40 µm. ¿Cuál es el espesor en µm?",
          "answer": 37.5,
          "wrong": [
            {
              "v": 12.5,
              "why": "Ese espesor da la lectura correcta, pero queda fuera del intervalo medido."
            }
          ],
          "explain": "La media vuelta mínima son 12,5 µm. Añade 25 µm para obtener 37,5 µm."
        }
      ],
      "practica": "Si cambias la longitud de onda para resolver la ambigüedad, ¿qué propiedad del cristal tienes que volver a comprobar?",
      "respuesta": "La diferencia de índices a la nueva longitud de onda.",
      "solucion": "La dispersión puede cambiar Δn. Recalcula la predicción de cada espesor con el valor adecuado y comprueba si el instrumento distingue las lecturas resultantes.",
      "reto": "Dos espesores posibles son 10 y 50 µm. Con la misma orientación, a otra longitud de onda cada vuelta corresponde a 30 µm. El medidor devuelve 0,66 ±0,03 vueltas dentro de la primera vuelta. ¿Qué candidato concuerda?",
      "modelo": "Con 10 µm salen 10/30≈0,33 vueltas. Con 50 µm salen 50/30≈1,67, que dejan 0,67 al quitar una vuelta. Solo la segunda lectura cae entre 0,63 y 0,69."
    }
  ],
  "subject": "physics"
});

course.examen.push({
  "leccion": "fase",
  "pregunta": "A incidencia normal, una lámina presenta una diferencia de índices de 0,03. Para luz de longitud de onda en el vacío de 600 nm, ¿qué espesor mínimo positivo produce media vuelta de desfase?",
  "respuesta": 10,
  "unidad": "µm",
  "solucion": "Media vuelta equivale a 300 nm de diferencia de camino óptico. El espesor es 300 nm/0,03=10 000 nm=10 µm.",
  "variante": "Cálculo",
  "tol": 1e-06
});

export default course;
