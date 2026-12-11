import { laboratorioConvexo } from './_laboratorio-convexidad.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "geometria-convexa-discreta",
  "title": "Geometría convexa y discreta",
  "cover": "geometry",
  "subject": "math",
  "tagline": "De una goma alrededor de tres clavos al recuento de puntos de una retícula.",
  "description": "Construye envolventes, reconoce semiplanos, decide si un punto puede separarse y calcula áreas cuando los vértices tienen coordenadas enteras.",
  capitulos:{corte:2,primero:'Construir puntos con segmentos y pesos',segundo:'Describir regiones, separarlas y medirlas'},
  "lessons": [
    {
      "id": "segmentos",
      actividades:laboratorioConvexo.segmentos,
      widget: {kind:'figure',w:320,h:170,label:'Una goma rodea los clavos de los vértices A, B y C. El cuarto clavo P está dentro del triángulo.',draw:({s})=>[
 s('polygon',{points:'45,137 255,137 45,32',fill:'var(--blue-soft)',stroke:'var(--blue)','stroke-width':4}),
 ...[[45,137,'A'],[255,137,'B'],[45,32,'C'],[97.5,84.5,'P']].flatMap(([x,y,t])=>[s('circle',{cx:x,cy:y,r:5,fill:'var(--teal)'}),s('text',{x:t==='C'?x-16:x+8,y:t==='C'?y-7:y+15,fill:'var(--ink)',text:t})])
]},
      "title": "Una goma alrededor de tres clavos",
      "idea": "Un conjunto es convexo si el segmento entre dos puntos cualesquiera del conjunto queda entero dentro. La envolvente convexa es el menor conjunto convexo que contiene los puntos iniciales.",
      "pregunta": "Aprietas una goma alrededor de tres clavos que no están alineados. ¿Qué región debes incluir para que el conjunto sea convexo?",
      "opciones": [
        "Todo el triángulo con su interior",
        "Solo sus tres lados"
      ],
      "diagnostico": "Dos puntos de lados diferentes pueden tener su punto medio en el interior. El contorno por sí solo deja fuera ese segmento.",
      "pasos": [
        "Con vértices A=(0,0), B=(4,0) y C=(0,2), los puntos de AB forman la base.",
        "Une C con cada punto de esa base. Los segmentos barren todo el triángulo.",
        "Cualquier conjunto convexo que contenga los tres vértices debe contener esos segmentos. El propio triángulo es convexo."
      ],
      "practica": "Añades a esos clavos uno en (1,1). ¿Cambia el contorno?",
      "respuesta": "No.",
      "solucion": "La hipotenusa tiene ecuación x+2y=4. El nuevo punto cumple x+2y=3 y ambas coordenadas positivas: ya estaba dentro.",
      "reto": "Los clavos A=(0,0), B=(6,0), C=(3,0) están alineados. ¿Qué área encierra su envolvente y cuáles son sus extremos?",
      "modelo": "El segmento desde A hasta B contiene a C y ya es convexo. Sus extremos son A y B y su área plana es cero."
    },
    {
      "id": "pesos",
      actividades:laboratorioConvexo.pesos,
      "title": "Construir un punto con pesos",
      "idea": "Una combinación convexa es un promedio ponderado con pesos no negativos que suman 1. Los pesos miden la aportación de cada vértice.",
      "pregunta": "Con A=(0,0), B=(4,0), C=(0,4), ¿puede quedar (3,3) dentro del triángulo?",
      "opciones": [
        "No",
        "Sí, ambas coordenadas están entre 0 y 4"
      ],
      "diagnostico": "Mirar los dos intervalos por separado incluye todo el cuadrado. El borde inclinado del triángulo exige además x+y≤4.",
      "pasos": [
        "Para alcanzar (1,2), escribe P=aA+bB+cC. Las coordenadas dan 4b=1 y 4c=2.",
        "Obtienes b=1/4 y c=1/2. Completa a=1−b−c=1/4.",
        "Los tres pesos son no negativos, así que has construido el punto sin salir del triángulo."
      ],
      "practica": "¿Qué pesos producen (2,2)? ¿Qué indica el peso de A?",
      "respuesta": "a=0, b=c=1/2. El punto está en el lado BC.",
      "solucion": "Su posición es la media de B y C. No se necesita A.",
      "reto": "En el triángulo con vértices (0,0), (8,0), (0,4), ¿puede ser (3,3) la media de varias fichas colocadas en los vértices?",
      "modelo": "Exigiría peso 3/8 en el segundo y 3/4 en el tercero. Suman 9/8. Quedaría un peso negativo para el origen, imposible."
    },
    {
      "id": "semiplanos",
      actividades:laboratorioConvexo.semiplanos,
      "title": "De las vallas a los vértices",
      "idea": "Un semiplano es el lado de una recta que satisface una desigualdad lineal. La intersección de varios semiplanos es convexa.",
      "pregunta": "Si dos puntos cumplen x+2y≤6, ¿puede fallar la desigualdad en su punto medio?",
      "opciones": [
        "No",
        "Sí, si ambos están lejos del origen"
      ],
      "diagnostico": "La expresión en el punto medio es la media de sus dos valores. La media de cantidades a lo sumo 6 también es a lo sumo 6.",
      "pasos": [
        "Dibuja x≥0, y≥0 y x+2y≤6. Sus fronteras son los dos ejes y una recta inclinada.",
        "En el eje horizontal, y=0 da el corte (6,0). En el vertical x=0 da (0,3).",
        "Comprueba también (0,0). Estos tres puntos son los vértices. La región queda en el lado de la recta que incluye al origen."
      ],
      "practica": "Añade la valla x≤2. ¿Qué vértices sobreviven y cuáles aparecen?",
      "respuesta": "(0,0), (0,3), (2,0) y (2,2).",
      "solucion": "El corte (6,0) queda fuera. La recta x=2 corta al eje y=0 y a x+2y=6 en los dos nuevos puntos.",
      "reto": "Una región cumple y≥0, x≥0 y 2x+y≤8. ¿Qué distancia máxima al eje vertical puede alcanzar un punto? ¿Dónde?",
      "modelo": "La distancia aquí es x. Con y≥0 se obtiene x≤4. Para x=4 debe cumplirse y=0, así que solo (4,0) alcanza el máximo."
    },
    {
      "id": "separacion",
      actividades:laboratorioConvexo.separacion,
      "title": "Certificar que un punto queda fuera",
      "idea": "Una recta separa estrictamente un punto de un polígono si el punto está a un lado y todo el polígono queda estrictamente al otro. Un funcional lineal asigna a (x,y) un número ax+by.",
      "pregunta": "Si todos los vértices tienen x+y≤5, ¿cuánto puede valer x+y en su envolvente?",
      "opciones": [
        "Como máximo 5",
        "Puede pasar de 5 en un borde inclinado"
      ],
      "diagnostico": "Al tomar promedios convexos de los vértices también promedias sus valores de x+y.",
      "pasos": [
        "El triángulo de vértices (0,0),(5,0),(1,3) tiene valores 0,5,4 de x+y.",
        "El punto (4,3) da 7. Elige un valor intermedio, por ejemplo 6.",
        "La recta x+y=6 separa el punto de todo el triángulo. Basta comprobar los vértices porque el funcional es lineal."
      ],
      "practica": "¿La recta x+y=5 separa estrictamente al mismo punto del triángulo?",
      "respuesta": "No estrictamente.",
      "solucion": "El vértice (5,0) está en la propia recta. Sí hay todo un intervalo de rectas paralelas que separan estrictamente.",
      "reto": "Los vértices de una parcela son (0,0),(4,0),(3,2),(0,3). ¿Puede un dron situado en (4,2) estar verticalmente sobre ella?",
      "modelo": "En todos los vértices x+y≤5, mientras que el dron tiene x+y=6. La recta x+y=5,5 los separa."
    },
    {
      "id": "reticula",
      actividades:laboratorioConvexo.reticula,
      "title": "Un área a partir de puntos enteros",
      "idea": "En un polígono simple sin agujeros con vértices en una retícula de paso 1, el teorema de Pick da área I+B/2−1. I cuenta los puntos interiores y B los distintos puntos del borde.",
      "pregunta": "Un rectángulo de 3 por 2 unidades tiene cuatro esquinas. ¿Es B igual a 4?",
      "opciones": [
        "No, B cuenta todos los puntos enteros en los lados",
        "Sí, B solo cuenta cambios de dirección"
      ],
      "diagnostico": "En el lado de longitud 3 también hay dos puntos entre las esquinas. Los puntos colineales del borde cuentan.",
      "pasos": [
        "Cuenta el borde del rectángulo: dos lados de 3 y dos de 2 aportan 10 pasos unitarios y 10 puntos distintos.",
        "Dentro hay dos puntos: (1,1) y (2,1) si el origen es una esquina.",
        "El área es 2+10/2−1=6, en acuerdo con 3·2."
      ],
      calculo: {"answer": 5},
      "practica": "Un polígono simple de retícula sin agujeros tiene área 9 y diez puntos del borde. ¿Cuántos hay en el interior?",
      "respuesta": "5.",
      "solucion": "Despeja I=área−B/2+1=9−5+1=5.",
      "reto": "En el triángulo de vértices (0,0),(4,0),(0,4), alguien cuenta B=15 sumando los cinco puntos de cada lado. ¿Cuántos puntos enteros hay dentro?",
      "modelo": "Se han contado dos veces las tres esquinas. B=12. El área es 8. Queda I=8−6+1=3."
    }
  ]
});
