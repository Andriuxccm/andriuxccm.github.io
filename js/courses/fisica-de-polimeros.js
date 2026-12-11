import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuras} from '../topics/figuras-modelos-fisicos.js';

const course = cursoRama({
  "id": "fisica-de-polimeros",
  "title": "Física de polímeros y elasticidad entrópica",
  "cover": "materials",
  "tagline": "¿Por qué una cadena larga suele ocupar mucho menos que su longitud total?",
  "description": "Construye una cadena articulada, mide su tamaño y compara el papel de la temperatura, la rigidez y el disolvente.",
  "lessons": [
    {
      "id": "contorno",
      "actividades": actividadesFisicas["fisica-de-polimeros"]["contorno"],
      "title": "Seguir la cadena o unir sus extremos",
      "idea": "La longitud de contorno L suma los tramos. El vector extremo a extremo R une el primer punto con el último. Su longitud no supera L.",
      "pregunta": "Una cadena de cinco tramos rígidos de 2 nm se dobla. ¿Tiene que medir 10 nm la distancia entre sus extremos?",
      "opciones": [
        "No, 10 nm es la longitud del contorno.",
        "Sí, los tramos no cambian de longitud."
      ],
      "diagnostico": "La distancia directa no cuenta todos los giros del recorrido.",
      "pasos": [
        "Dos tramos de 3 nm alineados en igual sentido dan 6 nm. Si se orientan en sentidos opuestos, R es cero aunque L sigue siendo 6 nm.",
        "Si son perpendiculares, las componentes de R miden 3 y 3 nm y su longitud es 3√2 nm."
      ],
      "practica": "Una cadena tiene L=30 nm. ¿Puede una fotografía dar una distancia proyectada entre extremos de 35 nm en la misma escala?",
      "respuesta": "No, bajo el modelo inextensible.",
      "solucion": "La longitud de la proyección no supera el módulo real y este tampoco supera L.",
      "reto": "Se conocen L=20 nm y una distancia entre extremos de 10 nm. ¿Determinan esos dos números la forma completa?",
      "modelo": "No. Muchas configuraciones poseen el mismo contorno y la misma separación. Hacen falta datos sobre posiciones intermedias.",
      "widget": figuras['fisica-de-polimeros']
    },
    {
      "id": "azar",
      "actividades": actividadesFisicas["fisica-de-polimeros"]["azar"],
      "title": "Tamaño típico de un ovillo ideal",
      "idea": "Para N pasos independientes e isótropos de longitud b, la media de R² es Nb². La raíz cuadrática media Rrms=b√N indica un tamaño típico. El vector medio puede ser cero aunque Rrms sea positivo.",
      "pregunta": "Si cada tramo apunta en una dirección al azar, ¿es razonable sumar todas sus longitudes para estimar la distancia típica entre extremos?",
      "opciones": [
        "No, muchas componentes se compensan.",
        "Sí, cada paso aporta su longitud al desplazamiento directo."
      ],
      "diagnostico": "Se suman vectores. La suma de longitudes es el contorno.",
      "pasos": [
        "Con 100 pasos de 2 nm, L=200 nm y Rrms=20 nm. Los productos cruzados entre pasos distintos tienen media cero.",
        "Cuadruplicar N dobla Rrms y cuadruplica L. El ovillo ideal sigue siendo pequeño respecto a su longitud de contorno."
      ],
      calculo: {"answer": 27, "unit": "nm"},
      "practica": "Una cadena ideal de 81 segmentos de 3 nm tiene ¿qué tamaño típico?",
      "respuesta": "27 nm.",
      "solucion": "√81=9 y 9·3=27.",
      "reto": "Una cadena ideal y otra del mismo tipo tienen tamaños típicos en razón 3:1. ¿Qué razón guardan sus números de segmentos si b es igual?",
      "modelo": "9:1. El cociente de tamaños al cuadrado da el de los números de pasos."
    },
    {
      "id": "giro",
      "title": "Distribución de masa y radio de giro",
      "idea": "El radio de giro Rg es la raíz del promedio de distancias al cuadrado al centro de masa, ponderado por masa. Para puntos de masas iguales se promedian directamente los cuadrados.",
      "pregunta": "Si dos cadenas tienen los mismos extremos, ¿tienen igual radio de giro?",
      "opciones": [
        "No, depende de toda la distribución de masa.",
        "Sí, los extremos fijan la distribución."
      ],
      "diagnostico": "Las partes intermedias pueden agruparse o separarse con extremos fijos.",
      "pasos": [
        "Para tres masas iguales en x=0, 3 y 6 nm, el centro está en 3 nm. Los cuadrados de las distancias son 9, 0 y 9.",
        "Su promedio vale 6 nm² y Rg=√6 nm. En una larga cadena ideal lineal, ⟨Rg²⟩≈Nb²/6. Es una relación estadística para ese modelo."
      ],
      calculo: {"answer": 4, "unit": "nm"},
      "practica": "Dos masas iguales separadas 8 nm tienen ¿qué Rg?",
      "respuesta": "4 nm.",
      "solucion": "Ambas quedan a 4 nm del centro.",
      "reto": "Cuatro masas iguales están, en nm, en −3,−1,1,3. ¿Qué Rg obtienes y cómo cambia al trasladarlas todas 20 nm?",
      "modelo": "El promedio de los cuadrados respecto del centro cero es (9+1+1+9)/4=5, así que Rg=√5 nm. La traslación mueve por igual el centro, sin cambiar Rg."
    },
    {
      "id": "elasticidad",
      "actividades": actividadesFisicas["fisica-de-polimeros"]["elasticidad"],
      "title": "Por qué un ovillo se retrae",
      "idea": "En el régimen gaussiano de una cadena ideal larga, la fuerza externa para mantener una extensión vectorial media de magnitud R es aproximadamente f=3kBT R/(Nb²). kB es la constante de Boltzmann, T la temperatura absoluta y b la longitud de paso.",
      "pregunta": "¿Es necesario estirar los enlaces individuales para que al tirar suavemente de una cadena aparezca una fuerza restauradora?",
      "opciones": [
        "No. También se restringe el número de configuraciones.",
        "Sí, sin enlaces estirados no puede haber fuerza."
      ],
      "diagnostico": "La entropía favorece los estados con más configuraciones accesibles.",
      "pasos": [
        "Con T y b fijas, la pendiente f/R disminuye si aumenta N. Una cadena con el doble de pasos requiere la mitad de fuerza para igual extensión en ese régimen.",
        "A N y R fijos, aumentar T aumenta la fuerza del modelo. Cerca del contorno máximo deja de valer la aproximación lineal."
      ],
      calculo: {"answer": 1.1},
      "practica": "Si T sube de 300 a 330 K, ¿qué factor predice el modelo para f con los demás parámetros fijos?",
      "respuesta": "1,1.",
      "solucion": "La fuerza es proporcional a T.",
      "reto": "Una extrapolación lineal predice una extensión de 1,2 µm para una cadena inextensible de contorno 1 µm. ¿Qué conclusión es coherente?",
      "modelo": "Se superó el dominio gaussiano. La relación fuerza-extensión debe hacerse no lineal antes de alcanzar el contorno; la predicción no demuestra que la cadena haya crecido."
    },
    {
      "id": "disolvente",
      "title": "Leer un exponente experimental",
      "idea": "La ley de escala R≈aN^ν separa un factor de longitud a y el exponente ν. Un ovillo ideal largo tiene ν=1/2. En un buen disolvente tridimensional, un polímero flexible largo con volumen excluido puede acercarse a ν≈0,588.",
      "pregunta": "Dos cadenas químicamente iguales tienen distinto tamaño típico al cambiar de disolvente. ¿Tiene que haber cambiado su número de enlaces?",
      "opciones": [
        "No.",
        "Sí, el tamaño solo depende de la longitud."
      ],
      "diagnostico": "Las interacciones pueden expandir o contraer un ovillo de longitud fija.",
      "pasos": [
        "Si N se multiplica por 4 y R por 2 en una familia, la igualdad 4^ν=2 sugiere ν=1/2.",
        "Un intervalo pequeño de longitudes no prueba una ley asintótica. Hay que comparar varias N y comprobar que la arquitectura y el protocolo sean comparables."
      ],
      "practica": "En un glóbulo denso con densidad fija, si N se multiplica por 8, ¿por qué factor cambia aproximadamente el radio?",
      "respuesta": "Por 2.",
      "solucion": "El volumen crece con N y el radio con la raíz cúbica del volumen.",
      "reto": "Dos equipos obtienen R≈30 nm para un único N. Uno afirma ν=1/2 y otro ν=0,588. ¿Esa medición sola discrimina sus hipótesis?",
      "modelo": "No si el prefactor a es desconocido. Una sola pareja (N,R) puede ajustarse variando a. Se necesitan varios tamaños o una estimación independiente del prefactor."
    }
  ],
  "subject": "physics"
});

course.examen.push({
  "leccion": "azar",
  "pregunta": "Una cadena ideal tiene 225 segmentos de orientaciones independientes e isótropas, cada uno de 2 nm. ¿Cuánto vale la raíz del promedio del cuadrado de la distancia entre extremos?",
  "respuesta": 30,
  "unidad": "nm",
  "solucion": "Los productos cruzados se anulan en el promedio. La distancia cuadrática media es 225×2²=900 nm². Su raíz da 30 nm.",
  "variante": "Cálculo",
  "tol": 1e-06
});

export default course;
