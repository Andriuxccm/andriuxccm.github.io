import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "fisica-atomica-molecular",
  "title": "Física atómica y molecular",
  "cover": "spectroscopy",
  "subject": "physics",
  "tagline": "De contar líneas de luz a reconstruir la estructura de un átomo o una molécula.",
  "description": "Interpreta niveles electrónicos, momento angular y vibraciones de enlaces. Al final tendrás que decidir qué información se puede extraer de un espectro incompleto.",
  "lessons": [
    {
      "id": "niveles",
      widget: {kind:'figure',w:410,h:190,label:'Tres líneas horizontales representan niveles atómicos a 0, 2 y 5 eV.',draw:({s})=>[0,2,5].flatMap(e=>[s('line',{x1:95,x2:318,y1:155-24*e,y2:155-24*e,stroke:'var(--blue)','stroke-width':5}),s('text',{x:78,y:160-24*e,'text-anchor':'end',fill:'var(--ink)',text:e+' eV'})])},
      "title": "Una escalera de energías",
      "idea": "Los estados estacionarios tienen energías permitidas. Para una transición entre dos estados, el fotón emitido o absorbido cumple hf=ΔE, con frecuencia f y constante de Planck h.",
      "pregunta": "Un átomo dispone de niveles a 0, 2 y 5 eV. ¿Podría una caída entre dos de ellos emitir 3 eV en un fotón si la transición está permitida?",
      "opciones": [
        "Sí.",
        "No, porque no hay nivel a 3 eV."
      ],
      "diagnostico": "La luz registra una diferencia de energías, no la altura absoluta de un nivel.",
      "pasos": [
        "En una caída de 5 a 2 eV, ΔE=3 eV. Una caída de 5 a 0 daría 5 eV si estuviera permitida.",
        "Las reglas de selección y las poblaciones influyen en las líneas observadas. Que una diferencia exista no garantiza una línea intensa."
      ],
      "practica": "Un átomo inicialmente en 2 eV absorbe un fotón de 3 eV. ¿Qué nivel del ejemplo podría alcanzar?",
      "respuesta": "El de 5 eV.",
      "solucion": "La energía final debe subir 3 eV respecto de su estado inicial.",
      "reto": "Se observan fotones de 1 y 2 eV. Un informe asegura que las energías absolutas de dos niveles son exactamente 1 y 2 eV. ¿Se deduce eso?",
      "modelo": "No. Las líneas fijan diferencias y pueden venir de varias parejas. Trasladar todos los niveles por la misma constante preserva las líneas."
    },
    {
      "id": "hidrogeno",
      "title": "Reconstruir una serie atómica",
      "idea": "n es el número cuántico principal. La energía de enlace es la necesaria para llegar al continuo desde el estado ligado. El modelo ideal omite correcciones finas y campos externos.",
      "pregunta": "En el modelo de hidrógeno Eₙ=−13,6 eV/n², ¿es más fácil ionizar desde n=2 o desde n=1?",
      "opciones": [
        "Desde n=2.",
        "Desde n=1."
      ],
      "diagnostico": "El umbral de ionización está en 0 eV. El nivel n=2 está más cerca de cero.",
      "pasos": [
        "E₁=−13,6 eV y E₂=−3,4 eV. Ionizar desde n=2 requiere al menos 3,4 eV, mientras que desde n=1 cuesta 13,6 eV.",
        "La transición de n=2 a n=1 produce unos 10,2 eV. La suma 10,2+3,4=13,6 comprueba la contabilidad energética."
      ],
      calculo: {"answer": 0.85, "unit": "eV"},
      "practica": "Un átomo de hidrógeno ideal está en n=4. ¿Cuánto necesita como mínimo para ionizarse?",
      "respuesta": "0,85 eV.",
      "solucion": "13,6/16=0,85 eV.",
      "reto": "Dos átomos de hidrógeno aislados reciben cada uno un fotón de 4 eV. Uno está en n=1 y el otro en n=2. La energía de ionización desde el estado fundamental es 13,6 eV. ¿En cuál es energéticamente posible la ionización y con qué exceso de energía?",
      "modelo": "Desde n=1 faltan 9,6 eV. Desde n=2 el umbral es 3,4 eV y quedan 0,6 eV para energía cinética total. Que sea posible no garantiza que cada fotón sea absorbido."
    },
    {
      "id": "rotacion",
      "actividades": actividadesPrevias["fisica-atomica-molecular"]["rotacion"],
      "title": "La molécula que gira",
      "idea": "En el rotor rígido Eⱼ=BJ(J+1), donde J=0,1,2,… y B=ℏ²/(2I) en unidades de energía. I es el momento de inercia y ℏ es h dividido por 2π.",
      "pregunta": "Dos átomos unidos forman un rotor rígido. Si aumenta la distancia entre ellos, ¿aumenta o disminuye el espaciado típico entre niveles rotacionales?",
      "opciones": [
        "Disminuye.",
        "Aumenta."
      ],
      "diagnostico": "Separar las masas aumenta el momento de inercia. La energía para un mismo momento angular disminuye.",
      "pasos": [
        "Si B=0,5 meV, los tres primeros niveles valen 0, 1 y 3 meV.",
        "Para pasos J→J+1, los saltos valen 2B(J+1): entre 0 y 1 se necesita 1 meV; entre 1 y 2, 2 meV."
      ],
      "practica": "Dos moléculas ideales tienen el mismo enlace, pero la segunda tiene el doble de I. ¿Qué pasa con B?",
      "respuesta": "Se reduce a la mitad.",
      "solucion": "B es inversamente proporcional al momento de inercia.",
      "reto": "Se observan líneas rotacionales consecutivas a 6 y 9 meV en un rotor ideal con saltos J→J+1. ¿Cuánto vale B y cuál es el J inferior de la línea a 6 meV?",
      "modelo": "Las separaciones entre líneas consecutivas valen 2B=3 meV, así que B=1,5 meV. Para la primera, 6=3(J+1) y J=1."
    },
    {
      "id": "vibracion",
      "title": "El enlace como oscilador",
      "idea": "Para vibraciones pequeñas, ω=√(k/μ). k es la rigidez del enlace y μ=m₁m₂/(m₁+m₂) la masa reducida. En la aproximación armónica, Eᵥ=(v+1/2)ℏω.",
      "pregunta": "Si un enlace se vuelve cuatro veces más rígido sin variar las masas, ¿cómo cambia su frecuencia de pequeña vibración?",
      "opciones": [
        "Se duplica.",
        "Se cuadruplica."
      ],
      "diagnostico": "La rigidez aparece dentro de una raíz cuadrada.",
      "pasos": [
        "Si las masas son iguales a m, μ=m/2. Al duplicar ambas masas con k fija, μ se duplica.",
        "La frecuencia y el espaciado entre niveles disminuyen por un factor 1/√2. Eso permite distinguir cambios isotópicos y cambios del enlace cuando se dispone de más datos."
      ],
      "practica": "Si k y μ se duplican simultáneamente, ¿se mueve la frecuencia ideal?",
      "respuesta": "No.",
      "solucion": "El cociente k/μ no varía.",
      "reto": "El espectro vibracional de dos moléculas muestra la misma separación entre niveles. ¿Demuestra eso que tienen la misma rigidez?",
      "modelo": "Solo fija la misma razón k/μ en el modelo armónico. Una molécula con el doble de masa reducida y el doble de rigidez tendría el mismo espaciado."
    },
    {
      "id": "identificacion",
      "title": "Reconocer una firma molecular incompleta",
      "idea": "Una sustitución isotópica conserva aproximadamente la superficie de energía electrónica. Si la distancia de enlace y su rigidez cambian poco, B rotacional escala como 1/μ y la frecuencia vibracional como 1/√μ. Este diagnóstico requiere conocer la transición que se está comparando.",
      "pregunta": "Una línea aislada se desplaza a menor frecuencia al reemplazar un átomo por otro más pesado. ¿Basta para decidir que es vibracional y no rotacional?",
      "opciones": [
        "No, ambos tipos de movimiento pueden bajar su frecuencia.",
        "Sí, solo las vibraciones dependen de la masa."
      ],
      "diagnostico": "Tanto la masa reducida como el momento de inercia cambian al sustituir el isótopo.",
      "pasos": [
        "Supón que μ pasa de 4 a 9 unidades manteniendo las restantes hipótesis. Una separación rotacional comparable pasa a 4/9 de su valor inicial.",
        "La frecuencia vibracional pasaría a √(4/9)=2/3. Medir ambas razones en más de una línea aporta más evidencia que el mero signo del desplazamiento."
      ],
      "practica": "Si μ se cuadruplica, ¿qué dos razones nueva/antigua predicen los dos modelos?",
      "respuesta": "1/4 para separaciones rotacionales y 1/2 para vibracionales.",
      "solucion": "Una razón depende linealmente del inverso de la masa reducida; la otra usa la raíz.",
      "reto": "Tras sustituir un isótopo de una molécula diatómica, la masa reducida μ se duplica. Una familia de líneas cambia su separación característica de 12 a 6 unidades y otra de 100 a cerca de 71. ¿Qué familia atribuirías a rotaciones y cuál a vibraciones? ¿Qué supuesto comprobarías?",
      "modelo": "La razón 1/2 de la primera encaja con separación rotacional y aproximadamente 1/√2 de la segunda con vibración. Comprueba asignación de las transiciones, misma geometría, rigidez y resolución suficiente para distinguir las razones."
    }
  ]
});
