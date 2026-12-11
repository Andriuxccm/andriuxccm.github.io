import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraModelosFisicos} from '../topics/figura-modelos-fisicos.js';

export default cursoRama({
  "id": "modelo-debye",
  "title": "Modelo de Debye del calor específico vibracional",
  "subject": "physics",
  "cover": "statmech",
  "tagline": "Cómo se cuentan las vibraciones de un cristal y por qué su capacidad térmica puede crecer como T³.",
  "description": "Parte de una red de átomos que vibra de muchas maneras. Construye el continuo acústico, fija su frecuencia de corte y usa datos térmicos para distinguir la contribución vibracional de otras.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "modos",
      "actividades": actividadesFisicas["modelo-debye"]["modos"],
      "title": "Contar movimientos independientes",
      "idea": "Un modo normal es un patrón colectivo que oscila a una frecuencia propia en la aproximación armónica. Un cristal de N átomos tiene 3N grados de libertad de desplazamiento. Los modos de traslación global y sus condiciones de frontera requieren cuidado en muestras finitas.",
      "pregunta": "En un cristal tridimensional con N átomos, cada átomo admite pequeños desplazamientos en tres direcciones. ¿Cuántas coordenadas mecánicas hay antes de imponer restricciones externas?",
      "opciones": [
        "3N.",
        "N³."
      ],
      "diagnostico": "Se suman tres coordenadas por átomo; no se multiplican entre átomos.",
      "pasos": [
        "Para diez átomos hay treinta coordenadas. Es posible combinarlas en patrones colectivos. Algunas combinaciones describen movimientos casi en fase de muchos átomos.",
        "Debye aproxima el espectro por ondas acústicas hasta una frecuencia de corte elegida para conservar el número de modos. Este reemplazo no reproduce cada frecuencia real de cada material."
      ],
      calculo: {"answer": 1200},
      "practica": "En un cristal con 200 celdas que contienen dos átomos cada una, ¿qué total de coordenadas de desplazamiento hay?",
      "respuesta": "1200.",
      "solucion": "Hay 400 átomos, con tres coordenadas por átomo. El conteo usa átomos y no solo celdas.",
      "reto": "Una simulación asigna exactamente tres modos en total a una muestra macroscópica porque dibuja tres ramas acústicas. ¿Dónde está la confusión?",
      "modelo": "Una rama contiene modos con muchos vectores de onda. Tres ramas no significan tres osciladores. Además, una celda con varios átomos presenta también ramas ópticas en el espectro real.",
      "widget": figuraModelosFisicos("modelo-debye")
    },
    {
      "id": "espectro",
      "title": "Cuántos modos caben bajo una frecuencia",
      "idea": "En el modelo tridimensional isótropo, las ondas acústicas tienen ω proporcional al módulo del vector de onda. El número de estados dentro de una esfera del espacio de vectores de onda crece como su volumen. Así, N acumulado crece como ω³ y la densidad g(ω)=dN/dω como ω².",
      "pregunta": "La figura muestra una densidad de modos que crece como ω² hasta un corte. ¿Se encuentra la mitad de los modos por debajo de la mitad del corte?",
      "opciones": [
        "No, solo una octava parte.",
        "Sí, porque la escala de frecuencia se ha partido por la mitad."
      ],
      "diagnostico": "Hay que contar el área bajo una curva creciente, no la longitud del intervalo.",
      "pasos": [
        "Con frecuencia angular de corte ωD, se normaliza g(ω)=9Nω²/ωD³ entre 0 y ωD y cero fuera. Su integral total vale 3N, el número de modos.",
        "Integrar hasta aωD, con 0≤a≤1, da 3N·a³. Hasta ωD/2 hay 3N/8, mientras que los siete octavos restantes están en la mitad alta."
      ],
      "practica": "¿Qué fracción de los modos queda por debajo de 0,2ωD?",
      "respuesta": "0,008, es decir, 0,8 %.",
      "solucion": "Eleva la fracción de frecuencia al cubo.",
      "reto": "Un ajuste lineal de dispersión en un cristal bidimensional ideal conduce a puntos permitidos en un disco. ¿Esperarías el mismo exponente cúbico en el número acumulado de modos?",
      "modelo": "No. El área del disco crece como el cuadrado de su radio. Con dispersión lineal el conteo acumulado crece como ω², bajo esas hipótesis."
    },
    {
      "id": "temperatura",
      "title": "Comparar un cuanto con la agitación térmica",
      "idea": "ℏ es la constante reducida de Planck y kB la de Boltzmann. La temperatura de Debye ΘD=ℏωD/kB expresa la escala energética del corte en kelvin. La razón T/ΘD permite comparar materiales con distintas frecuencias límite.",
      "pregunta": "Si la energía ℏω de una vibración es mucho mayor que kBT, ¿es fácil añadirle excitaciones térmicas al cambiar ligeramente T?",
      "opciones": [
        "No, su ocupación térmica está muy suprimida.",
        "Sí, por tener más energía por cuanto."
      ],
      "diagnostico": "Una separación grande entre niveles dificulta poblar el siguiente con la energía térmica disponible.",
      "pasos": [
        "Si ΘD=300 K y T=15 K, la razón es 0,05. Solo los modos de baja frecuencia tienen excitaciones térmicas abundantes. La separación no es una frontera abrupta entre modos activos e inactivos.",
        "Para T mucho mayor que ΘD, cada modo armónico tiende al límite clásico de capacidad kB. Sumando 3N modos se llega a 3NkB a volumen fijo, o aproximadamente 3R por mol de átomos."
      ],
      "practica": "Dos materiales tienen ΘD de 200 y 800 K. A 20 K, ¿cuál está más profundamente en el régimen frío comparado con su propia escala?",
      "respuesta": "El de 800 K.",
      "solucion": "T/ΘD vale 0,10 y 0,025 respectivamente.",
      "reto": "Una gráfica muestra una meseta de aproximadamente 6R por mol de un compuesto con dos átomos por unidad fórmula. ¿Contradice por sí sola el límite vibracional clásico?",
      "modelo": "No. Una mol de unidades fórmula contiene dos moles de átomos. El límite de 3R por mol de átomos corresponde aquí a 6R por mol de unidades fórmula."
    },
    {
      "id": "cubica",
      "actividades": actividadesFisicas["modelo-debye"]["cubica"],
      "title": "Predecir una variación medible",
      "idea": "A baja T, la densidad de modos acústicos g(ω) proporcional a ω² produce Cᵥ≈βT³. Cᵥ es capacidad térmica a volumen fijo. Para una mol de átomos β=(12π⁴/5)R/ΘD³. β tiene unidades J/(mol·K⁴).",
      "pregunta": "Para un cristal tridimensional en el régimen de Debye de baja temperatura, ¿cuánto cambia la capacidad vibracional al duplicar T sin salir del régimen?",
      "opciones": [
        "Se multiplica por ocho.",
        "Se duplica."
      ],
      "diagnostico": "En ese límite la capacidad crece como el cubo de la temperatura absoluta.",
      "pasos": [
        "Si β=0,50 mJ/(mol·K⁴), a 4 K se esperan 0,50×64=32 mJ/(mol·K). A 8 K la estimación pasa a 256 mJ/(mol·K), siempre que ambas temperaturas sean suficientemente pequeñas.",
        "Un control práctico es calcular Cᵥ/T³ a varias temperaturas. Debe ser aproximadamente constante para esa contribución en la ventana cúbica. El ajuste no establece que todas las contribuciones sean vibracionales."
      ],
      "practica": "Una muestra aislante tiene 9 mJ/(mol·K) a 3 K y está en la ventana cúbica. ¿Qué se espera a 6 K?",
      "respuesta": "72 mJ/(mol·K).",
      "solucion": "Duplicar la temperatura multiplica por ocho.",
      "reto": "Dos cristales ideales, medidos por mol de átomos y en respectivos regímenes cúbicos, difieren en su β por un factor 8. El de β mayor, ¿tiene ΘD mayor o menor y en qué proporción?",
      "modelo": "Menor en un factor 2 porque β es inversamente proporcional a ΘD³. Deben compararse contribuciones vibracionales y la misma normalización molar."
    },
    {
      "id": "separar",
      "actividades": actividadesFisicas["modelo-debye"]["separar"],
      "title": "Qué más puede calentar un metal",
      "idea": "En muchos metales normales a baja T se usa C≈γT+βT³. El término lineal representa la contribución electrónica en el modelo; el cúbico, vibraciones acústicas tridimensionales. Dividir por T transforma la separación en intercepto γ y pendiente β.",
      "pregunta": "En un metal una gráfica de C/T frente a T² es una recta con ordenada positiva. ¿Podría explicarla únicamente C=βT³ en ese intervalo exacto?",
      "opciones": [
        "No, la ley puramente cúbica pasaría por el origen.",
        "Sí, cualquier recta es cúbica antes de dividir."
      ],
      "diagnostico": "Dividir βT³ por T da βT², sin término independiente.",
      "pasos": [
        "Si C/T=5 a T²=4 y 11 a T²=16, en mJ/(mol·K²) para C/T y K² para el eje horizontal, la pendiente es (11−5)/(16−4)=0,5 mJ/(mol·K⁴).",
        "El intercepto sale 5−0,5×4=3 mJ/(mol·K²). A 2 K, la contribución electrónica sería 6 mJ/(mol·K) y la vibracional 4. La suma reproduce C/T=5 al dividir entre T."
      ],
      "practica": "¿Dos puntos exactos que definen una recta demuestran el mecanismo electrónico y vibracional?",
      "respuesta": "No.",
      "solucion": "Dos puntos solo determinan los dos parámetros del ajuste. Hacen falta más medidas sobre un intervalo, estimaciones de error y controles de otras contribuciones.",
      "reto": "Una muestra cambia de fase dentro del intervalo de ajuste y su C/T presenta un pico claro. ¿Qué problema tiene interpretar el intercepto de una recta ajustada a todos los puntos como la γ de un metal normal?",
      "modelo": "Un solo modelo γ+βT² no describe un pico de transición ni garantiza el mismo estado físico a ambos lados. Habría que identificar el intervalo de fase normal y evaluar allí la linealidad con suficientes datos."
    }
  ]
});
