// Cada ficha se muestra junto a las lecciones de su curso.
function ficha(nombre, formula, simbolos, condiciones, ejemplo) {
  return [{nombre, formula, simbolos, condiciones, ejemplo}];
}
const tex = String.raw;
export const formulasRamasMatematicas = {
  'historia-matematica': ficha(
    'Un paso del algoritmo de Euclides', tex`a=bq+r \quad\Longrightarrow\quad \gcd(a,b)=\gcd(b,r)`,
    'a y b son las dos longitudes expresadas en unidades enteras. q es el cociente, r es el resto y gcd representa el máximo común divisor.',
    'Toma enteros positivos con a≥b y divide de modo que 0≤r<b. Si r=0, b es el máximo común divisor.',
    'Para cuerdas de 56 y 24 cm, 56=24·2+8. Toda medida común de 56 y 24 mide el resto 8. Como 24=3·8, la mayor medida común es 8 cm.'),
  'orden-reticulos': ficha(
    'Supremo en el orden de divisibilidad', tex`a\vee b=\operatorname{mcm}(a,b)`,
    'a y b son elementos del orden. El símbolo ∨ indica el supremo, la menor cota superior en ese orden. mcm es el mínimo común múltiplo.',
    'Se usa en los enteros positivos ordenados por divisibilidad o en el retículo formado por todos los divisores positivos de un entero fijo.',
    'Los múltiplos de 4 son 4, 8, 12… Los de 6 son 6, 12… El menor múltiplo común es 12. Cualquier otro múltiplo común es divisible por 12, así que 4∨6=12.'),
  'algebra-universal': ficha(
    'Conservar una operación', tex`h\bigl(f_A(a,b)\bigr)=f_B\bigl(h(a),h(b)\bigr)`,
    'h lleva elementos de la estructura A a la estructura B. f_A y f_B interpretan el mismo símbolo de operación binaria. a y b son entradas de A.',
    'La igualdad debe valer para todas las entradas. Un homomorfismo preserva además cada una de las otras operaciones de la firma, incluidas las constantes.',
    'Lleva cada entero a su resto módulo 3 mediante h. Para 5 y 7, primero sumar da h(12)=0. Primero tomar restos da 2 y 1, cuya suma módulo 3 también es 0.'),
  'anillos-asociativos': ficha(
    'Multiplicación en un anillo cociente', tex`(a+I)(b+I)=ab+I`,
    'a y b son elementos del anillo. I es un ideal y a+I denota la clase de los elementos que difieren de a por un elemento de I.',
    'I debe ser un ideal bilateral para que el producto de clases esté bien definido aunque se cambien los representantes.',
    'En los enteros con I=5ℤ, usa a=7 y b=4. El producto 28 deja resto 3. Si sustituyes 7 por 2 en su clase, obtienes 8, que también deja resto 3.'),
  'algebras-no-asociativas': ficha(
    'Asociador', tex`[a,b,c]=(ab)c-a(bc)`,
    'a, b y c son elementos del álgebra. La yuxtaposición indica su producto. Los corchetes de tres entradas nombran la diferencia entre las dos agrupaciones.',
    'Esta definición fija el signo del asociador. La multiplicación es asociativa si la diferencia vale cero para cada terna.',
    'Con el producto vectorial en ℝ³ toma a=b=e₁ y c=e₂, los dos primeros vectores de la base usual orientada. El primer término es 0. El segundo es e₁×e₃=−e₂. El asociador vale e₂.'),
  'algebra-homologica': ficha(
    'Homología en un grado', tex`H_n=\ker(d_n)/\operatorname{im}(d_{n+1})`,
    'n es el grado. d_n lleva cadenas de grado n al anterior. Su núcleo ker contiene los ciclos. La imagen im de d_(n+1) contiene los bordes. La barra identifica ciclos cuya diferencia es un borde.',
    'En un complejo de grupos abelianos o módulos se requiere d_n∘d_(n+1)=0. Así cada borde pertenece al núcleo.',
    'Si en el grado n los ciclos forman ℤ y los bordes son 3ℤ, dos ciclos son equivalentes cuando difieren en un múltiplo de 3. Quedan tres clases, por lo que H_n=ℤ/3ℤ.'),
  'teoria-k': ficha(
    'Rango de una diferencia virtual', tex`\operatorname{rk}([E]-[F])=\dim E-\dim F`,
    'E y F son espacios vectoriales sobre un punto. Los corchetes indican sus clases. rk significa rango y dim significa dimensión.',
    'En K⁰ de un punto para espacios complejos de dimensión finita, la clase queda determinada por ese entero. Sobre una base general, el rango se calcula en cada fibra y puede perder información.',
    'Con E de dimensión 2 y F de dimensión 5, la clase tiene rango −3. Añadir a ambos el mismo espacio de dimensión 4 da 6−9=−3.'),
  'grupos-lie': ficha(
    'Exponencial de un generador nilpotente', tex`N^2=0\quad\Longrightarrow\quad\exp(tN)=I+tN`,
    'N es una matriz cuadrada, N² es su producto consigo misma, I es la identidad y t mide el parámetro del movimiento.',
    'Usa la exponencial matricial. Cuando N²=0, todas las potencias de orden dos o superior se anulan.',
    'Sea N(x,y)=(y,0). Aplicarla dos veces da cero. En t=3 la exponencial envía (2,4) a (2,4)+3(4,0)=(14,4).'),
  'algebra-multilineal': ficha(
    'Evaluación de una forma lineal', tex`F(v)=\sum_{i=1}^{n}v_i\,F(b_i)`,
    'F es una forma lineal, b_i es el i-ésimo vector de una base de n vectores y v_i es la coordenada de v en esa base. Σ suma todas las contribuciones.',
    'Las coordenadas v_i y las lecturas F(b_i) deben referirse a la misma base.',
    'Una sonda da 4 en b₁ y −1 en b₂. Para v=2b₁+3b₂, multiplica cada lectura por su coordenada y suma. Sale 2·4+3·(−1)=5.'),
  'teoria-modelos': ficha(
    'Preservación de una relación', tex`R_A(a,b)\;\Longleftrightarrow\;R_B(h(a),h(b))`,
    'R_A y R_B indican si hay relación entre dos objetos en las estructuras A y B. h cambia sus nombres. La doble flecha significa que las dos afirmaciones tienen el mismo valor de verdad.',
    'Si el lenguaje consta solo de una relación binaria y la igualdad, una biyección h es un isomorfismo cuando esta equivalencia vale para todas las parejas. Con más símbolos hay que comprobarlos también.',
    'En A solo hay la flecha P→Q. En B solo hay 3→1. La biyección P↦3, Q↦1 conserva esa flecha y también la ausencia de la flecha inversa y de los dos bucles.'),
  'homotopia': ficha(
    'Deformación continua entre dos caminos', tex`H(s,t)=(1-t)f(s)+t\,g(s)`,
    's señala una posición a lo largo del camino, t es el tiempo de deformación y H es la posición intermedia entre f(s) y g(s).',
    'Los caminos f y g deben ser continuos en un mismo conjunto convexo de un espacio vectorial real. Se toma 0≤t≤1. Si ambos caminos comparten extremos, estos quedan fijos.',
    'En el plano toma f(s)=(s,0) y g(s)=(s,s(1−s)), para 0≤s≤1. En s=1/2 y t=1/2, H=(1/2,1/8). En s=0 y s=1 la altura siempre es cero.'),
  'geometria-simplectica': ficha(
    'Área orientada en el plano de fases', tex`\omega(u,v)=u_qv_p-u_pv_q`,
    'ω es la forma simpléctica del plano. u y v son dos flechas. Los subíndices q y p indican sus componentes de posición y momento.',
    'En coordenadas canónicas con la convención ω=dq∧dp. El signo depende del orden de las dos flechas.',
    'Para u=(2,1) y v=(1,3), el área orientada es 2·3−1·1=5. Al intercambiar las flechas se obtiene 1·1−3·2=−5.'),
  'dimension-fractal': ficha(
    'Dimensión de copias a una misma escala', tex`d=\frac{\log N}{\log(1/r)}`,
    'N es el número de copias, r la razón entre una longitud de una copia y la longitud correspondiente del original. d es la dimensión de semejanza. Los dos logaritmos tienen la misma base.',
    'Para un conjunto autosimilar generado por N semejanzas con igual razón 0<r<1, esta dimensión coincide con la de Hausdorff si se cumple la condición del conjunto abierto, que controla los solapamientos.',
    'En el conjunto de Cantor quedan 2 copias a escala 1/3. Sustituye N=2 y 1/r=3. Resulta d=log(2)/log(3)≈0,631.'),
  'teoria-potencial': ficha(
    'Valor medio en el centro de un disco', tex`u(0)=\frac{1}{2\pi}\int_0^{2\pi}u(R\cos\theta,R\sin\theta)\,d\theta`,
    'u es el valor del potencial, R es el radio y θ el ángulo en radianes. La integral reúne los valores alrededor de la circunferencia y la división por 2π da su promedio.',
    'El disco está centrado en el origen. u es armónica en su interior y continua hasta el borde. El promedio uniforme del borde se aplica al centro.',
    'Para un disco de radio 2 con u(x,y)=10+x, el valor de borde es 10+2cos θ. El coseno aporta cero al completar la vuelta. Queda u(0)=10.'),
  'varias-variables-complejas': ficha(
    'Serie geométrica en dos variables complejas', tex`\sum_{n=0}^{\infty}(zw)^n=\frac{1}{1-zw},\qquad |zw|<1`,
    'z y w son números complejos, n es el exponente entero y las barras indican el módulo del producto. Σ suma desde n=0.',
    'La representación por esta serie requiere que el módulo de zw sea menor que 1. La fracción puede tener sentido en puntos donde la serie diverge.',
    'Con z=2i y w=i/4, el producto es −1/2 porque i²=−1. Su módulo es 1/2, así que la serie suma 1/(1+1/2)=2/3.'),
  'funciones-especiales': ficha(
    'Recurrencia de la función gamma', tex`\Gamma(x+1)=x\,\Gamma(x)`,
    'Γ es la función gamma. x es el argumento inicial. El factor que multiplica a Γ(x) es ese mismo x.',
    'Para argumentos reales positivos se deduce integrando por partes en la definición de Γ. El valor inicial Γ(1)=1 permite llegar a todos los enteros positivos.',
    'Desde Γ(1)=1 se obtiene Γ(2)=1·1=1, Γ(3)=2·1=2 y Γ(4)=3·2=6.'),
  'teoria-ergodica': ficha(
    'Media sobre una órbita periódica', tex`\overline f=\frac{1}{p}\sum_{j=0}^{p-1}f(T^j x)`,
    'x es el estado inicial, T es el avance de un paso y Tʲx el estado tras j pasos. f es la lectura del sensor y p es el número de pasos de una vuelta.',
    'La órbita vuelve a x tras p pasos. Si se registra cada paso, esta media coincide con el límite de las medias temporales de esa órbita.',
    'Un sensor registra 2, 8, 2 y vuelve al primer estado. Una vuelta suma 12 en tres pasos. La media temporal tiende a 4 aunque ningún estado dé esa lectura.'),
  'ecuaciones-diferencias-funcionales': ficha(
    'Evolución de la desviación respecto al equilibrio', tex`x_n=L+a^n(x_0-L),\qquad L=\frac{b}{1-a}`,
    'x₀ es el valor inicial, n el número de pasos, a el multiplicador y b la entrada fija por paso. L es el valor que permanece igual al aplicar la regla.',
    'Sirve para la recurrencia x_(n+1)=a·x_n+b con coeficientes constantes y a distinto de 1. La desviación se hace pequeña cuando la magnitud de a es menor que 1.',
    'Si x_(n+1)=−x_n/2+9 y x₀=10, entonces L=6. En n=2 queda 6+(−1/2)²(10−6)=7.'),
  sumabilidad: ficha(
    'Suma de Abel', tex`S=\lim_{r\uparrow1}\sum_{n=0}^{\infty}a_n r^n`,
    'a_n es el término de índice n. El factor rⁿ atenúa los términos tardíos. El límite hace crecer r hacia 1 desde valores inferiores y S designa la suma de Abel.',
    'Se requiere que la serie ponderada converja para 0≤r<1 y que exista un límite finito al retirar la atenuación.',
    'Para 1,−1,1,−1,… la serie ponderada es geométrica de razón −r y suma 1/(1+r). Al llevar r hacia 1 el resultado es 1/2.'),
  'armonico-euclideo': ficha(
    'Convolución de dos señales', tex`(f*g)(x)=\int_{-\infty}^{\infty} f(t)g(x-t)\,dt`,
    'f y g son las señales, x indica dónde se evalúa la salida y t recorre las posiciones del producto. El asterisco representa la convolución.',
    'Para evaluar en un x concreto, el producto del integrando debe ser integrable. Los pulsos acotados de soporte compacto cumplen esta condición.',
    'Si ambos pulsos valen 1 en [0,1] y cero fuera, para x=1/2 el producto vale 1 solo en 0≤t≤1/2. Su integral, el área de ese rectángulo, vale 1/2.'),
  'armonico-abstracto': ficha(
    'Convolución en una rueda finita', tex`(g*f)(n)=\sum_{j=0}^{N-1}g(j)f((n-j)\bmod N)`,
    'N es el número de posiciones de la rueda, f contiene sus lecturas, g contiene los pesos del filtro y n es la posición de salida. j cuenta el desplazamiento del peso.',
    'Se usa el grupo cíclico de N posiciones con la convención de suma sin dividir entre N. Para un filtro que promedia, sus propios pesos deben sumar 1.',
    'En una rueda con valores (1,2,4,8), toma pesos 1/2 en j=0 y j=1, y cero en los demás. La posición 0 toma las lecturas 1 y 8, porque −1 módulo 4 es 3. Sale 4,5.'),
  'transformadas-integrales': ficha(
    'Transformada unilateral de Laplace', tex`F(s)=\int_0^{\infty}e^{-st}f(t)\,dt`,
    'f(t) es la señal según el tiempo t a partir de cero. s es el parámetro de la transformada. El factor exponencial pondera la señal y F es la salida.',
    'La integral debe converger para el valor elegido de s. Por ejemplo, para una entrada constante converge cuando la parte real de s es positiva.',
    'Para f(t)=2 y s=3 se integra 2e⁻³ᵗ. Una primitiva es −(2/3)e⁻³ᵗ. Entre 0 e infinito resulta 0−(−2/3)=2/3.'),
  'ecuaciones-integrales': ficha(
    'Reducción de un núcleo separable', tex`A=\frac{\int_a^b v(t)f(t)\,dt}{1-\int_a^b v(t)u(t)\,dt}`,
    'Se parte de y(x)=f(x)+u(x)A, con A=∫ v(t)y(t)dt entre a y b. y es la incógnita, f es el dato conocido, y u y v son los factores del núcleo. t es la variable de integración.',
    'Las integrales deben existir y el denominador debe ser distinto de cero. Si se anula, se comprueba la compatibilidad en la ecuación original.',
    'En [0,1], toma f=1, u(x)=x y v=1. El numerador vale 1 y la integral del denominador vale 1/2. Así A=2 y y(x)=1+2x. Su integral es 1+1=2, como se exigía.'),
  'geometria-convexa-discreta': ficha(
    'Área de un polígono de la retícula', tex`A=I+\frac{B}{2}-1`,
    'A es el área en cuadrados unidad, I cuenta los puntos de coordenadas enteras estrictamente interiores y B todos los puntos enteros del borde, incluidos los que quedan entre vértices.',
    'El teorema de Pick se aplica a un polígono simple sin agujeros cuyos vértices sean puntos de la retícula entera del plano.',
    'Para el rectángulo de (0,0) a (3,2) hay 2 puntos enteros interiores y 10 de borde. La fórmula da 2+10/2−1=6, igual que base por altura.'),
  'complejos-celulares': ficha(
    'Característica de Euler', tex`\chi(X)=\sum_{k=0}^{d}(-1)^k c_k`,
    'X es el complejo celular, d su dimensión máxima y c_k el número de celdas de dimensión k. χ se lee «ji». Los signos alternan al aumentar la dimensión.',
    'Esta cuenta directa requiere un complejo celular finito. Cuenta cada celda una vez y distingue el interior de una celda de sus caras.',
    'La superficie de un cubo tiene 8 vértices, 12 aristas y 6 caras. Su característica es 8−12+6=2. Si rellenas el interior, aparece una celda tridimensional y queda 2−1=1.'),
  'analisis-global': ficha(
    'Integral de un diferencial exacto', tex`\int_\gamma dF=F(\gamma(b))-F(\gamma(a))`,
    'F es un potencial definido en todo el recorrido. dF describe su cambio local, γ es el camino y a y b son sus parámetros inicial y final.',
    'F debe ser diferenciable con diferencial continuo en el dominio del camino, y γ debe ser suave por tramos. En un camino cerrado los valores extremos coinciden.',
    'En el círculo usa el potencial F(θ)=cos θ. Al recorrer la semicircunferencia desde 0 hasta π la integral vale cos π−cos 0=−2. Al dar una vuelta completa vale 1−1=0.'),
  'procesos-biologicos': ficha(
    'Estimación por captura y recaptura', tex`\widehat N=\frac{Mn}{m}`,
    'N con sombrero es la población estimada. M es el número de individuos marcados y liberados, n el tamaño de la segunda muestra y m el número de marcas observadas en ella.',
    'El cociente exige m>0. Este modelo supone una población cerrada y bien mezclada, marcas reconocibles y la misma probabilidad de recaptura para individuos marcados y sin marcar.',
    'Se liberan 30 individuos marcados. En la segunda muestra se observan 12 marcados de 40. Igualar 12/40 con 30/N da N≈100. Es una estimación a partir de una muestra.')
};
