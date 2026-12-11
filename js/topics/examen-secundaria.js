// Cada enunciado de examen incluye sus propios datos. La variante sirve al índice editorial.
function curso(titulo, pasos, casos) {
  return {
    lecciones: [{titulo, pasos: pasos.map(([pregunta,solucion]) => ({pregunta,solucion}))}],
    examen: casos.map(([variante,pregunta,solucion]) => ({variante,pregunta,solucion}))
  };
}

export const secundaria = {
  racionalizacion: curso('Conservar una expresión en todo su dominio', [
    ['Compara 1/(√x+1) y (√x−1)/(x−1) en x=1. ¿Qué observas?', 'La primera vale 1/2. En la segunda aparece 0/0. Aunque coincidan en otros puntos, sus dominios escritos difieren.'],
    ['¿De dónde aparece el valor perdido?', 'Multiplicar por (√x−1)/(√x−1) equivale a multiplicar por uno únicamente cuando x≠1. Al desarrollar el denominador queda x−1.'],
    ['¿Cómo expresarías la primera función sin raíz abajo?', 'Para x≥0 distinto de 1 escribe (√x−1)/(x−1). Añade aparte el valor 1/2 en x=1.']]
  ,[
    ['Radical simple','Escribe 5/√20 con denominador entero y el radical simplificado.','√20=2√5. Multiplica arriba y abajo por √5 y simplifica 5√5/10=√5/2.'],
    ['Dos términos','Una longitud mide 6/(√5+√2) metros. Exprésala sin radical en el denominador.','Multiplica por (√5−√2)/(√5−√2). El denominador vale 3 y la longitud es 2√5−2√2 metros.'],
    ['Índice tres','Dos cajas de volumen 2 y 4 tienen forma cúbica. ¿Cuánto vale exactamente el inverso de la arista de la caja de volumen 4, sin raíz abajo?','La arista mide ∛4. Como ∛4·∛2=2, el inverso vale ∛2/2.'],
    ['Dominio','Se sustituye 1/(√u+3) por (√u−3)/(u−9) para calcular una tabla con u≥0. ¿Qué fila habrá que tratar aparte y qué valor llevará?','En u=9 el nuevo cociente queda indefinido. La expresión original sí vale 1/(3+3)=1/6.']]),
  'ecuaciones-radicales': curso('Dos raíces y una condición de signo', [
    ['En √(x+5)−√(x−3)=2, ¿cuál es el primer valor que tendría sentido probar?', 'Se necesita x≥3 para que existan ambas raíces. En x=3 la diferencia es √8, mayor que 2.'],
    ['Si a−b=2 para estas dos raíces, ¿cuánto vale a+b?', 'Como a²−b²=(x+5)−(x−3)=8 y (a−b)(a+b)=8, la suma vale 4.'],
    ['¿Qué valor de x da esa suma y esa diferencia?', 'Suma las dos igualdades: 2a=6, de modo que a=3 y b=1. Así x−3=1 y x=4. Comprueba 3−1=2.']]
  ,[
    ['Candidato falso','Halla todos los x reales tales que √(x+2)=x.','Se requiere x≥0. Al cuadrar se obtiene (x−2)(x+1)=0. Solo 2 cumple la igualdad original.'],
    ['Dos soluciones','¿En qué puntos coinciden las curvas y=√(5x−4) e y=x?','Se requiere x≥4/5. La ecuación x²−5x+4=0 da 1 y 4. Ambas son positivas y válidas. Los puntos son (1,1) y (4,4).'],
    ['Dos radicales','Encuentra x si √(x+7)+√(x−2)=3.','En el dominio x≥2 la suma parte de 3 y aumenta estrictamente. Por tanto x=2 es la única solución.'],
    ['Parámetro','La ecuación √(x+1)=k tiene solución real. ¿Qué valores de k lo permiten y cuál es x?','La raíz principal siempre es no negativa. Para k≥0 basta x=k²−1, que pertenece al dominio. Para k<0 no existe solución.']]),
  'ecuaciones-bicuadradas': curso('Leer una familia de cuatro raíces', [
    ['¿Cómo contarías los ceros reales de (x²−4)(x²−a) sin desplegar el producto?', 'El primer factor se anula en −2 y 2. El segundo exige x²=a.'],
    ['¿Qué aporta el segundo factor cuando a es positivo, cero o negativo?', 'Para a>0 propone ±√a. Para a=0 propone solo x=0 y para a<0 no aporta ningún cero real.'],
    ['¿Cuándo se repiten ceros?', 'Con a=4 se repiten los ceros −2 y 2. Con a=0 el cero del factor x² es doble. Cuenta valores distintos y multiplicidades por separado.']]
  ,[
    ['Cuatro raíces','Halla todos los ceros reales de x⁴−10x²+9.','Se factoriza como (x²−1)(x²−9). Sus raíces son −3, −1, 1 y 3.'],
    ['Ninguna raíz','¿Puede x⁴+2x²+2 tomar el valor cero para algún x real?','Es (x²+1)²+1, que es positivo para cualquier x real.'],
    ['Raíz nula','¿Cuántas soluciones reales distintas tiene x⁴=9x²? Enuméralas.','Al llevar todo a un lado queda x²(x²−9)=0. Hay tres valores: −3, 0 y 3. Dividir por x² perdería el cero.'],
    ['Inverso','Un polinomio mónico de grado cuatro tiene exactamente las raíces −5, −2, 2 y 5. ¿Cuál es el coeficiente de x²?','Agrupa las raíces opuestas en (x²−25)(x²−4). El coeficiente pedido es −25−4=−29.']]),
  'fracciones-algebraicas': curso('Soluciones, identidades y valores excluidos', [
    ['¿Dónde tiene sentido (x²−4)/(x−2)=x+2?', 'La expresión inicial exige x≠2. Anota esa restricción antes de simplificar.'],
    ['¿Qué queda al factorizar?', 'x²−4=(x−2)(x+2). Para los x permitidos el primer miembro se reduce a x+2.'],
    ['¿Qué conjunto de soluciones escribirías?', 'Todos los reales salvo 2. La igualdad resultante es cierta en cada punto del dominio original.']]
  ,[
    ['Solución única','Resuelve 1/(x−1)+1/(x+1)=3/(x²−1).','Excluye ±1. Al multiplicar por x²−1 queda 2x=3. La solución 3/2 es válida.'],
    ['Candidato excluido','¿Para qué x se cumple x/(x−3)=3/(x−3)?','Es necesario x≠3. La igualdad de numeradores exige x=3, que no pertenece al dominio. No hay solución.'],
    ['Variable en divisor','Escribe ((x²−1)/x) ÷ ((x−1)/x) de forma sencilla y da su dominio.','Se excluye 0 por los denominadores y 1 porque el divisor entero sería cero. En los demás puntos queda x+1.'],
    ['Problema verbal','Dos grifos llenan un depósito juntos en 2 h. Uno solo tarda 3 h. ¿Cuánto tarda el otro solo, si ambos mantienen su caudal?','En depósitos por hora, la segunda tasa es 1/2−1/3=1/6. El otro grifo tarda 6 h.']]),
  'formas-de-la-recta': curso('Elegir coordenadas que también funcionen en vertical', [
    ['Una vía pasa por (−2,1) y (−2,6). ¿Qué cambia al avanzar?', 'La primera coordenada permanece en −2. La segunda aumenta cinco unidades entre los puntos.'],
    ['¿Cómo darías todos sus puntos con un parámetro?', 'La expresión (x,y)=(−2,1)+t(0,5), con t real, recorre toda la vía.'],
    ['¿Qué ecuaciones podrían representar la misma recta?', 'La general x+2=0 y la normal con vector (1,0) sirven. La explícita y=mx+b y la continua con división por ambas componentes no admiten esta dirección.']]
  ,[
    ['Vertical','Encuentra todas las rectas que pasan por (4,−2) y (4,8). Da una ecuación cartesiana y todos sus puntos.','Los puntos distintos determinan una única recta: x=4. Sus puntos son (4,t) para cualquier t real.'],
    ['Paso entre formas','Una cámara se mueve por (x,y)=(1,3)+t(2,−1). ¿Dónde cruza cada eje y qué condición lineal cumplen sus puntos?','De t=(x−1)/2 resulta x+2y=7. Corta los ejes en (7,0) y (0,7/2).'],
    ['Posición y ángulo','Dos calles tienen ecuaciones y=x y x=3. ¿Dónde se cruzan y cuál es el menor ángulo que forman?','El punto es (3,3). La primera recta forma 45° con la horizontal y la segunda 90°, por lo que su ángulo agudo es 45°.'],
    ['Información insuficiente','Una línea pasa por (2,1) y otra observación indica el mismo punto (2,1). ¿Queda fijada la línea?','No. Por ejemplo, x=2 e y=1 cumplen ambas observaciones y son distintas. Haría falta una dirección o un segundo punto distinto.']]),
  'distancia-paralelas': curso('Comparar ecuaciones con escalas distintas', [
    ['¿Son paralelas 3x+4y=10 y 6x+8y=30?', 'Los vectores normales son proporcionales. Divide la segunda por 2 para obtener 3x+4y=15.'],
    ['¿Qué longitud tiene la normal (3,4)?', 'Su longitud es √(9+16)=5. Avanzar una unidad en la dirección normal cambia 3x+4y en 5.'],
    ['¿Cuál es entonces la distancia?', 'La diferencia de constantes es 5. Dividirla por 5 da una unidad.']]
  ,[
    ['Paralelas oblicuas','Halla la anchura de la franja entre 5x+12y=9 y 10x+24y=70.','Divide la segunda ecuación por 2. La separación es |35−9|/13=2.'],
    ['Coincidentes','¿Qué separación hay entre 2x−y=3 y −4x+2y=−6?','Al dividir la segunda por −2 sale la primera ecuación. Son la misma recta y la distancia vale cero.'],
    ['Punto y recta','Un dron está en (5,4) y la carretera cumple 3x−4y=9. ¿Qué distancia mínima debe recorrer hasta ella?','Sustituye el punto y divide el valor absoluto del residuo por la longitud de la normal. Sale |15−16−9|/5=2.'],
    ['Reconstrucción','¿Qué rectas paralelas a x=−1 quedan a distancia 3 de ella?','Las verticales son x=c. Resolver |c+1|=3 da x=2 y x=−4.']]),
  'recta-circunferencia': curso('Cuando hay cero, uno o dos cruces', [
    ['Una circunferencia tiene centro (1,2) y radio 3. ¿Qué distancia hay del centro a y=k?', 'La distancia vertical es |k−2|.'],
    ['¿Cuándo se reduce la cuerda a un punto?', 'Cuando |k−2|=3. Las alturas son k=−1 y k=5.'],
    ['¿Cómo se ven las otras dos posibilidades?', 'Al sustituir y=k queda (x−1)²=9−(k−2)². Un miembro derecho positivo produce dos cortes y uno negativo ninguno.']]
  ,[
    ['Secante','Halla los cortes de x²+y²=25 con x=−3.','Resulta y²=25−9=16. Los puntos son (−3,4) y (−3,−4).'],
    ['Tangente','Una circunferencia cumple (x−2)²+(y+1)²=9. ¿Qué punto comparte con y=2?','La diferencia vertical es 3, el radio entero. Queda (x−2)²=0 y el único punto es (2,2).'],
    ['Recta exterior','¿Coinciden en algún punto la línea 3x+4y=22 y la circunferencia de radio 4 centrada en el origen?','La distancia al centro es 22/5=4,4, mayor que el radio. No hay corte.'],
    ['Cuerda inversa','Una cuerda horizontal de una circunferencia x²+y²=25 mide 6. ¿A qué alturas puede estar?','La semicuerda mide 3. El triángulo con hipotenusa 5 da distancia √(25−9)=4 al centro. Las alturas son 4 y −4.']]),
  'dos-circunferencias': curso('Separar tangencia interior y coincidencia', [
    ['Dos radios miden 5 y 2. ¿A qué distancias entre centros podría haber un único contacto?', 'En tangencia exterior los radios se suman y dan 7. En tangencia interior su diferencia es 3.'],
    ['Con centros (0,0) y (3,0), ¿hacia qué lado queda ese contacto?', 'Está en el eje de los centros. El punto (5,0) dista 5 del primero y 2 del segundo.'],
    ['Si los radios fueran iguales y los centros coincidieran, ¿habría solo un contacto?', 'No. Cada punto de una circunferencia pertenecería a la otra. Hay infinitos puntos comunes.']]
  ,[
    ['Dos intersecciones','¿Qué puntos cumplen x²+y²=25 y (x−8)²+y²=25?', 'Restar las dos ecuaciones da x=4. Sustituye y obtén y=±3.'],
    ['Inclusión estricta','Una circunferencia de radio 7 rodea otra de radio 2 y sus centros distan 3. ¿Cuántos puntos comparten?', 'Hasta el punto más lejano de la pequeña hay 3+2=5 desde el centro mayor. Como 5<7, ningún punto de sus bordes coincide.'],
    ['Coincidencia','Compara x²+y²−4x+4=9 y (x−2)²+y²=9. ¿Cuántos puntos comparten?', 'Desarrollar el cuadrado de la segunda da exactamente la primera. Coinciden en todos sus puntos.'],
    ['Radio desconocido','Dos circunferencias con centros a distancia 6 se tocan en un punto. Una tiene radio 2. ¿Qué radios positivos admite la otra?', 'Para tangencia exterior, 6=2+r da r=4. Para interior, 6=|r−2| da el otro radio positivo 8.']]),
  'tangentes-circunferencia': curso('Usar el radio para encontrar rectas de contacto', [
    ['Un punto de contacto (u,v) pertenece a x²+y²=25. ¿Qué ecuación cumple?', 'Cumple u²+v²=25. La dirección del radio es (u,v).'],
    ['¿Qué línea pasa por (u,v) y es perpendicular a ese radio?', 'Los puntos (x,y) de esa recta verifican u(x−u)+v(y−v)=0. Usando la circunferencia queda ux+vy=25.'],
    ['Si la recta pasa por (5,10), ¿hallarías también la tangente vertical?', 'Sí. La condición 5u+10v=25 permite (u,v)=(5,0). La otra solución es (−3,4). Las rectas son x=5 y −3x+4y=25.']]
  ,[
    ['Contacto dado','Da la recta que toca (x−1)²+(y−2)²=25 en (4,6).','El radio hacia el punto tiene dirección (3,4). La recta es 3(x−4)+4(y−6)=0, es decir, 3x+4y=36.'],
    ['Exterior','Halla todas las tangentes a x²+y²=9 que pasan por (5,0).','Si (u,v) es el contacto, 5u=9 y v=±12/5. Las ecuaciones son 3x+4y=15 y 3x−4y=15.'],
    ['Interior','¿Cuántas tangentes a (x−3)²+y²=16 pasan por (4,1)?','El punto está a √2 del centro, menos que 4. Toda recta por un punto interior corta la circunferencia en dos puntos. Ninguna es tangente.'],
    ['Condición inversa','La recta y=2 toca una circunferencia centrada en (−1,5). ¿Cuál es su ecuación?', 'La distancia del centro a la recta es 3 y el contacto es (−1,2). La ecuación es (x+1)²+(y−5)²=9.']]),
  'circunferencia-tres-puntos': curso('Construir el centro mediante dos igualdades', [
    ['Un aro pasa por (0,1), (2,1) y (2,5). ¿Dónde están los puntos equidistantes de los dos primeros?', 'El segmento es horizontal. Su mediatriz es la vertical x=1 que pasa por su punto medio.'],
    ['¿Qué añade el tercer punto?', 'Los dos últimos puntos forman un segmento vertical. Su mediatriz es y=3. Se cruzan en el centro (1,3).'],
    ['Comprueba los datos sin confiar en el dibujo.', 'Los tres puntos dan distancia al cuadrado 1+4=5. Por tanto (x−1)²+(y−3)²=5.']]
  ,[
    ['Tres vértices','Halla la ecuación de la circunferencia por (−2,0), (2,0) y (0,2).','La primera mediatriz es x=0. Si el centro es (0,k), iguala 4+k²=(2−k)² y sale k=0. La ecuación es x²+y²=4.'],
    ['Alineación','Una pieza debe tener borde circular que pase por (1,1), (2,3) y (4,7). ¿Es posible?', 'Los tres pertenecen a la recta y=2x−1. Tres puntos distintos alineados no pueden pertenecer a una circunferencia.'],
    ['Punto repetido','Se miden tres marcas en (0,0), (4,0) y (0,0). ¿Queda fijado el radio?', 'Solo hay dos puntos distintos. Los centros (2,k) son todos posibles y dan radios √(4+k²). No hay radio único.'],
    ['Verificación','Un técnico propone (x−1)²+(y+1)²=10 para las marcas (4,0), (0,2), (2,−4). ¿Pasan las tres la comprobación?', 'Los cuadrados de las distancias al centro son 9+1, 1+9 y 1+9. Todos valen 10. Las tres marcas cumplen la propuesta.']]),
  'polinomios-ruffini': curso('Averiguar qué información da un resto', [
    ['Al dividir P(x) por x−3, ¿por qué el resto es constante?', 'El resto tiene grado menor que el divisor, de grado uno. Se cumple P(x)=(x−3)Q(x)+r.'],
    ['¿Qué ocurre al sustituir 3?', 'El término que contiene Q desaparece. Por eso P(3)=r.'],
    ['Para P(x)=x³+ax−6 y resto 0 en esa división, ¿cuánto vale a?', '27+3a−6=0 da a=−7. Sustituye y verifica P(3)=0.']]
  ,[
    ['Término ausente','Divide x³−8 entre x−2 y da cociente y resto.','Incluye los coeficientes nulos: 1,0,0,−8. La división da x²+2x+4 y resto 0.'],
    ['Divisor cuadrático','Una división cumple x³+3x+2=(x²+1)Q(x)+R(x), con grado del resto menor que 2. Halla Q y R.','El primer término del cociente es x. Resta x³+x para obtener R=2x+2. Así Q=x.'],
    ['Coeficiente desconocido','Al dividir x²+bx+4 entre x+1 queda resto 8. ¿Qué valor tiene b?', 'En x=−1 se obtiene 1−b+4=8. Luego b=−3.'],
    ['Inverso','Se ha perdido el dividendo de una división polinómica. El divisor es x−2, el cociente x+3 y el resto 4. Recupéralo.', 'Multiplica divisor por cociente y suma el resto: (x−2)(x+3)+4=x²+x−2.']]),
  'cuadraticas-inversas': curso('Recuperar una parábola de sus datos', [
    ['Los ceros de una parábola son 1 y 5. ¿Determinan su altura?', 'Determinan los factores, pero queda libre la escala a en y=a(x−1)(x−5), con a≠0.'],
    ['Si pasa por (3,8), ¿qué escala tiene?', 'En x=3 el producto vale 2·(−2)=−4. Por tanto a=−2.'],
    ['¿Qué informa ese signo sobre el extremo?', 'Abre hacia abajo. El eje está a mitad de camino entre los ceros, en x=3. El máximo vale 8.']]
  ,[
    ['Vértice','Un arco cumple h(x)=−x²+6x−5. ¿Cuál es su altura máxima y dónde se alcanza?', 'Es h=4−(x−3)². El máximo es 4 en x=3.'],
    ['Familia','¿Para qué k toca y=x²−4x+k el eje horizontal en exactamente un punto?', 'Al escribir y=(x−2)²+k−4, el mínimo vale k−4. Debe ser cero, de modo que k=4.'],
    ['Inversa por ramas','Para h=(t−2)², ¿qué t dan h=9? ¿Qué cambia si solo se admiten tiempos t≥2?', 'La distancia de t a 2 debe ser 3. Salen −1 y 5. Con t≥2 solo queda 5.'],
    ['Datos insuficientes','Una parábola tiene vértice (1,−2). ¿Puedes calcular su valor en 3?', 'Puede escribirse a(x−1)²−2. En 3 vale 4a−2, que cambia con la abertura. Por ejemplo a=1 y a=2 dan 2 y 6.']]),
  'matrices-parametros': curso('Separar dos parámetros en un sistema', [
    ['En x+y=2, x+ay=b, ¿qué queda al restar las dos filas?', 'Queda (a−1)y=b−2. El coeficiente de y puede anularse.'],
    ['Si a≠1, ¿qué determina la segunda fila?', 'Ahora sí se puede dividir. Sale y=(b−2)/(a−1) y x=2−y.'],
    ['Con a=1, ¿basta saber que el determinante es cero?', 'Hay que leer el otro miembro. Si b=2 se repite la primera recta y hay infinitas soluciones. Si b≠2 aparece una contradicción.']]
  ,[
    ['Singular compatible','Resuelve x+2y=3, 3x+6y=9.','La segunda fila es triple de la primera. Para y=t sale x=3−2t, con t real.'],
    ['Incompatible','¿Qué b hacen imposible x−y=4, 2x−2y=b?', 'La izquierda de la segunda es el doble de la primera. Para b distinto de 8 se contradicen.'],
    ['Dos parámetros','Clasifica las soluciones de 2x+y=3, 4x+ay=b según a y b.','Restar el doble de la primera da (a−2)y=b−6. Si a≠2 hay una solución. Si a=2 y b=6 hay infinitas; con a=2 y b≠6 ninguna.'],
    ['Solución concreta','Una caja de tipo A y dos de B pesan 10 kg. Dos de A y una de B pesan 11 kg. ¿Cuánto pesa cada tipo?', 'Resta la primera igualdad del doble de la segunda. Queda 3A=12. A pesa 4 kg y B pesa 3 kg.']]),
  'finanzas-cuotas': curso('Seguir el saldo de un préstamo periodo a periodo', [
    ['Se deben 200 € al 10 % por periodo y se pagan 100 € al final del primero. ¿Cuál es el saldo?', 'Primero se añaden 20 € de intereses. Después del pago quedan 120 €.'],
    ['¿Qué pago final cierra la deuda al terminar el segundo periodo?', 'Los 120 € generan 12 €. El pago final es 132 €.'],
    ['¿Por qué no se aplica siempre el porcentaje al préstamo inicial?', 'El interés de cada periodo se calcula sobre el saldo pendiente en ese periodo. Tras amortizar parte, cambia la base.']]
  ,[
    ['Saldo','Un préstamo de 1.000 € cobra 2 % por periodo. Se pagan 300 € al final del primer periodo. ¿Qué saldo queda?', 'Los intereses son 20 €. Tras el pago quedan 1.020−300=720 €.'],
    ['Cuota constante','Una deuda de 210 € se paga con dos cuotas iguales al final de dos periodos. Cada periodo genera 10 % de interés. ¿De cuánto es cada cuota?', 'El saldo final es (210·1,1−C)·1,1−C=0. Por tanto 2,1C=254,1 y C=121 €.'],
    ['Tipo cero','Se financian 720 € en doce cuotas mensuales iguales sin intereses ni comisiones. ¿Cuál es cada cuota?', 'El saldo baja la misma cantidad cada mes. Dividir 720 entre 12 da 60 €.'],
    ['Decisión con descuento','Puedes pagar 100 € hoy o 110 € dentro de un año. Con tipo efectivo anual de valoración del 5 %, ¿qué alternativa tiene menor coste actual?', 'El pago diferido vale hoy 110/1,05≈104,76 €. Con este criterio cuesta menos pagar 100 € hoy.']]),
  'decisiones-modelos': curso('Distinguir la decisión de su criterio', [
    ['Una ruta cuesta 8 € y dura 50 min. Otra cuesta 12 € y dura 30 min. ¿Qué gana la segunda?', 'Ahorra 20 minutos a cambio de 4 € más. Ninguna mejora las dos medidas a la vez.'],
    ['Si el tiempo se valora a 15 €/h, ¿cuánto vale ese ahorro?', 'Veinte minutos son un tercio de hora. El ahorro se valora en 5 €, más que el sobrecoste de 4 €.'],
    ['¿Dónde cambia la decisión?', 'Con un valor v por hora, el ahorro vale v/3. Igualar v/3 a 4 da 12 €/h.']]
  ,[
    ['Coste incremental','Fabricar q lotes cuesta 18+q² euros. ¿Cuánto aumenta el coste al pasar de 4 a 5 lotes?', 'Los costes son 34 y 43 €. La diferencia es 9 €.'],
    ['Umbral','Una tarifa cuesta 20+2n euros y otra 8+5n para n usos. ¿Desde cuántos usos enteros sale estrictamente más barata la primera?', '20+2n<8+5n equivale a n>4. El primer entero es 5.'],
    ['Criterio insuficiente','Un proveedor tarda 3 días y cobra 70 €. Otro tarda 1 día y cobra 90 €. ¿Se puede afirmar cuál conviene sin más datos?', 'Cada uno gana en una dimensión. Hace falta valorar el plazo o conocer un presupuesto o fecha límite.'],
    ['Sensibilidad','Una opción ahorra 45 minutos por 6 € más. Si el tiempo vale 10 €/h, ¿conviene pagar el extra? ¿Y a 6 €/h?', 'El ahorro vale 0,75·10=7,50 € en el primer caso y 4,50 € en el segundo. Solo compensa en el primero.']]),
  'enteros-intervalos': curso('Traducir restricciones y localizar extremos', [
    ['¿Qué enteros satisfacen −2<x≤2?', 'El extremo −2 queda fuera y el 2 entra. Los enteros son −1, 0, 1 y 2.'],
    ['Si además |x|≥1, ¿qué se elimina?', 'Solo el cero. El valor absoluto mide distancia al origen.'],
    ['¿Y si se permitiesen números reales?', 'La intersección sería (−2,−1] unida a [1,2]. Entre enteros consecutivos hay ahora más valores.']]
  ,[
    ['Intersección','Un sensor acepta temperaturas entre −3 inclusive y 5 exclusive. Una prueba exige al menos 2. Escribe el intervalo válido.', 'La intersección es [2,5). Se admite 2 y se excluye 5.'],
    ['Valor absoluto','¿Qué números reales están a una distancia estrictamente mayor que 4 de 1?', 'Se exige |x−1|>4. Los dos tramos son x<−3 o x>5.'],
    ['Exactitud','Un informe sustituye √2 por 1,41 para comparar con 1,412. ¿Se conserva el orden?', '1,41 es menor que 1,412, pero 1,412²=1,993744<2, así que √2 es mayor que 1,412. Se invierte el orden.'],
    ['Negación','Un local permite entrar a edades reales x tales que 12≤x<18. ¿Qué edades no cumplen la regla?', 'Dentro de las edades no negativas, quedan [0,12) y [18,∞). El 12 sí entra y el 18 queda fuera de la admisión.']]),
  'errores-medicion': curso('Propagar una incertidumbre antes de decidir', [
    ['Se lee 5,0 cm redondeando a la décima, con las mitades hacia arriba. ¿Qué longitudes producen esa lectura?', 'Todo valor desde 4,95 inclusive hasta 5,05 exclusive.'],
    ['Para un cuadrado de ese lado, ¿cómo acotar el área?', 'El lado es positivo y elevar al cuadrado conserva el orden. Así 4,95²≤A<5,05².'],
    ['¿Se puede asegurar que el área supera 25 cm²?', 'No. Un lado de 4,99 cm da la misma lectura y su cuadrado es menor que 25.']]
  ,[
    ['Error relativo','Un patrón mide 80 g. Una balanza registra 78 g. ¿Qué porcentaje de error absoluto relativo hay?', 'La diferencia es 2 g. Se divide por el valor de referencia 80 g: el resultado es 2,5 %.'],
    ['Precisión frente a sesgo','Un patrón de 10,0 g arroja 10,8, 10,8 y 10,8 g. ¿Qué puedes concluir de su repetibilidad y de su acuerdo con el patrón?', 'Las lecturas se repiten con poca dispersión observada, pero quedan 0,8 g por encima del patrón. Son repetibles y presentan desviación respecto a la referencia.'],
    ['Cota acumulada','Dos listones miden 2,0±0,1 m y 3,0±0,2 m. Si las cotas son máximas, ¿qué longitudes totales son compatibles?', 'Los mínimos suman 1,9+2,8=4,7 m. Los máximos suman 2,1+3,2=5,3 m.'],
    ['Comparación','A mide 20,0±0,4 cm y B mide 20,5±0,3 cm. ¿Garantizan esas cotas que B sea mayor?', 'Los intervalos [19,6,20,4] y [20,2,20,8] se solapan. A podría valer 20,4 y B 20,2, así que no está garantizado.']]),
  'porcentajes-modelos': curso('Detectar qué cantidad representa el cien por cien', [
    ['Tras subir un 25 %, un precio queda en 150 €. ¿Qué porcentaje del inicial representa el final?', 'El precio final representa el 125 % del inicial.'],
    ['¿Cómo recuperas el precio anterior?', 'Divide 150 por 1,25. El inicial era 120 €.'],
    ['¿Qué descuento devuelve el precio a 120 €?', 'Hay que quitar 30 € de una base de 150 €. Eso es 20 %, porque ha cambiado la referencia.']]
  ,[
    ['Cambios sucesivos','Un precio sube 10 % y luego baja 10 %. Si empezó en 300 €, ¿cómo termina?', '300·1,10·0,90=297 €. El segundo porcentaje actúa sobre 330 €.'],
    ['Porcentaje inverso','Una factura incluye un impuesto del 8 % y suma 216 €. ¿Cuál era el importe sin impuesto?', 'Divide el total entre 1,08. La base era 200 €.'],
    ['Reparto','Reparte 210 € en proporción a 2, 3 y 5 turnos trabajados.', 'Hay 10 turnos en total y corresponden 21 € por turno. Los pagos son 42, 63 y 105 €.'],
    ['Base desconocida','Dos asociaciones crecieron un 20 % durante un año. ¿Se deduce que ganaron la misma cantidad de socios?', 'Solo si partían de la misma cantidad. Con 50 y 100 socios iniciales se ganarían 10 y 20.']]),
  'sistemas-metodos': curso('Elegir ecuaciones independientes en un enunciado', [
    ['Se venden 12 entradas de 3 € o 5 € y se recaudan 48 €. Si x cuenta las de 3 €, ¿qué cuenta 12−x?', 'Las entradas de 5 €. Ya se ha usado la condición sobre el total de entradas.'],
    ['¿Qué ecuación queda para la recaudación?', '3x+5(12−x)=48. Desarrollar da −2x=−12 y x=6.'],
    ['¿Cómo validar que la solución cabe en la historia?', 'Hay seis entradas de cada tipo. Son cantidades enteras no negativas y generan 18+30=48 €.']]
  ,[
    ['Única','Dos lápices y un cuaderno cuestan 7 €. Un lápiz y dos cuadernos cuestan 8 €. ¿Cuánto cuesta cada cosa?', 'Multiplica la segunda ecuación por dos y resta la primera. Tres cuadernos cuestan 9 €, luego cada cuaderno vale 3 € y cada lápiz 2 €.'],
    ['Dependientes','Dos paquetes A y uno B pesan 9 kg. Cuatro A y dos B pesan 18 kg. ¿Se conocen los pesos individuales?', 'La segunda medida duplica la primera. A=2, B=5 y A=3, B=3 son dos posibilidades.'],
    ['Incompatible','Las parejas (x,y) deben cumplir x+y=7 y 2x+2y=15. ¿Cuáles sirven?', 'Duplicar la primera obliga a 2x+2y=14, que contradice 15. No sirve ninguna pareja.'],
    ['Restricción contextual','Una taquilla vende 10 entradas, unas de 4 € y otras de 6 €. ¿Puede haber recaudado 51 €?', 'El total es 40+2n, con n entero entre 0 y 10. Siempre es par, de modo que 51 € es imposible.']]),
  'sistemas-inecuaciones': curso('Construir una región con fronteras distintas', [
    ['En x≥0, y≥0, x+y≤5 y y>x, ¿pertenece el origen?', 'Cumple las tres primeras condiciones, pero no y>x. Una sola condición incumplida basta para excluirlo.'],
    ['¿Qué bordes se dibujan abiertos?', 'La recta y=x es discontinua porque exige desigualdad estricta. La frontera x+y=5 sí admite igualdad cuando se cumplen las demás condiciones.'],
    ['¿Qué puntos del borde x+y=5 tienen coordenadas enteras válidas?', 'Sustituye y=5−x y exige 5−x>x. Los valores enteros de x son 0, 1 y 2.']]
  ,[
    ['Intersección','¿Pertenece (2,3) al conjunto x≥1, y<3, x+y≤5?', 'No. Aunque cumple la primera y la última, y=3 está excluido por la desigualdad estricta.'],
    ['Variable entera','Se envían x cajas grandes de 4 kg e y pequeñas de 1 kg, hasta 13 kg. Si se mandan 2 grandes, ¿cuántas pequeñas caben como máximo?', 'Quedan 13−8=5 kg. Caben como máximo 5 cajas pequeñas.'],
    ['Inviable','¿Puede una producción cumplir x+y≥10 y 2x+2y≤18 a la vez?', 'La segunda condición exige x+y≤9. Es incompatible con la primera.'],
    ['Frontera estricta','En x≥0, y≥0, x+y<4 con valores reales, ¿hay un punto donde x+y alcance su mayor valor?', 'La suma puede acercarse tanto como se quiera a 4, pero 4 está excluido. Para cada valor permitido hay otro mayor todavía inferior a 4.']]),
  'geometria-razonamiento': curso('Justificar una construcción con regla y compás', [
    ['¿Cómo localizarías puntos equidistantes de A y B sin medir con una regla graduada?', 'Abre el compás a un radio mayor que la mitad de AB. Con esa misma apertura dibuja un arco desde A y otro desde B a cada lado del segmento.'],
    ['¿Qué propiedad tienen los dos cruces?', 'Cada cruce está a la misma distancia de A que de B porque los arcos tienen el mismo radio.'],
    ['¿Por qué al unir los cruces obtienes toda la mediatriz?', 'Si M es el punto medio de AB, los triángulos formados por cada cruce, M y un extremo son congruentes por sus tres lados. Así la línea de los cruces pasa por M y es perpendicular a AB.']]
  ,[
    ['Centro','Tres caminos rectos forman un triángulo. ¿Dónde podría construirse una torre interior a igual distancia de los tres caminos?', 'En la intersección de las bisectrices interiores. Cada bisectriz reúne puntos equidistantes de los dos lados de su ángulo.'],
    ['Semejanza','Un mástil de 2 m proyecta una sombra de 1,5 m. A la vez otro proyecta 6 m sobre el mismo suelo horizontal. ¿Cuánto mide si ambos son verticales?', 'Los rayos solares paralelos forman triángulos semejantes. La segunda sombra cuadruplica la primera, por lo que la altura es 8 m.'],
    ['Contraejemplo','Una compañera afirma que dos triángulos con dos lados iguales entre sí siempre son congruentes. ¿Es suficiente?', 'No. Dos triángulos pueden tener lados de 3 y 4 y ángulos comprendidos de 60° y 90°. Sus terceros lados difieren.'],
    ['Escala inversa','Dos figuras semejantes tienen áreas 18 y 50 cm². Un lado de la menor mide 6 cm. ¿Cuánto mide su correspondiente?', 'La razón de áreas es 50/18=25/9. La razón de longitudes es 5/3 y el lado mide 10 cm.']]),
  'estadistica-agrupada': curso('Pasar de una tabla por intervalos a un cuartil estimado', [
    ['Hay 4 casos en [0,10), 8 en [10,20) y 8 en [20,30). ¿En qué clase cae el primer cuartil?', 'Hay 20 casos y la posición acumulada objetivo es 20/4=5. La primera clase llega a 4 y la siguiente a 12, por lo que cae en la segunda.'],
    ['Si supones distribución uniforme dentro de la clase, ¿cómo estimas el valor?', 'Para pasar de 4 a 5 necesitas una octava parte de las 8 observaciones de la clase. Avanza un octavo de sus 10 unidades desde 10: Q₁≈11,25.'],
    ['¿Podrías conocer ese valor exactamente usando solo la tabla?', 'No. La tabla permite mover los datos dentro de cada intervalo sin cambiar las frecuencias. El resultado depende de la hipótesis de reparto uniforme.']]
  ,[
    ['Frecuencia acumulada','Hay 5 personas en [0,4), 9 en [4,8) y 6 en [8,12). ¿Qué parte del total mide menos de 8?', 'Las dos primeras clases suman 14 personas de 20. La proporción es 0,7.'],
    ['Mediana estimada','Hay 6 observaciones en [0,10), 8 en [10,20) y 6 en [20,30). Estima el punto que acumula el 50 % si el reparto en cada clase es uniforme.', 'La posición acumulada 10 queda cuatro casos después de los seis primeros. Dentro de la segunda clase avanza 4/8 de 10. Sale 15.'],
    ['Anchuras distintas','Un histograma tiene 8 observaciones en [0,2) y 12 en [2,6). Si el área de cada barra representa la frecuencia, ¿cuál es más alta?', 'Las alturas son 8/2=4 y 12/4=3 observaciones por unidad. La primera es más alta aunque contiene menos casos.'],
    ['Cuartiles y atípicos','Q₁=12 y Q₃=20. Según la regla de 1,5 recorridos intercuartílicos, ¿cuáles de −1, 0, 32 y 33 son atípicos?', 'El recorrido vale 8 y los límites son 0 y 32. Solo −1 y 33 están estrictamente fuera.']]),
  'eleccion-modelos': curso('Ajustar tres datos y poner a prueba la predicción', [
    ['Una tabla da y=1,4,9 para x=0,1,2. ¿Puede ser una recta?', 'Con incrementos iguales de x, las diferencias de y son 3 y 5. Una recta tendría una diferencia constante.'],
    ['Si supones y=ax²+bx+c, ¿qué coeficientes encajan?', 'En x=0 sale c=1. Las otras ecuaciones son a+b=3 y 4a+2b=8. Restar da a=1 y luego b=2.'],
    ['¿Qué verificarías antes de extenderla a x=10?', 'Obtén una observación reservada. En x=3 el modelo predice 16. Una coincidencia aporta evidencia local, pero no prueba que la ley se mantenga hasta 10.']]
  ,[
    ['Incremento constante','A las horas 0, 1 y 2 se miden 3, 7 y 11 litros. Si la entrada por hora se mantiene constante, ¿cuánto habrá a las 5 h?', 'El incremento es 4 litros por hora. La expresión 3+4t da 23 litros.'],
    ['Factor constante','Una sucesión toma 3, 6 y 12 en tiempos consecutivos. Si conserva el mismo factor, ¿qué valor tendrá dos tiempos después de 12?', 'El factor es 2. Dos periodos después se obtiene 12·2²=48.'],
    ['Predicciones incompatibles','Solo se conocen las lecturas (0,1) y (1,2). Una recta y una exponencial de base 2 pasan por ambas. ¿Qué predeciría cada una en x=2?', 'La recta y=1+x predice 3. La exponencial y=2ˣ predice 4. Una lectura en 2 distinguiría estas dos propuestas.'],
    ['Interpolación','Un modelo cuadrático da 0, 1 y 4 para x=0,1,2. ¿Qué predice en x=1,5?', 'Los tres puntos distintos determinan la cuadrática y=x². Su valor en 1,5 es 2,25. Se interpola dentro del tramo observado.']]),
  'sistemas-no-lineales': curso('Entender cuántos puntos comparten dos curvas', [
    ['Para y=x² e y=2x+k, ¿qué ecuación expresa un punto común?', 'Ambas expresiones dan la misma altura. Así x²−2x=k.'],
    ['¿Qué muestra escribir (x−1)²=k+1?', 'Un cuadrado real es no negativo. El signo de k+1 decide cuántos valores posibles de x hay.'],
    ['¿Cuándo hay un único punto y dónde está?', 'Si k=−1 el cuadrado vale cero. Sale x=1 y y=1.']]
  ,[
    ['Dos soluciones','¿Qué pares reales cumplen x+y=7 y xy=12?', 'x e y son las dos raíces de t²−7t+12=0, que son 3 y 4. Los pares ordenados son (3,4) y (4,3).'],
    ['Imposibilidad','Un rectángulo tiene perímetro 12 m. ¿Puede tener área 10 m²?', 'Los lados suman 6. El área es a(6−a)=9−(a−3)²≤9. Es imposible.'],
    ['Recta y parábola','Halla todos los puntos donde y=x²−1 e y=x+1 toman la misma altura.', 'Iguala las expresiones: x²−x−2=0, con x=−1 o 2. Los puntos son (−1,0) y (2,3).'],
    ['Dominio físico','Dos cantidades positivas tienen diferencia 3 y producto 10. ¿Cuáles son?', 'Si la pequeña es u, u(u+3)=10. Las raíces son 2 y −5. Por positividad queda 2 y la mayor es 5.']]),
  'complejos-polares': curso('Dar todos los argumentos de una raíz', [
    ['En z³=−8, ¿cuánto debe medir |z|?', 'Los módulos se multiplican. Debe cumplirse |z|³=8 y el módulo es 2.'],
    ['¿Qué condición cumplen los argumentos?', 'La dirección de −8 es π módulo 2π. Si θ es el argumento de z, cumple 3θ=π+2kπ.'],
    ['¿Cuántas direcciones distintas obtienes?', 'Para k=0,1,2 salen π/3, π y 5π/3. Para k=3 vuelves a la dirección inicial.']]
  ,[
    ['Cuadrante','Expresa −1+i con módulo y un argumento entre 0 y 2π.', 'El módulo es √2. En el segundo cuadrante, las componentes tienen igual valor absoluto y el argumento es 3π/4.'],
    ['Multiplicación','Un vector del plano complejo vale 2−i. ¿Qué coordenadas tiene después de multiplicarlo por i?', 'i(2−i)=1+2i. Las coordenadas pasan a (1,2), un giro antihorario de 90°.'],
    ['Raíces múltiples','Da todas las soluciones complejas de z⁴=16.', 'Todas tienen módulo 2 y argumentos 0, π/2, π y 3π/2. Son 2, 2i, −2 y −2i.'],
    ['Argumento indefinido','Un programa asigna argumento único a todos los complejos, incluido cero. ¿Qué sucede precisamente en cero?', 'Su módulo es cero y no determina ninguna dirección. Cualquier ángulo produce el mismo cero en la expresión polar.']]),
  'trigonometria-ambigua': curso('Interpretar las dos ramas de un ángulo', [
    ['Si sen B=1/2 y 0°<B<180°, ¿qué ángulos sirven?', 'Tanto 30° como 150° tienen seno 1/2. La tecla arcsen devuelve el valor principal 30°.'],
    ['Si además A=40° en un triángulo, ¿sirven las dos posibilidades?', 'No. 40°+150° supera 180°. Solo B=30° deja un tercer ángulo positivo.'],
    ['¿Cambiaría si A=20°?', 'Sí. Con B=30° queda C=130° y con B=150° queda C=10°. Los dos son posibles cuando los datos de lados producen ese seno.']]
  ,[
    ['Dos triángulos','En un triángulo A=30°, el lado opuesto a A mide 5 y el opuesto a B mide 8. ¿Cuántas medidas puede tener B?', 'La ley de senos da sen B=8·0,5/5=0,8. B≈53,13° o 126,87°. Ambas opciones dejan un tercer ángulo positivo.'],
    ['Ningún triángulo','A=30°, su lado opuesto mide 3 y el opuesto a B mide 8. ¿Es posible construirlo?', 'La ley de senos exigiría sen B=8·0,5/3=4/3, fuera del rango real.'],
    ['Solución única','A=30°, su lado opuesto mide 4 y el opuesto a B mide 8. Halla B y C.', 'Resulta sen B=1 y B=90°. El ángulo restante C es 60°.'],
    ['Tres lados','En un triángulo los lados miden 3, 4 y 6. ¿El ángulo mayor es agudo, recto u obtuso?', 'El mayor ángulo queda frente a 6. Como 6²>3²+4², su coseno es negativo y el ángulo es obtuso.']]),
  'asintotas-continuidad': curso('Separar comportamiento local y lejano', [
    ['En f(x)=(x²−1)/(x−1), ¿dónde falla la fórmula original?', 'En x=1 el denominador se anula. Para los demás x se simplifica a x+1.'],
    ['¿Se puede completar el punto que falta?', 'El límite es 2. Definir f(1)=2 hace que la función sea continua en ese punto.'],
    ['¿Qué diferencia hay con g(x)=1/(x−1)?', 'En g, al aproximarse a 1 las magnitudes crecen sin límite. El lado izquierdo tiende a −∞ y el derecho a +∞. Ningún valor aislado arregla esa discontinuidad.']]
  ,[
    ['Discontinuidad removible','¿Qué valor debe tomar f en 2 si vale (x²−4)/(x−2) para x≠2 y se desea continuidad?', 'Para x≠2 se reduce a x+2. El límite en 2 es 4, que debe ser el valor asignado.'],
    ['Dos asíntotas','Da las asíntotas vertical y horizontal de f(x)=(2x+3)/(x−1).','La división da 2+5/(x−1). La vertical es x=1 y la horizontal y=2.'],
    ['Oblicua','¿A qué recta se aproxima y=(x²+2)/(x+1) cuando x crece sin límite?', 'La división da x−1+3/(x+1). La diferencia con la recta y=x−1 tiende a cero.'],
    ['Salto','Una función vale −1 para x<0 y 1 para x>0. ¿Qué elección de f(0) la haría continua?', 'Ninguna. Los límites laterales son −1 y 1 y no coinciden.']]),
  'derivacion-teoremas': curso('Derivar una curva sin despejarla', [
    ['En x²+y²=25, cerca de (3,4), ¿por qué la derivada de y² respecto de x incluye y′?', 'En esa rama y es función de x. Por la regla de la cadena, derivar su cuadrado produce 2y·y′.'],
    ['¿Qué pendiente se obtiene en ese punto?', 'Deriva ambos lados: 2x+2y·y′=0. Como y=4 no es cero, y′=−x/y=−3/4.'],
    ['¿Qué ocurre en (5,0)?', 'La división por y ya no es válida. El radio es horizontal y la tangente es vertical, x=5.']]
  ,[
    ['Implícita','Encuentra la pendiente de la curva xy+y²=6 en (1,2).','Al derivar sale y+xy′+2yy′=0. El denominador x+2y vale 5 y la pendiente es −2/5.'],
    ['Teorema del valor medio','Un móvil recorre según s(t)=t² entre t=1 y t=5. ¿En qué instante coincide su velocidad instantánea con la media?', 'La media es (25−1)/4=6. Como s′=2t, coincide en t=3. La trayectoria es continua y derivable en el intervalo requerido.'],
    ['Hipótesis','En [−1,1], f(x)=|x| tiene extremos del intervalo a la misma altura. ¿Hay un punto interior con derivada cero?', 'No. La derivada es −1 a la izquierda y 1 a la derecha. En 0 no existe. No se cumplen las hipótesis del teorema de Rolle.'],
    ['Función inversa','Para x>0, y=√x. ¿Qué pendiente tiene la gráfica cuando y=3?', 'Entonces x=9. Como y′=1/(2√x), la pendiente es 1/6.'],
    ['Reglas compuestas','Un depósito tiene volumen V(t)=(2+t²)³. ¿A qué ritmo cambia en t=1?', 'V′=3(2+t²)²·2t por la regla de la cadena. En 1 vale 54 unidades de volumen por unidad de tiempo.']]),
  'tecnicas-integracion': curso('Reconocer qué operación deshace cada derivada', [
    ['Compara las expresiones 2x/(1+x²) y 1/(1+x²). ¿Aparece la derivada del denominador en ambas?', 'La derivada de 1+x² es 2x. Solo la primera contiene ese factor y se integra como ln(1+x²)+C.'],
    ['¿Qué función conocida tiene como derivada la segunda?', 'La derivada de arctan x es 1/(1+x²). Por tanto la segunda primitiva es arctan x+C. Compruébala derivando.'],
    ['Para x·eˣ, ¿qué producto daría ese término al derivarlo y qué sobra?', 'La derivada de x·eˣ es x·eˣ+eˣ. Resta eˣ a la primitiva candidata. Sale (x−1)eˣ+C. Esto equivale a integrar por partes.']]
  ,[
    ['Sustitución','¿Qué función F cumple F′(x)=3x²/(1+x³) y F(0)=2 en x>−1?', 'La derivada del denominador es 3x². Por tanto F=ln(1+x³)+C, y F(0)=2 fija C=2.'],
    ['Por partes','Calcula la acumulación de x·eˣ desde x=0 hasta x=1.', 'Una primitiva es (x−1)eˣ, como se comprueba al derivar. En 1 vale 0 y en 0 vale −1. La diferencia es 1.'],
    ['Fracciones parciales','Calcula la integral de 1/[x(x+1)] desde 1 hasta 2.', 'Es 1/x−1/(x+1). Una primitiva es ln x−ln(x+1). Sus valores en 2 y 1 dan ln(4/3).'],
    ['Función trigonométrica inversa','¿Cuánto vale la integral de 1/(1+x²) entre 0 y 1, usando radianes?', 'La primitiva arctan x toma los valores 0 y π/4. La integral es π/4.'],
    ['Área y signo','Calcula el área entre y=x²−1 y el eje horizontal en [−1,2].','Cambia de signo en x=1. Integra 1−x² de −1 a 1 y x²−1 de 1 a 2. Las áreas son 4/3 y 4/3, total 8/3.'],
    ['Impropia','¿Tiene un valor finito la acumulación de 1/x² de 1 hasta infinito?', 'En [1,R], una primitiva es −1/x y la integral es 1−1/R. Su límite es 1.'],
    ['Dominio','Un cálculo presenta la integral de 1/x desde −1 a 1 como cero. ¿Existe esa integral impropia ordinaria?', 'Hay que separar en 0. La integral izquierda tiende a −∞ y la derecha a +∞. No convergen por separado. El valor principal simétrico cero no da la integral ordinaria.']]),
  'geometria-espacio': curso('Descubrir dos rectas que se cruzan en proyección', [
    ['La recta r=(t,0,0) y la recta s=(0,u,1) se cruzan si las miras desde arriba. ¿Tienen un punto común en el espacio?', 'No. Cada punto de r tiene z=0 y cada punto de s tiene z=1.'],
    ['¿Son paralelas?', 'Sus direcciones (1,0,0) y (0,1,0) no son proporcionales. Son rectas que se cruzan en el espacio sin cortarse, llamadas alabeadas.'],
    ['¿Cuál es su distancia mínima?', 'Para puntos cualesquiera, la distancia al cuadrado es t²+u²+1. El mínimo se alcanza en t=u=0 y la distancia es 1.']]
  ,[
    ['Distancia a plano','Encuentra la distancia de (1,2,3) al plano 2x−y+2z=0.', 'El valor absoluto de la sustitución es |2−2+6|=6. Divide por la longitud de (2,−1,2), que es 3. La distancia es 2.'],
    ['Intersección','¿Dónde corta (x,y,z)=(1,0,2)+t(1,2,−1) al plano z=0?', 'De 2−t=0 sale t=2. El punto es (3,4,0).'],
    ['Paralelismo','¿Qué posición relativa tienen los planos x+y+z=1 y 2x+2y+2z=3?', 'Tienen normales proporcionales. Dividir la segunda ecuación por 2 da constante 1,5, distinta de 1. Son paralelos distintos.'],
    ['Punto más cercano','¿Qué punto del eje z queda más cerca de (3,4,7) y a qué distancia?', 'Un punto del eje se escribe (0,0,t). La distancia al cuadrado es 25+(7−t)². El mínimo es 25 en t=7. El punto es (0,0,7) y la distancia 5.']]),
  'probabilidad-aproximaciones': curso('Distinguir conteos enteros de una curva continua', [
    ['Si X cuenta caras al lanzar 100 monedas equilibradas e independientes, ¿qué valores son posibles?', 'Solo enteros de 0 a 100. La media es np=50 y la desviación típica √(np(1−p))=5.'],
    ['¿Qué banda de la curva normal representa X=52?', 'El bloque de anchura uno centrado en 52 va de 51,5 a 52,5. Ese ajuste es la corrección por continuidad.'],
    ['¿Qué puntos hay que consultar en la normal estándar?', 'Resta la media y divide por 5 en cada extremo. Se obtienen 0,3 y 0,5. La probabilidad aproximada es Φ(0,5)−Φ(0,3).']]
  ,[
    ['Cola binomial','En tres intentos independientes, cada uno tiene probabilidad 0,2 de éxito. ¿Cuál es la probabilidad de al menos un éxito?', 'El caso complementario es fallar tres veces. La probabilidad es 1−0,8³=0,488.'],
    ['Corrección por continuidad','Una máquina realiza 100 ensayos independientes y cada uno tiene probabilidad 0,5 de éxito. ¿Qué probabilidad aproximada hay de obtener como máximo 54 éxitos? Puedes consultar una calculadora estadística.', 'Con media 50 y desviación 5, el límite corregido es 54,5. Estandariza: (54,5−50)/5=0,9. La probabilidad aproximada es 0,8159.'],
    ['Evento raro','Una pieza falla con probabilidad 0,001, independientemente de las demás. Entre 1.000 piezas, estima la probabilidad de cero fallos con el modelo de sucesos raros.', 'La media es 1. La aproximación de Poisson da P(X=0)=e⁻¹≈0,368. El valor binomial exacto es 0,999¹⁰⁰⁰.'],
    ['Dependencia','Dos piezas se rompen siempre juntas por un fallo común que ocurre con probabilidad 0,1. ¿Qué probabilidad hay de que fallen ambas?', 'El mismo suceso provoca los dos fallos, por lo que vale 0,1. Multiplicar 0,1·0,1 supondría independencia.']]),
  'estadistica-bidimensional': curso('Ver qué minimiza una recta de ajuste', [
    ['Para los pares (0,1), (1,2), (2,2), ¿qué medias obtienes?', 'La media de x es 1 y la de y es 5/3. La recta de mínimos cuadrados de y sobre x debe pasar por ese centro.'],
    ['¿Cómo calculas la pendiente?', 'La suma de los productos de desviaciones respecto a las medias es 1. La suma de los cuadrados de las desviaciones de x es 2. La pendiente es 1/2.'],
    ['¿Cómo comprobar la predicción para x=1?', 'La recta es y=7/6+x/2. En la media x=1 predice 5/3, la media observada.']]
  ,[
    ['Residuo','Una recta predice y=3+2x. En x=4 se observó y=9. Da el residuo como observado menos predicho.', 'La predicción es 11. El residuo es 9−11=−2.'],
    ['Correlación y escala','Si todas las alturas en cm se convierten a metros y el peso se mantiene en kg, ¿cambia la correlación de Pearson entre altura y peso?', 'No, siempre que ambas variables tengan variación. Multiplicar la altura por una constante positiva escala por igual su covarianza y su desviación típica, que se cancelan.'],
    ['Extrapolación','Un modelo de consumo se ajusta con temperaturas entre 10 y 20 °C. ¿Cuál de sus predicciones para 15 y 40 °C depende más de suponer que la tendencia continúa fuera de los datos?', 'La de 40 °C es extrapolación. La de 15 °C queda dentro del rango observado.'],
    ['Sin variación','Tres datos son (2,1), (2,5) y (2,9). ¿Fijan una única pendiente para la regresión de y sobre x?', 'No. La variación de x es cero. Todas las rectas que predicen la media 5 en x=2 producen los mismos residuos.']]),
  'intervalos-muestra': curso('Comprobar el diseño antes de estimar un intervalo', [
    ['En una muestra aleatoria simple de 100 personas, 60 dicen sí. ¿Qué parámetro se quiere estimar?', 'La proporción de síes en la población. La proporción observada es 60/100=0,60.'],
    ['Con observaciones aproximadamente independientes, ¿qué error estándar estimas?', 'La estimación es √(0,60·0,40/100)≈0,049. Hay suficientes síes y noes para la aproximación normal usual.'],
    ['Si los 100 fueran voluntarios de una encuesta en una sola página, ¿qué cambiaría?', 'La fórmula no corrige la autoselección. Para generalizar a toda la población habría que justificar cómo se eligieron las personas.']]
  ,[
    ['Media con σ conocida','Una muestra aleatoria independiente de 64 mediciones tiene media 20 y desviación poblacional conocida 4. Con valor crítico 1,96, calcula un intervalo aproximado del 95 % para la media.', 'El error estándar es 4/8=0,5 y el margen 0,98. El intervalo es [19,02,20,98].'],
    ['Media con σ desconocida','De una población normal se toman 9 observaciones independientes con media 10 y desviación muestral 3. ¿Qué intervalo bilateral del 95 % estimarías para la media de la población? Puedes consultar una tabla de cuantiles.', 'El error estándar estimado es 3/√9=1. Como la desviación poblacional es desconocida, se usa el cuantil 0,975 de Student con 8 grados de libertad, 2,306. Los extremos son 7,694 y 12,306.'],
    ['Planificación','En una estimación con igual variabilidad y confianza se pasa de 100 a 400 observaciones independientes. ¿Qué ocurre con el margen aproximado?', 'Es proporcional a 1/√n. Cuadruplicar n reduce el margen a la mitad.'],
    ['Sesgo y tamaño','Diez mil lectores voluntarios de una revista responden sobre un deporte. ¿Garantiza ese tamaño una estimación válida para toda la ciudad?', 'No. Los lectores y quienes contestan pueden diferir de la población objetivo. El tamaño reduce fluctuación muestral bajo un diseño válido, pero no garantiza representatividad.']]),
  'optimos-regiones': curso('Demostrar que un candidato supera a toda la región', [
    ['La producción cumple x,y≥0, x+y≤6 y x≤4. Para beneficio B=2x+y, ¿cómo reescribir B usando las restricciones?', 'Es B=x+(x+y). Cada sumando aparece acotado por separado.'],
    ['¿Qué cota superior obtienes?', 'B≤4+6=10. Toda decisión factible debe respetarla.'],
    ['¿Puede alcanzarse?', 'Hace falta x=4 y x+y=6, así que y=2. Ese punto es factible y da 10, lo que certifica el máximo.']]
  ,[
    ['Vértice','Maximiza 3x+2y con x,y≥0, x+y≤5 y x≤3.', 'Es 2(x+y)+x≤10+3=13. Se alcanza en (3,2).'],
    ['Óptimos múltiples','Maximiza x+y sujeto a x≥0, y≥0 y x+y≤4. ¿Cuántas decisiones óptimas hay si las variables son reales?', 'Todo el segmento entre (4,0) y (0,4) alcanza 4. Hay infinitas decisiones óptimas.'],
    ['No acotado','Para x,y≥0 y x−y≤2, ¿existe máximo de x+y?', 'En la semirrecta x=y=t≥0 se cumplen las restricciones y la suma 2t crece sin límite.'],
    ['Producción entera','Una máquina dispone de 11 h. Cada lote A ocupa 3 h y gana 5 €; cada B ocupa 2 h y gana 3 €. ¿Qué lotes completos dan el mayor beneficio?', 'Para A=0,1,2,3, los máximos B son 5,4,2,1. Los beneficios son 15,17,16,18 €. La mejor combinación es 3 A y 1 B.']]),
  'modelos-sociales': curso('Una tarifa que cobra cada tramo a su propio precio', [
    ['Los primeros 10 usos cuestan 2 € cada uno y los restantes 1 €. ¿Cuánto cuestan exactamente 10 usos?', 'Todos pertenecen al primer tramo. Cuestan 10·2=20 €.'],
    ['¿Con 13 usos se cobra 13·1?', 'No. Los 10 primeros siguen costando 20 €. Solo los 3 adicionales cuestan 3 €, así que el total es 23 €.'],
    ['¿Qué expresión vale en el segundo tramo?', 'Para n>10, el coste es 20+(n−10)=n+10. En la frontera n=10 coincide con el coste anterior.']]
  ,[
    ['Beneficio','Una asociación vende entradas a 9 €, paga 3 € por asistente y 180 € de alquiler. ¿Cuántas entradas cubren exactamente los gastos?', 'El margen por entrada es 6 €. Dividir 180 por 6 da 30 entradas.'],
    ['Impuesto marginal','El primer millar de ingreso está exento. Del exceso se paga el 20 %. ¿Cuánto se paga sobre 1.400 €?', 'Solo tributan 400 €. El pago es 80 €.'],
    ['Tasa cambiante','Una cuota es 12 € más 0,50 € por viaje. ¿Cuál es el coste medio por viaje si se hacen 4 o 12?', 'Con 4 viajes se pagan 14 €, media 3,50 €. Con 12 se pagan 18 €, media 1,50 €. La parte fija se reparte.'],
    ['Cierre del modelo','Una proyección lineal da 20−3t plazas libres tras t horas. ¿Qué interpretación merece la predicción para t=8?', 'Da −4, imposible como cantidad de plazas. La proyección deja de ser válida al agotarse la capacidad; se necesita otro modelo para la espera.']]),
  'planificacion-redes': curso('Elegir ruta con una entrega urgente y capacidad limitada', [
    ['Una furgoneta lleva 6 cajas. La ruta corta tarda 30 min y admite 4 cajas por viaje. La larga tarda 45 min y admite 6. ¿Qué ruta permite entregar todo en un solo viaje?', 'Solo la larga admite las seis cajas juntas. En la corta harían falta al menos dos viajes.'],
    ['Si se dispone de una segunda furgoneta idéntica, ¿qué cambia?', 'Las seis cajas pueden repartirse entre las dos, por ejemplo tres y tres. Si salen a la vez por la corta, se completa en 30 min.'],
    ['¿Qué dato falta para decidir qué plan es más barato?', 'Se necesita el coste por vehículo o por ruta. Duración, número de viajes y coste son criterios distintos.']]
  ,[
    ['Camino mínimo','Se puede ir de A a D directamente en 10 min o por B en 3+8 min o por C en 5+4 min. ¿Qué ruta llega antes sin esperas?', 'Los tiempos son 10, 11 y 9. La ruta A–C–D tarda 9 min.'],
    ['Precedencia','Dos tareas A y B duran 4 y 7 h y empiezan a la vez. C dura 3 h y solo empieza tras terminar ambas. ¿Cuándo termina C?', 'Debe esperar a la más lenta hasta la hora 7. Termina en la hora 10.'],
    ['Cuello de botella','Dos caminos independientes llevan de una fuente a un destino. El primero tiene capacidades 8 y 3 por hora en serie y el segundo 4 y 6. ¿Cuál es el caudal máximo conjunto?', 'Cada camino queda limitado por su tramo más estrecho: 3 y 4. Al ser independientes admiten en total 7 por hora.'],
    ['Criterios enfrentados','Una ruta cuesta 8 € y tarda 25 min. Otra cuesta 5 € y tarda 35 min. Hay que llegar en media hora y gastar como máximo 6 €. ¿Cuál cumple?', 'La primera incumple el presupuesto y la segunda el plazo. Ninguna cumple ambas restricciones.']]),
  'repartos-elecciones': curso('Qué hacer cuando los votos no fijan por sí solos el reparto', [
    ['Hay dos puestos y tres listas con 50, 25 y 25 votos. Con cuota de 50 votos por puesto y mayores restos, ¿qué asignación inicial se hace?', 'Los cocientes son 1, 0,5 y 0,5. Las partes enteras dan un puesto a la primera y queda un puesto libre.'],
    ['¿Quién tiene mayor resto?', 'Las dos últimas listas empatan a medio puesto. Los votos y esta regla principal no distinguen entre ellas.'],
    ['¿Qué debería especificarse antes de la votación?', 'La regla de desempate. Por ejemplo, un sorteo acordado o un criterio de prioridad publicado. El resultado depende de esa regla.']]
  ,[
    ['Mayoría','De 120 votos válidos una candidatura consigue 60. ¿Tiene mayoría absoluta de esos votos?', 'Para superar la mitad hacen falta al menos 61. Sesenta es exactamente la mitad.'],
    ['Restos','Reparte 5 puestos entre listas con 55, 30 y 15 votos mediante cuota de Hare y mayores restos.', 'La cuota es 100/5=20. Los cocientes son 2,75; 1,5; 0,75. Las partes enteras asignan 2,1,0. Los dos puestos restantes van a los dos restos de 0,75: resultado 3,1,1.'],
    ['Divisores','Se asignan tres puestos por D’Hondt entre listas con 90, 60 y 25 votos. ¿Quién los recibe?', 'Los tres cocientes mayores son 90 de A, 60 de B y 45 de A. El reparto es 2,1,0.'],
    ['Segunda vuelta','A tiene 40 votos, B tiene 35 y C tiene 25. Si pasan A y B a segunda vuelta y se conservan los apoyos de cada finalista, ¿puede deducirse quién gana?', 'No. Si los 25 apoyos de C pasan a B, B gana 60 a 40. Si pasan a A, A gana 65 a 35.']]),
  'operaciones-radicales': curso('Cuándo se puede juntar o separar una raíz', [
    ['Compara √((-3)²) con (√(-3))². ¿Cuál de las dos expresiones tiene valor real y cuánto vale?', 'La primera expresión es √9=3. La segunda no existe en los reales, porque su raíz interior tiene argumento negativo.'],
    ['Si x puede ser negativo, ¿cómo escribir √(x²)?', 'Es |x| porque la raíz principal nunca es negativa y su cuadrado debe ser x².'],
    ['¿Qué sucede con √(x²y) para y≥0?', 'Se puede separar √(x²)·√y y obtener |x|√y. Si no se conoce el signo de x, el valor absoluto es necesario.']]
  ,[
    ['Suma','Simplifica √50−2√8+√2.', '√50=5√2 y √8=2√2. Los coeficientes suman 5−4+1=2, por lo que queda 2√2.'],
    ['Dominio','¿Para qué reales t se puede calcular √(3−t)/√(t+1)?', 'Se necesita 3−t≥0 y t+1>0, ya que el denominador no puede ser cero. El dominio es (−1,3].'],
    ['Índice impar','Halla el valor real de ∛(−54)/∛2.', 'Las raíces cúbicas admiten argumentos negativos. El cociente es ∛(−27)=−3.'],
    ['Error de regla','Un alumno propone √(a+b)=√a+√b para todo a,b positivos. ¿Es correcta su regla?', 'Con a=b=1 dice √2=2, que es falso. Al cuadrar la suma aparece el término adicional 2√(ab).']]),
  'exponenciales-ecuaciones': curso('Construir la ley a partir de dos lecturas no consecutivas', [
    ['Una cantidad pasa de 10 a 80 en tres días con el mismo factor diario q>0. ¿Qué relación deben cumplir?', 'Tres periodos dan 10q³=80. Dividir por 10 deja q³=8.'],
    ['¿Cómo obtienes el factor y el valor del día dos?', 'q=2 y al día dos se tiene 10·2²=40.'],
    ['¿Qué cambiaría si no supieras que el factor es constante?', 'Muchos recorridos enlazan los extremos. Para predecir los días intermedios hace falta una regla de evolución o más observaciones.']]
  ,[
    ['Bases iguales','Resuelve 4ˣ=8.', 'Escribe 4=2² y 8=2³. Así 2x=3 y x=3/2.'],
    ['Bases distintas','Una cantidad empieza en 80 y crece un 8 % por año. ¿En qué tiempo real alcanza 120 si sigue 80·1,08ᵗ?', 'Se exige 1,08ᵗ=1,5. Al tomar logaritmos, t=ln(1,5)/ln(1,08)≈5,27 años.'],
    ['Decrecimiento','Un nivel baja a la mitad cada 4 h. ¿Cuándo quedará el 12,5 % del inicial?', '12,5 %=1/8=(1/2)³. Hacen falta tres periodos de 4 h, en total 12 h.'],
    ['Incompatible','¿Existe x real para el que 2ˣ+3=2?', '2ˣ es estrictamente positivo. La igualdad exigiría 2ˣ=−1 y no tiene solución real.']]),
  'volumenes-secciones': curso('Encontrar la sección que determina el volumen', [
    ['Un cono mide 12 cm de altura y su base tiene radio 6 cm. Un corte paralelo a la base queda a 4 cm del vértice. ¿Qué razón de longitudes corresponde al cono pequeño?', 'El corte conserva la semejanza. La altura pequeña es 4/12=1/3 de la grande y su radio es 2 cm.'],
    ['¿La razón de volúmenes también vale 1/3?', 'Cada una de las tres dimensiones se reduce por el factor 1/3. El volumen se reduce a (1/3)³=1/27.'],
    ['¿Qué volumen queda por debajo del corte?', 'El cono completo tiene volumen π·6²·12/3=144π cm³. El cono pequeño tiene 144π/27=16π/3. Restar da 416π/3 cm³.']]
  ,[
    ['Capacidad interior','Un depósito cerrado tiene dimensiones exteriores 14×12×10 cm y todas las paredes miden 1 cm de grosor. ¿Cuántos mililitros caben?', 'Resta dos grosores en cada dimensión. El espacio interior mide 12×10×8=960 cm³, equivalentes a 960 mL.'],
    ['Escala inversa','Dos sólidos semejantes tienen volúmenes 54 y 128 cm³. Una arista de la menor mide 3 cm. ¿Cuánto mide la correspondiente de la mayor?', 'La razón de volúmenes es 128/54=64/27. La razón lineal es 4/3 y la arista mide 4 cm.'],
    ['Sección','Una esfera de radio 5 cm se corta por un plano a 3 cm del centro. ¿Qué área tiene el disco de corte?', 'El radio del disco cumple r²+3²=5². Da r=4 y el área es 16π cm².'],
    ['Datos insuficientes','Dos cilindros tienen el mismo radio de base. ¿Tienen necesariamente la misma capacidad?', 'No. El volumen es πr²h. Dos alturas distintas, por ejemplo 2 y 4, pueden dar el doble de capacidad con el mismo radio.']]),
  'trigonometria-terreno': curso('Recuperar una altura sin conocer la distancia al pie', [
    ['Desde un punto se ve una cima bajo 45°. Tras retroceder 20 m en horizontal se ve bajo un ángulo cuya tangente es 1/2. Si x es la primera distancia horizontal, ¿qué diferencia de altura tienes?', 'Desde la primera estación, tan 45°=h/x=1 y por eso h=x. La altura h se mide desde el eje del instrumento.'],
    ['¿Qué relación impone la segunda estación?', 'La distancia ahora es x+20. Por tanto h=(x+20)/2. Igualando con x resulta x=20 m y h=20 m.'],
    ['Si el instrumento está a 1,5 m sobre el terreno horizontal, ¿qué altura total tiene la cima?', 'Suma la altura del eje a la diferencia calculada. La altura total es 21,5 m.']]
  ,[
    ['Elevación','Desde un instrumento a 1,2 m sobre el suelo, situado a 30 m horizontales de un poste, se ve la punta a 45°. ¿Cuánto mide el poste sobre el mismo suelo horizontal?', 'La diferencia de alturas es 30·tan45°=30 m. Añade 1,2 m y se obtienen 31,2 m.'],
    ['Depresión','Desde un mirador a 40 m sobre un lago se ve una boya con una depresión de 30°. ¿Cuál es la distancia horizontal a la boya?', 'El ángulo con la horizontal cumple tan30°=40/d. Sale d=40√3 m, aproximadamente 69,3 m.'],
    ['Distancia oblicua','Una rampa recta de 8 m forma 30° con el suelo horizontal. ¿Cuánta altura gana y qué longitud tiene su proyección horizontal?', 'La subida es 8·sen30°=4 m. La proyección es 8·cos30°=4√3 m.'],
    ['Medida insuficiente','La cima de una torre se ve a 35° sobre la horizontal. Se conoce la altura del ojo pero ninguna distancia. ¿Se puede hallar la altura de la torre?', 'Para cada distancia horizontal d produce el mismo ángulo una altura h=hₒ+d·tan35°. Falta una medida que fije d.']]),
  'proyecciones-simetrias': curso('Comprobar el pie y usarlo como punto medio', [
    ['Para reflejar (4,0) en x+y=2, ¿en qué dirección se viaja hacia el eje?', 'Se sigue la normal (1,1). Los puntos de esa línea por P son (4+t,t).'],
    ['¿Qué valor de t alcanza el eje?', 'Exige 4+t+t=2. Da t=−1 y el pie de la perpendicular es H=(3,−1).'],
    ['¿Dónde queda la imagen reflejada?', 'H es el punto medio entre P y su imagen. Calcula 2H−P=(2,−2). Comprueba que ambos quedan a la misma distancia del eje.']]
  ,[
    ['Pie','¿Qué punto de y=x es el más próximo a (2,6)?', 'La perpendicular tiene pendiente −1 y cumple y=−x+8. Corta al eje de proyección en (4,4).'],
    ['Reflejo vertical','Halla la imagen de (−2,5) en el espejo x=1.', 'El punto está tres unidades a la izquierda. Su imagen está tres a la derecha, en (4,5).'],
    ['Eje inverso','Una reflexión lleva (0,0) a (4,2). ¿Cuál es su eje?', 'Es la mediatriz del segmento. Pasa por (2,1) y tiene normal (4,2). La ecuación 4(x−2)+2(y−1)=0 se reduce a 2x+y=5.'],
    ['Punto fijo','El punto (3,1) permanece fijo al reflejarlo en una recta. ¿Qué rectas pueden ser el espejo?', 'Toda recta que pase por (3,1) fija ese punto. Como la reflexión desplaza todos los puntos ajenos al eje, son las únicas.']]),
  'progresiones-inversas': curso('Recuperar índices, términos y parámetros sin confundirlos', [
    ['En una sucesión aritmética el término 3 es 11 y el 7 es 23. ¿Cuántos saltos separan ambos?', 'Del índice 3 al 7 hay cuatro saltos. El aumento total es 12.'],
    ['¿Qué diferencia y qué primer término encajan?', 'Cada salto suma 12/4=3. Retrocede dos saltos desde 11 y obtén a₁=5.'],
    ['¿En qué posición aparece 50?', 'La ley es aₙ=5+3(n−1). Igualar a 50 da n=16, que es un índice entero positivo.']]
  ,[
    ['Término desconocido','Se apilan 7 latas en la primera fila, 10 en la segunda y cada fila añade 3. ¿Cuántas hay en la fila 12?', 'Hay once saltos tras la primera. El total en esa fila es 7+11·3=40.'],
    ['Suma','Una escalera tiene 15 filas de baldosas. La primera tiene 4 y la última 32; la diferencia entre filas es constante. ¿Cuántas baldosas hay?', 'En una progresión aritmética la media de extremos es la media de todos los términos. Total 15(4+32)/2=270.'],
    ['Razón ambigua','Una progresión geométrica real tiene a₁=2 y a₃=18. ¿Queda determinado a₂?', '2r²=18 da r=3 o r=−3. Por tanto a₂ puede ser 6 o −6.'],
    ['Índice imposible','Una secuencia comienza en 3 y suma 4 en cada paso. ¿Aparece 100 en alguna posición?', '3+4(n−1)=100 exige n−1=97/4, que no es entero. Ninguna posición sirve.']]),
  'muestreo-azar': curso('Separar a quién se quiere estudiar de a quién se selecciona', [
    ['Un centro tiene 60 alumnos en un nivel y 40 en otro. Para estimar una preferencia del centro se encuestará a 20. ¿Cuántos corresponderían a cada nivel con asignación proporcional?', 'Las fracciones de población son 0,6 y 0,4. En la muestra corresponden 12 y 8.'],
    ['¿Cómo escoger a las personas dentro de cada nivel?', 'Usa una lista completa y sortea individuos distintos dentro de cada grupo. Así no se limita la participación a un aula o a voluntarios.'],
    ['Si responden 12 de 12 en un nivel y 2 de 8 en el otro, ¿basta promediar las 14 respuestas?', 'La composición real de las respuestas ya no es proporcional. Examina por qué faltan respuestas y si ponderar por nivel sería defendible. Una ponderación no elimina un sesgo dentro del nivel.']]
  ,[
    ['Sin reposición','Una urna contiene 3 bolas rojas y 2 azules. Se extraen dos al azar sin devolver la primera. ¿Qué probabilidad hay de que ambas sean rojas?', 'La primera es roja con probabilidad 3/5 y después quedan 2 rojas entre 4. El producto es 3/10.'],
    ['Con reposición','En una urna de 3 bolas rojas y 2 azules se extrae una, se devuelve y se mezcla antes de sacar otra. ¿Qué probabilidad hay de obtener colores distintos?', 'Roja-azul y azul-roja son excluyentes. Sus probabilidades suman (3/5)(2/5)+(2/5)(3/5)=12/25.'],
    ['Promedio ponderado','Un pueblo tiene dos barrios con 80 % y 20 % de la población. Sus apoyos a un proyecto se estiman en 30 % y 70 %. ¿Qué porcentaje conjunto resulta?', 'Pondera por habitantes: 0,8·0,30+0,2·0,70=0,38. La estimación conjunta es 38 %.'],
    ['Representatividad','Se sortean 20 asientos en un autobús de mañana para estudiar los viajes de todos los habitantes. ¿Qué limitación tiene esa muestra?', 'Quienes no usan ese autobús a esa hora no pueden salir elegidos. El sorteo dentro del vehículo no representa automáticamente a la población de todo el municipio.']])
};

