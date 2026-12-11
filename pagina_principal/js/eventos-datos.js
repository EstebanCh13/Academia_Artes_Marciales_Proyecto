// Catálogo único compartido de eventos, veladas y torneos oficiales de la Liga de MMA de Boyacá
(() => {
    'use strict';

    // Evento estelar destacado de la temporada
    window.EVENTO_DESTACADO_LIGA = Object.freeze({
        id: 'fight-night-boyaca-2',
        tipo: 'velada',
        tipoEtiqueta: 'Evento Estelar',
        insignia: 'Próximo evento oficial',
        estadoClase: 'abierto',
        iconoVisual: 'fa-hand-fist',
        estiloVisual: 'estilo-combate',
        titulo: 'Fight Night Boyacá II',
        fechaTexto: '15 de enero de 2027',
        horaTexto: '6:00 pm (pesaje 10:00 am)',
        lugar: 'Coliseo Cubierto, Tunja',
        valor: 'Entrada libre hasta completar aforo',
        cupos: '24 peleadores · 12 combates pactados',
        descripcion: 'Velada estelar de MMA amateur con 12 combates oficiales pactados entre academias y clubes del departamento.',
        resumenAmplio: 'Fight Night Boyacá II reúne a los mejores exponentes amateur de Tunja, Duitama y Sogamoso en una noche oficial avalada por la Liga. El evento incluye ceremonia de pesaje matutina, revisión médica en escenario, arbitraje certificado y transmisión institucional de los combates estelares.',
        categorias: ['Pluma (66 kg)', 'Ligero (70 kg)', 'Welter (77 kg)', 'Medio (84 kg)', 'Pesado (105 kg)'],
        datos: [
            { etiqueta: 'Fecha', valor: '15 de enero de 2027' },
            { etiqueta: 'Hora', valor: '6:00 pm (pesaje 10:00 am)' },
            { etiqueta: 'Escenario', valor: 'Coliseo Cubierto, Tunja' },
            { etiqueta: 'Ingreso público', valor: 'Entrada libre hasta completar aforo' }
        ],
        cronograma: [
            { hora: '10:00 am', actividad: 'Pesaje oficial y validación de documentos médicos' },
            { hora: '4:30 pm', actividad: 'Apertura de puertas y chequeo técnico de esquinas' },
            { hora: '6:00 pm', actividad: 'Inicio de combates preliminares (6 peleas)' },
            { hora: '8:30 pm', actividad: 'Cartelera estelar y premiación oficial (6 peleas)' }
        ],
        puntos: [
            'Combates pactados a 3 asaltos de 3 minutos bajo reglamento amateur unificado.',
            'Requiere matrícula vigente, certificado médico deportivo y aval del profesor de sede.',
            'Cierre de inscripción de atletas 7 días calendario antes de la velada.',
            'Uso obligatorio de protecciones oficiales suministradas por la comisión técnica.'
        ]
    });

    // Catálogo oficial de torneos disponibles integrados en Eventos
    window.TORNEOS_LIGA = Object.freeze([
        {
            id: 'copa-departamental',
            tipo: 'torneo',
            tipoEtiqueta: 'Torneo Oficial',
            icono: 'fa-trophy',
            estiloVisual: 'estilo-torneo',
            estadoTexto: 'Inscripciones abiertas',
            estadoClase: 'abiertas',
            titulo: 'Copa Departamental',
            descripcion: 'Eliminación directa por categoría de peso bajo reglamento unificado de MMA amateur.',
            fechaLugar: '5 de julio · Duitama',
            fechaTexto: '5 de julio de 2026',
            horaTexto: '8:00 am (pesaje 7:00 am)',
            lugar: 'Coliseo Mayor, Duitama',
            valor: '$40.000 COP',
            cupos: '64 deportistas',
            resumenAmplio: 'La Copa Departamental de Boyacá convoca a atletas juveniles y adultos en llaves de eliminación directa. Cada combate suma puntaje oficial para el ranking departamental y otorga medallería certificada por la Liga.',
            etiquetas: ['Pluma', 'Ligero', 'Medio', 'Pesado'],
            categorias: ['Pluma (66 kg)', 'Ligero (70 kg)', 'Medio (84 kg)', 'Pesado (105 kg)'],
            datosModal: [
                { etiqueta: 'Fecha y sede', valor: '5 de julio · Coliseo Mayor, Duitama' },
                { etiqueta: 'Modalidad', valor: 'Eliminación directa' },
                { etiqueta: 'Valor inscripción', valor: '$40.000 COP' },
                { etiqueta: 'Cupos disponibles', valor: '64 deportistas' }
            ],
            cronograma: [
                { hora: '7:00 am', actividad: 'Pesaje oficial y sorteo de llaves por división' },
                { hora: '8:00 am', actividad: 'Ceremonia de apertura e inicio de octavos de final' },
                { hora: '1:00 pm', actividad: 'Semifinales por categoría de peso' },
                { hora: '4:00 pm', actividad: 'Finales oficiales y entrega de medallería' }
            ],
            puntosModal: [
                'Llaves oficiales en divisiones Pluma, Ligero, Medio y Pesado.',
                'Entrega de medallería oficial y puntaje válido para el ranking departamental.',
                'Incluye equipo de protección oficial de competencia suministrado por la Liga.'
            ]
        },
        {
            id: 'torneo-interescolar',
            tipo: 'torneo',
            tipoEtiqueta: 'Torneo Formativo',
            icono: 'fa-graduation-cap',
            estiloVisual: 'estilo-torneo',
            estadoTexto: 'Próximamente',
            estadoClase: 'proximamente',
            titulo: 'Torneo Interescolar Juvenil',
            descripcion: 'Competencia formativa entre colegios con convenio, organizada por rangos de edad y peso.',
            fechaLugar: 'Septiembre · Tunja',
            fechaTexto: 'Septiembre de 2026',
            horaTexto: '8:30 am',
            lugar: 'Coliseo Cubierto, Tunja',
            valor: 'Convenio educativo institucional',
            cupos: '120 estudiantes',
            resumenAmplio: 'Encuentro formativo dirigido a estudiantes de instituciones educativas con convenio y deportistas juveniles de nuestras sedes afiliadas, enfocado en técnica, control y valores deportivos.',
            etiquetas: ['Sub-14', 'Sub-16', 'Sub-18'],
            categorias: ['Sub-14 Formativo', 'Sub-16 Cadete', 'Sub-18 Juvenil'],
            datosModal: [
                { etiqueta: 'Fecha y sede', valor: 'Septiembre · Coliseo Cubierto, Tunja' },
                { etiqueta: 'Categorías', valor: 'Sub-14, Sub-16 y Sub-18' },
                { etiqueta: 'Modalidad', valor: 'Formato formativo controlado' },
                { etiqueta: 'Requisito clave', valor: 'Autorización escrita de acudiente' }
            ],
            cronograma: [
                { hora: '8:00 am', actividad: 'Registro de delegaciones y validación de acudientes' },
                { hora: '8:30 am', actividad: 'Charla técnica de seguridad y juego limpio' },
                { hora: '9:00 am', actividad: 'Rondas formativas Sub-14 y Sub-16' },
                { hora: '2:00 pm', actividad: 'Rondas Sub-18 y ceremonia de reconocimiento' }
            ],
            puntosModal: [
                'Reglamento adaptado sin golpes al rostro para categorías formativas.',
                'Participación exclusiva de instituciones educativas con convenio y sedes afiliadas.',
                'Supervisión arbitral y acompañamiento médico permanente en tatami.'
            ]
        },
        {
            id: 'liga-anual-adultos',
            tipo: 'torneo',
            tipoEtiqueta: 'Liga Oficial',
            icono: 'fa-ranking-star',
            estiloVisual: 'estilo-torneo',
            estadoTexto: 'En curso',
            estadoClase: 'en-curso',
            titulo: 'Liga Anual Adultos',
            descripcion: 'Cuatro fechas puntuables durante la temporada. El líder de cada división recibe el cinturón oficial.',
            fechaLugar: 'Marzo – noviembre 2027',
            fechaTexto: 'Marzo – noviembre 2027',
            horaTexto: '4 jornadas oficiales',
            lugar: 'Rotativo · Tunja, Duitama y Sogamoso',
            valor: 'Incluido para atletas federados',
            cupos: 'Según clasificación por peso',
            resumenAmplio: 'Campeonato oficial de temporada regular donde los atletas de cada división suman puntos fecha tras fecha hasta coronar al campeón departamental con el cinturón oficial de la Liga.',
            etiquetas: ['Masculino', 'Femenino'],
            categorias: ['Ligero (70 kg)', 'Medio (84 kg)', 'Pesado (105 kg)', 'Femenino (52–61 kg)'],
            datosModal: [
                { etiqueta: 'Temporada', valor: 'Marzo – noviembre 2027 (4 fechas)' },
                { etiqueta: 'Ramas', valor: 'Masculino y Femenino' },
                { etiqueta: 'Puntuación', valor: '3 pts victoria · 0 pts derrota' },
                { etiqueta: 'Premiación', valor: 'Cinturón oficial de la Liga' }
            ],
            cronograma: [
                { hora: 'Fecha 1', actividad: 'Jornada inaugural en Sede Tunja (Marzo)' },
                { hora: 'Fecha 2', actividad: 'Segunda parada en Sede Duitama (Junio)' },
                { hora: 'Fecha 3', actividad: 'Tercera parada en Sede Sogamoso (Agosto)' },
                { hora: 'Fecha 4', actividad: 'Gran Final y coronación de campeones (Noviembre)' }
            ],
            puntosModal: [
                'Sistema de liga todos contra todos por división de peso oficial.',
                'Cada fecha suma puntos acumulables publicados en la tabla de posiciones.',
                'Los campeones de temporada representan a Boyacá en torneos nacionales.'
            ]
        }
    ]);

    // Catálogo del calendario de próximos eventos
    window.PROXIMOS_EVENTOS_LIGA = Object.freeze([
        {
            id: 'copa-mma-calendario',
            tipo: 'torneo',
            tipoEtiqueta: 'Torneo',
            dia: '05',
            mes: 'JUL',
            estadoTexto: 'Torneo',
            estadoClase: 'torneo',
            estiloVisual: 'estilo-torneo',
            iconoVisual: 'fa-trophy',
            titulo: 'Copa Departamental de MMA',
            descripcion: 'Competencia por categorías de peso para juveniles y adultos de toda la región.',
            fechaTexto: '5 de julio de 2026',
            horaTexto: '8:00 am (pesaje 7:00 am)',
            lugar: 'Coliseo Mayor, Duitama · 8:00 am',
            inscripcion: 'Inscripción $40.000 · 64 cupos',
            resumenAmplio: 'Torneo oficial clasificatorio de la Liga de MMA de Boyacá en Duitama. Los ganadores aseguran puntos directos para el escalafón departamental y cupo preferencial en los topes interligas.',
            categorias: ['Juvenil 16-17 años', 'Pluma 66 kg', 'Ligero 70 kg', 'Medio 84 kg', 'Pesado 105 kg'],
            datosModal: [
                { etiqueta: 'Fecha y hora', valor: '5 de julio · 8:00 am' },
                { etiqueta: 'Lugar', valor: 'Coliseo Mayor, Duitama' },
                { etiqueta: 'Valor', valor: '$40.000 COP' },
                { etiqueta: 'Cupos', valor: '64 deportistas' }
            ],
            cronograma: [
                { hora: '7:00 am', actividad: 'Pesaje y chequeo médico oficial' },
                { hora: '8:00 am', actividad: 'Inicio de llaves eliminatorias' },
                { hora: '3:00 pm', actividad: 'Combates finales y premiación' }
            ],
            puntosModal: [
                'Pesaje oficial a las 7:00 am en el Coliseo Mayor de Duitama.',
                'Presentar documento de identidad, matrícula al día y certificado médico.',
                'Premiación para primero, segundo y tercer lugar por división.'
            ]
        },
        {
            id: 'seminario-grappling',
            tipo: 'seminario',
            tipoEtiqueta: 'Seminario',
            dia: '26',
            mes: 'JUL',
            estadoTexto: 'Últimos cupos',
            estadoClase: 'ultimos',
            estiloVisual: 'estilo-seminario',
            iconoVisual: 'fa-hand-fist',
            titulo: 'Seminario de Grappling',
            descripcion: 'Jornada técnica de lucha y control en suelo dirigida por maestros certificados de la Liga.',
            fechaTexto: '26 de julio de 2026',
            horaTexto: '9:00 am a 1:00 pm',
            lugar: 'Villa Olímpica, Sogamoso · 9:00 am',
            inscripcion: 'Inscripción $25.000 · 8 cupos',
            resumenAmplio: 'Sesión intensiva de cuatro horas enfocada en transiciones de derribo, control posicional, defensas de sumisión y aplicación directa al MMA moderno.',
            categorias: ['Principiantes', 'Intermedios', 'Competidores Avanzados'],
            datosModal: [
                { etiqueta: 'Fecha y hora', valor: '26 de julio · 9:00 am a 1:00 pm' },
                { etiqueta: 'Lugar', valor: 'Villa Olímpica, Sogamoso' },
                { etiqueta: 'Valor', valor: '$25.000 COP' },
                { etiqueta: 'Disponibilidad', valor: 'Últimos 8 cupos' }
            ],
            cronograma: [
                { hora: '9:00 am', actividad: 'Calentamiento articular y clínica de derribos' },
                { hora: '10:30 am', actividad: 'Control lateral, montada y transiciones' },
                { hora: '12:00 pm', actividad: 'Sparring posicional guiado y entrega de certificados' }
            ],
            puntosModal: [
                'Enfoque en transiciones de derribo, control lateral y escapes de guardia.',
                'Abierto para practicantes de todas las sedes desde nivel básico.',
                'Se recomienda asistir con rashguard, pantaloneta sin bolsillos e hidratación.'
            ]
        },
        {
            id: 'festival-infantil',
            tipo: 'festival',
            tipoEtiqueta: 'Festival',
            dia: '16',
            mes: 'AGO',
            estadoTexto: 'Cupos abiertos',
            estadoClase: 'abierto',
            estiloVisual: 'estilo-festival',
            iconoVisual: 'fa-children',
            titulo: 'Festival Infantil de Artes Marciales',
            descripcion: 'Exhibición y combates de iniciación deportiva para menores de 8 a 14 años.',
            fechaTexto: '16 de agosto de 2026',
            horaTexto: '8:00 am a 12:30 pm',
            lugar: 'Coliseo Municipal, Chiquinquirá · 8:00 am',
            inscripcion: 'Entrada libre · Inscripción con acudiente',
            resumenAmplio: 'Jornada de integración familiar y formativa diseñada para fortalecer la confianza, el respeto y las bases técnicas de los semilleros infantiles de la Liga.',
            categorias: ['Infantil 8-10 años', 'Pre-juvenil 11-12 años', 'Cadete 13-14 años'],
            datosModal: [
                { etiqueta: 'Fecha y hora', valor: '16 de agosto · 8:00 am' },
                { etiqueta: 'Lugar', valor: 'Coliseo Municipal, Chiquinquirá' },
                { etiqueta: 'Costo', valor: 'Entrada libre' },
                { etiqueta: 'Edades', valor: 'Niños y jóvenes de 8 a 14 años' }
            ],
            cronograma: [
                { hora: '8:00 am', actividad: 'Recepción de familias y acreditación de participantes' },
                { hora: '9:00 am', actividad: 'Circuitos motrices y exhibición técnica por edades' },
                { hora: '11:30 am', actividad: 'Entrega de medallas conmemorativas y diplomas' }
            ],
            puntosModal: [
                'Encuentro recreativo y técnico orientado a la disciplina y el juego limpio.',
                'Todos los niños participantes reciben certificado y medalla conmemorativa.',
                'Es obligatorio el acompañamiento y autorización del acudiente.'
            ]
        }
    ]);

    // Archivo histórico de eventos anteriores
    window.EVENTOS_ANTERIORES_LIGA = Object.freeze([
        {
            id: 'fight-night-boyaca-1',
            dia: '22',
            mes: 'MAR 26',
            titulo: 'Fight Night Boyacá I',
            lugar: 'Coliseo Cubierto, Tunja',
            resumen: '10 combates · 1.200 asistentes'
        },
        {
            id: 'copa-interescolar-mma-2026',
            dia: '15',
            mes: 'FEB 26',
            titulo: 'Copa Interescolar de MMA',
            lugar: 'Duitama',
            resumen: '180 estudiantes de 12 colegios'
        },
        {
            id: 'gala-de-campeones-2025',
            dia: '30',
            mes: 'NOV 25',
            titulo: 'Gala de Campeones',
            lugar: 'Teatro Faustino Arias, Tunja',
            resumen: 'Entrega de cinturones y reconocimientos'
        },
        {
            id: 'seminario-muay-thai-2025',
            dia: '12',
            mes: 'OCT 25',
            titulo: 'Seminario de Muay Thai',
            lugar: 'Sogamoso',
            resumen: '60 participantes'
        }
    ]);

    // Lista unificada de todos los eventos y torneos consultables en evento.html
    window.TODOS_LOS_EVENTOS_LIGA = Object.freeze([
        window.EVENTO_DESTACADO_LIGA,
        ...window.TORNEOS_LIGA,
        ...window.PROXIMOS_EVENTOS_LIGA
    ]);
})();
