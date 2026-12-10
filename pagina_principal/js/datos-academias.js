// Fuente única centralizada de las tres academias afiliadas y todo el equipo de profesores de la Liga MMA Boyacá
(() => {
    'use strict';

    // Catálogo maestro editable: cualquier cambio en academias, horarios o profesores se refleja automáticamente en todo el sitio
    window.ACADEMIAS_LIGA = Object.freeze([
        {
            id: 'mamba-fight',
            nombre: 'MAMBA FIGHT',
            nombreCompleto: 'Academia Mamba Fight · Sogamoso',
            ciudad: 'Sogamoso',
            barrio: 'Villa Olímpica',
            esPrincipal: false,
            temaClase: 'tema-mamba',
            urlDesdeRaiz: 'sedes/mamba-fight.html',
            urlDesdeHtml: '../sedes/mamba-fight.html',
            logo: {
                archivoDesdeSede: '../img/logos/logo-mamba-fight.png',
                archivoDesdeHtml: '../img/logos/logo-mamba-fight.png',
                textoTemporal: 'LOGO MAMBA FIGHT',
                subtitulo: 'SOGAMOSO · LIGA MMA BOYACÁ'
            },
            eslogan: 'Precisión, intensidad y carácter en cada asalto.',
            etiquetaFoto: 'Zona de striking · Sogamoso',
            iconoRespaldo: 'fa-fire',
            descripcionCorta: 'Academia de alto rendimiento en Sogamoso enfocada en MMA integral, lucha olímpica y striking competitivo.',
            historia: 'Fundada en 2016 frente al corredor deportivo de la Villa Olímpica de Sogamoso, Mamba Fight nació con el propósito de consolidar un semillero técnico de combate en la provincia de Sugamuxi. Hoy es referente regional en lucha aplicada y deportes de golpeo.',
            presentacion: 'En Mamba Fight formamos deportistas disciplinados y resilientes mediante sesiones estructuradas por objetivos, combinando técnica moderna de octágono con preparación física de combate.',
            filosofia: 'La técnica supera a la fuerza bruta cuando se respalda con constancia diaria, humildad en el aprendizaje y respeto absoluto por el compañero de tatami.',
            mision: 'Desarrollar atletas completos en artes marciales mixtas y deportes de contacto en Sogamoso, ofreciendo entrenamiento seguro, progresivo y avalado por la Liga MMA Boyacá.',
            vision: 'Consolidarse en 2030 como la academia líder del oriente boyacense en formación de campeones departamentales y nacionales de MMA.',
            valores: ['Disciplina inquebrantable', 'Respeto marcial', 'Intensidad controlada', 'Trabajo en equipo', 'Juego limpio'],
            metodologia: 'Bloques semanales progresivos: lunes y miércoles de golpeo y transiciones, martes y jueves de lucha y suelo, viernes de sparring técnico supervisado y sábados de acondicionamiento metabólico.',
            objetivos: [
                'Dominar los fundamentos de striking, derribos y control en la reja.',
                'Preparar competidores para veladas Fight Night y Copa Departamental.',
                'Ofrecer un espacio seguro para jóvenes y adultos que buscan salud y defensa personal.'
            ],
            direccion: 'Av. Villa Olímpica #8-12, Barrio Villa Olímpica, Sogamoso (Dato demostrativo)',
            coordenadas: { lat: 5.7143, lng: -72.9339 },
            referenciaLlegada: 'Ubicada frente al corredor deportivo de la Villa Olímpica de Sogamoso, con acceso directo por la avenida principal y zona de parqueo para bicicletas y vehículos.',
            telefono: '+57 312 987 6543',
            telefonoEnlace: '+573129876543',
            whatsapp: '573129876543',
            correo: 'mambafight@ligammaboyaca.co',
            redes: {
                instagram: 'https://instagram.com/mambafight.demo',
                facebook: 'https://facebook.com/mambafight.demo'
            },
            horarioTexto: 'Mar a Sáb · 4:00 pm – 9:00 pm',
            diasOperacion: [2, 3, 4, 5, 6],
            horaApertura: 16,
            horaCierre: 21,
            actividades: ['MMA adultos', 'Lucha olímpica', 'Kickboxing', 'Acondicionamiento físico'],
            disciplinas: [
                {
                    nombre: 'MMA Integral',
                    icono: 'fa-hand-fist',
                    etiquetaFoto: 'Octágono y combate mixto',
                    descripcion: 'Integración fluida de golpeo, derribos contra la reja y control en el suelo bajo reglamento unificado.',
                    beneficios: ['Lectura táctica de combate', 'Transiciones rápidas de pie a suelo', 'Preparación para competencia amateur']
                },
                {
                    nombre: 'Kickboxing & Striking',
                    icono: 'fa-bolt',
                    etiquetaFoto: 'Zona de sacos y paos',
                    descripcion: 'Combinaciones de puños, patadas y defensas con énfasis en ritmo, desplazamiento y precisión.',
                    beneficios: ['Velocidad de reacción', 'Coordinación y potencia', 'Alto gasto calórico']
                },
                {
                    nombre: 'Lucha Olímpica Aplicada',
                    icono: 'fa-people-arrows',
                    etiquetaFoto: 'Tatami de derribos',
                    descripcion: 'Técnicas de derribo a una y dos piernas, clinche y defensa de proyección adaptadas al octágono.',
                    beneficios: ['Control del centro del tatami', 'Equilibrio y fuerza funcional', 'Dominio del clinche']
                },
                {
                    nombre: 'Acondicionamiento de Combate',
                    icono: 'fa-dumbbell',
                    etiquetaFoto: 'Área funcional y fuerza',
                    descripcion: 'Circuitos de resistencia anaeróbica, potencia explosiva y movilidad articular específica para peleadores.',
                    beneficios: ['Resistencia en asaltos largos', 'Prevención de lesiones', 'Fortalecimiento del core']
                }
            ],
            horariosDetalle: [
                { dias: 'Mar a Vie', horario: '4:00 pm – 5:15 pm', disciplina: 'Acondicionamiento Físico', categoria: 'General', edad: '14+ años', nivel: 'Todos los niveles', tipo: 'Funcional y potencia' },
                { dias: 'Mar, Jue y Sáb', horario: '5:30 pm – 6:45 pm', disciplina: 'Lucha Olímpica Aplicada', categoria: 'Juvenil y Adultos', edad: '15+ años', nivel: 'Intermedio / Avanzado', tipo: 'Técnica y derribos' },
                { dias: 'Mar a Vie', horario: '7:00 pm – 8:00 pm', disciplina: 'Kickboxing & Striking', categoria: 'Adultos', edad: '16+ años', nivel: 'Principiante y medio', tipo: 'Sacos, paos y defensa' },
                { dias: 'Mié, Vie y Sáb', horario: '8:00 pm – 9:00 pm', disciplina: 'MMA Integral', categoria: 'Competitivo', edad: '18+ años', nivel: 'Avanzado / Selección', tipo: 'Sparring supervisado' }
            ],
            profesores: [
                {
                    id: 'miguel-angel-suarez',
                    nombre: 'Miguel Ángel Suárez',
                    foto: '',
                    especialidad: 'Striking · Muay Thai & Kickboxing',
                    academiaId: 'mamba-fight',
                    academiaNombre: 'MAMBA FIGHT · Sogamoso',
                    cargo: 'Director Técnico y Head Coach',
                    biografia: 'Instructor certificado con más de 10 años formando peleadores de golpeo y entrenando la selección departamental.',
                    experiencia: '12 años de experiencia',
                    logros: ['Entrenador campeón Interligas 2024', '3 medallas de oro en nacionales de Kickboxing'],
                    certificaciones: ['Nivel III Federación Colombiana de Deportes de Combate', 'Arbitraje Nacional Amateur'],
                    redes: { instagram: 'https://instagram.com/miguel.suarez.demo', facebook: 'https://facebook.com/miguel.suarez.demo' }
                },
                {
                    id: 'alejandro-patino',
                    nombre: 'Alejandro Patiño',
                    foto: '',
                    especialidad: 'Lucha Olímpica · Grappling',
                    academiaId: 'mamba-fight',
                    academiaNombre: 'MAMBA FIGHT · Sogamoso',
                    cargo: 'Entrenador Principal de Lucha',
                    biografia: 'Exintegrante de selección Boyacá de lucha libre, especializado en adaptar derribos y control de reja al MMA moderno.',
                    experiencia: '9 años de experiencia',
                    logros: ['Subcampeón Nacional de Lucha 2021', 'Formador de 6 medallistas departamentales'],
                    certificaciones: ['Licenciado en Cultura Física', 'Coach Certificado de Wrestling MMA'],
                    redes: { instagram: 'https://instagram.com/alejandro.patino.demo', facebook: 'https://facebook.com/alejandro.patino.demo' }
                },
                {
                    id: 'valeria-castro',
                    nombre: 'Valeria Castro',
                    foto: '',
                    especialidad: 'Preparación Física · MMA Juvenil',
                    academiaId: 'mamba-fight',
                    academiaNombre: 'MAMBA FIGHT · Sogamoso',
                    cargo: 'Preparadora Física y Formadora Juvenil',
                    biografia: 'Especialista en acondicionamiento neuromuscular y prevención de lesiones para deportes de combate.',
                    experiencia: '7 años de experiencia',
                    logros: ['Coordinadora de semillero Sugamuxi', 'Ponente regional en preparación de combate'],
                    certificaciones: ['Profesional en Ciencias del Deporte', 'Primeros Auxilios Deportivos'],
                    redes: { instagram: 'https://instagram.com/valeria.castro.demo', facebook: 'https://facebook.com/valeria.castro.demo' }
                }
            ],
            galeria: [
                { titulo: 'Jaula y Zona de Combate', categoria: 'Instalaciones', icono: 'fa-shield-halved', etiqueta: 'Espacio para foto del gimnasio' },
                { titulo: 'Tatami de Lucha Olímpica', categoria: 'Tatamis', icono: 'fa-layer-group', etiqueta: 'Espacio para foto de tatami' },
                { titulo: 'Línea de Sacos Pesados', categoria: 'Equipamiento', icono: 'fa-hand-fist', etiqueta: 'Espacio para foto de sacos' },
                { titulo: 'Sesión Nocturna de Striking', categoria: 'Entrenamientos', icono: 'fa-bolt', etiqueta: 'Espacio para foto de entrenamiento' },
                { titulo: 'Equipo Competitivo Sogamoso', categoria: 'Profesores y Atletas', icono: 'fa-users', etiqueta: 'Espacio para foto de equipo' },
                { titulo: 'Podio Copa Departamental', categoria: 'Competencias', icono: 'fa-trophy', etiqueta: 'Espacio para foto de torneo' }
            ],
            beneficios: ['Mejora integral de resistencia, fuerza y agilidad', 'Acompañamiento técnico por niveles desde cero', 'Preparación real para veladas de la Liga', 'Ambiente respetuoso y seguro'],
            requisitos: ['Documento de identidad vigente', 'Afiliación activa a EPS o seguro médico', 'Autorización de acudiente para menores de 18 años', 'Completar valoración física inicial'],
            equipamiento: ['Guantes de MMA o boxeo (12-16 oz)', 'Vendas de 4.5 metros y protector bucal', 'Canilleras acolchadas y coquilla', 'Ropa deportiva cómoda sin cierres ni bolsillos'],
            programas: [
                { nombre: 'Programa Infantil', edad: '8 a 12 años', detalle: 'Motricidad, respeto, disciplina y bases sin contacto pleno.' },
                { nombre: 'Programa Juvenil', edad: '13 a 17 años', detalle: 'Técnica de lucha, striking controlado y proyección a torneos interescolares.' },
                { nombre: 'Entrenamiento Adultos', edad: '18+ años', detalle: 'Clases recreativas, defensa personal y acondicionamiento de alto impacto.' },
                { nombre: 'Preparación Competitiva', edad: 'Selección', detalle: 'Campamentos de pelea, control de peso y sparring táctico oficial.' }
            ],
            reconocimientos: [
                'Mejor Delegación de Lucha Aplicada · Copa Boyacá 2025',
                'Sede Anfitriona del Seminario Regional de Grappling 2026',
                'Más de 140 deportistas formados en la provincia de Sugamuxi'
            ],
            preguntasFrecuentes: [
                { pregunta: '¿Necesito experiencia previa para empezar en Mamba Fight?', respuesta: 'No. Contamos con grupos de iniciación donde aprendes desde la postura básica, vendaje y desplazamientos de forma segura.' },
                { pregunta: '¿Puedo tomar una clase de prueba antes de inscribirme?', respuesta: 'Sí, puedes agendar una sesión de valoración gratuita desde el formulario de inscripciones de la Liga.' },
                { pregunta: '¿Qué implementos debo llevar el primer día?', respuesta: 'Ropa deportiva cómoda, hidratación y toalla personal. La academia facilita guantes y protecciones básicas durante la clase de prueba.' }
            ]
        },
        {
            id: 'iq-combat',
            nombre: 'IQ COMBAT',
            nombreCompleto: 'Academia IQ Combat · Duitama',
            ciudad: 'Duitama',
            barrio: 'Centro · Los Libertadores',
            esPrincipal: false,
            temaClase: 'tema-iq',
            urlDesdeRaiz: 'sedes/iq-combat.html',
            urlDesdeHtml: '../sedes/iq-combat.html',
            logo: {
                archivoDesdeSede: '../img/logos/logo-iq-combat.png',
                archivoDesdeHtml: '../img/logos/logo-iq-combat.png',
                textoTemporal: 'LOGO IQ COMBAT',
                subtitulo: 'DUITAMA · LIGA MMA BOYACÁ'
            },
            eslogan: 'Estrategia, técnica inteligente y dominio en el suelo.',
            etiquetaFoto: 'Área de tatami · Duitama',
            iconoRespaldo: 'fa-hand-fist',
            descripcionCorta: 'Centro de entrenamiento inteligente en Duitama especializado en Jiu-Jitsu Brasileño, Muay Thai y MMA juvenil.',
            historia: 'IQ Combat surgió en 2019 en Duitama con una visión moderna del combate: priorizar la biomecánica, el análisis táctico y la técnica depurada por encima del desgaste innecesario, convirtiéndose en casa fuerte del Grappling en Boyacá.',
            presentacion: 'En IQ Combat entendemos las artes marciales como un ajedrez físico. Cada clase combina explicación técnica precisa, repeticiones inteligentes y situaciones reales de combate.',
            filosofia: 'Pensar antes de golpear, controlar antes de someter y evolucionar en cada sesión mediante análisis técnico constante.',
            mision: 'Formar practicantes inteligentes y competitivos en Duitama mediante enseñanza estructurada de Jiu-Jitsu Brasileño, Muay Thai y MMA bajo el respaldo de la Liga MMA Boyacá.',
            vision: 'Ser reconocida en 2030 como la academia más técnica e innovadora en deportes de combate y grappling del centro del país.',
            valores: ['Inteligencia táctica', 'Respeto por el proceso', 'Excelencia técnica', 'Compañerismo', 'Seguridad deportiva'],
            metodologia: 'Sistema modular por ciclos de 8 semanas: fundamentos posicionales, encadenamientos de sumisiones, clínica de codos/rodillas en Muay Thai y análisis en video para competidores.',
            objetivos: [
                'Desarrollar una base sólida de Jiu-Jitsu Gi y No-Gi.',
                'Impulsar el semillero juvenil de Duitama en campeonatos regionales.',
                'Brindar un entorno moderno, limpio y metodológico para todos los niveles.'
            ],
            direccion: 'Cll. 15 #12-30, Sector Los Libertadores, Duitama (Dato demostrativo)',
            coordenadas: { lat: 5.8245, lng: -73.0341 },
            referenciaLlegada: 'A tres minutos del Parque Los Libertadores en Duitama, sobre la Calle 15, con acceso fácil a rutas urbanas e intermunicipales.',
            telefono: '+57 311 222 3344',
            telefonoEnlace: '+573112223344',
            whatsapp: '573112223344',
            correo: 'iqcombat@ligammaboyaca.co',
            redes: {
                instagram: 'https://instagram.com/iqcombat.demo',
                facebook: 'https://facebook.com/iqcombat.demo'
            },
            horarioTexto: 'Lun a Vie · 5:30 pm – 9:30 pm',
            diasOperacion: [1, 2, 3, 4, 5],
            horaApertura: 17,
            horaCierre: 21,
            actividades: ['MMA juvenil', 'Muay Thai', 'Jiu-jitsu brasileño', 'Grappling'],
            disciplinas: [
                {
                    nombre: 'Jiu-Jitsu Brasileño (Gi / No-Gi)',
                    icono: 'fa-circle-nodes',
                    etiquetaFoto: 'Tatami olímpico azul',
                    descripcion: 'Arte suave enfocado en palancas, estrangulaciones, guardias modernas y control total sin necesidad de fuerza superior.',
                    beneficios: ['Defensa personal altamente efectiva', 'Control de ansiedad bajo presión', 'Progresión oficial por cinturones']
                },
                {
                    nombre: 'Muay Thai Técnico',
                    icono: 'fa-fire-flame-curved',
                    etiquetaFoto: 'Zona de paos y thai pads',
                    descripcion: 'El arte de las ocho extremidades: trabajo de puños, codos, rodillas, patadas circulares y clinche.',
                    beneficios: ['Potencia en corta y media distancia', 'Equilibrio y endurecimiento progresivo', 'Cardio de alto nivel']
                },
                {
                    nombre: 'MMA Juvenil Formativo',
                    icono: 'fa-shield-halved',
                    etiquetaFoto: 'Área juvenil controlada',
                    descripcion: 'Programa diseñado para adolescentes enfocado en técnica, valores, coordinación y preparación competitiva segura.',
                    beneficios: ['Hábitos saludables y disciplina', 'Confianza y manejo emocional', 'Base técnica integral']
                },
                {
                    nombre: 'Grappling No-Gi Táctico',
                    icono: 'fa-chess-knight',
                    etiquetaFoto: 'Zona de lucha sin kimono',
                    descripcion: 'Sistemas de sujeción, raspados y ataques a piernas adaptados directamente a las reglas modernas de MMA.',
                    beneficios: ['Rapidez mental en transiciones', 'Fluidez en agarres sin kimono', 'Ventaja competitiva en torneos']
                }
            ],
            horariosDetalle: [
                { dias: 'Lun, Mié y Vie', horario: '5:30 pm – 6:45 pm', disciplina: 'MMA Juvenil Formativo', categoria: 'Juvenil', edad: '12 a 17 años', nivel: 'Formativo', tipo: 'Técnica controlada' },
                { dias: 'Mar y Jue', horario: '6:30 pm – 8:00 pm', disciplina: 'Muay Thai Técnico', categoria: 'Adultos', edad: '16+ años', nivel: 'Todos los niveles', tipo: 'Paos, clinche y técnica' },
                { dias: 'Lun a Vie', horario: '7:30 pm – 9:00 pm', disciplina: 'Jiu-Jitsu Brasileño (Gi / No-Gi)', categoria: 'Mixto', edad: '15+ años', nivel: 'Principiantes y avanzados', tipo: 'Técnica y rolling' },
                { dias: 'Vie', horario: '8:30 pm – 9:30 pm', disciplina: 'Grappling No-Gi Táctico', categoria: 'Competitivo', edad: '17+ años', nivel: 'Intermedio / Avanzado', tipo: 'Situacional y sparring' }
            ],
            profesores: [
                {
                    id: 'andrea-ramirez',
                    nombre: 'Andrea Ramírez',
                    foto: '',
                    especialidad: 'Jiu-Jitsu Brasileño · Grappling',
                    academiaId: 'iq-combat',
                    academiaNombre: 'IQ COMBAT · Duitama',
                    cargo: 'Directora y Maestra de BJJ',
                    biografia: 'Cinturón negro de Brazilian Jiu-Jitsu y medallista panamericana, referente nacional en lucha de suelo y formación femenina.',
                    experiencia: '13 años de experiencia',
                    logros: ['Medallista Panamericana BJJ 2020', 'Campeona Open Nacional No-Gi 2024'],
                    certificaciones: ['Cinturón Negro Certificado IBJJF', 'Coach Nacional de Grappling'],
                    redes: { instagram: 'https://instagram.com/andrea.ramirez.demo', facebook: 'https://facebook.com/andrea.ramirez.demo' }
                },
                {
                    id: 'sebastian-rojas',
                    nombre: 'Sebastián Rojas',
                    foto: '',
                    especialidad: 'Muay Thai · Clinche',
                    academiaId: 'iq-combat',
                    academiaNombre: 'IQ COMBAT · Duitama',
                    cargo: 'Entrenador Principal de Muay Thai',
                    biografia: 'Especialista en golpeo de corta distancia y manejo de clinche, con trayectoria en torneos nacionales de Muay Thai y K1.',
                    experiencia: '8 años de experiencia',
                    logros: ['Campeón Nacional K1 71 kg (2022)', 'Instructor líder de selección Duitama'],
                    certificaciones: ['Certificado Kru Nivel II', 'Preparador Técnico de Striking'],
                    redes: { instagram: 'https://instagram.com/sebastian.rojas.demo', facebook: 'https://facebook.com/sebastian.rojas.demo' }
                },
                {
                    id: 'camila-duarte',
                    nombre: 'Camila Duarte',
                    foto: '',
                    especialidad: 'MMA Juvenil · Defensa Personal',
                    academiaId: 'iq-combat',
                    academiaNombre: 'IQ COMBAT · Duitama',
                    cargo: 'Coordinadora de Programas Formativos',
                    biografia: 'Pedagoga deportiva y competidora activa de grappling, encargada del proceso formativo infantil y juvenil en Duitama.',
                    experiencia: '6 años de experiencia',
                    logros: ['Oro en Grand Prix Grappling Boyacá', 'Líder de programa escolar Duitama'],
                    certificaciones: ['Licenciada en Educación Física', 'Especialista en Deporte Formativo'],
                    redes: { instagram: 'https://instagram.com/camila.duarte.demo', facebook: 'https://facebook.com/camila.duarte.demo' }
                }
            ],
            galeria: [
                { titulo: 'Tatami Profesional IQ', categoria: 'Tatamis', icono: 'fa-layer-group', etiqueta: 'Espacio para foto de tatami' },
                { titulo: 'Zona de Thai Pads y Sacos', categoria: 'Equipamiento', icono: 'fa-hand-fist', etiqueta: 'Espacio para foto de sacos' },
                { titulo: 'Clase de Jiu-Jitsu Femenino', categoria: 'Entrenamientos', icono: 'fa-users', etiqueta: 'Espacio para foto de clase' },
                { titulo: 'Semillero Juvenil Duitama', categoria: 'Entrenamientos', icono: 'fa-children', etiqueta: 'Espacio para foto juvenil' },
                { titulo: 'Análisis Táctico de Combate', categoria: 'Instalaciones', icono: 'fa-tv', etiqueta: 'Espacio para foto del gimnasio' },
                { titulo: 'Campeones Grand Prix', categoria: 'Competencias', icono: 'fa-medal', etiqueta: 'Espacio para foto de premiación' }
            ],
            beneficios: ['Metodología enfocada en técnica inteligente', 'Tatami amplio de alta absorción', 'Grupos diferenciados para jóvenes y adultos', 'Seguimiento continuo de progreso por cinturón'],
            requisitos: ['Documento de identidad', 'Certificado o afiliación EPS vigente', 'Consentimiento firmado para menores', 'Entrevista breve de valoración deportiva'],
            equipamiento: ['Kimono (Gi) para clases tradicionales de BJJ', 'Rashguard y pantaloneta sin bolsillos para No-Gi', 'Guantes de boxeo/Muay Thai y vendas', 'Protector bucal e hidratación'],
            programas: [
                { nombre: 'Programa Infantil', edad: '7 a 11 años', detalle: 'Juegos de control, caídas seguras, equilibrio y valores de respeto.' },
                { nombre: 'Programa Juvenil', edad: '12 a 17 años', detalle: 'MMA formativo y Jiu-Jitsu juvenil orientados a técnica y autoconfianza.' },
                { nombre: 'Entrenamiento Adultos', edad: '18+ años', detalle: 'Clases de BJJ, Muay Thai y defensa personal para todos los niveles.' },
                { nombre: 'Preparación Competitiva', edad: 'Equipo IQ', detalle: 'Simulacros por tiempo oficial, estrategia de llaves y acondicionamiento.' }
            ],
            reconocimientos: [
                'Academia con Mayor Medallería en Grand Prix Grappling Boyacá 2026',
                'Reconocimiento al Fomento del Deporte Femenino en Duitama',
                'Convenio activo con 4 instituciones educativas del municipio'
            ],
            preguntasFrecuentes: [
                { pregunta: '¿Debo comprar kimono desde el primer día?', respuesta: 'No es obligatorio al inicio. Puedes probar en clases No-Gi con ropa deportiva ajustada y luego adquirir tu kimono cuando decidas continuar.' },
                { pregunta: '¿Las clases de Muay Thai son aptas para principiantes?', respuesta: 'Sí. Trabajamos por parejas y en sacos respetando tu ritmo físico, sin golpes fuertes en la etapa inicial.' },
                { pregunta: '¿Cómo funciona el progreso de cinturones en BJJ?', respuesta: 'Evaluamos asistencia, dominio técnico y aplicación en combate controlado siguiendo los lineamientos de la Liga.' }
            ]
        },
        {
            id: 'planet',
            nombre: 'PLANET',
            nombreCompleto: 'Academia Planet · Tunja',
            ciudad: 'Tunja',
            barrio: 'Centro Histórico',
            esPrincipal: true,
            temaClase: 'tema-planet',
            urlDesdeRaiz: 'sedes/planet.html',
            urlDesdeHtml: '../sedes/planet.html',
            logo: {
                archivoDesdeSede: '../img/logos/logo-planet.png',
                archivoDesdeHtml: '../img/logos/logo-planet.png',
                textoTemporal: 'LOGO PLANET',
                subtitulo: 'TUNJA · SEDE PRINCIPAL LIGA MMA'
            },
            eslogan: 'Energía total, potencia y corazón en el centro de Tunja.',
            etiquetaFoto: 'Octágono oficial · Centro',
            iconoRespaldo: 'fa-dumbbell',
            descripcionCorta: 'Sede principal de la Liga en Tunja equipada con octágono oficial, zona de boxeo, grappling y alto rendimiento.',
            historia: 'Nacida en 2012 en el corazón de Tunja, Academia Planet fue la cuna donde se gestó la Liga MMA Boyacá. Durante más de una década ha sido el centro neurálgico de pesajes, seminarios internacionales y preparación de la selección departamental.',
            presentacion: 'Planet combina infraestructura de nivel profesional con un equipo multidisciplinario que guía tanto a quien pisa un tatami por primera vez como al atleta que sube al octágono en Fight Night.',
            filosofia: 'La energía se convierte en victoria cuando se canaliza con disciplina, preparación científica y respeto incondicional por la bandera.',
            mision: 'Liderar la formación integral de atletas de artes marciales mixtas en Tunja, sirviendo como sede principal de desarrollo técnico y competitivo para toda Boyacá.',
            vision: 'Mantenerse en 2030 como el complejo de entrenamiento marcial más completo y prestigioso del altiplano cundiboyacense.',
            valores: ['Pasión competitiva', 'Integridad', 'Constancia', 'Hermandad', 'Excelencia física'],
            metodologia: 'Entrenamiento periodizado por microciclos de fuerza, boxeo técnico, lucha en jaula, grappling sin kimono y sesiones sabatinas de preparación física y sparring controlado.',
            objetivos: [
                'Potenciar el rendimiento de boxeadores, grapplers y peleadores de MMA.',
                'Albergar los campamentos departamentales y pesajes oficiales de la Liga.',
                'Integrar a niños, jóvenes y adultos en una cultura deportiva sana.'
            ],
            direccion: 'Cra. 10 #20-45, Centro, Tunja (Dato demostrativo)',
            coordenadas: { lat: 5.5353, lng: -73.3678 },
            referenciaLlegada: 'Ubicada en el sector Centro de Tunja, a dos cuadras de la Plaza de Bolívar, con acceso peatonal directo y parqueadero aliado sobre la Carrera 10.',
            telefono: '+57 310 456 7890',
            telefonoEnlace: '+573104567890',
            whatsapp: '573104567890',
            correo: 'planet@ligammaboyaca.co',
            redes: {
                instagram: 'https://instagram.com/planetmma.demo',
                facebook: 'https://facebook.com/planetmma.demo'
            },
            horarioTexto: 'Lun a Sáb · 5:00 pm – 9:30 pm',
            diasOperacion: [1, 2, 3, 4, 5, 6],
            horaApertura: 17,
            horaCierre: 21,
            actividades: ['MMA adultos', 'Boxeo', 'Grappling', 'Preparación física'],
            disciplinas: [
                {
                    nombre: 'MMA en Octágono',
                    icono: 'fa-hand-fist',
                    etiquetaFoto: 'Jaula oficial de entrenamiento',
                    descripcion: 'Trabajo específico en reja, derribos, ground and pound controlado y estrategia completa de tres asaltos.',
                    beneficios: ['Adaptación real al octágono', 'Manejo de distancia y presión', 'Preparación directa para Fight Night']
                },
                {
                    nombre: 'Boxeo Técnico',
                    icono: 'fa-burst',
                    etiquetaFoto: 'Zona de ring y peras',
                    descripcion: 'Fundamentos de guardia, juego de pies, combinaciones rápidas, esquivas y contragolpe de precisión.',
                    beneficios: ['Reflejos y agilidad mental', 'Defensa de manos y cintura', 'Resistencia cardiovascular']
                },
                {
                    nombre: 'Grappling No-Gi',
                    icono: 'fa-people-pulling',
                    etiquetaFoto: 'Área de suelo',
                    descripcion: 'Lucha en el suelo de ritmo dinámico orientada a escapes rápidos, raspados y finalizaciones seguras.',
                    beneficios: ['Fuerza de agarre y cadera', 'Fluidez bajo presión', 'Complemento esencial para MMA']
                },
                {
                    nombre: 'Preparación Física de Combate',
                    icono: 'fa-heart-pulse',
                    etiquetaFoto: 'Zona de pesas y trineos',
                    descripcion: 'Fuerza explosiva, resistencia cardiovascular por intervalos y recuperación física guiada por profesionales.',
                    beneficios: ['Mayor potencia de golpeo', 'Recuperación rápida entre asaltos', 'Reducción del riesgo de lesión']
                }
            ],
            horariosDetalle: [
                { dias: 'Lun, Mié y Vie', horario: '5:00 pm – 6:15 pm', disciplina: 'Boxeo Técnico', categoria: 'General', edad: '13+ años', nivel: 'Todos los niveles', tipo: 'Sombra, sacos y manoplas' },
                { dias: 'Lun a Vie', horario: '6:30 pm – 8:00 pm', disciplina: 'MMA Adultos', categoria: 'Adultos', edad: '17+ años', nivel: 'Básico y competitivo', tipo: 'Jaula y transición integral' },
                { dias: 'Mar y Jue', horario: '7:30 pm – 9:00 pm', disciplina: 'Grappling No-Gi', categoria: 'Mixto', edad: '15+ años', nivel: 'Intermedio / Avanzado', tipo: 'Sumisiones y control' },
                { dias: 'Sábados', horario: '5:00 pm – 8:00 pm', disciplina: 'Preparación Física & Sparring', categoria: 'Selección y Recreativo', edad: '16+ años', nivel: 'Todos los niveles', tipo: 'Circuitos y combate guiado' }
            ],
            profesores: [
                {
                    id: 'carlos-mendoza',
                    nombre: 'Carlos Mendoza',
                    foto: '',
                    especialidad: 'MMA · Grappling',
                    academiaId: 'planet',
                    academiaNombre: 'PLANET · Tunja',
                    cargo: 'Director General y Head Coach',
                    biografia: 'Cinturón negro 3er dan de Jiu-Jitsu y fundador de la sede principal en Tunja, con más de 15 años formando campeones.',
                    experiencia: '15 años de experiencia',
                    logros: ['Campeón Nacional de MMA Amateur 2018', 'Director de Selección Boyacá'],
                    certificaciones: ['Cinturón Negro 3er Dan', 'Entrenador Avalado Federación Nacional'],
                    redes: { instagram: 'https://instagram.com/carlos.mendoza.demo', facebook: 'https://facebook.com/carlos.mendoza.demo' }
                },
                {
                    id: 'diana-carolina-vargas',
                    nombre: 'Diana Carolina Vargas',
                    foto: '',
                    especialidad: 'Preparación Física · MMA',
                    academiaId: 'planet',
                    academiaNombre: 'PLANET · Tunja',
                    cargo: 'Directora de Acondicionamiento Físico',
                    biografia: 'Licenciada en educación física, especialista en acondicionamiento para deportes de combate y recuperación deportiva.',
                    experiencia: '10 años de experiencia',
                    logros: ['Preparadora física de 8 campeones regionales', 'Diseño del plan de fuerza de la Liga'],
                    certificaciones: ['Licenciada en Educación Física UPTC', 'Especialista en Rendimiento Deportivo'],
                    redes: { instagram: 'https://instagram.com/diana.vargas.demo', facebook: 'https://facebook.com/diana.vargas.demo' }
                },
                {
                    id: 'mateo-rincon',
                    nombre: 'Mateo Rincón',
                    foto: '',
                    especialidad: 'Boxeo Técnico · Striking',
                    academiaId: 'planet',
                    academiaNombre: 'PLANET · Tunja',
                    cargo: 'Entrenador de Boxeo y Manopleo',
                    biografia: 'Exboxeador amateur departamental enfocado en juego de piernas, defensa de cabeza y precisión en combinaciones.',
                    experiencia: '9 años de experiencia',
                    logros: ['Campeón Departamental de Boxeo 2019', 'Coach de esquina en Fight Night Boyacá'],
                    certificaciones: ['Instructor Nacional de Boxeo Nivel II', 'Vendaje Profesional de Competencia'],
                    redes: { instagram: 'https://instagram.com/mateo.rincon.demo', facebook: 'https://facebook.com/mateo.rincon.demo' }
                }
            ],
            galeria: [
                { titulo: 'Octágono Oficial Planet', categoria: 'Instalaciones', icono: 'fa-shield-halved', etiqueta: 'Espacio para foto del octágono' },
                { titulo: 'Zona de Ring y Boxeo', categoria: 'Equipamiento', icono: 'fa-burst', etiqueta: 'Espacio para foto de boxeo' },
                { titulo: 'Área de Sacos y Pesas', categoria: 'Gimnasio', icono: 'fa-dumbbell', etiqueta: 'Espacio para foto de gimnasio' },
                { titulo: 'Campamento Pre-Fight Night', categoria: 'Entrenamientos', icono: 'fa-fire', etiqueta: 'Espacio para foto de entrenamiento' },
                { titulo: 'Cuerpo Técnico Tunja', categoria: 'Profesores y Atletas', icono: 'fa-user-tie', etiqueta: 'Espacio para foto de profesores' },
                { titulo: 'Noche de Combates Coliseo', categoria: 'Competencias', icono: 'fa-trophy', etiqueta: 'Espacio para foto de competencia' }
            ],
            beneficios: ['Acceso a octágono oficial reglamentario', 'Preparación física guiada por licenciados', 'Horarios flexibles de lunes a sábado', 'Conexión directa con calendario de Fight Night'],
            requisitos: ['Documento de identidad', 'Certificado EPS o seguro de accidentes', 'Autorización escrita si es menor de edad', 'Compromiso con el código de conducta'],
            equipamiento: ['Guantes de boxeo/MMA y vendas', 'Protector bucal obligatorio', 'Canilleras para sparring', 'Ropa deportiva cómoda'],
            programas: [
                { nombre: 'Programa Infantil', edad: '8 a 12 años', detalle: 'Iniciación en boxeo y coordinación sin contacto al rostro.' },
                { nombre: 'Programa Juvenil', edad: '13 a 17 años', detalle: 'Bases técnicas de MMA, disciplina académica y preparación física.' },
                { nombre: 'Entrenamiento Adultos', edad: '18+ años', detalle: 'Boxeo, MMA y acondicionamiento físico después de la jornada laboral.' },
                { nombre: 'Preparación Competitiva', edad: 'Selección Planet', detalle: 'Campamentos oficiales de 6 semanas rumbo a veladas y torneos.' }
            ],
            reconocimientos: [
                'Sede Fundadora y Principal de la Liga MMA Boyacá desde 2012',
                'Equipo Campeón General en Fight Night Boyacá I (2026)',
                'Centro Oficial de Pesajes y Arbitraje del Departamento'
            ],
            preguntasFrecuentes: [
                { pregunta: '¿Puedo entrenar solo boxeo o solo acondicionamiento físico?', respuesta: 'Sí, puedes inscribirte en una disciplina específica o en el plan integral que combina todas las clases de la sede.' },
                { pregunta: '¿En qué horario atienden en Tunja?', respuesta: 'Entrenamos de lunes a viernes de 5:00 pm a 9:30 pm y los sábados de 5:00 pm a 8:00 pm.' },
                { pregunta: '¿Cómo solicito mi clase de prueba en Planet?', respuesta: 'Haz clic en el botón de inscripción o escríbenos por WhatsApp para reservar tu turno en el horario que prefieras.' }
            ]
        }
    ]);

    // Función auxiliar compartida para obtener todos los profesores sincronizados en una sola lista plana
    window.obtenerProfesoresLiga = () => {
        const lista = [];
        window.ACADEMIAS_LIGA.forEach((academia) => {
            (academia.profesores || []).forEach((profesor) => {
                lista.push({
                    ...profesor,
                    academiaNombre: academia.nombre,
                    academiaCiudad: academia.ciudad,
                    academiaUrl: academia.urlDesdeRaiz
                });
            });
        });
        return lista;
    };
})();