function ampliar(id, titulo, pasos, casos) {
  const materiales = curso(titulo, pasos, casos);
  secundaria[id].lecciones.push(...materiales.lecciones);
  secundaria[id].examen.push(...materiales.examen);
}

ampliar('formas-de-la-recta','Pasar entre seis maneras de expresar la misma dirección',[
  ['Desde A=(2,−1) avanzas según v=(3,2). ¿Cómo expresas todos los puntos y cómo se leen sus coordenadas?', 'La forma vectorial es (x,y)=(2,−1)+t(3,2), con t real. Separar las componentes da las paramétricas x=2+3t e y=−1+2t.'],
  ['¿Puedes eliminar t y leer la pendiente?', 'Ambas componentes del director son no nulas, así que la forma continua es (x−2)/3=(y+1)/2. Cada avance horizontal de 3 sube 2: la pendiente es 2/3. En forma punto-pendiente queda y+1=(2/3)(x−2).'],
  ['¿Cómo obtienes los cortes y las demás formas?', 'Al despejar, y=(2/3)x−7/3. Al reagrupar, 2x−3y−7=0. Los cortes con los ejes son 7/2 y −7/3, ambos no nulos, así que la forma segmentaria es x/(7/2)+y/(−7/3)=1.'],
  ['¿Cómo expresar la distancia al origen dentro de la propia ecuación?', 'La normal (2,−3) mide √13. Al dividir queda (2/√13)x−(3/√13)y=7/√13. La normal tiene ahora longitud 1, y el miembro derecho positivo es la distancia desde el origen.']
],[
  ['Cortes de los ejes','Una vía corta el eje horizontal en (−2,0) y el vertical en (0,3). Da una ecuación general y un vector director.','La forma de cortes es x/(−2)+y/3=1. Al multiplicar por 6 da −3x+2y−6=0. Al pasar del primer corte al segundo avanzas según (2,3).'],
  ['Paralelas o coincidentes','Clasifica las rectas 2x−3y=1, 4x−6y=2 y −2x+3y=5 por parejas.', 'La segunda ecuación duplica la primera: representan la misma recta. La tercera equivale a 2x−3y=−5 y es paralela distinta de ambas.'],
  ['Ángulo oblicuo','Dos senderos tienen vectores de avance (2,1) y (1,2). Da el menor ángulo entre sus rectas.', 'El producto escalar es 4 y ambos vectores miden √5. El coseno del ángulo agudo es |4|/5=0,8. El ángulo es arccos(0,8)≈36,87°.'],
  ['Perpendicular a vertical','Una acequia pasa por (−3,5) y debe cruzar en ángulo recto la valla x=2. ¿Qué ecuación tiene y en qué punto la corta?', 'La valla es vertical. La acequia debe ser horizontal, y=5. Se cortan en (2,5).']
]);

