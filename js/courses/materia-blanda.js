import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "materia-blanda",
  "title": "Materia blanda y coloides",
  "cover": "fluids",
  "subject": "physics",
  "tagline": "Por qué una suspensión se dispersa, una gota se curva y un gel recuerda su forma.",
  "description": "Sigue una partícula en agua, cambia su tamaño y compara el papel de la agitación térmica, la gravedad y la respuesta elástica.",
  "lessons": [
    {
      "id": "difusion",
      "title": "Un paseo sin rumbo fijo",
      "idea": "El movimiento browniano es la agitación irregular debida al medio. En difusión libre en una dimensión, sin deriva, el desplazamiento cuadrático medio cumple ⟨Δx²⟩=2Dt. D es el coeficiente de difusión y t el tiempo.",
      "pregunta": "Dos partículas brownianas parten juntas. Tras muchas repeticiones, ¿puede ser casi cero el desplazamiento medio aunque cada partícula se haya movido?",
      "opciones": [
        "Sí, los signos pueden compensarse.",
        "No, cero indica que se han quedado quietas."
      ],
      "diagnostico": "Los desplazamientos hacia izquierda y derecha se cancelan en una media con signo.",
      "pasos": [
        "Si D=2 µm²/s y esperas 4 s, la media de los cuadrados vale 16 µm².",
        "La raíz de esa cantidad es 4 µm. Esta longitud típica no predice la posición individual de la siguiente partícula."
      ],
      calculo: {"answer": 16, "unit": "s"},
      "practica": "Con el mismo D, ¿qué tiempo hace falta para duplicar esa longitud típica?",
      "respuesta": "16 s.",
      "solucion": "La longitud típica crece como la raíz del tiempo. Duplicarla necesita cuatro veces el tiempo.",
      "reto": "En un eje la media de Δx² pasa de 6 a 24 µm² entre 2 y 8 s. ¿Son ambas observaciones compatibles con difusión constante sin deriva? ¿Qué D sugieren?",
      "modelo": "Sí. Al calcular ⟨Δx²⟩/(2t) se obtiene 1,5 µm²/s en ambos casos. Dos puntos compatibles por sí solos no prueban el mecanismo."
    },
    {
      "id": "tamano",
      "title": "Cuándo se impone la gravedad",
      "idea": "En un líquido quieto, una esfera aislada a muy bajo número de Reynolds alcanza una rapidez de sedimentación proporcional a Δρ·r²/η. Δρ es el contraste de densidad, r el radio y η la viscosidad.",
      "pregunta": "Dos esferas del mismo material tienen radios r y 2r. ¿Qué esfera contiene ocho veces el volumen de la otra?",
      "opciones": [
        "La de radio 2r.",
        "La de radio r."
      ],
      "diagnostico": "El volumen crece con el cubo del radio.",
      "pasos": [
        "Al duplicar r, la fuerza gravitatoria neta se multiplica por ocho. El coeficiente de rozamiento de Stokes, proporcional al radio, se duplica.",
        "La rapidez terminal se multiplica por cuatro porque a esa rapidez se equilibran el peso efectivo y el arrastre."
      ],
      "practica": "Si el radio y el contraste de densidad se mantienen y la viscosidad se duplica, ¿qué sucede con la rapidez terminal?",
      "respuesta": "Se reduce a la mitad.",
      "solucion": "En estas condiciones la rapidez es inversamente proporcional a la viscosidad.",
      "reto": "Dos esferas sedimentan a igual rapidez en el mismo líquido. Una tiene el doble de radio. ¿Qué relación deben guardar sus contrastes de densidad en el régimen de Stokes?",
      "modelo": "La esfera grande debe tener la cuarta parte del contraste. El factor 4 de r² queda compensado por el factor 1/4 de Δρ."
    },
    {
      "id": "superficie",
      "actividades": actividadesPrevias["materia-blanda"]["superficie"],
      "title": "Presión dentro de una gota",
      "idea": "Para una gota con una interfaz esférica, Δp=2γ/R. Δp es presión interior menos exterior, γ es tensión superficial y R el radio. La tensión tiende a reducir el área.",
      "pregunta": "Dos gotas esféricas del mismo líquido en el mismo gas tienen radios distintos. ¿Cuál necesita mayor exceso de presión interna?",
      "opciones": [
        "La pequeña.",
        "La grande."
      ],
      "diagnostico": "La curvatura de la superficie es mayor en la gota pequeña.",
      "pasos": [
        "Con γ=0,05 N/m y R=0,001 m se obtiene 0,10/0,001=100 Pa.",
        "Duplicar R deja 50 Pa. Una película de jabón con dos interfaces necesita contabilizar ambas superficies."
      ],
      calculo: {"answer": 200, "unit": "Pa"},
      "practica": "Una gota tiene radio 0,5 mm con esa misma tensión. ¿Qué exceso de presión predices?",
      "respuesta": "200 Pa.",
      "solucion": "0,5 mm son 0,0005 m y 0,10/0,0005=200.",
      "reto": "Una gota esférica con una sola interfaz muestra 400 Pa de exceso de presión interna con γ=0,04 N/m. ¿Basta esa medida para afirmar que el diámetro es 0,2 mm?",
      "modelo": "Para una sola interfaz esférica R=0,08/400=0,0002 m=0,2 mm. Ese es el radio. El diámetro es 0,4 mm."
    },
    {
      "id": "relajacion",
      widget: {kind:'graph',xmin:0,xmax:12,ymin:0,ymax:105,grid:2,gridY:25,axes:{xlabel:'t (s)',ylabel:'tensión (Pa)'},params:{tau:{min:1,max:8,value:4,step:0.5,label:'Tiempo de relajación (s)',color:'teal'}},curves:[{f:(x,p)=>100*Math.exp(-x/p.tau),color:'blue'}],label:'Relajación de la tensión tras imponer una deformación.'},
      "title": "Un material con memoria",
      "idea": "En el modelo de Maxwell ideal, una deformación impuesta súbitamente deja una tensión σ(t)=σ₀exp(−t/τ). τ es el tiempo de relajación. Este modelo representa un comportamiento específico, no todos los geles.",
      "pregunta": "Deformas un material y mantienes fija la deformación. ¿Puede caer con el tiempo la fuerza necesaria para sostenerla?",
      "opciones": [
        "Sí, si relaja parte de la tensión.",
        "No, la fuerza siempre depende solo de la forma actual."
      ],
      "diagnostico": "En un material viscoelástico también importa cuánto tiempo lleva deformado.",
      "pasos": [
        "Al cabo de τ queda 1/e, cerca del 37 % de la tensión inicial. A los 2τ queda aproximadamente el 14 %.",
        "Si τ=4 s y σ₀=100 Pa, a 4 s se esperan unos 37 Pa. La tensión no desaparece de golpe en ese instante."
      ],
      "practica": "Una muestra tiene τ=8 s y otra τ=2 s. Tras 4 s, ¿cuál conserva mayor fracción de su tensión inicial?",
      "respuesta": "La de τ=8 s.",
      "solucion": "Los exponentes son −0,5 y −2. El primer factor es mayor.",
      "reto": "Una muestra mantiene a tiempos largos el 40 % de la tensión inicial. ¿Podría describir todo el experimento un único elemento de Maxwell con tiempo de relajación finito?",
      "modelo": "Ese modelo predice tensión final cero. Una meseta permanente sugiere añadir una contribución elástica de equilibrio o comprobar si la observación ha durado lo suficiente para descartar una relajación más lenta."
    },
{
  "id": "oscilaciones",
  "title": "Distinguir una respuesta elástica de una viscosa",
  "idea": "En una pequeña oscilación de deformación γ=γ₀ sen(ωt), la tensión es σ=γ₀[G′sen(ωt)+G″cos(ωt)]. G′ es el módulo de almacenamiento y G″ el de pérdidas. Ambos se expresan en pascales.",
  "pregunta": "Dos muestras alcanzan igual tensión máxima al deformarlas periódicamente. ¿Basta la amplitud para concluir que se comportan igual?",
  "opciones": [
    "No, también importa cuándo ocurre el máximo.",
    "Sí, si las amplitudes de deformación coinciden."
  ],
  "diagnostico": "Una respuesta con desfase puede disipar energía de forma distinta.",
  "pasos": [
    "Con deformación máxima positiva, el seno vale 1 y el coseno cero. La tensión en ese instante es γ₀G′.",
    "Cuando γ cruza por cero creciendo, el seno es cero y el coseno vale 1. La tensión entonces es γ₀G″. Dos lecturas en fases distintas permiten separar ambas contribuciones."
  ],
  "practica": "Si γ₀=0,02 y se miden 2 Pa en el máximo positivo y 1 Pa en el cruce ascendente, ¿cuáles son los módulos?",
  "respuesta": "G′=100 Pa y G″=50 Pa.",
  "solucion": "Divide cada tensión por 0,02 y asigna cada una al instante correcto.",
  "reto": "Una muestra tiene igual tensión máxima que otra a la misma deformación sinusoidal. La primera alcanza la tensión máxima junto al máximo de deformación. La segunda la alcanza justo al cruzar cero en sentido ascendente. ¿Qué respuesta domina en cada caso ideal?",
  "modelo": "La primera está en fase y corresponde a almacenamiento elástico. La segunda está adelantada un cuarto de ciclo y corresponde a la contribución viscosa de pérdidas. Igual amplitud no fija el desfase."
}
  ]
});
