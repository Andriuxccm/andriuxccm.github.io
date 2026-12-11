import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "computacion-cientifica",
  "title": "Computación científica: convergencia y reproducibilidad",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "numerics",
  "level": "Avanzado",
  "tagline": "Refinar una malla · Comprobar una implementación · Detectar cancelación numérica",
  "description": "Un método da errores 0,08 y 0,02 al pasar de paso h a h/2. Si el error se comporta como Chᵖ, ¿qué orden sugieren?",
  "chapters": [
    {
      "title": "Computación científica: convergencia y reproducibilidad",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Refinar una malla",
          "icon": "layers",
          "summary": "Un método da errores 0,08 y 0,02 al pasar de paso h a h/2. Si el error se comporta como Chᵖ, ¿qué orden sugieren?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Refinar una malla",
              "body": "Un método da errores 0,08 y 0,02 al pasar de paso h a h/2. Si el error se comporta como Chᵖ, ¿qué orden sugieren?",
              "notebook": {
                "model": "El cociente es 4. Al dividir h entre dos, el error teórico cae por un factor 2ᵖ. Resuelve 2ᵖ=4: p=2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Refinar una malla",
              "kicker": "Cómo se resuelve",
              "body": "El orden observado estima la rapidez de convergencia en el régimen donde domina el término principal del error."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Con ese orden, ¿qué error esperarías tras otra reducción a la mitad?",
              "answer": 0.005,
              "explain": "0,02/4=0,005. Compruébalo con una corrida más.",
              "wrong": [
                {
                  "v": 0.01,
                  "why": "El factor de reducción es cuatro."
                }
              ]
            }
          ],
          "recap": [
            "El orden observado estima la rapidez de convergencia en el régimen donde domina el término principal del error."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Comprobar una implementación",
          "icon": "layers",
          "summary": "Dos programas coinciden en un ejemplo. ¿Cómo pondrías a prueba que ambos calculan correctamente una integral?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comprobar una implementación",
              "body": "Dos programas coinciden en un ejemplo. ¿Cómo pondrías a prueba que ambos calculan correctamente una integral?",
              "notebook": {
                "model": "Usa funciones cuya integral conozcas, varios tamaños de malla y un caso límite. Registra parámetros, versión y criterio de parada. Analiza el error al refinar.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comprobar una implementación",
              "kicker": "Cómo se resuelve",
              "body": "Para probar un programa que resuelve −u″=f en [0,1], elige primero u=x(1−x). Al derivar obtienes f=2 y los extremos u(0)=u(1)=0. Introduce esos datos en el programa y compara su salida con la curva elegida. Esa es una prueba con solución manufacturada."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué prueba detecta mejor un error de signo en los límites?",
              "choices": [
                {
                  "t": "Intercambiar los extremos y comprobar que la integral cambia de signo",
                  "ok": true
                },
                {
                  "t": "Repetir el mismo caso sin modificar entradas",
                  "why": "Eso comprueba repetibilidad, no la identidad del signo."
                }
              ],
              "explain": "La integral orientada debe satisfacer I(a,b)=−I(b,a)."
            }
          ],
          "recap": [
            "Para probar un programa que resuelve −u″=f en [0,1], elige primero u=x(1−x). Al derivar obtienes f=2 y los extremos u(0)=u(1)=0. Introduce esos datos en el programa y compara su salida con la curva elegida. Esa es una prueba con solución manufacturada."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Detectar cancelación numérica",
          "icon": "layers",
          "summary": "Para x positivo y muy pequeño quieres calcular √(1+x)−1. ¿Por qué conviene reformular la expresión?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Detectar cancelación numérica",
              "body": "Para x positivo y muy pequeño quieres calcular √(1+x)−1. ¿Por qué conviene reformular la expresión?",
              "notebook": {
                "model": "Los dos términos son muy próximos. Al restar aproximaciones puedes perder cifras significativas. Multiplica numerador y denominador por √(1+x)+1 para obtener x/(√(1+x)+1).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Detectar cancelación numérica",
              "kicker": "Cómo se resuelve",
              "body": "La cancelación puede amplificar el efecto del redondeo en una resta. Expresiones equivalentes en aritmética exacta pueden comportarse de forma distinta en coma flotante."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿A qué se aproxima el cociente entre esa expresión y x al tender x a cero por la derecha?",
              "choices": [
                {
                  "t": "0",
                  "why": "La expresión original tiende a cero, pero aquí la divides por x."
                },
                {
                  "t": "1/2",
                  "ok": true
                }
              ],
              "explain": "Tras la reformulación queda 1/(√(1+x)+1), cuyo límite es 1/2."
            }
          ],
          "recap": [
            "La cancelación puede amplificar el efecto del redondeo en una resta. Expresiones equivalentes en aritmética exacta pueden comportarse de forma distinta en coma flotante."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Medir el orden sin solución exacta",
          "icon": "layers",
          "summary": "Medir el orden sin solución exacta",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Tres mallas de pasos h, h/2 y h/4 producen 1,40, 1,10 y 1,025. Si domina un error Chᵖ, ¿qué orden sugieren las diferencias?",
              "notebook": {
                "model": "Resta resultados consecutivos. Las diferencias son 0,30 y 0,075. Su cociente es 4. Bajo el modelo de término dominante ese cociente es aproximadamente 2ᵖ, de modo que p≈2.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Con ese modelo exacto, ¿qué valor límite estimas a partir de las dos últimas mallas?",
              "choices": [
                {
                  "t": "1,025",
                  "why": "El resultado de la malla fina aún conserva una cuarta parte del error de la anterior."
                },
                {
                  "t": "1,000",
                  "ok": true
                }
              ],
              "explain": "Resta 0,075/(4−1)=0,025 del último resultado para extrapolar el límite."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "En otra simulación, dos mallas sucesivas dan resultados idénticos al redondear a dos decimales. ¿Prueba eso que el error es cero?",
              "notebook": {
                "model": "No se puede calcular el orden dividiendo diferencias redondeadas nulas. Conserva más cifras, prueba otra malla y contrasta con un problema de solución conocida. Dos redondeos iguales pueden ocultar un error sistemático o diferencias pequeñas.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Resta 0,075/(4−1)=0,025 del último resultado para extrapolar el límite."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
