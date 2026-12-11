const question = (title, prompt, right, wrong, why, explain) => ({
  type:'mcq', title, prompt, choices:[{t:right,ok:true},{t:wrong,why}], explain
});
const note = (title,body,widget) => ({type:'explain',title,body,widget});
const number = (title,prompt,answer,explain) => ({type:'numeric',title,prompt,answer,explain});
const lesson = (id,title,summary,steps,recap) => ({id,title,summary,steps,recap:[recap],icon:'layers'});
function diagram(label, nodes, edges) {
  return {kind:'figure',w:440,h:170,label,draw:({s})=>[
    ...edges.map(([a,b])=>s('line',{x1:nodes[a][0],y1:nodes[a][1],x2:nodes[b][0],y2:nodes[b][1],stroke:'var(--teal)','stroke-width':3})),
    ...nodes.flatMap(([x,y,name],i)=>[
      s('rect',{x:x-53,y:y-14,width:106,height:28,rx:9,fill:'var(--card)',stroke:i===0?'var(--coral)':'var(--blue)','stroke-width':2}),
      s('text',{x,y:y+5,'text-anchor':'middle',fill:'var(--ink)','font-size':15,text:name})
    ])
  ]};
}
const tower=diagram('Cuerpos contenidos unos en otros: cada línea indica una inclusión hacia arriba.',[[220,25,'ℚ(√2,√3)'],[75,85,'ℚ(√2)'],[220,85,'ℚ(√6)'],[365,85,'ℚ(√3)'],[220,145,'ℚ']],[[0,1],[0,2],[0,3],[1,4],[2,4],[3,4]]);
const cubic=diagram('Las tres raíces de x³−2 en el plano complejo forman un triángulo. La primera es real.',[[340,85,'α'],[120,28,'ωα'],[120,142,'ω²α']],[[0,1],[1,2],[2,0]]);
const exam=(leccion,pregunta,solucion,respuesta)=>({leccion,pregunta,solucion,respuesta,variante:respuesta===undefined?'Justificación':'Cálculo'});

