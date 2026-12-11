// Cada fila muestra las opciones que conservan la información de la fila anterior.
function ramas(label, raiz, opciones, elegidas) {
  return { kind:'figure', label, w:480, h:180, draw:({s})=>{
    const figuras=[];
    const nodo=(x,y,n,activo)=>{
      figuras.push(s('circle',{cx:x,cy:y,r:23,fill:activo?'var(--teal)':'var(--card)',stroke:'var(--blue)','stroke-width':3}),
        s('text',{x,y:y+6,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text:String(n)}));
    };
    opciones.forEach((v,i)=>{
      const x=45+i*390/(opciones.length-1);
      figuras.push(s('line',{x1:240,y1:42,x2:x,y2:132,stroke:'var(--blue)','stroke-width':3}));
      nodo(x,132,v,elegidas.includes(v));
    });
    nodo(240,42,raiz,false);
    return figuras;
  }};
}
const numero=(title,prompt,answer,explain,error,why)=>({type:'numeric',title,prompt,answer,tol:0,explain,wrong:[{v:error,why}]});
const elige=(title,prompt,si,no,why,explain,widget)=>({type:'mcq',title,prompt,choices:[{t:si,ok:true},{t:no,why}],explain,widget});
const idea=(title,body)=>({type:'explain',title,body});
const reto=(pregunta,solucion,respuesta)=>({pregunta,solucion,...(respuesta===undefined?{}:{respuesta,tol:0}),variante:respuesta===undefined?'Justificación':'Cálculo'});

const restos={
 id:'restos',icon:'layers',title:'Un árbol hecho de restos',summary:'¿Qué cuentan dos relojes con distinto número de posiciones?',
 steps:[
  elige('Un reloj con cuatro marcas','Al dar vueltas por las marcas 0, 1, 2 y 3, ¿dónde acabas después de 13 pasos desde el cero?','En 1','En 3','Tres son las vueltas completas. Cada una te devuelve al cero.','Cuentas 12 pasos en tres vueltas completas y otro paso hasta la marca 1.'),
  idea('Leer una dirección parcial','El **resto** es lo que sobra tras quitar grupos completos. Escribimos $13≡1$ (mod 4). Dos números son **congruentes módulo 4** si llegan a la misma marca. Saber que alguien está en la marca 1 todavía permite 1, 5, 9, 13… pasos.'),
  elige('Cambiar la resolución','La marca 1 de un reloj de cuatro posiciones se ramifica en un reloj de ocho. ¿Qué marcas del nuevo reloj son posibles?','1 y 5','1 y 4','La marca 4 vuelve al cero en el reloj de cuatro.','Las dos posibilidades se diferencian en 4 y ambas dan resto 1 al dividir por 4.',ramas('La marca 1 módulo 4 se ramifica en 1 y 5 módulo 8.',1,[1,5],[])),
  numero('Reconstruir una lectura','Una ficha deja resto 3 módulo 8. Su lectura módulo 16 es mayor que 8. ¿Qué lectura es?',11,'Las lecturas compatibles son 3 y 3+8. Solo 11 supera 8.',19,'19 tiene el resto correcto módulo 8, pero en un reloj de 16 posiciones se lee como 3.'),
  idea('Por qué se elige un primo','Los relojes con $p,p²,p³$ marcas encajan uno dentro de otro. La letra $p$ representa un **primo**, un entero mayor que 1 divisible únicamente por 1 y por sí mismo. Al pasar de un reloj al siguiente, cada marca tiene exactamente $p$ continuaciones.')
 ],recap:['Reducir una lectura fina módulo una potencia menor recupera la lectura anterior.'],examen:[
  reto('Un sensor conoce la marca 2 módulo 9. ¿Cuántas marcas distintas en un reloj de 27 posiciones son compatibles?', 'Son 2, 11 y 20. Hay tres posibilidades.',3),
  reto('Una máquina registra 5 módulo 8 y 14 módulo 16 para una misma posición. ¿Pueden ser correctos ambos registros?','14 deja resto 6 módulo 8. Los registros son incompatibles.')
 ]};
