import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "biofisica-medicion",
  "title": "Biofísica y medición de sistemas vivos",
  "cover": "bodyphysics",
  "subject": "physics",
  "tagline": "Cómo interpretar fuerzas, flujos y señales en un modelo físico de un sistema vivo.",
  "description": "Investiga palancas, difusión, membranas eléctricas y recuentos fluorescentes en montajes de laboratorio idealizados. Compara los datos con los supuestos de cada modelo.",
  "lessons": [
    {
      "id": "palanca",
      "actividades": actividadesPrevias["biofisica-medicion"]["palanca"],
      "title": "El brazo que equilibra una fuerza",
      "idea": "El momento tiene magnitud Fd cuando d es la distancia perpendicular desde el eje a la línea de acción. Para equilibrio estático la suma de momentos y la de fuerzas deben anularse.",
      "pregunta": "Una pesa cuelga de una barra horizontal con eje fijo. Para equilibrarla, ¿necesitas menos fuerza si puedes aplicarla perpendicularmente más lejos del eje?",
      "opciones": [
        "Sí.",
        "No, la fuerza depende solo del peso."
      ],
      "diagnostico": "Lo que debe equilibrarse en rotación es el momento de la fuerza.",
      "pasos": [
        "Un peso de 5 N a 0,24 m produce 1,2 N·m. Si un cable genera un momento opuesto con brazo efectivo de 0,04 m, necesita 30 N.",
        "El eje también ejerce una reacción. No hace falta que cable y pesa tengan la misma magnitud para que se compensen sus momentos."
      ],
      calculo: {"answer": 20, "unit": "N"},
      "practica": "Con la misma carga y brazo efectivo de cable de 0,06 m, ¿qué fuerza hace falta?",
      "respuesta": "20 N.",
      "solucion": "Divide 1,2 N·m entre 0,06 m.",
      "reto": "Una maqueta horizontal del antebrazo sostiene una pesa vertical de 8 N a 0,20 m del eje. El cable se ancla a 0,05 m del eje y tira a 30° respecto de la barra. ¿Qué tensión exige el equilibrio sin peso de la barra?",
      "modelo": "El brazo perpendicular del cable es 0,05 sen 30°=0,025 m. El momento de la pesa es 1,6 N·m y la tensión requerida es 64 N."
    },
    {
      "id": "difusion",
      "title": "Cruzar una membrana",
      "idea": "Para una lámina uniforme en estado estacionario, J=D(Cizq−Cder)/L. J es el flujo hacia la derecha por área y tiempo, D el coeficiente de difusión, C la concentración y L el grosor. El modelo supone igual reparto en las interfaces.",
      "pregunta": "Hay más partículas de soluto a la izquierda de una lámina permeable. En difusión pasiva ideal y sin fuerzas externas, ¿qué lado gana partículas en promedio al principio?",
      "opciones": [
        "El derecho.",
        "El izquierdo."
      ],
      "diagnostico": "Aunque hay cruces en ambas direcciones, desde el lado más poblado suele haber más cruces.",
      "pasos": [
        "Con D=2 µm²/s, diferencia de 6 partículas/µm³ y grosor de 3 µm, J=4 partículas/(µm²·s).",
        "Si el área es 5 µm², pasan en promedio 20 partículas netas por segundo. El flujo neto no cuenta todos los cruces individuales."
      ],
      "practica": "Con las mismas concentraciones y doble grosor, ¿qué ocurre con el flujo neto?",
      "respuesta": "Se reduce a la mitad.",
      "solucion": "El gradiente de concentración a lo largo de la lámina se divide entre dos.",
      "reto": "Dos membranas transmiten el mismo número neto de moléculas por segundo. La segunda tiene el triple de área. ¿Deben tener la misma permeabilidad si la diferencia de concentración es idéntica?",
      "modelo": "No. La tasa total es área por permeabilidad por diferencia de concentración. La segunda tendría un tercio de la permeabilidad de la primera en este modelo."
    },
    {
      "id": "membrana",
      widget: {kind:'graph',xmin:0,xmax:10,ymin:0,ymax:100,grid:2,gridY:20,axes:{xlabel:'t (ms)',ylabel:'V/V₀ (%)'},params:{tau:{label:'Tiempo RC (ms)',min:1,max:6,value:2,step:0.5,color:'teal'}},curves:[{f:(t,p)=>100*Math.exp(-t/p.tau),color:'blue'}],label:'Descarga de una membrana capacitiva en fracción de la tensión inicial.'},
      "title": "Una envoltura que almacena carga",
      "idea": "Una membrana se modela en pequeña señal como capacitancia C y una resistencia de fuga R en paralelo. Para descarga pasiva V(t)=V₀exp(−t/RC). La constante de tiempo τ=RC combina duración y amplitud.",
      "pregunta": "Dos caras conductoras están separadas por una capa aislante delgada. ¿Puede acumularse carga opuesta a ambos lados?",
      "opciones": [
        "Sí.",
        "No, porque el aislante separa las caras."
      ],
      "diagnostico": "La separación de cargas es precisamente lo que permite almacenar energía electrostática.",
      "pasos": [
        "Con C=20 pF y R=100 MΩ se obtiene τ=2 ms. Tras 2 ms queda un 37 % de la diferencia inicial respecto al equilibrio.",
        "Doblar el área de una membrana homogénea puede duplicar C y reducir R a la mitad. Entonces τ se mantiene aunque ambas propiedades individuales cambien."
      ],
      calculo: {"answer": 4, "unit": "ms"},
      "practica": "Si solo se duplica R y C permanece fija, ¿cuál es la nueva constante de tiempo del ejemplo?",
      "respuesta": "4 ms.",
      "solucion": "El producto RC se duplica.",
      "reto": "Una membrana pasiva se descarga como un condensador a través de una resistencia, con tiempo característico de 6 ms. Una persona deduce de ello que R=60 MΩ. ¿Qué falta? Da dos combinaciones compatibles.",
      "modelo": "Un solo producto no fija los factores. R=60 MΩ con C=100 pF y R=120 MΩ con C=50 pF producen 6 ms. Falta medir uno de ellos u otra respuesta independiente."
    },
    {
      "id": "fotones",
      "title": "Distinguir brillo de cantidad",
      "idea": "La fluorescencia convierte parte de la excitación en fotones emitidos. En un detector lineal sin saturación, el recuento esperado de señal es proporcional al número de emisores, a su brillo y al tiempo de exposición.",
      "pregunta": "Una cámara registra 130 cuentas en una muestra y 30 en un blanco durante igual exposición. ¿Cuántas cuentas atribuirías a la muestra tras corregir el fondo?",
      "opciones": [
        "100.",
        "160."
      ],
      "diagnostico": "El blanco estima una contribución que ya está incluida en la lectura total.",
      "pasos": [
        "En 2 s el recuento corregido de 100 equivale a 50 cuentas/s. Una segunda muestra da 230 con blanco de 30: su señal corregida es 200.",
        "Bajo igual exposición, brillo y eficiencia, esto sugiere el doble de emisores. Apagado, fotoblanqueo y saturación pueden romper la relación."
      ],
      "practica": "A igual exposición, ¿qué razón corregida tienen muestras con lecturas 70 y 120 si el fondo es 20 para ambas?",
      "respuesta": "La segunda tiene el doble de señal.",
      "solucion": "Las señales corregidas son 50 y 100.",
      "reto": "Una muestra pierde la mitad de sus cuentas corregidas al repetir la exposición. ¿Basta para concluir que salió la mitad de las moléculas? Propón una comprobación.",
      "modelo": "No. También puede disminuir el brillo de los emisores por fotoblanqueo o cambiar la iluminación. Un control inmóvil expuesto con la misma secuencia permite comprobar cuánto decae la señal sin pérdida de moléculas."
    },
    {
      "id": "correlacion",
      "title": "Diseñar una medición de difusión",
      "idea": "En una dimensión, para difusión libre sin deriva y errores de localización independientes de desviación σ por imagen, la media observada del desplazamiento cuadrático es 2DΔt+2σ². D es difusión y Δt el intervalo entre imágenes. El término constante procede de restar dos posiciones ruidosas.",
      "pregunta": "Una partícula parece desplazarse aun cuando está pegada al vidrio. ¿Es razonable atribuirlo todo a difusión real?",
      "opciones": [
        "No, puede ser ruido de localización.",
        "Sí, toda variación entre posiciones registradas es movimiento."
      ],
      "diagnostico": "La cámara estima una posición con precisión finita, incluso para una referencia quieta.",
      "pasos": [
        "Si a intervalos de 1 y 3 s se miden 0,18 y 0,42 µm², la pendiente es 0,24/2=0,12 µm²/s. Resulta D=0,06 µm²/s.",
        "El intercepto es 0,18−0,12=0,06 µm². Bajo estas hipótesis 2σ²=0,06 y σ≈0,173 µm. Un marcador inmóvil permite contrastar ese valor."
      ],
      calculo: {"answer": 0.02, "unit": "µm²"},
      "practica": "Si una referencia inmóvil tiene σ=0,10 µm, ¿cuál es su desplazamiento cuadrático medio observado con errores independientes?",
      "respuesta": "0,02 µm².",
      "solucion": "La diferencia usa dos mediciones y sus varianzas se suman: 2 × 0,10²=0,02.",
      "reto": "Dos equipos obtienen igual pendiente y distintos interceptos en sus gráficas de desplazamiento cuadrático medio frente al intervalo entre imágenes, para partículas que difunden libremente en un eje. ¿Es necesario concluir que sus muestras difunden a distinta velocidad?",
      "modelo": "No. Bajo el modelo de difusión libre con ruido independiente, la pendiente fija D y un cambio de precisión de localización modifica el intercepto. Comprobaría con referencias inmóviles, tiempos de exposición y posible deriva sistemática."
    }
  ]
});