export default {
  id:'teoria-galois',title:'Cuerpos y teoría de Galois',stage:'Especializaciones',standalone:true,subject:'math',level:'Avanzado',cover:'groups',
  tagline:'De cambiar el signo de una raíz a descubrir las simetrías de una ecuación.',
  description:'Si dos números resuelven la misma ecuación, ¿en qué cálculos puedes intercambiarlos? Empieza con cuadrados y fracciones. Para el último capítulo ayuda saber representar números complejos en el plano.',
  chapters:[{title:'Agrandar el mundo de los números',lessons:[
    lesson('adjuntar','Una raíz que falta','Construye un cuerpo donde se pueda resolver x²=2.',[
      question('Un cuadrado de área 2','¿Qué longitud tiene su lado positivo?','√2','1','Un cuadrado de lado 1 tiene área 1.','El lado es el número positivo cuyo cuadrado es 2. La ecuación x²=2 admite además la solución negativa.'),
      note('Qué es un cuerpo','Un cuerpo es un sistema donde puedes sumar, restar, multiplicar y dividir por elementos distintos de cero con las reglas habituales. Las fracciones forman el cuerpo ℚ de los racionales. El número √2 queda fuera: si a/b en forma irreducible cumpliera a²=2b², a sería par y, al sustituir a=2k, también b sería par.'),
      note('Construir ℚ(√2)','Adjuntar √2 significa tomar el cuerpo más pequeño que contiene los racionales y esa raíz. Sus elementos tienen la forma a+b√2 con a y b racionales. Por ejemplo, al multiplicar dos expresiones de esa forma, cada √2 · √2 se convierte en 2.'),
      number('Multiplica dos expresiones','En (2+√2)(1+3√2)=a+b√2, ¿cuánto vale a?',8,'Al desarrollar aparecen 2, 6√2, √2 y 6. Reagrupa y obtienes 8+7√2.'),
      note('Comprobar la división','Para invertir 3+√2, multiplica numerador y denominador de 1/(3+√2) por 3−√2. Abajo queda 9−2=7. Arriba queda 3−√2. En general, si a+b√2 es distinto de cero, a²−2b² tampoco puede ser cero: eso exigiría √2 racional o a=b=0.'),
      question('Una escritura única','Si a+b√2=c+d√2 con coeficientes racionales, ¿podrían b y d ser distintos?','No.','Sí.','Al reordenar se obtiene (b−d)√2=c−a.','Si b≠d, podrías dividir y expresar √2 como una fracción de racionales. Así que b=d y también a=c.')
    ],'ℚ(√2) se describe con dos coeficientes racionales. Su dimensión, llamada grado de la extensión sobre ℚ, es 2.'),
    lesson('simetrias','Qué puede cambiar una simetría','Descubre qué determina la imagen de todos los números.',[
      question('Intercambia las raíces','Un aparato cambia cada a+b√2 por a−b√2. ¿Qué hará con 7?','Lo deja en 7.','Lo transforma en −7.','Escribe 7 como 7+0√2.','El aparato solo cambia el signo del término con raíz. Conserva todos los racionales.'),
      note('Un automorfismo','Una simetría del cuerpo sobre ℚ es una correspondencia reversible del cuerpo consigo mismo que conserva suma y producto y deja fijo cada racional. Se llama automorfismo. Si lleva √2 a t, debe cumplirse t²=2 porque debe conservar el producto √2 · √2. Solo hay dos candidatos.'),
      note('Comprobar al candidato','El cambio de signo conserva sumas porque cambia el signo de cada coeficiente de √2. En un producto (a+b√2)(c+d√2), la parte racional ac+2bd queda fija y la parte (ad+bc)√2 cambia de signo. Cambiar el signo dos veces devuelve el original. Así se comprueban las reglas y la reversibilidad.'),
      number('El producto con su imagen','¿Cuánto da (5+2√2)(5−2√2)?',17,'Los términos con una sola raíz se cancelan. La diferencia de cuadrados da 25−8=17.'),
      question('¿Queda fijo?','¿Qué números quedan iguales al cambiar √2 por −√2?','Los racionales.','Todos los positivos.','3+√2 es positivo, pero su imagen es diferente.','Iguala a+b√2 y a−b√2. Resulta 2b√2=0, luego b=0.')
    ],'En esta extensión hay exactamente dos automorfismos sobre ℚ: dejar todo fijo o intercambiar las dos raíces.'),
  ]},{title:'Raíces y grupos de simetrías',lessons:[
    lesson('descomponer','Incluir todas las raíces','Distingue una raíz elegida del conjunto completo de raíces.',[
      question('Una raíz real basta a veces','El cuerpo ℚ(√5) contiene √5. ¿Contiene también la otra raíz de x²−5?','Sí, porque contiene su opuesta.','No, hay que adjuntarla aparte.','En un cuerpo siempre puedes restar un elemento a cero.','La otra raíz es −√5. El polinomio se descompone en los dos factores (x−√5)(x+√5).'),
      note('Un triángulo de raíces','Sea α la raíz cúbica real de 2. En el plano complejo, multiplicar por ω, una raíz cúbica de 1 distinta de 1, gira 120°. Los números α, ωα y ω²α son distintos y todos tienen cubo 2. El diagrama une las tres raíces.',cubic),
      question('La diferencia decisiva','¿Contiene ℚ(α) las otras dos raíces de x³−2?','No, sus elementos son reales.','Sí, una raíz siempre genera las demás.','Las operaciones de cuerpo sobre números reales siguen dando números reales.','Las otras dos raíces tienen parte imaginaria distinta de cero. Para incluirlas basta adjuntar también ω.'),
      note('Cuerpo de descomposición','Para un polinomio dado y un cuerpo de partida, es el cuerpo más pequeño que contiene todas sus raíces. En el ejemplo cúbico es ℚ(α,ω). Debe contener ω porque contiene el cociente (ωα)/α. Y con α y ω ya puedes construir las tres raíces.'),
      question('Fijar las relaciones','Una simetría de ℚ(α) sobre ℚ, ¿puede enviar α a ωα?','No.','Sí, resuelven la misma ecuación.','Una simetría del cuerpo debe tomar valores en ese mismo cuerpo.','α es la única raíz disponible dentro de ℚ(α). Al fijarla y fijar ℚ queda fijado todo el cuerpo.')
    ],'Que dos números sean raíces del mismo polinomio es una condición necesaria para ciertos intercambios, pero también importa qué cuerpo se está estudiando.'),
    lesson('correspondencia','Un mapa de cuerpos intermedios','Relaciona cambios de signo con los números que dejan fijos.',[
      note('Lee el mapa','Cada línea del diagrama significa que el cuerpo inferior está contenido en el superior. Puedes ascender desde ℚ adjuntando una raíz. ¿Qué camino te permite conservar √3 mientras cambias el signo de √2?',tower),
      question('Una raíz escondida','Si ya puedes multiplicar √2 y √3, ¿qué otra raíz tienes?','√6','√5','Sumar radicandos no da la regla para multiplicar raíces.','Como ambas raíces son positivas, su producto es √6. Por eso el cuerpo de arriba contiene también ℚ(√6).'),
      note('Contar las extensiones','Para llegar a ℚ(√2,√3) hay dos ampliaciones de grado 2. Para justificar la segunda, supón √3=a+b√2. Al cuadrar, la parte con √2 da 2ab=0. Si b=0, a²=3; si a=0, b²=3/2. Ninguno es cuadrado racional, porque el exponente del primo 3 en un cuadrado racional es par. Así el grado total es 4 y una base es 1, √2, √3, √6.'),
      number('Cuántas simetrías','Cada una de las dos raíces √2 y √3 admite conservar o invertir su signo de forma independiente. ¿Cuántas simetrías hay?',4,'Hay 2 × 2 elecciones. Cada elección actúa sobre la base y respeta √2²=2 y √3²=3, de modo que respeta los productos.'),
      question('Invierte los dos signos','Al invertir los signos de √2 y √3 a la vez, ¿qué subcuerpo queda fijo punto por punto?','ℚ(√6).','ℚ(√2).','√2 se envía a −√2.','El producto √6 conserva su signo. En a+b√2+c√3+d√6 solo quedan fijos los elementos con b=c=0.'),
      note('La correspondencia de Galois','Un subgrupo es un conjunto de simetrías que contiene la identidad y es cerrado bajo composición e inversas. En una extensión finita de Galois, cada subgrupo determina su cuerpo de elementos fijos, y cada cuerpo intermedio determina el subgrupo que lo fija punto por punto. Las inclusiones se invierten: exigir que queden fijos más números deja menos simetrías. Las extensiones de descomposición sin raíces repetidas estudiadas aquí son ejemplos.'),
      note('Construir una ecuación a partir de una órbita','En ℚ(√2,√3), toma u=1+√6. Las cuatro simetrías pueden cambiar signos de las raíces. Conservar ambos signos o invertirlos a la vez deja fijo el producto √6. Invertir exactamente uno lo envía a −√6. La lista de imágenes distintas de u, llamada su órbita, contiene 1+√6 y 1−√6.'),
      number('Buscar el término constante','Al formar un polinomio mónico con esas dos imágenes como raíces, el término constante es su producto. ¿Qué valor tiene?',-5,'El producto (1+√6)(1−√6) es 1−6=−5.'),
      note('Comprobar el grado','La suma de las imágenes vale 2. El polinomio es x²−2x−5 y sus coeficientes son racionales. Ningún polinomio lineal con coeficientes racionales puede tener por raíz 1+√6, que es irracional. El cuadrático hallado es por tanto su polinomio mínimo sobre ℚ.')
    ],'Un subgrupo mayor impone más condiciones a los elementos fijos y, por eso, su cuerpo fijo es menor.'),
    lesson('radicales','Qué dicen las simetrías sobre las fórmulas','Conecta radicales, grados y el alcance del teorema de Abel y Ruffini.',[
      question('¿Siempre caben raíces cuadradas?','Una torre de dos extensiones de grado 2 tiene grado total 4. Si añades otra de grado 2, ¿cuál será el grado total?','8','6','Los grados de extensiones sucesivas se multiplican.','Cada vector de una base de la nueva extensión combina dos copias de la base anterior. Hay 2 × 4 elementos en la base compuesta.'),
      note('Una obstrucción concreta','Las construcciones con regla sin marcas y compás a partir de una unidad solo producen números contenidos en torres de extensiones cuadráticas. Por la multiplicación de grados, el grado de cada número construido divide una potencia de 2. El número ∛2 tiene grado 3: x³−2 es cúbico y no tiene raíces racionales, como se comprueba probando ±1 y ±2. Así que ∛2 no es construible de esa forma.'),
      question('Cambiar las herramientas','¿Impide eso escribir ∛2 mediante radicales?','No. Es ya un radical cúbico.','Sí.','La restricción anterior solo permitía extensiones cuadráticas.','Permitir raíces de otros órdenes cambia la pregunta. Una fórmula por radicales permite una sucesión finita de operaciones aritméticas y extracciones de raíces.'),
      note('Resolver por radicales','Sobre ℚ, el criterio de Galois dice que las raíces de un polinomio se expresan por radicales exactamente cuando su grupo de Galois es soluble. Un grupo soluble admite una cadena desde el grupo hasta la identidad donde cada subgrupo es normal en el anterior y cada grupo cociente es conmutativo. Normal significa que renombrar las simetrías por conjugación conserva el subgrupo. El cociente agrupa operaciones que solo difieren por una simetría del subgrupo.'),
      question('Qué excluye el teorema','Una persona afirma que x⁵−32=0 no admite la raíz 2 porque tiene grado cinco. ¿Qué falla?','2⁵=32; la imposibilidad afecta a una fórmula general por radicales.','Ningún polinomio de grado cinco tiene raíces escritas con números enteros.','Basta sustituir 2 en el polinomio.','Hay quínticas cuyo grupo es S₅, el grupo de todas las permutaciones de cinco objetos, que no es soluble. Esto impide una fórmula por radicales válida para todas las quínticas. Cada ecuación concreta requiere su propio análisis.')
    ],'Hay que indicar las operaciones permitidas y el cuerpo de partida. El grado por sí solo no decide la resolubilidad por radicales.')
  ]}],
  examen:[
    exam('correspondencia','En ℚ(√2,√3) se toma v=√2+√3. ¿Cuál es el coeficiente de x² en el polinomio mínimo mónico de v sobre ℚ?', 'Las cuatro elecciones independientes de signos dan cuatro imágenes distintas, todas raíces del polinomio mínimo. Agrupadas por parejas opuestas tienen cuadrados 5+2√6 y 5−2√6. El producto (x²−5−2√6)(x²−5+2√6) da x⁴−10x²+1. Ya tiene grado cuatro, por lo que es el mínimo. El coeficiente pedido es −10.',-10),
    exam('adjuntar','En el cuerpo ℚ(√7), el producto (3+2√7)(1−√7) se escribe como a+b√7. ¿Qué valor tiene a?','Al desarrollar queda 3−3√7+2√7−14=−11−√7. La parte racional es −11.',-11),
    exam('adjuntar','En ℚ(√3), ¿qué elemento multiplicado por 2+√3 da 1? Justifica que está en el cuerpo.','2−√3 pertenece al cuerpo porque sus coeficientes son racionales. El producto es 4−3=1.'),
    exam('simetrias','En ℚ(√11), la simetría que intercambia las raíces de x²−11 actúa sobre u=4+√11. ¿Cuánto vale la suma de u con su imagen?','La imagen es 4−√11. Al sumar, se cancelan los términos con raíz y queda 8.',8),
    exam('simetrias','Alguien propone una simetría sobre ℚ que envía √7 a 1+√7. ¿Qué prueba permite aceptar o rechazar la propuesta?','El cuadrado de la imagen debería ser la imagen de 7, que debe seguir valiendo 7. Sin embargo (1+√7)²=8+2√7. La propuesta viola la regla del producto.'),
    exam('descomponer','Un cuerpo real contiene la raíz cúbica real de 5. ¿Puede ser el cuerpo de descomposición de x³−5 sobre ℚ? Explica qué falta.','Las otras raíces son la raíz real multiplicada por ω y ω². Son complejas no reales. Hace falta contenerlas también, lo cual exige salir de los reales.'),
    exam('correspondencia','En ℚ(√2,√5) se invierte solo el signo de √5. Un número se escribe como a+b√2+c√5+d√10 con coeficientes racionales. ¿Cuáles pueden ser distintos de cero si el número queda fijo?','La simetría cambia el signo de los términos c√5 y d√10. Por independencia de la base, c=d=0. Tanto a como b pueden ser distintos de cero.'),
    exam('correspondencia','Sobre ℚ se adjuntan √3 y √5. Sabiendo que las cuatro elecciones de signos definen simetrías distintas, ¿cuántas dejan fijo √15?','El producto √3 · √5 mantiene el signo con dos elecciones: conservar ambos signos o invertir ambos.',2),
    exam('radicales','Una longitud tiene grado 6 sobre ℚ. ¿Se puede construir desde una unidad con regla sin marcas y compás? Razona tu respuesta.','Su grado tendría que dividir una potencia de 2. El 6 contiene el factor 3, que no divide a ninguna potencia de 2. Esa longitud no es construible con esas herramientas.'),
    exam('radicales','Una ecuación de grado cinco se factoriza sobre ℚ como un factor lineal y dos cuadráticos. ¿Qué puedes concluir acerca de sus soluciones por radicales?','El factor lineal se resuelve por aritmética. Los factores cuadráticos se resuelven con la fórmula cuadrática, admitiendo raíces complejas cuando proceda. Sus raíces reúnen todas las soluciones.')
  ]
};