const distancia={
 id:'distancia',icon:'layers',title:'Una distancia que cuenta factores',summary:'¿Por qué pueden estar más cerca 1 y 33 que 1 y 3?',
 steps:[
  elige('Reconocer más coincidencias','¿Qué pareja sigue en la misma marca cuando el reloj pasa de 2 a 4 y después a 8 posiciones?','1 y 33','1 y 3','1 y 3 coinciden en el reloj de 2 marcas, pero se separan en el de 4.','33−1=32 es divisible por 2, 4 y 8.'),
  idea('Medir la divisibilidad','Para un entero no nulo $m$, la **valoración** $v_p(m)$ cuenta cuántas veces puedes dividirlo por $p$ antes de dejar de obtener enteros. Con $p=2$, sigue $24→12→6→3$. Hay tres divisiones, así que $v_2(24)=3$.'),
  numero('Contar los factores de una fracción','¿Cuánto vale la valoración en base 3 del número 18/27?',-1,'Para a/b se restan las valoraciones de a y b. En 18 hay dos factores 3 y en 27 hay tres. También puedes simplificar a 2/3.',1,'El factor que queda al simplificar está en el denominador y aporta −1.'),
  idea('De la cuenta a la distancia','Para puntos distintos $a,b$, la distancia es $d_p(a,b)=p^{-v_p(a-b)}$. La diferencia indica los relojes en que coinciden. El exponente negativo hace que más coincidencias den menor distancia. Si los puntos son iguales, su distancia es cero.'),
  numero('Dos direcciones en base cinco','¿Cuál es la distancia 5-ádica entre 9 y 134?',0.008,'134−9=125=5³. La distancia es 5 elevado a −3, es decir, 1/125.',125,'125 es la separación en la recta ordinaria. Aquí hay tres niveles de coincidencia.'),
  idea('Triángulos con una regla más fuerte','Si a y b coinciden módulo 8 y b y c también, entonces a y c coinciden módulo 8. Por eso $d_p(a,c)≤\\max(d_p(a,b),d_p(b,c))$. Esta **desigualdad ultramétrica** permite acotar una distancia aunque desconozcas los números exactos.')
 ],recap:['La valoración cuenta factores y la distancia convierte esa cuenta en cercanía.'],examen:[
  reto('Dos señales enteras difieren en 72. ¿Cuál es la distancia 2-ádica entre ellas?','72=8·9 tiene tres factores 2. La distancia es 1/8.',0.125),
  reto('En distancia 3-ádica, Ana está a 1/9 de Bea y Bea a 1/27 de Ciro. ¿Qué distancia separa a Ana y Ciro? Justifica que es exacta.','Ana y Bea coinciden módulo 9 y difieren módulo 27. Bea y Ciro coinciden módulo 27. Ana y Ciro coinciden módulo 9 y difieren módulo 27, luego su distancia es 1/9.')
 ]};
