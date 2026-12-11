import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "cuaterniones",
  "title": "Cuaterniones y rotaciones tridimensionales",
  "cover": "rotation",
  "subject": "math",
  "tagline": "Calcula el giro de un objeto sin perder el orden de los movimientos.",
  "description": "Empieza con flechas en tres ejes. Construye el producto de Hamilton y llega a representar, componer y deshacer rotaciones.",
  capitulos:{
        "primero": "Unidades imaginarias, norma y giro",
        "segundo": "Componer y representar rotaciones",
        "corte": 3
      },
  "lessons": [
    {
      "id": "unidades",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "En un cuaternión, ij=k y ji=−k. En ij−ji, ¿cuál es el coeficiente de k?",
        "answer": 2.0,
        "wrong": [
          {
            "v": 0.0,
            "why": "Invertir el orden cambia el signo; restar un número negativo suma."
          }
        ],
        "explain": "Sustituye ambos productos. k−(−k)=2k. El coeficiente pedido es 2."
      }],
      "title": "Un número con tres direcciones",
      "idea": "Un cuaternión q=a+bi+cj+dk tiene cuatro coeficientes reales. a es la parte escalar. Las unidades i, j y k representan tres direcciones y cumplen i²=j²=k²=−1.",
      "pregunta": "¿Es igual girar primero un objeto en torno a un eje y después en torno a otro que intercambiar esos dos giros?",
      "opciones": [
        "El resultado puede cambiar.",
        "El orden siempre da igual."
      ],
      "diagnostico": "Dos giros sobre ejes diferentes pueden llevar una misma flecha a sitios distintos.",
      "pasos": [
        "Aprende el ciclo i→j→k→i. Dos consecutivas en ese orden dan la tercera: ij=k, jk=i, ki=j. Invertir el orden cambia el signo.",
        "Al sumar cuaterniones suma los cuatro coeficientes por separado. Al multiplicarlos conserva el orden de cada pareja y distribuye el producto."
      ],
      "practica": "¿Cuánto valen jk y kj?",
      "respuesta": "i y −i.",
      "solucion": "El orden j→k sigue el ciclo; el inverso cambia el signo.",
      "reto": "Dados u=i+j y v=i−j, ¿son iguales uv y vu?",
      "modelo": "uv=i²−ij+ji−j²=−2k. Al invertir el orden resulta 2k. Las partes escalares se cancelan en ambos productos."
    },
    {
      "id": "norma",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Un cuaternión q=2+i+2j tiene componentes (2,1,2,0). ¿Cuál es su norma?",
        "answer": 3.0,
        "wrong": [
          {
            "v": 9.0,
            "why": "La suma de cuadrados da la norma al cuadrado. Falta tomar su raíz."
          }
        ],
        "explain": "Los cuadrados suman 4+1+4+0=9. Su raíz positiva es 3."
      }],
      "title": "Deshacer un producto",
      "idea": "El conjugado de q=a+bi+cj+dk es q̄=a−bi−cj−dk. El producto q q̄ es el real a²+b²+c²+d², cuadrado de la norma. Para q distinto de cero, q⁻¹=q̄/(q q̄).",
      "pregunta": "¿El conjugado de 1+2i−j conserva la parte real?",
      "opciones": [
        "Sí.",
        "No, cambia todos los signos."
      ],
      "diagnostico": "Solo cambia de signo la parte vectorial.",
      "pasos": [
        "Con q=1+i se obtiene (1+i)(1−i)=1−i²=2. La norma es √2.",
        "El inverso es (1−i)/2. Al multiplicar por q recuperas 1. Para norma unidad, el conjugado ya es el inverso."
      ],
      "practica": "¿Cuál es el inverso de 2j?",
      "respuesta": "−j/2.",
      "solucion": "Su producto con 2j es −j²=1.",
      "reto": "Un programa divide cada componente de (1,1,1,1) entre 4 y afirma haber obtenido un cuaternión unitario. ¿Qué consiguió?",
      "modelo": "La norma inicial es 2. Dividir entre 4 deja norma 1/2. Para normalizar se divide entre 2. Para invertir se necesita además conjugar antes de dividir entre la norma al cuadrado."
    },
    {
      "id": "eje",
      widget: {kind:'graph',equal:true,xmin:-1.4,xmax:1.4,ymin:-1.4,ymax:1.4,grid:.5,axes:{xlabel:'x',ylabel:'y'},params:{angulo:{min:0,max:360,step:5,value:60,label:'Giro alrededor de z (grados)',color:'teal'}},curves:[{param:{t0:0,t1:2*Math.PI,x:t=>Math.cos(t),y:t=>Math.sin(t)},color:'blue'},{param:{t0:0,t1:1,x:(t,p)=>t*Math.cos(p.angulo*Math.PI/180),y:(t,p)=>t*Math.sin(p.angulo*Math.PI/180)},color:'coral'}],points:[{x:p=>Math.cos(p.angulo*Math.PI/180),y:p=>Math.sin(p.angulo*Math.PI/180),color:'coral'}],label:'La flecha inicial del eje x gira sobre el plano perpendicular a z.'},
      "title": "Hacer girar una flecha",
      "idea": "Representa una flecha (x,y,z) por v=xi+yj+zk. Un giro de ángulo θ sobre el eje unitario u se representa con q=cos(θ/2)+u sen(θ/2). La flecha girada es qvq⁻¹.",
      "pregunta": "El cuaternión k actúa sobre la flecha k por v↦kvk⁻¹. ¿Se mueve esa flecha?",
      "opciones": [
        "No, queda sobre el mismo eje.",
        "Sí, cambia a −k."
      ],
      "diagnostico": "Los factores k y k⁻¹ conmutan con una flecha paralela a k y se cancelan.",
      "pasos": [
        "Para media vuelta en torno a z, θ=π, así que q=k y q⁻¹=−k. La flecha i se transforma en ki(−k)=j(−k)=−i.",
        "La flecha k queda fija, mientras que j también cambia a −j. Es la media vuelta alrededor del eje z."
      ],
      "practica": "¿En qué se transforma i+j+k con esa media vuelta?",
      "respuesta": "−i−j+k.",
      "solucion": "Las componentes perpendiculares al eje invierten signo; la paralela se conserva.",
      "reto": "Una cámara debe dar un giro de 90° alrededor de z. Su software carga q=k. ¿Qué hace en realidad y qué cuaternión unitario serviría?",
      "modelo": "k produce 180°. Para 90° el semiángulo es 45° y sirve q=(1+k)/√2."
    },
    {
      "id": "orden",
      "title": "Encadenar dos giros",
      "idea": "Para v primero calcula q₁vq₁⁻¹. La segunda transformación produce q₂q₁v q₁⁻¹q₂⁻¹. Por eso el giro compuesto se representa por q₂q₁.",
      "pregunta": "Si se aplican primero q₁ y luego q₂ mediante conjugación, ¿qué factor queda más a la izquierda?",
      "opciones": [
        "q₂.",
        "q₁."
      ],
      "diagnostico": "La segunda operación rodea todo el resultado de la primera.",
      "pasos": [
        "Aplica un cuarto de vuelta positivo sobre z y después otro sobre x. La flecha x pasa a y y después a z.",
        "En orden inverso x queda fija por el primer giro en torno a x, y después pasa a y. Las imágenes finales son distintas."
      ],
      "practica": "¿Cómo desharías el primer recorrido compuesto?",
      "respuesta": "Deshaz primero el giro de x y después el de z.",
      "solucion": "Las operaciones inversas se aplican en orden temporal inverso.",
      "reto": "Un robot gira primero 90° alrededor del eje fijo x y luego 90° sobre el eje fijo z, ambos positivos según la mano derecha. ¿Dónde acaba una flecha que apuntaba hacia y?",
      "modelo": "El primer giro lleva y a z. El segundo deja z fija. La flecha termina hacia z."
    },
    {
      "id": "signo",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Un cuaternión unitario q representa un giro de 80° sobre un eje. Para la misma flecha inicial, ¿cuántos grados separan los resultados obtenidos con q y con −q?",
        "answer": 0.0,
        "wrong": [
          {
            "v": 160.0,
            "why": "Cambiar todos los signos no invierte el giro. Los signos se cancelan en la acción sobre la flecha."
          }
        ],
        "explain": "En (−q)v(−q)⁻¹ aparecen dos factores −1. El resultado coincide con qvq⁻¹ y las dos flechas se superponen."
      }],
      "title": "Dos números para una orientación",
      "idea": "q y −q, si son unitarios, describen el mismo giro tridimensional. El espacio de cuaterniones unitarios recubre dos veces el espacio de rotaciones.",
      "pregunta": "¿Cambiar q por −q cambia el resultado de qvq⁻¹?",
      "opciones": [
        "No.",
        "Sí, invierte siempre el giro."
      ],
      "diagnostico": "El signo aparece una vez a cada lado de v.",
      "pasos": [
        "En (−q)v(−q)⁻¹, ambos signos menos salen del producto y se cancelan. El resultado coincide para toda flecha v.",
        "Un registro de orientaciones puede alternar entre q y −q aun con el objeto quieto. Promediar componentes sin alinear signos puede dar cero, que no representa un giro."
      ],
      "practica": "¿Basta saber la orientación final para contar vueltas completas?",
      "respuesta": "No.",
      "solucion": "Una vuelta completa deja igual la orientación tridimensional.",
      "reto": "Dos imágenes de la misma orientación se guardan como (1,0,0,0) y (−1,0,0,0). Un promedio aritmético da (0,0,0,0). ¿Se puede normalizar? ¿Cómo arreglar estos dos datos?",
      "modelo": "La norma del promedio es cero y no se puede normalizar. Sustituye una representación por su opuesta para alinear los signos antes de mezclar. En este caso se recupera la identidad."
    }
  ]
});
