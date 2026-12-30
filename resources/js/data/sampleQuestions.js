/**
 * Illustrative Saber 11 sample questions per official area.
 * Clearly labeled as illustrative samples in the UI until the live MySQL bank is populated.
 */
export const AREA_META = {
    'lectura-critica': {
        code: 'I',
        focus: 'Comprensión literal, inferencial y postura crítica frente a textos continuos y discontinuos.',
        examFormat: 'Textos argumentativos, literarios e infografías',
        suggestedTime: '65 min en prueba real',
    },
    matematicas: {
        code: 'II',
        focus: 'Interpretación de datos, formulación de modelos y razonamiento cuantitativo.',
        examFormat: 'Gráficas, probabilidad, álgebra y geometría',
        suggestedTime: '75 min en prueba real',
    },
    'sociales-y-ciudadanas': {
        code: 'III',
        focus: 'Pensamiento social, Constitución Política de Colombia y análisis de perspectivas.',
        examFormat: 'Casos ciudadanos, historia y fuentes sociales',
        suggestedTime: '65 min en prueba real',
    },
    'ciencias-naturales': {
        code: 'IV',
        focus: 'Uso comprensivo del conocimiento científico, explicación de fenómenos e indagación.',
        examFormat: 'Biología, química, física y ciencia-tecnología-sociedad',
        suggestedTime: '70 min en prueba real',
    },
    ingles: {
        code: 'V',
        focus: 'Vocabulario en contexto, avisos, conversaciones y comprensión de lectura (A- a B1).',
        examFormat: 'Avisos, textos incompletos y comprensión lectora',
        suggestedTime: '60 min en prueba real',
    },
};

