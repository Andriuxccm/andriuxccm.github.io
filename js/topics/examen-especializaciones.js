function bloque(titulo, pasos, casos) {
  return {
    lecciones: [{titulo, pasos: pasos.map(([pregunta, solucion]) => ({pregunta, solucion}))}],
    examen: casos.map(([variante, pregunta, solucion]) => ({variante, pregunta, solucion}))
  };
}

export const especializaciones = {
  "topologia-algebraica": bloque("Levantar una vuelta y reconocer una clase de torsión", [
    ["En una circunferencia, p(z)=z². Si empiezas arriba en z=1 y abajo avanzas media vuelta, ¿qué punto alcanzas arriba?","Al escribir z=eⁱᶿ, elevar al cuadrado duplica el ángulo. Abajo avanzas π y arriba π/2. Terminas en i. Elegir el punto de partida selecciona una de las dos hojas."],
    ["Da una vuelta completa abajo, siempre desde z=1 arriba. ¿Se cierra el camino levantado? ¿Y con dos vueltas?","Una vuelta abajo levanta media vuelta arriba y termina en −1. Dos vueltas levantan una entera y terminan en 1. Los números de vueltas que se cierran forman el subgrupo 2ℤ dentro de π₁(S¹)=ℤ."],
    ["En un espacio con un vértice, un lazo a y una cara que recorre dos veces a, ¿qué relación impone el borde de la cara?","Toda cadena na es un ciclo, pues el borde del lazo es cero. Los bordes de caras son múltiplos de 2a. Al identificar ciclos que difieren en un borde quedan dos clases, par e impar. H₁ es ℤ/2ℤ y la clase de a tiene orden dos, llamado torsión."]
  ], [
    ["Recubrimiento","Un punto da cinco vueltas positivas en la circunferencia. Sobre ella se usa p(z)=z³ y se parte de z=1. ¿En qué punto termina arriba y cuántas vueltas más abajo bastan para volver por primera vez a 1?","El ángulo superior acumulado es 10π/3, equivalente a 4π/3. El extremo es exp(4πi/3). Se necesita una vuelta más abajo para completar seis, que arriba son dos."],
    ["Matriz de bordes","Los grupos de cadenas de dimensiones 2, 1 y 0 son ℤ, ℤ² y ℤ. El borde de la cara es (6,0) y ambos bordes de aristas son cero. ¿Qué clases sobreviven en dimensión 1?","Todos los pares son ciclos. Restar un borde cambia la primera coordenada por un múltiplo de 6 y conserva la segunda. El grupo resultante es ℤ/6ℤ ⊕ ℤ."],
    ["Lazos y orden","Un espacio tiene dos lazos a,b unidos solo por el punto de partida y carece de caras. ¿Puede contraerse el recorrido aba⁻¹b⁻¹? ¿Qué registra su clase en H₁?","El grupo fundamental del ramo es libre en a,b. La palabra está reducida y es distinta de la identidad. En H₁ se suman los recorridos con signo y ambos totales son cero."],
    ["Límite del invariante","Una circunferencia y la unión de una circunferencia con una esfera en un punto tienen H₁=ℤ. ¿Basta para concluir que son homotópicamente equivalentes?","No. La esfera aporta una clase bidimensional que carece de borde y no es borde de ninguna celda tridimensional. H₂ del segundo espacio es ℤ y el del primero es cero."]
  ]),
  "topologia-diferencial": bloque("Contar cruces con orientación", [
    ["Dos curvas del plano pasan por el origen con tangentes (1,0) y (1,2). ¿Generan el plano entre ambas?","El determinante de los dos vectores es 2, distinto de cero. Las curvas se cortan transversalmente, es decir, sus espacios tangentes suman el espacio ambiente."],
    ["La primera mantiene su orientación y la segunda invierte la suya. ¿Qué cambia en el cruce?","El segundo vector cambia de signo. Cambia el signo local del cruce aunque el punto geométrico y la transversalidad permanezcan."],
    ["Para f(x)=x³−x, ¿qué aportaciones con signo tiene la fibra de 0?","Las preimágenes son −1, 0 y 1. La derivada 3x²−1 da signos +, − y +. Todos son puntos regulares. El grado orientado de este mapa propio de rectas orientadas es su suma, 1."]
  ], [
    ["Transversalidad","Las curvas y=x² y y=0 tienen un único punto común. ¿Es transversal el cruce?","Se encuentran en (0,0), pero las dos tangentes allí son horizontales. Su suma es unidimensional. Un cruce aislado puede ser tangencial."],
    ["Grado","Para f(x)=x²−4 entre rectas con su orientación usual, ¿cuál es el grado en el valor regular 0?","Las dos preimágenes −2 y 2 tienen derivadas −4 y 4. Sus contribuciones −1 y +1 se cancelan. El mapa es propio y el grado vale cero."],
    ["Clasificación local","Cerca del origen la altura es h(u,v)=7−u²+3v². ¿Qué tipo de punto crítico hay y cuál es su índice?","El gradiente se anula y el hessiano diagonal tiene valores −2 y 6. Hay silla no degenerada e índice de Morse uno, por una dirección negativa."],
    ["Hipótesis","La función h(x)=x⁴ tiene un mínimo estricto en cero. ¿Admite allí la forma cuadrática no degenerada del lema de Morse mediante coordenadas suaves invertibles?","Su segunda derivada en cero es cero. Un cambio suave invertible conserva el rango del hessiano en un punto crítico. Por tanto ese mínimo es degenerado."]
  ]),
  "geometria-riemanniana": bloque("Moverse en coordenadas polares sin confundir giro y curvatura", [
    ["En el plano con ds²=dr²+r²dθ², ¿qué longitud recorres si r=3 y θ aumenta 0,2 radianes?","A radio constante solo hay desplazamiento angular. La rapidez por radián es r. Recorres 3·0,2=0,6 unidades."],
    ["Si avanzas en una recta por el plano, ¿tienen por qué ser constantes r y la velocidad angular?","No. El sistema polar cambia de base al avanzar. En el dominio r>0 las ecuaciones geodésicas son r″−rθ′²=0 y θ″+2r′θ′/r=0 para parámetro afín; los términos adicionales describen esa base móvil."],
    ["¿Qué parte de la conexión de Levi-Civita produce esos términos?","En estas coordenadas Γʳθθ=−r y Γᶿrθ=Γᶿθr=1/r. Se obtienen de la variación de gθθ=r². La conexión es compatible con la métrica y carece de torsión. Estos coeficientes pueden ser distintos de cero en un plano de curvatura cero."]
  ], [
    ["Longitud","Con métrica ds²=4dx²+dy², un segmento une (0,0) con (3,4). ¿Cuánto mide?","Parametrízalo por (3t,4t), de 0 a 1. La rapidez constante es √(4·9+16)=√52. Esa es la longitud."],
    ["Geodésica","En el plano polar, r=2 y θ=t describen una curva de rapidez constante. ¿Es geodésica con ese parámetro?","Es una circunferencia del plano. El término radial r″−rθ′² vale −2 y no cero. La rapidez constante por sí sola no anula la aceleración covariante."],
    ["Curvatura","Una esfera redonda tiene radio 3 y un cilindro circular tiene radio 3. ¿Tienen igual curvatura gaussiana?","En la esfera ambas curvaturas principales tienen módulo 1/3 y el mismo signo, así que K=1/9. En el cilindro, una es cero en la dirección axial. Allí K=0."],
    ["Camino inverso","Un cilindro de perímetro 10 se despliega como un plano. Dos puntos tienen alturas que difieren en 4 y coordenadas circulares 1 y 9. ¿Cuál es la distancia intrínseca?","La menor diferencia horizontal es 2 al cruzar la costura, en lugar de 8 por el otro lado. La recta del desarrollo mide √(2²+4²)=√20."]
  ]),
  "geometria-algebraica": bloque("Describir funciones sin depender del representante", [
    ["En la parábola y=x², ¿por qué y y x² dan la misma función?","Su diferencia y−x² se anula en todos sus puntos. En el anillo de coordenadas ℝ[x,y]/(y−x²) sus clases coinciden."],
    ["¿Cómo representarías x²y+y² por un polinomio de una variable?","Sustituye y por x². Queda 2x⁴. La aplicación t↦(t,t²) y la proyección al eje x son inversas polinómicas."],
    ["En la recta proyectiva [X:Y], ¿cuándo tiene sentido el número X/Y?","Hace falta Y≠0. Multiplicar X e Y por el mismo escalar no nulo conserva el cociente. En la otra carta se usa Y/X y en el solapamiento ambas coordenadas son recíprocas."]
  ], [
    ["Anillo","En la curva xy=1, ¿representa x una unidad en el anillo real de coordenadas? Da su inverso si existe.","Sí. La relación xy=1 implica que la clase de y es su inversa. La misma conclusión no valdría en todo el plano."],
    ["Mapa","La aplicación real t↦(t,t³) llega a y=x³. ¿Admite una inversa regular sobre toda esa curva?","Sí: (x,y)↦x es una restricción de un polinomio. Ambas composiciones son las identidades usando la ecuación de la curva."],
    ["Carta","El punto proyectivo [6:0] no tiene coordenada X/Y. ¿Representa un punto válido y qué coordenada tiene en otra carta?","Al menos una coordenada es no nula, así que sí. En X≠0 tiene coordenada Y/X=0. [6:0]=[1:0]."],
    ["Multiplicidad","En la recta real, x y x² se anulan en el mismo conjunto. ¿Son iguales los anillos ℝ[x]/(x) y ℝ[x]/(x²)?","No son isomorfos. En el segundo, la clase de x es distinta de cero y su cuadrado es cero. En el primero solo queda ℝ y no hay nilpotentes no nulos."]
  ]),
  "algebra-conmutativa": bloque("Ver una cadena de ideales en un cociente", [
    ["En ℤ/12ℤ, ¿qué clases genera el elemento 4 por multiplicación y suma?","Genera 0,4,8. Este conjunto es un ideal y también un submódulo del anillo visto como módulo sobre sí mismo."],
    ["¿Qué diferencia hay entre el cociente por (4) y localizar invirtiendo 2?","El cociente impone 4=0 y da ℤ/4ℤ. Al invertir 2 en ℤ/12ℤ, la relación 4·3=0 fuerza 3=0 y se obtiene ℤ/3ℤ."],
    ["¿Por qué una cadena creciente de ideales de este anillo termina?","Cada inclusión estricta añade al menos un elemento y el anillo es finito. Esta condición de cadena ascendente caracteriza los anillos noetherianos, incluidos muchos infinitos."]
  ], [
    ["Módulos","En el ℤ-módulo ℤ/18ℤ, ¿cuáles son las clases que se anulan al multiplicar por 3?","3x debe ser múltiplo de 18. Eso exige que x sea múltiplo de 6. Las clases son 0,6,12."],
    ["Dimensión","Si k es un cuerpo, ¿cuál es la mayor longitud de una cadena estricta de ideales primos en k[x]?","Es 1. Por ejemplo (0)⊊(x). Cada primo no nulo está generado por un irreducible y es maximal en este anillo de polinomios en una variable."],
    ["Descomposición","En ℤ, ¿qué ideal es (4)∩(9) y por qué resultan útiles esos dos factores?","Un entero en la intersección es múltiplo de ambos, luego de 36. Los ideales (4) y (9) son primarios con radicales (2) y (3), respectivamente."],
    ["Contraejemplo","¿Detener toda cadena creciente de ideales obliga a detener toda cadena decreciente? Justifica tu respuesta.","ℤ es noetheriano porque todos sus ideales son principales. Sin embargo (2)⊋(4)⊋(8)⊋… es una cadena decreciente infinita."]
  ]),
  "representaciones": bloque("Descomponer una acción de orden tres", [
    ["En el plano real, la rotación de 120° genera una representación de C₃. ¿Puede una recta real pasar a sí misma?","Una recta invariante daría un autovector real. Una rotación de 120° carece de dirección real propia. La representación real es irreducible."],
    ["¿Qué cambia al permitir escalares complejos?","El polinomio λ²+λ+1 se factoriza con dos raíces distintas, ω y ω². Cada autoespacio complejo es una recta invariante y la representación se descompone."],
    ["¿Cómo detecta la traza esa descomposición?","El carácter es la traza de la matriz de cada elemento. En la identidad vale 2 y en cada giro no trivial vale −1. Es la suma de los dos caracteres complejos de dimensión uno."]
  ], [
    ["Proyección","Una involución real intercambia e₁ y e₂. ¿Qué dos direcciones independientes permanecen invariantes y cómo actúa en cada una?","La suma e₁+e₂ queda fija. La diferencia e₁−e₂ cambia de signo. Generan dos subrepresentaciones reales de dimensión uno."],
    ["Multiplicidad","Un carácter complejo de C₂ vale 5 en la identidad y −1 en su otro elemento. ¿Cuántas copias triviales y de signo contiene?","Si hay a triviales y b de signo, a+b=5 y a−b=−1. Se obtienen a=2 y b=3."],
    ["Ortogonalidad","En C₃ los caracteres triviales y χ con valores (1,ω,ω²) se comparan promediando el primero por el conjugado del segundo. Sabiendo 1+ω+ω²=0, ¿qué da el promedio?","Los conjugados son 1,ω²,ω. Su suma es cero y dividirla por 3 sigue dando cero. Los caracteres son ortogonales."],
    ["Cuerpo","Una involución actúa en un plano intercambiando coordenadas. ¿Siguen siendo dos direcciones diferentes la suma y la diferencia de los vectores base en característica 2?","En característica 2 el signo menos coincide con el más. Las dos construcciones dan la misma recta, de modo que esa descomposición deja de funcionar."]
  ]),
  "numeros-algebraicos": bloque("Reconocer ramificación en los enteros gaussianos", [
    ["En ℤ[i], ¿qué vale (1+i)²?","Vale 1+2i+i²=2i. Por tanto 2 y (1+i)² difieren en una unidad, −i."],
    ["¿Qué relación entre ideales se deduce?","Multiplicar un generador por una unidad conserva el ideal. Por ello (2) es el cuadrado del ideal generado por 1+i. Este ideal es primo porque el cociente es el cuerpo de dos elementos."],
    ["¿Por qué se habla de ramificación?","Aparece el mismo primo por duplicado sobre 2. Contrasta con 5=(2+i)(2−i), donde los dos factores de norma 5 no son asociados y corresponden a dos primos distintos."]
  ], [
    ["Factorización","En ℤ[i] alguien afirma que 13 sigue siendo primo. ¿Cómo comprobarías su afirmación?","13=3²+2²=(3+2i)(3−2i). Ambos tienen norma 13 y no son unidades."],
    ["Carácter","Sea χ(n)=0 si n es par, 1 si n≡1 módulo 4 y −1 si n≡3 módulo 4. ¿Cuánto valen χ(15) y χ(3)χ(5)?","15≡3 da −1. También χ(3)χ(5)=(−1)·1=−1. La coincidencia corresponde al producto de clases impares."],
    ["Serie","Se suman χ(n)/n² para n=1,2,… con χ(n)=0 para pares, 1 si n≡1 módulo 4 y −1 si n≡3 módulo 4. ¿Está garantizada la convergencia absoluta?","Sí. El valor absoluto de cada término es como máximo 1/n² y la serie de estos últimos converge."],
    ["Obstrucción","¿Puede un entero gaussiano tener norma 11?","Toda norma vale a²+b². Los cuadrados son 0 o 1 módulo 4, así que la suma nunca es 3. Como 11≡3, es imposible."]
  ]),
  "combinatoria-avanzada": bloque("Recuperar recuentos exactos de datos acumulados", [
    ["F(n) cuenta objetos cuyo periodo mínimo divide a n. Para n=1,2,3,6 da 2,5,4,15. ¿Qué incluye F(2) además de los objetos de periodo 2?","Incluye los de periodo 1. Los de periodo exactamente 2 son 5−2=3."],
    ["¿Cuántos hay de periodo exactamente 6?","Los divisores propios son 1,2,3. Tienen cantidades exactas 2,3 y 4−2=2. Restándolas de 15 quedan 8."],
    ["¿Qué papel tiene la inversión de Möbius aquí?","Si F(n)=Σ f(d) sobre los divisores d de n, entonces f(n)=Σ μ(d)F(n/d). Para 6 esto da 15−4−5+2=8; el último término corrige la doble resta del periodo 1."]
  ], [
    ["Recuperación","En otra colección, 3 objetos tienen periodo que divide a 1, 8 que divide a 2 y 19 que divide a 4. ¿Cuántos tienen periodo mínimo 4?","Los periodos propios divisores de 4 son 1 y 2, ya reunidos en los 8. Quedan 19−8=11."],
    ["Intersecciones","Tres clubes tienen 8 miembros cada uno. Cada pareja comparte 3 personas, incluida una que pertenece a los tres. ¿Cuántas personas distintas hay?","24−9+1=16. Suma tres tamaños, resta las tres intersecciones y repón la triple una vez."],
    ["Extremal","Un grafo simple bipartito tiene 7 vértices repartidos libremente entre sus dos partes. ¿Cuál es el mayor número de aristas posible?","Para partes de tamaños a y 7−a el máximo es a(7−a). Se alcanza con tamaños 3 y 4 y todas las conexiones cruzadas: 12 aristas."],
    ["Información insuficiente","Dos clubes tienen 12 y 15 miembros. ¿Se conoce el tamaño de su unión?","Sin el solapamiento puede variar entre 15 y 27. Un club contenido en el otro y dos clubes disjuntos alcanzan los extremos."]
  ]),
  "categorias": bloque("Seguir un elemento a través de un cuadrado natural", [
    ["Una lista finita tiene entradas en X. Si aplicas f:X→Y a cada entrada, ¿qué ocurre con la longitud?","Las posiciones se conservan incluso si dos imágenes coinciden. El número de entradas queda igual."],
    ["¿Cómo se expresa la naturalidad de la longitud?","Desde una lista en X, medir primero o transformar cada entrada y medir después da el mismo número. En el funtor constante de llegada, cada flecha actúa como la identidad en ℕ."],
    ["¿Qué información contiene la adjunción entre producto con A y funciones desde A?","Da una biyección natural entre funciones X×A→B y funciones X→Bᴬ. La segunda asigna a x la función a↦f(x,a). Evaluar esa función recupera la primera."]
  ], [
    ["Naturalidad","A cada conjunto X se le asigna X×X. ¿Intercambiar las dos coordenadas antes o después de aplicar una función f a ambas cambia el resultado?","No. Ambas rutas llevan (x,y) a (f(y),f(x)). Se ha comprobado el cuadrado para toda f."],
    ["Propiedad universal","Con conjuntos de tamaños 2,3 y 2 para X,A,B, ¿cuántas funciones distintas hay X→Bᴬ?","Bᴬ tiene 2³=8 elementos. Hay 8²=64 funciones. Coincide con las 2⁶ funciones X×A→B."],
    ["Límite","Dos funciones de {1,2,3} a {0,1} son f=(0,1,1) y g=(0,0,1). ¿Por qué subconjunto máximo factoriza toda aplicación h con f∘h=g∘h si exigimos que f y g coincidan en todo el subconjunto?","Solo 1 y 3 tienen iguales imágenes. La imagen de h debe estar en {1,3}. Su factorización por la inclusión es única, lo que describe el igualador."],
    ["Otra categoría","En una categoría ordenada hay flecha x→y exactamente si x≤y. En los enteros, ¿qué objeto es el producto de 3 y 8?","Un producto es la mayor cota inferior. El 3 es ≤3 y ≤8 y toda otra cota inferior es ≤3. La unicidad de la flecha se sigue del orden."]
  ]),
  "operadores": bloque("Distinguir una dirección propia de una dirección aproximada", [
    ["En ℓ², define T por (Tx)ₙ=xₙ/n. ¿Qué pasa con el vector unidad eₙ?","Se obtiene (1/n)eₙ. Cada 1/n es un autovalor."],
    ["¿Existe un vector no nulo al que T envíe a cero? ¿Entonces tiene T inversa acotada?","No hay núcleo, pero no existe inversa acotada sobre su imagen. Los eₙ tienen norma uno y sus imágenes tienden a cero. La inversa tendría que amplificarlas por factores n."],
    ["¿Por qué T es compacto y qué revela 0 sobre el espectro?","Borrar las coordenadas después de N da operadores de rango finito con error de norma 1/(N+1). Su límite T es compacto. El cero es espectral sin ser autovalor. La imagen contiene las sucesiones finitas y es densa, pero no contiene (1/n), cuya preimagen sería (1,1,…)."]
  ], [
    ["Autoadjunción","En ℝ² con el producto escalar usual, T(x,y)=(2x+y,x+2y). ¿Qué direcciones perpendiculares diagonalizan T?","La matriz es simétrica. T(1,1)=3(1,1) y T(1,−1)=(1,−1). Estas direcciones ortogonales generan el plano."],
    ["Compacidad","En ℓ², la identidad lleva los vectores eₙ a sí mismos. ¿Tiene la sucesión de imágenes una subsucesión convergente en norma?","La distancia entre distintos eₙ es √2. Ninguna subsucesión es de Cauchy. La imagen de la bola unidad no es relativamente compacta."],
    ["Espectro","D(x)ₙ=(2+1/n)xₙ en ℓ². ¿Hay un autovector de D para 2? ¿Puede D−2I tener inversa acotada?","La igualdad fuerza xₙ/n=0 para cada n, luego x=0. Las imágenes (D−2I)eₙ tienden a cero aunque los originales tengan norma uno. No hay inversa acotada."],
    ["Contraejemplo","¿Una matriz real con todos los autovalores reales admite siempre una base ortonormal de autovectores?","La matriz con filas (1,1) y (0,1) tiene autovalor 1 doble, pero un solo autoespacio de dimensión uno. La hipótesis de simetría en el teorema espectral importa."]
  ]),
  "variaciones": bloque("Comprobar el segundo cambio de energía", [
    ["En [0,1], J(y)=∫(y′)² con y(0)=0 e y(1)=1. Prueba la recta y=t y pertúrbala como t+εη. ¿Qué exige el contorno?","Que η(0)=η(1)=0. Así la perturbación conserva ambos extremos."],
    ["Al expandir el cuadrado, ¿qué ocurre con el término lineal?","J=1+2ε∫η′+ε²∫(η′)². La integral de η′ es η(1)−η(0)=0, así que la recta es estacionaria."],
    ["¿La recta minimiza realmente y de forma única entre curvas C¹ admisibles?","El término restante es no negativo. Solo se anula si η es constante; por el contorno esa constante debe ser cero. Esto da mínimo global único. La segunda variación es 2∫(η′)²."]
  ], [
    ["Extremo libre","J(y)=∫₀¹(y′)² y solo se fija y(0)=3. ¿Qué curva tiene el coste mínimo y qué derivada debe tener al final?","La constante y=3 tiene coste cero y es única entre C¹ con ese coste. La condición natural del extremo libre es 2y′(1)=0."],
    ["Restricción","Para curvas con ∫₀¹y=2 se propone y+εη. ¿Qué condición mantiene exactamente la restricción para todo ε?","Integrar da 2+ε∫η. Por tanto debe cumplirse ∫η=0. Una perturbación constante no nula no es admisible."],
    ["Segunda variación","Para J(y)=−∫₀¹(y′)² con extremos cero, y=0 es estacionaria. ¿Es mínimo, máximo o ninguno?","Es máximo global estricto entre curvas C¹ admisibles. Toda curva no nula con esos extremos tiene derivada no idénticamente nula y coste negativo."],
    ["Estacionariedad insuficiente","Entre funciones constantes y(t)=c en [0,1], se considera J=∫y³. ¿Qué clase de extremo hay en c=0?","J=c³ tiene derivada cero en el origen y toma valores de ambos signos arbitrariamente cerca. No hay máximo ni mínimo."]
  ]),
  "distribuciones-generalizadas": bloque("Construir una respuesta fundamental con un salto", [
    ["El escalón H vale cero a la izquierda y uno a la derecha del origen. ¿Cómo actúa su derivada sobre una prueba suave φ de soporte compacto?","Por definición ⟨H′,φ⟩=−∫₀∞φ′=φ(0). El término en infinito desaparece por el soporte compacto."],
    ["¿Qué representa entonces H′ y cómo se desplaza la respuesta?","H′ es la delta de Dirac en cero, la distribución que evalúa la prueba allí. La derivada de H(x−a) evalúa φ en a."],
    ["Para una señal suave f de soporte compacto, ¿qué vale (H*f)(x) y por qué resuelve una ecuación?","La convolución es ∫ desde −∞ hasta x de f(s)ds. Al derivar recuperas f. Así H es una solución fundamental del operador derivada."]
  ], [
    ["Convolución","Si δ₂ evalúa pruebas en 2 y f(x)=e^(−x²), ¿qué función resulta de δ₂*f?","Desplaza f dos unidades a la derecha. Por evaluación, el resultado en x es f(x−2)=e^(−(x−2)²)."],
    ["Convergencia","fₙ vale n en [0,1/n] y cero fuera. ¿Qué límite tienen sus integrales contra cualquier prueba φ suave de soporte compacto?","Cada integral es el promedio de φ en [0,1/n]. Por continuidad tiende a φ(0), por lo que fₙ converge a δ₀ en distribuciones."],
    ["Solución fundamental","En la recta, ¿qué distribución es la segunda derivada de G(x)=máx(x,0)?","La primera derivada es H porque la función es continua y su pendiente salta de cero a uno. La segunda es δ₀; G es una solución fundamental de la segunda derivada."],
    ["No unicidad","Dos distribuciones G y G+3x tienen segunda derivada δ₀. ¿Es eso contradictorio?","No. La segunda derivada de 3x es cero. Se puede añadir cualquier solución de la ecuación homogénea sin cambiar el término fuente."]
  ]),
  "control-optimo": bloque("Comparar el coste presente y el que queda", [
    ["En dos instantes puedes mantener x o incrementarlo en 1. Cada incremento cuesta 1 y el coste terminal es 3 veces la distancia de x a 2. Desde x=1 con una decisión pendiente, ¿cuál eliges?","Mantener da 3. Incrementar cuesta 1 y acaba en 2 con coste terminal cero. El valor mínimo es 1."],
    ["Desde x=0 con una sola decisión, ¿cuál es el valor?","Mantener cuesta 6. Incrementar cuesta 1+3=4. El valor es 4."],
    ["Desde x=0 con dos decisiones, ¿cómo usas ambos resultados?","Mantener primero deja valor 4. Incrementar primero cuesta 1 y deja valor 1, total 2. Esta reconstrucción hacia atrás es la ecuación de Bellman discreta: cada valor combina coste inmediato y valor restante."]
  ], [
    ["Coste de oportunidad","En una única etapa, quedarse en 0 cuesta cero y moverse a 1 cuesta 3. El coste terminal es 2 en 0 y cero en 1. ¿Qué decisión minimiza el total?","Quedarse cuesta 2 en total y moverse cuesta 3. Llegar al estado con menor coste terminal no compensa el coste del traslado."],
    ["Estado doble","Un robot parte de (0,0). Cada paso incrementa en una unidad exactamente una coordenada y cuesta 1. ¿Puede llegar exactamente a (2,1) en dos pasos? ¿Cuál es el coste mínimo llegando sin plazo?","Tras dos pasos la suma de coordenadas es dos y la meta suma tres. En tres pasos sí llega con dos incrementos de la primera y uno de la segunda. El mínimo es 3."],
    ["Continuo","En la recta, x′=u y −2≤u≤2. Para llegar desde x≥0 a 0 sin costes adicionales, ¿qué tiempo mínimo V(x) se obtiene y satisface 1+mínᵤuV′=0 cuando x>0?","Se recorre como máximo 2 por unidad de tiempo. Con u=−2 se alcanza la cota x/2. V′=1/2 y 1+(−2)/2=0, con V(0)=0."],
    ["Hamiltoniano","Adopta la convención H=pu−1 para tiempo mínimo y −1≤u≤1. Si p=−3 en un tramo y el control debe maximizar H, ¿cuál se elige? ¿Qué decide la misma regla con p=0?","Como H decrece con u, se elige −1. Si p=0, todos los controles empatan en ese instante. Esa sola condición no determina u."]
  ]),
  "actuarial": bloque("Valorar una renta dependiente de la supervivencia", [
    ["De una cohorte viva hoy, el 90 % sobrevive un año. Entre quienes sobreviven ese año, el 80 % llega al final del segundo. ¿Qué proporción original llega a ambos pagos?","La probabilidad del segundo pago es 0,90·0,80=0,72. El segundo porcentaje está condicionado al primer año."],
    ["Una renta paga 100 al final de cada uno de esos años si hay supervivencia. Sin descuento, ¿cuál es el valor esperado hoy?","Suma por fecha el pago por su probabilidad: 100·0,90+100·0,72=162. No hace falta suponer independencia."],
    ["Si el factor de descuento por año es 0,95, ¿cuál es el valor actuarial?","El primer pago aporta 90·0,95=85,50. El segundo aporta 72·0,95²=64,98. Suman 150,48 en unidades monetarias actuales."]
  ], [
    ["Reserva","Un contrato, estando vigente hoy, solo puede pagar 200 dentro de un año con probabilidad 0,75. La prima futura de 20 se cobra hoy con seguridad y el factor de descuento anual es 0,9. ¿Cuál es la reserva prospectiva justo antes de cobrarla?","Valor esperado de prestaciones menos primas futuras: 200·0,75·0,9−20=115. Después de cobrar esa prima dejaría de figurar como futura."],
    ["Agregación","Un modelo tiene dos reclamaciones esperadas al año. Las cuantías son independientes del número y tienen media 50. ¿Qué coste anual medio predice?","Condicionado a N reclamaciones, la media es 50N. Al promediar N resulta 100. No hace falta conocer la varianza para esta media."],
    ["Recargo","Una cartera tiene pérdida esperada 400 por póliza. Se añade un recargo del 15 % de esa pérdida y un gasto fijo de 12. ¿Qué prima resulta bajo esa regla?","El recargo vale 60. La suma es 400+60+12=472."],
    ["Dependencia","Dos asegurados presentan cada uno probabilidad 0,1 de siniestro. ¿Está fijada la probabilidad de dos siniestros simultáneos?","No. Bajo independencia vale 0,01. Si ambos siniestros siempre coinciden, vale 0,1. Ambas opciones conservan los mismos márgenes."]
  ]),
  "didactica-matematica": bloque("Usar una respuesta para diseñar la tarea siguiente", [
    ["Una alumna escribe 1/2+1/3=2/5. ¿Qué dos explicaciones conviene distinguir antes de corregir?","Puede estar sumando las partes de la escritura como enteros o desconocer que ambas fracciones deben referirse al mismo tamaño de pieza. La respuesta aislada no discrimina las causas."],
    ["¿Qué tarea corta permite obtener evidencia adicional?","Pide representar las dos cantidades sobre tiras del mismo largo y estimar si la suma debe superar 1/2. Si el dibujo es correcto pero el cálculo falla, investiga la traducción simbólica. Si cambió el entero de referencia, empieza por reconstruirlo."],
    ["¿Cómo comprobarías la autonomía una semana después?","Presenta en otro contexto 1/4+1/6 sin tiras preparadas ni sugerir estrategia. Registra la estimación, la elección de unidad, el procedimiento y la justificación. Contrasta también con una resta para detectar imitación de una pauta."]
  ], [
    ["Diagnóstico","Un niño dice que 1/8 es mayor que 1/5 porque 8 es mayor que 5. ¿Qué dos producciones le pedirías para distinguir lectura de símbolos y comparación de tamaños?","Pide dividir dos rectángulos iguales en ocho y cinco partes y señalar una de cada. Después pídele emparejar cada dibujo con su símbolo. Comparación visual correcta y emparejamiento erróneo sugieren una dificultad distinta de dibujar porciones mayores al aumentar el divisor."],
    ["Diseño","Una clase ensaya perímetros contando bordes ya marcados de cuadrados. ¿Qué tarea posterior permitiría comprobar que distingue área y perímetro sin señalar el método?","Presenta rectángulos 1×6 y 2×3 y pregunta cuál necesita más cinta para rodearlo y cuánto papel para cubrirlo. Ambos tienen 6 unidades de área, pero los bordes miden 14 y 10. Pide justificar ambas decisiones."],
    ["Datos","De 20 alumnos, 10 aciertan antes de una intervención y 16 después. ¿Se deduce que exactamente seis pasaron de fallo a acierto?","Solo se conoce una ganancia neta de seis. Si dos que acertaron antes fallaron después, ocho cambiaron en el sentido contrario. Se necesitan respuestas emparejadas."],
    ["Transferencia","Un alumno resuelve con éxito una división idéntica a la del ejemplo cambiando solo 24 por 36. ¿Cómo obtendrías evidencia más fuerte de comprensión?","Plantea una historia inversa donde se conocen la cuota y el número de receptores y pregunta qué cantidad inicial faltaba. Otra variante deja un resto indivisible. Observa si identifica qué representa cada número y cuándo el contexto exige redondear."]
  ]),
  "aprendizaje-estadistico": bloque("Separar selección de evaluación", [
    ["Tienes cinco bloques de datos. Quieres escoger entre cuatro modelos y estimar el error del proceso completo. ¿Qué papel cumple el primer bloque externo reservado?","Queda fuera de toda elección, incluido el preprocesamiento ajustado. Simula observaciones futuras para ese ensayo."],
    ["¿Cómo eliges el modelo sin consultar ese bloque?","En los cuatro bloques restantes haces divisiones internas de entrenamiento y validación. Eliges el candidato por el promedio interno y lo reajustas con los cuatro bloques externos de entrenamiento."],
    ["¿Qué se informa tras repetir cada reserva externa?","Cada bloque fue evaluado por un modelo elegido sin él. Agrega las pérdidas externas. Esta validación anidada estima la selección completa bajo particiones representativas, con separación por sujeto o tiempo si procede."]
  ], [
    ["Calibración","Entre 200 observaciones a las que se asignó probabilidad 0,70 hubo 110 positivos. ¿Qué diferencia observada hay entre frecuencia y pronóstico?","La frecuencia es 110/200=0,55. El grupo recibe probabilidades 0,15 por encima de esa frecuencia. El tamaño finito introduce incertidumbre y este grupo no describe todos los niveles."],
    ["Sesgo y varianza","En un mismo punto el valor objetivo sin ruido es 5. Dos conjuntos de entrenamiento equiprobables producen predicciones 2 y 6. ¿Cuánto vale el error cuadrático esperado?","Los errores cuadrados son 9 y 1, con media 5. La predicción media es 4, el sesgo cuadrado es 1 y la varianza de las predicciones 4. Suman 5."],
    ["Fuga","Se normalizaron todas las filas usando medias calculadas con el conjunto entero antes de dividir validación y entrenamiento. ¿Puede el error así obtenido evaluar sin contaminación esa cadena de trabajo?","Las filas reservadas influyeron en las medias. Hay que ajustar las transformaciones dentro de cada parte de entrenamiento y aplicarlas con esos parámetros a las filas reservadas."],
    ["Garantía","Un clasificador fijado antes de observar 100 ensayos independientes tiene cero errores en ellos. ¿Descarta eso un error real del 1 %?","No. Con error real 0,01, la probabilidad de cero fallos sería 0,99¹⁰⁰, alrededor de 0,366. Un buen resultado finito no certifica error nulo."]
  ]),
  "computacion-cientifica": bloque("Detectar un paso temporal inestable", [
    ["Para y′=−100y e y(0)=1, un paso de Euler explícito de tamaño h da y₁=(1−100h)y₀. ¿Qué sucede con h=0,03?","El factor es −2. La aproximación alterna signo y crece en magnitud mientras la solución exacta positiva decrece."],
    ["¿Qué intervalo de pasos hace que la magnitud decaiga en cada iteración?","Se exige −1<1−100h<1. Sale 0<h<0,02. Para evitar además el cambio de signo se requiere h≤0,01."],
    ["Con Euler implícito, ¿qué factor reemplaza al anterior?","De yₙ₊₁=yₙ−100h yₙ₊₁ sale yₙ₊₁=yₙ/(1+100h). Para h positivo decae sin alternar. Estabilidad no garantiza exactitud cuando h es grande."]
  ], [
    ["Rigidez","Para y′=−40y se usa yₙ₊₁=(1−40h)yₙ. ¿Qué predice h=0,05, y qué hace la solución exacta?","El factor es −1. Mantiene la magnitud y alterna el signo. La solución exacta decae exponencialmente, así que el esquema está en la frontera de estabilidad absoluta y no reproduce esa disipación."],
    ["Dispersión","Una matriz tridiagonal de 1000 por 1000 tiene no nulas toda su diagonal y las dos adyacentes. ¿Cuántos valores se almacenan si se guardan solo esas bandas sin relleno?","Hay 1000+999+999=2998 valores en lugar de un millón. Se debe conservar además la convención de índices si no se deduce de la posición."],
    ["Reproducibilidad","Dos ordenadores dan 1 y 0 al sumar los mismos tres números 10¹⁶, −10¹⁶ y 1 en coma flotante. ¿Puede influir el orden aunque el algoritmo no use azar?","Sí. Al cancelar primero los números grandes queda 1. Sumar primero una unidad a uno de magnitud 10¹⁶ puede perderla por redondeo en doble precisión y dejar 0. Registra orden, precisión y tolerancias."],
    ["Verificación","Al pasar de h a h/2 el error frente a una solución conocida baja de 0,08 a 0,02 y después a 0,005. ¿Qué orden sugieren estos datos y qué no garantizan?","Los dos cocientes son 4, compatible con orden 2 si domina el término principal. No prueban el orden para todo problema ni descartan que cambie el régimen a pasos menores."]
  ]),
  "logica-computabilidad": bloque("Leer la dirección de una reducción", [
    ["Tienes problemas A y B y una función total computable f con x∈A exactamente cuando f(x)∈B. Si posees un decisor para B, ¿cómo decidirías A?","Calcula f(x), ejecuta el decisor de B sobre esa salida y devuelve su respuesta. Ambos pasos terminan."],
    ["Si A es indecidible, ¿qué se deduce de B?","B también es indecidible. Si fuese decidible, la composición anterior decidiría A, contradicción."],
    ["Si B es indecidible, ¿se obtiene la misma conclusión para A?","No. Un problema trivial puede reducirse a otro muy difícil. La reducción transporta un decisor de B hacia A y una prueba de dificultad de A hacia B."]
  ], [
    ["Construcción","Un conjunto B contiene una palabra b y excluye una palabra c, ambas conocidas. ¿Cómo enviarías cualquier lenguaje decidible A a B preservando pertenencia?","Decide si x está en A. Devuelve b si lo está y c en otro caso. La función es total y cumple la equivalencia."],
    ["Complejidad","Un algoritmo usa O(n²) tiempo y otro O(2ⁿ). ¿Basta esa información para probar que el segundo problema carece de algoritmo polinómico?","No. Son cotas superiores de procedimientos concretos. Otro algoritmo podría ser más rápido; hace falta una cota inferior o una separación apropiada para el problema."],
    ["Reconocimiento","Para el mismo lenguaje L existen dos programas: uno termina aceptando exactamente las entradas de L y otro termina aceptando exactamente las de su complemento. ¿Puede construirse un decisor?","Alterna un paso de cada programa. Exactamente uno acabará aceptando. Devuelve sí si acepta el primero y no si acepta el segundo. Así termina para todas las entradas."],
    ["Alcance","Una teoría formal coherente, efectivamente axiomatizable y suficientemente fuerte para expresar aritmética elemental afirma decidir toda sentencia de su lenguaje. ¿Puede sostenerse esa promesa?","Por el primer teorema de incompletitud en la forma de Rosser hay una sentencia que esa teoría no prueba ni refuta. La conclusión depende de las hipótesis y no se extiende a cualquier sistema formal."]
  ]),
  "optimizacion-discreta": bloque("Convertir una cota fraccionaria en certificado", [
    ["Se eligen dos objetos con variables binarias x,y. Ambos pesan 2, caben 3 unidades y sus valores son 3 y 2. ¿Qué sugiere la relajación 0≤x,y≤1?","Elegir x=1 e y=1/2 da valor 4. Es una cota superior para la mejor solución entera; un medio objeto no es factible en el problema original."],
    ["¿Cómo terminas la búsqueda ramificando en x?","Con x=1 solo queda capacidad 1 y el único y entero permitido es 0, valor 3. Con x=0 puedes elegir y=1 y obtienes 2. El óptimo entero es 3."],
    ["¿Hay una desigualdad válida que ya elimine la solución fraccionaria?","Como ambos pesan 2 y no caben juntos, toda solución entera cumple x+y≤1. Añadir este corte conserva las soluciones enteras y la nueva relajación ya alcanza máximo 3."]
  ], [
    ["Ramificación","En una maximización entera ya hay una solución de valor 12. Quedan dos ramas con cotas superiores demostradas 11,8 y 12,7, y el objetivo solo toma enteros. ¿Puedes certificar la optimalidad?","Sí. La primera no puede superar 11 y la segunda no puede superar 12. Ninguna mejora la solución de 12, aunque otra podría empatar."],
    ["Emparejamiento","A y B solo pueden trabajar en la tarea 1. C puede realizar las tareas 2 y 3. ¿Existe una asignación distinta para cada persona?","No. El subconjunto {A,B} tiene solo una tarea vecina. Incumple la condición necesaria de Hall."],
    ["Aproximación","Para minimización, un algoritmo devuelve coste 18 y se ha demostrado una cota inferior positiva de 12. ¿Qué factor sobre el óptimo certifican esos datos para esta instancia?","Como 12≤óptimo≤18, el cociente 18/óptimo es como máximo 1,5. Esto certifica esta instancia, sin demostrar una garantía global del algoritmo."],
    ["Corte inválido","En variables binarias sin restricciones, alguien añade x+y≤1 porque mejora la cota superior. ¿Qué solución obliga a rechazar ese razonamiento?","(1,1) era entera y factible. Ese corte la elimina, por lo que altera el problema original."]
  ]),
  "teoria-juegos": bloque("Revisar si una amenaza se cumpliría", [
    ["En un juego secuencial A puede parar con pagos (2,1) o continuar. Si continúa, B elige entre compartir (3,3) y castigar (0,0). ¿Qué le conviene a B llegado ese nodo?","Compartir da 3 a B frente a 0. El primer número de cada pareja corresponde a A y el segundo a B."],
    ["Sabiendo esto, ¿qué hará A?","Continuar anticipa 3 para A y parar da 2. A continúa y B comparte. Las decisiones son óptimas también en el subjuego final."],
    ["¿Puede el plan parar y amenazar con castigar ser un equilibrio de Nash al inicio?","Sí en estrategias completas. Frente al castigo A prefiere parar. Si A para, B no mejora cambiando solo su plan. Pero la amenaza falla en el subjuego de B, así que este equilibrio no es perfecto en subjuegos."]
  ], [
    ["Cambio de pagos","A elige fuera (2,0) o dentro. Dentro, B escoge cooperar (4,1) o resistir (1,3). ¿Qué ocurre si ambos son óptimos en cada subjuego?","B resistiría, pues 3>1. A anticipa 1 dentro y 2 fuera, y elige fuera. La estrategia de B debe especificarse aunque ese nodo no se visite."],
    ["Mezcla","Frente a una moneda rival con probabilidad p de cara, la acción X paga 3 si sale cara y 0 si sale cruz. Y paga 1 siempre. ¿Cuándo son igual de atractivas?","El valor de X es 3p y el de Y es 1. Coinciden con p=1/3. Para p mayor conviene X."],
    ["Bienestar","En un juego, (A,A) es un equilibrio con pagos (1,1) y (B,B) otro con (3,3). ¿Qué puede concluirse de su comparación?","El segundo domina al primero en el sentido de Pareto. Ambos pueden ser estables ante desviaciones individuales. Comparar bienestar no predice por sí solo cuál se jugará."],
    ["Información","Una persona desconoce qué decisión previa tomó su rival y ambos nodos forman un único conjunto de información. ¿Puede especificar acciones diferentes en esos dos nodos con una estrategia pura factible?","No. Una estrategia asigna una acción a cada conjunto de información. Diferenciarlas exigiría observar cuál nodo se alcanzó."]
  ]),
  "informacion-codigos": bloque("Localizar un bit con una matriz de control", [
    ["Una matriz binaria H tiene columnas 01,10 y 11. Las palabras válidas satisfacen Hc=00 módulo dos. ¿Qué comprueba ese par de ceros?","Dos restricciones de paridad, una por fila. Hc suma las columnas cuyas posiciones tienen un uno."],
    ["Si se altera solo el tercer bit de una palabra válida, ¿qué valor toma Hr para la palabra recibida r?","Por linealidad Hr=Hc+He₃=11. Este resultado es el síndrome y coincide con la tercera columna."],
    ["¿Por qué una columna distinta para cada posición permite corregir un error pero no garantiza corregir dos?","Cada error individual deja su etiqueta propia. Dos errores suman columnas y pueden imitar otro error: 01+10=11. La corrección depende de la hipótesis de a lo sumo un fallo."]
  ], [
    ["Decodificación","Una matriz de control binaria tiene columnas 001,010,011,100. Una palabra válida sufre a lo sumo un cambio y llega con síndrome 010. ¿Qué posición corregirías?","La segunda. El síndrome es la suma módulo dos de las columnas alteradas, y con un único error solo la segunda da 010."],
    ["Información mutua","X es un bit equiprobable. Siempre se observa Y=1−X. ¿Cuánta información aporta Y acerca de X?","Un bit. Antes había entropía 1. Tras conocer Y se recupera X exactamente, por lo que la entropía condicional es cero."],
    ["Capacidad","Un canal binario devuelve un bit equiprobable independiente de la entrada, sea cual sea la distribución de esta. ¿Puede alguna elección de entrada darle capacidad positiva por uso?","No. Para toda entrada, conocer la salida no cambia su distribución. La información mutua siempre es cero y su máximo también."],
    ["Ambigüedad","En un código solo son válidas 0000 y 1111. Llega 0011 y pueden haber cambiado hasta dos bits. ¿Se puede elegir el mensaje original con certeza?","La distancia de Hamming a cada palabra es 2. Ambas explican la recepción bajo ese límite y falta información para distinguirlas."]
  ]),
  "criptografia-matematica": bloque("Comprobar una identidad en un grupo finito", [
    ["En el grupo multiplicativo de restos no nulos módulo 7, ¿qué orden tiene 2?","Sus potencias son 2,4,1. El primer exponente positivo que da la identidad es 3."],
    ["¿Cómo simplificas 2 elevado a 20 dentro de ese grupo?","Como 20=6·3+2 y 2³=1, el resultado coincide con 2²=4 módulo 7."],
    ["En el subgrupo de orden 3 generado por 2, considera x↦x². ¿Por qué volver a elevar al cuadrado recupera x?","La composición da x⁴. Cada elemento cumple x³=1, así que x⁴=x. Es una prueba de reversibilidad en ese dominio concreto."]
  ], [
    ["Dominio","En el grupo multiplicativo de los restos no nulos módulo 7, ¿envía x↦x² a las seis entradas a seis salidas diferentes?","No. Por ejemplo 1 y 6 tienen cuadrado 1. En un dominio que contiene x y −x distintos se pierde esa distinción."],
    ["Exponente","Un elemento g tiene orden 5. ¿Coinciden g³⁷ y g¹²? ¿Puede deducirse que g³⁷ es la identidad?","La diferencia de exponentes es 25, múltiplo de 5, así que coinciden. El resto de 37 es 2, luego no es la identidad."],
    ["Corrección","En un grupo cíclico de orden 7 se transforma x en x³ y se propone recuperar x elevando el resultado a la potencia 5. ¿Funciona para toda entrada?","La composición da x¹⁵=x¹⁴x=x porque x⁷=1. La propuesta funciona en ese grupo."],
    ["Modelo de privacidad","Un modelo abstracto muestra públicamente solo la longitud de una cadena secreta. ¿Distingue siempre entre dos cadenas distintas? ¿Puede distinguir algunas con certeza?","Dos cadenas de la misma longitud producen observaciones idénticas. Si tienen longitudes distintas la observación las separa con certeza. La propiedad que se puede demostrar depende de las observaciones autorizadas en el modelo."]
  ]),
  "financiera-valoracion": bloque("Razonar hacia atrás en un árbol de dos periodos", [
    ["En un árbol didáctico se reciben 16, 8 u 0 al final, según haya dos subidas, una o ninguna. Las probabilidades neutrales al riesgo son 1/2 por rama y el tipo por periodo es cero. ¿Cuánto vale el derecho después de la primera subida?","Desde allí quedan pagos 16 u 8. Su promedio es 12. Al ser cero el tipo, descontar un periodo no cambia ese valor."],
    ["¿Cuál es su valor después de la primera bajada?","Los pagos que quedan son 8 y 0. El valor allí es 4."],
    ["¿Cuál es el precio inicial bajo esos supuestos?","Las dos ramas del primer paso valen 12 y 4. Su promedio es 8. También resulta de ponderar los pagos finales con probabilidades 1/4, 1/2 y 1/4."]
  ], [
    ["Estructura temporal","Dos pagos seguros de 100 llegan uno dentro de un año y otro dentro de dos. Sus factores de descuento observados son 0,96 y 0,90. ¿Cuál es el valor actual total?","96+90=186. Cada flujo se pondera con el descuento correspondiente a su fecha."],
    ["Duración","Un título de cupón cero paga 100 dentro de tres años. Con rendimiento anual compuesto del 5 %, ¿cuánto cambia aproximadamente su precio en porcentaje al subir el rendimiento un punto porcentual?","Su duración modificada es 3/1,05≈2,857. La variación relativa de primer orden es −2,857·0,01≈−2,86 %. El cambio exacto es (1,05/1,06)³−1."],
    ["Convexidad","Un flujo positivo único al año tiene precio P(i)=100/(1+i), con i>−1. ¿La recta tangente en i=0,05 queda por encima o por debajo de P al alejarse de ese punto?","P″=200/(1+i)³ es positiva en el dominio. Por convexidad la tangente queda por debajo de la curva y coincide solo en el punto de contacto."],
    ["Datos faltantes","Un pago aleatorio será 0 o 100 en un año. Se conoce un tipo libre de riesgo de cero, pero no los precios de estados ni activos replicantes. ¿Queda fijado un precio único?","No. Distintas probabilidades neutrales al riesgo positivas dan distintos valores entre 0 y 100. El tipo fija el precio del flujo seguro, sin repartirlo entre estos dos estados."]
  ]),
};

