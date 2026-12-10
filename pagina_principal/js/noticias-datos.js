// Catálogo único compartido de noticias y anuncios oficiales de la Liga de MMA de Boyacá
(() => {
    'use strict';

    // Lista de anuncios breves para el panel lateral de Novedades
    window.ANUNCIOS_LIGA = Object.freeze([
        {
            fecha: 'Hasta el 30 de mayo ',
            titulo: 'descuento en matrícula de junio',
            color: 'rojo',
            noticiaId: 'abiertas-inscripciones-junio'
        },
        {
            fecha: '7 días antes ',
            titulo: 'Cierre de inscripciones Fight Night',
            color: 'amarillo',
            noticiaId: 'fight-night-cartelera'
        },
        {
            fecha: 'Viernes ',
            titulo: 'Pesaje oficial en sede Tunja',
            color: 'verde',
            noticiaId: 'fight-night-cartelera'
        },
        {
            fecha: 'Junio ',
            titulo: 'Renovación de convenios educativos',
            color: 'azul',
            noticiaId: 'convenio-colegios-chiquinquira'
        }
    ]);

    // Catálogo completo de noticias institucionales y deportivas (sin archivos de imagen externos)
    window.NOTICIAS_LIGA = Object.freeze([
        {
            id: 'fight-night-cartelera',
            destacada: true,
            categoria: 'Deportivo',
            categoriaClase: 'deportivo',
            fecha: '1 junio 2026',
            lectura: '3 min de lectura',
            autor: 'Comisión Técnica · Liga MMA Boyacá',
            sede: 'Sede Tunja',
            icono: 'fa-hand-fist',
            estiloVisual: 'estilo-combate',
            titulo: 'Fight Night Boyacá II abre su cartelera oficial',
            resumen: 'Estos son los 12 combates confirmados para la próxima velada en el Coliseo Cubierto de Tunja.',
            pieVisual: 'Coliseo Cubierto de Tunja · Velada oficial de 12 combates amateur',
            parrafos: [
                'La Liga de Artes Marciales Mixtas de Boyacá confirmó oficialmente los doce emparejamientos de Fight Night Boyacá II, la velada más esperada del calendario departamental en el Coliseo Cubierto de Tunja.',
                'La jornada reunirá a representantes de las sedes de Tunja, Duitama y Sogamoso junto a clubes invitados de la región, en combates pactados a tres asaltos de tres minutos bajo reglamento amateur unificado.',
                'El pesaje oficial y el chequeo médico previo se realizarán el viernes anterior a la gala en la Sede Principal de Tunja, con acompañamiento del cuerpo arbitral y equipo médico deportivo.'
            ],
            cita: '“Cada velada es una vitrina para demostrar el crecimiento técnico, el respeto por el rival y la disciplina que se construye a diario en el tatami.”',
            puntosClave: [
                '12 combates oficiales desde peso pluma hasta peso pesado.',
                'Pesaje reglamentario el viernes previo en Sede Tunja.',
                'Ingreso gratuito para acompañantes hasta completar aforo.'
            ],
            enlaceRelacionado: { texto: 'Ver calendario de eventos', url: 'eventos.html' }
        },
        {
            id: 'renovamos-sede-tunja',
            destacada: false,
            categoria: 'Institucional',
            categoriaClase: 'institucional',
            fecha: '28 mayo 2026',
            lectura: '3 min de lectura',
            autor: 'Dirección Administrativa · Tunja',
            sede: 'Sede Tunja',
            icono: 'fa-dumbbell',
            estiloVisual: 'estilo-sede',
            titulo: 'Renovamos la sede de Tunja',
            resumen: 'Nuevo octágono, vestuarios y zona de preparación física para los deportistas.',
            pieVisual: 'Sede Principal Tunja · Nuevo octágono reglamentario y zona funcional',
            parrafos: [
                'La Sede Principal de la Liga en Tunja estrenó la remodelación integral de su área central de entrenamiento, incorporando un octágono reglamentario con piso amortiguado de alta densidad.',
                'La intervención incluyó también la ampliación de los vestuarios, renovación de la línea de sacos pesados y la adecuación de una zona dedicada exclusivamente a la preparación física de combate.',
                'Con estas mejoras, más de doscientos deportistas de categorías infantiles, juveniles y adultos cuentan con mejores condiciones de seguridad para sus sesiones semanales.'
            ],
            cita: '“Invertir en infraestructura segura es invertir en la longevidad deportiva y la formación de nuestros atletas boyacenses.”',
            puntosClave: [
                'Octágono de competencia con acolchado perimetral reforzado.',
                'Nueva zona de acondicionamiento metabólico y fuerza funcional.',
                'Horarios extendidos de lunes a sábado de 5:00 pm a 9:00 pm.'
            ],
            enlaceRelacionado: { texto: 'Conocer la Sede Tunja', url: 'sedes.html' }
        },
        {
            id: 'cardenas-oro-nacionales',
            destacada: false,
            categoria: 'Deportivo',
            categoriaClase: 'deportivo',
            fecha: '20 mayo 2026',
            lectura: '2 min de lectura',
            autor: 'Prensa Deportiva · Liga MMA Boyacá',
            sede: 'Sede Duitama',
            icono: 'fa-medal',
            estiloVisual: 'estilo-logro',
            titulo: 'Cárdenas, oro en Juegos Nacionales',
            resumen: 'La deportista de Duitama se consagró en la categoría paja.',
            pieVisual: 'Valentina Cárdenas · Medalla de oro nacional en peso paja (52 kg)',
            parrafos: [
                'Con una presentación sólida en las tres rondas del torneo, Valentina “La Fiera” Cárdenas conquistó la medalla de oro en la división peso paja durante los Juegos Nacionales Juveniles.',
                'Formada en la Sede Duitama bajo la dirección técnica de la maestra Andrea Ramírez, Cárdenas impuso su dominio en el juego de suelo y cerró la final por sumisión en el segundo asalto.',
                'Este triunfo consolida el proceso de alto rendimiento femenino de Boyacá y proyecta a la atleta hacia los campamentos de preselección nacional.'
            ],
            cita: '“Este oro es fruto de cada entrenamiento en Duitama y del apoyo constante de todo el equipo de la Liga.”',
            puntosClave: [
                'Campeona invicta en las cuatro rondas de la categoría hasta 52 kg.',
                'Victoria en la final mediante llave de brazo en el segundo round.',
                'Primer lugar en el medallero femenino para la delegación de Boyacá.'
            ],
            enlaceRelacionado: { texto: 'Ver perfil de deportistas', url: 'deportistas.html' }
        },
        {
            id: 'convenio-colegios-chiquinquira',
            destacada: false,
            categoria: 'Institucional',
            categoriaClase: 'institucional',
            fecha: '12 mayo 2026',
            lectura: '3 min de lectura',
            autor: 'Coordinación Formativa · Boyacá',
            sede: 'Cobertura Regional',
            icono: 'fa-handshake',
            estiloVisual: 'estilo-convenio',
            titulo: 'Convenio con colegios de Chiquinquirá',
            resumen: 'Programa de iniciación deportiva para 120 estudiantes.',
            pieVisual: 'Programa escolar · Iniciación marcial segura para 120 estudiantes',
            parrafos: [
                'La Liga de MMA de Boyacá firmó un acuerdo interinstitucional con planteles educativos de Chiquinquirá para ofrecer módulos formativos de artes marciales mixtas orientados a convivencia y disciplina.',
                'El programa beneficiará inicialmente a 120 estudiantes entre los 8 y 16 años, quienes recibirán clases guiadas de coordinación motriz, defensa personal preventiva y valores deportivos.',
                'Las sesiones estarán supervisadas por instructores certificados y servirán como semillero hacia el Torneo Interescolar Juvenil de la temporada.'
            ],
            cita: '“Las artes marciales en edad escolar fortalecen el autocontrol, el respeto y el compañerismo dentro de las aulas.”',
            puntosClave: [
                '120 cupos formativos con acompañamiento de docentes y acudientes.',
                'Metodología pedagógica sin contacto pleno en etapa de iniciación.',
                'Integración directa al Festival Infantil y Torneo Interescolar.'
            ],
            enlaceRelacionado: { texto: 'Ver historia de la Liga', url: 'nosotros.html' }
        },
        {
            id: 'abiertas-inscripciones-junio',
            destacada: false,
            categoria: 'Anuncio',
            categoriaClase: 'anuncio',
            fecha: '5 mayo 2026',
            lectura: '2 min de lectura',
            autor: 'Admisiones · Liga MMA Boyacá',
            sede: 'Todas las sedes',
            icono: 'fa-bullhorn',
            estiloVisual: 'estilo-anuncio',
            titulo: 'Abiertas las inscripciones de junio',
            resumen: 'Matrícula con descuento para quienes se inscriban antes del 30 de mayo.',
            pieVisual: 'Convocatoria abierta · Tunja, Duitama y Sogamoso',
            parrafos: [
                'La Liga habilitó el periodo de matrículas para nuevos ingresos correspondientes al ciclo de junio en sus tres sedes oficiales: Tunja, Duitama y Sogamoso.',
                'Quienes formalicen su registro antes del 30 de mayo recibirán un beneficio especial en el valor de la matrícula inicial y acceso a una sesión previa de valoración física.',
                'Hay grupos disponibles en horarios vespertinos y nocturnos para niños, jóvenes y adultos, sin requerir experiencia previa en deportes de combate.'
            ],
            cita: '“No necesitas experiencia previa para dar tu primer paso en el tatami; solo compromiso y ganas de aprender.”',
            puntosClave: [
                'Beneficio vigente hasta el 30 de mayo en las tres sedes.',
                'Incluye clase de valoración técnica y orientación por nivel.',
                'Programas en MMA, Boxeo, Muay Thai, Grappling y Jiu-jitsu.'
            ],
            enlaceRelacionado: { texto: 'Ir a inscripciones', url: '../inscripciones.html' }
        },
        {
            id: 'pinzon-defiende-cinturon',
            destacada: false,
            categoria: 'Deportivo',
            categoriaClase: 'deportivo',
            fecha: '28 abril 2026',
            lectura: '2 min de lectura',
            autor: 'Prensa Deportiva · Sogamoso',
            sede: 'Sede Sogamoso',
            icono: 'fa-trophy',
            estiloVisual: 'estilo-combate',
            titulo: 'Pinzón defiende el cinturón pesado',
            resumen: 'Tercera defensa consecutiva en Sogamoso.',
            pieVisual: 'Camilo Pinzón · Defensa exitosa en la provincia de Sugamuxi',
            parrafos: [
                'En el combate estelar celebrado en Sogamoso, Camilo Pinzón retuvo por tercera ocasión consecutiva el cinturón de peso pesado de la Liga de MMA de Boyacá.',
                'El representante sugamuxeño mostró una notable evolución en su control contra la malla y cerró el enfrentamiento por nocaut técnico en el tercer asalto.',
                'Con este resultado, Pinzón suma diez victorias en su historial competitivo y se mantiene invicto en defensas titulares dentro del departamento.'
            ],
            cita: '“Defender el cinturón frente a la gente de Sogamoso es la recompensa al trabajo duro de todo el equipo.”',
            puntosClave: [
                'Tercera defensa titular exitosa en la categoría hasta 105 kg.',
                'Definición por nocaut técnico en el tercer asalto.',
                'Líder invicto de la tabla de peso pesado en la Liga Anual.'
            ],
            enlaceRelacionado: { texto: 'Ver tabla de clasificación', url: 'eventos.html#clasificaciones' }
        },
        {
            id: 'calendario-oficial-temporada',
            destacada: false,
            categoria: 'Institucional',
            categoriaClase: 'institucional',
            fecha: '15 abril 2026',
            lectura: '3 min de lectura',
            autor: 'Dirección Deportiva · Boyacá',
            sede: 'Todas las sedes',
            icono: 'fa-calendar-check',
            estiloVisual: 'estilo-sede',
            titulo: 'Calendario oficial de la temporada',
            resumen: 'Conoce los eventos, veladas y torneos programados en todo el departamento.',
            pieVisual: 'Temporada Oficial · Veladas, copas departamentales y seminarios',
            parrafos: [
                'La Dirección Deportiva publicó el cronograma oficial de competencias, seminarios técnicos y festivales formativos que regirán la temporada actual en Boyacá.',
                'Entre las fechas confirmadas destacan la Copa Departamental de MMA en Duitama, el Seminario de Grappling en Sogamoso y las paradas puntuables de la Liga Anual Adultos.',
                'Los deportistas activos pueden consultar desde ya los requisitos de matrícula, certificado médico y plazos de inscripción previa en el apartado de Eventos.'
            ],
            cita: '“Planificar la temporada con anticipación permite a cada academia preparar a sus atletas con rigor profesional.”',
            puntosClave: [
                'Cuatro paradas puntuables de Liga Anual y Copa Departamental.',
                'Seminarios técnicos abiertos con maestros certificados.',
                'Jornadas infantiles y juveniles en convenio con municipios.'
            ],
            enlaceRelacionado: { texto: 'Explorar eventos y torneos', url: 'eventos.html' }
        },
        {
            id: 'seminario-arbitraje-boyaca',
            destacada: false,
            categoria: 'Institucional',
            categoriaClase: 'institucional',
            fecha: '2 abril 2026',
            lectura: '2 min de lectura',
            autor: 'Comisión Arbitral · Boyacá',
            sede: 'Sede Tunja',
            icono: 'fa-scale-balanced',
            estiloVisual: 'estilo-convenio',
            titulo: 'Certificación arbitral para jueces de la Liga',
            resumen: 'Dieciocho jueces y árbitros completaron la actualización del reglamento unificado.',
            pieVisual: 'Capacitación técnica · Estándares de seguridad y puntuación',
            parrafos: [
                'Dieciocho oficiales de competencia completaron con éxito la jornada de actualización arbitral realizada en Tunja de cara a las próximas veladas oficiales.',
                'Durante el encuentro se unificaron criterios sobre detención preventiva de combates, puntuación por asalto y protocolos de atención médica inmediata en el octágono.',
                'Esta certificación garantiza transparencia deportiva y máxima protección para todos los participantes en los torneos departamentales.'
            ],
            cita: '“La seguridad del atleta y la claridad en el juzgamiento son pilares innegociables de nuestra Liga.”',
            puntosClave: [
                '18 jueces y árbitros habilitados para la temporada.',
                'Actualización de criterios en MMA amateur y Grappling.',
                'Protocolo reforzado de control médico en esquina.'
            ],
            enlaceRelacionado: { texto: 'Ver requisitos de competencia', url: 'eventos.html#participar' }
        },
        {
            id: 'ampliacion-sugamuxi-sogamoso',
            destacada: false,
            categoria: 'Anuncio',
            categoriaClase: 'anuncio',
            fecha: '21 marzo 2026',
            lectura: '2 min de lectura',
            autor: 'Administración · Sogamoso',
            sede: 'Sede Sogamoso',
            icono: 'fa-building',
            estiloVisual: 'estilo-anuncio',
            titulo: 'Sede Sogamoso amplía su área de entrenamiento',
            resumen: 'Nuevos tatamis olímpicos y horarios adicionales en la provincia de Sugamuxi.',
            pieVisual: 'Sede Sogamoso · Mayor capacidad para lucha y striking',
            parrafos: [
                'Gracias al crecimiento sostenido de practicantes en Sugamuxi, la Sede Sogamoso habilitó 90 metros cuadrados adicionales de tatami olímpico junto a la Villa Olímpica.',
                'La ampliación permite separar simultáneamente las prácticas de lucha olímpica, acondicionamiento físico y striking sin interferencias de espacio.',
                'Asimismo, se abrieron nuevos turnos de entrenamiento técnico entre martes y sábado para deportistas principiantes y avanzados.'
            ],
            cita: '“Cada metro nuevo de tatami significa más jóvenes de Sugamuxi entrenando en un entorno sano y formativo.”',
            puntosClave: [
                '90 m² adicionales de superficie profesional de combate.',
                'Grupos diferenciados por nivel de experiencia.',
                'Atención presencial de martes a sábado de 4:00 pm a 8:00 pm.'
            ],
            enlaceRelacionado: { texto: 'Ver Sede Sogamoso', url: 'sedes.html' }
        }
    ]);
})();
