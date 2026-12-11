// Cada banco usa una pregunta numérica y una que exige justificar qué sucede en un caso especial.
const numerico = (leccion, pregunta, respuesta, solucion) => ({
  leccion, pregunta, respuesta, solucion, tol:0, variante:'Cálculo con datos variables'
});
const abierto = (leccion, pregunta, solucion) => ({
  leccion, pregunta, solucion, variante:'Caso límite'
});

export function extrasAlgebras(id, seed=1) {
  const n=2+Math.abs(Math.trunc(seed))%8;
  switch(id) {
    case 'orden-reticulos':
      return [
        numerico('cotas',
          `Un archivo admite bloques cuyo tamaño es cualquier divisor positivo de ${30*n} bytes. Se ordenan por divisibilidad. Un bloque debe ser cota superior de tamaños ${2*n} y ${3*n}. ¿Qué tamaño tiene el menor que cumple esto, en bytes?`,
          6*n, `Los tamaños obligan a que el cociente por ${n} sea múltiplo tanto de 2 como de 3. El primer valor admisible es 6·${n}=${6*n}, que además divide a ${30*n}.`),
        abierto('reticulo','Entre los números reales estrictamente positivos con su orden habitual, ¿tiene ínfimo el conjunto de todos ellos dentro de ese mismo orden? ¿Qué ocurre si solo tomas dos números concretos?',
          'Cualquier candidato positivo c deja fuera un número menor, por ejemplo c/2. Ni siquiera existe una cota inferior positiva del conjunto entero. Para dos valores, en cambio, el menor de ambos pertenece al orden y es su ínfimo. Ser retículo solo exige resolver parejas.')
      ];
    case 'algebra-universal':
      return [
        numerico('libres',
          `Una función envía palabras a enteros, preserva la concatenación como suma y cumple f(ab)=${2*n+3} y f(b)=${n}. ¿Cuánto vale f(aab)?`,
          3*n+6, `f(a)=${2*n+3}−${n}=${n+3}. La palabra aab aporta dos veces esa cantidad y una vez ${n}, dando ${3*n+6}.`),
        abierto('homomorfismos','Entre dos copias de los enteros con suma y con una constante distinguida igual a 1, se propone f(x)=0 para todo x. ¿Es un homomorfismo?',
          'Conserva la suma porque 0+0=0, pero f(1)=0 y la constante distinguida del destino es 1. Al fallar una operación de la firma, que aquí tiene cero entradas, no es un homomorfismo.')
      ];
    case 'anillos-asociativos':
      return [
        numerico('modulos',
          `En el módulo de restos enteros módulo ${6*n}, una señal avanza seis marcas en cada pulso desde cero. ¿Cuál es el primer número positivo de pulsos tras el que vuelve al origen?`,
          n, `Tras k pulsos está en la clase de 6k. Para volver se necesita que ${6*n} divida a 6k, es decir, que ${n} divida a k. El menor k positivo es ${n}.`),
        abierto('matrices','Una matriz real P cumple P²=P y además tiene inversa. ¿Qué matrices así existen en dimensión dos?',
          'Multiplicar por la inversa a la izquierda convierte P²=P en P=I. La identidad sí cumple ambas condiciones. Las proyecciones sobre una recta son ejemplos idempotentes, pero pierden información y carecen de inversa.')
      ];
    case 'algebras-no-asociativas':
      return [
        numerico('asociador',
          `Un producto bilineal tiene tabla aa=b, ab=${n}a, ba=0 y bb=0. ¿Qué coeficiente de a tiene la expresión ((2a)a)a−(2a)(aa)?`,
          -2*n, `El primer término es (2b)a=0. El segundo es (2a)b=${2*n}a. Al restar queda ${-2*n}a.`),
        abierto('jordan','En el cuerpo con dos elementos, alguien propone definir A∘B=(AB+BA)/2 para todas las matrices sobre ese cuerpo. ¿Determina eso el producto?',
          'En ese cuerpo 2=0 y no tiene inverso. Incluso para A=B=I el numerador es cero, y la ecuación 2C=0 la satisface cualquier matriz C. La expresión no determina un producto; la construcción mediante esa media necesita que 2 sea invertible.')
      ];
    case 'algebra-homologica':
      return [
        numerico('cociente',
          `En un complejo con un vértice y un lazo e, las dos caras tienen bordes ${2*n}e y ${3*n}e. ¿Cuántas clases distintas hay en H₁?`,
          n, `Todos los enteros representan ciclos. Cada borde es múltiplo de ${n}e y la diferencia entre los dos bordes dados vale ${n}e. Por tanto se identifican exactamente los coeficientes congruentes módulo ${n}, que dan ${n} clases.`),
        abierto('exactitud','En un complejo todas las flechas son cero. ¿Puede ser exacto en un grado cuyo grupo tiene dos elementos?',
          'No. La imagen entrante contiene solo el cero, pero el núcleo de la flecha que sale es todo el grupo y contiene también al otro elemento. Para flechas cero, la exactitud solo se da en grados con grupo cero.')
      ];
    case 'teoria-k':
      return [
        numerico('estable',
          `En una base de dos puntos P y Q, la clase [E]−[F] tiene rango virtual ${n} en P y −1 en Q. F tiene rango ${n+2} en P y 4 en Q. ¿Cuál es la suma de las dimensiones de las dos fibras de E?`,
          2*n+5, `La fibra de E en P tiene dimensión ${n}+${n+2}=${2*n+2}. La de Q tiene dimensión 4−1=3. La suma pedida es ${2*n+5}.`),
        abierto('diferencias','En un sistema abstracto de sumas directas se impone la relación X⊕X≅X para cierto objeto X. ¿Qué obliga esto a decir sobre su clase en el grupo de Grothendieck? ¿Demuestra que X ya era el objeto cero?',
          'En el grupo, 2[X]=[X] permite restar [X] y obtener [X]=0. Esta cancelación tiene lugar tras formar el grupo. El sistema inicial puede tener elementos idempotentes distintos de cero; la igualdad de clases no prueba que X fuera cero.')
      ];
    case 'grupos-lie':
      return [
        numerico('tangente',
          `En un plano con coordenadas en metros, una rueda gira en sentido antihorario a ${n} radianes por segundo. En el instante de la lectura una marca está en (3,−2) respecto al centro fijo. ¿Cuál es la componente horizontal de su velocidad, en m/s?`,
          2*n, `El giro instantáneo de (x,y) lleva la velocidad en la dirección (−y,x), multiplicada por la velocidad angular. La componente horizontal es ${n}·2=${2*n} m/s.`),
        abierto('recubrimiento','Las rotaciones y reflexiones de un plano forman el grupo O(2). ¿Puede una trayectoria continua de matrices de O(2) partir de la identidad y terminar en una reflexión?',
          'Una matriz ortogonal tiene determinante +1 o −1. El determinante es continuo, por lo que a lo largo de un intervalo no puede cambiar de +1 a −1 sin tomar el valor 0. La identidad y una reflexión están por tanto en componentes distintas.')
      ];
    default: return [];
  }
}