const talleresComplementarios = {
  "topologia-algebraica": ["Leer dos columnas de una matriz de bordes", [
    ["Hay un vértice, dos lazos a,b y ninguna salida de borde desde ellos. Una primera cara tiene borde 4a. ¿Qué ciclos se identifican con cero?","Todos los múltiplos de 4a son bordes. Los dos lazos siguen siendo ciclos porque empiezan y terminan en el único vértice."],
    ["Una segunda cara tiene borde 2a+b. ¿Cómo puedes eliminar b al representar clases?","La relación 2a+b=0 permite escribir b=−2a. Sustituye en cualquier combinación ma+nb para obtener (m−2n)a."],
    ["¿Podría ocurrir que a ya fuese cero?","El mapa ma+nb↦m−2n módulo 4 anula ambos bordes y envía a a la clase 1. Distingue cuatro clases. El grupo resultante es ℤ/4ℤ."]
  ]],
  "topologia-diferencial": ["Seguir un nivel al cruzar una silla", [
    ["Considera f(x,y)=x²−y² cerca del origen. ¿En qué punto se anula la diferencial?","Las parciales son 2x y −2y; solo se anulan simultáneamente en (0,0)."],
    ["¿Cómo distingues un mínimo de una silla sin mirar una figura?","Sobre el eje x próximo al origen los valores son positivos y sobre el eje y son negativos. El nivel cero contiene las dos rectas y=x e y=−x."],
    ["¿Qué cambia al cruzar el valor crítico cero?","Para f=c positivo las ramas se abren en dirección izquierda y derecha; para c negativo se abren arriba y abajo. El hessiano tiene una dirección positiva y otra negativa, el modelo local de una silla de índice 1."]
  ]],
  "geometria-riemanniana": ["Comprobar el trayecto más corto mediante un desarrollo", [
    ["Un cilindro de perímetro 8 se corta y desenrolla. Un punto A tiene coordenadas horizontales 1 y altura 0. ¿Qué copias representan ese mismo punto?","En el plano del desarrollo aparecen (1+8k,0) para cada entero k, porque avanzar ocho unidades da una vuelta."],
    ["B tiene coordenada horizontal 7 y altura 3. ¿Qué desplazamientos planos puedes comparar desde A?","Los desplazamientos son (6+8k,3). Cada uno corresponde a una forma de rodear el cilindro. La longitud mínima en cada clase de vueltas es la de su segmento recto."],
    ["¿Qué clase gana y puede haber empate en otros datos?","Con k=−1 se obtiene (−2,3) y longitud √13, inferior a cualquier otra. Si la diferencia horizontal fuese 4, los desplazamientos +4 y −4 empatarían. Una geodésica local no tiene por qué ser el único mínimo global."]
  ]],
  "geometria-algebraica": ["Pasar de una carta proyectiva a otra", [
    ["Un punto de la recta proyectiva viene dado por [2:3]. ¿Por qué [4:6] es el mismo punto?","Las coordenadas homogéneas se identifican al multiplicarlas por un escalar no nulo; aquí se ha multiplicado por 2."],
    ["En la carta donde Y≠0, ¿qué punto afín obtienes y cómo vuelves?","La coordenada t=X/Y es 2/3. Se vuelve con [t:1], que al multiplicar por 3 da [2:3]."],
    ["En la carta donde X≠0, ¿qué expresión relaciona las coordenadas? ¿Dónde falla?","La coordenada s=Y/X es 3/2 y cumple s=1/t. La transición solo tiene sentido donde X e Y son no nulos, por lo que t=0 no pertenece al solapamiento."]
  ]],
  "algebra-conmutativa": ["Descomponer un cociente en dos componentes", [
    ["Considera la aplicación de ℤ a ℤ/4ℤ × ℤ/3ℤ que toma ambos restos. ¿Qué enteros van al par cero?","Los múltiplos comunes de 4 y 3. Como son coprimos, el núcleo es 12ℤ."],
    ["¿Qué entero tiene restos 1 módulo 4 y 0 módulo 3? ¿Y al revés?","9 tiene restos (1,0) y 4 tiene restos (0,1). Así cualquier par (a,b) lo representa 9a+4b."],
    ["¿Qué estructura aparece al identificar los enteros con igual imagen?","El cociente ℤ/12ℤ se identifica como anillo con el producto. Las operaciones se hacen componente a componente. Por ejemplo, los dos elementos representados por 9 y 4 son distintos de cero y su producto es cero."]
  ]],
  "representaciones": ["Extraer multiplicidades a partir de dos trazas", [
    ["Una representación compleja de C₂ tiene dimensión 4. La matriz del elemento no trivial satisface T²=I. ¿Qué autovalores puede tener?","Los únicos son +1 y −1. Como las raíces de x²−1 son distintas sobre ℂ, T es diagonalizable."],
    ["La traza de T es 2. Si las multiplicidades son a y b, ¿qué dos ecuaciones obtienes?","La dimensión da a+b=4 y la traza a−b=2. Resolviendo, a=3 y b=1."],
    ["¿Cómo construirías la parte fija de un vector sin conocer la base propia?","Promedia (v+Tv)/2. Aplicar T intercambia los sumandos y conserva el resultado. La diferencia (v−Tv)/2 cambia de signo. La suma de ambas partes recupera v."]
  ]],
  "numeros-algebraicos": ["Reconstruir los primeros términos de una serie de Dirichlet", [
    ["El carácter módulo 4 vale 1 en 1, −1 en 3 y cero en los pares. ¿Cuánto valen sus primeros cinco términos χ(n) para n=1,…,5?","Los valores son 1,0,−1,0,1. El patrón se repite por clases módulo 4."],
    ["En s=2, ¿qué suma parcial corresponde a esos cinco enteros?","Es 1−1/9+1/25. Los pares no contribuyen aunque aparezcan en la numeración."],
    ["¿Por qué puedes estimar la cola absoluta con una integral?","Cada término en módulo es como máximo 1/n². Desde n=N+1 la suma de esas cotas es como máximo ∫ desde N hasta infinito de x⁻² dx=1/N. Así puedes fijar previamente una precisión."]
  ]],
  "combinatoria-avanzada": ["Controlar el máximo de aristas sin dibujar todos los grafos", [
    ["En un grafo bipartito con partes de tamaños 2 y 5, ¿cuántas aristas admite como máximo?","Cada uno de los dos vértices tiene a lo sumo cinco vecinos. El grafo bipartito completo alcanza diez."],
    ["Si pasas un vértice de la parte grande a la pequeña, ¿qué máximo obtienes?","Quedan partes de tamaños 3 y 4. El máximo sube a doce."],
    ["Para n vértices en total, ¿por qué equilibrar las partes maximiza las aristas?","El producto a(n−a) se escribe n²/4−(a−n/2)². Es mayor para los enteros más próximos a n/2. Si n es impar, las partes óptimas difieren en uno."]
  ]],
  "categorias": ["Construir un producto fibrado con datos finitos", [
    ["Dos listas A={a,b} y B={u,v,w} tienen códigos f(a)=0,f(b)=1 y g(u)=g(v)=0,g(w)=1. ¿Qué parejas son compatibles?","Se admiten los pares con f(x)=g(y): (a,u),(a,v),(b,w)."],
    ["¿Qué debe cumplir una pareja de funciones desde T hacia A y B para reunirlas en una sola flecha a ese conjunto?","Las dos composiciones hacia los códigos deben coincidir. Entonces cada t determina el par compatible (p(t),q(t))."],
    ["¿Por qué la flecha que reúne ambas funciones es única?","Sus proyecciones fijan las dos coordenadas de cada imagen. Dos posibles flechas con las mismas proyecciones tienen la misma imagen punto a punto. Esta es la propiedad universal del producto fibrado."]
  ]],
  "operadores": ["Distinguir la norma numérica del vector que la alcanza", [
    ["En ℓ² toma S(x)ₙ=n xₙ/(n+1). ¿Puede la norma de S superar 1?","Todos los factores n/(n+1) son menores que 1. Al sumar cuadrados se obtiene que la norma de Sx es como máximo la de x."],
    ["¿Puede la norma del operador ser menor que 1?","En el vector eₙ la razón entre normas vale n/(n+1), que se aproxima a 1. Ninguna cota menor que 1 vale para toda la bola unidad."],
    ["¿Hay un vector unitario cuya imagen tenga norma 1?","No. Al menos una coordenada es no nula y su contribución cuadrática disminuye estrictamente; ninguna otra aumenta. El supremo vale 1 aunque ningún vector lo alcance."]
  ]],
  "variaciones": ["Incorporar una condición integral", [
    ["Entre funciones en [0,1] con media 2 quieres minimizar ∫y². ¿Por qué se puede escribir y=2+η con ∫η=0?","Tomar η=y−2 resta exactamente la media exigida. Se recorre así todo el conjunto admisible."],
    ["¿Qué valor toma el funcional al hacer esa sustitución?","Al expandir se obtiene 4+4∫η+∫η². El término central se anula y queda 4+∫η²."],
    ["¿Qué candidato alcanza el mínimo y qué papel juega la regularidad?","La constante y=2 alcanza 4. La igualdad obliga a η=0 casi en todas partes; si se trabaja con funciones continuas, incluso se anula en todos los puntos."]
  ]],
  "distribuciones-generalizadas": ["Aproximar una masa concentrada", [
    ["Una caja de altura 5 y anchura 1/5 tiene área uno. Si se hace diez veces más estrecha, ¿qué altura conserva el área?","La anchura pasa a 1/50 y la altura debe ser 50. El crecimiento de la altura compensa la concentración."],
    ["Para una caja en [0,1/n], ¿cómo compara n∫φ con el valor φ(0)?","El error absoluto es como máximo el mayor valor de la diferencia absoluta entre φ(x) y φ(0) en ese intervalo. La continuidad hace que la cota tienda a cero."],
    ["¿Por qué no basta observar el valor puntual de la caja para x>0?","Cada x positivo acaba fuera de la caja y ve límite cero, pero las integrales siguen captando masa uno. La convergencia distribucional tiene en cuenta lo que la señal hace sobre funciones de prueba."]
  ]],
  "control-optimo": ["Separar alcance, coste y tiempo restante", [
    ["En una cuadrícula solo puedes avanzar un paso al este o al norte por instante. Partes de (0,0) y quieres (1,2). ¿Cuál es el primer límite de factibilidad?","La suma de coordenadas crece exactamente uno por paso. Para llegar a una suma de tres hacen falta exactamente tres pasos."],
    ["Si avanzar al este cuesta 2 y al norte 1, ¿qué coste tienen los caminos admisibles de tres pasos?","Todos contienen un paso al este y dos al norte. Cuestan 2+1+1=4 aunque el orden cambie."],
    ["Si además se prohíbe pasar por (0,1), ¿cómo cambia el conjunto de óptimos?","El primer paso ya no puede ser al norte. Queda el camino este, norte, norte. Sigue costando 4, pero ahora el óptimo es único."]
  ]],
  "actuarial": ["Distinguir el coste medio de su dispersión", [
    ["Se suman dos pérdidas independientes, cada una de 100 con probabilidad 0,1 y de cero en otro caso. ¿Cuál es el coste medio agregado?","Cada media es 10 y por linealidad la suma tiene media 20. Esta conclusión no requería independencia."],
    ["¿Cuál es la probabilidad de coste total 200?","Ambas pérdidas deben ocurrir a la vez. La independencia sí se usa aquí y da 0,1·0,1=0,01."],
    ["Si las dos pérdidas son siempre simultáneas con los mismos márgenes, ¿qué cambia?","La pérdida total 200 pasa a tener probabilidad 0,1, diez veces mayor. La media sigue siendo 20. La dependencia cambia el riesgo extremo aunque el coste medio coincida."]
  ]],
  "didactica-matematica": ["Medir una mejora sin perder la historia individual", [
    ["Cuatro alumnos dan respuestas iniciales 0,0,1,1 y finales 0,1,0,1 para el mismo objetivo. Uno significa correcto. ¿Qué pasa con el porcentaje global?","Antes y después aciertan dos de cuatro, un 50 %. El porcentaje agregado parece inmóvil."],
    ["¿Qué muestran las parejas individuales?","El segundo alumno pasa de fallo a acierto y el tercero retrocede. Primero y cuarto se mantienen. El mismo porcentaje admite cambios relevantes en personas distintas."],
    ["¿Cómo comprobarías si el cambio corresponde al razonamiento buscado?","Recoge explicaciones en dos tareas de dificultad comparable y con nuevos datos. Identifica si conservan la unidad, interpretan el resultado y justifican el procedimiento. Un único acierto admite azar, imitación y razonamiento correcto."]
  ]],
  "aprendizaje-estadistico": ["Descomponer un error sin ocultar el ruido", [
    ["Para un punto fijo las dos predicciones equiprobables son 4 y 8. El valor real promedio es 5. ¿Cuál es el sesgo?","La predicción media es 6. El sesgo es 6−5=1 y el sesgo cuadrado vale 1."],
    ["¿Qué variabilidad introducen los conjuntos de entrenamiento?","Las diferencias respecto a 6 son −2 y +2. La varianza de las predicciones es 4."],
    ["Si el ruido de la respuesta es independiente, centrado y de varianza 3, ¿cuál es la pérdida cuadrática esperada?","Sesgo cuadrado 1, varianza de las predicciones 4 y ruido irreducible 3 suman 8. Reducir el ruido de medición y reducir la variabilidad del ajuste son intervenciones distintas."]
  ]],
  "computacion-cientifica": ["Verificar una solución cuando baja el residuo", [
    ["En el sistema diagonal con entradas 1 y 0,001, toma el dato b de componentes 1 y 0,001. ¿Qué solución exacta tiene?","La primera ecuación da x₁=1 y la segunda 0,001x₂=0,001 da x₂=1."],
    ["Para el candidato (1,0), ¿cuánto miden el mayor error por componente y el mayor residuo por componente?","El error en la segunda coordenada es 1. El residuo b−Ax tiene segunda componente 0,001 y primera cero. Un residuo pequeño aún permite error grande."],
    ["¿Qué explica esa diferencia y qué registrarías para reproducirla?","La inversa multiplica la segunda componente por mil. Indica la norma, la matriz, los datos completos, precisión y criterio de parada. Con una solución manufacturada conocida puedes comprobar también el error real."]
  ]],
  "logica-computabilidad": ["Hacer que dos búsquedas no se bloqueen entre sí", [
    ["Un reconocedor de L acepta las palabras de L y puede seguir indefinidamente en otras. ¿Por qué ejecutarlo hasta que termine no decide siempre?","Si una palabra no pertenece, el programa puede no dar respuesta. Esperar no distingue un cálculo largo de uno infinito."],
    ["Tienes además un reconocedor del complemento. ¿Por qué es mala idea terminar primero una ejecución antes de empezar la otra?","La primera puede no detenerse precisamente cuando la segunda habría aceptado. Esa estrategia no llega a iniciar la segunda."],
    ["¿Cómo construyes un decisor que sí termine?","Simula un paso del primero y uno del segundo repetidamente. Si uno acepta, devuelve la respuesta correspondiente. Cada palabra está en exactamente uno de los dos lenguajes y ese reconocedor acaba aceptando."]
  ]],
  "optimizacion-discreta": ["Detectar un cuello de botella en una asignación", [
    ["Hay tareas 1,2,3 y personas A,B,C. A y B solo saben realizar 1; C sabe realizar 2 y 3. ¿Cuántas tareas tienen disponibles A y B juntas?","Solo una tarea distinta, aunque se hayan contado dos relaciones de aptitud. Ninguna asignación puede dar tareas distintas a ambas."],
    ["¿Qué dice el criterio de Hall en un grafo bipartito finito?","Hay un emparejamiento para todo el lado de personas exactamente cuando cada subconjunto de personas tiene al menos tantos vecinos distintos como miembros."],
    ["Si A aprende además la tarea 2, ¿cómo certificas ahora que sí existe una asignación?","A→2, B→1 y C→3 usa tres tareas diferentes y cada relación está permitida. Exhibir esa asignación prueba factibilidad sin revisar todos los subconjuntos."]
  ]],
  "teoria-juegos": ["Preparar un plan también para decisiones que no se visitan", [
    ["A elige retirarse con (3,1) o entrar. Si entra, B decide repartirse (4,2) o competir (1,0). ¿Qué estrategia de B debes especificar incluso si A se retira?","Una estrategia completa exige lo que haría B en su nodo si llegase a él. Debe especificar reparto o competencia."],
    ["¿Cuál de esas decisiones sobrevive al análisis de ese nodo como juego propio?","B prefiere 2 a 0 y escoge reparto. El segundo número mide su pago."],
    ["¿Qué cambio mínimo de incentivos podría hacer que retirarse fuese óptimo para A en el equilibrio perfecto?","Por ejemplo, cambiar el pago de B por competir de 0 a 3 hace que B compita al entrar. A compara entonces 1 con 3 y se retira. La previsión cambia al modificar un incentivo en una rama que finalmente no se visita."]
  ]],
  "informacion-codigos": ["Calcular lo que realmente revela una observación", [
    ["Una moneda equilibrada X genera un bit. Un aparato muestra Y=0 en todos los ensayos. ¿Qué sabes de X después de leer Y?","Seguirás asignando probabilidad 1/2 a cada valor. La observación constante no separa casos."],
    ["¿Cuánto cambian la entropía condicional y la información mutua?","H(X)=1 bit y H(X dado Y)=1 bit. La diferencia, información mutua I(X;Y), es cero."],
    ["Otro aparato muestra X unas veces y un símbolo de borrado otras, con probabilidad de borrado 1/4 independiente. ¿Qué información media da?","Sin borrado, X queda conocido y la incertidumbre es cero. Con borrado, queda un bit. En promedio quedan 1/4 de bit; la información mutua vale 3/4 de bit por uso."]
  ]],
  "criptografia-matematica": ["Separar corrección matemática de información observada", [
    ["Un reloj trabaja módulo 5 y aplica f(x)=2x+1. ¿Qué salida da al introducir 3?","2·3+1=7 y su resto es 2. Todas las operaciones se interpretan en las cinco clases."],
    ["¿Cómo compruebas de una vez que g(y)=3(y−1) recupera cualquier entrada?","g(f(x))=3(2x)=6x≡x módulo 5. En sentido contrario, f(g(y))=6(y−1)+1≡y."],
    ["Si la regla y la salida se hacen públicas, ¿la invertibilidad garantiza privacidad?","La inversa pública recupera la entrada en este modelo. La corrección dice qué recupera el destinatario. Una afirmación de privacidad necesita especificar qué información está oculta y qué observaciones se permiten."]
  ]],
  "financiera-valoracion": ["Distinguir plazo de duración en una cartera de dos flujos", [
    ["Una cartera paga 60 en un año y 40 en dos. A rendimiento cero, ¿qué fracción de su valor actual procede de cada fecha?","El total vale 100. Las fracciones presentes son 0,6 y 0,4 respectivamente."],
    ["¿Cuál es su duración de Macaulay?","Promedia las fechas usando fracciones de valor actual: 0,6·1+0,4·2=1,4 años. El plazo del último flujo es dos años."],
    ["Si toda la curva sube un punto cerca del rendimiento anual cero, ¿qué variación relativa de primer orden se estima?","A rendimiento cero la duración modificada coincide con 1,4. Por tanto ΔP/P≈−1,4·0,01=−1,4 %. La convexidad de los flujos positivos explica una pequeña diferencia frente a la valoración exacta."]
  ]],
};

for (const [id, [titulo, pasos]] of Object.entries(talleresComplementarios)) {
  especializaciones[id].lecciones.push({titulo, pasos: pasos.map(([pregunta, solucion]) => ({pregunta, solucion}))});
}