const cifras={
 id:'cifras',icon:'layers',title:'Cifras, precisión y enteros p-ádicos',summary:'Leer una cifra nueva sin destruir las que ya conoces.',
 steps:[
  elige('Elegir la continuación','Sabes que un número deja resto 2 módulo 3 y resto 5 módulo 9. ¿Cuál de estas marcas módulo 27 conserva ambas lecturas?','23','11','11 deja resto 2 módulo 9, mientras que la segunda lectura exige 5.','23=5+2·9. Observa que conocer la segunda lectura ya fijaba la primera.',ramas('Extensiones de 5 módulo 9 a las marcas 5, 14 y 23 módulo 27.',5,[5,14,23],[])),
  idea('Dar nombre a cada cifra','Un entero 3-ádico se describe con una lectura compatible por cada reloj 3, 9, 27… Las cifras $a_0,a_1,a_2$ son los coeficientes de $1,3,9$. Para las marcas 2, 5, 23, empieza por 2. De 2 a 5 añades una vez 3. De 5 a 23 añades dos veces 9. Las primeras cifras son 2, 1, 2, en orden de menor a mayor potencia.'),
  numero('Predecir una cifra','Una lectura pasa de 6 módulo 8 a 14 módulo 16. ¿Qué coeficiente de 8 se acaba de conocer?',1,'El incremento es 14−6=8. Para obtenerlo hace falta una vez 8.',8,'8 es el peso de la posición. Se pregunta cuántas veces se añade.'),
  numero('Operar con precisión limitada','Dos enteros dejan restos 7 y 8 módulo 9. ¿Qué marca módulo 9 tendrá su producto?',2,'7·8=56 y 56=6·9+2. Añadir múltiplos de 9 a los factores solo altera el producto en múltiplos de 9.',56,'Un reloj de nueve posiciones solo muestra las marcas del 0 al 8.'),
  idea('Una lectura para cada potencia','Escribimos $\\mathbb Z_p$ para el conjunto de todos esos registros infinitos compatibles. Incluso −1 tiene uno. Módulo 2 su marca es 1, módulo 4 es 3, módulo 8 es 7, y en cada paso la suma de su marca y 1 vuelve al cero.'),
  idea('La precisión de una señal amplificada','Un registro solo dice que x deja resto 4 módulo 9. Por tanto x=4+9k para un entero 3-ádico k desconocido. Una salida que vale 3x se escribe 12+27k. Aunque x solo se conoce módulo 9, la salida ya tiene una lectura determinada módulo 27.'),
  numero('Poner a prueba la cifra siguiente','Dos entradas compatibles son 4 y 13. Sus salidas 3x son 12 y 39. ¿Cuánto difieren esas salidas?',27,'La diferencia vale 27. Por eso coinciden módulo 27 y discrepan módulo 81.',9,'Las entradas distan 9 en la resta ordinaria. La salida triplica cada entrada.'),
  idea('Recuperar precisión al revés','Si una lectura de 3x vale 12 módulo 27, escribe 3x=12+27k. Al dividir la igualdad por 3 queda x=4+9k. Recuperas x módulo 9 y pierdes una cifra de precisión respecto al registro de salida.')
 ],recap:['Un conjunto finito de cifras describe una clase entera de posibilidades.'],examen:[
  reto('Un sensor 5-ádico registra y=25x+7 para una entrada entera 5-ádica x. El registro da y≡82 módulo 625. ¿Cuál es la mayor potencia de 5 que puede servir de módulo para determinar una única marca de x con esos datos?', 'De 25x+7=82+625k sale x=3+25k. Todas las entradas coinciden módulo 25. Tanto 3 como 28 explican el registro y sus marcas son distintas módulo 125. El módulo máximo garantizado es 25.',25),
  reto('Un contador 5-ádico muestra 3 módulo 5 y 18 módulo 25. ¿Qué cifra ocupa la posición de peso 5?','18−3=15, que equivale a tres veces 5.',3),
  reto('Una caja conserva únicamente las marcas 4 y 7 módulo 9 de dos factores. ¿Se puede deducir la marca del producto módulo 27?','No. Los factores 4 y 7 dan marca 1 módulo 27. Los factores 13 y 7 conservan las marcas iniciales y dan marca 10.')
 ]};
const limites={
 id:'limites',icon:'layers',title:'Cómo converge una suma que parece crecer',summary:'Seguir una suma en varios relojes a la vez.',
 steps:[
  elige('Un marcador que se queda quieto','Las sumas parciales 1, 3, 7, 15, 31… añaden cada vez una potencia mayor de 2. ¿Qué ocurre en un reloj de ocho marcas desde el 7?','La lectura permanece en 7','La lectura salta cada vez más lejos','Cada nuevo sumando es múltiplo de 8 y da un número entero de vueltas.','Desde 7 solo añadimos 8, 16, 32…'),
  idea('Seguir el error','Tras sumar desde 1 hasta $2^{n-1}$, el total es $S_n=2^n-1$. Para comparar con −1, resta: $S_n-(-1)=2^n$. La distancia 2-ádica al candidato es $2^{-n}$. Se hace tan pequeña como quieras. Por eso el límite 2-ádico de estas sumas es −1.'),
  numero('Una precisión objetivo','¿Cuántos términos, como mínimo, necesita la suma 1+2+4+… para que su distancia 2-ádica a −1 sea como máximo 1/32?',5,'Con cinco términos se llega a 31. El error es 32 y su tamaño 2-ádico es 1/32.',6,'Con seis términos el error también cumple la condición. Se pide el primer momento en que se cumple.'),
  idea('Completar los racionales','Una sucesión es **de Cauchy** si, para cualquier precisión elegida, todos sus términos suficientemente tardíos están así de cerca unos de otros. Al completar los racionales con esta distancia obtenemos $\\mathbb Q_p$. Dentro están los enteros p-ádicos y también fracciones como $1/p$, cuyo tamaño p-ádico es $p$.'),
  elige('Dos pruebas de convergencia','Alguien propone que la sucesión 1, 2, 1, 2… converge en los números 3-ádicos. ¿Qué comprobación decide la cuestión?','Las lecturas módulo 3 siguen alternando','Todos los términos tienen tamaño 3-ádico 1','Tener el mismo tamaño solo describe la distancia al cero. No mide la distancia entre dos términos.','Dos términos vecinos están a distancia 1. La sucesión nunca alcanza una precisión de 1/3 entre todos sus términos tardíos.')
 ],recap:['La estabilización en cada precisión permite reconocer una convergencia p-ádica.'],examen:[
  reto('En base 3, una sucesión tiene término 3ⁿ+4. ¿Cuál es su límite 3-ádico?','Su diferencia con 4 es 3ⁿ y la distancia es 3 elevado a −n.',4),
  reto('Marta suma 2+6+18+54+… y obtiene −1 en los números 3-ádicos. ¿Cómo puede comprobar su afirmación?','La suma de los primeros n términos es 3ⁿ−1. Su diferencia con −1 tiene norma 3 elevado a −n, que tiende a cero.')
 ]};
