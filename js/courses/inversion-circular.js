import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "inversion-circular",
  "title": "Inversión respecto de una circunferencia",
  "cover": "circles",
  "subject": "math",
  "tagline": "Una transformación que intercambia puntos cercanos y lejanos.",
  "description": "Construye el inverso de un punto y averigua qué sucede con rectas, circunferencias y ángulos. Comprueba los puntos excluidos al reconstruir una figura.",
  capitulos:{
        "primero": "El punto inverso y las coordenadas",
        "segundo": "Qué ocurre con rectas y circunferencias",
        "corte": 3
      },
  level:"Intermedio",
  stage:"Bachillerato de Ciencias",
  "lessons": [
    {
      "id": "punto",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Un punto y su inverso están a 4 y 9 unidades del centro común. ¿Qué radio tiene la circunferencia de inversión?",
        "answer": 6.0,
        "wrong": [
          {
            "v": 36.0,
            "why": "36 es el producto de distancias, que corresponde al radio al cuadrado."
          }
        ],
        "explain": "OP·OP′=R². Al ser 4·9=36 y el radio una longitud positiva, R=6."
      }],
      widget: {kind:'graph',equal:true,xmin:-3.5,xmax:6,ymin:-3.5,ymax:3.5,grid:1,axes:{xlabel:'x',ylabel:'y'},params:{r:{min:.8,max:5,step:.1,value:1,label:'Distancia del punto',color:'blue'}},curves:[{param:{t0:0,t1:2*Math.PI,x:t=>2*Math.cos(t),y:t=>2*Math.sin(t)},color:'teal'}],points:[{x:p=>p.r,y:()=>0,color:'blue'},{x:p=>4/p.r,y:()=>0,color:'coral'}],label:'Con radio de inversión 2, las distancias de los puntos azul y coral tienen producto 4.'},
      "title": "Una distancia que compensa a otra",
      "idea": "Para un radio R>0, el punto inverso P′ está en la misma semirrecta OP y cumple OP·OP′=R². El centro O queda excluido en el plano ordinario.",
      "pregunta": "En una inversión de radio 3, un punto está a 9 del centro O. ¿Su imagen cae dentro o fuera de la circunferencia de radio 3?",
      "opciones": [
        "Dentro.",
        "Fuera."
      ],
      "diagnostico": "Las distancias al centro se multiplican entre sí para dar el cuadrado del radio.",
      "pasos": [
        "Con R=3 y OP=9, divide 9 entre 9 y sale OP′=1. La dirección permanece igual.",
        "Si vuelves a invertir el punto a distancia 1, sale 9. La inversión se deshace aplicándola de nuevo."
      ],
      calculo: {"answer": 8},
      "practica": "R=4 y OP=2. ¿Cuánto vale OP′?",
      "respuesta": "8.",
      "solucion": "La constante del producto es 16 y 16/2=8.",
      "reto": "Una transformación lleva una distancia de 2 a 18 y otra de 4 a 8 sobre las mismas semirrectas. ¿Puede ser una sola inversión con centro común?",
      "modelo": "No. Los productos son 36 y 32. Una única inversión necesitaría el mismo R² para todas las parejas."
    },
    {
      "id": "coordenadas",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "El centro es el origen y R=5. Para P=(6,8), ¿cuánto vale la coordenada vertical de P′?",
        "answer": 2.0,
        "wrong": [
          {
            "v": 4.0,
            "why": "El factor multiplica las coordenadas por R²/OP². Dividirlas por dos solo compensaría la distancia una vez."
          }
        ],
        "explain": "El denominador es 6²+8²=100 y el numerador es 25. El factor es 1/4. Multiplica 8 por 1/4."
      }],
      "title": "Mantener la dirección sin confundir la escala",
      "idea": "En coordenadas con centro en el origen, P′=[R²/(x²+y²)](x,y). El factor multiplica ambas coordenadas y conserva la dirección.",
      "pregunta": "P=(3,4) y O=(0,0). Con radio 5, ¿qué punto es P′?",
      "opciones": [
        "El propio P.",
        "(4,3)."
      ],
      "diagnostico": "La distancia de P al origen ya es el radio de inversión.",
      "pasos": [
        "Con radio 2 y P=(1,1), el factor es 4/2=2. Se obtiene (2,2).",
        "Al invertir (2,2), el factor es 4/8=1/2 y se recupera (1,1). Comprueba el producto de las distancias para verificarlo."
      ],
      "practica": "Para R=1 y P=(0,−4), ¿cuáles son las coordenadas de la imagen?",
      "respuesta": " (0,−1/4).",
      "solucion": "La dirección sigue hacia abajo y la distancia es 1/4.",
      "reto": "Con centro O=(2,1), radio 2 y P=(3,2), ¿cuál es la imagen en las coordenadas originales?",
      "modelo": "Respecto al centro el vector es (1,1), que se transforma en (2,2). Al volver a sumar O resulta (4,3)."
    },
    {
      "id": "recta",
      "title": "Una recta puede curvarse",
      "idea": "Con inversión unidad, escribe (u,v) para la imagen. Por involución, el punto original es (u,v)/(u²+v²). Impón la ecuación original de la recta.",
      "pregunta": "La recta x=2 no pasa por el origen. ¿Pueden sus puntos muy alejados tener imágenes arbitrariamente cerca del origen?",
      "opciones": [
        "Sí.",
        "No, todos conservan una distancia mínima positiva al origen."
      ],
      "diagnostico": "La distancia imagen es R² dividido por la distancia original.",
      "pasos": [
        "Para x=2 sale u=2(u²+v²). Al completar cuadrados se obtiene (u−1/4)²+v²=(1/4)².",
        "Es una circunferencia que pasa por el origen, pero el origen no es imagen de ningún punto finito. Hay que excluirlo del conjunto imagen."
      ],
      "practica": "¿En qué se transforma la recta x=1 con inversión unidad?",
      "respuesta": "En la circunferencia de centro (1/2,0) y radio 1/2, excluyendo el origen.",
      "solucion": "La ecuación es u=u²+v².",
      "reto": "Una circunferencia tiene diámetro entre el origen y (0,4). ¿Cuál es la imagen de sus puntos distintos del origen bajo inversión unidad?",
      "modelo": "Su ecuación es x²+y²=4y. Tras invertir, la coordenada vertical es y/(x²+y²)=1/4. La imagen es toda la recta v=1/4."
    },
    {
      "id": "circunferencias",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Una circunferencia centrada en O, de radio 12, se invierte respecto de otra centrada en O de radio 6. ¿Cuánto mide el diámetro de la imagen?",
        "answer": 6.0,
        "wrong": [
          {
            "v": 3.0,
            "why": "Tres es la distancia de cada punto imagen al centro. La pregunta pide el diámetro."
          }
        ],
        "explain": "El radio de la imagen vale 6²/12=3. El diámetro duplica ese radio."
      }],
      "title": "Reconocer una circunferencia invariante",
      "idea": "Todas las distancias al centro de una circunferencia concéntrica son iguales y se transforman en R²/r. Para otra circunferencia, ser invariante como conjunto no obliga a que cada punto quede fijo.",
      "pregunta": "Una circunferencia centrada en O y de radio 2 se invierte respecto de la de radio 4. ¿Qué radio tiene su imagen?",
      "opciones": [
        "8.",
        "2."
      ],
      "diagnostico": "Solo la circunferencia de inversión queda fija punto por punto.",
      "pasos": [
        "En inversión unidad, el círculo de ecuación x²+y²−4x+1=0 se transforma en el mismo círculo. Sustituye x=u/(u²+v²), y=v/(u²+v²) y multiplica por u²+v².",
        "Resulta 1−4u+u²+v²=0. Sin embargo, un punto de ese círculo queda fijo únicamente si también está en la circunferencia unidad."
      ],
      "practica": "¿Puede una circunferencia centrada en O de radio 3 ser invariante bajo inversión de radio 2?",
      "respuesta": "No.",
      "solucion": "Su nueva distancia al centro es 4/3, distinta de 3.",
      "reto": "Con radio de inversión 1, una circunferencia tiene ecuación x²+y²−6x+1=0. ¿Son fijos todos sus puntos, algunos o ninguno?",
      "modelo": "Es invariante como conjunto. Para hallar puntos fijos impón x²+y²=1 y sale x=1/3, y=±√8/3. Solo esos dos son fijos."
    },
    {
      "id": "limites",
      "title": "Qué propiedades puedes transportar",
      "idea": "Fuera del centro, la inversión conserva el tamaño de los ángulos entre curvas y cambia su orientación. Puede convertir cuestiones de tangencia en otras más sencillas. No traslada sin más longitudes ni puntos excluidos.",
      "pregunta": "Una figura gira y conserva todas sus longitudes. ¿Ocurre lo mismo con una inversión?",
      "opciones": [
        "No en general.",
        "Sí, porque se pueden invertir dos veces los puntos."
      ],
      "diagnostico": "Tener una transformación inversa no exige conservar distancias.",
      "pasos": [
        "En el eje positivo, con inversión unidad, los puntos a 1 y 2 quedan a 1 y 1/2. Su separación pasa de 1 a 1/2.",
        "Dos circunferencias tangentes en un punto distinto de O conservan allí un ángulo de contacto cero. Si la tangencia está en O, hay que estudiar separadamente las imágenes."
      ],
      "practica": "En una inversión unidad, ¿todos los puntos de una recta por O siguen en esa misma recta?",
      "respuesta": "Sí para los puntos distintos de O.",
      "solucion": "La semirrecta de cada punto permanece igual. O no pertenece al dominio.",
      "reto": "Dos circunferencias diferentes pasan por O y son tangentes allí. ¿Sus imágenes bajo inversión con centro O pueden ser dos rectas secantes?",
      "modelo": "No. Ambas se transforman en rectas. Si estas se cortaran en un punto finito no nulo, habría un segundo punto común original. Ninguna recta imagen contiene O, así que son paralelas."
    }
  ]
});