ampliar('tecnicas-integracion','Comprobar una técnica con la derivada antes de usarla',[
  ['En ∫x·cos(x²) dx, ¿qué sucede con el diferencial si t=x²?', 'dt=2x dx. El factor x dx que ya está presente es dt/2. Queda la mitad de ∫cos(t) dt.'],
  ['¿Qué primitiva da y qué detecta una comprobación?', 'Se obtiene sen(x²)/2+C. Al derivar aparece (1/2)cos(x²)·2x, que recupera el integrando. Olvidar el 1/2 duplicaría el resultado.'],
  ['¿Qué cambia en ∫x·cos(x) dx?', 'Aquí cos(x) no es una función de x². Derivar x reduce el polinomio y primitivizar cos(x) da sen(x). Por partes queda x·sen(x)−∫sen(x) dx=x·sen(x)+cos(x)+C. Comprueba derivando.']
],[
  ['Elección entre dos integrandos','Un programa afirma que sen(x²)/2 es una primitiva tanto de x·cos(x²) como de x·cos(x). ¿En qué caso acierta?', 'Su derivada es x·cos(x²), así que acierta para el primero. Una primitiva del segundo es x·sen(x)+cos(x).'],
  ['Simetría','Calcula la integral de x³+2 entre −2 y 2.', 'x³ aporta cero en el intervalo simétrico porque es impar. La constante aporta 2·4=8.'],
  ['Área entre curvas','¿Qué área encierran las gráficas y=x e y=x² entre sus intersecciones?', 'Las intersecciones tienen x=0 y x=1. En ese tramo x≥x². El área es la integral de x−x² de 0 a 1, igual a 1/2−1/3=1/6.'],
  ['Media de una magnitud','La temperatura de una muestra en un intervalo de dos minutos sigue T(t)=18+t² para 0≤t≤2. ¿Cuál es la temperatura media durante ese intervalo?', 'Integra T de 0 a 2 y divide por la duración 2. La integral vale 36+8/3. La media es 18+4/3=58/3 grados.']
]);

