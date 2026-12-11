import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraFisicaEspecializada} from '../topics/figura-fisica-especializada.js';

export default cursoRama({
  "id": "dinamica-geofluidos",
  "title": "Dinámica de geofluidos",
  "subject": "physics",
  "cover": "fluids",
  "tagline": "Océanos y atmósferas en rotación, del número de Rossby a la vorticidad potencial.",
  "description": "Calcula cuándo importa la rotación planetaria, interpreta mapas de altura del mar y sigue una columna de agua que se desplaza sobre el fondo. Distingue hipótesis físicas de simples coincidencias en los datos.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "rotacion",
      "actividades": actividadesFisicas["dinamica-geofluidos"]["rotacion"],
      "title": "Estimar la importancia de la rotación",
      "idea": "El número de Rossby Ro=U/(abs(f)L) compara aceleración inercial típica U²/L con la de Coriolis abs(f)U. U es rapidez, L escala horizontal y f=2Ω sen φ es el parámetro de Coriolis, con Ω rotación terrestre y φ latitud.",
      "pregunta": "Dos corrientes de igual rapidez describen curvas de radios muy diferentes en la misma latitud. ¿Cuál tiene mayor aceleración de curvatura?",
      "opciones": [
        "La de menor radio.",
        "La de mayor radio."
      ],
      "diagnostico": "A igual rapidez, el cambio de dirección por segundo es más rápido en el giro cerrado.",
      "pasos": [
        "Para U=1 m/s, L=100 km y abs(f)=10⁻⁴ s⁻¹, el denominador vale 10 m/s y Ro=0,1. La rotación puede importar mucho. Si L baja a 1 km, Ro sube a 10.",
        "Con Ro pequeño, la inercia advectiva suele ser menor que Coriolis. Antes de inferir equilibrio hay que comprobar también los cambios temporales rápidos y la fricción."
      ],
      calculo: {"answer": 0.1},
      "practica": "Una corriente a 0,5 m/s tiene escala 50 km donde abs(f)=10⁻⁴ s⁻¹. ¿Qué Ro resulta?",
      "respuesta": "0,1.",
      "solucion": "La longitud vale 50 000 m y abs(f)L=5 m/s.",
      "reto": "Dos remolinos tienen igual tamaño y rapidez, pero uno está cerca del ecuador y el otro a latitud media. ¿Deben tener igual Ro?",
      "modelo": "No. Al reducirse abs(f) crece Ro si todo lo demás se mantiene. En el propio ecuador esta definición local divide entre cero y hace falta tratar la variación de f con la latitud.",
      "widget": figuraFisicaEspecializada("dinamica-geofluidos")
    },
    {
      "id": "geostrofia",
      "title": "La inclinación del mar",
      "idea": "Para un océano homogéneo con superficie libre η y coordenadas x al este e y al norte, la rapidez geostrófica norte es v=(g/f)∂η/∂x. La aceleración por la pendiente apunta hacia las alturas menores. Se usa una aproximación hidrostática.",
      "pregunta": "En el hemisferio norte una corriente hacia el norte tiene la superficie del mar más alta a su derecha. ¿Puede ser una corriente geostrófica?",
      "opciones": [
        "Sí, si las otras aceleraciones y la fricción son pequeñas.",
        "No; debe bajar directamente por la pendiente."
      ],
      "diagnostico": "En el régimen geostrófico el gradiente de presión se equilibra con Coriolis.",
      "pasos": [
        "Si la altura aumenta 0,10 m hacia el este en 10 km, ∂η/∂x=10⁻⁵. Con g≈10 m/s² y f=10⁻⁴ s⁻¹, v≈1 m/s hacia el norte.",
        "La pendiente sola determina esa estimación solo si la aproximación es razonable. Cerca de la costa, durante una tormenta breve o cerca del ecuador podrían dominar otros términos."
      ],
      "practica": "Con igual pendiente, pero f=−10⁻⁴ s⁻¹, ¿qué dirección resulta?",
      "respuesta": "Hacia el sur.",
      "solucion": "El signo de f cambia el de la componente v calculada a partir de la misma pendiente.",
      "reto": "Un mapa del hemisferio norte muestra una superficie horizontal en x pero inclinada en y. Un alumno deduce que no puede haber ninguna corriente geostrófica. ¿Qué falta considerar?",
      "modelo": "Solo se anula la componente norte ligada a ∂η/∂x. La pendiente norte-sur puede producir componente este-oeste, u=−(g/f)∂η/∂y."
    },
    {
      "id": "ondas",
      "actividades": actividadesFisicas["dinamica-geofluidos"]["ondas"],
      "title": "La profundidad controla la rapidez",
      "idea": "Cuando la longitud de onda supera ampliamente la profundidad H y la amplitud es pequeña, la rapidez lineal de una onda de gravedad es c=√(gH) en el límite sin rotación. «Somera» describe una razón de escalas y no una profundidad absoluta.",
      "pregunta": "Una onda muy larga pasa de agua de 100 m de profundidad a otra de 25 m. ¿Cómo cambia su rapidez en el modelo no rotatorio de aguas someras?",
      "opciones": [
        "Se reduce a la mitad.",
        "Se divide entre cuatro."
      ],
      "diagnostico": "La rapidez depende de la raíz de la profundidad.",
      "pasos": [
        "Con g≈10 m/s² y H=40 m, c=20 m/s. Una onda de período 100 s tiene longitud λ=cT=2000 m. Aquí λ/H=50 y la hipótesis es razonable.",
        "Si la profundidad cae a 10 m y la frecuencia de la fuente permanece fija, c baja a 10 m/s y λ a 1000 m. Puede haber además reflexión y cambios de amplitud que esta cuenta no predice."
      ],
      calculo: {"answer": 90, "unit": "m"},
      "practica": "Con g≈10 m/s², ¿qué profundidad sugiere una rapidez de 30 m/s bajo este modelo?",
      "respuesta": "90 m.",
      "solucion": "H=c²/g=900/10. Comprueba después si la longitud de onda es grande frente a 90 m.",
      "reto": "En un embalse de 25 m se observa una onda de longitud 5 m. ¿Se puede deducir su rapidez aplicando directamente el modelo de aguas someras?",
      "modelo": "No. La longitud es menor que la profundidad. Es necesario un modelo de dispersión adecuado y decidir qué fuerzas restauradoras importan."
    },
    {
      "id": "vorticidad",
      "title": "Estirar una columna que gira",
      "idea": "En una capa de aguas someras ideal, sin fricción ni aportes de masa, la vorticidad potencial q=(ζ+f)/h acompaña a cada columna. ζ es vorticidad relativa del flujo, f la planetaria y h el espesor total local. Las dos vorticidades tienen unidades s⁻¹.",
      "pregunta": "Una columna de agua sin rozamiento se estira mientras conserva su vorticidad potencial. ¿Tiene que conservar además la vorticidad absoluta?",
      "opciones": [
        "No, puede cambiar al cambiar el espesor.",
        "Sí, ambas magnitudes siempre son constantes."
      ],
      "diagnostico": "La cantidad conservada es un cociente, no cada factor por separado.",
      "pasos": [
        "Con f=10⁻⁴ s⁻¹, ζ inicial cero y h=100 m, q=10⁻⁶ m⁻¹s⁻¹. Si h aumenta a 120 m a la misma latitud, ζ+f debe alcanzar 1,2×10⁻⁴ s⁻¹.",
        "Restando f, ζ=2×10⁻⁵ s⁻¹. El signo positivo corresponde a giro antihorario visto desde arriba en nuestros ejes horizontales."
      ],
      "practica": "La columna inicial pasa en cambio a h=80 m sin cambiar f. ¿Qué signo y valor adquiere ζ?",
      "respuesta": "−2×10⁻⁵ s⁻¹.",
      "solucion": "La vorticidad absoluta baja a 8×10⁻⁵ s⁻¹; para obtener la relativa resta 10⁻⁴.",
      "reto": "Una columna viaja hacia una latitud con f mayor manteniendo espesor y q constantes. ¿Puede conservar la misma ζ?",
      "modelo": "No. Al mantenerse h y q, ζ+f también se mantiene. El incremento de f debe compensarse con idéntico descenso de ζ."
    },
    {
      "id": "deformacion",
      "actividades": actividadesFisicas["dinamica-geofluidos"]["deformacion"],
      "title": "Una escala para ajustar el nivel del agua",
      "idea": "El radio externo de deformación Rᴅ=√(gH)/abs(f) compara el avance de una onda de gravedad con el tiempo en que la rotación modifica apreciablemente el movimiento. Es una escala horizontal, no el radio de cada remolino real.",
      "pregunta": "Dos capas con igual rapidez de onda están a latitudes con diferente abs(f). ¿Dónde será mayor la distancia recorrida por una onda durante un tiempo 1/abs(f)?",
      "opciones": [
        "Donde abs(f) sea menor.",
        "Donde abs(f) sea mayor."
      ],
      "diagnostico": "Un menor parámetro de Coriolis deja un tiempo característico más largo.",
      "pasos": [
        "Para c=20 m/s y abs(f)=10⁻⁴ s⁻¹, Rᴅ=200 000 m, es decir, 200 km. Una perturbación de 10 km y otra de 1000 km no tienen la misma relación entre presión y rotación en el ajuste.",
        "Si el flujo tiene capas de densidades distintas, también puede haber modos internos mucho más lentos y radios de deformación menores. Hay que especificar el modo antes de comparar con observaciones."
      ],
      "practica": "Un modo interno viaja a 2 m/s y otro externo a 20 m/s en la misma latitud. ¿Cómo se comparan sus radios de deformación?",
      "respuesta": "El interno tiene una décima parte del externo.",
      "solucion": "El tiempo de rotación es común. El radio escala con la velocidad de cada modo.",
      "reto": "Un equipo infiere H=4000 m porque midió una escala horizontal de 200 km a abs(f)=10⁻⁴ s⁻¹ y la identificó con el radio externo. Con g≈10 m/s², ¿qué profundidad sería compatible y qué supuesto conviene revisar?",
      "modelo": "Si la escala fuese Rᴅ externo, c=Rᴅ·abs(f)=20 m/s y H=c²/g=40 m. Además debe justificarse que la longitud observada representa el radio de deformación de ese modo."
    }
  ]
});
