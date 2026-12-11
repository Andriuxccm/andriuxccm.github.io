import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "algebra-multilineal",
  "title": "Álgebra multilineal y tensores",
  "cover": "linalg",
  "subject": "math",
  "tagline": "Áreas con signo, formas bilineales y productos tensoriales desde un paralelogramo.",
  "description": "Aprende a separar la contribución de cada entrada, cambiar de base y detectar cuándo un tensor se puede descomponer como un solo producto.",
  "lessons": [
    {
      "id": "area",
      widget: {kind:'figure',w:320,h:180,label:'Paralelogramo con base horizontal 2 y altura 3. La segunda flecha tiene coordenadas (1,3).',draw:({s})=>[
 s('polygon',{points:'64,148 136,148 172,40 100,40',fill:'var(--teal-soft)',stroke:'var(--teal)','stroke-width':3}),
 s('path',{d:'M100 40V148',fill:'none',stroke:'var(--coral)','stroke-width':2,'stroke-dasharray':'5 5'}),
 s('text',{x:95,y:167,fill:'var(--ink)',text:'2'}),s('text',{x:106,y:102,fill:'var(--ink)',text:'3'}),s('text',{x:102,y:28,fill:'var(--ink)',text:'(1,3)'})
]},
      "title": "El área como función de dos flechas",
      "idea": "Dos flechas u y v desde el origen forman un paralelogramo. Su área orientada tiene signo según el sentido de giro de u a v. Duplicar una sola flecha duplica su valor.",
      "pregunta": "Si duplicas las dos flechas que dibujan un paralelogramo, ¿por cuánto se multiplica el área?",
      "opciones": [
        "Por cuatro",
        "Por dos"
      ],
      "diagnostico": "Cambian dos dimensiones independientes. Duplica primero una y después la otra para ver los dos factores.",
      "pasos": [
        "Con u=(2,0), v=(1,3), la base mide 2 y la altura es 3. El área orientada es 6.",
        "La fórmula general es det(u,v)=u₁v₂−u₂v₁, donde el subíndice indica la coordenada.",
        "Si cambias el orden a (v,u), resulta −6. La figura ocupa la misma superficie y ha cambiado su orientación."
      ],
      "practica": "¿Cuáles son el área orientada y el área ordinaria para u=(1,2) y v=(3,1)?",
      "respuesta": "−5 y 5.",
      "solucion": "El determinante es 1·1−2·3=−5. El área ordinaria es su valor absoluto.",
      "reto": "Un paralelogramo tiene flechas u=(3,1), v=(x,2). Se conoce su área ordinaria 4. ¿Qué valores de x son posibles?",
      "modelo": "El determinante vale 6−x. Su valor absoluto es 4 si x=2 o x=10. Los dos casos tienen orientación opuesta."
    },
    {
      "id": "bilineal",
      "title": "Una tabla determina una forma",
      "idea": "Una forma bilineal B(u,v) es escalar y lineal en cada entrada cuando mantienes fija la otra. Con una base elegida basta registrar los valores sobre pares de vectores de la base.",
      "pregunta": "Si B es bilineal, ¿qué pasa al evaluar B(2u,3v)?",
      "opciones": [
        "Se obtiene 6B(u,v)",
        "Se obtiene 5B(u,v)"
      ],
      "diagnostico": "Los dos factores salen en dos pasos distintos. Primero sale el 2 y luego el 3.",
      "pasos": [
        "Sean e₁=(1,0) y e₂=(0,1). La tabla B(eᵢ,eⱼ) tiene filas (1,2) y (0,3).",
        "Para u=e₁+2e₂ y v=e₂, elige la segunda columna, que contiene 2 y 3.",
        "Forma la suma ponderada con los coeficientes de u: B(u,v)=1·2+2·3=8. En general se escribe uᵀMv, donde M es la tabla."
      ],
      "practica": "Con esa misma tabla, calcula B(e₂,e₁+e₂). ¿Coincide con B(e₁+e₂,e₂)?",
      "respuesta": "3 y 5; son distintos.",
      "solucion": "Fijar e₂ en la primera entrada selecciona la segunda fila: 0+3=3. Fijarlo en la segunda selecciona la columna: 2+3=5.",
      "reto": "Una forma bilineal en el plano satisface B(e₁,e₁)=2, B(e₁,e₂)=1, B(e₂,e₁)=−1, B(e₂,e₂)=4. ¿Qué valor da para u=(2,1) y v=(1,−1)?",
      "modelo": "Multiplicar la tabla por v da (2−1,−1−4)=(1,−5). Al combinar con u se obtiene 2−5=−3."
    },
    {
      "id": "dual",
      actividades: [
        {
          "type": "numeric",
          "title": "Reconstruye una sonda",
          "prompt": "Una forma lineal F en el plano da F(1,1)=7 y F(1,−1)=1. ¿Cuánto vale F(0,1)?",
          "answer": 3,
          "wrong": [
            {
              "v": 6,
              "why": "Al restar las entradas se obtiene (0,2). Falta pasar a (0,1)."
            },
            {
              "v": 4,
              "why": "La semisuma de las dos entradas da (1,0). Para aislar la componente vertical hay que restarlas."
            }
          ],
          "explain": "Por linealidad, 7−1=F(0,2)=2F(0,1). Por tanto la lectura es 3."
        }
      ],
      "title": "Medir con una forma lineal",
      "idea": "Una forma lineal o covector toma un vector y devuelve un escalar, respetando suma y multiplicación por escalares. Sus coordenadas indican el valor medido sobre cada vector de la base.",
      "pregunta": "Una sonda mide F(x,y)=2x+y. Si cambias los ejes sin mover la sonda ni la flecha física, ¿cambia la lectura?",
      "opciones": [
        "No, cambian las coordenadas con las que calculas",
        "Sí, porque cambian los números escritos"
      ],
      "diagnostico": "La lectura corresponde a una misma función aplicada a una misma flecha. Hay que traducir las dos descripciones.",
      "pasos": [
        "Toma la nueva base b₁=(1,1), b₂=(0,1). Evalúa F: F(b₁)=3 y F(b₂)=1.",
        "El vector v=(2,3) se escribe 2b₁+b₂. En la nueva base sus coordenadas son (2,1).",
        "F(v)=3·2+1·1=7, igual que 2·2+3 en la base original."
      ],
      "practica": "En la misma nueva base, ¿cuáles son las componentes del covector G(x,y)=x−y?",
      "respuesta": "(0,−1).",
      "solucion": "G(b₁)=1−1=0 y G(b₂)=0−1=−1.",
      "reto": "Con base c₁=(2,0), c₂=(1,1), un sensor tiene lecturas 6 en c₁ y 5 en c₂. ¿Qué lee en el vector (5,1)?",
      "modelo": "(5,1)=2c₁+c₂. Por linealidad la lectura es 2·6+5=17."
    },
    {
      "id": "tensor",
      "title": "Un espacio para juntar dos entradas",
      "idea": "El producto tensorial permite representar una pareja de vectores u,v por u⊗v de modo lineal en cada factor. En dos planos con bases e₁,e₂ y f₁,f₂ hay cuatro pares básicos eᵢ⊗fⱼ.",
      "pregunta": "Si u=e₁+e₂ y v=f₁−f₂, ¿cuántas contribuciones básicas aparecen al formar u⊗v?",
      "opciones": [
        "Cuatro",
        "Dos, una por cada vector"
      ],
      "diagnostico": "Cada término del primer factor se combina con cada término del segundo. Se multiplican sus coeficientes.",
      "pasos": [
        "Distribuye (e₁+e₂)⊗(f₁−f₂). Obtienes e₁⊗f₁−e₁⊗f₂+e₂⊗f₁−e₂⊗f₂.",
        "Coloca los coeficientes en una tabla con filas para e y columnas para f. Salen dos filas idénticas (1,−1).",
        "Toda tabla de un producto simple tiene sus filas proporcionales cuando ambas son no nulas, porque cada fila es un múltiplo de las coordenadas de v."
      ],
      "practica": "Forma la tabla de (2e₁−e₂)⊗(3f₁+f₂).",
      "respuesta": "Las filas son (6,2) y (−3,−1).",
      "solucion": "La primera fila multiplica por 2 las coordenadas (3,1). La segunda las multiplica por −1.",
      "reto": "Un tensor de dos planos tiene filas (1,0) y (0,1). ¿Puede proceder de un único producto u⊗v? ¿Cuántos productos básicos bastan?",
      "modelo": "Las filas son no nulas y no proporcionales. No puede ser un solo producto. Basta sumar e₁⊗f₁ y e₂⊗f₂."
    },
    {
      "id": "alternante",
      "title": "Orientación, cuñas y dependencia",
      "idea": "Una forma alternante multilineal se anula cuando dos entradas coinciden. En los reales, intercambiar dos entradas cambia el signo. El producto exterior u∧v guarda el área orientada y el plano que generan.",
      "pregunta": "Si reemplazas v por v+3u, ¿qué le pasa a u∧v?",
      "opciones": [
        "Se conserva",
        "Se triplica"
      ],
      "diagnostico": "Al distribuir aparece 3u∧u. Ese término vale cero por alternancia.",
      "pasos": [
        "Con u=e₁+e₂ y v=e₂, distribuye: u∧v=e₁∧e₂+e₂∧e₂=e₁∧e₂.",
        "En el plano, la cuña de (a,b) y (c,d) equivale a (ad−bc)e₁∧e₂. Si las flechas son dependientes, el coeficiente es cero.",
        "En tres dimensiones, une una tercera flecha. El producto exterior de tres vectores mide volumen orientado respecto a la base elegida."
      ],
      "practica": "Calcula (e₁+e₃)∧e₂ respecto a las cuñas básicas escritas con índices crecientes.",
      "respuesta": "e₁∧e₂−e₂∧e₃.",
      "solucion": "Distribuye. Cambia e₃∧e₂ por −e₂∧e₃ al ordenar los índices.",
      "reto": "Tres vectores en el espacio son u=(1,0,0), v=(2,1,0) y w=(3,4,t). Dan un volumen ordinario 5. ¿Determina eso el signo del volumen orientado?",
      "modelo": "El determinante con estas columnas es t. El volumen ordinario fija su valor absoluto 5. Caben t=5 y t=−5, con orientaciones opuestas."
    }
  ]
});
