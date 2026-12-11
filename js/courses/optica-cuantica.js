import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';
import {optica_cuantica as grafica} from '../topics/figuras-especialidades.js';

export default cursoRama({
  "id": "optica-cuantica",
  "title": "Óptica cuántica y estadística de fotones",
  "subject": "physics",
  "cover": "quantum",
  "tagline": "Cuenta destellos, compara coincidencias y explica por qué dos fotones pueden salir juntos.",
  "description": "Un detector convierte la luz en clics. Aprende qué dicen los clics sobre la fuente y cuándo dos alternativas ópticas interfieren.",
  "lessons": [
    {
      "id": "clics",
      "title": "Un fotón frente a dos salidas",
      "idea": "Un fotón es una excitación elemental del campo de luz. Un divisor equilibrado reparte la probabilidad por igual entre dos caminos. En una medida ideal que absorbe el fotón se obtiene un solo clic.",
      "pregunta": "Un pulso contiene exactamente un fotón. Llega a un divisor ideal equilibrado y hay dos detectores perfectos. ¿Cuántas salidas pueden registrar ese fotón en ese ensayo?",
      "opciones": [
        "Una, elegida al azar.",
        "Las dos, cada una con medio clic."
      ],
      "diagnostico": "Una probabilidad repartida entre dos salidas no equivale a dos detecciones de media energía.",
      "pasos": [
        "Dibuja los resultados posibles A y B. A cada uno le corresponde probabilidad 1/2 y a A junto con B, cero.",
        "En 100 ensayos idénticos se esperan 50 clics en cada brazo, con fluctuaciones. En cada ensayo concreto, el número total es siempre uno.",
        "Si cada detector tiene eficiencia η=0,8, un fotón incidente en uno de ellos solo se registra el 80 % de las veces. A cada salida le corresponde probabilidad de clic 0,5 × 0,8=0,4."
      ],
      "practica": "Con 500 fotones individuales independientes y eficiencia 0,6 en ambas salidas, ¿cuántos clics totales esperas?",
      "respuesta": "300 en promedio.",
      "solucion": "Cada fotón tiene probabilidad 0,6 de registrarse en alguna salida. Esperar 300 no obliga a obtener exactamente 300.",
      "reto": "En 800 ensayos con un fotón por pulso y un divisor equilibrado, el detector A tiene eficiencia 0,5 y B tiene 1. ¿Qué recuentos medios esperas en A, B y en ambas a la vez si no hay ruido?",
      "modelo": "A registra 800 × 0,5 × 0,5=200. B registra 800 × 0,5=400. Ningún fotón ideal puede disparar ambos, así que las coincidencias verdaderas son cero.",
      widget: grafica
    },
    {
      "id": "pares",
      "actividades": actividadesPrevias["optica-cuantica"]["pares"],
      "title": "Cuándo dos clics se acompañan",
      "idea": "Una coincidencia es un clic en cada brazo dentro de la misma ventana temporal. En el régimen de baja ocupación se estima la correlación normalizada a retardo cero como g⁽²⁾(0)=P(AB)/(P(A)P(B)). Aquí el superíndice designa correlación de segundo orden.",
      "pregunta": "En una misma ventana, las probabilidades independientes de clic son 0,1 y 0,2. ¿Esperas dos clics juntos en aproximadamente dos de cada cien ventanas?",
      "opciones": [
        "Sí.",
        "No, en treinta de cada cien."
      ],
      "diagnostico": "Sumar probabilidades no calcula la ocurrencia simultánea de sucesos independientes.",
      "pasos": [
        "En 1000 ventanas cuentas 100 clics A, 200 clics B y 10 coincidencias. Las probabilidades estimadas son 0,1, 0,2 y 0,01.",
        "Divide 0,01 entre 0,02. Sale 0,5: coinciden menos que en dos canales independientes con los mismos recuentos individuales.",
        "En un modelo ideal de fotones individuales sale cero. Fondo, pérdidas desiguales o una ventana mal elegida pueden afectar a la interpretación de datos reales."
      ],
      calculo: {"answer": 1},
      "practica": "En 10 000 ventanas hay 400 clics A, 500 clics B y 20 coincidencias. ¿Qué valor normalizado sale?",
      "respuesta": "1.",
      "solucion": "El producto de probabilidades individuales es 0,04 × 0,05=0,002. La coincidencia observada también vale 20/10 000=0,002.",
      "reto": "Dos fuentes dan los mismos recuentos individuales en la misma duración: 500 y 400 clics por 10 000 pulsos. La primera da 4 coincidencias y la segunda 40. ¿En cuál se agrupan más los clics respecto al caso independiente?",
      "modelo": "La referencia independiente es 20 coincidencias. Las correlaciones son 4/20=0,2 y 40/20=2. La segunda sobrepasa la referencia y la primera queda por debajo."
    },
    {
      "id": "ruido",
      "title": "Distribuciones con la misma media",
      "idea": "La media μ dice cuántos fotones hay por pulso en promedio. La varianza V es el promedio de (n−μ)². El factor de Fano F=V/μ compara fluctuación y media cuando μ>0.",
      "pregunta": "Una fuente emite siempre un fotón y otra alterna aleatoriamente entre cero y dos con igual probabilidad. ¿Puede un promedio de energía por pulso distinguirlas si las frecuencias coinciden?",
      "opciones": [
        "No, ambas tienen el mismo promedio.",
        "Sí, la segunda siempre tiene más energía."
      ],
      "diagnostico": "Los pulsos vacíos compensan en promedio a los pulsos dobles.",
      "pasos": [
        "Con un fotón fijo, μ=1 y V=0. En la mezcla de cero y dos, ambas desviaciones tienen cuadrado 1. V=1 y F=1.",
        "Un campo coherente ideal tiene distribución de Poisson y F=1, pero el mismo F puede proceder de otra distribución. Hace falta más que ese número para reconocer el estado.",
        "Si μ=0, ningún pulso contiene fotones en ese modelo sin ruido. El cociente V/μ no tiene valor definido."
      ],
      calculo: {"answer": 2},
      "practica": "Una fuente produce cero o cuatro fotones con igual probabilidad. ¿Cuál es su F?",
      "respuesta": "2.",
      "solucion": "La media es 2, la varianza es 4 y 4/2=2.",
      "reto": "Un informe de recuentos de fotones por pulso presenta un factor de Fano (varianza dividida por media) de 1 y afirma que ha demostrado que la fuente tiene distribución de Poisson. ¿Puedes construir una fuente distinta con ese F?",
      "modelo": "Sí. Una fuente que produce cero o dos con probabilidad 1/2 tiene media 1 y varianza 1. Jamás da un fotón, mientras que la distribución de Poisson de media 1 sí le asigna probabilidad positiva."
    },
    {
      "id": "interferencia",
      "title": "Dos fotones y un divisor",
      "idea": "En la interferencia de Hong, Ou y Mandel, dos fotones idénticos que llegan simultáneamente por entradas opuestas de un divisor equilibrado ideal salen juntos. Las amplitudes para una coincidencia, tanto transmitir ambos como reflejar ambos, se cancelan.",
      "pregunta": "Dos fotones distinguibles entran por puertos opuestos de un divisor equilibrado. Cada uno elige una salida independientemente. ¿Qué probabilidad hay de ver uno en cada salida?",
      "opciones": [
        "1/2.",
        "1/4."
      ],
      "diagnostico": "Hay dos repartos que dejan las salidas separadas: el primero va a A o el primero va a B.",
      "pasos": [
        "Empieza con fotones distinguibles. De cuatro resultados equiprobables, dos son coincidencias. Eso fija el nivel de referencia.",
        "Al hacerlos indistinguibles en tiempo, frecuencia y polarización, las alternativas dejan de distinguirse. La cancelación ocurre en las coincidencias; quedan las dos posibilidades de salir juntos.",
        "La visibilidad V=(C_ref−C_min)/C_ref compara la caída con la tasa de referencia. Para 80 y 20 coincidencias resulta 0,75."
      ],
      calculo: {"answer": 75, "unit": "%"},
      "practica": "De 120 coincidencias de referencia se pasa a 30 en el mínimo. ¿Qué visibilidad hay?",
      "respuesta": "75 %.",
      "solucion": "La caída es 90 y 90/120=0,75.",
      "reto": "En un divisor equilibrado entran dos fotones, uno por cada entrada. El mínimo de coincidencias es 15 por minuto y un retraso mucho mayor que la duración del pulso da una meseta de 75 por minuto. Los recuentos individuales apenas cambian. ¿Qué visibilidad sugieren los datos y por qué el retraso importa?",
      "modelo": "Si 75 es el nivel distinguible, la visibilidad es (75−15)/75=0,8. El retraso permite distinguir las alternativas por el tiempo de llegada y reduce la interferencia."
    },
    {
      "id": "heraldo",
      "title": "Proyecto: ¿qué anuncia el detector heraldo?",
      "idea": "El detector heraldo anuncia la posible llegada de un fotón al otro brazo. La probabilidad condicional P(B dado A) es la fracción de ventanas con clic en A en las que también se registra B. El orden de la condición importa.",
      "pregunta": "Dos detectores observan brazos diferentes de una fuente de pares. Si A registra 300 clics y B registra 500, ¿basta eso para conocer la fracción de clics de A acompañados por B?",
      "opciones": [
        "No, falta el número de coincidencias.",
        "Sí, es 300/500."
      ],
      "diagnostico": "Los recuentos separados no indican qué sucesos ocurrieron juntos.",
      "pasos": [
        "En 1000 pulsos se registran 200 clics A, 300 clics B y 120 coincidencias. De las 200 ventanas anunciadas solo 120 incluyen B. La fracción es 120/200=0,60.",
        "Si preguntas por A dado B, las mismas 120 coincidencias se reparten entre 300 clics B: la fracción baja a 0,40. Indica siempre qué detector anuncia el ensayo.",
        "Un segundo registro con ventanas desplazadas estima 20 coincidencias accidentales en una exposición igual. Con fondo estable y fracción accidental pequeña, una estimación corregida del rendimiento anunciado es (120−20)/200=0,50. Este cociente también incluye pérdidas y eficiencia de registro."
      ],
      calculo: {"answer": 0.5},
      "practica": "En 400 anuncios hay 210 coincidencias y se estiman 10 accidentales. ¿Cuál es la fracción corregida?",
      "respuesta": "0,50.",
      "solucion": "Quedan unas 200 coincidencias asociadas; divide por los 400 anuncios.",
      "reto": "En 600 anuncios se observan 252 coincidencias. Una prueba de fondo de igual duración estima 12 accidentales. Un informe afirma que la eficiencia interna del fotodetector compañero es 40 %. ¿Qué parte del informe sostienen los datos?",
      "modelo": "El rendimiento anunciado corregido es (252−12)/600=0,40. Ese número incluye transporte, acoplamiento y detección. Sin una calibración independiente de las pérdidas no identifica por sí solo la eficiencia interna."
    }
  ]
});
