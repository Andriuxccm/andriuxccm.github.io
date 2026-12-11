import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraModelosFisicos} from '../topics/figura-modelos-fisicos.js';

export default cursoRama({
  "id": "teoria-calorico",
  "title": "Teoría del calórico y balance de energía",
  "subject": "physics",
  "cover": "heat",
  "tagline": "Qué experimentos admiten varias explicaciones y cuáles distinguen un calor conservado de una transferencia de energía.",
  "description": "Empieza con dos cuerpos a distinta temperatura dentro de un recipiente aislado. Usa mezclas, fusiones y trabajo mecánico para poner a prueba la hipótesis histórica de un fluido térmico conservado. Las unidades y los ejemplos numéricos son actuales.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "mezcla",
      "actividades": actividadesFisicas["teoria-calorico"]["mezcla"],
      "title": "Una predicción que dos modelos comparten",
      "idea": "La teoría histórica del calórico representó el calor como una sustancia que podía pasar de un cuerpo a otro. La termodinámica actual llama calor a la energía transferida debido a una diferencia de temperatura. En una mezcla aislada sin trabajo, ambas descripciones pueden reproducir el mismo balance experimental.",
      "pregunta": "Dos cuerpos idénticos a 20 °C y 60 °C se mezclan térmicamente en un recipiente aislado, sin cambios de fase. ¿Puede el valor final de 40 °C distinguir por sí solo dos teorías que predicen ese mismo equilibrio?",
      "opciones": [
        "No. Hace falta una observación en la que discrepen.",
        "Sí. Cualquier acierto identifica el mecanismo verdadero."
      ],
      "diagnostico": "Teorías diferentes pueden compartir un balance en unas condiciones limitadas.",
      "pasos": [
        "La capacidad térmica C relaciona energía recibida con aumento de temperatura, Q=CΔT, si C se mantiene constante. Si el primer cuerpo tiene C=100 J/K y el segundo 300 J/K, cada grado del segundo implica tres veces más energía.",
        "Para temperaturas iniciales 20 y 60 °C, igualamos 100(T−20)=300(60−T). Resulta T=50 °C. Comprobación: el frío gana y el caliente pierde 3000 J."
      ],
      calculo: {"answer": 8000, "unit": "J"},
      "practica": "Una pieza de capacidad 400 J/K se enfría de 70 a 50 °C. ¿Cuánto recibe el otro cuerpo si el recipiente ideal no almacena energía?",
      "respuesta": "8000 J.",
      "solucion": "Usa la magnitud de la caída en kelvin. La energía ganada por el otro cuerpo iguala la perdida.",
      "reto": "Dos líquidos a 10 °C y 50 °C terminan a 20 °C. En una mezcla aislada ideal sin reacción ni fase nueva, ¿qué relación hay entre la capacidad térmica inicial del frío y la del caliente?",
      "modelo": "El frío gana 10 grados y el caliente pierde 30. Para igual energía en ambos sentidos, C fría/C caliente=3, suponiendo capacidades constantes.",
      "widget": figuraModelosFisicos("teoria-calorico")
    },
    {
      "id": "fase",
      "actividades": actividadesFisicas["teoria-calorico"]["fase"],
      "title": "Gastar energía sin subir el termómetro",
      "idea": "El calor latente específico de fusión L mide la energía transferida por unidad de masa que cambia de sólido a líquido en esas condiciones. Para masa m fundida, Q=mL. Esta medida fue importante para distinguir cantidad transferida y temperatura.",
      "pregunta": "Hielo y agua coexisten en equilibrio a la temperatura de fusión a presión fija. Si entra energía lentamente mientras queda hielo, ¿tiene que subir enseguida la temperatura?",
      "opciones": [
        "No, puede fundirse más hielo a temperatura constante.",
        "Sí, toda entrada de energía aumenta la temperatura."
      ],
      "diagnostico": "El termómetro no mide directamente la energía del cambio de fase.",
      "pasos": [
        "Con L≈334 kJ/kg para el agua cerca de presión atmosférica, fundir 0,10 kg de hielo ya a 0 °C requiere unos 33,4 kJ. Calentar después ese líquido 10 K con c≈4,18 kJ/(kg·K) requiere otros 4,18 kJ.",
        "El mismo aporte produce efectos distintos según el estado inicial. La meseta térmica es compatible con modelos que difieren sobre la naturaleza del calor: mide una relación experimental específica."
      ],
      calculo: {"answer": 0.05, "unit": "kg"},
      "practica": "Dispones de 16,7 kJ para una mezcla de hielo y agua a 0 °C, con al menos 0,10 kg de hielo presente. ¿Cuánto hielo se funde idealmente?",
      "respuesta": "0,050 kg.",
      "solucion": "Divide 16,7 kJ por 334 kJ/kg. La cantidad disponible permite mantener ambas fases.",
      "reto": "En una mezcla a 0 °C quedan solo 0,020 kg de hielo. Se entregan 10 kJ sin pérdidas. ¿Puede afirmarse que se funden 0,030 kg y que el termómetro sigue en 0 °C?",
      "modelo": "Solo había 0,020 kg. Fundirlos consume unos 6,68 kJ y sobran 3,32 kJ para calentar el líquido. El aumento exacto de temperatura requiere la capacidad térmica total."
    },
    {
      "id": "trabajo",
      "actividades": actividadesFisicas["teoria-calorico"]["trabajo"],
      "title": "Hacer subir el termómetro sin calentar desde fuera",
      "idea": "Los experimentos de Joule cuantificaron la relación entre trabajo y calentamiento. En convención de trabajo hecho sobre el sistema, ΔU=Q+W sobre. U es energía interna. Un sistema adiabático tiene Q=0, y aun así puede tener ΔU distinta de cero.",
      "pregunta": "Un recipiente rígido aislado térmicamente recibe trabajo mediante un eje que remueve el líquido. ¿Puede subir la temperatura?",
      "opciones": [
        "Sí, si se disipa trabajo dentro.",
        "No, el aislamiento mantiene fija la temperatura."
      ],
      "diagnostico": "El aislamiento impide transferencia de calor por la frontera; permite que entre energía como trabajo.",
      "pasos": [
        "Unas pesas pierden 2100 J de energía potencial. Si llegan 2000 J al líquido y el calorímetro y su capacidad térmica conjunta es 1000 J/K, subirán aproximadamente 2 K.",
        "Los 100 J restantes requieren otra cuenta, por ejemplo rozamiento exterior. No se debe equiparar sin más la caída de las pesas al aumento de energía interna del contenido."
      ],
      "practica": "En un ensayo entran 900 J como trabajo y salen 100 J como calor. ¿Cuál es ΔU?",
      "respuesta": "+800 J.",
      "solucion": "Q=−100 J y W sobre=+900 J. La energía interna aumenta.",
      "reto": "Una muestra aislada empieza y acaba en reposo tras agitarla. Su energía interna aumenta 450 J. Alguien registra «entraron 450 J como calor». ¿Qué corregirías si la única interacción fue el eje?",
      "modelo": "Por aislamiento Q=0. Los 450 J entraron como trabajo sobre la muestra. «Calor» describe un tipo de transferencia y no toda subida de temperatura."
    },
    {
      "id": "motor",
      "title": "Un ciclo que permite cerrar las cuentas",
      "idea": "En el marco del calórico, Carnot estudió el trabajo que podía obtenerse al pasar calor de un foco caliente a otro frío. La termodinámica conserva energía y permite que entre más calor del que sale del motor. El límite reversible de eficiencia es 1−T fría/T caliente con temperaturas absolutas.",
      "pregunta": "Un motor vuelve exactamente a su estado inicial después de un ciclo. ¿Cuál es el cambio de energía interna del fluido de trabajo durante el ciclo completo?",
      "opciones": [
        "Cero.",
        "El trabajo que entrega."
      ],
      "diagnostico": "La energía interna es función de estado. Sin cambio de estado neto vuelve al mismo valor.",
      "pasos": [
        "Un motor recibe 500 J y cede 350 J por ciclo. Entonces salen 150 J de trabajo y la eficiencia es 150/500=0,30 si no hay más intercambios.",
        "Con focos a 600 K y 300 K el límite reversible es 0,50. El 30 % es inferior al límite. Los balances de energía y de rendimiento responden preguntas diferentes."
      ],
      "practica": "Un motor entre 450 K y 300 K dice entregar 120 J por cada 300 J recibidos. ¿Respeta el límite reversible?",
      "respuesta": "No.",
      "solucion": "Su eficiencia sería 0,40 y el máximo para esos focos es 1−300/450=1/3.",
      "reto": "Un motor cíclico recibe 400 J de un foco a 500 K y expulsa 200 J a otro a 400 K. No hay más intercambios. ¿Qué dice el balance y qué dice el límite de los focos?",
      "modelo": "El balance daría 200 J de trabajo, eficiencia 0,5. El máximo reversible es 0,2. Los números cuadran en energía, pero no describen un motor posible entre solo esos dos focos."
    },
    {
      "id": "contraste",
      "title": "Diseñar una prueba discriminante",
      "idea": "Para comparar una contabilidad de energía y una hipótesis de cantidad térmica conservada hay que medir el trabajo, la temperatura, las transformaciones y lo que cruza la frontera. Un ensayo en blanco permite estimar efectos de fondo en condiciones comparables.",
      "pregunta": "Un calorímetro pierde energía lentamente al ambiente. ¿Se resuelve ese sesgo repitiendo el mismo ensayo muchas veces y promediándolo?",
      "opciones": [
        "No necesariamente.",
        "Sí, todo error se cancela al promediar."
      ],
      "diagnostico": "La pérdida sistemática puede repetirse en el mismo sentido en cada ensayo.",
      "pasos": [
        "En 5 min se aportan 3000 J de trabajo medido. El aumento observado CΔT equivale a 2700 J. Una calibración independiente a igual perfil de temperatura indica pérdidas de 250±80 J.",
        "La diferencia restante es 50 J, menor que los 80 J de incertidumbre de esa corrección. La discrepancia no basta para rechazar el balance energético; falta incluir las otras incertidumbres antes de dar una cota final."
      ],
      "practica": "¿Por qué un ensayo en blanco a temperatura ambiente constante puede subestimar la pérdida durante un ensayo mucho más caliente?",
      "respuesta": "Porque la pérdida puede depender de la diferencia de temperaturas con el ambiente.",
      "solucion": "Se necesitan condiciones comparables o un modelo comprobado del intercambio durante el ensayo.",
      "reto": "Un informe concluye «la energía no se conserva» porque el calentamiento medido equivale a 840±20 J tras perder unas pesas 1000±10 J. No se midieron ni rozamiento de los rodamientos ni calentamiento del recipiente. ¿Qué inferencia es sólida?",
      "modelo": "La parte rastreada en la muestra es menor que el trabajo disponible. El balance no está cerrado sobre todos los componentes y fronteras; los datos solos no distinguen pérdidas exteriores, calentamiento del aparato y otros términos."
    }
  ]
});