ampliar('trigonometria-ambigua','Entender qué devuelven las funciones trigonométricas inversas',[
  ['Tanto 30° como 150° tienen seno 1/2. ¿Cómo puede devolver un único valor la tecla arcsen?', 'La función arcoseno toma por convenio valores entre −90° y 90°. Devuelve 30°. Para resolver una ecuación en otro intervalo hay que recuperar los demás ángulos que compartan ese seno.'],
  ['¿Qué intervalos eligen arccos y arctan?', 'Arccos devuelve un ángulo de 0° a 180°. Arctan devuelve uno estrictamente entre −90° y 90°. Distingue primero qué razón, con qué dominio y con qué unidad, pide el problema.'],
  ['Si el desplazamiento es (−1,1), ¿su dirección desde el eje x positivo es arctan(−1)=−45°?', 'El cociente vertical/horizontal es −1, pero las coordenadas sitúan el punto en el segundo cuadrante. La dirección entre 0° y 360° es 135°.']
],[
  ['Ramas de un ángulo','Enumera los ángulos θ entre 0° inclusive y 360° exclusive que cumplen cos θ=−1/2.', 'Arccos(−1/2) da 120°. Por simetría respecto al eje horizontal, también sirve 240°. No hay otros en ese intervalo.'],
  ['Identidad con restricción','¿Vale arcsen(sen 140°)=140° cuando se trabaja en grados?', 'No. El valor principal de arcoseno debe estar entre −90° y 90°. Como sen 140°=sen 40°, devuelve 40°.']
]);

