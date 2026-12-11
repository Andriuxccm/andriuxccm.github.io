import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "historia-matematica",
  "title": "Historia de las matemáticas a través de sus problemas",
  "cover": "numbers",
  "subject": "math",
  "tagline": "Del reparto de raciones a las pruebas geométricas y las ecuaciones escritas con palabras.",
  "description": "Reconstruye cinco prácticas matemáticas a partir de problemas. Distingue lo que sabemos por una fuente de lo que añadimos al traducirla al lenguaje de hoy.",
  "lessons": [
    {
      "id": "doblar",
      widget: {kind:'figure',w:320,h:180,label:'Tabla de duplicaciones. Uno, dos, cuatro y ocho sacos corresponden a siete, catorce, veintiocho y cincuenta y seis panes.', draw:({s})=>[
 s('text',{x:40,y:25,fill:'var(--ink)',text:'Sacos'}),s('text',{x:190,y:25,fill:'var(--ink)',text:'Panes'}),
 ...[1,2,4,8].flatMap((n,i)=>[s('text',{x:45,y:52+32*i,fill:'var(--blue)',text:String(n)}),s('line',{x1:80,y1:46+32*i,x2:165,y2:46+32*i,stroke:'var(--teal)','stroke-width':3}),s('text',{x:205,y:52+32*i,fill:'var(--ink)',text:String(7*n)})])
]},
      "title": "Multiplicar sin una tabla de multiplicar",
      "idea": "En el papiro Rhind se documenta la multiplicación mediante duplicaciones. Una fila representa un número de grupos y lo que reúnen entre todos.",
      "pregunta": "Cada saco contiene 7 panes. Con las filas de 1, 2, 4 y 8 sacos, ¿cuáles reúnen 13 sacos?",
      "opciones": [
        "8, 4 y 1",
        "8, 4 y 2"
      ],
      "diagnostico": "La segunda elección representa 14 sacos. Cuenta los sacos de la primera columna antes de sumar los panes.",
      "pasos": [
        "Escribe las parejas (1,7), (2,14), (4,28), (8,56). Doblar ambas columnas conserva 7 panes por saco.",
        "Descompón 13 en 8+4+1. Toma exactamente esas tres filas.",
        "Suma los panes: 56+28+7=91. Comprueba con 10 sacos y 3 sacos: 70+21=91."
      ],
      calculo: {"answer": 99, "unit": "panes"},
      "practica": "Una fila del registro dice 4 sacos y 36 panes. ¿Cuánto suman 11 sacos iguales?",
      "respuesta": "99 panes.",
      "solucion": "Cada saco tiene 36/4=9 panes. Las filas de 8, 2 y 1 sacos dan 72+18+9=99.",
      "reto": "En un registro, 2 cestos cuestan 18 monedas y 8 cestos cuestan 72. ¿Cuánto costarían 19 cestos al mismo precio unitario? Explica si los dos datos son compatibles.",
      "modelo": "Cada cesto vale 9. Ambas filas conservan esa proporción. Dieciséis, dos y un cesto cuestan 144+18+9=171 monedas."
    },
    {
      "id": "sesenta",
      "title": "¿Qué vale una marca en una tablilla?",
      "idea": "La notación posicional sexagesimal empleada en Mesopotamia agrupa cantidades de sesenta en sesenta. En una transcripción moderna, el punto y coma separa la parte entera de la fraccionaria.",
      "pregunta": "Si 1;30 significa una unidad y treinta sesentavos, ¿queda a mitad de camino entre 1 y 2?",
      "opciones": [
        "Sí",
        "Queda a tres décimas de 1"
      ],
      "diagnostico": "En esta escritura 30 ocupa el lugar de los sesentavos. Treinta de esos sesentavos forman la mitad de una unidad.",
      "pasos": [
        "En 2;15, empieza con 2 unidades enteras.",
        "La posición siguiente pesa 1/60. Los 15 de esa posición aportan 15/60=1/4.",
        "El total vale 2,25 en escritura decimal. Si la unidad es la hora, son dos horas y quince minutos."
      ],
      calculo: {"answer": 90, "unit": "segundos"},
      "practica": "¿A cuántos segundos corresponde 0;1,30 horas?",
      "respuesta": "90 segundos.",
      "solucion": "El primer lugar fraccionario da un minuto. El segundo da 30 segundos. En conjunto son un minuto y medio.",
      "reto": "Una transcripción fija la unidad como un día y da 0;7,30. ¿Cuántas horas representa?",
      "modelo": "7/60+30/3600=1/8 de día. Al multiplicar por 24 horas se obtienen 3 horas."
    },
    {
      "id": "euclides",
      actividades: [
        {
          "type": "numeric",
          "title": "Reconstruye la cuerda perdida",
          "prompt": "Una cuerda mide 18 cm. Al medir otra con ella caben exactamente tres cuerdas de 18 y sobran 12 cm. ¿Cuánto mide el mayor tramo entero que cabe sin sobrante en las dos cuerdas?",
          "answer": 6,
          "wrong": [
            {
              "v": 12,
              "why": "Doce cabe en la cuerda larga un número no entero de veces y tampoco divide a 18. Vuelve a comparar 18 con el resto 12."
            },
            {
              "v": 66,
              "why": "Esa es la longitud de la cuerda larga. El tramo debe dividir las dos longitudes."
            }
          ],
          "explain": "La otra cuerda mide 3·18+12=66. Las medidas comunes de 66 y 18 son las de 18 y 12. Al restar queda 6, que divide a ambas."
        }
      ],
      "title": "Una prueba con dos cuerdas",
      "idea": "En los Elementos de Euclides aparece la búsqueda de una medida común. Con longitudes enteras puedes sustituir una cuerda por el resto que queda después de medirla con la otra.",
      "pregunta": "Si una unidad mide exactamente dos cuerdas de 35 y 21 dedos, ¿también mide su diferencia?",
      "opciones": [
        "Sí, mide 14 dedos exactamente",
        "Solo si las cuerdas tienen la misma longitud"
      ],
      "diagnostico": "Quitar un número entero de unidades de otro número entero de unidades deja otro entero.",
      "pasos": [
        "Divide 35 entre 21: sobra 14. Toda medida común de 35 y 21 mide también 14, y una de 21 y 14 mide su suma 35.",
        "Repite con 21 y 14: sobra 7. Después 14 contiene exactamente dos veces 7.",
        "El último resto no nulo es 7. Mide ambas cuerdas y toda otra medida entera común divide a 7."
      ],
      calculo: {"answer": 6, "unit": "palmos"},
      "practica": "Un patio de 84 por 30 palmos debe cubrirse con baldosas cuadradas iguales de lado entero, en filas paralelas a los bordes. ¿Cuál es el mayor lado posible?",
      "respuesta": "6 palmos.",
      "solucion": "84=2·30+24; 30=24+6 y 24=4·6. El último resto no nulo mide ambos lados.",
      "reto": "Una cinta de 91 cm y otra de 65 cm se cortan en tramos iguales, sin sobrantes. ¿Cuál es el número mínimo de tramos entre las dos?",
      "modelo": "El mayor tramo común mide 13 cm: 91−65=26 y 65=2·26+13. Salen 7 y 5 tramos, en total 12."
    },
    {
      "id": "restos",
      "title": "Contar objetos que solo conocemos por sus restos",
      "idea": "El tratado asociado a Sun Zi plantea recuperar un número de objetos contando por grupos. Aquí reconstruimos el razonamiento en notación actual.",
      "pregunta": "Al agrupar fichas de 3 en 3 sobra 1 y al agruparlas de 5 en 5 sobran 2. ¿Puede haber 7?",
      "opciones": [
        "Sí",
        "No, tendría que haber 3+5 fichas"
      ],
      "diagnostico": "Siete deja 1 al quitar dos grupos de 3, y deja 2 al quitar un grupo de 5.",
      "pasos": [
        "Lista los valores que dejan 1 entre 3: 1,4,7,10…",
        "Entre ellos busca el que deja 2 entre 5. El primero es 7.",
        "Sumar 15 conserva ambos restos. De 0 a 14 aparecen las tres clases módulo 3 entre los candidatos 2,7,12 que dejan 2 entre 5, así que solo sirve 7."
      ],
      calculo: {"answer": 10},
      "practica": "Una colección menor de 20 deja 2 al agrupar de 4 en 4 y 1 al agrupar de 3 en 3. ¿Qué tamaños son posibles?",
      "respuesta": "10.",
      "solucion": "Los candidatos de la primera pista son 2,6,10,14,18. Solo 10 deja 1 entre 3.",
      "reto": "Una tablilla dice que sobra 1 objeto al contar por parejas y sobran 2 al contar por grupos de cuatro. ¿Puede reconstruirse un total?",
      "modelo": "No existe ningún total compatible: el primer dato exige un número impar y el segundo uno de la forma 4k+2, siempre par."
    },
    {
      "id": "algebra",
      "title": "Traducir un problema de álgebra retórica",
      "idea": "En tratados medievales como el de al-Juarismi, las ecuaciones se describían con palabras. La reconstrucción algebraica moderna permite seguir un argumento geométrico con longitudes positivas.",
      "pregunta": "Un cuadrado de lado x y dos tiras de ancho 3 y largo x suman 40 unidades de área. ¿Qué pieza completa el cuadrado mayor?",
      "opciones": [
        "Un cuadrado de lado 3",
        "Un cuadrado de área 3"
      ],
      "diagnostico": "El hueco mide 3 en las dos direcciones. Su área es 9.",
      "pasos": [
        "Dispón las tiras en dos lados contiguos. El área conocida es x²+6x=40.",
        "Añade el hueco de área 9: el cuadrado completo tiene área 49.",
        "Su lado es 7. Al quitar el ancho adicional, queda x=4. Verifica 16+24=40."
      ],
      calculo: {"answer": 5},
      "practica": "Un cuadrado y dos bandas de ancho 2 suman 45. ¿Cuánto mide el lado original?",
      "respuesta": "5.",
      "solucion": "Al añadir el hueco de 2 por 2 obtienes 49. El lado completo es 7 y el original mide 7−2=5.",
      "reto": "Un texto afirma que un cuadrado y diez de sus lados suman 39. Una traducción moderna propone 3 y −13. ¿En qué sentido puede aceptarse cada valor?",
      "modelo": "La ecuación x²+10x=39 tiene las dos raíces. La construcción de un cuadrado de lado x solo admite la longitud positiva 3. Al completar se obtiene (x+5)²=64."
    }
  ]
});
