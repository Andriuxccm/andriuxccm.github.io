import { practicasManipulables } from './_practica-manipulable.js';
import { figures } from './_ampliacion-figuras.js';
import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "antes-de-contar",
  "title": "Antes de contar: clasificar, ordenar y medir",
  "stage": "Entrada a la escuela",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Cambiar de criterio · Emparejar antes de contar · Conservar el número",
  "description": "Pon juntos un botón rojo redondo, uno rojo cuadrado y uno azul redondo. ¿Cuáles guardarías juntos por su forma?",
  "chapters": [
    {
      "title": "Antes de contar: clasificar, ordenar y medir",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Cambiar de criterio",
          "icon": "layers",
          "summary": "Pon juntos un botón rojo redondo, uno rojo cuadrado y uno azul redondo. ¿Cuáles guardarías juntos por su forma?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambiar de criterio",
              "body": "Pon juntos un botón rojo redondo, uno rojo cuadrado y uno azul redondo. ¿Cuáles guardarías juntos por su forma?"
            },
            {
              "type": "explain",
              "title": "Cambiar de criterio",
              "kicker": "Cómo se resuelve",
              "body": "Mira solo el borde. El rojo redondo y el azul redondo van juntos. Si cambias la regla al color, ahora van juntos los dos rojos.",
              "after": "Clasificar es agrupar siguiendo una regla. Un botón puede pertenecer al grupo rojo y al redondo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si agrupas por color, ¿dónde va un botón azul cuadrado?",
              "choices": [
                {
                  "t": "Con el rojo cuadrado",
                  "why": "Has mirado la forma. Ahora la regla es el color."
                },
                {
                  "t": "Con el azul redondo",
                  "ok": true
                }
              ],
              "explain": "Los dos botones azules comparten el color aunque tengan formas distintas."
            }
          ],
          "recap": [
            "Clasificar es agrupar siguiendo una regla. Un botón puede pertenecer al grupo rojo y al redondo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Emparejar antes de contar",
          "icon": "layers",
          "summary": "Hay tres muñecos y dos gorros. ¿Cómo ves si faltan gorros sin contar en voz alta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Emparejar antes de contar",
              "body": "Hay tres muñecos y dos gorros. ¿Cómo ves si faltan gorros sin contar en voz alta?"
            },
            {
              "type": "explain",
              "title": "Emparejar antes de contar",
              "kicker": "Cómo se resuelve",
              "body": "Pon un gorro a cada muñeco hasta que no queden gorros. Un muñeco queda sin gorro. Falta uno.",
              "after": "Emparejar es unir uno con uno. Si sobra algo en un grupo, ese grupo tiene más."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Pones una taza junto a cada plato y sobran dos tazas. ¿Qué hay más?",
              "choices": [
                {
                  "t": "Tazas",
                  "ok": true
                },
                {
                  "t": "Platos",
                  "why": "Mira qué objetos quedaron sin pareja."
                }
              ],
              "explain": "Cada plato ya tiene una taza. Las dos tazas sueltas son las que sobran."
            }
          ],
          "recap": [
            "Emparejar es unir uno con uno. Si sobra algo en un grupo, ese grupo tiene más."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Conservar el número",
          "icon": "layers",
          "summary": "Haz una fila con cinco botones. Sepáralos sin añadir ninguno. ¿Ahora hay más?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Conservar el número",
              "body": "Haz una fila con cinco botones. Sepáralos sin añadir ninguno. ¿Ahora hay más?"
            },
            {
              "type": "explain",
              "title": "Conservar el número",
              "kicker": "Cómo se resuelve",
              "body": "Toca un botón por cada palabra: uno, dos, tres, cuatro, cinco. La fila es más larga, pero siguen siendo cinco.",
              "after": "La última palabra al contar indica el total. La posición cambia sin cambiar la cantidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Pones los cinco botones en un círculo. ¿Cuántos hay?",
              "choices": [
                {
                  "t": "Seis",
                  "why": "Cerrar la fila no añade un botón."
                },
                {
                  "t": "Cinco",
                  "ok": true
                }
              ],
              "explain": "Puedes empezar en otro botón y contar una sola vez cada uno."
            }
          ],
          "recap": [
            "La última palabra al contar indica el total. La posición cambia sin cambiar la cantidad."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Cantidad, orden y cero",
          "icon": "layers",
          "summary": "Tres personas esperan en fila. Señala la tercera. ¿Cuántas personas has señalado?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cantidad, orden y cero",
              "body": "Tres personas esperan en fila. Señala la tercera. ¿Cuántas personas has señalado?"
            },
            {
              "type": "explain",
              "title": "Cantidad, orden y cero",
              "kicker": "Cómo se resuelve",
              "body": "Señalas solo una. «Tercera» indica dónde está. «Tres personas» indica cuántas hay en toda la fila.",
              "after": "Un ordinal indica posición. Cero expresa que no hay ningún elemento en el grupo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Sacas la última ficha de una caja. ¿Cuántas quedan dentro?",
              "choices": [
                {
                  "t": "Cero",
                  "ok": true
                },
                {
                  "t": "Una",
                  "why": "La ficha que tienes en la mano ya no está en la caja."
                }
              ],
              "explain": "La caja está vacía."
            }
          ],
          "recap": [
            "Un ordinal indica posición. Cero expresa que no hay ningún elemento en el grupo."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Descomponer",
          "icon": "layers",
          "summary": "Tienes cinco fichas. Escondes dos bajo una taza. ¿Cuántas se ven?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Descomponer",
              "body": "Tienes cinco fichas. Escondes dos bajo una taza. ¿Cuántas se ven?"
            },
            {
              "type": "explain",
              "title": "Descomponer",
              "kicker": "Cómo se resuelve",
              "body": "Forma cinco con una mano. Baja dos dedos. Quedan tres levantados. Tres y dos vuelven a formar cinco.",
              "after": "Descomponer es separar una cantidad en partes que juntas forman el total."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "De cinco fichas ves una. ¿Cuántas están tapadas?",
              "choices": [
                {
                  "t": "Seis",
                  "why": "Las tapadas son una parte de las cinco."
                },
                {
                  "t": "Cuatro",
                  "ok": true
                }
              ],
              "explain": "Una visible y cuatro escondidas hacen cinco."
            }
          ],
          "recap": [
            "Descomponer es separar una cantidad en partes que juntas forman el total."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Seguir un patrón",
          "icon": "layers",
          "summary": "Suena palma, pie, pie, palma, pie, pie. ¿Qué harías después?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Seguir un patrón",
              "body": "Suena palma, pie, pie, palma, pie, pie. ¿Qué harías después?"
            },
            {
              "type": "explain",
              "title": "Seguir un patrón",
              "kicker": "Cómo se resuelve",
              "body": "Encuentra el trozo que se repite: palma, pie, pie. Ya lo has hecho dos veces. Empieza otra vez con palma.",
              "after": "Un patrón repetitivo vuelve a empezar al terminar su bloque."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Rojo, azul, azul, rojo, azul… ¿qué color sigue?",
              "choices": [
                {
                  "t": "Azul",
                  "ok": true
                },
                {
                  "t": "Rojo",
                  "why": "El bloque tiene tres posiciones."
                }
              ],
              "explain": "Falta el segundo azul antes de empezar otra vez."
            }
          ],
          "recap": [
            "Un patrón repetitivo vuelve a empezar al terminar su bloque."
          ]
        },
        {
          "id": "unidad-7",
          "title": "Medir y registrar",
          "icon": "layers",
          "summary": "Mides una mesa con cuatro bloques iguales separados por huecos. ¿Puedes decir que mide cuatro bloques?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Medir y registrar",
              "body": "Mides una mesa con cuatro bloques iguales separados por huecos. ¿Puedes decir que mide cuatro bloques?"
            },
            {
              "type": "explain",
              "title": "Medir y registrar",
              "kicker": "Cómo se resuelve",
              "body": "Acerca los bloques para que se toquen sin montarse. Empieza en un extremo. Cuenta cuántos hacen falta para llegar al otro.",
              "after": "Medir es comparar con una unidad repetida sin huecos ni solapamientos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Cada niño marca su fruta favorita una vez. Hay tres marcas para pera y dos para uva. ¿Cuál han elegido más niños?",
              "choices": [
                {
                  "t": "Uva",
                  "why": "Empareja una marca de pera con cada marca de uva."
                },
                {
                  "t": "Pera",
                  "ok": true
                }
              ],
              "explain": "Queda una marca de pera sin pareja."
            }
          ],
          "recap": [
            "Medir es comparar con una unidad repetida sin huecos ni solapamientos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Medir bien y construir un registro",
          "icon": "layers",
          "summary": "Medir bien y construir un registro",
          "steps": [
            {
              "type": "explain",
              "title": "Medir bien y construir un registro",
              "body": "Mueve cuatro bloques iguales sobre una mesa. ¿Qué pasa si dejas huecos?",
              "after": "Junta los bloques por sus extremos. Pon el primero en el borde y desliza los demás hasta tocar el anterior. Con huecos, los bloques no cubren la misma distancia que cuatro bloques juntos."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Una cinta cubre seis bloques juntos desde el principio hasta el final. Si repites con esos mismos bloques, ¿qué esperas?",
              "choices": [
                {
                  "t": "Más si empiezo por el otro extremo",
                  "why": "Cambiar de extremo no cambia la cinta ni los bloques."
                },
                {
                  "t": "Seis bloques otra vez",
                  "ok": true
                }
              ],
              "explain": "Cada bloque conserva su longitud y vuelves a cubrir el mismo tramo."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Tres niñas y dos niños eligen una mascota cada uno. Ves seis marcas. ¿Qué harías?",
              "choices": [
                {
                  "t": "Dar por ganadora la mascota con más marcas",
                  "why": "Hay cinco personas y seis marcas: primero hay que revisar el registro."
                },
                {
                  "t": "Comprobar persona por persona antes de decidir",
                  "ok": true
                }
              ],
              "explain": "Pon una ficha junto a cada persona que ya haya votado. Podrás encontrar la marca sobrante."
            }
          ],
          "recap": [
            "Junta los bloques por sus extremos. Pon el primero en el borde y desliza los demás hasta tocar el anterior. Con huecos, los bloques no cubren la misma distancia que cuatro bloques juntos."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = figures[course.id];
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
course.chapters.find(ch => ch.lessons[0]?.id === 'problemas-de-transferencia').lessons[0].steps.push(practicasManipulables[course.id]);
export default course;
