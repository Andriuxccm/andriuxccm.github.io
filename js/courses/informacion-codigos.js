import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "informacion-codigos",
  "title": "Información y códigos: entropía y distancia",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "binary",
  "level": "Avanzado",
  "tagline": "Cuantificar incertidumbre · Distancia de Hamming · Decodificar sin separadores",
  "description": "Lanzas una moneda equilibrada dos veces independientemente. ¿Cuánta información media hay en el par?",
  "chapters": [
    {
      "title": "Información y códigos: entropía y distancia",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Cuantificar incertidumbre",
          "icon": "layers",
          "summary": "Lanzas una moneda equilibrada dos veces independientemente. ¿Cuánta información media hay en el par?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuantificar incertidumbre",
              "body": "Lanzas una moneda equilibrada dos veces independientemente. ¿Cuánta información media hay en el par?",
              "notebook": {
                "model": "Hay cuatro resultados equiprobables. Para distinguir cuatro alternativas binarias hacen falta dos bits. La entropía es log₂4=2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuantificar incertidumbre",
              "kicker": "Cómo se resuelve",
              "body": "Un bit es la unidad de entropía con logaritmos en base 2. Para alternativas no equiprobables se promedia −log₂p con pesos p."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánta entropía tiene un resultado que ocurre con certeza?",
              "answer": 0.0,
              "explain": "−log₂1=0.",
              "unit": "bits"
            }
          ],
          "recap": [
            "Un bit es la unidad de entropía con logaritmos en base 2. Para alternativas no equiprobables se promedia −log₂p con pesos p."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Distancia de Hamming",
          "icon": "layers",
          "summary": "Las dos palabras permitidas son 000 y 111. Recibes 010 con a lo sumo un error. ¿Qué se envió?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Distancia de Hamming",
              "body": "Las dos palabras permitidas son 000 y 111. Recibes 010 con a lo sumo un error. ¿Qué se envió?",
              "notebook": {
                "model": "010 difiere de 000 en un lugar y de 111 en dos. Elige la primera. El código tiene distancia mínima tres.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Distancia de Hamming",
              "kicker": "Cómo se resuelve",
              "body": "La distancia de Hamming cuenta posiciones diferentes entre palabras de igual longitud. Para corregir t errores en todos los casos basta distancia mínima 2t+1."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con código 00, 11 y mensaje recibido 01, ¿puedes corregir inequívocamente un error?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, elige 00",
                  "why": "11 también está a distancia uno."
                }
              ],
              "explain": "La distancia mínima dos permite detectar un error. Tanto 00 como 11 pueden convertirse en 01 cambiando una sola posición."
            }
          ],
          "recap": [
            "La distancia de Hamming cuenta posiciones diferentes entre palabras de igual longitud. Para corregir t errores en todos los casos basta distancia mínima 2t+1."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Decodificar sin separadores",
          "icon": "layers",
          "summary": "Quieres representar A por 0, B por 10 y C por 11. ¿Cómo lees 01011 sin marcas entre símbolos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Decodificar sin separadores",
              "body": "Quieres representar A por 0, B por 10 y C por 11. ¿Cómo lees 01011 sin marcas entre símbolos?",
              "notebook": {
                "model": "Ninguna palabra es prefijo de otra. Lees 0 como A, luego 10 como B y 11 como C. La secuencia queda determinada.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Decodificar sin separadores",
              "kicker": "Cómo se resuelve",
              "body": "En un código prefijo, ninguna palabra de código empieza por otra palabra completa. Esto permite la decodificación inmediata."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si A=0 y B=00, ¿qué puede significar 00?",
              "choices": [
                {
                  "t": "Solo B, por ser más larga",
                  "why": "El mensaje no especifica una regla que descarte dos símbolos A."
                },
                {
                  "t": "B o AA",
                  "ok": true
                }
              ],
              "explain": "Las dos secuencias de símbolos producen la misma cadena de bits."
            }
          ],
          "recap": [
            "En un código prefijo, ninguna palabra de código empieza por otra palabra completa. Esto permite la decodificación inmediata."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Separar detectar de corregir",
          "icon": "layers",
          "summary": "Separar detectar de corregir",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Un código binario contiene 0000 y 1111. ¿Qué puedes garantizar ante cambios de bits?",
              "notebook": {
                "model": "Las dos palabras difieren en cuatro posiciones. Con hasta tres cambios desde una palabra no llegas a la otra, por lo que detectas cualquier alteración de una a tres posiciones. Con un cambio, la palabra enviada sigue siendo la única más cercana.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Recibes 0011 con exactamente dos errores. ¿Qué palabra se envió?",
              "choices": [
                {
                  "t": "Solo 0000",
                  "why": "La distancia desde 1111 también es dos."
                },
                {
                  "t": "Ambas son posibles",
                  "ok": true
                }
              ],
              "explain": "La esfera de radio dos alrededor de cada palabra contiene 0011."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Quieres corregir siempre dos cambios de bits con solo dos palabras permitidas. ¿Cuál es la longitud mínima y qué palabras sirven?",
              "notebook": {
                "model": "La distancia mínima debe ser al menos 2·2+1=5 para que las bolas de radio dos sean disjuntas. Ninguna pareja de palabras de longitud cuatro tiene esa distancia. En longitud cinco, 00000 y 11111 sí la tienen.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "La esfera de radio dos alrededor de cada palabra contiene 0011."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