export const SAMPLE_QUESTIONS = {
    'lectura-critica': [
        {
            id: 'lc-1',
            context:
                'En una columna de opinión sobre movilidad urbana se afirma: «Ampliar las avenidas reduce la congestión únicamente durante los primeros meses; luego, la mayor capacidad incentiva el uso del automóvil particular y el tráfico vuelve al mismo nivel».',
            prompt: '¿Qué función cumple la segunda parte de la oración después del punto y coma?',
            options: [
                'Presentar un ejemplo aislado que contradice la idea inicial.',
                'Explicar el mecanismo por el cual el alivio inicial resulta temporal.',
                'Proponer una política pública alternativa para el transporte escolar.',
                'Cuestionar la veracidad de las cifras de tráfico en la ciudad.',
            ],
            correct: 1,
            explanation:
                'Después del punto y coma, el autor expone la causa (demanda inducida de automóviles) que explica por qué el efecto de ampliar avenidas solo dura unos meses.',
        },
        {
            id: 'lc-2',
            context:
                'Un ensayo literario señala que leer ficción no sirve para escapar de la realidad, sino para observarla con una distancia que permite notar detalles que la rutina oculta.',
            prompt: 'De acuerdo con el fragmento, ¿cuál es la tesis principal del autor?',
            options: [
                'La ficción reemplaza la experiencia cotidiana por mundos imaginarios.',
                'Solo los textos históricos ayudan a comprender la vida diaria.',
                'La literatura ofrece una perspectiva que agudiza la observación de lo real.',
                'La rutina impide que las personas disfruten los libros extensos.',
            ],
            correct: 2,
            explanation:
                'El fragmento contrapone la idea de «escapar» con la de «observar con distancia», defendiendo que la ficción afina la atención sobre la realidad.',
        },
    ],
    matematicas: [
        {
            id: 'mat-1',
            context:
                'Un estudiante obtuvo un promedio de 310 puntos en sus primeros 4 simulacros de Saber 11. En el quinto simulacro alcanza 360 puntos.',
            prompt: '¿Cuál será su nuevo promedio al incluir los 5 simulacros?',
            options: ['315 puntos', '320 puntos', '335 puntos', '340 puntos'],
            correct: 1,
            explanation:
                'Los 4 primeros simulacros suman 4 × 310 = 1.240 puntos. Al sumar 360 se obtienen 1.600 puntos totales, que divididos entre 5 dan 320 puntos.',
        },
        {
            id: 'mat-2',
            context:
                'Una papelería vende cuadernos a $6.000 cada uno. Si un colegio compra más de 20 cuadernos, aplica un descuento del 15 % sobre el valor total de la compra.',
            prompt: '¿Cuánto pagará el colegio por 30 cuadernos?',
            options: ['$153.000', '$162.000', '$171.000', '$180.000'],
            correct: 0,
            explanation:
                'El valor sin descuento es 30 × $6.000 = $180.000. El 15 % de $180.000 es $27.000, así que el total a pagar es $180.000 − $27.000 = $153.000.',
        },
    ],
    'sociales-y-ciudadanas': [
        {
            id: 'soc-1',
            context:
                'En un municipio se planea construir una planta de tratamiento cerca de una vereda. La comunidad señala que no fue informada previamente ni pudo presentar observaciones sobre el impacto en el agua.',
            prompt: '¿Qué mecanismo constitucional de participación ciudadana permite a los habitantes solicitar información formal y respuesta oportuna a la alcaldía?',
            options: [
                'El derecho de petición.',
                'La moción de censura.',
                'El estado de conmoción interior.',
                'El indulto presidencial.',
            ],
            correct: 0,
            explanation:
                'El artículo 23 de la Constitución Política de Colombia garantiza el derecho de petición para presentar solicitudes respetuosas a las autoridades y obtener pronta resolución.',
        },
        {
            id: 'soc-2',
            context:
                'Dos grupos de vecinos discuten sobre el uso de un parque: unos piden canchas iluminadas hasta las 10 p. m. para jóvenes; otros solicitan cerrar a las 7 p. m. por el ruido frente a las viviendas de adultos mayores.',
            prompt: '¿Cuál es el núcleo del conflicto entre ambos grupos?',
            options: [
                'Un desacuerdo presupuestal sobre quién debe pintar las canchas.',
                'Una tensión entre el derecho a la recreación y el derecho al descanso.',
                'Una disputa jurídica sobre la propiedad privada del terreno.',
                'Un problema técnico relacionado con el alcantarillado del barrio.',
            ],
            correct: 1,
            explanation:
                'Ambos sectores expresan intereses legítimos en conflicto: ampliar el horario recreativo frente a proteger la tranquilidad nocturna de los residentes.',
        },
    ],
    'ciencias-naturales': [
        {
            id: 'cn-1',
            context:
                'Un grupo de estudiantes mide el crecimiento de dos plantas idénticas durante tres semanas. La planta A recibe luz solar directa 6 horas al día y 100 ml de agua; la planta B recibe 2 horas de luz y 100 ml de agua.',
            prompt: 'En este experimento, ¿cuál es la variable independiente que están evaluando los estudiantes?',
            options: [
                'La especie de la planta utilizada.',
                'La cantidad diaria de agua suministrada.',
                'Las horas diarias de exposición a la luz solar.',
                'La altura final medida al terminar la tercera semana.',
            ],
            correct: 2,
            explanation:
                'La variable independiente es el factor que el investigador modifica deliberadamente entre los grupos (horas de luz) para observar su efecto sobre la variable dependiente (crecimiento).',
        },
        {
            id: 'cn-2',
            context:
                'Al calentar agua líquida a presión atmosférica normal hasta 100 °C, la temperatura permanece constante mientras el agua cambia gradualmente a vapor.',
            prompt: '¿Por qué no aumenta la temperatura durante la ebullición aunque se siga suministrando calor?',
            options: [
                'Porque el agua deja de absorber energía térmica al llegar a 100 °C.',
                'Porque la energía suministrada se emplea en vencer las fuerzas entre moléculas para cambiar de fase.',
                'Porque el termómetro pierde precisión cuando aparece vapor.',
                'Porque las moléculas de agua se destruyen al hervir.',
            ],
            correct: 1,
            explanation:
                'Durante un cambio de estado, el calor latente de vaporización se invierte en separar las moléculas líquidas para formar gas, no en aumentar la energía cinética promedio.',
        },
    ],
    ingles: [
        {
            id: 'ing-1',
            context: 'Aviso en la entrada de una biblioteca escolar: «QUIET ZONE — Please switch mobile phones to silent mode before entering the reading room.»',
            prompt: '¿Dónde tiene más sentido encontrar este aviso y qué solicita?',
            options: [
                'En una cafetería; pide apagar las luces al salir.',
                'En una sala de lectura; pide silenciar los teléfonos antes de entrar.',
                'En un gimnasio; prohíbe llevar botellas de agua.',
                'En una estación de bus; informa el horario del último recorrido.',
            ],
            correct: 1,
            explanation:
                '«Reading room» corresponde a una sala de lectura y «switch mobile phones to silent mode» indica poner el celular en silencio antes de ingresar.',
        },
        {
            id: 'ing-2',
            context: 'Short passage: «Camila started riding her bicycle to school last semester. At first the uphill road felt exhausting, but after a month she arrived faster than by bus.»',
            prompt: 'According to the text, what changed after the first month?',
            options: [
                'Camila decided to sell her bicycle and take the bus again.',
                'The uphill road was closed for construction.',
                'She was able to reach school more quickly by bicycle than by bus.',
                'Her classes started one hour later in the morning.',
            ],
            correct: 2,
            explanation:
                'El texto indica explícitamente que después de un mes («after a month») llegaba más rápido en bicicleta que en bus («arrived faster than by bus»).',
        },
    ],
};
