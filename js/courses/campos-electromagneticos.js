import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "campos-electromagneticos",
  "title": "Campos electromagnéticos y ecuaciones de Maxwell",
  "cover": "emwaves",
  "subject": "physics",
  "tagline": "De contar líneas que atraviesan una superficie a seguir la energía de una onda.",
  "description": "Una caja imaginaria, una espira y un condensador sirven para descubrir qué encierran las cuatro leyes de Maxwell. Para los cálculos usarás áreas, razones de cambio y vectores.",
  "lessons": [
    {
      "id": "flujo",
      widget: {kind:'figure',w:400,h:180,label:'Campo hacia la derecha. Las líneas entran por la cara izquierda y salen por la derecha de una caja cerrada.',draw:({s})=>[
s('rect',{x:120,y:25,width:160,height:130,fill:'var(--blue)',opacity:0.18}),
...[45,90,135].map(y=>s('path',{d:'M50 '+y+'h300m-10 -6l10 6 -10 6',fill:'none',stroke:'var(--teal)','stroke-width':4})),
s('rect',{x:120,y:25,width:160,height:130,fill:'none',stroke:'var(--ink)','stroke-width':3})]},
      "title": "Medir lo que atraviesa una caja",
      "idea": "En una cara plana con campo uniforme, el flujo es EA cos θ. E es la magnitud del campo, A el área y θ el ángulo con la normal exterior. La ley de Gauss dice que el flujo total por una superficie cerrada es Qinterior/ε₀.",
      "pregunta": "Un campo uniforme apunta hacia la derecha y una caja vacía se coloca en su interior. ¿Es cero el flujo eléctrico neto por la superficie cerrada?",
      "opciones": [
        "Sí: entra por un lado y sale por el otro.",
        "No, porque hay campo dentro de la caja."
      ],
      "diagnostico": "El flujo neto cuenta con signo lo que sale y lo que entra.",
      "pasos": [
        "En las dos caras perpendiculares al campo las contribuciones son +EA y −EA. En las caras paralelas el flujo es cero.",
        "Una carga fuera de la caja puede producir campo en ella, pero no cambia la carga encerrada. La ley magnética análoga establece flujo magnético neto cero por una superficie cerrada."
      ],
      "practica": "Una caja encierra +3 nC y −1 nC. ¿Qué carga determina el flujo eléctrico neto?",
      "respuesta": "+2 nC.",
      "solucion": "Suma algebraicamente las cargas interiores. Las exteriores pueden cambiar el campo local.",
      "reto": "Una superficie cerrada registra flujo eléctrico cero. ¿Podría contener cargas? ¿Podría haber campo eléctrico en su superficie?",
      "modelo": "Sí a ambas. Dos cargas opuestas suman cero pero pueden generar campo local. Incluso una carga exterior puede producir campo en una caja vacía."
    },
    {
      "id": "espira",
      "title": "Cambios que inducen una tensión",
      "idea": "La ley de Faraday da ε=−N dΦ/dt. N es el número de vueltas y Φ el flujo por una vuelta. Para un campo uniforme Φ=BA cos θ. El signo expresa que la corriente inducida se opone al cambio que la produce.",
      "pregunta": "Una espira fija está en un campo magnético uniforme, constante y perpendicular a su plano. ¿Se induce tensión por ese campo constante?",
      "opciones": [
        "No, mientras el flujo se mantenga fijo.",
        "Sí, basta con que el campo sea intenso."
      ],
      "diagnostico": "La inducción depende del cambio de flujo, no de su valor constante.",
      "pasos": [
        "En una vuelta el flujo crece de 0,001 a 0,003 Wb en 0,1 s. La magnitud media por vuelta es 0,002/0,1=0,02 V.",
        "Con 50 vueltas iguales resulta 1 V. Para saber la corriente falta la impedancia del circuito y el sentido de referencia."
      ],
      "practica": "¿Se puede cambiar el flujo con intensidad de campo y orientación constantes?",
      "respuesta": "Sí, modificando el área atravesada por el campo.",
      "solucion": "Para una espira deformable, A aparece en BA cos θ.",
      "reto": "Una bobina de 20 vueltas, todas atravesadas por el mismo flujo, registra una tensión inducida media de magnitud 0,4 V durante 0,5 s, sin inversión del signo. ¿Cuánto cambia el flujo por vuelta en magnitud?",
      "modelo": "El cambio total enlazado vale 0,4 × 0,5=0,2 Wb·vuelta. Dividir entre 20 da 0,01 Wb por vuelta."
    },
    {
      "id": "condensador",
      "title": "Un circuito con una separación",
      "idea": "La ley de Ampère-Maxwell relaciona la circulación magnética con la corriente de conducción y con ε₀ dΦE/dt, llamada corriente de desplazamiento en el vacío. ΦE es flujo eléctrico. Este segundo término mide un cambio de campo.",
      "pregunta": "Al cargar un condensador ideal, ¿tienen que cruzar electrones el vacío entre sus placas para que aumente el campo allí?",
      "opciones": [
        "No, se acumulan cargas opuestas en las placas.",
        "Sí, la corriente de conducción atraviesa todo el vacío."
      ],
      "diagnostico": "El hueco puede tener un campo variable aunque no haya transporte de carga libre entre las placas.",
      "pasos": [
        "Para placas grandes y efectos de borde despreciables, ΦE=Q/ε₀ en la región entre placas. Por tanto ε₀ dΦE/dt=dQ/dt.",
        "Si la carga aumenta 6 μC en 3 ms, la corriente media de desplazamiento es 2 mA, igual a la corriente media que llega por el cable."
      ],
      "practica": "Cuando queda una carga fija en las placas, ¿persiste la corriente de desplazamiento?",
      "respuesta": "No, si el campo se mantiene constante.",
      "solucion": "El campo puede seguir siendo intenso, pero su derivada temporal es cero.",
      "reto": "El cable de un condensador ideal con vacío entre las placas transporta 5 mA constantes durante 4 ms. ¿Qué carga llega a una placa y qué carga libre atraviesa el vacío?",
      "modelo": "A la placa llegan 0,005 × 0,004 C=20 μC. La carga libre que atraviesa el vacío es cero."
    },
    {
      "id": "onda",
      "title": "La energía viaja con el campo",
      "idea": "El vector de Poynting es S=(E × B)/μ₀. Indica flujo de energía en W/m². En una onda plana en el vacío, E y B son perpendiculares y sus magnitudes cumplen E=cB.",
      "pregunta": "Una onda electromagnética plana viaja en el vacío. Si el campo eléctrico y el magnético se duplican, ¿por qué factor cambia el flujo de energía?",
      "opciones": [
        "Cuatro.",
        "Dos."
      ],
      "diagnostico": "El flujo es proporcional al producto de los dos campos.",
      "pasos": [
        "Si E apunta hacia +x y B hacia +y, la regla de la mano derecha da S hacia +z. El campo transporta energía en esa dirección.",
        "Un detector perpendicular de 0,2 m² bajo intensidad media uniforme de 10 W/m² recibe 2 W de potencia incidente."
      ],
      calculo: {"answer": 0.5, "unit": "W"},
      "practica": "Si solo absorbe el 25 % de esa potencia, ¿qué potencia absorbe?",
      "respuesta": "0,5 W.",
      "solucion": "Es la cuarta parte de los 2 W incidentes.",
      "reto": "Dos detectores idénticos reciben ondas electromagnéticas planas en el vacío, con igual frecuencia y ángulo de incidencia. En el segundo, la amplitud eléctrica es triple y todo lo demás se mantiene. ¿Qué factor relaciona las potencias medias incidentes?",
      "modelo": "Nueve. El campo magnético también se triplica en una onda plana de vacío y el flujo medio escala con el cuadrado de la amplitud."
    },
{
  "id": "balance",
      "actividades": actividadesPrevias["campos-electromagneticos"]["balance"],
  "title": "Contabilizar la energía que sale de una región",
  "idea": "El balance de Poynting relaciona energía de campo, flujo por la frontera y trabajo sobre las cargas. La orientación exterior cuenta como positiva la potencia saliente. Todos los términos de potencia se expresan en vatios.",
  "pregunta": "Sale potencia electromagnética de una caja sin que entre ninguna. Si la energía del campo dentro permanece constante, ¿puede explicarlo una caja vacía sin fuentes?",
  "opciones": [
    "No, se necesita otra aportación de energía.",
    "Sí, el flujo de energía no afecta al interior."
  ],
  "diagnostico": "Si no hay fuentes ni trabajo material, la salida de energía reduce la energía electromagnética almacenada.",
  "pasos": [
    "Durante 2 s, una caja recibe 7 W y pierde 3 W por radiación. El flujo neto entrante aporta 8 J.",
    "Si las cargas del interior reciben 5 J del campo durante ese intervalo, el campo solo aumenta su energía en 3 J. Esa diferencia evita contar dos veces la energía transferida."
  ],
  "practica": "Una carga absorbe 4 J del campo mientras la frontera deja entrar 4 J netos. ¿Cuánto cambia la energía almacenada en el campo?",
  "respuesta": "0 J.",
  "solucion": "Los 4 J que entran se entregan por completo a la materia.",
  "reto": "Durante 3 s entran 12 W y salen 5 W en una caja. La energía de campo sube 9 J. ¿Cuánta energía neta ha entregado el campo a la materia?",
  "modelo": "Han entrado 21 J netos. Tras guardar 9 J quedan 12 J entregados a la materia."
}
  ]
});