ampliar('geometria-espacio','Decidir si una recta pertenece a un plano',[
  ['El plano tiene ecuación x−y+z=2. ¿Cómo podrías comprobar de una vez todos los puntos de (x,y,z)=(1,0,1)+t(1,1,0)?','Sustituye las coordenadas completas en el miembro izquierdo. Queda 1+t−t+1=2 para cada t. Toda la recta pertenece al plano.'],
  ['¿Qué distingue a una paralela exterior con la misma dirección?', 'Si cambia el punto base a (0,0,0), el miembro izquierdo vale 0 para todo t y nunca vale 2. La dirección permanece paralela al plano, pero ya no hay puntos comunes.'],
  ['¿Cuándo hay un único cruce?', 'Si el coeficiente de t tras sustituir es distinto de cero, la ecuación lineal en t tiene una única solución. Entonces se sustituyen las coordenadas de ese parámetro para obtener el cruce.']
],[
  ['Plano por puntos','¿Qué plano pasa por (1,0,0), (0,2,0) y (0,0,4)?','Se puede escribir con los tres cortes: x+y/2+z/4=1. Multiplicar por 4 da 4x+2y+z=4. Los puntos no están alineados, así que el plano es único.'],
  ['Rectas alabeadas','Clasifica (x,y,z)=(t,0,1) y (x,y,z)=(0,s,0). ¿Cuál es su distancia mínima?', 'Las direcciones no son proporcionales y sus alturas z difieren siempre. Son alabeadas. La distancia al cuadrado es t²+s²+1 y su mínimo da distancia 1.']
]);
