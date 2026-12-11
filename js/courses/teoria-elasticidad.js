import {actividadesFisicas} from '../topics/actividades-modelos-fisicos.js';
import {cursoRama} from '../topics/curso-rama.js';
import {figuraFisicaEspecializada} from '../topics/figura-fisica-especializada.js';

export default cursoRama({
  "id": "teoria-elasticidad",
  "title": "Teoría de la elasticidad",
  "subject": "physics",
  "cover": "solids",
  "tagline": "De una fuerza aplicada al tensor de tensiones y a los límites del modelo lineal.",
  "description": "Sigue una barra que se estira, una lámina en cizalla y un sólido sometido a cargas combinadas. Aprende a separar el estado de carga de las propiedades del material.",
  "stage": "Física avanzada",
  "level": "Avanzado",
  "lessons": [
    {
      "id": "traccion",
      "actividades": actividadesFisicas["teoria-elasticidad"]["traccion"],
      "title": "La fuerza depende de la sección",
      "idea": "La tensión normal media σ=F/A mide fuerza perpendicular por área, en pascales. La deformación axial pequeña ε=ΔL/L₀ compara el alargamiento con la longitud inicial y carece de unidades. En tracción uniaxial lineal σ=Eε, con E módulo de Young.",
      "pregunta": "Dos barras del mismo material tienen igual longitud y reciben igual fuerza axial. Una tiene el doble de sección. ¿Cuál soporta mayor tensión media?",
      "opciones": [
        "La más delgada.",
        "Las dos por igual."
      ],
      "diagnostico": "La tensión media reparte la fuerza entre el área resistente.",
      "pasos": [
        "Una barra de 2 m y sección 100 mm² soporta 1000 N. Como 100 mm²=10⁻⁴ m², σ=10 MPa. Con E=100 GPa sale ε=10⁻⁴.",
        "Multiplica por 2 m: el alargamiento es 0,0002 m=0,2 mm. Las expresiones suponen pequeñas deformaciones y carga axial centrada lejos de las zonas de agarre."
      ],
      "practica": "La misma barra se corta a la mitad de longitud y se aplica la misma carga. ¿Qué pasa con σ, ε y ΔL?",
      "respuesta": "σ y ε quedan iguales; ΔL se reduce a la mitad.",
      "solucion": "El área y las propiedades siguen iguales. Solo cambia la longitud que multiplica a ε.",
      "reto": "Una probeta de longitud 0,50 m y sección 20 mm² se alarga 0,25 mm con 500 N. En régimen elástico lineal, ¿qué E indican los datos?",
      "modelo": "σ=25 MPa y ε=0,00025/0,50=0,0005. El cociente da E=50 GPa.",
      "widget": figuraFisicaEspecializada("teoria-elasticidad")
    },
    {
      "id": "lateral",
      "actividades": actividadesFisicas["teoria-elasticidad"]["lateral"],
      "title": "La contracción transversal",
      "idea": "En tracción uniaxial y con caras laterales libres, ν=−ε transversal/ε axial es el coeficiente de Poisson. Para un material isótropo las dos deformaciones transversales son iguales. A primer orden, el cambio relativo de volumen es la suma de las tres deformaciones normales.",
      "pregunta": "Una varilla ordinaria se estira y al mismo tiempo se estrecha. ¿La deformación transversal tiene el mismo signo que la axial?",
      "opciones": [
        "No; con tracción positiva la transversal es negativa.",
        "Sí; ambas deformaciones son del mismo material."
      ],
      "diagnostico": "La deformación se define según el cambio de la longitud en la dirección que estás midiendo.",
      "pasos": [
        "Si ε axial=0,002 y ν=0,30, cada ε transversal=−0,0006. Una anchura inicial de 10 mm pierde 0,006 mm.",
        "La variación relativa de volumen vale aproximadamente 0,002−2×0,0006=0,0008. Estrecharse lateralmente no implica reducir el volumen total."
      ],
      "practica": "Con ν=0,50 en el límite incompresible y ε axial=0,001, ¿qué variación relativa de volumen queda a primer orden?",
      "respuesta": "Cero.",
      "solucion": "Las dos deformaciones transversales de −0,0005 compensan a la axial.",
      "reto": "Un laboratorio observa que una muestra con laterales libres se ensancha al estirarla ligeramente en régimen lineal. ¿Contradice eso la definición de ν?",
      "modelo": "No. Si ambas deformaciones son positivas, ν es negativo. Un material con esa respuesta se denomina auxético. Conviene comprobar la dirección de medida y las condiciones laterales."
    },
    {
      "id": "cizalla",
      "actividades": actividadesFisicas["teoria-elasticidad"]["cizalla"],
      "title": "Deslizar caras paralelas",
      "idea": "La tensión cortante media τ=F paralela/A. La deformación de ingeniería γ≈δ/h divide el desplazamiento lateral entre la altura. En régimen lineal τ=Gγ, donde G es el módulo de cizalla. El componente tensorial εxy de cizalla pequeña vale γ/2.",
      "pregunta": "En una capa adherida a una base, la cara superior se desplaza horizontalmente sin levantarse. ¿Qué cambia principalmente en una cizalla pequeña ideal?",
      "opciones": [
        "Los ángulos internos.",
        "La altura de la capa."
      ],
      "diagnostico": "El desplazamiento relativo de caras paralelas inclina líneas que al inicio eran verticales.",
      "pasos": [
        "Para δ=0,1 mm y h=20 mm, γ=0,005. Con G=2 MPa, τ=10 kPa. Si A=0,01 m², F=100 N.",
        "Usar εxy=0,0025 en la fórmula τ=Gγ introduciría un factor dos de error. Las dos convenciones expresan la misma deformación con distinta notación."
      ],
      "practica": "Si se duplica h manteniendo δ y el mismo material, ¿cómo cambia τ?",
      "respuesta": "Se reduce a la mitad.",
      "solucion": "Al duplicar h, γ=δ/h también se reduce a la mitad.",
      "reto": "Un informe da εxy=0,001, G=3 MPa y tensión cortante 3 kPa. ¿Es coherente si εxy es explícitamente el componente tensorial?",
      "modelo": "No en elasticidad lineal isótropa. La deformación de ingeniería es 0,002 y τ=6 kPa. La lectura de 3 kPa correspondería a tomar 0,001 como γ."
    },
    {
      "id": "planos",
      "title": "Qué fuerza recibe una superficie inclinada",
      "idea": "El tensor de tensiones σ produce la tracción t sobre una cara de normal unitaria n mediante t=σn. En tracción uniaxial, la única componente no nula es σxx=S. Resulta t=(Snₓ,0) en el plano.",
      "pregunta": "Un material está bajo tracción solo en dirección x. ¿Puede una cara interior inclinada experimentar una fuerza con componente tangencial?",
      "opciones": [
        "Sí.",
        "No, porque la máquina solo tira en x."
      ],
      "diagnostico": "La descomposición normal y tangencial depende de la orientación de la cara.",
      "pasos": [
        "En una cara con n=(0,6;0,8) y S=100 MPa, t=(60;0) MPa. Su componente normal escalar es t·n=36 MPa.",
        "La magnitud de la componente tangencial es √(60²−36²)=48 MPa. Ambas componentes tienen unidades de fuerza por área de la cara inclinada."
      ],
      "practica": "Para una cara con normal paralela al eje x, ¿qué componentes normal y tangencial hay?",
      "respuesta": "Normal S y tangencial cero.",
      "solucion": "Con n=(1,0) la tracción entera es paralela a la normal.",
      "reto": "Una muestra tiene igual tensión normal S en x e y y cero cizalla en esos ejes. Una cara vertical interna tiene su normal en el plano xy a 45°. ¿Se genera cizalla allí?",
      "modelo": "No. Para toda normal contenida en el plano, t=(S nₓ,S nᵧ)=S n. Es una tracción puramente normal. La igualdad de los dos valores es decisiva."
    },
    {
      "id": "energia",
      "title": "Cuánta energía queda almacenada",
      "idea": "En tracción uniaxial lineal la energía elástica por volumen es u=σε/2=σ²/(2E). Equivale al área bajo la recta del diagrama tensión-deformación. La energía se recupera al descargar idealmente.",
      "pregunta": "Una barra lineal se carga despacio desde fuerza cero hasta F. ¿El trabajo almacenado equivale a F por todo el alargamiento?",
      "opciones": [
        "No, corresponde a la mitad de ese producto.",
        "Sí, porque F es la fuerza final medida."
      ],
      "diagnostico": "Durante la carga la fuerza crece desde cero y su valor medio es F/2.",
      "pasos": [
        "Con σ=20 MPa y E=100 GPa, ε=0,0002. La densidad de energía es 20×10⁶ × 0,0002/2=2000 J/m³.",
        "Si el volumen de referencia es 0,0001 m³, la energía total vale 0,2 J. Una curva con histéresis encerraría un área que indica disipación por ciclo; una recta reversible no la tiene."
      ],
      "practica": "¿Qué pasa con u al duplicar σ sin salir del régimen lineal y con E fijo?",
      "respuesta": "Se cuadruplica.",
      "solucion": "La dependencia es cuadrática en σ.",
      "reto": "Dos barras con igual volumen alcanzan la misma tensión axial. La primera tiene módulo E y la segunda 2E. ¿Cuál almacena más energía? ¿Cambiaría la respuesta si se impusiera la misma deformación?",
      "modelo": "A igual tensión, la más flexible almacena el doble. A igual deformación, u=Eε²/2 y la de módulo 2E almacena el doble. Hay que distinguir qué controla el experimento."
    },
    {
      "id": "contrastar-mediciones",
      "title": "Medir la rigidez cuando el soporte también se deforma",
      "idea": "La deformación de dos piezas en serie se suma. La flexibilidad es el alargamiento por unidad de fuerza. En régimen lineal, un gráfico de alargamiento frente a fuerza tiene como pendiente la flexibilidad.",
      "pregunta": "Una máquina tira de una probeta. El sensor mide cuánto se separan los extremos de todo el montaje. Si el soporte también se estira, ¿qué sucede al atribuir toda la lectura a la probeta?",
      "opciones": [
        "Se sobreestima la flexibilidad de la probeta.",
        "Se subestima la flexibilidad de la probeta."
      ],
      "diagnostico": "El sensor suma al alargamiento de la probeta un alargamiento positivo del soporte.",
      "pasos": [
        "Al aumentar la fuerza en 100 N el montaje se alarga 0,60 mm. Una calibración con una pieza prácticamente rígida indica que el soporte aporta 0,20 mm por cada 100 N.",
        "Resta las dos lecturas para la misma variación de fuerza. A la probeta le corresponden 0,40 mm. Su rigidez incremental es la variación de fuerza dividida por su propio alargamiento: 100/0,40=250 N/mm.",
        "Si el alargamiento total puede variar en ±0,02 mm y el del soporte en ±0,01 mm, los extremos posibles para la diferencia son 0,58−0,21 y 0,62−0,19. La rigidez queda entre 100/0,43 y 100/0,37 N/mm suponiendo exacta la fuerza."
      ],
      "actividades": [
        {
          "type": "numeric",
          "title": "Contrasta el cálculo",
          "prompt": "Con otro soporte, una carga adicional de 90 N alarga 0,50 mm el montaje y 0,20 mm el soporte. ¿Cuál es la rigidez de la probeta en N/mm?",
          "answer": 300.0,
          "wrong": [
            {
              "v": 180.0,
              "why": "Has dividido por el alargamiento del montaje completo."
            }
          ],
          "explain": "La probeta se alarga 0,30 mm. Divide 90 entre 0,30."
        }
      ],
      "practica": "Conoces la rigidez en N/mm. ¿Qué datos faltan para hallar el módulo de Young de una probeta recta y uniforme?",
      "respuesta": "La longitud inicial y el área de la sección transversal.",
      "solucion": "En tracción axial lineal, E=kL/A. Dos probetas del mismo material pueden presentar rigideces diferentes si cambia su geometría.",
      "reto": "Una probeta y su soporte se comportan linealmente. Un incremento de 120 N produce 0,80 mm en total. Otra probeta idéntica montada en un soporte diferente da 0,60 mm con igual incremento. ¿Puedes calcular la rigidez de la probeta? ¿Qué diferencia entre los soportes sí puedes obtener?",
      "modelo": "Hay dos lecturas para tres flexibilidades desconocidas. La diferencia de desplazamiento de los soportes es 0,20 mm a 120 N. La diferencia de flexibilidad es 0,20/120 mm/N. Una calibración independiente de un soporte permitiría aislar la probeta."
    }
  ]
});
