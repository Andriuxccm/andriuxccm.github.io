// Cada enunciado de examen incluye sus propios datos. La variante sirve al registro docente.
function bloque(titulo, pasos, casos) {
  return {
    lecciones: [{ titulo, pasos: pasos.map(([pregunta, solucion]) => ({ pregunta, solucion })) }],
    examen: casos.map(([variante, pregunta, solucion]) => ({ pregunta, solucion, variante }))
  };
}

export const grado = {
  'puente-universidad': bloque('Leer índices sin perder factores', [
    ['Tres cajas contienen 2, 3 y 4 tarjetas. Eliges una de cada caja. ¿Cuántas parejas da la elección de las dos primeras?', 'Fija una tarjeta de la primera. Hay tres opciones de la segunda. Repite con la otra tarjeta y salen 2·3=6 parejas.'],
    ['¿Qué aporta la tercera caja?', 'Cada pareja admite cuatro continuaciones. Hay 6·4=24 ternas. La productoria Π desde j=2 hasta 4 de j abrevia 2·3·4.'],
    ['Si escribes j=k+1, ¿qué límites y factores conservan la cuenta?', 'Cuando j=2, k=1. Cuando j=4, k=3. El producto de k+1 desde k=1 hasta 3 vuelve a dar 2·3·4.']
  ], [
    ['Indexación','Calcula el producto de (j+2)/j para los enteros j de 1 a 4.','Escribe (3/1)(4/2)(5/3)(6/4). Cancela 3 y 4 y queda 5·6/2=15.'],
    ['Cambio de límites','Reescribe 3²+4²+5² con un índice que vaya de 0 a 2.','El primer término exige sumar 3 al índice. El sumatorio de (k+3)² desde 0 hasta 2 reproduce los tres términos.'],
    ['Dato insuficiente','Una lista de tres enteros positivos tiene producto 12. ¿Queda fijada su suma?','1,1,12 suman 14. Los términos 2,2,3 suman 7. Ambos productos son 12.'],
    ['Comprobación','Una hoja multiplica las celdas A2 a A5, que valen 2,3,4,5. Otra multiplica A2 a A4 y da 24. ¿Qué valor falta y cómo comprobarías el rango?','Falta A5=5. El rango completo tiene cuatro celdas y debe producir 24·5=120.']
  ]),
  'analisis-medida': bloque('Qué puede observar una partición', [
    ['En Ω={1,2,3,4}, un detector solo distingue A={1,2} y B={3,4}. ¿Qué sucesos se obtienen al combinar sus lecturas?', 'Además de A y B aparecen su unión Ω y el vacío. Los complementos intercambian A y B.'],
    ['Un marcador vale 3 en A y −1 en B. ¿Qué lectura identifica que el marcador es positivo?', 'El suceso es A, que puede observarse. Todas las preimágenes de intervalos son uniones de bloques. Eso hace medible al marcador.'],
    ['Si A tiene probabilidad 1/4, ¿cuál es la integral del marcador?', 'Pondera cada valor por el tamaño medido de su bloque. Sale 3·1/4−1·3/4=0.']
  ],[
    ['Medibilidad','Solo se distingue el bloque {a,b} del bloque {c}. ¿Es medible la función que vale 1 en a y 0 en b,c?','El suceso donde vale 1 es {a}. No es unión de los bloques observables, así que falla la medibilidad.'],
    ['Reconstrucción','Una función vale −2 o 4 y su media es 1 en un espacio de probabilidad. ¿Qué masa corresponde al valor 4?','Sea p esa masa. La media es 4p−2(1−p)=1. De ahí p=1/2.'],
    ['Intercambio de límite','En (0,1), fₙ vale n dentro de (0,1/n) y cero fuera. ¿Se conserva la integral al pasar al límite puntual?','Para cada x fijo positivo finalmente vale cero. Cada integral es n·1/n=1. El límite tiene integral cero.'],
    ['Límite monótono','En los enteros positivos se asigna masa 2⁻ᵏ al entero k. ¿A qué valor tiende la masa de {1,…,n}?','La suma parcial es 1−2⁻ⁿ. Los conjuntos crecen hasta el espacio completo, de masa 1.']
  ]),
  'complejo-holomorfas': bloque('Distinguir derivabilidad en un punto de holomorfía',[
    ['Para f(z)=|z|², escribe sus partes real e imaginaria.','Con z=x+iy se obtiene u=x²+y² y v=0.'],
    ['¿Dónde se cumplen uₓ=vᵧ y uᵧ=−vₓ?','Son 2x=0 y 2y=0. Solo se cumplen en el origen. Las parciales son continuas y allí la derivada vale 0.'],
    ['¿Existe un disco centrado en cero donde la función tenga derivada compleja en todos sus puntos?','Todo disco de radio positivo contiene puntos distintos del origen que incumplen las ecuaciones. La función es derivable en cero pero no holomorfa en ese disco.']
  ],[
    ['Derivada','¿En qué puntos admite derivada compleja f(z)=z²+3z y cuánto vale?','El cociente incremental es 2z+h+3. Su límite 2z+3 existe en todo el plano.'],
    ['Distintas direcciones','Para f(z)=conjugado de z, ¿qué valor tiene la derivada en z=2?','Con incremento real el cociente da 1. Con incremento imaginario puro da −1. No existe un límite único.'],
    ['Integral','Calcula la integral de 1/(z−2) sobre el círculo de centro 0 y radio 1 recorrido una vez en sentido antihorario.','El único polo está fuera. Hay una primitiva local en todo el disco y la integral cerrada es cero.'],
    ['Dato singular','¿Está definida como integral ordinaria la integral de 1/(z−1) sobre la circunferencia unidad?','El camino pasa por el polo en 1. El integrando no es continuo allí y la integral ordinaria sobre el contorno completo no existe.']
  ]),
  'edp-contornos': bloque('La cuerda con desplazamiento y velocidad iniciales',[
    ['Una cuerda en 0<x<π cumple uₜₜ=4uₓₓ y tiene extremos fijos. ¿Por qué probar u=A(t)sen(2x)?','El seno se anula en ambos extremos. Al derivar dos veces en x aparece −4 veces el mismo seno.'],
    ['¿Qué ecuación y frecuencia quedan para A?','Sustituye y simplifica los coeficientes del modo. A″=−16A, luego A=a cos(4t)+b sen(4t).'],
    ['Al inicio u=3sen(2x) y uₜ=8sen(2x). ¿Qué valores tienen a y b?','En t=0 se obtiene a=3. Deriva en t y evalúa de nuevo: 4b=8. Por tanto b=2.']
  ],[
    ['Dos datos iniciales','Una cuerda satisface uₜₜ=uₓₓ en (0,π) con extremos fijos. Parte horizontal con velocidad inicial 3sen(3x). Halla su movimiento.','El modo sen(3x) tiene frecuencia 3. La amplitud inicial es 0 y su derivada inicial es 3. Sale u=sen(3t)sen(3x).'],
    ['Difusión','Una barra cumple uₜ=2uₓₓ con extremos a cero en (0,π). Inicialmente u=5sen(2x). ¿Qué perfil queda a tiempo t?','La segunda derivada multiplica el modo por −4. La amplitud cumple A′=−8A con A(0)=5. Queda 5e^(−8t)sen(2x).'],
    ['Transporte','En toda la recta uₜ+3uₓ=0 y u(x,0)=1/(1+x²). ¿Cuál es u(7,2)?','El valor viaja a velocidad 3. En dos unidades recorre 6 y procede de x=1. Vale 1/2.'],
    ['Compatibilidad','Se exige u(0,t)=0 para todo t≥0 y u(x,0)=1 para todo x de [0,1]. ¿Puede una solución continua satisfacer ambos datos?','En (0,0) se piden simultáneamente 0 y 1. Incluso imponiendo uno de los datos solo en el interior, sus límites discrepan.']
  ]),
  'analisis-uniforme': bloque('Cuándo se puede pasar la derivada al límite',[
    ['En [0,1], fₙ(x)=sen(nx)/n. ¿Puedes acotar el error respecto a cero con un número independiente de x?','El seno tiene módulo como máximo 1. El error es como máximo 1/n en todo el intervalo, lo que prueba convergencia uniforme.'],
    ['Calcula fₙ′(0). ¿Coincide con la derivada del límite?','La derivada de fₙ es cos(nx). En cero vale siempre 1. La función límite es cero y su derivada allí es 0.'],
    ['¿Qué hipótesis sí permite intercambiar esos procesos en un intervalo compacto?','Para funciones de clase C¹ basta convergencia en un punto y convergencia uniforme de las derivadas. La identidad fₙ(x)=fₙ(a)+∫ desde a hasta x de fₙ′ explica por qué.']
  ],[
    ['Dominio','Estudia la convergencia uniforme de xⁿ en [0,1/2].','El máximo se alcanza en 1/2 y es 2⁻ⁿ. La sucesión converge uniformemente a cero.'],
    ['Extremo','En [0,1], ¿qué función se obtiene al tomar el límite puntual de xⁿ y es uniforme el límite?','Vale cero si x<1 y uno en x=1. Es discontinua pese a que todas las funciones son continuas; la convergencia no puede ser uniforme.'],
    ['Integral','Si |gₙ(x)−g(x)|≤2/n en [2,5] y todas son integrables, ¿qué garantía tienes sobre las integrales?','La diferencia en valor absoluto es como máximo la integral del error absoluto, a su vez como máximo 3·2/n=6/n.'],
    ['Derivadas','En [0,1], hₙ(x)=x²+x/n. ¿A qué convergen sus derivadas y coincide con la derivada del límite?','La función límite es x². Las derivadas son 2x+1/n, cuyo error respecto de 2x vale 1/n en todo el intervalo. Sí coinciden.']
  ]),
  'tfg-modelizacion': bloque('Diseñar una validación con datos reservados',[
    ['Las demandas en cuatro semanas son 8,12,10,14. Para evaluar una previsión de la semana cuatro, ¿qué observaciones puedes usar al elegir el modelo?','Las tres primeras estaban disponibles antes de la predicción. Reserva la cuarta y documenta esa separación.'],
    ['Con las tres primeras, ¿qué predicen para la cuarta el último valor y la media histórica?','El último vale 10. La media también es 30/3=10. En este corte ambos se equivocan en 4.'],
    ['¿Demuestra el empate que los modelos son equivalentes?','No. En otro corte podrían discrepar. Registra la misma medida de error en más fechas, sin usar datos posteriores para entrenar.']
  ],[
    ['Validación','Los pedidos en tres días son 4,8,7. Para el tercer día compara repetir el día anterior con promediar los dos anteriores por error absoluto.','Predicen 8 y 6. Ambos distan 1 de 7. Ese día no discrimina entre ellos.'],
    ['Identificabilidad','Un coste responde a C(x)=a+bx. Solo observas C(3)=15. ¿Puedes predecir C(5) de forma única?','Con a=15,b=0 sale 15. Con a=0,b=5 sale 25. Falta otra medición independiente.'],
    ['Sensibilidad','Una previsión P=200r usa un factor entre 0,7 y 0,9. ¿Qué rango debe incluir el informe?','La expresión crece con r. Evalúa los extremos y obtienes de 140 a 180. La anchura 40 mide sensibilidad a esa incertidumbre.'],
    ['Decisión','Dos modelos tienen errores absolutos (0,0,9) y (4,4,4). ¿Cuál elegirías si el contrato penaliza solo el peor día? ¿Y si todos los errores se suman?','El peor error es 9 frente a 4, luego gana el segundo con el contrato inicial. Las sumas son 9 y 12, luego gana el primero con coste acumulado.']
  ]),
  'puente-demostraciones': bloque('Existencia y unicidad son dos afirmaciones',[
    ['En los reales, ¿cómo demostrarías que 3x+2=11 posee alguna solución?', 'Propón x=3 y sustituye. El resultado es 11, así que existe al menos una solución.'],
    ['Supón que a y b son soluciones. ¿Qué igualdad obliga a que coincidan?', '3a+2=3b+2 implica 3(a−b)=0. Como 3 es distinto de cero, a=b.'],
    ['¿Qué cambia para 0x+2=2?', 'La existencia se mantiene. Cualquier real sirve y dos valores diferentes refutan la unicidad.']
  ],[
    ['Existencia y dominio','¿Existe un único entero x tal que 2x=3?','No existe ninguno. El doble de un entero es par, mientras que 3 es impar.'],
    ['Unicidad','Para cada real b, ¿cuántas soluciones reales tiene x³=b?','La función cúbica es continua, estrictamente creciente y toma valores de ambos signos sin cota. Alcanza b exactamente una vez.'],
    ['Contraejemplo','¿Es cierto que para todo entero n, si 6 divide n² entonces 36 divide n?','Toma n=6. Su cuadrado es 36 y es múltiplo de 6, pero 36 no divide a 6.'],
    ['Inducción','Demuestra que toda cantidad entera n≥6 puede formarse con grupos de 3 y de 4.','6=3+3, 7=3+4 y 8=4+4. Para n≥9, n−3 es al menos 6 y menor que n. Representa n−3 y añade un grupo de 3.']
  ]),
  'grado-logica': bloque('Definir operaciones sobre clases',[
    ['En los enteros módulo 4, ¿por qué [1]=[5]?','La diferencia entre los representantes es múltiplo de 4. Pertenecen a la misma clase.'],
    ['Si cambias a por a+4k y b por b+4m, ¿cuánto cambia su suma?','Cambia en 4(k+m), que sigue siendo múltiplo de 4. Por eso [a]+[b]=[a+b] da una clase independiente de la elección.'],
    ['¿Y si intentas asignar a cada clase el cuadrado de su representante como entero ordinario?','Los representantes 1 y 5 dan los enteros 1 y 25. El destino importa: como enteros son distintos aunque como clases módulo 4 coincidan.']
  ],[
    ['Cociente','¿Define [a]↦[2a] una aplicación de los enteros módulo 3 a los enteros módulo 6?','Dos representantes difieren en 3k. Sus dobles difieren en 6k. La clase de llegada es independiente del representante.'],
    ['Contraejemplo','¿Define [a]↦[a] una aplicación de los enteros módulo 3 a los enteros módulo 6?','0 y 3 son iguales módulo 3, pero dan clases diferentes módulo 6. La regla es ambigua.'],
    ['Orden parcial','En los divisores positivos de 12 ordenados por divisibilidad, ¿cuál es la menor cota superior de 3 y 4?','Debe ser divisible por 3 y por 4. Entre los divisores de 12 solo 12 lo cumple.'],
    ['Derivación','De P⇒Q, Q⇒R y la negación de R, ¿qué puedes demostrar sobre P?','Supón P. Se obtiene Q y después R, contradicción. La suposición conduce a absurdo, así que se deduce la negación de P.']
  ]),
  'grado-combinatoria': bloque('Contar repartos con un tope',[
    ['Una caja roja admite 0,1 o 2 fichas. ¿Qué polinomio registra esas capacidades?', 'Usa 1+x+x². Elegir x elevado a j representa poner j fichas.'],
    ['Una caja azul admite únicamente cantidades pares. Si repartes 4 fichas, ¿qué términos suyos interesan?', 'Basta 1+x²+x⁴. Las potencias mayores no contribuirán al grado 4.'],
    ['¿Qué aporta el coeficiente de x⁴ al multiplicar los dos polinomios?', 'Los grados que suman 4 son 0+4 y 2+2. El coeficiente 2 cuenta las distribuciones (0,4) y (2,2).']
  ],[
    ['Restricciones','Tres cajas distintas admiten a lo sumo dos fichas cada una. ¿De cuántas maneras se reparten cuatro fichas idénticas?','Las distribuciones son las permutaciones de (2,2,0) y (2,1,1). Cada patrón tiene tres posiciones distintas, en total seis.'],
    ['Doble conteo','En un club de n≥2 personas se forma una pareja y se elige un portavoz dentro de ella. ¿Por qué hay n(n−1) resultados?','Selecciona primero al portavoz entre n y después a su compañero entre n−1. También se obtienen dos posibilidades por cada pareja sin ordenar.'],
    ['Dato inverso','Hay 28 parejas no ordenadas en un grupo y todas son posibles. ¿Cuántas personas hay?','n(n−1)/2=28 da n²−n−56=0. Sus raíces son 8 y −7 y solo la primera es un tamaño válido.'],
    ['Solapamiento','De 20 personas, 12 leen A, 9 leen B y 4 no leen ninguna. ¿Cuántas leen ambas?','La unión contiene 16 personas. Sumar los dos grupos cuenta dos veces su intersección, de tamaño 12+9−16=5.']
  ]),
  'grado-grafos': bloque('Reasignar una pareja para que entren dos',[
    ['Ana acepta tareas 1 o 2 y Bea solo acepta 1. Si Ana ocupa 1, ¿qué impide asignar directamente a Bea?', 'La única tarea de Bea ya está ocupada. Sin cambiar la elección previa, la asignación queda bloqueada.'],
    ['¿Puedes seguir una cadena de cambios desde Bea hasta una tarea libre?', 'Bea quiere 1, que está con Ana. Ana puede pasar a 2, que está libre. La cadena es Bea–1–Ana–2.'],
    ['¿Qué parejas quedan al invertir las elecciones de la cadena?', 'Quita Ana–1 y coloca Ana–2 y Bea–1. Ahora ambas reciben tareas diferentes. Es un camino aumentante.']
  ],[
    ['Construcción','L acepta a o b, M acepta b o c y N solo acepta a. ¿Puedes asignar una letra distinta a cada uno?','N necesita a. Asigna b a L y c a M. Comprueba las tres autorizaciones y que ninguna letra se repite.'],
    ['Imposibilidad','Cuatro personas quieren puestos distintos. Tres de ellas únicamente pueden ocupar A o B y la cuarta admite C o D. ¿Hay solución?','Las tres primeras compiten por solo dos puestos. Es imposible asignarles tres puestos distintos.'],
    ['Capacidad','Una red dirigida tiene s→a de capacidad 3, s→b de 2, a→t de 2 y b→t de 5, sin más arcos. ¿Cuál es el flujo máximo?','Por a pasan como máximo 2 y por b como máximo 2. Puede enviarse 2 por cada rama. El corte {s,a} tiene capacidad 2+2=4.'],
    ['Puentes','Un grafo es un triángulo con una arista adicional desde un vértice a un nuevo vértice. ¿Qué aristas desconectan el grafo si se retiran por separado?','Cada lado del triángulo tiene una ruta alternativa. La arista nueva es la única conexión del vértice añadido y es el único puente.']
  ]),
  'grado-lineal': bloque('Construir una cadena de vectores generalizados',[
    ['Sea A(x,y)=(2x+y,2y). ¿Qué hace N=A−2I?', 'N(x,y)=(y,0). Su núcleo es el eje horizontal, generado por e₁=(1,0).'],
    ['Busca un vector v cuya imagen por N sea e₁.', 'Basta imponer y=1. Una elección es e₂=(0,1). Así Ne₂=e₁ y Ne₁=0.'],
    ['¿Por qué esta cadena no produce dos vectores propios independientes?', 'Solo e₁ pertenece al núcleo de N entre los dos vectores elegidos. La matriz necesita una cadena de longitud dos para describir la dimensión que falta.']
  ],[
    ['Parámetro','Para A(x,y)=(3x+ky,3y), ¿cuándo existe una base de vectores propios?', 'El único valor propio es 3. Si k=0 todo vector sirve. Si k≠0, la ecuación ky=0 obliga a y=0 y solo hay una dirección propia.'],
    ['Cambio de base','En la base B=((1,1),(1,−1)), ¿qué coordenadas tiene (4,2)?','Resuelve a+b=4 y a−b=2. Resultan a=3,b=1. La comprobación da 3(1,1)+(1,−1)=(4,2).'],
    ['Dualidad','Una forma lineal toma los valores 2 y −1 en (1,1) y (1,−1). ¿Qué valor toma en (2,0)?','El punto es la suma de esos dos vectores. La linealidad da 2−1=1.'],
    ['Inversa posible','Una aplicación lineal de R³ a R² tiene rango 2. ¿Puede recuperarse de forma única la entrada a partir de la salida?','El núcleo tiene dimensión 3−2=1. Sumar cualquier vector del núcleo conserva la salida, así que la entrada no es única.']
  ]),
  'grado-ortonormal': bloque('Reconstruir QR a partir de proyecciones',[
    ['A tiene columnas (1,0) y (1,2). ¿Qué vector unitario inicia la base?', 'Normaliza la primera columna, que ya tiene longitud 1. Se obtiene q₁=(1,0).'],
    ['¿Qué parte de la segunda columna queda tras retirar su proyección sobre q₁?', 'El producto escalar con q₁ vale 1. Resta (1,0) de (1,2) y queda (0,2). Normalizar da q₂=(0,1).'],
    ['¿Dónde se guardan las longitudes y proyecciones?', 'En R. Las coordenadas de las columnas originales en la base q son (1,0) y (1,2). Al reunirlas se cumple A=QR.']
  ],[
    ['Reconstrucción','Las columnas de Q son (0,1) y (1,0). Las columnas de R son (2,0) y (3,4). ¿Cuáles son las columnas de QR?','Multiplica Q por cada columna. Resultan 2q₁=(0,2) y 3q₁+4q₂=(4,3).'],
    ['Pivote','Las filas de A son (0,2) y (1,3). ¿Cómo dar una factorización PA=LU con L triangular inferior unitaria?','Intercambia las filas mediante P. PA ya es triangular superior con filas (1,3) y (0,2), de modo que sirven L=I y U=PA.'],
    ['Forma cuadrática','¿Distingue xᵀAx la matriz nula de una matriz antisimétrica real no nula?','Para A antisimétrica, el escalar coincide con su traspuesto y también con su negativo, luego vale cero para todo x. La forma cuadrática no las distingue.'],
    ['Dependencia','Al ortogonalizar (1,2) y (2,4), ¿por qué no se obtiene un segundo vector unitario?','El segundo vector está en la dirección del primero. Su proyección coincide con él y el residual es cero, cuya normalización no está definida.']
  ]),
  'grado-analisis-real': bloque('De decimales racionales a un número real',[
    ['Toma los truncamientos 1,4; 1,41; 1,414 de √2 y sigue con sus cifras. ¿Cuánto difieren dos truncamientos con al menos k decimales?', 'Comparten el prefijo de k decimales. Su diferencia es menor que 10 elevado a −k.'],
    ['Dado ε>0, ¿cómo eliges un índice que controle a todas las parejas posteriores?', 'Elige k tal que 10 elevado a −k sea menor que ε. Todos los índices posteriores cumplen la cota. Esa es la condición de Cauchy.'],
    ['¿Qué añade la completitud cuando pasas de Q a R?', 'En R toda sucesión de Cauchy converge. Este ejemplo converge a √2, que no es racional. En la construcción por sucesiones se identifican las que difieren en una sucesión que tiende a cero.']
  ],[
    ['Supremo','Determina el supremo de {1−1/n : n entero positivo}. ¿Pertenece al conjunto?','1 acota todos los términos. Para cada δ>0 elige n>1/δ y el término supera 1−δ. Ninguno alcanza 1.'],
    ['Cuantificadores','¿Qué N garantiza |3/n|<0,01 para todo n≥N? Da el menor entero.','Exige n>300. El menor N es 301. Con 300 solo habría igualdad.'],
    ['Resto','Un sensor sustituye sen(0,2) por 0,2 en radianes. ¿Puedes garantizar, sin evaluar el seno con calculadora, que el error es menor que 0,0014?','El término cuadrático se anula y la tercera derivada tiene módulo ≤1. El resto es como máximo 0,2³/6, aproximadamente 0,00134.'],
    ['Compacidad','¿Tiene máximo la función x↦x en (0,1)? Explica qué ocurre con el supremo.','El supremo es 1, que queda fuera. Cada x admite un punto mayor, por ejemplo (x+1)/2. No hay máximo.']
  ]),
  'grado-series': bloque('Comprobar por separado los extremos',[
    ['En la serie de xⁿ/n para n≥1, ¿para qué |x| hay una cota geométrica sumable?', 'Si |x|<1, cada término absoluto es a lo sumo |x|ⁿ. La serie geométrica mayorante converge.'],
    ['¿Qué sucede al poner x=1 y x=−1?', 'En 1 aparece la armónica divergente. En −1 los signos alternan y 1/n decrece a cero. Hay convergencia condicional.'],
    ['¿Qué diferencia hay entre el error real en −1 y el siguiente término omitido?', 'El módulo del siguiente término es una cota superior. La cancelación de muchos términos hace que el error real pueda ser menor.']
  ],[
    ['Extremos','Determina los x reales para los que converge la serie de (x−2)ⁿ/n² desde n=1.','Converge absolutamente si |x−2|<1 y también en ambos extremos por comparación con 1/n². Fuera los términos no tienden a cero. Intervalo [1,3].'],
    ['Necesidad','Si una sucesión positiva aₙ tiende a cero, ¿tiene que ser finita la suma de todos sus términos?','No. En la serie armónica, cada bloque desde 2ᵏ hasta 2^(k+1)−1 suma al menos 1/2. Los bloques impiden converger.'],
    ['Cota','En una serie alternada con términos 1/n² decrecientes, se suman los primeros 9. ¿Es el error exactamente 0,01?','El criterio del resto da un error en módulo como máximo 1/10²=0,01. El dato es una cota, no una igualdad.'],
    ['Comparación','Decide la convergencia de la serie de n/(n³+1), n≥1.','Los términos son positivos y no superan 1/n². La serie de cuadrados recíprocos converge, luego la propuesta también.']
  ]),
  'grado-multidimensional': bloque('Invertir un cambio de coordenadas',[
    ['Sean u=x+y y v=x−y. ¿Qué magnitud recuperas si sumas ambas salidas?', 'u+v=2x. Así x=(u+v)/2.'],
    ['Recupera ahora y y comprueba la vuelta para (u,v)=(4,2).','Al restar queda u−v=2y. Resultan x=3 e y=1. Al sustituir se recuperan 4 y 2.'],
    ['¿Qué dice el determinante de la matriz de derivadas?', 'Vale −2, distinto de cero. El teorema de la función inversa garantiza inversión local. Aquí las fórmulas explícitas prueban además inversión global.']
  ],[
    ['Local y global','La aplicación exponencial compleja, vista en el plano, tiene determinante jacobiano positivo en todos los puntos. ¿Es inyectiva en todo el plano?','No. z y z+2πi tienen la misma exponencial. El determinante no nulo garantiza inversas locales.'],
    ['Diferenciabilidad','Sea f(x,y)=xy/(x²+y²) fuera del origen y f(0,0)=0. ¿Tiene diferencial en el origen?','Sobre los ejes vale cero y existen ambas parciales. Sobre y=x vale 1/2 para x≠0. Falla la continuidad, así que no es diferenciable.'],
    ['Relación implícita','Cerca de (3,4), x²+y²=25 define y como función de x. ¿Qué pendiente tiene?','La derivada parcial en y vale 8 y permite el despeje local. Al derivar, 2x+2y·y′=0, así y′=−3/4.'],
    ['Cambio de área','Se transforma un rectángulo de área 3 con (u,v)=(2x+y,y). ¿Cuánto mide su imagen?','La matriz tiene filas (2,1) y (0,1). El valor absoluto del determinante es 2, por lo que el área se duplica a 6.']
  ]),
  'grado-campos': bloque('Orientación en una circulación',[
    ['En el disco unidad considera F=(−y,x). Sobre su borde, ¿en qué dirección apunta el campo en (1,0)?','Allí F=(0,1), tangente en el sentido antihorario positivo.'],
    ['¿Cuánto vale ∂F₂/∂x−∂F₁/∂y?', 'Resulta 1−(−1)=2. El campo es suave en todo el disco, incluido el interior.'],
    ['¿Cómo obtienes la circulación con el borde antihorario?','El teorema de Green la iguala a la integral de 2 sobre el disco. Su área es π, luego la circulación vale 2π. Cambiar orientación invierte el signo.']
  ],[
    ['Flujo','Calcula el flujo saliente de F=(x,y,z) a través de la esfera unidad.','Su divergencia vale 3 en toda la bola. El flujo es 3·4π/3=4π.'],
    ['Orientación','El campo F=(−y/2,x/2,0) se recorre sobre el borde del disco de radio 2 en z=0 en sentido horario visto desde arriba. ¿Qué circulación resulta?','El rotacional es (0,0,1) y la normal compatible es hacia abajo. La integral vale −1 por el área, es decir −4π.'],
    ['Forma alternada','Evalúa dx∧dy sobre los vectores (1,3) y (2,5), en ese orden.','El determinante de esos vectores es 1·5−2·3=−1. Intercambiar el orden cambiaría el signo.'],
    ['Dominio perforado','En el plano sin el origen, F=(−y,x)/(x²+y²). ¿Puede tener un potencial global?','Sobre la circunferencia unidad el campo coincide con la tangente unitaria positiva, de circulación 2π. Un gradiente global tendría circulación cero en todo camino cerrado.']
  ]),
  'grado-afin': bloque('Puntos y rectas en coordenadas homogéneas',[
    ['En el plano proyectivo, ¿representan (2,4,2) y (1,2,1) puntos distintos?', 'Son múltiplos no nulos, por lo que representan el mismo punto. Al dividir por la última coordenada aparece el punto afín (1,2).'],
    ['¿Cómo verificas que ese punto pertenece a la recta X+Y−3Z=0?', 'Sustituye (1,2,1) y obtienes 0. Escalar el representante multiplica la evaluación por el mismo factor y conserva el cero.'],
    ['¿Dónde se encuentran las rectas Y=Z e Y=2Z?', 'Restando obtienes Z=0 e Y=0. El representante (1,0,0) determina el punto en el infinito común a esas paralelas.']
  ],[
    ['Incidencia','¿Qué recta proyectiva pasa por (1,0,1) y (0,1,1)?','Si la ecuación es aX+bY+cZ=0, los puntos dan a+c=0 y b+c=0. Una elección es X+Y−Z=0.'],
    ['Dualidad','Para la familia de rectas con coeficientes (a,b,c) que cumplen a+2b+c=0, ¿qué punto pertenece a todas?', 'La condición es precisamente evaluar la ecuación de la recta en (1,2,1). Ese punto pertenece a todas.'],
    ['Invertibilidad','¿Es T(x,y)=(x+2,0) un automorfismo afín del plano?', 'Es afín, pero proyecta toda su imagen en una recta y olvida y. No posee inversa en el plano.'],
    ['Clasificación','Describe los componentes de la superficie z²−x²−y²=1.','z²=1+x²+y² obliga a |z|≥1. Sus gráficas z=±√(1+x²+y²) son dos hojas separadas.']
  ]),
  'grado-topologia': bloque('Entornos en un producto',[
    ['En R² con la topología producto, ¿qué conjuntos sencillos forman una base?', 'Los rectángulos abiertos I×J, con I y J intervalos abiertos. Un abierto contiene un rectángulo alrededor de cada uno de sus puntos.'],
    ['Para el disco x²+y²<1, construye un rectángulo alrededor del origen contenido en él.', 'Sirve (−1/2,1/2)×(−1/2,1/2), pues dentro se cumple x²+y²<1/2.'],
    ['¿Es la recta horizontal y=0 abierta en el producto usual?', 'Cualquier rectángulo abierto que contenga uno de sus puntos permite variar y. Por tanto no cabe dentro de esa recta.']
  ],[
    ['Separación','En un conjunto de dos puntos distintos cuya única parte abierta no vacía es el total, ¿puedes separarlos por abiertos disjuntos?','Ambos tendrían que pertenecer al único abierto no vacío. No hay entornos disjuntos.'],
    ['Completitud','¿Es R con su distancia usual compacto por el hecho de ser completo?', 'No. Los abiertos (−n,n) cubren R y ninguna selección finita lo cubre.'],
    ['Frontera','Calcula la frontera de (0,1] en R.','Su cierre es [0,1] y su interior (0,1). Al quitar el interior del cierre quedan {0,1}.'],
    ['Cociente','Se identifican los extremos de [0,1] y ningún otro par distinto. ¿Qué otras clases contiene la clase de 1/3?', 'La clase del punto 1/3 es el conjunto unitario {1/3}. La única clase con dos representantes es {0,1}.']
  ]),
  'grado-diferencial': bloque('Medir la curvatura normal de un cilindro',[
    ['Parametriza el cilindro unidad por r(u,v)=(cos u,sen u,v). ¿Qué vectores tangentes da?', 'Las derivadas son rᵤ=(−sen u,cos u,0) y rᵥ=(0,0,1), ortonormales.'],
    ['Con la normal exterior n=(cos u,sen u,0), calcula n·rᵤᵤ y n·rᵥᵥ.', 'La segunda derivada en u es −n, en v es cero. Los productos valen −1 y 0.'],
    ['Usando IIᵢⱼ=n·rᵢⱼ, ¿por qué la curvatura gaussiana vale cero?', 'La matriz de la primera forma es la identidad y la de la segunda es diagonal (−1,0). El producto de las curvaturas principales es cero.']
  ],[
    ['Cambio de carta','Dos coordenadas de una curva se relacionan por v=2u+1. Si una función tiene derivada 6 respecto de u, ¿cuál tiene respecto de v?', 'u=(v−1)/2. Por la regla de la cadena resulta 6/2=3.'],
    ['Longitud','¿Cuánto mide r(t)=(2 cos t,2 sen t,3t) para 0≤t≤2π?', 'Su velocidad tiene norma √(4sen²t+4cos²t+9)=√13. Multiplica por 2π.'],
    ['Torsión','Una curva regular está en el plano z=0 y r′×r″ nunca es cero. ¿Cuál es su torsión?', 'El producto vectorial es perpendicular al plano y r‴ está en el plano. El producto triple es cero y su denominador no se anula.'],
    ['Normal','En la esfera unidad orientada hacia fuera, ¿qué plano tangente pasa por (0,1,0)?','El radio (0,1,0) es normal. El plano de desplazamientos perpendiculares al radio a partir del punto es y=1.']
  ]),
  'grado-estructuras': bloque('Órbitas de una acción con puntos fijos',[
    ['El grupo {1,−1} actúa en R por multiplicación. ¿Qué imágenes puede tener 3?', 'Los dos elementos llevan 3 a 3 y −3. Su órbita es {3,−3}.'],
    ['¿Cuál es la órbita de cero y qué elementos lo fijan?', 'Ambos lo fijan. La órbita es {0} y el estabilizador es todo el grupo.'],
    ['¿Qué observación impide que la acción sea transitiva?', 'Ningún elemento del grupo lleva 0 a 3. Hay varias órbitas y cada una es un conjunto de puntos accesibles entre sí.']
  ],[
    ['Núcleo e imagen','Para el homomorfismo de grupos aditivos Z→Z/5Z, n↦[2n], determina núcleo e imagen.','5 divide 2n exactamente cuando divide n, luego el núcleo es 5Z. El 2 tiene inverso módulo 5 y la imagen es todo el grupo de llegada.'],
    ['Ideales','En R[x], ¿pertenece x²−1 al ideal generado por x−1? ¿Y x²+1?', 'El primero es (x−1)(x+1). El segundo vale 2 en x=1, mientras todo múltiplo de x−1 vale cero allí.'],
    ['Cociente','¿Es R[x]/(x²−1) un cuerpo?', 'Las clases no nulas de x−1 y x+1 tienen producto cero. En un cuerpo eso es imposible.'],
    ['Tamaño de órbita','Un grupo de 12 elementos actúa sobre un conjunto y exactamente 3 elementos fijan un punto. ¿Cuántas imágenes distintas tiene?', 'Cada imagen corresponde a una clase lateral del estabilizador, con 3 elementos por clase. Hay 12/3=4 imágenes.']
  ]),
  'grado-aritmetica': bloque('Describir todas las soluciones enteras',[
    ['¿Por qué 6x+9y=3 sí puede tener soluciones enteras?', 'El máximo común divisor es 3 y divide el segundo miembro. Tras dividir se obtiene 2x+3y=1.'],
    ['Encuentra una solución y un desplazamiento que conserve el resultado.', 'Sirve (−1,1). Aumentar x en 3 y reducir y en 2 cambia el primer miembro simplificado en 6−6=0.'],
    ['¿Cómo justificas que eso produce todas las soluciones?', 'La diferencia de dos soluciones cumple 2Δx=−3Δy. La coprimalidad obliga a Δx=3t y Δy=−2t, con t entero.']
  ],[
    ['Imposibilidad','¿Tiene solución entera 10x+15y=7?', 'El lado izquierdo siempre es múltiplo de 5 y 7 no lo es.'],
    ['Congruencias','Un entero vale 2 módulo 3 y 1 módulo 5. ¿Cuáles son todos los valores?', 'Escribe n=1+5k. Módulo 3 queda 1+2k≡2, luego k≡2. Así n=11+15t.'],
    ['Factorización','¿Es irreducible x⁴−1 sobre Q?','No. Es (x−1)(x+1)(x²+1), donde el último factor no tiene raíces racionales.'],
    ['Automorfismos','En Q(∛2) considerado como subcuerpo real, ¿cuántas imágenes posibles tiene ∛2 bajo un automorfismo que fija Q?', 'La imagen debe ser una raíz de x³−2 en ese campo. Solo hay una raíz real. Debe fijar ∛2 y todo el cuerpo que genera.']
  ]),
  'grado-laurent': bloque('Sumar las contribuciones de varios polos',[
    ['Para f(z)=1/[z(z−2)], ¿qué singularidades hay y de qué orden?', 'Los ceros del denominador son 0 y 2, ambos simples y sin cancelación.'],
    ['¿Qué coeficiente de 1/(z−a) se obtiene cerca de cada polo a?', 'Multiplica por z−a y evalúa en a. En cero resulta −1/2. En dos, 1/2. Estos son los residuos.'],
    ['¿Por qué la integral sobre |z|=3 antihoraria es cero pese a encerrar dos polos?', 'La suma de los residuos es cero. El teorema multiplica esa suma por 2πi. La circunferencia no pasa por ninguno de los polos.']
  ],[
    ['Removible','¿Qué valor permite extender holomórficamente (eᶻ−1)/z al origen?', 'El desarrollo de eᶻ empieza por 1+z. El cociente empieza por 1+z/2, así que el valor es 1.'],
    ['Esencial','Clasifica la singularidad de e^(1/z) en cero.','Su desarrollo contiene términos z elevado a −k para todo k≥1. La parte principal tiene infinitos términos y la singularidad es esencial.'],
    ['Selección de polos','Calcula la integral de 1/[(z−1)(z−3)] sobre |z|=2, en sentido antihorario.','Solo queda dentro z=1. Su residuo es 1/(1−3)=−1/2. La integral es −πi.'],
    ['Corona','Da los dos primeros términos no nulos de 1/(z−1) en una expansión válida para |z|>1.','Escribe (1/z)/(1−1/z). La serie empieza 1/z+1/z² y converge porque |1/z|<1.']
  ]),
  'grado-fubini': bloque('Detectar cuándo falla el intercambio de sumas',[
    ['En una matriz infinita de índices positivos, pon 1 en (i,i), −1 en (i,i+1) y cero fuera. ¿Qué suma da cada fila?', 'Cada fila contiene un 1 y un −1. Su suma es cero y la suma de las sumas por filas es cero.'],
    ['¿Qué sucede por columnas?', 'La primera solo tiene un 1. Cada columna posterior contiene ambos signos. Sumando las sumas por columnas sale 1.'],
    ['¿Por qué esos resultados diferentes no contradicen Fubini?', 'La suma de valores absolutos vale 2 por fila e infinito en total. Falta integrabilidad absoluta para esta matriz con ambos signos.']
  ],[
    ['Rectángulo','Calcula la integral de xy en 0≤x≤2, 0≤y≤1.','La función es continua en el rectángulo. Separando integrales sale (∫x dx)(∫y dy)=2·1/2=1.'],
    ['Dominio variable','Una densidad vale 2 en 0<y<x<1 y cero fuera. Calcula la densidad marginal de y.','Para 0<y<1 integra 2 respecto a x desde y hasta 1. Resulta 2(1−y). Fuera del intervalo vale cero.'],
    ['Normas','Respecto a la longitud en [0,1], f vale 3 en [0,1/9] y cero en el resto. ¿Cuáles son sus normas L¹ y L²?','La primera es 3/9=1/3. Para la segunda integra 9 sobre un intervalo de longitud 1/9 y toma la raíz. Sale 1.'],
    ['Hipótesis','En un producto de dos espacios de probabilidad f es medible y no negativa, pero su integral puede ser infinita. ¿Deben coincidir las integrales iteradas?','Sí, por Tonelli para funciones no negativas. Pueden coincidir en +∞ sin que f sea integrable en valor absoluto finito.']
  ]),
  'grado-funcional': bloque('Pasar de una señal al espectro',[
    ['Sea f(t)=1 en [−1,1] y cero fuera. Con la convención F(ω)=∫f(t)e^(−iωt)dt, ¿cuál es F(0)?','Al poner ω=0 el factor exponencial vale uno. La integral es el área del rectángulo, igual a 2.'],
    ['Para ω≠0, ¿qué ocurre con la parte imaginaria?', 'Es el negativo de sen(ωt), una función impar en el intervalo simétrico. Su integral se anula.'],
    ['Calcula la parte real y comprueba el límite en ω=0.', 'Integra cos(ωt) desde −1 hasta 1. Sale 2sen(ω)/ω, cuyo límite al tender ω a 0 vale 2.']
  ],[
    ['Proyección','En R² con producto usual, ¿qué punto de la recta generada por (1,1) está más cerca de (2,0)?','La proyección es [(2,0)·(1,1)/2](1,1)=(1,1). El residuo (1,−1) es perpendicular a la recta.'],
    ['Base hilbertiana','En el espacio de sucesiones de cuadrado sumable, x=(1,1/2,1/4,…). ¿Cuál es la norma al cuadrado del error tras conservar solo las dos primeras coordenadas?','Se suma la cola de cuadrados 1/16+1/64+… Es geométrica y vale (1/16)/(1−1/4)=1/12.'],
    ['Transformación','Si F(ω)=∫f(t)e^(−iωt)dt y g(t)=f(t−a), ¿cómo cambia la transformada para f integrable?', 'Pon s=t−a. Sale e^(−iωa)F(ω). La traslación modifica la fase y conserva el módulo.'],
    ['Norma de operador','En C[0,1] con norma supremo, L(f)=∫₀¹f(t)dt. Determina su norma.','Si ||f||≤1, el valor absoluto de la integral es ≤1. Con f constante igual a 1 se alcanza la cota.']
  ]),
  'grado-edo': bloque('Por qué un dato inicial admite soluciones retardadas',[
    ['Para y′=2√y e y(0)=0 con t≥0, ¿sirve y=0?', 'Sí. La derivada y el segundo miembro son cero en todo instante.'],
    ['¿Puedes permanecer en cero hasta el instante a y después crecer?', 'Para t≤a usa 0 y para t≥a usa (t−a)². Ambas ramas y sus derivadas coinciden en a. Después de a, la derivada 2(t−a) coincide con 2√y.'],
    ['¿Qué hipótesis de unicidad local falla cerca de y=0?', 'La razón |2√y−0|/|y−0|=2/√y crece sin cota al acercarte por la derecha. No hay constante local de Lipschitz en y.']
  ],[
    ['Primer orden','Halla la solución de y′=3y e y(0)=2.','y=2e^(3t) satisface la ecuación y el dato. El segundo miembro es Lipschitz en y y la solución es única.'],
    ['Contorno','Para y″+y=0 con y(0)=0 e y(π)=0, ¿queda fijada una única solución?','La solución general es A cos t+B sen t. El primer dato fuerza A=0 y el segundo vale para todo B. Hay infinitas.'],
    ['Resonancia incompatible','¿Existe y con y″+y=0, y(0)=0 e y(π)=1?','El primer dato reduce las soluciones a B sen t. Todas valen cero en π, así que los datos son incompatibles.'],
    ['Intervalo máximo','Para y′=y² e y(0)=1, ¿qué sucede al acercarse t a 1 desde abajo?', 'Separar e integrar da 1/y=1−t. La solución 1/(1−t) crece sin cota. El intervalo máximo que contiene cero es (−∞,1).']
  ]),
  'grado-dinamica': bloque('Evaluar un ciclo completo',[
    ['Para f(x)=1−x², ¿qué ocurre al empezar en 0?', 'La primera iteración da 1 y la segunda devuelve 0. Es un ciclo de periodo dos.'],
    ['¿Qué derivada gobierna un pequeño error tras dos iteraciones?', 'La derivada de f compuesta consigo misma es f′(f(x))f′(x). En 0 los factores son −2 y 0.'],
    ['¿Qué información proporciona el producto cero?', 'Su módulo menor que uno indica atracción local bajo la segunda iteración. No prueba atracción para todos los puntos iniciales.']
  ],[
    ['Estabilidad','Para f(x)=1+x/2, ¿adónde van las iteraciones desde cualquier real?', 'El punto fijo es 2 y cada nuevo error respecto a 2 es la mitad del anterior. Convergen globalmente a 2.'],
    ['Caso límite','Para f(x)=x+x³ en torno a x=0, ¿qué le ocurre a un valor inicial positivo pequeño al iterar?', 'Es positivo y aumenta en cada paso. No puede converger a un límite positivo finito porque este tendría que satisfacer L³=0. Se aleja del origen aunque f′(0)=1.'],
    ['Parámetro','En fₐ(x)=x+a−x², ¿cuántos puntos fijos reales hay al pasar a de negativo a positivo?', 'La condición es x²=a. Para a<0 no hay solución real, para cero hay una y para a>0 hay dos.'],
    ['Perturbación','Un ciclo de periodo dos tiene derivadas locales 4 y −0,1. ¿Crece una perturbación pequeña tras completar muchas vueltas?', 'El multiplicador de una vuelta es −0,4. Su módulo menor que uno indica decrecimiento local, con alternancia de signo por vuelta.']
  ]),
  'grado-edp-debiles': bloque('Trasladar una derivada a la función de prueba',[
    ['En (0,1), −u″=f y u se anula en los extremos. Multiplica por una función suave v que también se anula allí. ¿Qué integras?', 'Integra −u″v sobre el intervalo y lo igualas a la integral de fv.'],
    ['¿Qué término queda al integrar por partes?', 'Aparecen −[u′v] de 0 a 1 y ∫u′v′. El primero vale cero por la condición sobre v.'],
    ['¿Por qué esta identidad permite trabajar con menos regularidad?', 'La identidad ∫u′v′=∫fv solo usa primeras derivadas. Se busca u en H¹ con traza cero que la cumpla para todas las funciones de prueba admisibles.']
  ],[
    ['Forma débil','En (0,1) sea u=x(1−x) con extremos nulos. ¿Qué f hace que ∫u′v′=∫fv para toda v suave nula en los extremos?', 'Como u″=−2, integrar por partes da ∫u′v′=∫2v, luego f=2.'],
    ['Clasificación','Clasifica uₓₓ+4uₓᵧ+uᵧᵧ=0 en dos variables.','Con la convención A uₓₓ+2B uₓᵧ+C uᵧᵧ, A=C=1 y B=2. B²−AC=3>0, luego es hiperbólica.'],
    ['Compatibilidad','Para −u″=1 en (0,1) se exige u′(0)=u′(1)=0. ¿Puede cumplirse?', 'Integra la ecuación. El lado izquierdo da −u′(1)+u′(0)=0 y el derecho da 1. Hay contradicción.'],
    ['Discretización','Para una aproximación u=cφ con φ=x(1−x) se exige ∫u′φ′=∫φ en [0,1]. ¿Cuánto vale c?', 'La integral de (1−2x)² es 1/3 y la de x(1−x) es 1/6. De c/3=1/6 resulta c=1/2.']
  ]),
  'grado-probabilidad': bloque('Transformar una variable con dos ramas',[
    ['X es uniforme en [−1,1] e Y=X². Para 0<y<1, ¿qué valores de X dan Y≤y?', 'Quedan entre −√y y √y. Hay que conservar las dos ramas, pues X puede tener ambos signos.'],
    ['¿Qué probabilidad tiene ese intervalo?', 'Su longitud es 2√y y la densidad es 1/2. Por tanto Fᵧ(y)=√y.'],
    ['¿Qué densidad resulta y cómo compruebas la masa total?', 'Deriva para obtener 1/(2√y) en (0,1). Su integral impropia entre 0 y 1 vale 1.']
  ],[
    ['Dependencia','Dos variables Bernoulli toman (0,0) y (1,1) con probabilidad 1/2 cada uno. ¿Son independientes?', 'Cada una vale 1 con probabilidad 1/2. El producto sería 1/4, pero el suceso conjunto tiene probabilidad 1/2.'],
    ['Normalización','Las observaciones son independientes e idénticamente distribuidas, de media 5 y desviación 2. Para n=100 la media muestral vale 5,4. ¿Cuántos errores estándar supera la media teórica?', 'El error estándar es 2/√100=0,2. El desplazamiento 0,4 equivale a dos errores estándar.'],
    ['Inversa de distribución','X es uniforme en [0,1] e Y=X³. ¿Qué umbral deja un octavo de probabilidad por debajo para Y?', 'P(Y≤y)=y elevado a 1/3. Para que sea 1/8 hay que tomar y=(1/8)³=1/512.'],
    ['Condicional','Un punto se elige uniformemente en el cuadrado unidad. Sabiendo que x+y≤1, ¿cuál es la probabilidad de x>1/2?', 'La región condicionada tiene área 1/2. La parte con x>1/2 es un triángulo con catetos 1/2 y área 1/8. El cociente es 1/4.']
  ]),
  'grado-estimacion': bloque('Medir la potencia para una alternativa concreta',[
    ['Dos ensayos Bernoulli independientes tienen probabilidad p de éxito. Rechazas p=1/2 solo con dos éxitos. ¿Qué hace que se produzca un rechazo?', 'El suceso es éxito en ambos ensayos. Su probabilidad es p² por independencia.'],
    ['¿Cuál es la probabilidad de rechazo cuando la hipótesis nula es cierta?', 'Sustituye p=1/2 y obtienes 1/4. Es la probabilidad de error de tipo I de esta regla.'],
    ['Si p=0,8, ¿con qué probabilidad se detecta el cambio?', 'La potencia es 0,8²=0,64. En los casos restantes, de probabilidad 0,36, la regla no rechaza.']
  ],[
    ['Eficiencia','X₁ y X₂ son independientes, con la misma media μ y varianza 4. Compara X₁ con (X₁+X₂)/2 como estimadores de μ.','Ambos son insesgados. La varianza del promedio es (4+4)/4=2, menor que 4.'],
    ['Máxima verosimilitud','En cuatro ensayos Bernoulli independientes se observan tres éxitos. ¿Qué p maximiza la probabilidad del resultado?', 'La verosimilitud es proporcional a p³(1−p). Su derivada se anula dentro del intervalo en p=3/4 y los extremos dan cero.'],
    ['Prueba de signos','Sin empates, cuatro diferencias independientes tienen signos equiprobables bajo la hipótesis nula. Todas resultan positivas. ¿Cuál es la probabilidad unilateral de un resultado al menos tan extremo?', 'Para la alternativa positiva solo hay un patrón tan extremo, los cuatro signos positivos. Su probabilidad es (1/2)⁴=1/16.'],
    ['Sesgo','Una medición X tiene media μ y varianza 9. Un estimador añade siempre 2 a X. ¿Cuál es su error cuadrático medio respecto a μ?', 'El sesgo es 2 y la varianza sigue siendo 9. El error cuadrático medio es 9+2²=13.']
  ]),
  'grado-modelos-datos': bloque('Separar variación entre grupos y dentro de ellos',[
    ['Los grupos A=(1,3) y B=(5,7) tienen dos datos cada uno. ¿Cuáles son sus medias y la media global?', 'Las medias son 2 y 6. Los cuatro datos juntos tienen media 4.'],
    ['¿Cuánta suma de cuadrados queda dentro de los grupos?', 'Cada observación dista una unidad de su media de grupo. Hay cuatro cuadrados iguales a 1 y suman 4.'],
    ['¿Qué parte corresponde a la diferencia entre las medias y cuánto vale F?', 'Entre grupos hay 2(2−4)²+2(6−4)²=16. Divide por 1 grado de libertad entre grupos y por 2 dentro. Resulta F=16/(4/2)=8.']
  ],[
    ['Interpretación','Un modelo logístico estima odds iguales a 3 para cierto perfil. ¿Qué probabilidad predice?', 'Si p/(1−p)=3, entonces p=3/4. Las odds expresan éxitos por fallo, no una probabilidad de 3.'],
    ['Validación temporal','En enero debes predecir febrero. Al ajustar usas la media de enero a marzo para transformar enero. ¿Permite ese diseño medir el rendimiento que tendrías en enero?', 'No. La transformación incorpora marzo. Ajusta la transformación con el historial disponible a fecha de predicción y reserva el futuro.'],
    ['Descomposición','En un ANOVA de un factor con tres grupos y nueve datos, las sumas de cuadrados entre y dentro son 12 y 6. Calcula F.','Los grados de libertad son 2 y 6. Las medias cuadráticas son 6 y 1. Su cociente es 6.'],
    ['Confusión','Dos hospitales tienen mortalidades globales diferentes y atienden proporciones muy distintas de pacientes graves. ¿Basta la diferencia global para atribuir un efecto al hospital?', 'No. La gravedad afecta tanto a la composición como al desenlace. Compara dentro de niveles comparables y examina selección y otros factores antes de atribuir causalidad.']
  ]),
  'grado-estocasticos': bloque('Qué información hay al hacer una apuesta',[
    ['Sₙ es la suma de n pasos independientes ±1 equiprobables. Tras el paso n conoces todo el historial. ¿Qué media tiene el paso siguiente dado ese historial?', 'La independencia conserva las probabilidades 1/2 y 1/2. La media condicional del incremento es 0.'],
    ['¿Qué valor tiene la predicción condicional de Sₙ₊₁?', 'Sₙ ya es conocido. Súmale la media condicional del incremento. Resulta Sₙ, propiedad de martingala para la información acumulada.'],
    ['¿Sería un tiempo de parada decidir en n mirando si el paso n+1 será positivo?', 'No. En n aún no sabes ese paso. La decisión debe poder tomarse usando solo las observaciones disponibles hasta n.']
  ],[
    ['Llegadas','Un proceso de Poisson tiene tasa 3 por hora. ¿Cuál es la probabilidad de ninguna llegada en 20 minutos?', 'El número esperado en 1/3 de hora es 1. La probabilidad de cero llegadas es e⁻¹.'],
    ['Equilibrio','Una cola M/M/1 tiene tasa de llegada 2 y de servicio 4 por hora. ¿Cuál es su probabilidad estacionaria de estar vacía?', 'La razón de carga es ρ=1/2<1. Las probabilidades estacionarias son (1−ρ)ρⁿ. La de n=0 es 1/2.'],
    ['Condicionamiento','En un paseo simétrico con incrementos independientes, conoces S₅=3. ¿Cuál es la media condicional de S₇?', 'Los siguientes dos incrementos tienen media cero y son independientes del pasado. La media sigue siendo 3.'],
    ['Difusión','Para movimiento browniano estándar B, ¿cuál es la varianza de B(5)−B(2)? ¿Y su covarianza con B(2)?','El incremento tiene varianza 5−2=3. Es independiente del pasado hasta tiempo 2 y su covarianza con B(2) vale cero.']
  ]),
  'grado-aproximacion': bloque('Construir una interpolación cúbica por tramos',[
    ['Quieres unir (0,0), (1,1) y (2,0) con una spline cúbica natural. ¿Qué significa natural en los extremos?', 'La segunda derivada se fija en cero en 0 y 2. En el nudo 1 deben coincidir el valor y las dos primeras derivadas de ambos tramos.'],
    ['Por simetría toma s(x)=ax³+bx en [0,1] y s(2−x) en [1,2]. ¿Por qué la pendiente en 1 debe anularse?', 'Las pendientes laterales son opuestas por reflexión. Para que coincidan han de valer cero. Las dos segundas derivadas coinciden por simetría.'],
    ['¿Qué coeficientes satisfacen las condiciones?', 's(1)=1 da a+b=1. La pendiente 3a+b=0. Restando obtienes a=−1/2 y b=3/2. En el extremo 0 la segunda derivada 6ax vale cero.']
  ],[
    ['Redondeo','Para x pequeño, ¿cómo evaluarías √(1+x)−1 evitando restar números casi iguales?', 'Multiplica por el conjugado. Resulta x/(√(1+x)+1), equivalente en el dominio real x≥−1.'],
    ['Coste y error','Una discretización tiene error proporcional a h² y coste proporcional a 1/h. ¿Cómo cambian aproximadamente al dividir h por cuatro?', 'El error pasa a 1/16 y el coste se multiplica por 4 en el régimen indicado.'],
    ['Criterio de paro','Buscas una raíz de f en [1,2]. Allí f es derivable y |f′|≥2. Una aproximación de ese intervalo da |f(x)|=0,006. Sabiendo que existe una raíz allí, ¿qué error máximo se deduce?', 'Por el teorema del valor medio entre x y la raíz, el residual es al menos 2 veces la distancia. El error no supera 0,003.'],
    ['Paso no lineal','Para resolver x²+y=3, x+y²=3 partes de (1,1). ¿Qué candidato predice la aproximación lineal de ambas ecuaciones en ese punto?', 'Los residuales son −1 y −1. Las correcciones satisfacen 2Δx+Δy=1 y Δx+2Δy=1. Suman 1/3 a cada coordenada y el candidato es (4/3,4/3).']
  ]),
  'grado-optimizacion': bloque('Certificar una asignación de transporte',[
    ['Dos almacenes envían una unidad cada uno a dos tiendas que necesitan una unidad cada una. ¿Qué variables describen sin ambigüedad un plan?', 'Usa xᵢⱼ≥0 para la cantidad del almacén i a la tienda j. Cada fila y cada columna deben sumar una unidad.'],
    ['Los costes por unidad son (1,4) desde el primero y (3,2) desde el segundo. ¿Qué coste logra el plan diagonal?', 'Envía del primero a la primera y del segundo a la segunda. El coste es 1+2=3.'],
    ['¿Cómo demuestras que repartir en cantidades fraccionarias no mejora el coste?', 'Cada unidad del primer almacén cuesta al menos 1 y cada unidad del segundo al menos 2. Todo plan cuesta al menos 3. La diagonal alcanza esa cota.']
  ],[
    ['Óptimo múltiple','Minimiza x+y sujeto a x+y≥2, x≥0 e y≥0. ¿Cuál es el valor óptimo y qué puntos lo alcanzan?', 'El mínimo vale 2 por la primera restricción. Lo alcanza todo el segmento desde (0,2) hasta (2,0).'],
    ['Relajación','Minimiza el entero no negativo n sujeto a 2n≥7. ¿Qué valores tienen el óptimo real relajado y el entero?', 'La relajación permite n=3,5. El entero menor admisible es 4. La cota real se redondea hacia arriba porque el objetivo es entero.'],
    ['Frontera','Minimiza (x−3)² con x≤1. Justifica qué ocurre con la restricción en la solución.', 'El mínimo sin restricción está en 3. La función decrece hasta 3 y el mayor x permitido es 1. La restricción es activa y el coste vale 4.'],
    ['Transporte','Dos proveedores disponen de 2 y 1 unidades. Las tiendas A y B piden 1 y 2. Los costes a (A,B) son (1,5) y (2,1). ¿Qué envío minimiza el pago?', 'Envía del primero una unidad a A y una a B; del segundo una a B. El coste es 7. Si el segundo desvía t unidades a A, el primero debe desviar t de A a B. El coste sube (2−1+5−1)t=5t.']
  ]),
  'grado-algoritmos': bloque('Evaluar un algoritmo con decisiones aleatorias',[
    ['Para hallar un elemento marcado en una lista de cuatro eliges cada vez una posición uniforme, con reemplazo. Solo una posición está marcada. ¿Qué probabilidad hay de éxito en un intento?', 'Una de las cuatro posiciones cumple la condición. La probabilidad es 1/4 en cada intento independiente.'],
    ['Si E es el número esperado de intentos, ¿qué ecuación satisface tras el primer intento?', 'Ya has gastado un intento. Con probabilidad 3/4 vuelves a la situación inicial. Por tanto E=1+(3/4)E.'],
    ['¿Qué significa obtener E=4 para el tiempo de ejecución?', 'Cuatro es la media en muchas ejecuciones. No hay un máximo finito garantizado con reemplazo: se puede repetir una posición fallida cualquier número de veces.']
  ],[
    ['Complejidad esperada','Una prueba independiente acierta con probabilidad 1/5. ¿Cuántas pruebas se esperan hasta el primer acierto y qué probabilidad hay de superar tres pruebas?', 'La esperanza es 5. Para superar tres pruebas deben fallar las tres primeras. La probabilidad es (4/5)³=64/125.'],
    ['Representación','En un grafo simple no dirigido con n vértices y n aristas, compara cuántas entradas se almacenan en una matriz de adyacencia completa y en listas de vecinos.', 'La matriz tiene n² entradas. Las listas guardan dos apariciones por arista y una cabecera por vértice, un total de orden n.'],
    ['Invariante','Un programa inicia i=0 y s=0. Mientras i<n, incrementa i y después añade 2i−1 a s. ¿Qué devuelve para n entero no negativo?', 'Tras i pasos se cumple s=i². Pasar de i a i+1 añade 2(i+1)−1, la diferencia de cuadrados consecutivos. Al salir devuelve n².'],
    ['Límite de una prueba','Un buscador binario acierta en 200 pruebas con listas ordenadas. Ahora busca 5 en [5,1,3]. ¿Encontrará el 5 con esa entrada? Justifica tu respuesta.', 'El centro vale 1. Como 1<5, busca a la derecha y descarta el 5 que estaba a la izquierda. Después de probar 3 devuelve que no lo encontró. La regla de descarte depende de que la lista esté ordenada.']
  ]),
  'grado-defensa': bloque('Escribir una defensa que otro pueda reproducir',[
    ['Dos equipos proponen predicciones para tres días. Los valores reales son (2,4,6), A=(2,4,3) y B=(3,5,7). ¿Qué debes acordar antes de medir?', 'Define la unidad, las fechas que se reservan y la pérdida relevante para la decisión. Si cada unidad de error cuesta igual, usa error absoluto.'],
    ['¿Qué muestran la media de errores absolutos y el peor error?', 'A produce (0,0,3) y B produce (1,1,1). La media es 1 para ambos. El peor error es 3 para A y 1 para B.'],
    ['¿Qué información permite que un tercero compruebe la conclusión?', 'Conserva las observaciones, su procedencia y fechas, las predicciones previas, el cálculo y la versión de los datos. Explica por qué el criterio elegido corresponde a la decisión.']
  ],[
    ['Predicción fuera de muestra','Usaste enero a junio para elegir entre cinco modelos y luego publicaste el error de esos mismos meses. ¿Qué dato falta para sostener una afirmación de predicción futura?', 'Necesitas una evaluación con fechas posteriores reservadas, sin volver a elegir el modelo a partir de sus resultados. El error de selección puede ser optimista.'],
    ['Afirmación causal','Tras cambiar un horario, la asistencia media subió de 20 a 25. Al mismo tiempo comenzó una campaña. ¿Permiten esos datos atribuir el aumento al horario?', 'Las dos intervenciones cambian juntas. Se necesitan grupos o periodos comparables que separen sus efectos. La diferencia observada es 5, pero su atribución causal queda abierta.'],
    ['Sensibilidad','Un proyecto tarda T=120/v horas y v se estima entre 8 y 12 unidades por hora. ¿Qué intervalo comunicarías y qué supuesto lo justifica?', 'Con 120 unidades fijas y velocidad constante positiva, T decrece al aumentar v. Los extremos son 120/12=10 y 120/8=15 horas.'],
    ['Reproducibilidad','Dos informes usan el mismo nombre de conjunto de datos y obtienen medias 8 y 9. ¿Qué evidencias pedirías antes de decidir que uno calculó mal?', 'Compara versiones y fechas, filas incluidas, unidades, tratamiento de ausentes y código del cálculo. Un promedio distinto puede proceder de filtros diferentes aun con aritmética correcta.']
  ])
};