const raices={
 id:'raices',icon:'layers',title:'Construir una raíz cifra a cifra',summary:'Cuándo se puede pasar de una raíz aproximada a otra más precisa.',
 steps:[
  elige('Una raíz en un reloj','Se busca una marca cuyo cuadrado deje resto 2 al dividir por 7. ¿Cuál sirve?','3','2','2² deja resto 4. La marca buscada debe dar 2 después de elevarla al cuadrado.','3²=9=7+2. Hemos encontrado una raíz módulo 7.'),
  idea('Ganar una cifra','Para mejorar la raíz 3 a precisión 49, ensaya $x=3+7t$ con $t$ entre 0 y 6. Al desarrollar sale $x²-2=7+42t+49t²$. Para que este error sea divisible por 49, basta que $1+6t$ sea divisible por 7. Sirve $t=1$.'),
  numero('Comprobar el resultado','¿Qué marca entre 0 y 48 deja resto 3 módulo 7 y tiene cuadrado congruente con 2 módulo 49?',10,'La nueva marca es 3+7=10. Su cuadrado es 100=2+2·49.',3,'El cuadrado de 3 difiere de 2 en 7. La nueva precisión pedía un múltiplo de 49.'),
  idea('La condición de Hensel','Para un polinomio $f$ con coeficientes enteros, una raíz $a$ módulo $p$ tiene una continuación única en su rama si $f\'(a)$ no es múltiplo de $p$. Aquí $f\'$ es la derivada, el coeficiente del cambio de primer orden. En $x²-2$ es $2x$, y en 3 vale 6, invertible módulo 7. La misma condición resuelve una cifra en cada nivel y construye una raíz en los enteros 7-ádicos.'),
  elige('Cuando falla la condición','La marca 0 resuelve x²≡0 módulo 3. ¿Cuántas continuaciones tiene módulo 9?','Tres','Una','Comprueba por separado 0², 3² y 6². Son múltiplos de 9.','La derivada en cero vale cero. En esta rama funcionan 0, 3 y 6. Si la condición de unicidad falla, hay que comprobar las opciones.'),
  numero('Una rama que se cierra','¿Cuántas marcas módulo 9 tienen cuadrado congruente con 3?',0,'Una solución tendría que ser múltiplo de 3. Su cuadrado sería múltiplo de 9, con resto cero en lugar de tres.',3,'Hay tres candidatos que bajan a cero módulo 3, pero ninguno supera la comprobación a precisión 9.')
 ],recap:['Una raíz simple módulo p determina una cadena compatible de raíces de precisión creciente.'],examen:[
  reto('Un dispositivo pide una marca entre 0 y 24 cuyo cuadrado termine en 6 módulo 25 y cuya lectura módulo 5 sea 1. ¿Qué marca abre el dispositivo?','Las opciones son 1, 6, 11, 16 y 21. Solo 16 funciona: 256 deja resto 6 módulo 25.',16),
  reto('Pablo encuentra que 1²≡1 módulo 2. Afirma que la marca 1 tiene una única continuación cuyo cuadrado vale 1 módulo 4. ¿Qué concluirías?','Las marcas 1 y 3 son impares y ambas tienen cuadrado 1 módulo 4. La derivada de x²−1 en 1 es 2, así que no cumple la condición de raíz simple módulo 2.')
 ]};

export default {
  standalone:true, stage:"Especializaciones",
 id:'numeros-p-adicos',subject:'math',level:'Avanzado',cover:'primes',
 title:'Números p-ádicos',tagline:'Restos, distancias y raíces que se construyen cifra a cifra.',
 description:'¿Pueden 1 y 33 estar más cerca que 1 y 3? Empieza dando vueltas en un reloj. Después trabajarás con exponentes, fracciones, límites y una ecuación cuya solución aparece una cifra cada vez.',
 chapters:[{title:'De los relojes a una nueva distancia',lessons:[restos,distancia,cifras]},{title:'Límites y ecuaciones',lessons:[limites,raices]}]
};
