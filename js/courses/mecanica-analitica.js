import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "mecanica-analitica",
  "title": "Mecánica analítica de partículas y sistemas",
  "cover": "motion",
  "subject": "physics",
  "tagline": "De contar movimientos independientes a predecir una órbita en el espacio de fases.",
  "description": "Una cuenta que solo puede deslizarse por un aro sirve para descubrir coordenadas, energía, ecuaciones de Lagrange y el significado del momento canónico.",
  "lessons": [
    {
      "id": "ligaduras",
      widget: {kind:'graph',xmin:-1.5,xmax:1.5,ymin:-1.5,ymax:1.5,equal:true,axes:false,grid:0.5,params:{ang:{label:'Ángulo de la cuenta (grados)',min:0,max:360,step:5,value:35,color:'teal'}},curves:[{param:{x:t=>Math.cos(t),y:t=>Math.sin(t),t0:0,t1:2*Math.PI},color:'blue'}],points:[{x:p=>Math.cos(p.ang*Math.PI/180),y:p=>Math.sin(p.ang*Math.PI/180),color:'coral'}],label:'Una cuenta recorre un aro de radio unidad.'},
      "title": "Contar los movimientos libres",
      "idea": "Una ligadura restringe los movimientos posibles. Una coordenada generalizada q etiqueta las configuraciones que quedan. El número de coordenadas independientes da los grados de libertad.",
      "pregunta": "Una cuenta puntual está obligada a moverse por un aro rígido fijo. ¿Cuántos números independientes necesitas para localizarla?",
      "opciones": [
        "Uno, un ángulo.",
        "Tres, porque el aro está en el espacio."
      ],
      "diagnostico": "Las tres coordenadas cartesianas están relacionadas por el aro.",
      "pasos": [
        "Marca un origen sobre el aro y un sentido de avance. Una vuelta completa representa la misma posición que el ángulo cero.",
        "Para un aro de radio R, la longitud recorrida sobre él es Rθ cuando θ se expresa en radianes. La rapidez es R por el valor absoluto de la velocidad angular."
      ],
      "practica": "Dos cuentas independientes pueden moverse por el mismo aro sin tocarse. ¿Cuántos ángulos necesitas localmente?",
      "respuesta": "Dos.",
      "solucion": "Conocer la posición de una cuenta no fija la de la otra.",
      "reto": "Dos cuentas sobre un aro quedan unidas por un separador que mantiene fija su diferencia angular. ¿Cuántos grados de libertad continuos quedan y por qué?",
      "modelo": "Uno. Al fijar el ángulo de la primera, el separador determina el de la segunda dentro de la configuración elegida."
    },
    {
      "id": "accion",
      "actividades": actividadesPrevias["mecanica-analitica"]["accion"],
      "title": "Energías que gobiernan un movimiento",
      "idea": "El lagrangiano mecánico usual se escribe L=T−V. T es energía cinética y V energía potencial. Para una masa m con desplazamiento x y velocidad v, T=mv²/2 y para un muelle de rigidez k, V=kx²/2.",
      "pregunta": "En un muelle ideal comprimido y quieto, ¿puede existir energía aunque su masa esté momentáneamente en reposo?",
      "opciones": [
        "Sí, energía potencial elástica.",
        "No, toda energía mecánica requiere rapidez."
      ],
      "diagnostico": "El muelle deformado puede acelerar la masa después de soltarla.",
      "pasos": [
        "Con m=2 kg, v=3 m/s, k=4 N/m y x=1 m, las energías son 9 J y 2 J.",
        "El lagrangiano vale 7 J en ese instante. La energía mecánica T+V vale 11 J. Son dos combinaciones diferentes de los mismos datos."
      ],
      "practica": "Cuando la masa pasa por x=0, ¿qué relación tienen L y la energía total con esa referencia de V?",
      "respuesta": "Coinciden.",
      "solucion": "Allí V=0 por la referencia escogida y ambos valores se reducen a T.",
      "reto": "Una ficha solo indica que el lagrangiano vale cero para una masa en un muelle ideal, con energía potencial cero en el equilibrio. ¿Puedes concluir que está quieta en el equilibrio?",
      "modelo": "No. L=0 indica T=V. Ambas pueden valer cero, o ambas pueden ser positivas en un punto por el que la masa se mueve."
    },
    {
      "id": "ecuacion",
      "title": "De una energía a una aceleración",
      "idea": "En una coordenada x, la ecuación de Euler y Lagrange es d/dt(∂L/∂v)=∂L/∂x. Una derivada parcial cambia solo la variable indicada. La derivada temporal sigue el movimiento real.",
      "pregunta": "Si duplicas la elongación de un muelle ideal, ¿hacia dónde apunta su fuerza al soltarlo?",
      "opciones": [
        "Hacia el equilibrio.",
        "En el sentido de alejarse aún más del equilibrio."
      ],
      "diagnostico": "La energía potencial crece al alejarse y la fuerza elástica es restauradora.",
      "pasos": [
        "Para L=mv²/2−kx²/2 resulta ∂L/∂v=mv y ∂L/∂x=−kx. Con m constante se obtiene ma=−kx.",
        "Con k=8 N/m, m=2 kg y x=0,5 m, la fuerza vale −4 N y la aceleración −2 m/s². El signo señala el sentido de retorno."
      ],
      "practica": "La misma masa está en x=−0,25 m. ¿Hacia dónde empieza a acelerarse y cuánto?",
      "respuesta": "Hacia x positivo, con 1 m/s².",
      "solucion": "La fuerza es −8·(−0,25)=2 N y al dividir entre 2 kg queda 1 m/s².",
      "reto": "Una masa de 3 kg sujeta a un muelle lineal ideal sin rozamiento tiene aceleración −4 m/s² en x=0,2 m, con el origen en el equilibrio. ¿Qué aceleración tendría en x=−0,1 m?",
      "modelo": "El cociente a/x vale −20 s⁻². Al cambiar x a −0,1 m, a pasa a +2 m/s²."
    },
    {
      "id": "fase",
      "title": "Posición y momento",
      "idea": "El momento canónico es p=∂L/∂v. Para la masa y el muelle usuales es p=mv. Un punto (x,p) en el espacio de fases indica posición y momento. La energía hamiltoniana aquí es H=p²/(2m)+kx²/2.",
      "pregunta": "Una fotografía muestra una masa en x=0. ¿Te dice por sí sola si va hacia la izquierda o hacia la derecha?",
      "opciones": [
        "No.",
        "Sí, porque está en el centro."
      ],
      "diagnostico": "La misma posición admite velocidades de sentidos opuestos.",
      "pasos": [
        "En un oscilador sin rozamiento, la energía se conserva. Fijar H positiva dibuja una elipse en el plano (x,p).",
        "En los extremos de x, p=0. Al pasar por x=0, toda la energía es cinética y el valor absoluto de p es máximo."
      ],
      "practica": "Con m=2 kg y H=4 J, ¿qué valores de p son posibles en x=0?",
      "respuesta": "+4 o −4 kg·m/s.",
      "solucion": "p²/(2m)=4 da p²=16. El signo distingue los sentidos.",
      "reto": "Una gráfica de un oscilador muestra que cada regreso a x=0 tiene menor valor absoluto del momento. ¿Es compatible con el mismo oscilador ideal aislado de parámetros fijos?",
      "modelo": "No. En x=0 la energía es p²/(2m), que estaría disminuyendo. El rozamiento o el intercambio de energía con otro sistema son posibles explicaciones."
    },
{
  "id": "simetria",
  "title": "Una coordenada ausente deja una huella",
  "idea": "Una coordenada es cíclica si L no depende explícitamente de ella. La ecuación de Euler y Lagrange da entonces dp/dt=0 para el momento conjugado p. La coordenada puede cambiar aunque su momento se conserve.",
  "pregunta": "Una mesa sin rozamiento carece de marcas especiales en la dirección horizontal x. Si el potencial solo depende de y, ¿puede ejercer una fuerza en x?",
  "opciones": [
    "No en ese modelo.",
    "Sí, por el simple hecho de que el objeto se mueva en x."
  ],
  "diagnostico": "La dependencia espacial del potencial determina la fuerza conservativa.",
  "pasos": [
    "En coordenadas polares para una partícula en un potencial central, L=m(ṙ²+r²θ̇²)/2−V(r). No aparece el valor de θ.",
    "Su momento conjugado es pθ=mr²θ̇. Al reducirse el radio, puede aumentar la rapidez angular de modo que el producto permanezca constante."
  ],
  "practica": "Una partícula bajo fuerza central pasa de radio r a r/2. Si el momento angular es no nulo, ¿por qué factor cambia θ̇?",
  "respuesta": "Se multiplica por cuatro.",
  "solucion": "El factor r² baja a una cuarta parte. Mantener pθ exige cuadruplicar θ̇.",
  "reto": "Una partícula puntual pasa de radio 3 m a radio 2 m bajo fuerza central. Al principio su componente tangencial de velocidad era 4 m/s. ¿Qué componente tangencial tiene al final?",
  "modelo": "El momento angular es mr·v tangencial. Su conservación da (3 × 4)/2=6 m/s en el mismo sentido. Esto determina la componente tangencial, no la radial."
}
  ]
});
