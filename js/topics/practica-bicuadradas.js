const parejas=texto=>texto.trim().split('\n').map(line=>{const [pregunta,solucion]=line.split('|');return {pregunta,solucion};});
export const bicuadradas={
  'Ejercicios formales':parejas(`
Resuelve x⁴−16=0 en los reales.|x⁴=16 implica x²=4, ya que el cuadrado es no negativo. Las dos soluciones son 2 y −2.
Resuelve x⁴−13x²+36=0 en los reales.|Con u=x² queda (u−4)(u−9)=0. Cada valor de u da dos raíces: −3, −2, 2 y 3.
Resuelve 2x⁴+6x²=0.|Saca 2x² como factor. x²+3 es positivo para todo real, por lo que la única raíz real es 0, de multiplicidad dos.
Encuentra las raíces reales de x⁴−3x²−4=0.|La ecuación en u=x² se factoriza como (u−4)(u+1)=0. Se descarta u=−1 en los reales. Para u=4 salen x=±2.
¿Cuántas raíces reales distintas tiene x⁴−18x²+81=0? ¿Con qué multiplicidad?|El polinomio es (x²−9)²=(x−3)²(x+3)². Hay dos raíces distintas, ambas dobles.
Da todas las soluciones complejas de x⁴+5x²+4=0.|La factorización es (x²+1)(x²+4)=0. Se obtiene x=±i o x=±2i. Ninguna solución es real.
Resuelve x⁴−10x²+9≤0.|Con u=x² la desigualdad es (u−1)(u−9)≤0. Por tanto 1≤x²≤9: dos intervalos cerrados, de −3 a −1 y de 1 a 3.
Determina un polinomio bicuadrado mónico con raíces 2, −2, 5 y −5.|Por las raíces opuestas, toma (x²−4)(x²−25). Al desarrollar resulta x⁴−29x²+100.
Estudia el número de raíces reales distintas de x⁴−2x²+k=0 según k.|Con u=x², u=1±√(1−k). Para k>1 no hay raíces. Para k=1 hay dos. Para 0<k<1 ambas u son positivas y hay cuatro. Para k=0 aparecen 0 y ±√2, tres. Para k<0 solo una u es positiva y hay dos.
Decide para qué valores de a la ecuación x⁴+ax²+1=0 tiene cuatro raíces reales distintas.|Las raíces en u deben ser reales, positivas y distintas. Su producto es 1, su suma es −a y el discriminante es a²−4. Se necesitan −a>0 y a²−4>0. Juntas equivalen a a<−2.
`),
  'Problemas con enunciado':parejas(`
El área de una baldosa cuadrada es 25 cm². Un modelo registra el cuadrado del área, 625 cm⁴. Recupera la longitud de su lado a partir del registro.|Si s es el lado, s⁴=625. La raíz cuadrada positiva da s²=25. Una segunda raíz positiva da 5 cm.
Un sensor se anula en los puntos de una guía donde x⁴−5x²+4=0. ¿Qué distancia separa las dos marcas más próximas al origen, si x está en metros?|La expresión se factoriza como (x²−1)(x²−4). Las marcas más próximas son −1 y 1, separadas por 2 m.
La amplitud A de una oscilación debe cumplir A⁴−8A²−9=0. ¿Qué amplitud positiva es posible?|Con u=A² se obtiene (u−9)(u+1)=0. Solo u=9 es admisible. Como la amplitud es positiva, A=3.
Dos cuadrados tienen áreas que suman 17 cm² y cuyo producto es 16 cm⁴. ¿Qué lados tienen?|Una de las áreas u satisface u(17−u)=16. Las dos áreas son 1 y 16. Los lados miden 1 y 4 cm.
Se ilumina una guía en los puntos donde (x²−4)²=0. Una técnica dice que habrá cuatro luces distintas porque la ecuación es de grado cuatro. ¿Cuántas verá?|Solo hay luz donde x²=4. Hay dos posiciones, −2 y 2. Cada una es raíz doble; la multiplicidad no añade posiciones.
Un programa cuenta como tiempos válidos todas las raíces de t⁴−5t²=0. ¿Qué tiempos corresponden al intervalo de observación 0≤t≤2?|La ecuación da t=0 y t=±√5. La raíz negativa queda fuera y √5 es mayor que 2. Solo se observa el instante cero.
Una pantalla acepta posiciones para las que x⁴−5x²+4 es estrictamente negativo. ¿Están conectadas todas las posiciones aceptadas?|Se necesita 1<x²<4. Las posiciones forman dos tramos abiertos: (−2,−1) y (1,2). Entre ambos hay posiciones que la pantalla rechaza.
Una máquina produce el mismo aviso al recibir x o −x y su ley es x⁴+bx²+c. Se conocen ceros en x=1 y x=4. ¿Qué valores tienen b y c?|También son ceros −1 y −4. El coeficiente principal es 1, así que la ley es (x²−1)(x²−16)=x⁴−17x²+16. Por tanto b=−17 y c=16.
Un detector registra únicamente que x⁴+bx²+9 tiene dos raíces reales distintas. ¿Basta para determinar b?|En u=x² el producto es 9. Dos raíces reales distintas en x exigen una única u positiva doble, porque dos u reales de distinto signo tendrían producto negativo. Esa u es 3 y el polinomio es (x²−3)². Sí: b=−6.
En una simulación, dos curvas y=x⁴−4x² e y=h se cortan. El recuento pasa de cuatro intersecciones a tres al subir ligeramente la horizontal hasta una altura crítica. ¿Cuál es la altura crítica y dónde se tocan?|Al completar el cuadrado queda (x²−2)²=h+4. Entre −4 y 0 hay dos valores positivos de x², por tanto cuatro cortes. En h=0 uno vale cero y el otro 4. Los puntos son (−2,0), (0,0) y (2,0); en (0,0) la horizontal toca la curva sin cruzarla.
`)
};