function taller(id, titulo, preguntas) {
  grado[id].lecciones.push({ titulo, pasos: preguntas.map(([pregunta, solucion]) => ({ pregunta, solucion })) });
}

taller('puente-universidad','Un total que oculta varios repartos',[
  ['Cuatro enteros positivos suman 8. Antes de calcular, ¿quedan fijados todos sus valores?', 'El total impone una condición, pero al variar una entrada puedes compensar otra. Empieza por dos listas distintas que conserven 8.'],
  ['¿Qué productos obtienes con (2,2,2,2) y (1,1,1,5)?','Los productos son 16 y 5. Dos listas que comparten suma dan productos diferentes.'],
  ['Si también se sabe que las cuatro entradas son iguales, ¿qué ambigüedad se elimina?', 'Cada entrada debe valer 8/4=2. Ahora sí queda determinado el producto y vale 16.']
]);
taller('analisis-medida','Una cota que permite integrar un límite',[
  ['Para 0<x<1, fₙ(x)=xⁿ. ¿Qué valor queda en cada punto al crecer n?', 'Cada x está entre cero y uno. Sus potencias tienden a cero en cada punto fijo.'],
  ['¿Qué función integrable controla todas las fₙ?', 'La constante 1 domina sus valores absolutos y su integral en el intervalo vale 1. Vale para cualquier n.'],
  ['¿Qué concluyes de sus integrales y cómo lo compruebas directamente?', 'Por convergencia dominada tienden a cero. La integral directa es 1/(n+1), que confirma la predicción.']
]);
taller('complejo-holomorfas','El papel de la orientación y del número de vueltas',[
  ['Sobre el círculo de radio dos, parametriza una vuelta antihoraria empezando en 2.', 'Usa z(t)=2e^(it) desde t=0 hasta 2π. La derivada es 2ie^(it).'],
  ['¿En qué se convierte dz/z sobre ese camino?', 'El cociente z′(t)/z(t) es i. Integrarlo a lo largo del intervalo da 2πi.'],
  ['¿Qué integral obtendrías con dos vueltas horarias?', 'Invierte la orientación para cambiar el signo y cuenta las dos vueltas. El resultado es −4πi.']
]);
taller('edp-contornos','Cuándo dos señales de transporte se suman',[
  ['Una señal se traslada a velocidad 2 sin deformarse. Si al inicio u(x,0)=g(x), ¿qué punto origina la señal que ves en x a tiempo t?', 'Retrocede 2t unidades y llegas a x−2t. La solución es g(x−2t).'],
  ['Si la señal inicial es la suma de dos perfiles g y h, ¿cuál llega a x?', 'Ambos perfiles se trasladan la misma distancia. Llega g(x−2t)+h(x−2t). La ecuación lineal admite esta suma.'],
  ['En el semieje x≥0 y a tiempo 2, ¿basta el perfil inicial para determinar el valor en x=1?', 'Al retroceder llegas a x=−3 fuera del dominio. La trayectoria cruza x=0 a tiempo 1,5. Necesitas el dato de entrada en ese borde.']
]);
taller('analisis-uniforme','Buscar el punto donde el error es mayor',[
  ['Sea fₙ(x)=nx/(1+n²x²) en [0,1]. ¿Qué límite ves para cada x fijo?', 'En 0 todas valen 0. Para x positivo fijo el denominador crece como n² y el numerador como n. También tienden a cero.'],
  ['¿Qué pasa si en cada n observas el punto x=1/n?', 'El numerador vale 1 y el denominador 2, luego el valor permanece en 1/2. Ese punto sí está en el intervalo.'],
  ['¿Se puede elegir un mismo n a partir del cual toda la gráfica quede a menos de 1/4 del límite?', 'No. Cada gráfica tiene al menos ese punto con error 1/2. Eso descarta la convergencia uniforme.']
]);
taller('tfg-modelizacion','Separar el error de medición del ajuste',[
  ['Un depósito recibe 10 litros por minuto. El modelo V=a+10t predice 80 litros a los 6 minutos. ¿Qué a supone?', 'Sustituye t=6 y despeja a=80−60=20 litros.'],
  ['El sensor que dio 80 puede desviarse hasta 3 litros. ¿Qué rango admite a?', 'El volumen real a los 6 minutos está entre 77 y 83. Al restar los 60 añadidos se obtiene entre 17 y 23 litros.'],
  ['¿Qué dato independiente pondría a prueba el modelo y qué limitación tendrías que comunicar?', 'Reserva una lectura posterior, predícela con la banda de a y contrástala. Una única medición inicial no comprueba que el caudal se mantenga constante.']
]);
taller('puente-demostraciones','Elegir la negación de una afirmación',[
  ['¿Cómo negarías «para todo real x existe un entero n mayor que x»?', 'Intercambia los cuantificadores y niega la comparación. La negación dice que existe un x real tal que todo entero n satisface n≤x.'],
  ['Para x=4,2, ¿basta n=5 para demostrar la afirmación universal?', 'Solo comprueba ese ejemplo. Hace falta construir un entero apropiado para cualquier x.'],
  ['¿Qué construcción funciona incluso cuando x es entero negativo?', 'Usa n=⌊x⌋+1. Por la propiedad de la parte entera, siempre se cumple x<n.']
]);
taller('grado-logica','Cambiar el modelo de una misma frase',[
  ['Considera la frase «para todo x existe y con x+y=0». ¿Qué significa que sea verdadera en Z?', 'Cada x recorre los enteros y el testigo y también debe ser entero. Puedes tomar y=−x para cada x.'],
  ['¿Sigue siendo verdadera en los naturales con cero y la suma usual?', 'Prueba x=1. Ningún y natural anula 1 al sumarlo, así que falla un caso universal.'],
  ['¿Qué concluyes sobre deducir validez universal desde un ejemplo de estructura?', 'Una estructura favorable demuestra satisfacción en esa estructura. Otra estructura que la refuta basta para descartar validez en todas.']
]);
taller('grado-combinatoria','Quitar solapamientos en un recuento',[
  ['En los enteros del 1 al 30, ¿cuántos son múltiplos de 2 y cuántos de 3?', 'Hay 15 múltiplos de 2 y 10 de 3, contando hasta el extremo 30 incluido.'],
  ['Al sumar 15+10, ¿qué enteros se cuentan dos veces?', 'Los múltiplos de 6, desde 6 hasta 30. Son cinco.'],
  ['¿Cuántos no son múltiplos de 2 ni de 3?', 'La unión contiene 15+10−5=20. El complemento dentro del universo especificado contiene 30−20=10.']
]);
taller('grado-grafos','Un corte que certifica que el flujo ya es máximo',[
  ['Hay arcos s→a de capacidad 4, s→b de 2, a→t de 1, a→b de 3 y b→t de 4. ¿Qué límite imponen las entradas a t?', 'Solo llegan a→t y b→t, con capacidades 1 y 4. En total no pueden entrar más de 5 unidades.'],
  ['¿Cómo haces llegar 5 sin sobrepasar capacidad ni perder flujo en los nodos?', 'Envía 3 de s a a y 2 de s a b. Desde a manda 1 a t y 2 a b. Desde b manda sus 4 a t.'],
  ['¿Por qué ese plan ya certifica optimalidad?', 'Es factible y alcanza la cota 5 del corte que separa t del resto. Cualquier otro plan tiene la misma cota superior.']
]);
taller('grado-lineal','Qué información conserva una aplicación',[
  ['T(x,y,z)=(x+z,y). ¿Cuáles son las entradas que producen salida cero?', 'Necesitas y=0 y z=−x. El núcleo son los múltiplos de (1,0,−1).'],
  ['Encuentra primero una entrada que produzca (4,1).','Sirve (4,1,0). Puedes comprobarla sin resolver un sistema nuevo.'],
  ['Describe todas las entradas compatibles con esa misma salida.', 'Suma al ejemplo cualquier vector del núcleo. Obtienes (4+t,1,−t). Restar dos entradas compatibles muestra que su diferencia siempre está en el núcleo.']
]);
taller('grado-ortonormal','Distinguir el ajuste de sus residuos',[
  ['Aproxima (1,2,6) por un vector constante (c,c,c). ¿Qué significa que el residuo sea perpendicular a la dirección constante?', 'El producto escalar de (1−c,2−c,6−c) con (1,1,1) debe valer cero.'],
  ['¿Qué c satisface esa condición?', 'La suma del residuo es 9−3c. Se anula para c=3. El residuo es (−2,−1,3).'],
  ['¿Por qué cualquier otro c empeora la suma de cuadrados?', 'Si c=3+d, al expandir la suma de cuadrados el término cruzado desaparece por suma de residuos cero. El coste aumenta en 3d².']
]);
taller('grado-analisis-real','Distinguir continuidad local y uniforme',[
  ['Para f(x)=x² en [0,2], descompón |f(x)−f(y)|.', 'Es |x−y|·|x+y|. En el intervalo elegido, |x+y|≤4.'],
  ['¿Qué distancia entre x e y garantiza error menor que ε en todo ese intervalo?', 'Si |x−y|<ε/4, la cota anterior da |f(x)−f(y)|<ε. La misma elección vale en todo el intervalo.'],
  ['¿Qué cambia en R al comparar x=n e y=n+1/n?', 'La distancia 1/n tiende a cero pero los cuadrados distan 2+1/n². Por tanto x² no es uniformemente continua en todo R.']
]);
taller('grado-series','Calcular una suma desde sus sumas parciales',[
  ['En 1/[n(n+1)], ¿qué diferencia de fracciones deja el mismo numerador?', '1/n−1/(n+1) tiene numerador n+1−n=1 y el denominador indicado.'],
  ['¿A qué se reduce la suma desde n=1 hasta N?', 'Los términos internos se cancelan. Sobreviven 1 al inicio y −1/(N+1) al final.'],
  ['¿Cuántos términos bastan para un error estrictamente menor que 0,02?', 'La suma infinita es 1 y el error exacto es 1/(N+1). Se exige N+1>50, por lo que bastan 50 términos y 49 no bastan.']
]);
taller('grado-multidimensional','Medir el error de una aproximación lineal',[
  ['Sea f(x,y)=x²+xy. ¿Qué valor y qué gradiente tiene en (1,2)?','El valor es 3. Las parciales son 2x+y y x, así que el gradiente vale (4,1).'],
  ['Al incrementar el punto en (h,k), ¿qué predice la aproximación lineal?', 'Predice 3+4h+k. Son el valor inicial y el producto escalar del gradiente con el incremento.'],
  ['¿Cómo verificas que el error es de orden menor que la longitud del incremento?', 'Al expandir el valor exacto sobran h²+hk. Si r=√(h²+k²), su módulo no supera 2r². Dividir por r da una cota que tiende a cero.']
]);
taller('grado-campos','Reconstruir un potencial dejando libre una función',[
  ['Quieres Φ con gradiente (2xy,x²+2y). ¿Qué deduces al integrar la primera componente en x?', 'Obtienes Φ=x²y+g(y). La función g depende de y porque desaparece al derivar respecto de x.'],
  ['¿Qué impone la segunda componente?', 'La derivada en y es x²+g′(y). Igualar a x²+2y da g=y²+C.'],
  ['¿Qué trabajo realiza el campo al ir por cualquier trayectoria suave de (0,0) a (2,1)?','Evalúa Φ al final y al inicio. Sale 4+1−0=5. La existencia de este potencial en todo el plano justifica la independencia del camino.']
]);
taller('grado-afin','Combinar puntos sin depender del origen',[
  ['Para los puntos A=(2,0) y B=(6,4), calcula (3/4)A+(1/4)B.','Se obtiene (3,1), a un cuarto del camino de A a B. Los pesos suman 1.'],
  ['Traslada ambos puntos por v=(5,2). ¿Cuánto cambia la combinación?', 'Los términos de v suman (3/4+1/4)v=v. El resultado pasa a (8,3), trasladado la misma distancia.'],
  ['¿Pasa lo mismo con A+B?', 'Al trasladar los dos puntos, la suma aumenta en 2v. Por eso esa suma de puntos depende de la elección de origen como operación afín.']
]);
taller('grado-topologia','Comparar la convergencia de una sucesión y la del espacio',[
  ['En X=(0,1) con la distancia habitual, ¿pertenecen xₙ=1/(n+1) a X para n≥1?', 'Sí. Cada término es estrictamente positivo y menor que uno.'],
  ['¿Cómo demuestras que sus términos tardíos quedan arbitrariamente cerca entre sí?', 'Para m,n≥N ambos están en (0,1/(N+1)]. Su distancia queda por debajo de 1/(N+1), que puede hacerse menor que cualquier ε positivo.'],
  ['¿Qué impide que esta sucesión de Cauchy converja en X?', 'En R su único límite es 0. La métrica es la misma y 0 queda fuera de X, así que X no es completo.']
]);
taller('grado-diferencial','La velocidad depende del parámetro y la longitud no',[
  ['Compara las curvas α(t)=(cos t,sen t), 0≤t≤π, y β(s)=(cos 2s,sen 2s), 0≤s≤π/2. ¿Qué arco recorren?', 'El ángulo en ambas va de 0 a π. Recorren la misma semicircunferencia unidad en el mismo sentido.'],
  ['¿Qué módulos tienen las velocidades?', 'α′ tiene módulo 1. β′ tiene módulo 2 por la regla de la cadena.'],
  ['Integra ambas velocidades. ¿Por qué coinciden las longitudes?', 'Para α se obtiene π. Para β se obtiene 2·π/2=π. Duplicar la velocidad se compensa con la mitad de intervalo de parámetro.']
]);
taller('grado-estructuras','Evaluar polinomios como homomorfismo',[
  ['En R[x], envía p al número p(2). ¿Qué sucede con las sumas y productos?', 'Evaluar una suma suma los valores y evaluar un producto los multiplica. Se preservan las operaciones de anillo.'],
  ['¿Qué polinomios se envían a cero?', 'Son exactamente los múltiplos de x−2 por el teorema del resto. Forman el núcleo.'],
  ['¿Qué anillo describe el cociente por ese núcleo?', 'Toda constante real es alcanzable. La evaluación induce un isomorfismo entre R[x]/(x−2) y R. Dos polinomios representan lo mismo si tienen el mismo valor en 2.']
]);
taller('grado-aritmetica','Qué falla cuando los módulos comparten un factor',[
  ['Un entero n vale 1 módulo 4 y 2 módulo 6. ¿Qué exige cada dato sobre su paridad?', 'El primero obliga a que sea impar y el segundo a que sea par. Son incompatibles.'],
  ['Si el segundo dato cambia a n≡3 módulo 6, encuentra una solución.', 'Prueba n=1+4k. Para k=2 obtienes n=9, que deja resto 3 módulo 6.'],
  ['¿Cómo justificas la lista completa de soluciones del caso compatible?', 'Dos soluciones difieren en un múltiplo común de 4 y 6. El mínimo común múltiplo es 12. Todos los n=9+12t cumplen ambos datos.']
]);
taller('grado-laurent','Cambiar de expansión al cambiar de región',[
  ['Quieres expandir 1/(2−z) alrededor de 0 para |z|<2. ¿Qué razón geométrica conviene?', 'Escribe (1/2)/(1−z/2). La razón z/2 tiene módulo menor que uno.'],
  ['¿Qué tres primeros términos obtienes?', 'Al multiplicar 1+z/2+z²/4 por 1/2 se obtiene 1/2+z/4+z²/8.'],
  ['¿Por qué esos términos no describen la expansión convergente para |z|>2 y cuál la reemplaza?', 'La razón z/2 ya no converge geométricamente. Escribe −(1/z)/(1−2/z). Ahora los primeros términos son −1/z−2/z²−4/z³.']
]);
taller('grado-fubini','Recorrer el mismo dominio en otro orden',[
  ['La región del plano cumple 0<x<1 y x²<y<x. ¿Qué altura tiene una sección vertical?', 'Va de x² a x, así que mide x−x². El área es la integral de esa longitud para 0<x<1.'],
  ['Fija 0<y<1. ¿Qué valores de x cumplen ahora esas mismas desigualdades?', 'De y<x obtienes x>y. De x²<y con x positivo resulta x<√y. La sección horizontal es (y,√y).'],
  ['Comprueba que ambos órdenes dan la misma área.', 'Verticalmente sale 1/2−1/3=1/6. Horizontalmente la integral de √y−y da 2/3−1/2=1/6. El integrando indicador es no negativo.']
]);
taller('grado-funcional','Cuándo una evaluación es una operación continua',[
  ['En C[0,1] con norma del supremo, ¿qué tamaño puede tener f(0) si ||f||≤1?', 'Su valor absoluto es ≤1 por definición del supremo. La constante 1 alcanza la cota.'],
  ['Ahora mide el tamaño mediante la integral del valor absoluto. Sea fₙ(x)=máx(1−nx,0). ¿Qué valen fₙ(0) y su norma integral?', 'En cero vale 1. El gráfico es un triángulo de base 1/n y altura 1, con área y norma 1/(2n).'],
  ['¿Existe un C fijo que satisfaga |f(0)|≤C||f|| integral para toda función continua?', 'Aplicado a los triángulos exigiría 1≤C/(2n) para todo n, imposible. Cambiar la norma cambia la continuidad del operador.']
]);
taller('grado-edo','Construir y comprobar una solución particular',[
  ['Para y′+y=2 con y(0)=5, busca primero una solución constante.', 'Si es constante, su derivada es cero y la ecuación exige y=2.'],
  ['Resta ese equilibrio escribiendo v=y−2. ¿Qué ecuación y dato quedan?', 'v′=y′ y queda v′+v=0. Al inicio v=3. La solución es v=3e^(−t).'],
  ['¿Qué devuelve la sustitución en la ecuación inicial?', 'y=2+3e^(−t) vale 5 al inicio. Su derivada es −3e^(−t), que al sumarle y da 2.']
]);
taller('grado-dinamica','Seguir el destino sin depender de un dibujo',[
  ['Para f(x)=x² en [0,1], ¿qué valores quedan fijos?', 'Resuelve x²=x y obtienes 0 y 1.'],
  ['Desde 0<x<1, ¿qué ocurre con el orden de las iteraciones?', 'Se cumple 0<x²<x. Las iteraciones decrecen y están acotadas por cero, por lo que tienen límite.'],
  ['¿Qué límite queda y qué ocurre si la entrada es exactamente 1?', 'La continuidad obliga a L²=L. Para una entrada menor que 1, todos los siguientes son aún menores y el único límite posible es 0. Si partes de 1 permaneces en 1.']
]);
taller('grado-edp-debiles','El término que aporta un borde con flujo',[
  ['En (0,1) se exige −u″=0, u(0)=0 y u′(1)=3. ¿Qué forma tiene la solución clásica?', 'Una segunda derivada nula produce una recta. Los datos fijan pendiente 3 y ordenada inicial cero, así que u=3x.'],
  ['Multiplica por v con v(0)=0 e integra por partes. ¿Qué borde sobrevive?', 'Se obtiene 0=∫u′v′−[u′v]. En el extremo 0 desaparece por v(0)=0 y en 1 queda 3v(1).'],
  ['Comprueba la identidad débil con la solución clásica.', 'Para u′=3, la integral ∫3v′ es 3(v(1)−v(0))=3v(1). El flujo prescrito aparece en el segundo miembro.']
]);
taller('grado-probabilidad','Comprobar una independencia aparente',[
  ['X toma −1,0,1 con la misma probabilidad e Y=X². ¿Cuánto valen E[X] y E[XY]?', 'Los valores de X suman cero. XY=X³ también suma cero por simetría. Ambas medias son cero.'],
  ['¿Qué covarianza resulta?', 'Cov(X,Y)=E[XY]−E[X]E[Y]=0. La asociación lineal medida por esa cantidad se anula.'],
  ['¿Son independientes los sucesos X=0 e Y=0?', 'Son el mismo suceso y su intersección tiene probabilidad 1/3. El producto de sus probabilidades es 1/9, por lo que las variables son dependientes.']
]);
taller('grado-estimacion','Qué información aporta el mayor dato observado',[
  ['Una muestra independiente procede de una distribución uniforme en [0,θ] con θ>0. Observas 1,4 y 2,8. ¿Qué valores de θ son compatibles?', 'El extremo superior debe ser al menos 2,8. Un valor menor dejaría fuera una observación.'],
  ['Para θ≥2,8, ¿cómo varía la verosimilitud?', 'Con la densidad usual que incluye el extremo es (1/θ)². Disminuye al aumentar θ.'],
  ['¿Qué estimación maximiza esa expresión y qué afirmación sería excesiva?', 'El máximo se alcanza en θ=2,8. Eso no demuestra que el extremo real sea exactamente 2,8: existen valores mayores compatibles con la muestra.']
]);
taller('grado-modelos-datos','Separar el peso de los grupos de su rendimiento',[
  ['En la mañana, 9 de 10 tareas se completan y por la tarde 1 de 2. ¿Cuál es la proporción conjunta?', 'Reúne numeradores y denominadores. Son 10 éxitos en 12 tareas, es decir 5/6.'],
  ['¿Qué cifra da contar por igual los dos turnos?', 'La media de las proporciones es (0,9+0,5)/2=0,7. Responde a una mezcla de turnos con igual peso.'],
  ['¿Qué promedio usarías para pronosticar un día con el 75 % de tareas en la mañana?', 'Bajo tasas estables pondera 0,75·0,9+0,25·0,5=0,8. Sin el reparto previsto de tareas el pronóstico global no queda determinado.']
]);
taller('grado-estocasticos','Averiguar cuándo una cola admite equilibrio',[
  ['En una cola M/M/1, λ es la tasa de llegada y μ la de servicio. ¿Qué relación deben cumplir las probabilidades de equilibrio entre n y n+1?', 'El flujo de probabilidad al subir es πₙλ y al bajar es πₙ₊₁μ. Al igualarlos se obtiene πₙ₊₁=(λ/μ)πₙ.'],
  ['Con λ=1 y μ=3, normaliza esa sucesión.', 'Se tiene πₙ=π₀(1/3)ⁿ. La serie geométrica suma 3π₀/2, por lo que π₀=2/3.'],
  ['Con λ=μ, ¿por qué ya no puedes elegir π₀ para obtener una distribución?', 'La recurrencia hace constantes todas las probabilidades. Si la constante es positiva suman infinito y si es cero suman cero.']
]);
taller('grado-aproximacion','Una malla que puede amplificar el error',[
  ['Aplica un paso de Euler explícito a y′=−4y con tamaño h. ¿Por qué factor se multiplica el valor?', 'El nuevo valor es y+h(−4y)=(1−4h)y. El factor controla también la propagación de diferencias entre dos entradas.'],
  ['¿Para qué h>0 disminuye el módulo de un error en cada paso?', 'Exige |1−4h|<1. Sale 0<h<1/2. En la frontera h=1/2 el signo cambia y el módulo no disminuye.'],
  ['Compara h=0,25 con h=0,6. ¿Qué separa estabilidad de exactitud?', 'Los factores son 0 y −1,4. El primero amortigua, aunque lleva el valor a cero antes que la solución exacta. El segundo amplifica el error alternando el signo.']
]);
taller('grado-optimizacion','Distinguir un candidato estacionario de un mínimo',[
  ['Para f(x)=x⁴−2x², ¿qué candidatos da la derivada?', 'f′=4x³−4x=4x(x−1)(x+1). Se anula en −1,0,1.'],
  ['Compara sus valores y comprueba la cota global completando un cuadrado.', 'f=(x²−1)²−1≥−1. En ±1 vale −1 y en 0 vale cero. Los dos puntos ±1 son mínimos globales.'],
  ['Si ahora impones x≥2, ¿qué cambia?', 'Los candidatos anteriores quedan fuera. Para x≥2 la derivada es positiva y el mínimo admisible está en el borde x=2, donde f=8.']
]);
taller('grado-algoritmos','Detectar cuándo una tabla cambia el coste',[
  ['Una recurrencia calcula aₙ=aₙ₋₁+aₙ₋₂ desde a₀=0,a₁=1. Al calcular a₅ por ramas, ¿qué término se vuelve a pedir enseguida?', 'a₅ pide a₄ y a₃. A su vez a₄ pide a₃ y a₂. El trabajo para a₃ se repite si no conservas su valor.'],
  ['Si guardas cada aₖ y lo calculas una sola vez, ¿cuántas sumas necesitas hasta aₙ para n≥2?', 'Una por cada índice de 2 a n. Son n−1 sumas.'],
  ['Para devolver solo aₙ, ¿necesitas conservar los n+1 valores? Distingue operaciones de coste en bits.', 'Basta conservar los dos valores anteriores y actualizarlos. Son dos enteros almacenados, pero su tamaño en bits crece con n; contar sumas no significa que cada suma de enteros arbitrarios cueste lo mismo.']
]);
taller('grado-defensa','Justificar una decisión cuando falta información',[
  ['En una encuesta de 100 personas han respondido 60. De ellas, 45 apoyan un cambio. ¿Qué proporción observas entre quienes respondieron?', '45/60=0,75. Esa fracción describe a los participantes que contestaron.'],
  ['Sin suponer nada sobre los ausentes, ¿qué apoyo mínimo y máximo puede haber en las 100 personas?', 'Ya hay 45 apoyos. Si ninguno de los 40 ausentes apoya son 45; si todos apoyan son 85. La proporción total compatible va del 45 % al 85 %.'],
  ['¿Permite defender que hay mayoría absoluta en el conjunto y qué seguimiento resolvería la duda?', 'El intervalo cruza el 50 %, de modo que no puedes asegurarlo. Obtener al menos seis apoyos adicionales confirmados elevaría el total a 51 sin hipótesis sobre los demás.']
]);
