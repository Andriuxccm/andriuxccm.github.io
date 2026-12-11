import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "tfg-modelizacion",
  "title": "Modelización y proyecto de fin de grado",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "statistics",
  "level": "Avanzado",
  "tagline": "Elegir una pregunta contrastable · Validar fuera de la muestra",
  "description": "Quieres modelar la espera en una biblioteca. ¿Qué observarías para saber si abrir otra mesa ayuda?",
  "chapters": [
    {
      "title": "Modelización y proyecto de fin de grado",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Elegir una pregunta contrastable",
          "icon": "layers",
          "summary": "Quieres modelar la espera en una biblioteca. ¿Qué observarías para saber si abrir otra mesa ayuda?",
          "steps": [
            {
              widget: figurasEtapa['tfg-modelizacion'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir una pregunta contrastable",
              "body": "Quieres modelar la espera en una biblioteca. ¿Qué observarías para saber si abrir otra mesa ayuda?",
              "notebook": {
                "model": "Define espera como minutos desde la llegada hasta la atención. Registra hora de llegada, inicio del servicio y número de mesas abiertas. Compara periodos con demanda similar.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir una pregunta contrastable",
              "kicker": "Cómo se resuelve",
              "body": "Una variable observable tiene una regla de medida. Un supuesto simplifica el sistema y debe poder ponerse a prueba."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si se abre otra mesa solo en las horas punta, ¿demuestra una espera mayor que la mesa empeora la atención?",
              "choices": [
                {
                  "t": "Sí, basta comparar medias",
                  "why": "Los grupos comparados reciben cantidades distintas de visitantes."
                },
                {
                  "t": "No, cambia también la demanda",
                  "ok": true
                }
              ],
              "explain": "Compara a igual demanda o diseña una asignación que permita separar los efectos."
            }
          ],
          "recap": [
            "Una variable observable tiene una regla de medida. Un supuesto simplifica el sistema y debe poder ponerse a prueba."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Validar fuera de la muestra",
          "icon": "layers",
          "summary": "Ajustas una curva con los datos del lunes y quieres predecir el martes. ¿Qué datos reservarías?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Validar fuera de la muestra",
              "body": "Ajustas una curva con los datos del lunes y quieres predecir el martes. ¿Qué datos reservarías?",
              "notebook": {
                "model": "Guarda registros posteriores sin usarlos para seleccionar parámetros. Mide el error al predecir esos registros y compara con una regla sencilla, como usar la media de la misma franja.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Validar fuera de la muestra",
              "kicker": "Cómo se resuelve",
              "body": "La validación fuera de muestra estima el rendimiento en observaciones nuevas. Una partición temporal conserva el sentido de la predicción."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puedes ajustar repetidamente el modelo al conjunto de prueba y seguir tratándolo como evaluación independiente?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, si no cambian los registros",
                  "why": "Las decisiones de diseño ya han usado sus resultados."
                }
              ],
              "explain": "Reserva otro conjunto final o planifica una evaluación anidada."
            }
          ],
          "recap": [
            "La validación fuera de muestra estima el rendimiento en observaciones nuevas. Una partición temporal conserva el sentido de la predicción."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Validar una predicción con datos reservados",
          "icon": "layers",
          "summary": "Validar una predicción con datos reservados",
          "steps": [
            {
              "type": "explain",
              "title": "Pronosticas esperas de 4, 6 y 8 minutos en tres turnos futuros y observas 5, 5 y 11. ¿Qué error tiene tu modelo?",
              "body": "Resta predicción menos observación: −1,1,−3. Toma magnitudes 1,1,3 y promedia: 5/3 minutos. Declara qué turnos reservaste y cuándo ajustaste el modelo.",
              "after": "El error absoluto medio promedia las magnitudes de los residuos y conserva la unidad de la variable."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "La regla de referencia siempre predice 6. ¿Qué error absoluto medio obtiene en esos turnos?",
              "choices": [
                {
                  "t": "7/3 minutos",
                  "ok": true
                },
                {
                  "t": "1 minuto",
                  "why": "El tercer turno tiene error de 5 minutos."
                }
              ],
              "explain": "La referencia comete errores absolutos 1,1,5. Su media es 7/3 minutos."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Prueba este resultado que la predicción será mejor en días festivos si los tres turnos eran laborables?",
              "choices": [
                {
                  "t": "No, falta evidencia para ese régimen",
                  "ok": true
                },
                {
                  "t": "Sí, porque la diferencia media aquí es positiva",
                  "why": "Cambiar la demanda puede cambiar los errores de los dos métodos."
                }
              ],
              "explain": "Reserva turnos festivos o justifica el supuesto de invariancia; compara ambas reglas bajo las condiciones donde se usarán."
            }
          ],
          "recap": [
            "El error absoluto medio promedia las magnitudes de los residuos y conserva la unidad de la variable."
          ]
        },
        {
          "id": "proyecto-razonado",
          "icon": "layers",
          "summary": "Del enunciado a una decisión contrastable",
          "title": "Del enunciado a una decisión contrastable",
          "steps": [
            {
              "type": "explain",
              "title": "¿Puede una regla pronosticar la siguiente semana?",
              "body": "Un quiosco vendió 20, 24 y 28 ejemplares en las tres primeras semanas. Compara una regla constante igual a la media de esas tres semanas con otra que aumenta en 4 cada semana desde 20. Antes de usar la cuarta semana, anota las dos predicciones. Luego evalúalas sabiendo que se vendieron 27 ejemplares. Propón cómo seguir el estudio.",
              "notebook": {
                "model": "La media inicial es 24 y el modelo creciente predice 32. Los errores absolutos al observar 27 son 3 y 5. Con ese criterio gana el modelo constante en la semana reservada. Un punto es poca evidencia. Congela las reglas, recoge más semanas y registra cierres o promociones para interpretar desviaciones.",
                "criteria": "Identifica respuesta, unidad y fecha. Ajusta sin la cuarta observación, calcula los dos errores y propone cómo reunir una evaluación más informativa."
              }
            },
            {
              "type": "explain",
              "title": "¿Qué parte del retraso quieres reducir?",
              "body": "Un autobús registra retrasos en minutos. Tres viajes de una ruta habitual arrojaron (0,0,12) y tres de una ruta alternativa (3,3,3). Define una pregunta de investigación y elige una ruta con dos objetivos distintos. Decide qué datos nuevos tomarías antes de cambiar el horario.",
              "notebook": {
                "model": "Si se minimiza el retraso medio, la habitual promedia 4 y la alternativa 3. Si se maximiza la frecuencia de llegar con un máximo de 2 minutos de retraso, la habitual logra 2/3 y la alternativa 0/3. La elección depende del objetivo del servicio. Compara ambas rutas durante varias franjas y días equiparables, conservando el mismo criterio.",
                "criteria": "Declara ambos objetivos antes de recomendar, calcula las cuatro medidas y explica cómo controlarías al menos una diferencia entre los viajes."
              }
            },
            {
              "type": "explain",
              "title": "¿Cuánta agua se perdió realmente?",
              "body": "Un depósito vertical de sección constante de 2 m² tenía un nivel de 1,20 m a las 9 y 1,05 m a las 10. En ese intervalo una bomba extrajo 0,20 m³. Compara dos explicaciones para el resto del descenso, una fuga y una lectura imprecisa. Cada lectura puede desviarse hasta 0,03 m en cualquier sentido. ¿Qué observación separarías para la siguiente prueba?",
              "notebook": {
                "model": "Con las lecturas centrales, el volumen disminuyó 2·0,15=0,30 m³. Descontar la extracción deja 0,10 m³. El descenso real de nivel podría estar entre 0,09 y 0,21 m. El volumen residual estaría entre −0,02 y 0,22 m³, e incluye cero. Si se sabe que no hay entradas, la pérdida física no puede ser negativa. Con bomba parada y sin otras entradas o salidas, repite lecturas calibradas durante más tiempo. Una pérdida persistente superior al margen refuerza la hipótesis de fuga.",
                "criteria": "Relaciona altura y volumen, calcula el intervalo de error de una diferencia y explica por qué las mediciones actuales admiten más de una explicación."
              }
            }
          ],
          "recap": [
            "Identifica respuesta, unidad y fecha. Ajusta sin la cuarta observación, calcula los dos errores y propone cómo reunir una evaluación más informativa.",
            "Declara ambos objetivos antes de recomendar, calcula las cuatro medidas y explica cómo controlarías al menos una diferencia entre los viajes.",
            "Relaciona altura y volumen, calcula el intervalo de error de una diferencia y explica por qué las mediciones actuales admiten más de una explicación."
          ]
        }
      ]
    }
  ]
};
