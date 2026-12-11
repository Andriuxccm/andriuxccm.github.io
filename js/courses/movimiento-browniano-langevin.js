import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuras} from '../topics/figuras-modelos-fisicos.js';

const course = cursoRama({
  "id": "movimiento-browniano-langevin",
  "title": "Movimiento browniano y ecuación de Langevin",
  "cover": "randomwalks",
  "tagline": "De una trayectoria temblorosa a la difusión medible.",
  "description": "Aprende a separar la fuerza de rozamiento, la agitación térmica y la deriva. Compara los tiempos cortos con los largos y detecta el ruido de la cámara.",
  "lessons": [
    {
      "id": "ensemble",
      "actividades": actividadesFisicas["movimiento-browniano-langevin"]["ensemble"],
      "title": "Una trayectoria no representa todas",
      "idea": "El desplazamiento Δx=x(t)−x(0) puede ser positivo o negativo. El desplazamiento cuadrático medio, ⟨Δx²⟩, promedia cuadrados y cuenta la amplitud del movimiento en ambos sentidos.",
      "pregunta": "Muchas partículas parten de cero y la media de sus posiciones sigue en cero. ¿Han permanecido todas quietas?",
      "opciones": [
        "No, las desviaciones de signos opuestos pueden compensarse.",
        "Sí, una media inmóvil implica partículas inmóviles."
      ],
      "diagnostico": "La dispersión contiene información que la media descarta.",
      "pasos": [
        "Cuatro desplazamientos −2, −1, 1 y 2 µm tienen media cero. Sus cuadrados suman 10 µm².",
        "La media cuadrática es 2,5 µm². Su raíz mide una distancia típica, no el camino total recorrido por cada partícula."
      ],
      "practica": "Dos partículas se desplazan −3 y +3 µm. ¿Cuánto valen el desplazamiento medio y el cuadrático medio?",
      "respuesta": "0 µm y 9 µm².",
      "solucion": "Al cuadrar desaparece el signo.",
      "reto": "Un registro menciona desplazamiento medio cero y desplazamiento cuadrático medio cero exactamente. ¿Pudo haber desplazamientos finales no nulos en esa muestra?",
      "modelo": "No. Un promedio de cuadrados no negativos solo es cero si todos son cero. Sí pudieron moverse entre el comienzo y el final y regresar al punto inicial.",
      "widget": figuras['movimiento-browniano-langevin']
    },
    {
      "id": "memoria",
      "actividades": actividadesFisicas["movimiento-browniano-langevin"]["memoria"],
      "title": "Cuánto tarda en olvidarse la velocidad",
      "idea": "La ecuación de Langevin en un eje es m dv/dt=−γv+ξ(t)+F. m es masa, γ el coeficiente de arrastre, ξ la fuerza fluctuante y F la fuerza externa. Suponemos baño en equilibrio y ruido de media cero.",
      "pregunta": "Si se apaga una fuerza constante sobre una esfera en un líquido, ¿debe desaparecer instantáneamente su velocidad media?",
      "opciones": [
        "No, con inercia se relaja gradualmente.",
        "Sí, el rozamiento borra la inercia en un instante."
      ],
      "diagnostico": "La escala de relajación puede ser corta pero finita.",
      "pasos": [
        "Con F=0 después del apagado, la media satisface m d⟨v⟩/dt=−γ⟨v⟩. La solución es v₀ exp(−t/τ), con τ=m/γ.",
        "Tras τ la media conserva aproximadamente el 37 % de v₀. Una partícula individual sigue fluctuando."
      ],
      "practica": "Si m se duplica con γ fija, ¿qué pasa con τ?",
      "respuesta": "Se duplica.",
      "solucion": "τ es masa dividida entre arrastre.",
      "reto": "En dos ensayos la velocidad media decae a la mitad en el mismo tiempo. ¿Basta para concluir que las masas son iguales?",
      "modelo": "No. Solo se identifica el cociente m/γ, pues la semivida es τ ln 2. Dos masas distintas con arrastres proporcionados dan igual decaimiento."
    },
    {
      "id": "regimenes",
      "actividades": actividadesFisicas["movimiento-browniano-langevin"]["regimenes"],
      "title": "De inercia a difusión",
      "idea": "Para el modelo libre en equilibrio, el desplazamiento cuadrático medio en un eje es 2D[t−τ(1−exp(−t/τ))]. D es difusividad. A tiempos largos domina 2Dt. A tiempos cortos domina (kBT/m)t².",
      "pregunta": "En un tiempo mucho menor que τ, ¿el desplazamiento recuerda la velocidad inicial?",
      "opciones": [
        "Sí.",
        "No, cada intervalo es completamente independiente."
      ],
      "diagnostico": "A escalas muy cortas la velocidad tiene tiempo de cambiar muy poco.",
      "pasos": [
        "En el tramo balístico, al duplicar t el cuadrático medio se multiplica por cuatro. La distancia típica crece aproximadamente como t.",
        "En el tramo difusivo, al duplicar t el cuadrático medio se duplica. La distancia típica crece como √t."
      ],
      "practica": "Una medición pasa de 4 a 16 µm² cuando se duplica el tiempo. ¿Qué régimen puro es compatible?",
      "respuesta": "El balístico.",
      "solucion": "El factor observado es cuatro, aunque dos puntos solos no bastan para identificar el modelo.",
      "reto": "La varianza por eje crece linealmente con pendiente 6 µm²/s a tiempos largos y sin deriva. ¿Qué D se deduce? ¿Cambiaría si la pendiente fuese la del desplazamiento cuadrático tridimensional isotrópico?",
      "modelo": "En un eje la pendiente es 2D y D=3 µm²/s. En tres dimensiones sería 6D y D=1 µm²/s."
    },
    {
      "id": "equilibrio",
      "title": "Vincular arrastre y ruido térmico",
      "idea": "La relación de Einstein es D=kBT/γ para este modelo. Bajo fuerza constante débil la velocidad de deriva terminal es F/γ. Por tanto D=kBT μ, donde μ=⟨v⟩/F es la movilidad.",
      "pregunta": "En el modelo libre en equilibrio, al duplicar γ dejando fija la temperatura, ¿se duplica D?",
      "opciones": [
        "No, se reduce a la mitad.",
        "Sí, un mayor contacto produce siempre más difusión."
      ],
      "diagnostico": "La relación combina agitación y disipación. Mayor arrastre implica menor movilidad.",
      "pasos": [
        "Si bajo 4 pN se observan 2 µm/s, γ=2 pN·s/µm. Con kBT=0,004 pN·µm, D=0,002 µm²/s.",
        "Compara con la pendiente del cuadrático medio después de descontar la deriva. Un desacuerdo invita a revisar calibración, equilibrio o modelo de fricción."
      ],
      "practica": "En el mismo baño, una partícula tiene el doble de movilidad. ¿Qué relación hay entre sus difusividades?",
      "respuesta": "La más móvil tiene el doble de D.",
      "solucion": "kBT permanece común.",
      "reto": "Con fuerza uniforme, todas las trayectorias se desplazan hacia la derecha y además se dispersan. ¿Puedes igualar directamente ⟨Δx²⟩ a 2Dt en tiempos largos?",
      "modelo": "No. La media al cuadrado añade un término de deriva. La varianza ⟨Δx²⟩−⟨Δx⟩² recupera el ensanchamiento difusivo en el modelo."
    },
    {
      "id": "camara",
      "title": "Lo que añade una medición imperfecta",
      "idea": "Si cada posición observada suma un error independiente de media cero y varianza σ², el error de una diferencia entre dos fotogramas distintos tiene varianza 2σ². Un modelo difusivo con exposiciones cortas da 2Dt+2σ² en un eje sin deriva.",
      "pregunta": "Una esfera inmóvil cambia de posición aparente entre fotogramas. ¿Es suficiente para probar movimiento térmico?",
      "opciones": [
        "No.",
        "Sí, cualquier vibración de píxeles es difusión."
      ],
      "diagnostico": "La localización tiene incertidumbre propia.",
      "pasos": [
        "Una recta experimental tiene pendiente 0,8 µm²/s e intercepto 0,02 µm². Las estimaciones son D=0,4 µm²/s y σ=0,1 µm.",
        "Mide una partícula fijada para comprobar la contribución instrumental. Si los errores están correlacionados o la exposición es larga, la expresión requiere revisión."
      ],
      calculo: {"answer": 0.08, "unit": "µm²"},
      "practica": "Si σ=0,2 µm, ¿cuál es el intercepto esperado a retrasos positivos en ese ajuste?",
      "respuesta": "0,08 µm².",
      "solucion": "Dos veces 0,2² da 0,08. En retraso exactamente cero se resta el mismo fotograma y el desplazamiento es cero.",
      "reto": "Dos cámaras miden la misma pendiente pero distintos interceptos en el régimen difusivo. ¿Sugiere eso por sí solo dos temperaturas del baño?",
      "modelo": "No. El mismo D es compatible con igual pendiente y dos precisiones de localización distintas. El intercepto depende del error de posición y otras propiedades instrumentales."
    }
  ],
  "subject": "physics"
});

course.examen.push({
  "leccion": "camara",
  "pregunta": "En un eje, el desplazamiento cuadrático medio observado es 2,0 µm² al cabo de 3 s y 3,2 µm² a los 5 s. El movimiento es difusivo y el error de localización añade la misma constante a ambas medidas. ¿Cuánto vale el coeficiente de difusión?",
  "respuesta": 0.3,
  "unidad": "µm²/s",
  "solucion": "La diferencia entre mediciones elimina la constante. La pendiente es (3,2−2,0)/(5−3)=0,6 µm²/s. En una dimensión la pendiente es 2D, así que D=0,3 µm²/s.",
  "variante": "Cálculo",
  "tol": 1e-06
});

export default course;
