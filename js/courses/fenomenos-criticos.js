import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';
import {fenomenos_criticos as grafica} from '../topics/figuras-especialidades.js';

export default cursoRama({
  "id": "fenomenos-criticos",
  "title": "Fenómenos críticos y escalamiento",
  "subject": "physics",
  "cover": "statmech",
  "tagline": "Cómo un imán pierde su orden y por qué importa el tamaño de la muestra.",
  "description": "Aprende a distinguir orden local, orden colectivo y transición de fase. Trabaja con datos cerca de una temperatura crítica y averigua qué se puede inferir de una muestra pequeña.",
  "lessons": [
    {
      "id": "orden",
      "title": "Del espín individual al imán",
      "idea": "En un modelo de Ising cada sitio tiene s=+1 o −1. La magnetización por sitio es m=Σs/N, la suma de signos dividida entre el número de sitios N.",
      "pregunta": "Cuatro flechas apuntan arriba y cuatro abajo. ¿Su magnetización media con signo distingue entre dos dominios y flechas alternantes?",
      "opciones": [
        "No, en ambos casos vale cero.",
        "Sí, porque la distribución espacial es distinta."
      ],
      "diagnostico": "La media cuenta signos; para distinguir disposiciones necesitas relaciones espaciales.",
      "pasos": [
        "Con seis flechas arriba y dos abajo, m=(6−2)/8=0,5.",
        "Dos muestras igualmente ordenadas, una hacia arriba y otra hacia abajo, tienen m opuestos. Para observar orden en una simulación finita se examina a menudo el promedio de abs(m).",
        "Un campo externo puede alinear el sistema incluso donde sin campo no habría orden espontáneo. Para estudiar una transición hay que indicar el campo impuesto."
      ],
      "practica": "En una cadena de diez espines se observa m=−0,4. ¿Cuántos apuntan arriba?",
      "respuesta": "Tres.",
      "solucion": "Si n están arriba, m=(2n−10)/10. Igualar a −0,4 da n=3.",
      "reto": "Dos instantáneas de igual peso tienen ocho espines todos paralelos. Una apunta arriba y la otra abajo. Si m es el momento neto por espín en unidades del momento de un espín, ¿qué obtenemos al promediar m y al promediar su valor absoluto, y qué diferencia muestran?",
      "modelo": "La primera media es cero, la segunda uno. Se cancela la orientación con signo aunque cada instantánea exhiba orden completo.",
      widget: grafica
    },
    {
      "id": "correlacion",
      "title": "A qué distancia se recuerdan los vecinos",
      "idea": "La correlación conectada C(r)=⟨sᵢsⱼ⟩−⟨sᵢ⟩⟨sⱼ⟩ separa el vínculo entre fluctuaciones de la contribución de sus medias. r es la separación. Lejos del punto crítico puede aproximarse por A exp(−r/ξ).",
      "pregunta": "Si vecinos lejanos siguen fluctuando juntos, ¿la longitud característica de correlación es grande o pequeña comparada con su separación?",
      "opciones": [
        "Puede ser grande.",
        "Debe de ser casi cero."
      ],
      "diagnostico": "Un decaimiento lento indica que las relaciones alcanzan distancias mayores.",
      "pasos": [
        "La longitud ξ hace caer la envolvente a 1/e de su valor inicial. Si en cinco celdas C pasa de 0,6 a 0,6/e, ξ es cinco celdas bajo ese modelo.",
        "Cerca de una transición continua ξ puede superar muchas separaciones microscópicas. En una caja de lado L los datos dejan de sondear directamente escalas mucho mayores que L.",
        "Justo en el punto crítico ideal puede dominar un decaimiento en potencia. No fuerces un ajuste exponencial a cualquier curva."
      ],
      calculo: {"answer": 4, "unit": "celdas"},
      "practica": "Si C baja por factor e² al recorrer 8 celdas según el modelo exponencial, ¿qué ξ resulta?",
      "respuesta": "4 celdas.",
      "solucion": "8/ξ=2.",
      "reto": "Dos muestras tienen la misma magnetización media. Solo en una la correlación conectada sigue siendo apreciable a veinte celdas. ¿Qué información faltaba en la media?",
      "modelo": "La escala de las fluctuaciones espaciales. La persistencia sugiere una correlación de mayor alcance en esa muestra, sin que haga falta que cambie su magnetización media."
    },
    {
      "id": "exponentes",
      "title": "Qué mide la pendiente",
      "idea": "La temperatura reducida es t=(T−Tc)/Tc, con temperaturas absolutas. Bajo Tc y cerca de una transición continua, el comportamiento dominante puede ser abs(m)≈A abs(t)ᵝ. β es un exponente y A una amplitud.",
      "pregunta": "Dos sustancias tienen temperaturas críticas distintas. ¿Puedes compararlas a la misma distancia relativa de su transición?",
      "opciones": [
        "Sí, expresando la diferencia respecto de su propia temperatura crítica.",
        "No, las temperaturas críticas deben ser idénticas."
      ],
      "diagnostico": "La distancia relativa permite normalizar las escalas de temperatura.",
      "pasos": [
        "Si al multiplicar abs(t) por 4 la magnetización se duplica, entonces 4ᵝ=2 y β=1/2 en ese ajuste.",
        "En una gráfica de log abs(m) contra log abs(t), la pendiente es β. Dos puntos ofrecen una estimación, no identifican una clase de universalidad.",
        "Comprueba el rango, la incertidumbre de Tc y el tamaño de la muestra. Lejos de la transición o en una caja demasiado pequeña cambia la pendiente aparente."
      ],
      calculo: {"answer": 0.3333333333333333, "display": "1/3", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si al multiplicar abs(t) por 8 la magnetización se duplica, ¿qué β estima la razón?",
      "respuesta": "1/3.",
      "solucion": "8 elevado a 1/3 vale 2.",
      "reto": "En el lado ordenado de una transición, el valor absoluto de la magnetización por espín pasa de 0,20 a 0,30 cuando la distancia térmica reducida al punto crítico pasa de 0,01 a 0,04. ¿Encajan exactamente ambos datos en una misma ley de potencias de exponente 1/2?",
      "modelo": "El modelo predeciría que al cuadruplicarse abs(t), abs(m) se duplica hasta 0,40. El cociente observado es 1,5. Con datos exactos no concuerda con esa ley; con errores habría que cuantificarlos."
    },
    {
      "id": "tamano",
      "actividades": actividadesPrevias["fenomenos-criticos"]["tamano"],
      "title": "Cuándo la caja altera lo observado",
      "idea": "Cerca de la transición se compara ξ con L. En un modelo de escala sencilla, ξ≈ξ₀ / abs(t)^ν, donde ν es el exponente de correlación. Cuando ξ se acerca a L, el tamaño finito altera el resultado.",
      "pregunta": "Una simulación diminuta muestra un pico redondeado. ¿Impide eso que el material macroscópico tenga una transición continua?",
      "opciones": [
        "No.",
        "Sí, el pico debería ser singular con tres o cuatro sitios."
      ],
      "diagnostico": "La singularidad crítica ideal corresponde al límite de tamaños crecientes.",
      "pasos": [
        "Si ξ₀=1 celda y ν=1, en abs(t)=0,1 la escala vale 10 celdas. Una caja de 100 celdas puede contener varias de estas regiones.",
        "En abs(t)=0,01 la predicción es 100 celdas, ya comparable con la caja. Una misma caja puede ser suficiente a una temperatura e insuficiente a otra.",
        "Repite el cálculo para varios L manteniendo los demás parámetros. Comprueba cómo cambian los picos, sus posiciones y las magnitudes normalizadas."
      ],
      calculo: {"answer": 0.05},
      "practica": "Con ξ₀=2 celdas, ν=1 y L=40 celdas, ¿a qué abs(t) alcanza ξ el tamaño de la caja?",
      "respuesta": "0,05.",
      "solucion": "2/abs(t)=40.",
      "reto": "Una anomalía aparece cuando la longitud de correlación estimada alcanza unas 60 celdas. El único sistema simulado tiene lado 50. ¿Cómo distinguir una propiedad del material de un efecto de caja?",
      "modelo": "Repite en cajas bastante mayores que 60 y compara con varios tamaños intermedios. Una sola caja menor que la escala de correlación no permite separar las dos interpretaciones."
    },
    {
      "id": "respuesta",
      "title": "Proyecto: cómo medir la respuesta de un imán finito",
      "idea": "La susceptibilidad χ mide la pendiente de la magnetización por sitio m frente al campo H a temperatura fija. Una estimación simétrica usa [m(+H)−m(−H)]/(2H) para H pequeño. Los sistemas finitos pueden mostrar un pico de χ incluso cuando la magnetización media es cero.",
      "pregunta": "Dos muestras tienen magnetización media cero a campo nulo. ¿Puedes asegurar que ambas responden igual a un campo muy débil?",
      "opciones": [
        "No. Hay que medir la pendiente de la magnetización con el campo.",
        "Sí, porque ambas parten del mismo valor."
      ],
      "diagnostico": "Conocer el punto por el que pasa una curva no fija su pendiente.",
      "pasos": [
        "En campo +0,01, m=0,08, y en −0,01, m=−0,08. La pendiente aproximada es 0,16/0,02=8 en las unidades de campo escogidas.",
        "Repite con campos menores para comprobar el régimen lineal. Si el cociente cambia mucho, el primer campo puede ser demasiado grande o las medidas demasiado ruidosas.",
        "En el régimen de escalamiento finito se espera χ_pico(L) aproximadamente proporcional a L elevado a γ/ν. Doblar L multiplica entonces la altura del pico por 2 elevado a γ/ν. Hay que buscar el pico de cada tamaño."
      ],
      calculo: {"answer": 2},
      "practica": "Si la altura del pico se multiplica por 4 al duplicar L, ¿qué γ/ν sugiere la ley simple?",
      "respuesta": "2.",
      "solucion": "2²=4. Se necesitan más tamaños e incertidumbres para comprobar la ley.",
      "reto": "Un grupo mide máximos de susceptibilidad de 9, 18 y 36 en sistemas de lados 16, 32 y 64. Afirma haber determinado por separado el exponente γ de la susceptibilidad y el exponente ν de la longitud de correlación. ¿Qué se puede deducir de esas alturas bajo escalamiento simple?",
      "modelo": "Cada duplicación del lado duplica la altura; se estima γ/ν≈1. No se pueden separar los dos exponentes sin otro observable o una estimación independiente de uno de ellos."
    }
  ]
});
