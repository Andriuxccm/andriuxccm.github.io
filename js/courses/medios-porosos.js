import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuras} from '../topics/figuras-modelos-fisicos.js';

const course = cursoRama({
  "id": "medios-porosos",
  "title": "Flujo en medios porosos",
  "cover": "fluids",
  "tagline": "Qué controla la rapidez del agua en los espacios entre granos.",
  "description": "Del volumen de poros al flujo entre dos depósitos. Estudia la carga hidráulica, las capas en serie o en paralelo y cómo detectar una inferencia insuficiente.",
  "lessons": [
    {
      "id": "poros",
      "actividades": actividadesFisicas["medios-porosos"]["poros"],
      "title": "Huecos que sí se comunican",
      "idea": "La porosidad total n es el volumen de huecos dividido entre el volumen total. Para comparar velocidades de transporte se usa una porosidad efectiva nₑ de poros que participan en el flujo considerado.",
      "pregunta": "Una roca contiene muchas burbujas cerradas. ¿Asegura eso que el agua la atraviese con facilidad?",
      "opciones": [
        "No, hacen falta conexiones.",
        "Sí, basta con tener huecos."
      ],
      "diagnostico": "El volumen vacío total y el espacio conectado que transporta agua son propiedades distintas.",
      "pasos": [
        "Una muestra ocupa 200 cm³ y contiene 50 cm³ de huecos, de los que 30 participan en el flujo. Entonces n=0,25 y nₑ=0,15.",
        "Son fracciones sin unidades. El tamaño de las conexiones y su tortuosidad también influyen en la facilidad para transmitir agua."
      ],
      calculo: {"answer": 16, "unit": "cm³"},
      "practica": "Una muestra de 80 cm³ tiene porosidad 0,20. ¿Cuánto volumen vacío contiene?",
      "respuesta": "16 cm³.",
      "solucion": "Multiplica la fracción por el volumen total.",
      "reto": "Dos materiales tienen la misma porosidad total. Uno contiene poros estrechos conectados y el otro cavidades aisladas. ¿Se deduce la misma conductividad hidráulica?",
      "modelo": "No. La conductividad depende de los caminos conectados, de sus tamaños y del fluido. La igualdad de volumen vacío no determina el flujo.",
      "widget": figuras['medios-porosos']
    },
    {
      "id": "carga",
      "actividades": actividadesFisicas["medios-porosos"]["carga"],
      "title": "¿Puede subir el agua?",
      "idea": "Para agua de densidad constante y flujo lento, la carga es H=z+p/(ρg). z es elevación, p presión respecto a una referencia común, ρ densidad y g aceleración de la gravedad. Cada término tiene unidades de longitud.",
      "pregunta": "En un tubo que atraviesa arena, ¿puede el agua fluir hacia una cota más alta?",
      "opciones": [
        "Sí, si la caída de presión compensa el ascenso.",
        "No, siempre va hacia menor altitud."
      ],
      "diagnostico": "El flujo responde a la carga hidráulica total.",
      "pasos": [
        "En A, z=2 m y la carga de presión es 5 m, por lo que H=7 m. En B, z=4 m y carga de presión 1 m, por lo que H=5 m.",
        "El agua puede ir de A a B aun subiendo dos metros de cota. Lo que desciende son los dos metros de carga total."
      ],
      "practica": "Si dos puntos tienen distinta presión y la misma H, ¿hay gradiente de carga entre sus extremos?",
      "respuesta": "No en promedio entre esos extremos.",
      "solucion": "La diferencia de cota compensa la contribución de presión.",
      "reto": "A está a cota 9 m con carga de presión 1 m y B a cota 7 m con carga de presión 4 m. En una columna uniforme unidimensional, ¿en qué sentido sería el flujo?",
      "modelo": "H en A vale 10 m y en B vale 11 m. El flujo va de B hacia A, desde mayor a menor carga."
    },
    {
      "id": "darcy",
      "title": "Área total frente a área de flujo",
      "idea": "En régimen saturado laminar, el flujo de Darcy q=Q/A=−K dH/dx. K es conductividad hidráulica, con unidades de longitud/tiempo. La velocidad lineal media de transporte se estima como q/nₑ.",
      "pregunta": "El caudal Q atraviesa una sección total A. ¿Es Q/A la rapidez media del agua dentro de los poros efectivos?",
      "opciones": [
        "En general es menor que esa rapidez.",
        "Sí, se divide entre todo el material para hallar la rapidez local."
      ],
      "diagnostico": "El agua no atraviesa la parte sólida de la sección.",
      "pasos": [
        "Una caída de carga de 2 m en 100 m da gradiente de magnitud 0,02. Para K=5 m/día, q=0,10 m/día.",
        "Con nₑ=0,25, la velocidad de transporte es 0,40 m/día. Multiplicar q por el área, por ejemplo 3 m², da caudal 0,30 m³/día."
      ],
      calculo: {"answer": 0.3, "unit": "m/día"},
      "practica": "Si q=0,06 m/día y nₑ=0,20, ¿qué velocidad lineal media se estima?",
      "respuesta": "0,30 m/día.",
      "solucion": "El caudal por área total se divide entre la fracción que conduce.",
      "reto": "Un informe calcula velocidad de viaje de 0,1 m/día usando solo Q/A. ¿Puedes determinar el tiempo de viaje de una marca de agua para 10 m sin ningún otro dato?",
      "modelo": "No. Falta, entre otros supuestos de transporte, la porosidad efectiva para pasar del flujo de Darcy a la velocidad lineal. Si nₑ=0,25 y el flujo es uniforme, serían 25 días, no 100."
    },
    {
      "id": "capas",
      "actividades": actividadesFisicas["medios-porosos"]["capas"],
      "title": "La dirección cambia el resultado",
      "idea": "En serie, con igual sección y sin acumulación, se conserva q y se suman las pérdidas qLᵢ/Kᵢ. En paralelo bajo igual gradiente, se suman caudales ponderados por área.",
      "pregunta": "Dos capas de igual espesor, una muy conductora y otra poco conductora, están en serie. ¿Tienen siempre igual pérdida de carga?",
      "opciones": [
        "No, aunque tengan igual caudal estacionario.",
        "Sí, el mismo espesor obliga a igual pérdida."
      ],
      "diagnostico": "La capa de menor K necesita más gradiente para transportar el mismo flujo.",
      "pasos": [
        "Dos capas de igual espesor con K=1 y 9 m/día en serie tienen K efectiva 2/(1/1+1/9)=1,8 m/día.",
        "Con áreas iguales en paralelo, K efectiva es (1+9)/2=5 m/día. La orientación del flujo cambia cuál promedio corresponde."
      ],
      "practica": "Si una de dos capas en serie se vuelve casi impermeable, ¿qué pasa con K efectiva?",
      "respuesta": "Tiende a cero.",
      "solucion": "La resistencia L/K de esa capa domina.",
      "reto": "Dos estratos de igual sección están en serie. El primero mide 1 m con K=2 m/día y el segundo 3 m con K=6 m/día. Si la caída total de carga es 1 m, ¿qué q y pérdidas se esperan?",
      "modelo": "Cada resistencia L/K vale 0,5 días. La total es 1 día, de modo que q=1 m/día y cada estrato pierde 0,5 m de carga."
    },
    {
      "id": "inversa",
      "title": "Qué datos separan las hipótesis",
      "idea": "La relación estacionaria Q=KAΔH/L reúne material, geometría y carga. Con las dimensiones conocidas, K=QL/(AΔH). El valor puede comprobarse repitiendo el ensayo con otras cargas.",
      "pregunta": "Mides Q y la diferencia de carga en un solo ensayo. ¿Puedes distinguir sin conocer la geometría un material grueso muy conductor de otro delgado menos conductor?",
      "opciones": [
        "No.",
        "Sí, el caudal revela K por sí solo."
      ],
      "diagnostico": "En una columna uniforme también intervienen el área y la longitud.",
      "pasos": [
        "Una columna de 2 m con A=0,1 m² deja pasar 0,03 m³/día para ΔH=0,2 m. Despejando sale K=3 m/día.",
        "Si la caída se duplica y todo sigue en régimen lineal, esperamos Q=0,06 m³/día. Desviarse sistemáticamente sugiere revisar saturación, pérdidas externas, régimen y medición."
      ],
      "practica": "¿Basta estimar K con flujo de agua para afirmar la misma K usando otro fluido?",
      "respuesta": "No.",
      "solucion": "La conductividad hidráulica depende también de densidad y viscosidad. La permeabilidad intrínseca describe el medio poroso.",
      "reto": "En una columna saturada y uniforme, duplicar ΔH multiplica Q por cuatro de forma repetible a temperatura fija. ¿Una única K constante describe los dos ensayos?",
      "modelo": "No con la geometría fija y las diferencias medidas en la muestra: Q/ΔH cambia por un factor dos. Hay que contrastar hipótesis físicas y posibles errores antes de atribuir una causa concreta."
    },
    {
      "id": "contrastar-mediciones",
      "title": "Contrastar una ley de flujo con mediciones",
      "idea": "En una muestra uniforme, saturada y horizontal, la ley de Darcy predice que el caudal es proporcional a la diferencia de carga hidráulica. Si mantienes la muestra y el fluido, el cociente entre ambos debería ser constante.",
      "pregunta": "Una columna deja pasar el doble de agua por segundo cuando duplicas la diferencia de carga. ¿Basta una sola comparación para asegurar que la proporcionalidad sirve a cualquier caudal?",
      "opciones": [
        "Solo has comprobado dos condiciones de trabajo.",
        "Sí, ya puedes extrapolar a presiones tan grandes como quieras."
      ],
      "diagnostico": "Un intervalo pequeño de datos puede ser compatible con varias leyes. Los efectos inerciales pueden importar a mayor velocidad.",
      "pasos": [
        "En una columna, las diferencias de carga son 2, 4 y 8 cm. Los caudales medidos son 10, 20 y 32 mL/min, con un margen máximo de 1 mL/min y cargas consideradas exactas.",
        "Las dos primeras lecturas dan un cociente nominal de 5 mL/(min·cm). Desde la segunda, una proporcionalidad exacta predice entre 38 y 42 mL/min para 8 cm. La tercera medida admite de 31 a 33.",
        "Los intervalos están separados. Antes de atribuir la discrepancia a la inercia, comprueba si cambiaron la saturación, la temperatura, la muestra o la calibración del aparato."
      ],
      "actividades": [
        {
          "type": "numeric",
          "title": "Contrasta el cálculo",
          "prompt": "A 3 cm de diferencia de carga, un caudal vale 12 ±1 mL/min. Si Darcy se cumple, ¿cuál es el máximo compatible en mL/min al aumentar la diferencia a 9 cm?",
          "answer": 39.0,
          "wrong": [
            {
              "v": 37.0,
              "why": "También el margen del caudal inicial queda multiplicado por tres."
            }
          ],
          "explain": "El máximo inicial es 13 mL/min. La diferencia de carga se triplica y 3·13=39."
        }
      ],
      "practica": "Alguien propone repetir la medida de 8 cm tras volver a las cargas bajas. ¿Qué información adicional daría ese recorrido?",
      "respuesta": "Permitiría comprobar si una misma carga reproduce el caudal inicial o si la muestra ha cambiado.",
      "solucion": "Si las medidas de ida y vuelta difieren más que sus márgenes, conviene investigar cambios de estado o del montaje.",
      "reto": "Dos columnas de igual material y longitud tienen secciones A y 2A. A la misma diferencia de carga se miden 6 ±1 y 13 ±1 mL/min. ¿Son incompatibles con flujo uniforme de Darcy? ¿Prueban por sí solas que no existen canales preferentes?",
      "modelo": "La proporcionalidad con el área predice entre 10 y 14 mL/min para la segunda a partir de la primera. El intervalo observado de 12 a 14 se solapa. Son compatibles. Un caudal total no indica cómo se reparte el flujo dentro de la sección."
    }
  ],
  "subject": "physics"
});

course.examen.push({
  "leccion": "darcy",
  "pregunta": "Un acuífero saturado tiene sección de 5 m² y longitud de 25 m. La carga hidráulica cae 1 m entre sus extremos. La conductividad es 10 m/día y el flujo es uniforme y laminar. ¿Cuántos metros cúbicos de agua lo atraviesan cada día?",
  "respuesta": 2,
  "unidad": "m³/día",
  "solucion": "La pendiente de carga en valor absoluto es 1/25. El caudal por unidad de área es 10/25=0,4 m/día. Multiplica por 5 m² y obtienes 2 m³/día.",
  "variante": "Cálculo",
  "tol": 1e-06
});

export default course;
