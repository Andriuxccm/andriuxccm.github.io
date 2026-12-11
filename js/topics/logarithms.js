import { machine } from '../courses/_figs.js';

const r = String.raw;
const n = (title, prompt, answer, hint, explain, extra = {}) => ({ type: 'numeric', title, prompt, answer, hint, explain, ...extra });
const e = (title, body) => ({ type: 'explain', title, body });
const q = (title, prompt, right, wrong, why, explain) => ({ type: 'mcq', title, prompt, choices: [{t:right,ok:true},{t:wrong,why}], explain });
const lesson = (id, title, summary, steps, recap) => ({ id, title, summary, steps, recap, icon: 'layers' });

export function logarithms(original) {
  const [powers,definition,calculate,one,product,combine,graph,time,missing,quake] = original.steps;
  const rule = r`$\log_b y=x$ significa $b^x=y$: $b$ es la base, $y$ el argumento y $x$ el exponente que buscamos.`;
  return [
    lesson('inicio','De duplicar a contar duplicaciones','Lee un logaritmo a partir de una máquina.',[
      n('Cuenta los saltos','Empiezas con una ficha. ¿Cuántas duplicaciones hacen falta para llegar a ocho?',3,'Dibuja los grupos desde una ficha y cuenta las flechas.','Los grupos son 1, 2, 4 y 8. Entre cuatro grupos hay tres saltos.',{widget:machine(['×2','×2','×2'],{input:'1',output:'8',mids:['2','4']}),wrong:[{v:4,why:'Has contado los cuatro grupos. El primero ya estaba ahí. Cuenta los saltos.'}]}),
      {type:'interactive', title:'Comprueba con fichas',prompt:'Mueve el control hasta tener ocho fichas. Cada paso duplica el grupo.',
        widget:{kind:'graph',xmin:0,xmax:9,ymin:0,ymax:4,axes:false,height:185,
          params:{n:{min:0,max:4,value:0,step:1,label:'Duplicaciones',color:'blue'}},
          extra:({p,s,plot})=>Array.from({length:2**p.n},(_,i)=>s('circle',{cx:plot.X(1+i%8),cy:plot.Y(2.5-Math.floor(i/8)),r:9,fill:'var(--blue)'})),
          readout:p=>p.n+' duplicaciones · '+(2**p.n)+' fichas',goal:p=>p.n===3,solution:{n:3},hint:'Empieza en una ficha y duplica tres veces.'},
        explain:'Partes de 1. Los tres movimientos producen 2, 4 y 8 fichas.'},
      definition,powers,calculate], [rule]),
    lesson('valores','Cero, fracciones y raíces','Decide si el resultado puede ser cero, negativo o fraccionario.',[
      one,n('Camina hacia atrás',r`¿Cuánto vale $\log_2(1/8)$?`,-3,'Desde 1, divide por 2 en cada paso.',r`Tres pasos hacia atrás dan $2^{-3}=1/8$.`),
      n('Medio exponente',r`¿Cuánto vale $\log_9 3$?`,0.5,r`¿Qué raíz de 9 da 3?`,r`$9^{1/2}=\sqrt 9=3$.`),
      q('¿Se puede calcular?',r`¿Existe $\log_2(0)$ en los números reales?`,'No','Sí, vale 0',r`$2^0=1$, y ninguna potencia real de 2 vale cero.`,r`El argumento debe ser positivo. La base también debe ser positiva y distinta de 1.`)], [r`Un argumento positivo menor que 1 da un exponente negativo si la base es mayor que 1.`]),
    lesson('graficas','Leer la gráfica inversa','Intercambia coordenadas y comprueba la lectura.',[
      graph,n('Intercambia las coordenadas',r`La exponencial pasa por $(4,16)$. En la gráfica de su inversa, ¿cuál es la altura para la entrada 16?`,4,'La salida de una función inversa recupera la entrada original.',r`El punto $(4,16)$ se convierte en $(16,4)$.`),
      q('Una base entre cero y uno',r`Al aumentar $x$ de 1 a 4, ¿cómo cambia $\log_{1/2} x$?`,'Disminuye','Aumenta',r`$(1/2)^0=1$ y $(1/2)^{-2}=4$. El exponente baja.`,r`Para producir un resultado mayor con esa base necesitas un exponente menor.`)], [r`Las gráficas inversas intercambian entrada y salida.`]),
    lesson('propiedades','Productos, cocientes y potencias','Elige la propiedad y reconoce una aplicación incorrecta.',[
      product,combine,n('Divide dentro del logaritmo',r`Calcula $\log_3(81/9)$.`,2,'Puedes dividir primero o restar exponentes.',r`$81/9=9$ y $3^2=9$. También puedes restar $4-2=2$.`),
      n('Una potencia dentro del argumento',r`Calcula $\log_2(8^2)$.`,6,r`Escribe 8 como potencia de 2.`,r`$(2^3)^2=2^6$. El exponente 2 del argumento multiplica al logaritmo de 8.`),
      e('De dónde salen las tres propiedades',r`Fija una base $b>0$, $b\ne1$, y dos números positivos $A$ y $B$. Llama $u=\log_b A$ y $v=\log_b B$ a sus exponentes. Como $A=b^u$ y $B=b^v$, su producto es $b^{u+v}$, su cociente es $b^{u-v}$ y $A^n=b^{nu}$. Al preguntar por el exponente en cada caso obtienes:
      
$\log_b(AB)=\log_b A+\log_b B$

$\log_b(A/B)=\log_b A-\log_b B$

$\log_b(A^n)=n\log_b A$.

El último resultado sirve para todo exponente real $n$ cuando $A>0$.`),
      q('Deshacer varias operaciones',r`Para $x,y>0$, ¿cómo se desarrolla $\log_b(x^3/\sqrt y)$?`,r`$3\log_b x-\tfrac12\log_b y$`,r`$3\log_b x-2\log_b y$`,'Una raíz cuadrada corresponde a elevar a un medio.',r`Separa numerador y denominador mediante una resta. El exponente 3 multiplica al primer logaritmo y el exponente 1/2 al segundo.`),
      n('Reconstruir el argumento',r`Para $x>0$, $2\log_{10}x-\log_{10}4=0$. ¿Cuánto vale $x$?`,2,'Un logaritmo de base diez vale cero cuando su argumento vale uno.',r`Lleva el 2 al exponente y combina la resta: $\log_{10}(x^2/4)=0$. Queda $x^2/4=1$. La única raíz positiva es 2.`),
      q('Una regla falsa',r`¿Es siempre cierto que $\log(a+b)=\log a+\log b$?`,'No','Sí','La regla de la suma de logaritmos corresponde al producto de los argumentos.',r`Prueba en base 2 con $a=b=1$. A la izquierda sale 1 y a la derecha 0.`)], [r`Los productos se convierten en sumas y los cocientes en restas para argumentos positivos de la misma base.`]),
    lesson('ecuaciones','Encontrar la incógnita','Distingue base, argumento y exponente; comprueba el dominio.',[
      n('Falta el argumento',r`Si $\log_3 x=4$, ¿cuánto vale $x$?`,81,'Pasa a forma de potencia.',r`$x=3^4=81$.`),
      n('Falta la base',r`Si $\log_b 16=2$, ¿cuánto vale la base $b$?`,4,'Busca una base positiva cuyo cuadrado sea 16.',r`$b^2=16$. Solo 4 es una base válida.`),
      n('Comprueba los candidatos',r`Resuelve $\log_2 x+\log_2(x-2)=3$.`,4,'Exige que ambos argumentos sean positivos y convierte la suma en un producto.',r`El dominio exige $x>2$. De $x(x-2)=8$ salen $4$ y $-2$; solo 4 sirve. Comprueba: $2+1=3$.`),
      q('Sentido de la desigualdad',r`Para $x>0$, ¿cuándo se cumple $\log_{1/2}x>1$?`,r`$0<x<1/2$`,r`$x>1/2$`,'Esta base produce una función decreciente.',r`En $x=1/2$ el resultado es 1. Para que el resultado aumente, el argumento debe disminuir.`)], [rule]),
    lesson('aproximacion','Estimar y cambiar de base','Acota el resultado antes de usar una calculadora.',[
      n('Acota el exponente',r`Entre dos enteros consecutivos está $\log_2 20$. ¿Cuál es el menor?`,4,r`Compara 20 con $2^4$ y $2^5$.`,r`$16<20<32$, así que $4<\log_2 20<5$.`),
      e('Dos teclas, una pregunta',r`La tecla **ln** calcula el logaritmo natural (base $e$, aproximadamente 2,718). La tecla **log** de muchas calculadoras usa base 10. Para otra base, $\log_b y=\ln(y)/\ln(b)$. Arriba va el argumento y abajo la base. Sale el mismo cociente si usas logaritmos decimales en ambos lugares.`),
      n('Comprueba la estimación',r`Usa $\ln 20\approx2{,}996$ y $\ln 2\approx0{,}693$. Redondea $\log_2 20$ a dos decimales.`,4.32,'Divide 2,996 entre 0,693.',r`El cociente es aproximadamente 4,32. Está entre 4 y 5, como predecían las potencias.`)], [r`Usa la misma base en numerador y denominador en la fórmula de cambio de base.`]),
    lesson('modelos','Del enunciado a la ecuación','Separa el número de periodos del tiempo transcurrido.',[
      time,n('Periodos de tres horas','Un contador empieza en 200 y se duplica cada tres horas. ¿Cuántas horas tarda en llegar a 1600?',9,'Divide 1600 entre 200. Cuenta las duplicaciones y convierte los periodos en horas.','El factor total es 8. Tres duplicaciones de tres horas suman nueve horas.',{unit:'horas',wrong:[{v:3,why:'Tres es el número de duplicaciones. Cada una dura tres horas.'}]}),
      missing,quake], ['El factor total es el cociente entre los valores final e inicial.']),
    lesson('dominio','Dónde existe una expresión','Reconstruye el dominio antes y después de transformar una expresión.',[
      q('Una entrada negativa',r`Un programa calcula $\ln(x^2)$. Le das $x=-3$. ¿Puede devolver un número real?`,'Sí, recibe 9 como argumento','No, x tiene signo negativo','Comprueba el signo después de elevar al cuadrado.',r`El argumento es el número dentro del logaritmo. Aquí vale 9. El único valor excluido es $x=0$.`),
      e('Por qué aparece un valor absoluto',r`Para $x\ne0$, su distancia a cero es $|x|>0$. Como $x^2=|x|^2$, se obtiene $\ln(x^2)=2\ln|x|$. Si se escribiera $2\ln x$, se perderían todas las entradas negativas del dominio original.`),
      q('Dos condiciones simultáneas',r`¿Dónde existe $\ln(x-2)+\ln(5-x)$?`,r`$2<x<5$`,r`$x>2$ o $x<5$`,'Para poder sumar hacen falta los dos valores a la vez.',r`El primer argumento exige $x>2$. El segundo exige $x<5$. Conserva la intersección. En los extremos uno de los argumentos es cero.`),
      q('Una división dentro',r`¿Dónde existe $\ln((x-2)/(x+1))$?`,r`$x<-1$ o $x>2$`,r`Solo para $x>2$`,'Un cociente entre dos negativos también es positivo.',r`Los puntos críticos son −1 y 2. A la izquierda de −1 ambos factores son negativos. Entre −1 y 2 tienen signos opuestos. A la derecha de 2 son positivos. Ninguno de los dos extremos sirve.`),
      n('Una división fuera',r`Para $1/\ln(x-2)$ ya sabes que $x>2$. ¿Qué otro valor de $x$ debes excluir?`,3,'Averigua cuándo el denominador vale cero.',r`$\ln(x-2)=0$ exige $x-2=1$. En $x=3$ el logaritmo existe, pero dividir por él sería dividir por cero.`)
    ],['Examina el argumento de cada logaritmo y todos los denominadores en la expresión inicial.']),
    lesson('graficas-transformadas','Mover y reconstruir una curva','Interpreta el borde del dominio, el corte con el eje y el desplazamiento.',[
      q('Mover la entrada',r`Un sensor transforma una entrada $x$ en $y=\log_2(x-3)$. ¿Puede representar $x=2$?`,'No','Sí, porque 2 es positivo','El sensor introduce x−3 dentro del logaritmo.',r`La entrada transformada valdría −1. El gráfico empieza a la derecha de 3.`),
      {type:'interactive',title:'Desplaza el borde',prompt:'La línea discontinua marca la asíntota vertical. Desplaza la curva hasta que el punto azul corte el eje horizontal en x=5.',
       widget:{kind:'graph',xmin:-3,xmax:9,ymin:-4,ymax:4,grid:1,
        params:{h:{min:-2,max:6,step:1,value:0,label:'Desplazamiento horizontal'}},
        curves:[{param:{t0:-4,t1:4,x:(t,p)=>p.h+2**t,y:t=>t},color:'blue'},{param:{t0:-4,t1:4,x:(t,p)=>p.h,y:t=>t},dash:true,color:'coral'}],
        points:[{x:p=>p.h+1,y:()=>0,label:'Corte'}],goal:p=>p.h===4,solution:{h:4},hint:'La potencia de 2 que vale 1 tiene exponente cero.'},
       explain:r`En $y=\log_2(x-h)$ el corte exige $x-h=1$. Si $x=5$, entonces $h=4$. La recta $x=4$ es una asíntota: la curva se acerca a ella mientras desciende.`},
      e('Separar altura y desplazamiento',r`En $y=k+\log_b(x-h)$, $h$ determina el borde $x=h$ y $k$ determina la altura cuando $x=h+1$. En efecto, el argumento vale 1 y su logaritmo vale 0. La base $b$ determina cuánto debe multiplicarse el argumento para que la altura aumente una unidad.`),
      n('Recupera la base',r`La curva $y=1+\log_b(x-2)$ pasa por $(6,3)$. ¿Cuánto vale $b$?`,2,'Sustituye las coordenadas del punto y aísla el logaritmo.',r`$3=1+\log_b4$ da $b^2=4$. De las dos raíces solo 2 es una base válida.`),
      q('Pendiente visual',r`Al acercarte a $x=2$ desde la derecha en $y=\log_{1/2}(x-2)$, ¿hacia dónde va la altura?`,'Sube sin límite','Baja sin límite','Observa las potencias positivas de 1/2. Sus valores se acercan a cero.',r`Con $x-2=1/2,1/4,1/8$ las alturas son 1, 2 y 3. Cuanto más cerca de cero queda el argumento, mayor resulta la altura.`)
    ],['El argumento determina el dominio. La base determina el sentido de crecimiento.']),
    lesson('ecuaciones-compuestas','Ecuaciones con varias apariciones','Decide cuándo combinar, igualar argumentos o introducir otra incógnita.',[
      q('Cuándo igualar argumentos',r`Si $\log_3 U=\log_3 V$ con ambos argumentos positivos, ¿pueden ser distintos $U$ y $V$?`,'No','Sí','Eleva 3 al mismo exponente en los dos miembros.',r`Una misma potencia de 3 tiene un único valor. Por eso $U=V$.`),
      n('Dos bases diferentes',r`Resuelve $\log_2 x+\log_4 x=6$.`,16,'Escribe 4 como 2 al cuadrado.',r`Si $t=\log_2 x$, entonces $\log_4 x=t/2$. Así $3t/2=6$, luego $t=4$ y $x=16$. Comprueba que $4+2=6$.`),
      e('Dos soluciones posibles',r`En $(\log_2 x)^2-3\log_2 x+2=0$ se repite el mismo número. Llámalo $t$. Factoriza $t^2-3t+2=(t-1)(t-2)$. Los valores de $t$ son 1 y 2. Recupera la incógnita inicial con $x=2^t$, que da 2 y 4. Ambas entradas son positivas.`),
      n('Recupera la incógnita',r`Las dos soluciones de $(\log_3 x)^2=4$ son positivas. ¿Cuánto vale su producto?`,1,'Considera tanto el exponente positivo como el negativo.',r`Los exponentes son 2 y −2. Las entradas son 9 y 1/9. Su producto es 1.`),
      q('Detecta una ecuación imposible',r`¿Tiene solución real $\log_2(x-1)=\log_2(x+1)$?`,'Ninguna','Todos los valores mayores que 1','Que existan ambos miembros no asegura que sean iguales.',r`El dominio común exige $x>1$. La igualdad exigiría además $x-1=x+1$, imposible.`)
    ],['Conserva las restricciones durante todo el cálculo y vuelve a la incógnita original.']),
    lesson('inecuaciones','Resolver desigualdades logarítmicas','Interseca la comparación de argumentos con el dominio.',[
      q('Ordena dos lecturas',r`¿Cuál es mayor, $\log_{1/2}(1/8)$ o $\log_{1/2}(1/4)$?`,'La primera','La segunda','Al elevar 1/2 a exponentes mayores se obtienen valores menores.',r`Son 3 y 2. Esta base invierte el orden entre argumentos positivos y exponentes.`),
      e('Una frontera que viene del dominio',r`Para resolver $\log_2(x-1)\le2$, exige primero $x-1>0$. Como 2 es una base creciente, compara $x-1\le2^2=4$. Juntas, las dos condiciones dan $1<x\le5$. En 5 hay igualdad. En 1 el logaritmo carece de valor real.`),
      q('Cambia la base',r`¿Qué valores satisfacen $\log_{1/2}(x-1)\ge2$?`,r`$1<x\le5/4$`,r`$x\ge5/4$`,'Con base menor que uno, una altura mayor corresponde a un argumento menor.',r`La comparación se convierte en $0<x-1\le(1/2)^2=1/4$. Suma 1 en ambos extremos.`),
      n('Cuenta las entradas',r`¿Cuántos enteros positivos cumplen $\log_3(2x-1)<2$?`,4,'Combina el dominio con una frontera estricta.',r`$0<2x-1<9$ equivale a $1/2<x<5$. Los enteros son 1, 2, 3 y 4.`),
      q('Dos expresiones variables',r`Resuelve $\log_{1/3}(x+1)<\log_{1/3}(5-x)$.`,r`$2<x<5$`,r`$x>2$`,'Falta comprobar que el segundo argumento siga siendo positivo.',r`El dominio es $-1<x<5$. La base decreciente exige $x+1>5-x$, es decir, $x>2$. Interseca ambas condiciones.`)
    ],['El sentido de la desigualdad cambia al comparar argumentos si la base está entre 0 y 1.']),
    lesson('parametros','Cuántas soluciones hay cuando cambia un dato','Separa la incógnita de un parámetro y estudia los casos límite.',[
      q('¿Qué buscas?',r`Para cada número real $k$ se quiere resolver $\log_2(x-1)=k$. ¿Puede algún valor de $k$ dejar la ecuación sin solución?`,'No, cada k tiene una','Sí, cualquier k negativo','Un exponente negativo da una potencia positiva menor que uno.',r`Se obtiene $x=1+2^k$, siempre mayor que 1. Aquí k es un parámetro: se fija primero y después se busca x.`),
      e('Un cambio en el número de respuestas',r`Considera $\log_2(x^2+1)=k$. Al pasar a potencias resulta $x^2=2^k-1$. Si $k<0$, el miembro derecho es negativo y ningún cuadrado real lo alcanza. Si $k=0$, solo sirve $x=0$. Si $k>0$, aparecen dos raíces opuestas. El argumento inicial siempre es positivo.`),
      n('Un caso intermedio',r`En $\log_3((x-4)^2+2)=k$, ¿qué valor de $x$ es la única solución cuando $3^k=2$?`,4,'Localiza dónde alcanza el mínimo el argumento.',r`La igualdad obliga a $(x-4)^2=0$. Sucede únicamente en $x=4$.`),
      q('El dato que falta',r`Conoces un punto $(1,0)$ de la curva $y=\log_b x$. ¿Determina eso el valor de $b$?`,'No','Sí, la base es 1','Toda base admisible elevada a cero vale 1. La base 1 está excluida.',r`Todas estas curvas pasan por (1,0). Un segundo punto como (9,2) sí distingue la base: debe cumplirse $b^2=9$, luego $b=3$.`),
      q('Una base con parámetro',r`En $\log_{k-2}9=2$, ¿qué valor del parámetro funciona?`,'Solo 5','5 y −1','Comprueba la base en −1. Allí k−2 vale −3.',r`De $(k-2)^2=9$ salen $k=5$ o $k=-1$. Hay que exigir $k-2>0$ y $k-2\ne1$. Solo queda 5.`)
    ],['Para contar soluciones, estudia el rango del argumento, los casos frontera y las restricciones sobre la base.']),
    lesson('reto','Aplicaciones de los logaritmos','Elige un modelo y comprueba si los datos bastan.',[
      n('La segunda lectura','Un archivo duplica su tamaño a intervalos regulares. A las 10:00 ocupa 12 MB y a las 16:00 ocupa 96 MB. ¿Cuántas horas dura cada intervalo?',2,'Compara los dos tamaños y la duración entre las lecturas.','El tamaño se multiplica por 8 en seis horas. Hay tres duplicaciones, de dos horas cada una.',{unit:'horas'}),
      n('Queda una fracción','La intensidad de una luz se reduce a la mitad con cada filtro. ¿Cuántos filtros dejan pasar el 6,25 % de la intensidad inicial?',4,'Convierte el porcentaje en una fracción de la intensidad inicial.',r`$0{,}0625=1/16=(1/2)^4$. Cuatro filtros dejan pasar esa fracción.`),
      q('Dos explicaciones posibles','Una señal llega a 64 unidades en seis horas. ¿Basta para saber cada cuánto se duplica si desconoces el valor inicial?','No, hay varias posibilidades','Sí, se duplica cada hora','Eso encajaría si hubiese empezado en 1. El enunciado no fija ese dato.','Desde 1 hacen falta seis duplicaciones de una hora. Desde 8 hacen falta tres de dos horas. Ambas historias encajan.')], ['Antes de elegir una operación, comprueba qué sabes del inicio, el final y el tiempo.']),
  ];
}
