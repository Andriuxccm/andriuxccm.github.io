import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "fisica-computacional",
  "title": "Física computacional",
  "cover": "numerics",
  "subject": "physics",
  "tagline": "De actualizar una trayectoria a decidir si una simulación merece confianza.",
  "description": "Construye el movimiento por instantes, detecta una inestabilidad artificial, contrasta resoluciones y estima una magnitud mediante ensayos aleatorios.",
  "lessons": [
    {
      "id": "trayectoria",
      "title": "Avanzar un paso de tiempo",
      "idea": "Dividir el tiempo en pasos h transforma ecuaciones en reglas de actualización. Con Euler explícito, x nueva=x vieja+h·v vieja y v nueva=v vieja+h·a vieja. Las dos fórmulas parten del mismo instante.",
      "pregunta": "En caída vertical ideal desde reposo, con el eje hacia abajo, ¿la rapidez aumenta o disminuye durante la primera décima de segundo?",
      "opciones": [
        "Aumenta.",
        "Disminuye."
      ],
      "diagnostico": "En ese eje la aceleración gravitatoria tiene signo positivo.",
      "pasos": [
        "Toma g=10 m/s² y h=0,1 s. Desde x=0 y v=0, el primer paso da x=0 y v=1 m/s.",
        "En el segundo paso x=0,1 m y v=2 m/s. La posición exacta a 0,2 s es gt²/2=0,2 m. El método usa velocidades atrasadas para calcular desplazamientos."
      ],
      "practica": "Con h=0,05 s, ¿dónde queda la simulación a los 0,1 s desde el reposo?",
      "respuesta": "En 0,025 m.",
      "solucion": "Tras un paso v=0,5 m/s y x=0. El segundo añade 0,05 × 0,5=0,025 m.",
      "reto": "Una simulación arranca en posición cero y desde el reposo. El programa sigue dando posición cero tras el primer paso de caída libre y rapidez positiva al terminar ese paso. ¿Es contradictorio? ¿Cómo distinguir un error de discretización de una ley física errónea?",
      "modelo": "Es posible con Euler explícito, que usa la velocidad inicial nula al actualizar la posición. Se puede reducir h a tiempo final fijo y contrastar con x=gt²/2 y v=gt."
    },
    {
      "id": "estabilidad",
      widget: {kind:'graph',xmin:0,xmax:7,ymin:-8,ymax:9,grid:1,gridY:2,axes:{xlabel:'paso n',ylabel:'exceso u'},params:{h:{label:'Paso h (s)',min:0.1,max:0.9,value:0.75,step:0.05,color:'teal'}},curves:[{f:(n,p)=>8*Math.exp(-2*p.h*n),color:'blue'}],points:Array.from({length:8},(_,n)=>({x:()=>n,y:p=>8*(1-2*p.h)**n,color:'coral'})),label:'Curva azul de enfriamiento exacto y puntos coral de Euler según el paso elegido.'},
      "title": "Cuando el cálculo inventa oscilaciones",
      "idea": "Con Euler explícito la actualización es u nueva=(1−kh)u vieja. La estabilidad depende del producto sin unidades kh. Que los números decrezcan en magnitud no asegura que sigan una trayectoria física detallada.",
      "pregunta": "Un exceso de temperatura positivo se enfría según du/dt=−ku y k>0. ¿Cruza el equilibrio en la solución exacta?",
      "opciones": [
        "No, decae desde arriba.",
        "Sí, siempre oscila."
      ],
      "diagnostico": "El factor exp(−kt) es positivo para todo tiempo finito.",
      "pasos": [
        "Para k=2 s⁻¹ y h=0,75 s el factor es −0,5. Desde 8 salen −4, 2, −1: magnitud decreciente y signo alterno.",
        "Con h=1,5 s el factor es −2: las oscilaciones crecen. Para decaimiento monótono y positivo elige 0<kh<1."
      ],
      "practica": "Si k=5 s⁻¹ y h=0,1 s, ¿qué valores siguen a 12?",
      "respuesta": "6 y 3.",
      "solucion": "El factor es 0,5 en cada paso.",
      "reto": "Un simulador de enfriamiento aproxima el cambio durante cada intervalo manteniendo la tasa de inicio de ese intervalo. La tasa física es −2 veces el exceso térmico por segundo. El exceso simulado pasa de 4 a −6 y luego a 9. ¿Cuánto dura cada intervalo y qué te dicen esos resultados?",
      "modelo": "La razón es −1,5. Entonces 1−2h=−1,5 y h=1,25 s. Se trata de crecimiento oscilatorio artificial en una ley física de decaimiento."
    },
    {
      "id": "convergencia",
      "actividades": actividadesPrevias["fisica-computacional"]["convergencia"],
      "title": "Una cifra que se puede defender",
      "idea": "La verificación pregunta si se resolvieron bien las ecuaciones escogidas. La validación contrasta ese modelo con observaciones. Si el error dominante es C hᵖ, reducir h a la mitad reduce ese error por un factor 2ᵖ.",
      "pregunta": "Tres aproximaciones son 0,80, 0,90 y 0,95 al dividir h por dos. ¿Prueba su acuerdo progresivo que la ley física inicial es correcta?",
      "opciones": [
        "No, solo informa sobre el cálculo.",
        "Sí, cualquier modelo convergente representa la realidad."
      ],
      "diagnostico": "Dos métodos pueden resolver con precisión el mismo modelo inadecuado.",
      "pasos": [
        "Las diferencias sucesivas son 0,10 y 0,05. Su cociente 2 sugiere orden uno en este rango.",
        "Si el patrón continúa, queda una corrección aproximada de 0,05 a 0,95: el límite estimado es 1,00. Esta extrapolación depende del patrón de error."
      ],
      "practica": "Con resultados 3,00; 3,12; 3,15 al refinar por dos, ¿qué orden sugieren las diferencias?",
      "respuesta": "Orden dos.",
      "solucion": "0,12/0,03=4=2². La siguiente diferencia esperada sería aproximadamente 0,0075.",
      "reto": "Una simulación converge con la malla a 5,02 s y un experimento repetido da 6,1±0,1 s. ¿Qué averiguarías antes de aumentar otra vez la resolución?",
      "modelo": "Verificaría unidades, condiciones iniciales, contorno, calibración e hipótesis físicas. El refinamiento sugiere que el error de malla ya no explica la discrepancia, aunque aún conviene comprobar su cota."
    },
    {
      "id": "muestreo",
      "title": "Medir un área con puntos aleatorios",
      "idea": "En Monte Carlo, cada punto aporta 1 si cae dentro y 0 si cae fuera. La media estima p, la fracción de área. Con N ensayos independientes, el error estándar estimado de la proporción es √(p̂(1−p̂)/N).",
      "pregunta": "Lanzas puntos uniformemente en un rectángulo. Si la mitad cae dentro de una figura fija, ¿qué magnitud estás estimando?",
      "opciones": [
        "Una fracción de área.",
        "La longitud de su contorno."
      ],
      "diagnostico": "La probabilidad de impacto depende del área cubierta cuando el muestreo es uniforme.",
      "pasos": [
        "En un cuadrado de área 4 entran 780 de 1000 puntos en un círculo. La fracción es 0,78 y el área estimada es 3,12.",
        "La incertidumbre estándar aproximada en área es 4√(0,78·0,22/1000)≈0,052. No hace falta que el siguiente ensayo dé la misma estimación."
      ],
      "practica": "¿Por qué multiplicar por cuatro el número de puntos suele reducir el error estándar solo a la mitad?",
      "respuesta": "Porque escala como 1/√N.",
      "solucion": "Esto presupone puntos independientes y la misma distribución.",
      "reto": "Un programa siempre lanza puntos cerca del centro del cuadrado. Tras un millón de puntos el círculo inscrito parece cubrir casi todo. ¿Cómo corregirías la inferencia?",
      "modelo": "La frecuencia estima una probabilidad bajo esa distribución sesgada, no directamente el área. Hay que usar muestreo uniforme o ponderaciones justificadas según la densidad de muestreo."
    },
    {
      "id": "proyectil",
      "title": "Auditar una simulación con varios controles",
      "idea": "Un ensayo de referencia compara una simulación con un caso de solución conocida. Comprobar dimensiones, simetrías, balances y refinamiento del paso permite localizar fallos distintos.",
      "pregunta": "Dos programas coinciden en la altura máxima de un tiro vertical. ¿Podrían compartir el mismo error?",
      "opciones": [
        "Sí, una convención de unidades equivocada afectaría a ambos.",
        "No, dos programas que coinciden verifican la realidad."
      ],
      "diagnostico": "La coincidencia entre implementaciones aporta evidencia parcial, sobre todo si parten del mismo supuesto.",
      "pasos": [
        "Para un tiro vertical desde cero a 10 m/s con g=10 m/s² sin aire, la velocidad es 10−10t. En la cumbre v=0 a 1 s y la altura es 5 m.",
        "Si un programa devuelve 5 m pero no regresa a altura cero aproximadamente a 2 s, acertar la cumbre no basta. Anota también si el error se reduce al disminuir h."
      ],
      "practica": "Un programa da 1 s y 5 m en la cumbre, pero toda la trayectoria posterior es una recta horizontal. ¿Qué observación física contradice?",
      "respuesta": "Tras la cumbre sigue actuando gravedad hacia abajo.",
      "solucion": "Un instante de velocidad cero no implica aceleración cero. Debe comenzar el descenso.",
      "reto": "Una simulación de caída rebota tras tocar el suelo. Las alturas previas al primer choque convergen, pero el rebote cambia al refinar el paso. ¿Qué investigarías y qué caso usarías como control?",
      "modelo": "Revisaría la detección del cruce del suelo, el instante del choque y la regla de restitución. En un rebote ideal con coeficiente 1 y sin pérdidas, debería recuperar la altura inicial. Compararía la convergencia antes y después del evento."
    }
  ]
});
