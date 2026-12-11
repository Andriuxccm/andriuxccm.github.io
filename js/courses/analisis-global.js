import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "analisis-global",
  "title": "Análisis global en variedades",
  "cover": "multivariable",
  "subject": "math",
  "tagline": "Cómo conectan la forma completa de una superficie y las ecuaciones locales.",
  "description": "Empieza con una temperatura sobre un anillo y termina investigando cuándo una ecuación de difusión tiene solución. Usa derivadas e integrales de una variable.",
  "lessons": [
    {
      "id": "carta",
      widget: {kind:'figure',w:320,h:155,label:'Un mismo punto a la derecha del círculo corresponde a los ángulos cero y dos pi.',draw:({s})=>[
 s('circle',{cx:120,cy:79,r:53,fill:'none',stroke:'var(--blue)','stroke-width':5}),s('path',{d:'M119 79H173',stroke:'var(--teal)','stroke-width':3}),s('circle',{cx:173,cy:79,r:6,fill:'var(--coral)'}),s('text',{x:187,y:83,fill:'var(--ink)',text:'0 y 2π'})
]},
      "title": "Medir una misma vuelta desde dos cartas",
      "idea": "Una variedad es un espacio que se describe localmente mediante coordenadas ordinarias. Una carta asigna esas coordenadas en una zona. Un objeto global debe coincidir al cambiar de carta.",
      "pregunta": "Un punto del círculo tiene ángulo 0 o 2π según la carta. ¿Puede T(θ)=θ representar una temperatura continua y única en toda la circunferencia?",
      "opciones": [
        "No",
        "Sí, cada carta usa números reales"
      ],
      "diagnostico": "Las dos etiquetas representan el mismo punto y le asignarían temperaturas distintas. Un valor global debe ser independiente de la etiqueta.",
      "pasos": [
        "Parametriza el círculo con (cos θ, sen θ). Tras sumar 2π vuelves al mismo punto.",
        "Para una temperatura T necesitas T(θ+2π)=T(θ). T(θ)=cos θ lo cumple.",
        "Si la segunda carta mide φ=θ−π/2, escribe T=cos(φ+π/2). En la zona común ambas expresiones coinciden al traducir coordenadas."
      ],
      "practica": "¿La fórmula T(θ)=sen(θ/2) define una temperatura en todo el círculo?",
      "respuesta": "No.",
      "solucion": "θ=π y θ=3π representan el mismo punto, pero los valores respectivos son 1 y −1.",
      "reto": "Dos cartas se relacionan por φ=θ−π. Una da T=cos(2θ). La otra propone T=cos(2φ). ¿Pueden describir el mismo campo?",
      "modelo": "Sí. Al sustituir θ=φ+π, aparece cos(2φ+2π)=cos(2φ). Además la función es periódica en el círculo."
    },
    {
      "id": "extremos",
      "title": "La importancia de cerrar una superficie",
      "idea": "En una variedad compacta, una función real continua alcanza máximo y mínimo. En un punto extremo interior de una función suave, la derivada en cada dirección tangente es cero.",
      "pregunta": "Tomas T=z sobre la esfera unidad. ¿Dónde están sus temperaturas extremas?",
      "opciones": [
        "En los polos",
        "En todos los puntos del ecuador"
      ],
      "diagnostico": "En el ecuador puedes moverte hacia el norte y aumentar z. En el polo norte ya tienes la mayor altura posible.",
      "pasos": [
        "Todo punto satisface −1≤z≤1. Las alturas 1 y −1 se alcanzan en (0,0,1) y (0,0,−1).",
        "En el polo, el plano tangente es horizontal. La variación vertical de primer orden al moverse en cualquier dirección tangente es cero.",
        "Quita el polo norte. Queda la misma cota 1 y puntos tan próximos a ella como quieras, pero ahora no hay máximo."
      ],
      "practica": "En el hemisferio cerrado z≥0, ¿dónde alcanza z su mínimo? ¿Está obligado a tener derivada cero hacia el interior?",
      "respuesta": "En el ecuador. No.",
      "solucion": "El mínimo es 0 en el borde, desde el que sí se puede avanzar hacia valores mayores.",
      "reto": "Una temperatura suave tiene un único punto crítico en un círculo y toma dos valores diferentes. ¿Es posible?",
      "modelo": "No. La compacidad obliga a alcanzar máximo y mínimo. Como la temperatura no es constante, sus valores difieren y los dos puntos que los alcanzan son críticos."
    },
    {
      "id": "circulacion",
      actividades: [
        {
          "type": "mcq",
          "title": "Un viaje con marcha atrás",
          "prompt": "Una forma angular dθ suma 2π por vuelta antihoraria en el círculo. Caminas una vuelta y media en ese sentido y después media vuelta en sentido horario. ¿Cuál es la integral acumulada?",
          "choices": [
            {
              "t": "2π",
              "ok": true
            },
            {
              "t": "4π",
              "why": "Eso sumaría las longitudes sin atender a la orientación. El tramo horario resta."
            },
            {
              "t": "0",
              "why": "Terminar donde empezaste no obliga a la forma angular a tener integral nula. Queda una vuelta neta."
            }
          ],
          "explain": "La ida aporta 3π. La vuelta de media circunferencia aporta −π. La suma es 2π."
        }
      ],
      "title": "Un potencial local que no encaja en toda la vuelta",
      "idea": "Una forma de grado uno asigna un número a cada desplazamiento tangente de forma lineal. Es exacta si es la diferencial de una función global. Su integral sobre una curva mide la acumulación de esas contribuciones.",
      "pregunta": "En un círculo unidad caminas una vuelta en sentido antihorario. Un contador suma cada pequeño aumento angular. ¿Vuelve el total a cero al volver al punto inicial?",
      "opciones": [
        "No, acumula 2π",
        "Sí, porque el desplazamiento final es cero"
      ],
      "diagnostico": "El contador integra incrementos durante la trayectoria. Que la posición vuelva al inicio no obliga al contador a regresar.",
      "pasos": [
        "En cada arco corto puedes escoger θ y usar su diferencial dθ. Al cambiar de carta por una constante el diferencial coincide.",
        "En una vuelta completa, la integral de esa forma angular es 2π.",
        "Si fuera dF para una función global F, la integral valdría F(final)−F(inicio)=0. La vuelta no nula descarta ese potencial global."
      ],
      "practica": "La forma d(cos θ) se integra sobre media vuelta desde θ=0 hasta π. ¿Qué valor da? ¿Y sobre una vuelta completa?",
      "respuesta": "−2 y 0.",
      "solucion": "La primitiva cos θ está bien definida en todo el círculo. Resta los valores finales e iniciales: −1−1=−2 y 1−1=0.",
      "reto": "Un sensor de circulación acumula 3 unidades al dar una vuelta cerrada. Se anuncia que el sensor mide exactamente los incrementos de un potencial global univaluado. ¿Son compatibles ambas afirmaciones?",
      "modelo": "No. Los incrementos de un potencial global se cancelan en una curva cerrada. Una integral 3 indica que cuesta justificar al menos una de las dos afirmaciones."
    },
    {
      "id": "difusion",
      "title": "Una ecuación que ve toda la circunferencia",
      "idea": "En una circunferencia unidad, el operador de Laplace sobre una función suave es su segunda derivada respecto al ángulo. En la ecuación del calor relaciona la curvatura local con el cambio temporal.",
      "pregunta": "Si T(θ)=cos θ, ¿dónde empieza a bajar la temperatura en la ecuación del calor Tₜ=T″?",
      "opciones": [
        "En el máximo θ=0",
        "En el mínimo θ=π"
      ],
      "diagnostico": "La segunda derivada es −cos θ: negativa en 0 y positiva en π. Un máximo se aplana al difundirse el calor.",
      "pasos": [
        "Calcula T′=−sen θ y T″=−cos θ.",
        "Para la evolución prueba T(θ,t)=A(t)cos θ. Al sustituir, A′cos θ=−Acos θ.",
        "De A′=−A y A(0)=1 sale A(t)=exp(−t). La amplitud se atenúa mientras la media sigue siendo cero."
      ],
      "practica": "Si T(θ,0)=cos(2θ), ¿qué rapidez de atenuación tiene su amplitud?",
      "respuesta": "A(t)=exp(−4t).",
      "solucion": "Dos derivadas angulares multiplican cos(2θ) por −4. La amplitud satisface A′=−4A.",
      "reto": "En un anillo empieza T=3+2sen(3θ). La difusión obedece Tₜ=T″. ¿Cuál es la temperatura límite y cómo depende del tiempo la parte variable?",
      "modelo": "La parte constante permanece en 3. La oscilación tiene amplitud 2exp(−9t), pues sen(3θ) tiene segunda derivada −9sen(3θ). El límite es 3."
    },
    {
      "id": "obstruccion",
      "title": "¿Cuándo existe una solución periódica?",
      "idea": "Si u es suave y periódica, también lo es u′. Integrar u″ en una vuelta da u′(2π)−u′(0)=0. Esto impone una condición global a las fuentes de una ecuación.",
      "pregunta": "¿Puede una función suave periódica satisfacer u″=1 por todo el círculo?",
      "opciones": [
        "No",
        "Sí, elige u=θ²/2"
      ],
      "diagnostico": "La fórmula local tiene la segunda derivada correcta, pero no encaja tras una vuelta. Su primera derivada sube 2π.",
      "pasos": [
        "Para u″=f integra primero en toda la vuelta. La integral de f debe ser cero.",
        "Con f=cos θ sí se cumple y puedes construir u=−cos θ.",
        "También puedes sumar una constante a u. Para elegir una única solución pide por ejemplo que su media sea cero."
      ],
      "practica": "¿Admite solución periódica u″=2+sen θ?",
      "respuesta": "No.",
      "solucion": "El término seno tiene integral cero. El término constante aporta 4π, incompatible con la periodicidad de u′.",
      "reto": "Un técnico propone fuentes f=a+4cos(2θ) en el anillo. ¿Para qué a puede existir un estado periódico u con u″=f? Si existe, da uno.",
      "modelo": "La media de f es a, así que tiene que ser cero. Para a=0 funciona u=−cos(2θ), cuya segunda derivada es 4cos(2θ)."
    }
  ]
});
